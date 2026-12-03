// 立直麻将纯逻辑核心：把 majiang-core 回调驱动的 Game 改成前端一步一步驱动的状态机。
// 规则、和了判定、算点来自 @kobalab/majiang-core，三家电脑是原版 @kobalab/majiang-ai（均 MIT，Satoshi Kobayashi）。
//
// 驱动方式：Game 以同步模式（_sync）运行，每发一条消息，四家 Player.action 立即应答；
// 玩家这一席（HumanSeat）遇到需要决定的消息时先不应答，记下回调并停在那里。
// act() 把选择转成 Game 能懂的应答交给回调，再继续调用 Game.reply_xxx 推进，直到下一次需要玩家决定。
// 牌山用种子洗牌后注入，majiang-ai 本身没有随机，所以 {seed, opts, choices} 足以完全回放。
import Majiang from '@kobalab/majiang-core';
import AI from '@kobalab/majiang-ai';
import type {
    DapaiMsg, FulouMsg, Game, GangMsg, HuleMsg, Paipu, PingjuMsg, QipaiMsg, Reply, Rule, Shoupai, ZimoMsg,
} from '@kobalab/majiang-core';
import { PLAYER_IDS, pingjuZh, roundLabel, yakuZh, type PlayerId } from './names';

export type { PlayerId } from './names';

// ───────────── 对外类型 ─────────────

export interface MahjongOptions {
    /** 'self'：玩家固定为起家（东一局的东家）；'random'：由种子决定起家。默认 'self'。 */
    dealer?: 'self' | 'random';
}

/** 牌码沿用 majiang-core：m/p/s 为万饼索，z1-7 为东南西北白发中，数字 0 为赤五。 */
export type MahjongChoice =
    /** tile 取自 pendingChoices；带 '_' 后缀表示摸切（打刚摸到的那张）。riichi=true 为立直宣言打牌。 */
    | { type: 'discard'; tile: string; riichi?: true }
    | { type: 'tsumo' }
    | { type: 'kyuushu' }
    /** 自家回合的暗杠/加杠，meld 为 majiang-core 面子串（如 m1111、p555=5）。 */
    | { type: 'kan'; meld: string }
    | { type: 'ron' }
    | { type: 'chi'; meld: string }
    | { type: 'pon'; meld: string }
    | { type: 'minkan'; meld: string }
    | { type: 'pass' }
    /** 一局结算后继续。 */
    | { type: 'next' };

export type PendingKind =
    /** 自家摸牌后：打牌/立直/自摸/杠/九种九牌 */
    | 'turn'
    /** 吃碰后必须打一张 */
    | 'afterCall'
    /** 别人打牌或加杠后：荣和/吃/碰/明杠/跳过 */
    | 'react'
    /** 一局结束，看完结果按“继续” */
    | 'handEnd';

export interface MahjongSave {
    seed: number;
    opts: Required<MahjongOptions>;
    choices: MahjongChoice[];
}

export interface RiverTile {
    tile: string;
    /** 摸切 */
    tsumogiri: boolean;
    /** 立直宣言牌（横放） */
    riichi: boolean;
    /** 被别人鸣走（牌河里画淡或不画） */
    called: boolean;
}

export interface MeldTile { tile: string; /** 横放的那张（鸣来的牌/加杠的牌） */ sideways: boolean }

export interface Meld {
    kind: 'chi' | 'pon' | 'minkan' | 'ankan' | 'kakan';
    /** 原始面子串 */
    code: string;
    tiles: MeldTile[];
    /** 鸣自哪家；暗杠为 null */
    from: PlayerId | null;
}

export interface MahjongPlayerView {
    id: PlayerId;
    /** 本局自风：0 东 1 南 2 西 3 北 */
    seatWind: number;
    score: number;
    riichi: boolean;
    /** 手里（不含副露）的张数，含刚摸的牌 */
    handCount: number;
    /** 只有自家有：理过的手牌，不含刚摸的那张 */
    hand: string[] | null;
    /** 只有自家有：刚摸到的牌；吃碰后为 null */
    drawn: string | null;
    melds: Meld[];
    river: RiverTile[];
}

