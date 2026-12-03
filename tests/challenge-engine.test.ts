import { describe, expect, it } from 'vitest';
import {
    CHALLENGE_FOE_KEYS,
    CHALLENGE_OUTCOMES,
    ChallengeError,
    DIFFICULTIES,
    applyAction,
    autoAction,
    buildChallengeDeck,
    challengeOutcome,
    computeDamage,
    createChallenge,
    describeIntent,
    handView,
    isOver,
    legalActions,
    normalizeDifficulty,
    pickFoe,
    replayChallenge,
    seedFor,
    tryApplyAction,
    type Action,
    type BattleEvent,
    type BattleState,
    type ChallengeSetupInput,
} from '@/modules/challenge/engine';

const setup: ChallengeSetupInput = { event: '期末考试', domain: '学习', difficulty: '普通' };

/** 用托管把整局打完，返回动作序列与终局。 */
function autoPlay(state: BattleState, limit = 3000): { state: BattleState; actions: Action[] } {
    const actions: Action[] = [];
    let current = state;
    for (let i = 0; i < limit && !isOver(current); i += 1) {
        const action = autoAction(current);
        if (!action) break;
        actions.push(action);
        current = applyAction(current, action);
    }
    return { state: current, actions };
}

/** 测试用：把某张牌挪进手牌（返回副本，原局不动）。 */
function withCardInHand(state: BattleState, cardId: string): { state: BattleState; inst: string } {
    const next = structuredClone(state);
    const piles = next.piles;
    const inst = [...piles.draw, ...piles.discard].find((id) => next.cards[id] === cardId)
        ?? piles.hand.find((id) => next.cards[id] === cardId);
    if (!inst) throw new Error(`no ${cardId}`);
    piles.draw = piles.draw.filter((id) => id !== inst);
    piles.discard = piles.discard.filter((id) => id !== inst);
    if (!piles.hand.includes(inst)) piles.hand.push(inst);
    return { state: next, inst };
}

const eventsOf = (state: BattleState, action: Action): { state: BattleState; events: BattleEvent[] } => {
    const step = tryApplyAction(state, action);
    if (!step.ok) throw new Error(step.reason);
    return step;
};

describe('建局与回放', () => {
    it('同种子同开局同序列回放完全一致，可 JSON 往返', () => {
        const seed = seedFor('room-1');
        const played = autoPlay(createChallenge(seed, setup));
        expect(isOver(played.state)).toBe(true);
        const replayed = replayChallenge(seed, setup, played.actions);
        expect(replayed).toEqual(played.state);
        const again = replayChallenge(seed, JSON.parse(JSON.stringify(setup)), JSON.parse(JSON.stringify(played.actions)));
        expect(JSON.stringify(again)).toBe(JSON.stringify(played.state));
        // 中途局面也能由前缀回放恢复
        const half = Math.floor(played.actions.length / 2);
        let step = createChallenge(seed, setup);
        for (const action of played.actions.slice(0, half)) step = applyAction(step, action);
        expect(replayChallenge(seed, setup, played.actions.slice(0, half))).toEqual(step);
    });

    it('不同种子开局不同', () => {
        const a = createChallenge(1, setup);
        const b = createChallenge(2, setup);
        expect(a.piles.draw.concat(a.piles.hand)).not.toEqual(b.piles.draw.concat(b.piles.hand));
        const hands = new Set(Array.from({ length: 12 }, (_, i) => createChallenge(i + 100, setup).piles.hand.join(',')));
        expect(hands.size).toBeGreaterThan(1);
    });

    it('非法种子抛错', () => {
        expect(() => createChallenge(-1, setup)).toThrow(ChallengeError);
        expect(() => createChallenge(1.5, setup)).toThrow(ChallengeError);
        expect(() => createChallenge(2 ** 32, setup)).toThrow(ChallengeError);
    });

    it('applyAction 不修改传入的局面', () => {
        const state = createChallenge(7, setup);
        const before = JSON.stringify(state);
        const first = legalActions(state)[0] as Action;
        applyAction(state, first);
        applyAction(state, { type: 'end-turn' });
        expect(JSON.stringify(state)).toBe(before);
    });

    it('牌组固定 20 张：基础进攻 3、基础防守 3、领域 10、生活 4', () => {
        for (const value of [0, 50, 70, 95]) {
            const deck = buildChallengeDeck(value);
            expect(deck.deck).toHaveLength(20);
            const count = (prefix: string) => deck.deck.filter((id) => id.startsWith(prefix)).length;
            expect([count('basic-strike'), count('basic-defend'), count('ch-life')]).toEqual([3, 3, 4]);
            expect(deck.deck.filter((id) => /^ch-(push|hold|combo|tempo|ace)$/.test(id))).toHaveLength(10);
        }
        expect(buildChallengeDeck(10).rarity).toBe('common');
        expect(buildChallengeDeck(90).rarity).toBe('epic');
    });

    it('难度词归一与难关挑选', () => {
        expect(normalizeDifficulty('困难')).toBe('艰难');
        expect(normalizeDifficulty(' Hard ')).toBe('艰难');
        expect(normalizeDifficulty('入门')).toBe('轻松');
        expect(normalizeDifficulty('随便')).toBe('普通');
        expect(createChallenge(1, { ...setup, difficulty: '???' }).setup.difficulty).toBe('普通');
        expect(pickFoe('期末考试', '')).toBe('examiner');
        expect(pickFoe('随便什么事', '话术')).toBe('interviewer');
        expect(pickFoe('随便什么事', '未知')).toBe('elder');
        const foes = DIFFICULTIES.map((difficulty) => createChallenge(1, { ...setup, difficulty }).units.foe);
        expect(foes.map((foe) => foe.maxHp)).toEqual([60, 93, 130]);
        expect(foes.map((foe) => foe.damageScale)).toEqual([2.26, 1.56, 1.16]);
    });
});

