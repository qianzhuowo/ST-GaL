// P15 头像旁的漫画情绪符号 + 手动调头像取景 真实验证（ST / tt）：node scripts/verify-avatar.mjs [--tt]
// 测试楼（extra.stgalTest = 'avatar'）留在聊天里下次复用；测试图包（小雪平和 / 生气两张、阿玲一张头偏左的）收尾删掉。
// 检查：
// 1. 「演出」的情绪符号开 + 纵向「播一遍」：生气 → 青筋、尴尬 → 汗滴、心动 → 爱心（首字头像也有），平和没有；胶囊带同一符号的色相；
//    点符号重播；「循环」只给最新两枚；纵向符号「关」或「演出」的情绪符号关掉后不出现（胶囊色相照旧）；
// 2. 自动取景按头位：阿玲的头偏左，背景横向偏移和小雪不同，符号落点有值；
// 3. 调整立绘：只在纵向出现；拖动、滚轮缩放后头像跟着变；取消回到原样；保存后存进 reader.adjust（小雪生气的组键，小雪平和不受影响）；
//    刷新页面后还在；重置后回到自动取景、键被删；
// 4. 390px：符号与编辑条都在舞台里。
// 翻页不用 →。截图到 scripts/.out/avatar/。收尾恢复 sprite / reader / 布局 / 阅读进度，并等设置真正存回服务器再关页面。
import { mkdirSync, writeFileSync } from 'node:fs';
import { openSession, createChecker, isTT, openSettings, closeSettings, isolateHostHiding } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';
import { buildPack, figurePng } from './lib/test-pack.mjs';

