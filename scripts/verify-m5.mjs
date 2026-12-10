// M5 真实运行验证（出图基础设施）：node scripts/verify-m5.mjs [--tt]
//   ST：通道状态展示；auto→小白X 真实出图（经设置浮层「出图」分区的「测试出图」）；出图记录写入 IndexedDB generated；
//       强制 NAI 直连通道 → 明确的 CORS 提示（端点不开放跨域）。
//   tt：小白X 不存在时状态说明；NAI 直连同样给出 CORS 提示，而不是静默失败。
// 出图设置在演出内的设置浮层（L6，「出图」分区，见 docs/演出-设置.md），经扩展面板「打开设置」打开（演出没开时先开演出）。
// 本脚本测的是「直连」：ST 装了 stgal-server（M8）时 NAI 通道会改走转发、不再直连。测试期间把本页对
// /api/plugins/stgal/status 的探测拦成 404（只影响这个页面，不动插件与白名单），扩展就按「未安装转发」直连；转发由 verify-m8 测。
// 测试楼（extra.stgalTest = 'm5'，一楼）留在聊天里下次复用（lib/test-floors）；打开设置会开演出，收尾恢复阅读进度。
// 收尾恢复：出图设置（不留测试密钥）、总开关、窗口种类、阅读进度；删掉测试出的图。
// 密钥只读环境变量 STGAL_NAI_KEY 或 scripts/local.config.json 的 naiKey，不打印。
import { openSession, createChecker, isTT, openSettings, closeSettings, useWindowMode } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';
import { local } from './lib/local-config.mjs';

const KEY = local.naiKey;
const ENDPOINT = local.naiEndpoint;
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

const TAG = 'm5';
const FLOORS = [{ mes: '[igs-scene:放学后的教室|黄昏|晴]\n出图设置测试楼：打开设置浮层时演出停在这一楼。' }];

