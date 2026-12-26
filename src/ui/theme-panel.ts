// 设置面板里的「外观」分区：对话框皮肤（名称 + 一句话描述）、皮肤缩放、渐变黑幕参数、字体（名牌 / 正文，跟随皮肤或指定）、文字大小、立绘高度、自定义 CSS。
// 修改即时生效（受管 <style>，阅读器打开时也能实时预览）并保存设置。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { SKINS, getSkin } from '@/skins/catalog';
import { BUNDLED_FONTS } from '@/fonts/catalog';
import { FOLLOW_SKIN_FONT, applyTheme, normalizeTheme, type ThemeSettings } from '@/theme/theme';

function esc(text: string): string {
    return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

/** 字体下拉：跟随皮肤 + 随包字体（沿用旧版名牌 / 正文分开选、默认跟随皮肤的做法） */
function fontOptions(current: string): string {
    const opt = (value: string, label: string) => `<option value="${value}" ${value === current ? 'selected' : ''}>${esc(label)}</option>`;
    return opt(FOLLOW_SKIN_FONT, '跟随皮肤') + BUNDLED_FONTS.map((f) => opt(f.key, f.label)).join('');
}

export function themeControlsHtml(settings: StGalSettings): string {
    const t = settings.theme;
    const options = SKINS.map((s) => `<option value="${s.id}" ${s.id === t.skin ? 'selected' : ''}>${esc(s.name)}</option>`).join('');
    return `
        <b>字号与皮肤</b>
        <div class="stgal-settings-row">
            <span>文字大小</span>
            <input type="range" min="0.8" max="1.6" step="0.05" data-stgal-theme="fontScale" value="${t.fontScale}">
            <span data-stgal-theme-out="fontScale">${Math.round(t.fontScale * 100)}%</span>
        </div>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${options}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${esc(getSkin(t.skin).desc)}</div>
        <details><summary>字体、立绘高度与皮肤细节</summary>
        <div class="stgal-settings-row">
            <span>皮肤缩放</span>
            <input type="range" min="0.7" max="1.3" step="0.05" data-stgal-theme="skinScale" value="${t.skinScale}">
            <span data-stgal-theme-out="skinScale">${Math.round(t.skinScale * 100)}%</span>
        </div>
        <div class="stgal-settings-row" data-stgal-theme-veil ${t.skin === 'gradient-veil' ? '' : 'hidden'}>
            <span>黑幕</span>
            <input type="color" data-stgal-theme="veilColor" value="${t.veil.color}" title="黑幕颜色">
            <input type="range" min="20" max="90" step="1" data-stgal-theme="veilHeight" value="${t.veil.height}" title="黑幕高度">
            <input type="range" min="0" max="1" step="0.05" data-stgal-theme="veilOpacity" value="${t.veil.opacity}" title="黑幕浓度">
        </div>
        <div class="stgal-settings-row">
            <span>名牌字体</span>
            <select class="text_pole" data-stgal-theme="nameFont">${fontOptions(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${fontOptions(t.textFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${t.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${t.spriteHeight}%</span>
        </div>
        </details>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内，排在皮肤之后）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${esc(t.customCss)}</textarea>
        </details>
    `;
}

/** 外观设置的唯一写入口：设置面板与演出工具栏都走这里 */
export function commitTheme(host: Host, settings: StGalSettings, patch: Partial<ThemeSettings>): void {
    settings.theme = normalizeTheme({ ...settings.theme, ...patch });
    applyTheme(settings.theme);
    saveSettings(host);
}

export function bindThemeControls(root: HTMLElement, host: Host, settings: StGalSettings): void {
    const commit = (patch: Partial<ThemeSettings>) => commitTheme(host, settings, patch);
    const field = <T extends HTMLElement>(key: string) => root.querySelector<T>(`[data-stgal-theme="${key}"]`)!;
    const out = (key: string, text: string) => {
        const el = root.querySelector(`[data-stgal-theme-out="${key}"]`);
        if (el) el.textContent = text;
    };
    const range = (key: 'skinScale' | 'fontScale' | 'spriteHeight', label: (t: ThemeSettings) => string) => {
        field<HTMLInputElement>(key).addEventListener('input', (e) => {
            commit({ [key]: Number((e.target as HTMLInputElement).value) });
            out(key, label(settings.theme));
        });
    };

    field<HTMLSelectElement>('skin').addEventListener('change', (e) => {
        commit({ skin: (e.target as HTMLSelectElement).value });
        out('skinDesc', getSkin(settings.theme.skin).desc);
        root.querySelector<HTMLElement>('[data-stgal-theme-veil]')!.hidden = settings.theme.skin !== 'gradient-veil';
    });
    for (const key of ['nameFont', 'textFont'] as const) {
        field<HTMLSelectElement>(key).addEventListener('change', (e) => commit({ [key]: (e.target as HTMLSelectElement).value }));
    }
    range('skinScale', (t) => `${Math.round(t.skinScale * 100)}%`);
    range('fontScale', (t) => `${Math.round(t.fontScale * 100)}%`);
    range('spriteHeight', (t) => `${t.spriteHeight}%`);
    const veil = (key: 'color' | 'height' | 'opacity', name: string, numeric: boolean) => {
        field<HTMLInputElement>(name).addEventListener('input', (e) => {
            const v = (e.target as HTMLInputElement).value;
            commit({ veil: { ...settings.theme.veil, [key]: numeric ? Number(v) : v } });
        });
    };
    veil('color', 'veilColor', false);
    veil('height', 'veilHeight', true);
    veil('opacity', 'veilOpacity', true);
    let cssTimer: ReturnType<typeof setTimeout> | null = null;
    field<HTMLTextAreaElement>('customCss').addEventListener('input', (e) => {
        const value = (e.target as HTMLTextAreaElement).value;
        if (cssTimer) clearTimeout(cssTimer);
        cssTimer = setTimeout(() => commit({ customCss: value }), 300);
    });
}
