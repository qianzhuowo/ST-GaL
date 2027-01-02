// 设置浮层里用 HTML 片段写的分区：提示词注入深度、角色图包（导入 / 删除 / 立绘工坊）、导入导出设置。
// 从扩展面板搬过来（L6），控件的 data-stgal 属性不变；外观、播放、出图三个分区仍在各自的 *-panel.ts。
import type { Host } from '@/host/context';
import { HOME_STYLES, normalizeSettings, saveSettings, type StGalSettings } from '@/host/settings';
import { parseCharacterCardPack } from '@/assets/card-pack';
import { deletePack, listPacks, savePack } from '@/assets/store';
import { DEFAULT_BACKGROUNDS } from '@/assets/default-backgrounds';
import { syncPrompt } from '@/prompt/sync';
import { applyTheme } from '@/theme/theme';
import { applyWandVisibility } from '@/ui/wand-entry';
import { openStudio } from '@/ui/studio-root';
import {
    DIALOG_BAR_ALIGNS, TOOLBAR_PLATE_MODES, TOOLBAR_SPLIT_MODES, defaultToolbarSettings, normalizeToolbarSettings, type ToolbarSettings,
} from '@/ui/toolbar/model';
import { readerVersion, stageVersion, toolbarVersion } from '@/ui/settings/state';
import { WINDOW_MODES } from '@/ui/window/model';
import { LOG_CHOICES, LOG_PERCENTS, PER_TAP_MAX, PER_TAP_MIN } from '@/reading/log-batch';
import type { LayoutKind } from '@/ui/reader-store';

