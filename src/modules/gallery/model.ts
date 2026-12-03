// CG 图库的纯函数：分组、过期判定、导出文件名。不碰宿主与 IndexedDB，便于单测。
import type { ChatState, CgEntry } from '@/state/chat-state';

/** 过期天数：超过这个时间、且不在楼层里也没被引用的图才会被自动清理 */
export const CG_EXPIRE_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;

export interface CgItem {
    key: string;
    floor: number;
    swipeId: number;
    slot: string;
    entry: CgEntry;
}

export interface CgGroup {
    floor: number;
    items: CgItem[];
}

/** 按楼层分组（楼层升序；同楼层按回复版本、插图位排序） */
export function groupByFloor(state: ChatState): CgGroup[] {
    const items: CgItem[] = [];
    for (const [key, slots] of Object.entries(state.cg)) {
        const [floor, swipeId] = key.split(':').map(Number) as [number, number];
        for (const [slot, entry] of Object.entries(slots)) items.push({ key, floor, swipeId, slot, entry });
    }
    items.sort((a, b) => a.floor - b.floor || a.swipeId - b.swipeId || a.slot.localeCompare(b.slot, undefined, { numeric: true }));
    const groups: CgGroup[] = [];
    for (const item of items) {
        const last = groups[groups.length - 1];
        if (last?.floor === item.floor) last.items.push(item);
        else groups.push({ floor: item.floor, items: [item] });
    }
    return groups;
}

/**
 * 自动清理的对象：
 * - stale：楼层已不存在（floor >= floorCount）且最新版本超过过期时间的插图位；
 * - orphans：本聊天的生成图里，没有被任何插图位（当前版或历史）引用、且超过过期时间的记录。
 * 现存楼层上的插图位（含历史版本）永不自动清理。
 */
export function planCleanup(
    state: ChatState,
    floorCount: number,
    records: ReadonlyArray<{ id: string; createdAt: number }>,
    referenced: ReadonlySet<string>,
    now: number,
    days = CG_EXPIRE_DAYS,
): { stale: Array<{ key: string; slot: string }>; orphans: string[] } {
    const cutoff = now - days * DAY;
    const stale: Array<{ key: string; slot: string }> = [];
    for (const group of groupByFloor(state)) {
        if (group.floor < floorCount) continue;
        for (const item of group.items) if (item.entry.createdAt < cutoff) stale.push({ key: item.key, slot: item.slot });
    }
    const orphans = records.filter((r) => !referenced.has(r.id) && r.createdAt < cutoff).map((r) => r.id);
    return { stale, orphans };
}

/** 导出 ZIP 里的文件名：第N楼-回复M-插图位K(-vX).png，楼层从 1 开始数 */
export function exportName(item: Pick<CgItem, 'floor' | 'swipeId' | 'slot'>, version = 0): string {
    const base = `第${item.floor + 1}楼-回复${item.swipeId + 1}-插图${item.slot}`;
    return `${base.replace(/[\\/:*?"<>|]/g, '_')}${version ? `-v${version}` : ''}.png`;
}