const OUT = new URL('./.out/avatar/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
let { page } = session;
const errors = [];
const watchErrors = (p) => p.on('pageerror', (e) => errors.push(String(e)));
watchErrors(page);
const sleep = (ms) => page.waitForTimeout(ms);

const TAG = 'avatar';
const say = (who, text, mood) => `[igs-char:${who}|${mood}|${text}]`;
const FLOORS = [
    { mes: ['[igs-scene:教室|放学后|晴]', say('小雪', '丁一', '平和'), say('小雪', '丁二', '生气'), say('阿玲', '丁三', '尴尬'), say('小美', '丁四', '心动')].join('\n') },
];

let cdp = null;
const cdpOf = async () => (cdp ??= await page.context().newCDPSession(page));
const shot = async (name) => {
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    const c = await cdpOf();
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await c.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
const openReader = async () => {
    await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 });
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay .stgal-stage', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-resume="latest"]')?.click());
};
const closeReader = async () => {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
};
const layout = async (kind) => {
    await page.evaluate((k) => document.querySelector(`#stgal-root [data-stgal-layout="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), kind);
    await page.waitForSelector(`#stgal-root .stgal-${kind}`, { timeout: 5000 });
};
/** 到最新一页（End = 最新） */
const toLatest = async () => {
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus({ preventScroll: true }));
    await page.keyboard.press('End');
    await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-log-row-current .stgal-log-text')?.textContent?.startsWith('丁四'), null, { timeout: 5000 }).catch(() => {});
    await sleep(300);
};
const setReader = async (key, value) => {
    await openSettings(page, 'look');
    await page.evaluate(({ key, value }) => {
        const el = document.querySelector(`#stgal-settings [data-stgal-reader="${key}"]`);
        if (!el) return;
        el.value = value;
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }, { key, value });
    await closeSettings(page);
    await sleep(200);
};
const setSymbols = async (on) => {
    await openSettings(page, 'stage');
    await page.evaluate((v) => {
        const box = document.querySelector('#stgal-settings [data-stgal-sprite="symbols"]');
        if (!box || box.checked === v) return;
        box.checked = v;
        box.dispatchEvent(new Event('change', { bubbles: true }));
    }, on);
    await closeSettings(page);
    await sleep(200);
};
/** 每行（按台词开头）：头像变量、符号种类与状态、胶囊色相键 */
const probe = () => page.evaluate(() => {
    const out = {};
    for (const row of document.querySelectorAll('#stgal-root .stgal-log-row')) {
        const text = row.querySelector('.stgal-log-text')?.textContent?.slice(0, 2) ?? '';
        const av = row.querySelector('.stgal-log-av');
        const cs = av ? getComputedStyle(av) : null;
        const sym = av?.querySelector('.stgal-fx-symbol');
        const v = (k) => av?.style.getPropertyValue(k) ?? '';
        out[text] = {
            letter: av?.classList.contains('stgal-log-av-letter') ?? null,
            key: av?.getAttribute('data-stgal-av-key') ?? null,
            fs: v('--stgal-log-fs'), fx: v('--stgal-log-fx'), fy: v('--stgal-log-fy'), symX: v('--stgal-log-sym-x'),
            bgPos: cs?.backgroundPosition ?? '', bgSize: cs?.backgroundSize ?? '',
            sym: sym?.getAttribute('data-stgal-kind') ?? null,
            symSvg: Boolean(sym?.querySelector('svg.igs-fx-svg')),
            symCls: sym ? [...sym.classList].filter((c) => c.startsWith('is-')).join(' ') : '',
            symBox: sym ? (({ left, top, width, height }) => ({ left, top, width, height }))(sym.getBoundingClientRect()) : null,
            chipKind: row.querySelector('.stgal-log-chip')?.getAttribute('data-stgal-kind') ?? null,
            chipColor: row.querySelector('.stgal-log-chip') ? getComputedStyle(row.querySelector('.stgal-log-chip')).color : '',
            skinInk: row.querySelector('.stgal-log-chip') ? getComputedStyle(row.querySelector('.stgal-log-chip')).getPropertyValue('--stgal-log-chip-ink').trim() : '',
        };
    }
    return out;
});
/** 页面里按台词开头找行（聊天里也有别的脚本的测试楼，本脚本的丁× 在最后） */
const ensureRowOf = () => page.evaluate(() => {
    globalThis.rowOf ??= (t) => [...document.querySelectorAll('#stgal-root .stgal-log-row')].reverse().find((r) => r.querySelector('.stgal-log-text')?.textContent?.startsWith(t));
});
const avBox = (text) => page.evaluate((t) => {
    const row = [...document.querySelectorAll('#stgal-root .stgal-log-row')].find((r) => r.querySelector('.stgal-log-text')?.textContent?.startsWith(t));
    const b = row?.querySelector('.stgal-log-av')?.getBoundingClientRect();
    return b ? { x: b.x, y: b.y, w: b.width, h: b.height } : null;
}, text);
const editBtn = () => page.evaluate(() => {
    const b = document.querySelector('#stgal-root [data-act="sprite-edit"]');
    return b ? { pressed: b.getAttribute('aria-pressed'), title: b.getAttribute('title') } : null;
});
const clickEdit = async () => {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="sprite-edit"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(200);
};
const barBtn = async (act) => {
    await page.evaluate((a) => document.querySelector(`#stgal-root .stgal-log-edit-bar [data-stgal-av-edit="${a}"]`)?.click(), act);
    await sleep(200);
};
const dragAvatar = async (text, dx, dy) => {
    const b = await avBox(text);
    const x = b.x + b.w / 2;
    const y = b.y + b.h / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    for (let i = 1; i <= 5; i++) await page.mouse.move(x + (dx * i) / 5, y + (dy * i) / 5);
    await page.mouse.up();
    await sleep(150);
};
const wheelAvatar = async (text, times) => {
    const b = await avBox(text);
    await page.mouse.move(b.x + b.w / 2, b.y + b.h / 2);
    for (let i = 0; i < times; i++) { await page.mouse.wheel(0, -100); await sleep(60); }
    await sleep(150);
};
const savedAdjust = () => page.evaluate(() => JSON.parse(JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal?.reader?.adjust ?? null)));
/** 把设置真正存到服务器：ST 等 /api/settings/save 返回；tt 没有这条请求，等防抖过去 */
const flushSettings = async () => {
    const saved = isTT ? sleep(2500) : page.waitForResponse((r) => r.url().includes('/api/settings/save'), { timeout: 10000 }).catch(() => null);
    await page.evaluate(() => globalThis.SillyTavern.getContext().saveSettingsDebounced?.());
    await saved;
};

