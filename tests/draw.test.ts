import { describe, expect, it } from 'vitest';
import { buildNaiPayload, createNaiChannel, defaultNaiSettings, parseNaiImage, type NaiTransport } from '@/draw/nai';
import { createDrawService, pickChannel } from '@/draw/service';
import { DrawError, type DrawChannel } from '@/draw/types';
import { zipStore } from '@/assets/zip';
import { normalizeSettings } from '@/host/settings';

const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 9, 9]);

describe('NAI 请求体', () => {
    it('V4.5：v4_prompt 结构、固定种子、尺寸', () => {
        const p = buildNaiPayload(defaultNaiSettings(), { prompt: '1girl', negativePrompt: 'lowres', width: 832, height: 1216, seed: 42 }) as any;
        expect(p.model).toBe('nai-diffusion-4-5-full');
        expect(p.parameters).toMatchObject({ seed: 42, width: 832, height: 1216, n_samples: 1, negative_prompt: 'lowres' });
        expect(p.parameters.v4_prompt.caption.base_caption).toBe('1girl');
        expect(p.parameters.v4_negative_prompt.caption.base_caption).toBe('lowres');
    });

    it('多角色定位：带坐标时 use_coords', () => {
        const p = buildNaiPayload(defaultNaiSettings(), {
            prompt: '2girls', width: 1216, height: 832, seed: 1,
            characterPrompts: [{ prompt: 'girl, red hair', center: { x: 0.3, y: 0.5 } }, { prompt: 'girl, blue hair' }],
        }) as any;
        expect(p.parameters.v4_prompt.use_coords).toBe(true);
        expect(p.parameters.v4_prompt.caption.char_captions[0]).toEqual({ char_caption: 'girl, red hair', centers: [{ x: 0.3, y: 0.5 }] });
    });

    it('V3 模型不带 v4 字段', () => {
        const p = buildNaiPayload({ ...defaultNaiSettings(), model: 'nai-diffusion-3' }, { prompt: 'a', width: 512, height: 512, seed: 1 }) as any;
        expect(p.parameters.v4_prompt).toBeUndefined();
    });

    it('图生图：action=img2img，带底图、强度、噪声，强度夹取到 0.01–1', () => {
        const req = { prompt: 'smile', width: 832, height: 1216, seed: 9, baseImage: { blob: new Blob([PNG]), strength: 0.5, noise: 0 } };
        const p = buildNaiPayload(defaultNaiSettings(), req, 'BASE64') as any;
        expect(p.action).toBe('img2img');
        expect(p.parameters).toMatchObject({ image: 'BASE64', strength: 0.5, noise: 0, extra_noise_seed: 9, seed: 9, width: 832, height: 1216 });
        const clamped = buildNaiPayload(defaultNaiSettings(), { ...req, baseImage: { ...req.baseImage, strength: 5 } }, 'B') as any;
        expect(clamped.parameters.strength).toBe(1);
        // 没有底图数据就是普通文生图
        expect((buildNaiPayload(defaultNaiSettings(), req) as any).action).toBe('generate');
    });

    it('通道发送图生图：底图转成 base64 放进请求体', async () => {
        let sent: any = null;
        const capture: NaiTransport = async (_url, init) => {
            sent = JSON.parse(init.body);
            return new Response(PNG, { status: 200 });
        };
        const channel = createNaiChannel(() => ({ ...defaultNaiSettings(), key: 'k' }), capture);
        expect(channel.img2img).toBe(true);
        await channel.generate({ prompt: 'a', width: 64, height: 64, seed: 1, baseImage: { blob: new Blob([PNG]), strength: 0.4, noise: 0 } });
        expect(sent.action).toBe('img2img');
        expect(Buffer.from(sent.parameters.image, 'base64')).toEqual(Buffer.from(PNG));
    });
});

describe('NAI 响应', () => {
    it('zip 内 image_0.png / 直接 PNG / 非图片', () => {
        const zipped = zipStore([{ name: 'image_0.png', bytes: PNG }]);
        expect(parseNaiImage(zipped)).toEqual({ mime: 'image/png', bytes: PNG });
        expect(parseNaiImage(PNG).mime).toBe('image/png');
        expect(() => parseNaiImage(new TextEncoder().encode('{"error":1}'))).toThrow(DrawError);
    });

    it('通道：鉴权失败映射为 auth，网络失败提示 CORS', async () => {
        const settings = { ...defaultNaiSettings(), key: 'k' };
        const unauthorized: NaiTransport = async () => new Response('{"message":"bad key"}', { status: 401 });
        await expect(createNaiChannel(() => settings, unauthorized).generate({ prompt: 'a', width: 64, height: 64, seed: 1 }))
            .rejects.toMatchObject({ code: 'auth', message: expect.stringContaining('bad key') });
        const offline: NaiTransport = async () => { throw new TypeError('Failed to fetch'); };
        await expect(createNaiChannel(() => settings, offline).generate({ prompt: 'a', width: 64, height: 64, seed: 1 }))
            .rejects.toMatchObject({ code: 'network', message: expect.stringContaining('CORS') });
    });

    it('通道状态：缺密钥不可用', async () => {
        expect(await createNaiChannel(() => defaultNaiSettings()).status()).toEqual({ ok: false, reason: '未填写密钥' });
    });
});

