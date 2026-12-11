// 移植自 qzGaLSystem（原作者授权）：classic-dialog-skin.js / classic-dialog-assets.js（西欧古典）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目；
// 素材失败回退色取自 dialog-skin-style.js。素材见 assets/skins/western-classic/。
import { fallbackCss, skinAsset } from '../assets';
import { buildSlicedDialogSkinCss, hudFill as fillMix, hudPx as s, ring } from '../frame';
import { imageChoiceRules } from '../parts/choices';
import { FONT_CINZEL, FONT_SERIF } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';

const ID = 'western-classic';
const asset = (file: string) => skinAsset(ID, file);

// 姓名牌素材 65×68，可见牌面在上方 0–57px；按 52px 高等比缩放后两端 50px，牌面约 44px。
const dialogCss = buildSlicedDialogSkinCss(ID, {
    dialog: { height: 184, left: 110, right: 110, slice: [110, 110] },
    text: { top: 24, speakerTop: 34, right: 44, bottom: 20, left: 44 },
    plate: { height: 52, left: 50, right: 50, slice: [65, 65], x: 60, rise: 22, lineHeight: 44, padding: '0 42px', minWidth: 150 },
    nameCss: 'font-size:15px;font-weight:600;letter-spacing:.22em;text-indent:.22em;text-shadow:0 1px 0 rgba(255,236,190,.42);',
    textCss: 'letter-spacing:.06em;text-shadow:0 1px 2px rgba(0,0,0,.75),0 0 4px rgba(20,22,14,.6);',
}, { dialog: asset('dialog.png'), name: asset('name.png') });

export const westernClassic: SkinDef = {
    id: ID,
    name: '西欧古典',
    desc: '墨绿油画框镶金色卷草，羊皮纸名牌，像一页古典小说插画。',
    tone: 'dark',
    palette: { bg: '#2a2d21', fg: '#f2e5c4', bar: '#2e2218', stage: ['#3b3b2a', '#1f2018'], logBg: '#23241b', accent: '#b8903f', accentFg: '#2e2218', nameBg: '#cdb88a', nameFg: '#2e2218' },
    logReader: { ring: 'inset 0 0 0 1px #b8903f, 0 0 0 3px #121212, 0 0 0 4px #46433a', plate: '#24221e', chip: { radius: 2, ink: '#d9b061' } },
    typography: {
        nameAlign: 'center', nameFont: FONT_CINZEL, textFont: FONT_SERIF, thoughtFont: FONT_SERIF, narrationFont: FONT_SERIF,
        nameColor: '#2e2218', textColor: '#f2e5c4', thoughtColor: '#c9b98f', narrationColor: '#ddd3b8',
    },
    waitMark: waitMark('fleuron', '#e2bd6b'),
    dialogCss,
    choiceCss: imageChoiceRules(ID, { source: 62, slice: [20, 40, 22, 40], height: 48, padding: '0 40px', css: 'color:#eadfbf;letter-spacing:.1em;text-shadow:0 1px 2px rgba(0,0,0,.55);', hover: 'color:#fff0c4;', active: 'color:#fff0c4;' },
        [asset('choice.png'), asset('choice-hover.png'), asset('choice-active.png')]),
    hud: {
        neutral: '#cdbd92',
        panel: `background:linear-gradient(180deg,rgba(63,67,50,.95),rgba(42,45,33,.95));border:1px solid #b8903f;border-radius:${s(5)};box-shadow:inset 0 0 0 2px rgba(38,31,23,.92),inset 0 0 0 3px rgba(255,214,128,.26),0 3px 10px rgba(0,0,0,.35);`,
        ink: '#eadfbf',
        emotion: `padding:${s(1)} ${s(16)};border:1px solid #8a6a32;border-radius:${s(3)};background:linear-gradient(180deg,#e6d7b3,#c9b386);color:#2e2218;font-weight:600;letter-spacing:.12em;position:relative;`,
        emotionBefore: `content:"";position:absolute;left:${s(5)};top:50%;width:${s(4)};height:${s(4)};margin-top:${s(-2)};background:#8a6a32;transform:rotate(45deg);`,
        emotionAfter: `content:"";position:absolute;right:${s(5)};top:50%;width:${s(4)};height:${s(4)};margin-top:${s(-2)};background:#8a6a32;transform:rotate(45deg);`,
        avatar: `filter:${ring('#d9b061', 1.5)} ${ring('#2a241a', 1)} ${ring('#b8903f', 1)};`,
        placeholder: 'background:radial-gradient(circle at 50% 35%,#4e5340,#2c2f22);color:#d9b061;',
        placeholderSvg: 'stroke:#d9b061;stroke-width:1.4;',
        track: `height:${s(6)};border:1px solid #b8903f;border-radius:${s(3)};background:rgba(0,0,0,.42);`,
        fill: `background:linear-gradient(180deg,rgba(255,240,200,.4),transparent 60%),${fillMix(90, '#d9b061')} !important;border-radius:${s(3)};`,
    },
    item: {
        mention: '#f0cd78',
        ink: '#eadfbf',
        card: 'background:#333726;border:1px solid #b8903f;border-radius:5px;box-shadow:inset 0 0 0 2px #262017,inset 0 0 0 3px #7a6232,0 3px 10px rgba(0,0,0,.35);padding:9px 15px 9px 14px;',
        before: 'left:4px;top:7px;bottom:7px;width:2px;',
        after: 'inset:0;background:linear-gradient(#d9b061,#d9b061) 5px 5px/5px 5px no-repeat,linear-gradient(#d9b061,#d9b061) calc(100% - 5px) 5px/5px 5px no-repeat,linear-gradient(#d9b061,#d9b061) 5px calc(100% - 5px)/5px 5px no-repeat,linear-gradient(#d9b061,#d9b061) calc(100% - 5px) calc(100% - 5px)/5px 5px no-repeat;',
        icon: 'background:radial-gradient(circle at 50% 35%,#4e5340,#2c2f22);border-radius:4px;box-shadow:inset 0 0 0 1px #b8903f;color:#d9b061;',
    },
    extraCss: fallbackCss(ID, { paper: '#3b3b2a', edge: '#b8903f', plate: '#cdb88a', choice: '#3c3929', hover: '#484827', active: '#3d3a28' }),
};
