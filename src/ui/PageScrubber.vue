<script setup lang="ts">
// 页码进度条（P11，移植自 qzGaLSystem page-scrubber.js，原作者授权）：纵向阅读顶部的一条细线，只管当前楼的页。
// 拖动时只动手柄与「n / 总」气泡，松手才跳页（免得划过的每一页都渲染一遍）；点在条上不算点画面推进。
import { computed, ref } from 'vue';

const props = defineProps<{ index: number; total: number }>();
const emit = defineEmits<{ seek: [page: number] }>();

const el = ref<HTMLElement | null>(null);
const dragging = ref(-1);
const shown = computed(() => (dragging.value >= 0 ? dragging.value : props.index));
const pct = computed(() => `${(props.total > 1 ? (shown.value / (props.total - 1)) * 100 : 0).toFixed(2)}%`);

function pageAt(clientX: number): number {
    const box = el.value!.getBoundingClientRect();
    const ratio = box.width > 0 ? Math.max(0, Math.min(1, (clientX - box.left) / box.width)) : 0;
    return Math.round(ratio * (props.total - 1));
}
function down(e: PointerEvent): void {
    el.value?.setPointerCapture?.(e.pointerId);
    dragging.value = pageAt(e.clientX);
}
function move(e: PointerEvent): void {
    if (dragging.value >= 0) dragging.value = pageAt(e.clientX);
}
function up(e: PointerEvent): void {
    if (dragging.value < 0) return;
    const page = e.type === 'pointercancel' ? -1 : dragging.value;
    dragging.value = -1;
    if (page >= 0 && page !== props.index) emit('seek', page);
}
</script>

<template>
    <div
        ref="el"
        class="stgal-scrubber"
        :class="{ 'is-dragging': dragging >= 0 }"
        role="slider"
        aria-label="页码进度"
        aria-valuemin="1"
        :aria-valuemax="total"
        :aria-valuenow="shown + 1"
        @pointerdown.stop="down"
        @pointermove="move"
        @pointerup.stop="up"
        @pointercancel="up"
        @click.stop
    >
        <div class="stgal-scrubber-track"></div>
        <div class="stgal-scrubber-fill" :style="{ width: pct }"></div>
        <div class="stgal-scrubber-knob" :style="{ left: pct }"></div>
        <div class="stgal-scrubber-tip" :style="{ left: pct }">{{ shown + 1 }} / {{ total }}</div>
    </div>
</template>