describe('回合资源', () => {
    it('每回合精力 3、抽 5', () => {
        let state = createChallenge(11, { ...setup, difficulty: '轻松' });
        for (let turn = 1; turn <= 5 && !isOver(state); turn += 1) {
            expect(state.turn).toBe(turn);
            expect(state.units.hero.energy).toBe(3);
            expect(state.piles.hand).toHaveLength(5);
            expect(state.piles.draw.length + state.piles.discard.length + state.piles.hand.length).toBe(20);
            state = applyAction(state, { type: 'end-turn' });
        }
    });

    it('打牌扣精力，牌进弃牌堆', () => {
        const state = createChallenge(3, setup);
        const { state: ready, inst } = withCardInHand(state, 'basic-strike');
        const next = applyAction(ready, { type: 'play', inst, targetId: 'foe' });
        expect(next.units.hero.energy).toBe(2);
        expect(next.piles.discard).toContain(inst);
        expect(next.piles.hand).not.toContain(inst);
    });
});

describe('机制', () => {
    it('格挡：先挡进攻，回合开始清零', () => {
        let state = createChallenge(5, setup);
        const { state: ready, inst } = withCardInHand(state, 'basic-defend');
        state = applyAction(ready, { type: 'play', inst });
        expect(state.units.hero.block).toBe(5);
        // 让难关下一步必然进攻
        const attack = state.units.foe.skills.find((skill) => skill.template === 'heavy');
        if (!attack) throw new Error('no heavy');
        state.intent = { skillId: attack.id, targetId: 'hero' };
        const intent = describeIntent(state);
        expect(intent?.kind).toBe('attack');
        const hp = state.units.hero.hp;
        const { state: after, events } = eventsOf(state, { type: 'end-turn' });
        const hits = events.filter((e): e is Extract<BattleEvent, { type: 'damage' }> => e.type === 'damage' && e.target === 'hero');
        expect(hits[0]?.amount).toBe(intent?.damagePerHit);
        expect(hits[0]?.blocked).toBe(5);
        expect(hp - hits.reduce((sum, e) => sum + e.hpLoss, 0)).toBe(after.units.hero.hp);
        expect(after.units.hero.block).toBe(0);
        // 难关的防守招
        const guard = after.units.foe.skills.find((skill) => skill.template === 'guard');
        if (!guard || isOver(after)) return;
        const guarded = structuredClone(after);
        guarded.intent = { skillId: guard.id, targetId: null };
        const next = applyAction(guarded, { type: 'end-turn' });
        expect(next.units.foe.block).toBe(10);
    });

    it('虚弱（慌乱）：进攻打七五折，回合结束减层', () => {
        const state = createChallenge(9, setup); // 技能值 50：连番应对 = 进攻 15 + 慌乱 3
        const { state: ready, inst } = withCardInHand(state, 'ch-combo');
        const before = describeIntent(ready);
        const next = applyAction(ready, { type: 'play', inst, targetId: 'foe' });
        expect(next.units.foe.statuses.weak).toBe(3);
        const foe = next.units.foe;
        expect(computeDamage(foe, null, 10)).toBe(Math.floor(Math.round(10 * foe.damageScale) * 0.75));
        if (before && before.damagePerHit > 0) expect(describeIntent(next)?.damagePerHit).toBe(Math.floor(before.damagePerHit * 0.75));
        const after = applyAction(next, { type: 'end-turn' });
        if (!isOver(after)) expect(after.units.foe.statuses.weak).toBe(2);
        // 难关的刁难让主角慌乱：主角进攻也打折
        const cursed = structuredClone(after);
        cursed.units.hero.statuses.weak = 2;
        const strike = withCardInHand(cursed, 'basic-strike');
        const { events } = eventsOf(strike.state, { type: 'play', inst: strike.inst, targetId: 'foe' });
        const hit = events.find((e): e is Extract<BattleEvent, { type: 'damage' }> => e.type === 'damage');
        expect(hit?.amount).toBe(4);
    });

    it('易伤（破绽）：受到的进攻 ×1.5', () => {
        const state = createChallenge(13, setup); // 技能值 50：孤注一掷 = 进攻 17 + 破绽 3
        const ace = withCardInHand(state, 'ch-ace');
        const exposed = applyAction(ace.state, { type: 'play', inst: ace.inst, targetId: 'foe' });
        expect(exposed.units.foe.statuses.vulnerable).toBe(3);
        const strike = withCardInHand(exposed, 'basic-strike');
        const { events } = eventsOf(strike.state, { type: 'play', inst: strike.inst, targetId: 'foe' });
        const hit = events.find((e): e is Extract<BattleEvent, { type: 'damage' }> => e.type === 'damage');
        expect(hit?.amount).toBe(9);
        const after = applyAction(exposed, { type: 'end-turn' });
        if (!isOver(after)) expect(after.units.foe.statuses.vulnerable).toBe(2);
    });

    it('中毒（煎熬）：回合开始失去层数的意志，无视防守，然后减 1 层', () => {
        const state = createChallenge(17, { ...setup, skillValue: 70 }); // 技能值 70：连番应对 = 进攻 18 + 煎熬 6
        const venom = withCardInHand(state, 'ch-combo');
        const poisoned = applyAction(venom.state, { type: 'play', inst: venom.inst, targetId: 'foe' });
        expect(poisoned.units.foe.statuses.poison).toBe(6);
        const shielded = structuredClone(poisoned);
        shielded.units.foe.block = 50; // 回合开始先清格挡；中毒本就不经格挡
        const hp = shielded.units.foe.hp;
        const { state: after, events } = eventsOf(shielded, { type: 'end-turn' });
        const tick = events.find((e): e is Extract<BattleEvent, { type: 'damage' }> => e.type === 'damage' && e.kind === 'poison');
        expect(tick).toMatchObject({ target: 'foe', amount: 6, blocked: 0 });
        expect(after.units.foe.hp).toBeLessThanOrEqual(hp - 6);
        expect(after.units.foe.statuses.poison).toBe(5);
    });
});

