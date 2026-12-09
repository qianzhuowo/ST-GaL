// 设置面板里的「播放」分区：打字速度、自动播放速度、跳过方式 + 快捷键一览。
// 读写只走 reading/playback.ts 的 playbackSettings / updatePlaybackSettings（存这台浏览器，不进酒馆设置）。
import { AUTO_SPEEDS, playbackSettings, SKIP_MODES, TYPE_SPEEDS, updatePlaybackSettings, type PlaybackSettings } from '@/reading/playback';
import { comboLabel, SHORTCUTS } from '@/ui/shortcuts';

type Field = keyof PlaybackSettings;

function select(field: Field, label: string, options: ReadonlyArray<readonly [string, string]>, value: string): string {
    const opts = options.map(([id, name]) => `<option value="${id}" ${id === value ? 'selected' : ''}>${name}</option>`).join('');
    return `<div class="stgal-settings-row"><span>${label}</span><select class="text_pole" data-stgal-play="${field}">${opts}</select></div>`;
}

export function playbackControlsHtml(): string {
    const p = playbackSettings.value;
    const keys = SHORTCUTS.map((s) => `<tr><td>${s.keysLabel ?? s.keys.map(comboLabel).join(' / ')}</td><td>${s.label}</td></tr>`).join('');
    return `
        <b>播放</b>
        ${select('typeSpeed', '打字速度', TYPE_SPEEDS, p.typeSpeed)}
        ${select('autoSpeed', '自动播放速度', AUTO_SPEEDS, p.autoSpeed)}
        ${select('skipMode', '跳过', SKIP_MODES, p.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${keys}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}

export function bindPlaybackControls(root: HTMLElement): void {
    root.addEventListener('change', (event) => {
        const el = event.target as HTMLSelectElement;
        const field = el.dataset.stgalPlay as Field | undefined;
        if (!field) return;
        updatePlaybackSettings({ [field]: el.value } as Partial<PlaybackSettings>);
    });
}
