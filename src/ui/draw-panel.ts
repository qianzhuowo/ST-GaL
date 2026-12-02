// 设置面板里的「出图」分区：通道选择、默认尺寸、NAI 兼容端点配置、测试出图。
import type { Host } from '@/host/context';
import { normalizeSettings, saveSettings, type StGalSettings } from '@/host/settings';
import { drawChannels, generateAndStore } from '@/draw/runtime';
import { deleteGenerated } from '@/assets/store';

function esc(text: string): string {
    return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function drawControlsHtml(settings: StGalSettings): string {
    const d = settings.draw;
    const opt = (value: string, label: string) => `<option value="${value}" ${d.channel === value ? 'selected' : ''}>${label}</option>`;
    return `
        <b>出图</b>
        <div class="stgal-settings-row">
            <span>通道</span>
            <select class="text_pole" data-stgal-draw="channel">
                ${opt('auto', '自动（小白X 优先）')}${opt('xiaobaix', '小白X')}${opt('nai', 'NovelAI 兼容端点')}
            </select>
        </div>
        <div class="stgal-settings-row" data-stgal-draw-out="status"><small>通道状态读取中…</small></div>
        <div class="stgal-settings-row">
            <span>默认尺寸</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-draw="width" value="${d.width}">
            <span>×</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-draw="height" value="${d.height}">
        </div>
        <details>
            <summary>NovelAI 兼容端点</summary>
            <div class="stgal-settings-row"><span>端点</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${esc(d.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${esc(d.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${esc(d.nai.model)}"></div>
            <small>密钥保存在本机酒馆设置中。浏览器直连要求端点开放跨域（CORS）。</small>
        </details>
        <div class="stgal-settings-row">
            <input type="text" class="text_pole" data-stgal-draw="test-prompt" value="1girl, solo, school uniform, smile, upper body, simple background">
            <button type="button" class="menu_button" data-stgal-draw="test">测试出图</button>
        </div>
        <div data-stgal-draw-out="result"></div>
    `;
}

export function bindDrawControls(root: HTMLElement, host: Host, settings: StGalSettings): void {
    const q = <T extends HTMLElement>(key: string) => root.querySelector<T>(`[data-stgal-draw="${key}"]`)!;
    const statusEl = root.querySelector<HTMLElement>('[data-stgal-draw-out="status"]')!;
    const resultEl = root.querySelector<HTMLElement>('[data-stgal-draw-out="result"]')!;

    async function renderStatus(): Promise<void> {
        const parts: string[] = [];
        for (const channel of drawChannels()) {
            const s = await channel.status();
            parts.push(`${channel.label}：${s.ok ? '可用' : esc(s.reason ?? '不可用')}`);
        }
        statusEl.innerHTML = `<small data-stgal-draw-status>${parts.join(' · ')}</small>`;
    }

    const commit = () => {
        // 经 normalize 统一钳制，再写回同一对象（引用稳定）
        settings.draw = normalizeSettings({ ...settings, draw: settings.draw }).draw;
        saveSettings(host);
        void renderStatus();
    };

    q<HTMLSelectElement>('channel').addEventListener('change', (e) => {
        settings.draw.channel = (e.target as HTMLSelectElement).value as StGalSettings['draw']['channel'];
        commit();
    });
    for (const key of ['width', 'height'] as const) {
        q<HTMLInputElement>(key).addEventListener('change', (e) => {
            settings.draw[key] = Number((e.target as HTMLInputElement).value);
            commit();
            (e.target as HTMLInputElement).value = String(settings.draw[key]);
        });
    }
    for (const key of ['endpoint', 'key', 'model'] as const) {
        q<HTMLInputElement>(`nai.${key}`).addEventListener('change', (e) => {
            settings.draw.nai[key] = (e.target as HTMLInputElement).value;
            commit();
        });
    }

    let lastUrl = '';
    let lastId = '';
    const button = q<HTMLButtonElement>('test');
    button.addEventListener('click', async () => {
        const prompt = q<HTMLInputElement>('test-prompt').value.trim();
        if (!prompt) return;
        button.disabled = true;
        resultEl.innerHTML = '<small data-stgal-draw-state="running">出图中…</small>';
        const started = Date.now();
        try {
            const record = await generateAndStore(host, settings, { prompt, negativePrompt: 'lowres, bad anatomy, bad hands' }, { chatScoped: false });
            if (lastUrl) URL.revokeObjectURL(lastUrl);
            if (lastId) void deleteGenerated(lastId); // 测试图只保留最近一张
            lastUrl = URL.createObjectURL(record.blob);
            lastId = record.id;
            resultEl.innerHTML = `
                <small data-stgal-draw-state="done">完成：${record.channel} · 种子 ${record.seed} · ${record.width}×${record.height} · ${((Date.now() - started) / 1000).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${lastUrl}" alt="测试出图" data-stgal-draw-id="${record.id}">`;
        } catch (error) {
            resultEl.innerHTML = `<small data-stgal-draw-state="error">失败：${esc((error as Error).message)}</small>`;
        } finally {
            button.disabled = false;
        }
    });

    void renderStatus();
}
