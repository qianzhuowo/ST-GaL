// 运行期素材库：按当前角色卡加载图包，提供立绘/背景解析与图片 URL。
// 图片按需从 IndexedDB 读出并转 object URL（缓存），读完 bump 版本号驱动 Vue 重渲染。
import { outfitKey, playerKey } from '@/stage/framing';
import { ref } from 'vue';
import type { Host } from '@/host/context';
import { GEN_PREFIX, packImageIdOf } from '@/assets/card-pack';
import { DEFAULT_MOOD_GROUPS, mergeGroups, resolveGroup, type LabelGroup } from '@/assets/mood-groups';
import { resolveBackground, resolveCharacterKey, resolveSprite, type MatchGroups } from '@/assets/match';
import { getImage, getPack, type StoredPack } from '@/assets/store';
import { defaultBackgroundLibrary, sceneNamesOf } from '@/assets/default-backgrounds';
import type { PackLibrary } from '@/assets/card-pack';
import { extensionRootUrl } from '@/skins/assets';
import type { WorldviewId } from '@/stage/worldview';
import type { SceneState } from '@/stage/script';

interface HostCard { name?: string; avatar?: string; data?: { extensions?: Record<string, any> } }

function currentGroup(host: Host) {
    const { groups, groupId } = host.ctx();
    return Array.isArray(groups) ? groups.find(g => String(g?.id) === String(groupId)) : undefined;
}

/** ST 与 TT 共用的角色卡原图路由。群聊没有唯一代表卡。 */
export function homeArtwork(host: Host) {
    if (host.ctx().groupId != null) return { title: String(currentGroup(host)?.name || '群聊'), cover: '' };
    const card = activeCards(host)[0];
    const file = card?.avatar;
    const cover = file && file !== 'none' && !/[\\/]/.test(file) && !/^\.{1,2}$/.test(file)
        ? `/characters/${encodeURIComponent(file)}` : '';
    return { title: card?.name || 'ST-GaL', cover };
}

/** 当前聊天关联的角色卡：单聊取当前角色，群聊取全部成员（按成员顺序）；没有角色卡对象时只有名字（name2） */
function activeCards(host: Host): HostCard[] {
    const ctx = host.ctx() as Record<string, any>;
    const characters: HostCard[] = Array.isArray(ctx.characters) ? ctx.characters : [];
    if (ctx.groupId != null) {
        const group = currentGroup(host);
        const members: string[] = Array.isArray(group?.members) ? group.members : [];
        return members.map((avatar) => characters.find((c) => c.avatar === avatar)).filter((c): c is HostCard => Boolean(c?.name));
    }
    const current = ctx.characterId != null ? characters[Number(ctx.characterId)] : undefined;
    if (current?.name) return [current];
    return typeof ctx.name2 === 'string' && ctx.name2 ? [{ name: ctx.name2 }] : [];
}

/** 当前聊天关联的角色卡名 */
export function activeCardNames(host: Host): string[] {
    return activeCards(host).map((c) => c.name!);
}

/** 各角色卡自己写的世界观：卡数据 data.extensions.stgal.worldview（作者写在卡里，随卡分发；没写为空串） */
export function cardWorldviews(host: Host): string[] {
    return activeCards(host).map((c) => {
        const value = c.data?.extensions?.stgal?.worldview;
        return typeof value === 'string' ? value : '';
    });
}

export interface ResolvedImage {
    url: string | null;
    /** 解析出了引用但图片仍在加载 */
    pending: boolean;
}

export interface AssetLibraryOptions {
    /** 默认背景包（P12）：开着时返回当前世界观，关着返回 null。它排在用户图包之后，只用于背景 */
    defaults?: () => WorldviewId | null;
}

export function spriteBase(slots: Record<string, string>) {
    return slots['默认'] || Object.values(slots).find(Boolean);
}

