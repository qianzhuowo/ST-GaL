import { afterEach, describe, expect, it } from 'vitest';
import { enableDirective, parseFloor } from '@/parse/directive-tags';
import { buildScript, nextVisibleIndex } from '@/stage/script';
import { buildBgmPrompt, parseKeywords, pickTrack, scoreTrack, trackNameOf } from '@/modules/bgm/model';
import { normalizeSettings } from '@/host/settings';

const tracks = [
    { id: 't-school', name: '放学后', keywords: ['教室', '学校'] },
    { id: 't-rain', name: '雨のように', keywords: ['雨'] },
    { id: 't-night', name: '夜曲', keywords: ['夜', '晚上'] },
];

describe('场景 BGM', () => {
    afterEach(() => enableDirective('bgm', false));

    it('关键词与曲名解析', () => {
        expect(parseKeywords('教室, 放学后，雨 、 教室')).toEqual(['教室', '放学后', '雨']);
        expect(trackNameOf('雨のように.mp3')).toBe('雨のように');
        expect(trackNameOf('.ogg')).toBe('未命名曲目');
    });

    it('场景打分：地点 3 分，时段/天气各 1 分', () => {
        expect(scoreTrack(tracks[0]!, { location: '学校教室', time: '黄昏', weather: '晴' })).toBe(3);
        expect(scoreTrack(tracks[1]!, { location: '街道', time: '', weather: '大雨' })).toBe(1);
        expect(scoreTrack(tracks[2]!, { location: '', time: '', weather: '' })).toBe(0);
    });

    it('按游标选曲：场景自动选曲 → 标签指定 → 地点变化后回到自动 → 停', () => {
        enableDirective('bgm', true);
        const steps = buildScript([
            parseFloor(0, 'a', false, '[igs-scene:教室|下午|晴]上课了。'),
            parseFloor(1, 'a', false, '[igs-bgm:夜曲]气氛变了。'),
            parseFloor(2, 'a', false, '[igs-scene:街道|傍晚|雨]下雨了。'),
            parseFloor(3, 'a', false, '[igs-bgm:停]安静。'),
            parseFloor(4, 'a', false, '[igs-bgm:不存在的曲子]还是雨。'),
        ]);
        const at = (text: string) => steps.findIndex((s) => s.event.kind === 'narration' && s.event.text === text);
        expect(pickTrack(steps, at('上课了。'), tracks)).toBe('t-school');
        expect(pickTrack(steps, at('气氛变了。'), tracks)).toBe('t-night');
        expect(pickTrack(steps, at('下雨了。'), tracks)).toBe('t-rain');
        expect(pickTrack(steps, at('安静。'), tracks)).toBeNull();
        expect(pickTrack(steps, at('还是雨。'), tracks)).toBe('t-rain');
        expect(pickTrack(steps, at('上课了。'), [])).toBeNull();
    });

    it('BGM 步不可见：游标推进时跳过', () => {
        enableDirective('bgm', true);
        const steps = buildScript([parseFloor(0, 'a', false, '甲[igs-bgm:夜曲]乙')]);
        expect(steps.map((s) => s.event.kind)).toEqual(['narration', 'bgm', 'narration']);
        expect(nextVisibleIndex(steps, 0)).toBe(2);
    });

    it('没有曲目时不注入；有曲目时列出曲名', () => {
        expect(buildBgmPrompt([])).toBe('');
        expect(buildBgmPrompt(tracks)).toContain('可用曲目：放学后、雨のように、夜曲');
    });

    it('播放选项规范化', () => {
        expect(normalizeSettings({}).bgm).toEqual({ volume: 0.6, muted: false, foregroundOnly: true });
        expect(normalizeSettings({ bgm: { volume: 3, muted: true, foregroundOnly: false } } as never).bgm).toEqual({ volume: 0.6, muted: true, foregroundOnly: false });
    });
});
