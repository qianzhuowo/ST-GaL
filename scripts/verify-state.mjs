// 可选模块「角色状态」真实运行验证（ST / tt）：
//   开启模块 → 追加带 [igs-state] 的测试楼层 → 面板与注入正确 → 阅读器里标签被剥离
//   → 切换 swipe 后状态跟着变 → 删除末尾楼层后回退 → 记录写进聊天元数据 → 手动修改与撤销
//   → 关闭模块后注入清空。
// 结束时恢复原聊天状态与原设置并保存。
// 测试楼（extra.stgalTest = 'STATE'，一楼：第一条状态）留在聊天里下次复用（lib/test-floors）；
// 要切 swipe、再删掉的第二楼是临时楼。
// 用法：node scripts/verify-state.mjs [--tt]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { useTestFloors, pushTempFloors, settleTestFloors } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const NAME = 'STGAL状态测试';
const TAG = 'STATE';
const FLOORS = [{ mes: `早上好。[igs-state:${NAME}|好感+10|服装=校服|心情=开心]` }];

const sleep = (ms) => page.waitForTimeout(ms);
const click = (sel) => page.evaluate((s) => document.querySelector(s)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), sel);
/** 等模块刷新（事件节流 400ms + 读楼层） */
const settle = () => sleep(1200);
const promptText = () => page.evaluate(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-state']?.value ?? '');
const row = async (name) => (await openSettings(page, 'modules'), await page.waitForTimeout(200), page.evaluate((n) => {
    const tr = [...document.querySelectorAll('#stgal-settings tr[data-stgal-state-row]')].find((r) => r.cells[0]?.textContent === n);
    if (!tr) return null;
    const v = (f) => tr.querySelector(`input[data-field="${f}"]`)?.value ?? '';
    return { favor: Number(v('favor')), outfit: v('outfit'), mood: v('mood') };
}, name))
/** 追加一条临时楼层并发出宿主事件 */
const pushFloor = (mes, swipes) => pushTempFloors(page, TAG, [{ mes, swipes }]);
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);

