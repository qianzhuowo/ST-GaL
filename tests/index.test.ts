import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp, h, nextTick } from 'vue';
import {
    buildIndexRows, chapterKeyOf, dayLabel, farthestUnread, gotoFloor, loadIndexGroup, normalizeIndexGroup, rowIndexOf,
    rowOffsets, ROW_HEIGHTS, saveIndexGroup, sendDay, visibleWindow, INDEX_GROUP_KEY, type IndexFloor,
} from '@/reading/turn-index';
import { createReaderStore, hostReadingProgress } from '@/ui/reader-store';
import { defaultSettings } from '@/host/settings';
import type { Host } from '@/host/context';
import IndexPanel from '@/ui/index/IndexPanel.vue';
import type { FloorReadState } from '@/reading/progress';

const f = (floor: number, place = '', day = '', isUser = false): IndexFloor => ({ floor, place, day, isUser });

describe('目录分组', () => {
    const floors = [f(0, '教室', '2026-12-01'), f(1, '', '2026-12-01', true), f(2, '教室', '2026-12-02'), f(3, '天台', ''), f(4, '', '2026-12-03'), f(12, '天台', '2026-12-03')];
    const today = '2026-12-03';

    it('按地点：相邻同地点归一组；没有地点的楼归入上一组；开头没有地点的楼归「开头」', () => {
        const rows = buildIndexRows(floors, 'place', new Set(), today);
        expect(rows.map((r) => (r.kind === 'chapter' ? `#${r.name}(${r.count})` : r.floor))).toEqual(['#教室(3)', 0, 1, 2, '#天台(3)', 3, 4, 12]);
        expect(buildIndexRows([f(0), f(1, '公园')], 'place', new Set(), today).map((r) => (r.kind === 'chapter' ? r.name : r.floor))).toEqual(['开头', 0, '公园', 1]);
    });

    it('每 10 楼 / 按日期（今天、昨天、几月几日；没日期的楼归入上一组）/ 不分组', () => {
        const ten = buildIndexRows(floors, 'ten', new Set(), today).filter((r) => r.kind === 'chapter').map((r) => r.kind === 'chapter' && r.name);
        expect(ten).toEqual(['第 0–9 楼', '第 10–19 楼']);
        const day = buildIndexRows(floors, 'day', new Set(), today);
        expect(day.map((r) => (r.kind === 'chapter' ? `#${r.name}` : r.floor))).toEqual(['#12 月 1 日', 0, 1, '#昨天', 2, 3, '#今天', 4, 12]);
        expect(buildIndexRows(floors, 'none', new Set(), today).every((r) => r.kind === 'floor')).toBe(true);
        expect(dayLabel('2025-06-01', today)).toBe('2025 年 6 月 1 日');
        expect(dayLabel('', today)).toBe('更早');
    });

    it('收起的组只留标题；收起状态按「分组方式:组首楼号」记，换分组方式不串', () => {
        const key = chapterKeyOf(floors, 'place', 4, today);
        expect(key).toBe('place:3');
        const rows = buildIndexRows(floors, 'place', new Set([key]), today);
        expect(rows.map((r) => (r.kind === 'chapter' ? `#${r.name}(${r.count})` : r.floor))).toEqual(['#教室(3)', 0, 1, 2, '#天台(3)']);
        expect(rowIndexOf(rows, 12)).toBe(4); // 收起组里的楼 → 组标题
        expect(buildIndexRows(floors, 'ten', new Set([key]), today).filter((r) => r.kind === 'floor')).toHaveLength(6);
    });

    it('send_date：ISO、时间戳、ST 老格式都能认，认不出为空', () => {
        const d = new Date(2025, 5, 1, 14, 4);
        expect(sendDay(d.toISOString())).toBe('2025-06-01');
        expect(sendDay(d.getTime())).toBe('2025-06-01');
        expect(sendDay('June 1, 2025 2:04pm')).toBe('2025-06-01');
        expect(sendDay('2025-6-1 @14h 04m 16s 123ms')).toBe('2025-06-01');
        expect(sendDay('乱写')).toBe('');
        expect(sendDay(undefined)).toBe('');
    });

    it('分组方式记在本机；坏值回到按地点', () => {
        const mem = new Map<string, string>();
        const storage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) };
        saveIndexGroup('day', storage);
        expect(mem.get(INDEX_GROUP_KEY)).toBe('day');
        expect(loadIndexGroup(storage)).toBe('day');
        expect(normalizeIndexGroup('xx')).toBe('place');
        expect(loadIndexGroup({ getItem: () => { throw new Error('denied'); } })).toBe('place');
    });
});

