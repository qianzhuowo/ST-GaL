<script setup lang="ts">
// 可选模块 5：CG 图库。按楼层浏览本聊天的 CG；查看历史版本并切换显示哪一版；删除、导出 ZIP、清理。
// 样式在 styles/main.css 的 .stgal-gallery 段（异步 chunk 的独立 CSS 宿主不会加载）。
import { computed, onMounted, ref, shallowRef } from 'vue';
import type { Host } from '@/host/context';
import { readChatState, type CgVersion, type ChatState } from '@/state/chat-state';
import { cgImageUrl } from '@/cg/service';
import { groupByFloor, CG_EXPIRE_DAYS, type CgItem } from '@/modules/gallery/model';
import { cleanupExpired, clearAll, download, exportZip, removeItems, useVersion } from '@/modules/gallery/actions';

const props = defineProps<{ host: Host }>();
const emit = defineEmits<{ close: [] }>();

const state = shallowRef<ChatState>(readChatState(props.host));
const groups = computed(() => groupByFloor(state.value));
const total = computed(() => groups.value.reduce((n, g) => n + g.items.length, 0));
const selected = ref(new Set<string>());
const detail = ref<string | null>(null);
const busy = ref(false);
const message = ref('');

const idOf = (item: CgItem) => `${item.key}#${item.slot}`;
const allItems = computed(() => groups.value.flatMap((g) => g.items));
const detailItem = computed(() => allItems.value.find((i) => idOf(i) === detail.value) ?? null);
const selectedItems = computed(() => allItems.value.filter((i) => selected.value.has(idOf(i))));

function reload(): void {
    state.value = readChatState(props.host);
    const alive = new Set(allItems.value.map(idOf));
    selected.value = new Set([...selected.value].filter((id) => alive.has(id)));
    if (detail.value && !alive.has(detail.value)) detail.value = null;
}

function toggle(item: CgItem): void {
    const next = new Set(selected.value);
    if (next.has(idOf(item))) next.delete(idOf(item));
    else next.add(idOf(item));
    selected.value = next;
}

function selectAll(): void {
    selected.value = selected.value.size === total.value ? new Set() : new Set(allItems.value.map(idOf));
}

async function run(task: () => Promise<string>): Promise<void> {
    if (busy.value) return;
    busy.value = true;
    message.value = '';
    try {
        message.value = await task();
    } catch (error) {
        message.value = `失败：${(error as Error)?.message ?? error}`;
    } finally {
        busy.value = false;
        reload();
    }
}

const onUse = (item: CgItem, v: CgVersion) => run(async () => {
    await useVersion(props.host, item, v.imageId);
    return '已切换显示的版本';
});

const onRemove = (items: CgItem[]) => {
    if (!items.length || !confirm(`删除 ${items.length} 个插图位（含历史版本）？此操作不可撤销。`)) return;
    void run(async () => `已删除 ${await removeItems(props.host, items)} 个插图位`);
};

const onExport = () => run(async () => {
    const { blob, files } = await exportZip(selectedItems.value);
    download(blob, `st-gal-cg-${new Date().toISOString().slice(0, 10)}.zip`);
    return `已导出 ${files} 张图片`;
});

const onCleanup = () => run(async () => `已清理 ${await cleanupExpired(props.host)} 张过期图片`);

const onClear = () => {
    if (!confirm('清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。')) return;
    void run(async () => `已清空 ${await clearAll(props.host)} 张图片`);
};

const fmtTime = (t: number) => (t ? new Date(t).toLocaleString() : '');

onMounted(() => {
    // 打开时顺带执行一次自动清理（只清理过期且未被使用的图）
    void cleanupExpired(props.host).then((n) => {
        if (n) message.value = `已自动清理 ${n} 张过期图片`;
        reload();
    }).catch(() => {});
});
</script>

