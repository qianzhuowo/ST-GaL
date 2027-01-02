<script setup lang="ts">
import {ref, watchPostEffect} from 'vue';
import {mountMoon} from './moon-scene';
const props=defineProps<{image?:HTMLImageElement; transparent:boolean}>();
const scene=ref<HTMLElement>();
watchPostEffect(cleanup=>{
    if(scene.value) cleanup(mountMoon(scene.value,props.image,props.transparent));
});
const flowers=([[64,26],[84,23],[123,32],[151,18],[171,9],[145,48],[150,69],[176,54],[211,32],[222,30],[250,31],[197,68],[225,76],[271,62],[278,97],[300,91],[291,94],[207,84],[217,91],[112,40]] as const).map(([x,y],i)=>`translate(${x},${y}) scale(${.35+(i*17+4)%23/25})`);
</script>
<template>
<div ref="scene" class="scene" aria-hidden="true">
<svg class="full"><defs><filter id="stgal-moon-paper"><feTurbulence baseFrequency='.68' numOctaves='3'/></filter><filter id="stgal-moon-ink"><feTurbulence baseFrequency='.16' numOctaves='3' result='n'/><feDisplacementMap in='SourceGraphic' in2='n' scale='5'/></filter><g id="stgal-moon-c" fill='none' stroke='currentColor' stroke-width='2.4'>
<path d='M-5 64H23A41 41 0 0 1 64 23V-5M-5 72H23A49 49 0 0 1 72 23V-5M-5 15H15V-5M-5 34H34V-5M-3 104H15V88H34V72M104 -3V15H88V34H72'/>
<path stroke-width='1.2' d='M-5 43H16V22H43V-5M22 16V43H-5M-5 82H31Q53 82 65 68M82 -5V31Q82 53 68 65M-4 116H26L40 102 26 88M116 -4V26L102 40 88 26M15 116V206M116 15H245M24 138V175M138 24H198M69 69Q80 85 98 85M69 69Q85 80 85 98'/>
<path d='M138 -4V28H127V16M-4 138H28V127H16M150 0V7H198M0 150H7V185'/>
<g transform='translate(54 54) rotate(45)' stroke-width='1.6' fill='#f4ead1'>
<path d='M0 -16Q3 -6 10 -10Q6 -3 16 0Q6 3 10 10Q3 6 0 16Q-3 6 -10 10Q-6 3 -16 0Q-6 -3 -10 -10Q-3 -6 0 -16Z'/><circle r='3' fill='#a35136' stroke='none'/></g>
<path fill='currentColor' stroke='none' d='M24 145l4 7-4 7-4-7ZM145 24l7-4 7 4-7 4Z'/></g></defs></svg>
<div class="river"><canvas></canvas><i></i>
<svg viewBox="0 0 100 45">
<path fill="#263d3c" d="M10 26Q42 32 86 25L74 32H21ZM26 27Q28 7 48 13L56 27H53Q47 8 43 27ZM60 15L66 9 72 15 67 14 70 26 60 26 64 14Z"/>
<path fill="none" stroke="#354947" d="M58 17L88 36M0 33h58m6 0h31M27 36h49M40 39h15"/></svg></div><div class="picture"><canvas/></div>
<svg class="branch" viewBox="0 0 340 160"><g fill="#41382f" filter="url(#stgal-moon-ink)">
<path d="M-28 -50Q34 18 48 16L56 22 76 21L81 19 84 15 89 19Q99 31 132 27L146 42Q165 52 175 49L205 68Q229 67 249 86L278 95 322 87 277 98Q236 87 223 78L191 70Q164 55 145 51L125 33Q78 40 61 30Q31 29 14 -6L-26 -23Z"/>
<path d="M80 26Q116 9 153 16L170 6 199 5 173 8 155 19Q122 17 98 29ZM176 55L211 31 246 30 272 11 249 33 212 34 184 59ZM248 84Q267 78 271 60L296 54 273 63Q269 77 251 89ZM204 67L207 84 224 97 210 83ZM104 26L111 38 134 50 109 40ZM137 44L149 71 165 76 193 102 164 78 145 73Z"/>
<path fill="none" stroke="#b4946b" stroke-width="1.1" opacity=".72" d="M21 6L37 17 57 21M94 29L111 27 123 31M18 3Q48 28 72 25L89 23M65 30L90 28 119 30M142 44L164 50M182 58L205 70"/></g><g v-for="(flower,i) in flowers" :key="i" :transform="flower">
<path v-for="j in 5" :key="j" :transform="`rotate(${72*j+i*j%23})`" d="M0 0C-11 -4 -4 -14 0 -10C5 -14 8 -3 0 0" fill="#ad3327" :opacity=".44+(i+j*3)%6*.09"/>
<path d="M-2 1h1M1 -2h1M1 2h1" stroke="#ffe7ab" stroke-width="1.6"/>
 </g></svg><i class="petal"></i><i class="petal late"></i>
