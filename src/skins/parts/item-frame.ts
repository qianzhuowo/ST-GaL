// 移植自 qzGaLSystem（原作者授权）：app/src/visual/igs-ui/dialog-theme-item-frames.js（getDialogThemeItemFrameStyleText）
// 物品卡跟随对话框皮肤：每套皮肤一套呼应自己边框语言的框。只改框与配色，位置与动画由 ItemCard 决定。
// 旧版 .igs-fx-item-card / -icon / -name / -desc 对应新项目 .stgal-item-card / .stgal-item-icon / .stgal-item-title b / .stgal-item-note。
// ::before 是「动作标记」（颜色取 --igs-item-mark：获得 = 物品强调色），::after 放皮肤自己的角饰。
import { rootScope } from '../frame';
import type { ItemFrame } from '../types';

export function itemFrameCss(skin: string, f: ItemFrame): string {
    const card = `${rootScope(skin)} .stgal-item-card`;
    const rules = [
        `${rootScope(skin)}{--igs-item-mention-color:${f.mention};}`,
        `${card}{--igs-item-mark:var(--igs-item-accent-c);${f.card}color:${f.ink};}`,
        `${card}::before{content:"";position:absolute;background:var(--igs-item-mark);pointer-events:none;${f.before}}`,
        `${card} .stgal-item-icon{${f.icon}}`,
        `${card} .stgal-item-title,${card} .stgal-item-title b{color:${f.ink};}`,
        `${card} .stgal-item-draw{color:${f.ink};}`,
    ];
    if (f.after) rules.push(`${card}::after{content:"";position:absolute;pointer-events:none;${f.after}}`);
    if (f.name) rules.push(`${card} .stgal-item-title b{${f.name}}`);
    if (f.desc) rules.push(`${card} .stgal-item-note{${f.desc}}`);
    return rules.join('\n');
}
