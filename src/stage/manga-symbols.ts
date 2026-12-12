// 漫画情绪符号（P15，移植自 qzGaLSystem igs-ui/fx-settings.js:33-95、285-288 与 fx-symbols.js:5-208）：
// 34 种符号、中文名、默认情绪词表与匹配规则只在这一处；SVG 是内联贴纸（白描边 + 墨线 + 主色 + 高光），颜色全走 CSS 变量，
// 固有色与部件动画在 styles/main.css 的 .stgal-fx-symbol（部件类名保留旧版的 igs-fx-*）。
// 开关与用户改过的词表存在 settings.sprite.symbols（stage/sprite-direction.ts），纵向头像旁的符号在 ui/layouts/LogLayout.vue。

/** 情绪命中按此顺序取第一个符号：同一个词出现在多张词表里时，排在前面的符号优先（旧版 MANGA_SYMBOL_KINDS） */
export const MANGA_SYMBOL_KINDS = [
    'anger', 'sweat', 'heart', 'surprise', 'silence', 'gloom', 'sparkle',
    'bulb', 'note', 'zzz', 'heartbreak', 'sigh', 'dizzy', 'fire', 'frost',
    'drool', 'chomp', 'munch', 'gulp', 'bloom', 'blush', 'spicy', 'steam', 'sour', 'aah', 'full', 'bubbles',
    'soul', 'raincloud', 'glint', 'darkface', 'tears', 'sweatfly', 'nosebleed',
] as const;
export type MangaSymbolKind = (typeof MANGA_SYMBOL_KINDS)[number];

export const MANGA_SYMBOL_LABELS: Readonly<Record<MangaSymbolKind, string>> = Object.freeze({
    anger: '青筋（怒）', sweat: '汗滴', heart: '爱心', surprise: '!?', silence: '……', gloom: '阴沉竖线', sparkle: '闪光',
    bulb: '灯泡（灵光）', note: '音符', zzz: 'Zzz（困）', heartbreak: '心碎', sigh: '叹气白烟', dizzy: '晕眩螺旋', fire: '火焰（燃）', frost: '寒气（发凉）',
    drool: '口水（嘴馋）', chomp: '啊呜（咬一口）', munch: '嚼嚼（咀嚼）', gulp: '咕咚（吞咽）', bloom: '小花（满足）', blush: '红晕', spicy: '喷火（辣）',
    steam: '哈气（烫）', sour: '皱巴线（酸）', aah: '「啊～」（喂食）', full: '满足白烟（饱）', bubbles: '咕嘟气泡（喝）',
    soul: '灵魂出窍', raincloud: '头顶乌云', glint: '眼镜反光', darkface: '脸上发黑', tears: '瀑布泪', sweatfly: '汗珠乱飞', nosebleed: '鼻血',
});

