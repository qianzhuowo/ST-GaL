<script setup lang="ts">
// 立绘工坊：角色 DNA → 试画底图（定种子）→ 批量表情差分 → 审阅（保留/重画）→ 写入当前角色卡图包。
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue';
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import PackExport from './PackExport.vue';
import LocalSprites from './LocalSprites.vue';
import { activeCardNames } from '@/assets/library';
import { outfitKey } from '@/stage/framing';
import { getPack, writeDraft, upsertPackSprites } from '@/assets/store';
import { activeChannel } from '@/draw/runtime';
import { defaultDna, MOOD_LABELS, normalizeDna, type SpriteDna } from '@/studio/dna';
import { dnaKey, drawSprite } from '@/studio/runner';

const props = defineProps<{ host: Host; settings: StGalSettings }>();
const emit = defineEmits<{ close: [] }>();

type CellState = 'idle' | 'running' | 'done' | 'error';
interface Cell {
    state: CellState;
    url: string;
    blob: Blob | null;
    /** 抠图前原图（底图用） */
    raw: Blob | null;
    /** 画这张时的 DNA（判断底图是否过期） */
    key: string;
    seed: number;
    attempt: number;
    keep: boolean;
    error: string;
    tolerance?: number;
}

const BASE_MOOD = '平和';

const cardName = activeCardNames(props.host)[0] ?? '';
const pages = { local: '本地素材', generate: '生成差分', export: '图包导出' };
const page = ref<'local' | 'generate' | 'export'>('local');
const workspace = ref<InstanceType<typeof LocalSprites>>();
const studio = props.settings.studio;
const identity = (d: SpriteDna) => outfitKey(d.name, d.outfit ?? '');
const selected = ref(studio.dna[0] ? identity(studio.dna[0]) : '');
const form = reactive<SpriteDna>(structuredClone(studio.dna[0] ?? defaultDna('')));
const moods = ref<string[]>([...studio.moods]);
const cells = reactive(new Map<string, Cell>());
const busy = ref(false);
const message = ref('');
/** 当前通道是否支持图生图：null = 没有可用通道 */
const img2img = ref<boolean | null>(null);
const channelLabel = ref('');
let abort: AbortController | null = null;

const cellOf = (mood: string): Cell => {
    let cell = cells.get(mood);
    if (!cell) {
        cell = { state: 'idle', url: '', blob: null, raw: null, key: '', seed: 0, attempt: 0, keep: true, error: '' };
        cells.set(mood, cell);
    }
    return cell;
};
const review = ref<'all' | 'done' | 'kept'>('all');
const candidates = ref<Cell[]>([]);
const approved = ref('');
const dna = computed(() => normalizeDna(form));
const confirmed = computed(() => !!dna.value && !!approved.value && approved.value === cells.get(BASE_MOOD)?.url && !!baseFor(dna.value));
const kept = computed(() => [...cells].filter(([m, c]) => confirmed.value && moods.value.includes(m) && c.state === 'done' && c.keep && c.blob));
const canDraw = computed(() => !busy.value && Boolean(form.name.trim()) && Boolean(form.appearance.trim()));

const visible = computed(() => moods.value.filter(m => {
    const item = cells.get(m);
    if (review.value === 'all') return true;
    return item?.state === 'done' && (review.value === 'done' || item.keep);
}));
function persistDna(): void {
    const dna = normalizeDna(form);
    if (!dna) return;
    const i = studio.dna.findIndex((d) => identity(d) === identity(dna));
    if (i >= 0) studio.dna.splice(i, 1, dna);
    else studio.dna.push(dna);
    selected.value = identity(dna);
    studio.moods = [...moods.value];
    saveSettings(props.host);
}

function resetCells(): void {
    for (const [mood, cell] of cells) if (mood !== BASE_MOOD && cell.url) URL.revokeObjectURL(cell.url);
    cells.clear();
    candidates.value.forEach(item => URL.revokeObjectURL(item.url));
    review.value = 'all'; candidates.value = []; approved.value = '';
}

