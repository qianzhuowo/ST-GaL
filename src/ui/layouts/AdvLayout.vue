<script setup lang="ts">
// ADV 布局：背景场景条 + 两侧立绘席位 + 底部对话框。
// M2 阶段立绘为占位名牌（M3 接图包后换成真实立绘图）。
import { computed } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import CgSlot from '@/ui/CgSlot.vue';
import ItemCard from '@/ui/ItemCard.vue';

const props = defineProps<{ store: ReaderStore }>();

const current = computed(() => props.store.current.value);
const slots = computed(() => props.store.slots.value);
const scene = computed(() => props.store.scene.value);

const speakerName = computed(() => {
    const step = current.value;
    if (!step) return '';
    const event = step.event;
    if (event.kind === 'say' || event.kind === 'thought') return event.character;
    return '';
});

const bodyText = computed(() => {
    const step = current.value;
    if (!step) return '';
    const event = step.event;
    if (event.kind === 'say' || event.kind === 'thought' || event.kind === 'narration') return event.text;
        if (event.kind === 'image') return '';
    return '';
});

const isThought = computed(() => current.value?.event.kind === 'thought');
const activeSeat = computed(() => {
    const step = current.value;
    if (!step) return null;
    const event = step.event;
    if (event.kind !== 'say' && event.kind !== 'thought') return null;
    if (slots.value.left === event.character) return 'left';
    if (slots.value.right === event.character) return 'right';
    return null;
});

function sceneLabel(): string {
    const s = scene.value;
    return [s.location, s.time, s.weather].filter(Boolean).join(' · ');
}
</script>

<template>
    <div class="stgal-adv" @click="store.next()">
        <div
            v-if="store.backgroundUrl.value"
            class="stgal-adv-bg"
            :style="{ backgroundImage: `url(&quot;${store.backgroundUrl.value}&quot;)` }"
        ></div>
        <div v-if="sceneLabel()" class="stgal-adv-scene">{{ sceneLabel() }}</div>

        <div class="stgal-adv-cast">
            <template v-for="seat in (['left', 'right'] as const)" :key="seat">
                <div
                    v-if="slots[seat]"
                    class="stgal-adv-sprite"
                    :class="[`stgal-adv-sprite-${seat}`, {
                        'stgal-adv-sprite-active': activeSeat === seat,
                        'stgal-adv-sprite-has-img': !!store.spriteUrl(slots[seat]),
                    }]"
                    :data-stgal-actor="slots[seat]"
                >
                    <img v-if="store.spriteUrl(slots[seat])" class="stgal-sprite-img" :src="store.spriteUrl(slots[seat])!" :alt="slots[seat]!" draggable="false">
                    <span v-else>{{ slots[seat] }}</span>
                </div>
            </template>
        </div>

        <CgSlot v-if="current?.event.kind === 'image'" :store="store" :step="current" variant="stage" />
        <ItemCard v-else-if="current?.event.kind === 'item'" :key="current.index" :item="current.event" variant="stage" />

        <div class="stgal-adv-dialog" v-if="current?.event.kind !== 'image' && current?.event.kind !== 'item'" :class="{ 'stgal-adv-dialog-thought': isThought }">
            <div v-if="speakerName" class="stgal-adv-name">{{ speakerName }}</div>
            <div class="stgal-adv-text">{{ bodyText }}</div>
            <div class="stgal-adv-hint" v-if="!store.atEnd.value">▼</div>
        </div>
    </div>
</template>
