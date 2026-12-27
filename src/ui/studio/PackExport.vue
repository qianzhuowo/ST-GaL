<script setup lang="ts">
import { onBeforeUnmount, ref, shallowRef, watch } from 'vue';
import { getPack } from '@/assets/store';
import { preparePackExport } from '@/assets/pack-export';
import { download } from '@/modules/gallery/actions';

const props = defineProps<{ card: string }>();
const summary = shallowRef<Awaited<ReturnType<typeof preparePackExport>>['summary']>();
const message = ref('');
const busy = ref(false);
let revision = 0;
const size = (n: number) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KiB` : `${(n / 1048576).toFixed(2)} MiB`;

async function refresh(save = false) {
    const current = ++revision;
    const card = props.card;
    summary.value = undefined;
    busy.value = true;
    message.value = '正在检查已保存素材…';
    try {
        const pack = card && await getPack(card);
        if (revision !== current) return;
        if (!pack) {
            message.value = card ? '当前卡还没有图包，请先保存素材。' : '请先打开角色聊天。';
            return;
        }
        const prepared = await preparePackExport(pack);
        if (revision !== current) return;
        summary.value = prepared.summary;
        message.value = '';
        if (!save || prepared.summary.errors.length) return;
        message.value = '正在打包…';
        const bytes = await prepared.zip();
        if (revision !== current) return;
        download(new Blob([bytes as BlobPart], { type: 'application/zip' }), `st-gal-${card.replace(/[\\/:*?"<>|]/g, '_')}.zip`);
        message.value = `已请求保存 ZIP（${size(bytes.length)}）`;
    } catch (error) {
        if (revision === current) message.value = error instanceof Error ? error.message : String(error);
    } finally {
        if (revision === current) busy.value = false;
    }
}
watch(() => props.card, () => refresh(), { immediate: true });
onBeforeUnmount(() => { revision++; });
</script>

<template>
    <section class="stgal-pack-export">
        <div class="stgal-studio-row">
            <strong>图包检查</strong>
            <button type="button" :disabled="busy || !card" @click="refresh()">刷新检查</button>
            <button class="primary" type="button" :disabled="busy || !card || !summary || !!summary.errors.length" @click="refresh(true)">导出正式 ZIP</button>
        </div>
        <small>导出时重读已保存图包，保留作者取景，不含个人设置、草稿、编辑源图或未引用图。</small>
        <div role="status">{{ message }}</div>
        <template v-if="summary">
            <div class="metrics"><span>本地图片<strong>{{ size(summary.storedBytes) }}</strong></span><span>引用文件<strong>{{ summary.images }} 张</strong></span><span>导出内容<strong>{{ size(summary.bytes) }}</strong></span></div>
            <b :class="{ invalid:summary.errors.length }">{{ summary.errors.length ? '请修复以下问题后刷新检查' : '引用检查通过，可以导出' }}</b>
            <details v-if="summary.errors.length" open>
                <summary>无法导出 · {{ summary.errors.length }} 处无效引用或容量问题</summary>
                <div v-for="item in summary.errors" :key="item">{{ item }}</div>
            </details>
            <details v-if="summary.external.length">
                <summary>{{ summary.external.length }} 处外部路径只保留地址，未联网验证</summary>
                <div v-for="item in summary.external" :key="item">{{ item }}</div>
            </details>
            <details v-if="summary.missing.length">
                <summary>{{ summary.missing.length }} 套造型缺少工坊常用差分（不影响导出）</summary>
                <div v-for="item in summary.missing" :key="item">{{ item }}</div>
            </details>
        </template>
    </section>
</template>

<style scoped>
.metrics {display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px}
.metrics span,details {padding:14px;background:var(--studio-panel);border-radius:10px}
.metrics strong{display:block;font-size:1.35em;color:var(--studio-accent)}
.invalid {color:#ffaf96}
.stgal-pack-export > div > strong {margin-right:auto;font-size:1.15em}
.stgal-pack-export { width:min(100%,850px);align-self:center;display:grid;gap:1rem; overflow-wrap: anywhere; min-width: 0; }
summary { cursor: pointer; }
small { opacity: .8; }
</style>
