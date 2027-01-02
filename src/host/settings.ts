// 全局设置：存于 extension_settings.stgal，经 saveSettingsDebounced 持久化。
// 仅存小体积配置；按聊天的演出状态在 state/（chat_metadata），大二进制在 assets/。
import type { Host } from '@/host/context';
import { defaultTheme, normalizeTheme, type ThemeSettings } from '@/theme/theme';
import { defaultNaiSettings, type NaiSettings } from '@/draw/nai';
import type { ChannelPreference } from '@/draw/service';
import { DEFAULT_MOODS, MOOD_LABELS, normalizeDna, type SpriteDna } from '@/studio/dna';
import { defaultStatsConfig, normalizeStatsConfig, type StatsConfig } from '@/modules/stats/model';
import { defaultShopConfig, normalizeShopConfig, type ShopConfig } from '@/modules/stats/shop';
import { normalizeLive2dSettings, type Live2dSettings } from '@/modules/live2d/model';
import { defaultToolbarSettings, normalizeToolbarSettings, type ToolbarSettings } from '@/ui/toolbar/model';
import { defaultSpriteSettings, normalizeSpriteSettings, type SpriteSettings } from '@/stage/sprite-direction';
import { defaultSceneSettings, normalizeSceneSettings, type SceneSettings } from '@/stage/scene-direction';
import { defaultChoiceSettings, normalizeChoiceSettings, type ChoiceSettings } from '@/stage/choices';
import { DEFAULT_WORLDVIEW, normalizeWorldview, type WorldviewId } from '@/stage/worldview';
import { normalizeWindowMode, DEFAULT_WINDOW_MODE, type WindowMode } from '@/ui/window/model';
import { DENSITY_DEFAULT, VEIL_DEFAULT, normalizeLogChoice, normalizePercent, normalizePerTap, type LOG_CHOICES } from '@/reading/log-batch';
import { normalizeAdjustMap, type AvatarAdjustMap } from '@/stage/avatar-frame';
import { defaultSoundSettings, normalizeSoundSettings, type SoundSettings } from '@/sound/settings';

export const SETTINGS_KEY = 'stgal';

import { frameMap, normalizeEdges, normalizePlayer, type FrameEdges, type PlayerFrame } from '@/stage/framing';

export const HOME_STYLES = {
    european: '典雅欧式', tactical: '经典机能', magazine: '时尚画报 · 浅', 'magazine-dark': '时尚画报 · 暗',
    poster: '先锋画刊', literary: '日系文艺', orbit: '科幻机能 · 轨道',
    moon: '古风水墨 · 月笺',
} as const;
export type HomeStyle = keyof typeof HOME_STYLES;

export interface ReaderSettings {
    frames: Record<string, PlayerFrame>;
    edges: FrameEdges;
    window: WindowMode;
    /** 纵向阅读每次出几页（1 = 旧版「连续播放」关） */
    perTap: number;
    /** 窄屏自动纵向（旧版 logReader.on）：舞台宽 ≤ 640 时用纵向，宽了回到用户选的布局 */
    autoHome: boolean;
    homeStyle: HomeStyle;
    autoLog: boolean;
    /** 纵向底纱高度（占画面高 %）与浓度（不透明度 %），取 LOG_PERCENTS */
    veil: number;
    density: number;
    /** 纵向阅读外观（P11，默认值同旧版 log-reader-settings.js:62-76）：User 行出头像、User 行位置、头像样式、名字后的情绪胶囊与大小、页码进度条、离边 */
    userAvatar: boolean;
    userSide: (typeof LOG_CHOICES.userSide)[number];
    avatarStyle: (typeof LOG_CHOICES.avatarStyle)[number];
    chip: boolean;
    moodSize: (typeof LOG_CHOICES.moodSize)[number];
    scrubber: boolean;
    edge: (typeof LOG_CHOICES.edge)[number];
    /** 头像旁的漫画情绪符号（P15，默认播一遍；还要「演出」分区的情绪符号开着） */
    emotion: (typeof LOG_CHOICES.emotion)[number];
    /** 工具栏「调整立绘」手调的头像取景（P15）：键与取景规则见 stage/avatar-frame.ts */
    adjust: AvatarAdjustMap;
}

