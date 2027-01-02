<script setup lang="ts">
import { statsView } from '@/state/stats-hook';
// 阅读器主壳：右上工具栏（按钮注册表 + 分配规则，见 src/ui/toolbar/）+ 当前布局。
// 一份 store（脚本+游标+站位）驱动三种布局，切换互不丢状态。
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue';
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import { createReaderStore, showsDialog, type LayoutKind } from '@/ui/reader-store';
import { createPlayback, PAUSE_LABELS } from '@/ui/playback';
import { CHOICE_ACTIONS, shortcutAction } from '@/ui/shortcuts';
import { choiceDigit } from '@/stage/choices';
import { subscribeChatUpdates } from '@/host/events';
import { subscribeTableUpdates } from '@/host/acu';
import { bgmController } from '@/state/bgm-hook';
import AdvLayout from '@/ui/layouts/AdvLayout.vue';
import NvlLayout from '@/ui/layouts/NvlLayout.vue';
import LogLayout from '@/ui/layouts/LogLayout.vue';
import { getSkin } from '@/skins/catalog';
import { activeSkinId, applyWorldviewSkin } from '@/theme/theme';
import { watchSkinAssets } from '@/skins/assets';
import { isButtonAvailable, TOOLBAR_BUTTONS, TOOLBAR_KEY, type ToolbarContext } from '@/ui/toolbar/buttons';
import { barButtonColors, barColors, loadToolbarCollapsed, placeButtons, saveToolbarCollapsed } from '@/ui/toolbar/model';
import SettingsOverlay from '@/ui/settings/SettingsOverlay.vue';
import { closeSettingsOverlay, readerVersion, settingsOverlay, toolbarVersion } from '@/ui/settings/state';
import { READER_ICONS } from '@/ui/toolbar/icons';
import ToolbarItem from '@/ui/toolbar/ToolbarItem.vue';
import GameHome from './GameHome.vue';
import { homeArtwork } from '@/assets/library';
import ResumeToast from '@/ui/ResumeToast.vue';
import ReaderNotice from '@/ui/ReaderNotice.vue';
import IndexPanel from '@/ui/index/IndexPanel.vue';
import TitleCardView from '@/ui/TitleCard.vue';
import ChoiceBubbles from '@/ui/ChoiceBubbles.vue';
import { createTitleCard, type TitleCard } from '@/ui/title-card';
import { prefersReducedMotion } from '@/ui/sprite-stage';
import { playFx } from '@/sound/sfx';
import { useFloatingWindow } from '@/ui/window/floating';
import { useWindowPlacement } from '@/ui/window/placement';
import { useFullscreen } from '@/ui/window/fullscreen';
import '@/ui/window/fullscreen.css';
import { CORNERS, isFloating } from '@/ui/window/model';

const props = defineProps<{
    host: Host;
    settings: StGalSettings;
}>();

const emit = defineEmits<{ close: [] }>();

const store = createReaderStore(props.host, props.settings);

// 可选模块 2：状态栏。开启时才加载组件（独立 chunk），设置在打开演出时读取
const HudBar = defineAsyncComponent(() => import('@/modules/hud/HudBar.vue'));
const { home } = store;
const artwork = computed(() => (void store.chatEpoch.value, homeArtwork(props.host)));
const showHud = props.settings.modules.hud === true;
const hud = ref<{ dismiss(): boolean } | null>(null);
const cast = computed(() => store.cast.value);

// 可选模块 3：场景 BGM。游标或脚本变化时通知播放器（模块未开启时 controller 为 null）
watch([store.steps, store.cursor, bgmController], () => bgmController.value?.update(store.steps.value, store.cursor.value), { immediate: true });

// 皮肤：舞台节点挂 data-igs-dialog-skin（皮肤 CSS 的作用域）；恐怖皮肤再挂恐惧档位；世界观（P12）挂 data-stgal-worldview，换皮规则在 skins/worldviews.ts。
// 新项目暂无恐惧值来源，用皮肤默认档；以后有来源时只需换掉 dread 这一处。
const skin = computed(() => getSkin(activeSkinId.value));
// 切图皮肤：预取素材，失败或超时就在舞台上挂回退属性（对话框改用纯色底），避免空白框
const stageEl = ref<HTMLElement | null>(null);
watch([stageEl, () => skin.value.id], ([el], _old, onCleanup) => {
    if (!el) return;
    onCleanup(watchSkinAssets(el, document.getElementById('stgal-skin')?.textContent ?? ''));
}, { flush: 'post' });
const dread = computed(() => (skin.value.dread === undefined ? undefined : String(skin.value.dread)));
watch(() => store.worldview.value, (id) => applyWorldviewSkin(id), { immediate: true });

