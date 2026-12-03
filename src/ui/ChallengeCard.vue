<script setup lang="ts">
// 日常挑战卡片：[igs-challenge:事件|领域|难度]。三布局共用；状态与「应战」入口来自可选模块 10（challenge-hook）。
import { computed } from 'vue';
import type { ChallengeEvent } from '@/stage/events';
import { challengeProvider, challengeRevision } from '@/state/challenge-hook';

const props = defineProps<{ challenge: ChallengeEvent; floor: number; variant: 'stage' | 'inline' }>();

const state = computed(() => {
    void challengeRevision.value;
    return challengeProvider.value?.status(props.floor, props.challenge) ?? null;
});

const BUTTON: Record<string, string> = { new: '应战', playing: '继续挑战', pending: '查看结果', stale: '重新挑战' };
const button = computed(() => (state.value && state.value.phase !== 'settled' ? BUTTON[state.value.phase] : ''));

function open(): void {
    challengeProvider.value?.open(props.floor, props.challenge);
}
</script>

<template>
    <div class="stgal-challenge-card" :class="`stgal-challenge-card-${variant}`" :data-stgal-challenge="challenge.event" :data-phase="state?.phase ?? 'off'">
        <div class="stgal-challenge-icon">⚔</div>
        <div class="stgal-challenge-info">
            <div class="stgal-challenge-title">挑战 <b>{{ challenge.event }}</b></div>
            <div class="stgal-challenge-meta">
                <span v-if="challenge.domain">{{ challenge.domain }}</span>
                <span v-if="challenge.difficulty">难度：{{ challenge.difficulty }}</span>
            </div>
            <div v-if="state?.phase === 'settled'" class="stgal-challenge-outcome" data-stgal-challenge-outcome>结果：{{ state.outcome }}</div>
            <div v-else-if="state?.phase === 'pending'" class="stgal-challenge-outcome">已打完（{{ state.outcome }}），结果会随下一条消息发出</div>
            <div v-else-if="state?.phase === 'stale'" class="stgal-challenge-outcome">扩展更新后这局无法继续，只能重打</div>
            <button v-if="button" type="button" class="stgal-challenge-go" data-stgal-challenge-go @click.stop="open">{{ button }}</button>
        </div>
    </div>
</template>
