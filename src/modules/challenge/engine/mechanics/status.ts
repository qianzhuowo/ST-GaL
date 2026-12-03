// 状态的施加与衰减：层数叠加；规则 v7 起，单位在自己回合内被施加的会衰减减益，本回合结束不减层。
import { emit, type Ctx } from '../ctx';
import type { StatusId, UnitBase } from '../types';
import { STATUS_IDS, STATUS_MECHANICS } from './index';
import { setStacks } from './types';

export function addStatus(ctx: Ctx, unit: UnitBase, status: StatusId, stacks: number): void {
    if (!unit.alive || stacks <= 0) return;
    setStacks(unit, status, (unit.statuses[status] ?? 0) + stacks);
    const def = STATUS_MECHANICS[status];
    if (ctx.state.activeUnitId === unit.id && def.debuff && def.decaysAtTurnEnd) {
        const fresh = unit.freshDebuffs ?? (unit.freshDebuffs = []);
        if (!fresh.includes(status)) fresh.push(status);
    }
    emit(ctx, { type: 'status', target: unit.id, status, stacks });
}

/** 回合结束：会衰减的状态各减 1 层（本回合新施加的除外），然后清掉新减益记录。 */
export function decayStatuses(unit: UnitBase): void {
    const fresh = unit.freshDebuffs ?? [];
    for (const status of STATUS_IDS) {
        const stacks = unit.statuses[status] ?? 0;
        if (STATUS_MECHANICS[status].decaysAtTurnEnd && stacks > 0 && !fresh.includes(status)) setStacks(unit, status, stacks - 1);
    }
    delete unit.freshDebuffs;
}

/** 回合开始：依次结算各状态的回合开始效果，返回总共要失去的意志。 */
export function turnStartLoss(unit: UnitBase): Array<{ status: StatusId; amount: number }> {
    const losses: Array<{ status: StatusId; amount: number }> = [];
    for (const status of STATUS_IDS) {
        const amount = STATUS_MECHANICS[status].turnStart?.(unit) ?? 0;
        if (amount > 0) losses.push({ status, amount });
    }
    return losses;
}
