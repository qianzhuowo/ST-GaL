// 绘图通道统一接口。上层（M6 实时 CG / M7 立绘生产）只认 DrawRequest → DrawResult，不关心走哪条通道。
// 种子由调用方或 service 先定好再下发，结果里回带实际种子——一致性重绘（M7）依赖固定种子。

export interface CharacterPrompt {
    prompt: string;
    uc?: string;
    /** 0–1 位置坐标（NAI V4+ 多角色定位） */
    center?: { x: number; y: number };
}

export interface BaseImage {
    /** 底图（PNG，尺寸须与请求一致） */
    blob: Blob;
    /** 0.01–1，越大改得越多 */
    strength: number;
    /** 0–1，叠加噪声 */
    noise: number;
}

export interface DrawRequest {
    prompt: string;
    negativePrompt?: string;
    width: number;
    height: number;
    /** 0–4294967295；省略时由 service 生成随机种子并写回结果 */
    seed?: number;
    characterPrompts?: CharacterPrompt[];
    /** 图生图：只有 img2img=true 的通道接受 */
    baseImage?: BaseImage;
    signal?: AbortSignal;
}

export interface DrawResult {
    blob: Blob;
    seed: number;
    channel: DrawChannelId;
}

export type DrawChannelId = 'xiaobaix' | 'nai';

export interface ChannelStatus {
    ok: boolean;
    /** 不可用原因（给用户看） */
    reason?: string;
}

export interface DrawChannel {
    id: DrawChannelId;
    label: string;
    /** 是否支持图生图（立绘差分一致性依赖它） */
    img2img: boolean;
    status(): Promise<ChannelStatus>;
    generate(request: Required<Pick<DrawRequest, 'seed'>> & DrawRequest): Promise<Blob>;
}

export type DrawErrorCode = 'unavailable' | 'network' | 'auth' | 'quota' | 'provider' | 'invalid_result' | 'aborted';

export class DrawError extends Error {
    constructor(public code: DrawErrorCode, message: string) {
        super(message);
        this.name = 'DrawError';
    }
}

export const MAX_SEED = 4294967295;

export function randomSeed(): number {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0]!;
}
