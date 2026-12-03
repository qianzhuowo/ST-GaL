// 模块清单：核心启动时登记全部可选模块的"名字 + 动态 import"，不触发加载。
// import() 的路径必须是字面量，保证 Vite 打成 dist/modules/ 下的独立 chunk。
import { defineModule } from '@/modules/registry';

export function registerBuiltinModules(): void {
    defineModule('hello', () => import('@/modules/hello/index'));
    defineModule('state', () => import('@/modules/state/index'));
    defineModule('gallery', () => import('@/modules/gallery/index'));
    defineModule('items', () => import('@/modules/items/index'));
    defineModule('bgm', () => import('@/modules/bgm/index'));
    defineModule('profile', () => import('@/modules/profile/index'));
    defineModule('stats', () => import('@/modules/stats/index'));
    defineModule('live2d', () => import('@/modules/live2d/index'));
    defineModule('challenge', () => import('@/modules/challenge/index'));
    defineModule('mahjong', () => import('@/modules/mahjong/index'));
}
