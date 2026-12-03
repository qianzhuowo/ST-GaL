// 模块 10「日常挑战」的纯逻辑：存档形状、结算标签、结算状态推导、结局对数值的影响、注入文本。
// 结算的权威记录是下一条用户消息里的 [igs-challenge-result:事件|档位]：删掉那条消息就回到「可重打」。
import { CHALLENGE_OUTCOMES, DIFFICULTIES, ENGINE_VERSION, type ChallengeSetup } from '@/modules/challenge/engine';

export const CHALLENGE_PROMPT_KEY = 'ST-GaL-challenge';

export type Outcome = (typeof CHALLENGE_OUTCOMES)[number];
export type ChallengeAction = { type: 'play'; inst: string; targetId?: 'foe' } | { type: 'end-turn' } | { type: 'escape' };

/** 进行中（或打完未结算）的一局：只存种子、开局设置与动作序列 */
export interface ChallengeSession {
    version: number;
    seed: number;
    setup: ChallengeSetup;
    actions: ChallengeAction[];
    /** 主动放弃 */
    gaveUp?: boolean;
}

export interface ChallengeStore {
    sessions: Record<string, ChallengeSession>;
}

export const normalizeChallengeStore = (raw: unknown): ChallengeStore => {
    const sessions: Record<string, ChallengeSession> = {};
    const src = (raw as { sessions?: unknown } | null)?.sessions;
    if (src && typeof src === 'object') {
        for (const [key, value] of Object.entries(src as Record<string, any>)) {
            if (value && Number.isInteger(value.seed) && value.setup && Array.isArray(value.actions)) {
                sessions[key] = { version: Number(value.version) || 0, seed: value.seed, setup: value.setup, actions: value.actions, gaveUp: value.gaveUp === true || undefined };
            }
        }
    }
    return { sessions };
};

/** 一局挑战的身份：楼层 + 当前回复 + 事件名（同一回复里同名事件只算一次） */
export const sessionKey = (floor: number, swipe: number, event: string): string => `${floor}:${swipe}:${event}`;

export const isCurrentVersion = (s: ChallengeSession): boolean => s.version === ENGINE_VERSION;

/** 删掉不存在的楼层上的存档 */
export function pruneSessions(store: ChallengeStore, floorCount: number): boolean {
    let changed = false;
    for (const key of Object.keys(store.sessions)) {
        if (Number(key.split(':')[0]) >= floorCount) {
            delete store.sessions[key];
            changed = true;
        }
    }
    return changed;
}

const RESULT_RE = /\[\s*igs\s*-?\s*challenge-result\s*[:：]\s*([^\]|｜]+?)\s*[|｜]\s*([^\]]+?)\s*\]/gi;

export const resultTag = (event: string, outcome: Outcome): string => `[igs-challenge-result:${event}|${outcome}]`;

export interface FloorText {
    floor: number;
    isUser: boolean;
    text: string;
}

/** 挑战所在楼层之后、第一条写了它结果的用户消息里的档位；没有则 null */
export function settledOutcome(floors: readonly FloorText[], floor: number, event: string): Outcome | null {
    for (const f of floors) {
        if (f.floor <= floor || !f.isUser) continue;
        for (const m of f.text.matchAll(RESULT_RE)) {
            if (m[1]!.trim() === event && (CHALLENGE_OUTCOMES as readonly string[]).includes(m[2]!.trim())) return m[2]!.trim() as Outcome;
        }
    }
    return null;
}

/** 结局对数值的影响（只在模块 8 开启且配置里有对应数值条时附带） */
const STAT_EFFECTS: Record<Outcome, Array<[string, string]>> = {
    圆满: [['压力', '-中']],
    勉强: [['压力', '-轻'], ['体力', '-轻']],
    失败: [['压力', '+中'], ['体力', '-中']],
    放弃: [['压力', '+轻']],
};

export function statTagFor(outcome: Outcome, barNames: readonly string[]): string {
    const parts = STAT_EFFECTS[outcome].filter(([name]) => barNames.includes(name)).map(([name, delta]) => `${name}${delta}`);
    return parts.length ? `[igs-stat:${parts.join('|')}]` : '';
}

/** 写进下一条用户消息的文本 */
export function resultMessage(event: string, outcome: Outcome, barNames: readonly string[]): string {
    return [resultTag(event, outcome), statTagFor(outcome, barNames)].filter(Boolean).join('');
}

export const OUTCOME_HINT: Record<Outcome, string> = {
    圆满: '干净利落地完成了',
    勉强: '磕磕绊绊但总算完成了',
    失败: '没能完成',
    放弃: '中途放弃了',
};

export function buildChallengePrompt(): string {
    return [
        '[ST-GaL 日常挑战]',
        `剧情中角色面对一件需要努力才能完成的事（考试、谈判、比赛、打工高峰……）时，可在正文写 [igs-challenge:事件|领域|难度]，难度用 ${DIFFICULTIES.join(' / ')}；写完就停在挑战开始前，不要替用户决定结果。`,
        '用户打完后会在消息里附 [igs-challenge-result:事件|圆满/勉强/失败/放弃]，请据此续写结果。一次回复最多一个挑战，日常对话不要滥用。',
    ].join('\n');
}
