// 立绘呈现（P3）的纯逻辑：设置与档位、亮度分级、点名、情绪动作、呼吸错相、入场方向、贴脚扫描、翻页时该播什么。
// 数值移植自旧版 qzGaLSystem（igs-ui/stage-cast-motion.js、sprite-actions.js、stage-direction-settings.js、fx-anchor.js），
// 出处与差异见 docs/演出-立绘.md。界面接入在 src/ui/sprite-stage.ts，ADV / NVL 两个布局共用。
import { DEFAULT_MOOD_GROUPS, resolveGroup, type LabelGroup } from '@/assets/mood-groups';
import { defaultSymbolWords, MANGA_SYMBOL_KINDS, type MangaSymbolKind } from '@/stage/manga-symbols';

// ===== 设置与档位 =====

export const SPRITE_ACTION_KINDS = ['hop', 'recoil', 'sink', 'sway', 'lunge', 'nod', 'shake', 'tremble', 'retreat'] as const;
export type SpriteActionKind = (typeof SPRITE_ACTION_KINDS)[number];

export const SPRITE_ACTION_LABELS: Readonly<Record<SpriteActionKind, string>> = Object.freeze({
    hop: '轻跳（开心）', recoil: '后仰（惊讶）', sink: '下沉（沮丧）', sway: '摇摆（害羞）', lunge: '前冲（生气）',
    nod: '点头（认同）', shake: '摇头（否认）', tremble: '发抖（害怕）', retreat: '后退（戒备）',
});

/** 默认词表同旧版 SPRITE_ACTION_DEFAULTS */
export const SPRITE_ACTION_DEFAULTS: Readonly<Record<SpriteActionKind, readonly string[]>> = Object.freeze({
    hop: ['开心', '高兴', '欢喜', '兴奋', '雀跃', '喜悦', '欢快', '快乐', '激动'],
    recoil: ['惊讶', '吃惊', '震惊', '惊恐', '惊吓', '惊慌', '慌张'],
    sink: ['沮丧', '失落', '难过', '伤心', '悲伤', '低落', '失望', '委屈', '疲惫'],
    sway: ['害羞', '羞涩', '脸红', '腼腆', '扭捏', '不好意思'],
    lunge: ['生气', '愤怒', '恼火', '气愤', '暴怒', '不满', '激昂'],
    nod: ['认同', '同意', '赞同', '肯定', '点头', '理解', '安心'],
    shake: ['否认', '拒绝', '不行', '摇头', '不信'],
    tremble: ['害怕', '恐惧', '颤抖', '发抖', '寒冷'],
    retreat: ['退缩', '畏惧', '戒备', '警惕'],
});

export interface SpriteMotionSettings {
    /** 说话人呼吸 */
    breathing: boolean;
    /** 陪衬呼吸（按名字错开周期） */
    castBreathing: boolean;
    /** 陪衬向说话人微倾 */
    castLean: boolean;
    /** 说话轻弹 */
    speakBounce: boolean;
    /** 入场 / 退场 */
    enterExit: boolean;
    /** 换表情时新旧立绘交叉淡化 */
    emotionFade: boolean;
}

export interface SpriteSettings {
    motion: SpriteMotionSettings;
    actions: { enabled: boolean; words: Record<SpriteActionKind, string[]> };
    /** 漫画情绪符号（P15，旧版 mangaFx）：说话人的情绪词命中词表就出一枚符号（现在只在纵向头像旁）；符号表与默认词表在 stage/manga-symbols.ts */
    symbols: { enabled: boolean; words: Record<MangaSymbolKind, string[]> };
    /** 贴脚：扫立绘底部透明边，让脚落到舞台底边（不属于档位，默认开） */
    plantFeet: boolean;
}

