import { afterEach, describe, expect, it } from 'vitest';
import { enableDirective, parseEvents } from '@/parse/directive-tags';
import { buildDiary, buildMap, buildRelations } from '@/modules/profile/model';

const floors = (texts: string[]) => texts.map((t, i) => ({ floor: i, events: parseEvents(t) }));

describe('资料页', () => {
    afterEach(() => enableDirective('item', false));

    it('日记：按时间分段，汇总地点、人物、物品；开头没写时间也记录', () => {
        enableDirective('item', true);
        const d = buildDiary(floors([
            '[igs-char:小雪|微笑|早。]',
            '[igs-scene:教室|早上|晴][igs-char:小雪|微笑|上课了][igs-char:老师|平和|安静]',
            '[igs-scene:走廊||][igs-item:便当|1|小雪做的]',
            '[igs-scene:天台|午后|晴][igs-char:小雪|害羞|给你]',
        ]));
        expect(d.map((e) => e.time)).toEqual(['', '早上', '午后']);
        expect(d[1]).toMatchObject({ locations: ['教室', '走廊'], people: ['小雪', '老师'], items: ['便当'], firstFloor: 1, lastFloor: 2 });
        expect(d[2]!.locations).toEqual(['天台']);
    });

    it('地图：按首次到访排序，连续停留只算一次到访', () => {
        const m = buildMap(floors([
            '[igs-scene:教室|早上|]', '[igs-scene:教室|中午|]', '[igs-scene:天台||]', '[igs-scene:教室|放学|]',
        ]));
        expect(m.map((p) => [p.name, p.order, p.visits])).toEqual([['教室', 1, 2], ['天台', 2, 1]]);
        expect(m[0]!.lastFloor).toBe(3);
    });

    it('人物关系：有状态的按好感排前，其余按出场先后；只有状态记录的也列出', () => {
        const r = buildRelations(floors([
            '[igs-char:甲|平和|一][igs-char:乙|平和|二]', '[igs-thought:丙|平和|三][igs-char:甲|平和|四]',
        ]), { 乙: { favor: 10, outfit: '', mood: '' }, 甲: { favor: 40, outfit: '校服', mood: '开心' }, 丁: { favor: -5, outfit: '', mood: '' } });
        expect(r.map((x) => x.name)).toEqual(['甲', '乙', '丁', '丙']);
        expect(r[0]!.lines).toBe(2);
        expect(r[2]!.lines).toBe(0);
        expect(buildRelations(floors(['[igs-char:甲|平和|一]']), null)[0]!.state).toBeNull();
    });
});
