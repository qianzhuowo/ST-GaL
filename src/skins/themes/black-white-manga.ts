// 移植自 qzGaLSystem（原作者授权）：dialog-theme-skins.js（黑白漫画段）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目；
// 素材失败回退色取自 dialog-skin-style.js。素材见 assets/skins/black-white-manga/。
import { fallbackCss, skinAsset } from '../assets';
import { buildSlicedDialogSkinCss, halo, hudPx as s, ring, stroke } from '../frame';
import { choiceRules, imageChoiceRules } from '../parts/choices';
import { FONT_SMILEY, FONT_SOURCE_HAN_SANS } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';
import { titleCardScope, titleCardSurface } from '../parts/title-card';

const ID = 'black-white-manga';
const asset = (file: string) => skinAsset(ID, file);

// 姓名牌走漫画标题的路子：撕边纸条放大，得意黑加大收紧字距，白描边外再压一道实黑错位影。
const dialogCss = buildSlicedDialogSkinCss(ID, {
    dialog: { height: 191, left: 90, right: 89, slice: [90, 89] },
    text: { top: 26, speakerTop: 36, right: 58, bottom: 24, left: 58 },
    plate: { height: 66, left: 66, right: 66, slice: [68, 68], x: 20, rise: 38, lineHeight: 64, padding: '0 66px 0 40px', minWidth: 190 },
    nameCss: `font-size:27px;font-weight:700;letter-spacing:.04em;text-shadow:${stroke('#fbf8f1')},3px 3px 0 #171412,4px 4px 0 #fbf8f1;transform:rotate(-2.5deg);transform-origin:0 100%;`,
    textCss: `letter-spacing:.04em;${halo('#efe9dd')}`,
}, { dialog: asset('dialog.png'), name: asset('name.png') });

// 过场标题卡（P10，移植自 fx-title-themes.js 的 TITLE_EXTRAS）
const TITLE = titleCardScope(ID);
const TITLE_CARD_CSS = [
    ...titleCardSurface(ID, 'background:radial-gradient(rgba(23,20,18,.1) 1px,transparent 1.3px) 0 0/5px 5px,#f3eee4;border:2.5px solid #171412;border-radius:2px;box-shadow:4px 4px 0 #171412;color:#171412;'),
    `${TITLE} .stgal-title-main{font-style:italic;font-weight:800;text-shadow:${stroke('#fff')},3px 3px 0 rgba(23,20,18,.2);}`,
    `${TITLE} .stgal-title-sub{margin-top:4px;padding:1px 10px;background:#171412;color:#fff;text-shadow:none;opacity:1;}`,
].join('\n');

export const blackWhiteManga: SkinDef = {
    id: ID,
    titleCard: { css: TITLE_CARD_CSS },
    name: '黑白漫画',
    desc: '网点纸上的粗墨分镜框，撕边纸条名牌歪着贴，像翻到一格黑白漫画。',
    tone: 'light',
    palette: { bg: '#f3eee4', fg: '#171412', bar: '#ffffff', stage: ['#f7f4ee', '#e3ddd2'], logBg: '#faf8f3', accent: '#171412', accentFg: '#ffffff', nameBg: '#171412', nameFg: '#fbf8f1' },
    logReader: { ring: 'inset 0 0 0 2px #231f1c', radius: 0, plate: '#eeebe8', chip: { radius: 0, bg: '#231f1c', ink: '#ffffff', clip: 'polygon(7% 0,100% 0,93% 100%,0 100%)', padX: 12 } },
    typography: {
        nameAlign: 'left', nameFont: FONT_SMILEY, textFont: FONT_SOURCE_HAN_SANS, thoughtFont: FONT_SOURCE_HAN_SANS, narrationFont: FONT_SOURCE_HAN_SANS,
        nameColor: '#171412', textColor: '#231f1c', thoughtColor: '#5e5750', narrationColor: '#2f2925',
    },
    waitMark: waitMark('triangle', '#161616', 'tap-steps'),
    dialogCss,
    choiceCss: [
        imageChoiceRules(ID, { source: 66, slice: [22, 48, 22, 48], height: 50, padding: '0 44px', css: 'color:#1f1b19;font-weight:700;letter-spacing:.1em;', hover: 'color:#171412;' },
            [asset('choice.png'), asset('choice-hover.png'), null]),
        // 漫画例图里选中项左侧带一枚四角星。
        choiceRules(ID, { ':hover::before': 'content:"\\2726";position:absolute;left:34px;top:50%;transform:translateY(-50%);font-size:1.05em;color:#171412;' }),
    ].join('\n'),
    hud: {
        neutral: '#171412',
        panel: `background:radial-gradient(rgba(23,20,18,.1) 1px,transparent 1.3px) 0 0/5px 5px,#f3eee4;border:2.5px solid #171412;border-radius:2px;box-shadow:${s(4)} ${s(4)} 0 #171412;`,
        ink: '#171412',
        emotion: `padding:${s(1)} ${s(10)};border:2px solid #171412;border-radius:${s(10)};background:#fff;color:#171412;font-weight:800;letter-spacing:.06em;position:relative;overflow:visible;margin-left:${s(6)};`,
        emotionBefore: `content:"";position:absolute;left:${s(-8)};top:50%;width:${s(8)};height:${s(8)};margin-top:${s(-4)};background:#171412;clip-path:polygon(100% 0,0 50%,100% 100%);`,
        emotionAfter: `content:"";position:absolute;left:${s(-4)};top:50%;width:${s(5)};height:${s(5)};margin-top:${s(-2.5)};background:#fff;clip-path:polygon(100% 0,0 50%,100% 100%);`,
        avatar: `filter:${ring('#171412', 2)} drop-shadow(3px 3px 0 #171412);`,
        placeholder: 'background:radial-gradient(rgba(23,20,18,.28) .9px,transparent 1.2px) 0 0/4px 4px,#fff;color:#171412;',
        placeholderSvg: 'fill:#171412;stroke:#171412;',
        track: `height:${s(9)};border:2px solid #171412;border-radius:0;background:#fff;`,
        fill: 'background:repeating-linear-gradient(-45deg,#171412 0 2px,#fff 2px 4px) !important;border-radius:0;border-right:2px solid #171412;box-sizing:border-box;',
        value: 'font-weight:800;',
    },
    item: {
        mention: '#b3261e',
        ink: '#171412',
        card: 'background:radial-gradient(rgba(23,20,18,.1) 1px,transparent 1.3px) 0 0/5px 5px,#f3eee4;border:2.5px solid #171412;border-radius:2px;box-shadow:4px 4px 0 #171412;padding-left:18px;',
        before: 'left:0;top:0;bottom:0;width:8px;background:repeating-linear-gradient(-45deg,#171412 0 2px,var(--igs-item-mark) 2px 4px);border-right:2px solid #171412;',
        icon: 'background:radial-gradient(rgba(23,20,18,.28) .9px,transparent 1.2px) 0 0/4px 4px,#fff;border-radius:0;box-shadow:inset 0 0 0 2px #171412;color:#171412;',
        name: 'font-weight:800;',
        desc: 'color:#3a342f;opacity:1;',
    },
    extraCss: fallbackCss(ID, { paper: '#f3eee4', edge: '#171412', plate: '#f3eee4', choice: '#f3eee4', hover: '#d8d2c6' }),
};
