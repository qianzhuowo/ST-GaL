<script setup lang="ts">
// 场景和卡片状态属于阅读内容；角色和数值由可选模块提供。
import { computed, ref } from 'vue';
import type { SceneState } from '@/stage/script';
import { stateChars } from '@/state/character-hook';
import { favorLabel } from '@/modules/state/model';
import { statsView } from '@/state/stats-hook';

const props = defineProps<{
    scene: SceneState;
    showPeople: boolean;
    card: { floor: number; text: string } | null;
    /** 当前在场角色（台上的人，从左到右） */
    cast: readonly string[];
    /** 选项显示中：压掉状态栏（不可见、不接事件，旧版 igs-hud-suppressed） */
    suppressed?: boolean;
}>();

const expanded = ref(false);
function dismiss() {
    if (!expanded.value) return false;
    expanded.value = false;
    return true;
}
defineExpose({ dismiss });

const rows = computed(() => props.card?.text.split(/\r?\n/).map(line => {
    const pair = /^([^:：]{1,24})[:：]\s*(.+)$/.exec(line.trim());
    return pair ? { label: pair[1], value: pair[2] } : { label: '', value: line };
}));
const sceneParts = computed(() => [props.scene.location, props.scene.time, props.scene.weather].filter(Boolean));
const people = computed(() => {
    const chars = stateChars.value;
    if (!props.showPeople || !chars) return [];
    return [...new Set(props.cast)]
        .filter((name) => chars[name])
        .map((name) => {
            const c = chars[name]!;
            return { name, favor: c.favor, label: favorLabel(c.favor), mood: c.mood, width: `${(c.favor + 100) / 2}%` };
        });
});
const stats = computed(() => {
    const v = statsView.value;
    if (!v) return null;
    return {
        bars: v.bars.map((b) => ({ ...b, width: `${Math.round((b.value / b.max) * 100)}%` })),
        money: `${v.money}${v.currency}`,
        points: v.points ? `${v.points.value}` : '',
        pointsName: v.points?.name ?? '',
    };
});
const details = computed(() => !!(props.card || people.value.length || stats.value));
</script>

<template>
    <div v-if="sceneParts.length || details" class="stgal-hud" :class="{ 'stgal-hud-suppressed': suppressed }"
        data-stgal-hud :data-stgal-hud-suppressed="suppressed || undefined" :aria-hidden="suppressed || undefined"
        @wheel.stop @click.stop>
        <component :is="details ? 'button' : 'div'" class="stgal-hud-toggle" :type="details ? 'button' : undefined"
            :data-stgal-hud-toggle="details || undefined" :aria-expanded="details ? expanded : undefined"
            @click="expanded = details && !expanded">
            <span v-if="sceneParts.length" class="stgal-hud-scene" data-stgal-hud-scene>{{ sceneParts.join(' · ') }}</span>
            <b v-if="details">状态 <span>{{ expanded ? '−' : '＋' }}</span></b>
        </component>
        <div v-if="details && expanded" :key="card?.floor" class="stgal-hud-body" tabindex="0">
            <section v-if="card" class="stgal-hud-card">
                <small>角色卡 · #{{ card.floor }}</small>
                <div v-for="(row, i) in rows" :key="i" class="stgal-hud-row">
                    <b v-if="row.label">{{ row.label }}</b><span>{{ row.value }}</span>
                </div>
            </section>
            <span v-for="p in people" :key="p.name" class="stgal-hud-person" :data-stgal-hud-person="p.name">
                <b>{{ p.name }}</b>
                <span class="stgal-hud-favor" :title="`好感 ${p.favor}（${p.label}）`">
                    <span class="stgal-hud-favor-fill" :style="{ width: p.width }"></span>
                </span>
                <small>{{ p.favor }} {{ p.label }}<template v-if="p.mood"> · {{ p.mood }}</template></small>
            </span>
            <section v-if="stats" class="stgal-hud-stats">
                <span v-for="b in stats.bars" :key="b.name" class="stgal-hud-person" :data-stgal-hud-stat="b.name">
                    <b>{{ b.name }}</b>
                    <span class="stgal-hud-favor" :title="`${b.name} ${b.value}/${b.max}`">
                        <span class="stgal-hud-favor-fill" :style="{ width: b.width }"></span>
                    </span>
                    <small>{{ b.value }}/{{ b.max }}</small>
                </span>
                <span class="stgal-hud-person" data-stgal-hud-money><b>金钱</b><small>{{ stats.money }}</small></span>
                <span v-if="stats.points" class="stgal-hud-person" data-stgal-hud-points><b>{{ stats.pointsName }}</b><small>{{ stats.points }}</small></span>
            </section>
        </div>
    </div>
</template>