export const SPRITE_PRESETS = ['off', 'light', 'recommended', 'full'] as const;
export type SpritePreset = (typeof SPRITE_PRESETS)[number];
export const SPRITE_PRESET_LABELS: Readonly<Record<SpritePreset | 'custom', string>> = Object.freeze({
    off: '全部关闭', light: '轻量（呼吸、入退场、转场、标题卡）', recommended: '推荐（加情绪动作、情绪符号、按时段调色）', full: '全开（加换表情淡化）', custom: '自定义',
});

/** 档位只决定各项开关，不动词表与贴脚。情绪动作、情绪符号同旧版 performance-presets.js 的 tier 2：推荐、全开才开 */
function presetFlags(preset: SpritePreset): { motion: SpriteMotionSettings; actions: boolean; symbols: boolean } {
    const on = preset !== 'off';
    const tier2 = preset === 'recommended' || preset === 'full';
    return {
        motion: { breathing: on, castBreathing: on, castLean: on, speakBounce: on, enterExit: on, emotionFade: preset === 'full' },
        actions: tier2,
        symbols: tier2,
    };
}

export function defaultActionWords(): Record<SpriteActionKind, string[]> {
    return Object.fromEntries(SPRITE_ACTION_KINDS.map((k) => [k, [...SPRITE_ACTION_DEFAULTS[k]]])) as Record<SpriteActionKind, string[]>;
}

/** 默认轻量档 */
export function defaultSpriteSettings(): SpriteSettings {
    return applySpritePreset({
        motion: presetFlags('off').motion,
        actions: { enabled: false, words: defaultActionWords() },
        symbols: { enabled: false, words: defaultSymbolWords() },
        plantFeet: true,
    }, 'light');
}

export function applySpritePreset(settings: SpriteSettings, preset: SpritePreset): SpriteSettings {
    const flags = presetFlags(preset);
    return {
        ...settings,
        motion: { ...flags.motion },
        actions: { ...settings.actions, enabled: flags.actions },
        symbols: { ...settings.symbols, enabled: flags.symbols },
    };
}

/** 当前开关正好等于某一档就是那一档，否则「自定义」 */
export function spritePresetOf(settings: SpriteSettings): SpritePreset | 'custom' {
    for (const preset of SPRITE_PRESETS) {
        const flags = presetFlags(preset);
        const same = (Object.keys(flags.motion) as (keyof SpriteMotionSettings)[]).every((k) => flags.motion[k] === settings.motion[k]);
        if (same && flags.actions === settings.actions.enabled && flags.symbols === settings.symbols.enabled) return preset;
    }
    return 'custom';
}

/** 词表文本（逗号、顿号、空白分隔）→ 去重词表 */
export function parseWordList(text: string): string[] {
    return [...new Set(String(text ?? '').split(/[\s,，、;；]+/).map((w) => w.trim()).filter(Boolean))].slice(0, 64);
}

export function normalizeSpriteSettings(raw: unknown): SpriteSettings {
    const base = defaultSpriteSettings();
    if (!raw || typeof raw !== 'object') return base;
    const src = raw as Record<string, any>;
    const m = src.motion && typeof src.motion === 'object' ? src.motion : {};
    const motion = { ...base.motion };
    for (const key of Object.keys(motion) as (keyof SpriteMotionSettings)[]) {
        if (typeof m[key] === 'boolean') motion[key] = m[key];
    }
    const a = src.actions && typeof src.actions === 'object' ? src.actions : {};
    const w = a.words && typeof a.words === 'object' ? a.words : {};
    const words = defaultActionWords();
    for (const kind of SPRITE_ACTION_KINDS) {
        if (Array.isArray(w[kind])) words[kind] = parseWordList(w[kind].map((x: unknown) => String(x ?? '')).join(','));
    }
    const y = src.symbols && typeof src.symbols === 'object' ? src.symbols : {};
    const yw = y.words && typeof y.words === 'object' ? y.words : {};
    const symbolWords = defaultSymbolWords();
    // 用户清空的词表保持为空（旧版「显式空词表保持为空」）
    for (const kind of MANGA_SYMBOL_KINDS) {
        if (Array.isArray(yw[kind])) symbolWords[kind] = parseWordList(yw[kind].map((x: unknown) => String(x ?? '')).join(','));
    }
    return {
        motion,
        actions: { enabled: typeof a.enabled === 'boolean' ? a.enabled : base.actions.enabled, words },
        symbols: { enabled: typeof y.enabled === 'boolean' ? y.enabled : base.symbols.enabled, words: symbolWords },
        plantFeet: src.plantFeet !== false,
    };
}

