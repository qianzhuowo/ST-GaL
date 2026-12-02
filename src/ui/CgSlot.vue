<script setup lang="ts">
// 插图位：已有图 → 显示；进行中 → 状态；失败/空 → 「生成插图」按钮。三布局共用。
import { computed, ref } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import type { Step } from '@/stage/script';

const props = defineProps<{ store: ReaderStore; step: Step; variant: 'stage' | 'inline' }>();
const failure = ref('');

const view = computed(() => props.store.cgView(props.step));
const state = computed(() => {
    const v = view.value;
    if (!v) return 'empty';
    if (v.job && v.job.state !== 'error') return v.job.state;
    if (v.url) return 'done';
    if (v.job?.state === 'error') return 'error';
    return 'empty';
});
const label = computed(() => {
    switch (state.value) {
        case 'writing': return '正在写插图提示词…';
        case 'drawing': return '正在出图…';
        case 'error': return `出图失败：${view.value?.job?.state === 'error' ? view.value.job.message : failure.value}`;
        default: return `插图 ${view.value?.target.slot ?? ''}`;
    }
});

async function generate(): Promise<void> {
    failure.value = '';
    try {
        await props.store.generateCgAt(props.step);
    } catch (error) {
        failure.value = (error as Error)?.message ?? String(error);
    }
}
</script>

<template>
    <div
        class="stgal-cg"
        :class="`stgal-cg-${variant}`"
        :data-stgal-cg-slot="view?.target.slot"
        :data-stgal-cg-state="state"
    >
        <img v-if="view?.url" class="stgal-cg-img" :src="view.url" :title="view.prompt" alt="" draggable="false">
        <div v-if="state !== 'done'" class="stgal-cg-status">
            <span>{{ label }}</span>
            <button
                v-if="state === 'empty' || state === 'error'"
                type="button"
                class="stgal-cg-generate"
                data-stgal-cg-generate
                @click.stop="generate"
            >{{ state === 'error' ? '重试' : '生成插图' }}</button>
        </div>
        <button
            v-else-if="variant === 'stage'"
            type="button"
            class="stgal-cg-regenerate"
            title="重新生成"
            data-stgal-cg-regenerate
            @click.stop="generate"
        >↻</button>
    </div>
</template>
