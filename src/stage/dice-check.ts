// 骰子检定（P13）：选项表（检定建议表）的「骰子命令」在点击时判定。移植自 qzGaLSystem（原作者授权）：choices/dice-check.js。
// 骰点只来自第三方骰子系统 window.AcuDice 的公开 API（checkByCharacter / contest），本地不掷骰（禁止伪造骰点）：
// 旧版在奖惩骰、骰池、d20、才艺技能表兜底时本地掷骰，这些命令新版不执行，按原命令文本发送并说明原因（见 docs/演出-选项.md）。
// 结果格式同骰子系统自己的检定建议按钮：行动文本在前，<meta:检定结果> 块在后，一起经输入框发出。

export const DICE_RESULT_TAG = 'meta:检定结果';

/** 骰子系统公开 API 里用到的部分 */
export interface AcuDice {
    getAttributeValue(name: string, attribute: string): unknown;
    checkByCharacter(args: { name: string; attribute: string; diceType: string; successCriteria: string }): unknown;
    contest(args: { left: { name: string; attribute: string }; right: { name: string; attribute: string }; diceType: string; rule: string }): unknown;
}

export function isAcuDice(value: unknown): value is AcuDice {
    const v = value as Partial<AcuDice> | null;
    return Boolean(v) && typeof v!.getAttributeValue === 'function' && typeof v!.checkByCharacter === 'function' && typeof v!.contest === 'function';
}

type Actor = { name: string; attribute: string };
type TieRule = 'initiator_win' | 'initiator_lose' | 'tie';
export type DiceCommand =
    | { kind: 'none' }
    | { kind: 'fixed'; success: boolean }
    | { kind: 'check'; actor: Actor; difficulty: number }
    | { kind: 'contest'; left: Actor; right: Actor; difficulty: number; tieRule: TieRule }
    | { kind: 'invalid'; reason: string };

const DIFFICULTY: Record<string, number> = { 普通: 0, 困难: 1, 极难: 2 };
const DIVISOR = [1, 2, 5] as const;
const TIE_VALUE = /^(发起方(?:成功|胜|失败|败|负)|平局)$/;

