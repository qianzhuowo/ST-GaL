// 移植自 qzGaLSystem（原作者授权）：app/src/visual/igs-ui/dialog-skin-frame.js
// 对话框骨架与几何工具。皮肤 CSS 里的演出根节点一律写成 ROOT 占位符，
// 由 skinCss(skin, scope) 在注入时统一换成真实作用域（见 catalog.ts）。
// 只保留纯 CSS / SVG 皮肤用得到的部分；切图皮肤的三片 / 九宫格拼接未移植。

/** 演出根节点占位符：生成的皮肤 CSS 在注入时把它替换为作用域选择器 */
export const ROOT = '__ROOT__';

/** 把皮肤 CSS 里的 ROOT 占位符换成实际作用域 */
export function withScope(css: string, scope: string): string {
    return css.split(ROOT).join(scope);
}

/** 对话框本体选择器（根节点下的 .igs-dialog） */
export function dialogScope(skin: string): string {
    return `${ROOT} .igs-dialog[data-igs-dialog-skin="${skin}"]`;
}

/** 根节点挂着皮肤 id 的选择器（状态栏、物品卡、选项等跟随皮肤的零件用） */
export function rootScope(skin: string): string {
    return `${ROOT}[data-igs-dialog-skin="${skin}"]`;
}

// 主题几何统一乘 --igs-skin-scale：降低高度时花纹等比缩小而不变形，中段照常横向伸缩。
export function sp(value: number | string): string {
    return `calc(${value}px * var(--igs-skin-scale,1))`;
}

// 字号不跟随缩放：框变矮时姓名仍需保持可读。
export function scalePx(css: string): string {
    return css.replace(/(^|[^\w.#-])(-?\d+(?:\.\d+)?)px/g, (match: string, lead: string, value: string, offset: number, source: string) => (
        source.slice(Math.max(0, offset - 9), offset + lead.length) === 'font-size:' ? match : `${lead}${sp(value)}`
    ));
}

// 正文压在花纹上时用同底色的 1px 实描边托住字形，而不是把正文挤进花纹之间的空隙。
export function halo(color: string): string {
    return `text-shadow:${stroke(color)};`;
}

// 八向 1px 实描边（不含 text-shadow 属性名），可再拼接投影。
export function stroke(color: string): string {
    return `1px 0 0 ${color},-1px 0 0 ${color},0 1px 0 ${color},0 -1px 0 ${color},1px 1px 0 ${color},-1px -1px 0 ${color},1px -1px 0 ${color},-1px 1px 0 ${color}`;
}

export const svgUrl = (svg: string): string => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/** 去掉卡片式外观（边框、圆角、阴影、毛玻璃） */
export const NO_CHROME = 'border:0;border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;';
/** 名牌单行省略 */
export const NAME_TEXT = 'width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';

/** 状态栏数值条填充：把条自身颜色（--igs-hud-fill-color）混进皮肤底色 */
export const hudFill = (amount: number, base: string): string => `color-mix(in srgb,var(--igs-hud-fill-color) ${amount}%,${base})`;

/** 用一张 SVG 作遮罩（铺满、等比） */
export const maskCss = (url: string): string => `-webkit-mask:${url} center/contain no-repeat;mask:${url} center/contain no-repeat;`;

/** 状态栏零件尺寸：随 --igs-hud-scale 缩放 */
export const hudPx = (value: number): string => `calc(${value}px * var(--igs-hud-scale,1))`;

// drop-shadow 描边跟随头像的实际圆角。
export function ring(color: string, width: number): string {
    const w = `${width}px`;
    return `drop-shadow(${w} 0 0 ${color}) drop-shadow(-${w} 0 0 ${color}) drop-shadow(0 ${w} 0 ${color}) drop-shadow(0 -${w} 0 ${color})`;
}

export interface FrameTextInset {
    top: number;
    /** 有名牌时的上内距 */
    speakerTop: number;
    right: number;
    bottom: number;
    left: number;
}

export interface FrameOptions {
    /** 设计高度（px，乘 --igs-skin-scale） */
    height: number;
    /** 正文安全区内距 */
    text: FrameTextInset;
    /** 名牌高出对话框顶边的距离，供选项气泡避让 */
    rise: number;
    frameCss: string;
    speakerCss: string;
    textCss?: string;
    /** 通栏：贴合舞台左右与底边，不按卡片留边距 */
    flush?: boolean;
    /** 高度自适应：字少压矮到六成 */
    autoHeight?: boolean;
    /** 手机窄屏名牌缩放（1 = 不缩） */
    mobilePlate?: number;
}

// 纯 CSS 主题共用的对话框骨架：固定高度、正文安全区与悬浮名牌；外观由 frameCss/speakerCss 注入。
export function buildDialogFrameCss(skin: string, opts: FrameOptions): string {
    const { height, text, rise, frameCss, speakerCss, textCss = '', flush = false, autoHeight = true, mobilePlate = 0.82 } = opts;
    const scope = dialogScope(skin);
    const maxH = flush ? '100%' : 'calc(100% - 28px)';
    const padding = (top: number) => `padding:${sp(top)} ${sp(text.right)} ${sp(text.bottom)} ${sp(text.left)};`;
    return [
        `${scope}{box-sizing:border-box;height:min(${sp(height)},${maxH});min-height:min(${sp(height)},${maxH});max-height:${maxH};display:flex;flex-direction:column;overflow:visible;${padding(text.top)}${scalePx(frameCss)}}`,
        `${scope}[data-igs-has-speaker="1"]{${padding(text.speakerTop)}}`,
        `${scope} .igs-speaker,${scope} .igs-controls{flex-shrink:0;}`,
        `${scope} .igs-text{min-height:0;margin:0;overflow-y:auto;flex:1 1 auto;text-shadow:none;${textCss}}`,
        // 名牌字体多是只有一个字重的展示字体：禁止浏览器硬描粗/硬斜。
        `${scope} .igs-speaker{position:absolute;z-index:2;box-sizing:border-box;font-synthesis:none;${scalePx(speakerCss)}}`,
        `${rootScope(skin)}{--igs-skin-plate-rise:${sp(rise)};}`,
        // 高度自适应：字少压矮到六成，字多不超过原高度、超出照旧滚动。
        ...(autoHeight ? [`${scope}[data-igs-auto-h]{height:auto;min-height:min(${sp(Math.round(height * 0.6))},${maxH});max-height:min(${sp(height)},${maxH});}`] : []),
        // 手机窄屏名牌整体缩小（zoom 连同位置偏移一起缩，贴边关系不变）；自带窄屏几何的主题传 1。
        ...(mobilePlate !== 1 ? [`@media (max-width:640px){${scope} .igs-speaker{zoom:${mobilePlate};}}`] : []),
        ...(flush ? [`${scope}{left:0;right:0;bottom:0;width:auto;margin:0;transform:none;}`] : []),
    ].join('\n');
}
