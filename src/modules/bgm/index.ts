// 可选模块 3：场景 BGM。默认关闭，开启后：
// - 设置浮层「模块」页导入自己的曲目（存 IndexedDB，不内置、不提供下载：魔王魂规约禁止把曲目当素材再配布），可编辑匹配关键词；
// - 演出时按当前场景自动选曲，正文 [igs-bgm:曲名] 可指定，[igs-bgm:停] 停止；切换时淡入淡出；
// - 音量、静音、仅前台播放；导入了曲目才注入说明（ST-GaL-bgm）。
import { modulePanel, type StGalModule, type ModuleContext } from '@/modules/registry';
import type { Host } from '@/host/context';
import { saveSettings } from '@/host/settings';
import { enableDirective } from '@/parse/directive-tags';
import { bgmController } from '@/state/bgm-hook';
import { deleteTrack, listTracks, saveTrack, type AudioTrack } from '@/assets/store';
import { BgmPlayer } from '@/modules/bgm/player';
import { BGM_PROMPT_KEY, buildBgmPrompt, parseKeywords, pickTrack, trackNameOf } from '@/modules/bgm/model';

const IN_CHAT = 1;
const ROLE_SYSTEM = 0;
/** 单首上限：tt 手机端单文件超过 32MB 会被拒绝，这里统一限制 */
const MAX_BYTES = 32 * 1024 * 1024;

let ctx: ModuleContext | null = null;
let player: BgmPlayer | null = null;
let tracks: AudioTrack[] = [];
let notice = '';

function panel(): HTMLElement | null {
    return modulePanel('bgm');
}

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function inject(host: Host): void {
    const c = host.ctx() as Record<string, any>;
    if (typeof c.setExtensionPrompt !== 'function') return;
    c.setExtensionPrompt(BGM_PROMPT_KEY, ctx ? buildBgmPrompt(tracks) : '', IN_CHAT, ctx?.settings.prompt.depth ?? 1, false, ROLE_SYSTEM);
}

function statusText(): string {
    if (!player?.playingId) return '未播放';
    const name = tracks.find((t) => t.id === player!.playingId)?.name ?? '';
    return player.blocked ? `等待点击后播放：${name}` : `正在播放：${name}`;
}

function renderStatus(): void {
    const el = panel()?.querySelector<HTMLElement>('[data-stgal-bgm-now]');
    if (!el) return;
    el.textContent = statusText();
    el.dataset.stgalBgmNow = player?.playingId ?? '';
    el.dataset.stgalBgmBlocked = String(Boolean(player?.blocked));
}

