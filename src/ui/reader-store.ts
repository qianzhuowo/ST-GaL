// 阅读器状态（Vue 响应式）：一份脚本 + 一个游标驱动三种布局。
// 布局切换不改游标与在场状态，NVL 镜头独立选取两席。
import { computed, ref, shallowRef } from 'vue';
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { currentChatId, readFloors, streamingFloor } from '@/host/chat';
import { parseFloor } from '@/parse/directive-tags';
import { buildScript, EMPTY_SCENE, isVisibleStep, lastVisibleIndex, nextVisibleIndex, prevVisibleIndex, sceneAt, type SceneState, type Step } from '@/stage/script';
import { resolveGrade, type GradePlan } from '@/stage/scene-grade';
import { castCapacity as capacityOf, castTimeline, seatCenters, seatSide, type SeatSide, type CastCapacity } from '@/stage/slots';
import type { StageEvent } from '@/stage/events';
import { isCalled } from '@/stage/sprite-direction';
import { activeCardNames, cardWorldviews, createAssetLibrary } from '@/assets/library';
import { resolveWorldview } from '@/stage/worldview';
import { cgContextAt } from '@/cg/context';
import { cgEntryOf, cgImageUrl, cgJobs, generateCg, jobKey, type CgJobState, type CgTarget } from '@/cg/service';
import { stateOutfit } from '@/state/character-hook';
import { adjacentFloor, floorEdge, floorPages, positionAt, resolvePosition, type ResolvedPosition } from '@/reading/position';
import { createReadingProgress, SAVE_SLOT_LIMIT, READING_METADATA_KEY, type ReadingData, type ReadingProgress, type SaveInput, type SaveSlot } from '@/reading/progress';
import { REWIND_NOTICE, rewindFrom, takeRewindPending, type RewindResult, type RewindTarget } from '@/reading/rewind';
import { farthestUnread, sendDay, stepLine, type IndexFloor } from '@/reading/turn-index';
import { choiceEntries, choicesVisible, floorChoices, giveTargets, itemActionText, type ChoiceEntry, type ChoiceSet, type ItemAction, type TableChoice } from '@/stage/choices';
import { formatCheckMessage, resolveDiceCommand } from '@/stage/dice-check';
import { findAcuDice, readTableChoices } from '@/host/acu';
import { statsView } from '@/state/stats-hook';
import { hostGenerating, submitToHostInput } from '@/host/input';
import { choiceVersion, readerVersion, stageVersion } from '@/ui/settings/state';
import { autoLogActive, nextBatchTarget, prevBatchTarget } from '@/reading/log-batch';
import { playUi } from '@/sound/sfx';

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

/** 不挡操作的轻提示（快存成功、快读无档、读档找回等）；id 自增，同样的文字连续出现也会重新计时 */
export interface ReaderNotice {
    id: number;
    text: string;
}

/** 存档默认名 / 列表里的位置说明：「第 N 楼 · 第 M 页」（第 1 页不写页码） */
export function slotLabel(slot: Pick<SaveSlot, 'floor' | 'page'>): string {
    return slot.page > 0 ? `第 ${slot.floor} 楼 · 第 ${slot.page + 1} 页` : `第 ${slot.floor} 楼`;
}

/** 目录浮层的页签；空串 = 目录没开 */
export type IndexTab = '' | 'floors' | 'saves';

/** 目录楼层列表一行的摘要（按需算、按楼缓存） */
export interface FloorSummary {
    speaker: string;
    text: string;
}

/** 目录「回想」里的一句：所在页（楼内第几个可见步）+ 全局下标 */
export interface RecallLine {
    index: number;
    page: number;
    label: string;
    text: string;
    kind: StageEvent['kind'];
}

export const SUMMARY_LENGTH = 48;

export const SWIPE_NOTICE = '该存档对应另一个版本（swipe），可以用「重来」从这里开新分支';
export const RECOVERED_NOTICE = '已找回最接近的位置';
const SAVE_LIMIT_TEXT = `${SAVE_SLOT_LIMIT}/${SAVE_SLOT_LIMIT}`;

/** 游标落到一页（见 createReaderStore 里的 arrival） */
export interface Arrival {
    index: number;
    /** 落下之前的游标（-1 = 没有） */
    from: number;
    /** 第一次读到这一页 */
    fresh: boolean;
}

export interface CastLook {
    mood: string;
    outfit: string;
}

