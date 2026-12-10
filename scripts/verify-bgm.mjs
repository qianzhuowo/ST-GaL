// 可选模块「场景 BGM」真实运行验证（ST / tt）。用页面内合成的短 WAV 走真实的导入入口，不用任何外部音频。
//   开启 → 导入两首 → 填关键词 → 演出中按场景自动选曲 → [igs-bgm:曲名] 指定 → [igs-bgm:停] 停止
//   → 关闭演出后停止 → 音量/静音写入设置 → 删除曲目 → 关闭模块。
// 无头浏览器可能拦截自动播放：选曲以面板记录的「当前曲目」为准，是否真的出声单独报告。
// 结束时删除测试曲目、恢复原设置。
// 测试楼（extra.stgalTest = 'BGM'，一楼：场景楼）留在聊天里下次复用（lib/test-floors）；演出中「新楼到来」
// 的指定曲 / 停止两楼是临时楼，收尾删掉。
// 用法：node scripts/verify-bgm.mjs [--tt]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { useTestFloors, pushTempFloors, settleTestFloors } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const TAG = 'BGM';
const A = 'STGAL测试曲教室';
const B = 'STGAL测试曲夜';
const FLOORS = [{ mes: '[igs-scene:STGAL教室|黄昏|晴]铃声响了。' }];

const sleep = (ms) => page.waitForTimeout(ms);
const toggle = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="mod-bgm"]');
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
// 曲目状态在设置浮层「模块」页；演出开着时浮层盖在演出上，读完关浮层（演出不关）
const now = async () => { await openSettings(page, 'modules'); await sleep(200); const r = await page.evaluate(() => {
    const el = document.querySelector('#stgal-settings [data-stgal-bgm-now]');
    return el ? { id: el.dataset.stgalBgmNow ?? '', blocked: el.dataset.stgalBgmBlocked === 'true', text: el.textContent } : null;
}); if (await page.evaluate(() => Boolean(document.querySelector('#stgal-root .stgal-overlay')))) await closeSettings(page); return r; };
const trackIds = () => page.evaluate(() => Object.fromEntries([...document.querySelectorAll('#stgal-settings [data-stgal-bgm-row]')].map((r) => [r.cells[0].textContent, r.dataset.stgalBgmRow])));
const pushFloor = (mes) => pushTempFloors(page, TAG, [{ mes }]);
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
const toEnd = () => page.evaluate(() => document.querySelector('#stgal-root [data-act="last-page"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
const openReader = async () => {
    await closeSettings(page);
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 8000 }).catch(() => {});
    await toEnd();
    await sleep(1200);
};

