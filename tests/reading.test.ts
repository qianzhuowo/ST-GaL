import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { parseFloor } from '@/parse/directive-tags';
import { buildScript } from '@/stage/script';
import { adjacentFloor, floorPages, positionAt, resolvePosition, textHash, textHead } from '@/reading/position';
import {
    LOCAL_SAVE_DELAY,
    READING_METADATA_KEY,
    READING_STORAGE_PREFIX,
    createReadingProgress,
    decodeIdSet,
    encodeIdSet,
    mergeReadingData,
    type ReadingData,
} from '@/reading/progress';
import { createReaderStore, hostReadingProgress } from '@/ui/reader-store';
import { defaultSettings } from '@/host/settings';
import type { Host } from '@/host/context';

const ai = (floor: number, lines: string[]) => parseFloor(floor, '纱织', false, lines.map((l) => `[igs-char:纱织|开心|${l}]`).join(''));
const sample = () => buildScript([ai(0, ['甲一', '甲二', '甲三']), parseFloor(1, 'user', true, '好'), ai(2, ['乙一', '乙二'])]);
const texts = new Map<number, string>([[0, 'f0'], [1, 'f1'], [2, 'f2']]);
const textOf = (f: number) => texts.get(f);

describe('位置换算', () => {
    it('全局下标 → 楼号 + 楼内第几页 + head / hash', () => {
        const steps = sample();
        const pos = positionAt(steps, 1, textOf)!;
        expect(pos).toMatchObject({ floor: 0, page: 1, total: 3, head: textHead('纱织甲二'), hash: textHash('f0') });
        expect(positionAt(steps, 3, textOf)).toMatchObject({ floor: 1, page: 0, total: 1 });
    });

    it('流式中的楼、没取到正文的楼不记 hash', () => {
        const steps = sample();
        expect(positionAt(steps, 4, textOf, 2)!.hash).toBe('');
        expect(positionAt(steps, 1, () => undefined)!.hash).toBe('');
    });

    it('原样找回；楼内前面插了一页按 head 找回同一页', () => {
        const pos = { ...positionAt(sample(), 1, textOf)! };
        expect(resolvePosition(sample(), pos, textOf)).toMatchObject({ index: 1, page: 1, reason: 'exact' });
        const edited = buildScript([ai(0, ['新的开头', '甲一', '甲二', '甲三']), parseFloor(1, 'user', true, '好'), ai(2, ['乙一', '乙二'])]);
        const found = resolvePosition(edited, pos, (f) => (f === 0 ? 'f0-edited' : textOf(f)));
        expect(found).toMatchObject({ floor: 0, page: 2, reason: 'head' });
        expect(edited[found.index]!.event).toMatchObject({ text: '甲二' });
    });

    it('楼文本变了且 head 找不到：退回本楼第 1 页；没变但分页变了：夹在范围内', () => {
        const pos = { ...positionAt(sample(), 2, textOf)! };
        const rewritten = buildScript([ai(0, ['完全', '不同']), ai(2, ['乙一'])]);
        expect(resolvePosition(rewritten, pos, (f) => (f === 0 ? 'other' : textOf(f)))).toMatchObject({ floor: 0, page: 0, reason: 'changed' });
        expect(resolvePosition(rewritten, { ...pos, head: '' }, textOf)).toMatchObject({ page: 1, reason: 'clamped' });
    });

    it('楼没了退到前面最近的楼；没有前面的楼退到第一楼', () => {
        const steps = sample();
        expect(resolvePosition(steps, { floor: 5, page: 3, head: 'x', hash: '' }, textOf)).toMatchObject({ floor: 2, page: 0, reason: 'missing' });
        const later = buildScript([ai(4, ['丙'])]);
        expect(resolvePosition(later, { floor: 1, page: 0, head: '', hash: '' }, textOf)).toMatchObject({ floor: 4, reason: 'missing' });
        expect(resolvePosition([], { floor: 1, page: 0, head: '', hash: '' }, textOf).index).toBe(-1);
    });

    it('相邻楼可跳过用户楼', () => {
        const map = floorPages(sample());
        expect(adjacentFloor(map, 0, 1)).toBe(1);
        expect(adjacentFloor(map, 0, 1, (f) => f === 1)).toBe(2);
        expect(adjacentFloor(map, 2, -1, (f) => f === 1)).toBe(0);
        expect(adjacentFloor(map, 2, 1)).toBe(-1);
    });
});

