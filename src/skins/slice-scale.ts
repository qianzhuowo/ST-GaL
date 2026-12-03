// 移植自 qzGaLSystem（原作者授权）：reader-dom-render.js 的 watchSliceScale。
// 三片素材两端按「实际高 ÷ 设计高」等比缩放（--igs-slice-k），框被压矮（窄舞台封顶、窗口拖小）
// 或被长文本撑高时都不纵向拉伸。设计高读皮肤写的 --igs-slice-h × --igs-skin-scale，不读已被封顶的 max-height。
// 放大时两端之和不超过框宽一半，免得花纹吃掉正文区。九宫格与纯 CSS 皮肤 --igs-slice-h 为 0 / 未写，恒为 1。
// 改两端宽度不影响布局高度，观察回调不会自激。

function update(dialog: HTMLElement): void {
    const style = getComputedStyle(dialog);
    const read = (name: string) => parseFloat(style.getPropertyValue(name));
    const scale = read('--igs-skin-scale') > 0 ? read('--igs-skin-scale') : 1;
    const full = read('--igs-slice-h') * scale;
    const ends = read('--igs-slice-w') * scale;
    const now = dialog.offsetHeight;
    const width = dialog.offsetWidth;
    let k = 1;
    if (full > 0 && now > 0) {
        k = Math.max(0.3, now / full);
        if (k > 1 && ends > 0 && width > 0) k = Math.max(1, Math.min(k, (width * 0.5) / ends));
    }
    const value = Math.abs(k - 1) < 0.005 ? '' : k.toFixed(3);
    if (dialog.style.getPropertyValue('--igs-slice-k') === value) return;
    if (value) dialog.style.setProperty('--igs-slice-k', value);
    else dialog.style.removeProperty('--igs-slice-k');
}

/** 观察对话框尺寸并维护 --igs-slice-k；返回停止函数。换皮肤后调用 refresh 重算 */
export function watchSliceScale(dialog: HTMLElement): { refresh: () => void; stop: () => void } {
    const refresh = () => update(dialog);
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(refresh) : null;
    observer?.observe(dialog);
    refresh();
    return { refresh, stop: () => observer?.disconnect() };
}
