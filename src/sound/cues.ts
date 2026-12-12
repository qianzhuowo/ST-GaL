// 音效的音色表（P16）：全部是合成分量（partial），只有打字音的两种采样来自随包 ogg（assets/audio/）。
// 数值原样移植自 qzGaLSystem（原作者授权）：ui-sfx.js（界面音 7 个音色族与皮肤对应）、fx-sfx.js（物品）、
// camera-impact.js（冲击）、fx-camera-sfx.js（cm-title 两声钟）、typewriter-audio.js（打字音色）。出处与取舍见 docs/演出-音效.md。
// 播放只在 src/sound/sfx.ts。

/** 一个合成分量：from→to 是频率（噪声时是滤波频率），sweep 是滑音占时长的比例（默认 0.6），attack 默认 5ms */
export interface Partial {
    wave: OscillatorType | 'noise';
    from: number;
    to: number;
    start: number;
    duration: number;
    gain: number;
    attack?: number;
    sweep?: number;
    filter?: BiquadFilterType;
    q?: number;
}

const p = (wave: Partial['wave'], from: number, to: number, start: number, duration: number, gain: number, extra: Omit<Partial, 'wave' | 'from' | 'to' | 'start' | 'duration' | 'gain'> = {}): Partial =>
    Object.freeze({ wave, from, to, start, duration, gain, ...extra });
const n = (from: number, to: number, start: number, duration: number, gain: number, extra: Omit<Partial, 'wave' | 'from' | 'to' | 'start' | 'duration' | 'gain'> = {}) =>
    p('noise', from, to, start, duration, gain, extra);

// ===== 界面音（ui-sfx.js:13-67） =====

export const UI_CUES = ['page', 'hover', 'confirm', 'open', 'close'] as const;
export type UiCue = (typeof UI_CUES)[number];
export type UiFamily = 'wood' | 'paper' | 'soft' | 'dread' | 'glass' | 'digital' | 'metal';

