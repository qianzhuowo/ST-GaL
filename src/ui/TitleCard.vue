<script setup lang="ts">
// 过场标题卡（P5 / P10）：地点 · 时间。通用外观在 main.css：深色皮肤是两端化开的纱底通栏，浅色皮肤是实底卡片，
// 古代背景是宣纸竖幅（data-stgal-ancient，不分明暗）；配色与字体取当前皮肤 palette / 名牌字体。
// 各皮肤的专属点缀写在皮肤自己的 titleCard.css 里（作用域是舞台的 data-igs-dialog-skin），这里不认皮肤名。点一下收起。
import { computed } from 'vue';
import type { TitleCard } from '@/ui/title-card';
import { getSkin } from '@/skins/catalog';
import { activeSkinId } from '@/theme/theme';

const props = defineProps<{ title: TitleCard }>();
const card = computed(() => props.title.card.value);
const tone = computed(() => getSkin(activeSkinId.value).tone);
</script>

<template>
    <div
        v-if="card"
        :key="card.id"
        class="stgal-title-card"
        role="status"
        aria-live="polite"
        :data-igs-tone="card.ancient ? undefined : tone"
        :data-stgal-ancient="card.ancient || undefined"
        :data-igs-seal="card.seal"
        :style="{ '--stgal-title-ms': `${card.ms}ms` }"
        @click.stop="title.dismiss()"
    >
        <div v-if="card.main" class="stgal-title-main">{{ card.main }}</div>
        <div v-if="card.sub" class="stgal-title-sub">{{ card.sub }}</div>
    </div>
</template>
