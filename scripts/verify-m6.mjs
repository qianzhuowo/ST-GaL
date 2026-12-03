// M6 真实运行验证：实时 CG。
//   ST：测试楼层含 [igs-img:1] → 阅读器 ADV 插图位点「生成插图」→ LLM 写提示词 → 小白X 出图
//       → 图显示、chat_metadata 记录（楼层:swipe 锚点）→ 刷新页面后仍能显示（持久化）→ NVL/日志内联显示。
//   tt：无可用出图通道 → 插图位显示失败原因、不写入聊天状态。
// 测试结束会移除测试楼层与 CG 记录并重新保存，恢复原聊天。
// 用法：node scripts/verify-m6.mjs [--tt]
import { openSession, createChecker, isTT } from './lib/session.mjs';

const checker = createChecker();
const { check } = checker;
let session = await openSession();
let page = session.page;
const errors = [];
const watchErrors = (p) => p.on('pageerror', (e) => errors.push(String(e)));
watchErrors(page);
const MARK = 'STGAL-M6-TEST';
const TEXT = `[igs-scene:放学后的教室|黄昏|晴]\n[igs-char:小雪|微笑|今天也辛苦啦。]\n夕阳透过窗户洒在课桌上，小雪背着书包站在窗边回头看你。\n[igs-img:1]`;

