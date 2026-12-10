// 按时段给画面调色（P9，旧版 timeTint）的纯逻辑：时段 / 天气 / 室内归类、调色计划、背景样式、立绘 filter 链。
// 数值与规则移植自 qzGaLSystem（visual/igs-ui/scene-grade.js、weather-fx-runtime.js），出处与差异见 docs/演出-调色.md。
// 界面接入：reader-store 的 grade（一处算），背景在 ui/StageBackground.vue，立绘在 ui/sprite-stage.ts（与 P3 亮度档合成一条 filter 链）。
import { findGroupIn, type LabelGroup } from '@/assets/mood-groups';
import { SPRITE_TIER_FILTER, type SpriteTier } from '@/stage/sprite-direction';

// ===== 设置 =====

export const GRADE_STRENGTHS = ['light', 'medium', 'strong'] as const;
export type GradeStrength = (typeof GRADE_STRENGTHS)[number];
export const GRADE_STRENGTH_LABELS: Readonly<Record<GradeStrength, string>> = Object.freeze({ light: '弱', medium: '中', strong: '强' });

export interface GradeSettings {
    /** 按时段与天气调色（旧版 timeTint.enabled，档位「推荐」起开） */
    enabled: boolean;
    strength: GradeStrength;
    /** 夜间压暗：关掉时夜晚、深夜不调色，清晨、黄昏照常 */
    night: boolean;
}

/** 旧版默认：关、中、夜间压暗开（stage-direction-settings.js:26-32） */
export function defaultGradeSettings(): GradeSettings {
    return { enabled: false, strength: 'medium', night: true };
}

export function normalizeGradeSettings(raw: unknown): GradeSettings {
    const base = defaultGradeSettings();
    if (!raw || typeof raw !== 'object') return base;
    const src = raw as Record<string, unknown>;
    return {
        enabled: typeof src.enabled === 'boolean' ? src.enabled : base.enabled,
        strength: GRADE_STRENGTHS.includes(src.strength as GradeStrength) ? (src.strength as GradeStrength) : base.strength,
        night: src.night !== false,
    };
}

// ===== 归类（组表 + findGroupIn：表序即优先级） =====

export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night' | 'midnight';
export type WeatherKind = 'snow' | 'rain' | 'fog' | 'sand' | 'wind' | 'cloud' | 'sun';
export type WeatherLevel = 'drizzle' | 'light' | 'medium' | 'heavy' | 'storm';

/** 旧版 TIME_RULES（weather-fx-runtime.js:50-56）：深夜、黄昏、清晨先于泛化的「夜」「晚」。「放学」是新增（归黄昏） */
export const TIME_GROUPS: readonly LabelGroup[] = Object.freeze([
    { label: 'midnight', words: ['深夜', '午夜', '凌晨', '半夜', 'midnight'] },
    { label: 'dusk', words: ['黄昏', '傍晚', '日落', '夕', '放学', 'dusk', 'evening', 'sunset'] },
    { label: 'dawn', words: ['清晨', '黎明', '拂晓', '早晨', '早上', '日出', '晨', 'dawn', 'morning', 'sunrise'] },
    { label: 'night', words: ['夜', '晚', 'night'] },
    { label: 'day', words: ['白天', '白日', '日间', '上午', '中午', '正午', '下午', '午后', '午', 'day', 'noon', 'afternoon'] },
]);

/** 旧版 WEATHER_KIND_RULES（:27-35）：雨夹雪归雪、雾霾归雾、晴转多云归阴 */
export const WEATHER_GROUPS: readonly LabelGroup[] = Object.freeze([
    { label: 'snow', words: ['雪', '霰', 'snow', 'blizzard', 'sleet'] },
    { label: 'rain', words: ['雨', '雷', 'rain', 'drizzle', 'shower', 'thunder'] },
    { label: 'fog', words: ['雾', 'fog', 'mist'] },
    { label: 'sand', words: ['沙', '尘', '霾', 'sand', 'dust', 'haze', 'smog'] },
    { label: 'wind', words: ['风', 'wind', 'gale', 'breez'] },
    { label: 'cloud', words: ['阴', '云', 'cloud', 'overcast'] },
    { label: 'sun', words: ['晴', '阳', 'sun', 'clear'] },
]);

