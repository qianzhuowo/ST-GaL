// igs 行内指令解析。格式兼容 qzGaLSystem（IGS_GaLSystem，已获原作者授权）：
//   [igs-scene:地点|时间|天气]
//   [igs-char:名|表情|台词] 或 [igs-char:名|表情|服装|台词]
//   [igs-thought:名|表情|(服装|)文本]
//   [igs-img:编号]
//   [igs-choice:选项一|选项二|…]（ST-GaL 新增，见 docs/演出-选项.md）
// 容错：全角括号［【 / 全角冒号：/ igs 后可带空格或连字符。
// 指令名在 DIRECTIVE_NAMES 统一登记；可选模块经 registerDirective 扩展（M5+）。
import type { FloorScript, SayEvent, StageEvent, ThoughtEvent } from '@/stage/events';

export const DIRECTIVE_NAMES = ['scene', 'char', 'thought', 'img', 'choice'] as const;
export type DirectiveName = (typeof DIRECTIVE_NAMES)[number];

/** 可选模块追加的"剥离型"指令（正文不显示，由模块自己消费） */
const strippedDirectives = new Set<string>();
/** 可选模块开启的"演出型"指令：解析成演出事件；未开启时按普通文本处理 */
export type OptionalDirective = 'item' | 'bgm' | 'challenge' | 'mahjong';
const enabledDirectives = new Set<OptionalDirective>();

export function enableDirective(name: OptionalDirective, on: boolean): void {
    if (on) enabledDirectives.add(name);
    else enabledDirectives.delete(name);
}

export function registerStrippedDirective(name: string): void {
    strippedDirectives.add(name.toLowerCase());
}

export function unregisterStrippedDirective(name: string): void {
    strippedDirectives.delete(name.toLowerCase());
}

const OPEN = '[\\[［【]';
const COLON = '[:：]';
const PREFIX = `${OPEN}\\s*igs\\s*-?\\s*`;

function directiveRe(names: string): RegExp {
    return new RegExp(`${PREFIX}(${names})\\s*${COLON}([^\\]］】\\n]*)[\\]］】]?`, 'gi');
}

/** 把文本按 igs 指令切成事件序列；非指令文本成为旁白 */
export function parseEvents(text: string): StageEvent[] {
    return parseContent(text).events;
}

function parseContent(text: string): Pick<FloorScript, 'events' | 'cardStatus'> {
    let cardStatus: string | undefined;
    // 不跨过下一处起始标签配对，避免未闭合的块吞掉后续正文。
    const source = String(text ?? '').replace(/<status\s*>((?:(?!<status\s*>)[\s\S])*?)<\/status\s*>/gi, (_, raw: string) => {
        const value = raw.trim().replace(/^```(?:[\w+-]*[ \t]*\r?\n)?([\s\S]*?)```$/, '$1').trim();
        if (value) cardStatus = value;
        return '';
    });
    const events: StageEvent[] = [];
    const names = [...DIRECTIVE_NAMES, ...enabledDirectives, ...strippedDirectives].join('|');
    const re = directiveRe(names);

    let cursor = 0;
    let match: RegExpExecArray | null;
    while ((match = re.exec(source))) {
        pushNarration(events, source.slice(cursor, match.index));
        cursor = re.lastIndex;

        const name = (match[1] ?? '').toLowerCase();
        const body = (match[2] ?? '').trim();
        if (strippedDirectives.has(name)) continue; // 模块指令：从正文剥离，不进演出序列

        switch (name as DirectiveName | OptionalDirective) {
            case 'scene': {
                const [location = '', time = '', weather = ''] = splitFields(body);
                events.push({ kind: 'scene', location, time, weather });
                break;
            }
            case 'char':
            case 'thought': {
                const parsed = parseCharBody(body);
                if (parsed) {
                    events.push({ kind: name === 'char' ? 'say' : 'thought', ...parsed } as SayEvent | ThoughtEvent);
                } else {
                    pushNarration(events, body);
                }
                break;
            }
            case 'img':
                if (body) events.push({ kind: 'image', ref: body });
                break;
            case 'choice': {
                const options = cleanChoiceOptions(splitFields(body));
                if (options.length) events.push({ kind: 'choice', options });
                break;
            }
            case 'item': {
                const [itemName = '', count = '', ...note] = splitFields(body);
                const n = Number.parseInt(count.replace(/[^\d-]/g, ''), 10);
                if (itemName) events.push({ kind: 'item', name: itemName, count: Number.isFinite(n) && n > 0 ? n : 1, note: note.join('｜') });
                break;
            }
            case 'bgm':
                if (body) events.push({ kind: 'bgm', track: body });
                break;
            case 'challenge': {
                const [event = '', domain = '', difficulty = ''] = splitFields(body);
                if (event) events.push({ kind: 'challenge', event: event.slice(0, 40), domain: domain.slice(0, 20), difficulty: difficulty.slice(0, 12) });
                break;
            }
            case 'mahjong':
                events.push({ kind: 'mahjong', opponents: splitFields(body).filter(Boolean).slice(0, 3).map((n) => n.slice(0, 20)) });
                break;
        }
    }
    pushNarration(events, source.slice(cursor));
    return { events, cardStatus };
}

/** 解析一个楼层 */
export function parseFloor(floor: number, name: string, isUser: boolean, text: string): FloorScript {
    return { floor, speaker: String(name ?? ''), isUser: Boolean(isUser), ...parseContent(text) };
}

function splitFields(body: string): string[] {
    return body.split(/[|｜]/).map((field) => field.trim());
}

/** 一组选项最多几项、每项最长几字（同旧版正文选项 BODY_MAX_ITEMS / BODY_ITEM_MAX_LENGTH） */
export const CHOICE_LIMIT = 8;
export const CHOICE_MAX_LENGTH = 80;

/** 选项文本规整：去空白、去掉行首编号（「1.」「（1）」「选项1：」）、过长的丢弃、按文字去重、最多 CHOICE_LIMIT 项（标签与正文选项块共用） */
export function cleanChoiceOptions(raw: readonly string[]): string[] {
    const out: string[] = [];
    const seen = new Set<string>();
    for (const item of raw) {
        const text = item
            .replace(/^\s*(?:[（(]\d{1,2}[）)]|\d{1,2}[.、)．]|(?:选项|选择)\s*\d{0,2}\s*[:：]|[-*•])\s*/, '')
            .replace(/\s+/g, ' ')
            .trim();
        if (!text || [...text].length > CHOICE_MAX_LENGTH) continue;
        const key = text.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(text);
        if (out.length >= CHOICE_LIMIT) break;
    }
    return out;
}

/** 三栏=名|表情|台词；四栏=名|表情|服装|台词；更多竖线并回台词 */
function parseCharBody(body: string): Omit<SayEvent, 'kind'> | null {
    const fields = splitFields(body);
    if (fields.length < 3) return null;
    const character = fields[0] ?? '';
    const mood = fields[1] ?? '';
    if (!character) return null;
    if (fields.length === 3) {
        return { character, mood, outfit: '', text: fields[2] ?? '' };
    }
    return { character, mood, outfit: fields[2] ?? '', text: fields.slice(3).join('｜') };
}

function pushNarration(events: StageEvent[], raw: string): void {
    const text = raw.replace(/\s+/g, ' ').trim();
    if (text) events.push({ kind: 'narration', text });
}
