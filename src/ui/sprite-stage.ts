// 立绘呈现的界面接入（P3）：ADV / NVL 两个布局共用这一份，规则都在 stage/sprite-direction.ts。
// - 亮度：每个立绘写 --igs-sprite-dim（说话人 / 被点名 / 陪衬三档），CSS 的 filter 与恐怖皮肤的 filter 链都读这个变量；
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
import type { Seat } from '@/stage/slots';
import { eventText } from '@/reading/playback';
import { stageVersion } from '@/ui/settings/state';
import {
    castBreathePhase, entranceFrames, entranceSide, ENTER_MS, EXIT_MS, feetFromAlpha, feetGap, FEET_PROBE_W, leanDeg, pageCue,
    SPEAK_BOUNCE, SPRITE_ACTION_FRAMES, SPRITE_TIER_FILTER, spriteTier, type SpriteMotionSpec, type SpriteTier,
} from '@/stage/sprite-direction';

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
    /** 两个席位立绘中心的横向位置（占舞台宽的百分比），决定入场方向与前倾方向 */
    seatX: Readonly<Record<Seat, number>>;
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
    const { store, settings, playback, root, seatX } = options;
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

    function seatOf(actor: string): Seat | null {
        const s = store.slots.value;
        return s.left === actor ? 'left' : s.right === actor ? 'right' : null;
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
        const seat = seatOf(actor);
        const lean = leanSpeaker.value;
        const leanSeat = lean ? seatOf(lean) : null;
        const phase = castBreathePhase(actor);
        const url = sprite.value.plantFeet ? store.spriteUrl(actor) : null;
        const feet = url ? feetCache.get(url) ?? 0 : 0;
        return {
            '--igs-sprite-dim': SPRITE_TIER_FILTER[tierOf(actor)],
            '--igs-sprite-lean': `${seat && actor !== lean ? leanDeg(seatX[seat], leanSeat ? seatX[leanSeat] : null) : 0}deg`,
            '--igs-cast-breathe': `${phase.period}s`,
            '--igs-cast-breathe-delay': `${phase.delay}s`,
            '--igs-sprite-feet': String(feet),
        };
    }

    // 贴脚：当前两席的图出现就扫
    watch(
        () => (sprite.value.plantFeet ? [store.spriteUrl(store.slots.value.left), store.spriteUrl(store.slots.value.right)] : []),
        (urls) => urls.forEach(requestFeet),
        { immediate: true },
    );

    function elOf(actor: string): HTMLElement | null {
        const name = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(actor) : actor.replace(/"/g, '\\"');
        return root.value?.querySelector<HTMLElement>(`[data-stgal-actor="${name}"]:not([data-stgal-leaving])`) ?? null;
    }

    // ===== 入场 / 退场（布局的 <Transition :css="false"> 调用） =====
    function slide(el: Element, entering: boolean, done: () => void): void {
        const seat = (el as HTMLElement).dataset.stgalSeat as Seat | undefined;
        if (!sprite.value.motion.enterExit || still() || !seat || typeof (el as HTMLElement).animate !== 'function') { done(); return; }
        const side = entranceSide(seatX[seat]);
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
        () => ({ cursor: store.cursor.value, left: store.slots.value.left, right: store.slots.value.right }),
        async (now, before) => {
            if (now.cursor === before.cursor) return;
            cancelCues();
            const arrival = store.arrival.value;
            if (!arrival || arrival.index !== now.cursor || !arrival.fresh) return;
            const e = current.value;
            const who = speaker.value;
            if (!who || !e || still()) return;
            const entered = before.left !== who && before.right !== who;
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
        () => (['left', 'right'] as const).map((seat) => {
            const actor = store.slots.value[seat];
            return { seat, actor, url: actor ? store.spriteUrl(actor) : null };
        }),
        async (now, before) => {
            if (!sprite.value.motion.emotionFade || still()) return;
            const changed: { actor: string; oldUrl: string }[] = [];
            now.forEach((n, i) => {
                const b = before[i];
                if (b && n.actor && n.actor === b.actor && n.url && b.url && n.url !== b.url) changed.push({ actor: n.actor, oldUrl: b.url });
            });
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

    onBeforeUnmount(cancelCues);

    return { sprite, rootAttrs, spriteStyle, tierOf, onEnter, onLeave };
}
