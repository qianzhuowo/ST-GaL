// 移植自 qzGaLSystem（原作者授权）：dialog-theme-css-skins.js（温暖绘本段）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目。
import { buildDialogFrameCss, dialogScope, hudFill as fillMix, hudPx as s, ring, scalePx, NAME_TEXT } from '../frame';
import { choiceRules } from '../parts/choices';
import { FONT_WENKAI, FONT_YOZAI } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';
import { titleCardScope, titleCardSurface, titlePill } from '../parts/title-card';

const ID = 'warm-picturebook';
const scope = dialogScope(ID);

// 作者的异形姓名牌是「斜纹胶囊 + 断开的外描边」，用 CSS 重建，避免拉伸素材让斜纹变形。
// 外描边画在 ::after 上，靠 overflow:clip + overflow-clip-margin 露出牌外；不支持的浏览器只丢描边。
const INK = '#4f4a45';
const PAPER = '#f1ede9';
const dialogCss = [
    buildDialogFrameCss(ID, {
        height: 176,
        text: { top: 28, speakerTop: 36, right: 44, bottom: 26, left: 44 },
        rise: 22,
        frameCss: `background:${PAPER};border:2px solid ${INK};border-radius:14px;box-shadow:inset 0 -12px 0 #55514b,0 2px 0 rgba(79,74,69,.18);-webkit-backdrop-filter:none;backdrop-filter:none;`,
        speakerCss: `left:34px;top:-22px;${NAME_TEXT}overflow:clip;overflow-clip-margin:8px;min-width:210px;max-width:calc(100% - 68px);height:44px;line-height:44px;padding:0 42px 0 58px;background:repeating-linear-gradient(135deg,#5b5650 0 5px,${INK} 5px 10px);border:0;border-radius:22px;box-shadow:0 0 0 3px ${PAPER};font-size:17px;font-weight:500;letter-spacing:.16em;text-shadow:0 1px 0 #2f2b27,0 0 3px rgba(47,43,39,.6);`,
        textCss: 'letter-spacing:.05em;text-shadow:0 1px 0 rgba(255,255,255,.6);',
    }),
    scalePx(`${scope} .igs-speaker::before{content:"";position:absolute;left:26px;top:50%;width:12px;height:12px;margin-top:-6px;background:linear-gradient(#a6dcd4 0 0) 0 0/5px 5px,linear-gradient(#a6dcd4 0 0) 7px 0/5px 5px,linear-gradient(#a6dcd4 0 0) 0 7px/5px 5px,linear-gradient(#a6dcd4 0 0) 7px 7px/5px 5px;background-repeat:no-repeat;}`),
    scalePx(`${scope} .igs-speaker::after{content:"";position:absolute;inset:-6px;border:2px solid ${INK};border-radius:999px;pointer-events:none;-webkit-mask:linear-gradient(#000 0 0) left top/36% 50% no-repeat,linear-gradient(#000 0 0) right bottom/40% 50% no-repeat,linear-gradient(#000 0 0) right top/30px 100% no-repeat;mask:linear-gradient(#000 0 0) left top/36% 50% no-repeat,linear-gradient(#000 0 0) right bottom/40% 50% no-repeat,linear-gradient(#000 0 0) right top/30px 100% no-repeat;}`),
].join('\n');

const WARM_DOTS = 'linear-gradient(#a6dcd4 0 0) 0 0/5px 5px,linear-gradient(#a6dcd4 0 0) 7px 0/5px 5px,linear-gradient(#a6dcd4 0 0) 0 7px/5px 5px,linear-gradient(#a6dcd4 0 0) 7px 7px/5px 5px';

// 过场标题卡（P10，移植自 fx-title-themes.js 的 TITLE_EXTRAS）
const TITLE = titleCardScope(ID);
const TITLE_CARD_CSS = [
    ...titleCardSurface(ID, 'background:#f1ede9;border:2px solid #4f4a45;border-radius:14px;box-shadow:inset 0 -5px 0 #55514b,0 2px 0 rgba(79,74,69,.18);padding-bottom:10px;'),
    `${TITLE} .stgal-title-sub{${titlePill('#4f9a92', '#f4efe9')}}`,
].join('\n');

