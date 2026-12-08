// L4 目录浮层自查（ST / tt）：造一段 33 楼测试聊天（AI 楼 3 句 / 用户楼 1 句交替，地点每 8 楼一换，跨 3 天），
// 目录按钮打开楼层页、打开目录不写元数据；四种分组（按地点 / 每 10 楼 / 按日期 / 不分组）与本机记忆；
// 快捷跳转（第一楼 / 最远未读 / 续读 / 最新）；楼号跳转与越界提示；选一楼看回想、点一句跳到那一页并关闭目录；
// 存档页签正常（存到新档位）；浮层开着时推进键不推进、Esc 关闭；390px 抽屉（打开时开着、选楼后收起、左缘右滑拉出、左滑收起）；
// 再追加约 1000 楼测重建与打开目录的耗时、虚拟列表只渲染几十行。截图到 scripts/.out/index/。
// 结束时删掉测试楼层、恢复原来的进度、元数据与分组设置并保存聊天。
// 用法：node scripts/verify-index.mjs [--tt]
import { mkdirSync, writeFileSync } from 'node:fs';
import { openSession, createChecker, isTT, viewportOf } from './lib/session.mjs';

const OUT = new URL('./.out/index/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const sleep = (ms) => page.waitForTimeout(ms);

let cdp = null;
const shot = async (name) => {
    await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 8000))]));
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    cdp ??= await page.context().newCDPSession(page);
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};

const TAG = `index-${Date.now()}`;
const PLACES = ['放学后的教室', '天台', '商店街', '神社'];
const DAY = 86400000;
const t0 = Date.now() - 2 * DAY;
/** 第 i 个测试楼（相对序号）：偶数 AI 楼 3 句，奇数用户楼 1 句；每 8 楼换地点（只在换地点的楼写场景）；每 11 楼过一天 */
const floorOf = (i) => {
    const date = new Date(t0 + Math.floor(i / 11) * DAY).toISOString();
    if (i % 2) return { user: true, date, mes: `我说了第${i}楼的话。` };
    const scene = i % 8 === 0 ? `[igs-scene:${PLACES[(i / 8) % PLACES.length]}|黄昏|晴]` : '';
    return { user: false, date, mes: scene + [1, 2, 3].map((k) => `[igs-char:白石纱织|开心|楼${i}第${k}句]`).join('') };
};
const COUNT = 33;

const ensureChat = async () => {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
};

// 聊天元数据写入计数（同 verify-saves）
const countMetadataWrites = () => page.evaluate(() => {
    const st = globalThis.SillyTavern;
    globalThis.__stgalMetaWrites = 0;
    if (st.__stgalOrigGetContext) return;
    st.__stgalOrigGetContext = st.getContext;
    st.getContext = () => {
        const c = st.__stgalOrigGetContext();
        const save = c.saveMetadata;
        if (typeof save === 'function' && !save.__stgalCounted) {
            const counted = (...args) => { globalThis.__stgalMetaWrites++; return save(...args); };
            counted.__stgalCounted = true;
            try { c.saveMetadata = counted; } catch { /* 只读时不计 */ }
        }
        return c;
    };
});
const metaWrites = () => page.evaluate(() => globalThis.__stgalMetaWrites ?? 0);
const restoreGetContext = () => page.evaluate(() => {
    const st = globalThis.SillyTavern;
    if (st.__stgalOrigGetContext) { st.getContext = st.__stgalOrigGetContext; delete st.__stgalOrigGetContext; }
});

const pushFloors = (from, count) => page.evaluate(async ({ tag, floors }) => {
    const ctx = globalThis.SillyTavern.getContext();
    const start = ctx.chat.length;
    for (const f of floors) ctx.chat.push({ name: f.user ? 'me' : 'test', is_user: f.user, is_system: false, send_date: f.date, extra: { stgalTest: tag }, mes: f.mes });
    const t = performance.now();
    await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
    return { start, emitMs: performance.now() - t };
}, { tag: TAG, floors: Array.from({ length: count }, (_, k) => floorOf(from + k)) });