export interface MahjongView {
    phase: 'playing' | 'handEnd' | 'gameEnd';
    pending: PendingKind | null;
    round: {
        label: string;
        zhuangfeng: number;
        jushu: number;
        /** 本场数 */
        changbang: number;
        /** 场上供托（立直棒）根数 */
        lizhibang: number;
        /** 牌山剩余可摸张数 */
        remaining: number;
    };
    dealer: PlayerId;
    /** 正在行动的玩家；局间为 null */
    turn: PlayerId | null;
    doraIndicators: string[];
    /** 最近一张打出的牌（等待应答时就是可以鸣/荣的那张） */
    lastDiscard: { player: PlayerId; tile: string } | null;
    players: [MahjongPlayerView, MahjongPlayerView, MahjongPlayerView, MahjongPlayerView];
}

export interface YakuItem {
    /** 中文役名 */
    name: string;
    /** majiang-core 原名 */
    raw: string;
    /** 番数；役满时为 0 */
    fan: number;
    /** 役满倍数：0 非役满，1 役满，2 双倍役满 */
    yakuman: number;
}

export interface MahjongHandResult {
    /** 第几局（含连庄、流局），从 0 起 */
    index: number;
    round: string;
    zhuangfeng: number;
    jushu: number;
    changbang: number;
    lizhibang: number;
    dealer: PlayerId;
    kind: 'tsumo' | 'ron' | 'draw';
    winner: PlayerId | null;
    /** 放铳者；自摸、流局为 null */
    loser: PlayerId | null;
    /** 流局名（中文），和了时为 null */
    drawName: string | null;
    /** 荒牌流局时听牌的人 */
    tenpai: PlayerId[];
    yaku: YakuItem[];
    fan: number;
    fu: number;
    /** 役满倍数 */
    yakuman: number;
    /** 和了点（不含本场、供托） */
    points: number;
    /** 和了者手牌串（含和了牌） */
    hand: string | null;
    /** 以玩家 id 为下标的点数变化（含本场、供托） */
    delta: number[];
    scoresBefore: number[];
    scoresAfter: number[];
}

export interface MahjongFinalResult {
    /** 以玩家 id 为下标的终局点数（供托已归一位） */
    scores: number[];
    /** 以玩家 id 为下标的顺位，1-4 */
    ranks: number[];
    /** majiang-core 的顺位点（含马），仅供参考，不做积分结算 */
    points: number[];
    hands: MahjongHandResult[];
}

export type MahjongEvent =
    | { type: 'deal'; index: number; round: string; dealer: PlayerId; changbang: number; lizhibang: number; dora: string }
    /** 别人的摸牌 tile 为 null */
    | { type: 'draw'; player: PlayerId; tile: string | null; rinshan: boolean }
    | { type: 'discard'; player: PlayerId; tile: string; tsumogiri: boolean; riichi: boolean }
    | { type: 'call'; player: PlayerId; meld: Meld }
    | { type: 'kan'; player: PlayerId; meld: Meld }
    | { type: 'dora'; indicator: string }
    | { type: 'hule'; result: MahjongHandResult }
    | { type: 'pingju'; result: MahjongHandResult }
    | { type: 'end'; final: MahjongFinalResult };

export interface MahjongEngine {
    readonly seed: number;
    readonly opts: Required<MahjongOptions>;
    readonly choices: readonly MahjongChoice[];
    /** 至今的全部事件（含 AI 的动作），可用于做动画 */
    readonly events: readonly MahjongEvent[];
    readonly finished: boolean;
    view(): MahjongView;
    pendingChoices(): MahjongChoice[];
    /** 执行一个选择，推进到下一个需要玩家决定的点；返回这期间新产生的事件。 */
    act(choice: MahjongChoice): MahjongEvent[];
    hands(): MahjongHandResult[];
    /** 最近一局的结果（可能是一局里的多家和了中的最后一个） */
    lastHand(): MahjongHandResult | null;
    final(): MahjongFinalResult | null;
    save(): MahjongSave;
}

// ───────────── 种子随机与牌山 ─────────────

/** mulberry32：32 位种子的小型确定性随机。 */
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

/** 与 majiang-core Shan 构造相同的 136 张（含赤牌），用给定随机做 Fisher-Yates 洗牌。 */
export function shuffledWall(rule: Rule, rand: () => number): string[] {
    const hongpai = (rule['赤牌'] ?? {}) as Record<string, number>;
    const pai: string[] = [];
    for (const s of ['m', 'p', 's', 'z']) {
        for (let n = 1; n <= (s === 'z' ? 7 : 9); n++) {
            for (let i = 0; i < 4; i++) pai.push(n === 5 && i < (hongpai[s] ?? 0) ? `${s}0` : `${s}${n}`);
        }
    }
    for (let i = pai.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const t = pai[i]!;
        pai[i] = pai[j]!;
        pai[j] = t;
    }
    return pai;
}

