// QR 栏入口与总开关真实运行验证（ST / tt）：
//   QR 栏有原生样式的 ST-Gal 按钮与 ⋮ → 点按钮打开演出 → ⋮ 菜单三项 → 「关闭 GAL」后所有 ST-GaL 注入清空、已开模块停用、
//   按钮变暗且点击只出菜单、魔法棒也打不开演出 → 「启用 GAL」后注入与模块恢复 → QR 栏重建后按钮补回
//   → 「设置」展开设置抽屉 → 设置面板总开关与 QR 菜单双向同步 → 取消「在 QR 栏显示」后按钮消失。
// 结束时恢复原设置。用法：node scripts/verify-entry.mjs [--tt]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

const sleep = (ms) => page.waitForTimeout(ms);
const click = (sel) => page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) return false;
    const r = el.getBoundingClientRect();
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + 2, clientY: r.top + 2 }));
    return true;
}, sel);
const setBox = (key, on) => page.evaluate(([k, v]) => {
    const box = document.querySelector(`#stgal-settings-panel [data-stgal="${k}"]`);
    if (box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, [key, on]);
const prompts = () => page.evaluate(() => {
    const all = globalThis.SillyTavern.getContext().extensionPrompts ?? {};
    return Object.fromEntries(Object.entries(all).filter(([k]) => k.startsWith('ST-GaL')).map(([k, v]) => [k, Boolean(v?.value)]));
});
const button = () => page.evaluate(() => {
    const g = document.getElementById('stgal-qr');
    const b = g?.querySelector('[data-stgal="qr-button"]');
    return b ? {
        inBar: Boolean(g.closest('#qr--bar, #qr--popout')),
        label: b.querySelector('.qr--button-label')?.textContent,
        expander: Boolean(b.querySelector('.qr--button-expander')),
        native: b.classList.contains('qr--button') && b.classList.contains('menu_button'),
        off: b.classList.contains('stgal-qr-off'),
    } : null;
});
const menuItems = () => page.evaluate(() => [...document.querySelectorAll('[data-stgal="qr-menu"] [data-stgal-qr-item]')].map((li) => li.getAttribute('data-stgal-qr-item')));
const readerOpen = () => page.evaluate(() => Boolean(document.querySelector('#stgal-root .stgal-overlay')));
const closeReader = async () => { await click('#stgal-root [data-act="close"]'); await sleep(500); };
const pickMenu = async (key) => { await click('[data-stgal="qr-button"] .qr--button-expander'); await sleep(300); await click(`[data-stgal="qr-menu"] [data-stgal-qr-item="${key}"]`); await sleep(1500); };

let original = null;
let qrForced = false;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
    // 该配置若关了 QR 扩展（页面没有 QR 栏），测试期间临时打开，结束时还原
    qrForced = await page.evaluate(() => {
        if (document.getElementById('qr--bar') || document.getElementById('qr--popout')) return false;
        const box = document.getElementById('qr--isEnabled');
        if (!box || box.checked) return false;
        box.click();
        return true;
    });
    if (qrForced) await sleep(1000);
    original = await page.evaluate(() => JSON.parse(JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal)));
    if (original.enabled === false) { await setBox('enabled', true); await sleep(1500); }
    await setBox('mod-stats', true);
    await sleep(1500);

    const b0 = await button();
    check('QR 栏有原生样式的 ST-Gal 按钮与 ⋮', b0?.inBar && b0.label === 'ST-Gal' && b0.expander && b0.native && !b0.off, JSON.stringify(b0));

    await click('[data-stgal="qr-button"] .qr--button-label');
    await sleep(800);
    check('点按钮打开演出', await readerOpen());
    await closeReader();

    await click('[data-stgal="qr-button"] .qr--button-expander');
    await sleep(300);
    const items = await menuItems();
    check('⋮ 菜单：关闭 GAL、打开演出、设置', items.join(',') === 'off,open,settings', items.join(','));
    await click('[data-stgal="qr-menu"]');
    await sleep(200);
    check('点菜单外关闭菜单', (await menuItems()).length === 0);

    const before = await prompts();
    check('启用时核心与数值模块都有注入', before['ST-GaL'] === true && before['ST-GaL-stats'] === true, JSON.stringify(before));

    await pickMenu('off');
    const off = await prompts();
    const offState = await page.evaluate(() => ({
        enabled: globalThis.SillyTavern.getContext().extensionSettings.stgal.enabled,
        box: document.querySelector('#stgal-settings-panel [data-stgal="enabled"]').checked,
        statsPanel: document.querySelector('#stgal-settings [data-stgal="stats-panel"]')?.innerHTML.trim() ?? '',
    }));
    check('关闭 GAL 后所有 ST-GaL 注入清空', Object.values(off).every((v) => v === false), JSON.stringify(off));
    check('关闭后设置写入、设置面板总开关同步取消、模块面板收起', offState.enabled === false && offState.box === false && !offState.statsPanel, JSON.stringify({ ...offState, statsPanel: offState.statsPanel.length }));
    check('关闭后按钮变暗', (await button())?.off === true);

    await click('[data-stgal="qr-button"] .qr--button-label');
    await sleep(500);
    const offItems = await menuItems();
    check('关闭时点按钮只出菜单（启用 GAL、设置），不打开演出', offItems.join(',') === 'on,settings' && !(await readerOpen()), offItems.join(','));
    await click('[data-stgal="qr-menu"]');
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await sleep(600);
    check('关闭时魔法棒入口也打不开演出', !(await readerOpen()));
    const wandLabel = await page.evaluate(() => document.querySelector('#stgal-wand-entry span')?.textContent);
    check('魔法棒入口改名 ST-Gal', wandLabel === 'ST-Gal', wandLabel);

    await pickMenu('on');
    const on = await prompts();
    check('启用 GAL 后核心与数值模块注入恢复', on['ST-GaL'] === true && on['ST-GaL-stats'] === true && (await button())?.off === false, JSON.stringify(on));

    // 模拟 QR 扩展刷新：整个 #qr--bar 被移除后重建（ButtonUi.refresh 的行为）
    await page.evaluate(() => {
        const old = document.getElementById('qr--bar');
        if (!old) return;
        const fresh = old.cloneNode(false);
        const inner = document.createElement('div');
        inner.className = 'qr--buttons';
        fresh.append(inner);
        old.replaceWith(fresh);
    });
    await sleep(500);
    check('QR 栏重建后按钮自动补回', (await button())?.inBar === true, JSON.stringify(await button()));

    await pickMenu('settings');
    await page.waitForSelector('#stgal-settings', { timeout: 10000 }).catch(() => {});
    const shown = await page.evaluate(() => Boolean(document.querySelector('#stgal-settings')) && Boolean(document.querySelector('#stgal-root .stgal-overlay')));
    check('「设置」打开演出里的设置浮层（L6）', shown);
    await closeSettings(page);
    await sleep(400);
    check('关设置时一并关掉为设置打开的演出', !(await readerOpen()));

    await setBox('enabled', false);
    await sleep(1500);
    check('设置面板关闭总开关 → 按钮同步变暗、注入清空', (await button())?.off === true && Object.values(await prompts()).every((v) => !v));
    await setBox('enabled', true);
    await sleep(1500);
    check('设置面板重新启用 → 按钮恢复、注入恢复', (await button())?.off === false && (await prompts())['ST-GaL'] === true);

    await setBox('qr', false);
    await sleep(300);
    check('取消「在 QR 栏显示」后按钮消失', (await button()) === null);
    await setBox('qr', true);
    await sleep(300);
    check('重新勾选后按钮回来', (await button())?.inBar === true);

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (original) {
        await setBox('mod-stats', original.modules?.stats === true).catch(() => {});
        await setBox('qr', original.entry?.qr !== false).catch(() => {});
        await setBox('enabled', original.enabled !== false).catch(() => {});
        await sleep(1500);
        await page.evaluate((orig) => {
            const ctx = globalThis.SillyTavern.getContext();
            Object.assign(ctx.extensionSettings.stgal, { modules: orig.modules, entry: { ...orig.entry, qr: orig.entry?.qr !== false }, enabled: orig.enabled !== false });
            ctx.saveSettingsDebounced();
        }, original).catch((e) => console.log('清理失败', e));
        await sleep(1200);
    }
    if (qrForced) {
        await page.evaluate(async () => {
            const box = document.getElementById('qr--isEnabled');
            if (box?.checked) box.click();
            await new Promise((r) => setTimeout(r, 500));
            await globalThis.SillyTavern.getContext().saveSettings?.();
        }).catch(() => {});
        await sleep(800);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== 入口与总开关 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
