import { afterEach, describe, expect, it } from 'vitest';
import { enableDirective, parseEvents } from '@/parse/directive-tags';
import { buildItemsPrompt, collectItems, normalizeItemStore } from '@/modules/items/model';
import type { ItemEvent } from '@/stage/events';

const itemsOf = (text: string) => parseEvents(text).filter((e): e is ItemEvent => e.kind === 'item');

describe('物品标签', () => {
    afterEach(() => enableDirective('item', false));

    it('模块未开启时不解析，按普通文本处理', () => {
        const events = parseEvents('他递给你 [igs-item:旧钥匙|1|能开阁楼]。');
        expect(events.every((e) => e.kind === 'narration')).toBe(true);
    });

    it('开启后解析名称、数量、说明；数量缺省或非法时为 1；容错全角', () => {
        enableDirective('item', true);
        expect(itemsOf('[igs-item:旧钥匙|1|能开阁楼]')).toEqual([{ kind: 'item', name: '旧钥匙', count: 1, note: '能开阁楼' }]);
        expect(itemsOf('【igs-item：金币｜30个】')[0]).toMatchObject({ name: '金币', count: 30, note: '' });
        expect(itemsOf('[igs-item:信]')[0]!.count).toBe(1);
        expect(itemsOf('[igs-item:怪东西|-3|x]')[0]!.count).toBe(1);
        expect(itemsOf('[igs-item:|2|没名字]')).toEqual([]);
        const all = parseEvents('前文[igs-item:信|1]后文');
        expect(all.map((e) => e.kind)).toEqual(['narration', 'item', 'narration']);
    });
});

describe('物品记录', () => {
    it('按名称累计数量，说明取最近非空的一次，按首次获得楼层排序', () => {
        const ev = (name: string, count: number, note = ''): ItemEvent => ({ kind: 'item', name, count, note });
        const list = collectItems([
            { floor: 4, items: [ev('金币', 10, '路费')] },
            { floor: 1, items: [ev('旧钥匙', 1, '能开阁楼')] },
            { floor: 6, items: [ev('金币', 5)] },
        ]);
        expect(list.map((i) => i.name)).toEqual(['旧钥匙', '金币']);
        expect(list[1]).toMatchObject({ total: 15, note: '路费', firstFloor: 4, lastFloor: 6 });
    });

    it('注入说明带已获得物品', () => {
        const text = buildItemsPrompt([{ name: '金币', total: 15, note: '', firstFloor: 0, lastFloor: 0 }]);
        expect(text).toContain('[igs-item:名称|数量|说明]');
        expect(text).toContain('已获得：金币×15');
        expect(buildItemsPrompt([])).not.toContain('已获得');
    });

    it('存储规范化：丢弃非法条目', () => {
        expect(normalizeItemStore({ images: { 钥匙: 'g1', '': 'x', 坏: 3 } })).toEqual({ images: { 钥匙: 'g1' } });
        expect(normalizeItemStore(null)).toEqual({ images: {} });
    });
});
