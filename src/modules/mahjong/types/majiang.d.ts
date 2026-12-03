// @kobalab/majiang-core / @kobalab/majiang-ai（MIT，Satoshi Kobayashi）没有自带类型。
// 这里只声明 engine.ts 实际用到的最小面；以下划线开头的是库内部字段，库升级时需复核。

declare module '@kobalab/majiang-core' {
    export type Rule = Record<string, unknown>;

    /** 打出/鸣牌/和了等消息的应答；空对象或 undefined 表示“跳过”。 */
    export interface Reply {
        dapai?: string;
        hule?: string;
        daopai?: string;
        gang?: string;
        fulou?: string;
    }

    export interface HupaiEntry {
        name: string;
        /** 番数；役满为 '*'（单倍）或 '**'（双倍）。 */
        fanshu: number | string;
        baojia?: number;
    }

    export interface KaijuMsg { id: number; rule: Rule; title: string; player: string[]; qijia: number }
    export interface QipaiMsg {
        zhuangfeng: number; jushu: number; changbang: number; lizhibang: number;
        defen: number[]; baopai: string; shoupai: string[];
    }
    export interface ZimoMsg { l: number; p: string }
    export interface DapaiMsg { l: number; p: string }
    export interface FulouMsg { l: number; m: string }
    export interface GangMsg { l: number; m: string }
    export interface HuleMsg {
        l: number; shoupai: string; baojia: number | null; fubaopai: string[] | null;
        fu?: number; fanshu?: number; damanguan?: number; defen: number;
        hupai: HupaiEntry[]; fenpei: number[];
    }
    export interface PingjuMsg { name: string; shoupai: string[]; fenpei: number[] }
    export interface Paipu {
        title: string; player: string[]; qijia: number; log: unknown[][];
        defen: number[]; point: string[]; rank: number[];
    }

    export interface Bingpai { _: number; m: number[]; p: number[]; s: number[]; z: number[] }

    export class Shoupai {
        constructor(qipai?: string[]);
        static fromString(paistr?: string): Shoupai;
        _bingpai: Bingpai;
        _fulou: string[];
        _zimo: string | null;
        _lizhi: boolean;
        readonly lizhi: boolean;
        readonly menqian: boolean;
        toString(): string;
        clone(): Shoupai;
    }

    export class He {
        _pai: string[];
        find(p: string): boolean | undefined;
    }

    export class Shan {
        constructor(rule: Rule);
        _pai: string[];
        _baopai: string[];
        _fubaopai: string[] | null;
        readonly paishu: number;
        readonly baopai: string[];
        readonly fubaopai: string[] | null;
    }

    export interface GameModel {
        qijia: number; zhuangfeng: number; jushu: number; changbang: number; lizhibang: number;
        /** 以玩家 id 为下标。 */
        defen: number[];
        shan: Shan;
        /** 以本局座次 l（0=庄家）为下标。 */
        shoupai: Shoupai[];
        he: He[];
        /** player_id[l] = 坐在座次 l 的玩家 id。 */
        player_id: number[];
        lunban: number;
    }

    export interface BoardModel {
        qijia: number; zhuangfeng: number; jushu: number; lunban: number;
        defen: number[]; shoupai: Shoupai[]; player_id: number[];
        shan: { paishu: number; baopai: string[] };
    }

    export class Player {
        constructor();
        _model: BoardModel;
        _id: number;
        _menfeng: number;
        _rule: Rule;
        _callback?: (reply?: Reply) => void;
        readonly shoupai: Shoupai;
        action(msg: object, callback?: (reply?: Reply) => void): void;
        action_kaiju(kaiju: KaijuMsg): void;
        action_qipai(qipai: QipaiMsg): void;
        action_zimo(zimo: ZimoMsg, gangzimo?: boolean): void;
        action_dapai(dapai: DapaiMsg): void;
        action_fulou(fulou: FulouMsg): void;
        action_gang(gang: GangMsg): void;
        action_hule(hule: HuleMsg): void;
        action_pingju(pingju: PingjuMsg): void;
        action_jieju(paipu: Paipu): void;
        get_dapai(shoupai: Shoupai): string[];
        get_chi_mianzi(shoupai: Shoupai, p: string): string[];
        get_peng_mianzi(shoupai: Shoupai, p: string): string[];
        get_gang_mianzi(shoupai: Shoupai, p?: string | null): string[];
        allow_lizhi(shoupai: Shoupai, p?: string): string[] | boolean;
        allow_hule(shoupai: Shoupai, p?: string | null, hupai?: boolean): boolean;
        allow_pingju(shoupai: Shoupai): boolean;
    }

    export class Game {
        constructor(players: Player[], callback?: (paipu: Paipu) => void, rule?: Rule, title?: string);
        readonly model: GameModel;
        _sync: boolean;
        _status: string;
        _dapai: string | null;
        _gang: string | null;
        kaiju(qijia?: number): void;
        qipai(shan?: Shan): void;
        reply_kaiju(): void;
        reply_qipai(): void;
        reply_zimo(): void;
        reply_dapai(): void;
        reply_fulou(): void;
        reply_gang(): void;
        reply_hule(): void;
        reply_pingju(): void;
        // 以下是 Game 自己校验应答用的判定；参数 l 为座次（0=庄家），省略时指当前轮到的人。
        get_dapai(): string[];
        get_chi_mianzi(l: number): string[] | null;
        get_peng_mianzi(l: number): string[] | null;
        get_gang_mianzi(l?: number): string[] | null;
        allow_lizhi(p?: string): string[] | boolean;
        allow_hule(l?: number): boolean;
        allow_pingju(): boolean;
    }

    export interface MajiangUtil {
        xiangting(shoupai: Shoupai): number;
        tingpai(shoupai: Shoupai): string[];
    }

    const Majiang: {
        rule(param?: Rule): Rule;
        Shoupai: typeof Shoupai;
        Shan: typeof Shan;
        He: typeof He;
        Game: typeof Game;
        Player: typeof Player;
        Util: MajiangUtil;
    };
    export default Majiang;
}

declare module '@kobalab/majiang-ai' {
    import { Player } from '@kobalab/majiang-core';
    export default class AI extends Player {}
}
