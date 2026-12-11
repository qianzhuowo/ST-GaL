// 第三方插件的可选适配（P13）：数据库插件 ACU（window.AutoCardUpdaterAPI）的选项表、骰子系统 window.AcuDice。
// 全程序只有这里读这两个全局对象。没装插件、接口不全、读失败一律当作「没有」，不报错（旧版 option-table.js:72-87 同）。
import { extractTableChoices, type TableChoice } from '@/stage/choices';
import { isAcuDice, type AcuDice } from '@/stage/dice-check';

interface AcuApi {
    exportTableAsJson?: () => unknown;
    registerTableUpdateCallback?: (cb: () => void) => void;
    unregisterTableUpdateCallback?: (cb: () => void) => void;
}

const acuApi = (): AcuApi | null => ((globalThis as Record<string, unknown>).AutoCardUpdaterAPI as AcuApi | undefined) ?? null;

/** 当前聊天的选项表（ACU exportTableAsJson，旧版 data/shujuku/client.js:21-29）；没有就是空 */
export function readTableChoices(): TableChoice[] {
    const api = acuApi();
    if (typeof api?.exportTableAsJson !== 'function') return [];
    try {
        return extractTableChoices(api.exportTableAsJson());
    } catch {
        return [];
    }
}

/** ACU 在生成后异步填表，不走聊天事件：订阅它的表更新回调（旧版 client.js:107-126）；没有接口时什么都不做 */
export function subscribeTableUpdates(callback: () => void): () => void {
    const api = acuApi();
    if (typeof api?.registerTableUpdateCallback !== 'function') return () => {};
    try {
        api.registerTableUpdateCallback(callback);
    } catch {
        return () => {};
    }
    return () => {
        try { api.unregisterTableUpdateCallback?.(callback); } catch { /* 插件已卸载 */ }
    };
}

/** 骰子系统：依次在本窗口、top、parent 上找（旧版 dice-check.js:383-400） */
export function findAcuDice(): AcuDice | null {
    const reads: Array<() => unknown> = [() => globalThis, () => globalThis.top, () => globalThis.parent];
    for (const read of reads) {
        try {
            const dice = (read() as Record<string, unknown> | null)?.AcuDice;
            if (isAcuDice(dice)) return dice;
        } catch { /* 跨域 frame */ }
    }
    return null;
}