function pick(name: string): void {
    if (candidates.value.length && !confirm('切换造型会清空未保存的生成候选，继续？')) return;
    const dna = studio.dna.find((d) => identity(d) === name);
    Object.assign(form, structuredClone(dna ?? defaultDna('')));
    selected.value = dna ? identity(dna) : '';
    resetCells();
}

function rollSeed(): void {
    form.seed = Math.floor(Math.random() * 4294967295);
}

async function refreshChannel(): Promise<void> {
    const channel = await activeChannel(props.settings);
    img2img.value = channel ? channel.img2img : null;
    channelLabel.value = channel?.label ?? '';
}

const modeText = computed(() =>
    img2img.value === null
        ? '没有可用的出图通道'
        : img2img.value
          ? `图生图差分（${channelLabel.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。`
          : `同种子换词（${channelLabel.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`,
);

/** 可用的底图：平和已画好且与当前 DNA 一致 */
function baseFor(dna: SpriteDna): Blob | null {
    const base = cells.get(BASE_MOOD);
    return base?.state === 'done' && base.raw && base.key === dnaKey(dna) ? base.raw : null;
}

function chooseBase(item: Cell) {
    if (!dna.value || item.key !== dnaKey(dna.value) || busy.value) return;
    if ([...cells].some(([m, c]) => m !== BASE_MOOD && c.blob) && !confirm('更换基准会清除尚未写入的旧差分，继续？')) return;
    for (const [m, c] of cells) if (m !== BASE_MOOD && c.url) URL.revokeObjectURL(c.url);
    cells.clear();
    cells.set(BASE_MOOD, { ...item });
    approved.value = item.url;
    message.value = `已确认基准 · 种子 ${item.seed}`;
}
async function run(mood: string, attempt: number): Promise<void> {
    const cell = cellOf(mood);
    const old = { ...cell };
    cell.state = 'running';
    cell.error = '';
    try {
        const dna = normalizeDna(form);
        if (!dna) throw new Error('请先填写角色名');
        const cutout = studio.cutout ? { tolerance: studio.tolerance, feather: true } : null;
        const baseBlob = mood !== BASE_MOOD && img2img.value ? baseFor(dna) : null;
        if (mood !== BASE_MOOD && img2img.value && !baseBlob) throw new Error('请先画底图（平和）');
        const base = baseBlob ? { blob: baseBlob, strength: studio.strength } : undefined;
        const effective = mood === BASE_MOOD ? dna : { ...dna, seed: cellOf(BASE_MOOD).seed };
        const result = await drawSprite(props.settings, effective, mood, attempt, cutout, abort?.signal, base);
        if (abort?.signal.aborted) throw new Error('已停止');
        if (mood !== BASE_MOOD && cell.url) URL.revokeObjectURL(cell.url);
        Object.assign(cell, { state: 'done', url: URL.createObjectURL(result.blob), blob: result.blob, raw: result.raw, key: dnaKey(dna), seed: result.seed, tolerance: cutout?.tolerance, attempt });
        if (mood === BASE_MOOD) {
            candidates.value.push({ ...cell });
            Object.assign(cell, old);
        }
    } catch (error) {
        if (old.blob) Object.assign(cell, old);
        else cell.state = 'error';
        message.value = cell.error = (error as Error)?.message ?? String(error);
    }
}

async function batch(list: string[], attemptOf: (mood: string) => number): Promise<void> {
    if (!canDraw.value || !list.length) return;
    persistDna();
    busy.value = true;
    message.value = '';
    abort = new AbortController();
    try {
        await refreshChannel();
        for (const mood of list) {
            if (abort.signal.aborted) break;
            await run(mood, attemptOf(mood));
            // 底图失败就不再画依赖它的差分
            if (mood === BASE_MOOD && img2img.value && cellOf(mood).state !== 'done') break;
        }
    } catch (error) { message.value = String(error); }
    finally {
        busy.value = false;
        abort = null;
    }
}

