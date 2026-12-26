<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { frameStyle, type AuthorFrame, type PlayerFrame, type FrameEdges, type Region } from '@/stage/framing';
import { prefersReducedMotion } from '@/ui/sprite-stage';
import { spriteProbe } from '@/ui/sprite-probe';

const props = defineProps<{
    url: string;
    baseUrl: string;
    author: AuthorFrame;
    player: PlayerFrame;
    edges: FrameEdges;
}>();

const shots = { auto: '自动', full: '全身', cowboy: '大腿以上', upper: '上半身', bust: '胸像', close: '特写', custom: '自定义' };
const regions = { head: '头部', upper: '上半身', start: '起镜区' };
const modes = { adv: 'ADV', nvl: '电脑 NVL', compact: '手机 NVL（横 / 竖）', head: '头部', start: '起镜特写' };
const fields = { x: '左距', y: '顶距', w: '宽度', h: '高度' };
const adjustments = { x: '水平', y: '垂直', zoom: '缩放' };
const edgeModes = { raw: '原边', fade: '渐隐', blur: '模糊' };
const edgeFields = { bottom: '底部', side: '两侧' };
const pane = ref<'author' | 'player'>('author');
const area = ref<keyof typeof regions>('head');
const preview = ref<HTMLImageElement>();
let motion: Animation | undefined;
function cancelMotion() { motion?.cancel(); motion = undefined; }
onBeforeUnmount(cancelMotion);
function playCamera() {
    cancelMotion();
    const img = preview.value;
    const probe = spriteProbe(props.baseUrl);
    if (!img || !probe || prefersReducedMotion() || !img.animate) { mode.value = 'head'; return; }
    // 用同一取景窗计算两个端点；只对内图做相对变换，结束后回到原构图。
    const viewport = img.parentElement!;
    const original = img.getBoundingClientRect();
    if (!original.height) return;
    const initial = viewport.style.cssText;
    const frames = (['start', 'head'] as const).map(target => {
        for (const [k, v] of Object.entries(frameStyle(probe, props.author, props.player, props.edges, target))) viewport.style.setProperty(k, v);
        const rect = img.getBoundingClientRect();
        viewport.style.cssText = initial;
        return { transform: `translate(${rect.left - original.left}px, ${rect.top - original.top}px) scale(${rect.height / original.height})`, transformOrigin: '0 0' };
    });
    motion = img.animate([...frames, { transform: 'none', transformOrigin: '0 0' }], { duration: 2300, easing: 'ease-in-out' });
}
const mode = ref<keyof typeof modes>('adv');
const layout = ref<'adv' | 'nvl'>('adv');
const adjustment = computed(() => props.player[layout.value]);
const region = computed(() => props.author[area.value]);
const failed = ref(false);

watch([mode, () => props.url, () => props.author, () => props.player], cancelMotion, { deep: true });
watch(mode, value => {
    if (value === 'adv') layout.value = 'adv';
    if (value === 'nvl' || value === 'compact') layout.value = 'nvl';
});
function editLayout(value: 'adv' | 'nvl') {
    layout.value = value;
    if (value !== 'nvl' || mode.value !== 'compact') mode.value = value;
}

// The selection surface hugs the rendered bitmap, excluding the well's letterboxing.
const drag = ref<{ id: number; x: number; y: number; box?: Region }>();
watch([() => props.baseUrl, () => props.url, () => props.author, area], () => { drag.value = undefined; });
watch(() => props.baseUrl, () => { failed.value = false; });
const outline = computed(() => {
    const r = drag.value?.box ?? region.value;
    if (r) return { left: `${r.x * 100}%`, top: `${r.y * 100}%`, width: `${r.w * 100}%`, height: `${r.h * 100}%` };
});
function point(event: PointerEvent) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const unit = (v: number) => Math.max(0, Math.min(1, v));
    return { x: unit((event.clientX - rect.left) / rect.width), y: unit((event.clientY - rect.top) / rect.height) };
}
function begin(event: PointerEvent) {
    if (event.button !== 0 || !event.isPrimary || drag.value) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    drag.value = { id: event.pointerId, ...point(event) };
}
function move(event: PointerEvent) {
    const d = drag.value;
    if (!d || d.id !== event.pointerId) return;
    const { x, y } = point(event);
    d.box = { x: Math.min(x, d.x), y: Math.min(y, d.y), w: Math.abs(x - d.x), h: Math.abs(y - d.y) };
}
function end(event: PointerEvent) {
    if (drag.value?.id !== event.pointerId) return;
    if (event.type === 'pointerup') {
        move(event);
        const box = drag.value.box;
        if (box && box.w >= 0.01 && box.h >= 0.01) props.author[area.value] = box;
    }
    drag.value = undefined;
}
function restoreArea() {
    drag.value = undefined;
    delete props.author[area.value];
}
function limit(r: Region, field: keyof Region) {
    const opposite = { x: r.w, y: r.h, w: r.x, h: r.y };
    return Math.floor((1 - opposite[field]) * 1000 + 1e-7);
}
function setField(field: keyof Region, event: Event) {
    if (region.value) region.value[field] = (event.target as HTMLInputElement).valueAsNumber / 1000;
}
</script>

