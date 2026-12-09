// P3 立绘呈现真实验证（ST / tt）：node scripts/verify-sprites.mjs [--tt]
// 导入一个测试图包（立绘底部 20% 透明，用来测贴脚；小雪登记别名「雪酱」，用来测点名），推一楼测试台词，逐页检查：
// 1. 「演出」设置分区存在、默认轻量档；
// 2. 亮度三档：说话人 / 被点名（含别名）/ 陪衬，滤镜读 --igs-sprite-dim；
// 3. 呼吸（说话人 4.6s、陪衬按名字错开 4.8～5.8s）、陪衬朝说话人微倾 ±0.8deg；
// 4. 贴脚：图往下挪透明边的高度，脚落到席位底边；
// 5. 入场有动画、刚上场不轻弹、轻量档台词页轻弹；
// 6. 推荐档情绪动作（害羞 → sway），换布局回来不重播；全开档换表情出交叉淡化；
// 7. 减少动态效果时呼吸、前倾、翻页动画全部不播；
// 8. NVL 同样分级；恐怖皮肤的 filter 链带上亮度档；
// 截图到 scripts/.out/sprites/；收尾删图包、测试楼，恢复立绘设置、皮肤、播放设置与阅读进度。
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { zipStore } from './lib/zip-store.mjs';

