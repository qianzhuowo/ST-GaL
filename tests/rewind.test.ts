import { describe, expect, it } from 'vitest';
import { truncateReadingData, encodeIdSet, type ReadingData } from '@/reading/progress';
import { REWIND_PENDING_KEY, rewindFrom, takeRewindPending } from '@/reading/rewind';
import type { Host } from '@/host/context';

const pos = (floor: number, page = 0) => ({ floor, page, head: `h${floor}`, hash: `x${floor}`, at: 1 });
const slot = (key: string, floor: number) => ({ key, name: '', at: 1, floor, page: 0, head: '', hash: '', summary: '', thumb: '', place: '', swipe: null });

function sample(): ReadingData {
    return {
        v: 1,
        last: pos(9, 1),
        far: pos(9, 2),
        read: encodeIdSet([0, 1, 2, 4, 5, 6, 7, 8]),
        partial: { 3: 1, 9: 2 },
        quick: slot('quick', 8) as any,
        slots: [slot('a', 2), slot('b', 5), slot('c', 7)] as any,
    };
}

function memoryStorage() {
    const map = new Map<string, string>();
    return { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => void map.set(k, v), removeItem: (k: string) => void map.delete(k), map };
}

function fakeHost(options: { chatId?: string; swipe?: number; result?: any; slash?: boolean } = {}) {
    const calls: string[] = [];
    const ctx: Record<string, any> = {
        getCurrentChatId: () => options.chatId ?? 'orig',
        chat: Array.from({ length: 10 }, () => ({ swipe_id: options.swipe ?? 0 })),
    };
    if (options.slash !== false) {
        ctx.executeSlashCommandsWithOptions = async (cmd: string) => { calls.push(cmd); return options.result ?? { pipe: 'orig - Branch #5' }; };
    }
    return { host: { ok: true, kind: 'sillytavern', ctx: () => ctx } as unknown as Host, calls };
}

describe('重来：截断进度', () => {
    it('last = 目标、far 超出时 = 目标、已读/读一半/存档/快速档只留 ≤ 目标楼', () => {
        const target = pos(5, 1);
        const out = truncateReadingData(sample(), 5, target);
        expect(out.last).toEqual(target);
        expect(out.far).toEqual(target);
        expect(out.read).toBe('0-2,4-5');
        expect(out.partial).toEqual({ 3: 1 });
        expect(out.quick).toBeNull();
        expect(out.slots.map((s) => s.key)).toEqual(['a', 'b']);
    });

    it('far 在目标楼以内就保留；不改入参', () => {
        const data = sample();
        data.far = pos(4);
        const before = JSON.stringify(data);
        expect(truncateReadingData(data, 5, pos(5)).far).toEqual(pos(4));
        expect(JSON.stringify(data)).toBe(before);
    });
});

describe('重来：建分支与交接', () => {
    it('成功：调 /branch-create 楼号，写待办；新聊天里取走并整体替换', async () => {
        const storage = memoryStorage();
        const { host, calls } = fakeHost();
        const res = await rewindFrom({ floor: 5, page: 0, head: '', hash: '', swipe: null }, { host, data: sample, storage: () => storage, now: () => 1000 });
        expect(res).toEqual({ ok: true, branch: 'orig - Branch #5' });
        expect(calls).toEqual(['/branch-create 5']);
        expect(takeRewindPending('orig', { storage: () => storage, now: () => 1000 })).toBeNull(); // 原聊天不取
        expect(takeRewindPending('other', { storage: () => storage, now: () => 1000 })).toBeNull(); // 名字对不上不取
        const got = takeRewindPending('orig - Branch #5.jsonl', { storage: () => storage, now: () => 1000 });
        expect(got?.seed.slots.map((s) => s.key)).toEqual(['a', 'b']);
        expect(got?.pos.floor).toBe(5);
        expect(storage.map.has(REWIND_PENDING_KEY)).toBe(false);
    });

    it('分支没建成：清待办、什么都没改', async () => {
        const storage = memoryStorage();
        const { host } = fakeHost({ result: { isError: true, pipe: '' } });
        const res = await rewindFrom({ floor: 5, page: 0, head: '', hash: '', swipe: null }, { host, data: sample, storage: () => storage });
        expect(res).toMatchObject({ ok: false, reason: 'branch-failed' });
        expect(storage.map.size).toBe(0);
    });

    it('不支持斜杠命令 / 楼不存在：不写待办', async () => {
        const storage = memoryStorage();
        expect(await rewindFrom({ floor: 5, page: 0, head: '', hash: '', swipe: null }, { host: fakeHost({ slash: false }).host, data: sample, storage: () => storage }))
            .toMatchObject({ ok: false, reason: 'branch-unsupported' });
        expect(await rewindFrom({ floor: 50, page: 0, head: '', hash: '', swipe: null }, { host: fakeHost().host, data: sample, storage: () => storage }))
            .toMatchObject({ ok: false, reason: 'floor-missing' });
        expect(storage.map.size).toBe(0);
    });

    it('存档时版本不同：先失败要确认；同意后用当前版本、定位到那一楼第一页', async () => {
        const storage = memoryStorage();
        const { host, calls } = fakeHost({ swipe: 2 });
        const target = { floor: 5, page: 3, head: 'h', hash: 'x', swipe: 0 };
        expect(await rewindFrom(target, { host, data: sample, storage: () => storage })).toMatchObject({ ok: false, reason: 'swipe-changed' });
        expect(calls).toEqual([]);
        expect((await rewindFrom(target, { host, data: sample, storage: () => storage, useCurrentSwipe: true })).ok).toBe(true);
        const got = takeRewindPending('orig - Branch #5', { storage: () => storage });
        expect(got?.pos).toMatchObject({ floor: 5, page: 0, head: '', hash: '' });
    });

    it('待办 10 分钟后作废', async () => {
        const storage = memoryStorage();
        await rewindFrom({ floor: 5, page: 0, head: '', hash: '', swipe: null }, { host: fakeHost().host, data: sample, storage: () => storage, now: () => 0 });
        expect(takeRewindPending('orig - Branch #5', { storage: () => storage, now: () => 11 * 60 * 1000 })).toBeNull();
        expect(storage.map.size).toBe(0);
    });
});
