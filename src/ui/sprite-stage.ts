// 立绘呈现的界面接入（P3 + P7 多人同屏）：ADV / NVL 两个布局共用这一份，规则都在 stage/sprite-direction.ts 与 stage/slots.ts。
// - 站位：store.cast 是台上的人（从左到右），席位中心由 seatCenters(布局, 人数) 给出，写成 --stgal-seat-x；重叠时说话人在最上层；
// - 走位：留在台上的人换了席位中心时，从旧中心平移到新中心（MOVE_MS，WAAPI 只动 transform）；
// - 亮度与调色：每个立绘写 --igs-sprite-dim，是一整条 filter 链（亮度档 + P9 环境调色，stage/scene-grade.ts spriteFilter），CSS 的 filter 与恐怖皮肤的 filter 链都读这个变量；
// - 呼吸、陪衬前倾：根节点挂 data-igs-sprite-breathe / data-igs-cast-breathe / data-igs-cast-lean，立绘上写错相与角度变量；
// - 入场 / 退场：布局用 <Transition :css="false"> 调 onEnter / onLeave；
// - 说话轻弹、情绪动作：第一次读到这一页时对说话人播一次（store.arrival.fresh；翻回、跳楼、读档、同一页重画、换布局都不重播），翻页时取消上一页的；
// - 换表情交叉淡化：同一席位同一个人换图时，把旧图盖在上面淡出；
// - 贴脚：扫图片底部透明边，写 --igs-sprite-feet（img 自身高度的比例）。
// 跳过中、系统「减少动态效果」时一律不播动画（呼吸、前倾由 CSS 媒体查询关掉）。
import { computed, nextTick, onBeforeUnmount, reactive, watch, type Ref } from 'vue';
import type { StGalSettings } from '@/host/settings';
import type { ReaderStore } from '@/ui/reader-store';
import type { Playback } from '@/ui/playback';
import { seatCenters, seatSide, type StageLayoutKind } from '@/stage/slots';
import { eventText } from '@/reading/playback';
import { stageVersion } from '@/ui/settings/state';
import {
    castBreathePhase, entranceFrames, entranceSide, ENTER_MS, EXIT_MS, MOVE_MS, feetFromAlpha, feetGap, FEET_PROBE_W, leanDeg, pageCue,
    SPEAK_BOUNCE, SPRITE_ACTION_FRAMES, spriteTier, type SpriteMotionSpec, type SpriteTier,
} from '@/stage/sprite-direction';
import { spriteFilter } from '@/stage/scene-grade';

const EASE = 'cubic-bezier(.2,.7,.3,1)';
const FADE_MS = 180;
const DECODE_WAIT_MS = 1500;

export function prefersReducedMotion(): boolean {
    return Boolean(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

export interface SpriteStageOptions {
    store: ReaderStore;
    settings: StGalSettings;
    playback: Playback;
    /** 布局根节点（在里面按 data-stgal-actor 找立绘） */
    root: Ref<HTMLElement | null>;
    /** 哪个布局：决定席位中心（stage/slots.ts seatCenters），进而决定入场方向、前倾方向与走位距离 */
    layout: StageLayoutKind;
}

/** 贴脚扫描结果按图片地址缓存（同一张图只扫一次，换布局也不重扫） */
const feetCache = reactive(new Map<string, number>());
const feetPending = new Set<string>();

async function scanFeet(url: string): Promise<number | null> {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, DECODE_WAIT_MS))]);
    if (!img.naturalWidth || !img.naturalHeight) return null;
    const w = FEET_PROBE_W;
    const h = Math.max(1, Math.round((img.naturalHeight * w) / img.naturalWidth));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    if (!g) return null;
    g.drawImage(img, 0, 0, w, h);
    // 跨域图会污染画布，getImageData 抛错：当作没有透明边
    try { return feetFromAlpha(g.getImageData(0, 0, w, h).data, w, h); } catch { return null; }
}

