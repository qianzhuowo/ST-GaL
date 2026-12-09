import { describe, expect, it } from 'vitest';
import { cleanChoiceOptions, parseEvents, parseFloor } from '@/parse/directive-tags';
import { choicesVisible, extractBodyChoices, floorChoices } from '@/stage/choices';
import { buildScript, isVisibleStep, lastVisibleIndex } from '@/stage/script';

describe('choice 标签', () => {
    it('竖线分项（全角也认），容错全角括号与冒号；不占页', () => {
        expect(parseEvents('她看着你。[igs-choice:答应她|拒绝｜ 先问清楚 ]')).toEqual([
            { kind: 'narration', text: '她看着你。' },
            { kind: 'choice', options: ['答应她', '拒绝', '先问清楚'] },
        ]);
        expect(parseEvents('【igs-choice：甲|乙】')).toEqual([{ kind: 'choice', options: ['甲', '乙'] }]);
        const steps = buildScript([parseFloor(0, 'a', false, '你好[igs-choice:甲|乙]')]);
        expect(steps.filter(isVisibleStep).map((s) => s.event.kind)).toEqual(['narration']);
        expect(lastVisibleIndex(steps)).toBe(0);
    });

    it('规整：去编号、空项、重复、过长，最多 8 项；全空时不出事件', () => {
        expect(cleanChoiceOptions(['1. 甲', '（2）乙', '选项3：丙', '- 丁', '', '甲', 'x'.repeat(81)])).toEqual(['甲', '乙', '丙', '丁']);
        expect(cleanChoiceOptions(Array.from({ length: 12 }, (_, i) => `选${i}`))).toHaveLength(8);
        expect(parseEvents('[igs-choice: | ]')).toEqual([]);
    });
});

describe('正文选项块', () => {
    it('识别：末尾编号列表（从 1 开始）、带提示的符号列表、选项N：', () => {
        expect(extractBodyChoices('她转过身来。\n\n1. 追上去\n2. 留在原地\n3. 喊她的名字')).toEqual(['追上去', '留在原地', '喊她的名字']);
        expect(extractBodyChoices('雨越下越大。\n你可以：\n- 撑伞送她\n- 一起躲雨')).toEqual(['撑伞送她', '一起躲雨']);
        expect(extractBodyChoices('门开了。\n选项1：进去\n选项2：离开')).toEqual(['进去', '离开']);
        expect(extractBodyChoices('接下来怎么做？\n\n（1）A\n（2）B')).toEqual(['A', 'B']);
    });

    it('剔除尾部的状态块、注释、代码围栏、分隔线、【】面板后再找', () => {
        const tail = '\n<status>\n好感：10\n</status>\n<!-- note -->\n---\n【时间：夜】';
        expect(extractBodyChoices(`走吗？\n1. 走\n2. 不走${tail}`)).toEqual(['走', '不走']);
        expect(extractBodyChoices('选吧\n1. 甲\n2. 乙\n```\ncode\n```')).toEqual(['甲', '乙']);
    });

    it('不识别：正文中间的列表、从 2 开始的步骤、状态面板、代码块里的列表、单行', () => {
        expect(extractBodyChoices('计划如下：\n1. 买菜\n2. 做饭\n\n然后她笑了，说这样就好。')).toEqual([]);
        expect(extractBodyChoices('步骤继续：\n2. 打开盖子\n3. 倒进去')).toEqual([]);
        expect(extractBodyChoices('当前状态：\n- 体力：80\n- 心情：12')).toEqual([]);
        expect(extractBodyChoices('角色面板\n- 体力：80\n- 金钱：12')).toEqual([]);
        expect(extractBodyChoices('她说完了。\n- 苹果\n- 香蕉')).toEqual([]); // 符号列表没有提示行
        expect(extractBodyChoices('```\n1. 甲\n2. 乙\n```')).toEqual([]);
        expect(extractBodyChoices('选择：\n1. 只有一项')).toEqual([]);
        expect(extractBodyChoices('')).toEqual([]);
    });
});

