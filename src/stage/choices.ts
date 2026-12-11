// 选项（P6 / P13）的纯逻辑：来源、谁说了算、什么时候显示。不碰 DOM、不碰宿主，便于单测。
// 主选项有三种来源，只取一种（floorChoices）：
//   (a) 演出标签 [igs-choice:选项一|选项二|…]（parse/directive-tags.ts 解析成 choice 事件）
//   (b) 数据库插件（ACU）的选项表（extractTableChoices，只作可选适配）
//   (c) 正文末尾的明确选项块（extractBodyChoices，规则移植自 qzGaLSystem（原作者授权）：choices/option-sources.js:65-129）
// 另外两种附在后面：用户自己填的常用行动、「使用物品」（背包同源）。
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
    /** 正文末尾选项块兜底（没有 choice 标签、没有选项表时读） */
    bodyFallback: boolean;
    /** 点选项：send = 填入输入框并点发送；fill = 只填入 */
    clickAction: 'send' | 'fill';
    /** 选项字号（px，同旧版 optionFontSize：默认 14，10–30） */
    fontSize: number;
    /** 位置（旧版 optionBubble.position，默认左上） */
    position: ChoicePosition;
    /** 宽度跟随文字（旧版 widthFollowsText，默认关 = 跟随对话框） */
    widthFollowsText: boolean;
    /** 「使用物品」按钮（旧版 itemButton，默认开；背包空或模块没开时不出现） */
    itemButton: boolean;
    /** 常用行动（旧版 quickActions，默认空，最多 8 条） */
    quickActions: string[];
}

export const CHOICE_POSITIONS = Object.freeze(['top-left', 'top-center', 'top-right'] as const);
export type ChoicePosition = (typeof CHOICE_POSITIONS)[number];
export const QUICK_ACTION_LIMIT = 8;

export const CHOICE_FONT_SIZES = Object.freeze([10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 30]);

export function defaultChoiceSettings(): ChoiceSettings {
    return { bodyFallback: true, clickAction: 'send', fontSize: 14, position: 'top-left', widthFollowsText: false, itemButton: true, quickActions: [] };
}

/** 常用行动：每行一条（或数组），折叠空白、去空行去重，最多 8 条（旧版 option-sources.js:16-27） */
export function normalizeQuickActions(raw: unknown): string[] {
    const lines = Array.isArray(raw) ? raw.map((x) => String(x ?? '')) : String(raw ?? '').split(/\r?\n/);
    const out: string[] = [];
    for (const line of lines) {
        const text = line.replace(/\s+/g, ' ').trim();
        if (!text || out.includes(text)) continue;
        out.push(text);
        if (out.length >= QUICK_ACTION_LIMIT) break;
    }
    return out;
}

export function normalizeChoiceSettings(raw: unknown): ChoiceSettings {
    const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    const size = Math.round(Number(src.fontSize));
    return {
        bodyFallback: src.bodyFallback !== false,
        clickAction: src.clickAction === 'fill' ? 'fill' : 'send',
        fontSize: Number.isFinite(size) && size >= 10 && size <= 30 ? size : 14,
        position: CHOICE_POSITIONS.includes(src.position as ChoicePosition) ? (src.position as ChoicePosition) : 'top-left',
        widthFollowsText: src.widthFollowsText === true,
        itemButton: src.itemButton !== false,
        quickActions: normalizeQuickActions(src.quickActions),
    };
}

/** 选项的数字键：Digit1–9 / Numpad1–9 → 0–8；别的键 -1 */
export function choiceDigit(code: string): number {
    const m = /^(?:Digit|Numpad)([1-9])$/.exec(code);
    return m ? Number(m[1]) - 1 : -1;
}

/** 主选项从哪来：演出标签 > 数据库插件（ACU）的选项表 > 正文末尾选项块 */
export type ChoiceSource = 'tag' | 'table' | 'body';

/** 背包里的一件物品（模块 8 的背包，获得来自模块 4） */
export interface ChoiceItem {
    name: string;
    held: number;
    note: string;
}

/** 选项表里的一项：dice 是「骰子命令」列（检定建议表才有，空串 = 不检定） */
export interface TableChoice {
    text: string;
    dice: string;
}

export interface ChoiceSet {
    floor: number;
    /** 主选项的来源；只有常用行动 / 物品按钮时为 null */
    source: ChoiceSource | null;
    options: string[];
    /** 与 options 一一对应的骰子命令（只有选项表会有非空） */
    dice: string[];
    /** 常用行动 */
    quick: string[];
    /** 「使用物品」的目录（空 = 没有按钮） */
    items: readonly ChoiceItem[];
}

export interface ChoiceInput {
    steps: readonly Step[];
    floor: number;
    /** 楼的原文（正文兜底用）；tt 没取到的楼为 undefined */
    rawText: string | undefined;
    settings: Pick<ChoiceSettings, 'bodyFallback' | 'quickActions' | 'itemButton'>;
    /** 选项表（只对最新楼给；没装 ACU / 没有表 = 空） */
    table: readonly TableChoice[];
    /** 背包（物品或数值模块没开 = 空） */
    inventory: readonly ChoiceItem[];
}