function fakeChannel(id: 'xiaobaix' | 'nai', ok: boolean, run?: (seed: number) => Promise<Blob>, img2img = true): DrawChannel {
    return {
        id, label: id, img2img,
        status: async () => (ok ? { ok } : { ok, reason: 'off' }),
        generate: async (req) => (run ? run(req.seed) : new Blob([String(req.seed)])),
    };
}

describe('出图服务', () => {
    it('auto 取第一个可用通道；指定通道不可用时报原因', async () => {
        expect((await pickChannel([fakeChannel('xiaobaix', false), fakeChannel('nai', true)], 'auto')).id).toBe('nai');
        await expect(pickChannel([fakeChannel('xiaobaix', false)], 'xiaobaix')).rejects.toMatchObject({ code: 'unavailable' });
        await expect(pickChannel([fakeChannel('xiaobaix', false)], 'auto')).rejects.toThrow(/没有可用/);
    });

    it('固定种子原样下发，未给种子时生成并回带', async () => {
        const svc = createDrawService([fakeChannel('nai', true)], () => 'auto');
        expect((await svc.generate({ prompt: 'a', width: 64, height: 64, seed: 777 })).seed).toBe(777);
        const r = await svc.generate({ prompt: 'a', width: 64, height: 64 });
        expect(Number.isInteger(r.seed)).toBe(true);
        expect(await r.blob.text()).toBe(String(r.seed));
    });

    it('串行执行；一单失败不影响后续；排队中可取消', async () => {
        const order: string[] = [];
        let active = 0;
        let maxActive = 0;
        const channel = fakeChannel('nai', true, async (seed) => {
            active++;
            maxActive = Math.max(maxActive, active);
            await new Promise((r) => setTimeout(r, 5));
            active--;
            order.push(String(seed));
            if (seed === 2) throw new DrawError('provider', 'boom');
            return new Blob(['ok']);
        });
        const svc = createDrawService([channel], () => 'auto');
        const ctrl = new AbortController();
        const jobs = [
            svc.generate({ prompt: 'a', width: 64, height: 64, seed: 1 }),
            svc.generate({ prompt: 'a', width: 64, height: 64, seed: 2 }),
            svc.generate({ prompt: 'a', width: 64, height: 64, seed: 3, signal: ctrl.signal }),
            svc.generate({ prompt: 'a', width: 64, height: 64, seed: 4 }),
        ];
        ctrl.abort();
        const settled = await Promise.allSettled(jobs);
        expect(settled.map((s) => s.status)).toEqual(['fulfilled', 'rejected', 'rejected', 'fulfilled']);
        expect((settled[2] as PromiseRejectedResult).reason.code).toBe('aborted');
        expect(order).toEqual(['1', '2', '4']);
        expect(maxActive).toBe(1);
        expect(svc.pending()).toBe(0);
    });

    it('不支持图生图的通道收到底图时明确报错，不悄悄当文生图', async () => {
        const svc = createDrawService([fakeChannel('xiaobaix', true, undefined, false)], () => 'auto');
        await expect(svc.generate({ prompt: 'a', width: 64, height: 64, seed: 1, baseImage: { blob: new Blob([PNG]), strength: 0.5, noise: 0 } }))
            .rejects.toMatchObject({ code: 'unavailable', message: expect.stringContaining('不支持图生图') });
    });
});

describe('出图设置', () => {
    it('尺寸取 64 倍数并钳制，端点去尾斜杠，非法通道回落 auto', () => {
        const d = normalizeSettings({ draw: { channel: 'x', width: 1000, height: 99999, nai: { endpoint: 'https://a.b/', steps: 500 } } } as never).draw;
        expect(d).toMatchObject({ channel: 'auto', width: 1024, height: 1216 });
        expect(d.nai.endpoint).toBe('https://a.b');
        expect(d.nai.steps).toBe(23);
    });
});
