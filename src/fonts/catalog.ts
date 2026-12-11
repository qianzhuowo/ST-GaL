// 随扩展分发的字体（方案 A+D）：每套一个字重（400，粗体由浏览器模拟）、只带覆盖 GB2312 的分片。
// 文件在扩展根目录 assets/fonts/<dir>/（scripts/build-fonts.mjs 生成）：font.css 里是该族全部 @font-face（相对地址指向同目录的 woff2）。
// 只为当前皮肤（或用户指定）用到的字体族挂 <link>；浏览器再按 unicode-range 只下载页面上真正出现的字所在分片。
// GB2312 以外的字（生僻字、部分繁体）不在分片里，浏览器回退到字体栈的下一个字体 / 系统字体。
import { FONT_CHILL_ROUND, FONT_MASHANZHENG, FONT_ROUNDED, FONT_SERIF, FONT_SMILEY, FONT_WENKAI } from '@/skins/parts/typography';

export interface BundledFont {
    /** 设置里存的值，也是 assets/fonts/ 下的目录名 */
    key: string;
    /** CSS font-family 名（皮肤字体栈里写的就是它） */
    family: string;
    /** 设置面板显示名 */
    label: string;
    /** 用户指定这套字体时的完整字体栈（首选它，再回退系统字体） */
    stack: string;
}

export const BUNDLED_FONTS: readonly BundledFont[] = Object.freeze([
    { key: 'igs-rounded', family: 'IGS Rounded', label: '有爱圆体', stack: FONT_ROUNDED },
    { key: 'lxgw-wenkai', family: 'LXGW WenKai', label: '霞鹜文楷', stack: FONT_WENKAI },
    { key: 'source-han-serif-cn', family: 'Source Han Serif CN', label: '思源宋体', stack: FONT_SERIF },
    { key: 'chill-round-f', family: 'ChillRoundF', label: '寒蝉全圆体', stack: FONT_CHILL_ROUND },
    { key: 'smiley-sans', family: 'Smiley Sans', label: '得意黑', stack: FONT_SMILEY },
    { key: 'ma-shan-zheng', family: 'IGS-MaShanZheng', label: '马善政（毛笔）', stack: FONT_MASHANZHENG },
]);

export const FONT_ASSET_DIR = 'assets/fonts/';

const BY_KEY = new Map(BUNDLED_FONTS.map((f) => [f.key, f]));

export function getBundledFont(key: unknown): BundledFont | undefined {
    return typeof key === 'string' ? BY_KEY.get(key) : undefined;
}

/** CSS 文本里出现的随包字体（按 BUNDLED_FONTS 顺序；只认带引号的族名，与皮肤字体栈写法一致） */
export function bundledFontsIn(css: string): BundledFont[] {
    return BUNDLED_FONTS.filter((f) => css.includes(`"${f.family}"`) || css.includes(`'${f.family}'`));
}