// 用 DOM 事件点击：ST 刷新后的初始化 toast 会遮挡指针事件
const clickLayout = (kind) => page.evaluate((k) => document.querySelector(`[data-stgal-layout="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), kind);
async function openAdvAtEnd() {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 8000 });
    await clickLayout('adv');
    return page.waitForFunction(() => document.querySelector('#stgal-root .stgal-cg-stage')?.getAttribute('data-stgal-cg-state') || false,
        null, { timeout: 8000 }).then((h) => h.jsonValue()).catch(() => '');
}
const closeReader = () => page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
const cgRecord = () => page.evaluate(() => {
    const ctx = globalThis.SillyTavern.getContext();
    const floor = ctx.chat.length - 1;
    const swipe = ctx.chat[floor]?.swipe_id ?? 0;
    return ctx.chatMetadata?.extensions?.stgal?.cg?.[`${floor}:${swipe}`]?.['1'] ?? null;
});

let target = { chid: null, chatId: '' };
/** 打开（或重新打开）测试所用聊天：刷新后 ST 回到欢迎页，需显式回到同一聊天 */
async function ensureChat() {
    await page.evaluate(async ({ chid, chatId }) => {
        const ctx = globalThis.SillyTavern.getContext();
        if (chatId && ctx.getCurrentChatId?.() === chatId) return;
        if (chid === null) {
            if (ctx.getCurrentChatId?.()) return;
            if (ctx.characters?.length) await ctx.selectCharacterById(0);
            return;
        }
        if (String(ctx.characterId) !== String(chid)) await ctx.selectCharacterById(chid);
        if (chatId && ctx.getCurrentChatId?.() !== chatId) await ctx.openCharacterChat?.(chatId);
    }, target);
    await page.waitForFunction((id) => {
        const cur = globalThis.SillyTavern.getContext().getCurrentChatId?.();
        return id ? cur === id : Boolean(cur);
    }, target.chatId, { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(1500);
}

let pushed = false;try {
    // 无头 ST 启动后停在欢迎页：打开第一个角色的最近聊天，并记住它（刷新后回到同一聊天）
    await ensureChat();
    target = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        return { chid: ctx.characterId ?? null, chatId: ctx.getCurrentChatId?.() ?? '' };
    });
    const chatId = target.chatId;
    check('已打开聊天', Boolean(chatId), chatId);
    if (!chatId) throw new Error('没有可用的聊天（先在酒馆里创建一个角色）');
    await page.evaluate(([mes, mark]) => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push({ name: 'test', is_user: false, is_system: false, mes, swipe_id: 0, swipes: [mes], extra: { stgalTest: mark } });
    }, [TEXT, MARK]);
    pushed = true;

    const initial = await openAdvAtEnd();
    check('ADV 停在插图位，初始为空', initial === 'empty', initial);
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-cg-generate]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const writing = await page.waitForFunction(() => {
        const s = document.querySelector('#stgal-root .stgal-cg-stage')?.getAttribute('data-stgal-cg-state');
        return s && s !== 'empty' ? s : false;
    }, null, { timeout: 5000 }).then((h) => h.jsonValue()).catch(() => '');
    check('点击后进入进行中/结果状态', ['writing', 'drawing', 'done', 'error'].includes(writing), writing);

    const final = await page.waitForFunction(() => {
        const el = document.querySelector('#stgal-root .stgal-cg-stage');
        const s = el?.getAttribute('data-stgal-cg-state');
        return s === 'done' || s === 'error' ? { state: s, text: el.textContent.trim(), src: el.querySelector('img')?.getAttribute('src') ?? '' } : false;
    }, null, { timeout: 300000 }).then((h) => h.jsonValue()).catch(() => ({ state: 'timeout', text: '', src: '' }));

    if (!isTT) {
        check('LLM 写词 + 小白X 出图成功并显示', final.state === 'done' && final.src.startsWith('blob:'), final.state === 'done' ? final.src : final.text);
        const record = await cgRecord();
        check('chat_metadata 记录插图（含提示词与种子）', Boolean(record?.imageId) && record.prompt.includes(',') && Number.isInteger(record.seed),
            record ? `seed ${record.seed} · ${record.prompt.slice(0, 90)}` : '无');
        await page.screenshot({ path: 'scripts/.verify-m6.png' });

        await clickLayout('nvl');
        const nvl = await page.evaluate(() => document.querySelector('#stgal-root .stgal-nvl-stream .stgal-cg-inline img')?.getAttribute('src') ?? '');
        check('NVL 内联显示插图', nvl.startsWith('blob:'));
        await clickLayout('log');
        const log = await page.evaluate(() => document.querySelector('#stgal-root .stgal-log .stgal-cg-inline img')?.getAttribute('src') ?? '');
        check('日志内联显示插图', log.startsWith('blob:'));
        await closeReader();

        // 刷新后持久化：聊天文件里的 metadata + IndexedDB 生成图
        await page.waitForTimeout(1500);
        await page.reload({ waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 60000 });
        await ensureChat();
        await page.waitForFunction((mark) => {
            const chat = globalThis.SillyTavern.getContext().chat;
            return chat.length && chat[chat.length - 1]?.extra?.stgalTest === mark;
        }, MARK, { timeout: 30000 });
        const afterReload = await openAdvAtEnd();
        const shown = await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-cg-stage img')?.getAttribute('src') || false,
            null, { timeout: 8000 }).then((h) => h.jsonValue()).catch(() => '');
        check('刷新页面后插图仍在（持久化）', afterReload === 'done' || String(shown).startsWith('blob:'), afterReload);
        await closeReader();
    } else {
        check('tt 无通道时显示失败原因', final.state === 'error' && final.text.includes('出图失败'), final.text);
        check('失败时不写入聊天状态', (await cgRecord()) === null);
        await page.screenshot({ path: 'scripts/.verify-m6-tt.png' });
        await closeReader();
    }

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (pushed) {
        await ensureChat().catch(() => {});
        // 移除测试楼层与对应 CG 记录、生成图，并保存以恢复原聊天
        await page.evaluate(async (mark) => {
            const ctx = globalThis.SillyTavern.getContext();
            const idx = ctx.chat.findIndex((m) => m?.extra?.stgalTest === mark);
            if (idx < 0) return;
            const cg = ctx.chatMetadata?.extensions?.stgal?.cg;
            const ids = [];
            if (cg) {
                for (const key of Object.keys(cg)) {
                    if (key.startsWith(`${idx}:`)) {
                        ids.push(...Object.values(cg[key]).map((e) => e.imageId));
                        delete cg[key];
                    }
                }
            }
            ctx.chat.splice(idx, 1);
            await ctx.saveChat?.();
            await new Promise((resolve) => {
                const req = indexedDB.open('stgal-assets');
                req.onsuccess = () => {
                    const tx = req.result.transaction('generated', 'readwrite');
                    for (const id of ids) tx.objectStore('generated').delete(id);
                    tx.oncomplete = resolve;
                    tx.onerror = resolve;
                };
                req.onerror = resolve;
            });
        }, MARK).catch((e) => console.log('清理失败', e));
        await page.waitForTimeout(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== M6 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
