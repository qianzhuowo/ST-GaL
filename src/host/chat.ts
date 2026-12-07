// 读取楼层：双端统一入口。
// - ST：getContext().chat 即完整有序数组。
// - tt：同样遵循完整历史契约（docs/API/Chat.md §1），chat 槽位可能为 null 时
//   改用 __TAURITAVERN__.api.chat 的 history.* 有界分页读取。
import type { Host } from '@/host/context';

export interface Floor {
    index: number;
    name: string;
    isUser: boolean;
    isSystem: boolean;
    text: string;
    /** 当前显示的 swipe（生成图等按 楼层:swipe 锚定，翻页后不串图） */
    swipeId: number;
    /** tt 分页读取时没取到的占位楼层（正文为空，不代表楼层真的是空的） */
    missing: boolean;
    /** 楼层的 send_date 原值（ST 新楼是 ISO 串，老聊天可能是本地化串 / 时间戳；目录按日期分组用） */
    sendDate: string;
}

interface RawMessage {
    name?: string;
    is_user?: boolean;
    is_system?: boolean;
    mes?: string;
    swipe_id?: number;
    send_date?: string | number;
}

function toFloor(raw: RawMessage | null | undefined, index: number): Floor {
    const swipe = Number(raw?.swipe_id);
    return {
        index,
        name: String(raw?.name ?? ''),
        isUser: Boolean(raw?.is_user),
        isSystem: Boolean(raw?.is_system),
        text: String(raw?.mes ?? ''),
        swipeId: Number.isInteger(swipe) && swipe >= 0 ? swipe : 0,
        missing: !raw,
        sendDate: raw?.send_date == null ? '' : String(raw.send_date),
    };
}

/** 读取全部楼层（含 null 槽位回退到 tt 分页 API） */
export async function readFloors(host: Host): Promise<Floor[]> {
    const chat = host.ctx().chat as (RawMessage | null)[];
    const hasGap = host.kind === 'tauritavern' && chat.some((m) => m == null);
    if (!hasGap) return chat.map((m, i) => toFloor(m, i));
    return readFloorsViaTt(host, chat.length);
}

/** 当前聊天 id（没打开聊天时为空串） */
export function currentChatId(host: Host): string {
    const ctx = host.ctx() as Record<string, any>;
    return String(ctx.getCurrentChatId?.() ?? '');
}

/** 正在流式生成的楼号；没有在生成时为 -1（ST 与 tt 的 getContext().streamingProcessor 同形） */
export function streamingFloor(host: Host): number {
    const sp = (host.ctx() as Record<string, any>).streamingProcessor;
    if (!sp || sp.isFinished) return -1;
    const id = Number(sp.messageId);
    return Number.isInteger(id) && id >= 0 ? id : -1;
}

/** 读取最后一个非系统楼层 */
export async function readLastFloor(host: Host): Promise<Floor | null> {
    const floors = await readFloors(host);
    for (let i = floors.length - 1; i >= 0; i--) {
        const floor = floors[i];
        if (floor && !floor.isSystem) return floor;
    }
    return null;
}

async function readFloorsViaTt(host: Host, expected: number): Promise<Floor[]> {
    const api = host.tt?.api?.chat;
    if (!api) {
        // 没有增强 API 时按现有数组尽力而为
        const chat = host.ctx().chat as (RawMessage | null)[];
        return chat.map((m, i) => toFloor(m, i));
    }
    const handle = api.current.handle();
    const result: Floor[] = new Array(expected);
    let page = await handle.history.tail({ limit: 200 });
    for (;;) {
        (page.messages as RawMessage[]).forEach((message, i) => {
            const abs = page.startIndex + i;
            result[abs] = toFloor(message, abs);
        });
        if (!page.hasMoreBefore) break;
        page = await handle.history.before(page, { limit: 200 });
    }
    for (let i = 0; i < result.length; i++) {
        if (!result[i]) result[i] = toFloor(null, i);
    }
    return result;
}
