// 生成随扩展分发的字体分片：assets/fonts/<目录>/{*.woff2, font.css, manifest.json, LICENSE.txt}
// 用法：node scripts/build-fonts.mjs [--old <qzGaLSystem/app 目录>]（只需在更换字体或调整范围时跑一次，产物进仓库）
//
// 范围（方案 A+D）：每套字体只带一个字重；只保留覆盖完整 GB2312（ASCII + 符号区 + 一级 + 二级汉字）的分片，
// 其余字由浏览器回退到皮肤字体栈的下一个字体 / 系统字体。
// - 旧版已切好的字体（qzGaLSystem/app/dist/fonts/<名>/ + src/visual/igs-ui/assets/font-slices/<名>.json）：按清单筛分片、原样拷贝；
// - 旧版没切的得意黑：用旧版 scripts/split-fonts.js 同一套方式（cn-font-split 7.4.3 切片 + brotli 11 重压缩 woff2 数据流）切一次再筛。
// 移植自 qzGaLSystem（原作者授权）：scripts/split-fonts.js、scripts/font-slices.js。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'assets', 'fonts');
const argOld = process.argv.indexOf('--old');
const OLD = path.resolve(argOld > 0 ? process.argv[argOld + 1] : path.join(ROOT, '..', 'qzGaLSystem', 'app'));
const OLD_SLICES = path.join(OLD, 'dist', 'fonts');
const OLD_MANIFESTS = path.join(OLD, 'src', 'visual', 'igs-ui', 'assets', 'font-slices');
const OLD_SOURCES = path.join(OLD, 'src', 'visual', 'igs-ui', 'assets', 'fonts');
const MAX_TOTAL = 15 * 1024 * 1024;

/** 与 src/fonts/catalog.ts 的 BUNDLED_FONTS 一一对应（dir / family 必须一致） */
const FONTS = [
    { dir: 'igs-rounded', family: 'IGS Rounded', source: 'nowar-rounded-bliz-400.ttf', license: 'OFL.txt' },
    { dir: 'lxgw-wenkai', family: 'LXGW WenKai', source: 'LXGWWenKai-Regular.ttf', license: 'LXGW-OFL.txt' },
    { dir: 'source-han-serif-cn', family: 'Source Han Serif CN', source: 'SourceHanSerifCN-Regular.otf', license: 'SourceHanSerifCN-LICENSE.txt' },
    { dir: 'chill-round-f', family: 'ChillRoundF', source: 'ChillRoundFRegular.otf', license: 'ChillRoundF-OFL.txt' },
    { dir: 'smiley-sans', family: 'Smiley Sans', source: 'SmileySans-Oblique.ttf', license: 'SmileySans-OFL.txt', split: true },
    // 马善政：旧版只有整包 woff2（旧版族名 IGS-MaShanZheng，皮肤字体栈沿用），同得意黑切一次；woff2 的 name 表在压缩流里，版本号手写
    { dir: 'ma-shan-zheng', family: 'IGS-MaShanZheng', source: 'MaShanZheng-Regular.woff2', license: 'MaShanZheng-OFL.txt', split: true, meta: { family: 'Ma Shan Zheng', version: 'Version 2.003', copyright: 'Copyright 2018 The MaShanZheng Project Authors' } },
];
// --only <目录>：只重建这一套（其余已在仓库里的不动）
const argOnly = process.argv.indexOf('--only');
const ONLY = argOnly > 0 ? process.argv[argOnly + 1] : '';

// ---- GB2312 字符集 ----
function gb2312CodePoints() {
    const dec = new TextDecoder('gbk');
    const set = new Set();
    for (let c = 0x20; c < 0x7f; c++) set.add(c);
    const rows = [[0xa1, 0xa9], [0xb0, 0xf7]];
    for (const [from, to] of rows) {
        for (let a = from; a <= to; a++) {
            for (let b = 0xa1; b <= 0xfe; b++) {
                const ch = dec.decode(new Uint8Array([a, b]));
                if ([...ch].length === 1 && ch !== '\uFFFD') set.add(ch.codePointAt(0));
            }
        }
    }
    return set;
}

function parseRange(range) {
    return range.split(',').map((part) => {
        const [a, b] = part.trim().replace(/^U\+/i, '').split('-');
        return [parseInt(a, 16), parseInt(b ?? a, 16)];
    });
}

function coversAny(range, codePoints) {
    const spans = parseRange(range);
    for (const c of codePoints) for (const [a, b] of spans) if (c >= a && c <= b) return true;
    return false;
}