const floor = (n: number, text: string, isUser = false) => parseFloor(n, isUser ? 'me' : 'ai', isUser, text);

describe('来源优先级', () => {
    const body = '前情。\n请选择：\n1. 正文甲\n2. 正文乙';
    it('同一楼有标签时以标签为准，不混用；没有标签时读正文（兜底开）', () => {
        const withTag = `${body}\n[igs-choice:标签甲|标签乙]`;
        const steps = buildScript([floor(0, withTag)]);
        expect(floorChoices(steps, 0, withTag, true)).toEqual({ floor: 0, source: 'tag', options: ['标签甲', '标签乙'] });
        const plain = buildScript([floor(0, body)]);
        expect(floorChoices(plain, 0, body, true)).toEqual({ floor: 0, source: 'body', options: ['正文甲', '正文乙'] });
    });

    it('兜底关时只认标签；别的楼的标签不算', () => {
        const steps = buildScript([floor(0, '[igs-choice:旧甲|旧乙]'), floor(1, body)]);
        expect(floorChoices(steps, 1, body, false)).toBeNull();
        expect(floorChoices(steps, 1, body, true)?.source).toBe('body');
        expect(floorChoices(steps, 1, '没有选项', true)).toBeNull();
    });
});

describe('只在最新楼最后一页显示', () => {
    const g = { floor: 3, atFloorEnd: true, latestFloor: 3, latestIsUser: false, generating: false };
    it('最新 AI 楼的最后一页显示；旧楼、非末页、用户已回复、生成中都不显示', () => {
        expect(choicesVisible(g)).toBe(true);
        expect(choicesVisible({ ...g, floor: 1 })).toBe(false);
        expect(choicesVisible({ ...g, atFloorEnd: false })).toBe(false);
        expect(choicesVisible({ ...g, latestFloor: 4, latestIsUser: true })).toBe(false);
        expect(choicesVisible({ ...g, generating: true })).toBe(false);
        expect(choicesVisible({ ...g, floor: -1, latestFloor: -1 })).toBe(false);
    });
});

// ===== store 接入：来源、只在最新楼最后一页、点选项写输入框 =====
import { beforeEach, vi } from 'vitest';
import { createReaderStore, hostReadingProgress } from '@/ui/reader-store';
import { defaultSettings } from '@/host/settings';
import type { Host } from '@/host/context';

function makeHost(chat: Array<Record<string, unknown>>) {
    const ctx = {
        chat, chatMetadata: {}, saveMetadata: vi.fn(async () => {}),
        getCurrentChatId: () => 'chat-choice',
        extensionSettings: {}, saveSettingsDebounced: () => {},
        eventSource: { on: () => {} }, eventTypes: {}, characters: [], getRequestHeaders: () => ({}),
    };
    return { ok: true, kind: 'sillytavern', ctx: () => ctx } as unknown as Host;
}
const msg = (mes: string, isUser = false) => ({ name: isUser ? 'me' : 'ai', is_user: isUser, is_system: false, mes, send_date: '2026-12-01T10:00:00.000Z' });

async function storeOf(chat: Array<Record<string, unknown>>, patch: Partial<ReturnType<typeof defaultSettings>['choices']> = {}) {
    const host = makeHost(chat);
    const settings = defaultSettings();
    Object.assign(settings.choices, patch);
    const store = createReaderStore(host, settings, hostReadingProgress(host));
    await store.refresh();
    return store;
}

function hostDom() {
    document.body.innerHTML = '<textarea id="send_textarea"></textarea><div id="send_but"></div>';
    const input = document.querySelector<HTMLTextAreaElement>('#send_textarea')!;
    const send = vi.fn();
    document.querySelector('#send_but')!.addEventListener('click', () => send(input.value));
    const inputs = vi.fn();
    input.addEventListener('input', inputs);
    return { input, send, inputs };
}

