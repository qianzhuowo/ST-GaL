// M0 真实运行验证：用系统 Edge（playwright-core CDP channel）打开本机 SillyTavern，
// 检查 ST-GaL 扩展是否加载、魔法棒入口/设置面板是否挂载、阅读器能否打开关闭。
// 用法：node scripts/verify-st.mjs [baseUrl]
import { chromium } from 'playwright-core';

const BASE_URL = process.argv[2] ?? 'http://127.0.0.1:8000';
const AUTH = { username: process.env.STGAL_ST_USER ?? '', password: process.env.STGAL_ST_PASS ?? '' };

const result = { ok: true, checks: [] };
function check(name, pass, detail = '') {
    result.checks.push({ name, pass, detail });
    if (!pass) result.ok = false;
    console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
}

const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
    const page = await browser.newPage({ httpCredentials: AUTH, viewport: { width: 1280, height: 800 } });
    const consoleLines = [];
    page.on('console', (msg) => consoleLines.push(`[${msg.type()}] ${msg.text()}`));
    page.on('pageerror', (err) => consoleLines.push(`[pageerror] ${err.message}`));

    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
    // 等 APP_READY 后的初始化完成
    await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 60000 })
        .catch(() => {});

    const loaded = await page.evaluate(() => globalThis.__ST_GAL_LOADED__ === true);
    check('插件初始化 (__ST_GAL_LOADED__)', loaded);

    const logLine = consoleLines.find((l) => l.includes('[ST-GaL]'));
    check('控制台加载日志', Boolean(logLine), logLine ?? '未捕获');

    const wand = await page.$('#stgal-wand-entry');
    check('魔法棒入口存在', Boolean(wand));

    const panel = await page.$('#stgal-settings-panel');
    check('设置面板存在', Boolean(panel));

    // 打开阅读器（直接调点击，不依赖菜单可见性）
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    const readerOpen = await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 5000 }).then(() => true).catch(() => false);
    check('阅读器打开', readerOpen);

    if (readerOpen) {
        await page.click('#stgal-root .stgal-stage-close');
        const closed = await page.waitForFunction(() => !document.getElementById('stgal-root'), null, { timeout: 5000 }).then(() => true).catch(() => false);
        check('阅读器关闭', closed);
        await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
        await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 5000 }).catch(() => {});
    }

    await page.screenshot({ path: 'scripts/.verify-st.png' });

    const errors = consoleLines.filter((l) => l.startsWith('[pageerror]') || (l.startsWith('[error]') && l.includes('ST-GaL')));
    check('无 ST-GaL 相关报错', errors.length === 0, errors.join(' | '));

    // 懒加载链路：开启 hello 模块 → 刷新 → chunk 被动态 import 并激活
    await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.extensionSettings.stgal.modules = { hello: true };
        ctx.saveSettingsDebounced();
    });
    await page.waitForTimeout(2500); // 等 debounce 落盘
    await page.reload({ waitUntil: 'domcontentloaded' });
    const helloActive = await page
        .waitForFunction(() => globalThis.__ST_GAL_HELLO__ === true, null, { timeout: 60000 })
        .then(() => true)
        .catch(() => false);
    check('可选模块懒加载（hello chunk）', helloActive);
    // 恢复设置
    await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.extensionSettings.stgal.modules = {};
        ctx.saveSettingsDebounced();
    });
    await page.waitForTimeout(2500);
} finally {
    await browser.close();
}

console.log(result.ok ? '\n=== M0 ST 验证全部通过 ===' : '\n=== 存在失败项 ===');
process.exit(result.ok ? 0 : 1);
