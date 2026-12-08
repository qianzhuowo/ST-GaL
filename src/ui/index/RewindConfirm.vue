<script setup lang="ts">
// 「重来」的就地确认条（楼层页、存档页右栏共用）：确认 → 建分支；存档时的版本与现在不同 → 再问一次要不要改用当前版本；
// 失败显示原因（没有做任何修改）。文案沿用旧版 turn-index-panel.js:710-714，并写明「会新开一个分支聊天，原聊天不变」。
import { ref } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import { REWIND_CONFIRM, REWIND_SWIPE_CONFIRM, type RewindTarget } from '@/reading/rewind';

const props = defineProps<{ store: ReaderStore; target: RewindTarget }>();
const emit = defineEmits<{ done: [] }>();

const stage = ref<'confirm' | 'swipe' | 'failed'>('confirm');
const failure = ref('');

async function go(useCurrentSwipe = false): Promise<void> {
    const result = await props.store.rewind(props.target, useCurrentSwipe);
    if (result.ok) { emit('done'); return; }
    if (result.reason === 'swipe-changed' && !useCurrentSwipe) { stage.value = 'swipe'; return; }
    failure.value = result.text;
    stage.value = 'failed';
}
</script>

<template>
    <div class="stgal-rewind" role="group" data-stgal-rewind-confirm :data-stage="stage">
        <p class="stgal-rewind-text">{{ stage === 'confirm' ? REWIND_CONFIRM : stage === 'swipe' ? REWIND_SWIPE_CONFIRM : failure }}</p>
        <div class="stgal-rewind-actions">
            <button
                v-if="stage !== 'failed'"
                type="button"
                class="stgal-ix-chip stgal-ix-primary"
                data-stgal-rewind="ok"
                :disabled="store.rewinding.value"
                @click="go(stage === 'swipe')"
            >{{ store.rewinding.value ? '正在建分支…' : stage === 'swipe' ? '当前版本' : '重来' }}</button>
            <button type="button" class="stgal-ix-chip" data-stgal-rewind="cancel" :disabled="store.rewinding.value" @click="emit('done')">{{ stage === 'failed' ? '知道了' : '取消' }}</button>
        </div>
    </div>
</template>
