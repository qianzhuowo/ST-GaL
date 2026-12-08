<script setup lang="ts">
// 目录「楼层」页：左栏 阅读概况 + 快捷跳转（续读 / 第一楼 / 最远未读 / 最新）+ 楼号跳转 + 分组方式 + 分组后的楼层列表（虚拟滚动）；
// 右栏「回想」：所选楼的逐句（与 ADV 同一份分页），点一句跳到那一页并关闭目录。
// 移植自旧版 turn-index-panel.js 的 floorsHtml / floorDetailHtml / rowHtml / paintRows / setDrawer / onTouchStart（朗读不做）。
// 右栏「重来」：从所选楼第一页开新分支（L6，见 reading/rewind.ts）。
// 窄屏（面板宽 ≤ 640px）左栏收成抽屉：打开目录时抽屉开着，选一楼后收起看回想；可从左缘右滑拉出、左滑收起。
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';
import {
    buildIndexRows, chapterKeyOf, dayLabel, gotoFloor, INDEX_GROUPS, loadIndexGroup, localDay, rowIndexOf, rowOffsets,
    ROW_HEIGHTS, saveIndexGroup, visibleWindow, type IndexGroup, type IndexRow,
} from '@/reading/turn-index';
import RewindConfirm from '@/ui/index/RewindConfirm.vue';

const props = defineProps<{ store: ReaderStore; narrow: boolean }>();
const store = props.store;

const today = localDay(Date.now());
const group = ref<IndexGroup>(loadIndexGroup());
watch(group, (g) => saveIndexGroup(g));
const collapsed = ref(new Set<string>());

const floors = computed(() => store.indexFloors.value);
const floorOf = computed(() => new Map(floors.value.map((f) => [f.floor, f])));
const rows = computed<IndexRow[]>(() => buildIndexRows(floors.value, group.value, collapsed.value, today));
const layout = computed(() => rowOffsets(rows.value));

const currentFloor = computed(() => store.position.value?.floor ?? -1);
/** 书签 / 续读的楼：有续读提示时是提示的楼（打开演出时自动停在最新楼，不算读到） */
const lastFloor = computed(() => { void store.readVersion.value; return store.resumeOffer.value?.floor ?? store.progress.last()?.floor ?? -1; });
const selected = ref<number>(currentFloor.value >= 0 ? currentFloor.value : floors.value[floors.value.length - 1]?.floor ?? -1);
const notice = ref('');

const readCount = computed(() => floors.value.filter((f) => store.floorState(f.floor) === 'read').length);
const summary = computed(() => {
    const parts: string[] = [];
    const last = lastFloor.value;
    parts.push(last >= 0 ? `上次 第 ${last} 楼` : '还没有阅读记录');
    void store.readVersion.value;
    const far = store.progress.far();
    if (far) parts.push(`最远 第 ${far.floor} 楼`);
    const latest = floors.value[floors.value.length - 1];
    if (latest) parts.push(`最新 第 ${latest.floor} 楼`);
    return parts.join(' · ');
});

// ===== 虚拟列表 =====
const listEl = ref<HTMLElement | null>(null);
const scrollTop = ref(0);
const viewport = ref(400);
let frame = 0;
function onScroll(): void {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; scrollTop.value = listEl.value?.scrollTop ?? 0; });
}
const win = computed(() => visibleWindow(layout.value.offsets, layout.value.total, scrollTop.value, viewport.value));
const shown = computed(() => {
    const out: Array<{ row: IndexRow; top: number; i: number }> = [];
    for (let i = win.value.from; i < win.value.to; i++) out.push({ row: rows.value[i]!, top: layout.value.offsets[i]!, i });
    return out;
});

let resize: ResizeObserver | null = null;
onMounted(() => {
    const el = listEl.value;
    if (el) {
        viewport.value = el.clientHeight || 400;
        resize = new ResizeObserver(() => { viewport.value = el.clientHeight || viewport.value; });
        resize.observe(el);
    }
    void nextTick(() => scrollToFloor(selected.value));
});
onBeforeUnmount(() => { resize?.disconnect(); if (frame) cancelAnimationFrame(frame); });

