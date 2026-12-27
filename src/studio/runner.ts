// 立绘生产：DNA + 表情 → 出图 → 可选抠图。不入生成图库：成品直接写进图包。
// 一致性：先用 DNA 种子画一张底图；其余表情在底图上图生图（只换表情词），脸、发型、服装、构图保持不变。
// 通道不支持图生图时才退回「同种子只换词」，那种方式服装和构图会漂移（2026-12-02 NAI 兼容代理实测）。
import type { StGalSettings } from '@/host/settings';
import { drawImage } from '@/draw/runtime';
import { buildSpritePrompt, variantSeed, type SpriteDna } from '@/studio/dna';
import { cutoutBlob, type CutoutOptions } from '@/studio/cutout';

export interface SpriteResult {
    /** 成品（已按需抠图） */
    blob: Blob;
    /** 抠图前的原图：作为后续差分的底图 */
    raw: Blob;
    seed: number;
    prompt: string;
    channel: string;
}

export interface SpriteBase {
    blob: Blob;
    strength: number;
}

/** 底图与当前 DNA 是否匹配：外观、种子、尺寸任一改动都要重画底图 */
export function dnaKey(dna: SpriteDna): string {
    return JSON.stringify([dna.name, dna.outfit, dna.width, dna.height, dna.seed, dna.appearance.trim(), dna.clothing, dna.negativePrompt.trim()]);
}

export async function drawSprite(
    settings: StGalSettings,
    dna: SpriteDna,
    mood: string,
    attempt: number,
    cutout: CutoutOptions | null,
    signal?: AbortSignal,
    base?: SpriteBase,
): Promise<SpriteResult> {
    const prompt = buildSpritePrompt(dna, mood);
    const result = await drawImage(settings, {
        prompt,
        negativePrompt: dna.negativePrompt,
        width: dna.width,
        height: dna.height,
        seed: variantSeed(dna.seed, attempt),
        baseImage: base ? { blob: base.blob, strength: base.strength, noise: 0 } : undefined,
        signal,
    });
    const blob = cutout ? await cutoutBlob(result.blob, cutout) : result.blob;
    return { blob, raw: result.blob, seed: result.seed, prompt, channel: result.channel };
}
