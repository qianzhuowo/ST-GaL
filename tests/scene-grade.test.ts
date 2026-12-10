import { describe, expect, it } from 'vitest';
import {
    bgGradeStyle, classifyTime, classifyWeather, defaultGradeSettings, flatTint, isIndoor, normalizeGradeSettings, resolveGrade, spriteFilter,
    type GradeInput,
} from '@/stage/scene-grade';

const on = { ...defaultGradeSettings(), enabled: true };
const input = (over: Partial<GradeInput> = {}): GradeInput => ({ settings: on, time: '', weather: '', location: '', timedBackground: false, ...over });

describe('时段归类', () => {
    it('具体词先于泛化的「夜」「晚」', () => {
        expect(classifyTime('深夜')).toBe('midnight');
        expect(classifyTime('黄昏')).toBe('dusk');
        expect(classifyTime('傍晚时分')).toBe('dusk');
        expect(classifyTime('清晨')).toBe('dawn');
        expect(classifyTime('晚上')).toBe('night');
        expect(classifyTime('下午')).toBe('day');
        expect(classifyTime('放学后')).toBe('dusk');
    });
    it('文字认不出时读钟点；都认不出为 null', () => {
        expect(classifyTime('23:30')).toBe('night');
        expect(classifyTime('3:00')).toBe('midnight');
        expect(classifyTime('7点')).toBe('dawn');
        expect(classifyTime('18时')).toBe('dusk');
        expect(classifyTime('不久之后')).toBeNull();
        expect(classifyTime('')).toBeNull();
    });
});

describe('天气与室内', () => {
    it('种类按表序、程度重先于轻', () => {
        expect(classifyWeather('雨夹雪')).toEqual({ kind: 'snow', level: 'medium' });
        expect(classifyWeather('晴转多云')).toEqual({ kind: 'cloud', level: 'medium' });
        expect(classifyWeather('暴雨')).toEqual({ kind: 'rain', level: 'storm' });
        expect(classifyWeather('毛毛雨')).toEqual({ kind: 'rain', level: 'drizzle' });
        expect(classifyWeather('平常')).toBeNull();
    });
    it('中心语在后：取结束位置最靠后的命中词', () => {
        expect(isIndoor('教室')).toBe(true);
        expect(isIndoor('天台')).toBe(false);
        expect(isIndoor('图书馆门口')).toBe(false);
        expect(isIndoor('山间小屋')).toBe(true);
        expect(isIndoor('')).toBe(false);
    });
});

describe('调色计划', () => {
    it('关闭、认不出、白天无天气时不调色', () => {
        expect(resolveGrade(input({ settings: defaultGradeSettings(), time: '夜' }))).toBeNull();
        expect(resolveGrade(input({ time: '不久之后' }))).toBeNull();
        expect(resolveGrade(input({ time: '中午' }))).toBeNull();
    });
    it('夜晚压暗、立绘幅度小于背景', () => {
        const p = resolveGrade(input({ time: '夜晚', location: '天台' }))!;
        expect(p.time).toBe('night');
        expect(p.bg).toEqual({ c: 0.96, s: 0.72, b: 0.86 });
        expect(p.sprite.b).toBeCloseTo(1 - 0.14 * 0.55 * 1.3, 3);
        expect(p.sprite.b).toBeGreaterThan(p.bg.b);
    });
    it('室内夜色减半；夜间压暗关掉时夜里不调、黄昏照常', () => {
        const out = resolveGrade(input({ time: '深夜', location: '天台' }))!;
        const inside = resolveGrade(input({ time: '深夜', location: '卧室' }))!;
        expect(1 - inside.bg.b).toBeCloseTo((1 - out.bg.b) / 2, 3);
        const noNight = { ...on, night: false };
        expect(resolveGrade(input({ settings: noNight, time: '夜' }))).toBeNull();
        expect(resolveGrade(input({ settings: noNight, time: '黄昏' }))?.time).toBe('dusk');
    });
    it('时段底图只留天气；室内无风；晴只在白天', () => {
        expect(resolveGrade(input({ time: '夜', timedBackground: true }))).toBeNull();
        expect(resolveGrade(input({ time: '夜', weather: '雨', timedBackground: true }))).toMatchObject({ time: null, weather: 'rain' });
        expect(resolveGrade(input({ weather: '大风', location: '教室' }))).toBeNull();
        expect(resolveGrade(input({ time: '夜', weather: '晴', timedBackground: true }))).toBeNull();
        expect(resolveGrade(input({ time: '上午', weather: '晴' }))?.weather).toBe('sun');
    });
    it('强度与截断', () => {
        const strong = resolveGrade(input({ settings: { ...on, strength: 'strong' }, time: '深夜', weather: '暴雨' }))!;
        expect(strong.bg.b).toBe(0.6);
        expect(strong.bg.s).toBe(0.5);
    });
    it('normalize 保留合法值', () => {
        expect(normalizeGradeSettings({ enabled: true, strength: 'x', night: false })).toEqual({ enabled: true, strength: 'medium', night: false });
    });
});

describe('输出', () => {
    it('立绘 filter 链：亮度档在前、环境调色在后，没有计划时只有亮度档', () => {
        const p = resolveGrade(input({ time: '夜' }))!;
        expect(spriteFilter('cast', null)).toBe('brightness(0.72) saturate(0.8)');
        expect(spriteFilter('cast', p)).toBe(`brightness(0.72) saturate(0.8) contrast(${p.sprite.c}) saturate(${p.sprite.s}) brightness(${p.sprite.b})`);
        expect(bgGradeStyle(null)).toEqual({});
        expect(bgGradeStyle(p)['--igs-grade-bg']).toBe('contrast(0.96) saturate(0.72) brightness(0.86)');
    });
    it('普通叠色：白色为透明、深蓝为不透明的蓝', () => {
        expect(flatTint([255, 255, 255])).toBe('rgba(0,0,0,0)');
        const m = flatTint([58, 72, 150]).match(/rgba\((\d+),(\d+),(\d+),([\d.]+)\)/)!;
        expect(Number(m[4])).toBeGreaterThan(0.3);
        expect(Number(m[3])).toBeGreaterThan(Number(m[1]));
    });
});
