// P1 对话框皮肤视觉自查（ST）：打开演出 → 前进到一句有名牌的台词 → 依次切换 18 套皮肤，
// 每套截一张 ADV 图与一张 390px 宽窄屏图到 scripts/.out/skins/；结束时恢复原皮肤。
// 用法：node scripts/verify-skins.mjs [--tt]
import { mkdirSync } from 'node:fs';
import { openSession, createChecker, isTT } from './lib/session.mjs';

const OUT = new URL('./.out/skins/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const sleep = (ms) => page.waitForTimeout(ms);

const state = () => page.evaluate(() => {
    const stage = document.querySelector('#stgal-root .stgal-stage');
    const dialog = document.querySelector('#stgal-root .igs-dialog');
    const sel = document.querySelector('#stgal-root .stgal-skin-switch');
    const r = dialog?.getBoundingClientRect();
    const s = stage?.getBoundingClientRect();
    return {
        skins: sel ? [...sel.options].map((o) => o.value) : [],
        stageSkin: stage?.getAttribute('data-igs-dialog-skin') ?? null,
        hasSpeaker: dialog?.getAttribute('data-igs-has-speaker') === '1',
        overflow: r && s ? r.left < s.left - 1 || r.right > s.right + 1 || r.bottom > s.bottom + 1 : null,
        styleNodes: ['stgal-theme', 'stgal-skin', 'stgal-user-css'].map((id) => Boolean(document.getElementById(id))),
    };
});

let originalSkin = null;
const TAG = `skins-${Date.now()}`;
let originalEnabled = true;
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(2000);
    originalEnabled = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.enabled !== false);
    await page.evaluate((tag) => {
        const ctx = globalThis.SillyTavern.getContext();
        for (let i = ctx.chat.length - 1; i >= 0; i--) if (ctx.chat[i]?.extra?.stgalTest === tag) ctx.chat.splice(i, 1);
    }, TAG).catch(() => {});
    if (!originalEnabled) { await setEnabled(true); await sleep(1500); }
    // 追加一条带名牌的测试台词（只在内存里，结束时移除）
    await page.evaluate(async (tag) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push({
            name: 'test', is_user: false, is_system: false, extra: { stgalTest: tag },
            mes: '[igs-scene:放学后的教室|黄昏|晴][igs-char:白石纱织|开心|今天也辛苦了。窗外的夕阳刚好落在黑板上，我们一起回家吧？]',
        });
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
    }, TAG);
    await sleep(1500);
    originalSkin = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.theme?.skin ?? null);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.click());
    await sleep(800);
    // 前进到最后一句（即刚追加的带名牌台词）
    await page.keyboard.press('End');
    await sleep(300);
    for (let i = 0; i < 80 && !(await state()).hasSpeaker; i++) {
        await page.keyboard.press('ArrowRight');
        await sleep(100);
    }
    const s0 = await state();
    check('演出已打开且当前台词有名牌', s0.hasSpeaker, JSON.stringify(s0));
    check('工具栏皮肤下拉列出 18 套', s0.skins.length === 18, s0.skins.join(','));
    check('三个受管 <style> 节点都在', s0.styleNodes.every(Boolean), JSON.stringify(s0.styleNodes));

    const pick = (id) => page.evaluate((v) => {
        const sel = document.querySelector('#stgal-root .stgal-skin-switch');
        sel.value = v;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
    }, id);
    // tt 经 CDP 连到 WebView2 时 viewportSize() 为 null，改用页面实际尺寸
    const wide = page.viewportSize() ?? await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
    for (const id of s0.skins) {
        await page.setViewportSize(wide);
        await pick(id);
        await sleep(500);
        const st = await state();
        const saved = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.theme.skin);
        check(`${id}：舞台挂上皮肤并保存`, st.stageSkin === id && saved === id, JSON.stringify({ stage: st.stageSkin, saved }));
        await page.locator('#stgal-root .stgal-stage').screenshot({ path: new URL(`${id}.png`, OUT).pathname.replace(/^\/([A-Za-z]:)/, '$1') });
        await page.setViewportSize({ width: 390, height: 844 });
        await sleep(400);
        const narrow = await state();
        check(`${id}：390px 窄屏对话框不溢出`, narrow.overflow === false, JSON.stringify(narrow));
        await page.locator('#stgal-root .stgal-stage').screenshot({ path: new URL(`${id}-390.png`, OUT).pathname.replace(/^\/([A-Za-z]:)/, '$1') });
    }
    await page.setViewportSize(wide);
    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (originalSkin) {
        await page.evaluate((v) => {
            const sel = document.querySelector('#stgal-root .stgal-skin-switch');
            if (!sel) return;
            sel.value = v;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
        }, originalSkin).catch(() => {});
        await sleep(1200);
    }
    if (!originalEnabled) { await setEnabled(false).catch(() => {}); await sleep(1500); }
    await session.close();
}

console.log(checker.ok ? `\n=== 皮肤 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
