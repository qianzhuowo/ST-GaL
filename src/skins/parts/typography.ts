// 移植自 qzGaLSystem（原作者授权）：app/src/visual/igs-ui/dialog-theme-typography.js
// 皮肤默认排版：名牌 / 正文 / 心里话 / 旁白的字体与颜色。
// 字体族先写皮肤原设计的首选字体，再按系统字体回退；P2 打包字体文件后首选字体才真正生效，这里不必改。
import { ROOT, rootScope } from '../frame';
import type { SkinTypography } from '../types';

export const FONT_SERIF = '"Source Han Serif CN","Noto Serif CJK SC","Songti SC","SimSun",serif';
export const FONT_SANS = '"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
export const FONT_ROUNDED = '"IGS Rounded","Microsoft YaHei",sans-serif';
export const FONT_CHILL_ROUND = '"ChillRoundF","IGS Rounded","Microsoft YaHei",sans-serif';
export const FONT_WENKAI = '"LXGW WenKai","KaiTi","STKaiti",' + FONT_SERIF;
export const FONT_WENKAI_LITE = '"LXGW WenKai Lite",' + FONT_WENKAI;
export const FONT_NEO_ZHISONG = '"LXGW Neo ZhiSong",' + FONT_SERIF;
export const FONT_NEO_XIHEI = '"LXGW Neo XiHei","Source Han Sans CN",' + FONT_SANS;
export const FONT_SOURCE_HAN_SANS = '"Source Han Sans CN","LXGW Neo XiHei",' + FONT_SANS;
export const FONT_HUIWEN = '"Huiwen Mincho",' + FONT_SERIF;
export const FONT_YUYANG = '"Tsanger YuYang",' + FONT_WENKAI;
export const FONT_SMILEY = '"Smiley Sans","Source Han Sans CN",' + FONT_SANS;
export const FONT_ZCOOL_KUAILE = '"ZCOOL KuaiLe",' + FONT_ROUNDED;
export const FONT_MAOKEN_ZHUYUAN = '"MaokenZhuyuanTi","ChillRoundF",' + FONT_ROUNDED;
export const FONT_YOZAI = '"Yozai",' + FONT_WENKAI;
export const FONT_CORMORANT = '"Cormorant Garamond","LXGW Neo ZhiSong",' + FONT_SERIF;
export const FONT_GREAT_VIBES = '"Great Vibes","Pinyon Script",' + FONT_SERIF;
export const FONT_CINZEL = '"Cinzel","LXGW Neo ZhiSong",' + FONT_SERIF;
export const FONT_QUICKSAND = '"Quicksand","Caveat","Tsanger YuYang",' + FONT_SANS;
export const FONT_MASHANZHENG = '"IGS-MaShanZheng","LXGW WenKai","KaiTi","STKaiti",serif';

/** 皮肤排版规则：名牌与正文按讲话类型（data-igs-kind = say / thought / narration）换字体与颜色 */
export function typographyCss(skin: string, t: SkinTypography): string {
    const root = rootScope(skin);
    const dialog = `${root} .igs-dialog`;
    return [
        `${root}{--igs-name-font:${t.nameFont};--igs-name-color:${t.nameColor};--igs-text-font:${t.textFont};--igs-text-color:${t.textColor};}`,
        `${dialog} .igs-speaker{font-family:${t.nameFont};color:${t.nameColor};text-align:${t.nameAlign};}`,
        `${dialog} .igs-text{font-family:${t.textFont};color:${t.textColor};}`,
        `${dialog}[data-igs-kind="thought"] .igs-text{font-family:${t.thoughtFont};color:${t.thoughtColor};}`,
        `${dialog}[data-igs-kind="narration"] .igs-text{font-family:${t.narrationFont};color:${t.narrationColor};}`,
    ].join('\n');
}

// 中文正文排版：严格避头尾、中西文自动间距、字距微调；不支持的浏览器按原样渲染。
export const TYPESETTING_CSS = `${ROOT} .igs-text{line-break:strict;overflow-wrap:break-word;text-autospace:normal;font-kerning:normal;text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;}`;
