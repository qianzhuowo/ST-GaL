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

/** 切图选项的九宫格：source 为原图高度，slice 为原图切线（上右下左），height 为渲染高度 */
export interface ImageChoiceSpec {
    source: number;
    slice: readonly [number, number, number, number];
    height: number;
    padding: string;
    css: string;
    hover?: string;
    active?: string;
}

function borderImage(url: string, spec: ImageChoiceSpec): string {
    const scale = spec.height / spec.source;
    const widths = spec.slice.map((value) => `${Math.round(value * scale)}px`).join(' ');
    return `border-image:url("${url}") ${spec.slice.join(' ')} fill / ${widths} stretch;`;
}

// 两端装饰按 height/source 等比缩放，中段随文字宽度拉伸，多行选项时上下切线之间纵向拉伸。
export function imageChoiceRules(skin: string, spec: ImageChoiceSpec, [normal, hover, active]: readonly [string, string, string | null]): string {
    const rules: Record<string, string> = {
        '': `box-sizing:border-box;min-height:${spec.height}px;padding:${spec.padding};border:0 solid transparent;border-radius:0;background:transparent;box-shadow:none;${borderImage(normal, spec)}${spec.css}`,
        ':hover': `border-color:transparent;background:transparent;${borderImage(hover, spec)}${spec.hover ?? ''}`,
    };
    if (active) rules[':active'] = `transform:none;${borderImage(active, spec)}${spec.active ?? ''}`;
    return choiceRules(skin, rules);
}
