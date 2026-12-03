// 可选模块「场景 BGM」的纯函数：按游标位置选曲、注入说明、关键词解析。
import type { Step } from '@/stage/script';

export const BGM_PROMPT_KEY = 'ST-GaL-bgm';
/** [igs-bgm:停] 之类：停止播放 */
const STOP_WORDS = new Set(['停', '停止', 'stop', 'none', '无', '静音']);

export interface TrackInfo {
    id: string;
    name: string;
    keywords: readonly string[];
}

const norm = (s: string) => s.trim().toLowerCase();

/** 把「教室, 放学后，雨」这类输入拆成关键词（去空、去重） */
export function parseKeywords(text: string): string[] {
    return [...new Set(String(text ?? '').split(/[,，、;；\s]+/).map((k) => k.trim()).filter(Boolean))].slice(0, 30);
}

/** 文件名去掉扩展名作曲名 */
export function trackNameOf(fileName: string): string {
    return String(fileName ?? '').replace(/\.[a-z0-9]{2,5}$/i, '').trim() || '未命名曲目';
}

function byName(tracks: readonly TrackInfo[], name: string): TrackInfo | null {
    const n = norm(name);
    return tracks.find((t) => norm(t.name) === n) ?? tracks.find((t) => t.keywords.some((k) => norm(k) === n)) ?? null;
}

/** 场景打分：地点命中 3 分，时段、天气各 1 分（每项只计一次）；地点与关键词互相包含都算命中 */
export function scoreTrack(track: TrackInfo, scene: { location: string; time: string; weather: string }): number {
    const words = [track.name, ...track.keywords].map(norm).filter(Boolean);
    const hit = (field: string) => {
        const f = norm(field);
        return Boolean(f) && words.some((k) => f.includes(k) || k.includes(f));
    };
    return (hit(scene.location) ? 3 : 0) + (hit(scene.time) ? 1 : 0) + (hit(scene.weather) ? 1 : 0);
}

/**
 * 游标位置该放哪首（返回曲目 id；null = 不放）：
 * - [igs-bgm:曲名] 指定后一直生效，直到地点变化或再次指定；写「停」则停止；
 * - 没有指定时按当前场景打分，取最高分（同分取先导入的）；没有命中就不放。
 */
export function pickTrack(steps: readonly Step[], index: number, tracks: readonly TrackInfo[]): string | null {
    let explicit: string | null = null;
    const scene = { location: '', time: '', weather: '' };
    const end = Math.min(index, steps.length - 1);
    for (let i = 0; i <= end; i++) {
        const e = steps[i]?.event;
        if (!e) continue;
        if (e.kind === 'scene') {
            if (e.location && e.location !== scene.location) explicit = null;
            scene.location = e.location || scene.location;
            scene.time = e.time || scene.time;
            scene.weather = e.weather || scene.weather;
        } else if (e.kind === 'bgm') {
            explicit = e.track;
        }
    }
    if (explicit !== null) {
        if (STOP_WORDS.has(norm(explicit))) return null;
        const hit = byName(tracks, explicit);
        if (hit) return hit.id;
    }
    let best: TrackInfo | null = null;
    let bestScore = 0;
    for (const t of tracks) {
        const s = scoreTrack(t, scene);
        if (s > bestScore) {
            best = t;
            bestScore = s;
        }
    }
    return best?.id ?? null;
}

/** 注入说明：只有导入了曲目时才注入，列出曲名（最多 40 首） */
export function buildBgmPrompt(tracks: readonly TrackInfo[]): string {
    if (!tracks.length) return '';
    return [
        '【BGM】需要换背景音乐时，在正文中写 [igs-bgm:曲名]；写 [igs-bgm:停] 停止。不写时按场景自动选曲。',
        '可用曲目：' + tracks.slice(0, 40).map((t) => t.name).join('、'),
    ].join('\n');
}
