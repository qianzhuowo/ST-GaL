import { describe, expect, it } from 'vitest';
import {
    createMahjong,
    parseMeld,
    replayMahjong,
    shuffledWall,
    seededRandom,
    mahjongRule,
    type MahjongChoice,
    type MahjongEngine,
    type MahjongFinalResult,
    type MahjongHandResult,
} from '@/modules/mahjong/engine';
import { formatFinalResultTag, formatHandResultTag, parseMahjongTags } from '@/modules/mahjong/result';
import { ALL_TILE_CODES, tileSvg } from '@/modules/mahjong/tiles';
import { tileName, yakuZh } from '@/modules/mahjong/names';

type Bot = (choices: MahjongChoice[]) => MahjongChoice;

/** 每次都选第一个选项（会自摸/荣和、能鸣就鸣，用来覆盖鸣牌路径）。 */
const firstBot: Bot = (c) => c[0]!;

/** 最安全：能和就和；别人打牌一律跳过；自家回合摸切。 */
const safeBot: Bot = (c) =>
    c.find((x) => x.type === 'tsumo' || x.type === 'ron')
    ?? c.find((x) => x.type === 'pass')
    ?? c.find((x) => x.type === 'discard' && !x.riichi && x.tile.endsWith('_'))
    ?? c.find((x) => x.type === 'discard' && !x.riichi)
    ?? c[0]!;

const TOTAL = 100000;

function playOut(engine: MahjongEngine, bot: Bot, limit = 3000): number {
    let steps = 0;
    while (!engine.finished) {
        if (steps >= limit) throw new Error('步数超限');
        const v = engine.view();
        // 场上点数 + 供托 始终守恒
        expect(v.players.reduce((s, p) => s + p.score, 0) + v.round.lizhibang * 1000).toBe(TOTAL);
        const choices = engine.pendingChoices();
        expect(choices.length).toBeGreaterThan(0);
        engine.act(bot(choices));
        steps++;
    }
    return steps;
}

function checkFinal(engine: MahjongEngine): MahjongFinalResult {
    const final = engine.final()!;
    expect(final).not.toBeNull();
    expect(final.scores.reduce((a, b) => a + b, 0)).toBe(TOTAL);
    expect([...final.ranks].sort()).toEqual([1, 2, 3, 4]);
    expect(engine.pendingChoices()).toEqual([]);
    expect(engine.view().phase).toBe('gameEnd');
    for (const h of final.hands) {
        // 每局点数变化：和了/罚符之和 = 供托收入（和了者拿走场上供托）
        const sum = h.delta.reduce((a, b) => a + b, 0);
        if (h.kind === 'draw') expect(sum).toBe(0);
        else expect(sum % 1000).toBe(0);
    }
    return final;
}

describe('牌山与种子', () => {
    it('同种子同牌山，不同种子不同', () => {
        const rule = mahjongRule();
        const a = shuffledWall(rule, seededRandom(7));
        expect(shuffledWall(rule, seededRandom(7))).toEqual(a);
        expect(shuffledWall(rule, seededRandom(8))).not.toEqual(a);
        expect(a).toHaveLength(136);
        expect(a.filter((p) => p.endsWith('0'))).toHaveLength(3);
    });

    it('同种子开局局面一致', () => {
        const a = createMahjong(123);
        const b = createMahjong(123);
        expect(b.view()).toEqual(a.view());
        expect(b.pendingChoices()).toEqual(a.pendingChoices());
        expect(createMahjong(124).view().players[0].hand).not.toEqual(a.view().players[0].hand);
    });
});

