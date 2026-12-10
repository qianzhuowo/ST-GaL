// M2 真实运行验证：在 ST / tt 上检查三布局渲染、切换、游标推进与站位。
// 用法：node scripts/verify-m2.mjs [--tt]
// 测试楼（extra.stgalTest = 'm2'，两楼）留在聊天里下次复用（lib/test-floors）；收尾把模拟流式时改过的最后一楼改回原文；总开关关着时先打开、收尾恢复；
// 本聊天的阅读进度（元数据与本机）先清空、收尾恢复，免得打开演出时停在上次读到的位置。
import { openSession, createChecker, isTT, closeSettings, useWindowMode } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
// 断言按全屏遮罩写（舞台铺满视口、点画面）：开头设成全屏遮罩，收尾恢复（默认是电脑浮窗）
const restoreWindow = await useWindowMode(page, 'overlay');
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

const TAG = 'm2';
const FLOORS = [
    // 地点用本脚本独有的「二班」：聊天里排在前面的别的测试楼也在「放学后的教室」，地点不变就不清台（P7），会把那边的人带上台
    '[igs-scene:放学后的教室二班|黄昏|晴]夕阳把桌椅染成橘色。[igs-char:小雪|喜悦|你终于来啦！][igs-char:阿玲|平和|就等你了。]',
    '[igs-thought:小雪|害羞|其实我等了很久……][igs-char:小雪|害羞|校服|那、那个……今天一起回家吗？]',
].map((mes) => ({ mes, name: 'Nene' }));
// ADV 正文与名牌在皮肤对话框里（P1 起由 .stgal-adv-text / .stgal-adv-name 换成 .igs-text / .igs-speaker）
const advText = () => page.evaluate(() => document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent?.trim() ?? '');
const advName = () => page.evaluate(() => document.querySelector('#stgal-root .igs-dialog-layer .igs-speaker')?.textContent?.trim() ?? '');
const layout = (kind) => page.evaluate((k) => document.querySelector(`#stgal-root [data-stgal-layout="${k}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), kind);
/** 等 ADV 正文满足条件（布局切换、翻页后 Vue 重画） */
const waitAdv = (pred) => page.waitForFunction(pred, null, { timeout: 3000 }).then(() => true).catch(() => false);
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);

let original = null;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 });
    original = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        const chatId = String(ctx.getCurrentChatId?.() ?? '');
        return {
            chatId,
            enabled: ctx.extensionSettings.stgal?.enabled !== false,
            layout: ctx.extensionSettings.stgal?.layout ?? 'adv',
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
        };
    });
    check('已打开一个聊天', Boolean(original.chatId), original.chatId);
    if (!original.enabled) {
        await setEnabled(true);
        await page.waitForFunction(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.enabled === true && Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 });
    }

    await page.evaluate(({ chatId }) => {
        const ctx = globalThis.SillyTavern.getContext();
        delete ctx.chatMetadata.stgal_reading;
        localStorage.removeItem(`stgal.reading:${chatId}`);
    }, { chatId: original.chatId });
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);

    // 打开阅读器
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });

    // ADV：打开后停在最新一页（最后一条台词）与站位
    await layout('adv');
    await waitAdv(() => (document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '').includes('一起回家吗'));
    const advState = {
        dialog: await advText(),
        name: await advName(),
        ...(await page.evaluate(() => ({
            scene: document.querySelector('#stgal-root .stgal-adv-scene')?.textContent ?? '',
            sprites: [...document.querySelectorAll('#stgal-root .stgal-adv-sprite[data-stgal-actor]')].map((n) => n.getAttribute('data-stgal-actor')),
        }))),
    };
    check('ADV 显示最新台词', advState.dialog.includes('一起回家吗'), advState.dialog);
    check('ADV 名牌正确', advState.name === '小雪', advState.name);
    check('ADV 场景条', advState.scene.includes('放学后的教室'), advState.scene);
    check('ADV 站位（两席都有人）', advState.sprites.length === 2 && advState.sprites.includes('小雪') && advState.sprites.includes('阿玲'), advState.sprites.join(','));

    // 游标回退（← 上一页）：按键派到演出根节点上（点过布局切换后焦点不一定在演出里）
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-overlay')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', code: 'ArrowLeft', bubbles: true })));
    await waitAdv(() => (document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '').includes('等了很久'));
    const prevText = await advText();
    check('游标回退到独白', prevText.includes('等了很久'), prevText);

    // 切 NVL：站位一致、消息流存在、当前条高亮
    await layout('nvl');
    await page.waitForSelector('#stgal-root .stgal-nvl', { timeout: 3000 });
    const nvlState = await page.evaluate(() => ({
        sprites: [...document.querySelectorAll('#stgal-root .stgal-nvl-sprite[data-stgal-actor]')].map((n) => n.getAttribute('data-stgal-actor')),
        entries: document.querySelectorAll('#stgal-root .stgal-nvl-entry').length,
        current: document.querySelector('#stgal-root .stgal-nvl-entry-current .stgal-nvl-text')?.textContent ?? '',
    }));
    check('NVL 站位与 ADV 一致', nvlState.sprites.includes('小雪') && nvlState.sprites.includes('阿玲'), nvlState.sprites.join(','));
    check('NVL 消息流渲染', nvlState.entries >= 4, String(nvlState.entries));
    check('NVL 当前条与游标一致', nvlState.current.includes('等了很久'), nvlState.current);

    // 切纵向阅读：列出游标之前与读过的行，点旧行跳转（点测试楼的第一条台词，不点聊天里原有的楼）
    await layout('log');
    await page.waitForSelector('#stgal-root .stgal-log-row', { timeout: 3000 });
    const logCount = await page.evaluate(() => document.querySelectorAll('#stgal-root .stgal-log-row').length);
    check('纵向阅读列表渲染', logCount >= 6, String(logCount));
    const clickedText = await page.evaluate(() => {
        const entry = [...document.querySelectorAll('#stgal-root .stgal-log-row')].find((e) => e.textContent?.includes('你终于来啦'));
        entry?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        return entry?.querySelector('.stgal-log-text')?.textContent?.trim() ?? '';
    });
    const jumped = await page.waitForFunction(() => document.querySelector('#stgal-root .stgal-log-row-current')?.textContent?.includes('你终于来啦'), null, { timeout: 3000 })
        .then(() => true).catch(() => false);
    check('纵向阅读点旧行跳转游标', jumped);

    // 切回 ADV 验证游标保持：ADV 正文应等于刚在纵向阅读里点中的那条文本
    await layout('adv');
    await waitAdv(() => Boolean(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')));
    const backText = await advText();
    check('切回 ADV 游标保持', clickedText !== '' && backText === clickedText, `纵向="${clickedText.slice(0, 30)}" adv="${backText.slice(0, 30)}"`);

    // 流式模拟：直接改最后一楼文本并触发事件 → 节流刷新后，跳到最新（End，同目录「最新」）NVL 出现新内容
    await layout('nvl');
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        const last = ctx.chat[ctx.chat.length - 1];
        last.mes += '[igs-char:阿玲|喜悦|走吧走吧！]';
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_EDITED, ctx.chat.length - 1);
    });
    const streamed = await page.waitForFunction(() => {
        // 刷新完成前按 End 只会跳到旧的最后一页：每轮都按一次，直到新台词出现
        document.querySelector('#stgal-root .stgal-overlay')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', code: 'End', bubbles: true }));
        return [...document.querySelectorAll('#stgal-root .stgal-nvl-entry .stgal-nvl-text')].some((n) => n.textContent?.includes('走吧走吧'));
    }, null, { timeout: 5000, polling: 200 }).then(() => true).catch(() => false);
    check('楼层更新驱动刷新（流式链路）', streamed);

    // 竖屏视口：NVL 侧栏折叠为顶部小舞台（tt 经 CDP 连接，不能改视口）
    if (!isTT) {
        await page.setViewportSize({ width: 390, height: 844 });
        const portraitOk = await page.waitForFunction(() => {
            const nvl = document.querySelector('#stgal-root .stgal-nvl');
            return nvl ? getComputedStyle(nvl).flexDirection === 'column' : false;
        }, null, { timeout: 3000 }).then(() => true).catch(() => false);
        check('竖屏 NVL 布局折叠', portraitOk);
        await page.screenshot({ path: 'scripts/.verify-m2-portrait.png' });
    }
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))).catch(() => {});
        await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
        await closeSettings(page);
        if (original) {
            await page.evaluate((o) => {
                const ctx = globalThis.SillyTavern.getContext();
                const s = ctx.extensionSettings.stgal;
                if (s) { s.layout = o.layout; ctx.saveSettingsDebounced(); }
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
            }, original);
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            if (!original.enabled) await setEnabled(false).catch(() => {});
            const enabled = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal?.enabled !== false).catch(() => null);
            check('测试楼留在聊天里（流式改过的楼已改回），恢复布局 / 阅读进度 / 总开关', kept.ok && enabled === original.enabled, `${JSON.stringify(kept)} enabled=${enabled}`);
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
    await restoreWindow();
    await session.close();
}

console.log(checker.ok ? `\n=== M2 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