/**
 * 某楼的选项，所有来源只在这里判断：
 * - 主选项：有 choice 标签就用标签（同楼多个取最后一个）；否则选项表有内容就用表；都没有且兜底开着时读楼原文末尾的选项块。三者不混用。
 * - 常用行动、「使用物品」附在主选项后面（旧版 reader-host.js:2417-2447），任一来源有内容就显示。
 */
export function floorChoices(input: ChoiceInput): ChoiceSet | null {
    const { steps, floor, rawText, settings, table, inventory } = input;
    let tag: string[] | null = null;
    for (const step of steps) {
        if (step.floor === floor && step.event.kind === 'choice') tag = step.event.options;
    }
    let source: ChoiceSource | null = null;
    let options: string[] = [];
    let dice: string[] = [];
    if (tag?.length) {
        source = 'tag';
        options = tag;
    } else if (table.length) {
        source = 'table';
        options = table.map((t) => t.text);
        dice = table.map((t) => t.dice);
    } else if (settings.bodyFallback && rawText != null) {
        options = extractBodyChoices(rawText);
        if (options.length) source = 'body';
    }
    if (dice.length !== options.length) dice = options.map(() => '');
    const quick = [...settings.quickActions];
    const items = settings.itemButton ? inventory.filter((i) => i.held > 0) : [];
    if (!options.length && !quick.length && !items.length) return null;
    return { floor, source, options, dice, quick, items };
}

/** 按钮一字排开：主选项 → 常用行动 → 使用物品。数字键、↑↓ 按这个顺序数 */
export type ChoiceEntry =
    | { kind: 'option'; text: string; dice: string }
    | { kind: 'quick'; text: string }
    | { kind: 'items' };

export function choiceEntries(set: ChoiceSet): ChoiceEntry[] {
    return [
        ...set.options.map((text, i): ChoiceEntry => ({ kind: 'option', text, dice: set.dice[i] ?? '' })),
        ...set.quick.map((text): ChoiceEntry => ({ kind: 'quick', text })),
        ...(set.items.length ? [{ kind: 'items' } as ChoiceEntry] : []),
    ];
}

export type ItemAction = 'use' | 'give' | 'inspect';

/** 物品动作写进输入框的文字（旧版 option-sources.js:43-50）；交给但没有对象时是半句话，由用户补名 */
export function itemActionText(action: ItemAction, item: string, target = ''): string {
    const name = item.trim();
    if (!name) return '';
    if (action === 'give') return `我把【${name}】递给了${target.trim()}`;
    if (action === 'inspect') return `我仔细查看了【${name}】`;
    return `我使用了【${name}】`;
}

/** 能交给谁：台上的人，去掉主角（旧版 option-sources.js:52-63） */
export function giveTargets(cast: readonly string[], user: string): string[] {
    const out: string[] = [];
    for (const raw of cast) {
        const name = raw.trim();
        if (!name || name === user || /^(?:\{\{user\}\}|user|玩家)$/i.test(name) || out.includes(name)) continue;
        out.push(name);
    }
    return out;
}

// ===== 选项表（数据库插件 ACU，可选适配）：规则同旧版 choices/option-table.js、data/shujuku/table-parser.js =====

/** 约定的选项表名，按顺序找第一张（「检定建议表」是选项表的别名） */
export const OPTION_TABLE_NAMES = Object.freeze(['选项', '选项表', '行动选项', '检定建议表']);

const squash = (v: unknown) => String(v ?? '').replace(/\s+/g, '');
const isRowIdColumn = (name: unknown) => /^(?:row_?id|id|序号)$/i.test(String(name ?? '').trim());

/** ACU exportTableAsJson() 的结果 → 选项表里的选项；没有表、表空、格式不对都返回空 */
export function extractTableChoices(raw: unknown): TableChoice[] {
    if (!raw || typeof raw !== 'object') return [];
    const sheets = Object.values(raw as Record<string, unknown>)
        .filter((v): v is { uid: string; name?: string; content?: unknown } => Boolean(v) && typeof (v as { uid?: unknown }).uid === 'string' && (v as { uid: string }).uid.startsWith('sheet_'));
    let sheet: (typeof sheets)[number] | undefined;
    for (const wanted of OPTION_TABLE_NAMES) {
        sheet = sheets.find((s) => String(s.name ?? '').trim() === wanted);
        if (sheet) break;
    }
    const content = Array.isArray(sheet?.content) ? (sheet!.content as unknown[]) : [];
    const columns = Array.isArray(content[0]) ? (content[0] as unknown[]) : [];
    if (!columns.length) return [];
    const displayCol = columns.findIndex((c) => squash(c) === '展示文本');
    const diceCol = columns.findIndex((c) => squash(c) === '骰子命令');
    let textCols = displayCol >= 0 ? [displayCol] : columns.map((c, i) => (isRowIdColumn(c) ? -1 : i)).filter((i) => i >= 0);
    if (!textCols.length) textCols = columns.length > 1 ? [1] : [0];
    const seen = new Set<string>();
    const out: TableChoice[] = [];
    for (const row of content.slice(1)) {
        if (!Array.isArray(row)) continue;
        for (const col of textCols) {
            const text = String(row[col] ?? '').trim();
            const key = text.toLowerCase();
            if (!text || seen.has(key)) continue;
            seen.add(key);
            out.push({ text, dice: displayCol >= 0 && diceCol >= 0 ? String(row[diceCol] ?? '').trim() : '' });
        }
    }
    return out;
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
