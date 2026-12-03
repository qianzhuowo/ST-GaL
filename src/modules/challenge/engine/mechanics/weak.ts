// 虚弱（日常说法「慌乱」）：攻击方的单次伤害打七五折，向下取整；回合结束减 1 层（旧 battle-state.js computeDamage + relic-modify weakPercent 默认 75）。
import type { StatusMechanic } from './types';

export const WEAK_PERCENT = 75;

export const weak: StatusMechanic = Object.freeze({
    id: 'weak',
    name: '慌乱',
    description: `进攻只剩${WEAK_PERCENT}%，回合结束减 1 层`,
    debuff: true,
    decaysAtTurnEnd: true,
    outgoing: (value: number) => Math.floor((value * WEAK_PERCENT) / 100),
});
