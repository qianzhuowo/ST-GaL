// 过场标题卡的皮肤零件（P10，移植自 qzGaLSystem fx-title-themes.js:30-33 的工具）。
// 标题卡节点是 ui/TitleCard.vue 的 .stgal-title-card（主题 .stgal-title-main、副题 .stgal-title-sub），
// 通用外观（深色纱底通栏 / 浅色实底卡片 / 古代宣纸竖幅）在 styles/main.css；皮肤在 SkinDef.titleCard.css 里只写自己的点缀。
import { ROOT } from '../frame';

export type TitleCardVariant = 'modern' | 'ancient' | 'any';

/** 某皮肤的标题卡选择器：modern = 普通卡，ancient = 古代宣纸竖幅（data-stgal-ancient），any = 两种都算 */
export function titleCardScope(skin: string, variant: TitleCardVariant = 'modern'): string {
    const card = `${ROOT}[data-igs-dialog-skin="${skin}"] .stgal-title-card`;
    if (variant === 'modern') return `${card}:not([data-stgal-ancient])`;
    if (variant === 'ancient') return `${card}[data-stgal-ancient]`;
    return card;
}

const maskOf = (url: string): string => `-webkit-mask:${url} center/contain no-repeat;mask:${url} center/contain no-repeat;`;

/** 地点两侧的小标记（::before / ::after 用 mask 画形状） */
export const titleMark = (size: number, color: string, url: string): string =>
    `content:"";display:inline-block;width:${size}px;height:${size}px;margin:0 .55em;vertical-align:.08em;background:${color};${maskOf(url)}`;

/** 实底卡片的几何（居中、限宽）；深色皮肤要改成卡片时用 */
export const TITLE_CARD_BOX = 'left:50%;right:auto;transform:translateX(-50%);min-width:min(300px,72%);max-width:86%;box-sizing:border-box;padding:16px 44px 14px;gap:4px;';

/** 副题小胶囊 */
export const titlePill = (bg: string, ink: string): string =>
    `margin-top:4px;padding:1px 12px;border-radius:999px;background:${bg};color:${ink};text-shadow:none;letter-spacing:.12em;opacity:1;`;

/** 卡片皮肤：换成皮肤自己的底与框（旧版战斗主题的 card），不要通用的上下细线 */
export function titleCardSurface(skin: string, card: string): string[] {
    const s = titleCardScope(skin);
    return [`${s}{${TITLE_CARD_BOX}${card}}`, `${s}::before,${s}::after{display:none;}`];
}
