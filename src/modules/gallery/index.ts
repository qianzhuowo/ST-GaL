// 可选模块 5：CG 图库。开启后在设置面板放一个「打开 CG 图库」按钮；点开时才挂载界面。
import { createApp, type App as VueApp } from 'vue';
import type { Host } from '@/host/context';
import type { StGalModule } from '@/modules/registry';
import GalleryOverlay from '@/modules/gallery/GalleryOverlay.vue';

const ROOT_ID = 'stgal-gallery-root';
let app: VueApp | null = null;

function panel(): HTMLElement | null {
    return document.querySelector<HTMLElement>('#stgal-settings-panel [data-stgal="gallery-panel"]');
}

export function openGallery(host: Host): void {
    if (document.getElementById(ROOT_ID)) return;
    const root = document.createElement('div');
    root.id = ROOT_ID;
    document.body.appendChild(root);
    app = createApp(GalleryOverlay, { host, onClose: closeGallery });
    app.mount(root);
}

export function closeGallery(): void {
    app?.unmount();
    app = null;
    document.getElementById(ROOT_ID)?.remove();
}

const gallery: StGalModule = {
    id: 'gallery',
    activate({ host }) {
        const el = panel();
        if (!el) return;
        el.innerHTML = '<button type="button" class="menu_button" data-stgal-gallery-open>打开 CG 图库</button>';
        el.querySelector('[data-stgal-gallery-open]')?.addEventListener('click', () => openGallery(host));
    },
    deactivate() {
        closeGallery();
        const el = panel();
        if (el) el.innerHTML = '';
    },
};

export default gallery;
