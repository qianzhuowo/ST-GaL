<script setup lang="ts">
// 纵向阅读（P8，取代原日志布局，布局 id 仍是 log）：背景照常画，上面是一列自下而上的对话（头像 + 名字 + 台词），
// 「下一页」一次出一批（store.next → reading/log-batch.ts），新出的这一批淡入、打字机只打当前行。
// 显示游标之前的页 + 读过的页（logRows）：往回跳时后面读过的不消失，没读过的不剧透。
// 点当前这一批或空白处 = 下一批；点更早的行 = 跳到那一页（原日志的点选跳转）。
// 外观（P11）：User 行头像与位置、头像样式、情绪胶囊与大小、页码进度条、离边距离都写成 .stgal-log 上的 data 属性，
// 几何在 styles/main.css，描边与颜色由皮肤的 logReader 部分给（skins/parts/log-reader.ts）。旧版对照见 docs/演出-阅读与窗口.md。
// P15：头像取景走 stage/avatar-frame.ts（头位探测 ui/sprite-probe.ts + 「调整立绘」手调 ui/avatar-edit.ts）；
// 组头头像旁的漫画情绪符号走 stage/manga-symbols.ts（播一遍 / 循环最新两枚 / 关，点符号或胶囊重播）。
import { computed, inject, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import { TOOLBAR_KEY } from '@/ui/toolbar/buttons';
import StageBackground from '@/ui/StageBackground.vue';
import CgSlot from '@/ui/CgSlot.vue';
import ItemCard from '@/ui/ItemCard.vue';
import ChallengeCard from '@/ui/ChallengeCard.vue';
import MahjongCard from '@/ui/MahjongCard.vue';
import PageScrubber from '@/ui/PageScrubber.vue';
import { batchStartOf, logRows, nameHue, type LogRow } from '@/reading/log-batch';
import { readerVersion, stageVersion } from '@/ui/settings/state';
import { avatarFrame, avatarKeys, boxKindOf, findAdjust, type AvatarKeys } from '@/stage/avatar-frame';
import { MANGA_SYMBOL_SVG, pickMangaSymbol, type MangaSymbolKind } from '@/stage/manga-symbols';
import { frameHead } from '@/stage/framing';
import { spriteProbe } from '@/ui/sprite-probe';
import { adjustMapOf, avatarEdit, changeAdjust, finishAvatarEdit, resetPicked } from '@/ui/avatar-edit';

const props = defineProps<{ store: ReaderStore }>();
const ctx = inject(TOOLBAR_KEY)!.ctx;
const playback = ctx.playback;
const reader = computed(() => (void readerVersion.value, ctx.settings.reader));
const symbols = computed(() => (void stageVersion.value, ctx.settings.sprite.symbols));

const rows = computed(() => logRows(props.store.steps.value, props.store.cursor.value, props.store.isStepRead, (m) => props.store.assets.moodGroup(m)));
/** 当前这一批的第一页：这一批之内的行算「新出的」，点它们 = 下一批 */
const batchStart = computed(() => batchStartOf(props.store.steps.value, props.store.cursor.value, reader.value.perTap));
const isNew = (row: LogRow) => row.step.index >= batchStart.value && row.step.index <= props.store.cursor.value;
/** 组头画头像：关了「User 头像」时 User 行只留名字 */
const hasAvatar = (row: LogRow) => Boolean(row.speaker) && !row.cont && (!row.step.isUser || reader.value.userAvatar);

/** 组头头像：有立绘就取这一行情绪的图，取景由 avatarFrame 算（自动头位 + 手调）；没有图时是名字首字。
 *  图与取景经变量交给 CSS：圆角方 / 圆形画在头像上，破框画在伸出底框的 .stgal-log-cut 上 */
interface RowAvatar { url: string | null; keys: AvatarKeys | null; style: Record<string, string> }
function avatarOf(row: LogRow): RowAvatar {
    const hue = { '--stgal-log-hue': nameHue(row.speaker) };
    const img = props.store.avatarImage(row.speaker, row.mood);
    if (!img.url) return { url: null, keys: null, style: hue };
    const keys = avatarKeys(row.speaker, img.outfit, row.mood ? props.store.assets.moodGroup(row.mood) : '', img.own);
    const probe = spriteProbe(img.baseUrl);
    const head = frameHead(img.author, probe);
    const f = avatarFrame(head, probe?.aspect ?? 0, boxKindOf(reader.value.avatarStyle), findAdjust(adjustMapOf(reader.value), keys)?.adjust ?? null);
    const style: Record<string, string> = {
        ...hue,
        '--stgal-log-img': `url("${img.url.replace(/"/g, '%22')}")`,
        '--stgal-log-fs': String(f.size), '--stgal-log-fx': String(f.x), '--stgal-log-fy': String(f.y),
    };
    // 符号落点只在探到头位时给（否则落在头像右上角，同旧版）
    if (head && probe && probe.aspect > 0) Object.assign(style, { '--stgal-log-sym-x': String(f.symX), '--stgal-log-sym-xl': String(f.symXl), '--stgal-log-sym-y': String(f.symY) });
    return { url: img.url, keys, style };
}
const avatars = computed(() => new Map(rows.value.filter(hasAvatar).map((row) => [row.step.index, avatarOf(row)])));
const avatar = (row: LogRow): RowAvatar => avatars.value.get(row.step.index) ?? { url: null, keys: null, style: {} };

// ===== 漫画情绪符号（旧版 log-reader-layer.js:316-318、399-443） =====
const ONCE_MS = 1600;
const LOOP_LIMIT = 2;
/** 组头的符号：「演出」的情绪符号开着、纵向符号不是关、有头像且情绪词命中词表 */
function symbolOf(row: LogRow): MangaSymbolKind | null {
    if (!symbols.value.enabled || reader.value.emotion === 'off' || !hasAvatar(row) || !row.mood) return null;
    return pickMangaSymbol(row.mood, symbols.value.words);
}
/** 胶囊的色相：不看开关（旧版 chipKindOf） */
const chipKind = (row: LogRow) => (row.mood ? pickMangaSymbol(row.mood, symbols.value.words) ?? undefined : undefined);
const symbolRows = computed(() => rows.value.filter((row) => symbolOf(row)).map((row) => row.step.index));
/** 正在播一遍的行（新出的、点了重播的） */
const playing = ref(new Set<number>());
const timers = new Map<number, ReturnType<typeof setTimeout>>();
function playOnce(index: number): void {
    clearTimeout(timers.get(index));
    const next = new Set(playing.value);
    next.delete(index);
    playing.value = next;
    // 先去掉再加上：同一枚重播时动画从头开始
    void nextTick(() => requestAnimationFrame(() => {
        playing.value = new Set([...playing.value, index]);
        timers.set(index, setTimeout(() => {
            const left = new Set(playing.value);
            left.delete(index);
            playing.value = left;
            timers.delete(index);
        }, ONCE_MS));
    }));
}
function symbolClass(row: LogRow): Record<string, boolean> {
    const i = row.step.index;
    const loop = reader.value.emotion === 'loop' && symbolRows.value.slice(-LOOP_LIMIT).includes(i);
    return { 'is-loop': loop && !playing.value.has(i), 'is-once': playing.value.has(i) };
}
// 第一次读到（往前翻、没读过）时新出来的符号播一遍；跳过中不播
watch(() => props.store.arrival.value, (a) => {
    if (!a?.fresh || playback.skip.value || reader.value.emotion === 'off') return;
    for (const row of rows.value) {
        if (row.step.index > a.from && row.step.index <= a.index && symbolOf(row)) playOnce(row.step.index);
    }
}, { flush: 'post' });
function replay(row: LogRow, event: Event): void {
    if (avatarEdit.value || !symbolOf(row)) return;
    event.stopPropagation();
    playOnce(row.step.index);
}

// ===== 调整立绘：拖动、滚轮 / ＋－、双指缩放（旧版 log-reader-layer.js:129-197） =====
const ZOOM_STEP = 1.06;
const picked = (row: LogRow) => Boolean(avatarEdit.value?.pick && avatar(row).keys?.own === avatarEdit.value.pick.own);
const pointers = new Map<number, { x: number; y: number }>();
let drag: { keys: AvatarKeys; x: number; y: number; dist: number; unit: number } | null = null;
function editTarget(event: Event): { row: LogRow; keys: AvatarKeys; el: HTMLElement } | null {
    const el = (event.target as HTMLElement | null)?.closest<HTMLElement>('.stgal-log-av[data-stgal-av-step]');
    const row = el ? rows.value.find((r) => r.step.index === Number(el.dataset.stgalAvStep)) : undefined;
    const keys = row ? avatar(row).keys : null;
    return el && row && keys ? { row, keys, el } : null;
}
function onPointerDown(event: PointerEvent): void {
    if (!avatarEdit.value || (event.target as HTMLElement).closest('.stgal-log-edit-bar')) return;
    // 第一指按住头像后，第二指落在列表任意位置都算双指缩放（手机头像太小，放不下两指）
    if (drag && pointers.size === 1) {
        event.preventDefault();
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        drag.dist = 0;
        return;
    }
    const hit = editTarget(event);
    if (!hit) return;
    event.preventDefault();
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    try { (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId); } catch { /* 旧浏览器 */ }
    drag = { keys: hit.keys, x: event.clientX, y: event.clientY, dist: 0, unit: hit.el.getBoundingClientRect().width || 56 };
    changeAdjust(hit.keys, () => ({}));
}
function onPointerMove(event: PointerEvent): void {
    if (!drag || !avatarEdit.value || !pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const d = drag;
    if (pointers.size === 2) {
        const [p, q] = [...pointers.values()] as [{ x: number; y: number }, { x: number; y: number }];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (d.dist) changeAdjust(d.keys, (a) => ({ z: a.z * (dist / d.dist) }));
        d.dist = dist;
        return;
    }
    const dx = (event.clientX - d.x) / d.unit;
    const dy = (event.clientY - d.y) / d.unit;
    changeAdjust(d.keys, (a) => ({ x: a.x + dx, y: a.y + dy }));
    d.x = event.clientX;
    d.y = event.clientY;
}
function onPointerUp(event: PointerEvent): void {
    pointers.delete(event.pointerId);
    if (!pointers.size) { drag = null; return; }
    // 双指松开一指：从剩下那根手指的位置接着拖，不跳
    const [rest] = [...pointers.values()];
    if (drag && rest) Object.assign(drag, { x: rest.x, y: rest.y, dist: 0 });
}
function onWheel(event: WheelEvent): void {
    const hit = avatarEdit.value ? editTarget(event) : null;
    if (!hit) return;
    event.preventDefault();
    changeAdjust(hit.keys, (a) => ({ z: a.z * (event.deltaY < 0 ? ZOOM_STEP : 1 / ZOOM_STEP) }));
}
function zoomPicked(k: number): void {
    const pick = avatarEdit.value?.pick;
    if (pick) changeAdjust(pick, (a) => ({ z: a.z * k }));
}
function finishEdit(save: boolean): void {
    finishAvatarEdit(ctx.host, ctx.settings, save);
}
// 离开纵向（换布局、关演出）时放弃草稿
onBeforeUnmount(() => {
    finishEdit(false);
    for (const t of timers.values()) clearTimeout(t);
});
function onRootClick(): void {
    if (avatarEdit.value) return;
    playback.advance();
}

function parts(row: LogRow): [string, string] {
    return playback.typedParts(row.step);
}

function onRowClick(row: LogRow, event: MouseEvent): void {
    if (avatarEdit.value) { event.stopPropagation(); return; }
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
        :data-stgal-editing="avatarEdit ? '' : undefined"
        @click="onRootClick"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @wheel="onWheel"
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
                            :class="{ 'stgal-log-av-letter': !avatar(row).url }"
                            :style="avatar(row).style"
                            :data-stgal-av-step="avatar(row).url ? row.step.index : undefined"
                            :data-stgal-av-key="avatar(row).keys?.own"
                            :data-stgal-picked="picked(row) ? '' : undefined"
                        ><span v-if="avatar(row).url" class="stgal-log-cut" aria-hidden="true"></span><template v-else>{{ row.speaker.slice(0, 1) }}</template><span
                            v-if="symbolOf(row)"
                            class="stgal-fx-symbol"
                            :class="symbolClass(row)"
                            :data-stgal-kind="symbolOf(row)"
                            aria-hidden="true"
                            @click="replay(row, $event)"
                            v-html="MANGA_SYMBOL_SVG[symbolOf(row)!]"
                        ></span></span>
                        <div class="stgal-log-body">
                            <span v-if="row.speaker && !row.cont" class="stgal-log-name" :style="{ '--stgal-log-hue': nameHue(row.speaker) }">
                                <b>{{ row.speaker }}</b><span v-if="reader.chip && row.mood" class="stgal-log-chip" :data-stgal-kind="chipKind(row)" @click="replay(row, $event)">{{ row.mood }}</span>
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
        <div v-if="avatarEdit" class="stgal-log-edit-bar" @click.stop>
            <span>拖动头像取景</span>
            <button type="button" data-stgal-av-edit="zoom-out" :disabled="!avatarEdit.pick" aria-label="缩小" @click="zoomPicked(1 / ZOOM_STEP)">－</button>
            <button type="button" data-stgal-av-edit="zoom-in" :disabled="!avatarEdit.pick" aria-label="放大" @click="zoomPicked(ZOOM_STEP)">＋</button>
            <button type="button" data-stgal-av-edit="reset" :disabled="!avatarEdit.pick" title="去掉选中头像的手调，回到自动取景" @click="resetPicked()">重置</button>
            <button type="button" data-stgal-av-edit="cancel" @click="finishEdit(false)">取消</button>
            <button type="button" data-stgal-av-edit="save" @click="finishEdit(true)">保存</button>
        </div>
    </div>
</template>