const OUT = new URL('./.out/sprites/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const sleep = (ms) => page.waitForTimeout(ms);

// ===== 测试图：240×600，上 80% 实色、下 20% 全透明（feet = 0.8，往下挪 20%）；用真实立绘的比例，截图才看得出效果 =====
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
function png([r, g, b], w = 240, h = 600, solid = 480) {
    const raw = Buffer.alloc((w * 4 + 1) * h);
    for (let y = 0; y < h; y++) {
        raw[y * (w * 4 + 1)] = 0;
        for (let x = 0; x < w; x++) {
            const o = y * (w * 4 + 1) + 1 + x * 4;
            raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = y < solid ? 255 : 0;
        }
    }
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
function buildPack(cardName) {
    const ids = ['joy', 'shy', 'ling'];
    const image = (id, i) => ({ id, files: { dataUrl: { name: `images/${i}-${id}-dataUrl.png`, mime: 'image/png' } } });
    const manifest = {
        format: 'igs-character-card', version: 1, characterName: cardName,
        library: {
            characters: { 小雪: { 喜悦: 'igs-gen:joy', 害羞: 'igs-gen:shy' }, 阿玲: { 平和: 'igs-gen:ling' } },
            characterAliases: { 小雪: ['雪酱'] },
            scenes: {},
        },
        images: Object.fromEntries(ids.map((id, i) => [id, image(id, i)])),
    };
    const colors = [[230, 120, 140], [240, 170, 190], [110, 150, 230]];
    return Buffer.from(zipStore([
        { name: 'pack.json', bytes: Buffer.from(JSON.stringify(manifest)) },
        ...ids.map((id, i) => ({ name: `images/${i}-${id}-dataUrl.png`, bytes: png(colors[i]) })),
    ]));
}

const TAG = `sprites-${Date.now()}`;
// p1 小雪说；p2 阿玲说「雪酱」（点名别名）；p3 小雪害羞（换图 + sway）；p4 阿玲说，不点名；p5 小美上场（替掉小雪，测入退场）
const MES = '[igs-char:小雪|开心|你来啦！][igs-char:阿玲|平和|嗯，雪酱，等很久了吗？][igs-char:小雪|害羞|那、那个……][igs-char:阿玲|平和|今天好冷。][igs-char:小美|平和|我也来了。]';

let cdp = null;
const shot = async (name) => {
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    cdp ??= await page.context().newCDPSession(page);
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
// 翻页键：等到正文变了再继续（tt 首次加载时会丢键，没变就重按一次），再等 wait 毫秒
const key = async (k, wait = 120) => {
    const before = await text();
    for (let i = 0; i < 2; i++) {
        await page.keyboard.press(k);
        const changed = await page.waitForFunction((t) => (document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '') !== t, before, { timeout: 1200 })
            .then(() => true).catch(() => false);
        if (changed) break;
    }
    await sleep(wait);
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
    await sleep(150);
};
/** 轻弹与情绪动作只在第一次读到那一页时播（store.arrival.fresh）：再推一楼同样的测试台词（没读过），从它的第 1 页读起。
 *  不重开演出：重开会新建素材库，立绘图要重新从 IndexedDB 读，第一次翻到时还是占位牌。
 *  推楼前先离开末页，免得跟随新内容直接落到新楼末页（那样整楼都记成读过） */
const freshFloor = async () => {
    await key('ArrowLeft', 200);
    await page.evaluate(({ tag, mes }) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push({ name: 'test', is_user: false, is_system: false, extra: { stgalTest: tag }, mes });
        return ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
    }, { tag: TAG, mes: MES });
    // 新楼进脚本是异步的：等到「下一轮」可用（脚本里有了新楼）再翻，否则会在末页触发跟随、直接落到新楼末页
    await page.waitForFunction(() => {
        const b = document.querySelector('#stgal-root [data-act="next-turn"]');
        return b && !b.disabled;
    }, null, { timeout: 8000 }).catch(async (e) => {
        const at = await page.evaluate(() => ({
            text: document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? null,
            nextTurn: document.querySelector('#stgal-root [data-act="next-turn"]') ? !document.querySelector('#stgal-root [data-act="next-turn"]').disabled : null,
            overlay: Boolean(document.querySelector('#stgal-root .stgal-overlay')),
            chat: globalThis.SillyTavern.getContext().chat.length,
        })).catch(() => null);
        throw new Error(`新楼没进脚本（「下一轮」一直不可用）：${JSON.stringify(at)}`, { cause: e });
    });
    await key('Shift+ArrowRight', 200);
    for (let i = 0; i < 10 && !(await text()).includes('你来啦'); i++) {
        await page.keyboard.press('ArrowRight');
        await page.waitForFunction(() => /你来啦/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 600 }).catch(() => {});
    }
    await sleep(700);
};
const layout = (kind) => page.evaluate((k) => document.querySelector(`#stgal-root [data-stgal-layout="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), kind);

/** 两个立绘的状态 */
const cast = (prefix = 'adv') => page.evaluate((prefix) => {
    const out = {};
    for (const el of document.querySelectorAll(`#stgal-root .stgal-${prefix}-sprite[data-stgal-actor]`)) {
        const img = el.querySelector('.stgal-sprite-img');
        const cs = getComputedStyle(el);
        const ics = img ? getComputedStyle(img) : null;
        const box = el.getBoundingClientRect();
        const ib = img?.getBoundingClientRect();
        out[el.getAttribute('data-stgal-actor')] = {
            seat: el.getAttribute('data-stgal-seat'),
            tier: el.getAttribute('data-igs-tier'),
            filter: cs.filter,
            anim: ics ? `${ics.animationName} ${ics.animationDuration}` : '',
            rotate: ics?.rotate ?? '',
            feet: cs.getPropertyValue('--igs-sprite-feet').trim(),
            // 实色部分的下沿（图下 20% 透明）与席位底边的距离
            footGap: ib ? Math.round((box.bottom - (ib.bottom - ib.height * 0.2)) * 10) / 10 : null,
            action: el.getAttribute('data-igs-sprite-action'),
            scripted: img ? img.getAnimations().filter((a) => !(globalThis.CSSAnimation && a instanceof CSSAnimation) && !(globalThis.CSSTransition && a instanceof CSSTransition)).length : 0,
            hostScripted: el.getAnimations().filter((a) => !(globalThis.CSSAnimation && a instanceof CSSAnimation) && !(globalThis.CSSTransition && a instanceof CSSTransition)).length,
            ghost: Boolean(el.querySelector('.stgal-sprite-ghost')),
        };
    }
    return out;
}, prefix);
const text = () => page.evaluate(() => document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '');
/** 脚本动画记录：轻弹 280ms、交叉淡化 180ms、入场 460ms 都很短，翻页后再去 getAnimations() 取样，
 *  一旦翻页到取样之间的延迟超过动画时长（页面忙时动画起播被推迟、raf 轮询和往返也会拖到几百毫秒）就采不到。
 *  这里在页面里记下每一个 Element.animate()（调用当时就记下演员与部位：交叉淡化的旧图、退场的席位播完就移出 DOM），
 *  翻页前取一个 mark，翻页后等「mark 之后挂上、且已真正开始（pending = false）」的对应动画出现，再按演员 / 部位数。
 *  部位：img 立绘图（轻弹 / 情绪动作）、host 席位（入场）、leave 退场中的席位、ghost 交叉淡化的旧图 */
