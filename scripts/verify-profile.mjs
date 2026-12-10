// 可选模块「资料页」真实运行验证（ST / tt）：开启角色状态 + 资料页 → 追加带场景、台词、状态的测试楼层
//   → 打开资料页：日记按时间分段、人物关系带好感、地图按到访顺序 → 关闭模块后按钮消失。
// 结束时恢复原聊天状态与原设置并保存。
// 测试楼（extra.stgalTest = 'PROFILE'，三楼）留在聊天里下次复用（lib/test-floors）。
// 用法：node scripts/verify-profile.mjs [--tt]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const TAG = 'PROFILE';
const NAME = 'STGAL资料测试';
const L1 = 'STGAL教室';
const L2 = 'STGAL天台';
const FLOORS = [
    `[igs-scene:${L1}|STGAL早上|晴][igs-char:${NAME}|微笑|早上好。][igs-state:${NAME}|好感+20|心情=开心]`,
    `[igs-scene:${L2}|STGAL午后|晴][igs-char:${NAME}|害羞|给你。]`,
    `[igs-scene:${L1}|STGAL午后|晴]回到教室。`,
].map((mes) => ({ mes }));

const sleep = (ms) => page.waitForTimeout(ms);
const toggle = (key, on) => page.evaluate(([k, v]) => {
    const box = document.querySelector(`#stgal-settings-panel [data-stgal="${k}"]`);
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, [key, on]);
const click = (sel) => page.evaluate((s) => document.querySelector(s)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), sel);
const text = (sel) => page.evaluate((s) => document.querySelector(s)?.textContent?.replace(/\s+/g, ' ').trim() ?? null, sel);

let original = null;
let originalStgal;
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
    originalStgal = await page.evaluate(() => {
        const s = globalThis.SillyTavern.getContext().chatMetadata?.extensions?.stgal;
        return s === undefined ? null : JSON.parse(JSON.stringify(s));
    });
    opened = true;
    check('已打开聊天', await page.evaluate(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.())));
    check('资料页默认关闭', original.modules?.profile !== true, JSON.stringify(original.modules ?? {}));
    // 总开关关着时先打开（收尾用开关关回去）
    if (original.enabled === false) {
        await toggle('enabled', true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    // 注入测试楼会重载聊天：等 ST-GaL 处理完聊天切换再开模块
    await sleep(1500);

    await toggle('mod-state', true);
    await openSettings(page, 'modules');
    await toggle('mod-profile', true);
    await openSettings(page, 'modules');
    await page.waitForSelector('#stgal-settings [data-stgal-profile-open]', { timeout: 10000 }).catch(() => {});
    check('开启后出现「打开资料页」', Boolean(await text('#stgal-settings [data-stgal-profile-open]')));
    await sleep(1200);

    await click('#stgal-settings [data-stgal-profile-open]');
    await page.waitForSelector('#stgal-profile-root [data-stgal-profile]', { timeout: 8000 }).catch(() => {});
    await sleep(1200);
    const diary = await page.evaluate(() => [...document.querySelectorAll('#stgal-profile-root [data-stgal-profile-diary]')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()));
    const morning = diary.find((d) => d.includes('STGAL早上')) ?? '';
    const noon = diary.find((d) => d.includes('STGAL午后')) ?? '';
    check('日记按时间分段并汇总地点与人物', morning.includes(L1) && morning.includes(NAME) && noon.includes(L2) && noon.includes(L1), JSON.stringify(diary.slice(-2)));

    await click('#stgal-profile-root [data-stgal-profile-tab="relations"]');
    await sleep(400);
    const person = await text(`#stgal-profile-root [data-stgal-profile-person="${NAME}"]`);
    check('人物关系显示好感与心情', Boolean(person?.includes('好感 20') && person.includes('开心') && person.includes('台词 2 句')), String(person));

    await click('#stgal-profile-root [data-stgal-profile-tab="map"]');
    await sleep(400);
    const places = await page.evaluate(() => [...document.querySelectorAll('#stgal-profile-root [data-stgal-profile-place]')].map((e) => e.dataset.stgalProfilePlace));
    const p1 = await text(`#stgal-profile-root [data-stgal-profile-place="${L1}"]`);
    check('地图按到访顺序列出地点并计次', places.indexOf(L1) >= 0 && places.indexOf(L1) < places.indexOf(L2) && Boolean(p1?.includes('到访')), `${JSON.stringify(places.slice(-3))} ${p1}`);

    await click('#stgal-profile-root .stgal-gallery-close');
    await sleep(300);
    check('关闭资料页', await page.evaluate(() => !document.getElementById('stgal-profile-root')));

    await toggle('mod-profile', false);
    await toggle('mod-state', false);
    await sleep(800);
    check('关闭模块后按钮消失', !(await text('#stgal-settings [data-stgal-profile-open]')));

    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    if (opened) {
        await page.evaluate(async ([orig, origStgal]) => {
            const ctx = globalThis.SillyTavern.getContext();
            ctx.chatMetadata.extensions ??= {};
            if (origStgal === null) delete ctx.chatMetadata.extensions.stgal;
            else ctx.chatMetadata.extensions.stgal = origStgal;
            if (orig) {
                ctx.extensionSettings.stgal = orig;
                ctx.saveSettingsDebounced();
            }
            await ctx.saveMetadata();
        }, [original, originalStgal]).catch((e) => console.log('清理失败', e));
        if (original?.enabled === false) await toggle('enabled', false).catch(() => {});
        if (floorsReady) {
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            check('收尾：测试楼留在聊天里（3 楼），已恢复聊天状态与设置', kept.ok, JSON.stringify(kept));
        }
        await sleep(1500);
    }
    await session.close();
}

console.log(checker.ok ? `\n=== 资料页 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
