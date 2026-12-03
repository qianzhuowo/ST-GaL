// 麻将牌面：纯代码画的 SVG，返回字符串。
// 图形移植自旧项目的 tileSvg/drawMan/drawPin/drawSou/drawBird/drawHonor/drawBack（原作者已授权），
// 由 DOM 节点改为拼字符串，另加一层可选的牌身底板，便于脱离旧样式表单独使用。

const INK = '#1c1b22';
const RED = '#cf1f2b';
const GREEN = '#15804a';
const BLUE = '#1f4e9e';
const IVORY = '#fffdf6';
const GOLD = '#e2a52b';
const DEEP: Record<string, string> = { [RED]: '#8c1119', [GREEN]: '#0c5530', [BLUE]: '#13336d' };
const SERIF = '"Hiragino Mincho ProN","Yu Mincho","Songti SC","STSong","Noto Serif CJK SC","Source Han Serif SC","Noto Serif SC",serif';
const MAN_FACE = ['', '一', '二', '三', '四', '伍', '六', '七', '八', '九'];
const B = BLUE;
const G = GREEN;
const R = RED;

type Pip = [number, number, number, string];
const PIN_PIPS: Record<number, Pip[]> = {
    2: [[30, 22, 11, G], [30, 58, 11, B]],
    3: [[15, 16, 9, B], [30, 40, 9, R], [45, 64, 9, G]],
    4: [[18, 22, 10, B], [42, 22, 10, G], [18, 58, 10, G], [42, 58, 10, B]],
    5: [[16, 16, 9, B], [44, 16, 9, G], [30, 40, 9, R], [16, 64, 9, G], [44, 64, 9, B]],
    6: [[18, 14, 8, G], [42, 14, 8, G], [18, 44, 8, R], [42, 44, 8, R], [18, 66, 8, R], [42, 66, 8, R]],
    7: [[13, 10, 6.6, G], [30, 17, 6.6, G], [47, 24, 6.6, G], [18, 46, 7.6, R], [42, 46, 7.6, R], [18, 66, 7.6, R], [42, 66, 7.6, R]],
    8: [[18, 11, 7.6, B], [42, 11, 7.6, B], [18, 30.5, 7.6, B], [42, 30.5, 7.6, B], [18, 49.5, 7.6, B], [42, 49.5, 7.6, B], [18, 69, 7.6, B], [42, 69, 7.6, B]],
    9: [[13, 15, 7.6, B], [30, 15, 7.6, B], [47, 15, 7.6, B], [13, 40, 7.6, R], [30, 40, 7.6, R], [47, 40, 7.6, R], [13, 65, 7.6, G], [30, 65, 7.6, G], [47, 65, 7.6, G]],
};
type Stick = [number, number, number, string, number?];
const SOU_STICKS: Record<number, Stick[]> = {
    2: [[30, 7, 31, G], [30, 42, 31, G]],
    3: [[30, 7, 31, G], [17, 42, 31, G], [43, 42, 31, G]],
    4: [[18, 7, 31, G], [42, 7, 31, G], [18, 42, 31, G], [42, 42, 31, G]],
    5: [[13, 7, 31, G], [47, 7, 31, G], [30, 24.5, 31, R], [13, 42, 31, G], [47, 42, 31, G]],
    6: [[14, 7, 31, G], [30, 7, 31, G], [46, 7, 31, G], [14, 42, 31, G], [30, 42, 31, G], [46, 42, 31, G]],
    7: [[30, 4, 21, R], [14, 30, 21, G], [30, 30, 21, G], [46, 30, 21, G], [14, 55, 21, G], [30, 55, 21, G], [46, 55, 21, G]],
    // 八索是一倒一正两个 M：两边四根竖直，中间四根斜着在牌心围成菱形。
    8: [[10.5, 7, 31, G], [23, 7, 31, G, 24], [37, 7, 31, G, -24], [49.5, 7, 31, G],
        [10.5, 42, 31, G], [23, 42, 31, G, -24], [37, 42, 31, G, 24], [49.5, 42, 31, G]],
    9: [[14, 4, 21, G], [30, 4, 21, R], [46, 4, 21, G], [14, 29.5, 21, G], [30, 29.5, 21, R], [46, 29.5, 21, G], [14, 55, 21, G], [30, 55, 21, R], [46, 55, 21, G]],
};

type Attrs = Record<string, string | number>;

