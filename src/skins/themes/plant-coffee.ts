// 移植自 qzGaLSystem（原作者授权）：dialog-theme-skins.js（植物咖啡段）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目；
// 素材失败回退色取自 dialog-skin-style.js。素材见 assets/skins/plant-coffee/。
import { fallbackCss, skinAsset } from '../assets';
import { buildSlicedDialogSkinCss, halo, hudFill as fillMix, hudPx as s, ring } from '../frame';
import { imageChoiceRules } from '../parts/choices';
import { FONT_QUICKSAND, FONT_WENKAI_LITE } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';
import { titleCardScope, titleCardSurface, titlePill } from '../parts/title-card';

const ID = 'plant-coffee';
const asset = (file: string) => skinAsset(ID, file);

const dialogCss = buildSlicedDialogSkinCss(ID, {
    dialog: { height: 177, left: 130, right: 130, slice: [130, 130] },
    text: { top: 24, speakerTop: 34, right: 44, bottom: 20, left: 42 },
    plate: { height: 42, left: 31, right: 31, slice: [35, 35], x: 62, rise: 12, lineHeight: 42, padding: '0 30px', minWidth: 124 },
    nameCss: 'font-size:15px;font-weight:600;letter-spacing:.2em;text-indent:.2em;text-shadow:0 1px 0 rgba(58,40,34,.55);',
    textCss: `letter-spacing:.06em;${halo('#f6f1eb')}`,
}, { dialog: asset('dialog.png'), name: asset('name.png') });

// 过场标题卡（P10，移植自 fx-title-themes.js 的 TITLE_EXTRAS）
const TITLE = titleCardScope(ID);
const TITLE_CARD_CSS = [
    ...titleCardSurface(ID, 'background:#f6f1eb;border:1.5px solid #5c4949;border-radius:18px;box-shadow:0 3px 0 rgba(92,73,73,.2);'),
    `${TITLE} .stgal-title-sub{${titlePill('#a5bf6b', '#fff')}}`,
].join('\n');

export const plantCoffee: SkinDef = {
    id: ID,
    titleCard: { css: TITLE_CARD_CSS },
    name: '植物咖啡',
    desc: '奶咖色纸面缀着绿植与咖啡杯，深棕名牌配嫩芽绿，午后小店的松弛感。',
    tone: 'light',
    palette: { bg: '#f3ecdf', fg: '#5b4643', bar: '#ece2d6', stage: ['#f3ecdf', '#e2d6c4'], logBg: '#f6f1eb', accent: '#7f8a55', accentFg: '#f6ecd9', nameBg: '#5c4a4a', nameFg: '#f6ecd9' },
    logReader: { ring: 'inset 0 0 0 1px #9aa87a', radius: 16, plate: '#e8dfcf', chip: { radius: 99, bg: '#e1e4cf', ink: '#6a7543' } },
    typography: {
        nameAlign: 'center', nameFont: FONT_QUICKSAND, textFont: FONT_WENKAI_LITE, thoughtFont: FONT_WENKAI_LITE, narrationFont: FONT_WENKAI_LITE,
        nameColor: '#f6ecd9', textColor: '#5b4643', thoughtColor: '#7f8a55', narrationColor: '#7a6660',
    },
    waitMark: waitMark('leaf', '#6f8446'),
    dialogCss,
    choiceCss: imageChoiceRules(ID, { source: 57, slice: [18, 30, 20, 30], height: 46, padding: '0 34px', css: 'color:#5b4643;letter-spacing:.08em;', hover: 'color:#fff;text-shadow:0 1px 0 rgba(70,96,36,.45);', active: 'color:#fff;' },
        [asset('choice.png'), asset('choice-hover.png'), asset('choice-active.png')]),
    hud: {
        neutral: '#a49186',
        panel: `background:#f6f1eb;border:1.5px solid #5c4949;border-radius:${s(18)};box-shadow:0 ${s(3)} 0 rgba(92,73,73,.2);`,
        ink: '#5b4643',
        emotion: `padding:${s(2)} ${s(12)} ${s(2)} ${s(22)};border:1.5px solid #5c4949;border-radius:999px;background:radial-gradient(rgba(255,255,255,.3) 1px,transparent 1.4px) 0 0/5px 5px,#a5bf6b;color:#fff;letter-spacing:.1em;text-shadow:0 1px 0 rgba(70,96,36,.45);position:relative;`,
        emotionBefore: `content:"";position:absolute;left:${s(8)};top:50%;width:${s(8)};height:${s(8)};margin-top:${s(-4)};border-radius:0 100% 0 100%;background:#f6f1eb;transform:rotate(-12deg);`,
        avatar: `filter:${ring('#f6f1eb', 2)} ${ring('#5c4949', 1.5)};`,
        badge: `content:"";position:absolute;right:${s(-3)};bottom:${s(-2)};width:${s(12)};height:${s(12)};border-radius:0 100% 0 100%;background:#a5bf6b;box-shadow:0 0 0 1.5px #5c4949;transform:rotate(-12deg);`,
        placeholder: 'background:#ece2d6;color:#5c4949;',
        placeholderSvg: 'fill:#a5bf6b;stroke:#5c4949;stroke-width:1.5;',
        track: `height:${s(8)};border:1.5px solid #5c4949;border-radius:999px;background:#ece2d6;`,
        fill: `background:radial-gradient(rgba(255,255,255,.28) 1px,transparent 1.4px) 0 0/4px 4px,${fillMix(90, '#a5bf6b')} !important;border-radius:999px;`,
    },
    item: {
        mention: '#566f25',
        ink: '#5b4643',
        card: 'background:#f6f1eb;border:1.5px solid #5c4949;border-radius:18px;box-shadow:0 3px 0 rgba(92,73,73,.22);padding:8px 18px 8px 14px;',
        before: 'right:11px;top:7px;width:11px;height:11px;border-radius:0 100% 0 100%;transform:rotate(-12deg);box-shadow:0 0 0 1.5px #5c4949;',
        after: 'left:10px;right:10px;bottom:3px;height:0;border-bottom:1.5px dotted #c9b8a8;',
        icon: 'background:#ece2d6;border-radius:12px;color:#5c4949;',
        desc: 'color:#76625e;opacity:1;',
    },
    extraCss: fallbackCss(ID, { paper: '#f4efe9', edge: '#5c4949', plate: '#5c4a4a', choice: '#ede7e1', hover: '#a0c568', active: '#6b5b5b' }),
};