const state = () => page.evaluate(() => {
    const root = document.querySelector('#stgal-root');
    const panel = root?.querySelector('[data-stgal-index]');
    return {
        text: root?.querySelector('.igs-dialog-layer .igs-text')?.textContent?.trim() ?? null,
        open: Boolean(panel),
        tab: panel?.getAttribute('data-tab') ?? '',
        chapters: [...(root?.querySelectorAll('[data-stgal-chapter] .stgal-floors-chapter-name') ?? [])].map((e) => e.textContent.trim()),
        rows: root?.querySelectorAll('[data-stgal-floor-row]').length ?? 0,
        selected: Number(root?.querySelector('[data-stgal-floor-row][aria-current="true"]')?.getAttribute('data-stgal-floor-row') ?? -1),
        recall: Number(root?.querySelector('[data-stgal-recall-floor]')?.getAttribute('data-stgal-recall-floor') ?? -1),
        lines: [...(root?.querySelectorAll('[data-stgal-line]') ?? [])].map((b) => b.textContent.replace(/\s+/g, '')),
        drawer: root?.querySelector('[data-stgal-floors]')?.getAttribute('data-drawer') ?? null,
        notice: root?.querySelector('[data-stgal-index-notice]')?.textContent?.trim() ?? null,
        summary: root?.querySelector('[data-stgal-index-summary]')?.textContent?.trim() ?? null,
    };
});
const clickIn = (sel) => page.locator(`#stgal-root ${sel}`).first().click();
const act = (id) => page.evaluate((v) => document.querySelector(`#stgal-root [data-act="${v}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), id);
const clickBar = async (id) => { await clickIn(`#igs-dialog-bar [data-act="${id}"]`); await sleep(200); };
const openReader = async (dismissResume = true) => {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(700);
    if (dismissResume) await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-resume="latest"]')?.click());
    await sleep(200);
};
const closeReader = async () => { await act('close'); await sleep(600); };
const openIndex = async () => {
    await clickIn('[data-act="first-turn"]');
    await page.waitForSelector('#stgal-root [data-stgal-index]', { timeout: 5000 });
    await sleep(250);
};
const setGroup = async (value) => {
    await page.locator('#stgal-root [data-stgal-group]').selectOption(value);
    await sleep(250);
};
/** 虚拟列表只渲染可视的几十行：从头滚到尾收集全部组标题（按出现顺序） */
const allChapters = () => page.evaluate(async () => {
    const list = document.querySelector('#stgal-root [data-stgal-floor-list]');
    if (!list) return [];
    const seen = new Map();
    for (let top = 0; ; top += Math.max(40, list.clientHeight / 2)) {
        list.scrollTop = top;
        list.dispatchEvent(new Event('scroll'));
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        for (const c of list.querySelectorAll('[data-stgal-chapter]')) seen.set(c.getAttribute('data-stgal-chapter'), c.querySelector('.stgal-floors-chapter-name').textContent.trim());
        if (top >= list.scrollHeight) break;
    }
    list.scrollTop = 0;
    list.dispatchEvent(new Event('scroll'));
    return [...seen.entries()].sort((a, b) => Number(a[0].split(':')[1]) - Number(b[0].split(':')[1])).map(([, name]) => name);
});
/** 目录开着时当前楼号（列表里标「当前」的那一行；没渲染出来时用回想标题兜底不了，所以先滚到它） */
const currentRowFloor = () => page.evaluate(() => Number(document.querySelector('#stgal-root .stgal-floors-mark.is-current')?.closest('[data-stgal-floor-row]')?.getAttribute('data-stgal-floor-row') ?? -1));
/** 把虚拟列表滚到某楼那一行渲染出来 */
const revealRow = (floor) => page.evaluate(async (f) => {
    const list = document.querySelector('#stgal-root [data-stgal-floor-list]');
    if (!list) return false;
    for (let top = 0; top <= list.scrollHeight; top += list.clientHeight / 2) {
        if (list.querySelector(`[data-stgal-floor-row="${f}"]`)) break;
        list.scrollTop = top;
        list.dispatchEvent(new Event('scroll'));
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    const row = list.querySelector(`[data-stgal-floor-row="${f}"]`);
    row?.scrollIntoView({ block: 'center' });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return Boolean(list.querySelector(`[data-stgal-floor-row="${f}"]`));
}, floor);
const touchSwipe = (fromX, toX) => page.evaluate(async ({ fromX, toX }) => {
    const el = document.querySelector('#stgal-root [data-stgal-floors]');
    const box = el.getBoundingClientRect();
    const y = box.top + box.height / 2;
    const touch = (x) => new Touch({ identifier: 1, target: el, clientX: box.left + x, clientY: y });
    el.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [touch(fromX)], changedTouches: [touch(fromX)] }));
    el.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [], changedTouches: [touch(toX)] }));
    await new Promise((r) => setTimeout(r, 350));
    return el.getAttribute('data-drawer');
}, { fromX, toX });
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);

