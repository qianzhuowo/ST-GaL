// BGM 钩子：可选模块「场景 BGM」开启时提供播放器，阅读器按当前游标位置通知它该放哪首。
// 模块关闭时为 null，阅读器不做任何事。
import { shallowRef } from 'vue';
import type { Step } from '@/stage/script';

export interface BgmController {
    /** 游标移动或脚本刷新时调用 */
    update(steps: readonly Step[], index: number): void;
    /** 阅读器关闭时调用：淡出并停止 */
    stop(): void;
}

export const bgmController = shallowRef<BgmController | null>(null);
