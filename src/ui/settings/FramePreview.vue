<script lang="ts">
const modes = { adv: 'ADV', nvl: '电脑 NVL', compact: '手机 NVL（横 / 竖）', head: '头部', start: '起镜特写' };
export type PreviewMode = keyof typeof modes;
</script>
<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import { frameStyle, type AuthorFrame, type PlayerFrame, type FrameEdges } from '@/stage/framing';
import { prefersReducedMotion } from '@/ui/sprite-stage';
import { spriteProbe } from '@/ui/sprite-probe';
const props = defineProps<{ url: string; baseUrl: string; author: AuthorFrame; player: PlayerFrame; edges: FrameEdges }>();
const mode = defineModel<PreviewMode>({ default: 'adv' });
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
watch([mode, () => props.url, () => props.author, () => props.player], cancelMotion, { deep:true });
</script>
<template>
    <label class="row"><strong>个人预览</strong>
        <select v-model="mode" aria-label="取景模式">
            <option v-for="(name, key) in modes" :key="key" :value="key">{{ name }}</option>
        </select>
    </label>
    <div class="well">
        <div v-if="url && baseUrl" class="slot" :class="mode">
            <div class="stgal-frame-viewport" :style="frameStyle(spriteProbe(baseUrl), author, player, edges, mode)">
                <img ref="preview" class="stgal-framed-image" :src="url" :alt="`${modes[mode]}取景预览`" draggable="false">
            </div>
        </div>
        <span v-else>正在读取基准图…</span>
    </div>
    <button type="button" @click="playCamera">预览运镜 · 起镜 → 头部</button>
</template>
<style scoped>
.row { display:flex; align-items:center; gap:6px; justify-content:space-between; flex-wrap:wrap; }
.well { display:flex;align-items:center;justify-content:center;height:var(--well-height);background:#80808018;overflow:hidden; }
.slot { position: relative; height: 100%; max-width: 100%; aspect-ratio: 3 / 4; overflow: hidden; background: #80808026; }
.slot.nvl { aspect-ratio: 2 / 3; }
.slot.compact { aspect-ratio: 4 / 5; }
.slot.head, .slot.start { width: min(100%, var(--well-height)); height: auto; aspect-ratio: 1; }
.slot.start { aspect-ratio: 4 / 3; }
</style>
