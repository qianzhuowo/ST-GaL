// 日常挑战规则常量与查表：只保留当前规则（旧 rules.js 的 version 7），不带旧版本兼容分支。
import type { BattleResult, ChallengeOutcome, Difficulty } from './types';

export const CHALLENGE_RULES = Object.freeze({
    energyPerTurn: 3,
    drawPerTurn: 5,
    handLimit: 10,
    defaultSpeed: 100,
    speedJitter: 5,
    enemySpeedGain: 0.75,
    /** 行动值基数：出手间隔 = 基数 / 速度。 */
    avScale: 1e6,
    /** 自动阶段一次最多处理的敌方出手次数（护栏）。 */
    autoStepLimit: 64,
    /** 同一技能连续用到这个次数后，下次尽量换一个。 */
    maxSkillRepeat: 2,
    /** 技能历史保留条数。 */
    historyLength: 4,
});

/** 敌人档位（旧 COMBAT_RULES.tiers 中日常挑战用到的字段）。 */
export const ENGINE_TIERS = Object.freeze({
    normal: Object.freeze({ hp: 40, damageCap: 12, speed: 100, hpScale: 1.2, damageScale: 2.38 }),
    elite: Object.freeze({ hp: 80, damageCap: 18, speed: 104, hpScale: 1.01, damageScale: 1.49 }),
    boss: Object.freeze({ hp: 160, damageCap: 26, speed: 92, hpScale: 1.05, damageScale: 1.05 }),
});
export type EngineTier = keyof typeof ENGINE_TIERS;

/** 难度档 → 引擎档位与难关校准倍率（旧 challenge-setup.js CHALLENGE_TIER_RULES，回合上限已不用）。 */
export const CHALLENGE_TIER_RULES: Readonly<Record<Difficulty, Readonly<{ engineTier: EngineTier; hp: number; damage: number; minHp: number }>>> = Object.freeze({
    轻松: Object.freeze({ engineTier: 'normal', hp: 1.25, damage: 0.95, minHp: 50 }),
    普通: Object.freeze({ engineTier: 'elite', hp: 1.15, damage: 1.05, minHp: 85 }),
    艰难: Object.freeze({ engineTier: 'boss', hp: 0.72, damage: 1.1, minHp: 130 }),
});

export const DIFFICULTIES: readonly Difficulty[] = Object.freeze(['轻松', '普通', '艰难']);
export const DEFAULT_DIFFICULTY: Difficulty = '普通';

// 难度词表（旧 scene/challenge-directives.js TIER_WORDS）。
const TIER_WORDS: Readonly<Record<Difficulty, readonly string[]>> = {
    轻松: ['轻松', '简单', '容易', '较易', '偏易', '低', '低难度', '新手', '入门', 'easy', 'simple', 'low'],
    普通: ['普通', '中等', '一般', '适中', '常规', '正常', '标准', '中', '中难度', 'normal', 'medium', 'mid', 'moderate', 'standard'],
    艰难: ['艰难', '困难', '很难', '较难', '偏难', '难', '高', '高难度', '极难', '极其困难', '艰巨', '凶险', '危险', '地狱', '噩梦', 'hard', 'difficult', 'high', 'extreme', 'very hard', 'nightmare'],
};
const TIER_BY_WORD: ReadonlyMap<string, Difficulty> = new Map(
    DIFFICULTIES.flatMap((tier) => TIER_WORDS[tier].map((word) => [word, tier] as const)),
);

/** 难度词归一：去首尾空白、英文转小写后查表，未知词给「普通」。 */
export function normalizeDifficulty(word: string): Difficulty {
    const key = String(word ?? '').trim();
    return TIER_BY_WORD.get(key) ?? TIER_BY_WORD.get(key.toLowerCase()) ?? DEFAULT_DIFFICULTY;
}

/** 意志：基础 60，体力低、压力高各降一档 12（旧 CHALLENGE_WILL / willFor）。 */
export const CHALLENGE_WILL = Object.freeze({ base: 60, step: 12, staminaLow: 30, stressHigh: 70 });

export function willFor(bars?: { stamina?: number; stress?: number }): number {
    const { base, step, staminaLow, stressHigh } = CHALLENGE_WILL;
    const lowStamina = Number(bars?.stamina) < staminaLow;
    const highStress = Number(bars?.stress) > stressHigh;
    return base - step * ((lowStamina ? 1 : 0) + (highStress ? 1 : 0));
}

/** 成功时剩余意志不低于此比例为圆满（旧 CHALLENGE_WILL_FULL）。 */
export const CHALLENGE_WILL_FULL = 0.6;
export const CHALLENGE_OUTCOMES: readonly ChallengeOutcome[] = Object.freeze(['圆满', '勉强', '失败', '放弃']);

/** 引擎结果 → 挑战结局（旧 challengeOutcomeOf，去掉回合上限判定）。 */
export function outcomeOf(result: BattleResult, willRatio: number): ChallengeOutcome {
    if (result === 'escape') return '放弃';
    if (result !== 'victory') return '失败';
    return willRatio >= CHALLENGE_WILL_FULL ? '圆满' : '勉强';
}

/** 出手速度：档位速度 + 按 id 稳定的抖动，再压缩高于基准的部分（旧 combatSpeedFor + enemySpeedFor）。 */
export function foeSpeedFor(tier: EngineTier, id: string, jitterHash: number): number {
    const jitter = CHALLENGE_RULES.speedJitter;
    const raw = ENGINE_TIERS[tier].speed + (id ? (jitterHash % (2 * jitter + 1)) - jitter : 0);
    const base = CHALLENGE_RULES.defaultSpeed;
    return Math.round(raw > base ? base + (raw - base) * CHALLENGE_RULES.enemySpeedGain : raw);
}
