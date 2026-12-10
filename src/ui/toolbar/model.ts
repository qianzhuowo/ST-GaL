// 工具栏的纯数据部分：按钮全集与默认值、设置归一化、按钮分配、底色跟随取色。不碰 DOM，便于单测。
// 移植自 qzGaLSystem（原作者授权）：reader-host-constants.js（TOOLBAR_ACTIONS、DEFAULT_DIALOG_BAR_BUTTONS、
// DIALOG_ONLY_BUTTONS）、settings-normalize.js（normalizeToolbarSplit / normalizeDialogBarButtons / normalizeBtnOrder）、
// reader-dom-render.js 的 applyToolbarState（分配与分组标记）与对话框取色段（--igs-bar-plate / --igs-bar-ink）。

export type ToolbarGroup = 'nav' | 'create' | 'view' | 'system';

/**
 * 按钮全集（规范顺序）。沿用旧版 id 与分组；layout / skin / profile / fullscreen 是 ST-GaL 新增；skip-read 旧版只有动作没有按钮，L5 加进来。
 * first-turn 沿用旧版：打开目录（存档在目录的「存档」页签里，没有单独按钮）。
 * 这里只登记 id，真正能用的按钮在 buttons.ts 的 TOOLBAR_BUTTONS 里注册；未注册的 id 不渲染，
 * 但能出现在固定、隐藏、排序、快捷栏设置里（以后某段实现了只需注册，存档里的设置照旧生效）。
 */
export const TOOLBAR_ACTIONS: ReadonlyArray<readonly [string, ToolbarGroup, string]> = Object.freeze([
    ['first-turn', 'nav', '目录'],
    ['prev-turn', 'nav', '上一轮'],
    ['first-page', 'nav', '第一页'],
    ['prev', 'nav', '上一页'],
    ['next', 'nav', '下一页'],
    ['last-page', 'nav', '最后一页'],
    ['next-turn', 'nav', '下一轮'],
    ['auto-play', 'nav', '自动播放'],
    ['skip-read', 'nav', '跳过'],
    ['tts-replay', 'nav', '重听这句'],
    ['log-chain', 'nav', '连续播放（窄屏）'],
    ['tts-reroll', 'nav', '重新生成这句'],
    ['quick-save', 'nav', '快速存档'],
    ['quick-load', 'nav', '快速读档'],
    ['regen', 'create', '绘制 CG'],
    ['reroll-cg', 'create', '重画这张'],
    ['consistency-cg', 'create', '角色一致性重绘'],
    ['clear-cg', 'create', '清扫当前 CG'],
    ['clear-floor-cg', 'create', '清扫本楼'],
    ['generate-assets', 'create', '补全立绘与背景'],
    ['cg-gallery', 'create', 'CG 图库'],
    ['fill-item-images', 'create', '补全物品图'],
    ['save', 'view', '保存图片'],
    ['hide', 'view', '隐藏对话框'],
    ['fullscreen', 'view', '全屏'],
    ['layout', 'view', '演出布局（ADV / 舞台 / 纵向）'],
    ['log-mode', 'view', '纵向阅读模式开关'],
    ['chat-mode', 'view', '线上聊天模式开关'],
    ['forum-mode', 'view', '论坛体模式开关'],
    ['skin', 'view', '对话框皮肤'],
    ['profile', 'view', '人物资料'],
    ['sprite-edit', 'view', '调整立绘'],
    ['live2d-settings', 'view', 'Live2D 角色绑定'],
    ['combat-status', 'view', '人物状态'],
    ['mini-games', 'view', '小游戏'],
    ['rescan', 'system', '重新加载'],
    ['settings', 'system', '设置'],
]);

export const TOOLBAR_IDS: readonly string[] = Object.freeze(TOOLBAR_ACTIONS.map(([id]) => id));
const GROUP_OF = new Map<string, ToolbarGroup>(TOOLBAR_ACTIONS.map(([id, group]) => [id, group]));

export function toolbarGroup(id: string): ToolbarGroup | undefined {
    return GROUP_OF.get(id);
}

/** 按钮分布：split 顶栏 + 对话框下快捷栏 / top 全在顶栏 / dialog 除设置外全放对话框下 */
export const TOOLBAR_SPLIT_MODES = Object.freeze(['split', 'top', 'dialog'] as const);
export type ToolbarSplit = (typeof TOOLBAR_SPLIT_MODES)[number];
/** 对话框下快捷栏对齐：auto 为手机居中、电脑靠左 */
export const DIALOG_BAR_ALIGNS = Object.freeze(['auto', 'left', 'center', 'right'] as const);
export type DialogBarAlign = (typeof DIALOG_BAR_ALIGNS)[number];
/** 「顶栏 + 对话框下」时放进快捷栏的按钮（旧版默认 8 键，L5 起全部可用） */
export const DEFAULT_DIALOG_BAR_BUTTONS = Object.freeze(['first-turn', 'prev-turn', 'prev', 'auto-play', 'next', 'next-turn', 'quick-save', 'quick-load']);
/** 只在快捷栏出现的按钮：选「只用顶栏」时不挤进顶栏 */
export const DIALOG_ONLY_BUTTONS = Object.freeze(['quick-save', 'quick-load']);
/** Live2D 是少数人用的实验功能，按钮默认隐藏 */
export const DEFAULT_HIDDEN_BUTTONS = Object.freeze(['live2d-settings']);
/** 顶栏底板（旧版 TOOLBAR_PLATE_MODES）：solid 实色、blur 毛玻璃浮在画面上、off 透明浮在画面上。
 *  默认 solid：保持 L1–L5 的顶栏外观（旧版默认 off） */