/** 木质低沉敲击、纸张滤波噪声、柔和圆润正弦、恐怖闷心跳、玻璃高频泛音、数码短方波、金属铁皮敲击 */
export const UI_FAMILIES: Readonly<Record<UiFamily, Readonly<Record<UiCue, readonly Partial[]>>>> = Object.freeze({
    wood: {
        page: [p('triangle', 520, 380, 0, 0.07, 0.6, { attack: 0.001, sweep: 1 }), n(1800, 1800, 0, 0.03, 0.25, { attack: 0.001 })],
        hover: [p('triangle', 700, 640, 0, 0.035, 0.3, { attack: 0.001, sweep: 1 })],
        confirm: [p('triangle', 440, 330, 0, 0.08, 0.6, { attack: 0.001, sweep: 1 }), p('triangle', 660, 520, 0.07, 0.1, 0.5, { attack: 0.001, sweep: 1 })],
        open: [p('triangle', 330, 494, 0, 0.12, 0.5, { attack: 0.002, sweep: 1 })],
        close: [p('triangle', 494, 330, 0, 0.12, 0.5, { attack: 0.002, sweep: 1 })],
    },
    paper: {
        page: [n(1200, 4200, 0, 0.16, 0.7, { filter: 'bandpass', q: 0.9, attack: 0.03, sweep: 1 })],
        hover: [n(3000, 3000, 0, 0.03, 0.3, { filter: 'highpass', attack: 0.002 })],
        confirm: [n(2400, 2400, 0, 0.05, 0.55, { filter: 'bandpass', q: 1.5, attack: 0.001 }), p('sine', 880, 880, 0.03, 0.08, 0.2, { attack: 0.002 })],
        open: [n(800, 3000, 0, 0.2, 0.6, { filter: 'bandpass', q: 0.8, attack: 0.04, sweep: 1 })],
        close: [n(3000, 800, 0, 0.18, 0.6, { filter: 'bandpass', q: 0.8, attack: 0.02, sweep: 1 })],
    },
    soft: {
        page: [p('sine', 660, 880, 0, 0.12, 0.5, { attack: 0.01, sweep: 0.5 })],
        hover: [p('sine', 1046, 1046, 0, 0.05, 0.22, { attack: 0.005 })],
        confirm: [p('sine', 784, 784, 0, 0.1, 0.5, { attack: 0.006 }), p('sine', 1175, 1175, 0.08, 0.16, 0.45, { attack: 0.006 })],
        open: [p('sine', 523, 784, 0, 0.16, 0.45, { attack: 0.015, sweep: 0.7 })],
        close: [p('sine', 784, 523, 0, 0.16, 0.45, { attack: 0.015, sweep: 0.7 })],
    },
    dread: {
        page: [p('sine', 64, 46, 0, 0.14, 0.9, { attack: 0.004, sweep: 0.6 }), p('sine', 58, 42, 0.19, 0.16, 0.65, { attack: 0.004, sweep: 0.6 })],
        hover: [p('sine', 196, 184, 0, 0.12, 0.14, { attack: 0.01 })],
        confirm: [p('sine', 74, 52, 0, 0.33, 0.85, { attack: 0.003, sweep: 0.5 }), p('triangle', 311, 311, 0.02, 0.3, 0.1, { attack: 0.03 }), p('triangle', 440, 440, 0.02, 0.3, 0.08, { attack: 0.03 })],
        open: [p('sine', 110, 165, 0, 0.34, 0.3, { attack: 0.1, sweep: 0.8 }), p('sine', 113, 169, 0, 0.34, 0.24, { attack: 0.1, sweep: 0.8 })],
        close: [p('sine', 165, 98, 0, 0.34, 0.3, { attack: 0.04, sweep: 0.8 }), p('sine', 169, 101, 0, 0.34, 0.24, { attack: 0.04, sweep: 0.8 })],
    },
    glass: {
        page: [p('sine', 1568, 1568, 0, 0.18, 0.35, { attack: 0.002 }), p('sine', 3136, 3136, 0, 0.08, 0.1, { attack: 0.002 })],
        hover: [p('sine', 2093, 2093, 0, 0.06, 0.18, { attack: 0.002 })],
        confirm: [p('sine', 1318, 1318, 0, 0.2, 0.4, { attack: 0.002 }), p('sine', 1976, 1976, 0.06, 0.26, 0.35, { attack: 0.002 })],
        open: [p('sine', 1046, 1568, 0, 0.2, 0.35, { attack: 0.004, sweep: 0.6 }), p('sine', 3136, 3136, 0.12, 0.1, 0.08, { attack: 0.002 })],
        close: [p('sine', 1568, 1046, 0, 0.18, 0.35, { attack: 0.004, sweep: 0.6 })],
    },
    digital: {
        page: [p('square', 1760, 1760, 0, 0.035, 0.14, { attack: 0.001 }), p('sine', 3520, 3520, 0, 0.02, 0.06, { attack: 0.001 })],
        hover: [p('square', 2637, 2637, 0, 0.018, 0.07, { attack: 0.001 })],
        confirm: [p('square', 1319, 1319, 0, 0.05, 0.14, { attack: 0.001 }), p('square', 1976, 1976, 0.06, 0.07, 0.14, { attack: 0.001 })],
        open: [p('sine', 660, 1760, 0, 0.14, 0.35, { attack: 0.004, sweep: 1 }), p('square', 1760, 1760, 0.13, 0.03, 0.1, { attack: 0.001 })],
        close: [p('sine', 1760, 520, 0, 0.14, 0.35, { attack: 0.004, sweep: 1 })],
    },
    metal: {
        page: [p('triangle', 310, 260, 0, 0.09, 0.5, { attack: 0.001, sweep: 1 }), n(2600, 2600, 0, 0.04, 0.3, { filter: 'bandpass', q: 3, attack: 0.001 })],
        hover: [n(3400, 3400, 0, 0.025, 0.2, { filter: 'bandpass', q: 4, attack: 0.001 })],
        confirm: [p('triangle', 220, 196, 0, 0.14, 0.55, { attack: 0.001, sweep: 1 }), p('sine', 1240, 1180, 0.01, 0.22, 0.12, { attack: 0.001 }), n(1900, 1900, 0, 0.05, 0.3, { filter: 'bandpass', q: 2, attack: 0.001 })],
        open: [n(500, 1400, 0, 0.22, 0.45, { filter: 'bandpass', q: 6, attack: 0.03, sweep: 1 }), p('triangle', 160, 150, 0.18, 0.08, 0.4, { attack: 0.001 })],
        close: [n(1400, 500, 0, 0.2, 0.45, { filter: 'bandpass', q: 6, attack: 0.02, sweep: 1 }), p('triangle', 150, 130, 0.17, 0.1, 0.5, { attack: 0.001 })],
    },
});

/** 皮肤 → 音色族（ui-sfx.js:69-93；恐怖监控、病房在旧版各自的主题文件里也是 dread）。没登记的皮肤（磨砂玻璃）用 glass（:98） */
const SKIN_FAMILIES: Readonly<Record<string, UiFamily>> = Object.freeze({
    'retro-japanese': 'wood', 'adventure-journey': 'wood', 'qinglv-shanshui': 'wood', 'xianxia-ink': 'wood',
    'wuxia-ink': 'paper', 'black-white-manga': 'paper', 'warm-picturebook': 'paper', 'fairy-tale': 'paper', 'plant-coffee': 'paper', 'western-classic': 'paper',
    'cute-pink': 'soft', 'day-minimal': 'soft', 'horror-psych': 'soft',
    'yume-kawaii': 'glass', 'elegant-european': 'glass', 'magic-academy': 'glass', 'mermaid-deep': 'glass', 'gradient-veil': 'glass',
    'horror-gore': 'dread', 'horror-monitor': 'dread', 'horror-ward': 'dread',
    'scifi-holo': 'digital',
    'wasteland-rust': 'metal',
});

export function uiFamilyOf(skin: string): UiFamily {
    return SKIN_FAMILIES[skin] ?? 'glass';
}

// ===== 演出音（fx-sfx.js、camera-impact.js、fx-camera-sfx.js） =====

