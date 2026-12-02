import { describe, expect, it } from 'vitest';
import { parseFloor } from '@/parse/directive-tags';
import {
    buildScript,
    isVisibleStep,
    lastVisibleIndex,
    nextVisibleIndex,
    prevVisibleIndex,
    sceneAt,
} from '@/stage/script';

const sample = [
    parseFloor(0, '旁白', false, '[igs-scene:教室|放学后|晴]走进教室。[igs-char:小雪|喜悦|你来了！]'),
    parseFloor(1, 'user', true, '我来了。'),
    parseFloor(2, '旁白', false, '[igs-scene:|黄昏|][igs-char:小雪|害羞|校服|那个……]'),
];

describe('buildScript / 游标', () => {
    const steps = buildScript(sample);

    it('摊平保持顺序并带楼层号', () => {
        expect(steps.map((s) => [s.floor, s.event.kind])).toEqual([
            [0, 'scene'], [0, 'narration'], [0, 'say'],
            [1, 'narration'],
            [2, 'scene'], [2, 'say'],
        ]);
    });

    it('场景步不可见，游标推进自动跳过', () => {
        expect(isVisibleStep(steps[0]!)).toBe(false);
        expect(nextVisibleIndex(steps, -1)).toBe(1);
        expect(nextVisibleIndex(steps, 3)).toBe(5); // 跳过 index 4 的 scene
        expect(prevVisibleIndex(steps, 5)).toBe(3);
        expect(lastVisibleIndex(steps)).toBe(5);
    });

    it('场景状态折叠：空字段继承前值', () => {
        expect(sceneAt(steps, 2)).toEqual({ location: '教室', time: '放学后', weather: '晴' });
        // 第二个 scene 只改 time
        expect(sceneAt(steps, 5)).toEqual({ location: '教室', time: '黄昏', weather: '晴' });
    });
});