// ---- 字体元数据（name 表：1 族名、5 版本） ----
function readNames(buf) {
    const numTables = buf.readUInt16BE(4);
    for (let i = 0; i < numTables; i++) {
        const entry = 12 + i * 16;
        if (buf.toString('latin1', entry, entry + 4) !== 'name') continue;
        const offset = buf.readUInt32BE(entry + 8);
        const count = buf.readUInt16BE(offset + 2);
        const strings = offset + buf.readUInt16BE(offset + 4);
        const names = {};
        for (let j = 0; j < count; j++) {
            const rec = offset + 6 + j * 12;
            const platform = buf.readUInt16BE(rec);
            const lang = buf.readUInt16BE(rec + 4);
            const id = buf.readUInt16BE(rec + 6);
            const len = buf.readUInt16BE(rec + 8);
            const off = strings + buf.readUInt16BE(rec + 10);
            if (platform !== 3 || lang !== 0x409 || names[id]) continue;
            const raw = buf.subarray(off, off + len);
            let s = '';
            for (let k = 0; k + 1 < raw.length; k += 2) s += String.fromCharCode(raw.readUInt16BE(k));
            names[id] = s;
        }
        return { family: names[1] ?? '', version: names[5] ?? '', copyright: names[0] ?? '' };
    }
    return { family: '', version: '', copyright: '' };
}

const sha = (buf, n = 8) => createHash('sha256').update(buf).digest('hex').slice(0, n);

// ---- 旧版 font-slices.js：只重压 woff2 的 brotli 数据流，表结构与字形原样保留 ----
function readBase128(buf, pos) {
    let value = 0;
    for (let i = 0; i < 5; i += 1) {
        const byte = buf[pos];
        pos += 1;
        value = value * 128 + (byte & 0x7f);
        if (!(byte & 0x80)) return [value, pos];
    }
    throw new Error('Invalid WOFF2 UIntBase128.');
}

function rebrotliWoff2(buf) {
    if (buf.toString('latin1', 0, 4) !== 'wOF2') throw new Error('Not a WOFF2 font.');
    const numTables = buf.readUInt16BE(12);
    const compressedLength = buf.readUInt32BE(20);
    if (buf.readUInt32BE(32) || buf.readUInt32BE(40) || buf.toString('latin1', 4, 8) === 'ttcf') return buf;
    let pos = 48;
    for (let i = 0; i < numTables; i += 1) {
        const flags = buf[pos];
        pos += 1;
        const tagIndex = flags & 0x3f;
        const version = flags >> 6;
        if (tagIndex === 63) pos += 4;
        [, pos] = readBase128(buf, pos);
        const transformed = tagIndex === 10 || tagIndex === 11 ? version === 0 : version !== 0;
        if (transformed) [, pos] = readBase128(buf, pos);
    }
    const raw = zlib.brotliDecompressSync(buf.subarray(pos, pos + compressedLength));
    const next = zlib.brotliCompressSync(raw, {
        params: {
            [zlib.constants.BROTLI_PARAM_MODE]: zlib.constants.BROTLI_MODE_FONT,
            [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
            [zlib.constants.BROTLI_PARAM_LGWIN]: 24,
            [zlib.constants.BROTLI_PARAM_SIZE_HINT]: raw.length,
        },
    });
    if (next.length >= compressedLength) return buf;
    const length = (pos + next.length + 3) & ~3;
    const out = Buffer.alloc(length);
    buf.copy(out, 0, 0, pos);
    next.copy(out, pos);
    out.writeUInt32BE(length, 8);
    out.writeUInt32BE(next.length, 20);
    return out;
}

function parseSliceCss(css) {
    const slices = [];
    for (const rule of String(css).matchAll(/@font-face\s*\{([^}]*)\}/g)) {
        const url = rule[1].match(/url\(\s*["']?\.\/([^"')]+)["']?\s*\)/);
        const range = rule[1].match(/unicode-range\s*:\s*([^;}]+)/);
        if (url && range) slices.push({ file: url[1], unicodeRange: range[1].trim().replace(/\s+/g, '') });
    }
    return slices;
}

