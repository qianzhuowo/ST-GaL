// 播放（L5 / P4）的纯逻辑：设置（打字速度、自动播放档位、跳过模式）的唯一读写处、等待时间公式、打字机计时。
// 设置只存这台浏览器（localStorage['stgal.playback']），扩展设置面板与 L6 的游戏内设置都读写这里的 playbackSettings。
// 档位数值取自旧版 qzGaLSystem：typewriter-runtime.js:10-14（每字毫秒）、reader-auto-play.js:1（自动播放等待）。
import { ref, type Ref } from 'vue';
import type { StageEvent } from '@/stage/events';

export const TYPE_SPEEDS = Object.freeze([
    ['instant', '瞬间'],
    ['fast', '快'],
    ['medium', '中'],
    ['slow', '慢'],
] as const);
export type TypeSpeed = (typeof TYPE_SPEEDS)[number][0];
/** 打字机每个字的毫秒数（旧版 TYPEWRITER_SPEED_MS）；瞬间 = 不打字 */
export const TYPE_SPEED_MS: Readonly<Record<TypeSpeed, number>> = Object.freeze({ instant: 0, fast: 14, medium: 28, slow: 48 });

export const AUTO_SPEEDS = Object.freeze([
    ['fast', '快'],
    ['medium', '中'],
    ['slow', '慢'],
] as const);
export type AutoSpeed = (typeof AUTO_SPEEDS)[number][0];
/**
 * 自动播放等待 = 底数 + 每字 × 字数，夹在 [min, max]。
 * 旧版是固定 1500 / 3000 / 5000ms（不看字数）；这里按 30 字的句子对齐旧版：30 字时约等于旧版的值，
 * 没有文字的页（CG、物品卡）直接用旧版的固定值。
 */
export const AUTO_WAIT: Readonly<Record<AutoSpeed, { base: number; perChar: number; fixed: number; min: number; max: number }>> = Object.freeze({
    fast: { base: 800, perChar: 25, fixed: 1500, min: 900, max: 6000 },
    medium: { base: 1500, perChar: 50, fixed: 3000, min: 1600, max: 10000 },
    slow: { base: 2500, perChar: 80, fixed: 5000, min: 2600, max: 15000 },
});

export const SKIP_MODES = Object.freeze([
    ['read', '只跳已读'],
    ['all', '全部跳过（含未读）'],
] as const);
export type SkipMode = (typeof SKIP_MODES)[number][0];
/** 跳过时每页停留（毫秒） */
export const SKIP_INTERVAL = 45;

export interface PlaybackSettings {
    typeSpeed: TypeSpeed;
    autoSpeed: AutoSpeed;
    skipMode: SkipMode;
}

export const PLAYBACK_KEY = 'stgal.playback';

/** 默认同旧版：打字机关（瞬间）、自动播放中速、跳过只跳已读 */
export function defaultPlaybackSettings(): PlaybackSettings {
    return { typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' };
}

const has = <T extends string>(list: ReadonlyArray<readonly [T, string]>, v: unknown): v is T => list.some(([id]) => id === v);

export function normalizePlaybackSettings(raw: unknown): PlaybackSettings {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    const base = defaultPlaybackSettings();
    return {
        typeSpeed: has(TYPE_SPEEDS, src.typeSpeed) ? src.typeSpeed : base.typeSpeed,
        autoSpeed: has(AUTO_SPEEDS, src.autoSpeed) ? src.autoSpeed : base.autoSpeed,
        skipMode: has(SKIP_MODES, src.skipMode) ? src.skipMode : base.skipMode,
    };
}

export function loadPlaybackSettings(storage: Pick<Storage, 'getItem'> | undefined = globalThis.localStorage): PlaybackSettings {
    try {
        const text = storage?.getItem(PLAYBACK_KEY);
        return normalizePlaybackSettings(text ? JSON.parse(text) : null);
    } catch {
        return defaultPlaybackSettings();
    }
}

/** 全局一份（响应式）：设置面板改了，开着的演出立刻按新值走 */
export const playbackSettings: Ref<PlaybackSettings> = ref(loadPlaybackSettings());

/** 改设置的唯一入口：规范化、写本机、更新 playbackSettings */
export function updatePlaybackSettings(patch: Partial<PlaybackSettings>, storage: Pick<Storage, 'setItem'> | undefined = globalThis.localStorage): PlaybackSettings {
    const next = normalizePlaybackSettings({ ...playbackSettings.value, ...patch });
    playbackSettings.value = next;
    try { storage?.setItem(PLAYBACK_KEY, JSON.stringify(next)); } catch { /* 存储不可用：本次会话有效 */ }
    return next;
}

/** 一步的正文（台词 / 心里话 / 旁白）；其余事件没有可打的字 */
export function eventText(event: StageEvent | undefined | null): string {
    if (!event) return '';
    if (event.kind === 'say' || event.kind === 'thought' || event.kind === 'narration') return event.text;
    return '';
}

/** 字数：按码点算（中文一字一个、emoji 不拆半） */
export function charCount(text: string): number {
    let n = 0;
    for (const _ of text) n++;
    return n;
}

/** 本页打完后自动翻页前的等待（毫秒） */
export function autoWaitMs(speed: AutoSpeed, chars: number): number {
    const w = AUTO_WAIT[speed];
    if (!(chars > 0)) return w.fixed;
    return Math.min(w.max, Math.max(w.min, w.base + w.perChar * chars));
}

/** 打字机：开始后 elapsed 毫秒时显示几个字（至少 1 个，满了即打完） */
export function revealedChars(elapsed: number, msPerChar: number, total: number): number {
    if (!(msPerChar > 0) || total <= 0) return total;
    return Math.min(total, Math.max(1, Math.floor(elapsed / msPerChar) + 1));
}

/** 按码点切出前 n 个字与剩下的部分（剩下的照样排版、只是不可见，换皮肤 / 字体 / 缩放时位置不乱） */
export function splitAt(text: string, n: number): [string, string] {
    if (n <= 0) return ['', text];
    let i = 0;
    let count = 0;
    for (const ch of text) {
        if (count >= n) break;
        i += ch.length;
        count++;
    }
    return [text.slice(0, i), text.slice(i)];
}
