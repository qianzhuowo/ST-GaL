// 世界观（P12，移植自 qzGaLSystem scene/worldview.js 与 scene/fx-era.js 的时代提示词）：故事发生在什么时代 / 题材里。
// 唯一来源：resolveWorldview（角色卡 > 图包清单 > 手动设置 > 现代）。演出里只有一处算它（reader-store 的 worldview），
// 舞台节点挂 data-stgal-worldview，换皮全在皮肤体系里（skins/worldviews.ts）；提示词注入读同一个结果（prompt/inject.ts）。

export const WORLDVIEW_IDS = ['modern', 'ancient', 'fantasy', 'scifi', 'apocalypse', 'taisho', 'magic', 'horror'] as const;
export type WorldviewId = (typeof WORLDVIEW_IDS)[number];

export const DEFAULT_WORLDVIEW: WorldviewId = 'modern';

export const WORLDVIEW_LABELS: Readonly<Record<WorldviewId, string>> = Object.freeze({
    modern: '现代', ancient: '古代', fantasy: '西幻', scifi: '科幻', apocalypse: '末日', taisho: '大正', magic: '魔法', horror: '恐怖',
});

export function isWorldviewId(value: unknown): value is WorldviewId {
    return typeof value === 'string' && (WORLDVIEW_IDS as readonly string[]).includes(value);
}

/** 设置里的手动世界观：未知值按现代 */
export function normalizeWorldview(value: unknown): WorldviewId {
    const id = typeof value === 'string' ? value.trim() : value;
    return isWorldviewId(id) ? id : DEFAULT_WORLDVIEW;
}

export type WorldviewSource = 'card' | 'pack' | 'manual';

export interface WorldviewSources {
    /** 当前聊天各角色卡写的世界观（data.extensions.stgal.worldview，群聊按成员顺序） */
    card: readonly unknown[];
    /** 当前聊天各卡图包清单的 worldview */
    packs: readonly unknown[];
    /** 设置里手动选的 */
    manual: unknown;
}

export interface ResolvedWorldview {
    id: WorldviewId;
    /** 生效的来源；都没写时为 manual（手动设置的默认就是现代） */
    from: WorldviewSource;
}

const first = (list: readonly unknown[]): WorldviewId | null => {
    for (const value of list) {
        const id = typeof value === 'string' ? value.trim() : value;
        if (isWorldviewId(id)) return id;
    }
    return null;
};

/** 角色卡 > 图包清单 > 手动设置 > 现代（同旧版：卡上的记录盖过全局；导入图包时旧版把清单值写进卡记录，新版直接读清单）。认不出的值当没写 */
export function resolveWorldview(sources: WorldviewSources): ResolvedWorldview {
    const card = first(sources.card);
    if (card) return { id: card, from: 'card' };
    const pack = first(sources.packs);
    if (pack) return { id: pack, from: 'pack' };
    return { id: normalizeWorldview(sources.manual), from: 'manual' };
}

// ===== 时代提示词（旧版 fx-era.js:24-25、:137-159） =====

const ERA_RULES: Readonly<Partial<Record<WorldviewId, string>>> = Object.freeze({
    ancient: '本故事发生在古代。上述igs标签里填写的文字一律使用古代的说法与器物：时间写「一炷香后」「次日辰时」这类说法，不写「三小时后」「07:00」；不要出现手机、电话、照片、电视、广播等现代事物。',
    fantasy: '本故事发生在西方奇幻世界。上述igs标签里填写的文字一律使用奇幻世界的说法与器物：时间写「钟楼敲过三下后」「次日黎明」这类说法，不写「三小时后」「07:00」；通报写信使、侍从或传讯魔法；不要出现手机、电话、照片、电视、广播等现代事物。',
    scifi: '本故事发生在科幻未来。上述igs标签里填写的文字使用未来科技的说法：通讯写通讯器、全息投影、舰内广播或终端消息，时间可写标准时、舰内时或周期；不要出现马车、烛火、纸质书信等前现代器物，除非剧情明确提到。',
    apocalypse: '本故事发生在末日之后。上述igs标签里填写的文字使用末日幸存者的说法：通讯写对讲机、短波电台、残存终端或手写字条，时间写「天黑前」「第三天清晨」或幸存天数；物资匮乏，不要写外卖、影院、直播等末日前才有的日常服务。',
    taisho: '本故事发生在大正时代（和洋折衷的近代日本）。上述igs标签里填写的文字使用大正时代的说法与器物：通讯写电报、黑色座机、书信或差人传话，电话指要接线员转接的座机；娱乐写活动写真、留声机、咖啡馆；时间可写钟点；不要出现手机、电视、网络、直播等现代事物。',
    magic: '本故事发生在魔法世界（隐藏在现实中的巫师社会与魔法学院）。上述igs标签里填写的文字使用魔法世界的说法与器物：书信由猫头鹰送达，通报写猫头鹰、守护神传话或魔法广播；时间写「宵禁钟声后」「第二节魔药课后」「次日清晨」这类说法，不写「07:00」；照片会动、画像会说话、烛火悬在半空都属寻常；咒语、魔杖、魔药、扫帚、学院、级长、禁林等是日常用语；不要出现手机、电话、电视、网络等麻瓜电子设备，除非剧情明确提到麻瓜世界。',
    // 旧版 horror.js:58-71 按默认风格「两者兼有」、血腥尺度「直白」；恐怖档位标签 [igs-dread:N] 新版还不解析，不要求模型写
    horror: '本故事是恐怖题材。基调在心理恐怖与血腥恐怖之间推进：先用日常里的不对劲慢慢积累不安，真相或威胁露面时再让血腥爆发。血腥可以直白：伤口、血迹、断裂直接写出，但点到为止，不铺陈解剖细节。上述igs标签里的文字保持现代日常的说法（手机、电话、照片等都可以用，而且常常是恐惧的来源）。',
});

/** 现代不追加 */
export function worldviewPromptRule(id: WorldviewId): string {
    const rule = ERA_RULES[id];
    return rule ? `[igs时代背景]\n${rule}` : '';
}
