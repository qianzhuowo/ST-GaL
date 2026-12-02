// 主题：预设 + 用户覆盖 → 一组 CSS 变量，写入单个 <style id="stgal-theme">。
// 用户自定义 CSS 单独放在 <style id="stgal-user-css">（textContent 写入，不经 HTML 解析）。
// 所有变量挂在 #stgal-root 上，只影响 ST-GaL 自己的界面。

export interface ThemeSettings {
    preset: ThemePresetId;
    /** 强调色覆盖（#rrggbb；空 = 用预设） */
    accent: string;
    /** 文字缩放 0.8–1.6 */
    fontScale: number;
    /** 对话框不透明度 0.3–1 */
    dialogOpacity: number;
    /** ADV 立绘高度（舞台高度百分比）50–95 */
    spriteHeight: number;
    customCss: string;
}

export type ThemePresetId = 'night' | 'paper' | 'sakura' | 'ink';

interface Palette {
    label: string;
    bg: string;
    fg: string;
    bar: string;
    /** 舞台底（无背景图时） */
    stage: [string, string];
    logBg: string;
    /** 对话框底色 rgb */
    dialog: [number, number, number];
    accent: string;
    accentFg: string;
    /** 浅色主题：叠加层用黑色，深色主题用白色 */
    light: boolean;
}

export const THEME_PRESETS: Record<ThemePresetId, Palette> = {
    night: { label: '夜蓝', bg: '#1c1c22', fg: '#e8e8ef', bar: '#26262e', stage: ['#2a2a35', '#1a1a21'], logBg: '#17171d', dialog: [12, 12, 18], accent: '#4a6cf7', accentFg: '#ffffff', light: false },
    paper: { label: '纸白', bg: '#f6f3ee', fg: '#2b2723', bar: '#e9e4dc', stage: ['#efe9df', '#ddd5c8'], logBg: '#f2eee7', dialog: [255, 252, 246], accent: '#a0673b', accentFg: '#ffffff', light: true },
    sakura: { label: '樱粉', bg: '#2a1e26', fg: '#fbeaf1', bar: '#3a2833', stage: ['#4a3040', '#24181f'], logBg: '#22171d', dialog: [40, 22, 32], accent: '#ec7fa9', accentFg: '#2a0f1b', light: false },
    ink: { label: '墨黑', bg: '#101010', fg: '#e6e6e6', bar: '#1a1a1a', stage: ['#1c1c1c', '#0a0a0a'], logBg: '#0d0d0d', dialog: [0, 0, 0], accent: '#d9d9d9', accentFg: '#111111', light: false },
};

export function defaultTheme(): ThemeSettings {
    return { preset: 'night', accent: '', fontScale: 1, dialogOpacity: 0.88, spriteHeight: 78, customCss: '' };
}

const clamp = (v: unknown, min: number, max: number, fallback: number) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

export function normalizeTheme(raw: unknown): ThemeSettings {
    const base = defaultTheme();
    if (!raw || typeof raw !== 'object') return base;
    const src = raw as Record<string, unknown>;
    return {
        preset: typeof src.preset === 'string' && src.preset in THEME_PRESETS ? (src.preset as ThemePresetId) : base.preset,
        accent: typeof src.accent === 'string' && /^#[0-9a-f]{6}$/i.test(src.accent) ? src.accent.toLowerCase() : '',
        fontScale: clamp(src.fontScale, 0.8, 1.6, base.fontScale),
        dialogOpacity: clamp(src.dialogOpacity, 0.3, 1, base.dialogOpacity),
        spriteHeight: Math.round(clamp(src.spriteHeight, 50, 95, base.spriteHeight)),
        customCss: typeof src.customCss === 'string' ? src.customCss.slice(0, 50000) : '',
    };
}

function hexToRgb(hex: string): [number, number, number] {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** 纯函数：主题设置 → CSS 变量表 */
export function themeVariables(theme: ThemeSettings): Record<string, string> {
    const p = THEME_PRESETS[theme.preset];
    const accent = theme.accent || p.accent;
    const [ar, ag, ab] = hexToRgb(accent);
    const ov = p.light ? '0, 0, 0' : '255, 255, 255';
    const [dr, dg, db] = p.dialog;
    return {
        '--stgal-bg': p.bg,
        '--stgal-fg': p.fg,
        '--stgal-bar': p.bar,
        '--stgal-stage-bg': `linear-gradient(180deg, ${p.stage[0]} 0%, ${p.stage[1]} 100%)`,
        '--stgal-log-bg': p.logBg,
        '--stgal-overlay': 'rgba(0, 0, 0, 0.72)',
        '--stgal-shadow': 'rgba(0, 0, 0, 0.5)',
        '--stgal-line': `rgba(${ov}, 0.18)`,
        '--stgal-hover': `rgba(${ov}, 0.12)`,
        '--stgal-hover-soft': `rgba(${ov}, 0.06)`,
        '--stgal-placeholder': `rgba(${ov}, 0.07)`,
        '--stgal-chip': p.light ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.45)',
        '--stgal-dialog-bg': `rgba(${dr}, ${dg}, ${db}, ${theme.dialogOpacity})`,
        '--stgal-dialog-border': `rgba(${ov}, 0.1)`,
        '--stgal-accent': accent,
        '--stgal-accent-fg': p.accentFg,
        '--stgal-name-bg': `rgba(${ar}, ${ag}, ${ab}, 0.65)`,
        '--stgal-current': `rgba(${ar}, ${ag}, ${ab}, 0.18)`,
        '--stgal-font-scale': String(theme.fontScale),
        '--stgal-sprite-height': `${theme.spriteHeight}%`,
    };
}

export function themeCss(theme: ThemeSettings): string {
    const body = Object.entries(themeVariables(theme)).map(([k, v]) => `    ${k}: ${v};`).join('\n');
    return `#stgal-root {\n${body}\n}`;
}

function upsertStyle(id: string, css: string): void {
    let el = document.getElementById(id) as HTMLStyleElement | null;
    if (!el) {
        el = document.createElement('style');
        el.id = id;
        document.head.appendChild(el);
    }
    if (el.textContent !== css) el.textContent = css;
}

export function applyTheme(theme: ThemeSettings): void {
    upsertStyle('stgal-theme', themeCss(theme));
    upsertStyle('stgal-user-css', theme.customCss);
}
