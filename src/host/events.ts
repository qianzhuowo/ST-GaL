// 订阅宿主聊天事件：楼层新增/编辑/删除/切换/流式输出时触发回调（节流）。
// 事件名按存在性取用，兼容 ST 与 tt 的 event_types 差异。
import type { Host } from '@/host/context';

const EVENT_KEYS = [
    'MESSAGE_RECEIVED',
    'MESSAGE_SENT',
    'MESSAGE_EDITED',
    'MESSAGE_UPDATED',
    'MESSAGE_DELETED',
    'MESSAGE_SWIPED',
    'CHAT_CHANGED',
    'GENERATION_ENDED',
    'STREAM_TOKEN_RECEIVED',
] as const;

export function subscribeChatUpdates(host: Host, callback: () => void, throttleMs = 250): () => void {
    const ctx = host.ctx();
    const { eventSource, eventTypes } = ctx;

    let timer: ReturnType<typeof setTimeout> | null = null;
    let trailing = false;
    const fire = () => {
        if (timer) {
            trailing = true;
            return;
        }
        callback();
        timer = setTimeout(() => {
            timer = null;
            if (trailing) {
                trailing = false;
                fire();
            }
        }, throttleMs);
    };

    const handlers: Array<[string, () => void]> = [];
    for (const key of EVENT_KEYS) {
        const name = eventTypes[key];
        if (!name) continue;
        const handler = () => fire();
        eventSource.on(name, handler);
        handlers.push([name, handler]);
    }

    return () => {
        if (timer) clearTimeout(timer);
        for (const [name, handler] of handlers) {
            eventSource.removeListener?.(name, handler);
        }
    };
}
