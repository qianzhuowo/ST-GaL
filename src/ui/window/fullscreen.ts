// 浏览器原生全屏（P8 追加）：演出根节点 #stgal-root 进入 / 退出全屏，状态跟着 fullscreenchange 走。
// 全屏是独立状态，和窗口种类（见 model.ts）无关：哪种窗口都能进；全屏时舞台铺满屏幕
// （main.css「原生全屏」段），浮窗的位置大小不动，退出后回到原处。
// 接口取法同旧版 qzGaLSystem visual/igs-ui/reader-fullscreen.js:6、11、100-101、133-145（带 webkit 前缀，退出时吞掉拒绝）。
import { onBeforeUnmount, ref, type Ref } from 'vue';

import { useOrientation } from './orientation';

type FsElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type FsDocument = Document & {
    webkitFullscreenElement?: Element | null;
    webkitFullscreenEnabled?: boolean;
    webkitExitFullscreen?: () => Promise<void> | void;
};

/** 当前全屏的元素（没有为 null） */
export function fullscreenElement(doc: Document = document): Element | null {
    const d = doc as FsDocument;
    return d.fullscreenElement ?? d.webkitFullscreenElement ?? null;
}

/** 这个页面能不能申请全屏：iframe 没有 allow="fullscreen"、WebView 关了全屏时 fullscreenEnabled 为 false */
export function fullscreenSupported(doc: Document = document): boolean {
    const d = doc as FsDocument;
    const root = doc.documentElement as FsElement | null;
    const enabled = d.fullscreenEnabled ?? d.webkitFullscreenEnabled ?? false;
    return Boolean(enabled && root && (typeof root.requestFullscreen === 'function' || typeof root.webkitRequestFullscreen === 'function'));
}

export async function requestFullscreen(el: HTMLElement): Promise<void> {
    const e = el as FsElement;
    const request = e.requestFullscreen ?? e.webkitRequestFullscreen;
    if (!request) throw new Error('不支持原生全屏');
    await request.call(e);
}

export async function exitFullscreen(doc: Document = document): Promise<void> {
    const d = doc as FsDocument;
    if (!fullscreenElement(doc)) return Promise.resolve();
    const exit = d.exitFullscreen ?? d.webkitExitFullscreen;
    if (!exit) throw new Error('不支持退出全屏');
    await exit.call(d);
}

export interface Fullscreen {
    /** 能否全屏（不能时工具栏不显示全屏按钮） */
    supported: boolean;
    /** 演出根节点正在全屏 */
    active: Ref<boolean>;
    notice: Ref<string>;
    orientation: ReturnType<typeof useOrientation>;
    toggle(): void;
    exit(): void;
}

/** 演出根节点的全屏状态。target 取演出根节点（#stgal-root）；按钮、快捷键、Esc 都走这里 */
export function useFullscreen(target: () => HTMLElement | null): Fullscreen {
    const supported = fullscreenSupported();
    const active = ref(false);
    const notice = ref('');
    let timer: number | undefined;
    let disposed = false;
    let revision = 0;
    function notify(message: string): void {
        if (disposed) return;
        window.clearTimeout(timer);
        notice.value = message;
        if (message) timer = window.setTimeout(() => { notice.value = ''; }, 4000);
    }
    const ownsFullscreen = () => !!fullscreenElement() && fullscreenElement() === target();
    const orientation = useOrientation(ownsFullscreen, fullscreenElement, notify);
    const sync = () => {
        const next = ownsFullscreen();
        if (active.value === next) return;
        revision++;
        active.value = next;
        notify('');
        if (next) void orientation.apply();
        else orientation.release();
    };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    sync();
    onBeforeUnmount(() => {
        disposed = true;
        window.clearTimeout(timer);
        document.removeEventListener('fullscreenchange', sync);
        document.removeEventListener('webkitfullscreenchange', sync);
        orientation.release();
        exit();
    });
    function exit(): void {
        if (!ownsFullscreen()) return;
        const id = ++revision;
        exitFullscreen().catch(() => {
            if (id === revision && ownsFullscreen()) notify('退出全屏失败，请使用系统返回或 Esc');
        });
    }
    function toggle(): void {
        const el = target();
        if (!el || !supported) return;
        if (ownsFullscreen()) return exit();
        const id = ++revision;
        requestFullscreen(el).catch(() => {
            if (id === revision && !ownsFullscreen()) notify('无法进入全屏，请检查浏览器或宿主权限');
        });
    }
    return { supported, active, notice, orientation, toggle, exit };
}

/** 演出的弹层（图库、资料页、挑战、麻将、立绘工坊）挂在哪里：全屏时只有全屏元素里的内容可见，所以挂进全屏元素，否则挂 body */
export function layerHost(doc: Document = document): HTMLElement {
    return (fullscreenElement(doc) as HTMLElement | null) ?? doc.body;
}
