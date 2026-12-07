// 目录的纯数据部分：楼层分组、最远未读、楼号跳转、虚拟列表窗口。不碰 DOM、不碰宿主，便于单测。
// 移植自 qzGaLSystem（原作者授权）：turn-index-panel.js 的 GROUPS / buildRows / groupName / dayLabel / nextUnreadId /
// 楼号跳转（data-ti-goto）/ paintRows（固定行高虚拟滚动）。差异：按日期用楼层的 send_date（旧版用首次读到的日期），
// 地点取自演出脚本的场景事件（旧版存在阅读进度里），行高按行种类各自固定（章节行矮、楼层行两行字）。
import type { FloorReadState } from '@/reading/progress';
import type { Step } from '@/stage/script';

/** 一页在目录里的一行字：说话人 + 正文（插图 / 物品 / 挑战 / 麻将给一个短标签）。楼层列表的摘要与「回想」共用 */
export function stepLine(step: Step): { label: string; text: string } {
    const e = step.event;
    switch (e.kind) {
        case 'say':
        case 'thought':
            return { label: e.character, text: e.text };
        case 'narration':
            return { label: '', text: e.text };
        case 'image':
            return { label: '', text: '［插图］' };
        case 'item':
            return { label: '', text: `［获得：${e.name}］` };
        case 'challenge':
            return { label: '', text: `［挑战：${e.event}］` };
        case 'mahjong':
            return { label: '', text: '［麻将］' };
        default:
            return { label: '', text: '' };
    }
}

export const INDEX_GROUPS = Object.freeze([
    ['place', '按地点'],
    ['ten', '每 10 楼'],
    ['day', '按日期'],
    ['none', '不分组'],
] as const);
export type IndexGroup = (typeof INDEX_GROUPS)[number][0];

export const INDEX_GROUP_KEY = 'stgal.index.group';

export function normalizeIndexGroup(value: unknown): IndexGroup {
    return INDEX_GROUPS.some(([key]) => key === value) ? (value as IndexGroup) : 'place';
}

/** 分组方式只存这台浏览器 */
export function loadIndexGroup(storage: Pick<Storage, 'getItem'> | undefined = globalThis.localStorage): IndexGroup {
    try {
        return normalizeIndexGroup(storage?.getItem(INDEX_GROUP_KEY));
    } catch {
        return 'place';
    }
}

export function saveIndexGroup(group: IndexGroup, storage: Pick<Storage, 'setItem'> | undefined = globalThis.localStorage): void {
    try {
        storage?.setItem(INDEX_GROUP_KEY, group);
    } catch {
        // 写不进去只影响下次打开
    }
}

/** 目录里的一楼（有可见内容的楼才进目录） */
export interface IndexFloor {
    floor: number;
    isUser: boolean;
    /** 楼开头时所在的地点（本楼第一页之前的场景事件算本楼的）；没有为空 */
    place: string;
    /** 楼层发送日期，本地 YYYY-MM-DD；没有为空 */
    day: string;
}

export type IndexRow =
    | { kind: 'chapter'; key: string; name: string; count: number }
    | { kind: 'floor'; floor: number };

/** 每行高度（px）：章节行 / 楼层行（两行字） */
export const ROW_HEIGHTS = Object.freeze({ chapter: 34, floor: 56 });

