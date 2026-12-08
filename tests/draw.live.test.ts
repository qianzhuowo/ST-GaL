// @vitest-environment node
// 真实出图集成测试：默认不跑（vite.config.ts 排除 *.live.test.ts），STGAL_LIVE=1 且设置了 STGAL_NAI_KEY 时才运行。
// Node 无 CORS 限制，直接验证请求体与响应解析。注意：必须用 node 环境——happy-dom 的 fetch 会模拟浏览器 CORS。
//   $env:STGAL_LIVE='1'; $env:STGAL_NAI_KEY='...'; $env:STGAL_NAI_ENDPOINT='<NAI 兼容端点>'; npx vitest run tests/draw.live.test.ts
import { describe, expect, it } from 'vitest';
import { createNaiChannel, defaultNaiSettings } from '@/draw/nai';

const KEY = process.env.STGAL_NAI_KEY ?? '';
const ENDPOINT = process.env.STGAL_NAI_ENDPOINT ?? 'https://image.novelai.net';

describe.skipIf(!KEY)('NAI 真实出图', () => {
    it('固定种子出图：返回有效 PNG，且 PNG 元数据记录了同一种子', async () => {
        const channel = createNaiChannel(() => ({ ...defaultNaiSettings(), endpoint: ENDPOINT, key: KEY }));
        const seed = 20261202;
        const blob = await channel.generate({ prompt: '1girl, solo, smile, upper body, simple background', negativePrompt: 'lowres', width: 832, height: 1216, seed });
        const bytes = new Uint8Array(await blob.arrayBuffer());
        expect(blob.type).toBe('image/png');
        expect([...bytes.slice(0, 4)]).toEqual([0x89, 0x50, 0x4e, 0x47]);
        // IHDR 宽高
        const view = new DataView(bytes.buffer, bytes.byteOffset);
        expect([view.getUint32(16), view.getUint32(20)]).toEqual([832, 1216]);
        // NAI 在 tEXt Comment 里写入实际参数
        const text = new TextDecoder('latin1').decode(bytes.slice(0, 8192));
        expect(text).toContain(`"seed": ${seed}`);
    }, 180000);
});
