// 演出层的表单控件统一外观（L6 收尾）：下拉框换成自绘列表，滑条按皮肤着色。
// 原生 <select> / <input type="range"> 原样保留，仍是唯一的值来源：各处的 change / input 监听、Vue 的 v-model / :value、
// 验证脚本的 `sel.value = …; dispatchEvent(change)` 都不用改。这里只在它旁边画一个触发按钮，展开时画一张列表，
// 并拦下这个元素实例上的 value / selectedIndex 写入，让显示跟着值走。
// 入口只有 installFormControls(root)：挂在演出 / 图库 / 资料页 / 立绘工坊的根节点上，之后出现的下拉框与滑条自动接管。

const NATIVE = 'data-stgal-select-native';
const NARROW = '(max-width: 640px)';
let uid = 0;

interface Enhanced {
    select: HTMLSelectElement;
    button: HTMLButtonElement;
    label: HTMLSpanElement;
    sync: () => void;
}

const enhanced = new WeakMap<HTMLSelectElement, Enhanced>();
const hookedOptions = new WeakSet<HTMLOptionElement>();

// ===== 值写入拦截：原型上的访问器 + 写完同步显示 =====
function hookProperty<T extends HTMLElement>(el: T, proto: object, key: string, after: () => void): void {
    const desc = Object.getOwnPropertyDescriptor(proto, key);
    if (!desc?.get || !desc.set) return;
    Object.defineProperty(el, key, {
        configurable: true,
        enumerable: desc.enumerable,
        get() { return desc.get!.call(this); },
        set(v) { desc.set!.call(this, v); after(); },
    });
}

// ===== 下拉框 =====
const CHEVRON = '<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function enhanceSelect(select: HTMLSelectElement): void {
    if (enhanced.has(select) || select.multiple) return;
    const icon = Boolean(select.closest('.igs-bar-skin'));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = icon ? 'stgal-select-btn stgal-select-btn-icon' : 'stgal-select-btn';
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    const label = document.createElement('span');
    label.className = 'stgal-select-label';
    button.append(label);
    if (!icon) button.insertAdjacentHTML('beforeend', `<span class="stgal-select-chevron">${CHEVRON}</span>`);
    const aria = select.getAttribute('aria-label') ?? select.title;
    if (aria) button.setAttribute('aria-label', aria);
    if (select.title) button.title = select.title;

    const sync = () => {
        const opt = select.selectedOptions[0];
        label.textContent = opt?.textContent?.trim() ?? '';
        button.disabled = select.disabled;
        if (current?.entry.select === select) current.render();
    };
    const entry: Enhanced = { select, button, label, sync };
    enhanced.set(select, entry);
    select.setAttribute(NATIVE, '');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    select.after(button);
    hookProperty(select, HTMLSelectElement.prototype, 'value', sync);
    hookProperty(select, HTMLSelectElement.prototype, 'selectedIndex', sync);
    // Vue 的 v-model 直接写 option.selected，也要跟上
    const hookOptions = () => {
        for (const o of select.options) {
            if (hookedOptions.has(o)) continue;
            hookedOptions.add(o);
            hookProperty(o, HTMLOptionElement.prototype, 'selected', sync);
        }
    };
    hookOptions();
    select.addEventListener('change', sync);
    new MutationObserver(() => { hookOptions(); sync(); })
        .observe(select, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'label', 'selected'] });
    button.addEventListener('click', () => (current?.entry === entry ? closeList() : openList(entry)));
    button.addEventListener('keydown', (e) => onButtonKey(e, entry));
    sync();
}

/** 浮层根：列表挂在这里（不挂进带 backdrop-filter 的面板里，否则 fixed 定位会被面板截住） */
function hostRoot(el: Element): HTMLElement {
    return el.closest<HTMLElement>('#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root') ?? document.body;
}

function isClear(color: string): boolean {
    return !color || color === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(color);
}

/** 列表配色：面板底色（--ix-plate / --igs-bar-plate，没有就取最近的不透明祖先底色）铺在皮肤底色上，文字色 = 触发按钮文字色 */
function paletteOf(button: HTMLElement): Record<string, string> {
    const cs = getComputedStyle(button);
    let plate = cs.getPropertyValue('--ix-plate').trim() || cs.getPropertyValue('--igs-bar-plate').trim();
    if (!plate) {
        for (let el = button.parentElement; el; el = el.parentElement) {
            const bg = getComputedStyle(el).backgroundColor;
            if (!isClear(bg)) { plate = bg; break; }
        }
    }
    return {
        '--sx-plate': plate || '#26262e',
        '--sx-base': cs.getPropertyValue('--stgal-bg').trim() || '#1e1f24',
        '--sx-ink': cs.color,
        'font-family': cs.fontFamily,
    };
}

