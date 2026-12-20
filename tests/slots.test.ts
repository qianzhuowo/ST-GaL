import { describe, expect, it } from 'vitest';
import { castCapacity, castTimeline, NARROW_STAGE_WIDTH, seatCenters, seatSide } from '@/stage/slots';
import { leanDeg } from '@/stage/sprite-direction';
import type { StageEvent } from '@/stage/events';

function lastCast(events: readonly StageEvent[], capacity = 3): string[] {
    return castTimeline(events, capacity).at(-1) ?? [];
}

function say(character: string): StageEvent {
    return { kind: 'say', character, mood: '平和', outfit: '', text: '…' };
}
function scene(location: string, time = ''): StageEvent {
    return { kind: 'scene', location, time, weather: '' };
}
const narration: StageEvent = { kind: 'narration', text: '风吹过。' };

describe('castTimeline：排位', () => {
    it('一人在场时只有他一个', () => {
        expect(lastCast([say('A')])).toEqual(['A']);
    });

    it('按本场景首次开口顺序从左到右排，说话人切换时其他人不跳位', () => {
        expect(lastCast([say('A'), say('B'), say('C')])).toEqual(['A', 'B', 'C']);
        expect(lastCast([say('A'), say('B'), say('C'), say('A')])).toEqual(['A', 'B', 'C']);
        expect(lastCast([say('A'), say('B'), say('C'), say('B')])).toEqual(['A', 'B', 'C']);
    });

    it('第四人开口时挤掉最久没说话的人，剩下的仍按首次开口排', () => {
        // A 最久没说话（B、C 之后又说过）
        expect(lastCast([say('A'), say('B'), say('C'), say('B'), say('D')])).toEqual(['B', 'C', 'D']);
        // C 最久没说话
        expect(lastCast([say('A'), say('B'), say('C'), say('A'), say('B'), say('D')])).toEqual(['A', 'B', 'D']);
    });

    it('说话人必定上台：即使按最近开口他排不进前三也不会被截掉', () => {
        // 当前说话人 A 是最早开口的，且之后三人都说过话
        expect(lastCast([say('A'), say('B'), say('C'), say('D'), say('A')])).toEqual(['A', 'C', 'D']);
    });

    it('旁白页没有说话人：按最近开口取满容量', () => {
        expect(lastCast([say('A'), say('B'), say('C'), say('D'), narration])).toEqual(['B', 'C', 'D']);
    });

    it('换地点时重置排位与首次开口顺序；同一地点只改时间不重置', () => {
        const events = [scene('教室'), say('A'), say('B'), scene('天台'), say('C'), say('A')];
        expect(lastCast(events)).toEqual(['C', 'A']);
        expect(lastCast([scene('教室'), say('A'), say('B'), scene('教室', '黄昏'), say('C')])).toEqual(['A', 'B', 'C']);
        // 先前没写地点、第一次写出地点也算换场景；只改时间、不写地点的场景标签不清台
        expect(lastCast([say('A'), scene('教室'), say('B')])).toEqual(['B']);
        expect(lastCast([scene('教室'), say('A'), scene(''), say('B')])).toEqual(['A', 'B']);
    });

    it('窄屏容量 2：说话人 + 最近开口的一人', () => {
        expect(lastCast([say('A'), say('B'), say('C')], 2)).toEqual(['B', 'C']);
        expect(lastCast([say('A'), say('B'), say('C'), say('A')], 2)).toEqual(['A', 'C']);
    });

    it('旁白、插图不影响站位', () => {
        expect(lastCast([narration, say('A'), { kind: 'image', ref: '1' }])).toEqual(['A']);
    });
});

describe('castCapacity：容量', () => {
    it('宽屏 3 人；舞台宽 < 768 或竖向时 2 人；量不到时 3 人', () => {
        expect(castCapacity(1080, 680)).toBe(3);
        expect(castCapacity(NARROW_STAGE_WIDTH, 600)).toBe(3);
        expect(castCapacity(NARROW_STAGE_WIDTH - 1, 500)).toBe(2);
        expect(castCapacity(390, 844)).toBe(2);
        expect(castCapacity(900, 1000)).toBe(2);
        expect(castCapacity(0, 0)).toBe(3);
    });
});

describe('seatCenters：席位中心', () => {
    it('ADV：1 人居中、2 人 22/78、3 人 18/50/82', () => {
        expect(seatCenters('adv', 1)).toEqual([50]);
        expect(seatCenters('adv', 2)).toEqual([22, 78]);
        expect(seatCenters('adv', 3)).toEqual([18, 50, 82]);
        expect(seatCenters('adv', 0)).toEqual([]);
    });
    it('NVL 换人只替换较久未说话的槽，旁白不清台，地点变化重新单人入场', () => {
        expect(castTimeline([say('A'), say('B'), say('C'), narration, say('B'), say('A'), scene('天台'), say('C')], 'nvl'))
            .toEqual([['A'], ['A', 'B'], ['C', 'B'], ['C', 'B'], ['C', 'B'], ['A', 'B'], [], ['C']]);
    });
    it('左中右', () => {
        expect(seeSides(seatCenters('adv', 3))).toEqual(['left', 'center', 'right']);
        expect(seeSides(seatCenters('adv', 1))).toEqual(['center']);
    });
});

function seeSides(xs: readonly number[]) {
    return xs.map(seatSide);
}

describe('前倾方向（三席）', () => {
    const [l, m, r] = seatCenters('adv', 3) as [number, number, number];
    it('说话人在中间：左边的向右倾、右边的向左倾', () => {
        expect(leanDeg(l, m)).toBeGreaterThan(0);
        expect(leanDeg(r, m)).toBeLessThan(0);
    });
    it('说话人在右：左、中两人都向右倾', () => {
        expect(leanDeg(l, r)).toBeGreaterThan(0);
        expect(leanDeg(m, r)).toBeGreaterThan(0);
    });
    it('说话人在左：中、右两人都向左倾', () => {
        expect(leanDeg(m, l)).toBeLessThan(0);
        expect(leanDeg(r, l)).toBeLessThan(0);
    });
});
