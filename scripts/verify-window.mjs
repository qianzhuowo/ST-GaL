// P14 演出窗口五种模式真实验证（ST / tt）：node scripts/verify-window.mjs [--tt]
// 测试楼（extra.stgalTest = 'window'）留在聊天里下次复用（scripts/lib/test-floors.mjs 约定）；收尾恢复总开关、窗口设置、本机浮窗位置。
// 检查：
// 1. 五种窗口（pc / mobile / overlay 网页全屏 / dock 停靠 / embedded 楼层内嵌）都能打开、关闭，关掉后酒馆页面原样（没有残留节点、属性、内联变量）；
// 2. 演出开着时在设置里切窗口，旧窗口的 DOM 清干净（内嵌切走后根节点回到 body、楼层正文恢复；停靠切走后变量去掉）；
// 3. 网页全屏：舞台铺满视口、不留边；
// 4. 停靠：全宽、从页顶到酒馆输入区上沿，输入框露出可点，输入区变高时跟着变矮；关掉后输入区位置不变；
// 5. 内嵌：挂在最新 AI 楼的 .mes_text 之前、正文藏起；跟着 #chat 滚动；新楼到来挪到新楼、旧楼正文恢复；聊天重载后重新挂上；
//    编辑这楼时演出让位给编辑框、取消后回来；演出里的触摸不传到 document（酒馆 swipe 手势）；关掉后消息区恢复原样；
// 6. 390px：五种窗口各开一次，尺寸合理（浮窗夹在视口内、全屏 / 停靠全宽、内嵌占满消息栏且竖向）。
// 截图到 scripts/.out/window/。翻页只用空格，不按 →。
import { mkdirSync, writeFileSync } from 'node:fs';
import { openSession, createChecker, isTT, openSettings, closeSettings, isolateHostHiding, useWindowMode } from './lib/session.mjs';
import { useTestFloors, settleTestFloors, tempTag } from './lib/test-floors.mjs';

const OUT = new URL('./.out/window/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const sleep = (ms) => page.waitForTimeout(ms);

const TAG = 'window';
const FLOORS = [
    { mes: '[igs-scene:教室|放学后|晴]\n[igs-char:小雪|平和|窗口测试一。]\n[igs-char:小雪|平和|窗口测试二。]' },
    { mes: '好', user: true },
    { mes: '[igs-char:小雪|开心|最新楼第一句。]\n[igs-char:小雪|开心|最新楼第二句。]' },
];
const MODES = ['pc', 'mobile', 'overlay', 'dock', 'embedded'];

let cdp = null;
const cdpOf = async () => (cdp ??= await page.context().newCDPSession(page));
/** 截整个视口（停靠、内嵌要看到酒馆页面）；stageOnly 时只截舞台（窄屏上酒馆的抽屉可能盖在聊天上） */
const shot = async (name, stageOnly = false) => {
    const c = await cdpOf();
    const box = stageOnly ? await page.locator('#stgal-root .stgal-stage').boundingBox() : null;
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const clip = box ? { clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } } : {};
    const { data } = await c.send('Page.captureScreenshot', { format: 'png', ...clip });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};
const setMode = (m) => useWindowMode(page, m);
const openReader = async () => {
    await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 });
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay .stgal-stage', { state: 'attached', timeout: 10000 });
    await sleep(300);
};
const closeReader = async () => {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => !document.getElementById('stgal-root'), null, { timeout: 5000 }).catch(() => {});
};
const pickWindow = async (value) => {
    await openSettings(page, 'look');
    await page.evaluate((v) => {
        const el = document.querySelector('#stgal-settings [data-stgal-reader="window"]');
        el.value = v;
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }, value);
    await closeSettings(page);
    await sleep(300);
};
/** 演出与酒馆页面的状态 */
const state = () => page.evaluate(() => {
    const root = document.getElementById('stgal-root');
    const ov = root?.querySelector('.stgal-overlay');
    const st = root?.querySelector('.stgal-stage');
    const r = st?.getBoundingClientRect();
    const form = document.getElementById('form_sheld')?.getBoundingClientRect();
    const host = root?.closest('.mes');
    const mesList = [...document.querySelectorAll('#chat > .mes')];
    return {
        open: Boolean(root),
        window: ov?.getAttribute('data-stgal-window') ?? null,
        parent: root?.parentElement === document.body ? 'body' : root?.parentElement?.className ?? null,
        nextIsText: root?.nextElementSibling?.classList.contains('mes_text') ?? false,
        hostMesid: host ? Number(host.getAttribute('mesid')) : null,
        lastAiMesid: Number([...mesList].reverse().find((m) => m.getAttribute('is_user') !== 'true' && m.getAttribute('is_system') !== 'true')?.getAttribute('mesid') ?? -1),
        hostTextShown: host ? getComputedStyle(host.querySelector('.mes_block > .mes_text')).display !== 'none' : null,
        stage: r ? { left: Math.round(r.left), top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) } : null,
        stageShown: st ? getComputedStyle(root).display !== 'none' && r.height > 0 : false,
        vw: innerWidth,
        vh: innerHeight,
        formTop: form ? Math.round(form.top) : null,
        dockVar: root?.style.getPropertyValue('--stgal-dock-h') ?? '',
        embedAttrs: document.querySelectorAll('[data-stgal-embed]').length,
        hiddenTexts: [...document.querySelectorAll('#chat .mes_block > .mes_text')].filter((t) => getComputedStyle(t).display === 'none').length,
        rootsInChat: document.querySelectorAll('#chat #stgal-root').length,
    };
});
/** 关掉演出后酒馆页面是否原样：没有根节点、没有内嵌标记、所有楼的正文都显示、输入区位置与打开前一样 */
const pageClean = async (formTopBefore) => {
    const s = await state();
    return { ok: !s.open && s.embedAttrs === 0 && s.hiddenTexts === 0 && s.rootsInChat === 0 && (formTopBefore == null || s.formTop === formTopBefore), s };
};

