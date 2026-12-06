// 阅读进度：每个聊天一份，记 last（上次读到哪）、far（最远读到哪，往回翻不倒退）、read（读完的楼）、partial（读了一半的楼 → 读到的最大页）。
// 移植自 qzGaLSystem（原作者授权）：reading-progress.js 的 encodeIdSet / decodeIdSet / normalizeReadingData / mergeReadingData / notePage。
// 存两处：
// - 本机 localStorage `stgal.reading:<chatId>`：翻页时节流写（同一楼里翻页合并写，读完一楼立刻写）。
// - 聊天元数据 chatMetadata.stgal_reading：跟着聊天走、换设备也在。saveMetadata 在 ST 会把整份聊天存一遍，
//   所以不每页写，只在关闭演出、演出中切换聊天、页面隐藏时写回，内容没变不写。
// 打开时把两份合并一次：位置取更新（last）/ 更远（far），已读取并集。
import type { ReadingPosition } from '@/reading/position';

export const READING_STORAGE_PREFIX = 'stgal.reading:';
export const READING_METADATA_KEY = 'stgal_reading';
/** 本机写入节流（ms） */
export const LOCAL_SAVE_DELAY = 800;

export interface ReadingData {
    v: 1;
    last: ReadingPosition | null;
    far: ReadingPosition | null;
    /** 读完的楼，区间串 "0-4,6,8-12" */
    read: string;
    /** 读了一半的楼 → 读到的最大页（从 0 起） */
    partial: Record<string, number>;
}

export function emptyReadingData(): ReadingData {
    return { v: 1, last: null, far: null, read: '', partial: {} };
}

export function encodeIdSet(ids: Iterable<number>): string {
    const sorted = [...new Set([...ids].map(Number).filter(Number.isInteger))].sort((a, b) => a - b);
    const parts: string[] = [];
    for (let i = 0; i < sorted.length; i++) {
        const start = sorted[i]!;
        let end = start;
        while (sorted[i + 1] === end + 1) { end++; i++; }
        parts.push(start === end ? String(start) : `${start}-${end}`);
    }
    return parts.join(',');
}

export function decodeIdSet(text: unknown): Set<number> {
    const set = new Set<number>();
    for (const part of String(text ?? '').split(',')) {
        // 空串的 Number('') 是 0：没有已读记录时不能把第 0 楼当成读过
        if (!part.trim()) continue;
        const [a, b] = part.split('-').map((n) => Number(n));
        if (!Number.isInteger(a) || a! < 0) continue;
        const end = Number.isInteger(b) && b! >= a! && b! - a! < 100000 ? b! : a!;
        for (let id = a!; id <= end; id++) set.add(id);
    }
    return set;
}

function cleanPosition(raw: unknown): ReadingPosition | null {
    if (!raw || typeof raw !== 'object') return null;
    const pos = raw as Record<string, unknown>;
    const floor = Number(pos.floor);
    if (!Number.isInteger(floor) || floor < 0) return null;
    return {
        floor,
        page: Math.max(0, Math.floor(Number(pos.page) || 0)),
        head: String(pos.head ?? '').slice(0, 24),
        hash: String(pos.hash ?? ''),
        at: Number(pos.at) || 0,
    };
}

export function normalizeReadingData(raw: unknown): ReadingData {
    const data = emptyReadingData();
    if (!raw || typeof raw !== 'object') return data;
    const src = raw as Record<string, unknown>;
    data.last = cleanPosition(src.last);
    data.far = cleanPosition(src.far);
    const read = decodeIdSet(src.read);
    data.read = encodeIdSet(read);
    for (const [id, page] of Object.entries((src.partial as Record<string, unknown>) ?? {})) {
        const n = Number(page);
        if (Number.isInteger(Number(id)) && Number(id) >= 0 && n >= 0 && !read.has(Number(id))) data.partial[id] = Math.floor(n);
    }
    return data;
}

