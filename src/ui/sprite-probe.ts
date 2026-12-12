// 立绘探测（贴脚 P3 + 头位 P15）：每张图只解码、读一次像素，结果按图片地址缓存（换布局、换模式都不重扫）。
// 纯算法在 stage/sprite-direction.ts（feetFromAlpha、headFromAlpha）；这里只管解码、画布与缓存。
// 用的地方：ADV / NVL 贴脚（ui/sprite-stage.ts）、纵向头像取景（ui/layouts/LogLayout.vue 经 stage/avatar-frame.ts）。
import { reactive } from 'vue';
import { feetFromAlpha, feetGap, FEET_PROBE_W, headFromAlpha, type SpriteHead } from '@/stage/sprite-direction';

export interface SpriteProbe {
    /** 贴脚要往下挪的比例（feetGap 之后，0 = 不挪） */
    feet: number;
    /** 头位；没抠图、跨域读不到像素时为 null（取景用默认头位） */
    head: SpriteHead | null;
    /** 原图高宽比；解码失败为 0 */
    aspect: number;
}

const DECODE_WAIT_MS = 1500;
const cache = reactive(new Map<string, SpriteProbe>());
const pending = new Set<string>();

async function scan(url: string): Promise<SpriteProbe> {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, DECODE_WAIT_MS))]);
    if (!img.naturalWidth || !img.naturalHeight) return { feet: 0, head: null, aspect: 0 };
    const aspect = img.naturalHeight / img.naturalWidth;
    const w = FEET_PROBE_W;
    const h = Math.max(1, Math.round(aspect * w));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    if (!g) return { feet: 0, head: null, aspect };
    g.drawImage(img, 0, 0, w, h);
    // 跨域图会污染画布，getImageData 抛错：当作没有透明边、用默认头位
    try {
        const data = g.getImageData(0, 0, w, h).data;
        return { feet: feetGap(feetFromAlpha(data, w, h)), head: headFromAlpha(data, w, h), aspect };
    } catch {
        return { feet: 0, head: null, aspect };
    }
}

/** 已探测的结果（响应式：探测完成后读它的 computed 会重算）；还没有时发起探测并返回 null */
export function spriteProbe(url: string | null): SpriteProbe | null {
    if (!url) return null;
    const hit = cache.get(url);
    if (hit) return hit;
    if (!pending.has(url)) {
        pending.add(url);
        void scan(url).then((probe) => { cache.set(url, probe); }).finally(() => pending.delete(url));
    }
    return null;
}
