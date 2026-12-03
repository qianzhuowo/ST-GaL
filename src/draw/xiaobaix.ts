// 小白X 绘图通道：经公开接口 window.xiaobaixDraw.generate(request)（LittleWhiteBox docs/user/media-api.md）。
// 用玩家在小白X 里配好的服务与参数；本通道只传提示词、负面词、尺寸、种子、角色提示词。
// 不调用小白X 的 /api/plugins 内部路由（带验签）。
import { DrawError, type DrawChannel } from '@/draw/types';

interface XiaobaixDraw {
    getStatus?: () => { ready?: boolean; enabled?: boolean; provider?: string } | Promise<{ ready?: boolean; enabled?: boolean; provider?: string }>;
    generate: (request: Record<string, unknown>) => Promise<{ images: Blob[] }>;
}

function facade(): XiaobaixDraw | null {
    const draw = (globalThis as any).xiaobaixDraw;
    return draw && typeof draw.generate === 'function' ? (draw as XiaobaixDraw) : null;
}

const CODE_MAP: Record<string, DrawError['code']> = {
    disabled: 'unavailable',
    not_configured: 'unavailable',
    aborted: 'aborted',
    invalid_result: 'invalid_result',
    provider_error: 'provider',
};

export function createXiaobaixChannel(): DrawChannel {
    return {
        id: 'xiaobaix',
        label: '小白X',
        // 公开接口只收文生图参数，不传底图
        img2img: false,
        async status() {
            const draw = facade();
            if (!draw) return { ok: false, reason: '未安装或未启用小白X' };
            const status = await draw.getStatus?.();
            if (status?.enabled === false) return { ok: false, reason: '小白X 画图功能未开启' };
            if (status?.ready === false) return { ok: false, reason: '小白X 画图尚未就绪' };
            return { ok: true };
        },
        async generate(req) {
            const draw = facade();
            if (!draw) throw new DrawError('unavailable', '未安装或未启用小白X');
            const request: Record<string, unknown> = {
                prompt: req.prompt,
                params: { width: req.width, height: req.height, seed: req.seed },
            };
            if (req.negativePrompt !== undefined) request.negativePrompt = req.negativePrompt;
            if (req.characterPrompts?.length) request.characterPrompts = req.characterPrompts;
            if (req.signal) request.signal = req.signal;
            try {
                const { images } = await draw.generate(request);
                const blob = images?.[0];
                if (!(blob instanceof Blob)) throw new DrawError('invalid_result', '小白X 没有返回图片');
                return blob;
            } catch (error) {
                if (error instanceof DrawError) throw error;
                const e = error as { code?: string; message?: string };
                throw new DrawError(CODE_MAP[e.code ?? ''] ?? 'provider', `小白X：${e.message ?? String(error)}`);
            }
        },
    };
}
