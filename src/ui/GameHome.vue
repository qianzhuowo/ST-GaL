<script setup lang="ts">
import OrbitField from './OrbitField.vue';
import MoonScene from './MoonScene.vue';
import { ref, shallowRef, watch } from 'vue';
import type { HomeStyle } from '@/host/settings';
import type { ReaderStore } from './reader-store';
import { openSettingsOverlay } from './settings/state';

const props = defineProps<{ variant: HomeStyle; store: ReaderStore; title: string; cover: string }>();
const image = shallowRef<HTMLImageElement>();
const transparent = ref(false);
watch(() => props.cover, () => {
    failed.value = false;
    image.value = palette.value = undefined;
});
const failed = ref(false);
const palette = ref<{ accent?: string; ambient: string }>();

// 按色相聚合，避免互补色平均成灰。只决定装饰色，字色仍由主题决定。
function sampleCover(event: Event) {
    image.value = event.target as HTMLImageElement;
    transparent.value = false;
    palette.value = undefined;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(event.target as HTMLImageElement, 0, 0, 32, 32);
    let pixels: Uint8ClampedArray;
    try {
        pixels = ctx.getImageData(0, 0, 32, 32).data;
    } catch (error) {
        if (error instanceof DOMException && error.name === 'SecurityError') return;
        throw error;
    }
    const weights = Array<number>(24).fill(0);
    let red = 0, green = 0, blue = 0, count = 0;
    for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i]!, g = pixels[i + 1]!, b = pixels[i + 2]!;
        const chroma = Math.max(r, g, b) - Math.min(r, g, b);
        if (pixels[i + 3]! < 160) continue;
        // 环境色保留中性色的面积，强调色单独按色相投票。
        red += r; green += g; blue += b; count++;
        if (chroma < 25) continue;
        const angle = Math.atan2(Math.sqrt(3) * (g - b), 2 * r - g - b);
        const bin = (Math.round(angle * 12 / Math.PI) + 24) % 24;
        weights[bin] = weights[bin]! + chroma;
    }
    transparent.value = count < 900;
    const peak = Math.max(...weights);
    if (count) palette.value = {
        ambient: `rgb(${red / count} ${green / count} ${blue / count})`,
        accent: peak >= 1024 ? `hsl(${weights.indexOf(peak) * 15} 48% 48%)` : undefined,
    };
}
</script>

