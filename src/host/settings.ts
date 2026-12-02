// 全局设置：存于 extension_settings.stgal，经 saveSettingsDebounced 持久化。
// 仅存小体积配置；按聊天的演出状态在 state/（chat_metadata），大二进制在 assets/。
import type { Host } from '@/host/context';

export const SETTINGS_KEY = 'stgal';

export interface StGalSettings {
    version: 1;
    /** 入口配置 */
    entry: {
        /** 在魔法棒菜单显示入口 */
        wand: boolean;
    };
    /** 演出布局：adv | nvl | log（M2 实装） */
    layout: 'adv' | 'nvl' | 'log';
    /** 可选模块开关（M5+ 实装，开启才动态加载对应 chunk） */
    modules: Record<string, boolean>;
}

export function defaultSettings(): StGalSettings {
    return {
        version: 1,
        entry: { wand: true },
        layout: 'adv',
        modules: {},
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
        entry: { wand: (entry as { wand?: unknown }).wand !== false },
        layout: raw.layout === 'nvl' || raw.layout === 'log' ? raw.layout : 'adv',
        modules: raw.modules && typeof raw.modules === 'object' ? { ...raw.modules } : {},
    };
}

export function saveSettings(host: Host): void {
    host.ctx().saveSettingsDebounced();
}
