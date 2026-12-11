// 运行期素材库：按当前角色卡加载图包，提供立绘/背景解析与图片 URL。
// 图片按需从 IndexedDB 读出并转 object URL（缓存），读完 bump 版本号驱动 Vue 重渲染。
import { ref } from 'vue';
import type { Host } from '@/host/context';
import { GEN_PREFIX, packImageIdOf } from '@/assets/card-pack';
import { DEFAULT_MOOD_GROUPS, mergeGroups, resolveGroup, type LabelGroup } from '@/assets/mood-groups';
import { resolveBackground, resolveCharacterKey, resolveSprite, type MatchGroups } from '@/assets/match';
import { getImage, getPack, type StoredPack } from '@/assets/store';
import type { SceneState } from '@/stage/script';

/** 当前聊天关联的角色卡名：单聊取当前角色，群聊取全部成员 */
export function activeCardNames(host: Host): string[] {
    const ctx = host.ctx() as Record<string, any>;
    const characters: Array<{ name?: string; avatar?: string }> = Array.isArray(ctx.characters) ? ctx.characters : [];
    if (ctx.groupId != null && Array.isArray(ctx.groups)) {
        const group = ctx.groups.find((g: { id?: unknown }) => g?.id === ctx.groupId);
        const members: string[] = Array.isArray(group?.members) ? group.members : [];
        return members
            .map((avatar) => characters.find((c) => c.avatar === avatar)?.name ?? '')
            .filter(Boolean);
    }
    const current = ctx.characterId != null ? characters[Number(ctx.characterId)] : undefined;
    const name = current?.name ?? (typeof ctx.name2 === 'string' ? ctx.name2 : '');
    return name ? [name] : [];
}

export interface ResolvedImage {
    url: string | null;
    /** 解析出了引用但图片仍在加载 */
    pending: boolean;
}

export function createAssetLibrary() {
    const packs = ref<StoredPack[]>([]);
    /** 图片读取完成后自增，供 computed 依赖 */
    const version = ref(0);
    const urls = new Map<string, string>();
    const loading = new Set<string>();

    function groups(): MatchGroups {
        let moodGroups: LabelGroup[] = [];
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
        packs.value = loaded;
    }

    function urlOf(pack: StoredPack, refValue: string): ResolvedImage {
        void version.value; // 建立响应式依赖
        const id = packImageIdOf(refValue);
        if (!id) return { url: refValue, pending: false }; // data:/http(s):/站内路径直接用
        const key = `${pack.characterName}\u0000${id}`;
        const cached = urls.get(key);
        if (cached) return { url: cached, pending: false };
        if (!loading.has(key)) {
            loading.add(key);
            void getImage(pack.characterName, id).then((blob) => {
                if (blob) urls.set(key, URL.createObjectURL(blob));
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
        return resolveGroup(mood, mergeGroups(DEFAULT_MOOD_GROUPS, groups().moodGroups)) ?? mood;
    }

    function sprite(character: string, mood: string, outfit = ''): ResolvedImage {
        const g = groups();
        for (const pack of packs.value) {
            const hit = resolveSprite(pack.library, g, character, mood, outfit);
            if (hit.ref) return urlOf(pack, hit.ref);
        }
        return { url: null, pending: false };
    }

    /** 背景图；timed = 命中了时段底图（调色据此不再叠时段） */
    function background(scene: SceneState): ResolvedImage & { timed: boolean } {
        if (!scene.location && !scene.time) return { url: null, pending: false, timed: false };
        const g = groups();
        for (const pack of packs.value) {
            const hit = resolveBackground(pack.library, g, scene);
            if (hit.ref) return { ...urlOf(pack, hit.ref), timed: hit.timed };
        }
        return { url: null, pending: false, timed: false };
    }

    /** 背景图的稳定引用（存档缩略图用，不是 blob URL）：图包图为 `pack:<角色名>:<图片 id>`，外链 / 站内路径原样；没有背景为空串 */
    function backgroundRef(scene: SceneState): string {
        if (!scene.location && !scene.time) return '';
        const g = groups();
        for (const pack of packs.value) {
            const hit = resolveBackground(pack.library, g, scene);
            if (!hit.ref) continue;
            const id = packImageIdOf(hit.ref);
            if (id) return `pack:${pack.characterName}:${id}`;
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

    /** 当前聊天各卡图包清单里的世界观（空串不列）：标题卡据此判断古代背景 */
    function worldviews(): string[] {
        return packs.value.map((p) => p.worldview ?? '').filter(Boolean);
    }

    function dispose(): void {
        for (const url of urls.values()) URL.revokeObjectURL(url);
        urls.clear();
    }

    return { packs, version, load, canonicalName, aliasesOf, moodGroup, sprite, background, backgroundRef, imageUrl, worldviews, dispose };
}

export type AssetLibrary = ReturnType<typeof createAssetLibrary>;