export const TOOLBAR_PLATE_MODES = Object.freeze(['solid', 'blur', 'off'] as const);
export type ToolbarPlate = (typeof TOOLBAR_PLATE_MODES)[number];

export interface ToolbarSettings {
    split: ToolbarSplit;
    /** 快捷栏放哪些按钮；空数组 = 一个都不放 */
    dialogBarBtns: string[];
    dialogBarAlign: DialogBarAlign;
    /** 固定在顶栏、收起工具栏时也显示的按钮 */
    pinnedBtns: string[];
    /** 用户隐藏的按钮 */
    hiddenBtns: string[];
    /** 完整排序（缺的按规范顺序补在末尾） */
    btnOrder: string[];
    /** 顶栏底板 */
    plate: ToolbarPlate;
    /** 顶栏按钮颜色 `#rrggbb`；空 = 跟随皮肤 */
    toolbarColor: string;
    /** 对话框下快捷栏按钮颜色 `#rrggbb`；空 = 跟随工具栏颜色，再跟随皮肤 */
    dialogBarColor: string;
}

export function defaultToolbarSettings(): ToolbarSettings {
    return {
        split: 'split',
        dialogBarBtns: [...DEFAULT_DIALOG_BAR_BUTTONS],
        dialogBarAlign: 'auto',
        pinnedBtns: [],
        hiddenBtns: [...DEFAULT_HIDDEN_BUTTONS],
        btnOrder: [...TOOLBAR_IDS],
        plate: 'solid',
        toolbarColor: '',
        dialogBarColor: '',
    };
}

/** 只收 `#rrggbb`（同旧版 settings-host-normalize.js），其余为空 */
export function normalizeHexColor(value: unknown): string {
    const text = String(value ?? '').trim().toLowerCase();
    return /^#[0-9a-f]{6}$/.test(text) ? text : '';
}

const KNOWN = new Set(TOOLBAR_IDS);

/** 去重、去未知 id；exclude 里的 id 不允许出现 */
function idList(value: unknown, exclude: readonly string[] = []): string[] {
    const out: string[] = [];
    if (!Array.isArray(value)) return out;
    for (const raw of value) {
        const id = String(raw ?? '').trim();
        if (!id || !KNOWN.has(id) || exclude.includes(id) || out.includes(id)) continue;
        out.push(id);
    }
    return out;
}

export function normalizeToolbarSettings(raw: unknown): ToolbarSettings {
    const base = defaultToolbarSettings();
    if (!raw || typeof raw !== 'object') return base;
    const src = raw as Record<string, unknown>;
    const saved = idList(src.btnOrder);
    return {
        split: TOOLBAR_SPLIT_MODES.includes(src.split as ToolbarSplit) ? (src.split as ToolbarSplit) : base.split,
        // 没设过（不是数组）用默认那组；设置键不能挪进快捷栏
        dialogBarBtns: Array.isArray(src.dialogBarBtns) ? idList(src.dialogBarBtns, ['settings']) : base.dialogBarBtns,
        dialogBarAlign: DIALOG_BAR_ALIGNS.includes(src.dialogBarAlign as DialogBarAlign) ? (src.dialogBarAlign as DialogBarAlign) : base.dialogBarAlign,
        pinnedBtns: idList(src.pinnedBtns),
        hiddenBtns: Array.isArray(src.hiddenBtns) ? idList(src.hiddenBtns, ['settings']) : base.hiddenBtns,
        // 旧存档可能缺后来新增的按钮：补在末尾，否则新按钮既不能隐藏也不进排序
        btnOrder: saved.concat(TOOLBAR_IDS.filter((id) => !saved.includes(id))),
        plate: TOOLBAR_PLATE_MODES.includes(src.plate as ToolbarPlate) ? (src.plate as ToolbarPlate) : base.plate,
        toolbarColor: normalizeHexColor(src.toolbarColor),
        dialogBarColor: normalizeHexColor(src.dialogBarColor),
    };
}

/** 按钮颜色写到舞台上的变量：快捷栏没设时跟随工具栏颜色；都没设为空（跟随皮肤） */
export function barButtonColors(settings: Pick<ToolbarSettings, 'toolbarColor' | 'dialogBarColor'>): { top: string; dialog: string } {
    const top = normalizeHexColor(settings.toolbarColor);
    return { top, dialog: normalizeHexColor(settings.dialogBarColor) || top };
}

