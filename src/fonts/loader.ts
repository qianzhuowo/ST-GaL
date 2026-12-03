// 字体按需挂载：每个用到的字体族在 <head> 挂一个 <link rel="stylesheet" id="stgal-font-<key>">，同一族只挂一次。
// 脚本插入的样式表不阻塞渲染，@font-face 都是 font-display:swap：字体没到时先用回退字体显示，到了再换；
// 加载失败（404、离线）就一直用回退字体，演出照常。
import { extensionRootUrl } from '@/skins/assets';
import { FONT_ASSET_DIR, type BundledFont } from './catalog';

export const FONT_LINK_PREFIX = 'stgal-font-';

export function fontCssUrl(font: BundledFont, root: string = extensionRootUrl()): string {
    return `${root}${FONT_ASSET_DIR}${font.key}/font.css`;
}

/** 为尚未挂载的字体族补挂样式表，返回本次新挂的 key */
export function ensureFonts(fonts: readonly BundledFont[], doc: Document = document): string[] {
    const added: string[] = [];
    for (const font of fonts) {
        const id = FONT_LINK_PREFIX + font.key;
        if (doc.getElementById(id)) continue;
        const link = doc.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = fontCssUrl(font);
        link.dataset.stgalFont = font.family;
        doc.head.appendChild(link);
        added.push(font.key);
    }
    return added;
}
