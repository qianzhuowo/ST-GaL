<script setup lang="ts">
// 游戏内设置浮层（L6）：盖在舞台上，底色 / 文字色跟随当前皮肤（与目录浮层同一套 --ix-* 变量）。
// 宽屏左侧竖排分区、右侧内容；窄屏（面板 ≤ 640px）分区收成顶部横向页签，可左右滑。
// 各分区的控件仍是 HTML 片段 + bind（theme-panel / playback-panel / stage-panel / draw-panel / settings/sections），切分区时重画；
// 「模块」页放各模块的子面板容器，由模块自己的 renderPanel 画（modules/registry.ts renderModulePanels）。
import FramingPanel from './FramingPanel.vue';
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import type { ReaderStore } from '@/ui/reader-store';
import { bindThemeControls, themeControlsHtml } from '@/ui/theme-panel';
import { bindPlaybackControls, playbackControlsHtml } from '@/ui/playback-panel';
import { bindChoiceControls, choiceControlsHtml } from '@/ui/choice-panel';
import { bindStageControls, stageControlsHtml } from '@/ui/stage-panel';
import { bindDrawControls, drawControlsHtml } from '@/ui/draw-panel';
import {
    bindDataControls, bindLayoutControls, bindPackControls, bindPromptControls, bindReaderControls, bindToolbarControls,
    dataControlsHtml, layoutControlsHtml, packControlsHtml, promptControlsHtml, readerControlsHtml, toolbarControlsHtml,
} from '@/ui/settings/sections';
import { SETTINGS_GROUPS, SETTINGS_TABS, settingsOverlay, toolbarVersion, type SettingsTab } from '@/ui/settings/state';
import { renderModulePanels } from '@/modules/registry';
import { playUi } from '@/sound/sfx';

const props = defineProps<{ host: Host; settings: StGalSettings; store: ReaderStore }>();
const emit = defineEmits<{ close: [] }>();

/** 有设置子面板的模块（顺序同扩展面板的模块开关） */
const MODULE_PANELS = [
    ['state', '角色状态'],
    ['gallery', 'CG 图库'],
    ['items', '物品'],
    ['bgm', '场景 BGM'],
    ['profile', '资料页'],
    ['live2d', 'Live2D 立绘'],
    ['stats', '数值与背包（含随身系统）'],
] as const;

const panelEl = ref<HTMLElement | null>(null);
const bodyEl = ref<HTMLElement | null>(null);
const NARROW = 640;
const narrow = ref(typeof window !== 'undefined' && window.innerWidth <= NARROW);
let resize: ResizeObserver | null = null;
let cleanup: (() => void) | null = null;

function wrap(root: HTMLElement, key: string): HTMLElement {
    return root.querySelector<HTMLElement>(`[data-stgal="${key}"]`)!;
}

