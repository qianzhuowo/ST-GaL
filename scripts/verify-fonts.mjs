// 随包字体自查（ST / tt）：
// 1. 字体文件全部拦掉时打开演出：正文照常显示（回退字体），不等字体；
// 2. 重新加载后，以复古日式首次打开演出，记录首次下载的字体字节数；
// 3. 逐套皮肤：只挂了该皮肤用到的随包字体族（不重复），名牌 / 正文首选的随包字体已从扩展目录下载分片并在 document.fonts 里 loaded，截宽屏图；
// 4. 外观设置「字体」：指定正文 / 名牌字体后覆盖生效，恢复跟随皮肤；
// 5. 对照图：5 套字体 × 常用字 / GB2312 以外的字 / 英文数字。
// 测试楼（extra.stgalTest = 'fonts'，一楼）留在聊天里下次复用（lib/test-floors）；中途重载页面后仍是同一楼。
// 收尾恢复皮肤 / 字体 / 总开关 / 窗口。截图在 scripts/.out/fonts/。用法：node scripts/verify-fonts.mjs [--tt]
import { mkdirSync, writeFileSync } from 'node:fs';
import { openSession, createChecker, isTT, openSettings, closeSettings, useWindowMode } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const OUT = new URL('./.out/fonts/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
// 断言按全屏遮罩写（舞台铺满视口、点画面）：开头设成全屏遮罩，收尾恢复（默认是电脑浮窗）
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const sleep = (ms) => page.waitForTimeout(ms);
const TAG = 'fonts';
const LINE = '今天也辛苦了。窗外的夕阳刚好落在黑板上，我们一起回家吧？Ver 2.0，第 3 节课。';
const FLOORS = [{ mes: `[igs-scene:放学后的教室|黄昏|晴][igs-char:白石纱织|开心|${LINE}]` }];
const FAMILIES = { 'igs-rounded': 'IGS Rounded', 'lxgw-wenkai': 'LXGW WenKai', 'source-han-serif-cn': 'Source Han Serif CN', 'chill-round-f': 'ChillRoundF', 'smiley-sans': 'Smiley Sans' };

let cdp = null;
const shot = async (name, selector = '#stgal-root .stgal-stage') => {
    await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 8000))]));
    const box = await page.locator(selector).boundingBox();
    cdp ??= await page.context().newCDPSession(page);
    const scroll = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...box, x: box.x + scroll.x, y: box.y + scroll.y, scale: 1 } });
    writeFileSync(new URL(name, OUT), Buffer.from(data, 'base64'));
};

