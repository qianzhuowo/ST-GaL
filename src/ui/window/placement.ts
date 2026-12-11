// 演出窗口里要碰酒馆页面的两种（P14）：停靠（dock）量酒馆输入区，楼层内嵌（embedded）把演出根节点挂进楼层。
// 规则（哪种窗口、挂哪一楼）在 model.ts；这里只接宿主 DOM。换窗口、关演出时由 watch 的 onCleanup 收回，酒馆页面恢复原样。
// 酒馆节点（1.15.0 public/index.html:7830-7880、1.19.0 / tt 2.5.1 同 id）：#chat 里每楼一个 .mes（mesid、is_user、is_system），
// 楼里 .mes_block > .mes_text 是正文；#form_sheld 是底部输入区（含快捷回复栏）。
import { ref, watch, type Ref } from 'vue';
import { embedFloorIndex, type WindowMode } from '@/ui/window/model';

/** 内嵌时楼上挂的标记：main.css 按它藏起这楼的正文（编辑时反过来），只作用于这一楼 */
export const EMBED_ATTR = 'data-stgal-embed';

const attrTrue = (el: Element, name: string) => el.getAttribute(name) === 'true';

/** 内嵌目标：#chat 里最新一座 AI 楼的 .mes_block（DOM 里按楼序排列，tt 窗口化加载时最新几楼也总在） */
function embedTarget(chat: Element): { mes: Element; block: Element; text: Element } | null {
    const all = [...chat.querySelectorAll(':scope > .mes')];
    const i = embedFloorIndex(all.map((el) => ({ isUser: attrTrue(el, 'is_user'), isSystem: attrTrue(el, 'is_system') })));
    const mes = all[i];
    const text = mes?.querySelector('.mes_block > .mes_text');
    return mes && text ? { mes, block: text.parentElement!, text } : null;
}

/** 停靠：从页顶铺到输入区上沿，键盘弹起时不超过可见高（同旧版 reader-runtime.js:552-558） */
function dockHeight(form: Element | null): number {
    const view = globalThis.visualViewport?.height || globalThis.innerHeight || 0;
    const top = form ? form.getBoundingClientRect().top : view;
    return Math.max(0, Math.round(top > 0 ? Math.min(top, view) : view));
}

/** root：演出根节点 #stgal-root。返回 embedded = 当前确实挂在楼里（挂不上时 ReaderShell 按网页全屏显示）。
 *  关演出时组件作用域停止，watch 的清理把根节点放回 body、楼层恢复原样，再由 reader-root 移除 */
export function useWindowPlacement(mode: Ref<WindowMode>, root: () => HTMLElement | null) {
    const embedded = ref(false);

    watch(mode, (m, _old, onCleanup) => {
        const el = root();
        if (!el) return;
        if (m === 'dock') onCleanup(dock(el));
        if (m === 'embedded') onCleanup(embed(el));
    }, { immediate: true });

    function dock(el: HTMLElement): () => void {
        const form = document.getElementById('form_sheld');
        const sync = () => el.style.setProperty('--stgal-dock-h', `${dockHeight(form)}px`);
        sync();
        const vv = globalThis.visualViewport;
        const observer = typeof ResizeObserver === 'function' && form ? new ResizeObserver(sync) : null;
        if (form) observer?.observe(form);
        globalThis.addEventListener('resize', sync);
        vv?.addEventListener('resize', sync);
        vv?.addEventListener('scroll', sync);
        return () => {
            observer?.disconnect();
            globalThis.removeEventListener('resize', sync);
            vv?.removeEventListener('resize', sync);
            vv?.removeEventListener('scroll', sync);
            el.style.removeProperty('--stgal-dock-h');
        };
    }

    function embed(el: HTMLElement): () => void {
        const chat = document.getElementById('chat');
        let host: Element | null = null;
        const release = () => {
            host?.removeAttribute(EMBED_ATTR);
            host = null;
        };
        // 重新找挂点：新楼到来、删楼、重新生成、换聊天都会增删 #chat 的直接子节点；楼里的重画（swipe、编辑保存、流式）不碰 .mes_block 里的演出
        const place = () => {
            const target = chat ? embedTarget(chat) : null;
            if (!target) {
                release();
                if (el.parentElement !== document.body) document.body.appendChild(el);
                embedded.value = false;
                return;
            }
            if (host !== target.mes) {
                release();
                host = target.mes;
                host.setAttribute(EMBED_ATTR, '');
            }
            if (el.nextElementSibling !== target.text || el.parentElement !== target.block) {
                const focused = el.contains(document.activeElement);
                target.block.insertBefore(el, target.text);
                if (focused) el.querySelector<HTMLElement>('.stgal-overlay')?.focus({ preventScroll: true });
                // 等这一帧排版（刚打开时演出还没渲染出高度）再滚进可见区
                requestAnimationFrame(() => revealInChat(chat!, el));
            }
            embedded.value = true;
        };
        place();
        const observer = chat ? new MutationObserver(place) : null;
        if (chat) observer?.observe(chat, { childList: true });
        // 酒馆的左右划 swipe（lib/swiped-events.js 听 document，RossAscends-mods.js:909-956 在 .last_mes 里划就点 swipe，右划最新一楼 = 重新生成）：
        // 演出里的触摸不传到 document，酒馆就不会把在演出里划一下当成 swipe（演出里自己的触摸处理都在内层，先于这里）
        const stop = (e: Event) => e.stopPropagation();
        el.addEventListener('touchstart', stop);
        el.addEventListener('touchend', stop);
        return () => {
            observer?.disconnect();
            el.removeEventListener('touchstart', stop);
            el.removeEventListener('touchend', stop);
            release();
            if (el.parentElement !== document.body) document.body.appendChild(el);
            embedded.value = false;
        };
    }

    return { embedded };
}

/** 挂上后把演出滚进聊天的可见区：只滚 #chat 自己（scrollIntoView 会连带滚动酒馆页面，见 P8 1.19.0 修正） */
function revealInChat(chat: Element, el: Element): void {
    const c = chat.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.bottom > c.bottom) chat.scrollTop += Math.min(r.bottom - c.bottom, r.top - c.top);
    else if (r.top < c.top) chat.scrollTop -= c.top - r.top;
}
