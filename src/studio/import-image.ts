/** 单张修图和批量导入采用相同的像素上限。调用者负责 close。 */
export async function decodeSprite(file: Blob): Promise<ImageBitmap> {
    if (file instanceof File && !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
        throw new Error(`不支持的图片格式：${file.name}`);
    }
    const img = await createImageBitmap(file);
    if (img.width * img.height > 16000000 || Math.max(img.width, img.height) > 8192) {
        img.close(); throw new Error('图片过大，请缩至 1600 万像素、单边 8192 以内');
    }
    return img;
}