const esc = (v: string | number): string =>
    String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function el(tag: string, attrs: Attrs | null, text?: string): string {
    const a = attrs ? Object.entries(attrs).map(([k, v]) => ` ${k}="${esc(v)}"`).join('') : '';
    return text == null ? `<${tag}${a}/>` : `<${tag}${a}>${esc(text)}</${tag}>`;
}

const f2 = (n: number): string => n.toFixed(2);

function glyph(x: number, y: number, size: number, fill: string, text: string, weight = 700): string {
    return el('text', { x, y, fill, 'text-anchor': 'middle', 'font-size': size, 'font-weight': weight, 'font-family': SERIF }, text);
}

function drawBack(): string {
    return el('rect', { x: 5, y: 5, width: 50, height: 70, rx: 5, fill: 'none', stroke: 'rgba(255,255,255,.4)', 'stroke-width': 1.2 })
        + `<g fill="#fff" fill-opacity=".94">`
        + el('path', { d: 'M30 39C23 29 12 28 12.5 37.5C13 46 23 45.5 30 39Z' })
        + el('path', { d: 'M30 39C37 29 48 28 47.5 37.5C47 46 37 45.5 30 39Z' })
        + el('path', { d: 'M28.6 40.5L21.5 55.5L25.6 54L27.2 58L31.2 41.5Z' })
        + el('path', { d: 'M31.4 40.5L38.5 55.5L34.4 54L32.8 58L28.8 41.5Z' })
        + '</g>'
        + el('path', { d: 'M28 38C23 33 17 32.5 16.5 37M32 38C37 33 43 32.5 43.5 37', fill: 'none', stroke: 'rgba(179,48,75,.55)', 'stroke-width': 1 })
        + el('ellipse', { cx: 30, cy: 39.5, rx: 3.6, ry: 3.3, fill: '#fff' });
}

function drawMan(n: number, red: boolean): string {
    return glyph(30, 35, 29, red ? RED : INK, MAN_FACE[n] ?? '', 800) + glyph(30, 71, 30, RED, '萬', 800);
}

function pip(cx: number, cy: number, r: number, color: string): string {
    return el('circle', { cx, cy, r, fill: color })
        + el('circle', { cx, cy, r: r * 0.8, fill: 'none', stroke: IVORY, 'stroke-width': r * 0.13, 'stroke-dasharray': `${f2(r * 0.36)} ${f2(r * 0.26)}` })
        + el('circle', { cx, cy, r: r * 0.56, fill: IVORY })
        + el('circle', { cx, cy, r: r * 0.4, fill: color })
        + el('circle', { cx, cy, r: r * 0.15, fill: IVORY });
}

function drawPin(n: number, red: boolean): string {
    if (n === 1) {
        let out = el('circle', { cx: 30, cy: 40, r: 22, fill: GREEN })
            + el('circle', { cx: 30, cy: 40, r: 18.6, fill: 'none', stroke: IVORY, 'stroke-width': 2.2, 'stroke-dasharray': '4.2 2.6' })
            + el('circle', { cx: 30, cy: 40, r: 15, fill: IVORY })
            + el('circle', { cx: 30, cy: 40, r: 12.6, fill: RED });
        for (let i = 0; i < 8; i += 1) {
            const a = (Math.PI / 4) * i;
            out += el('circle', { cx: f2(30 + Math.cos(a) * 8.6), cy: f2(40 + Math.sin(a) * 8.6), r: 2.2, fill: IVORY });
        }
        return out + el('circle', { cx: 30, cy: 40, r: 5, fill: BLUE }) + el('circle', { cx: 30, cy: 40, r: 1.8, fill: IVORY });
    }
    return (PIN_PIPS[n] ?? []).map(([cx, cy, r, color]) => pip(cx, cy, r, red ? RED : color)).join('');
}

function stick(x: number, y: number, h: number, color: string, tilt?: number): string {
    const w = tilt ? 7.4 : (h > 25 ? 9 : 8);
    const deep = DEEP[color] ?? color;
    let body = el('rect', { x: x - w / 2, y, width: w, height: h, rx: w / 2, fill: color })
        + el('rect', { x: x - w * 0.14, y: y + 2, width: w * 0.22, height: h - 4, rx: w * 0.11, fill: 'rgba(255,255,255,.38)' });
    for (const at of [y + 1.4, y + h / 2, y + h - 1.4]) {
        body += el('rect', { x: x - w / 2 - 0.5, y: at - 1.1, width: w + 1, height: 2.2, rx: 1.1, fill: deep });
    }
    return tilt ? `<g transform="rotate(${tilt} ${x} ${y + h / 2})">${body}</g>` : `<g>${body}</g>`;
}