function requestFeet(url: string | null): void {
    if (!url || feetCache.has(url) || feetPending.has(url)) return;
    feetPending.add(url);
    void scanFeet(url).then((feet) => { feetCache.set(url, feetGap(feet)); }).finally(() => feetPending.delete(url));
}

function play(el: Element, spec: SpriteMotionSpec): Animation | null {
    if (typeof (el as HTMLElement).animate !== 'function') return null;
    try {
        return (el as HTMLElement).animate(spec.frames.map((transform) => ({ transform })), {
            duration: spec.duration, easing: spec.easing, composite: 'add', fill: spec.fill ?? 'none',
        });
    } catch {
        return null;
    }
}

export function useSpriteStage(options: SpriteStageOptions) {
    const { store, settings, playback, root, layout } = options;
    const sprite = computed(() => (void stageVersion.value, settings.sprite));
    const still = () => Boolean(playback.skip.value) || prefersReducedMotion();

    const current = computed(() => store.current.value?.event ?? null);
    const speaker = computed(() => {
        const e = current.value;
        return e && (e.kind === 'say' || e.kind === 'thought') ? e.character : null;
    });
    const pageText = computed(() => eventText(current.value ?? undefined));

    /** 陪衬朝向：最近一个说话的人（旁白页保持上一页的朝向） */
    const leanSpeaker = computed(() => {
        const steps = store.steps.value;
        for (let i = Math.min(store.cursor.value, steps.length - 1); i >= 0; i--) {
            const e = steps[i]?.event;
            if (e?.kind === 'say' || e?.kind === 'thought') return e.character;
        }
        return null;
    });

    /** 台上的人与各自的席位中心（从左到右）；布局 v-for 它 */
    const seats = computed(() => {
        const cast = store.cast.value;
        const centers = seatCenters(layout, cast.length);
        return cast.map((actor, index) => ({ actor, index, x: centers[index]!, side: seatSide(centers[index]!) }));
    });

    function seatXOf(actor: string): number | null {
        return seats.value.find((s) => s.actor === actor)?.x ?? null;
    }

    function tierOf(actor: string): SpriteTier {
        return spriteTier(actor, speaker.value, pageText.value, store.assets.aliasesOf(actor));
    }

    /** 立绘根节点的 data 属性：哪些常驻动效开着 */
    const rootAttrs = computed(() => {
        const m = sprite.value.motion;
        return {
            'data-igs-sprite-breathe': m.breathing ? '' : undefined,
            'data-igs-cast-breathe': m.castBreathing ? '' : undefined,
            'data-igs-cast-lean': m.castLean ? '' : undefined,
        };
    });

    /** 单个立绘的样式变量 */
    function spriteStyle(actor: string | null): Record<string, string> {
        if (!actor) return {};
        const x = seatXOf(actor);
        const lean = leanSpeaker.value;
        const leanX = lean ? seatXOf(lean) : null;
        const tier = tierOf(actor);
        const phase = castBreathePhase(actor);
        const url = sprite.value.plantFeet ? store.spriteUrl(actor) : null;
        const feet = url ? feetCache.get(url) ?? 0 : 0;
        return {
            '--stgal-seat-x': String(x ?? 50),
            // 重叠时说话人在最上层，被点名的其次（都在 cast 层内部，不越过对话框、选项、标题卡）
            'z-index': tier === 'speaker' ? '3' : tier === 'called' ? '2' : '1',
            '--igs-sprite-dim': spriteFilter(tier, store.grade.value),
            '--igs-sprite-lean': `${x != null && actor !== lean ? leanDeg(x, leanX) : 0}deg`,
            '--igs-cast-breathe': `${phase.period}s`,
            '--igs-cast-breathe-delay': `${phase.delay}s`,
            '--igs-sprite-feet': String(feet),
        };
    }

    /** 单个立绘的 data 属性：席位左中右与中心（入场方向、验证脚本用） */
    function seatAttrs(actor: string): Record<string, string | undefined> {
        const seat = seats.value.find((s) => s.actor === actor);
        return { 'data-stgal-seat': seat?.side, 'data-stgal-seat-x': seat ? String(seat.x) : undefined };
    }

    // 贴脚：台上的图出现就扫
    watch(
        () => (sprite.value.plantFeet ? store.cast.value.map((a) => store.spriteUrl(a)) : []),
        (urls) => urls.forEach(requestFeet),
        { immediate: true },
    );

    function elOf(actor: string): HTMLElement | null {
        const name = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(actor) : actor.replace(/"/g, '\\"');
        return root.value?.querySelector<HTMLElement>(`[data-stgal-actor="${name}"]:not([data-stgal-leaving])`) ?? null;
    }

    // ===== 入场 / 退场（布局的 <Transition :css="false"> 调用） =====
    function slide(el: Element, entering: boolean, done: () => void): void {
        const x = Number((el as HTMLElement).dataset.stgalSeatX);
        if (!sprite.value.motion.enterExit || still() || !Number.isFinite(x) || typeof (el as HTMLElement).animate !== 'function') { done(); return; }
        const side = entranceSide(x);
        const frames = entranceFrames(side, entering);
        try {
            const opacity = (el as HTMLElement).animate(entering ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
                duration: entering ? ENTER_MS : EXIT_MS, easing: EASE, fill: entering ? 'none' : 'forwards',
            });
            (el as HTMLElement).animate(frames.map((transform) => ({ transform })), {
                duration: entering ? ENTER_MS : EXIT_MS, easing: EASE, composite: 'add', fill: entering ? 'none' : 'forwards',
            });
            opacity.onfinish = () => done();
            opacity.oncancel = () => done();
        } catch {
            done();
        }
    }

    function onEnter(el: Element, done: () => void): void {
        slide(el, true, done);
    }

    function onLeave(el: Element, done: () => void): void {
        // 退场中的立绘不再算「这个人」：验证脚本与点名都只认留在台上的那张
        const h = el as HTMLElement;
        h.setAttribute('data-stgal-leaving', h.getAttribute('data-stgal-actor') ?? '');
        h.removeAttribute('data-stgal-actor');
        slide(el, false, done);
    }

    // ===== 说话轻弹 / 情绪动作：第一次读到这一页时对说话人播一次 =====
    let cueAnims: Animation[] = [];
    function cancelCues(): void {
        for (const a of cueAnims) { try { a.cancel(); } catch { /* 已结束 */ } }
        cueAnims = [];
    }

    watch(
        () => ({ cursor: store.cursor.value, cast: store.cast.value }),
        async (now, before) => {
            if (now.cursor === before.cursor) return;
            cancelCues();
            const arrival = store.arrival.value;
            if (!arrival || arrival.index !== now.cursor || !arrival.fresh) return;
            const e = current.value;
            const who = speaker.value;
            if (!who || !e || still()) return;
            const entered = !before.cast.includes(who);
            const cue = pageCue({
                speaker: who,
                kind: e.kind === 'say' || e.kind === 'thought' ? e.kind : 'other',
                mood: e.kind === 'say' || e.kind === 'thought' ? e.mood : '',
                entered,
            }, sprite.value);
            if (!cue) return;
            await nextTick();
            const host = elOf(who);
            // 动作打在图上（叠在 CSS 呼吸上），没图的占位牌打在席位上；Live2D 席位不打（模型自己按表情做动作）
            if (!host || host.hasAttribute('data-stgal-live2d')) return;
            const el = host.querySelector<HTMLElement>('.stgal-sprite-img') ?? host;
            const spec = cue.type === 'action' ? SPRITE_ACTION_FRAMES[cue.kind] : SPEAK_BOUNCE;
            const anim = play(el, spec);
            if (cue.type === 'action') host.setAttribute('data-igs-sprite-action', cue.kind);
            if (anim) {
                cueAnims.push(anim);
                anim.onfinish = () => { if (!spec.fill) host.removeAttribute('data-igs-sprite-action'); };
            }
        },
    );
    // 翻页清掉上一页的动作标记（sink 停在下沉位直到翻页）
    watch(() => store.cursor.value, () => {
        root.value?.querySelectorAll('[data-igs-sprite-action]').forEach((n) => n.removeAttribute('data-igs-sprite-action'));
    }, { flush: 'pre' });

    // ===== 换表情交叉淡化 =====
    watch(
        () => store.cast.value.map((actor) => ({ actor, url: store.spriteUrl(actor) })),
        async (now, before) => {
            if (!sprite.value.motion.emotionFade || still()) return;
            const changed: { actor: string; oldUrl: string }[] = [];
            for (const n of now) {
                const b = before.find((x) => x.actor === n.actor);
                if (b && n.url && b.url && n.url !== b.url) changed.push({ actor: n.actor, oldUrl: b.url });
            }
            if (!changed.length) return;
            await nextTick();
            for (const c of changed) {
                const host = elOf(c.actor);
                if (!host || host.hasAttribute('data-stgal-live2d') || typeof host.animate !== 'function') continue;
                const ghost = document.createElement('img');
                ghost.className = 'stgal-sprite-ghost';
                ghost.src = c.oldUrl;
                ghost.alt = '';
                ghost.setAttribute('aria-hidden', 'true');
                host.appendChild(ghost);
                const anim = ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, easing: 'ease-out', fill: 'forwards' });
                const drop = () => ghost.remove();
                anim.onfinish = drop;
                anim.oncancel = drop;
            }
        },
    );

    // ===== 走位：留在台上的人换了席位中心时从旧中心平移过去 =====
    // 位置本身由 --stgal-seat-x 决定，新位置画好后叠一段「从旧位置到 0」的 translateX（composite add，即 FLIP），只动 transform。
    // 跳过、减少动态效果、入退场关闭时直接到位（同 P3 入退场的规则）。
    const moveAnims = new Map<string, Animation>();
    function stopMoves(): void {
        for (const a of [...moveAnims.values()]) { try { a.cancel(); } catch { /* 已结束 */ } }
        moveAnims.clear();
    }
    watch(
        () => seats.value.map((s) => `${s.actor}@${s.x}`).join('|'),
        async () => {
            if (!sprite.value.motion.enterExit || still()) { stopMoves(); return; }
            // 在 DOM 更新前（watch 默认 flush:'pre'）记下留在台上的人现在画在哪（含进行中的走位），更新后再量新位置
            const from = new Map<string, number>();
            for (const s of seats.value) {
                const el = elOf(s.actor);
                if (el) from.set(s.actor, el.getBoundingClientRect().left);
            }
            if (!from.size) return;
            await nextTick();
            for (const [actor, left] of from) {
                const host = elOf(actor);
                if (!host || typeof host.animate !== 'function') continue;
                moveAnims.get(actor)?.cancel();
                const dx = Math.round(left - host.getBoundingClientRect().left);
                if (Math.abs(dx) < 1) continue;
                try {
                    const anim = host.animate([{ transform: `translateX(${dx}px)` }, { transform: 'translateX(0)' }], { duration: MOVE_MS, easing: EASE, composite: 'add' });
                    host.setAttribute('data-stgal-moving', '');
                    moveAnims.set(actor, anim);
                    const end = () => {
                        if (moveAnims.get(actor) !== anim) return;
                        moveAnims.delete(actor);
                        host.removeAttribute('data-stgal-moving');
                    };
                    anim.onfinish = end;
                    anim.oncancel = end;
                } catch { /* 动画不可用：直接到位 */ }
            }
        },
    );
    // 开始跳过时，进行中的走位直接到位
    watch(() => playback.skip.value, (v) => { if (v) stopMoves(); });

    onBeforeUnmount(() => { cancelCues(); stopMoves(); });

    return { sprite, seats, rootAttrs, spriteStyle, seatAttrs, tierOf, onEnter, onLeave };
}
