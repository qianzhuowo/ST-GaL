// 移植自 qzGaLSystem（原作者授权）：dialog-theme-css-skins.js（魔法星夜段）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目。
// 旧版的学院配色（按世界观 / 说话角色切换 --igs-ma-*）未移植，变量回落到默认「星银」。
import { ROOT, buildDialogFrameCss, dialogScope, hudFill as fillMix, hudPx as s, ring, scalePx, stroke, svgUrl, NAME_TEXT, NO_CHROME } from '../frame';
import { choiceRules } from '../parts/choices';
import { FONT_CORMORANT, FONT_HUIWEN } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';
import { titleCardScope, titleMark } from '../parts/title-card';

const ID = 'magic-academy';
const scope = dialogScope(ID);

export const MAGIC_METAL = 'var(--igs-ma-metal,#cfd5f2)';
export const MAGIC_METAL_HI = 'var(--igs-ma-hi,#f3f1ff)';
export const MAGIC_VEIL = 'var(--igs-ma-veil,#1b1a44)';
export const magicTint = (color: string, percent: number): string => `color-mix(in srgb,${color} ${percent}%,transparent)`;
export const magicVeil = (percent: number): string => magicTint(MAGIC_VEIL, percent);
// 四芒星笔形（24×24），选项、状态栏等处复用。
export const MAGIC_SPARKLE_PATH = 'M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0Z';
export const MAGIC_SPARKLE_MASK = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${MAGIC_SPARKLE_PATH}"/></svg>`);
const sparkle = (x: number, y: number, size: number, opacity: number) => `<path d="${MAGIC_SPARKLE_PATH}" transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})" fill="#fff" fill-opacity="${opacity}"/>`;
const LINE_Y = 46;
const EMBLEM = { width: 64, height: 26 };
// 星徽作遮罩、填高光色：月牙开口朝右托住正中的四芒星，右侧两点小星。
const EMBLEM_MASK = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="26" viewBox="0 0 64 26"><mask id="m"><rect width="64" height="26" fill="#fff"/><circle cx="21.4" cy="11.6" r="6.4" fill="#000"/></mask><circle cx="18" cy="13" r="7.2" fill="#fff" mask="url(#m)"/>${sparkle(32, 13, 16, 1)}<circle cx="43.5" cy="8.5" r="1.1" fill="#fff"/><circle cx="46.5" cy="16" r=".75" fill="#fff" fill-opacity=".8"/></svg>`);
// 星座：六颗星以极淡的线相连，放在银线上方右侧的留白里。
const CONSTELLATION = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="132" height="36" viewBox="0 0 132 36"><path d="M4 26L30 14L58 20L86 6L124 16M58 20L66 32" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width=".7"/>${([[4, 26, 1.2], [30, 14, 1.6], [58, 20, 1.3], [86, 6, 1.8], [124, 16, 1.2], [66, 32, 1]] as const).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".75"/>`).join('')}</svg>`);
// 闪烁层：几颗四芒星散在留白与两侧边缘，避开正文。
const TWINKLE = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="184" viewBox="0 0 1000 184" preserveAspectRatio="none">${sparkle(150, 22, 11, 0.9)}${sparkle(352, 30, 7, 0.7)}${sparkle(612, 18, 8, 0.75)}${sparkle(28, 122, 8, 0.6)}${sparkle(974, 98, 9, 0.65)}${sparkle(950, 166, 6, 0.5)}</svg>`);
// 星尘：百分比坐标随框宽铺开，一张 SVG 一层背景。
const DUST = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">${([[6, 12, 1], [17, 34, 1.3], [24, 8, 0.8], [33, 40, 1], [46, 14, 1.1], [55, 32, 0.8], [68, 10, 1], [77, 38, 1.2], [93, 22, 0.9], [3, 72, 0.9], [97, 60, 1], [12, 92, 0.8], [88, 86, 0.9], [40, 94, 0.7], [64, 90, 0.8]] as const)
    .map(([x, y, r], i) => `<circle cx="${x}%" cy="${y}%" r="${r}" fill="#f0f0ff" fill-opacity="${i % 3 ? 0.5 : 0.85}"/>`).join('')}</svg>`);
// 薄纱下段偏黑：底色先压向近黑再做透明度，正文底更沉。
const veilDark = (percent: number, keep: number) => magicTint(`color-mix(in srgb,${MAGIC_VEIL} ${keep}%,#04040a)`, percent);
const halfLine = (dir: string) => `linear-gradient(${dir},transparent 3%,${magicTint(MAGIC_METAL, 70)} 34%)`;
const SIDE = `calc(50% - ${EMBLEM.width / 2 + 6}px) 1px`;

// 不用实心框，靠透明与星光营造神秘感：通栏薄纱自上而下由全透明渐入暮色，一道银线两端渐隐，正中月牙星徽；
// 线上方留白里放一小组淡星座，四芒星缓慢闪烁（只动透明度，减少动态时静止）。
const dialogCss = [
    buildDialogFrameCss(ID, {
        height: 184,
        text: { top: 58, speakerTop: 60, right: 72, bottom: 20, left: 72 },
        rise: 0,
        flush: true,
        frameCss: `background-color:transparent;background-image:${halfLine('90deg')},${halfLine('270deg')},${CONSTELLATION},${DUST},radial-gradient(ellipse 28% 70px at 50% ${LINE_Y}px,${magicTint(MAGIC_METAL, 16)},transparent),linear-gradient(180deg,transparent 0,${magicVeil(28)} ${LINE_Y}px,${veilDark(72, 45)} 43%,${veilDark(84, 30)});background-position:left ${LINE_Y}px,right ${LINE_Y}px,right 56px top 4px,0 0,0 0,0 0;background-size:${SIDE},${SIDE},132px 36px,100% 100%,100% 100%,100% 100%;background-repeat:no-repeat;${NO_CHROME}`,
        speakerCss: `left:56px;top:${LINE_Y - 38}px;${NAME_TEXT}max-width:calc(100% - 112px);height:34px;line-height:34px;padding:0 0 0 24px;background:none;border:0;font-size:21px;font-weight:400;letter-spacing:.1em;text-shadow:${stroke('rgba(8,8,30,.45)')},0 0 12px ${magicTint(MAGIC_METAL_HI, 55)};`,
        textCss: `letter-spacing:.06em;text-shadow:${stroke('rgba(8,8,30,.4)')},0 1px 2px rgba(6,6,24,.85);`,
    }),
    scalePx(`${scope} .igs-speaker::before{content:"";position:absolute;left:2px;top:50%;width:13px;height:13px;margin-top:-7px;background:${MAGIC_METAL_HI};-webkit-mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;filter:drop-shadow(0 0 3px ${magicTint(MAGIC_METAL_HI, 80)});}`),
    scalePx(`${scope}::after{content:"";position:absolute;left:50%;top:${LINE_Y - EMBLEM.height / 2}px;width:${EMBLEM.width}px;height:${EMBLEM.height}px;transform:translateX(-50%);background:${MAGIC_METAL_HI};-webkit-mask:${EMBLEM_MASK} center/100% 100% no-repeat;mask:${EMBLEM_MASK} center/100% 100% no-repeat;filter:drop-shadow(0 0 4px ${magicTint(MAGIC_METAL_HI, 75)});pointer-events:none;}`),
    `${scope}::before{content:"";position:absolute;inset:0;background:${TWINKLE} 0 0/100% 100% no-repeat;pointer-events:none;opacity:.5;animation:igs-ma-twinkle 4.8s ease-in-out infinite alternate;will-change:opacity;}`,
    '@keyframes igs-ma-twinkle{0%{opacity:.25}55%{opacity:.9}100%{opacity:.5}}',
    `${ROOT}[data-igs-paused] .igs-dialog[data-igs-dialog-skin="${ID}"]::before{animation-play-state:paused;}`,
    `@media (prefers-reduced-motion: reduce){${scope}::before{animation:none;opacity:.6;}}`,
    // 窄屏左右留白减半，正文多出一两个字宽；姓名随之左移。
    `@container stgal-stage (max-width:640px){${scalePx(`${scope},${scope}[data-igs-has-speaker="1"]{padding-left:36px;padding-right:36px;}${scope} .igs-speaker{left:24px;max-width:calc(100% - 48px);}`)}}`,
].join('\n');

// 过场标题卡（P10，移植自 fx-title-themes.js 的 TITLE_EXTRAS）
const TITLE = titleCardScope(ID);
const TITLE_CARD_CSS = [
    `${TITLE} .stgal-title-main::before,${TITLE} .stgal-title-main::after{${titleMark(13, MAGIC_METAL_HI, MAGIC_SPARKLE_MASK)}filter:drop-shadow(0 0 4px ${magicTint(MAGIC_METAL_HI, 80)});}`,
].join('\n');

export const magicAcademy: SkinDef = {
    id: ID,
    titleCard: { css: TITLE_CARD_CSS },
    name: '魔法星夜',
    desc: '暮色薄纱上一道银线，正中月牙星徽，淡星座与四芒星缓缓闪烁。',
    tone: 'dark',
    palette: { bg: '#121230', fg: '#ecebf7', bar: '#1b1a40', stage: ['#2a2860', '#0c0b22'], logBg: '#0f0f28', accent: '#8d95e0', accentFg: '#0c0b22', nameBg: 'rgba(120,128,210,.5)', nameFg: '#f3f1ff' },
    logReader: { ring: 'inset 0 0 0 1px var(--igs-ma-metal,#cfd5f2)', radius: 6, plate: '#20212c', chip: { radius: 99, ink: 'var(--igs-ma-metal,#cfd5f2)' } },
    typography: {
        nameAlign: 'left', nameFont: FONT_CORMORANT, textFont: FONT_HUIWEN, thoughtFont: FONT_HUIWEN, narrationFont: FONT_HUIWEN,
        nameColor: '#f1effb', textColor: '#ecebf7', thoughtColor: '#b8c3ff', narrationColor: '#c9c7dd',
    },
    waitMark: waitMark('crescent', '#f0cf78'),
    dialogCss,
    choiceCss: choiceRules(ID, {
        '': `box-sizing:border-box;min-height:44px;padding:10px 44px;border:0;border-radius:0;background:linear-gradient(90deg,transparent,${magicTint(MAGIC_METAL, 60)},transparent) left top/100% 1px no-repeat,linear-gradient(90deg,transparent,${magicTint(MAGIC_METAL, 35)},transparent) left bottom/100% 1px no-repeat,linear-gradient(90deg,transparent,${magicVeil(74)} 20%,${magicVeil(74)} 80%,transparent);box-shadow:none;color:#ecebf7;letter-spacing:.12em;text-shadow:0 1px 3px rgba(6,6,24,.85);`,
        '::before': `content:"";position:absolute;left:50%;top:-5px;width:10px;height:10px;margin-left:-5px;background:${MAGIC_METAL_HI};-webkit-mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;opacity:.55;transition:opacity .2s,filter .2s;`,
        ':hover': `background:linear-gradient(90deg,transparent,${magicTint(MAGIC_METAL_HI, 90)},transparent) left top/100% 1px no-repeat,linear-gradient(90deg,transparent,${magicTint(MAGIC_METAL_HI, 55)},transparent) left bottom/100% 1px no-repeat,radial-gradient(ellipse 45% 120% at 50% 50%,${magicTint(MAGIC_METAL, 22)},transparent),linear-gradient(90deg,transparent,${magicVeil(84)} 16%,${magicVeil(84)} 84%,transparent);color:#fff;text-shadow:0 0 10px ${magicTint(MAGIC_METAL_HI, 60)},0 1px 3px rgba(6,6,24,.85);`,
        ':hover::before': `opacity:1;filter:drop-shadow(0 0 4px ${MAGIC_METAL_HI});`,
        ':active': 'transform:translateY(1px);',
    }),
    hud: {
        neutral: '#c8c6dc',
        toast: `background:linear-gradient(180deg,${magicVeil(82)},${magicVeil(90)});border:0;border-bottom:1px solid ${magicTint(MAGIC_METAL, 65)};border-radius:0;box-shadow:0 0 14px ${magicTint(MAGIC_METAL_HI, 22)};color:#ecebf7;`,
        panel: `background:linear-gradient(90deg,${magicTint(MAGIC_METAL, 60)},transparent) left top/100% 1px no-repeat,linear-gradient(90deg,${magicTint(MAGIC_METAL, 40)},transparent) left bottom/100% 1px no-repeat,linear-gradient(90deg,${magicVeil(80)},${magicVeil(56)} 70%,transparent);border:0;border-radius:0;box-shadow:none;`,
        ink: '#e6e4f2',
        emotion: `padding:${s(1)} ${s(4)} ${s(1)} ${s(16)};border:0;border-bottom:1px solid ${magicTint(MAGIC_METAL, 65)};border-radius:0;background:transparent;color:#f1effa;letter-spacing:.14em;text-shadow:0 0 8px ${magicTint(MAGIC_METAL_HI, 60)},0 1px 3px rgba(0,0,0,.9);position:relative;`,
        emotionBefore: `content:"";position:absolute;left:0;top:50%;width:${s(9)};height:${s(9)};margin-top:${s(-4.5)};background:${MAGIC_METAL_HI};-webkit-mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;`,
        avatar: `filter:${ring(magicTint(MAGIC_METAL, 85), 1)} drop-shadow(0 0 5px ${magicTint(MAGIC_METAL_HI, 55)});`,
        placeholder: `background:radial-gradient(circle at 50% 30%,${magicTint(MAGIC_METAL, 30)},${magicVeil(90)});color:${MAGIC_METAL_HI};`,
        placeholderSvg: `stroke:${MAGIC_METAL_HI};stroke-width:1.1;`,
        track: `height:${s(2)};border:0;border-radius:0;background:${magicTint(MAGIC_METAL, 22)};overflow:visible;`,
        fill: `background:${fillMix(88, MAGIC_METAL_HI)} !important;border-radius:0;box-shadow:0 0 6px ${fillMix(92, MAGIC_METAL_HI)};`,
        value: 'font-weight:400;',
    },
    item: {
        mention: '#ffd98f',
        ink: '#e6e4f2',
        card: `background:${magicVeil(90)};border:0;border-radius:0;box-shadow:inset 0 1px 0 ${magicTint(MAGIC_METAL, 60)},inset 0 -1px 0 ${magicTint(MAGIC_METAL, 40)},0 4px 16px rgba(0,0,0,.4);padding-left:20px;padding-right:22px;-webkit-backdrop-filter:none;backdrop-filter:none;`,
        before: `left:7px;top:6px;width:11px;height:11px;background:var(--igs-item-mark);-webkit-mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;`,
        after: `right:8px;bottom:6px;width:9px;height:9px;background:${MAGIC_METAL};-webkit-mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;mask:${MAGIC_SPARKLE_MASK} center/contain no-repeat;`,
        icon: `background:radial-gradient(circle at 50% 30%,${magicTint(MAGIC_METAL, 30)},${magicVeil(95)});border-radius:3px;box-shadow:inset 0 0 0 1px ${magicTint(MAGIC_METAL, 55)};color:#f3f1ff;`,
    },
};
