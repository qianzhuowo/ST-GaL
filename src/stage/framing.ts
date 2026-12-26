import type { SpriteProbe } from '@/ui/sprite-probe';
import type { SpriteHead } from '@/stage/sprite-direction';

export type Region = { x: number; y: number; w: number; h: number };
const shots = ['auto', 'full', 'cowboy', 'upper', 'bust', 'close', 'custom'] as const;
export interface AuthorFrame { shot: typeof shots[number]; head?: Region; upper?: Region; start?: Region }
export interface Adjustment { x: number; y: number; zoom: number; fixed: boolean }
export interface PlayerFrame { adv: Adjustment; nvl: Adjustment }
export interface FrameEdges { mode: 'raw' | 'fade' | 'blur'; bottom: number; side: number }
export type FrameMode = 'adv' | 'nvl' | 'compact' | 'head' | 'start';
export const outfitKey = (character: string, outfit: string, slot?: string) =>
    JSON.stringify(slot === undefined ? [character, outfit] : [character, outfit, slot]);
export const playerKey = (pack: string, key: string) => JSON.stringify([pack, key]);

function record(v: unknown): Record<string, unknown> {
    return v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : {};
}
function limit(v: unknown, min: number, max: number, fallback: number) {
    return typeof v === 'number' && Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : fallback;
}
export function normalizeAuthor(value: unknown): AuthorFrame {
    const src = record(value);
    const result: AuthorFrame = { shot: shots.find(s => s === src.shot) ?? 'auto' };
    for (const key of ['head', 'upper', 'start'] as const) {
        const r = record(src[key]);
        const x = limit(r.x, 0, 1, 1), y = limit(r.y, 0, 1, 1);
        const w = limit(r.w, 0, 1 - x, 0), h = limit(r.h, 0, 1 - y, 0);
        if (w >= .01 && h >= .01) result[key] = { x, y, w, h };
    }
    return result;
}
export function frameMap<T>(raw: unknown, normalize: (v: unknown) => T): Record<string, T> {
    return Object.fromEntries(Object.entries(record(raw)).filter(([k]) => k.startsWith('[')).map(([k, v]) => [k, normalize(v)]));
}
export function normalizePlayer(value?: unknown): PlayerFrame {
    const adjust = (raw: unknown) => {
        const v = record(raw);
        return { x: limit(v.x, -50, 50, 0), y: limit(v.y, -50, 50, 0), zoom: limit(v.zoom, 50, 200, 100), fixed: v.fixed === true };
    };
    const src = record(value);
    return { adv: adjust(src.adv), nvl: adjust(src.nvl) };
}
export function normalizeEdges(value?: unknown): FrameEdges {
    const v = record(value);
    return { mode: v.mode === 'blur' || v.mode === 'raw' ? v.mode : 'fade', bottom: limit(v.bottom, 0, 35, 9), side: limit(v.side, 0, 20, 4) };
}
export function frameHead(author: AuthorFrame | undefined, probe: SpriteProbe | null): SpriteHead | null {
    const r = author?.head;
    return r ? { x: r.x + r.w / 2, top: r.y, w: r.w } : probe?.head ?? null;
}

/** 单一镜头计算。尺寸相对槽位，位移锚点相对原图；动作继续单独用 transform。 */
export function frameStyle(probe: SpriteProbe | null, author: AuthorFrame | undefined, player: PlayerFrame | undefined,
    edges: FrameEdges, mode: FrameMode, plantFeet = true): Record<string, string> {
    const detail = mode === 'head' || mode === 'start';
    const adjust = detail ? undefined : player?.[mode === 'adv' ? 'adv' : 'nvl'];
    const zoom = (adjust?.zoom ?? 100) / 100;
    const style: Record<string, string> = {
        '--frame-left': `${50 + (adjust?.x ?? 0)}%`, '--frame-shift': `${adjust?.y ?? 0}%`,
        '--frame-height': `${100 * zoom}%`, '--frame-max-width': `${100 * zoom}%`,
        '--frame-y': `${plantFeet && !adjust?.fixed ? (probe?.feet ?? 0) * 100 : 0}%`,
        '--frame-side': `${edges.mode === 'raw' || detail ? 0 : edges.side}%`,
        '--frame-bottom': `${edges.mode === 'raw' || detail ? 0 : edges.bottom}%`,
        '--frame-blur': edges.mode === 'blur' && !detail ? 'blur(5px)' : 'none',
    };
    if (adjust?.fixed || !probe?.aspect) return style;
    const head = frameHead(author, probe);
    const box = mode === 'compact' ? author?.upper : mode === 'start' ? author?.start : mode === 'head' ? author?.head : undefined;
    if (!box && !head) return style;
    const top = head?.top ?? 0;
    const body = 1 - top - (plantFeet ? probe.feet : 0);
    if (body <= 0) return style;
    let span = body;
    const shot = author?.shot ?? 'auto';
    if (mode === 'compact' && ['auto', 'cowboy', 'full'].includes(shot)) {
        const ratio = shot === 'full' ? .46 : .64;
        span = Math.min(body, Math.max(body * ratio, 1.8 * (head?.w ?? 0) / probe.aspect));
    } else if (mode === 'nvl' && shot === 'full') span *= .76;
    if (detail && !box && head) span = Math.min(body, head.w * 1.35 / probe.aspect);
    const anchor = box ? box.x + box.w / 2 : head!.x;
    const y = box?.y ?? (mode === 'start' ? top + (body - span) / 2 : top);
    const width = box?.w ?? head!.w;
    const pad = mode === 'adv' ? 0 : 6;
    return Object.assign(style, {
        '--frame-top': `${pad + (adjust?.y ?? 0)}%`, '--frame-anchor': `${-100 * anchor}%`, '--frame-y': `${-100 * y}%`,
        '--frame-height': `${(100 - pad) * zoom / (box?.h ?? span)}%`, '--frame-max-width': 'none',
        '--frame-limit': `${88 * zoom * probe.aspect / width}cqw`,
    });
}
