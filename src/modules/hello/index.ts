// 懒加载链路验证模块（hello）：M1 用来确认"独立 chunk + 动态 import"在 ST 与 tt
// 的扩展目录下都能工作。后续真正的可选模块（实时CG、立绘生产、战斗等）按同样方式接入。
import type { StGalModule } from '@/modules/registry';

const helloModule: StGalModule = {
    id: 'hello',
    activate({ host }) {
        console.info(`[ST-GaL] hello 模块已激活（宿主：${host.kind}，chunk 懒加载链路正常）`);
        (globalThis as any).__ST_GAL_HELLO__ = true;
    },
    deactivate() {
        delete (globalThis as any).__ST_GAL_HELLO__;
    },
};

export default helloModule;
