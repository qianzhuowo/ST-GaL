// 可选模块 8「数值、货币与背包」的纯函数。
// 正本是楼层正文：每次从各楼层当前回复的标签重新推出，切换回复、删楼自动回退。AI 只写意图或档位，换算、夹紧、扣款由这里完成：
//   [igs-stat:体力-中|压力+5]           数值条变化（档位 轻 5 / 中 15 / 重 30，或写整数）；单楼每条最多 ±30，结果夹在 0..上限
//   [igs-money:花费|普通|买早餐]         收入或花费（档位 少量 20 / 普通 100 / 昂贵 500 / 巨额 3000，或写正整数）；余额不够不扣，记为「买不起」
//   [igs-use:回复药|1]                  使用物品；持有数不够时忽略
// 背包持有数 = 模块 4 的获得（[igs-item]）− 使用 − 丢弃。
// 用户在面板上的操作（使用、丢弃、修正数值）记在 chat_metadata 的 manual 里，挂在当时最后一楼并记下那一楼的 swipe：
// 那一楼换了回复就不生效，切回恢复；删到那一楼之前时一起删掉。
import type { ItemEvent } from '@/stage/events';

export const STATS_PROMPT_KEY = 'ST-GaL-stats';
export const MONEY_ID = 'money';

export interface StatBar {
    id: string;
    name: string;
    max: number;
    initial: number;
}

export interface StatsConfig {
    bars: StatBar[];
    currency: string;
    initialMoney: number;
}

export type StatsOp =
    | { kind: 'stat'; bar: string; delta: number }
    | { kind: 'money'; delta: number; reason: string }
    | { kind: 'use'; item: string; count: number };

export type ManualOp =
    | { kind: 'use' | 'discard'; item: string; count: number }
    /** 修正：把某个数值条或余额（MONEY_ID）直接设成 value */
    | { kind: 'set'; target: string; value: number };

export interface ManualEntry {
    swipe: number;
    op: ManualOp;
}

/** chat_metadata.extensions.stgal.modules.stats */
export interface StatsStore {
    manual: Record<string, ManualEntry[]>;
}

export interface StatsFloor {
    index: number;
    swipeId: number;
    text: string;
    /** 该楼获得的物品（模块 4 开启时才有） */
    gains: readonly ItemEvent[];
    /** tt 分页没读到的楼层：没有正文，但手动操作照常生效 */
    missing?: boolean;
}

export interface HeldItem {
    name: string;
    held: number;
    gained: number;
    note: string;
}

export interface Shortfall {
    floor: number;
    amount: number;
    reason: string;
}

export interface StatsView {
    bars: Array<StatBar & { value: number }>;
    money: number;
    inventory: HeldItem[];
    /** 买不起的花费（按楼层顺序） */
    shortfalls: Shortfall[];
    /** 不成立而被跳过的操作数（持有不够等） */
    skipped: number;
}

const STAT_TIERS: Record<string, number> = { 轻: 5, 小: 5, 少: 5, 中: 15, 重: 30, 大: 30 };
const MONEY_TIERS: Record<string, number> = { 少量: 20, 少: 20, 普通: 100, 一般: 100, 昂贵: 500, 贵: 500, 巨额: 3000 };
const INCOME = /^(收入|获得|赚|入账|得到|\+|＋)/;
const SPEND = /^(花费|支出|消费|付|买|扣|-|－)/;
export const FLOOR_STAT_LIMIT = 30;
const NAME_LIMIT = 30;
const COUNT_LIMIT = 999;

export function defaultStatsConfig(): StatsConfig {
    return {
        bars: [
            { id: 'stamina', name: '体力', max: 100, initial: 100 },
            { id: 'stress', name: '压力', max: 100, initial: 0 },
        ],
        currency: '元',
        initialMoney: 0,
    };
}

const int = (v: unknown, fallback: number, min: number, max: number) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
};

export function normalizeStatsConfig(raw: unknown): StatsConfig {
    const def = defaultStatsConfig();
    const src = raw && typeof raw === 'object' ? (raw as Record<string, any>) : {};
    const bars: StatBar[] = [];
    if (Array.isArray(src.bars)) {
        for (const b of src.bars) {
            const name = String(b?.name ?? '').trim().slice(0, 12);
            if (!name || bars.some((x) => x.name === name) || bars.length >= 6) continue;
            const max = int(b?.max, 100, 1, 9999);
            bars.push({ id: String(b?.id || name).slice(0, 24), name, max, initial: int(b?.initial, 0, 0, max) });
        }
    }
    return {
        bars: Array.isArray(src.bars) ? bars : def.bars,
        currency: String(src.currency ?? def.currency).trim().slice(0, 8) || def.currency,
        initialMoney: int(src.initialMoney, 0, 0, 99_999_999),
    };
}

