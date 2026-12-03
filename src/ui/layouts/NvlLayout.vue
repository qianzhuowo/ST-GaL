<script setup lang="ts">
// NVL 舞台布局：左右两侧立绘席位 + 中间追加式消息流（qzgal RpScene 思路）。
// 与 ADV 共用同一游标与站位；发言者高亮。
import { computed, nextTick, ref, watch } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import CgSlot from '@/ui/CgSlot.vue';
import ItemCard from '@/ui/ItemCard.vue';
import ChallengeCard from '@/ui/ChallengeCard.vue';
import MahjongCard from '@/ui/MahjongCard.vue';

const props = defineProps<{ store: ReaderStore }>();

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

function text(step: (typeof history.value)[number]): string {
    const event = step.event;
    if (event.kind === 'say' || event.kind === 'thought' || event.kind === 'narration') return event.text;
    if (event.kind === 'image') return '';
    return '';
}
</script>

<template>
    <div class="stgal-nvl" @click="store.next()">
        <div
            v-if="store.backgroundUrl.value"
            class="stgal-nvl-bg"
            :style="{ backgroundImage: `url(&quot;${store.backgroundUrl.value}&quot;)` }"
        ></div>
        <div class="stgal-nvl-side stgal-nvl-side-left">
            <div
                v-if="slots.left"
                class="stgal-nvl-sprite"
                :class="{ 'stgal-nvl-sprite-active': activeActor === slots.left, 'stgal-nvl-sprite-has-img': !!store.spriteUrl(slots.left) }"
                :data-stgal-actor="slots.left"
            >
                <img v-if="store.spriteUrl(slots.left)" class="stgal-sprite-img" :src="store.spriteUrl(slots.left)!" :alt="slots.left" draggable="false">
                <span v-else>{{ slots.left }}</span>
            </div>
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
                <span v-else class="stgal-nvl-text">{{ text(step) }}</span>
            </div>
        </div>

        <div class="stgal-nvl-side stgal-nvl-side-right">
            <div
                v-if="slots.right"
                class="stgal-nvl-sprite"
                :class="{ 'stgal-nvl-sprite-active': activeActor === slots.right, 'stgal-nvl-sprite-has-img': !!store.spriteUrl(slots.right) }"
                :data-stgal-actor="slots.right"
            >
                <img v-if="store.spriteUrl(slots.right)" class="stgal-sprite-img" :src="store.spriteUrl(slots.right)!" :alt="slots.right" draggable="false">
                <span v-else>{{ slots.right }}</span>
            </div>
        </div>
    </div>
</template>
