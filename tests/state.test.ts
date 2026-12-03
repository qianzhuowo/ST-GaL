import { describe, expect, it } from 'vitest';
import {
    activeManual,
    addManualEdit,
    blankStore,
    buildStatePrompt,
    favorLabel,
    foldState,
    normalizeStore,
    parseStateTags,
    syncFloors,
} from '@/modules/state/model';
import { normalizeChatState } from '@/state/chat-state';
import { parseEvents } from '@/parse/directive-tags';

const floor = (index: number, text: string, swipeId = 0, missing = false) => ({ index, swipeId, text, missing });

describe('角色状态：标签解析', () => {
    it('好感加减与赋值、服装、心情；全角符号容错；未知字段忽略', () => {
        expect(parseStateTags('[igs-state:林夏|好感+3|服装=校服|心情=害羞]')).toEqual([
            { name: '林夏', field: 'favor', op: 'add', value: 3 },
            { name: '林夏', field: 'outfit', op: 'set', value: '校服' },
            { name: '林夏', field: 'mood', op: 'set', value: '害羞' },
        ]);
        expect(parseStateTags('【igs-state：林夏｜好感－5｜心情：生气】')).toEqual([
            { name: '林夏', field: 'favor', op: 'add', value: -5 },
            { name: '林夏', field: 'mood', op: 'set', value: '生气' },
        ]);
        expect(parseStateTags('[igs-state:A|好感=-120|身高=170|服装+校服|好感=abc]')).toEqual([
            { name: 'A', field: 'favor', op: 'set', value: -100 },
        ]);
        expect(parseStateTags('普通文字 [igs-char:A|笑|你好]')).toEqual([]);
    });

    it('模块开启后标签从演出正文中剥离（经 registerStrippedDirective）', async () => {
        const { registerStrippedDirective, unregisterStrippedDirective } = await import('@/parse/directive-tags');
        registerStrippedDirective('state');
        expect(parseEvents('你好[igs-state:A|好感+1]再见').map((e) => (e.kind === 'narration' ? e.text : e.kind)).join('')).toBe('你好再见');
        unregisterStrippedDirective('state');
    });
});

