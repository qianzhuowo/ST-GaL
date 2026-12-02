// 阅读器根容器：M0 只做占位壳（全屏遮罩 + 关闭按钮），M2 换成真正的演出界面。
// Vue 仅在首次打开时动态挂载，避免影响宿主启动。
import { createApp, type App as VueApp } from 'vue';
import ReaderShell from '@/ui/ReaderShell.vue';
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';

const ROOT_ID = 'stgal-root';

let app: VueApp | null = null;

export function openReader(host: Host, settings: StGalSettings): void {
    if (document.getElementById(ROOT_ID)) return;

    const root = document.createElement('div');
    root.id = ROOT_ID;
    document.body.appendChild(root);

    app = createApp(ReaderShell, {
        hostKind: host.kind,
        layout: settings.layout,
        onClose: () => closeReader(),
    });
    app.mount(root);
}

export function closeReader(): void {
    if (app) {
        app.unmount();
        app = null;
    }
    document.getElementById(ROOT_ID)?.remove();
}
