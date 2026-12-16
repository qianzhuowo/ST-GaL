import { describe, expect, it } from 'vitest';
import { zipStore, unzipStore } from '@/assets/zip';
import { parseCharacterCardPack, normalizeLibrary } from '@/assets/card-pack';
import { resolveBackground, resolveSprite, type MatchGroups } from '@/assets/match';
import { buildPrompt } from '@/prompt/inject';
import type { StoredPack } from '@/assets/store';

const enc = new TextEncoder();
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3]);

function makePack(manifest: Record<string, unknown>, extra: Array<{ name: string; bytes: Uint8Array }> = []) {
    return zipStore([{ name: 'pack.json', bytes: enc.encode(JSON.stringify(manifest)) }, ...extra]);
}

describe('STORE zip', () => {
    it('写入后可原样读回', () => {
        const zip = zipStore([{ name: 'a.txt', bytes: enc.encode('你好') }, { name: 'b/c.bin', bytes: PNG }]);
        const files = unzipStore(zip);
        expect(files.map((f) => f.name)).toEqual(['a.txt', 'b/c.bin']);
        expect(new TextDecoder().decode(files[0]!.bytes)).toBe('你好');
        expect([...files[1]!.bytes]).toEqual([...PNG]);
    });

    it('非 zip 报错', () => {
        expect(() => unzipStore(enc.encode('not a zip at all, definitely not'))).toThrow();
    });
});

describe('igs-character-card 解析', () => {
    it('还原图片与库结构', () => {
        const zip = makePack({
            format: 'igs-character-card',
            version: 1,
            characterName: '小雪',
            library: { characters: { 小雪: { 喜悦: 'igs-gen:img1' } } },
            images: { img1: { id: 'img1', files: { dataUrl: { name: 'images/0-img1-dataUrl.png', mime: 'image/png' } } } },
            moodGroups: [{ label: '喜悦', words: ['开心'] }],
        }, [{ name: 'images/0-img1-dataUrl.png', bytes: PNG }]);
        const pack = parseCharacterCardPack(zip);
        expect(pack.characterName).toBe('小雪');
        expect(pack.library.characters['小雪']).toEqual({ 喜悦: 'igs-gen:img1' });
        expect(pack.images).toHaveLength(1);
        expect(pack.images[0]!.mime).toBe('image/png');
        expect([...pack.images[0]!.bytes]).toEqual([...PNG]);
    });

    it('拒绝其它格式与缺卡名', () => {
        expect(() => parseCharacterCardPack(makePack({ format: 'igs-scene-preset' }))).toThrow(/igs-character-card/);
        expect(() => parseCharacterCardPack(makePack({ format: 'igs-character-card', characterName: ' ' }))).toThrow(/角色卡名/);
        expect(() => parseCharacterCardPack(zipStore([{ name: 'x.json', bytes: enc.encode('{}') }]))).toThrow(/pack\.json/);
    });
});

const groups: MatchGroups = { moodGroups: [], timeGroups: [], weatherGroups: [] };

describe('立绘匹配', () => {
    const library = normalizeLibrary({
        characters: {
            小雪: { 喜悦: 'u:joy', 平和: 'u:calm', 默认: 'u:default', 爱恋: 'u:love' },
            阿玲: { 愤怒: 'l:angry' },
        },
        characterAliases: { 小雪: ['雪'] },
        characterOutfits: { 小雪: { 泳装: { moods: { 喜悦: 'o:joy', 平和: 'o:calm' } } } },
    });

    it('精确 → 情绪组词', () => {
        expect(resolveSprite(library, groups, '小雪', '喜悦').ref).toBe('u:joy');
        const hit = resolveSprite(library, groups, '小雪', '开心'); // 默认组：开心 ∈ 喜悦
        expect([hit.ref, hit.quality]).toEqual(['u:joy', 'group']);
    });

    it('同义词双向选图：精确名优先，组内选择不依赖文件顺序', () => {
        const pack = normalizeLibrary({ characters: { 雪: { 默认: 'base', 微笑: 'smile', 愉悦: 'joy', 生气: 'angry' } } });
        expect(resolveSprite(pack, groups, '雪', '愤怒').slot).toBe('生气');
        expect(resolveSprite(pack, groups, '雪', '开心').slot).toBe('愉悦');
        expect(resolveSprite(pack, groups, '雪', '微笑').slot).toBe('微笑');
        expect(resolveSprite(pack, groups, '雪', '不满').quality).toBe('tier-fallback');
    });

    it('同方向回退：害羞缺图 → 爱恋', () => {
        const hit = resolveSprite(library, groups, '小雪', '害羞');
        expect([hit.ref, hit.quality]).toEqual(['u:love', 'tier-fallback']);
    });

    it('未知情绪 → 默认；无默认 → 同角色任一，不跨角色', () => {
        expect(resolveSprite(library, groups, '小雪', '莫名其妙').ref).toBe('u:default');
        expect(resolveSprite(library, groups, '阿玲', '喜悦').ref).toBe('l:angry');
        expect(resolveSprite(library, groups, '路人', '喜悦').ref).toBeNull();
    });

    it('别名与服装', () => {
        expect(resolveSprite(library, groups, '雪', '喜悦').ref).toBe('u:joy');
        expect(resolveSprite(library, groups, '小雪', '喜悦', '泳装').ref).toBe('o:joy');
        // 服装内缺该表情 → 先在这套里取平和，而不是回到原装
        expect(resolveSprite(library, groups, '小雪', '愤怒', '泳装').ref).toBe('o:calm');
        // 不存在的服装 → 原装
        expect(resolveSprite(library, groups, '小雪', '喜悦', '礼服').ref).toBe('u:joy');
    });
});

describe('背景匹配', () => {
    const library = normalizeLibrary({
        scenes: {
            教室: { url: 'b:room', words: ['教室里'], times: { 夜晚: { url: 'b:night', weathers: { 雨: 'b:night-rain' } } } },
            默认: 'b:default',
        },
    });
    const at = (location: string, time = '', weather = '') => resolveBackground(library, groups, { location, time, weather }).ref;

    it('场景/别名/默认', () => {
        expect(at('教室')).toBe('b:room');
        expect(at('教室里')).toBe('b:room');
        expect(at('天台')).toBe('b:default');
    });

    it('时段与天气分层', () => {
        expect(at('教室', '夜晚')).toBe('b:night');
        expect(at('教室', '夜晚', '雨')).toBe('b:night-rain');
        expect(at('教室', '清晨')).toBe('b:room');
    });
});

describe('提示词', () => {
    it('无图包时只有格式说明；有图包时列出角色表情与场景', () => {
        expect(buildPrompt([])).toContain('[igs-char:角色名|表情|台词]');
        const pack = {
            characterName: '小雪',
            library: normalizeLibrary({
                characters: { 小雪: { 喜悦: 'x', 害羞: 'y' } },
                characterOutfits: { 小雪: { 泳装: { moods: { 喜悦: 'z' } } } },
                scenes: { 教室: 'a', 默认: 'b' },
            }),
        } as unknown as StoredPack;
        const text = buildPrompt([pack]);
        expect(text).toContain('- 小雪：表情 喜悦、害羞；服装 泳装');
        expect(text).toContain('可用场景：教室');
        expect(text).not.toContain('默认');
    });
});
