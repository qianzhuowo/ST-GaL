// 格挡（日常说法「防守」）：获得的格挡叠加，先于意志承受攻击伤害，持有者回合开始清零（旧 engine.js gainBlock / startUnitTurn）。
import { emit, type Ctx } from '../ctx';
import type { UnitBase } from '../types';

/** 格挡数值（当前规则下没有防御力、脆弱等修正）。 */
export const computeBlock = (amount: number): number => Math.max(0, amount);

export function gainBlock(ctx: Ctx, target: UnitBase, amount: number): void {
    if (!target.alive) return;
    target.block += amount;
    emit(ctx, { type: 'block', target: target.id, amount });
}

export function clearBlock(unit: UnitBase): void {
    unit.block = 0;
}
