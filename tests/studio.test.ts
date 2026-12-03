import { describe, expect, it } from 'vitest';
import { buildSpritePrompt, defaultDna, MOOD_LABELS, MOOD_TAGS, normalizeDna, variantSeed } from '@/studio/dna';
import { removeBackground } from '@/studio/cutout';
import { dnaKey } from '@/studio/runner';
import { normalizeSettings } from '@/host/settings';

describe('立绘 DNA', () => {
    const dna = { ...defaultDna('小雪'), appearance: '1girl, silver hair, blue eyes, solo', seed: 123 };

    it('同一 DNA 的不同表情只差表情词，外观与构图一致', () => {
        const calm = buildSpritePrompt(dna, '平和').split(', ');
        const angry = buildSpritePrompt(dna, '愤怒').split(', ');
        const common = ['1girl', 'silver hair', 'blue eyes', 'solo', 'standing', 'cowboy shot', 'white background'];
        for (const tag of common) {
            expect(calm).toContain(tag);
            expect(angry).toContain(tag);
        }
        expect(angry).toContain('angry');
        expect(calm).not.toContain('angry');
        expect(calm.filter((t) => t === 'solo')).toHaveLength(1); // 去重
    });

    it('表情槽与情绪组同名（演出层可直接匹配），且都有标签', () => {
        expect(MOOD_LABELS.length).toBeGreaterThanOrEqual(20);
        for (const label of MOOD_LABELS) expect(MOOD_TAGS[label]).toBeTruthy();
    });

    it('种子：首次用 DNA 种子，重画按次数偏移且可复现', () => {
        expect(variantSeed(123, 0)).toBe(123);
        expect(variantSeed(123, 2)).toBe(variantSeed(123, 2));
        expect(variantSeed(123, 1)).not.toBe(123);
        expect(variantSeed(4294967294, 5)).toBeLessThan(4294967295);
    });

    it('规范化：无名丢弃；尺寸取 64 倍数；设置里同名去重、非法表情剔除', () => {
        expect(normalizeDna({ appearance: 'x' })).toBeNull();
        expect(normalizeDna({ name: ' A ', width: 1000, height: 50, seed: -1 })).toMatchObject({ name: 'A', width: 1024, height: 1216 });
        const s = normalizeSettings({ studio: { dna: [{ name: 'A' }, { name: 'A' }, { name: 'B' }], moods: ['喜悦', '乱写', '喜悦'], tolerance: 999 } } as never).studio;
        expect(s.dna.map((d) => d.name)).toEqual(['A', 'B']);
        expect(s.moods).toEqual(['喜悦']);
        expect(s.tolerance).toBe(40);
        expect(s.cutout).toBe(true);
        expect(s.strength).toBe(0.5);
        expect(normalizeSettings({ studio: { strength: 0.35 } } as never).studio.strength).toBe(0.35);
        expect(normalizeSettings({ studio: { strength: 2 } } as never).studio.strength).toBe(0.5);
    });

    it('底图标识：外观、种子、尺寸任一变化都会让底图过期', () => {
        const dna = { ...defaultDna('A'), appearance: '1girl, red hair', seed: 7 };
        expect(dnaKey(dna)).toBe(dnaKey({ ...dna }));
        expect(dnaKey({ ...dna, seed: 8 })).not.toBe(dnaKey(dna));
        expect(dnaKey({ ...dna, width: 1024 })).not.toBe(dnaKey(dna));
        expect(dnaKey({ ...dna, appearance: '1girl, blue hair' })).not.toBe(dnaKey(dna));
    });
});

describe('抠图', () => {
    /** 20×20 白底，中间 10×10 红色方块，方块里再挖 2×2 白洞（不与边缘连通，应保留） */
    function sample(): Uint8ClampedArray {
        const w = 20;
        const data = new Uint8ClampedArray(w * w * 4).fill(255);
        for (let y = 5; y < 15; y++) {
            for (let x = 5; x < 15; x++) {
                const white = x >= 9 && x < 11 && y >= 9 && y < 11;
                const i = (y * w + x) * 4;
                data[i] = 255;
                data[i + 1] = white ? 255 : 0;
                data[i + 2] = white ? 255 : 0;
            }
        }
        return data;
    }
    const alpha = (d: Uint8ClampedArray, x: number, y: number) => d[(y * 20 + x) * 4 + 3];

    it('去掉与边缘连通的背景，保留主体与主体内部的同色区域', () => {
        const data = sample();
        const removed = removeBackground(data, 20, 20, { tolerance: 40, feather: false });
        expect(removed).toBe(400 - 100);
        expect(alpha(data, 0, 0)).toBe(0);
        expect(alpha(data, 4, 10)).toBe(0);
        expect(alpha(data, 7, 7)).toBe(255);
        expect(alpha(data, 9, 9)).toBe(255); // 内部白洞不被挖掉
    });

    it('近似背景色（轻微噪点）也能去掉；容差 0 时只去完全相同的颜色', () => {
        const data = sample();
        data[(0 * 20 + 1) * 4] = 240; // 边缘一个略灰的像素
        removeBackground(data, 20, 20, { tolerance: 40, feather: false });
        expect(alpha(data, 1, 0)).toBe(0);
        const strict = sample();
        strict[(0 * 20 + 1) * 4] = 240;
        removeBackground(strict, 20, 20, { tolerance: 0, feather: false });
        expect(alpha(strict, 1, 0)).toBe(255);
    });

    it('羽化只影响与背景相邻、颜色接近背景的边缘像素', () => {
        const data = sample();
        const edge = (5 * 20 + 10) * 4;
        data[edge + 1] = 200; // 主体边缘的淡红像素（接近白）
        data[edge + 2] = 200;
        removeBackground(data, 20, 20, { tolerance: 40, feather: true });
        expect(alpha(data, 10, 5)).toBeLessThan(255);
        expect(alpha(data, 10, 5)).toBeGreaterThan(0);
        expect(alpha(data, 7, 7)).toBe(255);
    });
});
