// P6 选项按钮真实验证（ST / tt）：node scripts/verify-choices.mjs [--tt]
// 推几楼测试楼（带 extra.stgalTest），逐项检查：
// 1. 标签选项、正文兜底选项都能显示（data-stgal-choice-source = tag / body）；同楼两者都有时以标签为准；
// 2. 旧楼（不是最新楼）、最新楼的非最后一页不显示；
// 3. 点选项：酒馆输入框里是选项文本、发送按钮被点了一次（点击在捕获阶段被拦下，不会真发；生成接口也被 page.route 挡住），选项收起；
// 4. 「只填入」模式：输入框有文本、发送按钮没被点；
// 5. 数字键 2 选第 2 项；↑↓ 高亮后回车选定；Esc 收起；
// 6. 自动播放停在选项页（data-stgal-pause="choice"）；跳过停在选项页；
// 7. 换 3 套皮肤（渐变黑幕 / 日间简约 / 西欧古典切图）样式正常，切图皮肤用 choice / choice-hover 切图；
// 8. 390px 窄屏：选项在舞台内、不压对话框、每个都点得到（tt 改不了视口，跳过）。
// 截图到 scripts/.out/choices/；测试楼（extra.stgalTest = 'choices'：旧楼 / 用户楼 / 标签选项楼）留在聊天里下次复用（lib/test-floors），
// 测「新楼到来」时临时推的楼（'choices-temp'）收尾删掉；清空输入框（恢复原内容），恢复选项设置、皮肤、布局、播放设置、阅读进度与总开关。
// 翻下一页用空格，不用 →：ST 在 document 上监听 →，在最后一楼按 → 会触发 swipe 生成。
import { mkdirSync, writeFileSync } from 'node:fs';
import { openSession, createChecker, isTT, openSettings, closeSettings, viewportOf, useWindowMode } from './lib/session.mjs';
import { useTestFloors, pushTempFloors, settleTestFloors } from './lib/test-floors.mjs';

