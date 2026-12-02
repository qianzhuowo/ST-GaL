import { describe, expect, it } from 'vitest';
import { parseEvents, registerStrippedDirective } from '@/parse/directive-tags';

describe('parseEvents', () => {
    it('解析场景指令', () => {
        expect(parseEvents('[igs-scene:教室|放学后|晴]')).toEqual([
            { kind: 'scene', location: '教室', time: '放学后', weather: '晴' },
        ]);
    });

    it('解析三栏角色台词（无服装栏）', () => {
        expect(parseEvents('[igs-char:小雪|喜悦|今天天气真好！]')).toEqual([
            { kind: 'say', character: '小雪', mood: '喜悦', outfit: '', text: '今天天气真好！' },
        ]);
    });

    it('解析四栏角色台词（含服装栏），台词内多余竖线并回台词', () => {
        expect(parseEvents('[igs-char:小雪|害羞|校服|那个……|其实我|想说]')).toEqual([
            { kind: 'say', character: '小雪', mood: '害羞', outfit: '校服', text: '那个……｜其实我｜想说' },
        ]);
    });

    it('解析独白与旁白混排并保持顺序', () => {
        const events = parseEvents('走廊里空无一人。[igs-thought:小雪|平和|他今天没来。]风吹过窗帘。');
        expect(events).toEqual([
            { kind: 'narration', text: '走廊里空无一人。' },
            { kind: 'thought', character: '小雪', mood: '平和', outfit: '', text: '他今天没来。' },
            { kind: 'narration', text: '风吹过窗帘。' },
        ]);
    });

    it('容错全角括号与全角冒号、igs 后空格', () => {
        expect(parseEvents('【igs-char：小雪|平和|嗯。】')).toEqual([
            { kind: 'say', character: '小雪', mood: '平和', outfit: '', text: '嗯。' },
        ]);
        expect(parseEvents('[igs - scene:街道|夜|雨]')).toEqual([
            { kind: 'scene', location: '街道', time: '夜', weather: '雨' },
        ]);
    });

    it('解析插图指令', () => {
        expect(parseEvents('[igs-img:3]')).toEqual([{ kind: 'image', ref: '3' }]);
    });

    it('栏数不足的 char 按旁白兜底', () => {
        expect(parseEvents('[igs-char:只有名字]')).toEqual([
            { kind: 'narration', text: '只有名字' },
        ]);
    });

    it('流式未闭合的指令也能解析（以行尾收口）', () => {
        expect(parseEvents('[igs-char:小雪|平和|正在说话')).toEqual([
            { kind: 'say', character: '小雪', mood: '平和', outfit: '', text: '正在说话' },
        ]);
    });

    it('模块登记的剥离型指令从正文消失', () => {
        registerStrippedDirective('stat');
        expect(parseEvents('前文[igs-stat:hp|-10]后文')).toEqual([
            { kind: 'narration', text: '前文' },
            { kind: 'narration', text: '后文' },
        ]);
    });
});
