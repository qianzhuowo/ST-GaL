// 唯一的宿主访问入口。全程序只有 host/ 目录接触 SillyTavern / TauriTavern 的全局对象。
// ST 与 tt 均提供 globalThis.SillyTavern.getContext()（ST script.js:287 / tt script.js:409）。
// tt 额外有 window.__TAURITAVERN__（tt bootstrap.js:123），用于能力分支（如聊天窗口化历史）。

export interface HostContext {
    eventSource: { on(event: string, handler: (...args: unknown[]) => void): void; removeListener?(event: string, handler: (...args: unknown[]) => void): void };
    eventTypes: Record<string, string>;
    extensionSettings: Record<string, unknown>;
    saveSettingsDebounced(): void;
    chat: unknown[];
    chatMetadata: Record<string, unknown>;
    saveMetadata(): Promise<void>;
    getRequestHeaders(): Record<string, string>;
    [key: string]: unknown;
}

export type HostKind = 'sillytavern' | 'tauritavern';

export interface Host {
    ok: true;
    kind: HostKind;
    /** 每次使用都重新获取，避免持有过期引用 */
    ctx(): HostContext;
    /** tt 专用 API（仅 kind === 'tauritavern' 时存在） */
    tt?: Record<string, any>;
}

export interface HostUnavailable {
    ok: false;
}

export function getHost(): Host | HostUnavailable {
    const st = (globalThis as any).SillyTavern;
    if (typeof st?.getContext !== 'function') return { ok: false };

    const tt = (globalThis as any).__TAURITAVERN__;
    if (tt && typeof tt === 'object') {
        return { ok: true, kind: 'tauritavern', ctx: () => st.getContext(), tt };
    }
    return { ok: true, kind: 'sillytavern', ctx: () => st.getContext() };
}
