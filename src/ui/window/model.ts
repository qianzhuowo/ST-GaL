// 演出窗口（P8 / P14）的纯逻辑：五种窗口、内嵌挂哪一楼、浮窗的默认位置、钳制、拖动与改大小、本机记忆。不碰 DOM，便于单测。
// 数值取自旧版 qzGaLSystem（原作者授权）：visual/igs-ui/reader-runtime.js:99-188（设计尺寸、留边、平板放大）、:369-472（四角改大小）。
// 对照与取舍见 docs/演出-阅读与窗口.md。

// 窗口只有这一张表（设置下拉、规范化、ReaderShell 都从这里取）：
// - pc / mobile 浮窗：位置大小由 floating.ts 写在舞台上；
// - overlay 网页全屏：盖住整个酒馆页面（P14 并入旧版 web；id 仍是 overlay，存过的设置不迁移；不叫 fullscreen：那是浏览器原生全屏，见 fullscreen.ts）；
// - dock 停靠：从页顶铺到酒馆输入区上沿，露出输入框（旧版 dock）；
// - embedded 楼层内嵌：挂进最新一座 AI 楼的消息里，跟着聊天滚动。dock / embedded 的宿主接入在 placement.ts。
// 默认 pc 浮窗，空值、未知值回落 pc（同旧版 schemas/reader-mode.js:26-29；旧版不按设备自动选 mobile，也不按设备禁用哪种）。
export const WINDOW_MODES = Object.freeze([
    ['pc', '电脑浮窗'],
    ['mobile', '窄屏浮窗'],
    ['overlay', '网页全屏'],
    ['dock', '停靠（留出输入框）'],
    ['embedded', '楼层内嵌'],
] as const);
export type WindowMode = (typeof WINDOW_MODES)[number][0];
export type FloatingMode = Extract<WindowMode, 'pc' | 'mobile'>;
export const DEFAULT_WINDOW_MODE: WindowMode = 'pc';

export function normalizeWindowMode(raw: unknown): WindowMode {
    return WINDOW_MODES.some(([id]) => id === raw) ? (raw as WindowMode) : DEFAULT_WINDOW_MODE;
}

export function isFloating(mode: WindowMode): mode is FloatingMode {
    return mode === 'pc' || mode === 'mobile';
}

/** 楼层内嵌挂哪一楼：从末尾往前第一座不是用户楼、不是系统（隐藏）楼的（同旧版 reader-host.js:1531-1557）。没有为 -1 */
export function embedFloorIndex(floors: ReadonlyArray<{ isUser: boolean; isSystem: boolean }>): number {
    for (let i = floors.length - 1; i >= 0; i--) if (!floors[i]!.isUser && !floors[i]!.isSystem) return i;
    return -1;
}

export interface Rect {
    left: number;
    top: number;
    width: number;
    height: number;
}

/** 浮窗的设计尺寸（旧版 reader-runtime.js:132-133、142-143） */
export const WINDOW_SIZE: Readonly<Record<FloatingMode, { width: number; height: number }>> = Object.freeze({
    pc: { width: 900, height: 540 },
    mobile: { width: 480, height: 680 },
});
/** 离视口边的最小距离（拖动、钳制） */
export const EDGE = 8;
/** 默认尺寸四边各留的空白（窗口最大 = 视口 - 2 × SIDE_GAP） */
export const SIDE_GAP = 16;
/** 默认位置离视口底边 */
export const BOTTOM_GAP = 24;
export const MIN_WIDTH = 240;
export const MIN_HEIGHT = 180;
/** 平板（触屏、短边 ≥ 600）上按可用空间等比放大，最多 1.5 倍（旧版 tabletWindowScale） */
export const TABLET_MIN_SIDE = 600;
export const TABLET_MAX_SCALE = 1.5;

const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), Math.max(min, max));

export function tabletScale(viewport: Rect, coarse: boolean, mode: FloatingMode): number {
    if (!coarse || Math.min(viewport.width, viewport.height) < TABLET_MIN_SIDE) return 1;
    const base = WINDOW_SIZE[mode];
    const room = Math.min((viewport.width - SIDE_GAP * 2) / base.width, (viewport.height - SIDE_GAP - BOTTOM_GAP) / base.height);
    return Math.min(TABLET_MAX_SCALE, Math.max(1, room));
}

