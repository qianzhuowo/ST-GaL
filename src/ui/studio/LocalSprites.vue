<script setup lang="ts">
import FramePreview from '@/ui/settings/FramePreview.vue';
import type { StGalSettings } from '@/host/settings';
import { normalizeAuthor, normalizeEdges, normalizePlayer, outfitKey, playerKey } from '@/stage/framing';
import { decodeSprite } from '@/studio/import-image';
import OutfitSheet from './OutfitSheet.vue';
import MaskBoard from './MaskBoard.vue';
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue';
import { createAssetLibrary, spriteBase, spriteFraming } from '@/assets/library';
import { draftKeys, readDraft, writeDraft, type DraftKey, getPack, getImage, upsertPackSprites, type MaskStroke, type StoredPack } from '@/assets/store';
import { packImageIdOf } from '@/assets/card-pack';
import { DEFAULT_CUTOUT, removeBackground } from '@/studio/cutout';

const props = defineProps<{ card: string; reader?: StGalSettings['reader'] }>();
const organizing = ref(false);
const libraryOpen = ref(false);
const sheet = ref<InstanceType<typeof OutfitSheet>>();
const pack = shallowRef<StoredPack | null>(null);
const name = ref(props.card), outfit = ref(''), mood = ref('默认');
const assets = createAssetLibrary();
const loadedFrom = ref('');
const destination = computed(() => `${name.value} / ${outfit.value || '原装'} / ${mood.value}`);
const people = computed(() => [...new Set([...Object.keys(pack.value?.library.characters ?? {}), ...Object.keys(pack.value?.library.characterOutfits ?? {})])]);
const outfits = computed(() => pack.value?.library.characterOutfits[name.value]);
const slots = computed(() => outfit.value ? outfits.value?.[outfit.value]?.moods : pack.value?.library.characters[name.value]);
const target = computed(() => Object.hasOwn(slots.value ?? {}, mood.value) ? slots.value![mood.value]! : null);
function updatePack(next: StoredPack) {
    const oldTarget = target.value;
    pack.value = next;
    if (source.value && oldTarget !== target.value) {
        exitPreview(); bitmap?.close(); bitmap = undefined; source.value = undefined;
        status.value = '目标差分已更换，请重新读取';
    }
}
const board = ref<InstanceType<typeof MaskBoard>>();
const canvas = computed(() => board.value?.surface);
const source = shallowRef<Blob>();
const base = document.createElement('canvas');
const mask = document.createElement('canvas');
const busy = ref(false), dirty = ref(false), cutout = ref(false), restore = ref(false), diameter = ref(36);
const status = ref('导入 PNG、WebP 或 JPEG。透明图无需抠除。');
const tolerance = ref(DEFAULT_CUTOUT.tolerance);
const strokes = shallowRef<MaskStroke[]>([]);
const redo = shallowRef<MaskStroke[]>([]);
const preview = ref('');
function exitPreview() {
    if (preview.value) URL.revokeObjectURL(preview.value);
    preview.value = '';
}
const framing = computed(() => {
    const ref = preview.value;
    const base = spriteBase({ ...slots.value, [mood.value]: ref });
    const frame = spriteFraming(pack.value?.library, name.value, outfit.value, mood.value, ref, base);
    const key = playerKey(props.card, outfitKey(name.value, outfit.value));
    return {
        url: ref, baseUrl: frame.base !== ref && pack.value ? assets.urlOf(pack.value, frame.base).url || '' : ref,
        author: normalizeAuthor(frame.author), player: normalizePlayer(props.reader?.frames[key]), edges: normalizeEdges(props.reader?.edges),
    };
});
function outputBlob(): Promise<Blob> {
    if (!cutout.value && !strokes.value.length) return Promise.resolve(source.value!);
    return new Promise((resolve, reject) => canvas.value!.toBlob(result => result ? resolve(result) : reject(new Error('PNG 编码失败')), 'image/png'));
}
function togglePreview() {
    if (preview.value) return exitPreview();
    void run(async () => {
        const blob = await outputBlob();
        if (!disposed) preview.value = URL.createObjectURL(blob);
    });
}
const drafts = shallowRef<DraftKey[]>([]);
const draftKey = computed<DraftKey>(() => [props.card, name.value, outfit.value, mood.value]);
const draftId = computed(() => JSON.stringify(draftKey.value));
const draftStatus = ref('');
let current: { id: string; revision: number; expectedRef: string | null } | undefined;
let pending = Promise.resolve();
function mark() {
    exitPreview();
    dirty.value = true;
    const key = draftKey.value;
    if (!name.value || !mood.value || !source.value) { draftStatus.value = '请补全人物和表情'; return; }
    const id = draftId.value;
    if (current?.id !== id) current = { id, revision: 0, expectedRef: target.value };
    const session = current;
    const edit = { source: source.value, cutout: cutout.value, tolerance: tolerance.value, strokes: strokes.value, expectedRef: session.expectedRef };
    const location = destination.value;
    draftStatus.value = '暂存中…';
    pending = pending.then(async () => {
        session.revision = await writeDraft(key, session.revision, edit);
        if (!drafts.value.some(k => JSON.stringify(k) === id)) drafts.value = [...drafts.value, key];
        if (session === current) draftStatus.value = `已暂存 · ${location}`;
    }).catch(e => { if (current === session) draftStatus.value = `未暂存：${e}`; });
}
function manageDraft(key: DraftKey, discard = false) {
    if (discard ? !confirm('仅删除本地草稿？图包不会改变。') : !canLeave()) return;
    void run(async () => {
        await pending;
        const draft = await readDraft(key);
        if (!draft) throw new Error('草稿已不存在，请重新打开工坊');
        const id = JSON.stringify(key);
        if (discard) {
            await writeDraft(key, draft.revision, null);
            drafts.value = drafts.value.filter(k => JSON.stringify(k) !== id);
            if (current?.id === id) { current = undefined; draftStatus.value = '已删除暂存，画布仍保留'; }
            return;
        }
        await load(draft.source, true, draft);
        [, name.value, outfit.value, mood.value] = key;
        loadedFrom.value = destination.value;
        current = { id, revision: draft.revision, expectedRef: draft.expectedRef };
        dirty.value = true; draftStatus.value = '已恢复草稿';
    });
}
function history(forward: boolean) {
    if (active || busy.value) return;
    const from = forward ? redo : strokes;
    const to = forward ? strokes : redo;
    const last = from.value.at(-1);
    if (!last) return;
    from.value = from.value.slice(0, -1);
    to.value = [...to.value, last];
    mark();
    rebuild();
}
function shortcut(e: KeyboardEvent) {
    if (preview.value || !(e.ctrlKey || e.metaKey) || e.target instanceof HTMLInputElement) return;
    const key = e.key.toLowerCase();
    if (key !== 'z' && key !== 'y') return;
    e.preventDefault(); e.stopPropagation(); history(e.shiftKey || key === 'y');
}
let active: { id: number; stroke: MaskStroke } | undefined;
let bitmap: ImageBitmap | undefined;
let disposed = false;
function canLeave() { return !busy.value && sheet.value?.canLeave() !== false && (!dirty.value || confirm(`${draftStatus.value}。离开当前画布？只有已暂存的修改可恢复。`)); }
defineExpose({ canLeave });
onBeforeUnmount(() => { disposed = true; exitPreview(); bitmap?.close(); assets.dispose(); });
async function run(action: () => Promise<void>) {
    if (busy.value) return;
    busy.value = true;
    try { await action(); } catch (e) { status.value = String(e); } finally { busy.value = false; }
}
onMounted(() => { if (props.card) void run(async () => { pack.value = await getPack(props.card); drafts.value = await draftKeys(props.card); }); });

