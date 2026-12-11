// 演出浮窗（P8）的界面接入：ReaderShell 用它把舞台放成浮窗，拖顶栏移动、拖四角改大小，位置与大小按窗口种类存本机，
// 视口变化（缩放浏览器、旋转、键盘弹起）时按 model.ts 的同一套规则拉回可见区。规则都在 model.ts，这里只接事件。
// 拖顶栏而不是点击层（旧版按住点击层拖）：点画面是推进，拖顶栏不会误翻页，也不用「拖完吞掉一次点击」。
import { computed, onBeforeUnmount, ref, watch, type Ref } from 'vue';
import {
    clampRect, DRAG_THRESHOLD, initialRect, isFloating, loadWindowRect, moveRect, resizeRect, saveWindowRect,
    type Corner, type FloatingMode, type Rect, type WindowMode,
} from '@/ui/window/model';

/** 可见视口：visualViewport（手机键盘弹起时变小），太小或没有时退回 innerWidth / innerHeight（旧版 reader-runtime.js:615-642） */
export function visibleViewport(): Rect {
    const vv = globalThis.visualViewport;
    const iw = globalThis.innerWidth || 0;
    const ih = globalThis.innerHeight || 0;
    let { left, top, width, height } = vv
        ? { left: vv.offsetLeft, top: vv.offsetTop, width: vv.width, height: vv.height }
        : { left: 0, top: 0, width: iw, height: ih };
    if (width < 240 && iw >= 240) { width = iw; left = 0; }
    if (height < 240 && ih >= 240) { height = ih; top = 0; }
    return { left: Math.round(left), top: Math.round(top), width: Math.round(width) || 320, height: Math.round(height) || 480 };
}

const coarsePointer = () => Boolean(globalThis.matchMedia?.('(pointer: coarse)').matches);
/** 顶栏里这些控件按下时不开始拖 */
const INTERACTIVE = 'button, select, input, textarea, label, a, [role="button"]';

export function useFloatingWindow(mode: Ref<WindowMode>) {
    const rect = ref<Rect | null>(null);
    const dragging = ref<'' | 'move' | 'resize'>('');

    function place(): void {
        const m = mode.value;
        rect.value = isFloating(m) ? initialRect(m, visibleViewport(), loadWindowRect(m), coarsePointer()) : null;
    }
    watch(mode, place, { immediate: true });

    function onViewport(): void {
        if (rect.value) rect.value = clampRect(rect.value, visibleViewport());
    }
    const vv = globalThis.visualViewport;
    globalThis.addEventListener?.('resize', onViewport);
    globalThis.addEventListener?.('orientationchange', onViewport);
    vv?.addEventListener('resize', onViewport);
    vv?.addEventListener('scroll', onViewport);

    let stopDrag: (() => void) | null = null;
    /** 按下（顶栏 = 移动；角 = 改大小）：跟着指针走，松开时存本机 */
    function track(event: PointerEvent, apply: (start: Rect, dx: number, dy: number, view: Rect) => Rect, kind: 'move' | 'resize'): void {
        const start = rect.value;
        const m = mode.value;
        if (!start || !isFloating(m) || event.button !== 0) return;
        const x0 = event.clientX;
        const y0 = event.clientY;
        let active = kind === 'resize';
        if (active) { event.preventDefault(); dragging.value = kind; }
        const move = (e: PointerEvent) => {
            const dx = e.clientX - x0;
            const dy = e.clientY - y0;
            if (!active && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
            active = true;
            dragging.value = kind;
            e.preventDefault();
            rect.value = apply(start, dx, dy, visibleViewport());
        };
        const up = () => {
            stopDrag?.();
            if (active && rect.value) saveWindowRect(m as FloatingMode, rect.value);
            dragging.value = '';
        };
        stopDrag?.();
        document.addEventListener('pointermove', move);
        document.addEventListener('pointerup', up);
        document.addEventListener('pointercancel', up);
        stopDrag = () => {
            document.removeEventListener('pointermove', move);
            document.removeEventListener('pointerup', up);
            document.removeEventListener('pointercancel', up);
            stopDrag = null;
        };
    }

    function onBarPointerDown(event: PointerEvent): void {
        if ((event.target as Element | null)?.closest?.(INTERACTIVE)) return;
        track(event, moveRect, 'move');
    }

    function onCornerPointerDown(corner: Corner, event: PointerEvent): void {
        event.stopPropagation();
        track(event, (start, dx, dy, view) => resizeRect(start, corner, dx, dy, view), 'resize');
    }

    /** 舞台的内联几何（不是浮窗时为空，用样式表里的尺寸） */
    const style = computed(() => {
        const r = rect.value;
        return r ? { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` } : undefined;
    });

    onBeforeUnmount(() => {
        stopDrag?.();
        globalThis.removeEventListener?.('resize', onViewport);
        globalThis.removeEventListener?.('orientationchange', onViewport);
        vv?.removeEventListener('resize', onViewport);
        vv?.removeEventListener('scroll', onViewport);
    });

    return { rect, style, dragging, onBarPointerDown, onCornerPointerDown };
}