/** 旧版 WEATHER_GRADE_RULES（:38-43）：重的先于轻的，都不中为中 */
export const WEATHER_LEVEL_GROUPS: readonly LabelGroup[] = Object.freeze([
    { label: 'storm', words: ['暴', '倾盆', '瓢泼', '狂', 'torrential', 'storm', 'blizzard'] },
    { label: 'heavy', words: ['大', '猛', '强', '浓', '密', 'heavy', 'dense', 'thick'] },
    { label: 'drizzle', words: ['毛毛', '零星', '微', 'drizzle', 'mist'] },
    { label: 'light', words: ['小', '细', '薄', '轻', '淡', '疏', 'light', 'slight'] },
]);

/** 旧版室内 / 室外词表（:6-15） */
export const INDOOR_WORDS: readonly string[] = Object.freeze([
    '室内', '房间', '卧室', '客厅', '教室', '办公室', '图书馆', '厨房', '浴室', '车内', '商店', '餐厅', '咖啡馆', '大厅', '屋', '家', '店', '馆',
    '室', '厅', '宿舍', '走廊', '楼道', '电梯', '车厢', '病房', '医院', '酒吧', '影院',
]);
export const OUTDOOR_WORDS: readonly string[] = Object.freeze([
    '室外', '屋外', '户外', '野外', '露天', '屋顶', '天台', '阳台', '露台', '门口', '门前', '门外', '庭院', '院子', '街', '巷', '路', '广场', '公园',
    '操场', '花园', '河边', '湖边', '海边', '山', '森林', '树林', '田', '桥', '站台',
]);

/** 时间文字 → 时段；文字认不出时读钟点（同旧版 resolveWeatherFxTime）；都认不出返回 null（不调色） */
export function classifyTime(text: string): TimeOfDay | null {
    const hit = findGroupIn(text, TIME_GROUPS) as TimeOfDay | null;
    if (hit) return hit;
    const clock = String(text ?? '').match(/(\d{1,2})\s*[:：点时]/);
    if (!clock) return null;
    const hour = Number(clock[1]);
    if (hour > 24) return null;
    if (hour < 5 || hour === 24) return 'midnight';
    if (hour < 8) return 'dawn';
    if (hour < 17) return 'day';
    if (hour < 19) return 'dusk';
    return 'night';
}

export function classifyWeather(text: string): { kind: WeatherKind; level: WeatherLevel } | null {
    const kind = findGroupIn(text, WEATHER_GROUPS) as WeatherKind | null;
    if (!kind) return null;
    return { kind, level: (findGroupIn(text, WEATHER_LEVEL_GROUPS) as WeatherLevel | null) ?? 'medium' };
}

/** 中心语在后：取结束位置最靠后的命中词（「图书馆门口」室外、「山间小屋」室内）；同位置取更长，再同室内优先；都没中算室外 */
export function isIndoor(location: string): boolean {
    const text = String(location ?? '').trim();
    if (!text) return false;
    let best: { end: number; len: number; indoor: boolean } | null = null;
    const consider = (words: readonly string[], indoor: boolean) => {
        for (const word of words) {
            const at = text.lastIndexOf(word);
            if (at < 0) continue;
            const end = at + word.length;
            if (!best || end > best.end || (end === best.end && (word.length > best.len || (word.length === best.len && indoor)))) {
                best = { end, len: word.length, indoor };
            }
        }
    };
    consider(OUTDOOR_WORDS, false);
    consider(INDOOR_WORDS, true);
    return (best as { indoor: boolean } | null)?.indoor ?? false;
}

// ===== 调色计划（旧版 resolveSceneGradePlan，scene-grade.js:93-141） =====

type Rgb = readonly [number, number, number];
interface Csb { c: number; s: number; b: number }

