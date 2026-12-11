<script setup lang="ts">
// 纵向阅读（P8，取代原日志布局，布局 id 仍是 log）：背景照常画，上面是一列自下而上的对话（头像 + 名字 + 台词），
// 「下一页」一次出一批（store.next → reading/log-batch.ts），新出的这一批淡入、打字机只打当前行。
// 显示游标之前的页 + 读过的页（logRows）：往回跳时后面读过的不消失，没读过的不剧透。
// 点当前这一批或空白处 = 下一批；点更早的行 = 跳到那一页（原日志的点选跳转）。
// 外观（P11）：User 行头像与位置、头像样式、情绪胶囊与大小、页码进度条、离边距离都写成 .stgal-log 上的 data 属性，
// 几何在 styles/main.css，描边与颜色由皮肤的 logReader 部分给（skins/parts/log-reader.ts）。旧版对照见 docs/演出-阅读与窗口.md。
import { computed, inject, nextTick, ref, watch } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import { TOOLBAR_KEY } from '@/ui/toolbar/buttons';
import StageBackground from '@/ui/StageBackground.vue';
import CgSlot from '@/ui/CgSlot.vue';
import ItemCard from '@/ui/ItemCard.vue';
import ChallengeCard from '@/ui/ChallengeCard.vue';
import MahjongCard from '@/ui/MahjongCard.vue';
import PageScrubber from '@/ui/PageScrubber.vue';
import { batchStartOf, logRows, nameHue, type LogRow } from '@/reading/log-batch';
import { readerVersion } from '@/ui/settings/state';

const props = defineProps<{ store: ReaderStore }>();
const ctx = inject(TOOLBAR_KEY)!.ctx;
const playback = ctx.playback;
const reader = computed(() => (void readerVersion.value, ctx.settings.reader));

const rows = computed(() => logRows(props.store.steps.value, props.store.cursor.value, props.store.isStepRead, (m) => props.store.assets.moodGroup(m)));
/** 当前这一批的第一页：这一批之内的行算「新出的」，点它们 = 下一批 */
const batchStart = computed(() => batchStartOf(props.store.steps.value, props.store.cursor.value, reader.value.perTap));
const isNew = (row: LogRow) => row.step.index >= batchStart.value && row.step.index <= props.store.cursor.value;
/** 组头画头像：关了「User 头像」时 User 行只留名字 */
const hasAvatar = (row: LogRow) => Boolean(row.speaker) && !row.cont && (!row.step.isUser || reader.value.userAvatar);

/** 头像：有立绘就取立绘上半身（固定取景），否则名字首字。图经 --stgal-log-img 交给 CSS：圆角方 / 圆形画在头像上，破框画在伸出底框的 .stgal-log-cut 上 */
function avatarStyle(row: LogRow): Record<string, string> {
    const url = props.store.spriteUrl(row.speaker);
    const hue = { '--stgal-log-hue': nameHue(row.speaker) };
    return url ? { '--stgal-log-img': `url("${url.replace(/"/g, '%22')}")`, ...hue } : hue;
}

function parts(row: LogRow): [string, string] {
    return playback.typedParts(row.step);
}

function onRowClick(row: LogRow, event: MouseEvent): void {
    if (isNew(row) || row.step.index === props.store.cursor.value) return; // 冒泡到列表：推进
    event.stopPropagation();
    props.store.go(row.step.index);
}

/** 页码进度条：当前楼的第几页 / 共几页（拖到哪页跳到哪页，同旧版只管本楼） */
const floorPages = computed(() => {
    const step = props.store.current.value;
    return step ? props.store.pagesByFloor.value.get(step.floor) ?? [] : [];
});
const scrubberIndex = computed(() => Math.max(0, floorPages.value.indexOf(props.store.cursor.value)));
function seek(page: number): void {
    const index = floorPages.value[page];
    if (index !== undefined) props.store.go(index);
}

