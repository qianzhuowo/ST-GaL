// 切图皮肤的素材：位图放在扩展根目录的 assets/skins/<皮肤 id>/（随仓库分发，deploy 一并拷贝）。
// 皮肤模块里只写占位符 skinAsset(id, file)，注入时 resolveSkinAssets 换成绝对 URL；
// 根地址由入口按自身 import.meta.url 推出（dist/st-gal.js 的上一级），ST 与 tt 都是扩展目录本身。
// 移植自 qzGaLSystem（原作者授权）：dialog-skin-style.js 的素材占位、预取与加载失败回退。
import { ROOT, rootScope } from './frame';

const TOKEN_RE = /__IGS_ASSET__([a-z0-9-]+)\/([a-z0-9-]+\.(?:png|webp))__/g;
export const SKIN_ASSET_DIR = 'assets/skins/';
/** 素材加载失败（或超时）时挂在舞台上的属性：皮肤改用纯色 / 渐变底 */
export const SKIN_FALLBACK_ATTR = 'data-igs-skin-fallback';
const ASSET_TIMEOUT_MS = 4000;

let extensionRoot = '';

/** 入口调用一次：扩展根目录的绝对 URL（以 / 结尾） */
export function setExtensionRoot(url: string): void {
    extensionRoot = url.endsWith('/') ? url : `${url}/`;
}

/** 扩展根目录的绝对 URL（以 / 结尾）；皮肤素材与字体共用 */
export function extensionRootUrl(): string {
    return extensionRoot;
}

/** 皮肤 CSS 里的素材占位符 */
export function skinAsset(skin: string, file: string): string {
    return `__IGS_ASSET__${skin}/${file}__`;
}

export function skinAssetUrl(skin: string, file: string): string {
    return `${extensionRoot}${SKIN_ASSET_DIR}${skin}/${file}`;
}

export function resolveSkinAssets(css: string): string {
    return css.replace(TOKEN_RE, (_m, skin: string, file: string) => skinAssetUrl(skin, file));
}

/** 已解析的皮肤 CSS 里引用的外部图片（不含 data: URL） */
export function listSkinAssetUrls(css: string): string[] {
    const urls = new Set<string>();
    for (const [, url] of css.matchAll(/url\("([^"]+)"\)/g)) {
        if (url && !url.startsWith('data:')) urls.add(url);
    }
    return [...urls];
}

/** 素材失败时的纯色底（颜色取自各素材中段的实测均色） */
export interface SkinFallbackPalette {
    paper?: string;
    edge?: string;
    plate?: string;
    choice?: string;
    hover?: string;
    active?: string;
    /** 状态栏心情标签底 */
    tag?: string;
    /** 通栏皮肤只换黑纱 */
    veil?: string;
}

export function fallbackCss(skin: string, p: SkinFallbackPalette): string {
    const root = `${ROOT}[${SKIN_FALLBACK_ATTR}]`;
    const dialog = `${root} .igs-dialog[data-igs-dialog-skin="${skin}"]`;
    if (p.veil) return `${dialog}{border-image:none!important;background:${p.veil}!important;}`;
    const bubble = `${root}[data-igs-dialog-skin="${skin}"] .igs-option-bubble`;
    const flat = 'border-image:none!important;';
    const rules = [
        `${dialog}{${flat}background:linear-gradient(180deg,color-mix(in srgb,${p.paper} 86%,#fff),${p.paper})!important;border:2px solid ${p.edge}!important;border-radius:10px!important;}`,
        `${dialog} .igs-speaker{${flat}background:${p.plate}!important;border:2px solid ${p.edge}!important;border-radius:999px!important;}`,
        `${bubble}{${flat}background:${p.choice}!important;border:2px solid ${p.edge}!important;border-radius:8px!important;}`,
        `${bubble}:hover{${flat}background:${p.hover}!important;}`,
    ];
    if (p.active) rules.push(`${bubble}:active{${flat}background:${p.active}!important;}`);
    if (p.tag) rules.push(`${rootScope(skin)}[${SKIN_FALLBACK_ATTR}] .stgal-hud-mood{${flat}background:${p.tag}!important;border-radius:3px!important;}`);
    return rules.join('\n');
}

/**
 * 预取当前皮肤的素材：任一张失败或超时未到就给 el 挂上回退属性，全部到齐再撤掉，避免出现空白对话框。
 * 返回取消函数（换皮肤或卸载时调用）。
 */
export function watchSkinAssets(el: HTMLElement, css: string): () => void {
    el.removeAttribute(SKIN_FALLBACK_ATTR);
    const urls = listSkinAssetUrls(css);
    if (!urls.length) return () => {};
    let pending = urls.length;
    let failed = false;
    let cancelled = false;
    const timer = setTimeout(() => {
        if (!cancelled && pending > 0) el.setAttribute(SKIN_FALLBACK_ATTR, '1');
    }, ASSET_TIMEOUT_MS);
    for (const url of urls) {
        const image = new Image();
        image.onload = () => {
            if (cancelled) return;
            pending -= 1;
            if (pending === 0 && !failed) {
                clearTimeout(timer);
                el.removeAttribute(SKIN_FALLBACK_ATTR);
            }
        };
        image.onerror = () => {
            if (cancelled) return;
            failed = true;
            el.setAttribute(SKIN_FALLBACK_ATTR, '1');
        };
        image.src = url;
    }
    return () => {
        cancelled = true;
        clearTimeout(timer);
    };
}