describe('引擎驱动', () => {
    it('开局视图：自家 13/14 张手牌、东一局、他家手牌不可见', () => {
        const e = createMahjong(5);
        const v = e.view();
        expect(v.round.label).toBe('东一局');
        expect(v.dealer).toBe(0);
        const me = v.players[0];
        expect(me.hand!.length + (me.drawn ? 1 : 0)).toBe(me.handCount);
        expect(v.players[1].hand).toBeNull();
        expect(v.doraIndicators).toHaveLength(1);
        expect(e.pendingChoices().length).toBeGreaterThan(0);
    });

    it('不合法选择抛错，且不改变局面', () => {
        const e = createMahjong(9);
        const before = JSON.stringify(e.view());
        expect(() => e.act({ type: 'discard', tile: 'x9' })).toThrow();
        expect(() => e.act({ type: 'next' })).toThrow();
        expect(JSON.stringify(e.view())).toBe(before);
        expect(e.choices).toHaveLength(0);
    });

    it('"选第一个"托管打完整场东风战，有限步结束，点数守恒', () => {
        const e = createMahjong(2026);
        const steps = playOut(e, firstBot);
        expect(steps).toBeGreaterThan(0);
        const final = checkFinal(e);
        expect(final.hands.length).toBeGreaterThanOrEqual(1);
    }, 60000);

    it('"最安全"托管 + 随机起家也能打完', () => {
        const e = createMahjong(77, { dealer: 'random' });
        playOut(e, safeBot);
        checkFinal(e);
        expect(e.hands()[0]!.round).toBe('东一局');
    }, 60000);
});

describe('回放', () => {
    it('中途存档回放出完全相同的局面', () => {
        const e = createMahjong(31337);
        for (let i = 0; i < 80 && !e.finished; i++) e.act(firstBot(e.pendingChoices()));
        const save = JSON.parse(JSON.stringify(e.save())) as ReturnType<MahjongEngine['save']>;
        const r = replayMahjong(save.seed, save.opts, save.choices);
        expect(r.view()).toEqual(e.view());
        expect(r.pendingChoices()).toEqual(e.pendingChoices());
        expect(r.events).toEqual(e.events);
        expect(r.hands()).toEqual(e.hands());
        // 回放后继续打，与原对局后续一致
        while (!e.finished) {
            const c = safeBot(e.pendingChoices());
            e.act(c);
            r.act(c);
        }
        expect(r.final()).toEqual(e.final());
    }, 60000);

    it('整场回放终局一致', () => {
        const e = createMahjong(4242, { dealer: 'random' });
        playOut(e, safeBot);
        const r = replayMahjong(e.seed, e.opts, e.choices);
        expect(r.finished).toBe(true);
        expect(r.final()).toEqual(e.final());
    }, 60000);

    it('篡改的选择序列回放时报错', () => {
        expect(() => replayMahjong(1, {}, [{ type: 'ron' }, { type: 'ron' }])).toThrow();
    });
});

describe('解析工具', () => {
    it('副露解析', () => {
        expect(parseMeld('m1-23', 0)).toMatchObject({ kind: 'chi', from: 3, tiles: [{ tile: 'm1', sideways: true }, { tile: 'm2' }, { tile: 'm3' }] });
        expect(parseMeld('z111=', 1)).toMatchObject({ kind: 'pon', from: 3 });
        expect(parseMeld('p5550+', 2)).toMatchObject({ kind: 'minkan', from: 3 });
        expect(parseMeld('s7777', 0)).toMatchObject({ kind: 'ankan', from: null });
        const kakan = parseMeld('m555+0', 0);
        expect(kakan.kind).toBe('kakan');
        expect(kakan.from).toBe(1);
        expect(kakan.tiles.map((t) => t.sideways)).toEqual([false, false, true, true]);
    });

    it('中文名', () => {
        expect(yakuZh('場風 東')).toBe('场风 东');
        expect(yakuZh('自風 南')).toBe('自风 南');
        expect(yakuZh('断幺九')).toBe('断幺九');
        expect(yakuZh('一盃口')).toBe('一杯口');
        expect(tileName('m0')).toBe('五万（赤）');
        expect(tileName('z6')).toBe('发');
    });
});

const baseHand = (over: Partial<MahjongHandResult>): MahjongHandResult => ({
    index: 0, round: '东一局', zhuangfeng: 0, jushu: 0, changbang: 0, lizhibang: 0, dealer: 0,
    kind: 'tsumo', winner: 0, loser: null, drawName: null, tenpai: [],
    yaku: [], fan: 0, fu: 0, yakuman: 0, points: 0, hand: null,
    delta: [0, 0, 0, 0], scoresBefore: [25000, 25000, 25000, 25000], scoresAfter: [25000, 25000, 25000, 25000],
    ...over,
});

