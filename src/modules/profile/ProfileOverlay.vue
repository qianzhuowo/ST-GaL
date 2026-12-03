<script setup lang="ts">
// 可选模块 6：资料页（日记、人物关系、地图）。只读，从楼层正文与角色状态投影。
// 浮层样式与 CG 图库共用（styles/main.css 的 .stgal-gallery 段），资料页自己的样式在 .stgal-profile 段。
import { computed, onMounted, ref, shallowRef } from 'vue';
import type { Host } from '@/host/context';
import { readFloors } from '@/host/chat';
import { parseEvents } from '@/parse/directive-tags';
import { stateChars } from '@/state/character-hook';
import { favorLabel } from '@/modules/state/model';
import { buildDiary, buildMap, buildRelations, type FloorEvents } from '@/modules/profile/model';

const props = defineProps<{ host: Host }>();
const emit = defineEmits<{ close: [] }>();

type Tab = 'diary' | 'relations' | 'map';
const tabs: Array<{ id: Tab; label: string }> = [
    { id: 'diary', label: '日记' },
    { id: 'relations', label: '人物关系' },
    { id: 'map', label: '地图' },
];
const tab = ref<Tab>('diary');
const floors = shallowRef<FloorEvents[]>([]);
const loading = ref(true);

const diary = computed(() => buildDiary(floors.value));
const places = computed(() => buildMap(floors.value));
const relations = computed(() => buildRelations(floors.value, stateChars.value));
const floorRange = (a: number, b: number) => (a === b ? `第 ${a + 1} 楼` : `第 ${a + 1}–${b + 1} 楼`);

onMounted(async () => {
    const list = await readFloors(props.host);
    floors.value = list.filter((f) => !f.isSystem).map((f) => ({ floor: f.index, events: parseEvents(f.text) }));
    loading.value = false;
});
</script>

<template>
    <div class="stgal-gallery-overlay" role="dialog" aria-label="资料页" data-stgal-profile @keydown.esc="emit('close')">
        <div class="stgal-gallery">
            <header class="stgal-gallery-bar">
                <b>资料页</b>
                <button
                    v-for="t in tabs"
                    :key="t.id"
                    type="button"
                    class="menu_button"
                    :class="{ 'stgal-profile-tab-active': tab === t.id }"
                    :data-stgal-profile-tab="t.id"
                    @click="tab = t.id"
                >{{ t.label }}</button>
                <span class="stgal-gallery-spacer"></span>
                <button type="button" class="stgal-gallery-close" aria-label="关闭" @click="emit('close')">×</button>
            </header>

            <main class="stgal-gallery-body">
                <div v-if="loading" class="stgal-gallery-empty">读取中…</div>

                <template v-else-if="tab === 'diary'">
                    <div v-if="!diary.length" class="stgal-gallery-empty">还没有可记录的内容。AI 用 [igs-scene:地点|时间|天气] 标出场景后，这里按时间汇总。</div>
                    <section v-for="(d, i) in diary" :key="i" class="stgal-profile-entry" data-stgal-profile-diary>
                        <h4>{{ d.time || '开头' }} <small>{{ floorRange(d.firstFloor, d.lastFloor) }}</small></h4>
                        <p v-if="d.locations.length"><b>地点</b> {{ d.locations.join('、') }}</p>
                        <p v-if="d.people.length"><b>人物</b> {{ d.people.join('、') }}</p>
                        <p v-if="d.items.length"><b>获得</b> {{ d.items.join('、') }}</p>
                    </section>
                </template>

                <template v-else-if="tab === 'relations'">
                    <div v-if="!relations.length" class="stgal-gallery-empty">还没有出场角色。</div>
                    <p v-else-if="!stateChars" class="stgal-profile-hint">开启「角色状态」模块后，这里会显示好感、服装和心情。</p>
                    <div class="stgal-profile-cards">
                        <article v-for="r in relations" :key="r.name" class="stgal-profile-card" :data-stgal-profile-person="r.name">
                            <h4>{{ r.name }}</h4>
                            <template v-if="r.state">
                                <div class="stgal-hud-favor" :title="`好感 ${r.state.favor}`"><span class="stgal-hud-favor-fill" :style="{ width: `${(r.state.favor + 100) / 2}%` }"></span></div>
                                <p>好感 {{ r.state.favor }}（{{ favorLabel(r.state.favor) }}）</p>
                                <p v-if="r.state.outfit">服装 {{ r.state.outfit }}</p>
                                <p v-if="r.state.mood">心情 {{ r.state.mood }}</p>
                            </template>
                            <p><small>{{ r.lines ? `台词 ${r.lines} 句，第 ${r.firstFloor + 1} 楼首次出场` : '只有状态记录' }}</small></p>
                        </article>
                    </div>
                </template>

                <template v-else>
                    <div v-if="!places.length" class="stgal-gallery-empty">还没有去过的地点。</div>
                    <ol class="stgal-profile-map">
                        <li v-for="p in places" :key="p.name" :data-stgal-profile-place="p.name">
                            <b>{{ p.name }}</b>
                            <small>到访 {{ p.visits }} 次 · {{ floorRange(p.firstFloor, p.lastFloor) }}</small>
                        </li>
                    </ol>
                </template>
            </main>
        </div>
    </div>
</template>