function normalizeText(raw: string): string {
    return String(raw ?? '')
        .replace(/^[\s"'`“”‘’「」『』]+|[\s"'`“”‘’「」『』]+$/g, '')
        .replace(/[[\]【】()（）]/g, ' ')
        .replace(/[，,；;]\s*/g, ' ')
        .replace(/[\s　]+/g, ' ')
        .trim()
        .replace(/^对抗(?:检定)?\s*[:：]\s*/, '对抗 ')
        .replace(/^对抗检定\s+/, '对抗 ')
        .replace(/^普通检定\s*[:：]?\s*/, '检定 ')
        .replace(/^检定\s*[:：]\s*/, '检定 ');
}

function extractParams(text: string): { rest: string; params: Record<string, string> } {
    const params: Record<string, string> = {};
    const rest = text.replace(/(\S+?)\s*[=＝]\s*(\S+)/g, (_m, k: string, v: string) => { params[k] = v; return ' '; }).replace(/\s+/g, ' ').trim();
    return { rest, params };
}

function splitActor(text: string): Actor | null {
    const parts = text.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) {
        const joined = /^([^=\s]+)[.。:：/·]([^=\s]+)$/.exec(parts[0]!);
        if (joined) return { name: joined[1]!, attribute: joined[2]! };
    }
    return parts.length < 2 ? null : { name: parts[0]!, attribute: parts.slice(1).join(' ') };
}

/** 参数白名单：写错的明确报错。奖惩骰要本地多掷十位骰（AcuDice 公开 API 不支持），不执行 */
function paramError(params: Record<string, string>, allowed: readonly string[]): string | null {
    for (const [key, value] of Object.entries(params)) {
        if (key === '奖惩') return '奖惩骰需要本地掷骰，骰子系统的公开接口不支持';
        if (/^dc$/i.test(key)) return 'DC（d20）检定需要本地掷骰与战斗六维，新版不支持';
        if (!allowed.includes(key)) return `无法识别的参数：${key}=${value}`;
        if (key === '难度' && !(value in DIFFICULTY)) return `难度只写 普通/困难/极难：${value}`;
        if (key === '平局' && !TIE_VALUE.test(value)) return `平局只写 发起方成功/发起方失败/平局：${value}`;
    }
    return null;
}

export function parseDiceCommand(raw: string): DiceCommand {
    const text = normalizeText(raw);
    if (!text) return { kind: 'invalid', reason: '骰子命令为空' };
    if (/^(必成|必定成功|自动成功)(?:\s|$)/.test(text)) return { kind: 'fixed', success: true };
    if (/^(必败|必定失败|自动失败)(?:\s|$)/.test(text)) return { kind: 'fixed', success: false };
    if (/^(无|无需检定|不检定|无检定)(?:\s|$)/.test(text)) return { kind: 'none' };
    if (/^(骰池|掷骰|投骰)\s/.test(text)) return { kind: 'invalid', reason: '骰池需要本地掷骰，骰子系统的公开接口不支持' };
    if (text.startsWith('检定 ')) {
        const { rest, params } = extractParams(text.slice(3));
        const bad = paramError(params, ['难度']);
        if (bad) return { kind: 'invalid', reason: bad };
        const actor = splitActor(rest);
        if (!actor) return { kind: 'invalid', reason: '普通检定命令格式应为：检定 <角色> <属性>' };
        return { kind: 'check', actor, difficulty: DIFFICULTY[params['难度'] ?? '普通'] ?? 0 };
    }
    if (text.startsWith('对抗 ')) {
        const { rest, params } = extractParams(text.slice(3));
        const bad = paramError(params, ['难度', '平局']);
        if (bad) return { kind: 'invalid', reason: bad };
        const sides = rest.replace(/\s*[VvＶｖ][SsＳｓ]\s*/g, ' vs ').replace(/\s+(?:对|对抗)\s+/g, ' vs ').split(/\s+vs\s+/i);
        const left = sides.length === 2 ? splitActor(sides[0]!) : null;
        const right = sides.length === 2 ? splitActor(sides[1]!) : null;
        if (!left || !right) return { kind: 'invalid', reason: '对抗检定命令格式应为：对抗 <角色> <属性> vs <角色> <属性>' };
        const tie = params['平局'] ?? '';
        return {
            kind: 'contest', left, right,
            difficulty: DIFFICULTY[params['难度'] ?? '普通'] ?? 0,
            tieRule: /发起方(?:成功|胜)/.test(tie) ? 'initiator_win' : tie === '平局' ? 'tie' : 'initiator_lose',
        };
    }
    return { kind: 'invalid', reason: `无法识别的骰子命令：${text}` };
}

/** d100 成功等级，同 AcuDice：≤5 大成功、≥96 大失败 */
export function successLevel(roll: number, target: number): { level: number; name: string } {
    if (roll <= 5) return { level: 3, name: '大成功' };
    if (roll >= 96) return { level: -1, name: '大失败' };
    if (roll <= Math.floor(target / 5)) return { level: 2, name: '极难成功' };
    if (roll <= Math.floor(target / 2)) return { level: 1, name: '困难成功' };
    if (roll <= target) return { level: 0, name: '普通成功' };
    return { level: -1, name: '失败' };
}

export type DiceResult = { ok: true; line: string } | { ok: false; reason: string };

const who = (name: string, user: string) => (user ? name.replace(/<user>|\{\{user\}\}/gi, user) : name);

function attribute(dice: AcuDice, actor: Actor): number | null {
    let value: unknown = null;
    try { value = dice.getAttributeValue(actor.name, actor.attribute); } catch { value = null; }
    const n = Number(value);
    return value === null || value === undefined || value === '' || !Number.isFinite(n) ? null : n;
}

/** 判定一条骰子命令；line 为空 = 无需检定。dice 为 null（骰子系统不在）时需要掷骰的命令一律不执行 */
export async function resolveDiceCommand(raw: string, dice: AcuDice | null, user = ''): Promise<DiceResult> {
    const command = parseDiceCommand(raw);
    if (command.kind === 'invalid') return { ok: false, reason: command.reason };
    if (command.kind === 'none') return { ok: true, line: '' };
    if (command.kind === 'fixed') return { ok: true, line: `元叙事：无需投骰，【${command.success ? '必定成功' : '必定失败'}】。` };
    if (!dice) return { ok: false, reason: '骰子系统未就绪' };
    try {
        if (command.kind === 'check') {
            const name = who(command.actor.name, user);
            const target = attribute(dice, command.actor);
            if (target === null) return { ok: false, reason: `未找到 ${name} 的属性「${command.actor.attribute}」` };
            const result = (await dice.checkByCharacter({ name: command.actor.name, attribute: command.actor.attribute, diceType: '1d100', successCriteria: 'lte' })) as { roll?: unknown } | null;
            const roll = Number(result?.roll);
            if (!Number.isFinite(roll)) return { ok: false, reason: '骰子系统未返回有效骰点' };
            const tier = successLevel(roll, target);
            const threshold = Math.floor(target / DIVISOR[command.difficulty as 0 | 1 | 2]);
            const success = tier.level >= command.difficulty;
            const outcome = success ? tier.name : tier.level >= 0 ? `失败（${tier.name}，未达${command.difficulty === 2 ? '极难' : '困难'}）` : tier.name;
            return { ok: true, line: `元叙事：${name}发起了【${command.actor.attribute}】检定，1d100=${roll}，需≤${threshold}，【${outcome}】。` };
        }
        const leftName = who(command.left.name, user);
        const rightName = who(command.right.name, user);
        const leftTarget = attribute(dice, command.left);
        if (leftTarget === null) return { ok: false, reason: `未找到 ${leftName} 的属性「${command.left.attribute}」` };
        const rightTarget = attribute(dice, command.right);
        if (rightTarget === null) return { ok: false, reason: `未找到 ${rightName} 的属性「${command.right.attribute}」` };
        const result = (await dice.contest({ left: command.left, right: command.right, diceType: '1d100', rule: command.tieRule })) as { left?: { roll?: unknown }; right?: { roll?: unknown } } | null;
        const leftRoll = Number(result?.left?.roll);
        const rightRoll = Number(result?.right?.roll);
        if (!Number.isFinite(leftRoll) || !Number.isFinite(rightRoll)) return { ok: false, reason: '骰子系统未返回有效骰点' };
        const l = successLevel(leftRoll, leftTarget);
        const r = successLevel(rightRoll, rightTarget);
        const winner = l.level > r.level ? 'left' : l.level < r.level ? 'right' : command.tieRule === 'initiator_win' ? 'left' : command.tieRule === 'tie' ? 'tie' : 'right';
        const verdict = winner === 'left' ? `${leftName}胜出` : winner === 'right' ? `${rightName}胜出` : '双方平局';
        return { ok: true, line: `元叙事：${leftName}以【${command.left.attribute}】对抗${rightName}的【${command.right.attribute}】，1d100=${leftRoll}/${rightRoll}，目标=${leftTarget}/${rightTarget}，结果：${verdict}（${l.name} vs ${r.name}）。` };
    } catch (error) {
        return { ok: false, reason: String((error as Error)?.message ?? error ?? '检定执行失败') };
    }
}

/** 行动文本（补句号）+ 空格 + <meta:检定结果> 块；line 为空时只有行动文本 */
export function formatCheckMessage(display: string, line: string): string {
    const action = display.trim();
    const sentence = action && !/[。！？!?…]$/.test(action) ? `${action}。` : action;
    if (!line) return sentence;
    const block = `<${DICE_RESULT_TAG}>\n${line}\n</${DICE_RESULT_TAG}>`;
    return sentence ? `${sentence} ${block}` : block;
}
