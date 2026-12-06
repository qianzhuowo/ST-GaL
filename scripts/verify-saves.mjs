// L3 存档读档自查（ST / tt）：造一段 5 楼测试聊天（AI 3 句 / 用户 / AI 3 句 / 用户 / AI 3 句），
// 快存 → 翻走 → 快读回原位；没有快速档时快读给提示；存满 10 档后第 11 档被拒并提示；改名 / 覆盖 / 删除（带确认）；
// 编辑存档所在楼后读档找回并提示；存档 / 改名 / 删除各写一次聊天元数据，翻页不写；浮层开着时推进键不推进、Esc 关浮层；
// 刷新页面、清掉本机进度后仅靠聊天元数据档位仍在。截图到 scripts/.out/saves/（面板宽屏与 390px）。
// 结束时删掉测试楼层、恢复原来的进度与元数据并保存聊天。
// 用法：node scripts/verify-saves.mjs [--tt]
import { mkdirSync, writeFileSync } from 'node:fs';
import { openSession, createChecker, isTT } from './lib/session.mjs';

const OUT = new URL('./.out/saves/', import.meta.url);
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

const TAG = `saves-${Date.now()}`;
const FLOORS = [
    { user: false, lines: ['一楼第一句', '一楼第二句', '一楼第三句'] },
    { user: true, lines: ['我先说一句。'] },
    { user: false, lines: ['三楼第一句', '三楼第二句', '三楼第三句'] },
    { user: true, lines: ['我再说一句。'] },
    { user: false, lines: ['五楼第一句', '五楼第二句', '五楼第三句'] },
];
const charLines = (lines) => lines.map((l) => `[igs-char:白石纱织|开心|${l}]`).join('');
const mesOf = (f) => (f.user ? f.lines.join('') : `[igs-scene:放学后的教室|黄昏|晴]${charLines(f.lines)}`);

const ensureChat = async () => {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
};

