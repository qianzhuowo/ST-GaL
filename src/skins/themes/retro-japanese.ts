// 移植自 qzGaLSystem（原作者授权）：dialog-theme-skins.js（复古日式段）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目；
// 素材失败回退色取自 dialog-skin-style.js。素材见 assets/skins/retro-japanese/。
import { fallbackCss, skinAsset } from '../assets';
import { buildSlicedDialogSkinCss, halo, hudFill as fillMix, hudPx as s, ring } from '../frame';
import { imageChoiceRules } from '../parts/choices';
import { FONT_HUIWEN, FONT_WENKAI } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';
import { titleCardScope, titleCardSurface } from '../parts/title-card';

const ID = 'retro-japanese';
const asset = (file: string) => skinAsset(ID, file);
const ASSETS = { dialog: asset('dialog.png'), dialogCompact: asset('dialog-compact.png'), name: asset('name.png') };

// messgeframe_01 按 0.9 缩放（236→212），纸面上沿约在 y=32。正文从上沿下方直接起排，
// 压在两侧花簇上，靠纸色光晕保持可读；姓名牌骑在上沿。
// 窄屏改用九宫格素材 dialog-compact（2x 密度）：花簇放右上、左下两角并探出边框，正文区留出整块纸面；框拉高时花簇不变形。
// 自带窄屏几何，名牌已经缩好，不再叠加手机端缩放。
const wide = buildSlicedDialogSkinCss(ID, {
    dialog: { height: 212, left: 180, right: 171, slice: [200, 190] },
    // 左右两端的花簇在三片素材的两端（设计宽 180 / 171），正文区整块让开：旧版 left 58 / right 64 会压在花簇上
    text: { top: 44, speakerTop: 48, right: 150, bottom: 30, left: 176 },
    plate: { height: 42, left: 21, right: 21, slice: [20, 20], x: 168, rise: 14, lineHeight: 42, padding: '0 36px', minWidth: 150 },
    nameCss: 'font-size:16px;font-weight:600;letter-spacing:.24em;text-indent:.24em;text-shadow:0 1px 0 rgba(30,18,12,.7);',
    textCss: `letter-spacing:.06em;${halo('#f5ead3')}`,
}, ASSETS, { mobilePlate: 1 });
const compact = buildSlicedDialogSkinCss(ID, {
    dialog: { height: 188, nine: { asset: 'dialogCompact', slice: [138, 209, 71, 120], width: [69, 104.5, 35.5, 60], outset: [40, 0, 10.5, 0] } },
    text: { top: 26, speakerTop: 32, right: 26, bottom: 24, left: 24 },
    plate: { height: 34, left: 17, right: 17, slice: [20, 20], x: 16, rise: 15, lineHeight: 34, padding: '0 26px', minWidth: 112 },
    nameCss: 'font-size:14px;font-weight:600;letter-spacing:.2em;text-indent:.2em;text-shadow:0 1px 0 rgba(30,18,12,.7);',
    textCss: `letter-spacing:.04em;${halo('#f5ead3')}`,
}, ASSETS, { mobilePlate: 1 });

// 过场标题卡（P10，移植自 fx-title-themes.js 的 TITLE_EXTRAS）
const TITLE = titleCardScope(ID);
const TITLE_CARD_CSS = [
    ...titleCardSurface(ID, 'background:#f3e7cf;border:2px solid #6b4a36;border-radius:3px;box-shadow:inset 0 0 0 3px #f3e7cf,inset 0 0 0 4px #b98c5d,0 2px 6px rgba(0,0,0,.28);color:#4a3527;'),
    `${TITLE} .stgal-title-sub{color:#8e2c2c;}`,
].join('\n');