// 扩展目录下字体分片的下载记录：在 Node 侧监听响应（宿主页面资源多，Resource Timing 默认 250 条缓冲早就满了）
const traffic = {};
const pending = new Set();
page.on('response', (res) => {
    const m = res.url().match(/\/assets\/fonts\/([a-z0-9-]+)\/([^/?#]+\.woff2)$/);
    if (!m || !res.ok()) return;
    const job = res.body().then((b) => {
        const d = (traffic[m[1]] ??= { files: 0, bytes: 0 });
        d.files += 1;
        d.bytes += b.length;
    }).catch(() => {}).finally(() => pending.delete(job));
    pending.add(job);
});
const fontTraffic = async () => {
    await Promise.all([...pending]);
    return JSON.parse(JSON.stringify(traffic));
};
const resetTraffic = () => { for (const k of Object.keys(traffic)) delete traffic[k]; };
const reloadPage = async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 90000 });
};
// 节点实际渲染用到的字体（CDP CSS.getPlatformFontsForNode：族名取自字体文件，isCustomFont = 网页字体），按字形数降序
const usedFonts = async (selector) => {
    cdp ??= await page.context().newCDPSession(page);
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
    if (!nodeId) return [];
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
    return fonts.sort((a, b) => b.glyphCount - a.glyphCount).map((f) => ({ name: f.familyName, web: f.isCustomFont, glyphs: f.glyphCount }));
};
// 字体栈里排在首个随包字体之前、且本机装了的字体（这时浏览器用本机字体是对的，不会去下随包字体）
const localBefore = (stack, used) => {
    const names = [];
    for (const part of stack.split(',')) {
        const fam = part.trim().replace(/^["']|["']$/g, '');
        if (Object.values(FAMILIES).includes(fam)) break;
        names.push(fam.toLowerCase());
    }
    return used.length > 0 && !used[0].web && names.some((n) => used[0].name.toLowerCase().includes(n) || n.includes(used[0].name.toLowerCase()));
};
const faceStatus = (family) => page.evaluate((fam) => [...document.fonts].filter((f) => f.family.replace(/["']/g, '') === fam).map((f) => f.status), family);
const sumBytes = (t) => Object.values(t).reduce((n, d) => n + d.bytes, 0);

const state = () => page.evaluate(() => {
    const dialog = document.querySelector('#stgal-root .igs-dialog-layer .igs-dialog');
    const text = dialog?.querySelector('.igs-text');
    const speaker = dialog?.querySelector('.igs-speaker');
    const r = text?.getBoundingClientRect();
    return {
        skin: document.querySelector('#stgal-root .stgal-stage')?.getAttribute('data-igs-dialog-skin') ?? null,
        hasSpeaker: dialog?.getAttribute('data-igs-has-speaker') === '1',
        text: text?.textContent?.trim() ?? '',
        textVisible: Boolean(r && r.width > 20 && r.height > 8 && getComputedStyle(text).visibility !== 'hidden'),
        nameFont: speaker ? getComputedStyle(speaker).fontFamily : '',
        textFont: text ? getComputedStyle(text).fontFamily : '',
        links: [...document.querySelectorAll('link[id^="stgal-font-"]')].map((l) => l.id.slice('stgal-font-'.length)),
    };
});
const firstBundled = (stack) => {
    for (const part of stack.split(',')) {
        const fam = part.trim().replace(/^["']|["']$/g, '');
        const key = Object.keys(FAMILIES).find((k) => FAMILIES[k] === fam);
        if (key) return key;
    }
    return null;
};
// 等某族在 document.fonts 里出现 loaded 的 face（最多 8 秒）
const waitLoaded = (family) => page.evaluate(async (fam) => {
    const t0 = performance.now();
    while (performance.now() - t0 < 8000) {
        if ([...document.fonts].some((f) => f.family.replace(/["']/g, '') === fam && f.status === 'loaded')) return true;
        await new Promise((r) => setTimeout(r, 200));
    }
    return false;
}, family);
// 皮肤 CSS 里出现的随包字体族（与 src/fonts/catalog.ts bundledFontsIn 同规则）
const skinFamilies = () => page.evaluate((fams) => {
    const css = `${document.getElementById('stgal-theme')?.textContent ?? ''}\n${document.getElementById('stgal-skin')?.textContent ?? ''}`;
    return Object.entries(fams).filter(([, f]) => css.includes(`"${f}"`) || css.includes(`'${f}'`)).map(([k]) => k);
}, FAMILIES);

const setTheme = async (key, value) => (await openSettings(page, 'look'), page.evaluate(({ k, v }) => {
    const el = document.querySelector(`#stgal-settings [data-stgal-theme="${k}"]`);
    el.value = v;
    el.dispatchEvent(new Event('change', { bubbles: true }));
}, { k: key, v: value }))
const pick = (id) => setTheme('skin', id);

const prepare = async () => {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
    // 本机 ST 还装着旧版 qzGaLSystem（igs.bundle.css 从 CDN 声明了一整套同名 / 他名字体，如 ZCOOL KuaiLe、Huiwen Mincho、IGS Rounded），
    // 它们会和随包字体混在一起、下载慢时让文字先落到系统字体。验证期间停用这张样式表，只看 ST-GaL 自己的字体
    hostIgs = await page.evaluate(() => {
        const sheets = [...document.querySelectorAll('link[rel="stylesheet"]')].filter((l) => /IGS_GaLSystem|igs\.bundle/i.test(l.href));
        for (const l of sheets) l.disabled = true;
        return sheets.map((l) => l.href);
    });
    // 总开关原来关着就打开（只在第一次记下原值，收尾关回去）
    const was = await page.evaluate(() => {
        const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
        const on = Boolean(box?.checked);
        if (box && !on) { box.checked = true; box.dispatchEvent(new Event('change', { bubbles: true })); }
        return on;
    });
    wasEnabled ??= was;
    await sleep(800);
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    await sleep(1200);
};
const openReader = async () => {
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(300);
    await page.keyboard.press('End');
    await sleep(200);
    // 翻页用空格（在最后一楼按 → 会被 ST 当成 swipe 触发重新生成）
    for (let i = 0; i < 80 && !(await state()).hasSpeaker; i++) { await page.keyboard.press('Space'); await sleep(60); }
};
const closeReader = async () => {
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(400);
};
let original = null;
let hostIgs = [];
let wasEnabled = null;
let floorsReady = false;
try {
    await prepare();
    original = await page.evaluate(() => {
        const t = globalThis.SillyTavern.getContext().extensionSettings.stgal?.theme ?? {};
        return { skin: t.skin ?? 'gradient-veil', nameFont: t.nameFont ?? 'skin', textFont: t.textFont ?? 'skin' };
    });

    // ---- 1. 字体全部加载失败：不阻塞显示 ----
    // 先存成只用系统字体的默认皮肤再重载，保证启动时没有挂任何字体，再把字体目录全部拦掉
    await pick('gradient-veil');
    await sleep(2500); // 设置保存是防抖的，等它落盘再重载
    await reloadPage();
    let blocked = 0;
    await page.route('**/assets/fonts/**', (route) => { blocked += 1; return route.abort(); });
    await prepare();
    await pick('retro-japanese');
    await openReader();
    await sleep(150);
    let s = await state();
    check('字体文件全部拦掉：正文照常显示（回退字体，不等字体）', s.textVisible && s.text.includes('夕阳'), JSON.stringify({ visible: s.textVisible, text: s.text }));
    await sleep(1500);
    const st = await faceStatus('LXGW WenKai');
    check('拦掉后文楷没有可用的 face（样式表也没下到），请求确实被拦', !st.includes('loaded') && blocked > 0, JSON.stringify({ faces: st, blocked }));
    await shot('fallback-blocked.png');
    await closeReader();
    await page.unroute('**/assets/fonts/**');

    // ---- 2. 重新加载，首次打开 ----
    await pick('gradient-veil');
    await sleep(2500); // 设置保存是防抖的，等它落盘再重载
    await reloadPage();
    resetTraffic();
    await prepare();
    const before = sumBytes(await fontTraffic());
    check('打开演出前不下载任何字体分片', before === 0, String(before));
    await pick('gradient-veil');
    await openReader();
    await sleep(1500);
    s = await state();
    const t0 = await fontTraffic();
    check('默认皮肤（渐变黑幕，只用系统字体）：不挂字体、不下载', s.links.length === 0 && sumBytes(t0) === 0, JSON.stringify({ links: s.links, t0 }));
    await pick('retro-japanese');
    await sleep(200);
    await waitLoaded('LXGW WenKai');
    await sleep(800);
    const t1 = await fontTraffic();
    const firstOpen = sumBytes(t1);
    check('复古日式首次显示：下载了文楷分片，总量 < 1.5 MB', (t1['lxgw-wenkai']?.files ?? 0) > 0 && firstOpen < 1.5 * 1048576,
        `${(firstOpen / 1024).toFixed(1)} KB ${JSON.stringify(t1)}`);
    console.log(`INFO 首次打开（复古日式一句台词 + 工具栏）字体下载 ${(firstOpen / 1024).toFixed(1)} KB：${JSON.stringify(t1)}`);

    // ---- 3. 逐套皮肤 ----
    const skins = await page.evaluate(() => [...document.querySelectorAll('#stgal-settings [data-stgal-theme="skin"] option')].map((o) => o.value));
    check('设置面板列出 24 套皮肤', skins.length === 24, String(skins.length));
    const seenLinks = new Set((await state()).links);
    const perSkin = [];
    for (const id of skins) {
        const prev = sumBytes(await fontTraffic());
        await pick(id);
        await sleep(300);
        s = await state();
        const fams = await skinFamilies();
        for (const l of s.links) seenLinks.add(l);
        const dup = s.links.length !== new Set(s.links).size;
        const missing = fams.filter((k) => !s.links.includes(k));
        // 名牌 / 正文：栈里首个随包字体之前若有本机已装的字体，浏览器用本机字体（正确）；否则应当用随包网页字体渲染
        const roles = [];
        for (const [role, stack, sel] of [['名牌', s.nameFont, '#stgal-root .igs-dialog-layer .igs-dialog .igs-speaker'], ['正文', s.textFont, '#stgal-root .igs-dialog-layer .igs-dialog .igs-text']]) {
            const key = firstBundled(stack);
            if (key) await waitLoaded(FAMILIES[key]);
            // 栈里排在前面的网页字体（宿主页面自己声明的同名 / 他名字体）可能还在下载，这期间浏览器先用系统字体；最多再等 8 秒
            let used = await usedFonts(sel);
            for (let i = 0; i < 40 && key && !(used[0]?.web || localBefore(stack, used)); i++) {
                await sleep(200);
                used = await usedFonts(sel);
            }
            const local = localBefore(stack, used);
            // 栈里排在随包字体之前、由宿主页面声明的网页字体（ST-GaL 只声明 5 族，其余都是宿主的）：浏览器优先用它，下载中先落系统字体，不算 ST-GaL 的问题
            const hostEarlier = key ? await page.evaluate(([st, ours]) => {
                const before = [];
                for (const part of st.split(',')) { const f = part.trim().replace(/^["']|["']$/g, ''); if (ours.includes(f)) break; before.push(f); }
                return [...new Set([...document.fonts].map((f) => f.family.replace(/^["']|["']$/g, '')))].filter((f) => before.includes(f) && !ours.includes(f));
            }, [stack, Object.values(FAMILIES)]) : [];
            const ok = !key || local || (used[0]?.web === true) || hostEarlier.length > 0;
            roles.push({ role, bundled: key, used: used.slice(0, 2).map((u) => `${u.name}${u.web ? '(web)' : ''}×${u.glyphs}`).join(' + '), local, ...(hostEarlier.length ? { hostEarlier } : {}), ok });
        }
        const traffic = await fontTraffic();
        check(`${id}：挂上皮肤用到的 ${fams.length} 族字体且不重复；名牌 / 正文按字体栈用上随包字体或本机字体`,
            s.skin === id && !dup && missing.length === 0 && roles.every((r) => r.ok),
            JSON.stringify({ links: s.links, missing, roles }));
        perSkin.push({ id, roles: roles.map((r) => `${r.role}:${r.used}`), added: ((sumBytes(traffic) - prev) / 1024).toFixed(1) });
        await shot(`${id}.png`);
    }
    console.log(`INFO 各皮肤首选随包字体与新增下载（KB）：${JSON.stringify(perSkin)}`);
    check('24 套合起来挂过全部 5 族', Object.keys(FAMILIES).every((k) => seenLinks.has(k)), [...seenLinks].join(','));

    // ---- 4. 指定字体 ----
    await pick('horror-gore');
    await setTheme('textFont', 'smiley-sans');
    await setTheme('nameFont', 'lxgw-wenkai');
    await sleep(300);
    s = await state();
    const okSmiley = await waitLoaded('Smiley Sans');
    check('指定正文得意黑、名牌文楷：计算字体首选即为指定字体，且已加载', s.textFont.startsWith('"Smiley Sans"') && s.nameFont.startsWith('"LXGW WenKai"') && okSmiley,
        JSON.stringify({ name: s.nameFont, text: s.textFont }));
    await shot('override-smiley-wenkai.png');
    await setTheme('textFont', 'skin');
    await setTheme('nameFont', 'skin');
    await sleep(300);
    s = await state();
    check('恢复跟随皮肤：回到皮肤字体（思源宋体）', s.textFont.startsWith('"Source Han Serif CN"') && s.nameFont.startsWith('"Source Han Serif CN"'), JSON.stringify({ name: s.nameFont, text: s.textFont }));

    // ---- 5. 对照图 ----
    await page.evaluate((fams) => {
        const host = document.querySelector('#stgal-root .stgal-stage-body');
        const box = document.createElement('div');
        box.id = 'stgal-font-specimen';
        box.style.cssText = 'position:absolute;inset:0;z-index:99;background:#fbf8f1;color:#222;padding:18px 24px;overflow:auto;font-size:20px;line-height:1.5;';
        const rows = [['系统字体（对照）', 'sans-serif'], ...Object.values(fams).map((f) => [f, `"${f}",sans-serif`])];
        box.innerHTML = '<div style="font:13px sans-serif;color:#777;margin-bottom:6px">常用字（GB2312 一级）｜ GB2312 以外（应回退：龘䶮堃喆昇玥）｜ 英文数字</div>'
            + rows.map(([label, stack]) => `<div style="display:flex;gap:16px;align-items:baseline;border-top:1px solid #e6dfd0;padding:6px 0">`
                + `<span style="font:12px sans-serif;color:#888;width:150px;flex:none">${label}</span>`
                + `<span style="font-family:${stack.replace(/"/g, '&quot;')}">夕阳落在黑板上，我们回家吧 ｜ 龘䶮堃喆昇玥 ｜ Ag 2026-12-03 Hello, 0123456789! <b>粗体模拟 Bold</b></span></div>`).join('');
        host.appendChild(box);
    }, FAMILIES);
    for (const f of Object.values(FAMILIES)) await waitLoaded(f);
    await sleep(800);
    await shot('specimen.png');
    await page.evaluate(() => document.getElementById('stgal-font-specimen')?.remove());
    const total = await fontTraffic();
    console.log(`INFO 本次累计字体下载 ${(sumBytes(total) / 1024).toFixed(1)} KB：${JSON.stringify(total)}`);

    if (hostIgs.length) console.log(`INFO 已临时停用宿主页面的旧版样式表：${hostIgs.join(', ')}`);
    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    await page.unroute('**/assets/fonts/**').catch(() => {});
    if (original) {
        await setTheme('nameFont', original.nameFont).catch(() => {});
        await setTheme('textFont', original.textFont).catch(() => {});
        await pick(original.skin).catch(() => {});
        await sleep(1000);
    }
    await closeReader().catch(() => {});
    if (wasEnabled === false) {
        await page.evaluate(() => {
            const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
            if (box?.checked) { box.checked = false; box.dispatchEvent(new Event('change', { bubbles: true })); }
        }).catch(() => {});
    }
    if (floorsReady) {
        const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
        check('收尾：测试楼留在聊天里（1 楼），已恢复皮肤 / 字体 / 总开关', kept.ok, JSON.stringify(kept));
    }
    await restoreWindow();
    await session.close();
}

console.log(checker.ok ? `\n=== 字体 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