describe('最远未读与楼号跳转', () => {
    const floors = [f(0), f(1, '', '', true), f(2), f(3, '', '', true), f(4)];

    it('最远未读：最远读到的楼（含）起第一个没读完的 AI 楼；没有进度从头找；全读完为空', () => {
        const state = (read: number[], partial: number[] = []) => (floor: number) => (read.includes(floor) ? 'read' : partial.includes(floor) ? 'partial' : 'unread') as FloorReadState;
        expect(farthestUnread(floors, null, state([]))).toBe(0);
        expect(farthestUnread(floors, 2, state([0, 2]))).toBe(4); // 用户楼 3 不算
        expect(farthestUnread(floors, 2, state([0], [2]))).toBe(2); // 最远那楼读了一半
        expect(farthestUnread(floors, 4, state([0, 2, 4]))).toBeNull();
        expect(farthestUnread(floors, 4, state([4]))).toBeNull(); // 最远之前没读的不算
    });

    it('楼号跳转：在目录里 → 它；不在 → 后面最近的楼；超出 → 失败', () => {
        expect(gotoFloor([f(0), f(2), f(5)], 2)).toEqual({ ok: true, floor: 2, exact: true });
        expect(gotoFloor([f(0), f(2), f(5)], 3)).toEqual({ ok: true, floor: 5, exact: false });
        expect(gotoFloor([f(0), f(2), f(5)], 9)).toEqual({ ok: false });
        expect(gotoFloor([f(0)], -1)).toEqual({ ok: false });
    });
});

describe('虚拟列表窗口', () => {
    it('按行种类累计偏移；窗口二分找首行并向两边多渲染', () => {
        const rows = [{ kind: 'chapter', key: 'a', name: 'a', count: 2 } as const, ...Array.from({ length: 2000 }, (_, i) => ({ kind: 'floor', floor: i } as const))];
        const { offsets, total } = rowOffsets(rows);
        expect(offsets[1]).toBe(ROW_HEIGHTS.chapter);
        expect(total).toBe(ROW_HEIGHTS.chapter + 2000 * ROW_HEIGHTS.floor);
        const top = visibleWindow(offsets, total, 0, 400, 8);
        expect(top.from).toBe(0);
        expect(top.to).toBe(Math.ceil((400 - ROW_HEIGHTS.chapter) / ROW_HEIGHTS.floor) + 1 + 8);
        const mid = visibleWindow(offsets, total, 1000 * ROW_HEIGHTS.floor + ROW_HEIGHTS.chapter, 400, 8);
        expect(mid.from).toBe(1001 - 8);
        expect(mid.to - mid.from).toBeLessThan(30); // 两千行只渲染几十行
        const end = visibleWindow(offsets, total, total + 999, 400, 8);
        expect(end.to).toBe(rows.length);
        expect(visibleWindow([], 0, 0, 400)).toEqual({ from: 0, to: 0 });
    });
});

// ===== store + 面板 =====
const scene = (place: string) => `[igs-scene:${place}|黄昏|晴]`;
const ai = (lines: string[], place = '', date = '2026-12-01T10:00:00.000Z') => ({ name: '纱织', is_user: false, is_system: false, send_date: date, mes: (place ? scene(place) : '') + lines.map((l) => `[igs-char:纱织|开心|${l}]`).join('') });
const user = (t: string) => ({ name: 'me', is_user: true, is_system: false, mes: t, send_date: '2026-12-01T10:00:00.000Z' });

function makeHost(chat: Array<Record<string, unknown> | null>) {
    const chatMetadata: Record<string, unknown> = {};
    const saveMetadata = vi.fn(async () => {});
    const ctx = {
        chat, chatMetadata, saveMetadata,
        getCurrentChatId: () => 'chat-ix',
        extensionSettings: {}, saveSettingsDebounced: () => {},
        eventSource: { on: () => {} }, eventTypes: {}, characters: [], getRequestHeaders: () => ({}),
    };
    return { host: { ok: true, kind: 'sillytavern', ctx: () => ctx } as unknown as Host, ctx, saveMetadata };
}