export const warmPicturebook: SkinDef = {
    id: ID,
    titleCard: { css: TITLE_CARD_CSS },
    name: '温暖绘本',
    desc: '米白纸面粗墨描边，斜纹胶囊名牌配薄荷小方块，像翻开一本童书。',
    tone: 'light',
    palette: { bg: '#f1ede9', fg: '#4f4a45', bar: '#e5dfd8', stage: ['#efe9e2', '#dcd3c8'], logBg: '#f4f0eb', accent: '#4f4a45', accentFg: '#f4efe9', nameBg: '#4f4a45', nameFg: '#f4efe9' },
    logReader: { ring: 'inset 0 0 0 1.5px #4f4a45', radius: 12, plate: '#f2e4ca', chip: { radius: 8, bg: '#f4dfb8', ink: '#4f4a45' } },
    typography: {
        nameAlign: 'center', nameFont: FONT_YOZAI, textFont: FONT_WENKAI, thoughtFont: FONT_WENKAI, narrationFont: FONT_WENKAI,
        nameColor: '#f4efe9', textColor: '#4f4a45', thoughtColor: '#4f9a92', narrationColor: '#706861',
    },
    waitMark: waitMark('star', '#4f9a92', 'tap-hop'),
    dialogCss,
    choiceCss: choiceRules(ID, {
        '': 'box-sizing:border-box;min-height:44px;padding:9px 44px 9px 50px;border:2px solid #4f4a45;border-radius:999px;background:#f1ede9;box-shadow:0 3px 0 rgba(79,74,69,.28);color:#4f4a45;font-weight:500;letter-spacing:.1em;',
        '::before': `content:"";position:absolute;left:22px;top:50%;width:12px;height:12px;margin-top:-6px;background:${WARM_DOTS};background-repeat:no-repeat;`,
        ':hover': 'border-color:#4f4a45;background:repeating-linear-gradient(135deg,#5b5650 0 5px,#4f4a45 5px 10px);box-shadow:0 0 0 3px #f1ede9,0 0 0 5px #4f4a45;color:#f4efe9;',
        ':active': 'transform:translateY(2px);box-shadow:0 0 0 3px #f1ede9,0 0 0 5px #4f4a45;',
    }),
    hud: {
        neutral: '#8c847c',
        panel: `background:#f1ede9;border:2px solid #4f4a45;border-radius:${s(14)};box-shadow:inset 0 ${s(-6)} 0 #55514b,0 2px 0 rgba(79,74,69,.18);padding-bottom:${s(12)};`,
        ink: '#4f4a45',
        emotion: `padding:${s(2)} ${s(12)} ${s(2)} ${s(24)};border:0;border-radius:999px;background:linear-gradient(#a6dcd4 0 0) ${s(9)} calc(50% - ${s(2.5)})/${s(4)} ${s(4)} no-repeat,linear-gradient(#a6dcd4 0 0) ${s(14)} calc(50% - ${s(2.5)})/${s(4)} ${s(4)} no-repeat,linear-gradient(#a6dcd4 0 0) ${s(9)} calc(50% + ${s(2.5)})/${s(4)} ${s(4)} no-repeat,linear-gradient(#a6dcd4 0 0) ${s(14)} calc(50% + ${s(2.5)})/${s(4)} ${s(4)} no-repeat,repeating-linear-gradient(135deg,#5b5650 0 4px,#4f4a45 4px 8px);box-shadow:0 0 0 2px #f1ede9,0 0 0 3.5px #4f4a45;color:#f4efe9;letter-spacing:.12em;margin:0 ${s(4)};`,
        avatar: `filter:${ring('#f1ede9', 2.5)} ${ring('#4f4a45', 1.5)};`,
        placeholder: 'background:repeating-linear-gradient(135deg,#e7e1da 0 4px,#ded7cf 4px 8px);color:#4f4a45;',
        placeholderSvg: 'fill:#f4efe9;stroke:#4f4a45;stroke-width:1.8;',
        track: `height:${s(9)};border:1.5px solid #4f4a45;border-radius:999px;background:#e3ddd6;`,
        fill: `background:repeating-linear-gradient(135deg,rgba(255,255,255,.22) 0 3px,transparent 3px 6px),${fillMix(90, '#f1ede9')} !important;border-radius:999px;`,
    },
    item: {
        mention: '#2c7a70',
        ink: '#4f4a45',
        card: 'background:#f1ede9;border:2px solid #4f4a45;border-radius:14px;box-shadow:inset 0 -6px 0 #55514b,0 2px 0 rgba(79,74,69,.18);padding-bottom:14px;',
        before: 'left:14px;bottom:0;width:26px;height:6px;border-radius:3px 3px 0 0;',
        icon: 'background:repeating-linear-gradient(135deg,#e7e1da 0 4px,#ded7cf 4px 8px);border-radius:10px;box-shadow:inset 0 0 0 1.5px #4f4a45;color:#4f4a45;',
        desc: 'color:#6c655e;opacity:1;',
    },
};
