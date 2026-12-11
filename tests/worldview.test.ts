import { describe, expect, it } from 'vitest';
import { normalizeSettings } from '@/host/settings';
import { buildPrompt } from '@/prompt/inject';
import { resolveWorldview } from '@/stage/worldview';
import { getSkin, worldviewCss } from '@/skins/catalog';

describe('世界观来源（P12）', () => {
    it('角色卡 > 图包清单 > 手动设置 > 现代；认不出的值当没写', () => {
        expect(resolveWorldview({ card: ['fantasy'], packs: ['ancient'], manual: 'scifi' })).toEqual({ id: 'fantasy', from: 'card' });
        expect(resolveWorldview({ card: ['', 'bogus'], packs: ['', ' ancient '], manual: 'scifi' })).toEqual({ id: 'ancient', from: 'pack' });
        expect(resolveWorldview({ card: [], packs: [''], manual: 'ancient' })).toEqual({ id: 'ancient', from: 'manual' });
        expect(resolveWorldview({ card: [], packs: [], manual: 'nope' })).toEqual({ id: 'modern', from: 'manual' });
    });

    it('设置里的世界观归一化：未知值按现代', () => {
        expect(normalizeSettings({}).worldview).toBe('modern');
        expect(normalizeSettings({ worldview: 'taisho' } as never).worldview).toBe('taisho');
        expect(normalizeSettings({ worldview: 'x' } as never).worldview).toBe('modern');
    });

    it('提示词：现代不加时代规则，其余加一段 [igs时代背景]', () => {
        expect(buildPrompt([], 'modern')).not.toContain('[igs时代背景]');
        expect(buildPrompt([], 'ancient')).toContain('本故事发生在古代');
        expect(buildPrompt([], 'horror')).toContain('恐怖题材');
    });
});

describe('世界观换皮', () => {
    it('6 种换皮世界观的标题卡只作用于深色纱底卡、不碰宣纸竖幅；现代没有规则', () => {
        for (const id of ['fantasy', 'scifi', 'apocalypse', 'taisho', 'magic', 'horror'] as const) {
            expect(worldviewCss(id, '#S')).toContain(`#S[data-stgal-worldview="${id}"] .stgal-title-card:where([data-igs-tone="dark"]):not([data-stgal-ancient]){`);
        }
        expect(worldviewCss('modern', '#S')).toBe('');
        expect(worldviewCss('ancient', '#S')).not.toContain('.stgal-title-card');
    });

    it('物品卡换皮跳过自带物品卡的皮肤（水墨武侠）', () => {
        expect(getSkin('wuxia-ink').ownsItemCard).toBe(true);
        expect(worldviewCss('ancient', '#S')).toContain('#S[data-stgal-worldview="ancient"]:not([data-igs-dialog-skin="wuxia-ink"]) .stgal-item-card:not(#stgal-wv-x){');
    });
});