// 演出窗口（P8 / P14，五种见 ui/window/model.ts 的 WINDOW_MODES）：浮窗拖顶栏移动、拖四角改大小（floating.ts）；
// 停靠量酒馆输入区、楼层内嵌把根节点挂进楼里（placement.ts）。内嵌挂不上（没有 AI 楼）时按网页全屏显示。
// 原生全屏是另一件事（window/fullscreen.ts）：哪种窗口都能进，全屏时舞台铺满屏幕，浮窗的位置大小不动
const homeStyle = computed(() => (void readerVersion.value, props.settings.reader.homeStyle));
const windowMode = computed(() => (void readerVersion.value, props.settings.reader.window));
const floating = computed(() => isFloating(windowMode.value));
const win = useFloatingWindow(windowMode);
const rootEl = () => document.getElementById('stgal-root');
const winPlace = useWindowPlacement(windowMode, rootEl);
/** 实际的窗口（写在 data-stgal-window）：内嵌挂不上时是网页全屏 */
const shownWindow = computed(() => (windowMode.value === 'embedded' && !winPlace.embedded.value ? 'overlay' : windowMode.value));
const fullscreen = useFullscreen(rootEl);
/** 纵向底纱：高度与浓度（%），颜色跟皮肤 */
const veilStyle = computed(() => {
    void readerVersion.value;
    const r = props.settings.reader;
    return { '--stgal-log-veil-h': `${r.veil}%`, '--stgal-log-veil-a': String(r.density / 100) };
});

// 舞台尺寸写回 store：同屏容量（P7）与窄屏自动纵向都按它算（stage/slots.ts castCapacity、reading/log-batch.ts autoLogActive）
watch(stageEl, (el, _old, onCleanup) => {
    if (!el) return;
    const measure = () => { store.stageSize.value = { width: el.clientWidth, height: el.clientHeight }; };
    measure();
    if (typeof ResizeObserver !== 'function') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    onCleanup(() => observer.disconnect());
}, { flush: 'post' });

// 工具栏：收起只藏可收起区（固定区、收起钮、关闭钮常驻），默认收起，状态存这台浏览器；隐藏对话框只作用于 ADV，换布局时复原
const collapsed = ref(loadToolbarCollapsed());
watch(collapsed, (v) => saveToolbarCollapsed(v));
const dialogHidden = ref(false);
const hasDialog = computed(() => store.layout.value === 'adv');
/** 选项按钮在哪些布局、什么时候画（显示条件本身在 store.choices）：三种布局都画，藏起对话框时不画 */
const showChoices = computed(() => !dialogHidden.value && Boolean(store.choices.value));
watch(() => store.layout.value, () => { dialogHidden.value = false; });
// 打字机 / 自动播放 / 跳过：浮层（目录、图库、资料）开着、页面在后台时暂停
const galleryOpen = () => Boolean(document.querySelector('.stgal-gallery-overlay'));
// 过场标题卡（P5）：开着时自动播放暂停计时，推进 / 开始跳过先收起它（playback 的 hold）。
// 两者互相引用：标题卡建立时就要 watch 跳过状态，所以先建 playback；hold 只在翻页、计时时才读 titleCard（那时已建好）
const playback = createPlayback({
    hold: { active: () => titleCard.isOpen(), release: () => titleCard.dismiss() },
    host: props.host,
    store,
    dialogHidden,
    overlayOpen: () => !!home.value || store.indexTab.value !== '' || settingsOverlay.value.open || galleryOpen(),
    pageActive: () => document.visibilityState !== 'hidden',
});
const titleCard: TitleCard = createTitleCard({
    store,
    settings: props.settings,
    still: () => Boolean(playback.skip.value) || prefersReducedMotion(),
    skipping: () => Boolean(playback.skip.value),
    layout: store.layout,
});
// 获得物品音（P16）：第一次读到的这一页（纵向是这一批）里有物品卡就响一声，同标题卡只认 arrival.fresh；跳过中不响
watch(() => store.arrival.value, (a) => {
    if (!a?.fresh || playback.skip.value) return;
    const steps = store.steps.value;
    for (let i = Math.max(0, a.from + 1); i <= a.index; i++) {
        if (steps[i]?.event.kind === 'item') { playFx('item-gain'); return; }
    }
});
const ctx: ToolbarContext = { host: props.host, settings: props.settings, store, dialogHidden, hasDialog, playback, fullscreen };
// 自动播放 / 跳过的状态挂在舞台上（data-stgal-auto / data-stgal-skip / data-stgal-pause），皮肤与验证脚本可用
const playLabel = computed(() => {
    if (playback.skip.value) return playback.skip.value === 'all' ? '跳过中（含未读）' : '跳过已读中';
    if (!playback.auto.value) return '';
    return playback.pause.value ? `自动播放 · ${PAUSE_LABELS[playback.pause.value]}` : '自动播放';
});
const placement = computed(() => (void toolbarVersion.value, placeButtons({
    settings: props.settings.toolbar,
    available: (id) => isButtonAvailable(id, ctx),
    dialogShown: hasDialog.value && !dialogHidden.value && showsDialog(store.current.value?.event),
})));
provide(TOOLBAR_KEY, { ctx, placement, align: computed(() => (void toolbarVersion.value, props.settings.toolbar.dialogBarAlign)) });

