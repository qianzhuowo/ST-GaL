<script setup lang="ts">
import { computed, ref, watch } from 'vue';
const props = defineProps<{ source?: Blob; diameter: number; restore: boolean }>();
const emit = defineEmits<{ begin: [e: PointerEvent]; move: [e: PointerEvent]; finish: [e: PointerEvent] }>();
const surface = ref<HTMLCanvasElement>();
const board = ref<HTMLElement>();
const background = ref('grid');
const original = ref('');
const compare = ref(false);
const hand = ref(false);
const scale = ref(1), x = ref(0), y = ref(0);
const brush = ref<{ left: string; top: string; width: string }>();
const transform = computed(() => `translate(${x.value}px,${y.value}px) scale(${scale.value})`);
let drag: { id: number; x: number; y: number } | undefined;
function reset() { scale.value = 1; x.value = y.value = 0; brush.value = undefined; }
watch(() => props.source, (file, _, cleanup) => {
    reset(); compare.value = hand.value = false;
    if (!file) return;
    const url = URL.createObjectURL(file);
    original.value = url;
    cleanup(() => URL.revokeObjectURL(url));
});
function zoom(by: number, e?: WheelEvent) {
    const bounds = board.value!.getBoundingClientRect();
    const dx = e ? e.clientX - bounds.left - bounds.width / 2 : 0;
    const dy = e ? e.clientY - bounds.top - bounds.height / 2 : 0;
    const next = Math.max(1, Math.min(8, scale.value * by));
    if (next === 1) return reset();
    x.value = dx + (x.value - dx) * next / scale.value;
    y.value = dy + (y.value - dy) * next / scale.value;
    scale.value = next;
    brush.value = undefined;
}
function start(e: PointerEvent) {
    if (!e.isPrimary || !props.source) return;
    board.value!.focus({ preventScroll: true });
    if (hand.value || e.button === 1) {
        board.value!.setPointerCapture(e.pointerId);
        drag = { id: e.pointerId, x: e.clientX - x.value, y: e.clientY - y.value };
    } else if (!compare.value && e.target === surface.value) emit('begin', e);
}
function move(e: PointerEvent) {
    if (drag?.id === e.pointerId) {
        x.value = e.clientX - drag.x; y.value = e.clientY - drag.y;
        return;
    }
    const el = surface.value!;
    if (e.target !== el || hand.value || compare.value || !props.source) { brush.value = undefined; return; }
    const rect = board.value!.getBoundingClientRect();
    brush.value = { left: `${e.clientX - rect.left}px`, top: `${e.clientY - rect.top}px`, width: `${props.diameter * el.getBoundingClientRect().width / el.width}px` };
    emit('move', e);
}
function finish(e: PointerEvent) {
    if (drag?.id === e.pointerId) drag = undefined;
    else emit('finish', e);
    brush.value = undefined;
}
defineExpose({ surface });
</script>
<template>
    <section class="canvas-tools">
        <nav v-if="source">
            <button type="button" aria-label="缩小" @click="zoom(.8)">−</button>
            <button type="button" title="重置视图" @click="reset">{{ Math.round(scale * 100) }}%</button>
            <button type="button" aria-label="放大" @click="zoom(1.25)">＋</button>
            <button type="button" :aria-pressed="hand" @click="hand = !hand">平移</button>
            <button type="button" :aria-pressed="compare" @click="compare = !compare">{{ compare ? '返回成品' : '对照原图' }}</button>
            <select v-model="background" aria-label="检查底色"><option value="grid">棋盘格</option><option value="dark">深底</option><option value="light">浅底</option></select>
        </nav>
        <div ref="board" tabindex="0" class="board" :class="[background, { hand }]" @wheel="source && !($event.ctrlKey || $event.metaKey) && ($event.preventDefault(), zoom($event.deltaY < 0 ? 1.12 : 1/1.12, $event))" @pointerdown.prevent="start" @pointermove="move" @pointerup="finish" @pointercancel="finish" @lostpointercapture="finish" @pointerleave="brush = undefined">
            <span v-if="!source">选择本地立绘，或读取已有差分</span>
            <canvas ref="surface" v-show="source && !compare" :style="{ transform }" aria-label="透明遮罩" />
            <img v-if="compare" :src="original" :style="{ transform }" draggable="false" alt="原始图片">
            <i v-if="brush" :style="brush" :class="{restore}" />
        </div>
    </section>
</template>
<style scoped>
.canvas-tools{display:flex;flex-direction:column;gap:8px;min-width:0;min-height:0}
nav{display:flex;gap:4px;flex-wrap:wrap}
button,select{font:inherit;color:inherit;background:#8882;border:1px solid #8887;border-radius:7px;padding:6px;cursor:pointer;max-width:100%}
button[aria-pressed=true]{background:#e3c995;color:#302316}
.board{flex:1;position:relative;overflow:hidden;display:grid;place-items:center;grid-template:100% / 100%;touch-action:none;min-height:0}
.grid{background:repeating-conic-gradient(#8882 0 25%,#8884 0 50%) 0 0/24px 24px}
.dark{background:#131620}.light{background:#fffefa}
canvas,img{max-width:100%;max-height:100%;width:auto;height:auto;grid-area:1/1;user-select:none}
canvas{cursor:crosshair}.hand,.hand canvas{cursor:grab}
i{position:absolute;aspect-ratio:1;pointer-events:none;transform:translate(-50%,-50%);border:1px solid white;box-shadow:0 0 0 1px #222;border-radius:50%;box-sizing:border-box}.restore{border-color:#66ffbb}
@media(max-width:760px){.canvas-tools{height:46vh;min-height:280px;flex:none}}
</style>
