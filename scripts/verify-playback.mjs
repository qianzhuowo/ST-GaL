// L5 播放自查（ST / tt）：造 3 楼测试聊天（AI 4 句 / 用户 / AI 3 句），验证
// 打字机（慢档逐字、等待符号隐藏、空格先显示整页再翻页、换到瞬间档立即显示全）、
// 跳过已读（停在第一个未读页并提示）、强制跳过（Shift+F 跳到最新、期间不写聊天元数据）、
// 自动播放（按字数等待、到最新暂停不关闭、目录开着暂停、关目录后继续、手动翻页不关）、
// 快捷键（焦点在酒馆输入框时不响应、Esc 退出）、设置面板三项设置存这台浏览器、
// 版面（宽屏与 390px：角标不与场景标签、续读提示、轻提示、宿主右上角浮层相交，后三者两两不相交）。
// 截图到 scripts/.out/playback/。结束时恢复播放设置、阅读进度与元数据；测试楼（extra.stgalTest = 'playback'）留在聊天里下次复用（lib/test-floors）。
// 用法：node scripts/verify-playback.mjs [--tt]
import { mkdirSync, writeFileSync } from 'node:fs';
import { openSession, createChecker, isTT, viewportOf, openSettings, closeSettings, useWindowMode } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const OUT = new URL('./.out/playback/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
// 断言按全屏遮罩写（舞台铺满视口、点画面）：开头设成全屏遮罩，收尾恢复（默认是电脑浮窗）
const restoreWindow = await useWindowMode(page, 'overlay');
// 选项的其他来源（P13）会在最新楼末页出「使用物品」（有物品模块、背包非空的环境）或常用行动，自动播放 / 跳过会停在选项处：
// 本脚本测的是「到最新」，只在内存里关掉这两个来源，收尾恢复
const savedChoices = await page.evaluate(() => {
    const c = globalThis.SillyTavern.getContext().extensionSettings.stgal?.choices;
    if (!c) return null;
    const was = JSON.stringify(c);
    c.itemButton = false;
    c.quickActions = [];
    return was;
});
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

const TAG = 'playback';
const A = ['一楼第一句，放学铃响了，教室里只剩我们两个人。夕阳从窗外斜斜地照进来，把课桌的影子拉得很长很长，她把书包抱在怀里，迟迟没有起身。', '一楼第二句：她终于抬起头，小声问我今天能不能一起走到车站。', '一楼第三句', '一楼第四句'];
const C = ['三楼第一句', '三楼第二句：窗外的夕阳刚好落在黑板上。', '三楼第三句'];
const FLOORS = [
    { user: false, mes: `[igs-scene:放学后的教室|黄昏|晴]${A.map((l) => `[igs-char:白石纱织|开心|${l}]`).join('')}` },
    { user: true, mes: '一起回家吧。' },
    { user: false, mes: C.map((l) => `[igs-char:白石纱织|开心|${l}]`).join('') },
];

const ensureChat = async () => {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
};

// 聊天元数据写入计数（同 verify-progress：就地换 saveMetadata，不按网络请求计）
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
    const stage = root?.querySelector('.stgal-stage');
    const text = root?.querySelector('.igs-dialog-layer .igs-text');
    const rest = text?.querySelector('.stgal-type-rest');
    const full = text?.textContent ?? null;
    const after = text ? getComputedStyle(text, '::after') : null;
    const badge = root?.querySelector('.stgal-play-badge');
    return {
        open: Boolean(root?.querySelector('.stgal-overlay')),
        full,
        shown: full == null ? null : full.slice(0, full.length - (rest?.textContent.length ?? 0)),
        restHidden: rest ? getComputedStyle(rest).visibility === 'hidden' : null,
        typewriter: text?.getAttribute('data-igs-typewriter') ?? null,
        waitOpacity: after && text?.hasAttribute('data-igs-wait') ? after.opacity : null,
        auto: stage?.getAttribute('data-stgal-auto') ?? null,
        skip: stage?.getAttribute('data-stgal-skip') ?? null,
        pause: stage?.getAttribute('data-stgal-pause') ?? null,
        badge: badge?.textContent.trim() ?? null,
        notice: root?.querySelector('[data-stgal-notice]')?.textContent.trim() ?? null,
        index: Boolean(root?.querySelector('[data-stgal-index]')),
        autoBtn: root?.querySelector('[data-act="auto-play"]')?.getAttribute('aria-pressed') ?? null,
        skipBtn: root?.querySelector('[data-act="skip-read"]') ? root.querySelector('[data-act="skip-read"]').getAttribute('title') : null,
    };
});
const act = (id) => page.evaluate((v) => document.querySelector(`#stgal-root [data-act="${v}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), id);
// 播放设置在设置浮层「播放」页；改完总是关浮层：演出原本开着时只关浮层（按键回到演出），
// 演出是为设置才打开的（收尾时演出已关）则一并关掉——否则 tt 复用同一页面时，浮层会留给下一个脚本挡住点击
const setPlay = async (field, value) => {
    await openSettings(page, 'play');
    const ok = await page.evaluate(({ field, value }) => {
        const sel = document.querySelector(`#stgal-settings [data-stgal-play="${field}"]`);
        if (!sel) return false;
        sel.value = value;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
    }, { field, value });
    await closeSettings(page);
    return ok;
};
const key = async (k) => { await page.keyboard.press(k); await sleep(120); };
/** 等到条件成立，返回用时（ms）；超时返回 -1 */
const waitUntil = async (fn, timeout) => {
    const t0 = Date.now();
    while (Date.now() - t0 < timeout) {
        if (await fn(await state())) return Date.now() - t0;
        await sleep(50);
    }
    return -1;
};
const openReader = async () => {
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(700);
};

