// 验证脚本公共：打开 ST（headless Edge + basicAuth）或 tt（启动 tauritavern.exe 后经 CDP 连接 WebView2）。
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { local, need } from './local-config.mjs';

const AUTH = local.stAuth;
const CDP_PORT = local.cdpPort;

export const isTT = process.argv.includes('--tt');

export async function openSession(baseUrl = local.stUrl) {
    if (!isTT) {
        const browser = await chromium.launch({ channel: 'msedge', headless: true });
        const page = await browser.newPage({ httpCredentials: AUTH, viewport: { width: 1280, height: 800 } });
        await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 60000 });
        await resetUi(page);
        // 关浏览器前把设置落盘：收尾恢复设置走的是 saveSettingsDebounced，紧接着关浏览器会把还没发出的保存丢掉，
        // 服务器上留下测试中途的设置（如皮肤）。再触发一次，等到 /api/settings/save 返回再关。
        const flushSettings = async () => {
            const saved = page.waitForResponse((r) => r.url().includes('/api/settings/save'), { timeout: 10000 }).catch(() => null);
            await page.evaluate(() => globalThis.SillyTavern?.getContext().saveSettingsDebounced?.()).catch(() => {});
            await saved;
        };
        return { page, close: async () => { await flushSettings(); await browser.close(); } };
    }
    const child = spawn(need('ttExe', local.ttExe), [], {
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
    // WebView 会缓存扩展的 dist/modules/*.js（文件名不带哈希），重新部署后可能仍跑旧模块：清缓存再重载，测的才是刚部署的版本
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Network.clearBrowserCache');
    await cdp.detach();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 90000 });
    await resetUi(page);
    return { page, close: () => browser.close().catch(() => {}) };
}

/** 脚本开始前清场：tt 复用同一个 WebView 页面，上一个脚本留下的设置浮层 / 演出 / 图库 / 资料页 / 立绘工坊会挡住点击。
 *  逐个按各自的关闭键关掉，等到 DOM 里一个都不剩；关不掉就直接报错（不带着残留往下跑）。 */
export async function resetUi(page) {
    const LEFT = '#stgal-settings, #stgal-root, #stgal-gallery-root, #stgal-profile-root, #stgal-studio-root';
    await page.evaluate(() => {
        document.querySelector('#stgal-settings [data-stgal-settings-close]')?.click();
        document.querySelector('#stgal-root [data-act="close"]')?.click();
        document.querySelector('#stgal-gallery-root .stgal-gallery-close')?.click();
        document.querySelector('#stgal-profile-root .stgal-gallery-close')?.click();
        document.querySelector('#stgal-studio-root .stgal-studio-close')?.click();
    });
    await page.waitForFunction((sel) => !document.querySelector(sel), LEFT, { timeout: 5000 }).catch(async () => {
        const left = await page.evaluate((sel) => [...document.querySelectorAll(sel)].map((e) => e.id || e.className), LEFT);
        throw new Error(`清场失败，仍有残留：${left.join(', ')}`);
    });
}

/** 当前视口尺寸。tt 经 CDP 连到 WebView2 时 page.viewportSize() 为 null，回退到页面实际的 innerWidth / innerHeight */
export async function viewportOf(page) {
    return page.viewportSize() ?? await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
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

/** 小白X「剧情总结」会把已总结范围内的楼自动隐藏（is_system = true）；它记在聊天元数据里的边界可能来自之前的测试楼，
 *  一堆测试楼推进去后前面的楼会被它藏掉（ST-GaL 照宿主语义跳过隐藏楼）。测试期间用它自己的「本聊天关闭剧情总结」开关
 *  （chatMetadata.extensions.LittleWhiteBox.storySummaryEnabled = false，关闭后它不再管理本聊天的隐藏），只改内存；
 *  返回恢复函数。没装小白X时也无害。 */
export async function isolateHostHiding(page) {
    const saved = await page.evaluate(() => {
        const meta = globalThis.SillyTavern.getContext().chatMetadata;
        if (!meta) return { skip: true };
        meta.extensions ??= {};
        const ext = (meta.extensions.LittleWhiteBox ??= {});
        const had = Object.hasOwn(ext, 'storySummaryEnabled');
        const was = ext.storySummaryEnabled;
        ext.storySummaryEnabled = false;
        return { skip: false, had, was };
    });
    return async () => {
        if (saved.skip) return;
        await page.evaluate((s) => {
            const ext = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.LittleWhiteBox;
            if (!ext) return;
            if (s.had) ext.storySummaryEnabled = s.was;
            else delete ext.storySummaryEnabled;
        }, saved).catch(() => {});
    };
}

/** 打开游戏内设置浮层（L6）并切到某个分区：走扩展面板的「打开设置」（演出没开时先打开演出，关设置时一并关演出）。
 *  分区：look 外观 / play 播放 / stage 演出 / toolbar 工具栏 / draw 出图 / assets 素材 / modules 模块 / data 其他 */
export async function openSettings(page, tab) {
    const open = await page.evaluate(() => Boolean(document.querySelector('#stgal-settings')));
    if (!open) await page.evaluate(() => document.querySelector('#stgal-settings-panel [data-stgal="open-settings"]')?.click());
    await page.waitForSelector('#stgal-settings', { timeout: 10000 });
    if (tab) {
        await page.evaluate((t) => document.querySelector(`#stgal-settings [data-stgal-set-tab="${t}"]`)?.click(), tab);
        await page.waitForSelector(`#stgal-settings [data-stgal-set-body="${tab}"] > *`, { state: 'attached', timeout: 10000 });
    }
}

/** 关设置浮层（若演出是为设置才打开的，演出也一并关掉） */
export async function closeSettings(page) {
    await page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-settings-close]')?.click());
    await page.waitForFunction(() => !document.querySelector('#stgal-settings'), null, { timeout: 5000 }).catch(() => {});
}

/** 演出窗口种类（P8：pc 电脑浮窗是默认、mobile 窄屏浮窗、overlay 全屏遮罩）。按舞台铺满视口、点遮罩等写断言的脚本
 *  在打开演出前用它设成要测的种类（只改内存，下次打开演出生效）；返回恢复函数，收尾在关会话前调用。 */
export async function useWindowMode(page, mode) {
    const was = await page.evaluate((m) => {
        const reader = globalThis.SillyTavern.getContext().extensionSettings.stgal?.reader;
        if (!reader) throw new Error('没有 extensionSettings.stgal.reader（ST-GaL 未加载？）');
        const prev = reader.window;
        reader.window = m;
        return prev;
    }, mode);
    return () => page.evaluate((w) => {
        const ctx = globalThis.SillyTavern.getContext();
        const reader = ctx.extensionSettings.stgal?.reader;
        if (!reader) return;
        reader.window = w;
        // 测试中途的保存（换布局等）可能已把测试用的窗口写进服务器；再存一次（tt 的 close 不代为落盘）
        ctx.saveSettingsDebounced?.();
    }, was).catch(() => {});
}
