import { describe, expect, it, vi } from 'vitest';
import { computed, createApp, h, nextTick, provide, ref, shallowRef } from 'vue';
import {
    DEFAULT_DIALOG_BAR_BUTTONS,
    TOOLBAR_COLLAPSED_KEY,
    TOOLBAR_IDS,
    barColors,
    defaultToolbarSettings,
    loadToolbarCollapsed,
    normalizeToolbarSettings,
    placeButtons,
    saveToolbarCollapsed,
    type ToolbarSettings,
} from '@/ui/toolbar/model';
import { TOOLBAR_BUTTONS, TOOLBAR_KEY, isButtonAvailable, type ToolbarContext } from '@/ui/toolbar/buttons';
import { defaultSettings, normalizeSettings } from '@/host/settings';
import type { ReaderStore } from '@/ui/reader-store';
import AdvLayout from '@/ui/layouts/AdvLayout.vue';
import { createPlayback } from '@/ui/playback';
import type { Host } from '@/host/context';

const all = () => true;
const ids = (list: { id: string }[]) => list.map((b) => b.id);
const settings = (patch: Partial<ToolbarSettings> = {}): ToolbarSettings => ({ ...defaultToolbarSettings(), ...patch });

describe('工具栏设置归一化', () => {
    it('默认值：顶栏 + 快捷栏、旧版 8 键、Live2D 默认隐藏、规范顺序', () => {
        const s = normalizeToolbarSettings(undefined);
        expect(s.split).toBe('split');
        expect(s.dialogBarBtns).toEqual([...DEFAULT_DIALOG_BAR_BUTTONS]);
        expect(s.dialogBarAlign).toBe('auto');
        expect(s.pinnedBtns).toEqual([]);
        expect(s.hiddenBtns).toEqual(['live2d-settings']);
        expect(s.btnOrder).toEqual([...TOOLBAR_IDS]);
    });

    it('非法值回默认，列表去重去未知、设置键不进快捷栏，空数组保留', () => {
        const s = normalizeToolbarSettings({
            split: 'nope', dialogBarAlign: 'middle',
            dialogBarBtns: ['next', 'next', 'settings', 'ghost', ' prev '],
            pinnedBtns: 'skin', hiddenBtns: [],
        });
        expect(s.split).toBe('split');
        expect(s.dialogBarAlign).toBe('auto');
        expect(s.dialogBarBtns).toEqual(['next', 'prev']);
        expect(s.pinnedBtns).toEqual([]);
        expect(s.hiddenBtns).toEqual([]);
        expect(normalizeToolbarSettings({ dialogBarBtns: [] }).dialogBarBtns).toEqual([]);
    });

    it('旧排序缺的按钮按规范顺序补在末尾', () => {
        const s = normalizeToolbarSettings({ btnOrder: ['skin', 'next', 'ghost'] });
        expect(s.btnOrder.slice(0, 2)).toEqual(['skin', 'next']);
        expect(s.btnOrder).toHaveLength(TOOLBAR_IDS.length);
        expect(new Set(s.btnOrder).size).toBe(TOOLBAR_IDS.length);
    });

    it('进了全局设置', () => {
        expect(defaultSettings().toolbar).toEqual(defaultToolbarSettings());
        expect(normalizeSettings({ toolbar: { split: 'top' } } as never).toolbar.split).toBe('top');
    });
});

describe('工具栏收起状态（存浏览器本地）', () => {
    const memory = () => {
        const map = new Map<string, string>();
        return { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => void map.set(k, v), map };
    };

    it('没存过时默认收起，存什么读回什么', () => {
        const s = memory();
        expect(loadToolbarCollapsed(s)).toBe(true);
        saveToolbarCollapsed(false, s);
        expect(s.map.get(TOOLBAR_COLLAPSED_KEY)).toBe('0');
        expect(loadToolbarCollapsed(s)).toBe(false);
        saveToolbarCollapsed(true, s);
        expect(loadToolbarCollapsed(s)).toBe(true);
        expect(TOOLBAR_COLLAPSED_KEY.startsWith('stgal')).toBe(true);
    });

    it('存储不可用时按默认收起，写入失败不抛错', () => {
        const broken = { getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('denied'); } };
        expect(loadToolbarCollapsed(broken)).toBe(true);
        expect(() => saveToolbarCollapsed(false, broken)).not.toThrow();
    });
});

