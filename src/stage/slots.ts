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

interface Member {
    /** 本场景首次开口的先后 */
    order: number;
    /** 最近一次开口的先后 */
    last: number;
}

/**
 * 站位：events 是游标及之前的全部事件（含当前页），返回台上的人，从左到右。
 * 最后一个事件若是台词 / 独白，它的角色就是本页说话人，必定上台；否则（旁白、插图等）按最近开口取满容量。
 */
export function deriveStageCast(events: readonly StageEvent[], capacity: number = 3): string[] {
    const seats = Math.max(1, Math.min(3, Math.floor(Number(capacity)) || 1));
    const members = new Map<string, Member>();
    let location = '';
    let nextOrder = 0;
    let tick = 0;
    for (const event of events) {
        if (event.kind === 'scene') {
            // 只有地点变了才算换场景（同一地点只改时间 / 天气不清台；没写地点的场景标签也不清）
            const place = event.location.trim();
            if (place && place !== location) {
                members.clear();
                nextOrder = 0;
                location = place;
            }
            continue;
        }
        if (event.kind !== 'say' && event.kind !== 'thought') continue;
        const actor = event.character;
        if (!actor) continue;
        const prev = members.get(actor);
        members.set(actor, { order: prev ? prev.order : nextOrder++, last: tick++ });
    }
    const tail = events[events.length - 1];
    const speaker = tail && (tail.kind === 'say' || tail.kind === 'thought') && members.has(tail.character) ? tail.character : null;
    const ranked = [...members.entries()].filter(([name]) => name !== speaker).sort((a, b) => b[1].last - a[1].last);
    const kept = ranked.slice(0, speaker ? seats - 1 : seats).map(([name]) => name);
    if (speaker) kept.push(speaker);
    return kept.sort((a, b) => members.get(a)!.order - members.get(b)!.order);
}

export type StageLayoutKind = 'adv' | 'nvl';

/**
 * 席位中心（占舞台宽的百分比），从左到右。
 * ADV：1 人居中；2 人 22 / 78（P3 的两席）；3 人 18 / 50 / 82（旧版 SLOT_CENTER_X[3]）。
 * NVL：中间是正文流，两侧立绘栏中心 11 / 89；1 人仍站左栏，3 人时中间那位站在正文流后面（正文流加底纱）。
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
