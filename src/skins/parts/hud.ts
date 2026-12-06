// 移植自 qzGaLSystem（原作者授权）：app/src/visual/igs-ui/dialog-theme-hud.js（hudThemeRules）
// 状态栏跟随对话框皮肤：只换零件外观（面板、数值条、心情标签、墨色），布局与折叠逻辑沿用 HudBar。
// 旧版 DOM（#igs-status-hud .igs-hud-*）对应到新项目 HudBar 的元素：
//   面板 .stgal-hud、数值条 .stgal-hud-favor / .stgal-hud-favor-fill、心情 .stgal-hud-mood、数值 .stgal-hud-value。
// 提示弹窗 toast → 演出轻提示 .stgal-notice（ReaderNotice.vue，L3）。
// 头像、徽记（avatar/badge/placeholder）新项目暂无对应元素，数据保留在各皮肤里待后续接入。
import { rootScope } from '../frame';
import type { HudTheme } from '../types';

export function hudCss(skin: string, theme: HudTheme): string {
    const hud = `${rootScope(skin)} .stgal-hud`;
    const rules = [
        `${hud}{--igs-hud-fill-neutral:${theme.neutral};${theme.vars ?? ''}${theme.panel}}`,
        `${hud} .stgal-hud-mood{line-height:1.6;${theme.emotion}}`,
        `${hud} .stgal-hud-favor{${theme.track}}`,
        `${hud} .stgal-hud-favor-fill{${theme.fill}}`,
    ];
    if (theme.emotionBefore) rules.push(`${hud} .stgal-hud-mood::before{${theme.emotionBefore}}`);
    if (theme.emotionAfter) rules.push(`${hud} .stgal-hud-mood::after{${theme.emotionAfter}}`);
    if (theme.value) rules.push(`${hud} .stgal-hud-value{${theme.value}}`);
    if (theme.toast) rules.push(`${rootScope(skin)} .stgal-notice{${theme.toast}}`);
    if (theme.ink) rules.push(`${hud},${hud} .stgal-hud-toggle,${hud} .stgal-hud-value{color:${theme.ink};text-shadow:none;}`);
    return rules.join('\n');
}