const newer = (x: ReadingPosition | null, y: ReadingPosition | null) => (!x ? y : !y ? x : (y.at > x.at ? y : x));
const farther = (x: ReadingPosition | null, y: ReadingPosition | null) =>
    (!x ? y : !y ? x : (y.floor > x.floor || (y.floor === x.floor && y.page > x.page) ? y : x));

/** 两份合并（本机 + 聊天元数据）：last 取更新的，far 取更远的，已读取并集，读一半取较大页（已读完的楼去掉） */
export function mergeReadingData(a: unknown, b: unknown): ReadingData {
    const left = normalizeReadingData(a);
    const right = normalizeReadingData(b);
    const read = decodeIdSet(left.read);
    for (const id of decodeIdSet(right.read)) read.add(id);
    const partial: Record<string, number> = { ...left.partial };
    for (const [id, page] of Object.entries(right.partial)) partial[id] = Math.max(partial[id] ?? 0, page);
    for (const id of read) delete partial[id];
    return { v: 1, last: newer(left.last, right.last), far: farther(left.far, right.far), read: encodeIdSet(read), partial };
}

export interface NoteInput {
    floor: number;
    page: number;
    /** 本楼可见步总数 */
    total: number;
    head: string;
    /** 楼文本哈希；流式中为空 */
    hash: string;
    /** 楼还在流式生成：记位置，但不算已读、不记读一半 */
    streaming: boolean;
}

export type FloorReadState = 'read' | 'partial' | 'unread';

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

export interface ReadingProgressOptions {
    storage?: () => StorageLike | null | undefined;
    /** 聊天元数据读写：read 取当前聊天的 stgal_reading；mirror 只改内存（宿主自己保存聊天时顺带落盘）；
     *  write 写入并 saveMetadata（返回 false 表示没写） */
    metadata?: {
        chatId(): string;
        read(): unknown;
        mirror(data: ReadingData): void;
        write(data: ReadingData): boolean;
    };
    now?: () => number;
    delay?: number;
    setTimer?: (fn: () => void, ms: number) => unknown;
    clearTimer?: (handle: unknown) => void;
}

export interface ReadingStats {
    localWrites: number;
    metadataWrites: number;
}