/** 默认情绪词表（旧版 MANGA_FX_DEFAULT_SYMBOLS，原样） */
export const MANGA_SYMBOL_DEFAULTS: Readonly<Record<MangaSymbolKind, readonly string[]>> = Object.freeze({
    anger: ['生气', '愤怒', '恼火', '气愤', '暴怒', '恼怒', '发火', '不爽'],
    sweat: ['尴尬', '无奈', '窘迫', '心虚', '慌张', '汗颜', '局促'],
    heart: ['心动', '喜欢', '爱慕', '陶醉', '着迷', '甜蜜', '痴迷'],
    surprise: ['疑惑', '困惑', '惊疑', '不解', '纳闷', '讶异'],
    silence: ['无语', '沉默', '语塞', '冷淡', '呆滞', '发呆'],
    gloom: ['阴沉', '郁闷', '沮丧', '失落', '绝望', '消沉', '黑脸'],
    sparkle: ['兴奋', '期待', '得意', '雀跃', '憧憬', '自豪'],
    bulb: ['恍然大悟', '灵光一闪', '灵机一动', '想到了', '明白了', '顿悟', '豁然开朗'],
    note: ['开心', '愉快', '高兴', '欢快', '轻快', '哼歌', '心情好'],
    zzz: ['困倦', '犯困', '困', '睡着', '打瞌睡', '睡意', '迷糊'],
    heartbreak: ['伤心', '心碎', '心痛', '难过', '悲伤', '失恋', '委屈'],
    sigh: ['叹气', '疲惫', '心累', '无力', '泄气', '放弃', '累'],
    dizzy: ['头晕', '头昏', '混乱', '晕乎乎', '懵', '转晕', '脑子一团乱'],
    fire: ['燃起来', '斗志', '热血', '干劲十足', '好胜', '嫉妒', '吃醋'],
    frost: ['冷汗', '发凉', '背脊发凉', '毛骨悚然', '胆寒', '吓僵', '冷场'],
    drool: ['嘴馋', '馋', '垂涎', '流口水', '饿', '饥饿', '肚子饿'],
    chomp: ['大口吃', '狼吞虎咽', '啊呜', '咬一口'],
    munch: ['咀嚼', '吃东西', '嚼', '津津有味'],
    gulp: ['吞咽', '咽口水', '一饮而尽'],
    bloom: ['满足', '美味', '好吃', '幸福', '享受'],
    blush: ['脸红', '羞红', '红晕', '面红'],
    spicy: ['辣', '好辣', '辣到'],
    steam: ['烫', '好烫', '烫嘴'],
    sour: ['酸', '好酸', '酸涩'],
    aah: ['喂食', '张嘴', '啊～'],
    full: ['吃饱', '饱', '撑', '心满意足'],
    bubbles: ['畅饮', '解渴', '喝'],
    soul: ['灵魂出窍', '魂飞魄散', '生无可恋', '傻眼'],
    raincloud: ['倒霉', '运气差', '心情低落', '愁云惨淡'],
    glint: ['推理', '算计', '看穿', '腹黑', '精明'],
    darkface: ['阴笑', '怒极反笑', '脸黑', '黑气'],
    tears: ['大哭', '嚎啕大哭', '泪流满面', '痛哭', '感动落泪'],
    sweatfly: ['手忙脚乱', '惊慌失措', '手足无措', '急得团团转'],
    // 鼻血只认字面词：AI 写出来才出，不靠联想
    nosebleed: ['鼻血', '流鼻血'],
});

export function defaultSymbolWords(): Record<MangaSymbolKind, string[]> {
    return Object.fromEntries(MANGA_SYMBOL_KINDS.map((k) => [k, [...MANGA_SYMBOL_DEFAULTS[k]]])) as Record<MangaSymbolKind, string[]>;
}

/** 情绪词 → 符号：按表序找第一张精确包含这个词的词表（旧版 pickMangaSymbol；开关由调用方判断）；没有为 null */
export function pickMangaSymbol(mood: string, words: Readonly<Record<MangaSymbolKind, readonly string[]>>): MangaSymbolKind | null {
    const target = mood.trim();
    if (!target) return null;
    return MANGA_SYMBOL_KINDS.find((kind) => words[kind]?.includes(target)) ?? null;
}

// ===== SVG（fx-symbols.js 原样；坐标系 100×100，viewBox 四周留白给外描边与冲击线） =====

// 描边型字形：同一路径叠三层（白边 → 墨线 → 主色），得到圆润的贴纸线条。
function strokeGlyph(d: string, width: number, cls = ''): string {
    return `<g class="igs-fx-g ${cls}" fill="none" stroke-linecap="round" stroke-linejoin="round">`
        + `<path class="igs-fx-rim" d="${d}" stroke-width="${width + 11}"/>`
        + `<path class="igs-fx-ink" d="${d}" stroke-width="${width + 5}"/>`
        + `<path class="igs-fx-line" d="${d}" stroke-width="${width}"/>`
        + '</g>';
}

