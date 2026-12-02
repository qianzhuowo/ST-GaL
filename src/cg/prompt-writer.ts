// 插图提示词：用宿主当前连接的 LLM（generateRaw，ST/tt 均导出）把插图位附近的正文写成英文标签。
import type { Host } from '@/host/context';
import type { SceneState } from '@/stage/script';

export interface CgContext {
    /** 插图位之前的正文（已去标签） */
    before: string;
    /** 插图位之后的正文 */
    after: string;
    scene: SceneState;
    /** 在场角色（名 → 当时表情） */
    cast: Array<{ name: string; mood: string }>;
}

const SYSTEM = [
    'You write image-generation prompts for anime-style illustrations (NovelAI / Danbooru tags).',
    'Output ONE line of comma-separated English tags only: subject count (e.g. 1girl, 2girls), characters\' appearance and expressions,',
    'action and pose, camera framing, location, time of day, lighting, weather.',
    'No sentences, no explanations, no quotes, no markdown. Do not invent characters not present. At most 60 tags.',
].join(' ');

const CONTEXT_CHARS = 1200;

export function buildCgRequest(ctx: CgContext): string {
    const before = ctx.before.slice(-CONTEXT_CHARS);
    const after = ctx.after.slice(0, 400);
    const scene = [ctx.scene.location, ctx.scene.time, ctx.scene.weather].filter(Boolean).join(' / ');
    const cast = ctx.cast.map((c) => (c.mood ? `${c.name}（${c.mood}）` : c.name)).join('、');
    return [
        scene && `场景：${scene}`,
        cast && `在场角色：${cast}`,
        `插图位置之前的剧情：\n${before || '（无）'}`,
        after && `插图位置之后的剧情：\n${after}`,
        '请为【插图位置】这一刻的画面写出标签。',
    ].filter(Boolean).join('\n\n');
}

/** 纯函数：清洗模型输出 → 单行标签串 */
export function parseCgPrompt(raw: string): string {
    let text = String(raw ?? '').replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/```[a-z]*\n?|```/gi, '').trim();
    const line = text.split(/\r?\n/).map((l) => l.trim()).find((l) => l.includes(',')) ?? text.split(/\r?\n/)[0] ?? '';
    text = line.replace(/^(prompt|tags)\s*[:：]\s*/i, '').replace(/^["'“”]+|["'“”]+$/g, '');
    const tags = text.split(/[,，]/).map((t) => t.trim()).filter(Boolean);
    return [...new Set(tags)].slice(0, 60).join(', ');
}

export async function writeCgPrompt(host: Host, ctx: CgContext): Promise<string> {
    const st = host.ctx() as Record<string, any>;
    if (typeof st.generateRaw !== 'function') throw new Error('宿主不支持 generateRaw');
    const raw = await st.generateRaw({ systemPrompt: SYSTEM, prompt: buildCgRequest(ctx), responseLength: 300 });
    const prompt = parseCgPrompt(String(raw ?? ''));
    if (!prompt) throw new Error('模型没有写出可用的插图标签');
    return prompt;
}
