// 机制登记表：显式导入每一种状态机制。只保留伤害、格挡、虚弱、易伤、中毒；伤害与格挡是结算函数（damage.ts / block.ts），不是状态。
import type { StatusId } from '../types';
import type { StatusMechanic } from './types';
import { weak } from './weak';
import { vulnerable } from './vulnerable';
import { poison } from './poison';

export type { StatusMechanic } from './types';

/** 登记顺序即结算顺序：伤害修正先算攻击方（虚弱），再算受击方（易伤）。 */
export const STATUS_MECHANICS: Readonly<Record<StatusId, StatusMechanic>> = Object.freeze({ weak, vulnerable, poison });
export const STATUS_IDS: readonly StatusId[] = Object.freeze(['weak', 'vulnerable', 'poison']);

export const isStatusId = (value: unknown): value is StatusId => typeof value === 'string' && (STATUS_IDS as readonly string[]).includes(value);
export const statusName = (status: StatusId): string => STATUS_MECHANICS[status].name;