export function createReaderStore(host: Host, settings: StGalSettings, progress: ReadingProgress = hostReadingProgress(host)) {
    const steps = shallowRef<Step[]>([]);
    /** 楼号 → 楼的原始正文（算楼文本哈希）；tt 没取到的楼不在表里 */
    let floorTexts = new Map<number, string>();
    const statuses = shallowRef<{ floor: number; text: string }[]>([]);
    /** 楼号 → 发送日期（本地 YYYY-MM-DD）；目录按日期分组用 */
    let floorDays = new Map<number, string>();
    const floorTextOf = (floor: number) => floorTexts.get(floor);
    const cursor = ref(-1);
    /** 用户选的布局（存设置）；实际用的是 layout：开了「窄屏自动纵向」且舞台窄时是纵向（reading/log-batch.ts effectiveLayout） */
    const chosenLayout = ref<LayoutKind>(settings.layout);
    /** 舞台尺寸：阅读器壳量舞台后写入（ResizeObserver）。同屏容量与窄屏自动纵向都从这一份尺寸算 */
    const stageSize = ref({ width: 0, height: 0 });
    /** 窄屏自动纵向此刻生效（布局切换按钮这时不可点） */
    const autoLog = computed(() => (void readerVersion.value, autoLogActive(settings.reader.autoLog, stageSize.value.width)));
    const layout = computed<LayoutKind>(() => (autoLog.value ? 'log' : chosenLayout.value));
    /** 纵向布局每次出几页（设置改了立刻生效） */
    const perTap = () => (void readerVersion.value, settings.reader.perTap);
    /** 跟随模式：游标在末尾时，新内容到来自动跟进 */
    const follow = ref(true);
    const assets = createAssetLibrary({
        // 默认背景包（P12）：开关在素材设置，改了 stageVersion 自增；古代世界观只用古风组
        // 直接读 stageVersion：只点开关时 worldview 值不变，不会触发重算
        defaults: () => {
            void stageVersion.value;
            const id = worldview.value;
            return settings.defaultBackgrounds ? id : null;
        },
    });
    /** 世界观（P12）：角色卡 > 图包清单 > 手动设置 > 现代。演出里只有这一处算；舞台节点据此挂 data-stgal-worldview，标题卡据此出宣纸竖幅 */
    const worldview = computed(() => {
        void stageVersion.value;
        void assets.packs.value;
        return resolveWorldview({ card: cardWorldviews(host), packs: assets.worldviews(), manual: settings.worldview }).id;
    });
    /** 楼层 → 当前 swipe（CG 按 楼层:swipe 锚定） */
    const swipes = shallowRef(new Map<number, number>());
    /** 聊天状态变化时自增（chat_metadata 非响应式） */
    const stateVersion = ref(0);

    /** 阅读进度：进度变化时自增（日志的已读标记用） */
    const readVersion = ref(0);
    const resumeOffer = ref<ResumeOffer | null>(null);
    /** 存档变化（含换聊天、打开时读进度）时自增：存档列表、快速档的 computed 依赖它（进度数据本身不是响应式的） */
    const savesVersion = ref(0);
    /** 打开演出后的自动定位不算「读到」：用户第一次翻页 / 选了续读提示 / 提示收起后才开始记。
     *  记录是显式的（go / 跟随新内容 / 收起提示时调 noteCursor），不 watch 游标：打开、重建脚本时的定位不会被误记 */
    const home = ref<'opening' | 'menu' | ''>('');
    function continueReading(): void {
        if (resumeOffer.value) acceptResume();
        else home.value = '';
    }
    let armed = false;
    let openedChat: string | null = null;

    const current = computed(() => (cursor.value >= 0 ? steps.value[cursor.value] ?? null : null));
    const pagesByFloor = computed(() => floorPages(steps.value));
    /** 当前位置：楼号 + 楼内第几页（可见步） + 本楼页数 */
    const position = computed(() => positionAt(steps.value, cursor.value, floorTextOf, -1, pagesByFloor.value));
    const cardStatus = computed(() => {
        const pos = position.value;
        if (!pos) return null;
        const list = statuses.value;
        for (let i = list.length - 1; i >= 0; i--) {
            const status = list[i]!;
            if (status.floor <= pos.floor) return status;
        }
        return null;
    });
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
        if (!armed || home.value) return;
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

    const castCapacity = computed<CastCapacity>(() => capacityOf(stageSize.value.width, stageSize.value.height));
    const events = computed(() => steps.value.map((s) => s.event));
    const namedActors = computed(() => {
        const names = new Set(assets.spriteGroups().map(group => group.character));
        const actors = [...names].map(name => ({ name, labels: [name, ...assets.aliasesOf(name)] }));
        return (text: string) => actors.filter(a => isCalled(text, a.labels)).map(a => a.name);
    });
    const timeline = computed(() => castTimeline(events.value, castCapacity.value, namedActors.value));
    const cast = computed(() => timeline.value[cursor.value] ?? []);
    const nvlTimeline = computed(() => castTimeline(events.value, 'nvl', namedActors.value));
    const nvlCast = computed(() => nvlTimeline.value[cursor.value] ?? []);
    const nvlStacked = computed(() => {
        const { width, height } = stageSize.value;
        return width > 0 && (width < 560 || height >= width);
    });
    // 只记已经展示过的方向；重建脚本时保留未变前缀，换聊天或换分支时失效。
    const spokenSides: SeatSide[] = [];
    const chatEpoch = ref(0);
    function nvlSide(step: Step): SeatSide {
        const event = step.event;
        if (event.kind !== 'say' && event.kind !== 'thought') return 'center';
        const actors = nvlTimeline.value[step.index]!;
        const x = seatCenters('nvl', actors.length, nvlStacked.value)[actors.indexOf(event.character)];
        const side = x === undefined ? 'center' : seatSide(x);
        if (!stageSize.value.width) return side;
        return spokenSides[step.index] ??= side;
    }
    const visibleSteps = computed(() => steps.value.filter(isVisibleStep));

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

    function spriteImage(character: string | null) {
        if (!character) return null;
        const look = looks.value.get(character);
        return assets.sprite(character, look?.mood ?? '', look?.outfit ?? '');
    }
    function spriteUrl(character: string | null): string | null {
        return spriteImage(character)?.url ?? null;
    }

    /** 纵向头像的图（P15，旧版 reader-host.js:3333-3361）：按这一行的情绪取差分、服装取当前的；
     *  own = 这一情绪查到的图和默认立绘不是同一张（取景按情绪组单独存，stage/avatar-frame.ts avatarKeys） */
    function avatarImage(character: string, mood: string) {
        const outfit = looks.value.get(character)?.outfit ?? '';
        const { url, group, baseUrl, author } = assets.sprite(character, mood, outfit);
        const own = Boolean(url && mood && url !== assets.sprite(character, '', outfit).url);
        return { url, outfit: group?.outfit ?? outfit, own, baseUrl, author };
    }

    /** 背景图：图包图第一次从 IndexedDB 读时先是 pending，这期间留着上一张（不闪成空舞台，转场也能从上一张转过来）。
     *  与「这张图是哪个场景的、是不是时段底图」一起缓存：调色（P9）跟着画出来的那张图走，不提前变 */
    let lastBackground: { url: string | null; timed: boolean; scene: SceneState } = { url: null, timed: false, scene: EMPTY_SCENE };
    const shownBackground = computed(() => {
        const hit = assets.background(scene.value);
        if (!hit.pending) lastBackground = { url: hit.url, timed: hit.timed, scene: scene.value };
        return lastBackground;
    });
    const backgroundUrl = computed(() => shownBackground.value.url);
    /** 当前画面的调色计划（背景与立绘共用这一份，stage/scene-grade.ts）；关闭或认不出时段 / 天气时为 null */
    const grade = computed<GradePlan | null>(() => {
        void stageVersion.value;
        const shown = shownBackground.value;
        return resolveGrade({ settings: settings.scene.grade, ...shown.scene, timedBackground: shown.timed });
    });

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

    /**
     * 每次游标落到一页：从哪来、是不是「第一次读到这一页」。演出（P3 说话轻弹与情绪动作、P5 过场标题卡）只在 fresh 时播，
     * 判断只有这一处：顺着往下读（下一页、自动播放、跳过、跟随新内容）且这页之前没读过才算；
     * 翻回、目录跳楼、读档、重来落到的位置、打开时的定位都不算。必须在 noteCursor 记成已读之前判断。
     */
    const arrival = shallowRef<Arrival | null>(null);
    function arrive(index: number, from: number, forward: boolean): void {
        const step = steps.value[index];
        arrival.value = { index, from, fresh: forward && Boolean(step) && !isStepRead(step!) };
    }

    /** 把游标放到某个可见步（日志点选、续读、跳楼都走这里）；forward = 顺着往下读（只有 next 传 true） */
    function go(index: number, forward = false): void {
        if (index < 0 || index >= steps.value.length) return;
        home.value = '';
        arm();
        resumeOffer.value = null;
        // 用户导航：Esc 收起的选项下次回到最后一页时重新显示；高亮清掉
        choiceCollapsed.value = -1;
        choiceFocus.value = -1;
        itemPanel.value = null;
        const from = cursor.value;
        arrive(index, from, forward);
        cursor.value = index;
        follow.value = nextVisibleIndex(steps.value, index) < 0;
        noteCursor();
    }

    /** 「下一页」落在哪一步（没有了为 -1）：next 与播放的跳过共用这一处。纵向布局一次出一批（reading/log-batch.ts），游标落在批末；
     *  批不跨楼，已读按「楼内读到的最大页」记，所以记批末一页就把整批记成已读 */
    function nextTarget(): number {
        return layout.value === 'log'
            ? nextBatchTarget(steps.value, cursor.value, perTap())
            : nextVisibleIndex(steps.value, cursor.value);
    }

    /** 下一页：楼内下一页，末页自动进下一楼。真的翻了页就响翻页音（P16）；quiet = 跳过在快进，不响 */
    function next(quiet = false): void {
        const target = nextTarget();
        if (target >= 0) {
            go(target, true);
            if (!quiet) playUi('page');
        } else { arm(); follow.value = true; }
    }

    /** 上一页：楼内上一页，首页退到上一楼末页。纵向布局退到上一批的批末 */
    function prev(): void {
        const target = layout.value === 'log'
            ? prevBatchTarget(steps.value, cursor.value, perTap())
            : prevVisibleIndex(steps.value, cursor.value);
        if (target >= 0) { go(target); playUi('page'); }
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
        chosenLayout.value = kind;
        settings.layout = kind;
        saveSettings(host);
    }

    /** 跟随新楼的首个可见步；同楼追加、重排、编辑按原位置找回 */
    async function refresh(): Promise<void> {
        await assets.load(activeCardNames(host));
        const floors = await readFloors(host);
        // 记住游标所在的页（用重建前的楼文本算哈希），重建后按 head / hash 找回：编辑、重新生成后分页变了也不乱跳
        const before = positionAt(steps.value, cursor.value, floorTextOf, streamingFloor(host), pagesByFloor.value);
        const chatId = currentChatId(host);
        const chatChanged = chatId !== openedChat;
        const previousSwipes = swipes.value;
        swipes.value = new Map(floors.map((f) => [f.index, f.swipeId]));
        const latest = [...floors].reverse().find((f) => !f.isSystem);
        latestFloor.value = latest ? { index: latest.index, isUser: latest.isUser } : null;
        generating.value = streamingFloor(host) >= 0 || hostGenerating();
        tableChoices.value = readTableChoices();
        floorTexts = new Map(floors.filter((f) => !f.missing).map((f) => [f.index, f.text]));
        floorDays = new Map(floors.map((f) => [f.index, sendDay(f.sendDate)]));
        stateVersion.value++;
        const scripts = floors
            .filter((f) => !f.isSystem)
            .map((f) => {
                const script = parseFloor(f.index, f.name, f.isUser, f.text);
                // 别名归到正式角色名：同一个人只占一个站位、表情与服装连续
                for (const e of script.events) if (e.kind === 'say' || e.kind === 'thought') e.character = assets.canonicalName(e.character);
                return script;
            });
        // 纯状态楼没有可见步，仍可被后续楼层回看。
        statuses.value = scripts.flatMap(({ floor, cardStatus }) => cardStatus ? [{ floor, text: cardStatus }] : []);
        const built = buildScript(scripts);
        let prefix = 0;
        if (!chatChanged) {
            while (prefix < spokenSides.length && prefix < built.length) {
                const old = steps.value[prefix]!;
                const next = built[prefix]!;
                if (old.floor !== next.floor || previousSwipes.get(old.floor) !== swipes.value.get(next.floor)
                    || old.event.kind !== next.event.kind) break;
                const e = next.event;
                if (e.kind === 'scene' && old.event.kind === 'scene' && old.event.location !== e.location) break;
                if ((e.kind === 'say' || e.kind === 'thought') && (old.event.kind === 'say' || old.event.kind === 'thought')
                    && (old.event.character !== e.character || !e.text.startsWith(old.event.text))) break;
                prefix++;
            }
        }
        spokenSides.length = prefix;
        if (chatChanged) {
            home.value = '';
            chatEpoch.value++;
            // 打开演出或演出中切了聊天：换到这个聊天的进度，自动定位到最新，再决定要不要提示续读
            openedChat = chatId;
            choiceDone.value = '';
            choiceCollapsed.value = -1;
            armed = false;
            follow.value = true;
            progress.open(chatId);
            // 重来切过来的新分支：酒馆把原聊天的进度整份复制进了分支，用截到目标楼的进度整体替换，再停到目标页
            const rewound = takeRewindPending(chatId);
            if (rewound) progress.replace(rewound.seed);
            readVersion.value++;
            savesVersion.value++;
            steps.value = built;
            arrival.value = null;
            cursor.value = lastVisibleIndex(built);
            if (rewound) {
                const found = resolvePosition(built, rewound.pos, floorTextOf, pagesByFloor.value);
                if (found.index >= 0) go(found.index);
                else arm();
                notify(REWIND_NOTICE);
                return;
            }
            placeOnOpen();
            if (settings.reader.autoHome && !progress.last() && position.value?.floor === 0 && !generating.value) {
                home.value = 'opening';
            }
            return;
        }
        steps.value = built;
        const last = lastVisibleIndex(built);
        const latestVisible = built[last];
        if (!latestVisible) home.value = '';
        if (follow.value && latestVisible && (!before || latestVisible.floor > before.floor)) {
            go(floorEdge(pagesByFloor.value, latestVisible.floor, 'first'), true);
            return;
        }
        const found = resolvePosition(built, before, floorTextOf, pagesByFloor.value);
        const target = found.index >= 0 ? found.index : last;
        if (target !== cursor.value) arrival.value = null;
        cursor.value = target;
        if (follow.value) {
            follow.value = target === last;
            noteCursor();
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
            arrival.value = null;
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

    // ===== 存档（L3） =====
    const notice = ref<ReaderNotice | null>(null);
    let noticeId = 0;
    function notify(text: string): void {
        notice.value = { id: ++noticeId, text };
    }
    /** 目录浮层：开着时是哪个页签（存档在目录的「存档」页签里） */
    const indexTab = ref<IndexTab>('');
    function openIndex(tab: Exclude<IndexTab, ''> = 'floors'): void {
        indexTab.value = tab;
    }
    function closeIndex(): void {
        indexTab.value = '';
    }
    /** 从目录跳到某一步：关目录再走 go（算一次用户导航） */
    function jumpTo(index: number): void {
        if (index < 0) return;
        closeIndex();
        go(index);
    }

    /** 当前页的缩略图引用：本楼游标前最近一张已生成的 CG，否则当前背景；都没有为空 */
    function currentThumb(): string {
        const step = current.value;
        if (!step) return '';
        for (let i = cursor.value; i >= 0; i--) {
            const s = steps.value[i];
            if (!s || s.floor !== step.floor) break;
            if (s.event.kind !== 'image') continue;
            const target = cgTargetOf(s);
            const entry = target ? cgEntryOf(host, target) : null;
            if (entry?.imageId) return `cg:${entry.imageId}`;
        }
        return assets.backgroundRef(scene.value);
    }

    function saveInput(): SaveInput | null {
        const pos = position.value;
        if (!pos) return null;
        return {
            floor: pos.floor,
            page: pos.page,
            head: pos.head,
            // 流式中的楼不记哈希（内容还会变）
            hash: pos.floor === streamingFloor(host) ? '' : pos.hash,
            thumb: currentThumb(),
            place: scene.value.location,
            swipe: swipes.value.get(pos.floor) ?? null,
        };
    }

    const quickSlot = computed(() => { void savesVersion.value; return progress.quick(); });
    const saveSlots = computed(() => { void savesVersion.value; return progress.slots(); });

    function afterSaveChange(): void {
        savesVersion.value++;
        readVersion.value++;
    }

    function quickSave(): SaveSlot | null {
        const input = saveInput();
        const result = input ? progress.quickSave(input) : null;
        afterSaveChange();
        notify(result?.ok ? `已快速存档：${slotLabel(result.slot)}` : '存档失败：当前没有可存的位置');
        return result?.ok ? result.slot : null;
    }

    /** 存到新档位；key 给定时用当前位置覆盖那个档位 */
    function saveToSlot(key?: string): SaveSlot | null {
        const input = saveInput();
        if (!input) { notify('存档失败：当前没有可存的位置'); return null; }
        const result = progress.saveSlot(input, key);
        afterSaveChange();
        if (result.ok) notify(key ? `已覆盖：${result.slot.name || slotLabel(result.slot)}` : `已存档：${slotLabel(result.slot)}`);
        else notify(result.reason === 'full' ? `档位已满（${SAVE_LIMIT_TEXT}），请覆盖或删除旧档` : '存档失败');
        return result.ok ? result.slot : null;
    }

    function renameSlot(key: string, name: string): boolean {
        const ok = progress.renameSlot(key, name);
        afterSaveChange();
        return ok;
    }

    function removeSlot(key: string): boolean {
        const ok = progress.removeSlot(key);
        afterSaveChange();
        if (ok) notify('已删除存档');
        return ok;
    }

    /** 读档 = 阅读：跳到存档位置，不改聊天。楼被删 / 文本变了按进度的找回规则；swipe 与当前不同只提示 */
    function loadSlot(slot: SaveSlot | null): boolean {
        if (!slot) { notify('还没有快速存档'); return false; }
        const found = resolvePosition(steps.value, slot, floorTextOf, pagesByFloor.value);
        if (found.index < 0) { notify('当前聊天没有可演出的内容'); return false; }
        jumpTo(found.index);
        const notes: string[] = [];
        if (found.reason !== 'exact') notes.push(RECOVERED_NOTICE);
        const swipeNow = swipes.value.get(found.floor);
        if (found.floor === slot.floor && slot.swipe != null && swipeNow != null && swipeNow !== slot.swipe) notes.push(SWIPE_NOTICE);
        if (notes.length) notify(notes.join('；'));
        return true;
    }

    function quickLoad(): boolean {
        return loadSlot(progress.quick());
    }

    // ===== 重来（L6） =====
    /** 从某楼第一页或某个存档开新分支；分支打开后 refresh 里取走待办并定位。
     *  这里不主动写原聊天（不 flush）：重来前后原聊天的进度与存档保持原样，进度照常在换聊天时落本机 */
    const rewinding = ref(false);
    async function rewind(target: RewindTarget, useCurrentSwipe = false): Promise<RewindResult> {
        rewinding.value = true;
        try {
            const result = await rewindFrom(target, { host, data: () => progress.data(), useCurrentSwipe });
            if (result.ok) closeIndex();
            return result;
        } finally {
            rewinding.value = false;
        }
    }
    /** 某楼第一页的重来目标（用当前版本） */
    function floorRewindTarget(floor: number): RewindTarget {
        return { floor, page: 0, head: '', hash: '', swipe: null };
    }

    /** 缩略图引用 → 可显示的 URL（CG 与图包图按需从 IndexedDB 读，读完自动刷新） */
    function thumbUrl(refValue: string): string | null {
        if (!refValue) return null;
        if (refValue.startsWith('cg:')) return cgImageUrl(refValue.slice(3));
        return assets.imageUrl(refValue).url;
    }

    // ===== 目录（L4） =====
    /** 目录里的楼：有可见内容的楼，带楼开头的地点与发送日期。一遍扫过脚本步（不解析文本），上千楼也只是一次线性遍历 */
    const indexFloors = computed<IndexFloor[]>(() => {
        const list: IndexFloor[] = [];
        let place = '';
        let last = -1;
        for (const step of steps.value) {
            if (step.event.kind === 'scene') { if (step.event.location) place = step.event.location; continue; }
            if (step.event.kind === 'bgm' || step.floor === last) continue;
            last = step.floor;
            list.push({ floor: step.floor, isUser: step.isUser, place, day: floorDays.get(step.floor) ?? '' });
        }
        return list;
    });

    /** 摘要按需算、按楼缓存；脚本重建（楼被编辑 / 新楼）后整表作废 */
    let summaryFor: Step[] | null = null;
    const summaries = new Map<number, FloorSummary>();
    function floorSummary(floor: number): FloorSummary {
        if (summaryFor !== steps.value) { summaries.clear(); summaryFor = steps.value; }
        const hit = summaries.get(floor);
        if (hit) return hit;
        const pages = pagesByFloor.value.get(floor) ?? [];
        let speaker = '';
        let text = '';
        for (const i of pages) {
            const line = stepLine(steps.value[i]!);
            if (!speaker && line.label) speaker = line.label;
            if (!text && line.text) text = line.text;
            if (speaker && text) break;
        }
        const first = pages.length ? steps.value[pages[0]!] : undefined;
        const value = { speaker: speaker || first?.speaker || '', text: text.replace(/\s+/g, ' ').trim().slice(0, SUMMARY_LENGTH) };
        summaries.set(floor, value);
        return value;
    }

    /** 回想：所选楼的逐句（和 ADV 同一份分页） */
    function recallLines(floor: number): RecallLine[] {
        const pages = pagesByFloor.value.get(floor) ?? [];
        return pages.map((index, page) => {
            const step = steps.value[index]!;
            return { index, page, kind: step.event.kind, ...stepLine(step) };
        });
    }

    function floorState(floor: number) {
        void readVersion.value;
        return progress.floorState(floor);
    }

    /** 楼里第一个没读过的页（全读过 / 没有页时为第 1 页） */
    function firstUnreadPage(floor: number): number {
        void readVersion.value;
        const pages = pagesByFloor.value.get(floor) ?? [];
        const page = pages.findIndex((_, p) => !progress.isPageRead(floor, p));
        return page < 0 ? 0 : page;
    }

    /** 最远未读：最远读到的楼（含）起第一个没读完的 AI 楼 */
    const farUnreadFloor = computed(() => {
        void readVersion.value;
        return farthestUnread(indexFloors.value, progress.far()?.floor ?? null, (f) => progress.floorState(f));
    });

    function floorStart(floor: number, page = 0): number {
        const pages = pagesByFloor.value.get(floor);
        if (!pages?.length) return -1;
        return pages[Math.min(Math.max(0, page), pages.length - 1)]!;
    }

    /** 目录快捷跳转：续读 / 第一楼 / 最远未读 / 最新 */
    function indexJump(kind: 'resume' | 'first' | 'unread' | 'latest'): boolean {
        const floors = indexFloors.value;
        let index = -1;
        // 续读：打开演出时有续读提示（上次读到更早的楼）就去提示的位置，否则去上次读到的位置
        if (kind === 'resume') index = resumeOffer.value?.index ?? resolvePosition(steps.value, progress.last(), floorTextOf, pagesByFloor.value).index;
        else if (kind === 'first') index = floors.length ? floorStart(floors[0]!.floor) : -1;
        else if (kind === 'latest') index = floors.length ? floorStart(floors[floors.length - 1]!.floor) : -1;
        else {
            const floor = farUnreadFloor.value;
            if (floor != null) index = floorStart(floor, firstUnreadPage(floor));
        }
        if (index < 0) return false;
        jumpTo(index);
        return true;
    }

    function isStepRead(step: Step): boolean {
        void readVersion.value;
        const pages = pagesByFloor.value.get(step.floor);
        const page = pages ? pages.indexOf(step.index) : -1;
        return page >= 0 && progress.isPageRead(step.floor, page);
    }

    // ===== 选项（P6 / P13） =====
    /** 最新一楼（最后一个非系统楼）与生成状态：每次 refresh 时读（发送 / 生成开始结束都会触发 refresh） */
    const latestFloor = shallowRef<{ index: number; isUser: boolean } | null>(null);
    const generating = ref(false);
    /** 选项表（ACU）：每次 refresh 时读（ACU 填完表也会触发 refresh，见 ReaderShell）；没装插件时为空 */
    const tableChoices = shallowRef<TableChoice[]>([]);
    /** 已选过（或填入过）的那一组选项的键：楼:swipe:按钮文字。用户楼落下前不再显示 */
    const choiceDone = ref('');
    /** Esc 收起时的游标；用户再导航（go）就清掉，回到最后一页重新显示 */
    const choiceCollapsed = ref(-1);
    /** ↑↓ 高亮的按钮（choiceEntries 的下标，-1 = 没有） */
    const choiceFocus = ref(-1);
    /** 「使用物品」面板：null 没开；{ item: null } 选物品；{ item } 选动作 */
    const itemPanel = shallowRef<{ item: string | null } | null>(null);

    /** 当前楼的选项（来源判断只在 stage/choices.ts 的 floorChoices）；不管显不显示。选项表是「当前状态」，只给最新楼 */
    const choiceSet = computed<ChoiceSet | null>(() => {
        void choiceVersion.value;
        const pos = position.value;
        if (!pos) return null;
        return floorChoices({
            steps: steps.value,
            floor: pos.floor,
            rawText: floorTexts.get(pos.floor),
            settings: settings.choices,
            table: pos.floor === latestFloor.value?.index ? tableChoices.value : [],
            inventory: statsView.value?.inventory ?? [],
        });
    });

    function choiceKey(set: ChoiceSet): string {
        const labels = [...set.options, ...set.quick, ...set.items.map((i) => i.name)];
        return `${set.floor}:${swipes.value.get(set.floor) ?? 0}:${labels.join('\u0001')}`;
    }

    /** 现在要显示的选项：最新 AI 楼的最后一页、不在生成、没选过、没收起 */
    const choices = computed<ChoiceSet | null>(() => {
        const set = choiceSet.value;
        const pos = position.value;
        const latest = latestFloor.value;
        if (!set || !pos || !latest) return null;
        const shown = choicesVisible({
            floor: pos.floor,
            atFloorEnd: atFloorEnd.value,
            latestFloor: latest.index,
            latestIsUser: latest.isUser,
            generating: generating.value,
        });
        if (!shown || choiceDone.value === choiceKey(set) || choiceCollapsed.value === cursor.value) return null;
        return set;
    });
    /** 按钮顺序（主选项 → 常用行动 → 使用物品）；数字键与 ↑↓ 按它数 */
    const entries = computed<ChoiceEntry[]>(() => (choices.value ? choiceEntries(choices.value) : []));
    /** 能把物品交给谁：台上的人，去掉主角 */
    const giveTo = computed(() => giveTargets(cast.value, String(host.ctx().name1 ?? '')));

    /** Esc：物品面板开着先关面板，否则收起选项（翻到别页再回来会重新显示） */
    function collapseChoices(): boolean {
        if (!choices.value) return false;
        choiceFocus.value = -1;
        if (itemPanel.value) { itemPanel.value = null; return true; }
        choiceCollapsed.value = cursor.value;
        return true;
    }

    function moveChoiceFocus(delta: -1 | 1): boolean {
        const n = entries.value.length;
        if (!n || itemPanel.value) return Boolean(n);
        choiceFocus.value = choiceFocus.value < 0 ? (delta > 0 ? 0 : n - 1) : (choiceFocus.value + delta + n) % n;
        return true;
    }

    /** 所有按钮最后都走这里：写进酒馆输入框（按设置发送或只填入，只走 host/input.ts），选项收起。不写聊天元数据 */
    function submitChoice(set: ChoiceSet, text: string, forceFill = false): boolean {
        const mode = forceFill ? 'fill' : settings.choices.clickAction;
        const result = submitToHostInput(text, mode);
        if (!result.ok) { notify(`选项没有发出：${result.reason}`); return false; }
        choiceDone.value = choiceKey(set);
        choiceFocus.value = -1;
        itemPanel.value = null;
        if (mode === 'fill') notify(forceFill ? '已填入输入框，补上要交给的人再发送' : '已填入酒馆输入框');
        return true;
    }

    /** 带骰子命令的选项：骰子系统在就点击时判定，结果以 <meta:检定结果> 随文本发出；判定不了就按原命令文本发（不伪造骰点） */
    async function submitCheck(set: ChoiceSet, text: string, dice: string): Promise<void> {
        const fallback = `${text} ${dice}`;
        const acu = findAcuDice();
        if (!acu) {
            notify('骰子系统未就绪，已按原命令发送');
            submitChoice(set, fallback);
            return;
        }
        choiceDone.value = choiceKey(set); // 先收起，等骰子系统时不重复点
        const result = await resolveDiceCommand(dice, acu, String(host.ctx().name1 ?? ''));
        if (!result.ok) {
            notify(`检定未执行：${result.reason}，已按原命令发送`);
            submitChoice(set, fallback);
            return;
        }
        submitChoice(set, formatCheckMessage(text, result.line));
    }

    /** 选中第 i 个按钮（choiceEntries 顺序） */
    function choose(i: number): boolean {
        const set = choices.value;
        const entry = entries.value[i];
        if (!set || !entry || itemPanel.value) return false;
        if (entry.kind === 'items') {
            playUi('confirm');
            itemPanel.value = { item: null };
            choiceFocus.value = -1;
            return true;
        }
        playUi('confirm');
        if (entry.kind === 'option' && entry.dice) {
            void submitCheck(set, entry.text, entry.dice);
            return true;
        }
        return submitChoice(set, entry.text);
    }

    /** 物品面板：选中一件（进动作）、返回（item = null 回物品列表；在列表里返回就关面板） */
    function openItem(item: string | null): void {
        if (!choices.value) return;
        playUi('confirm');
        itemPanel.value = item === null && !itemPanel.value?.item ? null : { item };
    }

    /** 物品动作：使用 / 交给某人 / 查看。台上没有别人时「交给…」只填入半句话，由用户补名 */
    function itemAction(action: ItemAction, target = ''): boolean {
        const set = choices.value;
        const item = itemPanel.value?.item;
        if (!set || !item) return false;
        playUi('confirm');
        return submitChoice(set, itemActionText(action, item, target), action === 'give' && !target);
    }

    return {
        home, continueReading, steps, cursor, layout, chosenLayout, autoLog, stageSize, follow, arrival,
        current, scene, cast, castCapacity, nvlCast, nvlStacked, visibleSteps, nvlSide, chatEpoch, atEnd, atStart,
        position, cardStatus, atFloorStart, atFloorEnd, hasPrevTurn, hasNextTurn,
        assets, worldview, looks, spriteImage, spriteUrl, avatarImage, backgroundUrl, grade, cgView, generateCgAt,
        go, next, nextTarget, prev, prevTurn, nextTurn, firstPage, lastPage, jumpToEnd, setLayout, refresh,
        progress, readVersion, resumeOffer, acceptResume, dismissResume, flushProgress, isStepRead,
        notice, notify, indexTab, openIndex, closeIndex, jumpTo, quickSlot, saveSlots, saveInput,
        indexFloors, floorSummary, recallLines, floorState, farUnreadFloor, floorStart, indexJump, pagesByFloor,
        quickSave, quickLoad, saveToSlot, renameSlot, removeSlot, loadSlot, thumbUrl,
        rewind, rewinding, floorRewindTarget,
        latestFloor, generating, tableChoices, choiceSet, choices, entries, giveTo, itemPanel, choiceFocus,
        collapseChoices, moveChoiceFocus, choose, openItem, itemAction,
    };
}

export type ReaderStore = ReturnType<typeof createReaderStore>;
