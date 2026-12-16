// 情绪组：把模型写出的任意情绪词归到图包的表情槽。
// 预设与回退链移植自 qzGaLSystem scene/mood-groups.js（已获原作者授权）。

export interface LabelGroup {
    label: string;
    words: string[];
}

interface PresetEntry extends LabelGroup {
    /** 同方向的另一档：槽位缺图时按它回退（只走一层） */
    parents: string[];
}

const PRESET: PresetEntry[] = [
    { label: '平和', parents: [], words: ['平静', '淡然', '冷静', '沉稳', '从容', '坦然', '淡定', '放松', '安心', '惬意', '温和', '温馨', '温暖', '欣慰', '释然'] },
    { label: '喜悦', parents: ['平和'], words: ['开心', '高兴', '愉快', '欢喜', '欣喜', '愉悦', '微笑', '轻松', '甜蜜', '期待', '满足', '幸福', '享受', '感动', '陶醉', '沉醉'] },
    { label: '愤怒', parents: ['不满'], words: ['愤怒', '暴怒', '气愤', '愤慨', '暴躁', '怒吼', '震怒', '火大', '发火', '生气', '怒喝', '怒斥', '呵斥', '喝斥', '厉声', '咆哮', '吼叫'] },
    { label: '悲伤', parents: ['哭泣'], words: ['难过', '伤心', '伤心流泪', '失落', '低落', '沮丧', '惆怅', '忧伤', '心酸', '孤独', '寂寞', '失望'] },
    { label: '惊讶', parents: ['紧张'], words: ['惊讶', '吃惊', '震惊', '错愕', '愣住', '意外', '诧异', '惊愕', '目瞪口呆'] },
    { label: '害羞', parents: ['爱恋'], words: ['害羞', '羞涩', '脸红', '羞耻', '扭捏', '不好意思'] },
    { label: '紧张', parents: ['怀疑'], words: ['紧张', '焦虑', '不安', '忐忑', '慌张'] },
    { label: '思考', parents: ['平和'], words: ['思考', '沉思', '琢磨', '回忆', '疑惑', '困惑', '迷茫', '纠结', '犹豫', '若有所思'] },
    { label: '爱恋', parents: ['害羞'], words: ['喜欢', '爱慕', '心动', '倾慕', '迷恋', '宠溺', '温柔', '深情', '怜爱', '撒娇', '依恋', '黏人', '讨好', '央求', '卖萌', '求抱抱'] },
    { label: '嫌弃', parents: ['愤怒', '冷淡'], words: ['嫌弃', '厌恶', '反感', '排斥', '鄙视', '鄙夷', '不屑', '白眼', '冷哼'] },
    { label: '得意', parents: ['喜悦'], words: ['得意', '骄傲', '自豪', '自信', '傲慢', '炫耀', '嚣张', '挑衅', '嘲讽', '讥讽', '讽刺', '嗤笑', '讥笑', '冷笑', '揶揄', '戏谑', '阴阳怪气'] },
    { label: '冷淡', parents: ['平和', '嫌弃'], words: ['冷淡', '冷漠', '疏离', '无视', '敷衍', '爱答不理', '懒得理'] },
    { label: '大笑', parents: ['喜悦'], words: ['大笑', '狂喜', '欢呼', '畅快', '捧腹'] },
    { label: '哭泣', parents: ['悲伤'], words: ['哭泣', '落泪', '流泪', '哽咽', '大哭', '痛哭', '心痛', '悲痛', '痛苦', '崩溃'] },
    { label: '不满', parents: ['愤怒'], words: ['不满', '恼火', '窝火', '烦躁', '烦闷', '抱怨', '不服', '赌气', '闹别扭', '不悦', '吃醋', '嫉妒', '醋意', '眼红', '争宠'] },
    { label: '无奈', parents: ['平和'], words: ['无奈', '苦笑', '叹气', '扶额', '头疼', '认命', '哭笑不得', '无可奈何', '尴尬', '窘迫', '难堪', '冷场', '局促', '拘谨', '不自在', '假笑'] },
    { label: '心虚', parents: ['紧张'], words: ['心虚', '理亏', '愧疚', '内疚', '装傻', '搪塞', '支吾', '含糊其辞'] },
    { label: '委屈', parents: ['悲伤'], words: ['委屈', '憋屈', '冤枉', '受气', '不甘', '欲哭无泪'] },
    { label: '怀疑', parents: ['紧张'], words: ['怀疑', '猜疑', '狐疑', '戒备', '警惕', '提防', '防备', '审视', '试探', '敌意'] },
    { label: '动情', parents: ['爱恋'], words: ['动情', '情动', '迷离', '意乱情迷', '渴求', '燥热'] },
    { label: '害怕', parents: ['紧张'], words: ['害怕', '恐惧', '惊恐', '畏惧', '胆怯', '惧怕', '发抖', '吓坏'] },
    { label: '兴奋', parents: ['喜悦'], words: ['兴奋', '雀跃', '激动', '跃跃欲试', '迫不及待', '亢奋'] },
    { label: '担忧', parents: ['紧张'], words: ['担忧', '担心', '牵挂', '挂念', '忧虑', '放心不下'] },
    { label: '坚定', parents: ['平和'], words: ['坚定', '决心', '决然', '毅然', '果断', '斗志', '不屈'] },
    { label: '调皮', parents: ['得意'], words: ['调皮', '俏皮', '淘气', '顽皮', '坏笑', '捉弄', '狡黠', '恶作剧'] },
    { label: '默认', parents: [], words: ['无表情', '面无表情', '无语', '木然', '沉默', '默然', '麻木', '认真', '严肃', '发呆', '愣神', '呆滞'] },
];