const fixture = (): Array<Record<string, unknown>> => [ai(['一1', '一2'], '教室'), user('嗯'), ai(['三1', '三2', '三3']), user('好'), ai(['五1', '五2'], '天台')];
const text = (store: ReturnType<typeof createReaderStore>) => (store.current.value?.event as { text?: string } | undefined)?.text;

describe('store 目录', () => {
    afterEach(() => localStorage.clear());

    it('状态不进目录或回想；跳回时只看本楼及之前的状态，刷新后不残留', async () => {
        const chat = [ai(['开头']), { ...ai([]), mes: '<status>旧</status>' }, user('嗯'),
            { ...ai([]), mes: '<status>```\n新\n```</status>正文' }];
        const { host } = makeHost(chat);
        const store = createReaderStore(host, defaultSettings());
        await store.refresh();
        expect(store.cardStatus.value).toEqual({ floor: 3, text: '新' });
        expect(store.floorSummary(3).text).toBe('正文');
        expect(store.recallLines(3).map(l => l.text)).toEqual(['正文']);
        expect(store.indexFloors.value.map(f => f.floor)).toEqual([0, 2, 3]);
        store.go(store.floorStart(2));
        expect(store.cardStatus.value).toEqual({ floor: 1, text: '旧' });
        store.go(store.floorStart(0));
        expect(store.cardStatus.value).toBeNull();
        store.jumpToEnd();
        chat[3]!.mes = '正文';
        await store.refresh();
        expect(store.cardStatus.value).toEqual({ floor: 1, text: '旧' });
    });

    it('目录楼层：地点沿用到下一个场景；摘要按需算并缓存；回想与 ADV 同一份分页', async () => {
        const { host } = makeHost(fixture());
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        expect(store.indexFloors.value.map((x) => [x.floor, x.place, x.isUser])).toEqual([[0, '教室', false], [1, '教室', true], [2, '教室', false], [3, '教室', true], [4, '天台', false]]);
        expect(store.indexFloors.value[0]!.day).toBe(sendDay('2026-12-01T10:00:00.000Z'));
        expect(store.floorSummary(2)).toEqual({ speaker: '纱织', text: '三1' });
        expect(store.floorSummary(1)).toEqual({ speaker: 'me', text: '嗯' });
        expect(store.floorSummary(2)).toBe(store.floorSummary(2)); // 缓存
        const lines = store.recallLines(2);
        expect(lines.map((l) => [l.page, l.label, l.text])).toEqual([[0, '纱织', '三1'], [1, '纱织', '三2'], [2, '纱织', '三3']]);
        expect(lines[1]!.index).toBe(store.pagesByFloor.value.get(2)![1]);
    });

    it('快捷跳转：第一楼 / 最新 / 续读 / 最远未读；跳转后目录关闭；打开目录不写元数据', async () => {
        const { host, saveMetadata } = makeHost(fixture());
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        store.openIndex('floors');
        expect(store.indexTab.value).toBe('floors');
        expect(store.indexJump('first')).toBe(true);
        expect(text(store)).toBe('一1');
        expect(store.indexTab.value).toBe('');
        store.next(); store.next(); // 读完一楼、到二楼（用户楼）
        store.nextTurn(); // 三楼第 1 页：三楼读了一半
        expect(store.farUnreadFloor.value).toBe(2);
        store.openIndex();
        expect(store.indexJump('unread')).toBe(true);
        expect(text(store)).toBe('三2'); // 三楼第一个没读的页
        store.indexJump('latest');
        expect(text(store)).toBe('五1');
        store.jumpTo(store.pagesByFloor.value.get(2)![0]!);
        store.indexJump('resume');
        expect(text(store)).toBe('三1');
        expect(saveMetadata).not.toHaveBeenCalled();
    });

    it('tt 的 null 槽位：没取到的楼不进目录，不报错', async () => {
        const { host } = makeHost([ai(['一1'], '教室'), null, ai(['三1'])]);
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        expect(store.indexFloors.value.map((x) => x.floor)).toEqual([0, 2]);
    });
});

