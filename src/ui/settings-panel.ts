// 扩展设置面板抽屉：挂在 #extensions_settings2（ST index.html:5584 / tt index.html:6129）。
// inline-drawer 的展开/收起由宿主统一的 .inline-drawer-toggle 委托处理（ST script.js:11864），
// 这里只负责结构与自己的控件。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { applyWandVisibility } from '@/ui/wand-entry';
import type { EntryActions } from '@/ui/wand-entry';
import { parseCharacterCardPack } from '@/assets/card-pack';
import { deletePack, listPacks, savePack } from '@/assets/store';
import { syncPrompt } from '@/prompt/sync';
import { normalizeSettings } from '@/host/settings';
import { applyTheme } from '@/theme/theme';
import { bindThemeControls, themeControlsHtml } from '@/ui/theme-panel';
import { bindDrawControls, drawControlsHtml } from '@/ui/draw-panel';
import { bindPlaybackControls, playbackControlsHtml } from '@/ui/playback-panel';
import { openStudio } from '@/ui/studio-root';
import { syncModules } from '@/modules/registry';
import { statsControl } from '@/state/stats-hook';
import { onEnabledChange, setEnabled } from '@/host/power';
import { applyQrVisibility } from '@/ui/qr-entry';

const PANEL_ID = 'stgal-settings-panel';