// 顶栏底板（data-igs-bar-plate）与按钮颜色（--igs-bar-color / --igs-dialog-bar-color）：设置浮层改动时 toolbarVersion 自增
const barPlate = computed(() => (void toolbarVersion.value, props.settings.toolbar.plate));
const barStyle = computed(() => {
    void toolbarVersion.value;
    const c = barButtonColors(props.settings.toolbar);
    return { '--igs-bar-color': c.top || undefined, '--igs-dialog-bar-color': c.dialog || undefined };
});

/** 关设置浮层；演出是为设置才打开的就一并关演出 */
function closeSettings(): void {
    if (closeSettingsOverlay()) emit('close');
    else overlayEl.value?.focus({ preventScroll: true });
}

// 底色跟随皮肤：从当前皮肤对话框的计算样式取正文色、底色与毛玻璃，写到舞台上（--igs-bar-ink / --igs-bar-plate / --igs-bar-blur）。
// 用舞台里一块不可见的探针对话框取色，舞台布局、日志布局没有对话框时也能跟随。
const probeEl = ref<HTMLElement | null>(null);
function syncBarColors(): void {
    const stage = stageEl.value;
    const dialog = probeEl.value;
    const text = dialog?.querySelector<HTMLElement>('.igs-text');
    if (!stage || !dialog || !text) return;
    const d = getComputedStyle(dialog);
    const colors = barColors(getComputedStyle(text).color, d.backgroundColor, d.backdropFilter || d.getPropertyValue('-webkit-backdrop-filter'));
    stage.style.setProperty('--igs-bar-ink', colors.ink);
    stage.style.setProperty('--igs-bar-plate', colors.plate);
    stage.style.setProperty('--igs-bar-blur', colors.blur);
}
watch([stageEl, () => skin.value.id], () => void nextTick(syncBarColors), { flush: 'post' });

const layoutComponent = computed(() => {
    switch (store.layout.value) {
        case 'nvl': return NvlLayout;
        case 'log': return LogLayout;
        default: return AdvLayout;
    }
});

// 快捷键（键位表见 src/ui/shortcuts.ts）：动作是工具栏按钮的，走按钮注册表同一份 run（不可用、禁用时不执行）
const overlayEl = ref<HTMLElement | null>(null);
let beforeLog: LayoutKind = store.chosenLayout.value === 'log' ? 'adv' : store.chosenLayout.value;
function runAction(action: string): boolean {
    switch (action) {
        case 'close': emit('close'); return true;
        case 'next':
            // 对话框被藏起时，推进键只把它放回来
            if (dialogHidden.value) dialogHidden.value = false;
            else playback.advance();
            return true;
        case 'force-skip': playback.toggleSkip('all'); return true;
        case 'log':
            // 窄屏自动纵向生效时布局由舞台决定，切换不起作用（同工具栏布局按钮禁用）
            if (store.autoLog.value) return false;
            if (store.chosenLayout.value === 'log') store.setLayout(beforeLog);
            else { beforeLog = store.chosenLayout.value; store.setLayout('log'); }
            return true;
        case 'turn-first': return store.indexJump('first');
        case 'turn-latest': store.jumpToEnd(); return true;
    }
    const def = TOOLBAR_BUTTONS.get(action);
    if (!def?.run || !isButtonAvailable(action, ctx) || def.disabled?.(ctx)) return false;
    def.run(ctx);
    return true;
}