export const FX_CUES = ['item-gain', 'title', 'impact'] as const;
export type FxCue = (typeof FX_CUES)[number];

const bell = (freq: number, start: number, ring: number, gain: number) => [
    p('sine', freq, freq, start, ring, gain, { attack: 0.006 }),
    p('sine', freq * 2, freq * 2, start, ring * 0.4, gain * 0.2, { attack: 0.004 }),
];

export const FX_PARTIALS: Readonly<Record<FxCue, readonly Partial[]>> = Object.freeze({
    /** 获得物品：上行琶音（fx-sfx.js:130-135） */
    'item-gain': [
        p('triangle', 1046, 1046, 0, 0.14, 0.32, { attack: 0.003 }),
        p('triangle', 1318, 1318, 0.07, 0.14, 0.32, { attack: 0.003 }),
        p('triangle', 1568, 1568, 0.14, 0.16, 0.32, { attack: 0.003 }),
        p('sine', 2093, 2093, 0.21, 0.28, 0.26, { attack: 0.003 }),
    ],
    /** 过场标题卡：定场镜头地点卡的两声钟（fx-camera-sfx.js:63-66）。旧版那条另有一层 0.04 增益的高通噪声，听感可忽略，没移植 */
    title: [...bell(523.25, 0, 1.8, 0.16), ...bell(783.99, 0.2, 2.2, 0.12)],
    /** 冲击：低频下扫的「咚」叠短三角波起音（camera-impact.js:11-15）。给掷骰大成功 / 大失败的落点预留，目前没有调用者 */
    impact: [
        p('sine', 130, 38, 0, 0.42, 1),
        p('triangle', 240, 80, 0, 0.14, 0.5),
        p('sine', 58, 34, 0.04, 0.5, 0.55),
    ],
});

// ===== 打字音（typewriter-audio.js:19-61） =====

export const TYPING_VOICES = ['dududu', 'squeak', 'deep', 'keyboard', 'blip', 'pop', 'chime', 'wood', 'typewriter', 'pencil', 'whisper'] as const;
export type TypingVoice = (typeof TYPING_VOICES)[number];
export const TYPING_VOICE_LABELS: Readonly<Record<TypingVoice, string>> = Object.freeze({
    dududu: '嘟嘟嘟', squeak: '嘟嘟·高音', deep: '嘟嘟·低音', keyboard: '键盘', blip: '电子哔哔', pop: '泡泡',
    chime: '音盒', wood: '木鱼轻敲', typewriter: '老式打字机', pencil: '铅笔沙沙', whisper: '气声',
});
/** 随包的两段采样（assets/audio/typewriter-<id>.ogg） */
export type TypingSample = 'dududu' | 'keyboard';
export type VoiceDef = { sample: TypingSample; rate?: number } | { partials: readonly Partial[] };

export const TYPING_VOICE_DEFS: Readonly<Record<TypingVoice, VoiceDef>> = Object.freeze({
    dududu: { sample: 'dududu' },
    keyboard: { sample: 'keyboard' },
    squeak: { sample: 'dududu', rate: 1.45 },
    deep: { sample: 'dududu', rate: 0.72 },
    blip: { partials: [p('square', 560, 560, 0, 0.045, 0.5, { attack: 0.002 })] },
    pop: { partials: [p('sine', 380, 920, 0, 0.055, 1, { attack: 0.003, sweep: 1 })] },
    chime: { partials: [p('triangle', 1320, 1320, 0, 0.12, 0.8, { attack: 0.002 }), p('sine', 2640, 2640, 0, 0.06, 0.15, { attack: 0.002 })] },
    wood: { partials: [p('triangle', 700, 520, 0, 0.04, 1, { attack: 0.001, sweep: 1 })] },
    typewriter: { partials: [n(2600, 2600, 0, 0.025, 1.4, { q: 1.2, attack: 0.001 }), p('sine', 190, 140, 0, 0.03, 0.6, { attack: 0.001, sweep: 1 })] },
    pencil: { partials: [n(5200, 5200, 0, 0.045, 1.2, { q: 0.8, attack: 0.012 })] },
    whisper: { partials: [n(1300, 1300, 0, 0.07, 1.3, { q: 0.9, attack: 0.02 })] },
});

/** 打字音的节奏（typewriter-audio.js:73、:170-189）：跳过标点与空白，相邻两音至少 80ms，一页至多 40 个 */
export const TYPING_NOTE_GAP_MS = 80;
export const TYPING_NOTE_CAP = 40;

/** 每个字在第几毫秒出现（打字机每字 msPerChar，第 1 个字在 0ms），取出要响的音 */
export function typingNoteTimes(text: string, msPerChar: number): number[] {
    const times: number[] = [];
    if (!(msPerChar > 0)) return times;
    let previous = -Infinity;
    let i = 0;
    for (const ch of text) {
        const t = i++ * msPerChar;
        if (!/[\p{L}\p{N}]/u.test(ch) || t - previous < TYPING_NOTE_GAP_MS) continue;
        times.push(t);
        previous = t;
        if (times.length >= TYPING_NOTE_CAP) break;
    }
    return times;
}
