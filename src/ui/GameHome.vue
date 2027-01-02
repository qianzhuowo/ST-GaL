<script setup lang="ts">
import { ref } from 'vue';
import type { ReaderStore } from './reader-store';
import { openSettingsOverlay } from './settings/state';

defineProps<{ store: ReaderStore; title: string; cover: string }>();
const failed = ref(false);
</script>

<template>
    <section class="stgal-home" aria-label="游戏主页" @click.stop @wheel.stop>
        <div class="stgal-home-art" aria-hidden="true">
            <template v-if="cover && !failed">
                <img class="stgal-home-wash" :src="cover" alt="">
                <div class="stgal-home-echo"><img :src="cover" alt=""></div>
                <div class="stgal-home-print">
                    <img :src="cover" alt="" @error="failed = true">
                </div>
            </template>
            <svg v-else viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.6">
                <circle cx="100" cy="100" r="88"/><circle cx="100" cy="100" r="82"/>
                <ellipse v-for="n in 12" :key="n" cx="100" cy="100" rx="31" ry="77" :transform="`rotate(${15*n} 100 100)`"/>
                <path d="M100 5 Q105 95 170 100 Q105 105 100 195 Q95 105 30 100 Q95 95 100 5Z" fill="currentColor"/>
            </svg>
        </div>
        <div class="stgal-home-page">
            <small>✦　 ST-GaL　 /　 VISUAL NOVEL</small>
            <h1 :class="{ long: title.length > 12 }">{{ title }}</h1>
            <nav aria-label="故事菜单">
                <button type="button" @click="store.indexJump('first')">开始游戏</button>
                <button v-if="store.home.value === 'menu'" type="button" @click="store.continueReading()">
                    继续阅读 <small v-if="store.position.value">第 {{ store.resumeOffer.value?.floor ?? store.position.value.floor }} 楼</small>
                </button>
                <button type="button" @click="store.openIndex('saves')">读取存档</button>
                <button type="button" @click="openSettingsOverlay()">游戏设置</button>
            </nav>
        </div>
    </section>
</template>

<style scoped>
#stgal-root .stgal-home {
    --gold: color-mix(in srgb, #b68a43 75%, var(--stgal-fg));
    --tilt: 11deg;
    --axis: calc(90deg + var(--tilt));
    --edge: calc(50% + 16cqw);
    --cut: linear-gradient(var(--axis), black var(--edge), transparent calc(var(--edge) + 1px));
    position:absolute; inset:0; overflow:auto; overscroll-behavior:contain; pointer-events:auto;
    display:grid; grid-template-columns:55% 45%; isolation:isolate;
    background:var(--stgal-stage-bg); color:var(--stgal-fg);
    font-family:Georgia, 'Songti SC', SimSun, serif;
}
/* 三层共用画幅和斜轴：底色透到纸面，局部网纹从金边后露出。 */
.stgal-home-art {
    position:relative; overflow:hidden; width:112%; min-height:100%; pointer-events:none;
    color:var(--gold); background:linear-gradient(var(--axis),#ad874843,transparent 95%);
}
.stgal-home-art img, .stgal-home-echo, .stgal-home-print, .stgal-home-art::after {
    position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:50% 14%;
}
.stgal-home-wash { filter:blur(32px) saturate(1.4); opacity:.27; mask-image:linear-gradient(var(--axis),black 70%,transparent 98%); }
.stgal-home-art .stgal-home-echo img { left:27%; object-position:50% 50%; }
.stgal-home-echo {
    opacity:.52; filter:grayscale(.8);
    mask-image:linear-gradient(var(--axis),transparent var(--edge),black var(--edge) calc(var(--edge) + 4cqw),transparent calc(var(--edge) + 4cqw)),radial-gradient(#000 1px,transparent 1.4px);
    mask-size:100% 100%,4px 4px; mask-composite:intersect;
}
.stgal-home-print {
    mask-image:var(--cut);
    background:radial-gradient(ellipse at 44% 34%,#fff5,transparent 58%),linear-gradient(145deg,#a7884826,transparent 48%,#87623155);
}
.stgal-home-art .stgal-home-print img { object-position:60% 8%; }
.stgal-home-art svg { position:absolute; width:56%; left:44%; top:50%; transform:translate(-50%,-50%); }
.stgal-home-art::after {
    content:'';
    background:linear-gradient(var(--axis),transparent var(--edge),currentColor var(--edge) calc(var(--edge) + 3px),
        transparent calc(var(--edge) + 3px) calc(var(--edge) + 9px),currentColor calc(var(--edge) + 9px) calc(var(--edge) + 10px),transparent calc(var(--edge) + 10px));
}
.stgal-home-page { position:relative; align-self:center; min-width:0; padding:4cqh 4cqw 4cqh 3cqw; }
.stgal-home-page small { font:12px Georgia,serif; letter-spacing:.16em; }
#stgal-root .stgal-home h1 {
    color:inherit; font:500 clamp(24px,4.35cqw,92px)/1.25 Georgia,'Songti SC',SimSun,serif;
    margin:.36em 0 .65em; letter-spacing:.045em; overflow-wrap:anywhere; text-wrap:balance;
}
#stgal-root .stgal-home h1.long { font-size:clamp(23px,3.2cqw,56px); }
.stgal-home nav { display:grid; gap:5px; width:min(100%,370px); }
#stgal-root .stgal-home button {
    position:relative; isolation:isolate; background:transparent; border:0; text-align:left; cursor:pointer; color:inherit;
    font:inherit; letter-spacing:.17em; font-size:clamp(16px,1.45cqw,24px); min-height:44px; padding:.65em 1em;
}
.stgal-home button::before { content:'◇'; color:var(--gold); margin-right:1em; }
.stgal-home button::after {
    content:''; position:absolute; inset:0; z-index:-1; transform:skewX(calc(-1 * var(--tilt)));
    border-left:2px solid var(--gold); background:linear-gradient(90deg,#b68a434d,transparent);
    transform-origin:left; scale:0 1;
}
.stgal-home button:first-child::after { scale:1; border-block:1px solid var(--gold); }
.stgal-home button:first-child::before { content:'◆'; }
.stgal-home button:is(:hover,:focus-visible,:active)::after { scale:1; background-color:#b68a432e; }
#stgal-root .stgal-home button:focus-visible { outline:2px solid currentColor; }
@media (prefers-reduced-motion:no-preference) {
    .stgal-home button::after { transition:scale .22s ease-out,background-color .2s; }
    .stgal-home-page { animation:stgal-open .42s ease-out; }
}
@keyframes stgal-open { from { opacity:0; transform:translateX(16px); } }
@container stgal-stage (orientation:portrait) {
    #stgal-root .stgal-home {
        --tilt:7deg; --axis:calc(180deg - var(--tilt)); --edge:85%;
        grid-template-columns:100%; grid-template-rows:minmax(42cqh,1fr) auto;
    }
    .stgal-home-art { width:100%; }
    .stgal-home-art .stgal-home-echo img { left:0; top:18%; }
    .stgal-home-art .stgal-home-print img { object-position:50% 12%; }
    .stgal-home-art svg { left:50%; top:44%; width:min(68cqw,32cqh); }
    .stgal-home-page { padding:0 9cqw 5cqh; }
    #stgal-root .stgal-home h1 { font-size:8.6cqw; }
    .stgal-home nav { width:100%; }
}
</style>