export function spriteFraming(library: PackLibrary | undefined, character: string, outfit: string, slot: string, ref: string, base?: string) {
    const frames = library?.frames;
    const override = frames?.[outfitKey(character, outfit, slot)];
    return { author: override ?? frames?.[outfitKey(character, outfit)], base: override ? ref : base || ref };
}

export function createAssetLibrary(options: AssetLibraryOptions = {}) {
    const packs = ref<StoredPack[]>([]);
    /** 图片读取完成后自增，供 computed 依赖 */
    const version = ref(0);
    const urls = new Map<string, string>();
    const loading = new Set<string>();
    const unavailable = new Set<string>();

    function groups(): MatchGroups {
        let moodGroups: LabelGroup[] = DEFAULT_MOOD_GROUPS;
        let timeGroups: LabelGroup[] = [];
        let weatherGroups: LabelGroup[] = [];
        for (const pack of packs.value) {
            moodGroups = mergeGroups(moodGroups, pack.moodGroups);
            timeGroups = mergeGroups(timeGroups, pack.timeGroups);
            weatherGroups = mergeGroups(weatherGroups, pack.weatherGroups);
        }
        return { moodGroups, timeGroups, weatherGroups };
    }

    async function load(cardNames: readonly string[]): Promise<void> {
        const loaded: StoredPack[] = [];
        for (const name of cardNames) {
            const pack = await getPack(name);
            if (pack) loaded.push(pack);
        }
        unavailable.clear();
        packs.value = loaded;
    }

    function urlOf(pack: StoredPack, refValue: string): ResolvedImage {
        void version.value; // 建立响应式依赖
        const id = packImageIdOf(refValue);
        if (!id) return { url: refValue, pending: false }; // data:/http(s):/站内路径直接用
        const key = `${pack.characterName}\u0000${id}`;
        const cached = urls.get(key);
        if (cached) return { url: cached, pending: false };
        if (unavailable.has(key)) return { url: null, pending: false };
        if (!loading.has(key)) {
            loading.add(key);
            void getImage(pack.characterName, id).then((blob) => {
                if (blob) urls.set(key, URL.createObjectURL(blob));
                else unavailable.add(key);
            }).catch(error => {
                unavailable.add(key);
                console.warn('[ST-GaL] 图包图片读取失败', error);
            }).finally(() => {
                loading.delete(key);
                version.value++;
            });
        }
        return { url: null, pending: true };
    }

    /** 图包里登记了别名时，把别名换成正式角色名；未登记的名字原样返回。站位、名牌、立绘都按正式名识别同一个人 */
    function canonicalName(name: string): string {
        for (const pack of packs.value) {
            const key = resolveCharacterKey(pack.library, name);
            if (key) return key;
        }
        return name;
    }

    /** 图包里登记的别名（点名判定用）；没登记返回空表 */
    function aliasesOf(name: string): string[] {
        const out = new Set<string>();
        for (const pack of packs.value) for (const a of pack.library.characterAliases[name] ?? []) out.add(a);
        return [...out];
    }

    /** 情绪词 → 情绪组（图包的组并在预设之后，与立绘匹配同一套）；归不进组时用原词 */
    function moodGroup(mood: string): string {
        return resolveGroup(mood, groups().moodGroups) ?? mood;
    }

    function spriteGroup(pack: StoredPack, character: string, outfit: string) {
        const slots = outfit ? pack.library.characterOutfits[character]?.[outfit]?.moods : pack.library.characters[character];
        if (!slots) return null;
        const base = spriteBase(slots);
        if (!base) return null;
        const key = outfitKey(character, outfit);
        return { pack, key, character, outfit, slots, base, id: playerKey(pack.characterName, key) };
    }

    function spriteGroups() {
        const result = [];
        for (const pack of packs.value) {
            const { characters, characterOutfits } = pack.library;
            for (const name of new Set([...Object.keys(characters), ...Object.keys(characterOutfits)])) {
                for (const outfit of ['', ...Object.keys(characterOutfits[name] ?? {}).filter(Boolean)]) {
                    const group = spriteGroup(pack, name, outfit);
                    if (group) result.push(group);
                }
            }
        }
        return result;
    }

    function sprite(character: string, mood: string, outfit = '') {
        const g = groups();
        for (const pack of packs.value) {
            const hit = resolveSprite(pack.library, g, character, mood, outfit);
            if (hit.ref) {
                const group = spriteGroup(pack, hit.character, hit.outfit);
                const image = urlOf(pack, hit.ref);
                const { author, base } = spriteFraming(pack.library, hit.character, hit.outfit, hit.slot, hit.ref, group?.base);
                const baseUrl = base === hit.ref ? image.url : urlOf(pack, base).url;
                return { ...image, group, baseUrl, author };
            }
        }
        return { url: null, pending: false, group: null, baseUrl: null, author: undefined };
    }

    /** 背景的候选素材：用户图包依次在前，默认背景包（开着时）在最后，名称 / 别名与用户素材撞了就让路 */
    function sceneSources(): Array<{ pack: StoredPack | null; library: PackLibrary }> {
        const out: Array<{ pack: StoredPack | null; library: PackLibrary }> = packs.value.map((pack) => ({ pack, library: pack.library }));
        const worldview = options.defaults?.() ?? null;
        if (worldview) out.push({ pack: null, library: defaultBackgroundLibrary(sceneNamesOf(packs.value.map((p) => p.library)), worldview, extensionRootUrl()) });
        return out;
    }

    /** 背景图；timed = 命中了时段底图（调色据此不再叠时段） */
    function background(scene: SceneState): ResolvedImage & { timed: boolean } {
        if (!scene.location && !scene.time) return { url: null, pending: false, timed: false };
        const g = groups();
        for (const { pack, library } of sceneSources()) {
            const hit = resolveBackground(library, g, scene);
            if (hit.ref) return { ...(pack ? urlOf(pack, hit.ref) : { url: hit.ref, pending: false }), timed: hit.timed };
        }
        return { url: null, pending: false, timed: false };
    }

    /** 背景图的稳定引用（存档缩略图用，不是 blob URL）：图包图为 `pack:<角色名>:<图片 id>`，外链 / 站内路径（含默认背景）原样；没有背景为空串 */
    function backgroundRef(scene: SceneState): string {
        if (!scene.location && !scene.time) return '';
        const g = groups();
        for (const { pack, library } of sceneSources()) {
            const hit = resolveBackground(library, g, scene);
            if (!hit.ref) continue;
            const id = packImageIdOf(hit.ref);
            if (id && pack) return `pack:${pack.characterName}:${id}`;
            return /^(https?:|\/|user\/)/.test(hit.ref) ? hit.ref : '';
        }
        return '';
    }

    /** backgroundRef 的反向：引用 → 可显示的 URL（图包图按需从 IndexedDB 读） */
    function imageUrl(refValue: string): ResolvedImage {
        if (!refValue.startsWith('pack:')) return { url: refValue || null, pending: false };
        const rest = refValue.slice(5);
        const cut = rest.lastIndexOf(':');
        const pack = packs.value.find((p) => p.characterName === rest.slice(0, cut));
        if (cut <= 0 || !pack) return { url: null, pending: false };
        return urlOf(pack, GEN_PREFIX + rest.slice(cut + 1));
    }

    /** 当前聊天各卡图包清单里的世界观（空串不列）：世界观来源之一（stage/worldview.ts） */
    function worldviews(): string[] {
        return packs.value.map((p) => p.worldview ?? '').filter(Boolean);
    }

    function dispose(): void {
        for (const url of urls.values()) URL.revokeObjectURL(url);
        urls.clear();
    }

    return { packs, version, load, canonicalName, aliasesOf, moodGroup, sprite, spriteGroups, urlOf, background, backgroundRef, imageUrl, worldviews, dispose };
}

export type AssetLibrary = ReturnType<typeof createAssetLibrary>;
