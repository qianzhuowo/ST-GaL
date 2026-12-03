import { describe, expect, it } from 'vitest';
import {
    MONEY_ID,
    activeManualCount,
    addManualOp,
    barsText,
    blankStatsStore,
    buildStatsPrompt,
    defaultStatsConfig,
    foldStats,
    normalizeStatsConfig,
    normalizeStatsStore,
    parseBarsText,
    parseStatsTags,
    pruneManual,
    type StatsFloor,
} from '@/modules/stats/model';
import { normalizeSettings } from '@/host/settings';

const config = { ...defaultStatsConfig(), initialMoney: 200 };
const floor = (index: number, text: string, gains: StatsFloor['gains'] = [], swipeId = 0): StatsFloor => ({ index, swipeId, text, gains });
const item = (name: string, count = 1) => ({ kind: 'item' as const, name, count, note: '' });

describe('parseStatsTags', () => {
    it('数值条：档位与整数，未知名称忽略', () => {
        expect(parseStatsTags('[igs-stat:体力-中|压力+5|魔力+9]', config.bars)).toEqual([
            { kind: 'stat', bar: 'stamina', delta: -15 },
            { kind: 'stat', bar: 'stress', delta: 5 },
        ]);
        expect(parseStatsTags('【igs-stat：压力＋重】', config.bars)).toEqual([{ kind: 'stat', bar: 'stress', delta: 30 }]);
    });

    it('金钱：方向 + 档位或正整数；看不懂的方向忽略', () => {
        expect(parseStatsTags('[igs-money:花费|普通|买早餐][igs-money:收入|1,200|打工][igs-money:随便|100|x]', config.bars)).toEqual([
            { kind: 'money', delta: -100, reason: '买早餐' },
            { kind: 'money', delta: 1200, reason: '打工' },
        ]);
    });

    it('使用物品：数量缺省为 1', () => {
        expect(parseStatsTags('[igs-use:回复药][igs-use:绷带|3]', config.bars)).toEqual([
            { kind: 'use', item: '回复药', count: 1 },
            { kind: 'use', item: '绷带', count: 3 },
        ]);
    });
});

describe('foldStats', () => {
    it('按楼层累加，单楼每条最多 ±30，结果夹在 0..上限', () => {
        const v = foldStats([
            floor(0, '[igs-stat:体力-重|体力-重]'),
            floor(1, '[igs-stat:体力+重|压力-重]'),
        ], blankStatsStore(), config);
        expect(v.bars.map((b) => b.value)).toEqual([100, 0]);
        const w = foldStats([floor(0, '[igs-stat:体力-重|体力-重]')], blankStatsStore(), config);
        expect(w.bars[0]!.value).toBe(70);
    });

    it('余额不够的花费不扣，记为买不起', () => {
        const v = foldStats([floor(0, '[igs-money:花费|昂贵|买手机][igs-money:花费|普通|吃饭]')], blankStatsStore(), config);
        expect(v.money).toBe(100);
        expect(v.shortfalls).toEqual([{ floor: 0, amount: 500, reason: '买手机' }]);
        expect(buildStatsPrompt(v, config, 0, false)).toContain('买手机');
        expect(buildStatsPrompt(v, config, 1, false)).not.toContain('买手机');
    });

    it('背包 = 获得 − 使用；持有不够的使用跳过', () => {
        const v = foldStats([
            floor(0, '', [item('回复药', 2)]),
            floor(1, '[igs-use:回复药][igs-use:钥匙]'),
        ], blankStatsStore(), config);
        expect(v.inventory.map((i) => [i.name, i.held])).toEqual([['回复药', 1]]);
        expect(v.skipped).toBe(1);
    });

    it('手动操作只在记录时的回复上生效', () => {
        const store = blankStatsStore();
        addManualOp(store, 1, 0, { kind: 'discard', item: '回复药', count: 1 });
        addManualOp(store, 1, 0, { kind: 'set', target: MONEY_ID, value: 999 });
        const base = [floor(0, '', [item('回复药', 2)])];
        const on = foldStats([...base, floor(1, '', [], 0)], store, config);
        expect(on.money).toBe(999);
        expect(on.inventory[0]!.held).toBe(1);
        expect(activeManualCount([...base, floor(1, '', [], 0)], store)).toBe(2);
        const off = foldStats([...base, floor(1, '', [], 1)], store, config);
        expect(off.money).toBe(200);
        expect(off.inventory[0]!.held).toBe(2);
        expect(activeManualCount([...base, floor(1, '', [], 1)], store)).toBe(0);
    });

    it('删楼后去掉之后楼层的手动操作', () => {
        const store = blankStatsStore();
        addManualOp(store, 0, 0, { kind: 'set', target: 'stamina', value: 10 });
        addManualOp(store, 3, 0, { kind: 'set', target: 'stamina', value: 20 });
        expect(pruneManual(store, 2)).toBe(true);
        expect(Object.keys(store.manual)).toEqual(['0']);
        expect(pruneManual(store, 2)).toBe(false);
    });
});

describe('配置与存储规范化', () => {
    it('数值条文本互转，去重并限制 6 条', () => {
        const bars = parseBarsText('体力:100:80, 饥饿：50：0, 体力:1:1, , 魔力');
        expect(bars.map((b) => [b.name, b.max, b.initial])).toEqual([['体力', 100, 80], ['饥饿', 50, 0], ['魔力', 100, 0]]);
        expect(barsText(bars)).toBe('体力:100:80, 饥饿:50:0, 魔力:100:0');
        expect(parseBarsText('a,b,c,d,e,f,g').length).toBe(6);
    });

    it('设置缺省给默认数值条，坏数据被修正', () => {
        expect(normalizeSettings({}).stats).toEqual(defaultStatsConfig());
        expect(normalizeStatsConfig({ bars: [{ name: '体力', max: -5, initial: 999 }], currency: '', initialMoney: 'x' })).toEqual({
            bars: [{ id: '体力', name: '体力', max: 1, initial: 1 }],
            currency: '元',
            initialMoney: 0,
        });
    });

    it('存储规范化丢弃坏条目', () => {
        expect(normalizeStatsStore({ manual: { 2: [{ swipe: 1, op: { kind: 'use', item: '药', count: 2 } }, { op: { kind: 'boom' } }], x: [] } })).toEqual({
            manual: { 2: [{ swipe: 1, op: { kind: 'use', item: '药', count: 2 } }] },
        });
    });
});