let original = null;
let base = -1;
const F = (i) => base + i;
const timings = {};
try {
    await ensureChat();
    original = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        const chatId = String(ctx.getCurrentChatId?.() ?? '');
        return {
            chatId,
            enabled: ctx.extensionSettings.stgal?.enabled !== false,
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
            group: localStorage.getItem('stgal.index.group'),
        };
    });
    check('已打开一个聊天', Boolean(original.chatId), original.chatId);
    if (!original.enabled) { await setEnabled(true); await sleep(1500); }
    await page.evaluate((chatId) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
        localStorage.removeItem('stgal.index.group');
    }, original.chatId);
    base = (await pushFloors(0, COUNT)).start;
    await sleep(1200);
    await countMetadataWrites();

    // 1. 目录按钮在快捷栏最前；打开是楼层页，默认按地点分组，选中当前楼；不写元数据
    await openReader();
    let s = await state();
    check('停在最新楼', s.text === `楼32第3句`, s.text);
    const bar = await page.evaluate(() => [...document.querySelectorAll('#stgal-root #igs-dialog-bar [data-act]')].map((b) => b.getAttribute('data-act')));
    check('快捷栏：目录在最前', bar[0] === 'first-turn', JSON.stringify(bar));
    await openIndex();
    s = await state();
    check('打开目录：楼层页、选中当前楼、回想是当前楼', s.tab === 'floors' && s.selected === F(32) && s.recall === F(32), JSON.stringify({ tab: s.tab, sel: s.selected, rec: s.recall }));
    let chapters = await allChapters();
    check('默认按地点：教室 / 天台 / 商店街 / 神社 / 教室（第 32 楼回到第一个地点）', JSON.stringify(chapters.slice(-5)) === JSON.stringify([...PLACES, PLACES[0]]), JSON.stringify(chapters));
    check('打开目录不写元数据', (await metaWrites()) === 0, String(await metaWrites()));
    check('浮层开着时推进键不推进', await (async () => { await page.keyboard.press('ArrowRight'); await page.keyboard.press(' '); await sleep(200); return (await state()).text === '楼32第3句'; })());
    await page.evaluate(() => { const l = document.querySelector('#stgal-root [data-stgal-floor-list]'); if (l) { l.scrollTop = 0; l.dispatchEvent(new Event('scroll')); } });
    await sleep(250);
    await shot('floors-wide.png');

    // 2. 分组方式
    await setGroup('ten');
    chapters = await allChapters();
    const decade = (f) => `第 ${Math.floor(f / 10) * 10}–${Math.floor(f / 10) * 10 + 9} 楼`;
    check('每 10 楼：组名按楼号十位，覆盖到最新楼', chapters.includes(decade(F(0))) && chapters[chapters.length - 1] === decade(F(32)), JSON.stringify(chapters));
    await setGroup('day');
    chapters = await allChapters();
    check('按日期：测试楼跨三天，最后两组是昨天、今天', JSON.stringify(chapters.slice(-2)) === '["昨天","今天"]' && chapters.length >= 3, JSON.stringify(chapters));
    await setGroup('none');
    s = await state();
    check('不分组：没有组标题', s.chapters.length === 0 && s.rows > 0, JSON.stringify(s.chapters));
    const saved = await page.evaluate(() => localStorage.getItem('stgal.index.group'));
    check('分组方式记在本机', saved === 'none', saved);
    await setGroup('place');

    // 3. 快捷跳转：第一楼（聊天里第一个可演出的楼）→ 楼号跳到测试第 0 楼往下读到楼2第1句 → 最远未读 = 楼2 第 2 页
    const firstFloor = await page.evaluate(() => {
        const list = document.querySelector('#stgal-root [data-stgal-floor-list]');
        list.scrollTop = 0; list.dispatchEvent(new Event('scroll'));
        return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(Number(list.querySelector('[data-stgal-floor-row]')?.getAttribute('data-stgal-floor-row') ?? -1)))));
    });
    await clickIn('[data-stgal-jump="first"]');
    await sleep(250);
    s = await state();
    await openIndex();
    const atFirst = await currentRowFloor();
    check('第一楼：跳到聊天第一个可演出的楼并关闭目录', !s.open && firstFloor >= 0 && atFirst === firstFloor, JSON.stringify({ open: s.open, firstFloor, atFirst }));
    await page.locator('#stgal-root [data-stgal-goto] input').fill(String(F(0)));
    await page.keyboard.press('Enter');
    await sleep(250);
    for (let k = 0; k < 4; k++) await clickBar('next');
    check('往下读到楼2第1句', (await state()).text === '楼2第1句', (await state()).text);
    await openIndex();
    const unreadTitle = await page.locator('#stgal-root [data-stgal-jump="unread"]').getAttribute('title');
    await clickIn('[data-stgal-jump="unread"]');
    await sleep(250);
    s = await state();
    check('最远未读：跳到最远读到那楼里第一页没读的（楼2第2句）', s.text === '楼2第2句' && !s.open, JSON.stringify({ t: s.text, title: unreadTitle }));

    // 4. 选一楼看回想，点一句跳到那一页
    await openIndex();
    const revealed = await revealRow(F(10));
    await clickIn(`[data-stgal-floor-row="${F(10)}"]`);
    await sleep(250);
    s = await state();
    check('选第 10 楼（相对）：回想逐句、与 ADV 同一份分页', revealed && s.recall === F(10) && JSON.stringify(s.lines) === JSON.stringify(['白石纱织楼10第1句', '白石纱织楼10第2句', '白石纱织楼10第3句']), JSON.stringify(s.lines));
    await shot('floors-recall-wide.png');
    await clickIn('[data-stgal-line="2"]');
    await sleep(250);
    s = await state();
    check('点回想第 3 句：跳到楼10第3句并关闭目录', s.text === '楼10第3句' && !s.open, JSON.stringify({ t: s.text, open: s.open }));

    console.log('DBG', JSON.stringify(await page.evaluate(() => { const c = globalThis.SillyTavern.getContext(); const m = c.chatMetadata?.stgal_reading; const loc = JSON.parse(localStorage.getItem('stgal.reading:' + c.getCurrentChatId()) ?? 'null'); return { loc: loc?.last, resume: document.querySelector('#stgal-root [data-stgal-resume]')?.parentElement?.textContent?.trim().slice(0, 40), last: m?.last, far: m?.far, text: document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent?.trim() }; })));
    // 5. 楼号跳转
    await openIndex();
    await page.locator('#stgal-root [data-stgal-goto] input').fill(String(F(20)));
    await page.keyboard.press('Enter');
    await sleep(250);
    s = await state();
    console.log('DBG', JSON.stringify(await page.evaluate(() => { const c = globalThis.SillyTavern.getContext(); const m = c.chatMetadata?.stgal_reading; const loc = JSON.parse(localStorage.getItem('stgal.reading:' + c.getCurrentChatId()) ?? 'null'); return { loc: loc?.last, resume: document.querySelector('#stgal-root [data-stgal-resume]')?.parentElement?.textContent?.trim().slice(0, 40), last: m?.last, far: m?.far, text: document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent?.trim() }; })));
    check('楼号跳转：回车跳到那楼第 1 页并关闭目录', s.text === '楼20第1句' && !s.open, JSON.stringify({ t: s.text, open: s.open }));
    await openIndex();
    await page.locator('#stgal-root [data-stgal-goto] input').fill(String(F(COUNT) + 50));
    await page.keyboard.press('Enter');
    await sleep(200);
    s = await state();
    check('楼号越界：提示没有这楼，不跳', s.open && s.notice === `没有第 ${F(COUNT) + 50} 楼` && s.text === '楼20第1句', JSON.stringify({ n: s.notice, t: s.text }));
    await page.keyboard.press('Escape');
    await sleep(200);
    check('Esc 关目录，演出还在', !(await state()).open && await page.locator('#stgal-root .stgal-overlay').count() === 1);

    console.log('DBG', JSON.stringify(await page.evaluate(() => { const c = globalThis.SillyTavern.getContext(); const m = c.chatMetadata?.stgal_reading; const loc = JSON.parse(localStorage.getItem('stgal.reading:' + c.getCurrentChatId()) ?? 'null'); return { loc: loc?.last, resume: document.querySelector('#stgal-root [data-stgal-resume]')?.parentElement?.textContent?.trim().slice(0, 40), last: m?.last, far: m?.far, text: document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent?.trim() }; })));
    // 6. 续读：关演出再开（不收续读提示），目录里点「续读」回到上次的楼
    await closeReader();
    console.log('DBG', JSON.stringify(await page.evaluate(() => { const c = globalThis.SillyTavern.getContext(); const m = c.chatMetadata?.stgal_reading; const loc = JSON.parse(localStorage.getItem('stgal.reading:' + c.getCurrentChatId()) ?? 'null'); return { loc: loc?.last, resume: document.querySelector('#stgal-root [data-stgal-resume]')?.parentElement?.textContent?.trim().slice(0, 40), last: m?.last, far: m?.far, text: document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent?.trim() }; })));
    await openReader(false);
    console.log('DBG', JSON.stringify(await page.evaluate(() => { const c = globalThis.SillyTavern.getContext(); const m = c.chatMetadata?.stgal_reading; const loc = JSON.parse(localStorage.getItem('stgal.reading:' + c.getCurrentChatId()) ?? 'null'); return { loc: loc?.last, resume: document.querySelector('#stgal-root [data-stgal-resume]')?.parentElement?.textContent?.trim().slice(0, 40), last: m?.last, far: m?.far, text: document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent?.trim() }; })));
    check('重开停在最新楼', (await state()).text === '楼32第3句', (await state()).text);
    await openIndex();
    s = await state();
    console.log('ROWS', JSON.stringify(await page.evaluate(() => { const c = globalThis.SillyTavern.getContext(); return { n: c.chat.length, c32: String(c.chat[32]?.mes).slice(0, 80), c37: String(c.chat[37]?.mes).slice(0, 60), sys: c.chat.map((m, i) => m.is_system ? i : -1).filter((i) => i >= 0).length, xb: c.chat.filter((m) => m.xb_summary_hidden).length, ss: JSON.stringify(c.extensionSettings?.LittleWhiteBox?.storySummary), meta: JSON.stringify(c.chatMetadata?.extensions?.LittleWhiteBox ?? Object.keys(c.chatMetadata?.extensions ?? {})).slice(0, 200), dom: [...document.querySelectorAll('#chat .mes')].length }; })));
    check('概况：上次第 N 楼 · 最远 · 最新', (s.summary ?? '').startsWith(`上次 第 ${F(20)} 楼`) && (s.summary ?? '').includes(`最新 第 ${F(32)} 楼`), s.summary);
    await clickIn('[data-stgal-jump="resume"]');
    await sleep(250);
    check('续读：回到楼20第1句', (await state()).text === '楼20第1句', (await state()).text);
    await openIndex();
    await clickIn('[data-stgal-jump="latest"]');
    await sleep(250);
    check('最新：最新楼第 1 页', (await state()).text === '楼32第1句', (await state()).text);

    // 7. 存档页签
    await openIndex();
    await clickIn('[data-stgal-tab="saves"]');
    await sleep(250);
    s = await state();
    check('存档页签：存档面板在目录里', s.tab === 'saves' && await page.locator('#stgal-root [data-stgal-index] [data-stgal-saves]').count() === 1);
    const writesBefore = await metaWrites();
    await clickIn('[data-stgal-save="new"]');
    await sleep(300);
    const count = await page.locator('#stgal-root [data-stgal-save-count]').textContent();
    check('存档页签：存到新档位 1/10，写一次元数据', count === '1/10' && (await metaWrites()) === writesBefore + 1, JSON.stringify({ count, w: await metaWrites() }));
    await shot('saves-wide.png');
    await clickIn('[data-stgal-tab="floors"]');
    await sleep(200);
    check('切回楼层页', (await state()).tab === 'floors');
    await page.keyboard.press('Escape');
    await sleep(200);

    // 8. 窄屏 390：抽屉
    const wide = await viewportOf(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await sleep(400);
    await openIndex();
    s = await state();
    const inside = await page.evaluate(() => {
        const panel = document.querySelector('#stgal-root .stgal-ix-panel').getBoundingClientRect();
        const stage = document.querySelector('#stgal-root .stgal-stage').getBoundingClientRect();
        const side = document.querySelector('#stgal-root .stgal-floors-side').getBoundingClientRect();
        return { inside: panel.left >= stage.left - 1 && panel.right <= stage.right + 1, sideLeft: Math.round(side.left - panel.left), sideW: Math.round(side.width), panelW: Math.round(panel.width) };
    });
    check('390px：面板在舞台内，打开时抽屉开着（左栏贴左）', inside.inside && s.drawer === 'open' && Math.abs(inside.sideLeft) <= 2, JSON.stringify({ ...inside, drawer: s.drawer }));
    await shot('drawer-390.png');
    await clickIn(`[data-stgal-floor-row="${F(32)}"]`);
    await sleep(400);
    s = await state();
    check('390px：选一楼后抽屉收起、看回想', s.drawer === 'closed' && s.recall === F(32), JSON.stringify({ d: s.drawer, r: s.recall }));
    await shot('recall-390.png');
    const swiped = await touchSwipe(6, 140);
    check('390px：从左缘右滑拉出抽屉', swiped === 'open', String(swiped));
    const back = await touchSwipe(200, 40);
    check('390px：左滑收起抽屉', back === 'closed', String(back));
    const notEdge = await touchSwipe(120, 300);
    check('390px：不从左缘开始的右滑不拉抽屉', notEdge === 'closed', String(notEdge));
    await clickIn('[data-stgal-drawer-btn]');
    await sleep(350);
    check('390px：「楼层」按钮打开抽屉', (await state()).drawer === 'open');
    await page.keyboard.press('Escape');
    await page.setViewportSize(wide);
    await sleep(300);
    check('目录相关操作只有存档写了元数据', (await metaWrites()) === writesBefore + 1, String(await metaWrites()));

    // 9. 长聊天：再加约 1000 楼，测重建与打开目录耗时（先回到最末页，跟随新内容）
    await page.keyboard.press('End');
    await sleep(200);
    const before = await state();
    const big = await pushFloors(COUNT, 1000);
    await page.waitForFunction(() => document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent?.includes('楼1032'), null, { timeout: 60000 }).catch(() => {});
    timings.emitMs = Math.round(big.emitMs);
    check('追加 1000 楼后跟随到最新（游标原在最新）', (await state()).text?.startsWith('楼1032'), `${before.text} → ${(await state()).text}`);
    timings.floors = await page.evaluate(() => globalThis.SillyTavern.getContext().chat.length);
    const open = await page.evaluate(async () => {
        const btn = document.querySelector('#stgal-root [data-act="first-turn"]');
        const t = performance.now();
        btn.click();
        await new Promise((r) => { const tick = () => (document.querySelector('#stgal-root [data-stgal-floor-row]') ? r() : requestAnimationFrame(tick)); tick(); });
        const shown = performance.now() - t;
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        return { shown: Math.round(shown), settled: Math.round(performance.now() - t), rows: document.querySelectorAll('#stgal-root [data-stgal-floor-row]').length };
    });
    Object.assign(timings, { openMs: open.shown, openSettledMs: open.settled, renderedRows: open.rows });
    check(`约 ${timings.floors} 楼：打开目录 < 500ms，只渲染几十行`, open.shown < 500 && open.rows < 60, JSON.stringify(open));
    const scrollCost = await page.evaluate(async () => {
        const list = document.querySelector('#stgal-root [data-stgal-floor-list]');
        const t = performance.now();
        for (let i = 0; i < 20; i++) {
            list.scrollTop = (list.scrollHeight * i) / 20;
            list.dispatchEvent(new Event('scroll'));
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        }
        return { ms: Math.round((performance.now() - t) / 20), rows: document.querySelectorAll('#stgal-root [data-stgal-floor-row]').length };
    });
    timings.scrollFrameMs = scrollCost.ms;
    check('长列表滚动：每次滚动后仍只渲染几十行', scrollCost.rows < 60, JSON.stringify(scrollCost));
    await setGroup('day');
    s = await state();
    check('长列表按日期分组正常', s.chapters.length >= 1, JSON.stringify(s.chapters.slice(0, 5)));
    await setGroup('place');
    await page.keyboard.press('Escape');
    console.log(`耗时：${JSON.stringify(timings)}`);
    await closeReader();
} finally {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.click()).catch(() => {});
    await restoreGetContext().catch(() => {});
    if (original) {
        await page.evaluate(async ({ tag, orig }) => {
            const ctx = globalThis.SillyTavern.getContext();
            for (let i = ctx.chat.length - 1; i >= 0; i--) if (ctx.chat[i]?.extra?.stgalTest === tag) ctx.chat.splice(i, 1);
            if (orig.meta === null) delete ctx.chatMetadata.stgal_reading;
            else ctx.chatMetadata.stgal_reading = JSON.parse(orig.meta);
            if (orig.local === null) localStorage.removeItem(`stgal.reading:${orig.chatId}`);
            else localStorage.setItem(`stgal.reading:${orig.chatId}`, orig.local);
            if (orig.group === null) localStorage.removeItem('stgal.index.group');
            else localStorage.setItem('stgal.index.group', orig.group);
            await ctx.saveChat?.();
            await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, ctx.chat.length);
        }, { tag: TAG, orig: original }).catch((e) => console.log('恢复失败', e));
        const left = await page.evaluate((tag) => globalThis.SillyTavern.getContext().chat.filter((m) => m?.extra?.stgalTest === tag).length, TAG).catch(() => -1);
        check('已删除测试楼层并恢复原进度、档位与分组设置', left === 0, String(left));
        if (!original.enabled) await setEnabled(false).catch(() => {});
    }
    const relevant = errors.filter((e) => /stgal|ST-GaL|reading|index/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await sleep(1200);
    await session.close();
}

console.log(checker.ok ? `\n=== 目录 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');




