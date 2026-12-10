// M7 真实运行验证：立绘工坊。
//   ST：打开工坊 → 填 DNA → 试画底图（平和）→ 批量生成（喜悦）→ 抠图透明 → 写入当前角色卡图包
//       → 阅读器里该角色「开心」显示工坊生成的喜悦立绘（情绪组匹配）。
//   tt：无出图通道 → 格子显示失败原因，写入按钮不可用。
// 结束时删除测试角色的图与 DNA，恢复原设置。
// 测试楼（extra.stgalTest = 'M7'，一楼）留在聊天里下次复用（lib/test-floors）。
// 用法：node scripts/verify-m7.mjs [--tt] [--nai]
import { openSession, createChecker, isTT, openSettings, closeSettings } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';
import { local } from './lib/local-config.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const NAME = 'STGAL测试角色';
const TAG = 'M7';
const FLOORS = [{ mes: `[igs-char:${NAME}|开心|测试台词]` }];
// --nai：用 NAI 兼容端点验证图生图差分（密钥与端点读环境变量 STGAL_NAI_KEY / STGAL_NAI_ENDPOINT）
const USE_NAI = process.argv.includes('--nai');
const NAI_KEY = process.env.STGAL_NAI_KEY ?? '';
const NAI_ENDPOINT = local.naiEndpoint;
if (USE_NAI && !NAI_KEY) throw new Error('--nai 需要环境变量 STGAL_NAI_KEY');

const click = (sel) => page.evaluate((s) => document.querySelector(s)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), sel);
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
const setField = (key, value) => page.evaluate(([k, v]) => {
    const el = document.querySelector(`[data-stgal-studio-field="${k}"]`);
    el.value = v;
    el.dispatchEvent(new Event('input', { bubbles: true }));
}, [key, value]);
const cellState = (mood, timeout) => page.waitForFunction((m) => {
    const el = document.querySelector(`[data-stgal-studio-cell="${m}"]`);
    const s = el?.getAttribute('data-stgal-studio-state');
    return s === 'done' || s === 'error' ? { state: s, text: el.textContent.trim(), src: el.querySelector('img')?.getAttribute('src') ?? '' } : false;
}, mood, { timeout }).then((h) => h.jsonValue()).catch(() => ({ state: 'timeout', text: '', src: '' }));

