// P10 过场标题卡细节真实验证（ST / tt）：node scripts/verify-titlecard.mjs [--tt]
// 导入一个测试图包（16 个地点各一张纯色背景），推一楼测试台词（16 页，地点 / 时间按下表变化），逐项检查：
// 1. 「演出」分区：过场速度三档、标题卡开关下有「换地点 / 时间变化」两个勾选框，默认都开；
// 2. 快 / 中 / 慢三档：节点上的时长变量与实际停留 = 1800 / 2700 / 4200ms；
// 3. 地点 / 时间分开触发：关「换地点」后只换地点不出、只换时间出、两者都变按时间出；关「换时间」后只换时间不出、换地点照出；
// 4. 皮肤专属点缀（魔法星夜四芒星、深海人鱼珍珠、全息投影准星、废土锈铁警示条、日间简约贴边名条、黑白漫画斜体黑条）各截一张；
// 5. 水墨武侠：快档也至少停 3600ms，墨条展开 / 地名收字 / 盖印三段动画，印文是地点首字，展开中与盖印后各截一张；
// 6. 减少动态效果：不出卡；
// 7. 古代背景（图包 worldview = ancient）：宣纸竖幅、只换时间时副题不加「——」；仙侠水墨换焦墨竖幅；水墨武侠仍是展卷横幅。
// 截图到 scripts/.out/titlecard/。测试楼（extra.stgalTest = 'titlecard'）留在聊天里下次复用（lib/test-floors）；
// 收尾删图包，恢复演出设置、皮肤、布局、播放设置、阅读进度与总开关。
// 翻下一页用空格，不用 →：ST 在 document 上监听 →，在最后一楼按 → 会触发 swipe 生成。
// PNG / 图包生成照抄 verify-transitions.mjs（没有放进 lib/，避免与正在改 lib 的同伴冲突）。
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { openSession, createChecker, isTT, openSettings, closeSettings, useWindowMode } from './lib/session.mjs';
import { zipStore } from './lib/zip-store.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const OUT = new URL('./.out/titlecard/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

// ===== 测试图（同 verify-transitions） =====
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

// 每页 [地点, 时间]；注释是相对上一页的变化
const PAGES = [
    ['教室', '黄昏'],
    ['天台', '黄昏'], // 2 地点
    ['天台', '夜晚'], // 3 时间
    ['走廊', '深夜'], // 4 都变
    ['图书馆', '深夜'], // 5 地点
    ['图书馆', '清晨'], // 6 时间
    ['操场', '正午'], // 7 都变
    ['操场', '午后'], // 8 时间
    ['礼堂', '午后'], // 9 地点
    ['校门', '午后'], // 10-16 地点
    ['车站', '午后'],
    ['公园', '午后'],
    ['商店街', '午后'],
    ['码头', '午后'],
    ['神社', '午后'],
    ['河堤', '午后'],
];
const PLACES = [...new Set(PAGES.map(([p]) => p))];
const color = (i) => [60 + ((i * 53) % 170), 60 + ((i * 97) % 170), 60 + ((i * 31) % 170)];
function buildPack(cardName, worldview) {
    const ids = PLACES.map((_, i) => `bg${i}`);
    const image = (id, i) => ({ id, files: { dataUrl: { name: `images/${i}-${id}-dataUrl.png`, mime: 'image/png' } } });
    const manifest = {
        format: 'igs-character-card', version: 1, characterName: cardName, worldview,
        library: { characters: {}, scenes: Object.fromEntries(PLACES.map((p, i) => [p, `igs-gen:${ids[i]}`])) },
        images: Object.fromEntries(ids.map((id, i) => [id, image(id, i)])),
    };
    return Buffer.from(zipStore([
        { name: 'pack.json', bytes: Buffer.from(JSON.stringify(manifest)) },
        ...ids.map((id, i) => ({ name: `images/${i}-${id}-dataUrl.png`, bytes: png(color(i)) })),
    ]));
}

const TAG = 'titlecard';
const MES = PAGES.map(([loc, time], i) => `[igs-scene:${loc}|${time}|晴][igs-char:小雪|平和|第${i + 1}页。]`).join('');
const FLOORS = [{ mes: MES }];
const LAST = PAGES.length;

