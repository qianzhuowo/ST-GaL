import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp, h, nextTick } from 'vue';
import {
    QUICK_SLOT_KEY,
    READING_METADATA_KEY,
    SAVE_SLOT_LIMIT,
    createReadingProgress,
    mergeReadingData,
    normalizeReadingData,
    type ReadingData,
    type SaveInput,
} from '@/reading/progress';
import { createReaderStore, hostReadingProgress, RECOVERED_NOTICE, slotLabel, SWIPE_NOTICE } from '@/ui/reader-store';
import { defaultSettings } from '@/host/settings';
import type { Host } from '@/host/context';
import SaveSlotsPane from '@/ui/saves/SaveSlotsPane.vue';

const input = (floor: number, page = 0, extra: Partial<SaveInput> = {}): SaveInput => ({
    floor, page, head: `h${floor}-${page}`, hash: 'x', thumb: '', place: '教室', swipe: 0, ...extra,
});

function fakeMeta(chatId = 'c1') {
    const meta: Record<string, unknown> = {};
    const api = {
        chatId: () => chatId,
        read: () => meta[READING_METADATA_KEY],
        mirror: vi.fn((d: ReadingData) => { meta[READING_METADATA_KEY] = d; }),
        write: vi.fn((d: ReadingData) => { meta[READING_METADATA_KEY] = d; return true; }),
    };
    return { meta, api };
}

describe('存档数据', () => {
    it('规范化：缩略图只收稳定引用（不收 data: / blob:），快速档 key 固定，档位去重、最近在前、最多 10 个', () => {
        const slot = (key: string, at: number, thumb = '') => ({ key, floor: 1, page: 0, head: '', hash: '', at, thumb, name: '', place: '', swipe: 2 });
        const data = normalizeReadingData({
            quick: { ...slot('whatever', 5), thumb: 'data:image/png;base64,xx' },
            slots: [slot('a', 1, 'cg:img1'), slot('a', 9), slot('b', 3, 'blob:http://x/1'), slot('c', 7, 'pack:纱织:bg1'), ...Array.from({ length: 12 }, (_, i) => slot(`n${i}`, 100 + i))],
        });
        expect(data.quick).toMatchObject({ key: QUICK_SLOT_KEY, thumb: '', swipe: 2 });
        expect(data.slots).toHaveLength(SAVE_SLOT_LIMIT);
        expect(data.slots[0]!.key).toBe('n11');
        const all = normalizeReadingData({ slots: [slot('a', 1, 'cg:img1'), slot('b', 3, 'blob:http://x/1'), slot('c', 7, 'pack:纱织:bg1')] }).slots;
        expect(all.map((s) => [s.key, s.thumb])).toEqual([['c', 'pack:纱织:bg1'], ['b', ''], ['a', 'cg:img1']]);
    });

    it('合并：档位按 key 取并集、同 key 取更新的；快速档取更新的', () => {
        const slot = (key: string, at: number, name = '') => ({ key, floor: 1, page: 0, head: '', hash: '', at, name });
        const merged = mergeReadingData(
            { slots: [slot('a', 1, '旧名'), slot('b', 5)], quick: slot('quick', 10) },
            { slots: [slot('a', 8, '新名'), slot('c', 3)], quick: slot('quick', 4) },
        );
        expect(merged.slots.map((s) => [s.key, s.name])).toEqual([['a', '新名'], ['b', ''], ['c', '']]);
        expect(merged.quick?.at).toBe(10);
    });

    it('存档 / 覆盖 / 改名 / 删除：每次立刻写本机并写回一次元数据；满 10 档拒绝第 11 档', () => {
        const { api } = fakeMeta();
        let t = 1000;
        const progress = createReadingProgress({ storage: () => null, metadata: api, now: () => ++t });
        progress.open('c1');
        expect(progress.quickSave(input(3)).ok).toBe(true);
        expect(api.write).toHaveBeenCalledTimes(1);
        const keys: string[] = [];
        for (let i = 0; i < SAVE_SLOT_LIMIT; i++) {
            const r = progress.saveSlot(input(i));
            expect(r.ok).toBe(true);
            if (r.ok) keys.push(r.slot.key);
        }
        expect(new Set(keys).size).toBe(SAVE_SLOT_LIMIT);
        expect(api.write).toHaveBeenCalledTimes(1 + SAVE_SLOT_LIMIT);
        expect(progress.saveSlot(input(20))).toEqual({ ok: false, reason: 'full' });
        expect(api.write).toHaveBeenCalledTimes(1 + SAVE_SLOT_LIMIT);

        const target = keys[2]!;
        expect(progress.renameSlot(target, '  告白前  ')).toBe(true);
        expect(progress.renameSlot(target, '告白前')).toBe(true); // 没变：不写
        const over = progress.saveSlot(input(30, 2), target);
        expect(over.ok && over.slot).toMatchObject({ key: target, floor: 30, page: 2, name: '告白前' });
        expect(progress.slots()[0]!.key).toBe(target);
        expect(progress.removeSlot(target)).toBe(true);
        expect(progress.removeSlot(target)).toBe(false);
        expect(progress.slots()).toHaveLength(SAVE_SLOT_LIMIT - 1);
        expect(api.write).toHaveBeenCalledTimes(1 + SAVE_SLOT_LIMIT + 3);
        expect(progress.saveSlot(input(1), 'nope')).toEqual({ ok: false, reason: 'missing' });
        const saved = (api.read() as ReadingData);
        expect(saved.slots).toHaveLength(SAVE_SLOT_LIMIT - 1);
        expect(saved.quick?.floor).toBe(3);
    });

    it('翻页（note）仍不写元数据', () => {
        vi.useFakeTimers();
        const { api } = fakeMeta();
        const progress = createReadingProgress({ storage: () => null, metadata: api });
        progress.open('c1');
        for (let p = 0; p < 3; p++) progress.note({ floor: 1, page: p, total: 3, head: '', hash: '', streaming: false });
        vi.runAllTimers();
        expect(api.write).not.toHaveBeenCalled();
        vi.useRealTimers();
    });

    it('默认名「第 N 楼 · 第 M 页」，第 1 页不写页码', () => {
        expect(slotLabel({ floor: 18, page: 73 })).toBe('第 18 楼 · 第 74 页');
        expect(slotLabel({ floor: 5, page: 0 })).toBe('第 5 楼');
    });
});

