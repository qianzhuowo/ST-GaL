// 设置面板里的「外观」分区：主题预设、强调色、字号、对话框不透明度、立绘高度、自定义 CSS。
// 修改即时生效（全局 <style>，阅读器打开时也能实时预览）。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { THEME_PRESETS, applyTheme, normalizeTheme, type ThemePresetId } from '@/theme/theme';

function esc(text: string): string {
    return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function themeControlsHtml(settings: StGalSettings): string {
    const t = settings.theme;
    const accent = t.accent || THEME_PRESETS[t.preset].accent;
    const options = (Object.keys(THEME_PRESETS) as ThemePresetId[])
        .map((id) => `<option value="${id}" ${id === t.preset ? 'selected' : ''}>${THEME_PRESETS[id].label}</option>`)
        .join('');
    return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>主题</span>
            <select class="text_pole" data-stgal-theme="preset">${options}</select>
        </div>
        <div class="stgal-settings-row">
            <span>强调色</span>
            <input type="color" data-stgal-theme="accent" value="${accent}">
            <button type="button" class="menu_button" data-stgal-theme="accent-reset" title="恢复预设强调色">重置</button>
        </div>
        <div class="stgal-settings-row">
            <span>文字大小</span>
            <input type="range" min="0.8" max="1.6" step="0.05" data-stgal-theme="fontScale" value="${t.fontScale}">
            <span data-stgal-theme-out="fontScale">${Math.round(t.fontScale * 100)}%</span>
        </div>
        <div class="stgal-settings-row">
            <span>对话框不透明度</span>
            <input type="range" min="0.3" max="1" step="0.02" data-stgal-theme="dialogOpacity" value="${t.dialogOpacity}">
            <span data-stgal-theme-out="dialogOpacity">${Math.round(t.dialogOpacity * 100)}%</span>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${t.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${t.spriteHeight}%</span>
        </div>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${esc(t.customCss)}</textarea>
        </details>
    `;
}

export function bindThemeControls(root: HTMLElement, host: Host, settings: StGalSettings): void {
    const commit = (patch: Partial<StGalSettings['theme']>) => {
        settings.theme = normalizeTheme({ ...settings.theme, ...patch });
        applyTheme(settings.theme);
        saveSettings(host);
    };
    const field = <T extends HTMLElement>(key: string) => root.querySelector<T>(`[data-stgal-theme="${key}"]`)!;
    const out = (key: string, text: string) => {
        const el = root.querySelector(`[data-stgal-theme-out="${key}"]`);
        if (el) el.textContent = text;
    };

    const accentInput = field<HTMLInputElement>('accent');
    field<HTMLSelectElement>('preset').addEventListener('change', (e) => {
        commit({ preset: (e.target as HTMLSelectElement).value as ThemePresetId });
        if (!settings.theme.accent) accentInput.value = THEME_PRESETS[settings.theme.preset].accent;
    });
    accentInput.addEventListener('input', () => commit({ accent: accentInput.value }));
    field<HTMLButtonElement>('accent-reset').addEventListener('click', () => {
        commit({ accent: '' });
        accentInput.value = THEME_PRESETS[settings.theme.preset].accent;
    });
    field<HTMLInputElement>('fontScale').addEventListener('input', (e) => {
        commit({ fontScale: Number((e.target as HTMLInputElement).value) });
        out('fontScale', `${Math.round(settings.theme.fontScale * 100)}%`);
    });
    field<HTMLInputElement>('dialogOpacity').addEventListener('input', (e) => {
        commit({ dialogOpacity: Number((e.target as HTMLInputElement).value) });
        out('dialogOpacity', `${Math.round(settings.theme.dialogOpacity * 100)}%`);
    });
    field<HTMLInputElement>('spriteHeight').addEventListener('input', (e) => {
        commit({ spriteHeight: Number((e.target as HTMLInputElement).value) });
        out('spriteHeight', `${settings.theme.spriteHeight}%`);
    });
    let cssTimer: ReturnType<typeof setTimeout> | null = null;
    field<HTMLTextAreaElement>('customCss').addEventListener('input', (e) => {
        const value = (e.target as HTMLTextAreaElement).value;
        if (cssTimer) clearTimeout(cssTimer);
        cssTimer = setTimeout(() => commit({ customCss: value }), 300);
    });
}