describe('进度数据', () => {
    it('已读楼压成区间串，空串不是第 0 楼', () => {
        expect(encodeIdSet([4, 0, 1, 2, 6, 8, 9])).toBe('0-2,4,6,8-9');
        expect([...decodeIdSet('0-2,4')]).toEqual([0, 1, 2, 4]);
        expect(decodeIdSet('').size).toBe(0);
    });

    it('合并：last 取更新的、far 取更远的、已读并集、读一半取较大页且去掉已读完的楼', () => {
        const p = (floor: number, page: number, at: number) => ({ floor, page, head: '', hash: '', at });
        const merged = mergeReadingData(
            { last: p(5, 0, 200), far: p(5, 0, 200), read: '0-2', partial: { 3: 1, 4: 0 } },
            { last: p(8, 1, 100), far: p(8, 1, 100), read: '3', partial: { 4: 2, 6: 1 } },
        );
        expect(merged.last).toMatchObject({ floor: 5, at: 200 });
        expect(merged.far).toMatchObject({ floor: 8, page: 1 });
        expect(merged.read).toBe('0-3');
        expect(merged.partial).toEqual({ 4: 2, 6: 1 });
        expect(mergeReadingData(null, 'junk')).toMatchObject({ last: null, far: null, read: '', partial: {} });
    });
});

function memoryStorage() {
    const map = new Map<string, string>();
    return { map, getItem: (k: string) => map.get(k) ?? null, setItem: vi.fn((k: string, v: string) => { map.set(k, v); }) };
}

function fakeMeta(chatId = 'c1', initial: unknown = undefined) {
    const meta: Record<string, unknown> = { [READING_METADATA_KEY]: initial };
    const current = { id: chatId };
    const api = {
        chatId: () => current.id,
        read: () => meta[READING_METADATA_KEY],
        mirror: vi.fn((d: ReadingData) => { meta[READING_METADATA_KEY] = d; }),
        write: vi.fn((d: ReadingData) => { meta[READING_METADATA_KEY] = d; return true; }),
    };
    return { meta, current, api };
}

describe('进度运行时', () => {
    afterEach(() => vi.useRealTimers());

    it('记页：far 不倒退；读完末页算已读，中间页记读一半；流式中不算已读', () => {
        const progress = createReadingProgress({ storage: () => memoryStorage(), now: () => 1 });
        progress.open('c1');
        progress.note({ floor: 2, page: 1, total: 3, head: 'a', hash: 'h', streaming: false });
        progress.note({ floor: 0, page: 0, total: 1, head: 'b', hash: 'h', streaming: false });
        expect(progress.last()).toMatchObject({ floor: 0 });
        expect(progress.far()).toMatchObject({ floor: 2, page: 1 });
        expect(progress.floorState(0)).toBe('read');
        expect(progress.floorState(2)).toBe('partial');
        expect(progress.isPageRead(2, 1)).toBe(true);
        expect(progress.isPageRead(2, 2)).toBe(false);
        progress.note({ floor: 4, page: 0, total: 1, head: 'c', hash: 'should-drop', streaming: true });
        expect(progress.floorState(4)).toBe('unread');
        expect(progress.last()).toMatchObject({ floor: 4, hash: '' });
    });

    it('本机写入节流：同楼连续翻页合并成一次，读完一楼立刻写；全程不碰聊天元数据', () => {
        vi.useFakeTimers();
        const store = memoryStorage();
        const { api } = fakeMeta();
        const progress = createReadingProgress({ storage: () => store, metadata: api });
        progress.open('c1');
        for (let page = 0; page < 4; page++) progress.note({ floor: 1, page, total: 6, head: `p${page}`, hash: 'h', streaming: false });
        expect(store.setItem).not.toHaveBeenCalled();
        vi.advanceTimersByTime(LOCAL_SAVE_DELAY);
        expect(store.setItem).toHaveBeenCalledTimes(1);
        progress.note({ floor: 1, page: 5, total: 6, head: 'p5', hash: 'h', streaming: false });
        expect(store.setItem).toHaveBeenCalledTimes(2);
        expect(api.write).not.toHaveBeenCalled();
        expect(progress.stats).toMatchObject({ localWrites: 2, metadataWrites: 0 });
        expect(JSON.parse(store.map.get(`${READING_STORAGE_PREFIX}c1`)!).read).toBe('1');
    });

    it('flush 写回元数据一次；内容没变不再写；聊天已切走不写', () => {
        const { api, current } = fakeMeta();
        const progress = createReadingProgress({ storage: () => memoryStorage(), metadata: api });
        progress.open('c1');
        progress.note({ floor: 0, page: 0, total: 2, head: 'a', hash: 'h', streaming: false });
        progress.flush();
        progress.flush();
        expect(api.write).toHaveBeenCalledTimes(1);
        progress.note({ floor: 0, page: 1, total: 2, head: 'b', hash: 'h', streaming: false });
        current.id = 'other';
        progress.flush();
        expect(api.write).toHaveBeenCalledTimes(1);
    });

    it('打开时本机与元数据合并一次；元数据原样没变时关闭不写回', () => {
        const store = memoryStorage();
        const p = (floor: number, at: number) => ({ floor, page: 0, head: '', hash: '', at });
        store.map.set(`${READING_STORAGE_PREFIX}c1`, JSON.stringify({ last: p(3, 50), far: p(3, 50), read: '0-1', partial: {} }));
        const { api } = fakeMeta('c1', { last: p(6, 90), far: p(6, 90), read: '2', partial: { 4: 0 } });
        const progress = createReadingProgress({ storage: () => store, metadata: api });
        const data = progress.open('c1');
        expect(data.last).toMatchObject({ floor: 6 });
        expect(data.read).toBe('0-2');
        expect(data.partial).toEqual({ 4: 0 });
        const fresh = fakeMeta('c1', { last: p(6, 90), far: p(6, 90), read: '2', partial: {} });
        const same = createReadingProgress({ storage: () => memoryStorage(), metadata: fresh.api });
        same.open('c1');
        same.flush();
        expect(fresh.api.write).not.toHaveBeenCalled();
    });
});

