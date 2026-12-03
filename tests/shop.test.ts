import { describe, expect, it } from 'vitest';
import { POINTS_ID, addManualOp, blankStatsStore, buildStatsPrompt, defaultStatsConfig, drawsSinceTop, foldStats, type StatsFloor } from '@/modules/stats/model';
import { defaultShopConfig, normalizeShopConfig, parsePoolText, parseShopItemsText, pointsAmount, rollDraw, seededRandom } from '@/modules/stats/shop';
import { normalizeSettings } from '@/host/settings';

const config = defaultStatsConfig();
const shop = defaultShopConfig();
const floor = (index: number, text: string, swipeId = 0): StatsFloor => ({ index, swipeId, text, gains: [] });

describe('积分来源', () => {
    it('单笔最多 20，只认正数', () => {
        expect(pointsAmount('+5')).toBe(5);
        expect(pointsAmount('＋50')).toBe(20);
        expect(pointsAmount('-3')).toBeNull();
    });

    it('连续 10 楼合计最多 100，超出部分不计；窗口滑过后恢复', () => {
        const floors = Array.from({ length: 12 }, (_, i) => floor(i, '[igs-points:+20|做好事]'));
        const v = foldStats(floors, blankStatsStore(), config, shop);
        // 0..4 楼各 20 = 100；5..9 楼被挡；10、11 楼窗口滑过 0、1 楼后各再计 20
        expect(v.points).toBe(140);
        expect(v.pointsCapped).toBe(100);
    });

    it('模块 9 关闭时不计积分，购买类操作不成立', () => {
        const store = blankStatsStore();
        addManualOp(store, 0, 0, { kind: 'buy', item: '回复药', price: 20 });
        const v = foldStats([floor(0, '[igs-points:+20|x]')], store, config, null);
        expect(v.points).toBe(0);
        expect(v.log.map((e) => e.status)).toEqual(['skipped']);
    });
});

describe('购买、抽奖、兑换', () => {
    const rich = [floor(0, '[igs-points:+20|a][igs-points:+20|b][igs-points:+20|c]')];

    it('购买按记下的价格扣积分、物品进背包；积分不够标灰', () => {
        const store = blankStatsStore();
        addManualOp(store, 0, 0, { kind: 'buy', item: '护身符', price: 50 });
        addManualOp(store, 0, 0, { kind: 'buy', item: '护身符', price: 50 });
        const v = foldStats(rich, store, config, shop);
        expect(v.points).toBe(10);
        expect(v.inventory.map((i) => [i.name, i.held])).toEqual([['护身符', 1]]);
        expect(v.log.map((e) => e.status)).toEqual(['ok', 'skipped']);
    });

    it('兑换单向：积分换金钱，按记下的比例', () => {
        const store = blankStatsStore();
        addManualOp(store, 0, 0, { kind: 'exchange', points: 30, rate: 10 });
        const v = foldStats(rich, store, config, shop);
        expect([v.points, v.money]).toEqual([30, 300]);
    });

    it('同一种子抽出同一结果，权重生效', () => {
        expect(rollDraw(12345, shop.pool, 0, 0)).toEqual(rollDraw(12345, shop.pool, 0, 0));
        const counts = new Map<string, number>();
        for (let s = 0; s < 2000; s++) {
            const r = rollDraw(s * 7919, shop.pool, 0, 0);
            counts.set(r.tier, (counts.get(r.tier) ?? 0) + 1);
        }
        expect(counts.get('普通')!).toBeGreaterThan(counts.get('稀有')!);
        expect(counts.get('稀有')!).toBeGreaterThan(counts.get('传说') ?? 0);
        const r = seededRandom(1);
        expect(r()).not.toBe(r());
    });

    it('保底：连续 N-1 次没出最高档，第 N 次必出；计数从回放推出', () => {
        expect(rollDraw(1, shop.pool, 9, 10)).toEqual({ tier: '传说', prize: '许愿星', top: true });
        const store = blankStatsStore();
        for (let i = 0; i < 3; i++) addManualOp(store, 0, 0, { kind: 'draw', seed: i, cost: 10, tier: '普通', prize: '纪念贴纸', top: false });
        const v = foldStats(rich, store, config, shop);
        expect(drawsSinceTop(v)).toBe(3);
        expect(v.inventory[0]).toMatchObject({ name: '纪念贴纸', held: 3 });
        addManualOp(store, 0, 0, { kind: 'draw', seed: 9, cost: 10, tier: '传说', prize: '许愿星', top: true });
        expect(drawsSinceTop(foldStats(rich, store, config, shop))).toBe(0);
    });

    it('换了回复的楼层上的操作标为 off，切回恢复', () => {
        const store = blankStatsStore();
        addManualOp(store, 0, 1, { kind: 'buy', item: '回复药', price: 20 });
        expect(foldStats(rich, store, config, shop).log[0]!.status).toBe('off');
        expect(foldStats([{ ...rich[0]!, swipeId: 1 }], store, config, shop).log[0]!.status).toBe('ok');
    });

    it('注入积分与最近一楼的随身系统操作', () => {
        const store = blankStatsStore();
        addManualOp(store, 0, 0, { kind: 'buy', item: '回复药', price: 20 });
        addManualOp(store, 0, 0, { kind: 'set', target: POINTS_ID, value: 5 });
        const text = buildStatsPrompt(foldStats(rich, store, config, shop), config, 0, true, shop);
        expect(text).toContain('积分 5');
        expect(text).toContain('购买了 回复药');
        expect(text).toContain('[igs-points:');
        expect(buildStatsPrompt(foldStats(rich, store, config, shop), config, 1, true, shop)).not.toContain('购买了');
    });
});

describe('配置', () => {
    it('商品与奖池文本解析、设置缺省', () => {
        expect(parseShopItemsText('药:15:回血\n药:1\n剑:abc')).toEqual([{ name: '药', price: 15, note: '回血' }, { name: '剑', price: 10, note: '' }]);
        expect(parsePoolText('', shop.pool)).toBe(shop.pool);
        expect(parsePoolText('小:9:糖\n大:1:金币', shop.pool).map((t) => t.prize)).toEqual(['糖', '金币']);
        expect(normalizeSettings({}).shop).toEqual(defaultShopConfig());
        expect(normalizeShopConfig({ pity: -1, rate: 0, pool: [] }).pool.length).toBe(5);
    });
});
