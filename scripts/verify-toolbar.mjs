// L1 工具栏与快捷栏自查（ST / tt）：打开演出 → 检查右上工具栏、对话框下快捷栏、按钮点击不推进剧情、
// 隐藏对话框（点画面恢复且不推进）、收起工具栏、图库/资料按钮随模块开关、底色跟随皮肤；
// 截图到 scripts/.out/toolbar/。结束时恢复原皮肤、模块开关；测试楼（extra.stgalTest = 'toolbar'）留在聊天里下次复用（lib/test-floors）。
// 用法：node scripts/verify-toolbar.mjs [--tt]
import { mkdirSync, writeFileSync } from 'node:fs';
import { openSession, createChecker, isTT, viewportOf, useWindowMode } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const OUT = new URL('./.out/toolbar/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
// 断言按全屏遮罩写（舞台铺满视口、点画面）：开头设成全屏遮罩，收尾恢复（默认是电脑浮窗）
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const sleep = (ms) => page.waitForTimeout(ms);

// 宿主页面的远程网络字体可能一直下不完：最多等 15 秒，然后用 CDP 按舞台矩形截图，不等字体
let cdp = null;
const shot = async (name) => {
    await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 15000))]));
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    cdp ??= await page.context().newCDPSession(page);
    // boundingBox 相对视口，CDP 的 clip 相对整页：窄屏下宿主页面可能滚动过，要加上滚动偏移
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};

