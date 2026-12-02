// 扩展设置面板抽屉：挂在 #extensions_settings2（ST index.html:5584 / tt index.html:6129）。
// inline-drawer 的展开/收起由宿主统一的 .inline-drawer-toggle 委托处理（ST script.js:11864），
// 这里只负责结构与自己的控件。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { applyWandVisibility } from '@/ui/wand-entry';
import type { EntryActions } from '@/ui/wand-entry';

const PANEL_ID = 'stgal-settings-panel';

export function mountSettingsPanel(host: Host, settings: StGalSettings, actions: EntryActions): void {
    const mount = document.getElementById('extensions_settings2') ?? document.getElementById('extensions_settings');
    if (!mount) {
        console.warn('[ST-GaL] 未找到扩展设置容器，跳过设置面板。');
        return;
    }
    if (document.getElementById(PANEL_ID)) return;

    const panel = document.createElement('div');
    panel.id = PANEL_ID;
    panel.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="wand" ${settings.entry.wand ? 'checked' : ''}>
                    <span>在魔法棒菜单显示入口</span>
                </label>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="open">打开演出</button>
                </div>
                <small class="stgal-settings-version">v${__ST_GAL_VERSION__} · ${host.kind === 'tauritavern' ? 'TauriTavern' : 'SillyTavern'}</small>
            </div>
        </div>
    `;

    panel.querySelector<HTMLInputElement>('[data-stgal="wand"]')?.addEventListener('change', (event) => {
        settings.entry.wand = (event.target as HTMLInputElement).checked;
        applyWandVisibility(settings);
        saveSettings(host);
    });
    panel.querySelector<HTMLButtonElement>('[data-stgal="open"]')?.addEventListener('click', () => actions.openReader());

    mount.appendChild(panel);
}
