<script setup lang="ts">
// 立绘工坊：角色 DNA → 试画底图（定种子）→ 批量表情差分 → 审阅（保留/重画）→ 写入当前角色卡图包。
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue';
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { activeCardNames } from '@/assets/library';
import { upsertPackSprites } from '@/assets/store';
import { defaultDna, MOOD_LABELS, normalizeDna, type SpriteDna } from '@/studio/dna';
import { drawSprite } from '@/studio/runner';

const props = defineProps<{ host: Host; settings: StGalSettings }>();
const emit = defineEmits<{ close: [] }>();

type CellState = 'idle' | 'running' | 'done' | 'error';
interface Cell {
    state: CellState;
    url: string;
    blob: Blob | null;
    seed: number;
    attempt: number;
    keep: boolean;
    error: string;
}

const cardName = activeCardNames(props.host)[0] ?? '';
const studio = props.settings.studio;
const selected = ref(studio.dna[0]?.name ?? '');
const form = reactive<SpriteDna>(structuredClone(studio.dna[0] ?? defaultDna('')));
const moods = ref<string[]>([...studio.moods]);
const cells = reactive(new Map<string, Cell>());
const busy = ref(false);
const message = ref('');
let abort: AbortController | null = null;

const cellOf = (mood: string): Cell => {
    let cell = cells.get(mood);
    if (!cell) {
        cell = { state: 'idle', url: '', blob: null, seed: 0, attempt: 0, keep: true, error: '' };
        cells.set(mood, cell);
    }
    return cell;
};
const kept = computed(() => [...cells].filter(([, c]) => c.state === 'done' && c.keep && c.blob));
const canDraw = computed(() => !busy.value && Boolean(form.name.trim()) && Boolean(form.appearance.trim()));

function persistDna(): void {
    const dna = normalizeDna(form);
    if (!dna) return;
    const i = studio.dna.findIndex((d) => d.name === (selected.value || dna.name));
    if (i >= 0) studio.dna.splice(i, 1, dna);
    else studio.dna.push(dna);
    selected.value = dna.name;
    studio.moods = [...moods.value];
    saveSettings(props.host);
}

function resetCells(): void {
    for (const cell of cells.values()) if (cell.url) URL.revokeObjectURL(cell.url);
    cells.clear();
}

function pick(name: string): void {
    const dna = studio.dna.find((d) => d.name === name);
    Object.assign(form, structuredClone(dna ?? defaultDna('')));
    selected.value = dna?.name ?? '';
    resetCells();
}

function rollSeed(): void {
    form.seed = Math.floor(Math.random() * 4294967295);
}

async function run(mood: string, attempt: number): Promise<void> {
    const cell = cellOf(mood);
    cell.state = 'running';
    cell.error = '';
    try {
        const dna = normalizeDna(form);
        if (!dna) throw new Error('请先填写角色名');
        const cutout = studio.cutout ? { tolerance: studio.tolerance, feather: true } : null;
        const result = await drawSprite(props.settings, dna, mood, attempt, cutout, abort?.signal);
        if (cell.url) URL.revokeObjectURL(cell.url);
        Object.assign(cell, { state: 'done', url: URL.createObjectURL(result.blob), blob: result.blob, seed: result.seed, attempt });
    } catch (error) {
        cell.state = 'error';
        cell.error = (error as Error)?.message ?? String(error);
    }
}

async function batch(list: string[], attemptOf: (mood: string) => number): Promise<void> {
    if (!canDraw.value) return;
    persistDna();
    busy.value = true;
    message.value = '';
    abort = new AbortController();
    try {
        for (const mood of list) {
            if (abort.signal.aborted) break;
            await run(mood, attemptOf(mood));
        }
    } finally {
        busy.value = false;
        abort = null;
    }
}

/** 底图：用 DNA 种子画「平和」，满意后再批量出其余表情 */
const drawBase = () => batch(['平和'], () => 0);
const drawAll = () => batch(moods.value.filter((m) => cellOf(m).state !== 'done'), () => 0);
const redraw = (mood: string) => batch([mood], () => cellOf(mood).attempt + 1);
const stop = () => abort?.abort();

async function commit(): Promise<void> {
    if (busy.value || !cardName || !kept.value.length) return;
    persistDna();
    busy.value = true;
    try {
        const sprites = kept.value.map(([mood, c]) => ({ mood, blob: c.blob! }));
        await upsertPackSprites(cardName, form.name.trim(), sprites);
        window.dispatchEvent(new CustomEvent('stgal:packs-changed', { detail: { cardName } }));
        message.value = `已写入「${cardName}」图包：${form.name} 的 ${sprites.length} 张表情（${sprites.map((s) => s.mood).join('、')}）`;
    } catch (error) {
        message.value = `写入失败：${(error as Error)?.message ?? error}`;
    } finally {
        busy.value = false;
    }
}

watch(moods, () => {
    studio.moods = [...moods.value];
    saveSettings(props.host);
});
onBeforeUnmount(() => {
    abort?.abort();
    resetCells();
});
</script>

<template>
    <div class="stgal-studio" data-stgal-studio>
        <header class="stgal-studio-head">
            <b>立绘工坊</b>
            <span class="stgal-studio-card">写入角色卡：{{ cardName || '（未打开角色聊天）' }}</span>
            <button type="button" class="stgal-studio-close" title="关闭" @click="emit('close')">✕</button>
        </header>

        <section class="stgal-studio-form">
            <div class="stgal-studio-row">
                <label>已存角色</label>
                <select :value="selected" data-stgal-studio-field="pick" @change="pick(($event.target as HTMLSelectElement).value)">
                    <option value="">（新角色）</option>
                    <option v-for="d in studio.dna" :key="d.name" :value="d.name">{{ d.name }}</option>
                </select>
            </div>
            <div class="stgal-studio-row">
                <label>角色名</label>
                <input v-model="form.name" type="text" placeholder="与 [igs-char:名|…] 中一致" data-stgal-studio-field="name">
            </div>
            <div class="stgal-studio-row stgal-studio-row-top">
                <label>外观标签</label>
                <textarea v-model="form.appearance" rows="3" placeholder="1girl, silver hair, long hair, blue eyes, school uniform, …" data-stgal-studio-field="appearance"></textarea>
            </div>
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
            </div>
            <div class="stgal-studio-moods">
                <label v-for="m in MOOD_LABELS" :key="m"><input v-model="moods" type="checkbox" :value="m"> {{ m }}</label>
            </div>
            <div class="stgal-studio-actions">
                <button type="button" :disabled="!canDraw" data-stgal-studio-action="base" @click="drawBase">试画底图（平和）</button>
                <button type="button" :disabled="!canDraw" data-stgal-studio-action="all" @click="drawAll">批量生成所选表情</button>
                <button v-if="busy" type="button" data-stgal-studio-action="stop" @click="stop">停止</button>
                <button type="button" :disabled="busy || !cardName || !kept.length" data-stgal-studio-action="commit" @click="commit">
                    写入图包（{{ kept.length }}）
                </button>
            </div>
            <small>同一角色全部表情共用外观标签、构图与种子，只换表情词，保证是"同一个人"。底图不满意就换种子重画。</small>
            <div v-if="message" class="stgal-studio-message" data-stgal-studio-message>{{ message }}</div>
        </section>

        <section class="stgal-studio-grid">
            <div
                v-for="m in moods"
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
                    <button type="button" :disabled="!canDraw" title="换种子重画这一张" @click="redraw(m)">↻</button>
                </div>
            </div>
        </section>
    </div>
</template>
