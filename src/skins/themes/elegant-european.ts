// 移植自 qzGaLSystem（原作者授权）：dialog-theme-css-skins.js（优雅欧式段）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目。
// 黑纱是一张纵向渐变的位图（assets/skins/elegant-european/dialog.png）拉满；素材失败时换同色渐变（回退色取自 dialog-skin-style.js）。
import { fallbackCss, skinAsset } from '../assets';
import { buildDialogFrameCss, hudFill as fillMix, hudPx as s, ring, stroke, svgUrl, NAME_TEXT, NO_CHROME } from '../frame';
import { choiceRules } from '../parts/choices';
import { FONT_GREAT_VIBES, FONT_SERIF } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';

const ID = 'elegant-european';

// 通栏黑纱贴合舞台左右与底边。几何按原图 0.7 缩放：275→192，两道线在 y≈76/168。
// 中央饰纹（连同穿过它的线段）原样居中不动，两侧细线向外延伸、在两端渐隐；细线不得穿过饰纹。
const TOP_LINE = 76;
const BOTTOM_LINE = 168;
// 饰纹按作者中段切片重描为矢量：中心菱形镂空 + 内芯，两侧 C 形卷草、叶片与波浪尾；线稿下垫 1px 暗影。
// 上饰纹的线在 y=12、花纹朝上；下饰纹整体上下翻转，线在 y=6。
const ORNAMENT = { width: 220, height: 18, topLine: 12, bottomLine: 6 };
const LINE = 'rgba(255,255,255,.5)';
const BAND = skinAsset('elegant-european', 'dialog.png');
const SCROLL_HALF = [
    'M113.4 12H119C123 12 123.4 5 128 5C132 5 133.6 9.6 130.2 10.1C128.2 10.4 127.5 8.1 129.2 7.7',
    'M128 12H146',
    'M134 12Q137.5 7.4 142.4 8.6Q138.6 10.4 134 12Z',
    'M146 12C149.4 12 150 7.2 154 7.2C157 7.2 157.6 10.6 155.1 10.8C153.7 10.9 153.4 9.3 154.5 9.1',
    'M146 12H158C162 12 163 9.4 167 9.4S171 12 175 12C178 12 179 10.6 182 10.6S185 12 188 12',
].join('');
function ornament(flip: boolean): string {
    const { width, height } = ORNAMENT;
    const art = (dot: string) => `<path d="M110 2L116 9L110 16L104 9Z"/><path d="M110 6.4L112.2 9L110 11.6L107.8 9Z" ${dot}/><circle cx="110" cy=".9" r=".9" ${dot}/><path d="${SCROLL_HALF}"/><path d="${SCROLL_HALF}" transform="matrix(-1 0 0 1 220 0)"/>`;
    const turn = flip ? `matrix(1 0 0 -1 0 ${height + 0.5})` : 'translate(0 .5)';
    return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><g transform="${turn}" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#000" stroke-opacity=".45" stroke-width="1.6" transform="translate(0 .8)">${art('fill="#000" fill-opacity=".45" stroke="none"')}</g><g stroke="#fff" stroke-opacity=".82">${art('fill="#fff" fill-opacity=".82" stroke="none"')}</g><path d="M0 12H32M188 12H220" stroke="#fff" stroke-opacity=".5" stroke-linecap="butt"/></g></svg>`);
}
function lines(y: number) {
    const side = `calc(50% - ${ORNAMENT.width / 2}px) 1px`;
    return {
        image: `linear-gradient(90deg,rgba(255,255,255,0) 15px,${LINE} 100px),linear-gradient(270deg,rgba(255,255,255,0) 15px,${LINE} 100px)`,
        position: `left ${y}px,right ${y}px`,
        size: `${side},${side}`,
    };
}
const TOP = lines(TOP_LINE);
const BOTTOM = lines(BOTTOM_LINE);
const ORNAMENT_SIZE = `${ORNAMENT.width}px ${ORNAMENT.height}px`;

const dialogCss = buildDialogFrameCss(ID, {
    height: 192,
    text: { top: 88, speakerTop: 88, right: 72, bottom: 30, left: 72 },
    rise: 0,
    flush: true,
    frameCss: `background-color:transparent;background-image:${ornament(false)},${ornament(true)},${TOP.image},${BOTTOM.image},url("${BAND}");background-position:center ${TOP_LINE - ORNAMENT.topLine}px,center ${BOTTOM_LINE - ORNAMENT.bottomLine}px,${TOP.position},${BOTTOM.position},0 0;background-size:${ORNAMENT_SIZE},${ORNAMENT_SIZE},${TOP.size},${BOTTOM.size},100% 100%;background-repeat:no-repeat;${NO_CHROME}`,
    // 黑纱上的字用 1px 实描边 + 1px 投影托住，不用模糊光晕（光晕会让字边发虚）。
    speakerCss: `left:56px;top:${TOP_LINE - 36}px;${NAME_TEXT}max-width:calc(100% - 112px);height:32px;line-height:32px;padding:0;background:none;border:0;font-size:22px;font-weight:400;letter-spacing:.06em;text-shadow:${stroke('rgba(0,0,0,.55)')},0 1px 0 rgba(0,0,0,.9);`,
    textCss: `letter-spacing:.06em;text-shadow:${stroke('rgba(0,0,0,.55)')},0 1px 0 rgba(0,0,0,.85);`,
});

const CHOICE_LINE = 'linear-gradient(90deg,rgba(236,232,244,0),rgba(236,232,244,.5) 18%,rgba(236,232,244,.5) 82%,rgba(236,232,244,0))';

