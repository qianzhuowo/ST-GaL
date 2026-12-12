// P16 音效真实验证（ST / tt）：node scripts/verify-sfx.mjs [--tt]
// 页面里先换上假的 AudioContext（记录每次发声的出口音量、第一个振荡器的频率、采样解码与 start / stop），再打开演出：
// 1. 「演出」分区有音效组（总开关、总音量、三类开关与音量、两个打字音色）；
// 2. 各触发点出声：翻页、获得物品、过场标题卡、选项悬停、点选项确认（改成「只填入」不发送）、设置开 / 关、打字音（dududu 采样从 assets/audio 读到）；
// 3. 音量 = 总音量 × 分类音量；打字中显示整页时打字音停；
// 4. 不出声：关界面音效、关总开关、档位「轻量」、页面在后台、系统减少动态效果；关演出时正在响的打字音停、之后不再出声；
// 5. 全程没有 new Audio。
// 测试楼（extra.stgalTest = 'sfx'）留在聊天里下次复用；收尾恢复音效 / 演出 / 布局 / 模块 / 播放设置与阅读进度，设置存回服务器。
// 翻页用空格；不在最后一楼按 →。
import { openSession, createChecker, isTT, openSettings, closeSettings, useWindowMode } from './lib/session.mjs';
import { useTestFloors, settleTestFloors } from './lib/test-floors.mjs';

const checker = createChecker();
const { check } = checker;
const session = await openSession();
const { page } = session;
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

// ===== 假音频：在打开演出之前装上（出口第一次发声时才建 context） =====
await page.evaluate(() => {
    const log = [];
    let audioNew = 0;
    const RealAudio = globalThis.Audio;
    globalThis.Audio = function (...args) { audioNew++; return new RealAudio(...args); };
    class Param {
        constructor(v = 0) { this.value = v; this.onset = null; }
        setValueAtTime(v) { this.onset?.(v); this.value = v; }
        linearRampToValueAtTime() {}
        exponentialRampToValueAtTime() {}
        setTargetAtTime() {}
        cancelScheduledValues() {}
    }
    class FakeCtx {
        constructor() { this.state = 'running'; this.sampleRate = 44100; this.destination = { dest: true }; this.t0 = performance.now(); log.push({ t: 'ctx' }); }
        get currentTime() { return (performance.now() - this.t0) / 1000; }
        resume() { return Promise.resolve(); }
        suspend() { return Promise.resolve(); }
        node(extra = {}) {
            const ctx = this;
            return Object.assign({
                connect(target) { if (target === ctx.destination) log.push({ t: 'out', vol: this.gain?.value }); return target; },
                disconnect() {},
            }, extra);
        }
        source(kind, extra) {
            return this.node({
                ...extra,
                start() { log.push({ t: 'start', kind: this.buffer?.sample ? 'sample' : kind }); },
                stop() { log.push({ t: 'stop' }); },
                onended: null,
            });
        }
        createGain() { return this.node({ gain: new Param(1) }); }
        createOscillator() {
            const osc = this.source('osc', { type: 'sine', frequency: new Param(440) });
            let first = true;
            osc.frequency.onset = (v) => { if (first) { first = false; log.push({ t: 'osc', f: Math.round(v * 100) / 100 }); } };
            return osc;
        }
        createBufferSource() { return this.source('buffer', { buffer: null, loop: false, playbackRate: new Param(1) }); }
        createBiquadFilter() { return this.node({ type: 'bandpass', frequency: new Param(350), Q: new Param(1) }); }
        createBuffer(_c, len, rate) { return { duration: len / rate, getChannelData: () => new Float32Array(len) }; }
        decodeAudioData(bytes) { log.push({ t: 'decode', bytes: bytes.byteLength }); return Promise.resolve({ duration: 0.1, sample: true }); }
    }
    globalThis.AudioContext = FakeCtx;
    globalThis.__sfx = { log, audioNew: () => audioNew };
});

const mark = () => page.evaluate(() => globalThis.__sfx.log.length);
/** 从 from 起的发声：每个出口的音量与它之后第一个振荡器频率 */
const sounds = (from) => page.evaluate((from) => {
    const log = globalThis.__sfx.log.slice(from);
    const out = [];
    for (const e of log) {
        if (e.t === 'out') out.push({ vol: Math.round(e.vol * 1000) / 1000, f: null, samples: 0 });
        else if (e.t === 'osc' && out.length && out[out.length - 1].f === null) out[out.length - 1].f = e.f;
        else if (e.t === 'start' && e.kind === 'sample' && out.length) out[out.length - 1].samples++;
    }
    return out;
}, from);
const events = (from, t) => page.evaluate(([from, t]) => globalThis.__sfx.log.slice(from).filter((e) => e.t === t), [from, t]);
const sleep = (ms) => page.waitForTimeout(ms);
const has = (list, vol, f) => list.some((s) => s.vol === vol && (f === undefined || s.f === f));

