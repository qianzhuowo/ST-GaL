// 阅读进度：每个聊天一份，记 last（上次读到哪）、far（最远读到哪，往回翻不倒退）、read（读完的楼）、partial（读了一半的楼 → 读到的最大页）。
// 移植自 qzGaLSystem（原作者授权）：reading-progress.js 的 encodeIdSet / decodeIdSet / normalizeReadingData / mergeReadingData / notePage。
// 存两处：
// - 本机 localStorage `stgal.reading:<chatId>`：翻页时节流写（同一楼里翻页合并写，读完一楼立刻写）。
// - 聊天元数据 chatMetadata.stgal_reading：跟着聊天走、换设备也在。saveMetadata 在 ST 会把整份聊天存一遍，
//   所以不每页写，只在关闭演出、演出中切换聊天、页面隐藏时写回，内容没变不写。
// 打开时把两份合并一次：位置取更新（last）/ 更远（far），已读取并集。
// 存档（L3）也在这份数据里：quick 快速存档、slots 手动档位（上限 10）。存档 / 覆盖 / 改名 / 删除是用户的显式操作，
// 做完立刻写本机并写回一次元数据（翻页仍不写元数据）。
import type { ReadingPosition } from '@/reading/position';

export const READING_STORAGE_PREFIX = 'stgal.reading:';
export const READING_METADATA_KEY = 'stgal_reading';
/** 本机写入节流（ms） */
export const LOCAL_SAVE_DELAY = 800;
/** 手动档位上限（同旧版 READING_SLOT_LIMIT） */
export const SAVE_SLOT_LIMIT = 10;
export const QUICK_SLOT_KEY = 'quick';

/**
 * 存档位：阅读位置 + 列表与详情要显示的东西。
 * thumb 是稳定的图片引用，不是截图、也不存 data URL / blob URL（blob URL 刷新就失效）：
 * `cg:<imageId>`（生成的 CG）、`pack:<图包角色名>:<imageId>`（图包背景）、或 http(s) / 站内路径。显示时再换成 URL。
 */
export interface SaveSlot extends ReadingPosition {
    key: string;
    /** 用户起的名字；空 = 显示默认的「第 N 楼 · 第 M 页」 */
    name: string;
    thumb: string;
    /** 存档时的地点 */
    place: string;
    /** 存档时那一楼选中的 swipe；不知道时 null */
    swipe: number | null;
}

/** 存档时从当前位置取的信息 */
export type SaveInput = Omit<SaveSlot, 'key' | 'name' | 'at'>;

export interface ReadingData {
    v: 1;
    last: ReadingPosition | null;
    far: ReadingPosition | null;
    /** 读完的楼，区间串 "0-4,6,8-12" */
    read: string;
    /** 读了一半的楼 → 读到的最大页（从 0 起） */
    partial: Record<string, number>;
    /** 快速存档 */
    quick: SaveSlot | null;
    /** 手动档位，最近的在前，最多 SAVE_SLOT_LIMIT 个 */
    slots: SaveSlot[];
}

