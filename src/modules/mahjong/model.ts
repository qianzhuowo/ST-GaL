// 模块 11「立直麻将」的接入逻辑（纯函数，不引用 majiang 库）：存档形状、结算推导、写进输入框的结果、注入文本。
// 结算的权威记录是下一条用户消息里的 [igs-mahjong-final:...]：删掉那条消息就回到「可重打」。
import type { MahjongChoice, MahjongFinalResult, MahjongHandResult, MahjongSave } from '@/modules/mahjong/engine';
import { formatFinalResultTag, formatHandResultTag } from '@/modules/mahjong/result';

export const MAHJONG_PROMPT_KEY = 'ST-GaL-mahjong';
/** 规则或库升级导致旧存档回放不一致时改这个号 */
export const MAHJONG_SAVE_VERSION = 1;

export interface MahjongSession extends MahjongSave {
    version: number;
    /** 整场已结束（卡片读状态不必回放） */
    done?: boolean;
    /** 进度或顺位文本 */
    note?: string;
}

export interface MahjongStore {
    sessions: Record<string, MahjongSession>;
}

export function normalizeMahjongStore(raw: unknown): MahjongStore {
    const sessions: Record<string, MahjongSession> = {};
    const src = (raw as { sessions?: unknown } | null)?.sessions;
    if (src && typeof src === 'object') {
        for (const [key, v] of Object.entries(src as Record<string, any>)) {
            if (v && Number.isInteger(v.seed) && Array.isArray(v.choices)) {
                sessions[key] = {
                    version: Number(v.version) || 0,
                    seed: v.seed,
                    opts: { dealer: v.opts?.dealer === 'random' ? 'random' : 'self' },
                    choices: v.choices as MahjongChoice[],
                    done: v.done === true || undefined,
                    note: typeof v.note === 'string' ? v.note.slice(0, 40) : undefined,
                };
            }
        }
    }
    return { sessions };
}

/** 一局麻将的身份：楼层 + 当前回复（一条回复里只认第一个开局标签） */
export const mahjongKey = (floor: number, swipe: number): string => `${floor}:${swipe}`;

export function pruneMahjong(store: MahjongStore, floorCount: number): boolean {
    let changed = false;
    for (const key of Object.keys(store.sessions)) {
        if (Number(key.split(':')[0]) >= floorCount) {
            delete store.sessions[key];
            changed = true;
        }
    }
    return changed;
}

const FINAL_RE = /\[\s*igs\s*-?\s*mahjong-final\s*[:：]([^\]]*)\]/i;

/** 开局楼层之后第一条带整场结果的用户消息里的顺位文本（如「第1位」）；没有则 null */
export function settledRank(floors: ReadonlyArray<{ floor: number; isUser: boolean; text: string }>, floor: number): string | null {
    for (const f of floors) {
        if (f.floor <= floor || !f.isUser) continue;
        const m = FINAL_RE.exec(f.text);
        if (m) return (m[1] ?? '').split(/[|｜]/)[1]?.trim() || '已结束';
    }
    return null;
}

/** 写进下一条用户消息：整场总结 + 自家和了或放铳的各局（别家之间的局只记在总结里，免得太长） */
export function mahjongMessage(final: MahjongFinalResult, hands: readonly MahjongHandResult[]): string {
    const mine = hands.filter((h) => h.winner === 0 || h.loser === 0 || (h.kind === 'draw' && h.delta[0] !== 0));
    return [formatFinalResultTag(final), ...mine.map(formatHandResultTag)].join('\n');
}

/** 对手显示名：标签给的名字优先，缺的用 下家/对家/上家 */
export function seatNames(opponents: readonly string[], self: string): [string, string, string, string] {
    const rel = ['下家', '对家', '上家'];
    return [self || '自家', ...rel.map((r, i) => opponents[i]?.trim() || r)] as [string, string, string, string];
}

export function buildMahjongPrompt(): string {
    return [
        '[ST-GaL 麻将]',
        '剧情里角色们坐下来打立直麻将时，可在正文写 [igs-mahjong:对手A|对手B|对手C]（三位对手的名字，按用户的下家、对家、上家顺序），写完停在开局前；牌局由用户亲自打，不要描写牌局过程或结果。',
        '用户打完会在消息里附 [igs-mahjong-final:东风战|第N位|各家点数] 和自己参与的各局 [igs-mahjong-result:局|和法|役|点数变化]，请据此续写赛后反应。',
    ].join('\n');
}
