// 可选模块 9「随身系统（积分、商城、抽奖）」真实运行验证（ST / tt）：
//   开启数值 + 物品 + 随身系统 → [igs-points] 剥离并计入积分 → 购买进背包、抽奖、兑换金钱 → 注入告诉模型刚做了什么
//   → 切换 swipe 后这些操作标灰、切回恢复 → 写入元数据 → 撤销 → 关闭随身系统后积分不再计入。
// 结束时恢复原聊天状态与原设置并保存。
// 测试楼（extra.stgalTest = 'SHOP'，一楼，不带标签）留在聊天里下次复用（lib/test-floors）；带积分、要切 swipe 的那楼是临时楼。
// 用法：node scripts/verify-shop.mjs [--tt]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { useTestFloors, pushTempFloors, settleTestFloors } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const TAG = 'SHOP';
/** 保留的测试楼：不带任何标签，不影响积分与金钱 */
const FLOORS = [{ mes: '随身系统测试楼：平静的一天。' }];

const sleep = (ms) => page.waitForTimeout(ms);
const click = (sel) => page.evaluate((s) => document.querySelector(s)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), sel);
const settle = () => sleep(1200);
const promptText = () => page.evaluate(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-stats']?.value ?? '');
const snap = () => page.evaluate(() => {
    const p = document.querySelector('#stgal-settings [data-stgal="stats-panel"]');
    if (!p?.innerHTML.trim()) return null;
    const v = (id) => Number(p.querySelector(`input[data-stgal-stats-set="${id}"]`)?.value ?? NaN);
    const row = [...p.querySelectorAll('tr[data-stgal-stats-item]')].find((r) => r.dataset.stgalStatsItem === '回复药');
    return {
        points: v('points'),
        money: v('money'),
        potion: row ? Number(row.cells[1].textContent.replace('×', '')) : 0,
        log: [...p.querySelectorAll('li[data-stgal-stats-log]')].map((li) => li.dataset.stgalStatsLog).join(','),
    };
});
const setBox = (key, on) => page.evaluate(([k, v]) => {
    const box = document.querySelector(`#stgal-settings-panel [data-stgal="${k}"]`);
    if (box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, [key, on]);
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
    check('随身系统默认关闭', original.modules?.shop !== true, fmt(original.modules ?? {}));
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
    await setBox('mod-items', true);
    await openSettings(page, 'modules');
    await sleep(1500);
    await setBox('mod-shop', true);
    await openSettings(page, 'modules');
    await settle();
    check('开启后面板出现随身系统、注入积分写法', await page.evaluate(() => Boolean(document.querySelector('#stgal-settings [data-stgal-shop]'))) && (await promptText()).includes('[igs-points:'), await promptText());
    // 金钱底数：聊天里留着的其他脚本的测试楼可能带 [igs-money]（如 verify-stats 的收入），下面的金钱断言都在底数上算
    const base = (await snap())?.money ?? NaN;
    console.log(`  （金钱底数：${base}）`);

    const s0 = '[igs-points:+20|扶老人过马路][igs-points:+20|捡到钱包交公][igs-points:+50|见义勇为]做了很多好事。';
    const s1 = '[igs-points:+5|帮忙]普通的一天。';
    await pushFloor(s0, [s0, s1]);
    await settle();
    check('[igs-points] 单笔最多 20 计入积分', (await snap())?.points === 60, fmt(await snap()));

    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => document.querySelector('[data-stgal-layout="log"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(800);
    const readerText = await page.evaluate(() => document.querySelector('#stgal-root')?.textContent ?? '');
    check('阅读器剥离 [igs-points]', readerText.includes('做了很多好事') && !/igs-points/i.test(readerText), readerText.slice(-80));
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForTimeout(500);
    await openSettings(page, 'modules');

    await click('#stgal-settings [data-stgal-shop-buy="回复药"]');
    await settle();
    const bought = await snap();
    check('购买：扣积分、物品进背包', bought?.points === 40 && bought?.potion >= 1, fmt(bought));
    check('注入告诉模型刚买了什么', (await promptText()).includes('购买了 回复药'), await promptText());

    await click('#stgal-settings [data-stgal-shop="draw"]');
    await settle();
    check('抽奖：扣积分并记下结果', (await snap())?.points === 30 && (await promptText()).includes('抽奖，抽中'), fmt(await snap()));

    await page.evaluate(() => {
        const input = document.querySelector('#stgal-settings [data-stgal-shop="exchange-amount"]');
        input.value = '10';
    });
    await click('#stgal-settings [data-stgal-shop="exchange"]');
    await settle();
    check('兑换：10 积分换 100 金钱', fmt([(await snap())?.points, (await snap())?.money]) === fmt([20, base + 100]), fmt(await snap()));

    await swipeTo(1);
    await settle();
    const off = await snap();
    check('切换 swipe 后操作标灰、按新回复结算', off?.points === 5 && off?.money === base && off?.log === 'off,off,off', fmt(off));
    await swipeTo(0);
    await settle();
    const on = await snap();
    check('切回原回复后操作恢复', on?.points === 20 && on?.money === base + 100 && on?.log === 'ok,ok,ok', fmt(on));

    await sleep(1500);
    const saved = await page.evaluate(() => {
        const s = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal?.modules?.stats;
        return Object.values(s?.manual ?? {}).flat().map((e) => e.op.kind).join(',');
    });
    check('操作写入 chat_metadata（含抽奖种子）', saved === 'buy,draw,exchange', saved);

    await click('#stgal-settings [data-stgal-stats="undo-manual"]');
    await settle();
    check('撤销后回到只有正文积分', fmt(await snap()) === fmt({ points: 60, money: base, potion: 0, log: '' }), fmt(await snap()));

    await setBox('mod-shop', false);
    await settle();
    check('关闭随身系统后面板与积分注入消失', !(await page.evaluate(() => Boolean(document.querySelector('#stgal-settings [data-stgal-shop]')))) && !(await promptText()).includes('积分'), await promptText());
    await setBox('mod-stats', false);
    await sleep(800);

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

console.log(checker.ok ? `\n=== 随身系统 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
