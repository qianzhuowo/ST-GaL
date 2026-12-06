// 阅读器状态（Vue 响应式）：一份脚本 + 一个游标驱动三种布局。
// 布局切换不改游标与站位，保证"随时切换、站位一致"。
import { computed, ref, shallowRef } from 'vue';
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { currentChatId, readFloors, streamingFloor } from '@/host/chat';
import { parseFloor } from '@/parse/directive-tags';
import { buildScript, lastVisibleIndex, nextVisibleIndex, prevVisibleIndex, sceneAt, type Step } from '@/stage/script';
import { deriveStageSlots } from '@/stage/slots';
import type { StageEvent } from '@/stage/events';
import { activeCardNames, createAssetLibrary } from '@/assets/library';
import { cgContextAt } from '@/cg/context';
import { cgEntryOf, cgImageUrl, cgJobs, generateCg, jobKey, type CgJobState, type CgTarget } from '@/cg/service';
import { stateOutfit } from '@/state/character-hook';
import { adjacentFloor, floorEdge, floorPages, positionAt, resolvePosition, type ResolvedPosition } from '@/reading/position';
import { createReadingProgress, READING_METADATA_KEY, type ReadingData, type ReadingProgress } from '@/reading/progress';

export interface CgView {
    target: CgTarget;
    url: string | null;
    prompt: string;
    job: CgJobState | null;
}

export type LayoutKind = 'adv' | 'nvl' | 'log';

/** 这些事件在 ADV 里独占舞台（CG、物品卡、挑战、麻将），不显示对话框 */
const STAGE_ONLY_KINDS: ReadonlySet<StageEvent['kind']> = new Set(['image', 'item', 'challenge', 'mahjong']);

/** ADV 当前一步是否显示对话框（没有当前步时显示空对话框） */
export function showsDialog(event: StageEvent | undefined | null): boolean {
    return !event || !STAGE_ONLY_KINDS.has(event.kind);
}

/** 续读提示：上次读到的位置不在最新楼时，打开演出后提示一次 */
export interface ResumeOffer {
    floor: number;
    page: number;
    index: number;
}

/** 本机 + 聊天元数据两处存进度（见 reading/progress.ts） */
export function hostReadingProgress(host: Host): ReadingProgress {
    return createReadingProgress({
        storage: () => globalThis.localStorage,
        metadata: {
            chatId: () => currentChatId(host),
            read: () => host.ctx().chatMetadata?.[READING_METADATA_KEY],
            mirror: (data: ReadingData) => {
                const meta = host.ctx().chatMetadata;
                if (meta) meta[READING_METADATA_KEY] = data;
            },
            write: (data: ReadingData) => {
                const ctx = host.ctx();
                if (!ctx.chatMetadata || typeof ctx.saveMetadata !== 'function') return false;
                ctx.chatMetadata[READING_METADATA_KEY] = data;
                Promise.resolve(ctx.saveMetadata()).catch((error) => console.warn('[ST-GaL] 阅读进度写入聊天元数据失败', error));
                return true;
            },
        },
    });
}

export interface CastLook {
    mood: string;
    outfit: string;
}

