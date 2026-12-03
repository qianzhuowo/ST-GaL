// 角色状态（可选模块 1）的纯逻辑：解析正文标签、按楼层保存变化记录、合成当前状态、生成注入文本。
// 正本：chat_metadata.extensions.stgal.modules.state（随聊天文件走，天然按聊天隔离）。
// 记录只存「每个楼层当前 swipe 的变化」，变化本身来自正文标签，可随时从正文重新解析：
//   - 切换 swipe、编辑楼层：重新解析该楼层，覆盖记录；
//   - 从某楼删到末尾：楼层号 ≥ 总楼层数的记录一并删除；
//   - tt 分页读取没取到的楼层（missing）：保留原记录，不当成空楼层。
// 手动修改单独记在 manual，挂在修改时的最后一楼上，并记下当时该楼的 swipe：
//   该楼换成别的 swipe 时手动修改不生效，切回原 swipe 恢复生效；可整体撤销。

export type StateField = 'favor' | 'outfit' | 'mood';

export interface StateChange {
    name: string;
    field: StateField;
    op: 'set' | 'add';
    value: number | string;
}

export interface CharState {
    favor: number;
    outfit: string;
    mood: string;
}

export interface ManualEdit {
    /** 修改时所挂楼层的 swipe */
    swipe: number;
    changes: StateChange[];
}

export interface StateStore {
    version: 1;
    /** 楼层号 → 该楼层当前 swipe 解析出的变化 */
    floors: Record<string, { swipe: number; changes: StateChange[] }>;
    /** 楼层号 → 手动修改（排在该楼层的正文变化之后，只有 swipe 与该楼当前 swipe 相同的生效） */
    manual: Record<string, ManualEdit[]>;
    /** 挂有手动修改的楼层 → 该楼当前 swipe（syncFloors 刷新） */
    swipes: Record<string, number>;
}

export interface FloorText {
    index: number;
    swipeId: number;
    text: string;
    missing?: boolean;
}

export const FAVOR_MIN = -100;
export const FAVOR_MAX = 100;
const TEXT_LIMIT = 40;
const NAME_LIMIT = 40;

const FIELD_ALIASES: Record<string, StateField> = {
    好感: 'favor',
    好感度: 'favor',
    favor: 'favor',
    affection: 'favor',
    服装: 'outfit',
    衣服: 'outfit',
    outfit: 'outfit',
    心情: 'mood',
    情绪: 'mood',
    mood: 'mood',
};

const TAG_RE = /[[［【]\s*igs\s*-?\s*state\s*[:：]([^\]］】\n]*)[\]］】]?/gi;
const ITEM_RE = /^(.+?)\s*([+＋\-－=＝:：])\s*(.*)$/;

export function blankStore(): StateStore {
    return { version: 1, floors: {}, manual: {}, swipes: {} };
}

const clampFavor = (n: number) => Math.max(FAVOR_MIN, Math.min(FAVOR_MAX, Math.round(n)));

/** 解析一个字段，如 好感+3 / 好感=-5 / 服装=校服 / 心情：害羞 */
function parseItem(name: string, item: string): StateChange | null {
    const m = ITEM_RE.exec(item.trim());
    if (!m) return null;
    const field = FIELD_ALIASES[m[1]!.trim().toLowerCase()];
    if (!field) return null;
    const sign = m[2]!.replace('＋', '+').replace('－', '-').replace(/[＝:：]/, '=');
    const raw = m[3]!.trim();
    if (field === 'favor') {
        const n = Number.parseInt(raw.replace('－', '-'), 10);
        if (!Number.isFinite(n)) return null;
        if (sign === '=') return { name, field, op: 'set', value: clampFavor(n) };
        return { name, field, op: 'add', value: sign === '-' ? -Math.abs(n) : n };
    }
    if (sign !== '=' || !raw) return null;
    return { name, field, op: 'set', value: raw.slice(0, TEXT_LIMIT) };
}

/** 从正文中解析全部 [igs-state:名|字段…]，未知字段忽略 */
export function parseStateTags(text: string): StateChange[] {
    const changes: StateChange[] = [];
    for (const match of String(text ?? '').matchAll(TAG_RE)) {
        const [name = '', ...items] = (match[1] ?? '').split(/[|｜]/).map((s) => s.trim());
        if (!name) continue;
        for (const item of items) {
            const change = parseItem(name.slice(0, NAME_LIMIT), item);
            if (change) changes.push(change);
        }
    }
    return changes;
}

function normalizeChanges(raw: unknown): StateChange[] {
    if (!Array.isArray(raw)) return [];
    const out: StateChange[] = [];
    for (const c of raw) {
        const name = typeof c?.name === 'string' ? c.name.slice(0, NAME_LIMIT) : '';
        const field = c?.field as StateField;
        if (!name || !['favor', 'outfit', 'mood'].includes(field)) continue;
        if (field === 'favor') {
            const n = Number(c.value);
            if (!Number.isFinite(n)) continue;
            out.push({ name, field, op: c.op === 'add' ? 'add' : 'set', value: Math.round(n) });
        } else if (typeof c.value === 'string' && c.value) {
            out.push({ name, field, op: 'set', value: c.value.slice(0, TEXT_LIMIT) });
        }
    }
    return out;
}

const toSwipe = (v: unknown, fallback = 0) => {
    const n = Number(v);
    return Number.isInteger(n) && n >= 0 ? n : fallback;
};

