import { describe, expect, it } from 'vitest';
import { normalizeSettings } from '@/host/settings';
import {
    applySpritePreset, castBreathePhase, defaultSpriteSettings, entranceFrames, entranceSide, feetFromAlpha, feetGap, isCalled, leanDeg,
    normalizeSpriteSettings, pageCue, parseWordList, resolveSpriteAction, spritePresetOf, spriteTier, SPRITE_ACTION_DEFAULTS,
    SPRITE_ACTION_KINDS, SPRITE_TIER_FILTER,
} from '@/stage/sprite-direction';

describe('立绘设置与档位', () => {
    it('默认轻量：立绘活动开、情绪动作关、换表情淡化关、贴脚开', () => {
        const s = defaultSpriteSettings();
        expect(spritePresetOf(s)).toBe('light');
        expect(s.motion).toEqual({ breathing: true, castBreathing: true, castLean: true, speakBounce: true, enterExit: true, emotionFade: false });
        expect(s.actions.enabled).toBe(false);
        expect(s.plantFeet).toBe(true);
        expect(normalizeSettings({}).sprite).toEqual(s);
    });

    it('档位只切开关，不动词表与贴脚；单改一项变「自定义」', () => {
        const base = { ...defaultSpriteSettings(), plantFeet: false };
        base.actions.words.hop = ['蹦'];
        expect(spritePresetOf(applySpritePreset(base, 'off'))).toBe('off');
        const rec = applySpritePreset(base, 'recommended');
        expect(spritePresetOf(rec)).toBe('recommended');
        expect(rec.actions.enabled).toBe(true);
        expect(rec.actions.words.hop).toEqual(['蹦']);
        expect(rec.plantFeet).toBe(false);
        expect(applySpritePreset(base, 'full').motion.emotionFade).toBe(true);
        expect(spritePresetOf({ ...rec, motion: { ...rec.motion, castLean: false } })).toBe('custom');
    });

    it('坏值回默认；词表去重去空', () => {
        const s = normalizeSpriteSettings({ motion: { breathing: 'yes', castLean: false }, actions: { enabled: 1, words: { hop: ['a', 'a', ' ', 'b'], nod: 'x' } } });
        expect(s.motion.breathing).toBe(true);
        expect(s.motion.castLean).toBe(false);
        expect(s.actions.enabled).toBe(false);
        expect(s.actions.words.hop).toEqual(['a', 'b']);
        expect(s.actions.words.nod).toEqual([...SPRITE_ACTION_DEFAULTS.nod]);
        expect(parseWordList('开心， 高兴、开心 ;激动')).toEqual(['开心', '高兴', '激动']);
    });
});

describe('亮度分级', () => {
    it('说话人 > 被点名 > 陪衬；点名认别名，单字不算', () => {
        expect(spriteTier('小雪', '小雪', '')).toBe('speaker');
        expect(spriteTier('阿玲', '小雪', '阿玲你来啦')).toBe('called');
        expect(spriteTier('阿玲', '小雪', '玲酱你来啦', ['玲酱'])).toBe('called');
        expect(spriteTier('阿玲', '小雪', '今天好冷')).toBe('cast');
        expect(isCalled('玲你来', ['玲'])).toBe(false);
        // 旁白页：没有说话人，点名照常
        expect(spriteTier('阿玲', null, '阿玲走进教室')).toBe('called');
        expect(spriteTier('小雪', null, '阿玲走进教室')).toBe('cast');
        expect(SPRITE_TIER_FILTER.called).toBe('brightness(0.86) saturate(0.9)');
    });
});

