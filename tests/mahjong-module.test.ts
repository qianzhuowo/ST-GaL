import { describe, expect, it } from 'vitest';
import { enableDirective, parseEvents, registerStrippedDirective, unregisterStrippedDirective } from '@/parse/directive-tags';
import {
    MAHJONG_SAVE_VERSION,
    buildMahjongPrompt,
    mahjongKey,
    mahjongMessage,
    normalizeMahjongStore,
    pruneMahjong,
    seatNames,
    settledRank,
} from '@/modules/mahjong/model';
import type { MahjongFinalResult, MahjongHandResult } from '@/modules/mahjong/engine';

const hand = (over: Partial<MahjongHandResult>): MahjongHandResult => ({
    index: 0, round: '东一局', zhuangfeng: 0, jushu: 0, changbang: 0, lizhibang: 0, dealer: 0,
    kind: 'tsumo', winner: 0, loser: null, drawName: null, tenpai: [], yaku: [{ name: '立直', raw: '立直', fan: 1, yakuman: 0 }],
    fan: 1, fu: 30, yakuman: 0, points: 1500, hand: null, delta: [1500, -500, -500, -500], scoresBefore: [25000, 25000, 25000, 25000], scoresAfter: [26500, 24500, 24500, 24500],
    ...over,
});

describe('模块 11 立直麻将接入', () => {
    it('模块开启时解析开局标签，结果标签不进演出', () => {
        enableDirective('mahjong', true);
        registerStrippedDirective('mahjong-final');
        const events = parseEvents('坐下吧。[igs-mahjong:小林|千夏|老板][igs-mahjong-final:东风战|第1位|自家30000·下家25000·对家25000·上家20000]');
        enableDirective('mahjong', false);
        unregisterStrippedDirective('mahjong-final');
        expect(events.filter((e) => e.kind === 'mahjong')).toEqual([{ kind: 'mahjong', opponents: ['小林', '千夏', '老板'] }]);
        expect(JSON.stringify(events)).not.toContain('mahjong-final');
    });

    it('对手名缺省用下家/对家/上家', () => {
        expect(seatNames(['小林'], '')).toEqual(['自家', '小林', '对家', '上家']);
        expect(seatNames([], '我')).toEqual(['我', '下家', '对家', '上家']);
    });

    it('结算只认开局楼层之后的用户消息', () => {
        const floors = [
            { floor: 0, isUser: false, text: '[igs-mahjong:A|B|C]' },
            { floor: 1, isUser: false, text: '[igs-mahjong-final:东风战|第1位|x]' },
        ];
        expect(settledRank(floors, 0)).toBeNull();
        floors.push({ floor: 2, isUser: true, text: '打完了\n[igs-mahjong-final:东风战|第3位|自家18000·下家30000·对家27000·上家25000]' });
        expect(settledRank(floors, 0)).toBe('第3位');
        expect(settledRank(floors, 2)).toBeNull();
    });

    it('写进输入框的结果：整场总结 + 自家参与的局', () => {
        const hands = [
            hand({}),
            hand({ index: 1, round: '东二局', kind: 'ron', winner: 1, loser: 2, delta: [0, 2000, -2000, 0] }),
            hand({ index: 2, round: '东三局', kind: 'ron', winner: 3, loser: 0, delta: [-3900, 0, 0, 3900] }),
        ];
        const final: MahjongFinalResult = { scores: [22600, 26500, 22500, 28400], ranks: [3, 2, 4, 1], points: [0, 0, 0, 0], hands };
        const text = mahjongMessage(final, hands).split('\n');
        expect(text[0]).toBe('[igs-mahjong-final:东风战|第3位|自家22600·下家26500·对家22500·上家28400]');
        expect(text).toHaveLength(3);
        expect(text[1]).toContain('东一局|自摸|立直|+1500');
        expect(text[2]).toContain('|-3900]');
    });

    it('存档规范化与越界清理', () => {
        const store = normalizeMahjongStore({
            sessions: {
                '2:0': { version: MAHJONG_SAVE_VERSION, seed: 5, opts: { dealer: 'x' }, choices: [{ type: 'pass' }], done: true, note: '第1位' },
                '8:1': { version: 1, seed: 6, choices: [] },
                bad: { seed: 1.5, choices: [] },
            },
        });
        expect(Object.keys(store.sessions)).toEqual(['2:0', '8:1']);
        expect(store.sessions['2:0']).toMatchObject({ opts: { dealer: 'self' }, done: true, note: '第1位' });
        expect(mahjongKey(2, 0)).toBe('2:0');
        expect(pruneMahjong(store, 5)).toBe(true);
        expect(Object.keys(store.sessions)).toEqual(['2:0']);
    });

    it('注入说明', () => {
        expect(buildMahjongPrompt()).toContain('[igs-mahjong:对手A|对手B|对手C]');
    });
});