const setField = (key, value) => page.evaluate(([k, v]) => {
    const el = document.querySelector(`#stgal-settings [data-stgal-draw="${k}"]`);
    if (!el) throw new Error(`设置浮层里没有出图控件 ${k}`);
    el.value = v;
    el.dispatchEvent(new Event('change', { bubbles: true }));
}, [key, value]);
const click = (key) => page.evaluate((k) => document.querySelector(`#stgal-settings [data-stgal-draw="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), key);
/** 等通道状态满足 want（改设置后状态是异步重画的）；超时返回最后一次的文字 */
const statusWhen = (want) => page.waitForFunction((src) => {
    const text = document.querySelector('#stgal-settings [data-stgal-draw-status]')?.textContent ?? '';
    return new RegExp(src).test(text) ? text : false;
}, want.source, { timeout: 8000 }).then((h) => h.jsonValue())
    .catch(() => page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-draw-status]')?.textContent ?? ''));
const waitResult = (timeout) => page.waitForFunction(() => {
    const el = document.querySelector('#stgal-settings [data-stgal-draw-state]');
    const s = el?.getAttribute('data-stgal-draw-state');
    return s && s !== 'running' ? { state: s, text: el.textContent } : false;
}, null, { timeout }).then((h) => h.jsonValue()).catch(() => ({ state: 'timeout', text: '' }));
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
/** 删掉测试出图入库的图（测试图不属于任何聊天） */
const deleteGenerated = (ids) => page.evaluate((list) => new Promise((resolve) => {
    if (!list.length) return resolve();
    const req = indexedDB.open('stgal-assets');
    req.onsuccess = () => {
        const tx = req.result.transaction('generated', 'readwrite');
        for (const id of list) tx.objectStore('generated').delete(id);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
    };
    req.onerror = resolve;
}), ids);
const previewId = () => page.evaluate(() => document.querySelector('#stgal-settings .stgal-draw-preview')?.getAttribute('data-stgal-draw-id') ?? '');

let original = null;
let floorsReady = false;
const drawn = [];
try {
    if (!KEY) throw new Error('缺少 NAI 密钥：设置环境变量 STGAL_NAI_KEY 或 scripts/local.config.json 的 naiKey');
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    original = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        const chatId = String(ctx.getCurrentChatId?.() ?? '');
        const s = ctx.extensionSettings.stgal;
        return {
            chatId,
            draw: JSON.stringify(s.draw),
            enabled: s.enabled !== false,
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
        };
    });
    check('已打开聊天', Boolean(original.chatId), original.chatId);
    if (!original.chatId) throw new Error('没有可用的聊天（先在酒馆里创建一个角色）');
    if (!original.enabled) {
        await setEnabled(true);
        await page.waitForFunction(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.enabled === true, null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);

    // 测直连：本页看不到 stgal-server（见文件头）
    if (!isTT) await page.route('**/api/plugins/stgal/status', (route) => route.fulfill({ status: 404, body: '' }));
    await openSettings(page, 'draw');
    if (!isTT) {
        // 打开分区时重新探测转发；等它画出「未安装」再改设置（之后的状态重画都按直连）
        const forward = await page.waitForSelector('#stgal-settings [data-stgal-draw-forward="absent"]', { timeout: 8000 }).then(() => 'absent')
            .catch(() => page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-draw-forward]')?.getAttribute('data-stgal-draw-forward') ?? '无'));
        check('（前提）本页按未安装 stgal-server 直连', forward === 'absent', forward);
    }

    // 配置 NAI 端点（密钥来自环境变量 / 本机配置，不落盘到仓库）
    await setField('nai.endpoint', ENDPOINT);
    await setField('nai.key', KEY);
    const status = await statusWhen(/小白X：.*NovelAI 兼容端点：可用/);
    check('通道状态展示', /小白X：/.test(status) && /NovelAI 兼容端点：可用/.test(status), status);

    if (!isTT) {
        check('ST 上小白X 可用', /小白X：可用/.test(status));
        await setField('channel', 'auto');
        await click('test');
        const result = await waitResult(180000);
        const id = await previewId();
        if (id) drawn.push(id);
        check('auto→小白X 真实出图', result.state === 'done' && /xiaobaix/.test(result.text), result.text);
        const stored = await page.evaluate(async () => {
            const img = document.querySelector('#stgal-settings .stgal-draw-preview');
            const id = img?.getAttribute('data-stgal-draw-id');
            if (!id) return null;
            const loaded = await new Promise((r) => (img.complete ? r(img.naturalWidth) : img.addEventListener('load', () => r(img.naturalWidth), { once: true })));
            const record = await new Promise((resolve) => {
                const req = indexedDB.open('stgal-assets');
                req.onsuccess = () => {
                    const get = req.result.transaction('generated', 'readonly').objectStore('generated').get(id);
                    get.onsuccess = () => resolve(get.result ? { seed: get.result.seed, size: get.result.blob.size, channel: get.result.channel } : null);
                };
            });
            return { loaded, record };
        });
        check('预览图可显示', (stored?.loaded ?? 0) > 0, `宽 ${stored?.loaded}`);
        check('出图记录入库（含种子）', Number.isInteger(stored?.record?.seed) && stored.record.size > 1000, JSON.stringify(stored?.record));
        await page.screenshot({ path: 'scripts/.verify-m5.png' });
    } else {
        check('tt 上小白X 不可用并说明原因', /小白X：未安装或未启用小白X/.test(status), status);
    }

    // 强制 NAI 直连：端点不开放 CORS → 明确提示
    await setField('channel', 'nai');
    await click('test');
    const nai = await waitResult(60000);
    check('NAI 直连被 CORS 拦截时给出明确提示', nai.state === 'error' && /CORS/.test(nai.text), nai.text);

    const saved = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.draw);
    check('出图设置写入 extension_settings', saved.channel === 'nai' && saved.nai.endpoint === ENDPOINT);

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    try {
        await closeSettings(page);
        await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
        if (!isTT) await page.unroute('**/api/plugins/stgal/status').catch(() => {});
        await deleteGenerated(drawn).catch(() => {});
        if (original) {
            // 恢复出图设置（不留下测试密钥）与阅读进度（打开设置会开演出）
            await page.evaluate(async (o) => {
                const ctx = globalThis.SillyTavern.getContext();
                ctx.extensionSettings.stgal.draw = JSON.parse(o.draw);
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
            }, original);
            if (!original.enabled) await setEnabled(false).catch(() => {});
            const restored = await page.evaluate((d) => JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal.draw) === d, original.draw);
            check('收尾：出图设置已恢复原样（不留测试密钥）', restored);
        }
        if (floorsReady) {
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里（1 楼），已恢复阅读进度、总开关，删掉测试图', kept.ok, JSON.stringify(kept));
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    await restoreWindow();
    await session.close();
}

console.log(checker.ok ? `\n=== M5 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