function onKeydown(event: KeyboardEvent): void {
    // 从工具栏打开的图库 / 资料浮层盖在演出上面时，按键归浮层（它们自己处理 Esc）
    if (galleryOpen()) return;
    const action = shortcutAction(event, overlayEl.value);
    if (!action) return;
    // 设置浮层开着：只有 Esc（关设置），其余按键归浮层里的控件
    if (settingsOverlay.value.open) {
        if (action === 'close') { event.preventDefault(); closeSettings(); }
        return;
    }
    // 目录浮层开着：只有 Esc（关目录），其余按键不推进
    if (store.indexTab.value) {
        if (action === 'close') { event.preventDefault(); store.closeIndex(); }
        return;
    }
    if (home.value) {
        if (action === 'close') {
            event.preventDefault();
            if (home.value === 'menu') home.value = '';
            else emit('close');
        }
        return;
    }
    if (action === 'close' && hud.value?.dismiss()) { event.preventDefault(); return; }
    // 选项（P6）：数字键直接选、↑↓ 高亮（焦点进按钮，回车由按钮自己点）、Esc 先收起选项；没有选项时这些键不归演出
    if (CHOICE_ACTIONS.has(action)) {
        if (!showChoices.value) return;
        event.preventDefault();
        if (action === 'choice') store.choose(choiceDigit(event.code));
        else store.moveChoiceFocus(action === 'choice-prev' ? -1 : 1);
        return;
    }
    // 原生全屏时 Esc 先退出全屏（浏览器通常自己处理、不把这次 Esc 交给页面；交给了也只退全屏，不收选项、不退出演出）
    if (action === 'close' && fullscreen.active.value) {
        event.preventDefault();
        fullscreen.exit();
        return;
    }
    if (action === 'close' && showChoices.value && store.collapseChoices()) {
        event.preventDefault();
        overlayEl.value?.focus({ preventScroll: true });
        return;
    }
    event.preventDefault();
    runAction(action);
}

let unsubscribe: (() => void) | null = null;
let unsubscribeTables: (() => void) | null = null;

// 阅读进度写回聊天元数据的时机：关闭演出（卸载）、页面隐藏（切后台、关标签页、手机锁屏）；切换聊天在 store.refresh 里换进度时处理
function onVisibility(): void {
    if (document.visibilityState === 'hidden') store.flushProgress();
}

const packsChanged = () => void store.refresh();
onMounted(() => {
    window.addEventListener('stgal:packs-changed', packsChanged);
    void store.refresh();
    unsubscribe = subscribeChatUpdates(props.host, () => void store.refresh());
    // 选项表（ACU，可选）：生成后异步填表，不走聊天事件；没装插件时什么都不做
    unsubscribeTables = subscribeTableUpdates(() => void store.refresh());
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('visibilitychange', onVisibility);
    // 打开时把焦点从酒馆输入框移到演出上：否则快捷键会被当成在酒馆里打字
    overlayEl.value?.focus({ preventScroll: true });
    window.addEventListener('pagehide', store.flushProgress);
});

onBeforeUnmount(() => {
    window.removeEventListener('stgal:packs-changed', packsChanged);
    // 演出关了，浮层也不再开着（下次打开演出不自动弹设置）
    if (settingsOverlay.value.open) closeSettingsOverlay();
    playback.dispose();
    titleCard.dispose();
    store.flushProgress();
    bgmController.value?.stop();
    unsubscribe?.();
    unsubscribeTables?.();
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pagehide', store.flushProgress);
});
</script>

