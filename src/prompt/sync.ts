// 提示词与素材同步：聊天/角色切换、图包变更、设置变更时重算注入内容。
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import { activeCardNames } from '@/assets/library';
import { getPack, type StoredPack } from '@/assets/store';
import { applyPrompt } from '@/prompt/inject';

export async function syncPrompt(host: Host, settings: StGalSettings): Promise<void> {
    const packs: StoredPack[] = [];
    for (const name of activeCardNames(host)) {
        try {
            const pack = await getPack(name);
            if (pack) packs.push(pack);
        } catch (error) {
            console.warn('[ST-GaL] 读取图包失败', name, error);
        }
    }
    applyPrompt(host, settings, packs);
}

export function watchPromptSync(host: Host, settings: StGalSettings): void {
    const ctx = host.ctx();
    const name = ctx.eventTypes.CHAT_CHANGED;
    if (name) ctx.eventSource.on(name, () => void syncPrompt(host, settings));
    void syncPrompt(host, settings);
}