export function createReaderStore(host: Host, settings: StGalSettings, progress: ReadingProgress = hostReadingProgress(host)) {
    const steps = shallowRef<Step[]>([]);
    /** 楼号 → 楼的原始正文（算楼文本哈希）；tt 没取到的楼不在表里 */
    let floorTexts = new Map<number, string>();
    const floorTextOf = (floor: number) => floorTexts.get(floor);
    const cursor = ref(-1);
    const layout = ref<LayoutKind>(settings.layout);
    /** 跟随模式：游标在末尾时，新内容到来自动跟进 */
    const follow = ref(true);
    const assets = createAssetLibrary();
    /** 楼层 → 当前 swipe（CG 按 楼层:swipe 锚定） */
    const swipes = shallowRef(new Map<number, number>());
    /** 聊天状态变化时自增（chat_metadata 非响应式） */
    const stateVersion = ref(0);

    /** 阅读进度：进度变化时自增（日志的已读标记用） */
    const readVersion = ref(0);
    const resumeOffer = ref<ResumeOffer | null>(null);
    /** 打开演出后的自动定位不算「读到」：用户第一次翻页 / 选了续读提示 / 提示收起后才开始记。
     *  记录是显式的（go / 跟随新内容 / 收起提示时调 noteCursor），不 watch 游标：打开、重建脚本时的定位不会被误记 */
    let armed = false;
    let openedChat: string | null = null;

    const current = computed(() => (cursor.value >= 0 ? steps.value[cursor.value] ?? null : null));
    const pagesByFloor = computed(() => floorPages(steps.value));
    /** 当前位置：楼号 + 楼内第几页（可见步） + 本楼页数 */
    const position = computed(() => positionAt(steps.value, cursor.value, floorTextOf, -1, pagesByFloor.value));
    /** 「轮」只算 AI 楼（同旧版 getAdjacentMessage 排除用户楼）；用户楼照常用上一页 / 下一页翻到 */
    const userFloors = computed(() => new Set(steps.value.filter((s) => s.isUser).map((s) => s.floor)));
    const turnTarget = (delta: -1 | 1) => {
        const pos = position.value;
        if (!pos) return -1;
        return adjacentFloor(pagesByFloor.value, pos.floor, delta, (f) => userFloors.value.has(f));
    };
    const atFloorStart = computed(() => (position.value?.page ?? 0) <= 0);
    const atFloorEnd = computed(() => !position.value || position.value.page >= position.value.total - 1);
    const hasPrevTurn = computed(() => turnTarget(-1) >= 0);
    const hasNextTurn = computed(() => turnTarget(1) >= 0);

    function noteCursor(): void {
        if (!armed) return;
        const pos = positionAt(steps.value, cursor.value, floorTextOf, streamingFloor(host), pagesByFloor.value);
        if (!pos) return;
        progress.note({ ...pos, streaming: pos.floor === streamingFloor(host) });
        readVersion.value++;
    }

    /** 用户的一次导航：开始记进度 */
    function arm(): void {
        armed = true;
    }
    const scene = computed(() => sceneAt(steps.value, cursor.value));
    const atEnd = computed(() => nextVisibleIndex(steps.value, cursor.value) < 0);
    const atStart = computed(() => prevVisibleIndex(steps.value, cursor.value) < 0);

    /** 游标之前（含当前）的可见步，供 NVL 消息流与日志回看 */
    const visibleHistory = computed(() =>
        steps.value.slice(0, cursor.value + 1).filter((s) => s.event.kind !== 'scene'));

    /** 站位：由游标之前的台词/独白事件推导，三布局共用 */
    const slots = computed(() => {
        const events: StageEvent[] = [];
        for (let i = 0; i <= cursor.value && i < steps.value.length; i++) {
            const event = steps.value[i]?.event;
            if (event) events.push(event);
        }
        return deriveStageSlots(events).slots;
    });

    /** 每个角色截至游标的最新表情/服装（服装沿用到下次改变） */
    const looks = computed(() => {
        const map = new Map<string, CastLook>();
        for (let i = 0; i <= cursor.value && i < steps.value.length; i++) {
            const event = steps.value[i]?.event;
            if (event?.kind !== 'say' && event?.kind !== 'thought') continue;
            const prev = map.get(event.character);
            map.set(event.character, {
                mood: event.mood || prev?.mood || '',
                outfit: event.outfit || prev?.outfit || stateOutfit(event.character),
            });
        }
        return map;
    });

    function spriteUrl(character: string | null): string | null {
        if (!character) return null;
        const look = looks.value.get(character);
        return assets.sprite(character, look?.mood ?? '', look?.outfit ?? '').url;
    }

    const backgroundUrl = computed(() => assets.background(scene.value).url);

    function cgTargetOf(step: Step): CgTarget | null {
        if (step.event.kind !== 'image') return null;
        return { floor: step.floor, swipeId: swipes.value.get(step.floor) ?? 0, slot: step.event.ref };
    }

    /** 插图位的当前显示：已有图 / 进行中 / 失败 / 空 */
    function cgView(step: Step): CgView | null {
        const target = cgTargetOf(step);
        if (!target) return null;
        void stateVersion.value;
        const entry = cgEntryOf(host, target);
        return {
            target,
            url: entry ? cgImageUrl(entry.imageId) : null,
            prompt: entry?.prompt ?? '',
            job: cgJobs.get(jobKey(target)) ?? null,
        };
    }

    async function generateCgAt(step: Step): Promise<void> {
        const target = cgTargetOf(step);
        if (!target) return;
        try {
            await generateCg(host, settings, target, cgContextAt(steps.value, step.index));
        } finally {
            stateVersion.value++;
        }
    }

    /** 把游标放到某个可见步（日志点选、续读、跳楼都走这里） */
    function go(index: number): void {
        if (index < 0 || index >= steps.value.length) return;
        arm();
        resumeOffer.value = null;
        cursor.value = index;
        follow.value = nextVisibleIndex(steps.value, index) < 0;
        noteCursor();
    }

    /** 下一页：楼内下一页，末页自动进下一楼 */
    function next(): void {
        const target = nextVisibleIndex(steps.value, cursor.value);
        if (target >= 0) go(target);
        else { arm(); follow.value = true; }
    }

    /** 上一页：楼内上一页，首页退到上一楼末页 */
    function prev(): void {
        const target = prevVisibleIndex(steps.value, cursor.value);
        if (target >= 0) go(target);
        follow.value = false;
    }

    /** 上一轮 / 下一轮：相邻 AI 楼的第一页 */
    function prevTurn(): void {
        const floor = turnTarget(-1);
        if (floor >= 0) go(floorEdge(pagesByFloor.value, floor, 'first'));
    }

    function nextTurn(): void {
        const floor = turnTarget(1);
        if (floor >= 0) go(floorEdge(pagesByFloor.value, floor, 'first'));
    }

    /** 第一页 / 最后一页：本楼的首页 / 末页 */
    function firstPage(): void {
        const pos = position.value;
        if (pos) go(floorEdge(pagesByFloor.value, pos.floor, 'first'));
    }

    function lastPage(): void {
        const pos = position.value;
        if (pos) go(floorEdge(pagesByFloor.value, pos.floor, 'last'));
    }

    /** 跳到最新（End 键、续读提示的「从最新开始」） */
    function jumpToEnd(): void {
        go(lastVisibleIndex(steps.value));
        follow.value = true;
    }

    /** 续读提示：继续 → 回到上次的位置；收起（超时 / 点外面）→ 不跳，开始记进度 */
    function acceptResume(): void {
        const offer = resumeOffer.value;
        if (offer) go(offer.index);
    }

    function dismissResume(): void {
        if (!resumeOffer.value) return;
        resumeOffer.value = null;
        arm();
        // 留在最新楼读：把这一页记下，否则下次打开还会提示旧位置
        noteCursor();
    }

    function setLayout(kind: LayoutKind): void {
        layout.value = kind;
        settings.layout = kind;
        saveSettings(host);
    }

    /** 重新读取楼层并重建脚本；跟随模式下游标自动到末尾 */
    async function refresh(): Promise<void> {
        await assets.load(activeCardNames(host));
        const floors = await readFloors(host);
        // 不跟随时记住游标所在的页（用重建前的楼文本算哈希），重建后按 head / hash 找回：编辑、重新生成后分页变了也不乱跳
        const before = follow.value ? null : positionAt(steps.value, cursor.value, floorTextOf, streamingFloor(host), pagesByFloor.value);
        const chatId = currentChatId(host);
        const chatChanged = chatId !== openedChat;
        swipes.value = new Map(floors.map((f) => [f.index, f.swipeId]));
        floorTexts = new Map(floors.filter((f) => !f.missing).map((f) => [f.index, f.text]));
        stateVersion.value++;
        const scripts = floors
            .filter((f) => !f.isSystem)
            .map((f) => {
                const script = parseFloor(f.index, f.name, f.isUser, f.text);
                // 别名归到正式角色名：同一个人只占一个站位、表情与服装连续
                for (const e of script.events) if (e.kind === 'say' || e.kind === 'thought') e.character = assets.canonicalName(e.character);
                return script;
            });
        const built = buildScript(scripts);
        if (chatChanged) {
            // 打开演出或演出中切了聊天：换到这个聊天的进度，自动定位到最新，再决定要不要提示续读
            openedChat = chatId;
            armed = false;
            follow.value = true;
            progress.open(chatId);
            readVersion.value++;
            steps.value = built;
            cursor.value = lastVisibleIndex(built);
            placeOnOpen();
            return;
        }
        steps.value = built;
        if (follow.value || cursor.value >= built.length) {
            // 跟随新内容（含流式中的楼：只记位置、不算已读）
            cursor.value = lastVisibleIndex(built);
            noteCursor();
        } else if (before) {
            const found = resolvePosition(built, before, floorTextOf, pagesByFloor.value);
            if (found.index >= 0) cursor.value = found.index;
        }
    }

    /** 打开时：上次读到的楼就是最新楼 → 直接回到那一页；在更早的楼 → 留在最新，提示续读；没有进度 → 留在最新 */
    function placeOnOpen(): void {
        resumeOffer.value = null;
        const last = progress.last();
        const found: ResolvedPosition = resolvePosition(steps.value, last, floorTextOf, pagesByFloor.value);
        const latest = position.value?.floor ?? -1;
        if (found.index < 0 || latest < 0) { arm(); return; }
        if (found.floor >= latest) {
            cursor.value = found.index;
            follow.value = nextVisibleIndex(steps.value, found.index) < 0;
            arm();
            return;
        }
        resumeOffer.value = { floor: found.floor, page: found.page, index: found.index };
    }

    /** 关闭演出、页面隐藏时：本机立即落盘 + 写回聊天元数据 */
    function flushProgress(): void {
        progress.flush();
    }

    function isStepRead(step: Step): boolean {
        void readVersion.value;
        const pages = pagesByFloor.value.get(step.floor);
        const page = pages ? pages.indexOf(step.index) : -1;
        return page >= 0 && progress.isPageRead(step.floor, page);
    }

    return {
        steps, cursor, layout, follow,
        current, scene, slots, visibleHistory, atEnd, atStart,
        position, atFloorStart, atFloorEnd, hasPrevTurn, hasNextTurn,
        assets, looks, spriteUrl, backgroundUrl, cgView, generateCgAt,
        go, next, prev, prevTurn, nextTurn, firstPage, lastPage, jumpToEnd, setLayout, refresh,
        progress, readVersion, resumeOffer, acceptResume, dismissResume, flushProgress, isStepRead,
    };
}

export type ReaderStore = ReturnType<typeof createReaderStore>;