/** 面板里的数值条配置文本：「体力:100:100, 压力:100:0」= 名称:上限:初始值 */
export function parseBarsText(text: string): StatBar[] {
    return normalizeStatsConfig({
        bars: String(text ?? '').split(/[,，;；\n]/).map((part) => {
            const [name = '', max = '100', initial = '0'] = part.split(/[:：]/).map((s) => s.trim());
            return { name, max, initial };
        }),
    }).bars;
}

export const barsText = (bars: readonly StatBar[]) => bars.map((b) => `${b.name}:${b.max}:${b.initial}`).join(', ');

const TAG_RE = /[[［【]\s*igs\s*-?\s*(stat|money|use)\s*[:：]([^\]］】\n]*)[\]］】]?/gi;
const ITEM_RE = /^(.+?)\s*([+＋\-－])\s*(.+)$/;

/** 解析 [igs-stat] 的值：整数或档位词 */
function statAmount(raw: string): number | null {
    const n = Number.parseInt(raw, 10);
    if (Number.isFinite(n)) return Math.abs(n);
    const tier = Object.keys(STAT_TIERS).find((k) => raw.startsWith(k));
    return tier ? STAT_TIERS[tier]! : null;
}

function moneyAmount(raw: string): number | null {
    const digits = raw.replace(/[,，\s]/g, '');
    if (/^\d+$/.test(digits)) return Number(digits) > 0 ? Math.min(Number(digits), 99_999_999) : null;
    const tier = Object.keys(MONEY_TIERS).find((k) => raw.startsWith(k));
    return tier ? MONEY_TIERS[tier]! : null;
}

/** 解析一段正文里的数值、金钱、使用标签。bars 用来把字段名对到数值条（未知字段忽略） */
export function parseStatsTags(text: string, bars: readonly StatBar[]): StatsOp[] {
    const ops: StatsOp[] = [];
    for (const m of String(text ?? '').matchAll(TAG_RE)) {
        const kind = m[1]!.toLowerCase();
        const fields = (m[2] ?? '').split(/[|｜]/).map((s) => s.trim());
        if (kind === 'stat') {
            for (const f of fields) {
                const p = ITEM_RE.exec(f);
                const bar = p && bars.find((b) => b.name === p[1]!.trim() || b.id === p[1]!.trim());
                const amount = p ? statAmount(p[3]!.trim()) : null;
                if (bar && amount !== null) ops.push({ kind: 'stat', bar: bar.id, delta: /[\-－]/.test(p![2]!) ? -amount : amount });
            }
        } else if (kind === 'money') {
            const [dir = '', amountText = '', ...reason] = fields;
            const amount = moneyAmount(amountText);
            const sign = INCOME.test(dir) ? 1 : SPEND.test(dir) ? -1 : 0;
            if (sign && amount !== null) ops.push({ kind: 'money', delta: sign * amount, reason: reason.join('｜').slice(0, 40) });
        } else {
            const [item = '', count = '1'] = fields;
            const n = Number.parseInt(count, 10);
            if (item) ops.push({ kind: 'use', item: item.slice(0, NAME_LIMIT), count: Number.isFinite(n) && n > 0 ? Math.min(n, COUNT_LIMIT) : 1 });
        }
    }
    return ops;
}

export function blankStatsStore(): StatsStore {
    return { manual: {} };
}

export function normalizeStatsStore(raw: unknown): StatsStore {
    const store = blankStatsStore();
    const src = (raw as { manual?: unknown } | null)?.manual;
    if (!src || typeof src !== 'object') return store;
    for (const [key, list] of Object.entries(src as Record<string, unknown>)) {
        if (!/^\d+$/.test(key) || !Array.isArray(list)) continue;
        const entries: ManualEntry[] = [];
        for (const e of list) {
            const swipe = int(e?.swipe, 0, 0, 9999);
            const op = e?.op;
            if ((op?.kind === 'use' || op?.kind === 'discard') && typeof op.item === 'string' && op.item) {
                entries.push({ swipe, op: { kind: op.kind, item: op.item.slice(0, NAME_LIMIT), count: int(op.count, 1, 1, COUNT_LIMIT) } });
            } else if (op?.kind === 'set' && typeof op.target === 'string' && op.target) {
                entries.push({ swipe, op: { kind: 'set', target: op.target, value: int(op.value, 0, 0, 99_999_999) } });
            }
        }
        if (entries.length) store.manual[key] = entries;
    }
    return store;
}

/** 删楼后去掉楼层号 ≥ total 的手动操作；返回是否有变化 */
export function pruneManual(store: StatsStore, total: number): boolean {
    let changed = false;
    for (const key of Object.keys(store.manual)) {
        if (Number(key) >= total) {
            delete store.manual[key];
            changed = true;
        }
    }
    return changed;
}

export function addManualOp(store: StatsStore, floor: number, swipe: number, op: ManualOp): void {
    const key = String(Math.max(0, floor));
    store.manual[key] = [...(store.manual[key] ?? []), { swipe: Math.max(0, swipe), op }];
}

