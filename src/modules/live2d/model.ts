// 可选模块 7「Live2D 立绘」的纯函数：设置规范化、表情 → 表情/动作查找、本地模型 zip 校验。
// 只支持 Cubism 3/4/5（model3.json + moc3 + 贴图），只认用户导入的本地 zip，不认远程地址。
import { moodFallbackChain, resolveGroup, type LabelGroup } from '@/assets/mood-groups';

export interface Live2dAction {
    expression?: string;
    motion?: string;
    index?: number;
}

export interface Live2dBinding {
    modelId: string;
    /** 表情词（或情绪组名、*、默认）→ 动作 */
    moods: Record<string, Live2dAction>;
    /** 模型高度占舞台高度的百分比 */
    scale: number;
    /** 水平、垂直位置（0–100） */
    posX: number;
    posY: number;
}

export interface Live2dRuntime {
    pixi: string;
    core: string;
    display: string;
}

export interface Live2dSettings {
    runtime: Live2dRuntime;
    /** 角色名 → 绑定 */
    bindings: Record<string, Live2dBinding>;
}

// pixi.js 与 pixi-live2d-display 为 MIT；Cubism Core 不允许再分发，只能从官方地址或用户自备地址加载
export const DEFAULT_RUNTIME: Live2dRuntime = {
    pixi: 'https://cdn.jsdelivr.net/npm/pixi.js@6.5.10/dist/browser/pixi.min.js',
    core: 'https://cubism.live2d.com/sdk-web/cubismcore/live2dcubismcore.min.js',
    display: 'https://cdn.jsdelivr.net/npm/pixi-live2d-display@0.4.0/dist/cubism4.min.js',
};

export const FILE_LIMIT = 64 * 1024 * 1024;
export const TOTAL_LIMIT = 256 * 1024 * 1024;

const num = (v: unknown, fallback: number, min: number, max: number) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : fallback;
};
const url = (v: unknown, fallback: string) => {
    const s = String(v ?? '').trim();
    return /^https?:\/\//i.test(s) ? s : fallback;
};

function normalizeAction(raw: unknown): Live2dAction | null {
    if (!raw || typeof raw !== 'object') return null;
    const src = raw as Record<string, unknown>;
    const action: Live2dAction = {};
    if (typeof src.expression === 'string' && src.expression.trim()) action.expression = src.expression.trim().slice(0, 64);
    if (typeof src.motion === 'string' && src.motion.trim()) {
        action.motion = src.motion.trim().slice(0, 64);
        action.index = num(src.index, 0, 0, 999);
    }
    return action.expression || action.motion ? action : null;
}

export function normalizeLive2dSettings(raw: unknown): Live2dSettings {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, any>) : {};
    const rt = src.runtime && typeof src.runtime === 'object' ? src.runtime : {};
    const bindings: Record<string, Live2dBinding> = {};
    if (src.bindings && typeof src.bindings === 'object') {
        for (const [name, b] of Object.entries(src.bindings as Record<string, any>)) {
            if (!name || typeof b?.modelId !== 'string' || !b.modelId) continue;
            const moods: Record<string, Live2dAction> = {};
            if (b.moods && typeof b.moods === 'object') {
                for (const [mood, a] of Object.entries(b.moods as Record<string, unknown>)) {
                    const action = normalizeAction(a);
                    if (mood && action) moods[mood.slice(0, 24)] = action;
                }
            }
            bindings[name] = { modelId: b.modelId, moods, scale: num(b.scale, 100, 20, 300), posX: num(b.posX, 50, 0, 100), posY: num(b.posY, 100, 0, 100) };
        }
    }
    return {
        runtime: { pixi: url(rt.pixi, DEFAULT_RUNTIME.pixi), core: url(rt.core, DEFAULT_RUNTIME.core), display: url(rt.display, DEFAULT_RUNTIME.display) },
        bindings,
    };
}

/** 面板文本：一行一条，「表情=expression:名」「表情=motion:组:序号」，可同时写「表情=expression:名,motion:组:序号」 */
export function parseMoodsText(text: string): Record<string, Live2dAction> {
    const moods: Record<string, Live2dAction> = {};
    for (const line of String(text ?? '').split(/\n/)) {
        const eq = line.search(/[=＝]/);
        if (eq <= 0) continue;
        const mood = line.slice(0, eq).trim();
        const raw: Record<string, unknown> = {};
        for (const part of line.slice(eq + 1).split(/[,，]/)) {
            const [kind = '', name = '', index = ''] = part.split(/[:：]/).map((s) => s.trim());
            if (/^(expression|exp|表情)$/i.test(kind)) raw.expression = name;
            else if (/^(motion|动作)$/i.test(kind)) Object.assign(raw, { motion: name, index });
        }
        const action = normalizeAction(raw);
        if (mood && action) moods[mood] = action;
    }
    return moods;
}

export function moodsText(moods: Record<string, Live2dAction>): string {
    return Object.entries(moods).map(([mood, a]) => `${mood}=${[
        a.expression ? `expression:${a.expression}` : '',
        a.motion ? `motion:${a.motion}:${a.index ?? 0}` : '',
    ].filter(Boolean).join(',')}`).join('\n');
}

