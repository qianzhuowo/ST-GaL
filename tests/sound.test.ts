import { describe, expect, it } from 'vitest';
import { applySoundPreset, defaultSoundSettings, normalizeSoundSettings, sfxVolume } from '@/sound/settings';
import { typingNoteTimes } from '@/sound/cues';

const open = { readerOpen: true, hidden: false, reducedMotion: false };

describe('音效门控', () => {
    it('默认同旧版：演出音效开 0.5、界面音效关、打字音开 0.5，总音量 1', () => {
        const s = defaultSoundSettings();
        expect(sfxVolume(s, 'fx', open)).toBe(0.5);
        expect(sfxVolume(s, 'ui', open)).toBe(0);
        expect(sfxVolume(s, 'typing', open)).toBe(0.5);
    });

    it('总开关、分类开关、浮窗没开、页面在后台、减少动态效果都不出声', () => {
        const s = normalizeSoundSettings({ ui: { enabled: true } });
        expect(sfxVolume(s, 'ui', open)).toBe(0.4);
        expect(sfxVolume({ ...s, enabled: false }, 'ui', open)).toBe(0);
        expect(sfxVolume(s, 'ui', { ...open, readerOpen: false })).toBe(0);
        expect(sfxVolume(s, 'ui', { ...open, hidden: true })).toBe(0);
        expect(sfxVolume(s, 'ui', { ...open, reducedMotion: true })).toBe(0);
    });

    it('音量 = 总音量 × 分类音量；越界值夹到 0–1，坏值回默认', () => {
        const s = normalizeSoundSettings({ volume: 0.5, fx: { volume: 3 }, typing: { volume: 'x', dialogue: 'nope' } });
        expect(sfxVolume(s, 'fx', open)).toBe(0.5);
        expect(s.typing.volume).toBe(0.5);
        expect(s.typing.dialogue).toBe('dududu');
        expect(sfxVolume({ ...s, volume: 0 }, 'fx', open)).toBe(0);
    });

    it('档位：推荐 / 全开打开演出与界面音效，轻量 / 关闭关掉，打字音不动', () => {
        const s = defaultSoundSettings();
        const on = applySoundPreset(s, 'recommended');
        expect([on.fx.enabled, on.ui.enabled, on.typing.enabled]).toEqual([true, true, true]);
        const off = applySoundPreset(on, 'light');
        expect([off.fx.enabled, off.ui.enabled, off.typing.enabled]).toEqual([false, false, true]);
        expect(off.ui.volume).toBe(0.4);
    });
});

describe('打字音节奏', () => {
    it('跳过标点空白、相邻至少 80ms、至多 40 个', () => {
        expect(typingNoteTimes('你好，世界', 28)).toEqual([0, 84]);
        expect(typingNoteTimes('啊'.repeat(500), 100)).toHaveLength(40);
        expect(typingNoteTimes('abc', 0)).toEqual([]);
    });
});
