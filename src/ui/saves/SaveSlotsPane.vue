<script setup lang="ts">
// 存档页内容：左栏快速存档 + 存到新档位（x/10）+ 档位列表；右栏大缩略图、位置、地点、时间与 阅读 / 改名 / 覆盖 / 删除。
// 移植自旧版 turn-index-panel.js 的 slotsHtml（「存档」页签）。只是内容，外壳是目录浮层（ui/index/IndexPanel.vue）。
// 「重来」（从存档处分支新聊天，L6）在右栏操作里，确认条与楼层页共用 RewindConfirm。
import { computed, nextTick, ref, watch } from 'vue';
import { slotLabel, type ReaderStore } from '@/ui/reader-store';
import { QUICK_SLOT_KEY, SAVE_SLOT_LIMIT, type SaveSlot } from '@/reading/progress';
import RewindConfirm from '@/ui/index/RewindConfirm.vue';

const props = defineProps<{ store: ReaderStore }>();

interface Entry extends SaveSlot {
    isQuick: boolean;
}

const entries = computed<Entry[]>(() => {
    const quick = props.store.quickSlot.value;
    return [
        ...(quick ? [{ ...quick, isQuick: true }] : []),
        ...props.store.saveSlots.value.map((s) => ({ ...s, isQuick: false })),
    ];
});
const slotCount = computed(() => props.store.saveSlots.value.length);
const full = computed(() => slotCount.value >= SAVE_SLOT_LIMIT);
const canSave = computed(() => Boolean(props.store.position.value));

const selected = ref('');
const chosen = computed(() => entries.value.find((e) => e.key === selected.value) ?? null);
// 选中的档被删了（或别处合并后没了）就取消选中
watch(entries, (list) => { if (selected.value && !list.some((e) => e.key === selected.value)) selected.value = ''; });

/** 改名 / 覆盖 / 删除的就地确认状态（不用 window.confirm：手机上也一致） */
const confirming = ref<'' | 'overwrite' | 'delete' | 'rewind'>('');
const renaming = ref(false);
const draft = ref('');
const renameInput = ref<HTMLInputElement | null>(null);
watch(selected, () => { confirming.value = ''; renaming.value = false; });

function titleOf(slot: Entry): string {
    if (slot.name) return slot.name;
    return slot.isQuick ? '快速存档' : slotLabel(slot);
}

