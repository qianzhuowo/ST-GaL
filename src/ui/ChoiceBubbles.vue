<script setup lang="ts">
// 选项按钮（P6 / P13）：最新楼最后一页时显示在对话框上方（NVL、纵向在舞台底部）。外观全由皮肤的 choiceRules 决定
// （.igs-option-bubbles > .igs-option-bubble，切图皮肤用 choice / hover / active 切图），这里只管位置、宽度、字号与行为。
// 排列同旧版（reader-host.js:2388-2447）：主选项一项一个；常用行动排成一行小按钮；最后是「使用物品」。
// 「使用物品」点开后在同一个容器里换成物品面板（选物品 → 使用 / 交给在场角色 / 查看 / 返回）。
// 所有按钮最后都走 store（写进酒馆输入框只走 host/input.ts）；键盘（数字键、↑↓、Esc）在 ReaderShell 的快捷键分发里。
import { computed, nextTick, ref, watch } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import type { ChoiceSettings } from '@/stage/choices';
import { choiceVersion } from '@/ui/settings/state';
import { itemDrawer, itemImages } from '@/state/item-hook';
import { playUi } from '@/sound/sfx';

const props = defineProps<{ store: ReaderStore; settings: { choices: ChoiceSettings } }>();

const set = computed(() => props.store.choices.value);
const panel = computed(() => props.store.itemPanel.value);
const style = computed(() => (void choiceVersion.value, { '--igs-option-font-size': `${props.settings.choices.fontSize}px` }));
const pos = computed(() => (void choiceVersion.value, props.settings.choices.position));
const width = computed(() => (void choiceVersion.value, props.settings.choices.widthFollowsText ? 'text' : 'dialog'));
/** 按钮在 store.entries 里的下标：主选项 0…，常用行动接着数，「使用物品」最后 */
const quickBase = computed(() => set.value?.options.length ?? 0);
const itemsIndex = computed(() => quickBase.value + (set.value?.quick.length ?? 0));
const chosenItem = computed(() => (panel.value?.item ? set.value?.items.find((i) => i.name === panel.value!.item) ?? null : null));
const imageOf = (name: string) => (void itemImages.value, itemDrawer.value?.url(name) ?? null);

const listEl = ref<HTMLElement | null>(null);
// ↑↓ 高亮：把焦点移到那个按钮上（皮肤的 :focus-visible 描边可见，回车由按钮自己处理）
watch(() => props.store.choiceFocus.value, async (i) => {
    if (i < 0) return;
    await nextTick();
    const button = listEl.value?.querySelector<HTMLButtonElement>(`[data-stgal-choice="${i}"]`);
    button?.focus({ preventScroll: false });
    button?.scrollIntoView({ block: 'nearest' });
});
const hint = (i: number) => (i < 9 ? { 'aria-keyshortcuts': String(i + 1), title: `按 ${i + 1} 选择` } : {});
/** 悬停音（P16）：指针移进任一按钮时响（出口里 80ms 限频）；确认音在 store 的 choose / openItem / itemAction */
function onEnter(event: PointerEvent): void {
    if ((event.target as HTMLElement | null)?.matches?.('button')) playUi('hover');
}
</script>

<template>
    <div
        v-if="set"
        ref="listEl"
        class="igs-option-bubbles"
        role="group"
        aria-label="选项"
        :data-stgal-choice-source="set.source ?? 'none'"
        :data-igs-pos="pos"
        :data-igs-width="width"
        :data-igs-panel="panel ? 'item' : undefined"
        :style="style"
        @click.stop
        @pointerenter.capture="onEnter"
    >
        <template v-if="!panel">
            <button
                v-for="(text, i) in set.options"
                :key="`o:${set.floor}:${i}:${text}`"
                type="button"
                class="igs-option-bubble igs-bubble"
                :class="{ 'is-focus': store.choiceFocus.value === i }"
                :data-stgal-choice="i"
                :data-stgal-choice-dice="set.dice[i] || undefined"
                v-bind="hint(i)"
                @click="store.choose(i)"
            >{{ text }}</button>
            <div v-if="set.quick.length" class="igs-option-row" data-stgal-choice-quick>
                <button
                    v-for="(text, j) in set.quick"
                    :key="`q:${j}:${text}`"
                    type="button"
                    class="igs-option-bubble igs-bubble igs-option-mini"
                    :data-stgal-choice="quickBase + j"
                    v-bind="hint(quickBase + j)"
                    @click="store.choose(quickBase + j)"
                >{{ text }}</button>
            </div>
            <button
                v-if="set.items.length"
                type="button"
                class="igs-option-bubble igs-bubble igs-item-entry-bubble"
                :data-stgal-choice="itemsIndex"
                data-stgal-choice-items
                v-bind="hint(itemsIndex)"
                @click="store.choose(itemsIndex)"
            >使用物品</button>
        </template>
        <div v-else-if="!chosenItem" class="igs-option-panel igs-option-items" data-stgal-item-pick>
            <div class="igs-option-grid">
                <button
                    v-for="item in set.items"
                    :key="item.name"
                    type="button"
                    class="igs-option-bubble igs-bubble igs-option-item"
                    :data-stgal-item="item.name"
                    @click="store.openItem(item.name)"
                >
                    <img v-if="imageOf(item.name)" class="igs-option-item-img" :src="imageOf(item.name)!" alt="" draggable="false">
                    <span class="igs-option-item-name">{{ item.name }}<template v-if="item.held > 1"> ×{{ item.held }}</template></span>
                    <span v-if="item.note" class="igs-option-item-desc">{{ item.note }}</span>
                </button>
            </div>
            <div class="igs-option-row">
                <button type="button" class="igs-option-bubble igs-bubble igs-option-mini" data-stgal-item-back @click="store.openItem(null)">返回</button>
            </div>
        </div>
        <div v-else class="igs-option-panel igs-option-actions" data-stgal-item-actions>
            <div class="igs-option-panel-title">【{{ chosenItem.name }}】</div>
            <div v-if="chosenItem.note" class="igs-option-panel-desc">{{ chosenItem.note }}</div>
            <div class="igs-option-row">
                <button type="button" class="igs-option-bubble igs-bubble igs-option-mini" data-stgal-item-action="use" @click="store.itemAction('use')">使用</button>
                <button
                    v-for="name in store.giveTo.value"
                    :key="name"
                    type="button"
                    class="igs-option-bubble igs-bubble igs-option-mini"
                    data-stgal-item-action="give"
                    :data-stgal-give="name"
                    @click="store.itemAction('give', name)"
                >交给{{ name }}</button>
                <button
                    v-if="!store.giveTo.value.length"
                    type="button"
                    class="igs-option-bubble igs-bubble igs-option-mini"
                    data-stgal-item-action="give"
                    title="只填入输入框，补上要交给的人再发送"
                    @click="store.itemAction('give')"
                >交给…</button>
                <button type="button" class="igs-option-bubble igs-bubble igs-option-mini" data-stgal-item-action="inspect" @click="store.itemAction('inspect')">查看</button>
                <button type="button" class="igs-option-bubble igs-bubble igs-option-mini" data-stgal-item-back @click="store.openItem(null)">返回</button>
            </div>
        </div>
    </div>
</template>
