// 站位算法（纯函数，P7 三人同屏）：规则照旧版 qzGaLSystem（scene/stage-cast.js resolveStageCast / pickCastMembers，
// visual/igs-ui/stage-cast-render.js resolveCastCapacity / layoutCastSlots），出处与差异见 docs/演出-同屏.md。
// - 在场名单：本场景（地点没变）里开过口的人；换地点时清空、首次开口顺序归零；
// - 本页说话人必定上台，其余按最近开口截断到容量；
// - 上台的人按本场景首次开口顺序从左到右排（说话人切换时其他人不跳位）。
// ADV 与 NVL 共用同一结果，布局切换时站位保持一致；席位中心由布局决定（seatCenters）。
import type { StageEvent } from '@/stage/events';

export type CastCapacity = 2 | 3;

/** 窄舞台阈值同旧版 NARROW_STAGE_WIDTH */
export const NARROW_STAGE_WIDTH = 768;

/** 容量：舞台宽 < 768 或竖向（高 > 宽）时 2 人，其余 3 人（同旧版 resolveCastCapacity 的网页 / 全屏分支）。量不到尺寸时按 3 人 */
export function castCapacity(width: number, height: number): CastCapacity {
    const w = Number(width) || 0;
    const h = Number(height) || 0;
    if (w > 0 && (w < NARROW_STAGE_WIDTH || h > w)) return 2;
    return 3;
}

/** 一次扫描生成各步的席位。仅保留最近发言的至多三人，按本场首次发言排序。 */
export function castTimeline(events: readonly StageEvent[], capacity: number): string[][] {
    const limit = Math.max(1, Math.min(3, Math.floor(Number(capacity)) || 1));
    const order = new Map<string, number>();
    let location = '';
    let recent: string[] = [];
    let seats: string[] = [];
    return events.map((event) => {
        if (event.kind === 'scene') {
            const place = event.location.trim();
            if (place && place !== location) {
                order.clear();
                recent = [];
                seats = [];
                location = place;
            }
        } else if ((event.kind === 'say' || event.kind === 'thought') && event.character) {
            const actor = event.character;
            if (!order.has(actor)) order.set(actor, order.size);
            recent = [actor, ...recent.filter((name) => name !== actor)].slice(0, limit);
            seats = [...recent].sort((a, b) => order.get(a)! - order.get(b)!);
        }
        return seats;
    });
}

export type StageLayoutKind = 'adv' | 'nvl';

/**
 * 席位中心（占舞台宽的百分比），从左到右。
 * ADV：1 人居中；2 人 22 / 78（P3 的两席）；3 人 18 / 50 / 82（旧版 SLOT_CENTER_X[3]）。
 * NVL：中间是正文流，两侧立绘栏中心 11 / 89；1 人仍站左栏，3 人时中席位于正文上方。
 */
const CENTERS: Readonly<Record<StageLayoutKind, Readonly<Record<number, readonly number[]>>>> = Object.freeze({
    adv: Object.freeze({ 1: [50], 2: [22, 78], 3: [18, 50, 82] }),
    nvl: Object.freeze({ 1: [11], 2: [11, 89], 3: [11, 50, 89] }),
});

export function seatCenters(layout: StageLayoutKind, count: number): readonly number[] {
    const n = Math.max(0, Math.min(3, Math.floor(count)));
    return n ? CENTERS[layout][n]! : [];
}

export type SeatSide = 'left' | 'center' | 'right';

/** 席位中心 → 左 / 中 / 右（同 entranceSide 的阈值：>55 右、<45 左） */
export function seatSide(x: number): SeatSide {
    return x > 55 ? 'right' : x < 45 ? 'left' : 'center';
}
