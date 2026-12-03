import { describe, expect, it } from 'vitest';
import { LEGACY_PRESET_SKIN, defaultTheme, normalizeTheme, skinStyleText, themeCss, themeVariables } from '@/theme/theme';
import { normalizeSettings } from '@/host/settings';
import { DEFAULT_SKIN_ID, SKINS, getSkin, isSkinId } from '@/skins/catalog';

describe('外观设置', () => {
    it('规范化：越界值钳制、非法皮肤回落默认', () => {
        const t = normalizeTheme({ skin: 'nope', fontScale: 9, spriteHeight: 10.4, skinScale: 0, veil: { color: 'red', height: 999, opacity: -1 }, customCss: 1 });
        const d = defaultTheme();
        expect(t.skin).toBe(DEFAULT_SKIN_ID);
        expect(t.fontScale).toBe(1.6);
        expect(t.spriteHeight).toBe(50);
        expect(t.skinScale).toBe(0.7);
        expect(t.veil).toEqual({ color: d.veil.color, height: 90, opacity: 0 });
        expect(t.customCss).toBe('');
    });

    it('旧配色预设迁移到皮肤，自定义 CSS 保留', () => {
        for (const [preset, skin] of Object.entries(LEGACY_PRESET_SKIN)) {
            expect(isSkinId(skin)).toBe(true);
            const t = normalizeTheme({ preset, accent: '#ff0000', dialogOpacity: 0.5, customCss: '.x{}' });
            expect(t.skin).toBe(skin);
            expect(t.customCss).toBe('.x{}');
            expect(t).not.toHaveProperty('preset');
            expect(t).not.toHaveProperty('accent');
        }
    });

    it('已选皮肤优先于旧预设', () => {
        expect(normalizeTheme({ skin: 'wuxia-ink', preset: 'paper' }).skin).toBe('wuxia-ink');
    });

    it('配色变量来自皮肤，CSS 只作用于 #stgal-root', () => {
        const vars = themeVariables(normalizeTheme({ skin: 'day-minimal' }));
        expect(vars['--stgal-accent']).toBe(getSkin('day-minimal').palette.accent);
        expect(themeCss(defaultTheme())).toMatch(/^#stgal-root \{/);
    });

    it('旧版设置无 theme 字段时补默认', () => {
        expect(normalizeSettings({ layout: 'nvl' } as never).theme).toEqual(defaultTheme());
    });

    it('旧版设置里的 theme.preset 经 normalizeSettings 迁移', () => {
        expect(normalizeSettings({ theme: { preset: 'paper' } } as never).theme.skin).toBe('warm-picturebook');
    });

    it('皮肤样式按作用域参数生成', () => {
        const css = skinStyleText('magic-academy', '.my-scope');
        expect(css).toContain('.my-scope[data-igs-dialog-skin="magic-academy"]');
        expect(css).not.toContain('__ROOT__');
    });
});

describe('皮肤目录', () => {
    it('18 套、id 唯一、默认渐变黑幕', () => {
        expect(SKINS).toHaveLength(18);
        expect(new Set(SKINS.map((s) => s.id)).size).toBe(18);
        expect(DEFAULT_SKIN_ID).toBe('gradient-veil');
        expect(SKINS[0]!.id).toBe(DEFAULT_SKIN_ID);
    });

    it('不含未授权的切图皮肤', () => {
        for (const id of ['western-classic', 'retro-japanese', 'black-white-manga', 'adventure-journey', 'cute-pink', 'plant-coffee']) {
            expect(isSkinId(id)).toBe(false);
        }
    });

    it('未知皮肤回退默认', () => {
        expect(getSkin('cute-pink').id).toBe(DEFAULT_SKIN_ID);
        expect(getSkin(undefined).id).toBe(DEFAULT_SKIN_ID);
    });

    it('每套都有名称、描述与等待符号，CSS 不引用位图素材', () => {
        for (const skin of SKINS) {
            expect(skin.name).toBeTruthy();
            expect(skin.desc).toBeTruthy();
            expect(skin.waitMark.shape).toBeTruthy();
            const css = skinStyleText(skin.id, '#r');
            expect(css).not.toMatch(/__IGS_ASSET__|\.png|\.webp|\.jpe?g/i);
            expect(css).not.toContain('#igs-overlay');
            expect(css).toContain(`[data-igs-dialog-skin="${skin.id}"]`);
        }
    });

    it('恐怖皮肤声明默认恐惧档位', () => {
        for (const id of ['horror-gore', 'horror-monitor', 'horror-ward', 'horror-psych']) {
            expect(getSkin(id).dread).toBeTypeOf('number');
        }
    });
});
