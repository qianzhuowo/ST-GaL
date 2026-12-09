// L6 自查（ST / tt）：游戏内设置浮层 + 扩展面板瘦身 + 顶栏底板 / 按钮颜色 + 下拉框样式 + 重来。
// 1. 扩展面板只剩：总开关、QR / 魔法棒入口、注入提示词、11 个模块开关、「打开设置」、版本号；
// 2. 演出没开时「打开设置」先开演出，关设置时一并关演出；演出里点设置键只开关浮层，Esc 关浮层不关演出；8 个分区都有内容；
// 3. 底板默认 solid，切 blur / off 顶栏让位；工具栏颜色作用于顶栏按钮，快捷栏没设颜色时跟随工具栏颜色；
// 4. 浮层下拉框换成自绘组件（列表配色、键盘、值同步）；窄屏（390px）分区收成顶部横向页签；
// 5. 重来：造 5 楼测试聊天，在三楼第二句、五楼各存一档，从三楼的档「重来」→ 走 /branch-create 建分支并切过去，
//    分支只到三楼、进度停在三楼第二句、存档只剩三楼那一档；切回原聊天，原聊天的进度与存档（元数据 + 本机）逐字节一致。
// 结束时删掉分支聊天与测试楼层，恢复原进度、元数据与工具栏设置。截图到 scripts/.out/settings/。
// 用法：node scripts/verify-settings.mjs [--tt]
import { mkdirSync } from 'node:fs';
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';

