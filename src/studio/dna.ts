// 立绘 DNA：同一角色的所有差分共享「外观标签 + 构图 + 种子 + 尺寸」，只换表情标签。
// 这是 M7/K4 共用的一致性机制的第一层（固定种子换词）；脸部局部重绘留给支持 img2img 的通道。
import { DEFAULT_MOOD_GROUPS } from '@/assets/mood-groups';

export interface SpriteDna {
    /** 演出里用的角色名（[igs-char:名|…]） */
    name: string;
    /** 固定外观标签：发色/瞳色/发型/服装/体型等 */
    appearance: string;
    outfit?: string;
    clothing?: string;
    negativePrompt: string;
    seed: number;
    width: number;
    height: number;
}

/** 表情槽 → 英文表情标签（槽名与情绪组一致，演出层可直接匹配） */
export const MOOD_TAGS: Record<string, string> = {
    平和: 'calm, light smile, closed mouth',
    喜悦: 'smile, happy, open mouth',
    愤怒: 'angry, frown, clenched teeth, v-shaped eyebrows',
    悲伤: 'sad, frown, downcast eyes, teary eyes',
    惊讶: 'surprised, wide-eyed, open mouth',
    害羞: 'blush, embarrassed, shy smile, looking away',
    紧张: 'nervous, sweat, worried smile',
    思考: 'thinking, hand on own chin, looking up',
    爱恋: 'blush, gentle smile, half-closed eyes, loving gaze',
    嫌弃: 'disgust, frown, looking down on viewer',
    得意: 'smug, grin, hand on own hip',
    冷淡: 'expressionless, half-closed eyes, cold stare',
    大笑: 'laughing, closed eyes, open mouth, teeth',
    哭泣: 'crying, tears, streaming tears, open mouth',
    不满: 'pout, annoyed, puffed cheeks',
    无奈: 'wry smile, sweatdrop, raised eyebrows',
    心虚: 'nervous smile, looking away, sweat',
    委屈: 'pout, teary eyes, sad',
    怀疑: 'suspicious, narrowed eyes, raised eyebrow',
    动情: 'blush, half-closed eyes, parted lips',
    害怕: 'scared, trembling, teary eyes, open mouth',
    兴奋: 'excited, sparkling eyes, open mouth smile',
    担忧: 'worried, furrowed brow, closed mouth',
    坚定: 'determined, serious, closed mouth',
    调皮: 'mischievous smile, one eye closed, tongue out',
    默认: 'expressionless, closed mouth',
};

export const MOOD_LABELS = DEFAULT_MOOD_GROUPS.map((g) => g.label).filter((l) => l in MOOD_TAGS);
/** 首次打开时勾选的常用表情 */
export const DEFAULT_MOODS = ['平和', '喜悦', '害羞', '愤怒', '悲伤', '惊讶', '思考', '默认'];

/** 统一构图：全部差分站位、取景一致，背景纯白便于抠图 */
const COMPOSITION = 'solo, standing, cowboy shot, looking at viewer, simple background, white background';

const splitTags = (s: string) => s.split(/[,，\n]/).map((t) => t.trim()).filter(Boolean);

export function buildSpritePrompt(dna: SpriteDna, mood: string): string {
    const tags = [...splitTags(dna.appearance), ...splitTags(dna.clothing ?? ''), ...splitTags(MOOD_TAGS[mood] ?? mood), ...splitTags(COMPOSITION)];
    return [...new Set(tags)].join(', ');
}

/** 差分轮换种子：同表情重画时只在该槽偏移，其余槽仍用 DNA 种子 */
export function variantSeed(base: number, attempt: number): number {
    return attempt <= 0 ? base : (base + attempt * 7919) % 4294967295;
}

export function defaultDna(name = ''): SpriteDna {
    return {
        name,
        outfit: '', clothing: '',
        appearance: '1girl, ',
        negativePrompt: 'lowres, bad anatomy, bad hands, text, watermark, multiple views, cropped',
        seed: Math.floor(Math.random() * 4294967295),
        width: 832,
        height: 1216,
    };
}

export function normalizeDna(raw: unknown): SpriteDna | null {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : null;
    const name = typeof src?.name === 'string' ? src.name.trim() : '';
    if (!src || !name) return null;
    const base = defaultDna(name);
    const int = (v: unknown, d: number, min: number, max: number) => {
        const n = Math.round(Number(v));
        return Number.isFinite(n) && n >= min && n <= max ? n : d;
    };
    const size = (v: unknown, d: number) => {
        const n = Math.round(Number(v) / 64) * 64;
        return n >= 256 && n <= 2048 ? n : d;
    };
    return {
        name,
        outfit: typeof src.outfit === 'string' ? src.outfit.trim() : '',
        clothing: typeof src.clothing === 'string' ? src.clothing.trim().slice(0, 2000) : '',
        appearance: typeof src.appearance === 'string' ? src.appearance.slice(0, 4000) : base.appearance,
        negativePrompt: typeof src.negativePrompt === 'string' ? src.negativePrompt.slice(0, 2000) : base.negativePrompt,
        seed: int(src.seed, base.seed, 0, 4294967295),
        width: size(src.width, 832),
        height: size(src.height, 1216),
    };
}
