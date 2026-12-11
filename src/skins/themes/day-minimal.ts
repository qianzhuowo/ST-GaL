// 移植自 qzGaLSystem（原作者授权）：dialog-theme-css-skins.js（日间简约段）；
// 状态栏、物品卡、选项、排版、点击等待符号分别取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目。
import { buildDialogFrameCss, dialogScope, hudFill as fillMix, hudPx as s, ring, scalePx, NAME_TEXT, NO_CHROME } from '../frame';
import { choiceRules } from '../parts/choices';
import { FONT_CORMORANT, FONT_NEO_XIHEI } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';
import { titleCardScope } from '../parts/title-card';

const ID = 'day-minimal';
const scope = dialogScope(ID);

// 还原作者 frame_message 的深色渐隐名条 + ××× 标记，正文底为半透明白。
const BAR = 32;
const dialogCss = [
    buildDialogFrameCss(ID, {
        height: 172,
        text: { top: 46, speakerTop: 46, right: 56, bottom: 22, left: 64 },
        rise: 0,
        flush: true,
        frameCss: `background-color:transparent;background-image:linear-gradient(90deg,#333 0,#383835 22%,#5f5e53 34%,rgba(150,149,130,.82) 46%,rgba(205,203,188,.45) 58%,rgba(255,255,255,0) 68%),linear-gradient(180deg,rgba(255,255,255,.8),rgba(250,249,244,.86));background-position:left top,left ${BAR}px;background-size:100% ${BAR}px,100% calc(100% - ${BAR}px);background-repeat:no-repeat;${NO_CHROME}-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);`,
        speakerCss: `left:64px;top:0;${NAME_TEXT}max-width:calc(60% - 64px);height:${BAR}px;line-height:${BAR}px;padding:0;background:none;border:0;font-size:16px;letter-spacing:.14em;text-shadow:0 1px 2px rgba(0,0,0,.45);`,
        textCss: 'letter-spacing:.06em;text-shadow:0 1px 0 rgba(255,255,255,.8);',
    }),
    scalePx(`${scope}::before{content:"\\00d7\\00d7\\00d7";position:absolute;left:18px;top:0;height:${BAR}px;line-height:${BAR}px;font:15px/${BAR}px "Microsoft YaHei",sans-serif;letter-spacing:1px;background:linear-gradient(90deg,#e0826c 0 33.3%,#ebe5d0 33.3% 66.6%,#b9c4a2 66.6%);-webkit-background-clip:text;background-clip:text;color:transparent;pointer-events:none;}`),
    scalePx(`${scope}::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,rgba(120,118,104,.5),rgba(120,118,104,.15));pointer-events:none;}`),
].join('\n');

const DAY_STRIPES = 'linear-gradient(90deg,#e0826c 0 3px,transparent 3px 5px,#d8d3bf 5px 8px,transparent 8px 10px,#b9c4a2 10px 13px)';

// 过场标题卡（P10，移植自 fx-title-themes.js 的 TITLE_EXTRAS）
const TITLE = titleCardScope(ID);
const TITLE_CARD_CSS = [
    `${TITLE}{left:0;right:auto;transform:none;min-width:0;max-width:86%;align-items:flex-start;padding:10px 96px 11px 24px;gap:2px;border:0;border-radius:0;box-shadow:none;color:#f7f5ee;text-shadow:0 1px 2px rgba(0,0,0,.45);background:linear-gradient(180deg,#e0826c 0 33.3%,#ebe5d0 33.3% 66.6%,#b9c4a2 66.6%) left top/4px 100% no-repeat,linear-gradient(90deg,#333,#3a3935 55%,rgba(95,94,83,.75) 78%,transparent);}`,
    `${TITLE}::before,${TITLE}::after{display:none;}`,
    `${TITLE} .stgal-title-main{padding-left:0;}`,
    `${TITLE} .stgal-title-sub{color:#ebe5d0;}`,
].join('\n');

