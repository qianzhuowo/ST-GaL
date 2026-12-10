// 可选模块「物品」真实运行验证（ST / tt）。不出图：「画物品图」按钮只检查存在，不点击；
// 物品图缓存用合成 PNG 写进 IndexedDB 来验证显示。
//   开启 → 注入说明 → 测试楼里的 [igs-item] 进设置面板物品记录 → 阅读器纵向阅读 / ADV 显示获得卡片、正文不露标签
//   → 缓存物品图后卡片显示图片 → 新楼到来时记录实时增加、删除那一楼后记录回退 → 关闭后注入清空。
// 测试楼（extra.stgalTest = 'items'，一楼）留在聊天里下次复用（lib/test-floors）；测「新楼到来 / 删楼」用的是临时楼。
// 收尾删临时楼与测试图片、恢复原聊天数据与原设置并保存。
// 用法：node scripts/verify-items.mjs [--tt]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { useTestFloors, pushTempFloors, settleTestFloors, tempTag } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const TAG = 'items';
const ITEM = 'STGAL测试钥匙';
/** 临时楼里的物品：测新楼到来与删楼回退 */
const TEMP_ITEM = 'STGAL测试灯';
const IMG = 'stgaltest-item';
const FLOORS = [{ mes: `她把东西塞进你手里。[igs-item:${ITEM}|2|能打开阁楼的门]记得收好。` }];

const sleep = (ms) => page.waitForTimeout(ms);
const toggle = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="mod-items"]');
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
const promptText = () => page.evaluate(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-items']?.value ?? '');
const row = (name = ITEM) => page.evaluate((n) => document.querySelector(`#stgal-settings [data-stgal-items-row="${n}"]`)?.textContent?.replace(/\s+/g, ' ').trim() ?? null, name);
const openReader = async (layout) => {
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 8000 }).catch(() => {});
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
    // 总开关关着时先打开（收尾整份恢复原设置，总开关也随之恢复）
    if (original.enabled === false) {
        await page.evaluate(() => {
            const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
            box.checked = true;
            box.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    // 注入测试楼会重载聊天：等 ST-GaL 处理完聊天切换再开模块（同 verify-progress）
    await sleep(1500);

    await toggle(true);
    await openSettings(page, 'modules');
    await page.waitForFunction(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-items']?.value, null, { timeout: 10000 }).catch(() => {});
    check('开启后注入标签说明', /\[igs-item:/.test(await promptText()));
    await page.waitForFunction((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-items-row="${n}"]`)), ITEM, { timeout: 5000 }).catch(() => {});
    check('设置面板显示物品记录', Boolean((await row())?.includes('×2')), String(await row()));
    check('注入已获得物品', (await promptText()).includes(`${ITEM}×2`), await promptText());

    await openReader('log');
    const logCard = await card();
    const readerText = await page.evaluate(() => document.querySelector('#stgal-root')?.textContent ?? '');
    check('纵向阅读显示获得卡片', Boolean(logCard && !logCard.stage && logCard.text.includes(ITEM) && logCard.text.includes('×2') && logCard.text.includes('阁楼')), JSON.stringify(logCard));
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

    // 新楼到来（临时楼）：记录实时增加；删掉那一楼：记录回退，测试楼里的物品不受影响
    await pushTempFloors(page, TAG, [{ mes: `又递来一盏。[igs-item:${TEMP_ITEM}|1|夜里照路]` }]);
    await sleep(1500);
    check('新楼到来时物品记录实时增加', Boolean((await row(TEMP_ITEM))?.includes('×1')) && (await promptText()).includes(TEMP_ITEM), String(await row(TEMP_ITEM)));
    await page.evaluate(async (temp) => {
        const ctx = globalThis.SillyTavern.getContext();
        const i = ctx.chat.findIndex((m) => m?.extra?.stgalTest === temp);
        ctx.chat.splice(i, 1);
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, ctx.chat.length);
    }, tempTag(TAG));
    await sleep(1500);
    check('删除楼层后物品记录回退', (await row(TEMP_ITEM)) === null && !(await promptText()).includes(TEMP_ITEM) && Boolean((await row())?.includes('×2')),
        `${String(await row(TEMP_ITEM))} / ${String(await row())}`);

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
        await page.evaluate(async ([orig, origStgal]) => {
            const ctx = globalThis.SillyTavern.getContext();
            ctx.chatMetadata.extensions ??= {};
            if (origStgal === null) delete ctx.chatMetadata.extensions.stgal;
            else ctx.chatMetadata.extensions.stgal = origStgal;
            if (orig) {
                ctx.extensionSettings.stgal = orig;
                ctx.saveSettingsDebounced();
            }
            await ctx.saveMetadata();
        }, [original, originalStgal]).catch((e) => console.log('清理失败', e));
        // 总开关原来关着：用开关本身关回去（只改设置对象不会收起入口与注入）
        if (original?.enabled === false) {
            await page.evaluate(() => {
                const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
                if (!box?.checked) return;
                box.checked = false;
                box.dispatchEvent(new Event('change', { bubbles: true }));
            }).catch(() => {});
        }
        const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
        check('收尾：测试楼留在聊天里（1 楼）、临时楼已删，已恢复设置与聊天数据', kept.ok, JSON.stringify(kept));
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== 物品 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
