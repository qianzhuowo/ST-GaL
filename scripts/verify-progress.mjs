// L2 阅读进度自查（ST / tt）：造一段 5 楼测试聊天（AI 3 句 / 用户 / AI 2 句 / 用户 / AI 3 句），
// 翻页 → 关闭 → 重开出现续读提示 → 继续回到原位；上一轮 / 下一轮跳过用户楼；第一页 / 最后一页在本楼内；
// 编辑正在读的楼后按页首指纹找回同一句；日志布局区分已读 / 未读；续读提示「从最新开始」与自动收起；
// 翻页期间不写聊天元数据，只在关闭、页面隐藏时写，内容没变不写；刷新页面、清掉本机进度后靠聊天元数据仍能续读。
// 截图到 scripts/.out/progress/。结束时删掉测试楼层、恢复原来的进度与元数据并保存聊天。
// 用法：node scripts/verify-progress.mjs [--tt]
import { mkdirSync, writeFileSync } from 'node:fs';
import { openSession, createChecker, isTT } from './lib/session.mjs';

const OUT = new URL('./.out/progress/', import.meta.url);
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

const TAG = `progress-${Date.now()}`;
const FLOORS = [
    { user: false, lines: ['一楼第一句', '一楼第二句', '一楼第三句'] },
    { user: true, lines: ['我先说一句。'] },
    { user: false, lines: ['三楼第一句', '三楼第二句'] },
    { user: true, lines: ['我再说一句。'] },
    { user: false, lines: ['五楼第一句', '五楼第二句', '五楼第三句'] },
];
const mesOf = (f) => (f.user ? f.lines.join('') : `[igs-scene:放学后的教室|黄昏|晴]${f.lines.map((l) => `[igs-char:白石纱织|开心|${l}]`).join('')}`);

const ensureChat = async () => {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
};

// 聊天元数据写入计数：ST-GaL 每次都重新 getContext()，在返回的对象上就地换成计数版 saveMetadata（不展开对象，保留 getter）。
// 不按 /api/chats/save 请求计：ST 自己也会存聊天，计数会混进宿主的保存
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

