import { describe, expect, it } from 'vitest';
import { deriveStageSlots } from '@/stage/slots';
import type { StageEvent } from '@/stage/events';

function say(character: string): StageEvent {
    return { kind: 'say', character, mood: '平和', outfit: '', text: '…' };
}

describe('deriveStageSlots', () => {
    it('新发言者优先进空位：左先右后', () => {
        const { slots, seatByEvent } = deriveStageSlots([say('A'), say('B')]);
        expect(slots).toEqual({ left: 'A', right: 'B' });
        expect(seatByEvent.get(0)).toBe('left');
        expect(seatByEvent.get(1)).toBe('right');
    });

    it('已在场的角色保持原席位', () => {
        const { slots } = deriveStageSlots([say('A'), say('B'), say('A')]);
        expect(slots).toEqual({ left: 'A', right: 'B' });
    });

    it('两席已满时替换更久没说话的一侧', () => {
        const { slots, seatByEvent } = deriveStageSlots([say('A'), say('B'), say('C')]);
        // A(tick0) 在左，B(tick1) 在右 → C 替换左侧的 A
        expect(slots).toEqual({ left: 'C', right: 'B' });
        expect(seatByEvent.get(2)).toBe('left');
    });

    it('旁白与场景事件不影响站位', () => {
        const events: StageEvent[] = [
            { kind: 'narration', text: 'x' },
            say('A'),
            { kind: 'scene', location: 'l', time: 't', weather: 'w' },
        ];
        const { slots } = deriveStageSlots(events);
        expect(slots).toEqual({ left: 'A', right: null });
    });

    it('支持以既有站位为初值（布局切换时保持一致）', () => {
        const { slots } = deriveStageSlots([say('C')], { left: 'A', right: 'B' });
        // A tick=-1 与 B tick=-1 相同 → 替换左
        expect(slots).toEqual({ left: 'C', right: 'B' });
    });
});
