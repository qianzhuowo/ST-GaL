// 纵向阅读（P8）的翻批规则：「下一页」一次出一批（最多 perTap 页），批不跨楼、不跨换场景，
// CG / 物品 / 挑战 / 麻将页单独成批。批从楼首起算，所以从哪一页进来都能推出它所在的那一批。
// 规则移植自 qzGaLSystem（原作者授权）：visual/igs-ui/log-reader-model.js:143-164（nextBatchEnd / batchStartsUpTo）。
import type { StageEvent } from '@/stage/events';
import { isVisibleStep, nextVisibleIndex, prevVisibleIndex, sceneAt, type SceneState, type Step } from '@/stage/script';

export const PER_TAP_MIN = 1;
export const PER_TAP_MAX = 5;
/** 默认每次出 4 页（旧版 log-reader-settings.js:79） */
export const PER_TAP_DEFAULT = 4;

export function normalizePerTap(raw: unknown): number {
    const n = Math.round(Number(raw));
    return Number.isFinite(n) && n >= PER_TAP_MIN && n <= PER_TAP_MAX ? n : PER_TAP_DEFAULT;
}

/** 底纱高度（占画面高）与浓度（整层不透明度）共用的档位：50%～100%，每档 5%（旧版 log-reader-settings.js:21 LOG_PERCENTS） */
export const LOG_PERCENTS = Object.freeze([50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]);
export const VEIL_DEFAULT = 85;
export const DENSITY_DEFAULT = 100;

export function normalizePercent(raw: unknown, fallback: number): number {
    const n = Number(raw);
    return LOG_PERCENTS.includes(n) ? n : fallback;
}

/** 窄屏：舞台宽 ≤ 640（旧版 log-reader-model.js:9 LOG_NARROW_WIDTH；这里量的是舞台，同皮肤的 @container 规则） */
export const LOG_NARROW_WIDTH = 640;

/** 窄屏自动纵向（旧版 logReader.on + isLogReaderActive）：开关开着且舞台窄时用纵向，否则是用户选的布局。舞台还没量过（宽 0）不算窄 */
export function autoLogActive(autoLog: boolean, stageWidth: number): boolean {
    return autoLog && stageWidth > 0 && stageWidth <= LOG_NARROW_WIDTH;
}

/** 单独成批的页：在列表里是一张卡片 */
const SOLO_KINDS: ReadonlySet<StageEvent['kind']> = new Set(['image', 'item', 'challenge', 'mahjong']);
export function isSoloStep(step: Step): boolean {
    return SOLO_KINDS.has(step.event.kind);
}

/** 场景事件是否换了场（地点或时间写了且和之前不同）；分隔线与收批共用这一个判断 */
export function sceneChanged(scene: SceneState, event: StageEvent): boolean {
    return event.kind === 'scene' && Boolean((event.location && event.location !== scene.location) || (event.time && event.time !== scene.time));
}

/** 从 from（一批的第一页）起，这一批的最后一页 */
export function batchEnd(steps: readonly Step[], from: number, per: number): number {
    const first = steps[from];
    if (!first) return -1;
    if (isSoloStep(first)) return from;
    let scene = sceneAt(steps, from);
    let last = from;
    let n = 1;
    for (let i = from + 1; i < steps.length && n < per; i++) {
        const step = steps[i]!;
        if (step.floor !== first.floor) break;
        const event = step.event;
        if (event.kind === 'scene') {
            if (sceneChanged(scene, event)) break;
            scene = sceneAt(steps, i);
            continue;
        }
        if (!isVisibleStep(step)) continue;
        if (isSoloStep(step)) break;
        last = i;
        n++;
    }
    return last;
}

/** index 所在那一批的第一页（从本楼第一页起逐批推） */
export function batchStartOf(steps: readonly Step[], index: number, per: number): number {
    const step = steps[index];
    if (!step) return -1;
    let start = index;
    for (let i = prevVisibleIndex(steps, index); i >= 0 && steps[i]!.floor === step.floor; i = prevVisibleIndex(steps, i)) start = i;
    for (;;) {
        const end = batchEnd(steps, start, per);
        if (end >= index) return start;
        const next = nextVisibleIndex(steps, end);
        if (next < 0) return start;
        start = next;
    }
}

/** 「下一页」的落点：批从楼首起算，游标在批中间（点旧行、跳楼、从别的布局切过来）先补完这一批，
 *  已在批末则到下一批的最后一页；没有了为 -1。和「当前这一批」（batchStartOf）是同一种分批 */
export function nextBatchTarget(steps: readonly Step[], cursor: number, per: number): number {
    const here = steps[cursor];
    if (here && isVisibleStep(here)) {
        const end = batchEnd(steps, batchStartOf(steps, cursor, per), per);
        if (end > cursor) return end;
    }
    const from = nextVisibleIndex(steps, cursor);
    return from < 0 ? -1 : batchEnd(steps, from, per);
}

/** 「上一页」的落点：上一批的最后一页（可能在上一楼）；没有了为 -1 */
export function prevBatchTarget(steps: readonly Step[], cursor: number, per: number): number {
    const start = batchStartOf(steps, cursor, per);
    return start < 0 ? -1 : prevVisibleIndex(steps, start);
}

/** 纵向列表的一行 */
export interface LogRow {
    step: Step;
    /** 行前的换场分隔线文字（「放学后 · 天台」），没有为空 */
    scene: string;
    /** 同一人接着说（中间没有分隔线、不跨楼）：不再画头像与名字 */
    cont: boolean;
}

function speakerOf(step: Step): string {
    const e = step.event;
    return e.kind === 'say' || e.kind === 'thought' ? e.character : '';
}

/**
 * 纵向列表里的行：游标之前（含）的可见页 + 读过的页（跳回去时后面读过的行不消失，没读过的不剧透）。
 * 地点或时间变了时在行前插分隔线（旧版 log-reader-model.js:51-59：换了的时间 + 地点），第一行前不插。
 */
export function logRows(steps: readonly Step[], cursor: number, isRead: (step: Step) => boolean): LogRow[] {
    const rows: LogRow[] = [];
    let scene = { location: '', time: '', weather: '' };
    let pending = '';
    for (const step of steps) {
        const e = step.event;
        if (e.kind === 'scene') {
            if (sceneChanged(scene, e)) {
                const time = e.time && e.time !== scene.time ? e.time : '';
                pending = [time, e.location || scene.location].filter(Boolean).join(' · ');
            }
            scene = { location: e.location || scene.location, time: e.time || scene.time, weather: e.weather || scene.weather };
            continue;
        }
        if (!isVisibleStep(step) || (step.index > cursor && !isRead(step))) continue;
        const prev = rows[rows.length - 1];
        const label = rows.length ? pending : '';
        const who = speakerOf(step);
        rows.push({ step, scene: label, cont: Boolean(prev && !label && who && prev.step.floor === step.floor && speakerOf(prev.step) === who) });
        pending = '';
    }
    return rows;
}

/** 名字色：按名字稳定取色（同一人每次同色，旧版 log-reader-model.js:167-172） */
export const NAME_HUES = Object.freeze(['#ff8a7a', '#8fb4ff', '#f2b85b', '#7fd1b0', '#d59cff', '#ff9ec7']);
export function nameHue(name: string): string {
    let hash = 0;
    for (const ch of name) hash = (hash * 31 + ch.codePointAt(0)!) >>> 0;
    return NAME_HUES[hash % NAME_HUES.length]!;
}
