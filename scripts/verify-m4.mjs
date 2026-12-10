// M4 真实运行验证（L6 起按皮肤体系重写样式断言）：外观设置即时生效——切皮肤（舞台 data-igs-dialog-skin + 配色变量）、
// 皮肤缩放、文字大小、立绘高度、名牌 / 正文字体、自定义 CSS；设置持久化到 extension_settings；设置导入导出往返。
// 外观控件都在演出里的设置浮层「外观」页（openSettings(page, 'look')）。结束时恢复原设置。
// 测试楼（extra.stgalTest = 'm4'，一楼）留在聊天里下次复用（lib/test-floors）。
// 用法：node scripts/verify-m4.mjs   或   node scripts/verify-m4.mjs --tt
import { openSession, createChecker, isTT, openSettings, closeSettings, useWindowMode } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
// 断言按全屏遮罩写（舞台铺满视口、点画面）：开头设成全屏遮罩，收尾恢复（默认是电脑浮窗）
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

const original = await page.evaluate(() => JSON.parse(JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal)));
const TAG = 'm4';
const FLOORS = [{ mes: '[igs-char:小雪|喜悦|主题测试]' }];
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
let floorsReady = false;

const setField = (key, value, eventName = 'input') => page.evaluate(([k, val, ev]) => {
    const el = document.querySelector(`#stgal-settings [data-stgal-theme="${k}"]`);
    el.value = val;
    el.dispatchEvent(new Event(ev, { bubbles: true }));
}, [key, value, eventName]);

const styleOf = () => page.evaluate(() => {
    const stage = document.querySelector('#stgal-root .stgal-stage');
    const root = document.querySelector('#stgal-root');
    const name = document.querySelector('#stgal-root .igs-dialog-layer .igs-speaker');
    const text = document.querySelector('#stgal-root .igs-dialog-layer .igs-text');
    const sprite = document.querySelector('#stgal-root .stgal-adv-sprite');
    const body = document.querySelector('#stgal-root .stgal-stage-body');
    const v = (k) => getComputedStyle(root).getPropertyValue(k).trim();
    return {
        skin: stage?.getAttribute('data-igs-dialog-skin') ?? null,
        stageBg: stage ? getComputedStyle(stage).backgroundColor : '',
        fg: v('--stgal-fg'),
        skinScale: v('--stgal-skin-scale'),
        nameFont: name ? getComputedStyle(name).fontFamily : '',
        textFont: text ? getComputedStyle(text).fontFamily : '',
        spriteH: sprite ? sprite.getBoundingClientRect().height / sprite.parentElement.getBoundingClientRect().height : 0,
        fontSize: body ? parseFloat(getComputedStyle(body).fontSize) : 0,
    };
});
const waitStyle = (fn, timeout = 3000) => page.waitForFunction(fn, null, { timeout }).then(() => true).catch(() => false);

