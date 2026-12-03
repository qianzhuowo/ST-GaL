<script setup lang="ts">
// 物品获得卡片：[igs-item:名称|数量|说明]。三布局共用；物品图来自可选模块「物品」（item-hook）。
import { computed, ref } from 'vue';
import type { ItemEvent } from '@/stage/events';
import { itemDrawer, itemImages } from '@/state/item-hook';

const props = defineProps<{ item: ItemEvent; variant: 'stage' | 'inline' }>();
const busy = ref(false);
const failure = ref('');

const url = computed(() => {
    void itemImages.value;
    return itemDrawer.value?.url(props.item.name) ?? null;
});
const canDraw = computed(() => Boolean(itemDrawer.value) && !itemImages.value[props.item.name]);

async function draw(): Promise<void> {
    if (!itemDrawer.value || busy.value) return;
    busy.value = true;
    failure.value = '';
    try {
        await itemDrawer.value.draw(props.item.name, props.item.note);
    } catch (error) {
        failure.value = (error as Error)?.message ?? String(error);
    } finally {
        busy.value = false;
    }
}
</script>

<template>
    <div class="stgal-item-card" :class="`stgal-item-card-${variant}`" :data-stgal-item="item.name">
        <div class="stgal-item-icon">
            <img v-if="url" :src="url" alt="" draggable="false">
            <span v-else>🎁</span>
        </div>
        <div class="stgal-item-info">
            <div class="stgal-item-title">获得 <b>{{ item.name }}</b> <span v-if="item.count > 1">×{{ item.count }}</span></div>
            <div v-if="item.note" class="stgal-item-note">{{ item.note }}</div>
            <button v-if="canDraw" type="button" class="stgal-item-draw" :disabled="busy" data-stgal-item-draw @click.stop="draw">{{ busy ? '正在画…' : '画物品图' }}</button>
            <div v-if="failure" class="stgal-item-error">出图失败：{{ failure }}</div>
        </div>
    </div>
</template>
