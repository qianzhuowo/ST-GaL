// 同一场景与发言顺序，两个构图规则：ADV 按首次开口排序；NVL 只替换最久未发言的槽。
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

/** 一次扫描生成各步的席位。返回的历史席位不再被后续发言修改。 */
export function castTimeline(events: readonly StageEvent[], capacity: number | 'nvl',
    namedActors?: (text: string) => string[]): string[][] {
    const limit = capacity === 'nvl' ? 2 : Math.max(1, Math.min(3, Math.floor(Number(capacity)) || 1));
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
        } else if (event.kind === 'narration' && !seats.length && namedActors) {
            // 空镜里被点名的人先入场，不虚构发言、表情或台词。
            seats = namedActors(event.text).slice(0, limit);
            recent = [...seats];
            seats.forEach((actor, i) => order.set(actor, i));
        } else if ((event.kind === 'say' || event.kind === 'thought') && event.character) {
            const actor = event.character;

            recent = [actor, ...recent.filter((name) => name !== actor)].slice(0, limit);
            if (capacity === 'nvl') {
                if (!seats.includes(actor)) {
                    seats = seats.length < limit ? [...seats, actor]
                        : seats.map((name) => name === recent[1] ? name : actor);
                }
            } else {
                if (!order.has(actor)) order.set(actor, order.size);
                seats = [...recent].sort((a, b) => order.get(a)! - order.get(b)!);
            }
        }
        return seats;
    });
}

export type StageLayoutKind = 'adv' | 'nvl';

/**
 * 席位中心（占舞台宽的百分比），从左到右。
 * ADV：1 人居中；2 人 22 / 78（P3 的两席）；3 人 18 / 50 / 82（旧版 SLOT_CENTER_X[3]）。
 * NVL：单人宽屏左侧放大，竖屏居中；双人左右固定。
 */
const ADV_CENTERS = [[], [50], [22, 78], [18, 50, 82]] as const;
export function seatCenters(layout: StageLayoutKind, count: number, stacked = false): readonly number[] {
    if (!count) return [];
    if (layout === 'adv') return ADV_CENTERS[count]!;
    if (count === 1) return stacked ? [50] : [20];
    return stacked ? [26, 74] : [13.5, 86.5];
}

export type SeatSide = 'left' | 'center' | 'right';

/** 席位中心 → 左 / 中 / 右（同 entranceSide 的阈值：>55 右、<45 左） */
export function seatSide(x: number): SeatSide {
    return x > 55 ? 'right' : x < 45 ? 'left' : 'center';
}
