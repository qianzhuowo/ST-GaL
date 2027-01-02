// 移植自 qzGaLSystem（原作者授权）：dialog-theme-css-skins.js（优雅欧式段）；
// 状态栏、物品卡、选项、排版、点击等待符号取自 dialog-theme-hud.js / dialog-theme-item-frames.js /
// dialog-theme-choices.js / dialog-theme-typography.js / click-wait-mark.js 的同名条目。
// 象牙纸、黄铜卷草和五线谱；全由 CSS 与内联矢量绘制。
import { rootScope, buildDialogFrameCss, hudFill as fillMix, hudPx as s, ring, svgUrl, NAME_TEXT, NO_CHROME } from '../frame';
import { choiceRules } from '../parts/choices';
import { FONT_GREAT_VIBES, FONT_SERIF } from '../parts/typography';
import { waitMark } from '../parts/wait-mark';
import type { SkinDef } from '../types';

const ID = 'elegant-european';

// 只为本主题提供象牙白展廊；构图、席位和动画仍归舞台管理。
const stage = rootScope(ID);
const stageCss = `
${stage} { --euro-ink: #403326; --euro-brass: #93652a; }
${stage} .stgal-nvl {
    background: radial-gradient(ellipse at 50% 18%, #fffef9, transparent 70%), linear-gradient(#f8efde, #e6d8be);
    --stgal-bg: #fffcf6; --stgal-fg: var(--euro-ink); --stgal-accent: var(--euro-brass);
    color: var(--stgal-fg);
    --stgal-current: rgb(177 131 52 / 12%);
}
${stage} .stgal-nvl::before {
    content: ''; position:absolute; inset: 12% 0 auto; height: 33px; pointer-events:none;
    background: repeating-linear-gradient(to bottom, rgb(154 116 61 / 15%) 0 1px, transparent 1px 8px);
    mask-image: linear-gradient(90deg, transparent, black 32% 68%, transparent);
}
${stage} .stgal-nvl-entry:has(> .stgal-nvl-text) {
    border-radius: 2px; border-color: #d6c5a6; background: #fffcf6f5; box-shadow: 0 4px 16px #6b471116;
}
${stage} .stgal-nvl-entry-current:has(> .stgal-nvl-text) {
    border-color: var(--euro-brass); box-shadow: inset 0 0 0 3px #fffdf7, inset 0 0 0 4px #dac394;
}
${stage} .stgal-nvl-entry-current .stgal-nvl-name::after {
    content:' ♫'; color: var(--euro-brass);
}
${stage} .stgal-nvl-sprite-has-img::before {
    content: ''; position: absolute; inset: 1% 2% 0; pointer-events: none;
    border-radius: 50% 50% 8px 8px / 26% 26% 8px 8px;
    border: 1px solid rgb(154 116 61 / 45%);
    background: linear-gradient(155deg, rgb(203 160 83 / 14%), rgb(255 253 245 / 20%));
    box-shadow: inset 0 0 0 5px rgb(255 250 238 / 38%), inset 0 0 0 6px rgb(154 116 61 / 16%);
}
${stage} .stgal-nvl-sprite-active.stgal-nvl-sprite-has-img::before {
    border-color: var(--euro-ink);
    box-shadow: inset 0 0 0 4px #fff9ed, inset 0 0 0 5px var(--euro-brass), inset 0 0 48px rgb(202 153 76 / 24%);
}
${stage} .stgal-adv-sprite-active:not([data-stgal-live2d]) .stgal-sprite-img { filter: drop-shadow(0 0 12px rgb(203 160 83 / 30%)); }
${stage} :is(.stgal-nvl-name,.stgal-log-name b,.igs-dialog .igs-speaker) { letter-spacing:.08em; color:var(--euro-ink); }
${stage} :is(.stgal-nvl-entry-current .stgal-nvl-name,.stgal-log-row-current .stgal-log-name b,.igs-dialog .igs-speaker)::before {
    content:'✧'; color:var(--euro-brass); margin-inline-end:.45em;
}
${stage} .stgal-log-row-current .stgal-log-body { box-shadow: -2px 0 var(--euro-brass); padding-inline-start: 10px; }
${stage} .igs-toolbar button:focus-visible { outline: 2px solid var(--euro-brass); outline-offset: -2px; }
`;

