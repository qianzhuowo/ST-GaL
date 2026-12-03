// 立直麻将的中文名表。役种表移植自旧项目（原作者已授权），补上了場風/自風。
// 不依赖 majiang 库，result.ts 等轻量代码可以单独引用。

export type PlayerId = 0 | 1 | 2 | 3;

export const PLAYER_IDS: readonly PlayerId[] = [0, 1, 2, 3];

/** 以玩家 id 为下标：0 是玩家自己，按出牌顺序依次为下家、对家、上家。 */
export const REL_ZH = ['自家', '下家', '对家', '上家'] as const;
export const WIND_ZH = ['东', '南', '西', '北'] as const;
export const NUM_ZH = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'] as const;
const HONOR_ZH = ['', '东', '南', '西', '北', '白', '发', '中'] as const;
const FENG_JA: Record<string, string> = { '東': '东', '南': '南', '西': '西', '北': '北' };

export const YAKU_ZH: Readonly<Record<string, string>> = {
    '立直': '立直',
    'ダブル立直': '两立直',
    '一発': '一发',
    '海底摸月': '海底摸月',
    '河底撈魚': '河底捞鱼',
    '嶺上開花': '岭上开花',
    '槍槓': '抢杠',
    '天和': '天和',
    '地和': '地和',
    '門前清自摸和': '门前清自摸和',
    '翻牌 白': '役牌 白',
    '翻牌 發': '役牌 发',
    '翻牌 中': '役牌 中',
    '平和': '平和',
    '断幺九': '断幺九',
    '一盃口': '一杯口',
    '三色同順': '三色同顺',
    '一気通貫': '一气通贯',
    '混全帯幺九': '混全带幺九',
    '七対子': '七对子',
    '対々和': '对对和',
    '三暗刻': '三暗刻',
    '三槓子': '三杠子',
    '三色同刻': '三色同刻',
    '混老頭': '混老头',
    '小三元': '小三元',
    '混一色': '混一色',
    '純全帯幺九': '纯全带幺九',
    '二盃口': '二杯口',
    '清一色': '清一色',
    '国士無双十三面': '国士无双十三面',
    '国士無双': '国士无双',
    '四暗刻単騎': '四暗刻单骑',
    '四暗刻': '四暗刻',
    '大三元': '大三元',
    '大四喜': '大四喜',
    '小四喜': '小四喜',
    '字一色': '字一色',
    '緑一色': '绿一色',
    '清老頭': '清老头',
    '四槓子': '四杠子',
    '純正九蓮宝燈': '纯正九莲宝灯',
    '九蓮宝燈': '九莲宝灯',
    'ドラ': '宝牌',
    '赤ドラ': '赤宝牌',
    '裏ドラ': '里宝牌',
};

export const PINGJU_ZH: Readonly<Record<string, string>> = {
    '荒牌平局': '荒牌流局',
    '流し満貫': '流局满贯',
    '九種九牌': '九种九牌',
    '四家立直': '四家立直',
    '四風連打': '四风连打',
    '四開槓': '四杠散了',
    '三家和': '三家和',
};

/** majiang-core 的役名 → 中文；場風/自風带风名，其余查表，查不到原样返回。 */
export function yakuZh(name: string): string {
    const hit = YAKU_ZH[name];
    if (hit) return hit;
    const feng = /^(場風|自風) (.)$/.exec(name);
    if (feng) return `${feng[1] === '場風' ? '场风' : '自风'} ${FENG_JA[feng[2] ?? ''] ?? feng[2]}`;
    return name;
}

export function pingjuZh(name: string): string {
    return PINGJU_ZH[name] ?? name;
}

/** 东一局、南二局……；本场数另给。 */
export function roundLabel(zhuangfeng: number, jushu: number): string {
    return `${WIND_ZH[zhuangfeng % 4]}${NUM_ZH[(jushu % 4) + 1]}局`;
}

/** 牌码（m1/p0/z7，可带 _*+=- 后缀）→ 中文牌名，如“五万（赤）”“白”。 */
export function tileName(code: string): string {
    const raw = code.replace(/[_*+=-]/g, '');
    const suit = raw[0];
    const n = raw[1] ?? '';
    if (suit === 'z') return HONOR_ZH[+n] ?? '牌';
    const red = n === '0';
    const num = red ? '五' : (NUM_ZH[+n] ?? '');
    const kind = suit === 'm' ? '万' : suit === 'p' ? '筒' : '索';
    return `${num}${kind}${red ? '（赤）' : ''}`;
}
