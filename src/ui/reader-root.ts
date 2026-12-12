// 阅读器根容器：M0 只做占位壳（全屏遮罩 + 关闭按钮），M2 换成真正的演出界面。
// Vue 仅在首次打开时动态挂载，避免影响宿主启动。
import { createApp, type App as VueApp } from 'vue';
import ReaderShell from '@/ui/ReaderShell.vue';
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import { installFormControls } from '@/ui/controls/form-controls';
import { attachSfx, detachSfx } from '@/sound/sfx';

const ROOT_ID = 'stgal-root';

let app: VueApp | null = null;
let uninstallControls: (() => void) | null = null;

export function isReaderOpen(): boolean {
    return Boolean(document.getElementById(ROOT_ID));
}

export function openReader(host: Host, settings: StGalSettings): void {
    if (document.getElementById(ROOT_ID)) return;

    const root = document.createElement('div');
    root.id = ROOT_ID;
    document.body.appendChild(root);
    // 音效（P16）只在演出开着时出声；打开演出这一下顺便解锁音频
    attachSfx(settings);

    app = createApp(ReaderShell, {
        host,
        settings,
        onClose: () => closeReader(),
    });
    app.mount(root);
    // 演出里（工具栏皮肤快切、目录分组、设置浮层各分区）的下拉框与滑条统一外观
    uninstallControls = installFormControls(root);
}

export function closeReader(): void {
    uninstallControls?.();
    uninstallControls = null;
    if (app) {
        app.unmount();
        app = null;
    }
    document.getElementById(ROOT_ID)?.remove();
    detachSfx();
}
