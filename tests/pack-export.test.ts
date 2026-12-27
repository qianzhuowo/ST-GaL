import { expect, it } from 'vitest';
import { parseCharacterCardPack } from '@/assets/card-pack';
import { preparePackExport } from '@/assets/pack-export';
import type { StoredPack } from '@/assets/store';
import { unzipStore } from '@/assets/zip';
import { outfitKey } from '@/stage/framing';

function sample(): StoredPack {
    return {
        characterName: '群像', bytes: 200, importedAt: 42,
        imageIds: ['face', 'source', 'unused', 'rain'],
        edits: { face: { sourceId: 'source', cutout: true, strokes: [] } },
        moodGroups: [{ label: '喜悦', words: ['弯眼'] }], timeGroups: [], weatherGroups: [], worldview: '海边',
        library: {
            characters: { 林: { 默认: 'igs-gen:face' } }, characterAliases: { 林: ['小林'] },
            characterOutfits: { 林: { 夏: { moods: { 弯眼: 'igs-gen:face' } } } },
            frames: { [outfitKey('林', '夏', '弯眼')]: { shot: 'custom', head: { x: .2, y: .1, w: .3, h: .4 } } },
            scenes: { 码头: { words: ['港口'], url: '/backgrounds/day.jpg', times: { 夜: { weathers: { 雨: { url: 'igs-gen:rain' } } } } } },
        },
    };
}

it('正式包可按原格式重读，保留造型取景与多层场景，像素按引用去重且不交付编辑资料', async () => {
    const pack = sample();
    Object.assign(pack, { token: 'private', draft: 'private', playerFrames: 'private' });
    Object.assign(pack.library.scenes['码头']!, { prompt: 'private' });
    const prepared = await preparePackExport(pack, async (_, id) => new Blob([id], { type: 'image/webp' }));
    expect(prepared.summary.external).toHaveLength(1);
    expect(prepared.summary.missing.find(item => item.startsWith('林 / 夏'))).not.toContain('喜悦');
    const zip = await prepared.zip();
    const files = unzipStore(zip);
    expect(files).toHaveLength(3);
    const manifest = new TextDecoder().decode(files.find(file => file.name === 'pack.json')!.bytes);
    expect(manifest).not.toContain('private');
    expect(manifest).not.toContain('source');
    const restored = parseCharacterCardPack(zip);
    expect(restored.library).toEqual(sample().library);
    expect(restored.worldview).toBe(pack.worldview);
    expect(restored.moodGroups).toEqual(pack.moodGroups);
    expect(restored.images.map(image => [image.id, image.mime, new TextDecoder().decode(image.bytes)]).sort()).toEqual([
        ['face', 'image/webp', 'face'], ['rain', 'image/webp', 'rain'],
    ]);
});

it('源图误挂、缺失像素与带凭据地址阻止交付，并按槽位报告而不回显凭据', async () => {
    const pack = sample();
    pack.library.characters['林'] = { 默认: 'igs-gen:source', 思考: 'https://example.invalid/a?token=secret' };
    const prepared = await preparePackExport(pack, async (_, id) => id === 'rain' ? null : new Blob([id], { type: 'image/png' }));
    const errors = prepared.summary.errors.join('\n');
    expect(errors).toContain('林 / 原装 / 默认');
    expect(errors).toContain('码头 / 夜 / 雨');
    expect(errors).toContain('林 / 原装 / 思考');
    expect(errors).not.toContain('secret');
    await expect(prepared.zip()).rejects.toThrow();
});
