// 外观：皮肤（src/skins）+ 字体（跟随皮肤 / 指定随包字体）+ 文字大小 / 立绘高度 / 渐变黑幕参数 + 自定义 CSS。
// 三个受管 <style>，按顺序注入：
//   #stgal-theme     #stgal-root 上的配色变量（来自皮肤 palette）+ 用户指定字体的覆盖规则
//   #stgal-worldview 当前世界观的换皮（P12，applyWorldviewSkin），在皮肤之前
//   #stgal-skin      皮肤骨架 + 当前皮肤规则（作用域 = 演出舞台 SKIN_SCOPE）
//   #stgal-user-css  用户自定义 CSS（textContent 写入，不经 HTML 解析；始终在皮肤之后）
// 字体文件不在这里：applyTheme 只挑出用到的随包字体族，交给 src/fonts/loader 按需挂 <link>。
import { ref } from 'vue';
import { DEFAULT_SKIN_ID, baseSkinCss, getSkin, isSkinId, skinCss, worldviewCss } from '@/skins/catalog';
import type { WorldviewId } from '@/stage/worldview';
import { bundledFontsIn, getBundledFont } from '@/fonts/catalog';
import { ensureFonts } from '@/fonts/loader';

export interface GradientVeilSettings {
    /** #rrggbb */
    color: string;
    /** 占舞台高度百分比 20–90 */
    height: number;
    /** 0–1 */
    opacity: number;
}

export interface ThemeSettings {
    /** 对话框皮肤 id（未知回退 gradient-veil） */
    skin: string;
    /** 皮肤整体缩放 0.7–1.3（对话框、名牌尺寸） */
    skinScale: number;
    /** 渐变黑幕皮肤的黑幕参数 */
    veil: GradientVeilSettings;
    /** 文字缩放 0.8–1.6 */
    fontScale: number;
    /** ADV 立绘高度（舞台高度百分比）50–95 */
    spriteHeight: number;
    /** 名牌字体：'skin' 跟随皮肤，或随包字体 key（src/fonts/catalog.ts） */
    nameFont: string;
    /** 正文字体（含心里话、旁白）：同上 */
    textFont: string;
    customCss: string;
}

export const FOLLOW_SKIN_FONT = 'skin';

/** 皮肤规则的作用域：演出舞台节点（data-igs-dialog-skin 挂在它上面） */
export const SKIN_SCOPE = '#stgal-root .stgal-stage';

/** 旧版配色预设 → 皮肤（迁移用；night 是旧默认，映射到新默认皮肤） */
export const LEGACY_PRESET_SKIN: Readonly<Record<string, string>> = Object.freeze({
    night: 'gradient-veil',
    paper: 'warm-picturebook',
    sakura: 'magic-academy',
    ink: 'frosted-glass',
});

export function defaultTheme(): ThemeSettings {
    return {
        skin: DEFAULT_SKIN_ID,
        skinScale: 1,
        veil: { color: '#000000', height: 60, opacity: 0.85 },
        fontScale: 1,
        spriteHeight: 78,
        nameFont: FOLLOW_SKIN_FONT,
        textFont: FOLLOW_SKIN_FONT,
        customCss: '',
    };
}

const clamp = (v: unknown, min: number, max: number, fallback: number) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

function normalizeVeil(raw: unknown): GradientVeilSettings {
    const base = defaultTheme().veil;
    if (!raw || typeof raw !== 'object') return base;
    const src = raw as Record<string, unknown>;
    return {
        color: typeof src.color === 'string' && /^#[0-9a-f]{6}$/i.test(src.color) ? src.color.toLowerCase() : base.color,
        height: Math.round(clamp(src.height, 20, 90, base.height)),
        opacity: clamp(src.opacity, 0, 1, base.opacity),
    };
}

function resolveSkin(src: Record<string, unknown>): string {
    if (isSkinId(src.skin)) return src.skin;
    if (typeof src.preset === 'string' && src.preset in LEGACY_PRESET_SKIN) return LEGACY_PRESET_SKIN[src.preset]!;
    return DEFAULT_SKIN_ID;
}

export function normalizeTheme(raw: unknown): ThemeSettings {
    const base = defaultTheme();
    if (!raw || typeof raw !== 'object') return base;
    const src = raw as Record<string, unknown>;
    return {
        skin: resolveSkin(src),
        skinScale: clamp(src.skinScale, 0.7, 1.3, base.skinScale),
        veil: normalizeVeil(src.veil),
        fontScale: clamp(src.fontScale, 0.8, 1.6, base.fontScale),
        spriteHeight: Math.round(clamp(src.spriteHeight, 50, 95, base.spriteHeight)),
        nameFont: getBundledFont(src.nameFont)?.key ?? FOLLOW_SKIN_FONT,
        textFont: getBundledFont(src.textFont)?.key ?? FOLLOW_SKIN_FONT,
        customCss: typeof src.customCss === 'string' ? src.customCss.slice(0, 50000) : '',
    };
}

