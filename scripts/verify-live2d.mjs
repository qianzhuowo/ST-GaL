// 可选模块 7「Live2D 立绘」真实运行验证（ST / tt）：
//   开启模块 → 导入坏 zip 报错 → 导入本机模型 zip（scripts/local.config.json 的 live2dModelDir 或环境变量 STGAL_LIVE2D_DIR）
//   → 绑定到测试角色 → ADV 演出里该角色换成沙箱 iframe 并加载成功（需要能访问运行库 CDN）
//   → 运行库地址改成不可用地址后退回静态立绘 → 删除模型、关闭模块后不再出现 iframe。
// 结束时删除导入的模型、恢复原设置。
// 测试楼（extra.stgalTest = 'LIVE2D'，一楼）留在聊天里下次复用（lib/test-floors）。
// 用法：node scripts/verify-live2d.mjs [--tt]
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, basename } from 'node:path';
import { zipSync } from 'fflate';
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';
import { local, need } from './lib/local-config.mjs';

const modelDir = need('live2dModelDir', local.live2dModelDir);
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const zipBytes = zipSync(Object.fromEntries(walk(modelDir).map((f) => [`${basename(modelDir)}/${relative(modelDir, f).replace(/\\/g, '/')}`, new Uint8Array(readFileSync(f))])), { level: 1 });

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const TAG = 'LIVE2D';
const NAME = 'STGAL立绘测试L2D';
const FLOORS = [{ mes: `[igs-char:${NAME}|开心|你好，我是 Live2D。]` }];