export function emptyReadingData(): ReadingData {
    return { v: 1, last: null, far: null, read: '', partial: {}, quick: null, slots: [] };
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

const THUMB_PATTERN = /^(https?:|\/|user\/|cg:|pack:)/;

function cleanSlot(raw: unknown): SaveSlot | null {
    const pos = cleanPosition(raw);
    if (!pos) return null;
    const src = raw as Record<string, unknown>;
    const thumb = typeof src.thumb === 'string' && THUMB_PATTERN.test(src.thumb) && src.thumb.length < 600 ? src.thumb : '';
    const swipe = src.swipe == null || src.swipe === '' ? null : Number(src.swipe);
    return {
        ...pos,
        key: String(src.key ?? '').slice(0, 40) || `s${pos.at || 0}`,
        name: String(src.name ?? '').slice(0, 40),
        thumb,
        place: String(src.place ?? '').slice(0, 40),
        swipe: swipe != null && Number.isInteger(swipe) && swipe >= 0 ? swipe : null,
    };
}

const byNewest = (a: SaveSlot, b: SaveSlot) => b.at - a.at;

function cleanSlots(raw: unknown): SaveSlot[] {
    const out: SaveSlot[] = [];
    for (const item of Array.isArray(raw) ? raw : []) {
        const slot = cleanSlot(item);
        if (slot && slot.key !== QUICK_SLOT_KEY && !out.some((s) => s.key === slot.key)) out.push(slot);
    }
    return out.sort(byNewest).slice(0, SAVE_SLOT_LIMIT);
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
    const quick = cleanSlot(src.quick);
    data.quick = quick ? { ...quick, key: QUICK_SLOT_KEY } : null;
    data.slots = cleanSlots(src.slots);
    return data;
}

const newer = (x: ReadingPosition | null, y: ReadingPosition | null) => (!x ? y : !y ? x : (y.at > x.at ? y : x));
const farther = (x: ReadingPosition | null, y: ReadingPosition | null) =>
    (!x ? y : !y ? x : (y.floor > x.floor || (y.floor === x.floor && y.page > x.page) ? y : x));

const newerSlot = <T extends { at: number }>(x: T | null | undefined, y: T | null | undefined): T | null => (!x ? y ?? null : !y ? x : (y.at > x.at ? y : x));

/** 两份合并（本机 + 聊天元数据）：last 取更新的，far 取更远的，已读取并集，读一半取较大页（已读完的楼去掉）；
 *  存档按 key 取并集、同 key 取更新的，快速存档取更新的 */
export function mergeReadingData(a: unknown, b: unknown): ReadingData {
    const left = normalizeReadingData(a);
    const right = normalizeReadingData(b);
    const read = decodeIdSet(left.read);
    for (const id of decodeIdSet(right.read)) read.add(id);
    const partial: Record<string, number> = { ...left.partial };
    for (const [id, page] of Object.entries(right.partial)) partial[id] = Math.max(partial[id] ?? 0, page);
    for (const id of read) delete partial[id];
    const slots = new Map<string, SaveSlot>();
    for (const slot of [...left.slots, ...right.slots]) slots.set(slot.key, newerSlot(slots.get(slot.key), slot)!);
    return {
        v: 1,
        last: newer(left.last, right.last),
        far: farther(left.far, right.far),
        read: encodeIdSet(read),
        partial,
        quick: newerSlot(left.quick, right.quick),
        slots: [...slots.values()].sort(byNewest).slice(0, SAVE_SLOT_LIMIT),
    };
}

/** 重来用：把进度截到目标楼为止，作为新分支聊天的起始进度（同旧版 reading-progress.js truncateReadingData）。
 *  last = 目标位置；far 在目标楼以内就保留、否则 = 目标位置；已读、读一半、存档、快速档只留 ≤ 目标楼的。只读入参 */
export function truncateReadingData(raw: unknown, upTo: number, target: ReadingPosition): ReadingData {
    const data = normalizeReadingData(raw);
    const within = <T extends { floor: number }>(item: T | null): item is T => Boolean(item && item.floor <= upTo);
    const read = [...decodeIdSet(data.read)].filter((id) => id <= upTo);
    return {
        v: 1,
        last: { ...target },
        far: within(data.far) ? data.far : { ...target },
        read: encodeIdSet(read),
        partial: Object.fromEntries(Object.entries(data.partial).filter(([id]) => Number(id) <= upTo)),
        quick: within(data.quick) ? data.quick : null,
        slots: data.slots.filter(within),
    };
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

export type SaveSlotResult = { ok: true; slot: SaveSlot } | { ok: false; reason: 'full' | 'missing' | 'closed' };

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

    /** 存档类操作做完：本机立即写 + 写回一次元数据 */
    function commit(): void {
        version++;
        saveLocal();
        pushMetadata();
    }

    function newKey(): string {
        let key = `s${now()}`;
        for (let n = 1; data.slots.some((s) => s.key === key); n++) key = `s${now()}-${n}`;
        return key;
    }

    function makeSlot(input: SaveInput, key: string, name: string): SaveSlot {
        return cleanSlot({ ...input, key, name, at: now() })!;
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
        quick: () => data.quick,
        slots: () => data.slots.slice(),
        /** 快速存档：覆盖上一个快速档 */
        quickSave(input: SaveInput): SaveSlotResult {
            if (!chatId) return { ok: false, reason: 'closed' };
            const slot = makeSlot(input, QUICK_SLOT_KEY, data.quick?.name ?? '');
            data.quick = slot;
            commit();
            return { ok: true, slot };
        },
        /** 存到新档位（满了拒绝）；带 key 时用当前位置覆盖那个档位（保留名字） */
        saveSlot(input: SaveInput, key?: string): SaveSlotResult {
            if (!chatId) return { ok: false, reason: 'closed' };
            if (key === QUICK_SLOT_KEY) return this.quickSave(input);
            if (key) {
                const old = data.slots.find((s) => s.key === key);
                if (!old) return { ok: false, reason: 'missing' };
                const slot = makeSlot(input, key, old.name);
                data.slots = [slot, ...data.slots.filter((s) => s.key !== key)];
                commit();
                return { ok: true, slot };
            }
            if (data.slots.length >= SAVE_SLOT_LIMIT) return { ok: false, reason: 'full' };
            const slot = makeSlot(input, newKey(), '');
            data.slots = [slot, ...data.slots];
            commit();
            return { ok: true, slot };
        },
        renameSlot(key: string, name: string): boolean {
            const slot = key === QUICK_SLOT_KEY ? data.quick : data.slots.find((s) => s.key === key);
            if (!slot) return false;
            const next = String(name ?? '').trim().slice(0, 40);
            if (next === slot.name) return true;
            slot.name = next;
            commit();
            return true;
        },
        removeSlot(key: string): boolean {
            if (key === QUICK_SLOT_KEY) {
                if (!data.quick) return false;
                data.quick = null;
            } else {
                const before = data.slots.length;
                data.slots = data.slots.filter((s) => s.key !== key);
                if (data.slots.length === before) return false;
            }
            commit();
            return true;
        },
        /** 整体替换这份聊天的进度（重来：新分支里换成截断后的进度），立即写本机与元数据 */
        replace(next: unknown): void {
            if (!chatId) return;
            data = normalizeReadingData(next);
            readSet = decodeIdSet(data.read);
            commit();
        },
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