describe('结果标签', () => {
    it('自摸', () => {
        const r = baseHand({
            yaku: [
                { name: '立直', raw: '立直', fan: 1, yakuman: 0 },
                { name: '断幺九', raw: '断幺九', fan: 1, yakuman: 0 },
            ],
            delta: [3900, -1300, -1300, -1300],
        });
        expect(formatHandResultTag(r)).toBe('[igs-mahjong-result:东一局|自摸|立直·断幺九|+3900]');
    });

    it('别家荣和、本场、宝牌张数', () => {
        const r = baseHand({
            round: '东二局', changbang: 1, kind: 'ron', winner: 3, loser: 0,
            yaku: [
                { name: '役牌 中', raw: '翻牌 中', fan: 1, yakuman: 0 },
                { name: '宝牌', raw: 'ドラ', fan: 2, yakuman: 0 },
            ],
            delta: [-4200, 0, 0, 4200],
        });
        expect(formatHandResultTag(r)).toBe('[igs-mahjong-result:东二局1本场|上家荣和·自家放铳|役牌 中·宝牌2|-4200]');
    });

    it('流局', () => {
        const r = baseHand({ kind: 'draw', winner: null, drawName: '荒牌流局', tenpai: [0, 2], delta: [1500, -1500, 1500, -1500] });
        expect(formatHandResultTag(r)).toBe('[igs-mahjong-result:东一局|荒牌流局|自家听牌|+1500]');
        const k = baseHand({ kind: 'draw', winner: null, drawName: '九种九牌' });
        expect(formatHandResultTag(k)).toBe('[igs-mahjong-result:东一局|九种九牌|-|±0]');
    });

    it('整场总结与解析', () => {
        const tag = formatFinalResultTag({ scores: [35800, 24000, 21000, 19200], ranks: [1, 2, 3, 4], points: [0, 0, 0, 0], hands: [] });
        expect(tag).toBe('[igs-mahjong-final:东风战|第1位|自家35800·下家24000·对家21000·上家19200]');
        expect(parseMahjongTags(`前文${tag}后文[igs-mahjong-result:东一局|自摸|立直|+1000]`)).toEqual([
            { kind: 'final', fields: ['东风战', '第1位', '自家35800·下家24000·对家21000·上家19200'] },
            { kind: 'result', fields: ['东一局', '自摸', '立直', '+1000'] },
        ]);
    });

    it('真实对局产生的标签格式合法', () => {
        const e = createMahjong(2026);
        playOut(e, firstBot);
        for (const h of e.hands()) {
            expect(formatHandResultTag(h)).toMatch(/^\[igs-mahjong-result:[东南西北][一二三四]局(\d+本场)?\|[^|\]]+\|[^|\]]+\|(\+\d+|-\d+|±0)\]$/);
        }
        expect(formatFinalResultTag(e.final()!)).toMatch(/^\[igs-mahjong-final:东风战\|第[1-4]位\|自家-?\d+·下家-?\d+·对家-?\d+·上家-?\d+\]$/);
    }, 60000);
});

describe('SVG 牌面', () => {
    it('每种牌（含赤五）和牌背都能生成合法 SVG', () => {
        expect(ALL_TILE_CODES).toHaveLength(37);
        const parser = new DOMParser();
        for (const code of [...ALL_TILE_CODES, 'back']) {
            const svg = tileSvg(code);
            expect(svg.startsWith('<svg')).toBe(true);
            expect(svg.endsWith('</svg>')).toBe(true);
            const doc = parser.parseFromString(svg, 'image/svg+xml');
            expect(doc.querySelector('parsererror')).toBeNull();
            expect(doc.documentElement.childNodes.length).toBeGreaterThan(1);
        }
        expect(tileSvg('m1_*')).toBe(tileSvg('m1'));
        expect(tileSvg('p0')).not.toBe(tileSvg('p5'));
        expect(tileSvg('s5', { frame: false })).not.toContain('#cfc6b0');
        expect(() => tileSvg('z8')).toThrow();
    });
});
