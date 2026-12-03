// NovelAI 兼容端点通道（官方 image.novelai.net 或兼容代理，如 NAI 兼容代理）。
// POST {endpoint}/ai/generate-image，Bearer 鉴权；响应为 STORE zip（image_0.png），部分代理直接回 PNG。
// 浏览器直连要求端点开放 CORS；不开放时 ST 走 stgal-server 插件转发（M8），tt 目前无转发路径。
import { unzipStore, isZip } from '@/assets/zip';
import { DrawError, type DrawChannel, type DrawRequest } from '@/draw/types';

export interface NaiSettings {
    endpoint: string;
    key: string;
    model: string;
    steps: number;
    scale: number;
    sampler: string;
    noiseSchedule: string;
}

export function defaultNaiSettings(): NaiSettings {
    return {
        endpoint: 'https://image.novelai.net',
        key: '',
        model: 'nai-diffusion-4-5-full',
        steps: 23,
        scale: 5,
        sampler: 'k_euler_ancestral',
        noiseSchedule: 'karras',
    };
}

/** 发请求的函数（直连 fetch；M8 换成 stgal-server 转发） */
export type NaiTransport = (url: string, init: { headers: Record<string, string>; body: string; signal?: AbortSignal }) => Promise<Response>;

export const directTransport: NaiTransport = (url, init) =>
    fetch(url, { method: 'POST', headers: init.headers, body: init.body, signal: init.signal });

const isV4 = (model: string) => /nai-diffusion-4/.test(model);

/** 纯函数：构造 generate-image 请求体（V4/V4.5 带 v4_prompt 结构，V3 用旧字段）。
 * 传入 imageBase64 时为图生图：action=img2img，底图尺寸须与 width/height 一致。 */
export function buildNaiPayload(settings: NaiSettings, req: DrawRequest & { seed: number }, imageBase64?: string): Record<string, unknown> {
    const negative = req.negativePrompt ?? '';
    const parameters: Record<string, unknown> = {
        params_version: 3,
        width: req.width,
        height: req.height,
        scale: settings.scale,
        sampler: settings.sampler,
        steps: settings.steps,
        n_samples: 1,
        seed: req.seed,
        ucPreset: 0,
        qualityToggle: true,
        noise_schedule: settings.noiseSchedule,
        negative_prompt: negative,
    };
    if (isV4(settings.model)) {
        const chars = req.characterPrompts ?? [];
        const useCoords = chars.some((c) => c.center);
        parameters.v4_prompt = {
            caption: {
                base_caption: req.prompt,
                char_captions: chars.map((c) => ({ char_caption: c.prompt, centers: [c.center ?? { x: 0.5, y: 0.5 }] })),
            },
            use_coords: useCoords,
            use_order: true,
        };
        parameters.v4_negative_prompt = {
            caption: {
                base_caption: negative,
                char_captions: chars.map((c) => ({ char_caption: c.uc ?? '', centers: [c.center ?? { x: 0.5, y: 0.5 }] })),
            },
            legacy_uc: false,
        };
    }
    if (imageBase64 && req.baseImage) {
        parameters.image = imageBase64;
        parameters.strength = clamp(req.baseImage.strength, 0.01, 1);
        parameters.noise = clamp(req.baseImage.noise, 0, 1);
        parameters.extra_noise_seed = req.seed;
        return { input: req.prompt, model: settings.model, action: 'img2img', parameters };
    }
    return { input: req.prompt, model: settings.model, action: 'generate', parameters };
}

const clamp = (n: number, min: number, max: number) => (Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min);

async function blobToBase64(blob: Blob): Promise<string> {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binary);
}

/** 纯函数：解析响应字节 → 图片 */
export function parseNaiImage(bytes: Uint8Array): { mime: string; bytes: Uint8Array } {
    if (isZip(bytes)) {
        const image = unzipStore(bytes).find((f) => /\.(png|jpe?g|webp)$/i.test(f.name));
        if (!image) throw new DrawError('invalid_result', '出图响应的压缩包里没有图片');
        const mime = /\.png$/i.test(image.name) ? 'image/png' : /\.webp$/i.test(image.name) ? 'image/webp' : 'image/jpeg';
        return { mime, bytes: image.bytes };
    }
    if (bytes[0] === 0x89 && bytes[1] === 0x50) return { mime: 'image/png', bytes };
    if (bytes[0] === 0xff && bytes[1] === 0xd8) return { mime: 'image/jpeg', bytes };
    throw new DrawError('invalid_result', '出图响应不是图片');
}

async function errorFrom(response: Response): Promise<DrawError> {
    let detail = '';
    try {
        const text = await response.text();
        try {
            detail = String(JSON.parse(text)?.message ?? text);
        } catch {
            detail = text;
        }
    } catch {
        /* 读不出正文就只报状态码 */
    }
    detail = detail.replace(/\s+/g, ' ').slice(0, 200);
    const code = response.status === 401 || response.status === 403 ? 'auth' : response.status === 402 || response.status === 429 ? 'quota' : 'provider';
    // 410：部分兼容端点（如 NAI 兼容代理）偶发「结果已失效」，重画一次通常就好；不自动重试，避免重复计费
    const hint = response.status === 410 ? '（端点临时没能返回结果，重画一次即可）' : '';
    return new DrawError(code, `NAI 出图失败（HTTP ${response.status}）${detail ? `：${detail}` : ''}${hint}`);
}

export function createNaiChannel(
    getSettings: () => NaiSettings,
    transport: NaiTransport = directTransport,
    /** 额外前置检查（如转发白名单），返回不可用原因 */
    preflight: (settings: NaiSettings) => string | null = () => null,
    /** 连不上时的建议（随宿主与是否已装转发而不同） */
    networkHint: () => string = () => '酒馆里可改用「小白X」通道。',
): DrawChannel {
    return {
        id: 'nai',
        label: 'NovelAI 兼容端点',
        img2img: true,
        async status() {
            const s = getSettings();
            if (!s.endpoint) return { ok: false, reason: '未填写端点地址' };
            if (!s.key) return { ok: false, reason: '未填写密钥' };
            const reason = preflight(s);
            return reason ? { ok: false, reason } : { ok: true };
        },
        async generate(req) {
            const s = getSettings();
            const url = `${s.endpoint.replace(/\/+$/, '')}/ai/generate-image`;
            let response: Response;
            const baseBase64 = req.baseImage ? await blobToBase64(req.baseImage.blob) : undefined;
            try {
                response = await transport(url, {
                    headers: { Authorization: `Bearer ${s.key}`, 'Content-Type': 'application/json' },
                    body: JSON.stringify(buildNaiPayload(s, req, baseBase64)),
                    signal: req.signal,
                });
            } catch (error) {
                if ((error as Error)?.name === 'AbortError') throw new DrawError('aborted', '已取消');
                if (error instanceof DrawError) throw error; // 转发层已给出明确原因
                throw new DrawError('network', `无法连接 ${new URL(url).host}：浏览器直连需要该端点开放跨域（CORS）。${networkHint()}`);
            }
            if (!response.ok) throw await errorFrom(response);
            const image = parseNaiImage(new Uint8Array(await response.arrayBuffer()));
            return new Blob([image.bytes as BlobPart], { type: image.mime });
        },
    };
}
