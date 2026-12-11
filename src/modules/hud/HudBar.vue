<script setup lang="ts">
// 可选模块 2：状态栏。只读：场景来自 [igs-scene]，好感与心情来自「角色状态」模块（未开启时只显示场景）。
// 由阅读器在设置开启时按需加载（独立 chunk）；样式在 styles/main.css 的 .stgal-hud 段。
import { computed, ref } from 'vue';
import type { SceneState } from '@/stage/script';
import { stateChars } from '@/state/character-hook';
import { favorLabel } from '@/modules/state/model';
import { statsView } from '@/state/stats-hook';

const props = defineProps<{
    scene: SceneState;
    /** 当前在场角色（台上的人，从左到右） */
    cast: readonly string[];
    /** 选项显示中：压掉状态栏（不可见、不接事件，旧版 igs-hud-suppressed） */
    suppressed?: boolean;
}>();

// 窄屏默认收起，只显示一个图标
const collapsed = ref(typeof matchMedia === 'function' && matchMedia('(max-width: 600px)').matches);

const sceneParts = computed(() => [props.scene.location, props.scene.time, props.scene.weather].filter(Boolean));
const people = computed(() => {
    const chars = stateChars.value;
    if (!chars) return [];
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
const empty = computed(() => !sceneParts.value.length && !people.value.length && !stats.value);
</script>

<template>
    <div v-if="!empty" class="stgal-hud" :class="{ 'stgal-hud-collapsed': collapsed, 'stgal-hud-suppressed': suppressed }" data-stgal-hud :data-stgal-hud-suppressed="suppressed || undefined" :aria-hidden="suppressed || undefined">
        <button type="button" class="stgal-hud-toggle" :title="collapsed ? '展开状态栏' : '收起状态栏'" data-stgal-hud-toggle @click="collapsed = !collapsed">
            {{ collapsed ? 'ⓘ' : '−' }}
        </button>
        <template v-if="!collapsed">
            <span v-if="sceneParts.length" class="stgal-hud-scene" data-stgal-hud-scene>{{ sceneParts.join(' · ') }}</span>
            <span v-for="p in people" :key="p.name" class="stgal-hud-person" :data-stgal-hud-person="p.name">
                <b>{{ p.name }}</b>
                <span class="stgal-hud-favor" :title="`好感 ${p.favor}（${p.label}）`">
                    <span class="stgal-hud-favor-fill" :style="{ width: p.width }"></span>
                </span>
                <small>{{ p.favor }} {{ p.label }}<template v-if="p.mood"> · {{ p.mood }}</template></small>
            </span>
            <template v-if="stats">
                <span v-for="b in stats.bars" :key="b.name" class="stgal-hud-person" :data-stgal-hud-stat="b.name">
                    <b>{{ b.name }}</b>
                    <span class="stgal-hud-favor" :title="`${b.name} ${b.value}/${b.max}`">
                        <span class="stgal-hud-favor-fill" :style="{ width: b.width }"></span>
                    </span>
                    <small>{{ b.value }}/{{ b.max }}</small>
                </span>
                <span class="stgal-hud-person" data-stgal-hud-money><b>金钱</b><small>{{ stats.money }}</small></span>
                <span v-if="stats.points" class="stgal-hud-person" data-stgal-hud-points><b>{{ stats.pointsName }}</b><small>{{ stats.points }}</small></span>
            </template>
        </template>
    </div>
</template>