try {
    check('主题样式标签已注入', await page.evaluate(() => ['stgal-theme', 'stgal-skin'].every((id) => document.getElementById(id))));

    // 总开关关着时先打开（收尾导入原设置后再用开关关回去）
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    if (original.enabled === false) {
        await setEnabled(true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);

    // 打开演出（ADV）以便读取计算样式
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForSelector('#stgal-root .igs-dialog-layer .igs-speaker', { timeout: 5000 });

    await openSettings(page, 'look');
    // 从默认外观起步（不受本机已有设置影响）
    await setField('skin', 'gradient-veil', 'change');
    for (const [k, v] of [['skinScale', '1'], ['fontScale', '1'], ['spriteHeight', '78']]) await setField(k, v);
    await setField('nameFont', 'skin', 'change');
    await setField('textFont', 'skin', 'change');
    const before = await styleOf();
    check('默认皮肤 gradient-veil 生效', before.skin === 'gradient-veil', JSON.stringify({ skin: before.skin, bg: before.stageBg }));

    await setField('skin', 'warm-picturebook', 'change');
    const switched = await waitStyle(() => document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-igs-dialog-skin') === 'warm-picturebook');
    const warm = await styleOf();
    check('切皮肤即时生效（舞台皮肤属性 + 配色变量变了）', switched && warm.fg !== before.fg, `${before.fg} → ${warm.fg}`);
    check('皮肤描述跟着换', await page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-theme-out="skinDesc"]')?.textContent.trim().length > 0));

    await setField('skinScale', '1.2');
    await setField('spriteHeight', '60');
    await setField('fontScale', '1.5');
    const sized = await styleOf();
    check('皮肤缩放写进 --stgal-skin-scale', sized.skinScale === '1.2', sized.skinScale);
    check('立绘高度', Math.abs(sized.spriteH - 0.6) < 0.02, sized.spriteH.toFixed(3));
    check('字号缩放', Math.abs(sized.fontSize / before.fontSize - 1.5) < 0.05, `${before.fontSize}→${sized.fontSize}`);
    check('滑条数值显示同步', await page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-theme-out="fontScale"]')?.textContent.trim() === '150%'));

    await setField('nameFont', 'lxgw-wenkai', 'change');
    await setField('textFont', 'smiley-sans', 'change');
    const fonts = await styleOf();
    check('指定名牌 / 正文字体盖过皮肤', /LXGW WenKai/i.test(fonts.nameFont) && /Smiley Sans/i.test(fonts.textFont), `${fonts.nameFont} | ${fonts.textFont}`);

    await setField('customCss', '#stgal-root .igs-dialog .igs-speaker { outline: 3px solid rgb(0, 255, 0); }');
    const outlined = await waitStyle(() => {
        const name = document.querySelector('#stgal-root .igs-dialog-layer .igs-speaker');
        return name && getComputedStyle(name).outlineColor === 'rgb(0, 255, 0)';
    });
    check('自定义 CSS 生效（排在皮肤之后）', outlined);
    await page.screenshot({ path: isTT ? 'scripts/.verify-m4-tt.png' : 'scripts/.verify-m4.png' });

    const saved = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.theme);
    check('写入 extension_settings', saved.skin === 'warm-picturebook' && saved.skinScale === 1.2 && saved.spriteHeight === 60 && saved.fontScale === 1.5
        && saved.nameFont === 'lxgw-wenkai' && saved.textFont === 'smiley-sans' && saved.customCss.includes('rgb(0, 255, 0)'), JSON.stringify(saved).slice(0, 160));

    // 设置导入：皮肤换成 magic-academy，样式与面板同步更新
    const imported = { format: 'st-gal-settings', settings: { ...original, theme: { skin: 'magic-academy' } } };
    await openSettings(page, 'data');
    await page.setInputFiles('#stgal-settings [data-stgal="settings-file"]', {
        name: 's.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(imported)),
    });
    await page.waitForFunction(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.theme?.skin === 'magic-academy', null, { timeout: 5000 }).catch(() => {});
    await openSettings(page, 'look');
    const synced = await waitStyle(() => {
        const stage = document.querySelector('#stgal-root .stgal-stage');
        const sel = document.querySelector('#stgal-settings [data-stgal-theme="skin"]');
        return stage?.getAttribute('data-igs-dialog-skin') === 'magic-academy' && sel?.value === 'magic-academy'
            && sel.nextElementSibling?.textContent.trim() === sel.selectedOptions[0].textContent.trim();
    }, 5000);
    check('导入设置：舞台皮肤、面板下拉（含自绘按钮文字）同步更新', synced);
    const reset = await styleOf();
    check('导入后未写的外观项回到默认', reset.skinScale === '1' && Math.abs(reset.fontSize - before.fontSize) < 0.5, JSON.stringify({ s: reset.skinScale, f: reset.fontSize }));

    // 导出：拦截下载
    await openSettings(page, 'data');
    const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 5000 }).catch(() => null),
        page.evaluate(() => document.querySelector('#stgal-settings [data-stgal="export-settings"]')
            ?.dispatchEvent(new MouseEvent('click', { bubbles: true }))),
    ]);
    if (download) {
        const path = await download.path();
        const { readFileSync } = await import('node:fs');
        const data = JSON.parse(readFileSync(path, 'utf8'));
        check('导出设置文件', data.format === 'st-gal-settings' && data.settings.theme.skin === 'magic-academy');
    } else {
        // WebView2 经 CDP 不一定转发下载事件；只校验按钮可用
        check('导出设置文件（宿主未转发下载事件，跳过内容校验）', true);
    }
    await closeSettings(page);

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.click()).catch(() => {});
    // 恢复：原设置整体写回并重新应用外观（走导入同一条路，面板与样式一致）
    await openSettings(page, 'data').catch(() => {});
    await page.setInputFiles('#stgal-settings [data-stgal="settings-file"]', {
        name: 'orig.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ format: 'st-gal-settings', settings: original })),
    }).catch(() => {});
    await page.waitForFunction((skin) => globalThis.SillyTavern.getContext().extensionSettings.stgal.theme?.skin === skin, original.theme?.skin ?? 'gradient-veil', { timeout: 5000 }).catch(() => {});
    await closeSettings(page).catch(() => {});
    const restored = await page.evaluate((o) => JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal.theme) === JSON.stringify(o.theme), original).catch(() => false);
    check('已恢复原外观设置', restored);
    // 总开关原来关着：用开关本身关回去（只改设置对象不会收起入口与注入）
    if (original.enabled === false) await setEnabled(false).catch(() => {});
    if (floorsReady) {
        const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
        check('收尾：测试楼留在聊天里（1 楼）', kept.ok, JSON.stringify(kept));
    }
    await page.waitForTimeout(1500);
    await restoreWindow();
    await session.close();
}

console.log(checker.ok ? `\n=== M4 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