// 通栏纸面贴合舞台左右与底边。几何按原图 0.7 缩放：275→192，两道线在 y≈76/168。
// 中央饰纹（连同穿过它的线段）原样居中不动，两侧细线向外延伸、在两端渐隐；细线不得穿过饰纹。
const TOP_LINE = 76;
const BOTTOM_INSET = 24;
// 饰纹按作者中段切片重描为矢量：中心菱形镂空 + 内芯，两侧 C 形卷草、叶片与波浪尾；线稿下垫 1px 暗影。
// 上饰纹的线在 y=12、花纹朝上；下饰纹整体上下翻转，线在 y=6。
const ORNAMENT = { width: 220, height: 18, topLine: 12, bottomLine: 6 };
const LINE = 'rgba(148,106,45,.55)';
const BAND = 'linear-gradient(180deg,transparent,#fffaf0f7 20%,#fffdf7 78%,#efe4ce)';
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
    return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><g transform="${turn}" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#fff" stroke-opacity=".45" stroke-width="1.6" transform="translate(0 .8)">${art('fill="#000" fill-opacity=".45" stroke="none"')}</g><g stroke="#956c32" stroke-opacity=".82">${art('fill="#956c32" fill-opacity=".82" stroke="none"')}</g><path d="M0 12H32M188 12H220" stroke="#956c32" stroke-opacity=".5" stroke-linecap="butt"/></g></svg>`);
}
function lines(y: number, edge: string) {
    const side = `calc(50% - ${ORNAMENT.width / 2}px) 1px`;
    return {
        image: `linear-gradient(90deg,rgba(255,255,255,0) 15px,${LINE} 100px),linear-gradient(270deg,rgba(255,255,255,0) 15px,${LINE} 100px)`,
        position: `left 0 ${edge} ${y}px,right 0 ${edge} ${y}px`,
        size: `${side},${side}`,
    };
}
const TOP = lines(TOP_LINE, 'top');
const BOTTOM = lines(BOTTOM_INSET, 'bottom');
const ORNAMENT_SIZE = `${ORNAMENT.width}px ${ORNAMENT.height}px`;

const dialogCss = buildDialogFrameCss(ID, {
    height: 192,
    text: { top: 88, speakerTop: 88, right: 72, bottom: 30, left: 72 },
    rise: 0,
    flush: true,
    frameCss: `background-color:transparent;background-image:${ornament(false)},${ornament(true)},${TOP.image},${BOTTOM.image},${BAND};background-position:center ${TOP_LINE - ORNAMENT.topLine}px,center bottom ${BOTTOM_INSET + ORNAMENT.bottomLine - ORNAMENT.height}px,${TOP.position},${BOTTOM.position},0 0;background-size:${ORNAMENT_SIZE},${ORNAMENT_SIZE},${TOP.size},${BOTTOM.size},100% 100%;background-repeat:no-repeat;${NO_CHROME}`,
    speakerCss: `left:56px;top:${TOP_LINE - 36}px;${NAME_TEXT}max-width:calc(100% - 112px);height:32px;line-height:32px;padding:0;background:none;border:0;font-size:22px;font-weight:400;letter-spacing:.06em;text-shadow:none;`,
    textCss: `letter-spacing:.06em;text-shadow:none;`,
});

const CHOICE_LINE = 'linear-gradient(90deg,rgba(160,119,63,0),rgba(160,119,63,.5) 18%,rgba(160,119,63,.5) 82%,rgba(160,119,63,0))';