class SeededShan extends Majiang.Shan {
    constructor(rule: Rule, pai: string[]) {
        super(rule); // 父类构造里的 Math.random 洗牌结果随即被覆盖，不影响复现
        this._pai = pai;
        this._baopai = [pai[4]!];
        this._fubaopai = rule['裏ドラあり'] ? [pai[9]!] : null;
    }
}

// ───────────── 解析工具 ─────────────

const DIR_OFFSET: Record<string, number> = { '+': 1, '=': 2, '-': 3 };

const asId = (n: number): PlayerId => (((n % 4) + 4) % 4) as PlayerId;

/** 解析面子串，如 m1-23、z111=、m1111+、p555=5、s7777。 */
export function parseMeld(code: string, owner: PlayerId): Meld {
    const s = code[0] ?? '';
    const tiles: MeldTile[] = [];
    let dir: string | null = null;
    for (const hit of code.slice(1).matchAll(/(\d)([+=-]?)/g)) {
        const sideways = !!hit[2];
        if (sideways) dir = hit[2]!;
        tiles.push({ tile: s + hit[1], sideways });
    }
    const digits = code.replace(/0/g, '5').match(/\d/g) ?? [];
    const same = digits.every((d) => d === digits[0]);
    let kind: Meld['kind'];
    if (!same) kind = 'chi';
    else if (digits.length === 3) kind = 'pon';
    else if (!dir) kind = 'ankan';
    else if (/[+=-]\d$/.test(code)) {
        kind = 'kakan';
        tiles[tiles.length - 1]!.sideways = true;
    } else kind = 'minkan';
    return { kind, code, tiles, from: dir ? asId(owner + (DIR_OFFSET[dir] ?? 0)) : null };
}

function parseRiver(p: string): RiverTile {
    return { tile: p.slice(0, 2), tsumogiri: p.includes('_'), riichi: p.includes('*'), called: /[+=-]$/.test(p) };
}

/** 手牌（不含副露）按 万饼索字 理好；返回 [不含摸牌的手牌, 摸牌]。 */
function handTiles(sp: Shoupai): [string[], string | null] {
    const zimo = sp._zimo && sp._zimo.length <= 2 ? sp._zimo : null;
    const out: string[] = [];
    for (const s of ['m', 'p', 's', 'z'] as const) {
        const bp = sp._bingpai[s];
        let red = s === 'z' ? 0 : (bp[0] ?? 0);
        for (let n = 1; n < bp.length; n++) {
            let count = bp[n] ?? 0;
            if (zimo === `${s}${n}`) count--;
            if (n === 5 && zimo === `${s}0`) { count--; red--; }
            for (let i = 0; i < count; i++) {
                if (n === 5 && red > 0) { out.push(`${s}0`); red--; } else out.push(`${s}${n}`);
            }
        }
    }
    return [out, zimo];
}

function handCount(sp: Shoupai): number {
    const bp = sp._bingpai;
    let n = bp._;
    for (const s of ['m', 'p', 's', 'z'] as const) bp[s].forEach((c, i) => { if (i > 0) n += c; });
    return n;
}

export function choiceKey(c: MahjongChoice): string {
    switch (c.type) {
        case 'discard': return `discard:${c.tile}${c.riichi ? '*' : ''}`;
        case 'kan': case 'chi': case 'pon': case 'minkan': return `${c.type}:${c.meld}`;
        default: return c.type;
    }
}

function toReply(c: MahjongChoice): Reply | undefined {
    switch (c.type) {
        case 'discard': return { dapai: c.tile + (c.riichi ? '*' : '') };
        case 'tsumo': case 'ron': return { hule: '-' };
        case 'kyuushu': return { daopai: '-' };
        case 'kan': return { gang: c.meld };
        case 'chi': case 'pon': case 'minkan': return { fulou: c.meld };
        default: return undefined;
    }
}

// ───────────── 玩家席 ─────────────

interface Pending {
    kind: PendingKind;
    choices: MahjongChoice[];
    reply: (r?: Reply) => void;
}

interface HandInfo { index: number; zhuangfeng: number; jushu: number; changbang: number; lizhibang: number; dealer: PlayerId }

/** 玩家这一席：判定全部借用 Game 自己的校验函数，保证给出的选项一定被 Game 接受。 */
class HumanSeat extends Majiang.Player {
    game!: Game;
    pending: Pending | null = null;
    events: MahjongEvent[] = [];
    hands: MahjongHandResult[] = [];
    final: MahjongFinalResult | null = null;
    private hand: HandInfo | null = null;
    private handIndex = 0;

