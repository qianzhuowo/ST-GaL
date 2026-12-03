// M2 真实运行验证：在 ST 上检查三布局渲染、切换、游标推进与站位。
// 前置：聊天里需要有带 igs 标签的楼层；脚本会先注入两条测试楼层（仅内存，不保存），
// 结束后刷新页面即可还原。
// 用法：node scripts/verify-m2.mjs [baseUrl]
import { chromium } from 'playwright-core';
import { local, need } from './lib/local-config.mjs';

const BASE_URL = process.argv[2] ?? local.stUrl;
const AUTH = local.stAuth;

const result = { ok: true };
function check(name, pass, detail = '') {
    if (!pass) result.ok = false;
    console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
}

const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
    const page = await browser.newPage({ httpCredentials: AUTH, viewport: { width: 1280, height: 800 } });
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => globalThis.__ST_GAL_LOADED__ === true, null, { timeout: 60000 });

    // 注入测试楼层（仅内存）：场景 + 两名角色 + 旁白 + 独白
    await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        ctx.chat.push(
            {
                name: 'Nene', is_user: false, is_system: false,
                mes: '[igs-scene:放学后的教室|黄昏|晴]夕阳把桌椅染成橘色。[igs-char:小雪|喜悦|你终于来啦！][igs-char:阿玲|平和|就等你了。]',
            },
            {
                name: 'Nene', is_user: false, is_system: false,
                mes: '[igs-thought:小雪|害羞|其实我等了很久……][igs-char:小雪|害羞|校服|那、那个……今天一起回家吗？]',
            },
        );
    });

    // 打开阅读器
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-overlay', { timeout: 5000 });

    // ADV：跳到最新后应显示最后一条台词与站位
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const advState = await page.evaluate(() => ({
        dialog: document.querySelector('#stgal-root .stgal-adv-text')?.textContent ?? '',
        name: document.querySelector('#stgal-root .stgal-adv-name')?.textContent ?? '',
        scene: document.querySelector('#stgal-root .stgal-adv-scene')?.textContent ?? '',
        sprites: [...document.querySelectorAll('#stgal-root .stgal-adv-sprite')].map((n) => n.textContent?.trim()),
    }));
    check('ADV 显示最新台词', advState.dialog.includes('一起回家吗'), advState.dialog);
    check('ADV 名牌正确', advState.name === '小雪', advState.name);
    check('ADV 场景条', advState.scene.includes('放学后的教室'), advState.scene);
    check('ADV 站位（两席都有人）', advState.sprites.length === 2 && advState.sprites.includes('小雪') && advState.sprites.includes('阿玲'), advState.sprites.join(','));

    // 游标回退
    await page.evaluate(() => {
        const prev = document.querySelector('#stgal-root [data-act="prev"]');
        prev?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    const prevText = await page.evaluate(() => document.querySelector('#stgal-root .stgal-adv-text')?.textContent ?? '');
    check('游标回退到独白', prevText.includes('等了很久'), prevText);

    // 切 NVL：站位一致、消息流存在、当前条高亮
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="nvl"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const nvlState = await page.evaluate(() => ({
        sprites: [...document.querySelectorAll('#stgal-root .stgal-nvl-sprite')].map((n) => n.textContent?.trim()),
        entries: document.querySelectorAll('#stgal-root .stgal-nvl-entry').length,
        current: document.querySelector('#stgal-root .stgal-nvl-entry-current .stgal-nvl-text')?.textContent ?? '',
    }));
    check('NVL 站位与 ADV 一致', nvlState.sprites.includes('小雪') && nvlState.sprites.includes('阿玲'), nvlState.sprites.join(','));
    check('NVL 消息流渲染', nvlState.entries >= 4, String(nvlState.entries));
    check('NVL 当前条与游标一致', nvlState.current.includes('等了很久'), nvlState.current);

    // 切日志：全量条目，点击跳转
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="log"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const logCount = await page.evaluate(() => document.querySelectorAll('#stgal-root .stgal-log-entry').length);
    check('日志全量渲染', logCount >= 6, String(logCount));
    await page.evaluate(() => {
        document.querySelector('#stgal-root .stgal-log-entry')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    const jumped = await page.evaluate(() =>
        document.querySelector('#stgal-root .stgal-log-entry')?.classList.contains('stgal-log-entry-current'));
    check('日志点击跳转游标', Boolean(jumped));

    // 切回 ADV 验证游标保持：ADV 正文应等于刚在日志里点中的那条文本
    const clickedText = await page.evaluate(() =>
        document.querySelector('#stgal-root .stgal-log-entry-current .stgal-log-text')?.textContent?.trim() ?? '');
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const backText = await page.evaluate(() => document.querySelector('#stgal-root .stgal-adv-text')?.textContent?.trim() ?? '');
    check('切回 ADV 游标保持', clickedText !== '' && backText === clickedText, `log="${clickedText.slice(0, 30)}" adv="${backText.slice(0, 30)}"`);

    // 流式模拟：直接改最后一楼文本并触发事件 → 节流刷新后 NVL 出现新内容
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="nvl"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        const last = ctx.chat[ctx.chat.length - 1];
        last.mes += '[igs-char:阿玲|喜悦|走吧走吧！]';
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_EDITED, ctx.chat.length - 1);
    });
    // 先跳到最新（follow 已关时需手动）
    await page.evaluate(() => {
        document.querySelector('#stgal-root [data-act="last-page"]')
            ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    const streamed = await page
        .waitForFunction(() => {
            const nodes = document.querySelectorAll('#stgal-root .stgal-nvl-entry .stgal-nvl-text');
            return [...nodes].some((n) => n.textContent?.includes('走吧走吧'));
        }, null, { timeout: 5000 })
        .then(() => true)
        .catch(() => false);
    check('楼层更新驱动刷新（流式链路）', streamed);

    // 竖屏视口：NVL 侧栏折叠为顶部小舞台
    await page.setViewportSize({ width: 390, height: 844 });
    const portraitOk = await page.evaluate(() => {
        const nvl = document.querySelector('#stgal-root .stgal-nvl');
        return nvl ? getComputedStyle(nvl).flexDirection === 'column' : false;
    });
    check('竖屏 NVL 布局折叠', portraitOk);
    await page.screenshot({ path: 'scripts/.verify-m2-portrait.png' });
} finally {
    await browser.close();
}

console.log(result.ok ? '\n=== M2 ST 验证全部通过 ===' : '\n=== 存在失败项 ===');
process.exit(result.ok ? 0 : 1);
