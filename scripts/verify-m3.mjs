// M3 真实运行验证（ST / tt 通用页面逻辑）：
// 1. 生成一个 igs-character-card 图包（目标卡名 = 当前角色卡），经设置面板的文件框导入
// 2. 检查图包列表、提示词注入（ctx.extensionPrompts['ST-GaL']）
// 3. 测试楼（extra.stgalTest = 'm3'，一楼）留在聊天里下次复用（lib/test-floors），打开阅读器检查立绘 <img> 与背景已解析为 blob: URL
// 4. 删除图包，确认注入内容回落为纯格式说明
// 用法：node scripts/verify-m3.mjs [baseUrl]   或   node scripts/verify-m3.mjs --tt
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { local, need } from './lib/local-config.mjs';
import { zipStore } from './lib/zip-store.mjs';
import { openSettings, closeSettings } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const TT = process.argv.includes('--tt');
const BASE_URL = process.argv.find((a, i) => i >= 2 && !a.startsWith('--')) ?? local.stUrl;
const AUTH = local.stAuth;
const CDP_PORT = local.cdpPort;
const TAG = 'm3';
const FLOORS = [{ mes: '[igs-scene:放学后的教室|黄昏|晴][igs-char:小雪|开心|你来啦！][igs-char:阿玲|平和|嗯。][igs-char:小雪|脸红|那个……]' }];

let ok = true;
function check(name, pass, detail = '') {
    if (!pass) ok = false;
    console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
}

// 1x1 PNG（红 / 蓝 / 绿）
const png = (b64) => Buffer.from(b64, 'base64');
const RED = png('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==');
const BLUE = png('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPj/HwADAgH/mvXYQwAAAABJRU5ErkJggg==');
const GREEN = png('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M/wHwAEBgIApD5fRAAAAABJRU5ErkJggg==');

function buildPack(cardName) {
    const image = (id, i) => ({ id, files: { dataUrl: { name: `images/${i}-${id}-dataUrl.png`, mime: 'image/png' } } });
    const manifest = {
        format: 'igs-character-card',
        version: 1,
        characterName: cardName,
        library: {
            characters: { 小雪: { 喜悦: 'igs-gen:joy', 害羞: 'igs-gen:shy' } },
            scenes: { 放学后的教室: 'igs-gen:room' },
        },
        images: { joy: image('joy', 0), shy: image('shy', 1), room: image('room', 2) },
    };
    return Buffer.from(zipStore([
        { name: 'pack.json', bytes: Buffer.from(JSON.stringify(manifest)) },
        { name: 'images/0-joy-dataUrl.png', bytes: RED },
        { name: 'images/1-shy-dataUrl.png', bytes: BLUE },
        { name: 'images/2-room-dataUrl.png', bytes: GREEN },
    ]));
}

