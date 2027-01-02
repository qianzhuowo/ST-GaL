import { describe, expect, it } from 'vitest';
import { parseFloor } from '@/parse/directive-tags';
import { buildScript } from '@/stage/script';
import {
    EDGE, MIN_HEIGHT, MIN_WIDTH, clampRect, defaultRect, embedFloorIndex, initialRect, loadWindowRect, moveRect, normalizeWindowMode, resizeRect, saveWindowRect,
} from '@/ui/window/model';
import { autoLogActive, batchEnd, batchStartOf, logRows, nameHue, nextBatchTarget, prevBatchTarget } from '@/reading/log-batch';
import { createReaderStore } from '@/ui/reader-store';
import { defaultSettings, normalizeSettings } from '@/host/settings';
import type { Host } from '@/host/context';

const view = { left: 0, top: 0, width: 1280, height: 800 };

describe('演出窗口', () => {
    it('默认：pc 900×540、mobile 480×680，水平居中、离底 24', () => {
        expect(defaultRect('pc', view)).toEqual({ left: 190, top: 236, width: 900, height: 540 });
        expect(defaultRect('mobile', view)).toMatchObject({ width: 480, height: 680, left: 400, top: 96 });
    });

    it('手机视口：浮窗夹到视口减两边留白', () => {
        const phone = { left: 0, top: 0, width: 390, height: 844 };
        const r = defaultRect('pc', phone);
        expect(r.width).toBe(358);
        expect(r.left).toBe(16);
        expect(r.top + r.height).toBeLessThanOrEqual(844 - EDGE);
    });

    it('平板（触屏、短边 ≥ 600）按空间放大，最多 1.5 倍；鼠标设备不放大', () => {
        const tablet = { left: 0, top: 0, width: 2000, height: 1400 };
        expect(defaultRect('pc', tablet, true).width).toBe(1350);
        expect(defaultRect('pc', tablet, false).width).toBe(900);
    });

    it('超出屏幕的窗口拉回可见区，过大的窗口缩到视口内', () => {
        expect(clampRect({ left: 1200, top: -50, width: 900, height: 540 }, view)).toEqual({ left: 372, top: EDGE, width: 900, height: 540 });
        expect(clampRect({ left: 0, top: 0, width: 5000, height: 5000 }, view)).toMatchObject({ width: 1248, height: 768 });
        // 记下的位置在大屏上，换到小屏打开
        expect(initialRect('pc', { left: 0, top: 0, width: 800, height: 600 }, { left: 900, top: 500, width: 900, height: 540 }))
            .toEqual({ left: 800 - 768 - EDGE, top: 600 - 540 - EDGE, width: 768, height: 540 });
    });

    it('拖动不出视口；改大小对角固定、有最小值', () => {
        const start = { left: 100, top: 100, width: 600, height: 400 };
        expect(moveRect(start, -500, 2000, view)).toMatchObject({ left: EDGE, top: 800 - 400 - EDGE });
        const nw = resizeRect(start, 'nw', 1000, 1000, view);
        expect(nw).toEqual({ left: 700 - MIN_WIDTH, top: 500 - MIN_HEIGHT, width: MIN_WIDTH, height: MIN_HEIGHT });
        expect(resizeRect(start, 'se', 5000, 5000, view)).toEqual({ left: 100, top: 100, width: 1280 - EDGE - 100, height: 800 - EDGE - 100 });
    });

    it('本机记忆：按窗口种类存取，坏数据当没有', () => {
        const map = new Map<string, string>();
        const storage = { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => void map.set(k, v) };
        saveWindowRect('mobile', { left: 1, top: 2, width: 300, height: 400 }, storage);
        expect(loadWindowRect('mobile', storage)).toEqual({ left: 1, top: 2, width: 300, height: 400 });
        expect(loadWindowRect('pc', storage)).toBeNull();
        map.set('stgal.window:pc', '{"left":1}');
        expect(loadWindowRect('pc', storage)).toBeNull();
        expect(normalizeWindowMode('web')).toBe('pc');
        expect(normalizeWindowMode('mobile')).toBe('mobile');
    });

    it('楼层内嵌挂最新一座 AI 楼：跳过末尾的用户楼与隐藏楼，没有就是 -1', () => {
        const f = (isUser: boolean, isSystem = false) => ({ isUser, isSystem });
        expect(embedFloorIndex([f(false), f(true), f(false), f(true), f(false, true)])).toBe(2);
        expect(embedFloorIndex([f(true), f(false, true)])).toBe(-1);
        expect(embedFloorIndex([])).toBe(-1);
    });
});

