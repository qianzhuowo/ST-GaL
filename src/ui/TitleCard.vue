<script setup lang="ts">
// 过场标题卡（P5）：地点 · 时间。配色与字体取当前皮肤（palette 的 --stgal-* 变量、名牌字体），
// 深色皮肤是两端化开的纱底通栏（旧版纱底主题），浅色皮肤是实底卡片（旧版卡片主题）。点一下收起。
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
        :data-igs-tone="tone"
        :style="{ '--stgal-title-ms': `${card.ms}ms` }"
        @click.stop="title.dismiss()"
    >
        <div v-if="card.main" class="stgal-title-main">{{ card.main }}</div>
        <div v-if="card.sub" class="stgal-title-sub">{{ card.sub }}</div>
    </div>
</template>
