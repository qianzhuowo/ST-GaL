// 一次建局或执行动作的运行上下文：工作副本、事件收集、种子随机取值、胜负判定。
import { nextRandom, randomInt } from './random';
import type { BattleEvent, BattleResult, BattleState, UnitBase } from './types';

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type EventInput = DistributiveOmit<BattleEvent, 'turn'>;

export interface Ctx {
    state: BattleState;
    events: BattleEvent[];
}

export const newCtx = (state: BattleState): Ctx => ({ state, events: [] });

export function emit(ctx: Ctx, event: EventInput): void {
    ctx.events.push({ turn: ctx.state.turn, ...event } as BattleEvent);
}

/** 随机状态存在 state.rng 上，每次取值推进。 */
export function rollInt(state: BattleState, bound: number): number {
    const step = randomInt(state.rng, bound);
    state.rng = step.state;
    return step.value;
}

export function rollFloat(state: BattleState): number {
    const step = nextRandom(state.rng);
    state.rng = step.state;
    return step.value;
}

/** Fisher-Yates 原地洗牌。 */
export function shuffle<T>(state: BattleState, list: T[]): T[] {
    for (let i = list.length - 1; i > 0; i -= 1) {
        const j = rollInt(state, i + 1);
        const a = list[i] as T;
        list[i] = list[j] as T;
        list[j] = a;
    }
    return list;
}

export function endBattle(ctx: Ctx, result: BattleResult): void {
    if (ctx.state.result) return;
    ctx.state.result = result;
    ctx.state.phase = 'ended';
    emit(ctx, { type: 'battle-end', result });
}

/** 主角倒下判负，难关倒下判胜。 */
export function checkOutcome(ctx: Ctx): void {
    const { state } = ctx;
    if (state.result) return;
    if (!state.units.hero.alive) endBattle(ctx, 'defeat');
    else if (!state.units.foe.alive) endBattle(ctx, 'victory');
}

export const unitOf = (state: BattleState, id: string): UnitBase | null =>
    id === 'hero' ? state.units.hero : id === 'foe' ? state.units.foe : null;

export const opponentOf = (state: BattleState, unit: UnitBase): UnitBase =>
    unit.id === 'hero' ? state.units.foe : state.units.hero;
