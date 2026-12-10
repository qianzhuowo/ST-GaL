// 浏览器原生全屏（P8 追加）：演出根节点 #stgal-root 进入 / 退出全屏，状态跟着 fullscreenchange 走。
// 全屏是独立状态，和窗口种类（电脑浮窗 / 窄屏浮窗 / 全屏遮罩，见 model.ts）无关：三种窗口都能进；全屏时舞台铺满屏幕
// （main.css「原生全屏」段），浮窗的位置大小不动，退出后回到原处。
// 接口取法同旧版 qzGaLSystem visual/igs-ui/reader-fullscreen.js:6、11、100-101、133-145（带 webkit 前缀，退出时吞掉拒绝）。
import { onBeforeUnmount, ref, type Ref } from 'vue';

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

export function requestFullscreen(el: HTMLElement): Promise<void> {
    const e = el as FsElement;
    const request = e.requestFullscreen ?? e.webkitRequestFullscreen;
    return Promise.resolve(request?.call(e)).then(() => undefined);
}

export function exitFullscreen(doc: Document = document): Promise<void> {
    const d = doc as FsDocument;
    if (!fullscreenElement(doc)) return Promise.resolve();
    const exit = d.exitFullscreen ?? d.webkitExitFullscreen;
    return Promise.resolve(exit?.call(d)).then(() => undefined);
}

export interface Fullscreen {
    /** 能否全屏（不能时工具栏不显示全屏按钮） */
    supported: boolean;
    /** 演出根节点正在全屏 */
    active: Ref<boolean>;
    toggle(): void;
    exit(): void;
}

/** 演出根节点的全屏状态。target 取演出根节点（#stgal-root）；按钮、快捷键、Esc 都走这里 */
export function useFullscreen(target: () => HTMLElement | null): Fullscreen {
    const supported = fullscreenSupported();
    const active = ref(false);
    const sync = () => { active.value = Boolean(fullscreenElement() && fullscreenElement() === target()); };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    onBeforeUnmount(() => {
        document.removeEventListener('fullscreenchange', sync);
        document.removeEventListener('webkitfullscreenchange', sync);
    });
    // 申请被拒（没有用户手势、宿主不允许）时什么也不变；状态只认 fullscreenchange
    const fail = (error: unknown) => console.warn('[ST-GaL] 全屏切换失败', error);
    function exit(): void {
        if (active.value) exitFullscreen().catch(fail);
    }
    function toggle(): void {
        const el = target();
        if (!el || !supported) return;
        if (active.value) exit();
        else requestFullscreen(el).catch(fail);
    }
    return { supported, active, toggle, exit };
}

/** 演出的弹层（图库、资料页、挑战、麻将、立绘工坊）挂在哪里：全屏时只有全屏元素里的内容可见，所以挂进全屏元素，否则挂 body */
export function layerHost(doc: Document = document): HTMLElement {
    return (fullscreenElement(doc) as HTMLElement | null) ?? doc.body;
}