const sleep = (ms) => page.waitForTimeout(ms);
const click = (sel) => page.evaluate((s) => document.querySelector(s)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), sel);
const status = () => page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-live2d-status]')?.textContent ?? '');
const setBox = (key, on) => page.evaluate(([k, v]) => {
    const box = document.querySelector(`#stgal-settings-panel [data-stgal="${k}"]`);
    if (box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, [key, on]);
const upload = (name, buffer) => page.setInputFiles('#stgal-settings [data-stgal-live2d="file"]', { name, mimeType: 'application/zip', buffer: Buffer.from(buffer) });
const openReader = async () => {
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => document.querySelector('[data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(800);
};
const closeReader = async () => {
    await click('#stgal-root [data-act="close"]');
    await sleep(600);
};
const frameState = () => page.evaluate((n) => {
    const seat = document.querySelector(`#stgal-root [data-stgal-actor="${n}"]`);
    const frame = seat?.querySelector('[data-stgal-live2d]');
    return { seat: Boolean(seat), frame: Boolean(frame), ready: frame?.getAttribute('data-stgal-live2d-ready') === '1', sandbox: frame?.getAttribute('sandbox') ?? '' };
}, NAME);

let original = null;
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
    opened = true;
    check('模块默认关闭', original.modules?.live2d !== true, JSON.stringify(original.modules ?? {}));
    // 总开关关着时先打开（收尾用开关关回去）
    if (original.enabled === false) {
        await setBox('enabled', true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    // 注入测试楼会重载聊天：等 ST-GaL 处理完聊天切换再开模块
    await sleep(1500);

    await setBox('mod-live2d', true);
    await openSettings(page, 'modules');
    await page.waitForSelector('#stgal-settings [data-stgal-live2d="file"]', { state: 'attached', timeout: 10000 });
    check('开启后出现导入面板', true);

    await upload('bad.zip', zipSync({ 'readme.txt': new TextEncoder().encode('no model') }));
    await page.waitForFunction(() => /导入失败/.test(document.querySelector('#stgal-settings [data-stgal-live2d-status]')?.textContent ?? ''), null, { timeout: 15000 }).catch(() => {});
    check('坏 zip 给出中文错误', (await status()).includes('没有 model3.json'), await status());

    await upload('test-model.zip', zipBytes);
    await page.waitForFunction(() => /已导入|导入失败/.test(document.querySelector('#stgal-settings [data-stgal-live2d-status]')?.textContent ?? '') && !/正在/.test(document.querySelector('#stgal-settings [data-stgal-live2d-status]')?.textContent ?? ''), null, { timeout: 60000 }).catch(() => {});
    const models = await page.evaluate(() => document.querySelectorAll('#stgal-settings tr[data-stgal-live2d-model]').length);
    check(`导入本机模型 zip（${(zipBytes.length / 1024 / 1024).toFixed(1)}MB）`, (await status()).includes('已导入') && models === 1, `${await status()} 模型数=${models}`);

    await page.evaluate((n) => {
        const set = (k, v) => { document.querySelector(`#stgal-settings [data-stgal-live2d-form="${k}"]`).value = v; };
        set('name', n);
        set('moods', '默认=motion:Idle:0');
        document.querySelector('#stgal-settings [data-stgal-live2d="bind"]').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }, NAME);
    await sleep(500);
    check('绑定写进设置', await page.evaluate((n) => Boolean(globalThis.SillyTavern.getContext().extensionSettings.stgal.live2d.bindings[n]?.modelId), NAME));

    await openReader();
    // 跳到最后一步（测试楼层）
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-reader="end"], #stgal-root .stgal-stage-end')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    for (let i = 0; i < 60 && !(await frameState()).seat; i++) {
        await page.evaluate(() => document.querySelector('#stgal-root .stgal-adv')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
        await sleep(100);
    }
    const first = await frameState();
    check('说话的角色换成沙箱 iframe', first.frame && first.sandbox === 'allow-scripts', JSON.stringify(first));
    await page.waitForFunction((n) => document.querySelector(`#stgal-root [data-stgal-actor="${n}"] [data-stgal-live2d-ready="1"]`), NAME, { timeout: 50000 }).catch(() => {});
    const loaded = await frameState();
    check('Live2D 模型加载完成（运行库来自 CDN）', loaded.ready, JSON.stringify(loaded));
    if (loaded.ready) {
        const shot = await page.locator('#stgal-root .stgal-adv').screenshot({ path: `scripts/.out/live2d-${isTT ? 'tt' : 'st'}.png` }).catch(() => null);
        if (shot) console.log(`截图：scripts/.out/live2d-${isTT ? 'tt' : 'st'}.png`);
    }
    await closeReader();
    await openSettings(page, 'modules');

    // 运行库不可用 → 退回静态立绘
    await page.evaluate(() => {
        const input = document.querySelector('#stgal-settings [data-stgal-live2d-runtime="core"]');
        input.value = 'https://stgal-unreachable.invalid/core.js';
        input.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await openReader();
    for (let i = 0; i < 60 && !(await frameState()).seat; i++) {
        await page.evaluate(() => document.querySelector('#stgal-root .stgal-adv')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
        await sleep(100);
    }
    await page.waitForFunction((n) => {
        const seat = document.querySelector(`#stgal-root [data-stgal-actor="${n}"]`);
        return seat && !seat.querySelector('[data-stgal-live2d]');
    }, NAME, { timeout: 20000 }).catch(() => {});
    const fallback = await frameState();
    check('运行库加载失败时退回静态立绘', fallback.seat && !fallback.frame, JSON.stringify(fallback));
    await closeReader();
    await openSettings(page, 'modules');
    check('面板标出上次加载失败', await page.evaluate(() => /上次加载失败/.test(document.querySelector('#stgal-settings [data-stgal="live2d-panel"]')?.textContent ?? '')));

    await click('#stgal-settings [data-stgal-live2d-delete]');
    await sleep(1000);
    const left = await page.evaluate((n) => ({
        rows: document.querySelectorAll('#stgal-settings tr[data-stgal-live2d-model]').length,
        bound: Boolean(globalThis.SillyTavern.getContext().extensionSettings.stgal.live2d.bindings[n]),
    }), NAME);
    check('删除模型同时解除绑定', left.rows === 0 && !left.bound, JSON.stringify(left));

    await setBox('mod-live2d', false);
    await sleep(800);
    check('关闭模块后面板收起', await page.evaluate(() => !document.querySelector('#stgal-settings [data-stgal="live2d-panel"]')?.innerHTML.trim()));

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (opened) {
        await page.evaluate(async (orig) => {
            const ctx = globalThis.SillyTavern.getContext();
            // 清掉本次导入的模型
            await new Promise((resolve) => {
                const req = indexedDB.open('stgal-assets');
                req.onsuccess = () => {
                    const db = req.result;
                    if (!db.objectStoreNames.contains('live2d')) { db.close(); return resolve(); }
                    const tx = db.transaction('live2d', 'readwrite');
                    const store = tx.objectStore('live2d');
                    const keep = new Set(Object.values(orig?.live2d?.bindings ?? {}).map((b) => b.modelId));
                    store.getAllKeys().onsuccess = (e) => { for (const k of e.target.result) if (!keep.has(k)) store.delete(k); };
                    tx.oncomplete = () => { db.close(); resolve(); };
                    tx.onerror = () => { db.close(); resolve(); };
                };
                req.onerror = () => resolve();
            });
            if (orig) {
                ctx.extensionSettings.stgal = orig;
                ctx.saveSettingsDebounced();
            }
        }, original).catch((e) => console.log('清理失败', e));
        if (original?.enabled === false) await setBox('enabled', false).catch(() => {});
        if (floorsReady) {
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里（1 楼），已恢复设置、删掉导入的模型', kept.ok, JSON.stringify(kept));
        }
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== Live2D ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