describe('目录面板', () => {
    afterEach(() => { localStorage.clear(); document.body.innerHTML = ''; });

    async function mountPanel(chat: Array<Record<string, unknown>> = fixture()) {
        const { host } = makeHost(chat);
        const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
        await store.refresh();
        store.openIndex('floors');
        const el = document.createElement('div');
        document.body.appendChild(el);
        const app = createApp({ render: () => (store.indexTab.value ? h(IndexPanel, { store }) : null) });
        app.mount(el);
        await nextTick(); await nextTick();
        const click = async (sel: string) => { (el.querySelector(sel) as HTMLElement).click(); await nextTick(); };
        return { el, app, store, click };
    }

    it('楼层页：列表带楼号、说话人、摘要、已读标记；点一楼看回想，点一句跳到那一页并关闭目录', async () => {
        const { el, app, store, click } = await mountPanel();
        const row = el.querySelector('[data-stgal-floor-row="2"]')!;
        expect(row.textContent).toContain('纱织');
        expect(row.textContent).toContain('三1');
        expect(row.getAttribute('data-state')).toBe('unread');
        expect(el.querySelector('[data-stgal-floor-row="4"]')!.getAttribute('aria-current')).toBe('true'); // 当前楼默认选中
        expect(el.querySelector('[data-stgal-floor-row="4"]')!.textContent).toContain('当前');
        await click('[data-stgal-floor-row="2"]');
        expect(el.querySelector('[data-stgal-recall-floor="2"]')).not.toBeNull();
        expect([...el.querySelectorAll('[data-stgal-line]')].map((b) => b.textContent!.replace(/\s+/g, ''))).toEqual(['纱织三1', '纱织三2', '纱织三3']);
        await click('[data-stgal-line="1"]');
        expect(text(store)).toBe('三2');
        expect(store.indexTab.value).toBe('');
        expect(el.querySelector('[data-stgal-index]')).toBeNull();
        app.unmount();
    });

    it('分组切换与收起；楼号跳转（不可演出的楼定位到后面最近的楼）；存档页签就是存档面板', async () => {
        const chat: Array<Record<string, unknown>> = fixture();
        chat.splice(1, 0, { name: 'sys', is_user: false, is_system: true, mes: '系统' });
        const { el, app, store, click } = await mountPanel(chat);
        const chapters = () => [...el.querySelectorAll('[data-stgal-chapter]')].map((c) => c.querySelector('.stgal-floors-chapter-name')!.textContent);
        expect(chapters()).toEqual(['教室', '天台']);
        const select = el.querySelector('[data-stgal-group]') as HTMLSelectElement;
        select.value = 'none'; select.dispatchEvent(new Event('change')); await nextTick();
        expect(chapters()).toEqual([]);
        expect(localStorage.getItem(INDEX_GROUP_KEY)).toBe('none');
        select.value = 'place'; select.dispatchEvent(new Event('change')); await nextTick();
        await click('[data-stgal-chapter="place:0"]');
        expect(el.querySelector('[data-stgal-floor-row="0"]')).toBeNull();

        const goto = el.querySelector('[data-stgal-goto] input') as HTMLInputElement;
        goto.value = '1'; goto.dispatchEvent(new Event('input'));
        (el.querySelector('[data-stgal-goto]') as HTMLFormElement).dispatchEvent(new Event('submit')); await nextTick();
        expect(el.querySelector('[data-stgal-index-notice]')!.textContent).toContain('已定位到第 2 楼');
        expect(el.querySelector('[data-stgal-floor-row="2"]')!.getAttribute('aria-current')).toBe('true'); // 收起的组自动展开
        goto.value = '5'; goto.dispatchEvent(new Event('input'));
        (el.querySelector('[data-stgal-goto]') as HTMLFormElement).dispatchEvent(new Event('submit')); await nextTick();
        expect(text(store)).toBe('五1');
        expect(store.indexTab.value).toBe('');

        store.openIndex('saves'); await nextTick();
        expect(el.querySelector('[data-stgal-saves]')).not.toBeNull();
        expect(el.querySelector('[data-stgal-tab="saves"]')!.getAttribute('aria-selected')).toBe('true');
        app.unmount();
    });
});
