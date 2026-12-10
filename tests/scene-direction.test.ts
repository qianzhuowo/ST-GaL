import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick, ref } from 'vue';
import { defaultSettings, normalizeSettings } from '@/host/settings';
import type { Host } from '@/host/context';
import {
    applyScenePreset, BG_TRANSITION_MS, BLACK_TRANSITION_MS, BLIND_COUNT, changeBackground, defaultSceneSettings, EMPTY_BG, finishGhost,
    isAncientWorldview, normalizeSceneSettings, pickTransition, stagePresetOf, TITLE_CARD_MS, titleCardMs, titleCardOf, transitionTracks,
    TRANSITION_EFFECTS, type SceneSettings,
} from '@/stage/scene-direction';
import { applySpritePreset, defaultSpriteSettings } from '@/stage/sprite-direction';
import { createReaderStore, hostReadingProgress } from '@/ui/reader-store';
import { createPlayback, type PlaybackTimers } from '@/ui/playback';
import { createTitleCard } from '@/ui/title-card';
import { defaultPlaybackSettings, playbackSettings } from '@/reading/playback';
import { getSkin } from '@/skins/catalog';
import { activeSkinId } from '@/theme/theme';

const scene = (location: string, time = '', weather = '') => ({ location, time, weather });

describe('转场设置与档位', () => {
    it('默认轻量：fade · 中、标题卡开（地点 / 时间都触发）、调色关；坏值回默认；P5 存的布尔读作总开关', () => {
        const grade = { enabled: false, strength: 'medium', night: true };
        const title = { enabled: true, onLocation: true, onTime: true };
        expect(defaultSceneSettings()).toEqual({ transition: { enabled: true, effect: 'fade', speed: 'medium' }, titleCard: title, grade });
        expect(normalizeSettings({}).scene).toEqual(defaultSceneSettings());
        expect(normalizeSceneSettings({ transition: { enabled: false, effect: 'swirl', speed: 'slow' }, titleCard: 'y' }))
            .toEqual({ transition: { enabled: false, effect: 'fade', speed: 'slow' }, titleCard: title, grade });
        expect(normalizeSceneSettings({ titleCard: false }).titleCard).toEqual({ ...title, enabled: false });
        expect(normalizeSceneSettings({ titleCard: { onTime: false, onLocation: 1 } }).titleCard).toEqual({ ...title, onTime: false });
    });

    it('档位映射：全部关闭全关；转场与标题卡轻量起开、调色推荐起开（同旧版 tier），细项保留；单改一项变「自定义」', () => {
        const custom: SceneSettings = {
            transition: { enabled: true, effect: 'iris', speed: 'slow' }, titleCard: { enabled: true, onLocation: false, onTime: true },
            grade: { enabled: true, strength: 'strong', night: false },
        };
        const off = applyScenePreset(custom, 'off');
        expect(off).toEqual({
            transition: { enabled: false, effect: 'iris', speed: 'slow' }, titleCard: { enabled: false, onLocation: false, onTime: true },
            grade: { enabled: false, strength: 'strong', night: false },
        });
        for (const p of ['light', 'recommended', 'full'] as const) {
            const on = applyScenePreset(off, p);
            expect(on).toMatchObject({ transition: { enabled: true, effect: 'iris', speed: 'slow' }, titleCard: { enabled: true, onLocation: false, onTime: true } });
            expect(on.grade.enabled).toBe(p !== 'light');
        }
        const sprite = defaultSpriteSettings();
        expect(stagePresetOf(sprite, defaultSceneSettings())).toBe('light');
        expect(stagePresetOf(applySpritePreset(sprite, 'off'), off)).toBe('off');
        expect(stagePresetOf(applySpritePreset(sprite, 'full'), custom)).toBe('full');
        expect(stagePresetOf(sprite, { ...defaultSceneSettings(), titleCard: { enabled: false, onLocation: true, onTime: true } })).toBe('custom');
        expect(stagePresetOf(sprite, { ...defaultSceneSettings(), titleCard: { enabled: true, onLocation: false, onTime: false } })).toBe('light');
        expect(stagePresetOf(sprite, applyScenePreset(defaultSceneSettings(), 'recommended'))).toBe('custom');
        expect(stagePresetOf(applySpritePreset(sprite, 'off'), defaultSceneSettings())).toBe('custom');
    });
});

