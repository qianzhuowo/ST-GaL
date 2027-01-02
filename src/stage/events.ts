// 演出事件模型：解析层（parse/）把楼层文本转成这组纯数据结构，
// 舞台模型（stage/）与各布局（ui/）只消费这些事件，不接触原始文本。

/** 场景指令：[igs-scene:地点|时间|天气] */
export interface SceneEvent {
    kind: 'scene';
    location: string;
    time: string;
    weather: string;
}

/** 角色台词：[igs-char:名|表情|服装|台词]（服装栏可缺省为三栏） */
export interface SayEvent {
    kind: 'say';
    character: string;
    mood: string;
    outfit: string;
    text: string;
}

/** 内心独白：[igs-thought:名|表情|服装|文本] */
export interface ThoughtEvent {
    kind: 'thought';
    character: string;
    mood: string;
    outfit: string;
    text: string;
}

/** 插图：[igs-img:N] 占位（M5 接生图/图库后解析为具体资源） */
export interface ImageEvent {
    kind: 'image';
    ref: string;
}

/** 旁白：标签之外的普通文本 */
export interface NarrationEvent {
    kind: 'narration';
    text: string;
}

/** 获得物品：[igs-item:名称|数量|说明]（可选模块「物品」开启时才解析） */
export interface ItemEvent {
    kind: 'item';
    name: string;
    count: number;
    note: string;
}

/** 指定 BGM：[igs-bgm:曲名]（可选模块「场景 BGM」开启时才解析；曲名写「停」则停止播放） */
export interface BgmEvent {
    kind: 'bgm';
    track: string;
}

/** 日常挑战：[igs-challenge:事件|领域|难度]（可选模块「日常挑战」开启时才解析） */
export interface ChallengeEvent {
    kind: 'challenge';
    event: string;
    domain: string;
    difficulty: string;
}

/** 麻将：[igs-mahjong:对手A|对手B|对手C]（可选模块「立直麻将」开启时才解析；对手名只用于显示） */
export interface MahjongEvent {
    kind: 'mahjong';
    opponents: string[];
}

/** 行动选项：[igs-choice:选项一|选项二|…]（写在楼的末尾；不占页，只在最新楼最后一页显示成选项按钮，见 stage/choices.ts） */
export interface ChoiceEvent {
    kind: 'choice';
    options: string[];
}

export type StageEvent = SceneEvent | SayEvent | ThoughtEvent | ImageEvent | NarrationEvent | ItemEvent | BgmEvent | ChallengeEvent | MahjongEvent | ChoiceEvent;

/** 一个楼层解析后的演出序列 */
export interface FloorScript {
    /** 楼层绝对索引 */
    floor: number;
    /** 发言者（楼层 name 字段） */
    speaker: string;
    isUser: boolean;
    /** 本楼最后一份完整、非空的角色卡状态，不生成演出步。 */
    cardStatus?: string;
    events: StageEvent[];
}
