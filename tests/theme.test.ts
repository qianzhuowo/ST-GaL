import { describe, expect, it } from 'vitest';
import { normalizeTheme, themeCss, themeVariables, defaultTheme } from '@/theme/theme';
import { normalizeSettings } from '@/host/settings';

describe('主题', () => {
    it('规范化：越界值钳制、非法预设/颜色回落', () => {
        const t = normalizeTheme({ preset: 'nope', accent: 'red', fontScale: 9, dialogOpacity: 0, spriteHeight: 10.4, customCss: 1 });
        expect(t).toEqual({ ...defaultTheme(), fontScale: 1.6, dialogOpacity: 0.3, spriteHeight: 50 });
    });

    it('强调色覆盖与对话框不透明度进入变量', () => {
        const vars = themeVariables(normalizeTheme({ preset: 'paper', accent: '#FF0000', dialogOpacity: 0.5 }));
        expect(vars['--stgal-accent']).toBe('#ff0000');
        expect(vars['--stgal-name-bg']).toBe('rgba(255, 0, 0, 0.65)');
        expect(vars['--stgal-dialog-bg']).toBe('rgba(255, 252, 246, 0.5)');
        // 浅色主题叠加层用黑
        expect(vars['--stgal-line']).toBe('rgba(0, 0, 0, 0.18)');
    });

    it('未覆盖强调色时用预设', () => {
        expect(themeVariables(normalizeTheme({ preset: 'sakura' }))['--stgal-accent']).toBe('#ec7fa9');
    });

    it('CSS 只作用于 #stgal-root', () => {
        expect(themeCss(defaultTheme())).toMatch(/^#stgal-root \{/);
    });

    it('旧版设置无 theme 字段时补默认', () => {
        expect(normalizeSettings({ layout: 'nvl' } as never).theme).toEqual(defaultTheme());
    });
});
