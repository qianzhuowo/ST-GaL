// ST-GaL 入口。由宿主以 <script type="module"> 注入：
// - ST：extensions.js addExtensionScript()，启动期按 loading_order 加载
// - tt：third-party 扩展推迟到 APP_READY 后激活，依赖 eventSource 对 APP_READY 的补发语义
// 两端统一：监听 APP_READY（ST 的 EventEmitter 对 APP_READY 有 auto-fire，晚订阅也会立即触发）。
import { getHost } from '@/host/context';
import { ensureSettings } from '@/host/settings';
import { registerBuiltinModules } from '@/modules/manifest';
import { syncModules } from '@/modules/registry';
import { mountWandEntry } from '@/ui/wand-entry';
import { mountQrEntry } from '@/ui/qr-entry';
import { mountSettingsPanel } from '@/ui/settings-panel';
import { openReader, closeReader, isReaderOpen } from '@/ui/reader-root';
import { openSettingsOverlay } from '@/ui/settings/state';
import { watchPromptSync } from '@/prompt/sync';
import { applyTheme } from '@/theme/theme';
import { setExtensionRoot } from '@/skins/assets';
import { initDraw } from '@/draw/runtime';
import { watchAutoCg } from '@/cg/auto';
import '@/styles/main.css';

declare global {
    // 防止重复初始化（热更新 / 两个宿主入口重复注入）
    // eslint-disable-next-line no-var
    var __ST_GAL_LOADED__: boolean | undefined;
}

async function initialize(): Promise<void> {
    if (globalThis.__ST_GAL_LOADED__) return;
    globalThis.__ST_GAL_LOADED__ = true;

    const host = getHost();
    if (!host.ok) {
        console.error('[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。');
        return;
    }

    const settings = ensureSettings(host);
    // 入口固定在 dist/st-gal.js（manifest.json），上一级即扩展根目录：切图皮肤素材在 assets/skins/
    setExtensionRoot(new URL(/* @vite-ignore */ '../', import.meta.url).href);
    applyTheme(settings.theme);
    initDraw(host, settings);

    const entry = {
        openReader: () => {
            if (settings.enabled) openReader(host, settings);
        },
        closeReader: () => closeReader(),
        // 「打开设置」：设置浮层画在演出舞台里。演出没开就先打开（不论 GaL 是否启用、入口是否关掉），关设置时一并关演出
        openSettings: () => {
            const wasOpen = isReaderOpen();
            if (!wasOpen) openReader(host, settings);
            openSettingsOverlay({ closeReader: !wasOpen });
        },
    };

    mountWandEntry(host, settings, entry);
    mountQrEntry(host, settings, entry);
    mountSettingsPanel(host, settings, entry);
    watchPromptSync(host, settings);
    watchAutoCg(host, settings);

    registerBuiltinModules();
    await syncModules({ host, settings });

    console.info(`[ST-GaL] v${__ST_GAL_VERSION__} 已加载（宿主：${host.kind}）`);
}

function onAppReady(): void {
    void initialize();
}

// ST 与 tt 的 eventSource 都对 APP_READY 启用 auto-fire：
// APP_READY 已发出后再 on() 也会立即回调，因此无需自己判断时机。
try {
    const ctx = (globalThis as any).SillyTavern?.getContext?.();
    if (ctx?.eventSource && ctx?.eventTypes?.APP_READY) {
        ctx.eventSource.on(ctx.eventTypes.APP_READY, onAppReady);
    } else if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', onAppReady, { once: true });
    } else {
        onAppReady();
    }
} catch (error) {
    console.error('[ST-GaL] 启动失败', error);
}