describe('托管打完全部对手', () => {
    it('6 个对手 × 3 档难度 × 多种子都能在有限回合内结束，结局落在四档之一', () => {
        const outcomes = new Set<string>();
        for (const foe of CHALLENGE_FOE_KEYS) {
            for (const difficulty of DIFFICULTIES) {
                for (const skillValue of [20, 50, 85]) {
                    for (let n = 0; n < 4; n += 1) {
                        const seed = seedFor(`${foe}|${difficulty}|${skillValue}|${n}`);
                        let state = createChallenge(seed, { event: '挑战', domain: '', difficulty, foe, skillValue });
                        expect(state.setup.foe).toBe(foe);
                        let steps = 0;
                        while (!isOver(state)) {
                            const action = autoAction(state);
                            if (!action) throw new Error('no action');
                            expect(legalActions(state)).toContainEqual(action);
                            state = applyAction(state, action);
                            steps += 1;
                            expect(steps).toBeLessThan(2000);
                        }
                        expect(state.turn).toBeLessThan(100);
                        expect(legalActions(state)).toEqual([]);
                        expect(autoAction(state)).toBeNull();
                        const outcome = challengeOutcome(state);
                        expect(CHALLENGE_OUTCOMES).toContain(outcome);
                        outcomes.add(outcome as string);
                    }
                }
            }
        }
        expect(outcomes.has('失败')).toBe(true);
        expect(outcomes.has('圆满') || outcomes.has('勉强')).toBe(true);
    });
});

