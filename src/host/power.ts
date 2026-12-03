// 总开关：启用 / 关闭 ST-GaL 只走这一个入口。
// 关闭时：核心提示词清空、全部可选模块停用（各自清掉注入、状态栏与面板）、自动出图不再触发、演出关闭。
// 开启时按各模块原有开关恢复；模块设置与聊天存档都不动。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { syncPrompt } from '@/prompt/sync';
import { syncModules } from '@/modules/registry';
import { closeReader } from '@/ui/reader-root';

type Listener = (enabled: boolean) => void;
const listeners = new Set<Listener>();

/** 订阅总开关变化（QR 按钮、设置面板据此同步显示）；返回取消函数 */
export function onEnabledChange(fn: Listener): () => void {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

export async function setEnabled(host: Host, settings: StGalSettings, enabled: boolean): Promise<void> {
    if (settings.enabled === enabled) return;
    settings.enabled = enabled;
    saveSettings(host);
    if (!enabled) closeReader();
    for (const fn of listeners) fn(enabled);
    await syncPrompt(host, settings);
    await syncModules({ host, settings });
}