const OUT = new URL('./.out/choices/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
// 断言按全屏遮罩写（舞台铺满视口、点画面）：开头设成全屏遮罩，收尾恢复（默认是电脑浮窗）
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

// 第二道保险：任何生成请求都挡掉并计数（正常情况下发送按钮的点击已被拦下，计数应为 0）
let blocked = 0;
await page.route((url) => /\/api\/.*generate/i.test(url.pathname), (route) => { blocked++; return route.abort(); });

const TAG = 'choices';
const say = (t) => `[igs-char:小雪|平和|${t}]`;
const MES_OLD = `${say('旧楼台词。')}[igs-choice:旧楼选项甲|旧楼选项乙]`;
// 最后一页是正文选项块本身（旁白）：同楼有标签时按钮用标签的选项，正文照常显示
const MES_TAG = `${say('第1页。')}${say('第2页。')}${say('第3页。')}\n请选择：\n1. 正文甲\n2. 正文乙\n[igs-choice:去海边|去山上|留在家里]`;
const MES_BODY = `${say('雨停了。')}\n\n接下来你要怎么做？\n1. 撑伞送她回家\n2. 一起在屋檐下等\n3. 先去便利店买伞`;
const MES_MANY = `${say('岔路口。')}[igs-choice:${Array.from({ length: 8 }, (_, i) => `第${i + 1}条路，走过去看看那边到底有什么`).join('|')}]`;
/** 保留的测试楼：旧 AI 楼（自带选项）、用户楼、最新楼（标签选项 + 正文选项块） */
const FLOORS = [{ mes: MES_OLD }, { mes: '嗯。', user: true }, { mes: MES_TAG }];

let cdp = null;
/** 截图：文件名对应的皮肤必须正是舞台当前挂的皮肤（data-igs-dialog-skin），且皮肤样式表已换成这套 */
const shot = async (name, skin) => {
    const on = await page.waitForFunction((id) => document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-igs-dialog-skin') === id
        && (document.getElementById('stgal-skin')?.textContent ?? '').includes(`[data-igs-dialog-skin="${id}"]`), skin, { timeout: 5000 }).then(() => true).catch(() => false);
    const now = await page.evaluate(() => document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-igs-dialog-skin') ?? null);
    check(`截图 ${name}：当前皮肤是 ${skin}`, on, String(now));
    const box = await page.locator('#stgal-root .stgal-stage').boundingBox();
    cdp ??= await page.context().newCDPSession(page);
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
const text = () => page.evaluate(() => document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '');
const key = async (k) => {
    await focusStage();
    const before = await text();
    for (let i = 0; i < 2; i++) {
        await page.keyboard.press(k);
        const changed = await page.waitForFunction((t) => (document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '') !== t, before, { timeout: 1500 })
            .then(() => true).catch(() => false);
        if (changed) return true;
    }
    return false;
};
const pick = async (attr, value, tab) => {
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
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
/** 测「新楼到来」：临时楼，收尾删掉 */
const push = (mes) => pushTempFloors(page, TAG, [{ mes }]);
const setModule = (id, on) => page.evaluate(([k, v]) => {
    const box = document.querySelector(`#stgal-settings-panel [data-stgal="mod-${k}"]`);
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, [id, on]);
const closeReader = async () => {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
};
const openReader = async () => {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });
    await page.waitForTimeout(600);
    await focusStage();
    await page.keyboard.press('End');
};
/** 等发送按钮被点（拦截）或输入框变成某段字 */
const waitSent = (n = 1) => page.waitForFunction((k) => (globalThis.__stgalSendTrap?.clicks.length ?? 0) >= k, n, { timeout: 5000 }).catch(() => {});
/** 选项容器、它的定位容器、各主按钮的位置 */
const geometry = () => page.evaluate(() => {
    const box = document.querySelector('#stgal-root .igs-option-bubbles');
    if (!box) return null;
    const r = box.getBoundingClientRect();
    const p = box.offsetParent.getBoundingClientRect();
    const buttons = [...box.querySelectorAll(':scope > .igs-option-bubble')].map((b) => { const q = b.getBoundingClientRect(); return { left: q.left, right: q.right, width: q.width }; });
    return { pos: box.dataset.igsPos, width: box.dataset.igsWidth, box: { left: r.left, right: r.right, width: r.width }, parent: { left: p.left, right: p.right }, buttons };
});
const hud = () => page.evaluate(() => {
    const el = document.querySelector('#stgal-root [data-stgal-hud]');
    return el ? { suppressed: el.hasAttribute('data-stgal-hud-suppressed'), opacity: getComputedStyle(el).opacity, visibility: getComputedStyle(el).visibility } : null;
});
/** 当前显示的选项：来源 + 文本 */
const bubbles = () => page.evaluate(() => {
    const box = document.querySelector('#stgal-root .igs-option-bubbles');
    if (!box) return null;
    return { source: box.getAttribute('data-stgal-choice-source'), options: [...box.querySelectorAll(':scope > .igs-option-bubble:not([data-stgal-choice-items])')].map((b) => b.textContent.trim()) };
});
const waitBubbles = (on = true, timeout = 5000) => page.waitForFunction((on) => Boolean(document.querySelector('#stgal-root .igs-option-bubbles')) === on, on, { timeout }).then(() => true).catch(() => false);
/** 拦截酒馆发送：捕获阶段截住 #send_but 的点击，记下当时输入框里的字；返回计数器读取函数 */
const armSendTrap = () => page.evaluate(() => {
    const trap = globalThis.__stgalSendTrap ??= { clicks: [], handler: null };
    trap.clicks = [];
    if (!trap.handler) {
        trap.handler = (event) => {
            if (!(event.target instanceof Element) || !event.target.closest('#send_but')) return;
            event.stopImmediatePropagation();
            event.preventDefault();
            trap.clicks.push(document.querySelector('#send_textarea')?.value ?? '');
        };
        window.addEventListener('click', trap.handler, true);
    }
});
const sendTrap = () => page.evaluate(() => ({ clicks: globalThis.__stgalSendTrap?.clicks ?? [], input: document.querySelector('#send_textarea')?.value ?? '' }));
const clearInput = () => page.evaluate(() => { const t = document.querySelector('#send_textarea'); if (t) { t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); } });
const focusStage = () => page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.focus({ preventScroll: true }));
/** 选项样式：容器与第一个按钮的计算样式、位置 */
const look = () => page.evaluate(() => {
    const box = document.querySelector('#stgal-root .igs-option-bubbles');
    const b = box?.querySelector('.igs-option-bubble');
    const stage = document.querySelector('#stgal-root .stgal-stage')?.getBoundingClientRect();
    const dialog = document.querySelector('#stgal-root .igs-dialog-layer .igs-dialog')?.getBoundingClientRect();
    if (!b || !stage) return null;
    const cs = getComputedStyle(b);
    const r = box.getBoundingClientRect();
    const hits = [...box.querySelectorAll('.igs-option-bubble')].map((el) => {
        el.scrollIntoView({ block: 'nearest' });
        const q = el.getBoundingClientRect();
        return document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2) === el;
    });
    return {
        bg: cs.backgroundImage !== 'none' ? cs.backgroundImage.slice(0, 50) : cs.backgroundColor,
        borderImage: cs.borderImageSource, color: cs.color, fontSize: cs.fontSize, height: b.offsetHeight,
        box: { left: r.left, right: r.right, top: r.top, bottom: r.bottom }, stage: { left: stage.left, right: stage.right, top: stage.top, bottom: stage.bottom },
        dialogTop: dialog?.top ?? null, overflowY: getComputedStyle(box).overflowY, scrollable: box.scrollHeight > box.clientHeight + 1,
        overflowX: box.scrollWidth > box.clientWidth + 1, hits,
    };
});

