// 移植自 qzGaLSystem（原作者授权）：app/src/visual/igs-ui/dialog-skin-frame.js
// 对话框骨架与几何工具。皮肤 CSS 里的演出根节点一律写成 ROOT 占位符，
// 由 skinCss(skin, scope) 在注入时统一换成真实作用域（见 catalog.ts）。
// 纯 CSS 皮肤用 buildDialogFrameCss；切图皮肤用 buildSlicedDialogSkinCss（三片 / 九宫格拼接）。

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
    const fullHeight = `calc(${sp(height)} + var(--stgal-dialog-extra, 0px))`;
    const maxH = flush ? '100%' : 'calc(100% - 28px)';
    const padding = (top: number) => `padding:${sp(top)} ${sp(text.right)} ${sp(text.bottom)} ${sp(text.left)};`;
    return [
        `${scope}{box-sizing:border-box;height:min(${fullHeight},${maxH});min-height:min(${fullHeight},${maxH});max-height:${maxH};display:flex;flex-direction:column;overflow:visible;${padding(text.top)}${scalePx(frameCss)}}`,
        `${scope}[data-igs-has-speaker="1"]{${padding(text.speakerTop)}}`,
        `${scope} .igs-speaker,${scope} .igs-controls{flex-shrink:0;}`,
        `${scope} .igs-text{min-height:0;margin:0;overflow-y:auto;flex:1 1 auto;text-shadow:none;${textCss}}`,
        // 名牌字体多是只有一个字重的展示字体：禁止浏览器硬描粗/硬斜。
        `${scope} .igs-speaker{position:absolute;z-index:2;box-sizing:border-box;font-synthesis:none;${scalePx(speakerCss)}}`,
        `${rootScope(skin)}{--igs-skin-plate-rise:${sp(rise)};}`,
        // 高度自适应：字少压矮到六成，字多不超过原高度、超出照旧滚动。
        ...(autoHeight ? [`${scope}[data-igs-auto-h]{height:auto;min-height:min(${sp(Math.round(height * 0.6))},${maxH});max-height:min(${fullHeight},${maxH});}`] : []),
        // 手机窄屏名牌整体缩小（zoom 连同位置偏移一起缩，贴边关系不变）；自带窄屏几何的主题传 1。
        ...(mobilePlate !== 1 ? [`@container stgal-stage (max-width:640px){${scope} .igs-speaker{zoom:${mobilePlate};}}`] : []),
        ...(flush ? [`${scope}{left:0;right:0;bottom:0;width:auto;margin:0;transform:none;}`] : []),
    ].join('\n');
}

// 三片素材预先横向拼成一张图，用 border-image 一次绘制：分三层背景时各层独立取整，缩放后接缝会漏缝或叠出亮线。
// slice 是素材原始像素中的两端宽度，left/right 是渲染宽度；高度随框拉伸。border 简写会重置 border-image，其后不得再写 border。
// factor：两端宽度再乘的系数。对话框本体传 var(--igs-slice-k,1)，框高偏离设计高时两端随实际高度等比缩放（见 slice-scale.ts）。
export function threeSliceCss(image: string, [sliceLeft, sliceRight]: readonly [number, number], left: number, right: number, factor = ''): string {
    const w = (value: number) => (factor ? `calc(${value}px * ${factor})` : `${value}px`);
    return `background:none;border:0 solid transparent;border-image:url("${image}") 0 ${sliceRight} 0 ${sliceLeft} fill / 0 ${w(right)} 0 ${w(left)} / 0 stretch;`;
}

export interface NineSlice {
    /** 用哪张素材（SlicedAssets 的键） */
    asset: string;
    /** 素材像素切线（上右下左） */
    slice: readonly number[];
    /** 渲染宽度（上右下左） */
    width: readonly number[];
    /** 探出边框的距离（上右下左） */
    outset: readonly number[];
}

// 九宫格素材：花纹整块落在四角切片内，框拉高拉宽时只伸缩直边与纸面。都写成 px 交给 scalePx 统一缩放。
export function nineSliceCss(image: string, { slice, width, outset }: NineSlice): string {
    const list = (values: readonly number[]) => values.map((v) => `${v}px`).join(' ');
    return `background:none;border:0 solid transparent;border-image:url("${image}") ${slice.join(' ')} fill / ${list(width)} / ${list(outset)} stretch;`;
}

/** 切图皮肤的素材：值是 skinAsset() 生成的占位符 */
export interface SlicedAssets {
    dialog: string;
    name: string;
    [key: string]: string;
}

/** 切图皮肤几何：全部来自素材实测 */
export interface SlicedSpec {
    /** height 为原始高度，left/right 为两端渲染宽，slice 为两端素材像素；写 nine 时改用九宫格 */
    dialog: { height: number; left?: number; right?: number; slice?: readonly [number, number]; nine?: NineSlice };
    text: FrameTextInset;
    /** 名牌缩放后的高度与两端宽（保持素材宽高比）；rise 是名牌高出对话框顶边的距离 */
    plate: { height: number; left: number; right: number; slice: readonly [number, number]; x: number; rise: number; lineHeight: number; padding: string; minWidth: number };
    nameCss?: string;
    textCss?: string;
}

// 两端系数相关变量：三片素材写设计高与两端宽之和；九宫格写 0，slice-scale.ts 据此恒取 1。
function slicedFrameCss(dialog: SlicedSpec['dialog'], assets: SlicedAssets): string {
    if (dialog.nine) return `--igs-slice-h:0;--igs-slice-w:0;${nineSliceCss(assets[dialog.nine.asset]!, dialog.nine)}`;
    const left = dialog.left ?? 0;
    const right = dialog.right ?? 0;
    return `--igs-slice-h:${dialog.height};--igs-slice-w:${left + right};${threeSliceCss(assets.dialog, dialog.slice ?? [left, right], left, right, 'var(--igs-slice-k,1)')}`;
}

export function buildSlicedDialogSkinCss(skin: string, spec: SlicedSpec, assets: SlicedAssets, { mobilePlate }: { mobilePlate?: number } = {}): string {
    const { dialog, text, plate } = spec;
    const px = (value: number) => `${value}px`;
    return buildDialogFrameCss(skin, {
        height: dialog.height,
        text,
        rise: Math.max(plate.rise, dialog.nine ? dialog.nine.outset[0]! : 0),
        frameCss: `${slicedFrameCss(dialog, assets)}border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;`,
        speakerCss: `left:${px(plate.x)};top:${px(-plate.rise)};width:max-content;min-width:${px(plate.minWidth)};max-width:calc(100% - ${px(plate.x * 2)});height:${px(plate.height)};line-height:${px(plate.lineHeight)};margin:0;padding:${plate.padding};${threeSliceCss(assets.name, plate.slice, plate.left, plate.right)}white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${spec.nameCss ?? ''}`,
        textCss: spec.textCss ?? '',
        autoHeight: true,
        ...(mobilePlate === undefined ? {} : { mobilePlate }),
    });
}