function esc(text: string): string {
    return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function formatBytes(n: number): string {
    return n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

export function toast(kind: 'success' | 'error' | 'info', text: string): void {
    const t = (globalThis as any).toastr;
    if (t?.[kind]) t[kind](text, 'ST-GaL');
    else console.info(`[ST-GaL] ${text}`);
}

function selectHtml(attr: string, key: string, options: ReadonlyArray<readonly [string, string]>, value: string): string {
    return `<select class="text_pole" ${attr}="${key}">${options.map(([id, label]) => `<option value="${id}" ${id === value ? 'selected' : ''}>${esc(label)}</option>`).join('')}</select>`;
}

// ===== 演出布局（外观页） =====
const LAYOUTS = [['adv', 'ADV（对话框）'], ['nvl', '舞台（NVL）'], ['log', '纵向阅读']] as const;

export function layoutControlsHtml(layout: LayoutKind): string {
    return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${selectHtml('data-stgal', 'layout', LAYOUTS, layout)}
        </div>
    `;
}

export function bindLayoutControls(root: HTMLElement, setLayout: (kind: LayoutKind) => void): void {
    root.querySelector<HTMLSelectElement>('[data-stgal="layout"]')?.addEventListener('change', (event) => {
        setLayout((event.target as HTMLSelectElement).value as LayoutKind);
    });
}

// ===== 阅读与窗口（外观页，P8）：演出窗口种类，纵向阅读的每次出几页、窄屏自动纵向、底纱高度与浓度 =====
export function readerControlsHtml(settings: StGalSettings): string {
    const r = settings.reader;
    const per = Array.from({ length: PER_TAP_MAX - PER_TAP_MIN + 1 }, (_, i) => {
        const n = String(PER_TAP_MIN + i);
        return [n, `${n} 页`] as const;
    });
    const percents = LOG_PERCENTS.map((n) => [String(n), `${n}%`] as const);
    return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${selectHtml('data-stgal-reader', 'window', WINDOW_MODES, r.window)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoHome" ${r.autoHome ? 'checked' : ''}><span>首次从开场进入时显示游戏主页</span></label>
        <label class="stgal-settings-row">
            <span>游戏主页风格</span>
            ${selectHtml('data-stgal-reader', 'homeStyle', Object.entries(HOME_STYLES), r.homeStyle)}
        </label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${r.autoLog ? 'checked' : ''}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <details><summary>纵向阅读 · 翻页、头像与底纱</summary>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${selectHtml('data-stgal-reader', 'perTap', per, String(r.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${selectHtml('data-stgal-reader', 'veil', percents, String(r.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${selectHtml('data-stgal-reader', 'density', percents, String(r.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${selectHtml('data-stgal-reader', 'avatarStyle', labeled('avatarStyle'), r.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${selectHtml('data-stgal-reader', 'edge', labeled('edge'), r.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${selectHtml('data-stgal-reader', 'userSide', labeled('userSide'), r.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${r.userAvatar ? 'checked' : ''}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${r.chip ? 'checked' : ''}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${selectHtml('data-stgal-reader', 'moodSize', labeled('moodSize'), r.moodSize)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向情绪符号</span>
            ${selectHtml('data-stgal-reader', 'emotion', labeled('emotion'), r.emotion)}
        </div>
        <small class="stgal-settings-hint">头像右上角的漫画符号（青筋、汗滴、爱心……），点符号或情绪胶囊重播。要「演出」分区的「情绪符号」开着，词表也在那里。头像取景用工具栏「调整立绘」手调。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="scrubber" ${r.scrubber ? 'checked' : ''}><span>纵向页码进度条（顶部一条，拖到本楼哪页就跳到哪页）</span></label>
        <small class="stgal-settings-hint">头像描边与底色、情绪胶囊的样子跟着皮肤。出字方式与速度在「播放」分区的打字机里调。</small>
        </details>
        <details><summary>各种窗口有什么区别？</summary>
        <small class="stgal-settings-hint">浮窗：拖顶栏移动、拖四角改大小，位置大小记在本机。网页全屏：盖住整个酒馆页面。停靠：铺到酒馆输入框上方，可以边看边打字。楼层内嵌：替换最新一楼的正文、跟着聊天滚动，编辑这楼时暂时退回正文。工具栏的「全屏」按钮（Shift+回车）在哪种窗口里都能用。</small>
        </details>
    `;
}

const LOG_CHOICE_LABELS: { [K in keyof typeof LOG_CHOICES]: Record<(typeof LOG_CHOICES)[K][number], string> } = {
    avatarStyle: { card: '圆角方', circle: '圆形', 'break-square': '破框 · 方形底框', 'break-circle': '破框 · 圆形底框', 'break-diamond': '破框 · 菱形底框' },
    userSide: { same: '与角色同侧', right: '靠右' },
    moodSize: { l: '大', m: '中', s: '小' },
    emotion: { once: '播一遍', loop: '循环（最新两枚）', off: '关闭' },
    edge: { flush: '贴边', normal: '标准', wide: '宽松' },
};
function labeled<K extends keyof typeof LOG_CHOICES>(key: K): ReadonlyArray<readonly [string, string]> {
    const labels = LOG_CHOICE_LABELS[key] as Record<string, string>;
    return (LOG_CHOICES[key] as readonly string[]).map((id) => [id, labels[id]!] as const);
}

const NUMERIC_READER_KEYS: ReadonlySet<string> = new Set(['perTap', 'veil', 'density']);

export function bindReaderControls(root: HTMLElement, host: Host, settings: StGalSettings): void {
    root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-stgal-reader]').forEach((el) => {
        el.addEventListener('change', () => {
            const key = el.dataset.stgalReader as keyof StGalSettings['reader'];
            const value = el instanceof HTMLInputElement && el.type === 'checkbox' ? el.checked : NUMERIC_READER_KEYS.has(key) ? Number(el.value) : el.value;
            settings.reader = normalizeSettings({ ...settings, reader: { ...settings.reader, [key]: value } }).reader;
            saveSettings(host);
            readerVersion.value++;
        });
    });
}

// ===== 工具栏：底板、按钮颜色、按钮分布、快捷栏对齐 =====
const PLATE_LABELS: Record<(typeof TOOLBAR_PLATE_MODES)[number], string> = { solid: '清晰（实色）', blur: '模糊（毛玻璃，浮在画面上）', off: '关闭（无底板，浮在画面上）' };
const SPLIT_LABELS: Record<(typeof TOOLBAR_SPLIT_MODES)[number], string> = { split: '顶栏 + 对话框下', top: '全在顶栏', dialog: '除设置外全放对话框下' };
const ALIGN_LABELS: Record<(typeof DIALOG_BAR_ALIGNS)[number], string> = { auto: '自动（手机居中、电脑靠左）', left: '靠左', center: '居中', right: '靠右' };

function colorRow(key: 'toolbarColor' | 'dialogBarColor', label: string, value: string, hint: string): string {
    return `
        <div class="stgal-settings-row" data-stgal-tb-row="${key}">
            <span>${label}</span>
            <input type="color" data-stgal-tb="${key}" value="${value || '#ffffff'}" ${value ? '' : 'data-unset'}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${key}">${value ? esc(value) : hint}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${key}" ${value ? '' : 'disabled'}>跟随</button>
        </div>`;
}

