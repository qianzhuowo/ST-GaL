// 往酒馆输入框写字、点发送：全程序只有这一处碰 #send_textarea / #send_but。
// 契约同旧版 qzGaLSystem（choices/CONTRACT.md:8,23）：选项必须经输入框 + 发送按钮发出，不直接造消息——
// 数据库插件等在发送流程里做剧情推进，绕过输入框会漏掉。写法同旧版 host/tavern-helper-adapter.js:239-270：
// 原生 value setter 赋值 + 派发 input / change（让 ST 的自动高度、草稿保存、其他扩展的监听都照常收到），再 click 发送按钮。
// 1.15.0（public/index.html:7856,7872）、1.19.0（:8106,8122）、tt 2.5.1（src/index.html:8546,8562）的 id 一致。
// ST / tt 的 #send_but 点击走 sendTextareaMessage（防重入 is_send_press），生成中重复点不会重复发送。

export const INPUT_SELECTOR = '#send_textarea';
export const SEND_SELECTOR = '#send_but';

export type HostInputMode = 'send' | 'fill';

export interface HostInputResult {
    ok: boolean;
    /** 失败原因（给用户看的短句） */
    reason?: string;
}

function setNativeValue(el: HTMLTextAreaElement, value: string): void {
    const view = el.ownerDocument.defaultView ?? globalThis;
    const desc = Object.getOwnPropertyDescriptor((view as typeof globalThis).HTMLTextAreaElement?.prototype ?? {}, 'value');
    if (desc?.set) desc.set.call(el, value);
    else el.value = value;
    for (const type of ['input', 'change']) el.dispatchEvent(new Event(type, { bubbles: true }));
}

/** 把文本写进酒馆输入框；mode = send 时再点一次发送按钮。不移动焦点（焦点留在演出上，快捷键照常可用） */
export function submitToHostInput(text: string, mode: HostInputMode, doc: Document = document): HostInputResult {
    const input = doc.querySelector<HTMLTextAreaElement>(INPUT_SELECTOR);
    if (!input) return { ok: false, reason: '找不到酒馆输入框' };
    if (mode === 'send') {
        const button = doc.querySelector<HTMLElement>(SEND_SELECTOR);
        if (!button) return { ok: false, reason: '找不到酒馆发送按钮' };
        setNativeValue(input, text);
        button.click();
        return { ok: true };
    }
    setNativeValue(input, text);
    return { ok: true };
}

/** 酒馆是否在生成：ST / tt 生成期间 body 挂 data-generating="true"（1.15.0 script.js:6797、1.19.0 :7088、tt :8627） */
export function hostGenerating(doc: Document = document): boolean {
    return doc.body?.dataset.generating === 'true';
}
