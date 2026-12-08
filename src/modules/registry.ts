// 可选模块注册表。核心只认这份契约；每个可选模块是 dist/modules/ 下的独立 chunk，
// 设置开启时才动态 import，不开启就不加载、不注入提示词。
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';

export interface StGalModule {
    id: string;
    /** 启用时调用（设置开启 + 动态加载完成后） */
    activate(ctx: ModuleContext): void | Promise<void>;
    /** 关闭或卸载时调用 */
    deactivate?(): void | Promise<void>;
    /** 把自己的设置子面板画进游戏内设置浮层的「模块」页（modulePanel(id)）；浮层没开时什么都不做 */
    renderPanel?(): void;
}

export interface ModuleContext {
    host: Host;
    settings: StGalSettings;
}

interface ModuleEntry {
    id: string;
    /** 动态 import 工厂：() => import('...') 形式，保证打包成独立 chunk */
    load: () => Promise<{ default: StGalModule }>;
    instance: StGalModule | null;
    active: boolean;
}

const registry = new Map<string, ModuleEntry>();

/** 登记可选模块（只登记，不加载） */
export function defineModule(id: string, load: ModuleEntry['load']): void {
    if (!registry.has(id)) {
        registry.set(id, { id, load, instance: null, active: false });
    }
}

export function listModules(): string[] {
    return [...registry.keys()];
}

export function isModuleActive(id: string): boolean {
    return registry.get(id)?.active ?? false;
}

/** 设置浮层里某个模块子面板的容器；浮层没开（或不在「模块」页）时为 null */
export function modulePanel(id: string): HTMLElement | null {
    return document.querySelector<HTMLElement>(`#stgal-settings [data-stgal="${id}-panel"]`);
}

/** 设置浮层的「模块」页挂好后调用：已启用的模块把各自的子面板画进去 */
export function renderModulePanels(): void {
    for (const entry of registry.values()) {
        if (!entry.active) continue;
        try {
            entry.instance?.renderPanel?.();
        } catch (error) {
            console.error(`[ST-GaL] 模块 ${entry.id} 面板渲染失败`, error);
        }
    }
}

/** 按设置同步模块状态：开启的加载并激活，关闭的停用；总开关关闭时全部停用 */
export async function syncModules(ctx: ModuleContext): Promise<void> {
    for (const entry of registry.values()) {
        const wanted = ctx.settings.enabled && ctx.settings.modules[entry.id] === true;
        if (wanted && !entry.active) {
            try {
                entry.instance ??= (await entry.load()).default;
                await entry.instance.activate(ctx);
                entry.active = true;
            } catch (error) {
                console.error(`[ST-GaL] 模块 ${entry.id} 加载失败`, error);
            }
        } else if (!wanted && entry.active) {
            try {
                await entry.instance?.deactivate?.();
            } finally {
                entry.active = false;
            }
        }
    }
}
