// 移植自 qzGaLSystem（原作者授权）：dialog-theme-skins.js（超可爱粉段）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目；
// 素材失败回退色取自 dialog-skin-style.js。素材见 assets/skins/cute-pink/。
import { fallbackCss, skinAsset } from '../assets';
import { buildSlicedDialogSkinCss, halo, hudFill as fillMix, hudPx as s, maskCss, ring, stroke } from '../frame';
import { imageChoiceRules } from '../parts/choices';
import { FONT_YOZAI, FONT_ZCOOL_KUAILE } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';
import { HORROR_HEART_MASK } from './horror-psych';
import { titleCardScope, titleCardSurface, titlePill } from '../parts/title-card';

const ID = 'cute-pink';
const asset = (file: string) => skinAsset(ID, file);

const dialogCss = buildSlicedDialogSkinCss(ID, {
    dialog: { height: 215, left: 120, right: 145, slice: [120, 145] },
    text: { top: 34, speakerTop: 38, right: 54, bottom: 34, left: 50 },
    plate: { height: 58, left: 34, right: 85, slice: [40, 100], x: 30, rise: 32, lineHeight: 52, padding: '0 46px 0 40px', minWidth: 156 },
    nameCss: `font-size:17px;font-weight:700;letter-spacing:.14em;text-shadow:${stroke('#d4557c')},0 2px 0 #b03e64,0 3px 4px rgba(120,30,60,.35);`,
    textCss: `letter-spacing:.05em;${halo('rgba(255,255,255,.95)')}`,
}, { dialog: asset('dialog.png'), name: asset('name.png') });

// 过场标题卡（P10，移植自 fx-title-themes.js 的 TITLE_EXTRAS）
const TITLE = titleCardScope(ID);
const TITLE_CARD_CSS = [
    ...titleCardSurface(ID, 'background:#fff;border:2px solid #5e5356;border-radius:16px;box-shadow:0 4px 0 #d9416f;'),
    `${TITLE} .stgal-title-sub{${titlePill('linear-gradient(180deg,#f29ab5,#e5779a)', '#fff')}}`,
].join('\n');

export const cutePink: SkinDef = {
    id: ID,
    titleCard: { css: TITLE_CARD_CSS },
    name: '超可爱粉',
    desc: '奶白软框描深色线，粉色胶囊名牌带小爱心，甜度拉满的少女风。',
    tone: 'light',
    palette: { bg: '#fff0f5', fg: '#5d3a4a', bar: '#ffe1ec', stage: ['#fff0f5', '#f9d3e1'], logBg: '#fff6f9', accent: '#e5779a', accentFg: '#ffffff', nameBg: '#dc86a0', nameFg: '#ffffff' },
    logReader: { ring: 'inset 0 0 0 1.5px #f4a3c0, 0 0 0 2px #fff0f5, 0 0 0 3.5px #f7c2d5', radius: 14, plate: '#ffd9e6', chip: { radius: 99, bg: '#ffd9e6', ink: '#c65f86' } },
    typography: {
        nameAlign: 'center', nameFont: FONT_ZCOOL_KUAILE, textFont: FONT_YOZAI, thoughtFont: FONT_YOZAI, narrationFont: FONT_YOZAI,
        nameColor: '#ffffff', textColor: '#5d3a4a', thoughtColor: '#c65f86', narrationColor: '#7d6070',
    },
    waitMark: waitMark('heart', '#e5608c', 'tap-hop'),
    dialogCss,
    choiceCss: imageChoiceRules(ID, { source: 56, slice: [18, 64, 22, 48], height: 46, padding: '0 40px 0 46px', css: 'color:#6b4454;font-weight:500;letter-spacing:.08em;', hover: 'color:#fff;text-shadow:0 1px 0 rgba(184,52,92,.45);', active: 'color:#fff;' },
        [asset('choice.png'), asset('choice-hover.png'), asset('choice-active.png')]),
    hud: {
        neutral: '#b9a7ae',
        panel: `background:#fff;border:2px solid #5e5356;border-radius:${s(16)};box-shadow:0 ${s(4)} 0 #d9416f;`,
        ink: '#6b4454',
        emotion: `padding:${s(2)} ${s(12)} ${s(2)} ${s(20)};border:2px solid #5e5356;border-radius:999px;background:linear-gradient(180deg,#f29ab5,#e5779a);color:#fff;font-weight:700;letter-spacing:.08em;text-shadow:0 1px 0 #c24a6f;position:relative;`,
        emotionBefore: `content:"";position:absolute;left:${s(7)};top:50%;width:${s(6)};height:${s(6)};margin-top:${s(-3)};border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #5e5356;`,
        avatar: `filter:${ring('#fff', 2)} ${ring('#5e5356', 1.5)};`,
        badge: `content:"\\2665";position:absolute;right:${s(-5)};bottom:${s(-5)};width:${s(16)};height:${s(16)};border-radius:50%;background:#e97c9d;border:1.5px solid #5e5356;color:#fff;font-size:${s(9)};line-height:${s(16)};text-align:center;`,
        placeholder: 'background:repeating-linear-gradient(135deg,#f6b6c9 0 4px,#f29ab5 4px 8px);color:#fff;',
        placeholderSvg: 'fill:#fff;stroke:#fff;',
        track: `height:${s(8)};border:1.5px solid #5e5356;border-radius:999px;background:#fff;`,
        fill: `background:repeating-linear-gradient(135deg,rgba(255,255,255,.34) 0 3px,transparent 3px 6px),${fillMix(90, '#fff')} !important;border-radius:999px;`,
        value: 'font-weight:700;',
    },
    item: {
        mention: '#d0356a',
        ink: '#6b4454',
        card: 'background:#fff;border:2px solid #5e5356;border-radius:16px;box-shadow:0 4px 0 #d9416f;',
        before: `right:10px;top:6px;width:14px;height:13px;background:var(--igs-item-mark);${maskCss(HORROR_HEART_MASK)}`,
        after: 'left:14px;right:14px;bottom:3px;height:3px;border-radius:2px;background:repeating-linear-gradient(135deg,#f6b6c9 0 4px,#f29ab5 4px 8px);',
        icon: 'background:repeating-linear-gradient(135deg,#f6b6c9 0 4px,#f29ab5 4px 8px);border-radius:12px;box-shadow:0 0 0 2px #fff,0 0 0 3.5px #5e5356;color:#fff;',
        desc: 'color:#85606f;opacity:1;',
    },
    extraCss: fallbackCss(ID, { paper: '#f5eff1', edge: '#5e5356', plate: '#dc86a0', choice: '#ebd9df', hover: '#db8ba2', active: '#71bfc3' }),
};
