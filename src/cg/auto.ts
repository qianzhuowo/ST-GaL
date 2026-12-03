// 自动 CG：新消息到达（MESSAGE_RECEIVED）后，为最新 AI 楼层里尚无图的 [igs-img:N] 依次出图。
// 默认关闭（会消耗 LLM 与绘图调用）。与阅读器手动生成走同一 generateCg / cgContextAt。
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import { readFloors } from '@/host/chat';
import { parseFloor } from '@/parse/directive-tags';
import { buildScript } from '@/stage/script';
import { cgContextAt } from '@/cg/context';
import { cgEntryOf, generateCg } from '@/cg/service';

let running = false;

export async function autoCgForLatest(host: Host, settings: StGalSettings): Promise<number> {
    if (running) return 0;
    running = true;
    let made = 0;
    try {
        const floors = (await readFloors(host)).filter((f) => !f.isSystem);
        const last = floors[floors.length - 1];
        if (!last || last.isUser) return 0;
        const steps = buildScript(floors.map((f) => parseFloor(f.index, f.name, f.isUser, f.text)));
        for (const step of steps) {
            if (step.floor !== last.index || step.event.kind !== 'image') continue;
            const target = { floor: last.index, swipeId: last.swipeId, slot: step.event.ref };
            if (cgEntryOf(host, target)) continue;
            try {
                await generateCg(host, settings, target, cgContextAt(steps, step.index));
                made++;
            } catch (error) {
                console.warn('[ST-GaL] 自动插图失败', error);
            }
        }
    } finally {
        running = false;
    }
    return made;
}

export function watchAutoCg(host: Host, settings: StGalSettings): void {
    const { eventSource, eventTypes } = host.ctx();
    const name = eventTypes.MESSAGE_RECEIVED;
    if (!name) return;
    eventSource.on(name, () => {
        if (settings.enabled && settings.cg.auto) void autoCgForLatest(host, settings);
    });
}