// 填充型形状：白边垫底，主色填充带墨线轮廓，可附加高光；缩小的部件按比例加粗描边，保持同样的贴纸线宽。
// 摆位用外层 <g transform> 承担，动画 class 放内层——CSS transform 会覆盖元素自身的 transform 属性。
function fillShape(d: string, cls = '', extra = '', x = 0, y = 0, scale = 1): string {
    const k = 1 / Math.max(0.5, scale);
    const body = `<g class="igs-fx-g igs-fx-solid ${cls}" stroke-linejoin="round">`
        + `<path class="igs-fx-rim" d="${d}" stroke-width="${(12 * k).toFixed(1)}"/>`
        + `<path class="igs-fx-fill" d="${d}" stroke-width="${(4.5 * k).toFixed(1)}"/>`
        + extra
        + '</g>';
    return scale !== 1 || x || y ? `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>` : body;
}

const polar = (deg: number, r: number): string => {
    const a = deg * Math.PI / 180;
    return `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`;
};

// 冲击短线：符号弹出瞬间沿给定角度向外炸开的小线段，长短交替。
function rays(radius: number, angles: number[]): string {
    const d = angles.map((deg, i) => `M${polar(deg, radius)}L${polar(deg, radius + (i % 2 ? 7 : 11))}`).join('');
    return `<path class="igs-fx-burst" d="${d}" fill="none" stroke-width="4" stroke-linecap="round"/>`;
}

function burst(radius: number, count: number, from = -90): string {
    return rays(radius, Array.from({ length: count }, (_, i) => from + (360 / count) * i));
}

const HEART = 'M50 86C22 66 9 49 9 33C9 19 19 10 31 10C40 10 46 15 50 22C54 15 60 10 69 10C81 10 91 19 91 33C91 49 78 66 50 86Z';
// 心碎：沿锯齿裂缝把心形拆成左右两半，两半各自带描边，裂缝处自然露出白边。
const HEART_L = 'M50 86C22 66 9 49 9 33C9 19 19 10 31 10C40 10 46 15 50 22L44 38L54 52L44 66Z';
const HEART_R = 'M50 22C54 15 60 10 69 10C81 10 91 19 91 33C91 49 78 66 50 86L44 66L54 52L44 38Z';
const DROP = 'M50 8C50 8 78 44 78 62A28 28 0 0 1 22 62C22 44 50 8 50 8Z';
const STAR = 'M50 6Q55 45 94 50Q55 55 50 94Q45 55 6 50Q45 45 50 6Z';
const BULB = 'M50 8C31 8 18 22 18 40C18 52 25 60 31 66C35 70 36 73 36 76H64C64 73 65 70 69 66C75 60 82 52 82 40C82 22 69 8 50 8Z';
const BULB_BASE = 'M36 79H64V86Q64 93 57 93H43Q36 93 36 86Z';
const FLAME = 'M50 4C57 22 76 30 80 52C84 76 68 94 50 94C32 94 16 80 18 58C19 46 26 37 33 31C33 41 37 48 43 51C39 34 43 18 50 4Z';
const FLAME_IN = 'M50 46C55 57 65 62 65 75C65 86 58 92 50 92C42 92 35 86 35 77C35 69 41 64 44 56C46 62 48 65 51 65C49 58 48 52 50 46Z';
const PUFF = 'M30 70C16 70 10 60 14 51C8 42 16 30 28 33C30 22 44 17 53 25C60 16 76 20 77 33C88 34 93 46 86 55C92 64 84 74 72 71C66 79 50 79 44 72C40 74 34 73 30 70Z';
// 螺旋：交替圆心的半圆逐圈放大，圈距 12 保证三层描边叠起来仍留有缝隙。
const SPIRAL = 'M50 50a6 6 0 0 1 12 0a12 12 0 0 1 -24 0a18 18 0 0 1 36 0a24 24 0 0 1 -48 0a30 30 0 0 1 60 0';
// 音符：所有子路径同为顺时针，非零环绕下符头、符杆与符梁合成一个整体轮廓。
const noteHead = (cx: number, cy: number): string => `M${cx - 12} ${cy}a12 9 -20 1 1 24 0a12 9 -20 1 1 -24 0Z`;
const NOTE_PAIR = `${noteHead(34, 76)}${noteHead(74, 64)}M41 28H46V75H41ZM81 16H86V63H81ZM41 22L86 10V21L41 33Z`;
const NOTE = `${noteHead(40, 80)}M47 20H53V79H47ZM53 20Q74 28 72 50Q66 36 53 36Z`;
const GHOST = 'M50 12C30 12 22 28 24 46C25 62 20 74 30 82C34 74 38 84 44 76C48 86 54 78 58 84C64 74 70 84 76 72C80 58 76 46 76 36C76 22 66 12 50 12Z';
const SWEAT_DROP = 'M50 8Q72 40 72 58A22 22 0 0 1 28 58Q28 40 50 8Z';
const circle = (cx: number, cy: number, r: number): string => `M${cx - r} ${cy}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
const zee = (x: number, y: number, s: number): string => `M${x} ${y}h${s}l${-s} ${s}h${s}`;
// 六瓣冰晶：每条主干末端带一个 V 形分叉。
const SNOWFLAKE = [-90, -30, 30, 90, 150, 210]
    .map((deg) => `M50 50L${polar(deg, 40)}M${polar(deg - 22, 32)}L${polar(deg, 24)}L${polar(deg + 22, 32)}`)
    .join('');
const shine = (cx: number, cy: number, rx: number, ry: number, rot = -30): string => `<ellipse class="igs-fx-hi" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})"/>`;