/** 底图：用 DNA 种子画「平和」，满意后再批量出其余表情 */
const drawBase = () => batch([BASE_MOOD], () => candidates.value.filter(c => dna.value && c.key === dnaKey(dna.value)).length);
function drawAll() {
    if (!confirmed.value) return;
    const todo = moods.value.filter(m => m !== BASE_MOOD && cellOf(m).state !== 'done');
    if (!todo.length) { message.value = '没有待生成差分，可单独重画'; return; }
    if (confirm(`将请求生成 ${todo.length} 张差分，可能消耗额度。继续？`)) return batch(todo, () => 0);
}
function redraw(mood: string) {
    if (mood === BASE_MOOD) return drawBase();
    if (confirmed.value) return batch([mood], () => cellOf(mood).attempt + 1);
}
async function prepare(items: [string, Cell][]) {
    const { name, outfit = '' } = dna.value!;
    const lib = (await getPack(cardName))?.library;
    const slots = outfit ? lib?.characterOutfits[name]?.[outfit]?.moods : lib?.characters[name];
    return items.map(([mood, c]) => ({ mood, blob: c.blob!, edit: {
        source: c.raw!, strokes: [], cutout: c.tolerance !== undefined, tolerance: c.tolerance,
        expectedRef: slots?.[mood] ?? null,
    } }));
}
async function refine(mood: string) {
    if (!confirmed.value || !cardName || busy.value) return;
    busy.value = true;
    try {
        const c = cellOf(mood);
        const [sprite] = await prepare([[mood, c]]);
        await writeDraft([cardName, dna.value!.name, dna.value!.outfit ?? '', mood], 0, sprite!.edit);
        c.keep = false;
        page.value = 'local';
    } catch (error) { message.value = String(error); }
    finally { busy.value = false; }
}
const stop = () => abort?.abort();

async function commit(): Promise<void> {
    if (busy.value || !cardName || !kept.value.length) return;
    persistDna();
    busy.value = true;
    try {
        const sprites = await prepare(kept.value);
        const conflicts = sprites.filter(s => s.edit.expectedRef).map(s => s.mood);
        if (conflicts.length && !confirm(`确认覆盖已有表情：${conflicts.join('、')}？`)) return;
        await upsertPackSprites(cardName, dna.value!.name, sprites, dna.value!.outfit);
        message.value = `已写入「${cardName}」图包：${form.name} 的 ${sprites.length} 张表情（${sprites.map((s) => s.mood).join('、')}）`;
    } catch (error) {
        message.value = `写入失败：${(error as Error)?.message ?? error}`;
    } finally {
        busy.value = false;
    }
}

function switchPage(key: keyof typeof pages) {
    if (!busy.value && page.value !== key && workspace.value?.canLeave() !== false) page.value = key;
}
function close() {
    if (busy.value || workspace.value?.canLeave() === false) return;
    if (candidates.value.length && !confirm('关闭将清除本次生成候选。已写入图包和已暂存的素材会保留。继续？')) return;
    emit('close');
}
watch(moods, () => {
    studio.moods = [...moods.value];
    saveSettings(props.host);
});
watch(page, value => { if (value === 'generate') void refreshChannel().catch(e => { message.value = String(e); }); });
onBeforeUnmount(() => {
    abort?.abort();
    resetCells();
});
</script>