interface OpenList {
    entry: Enhanced;
    pop: HTMLElement;
    list: HTMLElement;
    active: number;
    render: () => void;
    cleanup: () => void;
}

let current: OpenList | null = null;

function enabledIndexes(select: HTMLSelectElement): number[] {
    return [...select.options].flatMap((o, i) => (o.disabled ? [] : [i]));
}

function openList(entry: Enhanced): void {
    closeList();
    const { select, button } = entry;
    if (select.disabled || !select.options.length) return;
    const narrow = window.matchMedia(NARROW).matches;
    const id = `stgal-select-${++uid}`;
    const pop = document.createElement('div');
    pop.className = narrow ? 'stgal-select-pop is-sheet' : 'stgal-select-pop';
    for (const [k, v] of Object.entries(paletteOf(button))) pop.style.setProperty(k, v);
    const list = document.createElement('div');
    list.className = 'stgal-select-list';
    list.id = id;
    list.setAttribute('role', 'listbox');
    const title = button.getAttribute('aria-label');
    if (title) list.setAttribute('aria-label', title);
    if (narrow && title) {
        const head = document.createElement('div');
        head.className = 'stgal-select-sheet-title';
        head.textContent = title;
        pop.append(head);
    }
    pop.append(list);
    const backdrop = narrow ? document.createElement('div') : null;
    if (backdrop) backdrop.className = 'stgal-select-backdrop';

    const state: OpenList = {
        entry, pop, list, active: select.selectedIndex,
        render: () => {
            list.textContent = '';
            [...select.options].forEach((o, i) => {
                const item = document.createElement('div');
                item.className = 'stgal-select-option';
                item.id = `${id}-${i}`;
                item.setAttribute('role', 'option');
                item.setAttribute('aria-selected', String(i === select.selectedIndex));
                if (o.disabled) item.setAttribute('aria-disabled', 'true');
                if (i === state.active) item.classList.add('is-active');
                if (o.title) item.title = o.title;
                item.dataset.index = String(i);
                item.textContent = o.textContent?.trim() ?? '';
                list.append(item);
            });
            button.setAttribute('aria-activedescendant', `${id}-${state.active}`);
        },
        cleanup: () => {},
    };
    current = state;
    state.render();
    const root = hostRoot(button);
    if (backdrop) root.append(backdrop);
    root.append(pop);
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-controls', id);
    place(pop, button, narrow);
    revealActive(list);

    // 点选项：选完关；按下时不让焦点离开触发按钮（键盘继续可用）
    pop.addEventListener('mousedown', (e) => e.preventDefault());
    pop.addEventListener('click', (e) => {
        const item = (e.target as HTMLElement).closest<HTMLElement>('.stgal-select-option');
        if (!item || item.getAttribute('aria-disabled') === 'true') return;
        choose(entry, Number(item.dataset.index));
    });
    const outside = (e: Event) => {
        const t = e.target as Node;
        if (!pop.contains(t) && !button.contains(t)) closeList();
    };
    const onScroll = (e: Event) => { if (!pop.contains(e.target as Node)) closeList(); };
    const onResize = () => closeList();
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    backdrop?.addEventListener('click', () => closeList());
    state.cleanup = () => {
        document.removeEventListener('pointerdown', outside, true);
        document.removeEventListener('scroll', onScroll, true);
        window.removeEventListener('resize', onResize);
        backdrop?.remove();
        pop.remove();
        button.setAttribute('aria-expanded', 'false');
        button.removeAttribute('aria-activedescendant');
        button.removeAttribute('aria-controls');
    };
}

/** 宽屏：贴着触发按钮，下方放不下就翻到上方，宽度不小于按钮；窄屏：底部抽屉。
 *  位置一律用 top / left 像素写死（同 .stgal-overlay：宿主给 html 加 transform 时 bottom / inset 会失准） */
function place(pop: HTMLElement, button: HTMLElement, sheet: boolean): void {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (sheet) {
        pop.style.left = '0px';
        pop.style.width = `${vw}px`;
        pop.style.top = `${vh - pop.offsetHeight}px`;
        return;
    }
    const r = button.getBoundingClientRect();
    pop.style.minWidth = `${Math.max(r.width, 140)}px`;
    const h = pop.offsetHeight;
    const w = pop.offsetWidth;
    const below = vh - r.bottom - 8;
    const top = h <= below || r.top < below ? r.bottom + 4 : r.top - 4 - h;
    pop.style.top = `${Math.max(8, Math.min(top, vh - h - 8))}px`;
    pop.style.left = `${Math.max(8, Math.min(r.left, vw - w - 8))}px`;
}

