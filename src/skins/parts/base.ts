// 所有皮肤共用的对话框骨架（移植自 qzGaLSystem（原作者授权）：original-reader-source.js 的 .igs-dialog 基础样式）。
// DOM 约定：
//   ROOT[data-igs-dialog-skin][data-igs-dread]
//     .igs-click-layer                       画面层（恐怖皮肤的暗角 / 噪点挂在它的伪元素上）
//     .igs-dialog-layer
//       .igs-dialog-gradient-veil            渐变黑幕（只有渐变黑幕皮肤显示）
//       .igs-dialog[data-igs-dialog-skin][data-igs-has-speaker="1"][data-igs-kind]
//         .igs-speaker / .igs-text[data-igs-wait][data-igs-typewriter] / .igs-controls
import { ROOT } from '../frame';

export const DIALOG_BASE_CSS = [
    `${ROOT} .igs-click-layer{position:absolute;inset:0;pointer-events:none;z-index:3;}`,
    `${ROOT} .igs-dialog-layer{position:absolute;inset:0;pointer-events:none;z-index:4;}`,
    `${ROOT} .igs-dialog{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:min(980px,calc(100% - 28px));box-sizing:border-box;pointer-events:auto;cursor:pointer;color:#f4f4f6;font-size:calc(17px * var(--stgal-font-scale,1));line-height:1.75;text-align:left;--igs-skin-scale:var(--stgal-skin-scale,1);}`,
    `${ROOT} .igs-dialog .igs-speaker{display:none;}`,
    `${ROOT} .igs-dialog[data-igs-has-speaker="1"] .igs-speaker{display:block;}`,
    `${ROOT} .igs-dialog .igs-text{white-space:pre-wrap;word-break:break-word;}`,
    `${ROOT} .igs-dialog .igs-controls{position:absolute;right:14px;bottom:6px;z-index:3;display:flex;gap:6px;}`,
    `@container stgal-stage (min-height:460px){${ROOT} .igs-dialog{--stgal-dialog-extra:3.6em;}}`,
    `@container stgal-stage (min-width:960px) and (min-height:600px){
        ${ROOT} .igs-dialog{width:min(1240px,94cqw);font-size:calc(clamp(20px,1.6cqw,26px) * var(--stgal-font-scale,1));--igs-skin-scale:calc(1.2 * var(--stgal-skin-scale,1));}
    }`,
    `@container stgal-stage (max-width:640px){${ROOT} .igs-dialog{font-size:calc(15px * var(--stgal-font-scale,1));line-height:1.68;bottom:8px;width:calc(100% - 16px);}}`,
].join('\n');
