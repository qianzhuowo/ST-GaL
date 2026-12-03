import { describe, expect, it } from 'vitest';
import { LEGACY_PRESET_SKIN, defaultTheme, normalizeTheme, skinStyleText, themeCss, themeVariables } from '@/theme/theme';
import { normalizeSettings } from '@/host/settings';
import { existsSync, statSync } from 'node:fs';
import { DEFAULT_SKIN_ID, SKINS, getSkin, isSkinId } from '@/skins/catalog';
import { listSkinAssetUrls, setExtensionRoot } from '@/skins/assets';

const SLICED = ['western-classic', 'retro-japanese', 'black-white-manga', 'adventure-journey', 'cute-pink', 'plant-coffee'];
const ROOT_URL = 'https://host.test/scripts/extensions/third-party/ST-GaL/';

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
    it('24 套、id 唯一、默认渐变黑幕', () => {
        expect(SKINS).toHaveLength(24);
        expect(new Set(SKINS.map((s) => s.id)).size).toBe(24);
        expect(DEFAULT_SKIN_ID).toBe('gradient-veil');
        expect(SKINS[0]!.id).toBe(DEFAULT_SKIN_ID);
    });

    it('切图皮肤都在目录里', () => {
        for (const id of SLICED) expect(isSkinId(id)).toBe(true);
    });

    it('素材占位符全部解析为扩展根目录下的 assets/skins/<id>/，且文件存在', () => {
        setExtensionRoot(ROOT_URL);
        const used = new Set<string>();
        for (const skin of SKINS) {
            const css = skinStyleText(skin.id, '#r');
            expect(css).not.toContain('__IGS_ASSET__');
            for (const url of listSkinAssetUrls(css)) {
                expect(url.startsWith(`${ROOT_URL}assets/skins/${skin.id}/`), url).toBe(true);
                used.add(url.slice(ROOT_URL.length));
            }
        }
        for (const id of SLICED) expect([...used].some((f) => f.startsWith(`assets/skins/${id}/`)), id).toBe(true);
        for (const file of used) expect(existsSync(file) && statSync(file).size > 0, file).toBe(true);
    });

    it('未知皮肤回退默认', () => {
        expect(getSkin('no-such-skin').id).toBe(DEFAULT_SKIN_ID);
        expect(getSkin(undefined).id).toBe(DEFAULT_SKIN_ID);
    });

    it('每套都有名称、描述与等待符号，纯 CSS 皮肤不引用位图', () => {
        for (const skin of SKINS) {
            expect(skin.name).toBeTruthy();
            expect(skin.desc).toBeTruthy();
            expect(skin.waitMark.shape).toBeTruthy();
            const css = skinStyleText(skin.id, '#r');
            if (!SLICED.includes(skin.id) && skin.id !== 'elegant-european') expect(css).not.toMatch(/\.png|\.webp|\.jpe?g/i);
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
