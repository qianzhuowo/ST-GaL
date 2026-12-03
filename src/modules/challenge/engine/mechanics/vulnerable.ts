// 易伤（日常说法「破绽」）：受击方承受的单次伤害乘 1.5，向下取整；回合结束减 1 层（旧 battle-state.js computeDamage + relic-modify vulnerablePercent 默认 150）。
import type { StatusMechanic } from './types';

export const VULNERABLE_PERCENT = 150;

export const vulnerable: StatusMechanic = Object.freeze({
    id: 'vulnerable',
    name: '破绽',
    description: `受到的进攻变为${VULNERABLE_PERCENT}%，回合结束减 1 层`,
    debuff: true,
    decaysAtTurnEnd: true,
    incoming: (value: number) => Math.floor((value * VULNERABLE_PERCENT) / 100),
});
