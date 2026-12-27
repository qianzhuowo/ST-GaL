// 素材库持久化：IndexedDB（ST 浏览器与 tt WebView 均可用）。
// 不进 extension_settings：图包动辄几十 MB，settings.json 只放小配置。
//   packs  : characterName -> StoredPack（库结构 + 组，无像素）
//   images : `${characterName}\u0000${imageId}` -> Blob
import { GEN_PREFIX, packImageIdOf, type CharacterCardPack, type PackLibrary } from '@/assets/card-pack';
import type { LabelGroup } from '@/assets/mood-groups';

const DB_NAME = 'stgal-assets';
const DB_VERSION = 5;

import type { AuthorFrame } from '@/stage/framing';

export interface MaskStroke {
    restore: boolean;
    radius: number;
    points: [number, number][];
}
export interface SpriteEdit {
    source: Blob;
    cutout: boolean;
    tolerance?: number;
    strokes: MaskStroke[];
    expectedRef: string | null;
}
export type DraftKey = [card: string, character: string, outfit: string, mood: string];
export type SpriteDraft = SpriteEdit & { revision: number };

export async function draftKeys(card: string): Promise<DraftKey[]> {
    const db = await openDb();
    const range = IDBKeyRange.bound([card], [card, []]);
    return await request(db.transaction('spriteDrafts').objectStore('spriteDrafts').getAllKeys(range)) as DraftKey[];
}

export async function readDraft(key: DraftKey): Promise<SpriteDraft | undefined> {
    const db = await openDb();
    return request(db.transaction('spriteDrafts').objectStore('spriteDrafts').get(key));
}

async function checkDraft(tx: IDBTransaction, key: DraftKey, revision: number) {
    const store = tx.objectStore('spriteDrafts');
    const current: SpriteDraft | undefined = await request(store.get(key));
    if ((current?.revision ?? 0) !== revision) throw new Error('此差分已有其他草稿，请先恢复或另存');
    return store;
}

export async function writeDraft(key: DraftKey, revision: number, edit: SpriteEdit | null) {
    const db = await openDb();
    const tx = db.transaction('spriteDrafts', 'readwrite');
    const store = await checkDraft(tx, key, revision);
    const next = Math.max(Date.now(), revision + 1);
    if (edit) store.put({ ...edit, revision: next }, key);
    else store.delete(key);
    await done(tx);
    return next;
}

export interface StoredPack {
    /** 以成品 ID 关联只读源图与可重放遮罩。Blob 留在 images，不随素材清单读入。 */
    edits?: Record<string, { sourceId: string; cutout: boolean; tolerance?: number; strokes: MaskStroke[] }>;
    characterName: string;
    library: PackLibrary;
    moodGroups: LabelGroup[];
    timeGroups: LabelGroup[];
    weatherGroups: LabelGroup[];
    worldview: string;
    imageIds: string[];
    bytes: number;
    importedAt: number;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains('packs')) db.createObjectStore('packs', { keyPath: 'characterName' });
            if (!db.objectStoreNames.contains('images')) db.createObjectStore('images');
            // v2：生成图（M5）
            if (!db.objectStoreNames.contains('generated')) {
                const store = db.createObjectStore('generated', { keyPath: 'id' });
                store.createIndex('chatId', 'chatId');
            }
            // v3：场景 BGM 曲目（可选模块 3）
            if (!db.objectStoreNames.contains('audio')) db.createObjectStore('audio', { keyPath: 'id' });
            // 草稿与已发布素材分开；预览和演出不读取草稿。
            if (!db.objectStoreNames.contains('spriteDrafts')) db.createObjectStore('spriteDrafts');
            // v4：Live2D 模型包（可选模块 7）
            if (!db.objectStoreNames.contains('live2d')) db.createObjectStore('live2d', { keyPath: 'id' });
        };
        req.onsuccess = () => {
            req.result.onversionchange = () => { req.result.close(); dbPromise = null; };
            resolve(req.result);
        };
        req.onerror = () => {
            dbPromise = null;
            reject(req.error);
        };
    });
    return dbPromise;
}

