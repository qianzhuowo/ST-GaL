// P15：漫画情绪符号的词表匹配、头位探测、头像取景换算与手调键（docs/演出-阅读与窗口.md「P15」）
import { describe, expect, it } from 'vitest';
import { defaultSymbolWords, MANGA_SYMBOL_KINDS, MANGA_SYMBOL_SVG, pickMangaSymbol } from '@/stage/manga-symbols';
import { FALLBACK_HEAD, headFromAlpha, normalizeSpriteSettings } from '@/stage/sprite-direction';
import { avatarFrame, avatarKeys, clampAdjust, findAdjust } from '@/stage/avatar-frame';

describe('情绪符号', () => {
    it('34 种都有 SVG；精确匹配，多张表都有时排前的优先', () => {
        expect(MANGA_SYMBOL_KINDS).toHaveLength(34);
        for (const k of MANGA_SYMBOL_KINDS) expect(MANGA_SYMBOL_SVG[k]).toMatch(/^<svg class="igs-fx-svg"/);
        const words = defaultSymbolWords();
        expect(pickMangaSymbol('生气', words)).toBe('anger');
        expect(pickMangaSymbol(' 鼻血 ', words)).toBe('nosebleed');
        expect(pickMangaSymbol('很生气', words)).toBeNull();
        expect(pickMangaSymbol('', words)).toBeNull();
        // 「恍然大悟」只在 bulb；把它也写进 anger，排在前面的 anger 赢
        expect(pickMangaSymbol('恍然大悟', words)).toBe('bulb');
        expect(pickMangaSymbol('恍然大悟', { ...words, anger: [...words.anger, '恍然大悟'] })).toBe('anger');
    });

    it('设置：默认关；用户清空的词表保持为空，缺的表回默认', () => {
        const s = normalizeSpriteSettings({ symbols: { enabled: true, words: { anger: [], heart: ['心动', '心动', '好感'] } } });
        expect(s.symbols.enabled).toBe(true);
        expect(s.symbols.words.anger).toEqual([]);
        expect(s.symbols.words.heart).toEqual(['心动', '好感']);
        expect(s.symbols.words.sweat).toEqual(defaultSymbolWords().sweat);
        expect(normalizeSpriteSettings(null).symbols.enabled).toBe(false);
    });
});

/** w×h 的 RGBA，fill(x, y) 为 true 的像素不透明 */
function alpha(w: number, h: number, fill: (x: number, y: number) => boolean): Uint8ClampedArray {
    const data = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (fill(x, y)) data[(y * w + x) * 4 + 3] = 255;
    return data;
}

describe('头位探测', () => {
    it('第一行不透明处是头顶，往下 22% 宽的一段里不透明列的范围是头宽', () => {
        // 48×120：头是 x 18..29、y 10..21 的方块，身子从 y 22 起更宽
        const data = alpha(48, 120, (x, y) => (y >= 10 && y < 22 && x >= 18 && x < 30) || (y >= 22 && x >= 10 && x < 38));
        const head = headFromAlpha(data, 48, 120)!;
        expect(head.top).toBeCloseTo(10 / 120);
        expect(head.x).toBeCloseTo(0.5);
        expect(head.w).toBeCloseTo(12 / 48);
    });

    it('全透明、整幅不透明（没抠图）时探测不到', () => {
        expect(headFromAlpha(alpha(48, 80, () => false), 48, 80)).toBeNull();
        expect(headFromAlpha(alpha(48, 80, () => true), 48, 80)).toBeNull();
    });
});

describe('头像取景', () => {
    const head = { x: 0.5, top: 0.1, w: 0.2 };

    it('自动取景：头宽 × 2.3 = 取景宽，脸居中、在框顶下 24/56', () => {
        const f = avatarFrame(head, 2, 'card');
        const size = 1 / (0.2 * 2.3);
        expect(f.size).toBeCloseTo(size, 2);
        // 脸中心在图片里的位置 + 背景偏移 = 框中心 / 框顶下 24/56
        expect(f.x + 0.5 * size).toBeCloseTo(0.5, 2);
        expect(f.y + (0.1 * 2 + 0.36 * 0.46) * size).toBeCloseTo(24 / 56, 2);
    });

    it('头宽封顶在 0.1–0.24；探测不到用默认头位、比例按 1.6', () => {
        expect(avatarFrame({ ...head, w: 0.5 }, 2, 'card').size).toBeCloseTo(1 / (0.24 * 2.3), 2);
        expect(avatarFrame(null, 0, 'card')).toEqual(avatarFrame(FALLBACK_HEAD, 1.6, 'card'));
    });

    it('手调叠在自动取景上：x / y 以头像边长为单位，缩放以脸为中心放大', () => {
        const auto = avatarFrame(head, 2, 'card');
        const moved = avatarFrame(head, 2, 'card', { x: 0.25, y: -0.5, z: 1 });
        expect(moved.x - auto.x).toBeCloseTo(0.25, 2);
        expect(moved.y - auto.y).toBeCloseTo(-0.5, 2);
        const zoomed = avatarFrame(head, 2, 'card', { x: 0, y: 0, z: 2 });
        expect(zoomed.size).toBeCloseTo(auto.size * 2, 2);
        expect(zoomed.x + 0.5 * zoomed.size).toBeCloseTo(0.5, 2);
    });

    it('破框：放大 1.3，图层比头像宽 2/7、高出半个边长，脸仍居中', () => {
        const card = avatarFrame(head, 2, 'card');
        const br = avatarFrame(head, 2, 'break');
        expect(br.size).toBeCloseTo(card.size * 1.3, 2);
        // 图层坐标：图层左边在头像左边外 1/7，脸中心落在图层中线（1/7 + 0.5）
        expect(br.x + 0.5 * br.size).toBeCloseTo(1 / 7 + 0.5, 2);
    });

    it('手调夹在范围里，坏值回默认', () => {
        expect(clampAdjust({ x: 9, y: -9, z: 10 })).toEqual({ x: 1.5, y: -1.5, z: 3 });
        expect(clampAdjust({ x: 'a', z: 0.1 })).toEqual({ x: 0, y: 0, z: 0.5 });
    });

    it('键：身份含服装；这一情绪有自己的图时另有组键；找取景先组键后身份', () => {
        const own = avatarKeys('小雪', '校服', '愤怒', true);
        expect(own).toEqual({ identity: '小雪|校服', group: '小雪|校服::愤怒', own: '小雪|校服::愤怒' });
        expect(avatarKeys('小雪', '', '愤怒', false)).toEqual({ identity: '小雪', group: '', own: '小雪' });
        const role = { x: 0.1, y: 0, z: 1 };
        const grp = { x: 0.3, y: 0, z: 1 };
        expect(findAdjust({ '小雪|校服': role }, own)).toEqual({ key: '小雪|校服', adjust: role });
        expect(findAdjust({ '小雪|校服': role, '小雪|校服::愤怒': grp }, own)).toEqual({ key: '小雪|校服::愤怒', adjust: grp });
        expect(findAdjust({}, own)).toBeNull();
    });
});
