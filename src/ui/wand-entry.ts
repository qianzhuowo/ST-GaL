// 魔法棒菜单入口。ST 与 tt 的 #extensionsMenu 都在扩展脚本加载前创建
// （ST extensions.js:552 activateExtensions 之前已 addExtensionsButtonAndMenu:487；tt 同构 :925），
// 因此直接插入即可，不需要 MutationObserver 轮询。
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';

const ENTRY_ID = 'stgal-wand-entry';

export interface EntryActions {
    openReader(): void;
    closeReader(): void;
    /** 打开游戏内设置浮层：演出没开就先打开演出，关设置时一并关演出 */
    openSettings(): void;
}

export function mountWandEntry(host: Host, settings: StGalSettings, actions: EntryActions): void {
    const menu = document.getElementById('extensionsMenu');
    if (!menu) {
        console.warn('[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。');
        return;
    }
    if (document.getElementById(ENTRY_ID)) return;

    const item = document.createElement('div');
    item.id = ENTRY_ID;
    item.className = 'list-group-item flex-container flexGap5 interactable';
    item.tabIndex = 0;
    item.innerHTML = '<div class="fa-solid fa-gamepad extensionsMenuExtensionButton"></div><span>ST-Gal</span>';
    item.addEventListener('click', () => {
        actions.openReader();
        // 关闭魔法棒菜单（宿主用 display 切换）
        const menuEl = document.getElementById('extensionsMenu');
        if (menuEl) menuEl.style.display = 'none';
    });
    menu.appendChild(item);
    applyWandVisibility(settings);
}

export function applyWandVisibility(settings: StGalSettings): void {
    const item = document.getElementById(ENTRY_ID);
    if (item) item.style.display = settings.entry.wand ? '' : 'none';
}
