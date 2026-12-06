// 阅读位置：全局步游标 ⇄「楼号 + 楼内第 n 个可见步（页）」。
// 移植自 qzGaLSystem（原作者授权）：reading-progress.js 的 textHead / textHash / resolvePositionPage / resolvePositionFloor。
// 位置带页首指纹 head（去标签去空白的前 24 字）与楼文本哈希 hash：楼被编辑、重新生成后分页变了，
// 先按 head 找回同一页，找不到按原页码（夹在范围内）；楼文本变了且 head 也找不到时退回本楼第 1 页；楼没了退到它前面最近的楼。
import { isVisibleStep, type Step } from '@/stage/script';

export const HEAD_LENGTH = 24;

export interface ReadingPosition {
    /** 楼号（聊天数组下标） */
    floor: number;
    /** 楼内第几个可见步，从 0 起 */
    page: number;
    /** 该页文字的前 24 字指纹 */
    head: string;
    /** 楼文本哈希；流式生成中的楼、tt 没取到正文的楼为空串 */
    hash: string;
    /** 记录时间（ms） */
    at: number;
}

export function textHead(value: unknown): string {
    return String(value ?? '').replace(/<[^>]*>/g, '').replace(/\s+/g, '').slice(0, HEAD_LENGTH);
}

/** FNV-1a 32 位，转 36 进制 */
export function textHash(value: unknown): string {
    const text = String(value ?? '');
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
}

/** 一页的文字（算 head 用）：台词 / 独白 / 旁白取正文，其余取能区分它的字段 */
export function stepText(step: Step): string {
    const e = step.event;
    switch (e.kind) {
        case 'say':
        case 'thought':
            return `${e.character}${e.text}`;
        case 'narration':
            return e.text;
        case 'image':
            return `[img:${e.ref}]`;
        case 'item':
            return `[item:${e.name}]`;
        case 'challenge':
            return `[challenge:${e.event}]`;
        case 'mahjong':
            return `[mahjong:${e.opponents.join('|')}]`;
        default:
            return '';
    }
}

/** 楼号 → 该楼可见步的全局下标（按顺序）；没有可见步的楼不出现 */
export function floorPages(steps: readonly Step[]): Map<number, number[]> {
    const map = new Map<number, number[]>();
    for (const step of steps) {
        if (!isVisibleStep(step)) continue;
        const list = map.get(step.floor);
        if (list) list.push(step.index);
        else map.set(step.floor, [step.index]);
    }
    return map;
}

export interface PositionInfo {
    floor: number;
    page: number;
    /** 本楼可见步总数 */
    total: number;
    head: string;
    hash: string;
}

/**
 * 全局下标 → 位置。floorTextOf 返回楼的原始正文（tt 没取到时返回 undefined，hash 记空）；
 * streaming 是正在流式生成的楼号：那一楼 hash 记空（内容还会变，不能拿来判断「楼被改过」）。
 */
export function positionAt(
    steps: readonly Step[],
    index: number,
    floorTextOf: (floor: number) => string | undefined,
    streaming = -1,
    pagesByFloor: Map<number, number[]> = floorPages(steps),
): PositionInfo | null {
    const step = steps[index];
    if (!step || !isVisibleStep(step)) return null;
    const pages = pagesByFloor.get(step.floor) ?? [];
    const page = pages.indexOf(index);
    if (page < 0) return null;
    const text = step.floor === streaming ? undefined : floorTextOf(step.floor);
    return {
        floor: step.floor,
        page,
        total: pages.length,
        head: textHead(stepText(step)),
        hash: text === undefined ? '' : textHash(text),
    };
}

/** 可见步→所在楼的第一 / 最后一个可见步；楼与楼之间按楼号顺序（没有可见步的楼跳过） */
export function floorEdge(map: Map<number, number[]>, floor: number, edge: 'first' | 'last'): number {
    const pages = map.get(floor);
    if (!pages?.length) return -1;
    return edge === 'first' ? pages[0]! : pages[pages.length - 1]!;
}

/** 相邻的有可见步的楼；delta = -1 上一楼、+1 下一楼，skip 为真的楼跳过；没有时 -1 */
export function adjacentFloor(map: Map<number, number[]>, floor: number, delta: -1 | 1, skip: (floor: number) => boolean = () => false): number {
    const floors = [...map.keys()].filter((f) => (delta > 0 ? f > floor : f < floor) && !skip(f));
    if (!floors.length) return -1;
    return delta > 0 ? Math.min(...floors) : Math.max(...floors);
}

export type ResolveReason = 'exact' | 'head' | 'clamped' | 'repaged' | 'changed' | 'missing' | 'none';

export interface ResolvedPosition {
    /** 全局下标；脚本里没有可见步时为 -1 */
    index: number;
    floor: number;
    page: number;
    reason: ResolveReason;
}

/** 在当前脚本里找回位置。floorTextOf 返回楼的原始正文；不知道（tt 没取到）时返回 undefined，只按 head 找 */
export function resolvePosition(
    steps: readonly Step[],
    pos: Pick<ReadingPosition, 'floor' | 'page' | 'head' | 'hash'> | null,
    floorTextOf: (floor: number) => string | undefined,
    map: Map<number, number[]> = floorPages(steps),
): ResolvedPosition {
    const floors = [...map.keys()];
    if (!pos || floors.length === 0) return { index: -1, floor: -1, page: 0, reason: 'none' };
    let floor = pos.floor;
    if (!map.has(floor)) {
        // 楼没了（被删、变成没有可见内容）：退到它前面最近的楼的第 1 页，再没有就第一楼
        const before = floors.filter((f) => f < pos.floor);
        floor = before.length ? before[before.length - 1]! : floors[0]!;
        return { index: map.get(floor)![0]!, floor, page: 0, reason: 'missing' };
    }
    const pages = map.get(floor)!;
    const heads = pages.map((i) => textHead(stepText(steps[i]!)));
    const max = pages.length - 1;
    const pick = (page: number, reason: ResolveReason): ResolvedPosition => ({ index: pages[page]!, floor, page, reason });
    const byHead = pos.head ? heads.indexOf(pos.head) : -1;
    const text = floorTextOf(floor);
    if (text !== undefined && pos.hash && textHash(text) !== pos.hash) {
        return byHead >= 0 ? pick(byHead, 'head') : pick(0, 'changed');
    }
    const clamped = Math.min(Math.max(0, pos.page), max);
    if (pos.head) {
        if (heads[clamped] === pos.head) return pick(clamped, 'exact');
        if (byHead >= 0) return pick(byHead, 'head');
        return pick(clamped, pos.page > max ? 'clamped' : 'repaged');
    }
    return pick(clamped, pos.page > max ? 'clamped' : 'exact');
}
