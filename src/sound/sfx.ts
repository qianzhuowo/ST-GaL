// 音效的唯一出口（P16）：一个 AudioContext、一条门控（sound/settings.ts 的 sfxVolume）。
// 各处只调这里的 playUi / playFx / startTyping，不自己 new Audio、不自己建 AudioContext。
// - 演出打开时 attachSfx(settings)，关闭时 detachSfx()：没 attach 就是「浮窗没打开」，一律不出声；
// - 页面切到后台：新的不出声，正在响的（打字音排在后面的字）全部停掉；
// - 系统「减少动态效果」：不出声（同演出里其余动画）；
// - 浏览器要求先有用户手势：打开演出那一下就建 context 并 resume，之后每次点按 / 按键时若被挂起再 resume。
// 和场景 BGM 完全分开（BGM 是 <audio> 元素，有自己的音量 / 静音 / 仅前台），理由见 docs/演出-音效.md「和 BGM 的关系」。
import type { StGalSettings } from '@/host/settings';
import { extensionRootUrl } from '@/skins/assets';
import { activeSkinId } from '@/theme/theme';
import { prefersReducedMotion } from '@/ui/sprite-stage';
import {
    FX_PARTIALS, TYPING_VOICE_DEFS, UI_FAMILIES, typingNoteTimes, uiFamilyOf,
    type FxCue, type Partial, type TypingSample, type UiCue,
} from '@/sound/cues';
import { sfxVolume, type SfxCategory } from '@/sound/settings';

/** 合成分量的整体增益（旧版 chat-sfx.js:84 MASTER_GAIN） */
const SYNTH_GAIN = 0.35;
/** 打字音合成音色的增益（旧版 typewriter-audio.js:63） */
const TYPING_SYNTH_GAIN = 0.3;
const ATTACK_S = 0.005;
const SWEEP_RATIO = 0.6;
const FLOOR = 0.001;
/** 悬停音限频（旧版 ui-sfx.js:9） */
const HOVER_GAP_MS = 80;
/** 每个音随机偏一点音高，重复的字听起来不像盖章（旧版 typewriter-audio.js:68） */
const PITCH_JITTER = 0.04;
const GESTURES = ['pointerdown', 'keydown'] as const;

export interface SfxHandle {
    stop(): void;
}

let settings: StGalSettings | null = null;
let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
const samples = new Map<TypingSample, Promise<AudioBuffer | null>>();
const active = new Set<SfxHandle>();
let lastHover = -Infinity;

function context(): AudioContext | null {
    if (ctx && ctx.state !== 'closed') return ctx;
    const Ctor = globalThis.AudioContext ?? (globalThis as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
        ctx = new Ctor({ latencyHint: 'playback' });
    } catch {
        return null;
    }
    noise = null;
    samples.clear();
    return ctx;
}

function resume(): void {
    if (ctx?.state === 'suspended' && document.visibilityState !== 'hidden') void ctx.resume().catch(() => {});
}

function onVisibility(): void {
    if (document.visibilityState === 'hidden') stopAll();
}

function stopAll(): void {
    for (const h of [...active]) h.stop();
}

/** 演出打开时调（在打开演出的那次点击里：顺便解锁音频） */
export function attachSfx(next: StGalSettings): void {
    if (settings) return;
    settings = next;
    if (next.sound.enabled) {
        const c = context();
        resume();
        // 预载打字音采样：第一页打字时再取，解码晚到会丢掉前面的字
        if (c && next.sound.typing.enabled) {
            for (const kind of ['dialogue', 'narration'] as const) {
                const def = TYPING_VOICE_DEFS[next.sound.typing[kind]];
                if ('sample' in def) void sample(c, def.sample);
            }
        }
    }
    for (const name of GESTURES) document.addEventListener(name, resume, true);
    document.addEventListener('visibilitychange', onVisibility);
}

/** 演出关闭时调：正在响的全部停掉，之后不再出声 */
export function detachSfx(): void {
    if (!settings) return;
    settings = null;
    stopAll();
    for (const name of GESTURES) document.removeEventListener(name, resume, true);
    document.removeEventListener('visibilitychange', onVisibility);
}

/** 这一类现在的音量（0 = 不出声）：门控只有 sfxVolume 一处 */
function volumeOf(category: SfxCategory): number {
    if (!settings) return 0;
    return sfxVolume(settings.sound, category, {
        readerOpen: true,
        hidden: document.visibilityState === 'hidden',
        reducedMotion: prefersReducedMotion(),
    });
}

