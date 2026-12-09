<script setup lang="ts">
// 选项按钮（P6）：最新楼最后一页读到选项时，显示在对话框上方（NVL 在舞台底部）。外观全由皮肤的 choiceRules 决定
// （.igs-option-bubbles > .igs-option-bubble，切图皮肤用 choice / hover / active 切图），这里只管位置、字号与行为。
// 点击 = store.choose（写进酒馆输入框并按设置发送或只填入）；键盘（数字键、↑↓、Esc）在 ReaderShell 的快捷键分发里。
import { computed, nextTick, ref, watch } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import { choiceVersion } from '@/ui/settings/state';

const props = defineProps<{ store: ReaderStore; settings: { choices: { fontSize: number } } }>();

const set = computed(() => props.store.choices.value);
const style = computed(() => (void choiceVersion.value, { '--igs-option-font-size': `${props.settings.choices.fontSize}px` }));

const listEl = ref<HTMLElement | null>(null);
// ↑↓ 高亮：把焦点移到那个按钮上（皮肤的 :focus-visible 描边可见，回车由按钮自己处理）
watch(() => props.store.choiceFocus.value, async (i) => {
    if (i < 0) return;
    await nextTick();
    const button = listEl.value?.querySelectorAll<HTMLButtonElement>('.igs-option-bubble')[i];
    button?.focus({ preventScroll: false });
    button?.scrollIntoView({ block: 'nearest' });
});
</script>

<template>
    <div
        v-if="set"
        ref="listEl"
        class="igs-option-bubbles"
        role="group"
        aria-label="选项"
        :data-stgal-choice-source="set.source"
        :style="style"
        @click.stop
    >
        <button
            v-for="(text, i) in set.options"
            :key="`${set.floor}:${i}:${text}`"
            type="button"
            class="igs-option-bubble igs-bubble"
            :class="{ 'is-focus': store.choiceFocus.value === i }"
            :data-stgal-choice="i"
            :aria-keyshortcuts="i < 9 ? String(i + 1) : undefined"
            :title="i < 9 ? `按 ${i + 1} 选择` : undefined"
            @click="store.choose(i)"
        >{{ text }}</button>
    </div>
</template>