let original = null;
let originalState;
let opened = false;
let floorsReady = false;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
    original = await page.evaluate(() => JSON.parse(JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal)));
    originalState = await page.evaluate(() => {
        const s = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal?.modules?.state;
        return s === undefined ? null : JSON.parse(JSON.stringify(s));
    });
    opened = true;
    check('已打开聊天', await page.evaluate(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.())));

    check('模块默认关闭', original.modules?.state !== true && !(await promptText()), JSON.stringify(original.modules ?? {}));
    // 总开关关着时先打开（收尾用开关关回去）
    if (original.enabled === false) {
        await setEnabled(true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    // 注入测试楼会重载聊天：等 ST-GaL 处理完聊天切换再开模块
    await sleep(1500);
    await page.evaluate(() => {
        const box = document.querySelector('#stgal-settings-panel [data-stgal="mod-state"]');
        box.checked = true;
        box.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await page.waitForFunction(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-state']?.value, null, { timeout: 10000 }).catch(() => {});
    check('开启后注入标签说明', /\[igs-state:/.test(await promptText()));

    // 第一楼（测试楼）已在聊天里
    await settle();
    check('面板显示角色状态', JSON.stringify(await row(NAME)) === JSON.stringify({ favor: 10, outfit: '校服', mood: '开心' }), JSON.stringify(await row(NAME)));
    check('注入当前状态', (await promptText()).includes(`- ${NAME}：好感 10（普通）；服装 校服；心情 开心`), await promptText());

    // 第二楼带两个 swipe：0 号加好感，1 号减好感
    const s0 = `[igs-state:${NAME}|好感+15]谢谢你。`;
    const s1 = `[igs-state:${NAME}|好感-20|心情=生气]哼。`;
    await pushFloor(s0, [s0, s1]);
    await settle();
    check('第二楼累加好感', (await row(NAME))?.favor === 25, JSON.stringify(await row(NAME)));

    // 阅读器：标签不出现在演出正文
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => document.querySelector('[data-stgal-layout="log"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(800);
    const readerText = await page.evaluate(() => document.querySelector('#stgal-root')?.textContent ?? '');
    check('阅读器剥离 [igs-state] 标签', readerText.includes('谢谢你') && !/igs-state/i.test(readerText), readerText.slice(-120));
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForTimeout(500);
    await openSettings(page, 'modules');

    // 切换到 1 号 swipe
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        const msg = ctx.chat[ctx.chat.length - 1];
        msg.swipe_id = 1;
        msg.mes = msg.swipes[1];
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_SWIPED, ctx.chat.length - 1);
    });
    await settle();
    check('切换 swipe 后状态跟着变', JSON.stringify(await row(NAME)) === JSON.stringify({ favor: -10, outfit: '校服', mood: '生气' }), JSON.stringify(await row(NAME)));

    // 手动修改跟着 swipe：在 1 号 swipe 上改心情，切回 0 号不生效，再切到 1 号恢复
    const swipeTo = (id) => page.evaluate(async (n) => {
        const ctx = globalThis.SillyTavern.getContext();
        const msg = ctx.chat[ctx.chat.length - 1];
        msg.swipe_id = n;
        msg.mes = msg.swipes[n];
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_SWIPED, ctx.chat.length - 1);
    }, id);
    await openSettings(page, 'modules');
    await page.evaluate((name) => {
        const tr = [...document.querySelectorAll('#stgal-settings tr[data-stgal-state-row]')].find((r) => r.cells[0]?.textContent === name);
        const input = tr.querySelector('input[data-field="mood"]');
        input.value = '委屈';
        input.dispatchEvent(new Event('change', { bubbles: true }));
    }, NAME);
    await settle();
    const edited = (await row(NAME))?.mood;
    await swipeTo(0);
    await settle();
    const other = (await row(NAME))?.mood;
    await swipeTo(1);
    await settle();
    const back = (await row(NAME))?.mood;
    check('手动修改只属于当时的 swipe：切走不生效、切回恢复', edited === '委屈' && other !== '委屈' && back === '委屈', `修改后=${edited} 切到 0 号=${other} 切回 1 号=${back}`);

    // 删除末尾楼层（临时楼）：回到第一楼的状态
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.pop();
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, ctx.chat.length);
    });
    await settle();
    check('删除末尾楼层后回退', JSON.stringify(await row(NAME)) === JSON.stringify({ favor: 10, outfit: '校服', mood: '开心' }), JSON.stringify(await row(NAME)));

    // 延迟保存后写进聊天元数据
    await sleep(2000);
    const saved = await page.evaluate((name) => {
        const s = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal?.modules?.state;
        return Object.values(s?.floors ?? {}).some((f) => f.changes.some((c) => c.name === name));
    }, NAME);
    check('记录写入 chat_metadata.extensions.stgal.modules.state', saved);

    // 手动修改与撤销
    await page.evaluate((name) => {
        const tr = [...document.querySelectorAll('#stgal-settings tr[data-stgal-state-row]')].find((r) => r.cells[0]?.textContent === name);
        const input = tr.querySelector('input[data-field="outfit"]');
        input.value = '睡衣';
        input.dispatchEvent(new Event('change', { bubbles: true }));
    }, NAME);
    await settle();
    check('手动修改服装', (await row(NAME))?.outfit === '睡衣' && (await promptText()).includes('服装 睡衣'), JSON.stringify(await row(NAME)));
    await click('#stgal-settings [data-stgal-state="undo-manual"]');
    await settle();
    check('撤销手动修改', (await row(NAME))?.outfit === '校服', JSON.stringify(await row(NAME)));

    // 关闭模块
    await page.evaluate(() => {
        const box = document.querySelector('#stgal-settings-panel [data-stgal="mod-state"]');
        box.checked = false;
        box.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await sleep(800);
    check('关闭模块后注入清空、面板收起', !(await promptText()) && (await row(NAME)) === null);

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (opened) {
        await page.evaluate(async ([orig, origState]) => {
            const ctx = globalThis.SillyTavern.getContext();
            const stgal = ctx.chatMetadata?.extensions?.stgal;
            if (stgal?.modules) {
                if (origState === null) delete stgal.modules.state;
                else stgal.modules.state = origState;
            }
            if (orig) {
                ctx.extensionSettings.stgal = orig;
                ctx.saveSettingsDebounced();
            }
            await ctx.saveMetadata();
        }, [original, originalState]).catch((e) => console.log('清理失败', e));
        if (original?.enabled === false) await setEnabled(false).catch(() => {});
        if (floorsReady) {
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里（1 楼）、临时楼已删，已恢复聊天状态与设置', kept.ok, JSON.stringify(kept));
        }
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== 角色状态 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
