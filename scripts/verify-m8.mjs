// M8 真实运行验证（ST，需已安装 stgal-server 并重启）：node scripts/verify-m8.mjs
//   探测到插件 → 端点不在白名单时 NAI 通道不可用并给出原因 → 设置浮层一键加入白名单
//   → 强制 NAI 通道测试出图走转发成功（不再 CORS 失败）。
// 出图设置在演出内的设置浮层（L6，「出图」分区，见 docs/演出-设置.md），经扩展面板「打开设置」打开（演出没开时先开演出）。
// 测试楼（extra.stgalTest = 'm8'，一楼）留在聊天里下次复用（lib/test-floors）；打开设置会开演出，收尾恢复阅读进度。
// 收尾恢复：出图设置（不留测试密钥）、总开关、窗口种类、阅读进度；删掉测试出的图。白名单保留该端点（这是用户自己的端点；
// 开头它本来就在白名单里也照样先移出再加回）。
// 密钥只读环境变量 STGAL_NAI_KEY 或 scripts/local.config.json 的 naiKey，不打印。
// 只在 ST 上跑（tt 没有服务端插件）。
import { openSession, createChecker, isTT, openSettings, closeSettings, useWindowMode } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';
import { local } from './lib/local-config.mjs';

if (isTT) {
    console.log('verify-m8 只测 ST 的 stgal-server 转发；tt 没有服务端插件。');
    process.exit(2);
}
const KEY = local.naiKey;
const ENDPOINT = local.naiEndpoint;
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

const TAG = 'm8';
const FLOORS = [{ mes: '[igs-scene:放学后的教室|黄昏|晴]\n出图转发测试楼：打开设置浮层时演出停在这一楼。' }];

const setField = (key, value) => page.evaluate(([k, v]) => {
    const el = document.querySelector(`#stgal-settings [data-stgal-draw="${k}"]`);
    if (!el) throw new Error(`设置浮层里没有出图控件 ${k}`);
    el.value = v;
    el.dispatchEvent(new Event('change', { bubbles: true }));
}, [key, value]);
/** 等转发状态到 want（状态改完设置后异步重画）；文字取整行（含通道状态） */
const forwardState = (want) => page.waitForFunction((w) => {
    const el = document.querySelector('#stgal-settings [data-stgal-draw-forward]');
    const s = el?.getAttribute('data-stgal-draw-forward');
    return s && (!w || s === w) ? { state: s, text: el.parentElement.textContent } : false;
}, want, { timeout: 15000 }).then((h) => h.jsonValue()).catch(() => page.evaluate(() => {
    const el = document.querySelector('#stgal-settings [data-stgal-draw-forward]');
    return { state: `timeout（当前 ${el?.getAttribute('data-stgal-draw-forward') ?? '无'}）`, text: el?.parentElement.textContent ?? '' };
}));
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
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

let original = null;
let floorsReady = false;
const drawn = [];
try {
    if (!KEY) throw new Error('缺少 NAI 密钥：设置环境变量 STGAL_NAI_KEY 或 scripts/local.config.json 的 naiKey');
    const host = new URL(ENDPOINT).host;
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

    const plugin = await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        const r = await fetch('/api/plugins/stgal/status', { headers: ctx.getRequestHeaders() });
        return r.ok ? r.json() : { status: r.status };
    });
    check('插件已被 ST 加载', plugin?.ok === true, JSON.stringify(plugin));
    // 先移出白名单，保证从「未加入」开始测（打开出图分区前做：分区打开时会重新探测）
    await page.evaluate(async (h) => {
        const ctx = globalThis.SillyTavern.getContext();
        const s = await (await fetch('/api/plugins/stgal/status', { headers: ctx.getRequestHeaders() })).json();
        await fetch('/api/plugins/stgal/sites', { method: 'PUT', headers: { ...ctx.getRequestHeaders(), 'Content-Type': 'application/json' },
            body: JSON.stringify({ sites: s.sites.filter((x) => x.host !== h) }) });
    }, host);

    await openSettings(page, 'draw');
    await setField('channel', 'nai');
    await setField('nai.endpoint', ENDPOINT);
    await setField('nai.key', KEY);
    const blocked = await forwardState('blocked');
    check('探测到插件，端点未加入白名单', blocked.state === 'blocked' && blocked.text.includes('stgal-server v0.1.0'), blocked.text);
    check('NAI 通道显示未加入白名单原因', blocked.text.includes(`${host} 未加入 stgal-server 转发白名单`));

    await page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-draw="allow"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const ready = await forwardState('ready');
    check('一键加入白名单后转发就绪', ready.state === 'ready' && ready.text.includes(host) && /NovelAI 兼容端点：可用/.test(ready.text), ready.text);

    await page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-draw="test"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const result = await page.waitForFunction(() => {
        const el = document.querySelector('#stgal-settings [data-stgal-draw-state]');
        const s = el?.getAttribute('data-stgal-draw-state');
        return s && s !== 'running' ? { state: s, text: el.textContent } : false;
    }, null, { timeout: 180000 }).then((h) => h.jsonValue()).catch(() => ({ state: 'timeout', text: '' }));
    const id = await page.evaluate(() => document.querySelector('#stgal-settings .stgal-draw-preview')?.getAttribute('data-stgal-draw-id') ?? '');
    if (id) drawn.push(id);
    check('NAI 通道经 stgal-server 转发真实出图', result.state === 'done' && /完成：nai/.test(result.text), result.text);
    const width = await page.evaluate(async () => {
        const img = document.querySelector('#stgal-settings .stgal-draw-preview');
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
    try {
        await closeSettings(page);
        await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
        await deleteGenerated(drawn).catch(() => {});
        if (original) {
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

console.log(checker.ok ? '\n=== M8 ST 验证全部通过 ===' : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
