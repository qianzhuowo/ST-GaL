// CG 图库的操作：都先改聊天元数据（writeChatState 读回确认），成功后再删 IndexedDB 里不再被引用的图。
import type { Host } from '@/host/context';
import { readFloors } from '@/host/chat';
import { deleteGenerated, getGenerated, listGeneratedOfChat } from '@/assets/store';
import { zipStore, type ZipEntry } from '@/assets/zip';
import { readChatState, referencedImageIds, removeCg, useCgVersion, writeChatState } from '@/state/chat-state';
import { exportName, planCleanup, type CgItem } from '@/modules/gallery/model';

function chatIdOf(host: Host): string {
    const ctx = host.ctx() as Record<string, any>;
    return String(ctx.getCurrentChatId?.() ?? '');
}

async function deleteAll(ids: Iterable<string>): Promise<void> {
    for (const id of new Set(ids)) await deleteGenerated(id);
}

export async function useVersion(host: Host, item: CgItem, imageId: string): Promise<void> {
    await writeChatState(host, chatIdOf(host), (state) => {
        if (!useCgVersion(state, item.key, item.slot, imageId)) throw new Error('这个版本已不存在');
    });
}

export async function removeItems(host: Host, items: readonly CgItem[]): Promise<number> {
    let ids: string[] = [];
    await writeChatState(host, chatIdOf(host), (state) => {
        ids = items.flatMap((item) => removeCg(state, item.key, item.slot));
    });
    await deleteAll(ids);
    return items.length;
}

/** 导出所选插图位：当前版 + 历史版本（-v1、-v2…），附 index.json 记录提示词与种子 */
export async function exportZip(items: readonly CgItem[]): Promise<{ blob: Blob; files: number }> {
    const files: ZipEntry[] = [];
    const index: Array<Record<string, unknown>> = [];
    for (const item of items) {
        const versions = [item.entry, ...item.entry.history];
        for (let i = 0; i < versions.length; i++) {
            const v = versions[i]!;
            const record = await getGenerated(v.imageId);
            if (!record) continue;
            const name = exportName(item, i);
            files.push({ name, bytes: new Uint8Array(await record.blob.arrayBuffer()) });
            index.push({ file: name, floor: item.floor + 1, swipe: item.swipeId + 1, slot: item.slot, current: i === 0, prompt: v.prompt, seed: v.seed, width: v.width, height: v.height, createdAt: v.createdAt });
        }
    }
    if (!files.length) throw new Error('所选 CG 的图片已不在本地图库中');
    files.push({ name: 'index.json', bytes: new TextEncoder().encode(JSON.stringify(index, null, 2)) });
    const bytes = zipStore(files);
    return { blob: new Blob([bytes as BlobPart], { type: 'application/zip' }), files: files.length - 1 };
}

/** 按过期规则清理：已删楼层上的旧 CG、本聊天里没人引用的旧图。返回清掉的图片数 */
export async function cleanupExpired(host: Host, now = Date.now()): Promise<number> {
    const chatId = chatIdOf(host);
    if (!chatId) return 0;
    const floors = await readFloors(host);
    const records = await listGeneratedOfChat(chatId);
    const state = readChatState(host);
    const plan = planCleanup(state, floors.length, records, referencedImageIds(state), now);
    let ids: string[] = [];
    if (plan.stale.length) {
        await writeChatState(host, chatId, (s) => {
            ids = plan.stale.flatMap((x) => removeCg(s, x.key, x.slot));
        });
    }
    await deleteAll([...ids, ...plan.orphans]);
    return new Set([...ids, ...plan.orphans]).size;
}

/** 清空本聊天的全部 CG（元数据与本地图片），返回删掉的图片数 */
export async function clearAll(host: Host): Promise<number> {
    const chatId = chatIdOf(host);
    if (!chatId) return 0;
    const records = await listGeneratedOfChat(chatId);
    let ids: string[] = [];
    await writeChatState(host, chatId, (state) => {
        ids = [...referencedImageIds(state)];
        state.cg = {};
    });
    const all = new Set([...ids, ...records.map((r) => r.id)]);
    await deleteAll(all);
    return all.size;
}

export function download(blob: Blob, name: string): void {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