function hexToRgb(hex: string): [number, number, number] {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** 纯函数：外观设置 → #stgal-root 上的 CSS 变量表 */
export function themeVariables(theme: ThemeSettings): Record<string, string> {
    const skin = getSkin(theme.skin);
    const p = skin.palette;
    const ov = skin.tone === 'light' ? '0, 0, 0' : '255, 255, 255';
    const [vr, vg, vb] = hexToRgb(theme.veil.color);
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
        '--stgal-chip': skin.tone === 'light' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.45)',
        '--stgal-accent': p.accent,
        '--stgal-accent-fg': p.accentFg,
        '--stgal-name-bg': p.nameBg,
        '--stgal-name-fg': p.nameFg,
        '--stgal-name-font': getBundledFont(theme.nameFont)?.stack ?? skin.typography.nameFont,
        '--stgal-text-font': getBundledFont(theme.textFont)?.stack ?? skin.typography.textFont,
        '--stgal-current': `color-mix(in srgb, ${p.accent} 18%, transparent)`,
        '--stgal-font-scale': String(theme.fontScale),
        '--stgal-sprite-height': `${theme.spriteHeight}%`,
        '--stgal-skin-scale': String(theme.skinScale),
        '--igs-gradient-veil-color': `rgba(${vr}, ${vg}, ${vb}, ${theme.veil.opacity})`,
        '--igs-gradient-veil-height': `${theme.veil.height}%`,
    };
}

/** 用户指定字体：盖过皮肤对名牌 / 正文（含心里话、旁白）的字体，皮肤里各种更具体的选择器也一并压住 */
export function fontOverrideCss(theme: ThemeSettings, scope: string = SKIN_SCOPE): string {
    const rules: string[] = [];
    const name = getBundledFont(theme.nameFont);
    const text = getBundledFont(theme.textFont);
    if (name) rules.push(`${scope}{--igs-name-font:${name.stack}!important;}`, `${scope} .igs-dialog .igs-speaker{font-family:${name.stack}!important;}`);
    if (text) rules.push(`${scope}{--igs-text-font:${text.stack}!important;}`, `${scope} .igs-dialog .igs-text{font-family:${text.stack}!important;}`);
    return rules.join('\n');
}

export function themeCss(theme: ThemeSettings): string {
    const body = Object.entries(themeVariables(theme)).map(([k, v]) => `    ${k}: ${v};`).join('\n');
    const fonts = fontOverrideCss(theme);
    return `#stgal-root {\n${body}\n}${fonts ? `\n${fonts}` : ''}`;
}

/** 当前皮肤的完整样式（骨架 + 皮肤），scope 默认是演出舞台 */
export function skinStyleText(skinId: string, scope: string = SKIN_SCOPE): string {
    return `${baseSkinCss(scope)}\n${skinCss(getSkin(skinId), scope)}`;
}

/** 当前生效的皮肤 id：演出舞台据此挂 data-igs-dialog-skin / data-igs-dread（设置面板与工具栏改动都经 applyTheme） */
export const activeSkinId = ref<string>(DEFAULT_SKIN_ID);

function upsertStyle(id: string, css: string): HTMLStyleElement {
    let el = document.getElementById(id) as HTMLStyleElement | null;
    if (!el) {
        el = document.createElement('style');
        el.id = id;
        document.head.appendChild(el);
    }
    if (el.textContent !== css) el.textContent = css;
    return el;
}

let appliedSkin = '';

export function applyTheme(theme: ThemeSettings): void {
    const skin = getSkin(theme.skin);
    const themeEl = upsertStyle('stgal-theme', themeCss(theme));
    // 皮肤 CSS 较大，只在换皮肤时重写
    const skinEl = appliedSkin === skin.id && document.getElementById('stgal-skin')
        ? (document.getElementById('stgal-skin') as HTMLStyleElement)
        : upsertStyle('stgal-skin', skinStyleText(skin.id));
    appliedSkin = skin.id;
    const userEl = upsertStyle('stgal-user-css', theme.customCss);
    // 自定义 CSS 必须排在皮肤之后
    if (skinEl.compareDocumentPosition(userEl) & Node.DOCUMENT_POSITION_PRECEDING) document.head.appendChild(userEl);
    // 字体：皮肤与用户指定用到的随包字体族补挂样式表（已挂的跳过；不等加载，回退字体先显示）
    ensureFonts(bundledFontsIn(`${themeEl.textContent}\n${skinEl.textContent}`));
    activeSkinId.value = skin.id;
}

/**
 * 世界观换皮（P12）：受管的 #stgal-worldview 只放当前世界观的规则，排在 #stgal-skin 之前（同级时皮肤写了的以皮肤为准）。
 * 演出壳在世界观变化时调用；用到的随包字体同样按需挂。
 */
export function applyWorldviewSkin(id: WorldviewId): void {
    const el = upsertStyle('stgal-worldview', worldviewCss(id, SKIN_SCOPE));
    const skinEl = document.getElementById('stgal-skin');
    if (skinEl && el.compareDocumentPosition(skinEl) & Node.DOCUMENT_POSITION_PRECEDING) document.head.insertBefore(el, skinEl);
    ensureFonts(bundledFontsIn(el.textContent ?? ''));
}