describe('纵向阅读翻批', () => {
    const say = (t: string) => `[igs-char:纱织|开心|${t}]`;
    const steps = buildScript([
        parseFloor(0, '纱织', false, `[igs-scene:教室|放学后|晴]${say('一')}${say('二')}${say('三')}${say('四')}${say('五')}[igs-scene:天台|黄昏|晴]${say('六')}[igs-img:1]${say('七')}`),
        parseFloor(1, 'me', true, '好'),
    ]);
    const at = (text: string) => steps.findIndex((s) => (s.event.kind === 'say' && s.event.text === text) || (text === 'img' && s.event.kind === 'image') || (text === '好' && s.isUser));

    it('一批最多 perTap 页，遇换场景提前收批，CG 单独成批，不跨楼', () => {
        expect(batchEnd(steps, at('一'), 4)).toBe(at('四'));
        expect(batchEnd(steps, at('五'), 4)).toBe(at('五'));
        expect(batchEnd(steps, at('六'), 4)).toBe(at('六'));
        expect(batchEnd(steps, at('img'), 4)).toBe(at('img'));
        expect(batchEnd(steps, at('七'), 4)).toBe(at('七'));
        expect(batchEnd(steps, at('一'), 1)).toBe(at('一'));
    });

    it('下一页 / 上一页落在批末；从中间某页进来也推得出所在的批', () => {
        expect(nextBatchTarget(steps, -1, 4)).toBe(at('四'));
        expect(nextBatchTarget(steps, at('二'), 4)).toBe(at('四'));
        expect(nextBatchTarget(steps, at('四'), 4)).toBe(at('五'));
        expect(nextBatchTarget(steps, at('七'), 4)).toBe(at('好'));
        expect(nextBatchTarget(steps, at('好'), 4)).toBe(-1);
        expect(batchStartOf(steps, at('三'), 4)).toBe(at('一'));
        expect(prevBatchTarget(steps, at('五'), 4)).toBe(at('四'));
        expect(prevBatchTarget(steps, at('三'), 4)).toBe(-1);
        expect(prevBatchTarget(steps, at('好'), 4)).toBe(at('七'));
    });

    it('列表的行：游标之前 + 读过的（不剧透），换场插分隔线，同一人接着说不重复头像', () => {
        const read = new Set([at('六')]);
        const rows = logRows(steps, at('二'), (s) => read.has(s.index));
        expect(rows.map((r) => r.step.index)).toEqual([at('一'), at('二'), at('六')]);
        expect(rows.map((r) => r.scene)).toEqual(['', '', '黄昏 · 天台']);
        expect(rows.map((r) => r.cont)).toEqual([false, true, false]);
        expect(nameHue('纱织')).toBe(nameHue('纱织'));
    });

    it('同一人换了情绪组另起一组（同组不同词、没写情绪都沿用）；用户楼的行以楼层名字为说话人', () => {
        const s = buildScript([
            parseFloor(0, '纱织', false, '[igs-char:纱织|开心|甲][igs-char:纱织|高兴|乙][igs-char:纱织||丙][igs-char:纱织|生气|丁][igs-char:纱织|生气|戊]风吹过。'),
            parseFloor(1, '阿明', true, '走吧'),
        ]);
        const group = (m: string) => ({ 开心: '喜悦', 高兴: '喜悦', 生气: '愤怒' } as Record<string, string>)[m] ?? m;
        const rows = logRows(s, s.length - 1, () => true, group);
        expect(rows.map((r) => [r.speaker, r.mood, r.cont])).toEqual([
            ['纱织', '开心', false], ['纱织', '高兴', true], ['纱织', '', true], ['纱织', '生气', false], ['纱织', '生气', true],
            ['', '', false], ['阿明', '', false],
        ]);
    });
});

describe('窄屏自动纵向', () => {
    it('开着且舞台宽 ≤ 640 时生效；关着、变宽、舞台还没量（宽 0）时不生效', () => {
        expect(autoLogActive(true, 640)).toBe(true);
        expect(autoLogActive(true, 390)).toBe(true);
        expect(autoLogActive(true, 641)).toBe(false);
        expect(autoLogActive(true, 0)).toBe(false);
        expect(autoLogActive(false, 390)).toBe(false);
    });

    it('store：窄屏时实际布局是纵向，用户选的布局不被改；变宽回到用户选的布局', () => {
        const ctx = { chat: [], chatMetadata: {}, getCurrentChatId: () => 'c', extensionSettings: {}, saveSettingsDebounced: () => {}, eventSource: { on: () => {} }, eventTypes: {}, characters: [] };
        const host = { ok: true, kind: 'sillytavern', ctx: () => ctx } as unknown as Host;
        const settings = defaultSettings();
        settings.layout = 'nvl';
        settings.reader.autoLog = true;
        const store = createReaderStore(host, settings);
        store.stageSize.value = { width: 390, height: 800 };
        expect(store.layout.value).toBe('log');
        expect(store.chosenLayout.value).toBe('nvl');
        expect(settings.layout).toBe('nvl');
        store.stageSize.value = { width: 900, height: 540 };
        expect(store.layout.value).toBe('nvl');
    });
});

describe('阅读设置', () => {
    it('默认同旧版：电脑浮窗、每次 4 页、窄屏自动纵向关、底纱 85% / 100%、User 头像开且同侧、圆角方、情绪胶囊开且中号、进度条关、标准离边；底纱只收 50–100 的 5 的倍数', () => {
        expect(defaultSettings().reader).toEqual({
            window: 'pc', perTap: 4, autoHome: true, homeStyle: 'european', autoLog: false, veil: 85, density: 100,
            frames: {}, edges: { mode: 'fade', bottom: 9, side: 4 },
            userAvatar: true, userSide: 'same', avatarStyle: 'card', chip: true, moodSize: 'm', scrubber: false, edge: 'normal', emotion: 'once', adjust: {},
        });
        expect(normalizeSettings({ reader: { veil: 60, density: '75' } } as never).reader).toMatchObject({ veil: 60, density: 75 });
        expect(normalizeSettings({ reader: { veil: 62, density: 40 } } as never).reader).toMatchObject({ veil: 85, density: 100 });
        expect(normalizeSettings({ reader: { avatarStyle: 'break-diamond', edge: 'huge', userAvatar: false } } as never).reader).toMatchObject({ avatarStyle: 'break-diamond', edge: 'normal', userAvatar: false });
    });
});