describe('转场选择', () => {
    const s = defaultSceneSettings();
    const base = { settings: s, from: 'a.png', to: 'b.png', sameLocation: false, still: false };

    it('五种效果 × 三档速度，时长同旧版；黑场用自己的时长表', () => {
        for (const effect of TRANSITION_EFFECTS) {
            for (const speed of ['fast', 'medium', 'slow'] as const) {
                const c = pickTransition({ ...base, settings: { ...s, transition: { enabled: true, effect, speed } } });
                expect(c).toEqual({ effect, duration: (effect === 'black' ? BLACK_TRANSITION_MS : BG_TRANSITION_MS)[speed] });
            }
        }
        expect(BG_TRANSITION_MS).toEqual({ fast: 350, medium: 650, slow: 1100 });
        expect(BLACK_TRANSITION_MS).toEqual({ fast: 700, medium: 1000, slow: 1500 });
    });

    it('关、跳过 / 减少动态效果、没有旧图或新图、同一张图：直接切换；同一地点只换底图一律淡入', () => {
        expect(pickTransition({ ...base, settings: { ...s, transition: { ...s.transition, enabled: false } } })).toBeNull();
        expect(pickTransition({ ...base, still: true })).toBeNull();
        expect(pickTransition({ ...base, from: null })).toBeNull();
        expect(pickTransition({ ...base, to: null })).toBeNull();
        expect(pickTransition({ ...base, to: 'a.png' })).toBeNull();
        const iris = { ...s, transition: { ...s.transition, effect: 'iris' as const } };
        expect(pickTransition({ ...base, settings: iris, sameLocation: true })?.effect).toBe('fade');
    });

    it('关键帧只动 opacity / clip-path；百叶窗 8 条错开；黑场残影在峰值处撤掉', () => {
        for (const effect of TRANSITION_EFFECTS) {
            const tracks = transitionTracks({ effect, duration: 650 });
            for (const t of tracks) for (const k of t.keyframes) {
                expect(Object.keys(k).filter((p) => p !== 'offset' && p !== 'easing').every((p) => p === 'opacity' || p === 'clipPath')).toBe(true);
            }
        }
        const blinds = transitionTracks({ effect: 'blinds', duration: 1000 });
        expect(blinds).toHaveLength(BLIND_COUNT);
        expect(blinds[0]!.options.delay).toBe(0);
        expect(Number(blinds[7]!.options.delay) + Number(blinds[7]!.options.duration)).toBe(1000);
        const black = transitionTracks({ effect: 'black', duration: 1000 });
        expect(black.map((t) => t.part)).toEqual(['ghost', 'curtain']);
    });
});

describe('背景层：后来的打断前面的，不叠层', () => {
    const fade = { effect: 'fade' as const, duration: 650 };

    it('换图生成唯一一层残影；连续快速换图丢掉上一层；旧回调作废', () => {
        let st = changeBackground(EMPTY_BG, 'a', null, null);
        expect(st).toMatchObject({ url: 'a', ghost: null });
        st = changeBackground(st, 'b', fade, null);
        expect(st.ghost).toMatchObject({ url: 'a' });
        const first = st.ghost!.token;
        st = changeBackground(st, 'c', fade, null);
        expect(st.url).toBe('c');
        expect(st.ghost).toMatchObject({ url: 'b' });
        expect(finishGhost(st, first).ghost).not.toBeNull(); // 被打断的旧转场播完回调不撤新残影
        expect(finishGhost(st, st.ghost!.token).ghost).toBeNull();
        // 直接切换（跳过中）：顺带丢掉还没播完的残影
        expect(changeBackground(st, 'd', null, null)).toMatchObject({ url: 'd', ghost: null });
        expect(changeBackground(st, 'c', fade, null)).toBe(st);
    });
});

