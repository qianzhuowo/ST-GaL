// 日常挑战钩子：可选模块 10 开启时提供挑战卡片的状态与「应战」入口；模块关闭时为 null，卡片只显示标题。
import { shallowRef } from 'vue';
import type { ChallengeEvent } from '@/stage/events';

export type ChallengePhase =
    /** 还没打 */
    | 'new'
    /** 打到一半 */
    | 'playing'
    /** 打完了，结果还没发出去 */
    | 'pending'
    /** 下一条用户消息里已有结果 */
    | 'settled'
    /** 存档来自旧版本引擎，只能重打 */
    | 'stale';

export interface ChallengeCardState {
    phase: ChallengePhase;
    outcome: string;
}

export interface ChallengeProvider {
    status(floor: number, event: ChallengeEvent): ChallengeCardState;
    open(floor: number, event: ChallengeEvent): void;
}

export const challengeProvider = shallowRef<ChallengeProvider | null>(null);
/** 存档或结算变化时自增，让卡片重新读状态 */
export const challengeRevision = shallowRef(0);
