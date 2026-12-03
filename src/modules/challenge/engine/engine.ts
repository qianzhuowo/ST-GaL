// 日常挑战战斗引擎：回合制卡牌战斗的状态机（旧 engine.js 的当前规则子集）。
// - createChallenge 建局；applyAction 执行玩家动作并自动推进难关出手；legalActions 列出当前合法动作；replayChallenge 按种子回放。
// - 全部随机都走 state.rng（种子 PRNG），同种子 + 同开局 + 同动作序列得到完全相同的局面。
// - applyAction 不修改传入的 state：先整体深拷贝出工作副本再结算，返回新 state。
// - 出手顺序沿用行动值（av）时间轴：间隔 = avScale / 速度，难关速度略快于主角时偶尔会连动两次。
import { buildChallengeDeck, clampSkillValue, skillMultiplier } from './cards';
import { checkOutcome, emit, endBattle, newCtx, rollFloat, shuffle, type Ctx } from './ctx';
import { CHALLENGE_FOES, foeStatsFor, isFoeKey, pickFoe } from './foes';
import { clearBlock, computeBlock, gainBlock } from './mechanics/block';
import { dealDamage, strike } from './mechanics/damage';
import { addStatus, decayStatuses, turnStartLoss } from './mechanics/status';
import { chooseSkillIntent } from './policy';
import { isSeed } from './random';
import { CHALLENGE_RULES, CHALLENGE_WILL, normalizeDifficulty, outcomeOf } from './rules';
import type {
    Action, BattleEvent, BattleState, CardView, ChallengeOutcome, ChallengeSetup, ChallengeSetupInput, Effect, FoeUnit, HeroUnit,
    IllegalReason, StepResult, UnitBase,
} from './types';
import { cardView, skillOf } from './view';

export const ENGINE_VERSION = 1;
const NAME_MAX = 20;

/** 非法动作或非法开局时抛出；reason 为机器可读原因，index 为回放时出错的动作序号。 */
export class ChallengeError extends Error {
    readonly reason: IllegalReason | 'invalid-seed' | 'invalid-state';
    readonly index: number | null;
    constructor(reason: ChallengeError['reason'], index: number | null = null) {
        super(index === null ? `challenge: ${reason}` : `challenge: ${reason} at action ${index}`);
        this.name = 'ChallengeError';
        this.reason = reason;
        this.index = index;
    }
}

const cleanName = (value: unknown, fallback: string): string => {
    const text = typeof value === 'string' ? value.trim() : '';
    return text ? [...text].slice(0, NAME_MAX).join('') : fallback;
};

/** 开局参数归一：难度词查表、难关按事件与领域挑、技能值夹到 0–100、意志取正整数。 */
export function normalizeSetup(input: ChallengeSetupInput): ChallengeSetup {
    const event = String(input?.event ?? '').trim();
    const domain = String(input?.domain ?? '').trim();
    const foe = isFoeKey(input?.foe) ? input.foe : pickFoe(event, domain);
    const will = Number.isInteger(input?.will) && (input.will as number) > 0 ? Math.min(999, input.will as number) : CHALLENGE_WILL.base;
    return {
        event,
        domain,
        difficulty: normalizeDifficulty(input?.difficulty ?? ''),
        foe,
        skillValue: clampSkillValue(input?.skillValue),
        will,
        heroName: cleanName(input?.heroName, '我'),
        foeName: cleanName(input?.foeName, CHALLENGE_FOES[foe].name),
    };
}

// ---------- 行动值时间轴 ----------

const actionDelay = (unit: UnitBase): number => Math.max(1, Math.round(CHALLENGE_RULES.avScale / (unit.speed || CHALLENGE_RULES.defaultSpeed)));

function scheduleUnit(state: BattleState, unit: UnitBase): void {
    state.avSeq += 1;
    unit.av = actionDelay(unit);
    unit.avSeq = state.avSeq;
}

/** 下一个出手的单位：行动值最小，相同取排得早的。 */
function nextActor(state: BattleState): UnitBase | null {
    let best: UnitBase | null = null;
    for (const id of state.order) {
        const unit = state.units[id];
        if (unit.alive && (!best || unit.av < best.av || (unit.av === best.av && unit.avSeq < best.avSeq))) best = unit;
    }
    return best;
}

// ---------- 意图 ----------

function planIntent(ctx: Ctx): void {
    const roll = rollFloat(ctx.state);
    const intent = chooseSkillIntent(ctx.state, roll);
    ctx.state.intent = intent;
    if (intent) emit(ctx, { type: 'intent', unitId: 'foe', skillId: intent.skillId });
}

