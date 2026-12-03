// 阅读器状态（Vue 响应式）：一份脚本 + 一个游标驱动三种布局。
// 布局切换不改游标与站位，保证"随时切换、站位一致"。
import { computed, ref, shallowRef } from 'vue';
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { readFloors } from '@/host/chat';
import { parseFloor } from '@/parse/directive-tags';
import { buildScript, lastVisibleIndex, nextVisibleIndex, prevVisibleIndex, sceneAt, type Step } from '@/stage/script';
import { deriveStageSlots } from '@/stage/slots';
import type { StageEvent } from '@/stage/events';
import { activeCardNames, createAssetLibrary } from '@/assets/library';
import { cgContextAt } from '@/cg/context';
import { cgEntryOf, cgImageUrl, cgJobs, generateCg, jobKey, type CgJobState, type CgTarget } from '@/cg/service';
import { stateOutfit } from '@/state/character-hook';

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

export interface CastLook {
    mood: string;
    outfit: string;
}

export function createReaderStore(host: Host, settings: StGalSettings) {
    const steps = shallowRef<Step[]>([]);
    const cursor = ref(-1);
    const layout = ref<LayoutKind>(settings.layout);
    /** 跟随模式：游标在末尾时，新内容到来自动跟进 */
    const follow = ref(true);
    const assets = createAssetLibrary();
    /** 楼层 → 当前 swipe（CG 按 楼层:swipe 锚定） */
    const swipes = shallowRef(new Map<number, number>());
    /** 聊天状态变化时自增（chat_metadata 非响应式） */
    const stateVersion = ref(0);

    const current = computed(() => (cursor.value >= 0 ? steps.value[cursor.value] ?? null : null));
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

    function next(): void {
        const target = nextVisibleIndex(steps.value, cursor.value);
        if (target >= 0) cursor.value = target;
        follow.value = nextVisibleIndex(steps.value, cursor.value) < 0;
    }

    function prev(): void {
        const target = prevVisibleIndex(steps.value, cursor.value);
        if (target >= 0) cursor.value = target;
        follow.value = false;
    }

    function jumpToEnd(): void {
        cursor.value = lastVisibleIndex(steps.value);
        follow.value = true;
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
        swipes.value = new Map(floors.map((f) => [f.index, f.swipeId]));
        stateVersion.value++;
        const scripts = floors
            .filter((f) => !f.isSystem)
            .map((f) => {
                const script = parseFloor(f.index, f.name, f.isUser, f.text);
                // 别名归到正式角色名：同一个人只占一个站位、表情与服装连续
                for (const e of script.events) if (e.kind === 'say' || e.kind === 'thought') e.character = assets.canonicalName(e.character);
                return script;
            });
        steps.value = buildScript(scripts);
        if (follow.value || cursor.value >= steps.value.length) {
            cursor.value = lastVisibleIndex(steps.value);
        }
    }

    return {
        steps, cursor, layout, follow,
        current, scene, slots, visibleHistory, atEnd, atStart,
        assets, looks, spriteUrl, backgroundUrl, cgView, generateCgAt,
        next, prev, jumpToEnd, setLayout, refresh,
    };
}

export type ReaderStore = ReturnType<typeof createReaderStore>;
