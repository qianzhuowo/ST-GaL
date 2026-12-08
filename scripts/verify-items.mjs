// 可选模块「物品」真实运行验证（ST / tt）。不出图：「画物品图」按钮只检查存在，不点击；
// 物品图缓存用合成 PNG 写进 IndexedDB 来验证显示。
//   开启 → 注入说明 → 追加带 [igs-item] 的楼层 → 设置面板物品记录 → 阅读器日志/ADV 显示获得卡片、正文不露标签
//   → 缓存物品图后卡片显示图片 → 删除楼层后记录回退 → 关闭后注入清空。
// 结束时删除测试楼层与测试图片、恢复原聊天状态与原设置并保存。
// 用法：node scripts/verify-items.mjs [--tt]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const TAG = 'ITEMS';
const ITEM = 'STGAL测试钥匙';
const IMG = 'stgaltest-item';

const sleep = (ms) => page.waitForTimeout(ms);
const toggle = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="mod-items"]');
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
const promptText = () => page.evaluate(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-items']?.value ?? '');
const row = () => page.evaluate((n) => document.querySelector(`#stgal-settings [data-stgal-items-row="${n}"]`)?.textContent?.replace(/\s+/g, ' ').trim() ?? null, ITEM);
const openReader = async (layout) => {
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 8000 }).catch(() => {});
    await page.evaluate((l) => document.querySelector(`[data-stgal-layout="${l}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), layout);
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="last-page"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(1000);
};
const closeReader = () => page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
const card = () => page.evaluate((n) => {
    const el = document.querySelector(`#stgal-root [data-stgal-item="${n}"]`);
    if (!el) return null;
    return {
        text: el.textContent.replace(/\s+/g, ' ').trim(),
        stage: el.classList.contains('stgal-item-card-stage'),
        img: Boolean(el.querySelector('.stgal-item-icon img')?.getAttribute('src')),
        drawBtn: Boolean(el.querySelector('[data-stgal-item-draw]')),
    };
}, ITEM);
const idb = (op) => page.evaluate(async ([o, id]) => {
    let blob = null;
    if (o === 'put') {
        const c = document.createElement('canvas');
        c.width = 32; c.height = 32;
        c.getContext('2d').fillRect(0, 0, 32, 32);
        blob = await new Promise((res) => c.toBlob(res, 'image/png'));
    }
    const db = await new Promise((res, rej) => { const r = indexedDB.open('stgal-assets'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const tx = db.transaction('generated', 'readwrite');
    if (o === 'put') tx.objectStore('generated').put({ id, blob, prompt: 'key', negativePrompt: '', width: 32, height: 32, seed: 1, channel: 'test', chatId: '', createdAt: Date.now() });
    else tx.objectStore('generated').delete(id);
    await new Promise((res) => { tx.oncomplete = res; tx.onerror = res; });
    db.close();
}, [op, IMG]);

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
    check('已打开聊天', await page.evaluate(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.())));
    check('物品模块默认关闭', original.modules?.items !== true && !(await promptText()), JSON.stringify(original.modules ?? {}));

    await toggle(true);
    await openSettings(page, 'modules');
    await page.waitForFunction(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-items']?.value, null, { timeout: 10000 }).catch(() => {});
    check('开启后注入标签说明', /\[igs-item:/.test(await promptText()));

    await page.evaluate(async ([tag, name]) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push({ name: 'test', is_user: false, is_system: false, extra: { stgalTest: tag }, mes: `她把东西塞进你手里。[igs-item:${name}|2|能打开阁楼的门]记得收好。` });
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
    }, [TAG, ITEM]);
    await sleep(1500);
    check('设置面板显示物品记录', Boolean((await row())?.includes('×2')), String(await row()));
    check('注入已获得物品', (await promptText()).includes(`${ITEM}×2`), await promptText());

    await openReader('log');
    const logCard = await card();
    const readerText = await page.evaluate(() => document.querySelector('#stgal-root')?.textContent ?? '');
    check('日志布局显示获得卡片', Boolean(logCard && !logCard.stage && logCard.text.includes(ITEM) && logCard.text.includes('×2') && logCard.text.includes('阁楼')), JSON.stringify(logCard));
    check('正文不露 [igs-item] 标签', readerText.includes('记得收好') && !/igs-item/i.test(readerText));
    check('未缓存图时有「画物品图」按钮', Boolean(logCard?.drawBtn && !logCard.img), JSON.stringify(logCard));
    await page.evaluate(() => document.querySelector('[data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(300);
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="prev"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(500);
    const advCard = await card();
    check('ADV 布局弹出获得卡片', Boolean(advCard?.stage), JSON.stringify(advCard));
    await closeReader();
    await openSettings(page, 'modules');

    // 缓存物品图：合成图 + 元数据映射，触发刷新
    await idb('put');
    await page.evaluate(async ([name, id]) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chatMetadata.extensions ??= {};
        const s = ctx.chatMetadata.extensions.stgal ??= { version: 1, cg: {}, modules: {} };
        s.modules ??= {};
        s.modules.items = { images: { [name]: id } };
        await ctx.saveMetadata();
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_EDITED, ctx.chat.length - 1);
    }, [ITEM, IMG]);
    await sleep(1500);
    await openReader('log');
    await sleep(800);
    const withImg = await card();
    check('缓存物品图后卡片显示图片、不再显示按钮', Boolean(withImg?.img && !withImg.drawBtn), JSON.stringify(withImg));
    await closeReader();
    await openSettings(page, 'modules');

    // 删除楼层：记录回退
    await page.evaluate(async (tag) => {
        const ctx = globalThis.SillyTavern.getContext();
        const i = ctx.chat.findIndex((m) => m?.extra?.stgalTest === tag);
        ctx.chat.splice(i, 1);
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, ctx.chat.length);
    }, TAG);
    await sleep(1500);
    check('删除楼层后物品记录回退', (await row()) === null && !(await promptText()).includes(ITEM), String(await row()));

    await toggle(false);
    await sleep(800);
    check('关闭模块后注入清空、面板收起', !(await promptText()) && (await page.evaluate(() => document.querySelector('#stgal-settings [data-stgal="items-panel"]')?.innerHTML ?? '')) === '');

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (opened) {
        await idb('del').catch(() => {});
        await page.evaluate(async ([tag, orig, origStgal]) => {
            const ctx = globalThis.SillyTavern.getContext();
            for (let i = ctx.chat.length - 1; i >= 0; i--) if (ctx.chat[i]?.extra?.stgalTest === tag) ctx.chat.splice(i, 1);
            ctx.chatMetadata.extensions ??= {};
            if (origStgal === null) delete ctx.chatMetadata.extensions.stgal;
            else ctx.chatMetadata.extensions.stgal = origStgal;
            if (orig) {
                ctx.extensionSettings.stgal = orig;
                ctx.saveSettingsDebounced();
            }
            await ctx.saveMetadata();
        }, [TAG, original, originalStgal]).catch((e) => console.log('清理失败', e));
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== 物品 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
