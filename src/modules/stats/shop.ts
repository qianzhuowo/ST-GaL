// 模块 9「随身系统（积分、商城、抽奖）」的纯函数。挂在模块 8 的账本上：积分、金钱、背包在同一次回放里结算。
//   [igs-points:+5|帮了老人]   积分来源：单笔最多 20，连续 10 楼合计最多 100，超出部分不计
// 用户在面板上的购买、抽奖、兑换记成模块 8 的手动操作（跟着 swipe、删楼回退、可撤销）：
//   - 购买记下当时的价格，之后改商品表不影响已买的；
//   - 抽奖在点击时用 crypto 生成种子并按当时的奖池算出结果一并记下，之后改奖池不改写历史；保底计数从回放推出；
//   - 积分只能单向兑换成金钱。

export const POINT_TAG_LIMIT = 20;
export const POINT_WINDOW = 10;
export const POINT_WINDOW_LIMIT = 100;

export interface ShopItem {
    name: string;
    price: number;
    note: string;
}

export interface PoolTier {
    name: string;
    weight: number;
    /** 抽中后放进背包的物品 */
    prize: string;
}

export interface ShopConfig {
    pointsName: string;
    items: ShopItem[];
    drawCost: number;
    /** 第一档（列表最后一档）是最高档 */
    pool: PoolTier[];
    /** 连续 pity 次没出最高档时，这一次必出；0 = 不保底 */
    pity: number;
    /** 1 积分换多少金钱 */
    rate: number;
}

export function defaultShopConfig(): ShopConfig {
    return {
        pointsName: '积分',
        items: [
            { name: '回复药', price: 20, note: '恢复体力' },
            { name: '护身符', price: 60, note: '据说能带来好运' },
        ],
        drawCost: 10,
        pool: [
            { name: '普通', weight: 50, prize: '纪念贴纸' },
            { name: '稀有', weight: 28, prize: '回复药' },
            { name: '罕见', weight: 15, prize: '护身符' },
            { name: '史诗', weight: 6, prize: '神秘钥匙' },
            { name: '传说', weight: 1, prize: '许愿星' },
        ],
        pity: 0,
        rate: 10,
    };
}

const int = (v: unknown, fallback: number, min: number, max: number) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
};
const text = (v: unknown, limit: number) => String(v ?? '').trim().slice(0, limit);

export function normalizeShopConfig(raw: unknown): ShopConfig {
    const def = defaultShopConfig();
    const src = raw && typeof raw === 'object' ? (raw as Record<string, any>) : {};
    const items: ShopItem[] = [];
    for (const i of Array.isArray(src.items) ? src.items : def.items) {
        const name = text(i?.name, 30);
        if (name && !items.some((x) => x.name === name) && items.length < 20) items.push({ name, price: int(i?.price, 10, 1, 99_999), note: text(i?.note, 40) });
    }
    const pool: PoolTier[] = [];
    for (const t of Array.isArray(src.pool) ? src.pool : def.pool) {
        const name = text(t?.name, 12);
        const prize = text(t?.prize, 30);
        if (name && prize && pool.length < 8) pool.push({ name, weight: int(t?.weight, 1, 1, 10_000), prize });
    }
    return {
        pointsName: text(src.pointsName, 8) || def.pointsName,
        items,
        drawCost: int(src.drawCost, def.drawCost, 1, 99_999),
        pool: pool.length ? pool : def.pool,
        pity: int(src.pity, 0, 0, 999),
        rate: int(src.rate, def.rate, 1, 10_000),
    };
}

/** 面板文本：一行一项，「名称:价格:说明」 / 「档名:权重:奖品」 */
export function parseShopItemsText(value: string): ShopItem[] {
    return normalizeShopConfig({
        items: lines(value).map(([name, price, ...note]) => ({ name, price, note: note.join(':') })),
    }).items;
}

export function parsePoolText(value: string, fallback: PoolTier[]): PoolTier[] {
    const pool = normalizeShopConfig({ pool: lines(value).map(([name, weight, prize]) => ({ name, weight, prize })) }).pool;
    return lines(value).length ? pool : fallback;
}

const lines = (value: string) => String(value ?? '').split(/\n/).map((l) => l.split(/[:：]/).map((s) => s.trim())).filter((f) => f[0]);
export const shopItemsText = (items: readonly ShopItem[]) => items.map((i) => [i.name, i.price, i.note].filter((x) => x !== '').join(':')).join('\n');
export const poolText = (pool: readonly PoolTier[]) => pool.map((t) => `${t.name}:${t.weight}:${t.prize}`).join('\n');

/** [igs-points:+n|原因] 的数额：只认正数，单笔最多 20 */
export function pointsAmount(raw: string): number | null {
    const n = Number.parseInt(String(raw ?? '').replace(/[+＋\s]/g, ''), 10);
    return Number.isFinite(n) && n > 0 ? Math.min(n, POINT_TAG_LIMIT) : null;
}

/** 点击时生成种子 */
export function newSeed(): number {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0]!;
}

/** mulberry32：同一种子得到同一序列 */
export function seededRandom(seed: number): () => number {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export interface DrawResult {
    tier: string;
    prize: string;
    top: boolean;
}

/** 按奖池权重抽一次；sinceTop = 距上次最高档已经抽了几次，达到 pity - 1 时这次必出最高档 */
export function rollDraw(seed: number, pool: readonly PoolTier[], sinceTop: number, pity: number): DrawResult {
    const top = pool[pool.length - 1]!;
    if (pity > 0 && sinceTop >= pity - 1) return { tier: top.name, prize: top.prize, top: true };
    const total = pool.reduce((s, t) => s + t.weight, 0);
    let r = seededRandom(seed)() * total;
    for (const t of pool) {
        r -= t.weight;
        if (r < 0) return { tier: t.name, prize: t.prize, top: t === top };
    }
    return { tier: top.name, prize: top.prize, top: true };
}
