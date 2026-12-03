<script setup lang="ts">
// 日志布局：纵向全量回看，可点击任意条目把游标跳到该步。
import { computed } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import CgSlot from '@/ui/CgSlot.vue';
import ItemCard from '@/ui/ItemCard.vue';
import ChallengeCard from '@/ui/ChallengeCard.vue';
import MahjongCard from '@/ui/MahjongCard.vue';
import { isVisibleStep } from '@/stage/script';

const props = defineProps<{ store: ReaderStore }>();

const entries = computed(() => props.store.steps.value.filter(isVisibleStep));

function label(step: (typeof entries.value)[number]): string {
    const event = step.event;
    if (event.kind === 'say' || event.kind === 'thought') return event.character;
    return '';
}

function text(step: (typeof entries.value)[number]): string {
    const event = step.event;
    if (event.kind === 'say' || event.kind === 'thought' || event.kind === 'narration') return event.text;
    if (event.kind === 'image') return '';
    return '';
}

function jump(index: number): void {
    props.store.cursor.value = index;
    props.store.follow.value = false;
}
</script>

<template>
    <div class="stgal-log">
        <div
            v-for="step in entries"
            :key="step.index"
            class="stgal-log-entry"
            :class="{
                'stgal-log-entry-current': step.index === store.cursor.value,
                'stgal-log-entry-narration': step.event.kind === 'narration',
            }"
            @click="jump(step.index)"
        >
            <span v-if="label(step)" class="stgal-log-name">{{ label(step) }}</span>
            <CgSlot v-if="step.event.kind === 'image'" :store="store" :step="step" variant="inline" />
            <ItemCard v-else-if="step.event.kind === 'item'" :item="step.event" variant="inline" />
                <ChallengeCard v-else-if="step.event.kind === 'challenge'" :challenge="step.event" :floor="step.floor" variant="inline" />
                <MahjongCard v-else-if="step.event.kind === 'mahjong'" :mahjong="step.event" :floor="step.floor" variant="inline" />
            <span v-else class="stgal-log-text">{{ text(step) }}</span>
        </div>
    </div>
</template>
