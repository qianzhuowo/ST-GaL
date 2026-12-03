// 可选模块 6：资料页。开启后在设置面板放一个「打开资料页」按钮；点开时才挂载界面。只读，不存数据。
import { createApp, type App as VueApp } from 'vue';
import type { Host } from '@/host/context';
import type { StGalModule } from '@/modules/registry';
import ProfileOverlay from '@/modules/profile/ProfileOverlay.vue';

const ROOT_ID = 'stgal-profile-root';
let app: VueApp | null = null;

function panel(): HTMLElement | null {
    return document.querySelector<HTMLElement>('#stgal-settings-panel [data-stgal="profile-panel"]');
}

export function openProfile(host: Host): void {
    if (document.getElementById(ROOT_ID)) return;
    const root = document.createElement('div');
    root.id = ROOT_ID;
    document.body.appendChild(root);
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
        const el = panel();
        if (!el) return;
        el.innerHTML = '<button type="button" class="menu_button" data-stgal-profile-open>打开资料页</button>';
        el.querySelector('[data-stgal-profile-open]')?.addEventListener('click', () => openProfile(host));
    },
    deactivate() {
        closeProfile();
        const el = panel();
        if (el) el.innerHTML = '';
    },
};

export default profile;
