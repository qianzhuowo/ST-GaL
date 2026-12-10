// 立绘工坊弹层：挂到 body（演出全屏时挂进全屏元素，见 window/fullscreen.ts layerHost），独立于阅读器（不需要打开演出也能做图）。
import { createApp, type App } from 'vue';
import { layerHost } from '@/ui/window/fullscreen';
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import StudioPanel from '@/ui/studio/StudioPanel.vue';
import { installFormControls } from '@/ui/controls/form-controls';

const ROOT_ID = 'stgal-studio-root';
let app: App | null = null;
let uninstallControls: (() => void) | null = null;

export function openStudio(host: Host, settings: StGalSettings): void {
    if (app) return;
    const el = document.createElement('div');
    el.id = ROOT_ID;
    el.className = 'stgal-studio-overlay';
    layerHost().appendChild(el);
    app = createApp(StudioPanel, { host, settings, onClose: closeStudio });
    app.mount(el);
    uninstallControls = installFormControls(el);
}

export function closeStudio(): void {
    uninstallControls?.();
    uninstallControls = null;
    app?.unmount();
    app = null;
    document.getElementById(ROOT_ID)?.remove();
}
