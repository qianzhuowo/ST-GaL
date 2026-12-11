// P9 按时段调色真实验证（ST / tt）：node scripts/verify-grade.mjs [--tt]
// 测试楼（extra.stgalTest = 'grade'）留在聊天里下次复用；收尾只恢复总开关、布局、皮肤、阅读进度、演出 / 播放设置，并删掉测试图包。
// 检查：
// 1. 档位：轻量不调色；推荐开调色；全部关闭时背景、立绘都没有调色；
// 2. 清晨 / 黄昏 / 夜晚 / 深夜：背景 filter 与叠层（正片叠底）、立绘 filter 链 = 亮度档 + 环境调色（说话人、陪衬各自的档）；
// 3. 室内深夜减半；时段底图（图包 times 层命中）不再叠时段；认不出的时间不调色；「放学后」归黄昏；
// 4. 背景转场期间残影用旧图自己的调色、新图用新的；
// 5. 减少动态效果：调色照常，只去掉过渡；NVL、纵向阅读（只有背景）都生效；
// 6. 舞台 390 宽：叠层改普通叠色；亮色皮肤截图。
// 截图到 scripts/.out/grade/：dawn.png、dusk.png、night.png、midnight.png、light.png、narrow-390.png。
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { openSession, createChecker, isTT, openSettings, closeSettings, isolateHostHiding, useWindowMode } from './lib/session.mjs';
import { zipStore } from './lib/zip-store.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const OUT = new URL('./.out/grade/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

// ===== 测试图包：三个场景（车站带「夜」时段底图）+ 两个角色 =====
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
/** 背景：上浅下深的渐变加格子（看得出调色）；立绘：人形轮廓 */
function png(kind, [r, g, b], w, h) {
    const raw = Buffer.alloc((w * 4 + 1) * h);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const o = y * (w * 4 + 1) + 1 + x * 4;
            let k = 1; let a = 255;
            if (kind === 'bg') k = (1.15 - (y / h) * 0.4) * (((x >> 5) + (y >> 5)) % 2 ? 1 : 0.88);
            else {
                const half = 50 + (y / h) * 60;
                a = Math.abs(x - w / 2) < half || (y < 140 && Math.hypot(x - w / 2, y - 80) < 60) ? 255 : 0;
            }
            raw[o] = Math.min(255, r * k); raw[o + 1] = Math.min(255, g * k); raw[o + 2] = Math.min(255, b * k); raw[o + 3] = a;
        }
    }
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const IMAGES = [
    ['sky', 'bg', [150, 200, 235]], ['room', 'bg', [225, 205, 170]], ['station', 'bg', [190, 190, 200]], ['stationNight', 'bg', [40, 50, 90]],
    ['xue', 'sp', [235, 170, 185]], ['ling', 'sp', [160, 190, 235]],
];
function buildPack(cardName) {
    const ref = (id) => `igs-gen:${id}`;
    const manifest = {
        format: 'igs-character-card', version: 1, characterName: cardName,
        library: {
            characters: { 小雪: { 平和: ref('xue') }, 阿玲: { 平和: ref('ling') } },
            scenes: { 天台: ref('sky'), 教室: ref('room'), 车站: { url: ref('station'), times: { 夜: ref('stationNight') } } },
        },
        images: Object.fromEntries(IMAGES.map(([id], i) => [id, { id, files: { dataUrl: { name: `images/${i}-${id}-dataUrl.png`, mime: 'image/png' } } }])),
    };
    return Buffer.from(zipStore([
        { name: 'pack.json', bytes: Buffer.from(JSON.stringify(manifest)) },
        ...IMAGES.map(([id, kind, color], i) => ({ name: `images/${i}-${id}-dataUrl.png`, bytes: kind === 'bg' ? png('bg', color, 320, 180) : png('sp', color, 240, 600) })),
    ]));
}

