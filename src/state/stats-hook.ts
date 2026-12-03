// 数值钩子：可选模块 8「数值、货币与背包」开启时提供当前数值条与余额，状态栏据此显示；模块关闭时为 null。
import { shallowRef } from 'vue';

export interface StatsHudView {
    bars: ReadonlyArray<{ name: string; value: number; max: number }>;
    money: number;
    currency: string;
}

export const statsView = shallowRef<StatsHudView | null>(null);