// 波浪竖线：每条从 y0 起向下蜿蜒 n 个半波，pathLength=1 便于“从上往下画出”。
function wavyLine(x: number, y0: number, halves: number, amp: number, cls: string): string {
    let d = `M${x} ${y0}`;
    d += `q${amp} 6 0 12`;
    for (let i = 1; i < halves; i += 1) d += 't0 12';
    return `<g class="igs-fx-g igs-fx-wave ${cls}" fill="none" stroke-linecap="round">`
        + `<path class="igs-fx-rim" d="${d}" stroke-width="10" pathLength="1"/>`
        + `<path class="igs-fx-ink" d="${d}" stroke-width="4.5" pathLength="1"/>`
        + '</g>';
}

// 小花：五片圆瓣绕中心（同向圆弧，非零环绕下合成一个轮廓），花心另画一层。
const FLOWER = [-90, -18, 54, 126, 198].map((deg) => {
    const [x, y] = polar(deg, 20).split(' ').map(Number) as [number, number];
    return circle(x, y, 15);
}).join('');
const flowerCore = '<circle class="igs-fx-bloom-core" cx="50" cy="50" r="10" stroke-width="4"/>';
const BUBBLE_SPEECH = 'M14 14H86Q96 14 96 24V58Q96 68 86 68H40L26 84L30 68H14Q4 68 4 58V24Q4 14 14 14Z';
const BLUSH = (x: number): string => `M${x} 50a18 11 0 1 1 36 0a18 11 0 1 1 -36 0Z`;
const zigzag = (x: number, y: number, n: number, w = 8): string => `M${x} ${y}` + Array.from({ length: n }, (_, i) => `l${w} ${i % 2 ? 8 : -8}`).join('');