    private get seat(): number { return this.game.model.player_id.indexOf(0); }
    private idOf(l: number): PlayerId { return asId(this.game.model.player_id[l] ?? 0); }

    private wait(kind: PendingKind, choices: MahjongChoice[]): void {
        const cb = this._callback;
        this.pending = { kind, choices, reply: (r) => cb?.(r) };
    }

    override action(msg: object, callback?: (reply?: Reply) => void): void {
        this.record(msg as Record<string, unknown>);
        super.action(msg, callback);
    }

    private record(msg: Record<string, unknown>): void {
        if (msg['zimo'] || msg['gangzimo']) {
            const z = (msg['zimo'] ?? msg['gangzimo']) as ZimoMsg;
            this.events.push({ type: 'draw', player: this.idOf(z.l), tile: z.p || null, rinshan: !!msg['gangzimo'] });
        } else if (msg['dapai']) {
            const d = msg['dapai'] as DapaiMsg;
            this.events.push({ type: 'discard', player: this.idOf(d.l), tile: d.p.slice(0, 2), tsumogiri: d.p.includes('_'), riichi: d.p.includes('*') });
        } else if (msg['fulou']) {
            const f = msg['fulou'] as FulouMsg;
            this.events.push({ type: 'call', player: this.idOf(f.l), meld: parseMeld(f.m, this.idOf(f.l)) });
        } else if (msg['gang']) {
            const g = msg['gang'] as GangMsg;
            this.events.push({ type: 'kan', player: this.idOf(g.l), meld: parseMeld(g.m, this.idOf(g.l)) });
        } else if (msg['kaigang']) {
            this.events.push({ type: 'dora', indicator: (msg['kaigang'] as { baopai: string }).baopai });
        }
    }

    override action_kaiju(): void { this._callback?.(); }

    override action_qipai(q: QipaiMsg): void {
        const dealer = this.idOf(0);
        this.hand = { index: this.handIndex++, zhuangfeng: q.zhuangfeng, jushu: q.jushu, changbang: q.changbang, lizhibang: q.lizhibang, dealer };
        this.events.push({ type: 'deal', index: this.hand.index, round: roundLabel(q.zhuangfeng, q.jushu), dealer, changbang: q.changbang, lizhibang: q.lizhibang, dora: q.baopai });
        this._callback?.();
    }

    override action_zimo(zimo: ZimoMsg): void {
        if (zimo.l !== this._menfeng) return this._callback?.();
        const g = this.game;
        const list: MahjongChoice[] = [];
        if (g.allow_hule()) list.push({ type: 'tsumo' });
        const lizhi = g.allow_lizhi();
        if (Array.isArray(lizhi)) for (const tile of lizhi) list.push({ type: 'discard', tile, riichi: true });
        for (const tile of g.get_dapai()) list.push({ type: 'discard', tile });
        for (const meld of g.get_gang_mianzi() ?? []) list.push({ type: 'kan', meld });
        if (g.allow_pingju()) list.push({ type: 'kyuushu' });
        this.wait('turn', list);
    }

    override action_dapai(dapai: DapaiMsg): void {
        if (dapai.l === this._menfeng) return this._callback?.();
        const g = this.game;
        const l = this.seat;
        const list: MahjongChoice[] = [];
        if (g.allow_hule(l)) list.push({ type: 'ron' });
        for (const meld of g.get_peng_mianzi(l) ?? []) list.push({ type: 'pon', meld });
        for (const meld of g.get_gang_mianzi(l) ?? []) list.push({ type: 'minkan', meld });
        for (const meld of g.get_chi_mianzi(l) ?? []) list.push({ type: 'chi', meld });
        if (!list.length) return this._callback?.();
        list.push({ type: 'pass' });
        this.wait('react', list);
    }

    override action_fulou(fulou: FulouMsg): void {
        if (fulou.l !== this._menfeng || /^[mpsz]\d{4}/.test(fulou.m)) return this._callback?.();
        this.wait('afterCall', this.game.get_dapai().map((tile) => ({ type: 'discard', tile })));
    }

    override action_gang(gang: GangMsg): void {
        // 暗杠 Game 不给抢（reply_gang 直接岭上摸牌），只有加杠可能抢杠
        if (gang.l === this._menfeng || /^[mpsz]\d{4}$/.test(gang.m)) return this._callback?.();
        if (!this.game.allow_hule(this.seat)) return this._callback?.();
        this.wait('react', [{ type: 'ron' }, { type: 'pass' }]);
    }