let original = null;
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
            choices: s.choices ? JSON.stringify(s.choices) : null,
            skin: s.theme?.skin ?? 'gradient-veil',
            layout: s.layout ?? 'adv',
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
            playback: localStorage.getItem('stgal.playback'),
            input: document.querySelector('#send_textarea')?.value ?? '',
            enabled: s.enabled !== false,
            modules: { items: s.modules?.items === true, stats: s.modules?.stats === true, hud: s.modules?.hud === true },
        };
    });
    check('已打开一个聊天', Boolean(original.chatId), original.chatId);
    if (!original.enabled) {
        await setEnabled(true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    await armSendTrap();
    // 第一张截图是渐变黑幕：先切到它（不依赖用户当前皮肤）
    await pick('data-stgal-theme="skin"', 'gradient-veil', 'look');
    await page.evaluate(({ chatId }) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
        localStorage.setItem('stgal.playback', JSON.stringify({ typeSpeed: 'instant', autoSpeed: 'fast', skipMode: 'read' }));
        const s = ctx.extensionSettings.stgal;
        s.choices = { bodyFallback: true, clickAction: 'send', fontSize: 14, position: 'top-left', widthFollowsText: false, itemButton: true, quickActions: [] };
        s.layout = 'adv';
    }, { chatId: original.chatId });
    await clearInput();
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });
    await page.waitForFunction(() => /正文乙/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 10000 })
        .catch(async (e) => { throw new Error(`打开后没停在最新楼末页：${await text()} / ${await page.evaluate(() => document.querySelector('#stgal-root .stgal-stage')?.innerText.slice(0, 200))}`, { cause: e }); });

    // 1. 标签选项（同楼也有正文选项块，以标签为准）
    let b = (await waitBubbles()) ? await bubbles() : null;
    check('标签选项显示在最新楼最后一页，同楼正文选项块不混用', b?.source === 'tag' && b.options.join('|') === '去海边|去山上|留在家里', JSON.stringify(b));
    let l = await look();
    check('选项在对话框上方、舞台之内', l && l.dialogTop != null && l.box.bottom <= l.dialogTop + 1 && l.box.top >= l.stage.top && l.fontSize === '14px', JSON.stringify(l && { box: l.box, dialogTop: l.dialogTop, fontSize: l.fontSize }));
    await shot('dark-gradient-veil.png', 'gradient-veil');

    // 2. 非最后一页、旧楼不显示
    await key('ArrowLeft');
    check('最新楼的非最后一页不显示', await waitBubbles(false));
    await focusStage();
    await page.keyboard.press('BracketLeft'); // 上一轮 → 旧 AI 楼
    await page.waitForFunction(() => /旧楼台词/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 5000 });
    check('旧楼不显示（它有自己的选项标签）', await waitBubbles(false) && !(await bubbles()));
    await focusStage();
    await page.keyboard.press('End');
    check('回到最新楼最后一页又显示', await waitBubbles());

    // 5a. Esc 收起；翻走再回来重新显示
    await focusStage();
    await page.keyboard.press('Escape');
    check('Esc 收起选项（演出不退出）', await waitBubbles(false) && await page.evaluate(() => Boolean(document.querySelector('#stgal-root .stgal-overlay'))));
    await key('ArrowLeft');
    await key('Space');
    check('翻走再回来重新显示', await waitBubbles());

    // 3. 点选项：输入框是选项文本、发送被拦截且只点一次
    await page.click('#stgal-root .igs-option-bubble[data-stgal-choice="1"]');
    let t = await sendTrap();
    check('点选项：输入框是选项文本，发送按钮点了一次（已拦截）', t.clicks.length === 1 && t.clicks[0] === '去山上' && t.input === '去山上', JSON.stringify(t));
    check('点完选项收起', await waitBubbles(false));
    check('没有生成请求发出', blocked === 0, String(blocked));
    await clearInput();
    await armSendTrap();

    // 4. 正文兜底 + 数字键
    await push(MES_BODY);
    b = (await waitBubbles()) ? await bubbles() : null;
    check('正文末尾选项块兜底显示', b?.source === 'body' && b.options.join('|') === '撑伞送她回家|一起在屋檐下等|先去便利店买伞', JSON.stringify(b));
    await focusStage();
    await page.keyboard.press('Digit2');
    t = await sendTrap();
    check('数字键 2 选第 2 项并发送（已拦截）', t.clicks.length === 1 && t.clicks[0] === '一起在屋檐下等', JSON.stringify(t));
    await clearInput();
    await armSendTrap();

    // 5b. 只填入 + ↑↓ 回车
    await pick('data-stgal-choice="clickAction"', 'fill', 'play');
    await push(MES_BODY.replace('雨停了', '雪停了'));
    await waitBubbles();
    await focusStage();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.waitForFunction(() => document.activeElement?.matches?.('.igs-option-bubble[data-stgal-choice="1"]'), null, { timeout: 3000 }).catch(() => {});
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.querySelector('#send_textarea')?.value === '一起在屋檐下等', null, { timeout: 3000 }).catch(() => {});
    t = await sendTrap();
    check('只填入：↑↓ 回车选定后输入框有文本、发送按钮没被点', t.clicks.length === 0 && t.input === '一起在屋檐下等', JSON.stringify(t));
    await clearInput();
    await pick('data-stgal-choice="clickAction"', 'send', 'play');
    await armSendTrap();

    // 6. 自动播放 / 跳过停在选项页
    await push(MES_TAG.replace('第1页', '第一页'));
    await page.waitForFunction(() => /正文乙/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 5000 });
    await key('ArrowLeft');
    await key('ArrowLeft');
    await focusStage();
    await page.keyboard.press('KeyA');
    const paused = await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-stgal-pause') === 'choice', null, { timeout: 15000 }).then(() => true).catch(() => false);
    check('自动播放停在选项页（暂停：等你选择）', paused && /正文乙/.test(await text()) && Boolean(await bubbles()), await text());
    await page.keyboard.press('KeyA');
    await key('ArrowLeft');
    await key('ArrowLeft');
    await page.keyboard.press('Shift+KeyF');
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-stage')?.hasAttribute('data-stgal-skip') && /正文乙/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 8000 }).catch(() => {});
    const notice = await page.evaluate(() => document.querySelector('#stgal-root .stgal-notice')?.textContent ?? '');
    check('跳过停在选项页', /正文乙/.test(await text()) && Boolean(await bubbles()) && /选项/.test(notice), notice);

    // 7. 换皮肤
    await pick('data-stgal-theme="skin"', 'day-minimal', 'look');
    await waitBubbles();
    l = await look();
    check('亮色皮肤（日间简约）选项样式生效', l && l.color !== 'rgb(216, 213, 207)', JSON.stringify(l && { bg: l.bg, color: l.color }));
    await page.mouse.move(2, 2); // 鼠标还停在前面点过的选项上：移开，截常态
    await shot('light-day-minimal.png', 'day-minimal');
    await pick('data-stgal-theme="skin"', 'western-classic', 'look');
    await waitBubbles();
    await page.waitForFunction(() => getComputedStyle(document.querySelector('#stgal-root .igs-option-bubble')).borderImageSource.includes('choice.png'), null, { timeout: 5000 }).catch(() => {});
    l = await look();
    check('切图皮肤（西欧古典）用 choice.png', /western-classic\/choice\.png/.test(l?.borderImage ?? ''), l?.borderImage);
    await page.mouse.move(2, 2);
    await shot('image-western-classic.png', 'western-classic');
    await page.hover('#stgal-root .igs-option-bubble[data-stgal-choice="1"]');
    const hover = await page.evaluate(() => getComputedStyle(document.querySelector('#stgal-root .igs-option-bubble[data-stgal-choice="1"]')).borderImageSource);
    check('切图皮肤悬停换 choice-hover.png', /choice-hover\.png/.test(hover), hover);
    await shot('image-western-classic-hover.png', 'western-classic');
    await page.mouse.move(2, 2);

    // 8. 多选项 + 390px 窄屏
    await pick('data-stgal-theme="skin"', 'gradient-veil', 'look');
    await push(MES_MANY);
    await waitBubbles();
    l = await look();
    check('8 个选项：不横向溢出、纵向可滚动或放得下、都点得到', l && !l.overflowX && l.overflowY === 'auto' && l.hits.every(Boolean), JSON.stringify(l && { scrollable: l.scrollable, hits: l.hits }));
    if (isTT) {
        console.log('SKIP 390px 窄屏（tt 经 CDP 改不了视口）');
    } else {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-stage')?.getBoundingClientRect().width <= 390, null, { timeout: 5000 });
        await page.waitForFunction(() => {
            const box = document.querySelector('#stgal-root .igs-option-bubbles')?.getBoundingClientRect();
            const dialog = document.querySelector('#stgal-root .igs-dialog-layer .igs-dialog')?.getBoundingClientRect();
            return box && dialog && box.bottom <= dialog.top + 1;
        }, null, { timeout: 5000 }).catch(() => {});
        l = await look();
        const vp = await viewportOf(page);
        check('390px：选项在舞台内、不压对话框、不横向溢出、都点得到',
            l && l.box.left >= l.stage.left - 1 && l.box.right <= Math.min(l.stage.right, vp.width) + 1 && l.box.top >= l.stage.top && (l.dialogTop == null || l.box.bottom <= l.dialogTop + 1) && !l.overflowX && l.hits.every(Boolean),
            JSON.stringify(l && { box: l.box, stage: l.stage, dialogTop: l.dialogTop, scrollable: l.scrollable, hits: l.hits }));
        await shot('narrow-390.png', 'gradient-veil');
        await page.click('#stgal-root .igs-option-bubble[data-stgal-choice="0"]');
        t = await sendTrap();
        check('390px：点得到并发送（已拦截）', t.clicks.length === 1 && t.clicks[0].startsWith('第1条路'), JSON.stringify(t.clicks));
        // 字号调到 30px：8 个选项放不下，纵向滚动、不压对话框
        await clearInput();
        await armSendTrap();
        await pick('data-stgal-choice="fontSize"', '30', 'play');
        await push(MES_MANY.replace('岔路口', '另一个岔路口'));
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#stgal-root .igs-option-bubble') ?? document.body).fontSize === '30px', null, { timeout: 5000 }).catch(() => {});
        l = await look();
        check('390px + 30px 字号：选项纵向滚动、不横向溢出、不压对话框、滚到哪个都点得到',
            l && l.fontSize === '30px' && l.scrollable && !l.overflowX && (l.dialogTop == null || l.box.bottom <= l.dialogTop + 1) && l.hits.every(Boolean),
            JSON.stringify(l && { fontSize: l.fontSize, scrollable: l.scrollable, box: l.box, dialogTop: l.dialogTop }));
        await shot('narrow-390-scroll.png', 'gradient-veil');
        await pick('data-stgal-choice="fontSize"', '14', 'play');
        await page.setViewportSize({ width: 1280, height: 800 });
    }

    // ===== P13：常用行动、使用物品、压掉状态栏、位置与宽度、选项表（假 ACU）与骰子检定（假 AcuDice） =====
    await clearInput();
    await armSendTrap();
    // 状态栏在打开演出时决定要不要加载：先关演出、开模块（物品先于数值，数值结算时才读得到获得的物品）、再开演出
    await closeReader();
    await setModule('items', true);
    await setModule('stats', true);
    await setModule('hud', true);
    await page.waitForTimeout(800);
    const ITEM = 'STGAL怀表';
    await openReader();
    const ten = Array.from({ length: 10 }, (_, i) => `常用${i + 1}`).join('\n');
    await pick('data-stgal-choice="quickActions"', ten, 'play');
    const savedQuick = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.choices.quickActions);
    check('常用行动：填 10 条只留 8 条', Array.isArray(savedQuick) && savedQuick.length === 8 && savedQuick[7] === '常用8', JSON.stringify(savedQuick));
    await push(`[igs-scene:STGAL选项测试|白天|如常][igs-item:${ITEM}|1|一块旧怀表]${say('这个给你看。')}${say('收好哦。')}`);
    await page.waitForFunction(() => Boolean(document.querySelector('#stgal-root [data-stgal-choice-items]')), null, { timeout: 8000 }).catch(() => {});
    const quickTexts = await page.evaluate(() => [...document.querySelectorAll('#stgal-root [data-stgal-choice-quick] .igs-option-bubble')].map((b) => b.textContent.trim()));
    const hasItems = await page.evaluate(() => Boolean(document.querySelector('#stgal-root [data-stgal-choice-items]')));
    check('常用行动排成一行小按钮（8 条），最后是「使用物品」', quickTexts.length === 8 && quickTexts[0] === '常用1' && hasItems, JSON.stringify({ quickTexts, hasItems }));
    let h = await hud();
    check('选项出现时压掉状态栏（不可见）', h?.suppressed && h.opacity === '0' && h.visibility === 'hidden', JSON.stringify(h));
    await page.mouse.move(2, 2);
    await shot('quick-items.png', 'gradient-veil');
    await key('ArrowLeft');
    h = await hud();
    check('翻到非末页（没有选项）状态栏又出现', await waitBubbles(false) && h && !h.suppressed && h.opacity === '1', JSON.stringify(h));
    await key('Space');
    await waitBubbles();
    await page.click('#stgal-root [data-stgal-choice-quick] .igs-option-bubble');
    await waitSent();
    t = await sendTrap();
    check('点常用行动：输入框是这条行动、发送一次（已拦截）', t.clicks.length === 1 && t.clicks[0] === '常用1', JSON.stringify(t));

    // 使用物品：使用 / 交给在场角色 / 查看，各推一楼（选过的那组不再显示）
    const itemFlow = async (label, mes, pickAction, expect, sends = true) => {
        await clearInput();
        await armSendTrap();
        await push(mes);
        await page.waitForFunction(() => Boolean(document.querySelector('#stgal-root [data-stgal-choice-items]')), null, { timeout: 8000 }).catch(() => {});
        await page.click('#stgal-root [data-stgal-choice-items]');
        await page.waitForSelector(`#stgal-root [data-stgal-item="${ITEM}"]`, { timeout: 3000 }).catch(() => {});
        await page.click(`#stgal-root [data-stgal-item="${ITEM}"]`);
        await page.waitForSelector('#stgal-root [data-stgal-item-actions]', { timeout: 3000 }).catch(() => {});
        const actions = await page.evaluate(() => [...document.querySelectorAll('#stgal-root [data-stgal-item-actions] .igs-option-bubble')].map((b) => b.textContent.trim()));
        if (label === '交给小雪') {
            await page.mouse.move(2, 2);
            await shot('item-actions.png', 'gradient-veil');
        }
        await page.click(`#stgal-root ${pickAction}`);
        if (sends) await waitSent();
        else await page.waitForFunction((v) => document.querySelector('#send_textarea')?.value === v, expect, { timeout: 3000 }).catch(() => {});
        const r = await sendTrap();
        const ok = sends ? r.clicks.length === 1 && r.clicks[0] === expect : r.clicks.length === 0 && r.input === expect;
        check(`使用物品 · ${label}：输入框是「${expect}」${sends ? '、发送一次' : '、只填入不发送'}`, ok, JSON.stringify({ actions, r }));
        return actions;
    };
    await itemFlow('使用', say('要用吗？'), '[data-stgal-item-action="use"]', `我使用了【${ITEM}】`);
    const acts = await itemFlow('交给小雪', say('给我看看。'), '[data-stgal-give="小雪"]', `我把【${ITEM}】递给了小雪`);
    check('物品动作行：使用 / 交给在场角色 / 查看 / 返回', acts.join('|') === '使用|交给小雪|查看|返回', acts.join('|'));
    await itemFlow('查看', say('仔细看看。'), '[data-stgal-item-action="inspect"]', `我仔细查看了【${ITEM}】`);
    await itemFlow('台上没别人时「交给…」', '[igs-scene:STGAL空房间|夜|如常]房间里没有别人。', '[data-stgal-item-action="give"]', `我把【${ITEM}】递给了`, false);
    await clearInput();
    await armSendTrap();

    // 模块关掉：没有「使用物品」（常用行动照常）
    await setModule('stats', false);
    await push(say('关掉数值模块之后。'));
    await waitBubbles();
    await page.waitForFunction(() => !document.querySelector('#stgal-root [data-stgal-choice-items]'), null, { timeout: 5000 }).catch(() => {});
    check('数值模块关掉后没有「使用物品」按钮，常用行动仍在', await page.evaluate(() => !document.querySelector('#stgal-root [data-stgal-choice-items]') && Boolean(document.querySelector('#stgal-root [data-stgal-choice-quick]'))));
    await setModule('stats', true);
    await setModule('items', false);
    await push(say('关掉物品模块之后。'));
    await waitBubbles();
    await page.waitForTimeout(800);
    check('物品模块关掉后没有「使用物品」按钮', await page.evaluate(() => !document.querySelector('#stgal-root [data-stgal-choice-items]')));
    await setModule('items', true);
    await pick('data-stgal-choice="quickActions"', '', 'play');
    // 设置里关掉「使用物品」：背包里还有东西也不出按钮（后面量位置只看主选项）
    await pick('data-stgal-choice="itemButton"', false, 'play');
    await push(`${say('关掉物品按钮。')}[igs-choice:甲|乙]`);
    await waitBubbles();
    await page.waitForTimeout(500);
    check('设置关掉「使用物品」后不出按钮', await page.evaluate(() => !document.querySelector('#stgal-root [data-stgal-choice-items]')));

    // 位置三选一 × 宽度跟随文字 / 对话框
    const SHORT = '好';
    const LONG = '这是一个比较长的选项文字';
    await pick('data-stgal-choice="widthFollowsText"', true, 'play');
    for (const [pos, file] of [['top-left', 'pos-left-text.png'], ['top-center', 'pos-center-text.png'], ['top-right', 'pos-right-text.png']]) {
        await pick('data-stgal-choice="position"', pos, 'play');
        await push(`${say(`位置 ${pos}。`)}[igs-choice:${SHORT}|${LONG}]`);
        await waitBubbles();
        await page.waitForFunction((p) => document.querySelector('#stgal-root .igs-option-bubbles')?.dataset.igsPos === p, pos, { timeout: 3000 }).catch(() => {});
        const g = await geometry();
        const placed = g && (pos === 'top-left' ? Math.abs(g.box.left - g.parent.left - 16) <= 1.5
            : pos === 'top-right' ? Math.abs(g.parent.right - g.box.right - 16) <= 1.5
                : Math.abs((g.box.left + g.box.right) / 2 - (g.parent.left + g.parent.right) / 2) <= 1.5);
        const [a, b] = g?.buttons ?? [];
        check(`位置 ${pos} · 宽度跟随文字：容器贴在对应位置、短选项比长选项窄`, placed && g.width === 'text' && a && b && a.width + 20 < b.width, JSON.stringify(g));
        await page.mouse.move(2, 2);
        await shot(file, 'gradient-veil');
    }
    await pick('data-stgal-choice="widthFollowsText"', false, 'play');
    await push(`${say('跟随对话框。')}[igs-choice:${SHORT}|${LONG}]`);
    await waitBubbles();
    let g = await geometry();
    const [d0, d1] = g?.buttons ?? [];
    check('右上 · 跟随对话框：按钮等宽（约容器一半）、贴右', g?.width === 'dialog' && d0 && d1 && Math.abs(d0.width - d1.width) <= 1 && d0.width < g.box.width * 0.6 && g.box.right - d0.right < 12, JSON.stringify(g));
    await page.mouse.move(2, 2);
    await shot('pos-right-dialog.png', 'gradient-veil');
    await pick('data-stgal-choice="position"', 'top-center', 'play');
    await push(`${say('居中跟随对话框。')}[igs-choice:${SHORT}|${LONG}]`);
    await waitBubbles();
    g = await geometry();
    check('正上方 · 跟随对话框：按钮整行等宽', g?.buttons.length === 2 && Math.abs(g.buttons[0].width - g.buttons[1].width) <= 1 && g.buttons[0].width > g.box.width * 0.9, JSON.stringify(g));
    await pick('data-stgal-choice="position"', 'top-left', 'play');

    // 选项表（假 ACU）+ 骰子检定（假 AcuDice）：演出打开时订阅表更新，所以先关演出、装假对象、再打开
    await closeReader();
    await page.evaluate(() => {
        globalThis.__acuTable = [['row_id', '展示文本', '骰子命令'], [1, '撬开门锁', '检定 小雪 开锁'], [2, '转身离开', '']];
        globalThis.__acuCbs = [];
        globalThis.AutoCardUpdaterAPI = {
            exportTableAsJson: () => ({ s: { uid: 'sheet_stgal', name: '检定建议表', orderNo: 0, content: globalThis.__acuTable } }),
            registerTableUpdateCallback: (cb) => { globalThis.__acuCbs.push(cb); },
            unregisterTableUpdateCallback: (cb) => { globalThis.__acuCbs = globalThis.__acuCbs.filter((x) => x !== cb); },
        };
        const calls = [];
        globalThis.AcuDice = {
            calls,
            getAttributeValue: (n, a) => (n === '小雪' && a === '开锁' ? 60 : null),
            checkByCharacter: async (x) => { calls.push(x); return { roll: 25 }; },
            contest: async () => ({}),
        };
    });
    await openReader();
    await clearInput();
    await armSendTrap();
    await push(`${say('门锁着。')}\n你要：\n1. 正文甲\n2. 正文乙`);
    await page.waitForFunction(() => document.querySelector('#stgal-root .igs-option-bubbles')?.dataset.stgalChoiceSource === 'table', null, { timeout: 8000 }).catch(() => {});
    let b2 = await bubbles();
    check('选项表有内容时以表为准（不混用正文选项）', b2?.source === 'table' && b2.options.join('|') === '撬开门锁|转身离开', JSON.stringify(b2));
    check('打开演出时订阅了表更新', await page.evaluate(() => globalThis.__acuCbs.length === 1));
    await page.mouse.move(2, 2);
    await shot('acu-table.png', 'gradient-veil');
    await page.click('#stgal-root .igs-option-bubble[data-stgal-choice="0"]');
    await waitSent();
    t = await sendTrap();
    const diceCalls = await page.evaluate(() => globalThis.AcuDice.calls.length);
    check('带骰子命令的选项：骰点来自 AcuDice，结果以 <meta:检定结果> 随文本发出',
        diceCalls === 1 && t.clicks.length === 1 && t.clicks[0] === '撬开门锁。 <meta:检定结果>\n元叙事：小雪发起了【开锁】检定，1d100=25，需≤60，【困难成功】。\n</meta:检定结果>',
        JSON.stringify({ diceCalls, t }));
    await clearInput();
    await armSendTrap();
    // 表更新回调：加一行、通知演出，选项跟着变；骰子系统不在时按原命令文本发送，不带检定结果
    await page.evaluate(() => {
        globalThis.__acuTable.push([3, '从窗户翻进去', '检定 小雪 放轻脚步']);
        delete globalThis.AcuDice;
        for (const cb of globalThis.__acuCbs) cb();
    });
    await page.waitForFunction(() => document.querySelectorAll('#stgal-root .igs-option-bubbles > .igs-option-bubble').length === 3, null, { timeout: 5000 }).catch(() => {});
    b2 = await bubbles();
    check('ACU 填表回调后选项更新', b2?.options.join('|') === '撬开门锁|转身离开|从窗户翻进去', JSON.stringify(b2));
    await page.click('#stgal-root .igs-option-bubble[data-stgal-choice="2"]');
    await waitSent();
    t = await sendTrap();
    check('没有 AcuDice：按原命令文本发送、不伪造骰点', t.clicks.length === 1 && t.clicks[0] === '从窗户翻进去 检定 小雪 放轻脚步', JSON.stringify(t));
    await closeReader();
    check('关演出时退订了表更新', await page.evaluate(() => globalThis.__acuCbs.length === 0));
    await page.evaluate(() => { delete globalThis.AutoCardUpdaterAPI; delete globalThis.AcuDice; delete globalThis.__acuTable; delete globalThis.__acuCbs; });
    await clearInput();
    check('全程没有生成请求发出', blocked === 0, String(blocked));
    const metaWritten = await page.evaluate(() => JSON.stringify(globalThis.SillyTavern.getContext().chatMetadata ?? {}).includes('去山上'));
    check('选项没有写进聊天元数据', !metaWritten);
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        if (!isTT) await page.setViewportSize({ width: 1280, height: 800 }).catch(() => {});
        await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))).catch(() => {});
        await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
        if (original) {
            await page.evaluate((o) => {
                const ctx = globalThis.SillyTavern.getContext();
                const s = ctx.extensionSettings.stgal;
                if (o.choices === null) delete s.choices; else s.choices = JSON.parse(o.choices);
                s.layout = o.layout;
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
                if (o.playback === null) localStorage.removeItem('stgal.playback'); else localStorage.setItem('stgal.playback', o.playback);
                const t = document.querySelector('#send_textarea');
                if (t) { t.value = o.input; t.dispatchEvent(new Event('input', { bubbles: true })); }
                const trap = globalThis.__stgalSendTrap;
                if (trap?.handler) window.removeEventListener('click', trap.handler, true);
                delete globalThis.__stgalSendTrap;
            }, original);
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            await pick('data-stgal-theme="skin"', original.skin, 'look').catch(() => {});
            await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))).catch(() => {});
            const skin = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.theme?.skin).catch(() => '');
            const input = await page.evaluate(() => document.querySelector('#send_textarea')?.value ?? '').catch(() => null);
            check('测试楼留在聊天里、临时楼已删，恢复选项设置 / 皮肤 / 布局 / 播放设置 / 进度 / 输入框', kept.ok && skin === original.skin && input === original.input, `${JSON.stringify(kept)} / ${skin} / ${JSON.stringify(input)}`);
            if (!original.enabled) await setEnabled(false).catch(() => {});
            for (const [id, on] of Object.entries(original.modules).reverse()) {
                await setModule(id, on).catch(() => {});
                await page.waitForTimeout(600);
            }
            const mods = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.modules).catch(() => ({}));
            check('恢复物品 / 数值 / 状态栏模块开关', Object.entries(original.modules).every(([id, on]) => (mods?.[id] === true) === on), JSON.stringify(mods));
            await page.evaluate(() => { delete globalThis.AutoCardUpdaterAPI; delete globalThis.AcuDice; }).catch(() => {});
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|choice|option/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await restoreWindow();
    await session.close();
}

console.log(checker.ok ? `\n=== 选项 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