let original = null;
let restoreWindow = null;
let restoreHiding = null;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    original = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        const s = ctx.extensionSettings.stgal ?? {};
        return {
            chatId: String(ctx.getCurrentChatId?.() ?? ''),
            reader: s.reader ? JSON.stringify(s.reader) : null,
            layout: s.layout,
            enabled: s.enabled !== false,
            winPc: localStorage.getItem('stgal.window:pc'),
            winMobile: localStorage.getItem('stgal.window:mobile'),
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
    await page.evaluate(() => {
        localStorage.removeItem('stgal.window:pc');
        localStorage.removeItem('stgal.window:mobile');
        globalThis.SillyTavern.getContext().extensionSettings.stgal.layout = 'adv';
    });
    restoreWindow = await setMode('pc');
    const formTop0 = (await state()).formTop;

    // ===== 1. 五种窗口：打开、关闭、页面原样 =====
    for (const m of MODES) {
        await setMode(m);
        await openReader();
        const s = await state();
        check(`${m}：打开，data-stgal-window = ${m}`, s.window === m && s.stageShown, JSON.stringify({ w: s.window, stage: s.stage }));
        if (m === 'pc') check('电脑浮窗：900 宽（视口内）、挂在 body', s.parent === 'body' && s.stage.width === Math.min(900, s.vw - 32), JSON.stringify(s.stage));
        if (m === 'mobile') check('窄屏浮窗：480 宽', s.stage.width === Math.min(480, s.vw - 32), JSON.stringify(s.stage));
        if (m === 'overlay') {
            check('网页全屏：舞台铺满视口、不留边', s.stage.left === 0 && s.stage.top === 0 && s.stage.width === s.vw && s.stage.height === s.vh, JSON.stringify(s));
            await shot('overlay-wide.png');
        }
        if (m === 'dock') {
            check('停靠：全宽，从页顶到输入区上沿', s.stage.left === 0 && s.stage.top === 0 && s.stage.width === s.vw && Math.abs(s.stage.top + s.stage.height - s.formTop) <= 2,
                JSON.stringify({ stage: s.stage, formTop: s.formTop }));
            const hit = await page.evaluate(() => {
                const t = document.getElementById('send_textarea').getBoundingClientRect();
                return document.elementFromPoint(t.left + t.width / 2, t.top + t.height / 2)?.id ?? '';
            });
            check('停靠：酒馆输入框露在外面、点得到', hit === 'send_textarea', hit);
            // 输入区变高（多行输入、快捷回复换行）：演出跟着变矮
            await page.evaluate(() => { document.getElementById('send_textarea').style.minHeight = '140px'; });
            await sleep(300);
            const s2 = await state();
            check('停靠：输入区变高时演出跟着变矮', s2.formTop < s.formTop && Math.abs(s2.stage.height - s2.formTop) <= 2, JSON.stringify({ before: s.stage.height, after: s2.stage.height, formTop: s2.formTop }));
            await page.evaluate(() => { document.getElementById('send_textarea').style.minHeight = ''; });
            await sleep(200);
            await shot('dock-wide.png');
        }
        if (m === 'embedded') await embeddedChecks();
        await closeReader();
        const clean = await pageClean(formTop0);
        check(`${m}：关闭后酒馆页面原样`, clean.ok, JSON.stringify(clean.s));
    }

    // ===== 2. 演出开着时切窗口：旧窗口的 DOM 清干净 =====
    await setMode('embedded');
    await openReader();
    await pickWindow('dock');
    let s = await state();
    check('内嵌 → 停靠：根节点回到 body、正文恢复、量了输入区', s.window === 'dock' && s.parent === 'body' && s.embedAttrs === 0 && s.hiddenTexts === 0 && s.dockVar !== '', JSON.stringify(s));
    await pickWindow('pc');
    s = await state();
    check('停靠 → 电脑浮窗：停靠变量去掉、900 宽', s.window === 'pc' && s.dockVar === '' && s.stage.width === Math.min(900, s.vw - 32), JSON.stringify(s));
    await pickWindow('embedded');
    s = await state();
    check('电脑浮窗 → 内嵌：挂进最新 AI 楼、没有内联几何', s.window === 'embedded' && s.hostMesid === s.lastAiMesid && await page.evaluate(() => !document.querySelector('#stgal-root .stgal-stage').style.left), JSON.stringify(s));
    await pickWindow('overlay');
    s = await state();
    check('内嵌 → 网页全屏：根节点回到 body、正文恢复', s.window === 'overlay' && s.parent === 'body' && s.embedAttrs === 0 && s.hiddenTexts === 0, JSON.stringify(s));
    await closeReader();
    check('切换后关闭：页面原样', (await pageClean(formTop0)).ok);

    // ===== 3. 390px =====
    const c = await cdpOf();
    const narrowOk = await c.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false }).then(() => true).catch(() => false);
    if (narrowOk) {
        await page.waitForFunction(() => innerWidth === 390, null, { timeout: 4000 }).catch(() => {});
        await sleep(400);
        for (const m of MODES) {
            await setMode(m);
            await openReader();
            const n = await state();
            let ok = false;
            if (m === 'pc' || m === 'mobile') ok = n.stage.width === 390 - 32 && n.stage.left >= 8 && n.stage.top >= 8 && n.stage.top + n.stage.height <= n.vh;
            if (m === 'overlay') ok = n.stage.width === 390 && n.stage.height === n.vh;
            if (m === 'dock') ok = n.stage.width === 390 && Math.abs(n.stage.height - n.formTop) <= 2;
            if (m === 'embedded') {
                // 消息栏的内容宽（.mes_block 去掉左右 padding；美化主题会给它加 padding）
                const textW = await page.evaluate(() => {
                    const b = document.querySelector('#stgal-root').parentElement;
                    const cs = getComputedStyle(b);
                    return Math.round(b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
                });
                ok = n.window === 'embedded' && Math.abs(n.stage.width - textW) <= 4 && n.stage.height > n.stage.width;
            }
            check(`390px ${m}：尺寸合理`, ok, JSON.stringify({ stage: n.stage, vh: n.vh, formTop: n.formTop }));
            await shot(`${m}-390.png`, m === 'embedded');
            await closeReader();
        }
        await c.send('Emulation.clearDeviceMetricsOverride');
        await page.waitForFunction(() => innerWidth > 390, null, { timeout: 4000 }).catch(() => {});
    } else {
        check('390px：设备尺寸覆盖不可用', false);
    }
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await cdp?.send('Emulation.clearDeviceMetricsOverride').catch(() => {});
        await closeReader().catch(() => {});
        await restoreWindow?.();
        if (original) {
            // 等「恢复之后才发出」的那次设置保存：只等响应可能接到更早一次还在路上的保存，关浏览器时最后的防抖保存还没发，
            // 服务器上就留下测试中途的窗口（tt 没有这个接口，等不到就算了）
            const saved = isTT ? null : page.waitForRequest((r) => r.url().includes('/api/settings/save'), { timeout: 10000 }).catch(() => null);
            await page.evaluate((o) => {
                const ctx = globalThis.SillyTavern.getContext();
                const s = ctx.extensionSettings.stgal;
                s.layout = o.layout;
                if (o.reader === null) delete s.reader; else s.reader = JSON.parse(o.reader);
                ctx.saveSettingsDebounced();
                const put = (k, v) => (v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v));
                put('stgal.window:pc', o.winPc);
                put('stgal.window:mobile', o.winMobile);
            }, original);
            const req = await saved;
            const res = await req?.response().catch(() => null);
            if (!isTT) check('收尾：设置已存回服务器', Boolean(res?.ok()));
            await restoreHiding?.();
            if (!original.enabled) {
                await page.evaluate(() => {
                    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
                    if (box && box.checked) { box.checked = false; box.dispatchEvent(new Event('change', { bubbles: true })); }
                });
            }
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里（3 楼），已恢复总开关 / 窗口 / 布局 / 浮窗位置', kept.ok, JSON.stringify(kept));
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal|reader|window/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await session.close();
}

