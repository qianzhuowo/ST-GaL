// Live2D 钩子：可选模块 7 开启时提供「这个角色有没有绑定、读模型包、运行库地址、当前表情对应的动作」，
// 阅读器的立绘位据此换成沙箱 iframe；模块关闭时为 null，照旧显示静态立绘。
import { shallowRef } from 'vue';
import type { Live2dAction, Live2dBinding, Live2dRuntime } from '@/modules/live2d/model';
import type { Live2dPackage } from '@/assets/store';

export interface Live2dProvider {
    binding(character: string): Live2dBinding | null;
    action(character: string, mood: string): Live2dAction;
    load(modelId: string): Promise<Live2dPackage>;
    runtime(): Live2dRuntime;
    /** 加载失败的角色在本次阅读中退回静态立绘 */
    markFailed(character: string, message: string): void;
    failed(character: string): string | null;
}

export const live2dProvider = shallowRef<Live2dProvider | null>(null);
