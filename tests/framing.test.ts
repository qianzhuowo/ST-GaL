import { expect, it } from 'vitest';
import { createAssetLibrary } from '@/assets/library';
import { normalizeLibrary } from '@/assets/card-pack';
import { frameStyle, normalizeEdges, normalizePlayer, outfitKey } from '@/stage/framing';

it('以实际命中的造型和表情为准，共享默认图；特殊姿势可用自己的基准', () => {
    const assets = createAssetLibrary();
    const library = normalizeLibrary({
        characters: { A: { 开心: 'smile', 默认: 'base', 生气: 'angry' } },
        characterAliases: { A: ['Alice'] },
        frames: {
            [outfitKey('A', '')]: { shot: 'full' },
            [outfitKey('A', '', '生气')]: { shot: 'bust' },
        },
    });
    assets.packs.value = [{ characterName: 'test', library, moodGroups: [], timeGroups: [], weatherGroups: [], worldview: '', imageIds: [], bytes: 0, importedAt: 1 }];
    expect(assets.sprite('Alice', '开心', '不存在')).toMatchObject({ url: 'smile', baseUrl: 'base', author: { shot: 'full' } });
    expect(assets.sprite('Alice', '生气')).toMatchObject({ url: 'angry', baseUrl: 'angry', author: { shot: 'bust' } });
});

it('手机只从远景推近，胸像不再放大；固定校准不随自动镜头或探测结果变化', () => {
    const probe = { feet: 0, aspect: 1.5, head: { x: .5, top: .1, w: .25 } };
    const player = normalizePlayer({ nvl: { zoom: 120, x: -4 } });
    const edges = normalizeEdges();
    const height = (shot: 'bust' | 'full', mode: 'compact' | 'nvl') => parseFloat(frameStyle(probe, { shot }, player, edges, mode)['--frame-height']!);
    expect(height('bust', 'compact')).toEqual(height('bust', 'nvl'));
    expect(height('full', 'compact')).toBeGreaterThan(height('full', 'nvl'));
    player.nvl.fixed = true;
    expect(frameStyle(probe, { shot: 'full' }, player, edges, 'compact')).toEqual(frameStyle(null, undefined, player, edges, 'nvl'));
});
