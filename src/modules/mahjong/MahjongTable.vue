<script setup lang="ts">
// 立直麻将牌桌：只显示 view() 与 pendingChoices()，把玩家选择交给模块（index.ts），不持有牌局逻辑。
import { computed, ref, watch } from 'vue';
import { parseMeld, type MahjongChoice, type MahjongFinalResult, type MahjongHandResult, type MahjongView, type Meld } from '@/modules/mahjong/engine';
import { tileSvg } from '@/modules/mahjong/tiles';
import { WIND_ZH } from '@/modules/mahjong/names';
import { handMethodText, handRoundText, handYakuText, signed } from '@/modules/mahjong/result';

const props = defineProps<{
    view: MahjongView;
    choices: readonly MahjongChoice[];
    names: readonly [string, string, string, string];
    lastHand: MahjongHandResult | null;
    final: MahjongFinalResult | null;
    sent: boolean;
}>();
const emit = defineEmits<{ act: [MahjongChoice]; close: []; send: []; retry: [] }>();

const riichiMode = ref(false);
watch(() => props.choices, () => { riichiMode.value = false; });

const svgCache = new Map<string, string>();
function tile(code: string): string {
    const c = code.replace(/[^mpsz0-9]/g, '').slice(0, 2) || 'back';
    let svg = svgCache.get(c);
    if (!svg) {
        try { svg = tileSvg(c); } catch { svg = tileSvg('back'); }
        svgCache.set(c, svg);
    }
    return svg;
}

const discards = computed(() => {
    const plain = new Map<string, MahjongChoice>();
    const riichi = new Map<string, MahjongChoice>();
    for (const c of props.choices) if (c.type === 'discard') (c.riichi ? riichi : plain).set(c.tile, c);
    return { plain, riichi };
});
const canRiichi = computed(() => discards.value.riichi.size > 0);
const LABEL: Partial<Record<MahjongChoice['type'], string>> = { tsumo: '自摸', ron: '荣和', kyuushu: '九种九牌', pass: '跳过', chi: '吃', pon: '碰', minkan: '明杠', kan: '杠' };
const buttons = computed(() => props.choices.filter((c) => c.type !== 'discard' && c.type !== 'next'));
const meldOf = (c: MahjongChoice): Meld | null => ('meld' in c ? parseMeld(c.meld, 0) : null);

const me = computed(() => props.view.players[0]);
/** 牌桌顺序：对家在上，上家在左，下家在右 */
const others = computed(() => ([2, 3, 1] as const).map((id) => props.view.players[id]));

function pick(code: string): void {
    const choice = (riichiMode.value ? discards.value.riichi : discards.value.plain).get(code);
    if (choice) emit('act', choice);
}
const handClickable = (code: string) => (riichiMode.value ? discards.value.riichi : discards.value.plain).has(code);
const ranks = computed(() => (props.final ? [0, 1, 2, 3].sort((a, b) => props.final!.ranks[a]! - props.final!.ranks[b]!) : []));
</script>

