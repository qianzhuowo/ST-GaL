// 可选模块 6：资料页。开启后在设置浮层「模块」页放一个「打开资料页」按钮；点开时才挂载界面。只读，不存数据。
import { createApp, type App as VueApp } from 'vue';
import { layerHost } from '@/ui/window/fullscreen';
import type { Host } from '@/host/context';
import { modulePanel, type StGalModule } from '@/modules/registry';
import ProfileOverlay from '@/modules/profile/ProfileOverlay.vue';

const ROOT_ID = 'stgal-profile-root';
let app: VueApp | null = null;
let activeHost: Host | null = null;

function panel(): HTMLElement | null {
    return modulePanel('profile');
}

export function openProfile(host: Host): void {
    if (document.getElementById(ROOT_ID)) return;
    const root = document.createElement('div');
    root.id = ROOT_ID;
    layerHost().appendChild(root);
    app = createApp(ProfileOverlay, { host, onClose: closeProfile });
    app.mount(root);
}

export function closeProfile(): void {
    app?.unmount();
    app = null;
    document.getElementById(ROOT_ID)?.remove();
}

const profile: StGalModule = {
    id: 'profile',
    activate({ host }) {
        activeHost = host;
        this.renderPanel?.();
    },
    renderPanel() {
        const el = panel();
        const host = activeHost;
        if (!el || !host) return;
        el.innerHTML = '<button type="button" class="menu_button" data-stgal-profile-open>打开资料页</button>';
        el.querySelector('[data-stgal-profile-open]')?.addEventListener('click', () => openProfile(host));
    },
    deactivate() {
        activeHost = null;
        closeProfile();
        const el = panel();
        if (el) el.innerHTML = '';
    },
};

export default profile;
