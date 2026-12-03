import { describe, expect, it } from 'vitest';
import { enableDirective, parseEvents, registerStrippedDirective, unregisterStrippedDirective } from '@/parse/directive-tags';
import {
    autoAction,
    createChallenge,
    isOver,
    replayChallenge,
    tryApplyAction,
    challengeOutcome,
    ENGINE_VERSION,
} from '@/modules/challenge/engine';
import {
    buildChallengePrompt,
    isCurrentVersion,
    normalizeChallengeStore,
    pruneSessions,
    resultMessage,
    resultTag,
    sessionKey,
    settledOutcome,
    statTagFor,
    type ChallengeAction,
} from '@/modules/challenge/model';

describe('模块 10 日常挑战', () => {
    it('模块开启时解析挑战标签，关闭时当普通文本剥掉', () => {
        enableDirective('challenge', true);
        const events = parseEvents('她深吸一口气。[igs-challenge:期末考试|学习|艰难]');
        expect(events.at(-1)).toEqual({ kind: 'challenge', event: '期末考试', domain: '学习', difficulty: '艰难' });
        enableDirective('challenge', false);
        expect(parseEvents('[igs-challenge:期末考试|学习|艰难]').some((e) => e.kind === 'challenge')).toBe(false);
    });

    it('模块开启时结果标签不出现在演出里', () => {
        registerStrippedDirective('challenge-result');
        const events = parseEvents('交卷了。[igs-challenge-result:期末考试|勉强]');
        unregisterStrippedDirective('challenge-result');
        expect(JSON.stringify(events)).not.toContain('igs-challenge-result');
        expect(JSON.stringify(events)).toContain('交卷了');
    });

    it('结算只认挑战楼层之后的用户消息，且事件名要对上', () => {
        const floors = [
            { floor: 0, isUser: false, text: '[igs-challenge:面试|话术|普通]' },
            { floor: 1, isUser: false, text: resultTag('面试', '圆满') },
            { floor: 2, isUser: true, text: `好了${resultTag('考试', '失败')}` },
        ];
        expect(settledOutcome(floors, 0, '面试')).toBeNull();
        floors.push({ floor: 3, isUser: true, text: `呼。\n[igs-challenge-result：面试｜勉强]` });
        expect(settledOutcome(floors, 0, '面试')).toBe('勉强');
        expect(settledOutcome(floors, 3, '面试')).toBeNull();
        expect(settledOutcome([{ floor: 1, isUser: true, text: resultTag('面试', '随便' as never) }], 0, '面试')).toBeNull();
    });

    it('数值标签只带配置里有的数值条', () => {
        expect(statTagFor('失败', ['体力', '压力'])).toBe('[igs-stat:压力+中|体力-中]');
        expect(statTagFor('失败', ['压力'])).toBe('[igs-stat:压力+中]');
        expect(statTagFor('圆满', ['心情'])).toBe('');
        expect(resultMessage('面试', '圆满', [])).toBe('[igs-challenge-result:面试|圆满]');
        expect(resultMessage('面试', '圆满', ['压力'])).toBe('[igs-challenge-result:面试|圆满][igs-stat:压力-中]');
    });

    it('存档按 楼层:回复:事件 区分，旧版本与越界楼层的存档被识别', () => {
        expect(sessionKey(3, 1, '面试')).toBe('3:1:面试');
        const setup = createChallenge(1, { event: '面试', domain: '话术', difficulty: '普通' }).setup;
        const store = normalizeChallengeStore({
            sessions: {
                '3:0:面试': { version: ENGINE_VERSION, seed: 1, setup, actions: [] },
                '9:0:面试': { version: 0, seed: 2, setup, actions: [] },
                bad: { seed: 'x' },
            },
        });
        expect(Object.keys(store.sessions)).toEqual(['3:0:面试', '9:0:面试']);
        expect(isCurrentVersion(store.sessions['9:0:面试']!)).toBe(false);
        expect(pruneSessions(store, 5)).toBe(true);
        expect(Object.keys(store.sessions)).toEqual(['3:0:面试']);
        expect(pruneSessions(store, 5)).toBe(false);
    });

    it('只存动作序列即可恢复：托管打完后回放出同一结局', () => {
        const start = createChallenge(42, { event: '面试', domain: '话术', difficulty: '轻松' });
        const actions: ChallengeAction[] = [];
        let state = start;
        for (let i = 0; i < 500 && !isOver(state); i++) {
            const action = autoAction(state)!;
            const step = tryApplyAction(state, action);
            expect(step.ok).toBe(true);
            state = step.state;
            actions.push(action);
        }
        expect(isOver(state)).toBe(true);
        const restored = replayChallenge(42, JSON.parse(JSON.stringify(start.setup)), JSON.parse(JSON.stringify(actions)));
        expect(challengeOutcome(restored)).toBe(challengeOutcome(state));
        expect(restored.units).toEqual(state.units);
    });

    it('放弃记为「放弃」', () => {
        const start = createChallenge(7, { event: '跑步', domain: '运动', difficulty: '普通' });
        const step = tryApplyAction(start, { type: 'escape' });
        expect(step.ok).toBe(true);
        expect(challengeOutcome(step.state, { gaveUp: true })).toBe('放弃');
    });

    it('注入说明列出难度与结果写法', () => {
        const prompt = buildChallengePrompt();
        expect(prompt).toContain('[igs-challenge:事件|领域|难度]');
        expect(prompt).toContain('轻松 / 普通 / 艰难');
        expect(prompt).toContain('igs-challenge-result');
    });
});