// ===== 阅读器 store：接上进度后的导航、续读、找回 =====
function makeHost(chat: Array<Record<string, unknown> | null>, options: { kind?: Host['kind']; ttMessages?: Array<Record<string, unknown>> } = {}) {
    const chatMetadata: Record<string, unknown> = {};
    const saveMetadata = vi.fn(async () => {});
    const ctx = {
        chat, chatMetadata, saveMetadata,
        getCurrentChatId: () => 'chat-a',
        extensionSettings: {}, saveSettingsDebounced: () => {},
        eventSource: { on: () => {} }, eventTypes: {},
        characters: [], getRequestHeaders: () => ({}),
    };
    const tt = options.ttMessages ? {
        api: { chat: { current: { handle: () => ({ history: { tail: async () => ({ startIndex: 0, messages: options.ttMessages, hasMoreBefore: false }), before: async () => { throw new Error('no'); } } }) } } },
    } : undefined;
    const host = { ok: true, kind: options.kind ?? 'sillytavern', ctx: () => ctx, tt } as unknown as Host;
    return { host, ctx, saveMetadata };
}

const msg = (lines: string[], isUser = false) => ({ name: isUser ? 'me' : '纱织', is_user: isUser, is_system: false, mes: isUser ? lines.join('') : lines.map((l) => `[igs-char:纱织|开心|${l}]`).join('') });
const chatFixture = () => [msg(['一楼1', '一楼2', '一楼3']), msg(['我说话'], true), msg(['三楼1', '三楼2']), msg(['我又说'], true), msg(['五楼1', '五楼2', '五楼3'])];

