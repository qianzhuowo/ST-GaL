// P7 三人同屏真实验证（ST / tt）：node scripts/verify-cast.mjs [--tt]
// 测试楼（extra.stgalTest = 'cast'）留在聊天里下次复用：开头先找同内容的测试楼，在最后一楼就直接用，没有（或不在最后）才重新注入；
// 收尾不删测试楼，只恢复总开关、布局、阅读进度、演出 / 皮肤 / 播放设置，并删掉测试图包。
// 检查：
// 1. 三人同屏：按本场景首次开口从左到右，中心 18 / 50 / 82；说话人亮、陪衬暗，说话人在最上层；
// 2. 陪衬朝说话人前倾（说话人在中间：左边的右倾、右边的左倾）；
// 3. 第四人开口挤掉最久没说话的人，留下的两人平移（走位中有动画，截一帧），新人从右侧入场；
// 4. 减少动态效果、跳过时直接到位（没有走位动画）；
// 5. 换地点清台（只剩一人，居中），标题卡出现且不被立绘挡住；对话框、选项不被三席立绘挡住；
// 6. NVL 三人：两侧 11 / 89、中间 50；390px 只站 2 人（ADV、NVL）；
// 翻下一页用空格，不用 →：ST 自己在 document 上监听 →（给最后一楼 swipe 右滑），在最后一页按 → 会让酒馆开始生成、选项随之收起。
// 截图到 scripts/.out/cast/：adv-three.png、adv-move.png、nvl-three.png、adv-390.png、nvl-390.png、adv-light.png。
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { openSession, createChecker, isTT, openSettings, closeSettings, isolateHostHiding } from './lib/session.mjs';
import { zipStore } from './lib/zip-store.mjs';

const OUT = new URL('./.out/cast/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const sleep = (ms) => page.waitForTimeout(ms);

// ===== 测试图包：四个角色，各一张 240×600 纯色立绘 =====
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
function png([r, g, b], w = 240, h = 600) {
    const raw = Buffer.alloc((w * 4 + 1) * h);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const o = y * (w * 4 + 1) + 1 + x * 4;
            // 上窄下宽的人形轮廓，截图里看得出站位与前倾
            const half = 50 + (y / h) * 60;
            const inside = Math.abs(x - w / 2) < half || (y < 140 && Math.hypot(x - w / 2, y - 80) < 60);
            raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = inside ? 255 : 0;
        }
    }
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const CAST = ['小雪', '阿玲', '小美', '千夏'];
const COLORS = [[230, 120, 140], [110, 150, 230], [120, 200, 140], [230, 190, 90]];
function buildPack(cardName) {
    const ids = CAST.map((_, i) => `c${i}`);
    const manifest = {
        format: 'igs-character-card', version: 1, characterName: cardName,
        library: { characters: Object.fromEntries(CAST.map((n, i) => [n, { 平和: `igs-gen:${ids[i]}` }])), scenes: {} },
        images: Object.fromEntries(ids.map((id, i) => [id, { id, files: { dataUrl: { name: `images/${i}-${id}-dataUrl.png`, mime: 'image/png' } } }])),
    };
    return Buffer.from(zipStore([
        { name: 'pack.json', bytes: Buffer.from(JSON.stringify(manifest)) },
        ...ids.map((id, i) => ({ name: `images/${i}-${id}-dataUrl.png`, bytes: png(COLORS[i]) })),
    ]));
}

const TAG = 'cast';
const say = (who, text) => `[igs-char:${who}|平和|${text}]`;
// p1–p5 教室：小雪、阿玲、小美依次开口（三人同屏），阿玲再说一次（说话人在中间），千夏开口（挤掉最久没说话的小雪）；p6 旁白；
// p7–p9 天台（换地点清台）：小雪、阿玲、小美；楼尾带选项
const MES = [
    '[igs-scene:教室|放学后|晴]',
    say('小雪', '甲一：大家都在呢。'),
    say('阿玲', '甲二：嗯，刚下课。'),
    say('小美', '甲三：我也来了！'),
    say('阿玲', '甲四：那就一起走吧。'),
    say('千夏', '甲五：等等我！'),
    '甲六：窗外的风吹进教室。',
    '[igs-scene:天台|黄昏|晴]',
    say('小雪', '乙一：天台好安静。'),
    say('阿玲', '乙二：风好大。'),
    say('小美', '乙三：我们去哪儿？'),
    '[igs-choice:去小卖部|回教室]',
].join('\n');