// ---------- 效果 ----------

function applyEffect(ctx: Ctx, unit: UnitBase, effect: Effect): void {
    const state = ctx.state;
    const other: UnitBase = unit.id === 'hero' ? state.units.foe : state.units.hero;
    switch (effect.op) {
        case 'damage':
            strike(ctx, unit as UnitBase & { damageScale?: number }, other, effect.amount, effect.hits);
            return;
        case 'block':
            gainBlock(ctx, unit, computeBlock(effect.amount));
            return;
        case 'status':
            addStatus(ctx, effect.target === 'self' ? unit : other, effect.status, effect.stacks);
            return;
        case 'draw':
            if (unit.id === 'hero') drawCards(ctx, state.units.hero, effect.amount);
            return;
        case 'energy':
            if (unit.id !== 'hero') return;
            state.units.hero.energy += effect.amount;
            emit(ctx, { type: 'energy', unitId: 'hero', amount: effect.amount });
            return;
    }
}

function runEffects(ctx: Ctx, unit: UnitBase, effects: readonly Effect[]): void {
    for (const effect of effects) {
        if (ctx.state.result || !unit.alive) return;
        applyEffect(ctx, unit, effect);
    }
}

// ---------- 牌堆 ----------

/** 抽牌：手牌满了停止；抽牌堆空了把弃牌堆洗回来。 */
function drawCards(ctx: Ctx, hero: HeroUnit, amount: number): number {
    const pile = ctx.state.piles;
    let drawn = 0;
    for (let i = 0; i < amount; i += 1) {
        if (pile.hand.length >= CHALLENGE_RULES.handLimit) break;
        if (!pile.draw.length) {
            if (!pile.discard.length) break;
            pile.draw = shuffle(ctx.state, pile.discard);
            pile.discard = [];
            emit(ctx, { type: 'reshuffle', unitId: hero.id, count: pile.draw.length });
        }
        const inst = pile.draw.pop();
        if (inst === undefined) break;
        pile.hand.push(inst);
        drawn += 1;
    }
    if (drawn) emit(ctx, { type: 'draw', unitId: hero.id, count: drawn });
    return drawn;
}

// ---------- 回合起止 ----------

/** 单位回合开始：清格挡，结算中毒，主角补满精力并抽牌。 */
function startUnitTurn(ctx: Ctx, unit: UnitBase): void {
    const state = ctx.state;
    if (state.result || !unit.alive) return;
    state.activeUnitId = unit.id;
    delete unit.freshDebuffs;
    clearBlock(unit);
    for (const loss of turnStartLoss(unit)) {
        dealDamage(ctx, unit, loss.amount, unit.id, 'poison', false);
        if (state.result || !unit.alive) return;
    }
    if (unit.id === 'hero') {
        const hero = state.units.hero;
        hero.energy = hero.energyPerTurn;
        drawCards(ctx, hero, hero.drawPerTurn);
    }
}

/** 单位回合结束：主角手牌全部进弃牌堆；会衰减的状态减 1 层。 */
function endUnitTurn(ctx: Ctx, unit: UnitBase): void {
    const state = ctx.state;
    if (state.result || !unit.alive) return;
    if (unit.id === 'hero') {
        state.piles.discard.push(...state.piles.hand);
        state.piles.hand = [];
    }
    decayStatuses(unit);
    state.activeUnitId = null;
}

function takeSkillTurn(ctx: Ctx, foe: FoeUnit): void {
    const state = ctx.state;
    const intent = state.intent;
    const skill = intent ? skillOf(state, intent.skillId) : null;
    if (!skill) {
        planIntent(ctx);
        return;
    }
    state.intent = null;
    emit(ctx, { type: 'skill', unitId: foe.id, skillId: skill.id, name: skill.name });
    runEffects(ctx, foe, skill.effects);
    for (const id of Object.keys(state.cooldowns)) {
        const left = state.cooldowns[id] ?? 0;
        if (left > 1) state.cooldowns[id] = left - 1;
        else delete state.cooldowns[id];
    }
    if (skill.cooldown > 0) state.cooldowns[skill.id] = skill.cooldown;
    state.history.push(skill.id);
    if (state.history.length > CHALLENGE_RULES.historyLength) state.history.shift();
    if (foe.alive && !state.result) planIntent(ctx);
}

function takeFoeTurn(ctx: Ctx, foe: FoeUnit): void {
    emit(ctx, { type: 'turn-start', unitId: foe.id });
    startUnitTurn(ctx, foe);
    if (!foe.alive || ctx.state.result) return;
    takeSkillTurn(ctx, foe);
    endUnitTurn(ctx, foe);
}

