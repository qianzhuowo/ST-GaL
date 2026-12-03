// 物品钩子：可选模块「物品」开启时提供物品图（按物品名缓存）和「画物品图」的动作，阅读器的物品卡片据此显示。
// 模块关闭时 drawer 为 null、images 为空：卡片只显示文字。
import { shallowRef } from 'vue';

export interface ItemDrawer {
    /** 为该物品画一张图并缓存；同一物品已有图时直接返回 */
    draw(name: string, note: string): Promise<void>;
    /** 取物品图的 object URL；尚未读出时返回 null（读出后 images 会更新） */
    url(name: string): string | null;
}

/** 物品名 → 生成图 id */
export const itemImages = shallowRef<Readonly<Record<string, string>>>({});
export const itemDrawer = shallowRef<ItemDrawer | null>(null);
