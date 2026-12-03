// 按聊天的演出状态：chat_metadata.extensions.stgal（随聊天文件走，换设备/导出聊天都在）。
// 参照小白X story-summary：写入后读回确认、条目带 楼层:swipe 锚点、设上限防止头部膨胀。
// tt 的 saveMetadata 只写 JSONL 头部——正好就是 chat_metadata 所在位置。
import type { Host } from '@/host/context';

export const CG_LIMIT = 400;

export interface CgEntry {
    /** 生成图库（IndexedDB generated）里的记录 id */
    imageId: string;
    prompt: string;
    seed: number;
    width: number;
    height: number;
    createdAt: number;
}

export interface ChatState {
    version: 1;
    /** key = `${floor}:${swipeId}` → 插图位 → 条目 */
    cg: Record<string, Record<string, CgEntry>>;
    /** 可选模块各自的按聊天数据（模块自己规范化，这里只原样保留） */
    modules: Record<string, unknown>;
}

export const anchorKey = (floor: number, swipeId: number) => `${floor}:${swipeId}`;

function blank(): ChatState {
    return { version: 1, cg: {}, modules: {} };
}

/** 纯函数：把任意数据规范化为 ChatState */
export function normalizeChatState(raw: unknown): ChatState {
    const state = blank();
    const src = raw && typeof raw === 'object' ? (raw as Record<string, any>) : {};
    if (src.modules && typeof src.modules === 'object' && !Array.isArray(src.modules)) state.modules = JSON.parse(JSON.stringify(src.modules));
    const cg = src.cg && typeof src.cg === 'object' ? src.cg : {};
    for (const [key, slots] of Object.entries(cg)) {
        if (!/^\d+:\d+$/.test(key) || !slots || typeof slots !== 'object') continue;
        const bucket: Record<string, CgEntry> = {};
        for (const [slot, entry] of Object.entries(slots as Record<string, any>)) {
            if (typeof entry?.imageId !== 'string' || !entry.imageId) continue;
            bucket[slot] = {
                imageId: entry.imageId,
                prompt: String(entry.prompt ?? ''),
                seed: Number(entry.seed) || 0,
                width: Number(entry.width) || 0,
                height: Number(entry.height) || 0,
                createdAt: Number(entry.createdAt) || 0,
            };
        }
        if (Object.keys(bucket).length) state.cg[key] = bucket;
    }
    return state;
}

/** 纯函数：写入一条并按 createdAt 裁掉最旧的超额条目，返回被裁掉的 imageId */
export function putCg(state: ChatState, key: string, slot: string, entry: CgEntry, limit = CG_LIMIT): string[] {
    const replaced = state.cg[key]?.[slot]?.imageId;
    state.cg[key] = { ...(state.cg[key] ?? {}), [slot]: entry };
    const all: Array<{ key: string; slot: string; at: number; id: string }> = [];
    for (const [k, slots] of Object.entries(state.cg)) {
        for (const [s, e] of Object.entries(slots)) all.push({ key: k, slot: s, at: e.createdAt, id: e.imageId });
    }
    const dropped: string[] = replaced && replaced !== entry.imageId ? [replaced] : [];
    if (all.length > limit) {
        all.sort((a, b) => a.at - b.at);
        for (const item of all.slice(0, all.length - limit)) {
            delete state.cg[item.key]![item.slot];
            if (!Object.keys(state.cg[item.key]!).length) delete state.cg[item.key];
            dropped.push(item.id);
        }
    }
    return dropped;
}

function extensionsOf(host: Host): Record<string, unknown> {
    const meta = host.ctx().chatMetadata as Record<string, any>;
    if (!meta.extensions || typeof meta.extensions !== 'object') meta.extensions = {};
    return meta.extensions;
}

export function readChatState(host: Host): ChatState {
    return normalizeChatState(extensionsOf(host).stgal);
}

/** 写入并持久化；保存后从内存读回确认（防止切聊天竞态把状态写进别的聊天） */
export async function writeChatState(host: Host, chatId: string, mutate: (state: ChatState) => void): Promise<ChatState> {
    const ctx = host.ctx() as Record<string, any>;
    if (String(ctx.getCurrentChatId?.() ?? '') !== chatId) throw new Error('聊天已切换，放弃写入');
    const state = readChatState(host);
    mutate(state);
    extensionsOf(host).stgal = state;
    await ctx.saveMetadata();
    const back = readChatState(host);
    if (JSON.stringify(back) !== JSON.stringify(state)) throw new Error('聊天状态保存后读回不一致');
    return back;
}
