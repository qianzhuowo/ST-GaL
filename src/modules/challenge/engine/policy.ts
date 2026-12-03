// 电脑侧决策（旧 policy.js）：难关下一次出什么招、托管时主角出哪张牌。纯函数，不改 state；随机数由调用方给。
import { computeBlock } from './mechanics/block';
import { computeDamage } from './mechanics/damage';
import { CHALLENGE_RULES } from './rules';
import type { Action, BattleState, CardView, Effect, FoeSkill, PlannedIntent, StatusId } from './types';
import { canAfford, handView, skillOf } from './view';

// ---------- 难关出招 ----------

/** 最近连续用了 maxSkillRepeat 次的技能，下次尽量避开。 */
function repeatedSkill(history: readonly string[]): string | null {
    const last = history[history.length - 1];
    if (last === undefined) return null;
    let run = 0;
    for (let i = history.length - 1; i >= 0 && history[i] === last; i -= 1) run += 1;
    return run >= CHALLENGE_RULES.maxSkillRepeat ? last : null;
}

/** 加权抽取：roll 取 0~1，按 weight 落点。 */
function pickWeighted(pool: readonly FoeSkill[], roll: number): FoeSkill | null {
    if (!pool.length) return null;
    const total = pool.reduce((sum, item) => sum + (item.weight || 1), 0);
    let remaining = Math.min(0.999999, Math.max(0, Number(roll) || 0)) * total;
    for (const item of pool) {
        remaining -= item.weight || 1;
        if (remaining < 0) return item;
    }
    return pool[pool.length - 1] ?? null;
}

const needsTarget = (effects: readonly Effect[]): boolean =>
    effects.some((effect) => effect.op === 'damage' || (effect.op === 'status' && effect.target === 'enemy'));

/** 难关下一次的意图：避开冷却中的技能与连用达到上限的技能，再按权重随机。 */
export function chooseSkillIntent(state: BattleState, roll: number): PlannedIntent | null {
    const foe = state.units.foe;
    if (!foe.alive || !foe.skills.length) return null;
    const repeated = repeatedSkill(state.history);
    const ready = foe.skills.filter((skill) => !((state.cooldowns[skill.id] ?? 0) > 0));
    const varied = ready.filter((skill) => skill.id !== repeated);
    const pool = varied.length ? varied : ready.length ? ready : foe.skills;
    const chosen = pickWeighted(pool, roll);
    if (!chosen) return null;
    return { skillId: chosen.id, targetId: needsTarget(chosen.effects) && state.units.hero.alive ? 'hero' : null };
}

// ---------- 托管出牌 ----------

const STATUS_VALUE: Readonly<Record<StatusId, number>> = Object.freeze({ weak: 1.75, vulnerable: 1.75, poison: 1.2 });

/** 效果价值估算（旧 rules.js effectValue 的子集，单体目标系数为 1）。 */
export function effectsValue(effects: readonly Effect[]): number {
    let total = 0;
    for (const effect of effects) {
        switch (effect.op) {
            case 'damage': total += effect.amount * (4 / 3) * effect.hits; break;
            case 'block': total += effect.amount * 1.6; break;
            case 'draw': total += effect.amount * 4; break;
            case 'energy': total += effect.amount * 6; break;
            case 'status': total += effect.stacks * STATUS_VALUE[effect.status]; break;
        }
    }
    return Math.round(total * 100) / 100;
}

/** 主角一张牌对难关的预估总进攻。 */
export function estimateDamage(state: BattleState, effects: readonly Effect[]): number {
    const { hero, foe } = state.units;
    let total = 0;
    for (const effect of effects) if (effect.op === 'damage') total += effect.hits * computeDamage(hero, foe, effect.amount);
    return total;
}

export const estimateBlock = (effects: readonly Effect[]): number =>
    effects.reduce((total, effect) => (effect.op === 'block' ? total + computeBlock(effect.amount) : total), 0);

/** 难关按已定意图，预计这次能打出多少进攻。 */
export function incomingDamage(state: BattleState): number {
    const { hero, foe } = state.units;
    const skill = state.intent && foe.alive ? skillOf(state, state.intent.skillId) : null;
    if (!skill || state.intent?.targetId !== 'hero') return 0;
    let total = 0;
    for (const effect of skill.effects) if (effect.op === 'damage') total += effect.hits * computeDamage(foe, hero, effect.amount);
    return total;
}

function bestBy(items: readonly CardView[], score: (card: CardView) => number): CardView | null {
    let best: CardView | null = null;
    let top = 0;
    for (const item of items) {
        const value = score(item);
        if (value > top) {
            best = item;
            top = value;
        }
    }
    return best;
}

/**
 * 托管：返回下一步动作；战斗已结束返回 null。优先级（旧 chooseAllyPlay）：
 * 1. 来袭进攻超过当前防守时，出单位费用防守最高的牌；
 * 2. 能一张牌拿下难关时，出费用最低的那张；
 * 3. 单位费用进攻最高的牌；
 * 4. 按效果价值估算兜底；都没有就结束回合。
 */
export function autoAction(state: BattleState): Action | null {
    if (state.result || state.phase !== 'player') return null;
    const { hero, foe } = state.units;
    const playable = handView(state).filter((card) => canAfford(state, card));
    const play = (card: CardView): Action =>
        card.effects.some((effect) => effect.op === 'damage' || (effect.op === 'status' && effect.target === 'enemy'))
            ? { type: 'play', inst: card.inst, targetId: 'foe' }
            : { type: 'play', inst: card.inst };
    if (!foe.alive || !playable.length) return { type: 'end-turn' };
    const perCost = (card: CardView, value: number): number => value / Math.max(0.5, card.cost);

    if (incomingDamage(state) > hero.block) {
        const guard = bestBy(playable, (card) => perCost(card, estimateBlock(card.effects)));
        if (guard) return play(guard);
    }
    let kill: CardView | null = null;
    for (const card of playable) {
        const damage = estimateDamage(state, card.effects);
        if (damage > 0 && damage >= foe.hp + foe.block && (!kill || card.cost < kill.cost)) kill = card;
    }
    if (kill) return play(kill);
    const strike = bestBy(playable, (card) => perCost(card, estimateDamage(state, card.effects)));
    if (strike) return play(strike);
    const valued = bestBy(playable, (card) => perCost(card, effectsValue(card.effects)));
    return valued ? play(valued) : { type: 'end-turn' };
}