<template>
    <section class="stgal-home" :data-home="variant" :style="{ '--cover': palette?.accent, '--ambient': palette?.ambient }" aria-label="游戏主页" @click.stop @wheel.stop>
        <MoonScene v-if="variant === 'moon'" :image="image" :transparent="transparent" />
        <OrbitField v-if="variant === 'orbit'" :tint="palette?.accent" />
        <div class="stgal-home-art" aria-hidden="true">
            <template v-if="cover && !failed">
                <img v-if="variant === 'european'" class="stgal-home-wash" :src="cover" alt="">
                <div class="stgal-home-print">
                    <img :src="cover" alt="" @load="sampleCover" @error="failed = true; image = undefined; palette = undefined">
                </div>
            </template>
            <svg v-else viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.6">
                <circle cx="100" cy="100" r="88"/><circle cx="100" cy="100" r="82"/>
                <ellipse v-for="n in 12" :key="n" cx="100" cy="100" rx="31" ry="77" :transform="`rotate(${15*n} 100 100)`"/>
                <path d="M100 5 Q105 95 170 100 Q105 105 100 195 Q95 105 30 100 Q95 95 100 5Z" fill="currentColor"/>
            </svg>
        </div>
        <div class="stgal-home-page">
            <svg v-if="variant === 'orbit'" class="orbit-mark" aria-hidden="true" viewBox="0 0 278 60" fill="none" stroke="currentColor">
                <path opacity=".86" stroke-width="3.4" d="M18 10H8a3.7 3.7 0 0 0 0 7.4h5a3.7 3.7 0 0 1 0 7.4H3M3 32H18M10.5 32V49"/>
                <g transform="translate(33 0) skewX(-13)">
                    <path stroke-width="5.4" d="M43 7H24a21 21 0 0 0 0 42H43V31H24 M56 19H83V49H63a7.5 7.5 0 0 1 0-15H83 M97 7V49H142"/>
                    <path stroke-width="1.6" d="M141 49H245"/>
                </g>
                <path stroke-width="1.5" d="M141 7Q153 0 150 9L145 16"/>
                <path class="arc" stroke-width="1.5"/>
                <path class="arc star" pathLength="100" stroke-linecap="round" stroke-width="7" stroke-dasharray=".1 110"/>
                <text x="171" y="39" fill="currentColor" stroke="none">ORBIT</text>
            </svg>
            <small v-if="variant === 'european'">✦　 ST-GaL　 /　 VISUAL NOVEL</small>
            <div v-if="variant.startsWith('magazine')" class="folio" aria-hidden="true">
                <strong>G<em>ST · GaL</em></strong>
                <div>VISUAL NOVEL<br>COLLECTION　/　01<br><b>創 刊 号</b></div>
            </div>
            <template v-if="variant === 'tactical'">
                <svg class="flight" aria-hidden="true" viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none" stroke="currentColor">
                    <path d="M0 24 C440 -60 650 420 1000 335"/>
                    <circle cx="811" cy="321" r="5" fill="currentColor"/>
                </svg>
                <div class="ticket">
                    <!-- 手绘 Story Line 字标，独立于设备字体。 -->
                    <svg class="signature" aria-hidden="true" viewBox="0 0 438 84" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
                        <path pathLength="1" d="M80 23C112 -9 14 10 25 28C32 39 91 36 67 54C42 73 -22 59 29 46L95 33M105 8Q58 88 111 41M73 32L132 24M131 34C126 20 99 52 115 55C129 58 140 24 126 34Q127 48 151 36L142 54Q163 21 169 32Q163 45 180 34Q158 75 204 32C184 88 156 87 170 69L235 35M235 45C286 13 289 -7 269 9Q255 20 238 58Q263 45 298 60M307 29Q282 75 325 31L316 54Q353 10 339 41Q330 65 362 36C378 13 389 34 359 40Q350 68 429 24M313 16L315 13M238 70Q298 55 405 62"/>
                    </svg>
                    <div class="imprint" aria-hidden="true">ST—GaL　 /　 STORY FILE　＋　01</div>
                    <h1 :title="title" :class="{ long: title.length > 9 }"><template v-if="/^[\u3400-\u9fff]{2,9}$/.test(title)"><span v-for="(char,i) in title" :key="i">{{ char }}</span></template><template v-else>{{ title }}</template></h1>
                </div>
            </template>
            <h1 v-else :title="title" :class="{ long: title.length > 12 }">{{ title }}</h1>
            <svg v-if="variant === 'moon'" aria-hidden="true" class="moon-seal" viewBox='0 0 60 60'><g filter='url(#stgal-moon-ink)'><rect x='2' y='2' width='56' height='56' rx='6' fill='#ae3522'/><path fill='none' stroke='#fff1cf' stroke-width='3' d='M6 6H54V54H6ZM27 12H12V18H26V25H11M32 18V12H49V18M40 12V26M25 37V32H12V48H25V41H18M32 32V48H49V41M40 31V41H45V32'/></g></svg>
            <nav aria-label="故事菜单">
                <button type="button" @click="store.indexJump('first')">开始游戏<i aria-hidden="true">START</i></button>
                <button v-if="store.home.value === 'menu'" type="button" @click="store.continueReading()">
                    继续阅读<i aria-hidden="true">RESUME</i> <small v-if="store.position.value">第 {{ store.resumeOffer.value?.floor ?? store.position.value.floor }} 楼</small>
                </button>
                <button type="button" @click="store.openIndex('saves')">读取存档<i aria-hidden="true">LOAD</i></button>
                <button type="button" @click="openSettingsOverlay()">游戏设置<i aria-hidden="true">CONFIG</i></button>
            </nav>
        </div>
    </section>
</template>