// ===== 亮度分级 =====

export type SpriteTier = 'speaker' | 'called' | 'cast';

/** 写进 --igs-sprite-dim 的滤镜（皮肤的 filter 链里会带上这个变量） */
export const SPRITE_TIER_FILTER: Readonly<Record<SpriteTier, string>> = Object.freeze({
    speaker: 'brightness(1) saturate(1)',
    called: 'brightness(0.86) saturate(0.9)',
    cast: 'brightness(0.72) saturate(0.8)',
});

/** 点名只认 2 个字以上的名字或别名（同旧版 CALLED_CAST_MIN_LENGTH），免得单字误中 */
export const CALLED_MIN_LENGTH = 2;

export function isCalled(text: string, names: readonly string[]): boolean {
    const body = String(text ?? '');
    if (!body) return false;
    return names.some((n) => {
        const name = String(n ?? '').trim();
        return name.length >= CALLED_MIN_LENGTH && body.includes(name);
    });
}

/**
 * 亮度档：本页说话人最亮；本页正文点到名字（或别名）的陪衬亮一档；其余陪衬最暗。
 * 旁白页没有说话人，所有人按陪衬算（点名照常）。
 */
export function spriteTier(actor: string, speaker: string | null, text: string, aliases: readonly string[] = []): SpriteTier {
    if (speaker && actor === speaker) return 'speaker';
    return isCalled(text, [actor, ...aliases]) ? 'called' : 'cast';
}

// ===== 情绪动作 =====

export interface SpriteMotionSpec {
    duration: number;
    easing: string;
    frames: string[];
    fill?: 'forwards';
}

/** 关键帧同旧版 SPRITE_ACTION_FRAMES；一律 composite:'add' 叠在呼吸上 */
export const SPRITE_ACTION_FRAMES: Readonly<Record<SpriteActionKind, SpriteMotionSpec>> = Object.freeze({
    hop: { duration: 720, easing: 'ease-out', frames: ['translate(0,0)', 'translate(0,-2.4%)', 'translate(0,0)', 'translate(0,-1.4%)', 'translate(0,0)'] },
    recoil: { duration: 560, easing: 'cubic-bezier(.2,.8,.3,1)', frames: ['translate(0,0) rotate(0deg)', 'translate(0,-0.8%) rotate(-1.6deg) scale(.985)', 'translate(0,0) rotate(0deg)'] },
    sink: { duration: 760, easing: 'cubic-bezier(.3,.6,.3,1)', frames: ['translate(0,0)', 'translate(0,1.8%)'], fill: 'forwards' },
    sway: { duration: 1300, easing: 'ease-in-out', frames: ['rotate(0deg)', 'rotate(-1.6deg)', 'rotate(1.5deg)', 'rotate(-0.8deg)', 'rotate(0deg)'] },
    lunge: { duration: 460, easing: 'cubic-bezier(.3,.9,.3,1)', frames: ['translate(0,0) scale(1)', 'translate(0,1%) scale(1.045)', 'translate(0,0) scale(1)'] },
    nod: { duration: 700, easing: 'ease-in-out', frames: ['translate(0,0)', 'translate(0,0.9%)', 'translate(0,0)', 'translate(0,0.55%)', 'translate(0,0)'] },
    shake: { duration: 700, easing: 'ease-in-out', frames: ['rotate(0deg)', 'rotate(-1.2deg)', 'rotate(1.2deg)', 'rotate(-0.6deg)', 'rotate(0deg)'] },
    tremble: {
        duration: 520,
        easing: 'linear',
        frames: ['translate(0,0)', 'translate(0.3%,0)', 'translate(-0.3%,0)', 'translate(0.3%,0)', 'translate(-0.3%,0)', 'translate(0.3%,0)', 'translate(-0.3%,0)', 'translate(0,0)'],
    },
    retreat: { duration: 620, easing: 'ease-out', frames: ['translate(0,0) scale(1)', 'translate(0,0.6%) scale(.97)', 'translate(0,0) scale(1)'] },
});