export const elegantEuropean: SkinDef = {
    id: ID,
    name: '优雅欧式',
    desc: '通栏黑纱上下两道银线，正中卷草饰纹，花体名字，像宫廷剧的字幕。',
    tone: 'dark',
    palette: { bg: '#101018', fg: '#eeeaf3', bar: '#191824', stage: ['#25223a', '#0c0c14'], logBg: '#0e0e16', accent: '#8f7fd0', accentFg: '#ffffff', nameBg: 'rgba(120,100,200,.55)', nameFg: '#ffffff' },
    logReader: { ring: 'inset 0 0 0 1px #8a7db8', radius: 16, plate: '#2c2a3e', chip: { radius: 99, bg: '#363350', ink: '#c3b4e6' } },
    typography: {
        nameAlign: 'left', nameFont: FONT_GREAT_VIBES, textFont: FONT_SERIF, thoughtFont: FONT_SERIF, narrationFont: FONT_SERIF,
        nameColor: '#ffffff', textColor: '#eeeaf3', thoughtColor: '#c3b4e6', narrationColor: '#d4cfdc',
    },
    waitMark: waitMark('pendant', '#dccff7', 'tap-soft'),
    dialogCss,
    choiceCss: choiceRules(ID, {
        '': `box-sizing:border-box;min-height:44px;padding:10px 40px;border:0;border-radius:0;background:${CHOICE_LINE} left top/100% 1px no-repeat,${CHOICE_LINE} left bottom/100% 1px no-repeat,linear-gradient(90deg,rgba(8,8,16,0),rgba(8,8,16,.55) 20%,rgba(8,8,16,.55) 80%,rgba(8,8,16,0));box-shadow:none;color:#eeeaf3;letter-spacing:.12em;text-shadow:0 1px 3px rgba(0,0,0,.8);`,
        ':hover': `background:${CHOICE_LINE} left top/100% 1px no-repeat,${CHOICE_LINE} left bottom/100% 1px no-repeat,linear-gradient(90deg,rgba(96,78,168,0),rgba(96,78,168,.72) 22%,rgba(112,92,186,.78) 50%,rgba(96,78,168,.72) 78%,rgba(96,78,168,0));color:#fff;text-shadow:0 0 8px rgba(196,176,255,.6);`,
    }),
    hud: {
        neutral: '#d4cfdc',
        toast: 'background:rgba(6,6,12,.82);border:0;border-bottom:1px solid rgba(196,176,255,.65);border-radius:0;box-shadow:0 0 12px rgba(150,120,255,.35);color:#eeeaf3;',
        panel: 'background:linear-gradient(90deg,rgba(236,232,244,.5),rgba(236,232,244,0)) left top/100% 1px no-repeat,linear-gradient(90deg,rgba(236,232,244,.5),rgba(236,232,244,0)) left bottom/100% 1px no-repeat,linear-gradient(90deg,rgba(6,6,12,.72),rgba(6,6,12,.5) 70%,rgba(6,6,12,0));border:0;border-radius:0;box-shadow:none;',
        ink: '#e4dfeb',
        emotion: `padding:${s(1)} ${s(4)} ${s(1)} ${s(14)};border:0;border-bottom:1px solid rgba(196,176,255,.65);border-radius:0;background:transparent;color:#eeeaf3;letter-spacing:.14em;text-shadow:0 0 8px rgba(160,136,255,.7),0 1px 3px rgba(0,0,0,.9);position:relative;`,
        emotionBefore: `content:"\\2727";position:absolute;left:0;top:50%;transform:translateY(-50%);font-size:${s(9)};color:#c4b0ff;`,
        avatar: `filter:${ring('rgba(236,232,244,.85)', 1)} drop-shadow(0 0 5px rgba(150,120,255,.6));`,
        placeholder: 'background:radial-gradient(circle at 50% 30%,rgba(112,92,186,.55),rgba(12,12,22,.8));color:#e4dfeb;',
        placeholderSvg: 'stroke:#e4dfeb;stroke-width:1;',
        track: `height:${s(2)};border:0;border-radius:0;background:rgba(236,232,244,.2);overflow:visible;`,
        fill: `background:${fillMix(88, '#c4b0ff')} !important;border-radius:0;box-shadow:0 0 6px ${fillMix(92, '#c4b0ff')};`,
        value: 'font-weight:400;',
    },
    item: {
        mention: '#c9b8ff',
        ink: '#e4dfeb',
        card: 'background:linear-gradient(90deg,rgba(6,6,12,.9),rgba(6,6,12,.74));border:0;border-radius:0;box-shadow:inset 0 1px 0 rgba(236,232,244,.5),inset 0 -1px 0 rgba(236,232,244,.3),0 4px 16px rgba(0,0,0,.4);-webkit-backdrop-filter:none;backdrop-filter:none;',
        before: 'left:0;bottom:0;width:62%;height:1px;background:linear-gradient(90deg,var(--igs-item-mark),transparent);',
        after: 'right:7px;top:3px;content:"\\2727";font-size:11px;line-height:1;color:#c4b0ff;',
        icon: 'background:radial-gradient(circle at 50% 30%,#3d3470,#0c0c16 80%);border-radius:2px;box-shadow:inset 0 0 0 1px rgba(236,232,244,.4);color:#e4dfeb;',
    },
    extraCss: fallbackCss('elegant-european', { veil: 'linear-gradient(180deg,rgba(6,6,12,0),rgba(6,6,12,.72) 28%,rgba(6,6,12,.78))' }),
};