function done(tx: IDBTransaction): Promise<void> {
    return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error ?? new Error('IndexedDB 事务中止'));
    });
}

function request<T>(req: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

const imageKey = (pack: string, id: string) => `${pack}\u0000${id}`;

/** 写入整个图包：同名角色卡的旧包整体替换（同一事务，失败不留半包） */
export async function savePack(pack: CharacterCardPack): Promise<StoredPack> {
    const db = await openDb();
    const old = await getPack(pack.characterName);
    const tx = db.transaction(['packs', 'images'], 'readwrite');
    const images = tx.objectStore('images');
    for (const id of old?.imageIds ?? []) images.delete(imageKey(pack.characterName, id));
    let bytes = 0;
    for (const image of pack.images) {
        bytes += image.bytes.byteLength;
        images.put(new Blob([image.bytes as BlobPart], { type: image.mime }), imageKey(pack.characterName, image.id));
    }
    const stored: StoredPack = {
        characterName: pack.characterName,
        library: pack.library,
        moodGroups: pack.moodGroups,
        timeGroups: pack.timeGroups,
        weatherGroups: pack.weatherGroups,
        worldview: pack.worldview,
        imageIds: pack.images.map((i) => i.id),
        bytes,
        importedAt: Date.now(),
    };
    tx.objectStore('packs').put(stored);
    await done(tx);
    return stored;
}

/** 只更新一组作者选区；图包刷新或并发修改时不将旧草稿写回新素材。 */
export async function saveAuthorFrame(pack: StoredPack, key: string, previous: AuthorFrame | undefined, next: AuthorFrame | undefined): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('packs', 'readwrite');
    const table = tx.objectStore('packs');
    const current: StoredPack | undefined = await request(table.get(pack.characterName));
    if (!current || current.importedAt !== pack.importedAt || JSON.stringify(current.library.frames?.[key]) !== JSON.stringify(previous)) {
        throw new Error('图包或取景已更新，请重载后再编辑');
    }
    if (next) (current.library.frames ??= {})[key] = next;
    else delete current.library.frames?.[key];
    table.put(current);
    await done(tx);
    if (next) (pack.library.frames ??= {})[key] = next;
    else delete pack.library.frames?.[key];
    notifyPack(pack.characterName);
}

export async function getPack(characterName: string): Promise<StoredPack | null> {
    const db = await openDb();
    const tx = db.transaction('packs', 'readonly');
    return (await request(tx.objectStore('packs').get(characterName))) ?? null;
}

export async function listPacks(): Promise<StoredPack[]> {
    const db = await openDb();
    const tx = db.transaction('packs', 'readonly');
    return (await request(tx.objectStore('packs').getAll())) as StoredPack[];
}

export async function deletePack(characterName: string): Promise<void> {
    const old = await getPack(characterName);
    if (!old) return;
    const db = await openDb();
    const tx = db.transaction(['packs', 'images'], 'readwrite');
    const images = tx.objectStore('images');
    for (const id of old.imageIds) images.delete(imageKey(characterName, id));
    tx.objectStore('packs').delete(characterName);
    await done(tx);
}

export async function getImage(characterName: string, id: string): Promise<Blob | null> {
    const db = await openDb();
    const tx = db.transaction('images', 'readonly');
    return ((await request(tx.objectStore('images').get(imageKey(characterName, id)))) as Blob | undefined) ?? null;
}

/** 立绘工坊写入的图 id 前缀（只替换自己生成的图，不动作者图包里的原图） */
export const STUDIO_ID_PREFIX = 'studio-';

/**
 * 把一组表情立绘合并进角色卡的图包（没有则新建）。
 * 只回收明确登记且不再引用的工坊成品与源图；未登记的旧图和作者图保留像素。
 * 单一事务，失败不留半包。
 */
