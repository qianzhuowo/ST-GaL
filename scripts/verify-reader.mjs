// P8 纵向阅读 + 窗口模式真实验证（ST / tt）：node scripts/verify-reader.mjs [--tt]
// 测试楼（extra.stgalTest = 'reader'）留在聊天里下次复用（scripts/lib/test-floors.mjs 约定）；收尾不删测试楼，
// 只恢复总开关、布局、窗口设置、阅读进度、播放设置、皮肤、工具栏收起状态与本机浮窗位置。开头把窗口设成全屏遮罩（前半段按舞台铺满写断言）。
// 检查：
// 1. 纵向阅读：从楼首按空格一次出一批（默认 4 页），换场景提前收批、插分隔线；没读过的不剧透；
// 2. 未读细线、点旧行跳回、往回跳时读过的行不消失；最新一楼的选项显示；背景照常画；
// 3. 每次出几页（设置）改成 1 立刻生效；底纱高度 / 浓度（默认 85% / 100%，改成 60% / 70%）；
// 4. 电脑浮窗 900×540 居中贴底、没有遮罩、拖顶栏移动、拖角改大小、重开记住位置大小；窄于 768 时同屏容量跟着变 2；
// 5. 窄屏浮窗 480×680；超出视口的记忆位置被拉回；
// 6. 亮色皮肤纵向阅读；390px 纵向阅读；390px 上窄屏自动纵向（用户选 ADV 不被改，变宽回到 ADV）；
// 7. 原生全屏（电脑浮窗与全屏遮罩各一次）：点按钮后 document.fullscreenElement 是 #stgal-root、舞台铺满，Esc 退出回到原位置大小，
//    Shift+回车进入、再点按钮退出；页面不能全屏时只查按钮不显示。
// 翻下一页用空格，不用 →（最后一页按 → 会让酒馆开始生成）。
// 截图到 scripts/.out/reader/：log-wide.png、log-390.png、window-pc.png、window-mobile.png、log-light.png。
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { openSession, createChecker, isTT, openSettings, closeSettings, isolateHostHiding } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';
import { zipStore } from './lib/zip-store.mjs';

const OUT = new URL('./.out/reader/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const sleep = (ms) => page.waitForTimeout(ms);

const TAG = 'reader';
const say = (who, text, mood = '平和') => `[igs-char:${who}|${mood}|${text}]`;
// 楼 1：教室 6 句（4 + 2 两批）→ 换天台 2 句；楼 2（用户）；楼 3：小雪两句（平和 → 生气：换了情绪组另起一组），带选项
const FLOORS = [
    { mes: ['[igs-scene:教室|放学后|晴]', say('小雪', '甲一'), say('小雪', '甲二'), say('阿玲', '甲三'), '甲四：风吹进来。', say('小美', '甲五'), say('小雪', '甲六'),
        '[igs-scene:天台|黄昏|晴]', say('阿玲', '乙一'), say('小美', '乙二')].join('\n') },
    { mes: '我们走吧', user: true },
    { mes: [say('小雪', '丙一'), say('小雪', '丙二', '生气'), '[igs-choice:去小卖部|回教室]'].join('\n') },
];
/** P11 七项的默认值（同旧版 log-reader-settings.js） */
const P11_DEFAULTS = { userAvatar: true, userSide: 'same', avatarStyle: 'card', chip: true, moodSize: 'm', scrubber: false, edge: 'normal' };

// 测试图包：小雪一张立绘（透明底上一个头 + 身子），用来看圆角方 / 圆形 / 破框头像的差别；收尾删掉
function crc32(bytes) {
    let c = ~0;
    for (const b of bytes) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
    return ~c >>> 0;
}
function pngChunk(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
    return Buffer.concat([len, body, crc]);
}
function figurePng(w = 240, h = 600) {
    const raw = Buffer.alloc((w * 4 + 1) * h);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const o = y * (w * 4 + 1) + 1 + x * 4;
            const head = (x - 120) ** 2 + (y - 70) ** 2 <= 30 ** 2;
            const hair = head && y < 62;
            const body = y >= 104 && Math.abs(x - 120) <= 30 + (y - 104) * 0.5;
            if (!head && !body) continue;
            const [r, g, b] = hair ? [70, 50, 60] : head ? [250, 214, 190] : [230, 120, 140];
            raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = 255;
        }
    }
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pngChunk('IHDR', ihdr), pngChunk('IDAT', deflateSync(raw)), pngChunk('IEND', Buffer.alloc(0))]);
}
function buildPack(cardName) {
    const manifest = {
        format: 'igs-character-card', version: 1, characterName: cardName,
        library: { characters: { 小雪: { 平和: 'igs-gen:snow' } }, scenes: {} },
        images: { snow: { id: 'snow', files: { dataUrl: { name: 'images/0-snow-dataUrl.png', mime: 'image/png' } } } },
    };
    return Buffer.from(zipStore([{ name: 'pack.json', bytes: Buffer.from(JSON.stringify(manifest)) }, { name: 'images/0-snow-dataUrl.png', bytes: figurePng() }]));
}

