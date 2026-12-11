// 纵向阅读的皮肤零件（P11，移植自 qzGaLSystem log-reader-parts.js:339-358 logPartsStyleText 与 log-reader-theme.js 的 plate）。
// 皮肤只给描边、圆角与颜色，写成 .stgal-log 上的变量；头像外形（圆角方 / 圆 / 破框三种底框）、胶囊大小的几何在 styles/main.css，
// 由设置 reader.avatarStyle / moodSize 选，LogLayout 不按皮肤分支。
import { rootScope } from '../frame';
import type { SkinLogReader } from '../types';

export function logReaderCss(skin: string, spec: SkinLogReader): string {
    const c = spec.chip;
    const vars = [
        `--stgal-log-ring:${spec.ring}`,
        `--stgal-log-radius:${spec.radius ?? 14}px`,
        `--stgal-log-plate:${spec.plate}`,
        `--stgal-log-chip-r:${c.radius}px`,
        `--stgal-log-chip-bg:${c.bg ?? spec.plate}`,
        c.ink ? `--stgal-log-chip-ink:${c.ink}` : '',
        c.clip ? `--stgal-log-chip-clip:${c.clip}` : '',
        c.padX !== undefined ? `--stgal-log-chip-px:${c.padX}px` : '',
    ].filter(Boolean).join(';');
    return `${rootScope(skin)} .stgal-log{${vars};}`;
}
