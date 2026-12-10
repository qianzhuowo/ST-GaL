// 素材匹配（纯函数）。规则移植自 qzGaLSystem scene/asset-match.js 与 scene-directives.js：
// 立绘：服装内（精确→情绪组→同向回退→平和→任一）→ 原装（精确→情绪组→同向回退→默认→平和→任一）。
// 只在同一角色内找图，绝不跨角色借图。
// 背景：场景名精确 → 别名(words) → 「默认」；再按 时段 → 天气 分层。
import type { ImageRef, PackLibrary, SceneEntry, SceneTimeEntry } from '@/assets/card-pack';
import { moodFallbackChain, resolveGroup, type LabelGroup } from '@/assets/mood-groups';

export type MatchQuality = 'exact' | 'group' | 'tier-fallback' | 'default' | 'calm' | 'any' | 'none';

export interface SpriteHit {
    ref: ImageRef | null;
    character: string;
    slot: string;
    outfit: string;
    quality: MatchQuality;
}

export interface MatchGroups {
    moodGroups: readonly LabelGroup[];
    timeGroups: readonly LabelGroup[];
    weatherGroups: readonly LabelGroup[];
}

export function resolveCharacterKey(library: PackLibrary, name: string): string | null {
    const target = String(name ?? '').trim();
    if (!target) return null;
    const keys = new Set([...Object.keys(library.characters), ...Object.keys(library.characterOutfits)]);
    if (keys.has(target)) return target;
    for (const key of keys) {
        if ((library.characterAliases[key] ?? []).includes(target)) return key;
    }
    return null;
}

function lookupSlot(
    record: Record<string, ImageRef> | undefined,
    mood: string,
    groups: readonly LabelGroup[],
    allowDefault: boolean,
): { ref: ImageRef; slot: string; quality: MatchQuality } | null {
    if (!record) return null;
    const target = String(mood ?? '').trim();
    if (target && record[target]) return { ref: record[target]!, slot: target, quality: 'exact' };
    const group = resolveGroup(target, groups);
    if (group && record[group]) return { ref: record[group]!, slot: group, quality: 'group' };
    for (const parent of moodFallbackChain(group)) {
        if (record[parent]) return { ref: record[parent]!, slot: parent, quality: 'tier-fallback' };
    }
    if (allowDefault && record['默认']) return { ref: record['默认'], slot: '默认', quality: 'default' };
    if (record['平和']) return { ref: record['平和'], slot: '平和', quality: 'calm' };
    const any = Object.keys(record).find((k) => record[k]);
    return any ? { ref: record[any]!, slot: any, quality: 'any' } : null;
}

export function resolveSprite(
    library: PackLibrary,
    groups: MatchGroups,
    character: string,
    mood: string,
    outfit = '',
): SpriteHit {
    const key = resolveCharacterKey(library, character);
    const miss: SpriteHit = { ref: null, character: key ?? character, slot: '', outfit: '', quality: 'none' };
    if (!key) return miss;

    const outfitName = String(outfit ?? '').trim();
    if (outfitName) {
        const entry = library.characterOutfits[key]?.[outfitName];
        // 换了衣服优先在这套里找（不取「默认」：默认是原装那套）
        const hit = lookupSlot(entry?.moods, mood, groups.moodGroups, false);
        if (hit) return { ...hit, character: key, outfit: outfitName };
    }
    const hit = lookupSlot(library.characters[key], mood, groups.moodGroups, true);
    return hit ? { ...hit, character: key, outfit: '' } : miss;
}

function resolveLayerKey(
    record: Record<string, unknown> | undefined,
    requested: string,
    groups: readonly LabelGroup[],
): string | null {
    const target = String(requested ?? '').trim();
    if (!target || !record) return null;
    if (record[target] != null) return target;
    const label = resolveGroup(target, groups.length ? groups : [{ label: target, words: [] }]);
    return label && record[label] != null ? label : null;
}

function resolveSceneKey(library: PackLibrary, name: string): string | null {
    const target = String(name ?? '').trim();
    if (!target) return null;
    if (library.scenes[target] != null) return target;
    for (const [key, entry] of Object.entries(library.scenes)) {
        if (typeof entry === 'object' && Array.isArray(entry.words) && entry.words.includes(target)) return key;
    }
    return null;
}

export interface BackgroundHit {
    ref: ImageRef | null;
    scene: string;
    quality: 'exact' | 'default' | 'none';
    /** 命中了场景的时段底图（times 层）：画面本身已有该时段光照，调色不再叠时段（同旧版 timed） */
    timed: boolean;
}

export function resolveBackground(
    library: PackLibrary,
    groups: MatchGroups,
    state: { location: string; time: string; weather: string },
): BackgroundHit {
    const matched = resolveSceneKey(library, state.location);
    const key = matched ?? (library.scenes['默认'] != null ? '默认' : null);
    if (!key) return { ref: null, scene: '', quality: 'none', timed: false };
    const raw = library.scenes[key]!;
    const entry: SceneEntry = typeof raw === 'string' ? { url: raw } : raw;
    const quality = matched ? 'exact' : 'default';

    const timeKey = resolveLayerKey(entry.times, state.time, groups.timeGroups);
    if (timeKey && entry.times) {
        const timeRaw = entry.times[timeKey]!;
        const timeEntry: SceneTimeEntry = typeof timeRaw === 'string' ? { url: timeRaw } : timeRaw;
        const weatherKey = resolveLayerKey(timeEntry.weathers, state.weather, groups.weatherGroups);
        if (weatherKey && timeEntry.weathers) {
            const w = timeEntry.weathers[weatherKey];
            const url = typeof w === 'string' ? w : w?.url;
            if (url) return { ref: url, scene: key, quality, timed: true };
        }
        if (timeEntry.url) return { ref: timeEntry.url, scene: key, quality, timed: true };
    }
    return { ref: entry.url || null, scene: key, quality, timed: false };
}
