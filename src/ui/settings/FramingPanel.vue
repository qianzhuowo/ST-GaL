<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import type { ReaderStore } from '@/ui/reader-store';
import { saveAuthorFrame } from '@/assets/store';
import { outfitKey, normalizeAuthor, normalizeEdges, normalizePlayer, type AuthorFrame } from '@/stage/framing';
import { stageVersion } from './state';
import FrameEditor from './FrameEditor.vue';

const { store, settings, host } = defineProps<{ store: ReaderStore; settings: StGalSettings; host: Host }>();
const groups = computed(store.assets.spriteGroups);
const selected = ref('');
const mood = ref('');
const group = computed(() => groups.value.find(g => g.id === selected.value) ?? groups.value[0]);
const separate = ref(false);
const variantKey = computed(() => group.value ? outfitKey(group.value.character, group.value.outfit, mood.value) : '');
const baseUrl = computed(() => separate.value ? url.value : group.value && store.assets.urlOf(group.value.pack, group.value.base).url);
const url = computed(() => {
    const g = group.value;
    return g && store.assets.urlOf(g.pack, g.slots[mood.value] || g.base).url;
});
const author = ref(normalizeAuthor(null));
const player = ref(normalizePlayer());
const edges = ref(normalizeEdges());
const message = ref('');
const saving = ref(false);
const previous = ref<AuthorFrame>();
function load() {
    const g = group.value;
    if (!g) return;
    loadAuthor();
    player.value = normalizePlayer(settings.reader.frames[g.id]);
    edges.value = normalizeEdges(settings.reader.edges);
    message.value = '';
}
function loadAuthor() {
    const g = group.value;
    if (!g) return;
    message.value = '';
    const variant = g.pack.library.frames?.[variantKey.value];
    separate.value = !!variant;
    previous.value = variant ?? g.pack.library.frames?.[g.key];
    author.value = normalizeAuthor(previous.value);
}
watch(mood, () => {
    if (separate.value || group.value?.pack.library.frames?.[variantKey.value]) loadAuthor();
});
watch(() => group.value?.id, id => {
    if (!id) return;
    selected.value = id;
    mood.value = Object.keys(group.value!.slots).find(k => group.value!.slots[k] === group.value!.base) ?? '';
    load();
}, { immediate: true });
async function save() {
    const g = group.value;
    if (!g || saving.value) return;
    saving.value = true;
    const key = separate.value ? variantKey.value : g.key;
    const next = normalizeAuthor(author.value);
    const calibration = normalizePlayer(player.value);
    const edge = normalizeEdges(edges.value);
    try {
        if ((separate.value && !previous.value) || JSON.stringify(normalizeAuthor(previous.value)) !== JSON.stringify(next)) {
            await saveAuthorFrame(g.pack, key, previous.value, next);
            previous.value = next;
        }
        settings.reader.frames[g.id] = calibration;
        settings.reader.edges = edge;
        saveSettings(host);
        stageVersion.value++;
        message.value = '已保存';
    } catch (error) {
        message.value = String(error);
    } finally { saving.value = false; }
}
async function inherit() {
    if (!group.value || saving.value) return;
    saving.value = true;
    try {
        if (previous.value) await saveAuthorFrame(group.value.pack, variantKey.value, previous.value, undefined);
        loadAuthor();
        message.value = '已恢复跟随造型';
    } catch (error) { message.value = String(error); }
    finally { saving.value = false; }
}
function detach() {
    previous.value = undefined;
    separate.value = true;
    message.value = '仅为此差分编辑作者标记。玩家校准仍由同造型共用。';
}
</script>
<template>
    <div class="frame-panel">
        <p v-if="!group">当前聊天没有可用立绘。请先在「素材」导入图包，或使用立绘工坊。</p>
        <template v-else>
            <div class="frame-actions">
                <select v-model="selected" aria-label="图包人物与造型" :disabled="saving">
                    <option v-for="g in groups" :key="g.id" :value="g.id">{{ g.pack.characterName }} · {{ g.character }} / {{ g.outfit || '原装' }}</option>
                </select>
                <select v-model="mood" :disabled="saving" aria-label="预览差分">
                    <option v-for="(_, name) in group.slots" :key="name" :value="name">{{ name || '默认' }}</option>
                </select>
                <button v-if="separate" type="button" :disabled="saving" @click="inherit">{{ previous ? '删除独立标记并跟随造型' : '取消独立框选' }}</button>
                <button v-else type="button" :disabled="saving" @click="detach">此差分单独框选</button>
            </div>
            <p>{{ separate ? '独立差分' : '造型共用' }} · 切换前请先保存。框选写入本地图包，校准仅自己可见。</p>
            <FrameEditor v-if="url && baseUrl" :key="group.id" :url="url" :base-url="baseUrl" :author="author" :player="player" :edges="edges" />
            <p v-else>正在读取图包，请确认基准图和差分文件可用。</p>
            <footer class="frame-save">
                <span role="status">{{ message }}</span>
                <button type="button" :disabled="saving" @click="load">撤销修改</button>
                <button class="primary" type="button" :disabled="saving || !url" @click="save">保存取景</button>
            </footer>
        </template>
    </div>
</template>
<style scoped>
.frame-actions, .frame-save { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
.frame-actions :deep(.stgal-select-btn) { flex: 1 1 6em; min-width: 0; }
.frame-actions :deep(.stgal-select-btn:first-of-type) { flex-grow: 3; }
.frame-panel button { max-width:100%; font:inherit; padding:7px 12px; border-radius:8px; color:inherit; background:transparent; border:1px solid var(--ix-line); cursor:pointer; }
.frame-panel button:hover { border-color:var(--ix-accent); }
.frame-panel p { font-size:.92em; line-height:1.55; margin: 10px 0 14px; opacity:.84; }
.frame-save {
    position: sticky; bottom: 0; z-index: 3; margin-top: 12px; padding: 10px 0;
    background: linear-gradient(var(--ix-plate), var(--ix-plate)), var(--stgal-bg);
    border-top: 1px solid var(--ix-line);
}
.frame-save span { flex:1; min-width:0; font-size:12px; }
.frame-save .primary { background: var(--ix-ink); color: var(--stgal-bg); font-weight: 650; }
@container (max-width: 530px) {
    .frame-actions > button { flex: 1 0 100%; }
    .frame-save span:not(:empty) { flex-basis:100%; }
    .frame-save button { flex:auto; }
}
</style>