<template>
    <div class="stgal-challenge-mask" data-stgal="mahjong-panel" @click.self="emit('close')">
        <div class="stgal-challenge-panel stgal-mj">
            <header class="stgal-challenge-head">
                <b data-stgal-mj-round>{{ view.round.label }}<template v-if="view.round.changbang"> {{ view.round.changbang }}本场</template></b>
                <span>余 {{ view.round.remaining }} · 供托 {{ view.round.lizhibang }}</span>
                <span class="stgal-mj-dora">宝牌指示 <i v-for="(d, i) in view.doraIndicators" :key="i" class="stgal-mj-tile stgal-mj-small" v-html="tile(d)"></i></span>
                <button type="button" class="stgal-challenge-x" title="关闭（进度会保留）" data-stgal-mj-close @click="emit('close')">×</button>
            </header>

            <section v-for="p in others" :key="p.id" class="stgal-mj-seat" :data-stgal-mj-seat="p.id">
                <div class="stgal-mj-who" :class="{ 'is-turn': view.turn === p.id }">
                    <b>{{ names[p.id] }}</b> <span>{{ WIND_ZH[p.seatWind] }} · {{ p.score }}</span><span v-if="p.riichi" class="stgal-mj-riichi">立直</span>
                </div>
                <div class="stgal-mj-row">
                    <i v-for="(m, i) in p.melds" :key="'m' + i" class="stgal-mj-meld"><i v-for="(t, j) in m.tiles" :key="j" class="stgal-mj-tile stgal-mj-small" :class="{ 'is-side': t.sideways }" v-html="tile(t.tile)"></i></i>
                    <small>手牌 {{ p.handCount }}</small>
                </div>
                <div class="stgal-mj-river"><i v-for="(r, i) in p.river" :key="i" class="stgal-mj-tile stgal-mj-small" :class="{ 'is-side': r.riichi, 'is-called': r.called }" v-html="tile(r.tile)"></i></div>
            </section>

            <section class="stgal-mj-seat stgal-mj-me" data-stgal-mj-seat="0">
                <div class="stgal-mj-who" :class="{ 'is-turn': view.turn === 0 }">
                    <b>{{ names[0] }}</b> <span data-stgal-mj-score>{{ WIND_ZH[me.seatWind] }} · {{ me.score }}</span><span v-if="me.riichi" class="stgal-mj-riichi">立直</span>
                </div>
                <div class="stgal-mj-river"><i v-for="(r, i) in me.river" :key="i" class="stgal-mj-tile stgal-mj-small" :class="{ 'is-side': r.riichi, 'is-called': r.called }" v-html="tile(r.tile)"></i></div>
                <div class="stgal-mj-hand" data-stgal-mj-hand>
                    <button v-for="(t, i) in me.hand ?? []" :key="i + t" type="button" class="stgal-mj-tile stgal-mj-big" :disabled="!handClickable(t)" :data-stgal-mj-tile="t" @click="pick(t)" v-html="tile(t)"></button>
                    <button v-if="me.drawn" type="button" class="stgal-mj-tile stgal-mj-big stgal-mj-drawn" :disabled="!handClickable(me.drawn + '_')" :data-stgal-mj-tile="me.drawn + '_'" @click="pick(me.drawn + '_')" v-html="tile(me.drawn)"></button>
                    <i v-for="(m, i) in me.melds" :key="'m' + i" class="stgal-mj-meld"><i v-for="(t, j) in m.tiles" :key="j" class="stgal-mj-tile stgal-mj-small" :class="{ 'is-side': t.sideways }" v-html="tile(t.tile)"></i></i>
                </div>
            </section>

            <div v-if="final" class="stgal-challenge-result" data-stgal-mj-final>
                <div class="stgal-challenge-result-title">终局：第 {{ final.ranks[0] }} 位</div>
                <div v-for="id in ranks" :key="id">{{ final.ranks[id] }}. {{ names[id] }} {{ final.scores[id] }}</div>
                <small v-if="sent">结果已填进输入框，发送下一条消息后生效。</small>
                <div class="stgal-challenge-actions">
                    <button type="button" class="menu_button" data-stgal-mj-send @click="emit('send')">{{ sent ? '再填一次' : '填进输入框' }}</button>
                    <button type="button" class="menu_button" data-stgal-mj-retry @click="emit('retry')">重新开局</button>
                </div>
            </div>
            <div v-else-if="view.pending === 'handEnd' && lastHand" class="stgal-challenge-result" data-stgal-mj-handend>
                <div class="stgal-challenge-result-title">{{ handRoundText(lastHand) }} · {{ handMethodText(lastHand) }}</div>
                <div>{{ handYakuText(lastHand) }}<template v-if="lastHand.kind !== 'draw'"> · {{ lastHand.yakuman ? `役满×${lastHand.yakuman}` : `${lastHand.fan} 番 ${lastHand.fu} 符` }}</template></div>
                <div>自家 {{ signed(lastHand.delta[0] ?? 0) }}</div>
                <div class="stgal-challenge-actions"><button type="button" class="menu_button" data-stgal-mj-next @click="emit('act', { type: 'next' })">继续</button></div>
            </div>
            <div v-else class="stgal-challenge-actions" data-stgal-mj-actions>
                <button v-if="canRiichi" type="button" class="menu_button" :class="{ 'is-on': riichiMode }" data-stgal-mj-riichi @click="riichiMode = !riichiMode">{{ riichiMode ? '取消立直' : '立直' }}</button>
                <button v-for="(c, i) in buttons" :key="i" type="button" class="menu_button" :data-stgal-mj-act="c.type" @click="emit('act', c)">
                    {{ LABEL[c.type] }}
                    <i v-if="meldOf(c)" class="stgal-mj-meld"><i v-for="(t, j) in meldOf(c)!.tiles" :key="j" class="stgal-mj-tile stgal-mj-small" v-html="tile(t.tile)"></i></i>
                </button>
                <small v-if="riichiMode">选一张打出宣言立直</small>
                <small v-else-if="view.pending === 'turn' || view.pending === 'afterCall'">点手牌打出</small>
            </div>
        </div>
    </div>
</template>