const OUT = new URL('./.out/settings/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const sleep = (ms) => page.waitForTimeout(ms);
const shot = (name) => page.screenshot({ path: new URL(`${isTT ? 'tt-' : ''}${name}`, OUT).pathname.replace(/^\/(\w:)/, '$1') }).catch(() => {});

const TAG = `settings-${Date.now()}`;
const FLOORS = [
    { user: false, lines: ['一楼第一句', '一楼第二句', '一楼第三句'] },
    { user: true, lines: ['我先说一句。'] },
    { user: false, lines: ['三楼第一句', '三楼第二句', '三楼第三句'] },
    { user: true, lines: ['我再说一句。'] },
    { user: false, lines: ['五楼第一句', '五楼第二句', '五楼第三句'] },
];
const mesOf = (f) => (f.user ? f.lines.join('') : `[igs-scene:放学后的教室|黄昏|晴]${f.lines.map((l) => `[igs-char:白石纱织|开心|${l}]`).join('')}`);

const readerOpen = () => page.evaluate(() => Boolean(document.querySelector('#stgal-root .stgal-overlay')));
const settingsOpen = () => page.evaluate(() => Boolean(document.querySelector('#stgal-settings')));
const act = (id) => page.evaluate((v) => document.querySelector(`#stgal-root [data-act="${v}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), id);
const clickIn = (sel) => page.evaluate((s) => document.querySelector(`#stgal-root ${s}`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), sel);
const text = () => page.evaluate(() => document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent?.trim() ?? null);
const openReader = async () => {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(700);
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-resume="latest"]')?.click());
    await sleep(200);
};
const closeReader = async () => { await act('close'); await sleep(600); };
const setTb = (key, value, type = 'change') => page.evaluate(({ k, v, t }) => {
    const el = document.querySelector(`#stgal-settings [data-stgal-tb="${k}"]`);
    if (!el) return false;
    el.value = v;
    el.dispatchEvent(new Event(t, { bubbles: true }));
    return true;
}, { k: key, v: value, t: type });
const barState = () => page.evaluate(() => {
    const stage = document.querySelector('#stgal-root .stgal-stage');
    const bar = stage?.querySelector('.stgal-stage-bar');
    const btn = bar?.querySelector('.igs-icon-btn');
    const dialogBar = document.querySelector('#stgal-root #igs-dialog-bar');
    return {
        plate: stage?.getAttribute('data-igs-bar-plate') ?? null,
        barBg: bar ? getComputedStyle(bar).backgroundColor : '',
        barPos: bar ? getComputedStyle(bar).position : '',
        btnColor: btn ? getComputedStyle(btn).color : '',
        dialogColor: dialogBar ? getComputedStyle(dialogBar).color : '',
    };
});
const readMeta = (chatId) => page.evaluate((id) => {
    const ctx = globalThis.SillyTavern.getContext();
    const meta = ctx.chatMetadata?.stgal_reading;
    return { meta: meta === undefined ? null : JSON.stringify(meta), local: localStorage.getItem(`stgal.reading:${id}`) };
}, chatId);
const currentChat = () => page.evaluate(() => String(globalThis.SillyTavern.getContext().getCurrentChatId?.() ?? ''));

let original = null;
let base = -1;
let branch = '';
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
    original = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        const chatId = String(ctx.getCurrentChatId?.() ?? '');
        const s = ctx.extensionSettings.stgal;
        return {
            chatId,
            group: Boolean(ctx.groupId),
            enabled: s?.enabled !== false,
            toolbar: JSON.stringify(s.toolbar),
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
        };
    });
    check('已打开一个角色聊天', Boolean(original.chatId) && !original.group, original.chatId);
    if (!original.enabled) {
        await page.evaluate(() => { const b = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]'); b.checked = true; b.dispatchEvent(new Event('change', { bubbles: true })); });
        await sleep(1500);
    }

    // 1. 扩展面板瘦身
    const panel = await page.evaluate(() => {
        const p = document.getElementById('stgal-settings-panel');
        return {
            keys: [...(p?.querySelectorAll('[data-stgal]') ?? [])].map((e) => e.getAttribute('data-stgal')),
            version: p?.querySelector('.stgal-settings-version')?.textContent ?? '',
            selects: p?.querySelectorAll('select, input[type="number"], input[type="color"], textarea').length ?? -1,
        };
    });
    const mods = panel.keys.filter((k) => k.startsWith('mod-'));
    const rest = panel.keys.filter((k) => !k.startsWith('mod-'));
    check('扩展面板：总开关 / QR / 魔法棒 / 注入提示词 / 打开设置', JSON.stringify(rest) === '["enabled","qr","wand","prompt","open-settings"]', rest.join(','));
    check('扩展面板：11 个可选模块开关', mods.length === 11, mods.join(','));
    check('扩展面板：没有其余控件（下拉 / 数字 / 颜色 / 文本框）、没有「打开演出」', panel.selects === 0 && !rest.includes('open'), String(panel.selects));
    check('扩展面板：版本号', /^v\d/.test(panel.version), panel.version);

    // 2. 演出没开时「打开设置」：先开演出再弹设置，关设置一并关演出
    if (await readerOpen()) await closeReader();
    await openSettings(page);
    check('「打开设置」在演出没开时先打开演出并弹出设置', (await readerOpen()) && (await settingsOpen()));
    const tabs = await page.evaluate(() => [...document.querySelectorAll('#stgal-settings [data-stgal-set-tab]')].map((b) => b.getAttribute('data-stgal-set-tab')));
    check('8 个分区：外观 / 播放 / 立绘 / 工具栏 / 出图 / 素材 / 模块 / 其他', tabs.join(',') === 'look,play,sprite,toolbar,draw,assets,modules,data', tabs.join(','));
    const filled = {};
    for (const t of tabs) {
        await openSettings(page, t);
        filled[t] = await page.evaluate(() => document.querySelector('#stgal-settings .stgal-set-body')?.children.length ?? 0);
    }
    check('每个分区都有内容', Object.values(filled).every((n) => n > 0), JSON.stringify(filled));
    const moved = await page.evaluate(async () => {
        const has = (sel) => Boolean(document.querySelector(`#stgal-settings ${sel}`));
        const click = (t) => document.querySelector(`#stgal-settings [data-stgal-set-tab="${t}"]`)?.click();
        const wait = () => new Promise((r) => setTimeout(r, 250));
        const out = {};
        click('look'); await wait(); out.skin = has('[data-stgal-theme="skin"]'); out.layout = has('[data-stgal="layout"]');
        click('play'); await wait(); out.playback = has('[data-stgal="playback"] select, [data-stgal="playback"] input');
        click('toolbar'); await wait(); out.plate = has('[data-stgal-tb="plate"]');
        click('draw'); await wait(); out.draw = has('[data-stgal-draw="channel"]');
        click('assets'); await wait(); out.studio = has('[data-stgal="studio"]');
        click('data'); await wait(); out.depth = has('[data-stgal="depth"]'); out.export = has('[data-stgal="export-settings"]');
        return out;
    });
    check('搬进浮层的控件都在（皮肤、布局、播放、底板、出图、立绘工坊、注入深度、导入导出）', Object.values(moved).every(Boolean), JSON.stringify(moved));
    // 下拉框：原生 select 隐藏、换成自绘触发按钮；展开列表底色跟随面板（不是系统白底）；键盘 ↓ Enter 选中后值与显示同步
    await openSettings(page, 'look');
    const sel = await page.evaluate(() => {
        const all = [...document.querySelectorAll('#stgal-settings select')];
        return {
            total: all.length,
            hidden: all.every((s) => s.hasAttribute('data-stgal-select-native') && s.getBoundingClientRect().width <= 1),
            buttons: all.every((s) => s.nextElementSibling?.classList.contains('stgal-select-btn')),
        };
    });
    check('浮层下拉框都换成自绘组件（原生 select 隐藏，旁边是触发按钮）', sel.total >= 3 && sel.hidden && sel.buttons, JSON.stringify(sel));
    const fontBtn = page.locator('#stgal-settings [data-stgal-theme="textFont"] + .stgal-select-btn');
    const fontBefore = await page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-theme="textFont"]').value);
    await fontBtn.click();
    const pop = await page.evaluate(() => {
        const p = document.querySelector('.stgal-select-pop');
        if (!p) return null;
        const panel = document.querySelector('#stgal-settings');
        const lum = (c) => { const m = c.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0]; return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255; };
        return {
            options: p.querySelectorAll('[role="option"]').length,
            ink: getComputedStyle(p).color,
            panelInk: getComputedStyle(panel).color,
            plateLum: lum(getComputedStyle(p).getPropertyValue('--sx-plate')),
            inkLum: lum(getComputedStyle(p).color),
        };
    });
    check('展开列表：选项齐全，文字色 = 面板文字色，底色与文字明暗相反',
        pop && pop.options >= 2 && pop.ink === pop.panelInk && Math.abs(pop.plateLum - pop.inkLum) > 0.4, JSON.stringify(pop));
    await shot('select-open-dark.png');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    const picked = await page.evaluate(() => {
        const s = document.querySelector('#stgal-settings [data-stgal-theme="textFont"]');
        return { value: s.value, label: s.nextElementSibling.textContent.trim(), text: s.selectedOptions[0].textContent.trim(), open: Boolean(document.querySelector('.stgal-select-pop')) };
    });
    check('键盘 ↓ + Enter 选中：值变了、按钮文字同步、列表收起', picked.value !== fontBefore && picked.label === picked.text && !picked.open, JSON.stringify(picked));
    await page.evaluate((v) => {
        const s = document.querySelector('#stgal-settings [data-stgal-theme="textFont"]');
        s.value = v;
        s.dispatchEvent(new Event('change', { bubbles: true }));
    }, fontBefore);
    check('脚本写 value 后按钮文字跟着变', await page.evaluate(() => {
        const s = document.querySelector('#stgal-settings [data-stgal-theme="textFont"]');
        return s.nextElementSibling.textContent.trim() === s.selectedOptions[0].textContent.trim();
    }));
    await shot('overlay-wide.png');
    await closeSettings(page);
    await sleep(400);
    check('关设置时一并关掉为设置打开的演出', !(await readerOpen()) && !(await settingsOpen()));

    // 演出里点设置键：只开关浮层；Esc 关浮层、演出还在
    await openReader();
    await act('settings');
    await page.waitForSelector('#stgal-settings', { timeout: 5000 }).catch(() => {});
    check('演出里点设置键打开浮层', await settingsOpen());
    await page.keyboard.press('Escape');
    await sleep(300);
    check('Esc 关浮层，演出不关', !(await settingsOpen()) && (await readerOpen()));

    // 3. 底板与颜色
    let b = await barState();
    check('底板默认 solid（实色、不浮在画面上）', b.plate === 'solid' && b.barPos !== 'absolute' && b.barBg !== 'rgba(0, 0, 0, 0)', JSON.stringify(b));
    await shot('plate-solid.png');
    await act('settings');
    await openSettings(page, 'toolbar');
    await setTb('plate', 'blur');
    await sleep(300);
    b = await barState();
    check('底板 blur：顶栏浮在画面上', b.plate === 'blur' && b.barPos === 'absolute', JSON.stringify(b));
    await setTb('plate', 'off');
    await sleep(300);
    b = await barState();
    check('底板 off：顶栏透明', b.plate === 'off' && b.barBg === 'rgba(0, 0, 0, 0)', JSON.stringify(b));
    await setTb('toolbarColor', '#ff0000', 'input');
    await sleep(300);
    b = await barState();
    check('工具栏颜色作用于顶栏按钮；快捷栏没设时跟随', b.btnColor === 'rgb(255, 0, 0)' && b.dialogColor === 'rgb(255, 0, 0)', JSON.stringify(b));
    await setTb('dialogBarColor', '#00ff00', 'input');
    await sleep(300);
    b = await barState();
    check('对话框下按钮颜色只作用于快捷栏', b.btnColor === 'rgb(255, 0, 0)' && b.dialogColor === 'rgb(0, 255, 0)', JSON.stringify(b));
    const saved = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.toolbar);
    check('写入 extension_settings', saved.plate === 'off' && saved.toolbarColor === '#ff0000' && saved.dialogBarColor === '#00ff00', JSON.stringify(saved).slice(0, 120));
    await page.keyboard.press('Escape');
    await sleep(300);
    await shot('plate-off-colored.png');
    await act('settings');
    await openSettings(page, 'toolbar');
    await page.evaluate(() => document.querySelector('#stgal-settings [data-stgal-tb-reset]')?.click());
    await sleep(300);
    b = await barState();
    check('恢复默认：solid、颜色跟随皮肤', b.plate === 'solid' && b.btnColor !== 'rgb(255, 0, 0)', JSON.stringify(b));
    await page.keyboard.press('Escape');
    await closeReader();

    // 4. 窄屏
    if (!isTT) {
        await page.setViewportSize({ width: 390, height: 844 });
        await openSettings(page, 'modules');
        const narrow = await page.evaluate(() => {
            const p = document.querySelector('#stgal-settings');
            const tabs = p?.querySelector('.stgal-set-tabs');
            return { narrow: p?.classList.contains('is-narrow'), dir: tabs ? getComputedStyle(tabs).flexDirection : '', fits: p ? p.getBoundingClientRect().width <= 390 : false };
        });
        check('390px：分区收成顶部横向页签，面板不超出屏幕', narrow.narrow && narrow.dir === 'row' && narrow.fits, JSON.stringify(narrow));
        await shot('overlay-390.png');
        await closeSettings(page);
        await page.setViewportSize({ width: 1280, height: 800 });
        await sleep(300);
    }

    // 5. 重来
    await page.evaluate((chatId) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
    }, original.chatId);
    base = await page.evaluate(async ({ tag, floors }) => {
        const ctx = globalThis.SillyTavern.getContext();
        const start = ctx.chat.length;
        for (const f of floors) ctx.chat.push({ name: f.user ? 'me' : 'test', is_user: f.user, is_system: false, send_date: new Date().toISOString(), extra: { stgalTest: tag }, mes: f.mes });
        // 测试楼先落盘：tt 的 saveMetadata 只写元数据，不存就切走再切回会丢
        await ctx.saveChat?.();
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
        return start;
    }, { tag: TAG, floors: FLOORS.map((f) => ({ user: f.user, mes: mesOf(f) })) });
    await sleep(1200);
    await openReader();
    const openSaves = async () => {
        await act('first-turn');
        await page.waitForSelector('#stgal-root [data-stgal-index]', { timeout: 5000 });
        await clickIn('[data-stgal-tab="saves"]');
        await page.waitForSelector('#stgal-root [data-stgal-saves]', { timeout: 5000 });
        await sleep(200);
    };
    // 五楼存一档，三楼第二句存一档
    await openSaves();
    await clickIn('[data-stgal-save="new"]');
    await sleep(300);
    await page.keyboard.press('Escape');
    await act('prev-turn'); await sleep(200); await act('next'); await sleep(250);
    check('翻到三楼第二句', (await text()) === '三楼第二句', await text());
    await openSaves();
    await clickIn('[data-stgal-save="new"]');
    await sleep(300);
    // 楼层页也有重来：点开出确认条（旧版文案 + 写明会新开分支），取消
    await clickIn('[data-stgal-tab="floors"]');
    await page.waitForSelector('#stgal-root [data-stgal-floors]', { timeout: 5000 });
    await clickIn('[data-stgal-rewind-floor]');
    await sleep(200);
    const floorConfirm = await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-rewind-confirm] .stgal-rewind-text')?.textContent ?? '');
    check('楼层页「重来」出确认：会新开一个分支聊天，原聊天不变', floorConfirm.includes('新开一个分支聊天') && floorConfirm.includes('原聊天不变'), floorConfirm);
    await clickIn('[data-stgal-rewind="cancel"]');
    await sleep(200);
    check('取消后确认条收起', await page.evaluate(() => !document.querySelector('#stgal-root [data-stgal-rewind-confirm]')));

    await clickIn('[data-stgal-tab="saves"]');
    await page.waitForSelector('#stgal-root [data-stgal-saves]', { timeout: 5000 });
    const slots = await page.evaluate(() => globalThis.SillyTavern.getContext().chatMetadata.stgal_reading?.slots ?? []);
    const target = slots.find((s) => s.floor === base + 2);
    check('两个档：五楼、三楼第 2 页', slots.length === 2 && Boolean(target) && target.page === 1 && slots.some((s) => s.floor === base + 4), JSON.stringify(slots.map((s) => [s.floor, s.page])));
    await clickIn(`[data-stgal-slot="${target?.key}"]`);
    await sleep(200);
    await clickIn('[data-stgal-act="rewind"]');
    await sleep(200);
    await shot('rewind-confirm.png');
    // 操作前：原聊天进度与存档（等本机防抖落盘）
    await sleep(1500);
    const before = await readMeta(original.chatId);
    await clickIn('[data-stgal-rewind="ok"]');
    const switched = await page.waitForFunction((id) => {
        const now = String(globalThis.SillyTavern.getContext().getCurrentChatId?.() ?? '');
        return now && now !== id;
    }, original.chatId, { timeout: 30000 }).then(() => true).catch(() => false);
    branch = switched ? await currentChat() : '';
    check('走 /branch-create 建出分支并切过去', switched && /Branch/i.test(branch), branch);
    if (switched) {
        await page.waitForFunction(() => document.querySelector('#stgal-root [data-stgal-notice]')?.textContent?.includes('新分支'), null, { timeout: 15000 }).catch(() => {});
        await sleep(800);
        const br = await page.evaluate(() => {
            const ctx = globalThis.SillyTavern.getContext();
            const r = ctx.chatMetadata?.stgal_reading ?? null;
            return {
                len: ctx.chat.length,
                notice: document.querySelector('#stgal-root [data-stgal-notice]')?.textContent?.trim() ?? '',
                last: r?.last ? [r.last.floor, r.last.page] : null,
                slots: (r?.slots ?? []).map((s) => [s.floor, s.page]),
                quick: r?.quick ? r.quick.floor : null,
                read: r?.read ?? '',
                reader: Boolean(document.querySelector('#stgal-root .stgal-overlay')),
            };
        });
        check('分支只到目标楼（三楼）', br.len === base + 3, String(br.len));
        check('分支里演出停在三楼第二句、提示「已从此处开始新分支」', br.reader && (await text()) === '三楼第二句' && br.notice.includes('原剧情保留在原聊天'), JSON.stringify({ t: await text(), n: br.notice }));
        check('分支进度截到目标楼，存档只剩目标楼及之前的', JSON.stringify(br.last) === JSON.stringify([base + 2, 1]) && JSON.stringify(br.slots) === JSON.stringify([[base + 2, 1]]),
            JSON.stringify(br));
        await shot('rewind-branch.png');
        await closeReader();
        // 切回原聊天：进度与存档逐字节不变
        await page.evaluate(async (name) => { await globalThis.SillyTavern.getContext().openCharacterChat(name); }, original.chatId);
        await page.waitForFunction((id) => String(globalThis.SillyTavern.getContext().getCurrentChatId?.() ?? '') === id, original.chatId, { timeout: 20000 }).catch(() => {});
        await sleep(1500);
        const after = await readMeta(original.chatId);
        check('原聊天的进度与存档（聊天元数据）逐字节一致', before.meta !== null && after.meta === before.meta, `${before.meta?.length} / ${after.meta?.length}`);
        check('原聊天的本机进度逐字节一致', after.local === before.local, `${before.local?.length} / ${after.local?.length}`);
        const kept = await page.evaluate((tag) => globalThis.SillyTavern.getContext().chat.filter((m) => m?.extra?.stgalTest === tag).length, TAG);
        check('原聊天的楼层原样保留', kept === FLOORS.length, String(kept));
    }
} finally {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.click()).catch(() => {});
    if (original) {
        if ((await currentChat().catch(() => '')) !== original.chatId) {
            await page.evaluate(async (name) => { await globalThis.SillyTavern.getContext().openCharacterChat(name); }, original.chatId).catch(() => {});
            await sleep(1500);
        }
        if (branch) {
            const del = await page.evaluate(async (name) => {
                const ctx = globalThis.SillyTavern.getContext();
                const avatar = ctx.characters?.[ctx.characterId]?.avatar;
                const res = await fetch('/api/chats/delete', { method: 'POST', headers: ctx.getRequestHeaders(), body: JSON.stringify({ chatfile: `${name}.jsonl`, avatar_url: avatar }) });
                return res.ok;
            }, branch).catch((e) => String(e));
            check('已删除测试分支聊天', del === true, String(del));
        }
        await page.evaluate(async ({ tag, orig, made }) => {
            const ctx = globalThis.SillyTavern.getContext();
            for (let i = ctx.chat.length - 1; i >= 0; i--) {
                const m = ctx.chat[i];
                if (m?.extra?.stgalTest === tag) ctx.chat.splice(i, 1);
                else if (Array.isArray(m?.extra?.branches)) m.extra.branches = m.extra.branches.filter((b) => b !== made);
            }
            if (orig.meta === null) delete ctx.chatMetadata.stgal_reading;
            else ctx.chatMetadata.stgal_reading = JSON.parse(orig.meta);
            if (orig.local === null) localStorage.removeItem(`stgal.reading:${orig.chatId}`);
            else localStorage.setItem(`stgal.reading:${orig.chatId}`, orig.local);
            ctx.extensionSettings.stgal.toolbar = JSON.parse(orig.toolbar);
            if (!orig.enabled) ctx.extensionSettings.stgal.enabled = false;
            ctx.saveSettingsDebounced();
            await ctx.saveChat?.();
            await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, ctx.chat.length);
        }, { tag: TAG, orig: original, made: branch }).catch((e) => console.log('恢复失败', e));
        const left = await page.evaluate((tag) => globalThis.SillyTavern.getContext().chat.filter((m) => m?.extra?.stgalTest === tag).length, TAG).catch(() => -1);
        check('已删除测试楼层并恢复原进度、工具栏设置', left === 0, String(left));
    }
    const relevant = errors.filter((e) => /stgal|ST-GaL|reading|rewind|settings/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await sleep(1500);
    await session.close();
}

console.log(checker.ok ? `\n=== 设置浮层 / 重来 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
