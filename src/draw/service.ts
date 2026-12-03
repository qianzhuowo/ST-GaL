// 出图服务：选通道 → 定种子 → 串行排队执行 → 结果可选入库。
// 串行：同一时刻只发一单，避免并发撞上游限流/重复计费；排队中的单可取消。
import { DrawError, randomSeed, type DrawChannel, type DrawChannelId, type DrawRequest, type DrawResult } from '@/draw/types';

export type ChannelPreference = 'auto' | DrawChannelId;

/** auto：按列表顺序取第一个可用通道 */
export async function pickChannel(channels: readonly DrawChannel[], preference: ChannelPreference): Promise<DrawChannel> {
    if (preference !== 'auto') {
        const channel = channels.find((c) => c.id === preference);
        if (!channel) throw new DrawError('unavailable', `未知的出图通道：${preference}`);
        const status = await channel.status();
        if (!status.ok) throw new DrawError('unavailable', `${channel.label}不可用：${status.reason ?? '未知原因'}`);
        return channel;
    }
    const reasons: string[] = [];
    for (const channel of channels) {
        const status = await channel.status();
        if (status.ok) return channel;
        reasons.push(`${channel.label}：${status.reason ?? '不可用'}`);
    }
    throw new DrawError('unavailable', `没有可用的出图通道（${reasons.join('；')}）`);
}

export interface DrawService {
    generate(request: DrawRequest): Promise<DrawResult>;
    /** 排队中 + 执行中的单数 */
    pending(): number;
}

export function createDrawService(channels: readonly DrawChannel[], preference: () => ChannelPreference): DrawService {
    let tail: Promise<unknown> = Promise.resolve();
    let count = 0;

    function generate(request: DrawRequest): Promise<DrawResult> {
        count++;
        const run = async (): Promise<DrawResult> => {
            if (request.signal?.aborted) throw new DrawError('aborted', '已取消');
            const channel = await pickChannel(channels, preference());
            if (request.baseImage && !channel.img2img) throw new DrawError('unavailable', `${channel.label}不支持图生图`);
            const seed = request.seed ?? randomSeed();
            const blob = await channel.generate({ ...request, seed });
            return { blob, seed, channel: channel.id };
        };
        const job = tail.then(run, run);
        // 队列尾巴吞掉错误，保证一单失败不卡住后续
        tail = job.catch(() => undefined).finally(() => {
            count--;
        });
        return job;
    }

    return { generate, pending: () => count };
}
