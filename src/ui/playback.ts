// 播放控制（L5）：打字机、自动播放、跳过，一份演出一个实例（ReaderShell 创建，经工具栏上下文给布局与按钮用）。
// 行为对照旧版见 docs/演出-播放.md。三者的关系：
// - 打字机只管「当前这一页显示到第几个字」，不改游标；正文全文始终在 DOM 里（没打到的字 visibility:hidden 占位），
//   所以换皮肤、换字体、缩放窗口都不会打乱正在打的字。
// - 自动播放与跳过互斥；跳过时打字机直接显示全文。
// - 翻页一律走 store（go / next），已读记录照常更新，写本机与元数据的节流沿用 L2（reading/progress.ts）。
import { computed, ref, watch, type Ref } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import { streamingFloor } from '@/host/chat';
import type { Host } from '@/host/context';
import type { Step } from '@/stage/script';
import {
    autoWaitMs, charCount, eventText, playbackSettings, revealedChars, splitAt, SKIP_INTERVAL, TYPE_SPEED_MS, type SkipMode,
} from '@/reading/playback';
import { startTypingSound, type SfxHandle } from '@/sound/sfx';

/** 自动播放 / 跳过暂停的原因（空串 = 不暂停） */
export type PauseReason = '' | 'overlay' | 'title' | 'hidden' | 'dialog' | 'choice' | 'generating' | 'end';
export const PAUSE_LABELS: Readonly<Record<Exclude<PauseReason, ''>, string>> = Object.freeze({
    overlay: '浮层打开',
    title: '标题卡',
    hidden: '页面不在前台',
    dialog: '对话框已隐藏',
    choice: '等你选择',
    generating: '等待 AI 生成',
    end: '已到最新',
});

export interface PlaybackTimers {
    now(): number;
    set(fn: () => void, ms: number): unknown;
    clear(handle: unknown): void;
}

const realTimers: PlaybackTimers = {
    now: () => (globalThis.performance?.now?.() ?? Date.now()),
    set: (fn, ms) => setTimeout(fn, ms),
    clear: (h) => clearTimeout(h as ReturnType<typeof setTimeout>),
};

export interface PlaybackOptions {
    host: Host;
    store: ReaderStore;
    dialogHidden: Ref<boolean>;
    /** 演出上面有别的浮层（目录、图库、资料……）：自动播放暂停、跳过停止 */
    overlayOpen: () => boolean;
    /** 页面在前台（没隐藏、窗口有焦点） */
    pageActive: () => boolean;
    timers?: PlaybackTimers;
    reducedMotion?: () => boolean;
    /** 盖在画面上、要先收起的演出（P5 过场标题卡）：开着时自动播放暂停计时；手动推进、开始跳过先收起它 */
    hold?: { active(): boolean; release(): boolean };
}