function startPlayerTurn(ctx: Ctx, firstTurn = false): void {
    const state = ctx.state;
    if (!firstTurn) state.turn += 1;
    state.phase = 'player';
    emit(ctx, { type: 'turn-start', unitId: 'hero' });
    startUnitTurn(ctx, state.units.hero);
}

/** 自动阶段：按行动值依次让难关出手，直到轮到主角。 */
function runAutoPhase(ctx: Ctx): void {
    const state = ctx.state;
    for (let step = 0; !state.result && step < CHALLENGE_RULES.autoStepLimit; step += 1) {
        const actor = nextActor(state);
        if (!actor) return;
        const elapsed = actor.av;
        for (const id of state.order) if (state.units[id].alive) state.units[id].av -= elapsed;
        if (actor.id === 'hero') {
            startPlayerTurn(ctx);
            return;
        }
        takeFoeTurn(ctx, state.units.foe);
        if (actor.alive) scheduleUnit(state, actor);
    }
    if (!state.result) startPlayerTurn(ctx);
}

function endPlayerTurn(ctx: Ctx): void {
    const state = ctx.state;
    const hero = state.units.hero;
    emit(ctx, { type: 'turn-end', unitId: hero.id });
    endUnitTurn(ctx, hero);
    if (state.result) return;
    scheduleUnit(state, hero);
    runAutoPhase(ctx);
}

function playCard(ctx: Ctx, card: CardView): void {
    const state = ctx.state;
    const hero = state.units.hero;
    const pile = state.piles;
    const index = pile.hand.indexOf(card.inst);
    if (index >= 0) pile.hand.splice(index, 1);
    hero.energy -= card.cost;
    emit(ctx, { type: 'card', unitId: hero.id, inst: card.inst, cardId: card.id, name: card.name, cost: card.cost });
    runEffects(ctx, hero, card.effects);
    pile.discard.push(card.inst);
    checkOutcome(ctx);
}

// ---------- 建局 ----------

/**
 * 建局。seed 为 0 到 2^32-1 的整数（字符串键可先用 seedFor 换算）；setup 的难度词按旧词表归一，未知词取「普通」。
 * 开局顺序（决定随机数消耗）：洗牌 → 难关规划首个意图 → 排行动条 → 主角第一回合抽牌。
 */
export function createChallenge(seed: number, input: ChallengeSetupInput): BattleState {
    if (!isSeed(seed)) throw new ChallengeError('invalid-seed');
    const setup = normalizeSetup(input);
    const deck = buildChallengeDeck(setup.skillValue);
    const foeStats = foeStatsFor(setup.foe, setup.difficulty);
    const hero: HeroUnit = {
        id: 'hero', name: setup.heroName, side: 'ally', maxHp: setup.will, hp: setup.will, block: 0, alive: true, statuses: {},
        speed: CHALLENGE_RULES.defaultSpeed, av: 0, avSeq: 0,
        energy: 0, energyPerTurn: CHALLENGE_RULES.energyPerTurn, drawPerTurn: CHALLENGE_RULES.drawPerTurn, multiplier: skillMultiplier(setup.skillValue),
    };
    const foe: FoeUnit = {
        id: 'foe', name: setup.foeName, side: 'enemy', maxHp: foeStats.maxHp, hp: foeStats.maxHp, block: 0, alive: true, statuses: {},
        speed: foeStats.speed, av: 0, avSeq: 0, damageScale: foeStats.damageScale, skills: foeStats.skills,
    };
    const cards: Record<string, string> = {};
    const insts = deck.deck.map((cardId, index) => {
        const inst = `hero#${index}`;
        cards[inst] = cardId;
        return inst;
    });
    const state: BattleState = {
        version: ENGINE_VERSION, seed, rng: seed, setup, turn: 1, phase: 'player', result: null, canEscape: true, activeUnitId: null,
        units: { hero, foe }, order: ['hero', 'foe'], cards, catalog: deck.catalog,
        piles: { draw: [], hand: [], discard: [], exhaust: [] }, intent: null, cooldowns: {}, history: [], avSeq: 0,
    };
    const ctx = newCtx(state);
    state.piles.draw = shuffle(state, insts);
    emit(ctx, { type: 'battle-start' });
    planIntent(ctx);
    scheduleUnit(state, foe);
    startPlayerTurn(ctx, true);
    return state;
}

// ---------- 动作 ----------