export interface StGalSettings {
    version: 1;
    /** 总开关：关闭时不注入任何提示词、停用全部可选模块、不自动出图、不能打开演出 */
    enabled: boolean;
    /** 入口配置 */
    entry: {
        /** 在魔法棒菜单显示入口 */
        wand: boolean;
        /** 在快速回复（QR）栏显示 ST-Gal 按钮 */
        qr: boolean;
    };
    /** 手动选的世界观（P12）：角色卡与图包清单都没写时生效（stage/worldview.ts 的 resolveWorldview） */
    worldview: WorldviewId;
    /** 默认背景包（P12，assets/default-backgrounds.ts）：素材设置里「加入默认背景」后为 true，排在用户图包之后参与背景匹配 */
    defaultBackgrounds: boolean;
    /** 演出布局：adv | nvl | log（log = 纵向阅读，P8 起取代原日志） */
    layout: 'adv' | 'nvl' | 'log';
    /** 阅读与窗口（P8）：演出窗口（ui/window/model.ts 的 WINDOW_MODES）与纵向阅读。浮窗位置与大小存本机，不在这里 */
    reader: ReaderSettings;
    /** 可选模块开关（M5+ 实装，开启才动态加载对应 chunk） */
    modules: Record<string, boolean>;
    /** 演出标签提示词注入 */
    prompt: {
        enabled: boolean;
        /** 聊天内注入深度（0 = 最新一条之后） */
        depth: number;
    };
    /** 主题与外观 */
    theme: ThemeSettings;
    /** 演出工具栏：按钮分布、快捷栏、固定、隐藏、排序（设置界面在 L6） */
    toolbar: ToolbarSettings;
    /** 立绘呈现（P3）：立绘活动、情绪动作、贴脚；档位只是一次性改这些开关的快捷方式，不单独存 */
    sprite: SpriteSettings;
    /** 背景转场与过场标题卡（P5）：和 sprite 共用「演出」分区的档位，档位同样不单独存 */
    scene: SceneSettings;
    /** 音效（P16）：总开关、总音量、演出 / 界面 / 打字三类；出口在 sound/sfx.ts，演出档位同时切演出与界面音效 */
    sound: SoundSettings;
    /** 选项按钮（P6）：正文兜底、点击后发送或只填入、字号 */
    choices: ChoiceSettings;
    draw: {
        channel: ChannelPreference;
        width: number;
        height: number;
        nai: NaiSettings;
    };
    /** 实时 CG */
    cg: {
        /** 新消息到达时自动为 [igs-img:N] 出图（会消耗调用次数，默认关） */
        auto: boolean;
        width: number;
        height: number;
        negativePrompt: string;
    };
    /** 立绘工坊 */
    studio: {
        dna: SpriteDna[];
        moods: string[];
        cutout: boolean;
        tolerance: number;
        /** 差分图生图强度：越大表情变化越明显，但越容易偏离底图 */
        strength: number;
    };
    /** 可选模块「场景 BGM」的播放选项 */
    bgm: {
        /** 0–1 */
        volume: number;
        muted: boolean;
        /** 页面切到后台时暂停 */
        foregroundOnly: boolean;
    };
    /** 可选模块「数值、货币与背包」的数值条与货币配置 */
    stats: StatsConfig;
    /** 可选模块「随身系统」的商城、奖池与兑换配置 */
    shop: ShopConfig;
    /** 可选模块「Live2D 立绘」的运行库地址与角色绑定 */
    live2d: Live2dSettings;
}