    override action_hule(hule: HuleMsg): void {
        const m = this.game.model;
        const winner = this.idOf(hule.l);
        const before = m.defen.concat();
        const delta = this.byId(hule.fenpei);
        const yaku: YakuItem[] = hule.hupai.map((h) => {
            const yakuman = typeof h.fanshu === 'string' ? h.fanshu.length : 0;
            return { name: yakuZh(h.name), raw: h.name, fan: yakuman ? 0 : Number(h.fanshu), yakuman };
        });
        const result: MahjongHandResult = {
            ...this.handBase(),
            kind: hule.baojia == null ? 'tsumo' : 'ron',
            winner,
            loser: hule.baojia == null ? null : this.idOf(hule.baojia),
            drawName: null,
            tenpai: [],
            yaku,
            fan: hule.fanshu ?? 0,
            fu: hule.fu ?? 0,
            yakuman: hule.damanguan ?? 0,
            points: hule.defen,
            hand: hule.shoupai,
            delta,
            scoresBefore: before,
            scoresAfter: before.map((s, id) => s + (delta[id] ?? 0)),
        };
        this.hands.push(result);
        this.events.push({ type: 'hule', result });
        this.wait('handEnd', [{ type: 'next' }]);
    }

    override action_pingju(pingju: PingjuMsg): void {
        const before = this.game.model.defen.concat();
        const delta = this.byId(pingju.fenpei);
        const tenpai = pingju.shoupai.flatMap((s, l) => (s ? [this.idOf(l)] : []));
        const result: MahjongHandResult = {
            ...this.handBase(),
            kind: 'draw', winner: null, loser: null,
            drawName: pingjuZh(pingju.name),
            tenpai,
            yaku: [], fan: 0, fu: 0, yakuman: 0, points: 0, hand: null,
            delta,
            scoresBefore: before,
            scoresAfter: before.map((s, id) => s + (delta[id] ?? 0)),
        };
        this.hands.push(result);
        this.events.push({ type: 'pingju', result });
        this.wait('handEnd', [{ type: 'next' }]);
    }

    override action_jieju(paipu: Paipu): void {
        this.final = {
            scores: paipu.defen.concat(),
            ranks: paipu.rank.concat(),
            points: paipu.point.map(Number),
            hands: this.hands.concat(),
        };
        this.events.push({ type: 'end', final: this.final });
        this._callback?.();
    }

    private handBase() {
        const h = this.hand!;
        return { index: h.index, round: roundLabel(h.zhuangfeng, h.jushu), zhuangfeng: h.zhuangfeng, jushu: h.jushu, changbang: h.changbang, lizhibang: h.lizhibang, dealer: h.dealer };
    }

    /** 座次下标的数组 → 玩家 id 下标 */
    private byId(bySeat: number[]): number[] {
        const out = [0, 0, 0, 0];
        bySeat.forEach((v, l) => { out[this.idOf(l)] = v; });
        return out;
    }
}

// ───────────── 引擎 ─────────────

const MAX_STEPS = 100000;

export function normalizeMahjongOptions(opts?: MahjongOptions): Required<MahjongOptions> {
    return { dealer: opts?.dealer === 'random' ? 'random' : 'self' };
}

/** 一局东风战（場数=1），其余沿用 majiang-core 默认规则（赤宝牌各一、食断、击飞、西入等）。 */
export function mahjongRule(): Rule {
    return Majiang.rule({ '場数': 1 });
}

class Engine implements MahjongEngine {
    readonly seed: number;
    readonly opts: Required<MahjongOptions>;
    readonly choices: MahjongChoice[] = [];
    private readonly game: Game;
    private readonly human: HumanSeat;

    constructor(seed: number, opts?: MahjongOptions) {
        this.seed = seed >>> 0;
        this.opts = normalizeMahjongOptions(opts);
        const rand = seededRandom(this.seed);
        const rule = mahjongRule();
        this.human = new HumanSeat();
        const game = new Majiang.Game([this.human, new AI(), new AI(), new AI()], undefined, rule, 'ST-GaL');
        this.game = game;
        this.human.game = game;
        const qipai = game.qipai.bind(game);
        game.qipai = () => qipai(new SeededShan(rule, shuffledWall(rule, rand)));
        game._sync = true;
        game.kaiju(this.opts.dealer === 'random' ? Math.floor(rand() * 4) : 0);
        this.advance();
    }

