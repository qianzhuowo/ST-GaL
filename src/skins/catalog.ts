// 皮肤目录：统一清单、默认与回退、CSS 生成。
// 新增皮肤 = 在 themes/ 加一个导出 SkinDef 的模块，再登记到 SKINS；切图皮肤的位图放 assets/skins/<id>/，CSS 里写 skinAsset() 占位符。
import { resolveSkinAssets } from './assets';
import { withScope } from './frame';
import { DIALOG_BASE_CSS } from './parts/base';
import { CHOICE_BASE_CSS } from './parts/choices';
import { hudCss } from './parts/hud';
import { itemFrameCss } from './parts/item-frame';
import { logReaderCss } from './parts/log-reader';
import { TYPESETTING_CSS, typographyCss } from './parts/typography';
import { WAIT_MARK_BASE_CSS, waitMarkCss } from './parts/wait-mark';
import { worldviewSkinCss } from './worldviews';
import type { WorldviewId } from '@/stage/worldview';
import type { SkinDef } from './types';
import { gradientVeil } from './themes/gradient-veil';
import { frostedGlass } from './themes/frosted-glass';
import { elegantEuropean } from './themes/elegant-european';
import { magicAcademy } from './themes/magic-academy';
import { mermaidDeepSkin } from './themes/mermaid-deep';
import { qinglvShanshui } from './themes/qinglv-shanshui';
import { xianxiaInkSkin } from './themes/xianxia-ink';
import { wuxiaInkSkin } from './themes/wuxia-ink';
import { warmPicturebook } from './themes/warm-picturebook';
import { fairyTale } from './themes/fairy-tale';
import { dayMinimal } from './themes/day-minimal';
import { yumeKawaii } from './themes/yume-kawaii';
import { scifiHoloSkin } from './themes/scifi-holo';
import { wastelandRustSkin } from './themes/wasteland-rust';
import { horrorGore } from './themes/horror-gore';
import { horrorMonitor } from './themes/horror-monitor';
import { horrorWard } from './themes/horror-ward';
import { horrorPsych } from './themes/horror-psych';
import { westernClassic } from './themes/western-classic';
import { retroJapanese } from './themes/retro-japanese';
import { adventureJourney } from './themes/adventure-journey';
import { plantCoffee } from './themes/plant-coffee';
import { blackWhiteManga } from './themes/black-white-manga';
import { cutePink } from './themes/cute-pink';

export type { SkinDef } from './types';

/** 顺序即设置面板与工具栏列表的顺序（沿用旧版 DIALOG_SKIN_CHOICES） */
export const SKINS: readonly SkinDef[] = Object.freeze([
    gradientVeil,
    frostedGlass,
    westernClassic,
    elegantEuropean,
    magicAcademy,
    mermaidDeepSkin,
    retroJapanese,
    qinglvShanshui,
    xianxiaInkSkin,
    wuxiaInkSkin,
    adventureJourney,
    plantCoffee,
    warmPicturebook,
    fairyTale,
    dayMinimal,
    blackWhiteManga,
    cutePink,
    yumeKawaii,
    scifiHoloSkin,
    wastelandRustSkin,
    horrorGore,
    horrorMonitor,
    horrorWard,
    horrorPsych,
]);

export const DEFAULT_SKIN_ID = 'gradient-veil';

const BY_ID = new Map(SKINS.map((skin) => [skin.id, skin]));

export function isSkinId(id: unknown): id is string {
    return typeof id === 'string' && BY_ID.has(id);
}

/** 未知 id 回退默认皮肤 */
export function getSkin(id: unknown): SkinDef {
    return (isSkinId(id) ? BY_ID.get(id) : undefined) ?? BY_ID.get(DEFAULT_SKIN_ID)!;
}

/** 所有皮肤共用的骨架（DOM 基础、等待符号关键帧、排版、选项基础） */
export function baseSkinCss(scope: string): string {
    return withScope([DIALOG_BASE_CSS, WAIT_MARK_BASE_CSS, TYPESETTING_CSS, CHOICE_BASE_CSS].join('\n'), scope);
}

/** 世界观换皮（P12，skins/worldviews.ts）：只生成给定世界观的一份，作用域替换成 scope */
export function worldviewCss(id: WorldviewId, scope: string): string {
    return withScope(worldviewSkinCss(id, SKINS.filter((s) => s.ownsItemCard).map((s) => s.id)), scope);
}

/** 单套皮肤的全部规则（对话框、排版、等待符号、选项、状态栏、物品卡、特例、过场标题卡、纵向阅读），作用域替换成 scope，素材占位符换成 URL */
export function skinCss(skin: SkinDef, scope: string): string {
    return resolveSkinAssets(withScope([
        skin.dialogCss,
        typographyCss(skin.id, skin.typography),
        waitMarkCss(skin.id, skin.waitMark),
        skin.choiceCss,
        hudCss(skin.id, skin.hud),
        itemFrameCss(skin.id, skin.item),
        skin.extraCss ?? '',
        skin.titleCard?.css ?? '',
        logReaderCss(skin.id, skin.logReader),
    ].join('\n'), scope));
}