const TAG = 'grade';
const say = (who, text) => `[igs-char:${who}|平和|${text}]`;
// 天气一律写「如常」（认不出 = 不调天气）：空着会继承聊天前面楼层的天气
// p1 天台清晨（小雪）、p2 阿玲开口（两人）、p3 黄昏、p4 夜晚、p5 深夜、p6 教室深夜（换图 + 室内）、p7 车站夜（时段底图）、
// p8 教室「不久之后」（认不出）、p9 天台放学后（黄昏）
const MES = [
    '[igs-scene:天台|清晨|如常]', say('小雪', '第1页：早上好。'),
    say('阿玲', '第2页：早啊。'),
    '[igs-scene:|黄昏|]', say('小雪', '第3页：太阳要落了。'),
    '[igs-scene:|夜晚|]', say('阿玲', '第4页：天黑了。'),
    '[igs-scene:|深夜|]', say('小雪', '第5页：好晚了。'),
    '[igs-scene:教室|深夜|]', say('阿玲', '第6页：回教室吧。'),
    '[igs-scene:车站|夜|]', say('小雪', '第7页：车站。'),
    '[igs-scene:教室|不久之后|]', say('阿玲', '第8页：过了一会儿。'),
    '[igs-scene:天台|放学后|]', say('小雪', '第9页：放学了。'),
].join('\n');
const FLOORS = [{ mes: MES }];