// 皮肤默认渐变黑幕 → glass 音色族：翻页 1568、悬停 2093、确认 1318、打开 1046；物品 1046（三角波）、标题卡 523.25
const F = { page: 1568, hover: 2093, confirm: 1318, open: 1046, close: 1568, item: 1046, title: 523.25 };
const V = { ui: 0.4, fx: 0.3, typing: 0.5 };

const TAG = 'sfx';
const ITEM = 'STGAL音效钥匙';
const MES = [
    '[igs-scene:教室|黄昏|晴][igs-char:小雪|平和|第1页。今天的风好大呀，我们去天台看看吧。]',
    '[igs-char:小雪|平和|第2页。你听，好像有人在唱歌。]',
    `[igs-item:${ITEM}|1|测试用的钥匙]`,
    '[igs-scene:天台|夜晚|晴][igs-char:小雪|平和|第4页。星星出来了，真好看。]',
    '[igs-char:小雪|平和|第5页。我们再待一会儿吧，好不好？]',
    '[igs-char:小雪|平和|第6页。风有点冷了，不过没关系。]',
    '[igs-char:小雪|平和|第7页。下次还要一起来哦。]',
    '[igs-char:小雪|平和|第8页。那就说定了。]',
    '[igs-choice:向前走|回头看]',
].join('');
const FLOORS = [{ mes: MES }];

const TEXT = () => page.evaluate(() => document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? '');
const pageNo = async () => Number(/第(\d+)页/.exec(await TEXT())?.[1] ?? 0);
const hasCard = () => page.evaluate(() => Boolean(document.querySelector('#stgal-root .stgal-title-card')));
const dismissCard = async () => {
    if (!(await hasCard())) return;
    await page.evaluate(() => document.querySelector('#stgal-root .stgal-title-card')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-title-card'), null, { timeout: 3000 }).catch(() => {});
};
/** 空格翻一页（打字中第一下只显示整页，所以按到游标真的变了为止）；cond 判断到了没有 */
const space = async (cond) => {
    for (let i = 0; i < 3; i++) {
        await page.keyboard.press('Space');
        const ok = await page.waitForFunction(cond.fn, cond.arg, { timeout: 1500 }).then(() => true).catch(() => false);
        if (ok) return true;
    }
    return false;
};
const toPage = (n) => space({ fn: (n) => new RegExp(`第${n}页`).test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), arg: n });
const toItem = () => space({ fn: (n) => Boolean(document.querySelector(`#stgal-root [data-stgal-item="${n}"]`)), arg: ITEM });

const setSound = (patch) => page.evaluate((patch) => {
    const s = globalThis.SillyTavern.getContext().extensionSettings.stgal;
    const merge = (a, b) => { for (const [k, v] of Object.entries(b)) a[k] = v && typeof v === 'object' ? merge({ ...(a[k] ?? {}) }, v) : v; return a; };
    s.sound = merge({ ...s.sound }, patch);
}, patch);
const pick = async (attr, value, tab) => {
    await openSettings(page, tab);
    await page.evaluate(({ attr, value }) => {
        const el = document.querySelector(`#stgal-settings [${attr}]`);
        if (!el) return;
        if (el.type === 'checkbox') el.checked = value;
        else el.value = value;
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }, { attr, value });
    await closeSettings(page);
};
const openReader = async () => {
    await page.evaluate(() => document.getElementById('stgal-wand-entry')?.click());
    await page.waitForSelector('#stgal-root .stgal-stage', { timeout: 10000 });
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-layout="adv"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await sleep(500);
};
const closeReader = async () => {
    await dismissCard();
    await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    await page.waitForFunction(() => !document.querySelector('#stgal-root .stgal-overlay'), null, { timeout: 5000 }).catch(() => {});
};
const clearProgress = (chatId) => page.evaluate((id) => {
    delete globalThis.SillyTavern.getContext().chatMetadata.stgal_reading;
    localStorage.removeItem(`stgal.reading:${id}`);
}, chatId);
/** 清进度重开，跳到本楼第 1 页（跳转不算第一次读到） */
const freshStart = async (chatId) => {
    await closeReader();
    await clearProgress(chatId);
    await openReader();
    await page.keyboard.press('Shift+ArrowLeft');
    await page.waitForFunction(() => /第1页/.test(document.querySelector('#stgal-root .igs-dialog-layer .igs-text')?.textContent ?? ''), null, { timeout: 5000 });
    await dismissCard();
};
const setModuleItems = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="mod-items"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);
const setEnabled = (on) => page.evaluate((v) => {
    const box = document.querySelector('#stgal-settings-panel [data-stgal="enabled"]');
    if (!box || box.checked === v) return;
    box.checked = v;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}, on);