export function toolbarControlsHtml(settings: StGalSettings): string {
    const t = settings.toolbar;
    return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${selectHtml('data-stgal-tb', 'plate', TOOLBAR_PLATE_MODES.map((m) => [m, PLATE_LABELS[m]] as const), t.plate)}
        </div>
        ${colorRow('toolbarColor', '工具栏颜色', t.toolbarColor, '跟随皮肤')}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${selectHtml('data-stgal-tb', 'split', TOOLBAR_SPLIT_MODES.map((m) => [m, SPLIT_LABELS[m]] as const), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === 'top' ? 'hidden' : ''}>
            ${colorRow('dialogBarColor', '对话框下按钮颜色', t.dialogBarColor, '跟随工具栏颜色')}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${selectHtml('data-stgal-tb', 'dialogBarAlign', DIALOG_BAR_ALIGNS.map((m) => [m, ALIGN_LABELS[m]] as const), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}

export function bindToolbarControls(root: HTMLElement, host: Host, settings: StGalSettings): void {
    const commit = (patch: Partial<ToolbarSettings>) => {
        settings.toolbar = normalizeToolbarSettings({ ...settings.toolbar, ...patch });
        saveSettings(host);
        toolbarVersion.value++;
        sync();
    };
    const sync = () => {
        const t = settings.toolbar;
        const dialog = root.querySelector<HTMLElement>('[data-stgal-tb-dialog]');
        if (dialog) dialog.hidden = t.split === 'top';
        for (const key of ['toolbarColor', 'dialogBarColor'] as const) {
            const out = root.querySelector(`[data-stgal-tb-out="${key}"]`);
            if (out) out.textContent = t[key] || (key === 'toolbarColor' ? '跟随皮肤' : '跟随工具栏颜色');
            const clear = root.querySelector<HTMLButtonElement>(`[data-stgal-tb-clear="${key}"]`);
            if (clear) clear.disabled = !t[key];
        }
    };
    root.addEventListener('change', (event) => {
        const el = event.target as HTMLInputElement | HTMLSelectElement;
        const key = el.dataset.stgalTb as keyof ToolbarSettings | undefined;
        if (key) commit({ [key]: el.value } as Partial<ToolbarSettings>);
    });
    // 颜色拖动时即时预览
    root.addEventListener('input', (event) => {
        const el = event.target as HTMLInputElement;
        if (el.type === 'color' && el.dataset.stgalTb) commit({ [el.dataset.stgalTb]: el.value } as Partial<ToolbarSettings>);
    });
    root.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;
        const clear = target.closest<HTMLButtonElement>('[data-stgal-tb-clear]');
        if (clear) commit({ [clear.dataset.stgalTbClear!]: '' } as Partial<ToolbarSettings>);
        if (target.closest('[data-stgal-tb-reset]')) {
            const d = defaultToolbarSettings();
            commit({ plate: d.plate, toolbarColor: '', dialogBarColor: '', split: d.split, dialogBarAlign: d.dialogBarAlign });
            const wrap = root.querySelector<HTMLElement>('[data-stgal="toolbar"]') ?? root;
            wrap.innerHTML = toolbarControlsHtml(settings);
        }
    });
}

// ===== 提示词注入深度 =====
export function promptControlsHtml(settings: StGalSettings): string {
    return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${settings.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}

export function bindPromptControls(root: HTMLElement, host: Host, settings: StGalSettings): void {
    root.querySelector<HTMLInputElement>('[data-stgal="depth"]')!.addEventListener('change', (event) => {
        const input = event.target as HTMLInputElement;
        const value = Number(input.value);
        settings.prompt.depth = Number.isInteger(value) && value >= 0 && value <= 100 ? value : 1;
        input.value = String(settings.prompt.depth);
        saveSettings(host);
        void syncPrompt(host, settings);
    });
}

// ===== 角色图包 + 立绘工坊 =====
export function packControlsHtml(): string {
    return `
        <b>角色图包（igs-character-card）</b>
        <div class="stgal-pack-list" data-stgal="packs"><small>读取中…</small></div>
        <div class="stgal-settings-actions">
            <button type="button" class="menu_button" data-stgal="import">导入图包 .zip</button>
            <button type="button" class="menu_button" data-stgal="studio">立绘工坊</button>
        </div>
        <input type="file" accept=".zip,application/zip" data-stgal="file" hidden>
        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊支持本地导入、修整透明背景和生成差分。</small>
        <hr>
        <b>默认背景</b>
        <div class="stgal-settings-actions">
            <button type="button" class="menu_button" data-stgal="default-bg"></button>
        </div>
        <small data-stgal="default-bg-hint"></small>
    `;
}

function defaultBgView(root: HTMLElement, on: boolean): void {
    root.querySelector<HTMLButtonElement>('[data-stgal="default-bg"]')!.textContent = on ? '移除默认背景' : '加入默认背景';
    root.querySelector<HTMLElement>('[data-stgal="default-bg-hint"]')!.textContent = on
        ? `已加入内置的 ${DEFAULT_BACKGROUNDS.length} 个场景（现代 ${DEFAULT_BACKGROUNDS.filter((b) => !b.ancient).length}、古风 ${DEFAULT_BACKGROUNDS.filter((b) => b.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。`
        : '内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。';
}

/** 导入一个图包文件，返回角色卡名 */
export async function importPackFile(file: Blob): Promise<string> {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const pack = parseCharacterCardPack(bytes);
    await savePack(pack);
    return pack.characterName;
}

export function bindPackControls(root: HTMLElement, host: Host, settings: StGalSettings): () => void {
    const $ = <T extends HTMLElement>(key: string) => root.querySelector<T>(`[data-stgal="${key}"]`)!;
    const listEl = $<HTMLDivElement>('packs');

    async function renderPacks(): Promise<void> {
        try {
            const packs = await listPacks();
            listEl.innerHTML = packs.length
                ? packs.map((p) => `
                    <div class="stgal-pack-item">
                        <span>${esc(p.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(p.library.characters).length} 角色 · ${Object.keys(p.library.scenes).length} 场景 · ${p.imageIds.length} 图 · ${formatBytes(p.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${esc(p.characterName)}">删除</button>
                    </div>`).join('')
                : '<small>尚未导入图包。</small>';
        } catch (error) {
            listEl.innerHTML = `<small>素材库不可用：${esc(String((error as Error)?.message ?? error))}</small>`;
        }
    }

    $<HTMLButtonElement>('studio').addEventListener('click', () => openStudio(host, settings));
    defaultBgView(root, settings.defaultBackgrounds);
    $<HTMLButtonElement>('default-bg').addEventListener('click', () => {
        settings.defaultBackgrounds = !settings.defaultBackgrounds;
        saveSettings(host);
        stageVersion.value++;
        defaultBgView(root, settings.defaultBackgrounds);
        void syncPrompt(host, settings);
        toast('success', settings.defaultBackgrounds ? '已加入默认背景。' : '已移除默认背景。');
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
    listEl.addEventListener('click', async (event) => {
        const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-stgal-delete]');
        if (!button) return;
        const name = button.dataset.stgalDelete ?? '';
        if (!confirm(`删除角色卡「${name}」的图包？`)) return;
        await deletePack(name);
        await renderPacks();
        void syncPrompt(host, settings);
    });
    void renderPacks();
    const onChanged = () => { void renderPacks(); void syncPrompt(host, settings); };
    window.addEventListener('stgal:packs-changed', onChanged);
    return () => window.removeEventListener('stgal:packs-changed', onChanged);
}

// ===== 导入导出设置 =====
export function dataControlsHtml(): string {
    return `
        <b>设置文件</b>
        <div class="stgal-settings-actions">
            <button type="button" class="menu_button" data-stgal="export-settings">导出设置</button>
            <button type="button" class="menu_button" data-stgal="import-settings">导入设置</button>
        </div>
        <input type="file" accept=".json,application/json" data-stgal="settings-file" hidden>
        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>
    `;
}

/** 就地替换设置（保持引用稳定）并应用到各处 */
export function replaceSettings(host: Host, settings: StGalSettings, raw: unknown): void {
    Object.assign(settings, normalizeSettings(raw as Partial<StGalSettings>));
    saveSettings(host);
    applyTheme(settings.theme);
    applyWandVisibility(settings);
    stageVersion.value++;
    void syncPrompt(host, settings);
    // 扩展面板的开关跟着刷新（总开关、入口、模块）
    window.dispatchEvent(new CustomEvent('stgal:settings-replaced'));
}

export function bindDataControls(root: HTMLElement, host: Host, settings: StGalSettings, onImported: () => void): void {
    const $ = <T extends HTMLElement>(key: string) => root.querySelector<T>(`[data-stgal="${key}"]`)!;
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
            onImported();
        } catch (error) {
            toast('error', `导入失败：${(error as Error).message}`);
        }
    });
}
