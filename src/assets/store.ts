// 素材库持久化：IndexedDB（ST 浏览器与 tt WebView 均可用）。
// 不进 extension_settings：图包动辄几十 MB，settings.json 只放小配置。
//   packs  : characterName -> StoredPack（库结构 + 组，无像素）
//   images : `${characterName}\u0000${imageId}` -> Blob
import type { CharacterCardPack, PackLibrary } from '@/assets/card-pack';
import type { LabelGroup } from '@/assets/mood-groups';

const DB_NAME = 'stgal-assets';
const DB_VERSION = 4;

import type { AuthorFrame } from '@/stage/framing';

export interface StoredPack {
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
            // v4：Live2D 模型包（可选模块 7）
            if (!db.objectStoreNames.contains('live2d')) db.createObjectStore('live2d', { keyPath: 'id' });
        };
        req.onsuccess = () => resolve(req.result);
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
 * 同槽已有工坊图→替换并删旧图；同槽是作者原图→仍替换引用，但原图像素保留（可删包重导恢复）。
 * 单一事务，失败不留半包。
 */
export async function upsertPackSprites(
    cardName: string,
    character: string,
    sprites: ReadonlyArray<{ mood: string; blob: Blob }>,
): Promise<StoredPack> {
    const db = await openDb();
    const tx = db.transaction(['packs', 'images'], 'readwrite');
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
    const slots = { ...(pack.library.characters[character] ?? {}) };
    const ids = new Set(pack.imageIds);
    const stamp = Date.now().toString(36);
    for (const [i, sprite] of sprites.entries()) {
        const old = slots[sprite.mood];
        const oldId = old?.startsWith('igs-gen:') ? old.slice('igs-gen:'.length) : null;
        if (oldId?.startsWith(STUDIO_ID_PREFIX)) {
            images.delete(imageKey(cardName, oldId));
            ids.delete(oldId);
        }
        // 新 id 带时间戳：避免阅读器里按 id 缓存的旧 URL 继续显示旧图
        const id = `${STUDIO_ID_PREFIX}${stamp}-${i}`;
        images.put(sprite.blob, imageKey(cardName, id));
        ids.add(id);
        slots[sprite.mood] = `igs-gen:${id}`;
        pack.bytes += sprite.blob.size;
    }
    pack.library = { ...pack.library, characters: { ...pack.library.characters, [character]: slots } };
    pack.imageIds = [...ids];
    pack.importedAt = Date.now();
    packs.put(pack);
    await done(tx);
    return pack;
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