let cdp = null;
const shot = async (name) => {
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    cdp ??= await page.context().newCDPSession(page);
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
const TEXT = "(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '')";
const text = () => page.evaluate(TEXT);
const pageNo = async () => Number(/第(\d+)页/.exec(await text())?.[1] ?? 0);
const hasCard = () => page.evaluate(() => Boolean(document.querySelector('#stgal-root .stgal-title-card')));
const dismiss = async () => {
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-title-card')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-title-card'), null, { timeout: 3000 }).catch(() => {});
};
/** 翻到下一页（先收起还开着的标题卡，否则这一下只收卡不翻页）；等到正文变了（tt 首次加载会丢键，没变就重按） */
const next = async () => {
    if (await hasCard()) await dismiss();
    const before = await pageNo();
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
const skin = (id) => pick('data-stgal-theme="skin"', id, 'look');
const layout = (kind) => page.evaluate((k) => document.querySelector(`#stgal-root [data-stgal-layout="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), kind);
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
/** 标题卡出现 / 消失的时刻（document 上的观察器，演出关了重开也不丢） */
const watchCards = () => page.evaluate(() => {
    globalThis.__stgalTc?.observer.disconnect();
    const log = [];
    const isCard = (n) => n.nodeType === 1 && n.classList.contains('stgal-title-card');
    const observer = new MutationObserver((muts) => {
        const t = performance.now();
        for (const m of muts) {
            for (const n of m.addedNodes) if (isCard(n)) log.push({ kind: 'add', t });
            for (const n of m.removedNodes) if (isCard(n)) log.push({ kind: 'remove', t });
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    globalThis.__stgalTc = { log, observer };
});
const cardCount = () => page.evaluate(() => globalThis.__stgalTc.log.filter((e) => e.kind === 'add').length);
/** 等当前这张卡自己到时收起，返回停留了多少 ms */
const lifeOfCard = (timeout = 8000) => page.waitForFunction(() => {
    const log = globalThis.__stgalTc.log;
    const last = log[log.length - 1];
    const add = [...log].reverse().find((e) => e.kind === 'add');
    return last?.kind === 'remove' && add ? last.t - add.t : 0;
}, null, { timeout }).then((h) => h.jsonValue()).catch(() => -1);
const waitCard = (on = true, timeout = 4000) => page.waitForFunction((on) => Boolean(document.querySelector('#stgal-root .stgal-title-card')) === on, on, { timeout }).then(() => true).catch(() => false);
const waitOpaque = () => page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#stgal-root .stgal-title-card') ?? document.body).opacity) > 0.9, null, { timeout: 3000 }).catch(() => {});
const card = () => page.evaluate(() => {
    const el = document.querySelector('#stgal-root .stgal-title-card');
    if (!el) return null;
    const main = el.querySelector('.stgal-title-main');
    const sub = el.querySelector('.stgal-title-sub');
    const cs = getComputedStyle(el);
    const pseudo = (node, which) => {
        if (!node) return null;
        const p = getComputedStyle(node, which);
        return { content: p.content, width: p.width, height: p.height, radius: p.borderRadius, bg: p.backgroundColor, image: p.backgroundImage.slice(0, 60), anim: p.animationName };
    };
    const r = el.getBoundingClientRect();
    const stage = document.querySelector('#stgal-root .stgal-stage').getBoundingClientRect();
    return {
        main: main?.textContent ?? '', sub: sub?.textContent ?? '',
        ms: el.style.getPropertyValue('--stgal-title-ms'), ancient: el.hasAttribute('data-stgal-ancient'), seal: el.getAttribute('data-igs-seal'),
        skin: document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-igs-dialog-skin'),
        writing: cs.writingMode, align: cs.alignItems, bg: cs.backgroundColor, bgImage: cs.backgroundImage.slice(0, 60), border: cs.borderTopStyle,
        left: Math.round(r.left - stage.left), width: Math.round(r.width), stageWidth: Math.round(stage.width),
        before: pseudo(el, '::before'), after: pseudo(el, '::after'),
        mainBefore: pseudo(main, '::before'), mainStyle: main ? getComputedStyle(main).fontStyle : '',
        subBg: sub ? getComputedStyle(sub).backgroundColor : '', subRadius: sub ? getComputedStyle(sub).borderRadius : '',
        anims: el.getAnimations({ subtree: true }).map((a) => a.animationName ?? '').filter(Boolean),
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
/** 清掉阅读进度重开演出，跳到本楼第 1 页（跳转不出卡）：之后每一页都是「第一次读到」 */
const freshStart = async (chatId) => {
    await closeReader();
    await clearProgress(chatId);
    await openReader();
    await page.keyboard.press('Shift+ArrowLeft');
    await page.waitForFunction(() => /第1页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 5000 });
    await dismiss();
};
const importPack = async (cardName, worldview) => {
    await openSettings(page, 'assets');
    await page.setInputFiles('#stgal-settings [data-stgal="file"]', { name: 'titlecard-pack.zip', mimeType: 'application/zip', buffer: buildPack(cardName, worldview) });
    const ok = await page.waitForFunction((n) => document.querySelector('#stgal-settings [data-stgal="packs"]')?.textContent?.includes(n), cardName, { timeout: 8000 }).then(() => true).catch(() => false);
    await page.waitForTimeout(500);
    await closeSettings(page);
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
    return ok;
};
const near = (got, want, tol = 400) => got > 0 && Math.abs(got - want) <= tol;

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
            sprite: s.sprite ? JSON.stringify(s.sprite) : null,
            scene: s.scene ? JSON.stringify(s.scene) : null,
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
    packImported = await importPack(cardName, '');
    check('测试图包导入（现代）', packImported);
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    await clearProgress(chatId);
    await page.evaluate(() => localStorage.setItem('stgal.playback', JSON.stringify({ typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' })));
    await openReader();
    await layout('adv');
    await watchCards();

    // 1. 设置分区
    await pick('data-stgal-stage="preset"', 'light');
    await openSettings(page, 'stage');
    const panel = await page.evaluate(() => {
        const q = (s) => document.querySelector(`#stgal-settings ${s}`);
        const row = q('[data-stgal-scene="speed"]')?.closest('.stgal-settings-row')?.textContent ?? '';
        return {
            speedLabel: row.includes('过场速度'),
            speeds: [...(q('[data-stgal-scene="speed"]')?.options ?? [])].map((o) => o.value).join(','),
            title: q('[data-stgal-scene="titleCard"]')?.checked,
            onLocation: q('[data-stgal-scene="titleOnLocation"]')?.checked,
            onTime: q('[data-stgal-scene="titleOnTime"]')?.checked,
        };
    });
    await closeSettings(page);
    check('「演出」分区：过场速度三档；标题卡开关下有换地点 / 时间变化两个勾选框，轻量档默认都开', panel.speedLabel && panel.speeds === 'fast,medium,slow'
        && panel.title === true && panel.onLocation === true && panel.onTime === true, JSON.stringify(panel));
    await pick('data-stgal-scene="effect"', 'fade');
    await skin('gradient-veil');

    // 2. 三档时长：2（地点）快、3（时间）中、4（都变）慢
    await freshStart(chatId);
    const speeds = [['fast', 1800, '天台', '黄昏'], ['medium', 2700, '', '—— 夜晚'], ['slow', 4200, '走廊', '深夜']];
    for (const [speed, ms, main, sub] of speeds) {
        await pick('data-stgal-scene="speed"', speed);
        await next();
        const c = (await waitCard()) ? await card() : null;
        if (speed === 'medium') { await waitOpaque(); await shot('time-only.png'); }
        if (speed === 'fast') { await waitOpaque(); await shot('gradient-veil.png'); }
        const life = await lifeOfCard();
        check(`过场速度「${speed}」：标题卡 ${main || sub}，时长变量 ${ms}ms、实际停留约 ${ms}ms`, c?.main === main && c?.sub === sub && c?.ms === `${ms}ms` && near(life, ms),
            JSON.stringify({ main: c?.main, sub: c?.sub, ms: c?.ms, life: Math.round(life) }));
    }

    // 3. 分开触发（快档）
    await pick('data-stgal-scene="speed"', 'fast');
    await pick('data-stgal-scene="titleOnLocation"', false);
    let before = await cardCount();
    await next(); // 5 只换地点
    await page.waitForTimeout(800);
    check('关「换地点」：只换地点的页不出卡', (await cardCount()) === before && await pageNo() === 5);
    await next(); // 6 只换时间
    let c = (await waitCard()) ? await card() : null;
    check('关「换地点」：只换时间的页照出「—— 时间」', c?.main === '' && c?.sub === '—— 清晨', JSON.stringify(c && { main: c.main, sub: c.sub }));
    await next(); // 7 都变
    c = (await waitCard()) ? await card() : null;
    check('关「换地点」：地点和时间都变时按时间出（同旧版 planTitle）', c?.main === '' && c?.sub === '—— 正午', JSON.stringify(c && { main: c.main, sub: c.sub }));
    await pick('data-stgal-scene="titleOnLocation"', true);
    await pick('data-stgal-scene="titleOnTime"', false);
    before = await cardCount();
    await next(); // 8 只换时间
    await page.waitForTimeout(800);
    check('关「换时间」：只换时间的页不出卡', (await cardCount()) === before && await pageNo() === 8);
    await next(); // 9 换地点
    c = (await waitCard()) ? await card() : null;
    check('关「换时间」：换地点照出', c?.main === '礼堂', JSON.stringify(c && { main: c.main, sub: c.sub }));
    await pick('data-stgal-scene="titleOnTime"', true);

    // 4. 皮肤专属点缀（中档，10–15 页）
    await pick('data-stgal-scene="speed"', 'medium');
    const skins = [
        ['magic-academy', '四芒星', (c) => c.mainBefore?.width === '13px' && c.mainBefore.content === '""'],
        ['mermaid-deep', '珍珠', (c) => c.mainBefore?.width === '10px' && c.mainBefore.radius === '50%'],
        ['scifi-holo', '准星', (c) => c.mainBefore?.width === '11px' && c.mainBefore.content === '""'],
        ['wasteland-rust', '警示条', (c) => c.after?.height === '5px' && /repeating-linear-gradient/.test(c.after.image) && c.border === 'solid'],
        ['day-minimal', '贴边名条', (c) => c.align === 'flex-start' && Math.abs(c.left) <= 1 && c.width < c.stageWidth * 0.9],
        ['black-white-manga', '斜体与黑条', (c) => c.mainStyle === 'italic' && c.subBg === 'rgb(23, 20, 18)'],
    ];
    for (const [id, label, ok] of skins) {
        await skin(id);
        await next();
        c = (await waitCard()) ? await card() : null;
        await waitOpaque();
        await shot(`skin-${id}.png`);
        check(`皮肤点缀：${id}（${label}）`, Boolean(c && c.skin === id && ok(c)), JSON.stringify(c && { skin: c.skin, mainBefore: c.mainBefore, after: c.after, align: c.align, left: c.left, width: c.width, mainStyle: c.mainStyle, subBg: c.subBg, border: c.border }));
        await dismiss();
    }

    // 5. 水墨武侠展卷（快档也至少 3600ms），16 页
    await pick('data-stgal-scene="speed"', 'fast');
    await skin('wuxia-ink');
    await next();
    c = (await waitCard()) ? await card() : null;
    check('水墨武侠：快档也停 3600ms，印文是地点首字', c?.main === '河堤' && c.ms === '3600ms' && c.seal === '河' && c.after?.content === '"河"', JSON.stringify(c && { main: c.main, ms: c.ms, seal: c.seal, after: c.after?.content }));
    check('水墨武侠：墨条展开 / 地名收字 / 副题 / 盖印四段动画', ['stgal-wx-title-unroll', 'stgal-wx-title-name', 'stgal-wx-title-fade', 'stgal-wx-title-stamp'].every((n) => c?.anims.includes(n)),
        JSON.stringify(c?.anims));
    await page.waitForTimeout(500);
    await shot('wuxia-unroll.png');
    await page.waitForTimeout(1700);
    await shot('wuxia-stamped.png');
    const wxLife = await lifeOfCard();
    check('水墨武侠：实际停留约 3600ms', near(wxLife, 3600), String(Math.round(wxLife)));

    // 6. 减少动态效果：不出卡
    await skin('gradient-veil');
    await freshStart(chatId);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    before = await cardCount();
    await next();
    await page.waitForTimeout(1000);
    check('减少动态效果：第一次读到换地点的页也不出卡', (await cardCount()) === before && await pageNo() === 2);
    await page.emulateMedia({ reducedMotion: 'no-preference' });

    // 7. 古代背景：图包 worldview = ancient（同名图包整包替换）
    await closeReader();
    check('测试图包重新导入（世界观 ancient）', await importPack(cardName, 'ancient'));
    await pick('data-stgal-scene="speed"', 'medium').catch(() => {});
    await freshStart(chatId);
    await next(); // 2 地点
    c = (await waitCard()) ? await card() : null;
    await waitOpaque();
    await shot('ancient-scroll.png');
    check('古代背景：宣纸竖幅（竖排、宣纸底、朱印）', c?.ancient === true && c.writing === 'vertical-rl' && c.bg === 'rgb(246, 236, 212)' && c.after?.bg === 'rgb(184, 69, 47)',
        JSON.stringify(c && { ancient: c.ancient, writing: c.writing, bg: c.bg, after: c.after?.bg }));
    await next(); // 3 只换时间
    c = (await waitCard()) ? await card() : null;
    check('古代背景：只换时间时副题不加「——」', c?.ancient && c.main === '' && c.sub === '夜晚', JSON.stringify(c && { main: c.main, sub: c.sub }));
    await skin('xianxia-ink');
    await next(); // 4
    c = (await waitCard()) ? await card() : null;
    await waitOpaque();
    await shot('ancient-xianxia.png');
    check('古代背景 + 仙侠水墨：焦墨竖幅', c?.ancient && c.writing === 'vertical-rl' && c.bg === 'rgba(18, 22, 27, 0.94)', JSON.stringify(c && { writing: c.writing, bg: c.bg }));
    await skin('wuxia-ink');
    await next(); // 5
    c = (await waitCard()) ? await card() : null;
    await page.waitForTimeout(2300);
    await shot('ancient-wuxia.png');
    check('古代背景 + 水墨武侠：仍是展卷横幅', c?.ancient && c.writing === 'horizontal-tb' && c.anims.includes('stgal-wx-title-unroll'), JSON.stringify(c && { writing: c.writing, anims: c.anims }));
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await page.emulateMedia({ reducedMotion: 'no-preference' }).catch(() => {});
        await page.evaluate(() => globalThis.__stgalTc?.observer.disconnect()).catch(() => {});
        await closeReader().catch(() => {});
        if (packImported) {
            await openSettings(page, 'assets');
            page.once('dialog', (d) => d.accept());
            await page.evaluate((n) => document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), cardName);
            await page.waitForFunction((n) => !document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`), cardName, { timeout: 5000 }).catch(() => {});
            await closeSettings(page);
        }
        if (original) {
            await page.evaluate((o) => {
                const ctx = globalThis.SillyTavern.getContext();
                const s = ctx.extensionSettings.stgal;
                if (o.sprite !== null) s.sprite = JSON.parse(o.sprite);
                if (o.scene !== null) s.scene = JSON.parse(o.scene); else delete s.scene;
                s.layout = o.layout;
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
                if (o.playback === null) localStorage.removeItem('stgal.playback'); else localStorage.setItem('stgal.playback', o.playback);
            }, original);
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            await skin(original.skin).catch(() => {});
            await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))).catch(() => {});
            const now = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.theme?.skin).catch(() => '');
            check('测试楼留在聊天里，已删测试图包，恢复演出设置 / 皮肤 / 布局 / 播放设置 / 进度', kept.ok && now === original.skin, `${JSON.stringify(kept)} / ${now}`);
            if (!original.enabled) await setEnabled(false).catch(() => {});
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|title/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await restoreWindow();
    await session.close();
}

console.log(checker.ok ? `\n=== 标题卡 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
