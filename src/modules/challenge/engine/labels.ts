// 日常说法：只改显示，内部字段名（hp、damage、block）不变（旧 challenge-labels.js）。
import { STATUS_MECHANICS } from './mechanics/index';
import type { Effect, IntentKind } from './types';

export const CHALLENGE_LABELS = Object.freeze({
    enemy: '难关', hp: '意志', foeHp: '阻力', damage: '进攻', block: '防守', battle: '挑战', energy: '精力',
    turn: '回合', escape: '放弃', victory: '成功', defeat: '失败', draw: '抽牌',
});

export const INTENT_LABELS: Readonly<Record<IntentKind, string>> = Object.freeze({ attack: '施压', defend: '拖延', debuff: '刁难' });

export function describeEffect(effect: Effect): string {
    switch (effect.op) {
        case 'damage':
            return effect.hits > 1 ? `进攻 ${effect.amount}×${effect.hits}` : `进攻 ${effect.amount}`;
        case 'block':
            return `防守 ${effect.amount}`;
        case 'draw':
            return `抽 ${effect.amount} 张牌`;
        case 'energy':
            return `精力 +${effect.amount}`;
        case 'status': {
            const name = STATUS_MECHANICS[effect.status].name;
            return effect.target === 'self' ? `自己${name} ${effect.stacks} 层` : `让对方${name} ${effect.stacks} 层`;
        }
    }
}

export const describeEffects = (effects: readonly Effect[]): string => effects.map(describeEffect).join('，');