function render(): void {
    const el = panel();
    if (!el || !ctx) return;
    const opt = ctx.settings.bgm;
    el.innerHTML = `
        <div class="stgal-bgm-controls">
            <button type="button" class="menu_button" data-stgal-bgm="import">导入曲目</button>
            <input type="file" accept="audio/*,.mp3,.ogg,.m4a,.wav" multiple hidden data-stgal-bgm="file">
            <label>音量 <input type="range" min="0" max="1" step="0.05" value="${opt.volume}" data-stgal-bgm="volume"></label>
            <label class="checkbox_label"><input type="checkbox" data-stgal-bgm="muted" ${opt.muted ? 'checked' : ''}><span>静音</span></label>
            <label class="checkbox_label"><input type="checkbox" data-stgal-bgm="foreground" ${opt.foregroundOnly ? 'checked' : ''}><span>仅前台播放</span></label>
        </div>
        <small data-stgal-bgm-now></small>
        ${notice ? `<div><small data-stgal-bgm-notice>${escapeHtml(notice)}</small></div>` : ''}
        ${tracks.length ? `<table class="stgal-bgm-table"><tbody>${tracks.map((t) => `
            <tr data-stgal-bgm-row="${t.id}">
                <td>${escapeHtml(t.name)}</td>
                <td><input type="text" class="text_pole" placeholder="匹配关键词：地点、时段、天气，逗号分隔" value="${escapeHtml(t.keywords.join(', '))}" data-stgal-bgm-keywords="${t.id}"></td>
                <td><small>${(t.size / 1024 / 1024).toFixed(1)}MB</small></td>
                <td><button type="button" class="menu_button" data-stgal-bgm-delete="${t.id}">删除</button></td>
            </tr>`).join('')}</tbody></table>` : '<small>还没有曲目。导入后按关键词匹配场景，或在正文用 [igs-bgm:曲名] 指定。</small>'}`;
    renderStatus();

    const file = el.querySelector<HTMLInputElement>('[data-stgal-bgm="file"]')!;
    el.querySelector('[data-stgal-bgm="import"]')?.addEventListener('click', () => file.click());
    file.addEventListener('change', () => void importFiles([...(file.files ?? [])]));
    el.querySelector<HTMLInputElement>('[data-stgal-bgm="volume"]')?.addEventListener('input', (e) => setOption({ volume: Number((e.target as HTMLInputElement).value) }));
    el.querySelector<HTMLInputElement>('[data-stgal-bgm="muted"]')?.addEventListener('change', (e) => setOption({ muted: (e.target as HTMLInputElement).checked }));
    el.querySelector<HTMLInputElement>('[data-stgal-bgm="foreground"]')?.addEventListener('change', (e) => setOption({ foregroundOnly: (e.target as HTMLInputElement).checked }));
    el.querySelectorAll<HTMLInputElement>('[data-stgal-bgm-keywords]').forEach((input) => {
        input.addEventListener('change', () => void updateKeywords(input.dataset.stgalBgmKeywords!, input.value));
    });
    el.querySelectorAll<HTMLButtonElement>('[data-stgal-bgm-delete]').forEach((btn) => {
        btn.addEventListener('click', () => void removeTrack(btn.dataset.stgalBgmDelete!));
    });
}

function setOption(patch: Partial<ModuleContext['settings']['bgm']>): void {
    if (!ctx) return;
    Object.assign(ctx.settings.bgm, patch);
    saveSettings(ctx.host);
    player?.setOptions(ctx.settings.bgm);
}

async function reload(): Promise<void> {
    tracks = await listTracks();
    if (ctx) inject(ctx.host);
    render();
}

async function importFiles(files: File[]): Promise<void> {
    const skipped: string[] = [];
    let added = 0;
    for (const f of files) {
        if (f.size > MAX_BYTES) {
            skipped.push(`${f.name}（超过 32MB）`);
            continue;
        }
        const name = trackNameOf(f.name);
        await saveTrack({
            id: `bgm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
            name,
            keywords: [],
            blob: f,
            size: f.size,
            createdAt: Date.now() + added,
        });
        added++;
    }
    notice = `已导入 ${added} 首${skipped.length ? `；跳过：${skipped.join('、')}` : ''}`;
    await reload();
}

async function updateKeywords(id: string, text: string): Promise<void> {
    const t = tracks.find((x) => x.id === id);
    if (!t) return;
    await saveTrack({ ...t, keywords: parseKeywords(text) });
    notice = '';
    await reload();
}

async function removeTrack(id: string): Promise<void> {
    if (player?.playingId === id) player.play(null, null);
    await deleteTrack(id);
    notice = '';
    await reload();
}

const bgm: StGalModule = {
    id: 'bgm',
    renderPanel() {
        render();
    },
    async activate(context) {
        ctx = context;
        enableDirective('bgm', true);
        player = new BgmPlayer(context.settings.bgm, renderStatus);
        bgmController.value = {
            update(steps, index) {
                if (!player) return;
                const id = pickTrack(steps, index, tracks);
                player.play(id, tracks.find((t) => t.id === id)?.blob ?? null);
            },
            stop() {
                player?.play(null, null);
            },
        };
        await reload();
    },
    deactivate() {
        enableDirective('bgm', false);
        bgmController.value = null;
        player?.destroy();
        player = null;
        const host = ctx?.host;
        ctx = null;
        if (host) inject(host);
        const el = panel();
        if (el) el.innerHTML = '';
        tracks = [];
        notice = '';
    },
};

export default bgm;
