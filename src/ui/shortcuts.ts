// 演出快捷键：键位表 + 按键分发判定（纯函数，便于单测）。
// 键位沿用旧版 qzGaLSystem reader-shortcuts.js:15-24（按 event.code），旧版没有的动作（跳过、日志、回车推进）是 ST-GaL 新增。
// 不用 Ctrl / Alt / Meta 组合（旧版同样不用，免得抢浏览器与酒馆的快捷键）。暂不支持自定义键位。

export interface ShortcutDef {
    /** 动作：工具栏按钮 id（走按钮注册表的同一份 run），或下面 EXTRA 里的动作 */
    action: string;
    /** 组合键：`Shift+KeyF`、`Space`… */
    keys: readonly string[];
    label: string;
    /** 键位一览里显示的键（键太多时写成一句，如「1–9」）；不写就列出 keys */
    keysLabel?: string;
}

const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((n) => [`Digit${n}`, `Numpad${n}`]);

/** 选项（P6）动作：没有选项时不处理、不 preventDefault（↑↓ 照常滚 NVL 消息流） */
export const CHOICE_ACTIONS: ReadonlySet<string> = new Set(['choice', 'choice-prev', 'choice-next']);

export const SHORTCUTS: readonly ShortcutDef[] = Object.freeze([
    { action: 'next', keys: ['Space', 'Enter', 'ArrowRight'], label: '下一页（打字中先显示整页）' },
    { action: 'prev', keys: ['ArrowLeft'], label: '上一页' },
    { action: 'first-page', keys: ['Shift+ArrowLeft'], label: '本楼第一页' },
    { action: 'last-page', keys: ['Shift+ArrowRight'], label: '本楼最后一页' },
    { action: 'prev-turn', keys: ['BracketLeft'], label: '上一轮' },
    { action: 'next-turn', keys: ['BracketRight'], label: '下一轮' },
    { action: 'auto-play', keys: ['KeyA'], label: '自动播放 开 / 关' },
    { action: 'skip-read', keys: ['KeyF'], label: '跳过（按设置：只跳已读 / 含未读）' },
    { action: 'force-skip', keys: ['Shift+KeyF'], label: '强制跳过（含未读）' },
    { action: 'hide', keys: ['KeyH'], label: '隐藏 / 显示对话框' },
    { action: 'log', keys: ['KeyV'], label: '纵向阅读 开 / 关' },
    // F 已是「跳过」（L5，gal 习惯），F11 是浏览器自己的整页全屏：演出全屏用 Shift+Enter（大多数播放器的 Alt+Enter 被修饰键规则排除）
    { action: 'fullscreen', keys: ['Shift+Enter'], label: '全屏 进入 / 退出（Esc 也能退出）' },
    { action: 'first-turn', keys: ['KeyM'], label: '目录' },
    { action: 'quick-save', keys: ['KeyS'], label: '快速存档' },
    { action: 'quick-load', keys: ['KeyL'], label: '快速读档' },
    { action: 'cg-gallery', keys: ['KeyC'], label: 'CG 图库（模块开启时）' },
    { action: 'turn-first', keys: ['Home'], label: '第一楼' },
    { action: 'turn-latest', keys: ['End'], label: '最新' },
    { action: 'choice', keys: DIGITS, keysLabel: '1–9', label: '选第 N 个选项（有选项时）' },
    { action: 'choice-prev', keys: ['ArrowUp'], label: '上一个选项（回车选定）' },
    { action: 'choice-next', keys: ['ArrowDown'], label: '下一个选项（回车选定）' },
    { action: 'close', keys: ['Escape'], label: '收起选项 / 关闭浮层；都没有时退出演出' },
]);

const BY_COMBO = new Map<string, string>(SHORTCUTS.flatMap((s) => s.keys.map((k) => [k, s.action] as const)));

const KEY_LABELS: Record<string, string> = {
    ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Space: '空格', Enter: '回车', BracketLeft: '[', BracketRight: ']', Escape: 'Esc',
};
export function comboLabel(combo: string): string {
    return combo.split('+').map((p) => KEY_LABELS[p] ?? p.replace(/^Key/, '')).join(' + ');
}

export interface KeyLike {
    key: string;
    code: string;
    shiftKey?: boolean;
    ctrlKey?: boolean;
    altKey?: boolean;
    metaKey?: boolean;
    isComposing?: boolean;
    target?: EventTarget | null;
}

/** 正在打字的地方：输入框、下拉、可编辑区（ST 输入框、目录楼号框、存档改名框……） */
export function isTypingTarget(target: EventTarget | null | undefined): boolean {
    const el = target as HTMLElement | null;
    if (!el || typeof el.closest !== 'function') return false;
    return Boolean(el.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]'));
}

/**
 * 这次按键在演出里对应的动作；不归演出管时返回 null（不 preventDefault，按键照常给酒馆）。
 * - 输入法组字中、带 Ctrl/Alt/Meta：不管
 * - 焦点在演出外面（酒馆输入框、酒馆面板）：不管；焦点在 body 上算演出（演出是全屏浮层）
 * - 焦点在输入框里：不管（Esc 除外，交给浮层规则）
 * - 焦点在按钮上时回车留给按钮自己（键盘操作按钮）；空格照常推进（gal 习惯，也免得刚用鼠标点过的按钮被空格再按一次）
 */
export function shortcutAction(event: KeyLike, root: Element | null): string | null {
    if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return null;
    const target = event.target as Node | null;
    const doc = root?.ownerDocument;
    const onBody = !target || target === doc?.body || target === doc?.documentElement || target === doc;
    if (!onBody && !(root && target && root.contains(target))) return null;
    if (event.code === 'Escape' || event.key === 'Escape') return 'close';
    if (isTypingTarget(target)) return null;
    const combo = `${event.shiftKey ? 'Shift+' : ''}${event.code}`;
    const action = BY_COMBO.get(combo) ?? null;
    if (event.code === 'Enter' && (target as HTMLElement | null)?.closest?.('button, [role="button"], summary, a[href]')) return null;
    return action;
}
