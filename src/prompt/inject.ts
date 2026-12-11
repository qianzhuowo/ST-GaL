// 提示词注入：经 setExtensionPrompt 告诉模型 igs 标签格式与当前图包可用的角色/表情/服装/场景。
// ST 与 tt 的 getContext 都导出 setExtensionPrompt（tt scripts/st-context.js:40）。
// 同一个 key 反复 set 即覆盖；关闭时置空串。
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import type { StoredPack } from '@/assets/store';
import { cardWorldviews } from '@/assets/library';
import { defaultBackgroundLibrary, sceneNamesOf } from '@/assets/default-backgrounds';
import { DEFAULT_WORLDVIEW, resolveWorldview, worldviewPromptRule, type WorldviewId } from '@/stage/worldview';

export const PROMPT_KEY = 'ST-GaL';

/** ST/tt: extension_prompt_types.IN_CHAT = 1；extension_prompt_roles.SYSTEM = 0 */
const IN_CHAT = 1;
const ROLE_SYSTEM = 0;
const LIST_LIMIT = 40;

const FORMAT_RULES = [
    '【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：',
    '- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）',
    '- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]',
    '- 内心独白：[igs-thought:角色名|表情|内容]',
    '- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）',
    '每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。',
].join('\n');

function clip(list: string[]): string {
    return list.length > LIST_LIMIT ? `${list.slice(0, LIST_LIMIT).join('、')}等` : list.join('、');
}

/** 纯函数：由图包生成可用素材清单；extraScenes = 默认背景包等不在图包里的场景名 */
export function buildAssetHint(packs: readonly StoredPack[], extraScenes: readonly string[] = []): string {
    const lines: string[] = [];
    for (const pack of packs) {
        const lib = pack.library;
        for (const [name, slots] of Object.entries(lib.characters)) {
            const moods = Object.keys(slots);
            const outfits = Object.keys(lib.characterOutfits[name] ?? {});
            const aliases = lib.characterAliases[name] ?? [];
            let line = `- ${name}`;
            if (aliases.length) line += `（又称${clip(aliases)}）`;
            if (moods.length) line += `：表情 ${clip(moods)}`;
            if (outfits.length) line += `；服装 ${clip(outfits)}`;
            lines.push(line);
        }
        for (const [name, outfits] of Object.entries(lib.characterOutfits)) {
            if (lib.characters[name]) continue;
            lines.push(`- ${name}：服装 ${clip(Object.keys(outfits))}`);
        }
    }
    const scenes = [...new Set([...packs.flatMap((p) => Object.keys(p.library.scenes)), ...extraScenes].filter((s) => s !== '默认'))];
    const out: string[] = [];
    if (lines.length) out.push('可用角色立绘（优先使用列出的名字与表情）：', ...lines);
    if (scenes.length) out.push(`可用场景：${clip(scenes)}`);
    return out.join('\n');
}

export function buildPrompt(packs: readonly StoredPack[], worldview: WorldviewId = DEFAULT_WORLDVIEW, extraScenes: readonly string[] = []): string {
    const hint = buildAssetHint(packs, extraScenes);
    return [FORMAT_RULES, worldviewPromptRule(worldview), hint].filter(Boolean).join('\n');
}

export function applyPrompt(host: Host, settings: StGalSettings, packs: readonly StoredPack[]): void {
    const ctx = host.ctx() as Record<string, any>;
    if (typeof ctx.setExtensionPrompt !== 'function') {
        console.warn('[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。');
        return;
    }
    // 世界观与演出里同一条来源规则（stage/worldview.ts）：角色卡 > 图包清单 > 手动设置 > 现代
    const worldview = resolveWorldview({ card: cardWorldviews(host), packs: packs.map((p) => p.worldview), manual: settings.worldview }).id;
    const defaults = settings.defaultBackgrounds
        ? Object.keys(defaultBackgroundLibrary(sceneNamesOf(packs.map((p) => p.library)), worldview, '').scenes)
        : [];
    const text = settings.enabled && settings.prompt.enabled ? buildPrompt(packs, worldview, defaults) : '';
    ctx.setExtensionPrompt(PROMPT_KEY, text, IN_CHAT, settings.prompt.depth, false, ROLE_SYSTEM);
}
