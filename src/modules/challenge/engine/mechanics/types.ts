// 状态机制的形状。每种状态是一份显式登记的定义（见 index.ts），不靠副作用导入。
import type { StatusId, UnitBase } from '../types';

export interface StatusMechanic {
    readonly id: StatusId;
    /** 日常说法（界面显示用）。 */
    readonly name: string;
    readonly description: string;
    readonly debuff: boolean;
    /** 持有者回合结束时减 1 层。 */
    readonly decaysAtTurnEnd: boolean;
    /** 持有者作为攻击方时修正单次伤害。 */
    readonly outgoing?: (value: number) => number;
    /** 持有者作为受击方时修正单次伤害。 */
    readonly incoming?: (value: number) => number;
    /** 持有者回合开始时结算，返回要失去的意志（不经格挡）。 */
    readonly turnStart?: (unit: UnitBase) => number;
}

/** 写入层数：大于 0 才保留，否则删除。 */
export function setStacks(unit: UnitBase, status: StatusId, stacks: number): void {
    if (stacks > 0) unit.statuses[status] = stacks;
    else delete unit.statuses[status];
}
