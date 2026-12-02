// 最小 ZIP 读写：仅 STORE（不压缩）。igs-character-card 图包固定为 STORE，
// 写入用于测试与后续 igs 导出（K5）。格式参考 qzGaLSystem scene/card-pack.js。

export interface ZipEntry {
    name: string;
    bytes: Uint8Array;
}

function crc32(bytes: Uint8Array): number {
    let crc = ~0;
    for (let i = 0; i < bytes.length; i++) {
        crc ^= bytes[i]!;
        for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
    return ~crc >>> 0;
}

export function isZip(bytes: Uint8Array): boolean {
    return bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
}

/** 解析 STORE ZIP；遇到压缩条目抛错（图包规范不允许） */
export function unzipStore(input: Uint8Array): ZipEntry[] {
    const data = input;
    const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
    let eocd = -1;
    const scanFrom = Math.max(0, data.length - 22 - 65535);
    for (let i = data.length - 22; i >= scanFrom; i--) {
        if (view.getUint32(i, true) === 0x06054b50) {
            eocd = i;
            break;
        }
    }
    if (eocd < 0) throw new Error('不是有效的 ZIP 文件');
    const count = view.getUint16(eocd + 8, true);
    let cursor = view.getUint32(eocd + 16, true);
    const decoder = new TextDecoder();
    const files: ZipEntry[] = [];
    for (let index = 0; index < count; index++) {
        if (cursor + 46 > data.length || view.getUint32(cursor, true) !== 0x02014b50) {
            throw new Error('ZIP 目录损坏');
        }
        const method = view.getUint16(cursor + 10, true);
        const size = view.getUint32(cursor + 20, true);
        const nameLen = view.getUint16(cursor + 28, true);
        const extraLen = view.getUint16(cursor + 30, true);
        const commentLen = view.getUint16(cursor + 32, true);
        const localOff = view.getUint32(cursor + 42, true);
        const name = decoder.decode(data.subarray(cursor + 46, cursor + 46 + nameLen));
        if (method !== 0) throw new Error(`图包须为不压缩(STORE)的 ZIP：${name}`);
        const localNameLen = view.getUint16(localOff + 26, true);
        const localExtraLen = view.getUint16(localOff + 28, true);
        const start = localOff + 30 + localNameLen + localExtraLen;
        files.push({ name, bytes: data.slice(start, start + size) });
        cursor += 46 + nameLen + extraLen + commentLen;
    }
    return files;
}

export function zipStore(files: readonly ZipEntry[]): Uint8Array {
    const encoder = new TextEncoder();
    const parts: Uint8Array[] = [];
    const central: Uint8Array[] = [];
    let offset = 0;
    for (const file of files) {
        const name = encoder.encode(file.name);
        const data = file.bytes;
        const crc = crc32(data);
        const local = new Uint8Array(30 + name.length);
        const lv = new DataView(local.buffer);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0x0800, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, data.length, true);
        lv.setUint32(22, data.length, true);
        lv.setUint16(26, name.length, true);
        local.set(name, 30);
        parts.push(local, data);
        const cen = new Uint8Array(46 + name.length);
        const cv = new DataView(cen.buffer);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, data.length, true);
        cv.setUint32(24, data.length, true);
        cv.setUint16(28, name.length, true);
        cv.setUint32(42, offset, true);
        cen.set(name, 46);
        central.push(cen);
        offset += local.length + data.length;
    }
    const cdSize = central.reduce((n, p) => n + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    const out = new Uint8Array(offset + cdSize + eocd.length);
    let pos = 0;
    for (const part of [...parts, ...central, eocd]) {
        out.set(part, pos);
        pos += part.length;
    }
    return out;
}