let cdp = null;
const cdpOf = async () => (cdp ??= await page.context().newCDPSession(page));
const shot = async (name) => {
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    const c = await cdpOf();
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await c.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
/** 纵向列表的行：文本、是否新出、未读、是否当前、前面的分隔线 */
const rows = () => page.evaluate(() => [...document.querySelectorAll('#stgal-root .stgal-log-row')].map((el) => ({
    text: el.querySelector('.stgal-log-text')?.textContent?.replace(/：.*/, '') ?? '',
    fresh: el.classList.contains('stgal-log-row-new'),
    unread: el.classList.contains('stgal-log-row-unread'),
    current: el.classList.contains('stgal-log-row-current'),
    step: Number(el.getAttribute('data-stgal-step')),
})));
const texts = (r) => r.map((x) => x.text).join(',');
const scenes = () => page.evaluate(() => [...document.querySelectorAll('#stgal-root .stgal-log-scene')].map((e) => e.textContent.trim()));
const currentText = () => page.evaluate(() => document.querySelector('#stgal-root .stgal-log-row-current .stgal-log-text')?.textContent ?? '');
/** 空格：等当前行变了再继续（tt 首次加载会丢键，没变就重按） */
const space = async () => {
    const before = await currentText();
    // 焦点放回演出：酒馆重载聊天后会把焦点放回输入框（1.19.0），焦点在酒馆里时快捷键归酒馆
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus({ preventScroll: true }));
    for (let i = 0; i < 2; i++) {
        await page.keyboard.press('Space');
        const ok = await page.waitForFunction((t) => (document.querySelector('#stgal-root .stgal-log-row-current .stgal-log-text')?.textContent ?? '') !== t, before, { timeout: 1500 })
            .then(() => true).catch(() => false);
        if (ok) return true;
    }
    return false;
};
const layout = async (kind) => {
    await page.evaluate((k) => document.querySelector(`#stgal-root [data-stgal-layout="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), kind);
    await page.waitForSelector(`#stgal-root .stgal-${kind}`, { timeout: 5000 });
};
const pick = async (tab, attr, value) => {
    await openSettings(page, tab);
    const found = await page.evaluate(({ attr, value }) => {
        const el = document.querySelector(`#stgal-settings [${attr}]`);
        if (!el) return false;
        el.value = value;
        el.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
    }, { attr, value });
    await closeSettings(page);
    return found;
};
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
const openReader = async () => {
    await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 });
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    // 浮窗时遮罩层是 0×0（只有舞台可见），等「挂上」而不是「可见」
    await page.waitForSelector('#stgal-root .stgal-overlay .stgal-stage', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus({ preventScroll: true }));
};
const closeReader = async () => {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
};
const stageBox = () => page.evaluate(() => {
    const st = document.querySelector('#stgal-root .stgal-stage');
    const ov = document.querySelector('#stgal-root .stgal-overlay');
    const b = st.getBoundingClientRect();
    return { left: Math.round(b.left), top: Math.round(b.top), width: Math.round(b.width), height: Math.round(b.height),
        vw: innerWidth, vh: innerHeight, window: ov.getAttribute('data-stgal-window'), overlayBg: getComputedStyle(ov).backgroundColor,
        overlayW: ov.getBoundingClientRect().width, handles: document.querySelectorAll('#stgal-root .stgal-resize-handle').length,
        inlineTop: st.style.top, sy: Math.round(scrollY), vv: [Math.round(visualViewport.offsetTop), Math.round(visualViewport.height)] };
});
/** 按住某点拖到另一点（指针事件，鼠标） */
const drag = async (sel, dx, dy) => {
    const b = await page.locator(sel).first().boundingBox();
    const x = b.x + Math.min(40, b.width / 2);
    const y = b.y + b.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    for (let i = 1; i <= 6; i++) await page.mouse.move(x + (dx * i) / 6, y + (dy * i) / 6);
    await page.mouse.up();
    await sleep(120);
};
/** 同屏容量：ADV 台上立绘数（三人说过话时宽舞台 3、窄舞台 2） */
const castCount = () => page.evaluate(() => document.querySelectorAll('#stgal-root .stgal-adv-sprite[data-stgal-actor]').length);
/** 设置浮层「窄屏自动纵向」勾选框 */
const toggleAutoLog = async (on) => {
    await openSettings(page, 'look');
    await page.evaluate((v) => {
        const box = document.querySelector('#stgal-settings [data-stgal-reader="autoLog"]');
        if (!box || box.checked === v) return;
        box.checked = v;
        box.dispatchEvent(new Event('change', { bubbles: true }));
    }, on);
    await closeSettings(page);
    await sleep(200);
};
const fsState = () => page.evaluate(() => ({
    el: document.fullscreenElement?.id ?? null,
    pressed: document.querySelector('#stgal-root [data-act="fullscreen"]')?.getAttribute('aria-pressed') ?? null,
    title: document.querySelector('#stgal-root [data-act="fullscreen"]')?.getAttribute('title') ?? null,
}));
/** 原生全屏：点工具栏按钮进入 → 全屏元素是 #stgal-root、按钮按下、舞台铺满；Esc 退出 → 回到 before；Shift+回车再进、再点按钮退出。
 *  页面不能全屏（fullscreenEnabled = false）时只查按钮不显示 */