function drawSou(n: number, red: boolean): string {
    return (SOU_STICKS[n] ?? []).map(([x, y, h, color, tilt]) => stick(x, y, h, red ? RED : color, tilt)).join('');
}

// 一索画开屏的孔雀：尾屏在身后向上展开成扇，两圈眼斑；身体、长颈和冠羽在扇前。
function drawBird(): string {
    let out = '';
    const add = (tag: string, attrs: Attrs): void => { out += el(tag, attrs); };
    const [cx, cy] = [30, 50];
    const at = (deg: number, rx: number, ry: number): [number, number] =>
        [cx + rx * Math.cos(deg * Math.PI / 180), cy - ry * Math.sin(deg * Math.PI / 180)];
    const [sx, sy] = at(-8, 27, 35);
    const [ex, ey] = at(188, 27, 35);
    add('path', { d: `M${cx} ${cy}L${f2(sx)} ${f2(sy)}A27 35 0 1 0 ${f2(ex)} ${f2(ey)}Z`, fill: DEEP[GREEN]! });
    add('path', { d: `M${f2(sx)} ${f2(sy)}A27 35 0 1 0 ${f2(ex)} ${f2(ey)}`, fill: 'none', stroke: GOLD, 'stroke-width': 0.7, 'stroke-opacity': '.85' });
    const eye = (deg: number, rx: number, ry: number, k: number): void => {
        const [x, y] = at(deg, rx, ry);
        const turn = `rotate(${f2(90 - deg)} ${f2(x)} ${f2(y)})`;
        add('ellipse', { cx: f2(x), cy: f2(y), rx: 2.5 * k, ry: 3.2 * k, fill: GOLD, transform: turn });
        add('ellipse', { cx: f2(x), cy: f2(y), rx: 1.7 * k, ry: 2.2 * k, fill: GREEN, transform: turn });
        add('ellipse', { cx: f2(x), cy: f2(y), rx: 1 * k, ry: 1.3 * k, fill: BLUE, transform: turn });
    };
    const outer = Array.from({ length: 11 }, (_, i) => -4 + i * 18.8);
    for (const deg of outer) {
        const [tx, ty] = at(deg, 25, 33);
        const [mx, my] = [cx + (tx - cx) * 0.6, cy + (ty - cy) * 0.6];
        const len = Math.hypot(tx - cx, ty - cy);
        const [px, py] = [-(ty - cy) / len * 2.6, (tx - cx) / len * 2.6];
        add('path', { d: `M${cx} ${cy}Q${f2(mx + px)} ${f2(my + py)} ${f2(tx)} ${f2(ty)}Q${f2(mx - px)} ${f2(my - py)} ${cx} ${cy}Z`, fill: '#1f9d63' });
        add('path', { d: `M${cx} ${cy}L${f2(tx)} ${f2(ty)}`, stroke: DEEP[GREEN]!, 'stroke-width': 0.45 });
    }
    for (const deg of outer) eye(deg, 23.5, 31, 1);
    for (let i = 0; i < 10; i += 1) eye(5.4 + i * 18.8, 15, 20, 0.8);
    add('path', { d: 'M27.6 65.5L26.8 72M26.8 72L24.8 73.2M26.8 72L27.8 73.6M32 65.8L32.4 72M32.4 72L30.6 73.4M32.4 72L34.2 73.2', fill: 'none', stroke: GOLD, 'stroke-width': 1.1, 'stroke-linecap': 'round' });
    add('path', { d: 'M24 49C20.5 55 22 64 29.5 66C36.5 67.5 39.5 60 37.5 53.5C36 48.5 28 45.5 24 49Z', fill: BLUE });
    add('path', { d: 'M23.6 35.5C22.6 41 23.4 46 25 50L32 49C30 45 29.4 40 30 35Z', fill: BLUE });
    add('path', { d: 'M29.5 51C35.5 49.5 40 54.5 39 60.5C38.4 64 35.4 66.4 32 65.4C30 61 29.2 56 29.5 51Z', fill: GREEN });
    add('path', { d: 'M31 54.4Q34 53 36.8 55M31.6 58Q34.8 56.6 38 58.6M32.6 61.6Q35.4 60.4 38.2 62', fill: 'none', stroke: IVORY, 'stroke-width': 0.75, 'stroke-opacity': '.55', 'stroke-linecap': 'round' });
    add('path', { d: 'M25.4 52Q23.8 56.4 25.6 61', fill: 'none', stroke: '#5b86d6', 'stroke-width': 0.8, 'stroke-opacity': '.7', 'stroke-linecap': 'round' });
    for (const [x, y] of [[23.8, 23.6], [26.8, 22.4], [29.8, 23.6]] as const) {
        add('path', { d: `M26.8 29.4L${x} ${y}`, stroke: BLUE, 'stroke-width': 0.7, 'stroke-linecap': 'round' });
        add('circle', { cx: x, cy: y, r: 1.15, fill: RED });
    }
    add('circle', { cx: 26.8, cy: 33.2, r: 4.4, fill: BLUE });
    add('path', { d: 'M24.2 31.6Q26.2 30.7 28.2 31.4M24.6 35.1Q26.2 35.8 28 34.9', fill: 'none', stroke: IVORY, 'stroke-width': 0.75, 'stroke-linecap': 'round' });
    add('path', { d: 'M22.7 32.3L18.6 33.8L22.8 35Z', fill: GOLD });
    add('circle', { cx: 26, cy: 33.2, r: 1.1, fill: INK });
    add('circle', { cx: 26.35, cy: 32.85, r: 0.38, fill: IVORY });
    return out;
}

