// 实时 CG：插图位 → 写提示词 → 出图入库 → 记入 chat_metadata（楼层:swipe 锚点）。
// 进行中/失败状态放在模块级响应式表里，阅读器各布局直接读。
import { reactive, ref } from 'vue';
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import { generateAndStore } from '@/draw/runtime';
import { writeCgPrompt, type CgContext } from '@/cg/prompt-writer';
import { anchorKey, putCg, readChatState, writeChatState } from '@/state/chat-state';
import { deleteGenerated, getGenerated } from '@/assets/store';

export interface CgTarget {
    floor: number;
    swipeId: number;
    slot: string;
}

export type CgJobState = { state: 'writing' | 'drawing' } | { state: 'error'; message: string };

export const cgJobs = reactive(new Map<string, CgJobState>());
/** 生成图读出后自增，驱动 URL 重算 */
const urlVersion = ref(0);
const urls = new Map<string, string>();
const loading = new Set<string>();

export const jobKey = (t: CgTarget) => `${anchorKey(t.floor, t.swipeId)}#${t.slot}`;

/** 取插图 object URL；尚未读出时触发读取并返回 null */
export function cgImageUrl(imageId: string): string | null {
    void urlVersion.value;
    const cached = urls.get(imageId);
    if (cached) return cached;
    if (!loading.has(imageId)) {
        loading.add(imageId);
        void getGenerated(imageId).then((record) => {
            if (record) urls.set(imageId, URL.createObjectURL(record.blob));
            loading.delete(imageId);
            urlVersion.value++;
        });
    }
    return null;
}

export async function generateCg(host: Host, settings: StGalSettings, target: CgTarget, context: CgContext): Promise<void> {
    const key = jobKey(target);
    const running = cgJobs.get(key);
    if (running && running.state !== 'error') return; // 同一插图位不重复下单
    const ctx = host.ctx() as Record<string, any>;
    const chatId = String(ctx.getCurrentChatId?.() ?? '');
    try {
        cgJobs.set(key, { state: 'writing' });
        const prompt = await writeCgPrompt(host, context);
        cgJobs.set(key, { state: 'drawing' });
        const record = await generateAndStore(host, settings, {
            prompt,
            negativePrompt: settings.cg.negativePrompt,
            width: settings.cg.width,
            height: settings.cg.height,
        });
        let dropped: string[] = [];
        await writeChatState(host, chatId, (state) => {
            dropped = putCg(state, anchorKey(target.floor, target.swipeId), target.slot, {
                imageId: record.id,
                prompt,
                seed: record.seed,
                width: record.width,
                height: record.height,
                createdAt: record.createdAt,
            });
        }).catch(async (error) => {
            await deleteGenerated(record.id); // 没记进聊天就别留孤儿图
            throw error;
        });
        for (const id of dropped) void deleteGenerated(id);
        cgJobs.delete(key);
    } catch (error) {
        cgJobs.set(key, { state: 'error', message: (error as Error)?.message ?? String(error) });
        throw error;
    }
}

export function cgEntryOf(host: Host, target: CgTarget) {
    return readChatState(host).cg[anchorKey(target.floor, target.swipeId)]?.[target.slot] ?? null;
}