const BODIES: Record<MangaSymbolKind, string> = {
    anger: burst(44, 8, -67.5)
        + strokeGlyph('M42 12Q40 40 12 42M58 12Q60 40 88 42M42 88Q40 60 12 58M58 88Q60 60 88 58', 10, 'igs-fx-vein')
        + '<path class="igs-fx-hi-line" d="M40 20Q39 30 34 35M60 20Q61 30 66 35" fill="none" stroke-width="3" stroke-linecap="round"/>',
    sweat: fillShape(SWEAT_DROP, 'igs-fx-drop-a', shine(40, 58, 5, 10, 20))
        + fillShape(SWEAT_DROP, 'igs-fx-drop-b', shine(40, 58, 6, 11, 20), 66, 44, .42),
    heart: fillShape(HEART, 'igs-fx-heart-main', shine(30, 30, 8, 5, -35), 4, 14, .8)
        + fillShape(HEART, 'igs-fx-heart-b', shine(30, 30, 9, 6, -35), 68, 2, .3)
        + fillShape(HEART, 'igs-fx-heart-c', shine(30, 30, 9, 6, -35), 80, 34, .22),
    surprise: burst(46, 10, -90)
        + strokeGlyph('M26 16L28 56M27 80l0 .1', 13, 'igs-fx-bang')
        + strokeGlyph('M50 30Q50 14 67 14Q86 14 86 31Q86 43 73 48Q66 51 66 60M66 80l0 .1', 11, 'igs-fx-ques'),
    silence: '<g class="igs-fx-g igs-fx-solid igs-fx-bubble" stroke-linejoin="round">'
        + '<path class="igs-fx-rim" d="M16 22H84Q94 22 94 32V60Q94 70 84 70H40L24 84L28 70H16Q6 70 6 60V32Q6 22 16 22Z" stroke-width="10"/>'
        + '<path class="igs-fx-paper" d="M16 22H84Q94 22 94 32V60Q94 70 84 70H40L24 84L28 70H16Q6 70 6 60V32Q6 22 16 22Z" stroke-width="4"/>'
        + '</g>'
        + '<circle class="igs-fx-fill igs-fx-dot igs-fx-dot-1" cx="29" cy="46" r="7" stroke-width="3"/>'
        + '<circle class="igs-fx-fill igs-fx-dot igs-fx-dot-2" cx="50" cy="46" r="7" stroke-width="3"/>'
        + '<circle class="igs-fx-fill igs-fx-dot igs-fx-dot-3" cx="71" cy="46" r="7" stroke-width="3"/>',
    gloom: wavyLine(20, 4, 6, 7, 'igs-fx-wave-1')
        + wavyLine(40, 2, 8, 7, 'igs-fx-wave-2')
        + wavyLine(60, 4, 7, 7, 'igs-fx-wave-3')
        + wavyLine(80, 8, 5, 7, 'igs-fx-wave-4'),
    sparkle: burst(46, 8, -90)
        + fillShape(STAR, 'igs-fx-star-main', '<circle class="igs-fx-hi" cx="50" cy="50" r="5"/>', 8, 12, .72)
        + fillShape(STAR, 'igs-fx-star-b', '', 66, 2, .3)
        + fillShape(STAR, 'igs-fx-star-c', '', 72, 62, .24),
    bulb: rays(44, [-90, -130, -50, -170, -10])
        + '<g class="igs-fx-g igs-fx-bulb">'
        + fillShape(BULB, 'igs-fx-bulb-glass', shine(33, 30, 6, 11, 30)
            + '<path class="igs-fx-filament" d="M42 64V52L50 58L58 52V64" fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>')
        + fillShape(BULB_BASE, 'igs-fx-bulb-base', '<path class="igs-fx-filament" d="M40 86H60" fill="none" stroke-width="3" stroke-linecap="round"/>')
        + '</g>',
    note: fillShape(NOTE_PAIR, 'igs-fx-note-main', shine(30, 73, 5, 3, -20))
        + fillShape(NOTE, 'igs-fx-note-b', '', 2, 0, .34),
    zzz: strokeGlyph(zee(10, 66, 18), 6, 'igs-fx-z-1')
        + strokeGlyph(zee(34, 40, 24), 7, 'igs-fx-z-2')
        + strokeGlyph(zee(62, 8, 30), 8, 'igs-fx-z-3'),
    heartbreak: fillShape(HEART_L, 'igs-fx-break-l', shine(28, 30, 8, 5, -35))
        + fillShape(HEART_R, 'igs-fx-break-r'),
    sigh: fillShape(PUFF, 'igs-fx-puff', shine(40, 38, 9, 5, -15))
        + fillShape(circle(12, 84, 6), 'igs-fx-puff-b')
        + fillShape(circle(2, 96, 3.5), 'igs-fx-puff-c'),
    dizzy: strokeGlyph(SPIRAL, 3.5, 'igs-fx-spiral')
        + '<g class="igs-fx-orbit">'
        + fillShape(STAR, '', '', 74, 2, .24)
        + fillShape(STAR, '', '', 4, 72, .2)
        + '</g>',
    fire: fillShape(FLAME, 'igs-fx-flame', `<path class="igs-fx-flame-in" d="${FLAME_IN}"/>`),
    frost: burst(46, 6, -60)
        + strokeGlyph(SNOWFLAKE, 4, 'igs-fx-crystal')
        + fillShape(SWEAT_DROP, 'igs-fx-drop-b', shine(40, 58, 6, 11, 20), 70, 58, .34),
    // 进食分镜用的符号（也可被情绪词单独触发）：口水、啊呜、嚼嚼、咕咚、小花、红晕、喷火、哈气、皱巴线、啊～气泡、满足、咕嘟气泡。
    drool: strokeGlyph('M44 6Q46 22 50 32', 4, 'igs-fx-drool-line')
        + fillShape(DROP, 'igs-fx-drool', shine(40, 58, 6, 11, 20), 22, 28, .56),
    chomp: burst(46, 8, -67.5)
        + strokeGlyph('M16 34L28 48L40 34L52 48L64 34L76 48L84 38', 6, 'igs-fx-jaw-top')
        + strokeGlyph('M16 72L28 58L40 72L52 58L64 72L76 58L84 68', 6, 'igs-fx-jaw-bottom'),
    munch: strokeGlyph('M26 22Q46 50 26 78', 6, 'igs-fx-munch-a')
        + strokeGlyph('M50 32Q62 50 50 68', 6, 'igs-fx-munch-b')
        + fillShape(circle(78, 38, 6), 'igs-fx-crumb-a')
        + fillShape(circle(84, 62, 4.5), 'igs-fx-crumb-b'),
    gulp: strokeGlyph('M50 8q-10 9 0 18t0 18t0 18', 6, 'igs-fx-gulp')
        + strokeGlyph('M36 66L50 84L64 66', 7, 'igs-fx-gulp'),
    bloom: fillShape(FLOWER, 'igs-fx-bloom-main', flowerCore + shine(38, 32, 6, 4, -35), 8, 8, .78)
        + fillShape(FLOWER, 'igs-fx-bloom-b', flowerCore, 66, 0, .32)
        + fillShape(FLOWER, 'igs-fx-bloom-c', flowerCore, 74, 64, .26),
    blush: fillShape(BLUSH(4), 'igs-fx-blush', '<path class="igs-fx-hi-line" d="M12 56L18 44M21 56L27 44M30 56L36 44" fill="none" stroke-width="3" stroke-linecap="round"/>')
        + fillShape(BLUSH(60), 'igs-fx-blush', '<path class="igs-fx-hi-line" d="M68 56L74 44M77 56L83 44M86 56L92 44" fill="none" stroke-width="3" stroke-linecap="round"/>'),
    spicy: rays(44, [-40, -15, 15, 40])
        + `<g transform="rotate(90 50 50)">${fillShape(FLAME, 'igs-fx-spicy-flame', `<path class="igs-fx-flame-in" d="${FLAME_IN}"/>`)}</g>`,
    steam: strokeGlyph('M26 88q-9-10 0-20t0-20t0-20', 5, 'igs-fx-steam-a')
        + strokeGlyph('M50 92q-9-10 0-20t0-20t0-20t0-20', 5, 'igs-fx-steam-b')
        + strokeGlyph('M74 86q-9-10 0-20t0-20', 5, 'igs-fx-steam-c'),
    sour: strokeGlyph(zigzag(6, 26, 4), 4.5, 'igs-fx-sour-a')
        + strokeGlyph(zigzag(60, 18, 4), 4.5, 'igs-fx-sour-b')
        + strokeGlyph(zigzag(30, 82, 5), 4.5, 'igs-fx-sour-c'),
    aah: '<g class="igs-fx-g igs-fx-solid igs-fx-bubble igs-fx-aah" stroke-linejoin="round">'
        + `<path class="igs-fx-rim" d="${BUBBLE_SPEECH}" stroke-width="10"/>`
        + `<path class="igs-fx-paper" d="${BUBBLE_SPEECH}" stroke-width="4"/>`
        + '<text class="igs-fx-aah-text" x="50" y="53" text-anchor="middle" font-size="32" font-weight="900">啊～</text>'
        + '</g>'
        + fillShape(HEART, 'igs-fx-heart-b', '', 72, 64, .3),
    full: fillShape(PUFF, 'igs-fx-puff', shine(40, 38, 9, 5, -15))
        + fillShape(HEART, 'igs-fx-heart-b', '', 70, 0, .26)
        + fillShape(circle(12, 84, 6), 'igs-fx-puff-b'),
    bubbles: fillShape(circle(36, 72, 15), 'igs-fx-bub-a', shine(30, 66, 5, 3, -30))
        + fillShape(circle(64, 44, 11), 'igs-fx-bub-b', shine(60, 40, 4, 2.5, -30))
        + fillShape(circle(44, 16, 7), 'igs-fx-bub-c'),
    soul: fillShape(GHOST, 'igs-fx-soul', '<circle cx="42" cy="38" r="4" fill="#1b1b1b"/><circle cx="58" cy="38" r="4" fill="#1b1b1b"/>' + shine(36, 26, 6, 3, -30)),
    raincloud: fillShape(PUFF, 'igs-fx-puff', shine(40, 38, 9, 5, -15))
        + strokeGlyph('M30 82l-5 12M50 82l-5 12M70 82l-5 12', 3.5, 'igs-fx-rain'),
    glint: strokeGlyph('M8 46h32v16q0 10-10 10h-12q-10 0-10-10zM60 46h32v16q0 10-10 10h-12q-10 0-10-10zM40 52h20', 4, 'igs-fx-glasses')
        + fillShape(STAR, 'igs-fx-star-main', '', 12, 30, .36)
        + fillShape(STAR, 'igs-fx-star-b', '', 64, 30, .36),
    darkface: fillShape('M6 66Q6 14 50 14Q94 14 94 66Q50 54 6 66Z', 'igs-fx-shade')
        + strokeGlyph('M30 26v22M44 22v26M58 22v26M72 26v22', 2.5, 'igs-fx-shade-lines'),
    tears: strokeGlyph('M26 8Q20 50 30 94M74 8Q80 50 70 94', 10, 'igs-fx-tear'),
    sweatfly: fillShape(SWEAT_DROP, 'igs-fx-drop-a', '', 0, 6, .5)
        + fillShape(SWEAT_DROP, 'igs-fx-drop-b', '', 52, 0, .42)
        + fillShape(SWEAT_DROP, 'igs-fx-drop-c', '', 30, 50, .38),
    nosebleed: strokeGlyph('M50 8Q44 46 54 78', 9, 'igs-fx-bleed') + fillShape(SWEAT_DROP, 'igs-fx-drop-a', '', 34, 64, .32),
};

const svgOf = (body: string): string => `<svg class="igs-fx-svg" viewBox="-12 -12 124 124" aria-hidden="true" focusable="false">${body}</svg>`;

export const MANGA_SYMBOL_SVG: Readonly<Record<MangaSymbolKind, string>> = Object.freeze(
    Object.fromEntries(MANGA_SYMBOL_KINDS.map((kind) => [kind, svgOf(BODIES[kind])])) as Record<MangaSymbolKind, string>,
);