export const elegantEuropean: SkinDef = {
    id: ID,
    name: '优雅欧式',
    desc: '暖白展厅、黄铜卷草与五线谱，像一张室内乐演出单。',
    tone: 'light',
    palette: { bg: '#fffcf6', fg: '#382f27', bar: '#faf5e9', stage: ['#fffdf6', '#e5d7bf'], logBg: '#fffaf0', accent: '#855a25', accentFg: '#ffffff', nameBg: 'rgba(240,220,182,.55)', nameFg: '#443423' },
    logReader: { ring: 'inset 0 0 0 1px #b08a4b', radius: 16, plate: '#eee2cb', chip: { radius: 99, bg: '#eddfc4', ink: '#694b2b' } },
    typography: {
        nameAlign: 'left', nameFont: FONT_GREAT_VIBES, textFont: FONT_SERIF, thoughtFont: FONT_SERIF, narrationFont: FONT_SERIF,
        nameColor: '#584024', textColor: '#382f27', thoughtColor: '#694b2b', narrationColor: '#5e503e',
    },
    waitMark: waitMark('pendant', '#875e26', 'tap-soft'),
    dialogCss,
    choiceCss: choiceRules(ID, {
        '': `box-sizing:border-box;min-height:44px;padding:10px 40px;border:0;border-radius:0;background:${CHOICE_LINE} left top/100% 1px no-repeat,${CHOICE_LINE} left bottom/100% 1px no-repeat,linear-gradient(90deg,rgba(255,252,244,0),rgba(255,252,244,.97) 20%,rgba(255,252,244,.97) 80%,rgba(255,252,244,0));box-shadow:none;color:#382f27;letter-spacing:.12em;text-shadow:none;`,
        ':hover': `background:${CHOICE_LINE} left top/100% 1px no-repeat,${CHOICE_LINE} left bottom/100% 1px no-repeat,linear-gradient(90deg,rgba(250,232,200,0),rgba(250,232,200,.72) 22%,rgba(250,226,180,.78) 50%,rgba(250,232,200,.72) 78%,rgba(250,232,200,0));color:#35291f;text-shadow:none;`,
    }),
    hud: {
        neutral: '#5e503e',
        toast: 'background:rgba(255,252,244,.82);border:0;border-bottom:1px solid rgba(152,104,42,.65);border-radius:0;box-shadow:0 0 12px rgba(178,137,70,.35);color:#382f27;',
        panel: 'background:linear-gradient(90deg,rgba(160,119,63,.5),rgba(160,119,63,0)) left top/100% 1px no-repeat,linear-gradient(90deg,rgba(160,119,63,.5),rgba(160,119,63,0)) left bottom/100% 1px no-repeat,linear-gradient(90deg,rgba(255,252,244,.72),rgba(255,252,244,.94) 70%,rgba(255,252,244,0));border:0;border-radius:0;box-shadow:none;',
        ink: '#473522',
        emotion: `padding:${s(1)} ${s(4)} ${s(1)} ${s(14)};border:0;border-bottom:1px solid rgba(152,104,42,.65);border-radius:0;background:transparent;color:#382f27;letter-spacing:.14em;text-shadow:none;position:relative;`,
        emotionBefore: `content:"\\2727";position:absolute;left:0;top:50%;transform:translateY(-50%);font-size:${s(9)};color:#93652a;`,
        avatar: `filter:${ring('rgba(160,119,63,.85)', 1)} drop-shadow(0 0 5px rgba(178,137,70,.6));`,
        placeholder: 'background:radial-gradient(circle at 50% 30%,rgba(250,226,180,.55),rgba(12,12,22,.8));color:#473522;',
        placeholderSvg: 'stroke:#473522;stroke-width:1;',
        track: `height:${s(2)};border:0;border-radius:0;background:rgba(160,119,63,.2);overflow:visible;`,
        fill: `background:${fillMix(88, '#93652a')} !important;border-radius:0;box-shadow:0 0 6px ${fillMix(92, '#93652a')};`,
        value: 'font-weight:400;',
    },
    item: {
        mention: '#845922',
        ink: '#473522',
        card: 'background:linear-gradient(90deg,rgba(255,252,244,.9),rgba(255,252,244,.74));border:0;border-radius:0;box-shadow:inset 0 1px 0 rgba(160,119,63,.5),inset 0 -1px 0 rgba(160,119,63,.3),0 4px 16px rgba(0,0,0,.4);-webkit-backdrop-filter:none;backdrop-filter:none;',
        before: 'left:0;bottom:0;width:62%;height:1px;background:linear-gradient(90deg,var(--igs-item-mark),transparent);',
        after: 'right:7px;top:3px;content:"\\2727";font-size:11px;line-height:1;color:#93652a;',
        icon: 'background:radial-gradient(circle at 50% 30%,#fffcf5,#e6d8be 80%);border-radius:2px;box-shadow:inset 0 0 0 1px rgba(160,119,63,.4);color:#473522;',
    },
    extraCss: stageCss,
};