let original = null;
let cardName = '';
let packExisted = false;
let floorsReady = false;
try {
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(1500);
    original = await page.evaluate(() => JSON.parse(JSON.stringify(globalThis.SillyTavern.getContext().extensionSettings.stgal)));
    // 总开关关着时先打开（收尾整份恢复原设置后用开关关回去）
    if (original.enabled === false) {
        await setEnabled(true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    floorsReady = true;
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    await page.waitForTimeout(1500);
    if (USE_NAI) {
        // 临时改用 NAI 通道（图生图差分），结束时随原设置一起恢复；密钥只在内存里，不保存
        await page.evaluate(([key, endpoint]) => {
            const draw = globalThis.SillyTavern.getContext().extensionSettings.stgal.draw;
            draw.channel = 'nai';
            Object.assign(draw.nai, { key, endpoint });
        }, [NAI_KEY, NAI_ENDPOINT]);
    }
    cardName = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        return ctx.characters?.[Number(ctx.characterId)]?.name ?? '';
    });
    check('已打开角色聊天', Boolean(cardName), cardName);
    packExisted = await page.evaluate((card) => new Promise((resolve) => {
        const req = indexedDB.open('stgal-assets');
        req.onsuccess = () => {
            const get = req.result.transaction('packs', 'readonly').objectStore('packs').get(card);
            get.onsuccess = () => resolve(Boolean(get.result));
            get.onerror = () => resolve(false);
        };
        req.onerror = () => resolve(false);
    }), cardName);

    await openSettings(page, 'assets');
    await click('#stgal-settings [data-stgal="studio"]');
    await page.waitForSelector('[data-stgal-studio]', { timeout: 5000 });
    check('立绘工坊打开', true);
    await setField('name', NAME);
    await setField('appearance', '1girl, silver hair, long hair, blue eyes, white sailor uniform, red ribbon');
    await setField('seed', '20261203');
    // 只保留 平和、喜悦 两个表情（控制测试耗时）
    await page.evaluate(async () => {
        for (const box of document.querySelectorAll('.stgal-studio-moods input[type="checkbox"]')) {
            const want = box.value === '平和' || box.value === '喜悦';
            if (box.checked !== want) {
                box.click();
                await new Promise((r) => setTimeout(r, 0)); // 等 Vue 更新 v-model 数组，模拟逐个点击
            }
        }
    });
    const cells = await page.evaluate(() => [...document.querySelectorAll('[data-stgal-studio-cell]')].map((e) => e.getAttribute('data-stgal-studio-cell')));
    check('表情格子按勾选生成', JSON.stringify(cells) === JSON.stringify(['平和', '喜悦']), cells.join(','));

    await click('[data-stgal-studio-action="base"]');
    const base = await cellState('平和', 240000);
    if (!isTT) {
        check('试画底图（平和）成功', base.state === 'done' && base.src.startsWith('blob:'), base.state === 'done' ? '' : base.text);
        const transparent = await page.evaluate(async () => {
            const img = document.querySelector('[data-stgal-studio-cell="平和"] img');
            await img.decode();
            const c = document.createElement('canvas');
            c.width = img.naturalWidth;
            c.height = img.naturalHeight;
            const g = c.getContext('2d');
            g.drawImage(img, 0, 0);
            const corner = g.getImageData(2, 2, 1, 1).data[3];
            const center = g.getImageData(c.width >> 1, c.height >> 1, 1, 1).data[3];
            return { corner, center, w: c.width, h: c.height };
        });
        check('抠图：角落透明、主体不透明', transparent.corner === 0 && transparent.center > 200, JSON.stringify(transparent));

        await click('[data-stgal-studio-action="all"]');
        const joy = await cellState('喜悦', 240000);
        check('批量生成差分（喜悦）成功', joy.state === 'done', joy.state === 'done' ? '' : joy.text);
        const mode = await page.evaluate(() => document.querySelector('[data-stgal-studio-mode]')?.textContent.trim() ?? '');
        check('界面标明差分模式（NAI 通道为图生图）', USE_NAI ? /图生图差分/.test(mode) : /图生图差分|同种子换词/.test(mode), mode);
        await page.screenshot({ path: 'scripts/.verify-m7.png' });

        await click('[data-stgal-studio-action="commit"]');
        const msg = await page.waitForFunction(() => document.querySelector('[data-stgal-studio-message]')?.textContent || false, null, { timeout: 10000 })
            .then((h) => h.jsonValue()).catch(() => '');
        check('写入图包', /已写入/.test(msg), msg);
        const stored = await page.evaluate(([card, name]) => new Promise((resolve) => {
            const req = indexedDB.open('stgal-assets');
            req.onsuccess = () => {
                const get = req.result.transaction('packs', 'readonly').objectStore('packs').get(card);
                get.onsuccess = () => resolve(get.result?.library?.characters?.[name] ?? null);
            };
        }), [cardName, NAME]);
        check('图包记录两个表情槽', Boolean(stored?.['平和']?.startsWith('igs-gen:studio-') && stored?.['喜悦']), JSON.stringify(stored));
        const dnaSaved = await page.evaluate((name) => globalThis.SillyTavern.getContext().extensionSettings.stgal.studio.dna.some((d) => d.name === name && d.seed === 20261203), NAME);
        check('DNA 保存到设置（含固定种子）', dnaSaved);
        const listed = await page.evaluate((card) => document.querySelector('#stgal-settings [data-stgal="packs"]')?.textContent.includes(card), cardName);
        check('设置面板图包列表已刷新', listed);
        await click('.stgal-studio-close');

        // 演出层：「开心」→ 喜悦组 → 工坊图（测试楼在最后）
        await closeSettings(page);
        await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
        await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 8000 });
        await page.evaluate(() => document.querySelector('[data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
        const sprite = await page.waitForFunction((name) => document.querySelector(`#stgal-root .stgal-adv-sprite[data-stgal-actor="${name}"] img`)?.getAttribute('src') || false,
            NAME, { timeout: 8000 }).then((h) => h.jsonValue()).catch(() => '');
        check('阅读器显示工坊立绘（开心→喜悦）', String(sprite).startsWith('blob:'), String(sprite));
        await page.screenshot({ path: 'scripts/.verify-m7-reader.png' });
        await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    } else {
        check('tt 无通道时格子显示失败原因', base.state === 'error' && base.text.length > 4, base.text);
        const disabled = await page.evaluate(() => document.querySelector('[data-stgal-studio-action="commit"]')?.disabled);
        check('无成品时写入按钮不可用', disabled === true);
        await click('.stgal-studio-close');
    }
    const relevant = errors.filter((e) => /stgal|st-gal/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.message ?? error));
} finally {
    await page.evaluate(async ([card, name, existed, orig]) => {
        const ctx = globalThis.SillyTavern.getContext();
        document.querySelector('.stgal-studio-close')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        // 删除测试角色的图包条目（原来没有图包则整包删除）
        await new Promise((resolve) => {
            const req = indexedDB.open('stgal-assets');
            req.onsuccess = () => {
                const db = req.result;
                const tx = db.transaction(['packs', 'images'], 'readwrite');
                const packs = tx.objectStore('packs');
                const get = packs.get(card);
                get.onsuccess = () => {
                    const pack = get.result;
                    if (!pack) return;
                    const slots = pack.library.characters[name] ?? {};
                    const ids = Object.values(slots).map((r) => String(r).replace('igs-gen:', '')).filter((id) => id.startsWith('studio-'));
                    for (const id of ids) tx.objectStore('images').delete(`${card}\u0000${id}`);
                    if (!existed) packs.delete(card);
                    else {
                        delete pack.library.characters[name];
                        pack.imageIds = pack.imageIds.filter((id) => !ids.includes(id));
                        packs.put(pack);
                    }
                };
                tx.oncomplete = resolve;
                tx.onerror = resolve;
            };
            req.onerror = resolve;
        });
        if (orig) {
            ctx.extensionSettings.stgal = orig;
            ctx.saveSettingsDebounced();
        }
        window.dispatchEvent(new CustomEvent('stgal:packs-changed'));
    }, [cardName, NAME, packExisted, original]).catch((e) => console.log('清理失败', e));
    if (original?.enabled === false) await setEnabled(false).catch(() => {});
    if (floorsReady) {
        const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
        check('收尾：测试楼留在聊天里（1 楼），已恢复设置、删掉测试角色的图', kept.ok, JSON.stringify(kept));
    }
    await page.waitForTimeout(1500);
    await session.close();
}

console.log(checker.ok ? `\n=== M7 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
