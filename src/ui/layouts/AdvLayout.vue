<script setup lang="ts">
// ADV 布局：背景场景条 + 两侧立绘席位 + 底部对话框。
// M2 阶段立绘为占位名牌（M3 接图包后换成真实立绘图）。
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

const props = defineProps<{ store: ReaderStore }>();

// 工具栏（阅读器壳提供）：对话框下快捷栏的按钮、隐藏对话框状态
const toolbar = inject(TOOLBAR_KEY)!;
const dialogHidden = toolbar.ctx.dialogHidden;
const dialogBar = computed(() => toolbar.placement.value.dialog);
const dialogBarAlign = computed(() => (toolbar.align.value === 'auto' ? undefined : toolbar.align.value));
const playback = toolbar.ctx.playback;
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
const dialogEl = ref<HTMLElement | null>(null);
watch([dialogEl, skinId], ([el], _old, onCleanup) => {
    if (!el) return;
    const watcher = watchSliceScale(el);
    onCleanup(watcher.stop);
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
    <div class="stgal-adv" @click="onStageClick">
        <div
            v-if="store.backgroundUrl.value"
            class="stgal-adv-bg"
            :style="{ backgroundImage: `url(&quot;${store.backgroundUrl.value}&quot;)` }"
        ></div>
        <div v-if="sceneLabel()" class="stgal-adv-scene">{{ sceneLabel() }}</div>

        <div class="stgal-adv-cast">
            <template v-for="seat in (['left', 'right'] as const)" :key="seat">
                <div
                    v-if="slots[seat]"
                    class="stgal-adv-sprite"
                    :class="[`stgal-adv-sprite-${seat}`, {
                        'stgal-adv-sprite-active': activeSeat === seat,
                        'stgal-adv-sprite-has-img': !!store.spriteUrl(slots[seat]),
                    }]"
                    :data-stgal-actor="slots[seat]"
                >
                    <Live2dStage
                        v-if="live2dOf(slots[seat])"
                        :key="live2dOf(slots[seat])!.binding.modelId"
                        :binding="live2dOf(slots[seat])!.binding"
                        :action="live2dOf(slots[seat])!.action"
                        :runtime="live2dOf(slots[seat])!.provider.runtime()"
                        :load="live2dOf(slots[seat])!.provider.load"
                        @fail="(m) => onLive2dFail(slots[seat]!, m)"
                    />
                    <img v-else-if="store.spriteUrl(slots[seat])" class="stgal-sprite-img" :src="store.spriteUrl(slots[seat])!" :alt="slots[seat]!" draggable="false">
                    <span v-else>{{ slots[seat] }}</span>
                </div>
            </template>
        </div>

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