describe('按钮注册表', () => {
    it('注册的按钮都在全集里，只放已有功能', () => {
        for (const id of TOOLBAR_BUTTONS.keys()) expect(TOOLBAR_IDS).toContain(id);
        expect([...TOOLBAR_BUTTONS.keys()].sort()).toEqual(['auto-play', 'cg-gallery', 'first-page', 'first-turn', 'fullscreen', 'hide', 'last-page', 'layout', 'next', 'next-turn', 'prev', 'prev-turn', 'profile', 'quick-load', 'quick-save', 'settings', 'skin', 'skip-read', 'sprite-edit']);
    });

    it('旧版未实现的功能留了位置但不渲染', () => {
        for (const id of ['regen', 'tts-replay']) {
            expect(TOOLBAR_IDS).toContain(id);
            expect(TOOLBAR_BUTTONS.has(id)).toBe(false);
        }
    });

    it('图库、资料按模块开关显示；隐藏对话框只在 ADV', () => {
        const base = defaultSettings();
        const ctx = (modules: Record<string, boolean>, adv: boolean) => ({
            settings: { ...base, modules },
            hasDialog: computed(() => adv),
        }) as unknown as ToolbarContext;
        expect(isButtonAvailable('cg-gallery', ctx({}, true))).toBe(false);
        expect(isButtonAvailable('cg-gallery', ctx({ gallery: true }, true))).toBe(true);
        expect(isButtonAvailable('profile', ctx({ profile: true }, true))).toBe(true);
        expect(isButtonAvailable('hide', ctx({}, false))).toBe(false);
        expect(isButtonAvailable('auto-play', ctx({}, true))).toBe(true);
        expect(isButtonAvailable('regen', ctx({}, true))).toBe(false);
    });
});

describe('按钮分配', () => {
    const avail = (id: string) => TOOLBAR_BUTTONS.has(id);

    it('split：快捷栏放目录、上一轮、上一页、下一页、下一轮、自动播放、快速存档、快速读档（按规范顺序），其余在顶栏', () => {
        const p = placeButtons({ settings: settings(), available: avail, dialogShown: true });
        expect(ids(p.dialog)).toEqual(['first-turn', 'prev-turn', 'prev', 'next', 'next-turn', 'auto-play', 'quick-save', 'quick-load']);
        expect(ids(p.top)).toEqual(['first-page', 'last-page', 'skip-read', 'cg-gallery', 'hide', 'fullscreen', 'layout', 'skin', 'profile', 'sprite-edit']);
        // 设置键（L6）总在固定区
        expect(ids(p.pinned)).toEqual(['settings']);
    });

    it('top：全在顶栏；dialog：全在快捷栏', () => {
        const top = placeButtons({ settings: settings({ split: 'top' }), available: avail, dialogShown: true });
        expect(top.dialog).toEqual([]);
        expect(ids(top.top)).toEqual(['first-turn', 'prev-turn', 'first-page', 'prev', 'next', 'last-page', 'next-turn', 'auto-play', 'skip-read', 'cg-gallery', 'hide', 'fullscreen', 'layout', 'skin', 'profile', 'sprite-edit']);
        const dialog = placeButtons({ settings: settings({ split: 'dialog' }), available: avail, dialogShown: true });
        expect(dialog.top).toEqual([]);
        expect(ids(dialog.dialog)).toHaveLength(18);
    });

    it('对话框不在画面上（舞台/日志布局、CG、已隐藏）时快捷栏的按钮回到顶栏', () => {
        const p = placeButtons({ settings: settings(), available: avail, dialogShown: false });
        expect(p.dialog).toEqual([]);
        expect(ids(p.top).slice(0, 7)).toEqual(['first-turn', 'prev-turn', 'first-page', 'prev', 'next', 'last-page', 'next-turn']);
        expect(ids(p.top)).not.toContain('quick-save');
    });

    it('固定优先留在顶栏固定区；隐藏的不出现；排序生效', () => {
        const p = placeButtons({
            settings: settings({ pinnedBtns: ['next', 'skin'], hiddenBtns: ['profile'], btnOrder: normalizeToolbarSettings({ btnOrder: ['skin'] }).btnOrder }),
            available: avail, dialogShown: true,
        });
        expect(ids(p.pinned)).toEqual(['skin', 'next', 'settings']);
        expect(ids(p.dialog)).toEqual(['first-turn', 'prev-turn', 'prev', 'next-turn', 'auto-play', 'quick-save', 'quick-load']);
        expect(ids(p.top)).not.toContain('profile');
    });

    it('只在快捷栏的按钮（存读档）不挤进顶栏', () => {
        const p = placeButtons({ settings: settings({ split: 'top' }), available: all, dialogShown: true });
        expect(ids(p.top)).not.toContain('quick-save');
        const q = placeButtons({ settings: settings(), available: all, dialogShown: true });
        expect(ids(q.dialog)).toContain('quick-save');
    });

    it('组间隔按每个容器里的可见顺序标记', () => {
        const p = placeButtons({ settings: settings(), available: avail, dialogShown: true });
        const marks = Object.fromEntries(p.top.map((b) => [b.id, b.groupStart]));
        // first-page、last-page、skip-read(nav) → cg-gallery(create) → hide(view)…
        expect(marks).toEqual({ 'first-page': false, 'last-page': false, 'skip-read': false, 'cg-gallery': true, hide: true, fullscreen: false, layout: false, skin: false, profile: false, 'sprite-edit': false });
        expect(p.dialog.every((b) => !b.groupStart)).toBe(true);
    });
});

