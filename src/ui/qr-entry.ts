// 快速回复（QR）栏入口：在 ST / tt 的 QR 栏里放一个原生样式的「ST-Gal」按钮，右侧带原生的 ⋮（qr--button-expander）。
// - 点按钮本身：已启用时打开演出；已关闭时打开菜单。
// - 点 ⋮ 或右键：菜单（启用 / 关闭 GAL、打开演出、设置），沿用 QR 扩展的 ctx-blocker / ctx-menu / ctx-item 样式。
// 不写入用户的 QR 套组。QR 栏每次刷新都会整个重建（ButtonUi.refresh → unrender + show），
// 所以监听 #send_form 与 body 的子节点变化，按钮不在就补回去；QR 扩展未启用（没有 #qr--bar）时什么也不做。
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import { onEnabledChange, setEnabled } from '@/host/power';
import type { EntryActions } from '@/ui/wand-entry';

const GROUP_ID = 'stgal-qr';
const LABEL = 'ST-Gal';

let observer: MutationObserver | null = null;
let menuRoot: HTMLElement | null = null;

interface MenuItem {
    icon: string;
    label: string;
    key: string;
    run(): void;
}

function closeMenu(): void {
    menuRoot?.remove();
    menuRoot = null;
}

function showMenu(at: { clientX: number; clientY: number }, items: MenuItem[]): void {
    closeMenu();
    const blocker = document.createElement('div');
    blocker.className = 'ctx-blocker';
    blocker.dataset.stgal = 'qr-menu';
    blocker.addEventListener('click', closeMenu);
    const menu = document.createElement('ul');
    menu.className = 'list-group ctx-menu';
    menu.style.bottom = `${window.innerHeight - at.clientY}px`;
    menu.style.left = `${at.clientX}px`;
    for (const it of items) {
        const li = document.createElement('li');
        li.className = 'list-group-item ctx-item';
        li.dataset.stgalQrItem = it.key;
        li.innerHTML = `<div class="qr--button-icon fa-solid ${it.icon}"></div><div class="qr--button-label"></div>`;
        li.querySelector('.qr--button-label')!.textContent = it.label;
        li.addEventListener('click', (evt) => {
            evt.stopPropagation();
            closeMenu();
            it.run();
        });
        menu.append(li);
    }
    blocker.append(menu);
    document.body.append(blocker);
    menuRoot = blocker;
}

/** 展开扩展设置里的 ST-GaL 抽屉并滚动过去 */
export function revealSettings(): void {
    const drawer = document.getElementById('extensions-settings-button')?.querySelector<HTMLElement>('.drawer-toggle');
    const content = document.getElementById('rm_extensions_block');
    if (drawer && content && !content.classList.contains('openDrawer')) drawer.click();
    const panel = document.getElementById('stgal-settings-panel');
    const content2 = panel?.querySelector<HTMLElement>('.inline-drawer-content');
    if (panel && content2 && getComputedStyle(content2).display === 'none') {
        panel.querySelector<HTMLElement>('.inline-drawer-toggle')?.click();
    }
    setTimeout(() => panel?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
}

function holder(): HTMLElement | null {
    const bar = document.getElementById('qr--bar') ?? document.querySelector<HTMLElement>('#qr--popout .qr--body');
    if (!bar) return null;
    return bar.querySelector<HTMLElement>(':scope > .qr--buttons') ?? bar;
}

function render(host: Host, settings: StGalSettings, actions: EntryActions): HTMLElement {
    const group = document.createElement('div');
    group.id = GROUP_ID;
    group.className = 'qr--buttons';
    const btn = document.createElement('div');
    btn.className = 'qr--button menu_button qr--hasCtx interactable';
    btn.tabIndex = 0;
    btn.setAttribute('role', 'button');
    btn.dataset.stgal = 'qr-button';
    btn.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${LABEL}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
    const sync = () => {
        btn.classList.toggle('stgal-qr-off', !settings.enabled);
        btn.title = settings.enabled ? 'ST-Gal：打开演出（⋮ 更多）' : 'ST-Gal 已关闭（点击打开菜单）';
    };
    sync();
    const items = (): MenuItem[] => [
        settings.enabled
            ? { key: 'off', icon: 'fa-power-off', label: '关闭 GAL', run: () => void setEnabled(host, settings, false) }
            : { key: 'on', icon: 'fa-power-off', label: '启用 GAL', run: () => void setEnabled(host, settings, true) },
        ...(settings.enabled ? [{ key: 'open', icon: 'fa-gamepad', label: '打开演出', run: () => actions.openReader() }] : []),
        { key: 'settings', icon: 'fa-gear', label: '设置', run: revealSettings },
    ];
    btn.addEventListener('click', (evt) => {
        if (settings.enabled) actions.openReader();
        else showMenu(evt, items());
    });
    btn.addEventListener('contextmenu', (evt) => {
        evt.preventDefault();
        evt.stopPropagation();
        showMenu(evt, items());
    });
    btn.querySelector('.qr--button-expander')!.addEventListener('click', (evt) => {
        evt.preventDefault();
        evt.stopPropagation();
        showMenu(evt as MouseEvent, items());
    });
    (group as HTMLElement & { stgalSync?: () => void }).stgalSync = sync;
    group.append(btn);
    return group;
}

function ensure(host: Host, settings: StGalSettings, actions: EntryActions): void {
    const existing = document.getElementById(GROUP_ID);
    if (!settings.entry.qr) {
        existing?.remove();
        return;
    }
    const target = holder();
    if (!target) return;
    if (existing && existing.parentElement === target) return;
    existing?.remove();
    target.append(render(host, settings, actions));
}

export function mountQrEntry(host: Host, settings: StGalSettings, actions: EntryActions): void {
    if (observer) return;
    const check = () => ensure(host, settings, actions);
    observer = new MutationObserver(check);
    const form = document.getElementById('send_form');
    if (form) observer.observe(form, { childList: true, subtree: true });
    observer.observe(document.body, { childList: true });
    onEnabledChange(() => (document.getElementById(GROUP_ID) as (HTMLElement & { stgalSync?: () => void }) | null)?.stgalSync?.());
    check();
}

/** 设置面板切换「在 QR 栏显示」后调用 */
export function applyQrVisibility(host: Host, settings: StGalSettings, actions: EntryActions): void {
    ensure(host, settings, actions);
}
