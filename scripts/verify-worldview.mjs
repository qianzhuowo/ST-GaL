// P12 世界观 / 马善政 / 默认背景包真实验证（ST / tt）：node scripts/verify-worldview.mjs [--tt]
// 导入一个没写 worldview 的测试图包（9 个地点各一张纯色背景），推一楼测试台词（14 页），逐项检查：
// 1. 「演出」分区有「世界观」下拉（8 项）；逐个手动选 8 种世界观，舞台挂 data-stgal-worldview，换地点出的标题卡按世界观换皮，各截一张；
// 2. 旧图包没写 worldview，手动选「古代」出 P10 宣纸竖幅（竖排 + 宣纸底）；
// 3. 名牌字体选「马善政」后 IGS-MaShanZheng 在 document.fonts 里 loaded；
// 4. 默认背景：未加入时不请求任何默认背景图；加入后按地点词（卧房 → 双人卧室）与时段（白天 → 时段版本、半夜 → 夜晚版本）匹配，
//    只加载用到的几张；古代世界观只用古风组（主卧室无图、院子 → 古风小院）；「移除默认背景」后恢复无背景。
// 截图到 scripts/.out/worldview/。测试楼（extra.stgalTest = 'worldview'）留在聊天里下次复用；收尾删图包，恢复设置与总开关。
// 翻下一页用空格，不用 →（ST 在最后一楼按 → 会触发 swipe 生成）。PNG / 图包生成照抄 verify-titlecard.mjs。
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { openSession, createChecker, isTT, openSettings, closeSettings, useWindowMode } from './lib/session.mjs';
import { zipStore } from './lib/zip-store.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const OUT = new URL('./.out/worldview/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

