// P5 背景转场与过场标题卡真实验证（ST / tt）：node scripts/verify-transitions.mjs [--tt]
// 导入一个测试图包（9 个地点各一张纯色背景），推一楼测试台词（每页换一个地点），逐项检查：
// 1. 「演出」分区有转场效果 / 速度 / 标题卡三个控件，默认轻量（fade · 中 · 标题卡开）；
// 2. 第一次读到换地点的页出标题卡（地点 · 时间），点击收起、推进键收起且不翻页；翻回再读不重播；
// 3. 标题卡：深色、浅色、切图皮肤各截一张；标题卡开着时自动播放暂停（pause=title）；
// 4. 五种转场都能播（残影上有动画，黑场有黑幕），iris / blinds 截进行中的一帧；快速连换不叠层；NVL 也有转场；日志布局没有背景层；
// 5. 减少动态效果：直接切换、不出标题卡；跳过、读档都不出标题卡、跳过不转场；
// 6. 390px 窄屏标题卡在画面内（tt 改不了视口，跳过）；
// 7. 档位「全部关闭」后没有转场、不出标题卡，切回轻量又有。
// 截图到 scripts/.out/transitions/；收尾删图包、测试楼，恢复演出设置、皮肤、布局、播放设置、阅读进度与总开关。
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { zipStore } from './lib/zip-store.mjs';