let original = null;
let restoreHiding = null;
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
            characterId: String(ctx.characterId ?? ''),
            layout: s.layout ?? 'adv',
            reader: s.reader ? JSON.stringify(s.reader) : null,
            sprite: s.sprite ? JSON.stringify(s.sprite) : null,
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
            playback: localStorage.getItem('stgal.playback'),
            collapsed: localStorage.getItem('stgal.toolbar.collapsed'),
            enabled: s.enabled !== false,
            card: ctx.characters?.[Number(ctx.characterId)]?.name ?? ctx.name2 ?? '',
        };
    });
    check('已打开一个聊天', Boolean(original.chatId), original.chatId);
    if (!original.enabled) {
        await page.evaluate(() => {
            const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
            if (box && !box.checked) { box.checked = true; box.dispatchEvent(new Event('change', { bubbles: true })); }
        });
    }
    restoreHiding = await isolateHostHiding(page);
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    // 网页全屏、每次 4 页、圆角方头像、纵向符号播一遍、没有手调；打字机瞬间；工具栏展开
    await page.evaluate(() => {
        const s = globalThis.SillyTavern.getContext().extensionSettings.stgal;
        s.reader = { ...s.reader, window: 'overlay', perTap: 4, autoLog: false, avatarStyle: 'card', userSide: 'same', chip: true, moodSize: 'm', emotion: 'once', adjust: {} };
        localStorage.setItem('stgal.toolbar.collapsed', '0');
        localStorage.setItem('stgal.playback', JSON.stringify({ typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' }));
    });

    await openSettings(page, 'assets');
    const hadPack = await page.evaluate((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)), original.card);
    if (!hadPack && original.card) {
        const pack = buildPack(original.card, { 小雪: { 平和: figurePng(120), 生气: figurePng(110) }, 阿玲: { 平和: figurePng(80) } });
        await page.setInputFiles('#stgal-settings [data-stgal="file"]', { name: 'avatar-pack.zip', mimeType: 'application/zip', buffer: pack });
        packImported = await page.waitForFunction((n) => Boolean(document.querySelector(`#stgal-settings [data-stgal-delete="${n}"]`)), original.card, { timeout: 8000 }).then(() => true).catch(() => false);
    }
    check('测试图包导入（小雪平和 / 生气、阿玲）', packImported, hadPack ? '这张卡已有图包，不覆盖' : '');
    await closeSettings(page);
    await setSymbols(true);

    await ensureRowOf();
    await openReader();
    await layout('log');
    await toLatest();
    // 头位探测是异步的：等阿玲的头像拿到符号落点
    await page.waitForFunction(() => [...document.querySelectorAll('#stgal-root .stgal-log-av')].some((a) => a.style.getPropertyValue('--stgal-log-sym-x')), null, { timeout: 5000 }).catch(() => {});
    let p = await probe();
    check('符号：生气 → 青筋、尴尬 → 汗滴、心动 → 爱心（首字头像也有），平和没有；都是 SVG',
        p['丁二']?.sym === 'anger' && p['丁三']?.sym === 'sweat' && p['丁四']?.sym === 'heart' && p['丁四']?.letter === true && p['丁一']?.sym === null
        && p['丁二'].symSvg && p['丁四'].symSvg, JSON.stringify(p));
    // 皮肤给了胶囊字色（--stgal-log-chip-ink）时字色跟皮肤，色相不上字
    check('胶囊带同一符号的色相（生气 = anger，平和没有；皮肤给了字色时跟皮肤）', p['丁二']?.chipKind === 'anger' && p['丁一']?.chipKind === null && (p['丁二'].skinInk ? true : p['丁二'].chipColor !== p['丁一'].chipColor),
        JSON.stringify({ a: p['丁二']?.chipColor, b: p['丁一']?.chipColor, skinInk: p['丁二']?.skinInk }));
    check('符号默认静止（播一遍播完）', !p['丁二']?.symCls, p['丁二']?.symCls);
    await shot('symbols-wide.png');
    // 点符号重播
    await page.evaluate(() => rowOf('丁二')?.querySelector('.stgal-fx-symbol')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => rowOf('丁二')?.querySelector('.stgal-fx-symbol')?.classList.contains('is-once'), null, { timeout: 2000 }).catch(() => {});
    p = await probe();
    const cur = await page.evaluate(() => document.querySelector('#stgal-root .stgal-log-row-current .stgal-log-text')?.textContent ?? '');
    check('点符号重播一遍，不推进也不跳页', p['丁二']?.symCls === 'is-once' && cur.startsWith('丁四'), `${p['丁二']?.symCls} / ${cur}`);
    await sleep(1800);
    p = await probe();
    check('重播 1.6 秒后停下', !p['丁二']?.symCls, p['丁二']?.symCls);

    // 自动取景：阿玲的头偏左（x≈1/3），小雪居中——横向偏移不同；都有符号落点
    if (packImported) {
        const fxA = Number(p['丁三']?.fx);
        const fxS = Number(p['丁一']?.fx);
        const size = Number(p['丁三']?.fs);
        check('自动取景按头位：阿玲头偏左 → 背景横向偏移比小雪靠右，脸都落在头像中线',
            fxA > fxS && Math.abs(fxA + (80 / 240) * size - 0.5) < 0.03 && Math.abs(fxS + 0.5 * Number(p['丁一']?.fs) - 0.5) < 0.03 && Boolean(p['丁三']?.symX),
            JSON.stringify({ fxA, fxS, size, symX: p['丁三']?.symX }));
    }

    // 循环：只给最新两枚
    await setReader('emotion', 'loop');
    p = await probe();
    check('「循环」只给最新两枚（汗滴、爱心），青筋静止', p['丁三']?.symCls === 'is-loop' && p['丁四']?.symCls === 'is-loop' && !p['丁二']?.symCls, JSON.stringify([p['丁二']?.symCls, p['丁三']?.symCls, p['丁四']?.symCls]));
    await shot('symbols-loop.png');
    await setReader('emotion', 'off');
    p = await probe();
    check('纵向符号「关」：一枚都没有，胶囊色相还在', Object.values(p).every((r) => r.sym === null) && p['丁二']?.chipKind === 'anger', JSON.stringify(p['丁二']));
    await setReader('emotion', 'once');
    await setSymbols(false);
    p = await probe();
    check('「演出」的情绪符号关掉后不出现', Object.values(p).every((r) => r.sym === null), '');
    await setSymbols(true);

    // ===== 调整立绘 =====
    await layout('adv');
    check('ADV 时没有「调整立绘」', (await editBtn()) === null);
    await layout('log');
    await toLatest();
    check('纵向时有「调整立绘」', (await editBtn()) !== null, JSON.stringify(await editBtn()));
    if (packImported) {
        const before = await probe();
        await clickEdit();
        const inEdit = await page.evaluate(() => ({ bar: Boolean(document.querySelector('#stgal-root .stgal-log-edit-bar')), editing: document.querySelector('#stgal-root .stgal-log')?.hasAttribute('data-stgal-editing') }));
        check('点「调整立绘」：出编辑条、按钮按下', inEdit.bar && inEdit.editing && (await editBtn())?.pressed === 'true', JSON.stringify(inEdit));
        await dragAvatar('丁二', 14, 10);
        await wheelAvatar('丁二', 3);
        let p2 = await probe();
        check('拖动、滚轮放大后小雪（生气）的头像跟着变，小雪（平和）不变；编辑中不推进',
            Number(p2['丁二'].fs) > Number(before['丁二'].fs) * 1.1 && p2['丁二'].bgPos !== before['丁二'].bgPos && p2['丁一'].bgPos === before['丁一'].bgPos
            && (await page.evaluate(() => document.querySelector('#stgal-root .stgal-log-row-current .stgal-log-text')?.textContent ?? '')).startsWith('丁四'),
            JSON.stringify({ before: before['丁二'], after: p2['丁二'] }));
        await shot('edit-wide.png');
        await barBtn('cancel');
        p2 = await probe();
        check('取消：回到进入前、编辑条收起、没存', p2['丁二'].bgPos === before['丁二'].bgPos && p2['丁二'].fs === before['丁二'].fs
            && !(await page.locator('#stgal-root .stgal-log-edit-bar').count()) && JSON.stringify(await savedAdjust()) === '{}', JSON.stringify(p2['丁二']));
        // 再调一次并保存（编辑中再点按钮 = 保存）
        await clickEdit();
        await dragAvatar('丁二', -12, 8);
        await page.evaluate(() => document.querySelector('#stgal-root .stgal-log-edit-bar [data-stgal-av-edit="zoom-in"]')?.click());
        await page.evaluate(() => document.querySelector('#stgal-root .stgal-log-edit-bar [data-stgal-av-edit="zoom-in"]')?.click());
        await sleep(150);
        const edited = await probe();
        await clickEdit();
        const adj = await savedAdjust();
        const key = edited['丁二'].key;
        check('保存：存进 reader.adjust 的小雪（生气）组键，小雪（平和）的身份键没有', Boolean(key && key.includes('::') && adj?.[key] && !adj['小雪'] && Object.keys(adj).length === 1),
            JSON.stringify({ key, adj }));
        await flushSettings();
        // 刷新页面后还在
        await closeReader();
        await page.reload({ waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 90000 });
        await page.waitForFunction(() => Boolean(globalThis.SillyTavern?.getContext().getCurrentChatId?.()), null, { timeout: 15000 }).catch(() => {});
        await page.evaluate(async (o) => {
            const ctx = globalThis.SillyTavern.getContext();
            if (String(ctx.getCurrentChatId?.() ?? '') === o.chatId) return;
            if (String(ctx.characterId ?? '') !== o.characterId) await ctx.selectCharacterById(Number(o.characterId));
            if (String(ctx.getCurrentChatId?.() ?? '') !== o.chatId) await ctx.openCharacterChat?.(o.chatId);
        }, original);
        await page.waitForFunction((tag) => globalThis.SillyTavern.getContext().chat?.some((m) => m?.extra?.stgalTest === tag), TAG, { timeout: 20000 });
        await ensureRowOf();
        await sleep(800);
        const kept = await savedAdjust();
        check('刷新后 reader.adjust 还在', JSON.stringify(kept?.[key]) === JSON.stringify(adj[key]), JSON.stringify(kept));
        await openReader();
        await layout('log');
        await toLatest();
        await page.waitForFunction(() => [...document.querySelectorAll('#stgal-root .stgal-log-av')].some((a) => a.style.getPropertyValue('--stgal-log-sym-x')), null, { timeout: 5000 }).catch(() => {});
        const after = await probe();
        check('刷新后头像取景同保存时', after['丁二'].fs === edited['丁二'].fs && after['丁二'].fx === edited['丁二'].fx && after['丁二'].fy === edited['丁二'].fy,
            JSON.stringify({ edited: edited['丁二'], after: after['丁二'] }));
        // 重置：选中小雪（生气）→ 重置 → 保存
        await clickEdit();
        const disabled = await page.evaluate(() => document.querySelector('#stgal-root .stgal-log-edit-bar [data-stgal-av-edit="reset"]')?.disabled);
        await dragAvatar('丁二', 0, 0);
        await barBtn('reset');
        await barBtn('save');
        const reset = await probe();
        const adj2 = await savedAdjust();
        check('重置：没选头像时不可点；选中后重置、保存 → 回到自动取景、键被删',
            disabled === true && reset['丁二'].fs === before['丁二'].fs && reset['丁二'].fx === before['丁二'].fx && reset['丁二'].fy === before['丁二'].fy && !adj2?.[key],
            JSON.stringify({ disabled, reset: reset['丁二'], auto: before['丁二'], adj2 }));
    }

    // 390px
    const c = await cdpOf();
    await c.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await sleep(600);
    await toLatest();
    // 换宽度后列表不会自己回到底部：滚到最新几行再看
    await page.evaluate(() => { const el = document.querySelector('#stgal-root .stgal-log-scroll'); if (el) el.scrollTop = el.scrollHeight; });
    await sleep(200);
    p = await probe();
    const stage = await page.locator('#stgal-root .stgal-stage').boundingBox();
    const inside = (b) => b && b.left >= stage.x - 1 && b.left + b.width <= stage.x + stage.width + 1;
    check('390px：符号照常出、都在舞台里', p['丁二']?.sym === 'anger' && inside(p['丁二']?.symBox) && inside(p['丁四']?.symBox), JSON.stringify({ a: p['丁二']?.symBox, h: p['丁四']?.symBox, stage }));
    await shot('symbols-390.png');
    if (packImported) {
        await clickEdit();
        const bar = await page.locator('#stgal-root .stgal-log-edit-bar').boundingBox();
        check('390px：编辑条在舞台里', bar && bar.x >= stage.x - 1 && bar.x + bar.width <= stage.x + stage.width + 1, JSON.stringify({ bar, stage }));
        await shot('edit-390.png');
        await barBtn('cancel');
    }
    await c.send('Emulation.clearDeviceMetricsOverride');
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
                if (o.sprite === null) delete s.sprite; else s.sprite = JSON.parse(o.sprite);
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                await ctx.saveMetadata?.();
                const put = (k, v) => (v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v));
                put(`stgal.reading:${o.chatId}`, o.local);
                put('stgal.playback', o.playback);
                put('stgal.toolbar.collapsed', o.collapsed);
            }, original);
            await restoreHiding?.();
            if (!original.enabled) {
                await page.evaluate(() => {
                    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
                    if (box && box.checked) { box.checked = false; box.dispatchEvent(new Event('change', { bubbles: true })); }
                }).catch(() => {});
            }
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里，已恢复演出 / 阅读设置 / 布局 / 进度', kept.ok, JSON.stringify(kept));
            await flushSettings();
            const now = await page.evaluate(() => {
                const s = globalThis.SillyTavern.getContext().extensionSettings.stgal ?? {};
                return { reader: s.reader ? JSON.stringify(s.reader) : null, sprite: s.sprite ? JSON.stringify(s.sprite) : null, layout: s.layout ?? 'adv' };
            });
            check('收尾：设置与开测前一致并已存回', now.reader === original.reader && now.sprite === original.sprite && now.layout === original.layout, '');
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|reader|avatar|symbol/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await session.close();
}

console.log(checker.ok ? `\n=== 情绪符号与头像取景 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
