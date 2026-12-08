// 扩展设置面板抽屉：挂在 #extensions_settings2（ST index.html:5584 / tt index.html:6129）。
// inline-drawer 的展开/收起由宿主统一的 .inline-drawer-toggle 委托处理（ST script.js:11864），
// 这里只负责结构与自己的控件。
// L6 起只留总开关、入口、是否注入提示词、可选模块开关、「打开设置」与版本号；其余设置都在演出里的设置浮层（src/ui/settings/）。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { applyWandVisibility } from '@/ui/wand-entry';
import type { EntryActions } from '@/ui/wand-entry';
import { syncPrompt } from '@/prompt/sync';
import { syncModules } from '@/modules/registry';
import { statsControl } from '@/state/stats-hook';
import { onEnabledChange, setEnabled } from '@/host/power';
import { applyQrVisibility } from '@/ui/qr-entry';

const PANEL_ID = 'stgal-settings-panel';

/** 可选模块开关：设置键、说明、改动后怎么生效 */
const MODULES: ReadonlyArray<readonly [keyof StGalSettings['modules'], string, 'sync' | 'save' | 'shop']> = [
    ['state', '角色状态：好感、服装、心情按聊天记录并注入给模型', 'sync'],
    ['hud', '状态栏：演出上方显示地点、时间、天气；开启角色状态后再显示在场角色的好感与心情（重新打开演出后生效）', 'save'],
    ['gallery', 'CG 图库：按楼层浏览本聊天的 CG，切换历史版本、删除、导出 ZIP、清理过期图片', 'sync'],
    ['items', '物品：[igs-item:名称|数量|说明] 在演出里显示获得卡片，记录本聊天获得的物品；卡片上可画物品图（重新打开演出后生效）', 'sync'],
    ['bgm', '场景 BGM：导入自己的曲目，演出时按场景自动选曲，正文 [igs-bgm:曲名] 可指定（重新打开演出后生效）', 'sync'],
    ['profile', '资料页：日记（按场景时间汇总）、人物关系、去过的地点，只读', 'sync'],
    ['live2d', 'Live2D 立绘：导入本地 Cubism 3+ 模型 zip，绑定到角色，ADV 演出里最近说话的角色按表情播放表情/动作；运行库从 CDN 加载，失败时退回静态立绘（重新打开演出后生效）', 'sync'],
    ['stats', '数值与背包：体力、压力等数值条和金钱由 [igs-stat] / [igs-money] 按档位结算，余额不够不扣；开启「物品」后可在背包里使用或丢弃物品', 'sync'],
    ['shop', '随身系统：[igs-points] 获得积分，在「数值与背包」面板里用积分购买商品、抽奖（可保底）、兑换金钱（需先开启数值与背包）', 'shop'],
    ['challenge', '日常挑战：[igs-challenge:事件|领域|难度] 在演出里显示「应战」，打一场小型卡牌战斗；结果填进输入框，随下一条消息告诉 AI（开启数值与背包时同时结算压力、体力）', 'sync'],
    ['mahjong', '立直麻将：[igs-mahjong:对手A|对手B|对手C] 在演出里显示「开局」，和三家本地 AI 打一场东风战（AI 来自 kobalab 的 majiang-ai，不消耗对话模型）；终局结果填进输入框，随下一条消息告诉 AI', 'sync'],
];

function checkbox(key: string, checked: boolean, text: string): string {
    return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${key}" ${checked ? 'checked' : ''}>
            <span>${text}</span>
        </label>`;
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
                ${checkbox('enabled', settings.enabled, '<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）')}
                ${checkbox('qr', settings.entry.qr, '在快速回复（QR）栏显示 ST-Gal 按钮')}
                ${checkbox('wand', settings.entry.wand, '在魔法棒菜单显示入口')}
                ${checkbox('prompt', settings.prompt.enabled, '向模型注入演出标签说明与图包素材清单')}
                <hr>
                <b>可选模块</b>
                ${MODULES.map(([key, text]) => checkbox(`mod-${key}`, settings.modules[key] === true, text)).join('')}
                <hr>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="open-settings">打开设置</button>
                </div>
                <small>外观、播放、工具栏、出图、图包、导入导出与各模块的设置都在演出里的设置浮层；演出没开时会先打开演出。</small>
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
    for (const [key, , apply] of MODULES) {
        $<HTMLInputElement>(`mod-${key}`).addEventListener('change', (event) => {
            settings.modules[key] = (event.target as HTMLInputElement).checked;
            saveSettings(host);
            if (apply === 'sync') void syncModules({ host, settings });
            else if (apply === 'shop') statsControl.value?.refresh();
        });
    }
    $<HTMLButtonElement>('open-settings').addEventListener('click', () => actions.openSettings());

    // 设置浮层里导入了设置文件：把这里的勾选同步过来
    window.addEventListener('stgal:settings-replaced', () => {
        $<HTMLInputElement>('enabled').checked = settings.enabled;
        $<HTMLInputElement>('qr').checked = settings.entry.qr;
        $<HTMLInputElement>('wand').checked = settings.entry.wand;
        $<HTMLInputElement>('prompt').checked = settings.prompt.enabled;
        for (const [key] of MODULES) $<HTMLInputElement>(`mod-${key}`).checked = settings.modules[key] === true;
        applyQrVisibility(host, settings, actions);
        void syncModules({ host, settings });
    });

    mount.appendChild(panel);
}
