import { describe, expect, it } from 'vitest';
import { normalizeChatState, putCg, anchorKey, type CgEntry } from '@/state/chat-state';
import { buildCgRequest, parseCgPrompt } from '@/cg/prompt-writer';
import { cgContextAt } from '@/cg/context';
import { parseFloor } from '@/parse/directive-tags';
import { buildScript } from '@/stage/script';

const entry = (id: string, at: number): CgEntry => ({ imageId: id, prompt: 'p', seed: 1, width: 64, height: 64, createdAt: at });

describe('聊天状态', () => {
    it('规范化：丢弃非法锚点与无 imageId 的条目', () => {
        const s = normalizeChatState({ cg: { '3:0': { 1: entry('a', 1), 2: { prompt: 'x' } }, bad: { 1: entry('b', 1) } } });
        expect(Object.keys(s.cg)).toEqual(['3:0']);
        expect(Object.keys(s.cg['3:0']!)).toEqual(['1']);
        expect(normalizeChatState(null)).toEqual({ version: 1, cg: {}, modules: {} });
    });

    it('写入：替换同位旧图并返回其 id；超上限裁掉最旧', () => {
        const s = normalizeChatState({});
        expect(putCg(s, anchorKey(1, 0), '1', entry('a', 1), 2)).toEqual([]);
        expect(putCg(s, anchorKey(1, 0), '1', entry('b', 2), 2)).toEqual(['a']);
        putCg(s, anchorKey(2, 0), '1', entry('c', 3), 2);
        expect(putCg(s, anchorKey(3, 1), '1', entry('d', 4), 2)).toEqual(['b']);
        expect(Object.keys(s.cg).sort()).toEqual(['2:0', '3:1']);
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
