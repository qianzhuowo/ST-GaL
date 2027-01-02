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
            <img v-if="cover && !failed" :src="cover" alt="" @error="failed = true">
            <svg v-else viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.6">
                <circle cx="100" cy="100" r="88"/><circle cx="100" cy="100" r="82"/>
                <ellipse v-for="n in 12" :key="n" cx="100" cy="100" rx="31" ry="77" :transform="`rotate(${15*n} 100 100)`"/>
                <path d="M100 5 Q105 95 170 100 Q105 105 100 195 Q95 105 30 100 Q95 95 100 5Z" fill="currentColor"/>
            </svg>
        </div>
        <div class="stgal-home-page">
            <small>✦　ST-GaL　 /　 VISUAL NOVEL</small>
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
    position:absolute; inset:0; overflow:auto; overscroll-behavior:contain; pointer-events:auto;
    display:grid; grid-template-columns: 52% 48%; align-items:safe center;
    background:radial-gradient(ellipse at 78% 42%, #c6a06740, transparent 64%),var(--stgal-stage-bg);
    color:var(--stgal-fg); font-family: Georgia, 'Songti SC', SimSun, serif;
}
.stgal-home-art {
    width: min(38cqw, 55cqh); height: 76cqh; justify-self:center; grid-area:1/2;
    display:grid; place-items:center; overflow:hidden; color:var(--gold);
    border-radius: 50% 50% 3px 3px / 29% 29% 3px 3px; border:1px solid;
    outline:1px solid; outline-offset:6px; box-shadow:0 20px 60px #52381522;
    background:linear-gradient(155deg,#fff3,transparent 50%,#ad87481f);
}
.stgal-home-art img { width:100%; height:100%; min-height:0; object-fit:cover; object-position:50% 22%; }
.stgal-home-art svg { width:80%; }
.stgal-home-page { grid-area:1/1; padding: 28px 0 28px 8cqw; min-width:0; }
.stgal-home-page small { font: 12px Georgia,serif; letter-spacing:.18em; }
#stgal-root .stgal-home h1 {
    color:inherit; font: 500 clamp(32px,5cqw,90px)/1.32 Georgia, 'Songti SC', SimSun, serif;
    margin:.48em 0 .65em; letter-spacing:.06em; overflow-wrap:anywhere; text-wrap:balance;
}
#stgal-root .stgal-home h1.long { font-size:clamp(25px,3.2cqw,58px); }
.stgal-home nav { width:min(100%,360px); border-top:3px double var(--gold); padding-top:12px; display:grid; }
#stgal-root .stgal-home button {
    background:transparent; border:0; text-align:left; cursor:pointer; color:inherit;
    font:inherit; letter-spacing:.14em; font-size:clamp(16px,1.4cqw,24px); min-height:44px; padding:.55em .7em;
}
.stgal-home button::before { content:'◇'; color:var(--gold); margin-right:1em; }
#stgal-root .stgal-home button:is(:focus-visible,:active) { outline:1px solid var(--gold); }
@media (hover:hover) { #stgal-root .stgal-home button:hover { background:linear-gradient(90deg,#b68a4326,transparent); } }
@media (prefers-reduced-motion:no-preference) { .stgal-home-page { animation:stgal-open .4s ease-out; } }
@keyframes stgal-open { from { opacity:0; transform:translateY(8px); } }
@container stgal-stage (max-width:640px) and (orientation:portrait) {
    #stgal-root .stgal-home { grid-template-columns:100%; align-content:safe center; }
    .stgal-home-art { grid-area:1/1; width:60cqw; height:40cqh; margin-top:24px; }
    .stgal-home-page { grid-area:2/1; padding:24px 8cqw; text-align:center; }
    .stgal-home nav { margin:auto; }
}
</style>