export async function upsertPackSprites(
    cardName: string,
    character: string,
    sprites: ReadonlyArray<{ mood: string; blob: Blob; edit?: SpriteEdit; draftRevision?: number }>,
    outfit = '',
    defaultImage?: { ref: string; previous?: string },
): Promise<StoredPack> {
    const db = await openDb();
    const tx = db.transaction(['packs', 'images', 'spriteDrafts'], 'readwrite');
    const packs = tx.objectStore('packs');
    const images = tx.objectStore('images');
    const existing = ((await request(packs.get(cardName))) as StoredPack | undefined) ?? null;
    const pack: StoredPack = existing ?? {
        characterName: cardName,
        library: { characters: {}, characterAliases: {}, characterOutfits: {}, scenes: {} },
        moodGroups: [],
        timeGroups: [],
        weatherGroups: [],
        worldview: '',
        imageIds: [],
        bytes: 0,
        importedAt: Date.now(),
    };
    const outfits = pack.library.characterOutfits[character];
    const slots = { ...(outfit ? outfits?.[outfit]?.moods : pack.library.characters[character]) };
    for (const { mood, edit } of sprites) {
        if (edit && (Object.hasOwn(slots, mood) ? slots[mood] : null) !== edit.expectedRef) {
            throw new Error('目标差分已变动，请重新载入后再保存');
        }
    }
    const drafts = sprites.flatMap(({ mood, draftRevision }) => draftRevision ? [{
        key: [cardName, character, outfit, mood] as DraftKey, revision: draftRevision,
    }] : []);
    for (const { key, revision } of drafts) await checkDraft(tx, key, revision);
    const ids = new Set(pack.imageIds);
    const stamp = Array.from(crypto.getRandomValues(new Uint32Array(3)), value => value.toString(36)).join('-');
    function put(id: string, blob: Blob) {
        images.put(blob, imageKey(cardName, id));
        ids.add(id);
        pack.bytes += blob.size;
    }
    // 仅清理由工坊自己登记的派生图；不能根据作者提供的 id 前缀判断所有权。
    const retired: string[] = [];
    if (defaultImage) {
        if (slots['默认'] !== defaultImage.previous || !Object.values(slots).includes(defaultImage.ref)) throw new Error('差分已变化，请重载');
        const old = packImageIdOf(slots['默认'] ?? '');
        if (old && pack.edits?.[old]) retired.push(old);
        slots['默认'] = defaultImage.ref;
    }
    for (const [i, sprite] of sprites.entries()) {
        const old = packImageIdOf(slots[sprite.mood] ?? '');
        if (old && pack.edits?.[old]) retired.push(old);
        const id = `${STUDIO_ID_PREFIX}${stamp}-${i}`;
        const edit = sprite.edit;
        const sourceId = edit && edit.source !== sprite.blob ? `${id}-source` : id;
        if (edit && sourceId !== id) put(sourceId, edit.source);
        (pack.edits ??= {})[id] = { sourceId, cutout: edit?.cutout ?? false, tolerance: edit?.tolerance, strokes: edit?.strokes ?? [] };
        put(id, sprite.blob);
        Object.defineProperty(slots, sprite.mood, { value: GEN_PREFIX + id, enumerable: true, configurable: true, writable: true });
    }
    if (outfit) {
        pack.library.characterOutfits = { ...pack.library.characterOutfits, [character]: {
            ...outfits, [outfit]: { ...outfits?.[outfit], moods: slots },
        } };
    } else pack.library.characters = { ...pack.library.characters, [character]: slots };
    const references = JSON.stringify(pack.library);
    for (const id of retired) {
        if (references.includes(GEN_PREFIX + id)) continue;
        const sourceId = pack.edits![id]!.sourceId;
        delete pack.edits![id];
        for (const key of new Set([id, sourceId])) {
            if (references.includes(GEN_PREFIX + key)) continue;
            const blob: Blob | undefined = await request(images.get(imageKey(cardName, key)));
            if (blob) pack.bytes -= blob.size;
            images.delete(imageKey(cardName, key));
            ids.delete(key);
        }
    }
    pack.imageIds = [...ids];
    pack.importedAt = Date.now();
    packs.put(pack);
    for (const { key } of drafts) tx.objectStore('spriteDrafts').delete(key);
    await done(tx);
    notifyPack(cardName);
    return pack;
}

function notifyPack(cardName: string) {
    if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('stgal:packs-changed', { detail: { cardName } }));
}

