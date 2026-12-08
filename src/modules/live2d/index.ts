// 可选模块 7：Live2D 立绘。默认关闭，开启后：
// - 设置浮层「模块」页导入本地模型 zip（Cubism 3/4/5），校验路径、大小与引用文件后存进 IndexedDB；
// - 给角色绑定模型，配置「表情 → expression / motion」（查找顺序：精确表情 → 情绪组 → * → 默认，不新增标签）；
// - ADV 演出里最近说话的角色换成沙箱 iframe 里的 Live2D，另一侧照旧静态立绘；加载失败、超时、WebGL 丢失时退回静态立绘；
// - 运行库（pixi.js、Cubism Core、pixi-live2d-display）运行时从可配置地址懒加载，不打进 dist。
import { unzipSync } from 'fflate';
import { modulePanel, type StGalModule, type ModuleContext } from '@/modules/registry';
import type { Host } from '@/host/context';
import { saveSettings } from '@/host/settings';
import { DEFAULT_MOOD_GROUPS } from '@/assets/mood-groups';
import { deleteLive2d, getLive2d, listLive2d, saveLive2d, type Live2dPackage } from '@/assets/store';
import { live2dProvider } from '@/state/live2d-hook';
import {
    DEFAULT_RUNTIME,
    checkLive2dPackage,
    moodsText,
    normalizeLive2dSettings,
    parseMoodsText,
    resolveAction,
} from '@/modules/live2d/model';

let ctx: ModuleContext | null = null;
const cache = new Map<string, Promise<Live2dPackage>>();
const failures = new Map<string, string>();
let models: Array<Omit<Live2dPackage, 'files'>> = [];
let status = '';

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const panel = () => modulePanel('live2d');

/** 把 zip 解压、校验并存进 IndexedDB；返回模型 id */
export async function importLive2dZip(name: string, bytes: Uint8Array): Promise<string> {
    let entries: Array<{ name: string; bytes: Uint8Array }>;
    try {
        entries = Object.entries(unzipSync(bytes)).map(([n, b]) => ({ name: n, bytes: b }));
    } catch (e) {
        throw new Error(`不是可读的 zip：${(e as Error)?.message ?? e}`);
    }
    const checked = checkLive2dPackage(entries);
    const id = `l2d-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    await saveLive2d({ id, name: name.replace(/\.zip$/i, '').slice(0, 60) || checked.entry, entry: checked.entry, files: checked.files, bytes: checked.bytes, importedAt: Date.now() });
    return id;
}

async function reloadModels(host: Host): Promise<void> {
    models = await listLive2d();
    render(host);
}

function render(host: Host): void {
    const el = panel();
    if (!el || !ctx) return;
    const s = ctx.settings.live2d;
    const options = models.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)}</option>`).join('');
    const bindings = Object.entries(s.bindings).map(([name, b]) => `
        <tr data-stgal-live2d-binding="${escapeHtml(name)}">
            <td>${escapeHtml(name)}</td>
            <td><small>${escapeHtml(models.find((m) => m.id === b.modelId)?.name ?? '（模型已删除）')}</small></td>
            <td><small>${Object.keys(b.moods).length} 条表情${failures.has(name) ? ` · <span title="${escapeHtml(failures.get(name)!)}">上次加载失败</span>` : ''}</small></td>
            <td><button type="button" class="menu_button" data-stgal-live2d-edit="${escapeHtml(name)}">编辑</button>
                <button type="button" class="menu_button" data-stgal-live2d-unbind="${escapeHtml(name)}">解绑</button></td>
        </tr>`).join('');
    el.innerHTML = `
        <div class="stgal-live2d-panel">
            <div class="stgal-settings-actions">
                <button type="button" class="menu_button" data-stgal-live2d="import">导入模型 zip</button>
                <input type="file" accept=".zip,application/zip" data-stgal-live2d="file" hidden>
                <small data-stgal-live2d-status>${escapeHtml(status)}</small>
            </div>
            <table class="stgal-items-table"><tbody>${models.map((m) => `
                <tr data-stgal-live2d-model="${escapeHtml(m.id)}">
                    <td>${escapeHtml(m.name)}</td><td><small>${(m.bytes / 1024 / 1024).toFixed(1)}MB</small></td>
                    <td><button type="button" class="menu_button" data-stgal-live2d-delete="${escapeHtml(m.id)}">删除</button></td>
                </tr>`).join('') || '<tr><td><small>还没有导入模型。只支持 Cubism 3 及以上（model3.json + moc3）。</small></td></tr>'}</tbody></table>
            <b>角色绑定</b>
            <table class="stgal-items-table"><tbody>${bindings}</tbody></table>
            <div class="stgal-live2d-form">
                <label>角色名 <input type="text" class="text_pole" data-stgal-live2d-form="name"></label>
                <label>模型 <select class="text_pole" data-stgal-live2d-form="model">${options}</select></label>
                <label>表情映射（一行一条：表情=expression:名 或 表情=motion:组:序号；可写情绪组名、* 或 默认）
                    <textarea class="text_pole" rows="4" data-stgal-live2d-form="moods" placeholder="开心=expression:smile&#10;生气=motion:Angry:0&#10;默认=motion:Idle:0"></textarea></label>
                <div class="stgal-settings-actions">
                    <label>大小% <input type="number" class="text_pole" min="20" max="300" value="100" data-stgal-live2d-form="scale"></label>
                    <label>水平 <input type="number" class="text_pole" min="0" max="100" value="50" data-stgal-live2d-form="posX"></label>
                    <label>垂直 <input type="number" class="text_pole" min="0" max="100" value="100" data-stgal-live2d-form="posY"></label>
                    <button type="button" class="menu_button" data-stgal-live2d="bind" ${models.length ? '' : 'disabled'}>保存绑定</button>
                </div>
            </div>
            <details>
                <summary>运行库地址（Cubism Core 不允许再分发，只能从官方或你自己放的地址加载）</summary>
                ${(['pixi', 'core', 'display'] as const).map((k) => `
                    <label>${k} <input type="text" class="text_pole" data-stgal-live2d-runtime="${k}" value="${escapeHtml(s.runtime[k])}" placeholder="${escapeHtml(DEFAULT_RUNTIME[k])}"></label>`).join('')}
            </details>
        </div>`;
    bind(el, host);
}