// ===== store：快存快读、读档找回、swipe 提示 =====
const say = (lines: string[], scene = '[igs-scene:教室|黄昏|晴]') => scene + lines.map((l) => `[igs-char:纱织|开心|${l}]`).join('');
const ai = (lines: string[], extra: Record<string, unknown> = {}) => ({ name: '纱织', is_user: false, is_system: false, mes: say(lines), ...extra });
const user = (t: string) => ({ name: 'me', is_user: true, is_system: false, mes: t });

function makeHost(chat: Array<Record<string, unknown>>) {
    const chatMetadata: Record<string, unknown> = {};
    const saveMetadata = vi.fn(async () => {});
    const ctx = {
        chat, chatMetadata, saveMetadata,
        getCurrentChatId: () => 'chat-s',
        extensionSettings: {}, saveSettingsDebounced: () => {},
        eventSource: { on: () => {} }, eventTypes: {}, characters: [], getRequestHeaders: () => ({}),
    };
    return { host: { ok: true, kind: 'sillytavern', ctx: () => ctx } as unknown as Host, ctx, saveMetadata };
}

const fixture = (): Array<Record<string, unknown>> => [ai(['一1', '一2', '一3']), user('嗯'), ai(['三1', '三2']), user('好'), ai(['五1', '五2', '五3'])];
const text = (store: ReturnType<typeof createReaderStore>) => (store.current.value?.event as { text?: string } | undefined)?.text;

describe('store 存读档', () => {
    afterEach(() => localStorage.clear());

    it('快存 → 翻走 → 快读回原位；没有快速档时提示；快存只写一次元数据', async () => {
        const { host, saveMetadata } = makeHost(fixture());
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        expect(store.quickLoad()).toBe(false);
        expect(store.notice.value?.text).toBe('还没有快速存档');
        store.prevTurn(); store.next();
        expect(text(store)).toBe('三2');
        const slot = store.quickSave();
        expect(slot).toMatchObject({ floor: 2, page: 1, place: '教室', swipe: 0 });
        expect(store.notice.value?.text).toBe('已快速存档：第 2 楼 · 第 2 页');
        expect(saveMetadata).toHaveBeenCalledTimes(1);
        store.jumpToEnd();
        store.prevTurn(); store.prevTurn();
        expect(text(store)).toBe('一1');
        expect(store.quickLoad()).toBe(true);
        expect(text(store)).toBe('三2');
        expect(store.notice.value?.text).toBe('已快速存档：第 2 楼 · 第 2 页'); // exact：不另提示
        expect(saveMetadata).toHaveBeenCalledTimes(1);
    });

    it('存档楼被编辑（前面插一句）：读档找回同一句并提示；楼被删：退到前面的楼并提示', async () => {
        const chat = fixture();
        const { host } = makeHost(chat);
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        store.prevTurn(); store.next();
        const slot = store.saveToSlot()!;
        chat[2] = ai(['插进来', '三1', '三2']);
        await store.refresh();
        store.jumpToEnd();
        store.loadSlot(slot);
        expect(text(store)).toBe('三2');
        expect(store.notice.value?.text).toBe(RECOVERED_NOTICE);
        chat.splice(2, 3, user('（删了）'));
        await store.refresh();
        store.loadSlot(slot);
        expect(store.position.value?.floor).toBe(2);
        expect(store.notice.value?.text).toBe(RECOVERED_NOTICE);
    });

    it('存档时的 swipe 与当前不同：只提示，仍跳到该楼', async () => {
        const chat = fixture();
        const { host } = makeHost(chat);
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        store.prevTurn();
        const slot = store.saveToSlot()!;
        expect(slot.swipe).toBe(0);
        chat[2] = { ...ai(['三1', '三2']), swipe_id: 1, swipes: ['a', say(['三1', '三2'])] };
        await store.refresh();
        store.jumpToEnd();
        store.loadSlot(slot);
        expect(store.position.value?.floor).toBe(2);
        expect(store.notice.value?.text).toContain(SWIPE_NOTICE);
    });

    it('打开前就读过快速档（工具栏标题）：打开后从元数据读到的快速档、档位照样出现', async () => {
        const { host, ctx } = makeHost(fixture());
        const slot = { key: 'quick', floor: 2, page: 1, head: '', hash: '', at: 5, name: '', thumb: '', place: '', swipe: 0 };
        (ctx.chatMetadata as Record<string, unknown>)[READING_METADATA_KEY] = { quick: slot, slots: [{ ...slot, key: 's1', name: '旧档' }] };
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        expect(store.quickSlot.value).toBeNull();
        await store.refresh();
        expect(store.quickSlot.value?.floor).toBe(2);
        expect(store.saveSlots.value.map((s) => s.name)).toEqual(['旧档']);
    });

    it('满 10 档：存到新档位被拒并提示', async () => {
        const { host } = makeHost(fixture());
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        for (let i = 0; i < SAVE_SLOT_LIMIT; i++) expect(store.saveToSlot()).not.toBeNull();
        expect(store.saveToSlot()).toBeNull();
        expect(store.notice.value?.text).toContain('档位已满');
        expect(store.saveSlots.value).toHaveLength(SAVE_SLOT_LIMIT);
    });

    it('缩略图：当前楼已有 CG 用 CG，否则用背景引用；没有图为空', async () => {
        const { host, ctx } = makeHost([ai(['一1']), { ...ai(['二1']), mes: `${say(['二1'])}[igs-img:1]` }]);
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        expect(store.saveInput()?.thumb).toBe(''); // 没有图包背景
        (ctx.chatMetadata as Record<string, unknown>).extensions = { stgal: { version: 1, cg: { '1:0': { 1: { imageId: 'IMG', prompt: '', seed: 1, width: 1, height: 1, createdAt: 1, history: [] } } }, modules: {} } };
        await store.refresh();
        expect(store.saveInput()?.thumb).toBe('cg:IMG');
    });
});