export const SPEAK_BOUNCE: SpriteMotionSpec = Object.freeze({ duration: 280, easing: 'ease-out', frames: ['translate(0,0)', 'translate(0,-1.1%)', 'translate(0,0)'] });

/**
 * 情绪词 → 动作：先看词本身在不在某张词表里；不在就归到情绪组（mood-groups，同图包表情槽匹配），
 * 再看组名在不在词表里（例：「欣喜」→ 组「喜悦」→ hop）。都不中返回 null。
 */
export function resolveSpriteAction(
    mood: string,
    words: Readonly<Record<SpriteActionKind, readonly string[]>>,
    groups: readonly LabelGroup[] = DEFAULT_MOOD_GROUPS,
): SpriteActionKind | null {
    const word = String(mood ?? '').trim();
    if (!word) return null;
    for (const kind of SPRITE_ACTION_KINDS) if (words[kind]?.includes(word)) return kind;
    const group = resolveGroup(word, groups);
    if (!group || group === word) return null;
    for (const kind of SPRITE_ACTION_KINDS) if (words[kind]?.includes(group)) return kind;
    return null;
}

// ===== 翻页时说话人该播什么 =====

export interface PageCueInput {
    /** 本页说话人（台词 / 独白页才有） */
    speaker: string | null;
    kind: 'say' | 'thought' | 'other';
    mood: string;
    /** 说话人是不是本页刚上场（刚上场的已经有入场动画，不再轻弹） */
    entered: boolean;
}

export type PageCue = { type: 'action'; kind: SpriteActionKind } | { type: 'bounce' } | null;

/** 情绪动作优先于说话轻弹；轻弹只在台词页（独白不弹）、说话人不是刚上场时 */
export function pageCue(input: PageCueInput, settings: SpriteSettings): PageCue {
    if (!input.speaker || input.kind === 'other') return null;
    if (settings.actions.enabled) {
        const kind = resolveSpriteAction(input.mood, settings.actions.words);
        if (kind) return { type: 'action', kind };
    }
    if (settings.motion.speakBounce && input.kind === 'say' && !input.entered) return { type: 'bounce' };
    return null;
}

// ===== 呼吸错相、入场方向、陪衬朝向 =====

/** FNV-1a：同一个名字每次得到同一个呼吸周期与延迟 */
function hash(text: string): number {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
}

export const SPEAKER_BREATHE_S = 4.6;

/** 陪衬呼吸：周期 4.8～5.8s、延迟 0～2s，按名字错开（同旧版 castBreathePhase） */
export function castBreathePhase(name: string): { period: number; delay: number } {
    const h = hash(String(name ?? ''));
    return { period: Math.round((4.8 + ((h & 0xffff) / 0xffff)) * 100) / 100, delay: Math.round((((h >>> 16) & 0xffff) / 0xffff) * 2 * 100) / 100 };
}

/** 横向位置（0–100，立绘中心占舞台宽的百分比）→ 入场侧：>55 从右、<45 从左、中间从下 */
export function entranceSide(posX: number): -1 | 0 | 1 {
    if (posX > 55) return 1;
    if (posX < 45) return -1;
    return 0;
}

export const ENTER_MS = 460;
export const EXIT_MS = 380;
export const HANDOFF_MS = 260;
/** 走位（P7）：有人进出或换位时，留在台上的人平移到新席位的时长（同旧版 CAST_MOVE_MS） */
export const MOVE_MS = 420;

