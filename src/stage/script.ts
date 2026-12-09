// 演出脚本：把全部楼层的事件摊平成"步"序列，供游标推进。
// 游标只停在可见步（台词/独白/旁白/插图/物品）；场景步、BGM 步是状态更新，选项步由选项按钮显示（不占页），推进时自动跳过。
import type { FloorScript, SceneEvent, StageEvent } from '@/stage/events';

export interface Step {
    /** 在脚本中的绝对序号 */
    index: number;
    floor: number;
    speaker: string;
    isUser: boolean;
    event: StageEvent;
}

export interface SceneState {
    location: string;
    time: string;
    weather: string;
}

export const EMPTY_SCENE: SceneState = Object.freeze({ location: '', time: '', weather: '' });

export function buildScript(floors: readonly FloorScript[]): Step[] {
    const steps: Step[] = [];
    for (const floor of floors) {
        for (const event of floor.events) {
            steps.push({
                index: steps.length,
                floor: floor.floor,
                speaker: floor.speaker,
                isUser: floor.isUser,
                event,
            });
        }
    }
    return steps;
}

export function isVisibleStep(step: Step): boolean {
    return step.event.kind !== 'scene' && step.event.kind !== 'bgm' && step.event.kind !== 'choice';
}

/** 折叠 [0, index] 内的场景事件得到当前场景状态（空字段继承前值） */
export function sceneAt(steps: readonly Step[], index: number): SceneState {
    let scene = { ...EMPTY_SCENE };
    const end = Math.min(index, steps.length - 1);
    for (let i = 0; i <= end; i++) {
        const event = steps[i]?.event;
        if (event?.kind !== 'scene') continue;
        scene = mergeScene(scene, event);
    }
    return scene;
}

function mergeScene(prev: SceneState, next: SceneEvent): SceneState {
    return {
        location: next.location || prev.location,
        time: next.time || prev.time,
        weather: next.weather || prev.weather,
    };
}

/** 从 from（不含）向后找下一个可见步，返回其 index；没有则返回 -1 */
export function nextVisibleIndex(steps: readonly Step[], from: number): number {
    for (let i = from + 1; i < steps.length; i++) {
        const step = steps[i];
        if (step && isVisibleStep(step)) return i;
    }
    return -1;
}

/** 从 from（不含）向前找上一个可见步 */
export function prevVisibleIndex(steps: readonly Step[], from: number): number {
    for (let i = from - 1; i >= 0; i--) {
        const step = steps[i];
        if (step && isVisibleStep(step)) return i;
    }
    return -1;
}

/** 最后一个可见步 */
export function lastVisibleIndex(steps: readonly Step[]): number {
    return prevVisibleIndex(steps, steps.length);
}
