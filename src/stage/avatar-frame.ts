// 头像取景（P15，移植自 qzGaLSystem igs-ui/log-reader-model.js:14-28、174-188 logAvatarCrop 与 log-reader-settings.js:26-54）：
// 立绘头颈肩的唯一取景计算。按头位探测（stage/sprite-direction.ts headFromAlpha）自动算一个默认取景，
// 「调整立绘」手调的 x / y / 缩放叠在上面。结果以头像边长为单位（CSS 乘 --stgal-log-avw，宽屏 56、窄舞台 44 都对）。
// 手调存在 settings.reader.adjust，键见 avatarKeys。用到的地方：纵向阅读头像（ui/layouts/LogLayout.vue）。
import { FALLBACK_HEAD, type SpriteHead } from '@/stage/sprite-direction';

/** 手调：x / y 以头像边长为单位，z 是缩放倍率 */
export interface AvatarAdjust { x: number; y: number; z: number }
export type AvatarAdjustMap = Record<string, AvatarAdjust>;

const LIMIT = Object.freeze({ x: 1.5, y: 1.5, zMin: 0.5, zMax: 3 });
/** 头颈肩取景宽度 = 头宽 × 2.3；头位探测会把长发、帽子算进头宽，先封顶 */
const BUST_SPAN = 2.3;
const HEAD_W_MAX = 0.24;
const HEAD_W_MIN = 0.1;
/** 脸中心离头顶约为取景宽度的 0.36 */
const FACE_DROP = 0.36;
/** 探测不到图片比例时当作竖图 1.6 */
const DEFAULT_ASPECT = 1.6;

/**
 * 取景框（以头像边长为单位）。旧版 LOG_AVATAR_BOX 换算到新版 P11 的几何：
 * - 圆角方 / 圆形：图画在头像上，1×1，脸中心离框顶 24/56；
 * - 破框：图画在 .stgal-log-cut 上（宽 1 + 2/7、高 1.5，底边对齐底框），脸中心在底框上沿下 12/56，默认再放大 1.3。
 * left / top 是图层左上角相对头像（底框）左上角的位置，符号落点按头像坐标给。
 */
const BOXES = Object.freeze({
    card: { w: 1, faceY: 24 / 56, zoom: 1, left: 0, top: 0, symY: [0, 0.6] as const },
    break: { w: 1, faceY: 0.5 + 12 / 56, zoom: 1.3, left: -1 / 7, top: -0.5, symY: [-0.5, 0.35] as const },
});
export type AvatarBoxKind = keyof typeof BOXES;

export function boxKindOf(avatarStyle: string): AvatarBoxKind {
    return avatarStyle.startsWith('break') ? 'break' : 'card';
}

export interface AvatarFrame {
    /** 图层的 background-size 宽度与 background-position（图层自身坐标） */
    size: number;
    x: number;
    y: number;
    /** 情绪符号落点（头像坐标）：头顶右侧 / 左侧（靠右的 User 用）、头顶高度 */
    symX: number;
    symXl: number;
    symY: number;
}

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const round = (n: number) => Math.round(n * 1000) / 1000;

/** head：头位探测结果（null 用默认头位）；aspect：原图高宽比（0 / 未知按 1.6） */
export function avatarFrame(head: SpriteHead | null, aspect: number, kind: AvatarBoxKind, adjust: AvatarAdjust | null = null): AvatarFrame {
    const box = BOXES[kind];
    const h = head && head.w > 0 ? head : FALLBACK_HEAD;
    const span = clamp(h.w, HEAD_W_MIN, HEAD_W_MAX) * BUST_SPAN;
    const a = aspect > 0 ? aspect : DEFAULT_ASPECT;
    const z = adjust && adjust.z > 0 ? adjust.z : 1;
    const size = (box.w / span) * z * box.zoom;
    const faceX = h.x * size;
    const faceY = (h.top * a + FACE_DROP * span) * size;
    // 图层坐标：x 以图层左边为原点（破框图层比头像宽 2/7，中心不变）
    const x = -box.left + box.w / 2 - faceX + (adjust?.x ?? 0) * box.w;
    const y = box.faceY - faceY + (adjust?.y ?? 0) * box.w;
    // 头像坐标下的图片原点
    const ox = x + box.left;
    const oy = y + box.top;
    return {
        size: round(size), x: round(x), y: round(y),
        symX: round(clamp(ox + (h.x + h.w * 0.35) * size, 0.5, 1 + 6 / 56)),
        symXl: round(clamp(ox + (h.x - h.w * 0.35) * size, -6 / 56, 0.5)),
        symY: round(clamp(oy + h.top * a * size, box.symY[0], box.symY[1])),
    };
}

/** 夹住一条手调（坏值回 0 / 0 / 1） */
export function clampAdjust(raw: unknown): AvatarAdjust {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    const num = (v: unknown, min: number, max: number, d: number) => {
        const n = Number(v);
        return Number.isFinite(n) ? round(clamp(n, min, max)) : d;
    };
    return { x: num(src.x, -LIMIT.x, LIMIT.x, 0), y: num(src.y, -LIMIT.y, LIMIT.y, 0), z: num(src.z, LIMIT.zMin, LIMIT.zMax, 1) };
}

export function normalizeAdjustMap(raw: unknown): AvatarAdjustMap {
    const out: AvatarAdjustMap = {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    for (const [key, value] of Object.entries(raw)) {
        const name = key.trim().slice(0, 120);
        if (name) out[name] = clampAdjust(value);
    }
    return out;
}

/**
 * 取景键（旧版 reader-host.js:3333-3361、log-reader-layer.js:47-63）：角色身份 `角色` 或 `角色|服装`；
 * 这一行的情绪查到的图和默认立绘不是同一张时，另有组键 `身份::情绪组`（同组情绪共用一个取景）。
 * 找取景：组键 → 身份；编辑时调的是 own（有组键用组键）。
 */
export interface AvatarKeys { identity: string; group: string; own: string }
export function avatarKeys(character: string, outfit: string, moodGroup: string, ownImage: boolean): AvatarKeys {
    const identity = outfit ? `${character}|${outfit}` : character;
    const group = ownImage && moodGroup ? `${identity}::${moodGroup}` : '';
    return { identity, group, own: group || identity };
}

/** 这组键命中的手调与命中的键（重置只去掉这一层）；都没有为 null */
export function findAdjust(map: AvatarAdjustMap, keys: AvatarKeys): { key: string; adjust: AvatarAdjust } | null {
    for (const key of [keys.group, keys.identity]) if (key && Object.hasOwn(map, key)) return { key, adjust: map[key]! };
    return null;
}