/** 把窗口夹回视口：尺寸夹在 [最小, 视口 - 2×SIDE_GAP]，位置离边至少 EDGE。超出屏幕的窗口由此拉回可见区 */
export function clampRect(rect: Rect, viewport: Rect): Rect {
    const maxW = Math.max(MIN_WIDTH, viewport.width - SIDE_GAP * 2);
    const maxH = Math.max(MIN_HEIGHT, viewport.height - SIDE_GAP * 2);
    const width = Math.round(clamp(rect.width, Math.min(MIN_WIDTH, maxW), maxW));
    const height = Math.round(clamp(rect.height, Math.min(MIN_HEIGHT, maxH), maxH));
    return {
        width,
        height,
        left: Math.round(clamp(rect.left, viewport.left + EDGE, viewport.left + viewport.width - width - EDGE)),
        top: Math.round(clamp(rect.top, viewport.top + EDGE, viewport.top + viewport.height - height - EDGE)),
    };
}

/** 没记过位置时：设计尺寸（平板放大），水平居中，离底 BOTTOM_GAP */
export function defaultRect(mode: FloatingMode, viewport: Rect, coarse = false): Rect {
    const base = WINDOW_SIZE[mode];
    const scale = tabletScale(viewport, coarse, mode);
    const width = Math.min(Math.round(base.width * scale), viewport.width - SIDE_GAP * 2);
    const height = Math.min(Math.round(base.height * scale), viewport.height - SIDE_GAP - BOTTOM_GAP);
    return clampRect({
        width,
        height,
        left: viewport.left + (viewport.width - width) / 2,
        top: viewport.top + viewport.height - BOTTOM_GAP - height,
    }, viewport);
}

/** 拖动：从按下时的窗口平移 (dx, dy)，再夹回视口 */
export function moveRect(start: Rect, dx: number, dy: number, viewport: Rect): Rect {
    return clampRect({ ...start, left: start.left + dx, top: start.top + dy }, viewport);
}

export type Corner = 'nw' | 'ne' | 'sw' | 'se';
export const CORNERS: readonly Corner[] = Object.freeze(['nw', 'ne', 'sw', 'se']);

/** 拖某个角改大小：对角固定，宽高不小于最小值、不越过视口边（EDGE） */
export function resizeRect(start: Rect, corner: Corner, dx: number, dy: number, viewport: Rect): Rect {
    const right = start.left + start.width;
    const bottom = start.top + start.height;
    let { left, top, width, height } = start;
    if (corner.includes('w')) {
        left = clamp(start.left + dx, viewport.left + EDGE, right - MIN_WIDTH);
        width = right - left;
    } else {
        width = clamp(start.width + dx, MIN_WIDTH, viewport.left + viewport.width - EDGE - start.left);
    }
    if (corner.includes('n')) {
        top = clamp(start.top + dy, viewport.top + EDGE, bottom - MIN_HEIGHT);
        height = bottom - top;
    } else {
        height = clamp(start.height + dy, MIN_HEIGHT, viewport.top + viewport.height - EDGE - start.top);
    }
    return { left: Math.round(left), top: Math.round(top), width: Math.round(width), height: Math.round(height) };
}

/** 按下后移动多少像素才算拖动（之前的点击照常；旧版 reader-runtime.js:268） */
export const DRAG_THRESHOLD = 6;

// ===== 本机记忆：位置与大小按窗口种类存（旧版只存大小，见 docs） =====
export const WINDOW_KEY = 'stgal.window:';

export function parseRect(raw: unknown): Rect | null {
    const r = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : null;
    if (!r) return null;
    const nums = [r.left, r.top, r.width, r.height].map(Number);
    if (!nums.every(Number.isFinite) || nums[2]! <= 0 || nums[3]! <= 0) return null;
    const [left, top, width, height] = nums as [number, number, number, number];
    return { left, top, width, height };
}

export function loadWindowRect(mode: FloatingMode, storage: Pick<Storage, 'getItem'> | undefined = globalThis.localStorage): Rect | null {
    try {
        const text = storage?.getItem(WINDOW_KEY + mode);
        return text ? parseRect(JSON.parse(text)) : null;
    } catch {
        return null;
    }
}

export function saveWindowRect(mode: FloatingMode, rect: Rect, storage: Pick<Storage, 'setItem'> | undefined = globalThis.localStorage): void {
    try { storage?.setItem(WINDOW_KEY + mode, JSON.stringify(rect)); } catch { /* 存储不可用：本次会话有效 */ }
}

/** 打开浮窗时的位置：记过就用记下的（夹回当前视口），否则默认位置 */
export function initialRect(mode: FloatingMode, viewport: Rect, saved: Rect | null, coarse = false): Rect {
    return saved ? clampRect(saved, viewport) : defaultRect(mode, viewport, coarse);
}
