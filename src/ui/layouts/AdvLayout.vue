<script setup lang="ts">
// ADV 布局：背景场景条 + 两侧立绘席位 + 底部对话框。
// M2 阶段立绘为占位名牌（M3 接图包后换成真实立绘图）。
import { computed } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';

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
    if (event.kind === 'image') return `【插图 ${event.ref}】`;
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
        <div v-if="sceneLabel()" class="stgal-adv-scene">{{ sceneLabel() }}</div>

        <div class="stgal-adv-cast">
            <div
                v-if="slots.left"
                class="stgal-adv-sprite stgal-adv-sprite-left"
                :class="{ 'stgal-adv-sprite-active': activeSeat === 'left' }"
            >{{ slots.left }}</div>
            <div
                v-if="slots.right"
                class="stgal-adv-sprite stgal-adv-sprite-right"
                :class="{ 'stgal-adv-sprite-active': activeSeat === 'right' }"
            >{{ slots.right }}</div>
        </div>

        <div class="stgal-adv-dialog" :class="{ 'stgal-adv-dialog-thought': isThought }">
            <div v-if="speakerName" class="stgal-adv-name">{{ speakerName }}</div>
            <div class="stgal-adv-text">{{ bodyText }}</div>
            <div class="stgal-adv-hint" v-if="!store.atEnd.value">▼</div>
        </div>
    </div>
</template>
