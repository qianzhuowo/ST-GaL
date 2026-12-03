// 日常挑战引擎的数据类型。战局（BattleState）是纯 JSON，可以直接序列化；但进行中的局只需存 { seed, setup, actions }，靠回放恢复。

export type Difficulty = '轻松' | '普通' | '艰难';
export type FoeKey = 'interviewer' | 'judge' | 'counterpart' | 'deadline' | 'elder' | 'examiner';
export type StatusId = 'weak' | 'vulnerable' | 'poison';
export type Statuses = Partial<Record<StatusId, number>>;
export type Rarity = 'basic' | 'common' | 'uncommon' | 'rare' | 'epic';
export type CardType = 'attack' | 'skill';
export type UnitId = 'hero' | 'foe';
export type Side = 'ally' | 'enemy';
export type BattleResult = 'victory' | 'defeat' | 'escape';
export type ChallengeOutcome = '圆满' | '勉强' | '失败' | '放弃';
export type IntentKind = 'attack' | 'defend' | 'debuff';

export interface DamageEffect {
    readonly op: 'damage';
    readonly amount: number;
    readonly hits: number;
    readonly target: 'enemy';
}
export interface BlockEffect {
    readonly op: 'block';
    readonly amount: number;
    readonly target: 'self';
}
export interface StatusEffect {
    readonly op: 'status';
    readonly status: StatusId;
    readonly stacks: number;
    readonly target: 'enemy' | 'self';
}
export interface DrawEffect {
    readonly op: 'draw';
    readonly amount: number;
}
export interface EnergyEffect {
    readonly op: 'energy';
    readonly amount: number;
}
export type Effect = DamageEffect | BlockEffect | StatusEffect | DrawEffect | EnergyEffect;

export interface CardDef {
    readonly id: string;
    readonly name: string;
    readonly type: CardType;
    readonly cost: number;
    readonly rarity: Rarity;
    /** 旧模板键（strike、guard……），只用于溯源与说明。 */
    readonly template: string;
    readonly effects: readonly Effect[];
}

/** 手牌里一张牌的当前面貌：效果已按技能值倍率换算。 */
export interface CardView extends CardDef {
    readonly inst: string;
    readonly text: string;
}

export interface FoeSkill {
    readonly id: string;
    readonly name: string;
    /** 旧技能模板键（slash、heavy……）。 */
    readonly template: string;
    readonly intent: IntentKind;
    readonly effects: readonly Effect[];
    readonly weight: number;
    readonly cooldown: number;
}

export interface UnitBase {
    id: UnitId;
    name: string;
    side: Side;
    maxHp: number;
    hp: number;
    block: number;
    alive: boolean;
    statuses: Statuses;
    speed: number;
    /** 行动值：距下次出手的剩余量，越小越先出手。 */
    av: number;
    avSeq: number;
    /** 本单位自己回合内被施加、本回合结束不衰减的减益（规则 v7）。 */
    freshDebuffs?: StatusId[];
}

export interface HeroUnit extends UnitBase {
    id: 'hero';
    side: 'ally';
    energy: number;
    energyPerTurn: number;
    drawPerTurn: number;
    /** 技能值倍率（50 分为 1.00×），作用在牌的进攻与防守数值上。 */
    multiplier: number;
}

export interface FoeUnit extends UnitBase {
    id: 'foe';
    side: 'enemy';
    damageScale: number;
    skills: FoeSkill[];
}

export interface Piles {
    draw: string[];
    hand: string[];
    discard: string[];
    exhaust: string[];
}

export interface PlannedIntent {
    skillId: string;
    targetId: UnitId | null;
}

/** createChallenge 的开局参数。 */
export interface ChallengeSetupInput {
    /** 事件名，用于挑难关（如「期末考试」→ 考官）。 */
    event: string;
    /** 领域（话术、学习……），只用于挑难关；牌组固定为通用领域。 */
    domain: string;
    /** 难度词，按旧词表归一为 轻松 / 普通 / 艰难，未知词取「普通」。 */
    difficulty: string;
    /** 直接指定难关；不在登记表时忽略，按事件与领域挑。 */
    foe?: string;
    /** 专精技能值 0–100，缺省 50：决定牌组稀有度档位与数值倍率。 */
    skillValue?: number;
    /** 意志上限，缺省 60（旧 CHALLENGE_WILL.base）。 */
    will?: number;
    heroName?: string;
    foeName?: string;
}

/** 归一后的开局，存在战局里。 */
export interface ChallengeSetup {
    event: string;
    domain: string;
    difficulty: Difficulty;
    foe: FoeKey;
    skillValue: number;
    will: number;
    heroName: string;
    foeName: string;
}

export interface BattleState {
    version: 1;
    seed: number;
    rng: number;
    setup: ChallengeSetup;
    /** 玩家回合数，从 1 开始。 */
    turn: number;
    phase: 'player' | 'ended';
    result: BattleResult | null;
    canEscape: boolean;
    /** 当前正在行动的单位（规则 v7 新减益判定用）。 */
    activeUnitId: UnitId | null;
    units: { hero: HeroUnit; foe: FoeUnit };
    order: readonly UnitId[];
    /** 牌实例 → 牌定义 id。 */
    cards: Record<string, string>;
    catalog: Record<string, CardDef>;
    piles: Piles;
    intent: PlannedIntent | null;
    cooldowns: Record<string, number>;
    history: string[];
    avSeq: number;
}

export type Action =
    | { type: 'play'; inst: string; targetId?: 'foe' }
    | { type: 'end-turn' }
    | { type: 'escape' };

export type DamageKind = 'attack' | 'poison';

export type BattleEvent =
    | { turn: number; type: 'battle-start' }
    | { turn: number; type: 'turn-start'; unitId: UnitId }
    | { turn: number; type: 'turn-end'; unitId: UnitId }
    | { turn: number; type: 'card'; unitId: UnitId; inst: string; cardId: string; name: string; cost: number }
    | { turn: number; type: 'skill'; unitId: UnitId; skillId: string; name: string }
    | { turn: number; type: 'intent'; unitId: UnitId; skillId: string }
    | { turn: number; type: 'damage'; kind: DamageKind; source: UnitId; target: UnitId; amount: number; blocked: number; hpLoss: number }
    | { turn: number; type: 'block'; target: UnitId; amount: number }
    | { turn: number; type: 'status'; target: UnitId; status: StatusId; stacks: number }
    | { turn: number; type: 'draw'; unitId: UnitId; count: number }
    | { turn: number; type: 'reshuffle'; unitId: UnitId; count: number }
    | { turn: number; type: 'energy'; unitId: UnitId; amount: number }
    | { turn: number; type: 'defeated'; unitId: UnitId }
    | { turn: number; type: 'escape' }
    | { turn: number; type: 'battle-end'; result: BattleResult };

export type IllegalReason =
    | 'battle-ended'
    | 'invalid-action'
    | 'card-not-in-hand'
    | 'insufficient-energy'
    | 'invalid-target'
    | 'escape-unavailable';

export type StepResult =
    | { ok: true; state: BattleState; events: BattleEvent[] }
    | { ok: false; state: BattleState; reason: IllegalReason };
