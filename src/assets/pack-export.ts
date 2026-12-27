import { normalizeLibrary, PACK_FORMAT, packImageIdOf, type SceneEntry, type SceneTimeEntry } from '@/assets/card-pack';
import { DEFAULT_MOOD_GROUPS, matchMoodSlot, mergeGroups, normalizeGroups } from '@/assets/mood-groups';
import { getImage, type StoredPack } from '@/assets/store';
import { zipStore, type ZipEntry } from '@/assets/zip';
import { DEFAULT_MOODS } from '@/studio/dna';

/** 场景在导入端允许扩展字段。只交付演出使用的层级，不能原样转存编辑器元数据。 */
function sceneForExport(value: string | SceneEntry, visit: (ref: string, slot: string) => void, name: string) {
    function layer(entry: string | SceneEntry | SceneTimeEntry, path: string, depth: number): string | SceneEntry | SceneTimeEntry {
        if (typeof entry === 'string') {
            visit(entry, path);
            return entry;
        }
        const result: SceneEntry & SceneTimeEntry = {};
        if (entry?.url) {
            visit(entry.url, path);
            result.url = entry.url;
        }
        if (depth === 0 && entry && 'words' in entry && Array.isArray(entry.words)) result.words = entry.words.filter(w => typeof w === 'string');
        const children = depth === 0 ? (entry as SceneEntry)?.times : depth === 1 ? (entry as SceneTimeEntry)?.weathers : undefined;
        if (children) {
            result[depth === 0 ? 'times' : 'weathers'] = Object.fromEntries(Object.entries(children).map(([key, child]) =>
                [key, layer(child, `${path} / ${key}`, depth + 1)]));
        }
        if (!result.url && !Object.keys(children ?? {}).length) visit('', path);
        return result;
    }
    return layer(value, `场景 / ${name}`, 0);
}

/** 检查和导出共享同一份引用清单。检查只读 Blob 元信息，真正打包时才展开像素。 */
export async function preparePackExport(pack: StoredPack, readImage = getImage) {
    const { characterName, worldview } = pack;
    const library = normalizeLibrary(pack.library);
    const groups = mergeGroups(DEFAULT_MOOD_GROUPS, pack.moodGroups);
    const errors: string[] = [], missing: string[] = [], external: string[] = [];
    const sources = new Set(Object.entries(pack.edits ?? {}).filter(([id, edit]) => id !== edit.sourceId).map(([, edit]) => edit.sourceId));
    const refs = new Map<string, string[]>();
    function visit(ref: string, path: string) {
        const id = typeof ref === 'string' ? packImageIdOf(ref) : null;
        if (id !== null) {
            if (!id || id !== id.trim() || sources.has(id)) errors.push(`${path}：无效成品引用`);
            else {
                if (!refs.has(id)) refs.set(id, []);
                refs.get(id)!.push(path);
            }
            return;
        }
        if (typeof ref === 'string') {
            // 内嵌图片已包含在清单中；外部地址只保留引用，不请求、不传递登录信息或签名参数。
            if (/^data:image\/[\w+.-]+;base64,[a-z0-9+/]+={0,2}$/i.test(ref)) return;
            if (/^(?:https?:\/\/|\/|user\/)\S+/i.test(ref) && !/[?#@\\\s]/.test(ref) && URL.canParse(ref, 'https://local.invalid/')) {
                external.push(path);
                return;
            }
        }
        errors.push(`${path}：无效或可能含凭据的图片地址`);
    }
    function sprites(path: string, slots: Record<string, string>) {
        for (const [mood, ref] of Object.entries(slots)) visit(ref, `${path} / ${mood}`);
        const gaps = DEFAULT_MOODS.filter(mood => {
            const hit = matchMoodSlot(slots, mood, groups);
            return !hit || hit.quality === 'tier-fallback';
        });
        if (gaps.length) missing.push(`${path}：${gaps.join('、')}`);
    }
    for (const [name, slots] of Object.entries(library.characters)) sprites(`${name} / 原装`, slots);
    for (const [name, outfits] of Object.entries(library.characterOutfits)) {
        for (const [outfit, entry] of Object.entries(outfits)) sprites(`${name} / ${outfit}`, entry.moods ?? {});
    }
    library.scenes = Object.fromEntries(Object.entries(library.scenes).map(([name, value]) => [name, sceneForExport(value, visit, name)]));

    const files: { name: string; blob: Blob }[] = [];
    const images = Object.create(null) as Record<string, unknown>;
    for (const [id, paths] of refs) {
        const blob = await readImage(characterName, id);
        if (!blob?.size || !/^image\/[\w+.-]+$/.test(blob.type)) {
            errors.push(...paths.map(path => `${path}：图片缺失或类型无效`));
            continue;
        }
        // 导入包的 id 不可信，不作为 ZIP 路径使用。
        const name = `images/${files.length + 1}.${blob.type.slice(6)}`;
        files.push({ name, blob });
        images[id] = { id, files: { dataUrl: { name, mime: blob.type } } };
    }
    const manifest = new TextEncoder().encode(JSON.stringify({
        format: PACK_FORMAT, version: 1, characterName, library, images, worldview,
        moodGroups: normalizeGroups(pack.moodGroups), timeGroups: normalizeGroups(pack.timeGroups), weatherGroups: normalizeGroups(pack.weatherGroups),
    }));
    const bytes = files.reduce((sum, file) => sum + file.blob.size, manifest.length);
    if (files.length >= 65535 || bytes >= 2 ** 32) errors.push('超过普通 ZIP 容量，请拆分图包');
    async function zip() {
        if (errors.length) throw new Error(errors[0]);
        const entries: ZipEntry[] = [{ name: 'pack.json', bytes: manifest }];
        for (const { name, blob } of files) entries.push({ name, bytes: new Uint8Array(await blob.arrayBuffer()) });
        return zipStore(entries);
    }
    return { summary: { bytes, storedBytes: pack.bytes, images: files.length, errors, missing, external }, zip };
}
