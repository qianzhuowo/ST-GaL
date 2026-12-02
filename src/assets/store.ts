// 素材库持久化：IndexedDB（ST 浏览器与 tt WebView 均可用）。
// 不进 extension_settings：图包动辄几十 MB，settings.json 只放小配置。
//   packs  : characterName -> StoredPack（库结构 + 组，无像素）
//   images : `${characterName}\u0000${imageId}` -> Blob
import type { CharacterCardPack, PackLibrary } from '@/assets/card-pack';
import type { LabelGroup } from '@/assets/mood-groups';

const DB_NAME = 'stgal-assets';
const DB_VERSION = 2;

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

export async function deleteGenerated(id: string): Promise<void> {
    const db = await openDb();
    const tx = db.transaction('generated', 'readwrite');
    tx.objectStore('generated').delete(id);
    await done(tx);
}