const TIME_GRADES: Readonly<Partial<Record<TimeOfDay, Csb & { top: Rgb; bottom: Rgb; amount: number }>>> = Object.freeze({
    dawn: { top: [250, 196, 196], bottom: [255, 226, 200], amount: 0.7, c: 0.96, s: 0.94, b: 1.03 },
    dusk: { top: [255, 150, 92], bottom: [214, 116, 132], amount: 0.72, c: 1.05, s: 1.12, b: 0.95 },
    night: { top: [58, 72, 150], bottom: [84, 100, 178], amount: 0.74, c: 0.96, s: 0.72, b: 0.86 },
    midnight: { top: [30, 38, 96], bottom: [50, 60, 128], amount: 0.78, c: 0.94, s: 0.6, b: 0.76 },
});
const WHITE: Rgb = [255, 255, 255];
const WEATHER_GRADES: Readonly<Record<WeatherKind, Csb & { color: Rgb; amount: number }>> = Object.freeze({
    rain: { color: [190, 205, 230], amount: 0.35, c: 0.92, s: 0.78, b: 0.94 },
    snow: { color: [220, 230, 248], amount: 0.3, c: 0.9, s: 0.8, b: 1.06 },
    fog: { color: [228, 230, 234], amount: 0.3, c: 0.8, s: 0.82, b: 1.04 },
    sand: { color: [240, 205, 150], amount: 0.4, c: 0.9, s: 0.85, b: 0.98 },
    cloud: { color: [215, 220, 230], amount: 0.25, c: 0.95, s: 0.86, b: 0.97 },
    wind: { color: WHITE, amount: 0, c: 1, s: 0.97, b: 1 },
    sun: { color: [255, 240, 215], amount: 0.18, c: 1.05, s: 1.08, b: 1.02 },
});
const STRENGTH_SCALE: Readonly<Record<GradeStrength, number>> = Object.freeze({ light: 0.62, medium: 1, strong: 1.4 });
const LEVEL_SCALE: Readonly<Record<WeatherLevel, number>> = Object.freeze({ drizzle: 0.42, light: 0.6, medium: 1, heavy: 1.35, storm: 1.6 });
const INDOOR_NIGHT_SCALE = 0.5;
const INDOOR_WEATHER_SCALE = 0.35;
const MAX_LAYER_AMOUNT = 0.95;
const LIMITS: Readonly<Record<keyof Csb, readonly [number, number]>> = Object.freeze({ c: [0.7, 1.15], s: [0.5, 1.25], b: [0.6, 1.12] });
/** 立绘只取背景幅度的 0.55，并少降对比与饱和、多压亮度（降对比像半透明，压暗才像被环境光照着） */
export const SPRITE_GRADE_RATIO = 0.55;
const SPRITE_CHANNEL_WEIGHT: Readonly<Csb> = Object.freeze({ c: 0.5, s: 0.8, b: 1.3 });
const NIGHT_TIMES: readonly TimeOfDay[] = ['night', 'midnight'];
const SUNLIT_TIMES: readonly (TimeOfDay | null)[] = [null, 'day', 'dawn'];

export interface GradePlan {
    /** 同一个计划同一个 key（验证脚本、调试用） */
    key: string;
    time: TimeOfDay | null;
    weather: WeatherKind | null;
    indoor: boolean;
    /** 背景之上的渐变（正片叠底用 top / bottom；窄屏普通叠色用 flatTop / flatBottom） */
    layer: { top: string; bottom: string; flatTop: string; flatBottom: string };
    bg: Csb;
    sprite: Csb;
}

export interface GradeInput {
    settings: GradeSettings;
    time: string;
    weather: string;
    location: string;
    /** 背景是图包里该时段的底图（times 层命中）：画面已有时段光照，不再叠时段调色，天气照常 */
    timedBackground: boolean;
}

const round = (v: number) => Math.round(v * 1000) / 1000;
const clamp = (v: number, [lo, hi]: readonly [number, number]) => Math.min(hi, Math.max(lo, v));
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const multiply = (a: Rgb, b: Rgb): Rgb => [(a[0] * b[0]) / 255, (a[1] * b[1]) / 255, (a[2] * b[2]) / 255];
const rgb = (c: Rgb) => `rgb(${c.map((v) => Math.round(v)).join(',')})`;