/** 把某楼滚到列表中间（收起的组里的楼滚到组标题） */
function scrollToFloor(floor: number): void {
    const el = listEl.value;
    const i = rowIndexOf(rows.value, floor);
    if (!el || i < 0) return;
    const top = layout.value.offsets[i]! - (el.clientHeight - ROW_HEIGHTS.floor) / 2;
    el.scrollTop = Math.max(0, top);
    scrollTop.value = el.scrollTop;
}
watch(group, () => void nextTick(() => scrollToFloor(selected.value)));

function toggleChapter(key: string): void {
    const next = new Set(collapsed.value);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    collapsed.value = next;
}

// ===== 抽屉（窄屏） =====
const drawerOpen = ref(props.narrow);
watch(() => props.narrow, (n) => { drawerOpen.value = n; });
function setDrawer(open: boolean): void {
    drawerOpen.value = open;
    if (open) void nextTick(() => scrollToFloor(selected.value));
}

let swipe: { x: number; y: number } | null = null;
const SWIPE_EDGE = 28;
function onTouchStart(event: TouchEvent): void {
    if (!props.narrow || event.touches.length !== 1) return;
    const t = event.touches[0]!;
    const left = (event.currentTarget as HTMLElement).getBoundingClientRect().left;
    swipe = drawerOpen.value || t.clientX - left <= SWIPE_EDGE ? { x: t.clientX, y: t.clientY } : null;
}
function onTouchEnd(event: TouchEvent): void {
    if (!swipe) return;
    const t = event.changedTouches[0];
    const start = swipe;
    swipe = null;
    if (!t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    if (dx > 0 && !drawerOpen.value) setDrawer(true);
    else if (dx < 0 && drawerOpen.value) setDrawer(false);
}

// ===== 选楼与跳转 =====
function select(floor: number): void {
    selected.value = floor;
    notice.value = '';
    if (props.narrow) drawerOpen.value = false;
}

/** 右栏「重来」的确认条开着（换楼就收起） */
const rewindOpen = ref(false);
watch(selected, () => { rewindOpen.value = false; });

const gotoValue = ref<string | number>('');
function submitGoto(): void {
    const raw = String(gotoValue.value ?? '').trim();
    const id = Number(raw);
    if (raw === '' || !Number.isInteger(id)) return;
    const hit = gotoFloor(floors.value, id);
    if (!hit.ok) { notice.value = `没有第 ${id} 楼`; return; }
    if (hit.exact) { store.jumpTo(store.floorStart(hit.floor)); return; }
    // 不是可演出的楼（系统楼、空楼）：定位到后面最近的楼，不跳
    const key = chapterKeyOf(floors.value, group.value, hit.floor, today);
    if (key && collapsed.value.has(key)) toggleChapter(key);
    selected.value = hit.floor;
    notice.value = `第 ${id} 楼没有可演出的内容，已定位到第 ${hit.floor} 楼`;
    void nextTick(() => scrollToFloor(hit.floor));
}

const farUnread = computed(() => store.farUnreadFloor.value);
const hasResume = computed(() => lastFloor.value >= 0);

// ===== 回想 =====
const detail = computed(() => {
    const f = floorOf.value.get(selected.value);
    if (!f) return null;
    const lines = store.recallLines(f.floor);
    const pos = floors.value.indexOf(f);
    return { ...f, lines, pos, state: store.floorState(f.floor) };
});
const currentPage = computed(() => (store.position.value?.floor === selected.value ? store.position.value.page : -1));
const STATE_LABEL = { read: '已读', partial: '读到一半', unread: '未读' } as const;

function pageRead(floor: number, page: number): boolean {
    void store.readVersion.value;
    return store.progress.isPageRead(floor, page);
}

function step(delta: -1 | 1): void {
    const d = detail.value;
    if (!d) return;
    const next = floors.value[d.pos + delta];
    if (next) { selected.value = next.floor; void nextTick(() => scrollToFloor(next.floor)); }
}

const recallEl = ref<HTMLElement | null>(null);
watch(selected, () => void nextTick(() => {
    const el = recallEl.value;
    if (!el) return;
    el.scrollTop = 0;
    el.querySelector<HTMLElement>('[aria-current="true"]')?.scrollIntoView({ block: 'center' });
}));
</script>

<template>
    <div
        class="stgal-floors"
        :class="{ 'is-narrow': narrow, 'is-drawer-open': narrow && drawerOpen }"
        data-stgal-floors
        :data-drawer="narrow ? (drawerOpen ? 'open' : 'closed') : undefined"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
    >
        <aside class="stgal-floors-side" aria-label="楼层列表">
            <p class="stgal-floors-summary" data-stgal-index-summary>{{ summary }}</p>
            <div class="stgal-floors-quick" role="group" aria-label="快速跳转">
                <button type="button" class="stgal-ix-chip" data-stgal-jump="resume" :disabled="!hasResume" @click="store.indexJump('resume')">续读</button>
                <button type="button" class="stgal-ix-chip" data-stgal-jump="first" :disabled="!floors.length" @click="store.indexJump('first')">第一楼</button>
                <button type="button" class="stgal-ix-chip" data-stgal-jump="unread" :disabled="farUnread == null" :title="farUnread == null ? '没有未读的楼' : `第 ${farUnread} 楼`" @click="store.indexJump('unread')">最远未读</button>
                <button type="button" class="stgal-ix-chip" data-stgal-jump="latest" :disabled="!floors.length" @click="store.indexJump('latest')">最新</button>
            </div>
            <div class="stgal-floors-tools">
                <form class="stgal-floors-goto" data-stgal-goto @submit.prevent="submitGoto">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                    <input v-model="gotoValue" type="number" inputmode="numeric" min="0" placeholder="楼号，回车跳转" aria-label="输入楼号跳转" enterkeyhint="go">
                </form>
                <label class="stgal-floors-group" title="楼层分组">
                    <span class="stgal-sr">楼层分组</span>
                    <select v-model="group" data-stgal-group aria-label="楼层分组">
                        <option v-for="[key, label] in INDEX_GROUPS" :key="key" :value="key">{{ label }}</option>
                    </select>
                </label>
            </div>
            <p v-if="notice" class="stgal-floors-notice" role="status" data-stgal-index-notice>{{ notice }}</p>
            <div v-if="rows.length" ref="listEl" class="stgal-floors-list" data-stgal-floor-list @scroll.passive="onScroll">
                <div class="stgal-floors-inner" :style="{ height: `${layout.total}px` }">
                    <template v-for="item in shown" :key="item.row.kind === 'chapter' ? item.row.key : item.row.floor">
                        <button
                            v-if="item.row.kind === 'chapter'"
                            type="button"
                            class="stgal-floors-row stgal-floors-chapter"
                            :style="{ top: `${item.top}px`, height: `${ROW_HEIGHTS.chapter}px` }"
                            :data-stgal-chapter="item.row.key"
                            :aria-expanded="!collapsed.has(item.row.key)"
                            @click="toggleChapter(item.row.key)"
                        >
                            <span class="stgal-floors-chapter-name">{{ item.row.name }}</span>
                            <small>{{ item.row.count }} 楼</small>
                            <i aria-hidden="true">{{ collapsed.has(item.row.key) ? '▸' : '▾' }}</i>
                        </button>
                        <button
                            v-else
                            type="button"
                            class="stgal-floors-row stgal-floors-floor"
                            :class="[`is-${store.floorState(item.row.floor)}`, { 'is-user': floorOf.get(item.row.floor)?.isUser }]"
                            :style="{ top: `${item.top}px`, height: `${ROW_HEIGHTS.floor}px` }"
                            :data-stgal-floor-row="item.row.floor"
                            :data-state="store.floorState(item.row.floor)"
                            :aria-current="item.row.floor === selected ? 'true' : undefined"
                            @click="select(item.row.floor)"
                        >
                            <span class="stgal-floors-no">{{ item.row.floor }}</span>
                            <span class="stgal-floors-copy">
                                <span class="stgal-floors-who">
                                    <b>{{ store.floorSummary(item.row.floor).speaker || '旁白' }}</b>
                                    <small v-if="item.row.floor === currentFloor" class="stgal-floors-mark is-current">当前</small>
                                    <small v-else-if="item.row.floor === lastFloor" class="stgal-floors-mark">书签</small>
                                </span>
                                <span class="stgal-floors-text">{{ store.floorSummary(item.row.floor).text || '（空）' }}</span>
                            </span>
                            <i
                                v-if="store.floorState(item.row.floor) !== 'read'"
                                class="stgal-floors-dot"
                                :class="`is-${store.floorState(item.row.floor)}`"
                                :aria-label="STATE_LABEL[store.floorState(item.row.floor)]"
                            ></i>
                        </button>
                    </template>
                </div>
            </div>
            <p v-else class="stgal-floors-empty">没有可读的楼层</p>
        </aside>

        <div v-if="narrow" class="stgal-floors-scrim" aria-hidden="true" @click="setDrawer(false)"></div>

        <article v-if="detail" class="stgal-floors-detail" :data-stgal-recall-floor="detail.floor">
            <header class="stgal-floors-head">
                <button v-if="narrow" type="button" class="stgal-ix-chip stgal-floors-drawer-btn" data-stgal-drawer-btn :aria-expanded="drawerOpen" @click="setDrawer(!drawerOpen)">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" /></svg>楼层
                </button>
                <p class="stgal-floors-meta">
                    <span>第 {{ detail.floor }} 楼</span>
                    <span v-if="detail.place">{{ detail.place }}</span>
                    <span v-if="detail.day">{{ dayLabel(detail.day, today) }}</span>
                    <span :class="`is-${detail.state}`">{{ STATE_LABEL[detail.state] }}</span>
                </p>
                <button type="button" class="stgal-ix-chip stgal-ix-primary" data-stgal-read-floor @click="store.jumpTo(store.floorStart(detail.floor))">阅读</button>
                <button type="button" class="stgal-ix-chip" data-stgal-rewind-floor :aria-expanded="rewindOpen" title="从这一楼开一个新分支聊天，原聊天不变" @click="rewindOpen = !rewindOpen">重来</button>
            </header>
            <RewindConfirm v-if="rewindOpen" :store="store" :target="store.floorRewindTarget(detail.floor)" @done="rewindOpen = false" />
            <ol v-if="detail.lines.length" ref="recallEl" class="stgal-recall" aria-label="回想" data-stgal-recall>
                <li v-for="line in detail.lines" :key="line.index">
                    <button
                        type="button"
                        class="stgal-recall-line"
                        :class="{ 'is-unread': !pageRead(detail.floor, line.page), 'is-narration': !line.label }"
                        :data-stgal-line="line.page"
                        :aria-current="line.page === currentPage ? 'true' : undefined"
                        @click="store.jumpTo(line.index)"
                    >
                        <b v-if="line.label" class="stgal-recall-name">{{ line.label }}</b>
                        <span class="stgal-recall-text">{{ line.text }}</span>
                    </button>
                </li>
            </ol>
            <p v-else class="stgal-floors-empty">这楼没有可读的文字</p>
            <footer class="stgal-floors-nav">
                <button type="button" class="stgal-ix-chip" data-stgal-step="-1" :disabled="detail.pos <= 0" @click="step(-1)">← 上一楼</button>
                <span>{{ detail.pos + 1 }} / {{ floors.length }}</span>
                <button type="button" class="stgal-ix-chip" data-stgal-step="1" :disabled="detail.pos >= floors.length - 1" @click="step(1)">下一楼 →</button>
            </footer>
        </article>
        <div v-else class="stgal-floors-detail stgal-floors-overview">
            <button v-if="narrow" type="button" class="stgal-ix-chip stgal-floors-drawer-btn" data-stgal-drawer-btn @click="setDrawer(true)">楼层</button>
            <p class="stgal-floors-meta">阅读进度</p>
            <h3>{{ readCount }} / {{ floors.length }} 楼</h3>
            <p>在左边选一楼，看开头再决定从哪读</p>
        </div>
    </div>
</template>