const installAnimSpy = () => page.evaluate(() => {
    if (globalThis.__stgalAnimSpy) return;
    const orig = Element.prototype.animate;
    const log = [];
    Element.prototype.animate = function (...args) {
        const anim = orig.apply(this, args);
        const host = this.closest('[data-stgal-actor], [data-stgal-leaving]');
        if (host) {
            const leaving = host.getAttribute('data-stgal-leaving');
            const actor = leaving ?? host.getAttribute('data-stgal-actor');
            const kind = this.classList.contains('stgal-sprite-ghost') ? 'ghost' : this.classList.contains('stgal-sprite-img') ? 'img' : this === host ? (leaving !== null ? 'leave' : 'host') : 'other';
            log.push({ actor, kind, anim });
        } else {
            log.push({ actor: null, kind: 'other', anim });
        }
        return anim;
    };
    globalThis.__stgalAnimSpy = { orig, log };
});
const removeAnimSpy = () => page.evaluate(() => {
    const spy = globalThis.__stgalAnimSpy;
    if (!spy) return;
    Element.prototype.animate = spy.orig;
    delete globalThis.__stgalAnimSpy;
});
const animMark = () => page.evaluate(() => globalThis.__stgalAnimSpy.log.length);
/** mark 之后挂上的脚本动画，按演员、部位计数（不论是否已播完） */
const motionsSince = (mark) => page.evaluate((mark) => {
    const out = {};
    for (const { actor, kind } of globalThis.__stgalAnimSpy.log.slice(mark)) {
        if (actor === null) continue;
        const m = (out[actor] ??= { img: 0, host: 0, leave: 0, ghost: 0, other: 0 });
        m[kind]++;
    }
    return out;
}, mark);
/** 等 mark 之后至少 min 个「某演员某部位」的动画真正开始；超时不抛，由后面的断言报失败 */
const waitMotion = (mark, actor, kind, min = 1) => page.waitForFunction(({ mark, actor, kind, min }) =>
    globalThis.__stgalAnimSpy.log.slice(mark).filter((r) => r.actor === actor && r.kind === kind && !r.anim.pending).length >= min,
{ mark, actor, kind, min }, { timeout: 3000 }).then(() => true).catch(() => false);
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);

