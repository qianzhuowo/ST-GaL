// 音效设置与门控（P16）的纯逻辑：设置结构、默认值（照旧版）、档位、该不该出声 / 出多大声。
// 播放在 src/sound/sfx.ts；设置界面在 src/ui/stage-panel.ts 的「音效」组。出处见 docs/演出-音效.md。
import type { SpritePreset } from '@/stage/sprite-direction';
import { TYPING_VOICES, type TypingVoice } from '@/sound/cues';

export const SFX_CATEGORIES = ['fx', 'ui', 'typing'] as const;
/** fx 演出音效（物品、标题卡、冲击），ui 界面音效（翻页、选项、设置开合），typing 打字音 */
export type SfxCategory = (typeof SFX_CATEGORIES)[number];

export interface SfxChannel {
    enabled: boolean;
    /** 0–1 */
    volume: number;
}

export interface SoundSettings {
    /** 总开关：关掉后一切音效都不出声 */
    enabled: boolean;
    /** 总音量 0–1（旧版 audioMaster.volume）。只管音效，场景 BGM 有自己的音量（见 docs/演出-音效.md「和 BGM 的关系」） */
    volume: number;
    fx: SfxChannel;
    ui: SfxChannel;
    typing: SfxChannel & { dialogue: TypingVoice; narration: TypingVoice };
}

/** 默认同旧版：总音量 1；演出音效开 0.5（fx-settings.js:182-186）；界面音效关 0.4（ui-sfx.js:8）；打字音开 0.5，台词嘟嘟嘟、旁白键盘（typewriter-runtime.js:15-28） */
export function defaultSoundSettings(): SoundSettings {
    return {
        enabled: true,
        volume: 1,
        fx: { enabled: true, volume: 0.5 },
        ui: { enabled: false, volume: 0.4 },
        typing: { enabled: true, volume: 0.5, dialogue: 'dududu', narration: 'keyboard' },
    };
}

const obj = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' ? (v as Record<string, unknown>) : {});
const flag = (v: unknown, d: boolean) => (typeof v === 'boolean' ? v : d);
function level(v: unknown, d: number): number {
    if (v === null || v === '' || v === undefined) return d;
    const x = Math.round(Number(v) * 100) / 100;
    return Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : d;
}
const voice = (v: unknown, d: TypingVoice): TypingVoice => ((TYPING_VOICES as readonly unknown[]).includes(v) ? (v as TypingVoice) : d);

function channel(raw: unknown, base: SfxChannel): SfxChannel {
    const src = obj(raw);
    return { enabled: flag(src.enabled, base.enabled), volume: level(src.volume, base.volume) };
}

export function normalizeSoundSettings(raw: unknown): SoundSettings {
    const base = defaultSoundSettings();
    const src = obj(raw);
    const t = obj(src.typing);
    return {
        enabled: flag(src.enabled, base.enabled),
        volume: level(src.volume, base.volume),
        fx: channel(src.fx, base.fx),
        ui: channel(src.ui, base.ui),
        typing: { ...channel(t, base.typing), dialogue: voice(t.dialogue, base.typing.dialogue), narration: voice(t.narration, base.typing.narration) },
    };
}

/**
 * 档位（与立绘、转场共用「演出」分区那一组）：同旧版 performance-presets.js:30-32，演出音效、界面音效都是 tier 2——
 * 推荐、全开打开，轻量、全部关闭关掉。打字音不在档位里（旧版 performance-profile.js:28）。
 * 档位显示（stagePresetOf）只看画面那几项：音效开关有自己的组，同旧版「演出音效默认开、判断档位时不看它」（:69-72）。
 */
export function applySoundPreset(settings: SoundSettings, preset: SpritePreset): SoundSettings {
    const on = preset === 'recommended' || preset === 'full';
    return { ...settings, fx: { ...settings.fx, enabled: on }, ui: { ...settings.ui, enabled: on } };
}

/** 门控要看的环境：演出开着、页面在前台、系统没开减少动态效果 */
export interface SfxEnv {
    readerOpen: boolean;
    hidden: boolean;
    reducedMotion: boolean;
}

/** 这一类现在该用多大音量（总音量 × 分类音量）；0 = 不出声。唯一的门控，出口每次发声前都过这里 */
export function sfxVolume(settings: SoundSettings, category: SfxCategory, env: SfxEnv): number {
    if (!settings.enabled || !env.readerOpen || env.hidden || env.reducedMotion) return 0;
    const ch = settings[category];
    if (!ch.enabled) return 0;
    return settings.volume * ch.volume;
}
