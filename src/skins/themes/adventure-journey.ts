// 移植自 qzGaLSystem（原作者授权）：dialog-theme-skins.js（冒险旅途段）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目；
// 素材失败回退色取自 dialog-skin-style.js。素材见 assets/skins/adventure-journey/。
import { fallbackCss, skinAsset } from '../assets';
import { buildSlicedDialogSkinCss, halo, hudFill as fillMix, hudPx as s, ring } from '../frame';
import { imageChoiceRules } from '../parts/choices';
import { FONT_CINZEL, FONT_NEO_ZHISONG } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';
import { titleCardScope, titleCardSurface } from '../parts/title-card';

const ID = 'adventure-journey';
const asset = (file: string) => skinAsset(ID, file);

const dialogCss = buildSlicedDialogSkinCss(ID, {
    dialog: { height: 170, left: 48, right: 48, slice: [48, 48] },
    text: { top: 26, speakerTop: 34, right: 44, bottom: 20, left: 44 },
    plate: { height: 50, left: 41, right: 41, slice: [56, 56], x: 34, rise: 26, lineHeight: 50, padding: '0 50px', minWidth: 176 },
    nameCss: 'font-size:16px;font-weight:600;letter-spacing:.2em;text-indent:.2em;text-shadow:0 1px 0 rgba(20,12,6,.75);',
    textCss: `letter-spacing:.05em;${halo('#e6dccb')}`,
}, { dialog: asset('dialog.png'), name: asset('name.png') });

// 过场标题卡（P10，移植自 fx-title-themes.js 的 TITLE_EXTRAS）
const TITLE = titleCardScope(ID);
const TITLE_CARD_CSS = [
    ...titleCardSurface(ID, 'background:linear-gradient(180deg,#4d3c32,#3a2d26);border:2px solid #2a201b;border-radius:6px;box-shadow:inset 0 0 0 1px #b98a5a,inset 0 0 0 4px #3a2d26,inset 0 0 0 5px rgba(217,170,110,.45),0 3px 8px rgba(0,0,0,.35);color:#ecdcbc;text-shadow:0 2px 4px rgba(0,0,0,.5);'),
    `${TITLE} .stgal-title-sub{color:#e0b06e;}`,
].join('\n');

export const adventureJourney: SkinDef = {
    id: ID,
    titleCard: { css: TITLE_CARD_CSS },
    name: '冒险旅途',
    desc: '旧地图色的纸面压着深棕皮革边，铜扣名牌和罗盘指针，像一本冒险手账。',
    tone: 'light',
    palette: { bg: '#e9dfc7', fg: '#45372d', bar: '#ddd1b8', stage: ['#e9dfc7', '#cbbd9f'], logBg: '#f1e9d6', accent: '#4b5b3a', accentFg: '#f3ead2', nameBg: '#433831', nameFg: '#f0dcb8' },
    logReader: { ring: 'inset 0 0 0 1px #a08a62, 0 0 0 3px #e9dfc7, 0 0 0 4px #c9b890', radius: 5, plate: '#ded2b6', chip: { radius: 4, bg: '#d6c9a8', ink: '#6c4a22' } },
    typography: {
        nameAlign: 'center', nameFont: FONT_CINZEL, textFont: FONT_NEO_ZHISONG, thoughtFont: FONT_NEO_ZHISONG, narrationFont: FONT_NEO_ZHISONG,
        nameColor: '#f0dcb8', textColor: '#45372d', thoughtColor: '#9a6a2c', narrationColor: '#6c5b4d',
    },
    waitMark: waitMark('compass', '#9a6a2c'),
    dialogCss,
    choiceCss: imageChoiceRules(ID, { source: 78, slice: [24, 80, 24, 80], height: 54, padding: '0 60px', css: 'color:#efdfc3;letter-spacing:.12em;text-shadow:0 1px 2px rgba(0,0,0,.5);', hover: 'color:#3f3027;text-shadow:none;', active: 'color:#fff4dc;' },
        [asset('choice.png'), asset('choice-hover.png'), asset('choice-active.png')]),
    hud: {
        neutral: '#d9c3a0',
        panel: `background:linear-gradient(180deg,#4d3c32,#3a2d26);border:2px solid #2a201b;border-radius:${s(6)};box-shadow:inset 0 0 0 1px #b98a5a,inset 0 0 0 ${s(4)} #3a2d26,inset 0 0 0 ${s(5)} rgba(217,170,110,.45),0 3px 8px rgba(0,0,0,.35);`,
        ink: '#ecdcbc',
        emotion: `min-height:${s(24)};padding:0 ${s(24)};border:0;border-radius:0;border-image:url("${asset('tag.png')}") 0 56 fill / 0 ${s(20)} stretch;background:transparent;color:#f0dcb8;line-height:${s(24)};letter-spacing:.14em;`,
        avatar: `filter:${ring('#b98a5a', 2)} ${ring('#2a201b', 1.5)};`,
        badge: `content:"";position:absolute;left:50%;bottom:${s(-6)};width:${s(10)};height:${s(10)};margin-left:${s(-5)};background:#c8893a;border:1.5px solid #2a201b;transform:rotate(45deg);`,
        placeholder: 'background:radial-gradient(circle at 50% 35%,#6a5242,#3a2d26);box-shadow:inset 0 0 0 1.5px #b98a5a;color:#d9aa6e;',
        placeholderSvg: 'stroke:#d9aa6e;stroke-width:1.9;',
        track: `height:${s(7)};border:1px solid #b98a5a;border-radius:1px;background:#241a15;`,
        fill: `background:linear-gradient(180deg,rgba(255,236,200,.35) 0 1px,transparent 1px),${fillMix(90, '#c8893a')} !important;border-radius:0;`,
    },
    item: {
        mention: '#ffc56e',
        ink: '#ecdcbc',
        // 皮革卡片 + 一圈缝线 + 菱形铜铆钉。
        card: 'background:linear-gradient(180deg,#4d3c32,#3a2d26);border:2px solid #2a201b;border-radius:6px;box-shadow:inset 0 0 0 1px #b98a5a,0 3px 8px rgba(0,0,0,.35);padding:9px 14px 9px 20px;',
        before: 'left:7px;top:50%;width:8px;height:8px;margin-top:-4px;border:1.5px solid #2a201b;transform:rotate(45deg);z-index:1;',
        after: 'inset:4px;border:1px dashed #8f6c45;border-radius:3px;',
        icon: 'background:radial-gradient(circle at 50% 35%,#6a5242,#3a2d26);border-radius:4px;box-shadow:inset 0 0 0 1.5px #b98a5a;color:#d9aa6e;',
        desc: 'color:#d3c19c;opacity:1;',
    },
    extraCss: fallbackCss(ID, { paper: '#d9cfbe', edge: '#3a2d26', plate: '#433831', choice: '#473d37', hover: '#d2c9ba', active: '#9b692f', tag: '#433831' }),
};