let original = null;
let cardName = '';
let packImported = false;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1200);
    original = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        const chatId = String(ctx.getCurrentChatId?.() ?? '');
        const s = ctx.extensionSettings.stgal ?? {};
        return {
            chatId,
            sprite: s.sprite ? JSON.stringify(s.sprite) : null,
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
    // 总开关关着时先打开（同 verify-playback），收尾时恢复
    if (!original.enabled) { await setEnabled(true); await sleep(1500); }

    // 1. 设置分区与默认档位（默认值本身由单测覆盖；这里设置对象是页面里共用的引用，不能删字段，走面板切到轻量档）
    const fresh = original.sprite === null;
    await openSettings(page, 'assets');
    await page.setInputFiles('#stgal-settings [data-stgal="file"]', { name: 'sprites-pack.zip', mimeType: 'application/zip', buffer: buildPack(cardName) });
    packImported = await page.waitForFunction((n) => document.querySelector('#stgal-settings [data-stgal="packs"]')?.textContent?.includes(n), cardName, { timeout: 8000 }).then(() => true).catch(() => false);
    check('测试图包导入', packImported);
    await closeSettings(page);
    await page.evaluate(({ tag, mes, chatId }) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
        localStorage.setItem('stgal.playback', JSON.stringify({ typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' }));
        ctx.chat.push({ name: 'test', is_user: false, is_system: false, extra: { stgalTest: tag }, mes });
        return ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
    }, { tag: TAG, mes: MES, chatId: original.chatId });
    await sleep(800);

    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
    await sleep(400);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 10000 });
    await layout('adv');
    await sleep(600);
    await openSettings(page, 'stage');
    const panel = await page.evaluate(() => {
        const tabs = [...document.querySelectorAll('#stgal-settings [data-stgal-set-tab]')].map((b) => b.getAttribute('data-stgal-set-tab'));
        const sel = document.querySelector('#stgal-settings [data-stgal-stage="preset"]');
        return {
            tabs: tabs.join(','),
            preset: sel?.value ?? null,
            motion: [...document.querySelectorAll('#stgal-settings [data-stgal-sprite-motion]')].length,
            words: [...document.querySelectorAll('#stgal-settings [data-stgal-sprite-words]')].length,
        };
    });
    check('设置浮层有「演出」分区（第 3 个）', panel.tabs === 'look,play,stage,toolbar,draw,assets,modules,data', panel.tabs);
    check(fresh ? '默认轻量档；6 项立绘活动、9 张词表' : '有档位下拉框；6 项立绘活动、9 张词表',
        (!fresh || panel.preset === 'light') && Boolean(panel.preset) && panel.motion === 6 && panel.words === 9, JSON.stringify(panel));
    await closeSettings(page);
    await pick('stage', 'data-stgal-stage="preset"', 'light');

    await installAnimSpy();

    // 2–4. 第 4 页（阿玲说，不点名）
    await sleep(500);
    check('打开时停在最新一页', (await text()).includes('我也来了'), await text());
    await key('ArrowLeft', 900);
    let c = await cast();
    const xue = c['小雪'];
    const ling = c['阿玲'];
    check('两人都有立绘', Boolean(xue && ling), Object.keys(c).join(','));
    check('说话人亮度 1', ling?.tier === 'speaker' && /brightness\(1\)/.test(ling.filter), JSON.stringify(ling && { t: ling.tier, f: ling.filter }));
    check('陪衬亮度 0.72', xue?.tier === 'cast' && /brightness\(0\.72\)/.test(xue.filter), JSON.stringify(xue && { t: xue.tier, f: xue.filter }));
    check('说话人呼吸 4.6s', ling?.anim === 'igs-sd-breathe 4.6s', ling?.anim);
    const castDur = parseFloat(String(xue?.anim).split(' ')[1]);
    check('陪衬呼吸按名字错开（4.8～5.8s）', String(xue?.anim).startsWith('igs-sd-breathe') && castDur >= 4.8 && castDur <= 5.8, xue?.anim);
    const lean = ling?.seat === 'right' ? '0.8deg' : '-0.8deg';
    check('陪衬朝说话人微倾', xue?.rotate === lean && (ling?.rotate === '0deg' || ling?.rotate === 'none'), `${xue?.rotate} / ${ling?.rotate}`);
    check('贴脚：扫出底部 20% 透明边', xue?.feet === '0.2' && ling?.feet === '0.2', `${xue?.feet} / ${ling?.feet}`);
    check('贴脚：实色部分落到席位底边（±3px）', Math.abs(xue?.footGap ?? 99) <= 3 && Math.abs(ling?.footGap ?? 99) <= 3, `${xue?.footGap} / ${ling?.footGap}`);
    await shot('adv-wide.png');

    // 回到 p1（小雪单独说）再逐页往后：入场、轻弹、点名（从没读过的状态读起）
    await freshFloor();
    check('退到 p1', (await text()).includes('你来啦'), await text());
    const beforeP2 = await cast();
    let mark = await animMark();
    await key('ArrowRight', 0);
    const lingEntered = !beforeP2['阿玲'];
    if (lingEntered) await waitMotion(mark, '阿玲', 'host');
    c = await cast();
    check('p2：被点名的陪衬（别名「雪酱」）亮度 0.86', c['小雪']?.tier === 'called', c['小雪']?.tier);
    if (lingEntered) {
        const m = (await motionsSince(mark))['阿玲'];
        check('p2：阿玲刚上场，席位有入场动画、不轻弹', m?.host > 0 && m?.img === 0, JSON.stringify(m ?? null));
    } else {
        check('p2：阿玲已在台上（跳过入场检查）', true);
    }
    await sleep(500);
    c = await cast();
    check('p2：点名亮度过渡完成后为 brightness(0.86)', /brightness\(0\.86\)/.test(c['小雪']?.filter ?? ''), c['小雪']?.filter);
    mark = await animMark();
    await key('ArrowRight', 60);
    await waitMotion(mark, '小雪', 'img');
    c = await cast();
    let m = (await motionsSince(mark))['小雪'];
    check('p3（轻量档）：说话人台词页轻弹、无情绪动作', m?.img > 0 && !c['小雪']?.action, JSON.stringify({ motions: m ?? null, action: c['小雪']?.action }));

    // 入退场：p4 → p5 小美上场，替掉更久没说话的小雪
    await key('ArrowRight', 500);
    mark = await animMark();
    await key('ArrowRight', 60);
    await waitMotion(mark, '小美', 'host', 2);
    await waitMotion(mark, '小雪', 'leave', 2);
    const moved = await motionsSince(mark);
    const io = {
        enter: moved['小美']?.host ?? 0, enterImg: moved['小美']?.img ?? 0, leave: moved['小雪']?.leave ?? 0,
        stillActor: await page.evaluate(() => Boolean(document.querySelector('#stgal-root .stgal-adv-sprite[data-stgal-actor="小雪"]'))),
    };
    check('入场：小美席位有入场动画；刚上场不轻弹', io.enter >= 2 && io.enterImg <= 0, JSON.stringify(io));
    check('退场：小雪淡出中，且不再算台上的人', io.leave >= 2 && !io.stillActor, JSON.stringify(io));
    await shot('adv-enter.png');
    await sleep(600);
    const gone = await page.evaluate(() => !document.querySelector('#stgal-root [data-stgal-leaving]'));
    check('退场结束后移除', gone);
    await key('ArrowLeft', 600);
    await key('ArrowLeft', 600);

    // 6. 推荐档：情绪动作
    await pick('stage', 'data-stgal-stage="preset"', 'recommended');
    await freshFloor();
    await key('ArrowRight', 400);
    mark = await animMark();
    await key('ArrowRight', 80);
    await waitMotion(mark, '小雪', 'img');
    c = await cast();
    m = (await motionsSince(mark))['小雪'];
    check('推荐档 p3：害羞 → sway（打在图上）', c['小雪']?.action === 'sway' && m?.img > 0, JSON.stringify({ a: c['小雪']?.action, motions: m ?? null }));
    await shot('adv-action.png');
    await layout('nvl'); await sleep(300); await layout('adv'); await sleep(300);
    c = await cast();
    check('换布局回来不重播动作', !c['小雪']?.action && c['小雪']?.scripted === 0, JSON.stringify({ a: c['小雪']?.action, n: c['小雪']?.scripted }));

    // 全开档：换表情交叉淡化（p2 喜悦 → p3 害羞）
    await pick('stage', 'data-stgal-stage="preset"', 'full');
    await key('ArrowLeft', 400);
    mark = await animMark();
    await key('ArrowRight', 60);
    await waitMotion(mark, '小雪', 'ghost');
    m = (await motionsSince(mark))['小雪'];
    check('全开档：换表情出交叉淡化', m?.ghost > 0, JSON.stringify(m ?? null));
    await sleep(400);
    c = await cast();
    check('淡化结束后旧图移除', c['小雪']?.ghost === false);

    // 7. 减少动态效果
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await key('ArrowLeft', 300);
    await key('ArrowRight', 60);
    c = await cast();
    check('减少动态效果：不呼吸、不倾斜、翻页不播动作', c['小雪']?.anim.startsWith('none') && (c['阿玲']?.rotate === 'none') && c['小雪']?.scripted === 0 && !c['小雪']?.action,
        JSON.stringify({ anim: c['小雪']?.anim, rot: c['阿玲']?.rotate, n: c['小雪']?.scripted, a: c['小雪']?.action }));
    await page.emulateMedia({ reducedMotion: 'no-preference' });

    // 窄屏截图
    if (!isTT) {
        await page.setViewportSize({ width: 390, height: 844 });
        await sleep(600);
        await shot('adv-390.png');
        c = await cast();
        check('390px：两人都在、贴脚仍对齐（±3px）', Object.keys(c).length === 2 && Object.values(c).every((x) => Math.abs(x.footGap ?? 99) <= 3), JSON.stringify(Object.values(c).map((x) => x.footGap)));
        await page.setViewportSize({ width: 1280, height: 800 });
        await sleep(400);
    }

    // 8. NVL
    await layout('nvl');
    await sleep(500);
    c = await cast('nvl');
    check('NVL：同样分级（p3 小雪说话、阿玲陪衬）', c['小雪']?.tier === 'speaker' && c['阿玲']?.tier === 'cast' && /brightness\(0\.72\)/.test(c['阿玲']?.filter ?? ''), JSON.stringify({ x: c['小雪']?.tier, l: c['阿玲']?.tier, f: c['阿玲']?.filter }));
    check('NVL：贴脚', c['小雪']?.feet === '0.2', c['小雪']?.feet);
    await shot('nvl.png');
    await layout('adv');
    await sleep(300);

    // 恐怖皮肤：filter 链带亮度档
    await pick('look', 'data-stgal-theme="skin"', 'horror-monitor');
    await sleep(500);
    c = await cast();
    check('恐怖皮肤（断帧监控）：陪衬 filter 链含亮度档', /brightness\(0\.72\)/.test(c['阿玲']?.filter ?? ''), c['阿玲']?.filter);
    await shot('horror-monitor.png');
    await pick('look', 'data-stgal-theme="skin"', original.skin);
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await page.emulateMedia({ reducedMotion: 'no-preference' }).catch(() => {});
        await removeAnimSpy().catch(() => {});
        await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))).catch(() => {});
        await sleep(400);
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
                s.layout = o.layout;
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
                if (o.playback === null) localStorage.removeItem('stgal.playback'); else localStorage.setItem('stgal.playback', o.playback);
            }, { tag: TAG, o: original });
            const left = await page.evaluate((tag) => globalThis.SillyTavern.getContext().chat.filter((m) => m?.extra?.stgalTest === tag).length, TAG).catch(() => -1);
            check('已删除测试楼、测试图包，恢复立绘设置 / 皮肤 / 播放设置 / 进度', left === 0, String(left));
            if (!original.enabled) await setEnabled(false).catch(() => {});
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|sprite/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await session.close();
}

console.log(checker.ok ? `\n=== 立绘 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