async function fullscreenChecks(label, before) {
    const enabled = await page.evaluate(() => document.fullscreenEnabled === true);
    const btn = '#stgal-root [data-act="fullscreen"]';
    if (!enabled) {
        check(`${label}：页面不支持全屏（fullscreenEnabled=false），全屏按钮不显示`, await page.locator(btn).count() === 0);
        return;
    }
    await page.locator(btn).click();
    const entered = await page.waitForFunction(() => document.fullscreenElement?.id === 'stgal-root', null, { timeout: 4000 }).then(() => true).catch(() => false);
    await sleep(300);
    let s = await fsState();
    let b = await stageBox();
    check(`${label}：点「全屏」后 document.fullscreenElement 是演出根节点、按钮变「退出全屏」、舞台铺满、没有改大小的角`,
        entered && s.el === 'stgal-root' && s.pressed === 'true' && s.title === '退出全屏' && b.left === 0 && b.top === 0 && b.width === b.vw && b.height === b.vh && b.handles === 0,
        JSON.stringify({ s, b }));
    await page.keyboard.press('Escape');
    const left = await page.waitForFunction(() => !document.fullscreenElement, null, { timeout: 4000 }).then(() => true).catch(() => false);
    await sleep(300);
    s = await fsState();
    b = await stageBox();
    const same = ['left', 'top', 'width', 'height'].every((k) => Math.abs(b[k] - before[k]) <= 1);
    check(`${label}：Esc 退出全屏，按钮复原、舞台回到原位置大小、演出还开着`,
        left && s.el === null && s.pressed === 'false' && same && await page.locator('#stgal-root .stgal-stage').count() === 1, JSON.stringify({ s, before, b }));
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus({ preventScroll: true }));
    await page.keyboard.press('Shift+Enter');
    const byKey = await page.waitForFunction(() => document.fullscreenElement?.id === 'stgal-root', null, { timeout: 4000 }).then(() => true).catch(() => false);
    await page.locator(btn).click();
    const byBtn = await page.waitForFunction(() => !document.fullscreenElement, null, { timeout: 4000 }).then(() => true).catch(() => false);
    check(`${label}：Shift+回车进入、再点按钮退出`, byKey && byBtn, JSON.stringify({ byKey, byBtn }));
    await sleep(200);
}

let original = null;
let restoreHiding = null;
let packImported = false;

