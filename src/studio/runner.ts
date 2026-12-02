// 立绘生产：DNA + 表情 → 出图（固定种子）→ 可选抠图。不入生成图库：成品直接写进图包。
import type { StGalSettings } from '@/host/settings';
import { drawImage } from '@/draw/runtime';
import { buildSpritePrompt, variantSeed, type SpriteDna } from '@/studio/dna';
import { cutoutBlob, type CutoutOptions } from '@/studio/cutout';

export interface SpriteResult {
    blob: Blob;
    seed: number;
    prompt: string;
    channel: string;
}

export async function drawSprite(
    settings: StGalSettings,
    dna: SpriteDna,
    mood: string,
    attempt: number,
    cutout: CutoutOptions | null,
    signal?: AbortSignal,
): Promise<SpriteResult> {
    const prompt = buildSpritePrompt(dna, mood);
    const result = await drawImage(settings, {
        prompt,
        negativePrompt: dna.negativePrompt,
        width: dna.width,
        height: dna.height,
        seed: variantSeed(dna.seed, attempt),
        signal,
    });
    const blob = cutout ? await cutoutBlob(result.blob, cutout) : result.blob;
    return { blob, seed: result.seed, prompt, channel: result.channel };
}
