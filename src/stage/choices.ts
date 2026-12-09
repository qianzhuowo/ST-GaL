// 选项（P6）的纯逻辑：两种来源、谁说了算、什么时候显示。不碰 DOM、不碰宿主，便于单测。
// 来源只有两种，各走一条路：
//   (a) 演出标签 [igs-choice:选项一|选项二|…]（parse/directive-tags.ts 解析成 choice 事件）
//   (b) 正文末尾的明确选项块（extractBodyChoices，规则移植自 qzGaLSystem（原作者授权）：choices/option-sources.js:65-129）
// 同一楼两者都有时只用 (a)，不混用（旧版 CONTRACT.md:14 选项表与正文选项同理）。
import { cleanChoiceOptions } from '@/parse/directive-tags';
import type { Step } from '@/stage/script';

const BODY_TAIL_LINES = 14;
const HINT_PATTERN = /(选项|选择|你可以|你想|你要|接下来|怎么做|如何行动|行动|可选)/;
const NOT_HINT_PATTERN = /(状态|面板|属性|数值|数据|日志|背包|任务栏)/;
const NUMBERED_LINE = /^\s*(?:[（(]\d{1,2}[）)]|\d{1,2}[.、)]|(?:选项|选择)\s*\d{0,2}\s*[:：])\s*\S/;
const BULLET_LINE = /^\s*[-*•]\s*\S/;
const STAT_BULLET = /^\s*[-*•]\s*[^\s：:]{1,10}[：:]\s*[-+]?\d/;
const STRIP_LOOKBACK = 80;

function isOptionLine(line: string): boolean {
    return NUMBERED_LINE.test(line) || BULLET_LINE.test(line);
}

/** 从 end 往上找与结尾对应的开头行，找不到返回 -1 */
function findOpening(lines: readonly string[], end: number, test: (line: string) => boolean): number {
    for (let i = end; i >= 0 && end - i <= STRIP_LOOKBACK; i--) if (test(lines[i] ?? '')) return i;
    return -1;
}

/** 剔除正文尾部的非剧情块：分隔线、HTML 注释、单行 / 成对标签（<meta> / <status> 等）、代码围栏、【】面板（就地截短） */
function stripTrailingBlocks(lines: string[]): void {
    for (let guard = 0; guard < 12; guard++) {
        while (lines.length && !lines[lines.length - 1]!.trim()) lines.pop();
        if (!lines.length) return;
        const last = lines[lines.length - 1]!;
        const trimmed = last.trim();
        // 分隔线先判：「---」也能匹配符号行（旧版先判选项行，尾部分隔线实际剔不掉）
        if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) { lines.pop(); continue; }
        if (isOptionLine(last)) return;
        let start = -1;
        if (/-->$/.test(trimmed)) start = findOpening(lines, lines.length - 1, (line) => line.includes('<!--'));
        else if (/^```/.test(trimmed)) start = findOpening(lines, lines.length - 2, (line) => /^\s*```/.test(line));
        else if (/^<[A-Za-z_][^>]*\/>$/.test(trimmed) || /^<([A-Za-z_][\w:.一-龥-]*)(?=[\s>])[^>]*>.*<\/\1>$/.test(trimmed)) start = lines.length - 1;
        else {
            const close = /^<\/([A-Za-z_][\w:.一-龥-]*)\s*>$/.exec(trimmed);
            if (close) {
                const tag = close[1]!.replace(/[.$]/g, '\\$&');
                start = findOpening(lines, lines.length - 1, (line) => new RegExp(`<${tag}(?:\\s[^>]*)?>`).test(line));
            } else if (/^【.*】$/.test(trimmed)) start = lines.length - 1;
            else if (/】$/.test(trimmed)) start = findOpening(lines, lines.length - 1, (line) => /^\s*【/.test(line));
        }
        if (start < 0) return;
        lines.length = start;
    }
}

/**
 * 正文末尾紧挨着的选项块（找不到明确选项块一律返回空）：
 * - 先剔除尾部的状态块 / 注释 / 面板 / 代码围栏；
 * - 只看最后 14 行里、从末尾往上连续的编号行或符号行，至少 2 行；
 * - 全是「名称：数值」的符号行不算；
 * - 符号列表必须有提示行（块前一行，空行再往上一行：选项 / 你可以 / 接下来 / 怎么做…，不含状态 / 面板 / 属性…，≤ 40 字）；
 * - 编号列表没有提示行时要从 1 开始或带「选项」字样；
 * - 每项 ≤ 80 字、最多 8 项、去重后不足 2 项不算。
 */