<template>
    <div ref="overlayEl" class="stgal-overlay" :data-stgal-window="shownWindow" :data-stgal-fullscreen="fullscreen.active.value || undefined" :data-stgal-dragging="win.dragging.value || undefined" role="dialog" aria-label="ST-GaL" tabindex="-1">
        <div
            ref="stageEl"
            class="stgal-stage igs-toolbar-top"
            :class="{ 'igs-toolbar-expanded': !collapsed, 'igs-dialog-hidden': dialogHidden }"
            :data-igs-dialog-skin="skin.id"
            :data-igs-dread="dread"
            :data-stgal-worldview="store.worldview.value"
            :data-igs-bar-plate="barPlate"
            :style="[barStyle, veilStyle, fullscreen.active.value ? undefined : win.style.value]"
            :data-stgal-auto="playback.auto.value ? '1' : undefined"
            :data-stgal-skip="playback.skip.value || undefined"
            :data-stgal-pause="playback.pause.value || undefined"
        >
            <div v-if="fullscreen.notice.value" class="stgal-fullscreen-notice" role="status">{{ fullscreen.notice.value }}</div>
            <header class="stgal-stage-bar" @pointerdown="fullscreen.active.value || win.onBarPointerDown($event)">
                <span class="stgal-stage-title">ST-GaL</span>
                <!-- 自动播放 / 跳过状态：放在自己的顶栏里（标题与工具栏之间），不浮在画面上——
                     宿主扩展常在视口右上角浮头像等元素（如 #lwb-argon-status，z-index 2147483000），浮在画面上的角标会被盖住 -->
                <span v-if="playLabel" class="stgal-play-badge" role="status" aria-live="polite">{{ playLabel }}</span>
                <!-- 右上工具栏：可收起区 + 固定区 + 常驻收起钮与关闭钮（旧版 #igs-ctrl-bar） -->
                <div id="igs-ctrl-bar" class="igs-ctrl-bar igs-toolbar" role="toolbar" aria-label="阅读器工具栏">
                    <button v-if="!home && store.position.value" type="button" class="igs-icon-btn" data-act="home" title="游戏主页" aria-label="游戏主页" @click="home = 'menu'">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9"/></svg>
                    </button>
                    <div v-show="!collapsed && !home" id="igs-bar-btns">
                        <ToolbarItem v-for="item in placement.top" :id="item.id" :key="item.id" :ctx="ctx" :group-start="item.groupStart" />
                    </div>
                    <div v-show="!home" id="igs-bar-pinned">
                        <ToolbarItem v-for="item in placement.pinned" :id="item.id" :key="item.id" :ctx="ctx" :group-start="item.groupStart" />
                    </div>
                    <button
                        type="button"
                        class="igs-icon-btn"
                        v-if="!home"
                        data-act="toggle-bar"
                        :title="collapsed ? '展开工具栏' : '收起工具栏'"
                        :aria-label="collapsed ? '展开工具栏' : '收起工具栏'"
                        :aria-expanded="!collapsed"
                        @click="collapsed = !collapsed"
                        v-html="READER_ICONS.toggleBar"
                    ></button>
                    <button type="button" class="igs-icon-btn" data-act="close" title="退出" aria-label="退出" @click="emit('close')" v-html="READER_ICONS.close"></button>
                </div>
            </header>
            <main class="stgal-stage-body">
                <GameHome v-if="home" :variant="homeStyle" :key="store.chatEpoch.value" :store="store" v-bind="artwork" :inert="!!store.indexTab.value || settingsOverlay.open" />
                <template v-else>
                    <div class="igs-click-layer" aria-hidden="true"></div>
                    <!-- 选项出现时压掉状态栏（旧版 igs-hud-suppressed，reader-host.js:2340-2353） -->
                    <HudBar v-if="showHud || statsView || store.cardStatus.value || hasDialog"
                        ref="hud"
                        :show-people="showHud" :card="store.cardStatus.value" :scene="store.scene.value" :cast="cast" :suppressed="showChoices" />
                    <component :is="layoutComponent" :store="store" />
                    <!-- 选项（P6）：ADV 在对话框上方、NVL 与纵向在舞台底部；藏起对话框时不显示 -->
                    <ChoiceBubbles v-if="showChoices" :store="store" :settings="settings" :data-stgal-choice-layout="store.layout.value" />
                    <TitleCardView :title="titleCard" />
                    <ResumeToast :store="store" />
                </template>
                <ReaderNotice :store="store" />
                <IndexPanel v-if="store.indexTab.value" :store="store" />
                <SettingsOverlay v-if="settingsOverlay.open" :host="host" :settings="settings" :store="store" @close="closeSettings" />
                <div v-if="!store.steps.value.length" class="stgal-empty">当前聊天没有可演出的内容。</div>
                <!-- 取色探针：不可见、不占位、不接事件 -->
                <div class="stgal-bar-probe" aria-hidden="true">
                    <div ref="probeEl" class="igs-dialog" :data-igs-dialog-skin="skin.id"><div class="igs-text">　</div></div>
                </div>
            </main>
            <!-- 浮窗四角的改大小手柄（旧版 .igs-resize-handle）；原生全屏时舞台铺满屏幕，不能拖也不能改大小 -->
            <template v-if="floating && !fullscreen.active.value">
                <div
                    v-for="corner in CORNERS"
                    :key="corner"
                    class="stgal-resize-handle"
                    :data-stgal-corner="corner"
                    aria-hidden="true"
                    @pointerdown="win.onCornerPointerDown(corner, $event)"
                    @click.stop
                ></div>
            </template>
        </div>
    </div>
</template>
