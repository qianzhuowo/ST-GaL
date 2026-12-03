// 移植自 qzGaLSystem（原作者授权）：app/src/visual/igs-ui/click-wait-mark.js
// 点击等待符号：正文末尾一枚按皮肤换形状与颜色的小记号（遮罩 + 背景色），四种轻点动画。
// 只在 .igs-text 带 data-igs-wait 时显示（还有下一步可读），打字机进行中隐藏（P4 设 data-igs-typewriter="running"）。
import { ROOT, rootScope } from '../frame';
import type { WaitMark, WaitMarkAnimation } from '../types';

// 所有形状都画在 24×24 画布上，只作遮罩用：颜色由 background-color 决定。
export const WAIT_MARK_SHAPES: Readonly<Record<string, string>> = Object.freeze({
    diamond: "<path d='M12 4.2L18.4 12L12 19.8L5.6 12Z' stroke='#000' stroke-width='2.2' stroke-linejoin='round'/>",
    sparkle: "<path d='M12 1.5C12.7 8.1 15.9 11.3 22.5 12C15.9 12.7 12.7 15.9 12 22.5C11.3 15.9 8.1 12.7 1.5 12C8.1 11.3 11.3 8.1 12 1.5Z'/>",
    triangle: "<path d='M4.5 7H19.5L12 19Z' stroke='#000' stroke-width='2.4' stroke-linejoin='round'/>",
    'triangle-hollow': "<path d='M5 7.5H19L12 18.5Z' fill='none' stroke='#000' stroke-width='1.6' stroke-linejoin='round'/>",
    star: "<path d='M12 4.2L14.29 9.64L20.18 10.14L15.71 14.01L17.05 19.76L12 16.7L6.95 19.76L8.29 14.01L3.82 10.14L9.71 9.64Z' stroke='#000' stroke-width='2.4' stroke-linejoin='round'/>",
    caret: "<path d='M6 9.2L12 15.2L18 9.2' fill='none' stroke='#000' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/>",
    // 西欧古典：金色笔尖。
    fleuron: "<path fill-rule='evenodd' d='M12 22.2L6.6 12.6C6.4 8.4 8.4 5 12 1.8C15.6 5 17.6 8.4 17.4 12.6ZM13.5 10.6A1.5 1.5 0 1 0 10.5 10.6A1.5 1.5 0 1 0 13.5 10.6ZM11.55 12.3H12.45V19.4H11.55Z'/>",
    // 复古日式：笔触三角。
    'triangle-brush': "<path d='M3.4 6.1C8.3 5.2 15 5 20.6 6.3C18.1 10.4 15 15 12.4 19.7C12.1 20.2 11.6 20.1 11.4 19.6C9.3 15.1 6.6 10.5 3.4 6.1Z'/><circle cx='21.6' cy='5.2' r='1'/>",
    // 植物咖啡：小叶片。
    leaf: "<path fill-rule='evenodd' d='M4.5 19.5C4.5 10.6 10.6 4.2 20.2 3.8C20.2 13.6 13.6 19.5 4.5 19.5ZM6.2 18.4Q11.6 12.4 17.6 6.4Q12.4 13.2 6.8 19Z'/><path d='M2.8 21.2L6.4 17.6' stroke='#000' stroke-width='1.6' stroke-linecap='round'/>",
    // 冒险旅途：朝下的罗盘指针，顶上一颗铆钉。
    compass: "<path d='M12 22.2L6.6 9.4L12 12.2L17.4 9.4Z'/><circle cx='12' cy='4.6' r='2'/>",
    // 优雅欧式：小吊环下垂一滴珍珠。
    pendant: "<path fill-rule='evenodd' d='M12 2.2A2.3 2.3 0 1 0 12 6.8A2.3 2.3 0 1 0 12 2.2ZM12 3.4A1.1 1.1 0 1 1 12 5.6A1.1 1.1 0 1 1 12 3.4Z'/><path d='M12 8C14.6 11.4 17 13.9 17 16.8A5 5 0 0 1 7 16.8C7 13.9 9.4 11.4 12 8Z'/>",
    // 魔法星夜：一弯新月伴一颗小星。
    crescent: "<path d='M14.6 3.6A8.6 8.6 0 1 0 20.6 16.4A6.8 6.8 0 0 1 14.6 3.6Z'/><path d='M19.4 3.2Q19.8 6.2 22.6 6.6Q19.8 7 19.4 10Q19 7 16.2 6.6Q19 6.2 19.4 3.2Z'/>",
    // 深海人鱼：三颗往上冒的气泡，大泡留一点高光。
    bubbles: "<path fill-rule='evenodd' d='M9.5 11.5A5.5 5.5 0 1 0 9.5 22.5A5.5 5.5 0 1 0 9.5 11.5ZM7.6 14.2A1.3 1.3 0 1 0 7.6 16.8A1.3 1.3 0 1 0 7.6 14.2Z'/><circle cx='16.8' cy='8.6' r='3.1'/><circle cx='20.4' cy='3.2' r='1.8'/>",
    // 仙侠水墨：一柄倒悬的飞剑（剑尖朝下）。
    sword: "<path d='M12 22.6L9.6 13.6V4.6H14.4V13.6Z'/><rect x='7' y='2.4' width='10' height='2' rx='.6'/>",
    // 墨点「、」：起笔圆钝、向右下收成一团。
    dian: "<path transform='translate(3 2)' d='M3 2 C7 2 13 6 15.5 12 C17 16 14 19.5 10.5 18 C7 16.5 5 10 2.4 4.6 C1.8 3.2 2 2 3 2Z'/>",
    // 水墨武侠：选项起首同款短竖笔，向右上斜、上实下枯。
    'brush-tick': "<defs><linearGradient id='t' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#000'/><stop offset='.5' stop-color='#000'/><stop offset='.8' stop-color='#000' stop-opacity='.4'/><stop offset='1' stop-color='#000' stop-opacity='0'/></linearGradient></defs><rect x='9.5' y='4.2' width='5' height='19' rx='2' fill='url(#t)' transform='skewY(-8)'/>",
    seal: "<rect x='6.5' y='6.5' width='11' height='11' rx='1.4'/>",
    // 童话小镇的草莓：籽镂空（evenodd），单色遮罩下也认得出。
    strawberry: "<path fill-rule='evenodd' d='M12 6.5C17.5 6.5 20 10 18.6 14.8C17.4 18.8 14 21.6 12 22.5C10 21.6 6.6 18.8 5.4 14.8C4 10 6.5 6.5 12 6.5ZM8.6 11.5a.75 1.05 0 1 0 1.5 0a.75 1.05 0 1 0-1.5 0ZM14 11.5a.75 1.05 0 1 0 1.5 0a.75 1.05 0 1 0-1.5 0ZM11.25 14.4a.75 1.05 0 1 0 1.5 0a.75 1.05 0 1 0-1.5 0ZM9.1 17.2a.7 1 0 1 0 1.4 0a.7 1 0 1 0-1.4 0ZM13.5 17.2a.7 1 0 1 0 1.4 0a.7 1 0 1 0-1.4 0Z'/><path d='M6.6 6.6L10.2 6.4L12 2.2L13.8 6.4L17.4 6.6L14.4 8.6H9.6Z'/>",
    // 心理恐怖平时是蝴蝶结，崩坏后换成一只眼（瞳孔镂空）。
    ribbon: "<path d='M12 10.5C9.5 7 5.5 5 3.5 6.5C2 7.6 2.4 12.4 4 13.6C6 15 9.6 13.4 12 11.5ZM12 10.5C14.5 7 18.5 5 20.5 6.5C22 7.6 21.6 12.4 20 13.6C18 15 14.4 13.4 12 11.5Z'/><circle cx='12' cy='11' r='2.3'/><path d='M10.8 12.5L8 19.5L10.2 18.6L11.2 20.6L12.4 13ZM13.2 12.5L16 19.5L13.8 18.6L12.8 20.6L11.6 13Z'/>",
    'blood-drop': "<path d='M12 2.5C15.5 8 18.5 11.6 18.5 15.4A6.5 6.5 0 0 1 5.5 15.4C5.5 11.6 8.5 8 12 2.5Z'/>",
    eye: "<path fill-rule='evenodd' d='M1.8 12C5 6.8 8.4 5 12 5S19 6.8 22.2 12C19 17.2 15.6 19 12 19S5 17.2 1.8 12ZM12 8.4A3.6 3.6 0 1 0 12 15.6A3.6 3.6 0 1 0 12 8.4Z'/><circle cx='12' cy='12' r='1.8'/>",
    // 全息投影：四角折线围住一颗菱形；废土锈铁：警示三角，感叹号镂空。
    reticle: "<path fill='none' stroke='#000' stroke-width='2' d='M3.5 8V3.5H8M16 3.5H20.5V8M20.5 16V20.5H16M8 20.5H3.5V16'/><path d='M12 7.5L16.5 12L12 16.5L7.5 12Z'/>",
    hazard: "<path fill-rule='evenodd' d='M12 2.6L22.6 20.8H1.4ZM11 8.6H13L12.7 14.8H11.3ZM12 16.2A1.3 1.3 0 1 0 12 18.8A1.3 1.3 0 1 0 12 16.2Z'/>",
    heart: "<path d='M12 20.5C5.5 16 2.5 12.4 2.5 8.6C2.5 5.8 4.7 3.8 7.3 3.8C9.3 3.8 10.9 4.9 12 6.6C13.1 4.9 14.7 3.8 16.7 3.8C19.3 3.8 21.5 5.8 21.5 8.6C21.5 12.4 18.5 16 12 20.5Z'/>",
    // 可盐可甜：一只圆润的天使右翼（与皮肤徽记同一造型的缩小单色版）。
    'angel-wing': "<path transform='translate(2.8 15.2) rotate(-14) scale(.17)' d='M24 -26 C46 -42 70 -58 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 22 58 14 47 C-2 42 -12 24 -11 8 C-10 -6 4 -18 24 -26 Z'/>",
});