describe('store：选项显示与点选', () => {
    beforeEach(() => localStorage.clear());
    const tagged = '[igs-char:纱织|开心|第一页][igs-char:纱织|开心|第二页][igs-choice:去海边|去山上]';

    it('最新 AI 楼的最后一页才有选项；同楼前一页、旧楼都没有', async () => {
        const store = await storeOf([msg('[igs-choice:旧甲|旧乙]你好'), msg('嗯', true), msg(tagged)]);
        expect(store.choices.value?.options).toEqual(['去海边', '去山上']);
        store.prev();
        expect(store.choices.value).toBeNull();
        store.go(store.floorStart(0));
        expect(store.choiceSet.value?.options).toEqual(['旧甲', '旧乙']); // 旧楼有选项，但不显示
        expect(store.choices.value).toBeNull();
    });

    it('最新楼是用户楼（已回复）不显示；正文兜底关掉后只认标签', async () => {
        expect((await storeOf([msg(tagged), msg('去海边', true)])).choices.value).toBeNull();
        const body = '风停了。\n你要：\n1. 继续走\n2. 回头';
        expect((await storeOf([msg(body)])).choices.value?.source).toBe('body');
        expect((await storeOf([msg(body)], { bodyFallback: false })).choices.value).toBeNull();
    });

    it('点选项：写进输入框（派发 input）、点一次发送、选项收起', async () => {
        const dom = hostDom();
        const store = await storeOf([msg(tagged)]);
        expect(store.choose(1)).toBe(true);
        expect(dom.input.value).toBe('去山上');
        expect(dom.inputs).toHaveBeenCalled();
        expect(dom.send).toHaveBeenCalledTimes(1);
        expect(dom.send).toHaveBeenCalledWith('去山上');
        expect(store.choices.value).toBeNull();
        expect(store.choose(0)).toBe(false);
        expect(dom.send).toHaveBeenCalledTimes(1);
    });

    it('只填入模式：写进输入框但不点发送', async () => {
        const dom = hostDom();
        const store = await storeOf([msg(tagged)], { clickAction: 'fill' });
        store.choose(0);
        expect(dom.input.value).toBe('去海边');
        expect(dom.send).not.toHaveBeenCalled();
    });

    it('Esc 收起，翻走再回来重新显示；↑↓ 循环高亮', async () => {
        hostDom();
        const store = await storeOf([msg(tagged)]);
        expect(store.moveChoiceFocus(1)).toBe(true);
        expect(store.choiceFocus.value).toBe(0);
        store.moveChoiceFocus(-1);
        expect(store.choiceFocus.value).toBe(1);
        store.moveChoiceFocus(1);
        expect(store.choiceFocus.value).toBe(0);
        expect(store.collapseChoices()).toBe(true);
        expect(store.choices.value).toBeNull();
        store.prev();
        store.next();
        expect(store.choices.value?.options).toHaveLength(2);
    });

    it('找不到输入框时不算选过，给提示', async () => {
        document.body.innerHTML = '';
        const store = await storeOf([msg(tagged)]);
        expect(store.choose(0)).toBe(false);
        expect(store.notice.value?.text).toContain('输入框');
        expect(store.choices.value).not.toBeNull();
    });
});

// ===== 键盘与播放：数字键分发、自动播放 / 跳过停在选项处 =====
import { ref } from 'vue';
import { CHOICE_ACTIONS, shortcutAction } from '@/ui/shortcuts';
import { choiceDigit } from '@/stage/choices';
import { createPlayback, type PlaybackTimers } from '@/ui/playback';
import { defaultPlaybackSettings, playbackSettings, SKIP_INTERVAL } from '@/reading/playback';