function crc32(bytes) {
    let c = ~0;
    for (const b of bytes) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
    return ~c >>> 0;
}
function chunk(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
    return Buffer.concat([len, body, crc]);
}
function png([r, g, b], w = 320, h = 180) {
    const raw = Buffer.alloc((w * 3 + 1) * h);
    for (let y = 0; y < h; y++) {
        raw[y * (w * 3 + 1)] = 0;
        for (let x = 0; x < w; x++) {
            const o = y * (w * 3 + 1) + 1 + x * 3;
            const band = ((x + y) >> 5) % 2 === 0 ? 1 : 0.78;
            raw[o] = Math.round(r * band); raw[o + 1] = Math.round(g * band); raw[o + 2] = Math.round(b * band);
        }
    }
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

// 每页 [地点, 时间]：1-9 是图包地点；10-13 只有默认背景包里有；14 是最后一页（不翻到它之后）
const PAGES = [
    ['教室', '黄昏'], ['天台', '黄昏'], ['走廊', '夜晚'], ['图书馆', '夜晚'], ['操场', '清晨'], ['礼堂', '正午'], ['校门', '午后'], ['车站', '午后'], ['公园', '午后'],
    ['卧房', '黄昏'], ['卧房', '白天'], ['主卧室', '半夜'], ['院子', '白天'], ['码头', '午后'],
];
const PACK_PLACES = PAGES.slice(0, 9).map(([p]) => p);
const color = (i) => [60 + ((i * 53) % 170), 60 + ((i * 97) % 170), 60 + ((i * 31) % 170)];
function buildPack(cardName) {
    const ids = PACK_PLACES.map((_, i) => `bg${i}`);
    const image = (id, i) => ({ id, files: { dataUrl: { name: `images/${i}-${id}-dataUrl.png`, mime: 'image/png' } } });
    const manifest = {
        format: 'igs-character-card', version: 1, characterName: cardName, // 旧图包：不写 worldview
        library: { characters: {}, scenes: Object.fromEntries(PACK_PLACES.map((p, i) => [p, `igs-gen:${ids[i]}`])) },
        images: Object.fromEntries(ids.map((id, i) => [id, image(id, i)])),
    };
    return Buffer.from(zipStore([
        { name: 'pack.json', bytes: Buffer.from(JSON.stringify(manifest)) },
        ...ids.map((id, i) => ({ name: `images/${i}-${id}-dataUrl.png`, bytes: png(color(i)) })),
    ]));
}

const TAG = 'worldview';
const MES = PAGES.map(([loc, time], i) => `[igs-scene:${loc}|${time}|晴][igs-char:小雪|平和|第${i + 1}页。]`).join('');
const FLOORS = [{ mes: MES }];
const LAST = PAGES.length;
const WORLDVIEWS = ['modern', 'ancient', 'fantasy', 'scifi', 'apocalypse', 'taisho', 'magic', 'horror'];

let cdp = null;
const shot = async (name) => {
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    cdp ??= await page.context().newCDPSession(page);
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
const TEXT = "(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '')";
const pageNo = async () => Number(/第(\d+)页/.exec(await page.evaluate(TEXT))?.[1] ?? 0);
const hasCard = () => page.evaluate(() => Boolean(document.querySelector('#stgal-root .stgal-title-card')));
const dismiss = async () => {
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-title-card')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-title-card'), null, { timeout: 3000 }).catch(() => {});
};
const next = async () => {
    if (await hasCard()) await dismiss();
    const before = await pageNo();
    if (before >= LAST - 1) throw new Error('不翻到最后一页之后');
    for (let i = 0; i < 2; i++) {
        await page.keyboard.press('Space');
        const ok = await page.waitForFunction((n) => {
            const t = document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '';
            return Number(/第(\d+)页/.exec(t)?.[1] ?? 0) === n;
        }, before + 1, { timeout: 1500 }).then(() => true).catch(() => false);
        if (ok) return true;
    }
    return false;
};
const goto = async (n) => { while ((await pageNo()) < n) if (!(await next())) return false; return true; };
const pick = async (attr, value, tab = 'stage') => {
    await openSettings(page, tab);
    await page.evaluate(({ attr, value }) => {
        const el = document.querySelector(`#stgal-settings [${attr}]`);
        if (!el) return;
        if (el.type === 'checkbox') el.checked = value;
        else el.value = value;
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }, { attr, value });
    await closeSettings(page);
    await page.waitForFunction(() => !document.querySelector('#stgal-settings'), null, { timeout: 5000 });
};
const worldview = (id) => pick('data-stgal-stage="worldview"', id);
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
const waitCard = (timeout = 4000) => page.waitForFunction(() => Boolean(document.querySelector('#stgal-root .stgal-title-card')), null, { timeout }).then(() => true).catch(() => false);
const waitOpaque = () => page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#stgal-root .stgal-title-card') ?? document.body).opacity) > 0.9, null, { timeout: 3000 }).catch(() => {});
const card = () => page.evaluate(() => {
    const el = document.querySelector('#stgal-root .stgal-title-card');
    if (!el) return null;
    const main = el.querySelector('.stgal-title-main');
    const cs = getComputedStyle(el);
    const ms = main ? getComputedStyle(main) : null;
    return {
        stage: document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-stgal-worldview'),
        ancient: el.hasAttribute('data-stgal-ancient'), writing: cs.writingMode, bg: cs.backgroundColor,
        color: ms?.color ?? '', font: ms?.fontFamily ?? '', spacing: ms?.letterSpacing ?? '', shadow: ms?.textShadow ?? '',
        before: getComputedStyle(el, '::before').backgroundImage.slice(0, 80),
    };
});
const openReader = async () => {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });
    await page.waitForFunction((n) => new RegExp(`第${n}页`).test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), LAST, { timeout: 10000 });
};
const closeReader = async () => {
    await dismiss();
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
};
const clearProgress = (chatId) => page.evaluate((id) => {
    delete globalThis.SillyTavern.getContext().chatMetadata.stgal_reading;
    localStorage.removeItem(`stgal.reading:${id}`);
}, chatId);
const freshStart = async (chatId) => {
    await closeReader();
    await clearProgress(chatId);
    await openReader();
    await page.keyboard.press('Shift+ArrowLeft');
    await page.waitForFunction(() => /第1页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 5000 });
    await dismiss();
};
const importPack = async (cardName) => {
    await openSettings(page, 'assets');
    await page.setInputFiles('#stgal-settings [data-stgal="file"]', { name: 'worldview-pack.zip', mimeType: 'application/zip', buffer: buildPack(cardName) });
    const ok = await page.waitForFunction((n) => document.querySelector('#stgal-settings [data-stgal="packs"]')?.textContent?.includes(n), cardName, { timeout: 8000 }).then(() => true).catch(() => false);
    await page.waitForTimeout(500);
    await closeSettings(page);
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
    return ok;
};
/** 当前背景图地址（主图层，不看转场残影） */
const bgUrl = () => page.evaluate(() => {
    const el = document.querySelector('#stgal-root .stgal-bg-layer > .stgal-bg-img:not(.stgal-bg-ghost)');
    return el ? (el.style.backgroundImage.match(/url\("?([^")]+)"?\)/)?.[1] ?? '') : '';
});
const waitBg = (part, timeout = 6000) => page.waitForFunction((p) => {
    const el = document.querySelector('#stgal-root .stgal-bg-layer > .stgal-bg-img:not(.stgal-bg-ghost)');
    const url = el?.style.backgroundImage ?? '';
    return p ? url.includes(p) : !el;
}, part, { timeout }).then(() => true).catch(() => false);
/** 默认背景图被请求过哪些（Resource Timing） */
const bgRequests = () => page.evaluate(() => [...new Set(performance.getEntriesByType('resource')
    .map((e) => e.name).filter((n) => n.includes('/assets/backgrounds/')).map((n) => n.split('/').pop()))]);
