// 测试图包（验证脚本公共）：生成透明底立绘 PNG（一个头 + 身子），打包成 igs-character-card zip，导入素材设置用。
import { deflateSync } from 'node:zlib';
import { zipStore } from './zip-store.mjs';

function crc32(bytes) {
    let c = ~0;
    for (const b of bytes) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
    return ~c >>> 0;
}
function pngChunk(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
    return Buffer.concat([len, body, crc]);
}

/** 240×600 透明底立绘：头圆心 (headX, 70)、半径 30，头顶 y < 62 是头发；身子从 y 104 起往下变宽 */
export function figurePng(headX = 120, w = 240, h = 600) {
    const raw = Buffer.alloc((w * 4 + 1) * h);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const o = y * (w * 4 + 1) + 1 + x * 4;
            const head = (x - headX) ** 2 + (y - 70) ** 2 <= 30 ** 2;
            const hair = head && y < 62;
            const body = y >= 104 && Math.abs(x - headX) <= 30 + (y - 104) * 0.5;
            if (!head && !body) continue;
            const [r, g, b] = hair ? [70, 50, 60] : head ? [250, 214, 190] : [230, 120, 140];
            raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = 255;
        }
    }
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pngChunk('IHDR', ihdr), pngChunk('IDAT', deflateSync(raw)), pngChunk('IEND', Buffer.alloc(0))]);
}

/** sprites：{ 角色: { 表情: PNG Buffer } } → 这张卡的图包 zip */
export function buildPack(cardName, sprites) {
    const characters = {};
    const images = {};
    const files = [];
    let n = 0;
    for (const [who, moods] of Object.entries(sprites)) {
        characters[who] = {};
        for (const [mood, png] of Object.entries(moods)) {
            const id = `img${n}`;
            const name = `images/${n}-${id}-dataUrl.png`;
            n++;
            characters[who][mood] = `igs-gen:${id}`;
            images[id] = { id, files: { dataUrl: { name, mime: 'image/png' } } };
            files.push({ name, bytes: png });
        }
    }
    const manifest = { format: 'igs-character-card', version: 1, characterName: cardName, library: { characters, scenes: {} }, images };
    return Buffer.from(zipStore([{ name: 'pack.json', bytes: Buffer.from(JSON.stringify(manifest)) }, ...files]));
}
