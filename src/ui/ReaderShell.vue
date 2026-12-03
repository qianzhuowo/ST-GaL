<script setup lang="ts">
// 阅读器主壳：工具栏（布局切换/步进/跳到最新/关闭）+ 当前布局。
// 一份 store（脚本+游标+站位）驱动三种布局，切换互不丢状态。
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, watch } from 'vue';
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import { createReaderStore, type LayoutKind } from '@/ui/reader-store';
import { subscribeChatUpdates } from '@/host/events';
import { bgmController } from '@/state/bgm-hook';
import AdvLayout from '@/ui/layouts/AdvLayout.vue';
import NvlLayout from '@/ui/layouts/NvlLayout.vue';
import LogLayout from '@/ui/layouts/LogLayout.vue';

const props = defineProps<{
    host: Host;
    settings: StGalSettings;
}>();

const emit = defineEmits<{ close: [] }>();

const store = createReaderStore(props.host, props.settings);

// 可选模块 2：状态栏。开启时才加载组件（独立 chunk），设置在打开演出时读取
const HudBar = defineAsyncComponent(() => import('@/modules/hud/HudBar.vue'));
const showHud = props.settings.modules.hud === true;
const cast = computed(() => [store.slots.value.left, store.slots.value.right]);

// 可选模块 3：场景 BGM。游标或脚本变化时通知播放器（模块未开启时 controller 为 null）
watch([store.steps, store.cursor, bgmController], () => bgmController.value?.update(store.steps.value, store.cursor.value), { immediate: true });

const layouts: Array<{ kind: LayoutKind; label: string }> = [
    { kind: 'adv', label: 'ADV' },
    { kind: 'nvl', label: '舞台' },
    { kind: 'log', label: '日志' },
];

const layoutComponent = computed(() => {
    switch (store.layout.value) {
        case 'nvl': return NvlLayout;
        case 'log': return LogLayout;
        default: return AdvLayout;
    }
});

function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
        emit('close');
    } else if (event.key === 'ArrowRight' || event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        store.next();
    } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        store.prev();
    } else if (event.key === 'End') {
        event.preventDefault();
        store.jumpToEnd();
    }
}

let unsubscribe: (() => void) | null = null;

onMounted(() => {
    void store.refresh();
    unsubscribe = subscribeChatUpdates(props.host, () => void store.refresh());
    document.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
    bgmController.value?.stop();
    unsubscribe?.();
    document.removeEventListener('keydown', onKeydown);
});
</script>

<template>
    <div class="stgal-overlay" role="dialog" aria-label="ST-GaL">
        <div class="stgal-stage">
            <header class="stgal-stage-bar">
                <span class="stgal-stage-title">ST-GaL</span>
                <nav class="stgal-layout-switch">
                    <button
                        v-for="item in layouts"
                        :key="item.kind"
                        type="button"
                        class="stgal-layout-btn"
                        :class="{ 'stgal-layout-btn-active': store.layout.value === item.kind }"
                        :data-stgal-layout="item.kind"
                        @click="store.setLayout(item.kind)"
                    >{{ item.label }}</button>
                </nav>
                <div class="stgal-stage-controls">
                    <button type="button" class="stgal-ctrl" title="上一步" :disabled="store.atStart.value" @click="store.prev()">⟨</button>
                    <button type="button" class="stgal-ctrl" title="下一步" :disabled="store.atEnd.value" @click="store.next()">⟩</button>
                    <button type="button" class="stgal-ctrl" title="跳到最新" :disabled="store.atEnd.value" @click="store.jumpToEnd()">⇥</button>
                    <button type="button" class="stgal-stage-close" aria-label="关闭" @click="emit('close')">×</button>
                </div>
            </header>
            <main class="stgal-stage-body">
                <HudBar v-if="showHud" :scene="store.scene.value" :cast="cast" />
                <component :is="layoutComponent" :store="store" />
                <div v-if="!store.steps.value.length" class="stgal-empty">当前聊天没有可演出的内容。</div>
            </main>
        </div>
    </div>
</template>