describe('结局档位', () => {
    it('圆满 / 勉强 / 失败 / 放弃', () => {
        const base = createChallenge(21, setup);
        expect(challengeOutcome(base)).toBeNull();
        expect(challengeOutcome(base, { gaveUp: true })).toBe('放弃');
        const escaped = applyAction(base, { type: 'escape' });
        expect(escaped.result).toBe('escape');
        expect(challengeOutcome(escaped)).toBe('放弃');
        const win = structuredClone(base);
        win.result = 'victory';
        win.units.hero.hp = 36; // 36 / 60 = 0.6
        expect(challengeOutcome(win)).toBe('圆满');
        win.units.hero.hp = 35;
        expect(challengeOutcome(win)).toBe('勉强');
        expect(challengeOutcome(win, { gaveUp: true })).toBe('勉强');
        const lose = structuredClone(base);
        lose.result = 'defeat';
        expect(challengeOutcome(lose)).toBe('失败');
    });
});

describe('非法动作', () => {
    it('tryApplyAction 返回原因且原局不变，applyAction 抛错', () => {
        const state = createChallenge(31, setup);
        const notInHand = state.piles.draw[0] as string;
        const bad = tryApplyAction(state, { type: 'play', inst: notInHand });
        expect(bad).toEqual({ ok: false, state, reason: 'card-not-in-hand' });
        expect(() => applyAction(state, { type: 'play', inst: 'nope' })).toThrow(ChallengeError);
        const broke = structuredClone(state);
        broke.units.hero.energy = 0;
        const inst = broke.piles.hand[0] as string;
        expect(tryApplyAction(broke, { type: 'play', inst })).toMatchObject({ ok: false, reason: 'insufficient-energy' });
        expect(legalActions(broke).filter((a) => a.type === 'play')).toEqual([]);
        const card = handView(state)[0];
        if (!card) throw new Error('empty hand');
        expect(tryApplyAction(state, { type: 'play', inst: card.inst, targetId: 'hero' } as unknown as Action)).toMatchObject({ ok: false, reason: 'invalid-target' });
        expect(tryApplyAction(state, { type: 'dance' } as unknown as Action)).toMatchObject({ ok: false, reason: 'invalid-action' });
        const ended = applyAction(state, { type: 'escape' });
        expect(tryApplyAction(ended, { type: 'end-turn' })).toMatchObject({ ok: false, reason: 'battle-ended' });
    });

    it('回放遇到非法动作抛 ChallengeError 并带序号', () => {
        const seed = 41;
        const actions: Action[] = [{ type: 'end-turn' }, { type: 'end-turn' }, { type: 'play', inst: 'hero#999' }];
        try {
            replayChallenge(seed, setup, actions);
            throw new Error('should throw');
        } catch (error) {
            expect(error).toBeInstanceOf(ChallengeError);
            expect((error as ChallengeError).reason).toBe('card-not-in-hand');
            expect((error as ChallengeError).index).toBe(2);
        }
    });
});

describe('界面读数', () => {
    it('手牌、意图、文案都是中文日常说法', () => {
        const state = createChallenge(51, { event: '面试', domain: '话术', difficulty: '轻松' });
        expect(state.units.foe.name).toBe('面试官');
        const intent = describeIntent(state);
        expect(intent).not.toBeNull();
        expect(['施压', '拖延', '刁难']).toContain(intent?.label);
        expect(intent?.text.startsWith(intent?.name ?? '?')).toBe(true);
        for (const card of handView(state)) {
            expect(card.text.length).toBeGreaterThan(0);
            expect(card.name).toMatch(/[\u4e00-\u9fa5]/);
        }
    });
});