describe('阅读器 store 与进度', () => {
    afterEach(() => localStorage.clear());

    it('新楼从首句开始，同楼继续流入与切布局不抢进度，旧句方向不跟着换席', async () => {
        const chat = [msg(['甲'])];
        const { host } = makeHost(chat);
        const store = createReaderStore(host, defaultSettings());
        store.stageSize.value = { width: 1200, height: 720 };
        await store.refresh();
        chat.push({ ...msg([]), mes: '[igs-char:乙|开心|开头]' });
        await store.refresh();
        expect(store.nvlSide(store.current.value!)).toBe('right');
        chat[1]!.mes += '[igs-char:丙|开心|中段][igs-char:乙|开心|末尾]';
        await store.refresh();
        store.setLayout('nvl');
        expect(store.position.value).toMatchObject({ floor: 1, page: 0 });
        store.next();
        expect(store.nvlCast.value).toEqual(['丙', '乙']);
        expect(store.cast.value).toEqual(['纱织', '乙', '丙']);
        expect(store.nvlSide(store.current.value!)).toBe('left');
        store.lastPage();
        expect(store.nvlSide(store.current.value!)).toBe('right');
        store.stageSize.value = { width: 390, height: 800 };
        expect(store.nvlSide(store.current.value!)).toBe('right');
        expect(store.nvlSide(store.steps.value[1]!)).toBe('right');
        store.go(0);
        expect(store.nvlSide(store.current.value!)).toBe('center');
        store.stageSize.value = { width: 1200, height: 720 };
        expect(store.nvlSide(store.current.value!)).toBe('center');
        store.jumpToEnd();
        for (const layout of ['adv', 'log', 'nvl'] as const) {
            store.setLayout(layout);
            chat.push(msg(['一', '二', '三']));
            await store.refresh();
            expect(store.position.value).toMatchObject({ floor: chat.length - 1, page: 0 });
            store.lastPage();
        }
    });

    it('没有进度：留在最新；上一轮 / 下一轮跳过用户楼到 AI 楼第一页；第一页 / 最后一页在本楼内', async () => {
        const { host } = makeHost(chatFixture());
        const store = createReaderStore(host, defaultSettings());
        await store.refresh();
        expect(store.position.value).toMatchObject({ floor: 4, page: 2 });
        expect(store.resumeOffer.value).toBeNull();
        store.prevTurn();
        expect(store.position.value).toMatchObject({ floor: 2, page: 0 });
        store.prevTurn();
        expect(store.position.value).toMatchObject({ floor: 0, page: 0 });
        expect(store.hasPrevTurn.value).toBe(false);
        store.lastPage();
        expect(store.position.value).toMatchObject({ floor: 0, page: 2 });
        store.firstPage();
        expect(store.position.value).toMatchObject({ floor: 0, page: 0 });
        store.nextTurn();
        expect(store.position.value).toMatchObject({ floor: 2, page: 0 });
        // 下一页读到末页自动进下一楼（用户楼也照常翻到）
        store.next(); store.next();
        expect(store.position.value).toMatchObject({ floor: 3, page: 0 });
    });

    it('翻页 → 关闭 → 重开：出现续读提示；继续回到原位；全程元数据只在关闭时写一次', async () => {
        const { host, ctx, saveMetadata } = makeHost(chatFixture());
        const first = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await first.refresh();
        first.prevTurn(); first.prevTurn(); first.next();
        expect(first.position.value).toMatchObject({ floor: 0, page: 1 });
        await nextTick();
        expect(saveMetadata).not.toHaveBeenCalled();
        first.flushProgress();
        expect(saveMetadata).toHaveBeenCalledTimes(1);
        expect((ctx.chatMetadata[READING_METADATA_KEY] as ReadingData).last).toMatchObject({ floor: 0, page: 1 });

        const second = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await second.refresh();
        expect(second.position.value).toMatchObject({ floor: 4 });
        expect(second.resumeOffer.value).toMatchObject({ floor: 0, page: 1 });
        second.acceptResume();
        expect(second.position.value).toMatchObject({ floor: 0, page: 1 });
        expect(second.resumeOffer.value).toBeNull();
    });

    it('读到的就是最新楼：直接回到那一页，不提示', async () => {
        const { host } = makeHost(chatFixture());
        const a = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await a.refresh();
        a.firstPage();
        a.flushProgress();
        const b = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await b.refresh();
        expect(b.resumeOffer.value).toBeNull();
        expect(b.position.value).toMatchObject({ floor: 4, page: 0 });
    });

    it('打开后的自动定位不算读过；收起续读提示后才开始记', async () => {
        const { host } = makeHost(chatFixture());
        const a = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await a.refresh();
        a.prevTurn(); a.prevTurn();
        a.flushProgress();
        const b = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await b.refresh();
        await nextTick();
        expect(b.progress.floorState(4)).toBe('unread');
        b.dismissResume();
        expect(b.progress.floorState(4)).toBe('read');
        expect(b.progress.last()).toMatchObject({ floor: 4 });
    });

    it('正在读的楼被编辑（前面插了一句）：重建后按 head 找回同一句', async () => {
        const chat = chatFixture();
        const { host } = makeHost(chat);
        const store = createReaderStore(host, defaultSettings());
        await store.refresh();
        store.prevTurn(); store.next();
        expect(store.current.value?.event).toMatchObject({ text: '三楼2' });
        chat[2] = msg(['插进来的', '三楼1', '三楼2']);
        await store.refresh();
        expect(store.current.value?.event).toMatchObject({ text: '三楼2' });
        expect(store.position.value).toMatchObject({ floor: 2, page: 2 });
    });

    it('日志的已读标记跟着进度走', async () => {
        const { host } = makeHost(chatFixture());
        const store = createReaderStore(host, defaultSettings());
        await store.refresh();
        store.prevTurn();
        const steps = store.steps.value;
        const third = steps.filter((s) => s.floor === 2);
        expect(store.isStepRead(third[0]!)).toBe(true);
        expect(store.isStepRead(third[1]!)).toBe(false);
        expect(store.isStepRead(steps.find((s) => s.floor === 0)!)).toBe(false);
    });

    it('tt 的 chat 有 null 槽位：走分页 API 读楼，位置与哈希照常', async () => {
        const full = chatFixture();
        const sparse: Array<Record<string, unknown> | null> = full.map((m, i) => (i < 2 ? null : m));
        const { host } = makeHost(sparse, { kind: 'tauritavern', ttMessages: full });
        const store = createReaderStore(host, defaultSettings());
        await store.refresh();
        store.prevTurn(); store.prevTurn();
        expect(store.position.value).toMatchObject({ floor: 0, page: 0, total: 3, hash: textHash(full[0]!.mes) });
    });
});
