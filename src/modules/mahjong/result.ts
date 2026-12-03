// 麻将结果标签：会被带进下一条用户消息，让角色知道这局打得怎样。
// 只依赖类型与中文名表，不会把 majiang 库拉进来。
//
// 一局：[igs-mahjong-result:局名|和法|役或听牌|自家点数变化]
//   例：[igs-mahjong-result:东一局|自摸|立直·断幺九|+3900]
//       [igs-mahjong-result:东二局1本场|上家荣和·自家放铳|役牌 中·宝牌2|-2900]
//       [igs-mahjong-result:东三局|荒牌流局|自家听牌|+1500]
// 整场：[igs-mahjong-final:东风战|第N位|自家X·下家X·对家X·上家X]
//   例：[igs-mahjong-final:东风战|第1位|自家35800·下家24000·对家21000·上家19200]
import type { MahjongFinalResult, MahjongHandResult } from './engine';
import { REL_ZH } from './names';

const clean = (s: string): string => s.replace(/[|[\]【】]/g, ' ').trim();

export function signed(n: number): string {
    return n > 0 ? `+${n}` : n < 0 ? `${n}` : '±0';
}

export function handRoundText(r: Pick<MahjongHandResult, 'round' | 'changbang'>): string {
    return r.changbang > 0 ? `${r.round}${r.changbang}本场` : r.round;
}

/** 和法：自家和了写“自摸/荣和”，别家写“下家自摸”；荣和附放铳者。流局写流局名。 */
export function handMethodText(r: MahjongHandResult): string {
    if (r.kind === 'draw') return r.drawName ?? '流局';
    const who = r.winner === 0 ? '' : REL_ZH[r.winner ?? 0];
    if (r.kind === 'tsumo') return `${who}自摸`;
    return `${who}荣和${r.loser != null ? `·${REL_ZH[r.loser]}放铳` : ''}`;
}

/** 役：中文役名用“·”连接，宝牌类带张数；流局时写自家是否听牌。 */
export function handYakuText(r: MahjongHandResult): string {
    if (r.kind === 'draw') {
        if (r.drawName === '荒牌流局') return r.tenpai.includes(0) ? '自家听牌' : '自家未听';
        return '-';
    }
    const parts = r.yaku.map((y) => (/宝牌$/.test(y.name) ? `${y.name}${y.fan}` : y.name));
    return parts.length ? parts.join('·') : '-';
}

export function formatHandResultTag(r: MahjongHandResult): string {
    const fields = [handRoundText(r), handMethodText(r), handYakuText(r), signed(r.delta[0] ?? 0)];
    return `[igs-mahjong-result:${fields.map(clean).join('|')}]`;
}

export function formatFinalResultTag(f: MahjongFinalResult): string {
    const scores = REL_ZH.map((rel, id) => `${rel}${f.scores[id] ?? 0}`).join('·');
    return `[igs-mahjong-final:东风战|第${f.ranks[0] ?? 0}位|${scores}]`;
}

/** 一局可能有多家和了（双响），每家一条标签。 */
export function formatHandTags(results: readonly MahjongHandResult[]): string {
    return results.map(formatHandResultTag).join('\n');
}

export interface ParsedMahjongTag {
    kind: 'result' | 'final';
    fields: string[];
}

/** 从文本里取出全部麻将标签（供后续把标签带进用户消息/做展示时复用）。 */
export function parseMahjongTags(text: string): ParsedMahjongTag[] {
    const out: ParsedMahjongTag[] = [];
    for (const m of text.matchAll(/\[igs-mahjong-(result|final):([^\]]*)\]/g)) {
        out.push({ kind: m[1] as 'result' | 'final', fields: (m[2] ?? '').split('|') });
    }
    return out;
}
