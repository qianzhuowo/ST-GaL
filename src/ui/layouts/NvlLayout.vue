<script setup lang="ts">
// NVL 舞台布局：左右两侧立绘席位 + 中间追加式消息流（qzgal RpScene 思路）。
// 与 ADV 共用同一游标与站位；发言者高亮。
import { computed, inject, nextTick, ref, watch } from 'vue';
import { TOOLBAR_KEY } from '@/ui/toolbar/buttons';
import { useSpriteStage } from '@/ui/sprite-stage';
import type { ReaderStore } from '@/ui/reader-store';
import CgSlot from '@/ui/CgSlot.vue';
import ItemCard from '@/ui/ItemCard.vue';
import ChallengeCard from '@/ui/ChallengeCard.vue';
import MahjongCard from '@/ui/MahjongCard.vue';

const props = defineProps<{ store: ReaderStore }>();
// 打字机只作用于当前这条；点画面推进同 ADV（打字中先显示整条、跳过中先停跳过）
const toolbarCtx = inject(TOOLBAR_KEY)!.ctx;
const playback = toolbarCtx.playback;
// 两侧立绘栏各占 22%，席位中心约在 11% / 89%
const rootEl = ref<HTMLElement | null>(null);
const stage = useSpriteStage({ store: props.store, settings: toolbarCtx.settings, playback, root: rootEl, seatX: { left: 11, right: 89 } });

const slots = computed(() => props.store.slots.value);
const history = computed(() => props.store.visibleHistory.value);
const current = computed(() => props.store.current.value);

const activeActor = computed(() => {
    const event = current.value?.event;
    return event && (event.kind === 'say' || event.kind === 'thought') ? event.character : null;
});

const streamRef = ref<HTMLElement | null>(null);
watch(
    () => props.store.cursor.value,
    async () => {
        await nextTick();
        streamRef.value?.scrollTo({ top: streamRef.value.scrollHeight });
    },
);

function label(step: (typeof history.value)[number]): string {
    const event = step.event;
    if (event.kind === 'say' || event.kind === 'thought') return event.character;
    return '';
}

function parts(step: (typeof history.value)[number]): [string, string] {
    return playback.typedParts(step);
}
</script>

<template>
    <div ref="rootEl" class="stgal-nvl" v-bind="stage.rootAttrs.value" @click="playback.advance()">
        <div
            v-if="store.backgroundUrl.value"
            class="stgal-nvl-bg"
            :style="{ backgroundImage: `url(&quot;${store.backgroundUrl.value}&quot;)` }"
        ></div>
        <div class="stgal-nvl-side stgal-nvl-side-left">
            <Transition :css="false" @enter="stage.onEnter" @leave="stage.onLeave">
                <div
                    v-if="slots.left"
                    :key="slots.left"
                    class="stgal-nvl-sprite"
                    :class="{ 'stgal-nvl-sprite-active': activeActor === slots.left, 'stgal-nvl-sprite-has-img': !!store.spriteUrl(slots.left) }"
                    :data-stgal-actor="slots.left"
                    data-stgal-seat="left"
                    :data-igs-tier="stage.tierOf(slots.left)"
                    :style="stage.spriteStyle(slots.left)"
                >
                    <img v-if="store.spriteUrl(slots.left)" class="stgal-sprite-img" :src="store.spriteUrl(slots.left)!" :alt="slots.left" draggable="false">
                    <span v-else>{{ slots.left }}</span>
                </div>
            </Transition>
        </div>

        <div ref="streamRef" class="stgal-nvl-stream">
            <div
                v-for="step in history"
                :key="step.index"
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

        <div class="stgal-nvl-side stgal-nvl-side-right">
            <Transition :css="false" @enter="stage.onEnter" @leave="stage.onLeave">
                <div
                    v-if="slots.right"
                    :key="slots.right"
                    class="stgal-nvl-sprite"
                    :class="{ 'stgal-nvl-sprite-active': activeActor === slots.right, 'stgal-nvl-sprite-has-img': !!store.spriteUrl(slots.right) }"
                    :data-stgal-actor="slots.right"
                    data-stgal-seat="right"
                    :data-igs-tier="stage.tierOf(slots.right)"
                    :style="stage.spriteStyle(slots.right)"
                >
                    <img v-if="store.spriteUrl(slots.right)" class="stgal-sprite-img" :src="store.spriteUrl(slots.right)!" :alt="slots.right" draggable="false">
                    <span v-else>{{ slots.right }}</span>
                </div>
            </Transition>
        </div>
    </div>
</template>
