import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick, ref } from 'vue';
import {
    autoWaitMs, charCount, defaultPlaybackSettings, loadPlaybackSettings, normalizePlaybackSettings, playbackSettings,
    revealedChars, splitAt, updatePlaybackSettings, PLAYBACK_KEY, SKIP_INTERVAL,
} from '@/reading/playback';
import { createPlayback, type PlaybackTimers } from '@/ui/playback';
import { shortcutAction, SHORTCUTS } from '@/ui/shortcuts';
import { createReaderStore, hostReadingProgress } from '@/ui/reader-store';
import { defaultSettings } from '@/host/settings';
import type { Host } from '@/host/context';

describe('播放设置', () => {
    afterEach(() => { localStorage.clear(); playbackSettings.value = defaultPlaybackSettings(); });

    it('默认同旧版：打字机关、自动播放中速、只跳已读；坏值回默认', () => {
        expect(defaultPlaybackSettings()).toEqual({ typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' });
        expect(normalizePlaybackSettings({ typeSpeed: 'fast', autoSpeed: 'x', skipMode: 'all' })).toEqual({ typeSpeed: 'fast', autoSpeed: 'medium', skipMode: 'all' });
        expect(loadPlaybackSettings({ getItem: () => '{坏' })).toEqual(defaultPlaybackSettings());
        expect(loadPlaybackSettings({ getItem: () => { throw new Error('denied'); } })).toEqual(defaultPlaybackSettings());
    });

    it('只有一个写入口：规范化后写本机并更新响应式设置', () => {
        updatePlaybackSettings({ typeSpeed: 'slow' });
        expect(playbackSettings.value.typeSpeed).toBe('slow');
        expect(JSON.parse(localStorage.getItem(PLAYBACK_KEY)!)).toEqual({ typeSpeed: 'slow', autoSpeed: 'medium', skipMode: 'read' });
        updatePlaybackSettings({ autoSpeed: 'nope' as never });
        expect(playbackSettings.value.autoSpeed).toBe('medium');
    });

    it('自动播放等待：底数 + 每字，夹在上下限；30 字约等于旧版固定值；没字用旧版固定值', () => {
        expect(autoWaitMs('medium', 30)).toBe(3000);
        expect(autoWaitMs('fast', 30)).toBe(1550);
        expect(autoWaitMs('slow', 30)).toBe(4900);
        expect(autoWaitMs('medium', 1)).toBe(1600);
        expect(autoWaitMs('medium', 1000)).toBe(10000);
        expect(autoWaitMs('fast', 0)).toBe(1500);
    });

    it('打字机：按码点数字、切分；至少显示 1 个字', () => {
        expect(charCount('a😀中')).toBe(3);
        expect(splitAt('a😀中文', 2)).toEqual(['a😀', '中文']);
        expect(splitAt('abc', 0)).toEqual(['', 'abc']);
        expect(revealedChars(0, 28, 10)).toBe(1);
        expect(revealedChars(56, 28, 10)).toBe(3);
        expect(revealedChars(9999, 28, 10)).toBe(10);
        expect(revealedChars(5, 0, 10)).toBe(10);
    });
});

describe('快捷键分发', () => {
    const root = document.createElement('div');
    root.innerHTML = '<button id="b">x</button><input id="i"><div id="ce" contenteditable="true"></div><span id="s"></span>';
    document.body.appendChild(root);
    const outside = document.createElement('textarea');
    document.body.appendChild(outside);
    const key = (code: string, extra: Record<string, unknown> = {}) => ({ key: code, code, target: root.querySelector('#s'), ...extra });

    it('键位：空格 / 回车 / → 推进，A 自动，F 跳过，Shift+F 强制跳过，Esc 关闭；键位不重复', () => {
        expect(shortcutAction(key('Space'), root)).toBe('next');
        expect(shortcutAction(key('Enter'), root)).toBe('next');
        expect(shortcutAction(key('KeyA'), root)).toBe('auto-play');
        expect(shortcutAction(key('KeyF'), root)).toBe('skip-read');
        expect(shortcutAction(key('KeyF', { shiftKey: true }), root)).toBe('force-skip');
        expect(shortcutAction(key('ArrowRight', { shiftKey: true }), root)).toBe('last-page');
        expect(shortcutAction(key('Escape'), root)).toBe('close');
        expect(shortcutAction(key('KeyQ'), root)).toBeNull();
        const all = SHORTCUTS.flatMap((s) => s.keys);
        expect(new Set(all).size).toBe(all.length);
    });

    it('输入框、可编辑区、输入法组字、Ctrl/Alt/Meta、演出外的焦点都不处理', () => {
        expect(shortcutAction(key('Space', { target: root.querySelector('#i') }), root)).toBeNull();
        expect(shortcutAction(key('KeyA', { target: root.querySelector('#ce') }), root)).toBeNull();
        expect(shortcutAction(key('Space', { isComposing: true }), root)).toBeNull();
        expect(shortcutAction(key('KeyS', { ctrlKey: true }), root)).toBeNull();
        expect(shortcutAction(key('Space', { target: outside }), root)).toBeNull();
        expect(shortcutAction(key('Space', { target: document.body }), root)).toBe('next');
        // 输入框里 Esc 仍交给演出（关目录等）
        expect(shortcutAction(key('Escape', { target: root.querySelector('#i') }), root)).toBe('close');
    });

    it('焦点在按钮上：回车留给按钮，空格照常推进，其余键照常', () => {
        const b = root.querySelector('#b');
        expect(shortcutAction(key('Enter', { target: b }), root)).toBeNull();
        expect(shortcutAction(key('Space', { target: b }), root)).toBe('next');
        expect(shortcutAction(key('KeyA', { target: b }), root)).toBe('auto-play');
    });
});

// ===== 播放控制：用假时钟跑真实 store =====
function makeHost(chat: Array<Record<string, unknown>>) {
    const ctx = {
        chat, chatMetadata: {}, saveMetadata: vi.fn(async () => {}),
        getCurrentChatId: () => 'chat-play',
        extensionSettings: {}, saveSettingsDebounced: () => {},
        eventSource: { on: () => {} }, eventTypes: {}, characters: [], getRequestHeaders: () => ({}),
    };
    return { ok: true, kind: 'sillytavern', ctx: () => ctx } as unknown as Host;
}
const user = (t: string) => ({ name: 'me', is_user: true, is_system: false, mes: t, send_date: '2026-12-01T10:00:00.000Z' });
const ai = (lines: string[]) => ({ name: '纱织', is_user: false, is_system: false, mes: lines.map((l) => `[igs-char:纱织|开心|${l}]`).join(''), send_date: '2026-12-01T10:00:00.000Z' });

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

async function setup(chat: Array<Record<string, unknown>>, overlay = () => false) {
    const host = makeHost(chat);
    const store = createReaderStore(host, defaultSettings(), hostReadingProgress(host));
    await store.refresh();
    const timers = fakeTimers();
    const dialogHidden = ref(false);
    const playback = createPlayback({ host, store, dialogHidden, overlayOpen: overlay, pageActive: () => true, timers, reducedMotion: () => false });
    return { store, playback, timers, dialogHidden };
}
const textOf = (store: Awaited<ReturnType<typeof setup>>['store']) => (store.current.value?.event as { text?: string }).text;

describe('播放控制', () => {
    afterEach(() => { localStorage.clear(); playbackSettings.value = defaultPlaybackSettings(); });

    it('打字机：换页从 1 个字开始打；打字中推进先显示整页，再推进才翻页', async () => {
        updatePlaybackSettings({ typeSpeed: 'medium' });
        const { store, playback, timers } = await setup([ai(['一二三四五', '六七八九十'])]);
        store.go(store.floorStart(0));
        await nextTick();
        expect(playback.typedParts(store.current.value)).toEqual(['一', '二三四五']);
        timers.advance(56);
        expect(playback.typedParts(store.current.value)).toEqual(['一二三', '四五']);
        playback.advance();
        expect(playback.isTyping.value).toBe(false);
        expect(textOf(store)).toBe('一二三四五');
        playback.advance();
        expect(textOf(store)).toBe('六七八九十');
        await nextTick();
        timers.advance(1000);
        expect(playback.isTyping.value).toBe(false);
    });

    it('瞬间档不打字', async () => {
        const { store, playback } = await setup([ai(['一二三四五', '六'])]);
        store.go(store.floorStart(0));
        await nextTick();
        expect(playback.isTyping.value).toBe(false);
        expect(playback.typedParts(store.current.value)).toEqual(['一二三四五', '']);
    });

    it('自动播放：打完字后按字数等待再翻页；到最新暂停不关闭；浮层开着暂停', async () => {
        let overlay = false;
        const { store, playback, timers } = await setup([ai(['一二三', '四五六七八九'])], () => overlay);
        store.go(store.floorStart(0));
        await nextTick();
        playback.toggleAuto();
        timers.advance(1500);
        expect(textOf(store)).toBe('一二三');
        timers.advance(200);
        expect(textOf(store)).toBe('四五六七八九');
        await nextTick();
        timers.advance(5000);
        expect(playback.auto.value).toBe(true);
        expect(playback.pause.value).toBe('end');
        overlay = true;
        timers.advance(300);
        expect(playback.pause.value).toBe('overlay');
        playback.toggleAuto();
        expect(playback.auto.value).toBe(false);
        expect(playback.pause.value).toBe('');
    });

    it('跳过已读：停在第一个未读页并提示；含未读跳到最新；手动导航打断跳过', async () => {
        const { store, playback, timers } = await setup([ai(['a1', 'a2', 'a3']), user('嗯'), ai(['b1', 'b2'])]);
        const start = store.floorStart(0);
        store.go(start);
        store.next(); // a1、a2 已读
        store.go(start);
        await nextTick();
        playback.toggleSkip('read');
        timers.advance(SKIP_INTERVAL * 5);
        expect(textOf(store)).toBe('a3');
        expect(playback.skip.value).toBe('');
        expect(store.notice.value?.text).toContain('未读');
        // 用户楼不算未读：从 a3 继续跳过已读，直接停在 b1
        playback.toggleSkip('read');
        timers.advance(SKIP_INTERVAL * 5);
        expect(textOf(store)).toBe('b1');

        playback.toggleSkip('all');
        timers.advance(SKIP_INTERVAL * 10);
        expect(textOf(store)).toBe('b2');
        expect(playback.skip.value).toBe('');

        store.go(start);
        await nextTick();
        playback.toggleSkip('all');
        timers.advance(SKIP_INTERVAL);
        store.go(start); // 用户手动跳楼
        await nextTick();
        expect(playback.skip.value).toBe('');
    });

    it('跳过与自动播放互斥；跳过中推进只停跳过', async () => {
        const { store, playback } = await setup([ai(['a1', 'a2', 'a3'])]);
        store.go(store.floorStart(0));
        playback.toggleAuto();
        playback.toggleSkip('all');
        expect(playback.auto.value).toBe(false);
        playback.advance();
        expect(playback.skip.value).toBe('');
        expect(textOf(store)).toBe('a1');
        playback.toggleSkip('all');
        playback.toggleAuto();
        expect(playback.skip.value).toBe('');
        playback.dispose();
        expect(playback.auto.value).toBe(false);
    });
});