function paint(stroke: MaskStroke, start = 0) {
    const m = mask.getContext('2d')!;
    m.globalCompositeOperation = stroke.restore ? 'source-over' : 'destination-out';
    m.lineCap = m.lineJoin = 'round';
    m.lineWidth = stroke.radius * 2;
    const first = stroke.points[start]!;
    m.beginPath();
    m.moveTo(...first);
    m.lineTo(first[0] + .01, first[1]);
    for (let i = start + 1; i < stroke.points.length; i++) m.lineTo(...stroke.points[i]!);
    m.stroke();
}
function render() {
    const output = canvas.value!.getContext('2d')!;
    output.globalCompositeOperation = 'copy';
    output.drawImage(base, 0, 0);
    output.globalCompositeOperation = 'destination-in';
    output.drawImage(mask, 0, 0);
}
function rebuild() {
    if (!bitmap) return;
    const { width, height } = bitmap;
    const c = base.getContext('2d')!;
    c.globalCompositeOperation = 'copy';
    c.drawImage(bitmap, 0, 0);
    if (cutout.value) {
        const image = c.getImageData(0, 0, width, height);
        removeBackground(image.data, width, height, { tolerance: tolerance.value, feather: true });
        c.putImageData(image, 0, 0);
    }
    const m = mask.getContext('2d')!;
    m.globalCompositeOperation = 'source-over';
    m.fillRect(0, 0, width, height);
    for (const stroke of strokes.value) paint(stroke);
    render();
}
async function load(file: Blob, saved = false, edits?: Pick<NonNullable<StoredPack['edits']>[string], 'strokes' | 'cutout' | 'tolerance'>) {
    const img = await decodeSprite(file);
    if (disposed) { img.close(); return; }
    exitPreview(); current = undefined; draftStatus.value = '';
    bitmap?.close(); bitmap = img;
    for (const surface of [base, mask, canvas.value!]) { surface.width = img.width; surface.height = img.height; }
    redo.value = [];
    strokes.value = edits?.strokes.slice() ?? [];
    cutout.value = !!edits?.cutout;
    tolerance.value = edits?.tolerance ?? DEFAULT_CUTOUT.tolerance;
    source.value = file;
    rebuild();
    libraryOpen.value = false;
    dirty.value = !saved;
    status.value = `${img.width} × ${img.height} · ${saved ? '已读取源图与遮罩' : '保留原始尺寸'}`;
}
function pick(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0]; input.value = '';
    if (file && canLeave()) void run(async () => {
        await load(file);
        loadedFrom.value = file.name;
        mark();
    });
}
function reopen(slot: string) {
    const image = slots.value?.[slot];
    if (!image || !canLeave()) return;
    void run(async () => {
        const id = packImageIdOf(image);
        if (!id) throw new Error('外部引用请下载后从本地导入');
        const edits = pack.value?.edits?.[id];
        const file = await getImage(props.card, edits?.sourceId ?? id);
        if (!file) throw new Error('图包缺少源图');
        await load(file, true, edits);
        mood.value = slot;
        loadedFrom.value = destination.value;
    });
}
function point(e: PointerEvent): [number, number] {
    const el = canvas.value!, rect = el.getBoundingClientRect();
    return [(e.clientX - rect.left) * el.width / rect.width, (e.clientY - rect.top) * el.height / rect.height];
}
function begin(e: PointerEvent) {
    if (!source.value || busy.value || active || e.button !== 0) return;
    canvas.value!.setPointerCapture(e.pointerId);
    active = { id: e.pointerId, stroke: { restore: restore.value, radius: diameter.value / 2, points: [point(e)] } };
    paint(active.stroke); render();
}
function move(e: PointerEvent) {
    if (active?.id !== e.pointerId) return;
    const { stroke } = active;
    stroke.points.push(point(e)); paint(stroke, stroke.points.length - 2); render();
}
function finish(e: PointerEvent) {
    if (active?.id !== e.pointerId) return;
    if (e.type === 'pointerup') { redo.value = []; strokes.value = [...strokes.value, active.stroke]; mark(); }
    active = undefined;
    if (e.type !== 'pointerup') rebuild();
}
function save() {
    if (!source.value || active || !name.value || !mood.value) return;
    if (target.value && !confirm(`替换「${name.value} / ${outfit.value || '原装'} / ${mood.value}」的显示图？`)) return;
    void run(async () => {
        const original = source.value!;
        await pending;
        const session = current?.id === draftId.value ? current : undefined;
        if (drafts.value.some(k => JSON.stringify(k) === draftId.value) && !session?.revision) {
            throw new Error('同一目标已有未读取草稿，请先恢复、删除或换名另存');
        }
        const blob = await outputBlob();
        pack.value = await upsertPackSprites(props.card, name.value, [{ mood: mood.value, blob, draftRevision: session?.revision,
            edit: { source: original, strokes: strokes.value, cutout: cutout.value, tolerance: tolerance.value, expectedRef: session ? session.expectedRef : target.value },
        }], outfit.value);
        if (session?.revision) drafts.value = drafts.value.filter(k => JSON.stringify(k) !== session.id);
        current = undefined; draftStatus.value = '';
        loadedFrom.value = destination.value;
        dirty.value = false;
        status.value = '已写入本地图包 · 可在设置 → 立绘取景校准';
    });
}
</script>
<template>
    <p v-if="!card">请先打开角色聊天，指定图包归属。</p>
    <section v-else class="studio-local" :inert="busy" @keydown="shortcut" tabindex="-1">
    <OutfitSheet v-if="organizing" ref="sheet" :card="card" :pack="pack" :name="name" :outfit="outfit" :reader="reader" @updated="updatePack" @close="organizing = false" />
    <button v-if="source && !organizing" type="button" class="drawer" :aria-expanded="libraryOpen" @click="libraryOpen = !libraryOpen">{{ libraryOpen ? '返回画布' : '素材与草稿' }} · {{ destination }}</button>
    <div v-show="!organizing" class="workbench" :class="{loaded: !!source, browsing:libraryOpen}">
        <div class="fields">
            <strong class="hint">保存目标</strong>
            <small class="hint">改名另存，不切换画布</small>
            <label>人物<input v-model.trim="name" list="studio-people" placeholder="角色名"></label>
            <datalist id="studio-people"><option v-for="v in people" :key="v" :value="v" /></datalist>
            <label>造型<input v-model.trim="outfit" list="studio-looks" placeholder="留空为原装"></label>
            <datalist id="studio-looks"><option v-for="(_, v) in outfits" :key="v" :value="v" /></datalist>
            <label>表情<input v-model.trim="mood" list="studio-moods"></label>
            <datalist id="studio-moods"><option v-for="(_, v) in slots" :key="v" :value="v" /></datalist>
            <label class="import pick">{{ source ? '更换图片' : '＋ 导入图片' }}<input type="file" accept="image/png,image/webp,image/jpeg" @change="pick"></label>
            <button type="button" :disabled="!target" @click="reopen(mood)">读取此差分</button>
            <button type="button" class="import" :disabled="!name || dirty" @click="organizing = true">批量导入与造型整理</button>
            <small v-if="dirty" class="hint">整理前请保存或重新打开工坊以保留草稿。</small>
            <details v-if="people.length" class="import"><summary>人物与造型</summary>
                <div class="thumbs"><button v-for="person in people" :key="person" type="button" :aria-pressed="person === name" @click="name = person; outfit = ''">{{ person }}</button></div>
                <div class="thumbs"><button v-for="look in ['', ...Object.keys(outfits ?? {})]" :key="look" type="button" :aria-pressed="look === outfit" @click="outfit = look">{{ look || '原装' }}</button></div>
            </details>

            <strong v-if="drafts.length" class="hint">本地草稿 · {{ drafts.length }}</strong>
            <div v-for="key in drafts" :key="JSON.stringify(key)" class="draft">
                <small>{{ key[1] }} / {{ key[2] || '原装' }} / {{ key[3] }}</small>
                <button type="button" @click="manageDraft(key)">恢复草稿</button>
                <button type="button" @click="manageDraft(key, true)">删除草稿</button>
            </div>
            <strong v-if="slots" class="hint">已保存的差分</strong>
            <div v-if="pack && slots" class="thumbs">
                <button v-for="(image, slot) in slots" :key="slot" type="button" :aria-pressed="slot === mood" :title="`读取 ${slot}`" @click="reopen(String(slot))">
                    <img v-if="packImageIdOf(image)" :src="assets.urlOf(pack, image).url || undefined" alt="" loading="lazy">
                    {{ slot }}
                </button>
            </div>
        </div>
        <section v-if="preview" class="preview"><FramePreview v-bind="framing" /></section>
        <MaskBoard v-show="!preview" ref="board" :source="source" :diameter="diameter" :restore="restore" @begin="begin" @move="move" @finish="finish" />
        <div class="tools">
            <button type="button" :disabled="!source" @click="togglePreview">{{ preview ? '返回修图' : '演出取景预览' }}</button>
            <button type="button" :disabled="!source || !name || !mood" @click="mark">暂存到当前目标</button>

            <fieldset v-if="!preview" :disabled="!source">
                <legend>修整背景</legend>
                <label class="cutout"><input v-model="cutout" type="checkbox" @change="mark(); rebuild()"> 抠除纯色背景</label>
                <label v-if="cutout" class="size">容差 {{ tolerance }}<input v-model.number="tolerance" type="range" min="0" max="160" @change="mark(); rebuild()"></label>
                <button type="button" :aria-pressed="!restore" @click="restore = false">擦除</button>
                <button type="button" :aria-pressed="restore" @click="restore = true" aria-label="恢复笔刷区域">恢复</button>
                <label class="size">笔径 {{ diameter }} px<input v-model.number="diameter" type="range" min="2" max="240"></label>
                <button type="button" :disabled="!strokes.length" @click="history(false)">撤销一笔</button>
                <button type="button" :disabled="!redo.length" @click="history(true)">重做一笔</button>
                <button type="button" @click="redo = []; strokes = []; cutout = false; mark(); rebuild()">还原源图</button>
            </fieldset>
        </div>
    </div>
    <footer v-show="!organizing">
        <div>
            <small v-if="draftStatus || source">{{ draftStatus || loadedFrom }}</small>
            <span role="status">{{ dirty ? '未写入图包 · ' : '' }}{{ status }}</span>
        </div>
        <button class="primary" type="button" :disabled="!source || !name || !mood" @click="save">保存到图包</button>
    </footer>
    </section>
