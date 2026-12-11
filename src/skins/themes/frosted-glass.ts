// 移植自 qzGaLSystem（原作者授权）：original-reader-source.js 的基础对话框样式（旧版皮肤 id 'default'）；
// 状态栏、物品卡、等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js / click-wait-mark.js 的 default 条目。
// 新项目里默认皮肤是渐变黑幕，这套改用语义化 id 'frosted-glass'，避免和「默认」混淆。
import { buildDialogFrameCss, hudPx as s, NAME_TEXT } from '../frame';
import { choiceRules } from '../parts/choices';
import { FONT_SANS } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';

const ID = 'frosted-glass';
const GLASS = 'background:rgba(31,34,37,.62);border:1px solid rgba(255,255,255,.14);border-radius:14px;box-shadow:0 8px 32px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08);-webkit-backdrop-filter:blur(14px) saturate(1.15);backdrop-filter:blur(14px) saturate(1.15);';

const dialogCss = buildDialogFrameCss(ID, {
    height: 168,
    text: { top: 22, speakerTop: 30, right: 32, bottom: 20, left: 32 },
    rise: 18,
    frameCss: GLASS,
    speakerCss: `left:22px;top:-18px;${NAME_TEXT}max-width:calc(100% - 44px);height:34px;line-height:32px;padding:0 18px;background:rgba(31,34,37,.82);border:1px solid rgba(255,255,255,.18);border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.3);font-size:15px;font-weight:600;letter-spacing:.1em;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);`,
    textCss: 'letter-spacing:.04em;',
});

export const frostedGlass: SkinDef = {
    id: ID,
    name: '磨砂玻璃',
    desc: '半透明深灰磨砂卡片，圆角胶囊名牌，干净中性、不抢画面。',
    tone: 'dark',
    palette: { bg: '#15171a', fg: '#ecebe6', bar: '#1d2024', stage: ['#2b3036', '#101215'], logBg: '#121417', accent: '#ece6da', accentFg: '#15171a', nameBg: 'rgba(255,255,255,.16)', nameFg: '#ffffff' },
    logReader: { ring: 'inset 0 0 0 1px #4a4a50, inset 0 1px 0 #5c5c63', plate: '#2c2c2f', chip: { radius: 6 } },
    typography: {
        nameAlign: 'left', nameFont: FONT_SANS, textFont: FONT_SANS, thoughtFont: FONT_SANS, narrationFont: FONT_SANS,
        nameColor: '#ffffff', textColor: '#f4f4f6', thoughtColor: '#b8bcc6', narrationColor: '#e6e6ea',
    },
    waitMark: waitMark('diamond', 'rgba(236,230,218,.95)'),
    dialogCss,
    choiceCss: choiceRules(ID, {
        '': `box-sizing:border-box;min-height:42px;padding:9px 32px;${GLASS}border-radius:999px;color:#f4f4f6;letter-spacing:.08em;`,
        ':hover': 'background:rgba(60,66,74,.78);border-color:rgba(255,255,255,.3);',
    }),
    hud: {
        neutral: '#c9ccd4',
        panel: `background:rgba(31,34,37,.62);border:1px solid rgba(255,255,255,.14);border-radius:${s(12)};-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);`,
        emotion: `padding:${s(1)} ${s(10)};border:1px solid rgba(255,255,255,.2);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;`,
        track: `height:${s(5)};border-radius:999px;background:rgba(255,255,255,.14);`,
        fill: 'border-radius:999px;',
    },
    item: {
        mention: '#ffd98a',
        ink: '#f2f3f7',
        card: 'background:#1e2028;border:1px solid #4a4e5c;border-radius:12px;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 4px 16px rgba(0,0,0,.35);',
        before: 'left:7px;top:9px;bottom:9px;width:3px;border-radius:2px;',
        icon: 'background:#2c2f3a;border-radius:8px;box-shadow:inset 0 0 0 1px #4a4e5c;',
    },
};