export const dayMinimal: SkinDef = {
    id: ID,
    titleCard: { css: TITLE_CARD_CSS },
    name: '日间简约',
    desc: '白纱通栏配深色渐隐名条，三色小叉点缀，清爽的日常感。',
    tone: 'light',
    palette: { bg: '#f4f2ec', fg: '#3a3935', bar: '#e7e4da', stage: ['#efece4', '#d9d5c8'], logBg: '#f7f5ee', accent: '#3a3935', accentFg: '#f7f5ee', nameBg: '#3a3935', nameFg: '#f7f5ee' },
    logReader: { ring: 'inset 0 0 0 1px #cfd5df', radius: 12, plate: '#e8ebf0', chip: { radius: 99, bg: '#e3e8ef', ink: '#5a6a80' } },
    typography: {
        nameAlign: 'left', nameFont: FONT_CORMORANT, textFont: FONT_NEO_XIHEI, thoughtFont: FONT_NEO_XIHEI, narrationFont: FONT_NEO_XIHEI,
        nameColor: '#f7f5ee', textColor: '#3a3935', thoughtColor: '#b0503f', narrationColor: '#5f5d55',
    },
    waitMark: waitMark('caret', '#b0503f', 'tap-soft'),
    dialogCss,
    choiceCss: choiceRules(ID, {
        '': 'box-sizing:border-box;min-height:42px;padding:9px 40px 9px 44px;border:0;border-radius:0;background:linear-gradient(90deg,rgba(51,51,51,.9),rgba(62,62,58,.84) 70%,rgba(90,89,78,.78));box-shadow:0 1px 0 rgba(255,255,255,.35) inset;color:#f3f1ea;letter-spacing:.12em;',
        '::before': `content:"";position:absolute;left:14px;top:50%;width:13px;height:14px;margin-top:-7px;background:${DAY_STRIPES};`,
        ':hover': 'background:linear-gradient(90deg,#c9604c,#d27560 70%,#d98b74);color:#fff;',
        ':active': 'transform:translateX(2px);',
    }),
    hud: {
        neutral: '#8a8778',
        panel: `background:linear-gradient(180deg,#e0826c 0 33.3%,#d8d3bf 33.3% 66.6%,#b9c4a2 66.6%) left top/3px 100% no-repeat,rgba(255,255,255,.86);border:0;border-radius:0;box-shadow:0 1px 0 rgba(120,118,104,.35);padding-left:${s(12)};`,
        ink: '#3a3935',
        emotion: `padding:${s(2)} ${s(10)} ${s(2)} ${s(12)};border:0;border-radius:0;background:linear-gradient(#e0826c 0 0) left top/3px 100% no-repeat,#3a3935;color:#f7f5ee;letter-spacing:.14em;`,
        avatar: `filter:${ring('#f7f5ee', 1)} ${ring('#3a3935', 1)};`,
        placeholder: 'background:#e7e5dc;color:#8a8778;',
        placeholderSvg: 'stroke:#6f6d62;stroke-width:1.1;',
        track: `height:${s(3)};border:0;border-radius:0;background:rgba(58,57,53,.18);`,
        fill: `background:${fillMix(90, '#8a8778')} !important;border-radius:0;`,
        value: 'font-weight:400;letter-spacing:.04em;',
    },
    item: {
        mention: '#b84a35',
        ink: '#3a3935',
        card: 'background:#f7f5ee;border:0;border-radius:0;box-shadow:0 1px 0 #b9b6a6;padding-left:16px;',
        before: 'left:0;top:0;bottom:0;width:3px;background:linear-gradient(var(--igs-item-mark) 0 33.3%,#d8d3bf 33.3% 66.6%,#b9c4a2 66.6%);',
        icon: 'background:#e7e5dc;border-radius:0;color:#6f6d62;',
        desc: 'color:#6a675c;opacity:1;',
    },
};