<svg class="corner" viewBox='0 0 250 210'><use href='#stgal-moon-c'/></svg>
<svg class='corner end' viewBox='0 0 250 210'><use href='#stgal-moon-c'/></svg>
<div class="signature">月笺 <b>记</b></div>
<svg class="full" style='opacity:.17;mix-blend-mode:multiply'><rect width='100%' height='100%' filter='url(#stgal-moon-paper)'/></svg></div>
</template>
<style scoped>
.corner{width:clamp(138px,34cqmin,330px);color:#896535;pointer-events:none;opacity:.85;mask:radial-gradient(ellipse 98% 98% at 0 0,black 29%,#0009 58%,transparent);filter:drop-shadow(0 0 2px ivory)}
.end{bottom:0;right:0;width:39cqmin;color:#50685d;transform:rotate(180deg)}
.branch{width:32%;left:44%;pointer-events:none}
.river{top:auto;bottom:0;width:100%;pointer-events:none}
.river canvas{width:100%;height:100%}
.river svg{position:absolute;}
.river i{position:absolute;inset:28% 0 23%;background:radial-gradient(ellipse 39% 34% at 35% 58%,#fffbee68,transparent),radial-gradient(ellipse 32% 17% at 67% 43%,#fffaf06a,transparent);animation:mist 19s ease-in-out infinite alternate}
.petal{left:61%;top:7%;width:.9cqmin;height:1.4cqmin;border-radius:70% 20% 65% 30%;background:#b13928;opacity:0;animation:fall 16s infinite}
.late{animation-delay:-8s;left:53%}@keyframes mist{from{transform:translateX(-10%)}to{transform:translateX(9%)}}@keyframes fall{4%{opacity:.7}17%{transform:translate(-6cqw,13cqh) rotate(165deg)}32%{opacity:.4;transform:translate(-3cqw,24cqh) rotate(380deg)}45%,100%{transform:translate(-9cqw,36cqh) rotate(580deg);opacity:0}}
.scene,.full{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden}
.scene>*{position:absolute}
.river{height:22cqh;color:color-mix(in srgb,#395457,var(--cover,#356161) 31%)}
.river svg{width:10cqmin;left:46%;bottom:8%;opacity:.9}
.picture{top:4%;width:61%;height:89%;display:flex;align-items:center;justify-content:center}
.picture canvas{filter:saturate(.87)}
.branch{overflow:visible;top:-.55cqw}
.signature{bottom:3%;left:6%;font:4cqmin STXingkai,KaiTi,serif;color:#2c4542}
.signature b{font:12px KaiTi;background:#a73522;color:ivory;padding:2px}
@container stgal-stage (orientation:portrait){.picture{width:100%;top:2%;height:52%}
.river{height:min(32cqw,15cqh)}
.river svg{width:16cqw;left:42%}
.branch{top:-2cqw;left:62%;width:39%;transform:scaleX(-1)}}
@media(prefers-reduced-motion:reduce){.scene .petal,.scene .river i{animation:none}}
.scene.paused *{animation-play-state:paused}
</style>
