import { describe, expect, it } from 'vitest';
import { normalizeChatState, putCg, anchorKey, useCgVersion, removeCg, referencedImageIds, CG_HISTORY_LIMIT, type CgVersion } from '@/state/chat-state';
import { groupByFloor, planCleanup, exportName } from '@/modules/gallery/model';
import { buildCgRequest, parseCgPrompt } from '@/cg/prompt-writer';
import { cgContextAt } from '@/cg/context';
import { parseFloor } from '@/parse/directive-tags';
import { buildScript } from '@/stage/script';

const entry = (id: string, at: number): CgVersion => ({ imageId: id, prompt: 'p', seed: 1, width: 64, height: 64, createdAt: at });

describe('聊天状态', () => {
    it('规范化：丢弃非法锚点与无 imageId 的条目', () => {
        const s = normalizeChatState({ cg: { '3:0': { 1: entry('a', 1), 2: { prompt: 'x' } }, bad: { 1: entry('b', 1) } } });
        expect(Object.keys(s.cg)).toEqual(['3:0']);
        expect(Object.keys(s.cg['3:0']!)).toEqual(['1']);
        expect(normalizeChatState(null)).toEqual({ version: 1, cg: {}, modules: {} });
    });

    it('写入：同位旧图进历史；超上限裁掉最旧插图位（连同历史）', () => {
        const s = normalizeChatState({});
        expect(putCg(s, anchorKey(1, 0), '1', entry('a', 1), 2)).toEqual([]);
        expect(putCg(s, anchorKey(1, 0), '1', entry('b', 2), 2)).toEqual([]);
        expect(s.cg['1:0']!['1']!.history.map((v) => v.imageId)).toEqual(['a']);
        putCg(s, anchorKey(2, 0), '1', entry('c', 3), 2);
        expect(putCg(s, anchorKey(3, 1), '1', entry('d', 4), 2).sort()).toEqual(['a', 'b']);
        expect(Object.keys(s.cg).sort()).toEqual(['2:0', '3:1']);
    });

    it('历史：最多保留 CG_HISTORY_LIMIT 版，超出的最旧版返回待删；重复写同一张不进历史', () => {
        const s = normalizeChatState({});
        const k = anchorKey(0, 0);
        let dropped: string[] = [];
        for (let i = 0; i <= CG_HISTORY_LIMIT + 1; i++) dropped = dropped.concat(putCg(s, k, '1', entry(`v${i}`, i)));
        expect(dropped).toEqual(['v0']);
        expect(s.cg[k]!['1']!.history).toHaveLength(CG_HISTORY_LIMIT);
        putCg(s, k, '1', entry(`v${CG_HISTORY_LIMIT + 1}`, 99));
        expect(s.cg[k]!['1']!.history).toHaveLength(CG_HISTORY_LIMIT);
    });

    it('切换版本与删除插图位', () => {
        const s = normalizeChatState({});
        const k = anchorKey(4, 0);
        putCg(s, k, '1', entry('a', 1));
        putCg(s, k, '1', entry('b', 2));
        putCg(s, k, '1', entry('c', 3));
        expect(useCgVersion(s, k, '1', 'a')).toBe(true);
        expect(s.cg[k]!['1']!.imageId).toBe('a');
        expect(s.cg[k]!['1']!.history.map((v) => v.imageId)).toEqual(['c', 'b']);
        expect(useCgVersion(s, k, '1', 'zzz')).toBe(false);
        expect([...referencedImageIds(s)].sort()).toEqual(['a', 'b', 'c']);
        expect(removeCg(s, k, '1').sort()).toEqual(['a', 'b', 'c']);
        expect(s.cg).toEqual({});
    });

    it('规范化：旧数据没有 history 时补空数组，去掉与当前版重复的历史', () => {
        const s = normalizeChatState({ cg: { '0:0': { 1: { ...entry('a', 1), history: [entry('a', 0), entry('b', 0), { bad: 1 }] } }, '1:0': { 1: entry('c', 1) } } });
        expect(s.cg['0:0']!['1']!.history.map((v) => v.imageId)).toEqual(['b']);
        expect(s.cg['1:0']!['1']!.history).toEqual([]);
    });
});

