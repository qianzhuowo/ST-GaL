// 可选模块「物品」的纯函数：物品记录（由各楼层当前回复里的 [igs-item] 推出，切换/删除楼层自动回退）、
// 注入说明、物品图提示词清洗、按聊天的存储规范化。
import type { ItemEvent } from '@/stage/events';

export const ITEMS_PROMPT_KEY = 'ST-GaL-items';

export interface ItemRecord {
    name: string;
    /** 累计获得数量 */
    total: number;
    /** 最近一次的说明 */
    note: string;
    /** 第一次、最近一次获得的楼层（从 0 数） */
    firstFloor: number;
    lastFloor: number;
}

/** chat_metadata.extensions.stgal.modules.items */
export interface ItemStore {
    /** 物品名 → 生成图 id（物品图按名缓存，同一物品不重复画） */
    images: Record<string, string>;
}

export function normalizeItemStore(raw: unknown): ItemStore {
    const images: Record<string, string> = {};
    const src = (raw as { images?: unknown } | null)?.images;
    if (src && typeof src === 'object') {
        for (const [name, id] of Object.entries(src as Record<string, unknown>)) {
            if (name && typeof id === 'string' && id) images[name] = id;
        }
    }
    return { images };
}

/** 汇总物品记录，按第一次获得的楼层排序 */
export function collectItems(floors: ReadonlyArray<{ floor: number; items: readonly ItemEvent[] }>): ItemRecord[] {
    const map = new Map<string, ItemRecord>();
    for (const { floor, items } of floors) {
        for (const item of items) {
            const rec = map.get(item.name);
            if (rec) {
                rec.total += item.count;
                rec.lastFloor = floor;
                if (item.note) rec.note = item.note;
            } else {
                map.set(item.name, { name: item.name, total: item.count, note: item.note, firstFloor: floor, lastFloor: floor });
            }
        }
    }
    return [...map.values()].sort((a, b) => a.firstFloor - b.firstFloor);
}

/** 注入给模型的标签说明 + 已获得物品（最多列 30 个，避免挤占上下文） */
export function buildItemsPrompt(items: readonly ItemRecord[]): string {
    const lines = ['【物品】角色获得物品时，在正文中写 [igs-item:名称|数量|说明]，例如 [igs-item:旧钥匙|1|能打开阁楼的门]。只写这一次获得的物品，不要重复写已有的。'];
    if (items.length) {
        lines.push('已获得：' + items.slice(-30).map((i) => (i.total > 1 ? `${i.name}×${i.total}` : i.name)).join('、'));
    }
    return lines.join('\n');
}

export const ITEM_IMAGE_SYSTEM = 'You write Danbooru-style tags for an item icon. Output one line of comma-separated English tags only.';

export function buildItemImageRequest(name: string, note: string): string {
    return [
        `Item: ${name}`,
        note ? `Description: ${note}` : '',
        'Write 8-20 tags describing only this object as a game item icon: no characters, no people, centered, simple background.',
    ].filter(Boolean).join('\n');
}

/** 物品图固定加的标签：单个物体、无人物、白底居中 */
export const ITEM_BASE_TAGS = 'no humans, still life, object focus, centered, simple background, white background';