describe('角色状态：按楼层记录与回退', () => {
    it('按楼层顺序合成；好感夹取在 -100..100', () => {
        const store = blankStore();
        syncFloors(store, [floor(0, '[igs-state:A|好感+90]'), floor(1, '[igs-state:A|好感+30|服装=泳装]'), floor(2, '[igs-state:B|心情=开心]')], 3);
        expect(foldState(store)).toEqual({ A: { favor: 100, outfit: '泳装', mood: '' }, B: { favor: 0, outfit: '', mood: '开心' } });
    });

    it('切换 swipe：重新解析该楼层，旧版本的变化不再计入', () => {
        const store = blankStore();
        syncFloors(store, [floor(0, '[igs-state:A|好感+5]'), floor(1, '[igs-state:A|好感+10]', 0)], 2);
        expect(foldState(store).A!.favor).toBe(15);
        expect(syncFloors(store, [floor(0, '[igs-state:A|好感+5]'), floor(1, '没有变化', 1)], 2)).toBe(true);
        expect(foldState(store).A!.favor).toBe(5);
        // 再切回原版本，恢复原结果
        syncFloors(store, [floor(0, '[igs-state:A|好感+5]'), floor(1, '[igs-state:A|好感+10]', 0)], 2);
        expect(foldState(store).A!.favor).toBe(15);
    });

    it('从某楼删到末尾：多出的记录与手动修改一并删除；无变化时返回 false', () => {
        const store = blankStore();
        syncFloors(store, [floor(0, '[igs-state:A|好感+1]'), floor(1, '[igs-state:A|好感+2]'), floor(2, '[igs-state:A|好感+4]')], 3);
        addManualEdit(store, 2, 0, 'A', { mood: '难过' });
        expect(syncFloors(store, [floor(0, '[igs-state:A|好感+1]')], 1)).toBe(true);
        expect(foldState(store)).toEqual({ A: { favor: 1, outfit: '', mood: '' } });
        expect(syncFloors(store, [floor(0, '[igs-state:A|好感+1]')], 1)).toBe(false);
    });

    it('tt 未读取到的占位楼层保留原记录', () => {
        const store = blankStore();
        syncFloors(store, [floor(0, '[igs-state:A|好感+7]'), floor(1, '')], 2);
        syncFloors(store, [floor(0, '', 0, true), floor(1, '[igs-state:A|心情=开心]')], 2);
        expect(foldState(store).A).toEqual({ favor: 7, outfit: '', mood: '开心' });
    });

    it('手动修改：只记真正变化的字段，排在该楼层正文之后，可整体撤销', () => {
        const store = blankStore();
        syncFloors(store, [floor(0, '[igs-state:A|好感+10|服装=校服]')], 1);
        expect(addManualEdit(store, 0, 0, 'A', { favor: 10, outfit: '校服' })).toBe(false);
        expect(addManualEdit(store, 0, 0, 'A', { favor: 30, outfit: '睡衣' })).toBe(true);
        expect(foldState(store).A).toEqual({ favor: 30, outfit: '睡衣', mood: '' });
        // 之后楼层的正文变化仍在手动修改之上继续累加
        syncFloors(store, [floor(0, '[igs-state:A|好感+10|服装=校服]'), floor(1, '[igs-state:A|好感+5]')], 2);
        expect(foldState(store).A!.favor).toBe(35);
        store.manual = {};
        expect(foldState(store).A).toEqual({ favor: 15, outfit: '校服', mood: '' });
    });

    it('手动修改记下 swipe：该楼换成别的 swipe 时不生效，切回原 swipe 恢复', () => {
        const store = blankStore();
        syncFloors(store, [floor(0, '[igs-state:A|好感+10]'), floor(1, '继续', 0)], 2);
        addManualEdit(store, 1, 0, 'A', { favor: 50, mood: '开心' });
        expect(foldState(store).A).toEqual({ favor: 50, outfit: '', mood: '开心' });
        expect(syncFloors(store, [floor(0, '[igs-state:A|好感+10]'), floor(1, '另一个回复', 1)], 2)).toBe(true);
        expect(foldState(store).A).toEqual({ favor: 10, outfit: '', mood: '' });
        expect(activeManual(store, '1')).toEqual([]);
        // 在 swipe 1 上另做修改，互不干扰
        addManualEdit(store, 1, 1, 'A', { mood: '生气' });
        expect(foldState(store).A!.mood).toBe('生气');
        syncFloors(store, [floor(0, '[igs-state:A|好感+10]'), floor(1, '继续', 0)], 2);
        expect(foldState(store).A).toEqual({ favor: 50, outfit: '', mood: '开心' });
        // 存取后仍保持
        const again = normalizeStore(JSON.parse(JSON.stringify(store)));
        expect(foldState(again)).toEqual(foldState(store));
    });

    it('旧数据（manual 为 StateChange[]）归到该楼记录的 swipe', () => {
        const store = normalizeStore({ floors: { 0: { swipe: 2, changes: [{ name: 'A', field: 'favor', op: 'add', value: 3 }] } }, manual: { 0: [{ name: 'A', field: 'mood', op: 'set', value: '害羞' }] } });
        expect(store.manual).toEqual({ 0: [{ swipe: 2, changes: [{ name: 'A', field: 'mood', op: 'set', value: '害羞' }] }] });
        expect(foldState(store).A).toEqual({ favor: 3, outfit: '', mood: '害羞' });
    });
});

describe('角色状态：存储与注入', () => {
    it('规范化丢弃非法数据；CG 写入不会抹掉模块数据', () => {
        const store = normalizeStore({ floors: { 0: { swipe: 1, changes: [{ name: 'A', field: 'favor', op: 'add', value: 3 }] }, x: {}, 2: { changes: [{ name: '', field: 'mood' }] } }, manual: { 1: [{ name: 'A', field: 'mood', value: '' }] } });
        expect(store).toEqual({ version: 1, floors: { 0: { swipe: 1, changes: [{ name: 'A', field: 'favor', op: 'add', value: 3 }] } }, manual: {}, swipes: {} });
        const chat = normalizeChatState({ cg: {}, modules: { state: store } });
        expect(chat.modules.state).toEqual(store);
    });

    it('注入文本：有角色时列出当前状态，没有时只给标签说明', () => {
        expect(buildStatePrompt({})).toContain('[igs-state:');
        const text = buildStatePrompt({ 林夏: { favor: 42, outfit: '校服', mood: '害羞' } });
        expect(text).toContain('- 林夏：好感 42（友好）；服装 校服；心情 害羞');
        expect([favorLabel(-80), favorLabel(0), favorLabel(90)]).toEqual(['敌视', '普通', '深爱']);
    });
});
