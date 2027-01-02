<script setup lang="ts">
// 舞台背景（P5）：当前背景 + 至多一层旧背景的残影。背景地址变了，新图直接换上，旧图做成残影盖在上面，
// 按设置用 WAAPI 让残影消失（只动 opacity / clip-path，不引起重排）。规则在 stage/scene-direction.ts。
// 连续快速换图：上一层残影整层丢掉（换 key 重建），不叠层；跳过中、系统「减少动态效果」时直接切换。
// ADV、NVL 与纵向阅读（variant adv）共用。
import { computed, inject, nextTick, ref, shallowRef, watch } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import { TOOLBAR_KEY } from '@/ui/toolbar/buttons';
import { stageVersion } from '@/ui/settings/state';
import { prefersReducedMotion } from '@/ui/sprite-stage';
import { BLIND_COUNT, changeBackground, finishGhost, pickTransition, stripeClip, transitionTracks, type BgState } from '@/stage/scene-direction';
import { bgGradeStyle, type GradePlan } from '@/stage/scene-grade';

const props = defineProps<{ store: ReaderStore; variant: 'adv' | 'nvl' }>();
const ctx = inject(TOOLBAR_KEY)!.ctx;
const scene = computed(() => (void stageVersion.value, ctx.settings.scene));

/** 新背景最多等这么久解码，再开始让残影消失（同旧版 DECODE_TIMEOUT_MS） */
const DECODE_WAIT_MS = 1500;

const bg = shallowRef<BgState>({ url: props.store.backgroundUrl.value, ghost: null, token: 0 });
/** 当前显示的背景是哪个地点的：图包图还在读时背景地址会晚于地点变化，所以按「换图那一刻」比地点 */
let shownLocation = props.store.scene.value.location;

watch(
    () => [props.store.backgroundUrl.value, props.store.scene.value.location, props.store.grade.value] as const,
    ([url, location], before) => {
        if (url === bg.value.url) return;
        const sameLocation = Boolean(location) && location === shownLocation;
        shownLocation = location;
        const still = Boolean(ctx.playback.skip.value) || prefersReducedMotion();
        const choice = pickTransition({ settings: scene.value, from: bg.value.url, to: url, sameLocation, still });
        // 残影带着换图前那张图的调色（P9）：消失期间新旧两张各用各时段的色
        bg.value = changeBackground(bg.value, url, choice, before?.[2] ?? null);
        if (bg.value.ghost) void play(bg.value.ghost.token, url);
    },
);

/** 调色开着就一直挂叠层（没有计划时是白色 = 不变），换时段时颜色能过渡；关着不挂，不留任何混合层 */
const gradeOn = computed(() => scene.value.grade.enabled);
const gradeAttrs = (plan: GradePlan | null) => ({ 'data-stgal-grade': gradeOn.value ? plan?.key ?? '' : undefined, style: bgGradeStyle(plan) });

const ghostEl = ref<HTMLElement | null>(null);
const curtainEl = ref<HTMLElement | null>(null);

function decoded(url: string | null): Promise<void> {
    if (!url) return Promise.resolve();
    const img = new Image();
    img.src = url;
    return Promise.race([img.decode().catch(() => {}), new Promise<void>((r) => setTimeout(r, DECODE_WAIT_MS))]);
}

async function play(token: number, url: string | null): Promise<void> {
    await nextTick();
    await decoded(url);
    const ghost = bg.value.ghost;
    const el = ghostEl.value;
    if (!ghost || ghost.token !== token || !el) return;
    const anims: Animation[] = [];
    for (const track of transitionTracks(ghost.choice)) {
        const target = track.part === 'ghost' ? el : track.part === 'curtain' ? curtainEl.value : el.children[track.part];
        if (!target || typeof (target as HTMLElement).animate !== 'function') continue;
        try { anims.push((target as HTMLElement).animate(track.keyframes, track.options)); } catch { /* 不支持的关键帧：直接结束 */ }
    }
    // 被打断时（新残影换了 key、旧节点被移除）finished 会 reject，序号也对不上，什么都不做
    await Promise.all(anims.map((a) => a.finished)).catch(() => null);
    bg.value = finishGhost(bg.value, token);
}

const intertitle = computed(() => {
    const { store } = props;
    if (store.layout.value === 'log' || store.current.value?.event.kind !== 'narration' || ctx.dialogHidden.value) return null;
    const cast = props.variant === 'nvl' ? store.nvlCast : store.cast;
    if (cast.value.length || store.backgroundUrl.value) return null;
    const { location, time, weather } = store.scene.value;
    return { title: location || '旁白', caption: [time, weather].filter(Boolean).join(' · ') };
});
const urlCss = (url: string) => `url("${url.replace(/"/g, '%22')}")`;
</script>

<template>
    <div class="stgal-bg-layer" :class="`stgal-${variant}-bg-layer`" aria-hidden="true">
        <div v-if="intertitle" class="stgal-intertitle">
            <span>✦</span>
            <strong>{{ intertitle.title }}</strong>
            <small v-if="intertitle.caption">{{ intertitle.caption }}</small>
        </div>
        <div v-if="bg.url" class="stgal-bg-img" :class="`stgal-${variant}-bg`" :data-stgal-grade="gradeAttrs(store.grade.value)['data-stgal-grade']" :style="{ backgroundImage: urlCss(bg.url), ...gradeAttrs(store.grade.value).style }"></div>
        <div
            v-if="bg.ghost"
            :key="bg.ghost.token"
            ref="ghostEl"
            class="stgal-bg-ghost"
            :class="[`stgal-${variant}-bg`, { 'stgal-bg-img': bg.ghost.choice.effect !== 'blinds' }]"
            :data-stgal-transition="bg.ghost.choice.effect"
            :data-stgal-grade="gradeAttrs(bg.ghost.grade)['data-stgal-grade']"
            :style="{ ...(bg.ghost.choice.effect === 'blinds' ? {} : { backgroundImage: urlCss(bg.ghost.url) }), ...gradeAttrs(bg.ghost.grade).style }"
        >
            <template v-if="bg.ghost.choice.effect === 'blinds'">
                <div
                    v-for="i in BLIND_COUNT"
                    :key="i"
                    class="stgal-bg-stripe stgal-bg-img"
                    :data-stgal-grade="gradeAttrs(bg.ghost.grade)['data-stgal-grade']"
                    :style="{ backgroundImage: urlCss(bg.ghost.url), clipPath: stripeClip(i - 1) }"
                ></div>
            </template>
        </div>
    </div>
    <div v-if="bg.ghost?.choice.effect === 'black'" :key="`c${bg.ghost.token}`" ref="curtainEl" class="stgal-bg-curtain" :class="`stgal-${variant}-bg-curtain`" aria-hidden="true"></div>
</template>
