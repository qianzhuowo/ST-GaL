// 移植自 qzGaLSystem（原作者授权）：app/src/visual/igs-ui/dialog-theme-choices.js
// 选项跟随对话框皮肤：只改外观，位置、宽度与字号由选项组件决定。
// P6 的选项组件按约定渲染 .igs-option-bubbles > .igs-option-bubble，样式已随皮肤注入。
import { ROOT, rootScope } from '../frame';

/** 一组选项规则：键是接在 .igs-option-bubble 后的后缀（'' / ':hover' / '::before' …） */
export function choiceRules(skin: string, rules: Record<string, string>): string {
    const s = rootScope(skin);
    return Object.entries(rules)
        .map(([suffix, body]) => `${s} .igs-option-bubble${suffix}{${body}}`)
        .join('\n');
}

export const CHOICE_BASE_CSS = [
    `${ROOT}[data-igs-dialog-skin] .igs-option-bubbles{margin-bottom:var(--igs-skin-plate-rise,0px);}`,
    `${ROOT}[data-igs-dialog-skin] .igs-option-bubble{position:relative;-webkit-backdrop-filter:none;backdrop-filter:none;transition:background-color .18s,border-color .18s,color .18s,box-shadow .18s,transform .12s;}`,
    `${ROOT}[data-igs-dialog-skin] .igs-option-bubble:focus-visible{outline:2px solid currentColor;outline-offset:3px;}`,
].join('\n');
