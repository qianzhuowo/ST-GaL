// 难关：6 个日常难关模板（旧 challenge-foes.js），出招池按旧 card-templates.js SKILL_TEMPLATES 的形状与
// 档位伤害上限换算（旧 skillFromTemplate），血量与伤害倍率按旧 challenge-setup.js foeThickness 校准。
import { hash32 } from './random';
import { CHALLENGE_TIER_RULES, ENGINE_TIERS, foeSpeedFor } from './rules';
import type { Difficulty, Effect, FoeKey, FoeSkill, IntentKind } from './types';

export type SkillTemplateKey = 'slash' | 'heavy' | 'combo' | 'curse' | 'guard' | 'crush';

interface SkillTemplate {
    readonly intent: IntentKind;
    readonly label: string;
    readonly build: (cap: number) => Effect[];
    readonly weight: number;
    readonly cooldown: number;
}

/** 数值 = floor(档位伤害上限 × 比例)，至少 1。 */
const scaled = (base: number, ratio: number): number => Math.max(1, Math.floor(base * ratio));

/** 只登记 6 个难关用到的技能模板（旧 SKILL_TEMPLATES 的子集）。 */
export const SKILL_TEMPLATES: Readonly<Record<SkillTemplateKey, SkillTemplate>> = Object.freeze<Record<SkillTemplateKey, SkillTemplate>>({
    slash: { intent: 'attack', label: '施压', build: (n) => [{ op: 'damage', amount: scaled(n, 0.6), hits: 1, target: 'enemy' }], weight: 3, cooldown: 0 },
    heavy: { intent: 'attack', label: '重压', build: (n) => [{ op: 'damage', amount: scaled(n, 1), hits: 1, target: 'enemy' }], weight: 2, cooldown: 2 },
    combo: { intent: 'attack', label: '连番追问', build: (n) => [{ op: 'damage', amount: scaled(n, 0.3), hits: 2, target: 'enemy' }], weight: 2, cooldown: 0 },
    curse: { intent: 'debuff', label: '刁难', build: () => [{ op: 'status', status: 'weak', stacks: 2, target: 'enemy' }], weight: 1, cooldown: 2 },
    guard: { intent: 'defend', label: '拖延', build: (n) => [{ op: 'block', amount: scaled(n, 0.6), target: 'self' }], weight: 1, cooldown: 0 },
    crush: {
        intent: 'attack', label: '挑刺',
        build: (n) => [{ op: 'damage', amount: scaled(n, 0.5), hits: 1, target: 'enemy' }, { op: 'status', status: 'weak', stacks: 1, target: 'enemy' }],
        weight: 2, cooldown: 1,
    },
});

interface FoeTemplate {
    readonly name: string;
    readonly words: readonly string[];
    readonly domains: readonly string[];
    readonly skills: readonly (readonly [name: string, template: SkillTemplateKey])[];
}

export const CHALLENGE_FOES: Readonly<Record<FoeKey, FoeTemplate>> = Object.freeze({
    interviewer: { name: '面试官', words: ['面试', '面谈', '应聘', '答辩', '终面'], domains: ['话术'], skills: [['追问细节', 'slash'], ['沉默施压', 'curse'], ['抛出陷阱题', 'heavy'], ['不置可否', 'guard']] },
    judge: { name: '评委', words: ['评委', '比赛', '评审', '展览', '演出', '竞赛', '厨艺'], domains: ['烹饪', '艺术', '运动'], skills: [['挑剔点评', 'slash'], ['严苛打分', 'heavy'], ['冷眼旁观', 'curse'], ['不动声色', 'guard']] },
    counterpart: { name: '对方', words: ['和解', '和好', '道歉', '吵架', '冷战', '告白', '挽回', '表白'], domains: ['魅力', '照顾'], skills: [['冷处理', 'guard'], ['重提旧事', 'crush'], ['沉默以对', 'curse'], ['怒意未消', 'heavy']] },
    deadline: { name: '截稿', words: ['截稿', '赶稿', '交稿', '赶工', '工期', '死线', '来不及'], domains: ['应变', '家务'], skills: [['时间逼近', 'slash'], ['临时变卦', 'heavy'], ['越拖越紧', 'combo'], ['应接不暇', 'curse']] },
    elder: { name: '长辈', words: ['父母', '长辈', '家长', '说服', '爸', '妈', '亲戚'], domains: [], skills: [['不停唠叨', 'combo'], ['担忧顾虑', 'curse'], ['坚决反对', 'heavy'], ['拿定主意', 'guard']] },
    examiner: { name: '考官', words: ['考试', '考核', '测验', '考官', '笔试', '期末', '测试'], domains: ['学习'], skills: [['出难题', 'heavy'], ['连续发问', 'slash'], ['限定时间', 'curse'], ['不予提示', 'guard']] },
});

export const CHALLENGE_FOE_KEYS: readonly FoeKey[] = Object.freeze(['interviewer', 'judge', 'counterpart', 'deadline', 'elder', 'examiner']);
export const CHALLENGE_FOE_FALLBACK: FoeKey = 'elder';

export const isFoeKey = (value: unknown): value is FoeKey => typeof value === 'string' && (CHALLENGE_FOE_KEYS as readonly string[]).includes(value);

/** 事件名里的词优先，其次领域的默认难关，都没有取兜底难关。 */
export function pickFoe(event: string, domain: string): FoeKey {
    const text = String(event ?? '');
    for (const key of CHALLENGE_FOE_KEYS) if (CHALLENGE_FOES[key].words.some((word) => text.includes(word))) return key;
    for (const key of CHALLENGE_FOE_KEYS) if (CHALLENGE_FOES[key].domains.includes(domain)) return key;
    return CHALLENGE_FOE_FALLBACK;
}

export interface FoeStats {
    maxHp: number;
    damageScale: number;
    damageCap: number;
    speed: number;
    skills: FoeSkill[];
}

/** 难关数值：档位基础生命 × 档位倍率，再乘难度校准并不低于下限；伤害倍率同理取两位小数。 */
export function foeStatsFor(foe: FoeKey, difficulty: Difficulty): FoeStats {
    const rule = CHALLENGE_TIER_RULES[difficulty];
    const tier = ENGINE_TIERS[rule.engineTier];
    const baseHp = Math.max(1, Math.round(tier.hp * tier.hpScale));
    const baseDamage = Math.min(5, Math.round(tier.damageScale * 100) / 100);
    const skills = CHALLENGE_FOES[foe].skills.map(([name, key], index): FoeSkill => {
        const template = SKILL_TEMPLATES[key];
        return {
            id: `${foe}-s${index + 1}`,
            name,
            template: key,
            intent: template.intent,
            effects: template.build(tier.damageCap),
            weight: template.weight,
            cooldown: template.cooldown,
        };
    });
    return {
        maxHp: Math.max(rule.minHp, Math.round(baseHp * rule.hp)),
        damageScale: Math.round(baseDamage * rule.damage * 100) / 100,
        damageCap: tier.damageCap,
        speed: foeSpeedFor(rule.engineTier, foe, hash32(`speed:${foe}`)),
        skills,
    };
}