// 只做上下轻点，不左右摇摆、不旋转。
const ANIMATIONS: Readonly<Record<WaitMarkAnimation, { keyframes: string; timing: string; origin: string }>> = Object.freeze({
    tap: { keyframes: '0%,100%{transform:translateY(-1.5px);}50%{transform:translateY(2.5px);}', timing: '1.5s cubic-bezier(.45,0,.55,1) infinite', origin: '50% 50%' },
    'tap-soft': { keyframes: '0%,100%{transform:translateY(-1px);opacity:.45;}50%{transform:translateY(2px);opacity:1;}', timing: '1.8s ease-in-out infinite', origin: '50% 50%' },
    'tap-hop': { keyframes: '0%,100%{transform:translateY(0) scale(1.08,.92);}15%{transform:translateY(0) scale(1);}45%{transform:translateY(-4px);}75%{transform:translateY(0) scale(1);}', timing: '1.4s ease-in-out infinite', origin: '50% 100%' },
    'tap-steps': { keyframes: '0%{transform:translateY(0);}25%{transform:translateY(-4px);}50%{transform:translateY(0);}75%{transform:translateY(1.5px) scale(1.12,.86);}', timing: '.9s steps(1,end) infinite', origin: '50% 100%' },
    'tap-breath': { keyframes: '0%,100%{opacity:.35;}50%{opacity:1;}', timing: '2.4s ease-in-out infinite', origin: '50% 50%' },
});