export function resolveGrade(input: GradeInput): GradePlan | null {
    const s = input.settings;
    if (!s.enabled) return null;
    const time = classifyTime(input.time);
    const indoor = isIndoor(input.location);
    const strength = STRENGTH_SCALE[s.strength];
    const nightOff = !s.night && time !== null && NIGHT_TIMES.includes(time);
    const timeGrade = time && !input.timedBackground && !nightOff ? TIME_GRADES[time] ?? null : null;
    let weather = classifyWeather(input.weather);
    // 室内看不到风；晴只在白天、清晨（或没写时段）调
    if (weather && ((weather.kind === 'wind' && indoor) || (weather.kind === 'sun' && !SUNLIT_TIMES.includes(time)))) weather = null;
    const weatherGrade = weather ? WEATHER_GRADES[weather.kind] : null;
    if (!timeGrade && !weatherGrade) return null;

    const timeScale = timeGrade ? strength * (indoor && NIGHT_TIMES.includes(time!) ? INDOOR_NIGHT_SCALE : 1) : 0;
    const weatherScale = weatherGrade ? strength * LEVEL_SCALE[weather!.level] * (indoor ? INDOOR_WEATHER_SCALE : 1) : 0;
    const bg = {} as Csb;
    const sprite = {} as Csb;
    for (const k of ['c', 's', 'b'] as const) {
        const dev = (timeGrade ? (timeGrade[k] - 1) * timeScale : 0) + (weatherGrade ? (weatherGrade[k] - 1) * weatherScale : 0);
        bg[k] = round(clamp(1 + dev, LIMITS[k]));
        sprite[k] = round(1 + (bg[k] - 1) * SPRITE_GRADE_RATIO * SPRITE_CHANNEL_WEIGHT[k]);
    }
    const timeAmount = timeGrade ? Math.min(MAX_LAYER_AMOUNT, timeGrade.amount * timeScale) : 0;
    const weatherAmount = weatherGrade ? Math.min(MAX_LAYER_AMOUNT, weatherGrade.amount * weatherScale) : 0;
    const weatherColor = weatherGrade ? mix(WHITE, weatherGrade.color, weatherAmount) : WHITE;
    const edge = (side: 'top' | 'bottom') => multiply(timeGrade ? mix(WHITE, timeGrade[side], timeAmount) : WHITE, weatherColor);
    const top = edge('top');
    const bottom = edge('bottom');
    return {
        key: [time ?? '-', weather?.kind ?? '-', weather?.level ?? '-', indoor ? 'in' : 'out', s.strength, input.timedBackground ? 'timed' : ''].join('|'),
        time: timeGrade ? time : null,
        weather: weather?.kind ?? null,
        indoor,
        layer: { top: rgb(top), bottom: rgb(bottom), flatTop: flatTint(top), flatBottom: flatTint(bottom) },
        bg,
        sprite,
    };
}

/**
 * 普通叠色近似正片叠底（旧版 flatGradeTint，scene-grade.js:282-299）：假设背景亮度均匀分布，
 * 对 B×C 做最小二乘逼近 B×(1-α)+T×α；三通道共用一个 α，按通道截断后逐档搜索。
 */
export function flatTint(color: Rgb): string {
    const c = color.map((v) => v / 255);
    let best: { alpha: number; offsets: number[]; error: number } | null = null;
    for (let step = 0; step <= 100; step++) {
        const alpha = step / 100;
        let error = 0;
        const offsets = c.map((value) => {
            const slope = 1 - alpha - value;
            const offset = Math.min(alpha, Math.max(0, -slope / 2));
            error += (slope * slope) / 3 + slope * offset + offset * offset;
            return offset;
        });
        if (!best || error < best.error - 1e-9) best = { alpha, offsets, error };
    }
    if (!best || best.alpha === 0) return 'rgba(0,0,0,0)';
    const { alpha, offsets } = best;
    return `rgba(${offsets.map((o) => Math.round((o / alpha) * 255)).join(',')},${alpha})`;
}

// ===== 输出：背景样式变量、立绘 filter 链 =====

const csb = (v: Csb) => `contrast(${v.c}) saturate(${v.s}) brightness(${v.b})`;

/** 背景元素（当前图、残影、百叶条）的样式变量；没有计划时为空（CSS 回落到中性） */
export function bgGradeStyle(plan: GradePlan | null): Record<string, string> {
    if (!plan) return {};
    return {
        '--igs-grade-bg': csb(plan.bg),
        '--stgal-grade-top': plan.layer.top,
        '--stgal-grade-bottom': plan.layer.bottom,
        '--stgal-grade-flat-top': plan.layer.flatTop,
        '--stgal-grade-flat-bottom': plan.layer.flatBottom,
    };
}

/** 立绘的整条 filter 链：先亮度档（说话人 / 被点名 / 陪衬），再环境调色。写进 --igs-sprite-dim，CSS 与恐怖皮肤只读这一个变量 */
export function spriteFilter(tier: SpriteTier, plan: GradePlan | null): string {
    return plan ? `${SPRITE_TIER_FILTER[tier]} ${csb(plan.sprite)}` : SPRITE_TIER_FILTER[tier];
}