describe('底色跟随皮肤', () => {
    it('对话框有反差底色时照搬，模糊封顶 10px', () => {
        expect(barColors('rgb(255, 255, 255)', 'rgba(20, 22, 30, 0.8)', 'blur(16px)')).toEqual({ ink: 'rgb(255, 255, 255)', plate: 'rgb(20,22,30)', blur: 'blur(10px)' });
    });

    it('透明底或同深浅时按正文深浅配反差底，没有毛玻璃用 6px', () => {
        expect(barColors('rgb(240, 240, 240)', 'rgba(0, 0, 0, 0)', 'none')).toEqual({ ink: 'rgb(240, 240, 240)', plate: 'rgb(18,18,20)', blur: 'blur(6px)' });
        expect(barColors('rgb(60, 40, 30)', 'rgb(80, 60, 50)', '').plate).toBe('rgb(246,244,240)');
    });
});

describe('ADV：点按钮不推进剧情、隐藏对话框', () => {
    function mountAdv() {
        const next = vi.fn();
        const prev = vi.fn();
        const store = {
            cursor: ref(0),
            steps: shallowRef([]),
            isStepRead: () => true,
            notify: vi.fn(),
            current: shallowRef({ index: 0, floor: 1, event: { kind: 'say', character: '纱织', mood: '', text: '你好' } }),
            cast: shallowRef([]),
            scene: shallowRef({ location: '', time: '', weather: '' }),
            backgroundUrl: shallowRef(null),
            grade: shallowRef(null),
            looks: shallowRef(new Map()),
            atEnd: computed(() => false),
            atStart: computed(() => false),
            atFloorStart: computed(() => false),
            atFloorEnd: computed(() => false),
            hasPrevTurn: computed(() => true),
            hasNextTurn: computed(() => true),
            prevTurn: vi.fn(), nextTurn: vi.fn(), firstPage: vi.fn(), lastPage: vi.fn(),
            position: computed(() => ({ floor: 1, page: 0, total: 1, head: '', hash: '' })),
            quickSlot: computed(() => null), indexTab: ref(''), quickSave: vi.fn(), quickLoad: vi.fn(),
            layout: ref('adv'),
            spriteUrl: () => null,
            next, prev, jumpToEnd: vi.fn(), setLayout: vi.fn(),
        } as unknown as ReaderStore;
        const dialogHidden = ref(false);
        // 播放控制用真的（打字机关着时 advance 就是 store.next）
        const playback = createPlayback({ host: { ok: false } as unknown as Host, store, dialogHidden, overlayOpen: () => false, pageActive: () => true });
        const ctx = { host: {}, settings: defaultSettings(), store, dialogHidden, hasDialog: computed(() => true), playback, fullscreen: { supported: false, active: ref(false), toggle: vi.fn(), exit: vi.fn() } } as unknown as ToolbarContext;
        const placement = computed(() => placeButtons({ settings: defaultToolbarSettings(), available: (id) => isButtonAvailable(id, ctx), dialogShown: !dialogHidden.value }));
        const el = document.createElement('div');
        document.body.appendChild(el);
        const app = createApp({
            setup() {
                provide(TOOLBAR_KEY, { ctx, placement, align: computed(() => 'auto' as const) });
                return () => h(AdvLayout, { store });
            },
        });
        app.mount(el);
        return { el, app, next, prev, dialogHidden };
    }

    it('快捷栏的下一页只推进一次，上一页不推进', async () => {
        const { el, app, next, prev } = mountAdv();
        await nextTick();
        const bar = el.querySelector('#igs-dialog-bar')!;
        expect([...bar.querySelectorAll('[data-act]')].map((b) => b.getAttribute('data-act'))).toEqual(['first-turn', 'prev-turn', 'prev', 'next', 'next-turn', 'auto-play', 'quick-save', 'quick-load']);
        (bar.querySelector('[data-act="next"]') as HTMLButtonElement).click();
        expect(next).toHaveBeenCalledTimes(1);
        (bar.querySelector('[data-act="prev"]') as HTMLButtonElement).click();
        expect(prev).toHaveBeenCalledTimes(1);
        expect(next).toHaveBeenCalledTimes(1);
        // 点画面照常推进
        (el.querySelector('.stgal-adv') as HTMLElement).click();
        expect(next).toHaveBeenCalledTimes(2);
        app.unmount();
    });

    it('对话框藏起后点画面只恢复、不推进', async () => {
        const { el, app, next, dialogHidden } = mountAdv();
        dialogHidden.value = true;
        await nextTick();
        expect(el.querySelector('.igs-dialog')).toBeNull();
        (el.querySelector('.stgal-adv') as HTMLElement).click();
        await nextTick();
        expect(next).not.toHaveBeenCalled();
        expect(dialogHidden.value).toBe(false);
        expect(el.querySelector('.igs-dialog')).not.toBeNull();
        app.unmount();
    });
});