/** 得意黑：cn-font-split 切片（同旧版参数），返回 [{ bytes(Buffer), unicodeRange }] */
async function splitFont(input) {
    const { fontSplit } = await import('cn-font-split');
    const work = fs.mkdtempSync(path.join(os.tmpdir(), 'stgal-font-split-'));
    try {
        await fontSplit({
            input: new Uint8Array(input),
            outDir: work,
            css: { fontFamily: 'split' },
            renameOutputFont: '[index].[ext]',
            testHtml: false,
            reporter: false,
            silent: true,
        });
        return parseSliceCss(fs.readFileSync(path.join(work, 'result.css'), 'utf8'))
            .map(({ file, unicodeRange }) => ({ bytes: rebrotliWoff2(fs.readFileSync(path.join(work, file))), unicodeRange }));
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
}

function fontFaceCss(family, slices) {
    // 只有 400 一个字重：粗体由浏览器按 font-synthesis 模拟，不为不存在的字重写规则
    return `/* ${family}：GB2312 范围分片，按 unicode-range 按需下载（scripts/build-fonts.mjs 生成，不要手改） */\n`
        + slices.map(({ file, unicodeRange }) => `@font-face{font-family:"${family}";font-style:normal;font-weight:400;font-display:swap;src:url("./${file}") format("woff2");unicode-range:${unicodeRange};}`).join('\n')
        + '\n';
}

const GB = gb2312CodePoints();
console.log(`GB2312 码位 ${GB.size} 个（含 ASCII）`);
const summary = [];
for (const font of FONTS) {
    if (ONLY && font.dir !== ONLY) continue;
    const sourceBuf = fs.readFileSync(path.join(OLD_SOURCES, font.source));
    const meta = font.meta ?? readNames(sourceBuf);
    let all;
    if (font.split) {
        all = (await splitFont(sourceBuf)).map((s) => ({ ...s, file: `${sha(s.bytes)}.woff2` }));
    } else {
        const name = font.source.replace(/\.[^.]+$/, '');
        const manifest = JSON.parse(fs.readFileSync(path.join(OLD_MANIFESTS, `${name}.json`), 'utf8'));
        if (manifest.sourceSha256 !== sha(sourceBuf, 64)) throw new Error(`${font.source} 与旧版清单的 sha256 不一致`);
        all = manifest.slices.map((s) => ({ ...s, bytes: fs.readFileSync(path.join(OLD_SLICES, name, s.file)) }));
    }
    const kept = all.filter((s) => coversAny(s.unicodeRange, GB));
    const dir = path.join(OUT, font.dir);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    for (const s of kept) fs.writeFileSync(path.join(dir, s.file), s.bytes);
    fs.writeFileSync(path.join(dir, 'font.css'), fontFaceCss(font.family, kept));
    fs.copyFileSync(path.join(OLD_SOURCES, font.license), path.join(dir, 'LICENSE.txt'));
    const bytes = kept.reduce((n, s) => n + s.bytes.length, 0);
    fs.writeFileSync(path.join(dir, 'manifest.json'), `${JSON.stringify({
        family: font.family,
        source: font.source,
        sourceFamily: meta.family,
        sourceVersion: meta.version,
        sourceBytes: sourceBuf.length,
        sourceSha256: sha(sourceBuf, 64),
        slicer: font.split ? 'cn-font-split 7.4.3 + brotli 11（本脚本）' : 'qzGaLSystem dist 分片（cn-font-split 7.4.3 + brotli 11），原样拷贝',
        range: 'GB2312（ASCII + 符号区 + 一级 + 二级汉字）',
        slicesAll: all.length,
        slices: kept.map((s) => ({ file: s.file, bytes: s.bytes.length, unicodeRange: s.unicodeRange })),
    }, null, 1)}\n`);
    summary.push({ dir: font.dir, family: font.family, version: meta.version, slices: kept.length, of: all.length, bytes });
}
const total = fs.readdirSync(OUT).reduce((n, dir) => n + fs.readdirSync(path.join(OUT, dir)).filter((f) => f.endsWith('.woff2')).reduce((m, f) => m + fs.statSync(path.join(OUT, dir, f)).size, 0), 0);
for (const s of summary) console.log(`${s.family}\t${s.version}\t${s.slices}/${s.of} 片\t${(s.bytes / 1048576).toFixed(2)} MB`);
console.log(`全部随包字体合计 ${(total / 1048576).toFixed(2)} MB`);
if (total > MAX_TOTAL) {
    console.error(`超过 ${MAX_TOTAL / 1048576} MB 上限`);
    process.exit(1);
}
// cn-font-split 原生层在退出析构时偶发段错误，结果已落盘后直接退出
process.exit(0);