function render(tab: SettingsTab): void {
    panelEl.value?.querySelector('[role="tab"][aria-selected="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    cleanup?.();
    cleanup = null;
    const el = bodyEl.value;
    if (!el) return;
    const { host, settings, store } = props;
    switch (tab) {
        case 'look':
            el.innerHTML = `<div data-stgal="reader"><b>阅读方式</b>${layoutControlsHtml(store.chosenLayout.value)}${readerControlsHtml(settings)}</div>
                <div data-stgal="theme">${themeControlsHtml(settings)}</div>`;
            bindThemeControls(wrap(el, 'theme'), host, settings);
            bindLayoutControls(el, (kind) => store.setLayout(kind));
            bindReaderControls(wrap(el, 'reader'), host, settings);
            break;
        case 'play':
            el.innerHTML = `<div data-stgal="playback">${playbackControlsHtml()}</div><hr><div data-stgal="choices">${choiceControlsHtml(settings)}</div>`;
            bindPlaybackControls(wrap(el, 'playback'));
            bindChoiceControls(wrap(el, 'choices'), host, settings);
            break;
        case 'stage':
            el.innerHTML = `<div data-stgal="stage">${stageControlsHtml(settings)}</div>`;
            bindStageControls(wrap(el, 'stage'), host, settings);
            break;
        case 'toolbar':
            el.innerHTML = `<div data-stgal="toolbar">${toolbarControlsHtml(settings)}</div>`;
            bindToolbarControls(wrap(el, 'toolbar'), host, settings);
            break;
        case 'draw':
            el.innerHTML = `<div data-stgal="draw">${drawControlsHtml(settings)}</div>`;
            bindDrawControls(wrap(el, 'draw'), host, settings);
            break;
        case 'assets':
            el.innerHTML = `<div data-stgal="assets">${packControlsHtml()}</div>`;
            cleanup = bindPackControls(wrap(el, 'assets'), host, settings);
            break;
        case 'modules':
            el.innerHTML = MODULE_PANELS.map(([id, label]) => `
                <section class="stgal-set-module" data-stgal-set-module="${id}">
                    <b>${label}</b>
                    <div data-stgal="${id}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join('');
            renderModulePanels();
            break;
        case 'data':
            el.innerHTML = `<div data-stgal="prompt-depth">${promptControlsHtml(settings)}</div><hr><div data-stgal="data">${dataControlsHtml()}</div>`;
            bindPromptControls(el, host, settings);
            bindDataControls(el, host, settings, () => { toolbarVersion.value++; render('data'); });
            break;
    }
    el.scrollTop = 0;
}

function moveTab(event: KeyboardEvent) {
    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    const i = SETTINGS_TABS.findIndex(([id]) => id === settingsOverlay.value.tab);
    const n = SETTINGS_TABS.length;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? n - 1 : (i + (['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1) + n) % n;
    pick(SETTINGS_TABS[next]![0]);
    panelEl.value?.querySelectorAll<HTMLButtonElement>('.stgal-set-tab')[next]?.focus();
}

function pick(tab: SettingsTab): void {
    settingsOverlay.value = { ...settingsOverlay.value, tab };
}

// 保留本次设置会话的取景草稿；离开设置才销毁，不在其他页初始化图片。
const visitedFrames = ref(settingsOverlay.value.tab === 'framing');
watch(() => settingsOverlay.value.tab, tab => {
    if (tab === 'framing') visitedFrames.value = true;
    void nextTick(() => render(tab));
});

onMounted(() => {
    playUi('open');
    render(settingsOverlay.value.tab);
    void nextTick(() => panelEl.value?.focus({ preventScroll: true }));
    if (panelEl.value && typeof ResizeObserver !== 'undefined') {
        const measure = () => { const w = panelEl.value?.clientWidth ?? 0; if (w > 0) narrow.value = w <= NARROW; };
        measure();
        resize = new ResizeObserver(measure);
        resize.observe(panelEl.value);
    }
});

onBeforeUnmount(() => {
    playUi('close');
    cleanup?.();
    resize?.disconnect();
});
</script>

<template>
    <div class="stgal-ix-overlay stgal-set-overlay" data-stgal-settings-overlay @click.self="emit('close')" @click.stop>
        <section
            id="stgal-settings"
            ref="panelEl"
            class="stgal-ix-panel stgal-set-panel"
            :class="{ 'is-narrow': narrow }"
            role="dialog"
            aria-modal="true"
            aria-label="设置"
            tabindex="-1"
            :data-tab="settingsOverlay.tab"
        >
            <header class="stgal-ix-bar">
                <b class="stgal-ix-title">设置 <span class="stgal-set-location">/　{{ SETTINGS_TABS.find(([id]) => id === settingsOverlay.tab)?.[1] }}</span></b>
                <small class="stgal-set-policy">{{ settingsOverlay.tab === 'framing' ? '手动保存' : ['look','play','stage','toolbar'].includes(settingsOverlay.tab) ? '调整即生效' : '' }}</small>
                <button type="button" class="stgal-ix-close" aria-label="关闭设置" data-stgal-settings-close @click="emit('close')">×</button>
            </header>
            <div class="stgal-set-main">
                <nav class="stgal-set-tabs" role="tablist" aria-label="设置分区" :aria-orientation="narrow ? 'horizontal' : 'vertical'" @keydown="moveTab">
                    <template v-for="group in SETTINGS_GROUPS" :key="group.label">
                    <span class="stgal-set-category" aria-hidden="true">{{ group.label }}</span>
                    <button
                        v-for="[id, label] in group.tabs"
                        :key="id"
                        type="button"
                        role="tab"
                        class="stgal-set-tab"
                        :data-stgal-set-tab="id"
                        :tabindex="settingsOverlay.tab === id ? 0 : -1"
                        :aria-selected="settingsOverlay.tab === id"
                        @click="pick(id)"
                    >{{ label }}</button>
                    </template>
                </nav>
                <FramingPanel v-if="visitedFrames" v-show="settingsOverlay.tab === 'framing'" class="stgal-set-body" role="tabpanel" data-stgal-set-body="framing" v-bind="props" />
                <div v-if="settingsOverlay.tab !== 'framing'" ref="bodyEl" class="stgal-set-body" role="tabpanel" :data-stgal-set-body="settingsOverlay.tab"></div>
            </div>
        </section>
    </div>
</template>