<template>
    <div class="stgal-gallery-overlay" role="dialog" aria-label="CG 图库" data-stgal-gallery @keydown.esc="emit('close')">
        <div class="stgal-gallery">
            <header class="stgal-gallery-bar">
                <b>CG 图库</b>
                <span class="stgal-gallery-count" data-stgal-gallery-count>{{ total }} 个插图位</span>
                <span class="stgal-gallery-spacer"></span>
                <button type="button" class="menu_button" :disabled="!total" data-stgal-gallery-act="select-all" @click="selectAll">{{ selected.size === total && total ? '取消全选' : '全选' }}</button>
                <button type="button" class="menu_button" :disabled="busy || !selected.size" data-stgal-gallery-act="export" @click="onExport">导出所选 ZIP</button>
                <button type="button" class="menu_button" :disabled="busy || !selected.size" data-stgal-gallery-act="remove" @click="onRemove(selectedItems)">删除所选</button>
                <button type="button" class="menu_button" :disabled="busy" :title="`清理已删楼层上、且超过 ${CG_EXPIRE_DAYS} 天的 CG，以及没被使用的旧图`" data-stgal-gallery-act="cleanup" @click="onCleanup">清理过期</button>
                <button type="button" class="menu_button" :disabled="busy" data-stgal-gallery-act="clear" @click="onClear">清空全部</button>
                <button type="button" class="stgal-gallery-close" aria-label="关闭" @click="emit('close')">×</button>
            </header>
            <div v-if="message" class="stgal-gallery-msg" data-stgal-gallery-msg>{{ message }}</div>

            <main v-if="!detailItem" class="stgal-gallery-body">
                <div v-if="!total" class="stgal-gallery-empty">本聊天还没有 CG。</div>
                <section v-for="g in groups" :key="g.floor" class="stgal-gallery-group">
                    <h4>第 {{ g.floor + 1 }} 楼</h4>
                    <div class="stgal-gallery-grid">
                        <figure
                            v-for="item in g.items"
                            :key="idOf(item)"
                            class="stgal-gallery-card"
                            :class="{ 'stgal-gallery-card-selected': selected.has(idOf(item)) }"
                            :data-stgal-gallery-item="idOf(item)"
                        >
                            <img v-if="cgImageUrl(item.entry.imageId)" :src="cgImageUrl(item.entry.imageId)!" alt="" loading="lazy" @click="detail = idOf(item)">
                            <div v-else class="stgal-gallery-missing" @click="detail = idOf(item)">图片不在本地</div>
                            <figcaption>
                                <label><input type="checkbox" :checked="selected.has(idOf(item))" @change="toggle(item)"> 回复 {{ item.swipeId + 1 }} · 插图 {{ item.slot }}</label>
                                <small v-if="item.entry.history.length">{{ item.entry.history.length + 1 }} 个版本</small>
                            </figcaption>
                        </figure>
                    </div>
                </section>
            </main>

            <main v-else class="stgal-gallery-body stgal-gallery-detail" data-stgal-gallery-detail>
                <div class="stgal-gallery-detail-head">
                    <button type="button" class="menu_button" @click="detail = null">← 返回</button>
                    <span>第 {{ detailItem.floor + 1 }} 楼 · 回复 {{ detailItem.swipeId + 1 }} · 插图 {{ detailItem.slot }}</span>
                    <button type="button" class="menu_button" :disabled="busy" @click="onRemove([detailItem])">删除此插图位</button>
                </div>
                <img v-if="cgImageUrl(detailItem.entry.imageId)" class="stgal-gallery-large" :src="cgImageUrl(detailItem.entry.imageId)!" alt="">
                <p class="stgal-gallery-prompt"><b>提示词</b> {{ detailItem.entry.prompt }}<br><small>种子 {{ detailItem.entry.seed }} · {{ detailItem.entry.width }}×{{ detailItem.entry.height }} · {{ fmtTime(detailItem.entry.createdAt) }}</small></p>
                <template v-if="detailItem.entry.history.length">
                    <h4>历史版本</h4>
                    <div class="stgal-gallery-grid">
                        <figure v-for="v in detailItem.entry.history" :key="v.imageId" class="stgal-gallery-card" :data-stgal-gallery-version="v.imageId">
                            <img v-if="cgImageUrl(v.imageId)" :src="cgImageUrl(v.imageId)!" alt="" loading="lazy">
                            <div v-else class="stgal-gallery-missing">图片不在本地</div>
                            <figcaption>
                                <small>{{ fmtTime(v.createdAt) }}</small>
                                <button type="button" class="menu_button" :disabled="busy" data-stgal-gallery-act="use" @click="onUse(detailItem, v)">使用此图</button>
                            </figcaption>
                        </figure>
                    </div>
                </template>
            </main>
        </div>
    </div>
</template>