// 新内容出来时滚到底；往回跳时把当前行滚到列表中间。只滚列表自己：scrollIntoView 会连带滚动酒馆页面
// （1.19.0 的 html 带 transform、页面比视口高，滚动后舞台跟着整体偏移）
const scrollEl = ref<HTMLElement | null>(null);
watch(() => [props.store.cursor.value, rows.value.length], async () => {
    await nextTick();
    const el = scrollEl.value;
    if (!el) return;
    const cur = el.querySelector<HTMLElement>('.stgal-log-row-current');
    const last = rows.value[rows.value.length - 1];
    if (!cur || last?.step.index === props.store.cursor.value) { el.scrollTop = el.scrollHeight; return; }
    const box = el.getBoundingClientRect();
    const row = cur.getBoundingClientRect();
    el.scrollTop += row.top - box.top - (box.height - row.height) / 2;
}, { immediate: true, flush: 'post' });
</script>

<template>
    <div
        class="stgal-log"
        :data-stgal-avatar="reader.avatarStyle"
        :data-stgal-user-side="reader.userSide"
        :data-stgal-mood-size="reader.moodSize"
        :data-stgal-edge="reader.edge"
        @click="playback.advance()"
    >
        <StageBackground :store="store" variant="adv" />
        <div class="stgal-log-veil" aria-hidden="true"></div>
        <PageScrubber v-if="reader.scrubber && floorPages.length > 1" :index="scrubberIndex" :total="floorPages.length" @seek="seek" />
        <div ref="scrollEl" class="stgal-log-scroll">
            <div class="stgal-log-list">
                <template v-for="row in rows" :key="row.step.index">
                    <div v-if="row.scene" class="stgal-log-scene">{{ row.scene }}</div>
                    <div
                        class="stgal-log-row"
                        :class="{
                            'stgal-log-row-current': row.step.index === store.cursor.value,
                            'stgal-log-row-new': isNew(row),
                            'stgal-log-row-cont': row.cont,
                            'stgal-log-row-narration': row.step.event.kind === 'narration' && !row.speaker,
                            'stgal-log-row-thought': row.step.event.kind === 'thought',
                            'stgal-log-row-user': row.step.isUser,
                            'stgal-log-row-noav': Boolean(row.speaker) && row.step.isUser && !reader.userAvatar,
                            'stgal-log-row-unread': !store.isStepRead(row.step),
                        }"
                        :data-read="store.isStepRead(row.step) ? '1' : '0'"
                        :data-stgal-step="row.step.index"
                        @click="onRowClick(row, $event)"
                    >
                        <span
                            v-if="hasAvatar(row)"
                            class="stgal-log-av"
                            :class="{ 'stgal-log-av-letter': !store.spriteUrl(row.speaker) }"
                            :style="avatarStyle(row)"
                            aria-hidden="true"
                        ><span v-if="store.spriteUrl(row.speaker)" class="stgal-log-cut"></span><template v-else>{{ row.speaker.slice(0, 1) }}</template></span>
                        <div class="stgal-log-body">
                            <span v-if="row.speaker && !row.cont" class="stgal-log-name" :style="{ '--stgal-log-hue': nameHue(row.speaker) }">
                                <b>{{ row.speaker }}</b><span v-if="reader.chip && row.mood" class="stgal-log-chip">{{ row.mood }}</span>
                            </span>
                            <CgSlot v-if="row.step.event.kind === 'image'" :store="store" :step="row.step" variant="inline" />
                            <ItemCard v-else-if="row.step.event.kind === 'item'" :item="row.step.event" variant="inline" />
                            <ChallengeCard v-else-if="row.step.event.kind === 'challenge'" :challenge="row.step.event" :floor="row.step.floor" variant="inline" />
                            <MahjongCard v-else-if="row.step.event.kind === 'mahjong'" :mahjong="row.step.event" :floor="row.step.floor" variant="inline" />
                            <span
                                v-else
                                class="stgal-log-text"
                                :data-igs-typewriter="row.step.index === store.cursor.value ? (playback.isTyping.value ? 'running' : 'complete') : undefined"
                            >{{ parts(row)[0] }}<span v-if="parts(row)[1]" class="stgal-type-rest" aria-hidden="true">{{ parts(row)[1] }}</span></span>
                        </div>
                    </div>
                </template>
                <div v-if="store.generating.value && store.atEnd.value" class="stgal-log-generating" role="status">生成中…</div>
            </div>
        </div>
    </div>
</template>
