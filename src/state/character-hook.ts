// 角色状态钩子：可选模块「角色状态」开启时提供各角色当前服装，演出层据此选立绘。
// 模块关闭时为空，演出层行为与原来一致。正文 [igs-char:名|表情|服装|台词] 显式写了服装时以正文为准。
type OutfitProvider = (character: string) => string;

let provider: OutfitProvider | null = null;

export function setOutfitProvider(next: OutfitProvider | null): void {
    provider = next;
}

export function stateOutfit(character: string): string {
    return provider?.(character) ?? '';
}