function drawHonor(n: number): string {
    if (n === 5) {
        return el('rect', { x: 14, y: 16, width: 32, height: 48, rx: 3, fill: 'none', stroke: '#2f6fd0', 'stroke-width': 2.6 })
            + el('rect', { x: 18.5, y: 20.5, width: 23, height: 39, rx: 1.6, fill: 'none', stroke: '#2f6fd0', 'stroke-width': 1.1 });
    }
    const face = ['', '東', '南', '西', '北', '', '發', '中'][n] ?? '';
    const fill = n === 7 ? RED : (n === 6 ? GREEN : INK);
    return glyph(30, 54, 40, fill, face, 900);
}

export interface TileSvgOptions {
    /** 画牌身底板（象牙色牌面 / 酒红牌背），默认 true；交给自己的 CSS 画底时设 false。 */
    frame?: boolean;
    /** 附加到 <svg> 的 class */
    className?: string;
}

/** 全部 37 种牌面码（含 m0/p0/s0 赤五），按 万饼索字 顺序。 */
export const ALL_TILE_CODES: readonly string[] = [
    ...['m', 'p', 's'].flatMap((s) => ['1', '2', '3', '4', '0', '5', '6', '7', '8', '9'].map((n) => s + n)),
    ...['1', '2', '3', '4', '5', '6', '7'].map((n) => `z${n}`),
];

/** 牌码是否可画：m/p/s 0-9（0 为赤五），z1-7；'back' 为牌背。允许带 _*+=- 后缀。 */
export function isTileCode(code: string): boolean {
    return code === 'back' || /^(?:[mps]\d|z[1-7])$/.test(code.replace(/[_*+=-]/g, ''));
}

/** 生成一张牌的 SVG 字符串（viewBox 0 0 60 80）。code 为 majiang-core 牌码或 'back'。 */
export function tileSvg(code: string, opts: TileSvgOptions = {}): string {
    const frame = opts.frame !== false;
    const cls = ['igs-mj-svg', opts.className].filter(Boolean).join(' ');
    const open = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80" class="${esc(cls)}" aria-hidden="true">`;
    if (code === 'back') {
        const base = frame ? el('rect', { x: 0.5, y: 0.5, width: 59, height: 79, rx: 7, fill: '#b3304b', stroke: '#7a1d33', 'stroke-width': 1 }) : '';
        return `${open}${base}${drawBack()}</svg>`;
    }
    if (!isTileCode(code)) throw new Error(`未知牌码：${code}`);
    const raw = code.replace(/[_*+=-]/g, '');
    const suit = raw[0];
    const red = raw[1] === '0';
    const n = red ? 5 : Number(raw[1]);
    const base = frame ? el('rect', { x: 0.5, y: 0.5, width: 59, height: 79, rx: 7, fill: IVORY, stroke: '#cfc6b0', 'stroke-width': 1 }) : '';
    const body = suit === 'm' ? drawMan(n, red)
        : suit === 'p' ? drawPin(n, red)
            : suit === 's' ? (n === 1 ? drawBird() : drawSou(n, red))
                : drawHonor(n);
    return `${open}${base}${body}</svg>`;
}
