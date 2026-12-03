// 出图运行时：全插件唯一的 DrawService 实例 + 「出图并入库」。
// 通道顺序即 auto 优先级：小白X（玩家已配好的服务，ST 上可经其后端转发）→ NAI 兼容端点（需 CORS 或 M8 转发）。
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import { createDrawService, pickChannel, type DrawService } from '@/draw/service';
import { createXiaobaixChannel } from '@/draw/xiaobaix';
import { createNaiChannel, directTransport, type NaiTransport } from '@/draw/nai';
import { createServerTransport, probeServer, siteAllowed, type ServerStatus } from '@/draw/server';
import type { DrawChannel, DrawRequest } from '@/draw/types';
import { saveGenerated, type GeneratedImage } from '@/assets/store';

let channels: DrawChannel[] = [];
let service: DrawService | null = null;
/** stgal-server 探测结果（null = 未安装/不可用，此时 NAI 直连） */
let server: ServerStatus | null = null;

export function initDraw(host: Host, settings: StGalSettings): DrawService {
    const forward = createServerTransport(host);
    // 同一个 NAI 通道：装了转发就走转发，否则直连（每次请求时决定，探测完成前后都正确）
    const transport: NaiTransport = (url, init) => (server ? forward : directTransport)(url, init);
    const nai = createNaiChannel(
        () => settings.draw.nai,
        transport,
        (s) => (server && !siteAllowed(server, s.endpoint) ? `${hostOf(s.endpoint)} 未加入 stgal-server 转发白名单` : null),
        () => (host.kind === 'sillytavern' ? '可改用「小白X」通道，或安装 stgal-server 插件转发。' : '酒馆里可改用「小白X」通道。'),
    );
    channels = [createXiaobaixChannel(), nai];
    service = createDrawService(channels, () => settings.draw.channel);
    void refreshServer(host);
    return service;
}

function hostOf(endpoint: string): string {
    try {
        return new URL(endpoint).host;
    } catch {
        return endpoint;
    }
}

export async function refreshServer(host: Host): Promise<ServerStatus | null> {
    server = await probeServer(host);
    return server;
}

export function serverStatus(): ServerStatus | null {
    return server;
}

export function drawChannels(): readonly DrawChannel[] {
    return channels;
}

/** 当前设置下实际会用的通道（界面据此标明立绘差分模式）；都不可用时返回 null */
export async function activeChannel(settings: StGalSettings): Promise<DrawChannel | null> {
    try {
        return await pickChannel(channels, settings.draw.channel);
    } catch {
        return null;
    }
}

function requireService(): DrawService {
    if (!service) throw new Error('出图服务未初始化');
    return service;
}

export type DrawInput = Omit<DrawRequest, 'width' | 'height'> & Partial<Pick<DrawRequest, 'width' | 'height'>>;

/** 只出图不入库（立绘工坊等自行决定归宿的调用方） */
export function drawImage(settings: StGalSettings, input: DrawInput) {
    return requireService().generate({
        ...input,
        width: input.width ?? settings.draw.width,
        height: input.height ?? settings.draw.height,
    });
}

/** 出一张图并写入生成图库，返回记录 */
export async function generateAndStore(host: Host, settings: StGalSettings, input: DrawInput, options: { chatScoped?: boolean } = {}): Promise<GeneratedImage> {
    const result = await drawImage(settings, input);
    const request = { width: input.width ?? settings.draw.width, height: input.height ?? settings.draw.height };
    const ctx = host.ctx() as Record<string, any>;
    const chatId = options.chatScoped === false ? '' : String(ctx.getCurrentChatId?.() ?? ctx.chatId ?? '');
    const record: GeneratedImage = {
        id: `gen-${Date.now().toString(36)}-${result.seed.toString(36)}`,
        blob: result.blob,
        prompt: input.prompt,
        negativePrompt: input.negativePrompt ?? '',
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
