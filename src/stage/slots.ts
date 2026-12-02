// 站位算法（纯函数）：左右两席，新发言者优先进空位；两边都有人时替换更久没说话的一侧。
// ADV 与 NVL 共用同一结果，布局切换时站位保持一致。
import type { StageEvent } from '@/stage/events';

export type Seat = 'left' | 'right';

export interface StageSlots {
    /** 当前两席的角色（null = 空位） */
    slots: Record<Seat, string | null>;
    /** 事件索引 -> 该事件发言者所在席位 */
    seatByEvent: Map<number, Seat>;
}

export function deriveStageSlots(
    events: readonly StageEvent[],
    initial?: Partial<Record<Seat, string | null>>,
): StageSlots {
    const slots: Record<Seat, string | null> = {
        left: initial?.left ?? null,
        right: initial?.right ?? null,
    };
    const lastSpoke: Record<Seat, number> = { left: -1, right: -1 };
    const seatByEvent = new Map<number, Seat>();
    let tick = 0;

    events.forEach((event, index) => {
        if (event.kind !== 'say' && event.kind !== 'thought') return;
        const actor = event.character;
        if (!actor) return;
        const seat: Seat =
            slots.left === actor ? 'left'
            : slots.right === actor ? 'right'
            : slots.left === null ? 'left'
            : slots.right === null ? 'right'
            : lastSpoke.left <= lastSpoke.right ? 'left' : 'right';
        slots[seat] = actor;
        lastSpoke[seat] = tick++;
        seatByEvent.set(index, seat);
    });

    return { slots, seatByEvent };
}