/** 素材分区的默认背景按钮：点一下切换，返回点完后的按钮文字 */
const toggleDefaults = async () => {
    await openSettings(page, 'assets');
    const label = await page.evaluate(() => {
        const b = document.querySelector('#stgal-settings [data-stgal="default-bg"]');
        b?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        return b?.textContent ?? '';
    });
    await closeSettings(page);
    await page.waitForFunction(() => !document.querySelector('#stgal-settings'), null, { timeout: 5000 }).catch(() => {});
    return label;
};

let original = null;
let cardName = '';
let packImported = false;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    original = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        const chatId = String(ctx.getCurrentChatId?.() ?? '');
        const s = ctx.extensionSettings.stgal ?? {};
        return {
            chatId,
            scene: s.scene ? JSON.stringify(s.scene) : null,
            sprite: s.sprite ? JSON.stringify(s.sprite) : null,
            worldview: s.worldview ?? 'modern',
            defaults: s.defaultBackgrounds === true,
            nameFont: s.theme?.nameFont ?? 'skin',
            skin: s.theme?.skin ?? 'gradient-veil',
            layout: s.layout ?? 'adv',
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
            playback: localStorage.getItem('stgal.playback'),
            card: ctx.characters?.[Number(ctx.characterId)]?.name ?? ctx.name2 ?? '',
            enabled: s.enabled !== false,
        };
    });
    cardName = original.card;
    const chatId = original.chatId;
    check('已打开一个聊天并取得角色卡名', Boolean(chatId && cardName), `${chatId} / ${cardName}`);
    if (!original.enabled) {
        await setEnabled(true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    packImported = await importPack(cardName);
    check('测试图包导入（没写 worldview 的旧图包）', packImported);
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    await clearProgress(chatId);
    await page.evaluate(() => localStorage.setItem('stgal.playback', JSON.stringify({ typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' })));
    await openReader();
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await pick('data-stgal-stage="preset"', 'light');
    await pick('data-stgal-scene="effect"', 'fade');
    await pick('data-stgal-theme="skin"', 'gradient-veil', 'look');

    // 1. 设置项
    await openSettings(page, 'stage');
    const options = await page.evaluate(() => [...(document.querySelector('#stgal-settings [data-stgal-stage="worldview"]')?.options ?? [])].map((o) => o.value));
    await closeSettings(page);
    check('「演出」分区有「世界观」下拉，8 项', options.join(',') === WORLDVIEWS.join(','), options.join(','));

    // 1-2. 8 种世界观逐个：页 1 → 2 换地点出卡
    const cards = {};
    for (const id of WORLDVIEWS) {
        await worldview(id);
        await freshStart(chatId);
        await next();
        const c = (await waitCard()) ? await card() : null;
        await waitOpaque();
        await page.waitForTimeout(300);
        await shot(`wv-${id}.png`);
        cards[id] = c;
        check(`世界观 ${id}：舞台 data-stgal-worldview 与之一致并出标题卡`, c?.stage === id, JSON.stringify(c));
    }
    const m = cards.modern;
    for (const id of ['fantasy', 'scifi', 'apocalypse', 'taisho', 'magic', 'horror']) {
        const c = cards[id];
        const differs = c && m && (c.color !== m.color || c.font !== m.font || c.spacing !== m.spacing || c.shadow !== m.shadow || c.before !== m.before);
        check(`世界观 ${id}：标题卡换皮（与现代不同）`, Boolean(differs), JSON.stringify(c && { color: c.color, font: c.font.slice(0, 40), spacing: c.spacing }));
    }
    const a = cards.ancient;
    check('旧图包没写 worldview + 手动「古代」：宣纸竖幅（竖排、宣纸底）', a?.ancient === true && a.writing === 'vertical-rl' && a.bg === 'rgb(246, 236, 212)', JSON.stringify(a && { ancient: a.ancient, writing: a.writing, bg: a.bg }));
    check('手动「现代」不出宣纸竖幅', m && !m.ancient && m.writing === 'horizontal-tb', JSON.stringify(m && { ancient: m.ancient, writing: m.writing }));
    await worldview('modern');

    // 3. 马善政
    await pick('data-stgal-theme="nameFont"', 'ma-shan-zheng', 'look');
    await page.evaluate(() => document.fonts.load('400 32px "IGS-MaShanZheng"', '小雪马善政')).catch(() => {});
    const msz = await page.waitForFunction(() => [...document.fonts].some((f) => f.family.replace(/["']/g, '') === 'IGS-MaShanZheng' && f.status === 'loaded'), null, { timeout: 10000 }).then(() => true).catch(() => false);
    const nameFamily = await page.evaluate(() => getComputedStyle(document.querySelector('#stgal-root .igs-dialog-layer .igs-dialog .igs-speaker') ?? document.body).fontFamily);
    await shot('font-ma-shan-zheng.png');
    check('名牌选「马善政」：IGS-MaShanZheng 在 document.fonts 里 loaded，名牌首选它', msz && /IGS-MaShanZheng/.test(nameFamily), nameFamily);
    await pick('data-stgal-theme="nameFont"', original.nameFont, 'look');

    // 4. 默认背景
    await pick('data-stgal-scene="titleCard"', false);
    await page.evaluate(() => { performance.setResourceTimingBufferSize(5000); performance.clearResourceTimings(); });
    await freshStart(chatId);
    await goto(10);
    await page.waitForTimeout(800);
    check('未加入默认背景：卧房没有背景，没请求任何默认背景图', (await bgUrl()) === '' && (await bgRequests()).length === 0, `${await bgUrl()} / ${(await bgRequests()).join(',')}`);
    const onLabel = await toggleDefaults();
    let ok = await waitBg('r-2228bfbe0d4a.webp');
    await shot('bg-bedroom-dusk.png');
    check('加入默认背景：按钮变「移除默认背景」，卧房（别名）→ 双人卧室原图', onLabel === '移除默认背景' && ok, `${onLabel} / ${await bgUrl()}`);
    await next();
    ok = await waitBg('r-4260310d62cb.webp');
    await shot('bg-bedroom-day.png');
    check('卧房 + 白天 → 双人卧室白天版本', ok, await bgUrl());
    await next();
    ok = await waitBg('r-4934d70995f9.webp');
    check('主卧室 + 半夜 → 别墅主卧夜晚版本（同档兜底）', ok, await bgUrl());
    await page.waitForTimeout(800);
    const used = await bgRequests();
    const want = ['r-2228bfbe0d4a.webp', 'r-4260310d62cb.webp', 'r-4934d70995f9.webp'];
    check('只加载用到的默认背景图', want.every((f) => used.includes(f)) && used.length <= want.length, used.join(','));
    await worldview('ancient');
    ok = await waitBg('');
    check('古代世界观：现代组不参与（主卧室无背景）', ok, await bgUrl());
    await next();
    ok = await waitBg('l-20260620_032544.webp');
    await shot('bg-ancient-yard.png');
    check('古代世界观：院子 → 古风小院', ok, await bgUrl());
    await worldview('modern');
    const offLabel = await toggleDefaults();
    ok = await waitBg('');
    check('移除默认背景：按钮恢复「加入默认背景」，院子回到无背景', offLabel === '加入默认背景' && ok, `${offLabel} / ${await bgUrl()}`);
    const stored = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.defaultBackgrounds);
    check('设置里 defaultBackgrounds 已恢复 false', stored === false, String(stored));
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await closeReader().catch(() => {});
        if (packImported) {
            await openSettings(page, 'assets');
            page.once('dialog', (d) => d.accept());
            await page.evaluate((n) => document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), cardName);
            await page.waitForFunction((n) => !document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`), cardName, { timeout: 5000 }).catch(() => {});
            await closeSettings(page);
        }
        if (original) {
            await worldview(original.worldview).catch(() => {});
            await pick('data-stgal-theme="nameFont"', original.nameFont, 'look').catch(() => {});
            await pick('data-stgal-theme="skin"', original.skin, 'look').catch(() => {});
            await page.evaluate((o) => {
                const ctx = globalThis.SillyTavern.getContext();
                const s = ctx.extensionSettings.stgal;
                if (o.sprite !== null) s.sprite = JSON.parse(o.sprite);
                if (o.scene !== null) s.scene = JSON.parse(o.scene); else delete s.scene;
                s.defaultBackgrounds = o.defaults;
                s.layout = o.layout;
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
                if (o.playback === null) localStorage.removeItem('stgal.playback'); else localStorage.setItem('stgal.playback', o.playback);
            }, original);
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))).catch(() => {});
            const now = await page.evaluate(() => {
                const s = globalThis.SillyTavern.getContext().extensionSettings.stgal ?? {};
                return { worldview: s.worldview, skin: s.theme?.skin, nameFont: s.theme?.nameFont };
            }).catch(() => ({}));
            check('测试楼留在聊天里，已删测试图包，恢复世界观 / 字体 / 皮肤 / 演出设置 / 进度',
                kept.ok && now.worldview === original.worldview && now.skin === original.skin && now.nameFont === original.nameFont, `${JSON.stringify(kept)} / ${JSON.stringify(now)}`);
            if (!original.enabled) await setEnabled(false).catch(() => {});
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|worldview/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await restoreWindow();
    await session.close();
}

console.log(checker.ok ? `\n=== 世界观 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
