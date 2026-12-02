// 出图运行时：全插件唯一的 DrawService 实例 + 「出图并入库」。
// 通道顺序即 auto 优先级：小白X（玩家已配好的服务，ST 上可经其后端转发）→ NAI 兼容端点（需 CORS 或 M8 转发）。
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import { createDrawService, type DrawService } from '@/draw/service';
import { createXiaobaixChannel } from '@/draw/xiaobaix';
import { createNaiChannel } from '@/draw/nai';
import type { DrawChannel, DrawRequest } from '@/draw/types';
import { saveGenerated, type GeneratedImage } from '@/assets/store';

let channels: DrawChannel[] = [];
let service: DrawService | null = null;

export function initDraw(settings: StGalSettings): DrawService {
    channels = [createXiaobaixChannel(), createNaiChannel(() => settings.draw.nai)];
    service = createDrawService(channels, () => settings.draw.channel);
    return service;
}

export function drawChannels(): readonly DrawChannel[] {
    return channels;
}

function requireService(): DrawService {
    if (!service) throw new Error('出图服务未初始化');
    return service;
}

export type DrawInput = Omit<DrawRequest, 'width' | 'height'> & Partial<Pick<DrawRequest, 'width' | 'height'>>;

/** 出一张图并写入生成图库，返回记录 */
export async function generateAndStore(host: Host, settings: StGalSettings, input: DrawInput, options: { chatScoped?: boolean } = {}): Promise<GeneratedImage> {
    const request: DrawRequest = {
        ...input,
        width: input.width ?? settings.draw.width,
        height: input.height ?? settings.draw.height,
    };
    const result = await requireService().generate(request);
    const ctx = host.ctx() as Record<string, any>;
    const chatId = options.chatScoped === false ? '' : String(ctx.getCurrentChatId?.() ?? ctx.chatId ?? '');
    const record: GeneratedImage = {
        id: `gen-${Date.now().toString(36)}-${result.seed.toString(36)}`,
        blob: result.blob,
        prompt: request.prompt,
        negativePrompt: request.negativePrompt ?? '',
        width: request.width,
        height: request.height,
        seed: result.seed,
        channel: result.channel,
        chatId,
        createdAt: Date.now(),
    };
    await saveGenerated(record);
    return record;
}
