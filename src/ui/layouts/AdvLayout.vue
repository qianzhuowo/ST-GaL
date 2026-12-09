<script setup lang="ts">
// ADV 布局：背景场景条 + 两侧立绘席位 + 底部对话框。
// 立绘呈现（亮度、呼吸、入退场、情绪动作、贴脚）走 ui/sprite-stage.ts，背景与转场走 ui/StageBackground.vue，都与 NVL 共用。
import { computed, inject, ref, watch } from 'vue';
import { showsDialog, type ReaderStore } from '@/ui/reader-store';
import { TOOLBAR_KEY } from '@/ui/toolbar/buttons';
import ToolbarItem from '@/ui/toolbar/ToolbarItem.vue';
import CgSlot from '@/ui/CgSlot.vue';
import ItemCard from '@/ui/ItemCard.vue';
import ChallengeCard from '@/ui/ChallengeCard.vue';
import MahjongCard from '@/ui/MahjongCard.vue';
import Live2dStage from '@/ui/Live2dStage.vue';
import { live2dProvider } from '@/state/live2d-hook';
import { activeSkinId } from '@/theme/theme';
import { watchSliceScale } from '@/skins/slice-scale';
import { useSpriteStage } from '@/ui/sprite-stage';
import StageBackground from '@/ui/StageBackground.vue';

const props = defineProps<{ store: ReaderStore }>();

// 工具栏（阅读器壳提供）：对话框下快捷栏的按钮、隐藏对话框状态
const toolbar = inject(TOOLBAR_KEY)!;
const dialogHidden = toolbar.ctx.dialogHidden;
const dialogBar = computed(() => toolbar.placement.value.dialog);
const dialogBarAlign = computed(() => (toolbar.align.value === 'auto' ? undefined : toolbar.align.value));
const playback = toolbar.ctx.playback;

// 立绘席位中心：宽 32%、离边 6%
const rootEl = ref<HTMLElement | null>(null);
const stage = useSpriteStage({ store: props.store, settings: toolbar.ctx.settings, playback, root: rootEl, seatX: { left: 22, right: 78 } });
const seats = computed(() => (['left', 'right'] as const).filter((seat) => slots.value[seat]).map((seat) => ({ seat, actor: slots.value[seat]! })));
// 点画面推进（打字中先显示整页、跳过中先停跳过）；对话框被藏起时这一下只把它放回来，不推进
function onStageClick(): void {
    if (dialogHidden.value) dialogHidden.value = false;
    else playback.advance();
}

const current = computed(() => props.store.current.value);
const slots = computed(() => props.store.slots.value);
const scene = computed(() => props.store.scene.value);

const speakerName = computed(() => {
    const step = current.value;
    if (!step) return '';
    const event = step.event;
    if (event.kind === 'say' || event.kind === 'thought') return event.character;
    return '';
});

// 正文：打字机打到的部分 + 没打到的部分（不可见但照样排版，换皮肤、缩放时字不跳位）
const bodyParts = computed(() => playback.typedParts(current.value));
const typing = computed(() => playback.isTyping.value);

const skinId = computed(() => activeSkinId.value);
// 切图皮肤的两端系数：对话框出现、换皮肤时重新观察（纯 CSS 皮肤恒为 1，不写变量）
// 同时把对话框顶边到舞台底边的距离写到舞台上（--stgal-dialog-clear）：选项按钮（ChoiceBubbles，在 ReaderShell）据此摆在对话框上方
const dialogEl = ref<HTMLElement | null>(null);
watch([dialogEl, skinId], ([el], _old, onCleanup) => {
    const stageNode = rootEl.value?.closest<HTMLElement>('.stgal-stage') ?? null;
    if (!el) { stageNode?.style.removeProperty('--stgal-dialog-clear'); return; }
    const watcher = watchSliceScale(el);
    const measure = () => {
        const root = rootEl.value;
        if (!root || !stageNode) return;
        const rise = parseFloat(getComputedStyle(el).getPropertyValue('--igs-skin-plate-rise')) || 0;
        stageNode.style.setProperty('--stgal-dialog-clear', `${Math.max(0, Math.round(root.clientHeight - el.offsetTop + rise))}px`);
    };
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    observer?.observe(el);
    if (rootEl.value) observer?.observe(rootEl.value);
    measure();
    onCleanup(() => { watcher.stop(); observer?.disconnect(); });
}, { flush: 'post' });
const activeSeat = computed(() => {
    const step = current.value;
    if (!step) return null;
    const event = step.event;
    if (event.kind !== 'say' && event.kind !== 'thought') return null;
    if (slots.value.left === event.character) return 'left';
    if (slots.value.right === event.character) return 'right';
    return null;
});

function sceneLabel(): string {
    const s = scene.value;
    return [s.location, s.time, s.weather].filter(Boolean).join(' · ');
}

