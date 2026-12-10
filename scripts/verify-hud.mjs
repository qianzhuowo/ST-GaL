// 可选模块「状态栏」真实运行验证（ST / tt）：
//   开启角色状态 + 状态栏 → 追加带 [igs-scene][igs-char][igs-state] 的测试楼层 → 打开演出
//   → 状态栏显示场景与在场角色好感/心情 → 可收起展开 → 关闭角色状态后只显示场景 → 关闭状态栏后不显示。
// 结束时恢复原聊天状态与原设置并保存。
// 测试楼（extra.stgalTest = 'HUD'，一楼）留在聊天里下次复用（lib/test-floors）。
// 用法：node scripts/verify-hud.mjs [--tt]
import { openSession, createChecker, isTT } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const NAME = 'STGAL状态栏测试';
const TAG = 'HUD';
const FLOORS = [{ mes: `[igs-scene:放学后的教室|黄昏|晴][igs-char:${NAME}|开心|今天也辛苦了。][igs-state:${NAME}|好感+30|心情=开心]` }];

const sleep = (ms) => page.waitForTimeout(ms);
const toggle = (key, on) => page.evaluate(([k, v]) => {
    const box = document.querySelector(`#stgal-settings-panel [data-stgal="${k}"]`);
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, [key, on]);
const openReader = async () => {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => document.querySelector('[data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="last-page"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(1200);
};
const closeReader = () => page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
const hud = () => page.evaluate((name) => {
    const el = document.querySelector('#stgal-root [data-stgal-hud]');
    if (!el) return null;
    const person = el.querySelector(`[data-stgal-hud-person="${name}"]`);
    return {
        scene: el.querySelector('[data-stgal-hud-scene]')?.textContent?.trim() ?? '',
        person: person?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
        collapsed: el.classList.contains('stgal-hud-collapsed'),
    };
}, NAME);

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
    check('状态栏默认关闭', original.modules?.hud !== true, JSON.stringify(original.modules ?? {}));
    // 总开关关着时先打开（收尾用开关关回去）
    if (original.enabled === false) {
        await toggle('enabled', true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    // 注入测试楼会重载聊天：等 ST-GaL 处理完聊天切换再开模块
    await sleep(1500);

    await toggle('mod-state', true);
    await toggle('mod-hud', true);
    await sleep(1500);

    await openReader();
    const a = await hud();
    check('状态栏显示场景', a?.scene === '放学后的教室 · 黄昏 · 晴', JSON.stringify(a));
    check('状态栏显示在场角色好感与心情', Boolean(a?.person.includes(NAME) && a.person.includes('30') && a.person.includes('开心')), JSON.stringify(a));
    const fill = await page.evaluate(() => document.querySelector('#stgal-root .stgal-hud-favor-fill')?.style.width ?? '');
    check('好感条宽度对应 30', fill === '65%', fill);

    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-hud-toggle]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(300);
    const b = await hud();
    check('可收起', Boolean(b?.collapsed && !b.scene), JSON.stringify(b));
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-hud-toggle]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(300);
    check('可展开', (await hud())?.scene === '放学后的教室 · 黄昏 · 晴');
    await closeReader();

    // 关闭角色状态：只显示场景
    await toggle('mod-state', false);
    await sleep(800);
    await openReader();
    const c = await hud();
    check('关闭角色状态后只显示场景', Boolean(c?.scene && !c.person), JSON.stringify(c));
    await closeReader();

    // 关闭状态栏
    await toggle('mod-hud', false);
    await sleep(500);
    await openReader();
    check('关闭状态栏后不显示', (await hud()) === null);
    await closeReader();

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
        if (original?.enabled === false) await toggle('enabled', false).catch(() => {});
        if (floorsReady) {
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里（1 楼），已恢复聊天状态与设置', kept.ok, JSON.stringify(kept));
        }
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== 状态栏 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