const pad = (n: number) => String(n).padStart(2, '0');
export function localDay(time: number): string {
    const d = new Date(time);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * 楼层的 send_date → 本地日期。ST 新楼是 ISO 串，老聊天可能是数字时间戳或「June 1, 2025 2:04pm」这类本地化串；
 * 都认不出时为空（分组时归入上一组）。
 */
export function sendDay(value: unknown): string {
    if (value == null || value === '') return '';
    if (typeof value === 'number' || /^\d+$/.test(String(value))) {
        const n = Number(value);
        return Number.isFinite(n) && n > 0 ? localDay(n) : '';
    }
    const text = String(value).trim();
    let t = Date.parse(text);
    if (Number.isNaN(t)) {
        // 「June 1, 2025 2:04pm」「2025-6-1 @14h 04m」：只取日期部分
        const m = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(text) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(text);
        t = m ? Date.parse(m[1]!.replace(/-/g, '/')) : NaN;
    }
    return Number.isNaN(t) ? '' : localDay(t);
}

export function dayLabel(day: string, today: string): string {
    if (!day) return '更早';
    if (day === today) return '今天';
    const [y, m, d] = day.split('-').map(Number) as [number, number, number];
    const [ty, tm, td] = today.split('-').map(Number) as [number, number, number];
    const yesterday = new Date(ty, tm - 1, td - 1);
    if (yesterday.getFullYear() === y && yesterday.getMonth() + 1 === m && yesterday.getDate() === d) return '昨天';
    return y === ty ? `${m} 月 ${d} 日` : `${y} 年 ${m} 月 ${d} 日`;
}

/** 一楼所在组的名字；空串 = 沿用上一组（没有地点 / 日期的楼归入上一组） */
function groupOf(f: IndexFloor, group: IndexGroup, today: string): string {
    if (group === 'ten') {
        const from = Math.floor(f.floor / 10) * 10;
        return `第 ${from}–${from + 9} 楼`;
    }
    if (group === 'day') return f.day ? dayLabel(f.day, today) : '';
    if (group === 'place') return f.place;
    return '';
}

/**
 * 分组后的行。相邻同名的楼归一组；组名为空的楼并进上一组，开头就没有组名的楼归「开头」组。
 * 收起的组只留章节行。key 用「分组方式:组首楼号」，换分组方式后收起状态不串。
 */
export function buildIndexRows(floors: readonly IndexFloor[], group: IndexGroup, collapsed: ReadonlySet<string> = new Set(), today = localDay(Date.now())): IndexRow[] {
    if (group === 'none') return floors.map((f) => ({ kind: 'floor', floor: f.floor }));
    const rows: IndexRow[] = [];
    let chapter = null as Extract<IndexRow, { kind: 'chapter' }> | null;
    for (const f of floors) {
        const name: string = groupOf(f, group, today) || (chapter ? '' : group === 'day' ? '更早' : '开头');
        if (name && name !== chapter?.name) {
            chapter = { kind: 'chapter', key: `${group}:${f.floor}`, name, count: 0 };
            rows.push(chapter);
        }
        chapter!.count++;
        if (!collapsed.has(chapter!.key)) rows.push({ kind: 'floor', floor: f.floor });
    }
    return rows;
}

/** 每行的顶部偏移与总高（虚拟列表用） */
export function rowOffsets(rows: readonly IndexRow[], heights = ROW_HEIGHTS): { offsets: number[]; total: number } {
    const offsets = new Array<number>(rows.length);
    let y = 0;
    for (let i = 0; i < rows.length; i++) {
        offsets[i] = y;
        y += heights[rows[i]!.kind];
    }
    return { offsets, total: y };
}

/** 可视窗口 [from, to)：二分找第一行，向两边各多渲染 overscan 行 */
export function visibleWindow(offsets: readonly number[], total: number, scrollTop: number, viewport: number, overscan = 8): { from: number; to: number } {
    const n = offsets.length;
    if (!n) return { from: 0, to: 0 };
    const top = Math.max(0, Math.min(scrollTop, total));
    const bottom = top + Math.max(0, viewport);
    let lo = 0;
    let hi = n - 1;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (offsets[mid]! <= top) lo = mid;
        else hi = mid - 1;
    }
    let end = lo;
    while (end < n && offsets[end]! < bottom) end++;
    return { from: Math.max(0, lo - overscan), to: Math.min(n, Math.max(end, lo + 1) + overscan) };
}

/** 某楼所在行的下标（楼在收起的组里时返回组的章节行） */
export function rowIndexOf(rows: readonly IndexRow[], floor: number): number {
    let chapter = -1;
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i]!;
        if (row.kind === 'chapter') chapter = i;
        else if (row.floor === floor) return i;
        else if (row.floor > floor) break;
    }
    return chapter;
}

/** 楼所在组的 key（展开收起的组用） */
export function chapterKeyOf(floors: readonly IndexFloor[], group: IndexGroup, floor: number, today = localDay(Date.now())): string {
    const rows = buildIndexRows(floors, group, new Set(), today);
    let key = '';
    for (const row of rows) {
        if (row.kind === 'chapter') key = row.key;
        else if (row.floor === floor) return key;
    }
    return '';
}

/** 最远未读：从最远读到的楼（含）起，第一个没读完的楼；没有进度时从头找。用户楼不算（同「轮」） */
export function farthestUnread(floors: readonly IndexFloor[], far: number | null, state: (floor: number) => FloorReadState): number | null {
    const from = far ?? -1;
    return floors.find((f) => !f.isUser && f.floor >= from && state(f.floor) !== 'read')?.floor ?? null;
}

export type GotoResult =
    | { ok: true; floor: number; exact: boolean }
    | { ok: false };

/** 楼号跳转：楼在目录里 → 它；不在（用户楼不在时也在、系统楼、空楼）→ 后面最近的楼；再没有 → 失败 */
export function gotoFloor(floors: readonly IndexFloor[], id: number): GotoResult {
    if (!Number.isInteger(id) || id < 0) return { ok: false };
    const hit = floors.find((f) => f.floor >= id);
    return hit ? { ok: true, floor: hit.floor, exact: hit.floor === id } : { ok: false };
}