// Live2D（可选模块 7）：只给最近一个说话的角色用，另一侧照旧静态立绘；加载失败的角色本次阅读退回静态立绘
const failed = ref<ReadonlySet<string>>(new Set());
const lastSpeaker = ref<string | null>(null);
const speaker = computed(() => {
    const e = current.value?.event;
    if (e && (e.kind === 'say' || e.kind === 'thought')) lastSpeaker.value = e.character;
    return lastSpeaker.value;
});
function live2dOf(character: string | null) {
    const provider = live2dProvider.value;
    if (!provider || !character || character !== speaker.value || failed.value.has(character)) return null;
    const binding = provider.binding(character);
    if (!binding) return null;
    return { provider, binding, action: provider.action(character, props.store.looks.value.get(character)?.mood ?? '') };
}
function onLive2dFail(character: string, message: string): void {
    failed.value = new Set([...failed.value, character]);
    live2dProvider.value?.markFailed(character, message);
}
</script>

<template>
    <div ref="rootEl" class="stgal-adv" v-bind="stage.rootAttrs.value" @click="onStageClick">
        <StageBackground :store="store" variant="adv" />
        <div v-if="sceneLabel()" class="stgal-adv-scene">{{ sceneLabel() }}</div>

        <TransitionGroup tag="div" class="stgal-adv-cast" :css="false" @enter="stage.onEnter" @leave="stage.onLeave">
            <div
                v-for="{ seat, actor } in seats"
                :key="actor"
                class="stgal-adv-sprite"
                :class="[`stgal-adv-sprite-${seat}`, {
                    'stgal-adv-sprite-active': activeSeat === seat,
                    'stgal-adv-sprite-has-img': !!store.spriteUrl(actor),
                }]"
                :data-stgal-actor="actor"
                :data-stgal-seat="seat"
                :data-igs-tier="stage.tierOf(actor)"
                :data-stgal-live2d="live2dOf(actor) ? '' : undefined"
                :style="stage.spriteStyle(actor)"
            >
                <Live2dStage
                    v-if="live2dOf(actor)"
                    :key="live2dOf(actor)!.binding.modelId"
                    :binding="live2dOf(actor)!.binding"
                    :action="live2dOf(actor)!.action"
                    :runtime="live2dOf(actor)!.provider.runtime()"
                    :load="live2dOf(actor)!.provider.load"
                    @fail="(m) => onLive2dFail(actor, m)"
                />
                <img v-else-if="store.spriteUrl(actor)" class="stgal-sprite-img" :src="store.spriteUrl(actor)!" :alt="actor" draggable="false">
                <span v-else>{{ actor }}</span>
            </div>
        </TransitionGroup>

        <CgSlot v-if="current?.event.kind === 'image'" :store="store" :step="current" variant="stage" />
        <ItemCard v-else-if="current?.event.kind === 'item'" :key="current.index" :item="current.event" variant="stage" />
            <ChallengeCard v-else-if="current?.event.kind === 'challenge'" :key="current.index" :challenge="current.event" :floor="current.floor" variant="stage" />
            <MahjongCard v-else-if="current?.event.kind === 'mahjong'" :key="current.index" :mahjong="current.event" :floor="current.floor" variant="stage" />

        <div class="igs-dialog-layer" v-if="showsDialog(current?.event) && !dialogHidden">
            <div class="igs-dialog-gradient-veil"></div>
            <div
                ref="dialogEl"
                class="igs-dialog"
                :data-igs-dialog-skin="skinId"
                :data-igs-has-speaker="speakerName ? '1' : undefined"
                :data-igs-kind="current?.event.kind === 'say' || current?.event.kind === 'thought' || current?.event.kind === 'narration' ? current.event.kind : undefined"
            >
                <div v-if="speakerName" class="igs-speaker">{{ speakerName }}</div>
                <div
                    class="igs-text"
                    :data-igs-wait="!store.atEnd.value ? '' : undefined"
                    :data-igs-typewriter="typing ? 'running' : 'complete'"
                >{{ bodyParts[0] }}<span v-if="bodyParts[1]" class="stgal-type-rest" aria-hidden="true">{{ bodyParts[1] }}</span></div>
                <div class="igs-controls"></div>
                <!-- 对话框下快捷栏：点按钮不推进剧情 -->
                <div
                    v-if="dialogBar.length"
                    id="igs-dialog-bar"
                    class="igs-dialog-bar"
                    role="toolbar"
                    aria-label="快捷操作"
                    :data-igs-align="dialogBarAlign"
                    @click.stop
                >
                    <ToolbarItem v-for="item in dialogBar" :id="item.id" :key="item.id" :ctx="toolbar.ctx" :group-start="item.groupStart" />
                </div>
            </div>
        </div>
    </div>
</template>