function bind(el: HTMLElement, host: Host): void {
    const settings = ctx!.settings;
    const save = () => {
        settings.live2d = normalizeLive2dSettings(settings.live2d);
        saveSettings(host);
        render(host);
    };
    const file = el.querySelector<HTMLInputElement>('[data-stgal-live2d="file"]')!;
    el.querySelector('[data-stgal-live2d="import"]')?.addEventListener('click', () => file.click());
    file.addEventListener('change', async () => {
        const f = file.files?.[0];
        if (!f) return;
        status = '正在导入…';
        render(host);
        try {
            await importLive2dZip(f.name, new Uint8Array(await f.arrayBuffer()));
            status = `已导入 ${f.name}`;
        } catch (e) {
            status = `导入失败：${(e as Error)?.message ?? e}`;
        }
        await reloadModels(host);
    });
    el.querySelectorAll<HTMLButtonElement>('[data-stgal-live2d-delete]').forEach((b) => b.addEventListener('click', async () => {
        const id = b.dataset.stgalLive2dDelete!;
        await deleteLive2d(id);
        cache.delete(id);
        for (const [name, binding] of Object.entries(settings.live2d.bindings)) if (binding.modelId === id) delete settings.live2d.bindings[name];
        saveSettings(host);
        await reloadModels(host);
    }));
    const form = (k: string) => el.querySelector<HTMLInputElement>(`[data-stgal-live2d-form="${k}"]`)!;
    el.querySelectorAll<HTMLButtonElement>('[data-stgal-live2d-edit]').forEach((b) => b.addEventListener('click', () => {
        const name = b.dataset.stgalLive2dEdit!;
        const binding = settings.live2d.bindings[name];
        if (!binding) return;
        form('name').value = name;
        form('model').value = binding.modelId;
        form('moods').value = moodsText(binding.moods);
        form('scale').value = String(binding.scale);
        form('posX').value = String(binding.posX);
        form('posY').value = String(binding.posY);
    }));
    el.querySelectorAll<HTMLButtonElement>('[data-stgal-live2d-unbind]').forEach((b) => b.addEventListener('click', () => {
        delete settings.live2d.bindings[b.dataset.stgalLive2dUnbind!];
        save();
    }));
    el.querySelector('[data-stgal-live2d="bind"]')?.addEventListener('click', () => {
        const name = form('name').value.trim();
        const modelId = form('model').value;
        if (!name || !modelId) return;
        settings.live2d.bindings[name] = {
            modelId,
            moods: parseMoodsText(form('moods').value),
            scale: Number(form('scale').value),
            posX: Number(form('posX').value),
            posY: Number(form('posY').value),
        };
        failures.delete(name);
        save();
    });
    el.querySelectorAll<HTMLInputElement>('[data-stgal-live2d-runtime]').forEach((input) => input.addEventListener('change', () => {
        settings.live2d.runtime[input.dataset.stgalLive2dRuntime as 'pixi' | 'core' | 'display'] = input.value.trim();
        save();
    }));
}

const live2d: StGalModule = {
    id: 'live2d',
    renderPanel() {
        if (ctx) render(ctx.host);
    },
    async activate(context) {
        ctx = context;
        const host = context.host;
        live2dProvider.value = {
            binding: (character) => ctx?.settings.live2d.bindings[character] ?? null,
            action: (character, mood) => {
                const b = ctx?.settings.live2d.bindings[character];
                return b ? resolveAction(b, mood, DEFAULT_MOOD_GROUPS) : {};
            },
            load(modelId) {
                let job = cache.get(modelId);
                if (!job) {
                    job = getLive2d(modelId).then((pkg) => {
                        if (!pkg) throw new Error('模型已被删除');
                        return pkg;
                    });
                    job.catch(() => cache.delete(modelId));
                    cache.set(modelId, job);
                }
                return job;
            },
            runtime: () => ({ ...(ctx?.settings.live2d.runtime ?? DEFAULT_RUNTIME) }),
            markFailed(character, message) {
                failures.set(character, message);
                render(host);
            },
            failed: (character) => failures.get(character) ?? null,
        };
        await reloadModels(host);
    },
    deactivate() {
        live2dProvider.value = null;
        cache.clear();
        failures.clear();
        const el = panel();
        if (el) el.innerHTML = '';
        ctx = null;
        models = [];
        status = '';
    },
};

export default live2d;
