// 角色状态钩子：可选模块「角色状态」开启时提供各角色当前状态，演出层据此选立绘、状态栏据此显示。
// 模块关闭时为空，演出层行为与原来一致。正文 [igs-char:名|表情|服装|台词] 显式写了服装时以正文为准。
import { shallowRef } from 'vue';

export interface CharStateView {
    favor: number;
    outfit: string;
    mood: string;
}

/** 当前聊天的角色状态；null = 角色状态模块未开启 */
export const stateChars = shallowRef<Readonly<Record<string, CharStateView>> | null>(null);

export function setStateChars(chars: Record<string, CharStateView> | null): void {
    stateChars.value = chars ? Object.freeze({ ...chars }) : null;
}

export function stateOutfit(character: string): string {
    return stateChars.value?.[character]?.outfit ?? '';
}