export function normalizeStore(raw: unknown): StateStore {
    const store = blankStore();
    const src = raw && typeof raw === 'object' ? (raw as Record<string, any>) : {};
    for (const [key, entry] of Object.entries(src.floors ?? {})) {
        const changes = normalizeChanges((entry as any)?.changes);
        if (/^\d+$/.test(key) && changes.length) store.floors[key] = { swipe: toSwipe((entry as any)?.swipe), changes };
    }
    for (const [key, list] of Object.entries(src.manual ?? {})) {
        if (!/^\d+$/.test(key) || !Array.isArray(list)) continue;
        // 旧数据是 StateChange[]（没记 swipe）：归到该楼记录的 swipe
        const legacy = normalizeChanges(list);
        const edits: ManualEdit[] = legacy.length
            ? [{ swipe: store.floors[key]?.swipe ?? toSwipe(src.swipes?.[key]), changes: legacy }]
            : list.map((e) => ({ swipe: toSwipe(e?.swipe), changes: normalizeChanges(e?.changes) })).filter((e) => e.changes.length);
        if (edits.length) {
            store.manual[key] = edits;
            store.swipes[key] = toSwipe(src.swipes?.[key], edits[edits.length - 1]!.swipe);
        }
    }
    return store;
}

const sameChanges = (a: StateChange[], b: StateChange[]) => JSON.stringify(a) === JSON.stringify(b);

/** 按当前楼层正文更新记录，返回是否有变化。total = 聊天总楼层数 */
export function syncFloors(store: StateStore, floors: readonly FloorText[], total: number): boolean {
    let changed = false;
    for (const floor of floors) {
        if (floor.missing) continue;
        const key = String(floor.index);
        const changes = parseStateTags(floor.text);
        const prev = store.floors[key];
        if (!changes.length) {
            if (prev) {
                delete store.floors[key];
                changed = true;
            }
        } else if (!prev || prev.swipe !== floor.swipeId || !sameChanges(prev.changes, changes)) {
            store.floors[key] = { swipe: floor.swipeId, changes };
            changed = true;
        }
        if (store.manual[key] && store.swipes[key] !== floor.swipeId) {
            store.swipes[key] = floor.swipeId;
            changed = true;
        }
    }
    for (const bucket of [store.floors, store.manual, store.swipes] as Array<Record<string, unknown>>) {
        for (const key of Object.keys(bucket)) {
            if (Number(key) >= total) {
                delete bucket[key];
                changed = true;
            }
        }
    }
    return changed;
}

function applyChange(chars: Record<string, CharState>, c: StateChange): void {
    const char = (chars[c.name] ??= { favor: 0, outfit: '', mood: '' });
    if (c.field === 'favor') char.favor = clampFavor(c.op === 'add' ? char.favor + Number(c.value) : Number(c.value));
    else char[c.field] = String(c.value);
}

/** 某楼当前生效的手动修改（swipe 与该楼当前 swipe 相同） */
export function activeManual(store: StateStore, key: string): ManualEdit[] {
    const list = store.manual[key] ?? [];
    const current = store.swipes[key];
    return current === undefined ? list : list.filter((e) => e.swipe === current);
}

/** 按楼层顺序合成当前状态：每层先正文变化，再该楼当前 swipe 上的手动修改 */
export function foldState(store: StateStore): Record<string, CharState> {
    const chars: Record<string, CharState> = {};
    const keys = [...new Set([...Object.keys(store.floors), ...Object.keys(store.manual)])].map(Number).sort((a, b) => a - b);
    for (const key of keys) {
        for (const c of store.floors[key]?.changes ?? []) applyChange(chars, c);
        for (const e of activeManual(store, String(key))) for (const c of e.changes) applyChange(chars, c);
    }
    return chars;
}

/** 手动修改：与当前值比较，只记录真正变化的字段，挂在 floor（当前 swipe 为 swipe）上 */
export function addManualEdit(store: StateStore, floor: number, swipe: number, name: string, next: Partial<CharState>): boolean {
    const current = foldState(store)[name] ?? { favor: 0, outfit: '', mood: '' };
    const changes: StateChange[] = [];
    if (next.favor !== undefined && Number.isFinite(next.favor) && clampFavor(next.favor) !== current.favor) {
        changes.push({ name, field: 'favor', op: 'set', value: clampFavor(next.favor) });
    }
    for (const field of ['outfit', 'mood'] as const) {
        const value = next[field]?.trim().slice(0, TEXT_LIMIT);
        if (value !== undefined && value && value !== current[field]) changes.push({ name, field, op: 'set', value });
    }
    if (!changes.length) return false;
    const key = String(Math.max(0, floor));
    const at = toSwipe(swipe);
    store.swipes[key] = at;
    store.manual[key] = [...(store.manual[key] ?? []), { swipe: at, changes }];
    return true;
}

export function favorLabel(favor: number): string {
    if (favor <= -60) return '敌视';
    if (favor <= -20) return '冷淡';
    if (favor < 20) return '普通';
    if (favor < 50) return '友好';
    if (favor < 80) return '亲密';
    return '深爱';
}

const RULE = '【角色状态】角色的好感、服装或心情发生变化时，在正文中写 [igs-state:角色名|好感+3|服装=校服|心情=害羞]：好感为 -100 到 100 的整数，可写 +n、-n 或 =n；只写有变化的项。';

/** 注入文本：标签说明 + 当前状态（没有角色时只给说明） */
export function buildStatePrompt(chars: Record<string, CharState>): string {
    const lines = Object.entries(chars).map(([name, c]) => {
        const parts = [`好感 ${c.favor}（${favorLabel(c.favor)}）`];
        if (c.outfit) parts.push(`服装 ${c.outfit}`);
        if (c.mood) parts.push(`心情 ${c.mood}`);
        return `- ${name}：${parts.join('；')}`;
    });
    return lines.length ? `${RULE}\n当前状态：\n${lines.join('\n')}` : RULE;
}
