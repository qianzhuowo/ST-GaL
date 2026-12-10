// 背景转场与过场标题卡（P5）的纯逻辑：设置、转场选择、WAAPI 关键帧计划、背景层状态（打断）、标题卡触发与时长。
// 数值移植自旧版 qzGaLSystem（igs-ui/stage-direction-settings.js、stage-direction-runtime.js、fx-runtime.js、fx-settings.js），
// 出处与差异见 docs/演出-转场.md。界面接入：背景在 src/ui/StageBackground.vue（ADV / NVL 共用），标题卡在 src/ui/title-card.ts + TitleCard.vue。
import type { SceneState } from '@/stage/script';
import { spritePresetOf, type SpritePreset, type SpriteSettings } from '@/stage/sprite-direction';
import { defaultGradeSettings, normalizeGradeSettings, type GradePlan, type GradeSettings } from '@/stage/scene-grade';

// ===== 设置 =====

export const TRANSITION_EFFECTS = ['fade', 'black', 'wipe', 'iris', 'blinds'] as const;
export type TransitionEffect = (typeof TRANSITION_EFFECTS)[number];
export const TRANSITION_EFFECT_LABELS: Readonly<Record<TransitionEffect, string>> = Object.freeze({
    fade: '淡入淡出', black: '黑场', wipe: '横擦', iris: '圈入', blinds: '百叶窗',
});

export const TRANSITION_SPEEDS = ['fast', 'medium', 'slow'] as const;
export type TransitionSpeed = (typeof TRANSITION_SPEEDS)[number];
export const TRANSITION_SPEED_LABELS: Readonly<Record<TransitionSpeed, string>> = Object.freeze({ fast: '快', medium: '中', slow: '慢' });

/** 旧版 BG_TRANSITION_MS / BLACK_TRANSITION_MS（stage-direction-runtime.js:12-13） */
export const BG_TRANSITION_MS: Readonly<Record<TransitionSpeed, number>> = Object.freeze({ fast: 350, medium: 650, slow: 1100 });
export const BLACK_TRANSITION_MS: Readonly<Record<TransitionSpeed, number>> = Object.freeze({ fast: 700, medium: 1000, slow: 1500 });
/** 百叶窗条数（旧版 BLIND_COUNT） */
export const BLIND_COUNT = 8;
/** 黑场：黑幕在总时长的 45% 处最浓，旧图在这一刻撤掉 */
export const BLACK_PEAK = 0.45;

export interface SceneSettings {
    /** 背景转场：enabled=false 即「关」；效果与速度在关掉时保留 */
    transition: { enabled: boolean; effect: TransitionEffect; speed: TransitionSpeed };
    /** 过场标题卡（换地点 / 时间时报幕） */
    titleCard: boolean;
    /** 按时段给画面调色（P9，stage/scene-grade.ts） */
    grade: GradeSettings;
}

/** 默认轻量档：淡入淡出 · 中，标题卡开，调色关（调色是「推荐」档） */
export function defaultSceneSettings(): SceneSettings {
    return { transition: { enabled: true, effect: 'fade', speed: 'medium' }, titleCard: true, grade: defaultGradeSettings() };
}

const pick = <T extends string>(list: readonly T[], v: unknown, fallback: T): T => (list.includes(v as T) ? (v as T) : fallback);

// ===== 档位（与 P3 立绘共用一组档位） =====
// 旧版 performance-presets.js：转场、标题卡都是 tier 1，轻量 / 推荐 / 全开都开；调色 timeTint 是 tier 2，推荐、全开才开。
// 档位只切开关，效果、速度、调色强度与夜间压暗保留（同 P3 的词表）。

function sceneFlags(preset: SpritePreset): { transition: boolean; titleCard: boolean; grade: boolean } {
    const on = preset !== 'off';
    return { transition: on, titleCard: on, grade: preset === 'recommended' || preset === 'full' };
}

export function applyScenePreset(settings: SceneSettings, preset: SpritePreset): SceneSettings {
    const f = sceneFlags(preset);
    return { transition: { ...settings.transition, enabled: f.transition }, titleCard: f.titleCard, grade: { ...settings.grade, enabled: f.grade } };
}

/** 演出档位：立绘与转场两组开关都正好等于同一档才算那一档，否则「自定义」 */
export function stagePresetOf(sprite: SpriteSettings, scene: SceneSettings): SpritePreset | 'custom' {
    const p = spritePresetOf(sprite);
    if (p === 'custom') return p;
    const f = sceneFlags(p);
    return f.transition === scene.transition.enabled && f.titleCard === scene.titleCard && f.grade === scene.grade.enabled ? p : 'custom';
}


export function normalizeSceneSettings(raw: unknown): SceneSettings {
    const base = defaultSceneSettings();
    if (!raw || typeof raw !== 'object') return base;
    const src = raw as Record<string, any>;
    const t = src.transition && typeof src.transition === 'object' ? src.transition : {};
    return {
        transition: {
            enabled: typeof t.enabled === 'boolean' ? t.enabled : base.transition.enabled,
            effect: pick(TRANSITION_EFFECTS, t.effect, base.transition.effect),
            speed: pick(TRANSITION_SPEEDS, t.speed, base.transition.speed),
        },
        titleCard: typeof src.titleCard === 'boolean' ? src.titleCard : base.titleCard,
        grade: normalizeGradeSettings(src.grade),
    };
}

// ===== 转场选择 =====

export interface TransitionChoice {
    effect: TransitionEffect;
    duration: number;
}

export interface TransitionInput {
    settings: SceneSettings;
    /** 旧背景 / 新背景地址；任一为空不转场（旧版同样只在两张图之间转） */
    from: string | null;
    to: string | null;
    /** 地点没变（只是换了时段的底图）：一律淡入淡出 */
    sameLocation: boolean;
    /** 跳过中 / 系统「减少动态效果」：直接切换 */
    still: boolean;
}

