// 中毒（日常说法「煎熬」）：持有者回合开始先减 1 层，再失去减层前层数的意志，不经格挡（旧 engine.js startUnitTurn 1764-1768）。
import { setStacks, type StatusMechanic } from './types';

export const poison: StatusMechanic = Object.freeze<StatusMechanic>({
    id: 'poison',
    name: '煎熬',
    description: '回合开始失去等同层数的意志（无视防守），然后减 1 层',
    debuff: true,
    decaysAtTurnEnd: false,
    turnStart: (unit) => {
        const stacks = unit.statuses.poison ?? 0;
        if (stacks <= 0) return 0;
        setStacks(unit, 'poison', stacks - 1);
        return stacks;
    },
});
