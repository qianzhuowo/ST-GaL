// 日常挑战卡牌战斗的纯逻辑引擎（不含界面、不接宿主）。进行中的局只需存 { seed, setup, actions }，用 replayChallenge 恢复。
export {
    ChallengeError,
    ENGINE_VERSION,
    applyAction,
    challengeOutcome,
    challengeProgress,
    createChallenge,
    isOver,
    legalActions,
    normalizeSetup,
    replayChallenge,
    replayWithEvents,
    tryApplyAction,
    type ReplayResult,
} from './engine';
export { autoAction, chooseSkillIntent, effectsValue, incomingDamage } from './policy';
export {
    canAfford, cardView, describeIntent, handView, statusesOf, unitView,
    type IntentView, type StatusView, type UnitView,
} from './view';
export {
    BASIC_CARDS, CHALLENGE_RARITIES, DEFAULT_SKILL_VALUE, GENERAL_SLOT_NAMES, LIFE_CARDS,
    buildChallengeDeck, challengeTierIndex, skillMultiplier, type ChallengeDeck,
} from './cards';
export { CHALLENGE_FOES, CHALLENGE_FOE_KEYS, SKILL_TEMPLATES, foeStatsFor, isFoeKey, pickFoe, type FoeStats } from './foes';
export {
    CHALLENGE_OUTCOMES, CHALLENGE_RULES, CHALLENGE_TIER_RULES, CHALLENGE_WILL, CHALLENGE_WILL_FULL, DEFAULT_DIFFICULTY, DIFFICULTIES,
    normalizeDifficulty, willFor,
} from './rules';
export { CHALLENGE_LABELS, INTENT_LABELS, describeEffect, describeEffects } from './labels';
export { STATUS_IDS, STATUS_MECHANICS, statusName, type StatusMechanic } from './mechanics/index';
export { computeDamage } from './mechanics/damage';
export { hash32, seedFor } from './random';
export type * from './types';
