import { describe, expect, it } from 'vitest';
import { DEFAULT_BACKGROUNDS, defaultBackgroundLibrary, sceneNamesOf } from '@/assets/default-backgrounds';
import { resolveBackground, type MatchGroups } from '@/assets/match';

const groups: MatchGroups = { moodGroups: [], timeGroups: [], weatherGroups: [] };
const R = 'https://x/ext/';

describe('默认背景包（P12）', () => {
    it('清单 72 个场景、名称与别名全局唯一、古风 18 个', () => {
        const names = DEFAULT_BACKGROUNDS.flatMap((b) => [b.name, ...b.words]);
        expect(DEFAULT_BACKGROUNDS.length).toBe(72);
        expect(new Set(names).size).toBe(names.length);
        expect(DEFAULT_BACKGROUNDS.filter((b) => b.ancient).length).toBe(18);
    });

    it('合并同旧版：用户已有的名字整条让路，被占用的别名只丢这一个', () => {
        const taken = sceneNamesOf([{ characters: {}, characterAliases: {}, characterOutfits: {}, scenes: { 客厅: 'u', 我的房间: { url: 'v', words: ['卧室'] } } }]);
        const lib = defaultBackgroundLibrary(taken, 'modern', R);
        expect(lib.scenes['客厅']).toBeUndefined();
        expect(lib.scenes['双人卧室']).toMatchObject({ words: ['主卧', '卧房', '寝室', '家中主卧'] });
    });

    it('按地点词与时段匹配：时段名 → 同档兜底（深夜并入夜晚）→ 原图；命中时段图 timed', () => {
        const lib = defaultBackgroundLibrary(new Set(), 'modern', R);
        const at = (location: string, time = '') => resolveBackground(lib, groups, { location, time, weather: '' });
        expect(at('卧房').ref).toBe(`${R}assets/backgrounds/r-2228bfbe0d4a.webp`);
        expect(at('卧房', '白天')).toMatchObject({ ref: `${R}assets/backgrounds/r-4260310d62cb.webp`, timed: true });
        expect(at('卧房', '下午三点')).toMatchObject({ ref: `${R}assets/backgrounds/r-4260310d62cb.webp`, timed: true });
        expect(at('主卧室', '半夜')).toMatchObject({ ref: `${R}assets/backgrounds/r-4934d70995f9.webp`, timed: true });
        expect(at('卧房', '黄昏')).toMatchObject({ timed: false });
    });

    it('古代世界观只用古风组；其他世界观两组都在', () => {
        expect(Object.keys(defaultBackgroundLibrary(new Set(), 'ancient', R).scenes)).toHaveLength(18);
        expect(defaultBackgroundLibrary(new Set(), 'ancient', R).scenes['客厅']).toBeUndefined();
        expect(Object.keys(defaultBackgroundLibrary(new Set(), 'fantasy', R).scenes)).toHaveLength(72);
    });
});
