// M8 真实运行验证（ST，需已安装 stgal-server 并重启）：
//   探测到插件 → 端点不在白名单时 NAI 通道不可用并给出原因 → 面板一键加入白名单
//   → 强制 NAI 通道测试出图走转发成功（不再 CORS 失败）。
// 结束时恢复原 ST-GaL 设置（不留测试密钥）；白名单保留该端点（这是用户自己的端点）。
// 用法：$env:STGAL_NAI_KEY='...'; node scripts/verify-m8.mjs
import { openSession, createChecker } from './lib/session.mjs';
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

const setField = (selector, value) => page.evaluate(([sel, val]) => {
    const el = document.querySelector(sel);
    el.value = val;
    el.dispatchEvent(new Event('change', { bubbles: true }));
}, [selector, value]);
const forwardState = (want) => page.waitForFunction((w) => {
    const el = document.querySelector('[data-stgal-draw-forward]');
    const s = el?.getAttribute('data-stgal-draw-forward');
    return s && (!w || s === w) ? { state: s, text: el.parentElement.textContent } : false;
}, want, { timeout: 15000 }).then((h) => h.jsonValue()).catch(() => ({ state: 'timeout', text: '' }));

try {
    const host = new URL(ENDPOINT).host;
    const plugin = await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        const r = await fetch('/api/plugins/stgal/status', { headers: ctx.getRequestHeaders() });
        return r.ok ? r.json() : { status: r.status };
    });
    check('插件已被 ST 加载', plugin?.ok === true, JSON.stringify(plugin));
    // 先移出白名单，保证从「未加入」开始测
    await page.evaluate(async (h) => {
        const ctx = globalThis.SillyTavern.getContext();
        const s = await (await fetch('/api/plugins/stgal/status', { headers: ctx.getRequestHeaders() })).json();
        await fetch('/api/plugins/stgal/sites', { method: 'PUT', headers: { ...ctx.getRequestHeaders(), 'Content-Type': 'application/json' },
            body: JSON.stringify({ sites: s.sites.filter((x) => x.host !== h) }) });
    }, host);

    await setField('[data-stgal-draw="channel"]', 'nai');
    await setField('[data-stgal-draw="nai.endpoint"]', ENDPOINT);
    await setField('[data-stgal-draw="nai.key"]', KEY);
    const blocked = await forwardState('blocked');
    check('探测到插件，端点未加入白名单', blocked.state === 'blocked' && blocked.text.includes('stgal-server v0.1.0'), blocked.text);
    check('NAI 通道显示未加入白名单原因', blocked.text.includes(`${host} 未加入 stgal-server 转发白名单`));

    await page.evaluate(() => document.querySelector('[data-stgal-draw="allow"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const ready = await forwardState('ready');
    check('一键加入白名单后转发就绪', ready.state === 'ready' && ready.text.includes(host) && /NovelAI 兼容端点：可用/.test(ready.text), ready.text);

    await page.evaluate(() => document.querySelector('[data-stgal-draw="test"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const result = await page.waitForFunction(() => {
        const el = document.querySelector('[data-stgal-draw-state]');
        const s = el?.getAttribute('data-stgal-draw-state');
        return s && s !== 'running' ? { state: s, text: el.textContent } : false;
    }, null, { timeout: 180000 }).then((h) => h.jsonValue()).catch(() => ({ state: 'timeout', text: '' }));
    check('NAI 通道经 stgal-server 转发真实出图', result.state === 'done' && /完成：nai/.test(result.text), result.text);
    const width = await page.evaluate(async () => {
        const img = document.querySelector('.stgal-draw-preview');
        if (!img) return 0;
        await img.decode().catch(() => {});
        return img.naturalWidth;
    });
    check('预览图可显示', width > 0, `宽 ${width}`);
    await page.screenshot({ path: 'scripts/.verify-m8.png' });

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    await page.evaluate((orig) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.extensionSettings.stgal = orig;
        ctx.saveSettingsDebounced();
    }, original).catch(() => {});
    await page.waitForTimeout(1500);
    await session.close();
}

console.log(checker.ok ? '\n=== M8 ST 验证全部通过 ===' : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