describe('选项快捷键', () => {
    const root = document.createElement('div');
    root.innerHTML = '<span id="s"></span><input id="i">';
    document.body.appendChild(root);
    const key = (code: string, target = root.querySelector('#s')) => ({ key: code, code, target });

    it('数字键 1–9（主键盘与小键盘）→ choice，↑↓ → 选项高亮；输入框里不触发', () => {
        expect(shortcutAction(key('Digit1'), root)).toBe('choice');
        expect(shortcutAction(key('Numpad9'), root)).toBe('choice');
        expect(shortcutAction(key('Digit0'), root)).toBeNull();
        expect(shortcutAction(key('ArrowUp'), root)).toBe('choice-prev');
        expect(shortcutAction(key('ArrowDown'), root)).toBe('choice-next');
        expect(shortcutAction(key('Digit2', root.querySelector('#i')), root)).toBeNull();
        expect([...CHOICE_ACTIONS]).toEqual(['choice', 'choice-prev', 'choice-next']);
        expect([choiceDigit('Digit1'), choiceDigit('Numpad3'), choiceDigit('Digit9'), choiceDigit('KeyA')]).toEqual([0, 2, 8, -1]);
    });
});

function fakeTimers(): PlaybackTimers & { advance(ms: number): void } {
    let t = 0;
    let seq = 0;
    const queue = new Map<number, { at: number; fn: () => void }>();
    return {
        now: () => t,
        set: (fn, ms) => { const id = ++seq; queue.set(id, { at: t + ms, fn }); return id; },
        clear: (h) => void queue.delete(h as number),
        advance(ms) {
            const end = t + ms;
            for (;;) {
                let next: [number, { at: number; fn: () => void }] | null = null;
                for (const e of queue) if (e[1].at <= end && (!next || e[1].at < next[1].at)) next = e;
                if (!next) break;
                queue.delete(next[0]);
                t = next[1].at;
                next[1].fn();
            }
            t = end;
        },
    };
}

describe('自动播放 / 跳过在选项处停下', () => {
    beforeEach(() => { localStorage.clear(); playbackSettings.value = defaultPlaybackSettings(); });
    const chat = [msg('[igs-char:纱织|开心|一][igs-char:纱织|开心|二][igs-char:纱织|开心|三][igs-choice:甲|乙]')];

    async function setup() {
        const store = await storeOf(chat);
        const timers = fakeTimers();
        const playback = createPlayback({ host: makeHost(chat), store, dialogHidden: ref(false), overlayOpen: () => false, pageActive: () => true, timers, reducedMotion: () => false });
        store.go(store.floorStart(0));
        return { store, timers, playback };
    }

    it('自动播放翻到最后一页后暂停在「等你选择」，不关自动播放；选完后恢复成「已到最新」', async () => {
        hostDom();
        const { store, timers, playback } = await setup();
        playback.toggleAuto();
        timers.advance(20000);
        expect(store.position.value?.page).toBe(2);
        expect(playback.auto.value).toBe(true);
        expect(playback.pause.value).toBe('choice');
        store.choose(0);
        timers.advance(300);
        expect(playback.pause.value).toBe('end');
    });

    it('跳过（含未读）停在选项页并提示', async () => {
        const { store, timers, playback } = await setup();
        playback.toggleSkip('all');
        timers.advance(SKIP_INTERVAL * 10);
        expect(store.position.value?.page).toBe(2);
        expect(playback.skip.value).toBe('');
        expect(store.notice.value?.text).toBe('已停在选项处');
    });
});

import { defaultChoiceSettings, normalizeChoiceSettings } from '@/stage/choices';
describe('选项设置', () => {
    it('默认：兜底开、点击即发送、字号 14；坏值回默认', () => {
        expect(defaultChoiceSettings()).toEqual({ bodyFallback: true, clickAction: 'send', fontSize: 14 });
        expect(normalizeChoiceSettings({ bodyFallback: false, clickAction: 'fill', fontSize: 20 })).toEqual({ bodyFallback: false, clickAction: 'fill', fontSize: 20 });
        expect(normalizeChoiceSettings({ clickAction: 'x', fontSize: 99 })).toEqual(defaultChoiceSettings());
        expect(defaultSettings().choices).toEqual(defaultChoiceSettings());
    });
});

import { buildPrompt } from '@/prompt/inject';
describe('提示词', () => {
    it('演出标签说明里有 choice 标签格式', () => {
        expect(buildPrompt([])).toContain('[igs-choice:选项一|选项二|选项三]');
    });
});