async function openPage() {
    if (!TT) {
        const browser = await chromium.launch({ channel: 'msedge', headless: true });
        const page = await browser.newPage({ httpCredentials: AUTH, viewport: { width: 1280, height: 800 } });
        await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
        return { browser, page, close: () => browser.close() };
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
    console.log('已连接 tt 页面：', page.url());
    return { browser, page, close: () => browser.close().catch(() => {}) };
}

const session = await openPage();
const setEnabled = (page, on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
let wasEnabled = true;
let layout = null;
let floorsReady = false;
try {
    const { page } = session;
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 90000 });
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    // 总开关关着时先打开（收尾关回去）
    wasEnabled = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.enabled !== false);
    // 演出里会切 ADV / NVL 布局（写进设置），收尾恢复
    layout = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.layout ?? null);
    if (!wasEnabled) {
        await setEnabled(page, true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    await page.waitForTimeout(1500);

    const cardName = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        return ctx.characters?.[Number(ctx.characterId)]?.name ?? ctx.name2 ?? '';
    });
    check('取得当前角色卡名', Boolean(cardName), cardName);

    // 经设置面板文件框导入
    await openSettings(page, 'assets');
    await page.setInputFiles('#stgal-settings [data-stgal="file"]', {
        name: 'test-pack.zip', mimeType: 'application/zip', buffer: buildPack(cardName),
    });
    const listed = await page.waitForFunction((name) => {
        const list = document.querySelector('#stgal-settings [data-stgal="packs"]');
        return list?.textContent?.includes(name) ? list.textContent.replace(/\s+/g, ' ').trim() : false;
    }, cardName, { timeout: 8000 }).then((h) => h.jsonValue()).catch(() => '');
    check('图包导入并出现在列表', Boolean(listed), String(listed).slice(0, 80));

    const prompt = await page.waitForFunction(() => {
        const value = globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL']?.value ?? '';
        return value.includes('小雪') ? value : false;
    }, null, { timeout: 5000 }).then((h) => h.jsonValue()).catch(() => '');
    check('提示词注入含格式说明', String(prompt).includes('[igs-char:'));
    check('提示词注入含图包角色与场景', String(prompt).includes('小雪：表情 喜悦、害羞') && String(prompt).includes('放学后的教室'));

    // 测试楼已在最后
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 5000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    // 停到测试楼最后一步（小雪脸红）：刚注入的楼按阅读进度会停在第一步
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="last-page"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));

    const adv = await page.waitForFunction(() => {
        const img = document.querySelector('#stgal-root .stgal-adv-sprite[data-stgal-actor="小雪"] img');
        const bg = document.querySelector('#stgal-root .stgal-adv-bg');
        if (!img || !bg) return false;
        return {
            src: img.getAttribute('src'),
            bg: bg.style.backgroundImage,
            noImgForLing: !document.querySelector('#stgal-root .stgal-adv-sprite[data-stgal-actor="阿玲"] img'),
        };
    }, null, { timeout: 8000 }).then((h) => h.jsonValue()).catch(() => null);
    check('立绘解析为图片（脸红→害羞组）', Boolean(adv?.src?.startsWith('blob:')), adv?.src ?? '无');
    check('背景解析为图片', Boolean(adv?.bg?.includes('blob:')), adv?.bg ?? '无');
    check('无图角色不跨角色借图（阿玲显示名牌）', Boolean(adv?.noImgForLing));

    // 回退一步：小雪表情变为「开心」→ 喜悦图，src 应改变
    const before = adv?.src;
    await page.evaluate(() => {
        document.querySelector('#stgal-root [data-act="prev"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        document.querySelector('#stgal-root [data-act="prev"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    const changed = await page.waitForFunction((prev) => {
        const src = document.querySelector('#stgal-root .stgal-adv-sprite[data-stgal-actor="小雪"] img')?.getAttribute('src');
        return src && src !== prev ? src : false;
    }, before, { timeout: 5000 }).then(() => true).catch(() => false);
    check('游标回退时表情差分切换', changed);

    // NVL 同样出图
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="nvl"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const nvlImg = await page.evaluate(() =>
        document.querySelector('#stgal-root .stgal-nvl-sprite[data-stgal-actor="小雪"] img')?.getAttribute('src') ?? '');
    check('NVL 布局立绘', nvlImg.startsWith('blob:'), nvlImg);
    await page.screenshot({ path: TT ? 'scripts/.verify-m3-tt.png' : 'scripts/.verify-m3.png' });
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));

    // 删除图包（图包管理在设置浮层「素材」页）
    await page.waitForTimeout(500);
    await openSettings(page, 'assets');
    await page.waitForFunction((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)), cardName, { timeout: 5000 }).catch(() => {});
    page.once('dialog', (d) => d.accept());
    await page.evaluate((name) => {
        document.querySelector(`#stgal-settings [data-stgal-delete="${name}"]`)
            ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }, cardName);
    const cleared = await page.waitForFunction(() => {
        const value = globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL']?.value ?? '';
        return value.includes('[igs-char:') && !value.includes('小雪');
    }, null, { timeout: 5000 }).then(() => true).catch(() => false);
    check('删除图包后注入回落为格式说明', cleared);

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    const { page } = session;
    await closeSettings(page).catch(() => {});
    if (layout !== null) await page.evaluate((l) => { globalThis.SillyTavern.getContext().extensionSettings.stgal.layout = l; }, layout).catch(() => {});
    if (!wasEnabled) await setEnabled(page, false).catch(() => {});
    if (floorsReady) {
        const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
        check('收尾：测试楼留在聊天里（1 楼），已恢复总开关', kept.ok, JSON.stringify(kept));
    }
    // 关浏览器前把设置落盘（同 lib/session 的 close）
    if (!TT) {
        const saved = page.waitForResponse((r) => r.url().includes('/api/settings/save'), { timeout: 10000 }).catch(() => null);
        await page.evaluate(() => globalThis.SillyTavern?.getContext().saveSettingsDebounced?.()).catch(() => {});
        await saved;
    }
    await session.close();
}

console.log(ok ? `\n=== M3 ${TT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(ok ? 0 : 1);