<template>
    <div class="editor">
        <div class="choices pane-picker" role="group" aria-label="取景工作区">
            <button type="button" :aria-pressed="pane === 'author'" @click="pane = 'author'">作者框选</button>
            <button type="button" :aria-pressed="pane === 'player'" @click="pane = 'player'">预览与校准</button>
        </div>
        <div class="pair workspace" :data-pane="pane">
            <section aria-label="作者取景">
                <label class="row"><strong>原图镜别</strong>
                    <select v-model="author.shot">
                        <option v-for="(name, key) in shots" :key="key" :value="key">{{ name }}</option>
                    </select>
                </label>
                <div class="well">
                    <div v-if="baseUrl && !failed" :key="baseUrl" class="surface"
                        @pointerdown.prevent="begin" @pointermove="move" @pointerup="end"
                        @pointercancel="end" @lostpointercapture="end">
                        <img :src="baseUrl" alt="立绘原图" draggable="false" @error="failed = true">
                        <span v-if="outline" class="outline" :style="outline"></span>
                    </div>
                    <span v-else role="status">{{ failed ? '原图加载失败' : '暂无原图' }}</span>
                </div>
                <div class="choices" role="group" aria-label="框选区域">
                    <button v-for="(name, key) in regions" :key="key" type="button" :aria-pressed="area === key"
                        :aria-label="`${name}，${author[key] ? '已框选' : '自动'}`" @click="area = key">
                        {{ name }}{{ author[key] ? ' ✓' : '' }}
                    </button>
                </div>
                <small>在原图拖出矩形，或用下方控件设置范围。</small>
                <div class="row">
                    <span aria-live="polite">{{ regions[area] }} · {{ region ? '手动' : '自动' }}</span>
                    <button v-if="region" type="button" @click="restoreArea">恢复自动</button>
                    <button v-else type="button" @click="author[area] = { x: .25, y: .1, w: .5, h: .5 }">手动设置</button>
                </div>
                <details v-if="region" open>
                    <summary>微调选区</summary>
                    <label v-for="(name, key) in fields" :key="key" class="slider">
                        {{ name }}
                        <input type="range" :min="key === 'w' || key === 'h' ? 10 : 0" :max="limit(region, key)"
                            :value="Math.round(region[key] * 1000)" :aria-valuetext="`${(region[key] * 100).toFixed(1)}%`"
                            @input="setField(key, $event)">
                        <span>{{ (region[key] * 100).toFixed(1) }}%</span>
                    </label>
                </details>
            </section>

            <section aria-label="预览与玩家调节">
                <label class="row"><strong>个人预览</strong>
                    <select v-model="mode">
                        <option v-for="(name, key) in modes" :key="key" :value="key">{{ name }}</option>
                    </select>
                </label>
                <div class="well">
                    <div v-if="url && baseUrl" class="slot" :class="mode">
                        <div class="stgal-frame-viewport" :style="frameStyle(spriteProbe(baseUrl), author, player, edges, mode)">
                            <img ref="preview" class="stgal-framed-image" :src="url" :alt="`${modes[mode]}取景预览`" draggable="false">
                        </div>
                    </div>
                    <span v-else>暂无预览</span>
                </div>
                <button type="button" @click="playCamera">预览运镜 · 起镜 → 头部</button>
                <div class="choices" role="group" aria-label="玩家调节布局">
                    <button type="button" :aria-pressed="layout === 'adv'" @click="editLayout('adv')">ADV 调节</button>
                    <button type="button" :aria-pressed="layout === 'nvl'" @click="editLayout('nvl')">NVL 调节</button>
                </div>
                <label v-for="(name, key) in adjustments" :key="key" class="slider">
                    {{ name }}
                    <input v-model.number="adjustment[key]" type="range" :min="key === 'zoom' ? 50 : -50"
                        :max="key === 'zoom' ? 200 : 50" :aria-valuetext="`${adjustment[key]}%`">
                    <span>{{ adjustment[key] }}%</span>
                </label>
                <div class="row">
                    <label><input v-model="adjustment.fixed" type="checkbox"> 固定并覆盖自动取景</label>
                    <button type="button" @click="Object.assign(adjustment, { x: 0, y: 0, zoom: 100, fixed: false })">还原 {{ layout.toUpperCase() }}</button>
                </div>
            </section>
        </div>
        <section aria-label="边缘处理">
            <div class="row">
                <label><strong>全局柔边</strong>
                    <select v-model="edges.mode">
                        <option v-for="(name, key) in edgeModes" :key="key" :value="key">{{ name }}</option>
                    </select>
                </label>
                <button type="button" @click="Object.assign(edges, { mode: 'fade', bottom: 9, side: 4 })">还原边缘</button>
            </div>
            <div v-if="edges.mode !== 'raw'" class="pair">
                <label v-for="(name, key) in edgeFields" :key="key" class="slider">
                    {{ name }}
                    <input v-model.number="edges[key]" type="range" min="0" :max="key === 'bottom' ? 35 : 20" :aria-valuetext="`${edges[key]}%`">
                    <span>{{ edges[key] }}%</span>
                </label>
            </div>
        </section>
    </div>
