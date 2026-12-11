// 数值钩子：可选模块 8「数值、货币与背包」开启时提供当前数值条、余额与背包，状态栏与选项的「使用物品」据此显示；模块关闭时为 null。
import { shallowRef } from 'vue';

export interface StatsHudView {
    bars: ReadonlyArray<{ name: string; value: number; max: number }>;
    money: number;
    currency: string;
    /** 模块 9 开启时的积分 */
    points: { name: string; value: number } | null;
    /** 背包（持有 > 0）；获得来自模块 4，模块 4 没开时为空 */
    inventory: ReadonlyArray<{ name: string; held: number; note: string }>;
}

export const statsView = shallowRef<StatsHudView | null>(null);

/** 模块 8 开启时提供：设置面板切换模块 9「随身系统」后让它重新结算 */
export const statsControl = shallowRef<{ refresh(): void } | null>(null);