// 聊天元数据写入计数：在 getContext 返回的对象上就地换成计数版 saveMetadata（同 verify-progress）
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
    const ctx = globalThis.SillyTavern.getContext();
    const meta = ctx.chatMetadata?.stgal_reading ?? null;
    return {
        text: root?.querySelector('.igs-dialog-layer .igs-text')?.textContent?.trim() ?? null,
        notice: root?.querySelector('[data-stgal-notice]')?.textContent?.trim() ?? null,
        panel: Boolean(root?.querySelector('[data-stgal-save-panel]')),
        dialogBar: [...(root?.querySelectorAll('#igs-dialog-bar [data-act]') ?? [])].map((b) => b.getAttribute('data-act')),
        count: root?.querySelector('[data-stgal-save-count]')?.textContent ?? null,
        items: [...(root?.querySelectorAll('.stgal-saves-item') ?? [])].map((b) => ({ key: b.getAttribute('data-stgal-slot'), text: b.textContent.replace(/\s+/g, ' ').trim() })),
        meta: meta ? { quick: meta.quick ?? null, slots: (meta.slots ?? []).map((s) => ({ key: s.key, name: s.name, floor: s.floor, page: s.page, place: s.place })) } : null,
    };
});
const clickIn = (sel) => page.locator(`#stgal-root ${sel}`).first().click();
const act = (id) => page.evaluate((v) => document.querySelector(`#stgal-root [data-act="${v}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), id);
const clickBar = async (id) => { await clickIn(`#igs-dialog-bar [data-act="${id}"]`); await sleep(250); };
const waitNoticeGone = () => page.waitForFunction(() => !document.querySelector('#stgal-root [data-stgal-notice]'), null, { timeout: 8000 }).catch(() => {});
const openReader = async () => {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(700);
    // 有续读提示就收起（不跳转）
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-resume="latest"]')?.click());
    await sleep(200);
};
const closeReader = async () => { await act('close'); await sleep(600); };
const openPanel = async () => {
    // 顶栏可能收起：先展开
    await page.evaluate(() => {
        const t = document.querySelector('#stgal-root [data-act="toggle-bar"]');
        if (t?.getAttribute('aria-expanded') === 'false') t.click();
    });
    await sleep(150);
    await clickIn('#igs-ctrl-bar [data-act="save-panel"]');
    await page.waitForSelector('#stgal-root [data-stgal-save-panel]', { timeout: 5000 });
    await sleep(200);
};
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
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
        };
    });
    check('已打开一个聊天', Boolean(original.chatId), original.chatId);
    if (!original.enabled) { await setEnabled(true); await sleep(1500); }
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

    // 1. 快捷栏 6 键；没有快速档时快读给提示
    await openReader();
    let s = await state();
    check('快捷栏默认：上一轮、上一页、下一页、下一轮、快速存档、快速读档', JSON.stringify(s.dialogBar) === '["prev-turn","prev","next","next-turn","quick-save","quick-load"]', JSON.stringify(s.dialogBar));
    await clickBar('quick-load');
    s = await state();
    check('没有快速档：快读提示「还没有快速存档」，不跳转', s.notice === '还没有快速存档' && s.text === '五楼第三句', JSON.stringify({ n: s.notice, t: s.text }));
    const noticeBlocks = await page.evaluate(() => {
        const n = document.querySelector('#stgal-root [data-stgal-notice]');
        return n ? getComputedStyle(n).pointerEvents : 'none';
    });
    check('轻提示不挡操作（pointer-events: none）', noticeBlocks === 'none', noticeBlocks);

    // 2. 快存 → 翻走 → 快读回原位
    await clickBar('prev-turn'); await clickBar('next');
    check('三楼第二句', (await state()).text === '三楼第二句');
    await clickBar('quick-save');
    s = await state();
    check('快存：提示「已快速存档：第 N 楼 · 第 2 页」并写一次元数据', s.notice === `已快速存档：第 ${base + 2} 楼 · 第 2 页` && (await metaWrites()) === 1,
        JSON.stringify({ n: s.notice, w: await metaWrites() }));
    check('快速档记了楼页与地点', s.meta?.quick?.floor === base + 2 && s.meta?.quick?.page === 1 && s.meta?.quick?.place === '放学后的教室', JSON.stringify(s.meta?.quick));
    await clickBar('prev'); await clickBar('next-turn');
    check('翻走到五楼', (await state()).text === '五楼第一句', (await state()).text);
    check('翻页不写元数据', (await metaWrites()) === 1, String(await metaWrites()));
    await clickBar('quick-load');
    check('快读：回到三楼第二句', (await state()).text === '三楼第二句', (await state()).text);
    await waitNoticeGone();

    // 3. 存档面板：存到新档位、改名、覆盖、删除
    await openPanel();
    s = await state();
    check('面板：快速档在列表、计数 0/10', s.count === '0/10' && s.items[0]?.key === 'quick', JSON.stringify({ c: s.count, items: s.items }));
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press(' ');
    await sleep(250);
    check('浮层开着时推进键不推进', (await state()).text === '三楼第二句', (await state()).text);
    await clickIn('[data-stgal-save="new"]');
    await sleep(300);
    s = await state();
    const firstKey = s.meta?.slots?.[0]?.key;
    check('存到新档位：计数 1/10、写一次元数据、详情显示', s.count === '1/10' && (await metaWrites()) === 2 && Boolean(firstKey)
        && await page.locator(`#stgal-root [data-stgal-detail="${firstKey}"]`).count() === 1, JSON.stringify({ c: s.count, w: await metaWrites() }));
    await shot('panel-wide.png');

    await clickIn('[data-stgal-act="rename"]');
    await page.locator('#stgal-root [data-stgal-rename]').fill('雨夜告白前');
    await page.keyboard.press('Enter');
    await sleep(300);
    s = await state();
    check('改名：列表与元数据都更新，写一次元数据', s.meta?.slots?.[0]?.name === '雨夜告白前' && s.items.some((i) => i.text.includes('雨夜告白前')) && (await metaWrites()) === 3,
        JSON.stringify({ name: s.meta?.slots?.[0]?.name, w: await metaWrites() }));
    check('改名时 Esc / 回车没有关掉浮层', s.panel === true);

    // 覆盖：先关面板翻到一楼，再开面板覆盖
    await page.keyboard.press('Escape');
    await sleep(250);
    check('Esc 关浮层，演出还在', !(await state()).panel && await page.locator('#stgal-root .stgal-overlay').count() === 1);
    await clickBar('prev-turn');
    check('一楼第一句', (await state()).text === '一楼第一句');
    await openPanel();
    await clickIn(`[data-stgal-slot="${firstKey}"]`);
    await sleep(150);
    await clickIn('[data-stgal-act="overwrite"]');
    await sleep(150);
    s = await state();
    check('覆盖要确认：点了「覆盖」只出确认，档位没变', s.meta?.slots?.[0]?.floor === base + 2 && await page.locator('#stgal-root [data-stgal-act="confirm"]').count() === 1);
    await clickIn('[data-stgal-act="confirm"]');
    await sleep(300);
    s = await state();
    check('确认覆盖：档位换成一楼第 1 页，名字保留', s.meta?.slots?.[0]?.floor === base && s.meta.slots[0].page === 0 && s.meta.slots[0].name === '雨夜告白前', JSON.stringify(s.meta?.slots?.[0]));

    // 4. 存满 10 档，第 11 档被拒
    for (let i = 1; i < 10; i++) { await clickIn('[data-stgal-save="new"]'); await sleep(120); }
    s = await state();
    check('存满 10 档：计数 10/10', s.count === '10/10' && s.meta?.slots?.length === 10, JSON.stringify({ c: s.count, n: s.meta?.slots?.length }));
    const newDisabled = await page.locator('#stgal-root [data-stgal-save="new"]').isDisabled();
    check('满档后「存到新档位」禁用', newDisabled === true);
    const rejected = await page.evaluate(async () => {
        // 绕过禁用直接调：第 11 档被拒并提示
        const btn = document.querySelector('#stgal-root [data-stgal-save="new"]');
        btn.disabled = false;
        btn.click();
        await new Promise((r) => setTimeout(r, 250));
        return document.querySelector('#stgal-root [data-stgal-notice]')?.textContent?.trim() ?? '';
    });
    s = await state();
    check('第 11 档被拒并提示档位已满', rejected.includes('档位已满') && s.meta?.slots?.length === 10, rejected);
    await shot('panel-full.png');

    // 删除：要确认；取消不删
    const writesBeforeDelete = await metaWrites();
    const victim = s.meta.slots[0].key;
    await clickIn(`[data-stgal-slot="${victim}"]`);
    await sleep(150);
    await clickIn('[data-stgal-act="delete"]');
    await clickIn('[data-stgal-act="cancel"]');
    await sleep(150);
    check('删除点取消：不删', (await state()).meta?.slots?.length === 10);
    await clickIn('[data-stgal-act="delete"]');
    await clickIn('[data-stgal-act="confirm"]');
    await sleep(300);
    s = await state();
    check('确认删除：9/10，写一次元数据', s.count === '9/10' && s.meta?.slots?.length === 9 && (await metaWrites()) === writesBeforeDelete + 1, JSON.stringify({ c: s.count, w: await metaWrites() }));

    // 5. 读档 = 阅读；编辑存档所在楼后读档找回
    const named = s.meta.slots.find((x) => x.name === '雨夜告白前');
    check('改过名的档还在', Boolean(named));
    await page.keyboard.press('Escape');
    await sleep(200);
    await clickBar('next-turn'); await clickBar('next'); await clickBar('next');
    check('三楼第三句', (await state()).text === '三楼第三句');
    await openPanel();
    await clickIn('[data-stgal-save="new"]');
    await sleep(300);
    const editedKey = (await state()).meta.slots[0].key;
    await page.keyboard.press('Escape');
    await page.evaluate(async ({ idx, lines }) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat[idx].mes = `[igs-scene:放学后的教室|黄昏|晴]${lines}`;
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_EDITED, idx);
    }, { idx: base + 2, lines: charLines(['编辑时插进来的一句', '三楼第一句', '三楼第二句', '三楼第三句']) });
    await sleep(900);
    await clickBar('next-turn');
    check('翻到五楼', (await state()).text === '五楼第一句');
    await openPanel();
    await clickIn(`[data-stgal-slot="${editedKey}"]`);
    await sleep(150);
    await clickIn('[data-stgal-act="read"]');
    await sleep(300);
    s = await state();
    check('编辑后读档：回到三楼第三句，提示「已找回最接近的位置」，面板关闭', s.text === '三楼第三句' && s.notice === '已找回最接近的位置' && !s.panel, JSON.stringify({ t: s.text, n: s.notice, p: s.panel }));
    const writesNow = await metaWrites();

    // 6. 窄屏 390：上下排列、不溢出
    // tt 经 CDP 连到 WebView2 时 viewportSize() 为 null，改用页面实际尺寸