const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);

let original = null;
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
            playback: localStorage.getItem('stgal.playback'),
        };
    });
    check('已打开一个聊天', Boolean(original.chatId), original.chatId);
    if (!original.enabled) { await setEnabled(true); await sleep(1500); }
    await page.evaluate((chatId) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
    }, original.chatId);
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    await sleep(1200);

    await openSettings(page, 'play');
    // 0. 设置面板：三项设置都在，默认瞬间 / 中 / 只跳已读
    const panel = await page.evaluate(() => Object.fromEntries(['typeSpeed', 'autoSpeed', 'skipMode'].map((f) => {
        const sel = document.querySelector(`#stgal-settings [data-stgal-play="${f}"]`);
        return [f, sel ? [...sel.options].map((o) => o.value).join(',') : null];
    })));
    check('设置面板有打字速度、自动播放速度、跳过三项', panel.typeSpeed === 'instant,fast,medium,slow' && panel.autoSpeed === 'fast,medium,slow' && panel.skipMode === 'read,all', JSON.stringify(panel));
    const keysTable = await page.evaluate(() => document.querySelectorAll('#stgal-settings .stgal-shortcut-table tr').length);
    check('设置面板列出快捷键', keysTable >= 15, String(keysTable));
    await setPlay('typeSpeed', 'slow');
    await setPlay('autoSpeed', 'medium');
    await setPlay('skipMode', 'read');
    const stored = await page.evaluate(() => localStorage.getItem('stgal.playback'));
    check('播放设置存在这台浏览器（stgal.playback）', stored === '{"typeSpeed":"slow","autoSpeed":"medium","skipMode":"read"}', String(stored));

    // 1. 打字机：上一轮到一楼第一句，慢档逐字
    await openReader();
    let s = await state();
    check('打开演出：停在最新一句', s.full === C[2], s.full);
    check('工具栏有自动播放、跳过按钮', s.autoBtn === 'false' && s.skipBtn === '跳过已读', JSON.stringify({ a: s.autoBtn, k: s.skipBtn }));
    await act('prev-turn');
    await sleep(250);
    s = await state();
    check('慢档：打字中只显示前几个字，其余占位不可见，等待符号隐藏',
        s.full === A[0] && s.typewriter === 'running' && s.shown.length > 0 && s.shown.length < A[0].length && s.restHidden === true && (s.waitOpacity === null || s.waitOpacity === '0'),
        JSON.stringify({ shown: s.shown, tw: s.typewriter, rest: s.restHidden, wait: s.waitOpacity }));
    await shot('typing.png');
    await sleep(600);
    const later = (await state()).shown.length;
    check('字随时间增加', later > s.shown.length, `${s.shown.length} → ${later}`);
    await key('Space');
    s = await state();
    check('打字中按空格：先显示整页，不翻页', s.full === A[0] && s.shown === A[0] && s.typewriter === 'complete', JSON.stringify({ shown: s.shown, tw: s.typewriter }));
    await key('Space');
    s = await state();
    check('再按空格：翻到下一页并重新打字', s.full === A[1] && s.typewriter === 'running', JSON.stringify({ full: s.full, tw: s.typewriter }));
    await page.locator('#stgal-root .stgal-adv').click({ position: { x: 200, y: 200 } });
    await sleep(120);
    s = await state();
    check('打字中点画面同样先显示整页', s.full === A[1] && s.shown === A[1], JSON.stringify({ full: s.full, shown: s.shown }));
    await setPlay('typeSpeed', 'instant');
    await key('Space');
    s = await state();
    check('瞬间档：翻页直接显示整页', s.full === A[2] && s.shown === A[2] && s.typewriter === 'complete', JSON.stringify({ full: s.full, tw: s.typewriter }));

    // 2. 跳过已读：回到本楼第一页（一楼四句都读过），F 跳过用户楼，停在第一个未读页（三楼第一句）
    await key('Space'); // 第四句也读过
    await key('Shift+ArrowLeft');
    check('Shift+← 回到本楼第一页', (await state()).full === A[0]);
    await countMetadataWrites();
    await key('KeyF');
    const tSkip = await waitUntil((x) => !x.skip, 3000);
    s = await state();
    check('F 跳过已读：跳过已读页与用户楼，停在第一个未读页（三楼第一句）并提示', tSkip >= 0 && s.full === C[0] && /未读/.test(s.notice ?? ''), JSON.stringify({ full: s.full, notice: s.notice, tSkip }));

    // 3. 强制跳过：Shift+F 一路跳到最新，期间不写聊天元数据
    await key('Shift+KeyF');
    const tAll = await waitUntil((x) => !x.skip, 5000);
    s = await state();
    check('Shift+F 强制跳过：跳到最新并提示', tAll >= 0 && s.full === C[2] && /最新/.test(s.notice ?? ''), JSON.stringify({ full: s.full, notice: s.notice, tAll }));
    check('跳过期间不写聊天元数据（本机节流照旧）', await metaWrites() === 0, String(await metaWrites()));

    // 4. 跳过中按空格只停跳过
    await key('Shift+ArrowLeft');
    await key('Shift+KeyF');
    await key('Space');
    s = await state();
    check('跳过中按空格：停止跳过', s.skip === null, JSON.stringify({ skip: s.skip, full: s.full }));

    // 5. 自动播放：从三楼第一句开始，按字数等待后翻页
    await key('Shift+ArrowLeft');
    await key('KeyA');
    s = await state();
    check('A 开自动播放：按钮按下、角标出现', s.auto === '1' && s.autoBtn === 'true' && s.badge === '自动播放', JSON.stringify({ auto: s.auto, btn: s.autoBtn, badge: s.badge }));
    const t1 = await waitUntil((x) => x.full === C[1], 6000);
    check('中速：5 字的句子约 1.6 秒后翻页', t1 >= 1200 && t1 <= 3000, `${t1}ms`);
    const t2 = await waitUntil((x) => x.full === C[2], 8000);
    check('长句等得更久（19 字约 2.5 秒）', t2 > t1 && t2 <= 4500, `${t2}ms`);
    const tEnd = await waitUntil((x) => x.pause === 'end', 3000);
    s = await state();
    check('到最新：暂停但不关闭，角标提示', tEnd >= 0 && s.auto === '1' && /已到最新/.test(s.badge ?? ''), JSON.stringify({ pause: s.pause, badge: s.badge }));

    // 6. 手动翻页不关自动播放；目录开着暂停，关了继续
    await key('Shift+ArrowLeft');
    await key('KeyM');
    s = await state();
    check('M 打开目录', s.index === true);
    await sleep(3500);
    s = await state();
    check('目录开着：自动播放暂停（不翻页）', s.full === C[0] && s.pause === 'overlay' && s.auto === '1', JSON.stringify({ full: s.full, pause: s.pause }));
    await key('Escape');
    check('Esc 只关目录不退出演出', (await state()).open === true && (await state()).index === false);
    const tResume = await waitUntil((x) => x.full === C[1], 5000);
    check('关目录后继续自动播放', tResume >= 0, `${tResume}ms`);
    await key('KeyA');
    s = await state();
    check('再按 A 关闭自动播放', s.auto === null && s.autoBtn === 'false' && s.badge === null, JSON.stringify({ auto: s.auto, badge: s.badge }));

    // 7. 焦点在酒馆输入框：快捷键不归演出
    const before = (await state()).full;
    await page.evaluate(() => document.querySelector('#send_textarea')?.focus());
    await key('Space');
    await key('KeyA');
    s = await state();
    check('焦点在酒馆输入框时空格 / A 不推进、不开自动', s.full === before && s.auto === null, JSON.stringify({ full: s.full, auto: s.auto }));
    await page.evaluate(() => { const t = document.querySelector('#send_textarea'); if (t) { t.value = t.value.replace(/\s*a?$/i, ''); t.blur(); } });

    // 8. 版面：角标与场景标签、续读提示、轻提示、宿主右上角浮层（如小白X 头像 #lwb-argon-status）都不相交；
    //    场景标签、续读提示、轻提示两两不相交。造齐所有元素：退到一楼关掉再开（出续读提示），开自动播放（停在最新、角标「已到最新」），
    //    快速存档（出轻提示）。宽屏与 390px 各查一次（tt 不能改视口，只查当前尺寸）
    const layout = async (label, file) => {
        await key('Shift+ArrowLeft');
        await act('prev-turn');
        await sleep(300);
        await act('close');
        await sleep(600);
        await openReader();
        await act('auto-play');
        await act('quick-save');
        await sleep(300);
        const r = await page.evaluate(() => {
            const root = document.querySelector('#stgal-root');
            const rect = (el) => { const b = el.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; };
            const visible = (el) => { const cs = getComputedStyle(el); const b = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0 && b.width > 0 && b.height > 0; };
            const pick = (sel) => { const el = root.querySelector(sel); return el && visible(el) ? rect(el) : null; };
            // 宿主浮层：演出外面、fixed、可见、不是整屏的、叠在演出上面（z-index 不低于演出浮层）
            const overlayZ = Number(getComputedStyle(root.querySelector('.stgal-overlay')).zIndex) || 0;
            const host = [];
            for (const el of document.body.querySelectorAll('*')) {
                if (root.contains(el)) continue;
                const cs = getComputedStyle(el);
                if (cs.position !== 'fixed' || !visible(el) || !(Number(cs.zIndex) >= overlayZ)) continue;
                const b = el.getBoundingClientRect();
                if (b.width >= innerWidth * 0.9 || b.bottom <= 0 || b.top >= innerHeight) continue;
                host.push({ name: el.id ? '#' + el.id : el.tagName.toLowerCase() + '.' + String(el.className).split(/\s+/)[0], ...rect(el) });
            }
            return { badge: pick('.stgal-play-badge'), badgeText: root.querySelector('.stgal-play-badge')?.textContent.trim() ?? null,
                scene: pick('.stgal-adv-scene'), resume: pick('.stgal-resume'), notice: pick('[data-stgal-notice]'),
                stage: pick('.stgal-stage'), host };
        });
        const hit = (a, b) => Boolean(a && b) && a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.t < b.b - 0.5 && b.t < a.b - 0.5;
        const inside = (a, o) => Boolean(a && o) && a.l >= o.l - 1 && a.r <= o.r + 1 && a.t >= o.t - 1 && a.b <= o.b + 1;
        check(`${label}：几个浮层都在（角标、场景标签、续读提示、轻提示）`, Boolean(r.badge && r.scene && r.resume && r.notice), JSON.stringify({ badge: r.badge, scene: r.scene, resume: r.resume, notice: r.notice }));
        check(`${label}：角标完整显示在舞台内，文字没被截`, inside(r.badge, r.stage) && /已到最新/.test(r.badgeText ?? ''), JSON.stringify({ badge: r.badge, text: r.badgeText }));
        const others = [['场景标签', r.scene], ['续读提示', r.resume], ['轻提示', r.notice], ...r.host.map((h) => [`宿主 ${h.name}`, h])];
        const bad = others.filter(([, o]) => hit(r.badge, o)).map(([n]) => n);
        check(`${label}：角标不与场景标签、续读提示、轻提示、宿主浮层相交`, bad.length === 0, `相交：${bad.join('、') || '无'}；宿主浮层 ${r.host.map((h) => h.name).join('、') || '无'}`);
        const pairs = [['场景标签', r.scene, '续读提示', r.resume], ['场景标签', r.scene, '轻提示', r.notice], ['续读提示', r.resume, '轻提示', r.notice]];
        const badPairs = pairs.filter(([, a, , b]) => hit(a, b)).map(([x, , y]) => `${x}×${y}`);
        check(`${label}：场景标签、续读提示、轻提示两两不相交`, badPairs.length === 0, `${badPairs.join('、') || '无'} ${JSON.stringify({ scene: r.scene, resume: r.resume, notice: r.notice })}`);
        await shot(file);
        await act('auto-play');
        await sleep(200);
    };
    const wide = await viewportOf(page);
    await layout(`宽屏 ${wide.width}px`, 'auto.png');
    if (!isTT) {
        await page.setViewportSize({ width: 390, height: 844 });
        await sleep(500);
        await layout('390px', 'auto-390.png');
        await page.setViewportSize(wide);
        await sleep(300);
    }

    // 9. Esc 退出
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus());
    await key('Escape');
    await sleep(400);
    check('没有浮层时 Esc 退出演出', (await state()).open === false);
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.click()).catch(() => {});
    await restoreGetContext().catch(() => {});
    if (original) {
        await page.evaluate((orig) => {
            const ctx = globalThis.SillyTavern.getContext();
            if (orig.meta === null) delete ctx.chatMetadata.stgal_reading;
            else ctx.chatMetadata.stgal_reading = JSON.parse(orig.meta);
            if (orig.local === null) localStorage.removeItem(`stgal.reading:${orig.chatId}`);
            else localStorage.setItem(`stgal.reading:${orig.chatId}`, orig.local);
            if (orig.playback === null) localStorage.removeItem('stgal.playback');
            else localStorage.setItem('stgal.playback', orig.playback);
            const s = ctx.extensionSettings.stgal;
            if (s && orig.layout) s.layout = orig.layout;
            ctx.saveSettingsDebounced?.();
        }, original).catch((e) => console.log('恢复失败', e));
        const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
        // 面板上的下拉也回到原值（页面内存里的设置与本机一致）
        const orig = original.playback ? JSON.parse(original.playback) : { typeSpeed: 'instant', autoSpeed: 'medium', skipMode: 'read' };
        for (const [f, v] of Object.entries(orig)) await setPlay(f, v).catch(() => {});
        if (original.playback === null) await page.evaluate(() => localStorage.removeItem('stgal.playback')).catch(() => {});
        check('测试楼留在聊天里，已恢复设置与进度', kept.ok, JSON.stringify(kept));
        if (!original.enabled) await setEnabled(false).catch(() => {});
    }
    const relevant = errors.filter((e) => /stgal|ST-GaL|playback/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await sleep(1200);
    await page.evaluate((w) => { if (w) globalThis.SillyTavern.getContext().extensionSettings.stgal.choices = JSON.parse(w); }, savedChoices).catch(() => {});
await restoreWindow();
// 等防抖保存发出去再关：ST 的 close 只等下一次 /api/settings/save，可能是更早那次；tt 的 close 不代为落盘
await sleep(2500);
    await session.close();
}

console.log(checker.ok ? `\n=== 播放 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