/** P11 的一组检查：翻到最新（楼 2 用户、楼 3 小雪丙一 / 丙二），逐项改设置、量、截图（scripts/.out/reader/p11-<项>-<w>.png），改回默认 */
async function p11Checks(w) {
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus({ preventScroll: true }));
    await page.keyboard.press('End');
    await sleep(300);
    const probe = () => page.evaluate(() => {
        const all = [...document.querySelectorAll('#stgal-root .stgal-log-row')];
        const byText = (t) => all.filter((e) => (e.querySelector('.stgal-log-text')?.textContent ?? '').startsWith(t)).at(-1);
        const user = byText('我们走吧');
        const one = byText('丙一');
        const two = byText('丙二');
        const rect = (el) => (el ? el.getBoundingClientRect() : null);
        const av = one?.querySelector('.stgal-log-av');
        const avCs = av ? getComputedStyle(av) : null;
        const chip = one?.querySelector('.stgal-log-chip');
        const list = document.querySelector('#stgal-root .stgal-log-list');
        return {
            userName: user?.querySelector('.stgal-log-name b')?.textContent ?? '',
            userAv: Boolean(user?.querySelector('.stgal-log-av')),
            userAvRight: user?.querySelector('.stgal-log-av') ? rect(user.querySelector('.stgal-log-av')).left > rect(user.querySelector('.stgal-log-body')).left : false,
            chips: [one?.querySelector('.stgal-log-chip')?.textContent ?? '', two?.querySelector('.stgal-log-chip')?.textContent ?? ''],
            twoCont: two?.classList.contains('stgal-log-row-cont') ?? null,
            img: avCs ? avCs.getPropertyValue('--stgal-log-img').trim() !== '' : false,
            radius: avCs?.borderRadius ?? '',
            ring: avCs?.boxShadow ?? '',
            avH: rect(av)?.height ?? 0,
            cutH: rect(one?.querySelector('.stgal-log-cut'))?.height ?? 0,
            cutShown: one?.querySelector('.stgal-log-cut') ? getComputedStyle(one.querySelector('.stgal-log-cut')).display !== 'none' : false,
            plateTf: av ? getComputedStyle(av, '::before').transform : '',
            chipH: Math.round(rect(chip)?.height ?? 0),
            chipClip: chip ? getComputedStyle(chip).clipPath : '',
            pad: list ? parseFloat(getComputedStyle(list).paddingLeft) : -1,
            scrubber: Boolean(document.querySelector('#stgal-root .stgal-scrubber')),
            current: document.querySelector('#stgal-root .stgal-log-row-current .stgal-log-text')?.textContent ?? '',
        };
    });
    const set = (key, value) => pick('look', `data-stgal-reader="${key}"`, value);
    const setBox = async (key, on) => {
        await openSettings(page, 'look');
        await page.evaluate(({ key, on }) => {
            const box = document.querySelector(`#stgal-settings [data-stgal-reader="${key}"]`);
            if (!box || box.checked === on) return;
            box.checked = on;
            box.dispatchEvent(new Event('change', { bubbles: true }));
        }, { key, on });
        await closeSettings(page);
        await sleep(150);
    };
    let p = await probe();
    check(`P11 ${w}：默认——User 行有名字和头像、名字后有情绪胶囊、小雪平和 → 生气换了情绪组另起一组、圆角方头像带皮肤描边`,
        Boolean(p.userName) && p.userAv && p.chips[0] === '平和' && p.chips[1] === '生气' && p.twoCont === false && p.radius !== '50%' && p.ring !== 'none' && (!packImported || p.img),
        JSON.stringify(p));
    await shot(`p11-default-${w}.png`);
    await set('avatarStyle', 'circle');
    p = await probe();
    check(`P11 ${w}：头像样式「圆形」`, p.radius === '50%', p.radius);
    await shot(`p11-avatar-circle-${w}.png`);
    for (const plate of ['square', 'circle', 'diamond']) {
        await set('avatarStyle', `break-${plate}`);
        p = await probe();
        const ok = packImported ? p.cutShown && p.cutH > p.avH * 1.3 && (plate !== 'diamond' || p.plateTf !== 'none') : true;
        check(`P11 ${w}：头像样式「破框 · ${plate}」：立绘层高出底框${plate === 'diamond' ? '、底框转 45°' : ''}`, ok, JSON.stringify({ cutH: p.cutH, avH: p.avH, tf: p.plateTf }));
        await shot(`p11-avatar-break-${plate}-${w}.png`);
    }
    await set('avatarStyle', 'card');
    await set('userSide', 'right');
    p = await probe();
    check(`P11 ${w}：User 位置「靠右」：User 头像在正文右边`, p.userAvRight, JSON.stringify(p));
    await shot(`p11-user-right-${w}.png`);
    await set('userSide', 'same');
    await setBox('userAvatar', false);
    p = await probe();
    check(`P11 ${w}：关「显示 User 头像」：User 行只留名字`, !p.userAv && Boolean(p.userName), JSON.stringify(p));
    await shot(`p11-user-noavatar-${w}.png`);
    await setBox('userAvatar', true);
    const chipM = p.chipH;
    await set('moodSize', 'l');
    p = await probe();
    check(`P11 ${w}：情绪大小「大」：胶囊 22px（中号 ${chipM}）`, p.chipH === 22 && chipM < 22, `${p.chipH} / ${chipM}`);
    await shot(`p11-mood-large-${w}.png`);
    await set('moodSize', 'm');
    await setBox('chip', false);
    p = await probe();
    check(`P11 ${w}：关「名字后显示情绪」：没有胶囊`, p.chips.every((c) => c === ''), JSON.stringify(p.chips));
    await shot(`p11-chip-off-${w}.png`);
    await setBox('chip', true);
    const padN = p.pad;
    await set('edge', 'flush');
    const flush = (await probe()).pad;
    await shot(`p11-edge-flush-${w}.png`);
    await set('edge', 'wide');
    const wide = (await probe()).pad;
    await shot(`p11-edge-wide-${w}.png`);
    check(`P11 ${w}：离边距离贴边 8 / 标准 18 / 宽松 28`, flush === 8 && padN === 18 && wide === 28, JSON.stringify({ flush, padN, wide }));
    await set('edge', 'normal');
    await setBox('scrubber', true);
    p = await probe();
    check(`P11 ${w}：页码进度条显示（本楼 2 页）`, p.scrubber, JSON.stringify(p));
    await shot(`p11-scrubber-${w}.png`);
    // 点进度条最左 = 本楼第 1 页（丙一），点在条上不推进
    const sb = await page.locator('#stgal-root .stgal-scrubber').boundingBox();
    if (sb) {
        await page.mouse.click(sb.x + 2, sb.y + sb.height / 2);
        await sleep(250);
    }
    p = await probe();
    check(`P11 ${w}：点进度条最左跳到本楼第 1 页（丙一）`, p.current.startsWith('丙一'), p.current);
    await setBox('scrubber', false);
    // 皮肤给的头像描边与胶囊：黑白漫画是 2px 黑描边、直角、斜切胶囊
    await pick('look', 'data-stgal-theme="skin"', 'black-white-manga');
    await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-igs-dialog-skin') === 'black-white-manga', null, { timeout: 5000 }).catch(() => {});
    await sleep(200);
    p = await probe();
    check(`P11 ${w}：头像描边与胶囊跟皮肤（黑白漫画：直角、斜切胶囊）`, p.radius === '0px' && /polygon/.test(p.chipClip) && /2px/.test(p.ring), JSON.stringify({ r: p.radius, clip: p.chipClip, ring: p.ring }));
    await shot(`p11-skin-manga-${w}.png`);
    await pick('look', 'data-stgal-theme="skin"', original.skin);
}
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
            skin: s.theme?.skin ?? 'default',
            layout: s.layout ?? 'adv',
            reader: s.reader ? JSON.stringify(s.reader) : null,
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
            playback: localStorage.getItem('stgal.playback'),
            winPc: localStorage.getItem('stgal.window:pc'),
            winMobile: localStorage.getItem('stgal.window:mobile'),
            collapsed: localStorage.getItem('stgal.toolbar.collapsed'),
            enabled: s.enabled !== false,
            card: ctx.characters?.[Number(ctx.characterId)]?.name ?? ctx.name2 ?? '',
        };
    });
    check('已打开一个聊天', Boolean(original.chatId), original.chatId);
    if (!original.enabled) {
        await setEnabled(true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    restoreHiding = await isolateHostHiding(page);
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);

    // 清进度（全部未读）、打字机瞬间、全屏遮罩、每次 4 页、窄屏自动纵向关、底纱默认、本机浮窗位置清掉、工具栏展开（全屏按钮在可收起区）
    await page.evaluate(({ chatId, p11 }) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
        localStorage.removeItem('stgal.window:pc');
        localStorage.removeItem('stgal.window:mobile');
        localStorage.setItem('stgal.toolbar.collapsed', '0');
        localStorage.setItem('stgal.playback', JSON.stringify({ typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' }));
        ctx.extensionSettings.stgal.reader = { window: 'overlay', perTap: 4, autoLog: false, veil: 85, density: 100, ...p11 };
    }, { chatId: original.chatId, p11: P11_DEFAULTS });

    // P11：测试图包（小雪的立绘）。这张卡已经有图包时不导入（不覆盖用户的图包），只测首字头像
    await openSettings(page, 'assets');
    const hadPack = await page.evaluate((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)), original.card);
    if (!hadPack && original.card) {
        await page.setInputFiles('#stgal-settings [data-stgal="file"]', { name: 'reader-pack.zip', mimeType: 'application/zip', buffer: buildPack(original.card) });
        packImported = await page.waitForFunction((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)), original.card, { timeout: 8000 }).then(() => true).catch(() => false);
        check('测试图包导入（小雪的立绘）', packImported);
    }
    await closeSettings(page);

    await openReader();
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-resume="latest"]')?.click());
    await layout('log');
    check('布局按钮叫「纵向」', await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="log"]')?.textContent?.trim() === '纵向'));
    let r = await rows();
    check('打开在最新：最后一行是丙二', r.at(-1)?.text === '丙二' && r.at(-1)?.current, texts(r));
    const choices = await page.evaluate(() => document.querySelectorAll('#stgal-root .igs-option-bubbles[data-stgal-choice-layout="log"] .igs-option-bubble').length);
    check('最新一楼的选项在纵向阅读里显示', choices === 2, String(choices));
    check('背景层照常画', await page.evaluate(() => Boolean(document.querySelector('#stgal-root .stgal-log .stgal-bg-layer'))));

    // ===== 从测试楼楼首读起：点列表里本组测试楼的「甲一」跳过去（聊天里还有别的楼，不用 Home） =====
    const start = await page.evaluate(() => {
        const els = [...document.querySelectorAll('#stgal-root .stgal-log-row')].filter((e) => /^甲一/.test(e.querySelector('.stgal-log-text')?.textContent ?? ''));
        const el = els.at(-1);
        el?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        return Number(el?.getAttribute('data-stgal-step') ?? -1);
    });
    await sleep(200);
    /** 本组测试楼的行（楼 1：甲 / 乙） */
    const mine = async () => (await rows()).filter((x) => x.step >= start && /^[甲乙]/.test(x.text));
    const cur = (r) => r.find((x) => x.current)?.text ?? '';
    const fresh = (r) => r.filter((x) => x.fresh).length;
    r = await mine();
    check('点「甲一」跳到测试楼楼首：楼 1 只有甲一（没读过的不剧透）', start >= 0 && texts(r) === '甲一' && cur(r) === '甲一', texts(r));
    await space();
    r = await mine();
    check('空格：批从楼首起算，补完第一批到甲四，甲一–甲四 4 行算新出', cur(r) === '甲四' && r.at(-1)?.text === '甲四' && fresh(r) === 4, `${texts(r)} / new ${fresh(r)}`);
    check('同一人接着说不重复头像（甲一、甲二只有一个头像）', await page.evaluate((s) => {
        const a = document.querySelector(`#stgal-root .stgal-log-row[data-stgal-step="${s}"]`);
        const b = a?.nextElementSibling;
        return Boolean(a?.querySelector('.stgal-log-av') && b?.classList.contains('stgal-log-row-cont') && !b.querySelector('.stgal-log-av'));
    }, start));
    await space();
    r = await mine();
    check('换场景提前收批：下一批是甲五、甲六', cur(r) === '甲六' && fresh(r) === 2, `${texts(r)} / new ${fresh(r)}`);
    await space();
    r = await mine();
    check('换到天台：乙一、乙二一批，前面插分隔线', cur(r) === '乙二' && fresh(r) === 2 && (await scenes()).some((s) => s.includes('天台')), `${texts(r)} / ${JSON.stringify(await scenes())}`);
    check('读过的行不再标未读', r.every((x) => !x.unread), JSON.stringify(r.map((x) => [x.text, x.unread])));
    await shot('log-wide.png');

    // 点旧行跳回：读过的后续行不消失
    await page.evaluate((s) => [...document.querySelectorAll('#stgal-root .stgal-log-row')]
        .find((e) => Number(e.getAttribute('data-stgal-step')) >= s && /^甲三/.test(e.querySelector('.stgal-log-text')?.textContent ?? ''))
        ?.dispatchEvent(new MouseEvent('click', { bubbles: true })), start);
    await sleep(200);
    r = await mine();
    check('点旧行跳回甲三，后面读过的行仍在', cur(r) === '甲三' && r.at(-1)?.text === '乙二', texts(r));

    // 每次出几页 = 1：立刻生效
    check('设置里有「演出窗口」「纵向每次出」', await pick('look', 'data-stgal-reader="perTap"', '1'));
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus({ preventScroll: true }));
    await space();
    r = await mine();
    check('每次 1 页：空格只走到甲四', cur(r) === '甲四', texts(r));
    await pick('look', 'data-stgal-reader="perTap"', '4');

    // 底纱高度 / 浓度：贴底，高 = 舞台 veil%，不透明度 = density%
    const veil = () => page.evaluate(() => {
        const v = document.querySelector('#stgal-root .stgal-log-veil');
        const box = document.querySelector('#stgal-root .stgal-log').getBoundingClientRect();
        const r = v.getBoundingClientRect();
        return { ratio: Math.round((r.height / box.height) * 100), bottom: Math.round(box.bottom - r.bottom), opacity: Number(getComputedStyle(v).opacity) };
    });
    let vv = await veil();
    check('底纱默认 85% 高、不透明 100%、贴底', vv.ratio === 85 && vv.opacity === 1 && vv.bottom === 0, JSON.stringify(vv));
    await pick('look', 'data-stgal-reader="veil"', '60');
    await pick('look', 'data-stgal-reader="density"', '70');
    vv = await veil();
    check('底纱改成 60% / 70%：高度与浓度立刻生效并存进设置', vv.ratio === 60 && Math.abs(vv.opacity - 0.7) < 0.01
        && await page.evaluate(() => { const r = globalThis.SillyTavern.getContext().extensionSettings.stgal.reader; return r.veil === 60 && r.density === 70; }), JSON.stringify(vv));
    await pick('look', 'data-stgal-reader="veil"', '85');
    await pick('look', 'data-stgal-reader="density"', '100');

    // ===== 亮色皮肤 =====
    await pick('look', 'data-stgal-theme="skin"', 'day-minimal');
    await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-igs-dialog-skin') === 'day-minimal', null, { timeout: 5000 }).catch(() => {});
    const light = await page.evaluate(() => getComputedStyle(document.querySelector('#stgal-root .stgal-log-row .stgal-log-text')).color);
    check('亮色皮肤（日间简约）：正文是深色字', /rgba?\((\d+), (\d+), (\d+)/.test(light) && light.match(/\d+/g).slice(0, 3).every((n) => Number(n) < 120), light);
    await shot('log-light.png');
    await pick('look', 'data-stgal-theme="skin"', original.skin);

    // ===== P11 纵向外观（宽屏） =====
    await p11Checks('wide');

    // ===== 390px（CDP 设备尺寸覆盖，tt 也可用） =====
    const c = await cdpOf();
    const narrowOk = await c.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false }).then(() => true).catch(() => false);
    if (narrowOk) {
        await page.waitForFunction(() => innerWidth === 390, null, { timeout: 4000 }).catch(() => {});
        await sleep(300);
        const av = await page.evaluate((s) => document.querySelector(`#stgal-root .stgal-log-row[data-stgal-step="${s}"] .stgal-log-av`)?.getBoundingClientRect().width ?? 0, start);
        const b = await stageBox();
        check('390px：纵向阅读铺满、头像缩到 44', b.width === 390 && Math.round(av) === 44, `${b.width} / av ${av}`);
        await shot('log-390.png');
        await p11Checks('390');
        // 窄屏自动纵向：选 ADV、打开开关 → 390 舞台上实际是纵向，布局按钮禁用，设置里仍是 ADV；变宽回到 ADV
        await layout('adv');
        await toggleAutoLog(true);
        const autoNarrow = await page.waitForSelector('#stgal-root .stgal-log', { timeout: 3000 }).then(() => true).catch(() => false);
        const st = await page.evaluate(() => ({
            chosen: globalThis.SillyTavern.getContext().extensionSettings.stgal.layout,
            disabled: document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.disabled,
            pressed: document.querySelector('#stgal-root [data-stgal-layout="log"]')?.getAttribute('aria-pressed'),
        }));
        check('窄屏自动纵向：390 舞台上是纵向、布局按钮禁用、用户选的仍是 ADV', autoNarrow && st.chosen === 'adv' && st.disabled === true && st.pressed === 'true', JSON.stringify(st));
        await c.send('Emulation.clearDeviceMetricsOverride');
        await page.waitForFunction(() => innerWidth > 390, null, { timeout: 4000 }).catch(() => {});
        check('变宽后回到用户选的 ADV', await page.waitForSelector('#stgal-root .stgal-adv', { timeout: 3000 }).then(() => true).catch(() => false));
        await toggleAutoLog(false);
        await layout('log');
    } else {
        check('390px：设备尺寸覆盖不可用', false);
    }

    // ===== 电脑浮窗 =====
    await layout('adv');
    await page.keyboard.press('End');
    await sleep(200);
    await pick('look', 'data-stgal-reader="window"', 'pc');
    await sleep(200);
    let b = await stageBox();
    const expectW = Math.min(900, b.vw - 32);
    check('电脑浮窗：900×540（视口内）水平居中、贴底 24', b.window === 'pc' && Math.abs(b.width - expectW) <= 1 && Math.abs(b.left - (b.vw - b.width) / 2) <= 1 && Math.abs(b.vh - 24 - (b.top + b.height)) <= 1,
        JSON.stringify(b));
    check('浮窗没有遮罩、有四个改大小的角', b.overlayW === 0 && b.handles === 4, JSON.stringify({ w: b.overlayW, h: b.handles }));
    await drag('#stgal-root .stgal-stage-bar', -120, -60);
    let b2 = await stageBox();
    check('拖顶栏移动', Math.abs(b2.left - (b.left - 120)) <= 2 && Math.abs(b2.top - (b.top - 60)) <= 2 && b2.width === b.width, JSON.stringify({ b, b2 }));
    await drag('#stgal-root .stgal-resize-handle[data-stgal-corner="se"]', -260, -40);
    const b3 = await stageBox();
    check('拖右下角改小', Math.abs(b3.width - (b2.width - 260)) <= 2 && b3.left === b2.left, JSON.stringify({ b2, b3 }));
    const cap = await page.waitForFunction(() => document.querySelectorAll('#stgal-root .stgal-adv-sprite[data-stgal-actor]').length <= 2, null, { timeout: 3000 }).then(() => true).catch(() => false);
    check('浮窗宽 < 768：同屏容量跟着浮窗尺寸（≤ 2 人）', b3.width < 768 && cap, `${b3.width} / ${await castCount()}`);
    await shot('window-pc.png');
    await closeReader();
    await openReader();
    const b4 = await stageBox();
    check('重开浮窗：记住位置与大小', b4.left === b3.left && b4.top === b3.top && b4.width === b3.width && b4.height === b3.height, JSON.stringify({ b3, b4 }));

    // ===== 原生全屏：浮窗里点按钮进入（全屏元素是 #stgal-root、舞台铺满），Esc 退出回到原位置大小 =====
    await fullscreenChecks('电脑浮窗', b4);
    await closeReader();

    // ===== 窄屏浮窗 + 超屏拉回 =====
    await page.evaluate(() => localStorage.setItem('stgal.window:mobile', JSON.stringify({ left: 99999, top: 99999, width: 480, height: 680 })));
    await openReader();
    await pick('look', 'data-stgal-reader="window"', 'mobile');
    await sleep(200);
    b = await stageBox();
    check('窄屏浮窗：宽 480、记忆位置超出视口时拉回可见区', b.window === 'mobile' && b.width === Math.min(480, b.vw - 16) && b.left + b.width <= b.vw && b.top + b.height <= b.vh && b.left >= 0 && b.top >= 0,
        JSON.stringify(b));
    await layout('log');
    await shot('window-mobile.png');
    await pick('look', 'data-stgal-reader="window"', 'overlay');
    b = await stageBox();
    check('切回全屏遮罩：没有改大小的角', b.window === 'overlay' && b.handles === 0, JSON.stringify(b));
    await fullscreenChecks('全屏遮罩', b);
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await cdp?.send('Emulation.clearDeviceMetricsOverride').catch(() => {});
        await closeReader().catch(() => {});
        if (packImported) {
            await openSettings(page, 'assets');
            page.once('dialog', (d) => d.accept());
            await page.evaluate((n) => document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), original.card);
            const gone = await page.waitForFunction((n) => !document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`), original.card, { timeout: 5000 }).then(() => true).catch(() => false);
            check('收尾：删掉测试图包', gone);
            await closeSettings(page);
            await closeReader().catch(() => {});
        }
        if (original) {
            await page.evaluate(async (o) => {
                const ctx = globalThis.SillyTavern.getContext();
                const s = ctx.extensionSettings.stgal;
                s.layout = o.layout;
                if (o.reader === null) delete s.reader; else s.reader = JSON.parse(o.reader);
                if (s.theme) s.theme.skin = o.skin;
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                await ctx.saveMetadata?.();
                const put = (k, v) => (v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v));
                put(`stgal.reading:${o.chatId}`, o.local);
                put('stgal.playback', o.playback);
                put('stgal.window:pc', o.winPc);
                put('stgal.window:mobile', o.winMobile);
                put('stgal.toolbar.collapsed', o.collapsed);
            }, original);
            await restoreHiding?.();
            if (!original.enabled) await setEnabled(false).catch(() => {});
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里（3 楼），已恢复总开关 / 布局 / 窗口 / 进度 / 设置', kept.ok, JSON.stringify(kept));
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|reader|window/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await session.close();
}

console.log(checker.ok ? `\n=== 纵向阅读与窗口 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
