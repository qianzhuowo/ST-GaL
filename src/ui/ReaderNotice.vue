<script setup lang="ts">
// 轻提示：快存成功、快读无档、读档找回 / swipe 不同、档位已满等。顶栏下方居中浮一条，不接收点击（不挡操作），几秒后淡出。
// 外观跟随皮肤：皮肤 hud.toast 写到 .stgal-notice（skins/parts/hud.ts），没写的皮肤用工具栏那套 --igs-bar-* 变量。
import { onBeforeUnmount, ref, watch } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';

const props = defineProps<{ store: ReaderStore }>();

/** 显示时长（ms）：字多的多留一会 */
const durationOf = (text: string) => Math.min(5000, 2200 + text.length * 60);

const text = ref('');
let timer: ReturnType<typeof setTimeout> | null = null;

watch(() => props.store.notice.value, (notice) => {
    if (timer) clearTimeout(timer);
    timer = null;
    if (!notice) return;
    text.value = notice.text;
    timer = setTimeout(() => { text.value = ''; props.store.notice.value = null; }, durationOf(notice.text));
});

onBeforeUnmount(() => { if (timer) clearTimeout(timer); });
</script>

<template>
    <Transition name="stgal-notice">
        <div v-if="text" class="stgal-notice" role="status" aria-live="polite" data-stgal-notice>{{ text }}</div>
    </Transition>
</template>
