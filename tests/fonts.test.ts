import { afterEach, describe, expect, it } from 'vitest';
import { BUNDLED_FONTS, bundledFontsIn, getBundledFont } from '@/fonts/catalog';
import { FONT_LINK_PREFIX, ensureFonts } from '@/fonts/loader';
import { SKINS } from '@/skins/catalog';
import { setExtensionRoot } from '@/skins/assets';
import { FOLLOW_SKIN_FONT, applyTheme, defaultTheme, fontOverrideCss, normalizeTheme, skinStyleText, themeVariables } from '@/theme/theme';

const links = () => [...document.head.querySelectorAll<HTMLLinkElement>(`link[id^="${FONT_LINK_PREFIX}"]`)];

afterEach(() => {
    for (const el of links()) el.remove();
});

describe('随包字体目录', () => {
    it('6 套：key 唯一，族名与皮肤字体栈写法一致', () => {
        expect(BUNDLED_FONTS.map((f) => f.family)).toEqual(['IGS Rounded', 'LXGW WenKai', 'Source Han Serif CN', 'ChillRoundF', 'Smiley Sans', 'IGS-MaShanZheng']);
        expect(new Set(BUNDLED_FONTS.map((f) => f.key)).size).toBe(6);
        for (const f of BUNDLED_FONTS) expect(f.stack.startsWith(`"${f.family}"`)).toBe(true);
    });

    it('从 CSS 里挑出用到的随包字体（只认带引号的族名）', () => {
        expect(bundledFontsIn('font-family:"LXGW WenKai","KaiTi",serif').map((f) => f.key)).toEqual(['lxgw-wenkai']);
        expect(bundledFontsIn("font:700 16px 'Smiley Sans'").map((f) => f.key)).toEqual(['smiley-sans']);
        expect(bundledFontsIn('font-family:"LXGW WenKai Lite"').map((f) => f.key)).toEqual([]);
        expect(bundledFontsIn('font-family:serif')).toEqual([]);
    });

    it('24 套皮肤合起来用到全部 5 套随包字体', () => {
        const used = new Set<string>();
        for (const skin of SKINS) for (const f of bundledFontsIn(skinStyleText(skin.id))) used.add(f.key);
        expect([...used].sort()).toEqual(BUNDLED_FONTS.map((f) => f.key).sort());
    });
});

describe('按需挂载', () => {
    it('每族只挂一次，地址在扩展根目录 assets/fonts/<key>/font.css', () => {
        setExtensionRoot('https://host/ext/ST-GaL');
        const wenkai = getBundledFont('lxgw-wenkai')!;
        expect(ensureFonts([wenkai])).toEqual(['lxgw-wenkai']);
        expect(ensureFonts([wenkai, getBundledFont('smiley-sans')!])).toEqual(['smiley-sans']);
        expect(ensureFonts([wenkai])).toEqual([]);
        expect(links().map((l) => l.getAttribute('href'))).toEqual([
            'https://host/ext/ST-GaL/assets/fonts/lxgw-wenkai/font.css',
            'https://host/ext/ST-GaL/assets/fonts/smiley-sans/font.css',
        ]);
        expect(links().every((l) => l.rel === 'stylesheet')).toBe(true);
    });

    it('applyTheme 只挂当前皮肤用到的字体，切皮肤补挂、不重复', () => {
        // 默认皮肤只用系统字体：一个都不挂
        applyTheme(normalizeTheme({ skin: 'gradient-veil' }));
        expect(links()).toEqual([]);
        applyTheme(normalizeTheme({ skin: 'retro-japanese' }));
        const first = links().map((l) => l.id);
        expect(first).toEqual([`${FONT_LINK_PREFIX}lxgw-wenkai`, `${FONT_LINK_PREFIX}source-han-serif-cn`]);
        applyTheme(normalizeTheme({ skin: 'retro-japanese', fontScale: 1.2 }));
        expect(links().map((l) => l.id)).toEqual(first);
        const other = SKINS.find((s) => bundledFontsIn(skinStyleText(s.id)).some((f) => !first.includes(FONT_LINK_PREFIX + f.key)))!;
        applyTheme(normalizeTheme({ skin: other.id }));
        const after = links().map((l) => l.id);
        expect(after.slice(0, first.length)).toEqual(first);
        expect(after.length).toBeGreaterThan(first.length);
        expect(new Set(after).size).toBe(after.length);
    });

    it('用户指定的字体即使皮肤没用到也会挂上', () => {
        const skin = SKINS.find((s) => !bundledFontsIn(skinStyleText(s.id)).some((f) => f.key === 'smiley-sans'))!;
        applyTheme(normalizeTheme({ skin: skin.id, textFont: 'smiley-sans' }));
        expect(links().some((l) => l.id === `${FONT_LINK_PREFIX}smiley-sans`)).toBe(true);
    });
});

describe('字体设置：跟随皮肤 / 指定', () => {
    it('默认跟随皮肤；未知值回退跟随皮肤', () => {
        expect(defaultTheme().nameFont).toBe(FOLLOW_SKIN_FONT);
        const t = normalizeTheme({ nameFont: 'comic-sans', textFont: 42 });
        expect([t.nameFont, t.textFont]).toEqual([FOLLOW_SKIN_FONT, FOLLOW_SKIN_FONT]);
        expect(normalizeTheme({ nameFont: 'smiley-sans' }).nameFont).toBe('smiley-sans');
    });

    it('跟随皮肤时不写覆盖规则，变量取皮肤字体栈', () => {
        const t = normalizeTheme({ skin: 'retro-japanese' });
        expect(fontOverrideCss(t)).toBe('');
        const skin = SKINS.find((s) => s.id === 'retro-japanese')!;
        expect(themeVariables(t)['--stgal-name-font']).toBe(skin.typography.nameFont);
    });

    it('名牌与正文可分别指定，覆盖规则带 !important 压过皮肤', () => {
        const t = normalizeTheme({ nameFont: 'smiley-sans', textFont: 'lxgw-wenkai' });
        const css = fontOverrideCss(t, '#s');
        expect(css).toContain(`#s .igs-dialog .igs-speaker{font-family:${getBundledFont('smiley-sans')!.stack}!important;}`);
        expect(css).toContain(`#s .igs-dialog .igs-text{font-family:${getBundledFont('lxgw-wenkai')!.stack}!important;}`);
        expect(themeVariables(t)['--stgal-text-font']).toBe(getBundledFont('lxgw-wenkai')!.stack);
        const onlyName = fontOverrideCss(normalizeTheme({ nameFont: 'smiley-sans' }), '#s');
        expect(onlyName).not.toContain('.igs-text');
    });
});
