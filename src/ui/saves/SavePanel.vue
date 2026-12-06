<script setup lang="ts">
// 存档浮层外壳：盖在舞台上（在舞台节点里，皮肤变量 --igs-bar-* 直接可用），标题栏 + 关闭。
// 内容是 SaveSlotsPane；L4 目录做好后这层外壳去掉，SaveSlotsPane 放进目录的「存档」页签。
// 打开时演出不响应推进按键（ReaderShell 的 onKeydown 按 savePanelOpen 拦），Esc 关闭浮层。
import { nextTick, onMounted, ref } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import SaveSlotsPane from '@/ui/saves/SaveSlotsPane.vue';

const props = defineProps<{ store: ReaderStore }>();
const el = ref<HTMLElement | null>(null);

function close(): void {
    props.store.savePanelOpen.value = false;
}

onMounted(() => void nextTick(() => el.value?.focus()));
</script>

<template>
    <div class="stgal-save-overlay" data-stgal-save-panel @click.self="close" @click.stop>
        <section ref="el" class="stgal-save-panel" role="dialog" aria-modal="true" aria-label="存档" tabindex="-1">
            <header class="stgal-save-bar">
                <b>存档</b>
                <button type="button" class="stgal-save-close" aria-label="关闭" data-stgal-save-close @click="close">×</button>
            </header>
            <SaveSlotsPane :store="store" />
        </section>
    </div>
</template>
