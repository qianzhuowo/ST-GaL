import { describe, expect, it } from 'vitest';
import { zipSync } from 'fflate';
import { DEFAULT_MOOD_GROUPS } from '@/assets/mood-groups';
import {
    DEFAULT_RUNTIME,
    checkLive2dPackage,
    moodsText,
    normalizeLive2dSettings,
    parseMoodsText,
    referencedFiles,
    resolveAction,
    safePath,
} from '@/modules/live2d/model';
import { normalizeSettings } from '@/host/settings';

const enc = (s: string) => new TextEncoder().encode(s);
const model3 = {
    Version: 3,
    FileReferences: {
        Moc: 'haru.moc3',
        Textures: ['tex/t0.png'],
        Physics: 'haru.physics3.json',
        Expressions: [{ Name: 'smile', File: 'exp/smile.exp3.json' }],
        Motions: { Idle: [{ File: 'motion/idle.motion3.json' }], Tap: [{ File: 'motion/tap.motion3.json', Sound: 'snd/a.wav' }] },
    },
};
const files = (extra: Record<string, string> = {}) => [
    { name: 'runtime/haru.model3.json', bytes: enc(JSON.stringify(model3)) },
    ...['haru.moc3', 'tex/t0.png', 'haru.physics3.json', 'exp/smile.exp3.json', 'motion/idle.motion3.json', 'motion/tap.motion3.json', 'snd/a.wav']
        .map((p) => ({ name: `runtime/${p}`, bytes: enc('x') })),
    { name: 'runtime/readme.txt', bytes: enc('unused') },
    ...Object.entries(extra).map(([name, s]) => ({ name, bytes: enc(s) })),
];

describe('模型包校验', () => {
    it('找到 model3.json，只保留被引用的文件，列出表情与动作组', () => {
        const r = checkLive2dPackage(files());
        expect(r.entry).toBe('runtime/haru.model3.json');
        expect(Object.keys(r.files).sort()).not.toContain('runtime/readme.txt');
        expect(Object.keys(r.files).length).toBe(8);
        expect(r.expressions).toEqual(['smile']);
        expect(r.motions).toEqual(['Idle', 'Tap']);
    });

    it('fflate 压缩的 zip 解开后可校验', async () => {
        const { unzipSync } = await import('fflate');
        const zip = zipSync(Object.fromEntries(files().map((f) => [f.name, f.bytes])));
        const entries = Object.entries(unzipSync(zip)).map(([name, bytes]) => ({ name, bytes }));
        expect(checkLive2dPackage(entries).entry).toBe('runtime/haru.model3.json');
    });

    it('缺文件、不安全路径、Cubism 2、坏 JSON 给出中文错误', () => {
        expect(() => checkLive2dPackage(files().filter((f) => !f.name.endsWith('t0.png')))).toThrow('缺少模型文件：runtime/tex/t0.png');
        expect(() => checkLive2dPackage([...files(), { name: '../evil.js', bytes: enc('') }])).toThrow('路径不安全');
        expect(() => checkLive2dPackage([{ name: 'a/model.json', bytes: enc('{}') }, { name: 'a/a.moc', bytes: enc('') }])).toThrow('Cubism 2');
        expect(() => checkLive2dPackage([{ name: 'a.model3.json', bytes: enc('{') }])).toThrow('不是合法 JSON');
        expect(() => checkLive2dPackage([{ name: 'x.txt', bytes: enc('') }])).toThrow('没有 model3.json');
    });

    it('路径规范化与引用解析', () => {
        expect(safePath('a\\b/./c.png')).toBe('a/b/c.png');
        expect(safePath('/etc/x')).toBeNull();
        expect(safePath('C:/x')).toBeNull();
        expect(referencedFiles('m/a.model3.json', { FileReferences: { Moc: 'a.moc3', Textures: ['t\\0.png'] } })).toEqual(['m/a.moc3', 'm/t/0.png']);
    });
});

describe('表情 → 动作', () => {
    const binding = {
        modelId: 'm',
        scale: 100,
        posX: 50,
        posY: 100,
        moods: parseMoodsText('微笑=expression:smile\n默认=motion:Idle:0\n生气=motion:Tap:1,expression:angry'),
    };

    it('解析与回写映射文本', () => {
        expect(binding.moods['生气']).toEqual({ expression: 'angry', motion: 'Tap', index: 1 });
        expect(parseMoodsText(moodsText(binding.moods))).toEqual(binding.moods);
        expect(parseMoodsText('坏行\n=expression:x\n空=motion:')).toEqual({});
    });

    it('精确 → 情绪组 → * → 默认', () => {
        expect(resolveAction(binding, '微笑', DEFAULT_MOOD_GROUPS)).toEqual({ expression: 'smile' });
        expect(resolveAction(binding, '不存在的表情', DEFAULT_MOOD_GROUPS)).toEqual({ motion: 'Idle', index: 0 });
        expect(resolveAction({ ...binding, moods: { '*': { expression: 'any' }, 默认: { expression: 'def' } } }, 'x', DEFAULT_MOOD_GROUPS)).toEqual({ expression: 'any' });
        expect(resolveAction({ ...binding, moods: {} }, 'x', DEFAULT_MOOD_GROUPS)).toEqual({});
        const group = DEFAULT_MOOD_GROUPS.find((g) => g.words.length)!;
        const grouped = { ...binding, moods: { [group.label]: { expression: 'grouped' } } };
        expect(resolveAction(grouped, group.words[0]!, DEFAULT_MOOD_GROUPS)).toEqual({ expression: 'grouped' });
    });
});

describe('设置', () => {
    it('缺省运行库地址；非 http 地址退回默认；坏绑定丢弃并夹紧', () => {
        expect(normalizeSettings({}).live2d).toEqual({ runtime: DEFAULT_RUNTIME, bindings: {} });
        const s = normalizeLive2dSettings({
            runtime: { core: 'javascript:alert(1)', pixi: 'https://example.invalid/pixi.js' },
            bindings: { 甲: { modelId: 'm', scale: 9999, moods: { a: { expression: 'x' }, b: {} } }, 乙: { modelId: '' } },
        });
        expect(s.runtime.core).toBe(DEFAULT_RUNTIME.core);
        expect(s.runtime.pixi).toBe('https://example.invalid/pixi.js');
        expect(Object.keys(s.bindings)).toEqual(['甲']);
        expect(s.bindings['甲']).toEqual({ modelId: 'm', moods: { a: { expression: 'x' } }, scale: 300, posX: 50, posY: 100 });
    });
});
