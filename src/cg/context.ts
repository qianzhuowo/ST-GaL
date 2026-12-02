// 插图位上下文：从演出脚本中取 [igs-img:N] 所在楼层前后的正文、当时的场景与在场角色。
// 阅读器（手动生成）与自动模式共用，保证两条路径写出的提示词一致。
import type { Step } from '@/stage/script';
import { sceneAt } from '@/stage/script';
import type { CgContext } from '@/cg/prompt-writer';

function textOf(step: Step): string {
    const e = step.event;
    if (e.kind === 'say') return `${e.character}：「${e.text}」`;
    if (e.kind === 'thought') return `${e.character}（心想）：${e.text}`;
    if (e.kind === 'narration') return e.text;
    return '';
}

/** steps[index] 必须是 image 步 */
export function cgContextAt(steps: readonly Step[], index: number): CgContext {
    const target = steps[index];
    if (!target || target.event.kind !== 'image') throw new Error('不是插图位');
    const floor = target.floor;
    const before: string[] = [];
    const after: string[] = [];
    const cast = new Map<string, string>();
    for (const step of steps) {
        if (step.index > index && step.floor !== floor) break;
        const e = step.event;
        // 在场角色：截至插图位为止出现过的角色（取最近一次表情），仅看同楼层与前一楼层
        if (step.index <= index && step.floor >= floor - 1 && (e.kind === 'say' || e.kind === 'thought')) {
            cast.set(e.character, e.mood || cast.get(e.character) || '');
        }
        if (step.floor !== floor) {
            if (step.floor === floor - 1 && step.index < index) before.push(textOf(step));
            continue;
        }
        if (step.index < index) before.push(textOf(step));
        else if (step.index > index) after.push(textOf(step));
    }
    return {
        before: before.filter(Boolean).join('\n'),
        after: after.filter(Boolean).join('\n'),
        scene: sceneAt(steps, index),
        cast: [...cast].map(([name, mood]) => ({ name, mood })),
    };
}