let cdp = null;
const shot = async (name) => {
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    cdp ??= await page.context().newCDPSession(page);
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
const text = () => page.evaluate(() => (document.querySelector('#stgal-root .igs-dialog-layer .igs-text')
    ?? document.querySelector('#stgal-root .stgal-nvl-entry-current .stgal-nvl-text'))?.textContent ?? '');
/** 翻页键：等到正文变了再继续（tt 首次加载时会丢键，没变就重按一次） */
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
/** 前倾（rotate 0.6s）与亮度（filter 260ms）过渡结束 */
const still = () => page.waitForFunction(() => [...document.querySelectorAll('#stgal-root [data-stgal-actor], #stgal-root [data-stgal-actor] .stgal-sprite-img')]
    .every((el) => !el.getAnimations().some((a) => globalThis.CSSTransition && a instanceof CSSTransition)), null, { timeout: 4000 }).then(() => true).catch(() => false);
/** 走位、退场都结束 */
const settle = () => page.waitForFunction(() => !document.querySelector('#stgal-root [data-stgal-moving], #stgal-root [data-stgal-leaving]'), null, { timeout: 4000 })
    .then(() => true).catch(() => false);
const layout = async (kind) => {
    await page.evaluate((k) => document.querySelector(`#stgal-root [data-stgal-layout="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), kind);
    await page.waitForSelector(`#stgal-root .stgal-${kind}`, { timeout: 5000 });
};
const pick = async (tab, attr, value) => {
    await openSettings(page, tab);
    await page.evaluate(({ attr, value }) => {
        const el = document.querySelector(`#stgal-settings [${attr}]`);
        if (!el) return;
        el.value = value;
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }, { attr, value });
    await closeSettings(page);
};
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);

/** 台上的立绘，从左到右：中心（占布局宽的百分比，按实际画出的位置量）、席位属性、亮度档、滤镜、层级、前倾、有没有脚本动画 */
const cast = (prefix = 'adv') => page.evaluate((prefix) => {
    const root = document.querySelector(`#stgal-root .stgal-${prefix}-cast`);
    if (!root) return [];
    const rb = root.getBoundingClientRect();
    const scripted = (el) => el.getAnimations().filter((a) => !(globalThis.CSSAnimation && a instanceof CSSAnimation) && !(globalThis.CSSTransition && a instanceof CSSTransition)).length;
    return [...root.querySelectorAll(`.stgal-${prefix}-sprite[data-stgal-actor]`)].map((el) => {
        const b = el.getBoundingClientRect();
        const img = el.querySelector('.stgal-sprite-img');
        const cs = getComputedStyle(el);
        return {
            actor: el.getAttribute('data-stgal-actor'),
            seat: el.getAttribute('data-stgal-seat'),
            x: Number(el.getAttribute('data-stgal-seat-x')),
            cx: Math.round(((b.left + b.width / 2 - rb.left) / rb.width) * 1000) / 10,
            tier: el.getAttribute('data-igs-tier'),
            filter: cs.filter,
            z: Number(cs.zIndex) || 0,
            rotate: img ? getComputedStyle(img).rotate : '',
            img: Boolean(img),
            moving: el.hasAttribute('data-stgal-moving'),
            anims: scripted(el),
        };
    }).sort((a, b) => a.cx - b.cx);
}, prefix);
const names = (c) => c.map((s) => s.actor).join(',');
const near = (a, b, tol = 2) => Math.abs(a - b) <= tol;
const centersAre = (c, xs, tol = 2) => c.length === xs.length && c.every((s, i) => near(s.cx, xs[i], tol));
/** 某个元素的中心点被谁盖住：返回最上层元素是否在 sel 里 */
const onTop = (sel) => page.evaluate((sel) => {
    const els = [...document.querySelectorAll(sel)];
    if (!els.length) return { ok: false, n: 0 };
    const bad = [];
    for (const el of els) {
        el.scrollIntoView?.({ block: 'nearest' });
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (!hit || !(hit === el || el.contains(hit))) bad.push(hit ? (hit.className || hit.tagName) : 'null');
    }
    return { ok: bad.length === 0, n: els.length, bad };
}, sel);

let original = null;
let cardName = '';
let packImported = false;
let restoreHiding = null;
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
            skin: s.theme?.skin ?? 'default',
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
    restoreHiding = await isolateHostHiding(page);

    // 测试楼：同内容、在最后一楼就复用；否则清掉旧的、重新注入并保存聊天
    const reuse = await page.evaluate(({ tag, mes }) => {
        const chat = globalThis.SillyTavern.getContext().chat;
        const last = chat[chat.length - 1];
        return Boolean(last?.extra?.stgalTest === tag && last.mes === mes);
    }, { tag: TAG, mes: MES });
    if (!reuse) {
        await page.evaluate(async ({ tag, mes }) => {
            const ctx = globalThis.SillyTavern.getContext();
            for (let i = ctx.chat.length - 1; i >= 0; i--) if (ctx.chat[i]?.extra?.stgalTest === tag) ctx.chat.splice(i, 1);
            ctx.chat.push({ name: 'test', is_user: false, is_system: false, send_date: new Date().toISOString(), extra: { stgalTest: tag }, mes });
            await ctx.saveChat();
            await ctx.reloadCurrentChat?.();
        }, { tag: TAG, mes: MES });
        await page.waitForFunction(({ tag, mes }) => {
            const chat = globalThis.SillyTavern.getContext().chat;
            return chat[chat.length - 1]?.extra?.stgalTest === tag && chat[chat.length - 1].mes === mes;
        }, { tag: TAG, mes: MES }, { timeout: 15000 });
    }
    check(reuse ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);

    // 测试图包（同名卡已有图包时不覆盖）
    await openSettings(page, 'assets');
    const hasPack = await page.evaluate((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)), cardName);
    if (hasPack) {
        check(`角色卡「${cardName}」已有图包：为免覆盖不导入测试图包（亮度滤镜项会失败）`, false);
    } else {
        await page.setInputFiles('#stgal-settings [data-stgal="file"]', { name: 'cast-pack.zip', mimeType: 'application/zip', buffer: buildPack(cardName) });
        packImported = await page.waitForFunction((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)), cardName, { timeout: 8000 }).then(() => true).catch(() => false);
        check('测试图包导入', packImported);
    }
    await closeSettings(page);

    // 清阅读进度（全部未读，往下读才是「第一次读到」），打字机瞬间
    await page.evaluate(({ chatId }) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
        localStorage.setItem('stgal.playback', JSON.stringify({ typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' }));
    }, { chatId: original.chatId });

    await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 });
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 10000 });
    await layout('adv');
    await pick('stage', 'data-stgal-stage="preset"', 'light');
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-resume="latest"]')?.click());
    await page.waitForFunction(() => /乙三/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 8000 }).catch(() => {});
    check('打开时停在测试楼最后一页', (await text()).includes('乙三'), await text());
    if (packImported) {
        const loaded = await page.waitForFunction(() => document.querySelectorAll('#stgal-root .stgal-adv-sprite .stgal-sprite-img').length === 3, null, { timeout: 8000 }).then(() => true).catch(() => false);
        check('三张立绘都画出来了', loaded);
    }
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus({ preventScroll: true }));

    // ===== 往下读（每页都是第一次读到） =====
    await key('Shift+ArrowLeft');
    await settle();
    let c = await cast();
    check('p1：一人在场时居中', (await text()).includes('甲一') && names(c) === '小雪' && centersAre(c, [50]) && c[0].seat === 'center', JSON.stringify(c.map((s) => [s.actor, s.cx])));
    await key('Space');
    await settle();
    c = await cast();
    check('p2：两人 22 / 78', names(c) === '小雪,阿玲' && centersAre(c, [22, 78]), JSON.stringify(c.map((s) => [s.actor, s.cx])));
    await key('Space');
    await settle();
    c = await cast();
    check('p3：三人同屏，按首次开口从左到右，中心 18 / 50 / 82', names(c) === '小雪,阿玲,小美' && centersAre(c, [18, 50, 82]), JSON.stringify(c.map((s) => [s.actor, s.cx])));
    check('p3：席位左 / 中 / 右', c.map((s) => s.seat).join(',') === 'left,center,right', c.map((s) => s.seat).join(','));
    const [x3, l3, m3] = c;
    check('p3：说话人（小美）亮、陪衬暗', m3?.tier === 'speaker' && x3?.tier === 'cast' && l3?.tier === 'cast'
        && (!packImported || (/brightness\(1\)/.test(m3.filter) && /brightness\(0\.72\)/.test(x3.filter) && /brightness\(0\.72\)/.test(l3.filter))),
    JSON.stringify(c.map((s) => [s.actor, s.tier, s.filter])));
    check('p3：说话人在最上层', m3?.z > x3?.z && m3?.z > l3?.z, JSON.stringify(c.map((s) => [s.actor, s.z])));
    const dialogOk = await onTop('#stgal-root .igs-dialog-layer .igs-text');
    check('p3：对话框不被三席立绘挡住', dialogOk.ok, JSON.stringify(dialogOk));
    await shot('adv-three.png');

    await key('Space');
    await settle();
    c = await cast();
    let by = Object.fromEntries(c.map((s) => [s.actor, s]));
    await still();
    c = await cast();
    by = Object.fromEntries(c.map((s) => [s.actor, s]));
    check('p4：阿玲说话，其他人不跳位', names(c) === '小雪,阿玲,小美' && by['阿玲']?.tier === 'speaker', names(c));
    check('p4：陪衬朝中间的说话人前倾（左边右倾、右边左倾）', by['小雪']?.rotate === '0.8deg' && by['小美']?.rotate === '-0.8deg' && ['0deg', 'none'].includes(by['阿玲']?.rotate),
        JSON.stringify(c.map((s) => [s.actor, s.rotate])));

    // p5：千夏开口 → 挤掉最久没说话的小雪；阿玲、小美往左平移，千夏从右侧入场
    await key('Space');
    const mid = await page.evaluate(() => {
        const scripted = (el) => el ? el.getAnimations().filter((a) => !(a instanceof CSSAnimation) && !(a instanceof CSSTransition)).length : -1;
        const q = (n) => document.querySelector(`#stgal-root .stgal-adv-sprite[data-stgal-actor="${n}"]`);
        return {
            moving: ['阿玲', '小美'].map((n) => Boolean(q(n)?.hasAttribute('data-stgal-moving')) && scripted(q(n)) > 0),
            enter: scripted(q('千夏')),
            enterSeat: q('千夏')?.getAttribute('data-stgal-seat'),
            leaving: Boolean(document.querySelector('#stgal-root [data-stgal-leaving="小雪"]')),
        };
    });
    const moveMs = await page.evaluate(() => {
        const el = document.querySelector('#stgal-root .stgal-adv-sprite[data-stgal-actor="阿玲"]');
        const a = el?.getAnimations().find((x) => !(x instanceof CSSAnimation) && !(x instanceof CSSTransition));
        return a ? a.effect.getTiming().duration : null;
    });    await shot('adv-move.png');
    check('p5：留下的两人在走位（平移动画）', mid.moving.every(Boolean), JSON.stringify(mid));
    check('p5：千夏从右侧入场、小雪退场', mid.enter >= 2 && mid.enterSeat === 'right' && mid.leaving, JSON.stringify(mid));

    check('p5：走位时长 420ms（同旧版）', moveMs === 420, String(moveMs));
    check('p5：走位结束', await settle());
    await still();
    c = await cast();
    check('p5：第四人开口挤掉最久没说话的人，剩下按首次开口排', names(c) === '阿玲,小美,千夏' && centersAre(c, [18, 50, 82]), JSON.stringify(c.map((s) => [s.actor, s.cx])));
    check('p5：说话人在右，左、中两人都向右倾', c[0]?.rotate === '0.8deg' && c[1]?.rotate === '0.8deg', JSON.stringify(c.map((s) => [s.actor, s.rotate])));

    await key('Space');
    await settle();
    c = await cast();
    check('p6 旁白：台上不变、没有说话人', names(c) === '阿玲,小美,千夏' && c.every((s) => s.tier !== 'speaker'), JSON.stringify(c.map((s) => [s.actor, s.tier])));

    // p7：换地点 → 清台，标题卡
    await key('Space');
    const card = await page.waitForFunction(() => Boolean(document.querySelector('#stgal-root .stgal-title-card')), null, { timeout: 3000 }).then(() => true).catch(() => false);
    check('p7：换地点出标题卡', card);
    if (card) {
        const cardTop = await onTop('#stgal-root .stgal-title-card .stgal-title-main');
        check('p7：标题卡不被立绘挡住', cardTop.ok, JSON.stringify(cardTop));
        await page.evaluate(() => document.querySelector('#stgal-root .stgal-title-card')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    }
    await settle();
    c = await cast();
    check('p7：换地点重置排位，只剩一人居中', names(c) === '小雪' && centersAre(c, [50]), JSON.stringify(c.map((s) => [s.actor, s.cx])));
    await key('Space');
    await key('Space');
    await settle();
    c = await cast();
    check('p9：天台三人 小雪 / 阿玲 / 小美', names(c) === '小雪,阿玲,小美' && centersAre(c, [18, 50, 82]), JSON.stringify(c.map((s) => [s.actor, s.cx])));
    const bubbles = await page.waitForFunction(() => document.querySelectorAll('#stgal-root .igs-option-bubble').length === 2, null, { timeout: 4000 }).then(() => true).catch(() => false);
    check('p9：最后一页出选项', bubbles);
    const choiceTop = await onTop('#stgal-root .igs-option-bubble');
    check('p9（ADV）：选项不被三席立绘挡住', choiceTop.ok && choiceTop.n === 2, JSON.stringify(choiceTop));

    // ===== 减少动态效果：直接到位 =====
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await key('Shift+ArrowLeft');
    for (let i = 0; i < 3; i++) await key('Space');
    await settle();
    await key('Space'); // p4 → p5
    c = await cast();
    check('减少动态效果：p5 没有走位动画，立即到位', (await text()).includes('甲五') && c.every((s) => !s.moving && s.anims === 0) && names(c) === '阿玲,小美,千夏' && centersAre(c, [18, 50, 82]),
        JSON.stringify(c.map((s) => [s.actor, s.cx, s.moving, s.anims])));
    await page.emulateMedia({ reducedMotion: 'no-preference' });

    // ===== 跳过：经过换人、换地点都不播走位 =====
    await key('Shift+ArrowLeft');
    await settle();
    await page.evaluate(() => {
        const rec = (globalThis.__stgalCastProbe = { moving: 0, seatChanges: 0 });
        const root = document.querySelector('#stgal-root .stgal-adv');
        const mo = new MutationObserver((list) => {
            for (const m of list) {
                if (m.type === 'attributes' && m.attributeName === 'data-stgal-moving' && m.target.hasAttribute('data-stgal-moving')) rec.moving++;
                if (m.type === 'attributes' && m.attributeName === 'data-stgal-seat-x') rec.seatChanges++;
                if (m.type === 'childList') rec.seatChanges += m.addedNodes.length;
            }
        });
        mo.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-stgal-moving', 'data-stgal-seat-x'] });
        rec.stop = () => mo.disconnect();
    });
    await page.keyboard.press('KeyF');
    const skipped = await page.waitForFunction(() => /乙三/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '')
        && !document.querySelector('#stgal-root .stgal-stage[data-stgal-skip]'), null, { timeout: 15000 }).then(() => true).catch(() => false);
    const probe = await page.evaluate(() => { const r = globalThis.__stgalCastProbe; r.stop(); delete globalThis.__stgalCastProbe; return { moving: r.moving, seatChanges: r.seatChanges }; });
    check('跳过：一路跳到选项处停下', skipped, await text());
    check('跳过：站位变了但没有走位动画', probe.seatChanges > 0 && probe.moving === 0, JSON.stringify(probe));
    await settle();

    // ===== NVL =====
    await layout('nvl');
    await settle();
    c = await cast('nvl');
    check('NVL：三人，两侧 11 / 89、中间 50', names(c) === '小雪,阿玲,小美' && centersAre(c, [11, 50, 89]), JSON.stringify(c.map((s) => [s.actor, s.cx])));
    check('NVL：说话人亮、陪衬暗、说话人在最上层', c[2]?.tier === 'speaker' && c[0]?.tier === 'cast' && c[1]?.tier === 'cast' && c[2].z > c[1].z,
        JSON.stringify(c.map((s) => [s.actor, s.tier, s.z])));
    const nvlText = await onTop('#stgal-root .stgal-nvl-entry-current .stgal-nvl-text');
    check('NVL：正文不被中间的立绘挡住', nvlText.ok, JSON.stringify(nvlText));
    const nvlChoice = await onTop('#stgal-root .igs-option-bubble');
    check('NVL：选项不被立绘挡住', nvlChoice.ok && nvlChoice.n === 2, JSON.stringify(nvlChoice));
    await shot('nvl-three.png');

    // ===== 390px：只站 2 人 =====
    if (!isTT) {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.waitForFunction(() => document.querySelectorAll('#stgal-root .stgal-nvl-sprite[data-stgal-actor]').length === 2, null, { timeout: 4000 }).catch(() => {});
        await settle();
        c = await cast('nvl');
        check('390px NVL：只站 2 人（说话人 + 最近开口的阿玲）', names(c) === '阿玲,小美', JSON.stringify(c.map((s) => [s.actor, s.cx])));
        await shot('nvl-390.png');
        await layout('adv');
        await settle();
        c = await cast();
        check('390px ADV：只站 2 人，22 / 78', names(c) === '阿玲,小美' && centersAre(c, [22, 78]), JSON.stringify(c.map((s) => [s.actor, s.cx])));
        const narrowDialog = await onTop('#stgal-root .igs-dialog-layer .igs-text');
        const narrowChoice = await onTop('#stgal-root .igs-option-bubble');
        check('390px：对话框、选项不被立绘挡住', narrowDialog.ok && narrowChoice.ok, JSON.stringify({ narrowDialog, narrowChoice }));
        await shot('adv-390.png');
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.waitForFunction(() => document.querySelectorAll('#stgal-root .stgal-adv-sprite[data-stgal-actor]').length === 3, null, { timeout: 4000 }).catch(() => {});
        await settle();
    } else {
        check('tt：改不了视口，跳过 390px 项', true);
        await layout('adv');
        await settle();
    }

    // 亮色皮肤
    await pick('look', 'data-stgal-theme="skin"', 'day-minimal');
    await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-igs-dialog-skin') === 'day-minimal', null, { timeout: 5000 }).catch(() => {});
    await settle();
    c = await cast();
    check('亮色皮肤（日间简约）：三人站位不变', names(c) === '小雪,阿玲,小美' && centersAre(c, [18, 50, 82]), JSON.stringify(c.map((s) => [s.actor, s.cx])));
    await shot('adv-light.png');
    await pick('look', 'data-stgal-theme="skin"', original.skin);
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await page.emulateMedia({ reducedMotion: 'no-preference' }).catch(() => {});
        if (!isTT) await page.setViewportSize({ width: 1280, height: 800 }).catch(() => {});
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
            await page.evaluate(async (o) => {
                const ctx = globalThis.SillyTavern.getContext();
                const s = ctx.extensionSettings.stgal;
                if (o.sprite !== null) s.sprite = JSON.parse(o.sprite);
                if (o.scene !== null) s.scene = JSON.parse(o.scene);
                s.layout = o.layout;
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                await ctx.saveMetadata?.();
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
                if (o.playback === null) localStorage.removeItem('stgal.playback'); else localStorage.setItem('stgal.playback', o.playback);
            }, original);
            await restoreHiding?.();
            if (!original.enabled) await setEnabled(false).catch(() => {});
            const kept = await page.evaluate((tag) => globalThis.SillyTavern.getContext().chat.filter((m) => m?.extra?.stgalTest === tag).length, TAG).catch(() => -1);
            check('收尾：测试楼留在聊天里（1 楼），已恢复总开关 / 布局 / 进度 / 设置，删掉测试图包', kept === 1, String(kept));
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|sprite|cast/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await session.close();
}

console.log(checker.ok ? `\n=== 同屏 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