<template>
    <div class="stgal-studio" role="dialog" aria-modal="true" aria-label="立绘工坊" data-stgal-studio @keydown.esc.stop="close">
        <header class="stgal-studio-head">
            <b>立绘工坊</b>
            <span class="stgal-studio-card" :title="cardName">{{ cardName || '未打开角色聊天' }}</span>
            <nav aria-label="立绘来源">
                <button v-for="(label,key) in pages" :key="key" type="button" :aria-pressed="page === key" :disabled="busy" @click="switchPage(key)">{{ label }}</button>
            </nav>
            <button type="button" class="stgal-studio-close" aria-label="关闭工坊" title="关闭工坊" @click="close">✕</button>
        </header>
        <PackExport v-if="page === 'export'" :card="cardName" />
        <LocalSprites v-if="page === 'local'" ref="workspace" :card="cardName" :reader="settings.reader" />
        <div v-show="page === 'generate'" class="generator">
        <section class="stgal-studio-form">
            <strong>角色与服装</strong>
            <div :inert="busy" class="dna-fields">
            <div class="stgal-studio-row">
                <label>已存角色</label>
                <select :value="selected" data-stgal-studio-field="pick" @change="pick(($event.target as HTMLSelectElement).value)">
                    <option value="">（新角色）</option>
                    <option v-for="d in studio.dna" :key="identity(d)" :value="identity(d)">{{ d.name }} · {{ d.outfit || '原装' }}</option>
                </select>
            </div>
            <div class="stgal-studio-row">
                <label>角色名</label>
                <input v-model="form.name" type="text" placeholder="与 [igs-char:名|…] 中一致" data-stgal-studio-field="name">
            </div>
            <div class="stgal-studio-row">
                <label>造型名</label><input v-model.trim="form.outfit" type="text" placeholder="留空为原装" data-stgal-studio-field="outfit">
                <label>服装标签</label><input v-model="form.clothing" type="text" placeholder="school uniform, blue skirt" data-stgal-studio-field="clothing">
            </div>
            <div class="stgal-studio-row stgal-studio-row-top">
                <label>外观标签</label>
                <textarea v-model="form.appearance" rows="3" placeholder="1girl, silver hair, long hair, blue eyes, …" data-stgal-studio-field="appearance"></textarea>
            </div>
            <details><summary>尺寸、种子与抠图参数</summary>
            <div class="stgal-studio-row">
                <label>负面词</label>
                <input v-model="form.negativePrompt" type="text" data-stgal-studio-field="negative">
            </div>
            <div class="stgal-studio-row">
                <label>尺寸</label>
                <input v-model.number="form.width" type="number" step="64" min="256" max="2048" data-stgal-studio-field="width">
                <span>×</span>
                <input v-model.number="form.height" type="number" step="64" min="256" max="2048" data-stgal-studio-field="height">
                <label>种子</label>
                <input v-model.number="form.seed" type="number" class="stgal-studio-seed" data-stgal-studio-field="seed">
                <button type="button" title="换一个种子" :disabled="busy" @click="rollSeed">🎲</button>
            </div>
            <div class="stgal-studio-row">
                <label><input v-model="studio.cutout" type="checkbox" @change="saveSettings(host)"> 抠除纯色背景</label>
                <label>容差</label>
                <input v-model.number="studio.tolerance" type="number" min="0" max="160" @change="saveSettings(host)">
                <label>差分强度</label>
                <input
                    v-model.number="studio.strength"
                    type="number"
                    min="0.1"
                    max="0.9"
                    step="0.05"
                    title="越大表情变化越明显，但越容易偏离底图；0.5 左右合适"
                    :disabled="img2img === false"
                    data-stgal-studio-field="strength"
                    @change="saveSettings(host)"
                >
            </div>
            </details>
            <details><summary>选择表情 · 已选 {{ moods.length }} 项</summary>
            <div class="stgal-studio-moods">
                <label v-for="m in MOOD_LABELS" :key="m"><input v-model="moods" type="checkbox" :value="m"> {{ m }}</label>
            </div>
            </details>
            </div>
            <div class="base-options" v-if="candidates.length">
                <button v-for="c in candidates" :key="c.url" type="button" :aria-pressed="confirmed && approved === c.url" :disabled="busy || !dna || c.key !== dnaKey(dna) || (confirmed && approved === c.url)" @click="chooseBase(c)">
                    <img :src="c.url" alt="基准候选">{{ confirmed && approved === c.url ? '已选' : '确认基准' }} · {{ c.seed }}
                </button>
            </div>
            <div class="stgal-studio-actions">
                <button type="button" :disabled="busy || !dna" @click="persistDna">保存造型</button>
                <button type="button" :disabled="!canDraw" data-stgal-studio-action="base" @click="drawBase">试画底图（平和）</button>
                <button type="button" :disabled="!canDraw || !confirmed" data-stgal-studio-action="all" @click="drawAll">批量生成所选表情</button>
                <button v-if="busy" type="button" data-stgal-studio-action="stop" @click="stop">停止</button>
                <button type="button" :disabled="busy || !cardName || !kept.length" class="primary" data-stgal-studio-action="commit" @click="commit">
                    写入图包（{{ kept.length }}）
                </button>
            </div>
            <small v-if="!confirmed">先试画一张或多张底图，再点击候选确认基准。每次试画均会调用出图通道。</small>
            <small data-stgal-studio-mode>{{ modeText }}</small>
            <div v-if="message" class="stgal-studio-message" data-stgal-studio-message>{{ message }}</div>
        </section>

        <section class="results">
            <div class="review"><strong>差分审阅</strong>
                <button v-for="(label,key) in {all:'全部',done:'已生成',kept:'保留'}" :key="key" type="button" :aria-pressed="review === key" @click="review = key">{{ label }}</button>
            </div>
            <div class="stgal-studio-grid">
            <small v-if="!visible.length">暂无匹配的差分</small>
            <div
                v-for="m in visible"
                :key="m"
                class="stgal-studio-cell"
                :data-stgal-studio-cell="m"
                :data-stgal-studio-state="cellOf(m).state"
            >
                <div class="stgal-studio-thumb">
                    <img v-if="cellOf(m).url" :src="cellOf(m).url" :alt="m">
                    <span v-else-if="cellOf(m).state === 'running'">出图中…</span>
                    <span v-else-if="cellOf(m).state === 'error'" class="stgal-studio-error">{{ cellOf(m).error }}</span>
                    <span v-else>未生成</span>
                </div>
                <div class="stgal-studio-cell-bar">
                    <b>{{ m }}</b>
                    <label v-if="cellOf(m).state === 'done'"><input v-model="cellOf(m).keep" type="checkbox"> 保留</label>
                    <button v-if="confirmed && cellOf(m).blob" type="button" :disabled="busy || !cardName" @click="refine(m)">转草稿修边</button>
                    <button type="button" :disabled="!canDraw || (m !== BASE_MOOD && !confirmed)" title="换种子重画这一张" @click="redraw(m)">重画</button>
                </div>
            </div>
            </div>
        </section>
        </div>
    </div>