const PRESET_BY_LABEL = new Map(PRESET.map((e) => [e.label, e]));

export const DEFAULT_MOOD_GROUPS: LabelGroup[] = PRESET.map((e) => ({ label: e.label, words: [...e.words] }));

export function normalizeGroups(value: unknown): LabelGroup[] {
    if (!Array.isArray(value)) return [];
    const out: LabelGroup[] = [];
    for (const item of value) {
        const label = String((item as LabelGroup)?.label ?? '').trim();
        if (!label) continue;
        const words = Array.isArray((item as LabelGroup).words)
            ? (item as LabelGroup).words.map((w) => String(w ?? '').trim()).filter(Boolean)
            : [];
        out.push({ label, words });
    }
    return out;
}

/** 合并组：同名组并词，新组追加 */
export function mergeGroups(base: readonly LabelGroup[], incoming: readonly LabelGroup[]): LabelGroup[] {
    const out = base.map((g) => ({ label: g.label, words: [...g.words] }));
    for (const group of incoming) {
        const found = out.find((g) => g.label === group.label);
        if (!found) out.push({ label: group.label, words: [...group.words] });
        else for (const w of group.words) if (!found.words.includes(w)) found.words.push(w);
    }
    return out;
}

/** 词 → 组名（组名本身或组词精确命中） */
export function resolveGroup(word: string, groups: readonly LabelGroup[]): string | null {
    const target = String(word ?? '').trim();
    if (!target) return null;
    const list = groups.length ? groups : DEFAULT_MOOD_GROUPS;
    for (const group of list) {
        if (group.label === target || group.words.includes(target)) return group.label;
    }
    return null;
}

/** 只查调用者给出的角色/造型槽；组内顺序由词表而非文件导入顺序决定。 */
export function matchMoodSlot(slots: Readonly<Record<string, unknown>>, mood: string, groups: readonly LabelGroup[]) {
    const target = String(mood ?? '').trim();
    const has = (key: string) => Object.hasOwn(slots, key) && Boolean(slots[key]);
    if (target && has(target)) return { slot: target, quality: 'exact' } as const;
    const list = groups.length ? groups : DEFAULT_MOOD_GROUPS;
    const group = resolveGroup(target, list);
    if (!group) return null;
    for (const label of [group, ...moodFallbackChain(group)]) {
        const words = list.find((entry) => entry.label === label)?.words;
        // 同一词登记到多组时，与请求侧一样遵守首组优先。
        const slot = has(label) ? label : words?.find((w) => has(w) && resolveGroup(w, list) === label);
        if (slot) return { slot, quality: label === group ? 'group' : 'tier-fallback' } as const;
    }
    return null;
}

/** 自由文本 → 组名：按表序找第一个「组词是文本子串」的组（时段、天气这类短语里夹着关键词的归类用；表序即优先级） */
export function findGroupIn(text: string, groups: readonly LabelGroup[]): string | null {
    const target = String(text ?? '').trim().toLowerCase();
    if (!target) return null;
    for (const group of groups) {
        if (group.words.some((w) => target.includes(w))) return group.label;
    }
    return null;
}

/** 同方向回退链（只一层） */
export function moodFallbackChain(label: string | null): string[] {
    if (!label) return [];
    const entry = PRESET_BY_LABEL.get(label);
    return entry ? entry.parents.filter((p) => p !== label) : [];
}