const state = () => page.evaluate(() => {
    const root = document.querySelector('#stgal-root');
    const resume = root?.querySelector('.stgal-resume');
    const ctx = globalThis.SillyTavern.getContext();
    const chatId = String(ctx.getCurrentChatId?.() ?? '');
    let local = null;
    try { local = JSON.parse(localStorage.getItem(`stgal.reading:${chatId}`) || 'null'); } catch { local = null; }
    return {
        open: Boolean(root?.querySelector('.stgal-overlay')),
        text: root?.querySelector('.igs-dialog-layer .igs-text')?.textContent?.trim() ?? null,
        resume: resume ? resume.textContent.replace(/\s+/g, ' ').trim() : null,
        dialogBar: [...(root?.querySelectorAll('#igs-dialog-bar [data-act]') ?? [])].map((b) => b.getAttribute('data-act')),
        disabled: Object.fromEntries([...(root?.querySelectorAll('[data-act]') ?? [])].map((b) => [b.getAttribute('data-act'), b.disabled === true])),
        meta: ctx.chatMetadata?.stgal_reading ?? null,
        local,
    };
});
const act = (id) => page.evaluate((v) => document.querySelector(`#stgal-root [data-act="${v}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), id);
const clickBar = async (id) => { await page.locator(`#stgal-root #igs-dialog-bar [data-act="${id}"]`).click(); await sleep(250); };
const openReader = async () => {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(700);
};
const closeReader = async () => { await act('close'); await sleep(600); };

const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);

let original = null;
let base = -1;
try {
    await ensureChat();
    original = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        const chatId = String(ctx.getCurrentChatId?.() ?? '');
        return {
            chatId,
            enabled: ctx.extensionSettings.stgal?.enabled !== false,
            layout: ctx.extensionSettings.stgal?.layout ?? null,
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
        };
    });
    check('已打开一个聊天', Boolean(original.chatId), original.chatId);
    if (!original.enabled) { await setEnabled(true); await sleep(1500); }
    // 干净的起点：本聊天没有进度
    await page.evaluate((chatId) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
    }, original.chatId);
    base = await page.evaluate(async ({ tag, floors }) => {
        const ctx = globalThis.SillyTavern.getContext();
        const start = ctx.chat.length;
        for (const f of floors) ctx.chat.push({ name: f.user ? 'me' : 'test', is_user: f.user, is_system: false, extra: { stgalTest: tag }, mes: f.mes });
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
        return start;
    }, { tag: TAG, floors: FLOORS.map((f) => ({ user: f.user, mes: mesOf(f) })) });
    await sleep(1200);
    await countMetadataWrites();

    // 1. 第一次打开：没有进度，停在最新，不提示
    await openReader();
    let s = await state();
    check('没有进度：停在最新一句、不出续读提示', s.text === '五楼第三句' && s.resume === null, JSON.stringify({ text: s.text, resume: s.resume }));
    check('快捷栏默认：上一轮、上一页、下一页、下一轮、快速存档、快速读档', JSON.stringify(s.dialogBar) === '["prev-turn","prev","next","next-turn","quick-save","quick-load"]', JSON.stringify(s.dialogBar));
    check('在最新楼：下一轮禁用、最后一页禁用', s.disabled['next-turn'] === true && s.disabled['last-page'] === true, JSON.stringify(s.disabled));

    // 2. 上一轮 / 下一轮跳过用户楼，落在 AI 楼第一页；第一页 / 最后一页在本楼内
    await clickBar('prev-turn');
    s = await state();
    check('上一轮：跳过用户楼，到三楼第一页', s.text === '三楼第一句', s.text);
    await clickBar('prev-turn');
    s = await state();
    check('再上一轮：一楼第一页；第一页禁用（已在本楼首页）', s.text === '一楼第一句' && s.disabled['first-page'] === true, JSON.stringify({ text: s.text, d: s.disabled['first-page'] }));
    await act('last-page'); await sleep(250);
    check('最后一页：本楼末页（一楼第三句，不是最新）', (await state()).text === '一楼第三句');
    await act('first-page'); await sleep(250);
    check('第一页：本楼首页', (await state()).text === '一楼第一句');
    await clickBar('next-turn');
    check('下一轮：三楼第一页', (await state()).text === '三楼第一句');
    await clickBar('next'); await clickBar('next');
    check('下一页读到末页自动进下一楼（用户楼照常翻到）', (await state()).text === '我再说一句。', (await state()).text);
    await clickBar('prev'); await clickBar('prev'); await clickBar('prev-turn'); await clickBar('next');
    s = await state();
    check('回到一楼第二句', s.text === '一楼第二句', s.text);
    await sleep(1200);
    s = await state();
    check('翻页期间：不写聊天元数据', (await metaWrites()) === 0, String(await metaWrites()));
    check('翻页期间：本机进度节流写入，last = 一楼第 2 页', s.local?.last?.floor === base && s.local?.last?.page === 1, JSON.stringify(s.local?.last));
    await shot('reading-floor1.png');

    // 3. 关闭：写回一次元数据
    await closeReader();
    s = await state();
    const writesAfterClose = await metaWrites();
    check('关闭演出：聊天元数据写回 1 次，内容是一楼第 2 页', writesAfterClose === 1 && s.meta?.last?.floor === base && s.meta?.last?.page === 1,
        JSON.stringify({ writesAfterClose, last: s.meta?.last }));
    const readFloors = (enc) => { const out = new Set(); for (const part of String(enc ?? '').split(',').filter(Boolean)) { const [x, y] = part.split('-').map(Number); for (let i = x; i <= (y ?? x); i++) out.add(i); } return out; };
    const readSet = readFloors(s.meta?.read);
    check('已读：一楼（点过最后一页）、三楼、四楼（用户楼）记为读完，last 仍是一楼第 2 页', [base, base + 2, base + 3].every((f) => readSet.has(f)), JSON.stringify({ read: s.meta?.read, partial: s.meta?.partial }));

    // 4. 重开：出现续读提示 → 继续
    await openReader();
    s = await state();
    check('重开：停在最新，出现「上次读到第 N 楼 · 第 2 页」', s.text === '五楼第三句' && s.resume?.includes(`第 ${base} 楼`) && s.resume.includes('第 2 页') && s.resume.includes('继续') && s.resume.includes('从最新开始'),
        JSON.stringify({ text: s.text, resume: s.resume }));
    await shot('resume-toast.png');
    const blocking = await page.evaluate(() => {
        const r = document.querySelector('#stgal-root .stgal-resume').getBoundingClientRect();
        const stage = document.querySelector('#stgal-root .stgal-stage-body').getBoundingClientRect();
        const hit = document.elementFromPoint(stage.left + stage.width / 2, stage.top + stage.height * 0.6);
        return { area: (r.width * r.height) / (stage.width * stage.height), hitInside: Boolean(hit?.closest('.stgal-resume')) };
    });
    check('续读提示不挡操作：只占一小条，舞台中部照常接收点击', blocking.area < 0.08 && !blocking.hitInside, JSON.stringify(blocking));
    check('重开不写元数据', (await metaWrites()) === writesAfterClose);
    await page.locator('#stgal-root [data-stgal-resume="continue"]').click();
    await sleep(300);
    s = await state();
    check('继续：回到一楼第二句，提示收起', s.text === '一楼第二句' && s.resume === null, JSON.stringify({ text: s.text, resume: s.resume }));

    // 5. 编辑正在读的楼：前面插一句，按页首指纹找回同一句
    await clickBar('next-turn'); await clickBar('next');
    check('三楼第二句', (await state()).text === '三楼第二句');
    await page.evaluate(async ({ idx }) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat[idx].mes = `[igs-char:白石纱织|开心|编辑时插进来的一句][igs-char:白石纱织|开心|三楼第一句][igs-char:白石纱织|开心|三楼第二句]`;
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_EDITED, idx);
    }, { idx: base + 2 });
    await sleep(900);
    check('编辑后（前面插了一句）仍停在三楼第二句', (await state()).text === '三楼第二句', (await state()).text);

    // 6. 日志：已读 / 未读可区分
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="log"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(500);
    const log = await page.evaluate((tagFloorText) => {
        const entries = [...document.querySelectorAll('#stgal-root .stgal-log-entry')];
        const mine = entries.filter((e) => /楼第|插进来|我先说|我再说/.test(e.textContent));
        const pick = (t) => mine.find((e) => e.textContent.includes(t));
        const lineColor = (e) => (e ? getComputedStyle(e).borderLeftColor : '');
        return {
            total: mine.length,
            read: mine.filter((e) => e.dataset.read === '1').map((e) => e.textContent.trim().slice(-6)),
            unread: mine.filter((e) => e.dataset.read === '0').map((e) => e.textContent.trim().slice(-6)),
            readLine: lineColor(pick('一楼第一句')),
            unreadLine: lineColor(pick('五楼第一句')),
        };
    });
    // 五楼只在打开时自动停过（不算读过），一楼、三楼是翻页读到的
    check('日志：读过的页 data-read=1，没读的 0（一楼、三楼已读；五楼只是打开时停过，未读）',
        log.read.some((t) => t.includes('一楼第一句')) && log.read.some((t) => t.includes('三楼第二句')) && log.unread.some((t) => t.includes('五楼第一句')), JSON.stringify(log));
    check('日志：未读页左边有细线、已读页没有', log.readLine !== log.unreadLine && /rgba?\(0, 0, 0, 0\)|transparent/.test(log.readLine), JSON.stringify({ r: log.readLine, u: log.unreadLine }));
    await page.evaluate(() => {
        const e = [...document.querySelectorAll('#stgal-root .stgal-log-entry')].find((x) => x.textContent.includes('一楼第一句'));
        e?.scrollIntoView({ block: 'center' });
    });
    await shot('log-read-marks.png');
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(300);

    // 7. 页面隐藏：写回（内容有变化）
    const beforeHide = await metaWrites();
    await page.evaluate(() => {
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
        document.dispatchEvent(new Event('visibilitychange'));
        delete document.visibilityState;
    });
    await sleep(300);
    check('页面隐藏：写回聊天元数据 1 次', (await metaWrites()) === beforeHide + 1, `${beforeHide} → ${await metaWrites()}`);
    await page.evaluate(() => {
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
        document.dispatchEvent(new Event('visibilitychange'));
        delete document.visibilityState;
    });
    await sleep(300);
    check('再次隐藏、进度没变：不重复写', (await metaWrites()) === beforeHide + 1, String(await metaWrites()));
    await closeReader();
    check('关闭时进度没变：不重复写', (await metaWrites()) === beforeHide + 1, String(await metaWrites()));

    // 8. 「从最新开始」与自动收起
    await openReader();
    s = await state();
    check('重开（上次在三楼）：提示第 N+2 楼', s.resume?.includes(`第 ${base + 2} 楼`) === true, String(s.resume));
    await page.locator('#stgal-root [data-stgal-resume="latest"]').click();
    await sleep(300);
    s = await state();
    check('从最新开始：停在最新、提示收起', s.text === '五楼第三句' && s.resume === null, JSON.stringify({ text: s.text, resume: s.resume }));
    await clickBar('prev-turn');
    await closeReader();
    await openReader();
    check('又出现提示', (await state()).resume !== null);
    await sleep(8800);
    s = await state();
    check('8 秒后自动收起，不跳转（仍在最新）', s.resume === null && s.text === '五楼第三句', JSON.stringify({ text: s.text, resume: s.resume }));
    await clickBar('prev-turn');
    await closeReader();
    await openReader();
    await page.mouse.click(20, 400);
    await sleep(300);
    s = await state();
    check('点提示外面也收起', s.resume === null, String(s.resume));

    // 9. 窄屏 390：提示在舞台内、按钮可点
    await clickBar('prev-turn');
    await closeReader();
    // tt 经 CDP 连到 WebView2 时 viewportSize() 为 null，改用页面实际尺寸