describe('情绪动作', () => {
    const words = defaultSpriteSettings().actions.words;
    it('词表精确命中；不中时按情绪组的组名匹配', () => {
        expect(resolveSpriteAction('开心', words)).toBe('hop');
        expect(resolveSpriteAction('欣喜', words)).toBe('hop'); // 欣喜 → 组「喜悦」→ hop
        expect(resolveSpriteAction('不屑', words)).toBeNull(); // 组「嫌弃」不在任何词表
        expect(resolveSpriteAction('', words)).toBeNull();
        expect(SPRITE_ACTION_KINDS.every((k) => resolveSpriteAction(SPRITE_ACTION_DEFAULTS[k][0]!, words) === k)).toBe(true);
    });

    it('翻页提示：动作优先于轻弹；轻弹只在台词页且不是刚上场；动作关时只轻弹', () => {
        const rec = applySpritePreset(defaultSpriteSettings(), 'recommended');
        const light = defaultSpriteSettings();
        const say = { speaker: '小雪', kind: 'say' as const, mood: '开心', entered: false };
        expect(pageCue(say, rec)).toEqual({ type: 'action', kind: 'hop' });
        expect(pageCue(say, light)).toEqual({ type: 'bounce' });
        expect(pageCue({ ...say, entered: true }, light)).toBeNull();
        expect(pageCue({ ...say, kind: 'thought' }, light)).toBeNull();
        expect(pageCue({ ...say, kind: 'thought' }, rec)).toEqual({ type: 'action', kind: 'hop' });
        expect(pageCue({ ...say, speaker: null }, rec)).toBeNull();
        expect(pageCue(say, applySpritePreset(light, 'off'))).toBeNull();
    });
});

describe('呼吸错相、入场方向、前倾', () => {
    it('同名同相位，范围 4.8～5.8s / 0～2s', () => {
        const a = castBreathePhase('阿玲');
        expect(castBreathePhase('阿玲')).toEqual(a);
        for (const n of ['小雪', '阿玲', '白石纱织', 'Alice']) {
            const p = castBreathePhase(n);
            expect(p.period).toBeGreaterThanOrEqual(4.8);
            expect(p.period).toBeLessThanOrEqual(5.8);
            expect(p.delay).toBeGreaterThanOrEqual(0);
            expect(p.delay).toBeLessThanOrEqual(2);
        }
        expect(castBreathePhase('小雪')).not.toEqual(a);
    });

    it('>55 从右、<45 从左、中间从下', () => {
        expect(entranceSide(78)).toBe(1);
        expect(entranceSide(22)).toBe(-1);
        expect(entranceSide(50)).toBe(0);
        expect(entranceFrames(1, true)).toEqual(['translate(3%,0)', 'translate(0,0)']);
        expect(entranceFrames(0, true)).toEqual(['translate(0,1.6%)', 'translate(0,0)']);
        expect(entranceFrames(-1, false)).toEqual(['translate(0,0)', 'translate(-2.5%,0)']);
    });

    it('陪衬朝说话人倾', () => {
        expect(leanDeg(22, 78)).toBe(0.8);
        expect(leanDeg(78, 22)).toBe(-0.8);
        expect(leanDeg(22, null)).toBe(0);
    });
});

describe('贴脚', () => {
    function img(w: number, h: number, solidRows: number[], perRow = w): Uint8ClampedArray {
        const d = new Uint8ClampedArray(w * h * 4);
        for (const y of solidRows) for (let x = 0; x < perRow; x++) d[(y * w + x) * 4 + 3] = 255;
        return d;
    }
    it('找最下面一行至少 2 个不透明像素', () => {
        expect(feetFromAlpha(img(4, 10, [0, 1, 2, 7]), 4, 10)).toBe(0.8);
        // 最下面一行只有 1 个像素：不算
        expect(feetFromAlpha(img(4, 10, [2, 9], 1), 4, 10)).toBeNull();
        expect(feetFromAlpha(img(4, 10, []), 4, 10)).toBeNull();
        expect(feetFromAlpha(img(4, 10, [9]), 4, 10)).toBe(1);
    });
    it('透明边超过 35% 或无效时不挪', () => {
        expect(feetGap(0.8)).toBe(0.2);
        expect(feetGap(1)).toBe(0);
        expect(feetGap(0.5)).toBe(0);
        expect(feetGap(null)).toBe(0);
    });
});