/** 楼层内嵌的跟随、新楼、重载、编辑、手势 */
async function embeddedChecks() {
    let s = await state();
    check('内嵌：挂在最新 AI 楼的 .mes_text 之前、这楼正文藏起、只藏这一楼', s.hostMesid === s.lastAiMesid && s.nextIsText && s.hostTextShown === false && s.hiddenTexts === 1 && s.embedAttrs === 1,
        JSON.stringify(s));
    check('内嵌：宽屏 16:10、占满消息栏', s.stage && Math.abs(s.stage.width / s.stage.height - 1.6) < 0.05, JSON.stringify(s.stage));
    // 跟着聊天滚动：#chat 往上滚 60px，演出跟着下移 60px
    const scroll = await page.evaluate(async () => {
        const chat = document.getElementById('chat');
        const st = document.querySelector('#stgal-root .stgal-stage');
        const before = st.getBoundingClientRect().top;
        const was = chat.scrollTop;
        chat.scrollTop = Math.max(0, was - 60);
        await new Promise((r) => requestAnimationFrame(r));
        const moved = st.getBoundingClientRect().top - before;
        const delta = was - chat.scrollTop;
        chat.scrollTop = was;
        return { moved: Math.round(moved), delta };
    });
    check('内嵌：跟着 #chat 滚动', scroll.delta > 0 && Math.abs(scroll.moved - scroll.delta) <= 1, JSON.stringify(scroll));
    await shot('embedded-wide.png');
    // 演出里的触摸不传到 document（酒馆 swipe 手势）
    const leaked = await page.evaluate(() => {
        let got = false;
        const on = () => { got = true; };
        document.addEventListener('touchstart', on);
        document.querySelector('#stgal-root .stgal-stage-body').dispatchEvent(new Event('touchstart', { bubbles: true }));
        document.removeEventListener('touchstart', on);
        return got;
    });
    check('内嵌：演出里的触摸不传给酒馆的 swipe 手势', !leaked);
    // 编辑这楼：演出让位给编辑框，取消后回来
    const host = s.hostMesid;
    await page.evaluate((id) => document.querySelector(`#chat .mes[mesid="${id}"] .mes_edit`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), host);
    const editing = await page.waitForSelector('#curEditTextarea', { timeout: 4000 }).then(() => true).catch(() => false);
    s = await state();
    check('内嵌：编辑这楼时编辑框显示、演出藏起', editing && s.hostTextShown === true && !s.stageShown, JSON.stringify({ editing, text: s.hostTextShown, stage: s.stageShown }));
    await page.evaluate((id) => document.querySelector(`#chat .mes[mesid="${id}"] .mes_edit_cancel`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), host);
    await page.waitForFunction(() => !document.getElementById('curEditTextarea'), null, { timeout: 4000 }).catch(() => {});
    await sleep(300);
    s = await state();
    check('内嵌：取消编辑后演出回来、正文藏起', s.hostMesid === host && s.stageShown && s.hostTextShown === false, JSON.stringify(s));
    // 新楼到来：挪到新楼，旧楼正文恢复
    const pushed = await page.evaluate(async (temp) => {
        const ctx = globalThis.SillyTavern.getContext();
        if (typeof ctx.addOneMessage !== 'function') return { ok: false, reason: 'no addOneMessage' };
        const msg = { name: 'test', is_user: false, is_system: false, send_date: new Date().toISOString(), extra: { stgalTest: temp }, mes: '[igs-char:小雪|开心|新来的一楼。]' };
        ctx.chat.push(msg);
        ctx.addOneMessage(msg);
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
        return { ok: true, id: ctx.chat.length - 1 };
    }, tempTag(TAG));
    await sleep(600);
    s = await state();
    check('内嵌：新楼到达后挪到新楼、旧楼正文恢复、只藏一楼', pushed.ok && s.hostMesid === pushed.id && s.hiddenTexts === 1 && s.embedAttrs === 1 && s.nextIsText,
        JSON.stringify({ pushed, s }));
    // 删掉临时楼、保存并重载聊天：#chat 整个重画，演出重新挂到最新的测试楼
    const settled = await settleTestFloors(page, TAG, FLOORS);
    await page.evaluate(() => globalThis.SillyTavern.getContext().reloadCurrentChat?.());
    await page.waitForFunction(() => Boolean(document.querySelector('#chat .mes[data-stgal-embed] #stgal-root')), null, { timeout: 10000 }).catch(() => {});
    await sleep(400);
    s = await state();
    check('内嵌：聊天重载（删楼）后重新挂到最新 AI 楼', settled.ok && s.window === 'embedded' && s.hostMesid === s.lastAiMesid && s.hiddenTexts === 1 && s.embedAttrs === 1, JSON.stringify({ settled, s }));
}

console.log(checker.ok ? `\n=== 窗口模式 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