const LINES = ['第一句：放学铃响了。', '第二句：窗外的夕阳刚好落在黑板上。', '第三句：我们一起回家吧？'];
const state = () => page.evaluate(() => {
    const root = document.querySelector('#stgal-root');
    const stage = root?.querySelector('.stgal-stage');
    const acts = (sel) => [...(root?.querySelectorAll(`${sel} [data-act]`) ?? [])].filter((b) => b.offsetParent !== null).map((b) => b.getAttribute('data-act'));
    const bar = root?.querySelector('#igs-ctrl-bar')?.getBoundingClientRect();
    const s = stage?.getBoundingClientRect();
    const cs = stage ? getComputedStyle(stage) : null;
    return {
        text: root?.querySelector('.igs-dialog-layer .igs-text')?.textContent?.trim() ?? null,
        dialog: Boolean(root?.querySelector('.igs-dialog-layer .igs-dialog')),
        top: acts('#igs-bar-btns'),
        pinned: acts('#igs-bar-pinned'),
        fixed: [...(root?.querySelectorAll('#igs-ctrl-bar > [data-act]') ?? [])].map((b) => b.getAttribute('data-act')),
        dialogBar: acts('#igs-dialog-bar'),
        barBtnsVisible: root?.querySelector('#igs-bar-btns')?.offsetParent != null,
        oldButtons: root?.querySelectorAll('.stgal-ctrl, .stgal-stage-close, .stgal-layout-btn').length ?? -1,
        hiddenClass: stage?.classList.contains('igs-dialog-hidden') ?? null,
        ink: cs?.getPropertyValue('--igs-bar-ink').trim() ?? '',
        plate: cs?.getPropertyValue('--igs-bar-plate').trim() ?? '',
        barColor: root?.querySelector('#igs-ctrl-bar') ? getComputedStyle(root.querySelector('#igs-ctrl-bar')).color : '',
        headerBg: root?.querySelector('.stgal-stage-bar') ? getComputedStyle(root.querySelector('.stgal-stage-bar')).backgroundColor : '',
        barInside: bar && s ? bar.left >= s.left - 1 && bar.right <= s.right + 1 && bar.top >= -1 : null,
        stageInView: s ? s.top >= -1 && s.bottom <= innerHeight + 1 : null,
        dialogBarColor: root?.querySelector('#igs-dialog-bar') ? getComputedStyle(root.querySelector('#igs-dialog-bar')).color : '',
    };
});
// 计算样式里的颜色可能是 rgb() 也可能是 color(srgb …)（color-mix 的结果），只比 RGB 三个通道
const rgbOf = (value) => {
    const n = (String(value).match(/[\d.]+/g) ?? []).map(Number).slice(0, 3);
    return String(value).startsWith('color(') ? n.map((x) => x * 255) : n;
};
const sameRgb = (a, b) => { const x = rgbOf(a); const y = rgbOf(b); return x.length === 3 && y.length === 3 && x.every((v, i) => Math.abs(v - y[i]) <= 2); };
const clickAct = (act, scope = '#stgal-root') => page.locator(`${scope} [data-act="${act}"]`).first().click();
const pick = (id) => page.evaluate((v) => {
    const sel = document.querySelector('#stgal-root .stgal-skin-switch');
    sel.value = v;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
}, id);
const setModule = (id, on) => page.evaluate(({ id, on }) => {
    const box = document.querySelector(`#stgal-settings-panel [data-stgal="mod-${id}"]`);
    if (!box || box.checked === on) return;
    box.checked = on;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, { id, on });

const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
let originalEnabled = true;
let originalSkin = null;
const originalModules = {};
const TAG = 'toolbar';
const FLOORS = [{ mes: `[igs-scene:放学后的教室|黄昏|晴]${LINES.map((l) => `[igs-char:白石纱织|开心|${l}]`).join('')}` }];
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(2000);
    originalEnabled = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.enabled !== false);
    if (!originalEnabled) { await setEnabled(true); await sleep(1500); }
    originalSkin = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.theme?.skin ?? null);
    for (const id of ['gallery', 'profile']) originalModules[id] = await page.evaluate((m) => globalThis.SillyTavern.getContext().extensionSettings.stgal?.modules?.[m] === true, id);
    // 第一轮：图库、资料模块关着
    for (const id of ['gallery', 'profile']) await setModule(id, false);
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    await sleep(1500);

    const openReader = async () => {
        await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
        await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });
        // 工具栏可能是收起的（布局按钮不可见），直接派发点击
        await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
        await sleep(500);
        await page.keyboard.press('End');
        await sleep(400);
    };
    const closeReader = async () => { await clickAct('close'); await sleep(500); };

    // 收起状态存在浏览器本地：先清掉，确认默认收起；展开后关掉再开仍是展开
    const stored = () => page.evaluate(() => localStorage.getItem('stgal.toolbar.collapsed'));
    await page.evaluate(() => localStorage.removeItem('stgal.toolbar.collapsed'));
    await openReader();
    const s0 = await state();
    check('默认收起：可收起区隐藏，只剩展开钮与关闭钮', !s0.barBtnsVisible && JSON.stringify(s0.fixed) === '["toggle-bar","close"]'
        && await page.locator('#stgal-root [data-act="toggle-bar"]').getAttribute('aria-expanded') === 'false', JSON.stringify(s0));
    check('默认收起时对话框下快捷栏照常', JSON.stringify(s0.dialogBar) === '["first-turn","prev-turn","prev","next","next-turn","auto-play","quick-save","quick-load"]', JSON.stringify(s0.dialogBar));
    await shot('default-collapsed.png');
    await clickAct('toggle-bar');
    await sleep(300);
    check('点展开：可收起区出现，本地存 "0"', (await state()).barBtnsVisible && await stored() === '0', String(await stored()));
    await closeReader();
    await openReader();
    check('关掉再开：保持展开', (await state()).barBtnsVisible);
    await pick('gradient-veil');
    await sleep(600);
    let s = await state();
    check('旧的 ⟨ ⟩ ⇥ × 文字按钮与页签已删除', s.oldButtons === 0, String(s.oldButtons));
    check('常驻区是收起钮与关闭钮', JSON.stringify(s.fixed) === '["toggle-bar","close"]', JSON.stringify(s.fixed));
    // 存过排序的用户，新按钮（skip-read、fullscreen）补在排序末尾，所以按集合比；页面不能全屏时没有全屏按钮
    const fsOn = await page.evaluate(() => document.fullscreenEnabled === true);
    const expectTop = ['first-page', 'hide', 'last-page', 'layout', 'skin', 'skip-read', ...(fsOn ? ['fullscreen'] : [])].sort();
    check('顶栏：本楼首页、本楼末页、跳过、隐藏对话框、全屏（能全屏时）、布局、皮肤（模块关时没有图库/资料）', JSON.stringify([...s.top].sort()) === JSON.stringify(expectTop), JSON.stringify(s.top));
    check('对话框下快捷栏：目录、上一轮、上一页、下一页、下一轮、自动播放、快速存档、快速读档', JSON.stringify(s.dialogBar) === '["first-turn","prev-turn","prev","next","next-turn","auto-play","quick-save","quick-load"]', JSON.stringify(s.dialogBar));
    check('当前是最后一句', s.text === LINES[2], s.text);
    await shot('default-wide.png');

    // 点快捷栏按钮只做按钮本身的事，不额外推进
    await clickAct('prev', '#igs-dialog-bar');
    await sleep(200);
    await clickAct('prev', '#igs-dialog-bar');
    await sleep(200);
    s = await state();
    check('快捷栏「上一页」两次回到第一句（不被画面点击推进抵消）', s.text === LINES[0], s.text);
    await clickAct('next', '#igs-dialog-bar');
    await sleep(200);
    s = await state();
    check('快捷栏「下一页」只前进一句', s.text === LINES[1], s.text);
    // 顶栏按钮同样不推进
    await page.locator('#stgal-root [data-stgal-layout="adv"]').click();
    await sleep(200);
    s = await state();
    check('点顶栏按钮不推进', s.text === LINES[1], s.text);
    // 点画面照常推进
    await page.locator('#stgal-root .stgal-adv-cast').click({ position: { x: 200, y: 60 } });
    await sleep(200);
    s = await state();
    check('点画面照常推进一句', s.text === LINES[2], s.text);
    await clickAct('prev', '#igs-dialog-bar');
    await sleep(200);

    // 隐藏对话框
    await clickAct('hide');
    await sleep(300);
    s = await state();
    check('隐藏对话框：对话框与快捷栏消失，按钮按下', !s.dialog && s.hiddenClass === true && s.dialogBar.length === 0
        && await page.locator('#stgal-root [data-act="hide"]').getAttribute('aria-pressed') === 'true', JSON.stringify(s));
    check('隐藏后上一页、下一页回到顶栏', s.top.includes('prev') && s.top.includes('next'), JSON.stringify(s.top));
    await shot('dialog-hidden.png');
    await page.locator('#stgal-root .stgal-adv-cast').click({ position: { x: 200, y: 60 } });
    await sleep(300);
    s = await state();
    check('点画面恢复对话框且不推进', s.dialog && s.text === LINES[1] && s.hiddenClass === false, JSON.stringify({ dialog: s.dialog, text: s.text }));
    await clickAct('hide');
    await sleep(200);
    await clickAct('hide');
    await sleep(200);
    s = await state();
    check('再按一次「隐藏对话框」也能恢复', s.dialog && s.text === LINES[1], JSON.stringify({ dialog: s.dialog, text: s.text }));

    // 收起工具栏
    await clickAct('toggle-bar');
    await sleep(300);
    s = await state();
    check('收起工具栏：可收起区隐藏，收起钮与关闭钮还在', !s.barBtnsVisible && JSON.stringify(s.fixed) === '["toggle-bar","close"]', JSON.stringify(s));
    await shot('toolbar-collapsed.png');
    check('收起后本地存 "1"', await stored() === '1', String(await stored()));
    await closeReader();
    await openReader();
    check('关掉再开：保持收起', !(await state()).barBtnsVisible);
    await clickAct('toggle-bar');
    await sleep(300);
    check('再点展开', (await state()).barBtnsVisible);

    // 底色跟随皮肤
    const seen = [];
    for (const id of ['gradient-veil', 'retro-japanese', 'cute-pink', 'black-white-manga', 'scifi-holo']) {
        await pick(id);
        await sleep(700);
        s = await state();
        seen.push({ id, ink: s.ink, plate: s.plate });
        check(`${id}：写入 --igs-bar-ink / --igs-bar-plate，图标色 = 正文色，顶栏底 = plate`, Boolean(s.ink && s.plate) && s.barColor === s.ink && sameRgb(s.headerBg, s.plate),
            JSON.stringify({ ink: s.ink, plate: s.plate, barColor: s.barColor, headerBg: s.headerBg }));
        check(`${id}：快捷栏继承正文色`, s.dialogBarColor === s.ink, JSON.stringify({ dialogBar: s.dialogBarColor, ink: s.ink }));
        await shot(`skin-${id}.png`);
    }
    check('5 套皮肤的工具栏配色不全相同', new Set(seen.map((x) => `${x.ink}|${x.plate}`)).size >= 3, JSON.stringify(seen));

    // 窄屏 390px
    await pick('gradient-veil');
    await sleep(500);
    const wide = await viewportOf(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await sleep(500);
    s = await state();
    check('390px：舞台在视口内，工具栏不溢出，快捷栏仍在', s.stageInView === true && s.barInside === true && s.dialogBar.length === 8, JSON.stringify(s));
    await shot('default-390.png');
    await page.setViewportSize(wide);
    await sleep(400);
    await closeReader();

    // 第二轮：开图库、资料模块，按钮出现且能打开浮层
    await setModule('gallery', true);
    await setModule('profile', true);
    await sleep(800);
    await openReader();
    s = await state();
    check('模块开启后顶栏出现图库与资料按钮', s.top.includes('cg-gallery') && s.top.includes('profile'), JSON.stringify(s.top));
    const textBefore = s.text;
    await clickAct('cg-gallery');
    await page.waitForSelector('#stgal-gallery-root .stgal-gallery-overlay', { timeout: 8000 }).catch(() => {});
    check('点图库按钮打开 CG 图库', await page.locator('#stgal-gallery-root .stgal-gallery-overlay').count() === 1);
    // 用空格，不按 →：ST 在 document 上监听 →，最后一楼是测试楼，会触发 swipe 重新生成
    await page.keyboard.press('Space');
    await sleep(200);
    await page.locator('#stgal-gallery-root .stgal-gallery-close').click().catch(() => {});
    await sleep(300);
    await clickAct('profile');
    await page.waitForSelector('#stgal-profile-root .stgal-gallery-overlay', { timeout: 8000 }).catch(() => {});
    check('点资料按钮打开资料页', await page.locator('#stgal-profile-root .stgal-gallery-overlay').count() === 1);
    await page.locator('#stgal-profile-root .stgal-gallery-close').click().catch(() => {});
    await sleep(300);
    s = await state();
    check('浮层开着时按键不推进背后的演出', s.text === textBefore, JSON.stringify({ before: textBefore, after: s.text }));
    await shot('modules-on.png');
    await closeReader();

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.click()).catch(() => {});
    for (const [id, on] of Object.entries(originalModules)) await setModule(id, on).catch(() => {});
    if (originalSkin) {
        await page.evaluate((v) => {
            const s = globalThis.SillyTavern.getContext().extensionSettings.stgal;
            if (s?.theme) s.theme.skin = v;
            globalThis.SillyTavern.getContext().saveSettingsDebounced?.();
        }, originalSkin).catch(() => {});
    }
    const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
    check('收尾：测试楼留在聊天里，已恢复皮肤 / 模块开关', kept.ok, JSON.stringify(kept));
    if (!originalEnabled) await setEnabled(false).catch(() => {});
    await sleep(1500);
    await restoreWindow();
    await session.close();
}

console.log(checker.ok ? `\n=== 工具栏 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