/** 一份聊天的进度运行时。先 open(chatId) 再 note；关闭 / 切换 / 页面隐藏时 flush() */
export function createReadingProgress(options: ReadingProgressOptions = {}) {
    const now = options.now ?? (() => Date.now());
    const delay = options.delay ?? LOCAL_SAVE_DELAY;
    const setTimer = options.setTimer ?? ((fn, ms) => setTimeout(fn, ms));
    const clearTimer = options.clearTimer ?? ((h) => clearTimeout(h as ReturnType<typeof setTimeout>));
    const storage = () => { try { return options.storage?.() ?? null; } catch { return null; } };
    const stats: ReadingStats = { localWrites: 0, metadataWrites: 0 };

    let chatId = '';
    let data = emptyReadingData();
    let readSet = new Set<number>();
    /** 上次写进 / 读自元数据的内容，没变不写 */
    let pushedText = '';
    let timer: unknown = null;
    let version = 0;

    function snapshot(): ReadingData {
        data.read = encodeIdSet(readSet);
        return JSON.parse(JSON.stringify(data)) as ReadingData;
    }

    function saveLocal(): void {
        if (timer != null) { clearTimer(timer); timer = null; }
        const store = storage();
        if (!chatId) return;
        const out = snapshot();
        // 元数据里也放一份（只改内存、不触发保存）：演出中切换聊天时旧聊天已经没法再写，宿主在切走前的保存会顺带存上
        try {
            if (options.metadata?.chatId() === chatId) options.metadata.mirror(out);
        } catch {
            // 元数据不可用时只用本机进度
        }
        if (!store) return;
        try {
            store.setItem(READING_STORAGE_PREFIX + chatId, JSON.stringify(out));
            stats.localWrites++;
        } catch {
            // 存储满 / 隐私模式：进度只留在内存，关闭时仍会写进聊天元数据
        }
    }

    function isPageRead(floor: number, page: number): boolean {
        if (readSet.has(floor)) return true;
        const max = data.partial[String(floor)];
        return max != null && page <= max;
    }

    function flush(): void {
        if (!chatId) return;
        saveLocal();
        pushMetadata();
    }

    function saveSoon(): void {
        if (timer != null) return;
        timer = setTimer(() => { timer = null; saveLocal(); }, delay);
    }

    /** 写回聊天元数据（只在当前聊天仍是这份进度的聊天时写；内容没变不写） */
    function pushMetadata(): boolean {
        const meta = options.metadata;
        if (!chatId || !meta || meta.chatId() !== chatId) return false;
        const out = snapshot();
        const text = JSON.stringify(out);
        if (text === pushedText) return false;
        if (!meta.write(out)) return false;
        pushedText = text;
        stats.metadataWrites++;
        return true;
    }

    return {
        stats,
        /** 进度变化时自增（日志已读标记用） */
        get version() { return version; },
        get chatId() { return chatId; },
        /** 打开某个聊天的进度：本机与元数据合并一次。同一聊天重复调用不重读 */
        open(id: string): ReadingData {
            const next = String(id ?? '');
            if (next === chatId && next) return snapshot();
            flush();
            chatId = next;
            data = emptyReadingData();
            pushedText = '';
            if (chatId) {
                let local: unknown = null;
                try {
                    const raw = storage()?.getItem(READING_STORAGE_PREFIX + chatId);
                    if (raw) local = JSON.parse(raw);
                } catch { local = null; }
                let remote: unknown = null;
                try {
                    if (options.metadata?.chatId() === chatId) remote = options.metadata.read() ?? null;
                } catch { remote = null; }
                data = mergeReadingData(local, remote);
                if (remote) pushedText = JSON.stringify(normalizeReadingData(remote));
            }
            readSet = decodeIdSet(data.read);
            version++;
            return snapshot();
        },
        /** 读到某页：更新 last / far / 已读 / 读一半 */
        note(input: NoteInput): ReadingPosition | null {
            if (!chatId || !Number.isInteger(input.floor) || input.floor < 0) return null;
            const total = Math.max(1, input.total);
            const page = Math.max(0, Math.min(total - 1, input.page));
            const pos: ReadingPosition = { floor: input.floor, page, head: input.head, hash: input.streaming ? '' : input.hash, at: now() };
            const prev = data.last;
            const sameAsLast = prev && prev.floor === pos.floor && prev.page === pos.page && prev.head === pos.head && prev.hash === pos.hash;
            // 同一页重复记（重建脚本后游标没动）：什么都不变
            if (sameAsLast && (input.streaming || isPageRead(pos.floor, page))) return prev;
            data.last = pos;
            const far = data.far;
            if (!far || pos.floor > far.floor || (pos.floor === far.floor && page > far.page)) data.far = pos;
            let finished = false;
            if (!input.streaming) {
                const key = String(pos.floor);
                if (page >= total - 1) {
                    finished = !readSet.has(pos.floor);
                    readSet.add(pos.floor);
                    delete data.partial[key];
                } else if (!readSet.has(pos.floor)) {
                    data.partial[key] = Math.max(data.partial[key] ?? 0, page);
                }
            }
            version++;
            // 一楼刚读完立刻落盘（每楼一次）；同楼翻页合并写
            if (finished) saveLocal();
            else saveSoon();
            return pos;
        },
        floorState(floor: number): FloorReadState {
            if (readSet.has(floor)) return 'read';
            return data.partial[String(floor)] != null ? 'partial' : 'unread';
        },
        isPageRead,
        last: () => data.last,
        far: () => data.far,
        data: () => snapshot(),
        /** 本机立即落盘 + 写回聊天元数据（关闭演出、切换聊天、页面隐藏时调） */
        flush,
        /** 只落本机（聊天已经切走、元数据不再属于这份进度时用） */
        flushLocal(): void {
            saveLocal();
        },
    };
}

export type ReadingProgress = ReturnType<typeof createReadingProgress>;