/** 查找顺序：精确表情 → 情绪组 → 组的上级 → * → 默认；都没有时返回空动作（模型保持默认姿态） */
export function resolveAction(binding: Live2dBinding, mood: string, groups: readonly LabelGroup[]): Live2dAction {
    const m = binding.moods;
    if (mood && m[mood]) return m[mood]!;
    const group = mood ? resolveGroup(mood, groups) : null;
    if (group && m[group]) return m[group]!;
    for (const parent of moodFallbackChain(group)) if (m[parent]) return m[parent]!;
    return m['*'] ?? m['默认'] ?? {};
}

/** 包内路径规范化：统一斜杠、去掉 ./，拒绝绝对路径和 .. */
export function safePath(path: string): string | null {
    const p = String(path ?? '').replace(/\\/g, '/').replace(/^\.\//, '');
    if (!p || p.startsWith('/') || /^[a-z]:/i.test(p)) return null;
    const parts: string[] = [];
    for (const seg of p.split('/')) {
        if (!seg || seg === '.') continue;
        if (seg === '..') return null;
        parts.push(seg);
    }
    return parts.join('/');
}

const dirOf = (path: string) => (path.includes('/') ? path.slice(0, path.lastIndexOf('/') + 1) : '');

/** model3.json 引用的全部文件（相对包根目录） */
export function referencedFiles(entry: string, definition: unknown): string[] {
    const refs = (definition as { FileReferences?: Record<string, any> } | null)?.FileReferences;
    if (!refs || typeof refs.Moc !== 'string') return [];
    const base = dirOf(entry);
    const list: string[] = [refs.Moc];
    for (const key of ['Physics', 'Pose', 'UserData', 'DisplayInfo']) if (typeof refs[key] === 'string') list.push(refs[key]);
    for (const t of Array.isArray(refs.Textures) ? refs.Textures : []) if (typeof t === 'string') list.push(t);
    for (const e of Array.isArray(refs.Expressions) ? refs.Expressions : []) if (typeof e?.File === 'string') list.push(e.File);
    for (const group of Object.values(refs.Motions ?? {})) {
        for (const m of Array.isArray(group) ? group : []) {
            if (typeof m?.File === 'string') list.push(m.File);
            if (typeof m?.Sound === 'string') list.push(m.Sound);
        }
    }
    return [...new Set(list.map((p) => safePath(base + String(p).replace(/\\/g, '/'))).filter((p): p is string => Boolean(p)))];
}

export interface Live2dCheck {
    entry: string;
    files: Record<string, Uint8Array>;
    bytes: number;
    expressions: string[];
    motions: string[];
}

/** 校验解压后的模型包：路径安全、大小上限、找到 model3.json、引用的文件齐全。只保留被引用的文件 */
export function checkLive2dPackage(entries: ReadonlyArray<{ name: string; bytes: Uint8Array }>): Live2dCheck {
    const all = new Map<string, Uint8Array>();
    let total = 0;
    for (const e of entries) {
        if (e.name.endsWith('/')) continue;
        const path = safePath(e.name);
        if (!path) throw new Error(`包内路径不安全：${e.name}`);
        if (e.bytes.byteLength > FILE_LIMIT) throw new Error(`文件超过 ${FILE_LIMIT / 1024 / 1024}MB：${path}`);
        total += e.bytes.byteLength;
        if (total > TOTAL_LIMIT) throw new Error(`模型包超过 ${TOTAL_LIMIT / 1024 / 1024}MB`);
        all.set(path, e.bytes);
    }
    const entry = [...all.keys()].filter((p) => /\.model3\.json$/i.test(p)).sort((a, b) => a.length - b.length)[0];
    if (!entry) {
        if ([...all.keys()].some((p) => /(^|\/)model\.json$/i.test(p) || /\.moc$/i.test(p))) throw new Error('这是 Cubism 2 模型，暂不支持；请使用 Cubism 3 及以上（model3.json + moc3）');
        throw new Error('包里没有 model3.json');
    }
    let definition: any;
    try {
        definition = JSON.parse(new TextDecoder().decode(all.get(entry)!));
    } catch {
        throw new Error(`model3.json 不是合法 JSON：${entry}`);
    }
    const refs = referencedFiles(entry, definition);
    if (!refs.length) throw new Error('model3.json 里没有 FileReferences.Moc');
    const missing = refs.filter((p) => !all.has(p));
    if (missing.length) throw new Error(`缺少模型文件：${missing.slice(0, 5).join('、')}${missing.length > 5 ? ' 等' : ''}`);
    const files: Record<string, Uint8Array> = { [entry]: all.get(entry)! };
    let bytes = files[entry]!.byteLength;
    for (const p of refs) {
        files[p] = all.get(p)!;
        bytes += files[p]!.byteLength;
    }
    const r = definition.FileReferences;
    return {
        entry,
        files,
        bytes,
        expressions: (Array.isArray(r.Expressions) ? r.Expressions : []).map((e: any) => String(e?.Name ?? '')).filter(Boolean),
        motions: Object.keys(r.Motions ?? {}),
    };
}
