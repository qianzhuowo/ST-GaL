// M5 真实运行验证：
//   ST：通道状态展示；auto→小白X 真实出图（经设置面板「测试出图」）；出图记录写入 IndexedDB generated；
//       强制 NAI 直连通道 → 明确的 CORS 提示（端点不开放跨域）。
//   tt：小白X 不存在时状态说明；NAI 直连同样给出 CORS 提示，而不是静默失败。
// 用法：$env:STGAL_NAI_KEY='...'; node scripts/verify-m5.mjs [--tt]
import { openSession, createChecker, isTT } from './lib/session.mjs';
import { local } from './lib/local-config.mjs';

const KEY = process.env.STGAL_NAI_KEY ?? '';
const ENDPOINT = local.naiEndpoint;
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const original = await page.evaluate(() => JSON.parse(JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal)));

const setField = (selector, value, eventName = 'change') => page.evaluate(([sel, val, ev]) => {
    const el = document.querySelector(sel);
    el.value = val;
    el.dispatchEvent(new Event(ev, { bubbles: true }));
}, [selector, value, eventName]);
const click = (selector) => page.evaluate((sel) => document.querySelector(sel)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), selector);
const statusText = () => page.waitForFunction(() => document.querySelector('[data-stgal-draw-status]')?.textContent || false, null, { timeout: 8000 })
    .then((h) => h.jsonValue()).catch(() => '');
const waitResult = (timeout) => page.waitForFunction(() => {
    const el = document.querySelector('[data-stgal-draw-state]');
    const s = el?.getAttribute('data-stgal-draw-state');
    return s && s !== 'running' ? { state: s, text: el.textContent } : false;
}, null, { timeout }).then((h) => h.jsonValue()).catch(() => ({ state: 'timeout', text: '' }));

try {
    // 配置 NAI 端点（密钥来自环境变量，不落盘到仓库）
    await setField('[data-stgal-draw="nai.endpoint"]', ENDPOINT);
    await setField('[data-stgal-draw="nai.key"]', KEY);
    const status = await statusText();
    check('通道状态展示', /小白X：/.test(status) && /NovelAI 兼容端点：可用/.test(status), status);

    if (!isTT) {
        check('ST 上小白X 可用', /小白X：可用/.test(status));
        await setField('[data-stgal-draw="channel"]', 'auto');
        await click('[data-stgal-draw="test"]');
        const result = await waitResult(180000);
        check('auto→小白X 真实出图', result.state === 'done' && /xiaobaix/.test(result.text), result.text);
        const stored = await page.evaluate(async () => {
            const img = document.querySelector('.stgal-draw-preview');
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
    await setField('[data-stgal-draw="channel"]', 'nai');
    await click('[data-stgal-draw="test"]');
    const nai = await waitResult(60000);
    check('NAI 直连被 CORS 拦截时给出明确提示', nai.state === 'error' && /CORS/.test(nai.text), nai.text);

    const saved = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.draw);
    check('出图设置写入 extension_settings', saved.channel === 'nai' && saved.nai.endpoint === ENDPOINT);

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    // 恢复原设置（不留下测试密钥）
    await page.evaluate((orig) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.extensionSettings.stgal = orig;
        ctx.saveSettingsDebounced();
    }, original).catch(() => {});
    await page.waitForTimeout(1500);
    await session.close();
}

console.log(checker.ok ? `\n=== M5 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