export function closeList(): void {
    const s = current;
    current = null;
    s?.cleanup();
}

function choose(entry: Enhanced, index: number): void {
    const { select, button } = entry;
    closeList();
    button.focus({ preventScroll: true });
    if (index < 0 || index === select.selectedIndex) return;
    select.selectedIndex = index;
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
}

/** 把高亮项滚进列表可视区：只动列表自己的 scrollTop（scrollIntoView 会连带滚动外层，触发「外部滚动就收起」） */
function revealActive(list: HTMLElement): void {
    const item = list.querySelector<HTMLElement>('.is-active');
    if (!item) return;
    const top = item.offsetTop - list.offsetTop;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (top + item.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = top + item.offsetHeight - list.clientHeight;
}

function move(state: OpenList, to: number): void {
    state.active = to;
    state.render();
    revealActive(state.list);
}

/** 键盘：↑↓ / Home / End 移动，Enter / Space 选中，Esc / Tab 收起，打字跳到首字匹配项；按键不再冒泡给演出快捷键 */
function onButtonKey(e: KeyboardEvent, entry: Enhanced): void {
    if (e.key === 'Tab') { closeList(); return; }
    const open = current?.entry === entry ? current : null;
    const idx = enabledIndexes(entry.select);
    if (!open) {
        // 收起时只拦展开键；Esc 等照常冒泡（设置浮层靠它关闭）
        if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); openList(entry); }
        return;
    }
    e.stopPropagation();
    if (!idx.length) return;
    const pos = (i: number) => Math.max(0, idx.indexOf(i));
    switch (e.key) {
        case 'ArrowDown': e.preventDefault(); move(open, idx[Math.min(idx.length - 1, pos(open.active) + (idx.includes(open.active) ? 1 : 0))]!); return;
        case 'ArrowUp': e.preventDefault(); move(open, idx[Math.max(0, pos(open.active) - 1)]!); return;
        case 'Home': e.preventDefault(); move(open, idx[0]!); return;
        case 'End': e.preventDefault(); move(open, idx[idx.length - 1]!); return;
        case 'Enter': case ' ': e.preventDefault(); choose(entry, open.active); return;
        case 'Escape': e.preventDefault(); closeList(); return;
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const ch = e.key.toLowerCase();
        const opts = entry.select.options;
        const order = [...idx.filter((i) => i > open.active), ...idx.filter((i) => i <= open.active)];
        const hit = order.find((i) => opts[i]!.textContent?.trim().toLowerCase().startsWith(ch));
        if (hit !== undefined) move(open, hit);
    }
}

// ===== 滑条：填充比例写进 --stgal-range-pct（WebKit 没有 progress 伪元素，靠它画已填充段） =====
const ranges = new WeakSet<HTMLInputElement>();

function enhanceRange(input: HTMLInputElement): void {
    if (ranges.has(input)) return;
    ranges.add(input);
    const sync = () => {
        const min = Number(input.min || 0);
        const max = Number(input.max || 100);
        const pct = max > min ? ((Number(input.value) - min) / (max - min)) * 100 : 0;
        input.style.setProperty('--stgal-range-pct', `${Math.max(0, Math.min(100, pct))}%`);
    };
    hookProperty(input, HTMLInputElement.prototype, 'value', sync);
    input.addEventListener('input', sync);
    input.addEventListener('change', sync);
    sync();
}

function scan(node: ParentNode): void {
    if (node instanceof HTMLSelectElement) enhanceSelect(node);
    else if (node instanceof HTMLInputElement && node.type === 'range') enhanceRange(node);
    node.querySelectorAll?.('select').forEach((s) => enhanceSelect(s));
    node.querySelectorAll?.<HTMLInputElement>('input[type="range"]').forEach((r) => enhanceRange(r));
}

/** 接管 root 里现有和以后出现的下拉框、滑条；返回卸载函数 */
export function installFormControls(root: HTMLElement): () => void {
    scan(root);
    const observer = new MutationObserver((records) => {
        for (const r of records) {
            r.addedNodes.forEach((n) => { if (n instanceof Element) scan(n); });
            // Vue 单独卸掉某个 <select> 时，它旁边的触发按钮一并拿掉
            r.removedNodes.forEach((n) => {
                if (!(n instanceof Element)) return;
                const selects = n instanceof HTMLSelectElement ? [n] : [...n.querySelectorAll('select')];
                for (const s of selects) if (!s.isConnected) enhanced.get(s)?.button.remove();
            });
        }
        if (current && !current.entry.select.isConnected) closeList();
    });
    observer.observe(root, { childList: true, subtree: true });
    return () => {
        observer.disconnect();
        if (current && root.contains(current.entry.button)) closeList();
    };
}
