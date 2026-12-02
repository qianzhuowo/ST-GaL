// 验证脚本公共：打开 ST（headless Edge + basicAuth）或 tt（启动 tauritavern.exe 后经 CDP 连接 WebView2）。
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';

const AUTH = { username: process.env.STGAL_ST_USER ?? '', password: process.env.STGAL_ST_PASS ?? '' };
const TT_EXE = (process.env.STGAL_TT_EXE ?? '');
const CDP_PORT = 9666;

export const isTT = process.argv.includes('--tt');

export async function openSession(baseUrl = 'http://127.0.0.1:8000') {
    if (!isTT) {
        const browser = await chromium.launch({ channel: 'msedge', headless: true });
        const page = await browser.newPage({ httpCredentials: AUTH, viewport: { width: 1280, height: 800 } });
        await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 60000 });
        return { page, close: () => browser.close() };
    }
    const child = spawn(TT_EXE, [], {
        detached: true,
        stdio: 'ignore',
        env: { ...process.env, WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${CDP_PORT}` },
    });
    child.unref();
    let browser = null;
    for (let i = 0; i < 40 && !browser; i++) {
        browser = await chromium.connectOverCDP(`http://127.0.0.1:${CDP_PORT}`).catch(() => null);
        if (!browser) await new Promise((r) => setTimeout(r, 1500));
    }
    if (!browser) throw new Error('无法连接 WebView2 调试端口');
    let page = null;
    for (let i = 0; i < 20 && !page; i++) {
        page = browser.contexts().flatMap((c) => c.pages()).find((p) => p.url().startsWith('http://tauri.localhost')) ?? null;
        if (!page) await new Promise((r) => setTimeout(r, 500));
    }
    if (!page) throw new Error('未找到 tt 页面');
    await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 90000 });
    return { page, close: () => browser.close().catch(() => {}) };
}

export function createChecker() {
    let ok = true;
    return {
        check(name, pass, detail = '') {
            if (!pass) ok = false;
            console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
        },
        get ok() {
            return ok;
        },
    };
}