let cdp = null;
const cdpSession = async () => (cdp ??= await page.context().newCDPSession(page));
const shot = async (name) => {
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    const c = await cdpSession();
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await c.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
const text = () => page.evaluate(() => (document.querySelector('#stgal-root .igs-dialog-layer .igs-text')
    ?? document.querySelector('#stgal-root .stgal-nvl-entry-current .stgal-nvl-text'))?.textContent ?? '');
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
const pageNo = async () => Number(/第(\d+)页/.exec(await text())?.[1] ?? 0);
const goPage = async (n) => {
    for (let i = 0; i < 14; i++) {
        const at = await pageNo();
        if (at === n) return true;
        if (!(await key(at < n ? 'Space' : 'ArrowLeft'))) return false;
    }
    return false;
};
const pick = async (tab, attr, value) => {
    await openSettings(page, tab);
    await page.evaluate(({ attr, value }) => {
        const el = document.querySelector(`#stgal-settings [${attr}]`);
        if (!el) return;
        if (el.type === 'checkbox') el.checked = value; else el.value = value;
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }, { attr, value });
    await closeSettings(page);
};
const layout = async (kind) => {
    await page.evaluate((k) => document.querySelector(`#stgal-root [data-stgal-layout="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), kind);
    await page.waitForSelector(`#stgal-root .stgal-${kind}`, { timeout: 5000 });
};
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
/** 舞台里的 CSS 过渡（调色 1.4s、亮度 260ms）都结束 */
const still = () => page.waitForFunction(() => {
    const els = document.querySelectorAll('#stgal-root .stgal-bg-img, #stgal-root [data-stgal-actor]');
    return [...els].every((el) => !el.getAnimations().some((a) => a instanceof CSSTransition)) && !document.querySelector('#stgal-root .stgal-bg-ghost');
}, null, { timeout: 6000 }).then(() => true).catch(() => false);
/** 本脚本测试楼里的角色。测试楼第一页是「天台」，前一个脚本（如 verify-reader）的楼若也停在天台，
 *  地点没变就不清台，别人的角色（小美）会留在舞台上；立绘断言只看自己测试楼的在场角色 */
const OWN_CAST = ['小雪', '阿玲'];
/** 当前画面：背景（当前图）调色、叠层、立绘 filter（只取本测试楼的角色） */
const view = () => page.evaluate((own) => {
    const bgOf = (el) => {
        if (!el) return null;
        const after = getComputedStyle(el, '::after');
        return {
            grade: el.getAttribute('data-stgal-grade'),
            filter: getComputedStyle(el).filter,
            layer: after.content === 'none' ? null : after.backgroundImage,
            blend: after.mixBlendMode,
        };
    };
    const bg = bgOf(document.querySelector('#stgal-root .stgal-bg-img:not(.stgal-bg-ghost):not(.stgal-bg-stripe)'));
    const ghostEl = document.querySelector('#stgal-root .stgal-bg-ghost');
    const sprites = Object.fromEntries([...document.querySelectorAll('#stgal-root [data-stgal-actor]')].filter((el) => own.includes(el.getAttribute('data-stgal-actor'))).map((el) => [
        el.getAttribute('data-stgal-actor'), { tier: el.getAttribute('data-igs-tier'), filter: getComputedStyle(el).filter },
    ]));
    return { bg, ghost: bgOf(ghostEl), sprites };
}, OWN_CAST);
const TIER = { speaker: 'brightness(1) saturate(1)', called: 'brightness(0.86) saturate(0.9)', cast: 'brightness(0.72) saturate(0.8)' };
/** 立绘 filter = 亮度档开头、后面跟环境调色（contrast / saturate / brightness 各一次） */
const graded = (s) => Boolean(s) && s.filter.startsWith(TIER[s.tier]) && /contrast\([\d.]+\) saturate\([\d.]+\) brightness\([\d.]+\)$/.test(s.filter);
const plain = (s) => Boolean(s) && s.filter === TIER[s.tier];
const num = (filter, fn) => Number(new RegExp(`${fn}\\(([\\d.]+)\\)`).exec(filter ?? '')?.[1] ?? NaN);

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
    restoreHiding = await isolateHostHiding(page);
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);

    await openSettings(page, 'assets');
    const hasPack = await page.evaluate((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)), cardName);
    if (hasPack) {
        check(`角色卡「${cardName}」已有图包：为免覆盖不导入测试图包`, false);
    } else {
        await page.setInputFiles('#stgal-settings [data-stgal="file"]', { name: 'grade-pack.zip', mimeType: 'application/zip', buffer: buildPack(cardName) });
        packImported = await page.waitForFunction((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)), cardName, { timeout: 8000 }).then(() => true).catch(() => false);
        check('测试图包导入', packImported);
    }
    await closeSettings(page);

    await page.evaluate(({ chatId }) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
        localStorage.setItem('stgal.playback', JSON.stringify({ typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' }));
    }, { chatId: original.chatId });

    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });
    await layout('adv');
    // 断言按不带自己滤镜的默认皮肤写（恐怖类皮肤会在同一条 filter 链后面再接自己的滤镜）；收尾恢复用户的皮肤
    await pick('look', 'data-stgal-theme="skin"', 'gradient-veil');
    await pick('stage', 'data-stgal-stage="preset"', 'light');
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-resume="latest"]')?.click());
    await page.waitForFunction(() => /第9页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus({ preventScroll: true }));
    check('打开时停在测试楼最后一页', (await pageNo()) === 9, await text());

    // ===== 档位：轻量不调色 =====
    await goPage(4);
    await still();
    let v = await view();
    check('轻量档：夜晚也不调色（背景没有调色标记，立绘只有亮度档）', v.bg && v.bg.grade === null && v.bg.layer === null && Object.values(v.sprites).every(plain), JSON.stringify(v));

    // ===== 推荐档：开调色 =====
    await pick('stage', 'data-stgal-stage="preset"', 'recommended');
    await goPage(1);
    await still();
    v = await view();
    check('推荐档 · 清晨：背景有正片叠底叠层与滤镜', /^dawn\|/.test(v.bg?.grade ?? '') && v.bg.blend === 'multiply' && /linear-gradient/.test(v.bg.layer ?? '') && /contrast\(0\.96\)/.test(v.bg.filter), JSON.stringify(v.bg));
    check('清晨：立绘 filter 链 = 亮度档 + 环境调色', graded(v.sprites['小雪']), JSON.stringify(v.sprites));
    await shot('dawn.png');

    await goPage(2);
    await still();
    v = await view();
    check('两人：说话人与陪衬各自的亮度档在前、同一份环境调色在后', v.sprites['阿玲']?.tier === 'speaker' && v.sprites['小雪']?.tier === 'cast'
        && graded(v.sprites['阿玲']) && graded(v.sprites['小雪'])
        && v.sprites['阿玲'].filter.slice(TIER.speaker.length) === v.sprites['小雪'].filter.slice(TIER.cast.length), JSON.stringify(v.sprites));

    await goPage(3);
    await still();
    v = await view();
    check('黄昏：饱和提高、亮度压低', /^dusk\|/.test(v.bg?.grade ?? '') && num(v.bg.filter, 'saturate') > 1 && num(v.bg.filter, 'brightness') < 1, JSON.stringify(v.bg));
    await shot('dusk.png');

    await goPage(4);
    await still();
    v = await view();
    const nightBgB = num(v.bg?.filter, 'brightness');
    check('夜晚：背景 0.96 / 0.72 / 0.86（同旧版中档）', /^night\|/.test(v.bg?.grade ?? '') && /contrast\(0\.96\) saturate\(0\.72\) brightness\(0\.86\)/.test(v.bg.filter), JSON.stringify(v.bg));
    const spriteB = num(v.sprites['阿玲']?.filter.slice(TIER.speaker.length), 'brightness');
    check('夜晚：立绘压暗幅度小于背景（0.55）', spriteB > nightBgB && spriteB < 1, `${spriteB} vs ${nightBgB}`);
    await shot('night.png');

    await goPage(5);
    await still();
    v = await view();
    const outMid = num(v.bg?.filter, 'brightness');
    check('深夜（室外）：比夜晚更暗', /^midnight\|.*\|out\|/.test(v.bg?.grade ?? '') && outMid < nightBgB, JSON.stringify(v.bg));
    await shot('midnight.png');

    // ===== 转场期间：慢速淡入，残影用旧图（室外深夜），新图用新的（室内深夜） =====
    await pick('stage', 'data-stgal-scene="speed"', 'slow');
    await key('Space');
    const during = await page.waitForFunction(() => Boolean(document.querySelector('#stgal-root .stgal-bg-ghost')), null, { timeout: 3000 }).then(() => true).catch(() => false);
    v = await view();
    check('转场中：残影保留旧图的调色（室外深夜），新图用室内深夜', during && /^midnight\|.*\|out\|/.test(v.ghost?.grade ?? '') && /^midnight\|.*\|in\|/.test(v.bg?.grade ?? ''), JSON.stringify({ during, ghost: v.ghost?.grade, bg: v.bg?.grade }));
    await still();
    v = await view();
    const inMid = num(v.bg?.filter, 'brightness');
    check('室内深夜：亮度偏差减半', Math.abs((1 - inMid) - (1 - outMid) / 2) < 0.01, `${inMid} vs ${outMid}`);
    await pick('stage', 'data-stgal-scene="speed"', 'medium');

    await goPage(7);
    await still();
    v = await view();
    check('时段底图（车站 · 夜）：不再叠时段调色', v.bg && v.bg.grade === '' && v.bg.filter === 'none' && plain(v.sprites['小雪']), JSON.stringify(v));
    await goPage(8);
    await still();
    v = await view();
    check('认不出的时间（不久之后）：不调色', v.bg && v.bg.grade === '' && v.bg.filter === 'none' && Object.values(v.sprites).every(plain), JSON.stringify(v));
    await goPage(9);
    await still();
    v = await view();
    check('「放学后」归黄昏', /^dusk\|/.test(v.bg?.grade ?? ''), v.bg?.grade);

    // ===== 减少动态效果：调色照常，只去掉过渡 =====
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await goPage(4);
    v = await view();
    const tr = await page.evaluate(() => getComputedStyle(document.querySelector('#stgal-root .stgal-bg-img')).transitionDuration);
    check('减少动态效果：调色照常、没有过渡', /^night\|/.test(v.bg?.grade ?? '') && /brightness\(0\.86\)/.test(v.bg.filter) && /^0s/.test(tr), `${v.bg?.grade} ${tr}`);
    await page.emulateMedia({ reducedMotion: 'no-preference' });

    // ===== NVL、纵向 =====
    await layout('nvl');
    await still();
    v = await view();
    check('NVL：背景与立绘都调色', /^night\|/.test(v.bg?.grade ?? '') && Object.values(v.sprites).length > 0 && Object.values(v.sprites).every(graded), JSON.stringify(v));
    await layout('log');
    await still();
    v = await view();
    check('纵向阅读：背景调色、没有立绘', /^night\|/.test(v.bg?.grade ?? '') && /brightness\(0\.86\)/.test(v.bg.filter) && Object.keys(v.sprites).length === 0, JSON.stringify(v));
    await layout('adv');
    await goPage(4);

    // ===== 390 宽：普通叠色 =====
    const c = await cdpSession();
    const narrowOk = await c.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false }).then(() => true).catch(() => false);
    if (narrowOk) {
        await page.waitForFunction(() => innerWidth === 390, null, { timeout: 4000 }).catch(() => {});
        await still();
        v = await view();
        const stageW = await page.evaluate(() => document.querySelector('#stgal-root .stgal-stage').clientWidth);
        check('390：舞台窄时叠层改普通叠色（不用正片叠底），滤镜照常', stageW <= 640 && v.bg?.blend === 'normal' && /rgba\(/.test(v.bg.layer ?? '') && /brightness\(0\.86\)/.test(v.bg.filter),
            JSON.stringify({ stageW, bg: v.bg }));
        await shot('narrow-390.png');
        await c.send('Emulation.clearDeviceMetricsOverride');
        await page.waitForFunction(() => innerWidth > 390, null, { timeout: 4000 }).catch(() => {});
    } else {
        check('390：设备尺寸覆盖不可用', false);
    }

    // ===== 亮色皮肤 =====
    await pick('look', 'data-stgal-theme="skin"', 'day-minimal');
    await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-igs-dialog-skin') === 'day-minimal', null, { timeout: 5000 }).catch(() => {});
    await goPage(3);
    await still();
    v = await view();
    check('亮色皮肤（日间简约）：调色照常', /^dusk\|/.test(v.bg?.grade ?? '') && Object.values(v.sprites).every(graded), v.bg?.grade);
    await shot('light.png');
    await pick('look', 'data-stgal-theme="skin"', 'gradient-veil');

    // ===== 全部关闭：没有调色 =====
    await pick('stage', 'data-stgal-stage="preset"', 'off');
    await goPage(4);
    await still();
    v = await view();
    check('全部关闭：背景没有调色标记与叠层，立绘只有亮度档', v.bg && v.bg.grade === null && v.bg.layer === null && Object.values(v.sprites).every(plain), JSON.stringify(v));
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await page.emulateMedia({ reducedMotion: 'no-preference' }).catch(() => {});
        if (cdp) await cdp.send('Emulation.clearDeviceMetricsOverride').catch(() => {});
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
            await pick('look', 'data-stgal-theme="skin"', original.skin).catch(() => {});
            await page.evaluate(async (o) => {
                const ctx = globalThis.SillyTavern.getContext();
                const s = ctx.extensionSettings.stgal;
                if (o.sprite !== null) s.sprite = JSON.parse(o.sprite);
                if (o.scene !== null) s.scene = JSON.parse(o.scene); else delete s.scene;
                s.layout = o.layout;
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                await ctx.saveMetadata?.();
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
                if (o.playback === null) localStorage.removeItem('stgal.playback'); else localStorage.setItem('stgal.playback', o.playback);
            }, original);
            await restoreHiding?.();
            if (!original.enabled) await setEnabled(false).catch(() => {});
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里，已恢复总开关 / 布局 / 进度 / 设置，删掉测试图包', kept.ok, JSON.stringify(kept));
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|grade|sprite/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await restoreWindow();
    await session.close();
}

console.log(checker.ok ? `\n=== 调色 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