/** 按楼层顺序合成当前数值、余额与背包：每楼先正文（获得 → 数值/金钱/使用），再该楼当前回复上的手动操作 */
export function foldStats(floors: readonly StatsFloor[], store: StatsStore, config: StatsConfig): StatsView {
    const values = new Map(config.bars.map((b) => [b.id, b.initial]));
    const bars = new Map(config.bars.map((b) => [b.id, b]));
    let money = config.initialMoney;
    const items = new Map<string, HeldItem>();
    const shortfalls: Shortfall[] = [];
    let skipped = 0;

    const take = (name: string, count: number): boolean => {
        const item = items.get(name);
        if (!item || item.held < count) return false;
        item.held -= count;
        return true;
    };
    const setValue = (target: string, value: number) => {
        if (target === MONEY_ID) money = Math.max(0, value);
        else if (bars.has(target)) values.set(target, Math.max(0, Math.min(bars.get(target)!.max, value)));
    };

    const keys = new Set([...floors.map((f) => f.index), ...Object.keys(store.manual).map(Number)]);
    const byIndex = new Map(floors.map((f) => [f.index, f]));
    for (const index of [...keys].sort((a, b) => a - b)) {
        const floor = byIndex.get(index);
        if (floor && !floor.missing) {
            for (const g of floor.gains) {
                const item = items.get(g.name) ?? { name: g.name, held: 0, gained: 0, note: '' };
                item.held += g.count;
                item.gained += g.count;
                if (g.note) item.note = g.note;
                items.set(g.name, item);
            }
            const perBar = new Map<string, number>();
            for (const op of parseStatsTags(floor.text, config.bars)) {
                if (op.kind === 'stat') {
                    // 单楼每条最多 ±30：超出部分不计
                    const used = perBar.get(op.bar) ?? 0;
                    const delta = Math.max(-FLOOR_STAT_LIMIT - used, Math.min(FLOOR_STAT_LIMIT - used, op.delta));
                    perBar.set(op.bar, used + delta);
                    setValue(op.bar, (values.get(op.bar) ?? 0) + delta);
                } else if (op.kind === 'money') {
                    if (op.delta >= 0) money += op.delta;
                    else if (money + op.delta < 0) shortfalls.push({ floor: index, amount: -op.delta, reason: op.reason });
                    else money += op.delta;
                } else if (!take(op.item, op.count)) skipped++;
            }
        }
        // 楼层没读到（tt 分页）时不知道当前回复：照常应用
        for (const e of store.manual[String(index)] ?? []) {
            if (floor && !floor.missing && e.swipe !== floor.swipeId) continue;
            if (e.op.kind === 'set') setValue(e.op.target, e.op.value);
            else if (!take(e.op.item, e.op.count)) skipped++;
        }
    }
    return {
        bars: config.bars.map((b) => ({ ...b, value: values.get(b.id) ?? b.initial })),
        money,
        inventory: [...items.values()].filter((i) => i.held > 0),
        shortfalls,
        skipped,
    };
}

/** 当前生效的手动操作数（面板「撤销」按钮用） */
export function activeManualCount(floors: readonly StatsFloor[], store: StatsStore): number {
    const byIndex = new Map(floors.map((f) => [f.index, f]));
    let n = 0;
    for (const [key, list] of Object.entries(store.manual)) {
        const floor = byIndex.get(Number(key));
        n += list.filter((e) => !floor || floor.missing || e.swipe === floor.swipeId).length;
    }
    return n;
}

/** 注入：标签写法 + 当前数值、余额、背包；最近一楼买不起时提醒模型 */
export function buildStatsPrompt(view: StatsView, config: StatsConfig, lastFloor: number, withItems: boolean): string {
    const names = config.bars.map((b) => b.name);
    const lines = [
        `【数值】主角的${names.length ? names.join('、') + '或' : ''}金钱变化时在正文中写标签，只写意图或档位，具体数值由系统结算：`,
        names.length ? `- [igs-stat:${names[0]}-中|${names[names.length - 1]}+5]：档位 轻/中/重，或写整数；每楼每项最多 ±${FLOOR_STAT_LIMIT}。` : '',
        `- [igs-money:花费|普通|原因] 或 [igs-money:收入|100|原因]：档位 少量/普通/昂贵/巨额，或写正整数（单位 ${config.currency}）。余额不够时这笔花费不会成立。`,
        withItems ? '- [igs-use:物品名|数量]：使用背包里的物品。' : '',
        '当前：' + [...view.bars.map((b) => `${b.name} ${b.value}/${b.max}`), `金钱 ${view.money}${config.currency}`].join('；'),
    ];
    if (withItems) lines.push(view.inventory.length ? '背包：' + view.inventory.slice(0, 30).map((i) => (i.held > 1 ? `${i.name}×${i.held}` : i.name)).join('、') : '背包：空');
    const recent = view.shortfalls.filter((s) => s.floor === lastFloor);
    if (recent.length) lines.push(`注意：上一段里「${recent.map((s) => s.reason || `${s.amount}${config.currency}`).join('、')}」的花费超过余额，没有成立，请在剧情中体现钱不够。`);
    return lines.filter(Boolean).join('\n');
}
