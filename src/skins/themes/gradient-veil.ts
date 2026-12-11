// 移植自 qzGaLSystem（原作者授权）：gradient-veil-dialog-skin.js；状态栏、物品卡、等待符号取自
// dialog-theme-hud.js / dialog-theme-item-frames.js / click-wait-mark.js 的 gradient-veil 条目，排版取 vnTheme「genshin」。
// 渐变黑幕：对话框本身透明，靠舞台底部一层由下往上渐隐的黑幕托字（.igs-dialog-gradient-veil）。
// 黑幕颜色 / 高度 / 不透明度由设置写成根节点变量 --igs-gradient-veil-color / --igs-gradient-veil-height。
import { ROOT, buildDialogFrameCss, hudPx as s, rootScope, stroke, NAME_TEXT, NO_CHROME } from '../frame';
import { choiceRules } from '../parts/choices';
import { FONT_SANS } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';
import { titleCardScope } from '../parts/title-card';

const ID = 'gradient-veil';

const dialogCss = [
    buildDialogFrameCss(ID, {
        height: 176,
        text: { top: 30, speakerTop: 52, right: 64, bottom: 26, left: 64 },
        rise: 0,
        flush: true,
        frameCss: `background:transparent;${NO_CHROME}`,
        speakerCss: `left:64px;top:14px;${NAME_TEXT}max-width:calc(100% - 128px);height:30px;line-height:30px;padding:0 2px;background:none;border:0;border-bottom:1px solid rgba(255,238,184,.55);font-size:19px;font-weight:600;letter-spacing:.08em;text-shadow:0 1px 3px rgba(0,0,0,.9);`,
        textCss: `letter-spacing:.04em;text-shadow:${stroke('rgba(0,0,0,.35)')},0 1px 3px rgba(0,0,0,.9);`,
    }),
    `${ROOT} .igs-dialog-gradient-veil{display:none;}`,
    `${rootScope(ID)} .igs-dialog-gradient-veil{display:block;position:absolute;inset-inline:0;bottom:0;z-index:0;width:100%;height:var(--igs-gradient-veil-height,60%);pointer-events:none;background:linear-gradient(to top,var(--igs-gradient-veil-color,rgba(0,0,0,.85)) 0%,transparent 100%);}`,
    `@container stgal-stage (max-width:640px){${rootScope(ID)} .igs-dialog{padding-left:22px;padding-right:22px;}${rootScope(ID)} .igs-dialog .igs-speaker{left:22px;max-width:calc(100% - 44px);}}`,
].join('\n');

// 过场标题卡（P10，移植自 fx-title-themes.js 的 TITLE_EXTRAS）
const TITLE = titleCardScope(ID);
const TITLE_CARD_CSS = [
    `${TITLE}{padding:28px 0 24px;background:radial-gradient(ellipse 46% 50% at 50% 50%,var(--igs-gradient-veil-color,rgba(0,0,0,.85)),transparent 74%);}`,
    `${TITLE}::before,${TITLE}::after{display:none;}`,
].join('\n');

export const gradientVeil: SkinDef = {
    id: ID,
    titleCard: { css: TITLE_CARD_CSS },
    name: '渐变黑幕',
    desc: '没有边框，舞台底部一层由下往上渐隐的黑幕托住文字，最不挡画面。',
    tone: 'dark',
    palette: { bg: '#111114', fg: '#f4f4f6', bar: '#18181c', stage: ['#2a2a34', '#0c0c10'], logBg: '#0f0f12', accent: '#ffeeb8', accentFg: '#1a1408', nameBg: 'rgba(255,238,184,.22)', nameFg: '#ffeeb8' },
    logReader: { ring: 'inset 0 0 0 1px #4a4752', plate: '#26242b', chip: { radius: 99 } },
    typography: {
        nameAlign: 'left', nameFont: FONT_SANS, textFont: FONT_SANS, thoughtFont: FONT_SANS, narrationFont: FONT_SANS,
        nameColor: '#ffeeb8', textColor: '#f4f4f6', thoughtColor: '#c8c8dc', narrationColor: '#f4f4f6',
    },
    waitMark: waitMark('triangle-hollow', 'rgba(255,255,255,.92)', 'tap-soft'),
    dialogCss,
    choiceCss: choiceRules(ID, {
        '': 'box-sizing:border-box;min-height:42px;padding:9px 36px;border:0;border-radius:0;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.62) 18%,rgba(0,0,0,.62) 82%,rgba(0,0,0,0));color:#fff;letter-spacing:.1em;text-shadow:0 1px 3px rgba(0,0,0,.9);',
        ':hover': 'background:linear-gradient(90deg,rgba(0,0,0,0),rgba(40,32,10,.78) 18%,rgba(40,32,10,.78) 82%,rgba(0,0,0,0));color:#ffeeb8;',
    }),
    hud: {
        neutral: 'rgba(255,255,255,.8)',
        toast: 'background:rgba(0,0,0,.62);border:0;border-radius:0;box-shadow:none;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.9);',
        panel: 'background:linear-gradient(90deg,rgba(0,0,0,.5),rgba(0,0,0,.3) 75%,transparent);border-radius:0;-webkit-backdrop-filter:none;backdrop-filter:none;',
        emotion: `padding:0 ${s(2)};border:0;border-bottom:1px solid rgba(255,238,184,.7);border-radius:0;background:transparent;color:#fff;letter-spacing:.12em;text-shadow:0 1px 3px rgba(0,0,0,.9);`,
        avatar: 'filter:drop-shadow(0 2px 6px rgba(0,0,0,.6));',
        placeholder: 'background:rgba(0,0,0,.5);color:rgba(255,255,255,.7);',
        track: `height:${s(3)};border-radius:0;background:rgba(255,255,255,.2);`,
        fill: 'border-radius:0;',
    },
    item: {
        mention: '#ffe08a',
        ink: '#ffffff',
        card: 'background:linear-gradient(90deg,rgba(0,0,0,.66),rgba(0,0,0,.5) 80%,rgba(0,0,0,.3));border:0;border-radius:0;box-shadow:inset 0 -1px 0 rgba(255,238,184,.7);text-shadow:0 1px 3px rgba(0,0,0,.9);-webkit-backdrop-filter:none;backdrop-filter:none;',
        before: 'left:0;top:0;bottom:0;width:2px;',
        icon: 'background:rgba(255,255,255,.1);border-radius:2px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);color:#fff;',
    },
};
