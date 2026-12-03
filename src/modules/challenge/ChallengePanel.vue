<script setup lang="ts">
// 日常挑战战斗面板：只负责显示与把玩家操作交给模块（index.ts），不持有局面逻辑。
import { computed } from 'vue';
import {
    CHALLENGE_LABELS as L,
    canAfford,
    describeIntent,
    handView,
    legalActions,
    unitView,
    type BattleState,
} from '@/modules/challenge/engine';
import type { ChallengeAction, Outcome } from '@/modules/challenge/model';

const props = defineProps<{
    state: BattleState;
    outcome: Outcome | null;
    log: readonly string[];
    sent: boolean;
}>();
const emit = defineEmits<{ act: [ChallengeAction]; close: []; retry: []; send: [] }>();

const hero = computed(() => unitView(props.state.units.hero));
const foe = computed(() => unitView(props.state.units.foe));
const energy = computed(() => props.state.units.hero.energy);
const intent = computed(() => describeIntent(props.state));
const hand = computed(() => handView(props.state));
const playable = computed(() => new Set(legalActions(props.state).flatMap((a) => (a.type === 'play' ? [a.inst] : []))));
const pct = (u: { hp: number; maxHp: number }) => `${Math.max(0, Math.round((u.hp / Math.max(1, u.maxHp)) * 100))}%`;
const setup = computed(() => props.state.setup);

function play(inst: string): void {
    if (!props.outcome && playable.value.has(inst)) emit('act', { type: 'play', inst });
}
</script>

<template>
    <div class="stgal-challenge-mask" data-stgal="challenge-panel" @click.self="emit('close')">
        <div class="stgal-challenge-panel">
            <header class="stgal-challenge-head">
                <b>{{ setup.event }}</b>
                <span>{{ setup.domain }} · {{ setup.difficulty }} · 第 {{ state.turn }} {{ L.turn }}</span>
                <button type="button" class="stgal-challenge-x" title="关闭（进度会保留）" data-stgal-challenge-close @click="emit('close')">×</button>
            </header>

            <section class="stgal-challenge-unit stgal-challenge-foe" data-stgal-challenge-foe>
                <div class="stgal-challenge-name">{{ L.enemy }}：{{ foe.name }}</div>
                <div class="stgal-challenge-bar"><i :style="{ width: pct(foe) }"></i><span>{{ L.foeHp }} {{ foe.hp }}/{{ foe.maxHp }}</span></div>
                <div class="stgal-challenge-tags">
                    <span v-if="foe.block">🛡 {{ foe.block }}</span>
                    <span v-for="s in foe.statuses" :key="s.status" :title="s.description">{{ s.name }} {{ s.stacks }}</span>
                </div>
                <div v-if="intent && !outcome" class="stgal-challenge-intent" data-stgal-challenge-intent>下一步（{{ intent.label }}）：{{ intent.text }}</div>
            </section>

            <section class="stgal-challenge-unit stgal-challenge-hero" data-stgal-challenge-hero>
                <div class="stgal-challenge-name">{{ hero.name }}</div>
                <div class="stgal-challenge-bar stgal-challenge-bar-hero"><i :style="{ width: pct(hero) }"></i><span>{{ L.hp }} {{ hero.hp }}/{{ hero.maxHp }}</span></div>
                <div class="stgal-challenge-tags">
                    <span data-stgal-challenge-energy>{{ L.energy }} {{ energy }}</span>
                    <span v-if="hero.block">🛡 {{ hero.block }}</span>
                    <span v-for="s in hero.statuses" :key="s.status" :title="s.description">{{ s.name }} {{ s.stacks }}</span>
                </div>
            </section>

            <div v-if="outcome" class="stgal-challenge-result" data-stgal-challenge-result>
                <div class="stgal-challenge-result-title">结果：{{ outcome }}</div>
                <small v-if="sent">结果已填进输入框，发送下一条消息后生效。</small>
                <div class="stgal-challenge-actions">
                    <button type="button" class="menu_button" data-stgal-challenge-send @click="emit('send')">{{ sent ? '再填一次' : '填进输入框' }}</button>
                    <button type="button" class="menu_button" data-stgal-challenge-retry @click="emit('retry')">重新挑战</button>
                </div>
            </div>
            <template v-else>
                <div class="stgal-challenge-hand" data-stgal-challenge-hand>
                    <button
                        v-for="card in hand"
                        :key="card.inst"
                        type="button"
                        class="stgal-challenge-cardbtn"
                        :class="{ 'is-off': !canAfford(state, card) }"
                        :disabled="!playable.has(card.inst)"
                        :data-stgal-challenge-play="card.inst"
                        @click="play(card.inst)"
                    >
                        <span class="stgal-challenge-cost">{{ card.cost }}</span>
                        <b>{{ card.name }}</b>
                        <small>{{ card.text }}</small>
                    </button>
                </div>
                <div class="stgal-challenge-actions">
                    <button type="button" class="menu_button" data-stgal-challenge-end @click="emit('act', { type: 'end-turn' })">结束{{ L.turn }}</button>
                    <button type="button" class="menu_button" data-stgal-challenge-escape @click="emit('act', { type: 'escape' })">{{ L.escape }}</button>
                </div>
            </template>
            <ol class="stgal-challenge-log" data-stgal-challenge-log>
                <li v-for="(line, i) in log" :key="i">{{ line }}</li>
            </ol>
        </div>
    </div>
</template>
