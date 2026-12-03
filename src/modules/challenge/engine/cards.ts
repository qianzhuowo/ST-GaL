// 日常挑战牌组：固定 20 张——基础进攻 3、基础防守 3、领域牌 10（通用领域五个牌位 3/3/2/1/1）、生活牌 4。
// 旧 challenge-cards.js buildChallengeDeck 走通用领域、无 seed 时用默认阶梯（SLOTS.ladder），数值由 card-templates.js 的
// solveCardTemplate 按费用与稀有度预算反解。这里不移植求解器，直接登记旧求解器对通用领域四个档位的实际输出。
import type { CardDef, Effect, Rarity } from './types';

const dmg = (amount: number, hits = 1): Effect => ({ op: 'damage', amount, hits, target: 'enemy' });
const blk = (amount: number): Effect => ({ op: 'block', amount, target: 'self' });
const draw = (amount: number): Effect => ({ op: 'draw', amount });
const energy = (amount: number): Effect => ({ op: 'energy', amount });
const weak = (stacks: number): Effect => ({ op: 'status', status: 'weak', stacks, target: 'enemy' });
const vuln = (stacks: number): Effect => ({ op: 'status', status: 'vulnerable', stacks, target: 'enemy' });
const poison = (stacks: number): Effect => ({ op: 'status', status: 'poison', stacks, target: 'enemy' });

const card = (id: string, name: string, type: CardDef['type'], cost: number, rarity: Rarity, template: string, effects: Effect[]): CardDef =>
    Object.freeze({ id, name, type, cost, rarity, template, effects: Object.freeze(effects) });

export const BASIC_STRIKE_ID = 'basic-strike';
export const BASIC_DEFEND_ID = 'basic-defend';

/** 基础牌（旧 rules.js BASIC_CARDS，名字换成日常说法）。 */
export const BASIC_CARDS: Readonly<Record<string, CardDef>> = Object.freeze({
    [BASIC_STRIKE_ID]: card(BASIC_STRIKE_ID, '进攻', 'attack', 1, 'basic', 'basic-strike', [dmg(6)]),
    [BASIC_DEFEND_ID]: card(BASIC_DEFEND_ID, '防守', 'skill', 1, 'basic', 'basic-defend', [blk(5)]),
});

export const CHALLENGE_RARITIES: readonly Rarity[] = Object.freeze(['common', 'uncommon', 'rare', 'epic']);

export type SlotKey = 'push' | 'hold' | 'combo' | 'tempo' | 'ace';
/** 五个领域牌位的张数（旧 SLOTS.copies）。 */
export const SLOT_COPIES: Readonly<Record<SlotKey, number>> = Object.freeze({ push: 3, hold: 3, combo: 2, tempo: 1, ace: 1 });
const SLOT_ORDER: readonly SlotKey[] = Object.freeze(['push', 'hold', 'combo', 'tempo', 'ace']);
/** 通用领域牌名（旧 DOMAIN_CARDS.通用）。 */
export const GENERAL_SLOT_NAMES: Readonly<Record<SlotKey, string>> = Object.freeze({ push: '全力应对', hold: '沉着应对', combo: '连番应对', tempo: '抓紧时机', ace: '孤注一掷' });

type SlotSpec = readonly [type: CardDef['type'], cost: number, rarity: Rarity, template: string, effects: Effect[]];

// 档位 0–3 对应技能值 0–29 / 30–59 / 60–79 / 80 以上；数值为旧求解器输出（未升级面）。
const SLOT_TABLE: readonly Readonly<Record<SlotKey, SlotSpec>>[] = Object.freeze([
    {
        push: ['attack', 1, 'common', 'strike', [dmg(11)]],
        hold: ['skill', 1, 'common', 'guard', [blk(9)]],
        combo: ['attack', 2, 'common', 'twin', [dmg(9, 2)]],
        tempo: ['skill', 1, 'common', 'prepare', [draw(2), blk(4)]],
        ace: ['attack', 2, 'common', 'bash', [dmg(12), blk(6)]],
    },
    {
        push: ['attack', 1, 'common', 'quick', [dmg(8), draw(1)]],
        hold: ['skill', 1, 'common', 'brace', [blk(6), draw(1)]],
        combo: ['attack', 2, 'common', 'cripple', [dmg(15), weak(3)]],
        tempo: ['skill', 1, 'common', 'brace', [blk(6), draw(1)]],
        ace: ['attack', 2, 'uncommon', 'rend', [dmg(17), vuln(3)]],
    },
    {
        push: ['attack', 1, 'common', 'bash', [dmg(6), blk(4)]],
        hold: ['skill', 1, 'common', 'brace', [blk(6), draw(1)]],
        combo: ['attack', 2, 'uncommon', 'venom', [dmg(15), poison(6)]],
        tempo: ['skill', 1, 'common', 'surge', [energy(1), blk(5)]],
        ace: ['attack', 2, 'uncommon', 'shatter', [dmg(13), vuln(3), weak(3)]],
    },
    {
        push: ['attack', 1, 'uncommon', 'bash', [dmg(7), blk(4)]],
        hold: ['skill', 1, 'uncommon', 'brace', [blk(7), draw(1)]],
        combo: ['attack', 2, 'uncommon', 'venom', [dmg(15), poison(6)]],
        tempo: ['skill', 1, 'uncommon', 'surge', [energy(1), blk(6)]],
        ace: ['attack', 2, 'rare', 'shatter', [dmg(15), vuln(3), weak(3)]],
    },
]);