/** 生成图记录：像素 + 复现所需的全部参数（一致性重绘靠 prompt+seed+尺寸） */
export interface GeneratedImage {
    id: string;
    blob: Blob;
    prompt: string;
    negativePrompt: string;
    width: number;
    height: number;
    seed: number;
    channel: string;
    /** 所属聊天（空 = 不属于某个聊天，如设置页测试图） */
    chatId: string;
    createdAt: number;
}

export async function saveGenerated(record: GeneratedImage): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('generated', 'readwrite');
    tx.objectStore('generated').put(record);
    await done(tx);
}

export async function getGenerated(id: string): Promise<GeneratedImage | null> {
    const db = await openDb();
    const tx = db.transaction('generated', 'readonly');
    return ((await request(tx.objectStore('generated').get(id))) as GeneratedImage | undefined) ?? null;
}

/** 某聊天的全部生成图（只取 id 与创建时间，不读像素） */
export async function listGeneratedOfChat(chatId: string): Promise<Array<{ id: string; createdAt: number }>> {
    const db = await openDb();
    const tx = db.transaction('generated', 'readonly');
    const index = tx.objectStore('generated').index('chatId');
    const out: Array<{ id: string; createdAt: number }> = [];
    await new Promise<void>((resolve, reject) => {
        const req = index.openCursor(IDBKeyRange.only(chatId));
        req.onsuccess = () => {
            const cursor = req.result;
            if (!cursor) return resolve();
            const value = cursor.value as GeneratedImage;
            out.push({ id: value.id, createdAt: value.createdAt });
            cursor.continue();
        };
        req.onerror = () => reject(req.error);
    });
    return out;
}

export async function deleteGenerated(id: string): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('generated', 'readwrite');
    tx.objectStore('generated').delete(id);
    await done(tx);
}

/** 场景 BGM 曲目：用户导入的音频，tt 第三方资源不支持 Range，只播 IndexedDB 里的 Blob */
export interface AudioTrack {
    id: string;
    /** 曲名（[igs-bgm:曲名] 按它或关键词匹配） */
    name: string;
    /** 匹配关键词：地点、时段、天气、别名 */
    keywords: string[];
    blob: Blob;
    size: number;
    createdAt: number;
}

export async function saveTrack(track: AudioTrack): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('audio', 'readwrite');
    tx.objectStore('audio').put(track);
    await done(tx);
}

export async function listTracks(): Promise<AudioTrack[]> {
    const db = await openDb();
    const tx = db.transaction('audio', 'readonly');
    const all = (await request(tx.objectStore('audio').getAll())) as AudioTrack[];
    return all.sort((a, b) => a.createdAt - b.createdAt);
}

export async function deleteTrack(id: string): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('audio', 'readwrite');
    tx.objectStore('audio').delete(id);
    await done(tx);
}

/** Live2D 模型包（可选模块 7）：解压后的文件按包内相对路径存放 */
export interface Live2dPackage {
    id: string;
    name: string;
    /** model3.json 在包内的路径 */
    entry: string;
    files: Record<string, Uint8Array>;
    bytes: number;
    importedAt: number;
}

export async function saveLive2d(pkg: Live2dPackage): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('live2d', 'readwrite');
    tx.objectStore('live2d').put(pkg);
    await done(tx);
}

export async function getLive2d(id: string): Promise<Live2dPackage | null> {
    const db = await openDb();
    const tx = db.transaction('live2d', 'readonly');
    return ((await request(tx.objectStore('live2d').get(id))) as Live2dPackage | undefined) ?? null;
}

/** 列出模型（不带文件内容） */
export async function listLive2d(): Promise<Array<Omit<Live2dPackage, 'files'>>> {
    const db = await openDb();
    const tx = db.transaction('live2d', 'readonly');
    const all = (await request(tx.objectStore('live2d').getAll())) as Live2dPackage[];
    return all.map(({ files: _files, ...rest }) => rest).sort((a, b) => a.importedAt - b.importedAt);
}

export async function deleteLive2d(id: string): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('live2d', 'readwrite');
    tx.objectStore('live2d').delete(id);
    await done(tx);
}