describe('标题卡触发条件、时长、古代背景', () => {
    const both = { onLocation: true, onTime: true, ancient: false };
    it('地点变了 → 地点 / 时间；只有时间变了 → 「—— 时间」；只换天气、都没变、变成空都不出', () => {
        expect(titleCardOf(scene('教室', '黄昏'), scene('天台', '黄昏'), both)).toEqual({ main: '天台', sub: '黄昏' });
        expect(titleCardOf(scene(''), scene('天台'), both)).toEqual({ main: '天台', sub: '' });
        expect(titleCardOf(scene('天台', '黄昏'), scene('天台', '夜晚'), both)).toEqual({ main: '', sub: '—— 夜晚' });
        expect(titleCardOf(scene('天台', '黄昏', '晴'), scene('天台', '黄昏', '雨'), both)).toBeNull();
        expect(titleCardOf(scene('天台', '黄昏'), scene('天台', '黄昏'), both)).toBeNull();
        expect(titleCardOf(scene('天台', '黄昏'), scene('', ''), both)).toBeNull();
    });

    it('地点 / 时间分开触发（同旧版 planTitle）：关掉换地点后，地点和时间一起变按时间出；关掉换时间后只换时间不出', () => {
        const noLoc = { ...both, onLocation: false };
        expect(titleCardOf(scene('教室', '黄昏'), scene('天台', '黄昏'), noLoc)).toBeNull();
        expect(titleCardOf(scene('教室', '黄昏'), scene('天台', '夜晚'), noLoc)).toEqual({ main: '', sub: '—— 夜晚' });
        const noTime = { ...both, onTime: false };
        expect(titleCardOf(scene('天台', '黄昏'), scene('天台', '夜晚'), noTime)).toBeNull();
        expect(titleCardOf(scene('教室', '黄昏'), scene('天台', '夜晚'), noTime)).toEqual({ main: '天台', sub: '夜晚' });
    });

    it('古代背景：只换时间时副题不加「——」（竖排）；判断看图包世界观是不是 ancient', () => {
        expect(titleCardOf(scene('天台', '黄昏'), scene('天台', '子时'), { ...both, ancient: true })).toEqual({ main: '', sub: '子时' });
        expect(isAncientWorldview(['ancient'])).toBe(true);
        expect(isAncientWorldview(['', 'modern', ' ancient '])).toBe(true);
        expect(isAncientWorldview(['modern', 'fantasy'])).toBe(false);
        expect(isAncientWorldview([])).toBe(false);
    });

    it('时长按过场速度：快 / 中 / 慢 = 1800 / 2700 / 4200ms（旧版）；皮肤下限只往上抬（水墨武侠 3600）', () => {
        expect(TITLE_CARD_MS).toEqual({ fast: 1800, medium: 2700, slow: 4200 });
        expect(titleCardMs('fast')).toBe(1800);
        expect(titleCardMs('fast', 3600)).toBe(3600);
        expect(titleCardMs('medium', 3600)).toBe(3600);
        expect(titleCardMs('slow', 3600)).toBe(4200);
        expect(getSkin('wuxia-ink').titleCard?.minMs).toBe(3600);
    });
});

// ===== 只播一次：真实 store + 标题卡 =====
function makeHost(chat: Array<Record<string, unknown>>) {
    const ctx = {
        chat, chatMetadata: {}, saveMetadata: vi.fn(async () => {}),
        getCurrentChatId: () => 'chat-scene',
        extensionSettings: {}, saveSettingsDebounced: () => {},
        eventSource: { on: () => {} }, eventTypes: {}, characters: [], getRequestHeaders: () => ({}),
    };
    return { ok: true, kind: 'sillytavern', ctx: () => ctx } as unknown as Host;
}
const ai = (mes: string) => ({ name: '纱织', is_user: false, is_system: false, mes, send_date: '2026-12-01T10:00:00.000Z' });

function fakeTimers(): PlaybackTimers & { advance(ms: number): void } {
    let t = 0;
    let seq = 0;
    const queue = new Map<number, { at: number; fn: () => void }>();
    return {
        now: () => t,
        set: (fn, ms) => { const id = ++seq; queue.set(id, { at: t + ms, fn }); return id; },
        clear: (h) => void queue.delete(h as number),
        advance(ms) {
            const end = t + ms;
            for (;;) {
                let next: [number, { at: number; fn: () => void }] | null = null;
                for (const e of queue) if (e[1].at <= end && (!next || e[1].at < next[1].at)) next = e;
                if (!next) break;
                queue.delete(next[0]);
                t = next[1].at;
                next[1].fn();
            }
            t = end;
        },
    };
}

async function setup() {
    const host = makeHost([
        ai('[igs-scene:教室|黄昏|晴][igs-char:纱织|开心|一][igs-scene:天台||][igs-char:纱织|开心|二][igs-scene:|夜晚|][igs-char:纱织|开心|三][igs-char:纱织|开心|四]'),
    ]);
    const settings = defaultSettings();
    const store = createReaderStore(host, settings, hostReadingProgress(host));
    await store.refresh();
    const timers = fakeTimers();
    // 同 ReaderShell：先建 playback，hold 运行时才读标题卡
    const playback = createPlayback({
        host, store, dialogHidden: ref(false), overlayOpen: () => false, pageActive: () => true, timers, reducedMotion: () => false,
        hold: { active: () => title.isOpen(), release: () => title.dismiss() },
    });
    let still = false;
    const title: ReturnType<typeof createTitleCard> = createTitleCard({ store, settings, still: () => still, skipping: () => Boolean(playback.skip.value), layout: store.layout, timers });
    return { store, settings, playback, timers, title, setStill: (v: boolean) => { still = v; } };
}
const textOf = (store: Awaited<ReturnType<typeof setup>>['store']) => (store.current.value?.event as { text?: string }).text;

