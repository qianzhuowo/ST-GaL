// M0 tt酒馆真实运行验证：以 WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS 开启远程调试端口启动 tauritavern.exe，
// 然后经 CDP 连接 WebView2 检查 ST-GaL 加载情况。
// 用法：node scripts/verify-tt.mjs
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { local, need } from './lib/local-config.mjs';

const CDP_PORT = local.cdpPort;

const result = { ok: true };
function check(name, pass, detail = '') {
    if (!pass) result.ok = false;
    console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
}

console.log('启动 tauritavern.exe …');
const child = spawn(need('ttExe', local.ttExe), [], {
    detached: true,
    stdio: 'ignore',
    env: {
        ...process.env,
        WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${CDP_PORT}`,
    },
});
child.unref();

async function connect(retries = 40) {
    for (let i = 0; i < retries; i++) {
        try {
            return await chromium.connectOverCDP(`http://127.0.0.1:${CDP_PORT}`);
        } catch {
            await new Promise((r) => setTimeout(r, 1500));
        }
    }
    throw new Error('无法连接 WebView2 调试端口');
}

let browser = null;
try {
    browser = await connect();
    const contexts = browser.contexts();
    const pages = contexts.flatMap((c) => c.pages());
    const page = pages.find((p) => !p.url().startsWith('devtools')) ?? pages[0];
    if (!page) throw new Error('未找到 tt 页面');
    console.log('已连接页面：', page.url());

    const consoleLines = [];
    page.on('console', (msg) => consoleLines.push(`[${msg.type()}] ${msg.text()}`));
    page.on('pageerror', (err) => consoleLines.push(`[pageerror] ${err.message}`));

    // 等待 ST-GaL 初始化（tt 的 third-party 在 APP_READY 后才激活）
    const loaded = await page
        .waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 90000 })
        .then(() => true)
        .catch(() => false);
    check('插件初始化 (__ST_GAL_LOADED__)', loaded);

    const hostKind = await page.evaluate(() =>
        Boolean(window.__TAURITAVERN__ && typeof window.__TAURITAVERN__ === 'object'));
    check('识别为 tauritavern 宿主', hostKind);

    const wand = await page.$('#stgal-wand-entry');
    check('魔法棒入口存在', Boolean(wand));

    const panel = await page.$('#stgal-settings-panel');
    check('设置面板存在', Boolean(panel));

    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    const readerOpen = await page
        .waitForSelector('#stgal-root .stgal-overlay', { timeout: 5000 })
        .then(() => true)
        .catch(() => false);
    check('阅读器打开', readerOpen);

    if (readerOpen) {
        await page.click('#stgal-root [data-act="close"]');
        const closed = await page
            .waitForFunction(() => !document.getElementById('stgal-root'), null, { timeout: 5000 })
            .then(() => true)
            .catch(() => false);
        check('阅读器关闭', closed);
    }

    await page.screenshot({ path: 'scripts/.verify-tt.png' });

    const errors = consoleLines.filter((l) => l.includes('ST-GaL') && (l.startsWith('[error]') || l.startsWith('[pageerror]')));
    check('无 ST-GaL 相关报错', errors.length === 0, errors.join(' | '));

    // 懒加载链路：开启 hello 模块 → 刷新 → chunk 经 tt 的 third-party 资源端点动态 import
    await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.extensionSettings.stgal.modules = { hello: true };
        ctx.saveSettingsDebounced();
    });
    await page.waitForTimeout(2500);
    await page.reload({ waitUntil: 'domcontentloaded' });
    const helloActive = await page
        .waitForFunction(() => globalThis.__ST_GAL_HELLO__ === true, null, { timeout: 90000 })
        .then(() => true)
        .catch(() => false);
    check('可选模块懒加载（hello chunk）', helloActive);
    await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.extensionSettings.stgal.modules = {};
        ctx.saveSettingsDebounced();
    });
    await page.waitForTimeout(2500);
} catch (error) {
    check('tt 验证执行', false, String(error?.message ?? error));
} finally {
    if (browser) await browser.close().catch(() => {});
}

console.log(result.ok ? '\n=== M0 tt 验证全部通过 ===' : '\n=== 存在失败项 ===');
process.exit(result.ok ? 0 : 1);