<style scoped>
#stgal-root .stgal-home {
    --gold: color-mix(in srgb, #b68a43 75%, var(--stgal-fg));
    --ink:var(--cover,var(--gold));
    --glow:color-mix(in srgb,var(--ink) 18%,transparent);
    --tilt:9deg;
    --axis:calc(90deg + var(--tilt));
    --fade:58%;
    --boundary:90deg;
    position:absolute; inset:0; overflow:auto; overscroll-behavior:contain; pointer-events:auto;
    display:grid; grid-template-columns:55% 45%; isolation:isolate;
    background:linear-gradient(var(--axis),var(--glow) 35%,transparent 84%),var(--stgal-stage-bg); color:var(--stgal-fg);
    font-family:Georgia, 'Songti SC', SimSun, serif;
}
.stgal-home-art {
    position:relative; overflow:hidden; width:112%; min-height:100%; pointer-events:none;
    color:var(--gold);
    /* 即使斜向渐变在角落尚未结束，画幅边缘也必须完全透明。 */
    mask-image:linear-gradient(var(--axis),black var(--fade),#000b 74%,transparent 94%),
        linear-gradient(var(--boundary),black 76%,transparent 100%);
    mask-composite:intersect;
}
.stgal-home-art img, .stgal-home-print {
    position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:60% 8%;
}
.stgal-home-wash { filter:blur(24px); opacity:.55; }
.stgal-home-print { mask-image:linear-gradient(var(--axis),black var(--fade),transparent 89%); }
.stgal-home-art svg { position:absolute; width:56%; left:44%; top:50%; transform:translate(-50%,-50%); }
.stgal-home-page > small { display:flex; align-items:center; }
.stgal-home-page > small::before {
    content:''; width:15cqw; margin-left:-16cqw; margin-right:1cqw; height:1px;
    background:linear-gradient(90deg,transparent,var(--gold),var(--ink));
}
.stgal-home-page { position:relative; align-self:center; min-width:0; padding:4cqh 4cqw 4cqh 3cqw; }
.stgal-home-page small { font:12px Georgia,serif; letter-spacing:.16em; }
#stgal-root .stgal-home h1 {
    color:inherit; font:500 clamp(24px,4.35cqw,92px)/1.25 Georgia,'Songti SC',SimSun,serif;
    margin:.36em 0 .65em -3cqw; letter-spacing:.045em; overflow-wrap:anywhere; text-wrap:balance;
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
    border-left:2px solid var(--gold); background:linear-gradient(90deg,var(--glow),transparent);
    transform-origin:left; scale:0 1;
}
.stgal-home button:first-child::after { scale:1; border-block:1px solid var(--ink); }
.stgal-home[data-home=european] button:first-child::before { content:'◆'; }
.stgal-home button:is(:hover,:focus-visible,:active)::after { scale:1; background-color:var(--glow); }
#stgal-root .stgal-home button:focus-visible { outline:2px solid currentColor; }
@media (prefers-reduced-motion:no-preference) {
    .stgal-home button::after { transition:scale .22s ease-out,background-color .2s; }
    .stgal-home-page { animation:stgal-open .42s ease-out; }
}
@keyframes stgal-open { from { opacity:0; transform:translateX(16px); } }
@container stgal-stage (orientation:portrait) {
    #stgal-root .stgal-home {
        --tilt:7deg; --axis:calc(180deg - var(--tilt)); --fade:59%; --boundary:180deg;
        grid-template-columns:100%; grid-template-rows:minmax(42cqh,1fr) auto;
    }
    .stgal-home-art { width:100%; }
    .stgal-home-page > small::before { width:12cqw; margin-left:0; }
    .stgal-home-art .stgal-home-print img { object-position:50% 12%; }
    .stgal-home-art svg { left:50%; top:44%; width:min(68cqw,32cqh); }
    .stgal-home-page { margin-top:-4cqh; padding:0 9cqw 5cqh; }
    #stgal-root .stgal-home h1 { margin-left:0; font-size:8.6cqw; }
    .stgal-home nav { width:100%; }
}
</style>

<style scoped src="./home-layouts.css"></style>