export function defaultSettings(): StGalSettings {
    return {
        version: 1,
        enabled: true,
        entry: { wand: true, qr: true },
        worldview: DEFAULT_WORLDVIEW,
        defaultBackgrounds: false,
        layout: 'adv',
        reader: normalizeReader({ window: DEFAULT_WINDOW_MODE }),
        modules: {},
        prompt: { enabled: true, depth: 1 },
        theme: defaultTheme(),
        toolbar: defaultToolbarSettings(),
        sprite: defaultSpriteSettings(),
        scene: defaultSceneSettings(),
        sound: defaultSoundSettings(),
        choices: defaultChoiceSettings(),
        draw: { channel: 'auto', width: 832, height: 1216, nai: defaultNaiSettings() },
        cg: { auto: false, width: 1216, height: 832, negativePrompt: DEFAULT_CG_NEGATIVE },
        studio: { dna: [], moods: [...DEFAULT_MOODS], cutout: true, tolerance: 40, strength: 0.5 },
        bgm: { volume: 0.6, muted: false, foregroundOnly: true },
        stats: defaultStatsConfig(),
        shop: defaultShopConfig(),
        live2d: normalizeLive2dSettings(null),
    };
}

/** 读取并补全设置（就地规范化，保证引用稳定可直接修改后 save） */
export function ensureSettings(host: Host): StGalSettings {
    const all = host.ctx().extensionSettings;
    const raw = (all[SETTINGS_KEY] ?? {}) as Partial<StGalSettings>;
    const normalized = normalizeSettings(raw);
    all[SETTINGS_KEY] = normalized;
    return normalized;
}

/** 纯函数：把任意历史版本/残缺数据规范化为当前结构 */
export function normalizeSettings(raw: Partial<StGalSettings> | null | undefined): StGalSettings {
    const base = defaultSettings();
    if (!raw || typeof raw !== 'object') return base;
    const entry = raw.entry && typeof raw.entry === 'object' ? raw.entry : {};
    return {
        version: 1,
        enabled: raw.enabled !== false,
        entry: { wand: (entry as { wand?: unknown }).wand !== false, qr: (entry as { qr?: unknown }).qr !== false },
        worldview: normalizeWorldview(raw.worldview),
        defaultBackgrounds: raw.defaultBackgrounds === true,
        layout: raw.layout === 'nvl' || raw.layout === 'log' ? raw.layout : 'adv',
        reader: normalizeReader(raw.reader),
        modules: raw.modules && typeof raw.modules === 'object' ? { ...raw.modules } : {},
        prompt: normalizePrompt(raw.prompt),
        theme: normalizeTheme(raw.theme),
        toolbar: normalizeToolbarSettings(raw.toolbar),
        sprite: normalizeSpriteSettings(raw.sprite),
        scene: normalizeSceneSettings(raw.scene),
        sound: normalizeSoundSettings(raw.sound),
        choices: normalizeChoiceSettings(raw.choices),
        draw: normalizeDraw(raw.draw),
        cg: normalizeCg(raw.cg),
        studio: normalizeStudio(raw.studio),
        bgm: normalizeBgm(raw.bgm),
        stats: normalizeStatsConfig(raw.stats),
        shop: normalizeShopConfig(raw.shop),
        live2d: normalizeLive2dSettings(raw.live2d),
    };
}

function normalizeReader(raw: unknown): ReaderSettings {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    return {
        window: normalizeWindowMode(src.window),
        perTap: normalizePerTap(src.perTap),
        autoHome: src.autoHome !== false,
        homeStyle: (Object.keys(HOME_STYLES) as HomeStyle[]).find(id => id === src.homeStyle) ?? 'european',
        autoLog: src.autoLog === true,
        veil: normalizePercent(src.veil, VEIL_DEFAULT),
        density: normalizePercent(src.density, DENSITY_DEFAULT),
        userAvatar: src.userAvatar !== false,
        userSide: normalizeLogChoice('userSide', src.userSide),
        avatarStyle: normalizeLogChoice('avatarStyle', src.avatarStyle),
        chip: src.chip !== false,
        moodSize: normalizeLogChoice('moodSize', src.moodSize),
        scrubber: src.scrubber === true,
        edge: normalizeLogChoice('edge', src.edge),
        emotion: normalizeLogChoice('emotion', src.emotion),
        adjust: normalizeAdjustMap(src.adjust),
        frames: frameMap(src.frames, normalizePlayer),
        edges: normalizeEdges(src.edges),
    };
}

