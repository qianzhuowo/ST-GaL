<script setup lang="ts">
// NVL 舞台布局：立绘层（P7：最多 3 人，两侧 11 / 89，中席在正文上方）+ 中间追加式消息流（qzgal RpScene 思路）。
// 与 ADV 共用同一游标与站位（store.cast）；发言者高亮。
import { computed, inject, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { TOOLBAR_KEY } from '@/ui/toolbar/buttons';
import { useSpriteStage } from '@/ui/sprite-stage';
import StageBackground from '@/ui/StageBackground.vue';
import type { ReaderStore } from '@/ui/reader-store';
import CgSlot from '@/ui/CgSlot.vue';
import ItemCard from '@/ui/ItemCard.vue';
import ChallengeCard from '@/ui/ChallengeCard.vue';
import MahjongCard from '@/ui/MahjongCard.vue';

const props = defineProps<{ store: ReaderStore }>();
// 打字机只作用于当前这条；点画面推进同 ADV（打字中先显示整条、跳过中先停跳过）
const toolbarCtx = inject(TOOLBAR_KEY)!.ctx;
const playback = toolbarCtx.playback;
// 立绘层铺满舞台，两侧各留 22% 给立绘（中心 11% / 89%）；三人时中席与正文分区
const rootEl = ref<HTMLElement | null>(null);
const stage = useSpriteStage({ store: props.store, settings: toolbarCtx.settings, playback, root: rootEl, layout: 'nvl' });
const seats = stage.seats;
const hasArt = computed(() => seats.value.some(({ actor }) => props.store.spriteUrl(actor)));
const stream = ref<HTMLElement | null>(null);
const following = ref(true);
const batch = 32;
const count = ref(batch);
const end = computed(() => props.store.visibleSteps.value.indexOf(props.store.current.value!) + 1);
const history = computed(() => props.store.visibleSteps.value.slice(Math.max(0, end.value - count.value), end.value));

function pin() {
    const el = stream.value;
    if (el && following.value) el.scrollTop = el.scrollHeight;
}
function resume() {
    following.value = true;
    count.value = batch;
    void nextTick(pin);
}
async function onScroll() {
    const el = stream.value;
    if (!el) return;
    if (el.scrollHeight - el.clientHeight - el.scrollTop <= 12) {
        if (!following.value) resume();
        return;
    }
    if (following.value) {
        following.value = false;
        if (playback.auto.value) playback.toggleAuto();
        playback.stopSkip();
    }
    if (el.scrollTop > 80 || end.value <= count.value) return;
    const anchor = el.firstElementChild!;
    const top = anchor.getBoundingClientRect().top;
    count.value += batch;
    await nextTick();
    if (anchor.isConnected && !following.value) el.scrollTop += anchor.getBoundingClientRect().top - top;
}
// 舞台尺寸、异步图片与文字换行只在跟随时吸底。
const resize = new ResizeObserver(pin);
function observeRows() {
    resize.disconnect();
    if (!stream.value) return;
    resize.observe(stream.value);
    for (const row of stream.value.children) resize.observe(row);
    pin();
}
onMounted(observeRows);
onBeforeUnmount(() => resize.disconnect());
watch(history, observeRows, { flush: 'post' });
watch(props.store.chatEpoch, resume);
watch(end, (now, prev) => {
    if (now < prev) resume();
    else if (!following.value) count.value += now - prev;
});

function label(step: (typeof history.value)[number]): string {
    const event = step.event;
    return event.kind === 'say' || event.kind === 'thought' ? event.character : '';
}
const activeActor = computed(() => props.store.current.value && label(props.store.current.value));
const parts = playback.typedParts;
</script>

<template>
    <div ref="rootEl" class="stgal-nvl" v-bind="stage.rootAttrs.value" :data-has-art="hasArt ? '' : undefined" @click="following && playback.advance()">
        <StageBackground :store="store" variant="nvl" />
        <TransitionGroup tag="div" class="stgal-nvl-cast" :data-stgal-cast-count="seats.length" :css="false" move-class="stgal-cast-move" @enter="stage.onEnter" @leave="stage.onLeave">
            <div
                v-for="{ actor } in seats"
                :key="actor"
                class="stgal-nvl-sprite"
                :class="{ 'stgal-nvl-sprite-active': activeActor === actor, 'stgal-nvl-sprite-has-img': !!store.spriteUrl(actor) }"
                :data-stgal-actor="actor"
                v-bind="stage.seatAttrs(actor)"
                :data-igs-tier="stage.tierOf(actor)"
                :style="stage.spriteStyle(actor)"
            >
                <img v-if="store.spriteUrl(actor)" class="stgal-sprite-img" :src="store.spriteUrl(actor)!" :alt="actor" draggable="false">
                <span v-else>{{ actor }}</span>
            </div>
        </TransitionGroup>

        <div ref="stream" class="stgal-nvl-stream" @scroll.passive="onScroll">
            <div
                v-for="step in history"
                :key="step.index"
                :data-side="store.nvlSide(step)"
                class="stgal-nvl-entry"
                :class="{
                    'stgal-nvl-entry-current': step.index === store.cursor.value,
                    'stgal-nvl-entry-narration': step.event.kind === 'narration',
                    'stgal-nvl-entry-thought': step.event.kind === 'thought',
                }"
            >
                <span v-if="label(step)" class="stgal-nvl-name">{{ label(step) }}</span>
                <CgSlot v-if="step.event.kind === 'image'" :store="store" :step="step" variant="inline" />
                <ItemCard v-else-if="step.event.kind === 'item'" :item="step.event" variant="inline" />
                <ChallengeCard v-else-if="step.event.kind === 'challenge'" :challenge="step.event" :floor="step.floor" variant="inline" />
                <MahjongCard v-else-if="step.event.kind === 'mahjong'" :mahjong="step.event" :floor="step.floor" variant="inline" />
                <span
                    v-else
                    class="stgal-nvl-text"
                    :data-igs-typewriter="step.index === store.cursor.value ? (playback.isTyping.value ? 'running' : 'complete') : undefined"
                >{{ parts(step)[0] }}<span v-if="parts(step)[1]" class="stgal-type-rest" aria-hidden="true">{{ parts(step)[1] }}</span></span>
            </div>
        </div>
        <button v-if="!following" type="button" class="stgal-nvl-return" @click.stop="resume">↓ 返回当前</button>
    </div>
</template>
