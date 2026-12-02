// 抠图：从四边做洪水填充，去掉与背景色相近且与边缘连通的像素；边缘一圈做羽化。
// 只处理「纯色背景」的立绘（立绘 DNA 的构图固定 white background）。纯函数，便于测试。

export interface CutoutOptions {
    /** 颜色距离阈值（0-255 的欧氏距离），越大去得越多 */
    tolerance: number;
    /** 羽化：前景边缘像素按与背景色的距离给半透明 */
    feather: boolean;
}

export const DEFAULT_CUTOUT: CutoutOptions = { tolerance: 40, feather: true };

/** 背景色：取四角各 4×4 的中位数 */
function sampleBackground(data: Uint8ClampedArray, w: number, h: number): [number, number, number] {
    const rs: number[] = [];
    const gs: number[] = [];
    const bs: number[] = [];
    const corners = [[0, 0], [w - 4, 0], [0, h - 4], [w - 4, h - 4]];
    for (const [cx, cy] of corners) {
        for (let y = Math.max(0, cy!); y < Math.min(h, cy! + 4); y++) {
            for (let x = Math.max(0, cx!); x < Math.min(w, cx! + 4); x++) {
                const i = (y * w + x) * 4;
                rs.push(data[i]!);
                gs.push(data[i + 1]!);
                bs.push(data[i + 2]!);
            }
        }
    }
    const median = (a: number[]) => a.sort((p, q) => p - q)[a.length >> 1] ?? 255;
    return [median(rs), median(gs), median(bs)];
}

/** 原地修改 RGBA 数据，返回被去掉的像素数 */
export function removeBackground(data: Uint8ClampedArray, w: number, h: number, opts: CutoutOptions = DEFAULT_CUTOUT): number {
    const [br, bg, bb] = sampleBackground(data, w, h);
    const tol2 = opts.tolerance * opts.tolerance;
    const dist2 = (p: number) => {
        const i = p * 4;
        const dr = data[i]! - br;
        const dg = data[i + 1]! - bg;
        const db = data[i + 2]! - bb;
        return dr * dr + dg * dg + db * db;
    };
    const seen = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0;
    let tail = 0;
    const push = (p: number) => {
        if (seen[p]) return;
        seen[p] = 1;
        if (dist2(p) <= tol2) queue[tail++] = p;
    };
    for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
    for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
    const bgMask = new Uint8Array(w * h);
    while (head < tail) {
        const p = queue[head++]!;
        bgMask[p] = 1;
        const x = p % w;
        const y = (p / w) | 0;
        if (x > 0) push(p - 1);
        if (x < w - 1) push(p + 1);
        if (y > 0) push(p - w);
        if (y < h - 1) push(p + w);
    }
    let removed = 0;
    for (let p = 0; p < w * h; p++) {
        if (bgMask[p]) {
            data[p * 4 + 3] = 0;
            removed++;
        }
    }
    if (opts.feather) {
        // 与背景相邻的前景像素：距离越接近背景色越透明（消除白边）
        const edge = tol2 * 4;
        for (let p = 0; p < w * h; p++) {
            if (bgMask[p]) continue;
            const x = p % w;
            const y = (p / w) | 0;
            const touches = (x > 0 && bgMask[p - 1]) || (x < w - 1 && bgMask[p + 1]) || (y > 0 && bgMask[p - w]) || (y < h - 1 && bgMask[p + w]);
            if (!touches) continue;
            const d = dist2(p);
            if (d < edge) data[p * 4 + 3] = Math.round((data[p * 4 + 3]! * Math.sqrt(d)) / Math.sqrt(edge));
        }
    }
    return removed;
}

/** 浏览器：图片 Blob → 抠图后的 PNG Blob */
export async function cutoutBlob(blob: Blob, opts: CutoutOptions = DEFAULT_CUTOUT): Promise<Blob> {
    const bitmap = await createImageBitmap(blob);
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    if (!g) throw new Error('无法创建画布');
    g.drawImage(bitmap, 0, 0);
    bitmap.close?.();
    const image = g.getImageData(0, 0, canvas.width, canvas.height);
    removeBackground(image.data, canvas.width, canvas.height, opts);
    g.putImageData(image, 0, 0);
    return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('导出 PNG 失败'))), 'image/png'));
}