const wide = page.viewportSize() ?? await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
    await page.setViewportSize({ width: 390, height: 844 });
    await sleep(400);
    await openPanel();
    await clickIn(`[data-stgal-slot="${editedKey}"]`);
    await sleep(200);
    const narrow = await page.evaluate(() => {
        const panel = document.querySelector('#stgal-root .stgal-save-panel').getBoundingClientRect();
        const stage = document.querySelector('#stgal-root .stgal-stage').getBoundingClientRect();
        const side = document.querySelector('#stgal-root .stgal-saves-side').getBoundingClientRect();
        const detail = document.querySelector('#stgal-root .stgal-saves-detail').getBoundingClientRect();
        const btn = document.querySelector('#stgal-root [data-stgal-act="read"]').getBoundingClientRect();
        return { inside: panel.left >= stage.left - 1 && panel.right <= stage.right + 1, stacked: detail.top >= side.bottom - 1, btnH: Math.round(btn.height) };
    });
    check('390px：面板在舞台内、左右栏改为上下排列', narrow.inside && narrow.stacked, JSON.stringify(narrow));
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-saves')?.scrollTo(0, 0));
    await shot('panel-390.png');
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-saves-detail')?.scrollIntoView({ block: 'end' }));
    await shot('panel-390-detail.png');
    await page.keyboard.press('Escape');
    await page.setViewportSize(wide);
    await sleep(300);
    check('只看不改：没有多写元数据', (await metaWrites()) === writesNow, String(await metaWrites()));
    await closeReader();

    // 7. 刷新、清掉本机进度：仅靠聊天元数据档位仍在
    await page.evaluate(async () => { await globalThis.SillyTavern.getContext().saveChat?.(); });
    await sleep(800);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 60000 });
    await ensureChat();
    await page.waitForFunction((tag) => globalThis.SillyTavern.getContext().chat.some((m) => m?.extra?.stgalTest === tag), TAG, { timeout: 30000 });
    await page.evaluate((chatId) => localStorage.removeItem(`stgal.reading:${chatId}`), original.chatId);
    await openReader();
    await openPanel();
    s = await state();
    check('刷新后没有本机进度：档位 10 个仍在（9 + 刚存的 1），快速档仍在、改过的名字仍在',
        s.count === '10/10' && s.items[0]?.key === 'quick' && s.items.some((i) => i.text.includes('雨夜告白前')), JSON.stringify({ c: s.count, items: s.items.map((i) => i.key + ':' + i.text.slice(0, 16)), metaQuick: Boolean(s.meta?.quick) }));
    await clickIn('[data-stgal-slot="quick"]');
    await clickIn('[data-stgal-act="read"]');
    await sleep(300);
    check('刷新后快速档仍能读（三楼第二句）', (await state()).text === '三楼第二句', (await state()).text);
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
            await ctx.saveChat?.();
            await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, ctx.chat.length);
        }, { tag: TAG, orig: original }).catch((e) => console.log('恢复失败', e));
        const left = await page.evaluate((tag) => globalThis.SillyTavern.getContext().chat.filter((m) => m?.extra?.stgalTest === tag).length, TAG).catch(() => -1);
        check('已删除测试楼层并恢复原进度与档位', left === 0, String(left));
        if (!original.enabled) await setEnabled(false).catch(() => {});
    }
    const relevant = errors.filter((e) => /stgal|ST-GaL|reading|save/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await sleep(1200);
    await session.close();
}

console.log(checker.ok ? `\n=== 存档读档 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