describe('只播一次（store.arrival，P3 轻弹 / 动作与 P5 标题卡共用）', () => {
    afterEach(() => { localStorage.clear(); playbackSettings.value = defaultPlaybackSettings(); });

    it('顺着读到没读过的页才 fresh；翻回、跳楼、读档都不 fresh，再往下读已读页也不 fresh', async () => {
        const { store } = await setup();
        const first = store.floorStart(0);
        store.go(first);
        expect(store.arrival.value?.fresh).toBe(false); // 跳楼
        store.next();
        expect(store.arrival.value).toMatchObject({ fresh: true, from: first });
        store.next();
        expect(store.arrival.value?.fresh).toBe(true);
        store.prev();
        expect(store.arrival.value?.fresh).toBe(false); // 翻回
        store.next();
        expect(store.arrival.value?.fresh).toBe(false); // 读过了
        const slot = store.quickSave()!;
        store.go(first);
        store.loadSlot(slot);
        expect(store.arrival.value?.fresh).toBe(false); // 读档
    });

    it('地点变化出标题卡；点击 / 推进收起；只换时间出「—— 时间」；翻回再读不重播；到时自动收起', async () => {
        const { store, playback, timers, title } = await setup();
        store.go(store.floorStart(0));
        await nextTick();
        expect(title.card.value).toBeNull();
        store.next(); // 教室 → 天台
        await nextTick();
        expect(title.card.value).toMatchObject({ main: '天台', sub: '黄昏' });
        playback.advance(); // 推进先收起标题卡，不翻页
        expect(title.card.value).toBeNull();
        expect(textOf(store)).toBe('二');
        playback.advance();
        await nextTick();
        expect(title.card.value).toMatchObject({ main: '', sub: '—— 夜晚' });
        timers.advance(TITLE_CARD_MS.medium);
        expect(title.card.value).toBeNull();
        store.prev();
        await nextTick();
        store.next();
        await nextTick();
        expect(title.card.value).toBeNull();
        playback.advance(); // 三 → 四：地点时间没变
        await nextTick();
        expect(title.card.value).toBeNull();
    });

    it('停留时长跟过场速度与皮肤下限；关掉「换地点」后换地点的页不出卡', async () => {
        const { store, settings, title } = await setup();
        settings.scene.transition.speed = 'fast';
        store.go(store.floorStart(0));
        store.next();
        await nextTick();
        expect(title.card.value).toMatchObject({ main: '天台', ms: 1800, ancient: false, seal: '天' });
        activeSkinId.value = 'wuxia-ink';
        store.next();
        await nextTick();
        expect(title.card.value).toMatchObject({ sub: '—— 夜晚', ms: 3600, seal: '' });
        activeSkinId.value = 'gradient-veil';

        const b = await setup();
        b.settings.scene.titleCard.onLocation = false;
        b.store.go(b.store.floorStart(0));
        b.store.next(); // 教室 → 天台（时间没变）
        await nextTick();
        expect(b.title.card.value).toBeNull();
        b.store.next(); // 只换时间
        await nextTick();
        expect(b.title.card.value).toMatchObject({ sub: '—— 夜晚' });
    });

    it('标题卡显示期间自动播放暂停计时', async () => {
        const { store, playback, timers, title } = await setup();
        store.go(store.floorStart(0));
        await nextTick();
        store.next();
        await nextTick();
        expect(title.isOpen()).toBe(true);
        playback.toggleAuto();
        timers.advance(1000);
        expect(playback.pause.value).toBe('title');
        expect(textOf(store)).toBe('二');
        timers.advance(TITLE_CARD_MS.medium); // 标题卡收起后才开始按字数等待
        expect(title.isOpen()).toBe(false);
        expect(textOf(store)).toBe('二');
        timers.advance(1700); // 一个字：中速等 1600ms
        expect(textOf(store)).toBe('三');
        playback.toggleAuto();
    });

    it('跳过中、减少动态效果、关掉开关、日志布局：不出标题卡', async () => {
        const a = await setup();
        a.store.go(a.store.floorStart(0));
        a.playback.toggleSkip('all');
        a.timers.advance(500);
        await nextTick();
        expect(a.title.card.value).toBeNull();
        expect(a.store.arrival.value?.fresh).toBe(true); // 跳过读到的是没读过的页，只是不播

        const b = await setup();
        b.setStill(true);
        b.store.go(b.store.floorStart(0));
        b.store.next();
        await nextTick();
        expect(b.title.card.value).toBeNull();

        const c = await setup();
        c.settings.scene.titleCard.enabled = false;
        c.store.go(c.store.floorStart(0));
        c.store.next();
        await nextTick();
        expect(c.title.card.value).toBeNull();
    });
});