let original = null;
let opened = false;
let floorsReady = false;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
    original = await page.evaluate(() => JSON.parse(JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal)));
    opened = true;
    check('已打开聊天', await page.evaluate(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.())));
    check('BGM 模块默认关闭', original.modules?.bgm !== true, JSON.stringify(original.modules ?? {}));
    if (original.enabled === false) {
        await setEnabled(true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    // 注入测试楼会重载聊天：等 ST-GaL 处理完聊天切换再开模块（同 verify-items）
    await sleep(1500);

    await toggle(true);
    await openSettings(page, 'modules');
    await page.waitForSelector('#stgal-settings [data-stgal-bgm="import"]', { timeout: 10000 }).catch(() => {});
    check('开启后出现曲目管理', await page.evaluate(() => Boolean(document.querySelector('#stgal-settings [data-stgal-bgm="import"]'))));

    // 合成两段 1 秒正弦 WAV，经文件选择框导入
    await page.evaluate(([a, b]) => {
        const wav = (freq) => {
            const rate = 8000, n = rate;
            const buf = new ArrayBuffer(44 + n * 2);
            const v = new DataView(buf);
            const s = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
            s(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); s(8, 'WAVE'); s(12, 'fmt ');
            v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
            v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
            s(36, 'data'); v.setUint32(40, n * 2, true);
            for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.sin((2 * Math.PI * freq * i) / rate) * 3000, true);
            return buf;
        };
        const dt = new DataTransfer();
        dt.items.add(new File([wav(440)], `${a}.wav`, { type: 'audio/wav' }));
        dt.items.add(new File([wav(660)], `${b}.wav`, { type: 'audio/wav' }));
        const input = document.querySelector('#stgal-settings [data-stgal-bgm="file"]');
        input.files = dt.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
    }, [A, B]);
    await sleep(1500);
    const ids = await trackIds();
    check('导入两首曲目', Boolean(ids[A] && ids[B]), JSON.stringify(ids));
    check('导入后注入可用曲目', await page.evaluate(([a, b]) => {
        const v = globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-bgm']?.value ?? '';
        return v.includes(a) && v.includes(b) && v.includes('[igs-bgm:');
    }, [A, B]));

    // 给 A 填关键词「放学后的教室」
    await page.evaluate((id) => {
        const input = document.querySelector(`#stgal-settings [data-stgal-bgm-keywords="${id}"]`);
        input.value = 'STGAL教室, 黄昏';
        input.dispatchEvent(new Event('change', { bubbles: true }));
    }, ids[A]);
    await sleep(800);

    // 测试楼（场景 STGAL教室）已在最后
    await openReader();
    const n1 = await now();
    check('按场景关键词自动选曲', n1?.id === ids[A], JSON.stringify(n1));
    const audible = await page.waitForFunction(() => document.querySelector('#stgal-settings [data-stgal-bgm-now]')?.dataset.stgalBgmBlocked === 'false', null, { timeout: 3000 }).then(() => true).catch(() => false);
    console.log(`  （实际出声：${audible ? '是' : '否，宿主拦截了自动播放，需用户点击一次'}）`);

    await pushFloor(`[igs-bgm:${B}]夜深了。`);
    await sleep(1200);
    await toEnd();
    await sleep(800);
    check('[igs-bgm:曲名] 指定曲目', (await now())?.id === ids[B], JSON.stringify(await now()));

    await pushFloor('[igs-bgm:停]一片寂静。');
    await sleep(1200);
    await toEnd();
    await sleep(800);
    check('[igs-bgm:停] 停止播放', (await now())?.id === '', JSON.stringify(await now()));

    const readerText = await page.evaluate(() => document.querySelector('#stgal-root')?.textContent ?? '');
    check('正文不露 [igs-bgm] 标签', readerText.includes('一片寂静') && !/igs-bgm/i.test(readerText));

    // 回到上一步（夜曲生效）再关闭演出 → 停止
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="prev"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(600);
    check('后退游标后恢复对应曲目', (await now())?.id === ids[B], JSON.stringify(await now()));
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForTimeout(500);
    await openSettings(page, 'modules');
    await sleep(600);
    check('关闭演出后停止', (await now())?.id === '', JSON.stringify(await now()));

    // 音量、静音写入设置
    await openSettings(page, 'modules');
    await sleep(300);
    await page.evaluate(() => {
        const vol = document.querySelector('#stgal-settings [data-stgal-bgm="volume"]');
        vol.value = '0.3';
        vol.dispatchEvent(new Event('input', { bubbles: true }));
        const m = document.querySelector('#stgal-settings [data-stgal-bgm="muted"]');
        m.checked = true;
        m.dispatchEvent(new Event('change', { bubbles: true }));
    });
    const saved = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.bgm);
    check('音量与静音写入设置', saved?.volume === 0.3 && saved.muted === true, JSON.stringify(saved));

    // 删除曲目
    for (const id of [ids[A], ids[B]]) {
        await page.evaluate((x) => document.querySelector(`#stgal-settings [data-stgal-bgm-delete="${x}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), id);
        await sleep(600);
    }
    const left = await trackIds();
    check('删除曲目', !left[A] && !left[B], JSON.stringify(left));

    await toggle(false);
    await sleep(600);
    check('关闭模块后面板收起、注入清空', await page.evaluate(() =>
        (document.querySelector('#stgal-settings [data-stgal="bgm-panel"]')?.innerHTML ?? '') === ''
        && !globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-bgm']?.value));

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (opened) {
        await page.evaluate(async ([orig, a, b]) => {
            const ctx = globalThis.SillyTavern.getContext();
            // 兜底删除测试曲目（按名字）
            const db = await new Promise((res, rej) => { const r = indexedDB.open('stgal-assets'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
            if (db.objectStoreNames.contains('audio')) {
                const all = await new Promise((res) => { const q = db.transaction('audio').objectStore('audio').getAll(); q.onsuccess = () => res(q.result); });
                const tx = db.transaction('audio', 'readwrite');
                for (const t of all) if (t.name === a || t.name === b) tx.objectStore('audio').delete(t.id);
                await new Promise((res) => { tx.oncomplete = res; tx.onerror = res; });
            }
            db.close();
            if (orig) {
                ctx.extensionSettings.stgal = orig;
                ctx.saveSettingsDebounced();
            }
        }, [original, A, B]).catch((e) => console.log('清理失败', e));
        // 总开关原来关着：用开关本身关回去（只改设置对象不会收起入口与注入）
        if (original?.enabled === false) await setEnabled(false).catch(() => {});
        if (floorsReady) {
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里（1 楼）、临时楼已删，已恢复设置、删掉测试曲目', kept.ok, JSON.stringify(kept));
        }
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== 场景 BGM ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
