// 麻将钩子：可选模块 11 开启时提供麻将卡片的状态与「开局」入口；模块关闭时为 null。
import { shallowRef } from 'vue';
import type { MahjongEvent } from '@/stage/events';

export interface MahjongCardState {
    /** new 未开局 · playing 进行中 · pending 打完结果未发出 · settled 已有结果消息 · stale 存档失效只能重开 */
    phase: 'new' | 'playing' | 'pending' | 'settled' | 'stale';
    /** 顺位或进度文本 */
    note: string;
}

export interface MahjongProvider {
    status(floor: number): MahjongCardState;
    open(floor: number, event: MahjongEvent): void;
}

export const mahjongProvider = shallowRef<MahjongProvider | null>(null);
export const mahjongRevision = shallowRef(0);
