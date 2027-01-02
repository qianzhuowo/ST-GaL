<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';

const props = defineProps<{ tint?: string }>();
const field = ref<HTMLCanvasElement>();
let dispose: () => void;

onMounted(() => {
    const canvas = field.value!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let ink = getComputedStyle(canvas).color;
    watch(() => props.tint, () => {
        ink = getComputedStyle(canvas).color;
        if (reduced.matches) draw(0);
    }, { flush: 'post' });
    let w = 0, h = 0, frame = 0, last = 0;
    const cells = Array.from({ length: 96 }, (_, i) => ({
        x: (i * 73 % 97) / 97, y: (i * i * 17 % 199) / 199, phase: i * 2.39,
    }));

    const draw = (t: number) => {
        const portrait = h >= w;
        const step = portrait ? 30 : 42;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = ctx.strokeStyle = ink;
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.globalAlpha = .075;
        ctx.beginPath();
        for (let x = .5; x < w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
        for (let y = .5; y < h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
        ctx.stroke();
        for (const c of cells) {
            const x = Math.floor(w * c.x / step) * step + .5;
            const y = Math.floor(h * c.y / step) * step + .5;
            const pulse = (.5 + .5 * Math.sin(t * 1.4 + c.phase)) ** 4;
            ctx.globalAlpha = pulse * .07;
            ctx.fillRect(x, y, step, step);
            ctx.globalAlpha = .09 + pulse * .48;
            ctx.fillRect(x - 1, y - 1, 2, 2);
            if (pulse > .1) ctx.fillText(Math.floor(t + c.phase * 17).toString(16).slice(-2).toUpperCase(), x + step / 2, y + step / 2 + 3);
        }
        // 光迹沿网格交错传输，尾部逐段衰减。
        for (let lane = 1; lane * step < h; lane += 2) {
            const head = (lane * 137 + t * (45 + lane % 5 * 12)) % (w + 120);
            for (let i = 0; i < 16; i++) {
                ctx.globalAlpha = .7 * (1 - i / 16) ** 2;
                ctx.fillRect(head - i * 7, lane * step, i ? 5 : 3, i ? 1 : 2);
            }
        }
    };
    function tick(now: number) {
        if (now - last >= 40) {
            draw(now / 1000);
            last = now;
        }
        frame = requestAnimationFrame(tick);
    }
    const sync = () => {
        cancelAnimationFrame(frame);
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        if (!w || !h || document.hidden) return;
        const scale = Math.min(devicePixelRatio, 1.5, 2048 / Math.max(w, h));
        canvas.width = Math.round(w * scale);
        canvas.height = Math.round(h * scale);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        draw(0);
        if (!reduced.matches) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(sync);
    resize.observe(canvas);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    dispose = () => {
        cancelAnimationFrame(frame);
        resize.disconnect();
        reduced.removeEventListener('change', sync);
        document.removeEventListener('visibilitychange', sync);
    };
});
onUnmounted(() => dispose?.());
</script>

<template><canvas ref="field" aria-hidden="true" /></template>

<style scoped>
canvas {
    color:var(--accent);
    position:absolute; inset:0; width:100%; height:100%; pointer-events:none;
    mask:radial-gradient(ellipse 24% 38% at 67% 38%,transparent 55%,black),linear-gradient(90deg,#000a, #0004 18% 27%,black 43%);
    mask-composite:intersect;
}
@container stgal-stage (orientation:portrait) {
    canvas { mask:radial-gradient(ellipse 40% 23% at 50% 22%,transparent 50%,black),linear-gradient(black 54%,#0004 65%,#0009); mask-composite:intersect; }
}
</style>
