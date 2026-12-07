<script setup lang="ts">
// 目录浮层：盖在舞台上（在舞台节点里，皮肤变量 --igs-bar-* 直接可用），标题栏 + 页签（楼层 / 存档）+ 关闭。
// 移植自旧版 turn-index-panel.js 的 headHtml（三页签；社区页签第二阶段做）。存档页签就是 L3 的 SaveSlotsPane，只有这一套。
// 打开时演出不响应推进按键（ReaderShell 的 onKeydown 按 indexTab 拦），Esc 关闭；打开目录不写元数据。
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import FloorsPane from '@/ui/index/FloorsPane.vue';
import SaveSlotsPane from '@/ui/saves/SaveSlotsPane.vue';

const props = defineProps<{ store: ReaderStore }>();
const el = ref<HTMLElement | null>(null);
/** 面板宽 ≤ 640px：楼层页左栏收成抽屉。按面板实际宽度判断（不按视口），嵌在窄容器里也成立 */
const NARROW = 640;
const narrow = ref(typeof window !== 'undefined' && window.innerWidth <= NARROW);
let resize: ResizeObserver | null = null;

onMounted(() => {
    void nextTick(() => el.value?.focus());
    if (el.value && typeof ResizeObserver !== 'undefined') {
        const measure = () => { const w = el.value?.clientWidth ?? 0; if (w > 0) narrow.value = w <= NARROW; };
        measure();
        resize = new ResizeObserver(measure);
        resize.observe(el.value);
    }
});
onBeforeUnmount(() => resize?.disconnect());

const TABS = [['floors', '楼层'], ['saves', '存档']] as const;
</script>

<template>
    <div class="stgal-ix-overlay" data-stgal-index :data-tab="store.indexTab.value" @click.self="store.closeIndex()" @click.stop>
        <section ref="el" class="stgal-ix-panel" :class="{ 'is-narrow': narrow }" role="dialog" aria-modal="true" aria-label="目录" tabindex="-1">
            <header class="stgal-ix-bar">
                <b class="stgal-ix-title">目录</b>
                <div class="stgal-ix-tabs" role="tablist" aria-label="目录分页">
                    <button
                        v-for="[id, label] in TABS"
                        :key="id"
                        type="button"
                        role="tab"
                        class="stgal-ix-tab"
                        :data-stgal-tab="id"
                        :aria-selected="store.indexTab.value === id"
                        @click="store.openIndex(id)"
                    >{{ label }}</button>
                </div>
                <button type="button" class="stgal-ix-close" aria-label="关闭目录" data-stgal-index-close @click="store.closeIndex()">×</button>
            </header>
            <FloorsPane v-if="store.indexTab.value === 'floors'" :store="store" :narrow="narrow" />
            <SaveSlotsPane v-else :store="store" />
        </section>
    </div>
</template>
