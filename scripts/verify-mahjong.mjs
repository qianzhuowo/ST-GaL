// 可选模块 11「立直麻将」真实运行验证（ST / tt）：
//   开启模块 → AI 楼层写 [igs-mahjong] → 演出里出现麻将卡片与「开局」→ 打出一张牌后存档写进聊天元数据
//   → 关闭牌桌再打开恢复同一手牌 → 托管（打第一张能打的牌、鸣牌一律跳过）打完整场东风战 → 终局结果填进输入框
//   → 发出含结果的用户消息后卡片显示已结算 → 删掉那条消息回到「待发送」→ 关闭模块后不再有卡片。
// 结束时删除测试楼层、恢复原设置与聊天元数据、清空输入框。
// 用法：node scripts/verify-mahjong.mjs [--tt]
import { openSession, createChecker, isTT } from './lib/session.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (/ST-GaL/.test(m.text()) && m.type() !== 'log') console.log(`[页面 ${m.type()}] ${m.text().slice(0, 300)}`); });
const TAG = 'MAHJONG';

const sleep = (ms) => page.waitForTimeout(ms);
const click = (sel) => page.evaluate((s) => document.querySelector(s)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), sel);
const setBox = (key, on) => page.evaluate(([k, v]) => {
    const box = document.querySelector(`#stgal-settings-panel [data-stgal="${k}"]`);
    if (box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, [key, on]);
const openReader = async () => {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => document.querySelector('[data-stgal-layout="log"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(800);
};
const closeReader = async () => {
    await click('#stgal-root [data-act="close"]');
    await sleep(600);
};
const card = () => page.evaluate(() => {
    const el = document.querySelector('#stgal-root [data-stgal-mahjong]');
    return el ? { phase: el.getAttribute('data-phase'), button: el.querySelector('[data-stgal-mahjong-go]')?.textContent ?? '', outcome: el.querySelector('[data-stgal-mahjong-outcome]')?.textContent ?? '' } : null;
});
const table = () => page.evaluate(() => {
    const p = document.querySelector('[data-stgal="mahjong-panel"]');
    if (!p) return null;
    return {
        round: p.querySelector('[data-stgal-mj-round]')?.textContent ?? '',
        hand: [...p.querySelectorAll('[data-stgal-mj-hand] [data-stgal-mj-tile]')].map((b) => b.getAttribute('data-stgal-mj-tile')).join(','),
        playable: p.querySelectorAll('[data-stgal-mj-hand] [data-stgal-mj-tile]:not(:disabled)').length,
        names: [...p.querySelectorAll('.stgal-mj-who b')].map((b) => b.textContent).join(','),
        handEnd: Boolean(p.querySelector('[data-stgal-mj-next]')),
        pass: Boolean(p.querySelector('[data-stgal-mj-act="pass"]')),
        final: p.querySelector('[data-stgal-mj-final] .stgal-challenge-result-title')?.textContent ?? '',
    };
});
const saved = () => page.evaluate(() => {
    const sessions = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal?.modules?.mahjong?.sessions ?? {};
    const keys = Object.keys(sessions);
    const key = keys[keys.length - 1];
    return key ? { key, choices: sessions[key].choices.length, done: Boolean(sessions[key].done) } : null;
});
const textarea = () => page.evaluate(() => document.querySelector('#send_textarea')?.value ?? '');

let original = null;
let originalMeta = null;
let opened = false;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await sleep(1500);
    await page.evaluate(async (tag) => {
        const ctx = globalThis.SillyTavern.getContext();
        let removed = false;
        for (let i = ctx.chat.length - 1; i >= 0; i--) if (ctx.chat[i]?.extra?.stgalTest === tag) { ctx.chat.splice(i, 1); removed = true; }
        if (removed) await ctx.saveChat?.();
        const box = document.querySelector('#stgal-settings-panel [data-stgal="mod-mahjong"]');
        if (box?.checked) { box.checked = false; box.dispatchEvent(new Event('change', { bubbles: true })); }
        if (ctx.extensionSettings.stgal?.modules) ctx.extensionSettings.stgal.modules.mahjong = false;
    }, TAG);
    await sleep(800);
    [original, originalMeta] = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        return [JSON.parse(JSON.stringify(ctx.extensionSettings.stgal)), JSON.parse(JSON.stringify(ctx.chatMetadata?.extensions?.stgal?.modules?.mahjong ?? null))];
    });
    opened = true;
    check('模块默认关闭', original.modules?.mahjong !== true, JSON.stringify(original.modules ?? {}));

    await setBox('mod-mahjong', true);
    await sleep(1500);
    const prompt = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-mahjong']?.value ?? '');
    check('开启后注入标签说明', prompt.includes('[igs-mahjong:'), prompt.slice(0, 40));

    await page.evaluate(async (tag) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push({ name: 'test', is_user: false, is_system: false, mes: '三人把牌桌摆好。[igs-mahjong:小林|千夏|老板]', extra: { stgalTest: tag } });
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
    }, TAG);
    await sleep(1200);
    await openReader();
    const fresh = await card();
    check('演出里出现麻将卡片与「开局」', fresh?.phase === 'new' && fresh.button === '开局', JSON.stringify(fresh));

    await click('#stgal-root [data-stgal-mahjong-go]');
    await page.waitForSelector('[data-stgal="mahjong-panel"]', { timeout: 15000 }).catch(() => {});
    const t0 = await table();
    const tiles0 = t0?.hand ? t0.hand.split(',').length : 0;
    check('打开牌桌：东一局、14 张手牌（亲家）、显示对手名', /东一局/.test(t0?.round ?? '') && tiles0 === 14 && /小林/.test(t0.names) && /老板/.test(t0.names), JSON.stringify(t0));
    const svgOk = await page.evaluate(() => Boolean(document.querySelector('[data-stgal-mj-hand] [data-stgal-mj-tile] svg')));
    check('牌面是 SVG', svgOk);

    await click('[data-stgal-mj-hand] [data-stgal-mj-tile]:not(:disabled)');
    await sleep(1200);
    const s1 = await saved();
    const t1 = await table();
    check('打出一张后存档写进聊天（只存选择序列）', (s1?.choices ?? 0) >= 1 && !s1.done, JSON.stringify(s1));

    await click('[data-stgal-mj-close]');
    await sleep(500);
    check('关闭牌桌后卡片显示「继续牌局」', (await card())?.button === '继续牌局', JSON.stringify(await card()));
    await click('#stgal-root [data-stgal-mahjong-go]');
    await page.waitForSelector('[data-stgal="mahjong-panel"]', { timeout: 15000 }).catch(() => {});
    const t2 = await table();
    check('重新打开恢复同一手牌', t2?.hand === t1?.hand && t2?.round === t1?.round, JSON.stringify({ t1: t1?.hand, t2: t2?.hand }));

    const started = Date.now();
    let steps = 0;
    for (; steps < 4000; steps++) {
        const v = await table();
        if (!v || v.final) break;
        if (v.handEnd) await click('[data-stgal-mj-next]');
        else if (v.pass) await click('[data-stgal-mj-act="pass"]');
        else if (v.playable) await click('[data-stgal-mj-hand] [data-stgal-mj-tile]:not(:disabled)');
        else await sleep(50);
        await sleep(15);
    }
    const done = await table();
    check(`托管打完整场东风战（${steps} 步，${Math.round((Date.now() - started) / 1000)}s）`, /终局：第 [1-4] 位/.test(done?.final ?? ''), JSON.stringify(done));
    await sleep(1500);
    const box = await textarea();
    check('终局结果填进输入框', /\[igs-mahjong-final:东风战\|第[1-4]位\|自家-?\d+/.test(box), box.slice(0, 160));
    const s2 = await saved();
    check('存档标记整场结束', s2?.done === true, JSON.stringify(s2));

    await click('[data-stgal-mj-close]');
    await sleep(400);
    check('未发送前卡片为「待发送」', (await card())?.phase === 'pending', JSON.stringify(await card()));
    await closeReader();

    await page.evaluate(async ([tag, text]) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push({ name: 'user', is_user: true, is_system: false, mes: `打完了。\n${text}`, extra: { stgalTest: tag } });
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_SENT, ctx.chat.length - 1);
    }, [TAG, box]);
    await page.evaluate(() => { const t = document.querySelector('#send_textarea'); if (t) { t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); } });
    await sleep(1200);
    await openReader();
    const settled = await card();
    check('发出结果后卡片显示已结算、没有按钮', settled?.phase === 'settled' && !settled.button && /第[1-4]位/.test(settled.outcome), JSON.stringify(settled));
    const leaked = await page.evaluate(() => /igs-mahjong-(final|result)/.test(document.querySelector('#stgal-root .stgal-overlay')?.textContent ?? ''));
    check('结果标签不出现在演出文本里', !leaked);
    await closeReader();

    await page.evaluate(async (tag) => {
        const ctx = globalThis.SillyTavern.getContext();
        const i = ctx.chat.findLastIndex((m) => m?.is_user && m?.extra?.stgalTest === tag);
        ctx.chat.splice(i, 1);
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_DELETED, ctx.chat.length);
    }, TAG);
    await sleep(1200);
    await openReader();
    check('删掉结果消息后回到「待发送」', (await card())?.phase === 'pending', JSON.stringify(await card()));
    await closeReader();

    await setBox('mod-mahjong', false);
    await sleep(1000);
    await openReader();
    check('关闭模块后不再显示麻将卡片', (await card()) === null);
    await closeReader();
    const promptOff = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-mahjong']?.value ?? '');
    check('关闭模块后清空注入', !promptOff);

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (opened) {
        await page.evaluate(async ([tag, orig, meta]) => {
            const ctx = globalThis.SillyTavern.getContext();
            document.querySelector('[data-stgal-mj-close]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
            for (let i = ctx.chat.length - 1; i >= 0; i--) if (ctx.chat[i]?.extra?.stgalTest === tag) ctx.chat.splice(i, 1);
            const t = document.querySelector('#send_textarea');
            if (t) { t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); }
            const mods = ctx.chatMetadata?.extensions?.stgal?.modules;
            if (mods) { if (meta) mods.mahjong = meta; else delete mods.mahjong; }
            if (orig) {
                ctx.extensionSettings.stgal = orig;
                ctx.saveSettingsDebounced();
            }
            await ctx.saveMetadata?.();
            await ctx.saveChat?.();
        }, [TAG, original, originalMeta]).catch((e) => console.log('清理失败', e));
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== 立直麻将 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