let original = null;
let restoreWindow = async () => {};
try {
    restoreWindow = await useWindowMode(page, 'overlay');
    await page.evaluate(async () => {
        const ctx = globalThis.SillyTavern.getContext();
        if (!ctx.getCurrentChatId?.() && ctx.characters?.length) await ctx.selectCharacterById(0);
    });
    await page.waitForFunction(() => Boolean(globalThis.SillyTavern.getContext().getCurrentChatId?.()), null, { timeout: 20000 }).catch(() => {});
    original = await page.evaluate(() => {
        const ctx = globalThis.SillyTavern.getContext();
        const chatId = String(ctx.getCurrentChatId?.() ?? '');
        const s = ctx.extensionSettings.stgal ?? {};
        return {
            chatId,
            sound: JSON.stringify(s.sound ?? null),
            sprite: JSON.stringify(s.sprite ?? null),
            choices: JSON.stringify(s.choices ?? null),
            scene: JSON.stringify(s.scene ?? null),
            layout: s.layout ?? 'adv',
            skin: s.theme?.skin ?? 'gradient-veil',
            items: s.modules?.items === true,
            enabled: s.enabled !== false,
            meta: ctx.chatMetadata?.stgal_reading === undefined ? null : JSON.stringify(ctx.chatMetadata.stgal_reading),
            local: localStorage.getItem(`stgal.reading:${chatId}`),
            playback: localStorage.getItem('stgal.playback'),
        };
    });
    const { chatId } = original;
    check('已打开聊天', Boolean(chatId), chatId);
    if (!original.enabled) {
        await setEnabled(true);
        await page.waitForFunction(() => Boolean(document.getElementById('stgal-wand-entry')), null, { timeout: 10000 }).catch(() => {});
    }
    const { reused } = await useTestFloors(page, TAG, FLOORS);
    check(reused ? '复用聊天里已有的测试楼' : '注入测试楼并保存（下次复用）', true);
    await sleep(1500);
    await setModuleItems(true);
    await sleep(800);

    // 音色族跟皮肤：测试期间固定用渐变黑幕（glass），收尾换回
    await pick('data-stgal-theme="skin"', 'gradient-veil', 'look');

    // 1. 设置面板
    await openSettings(page, 'stage');
    const panel = await page.evaluate(() => {
        const q = (k) => document.querySelector(`#stgal-settings [data-stgal-sound="${k}"]`);
        return {
            keys: ['enabled', 'volume', 'fx', 'fxVolume', 'ui', 'uiVolume', 'typing', 'typingVolume', 'dialogue', 'narration'].filter((k) => q(k)),
            voices: q('dialogue') ? [...q('dialogue').options].length : 0,
        };
    });
    check('「演出」分区有音效组：总开关、总音量、三类开关与音量、台词 / 旁白音色（11 种）', panel.keys.length === 10 && panel.voices === 11, JSON.stringify(panel));
    await closeSettings(page);

    // 基准：全开，演出 0.3、界面 0.4、打字 0.5；标题卡开；打字瞬间
    await setSound({ enabled: true, volume: 1, fx: { enabled: true, volume: V.fx }, ui: { enabled: true, volume: V.ui }, typing: { enabled: true, volume: V.typing, dialogue: 'dududu', narration: 'keyboard' } });
    await page.evaluate(() => {
        const s = globalThis.SillyTavern.getContext().extensionSettings.stgal;
        s.scene.titleCard = { enabled: true, onLocation: true, onTime: true };
    });
    await pick('data-stgal-play="typeSpeed"', 'instant', 'play');
    await freshStart(chatId);

    // 2. 各触发点
    let m = await mark();
    await toPage(2);
    await sleep(200);
    let got = await sounds(m);
    check('翻页出界面音（音量 0.4，glass 翻页音）', has(got, V.ui, F.page), JSON.stringify(got));
    m = await mark();
    check('翻到物品页', await toItem());
    await sleep(200);
    got = await sounds(m);
    check('第一次读到获得物品页：出物品音（音量 0.3，上行琶音）', has(got, V.fx, F.item), JSON.stringify(got));
    m = await mark();
    await toPage(4);
    await page.waitForFunction(() => Boolean(document.querySelector('#stgal-root .stgal-title-card')), null, { timeout: 3000 }).catch(() => {});
    await sleep(200);
    got = await sounds(m);
    check('换地点出标题卡：出标题卡音（音量 0.3，两声钟）', (await hasCard()) && has(got, V.fx, F.title), JSON.stringify(got));
    await dismissCard();

    // 选项：最后一页
    await page.keyboard.press('Shift+ArrowRight');
    await page.waitForSelector('#stgal-root [data-stgal-choice="0"]', { timeout: 5000 }).catch(() => {});
    await sleep(300);
    m = await mark();
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-choice="0"]')?.dispatchEvent(new PointerEvent('pointerenter')));
    await sleep(150);
    got = await sounds(m);
    check('选项悬停出悬停音（音量 0.4）', has(got, V.ui, F.hover), JSON.stringify(got));
    // 点选项：先改成「只填入」，不发给 AI
    await page.evaluate(() => { globalThis.SillyTavern.getContext().extensionSettings.stgal.choices.clickAction = 'fill'; });
    m = await mark();
    await page.evaluate(() => document.querySelector('#stgal-root [data-stgal-choice="0"]')?.click());
    await sleep(200);
    got = await sounds(m);
    const filled = await page.evaluate(() => document.querySelector('#send_textarea')?.value ?? '');
    check('点选项出确认音（只填入输入框）', filled === '向前走' && has(got, V.ui, F.confirm), JSON.stringify({ filled, got }));
    await page.evaluate(() => { const t = document.querySelector('#send_textarea'); if (t) { t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); } });

    m = await mark();
    await openSettings(page, 'stage');
    await sleep(150);
    const afterOpen = await sounds(m);
    await closeSettings(page);
    await sleep(150);
    got = await sounds(m);
    check('设置浮层打开 / 关闭出界面音', has(afterOpen, V.ui, F.open) && got.filter((s) => s.vol === V.ui).length >= 2, JSON.stringify(got));

    // 3. 打字音：慢档，回第 5 页打字
    await pick('data-stgal-play="typeSpeed"', 'slow', 'play');
    m = await mark();
    await page.keyboard.press('ArrowLeft');
    await sleep(900);
    got = await sounds(m);
    const decodes = await events(0, 'decode');
    const sampleStarts = (await events(m, 'start')).filter((e) => e.kind === 'sample').length;
    check('打字时出打字音（音量 0.5，按字排 dududu 采样）', got.some((s) => s.vol === V.typing) && sampleStarts >= 3, JSON.stringify({ got, sampleStarts }));
    check('打字音采样从 assets/audio 读到（dududu.ogg 7107 字节）', decodes.some((d) => d.bytes === 7107), JSON.stringify(decodes));
    m = await mark();
    await page.keyboard.press('Space');
    await sleep(200);
    check('打字中按空格显示整页：打字音停', (await events(m, 'stop')).length >= 1);

    // 音量：总音量 0.5 → 翻页 0.2
    await pick('data-stgal-play="typeSpeed"', 'instant', 'play');
    await pick('data-stgal-sound="volume"', '0.5', 'stage');
    m = await mark();
    await page.keyboard.press('ArrowLeft');
    await sleep(200);
    got = await sounds(m);
    check('总音量 0.5：翻页音量 = 0.5 × 0.4', has(got, 0.2, F.page) && !has(got, V.ui), JSON.stringify(got));
    const saved = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.sound.volume);
    check('总音量写入设置', saved === 0.5, String(saved));
    await pick('data-stgal-sound="volume"', '1', 'stage');

    // 4. 不出声
    const prevSilent = async (label) => {
        const m0 = await mark();
        await page.keyboard.press('ArrowLeft');
        await sleep(250);
        const s = await sounds(m0);
        check(label, s.length === 0, JSON.stringify(s));
    };
    await pick('data-stgal-sound="ui"', false, 'stage');
    await prevSilent('关界面音效：翻页不出声');
    await pick('data-stgal-sound="ui"', true, 'stage');
    await pick('data-stgal-sound="enabled"', false, 'stage');
    await prevSilent('关总开关：不出声');
    await pick('data-stgal-sound="enabled"', true, 'stage');
    await pick('data-stgal-stage="preset"', 'light', 'stage');
    const lightSound = await page.evaluate(() => globalThis.SillyTavern.getContext().extensionSettings.stgal.sound);
    check('档位「轻量」关掉演出与界面音效、不动打字音', !lightSound.fx.enabled && !lightSound.ui.enabled && lightSound.typing.enabled, JSON.stringify(lightSound));
    await prevSilent('档位「轻量」：翻页不出声');
    await pick('data-stgal-stage="preset"', 'recommended', 'stage');
    m = await mark();
    await page.keyboard.press('ArrowLeft');
    await sleep(200);
    check('档位「推荐」：翻页又出声', (await sounds(m)).length > 0);

    await page.evaluate(() => {
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
        document.dispatchEvent(new Event('visibilitychange'));
    });
    await prevSilent('页面在后台：不出声');
    await page.evaluate(() => {
        delete document.visibilityState;
        document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await prevSilent('系统减少动态效果：不出声');
    await page.emulateMedia({ reducedMotion: 'no-preference' });

    // 关演出：正在打的字停掉，之后点画面也不出声
    await pick('data-stgal-play="typeSpeed"', 'slow', 'play');
    await page.keyboard.press('Shift+ArrowLeft');
    await sleep(300);
    await page.keyboard.press('Space');
    await sleep(400);
    const typingNow = (await events(await mark() - 40, 'start')).some((e) => e.kind === 'sample');
    m = await mark();
    await closeReader();
    await sleep(200);
    const stops = (await events(m, 'stop')).length;
    const m2 = await mark();
    await page.keyboard.press('Space');
    await sleep(300);
    check('关演出：正在响的打字音停掉，之后不再出声', typingNow && stops >= 1 && (await sounds(m2)).length === 0, `typing=${typingNow} stops=${stops}`);

    check('全程没有 new Audio', (await page.evaluate(() => globalThis.__sfx.audioNew())) === 0);
    const relevant = errors.filter((e) => /stgal|st-gal|sfx|audio/i.test(e));
    check('无 ST-GaL 页面错误', relevant.length === 0, relevant.join(' | '));
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    try {
        await page.emulateMedia({ reducedMotion: 'no-preference' }).catch(() => {});
        await closeReader().catch(() => {});
        if (original) {
            if (!original.items) await setModuleItems(false);
            await page.evaluate((o) => {
                const ctx = globalThis.SillyTavern.getContext();
                const s = ctx.extensionSettings.stgal;
                for (const k of ['sound', 'sprite', 'scene', 'choices']) {
                    const v = JSON.parse(o[k]);
                    if (v === null) delete s[k]; else s[k] = v;
                }
                s.layout = o.layout;
                ctx.saveSettingsDebounced();
                if (o.meta === null) delete ctx.chatMetadata.stgal_reading; else ctx.chatMetadata.stgal_reading = JSON.parse(o.meta);
                if (o.local === null) localStorage.removeItem(`stgal.reading:${o.chatId}`); else localStorage.setItem(`stgal.reading:${o.chatId}`, o.local);
                if (o.playback === null) localStorage.removeItem('stgal.playback'); else localStorage.setItem('stgal.playback', o.playback);
            }, original);
            const kept = await settleTestFloors(page, TAG, FLOORS).catch((e) => ({ ok: false, error: String(e) }));
            await pick('data-stgal-theme="skin"', original.skin, 'look').catch(() => {});
            await page.evaluate(() => document.querySelector('#stgal-root [data-act="close"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))).catch(() => {});
            const now = await page.evaluate(() => {
                const s = globalThis.SillyTavern.getContext().extensionSettings.stgal;
                return { sound: JSON.stringify(s.sound ?? null), items: s.modules?.items === true, skin: s.theme?.skin };
            });
            check('收尾：测试楼留着，已恢复音效 / 皮肤 / 演出 / 布局 / 模块 / 播放设置与进度', kept.ok && now.sound === original.sound && now.items === original.items && now.skin === original.skin, `${JSON.stringify(kept)} / ${JSON.stringify(now)}`);
            if (!original.enabled) await setEnabled(false).catch(() => {});
        }
    } catch (e) {
        check('收尾', false, String(e));
    }
    await restoreWindow().catch(() => {});
    await session.close();
}

console.log(checker.ok ? `\n=== 音效 ${isTT ? 'tt' : 'ST'} 验证全部通过 ===` : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
