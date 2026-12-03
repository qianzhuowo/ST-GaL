// 只读视图：手牌面貌、难关意图、单位读数。都不修改 state，给界面与托管共用。
import { scaleAmount } from './cards';
import { describeEffects, INTENT_LABELS } from './labels';
import { computeBlock } from './mechanics/block';
import { computeDamage } from './mechanics/damage';
import { STATUS_IDS, STATUS_MECHANICS } from './mechanics/index';
import type { BattleState, CardView, Effect, FoeSkill, IntentKind, StatusId, UnitBase, UnitId } from './types';

/** 牌实例的当前面貌：进攻、防守数值已乘技能值倍率。 */
export function cardView(state: BattleState, inst: string): CardView | null {
    const cardId = state.cards[inst];
    const def = cardId ? state.catalog[cardId] : undefined;
    if (!def) return null;
    const multiplier = state.units.hero.multiplier;
    const effects: Effect[] = def.effects.map((effect) =>
        effect.op === 'damage' || effect.op === 'block' ? { ...effect, amount: scaleAmount(effect.amount, multiplier) } : effect,
    );
    return { ...def, effects, inst, text: describeEffects(effects) };
}

export const handView = (state: BattleState): CardView[] =>
    state.piles.hand.map((inst) => cardView(state, inst)).filter((card): card is CardView => card !== null);

export const canAfford = (state: BattleState, card: CardView): boolean => card.cost <= state.units.hero.energy;

export interface StatusView {
    status: StatusId;
    name: string;
    stacks: number;
    description: string;
}

export const statusesOf = (unit: UnitBase): StatusView[] =>
    STATUS_IDS.filter((status) => (unit.statuses[status] ?? 0) > 0).map((status) => ({
        status,
        name: STATUS_MECHANICS[status].name,
        stacks: unit.statuses[status] ?? 0,
        description: STATUS_MECHANICS[status].description,
    }));

export interface UnitView {
    id: UnitId;
    name: string;
    hp: number;
    maxHp: number;
    block: number;
    alive: boolean;
    statuses: StatusView[];
}

export const unitView = (unit: UnitBase): UnitView => ({
    id: unit.id, name: unit.name, hp: unit.hp, maxHp: unit.maxHp, block: unit.block, alive: unit.alive, statuses: statusesOf(unit),
});

export interface IntentView {
    skillId: string;
    /** 难关招式名（如「追问细节」）。 */
    name: string;
    kind: IntentKind;
    /** 意图的日常说法（施压 / 拖延 / 刁难）。 */
    label: string;
    targetId: UnitId | null;
    /** 每段进攻按当前状态预估的数值（已含难关伤害倍率、慌乱、破绽）；不进攻为 0。 */
    damagePerHit: number;
    hits: number;
    /** 预估总进攻 = damagePerHit × hits。 */
    damage: number;
    block: number;
    statuses: Array<{ status: StatusId; name: string; stacks: number; target: 'enemy' | 'self' }>;
    text: string;
}

export function skillOf(state: BattleState, skillId: string): FoeSkill | null {
    return state.units.foe.skills.find((skill) => skill.id === skillId) ?? null;
}

/** 难关下一步要做什么；战斗结束或没有意图时为 null。 */
export function describeIntent(state: BattleState): IntentView | null {
    const foe = state.units.foe;
    const skill = state.intent && foe.alive ? skillOf(state, state.intent.skillId) : null;
    if (!state.intent || !skill) return null;
    const hero = state.units.hero;
    let damagePerHit = 0;
    let hits = 0;
    let block = 0;
    const statuses: IntentView['statuses'] = [];
    const parts: string[] = [];
    for (const effect of skill.effects) {
        if (effect.op === 'damage') {
            damagePerHit = computeDamage(foe, hero, effect.amount);
            hits += effect.hits;
            parts.push(effect.hits > 1 ? `进攻 ${damagePerHit}×${effect.hits}` : `进攻 ${damagePerHit}`);
        } else if (effect.op === 'block') {
            block += computeBlock(effect.amount);
            parts.push(`防守 ${block}`);
        } else if (effect.op === 'status') {
            const name = STATUS_MECHANICS[effect.status].name;
            statuses.push({ status: effect.status, name, stacks: effect.stacks, target: effect.target });
            parts.push(effect.target === 'self' ? `自己${name} ${effect.stacks} 层` : `让你${name} ${effect.stacks} 层`);
        }
    }
    return {
        skillId: skill.id,
        name: skill.name,
        kind: skill.intent,
        label: INTENT_LABELS[skill.intent],
        targetId: state.intent.targetId,
        damagePerHit,
        hits,
        damage: damagePerHit * hits,
        block,
        statuses,
        text: `${skill.name}：${parts.join('，')}`,
    };
}
