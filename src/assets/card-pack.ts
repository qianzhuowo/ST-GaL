// igs-character-card 图包解析。只认 format === 'igs-character-card'（根目录 pack.json，STORE ZIP）。
// 契约参考 qzGaLSystem scene/card-pack.js（已获原作者授权）：
//   pack.json = { format, version, characterName, library, images: { [id]: { id, files: { dataUrl: { name, mime } } } },
//                 moodGroups, timeGroups, weatherGroups, spriteLayouts, spriteHeads, worldview }
// library = { characters: { 角色: { 表情: 图引用 } }, characterAliases: { 角色: [别名] },
//             characterOutfits: { 角色: { 服装: { moods: { 表情: 图引用 } } } },
//             scenes: { 场景: 图引用 | { url, words?, times?: { 时段: 图引用 | { url, weathers } } } } }
// 图引用：'igs-gen:<imageId>'（指向 images）/ data: / http(s): / 站内路径。
import { unzipStore, type ZipEntry } from '@/assets/zip';
import { normalizeGroups, type LabelGroup } from '@/assets/mood-groups';

export const PACK_FORMAT = 'igs-character-card';
export const GEN_PREFIX = 'igs-gen:';

export type ImageRef = string;

export interface SceneTimeEntry {
    url?: ImageRef;
    weathers?: Record<string, ImageRef | { url?: ImageRef }>;
}

export interface SceneEntry {
    url?: ImageRef;
    words?: string[];
    times?: Record<string, ImageRef | SceneTimeEntry>;
}

export interface OutfitEntry {
    moods?: Record<string, ImageRef>;
}

import { frameMap, normalizeAuthor, type AuthorFrame } from '@/stage/framing';

export interface PackLibrary {
    frames?: Record<string, AuthorFrame>;
    characters: Record<string, Record<string, ImageRef>>;
    characterAliases: Record<string, string[]>;
    characterOutfits: Record<string, Record<string, OutfitEntry>>;
    scenes: Record<string, ImageRef | SceneEntry>;
}

export interface PackImage {
    id: string;
    mime: string;
    bytes: Uint8Array;
}

export interface CharacterCardPack {
    characterName: string;
    library: PackLibrary;
    images: PackImage[];
    moodGroups: LabelGroup[];
    timeGroups: LabelGroup[];
    weatherGroups: LabelGroup[];
    spriteLayouts: Record<string, unknown>;
    worldview: string;
}

const obj = (v: unknown): Record<string, any> => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, any>) : {});

export function normalizeLibrary(raw: unknown): PackLibrary {
    const src = obj(raw);
    const characters: PackLibrary['characters'] = {};
    for (const [name, slots] of Object.entries(obj(src.characters))) {
        const bucket: Record<string, string> = {};
        for (const [mood, ref] of Object.entries(obj(slots))) {
            if (typeof ref === 'string' && ref.trim()) bucket[mood.trim()] = ref.trim();
        }
        characters[name.trim()] = bucket;
    }
    const characterAliases: PackLibrary['characterAliases'] = {};
    for (const [name, list] of Object.entries(obj(src.characterAliases))) {
        if (Array.isArray(list)) characterAliases[name] = list.map((v) => String(v ?? '').trim()).filter(Boolean);
    }
    const characterOutfits: PackLibrary['characterOutfits'] = {};
    for (const [name, outfits] of Object.entries(obj(src.characterOutfits))) {
        const bucket: Record<string, OutfitEntry> = {};
        for (const [outfit, entry] of Object.entries(obj(outfits))) {
            const moods: Record<string, string> = {};
            for (const [mood, ref] of Object.entries(obj(obj(entry).moods))) {
                if (typeof ref === 'string' && ref.trim()) moods[mood.trim()] = ref.trim();
            }
            bucket[outfit.trim()] = { moods };
        }
        characterOutfits[name.trim()] = bucket;
    }
    const scenes: PackLibrary['scenes'] = {};
    for (const [name, entry] of Object.entries(obj(src.scenes))) {
        if (typeof entry === 'string') scenes[name.trim()] = entry.trim();
        else if (entry && typeof entry === 'object') scenes[name.trim()] = entry as SceneEntry;
    }
    const frames = frameMap(src.frames, normalizeAuthor);
    return { characters, characterAliases, characterOutfits, scenes, ...(Object.keys(frames).length ? { frames } : {}) };
}

function decodeDataUrl(value: string): { mime: string; bytes: Uint8Array } | null {
    const match = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(value);
    if (!match) return null;
    const bin = atob(match[2]!.replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return { mime: match[1]!, bytes };
}

/** 每条图片记录取一份显示像素：优先 workingDataUrl（当前图），其次 dataUrl / originalDataUrl */
const DISPLAY_FIELDS = ['workingDataUrl', 'dataUrl', 'originalDataUrl'];

function restoreImages(stored: unknown, byName: Map<string, Uint8Array>): PackImage[] {
    const out: PackImage[] = [];
    for (const meta of Object.values(obj(stored))) {
        const record = obj(meta);
        const id = String(record.id ?? '').trim();
        if (!id) continue;
        const files = obj(record.files);
        let picked: PackImage | null = null;
        for (const field of DISPLAY_FIELDS) {
            const info = obj(files[field]);
            const bytes = typeof info.name === 'string' ? byName.get(info.name) : undefined;
            if (bytes) {
                picked = { id, mime: String(info.mime || 'image/png'), bytes };
                break;
            }
            // 兼容：未拆文件、直接内嵌 dataUrl 的记录
            if (typeof record[field] === 'string') {
                const decoded = decodeDataUrl(record[field]);
                if (decoded) {
                    picked = { id, ...decoded };
                    break;
                }
            }
        }
        if (picked) out.push(picked);
    }
    return out;
}

export function parsePackEntries(files: readonly ZipEntry[]): CharacterCardPack {
    const json = files.find((f) => f.name === 'pack.json');
    if (!json) throw new Error('图包缺少根目录 pack.json');
    let manifest: Record<string, any>;
    try {
        manifest = JSON.parse(new TextDecoder().decode(json.bytes));
    } catch {
        throw new Error('pack.json 不是有效 JSON');
    }
    if (manifest?.format !== PACK_FORMAT) throw new Error(`只支持 ${PACK_FORMAT} 图包`);
    const characterName = String(manifest.characterName ?? '').trim();
    if (!characterName) throw new Error('图包未填写目标角色卡名（characterName）');
    const byName = new Map(files.map((f) => [f.name, f.bytes]));
    return {
        characterName,
        library: normalizeLibrary(manifest.library),
        images: restoreImages(manifest.images, byName),
        moodGroups: normalizeGroups(manifest.moodGroups),
        timeGroups: normalizeGroups(manifest.timeGroups),
        weatherGroups: normalizeGroups(manifest.weatherGroups),
        spriteLayouts: obj(manifest.spriteLayouts),
        worldview: typeof manifest.worldview === 'string' ? manifest.worldview : '',
    };
}

export function parseCharacterCardPack(bytes: Uint8Array): CharacterCardPack {
    return parsePackEntries(unzipStore(bytes));
}

/** 图引用 → 包内图片 id（非包内引用返回 null） */
export function packImageIdOf(ref: string): string | null {
    return ref.startsWith(GEN_PREFIX) ? ref.slice(GEN_PREFIX.length) : null;
}