export function extractBodyChoices(text: string): string[] {
    const lines = String(text ?? '').split(/\r?\n/);
    stripTrailingBlocks(lines);
    const block: string[] = [];
    let index = lines.length - 1;
    for (; index >= 0 && lines.length - index <= BODY_TAIL_LINES; index--) {
        const line = lines[index]!;
        if (isOptionLine(line)) block.unshift(line);
        else break;
    }
    if (block.length < 2) return [];
    const numbered = block.every((line) => NUMBERED_LINE.test(line));
    if (!numbered && block.every((line) => STAT_BULLET.test(line))) return [];
    let hintLine = lines[index] ?? '';
    if (!hintLine.trim() && index > 0) hintLine = lines[index - 1] ?? '';
    const hinted = (HINT_PATTERN.test(hintLine) && !NOT_HINT_PATTERN.test(hintLine) && hintLine.trim().length <= 40)
        || /^\s*(?:选项|选择)/.test(block[0]!);
    if (!numbered && !hinted) return [];
    if (numbered && !hinted && !/^\s*(?:[（(]?1[）).、]|选项)/.test(block[0]!)) return [];
    const items = cleanChoiceOptions(block);
    return items.length >= 2 ? items : [];
}

/** 选项设置（extensionSettings.stgal.choices）；读写只走 ui/choice-panel.ts 的 commitChoices */
export interface ChoiceSettings {
    /** 正文末尾选项块兜底（没有 choice 标签时读） */
    bodyFallback: boolean;
    /** 点选项：send = 填入输入框并点发送；fill = 只填入 */
    clickAction: 'send' | 'fill';
    /** 选项字号（px，同旧版 optionFontSize：默认 14，10–30） */
    fontSize: number;
}

export const CHOICE_FONT_SIZES = Object.freeze([10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 30]);

export function defaultChoiceSettings(): ChoiceSettings {
    return { bodyFallback: true, clickAction: 'send', fontSize: 14 };
}

export function normalizeChoiceSettings(raw: unknown): ChoiceSettings {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    const size = Math.round(Number(src.fontSize));
    return {
        bodyFallback: src.bodyFallback !== false,
        clickAction: src.clickAction === 'fill' ? 'fill' : 'send',
        fontSize: Number.isFinite(size) && size >= 10 && size <= 30 ? size : 14,
    };
}

/** 选项的数字键：Digit1–9 / Numpad1–9 → 0–8；别的键 -1 */
export function choiceDigit(code: string): number {
    const m = /^(?:Digit|Numpad)([1-9])$/.exec(code);
    return m ? Number(m[1]) - 1 : -1;
}

/** 这一组选项从哪来 */
export type ChoiceSource = 'tag' | 'body';

export interface ChoiceSet {
    floor: number;
    source: ChoiceSource;
    options: string[];
}

/** 某楼的选项：有 choice 标签就用标签（同楼多个标签取最后一个），否则在兜底开着时读楼原文末尾的选项块 */
export function floorChoices(steps: readonly Step[], floor: number, rawText: string | undefined, bodyFallback: boolean): ChoiceSet | null {
    let tag: string[] | null = null;
    for (const step of steps) {
        if (step.floor === floor && step.event.kind === 'choice') tag = step.event.options;
    }
    if (tag?.length) return { floor, source: 'tag', options: tag };
    if (!bodyFallback || rawText == null) return null;
    const options = extractBodyChoices(rawText);
    return options.length ? { floor, source: 'body', options } : null;
}

export interface ChoiceGate {
    /** 游标所在楼 */
    floor: number;
    /** 游标在本楼最后一页 */
    atFloorEnd: boolean;
    /** 聊天里最后一个非系统楼的楼号 */
    latestFloor: number;
    /** 最新楼是不是用户楼（用户已经回复过） */
    latestIsUser: boolean;
    /** AI 正在生成 */
    generating: boolean;
}

/** 什么时候显示选项：只在最新楼（AI 楼）的最后一页，AI 生成期间不显示。旧楼不显示（已经选过了） */
export function choicesVisible(g: ChoiceGate): boolean {
    return !g.generating && !g.latestIsUser && g.floor >= 0 && g.floor === g.latestFloor && g.atFloorEnd;
}