</template>
<style scoped>
.studio-local { display:flex; flex-direction:column; flex:1; min-height:0; gap:8px; }
.import { grid-column:1/-1; }
.cutout { flex-direction:row; align-items:center; }
footer div { display:grid; min-width:0; gap:3px; font-size:.86em; }
footer span,footer small { max-height:3em; overflow:auto; overflow-wrap:anywhere; }
footer button {flex:none}
.workbench { display:grid; grid-template-columns:minmax(155px,1fr) minmax(0,3fr) minmax(200px,1.25fr); grid-template-rows:minmax(0,1fr); gap:14px; min-height:0; flex:1; overflow:auto; }
.fields,.tools,fieldset,label { display:flex; flex-direction:column; gap:9px; min-width:0; }
.fields,.tools { overflow:auto; }
.preview { --well-height:clamp(130px,38vh,450px); display:flex; flex-direction:column; gap:12px; min-width:0; overflow:auto; }
.preview :deep(.well) { flex:none; }
.draft { grid-column:1/-1; display:flex; gap:5px; flex-wrap:wrap; }
.draft small { width:100%; overflow-wrap:anywhere; }
.thumbs { display:flex; flex-wrap:wrap; gap:5px; grid-column:1/-1; }
.thumbs button { width:70px; overflow-wrap:anywhere; font-size:.85em; }
.thumbs img { display:block; width:100%; height:64px; object-fit:contain; }
footer small { overflow-wrap:anywhere; }
.hint { grid-column:1/-1; opacity:.8; line-height:1.5; }
input,button,fieldset { font:inherit; color:inherit; min-width:0; max-width:100%; box-sizing:border-box; }
input:not([type=checkbox]),button,fieldset { padding:8px; border:1px solid #8887; border-radius:8px; background:#8881; }
button { cursor:pointer; } button:disabled { opacity:.45; } button[aria-pressed=true],footer button { background:#e3c995; color:#302316; }
footer { grid-column:1/-1; display:flex; align-items:center; justify-content:space-between; gap:8px; }
 .fields,.tools { padding:12px; background:var(--studio-panel);border-radius:12px;gap:10px; }
.drawer {display:none}
.pick {position:relative;cursor:pointer;background:#493a28;color:var(--studio-accent);border:1px dashed #b59567;border-radius:8px;padding:12px;text-align:center}
.pick:focus-within{outline:2px solid var(--studio-accent)}.pick input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.draft {padding:8px;border-left:2px solid var(--studio-accent);background:#191b22}
.draft button{font-size:12px;padding:4px;flex:1}
.hint{opacity:1}.hint:is(small),footer small{color:var(--studio-muted)}
fieldset {display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:0;border:0;background:none;order:-1}
fieldset label,fieldset button:last-child {grid-column:1/-1}
legend {padding:6px 0;color:var(--studio-accent)}
.size{gap:2px}.size input{width:100%;margin:0}
footer {border-top:1px solid var(--studio-line);padding-top:8px}
.workbench {grid-template-columns:minmax(200px,21%) minmax(0,1fr) minmax(218px,22%)}
@media(max-width:760px){
    .workbench{display:flex;flex-direction:column;gap:6px}
    .workbench:not(.loaded) > :not(.fields),.workbench.browsing > :not(.fields),.loaded:not(.browsing) .fields {display:none}
    .drawer{display:block;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;flex:none}
    .fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;flex:1;align-content:start}
    .fields>button{align-self:end}.fields .pick{grid-row:1}
    .preview,.canvas-tools{flex:1;min-height:205px;height:auto}
    .tools{display:grid;flex:none;grid-template-columns:1fr 1fr;gap:5px;padding:5px;font-size:13px}
    fieldset{grid-column:1/-1;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
    legend{display:none}fieldset .cutout,fieldset .size{grid-column:span 2;display:flex;flex-flow:row;align-items:center;gap:4px;font-size:12px;white-space:nowrap}
    fieldset .size input{min-width:0;padding:0;flex:1}
    fieldset button:last-child{grid-column:span 2}
    fieldset .cutout{order:2}fieldset .size{order:1}fieldset button:last-child{order:3}
    .tools button {font-size:12px}
    footer{padding-top:4px}
}
</style>