/** 生活牌：与领域无关、人人都有（旧 LIFE_CARDS，各档相同）。 */
export const LIFE_CARDS: readonly CardDef[] = Object.freeze([
    card('ch-life-1', '深呼吸', 'skill', 1, 'common', 'guard', [blk(9)]),
    card('ch-life-2', '暂作休息', 'skill', 1, 'common', 'brace', [blk(6), draw(1)]),
    card('ch-life-3', '温习要点', 'skill', 1, 'common', 'prepare', [draw(2), blk(4)]),
    card('ch-life-4', '整理思路', 'attack', 1, 'common', 'quick', [dmg(8), draw(1)]),
]);

// 专精技能值 → 卡牌数值倍率：50 分 1.00×，0 分 0.70×，100 分 1.50×（旧 domainSkillMultiplier）。
export const DEFAULT_SKILL_VALUE = 50;
export const SKILL_MULTIPLIER_MIN = 0.7;
export const SKILL_MULTIPLIER_MAX = 1.5;

export function clampSkillValue(value: unknown): number {
    const raw = Number(value);
    return Number.isFinite(raw) ? Math.min(100, Math.max(0, Math.round(raw))) : DEFAULT_SKILL_VALUE;
}

export function skillMultiplier(skillValue: number): number {
    const v = clampSkillValue(skillValue);
    const mult = v >= DEFAULT_SKILL_VALUE ? 1 + (v - DEFAULT_SKILL_VALUE) * 0.01 : 1 - (DEFAULT_SKILL_VALUE - v) * 0.006;
    return Math.round(Math.min(SKILL_MULTIPLIER_MAX, Math.max(SKILL_MULTIPLIER_MIN, mult)) * 100) / 100;
}

/** 技能值 → 稀有度档位序号：0–29 / 30–59 / 60–79 / 80 以上（旧 challengeTierIndex）。 */
export function challengeTierIndex(skillValue: number): 0 | 1 | 2 | 3 {
    const value = Number(skillValue);
    if (!(value >= 30)) return 0;
    if (value < 60) return 1;
    return value < 80 ? 2 : 3;
}

/** 倍率作用在进攻与防守数值上，正数至少为 1（旧 scalePositive）。 */
export const scaleAmount = (value: number, multiplier: number): number => (value > 0 ? Math.max(1, Math.round(value * multiplier)) : value);

export interface ChallengeDeck {
    rarity: Rarity;
    /** 20 个牌定义 id，顺序即开局洗牌前的顺序。 */
    deck: string[];
    catalog: Record<string, CardDef>;
}

export function buildChallengeDeck(skillValue: number = DEFAULT_SKILL_VALUE): ChallengeDeck {
    const tier = challengeTierIndex(skillValue);
    const table = SLOT_TABLE[tier] ?? SLOT_TABLE[1];
    const catalog: Record<string, CardDef> = { ...BASIC_CARDS };
    const deck: string[] = [...Array<string>(3).fill(BASIC_STRIKE_ID), ...Array<string>(3).fill(BASIC_DEFEND_ID)];
    for (const slot of SLOT_ORDER) {
        const spec = table?.[slot];
        if (!spec) continue;
        const [type, cost, rarity, template, effects] = spec;
        const id = `ch-${slot}`;
        catalog[id] = card(id, GENERAL_SLOT_NAMES[slot], type, cost, rarity, template, effects);
        deck.push(...Array<string>(SLOT_COPIES[slot]).fill(id));
    }
    for (const life of LIFE_CARDS) {
        catalog[life.id] = life;
        deck.push(life.id);
    }
    return { rarity: CHALLENGE_RARITIES[tier] ?? 'common', deck, catalog };
}