</template>

<style scoped>
.stgal-pack-export {overflow:auto}
nav button[aria-pressed=true] {color:#302316;background:#ebcc95}

.generator {display:grid;grid-template-columns:minmax(340px,38%) minmax(0,1fr);min-height:0;flex:1;gap:16px}
.stgal-studio-form {overflow:auto;min-height:0;background:var(--studio-panel);border-radius:12px;padding:14px;gap:12px}
.stgal-studio-form details{border-top:1px solid var(--studio-line);padding:8px 0}
.stgal-studio-form details > div{margin-top:10px}
.results{display:flex;flex-direction:column;gap:10px;min-height:0}
.review{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.review strong{margin-right:auto}
.review button[aria-pressed=true]{color:var(--studio-accent);border-color:currentColor}
.stgal-studio-grid{grid-template-columns:repeat(auto-fill,minmax(min(165px,100%),1fr))}
.stgal-studio-cell{background:var(--studio-panel)}
@media(max-width:760px){.generator{display:flex;flex-direction:column;overflow:auto;gap:10px}.stgal-studio-form,.results{flex:none;overflow:visible}.stgal-studio-grid{grid-template-columns:repeat(2,minmax(0,1fr));overflow:visible}.stgal-studio-form{padding:10px}.review{position:sticky;top:0;background:#191b22;z-index:1}.review strong{font-size:12px}}

.stgal-studio-form > * { flex:none; }
.stgal-studio-grid { flex:1 1 48%; min-height:0; grid-auto-rows:max-content; }
.stgal-studio-thumb { flex:none; height:clamp(115px,22vh,210px); width:100%; }
.stgal-studio-cell-bar { flex:none; }
.base-options button[aria-pressed=true]:disabled { opacity:1; }
.dna-fields {display:grid;gap:6px}
.base-options{display:flex;gap:8px;overflow:auto;flex:none}
.base-options button{flex:none;color:inherit;background:#8882;border:1px solid #8887;border-radius:6px}
.base-options img{display:block;width:100%;height:clamp(120px,20vh,210px);object-fit:contain}
.base-options button[aria-pressed=true]{border-color:#ebcc95}
.stgal-studio-cell-bar{flex-wrap:wrap}
</style>
