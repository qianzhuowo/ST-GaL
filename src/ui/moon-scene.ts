// 所有坐标以当前舞台为准；画面变化时只重绘山水和局部墨色，不移动原图。
export function mountMoon(root: HTMLElement, photo: HTMLImageElement | undefined, clear: boolean) {
    const land = root.querySelector<HTMLElement>(".river")!, canvas = land.querySelector("canvas")!, ctx = canvas.getContext("2d")!, boat = land.querySelector("svg")!;
    const art = root.querySelector<HTMLElement>(".picture")!, work = art.querySelector("canvas")!, brush = work.getContext("2d")!;
    let seed = 43, col = '';
    const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)"), { sin, cos, PI } = Math;
    // 倒影只读取当帧山景，逐行折射，避免回读已绘制的水面。
    const mirror = document.createElement("canvas");
    let layers: HTMLCanvasElement[], w: number, h: number, line: number, t = 0, last = 0, raf = 0;
    function draw() {
        if (!land.clientWidth || !land.clientHeight)
            return;
        fit();
        w = canvas.width = land.clientWidth * 2;
        h = canvas.height = land.clientHeight * 2;
        line = Math.floor(h * 0.64);
        seed = 43;
        col = getComputedStyle(land).color;
        layers = Array.from({ length: 4 }, (_, k) => {
            const tile = document.createElement("canvas");
            tile.width = w;
            tile.height = line;
            const c = tile.getContext("2d")!;
            const a = line * (0.91 - 0.18 * k), phase = 1.8 * k, cycles = Math.max(2, Math.round(w / h * 0.57) + k);
            const g = c.createLinearGradient(0, line - a, 0, line);
            g.addColorStop(0, col);
            g.addColorStop(0.62, col);
            g.addColorStop(1, k < 3 ? "transparent" : col);
            c.fillStyle = g;
            c.globalAlpha = 0.17 + 0.065 * k;
            c.beginPath();
            c.moveTo(0, line);
            for (let x = 0; x < w; x++) {
                let u = x / w * 2 * PI, v = u * cycles + phase + 0.84 * sin(3 * u + k) + 0.46 * sin(7 * u + phase), y = line - a * (0.47 + 0.1 * sin(2 * u + phase) + 0.21 * cos(v) + 0.1 * cos(v * 2 + phase) + 0.06 * sin(u * 17) + 0.033 * sin(u * 43) + 0.019 * sin(u * 103) + 0.03 * r());
                c.lineTo(x, y);
                c.globalAlpha = 0.08 * r();
                c.fillStyle = col;
                c.save();
                c.translate(x, y);
                c.rotate(0.52 * sin(u * 17 + k) + 0.26 * r());
                c.fillRect(0, 0, 1 + r() * 2, r() * a * 0.43);
                c.restore();
                c.fillRect(x, y - 4 * r(), r() * 5, r() * 4);
            }
            c.lineTo(w, line);
            c.globalAlpha = 0.16 + 0.06 * k;
            c.fillStyle = g;
            c.fill();
            return tile;
        });
        resume();
    }
    function paint() {
        ink(t);
        ctx.clearRect(0, 0, w, h);
        ctx.globalAlpha = 1;
        layers.forEach((tile, k) => { let x = -t * [2, 4, 9, 17][k]! % w; ctx.drawImage(tile, x, 0); ctx.drawImage(tile, x + w, 0); });
        const ref = mirror.getContext("2d")!;
        if (mirror.width !== w || mirror.height !== line) {
            mirror.width = w;
            mirror.height = line;
        }
        ref.clearRect(0, 0, w, line);
        ref.drawImage(canvas, 0, 0);
        let d = h - line;
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.105;
        ctx.fillRect(0, line, w, d);
        for (let y = 0; y < d; y += 2) {
            let f = y / d, offset = (2 + 17 * f) * (sin(t * 2 + y * 0.52) + 0.49 * cos(y * 5 - t));
            ctx.globalAlpha = (1 - 0.8 * f) * (0.55 + 0.17 * sin(y * 18 + t));
            ctx.drawImage(mirror, 0, line - 2 - Math.floor(f * (line - 2) * 0.83), w, 2, offset, line + y, w, 2);
        }
        seed = 80;
        for (let i = 0; i < w * 0.22; i++) {
            let f = r(), x = (r() * (w + 80) - t * (12 + 34 * f)) % (w + 80);
            if (x < 0)
                x += w + 80;
            ctx.globalAlpha = (0.32 + 0.29 * sin(t * 1.6 + i)) * (1 - f * 0.45);
            ctx.fillStyle = i % 4 ? "#fffdf1" : "#b3854a";
            ctx.fillRect(x - 60, line + d * f, 3 + r() * (13 + f * 43), 1 + 2 * f);
        }
        boat.style.transform = `translate(${Math.min(w * 0.034, 56) * sin(t * 0.09)}px,${1.35 * sin(t * 1.6)}px) rotate(${1.2 * sin(t * 1.7)}deg)`;
    }
    function frame(now: number) {
        if (now - last >= 40) {
            if (last) t += (now - last) / 1000;
            last = now;
            paint();
        }
        raf = requestAnimationFrame(frame);
    }
    function resume() {
        cancelAnimationFrame(raf);
        last = 0;
        root.classList.toggle('paused', document.hidden);
        if (!layers || document.hidden) return;
        paint();
        if (!reduce.matches) raf = requestAnimationFrame(frame);
    }
    let source: [number, number, number, number], matte: ReturnType<typeof makeInk> | undefined;
    function fit() {
        if (!photo?.naturalWidth) {
            work.width = 0;
            return;
        }
        const ratio = photo.naturalWidth / photo.naturalHeight, W = art.clientWidth, H = art.clientHeight, q = ratio * H / W;
        const limit = clear ? 1.28 : 1 + 0.225 * Math.min(1, ratio / 0.65, 1.9 / ratio);
        const zoom = Math.min(limit, Math.max(q, 1 / q) ** 0.72);
        const A = W * Math.min(1, q * zoom), B = H * Math.min(1, zoom / q), scale = Math.min(2, 1120 / Math.max(A, B));
        work.style.width = A + "px";
        work.style.height = B + "px";
        work.width = Math.round(A * scale);
        work.height = Math.round(B * scale);
        const Y = Math.max(work.height, work.width / ratio), X = Y * ratio;
        source = [(work.width - X) * 0.43, (work.height - Y) * (clear ? 0 : 0.36), X, Y];
        matte ??= makeInk(clear);
        inkTime = -1;
    }
    let inkTime = -1;
    function makeInk(clear: boolean) {
        const N = 480, sheet = document.createElement("canvas");
        sheet.width = sheet.height = N;
        const c = sheet.getContext("2d")!, pixels = c.createImageData(N, N), patches: Array<[
            number,
            number,
            number,
            number
        ]> = [];
        seed = 321;
        // 固定两组多尺度纹理；只记录边缘有差异的像素。
        function field() {
            let out = new Float32Array(N * N);
            for (const [size, gain] of [[6, 0.044], [14, 0.042], [35, 0.031], [81, 0.018], [195, 0.012], [461, 0.011]] as const) {
                const a = Float32Array.from({ length: (size + 1) ** 2 }, () => r() * 2 - 1);
                for (let j = 0; j < N; j++)
                    for (let i = 0; i < N; i++) {
                        let u = i / N * size, v = j / N * size, k = (v | 0) * (size + 1) + (u | 0), p = k + size + 1;
                        u %= 1;
                        v %= 1;
                        out[j * N + i] = out[j * N + i]! + gain * ((1 - v) * (a[k]! * (1 - u) + u * a[k + 1]!) + v * (a[p]! * (1 - u) + u * a[p + 1]!));
                    }
            }
            return out;
        }
        const A = field(), B = field(), grain = field(), clamp = (x: number) => Math.max(0, Math.min(1, x));
        for (let k = 0; k < N * N; k++) {
            let x = k % N / (N - 1), y = (k / N | 0) / (N - 1), edge = clear ? 1 - y : Math.min(x, 1 - x, y, 1 - y), d = clear ? 0.95 - y : 0.47 - (Math.abs(x - 0.5) ** 3.5 + Math.abs(y - 0.5) ** 3.5) ** (1 / 3.5);
            if (!clear)
                d += 0.029 * clamp((y - 0.74) * 7);
            d += grain[k]! * 0.85 - (clear ? 0.03 : 0.031);
            const alpha = (n: number) => 255 * clamp(edge * 50) * (0.66 * clamp(0.5 + n * 38) + 0.34 * clamp(0.5 + n * 8));
            const a = alpha(d + A[k]!), b = alpha(d + B[k]!), i = 4 * k + 3;
            pixels.data[i] = a;
            if (Math.abs(a - b) > 1)
                patches.push([i, a, b - a, Math.floor(28 * (1 + sin(x * 13 + y * 18 + grain[k]! * 6)))]);
        }
        return (time: number) => {
            const mix = Array.from({ length: 58 }, (_, i) => 0.5 + 0.5 * sin(i * 0.22 + time * (0.83 + 0.27 * cos(i))));
            for (const [i, a, b, p] of patches) pixels.data[i] = a + b * mix[p]!;
            c.putImageData(pixels, 0, 0);
            return sheet;
        };
    }
    function ink(time: number) {
        if (!photo || !matte || time - inkTime < 0.08) return;
        inkTime = time;
        brush.globalCompositeOperation = "copy";
        brush.drawImage(photo, ...source);
        brush.globalCompositeOperation = "destination-in";
        brush.drawImage(matte(time), 0, 0, work.width, work.height);
    }
    const observer = new ResizeObserver(draw);
    observer.observe(root);
    document.addEventListener("visibilitychange", resume);
    reduce.addEventListener("change", resume);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", resume); reduce.removeEventListener("change", resume); };
}
