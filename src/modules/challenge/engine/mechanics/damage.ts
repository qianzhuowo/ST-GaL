// 伤害：单次伤害先按攻击方伤害倍率取整，再依次过攻击方状态（虚弱）与受击方状态（易伤）的修正；
// 结算时先扣格挡，再扣意志（旧 battle-state.js computeDamage、engine.js dealDamage / strike）。
import { checkOutcome, emit, type Ctx } from '../ctx';
import type { DamageKind, UnitBase, UnitId } from '../types';
import { STATUS_IDS, STATUS_MECHANICS } from './index';

type Attacker = UnitBase & { damageScale?: number };

/** 预估或结算一次伤害的数值；attacker / target 可缺省。 */
export function computeDamage(attacker: Attacker | null, target: UnitBase | null, amount: number): number {
    let value = amount;
    if (attacker) {
        value = Math.round(value * (attacker.damageScale ?? 1));
        for (const status of STATUS_IDS) {
            const mod = STATUS_MECHANICS[status].outgoing;
            if (mod && (attacker.statuses[status] ?? 0) > 0) value = mod(value);
        }
    }
    if (target) {
        for (const status of STATUS_IDS) {
            const mod = STATUS_MECHANICS[status].incoming;
            if (mod && (target.statuses[status] ?? 0) > 0) value = mod(value);
        }
    }
    return Math.max(0, value);
}

function markDefeated(ctx: Ctx, unit: UnitBase): void {
    unit.hp = 0;
    unit.alive = false;
    unit.block = 0;
    if (unit.id === 'foe') ctx.state.intent = null;
    emit(ctx, { type: 'defeated', unitId: unit.id });
}

/** 结算一次伤害，返回实际失去的意志。blockable 为假时无视格挡（中毒）。 */
export function dealDamage(ctx: Ctx, target: UnitBase, amount: number, source: UnitId, kind: DamageKind, blockable: boolean): number {
    if (ctx.state.result || !target.alive || amount <= 0) return 0;
    const blocked = blockable ? Math.min(target.block, amount) : 0;
    target.block -= blocked;
    const hpLoss = Math.min(target.hp, amount - blocked);
    target.hp -= hpLoss;
    emit(ctx, { type: 'damage', kind, source, target: target.id, amount, blocked, hpLoss });
    if (target.hp <= 0) markDefeated(ctx, target);
    checkOutcome(ctx);
    return hpLoss;
}

/** 攻击：按段数逐段结算，目标倒下后剩余段数作废。 */
export function strike(ctx: Ctx, attacker: Attacker, target: UnitBase, amount: number, hits: number): void {
    for (let hit = 0; hit < Math.max(1, hits); hit += 1) {
        if (ctx.state.result || !attacker.alive || !target.alive) return;
        dealDamage(ctx, target, computeDamage(attacker, target, amount), attacker.id, 'attack', true);
    }
}