describe('存档面板', () => {
    afterEach(() => { document.body.innerHTML = ''; localStorage.clear(); });

    async function mountPane() {
        const { host, saveMetadata } = makeHost(fixture());
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        const el = document.createElement('div');
        document.body.appendChild(el);
        const app = createApp({ render: () => h(SaveSlotsPane, { store }) });
        app.mount(el);
        await nextTick();
        const click = async (sel: string) => { (el.querySelector(sel) as HTMLElement).click(); await nextTick(); };
        return { el, app, store, saveMetadata, click };
    }

    it('存到新档位 → 选中显示详情；改名、覆盖与删除都要确认', async () => {
        const { el, app, store, click } = await mountPane();
        expect(el.querySelector('[data-stgal-save-count]')!.textContent).toBe('0/10');
        await click('[data-stgal-save="new"]');
        const key = store.saveSlots.value[0]!.key;
        expect(el.querySelector('[data-stgal-save-count]')!.textContent).toBe('1/10');
        expect(el.querySelector(`[data-stgal-detail="${key}"]`)).not.toBeNull();
        expect(el.querySelector('.stgal-saves-title')!.textContent).toBe('第 4 楼 · 第 3 页');

        await click('[data-stgal-act="rename"]');
        const inputEl = el.querySelector('[data-stgal-rename]') as HTMLInputElement;
        inputEl.value = '雨夜';
        inputEl.dispatchEvent(new Event('input'));
        inputEl.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
        await nextTick();
        expect(store.saveSlots.value[0]!.name).toBe('雨夜');

        store.prevTurn();
        await click('[data-stgal-act="overwrite"]');
        expect(store.saveSlots.value[0]!.floor).toBe(4); // 只弹确认，没覆盖
        await click('[data-stgal-act="confirm"]');
        expect(store.saveSlots.value[0]).toMatchObject({ floor: 2, page: 0, name: '雨夜' });

        await click('[data-stgal-act="delete"]');
        await click('[data-stgal-act="cancel"]');
        expect(store.saveSlots.value).toHaveLength(1);
        await click('[data-stgal-act="delete"]');
        await click('[data-stgal-act="confirm"]');
        expect(store.saveSlots.value).toHaveLength(0);
        expect(el.querySelector('.stgal-saves-empty')).not.toBeNull();
        app.unmount();
    });

    it('阅读：跳到存档位置并关闭面板；快速档在列表最前', async () => {
        const { el, app, store, click } = await mountPane();
        store.prevTurn();
        await click('[data-stgal-save="quick"]');
        store.jumpToEnd();
        store.savePanelOpen.value = true;
        expect(el.querySelector('.stgal-saves-item')!.getAttribute('data-stgal-slot')).toBe(QUICK_SLOT_KEY);
        await click('[data-stgal-act="read"]');
        expect(text(store)).toBe('三1');
        expect(store.savePanelOpen.value).toBe(false);
        app.unmount();
    });
});