export function waitMarkShapeUrl(shape: string): string {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>${WAIT_MARK_SHAPES[shape] ?? WAIT_MARK_SHAPES.diamond}</svg>`;
    return `url("data:image/svg+xml,${svg.replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}")`;
}

export const waitMark = (shape: string, color: string, animation: WaitMarkAnimation = 'tap'): WaitMark => ({ shape, color, animation });

/** 一枚符号的 CSS 变量声明（不含选择器） */
export function waitMarkVars(mark: WaitMark): string {
    const animation = ANIMATIONS[mark.animation];
    return `--igs-cw-mask:${waitMarkShapeUrl(mark.shape)};--igs-cw-anim:igs-cw-${mark.animation} ${animation.timing};--igs-cw-origin:${animation.origin};--igs-cw-color:${mark.color};`;
}

/** 皮肤的符号变量规则 */
export function waitMarkCss(skin: string, mark: WaitMark): string {
    return `${rootScope(skin)}{${waitMarkVars(mark)}}`;
}

/** 所有皮肤共用的符号骨架（关键帧 + ::after） */
export const WAIT_MARK_BASE_CSS = [
    ...Object.entries(ANIMATIONS).map(([id, animation]) => `@keyframes igs-cw-${id}{${animation.keyframes}}`),
    '@keyframes igs-cw-in{0%{opacity:0;}100%{opacity:1;}}',
    `${ROOT} .igs-text[data-igs-wait]::after{content:"";display:inline-block;width:.9em;height:.9em;margin-left:.25em;vertical-align:middle;pointer-events:none;background-color:var(--igs-cw-color,currentColor);-webkit-mask:var(--igs-cw-mask) center/contain no-repeat;mask:var(--igs-cw-mask) center/contain no-repeat;transform-origin:var(--igs-cw-origin,50% 50%);animation:var(--igs-cw-anim),igs-cw-in .35s ease-out backwards;}`,
    `${ROOT} .igs-text[data-igs-wait][data-igs-typewriter="running"]::after{opacity:0;animation:none;}`,
    `@media (prefers-reduced-motion: reduce){${ROOT} .igs-text[data-igs-wait]::after{animation:none!important;}}`,
].join('\n');