export function createPlayback(options: PlaybackOptions) {
    const { store, host, dialogHidden } = options;
    const timers = options.timers ?? realTimers;
    const reducedMotion = options.reducedMotion
        ?? (() => Boolean(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches));

    // ===== 打字机 =====
    /** 正在打字的页（全局步下标）与已显示的字数；null = 没在打字 */
    const typing = ref<{ index: number; shown: number } | null>(null);
    let typeTimer: unknown = null;
    let typeStart = 0;
    let typeMs = 0;
    /** 这一页的打字音（P16，开始打字时按字排好；打完、换页、显示整页、关演出时停） */
    let typeSound: SfxHandle | null = null;

    function stopTypeTimer(): void {
        if (typeTimer != null) timers.clear(typeTimer);
        typeTimer = null;
        typeSound?.stop();
        typeSound = null;
    }

    function currentText(): string {
        return eventText(store.current.value?.event);
    }

    function typeTick(): void {
        typeTimer = null;
        const t = typing.value;
        if (!t || t.index !== store.cursor.value) { typing.value = null; return; }
        // 流式中这一页还在变长：每次按当前全文算
        const total = charCount(currentText());
        const shown = revealedChars(timers.now() - typeStart, typeMs, total);
        if (shown >= total) { typing.value = null; typeSound = null; return; }
        if (shown !== t.shown) typing.value = { index: t.index, shown };
        typeTimer = timers.set(typeTick, Math.max(16, typeMs));
    }

    /** 新的一页开始打字（瞬间档、跳过中、减少动态效果、没有正文时直接显示全文） */
    function startTyping(): void {
        stopTypeTimer();
        typing.value = null;
        const step = store.current.value;
        typeMs = TYPE_SPEED_MS[playbackSettings.value.typeSpeed];
        if (!step || !(typeMs > 0) || skip.value || reducedMotion()) return;
        const total = charCount(eventText(step.event));
        if (total <= 1) return;
        typeStart = timers.now();
        typing.value = { index: step.index, shown: 1 };
        typeSound = startTypingSound(eventText(step.event), typeMs, step.event.kind === 'narration' ? 'narration' : 'dialogue');
        typeTimer = timers.set(typeTick, Math.max(16, typeMs));
    }

    /** 打字中：直接显示整页；返回是否真的在打字 */
    function finishTyping(): boolean {
        if (!typing.value) return false;
        stopTypeTimer();
        typing.value = null;
        return true;
    }

    /** 这一步正文的显示：[已显示, 未显示（占位）]；不在打字时整句在前 */
    function typedParts(step: Step | null | undefined): [string, string] {
        const text = eventText(step?.event);
        const t = typing.value;
        if (!step || !t || t.index !== step.index) return [text, ''];
        return splitAt(text, t.shown);
    }

    const isTyping = computed(() => typing.value !== null && typing.value.index === store.cursor.value);

    // ===== 自动播放 / 跳过 =====
    const auto = ref(false);
    const skip = ref<'' | SkipMode>('');
    const pause = ref<PauseReason>('');
    let loopTimer: unknown = null;
    let readyAt: number | null = null;
    /** 跳过自己翻到的页；游标变到别处 = 用户手动导航（上一页、目录跳楼、读档、日志点选……），跳过停止 */
    let skipCursor = -1;

    function pauseReason(): PauseReason {
        if (options.overlayOpen()) return 'overlay';
        if (options.hold?.active()) return 'title';
        if (!options.pageActive()) return 'hidden';
        if (dialogHidden.value) return 'dialog';
        // 选项（P6）：停在这里等玩家选（选项只在最新楼最后一页出现，先于「已到最新」判断）
        if (store.choices.value) return 'choice';
        if (store.atEnd.value) return streamingFloor(host) >= 0 ? 'generating' : 'end';
        return '';
    }

    function schedule(ms: number): void {
        if (loopTimer != null) timers.clear(loopTimer);
        loopTimer = timers.set(tick, ms);
    }

    function stopLoop(): void {
        if (loopTimer != null) timers.clear(loopTimer);
        loopTimer = null;
        readyAt = null;
        pause.value = '';
    }

    function tick(): void {
        loopTimer = null;
        if (skip.value) return skipTick();
        if (auto.value) return autoTick();
    }

    function autoTick(): void {
        const reason = pauseReason();
        pause.value = reason;
        if (reason || isTyping.value) {
            readyAt = null;
            return schedule(reason ? 200 : 60);
        }
        const now = timers.now();
        if (readyAt == null) readyAt = now;
        const wait = autoWaitMs(playbackSettings.value.autoSpeed, charCount(currentText()));
        const left = wait - (now - readyAt);
        if (left > 0) return schedule(Math.min(200, left));
        readyAt = null;
        store.next();
        schedule(60);
    }

    function skipTick(): void {
        const reason = pauseReason();
        if (reason) {
            const mode = skip.value;
            stopSkip();
            if (reason === 'end' || reason === 'generating') store.notify(mode === 'all' ? '已跳到最新' : '已跳到最新，没有遇到未读');
            else if (reason === 'choice') store.notify('已停在选项处');
            return;
        }
        const steps = store.steps.value;
        const target = store.nextTarget();
        if (target < 0) { stopSkip(); return; }
        // 用户自己的楼不算未读（同目录「最远未读」只找 AI 楼）
        const step = steps[target]!;
        const unread = !step.isUser && !store.isStepRead(step);
        skipCursor = target;
        store.next(true);
        if (unread && skip.value === 'read') {
            stopSkip();
            const pos = store.position.value;
            store.notify(pos ? `已停在第一个未读页：第 ${pos.floor} 楼 · 第 ${pos.page + 1} 页` : '已停在第一个未读页');
            return;
        }
        schedule(SKIP_INTERVAL);
    }

    function toggleAuto(): void {
        if (auto.value) { auto.value = false; stopLoop(); return; }
        stopSkip();
        auto.value = true;
        readyAt = null;
        schedule(0);
    }

    function startSkip(mode: SkipMode): void {
        options.hold?.release();
        auto.value = false;
        stopLoop();
        finishTyping();
        skip.value = mode;
        schedule(0);
    }

    function stopSkip(): void {
        if (!skip.value) return;
        skip.value = '';
        stopLoop();
        if (auto.value) schedule(0);
    }

    /** 跳过按钮 / 快捷键：同一种在跳就停，否则按这种开始跳 */
    function toggleSkip(mode: SkipMode = playbackSettings.value.skipMode): void {
        if (skip.value === mode) stopSkip();
        else startSkip(mode);
    }

    /** 手动推进（点画面、空格 / 回车 / →、「下一页」按钮）：跳过中先停跳过；标题卡开着先收起；打字中先显示整页；否则翻页。
     *  自动播放不关（同旧版：手动翻页只重新计时） */
    function advance(): void {
        if (skip.value) { stopSkip(); return; }
        if (options.hold?.release()) return;
        if (finishTyping()) return;
        store.next();
    }

    // 换页：重新打字、自动播放重新计时
    const stopCursorWatch = watch(() => store.cursor.value, (cursor) => {
        readyAt = null;
        if (skip.value && cursor !== skipCursor) stopSkip();
        startTyping();
    }, { flush: 'sync' }); // 同步：同一轮里「跳过翻一页 → 用户又跳回原处」也能看出是手动导航
    // 打字速度改成瞬间：正在打的字直接显示全
    const stopSpeedWatch = watch(() => playbackSettings.value.typeSpeed, (speed) => { if (TYPE_SPEED_MS[speed] <= 0) finishTyping(); });

    function dispose(): void {
        stopCursorWatch();
        stopSpeedWatch();
        stopTypeTimer();
        stopLoop();
        auto.value = false;
        skip.value = '';
    }

    return {
        typing, isTyping, typedParts, finishTyping, startTyping,
        auto, skip, pause, toggleAuto, toggleSkip, startSkip, stopSkip, advance, dispose,
    };
}

export type Playback = ReturnType<typeof createPlayback>;