const wide = page.viewportSize() ?? await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
    await page.setViewportSize({ width: 390, height: 844 });
    await openReader();
    const narrow = await page.evaluate(() => {
        const r = document.querySelector('#stgal-root .stgal-resume')?.getBoundingClientRect();
        const st = document.querySelector('#stgal-root .stgal-stage')?.getBoundingClientRect();
        const btn = document.querySelector('#stgal-root [data-stgal-resume="continue"]')?.getBoundingClientRect();
        return r && st ? { inside: r.left >= st.left && r.right <= st.right, btnH: btn?.height ?? 0 } : null;
    });
    check('390px：续读提示在舞台内不溢出', narrow?.inside === true, JSON.stringify(narrow));
    await shot('resume-toast-390.png');
    await closeReader();
    await page.setViewportSize(wide);

    // 10. 刷新页面、清掉本机进度：靠聊天元数据仍能续读（元数据确实落盘了）
    await page.evaluate(async () => { await globalThis.SillyTavern.getContext().saveChat?.(); });
    await sleep(800);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 60000 });
    await ensureChat();
    await page.waitForFunction((tag) => globalThis.SillyTavern.getContext().chat.some((m) => m?.extra?.stgalTest === tag), TAG, { timeout: 30000 });
    await page.evaluate((chatId) => localStorage.removeItem(`stgal.reading:${chatId}`), original.chatId);
    await openReader();
    s = await state();
    check('刷新后、没有本机进度：从聊天元数据读出进度并提示续读', s.resume?.includes(`第 ${base + 2} 楼`) === true, String(s.resume));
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
            const s = ctx.extensionSettings.stgal;
            if (s && orig.layout) s.layout = orig.layout;
            ctx.saveSettingsDebounced?.();
            await ctx.saveChat?.();
            await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, ctx.chat.length);
        }, { tag: TAG, orig: original }).catch((e) => console.log('恢复失败', e));
        const left = await page.evaluate((tag) => globalThis.SillyTavern.getContext().chat.filter((m) => m?.extra?.stgalTest === tag).length, TAG).catch(() => -1);
        check('已删除测试楼层并恢复原进度', left === 0, String(left));
        if (!original.enabled) await setEnabled(false).catch(() => {});
    }
    const relevant = errors.filter((e) => /stgal|ST-GaL|reading/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await sleep(1200);
    await session.close();
}

console.log(checker.ok ? `\n=== 阅读进度 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
