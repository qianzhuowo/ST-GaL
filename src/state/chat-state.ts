// 按聊天的演出状态：chat_metadata.extensions.stgal（随聊天文件走，换设备/导出聊天都在）。
// 参照小白X story-summary：写入后读回确认、条目带 楼层:swipe 锚点、设上限防止头部膨胀。
// tt 的 saveMetadata 只写 JSONL 头部——正好就是 chat_metadata 所在位置。
import type { Host } from '@/host/context';

export const CG_LIMIT = 400;
/** 同一插图位保留的历史版本数（不含当前显示的那张） */
export const CG_HISTORY_LIMIT = 5;

/** 一张 CG 的记录 */
export interface CgVersion {
    /** 生成图库（IndexedDB generated）里的记录 id */
    imageId: string;
    prompt: string;
    seed: number;
    width: number;
    height: number;
    createdAt: number;
}

/** 插图位：当前显示的版本 + 之前的版本（新的在前） */
export interface CgEntry extends CgVersion {
    history: CgVersion[];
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

function normalizeVersion(raw: any): CgVersion | null {
    if (typeof raw?.imageId !== 'string' || !raw.imageId) return null;
    return {
        imageId: raw.imageId,
        prompt: String(raw.prompt ?? ''),
        seed: Number(raw.seed) || 0,
        width: Number(raw.width) || 0,
        height: Number(raw.height) || 0,
        createdAt: Number(raw.createdAt) || 0,
    };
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
            const current = normalizeVersion(entry);
            if (!current) continue;
            const history = (Array.isArray(entry.history) ? entry.history : [])
                .map(normalizeVersion)
                .filter((v: CgVersion | null): v is CgVersion => v !== null && v.imageId !== current.imageId)
                .slice(0, CG_HISTORY_LIMIT);
            bucket[slot] = { ...current, history };
        }
        if (Object.keys(bucket).length) state.cg[key] = bucket;
    }
    return state;
}

const versionOf = ({ history: _history, ...version }: CgEntry): CgVersion => version;

/**
 * 纯函数：写入新版本。原来显示的那张进历史，历史超过 CG_HISTORY_LIMIT 的最旧版本被丢弃；
 * 插图位总数超过 limit 时按 createdAt 裁掉最旧的插图位（连同其历史）。返回不再被引用的 imageId。
 */
export function putCg(state: ChatState, key: string, slot: string, version: CgVersion, limit = CG_LIMIT): string[] {
    const prev = state.cg[key]?.[slot];
    const dropped: string[] = [];
    let history: CgVersion[] = [];
    if (prev) {
        history = prev.imageId === version.imageId ? prev.history : [versionOf(prev), ...prev.history];
        history = history.filter((v) => v.imageId !== version.imageId);
        for (const old of history.splice(CG_HISTORY_LIMIT)) dropped.push(old.imageId);
    }
    state.cg[key] = { ...(state.cg[key] ?? {}), [slot]: { ...version, history } };
    const all: Array<{ key: string; slot: string; at: number; entry: CgEntry }> = [];
    for (const [k, slots] of Object.entries(state.cg)) {
        for (const [s, e] of Object.entries(slots)) all.push({ key: k, slot: s, at: e.createdAt, entry: e });
    }
    if (all.length > limit) {
        all.sort((a, b) => a.at - b.at);
        for (const item of all.slice(0, all.length - limit)) {
            removeCg(state, item.key, item.slot).forEach((id) => dropped.push(id));
        }
    }
    return dropped;
}

/** 纯函数：把历史里的某一版设为当前显示，原来的当前版进历史最前面。找不到时返回 false */
export function useCgVersion(state: ChatState, key: string, slot: string, imageId: string): boolean {
    const entry = state.cg[key]?.[slot];
    const picked = entry?.history.find((v) => v.imageId === imageId);
    if (!entry || !picked) return false;
    const history = [versionOf(entry), ...entry.history.filter((v) => v.imageId !== imageId)];
    state.cg[key]![slot] = { ...picked, history };
    return true;
}

/** 纯函数：删除整个插图位（当前版 + 历史），返回它们的 imageId */
export function removeCg(state: ChatState, key: string, slot: string): string[] {
    const entry = state.cg[key]?.[slot];
    if (!entry) return [];
    delete state.cg[key]![slot];
    if (!Object.keys(state.cg[key]!).length) delete state.cg[key];
    return [entry.imageId, ...entry.history.map((v) => v.imageId)];
}

/** 本聊天状态里引用到的全部 imageId（当前版与历史） */
export function referencedImageIds(state: ChatState): Set<string> {
    const ids = new Set<string>();
    for (const slots of Object.values(state.cg)) {
        for (const e of Object.values(slots)) {
            ids.add(e.imageId);
            e.history.forEach((v) => ids.add(v.imageId));
        }
    }
    return ids;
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
