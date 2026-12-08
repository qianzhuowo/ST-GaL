// 可选模块「CG 图库」真实运行验证（ST / tt）。不出图：用合成 PNG 直接写进 IndexedDB 生成图库，
// 再写入测试用的 CG 记录（当前楼层一个插图位带 2 个历史版本 + 已删楼层上的过期 CG + 无人引用的过期图）。
//   开启模块出现按钮 → 打开图库时自动清理过期图 → 详情看历史版本并「使用此图」
//   → 导出所选 ZIP（拦截下载检查内容）→ 删除所选 → 清空全部 → 关闭模块后按钮消失。
// 结束时删除测试图片、恢复原聊天状态与原设置并保存。
// 用法：node scripts/verify-gallery.mjs [--tt]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const IDS = ['stgaltest-a', 'stgaltest-b', 'stgaltest-c', 'stgaltest-stale', 'stgaltest-orphan', 'stgaltest-d'];

const sleep = (ms) => page.waitForTimeout(ms);
const click = (sel) => page.evaluate((s) => {
    const el = document.querySelector(s);
    el?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    return Boolean(el);
}, sel);
const toggle = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="mod-gallery"]');
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
const cgState = () => page.evaluate(() => JSON.parse(JSON.stringify(globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal?.cg ?? {})));
/** 页面内直接读写 IndexedDB 生成图库 */
const idb = (op, payload) => page.evaluate(async ([o, p]) => {
    // 先生成像素再开事务：IndexedDB 事务遇到 await 非 IDB 操作会自动提交
    const blobs = {};
    if (o === 'put') {
        for (const rec of p) {
            const c = document.createElement('canvas');
            c.width = 64; c.height = 96;
            const g = c.getContext('2d');
            g.fillStyle = rec.color; g.fillRect(0, 0, 64, 96);
            blobs[rec.id] = await new Promise((res) => c.toBlob(res, 'image/png'));
        }
    }
    const db = await new Promise((res, rej) => {
        const r = indexedDB.open('stgal-assets');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
    });
    const tx = db.transaction('generated', o === 'has' ? 'readonly' : 'readwrite');
    const store = tx.objectStore('generated');
    const req = (q) => new Promise((res, rej) => { q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
    let out = null;
    if (o === 'put') {
        for (const rec of p) {
            store.put({ id: rec.id, blob: blobs[rec.id], prompt: rec.id, negativePrompt: '', width: 64, height: 96, seed: 1, channel: 'test', chatId: rec.chatId, createdAt: rec.createdAt });
        }
    } else if (o === 'has') {
        out = {};
        for (const id of p) out[id] = Boolean(await req(store.get(id)));
    } else if (o === 'del') {
        for (const id of p) store.delete(id);
    }
    await new Promise((res) => { tx.oncomplete = res; tx.onerror = res; });
    db.close();
    return out;
}, [op, payload]);
const v = (id, at) => ({ imageId: id, prompt: id, seed: 1, width: 64, height: 96, createdAt: at });

let original = null;
let originalStgal;
let opened = false;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
    original = await page.evaluate(() => JSON.parse(JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal)));
    originalStgal = await page.evaluate(() => {
        const s = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal;
        return s === undefined ? null : JSON.parse(JSON.stringify(s));
    });
    opened = true;
    const { chatId, floor } = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        return { chatId: String(ctx.getCurrentChatId()), floor: Math.max(0, ctx.chat.length - 1) };
    });
    check('已打开聊天', Boolean(chatId) && floor >= 0, `楼层 ${floor}`);
    check('图库默认关闭', original.modules?.gallery !== true, JSON.stringify(original.modules ?? {}));

    await toggle(true);
    await openSettings(page, 'modules');
    await page.waitForSelector('#stgal-settings [data-stgal-gallery-open]', { timeout: 10000 }).catch(() => {});
    check('开启后出现「打开 CG 图库」', await page.evaluate(() => Boolean(document.querySelector('#stgal-settings [data-stgal-gallery-open]'))));

    // 测试数据：当前楼层插图位 1 = c（历史 b、a）；已删楼层 9999 上的过期 CG；无人引用的过期图
    const now = Date.now();
    await idb('put', [
        { id: 'stgaltest-a', color: '#f00', chatId, createdAt: now - 3000 },
        { id: 'stgaltest-b', color: '#0f0', chatId, createdAt: now - 2000 },
        { id: 'stgaltest-c', color: '#00f', chatId, createdAt: now - 1000 },
        { id: 'stgaltest-stale', color: '#ff0', chatId, createdAt: 0 },
        { id: 'stgaltest-orphan', color: '#0ff', chatId, createdAt: 0 },
    ]);
    await page.evaluate(async ([f, entry, stale]) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chatMetadata.extensions ??= {};
        const s = ctx.chatMetadata.extensions.stgal ??= { version: 1, cg: {}, modules: {} };
        s.cg ??= {};
        s.cg[`${f}:0`] = { ...(s.cg[`${f}:0`] ?? {}), stgaltest: entry };
        s.cg['9999:0'] = { stgaltest: stale };
        await ctx.saveMetadata();
    }, [floor, { ...v('stgaltest-c', now - 1000), history: [v('stgaltest-b', now - 2000), v('stgaltest-a', now - 3000)] }, { ...v('stgaltest-stale', 0), history: [] }]);

    await click('#stgal-settings [data-stgal-gallery-open]');
    await page.waitForSelector('#stgal-gallery-root [data-stgal-gallery]', { timeout: 8000 }).catch(() => {});
    await sleep(1500);
    const item = `${floor}:0#stgaltest`;
    const afterOpen = await page.evaluate((id) => ({
        msg: document.querySelector('#stgal-gallery-root [data-stgal-gallery-msg]')?.textContent ?? '',
        hasItem: Boolean(document.querySelector(`#stgal-gallery-root [data-stgal-gallery-item="${id}"]`)),
        hasStale: Boolean(document.querySelector('#stgal-gallery-root [data-stgal-gallery-item="9999:0#stgaltest"]')),
        img: Boolean(document.querySelector(`#stgal-gallery-root [data-stgal-gallery-item="${id}"] img`)?.src),
    }), item);
    check('打开时自动清理过期图（已删楼层 + 无人引用）', /已自动清理 2 张/.test(afterOpen.msg) && !afterOpen.hasStale, JSON.stringify(afterOpen));
    const has1 = await idb('has', ['stgaltest-stale', 'stgaltest-orphan', 'stgaltest-a']);
    check('过期图已从本地图库删除，历史版本保留', !has1['stgaltest-stale'] && !has1['stgaltest-orphan'] && has1['stgaltest-a'], JSON.stringify(has1));
    check('按楼层列出 CG 并显示缩略图', afterOpen.hasItem && afterOpen.img, JSON.stringify(afterOpen));

    // 详情 + 使用历史版本
    await click(`#stgal-gallery-root [data-stgal-gallery-item="${item}"] img`);
    await sleep(500);
    const versions = await page.evaluate(() => [...document.querySelectorAll('#stgal-gallery-root [data-stgal-gallery-version]')].map((e) => e.getAttribute('data-stgal-gallery-version')));
    check('详情显示 2 个历史版本', JSON.stringify(versions) === JSON.stringify(['stgaltest-b', 'stgaltest-a']), JSON.stringify(versions));
    await click('#stgal-gallery-root [data-stgal-gallery-version="stgaltest-a"] [data-stgal-gallery-act="use"]');
    await sleep(1000);
    const used = (await cgState())[`${floor}:0`]?.stgaltest;
    check('「使用此图」写入聊天元数据', used?.imageId === 'stgaltest-a' && used.history.map((x) => x.imageId).join() === 'stgaltest-c,stgaltest-b', JSON.stringify(used));
    await click('#stgal-gallery-root .stgal-gallery-detail-head .menu_button'); // 返回
    await sleep(300);

    // 导出：拦截下载，检查 ZIP
    await page.evaluate(() => {
        globalThis.__stgalDownload = null;
        HTMLAnchorElement.prototype.__origClick ??= HTMLAnchorElement.prototype.click;
        HTMLAnchorElement.prototype.click = function () {
            if (this.download) globalThis.__stgalDownload = { href: this.href, name: this.download };
            else this.__origClick();
        };
        globalThis.confirm = () => true;
    });
    await page.evaluate((id) => {
        const box = document.querySelector(`#stgal-gallery-root [data-stgal-gallery-item="${id}"] input[type="checkbox"]`);
        box.checked = true;
        box.dispatchEvent(new Event('change', { bubbles: true }));
    }, item);
    await sleep(200);
    await click('#stgal-gallery-root [data-stgal-gallery-act="export"]');
    await sleep(1500);
    const zip = await page.evaluate(async () => {
        const d = globalThis.__stgalDownload;
        if (!d) return null;
        const bytes = new Uint8Array(await (await fetch(d.href)).arrayBuffer());
        const text = new TextDecoder('latin1').decode(bytes);
        return { name: d.name, pk: bytes[0] === 0x50 && bytes[1] === 0x4b, size: bytes.length, pngs: (text.match(/\.png/g) ?? []).length, index: text.includes('index.json') };
    });
    check('导出所选 ZIP（3 张 + index.json）', Boolean(zip?.pk && zip.index && zip.pngs >= 6 && /\.zip$/.test(zip.name)), JSON.stringify(zip));

    // 删除所选
    await click('#stgal-gallery-root [data-stgal-gallery-act="remove"]');
    await sleep(1500);
    const has2 = await idb('has', ['stgaltest-a', 'stgaltest-b', 'stgaltest-c']);
    check('删除所选：元数据与本地图片都删掉', !(await cgState())[`${floor}:0`]?.stgaltest && !Object.values(has2).some(Boolean), JSON.stringify(has2));

    // 清空全部：再放一张
    await idb('put', [{ id: 'stgaltest-d', color: '#f0f', chatId, createdAt: now }]);
    await page.evaluate(async ([f, entry]) => {
        const ctx = globalThis.SillyTavern.getContext();
        const s = ctx.chatMetadata.extensions.stgal;
        s.cg[`${f}:0`] = { ...(s.cg[`${f}:0`] ?? {}), stgaltest: entry };
        await ctx.saveMetadata();
    }, [floor, { ...v('stgaltest-d', now), history: [] }]);
    await click('#stgal-gallery-root .stgal-gallery-close');
    await sleep(300);
    // 清空会删掉本聊天所有 CG：先备份原有的真实 CG，验证后由 finally 恢复元数据（图片本身不删原有的）
    const realIds = await page.evaluate(() => {
        const cg = globalThis.SillyTavern.getContext().chatMetadata.extensions.stgal.cg;
        return Object.values(cg).flatMap((slots) => Object.values(slots).flatMap((e) => [e.imageId, ...(e.history ?? []).map((h) => h.imageId)])).filter((id) => !id.startsWith('stgaltest-'));
    });
    if (realIds.length) {
        check('清空全部（跳过：当前聊天有真实 CG，避免误删）', true, `${realIds.length} 张`);
    } else {
        await click('#stgal-settings [data-stgal-gallery-open]');
        await sleep(1200);
        await click('#stgal-gallery-root [data-stgal-gallery-act="clear"]');
        await sleep(1500);
        const has3 = await idb('has', ['stgaltest-d']);
        const count = await page.evaluate(() => document.querySelector('#stgal-gallery-root [data-stgal-gallery-count]')?.textContent ?? '');
        check('清空全部', !has3['stgaltest-d'] && Object.keys(await cgState()).length === 0 && count.startsWith('0'), `${JSON.stringify(has3)} ${count}`);
        await click('#stgal-gallery-root .stgal-gallery-close');
    }

    await toggle(false);
    await sleep(800);
    check('关闭模块后按钮消失', await page.evaluate(() => !document.querySelector('#stgal-settings [data-stgal-gallery-open]') && !document.getElementById('stgal-gallery-root')));

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (opened) {
        await idb('del', IDS).catch(() => {});
        await page.evaluate(async ([orig, origStgal]) => {
            const ctx = globalThis.SillyTavern.getContext();
            if (HTMLAnchorElement.prototype.__origClick) HTMLAnchorElement.prototype.click = HTMLAnchorElement.prototype.__origClick;
            ctx.chatMetadata.extensions ??= {};
            if (origStgal === null) delete ctx.chatMetadata.extensions.stgal;
            else ctx.chatMetadata.extensions.stgal = origStgal;
            if (orig) {
                ctx.extensionSettings.stgal = orig;
                ctx.saveSettingsDebounced();
            }
            await ctx.saveMetadata();
        }, [original, originalStgal]).catch((e) => console.log('清理失败', e));
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== CG 图库 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