export function pickTransition(input: TransitionInput): TransitionChoice | null {
    const t = input.settings.transition;
    if (!t.enabled || input.still || !input.from || !input.to || input.from === input.to) return null;
    const effect: TransitionEffect = input.sameLocation ? 'fade' : t.effect;
    return { effect, duration: (effect === 'black' ? BLACK_TRANSITION_MS : BG_TRANSITION_MS)[t.speed] };
}

// ===== 关键帧计划（只动 opacity / clip-path） =====

/** 一段动画：作用在残影（旧背景）、残影的第 i 条百叶、或黑幕上 */
export interface TransitionTrack {
    part: 'ghost' | 'curtain' | number;
    keyframes: Keyframe[];
    options: KeyframeAnimationOptions;
}

function stripeInset(i: number): { top: number; bottom: number } {
    return { top: (i * 100) / BLIND_COUNT, bottom: 100 - ((i + 1) * 100) / BLIND_COUNT };
}

/** 百叶窗第 i 条的静态裁切（残影刚盖上时） */
export function stripeClip(i: number): string {
    const { top, bottom } = stripeInset(i);
    return `inset(${top}% 0 ${bottom}% 0)`;
}

/** 新背景已经换上、旧背景作为残影盖在上面；这些动画让残影消失（黑场另有黑幕） */
export function transitionTracks(choice: TransitionChoice): TransitionTrack[] {
    const { effect, duration } = choice;
    const fill = 'forwards' as const;
    switch (effect) {
        case 'wipe':
            return [{ part: 'ghost', keyframes: [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], options: { duration, easing: 'cubic-bezier(.65,0,.35,1)', fill } }];
        case 'iris':
            return [{ part: 'ghost', keyframes: [{ clipPath: 'circle(75% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }], options: { duration, easing: 'cubic-bezier(.55,0,.45,1)', fill } }];
        case 'blinds': {
            const each = Math.round(duration * 0.6);
            const stagger = (duration - each) / Math.max(1, BLIND_COUNT - 1);
            return Array.from({ length: BLIND_COUNT }, (_, i) => {
                const { top, bottom } = stripeInset(i);
                return {
                    part: i,
                    keyframes: [{ clipPath: `inset(${top}% 0 ${bottom}% 0)` }, { clipPath: `inset(${100 - bottom}% 0 ${bottom}% 0)` }],
                    options: { duration: each, delay: Math.round(i * stagger), easing: 'ease-in', fill },
                };
            });
        }
        case 'black':
            return [
                // 旧图一直盖着，黑幕最浓时撤掉
                { part: 'ghost', keyframes: [{ opacity: 1, offset: 0 }, { opacity: 1, offset: BLACK_PEAK }, { opacity: 0, offset: BLACK_PEAK }, { opacity: 0, offset: 1 }], options: { duration, fill } },
                { part: 'curtain', keyframes: [{ opacity: 0, offset: 0, easing: 'ease-in' }, { opacity: 1, offset: BLACK_PEAK, easing: 'ease-out' }, { opacity: 0, offset: 1 }], options: { duration, fill } },
            ];
        default:
            return [{ part: 'ghost', keyframes: [{ opacity: 1 }, { opacity: 0 }], options: { duration, easing: 'ease-in-out', fill } }];
    }
}

// ===== 背景层状态：最多一层残影，后来的打断前面的 =====

export interface BgGhost {
    /** 自增序号：每次新转场 +1，旧序号的动画回调一律作废 */
    token: number;
    url: string;
    choice: TransitionChoice;
    /** 旧图自己的调色（P9）：残影消失期间新旧两张各用各的 */
    grade: GradePlan | null;
}

export interface BgState {
    url: string | null;
    ghost: BgGhost | null;
    token: number;
}

export const EMPTY_BG: BgState = Object.freeze({ url: null, ghost: null, token: 0 }) as BgState;

/**
 * 背景地址变了：choice 为空直接换（同时丢掉还没播完的残影）；否则把「当前显示的图」做成唯一的残影。
 * 连续快速换图时，上一层残影直接丢弃（动画被打断），不叠层。shownGrade 是换图前那张图的调色，跟着残影走。
 */
export function changeBackground(state: BgState, url: string | null, choice: TransitionChoice | null, shownGrade: GradePlan | null): BgState {
    if (url === state.url) return state;
    const token = state.token + 1;
    if (!choice || !state.url) return { url, ghost: null, token };
    return { url, ghost: { token, url: state.url, choice, grade: shownGrade }, token };
}

/** 残影动画播完：只有序号对得上才撤（被打断的旧回调不影响新残影） */
export function finishGhost(state: BgState, token: number): BgState {
    return state.ghost && state.ghost.token === token ? { ...state, ghost: null } : state;
}

// ===== 过场标题卡 =====

/** 旧版 TITLE_CARD_LIFETIME_MS.medium（fx-runtime.js:42）。旧版另有快 / 慢两档与水墨武侠的 3600ms（展卷动画用），这里只留中档 */
export const TITLE_CARD_MS = 2700;

export interface TitleCardContent {
    /** 地点（只换时间时为空） */
    main: string;
    sub: string;
}

/** 同旧版 planTitle：地点变了 → 「地点 / 时间」；地点没变、时间变了 → 「—— 时间」；都没变（或变成空）不出卡 */
export function titleCardOf(before: SceneState, after: SceneState): TitleCardContent | null {
    const location = after.location.trim();
    const time = after.time.trim();
    if (location && location !== before.location.trim()) return { main: location, sub: time };
    if (time && time !== before.time.trim()) return { main: '', sub: `—— ${time}` };
    return null;
}