</template>

<style scoped>
.editor {
    container-type: inline-size;
    --well-height: clamp(160px, 30cqh, 300px);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    color: var(--ix-ink, inherit);
    font-size: 14px;
    line-height: 1.45;
}
.pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 255px), 1fr)); gap: 12px; }
.pane-picker { display: none; }
@container (max-width: 530px) {
    .pane-picker { display: flex; }
    .workspace[data-pane="author"] > section:last-child,
    .workspace[data-pane="player"] > section:first-child { display: none; }
    .workspace { --well-height: clamp(145px, 26cqh, 225px); }
}
section { background: color-mix(in srgb, var(--ix-ink) 3%, transparent); display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 12px; border: 1px solid var(--ix-line); border-radius: 12px; }
.row, .choices, label { align-items: center; flex-wrap: wrap; gap: 6px; }
.row, .choices:not(.pane-picker), label { display: flex; }
.row { justify-content: space-between; }
.choices button { flex: 1 1 auto; }
button, select {
    max-width: 100%; min-width: 0; width: auto; min-height: 36px; padding: 5px 9px;
    border-radius: 8px; border: 1px solid var(--ix-line); background: var(--ix-plate); color: inherit;
    cursor: pointer; font: inherit; margin: 0;
}
button[aria-pressed="true"] { font-weight: 650; border-color: var(--ix-accent); background: color-mix(in srgb, var(--ix-accent) 13%, transparent); }
button:hover, select:hover { border-color: var(--ix-accent); }
.editor :focus-visible { outline: 2px solid var(--ix-accent); outline-offset: 2px; }
small, summary { font-size: 13px; }
summary { cursor: pointer; padding-block: 5px; }
.slider { display: grid; grid-template-columns: auto minmax(0, 1fr) 4em; gap: 8px; }
.slider span { text-align: right; font-variant-numeric: tabular-nums; }
input { accent-color: var(--ix-accent); margin: 0; }
input[type="range"] { width: 100%; min-width: 0; min-height: 32px; cursor: pointer; }
.well {
    height: var(--well-height); display: flex; align-items: center; justify-content: center;
    overflow: hidden; border-radius: 8px; background: repeating-conic-gradient(#80808022 0 25%, #8080800b 0 50%) 0 0 / 20px 20px;
}
.surface { position: relative; max-width: 100%; cursor: crosshair; touch-action: none; user-select: none; overflow: hidden; }
.surface img { display: block; max-width: 100%; max-height: var(--well-height); width: auto; height: auto; pointer-events: none; }
.outline { position: absolute; box-sizing: border-box; border: 2px solid white; box-shadow: inset 0 0 0 1px #111, 0 0 0 800px #09121c66; pointer-events: none; }
.slot { position: relative; height: 100%; max-width: 100%; aspect-ratio: 3 / 4; overflow: hidden; background: #80808026; }
.slot.nvl { aspect-ratio: 2 / 3; }
.slot.compact { aspect-ratio: 4 / 5; }
.slot.head, .slot.start { width: min(100%, var(--well-height)); height: auto; aspect-ratio: 1; }
.slot.start { aspect-ratio: 4 / 3; }
@media (pointer: coarse) { button, select, .slider { min-height: 42px; } }
@container (max-width: 320px) { section { padding: 7px; } button, select { padding-inline: 6px; } }
</style>