export const retroJapanese: SkinDef = {
    id: ID,
    titleCard: { css: TITLE_CARD_CSS },
    name: '复古日式',
    desc: '和纸色信笺两侧开着花簇，木色名牌与朱红笔触三角，大正浪漫的旧书信。',
    tone: 'light',
    palette: { bg: '#f1e6d2', fg: '#2f2119', bar: '#e6d6ba', stage: ['#f1e6d2', '#dcc7a5'], logBg: '#f5ecdc', accent: '#8e2c2c', accentFg: '#f8eedc', nameBg: '#69493e', nameFg: '#f6e6c4' },
    logReader: { ring: 'inset 0 0 0 1px #8a6a50, 0 0 0 3px #f1e6d2, 0 0 0 4px #c9b595', radius: 3, plate: '#e6d9c0', chip: { radius: 2, bg: '#efe2c8', ink: '#b8432f' } },
    typography: {
        nameAlign: 'center', nameFont: FONT_HUIWEN, textFont: FONT_WENKAI, thoughtFont: FONT_WENKAI, narrationFont: FONT_WENKAI,
        // 文楷笔画细，原 #46322a 压在纸色与花簇上偏淡；加深到 #2f2119 提高对比。
        nameColor: '#f6e6c4', textColor: '#2f2119', thoughtColor: '#2f6e58', narrationColor: '#6b5645',
    },
    waitMark: waitMark('triangle-brush', '#c23a24'),
    dialogCss: `${wide}\n@container stgal-stage (max-width:640px){\n${compact}\n}`,
    choiceCss: imageChoiceRules(ID, { source: 64, slice: [20, 96, 24, 40], height: 52, padding: '0 64px 6px 48px', css: 'color:#4a3527;letter-spacing:.14em;', hover: 'color:#f6e7c8;', active: 'color:#f6e7c8;' },
        [asset('choice.png'), asset('choice-hover.png'), asset('choice-active.png')]),
    hud: {
        neutral: '#8c7a66',
        panel: `background:#f3e7cf;border:2px solid #6b4a36;border-radius:${s(3)};box-shadow:inset 0 0 0 ${s(3)} #f3e7cf,inset 0 0 0 ${s(4)} #b98c5d,0 2px 6px rgba(0,0,0,.28);`,
        ink: '#4a3527',
        emotion: `min-height:${s(22)};padding:0 ${s(16)};border:0;border-radius:0;border-image:url("${asset('tag.png')}") 0 20 fill / 0 ${s(11)} stretch;background:transparent;color:#f6e6c4;line-height:${s(22)};letter-spacing:.16em;`,
        avatar: `filter:${ring('#c9a063', 2)} ${ring('#4a3527', 1.5)};`,
        badge: `content:"";position:absolute;right:${s(-4)};bottom:${s(-4)};width:${s(12)};height:${s(12)};border-radius:50%;background:radial-gradient(circle,#f0c64a 0 28%,#2f6e58 30% 100%);box-shadow:0 0 0 1.5px #4a3527;`,
        placeholder: 'background:radial-gradient(circle at 50% 38%,#f6ecd6,#e2cfa9);box-shadow:inset 0 0 0 2px #b98c5d;color:#6b4a36;',
        placeholderSvg: 'fill:#6b4a36;stroke:#6b4a36;',
        track: `height:${s(7)};border:1px solid #6b4a36;border-radius:0;background:#e2d3b5;`,
        fill: `background:linear-gradient(180deg,rgba(255,255,255,.22) 0 40%,transparent 40%),${fillMix(90, '#7a4e33')} !important;border-radius:0;`,
    },
    item: {
        mention: '#a63a2a',
        ink: '#4a3527',
        card: 'background:#f3e7cf;border:2px solid #6b4a36;border-radius:3px;box-shadow:inset 0 0 0 3px #f3e7cf,inset 0 0 0 4px #b98c5d,0 2px 6px rgba(0,0,0,.28);padding:10px 16px 10px 14px;',
        // 五圆硬币式的小章：中孔随动作换色。
        before: 'right:8px;top:7px;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle,var(--igs-item-mark) 0 28%,#2f6e58 30% 100%);box-shadow:0 0 0 1.5px #4a3527;',
        icon: 'background:radial-gradient(circle at 50% 38%,#f6ecd6,#e2cfa9);border-radius:3px;box-shadow:inset 0 0 0 2px #b98c5d;color:#6b4a36;',
        desc: 'color:#6f5846;opacity:1;',
    },
    extraCss: fallbackCss(ID, { paper: '#f2e4d0', edge: '#6b4a36', plate: '#69493e', choice: '#dbc2a6', hover: '#735241', active: '#635b3b', tag: '#69493e' }),
};