/** 入场 / 退场的位移关键帧（叠加用） */
export function entranceFrames(side: -1 | 0 | 1, entering: boolean): string[] {
    const offset = side ? `translate(${side * (entering ? 3 : 2.5)}%,0)` : `translate(0,${entering ? 1.6 : 1.2}%)`;
    return entering ? [offset, 'translate(0,0)'] : ['translate(0,0)', offset];
}

export const LEAN_DEG = 0.8;

/** 陪衬朝说话人微倾：说话人在右就向右倾（顺时针）。说话人自己、看不出方向时不倾 */
export function leanDeg(selfX: number, speakerX: number | null): number {
    if (speakerX == null || speakerX === selfX) return 0;
    return speakerX > selfX ? LEAN_DEG : -LEAN_DEG;
}

// ===== 贴脚与头位（同一次读像素，ui/sprite-probe.ts） =====

export const FEET_PROBE_W = 48;
export const FEET_ALPHA_MIN = 40;

/** 头位：相对原图宽高的头部中心 x、头顶 top（相对图高）、头宽 w（相对图宽） */
export interface SpriteHead { x: number; top: number; w: number }
/** 探测不到时的头位（旧版 fx-anchor.js:12 FALLBACK_HEAD） */
export const FALLBACK_HEAD: SpriteHead = Object.freeze({ x: 0.5, top: 0.04, w: 0.3 });

function solidRow(data: ArrayLike<number>, w: number, y: number): boolean {
    let n = 0;
    for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3]! > FEET_ALPHA_MIN && ++n >= 2) return true;
    return false;
}

/**
 * 头位探测（旧版 fx-anchor.js:206-234 scanHeadFromAlpha）：从上往下第一行「alpha > 40 的像素至少 2 个」是头顶，
 * 往下 22% 图宽的一段里不透明列的范围是头宽与头部中心。整幅不透明（没抠图）或全透明时返回 null。
 */
export function headFromAlpha(data: ArrayLike<number>, w: number, h: number): SpriteHead | null {
    if (!(w > 0) || !(h > 0) || data.length < w * h * 4) return null;
    let top = -1;
    for (let y = 0; y < h && top < 0; y++) if (solidRow(data, w, y)) top = y;
    if (top < 0) return null;
    const band = Math.max(2, Math.round(w * 0.22));
    let minX = w;
    let maxX = -1;
    for (let y = top; y < Math.min(h, top + band); y++) {
        for (let x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3]! <= FEET_ALPHA_MIN) continue;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
        }
    }
    const width = (maxX - minX + 1) / w;
    if (top === 0 && width > 0.95) return null;
    return { x: (minX + maxX + 1) / 2 / w, top: top / h, w: Math.min(0.6, Math.max(0.08, width)) };
}
/** 底部透明边超过这个比例就当作扫错了，不挪（防止整张半透明的图被拉下去） */
export const FEET_MAX_GAP = 0.35;

/**
 * 从下往上找第一行「alpha > 40 的像素至少 2 个」，返回该行下沿占图高的比例（1 = 没有底部透明边）。
 * data 是 RGBA（getImageData 的 data），w / h 是探测画布尺寸。整张都透明时返回 null。
 */
export function feetFromAlpha(data: ArrayLike<number>, w: number, h: number): number | null {
    if (!(w > 0) || !(h > 0) || data.length < w * h * 4) return null;
    for (let y = h - 1; y >= 0; y--) if (solidRow(data, w, y)) return (y + 1) / h;
    return null;
}

/** 脚底比例 → 立绘要往下挪的比例（相对立绘自身高度）；超过上限或无效时不挪 */
export function feetGap(feet: number | null): number {
    if (feet == null || !Number.isFinite(feet)) return 0;
    const gap = 1 - feet;
    return gap > 0 && gap <= FEET_MAX_GAP ? Math.round(gap * 10000) / 10000 : 0;
}