function validateAction(state: BattleState, action: Action): IllegalReason | null {
    if (state.result || state.phase !== 'player') return 'battle-ended';
    if (!action || typeof action !== 'object') return 'invalid-action';
    switch (action.type) {
        case 'end-turn':
            return null;
        case 'escape':
            return state.canEscape && state.units.foe.alive ? null : 'escape-unavailable';
        case 'play': {
            if (typeof action.inst !== 'string' || !state.piles.hand.includes(action.inst)) return 'card-not-in-hand';
            const card = cardView(state, action.inst);
            if (!card) return 'card-not-in-hand';
            if (card.cost > state.units.hero.energy) return 'insufficient-energy';
            if (action.targetId !== undefined && action.targetId !== 'foe') return 'invalid-target';
            return null;
        }
        default:
            return 'invalid-action';
    }
}

/** 执行一个玩家动作；不合法时 ok 为 false 且 state 原样返回（不抛错）。 */
export function tryApplyAction(state: BattleState, action: Action): StepResult {
    if (!state || state.version !== ENGINE_VERSION) throw new ChallengeError('invalid-state');
    const reason = validateAction(state, action);
    if (reason) return { ok: false, state, reason };
    const work = structuredClone(state);
    const ctx = newCtx(work);
    switch (action.type) {
        case 'play': {
            const card = cardView(work, action.inst);
            if (card) playCard(ctx, card);
            break;
        }
        case 'end-turn':
            endPlayerTurn(ctx);
            break;
        case 'escape':
            emit(ctx, { type: 'escape' });
            endBattle(ctx, 'escape');
            break;
    }
    return { ok: true, state: work, events: ctx.events };
}

/** 执行一个玩家动作并返回新局面；不修改传入的 state。动作不合法时抛 ChallengeError。 */
export function applyAction(state: BattleState, action: Action): BattleState {
    const step = tryApplyAction(state, action);
    if (!step.ok) throw new ChallengeError(step.reason);
    return step.state;
}

/** 当前所有合法动作：可打出的手牌（按手牌顺序，需要目标的带 targetId）、结束回合、放弃。 */
export function legalActions(state: BattleState): Action[] {
    if (!state || state.result || state.phase !== 'player') return [];
    const actions: Action[] = [];
    for (const inst of state.piles.hand) {
        const card = cardView(state, inst);
        if (!card || card.cost > state.units.hero.energy) continue;
        const targeted = card.effects.some((effect) => effect.op === 'damage' || (effect.op === 'status' && effect.target === 'enemy'));
        actions.push(targeted ? { type: 'play', inst, targetId: 'foe' } : { type: 'play', inst });
    }
    actions.push({ type: 'end-turn' });
    if (state.canEscape && state.units.foe.alive) actions.push({ type: 'escape' });
    return actions;
}

export interface ReplayResult {
    state: BattleState;
    events: BattleEvent[];
}

/** 按种子回放：建局后依次执行 actions。遇到非法动作抛 ChallengeError（带出错的动作序号 index）。 */
export function replayChallenge(seed: number, setup: ChallengeSetupInput, actions: readonly Action[]): BattleState {
    return replayWithEvents(seed, setup, actions).state;
}

export function replayWithEvents(seed: number, setup: ChallengeSetupInput, actions: readonly Action[]): ReplayResult {
    let state = createChallenge(seed, setup);
    const events: BattleEvent[] = [];
    actions.forEach((action, index) => {
        const step = tryApplyAction(state, action);
        if (!step.ok) throw new ChallengeError(step.reason, index);
        state = step.state;
        events.push(...step.events);
    });
    return { state, events };
}

// ---------- 结局 ----------

export const isOver = (state: BattleState): boolean => state.result !== null;

/** 进攻进度（难关阻力削去的比例）与剩余意志比例。 */
export function challengeProgress(state: BattleState): { progress: number; willRatio: number } {
    const { hero, foe } = state.units;
    return { progress: 1 - foe.hp / foe.maxHp, willRatio: hero.hp / hero.maxHp };
}

/**
 * 挑战结局：放弃 / 失败 / 成功时剩余意志 ≥ 60% 为圆满、否则勉强（旧 challengeOutcomeOf）。
 * gaveUp 为真时（如界面中途关闭）直接算放弃；战斗未结束且未放弃时返回 null。
 */
export function challengeOutcome(state: BattleState, options: { gaveUp?: boolean } = {}): ChallengeOutcome | null {
    if (options.gaveUp === true && state.result !== 'victory' && state.result !== 'defeat') return '放弃';
    if (!state.result) return null;
    return outcomeOf(state.result, challengeProgress(state).willRatio);
}
