// 可选模块 10「日常挑战」真实运行验证（ST / tt）：
//   开启模块 → AI 楼层写 [igs-challenge] → 演出里出现挑战卡片与「应战」→ 打出一张牌后存档写进聊天元数据
//   → 关闭面板再打开从存档恢复 → 打完一整局 → 结果填进输入框 → 发出含结果的用户消息后卡片显示已结算
//   → 删掉那条消息回到「待发送」→ 关闭模块后卡片没有按钮。
// 结束时删除测试楼层、恢复原设置与聊天元数据、清空输入框。
// 用法：node scripts/verify-challenge.mjs [--tt]
import { openSession, createChecker, isTT } from './lib/session.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (/ST-GaL/.test(m.text()) && m.type() !== 'log') console.log(`[页面 ${m.type()}] ${m.text().slice(0, 300)}`); });
const TAG = 'CHALLENGE';
const EVENT = 'STGAL挑战测试';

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
const card = () => page.evaluate((ev) => {
    const el = [...document.querySelectorAll('#stgal-root [data-stgal-challenge]')].find((e) => e.getAttribute('data-stgal-challenge') === ev);
    return el ? { phase: el.getAttribute('data-phase'), button: el.querySelector('[data-stgal-challenge-go]')?.textContent ?? '', outcome: el.querySelector('[data-stgal-challenge-outcome]')?.textContent ?? '' } : null;
}, EVENT);
const panel = () => page.evaluate(() => {
    const p = document.querySelector('[data-stgal="challenge-panel"]');
    if (!p) return null;
    return {
        energy: p.querySelector('[data-stgal-challenge-energy]')?.textContent ?? '',
        hand: p.querySelectorAll('[data-stgal-challenge-play]').length,
        playable: p.querySelectorAll('[data-stgal-challenge-play]:not(:disabled)').length,
        foe: p.querySelector('[data-stgal-challenge-foe] .stgal-challenge-bar span')?.textContent ?? '',
        result: p.querySelector('[data-stgal-challenge-result] .stgal-challenge-result-title')?.textContent ?? '',
    };
});
const saved = () => page.evaluate(() => {
    const sessions = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal?.modules?.challenge?.sessions ?? {};
    const key = Object.keys(sessions).find((k) => k.endsWith(':STGAL挑战测试'));
    return key ? { key, actions: sessions[key].actions.length } : null;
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
    // 清掉上次异常退出留下的测试楼层与存档，并把模块关掉
    await page.evaluate(async ([tag, ev]) => {
        const ctx = globalThis.SillyTavern.getContext();
        let removed = false;
        for (let i = ctx.chat.length - 1; i >= 0; i--) if (ctx.chat[i]?.extra?.stgalTest === tag) { ctx.chat.splice(i, 1); removed = true; }
        const sessions = ctx.chatMetadata?.extensions?.stgal?.modules?.challenge?.sessions;
        if (sessions) for (const k of Object.keys(sessions)) if (k.endsWith(`:${ev}`)) delete sessions[k];
        if (removed) await ctx.saveChat?.();
        await ctx.saveMetadata?.();
        const box = document.querySelector('#stgal-settings-panel [data-stgal="mod-challenge"]');
        if (box?.checked) { box.checked = false; box.dispatchEvent(new Event('change', { bubbles: true })); }
        if (ctx.extensionSettings.stgal?.modules) ctx.extensionSettings.stgal.modules.challenge = false;
    }, [TAG, EVENT]);
    await sleep(800);
    [original, originalMeta] = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        return [JSON.parse(JSON.stringify(ctx.extensionSettings.stgal)), JSON.parse(JSON.stringify(ctx.chatMetadata?.extensions?.stgal?.modules?.challenge ?? null))];
    });
    opened = true;
    check('模块默认关闭', original.modules?.challenge !== true, JSON.stringify(original.modules ?? {}));

    await setBox('mod-challenge', true);
    await sleep(1200);
    const prompt = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-challenge']?.value ?? '');
    check('开启后注入标签说明', prompt.includes('[igs-challenge:'), prompt.slice(0, 60));

    await page.evaluate(async ([tag, ev]) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push({ name: 'test', is_user: false, is_system: false, mes: `她站在门口深吸一口气。[igs-challenge:${ev}|话术|轻松]`, extra: { stgalTest: tag } });
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
    }, [TAG, EVENT]);
    await sleep(1200);
    await openReader();
    const fresh = await card();
    check('演出里出现挑战卡片与「应战」', fresh?.phase === 'new' && fresh.button === '应战', JSON.stringify(fresh));

    await click('#stgal-root [data-stgal-challenge-go]');
    await page.waitForSelector('[data-stgal="challenge-panel"]', { timeout: 8000 }).catch(() => {});
    const p0 = await panel();
    check('打开战斗面板：5 张手牌、精力 3', p0?.hand === 5 && /3/.test(p0.energy), JSON.stringify(p0));

    await click('[data-stgal-challenge-play]:not(:disabled)');
    await sleep(800);
    const p1 = await panel();
    const s1 = await saved();
    check('出牌后存档写进聊天（只存动作序列）', s1?.actions === 1 && p1?.energy !== p0?.energy, JSON.stringify({ s1, p1 }));

    await click('[data-stgal-challenge-close]');
    await sleep(500);
    check('关闭面板后卡片显示「继续挑战」', (await card())?.button === '继续挑战', JSON.stringify(await card()));
    await click('#stgal-root [data-stgal-challenge-go]');
    await sleep(600);
    const p2 = await panel();
    check('重新打开从存档恢复同一局面', p2?.hand === p1?.hand && p2?.energy === p1?.energy && p2?.foe === p1?.foe, JSON.stringify({ p1, p2 }));

    // 打完一整局：能出牌就出第一张，否则结束回合
    for (let i = 0; i < 400; i++) {
        const v = await panel();
        if (!v || v.result) break;
        if (v.playable) await click('[data-stgal-challenge-play]:not(:disabled)');
        else await click('[data-stgal-challenge-end]');
        await sleep(60);
    }
    const done = await panel();
    const outcome = (done?.result ?? '').replace('结果：', '');
    check('打完一整局得到结局', ['圆满', '勉强', '失败'].includes(outcome), JSON.stringify(done));
    const box = await textarea();
    check('结果自动填进输入框', box.includes(`[igs-challenge-result:${EVENT}|${outcome}]`), box);

    await click('[data-stgal-challenge-close]');
    await sleep(400);
    check('未发送前卡片为「待发送」', (await card())?.phase === 'pending', JSON.stringify(await card()));
    await closeReader();

    // 模拟用户发出带结果的消息
    await page.evaluate(async ([tag, text]) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push({ name: 'user', is_user: true, is_system: false, mes: `我做到了。\n${text}`, extra: { stgalTest: tag } });
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_SENT, ctx.chat.length - 1);
    }, [TAG, box]);
    await page.evaluate(() => { const t = document.querySelector('#send_textarea'); if (t) { t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); } });
    await sleep(1200);
    await openReader();
    const settled = await card();
    check('发出结果后卡片显示已结算、没有按钮', settled?.phase === 'settled' && !settled.button && settled.outcome.includes(outcome), JSON.stringify(settled));
    const leaked = await page.evaluate(() => /igs-challenge-result/.test(document.querySelector('#stgal-root .stgal-overlay')?.textContent ?? ''));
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

    await setBox('mod-challenge', false);
    await sleep(1000);
    await openReader();
    const off = await card();
    // 可选演出指令未开启时按普通文本处理（与物品、BGM 一致），只要求不再有挑战卡片
    check('关闭模块后不再显示挑战卡片', off === null, JSON.stringify(off));
    await closeReader();
    const promptOff = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionPrompts?.['ST-GaL-challenge']?.value ?? '');
    check('关闭模块后清空注入', !promptOff);

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (opened) {
        await page.evaluate(async ([tag, orig, meta]) => {
            const ctx = globalThis.SillyTavern.getContext();
            document.querySelector('[data-stgal-challenge-close]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
            for (let i = ctx.chat.length - 1; i >= 0; i--) if (ctx.chat[i]?.extra?.stgalTest === tag) ctx.chat.splice(i, 1);
            const t = document.querySelector('#send_textarea');
            if (t) { t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); }
            const mods = ctx.chatMetadata?.extensions?.stgal?.modules;
            if (mods) { if (meta) mods.challenge = meta; else delete mods.challenge; }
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

console.log(checker.ok ? `\n=== 日常挑战 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