const pad = (n: number) => String(n).padStart(2, '0');
function timeOf(at: number): string {
    if (!at) return '';
    const d = new Date(at);
    const md = `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    return d.getFullYear() === new Date().getFullYear() ? md : `${d.getFullYear()}-${md}`;
}

/** 点列表项只选中（再点一次不取消：手机上误触不会把详情收掉） */
function select(key: string): void {
    selected.value = key;
}

function quickSave(): void {
    const slot = props.store.quickSave();
    if (slot) selected.value = QUICK_SLOT_KEY;
}

function saveNew(): void {
    const slot = props.store.saveToSlot();
    if (slot) selected.value = slot.key;
}

function read(slot: Entry): void {
    props.store.loadSlot(slot);
}

async function startRename(slot: Entry): Promise<void> {
    confirming.value = '';
    draft.value = slot.name || titleOf(slot);
    renaming.value = true;
    await nextTick();
    renameInput.value?.focus();
    renameInput.value?.select();
}

function commitRename(slot: Entry): void {
    if (!renaming.value) return;
    props.store.renameSlot(slot.key, draft.value === slotLabel(slot) ? '' : draft.value);
    renaming.value = false;
}

function onRenameKey(event: KeyboardEvent, slot: Entry): void {
    // 目录的 Esc 关闭在 ReaderShell 的 keydown 上：改名时 Esc 只取消改名
    if (event.key === 'Escape') { event.stopPropagation(); renaming.value = false; }
    else if (event.key === 'Enter') { event.preventDefault(); commitRename(slot); }
}

function confirmAction(slot: Entry): void {
    if (confirming.value === 'overwrite') {
        const saved = slot.isQuick ? props.store.quickSave() : props.store.saveToSlot(slot.key);
        if (saved) selected.value = saved.key;
    } else if (confirming.value === 'delete') {
        props.store.removeSlot(slot.key);
    }
    confirming.value = '';
}
</script>

<template>
    <div class="stgal-saves" data-stgal-saves>
        <aside class="stgal-saves-side">
            <div class="stgal-saves-tools" role="group" aria-label="存档">
                <button type="button" class="stgal-saves-chip" data-stgal-save="quick" :disabled="!canSave" @click="quickSave">快速存档</button>
                <button type="button" class="stgal-saves-chip" data-stgal-save="new" :disabled="!canSave || full" :title="full ? '档位已满，请覆盖或删除旧档' : ''" @click="saveNew">
                    存到新档位<small data-stgal-save-count>{{ slotCount }}/{{ SAVE_SLOT_LIMIT }}</small>
                </button>
            </div>
            <ol v-if="entries.length" class="stgal-saves-list" aria-label="存档列表">
                <li v-for="slot in entries" :key="slot.key">
                    <button
                        type="button"
                        class="stgal-saves-item"
                        :data-stgal-slot="slot.key"
                        :aria-current="slot.key === selected ? 'true' : undefined"
                        @click="select(slot.key)"
                    >
                        <img v-if="store.thumbUrl(slot.thumb)" class="stgal-saves-thumb" :src="store.thumbUrl(slot.thumb)!" alt="" decoding="async" loading="lazy">
                        <span v-else class="stgal-saves-thumb stgal-saves-blank" aria-hidden="true"></span>
                        <span class="stgal-saves-copy">
                            <strong><i v-if="slot.isQuick" class="stgal-saves-tag">快速</i>{{ titleOf(slot) }}</strong>
                            <small>{{ slotLabel(slot) }} · {{ timeOf(slot.at) }}</small>
                        </span>
                    </button>
                </li>
            </ol>
            <p v-else class="stgal-saves-empty">还没有存档</p>
        </aside>

        <article v-if="chosen" class="stgal-saves-detail" :data-stgal-detail="chosen.key">
            <div class="stgal-saves-hero">
                <img v-if="store.thumbUrl(chosen.thumb)" :src="store.thumbUrl(chosen.thumb)!" alt="">
                <span v-else class="stgal-saves-blank" aria-hidden="true"></span>
            </div>
            <p class="stgal-saves-meta">
                <span>{{ slotLabel(chosen) }}</span>
                <span v-if="chosen.place">{{ chosen.place }}</span>
                <span>{{ timeOf(chosen.at) }}</span>
            </p>
            <input
                v-if="renaming"
                ref="renameInput"
                v-model="draft"
                class="stgal-saves-rename text_pole"
                maxlength="40"
                aria-label="存档名"
                data-stgal-rename
                @keydown="onRenameKey($event, chosen)"
                @blur="commitRename(chosen)"
            >
            <h3 v-else class="stgal-saves-title">{{ titleOf(chosen) }}</h3>
            <p v-if="chosen.head" class="stgal-saves-head">{{ chosen.head }}</p>

            <RewindConfirm
                v-if="confirming === 'rewind'"
                :store="store"
                :target="{ floor: chosen.floor, page: chosen.page, head: chosen.head, hash: chosen.hash, swipe: chosen.swipe }"
                @done="confirming = ''"
            />
            <div v-else-if="confirming" class="stgal-saves-actions stgal-saves-confirm" role="group">
                <span>{{ confirming === 'delete' ? '删除这个存档？' : '用当前位置覆盖这个存档？' }}</span>
                <button type="button" class="stgal-saves-btn" :class="confirming === 'delete' ? 'stgal-saves-danger' : 'stgal-saves-primary'" data-stgal-act="confirm" @click="confirmAction(chosen)">
                    {{ confirming === 'delete' ? '删除' : '覆盖' }}
                </button>
                <button type="button" class="stgal-saves-btn" data-stgal-act="cancel" @click="confirming = ''">取消</button>
            </div>
            <div v-else class="stgal-saves-actions">
                <button type="button" class="stgal-saves-btn stgal-saves-primary" data-stgal-act="read" @click="read(chosen)">阅读</button>
                <button type="button" class="stgal-saves-btn" data-stgal-act="rewind" title="从这个存档开一个新分支聊天，原聊天不变" @click="confirming = 'rewind'">重来</button>
                <button type="button" class="stgal-saves-btn" data-stgal-act="rename" @click="startRename(chosen)">改名</button>
                <button type="button" class="stgal-saves-btn" data-stgal-act="overwrite" :disabled="!canSave" @click="confirming = 'overwrite'">覆盖</button>
                <button type="button" class="stgal-saves-btn stgal-saves-danger" data-stgal-act="delete" @click="confirming = 'delete'">删除</button>
            </div>
        </article>
        <div v-else class="stgal-saves-detail stgal-saves-placeholder">
            <span class="stgal-saves-blank" aria-hidden="true"></span>
            <p>{{ entries.length ? '选择一个存档查看' : '读到想留的地方，点「快速存档」或「存到新档位」' }}</p>
        </div>
    </div>
</template>