    get events(): readonly MahjongEvent[] { return this.human.events; }
    get finished(): boolean { return this.human.final != null; }

    /** 不断调用 Game.reply_xxx，直到玩家需要决定或终局。 */
    private advance(): void {
        const g = this.game;
        for (let step = 0; step < MAX_STEPS; step++) {
            if (this.human.pending || this.human.final) return;
            switch (g._status) {
                case 'kaiju': g.reply_kaiju(); break;
                case 'qipai': g.reply_qipai(); break;
                case 'zimo': case 'gangzimo': g.reply_zimo(); break;
                case 'dapai': g.reply_dapai(); break;
                case 'fulou': g.reply_fulou(); break;
                case 'gang': g.reply_gang(); break;
                case 'hule': g.reply_hule(); break;
                case 'pingju': g.reply_pingju(); break;
                default: throw new Error(`麻将引擎停在未知状态：${g._status}`);
            }
        }
        throw new Error('麻将引擎推进步数超限');
    }

    pendingChoices(): MahjongChoice[] {
        return this.human.pending ? this.human.pending.choices.map((c) => ({ ...c })) : [];
    }

    act(choice: MahjongChoice): MahjongEvent[] {
        const pending = this.human.pending;
        if (!pending) throw new Error(this.finished ? '对局已结束' : '现在不需要玩家决定');
        const key = choiceKey(choice);
        const hit = pending.choices.find((c) => choiceKey(c) === key);
        if (!hit) throw new Error(`不可用的选择：${key}`);
        const from = this.human.events.length;
        this.human.pending = null;
        this.choices.push({ ...hit });
        pending.reply(toReply(hit));
        this.advance();
        return this.human.events.slice(from);
    }

    view(): MahjongView {
        const m = this.game.model;
        const pending = this.human.pending;
        const seats = PLAYER_IDS.map((id): MahjongPlayerView => {
            const l = m.player_id.indexOf(id);
            const sp = m.shoupai[l];
            const he = m.he[l];
            const [hand, drawn] = sp && id === 0 ? handTiles(sp) : [null, null];
            return {
                id,
                seatWind: l,
                score: m.defen[id] ?? 0,
                riichi: sp?.lizhi ?? false,
                handCount: sp ? handCount(sp) : 0,
                hand,
                drawn,
                melds: (sp?._fulou ?? []).map((code) => parseMeld(code, id)),
                river: (he?._pai ?? []).map(parseRiver),
            };
        });
        const dapai = this.game._dapai;
        const lunban = m.lunban;
        return {
            phase: this.finished ? 'gameEnd' : pending?.kind === 'handEnd' ? 'handEnd' : 'playing',
            pending: pending?.kind ?? null,
            round: {
                label: roundLabel(m.zhuangfeng, m.jushu),
                zhuangfeng: m.zhuangfeng,
                jushu: m.jushu,
                changbang: m.changbang,
                lizhibang: m.lizhibang,
                remaining: m.shan ? m.shan.paishu : 0,
            },
            dealer: asId(m.player_id[0] ?? 0),
            turn: lunban >= 0 ? asId(m.player_id[lunban] ?? 0) : null,
            doraIndicators: m.shan ? m.shan.baopai.concat() : [],
            lastDiscard: dapai && lunban >= 0 ? { player: asId(m.player_id[lunban] ?? 0), tile: dapai.slice(0, 2) } : null,
            players: seats as MahjongView['players'],
        };
    }

    hands(): MahjongHandResult[] { return this.human.hands.concat(); }
    lastHand(): MahjongHandResult | null { return this.human.hands[this.human.hands.length - 1] ?? null; }
    final(): MahjongFinalResult | null { return this.human.final; }
    save(): MahjongSave { return { seed: this.seed, opts: { ...this.opts }, choices: this.choices.map((c) => ({ ...c })) }; }
}

/** 开一场东风战。同一 seed + opts 得到同一副牌山序列与同样的 AI 行为。 */
export function createMahjong(seed: number, opts?: MahjongOptions): MahjongEngine {
    return new Engine(seed, opts);
}

/** 按记录的选择回放；任一步不合法会抛错（说明存档与当前引擎版本不符）。 */
export function replayMahjong(seed: number, opts: MahjongOptions | undefined, choices: readonly MahjongChoice[]): MahjongEngine {
    const engine = new Engine(seed, opts);
    for (const c of choices) engine.act(c);
    return engine;
}