// 工具栏收起 / 展开：只存这台浏览器（localStorage），不进 extensionSettings、不随账号同步。
// 默认收起（同旧版），只有明确存过 '0' 才展开；存储不可用（隐私模式等）时按默认处理。
export const TOOLBAR_COLLAPSED_KEY = 'stgal.toolbar.collapsed';

export function loadToolbarCollapsed(storage: Pick<Storage, 'getItem'> | undefined = globalThis.localStorage): boolean {
    try {
        return storage?.getItem(TOOLBAR_COLLAPSED_KEY) !== '0';
    } catch {
        return true;
    }
}

export function saveToolbarCollapsed(collapsed: boolean, storage: Pick<Storage, 'setItem'> | undefined = globalThis.localStorage): void {
    try {
        storage?.setItem(TOOLBAR_COLLAPSED_KEY, collapsed ? '1' : '0');
    } catch {
        // 写不进去只影响下次打开的初始状态
    }
}

export interface PlacedButton {
    id: string;
    /** 与前一个可见按钮不同组：前面留组间隔 */
    groupStart: boolean;
}

export interface Placement {
    /** 可收起区 #igs-bar-btns */
    top: PlacedButton[];
    /** 固定区 #igs-bar-pinned */
    pinned: PlacedButton[];
    /** 对话框下快捷栏 #igs-dialog-bar */
    dialog: PlacedButton[];
}

export interface PlacementInput {
    settings: ToolbarSettings;
    /** 此刻能显示的按钮（已注册且条件满足，例如模块已启用） */
    available: (id: string) => boolean;
    /** 对话框此刻是否在画面上（ADV 且显示台词）；不在时快捷栏的按钮回到顶栏 */
    dialogShown: boolean;
}

function markGroups(ids: string[]): PlacedButton[] {
    let prev: ToolbarGroup | undefined;
    return ids.map((id) => {
        const group = toolbarGroup(id);
        const groupStart = prev !== undefined && group !== prev;
        prev = group;
        return { id, groupStart };
    });
}

/** 按设置把按钮分到三个容器；组间隔按每个容器里的实际可见顺序标记（重排、隐藏、固定后同样成立） */
export function placeButtons({ settings, available, dialogShown }: PlacementInput): Placement {
    const pins = new Set(settings.pinnedBtns);
    const hidden = new Set(settings.hiddenBtns);
    const dialogIds = new Set(settings.dialogBarBtns);
    const split = settings.split;
    // 用户固定在顶栏的按钮优先留在顶栏；设置键永远不进快捷栏
    const toDialog = (id: string) => dialogShown && id !== 'settings' && !pins.has(id)
        && (split === 'dialog' || (split === 'split' && dialogIds.has(id)));
    const top: string[] = [];
    const pinned: string[] = [];
    const dialog: string[] = [];
    for (const id of settings.btnOrder) {
        if (!available(id) || hidden.has(id)) continue;
        const dialogOnly = DIALOG_ONLY_BUTTONS.includes(id);
        if (toDialog(id)) dialog.push(id);
        // 只在快捷栏出现的按钮：快捷栏不在（只用顶栏 / 对话框没显示）时不挤进顶栏
        else if (dialogOnly) continue;
        else if (pins.has(id) || id === 'settings') pinned.push(id);
        else top.push(id);
    }
    return { top: markGroups(top), pinned: markGroups(pinned), dialog: markGroups(dialog) };
}

export interface BarColors {
    ink: string;
    plate: string;
    blur: string;
}

function channels(value: string): number[] {
    return (String(value).match(/[\d.]+/g) ?? []).map(Number);
}

function luminance([r = 255, g = 255, b = 255]: number[]): number {
    return (r * 299 + g * 587 + b * 114) / 1000;
}

/**
 * 工具栏淡淡跟随皮肤：图标取正文色、底板取对话框底色；对话框没有底色（切图皮肤、透明黑幕）
 * 或底色与正文深浅相同时，按正文深浅配一块反差底。模糊照搬对话框的毛玻璃（封顶 10px），没有用 6px。
 */
export function barColors(ink: string, dialogBackground: string, dialogBackdrop: string): BarColors {
    const plateParts = channels(dialogBackground);
    const plateAlpha = plateParts[3] ?? (plateParts.length ? 1 : 0);
    const lightInk = luminance(channels(ink)) > 140;
    const plateLight = plateParts.length >= 3 && luminance(plateParts) > 140;
    const plate = plateAlpha >= 0.15 && plateLight !== lightInk
        ? `rgb(${plateParts.slice(0, 3).join(',')})`
        : (lightInk ? 'rgb(18,18,20)' : 'rgb(246,244,240)');
    const blurPx = Number((/blur\(([\d.]+)px\)/.exec(dialogBackdrop) ?? [])[1]) || 0;
    return { ink: ink || 'rgb(255,255,255)', plate, blur: `blur(${blurPx > 0 ? Math.min(blurPx, 10) : 6}px)` };
}