describe('CG 图库', () => {
    const DAY = 86_400_000;
    it('按楼层分组并排序', () => {
        const s = normalizeChatState({});
        putCg(s, anchorKey(10, 0), '2', entry('x', 1));
        putCg(s, anchorKey(2, 1), '1', entry('y', 1));
        putCg(s, anchorKey(10, 0), '1', entry('z', 1));
        const g = groupByFloor(s);
        expect(g.map((x) => x.floor)).toEqual([2, 10]);
        expect(g[1]!.items.map((i) => i.slot)).toEqual(['1', '2']);
    });

    it('清理：只清已删楼层上的过期 CG 与没人引用的过期图；现存楼层永不清理', () => {
        const now = 100 * DAY;
        const s = normalizeChatState({});
        putCg(s, anchorKey(0, 0), '1', entry('live-old', 0));          // 现存楼层，再旧也不清
        putCg(s, anchorKey(5, 0), '1', entry('gone-old', 0));          // 楼层已删且过期
        putCg(s, anchorKey(6, 0), '1', entry('gone-new', now - DAY));  // 楼层已删但未过期
        const records = [{ id: 'live-old', createdAt: 0 }, { id: 'orphan-old', createdAt: 0 }, { id: 'orphan-new', createdAt: now - DAY }];
        const plan = planCleanup(s, 3, records, referencedImageIds(s), now);
        expect(plan.stale).toEqual([{ key: '5:0', slot: '1' }]);
        expect(plan.orphans).toEqual(['orphan-old']);
    });

    it('导出文件名从 1 开始数，历史版带 -vN', () => {
        expect(exportName({ floor: 0, swipeId: 1, slot: '2' })).toBe('第1楼-回复2-插图2.png');
        expect(exportName({ floor: 3, swipeId: 0, slot: 'a/b' }, 2)).toBe('第4楼-回复1-插图a_b-v2.png');
    });

    it('不同 swipe 互不串图', () => {
        const s = normalizeChatState({});
        putCg(s, anchorKey(5, 0), '1', entry('a', 1));
        putCg(s, anchorKey(5, 1), '1', entry('b', 2));
        expect(s.cg['5:0']!['1']!.imageId).toBe('a');
        expect(s.cg['5:1']!['1']!.imageId).toBe('b');
    });
});

describe('插图提示词', () => {
    it('清洗：去思考块/代码块/前缀/引号/重复，取含逗号的那一行', () => {
        const raw = '<think>hmm</think>\nHere you go:\n```\nTags: "1girl, smile, smile, classroom, sunset"\n```';
        expect(parseCgPrompt(raw)).toBe('1girl, smile, classroom, sunset');
        expect(parseCgPrompt('1girl，微笑，教室')).toBe('1girl, 微笑, 教室');
        expect(parseCgPrompt('')).toBe('');
    });

    it('上下文：取插图位前后正文、当时场景与在场角色表情', () => {
        const steps = buildScript([
            parseFloor(0, '旁白', false, '[igs-scene:教室|黄昏|晴]\n[igs-char:小雪|害羞|你来了啊]'),
            parseFloor(1, 'user', true, '我推门进去'),
            parseFloor(2, '旁白', false, '[igs-char:小雪|微笑|我们走吧]\n夕阳洒在她脸上。\n[igs-img:1]\n两人并肩离开。'),
        ]);
        const index = steps.findIndex((s) => s.event.kind === 'image');
        const ctx = cgContextAt(steps, index);
        expect(ctx.scene).toEqual({ location: '教室', time: '黄昏', weather: '晴' });
        expect(ctx.cast).toEqual([{ name: '小雪', mood: '微笑' }]);
        expect(ctx.before).toContain('夕阳洒在她脸上');
        expect(ctx.before).toContain('我推门进去');
        expect(ctx.before).not.toContain('你来了啊'); // 只回看前一楼层
        expect(ctx.after).toContain('两人并肩离开');
        const req = buildCgRequest(ctx);
        expect(req).toContain('场景：教室 / 黄昏 / 晴');
        expect(req).toContain('小雪（微笑）');
        expect(() => cgContextAt(steps, 0)).toThrow();
    });
});