function normalizeBgm(raw: unknown): StGalSettings['bgm'] {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    const volume = Math.round(Number(src.volume) * 100) / 100;
    return {
        volume: Number.isFinite(volume) && volume >= 0 && volume <= 1 ? volume : 0.6,
        muted: src.muted === true,
        foregroundOnly: src.foregroundOnly !== false,
    };
}

function normalizeStudio(raw: unknown): StGalSettings['studio'] {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    const dna: SpriteDna[] = [];
    for (const item of Array.isArray(src.dna) ? src.dna : []) {
        const d = normalizeDna(item);
        if (d && !dna.some((x) => x.name === d.name && x.outfit === d.outfit)) dna.push(d);
    }
    const moods = Array.isArray(src.moods) ? src.moods.filter((m): m is string => typeof m === 'string' && MOOD_LABELS.includes(m)) : [...DEFAULT_MOODS];
    const tol = Math.round(Number(src.tolerance));
    const strength = Math.round(Number(src.strength) * 100) / 100;
    return {
        dna,
        moods: moods.length ? [...new Set(moods)] : [...DEFAULT_MOODS],
        cutout: src.cutout !== false,
        tolerance: Number.isFinite(tol) && tol >= 0 && tol <= 160 ? tol : 40,
        strength: Number.isFinite(strength) && strength >= 0.1 && strength <= 0.9 ? strength : 0.5,
    };
}

const DEFAULT_CG_NEGATIVE = 'lowres, bad anatomy, bad hands, text, watermark, signature';

function normalizeCg(raw: unknown): StGalSettings['cg'] {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    return {
        auto: src.auto === true,
        width: size(src.width, 1216),
        height: size(src.height, 832),
        negativePrompt: typeof src.negativePrompt === 'string' ? src.negativePrompt.slice(0, 2000) : DEFAULT_CG_NEGATIVE,
    };
}

const CHANNELS: readonly ChannelPreference[] = ['auto', 'xiaobaix', 'nai'];

/** NAI 尺寸须为 64 的倍数 */
function size(v: unknown, fallback: number): number {
    const n = Math.round(Number(v) / 64) * 64;
    return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : fallback;
}

function normalizeDraw(raw: unknown): StGalSettings['draw'] {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, any>) : {};
    const nai = src.nai && typeof src.nai === 'object' ? src.nai : {};
    const base = defaultNaiSettings();
    const str = (v: unknown, d: string) => (typeof v === 'string' && v.trim() ? v.trim() : d);
    const num = (v: unknown, d: number, min: number, max: number) => {
        const n = Number(v);
        return Number.isFinite(n) && n >= min && n <= max ? n : d;
    };
    return {
        channel: CHANNELS.includes(src.channel) ? src.channel : 'auto',
        width: size(src.width, 832),
        height: size(src.height, 1216),
        nai: {
            endpoint: str(nai.endpoint, base.endpoint).replace(/\/+$/, ''),
            key: typeof nai.key === 'string' ? nai.key.trim() : '',
            model: str(nai.model, base.model),
            steps: Math.round(num(nai.steps, base.steps, 1, 50)),
            scale: num(nai.scale, base.scale, 0, 10),
            sampler: str(nai.sampler, base.sampler),
            noiseSchedule: str(nai.noiseSchedule, base.noiseSchedule),
        },
    };
}

function normalizePrompt(raw: unknown): StGalSettings['prompt'] {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    const depth = Number(src.depth);
    return {
        enabled: src.enabled !== false,
        depth: Number.isInteger(depth) && depth >= 0 && depth <= 100 ? depth : 1,
    };
}

export function saveSettings(host: Host): void {
    host.ctx().saveSettingsDebounced();
}
