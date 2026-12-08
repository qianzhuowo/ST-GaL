// 重来：从某一楼（或某个存档）用酒馆原生「分支」开一个新聊天并切过去，原聊天原样保留，不删任何消息、不动原聊天的进度与存档。
// 移植自旧版 qzGaLSystem rewind.js（原作者授权）：
// - 建分支走斜杠命令 `/branch-create <楼号>`（ST bookmarks.js branchChat / tt 同名命令，建好后自动打开分支）；
// - 酒馆把原聊天的元数据整份复制进分支（含全部阅读进度与存档），所以切换前把「截到目标楼的进度 + 目标位置」写进本机待办，
//   新聊天里阅读器换进度时取走待办，整体替换（不合并）分支的进度并定位；
// - 失败一律不改动：先检查，再写待办，再建分支；没建成就清掉待办。
// 存档时那一楼选的版本（swipe）和现在不同：斜杠命令只能按当前版本建分支，问用户要不要改用当前版本（只定位到那一楼第一页）。
import type { Host } from '@/host/context';
import { currentChatId } from '@/host/chat';
import type { ReadingPosition } from '@/reading/position';
import { truncateReadingData, type ReadingData } from '@/reading/progress';

export const REWIND_PENDING_KEY = 'stgal.rewind';
export const REWIND_PENDING_TTL = 10 * 60 * 1000;
export const REWIND_NOTICE = '已从此处开始新分支，原剧情保留在原聊天';
export const REWIND_CONFIRM = '从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。';
export const REWIND_SWIPE_CONFIRM = '存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。';

export const REWIND_FAIL_TEXT = {
    'no-chat': '当前没有打开聊天，没有做任何修改',
    'branch-unsupported': '当前酒馆不支持分支，没有做任何修改',
    'floor-missing': '这一楼已不存在，没有做任何修改',
    'swipe-changed': '存档之后这一楼换过版本，没有做任何修改',
    'branch-failed': '分支没有建成，没有做任何修改',
} as const;
export type RewindFailReason = keyof typeof REWIND_FAIL_TEXT;

export interface RewindTarget extends Omit<ReadingPosition, 'at'> {
    /** 存档时那一楼的 swipe；从楼层重来时为 null */
    swipe: number | null;
}

export type RewindResult =
    | { ok: true; branch: string }
    | { ok: false; reason: RewindFailReason; text: string };

interface Pending {
    from: string;
    branch?: string;
    seed: ReadingData;
    pos: ReadingPosition;
    at: number;
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const sameChat = (a: string, b: string) => a.replace(/\.jsonl$/i, '') === b.replace(/\.jsonl$/i, '');
const fail = (reason: RewindFailReason): RewindResult => ({ ok: false, reason, text: REWIND_FAIL_TEXT[reason] });

function readPending(storage: StorageLike): Pending | null {
    try {
        const raw = JSON.parse(storage.getItem(REWIND_PENDING_KEY) ?? 'null');
        return raw && typeof raw === 'object' ? raw as Pending : null;
    } catch {
        return null;
    }
}

function clearPending(storage: StorageLike | null): void {
    try { storage?.removeItem(REWIND_PENDING_KEY); } catch { /* 没有存储时无待办可清 */ }
}

export interface RewindOptions {
    host: Host;
    /** 原聊天当前的完整进度（截断用；只读） */
    data: () => ReadingData;
    storage?: () => StorageLike | null;
    now?: () => number;
}

/**
 * 建分支并切过去。useCurrentSwipe：存档时的版本与现在不同时，用户已同意改用当前版本。
 * 返回失败时什么都没改；reason 为 swipe-changed 时可以再问一次用户后带 useCurrentSwipe 重试。
 */
export async function rewindFrom(target: RewindTarget, options: RewindOptions & { useCurrentSwipe?: boolean }): Promise<RewindResult> {
    const now = options.now ?? Date.now;
    const storage = (() => { try { return (options.storage ?? (() => globalThis.localStorage))() ?? null; } catch { return null; } })();
    const ctx = options.host.ctx() as Record<string, any>;
    const chatId = currentChatId(options.host);
    if (!chatId || !storage) return fail('no-chat');
    const run = typeof ctx.executeSlashCommandsWithOptions === 'function' ? ctx.executeSlashCommandsWithOptions : null;
    if (!run) return fail('branch-unsupported');
    const message = Array.isArray(ctx.chat) ? ctx.chat[target.floor] : null;
    // tt 的 chat 窗口外是 null 槽位：楼号在范围内就算存在（酒馆建分支时自己会再校验）
    const exists = Number.isInteger(target.floor) && target.floor >= 0 && target.floor < (ctx.chat?.length ?? 0);
    if (!exists) return fail('floor-missing');
    const swipeNow = message && Number.isInteger(Number(message.swipe_id)) ? Number(message.swipe_id) : null;
    const swipeDiffers = target.swipe != null && swipeNow != null && target.swipe !== swipeNow;
    if (swipeDiffers && !options.useCurrentSwipe) return fail('swipe-changed');

    // 改用当前版本时，存档页的文字对不上：只定位到这一楼第一页
    const pos: ReadingPosition = swipeDiffers
        ? { floor: target.floor, page: 0, head: '', hash: '', at: now() }
        : { floor: target.floor, page: Math.max(0, target.page), head: target.head, hash: target.hash, at: now() };
    try {
        const pending: Pending = { from: chatId, seed: truncateReadingData(options.data(), target.floor, pos), pos, at: now() };
        storage.setItem(REWIND_PENDING_KEY, JSON.stringify(pending));
    } catch {
        clearPending(storage);
        return fail('no-chat');
    }
    let branch = '';
    try {
        const result = await run.call(ctx, `/branch-create ${target.floor}`, { showOutput: false });
        branch = result && !result.isError && !result.isAborted ? String(result.pipe ?? '').trim() : '';
    } catch {
        branch = '';
    }
    if (!branch) {
        clearPending(storage);
        return fail('branch-failed');
    }
    // 记下分支名：只在名字对得上的聊天里取走待办（待办若已被新聊天取走就不再写回）
    const saved = readPending(storage);
    if (saved && saved.from === chatId && saved.at === pos.at) {
        try { storage.setItem(REWIND_PENDING_KEY, JSON.stringify({ ...saved, branch })); } catch { /* 记不上就只比较聊天是否已换 */ }
    }
    return { ok: true, branch };
}

/** 换到某个聊天的进度时调用：有待办、聊天已换且对得上分支名，就取走待办，返回截断后的进度与目标位置 */
export function takeRewindPending(chatId: string, options: { storage?: () => StorageLike | null; now?: () => number } = {}): { seed: ReadingData; pos: ReadingPosition } | null {
    const storage = (() => { try { return (options.storage ?? (() => globalThis.localStorage))() ?? null; } catch { return null; } })();
    if (!storage || !chatId) return null;
    const pending = readPending(storage);
    if (!pending) return null;
    const now = (options.now ?? Date.now)();
    if (now - (Number(pending.at) || 0) > REWIND_PENDING_TTL) { clearPending(storage); return null; }
    if (sameChat(chatId, String(pending.from ?? ''))) return null;
    // 已知分支名就只认那个聊天；切换途中又进了别的聊天，不误取，等超时作废
    if (pending.branch && !sameChat(chatId, pending.branch)) return null;
    clearPending(storage);
    return { seed: pending.seed, pos: pending.pos };
}
