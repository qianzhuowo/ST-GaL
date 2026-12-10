// 可选模块 8「数值、货币与背包」真实运行验证（ST / tt）：
//   开启数值 + 物品 + 状态栏 → 追加带 [igs-item]/[igs-stat]/[igs-money]/[igs-use] 的测试楼层 → 面板与注入正确
//   → 余额不够的花费不扣并提醒模型 → 阅读器剥离标签、状态栏显示数值 → 切换 swipe 重新结算
//   → 背包手动使用只属于当时的 swipe → 修正金钱 → 撤销 → 删楼回退 → 关闭模块后注入清空。
// 结束时恢复原聊天状态与原设置并保存。
// 测试楼（extra.stgalTest = 'STATS'，一楼：获得物品与收入）留在聊天里下次复用（lib/test-floors）；
// 要切 swipe、再删掉的第二楼是临时楼。
// 用法：node scripts/verify-stats.mjs [--tt]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { useTestFloors, pushTempFloors, settleTestFloors } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const TAG = 'STATS';
const ITEM = 'STGAL回复药';
const FLOORS = [{ mes: `[igs-item:${ITEM}|2|恢复体力]早上好。[igs-money:收入|普通|零花钱]` }];

const sleep = (ms) => page.waitForTimeout(ms);
const click = (sel) => page.evaluate((s) => document.querySelector(s)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), sel);
const settle = () => sleep(1200);
const promptText = () => page.evaluate(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-stats']?.value ?? '');
/** 面板当前值：体力、压力、金钱、背包里测试物品的持有数 */
const snap = () => page.evaluate((item) => {
    const p = document.querySelector('#stgal-settings [data-stgal="stats-panel"]');
    if (!p?.innerHTML.trim()) return null;
    const v = (id) => Number(p.querySelector(`input[data-stgal-stats-set="${id}"]`)?.value ?? NaN);
    const row = [...p.querySelectorAll('tr[data-stgal-stats-item]')].find((r) => r.dataset.stgalStatsItem === item);
    return { stamina: v('stamina'), stress: v('stress'), money: v('money'), held: row ? Number(row.cells[1].textContent.replace('×', '')) : 0 };
}, ITEM);
const setBox = (key, on) => page.evaluate(([k, v]) => {
    const box = document.querySelector(`#stgal-settings-panel [data-stgal="${k}"]`);
    if (box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, [key, on]);
const setInput = (sel, value) => page.evaluate(([s, v]) => {
    const input = document.querySelector(s);
    input.value = String(v);
    input.dispatchEvent(new Event('change', { bubbles: true }));
}, [sel, value]);
const pushFloor = (mes, swipes) => pushTempFloors(page, TAG, [{ mes, swipes }]);
const swipeTo = (id) => page.evaluate(async (n) => {
    const ctx = globalThis.SillyTavern.getContext();
    const msg = ctx.chat[ctx.chat.length - 1];
    msg.swipe_id = n;
    msg.mes = msg.swipes[n];
    await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_SWIPED, ctx.chat.length - 1);
}, id);
const fmt = (s) => JSON.stringify(s);

let original = null;
let originalModules;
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
    originalModules = await page.evaluate(() => {
        const m = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal?.modules;
        return { stats: m?.stats === undefined ? null : JSON.parse(JSON.stringify(m.stats)), items: m?.items === undefined ? null : JSON.parse(JSON.stringify(m.items)) };
    });
    opened = true;
    check('已打开聊天', await page.evaluate(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.())));
    check('模块默认关闭', original.modules?.stats !== true && !(await promptText()), fmt(original.modules ?? {}));
    // 总开关关着时先打开（收尾用开关关回去）
    if (original.enabled === false) {
        await setBox('enabled', true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    // 注入测试楼会重载聊天：等 ST-GaL 处理完聊天切换再开模块
    await sleep(1500);

    await setBox('mod-stats', true);
    await openSettings(page, 'modules');
    await page.waitForFunction(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-stats']?.value, null, { timeout: 10000 }).catch(() => {});
    check('开启后注入标签写法', /\[igs-stat:/.test(await promptText()) && /\[igs-money:/.test(await promptText()), await promptText());
    check('物品模块未开时提示开启后显示背包', await page.evaluate(() => Boolean(document.querySelector('#stgal-settings [data-stgal-stats-noitems]'))));
    await setBox('mod-items', true);
    await openSettings(page, 'modules');
    await setBox('mod-hud', true);
    await openSettings(page, 'modules');
    await sleep(1500);
    await setInput('#stgal-settings [data-stgal-stats-config="initialMoney"]', 200);
    await settle();
    // 测试楼在开模块之前就在聊天里：数值模块只在聊天更新时按「物品模块是否开启」解析获得的物品，
    // 重载一次聊天（等同带着已开的模块打开这个聊天）再断言第一楼
    await page.evaluate(() => globalThis.SillyTavern.getContext().reloadCurrentChat?.());
    await page.waitForFunction((tag) => globalThis.SillyTavern.getContext().chat?.at(-1)?.extra?.stgalTest === tag, TAG, { timeout: 15000 });
    await sleep(1500);
    await openSettings(page, 'modules');
    await settle();

    // 第一楼（测试楼）已在聊天里
    check('第一楼：获得物品、收入按档位入账', fmt(await snap()) === fmt({ stamina: 100, stress: 0, money: 300, held: 2 }), fmt(await snap()));

    const s0 = `[igs-stat:体力-重|压力+中][igs-use:${ITEM}]出发吧。[igs-money:花费|昂贵|买手机]`;
    const s1 = '[igs-money:花费|少量|买水]先休息一下。';
    await pushFloor(s0, [s0, s1]);
    await settle();
    check('第二楼：数值按档位结算、使用扣背包、买不起不扣钱', fmt(await snap()) === fmt({ stamina: 70, stress: 15, money: 300, held: 1 }), fmt(await snap()));
    check('买不起时提醒模型', (await promptText()).includes('买手机') && (await promptText()).includes('金钱 300元'), await promptText());
    check('面板提示有花费没成立', await page.evaluate(() => Boolean(document.querySelector('#stgal-settings [data-stgal-stats-shortfall]'))));

    // 阅读器：标签剥离、状态栏显示数值与金钱
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => document.querySelector('[data-stgal-layout="log"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(800);
    const readerText = await page.evaluate(() => document.querySelector('#stgal-root')?.textContent ?? '');
    // 只看这三种标签本身（带冒号）：聊天里其他脚本的测试楼可能带 [igs-state:…]，角色状态模块没开时它照原样显示
    check('阅读器剥离 [igs-stat]/[igs-money]/[igs-use]', readerText.includes('出发吧') && !/igs-(stat|money|use):/i.test(readerText), readerText.slice(-120));
    await page.evaluate(() => document.querySelector('[data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(800);
    const hud = await page.evaluate(() => ({
        stamina: document.querySelector('#stgal-root [data-stgal-hud-stat="体力"]')?.textContent ?? '',
        money: document.querySelector('#stgal-root [data-stgal-hud-money]')?.textContent ?? '',
    }));
    check('状态栏显示数值条与金钱', hud.stamina.includes('70/100') && hud.money.includes('300元'), fmt(hud));
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForTimeout(500);
    await openSettings(page, 'modules');

    await swipeTo(1);
    await settle();
    check('切换 swipe 后重新结算', fmt(await snap()) === fmt({ stamina: 100, stress: 0, money: 280, held: 2 }), fmt(await snap()));
    await swipeTo(0);
    await settle();

    // 背包手动使用：只属于当时的 swipe
    await click(`#stgal-settings [data-stgal-stats-use="${ITEM}"]`);
    await settle();
    const used = (await snap())?.held;
    await swipeTo(1);
    await settle();
    const other = (await snap())?.held;
    await swipeTo(0);
    await settle();
    const back = (await snap())?.held;
    check('背包「使用」只属于当时的 swipe：切走不生效、切回恢复', used === 0 && other === 2 && back === 0, `使用后=${used} 切到 1 号=${other} 切回 0 号=${back}`);

    await setInput('#stgal-settings input[data-stgal-stats-set="money"]', 1000);
    await settle();
    check('修正金钱后注入跟着变', (await snap())?.money === 1000 && (await promptText()).includes('金钱 1000元'), await promptText());
    await sleep(1500);
    const saved = await page.evaluate(() => {
        const s = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal?.modules?.stats;
        return Object.values(s?.manual ?? {}).flat().length;
    });
    check('手动操作写入 chat_metadata.extensions.stgal.modules.stats', saved === 2, `条数=${saved}`);
    await click('#stgal-settings [data-stgal-stats="undo-manual"]');
    await settle();
    check('撤销手动操作', fmt(await snap()) === fmt({ stamina: 70, stress: 15, money: 300, held: 1 }), fmt(await snap()));

    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.pop();
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, ctx.chat.length);
    });
    await settle();
    check('删除末尾楼层后回退', fmt(await snap()) === fmt({ stamina: 100, stress: 0, money: 300, held: 2 }), fmt(await snap()));

    await setBox('mod-stats', false);
    await sleep(800);
    check('关闭模块后注入清空、面板收起', !(await promptText()) && (await snap()) === null);

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (opened) {
        await page.evaluate(async ([orig, mods]) => {
            const ctx = globalThis.SillyTavern.getContext();
            const stgal = ctx.chatMetadata?.extensions?.stgal;
            if (stgal?.modules) {
                for (const key of ['stats', 'items']) {
                    if (mods[key] === null) delete stgal.modules[key];
                    else stgal.modules[key] = mods[key];
                }
            }
            if (orig) {
                ctx.extensionSettings.stgal = orig;
                ctx.saveSettingsDebounced();
            }
            await ctx.saveMetadata();
        }, [original, originalModules]).catch((e) => console.log('清理失败', e));
        if (original?.enabled === false) await setBox('enabled', false).catch(() => {});
        if (floorsReady) {
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里（1 楼）、临时楼已删，已恢复聊天状态与设置', kept.ok, JSON.stringify(kept));
        }
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== 数值与背包 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