const OUT = new URL('./.out/transitions/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

// ===== 测试图：纯色 PNG，带一条斜向色带（截图里看得出残影的形状） =====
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
const PLACES = ['教室', '天台', '走廊', '图书馆', '体育馆', '操场', '礼堂', '校门', '车站', '公园', '商店街'];
const COLORS = [[200, 90, 70], [60, 120, 210], [90, 170, 90], [200, 170, 60], [150, 80, 180], [60, 170, 170], [210, 110, 160], [120, 120, 120], [230, 140, 40], [40, 90, 60], [170, 60, 60]];
function buildPack(cardName) {
    const ids = PLACES.map((_, i) => `bg${i}`);
    const image = (id, i) => ({ id, files: { dataUrl: { name: `images/${i}-${id}-dataUrl.png`, mime: 'image/png' } } });
    const manifest = {
        format: 'igs-character-card', version: 1, characterName: cardName,
        library: { characters: {}, scenes: Object.fromEntries(PLACES.map((p, i) => [p, `igs-gen:${ids[i]}`])) },
        images: Object.fromEntries(ids.map((id, i) => [id, image(id, i)])),
    };
    return Buffer.from(zipStore([
        { name: 'pack.json', bytes: Buffer.from(JSON.stringify(manifest)) },
        ...ids.map((id, i) => ({ name: `images/${i}-${id}-dataUrl.png`, bytes: png(COLORS[i]) })),
    ]));
}

const TAG = `transitions-${Date.now()}`;
// p1..p9：每页一个地点（p1 带时间），台词「第 N 页」；第二楼（收尾的开关测试用）p10、p11 再换两次
const page1 = (n) => `[igs-scene:${PLACES[n - 1]}${n === 1 ? '|黄昏|晴' : '||'}][igs-char:小雪|平和|第${n}页。]`;
const MES = Array.from({ length: 9 }, (_, i) => page1(i + 1)).join('');
const MES2 = `[igs-scene:${PLACES[9]}||][igs-char:小雪|平和|第10页。][igs-scene:${PLACES[10]}||][igs-char:小雪|平和|第11页。]`;

let cdp = null;
const shot = async (name) => {
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    cdp ??= await page.context().newCDPSession(page);
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
/** 当前页正文（ADV 对话框 / NVL 当前条） */
const text = () => page.evaluate(() => (document.querySelector('#stgal-root .igs-dialog-layer .igs-text')
    ?? document.querySelector('#stgal-root .stgal-nvl-entry-current .stgal-nvl-text'))?.textContent ?? '');
/** 翻页键：等到正文变了（tt 首次加载会丢键，没变就重按一次） */
const key = async (k) => {
    const before = await text();
    for (let i = 0; i < 2; i++) {
        await page.keyboard.press(k);
        const changed = await page.waitForFunction((t) => ((document.querySelector('#stgal-root .igs-dialog-layer .igs-text')
            ?? document.querySelector('#stgal-root .stgal-nvl-entry-current .stgal-nvl-text'))?.textContent ?? '') !== t, before, { timeout: 1500 })
            .then(() => true).catch(() => false);
        if (changed) return true;
    }
    return false;
};
/** 翻到第 n 页（只在本楼里左右翻） */
const goPage = async (n) => {
    for (let i = 0; i < 12; i++) {
        const m = /第(\d+)页/.exec(await text());
        const at = m ? Number(m[1]) : 0;
        if (at === n) return true;
        if (!(await key(at < n ? 'ArrowRight' : 'ArrowLeft'))) return false;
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
const layout = (kind) => page.evaluate((k) => document.querySelector(`#stgal-root [data-stgal-layout="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), kind);
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
/** 探针：记录舞台里同时存在的残影最大层数、出现过的残影 / 黑幕 / 标题卡次数 */
const probe = () => page.evaluate(() => {
    globalThis.__stgalProbe?.observer.disconnect();
    const root = document.getElementById('stgal-root');
    const p = { ghostMax: 0, ghosts: 0, curtains: 0, cards: 0, seen: new WeakSet(), observer: null };
    const scan = () => {
        const ghosts = root.querySelectorAll('.stgal-bg-ghost');
        p.ghostMax = Math.max(p.ghostMax, ghosts.length);
        for (const el of [...ghosts, ...root.querySelectorAll('.stgal-bg-curtain'), ...root.querySelectorAll('.stgal-title-card')]) {
            if (p.seen.has(el)) continue;
            p.seen.add(el);
            if (el.classList.contains('stgal-bg-ghost')) p.ghosts++;
            else if (el.classList.contains('stgal-bg-curtain')) p.curtains++;
            else p.cards++;
        }
    };
    p.observer = new MutationObserver(scan);
    p.observer.observe(root, { childList: true, subtree: true });
    globalThis.__stgalProbe = p;
});
const probed = () => page.evaluate(() => {
    const p = globalThis.__stgalProbe;
    return { ghostMax: p.ghostMax, ghosts: p.ghosts, curtains: p.curtains, cards: p.cards };
});
const card = () => page.evaluate(() => {
    const el = document.querySelector('#stgal-root .stgal-title-card');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
        main: el.querySelector('.stgal-title-main')?.textContent ?? '',
        sub: el.querySelector('.stgal-title-sub')?.textContent ?? '',
        tone: el.getAttribute('data-igs-tone'),
        color: cs.color, font: cs.fontFamily, bg: cs.backgroundImage === 'none' ? cs.backgroundColor : cs.backgroundImage.slice(0, 40),
        left: r.left, right: r.right, width: r.width, vw: document.querySelector('#stgal-root .stgal-stage').getBoundingClientRect().width,
    };
});
const waitCard = (on = true) => page.waitForFunction((on) => Boolean(document.querySelector('#stgal-root .stgal-title-card')) === on, on, { timeout: 4000 }).then(() => true).catch(() => false);
/** 当前残影：效果、是否有动画在跑、黑幕 */
const ghost = () => page.evaluate(() => {
    const el = document.querySelector('#stgal-root .stgal-bg-ghost');
    if (!el) return null;
    return {
        effect: el.getAttribute('data-stgal-transition'),
        anims: el.getAnimations({ subtree: true }).length,
        stripes: el.querySelectorAll('.stgal-bg-stripe').length,
        curtain: Boolean(document.querySelector('#stgal-root .stgal-bg-curtain')),
        variant: el.closest('.stgal-nvl-bg-layer') ? 'nvl' : 'adv',
    };
});
const waitGhost = (on = true, timeout = 3000) => page.waitForFunction((on) => Boolean(document.querySelector('#stgal-root .stgal-bg-ghost')) === on, on, { timeout }).then(() => true).catch(() => false);
/** 等残影动画开始跑（图解码完才开始） */
const waitAnim = (progress = 0) => page.waitForFunction((p) => {
    const el = document.querySelector('#stgal-root .stgal-bg-ghost');
    const a = el?.getAnimations({ subtree: true }) ?? [];
    if (!a.length) return false;
    const last = a[a.length - 1];
    const t = Number(last.currentTime ?? 0);
    const d = Number(last.effect?.getComputedTiming().endTime ?? 1);
    return t / d >= p;
}, progress, { timeout: 4000 }).then(() => true).catch(() => false);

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
    check('已打开一个聊天并取得角色卡名', Boolean(original.chatId && cardName), `${original.chatId} / ${cardName}`);
    if (!original.enabled) {
        await setEnabled(true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }

    await openSettings(page, 'assets');
    await page.setInputFiles('#stgal-settings [data-stgal="file"]', { name: 'transitions-pack.zip', mimeType: 'application/zip', buffer: buildPack(cardName) });
    packImported = await page.waitForFunction((n) => document.querySelector('#stgal-settings [data-stgal="packs"]')?.textContent?.includes(n), cardName, { timeout: 8000 }).then(() => true).catch(() => false);
    check('测试图包导入', packImported);
    await closeSettings(page);
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
    await page.evaluate(({ tag, mes, chatId }) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
        localStorage.setItem('stgal.playback', JSON.stringify({ typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' }));
        ctx.chat.push({ name: 'test', is_user: false, is_system: false, extra: { stgalTest: tag }, mes });
        return ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
    }, { tag: TAG, mes: MES, chatId: original.chatId });
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 10000 });
    await layout('adv');
    await page.waitForFunction(() => /第9页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 10000 });
    await page.waitForFunction(() => Boolean(document.querySelector('#stgal-root .stgal-adv-bg')), null, { timeout: 8000 }).catch(() => {});

    // 1. 设置分区
    await openSettings(page, 'stage');
    const panel = await page.evaluate(() => {
        const q = (s) => document.querySelector(`#stgal-settings ${s}`);
        return {
            tabs: [...document.querySelectorAll('#stgal-settings [data-stgal-set-tab]')].map((b) => b.getAttribute('data-stgal-set-tab')).join(','),
            label: document.querySelector('#stgal-settings [data-stgal-set-tab="stage"]')?.textContent?.trim(),
            effects: [...(q('[data-stgal-scene="effect"]')?.options ?? [])].map((o) => o.value).join(','),
            speeds: [...(q('[data-stgal-scene="speed"]')?.options ?? [])].map((o) => o.value).join(','),
            title: Boolean(q('[data-stgal-scene="titleCard"]')),
        };
    });
    check('「演出」分区（第 3 个）有转场效果（关 + 五种）、速度三档、标题卡开关', panel.tabs === 'look,play,stage,toolbar,draw,assets,modules,data' && panel.label === '演出'
        && panel.effects === 'off,fade,black,wipe,iris,blinds' && panel.speeds === 'fast,medium,slow' && panel.title, JSON.stringify(panel));
    await closeSettings(page);
    // 从轻量档开始（用户原来的设置收尾恢复）；默认值本身由单测覆盖
    await pick('data-stgal-stage="preset"', 'light');
    await openSettings(page, 'stage');
    const light = await page.evaluate(() => ({
        effect: document.querySelector('#stgal-settings [data-stgal-scene="effect"]')?.value,
        title: document.querySelector('#stgal-settings [data-stgal-scene="titleCard"]')?.checked,
    }));
    await closeSettings(page);
    check('轻量档：转场开、标题卡开', light.effect !== 'off' && light.title === true, JSON.stringify(light));
    await pick('data-stgal-scene="effect"', 'fade');
    await pick('data-stgal-scene="speed"', 'medium');
    await pick('data-stgal-theme="skin"', 'gradient-veil', 'look');

    // 2. 标题卡：Shift+← 跳到本楼第一页（跳转，不出卡）→ 往下读
    await probe();
    await page.keyboard.press('Shift+ArrowLeft');
    await page.waitForFunction(() => /第1页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 5000 });
    check('跳到本楼第一页：不出标题卡', (await probed()).cards === 0 && !(await card()));
    await waitGhost(false);
    await key('ArrowRight');
    let c = (await waitCard()) ? await card() : null;
    check('第一次读到换地点的页：标题卡「天台 · 黄昏」', c?.main === '天台' && c?.sub === '黄昏', JSON.stringify(c));
    check('标题卡跟深色皮肤：纱底通栏、墨色取皮肤 fg', c?.tone === 'dark' && c?.width >= c.vw * 0.9 && /244, 244, 246/.test(c?.color ?? ''), JSON.stringify(c));
    // 标题卡立刻出；残影要等新背景图从 IndexedDB 读出来（第一次显示这张图时）才生成
    await waitGhost(true, 4000);
    const g = await ghost();
    check('换背景同时有淡入淡出转场（轻量档 fade）', g?.effect === 'fade', JSON.stringify(g));
    await waitGhost(false);
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#stgal-root .stgal-title-card') ?? document.body).opacity) > 0.9, null, { timeout: 2000 }).catch(() => {});
    await shot('title-dark.png');
    await page.click('#stgal-root .stgal-title-card');
    check('点击标题卡收起、不翻页', (await waitCard(false)) && /第2页/.test(await text()), await text());

    await key('ArrowRight');
    check('第 3 页（走廊）出标题卡', (await waitCard()) && (await card())?.main === '走廊');
    await page.keyboard.press('Space');
    check('推进键先收起标题卡、不翻页', (await waitCard(false)) && /第3页/.test(await text()), await text());

    await probe();
    await key('ArrowLeft');
    await key('ArrowRight');
    check('翻回再读：不重播标题卡', (await probed()).cards === 0);

    // 3. 浅色皮肤、切图皮肤的标题卡；自动播放暂停
    await pick('data-stgal-theme="skin"', 'day-minimal', 'look');
    await key('ArrowRight');
    c = (await waitCard()) ? await card() : null;
    check('浅色皮肤（日间简约）：实底卡片、墨色取皮肤 fg', c?.main === '图书馆' && c?.tone === 'light' && /58, 57, 53/.test(c?.color ?? '') && c.width < c.vw * 0.9, JSON.stringify(c));
    await waitGhost(false);
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#stgal-root .stgal-title-card') ?? document.body).opacity) > 0.9, null, { timeout: 2000 }).catch(() => {});
    await shot('title-light.png');
    await pick('data-stgal-theme="skin"', 'western-classic', 'look');
    await key('ArrowRight');
    c = (await waitCard()) ? await card() : null;
    check('切图皮肤（西部经典）：标题卡正常', c?.main === '体育馆' && /242, 229, 196/.test(c?.color ?? ''), JSON.stringify(c));
    await waitGhost(false);
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#stgal-root .stgal-title-card') ?? document.body).opacity) > 0.9, null, { timeout: 2000 }).catch(() => {});
    await shot('title-sliced.png');
    await page.keyboard.press('KeyA');
    const paused = await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-stgal-pause') === 'title', null, { timeout: 3000 }).then(() => true).catch(() => false);
    check('标题卡开着：自动播放暂停（pause=title）、不翻页', paused && /第5页/.test(await text()), await text());
    await page.keyboard.press('KeyA');
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-stage')?.hasAttribute('data-stgal-auto'), null, { timeout: 3000 }).catch(() => {});
    await page.click('#stgal-root .stgal-title-card').catch(() => {});
    await pick('data-stgal-theme="skin"', 'gradient-veil', 'look');

    // 5a. 减少动态效果：第 6 页没读过、换了地点 → 直接切换、不出卡
    await waitGhost(false, 4000); // 上一页的残影（图读得慢时还在）先播完，探针只看这一次换页
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await probe();
    await key('ArrowRight');
    await page.waitForFunction(() => /第6页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 3000 });
    let p = await probed();
    const bgNow = await page.evaluate(() => document.querySelector('#stgal-root .stgal-adv-bg:not(.stgal-bg-ghost)')?.style.backgroundImage ?? '');
    check('减少动态效果：直接切换背景、不出标题卡', p.ghosts === 0 && p.cards === 0 && /blob:/.test(bgNow), JSON.stringify({ ...p, bgNow: bgNow.slice(0, 30) }));
    await page.emulateMedia({ reducedMotion: 'no-preference' });

    // 6. 390px 窄屏：第 7 页的标题卡
    if (!isTT) {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.waitForFunction(() => innerWidth === 390, null, { timeout: 3000 });
        await key('ArrowRight');
        c = (await waitCard()) ? await card() : null;
        check('390px：标题卡在画面内', c?.main === '礼堂' && c.left >= -1 && c.right <= 391, JSON.stringify(c));
        await waitGhost(false);
        await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#stgal-root .stgal-title-card') ?? document.body).opacity) > 0.9, null, { timeout: 2000 }).catch(() => {});
        await shot('narrow-390.png');
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.waitForFunction(() => innerWidth === 1280, null, { timeout: 3000 });
        await page.click('#stgal-root .stgal-title-card').catch(() => {});
    } else {
        check('390px（tt 改不了视口，跳过）', true);
    }

    // 4. 五种转场（第 1、2 页之间来回翻）
    for (const effect of ['fade', 'black', 'wipe', 'iris', 'blinds']) {
        await pick('data-stgal-scene="effect"', effect);
        await goPage(2);
        await waitGhost(false);
        await key('ArrowLeft');
        const started = await waitAnim(0);
        const gh = await ghost();
        const ok = started && gh?.effect === effect && gh.anims > 0 && (effect !== 'black' || gh.curtain) && (effect !== 'blinds' || gh.stripes === 8);
        check(`转场 ${effect}：残影上有动画${effect === 'black' ? '、有黑幕' : ''}${effect === 'blinds' ? '、8 条百叶' : ''}`, ok, JSON.stringify(gh));
        check(`转场 ${effect}：播完后残影撤掉`, await waitGhost(false));
    }
    // iris / blinds 慢速截进行中的一帧
    await pick('data-stgal-scene="speed"', 'slow');
    for (const effect of ['iris', 'blinds']) {
        await pick('data-stgal-scene="effect"', effect);
        await goPage(1);
        await waitGhost(false);
        await key('ArrowRight');
        await waitAnim(0.4);
        await shot(`transition-${effect}.png`);
        await waitGhost(false, 4000);
    }

    // 快速连换：慢速 fade 下连按 6 次，同时最多一层残影
    await pick('data-stgal-scene="effect"', 'fade');
    await goPage(1);
    await waitGhost(false, 4000);
    await probe();
    for (let i = 0; i < 6; i++) await key(i % 2 ? 'ArrowLeft' : 'ArrowRight');
    p = await probed();
    check('快速连换 6 次：同时最多一层残影（后来的打断前面的）', p.ghosts >= 2 && p.ghostMax === 1, JSON.stringify(p));
    check('快速连换后不残留', await waitGhost(false, 4000));
    await pick('data-stgal-scene="speed"', 'medium');

    // NVL 也有转场；日志没有背景层
    await layout('nvl');
    await page.waitForFunction(() => Boolean(document.querySelector('#stgal-root .stgal-nvl-bg-layer')), null, { timeout: 3000 });
    await probe();
    await key('ArrowRight');
    await waitAnim(0);
    const ng = await ghost();
    check('NVL：换背景有转场', ng?.variant === 'nvl' && ng.anims > 0, JSON.stringify(ng));
    await waitGhost(false);
    await shot('nvl.png');
    await layout('log');
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-nvl'), null, { timeout: 3000 });
    check('日志布局没有背景层', await page.evaluate(() => !document.querySelector('#stgal-root .stgal-bg-layer')));
    await layout('adv');
    await page.waitForFunction(() => Boolean(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')), null, { timeout: 3000 });

    // 5b. 读档：在第 2 页快速存档，到最新再快速读档 → 不出卡
    await goPage(2);
    await waitGhost(false);
    await page.keyboard.press('KeyS');
    await page.keyboard.press('End');
    await page.waitForFunction(() => /第9页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 3000 });
    await probe();
    await page.keyboard.press('KeyL');
    await page.waitForFunction(() => /第2页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 3000 });
    p = await probed();
    check('读档落到换了地点的页：有转场、不出标题卡', p.cards === 0 && p.ghosts === 1, JSON.stringify(p));

    // 5c. 跳过（含未读）：从第 1 页一路跳到最新，经过没读过的第 8、9 页（换地点）→ 不出卡、不转场
    await goPage(1);
    await waitGhost(false);
    await probe();
    await page.keyboard.press('Shift+KeyF');
    await page.waitForFunction(() => /第9页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '')
        && !document.querySelector('#stgal-root .stgal-stage')?.hasAttribute('data-stgal-skip'), null, { timeout: 8000 });
    p = await probed();
    check('跳过经过没读过的换地点页：不出标题卡、直接切换', p.cards === 0 && p.ghosts === 0, JSON.stringify(p));

    // 7. 档位「全部关闭」：推第二楼，从第 9 页往下读到没读过的第 10 页
    await pick('data-stgal-stage="preset"', 'off');
    await key('ArrowLeft'); // 不在末页：新楼到来时不跟随
    await page.evaluate(({ tag, mes }) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push({ name: 'test', is_user: false, is_system: false, extra: { stgalTest: tag }, mes });
        return ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
    }, { tag: TAG, mes: MES2 });
    await probe();
    // 新楼进脚本是异步的（1.19.0 上更慢）：先等它进了脚本（「下一轮」可用）再往下翻。
    // 不等的话会先翻到当时的末页第 9 页、进入跟随，新楼一到就直接落到第 11 页（末页），后面「切回轻量」再也翻不到没读过的换地点页
    await page.waitForFunction(() => {
        const b = document.querySelector('#stgal-root [data-act="next-turn"]');
        return b && !b.disabled;
    }, null, { timeout: 8000 });
    for (let i = 0; i < 12 && !/第10页/.test(await text()); i++) await key('ArrowRight');
    p = await probed();
    const at10 = await text();
    check('档位「全部关闭」：没读过的换地点页不转场、不出标题卡', /第10页/.test(at10) && p.ghosts === 0 && p.cards === 0, JSON.stringify({ at: at10, ...p }));
    await pick('data-stgal-stage="preset"', 'light');
    await probe();
    await key('ArrowRight');
    c = (await waitCard()) ? await card() : null;
    await page.waitForFunction(() => globalThis.__stgalProbe.ghosts > 0, null, { timeout: 4000 }).catch(() => {});
    p = await probed();
    check('切回轻量：又有转场与标题卡', c?.main === '商店街' && p.ghosts === 1, JSON.stringify({ c, p }));
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await page.emulateMedia({ reducedMotion: 'no-preference' }).catch(() => {});
        if (!isTT) await page.setViewportSize({ width: 1280, height: 800 }).catch(() => {});
        await page.evaluate(() => globalThis.__stgalProbe?.observer.disconnect()).catch(() => {});
        await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))).catch(() => {});
        await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
        if (packImported) {
            await openSettings(page, 'assets');
            page.once('dialog', (d) => d.accept());
            await page.evaluate((n) => document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), cardName);
            await page.waitForFunction((n) => !document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`), cardName, { timeout: 5000 }).catch(() => {});
            await closeSettings(page);
        }
        if (original) {
            await page.evaluate(({ tag, o }) => {
                const ctx = globalThis.SillyTavern.getContext();
                for (let i = ctx.chat.length - 1; i >= 0; i--) if (ctx.chat[i]?.extra?.stgalTest === tag) ctx.chat.splice(i, 1);
                const s = ctx.extensionSettings.stgal;
                if (o.sprite !== null) s.sprite = JSON.parse(o.sprite);
                if (o.scene !== null) s.scene = JSON.parse(o.scene);
                s.layout = o.layout;
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
                if (o.playback === null) localStorage.removeItem('stgal.playback'); else localStorage.setItem('stgal.playback', o.playback);
                // 快速存档时 saveMetadata 已把整份聊天（含测试楼）写进了文件：删完楼再存一次
                return ctx.saveChat?.();
            }, { tag: TAG, o: original });
            await pick('data-stgal-theme="skin"', original.skin, 'look').catch(() => {});
            await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))).catch(() => {});
            const left = await page.evaluate((tag) => globalThis.SillyTavern.getContext().chat.filter((m) => m?.extra?.stgalTest === tag).length, TAG).catch(() => -1);
            const skin = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.theme?.skin).catch(() => '');
            check('已删除测试楼、测试图包，恢复演出设置 / 皮肤 / 布局 / 播放设置 / 进度', left === 0 && skin === original.skin, `${left} / ${skin}`);
            if (!original.enabled) await setEnabled(false).catch(() => {});
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|transition|title/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await session.close();
}

console.log(checker.ok ? `\n=== 转场 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
