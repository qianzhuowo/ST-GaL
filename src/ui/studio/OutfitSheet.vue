<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue';
import { decodeSprite } from '@/studio/import-image';
import FrameEditor from '@/ui/settings/FrameEditor.vue';
import { createAssetLibrary, spriteBase } from '@/assets/library';
import { getPack, saveAuthorFrame, upsertPackSprites, type StoredPack } from '@/assets/store';
import { normalizeAuthor, normalizeEdges, normalizePlayer, outfitKey, playerKey } from '@/stage/framing';
import type { StGalSettings } from '@/host/settings';

const props = defineProps<{ card: string; name: string; outfit: string; pack: StoredPack | null; reader?: StGalSettings['reader'] }>();
const emit = defineEmits<{ close: []; updated: [pack: StoredPack] }>();
const assets = createAssetLibrary();
const slots = computed(() => (props.outfit ? props.pack?.library.characterOutfits[props.name]?.[props.outfit]?.moods : props.pack?.library.characters[props.name]) ?? {});
const base = computed(() => spriteBase(slots.value));
const group = outfitKey(props.name, props.outfit);
const selected = ref(Object.keys(slots.value).find(k => slots.value[k] === base.value) ?? '');
const current = computed(() => slots.value[selected.value]);
const message = ref('');
const busy = ref(false);
const batch = ref<{ file: File; url: string; mood: string }[]>([]);
const editing = shallowRef<{ key: string; url: string; baseUrl: string }>();
const author = ref(normalizeAuthor(null));
const player = normalizePlayer(props.reader?.frames[playerKey(props.card, group)]);
const edges = normalizeEdges(props.reader?.edges);
function url(image?: string) { return image && props.pack ? assets.urlOf(props.pack, image).url ?? '' : ''; }
function clear() { batch.value.forEach(item => URL.revokeObjectURL(item.url)); batch.value = []; }
onBeforeUnmount(() => { clear(); assets.dispose(); });
function canLeave() { return !busy.value && ((!batch.value.length && !editing.value) || confirm('放弃尚未写入的批量候选或取景？')); }
defineExpose({ canLeave });
function remove(index: number) {
    const [item] = batch.value.splice(index, 1);
    if (item) URL.revokeObjectURL(item.url);
}
function choose(e: Event) {
    const input = e.target as HTMLInputElement;
    for (const file of Array.from(input.files ?? [])) {
        batch.value.push({ file, url: URL.createObjectURL(file), mood: file.name.replace(/\.[^.]+$/, '').trim() });
    }
    input.value = '';
}
async function run(action: () => Promise<void>) {
    if (busy.value) return;
    message.value = ''; busy.value = true;
    try { await action(); } catch (error) { message.value = String(error); } finally { busy.value = false; }
}
function commit() {
    const names = batch.value.map(item => item.mood.trim());
    if (names.some(m => !m) || new Set(names).size !== names.length) { message.value = '表情名不能为空或重复'; return; }
    const overlap = names.filter(m => Object.hasOwn(slots.value, m));
    if (overlap.length && !confirm(`将替换：${overlap.join('、')}。继续？`)) return;
    void run(async () => {
        const sprites = [];
        for (const { file, mood } of batch.value) {
            (await decodeSprite(file)).close();
            sprites.push({ mood, blob: file, edit: { source: file, strokes: [], cutout: false, expectedRef: Object.hasOwn(slots.value,mood) ? slots.value[mood]! : null } });
        }
        const pack = await upsertPackSprites(props.card, props.name, sprites, props.outfit);
        emit('updated', pack); selected.value = names[0]!; clear(); message.value = `已导入 ${names.length} 张差分`;
    });
}
function makeDefault() {
    if (!current.value || !confirm(`将「${selected.value}」设为本造型默认图？原表情仍保留。`)) return;
    void run(async () => {
        const pack = await upsertPackSprites(props.card, props.name, [], props.outfit, { ref: current.value!, previous: slots.value['默认'] });
        emit('updated', pack); message.value = '已更新默认图';
    });
}
function start(separate: boolean) {
    const key = separate ? outfitKey(props.name, props.outfit, selected.value) : group;
    const frames = props.pack?.library.frames;
    author.value = normalizeAuthor(frames?.[key] ?? frames?.[group]);
    editing.value = { key, url: url(current.value), baseUrl: url(separate ? current.value : base.value) };
}
function saveFrame() {
    void run(async () => {
        const pack = props.pack!, key = editing.value!.key;
        await saveAuthorFrame(pack, key, pack.library.frames?.[key], normalizeAuthor(author.value));
        const updated = await getPack(props.card);
        if (updated) emit('updated', updated);
        editing.value = undefined; message.value = '作者取景已保存';
    });
}
</script>
<template>
    <div class="sheet" :inert="busy">
        <header><strong>{{ name }} · {{ outfit || '原装' }}</strong><button type="button" @click="canLeave() && emit('close')">返回修图</button></header>
        <small role="status">{{ message }}</small>
        <template v-if="editing">
            <header><b>{{ editing.key === group ? '造型共用取景' : `单独取景 · ${selected}` }}</b><button type="button" @click="editing = undefined">取消框选</button><button class="primary" type="button" @click="saveFrame">保存作者取景</button></header>
            <FrameEditor :url="editing.url" :base-url="editing.baseUrl" :author="author" :player="player" :edges="edges" author-only />
        </template>
        <template v-else>
            <label>批量导入 · 文件名作为表情，可修改 <input type="file" multiple accept="image/png,image/webp,image/jpeg" @change="choose"></label>
            <div v-if="batch.length" class="tiles">
                <div v-for="(item,index) in batch" :key="item.url"><img :src="item.url" alt="待导入"><input v-model.trim="item.mood" aria-label="表情名"><button type="button" @click="remove(index)">移除</button></div>
            </div>
            <header v-if="batch.length"><button type="button" @click="clear">清空候选</button><button class="primary" type="button" @click="commit">确认导入 {{ batch.length }} 张</button></header>
            <p v-if="Object.keys(slots).length">选择下方差分，与基准图对齐检查</p>
            <div class="tiles">
                <button v-for="(image, key) in slots" :key="key" type="button" :aria-pressed="selected === key" @click="selected = String(key)"><img :src="url(image) || undefined" alt="">{{ key }}</button>
            </div>
            <template v-if="current">
                <header><button type="button" :disabled="slots['默认'] === current" @click="makeDefault">设为默认</button><button type="button" :disabled="!url(base) || !url(current)" @click="start(false)">造型框选</button><button type="button" :disabled="!url(current)" @click="start(true)">此差分单独框选</button></header>
                <div class="comparison"><figure v-for="(image,i) in [base,current]" :key="i"><figcaption>{{ i ? selected : '基准图' }}</figcaption><img :src="url(image) || undefined" alt=""></figure></div>
            </template>
        </template>
    </div>
</template>
<style scoped>
.tiles > div {padding:6px;background:var(--studio-panel);border-radius:9px}
.tiles > div button{width:100%;margin-top:4px}
.sheet>header:first-child{position:sticky;top:0;background:#191b22;z-index:2;padding:6px 0;border-bottom:1px solid var(--studio-line)}
.sheet{min-height:0;overflow:auto;--ix-line:#8886;--ix-ink:currentColor;--ix-accent:#ebcc95}
header{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}strong{margin-right:auto}
button,input{font:inherit;max-width:100%;box-sizing:border-box;color:inherit;background:#8881;border:1px solid #8887;padding:6px;border-radius:6px}
button[aria-pressed=true]{border-color:#ebcc95;background:#ebcc9526}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px;margin:12px 0}.tiles>*{min-width:0;overflow-wrap:anywhere}
img{width:100%;height:86px;object-fit:contain;display:block}.comparison{display:grid;grid-template-columns:1fr 1fr;gap:6px}.comparison img{height:clamp(170px,40vh,440px);background:repeating-linear-gradient(#8886 0 1px,#8881 1px 10%)}figure{margin:0;min-width:0;text-align:center}
</style>