function escapeHtml(text: string): string {
    return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function formatBytes(n: number): string {
    return n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

function toast(kind: 'success' | 'error' | 'info', text: string): void {
    const t = (globalThis as any).toastr;
    if (t?.[kind]) t[kind](text, 'ST-GaL');
    else console.info(`[ST-GaL] ${text}`);
}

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
                    <input type="checkbox" data-stgal="enabled" ${settings.enabled ? 'checked' : ''}>
                    <span><b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="qr" ${settings.entry.qr ? 'checked' : ''}>
                    <span>在快速回复（QR）栏显示 ST-Gal 按钮</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="wand" ${settings.entry.wand ? 'checked' : ''}>
                    <span>在魔法棒菜单显示入口</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="prompt" ${settings.prompt.enabled ? 'checked' : ''}>
                    <span>向模型注入演出标签说明与图包素材清单</span>
                </label>
                <div class="stgal-settings-row">
                    <span>注入深度</span>
                    <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${settings.prompt.depth}">
                </div>
                <hr>
                <div data-stgal="theme">${themeControlsHtml(settings)}</div>
                <hr>
                <div data-stgal="playback">${playbackControlsHtml()}</div>
                <hr>
                <div data-stgal="draw">${drawControlsHtml(settings)}</div>
                <hr>
                <b>角色图包（igs-character-card）</b>
                <div class="stgal-pack-list" data-stgal="packs"><small>读取中…</small></div>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="import">导入图包 .zip</button>
                    <button type="button" class="menu_button" data-stgal="studio">立绘工坊</button>
                    <button type="button" class="menu_button" data-stgal="open">打开演出</button>
                </div>
                <input type="file" accept=".zip,application/zip" data-stgal="file" hidden>
                <hr>
                <b>可选模块</b>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-state" ${settings.modules.state === true ? 'checked' : ''}>
                    <span>角色状态：好感、服装、心情按聊天记录并注入给模型</span>
                </label>
                <div data-stgal="state-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-hud" ${settings.modules.hud === true ? 'checked' : ''}>
                    <span>状态栏：演出上方显示地点、时间、天气；开启角色状态后再显示在场角色的好感与心情（重新打开演出后生效）</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-gallery" ${settings.modules.gallery === true ? 'checked' : ''}>
                    <span>CG 图库：按楼层浏览本聊天的 CG，切换历史版本、删除、导出 ZIP、清理过期图片</span>
                </label>
                <div data-stgal="gallery-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-items" ${settings.modules.items === true ? 'checked' : ''}>
                    <span>物品：[igs-item:名称|数量|说明] 在演出里显示获得卡片，记录本聊天获得的物品；卡片上可画物品图（重新打开演出后生效）</span>
                </label>
                <div data-stgal="items-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-bgm" ${settings.modules.bgm === true ? 'checked' : ''}>
                    <span>场景 BGM：导入自己的曲目，演出时按场景自动选曲，正文 [igs-bgm:曲名] 可指定（重新打开演出后生效）</span>
                </label>
                <div data-stgal="bgm-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-profile" ${settings.modules.profile === true ? 'checked' : ''}>
                    <span>资料页：日记（按场景时间汇总）、人物关系、去过的地点，只读</span>
                </label>
                <div data-stgal="profile-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-live2d" ${settings.modules.live2d === true ? 'checked' : ''}>
                    <span>Live2D 立绘：导入本地 Cubism 3+ 模型 zip，绑定到角色，ADV 演出里最近说话的角色按表情播放表情/动作；运行库从 CDN 加载，失败时退回静态立绘（重新打开演出后生效）</span>
                </label>
                <div data-stgal="live2d-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-stats" ${settings.modules.stats === true ? 'checked' : ''}>
                    <span>数值与背包：体力、压力等数值条和金钱由 [igs-stat] / [igs-money] 按档位结算，余额不够不扣；开启「物品」后可在背包里使用或丢弃物品</span>
                </label>
                <div data-stgal="stats-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-shop" ${settings.modules.shop === true ? 'checked' : ''}>
                    <span>随身系统：[igs-points] 获得积分，在「数值与背包」面板里用积分购买商品、抽奖（可保底）、兑换金钱（需先开启数值与背包）</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-challenge" ${settings.modules.challenge === true ? 'checked' : ''}>
                    <span>日常挑战：[igs-challenge:事件|领域|难度] 在演出里显示「应战」，打一场小型卡牌战斗；结果填进输入框，随下一条消息告诉 AI（开启数值与背包时同时结算压力、体力）</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-mahjong" ${settings.modules.mahjong === true ? 'checked' : ''}>
                    <span>立直麻将：[igs-mahjong:对手A|对手B|对手C] 在演出里显示「开局」，和三家本地 AI 打一场东风战（AI 来自 kobalab 的 majiang-ai，不消耗对话模型）；终局结果填进输入框，随下一条消息告诉 AI</span>
                </label>
                <hr>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="export-settings">导出设置</button>
                    <button type="button" class="menu_button" data-stgal="import-settings">导入设置</button>
                </div>
                <input type="file" accept=".json,application/json" data-stgal="settings-file" hidden>
                <small class="stgal-settings-version">v${__ST_GAL_VERSION__} · ${host.kind === 'tauritavern' ? 'TauriTavern' : 'SillyTavern'}</small>
            </div>
        </div>
    `;

    const $ = <T extends HTMLElement>(key: string) => panel.querySelector<T>(`[data-stgal="${key}"]`)!;

    $<HTMLInputElement>('enabled').addEventListener('change', (event) => {
        void setEnabled(host, settings, (event.target as HTMLInputElement).checked);
    });
    onEnabledChange((on) => { $<HTMLInputElement>('enabled').checked = on; });
    $<HTMLInputElement>('qr').addEventListener('change', (event) => {
        settings.entry.qr = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        applyQrVisibility(host, settings, actions);
    });
    $<HTMLInputElement>('wand').addEventListener('change', (event) => {
        settings.entry.wand = (event.target as HTMLInputElement).checked;
        applyWandVisibility(settings);
        saveSettings(host);
    });
    $<HTMLInputElement>('prompt').addEventListener('change', (event) => {
        settings.prompt.enabled = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncPrompt(host, settings);
    });
    $<HTMLInputElement>('depth').addEventListener('change', (event) => {
        const value = Number((event.target as HTMLInputElement).value);
        settings.prompt.depth = Number.isInteger(value) && value >= 0 && value <= 100 ? value : 1;
        (event.target as HTMLInputElement).value = String(settings.prompt.depth);
        saveSettings(host);
        void syncPrompt(host, settings);
    });
    $<HTMLButtonElement>('open').addEventListener('click', () => actions.openReader());
    $<HTMLInputElement>('mod-hud').addEventListener('change', (event) => {
        settings.modules.hud = (event.target as HTMLInputElement).checked;
        saveSettings(host);
    });
    $<HTMLInputElement>('mod-stats').addEventListener('change', (event) => {
        settings.modules.stats = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncModules({ host, settings });
    });
    $<HTMLInputElement>('mod-shop').addEventListener('change', (event) => {
        settings.modules.shop = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        statsControl.value?.refresh();
    });
    $<HTMLInputElement>('mod-live2d').addEventListener('change', (event) => {
        settings.modules.live2d = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncModules({ host, settings });
    });
    $<HTMLInputElement>('mod-challenge').addEventListener('change', (event) => {
        settings.modules.challenge = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncModules({ host, settings });
    });
    $<HTMLInputElement>('mod-mahjong').addEventListener('change', (event) => {
        settings.modules.mahjong = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncModules({ host, settings });
    });
    $<HTMLInputElement>('mod-profile').addEventListener('change', (event) => {
        settings.modules.profile = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncModules({ host, settings });
    });
    $<HTMLInputElement>('mod-bgm').addEventListener('change', (event) => {
        settings.modules.bgm = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncModules({ host, settings });
    });
    $<HTMLInputElement>('mod-items').addEventListener('change', (event) => {
        settings.modules.items = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncModules({ host, settings });
    });
    $<HTMLInputElement>('mod-gallery').addEventListener('change', (event) => {
        settings.modules.gallery = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncModules({ host, settings });
    });
    $<HTMLInputElement>('mod-state').addEventListener('change', (event) => {
        settings.modules.state = (event.target as HTMLInputElement).checked;
        saveSettings(host);
        void syncModules({ host, settings });
    });
    $<HTMLButtonElement>('studio').addEventListener('click', () => openStudio(host, settings));
    bindThemeControls($<HTMLDivElement>('theme'), host, settings);
    bindDrawControls($<HTMLDivElement>('draw'), host, settings);
    bindPlaybackControls($<HTMLDivElement>('playback'));

    $<HTMLButtonElement>('export-settings').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify({ format: 'st-gal-settings', settings }, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'st-gal-settings.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    const settingsFile = $<HTMLInputElement>('settings-file');
    $<HTMLButtonElement>('import-settings').addEventListener('click', () => settingsFile.click());
    settingsFile.addEventListener('change', async () => {
        const file = settingsFile.files?.[0];
        settingsFile.value = '';
        if (!file) return;
        try {
            const data = JSON.parse(await file.text());
            if (data?.format !== 'st-gal-settings') throw new Error('不是 ST-GaL 设置文件');
            replaceSettings(host, settings, data.settings);
            toast('success', '设置已导入。');
            panel.remove();
            mountSettingsPanel(host, settings, actions);
            document.querySelector('#stgal-settings-panel .inline-drawer-toggle')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        } catch (error) {
            toast('error', `导入失败：${(error as Error).message}`);
        }
    });

    const fileInput = $<HTMLInputElement>('file');
    $<HTMLButtonElement>('import').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', async () => {
        const file = fileInput.files?.[0];
        fileInput.value = '';
        if (!file) return;
        try {
            const name = await importPackFile(file);
            toast('success', `已导入角色卡「${name}」的图包，打开同名角色卡即可使用。`);
        } catch (error) {
            toast('error', `导入失败：${(error as Error).message}`);
        }
        await renderPacks();
        void syncPrompt(host, settings);
    });

    const listEl = $<HTMLDivElement>('packs');
    listEl.addEventListener('click', async (event) => {
        const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-stgal-delete]');
        if (!button) return;
        const name = button.dataset.stgalDelete ?? '';
        if (!confirm(`删除角色卡「${name}」的图包？`)) return;
        await deletePack(name);
        await renderPacks();
        void syncPrompt(host, settings);
    });

    async function renderPacks(): Promise<void> {
        try {
            const packs = await listPacks();
            listEl.innerHTML = packs.length
                ? packs.map((p) => `
                    <div class="stgal-pack-item">
                        <span>${escapeHtml(p.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(p.library.characters).length} 角色 · ${Object.keys(p.library.scenes).length} 场景 · ${p.imageIds.length} 图 · ${formatBytes(p.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${escapeHtml(p.characterName)}">删除</button>
                    </div>`).join('')
                : '<small>尚未导入图包。</small>';
        } catch (error) {
            listEl.innerHTML = `<small>素材库不可用：${escapeHtml(String((error as Error)?.message ?? error))}</small>`;
        }
    }

    mount.appendChild(panel);
    void renderPacks();

    // 立绘工坊等写入图包后：刷新列表与注入（面板重建时替换旧监听）
    if (packsChangedHandler) window.removeEventListener('stgal:packs-changed', packsChangedHandler);
    packsChangedHandler = () => {
        void renderPacks();
        void syncPrompt(host, settings);
    };
    window.addEventListener('stgal:packs-changed', packsChangedHandler);
}

let packsChangedHandler: (() => void) | null = null;

/** 就地替换设置（保持引用稳定）并应用到各处 */
export function replaceSettings(host: Host, settings: StGalSettings, raw: unknown): void {
    Object.assign(settings, normalizeSettings(raw as Partial<StGalSettings>));
    saveSettings(host);
    applyTheme(settings.theme);
    applyWandVisibility(settings);
    void syncPrompt(host, settings);
}

/** 导入一个图包文件，返回角色卡名 */
export async function importPackFile(file: Blob): Promise<string> {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const pack = parseCharacterCardPack(bytes);
    await savePack(pack);
    return pack.characterName;
}
