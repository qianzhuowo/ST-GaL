<script setup lang="ts">
// 麻将卡片：[igs-mahjong:对手A|对手B|对手C]。三布局共用；状态与「开局」入口来自可选模块 11（mahjong-hook）。
import { computed } from 'vue';
import type { MahjongEvent } from '@/stage/events';
import { mahjongProvider, mahjongRevision } from '@/state/mahjong-hook';

const props = defineProps<{ mahjong: MahjongEvent; floor: number; variant: 'stage' | 'inline' }>();

const state = computed(() => {
    void mahjongRevision.value;
    return mahjongProvider.value?.status(props.floor) ?? null;
});
const BUTTON: Record<string, string> = { new: '开局', playing: '继续牌局', pending: '查看结果', stale: '重新开局' };
const button = computed(() => (state.value && state.value.phase !== 'settled' ? BUTTON[state.value.phase] : ''));
const who = computed(() => props.mahjong.opponents.join('、') || '三位对手');

function open(): void {
    mahjongProvider.value?.open(props.floor, props.mahjong);
}
</script>

<template>
    <div class="stgal-challenge-card stgal-mahjong-card" :class="`stgal-challenge-card-${variant}`" data-stgal-mahjong :data-phase="state?.phase ?? 'off'">
        <div class="stgal-challenge-icon">🀄</div>
        <div class="stgal-challenge-info">
            <div class="stgal-challenge-title">立直麻将 · 东风战</div>
            <div class="stgal-challenge-meta"><span>对手：{{ who }}</span></div>
            <div v-if="state?.phase === 'settled'" class="stgal-challenge-outcome" data-stgal-mahjong-outcome>结果：{{ state.note }}</div>
            <div v-else-if="state?.phase === 'pending'" class="stgal-challenge-outcome">已打完（{{ state.note }}），结果会随下一条消息发出</div>
            <div v-else-if="state?.phase === 'playing' && state.note" class="stgal-challenge-outcome">{{ state.note }}</div>
            <div v-else-if="state?.phase === 'stale'" class="stgal-challenge-outcome">扩展更新后这局无法继续，只能重开</div>
            <button v-if="button" type="button" class="stgal-challenge-go" data-stgal-mahjong-go @click.stop="open">{{ button }}</button>
        </div>
    </div>
</template>