function noiseBuffer(c: AudioContext): AudioBuffer {
    if (noise) return noise;
    const rate = c.sampleRate || 44100;
    noise = c.createBuffer(1, rate, rate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return noise;
}

/** 一次发声的出口节点：增益 = 这次的音量，接到 destination；这次的所有节点都挂在它下面 */
function output(c: AudioContext, volume: number): GainNode {
    const out = c.createGain();
    out.gain.value = volume;
    out.connect(c.destination);
    return out;
}

/** 排一组合成分量（at 为起点，pitch 整体移调），返回要 stop 的源节点 */
function schedule(c: AudioContext, out: AudioNode, partials: readonly Partial[], at: number, gain: number, pitch = 1): AudioScheduledSourceNode[] {
    const sources: AudioScheduledSourceNode[] = [];
    for (const q of partials) {
        const t = at + q.start;
        const peak = q.gain * gain;
        const attack = q.attack ?? ATTACK_S;
        const env = c.createGain();
        env.gain.setValueAtTime(0, t);
        env.gain.linearRampToValueAtTime(peak, t + attack);
        env.gain.exponentialRampToValueAtTime(Math.max(1e-6, peak * FLOOR), t + q.duration);
        env.connect(out);
        const sweep = q.duration * (q.sweep ?? SWEEP_RATIO);
        let src: AudioScheduledSourceNode;
        if (q.wave === 'noise') {
            const buf = c.createBufferSource();
            buf.buffer = noiseBuffer(c);
            buf.loop = true;
            const filter = c.createBiquadFilter();
            filter.type = q.filter ?? 'bandpass';
            filter.Q.setValueAtTime(q.q ?? 1, t);
            filter.frequency.setValueAtTime(q.from * pitch, t);
            if (q.from !== q.to) filter.frequency.exponentialRampToValueAtTime(q.to * pitch, t + sweep);
            buf.connect(filter);
            filter.connect(env);
            src = buf;
        } else {
            const osc = c.createOscillator();
            osc.type = q.wave;
            osc.frequency.setValueAtTime(q.from * pitch, t);
            if (q.from !== q.to) osc.frequency.exponentialRampToValueAtTime(q.to * pitch, t + sweep);
            osc.connect(env);
            src = osc;
        }
        src.start(t);
        src.stop(t + q.duration + 0.02);
        sources.push(src);
    }
    return sources;
}

/** 一次发声：建出口、排节点、登记到 active，播完或 stop 时断开 */
function play(category: SfxCategory, build: (c: AudioContext, out: GainNode, at: number) => AudioScheduledSourceNode[] | Promise<AudioScheduledSourceNode[]>, lengthS: number): SfxHandle | null {
    const volume = volumeOf(category);
    if (!(volume > 0)) return null;
    const c = context();
    if (!c) return null;
    resume();
    const out = output(c, volume);
    let sources: AudioScheduledSourceNode[] = [];
    let done = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const handle: SfxHandle = {
        stop() {
            if (done) return;
            done = true;
            if (timer) clearTimeout(timer);
            active.delete(handle);
            for (const s of sources) { try { s.stop(); } catch { /* 已停 */ } }
            try { out.disconnect(); } catch { /* 已断开 */ }
        },
    };
    active.add(handle);
    const at = c.currentTime + 0.01;
    void Promise.resolve(build(c, out, at)).then((list) => {
        sources = list;
        if (done) { handle.stop(); return; }
        timer = setTimeout(() => { timer = null; handle.stop(); }, (lengthS + 0.2) * 1000);
    }, () => handle.stop());
    return handle;
}

const lengthOf = (partials: readonly Partial[]) => partials.reduce((m, q) => Math.max(m, q.start + q.duration), 0);

/** 界面音：翻页、选项悬停 / 确认、设置开 / 关。音色族跟当前皮肤；悬停 80ms 内只响一次 */
export function playUi(cue: UiCue): SfxHandle | null {
    if (cue === 'hover') {
        const now = performance.now();
        if (now - lastHover < HOVER_GAP_MS) return null;
        lastHover = now;
    }
    const partials = UI_FAMILIES[uiFamilyOf(activeSkinId.value)][cue];
    return play('ui', (c, out, at) => schedule(c, out, partials, at, SYNTH_GAIN), lengthOf(partials));
}

/** 演出音：获得物品、过场标题卡；impact 留给掷骰落点 */
export function playFx(cue: FxCue): SfxHandle | null {
    const partials = FX_PARTIALS[cue];
    return play('fx', (c, out, at) => schedule(c, out, partials, at, SYNTH_GAIN), lengthOf(partials));
}

function sample(c: AudioContext, id: TypingSample): Promise<AudioBuffer | null> {
    let pending = samples.get(id);
    if (!pending) {
        pending = fetch(`${extensionRootUrl()}assets/audio/typewriter-${id}.ogg`)
            .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
            .then((bytes) => c.decodeAudioData(bytes))
            .catch(() => null);
        samples.set(id, pending);
    }
    return pending;
}

/**
 * 打字音：这一页从现在开始逐字打，每字 msPerChar 毫秒；按字排好音（跳过标点空白、至少隔 80ms、至多 40 个）。
 * 台词 / 心里话用台词音色，旁白用旁白音色。换页、打完、跳过、关演出时由播放控制调 stop
 */
export function startTypingSound(text: string, msPerChar: number, kind: 'dialogue' | 'narration'): SfxHandle | null {
    const times = typingNoteTimes(text, msPerChar);
    if (!times.length || !settings) return null;
    const def = TYPING_VOICE_DEFS[settings.sound.typing[kind]];
    const span = times[times.length - 1]! / 1000 + 0.3;
    return play('typing', async (c, out, at) => {
        const jitter = () => 1 + (Math.random() * 2 - 1) * PITCH_JITTER;
        if ('partials' in def) return times.flatMap((ms) => schedule(c, out, def.partials, at + ms / 1000, TYPING_SYNTH_GAIN, jitter()));
        const buffer = await sample(c, def.sample);
        if (!buffer) return [];
        // 采样解码可能晚于开始打字：已经过去的字不补
        const base = at;
        return times.filter((ms) => base + ms / 1000 > c.currentTime).map((ms) => {
            const src = c.createBufferSource();
            src.buffer = buffer;
            src.playbackRate.value = (def.rate ?? 1) * jitter();
            src.connect(out);
            src.start(base + ms / 1000);
            return src;
        });
    }, span);
}
