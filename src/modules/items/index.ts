// 可选模块 4：物品。默认关闭，开启后：
// - 正文 [igs-item:名称|数量|说明] 解析成演出事件，阅读器显示「获得物品」卡片；
// - 物品记录由各楼层当前回复推出，切换或删除楼层时自动回退（不另存，避免和正文不一致）；
// - 注入标签说明与已获得物品（独立 extension prompt ST-GaL-items）；
// - 物品图：卡片上点「画物品图」才出图（不自动扣费），按物品名缓存在本聊天，同一物品不重复画。
import type { StGalModule, ModuleContext } from '@/modules/registry';
import type { Host } from '@/host/context';
import { readFloors } from '@/host/chat';
import { subscribeChatUpdates } from '@/host/events';
import { enableDirective, parseEvents } from '@/parse/directive-tags';
import { readChatState, writeChatState } from '@/state/chat-state';
import { itemDrawer, itemImages } from '@/state/item-hook';
import { generateAndStore } from '@/draw/runtime';
import { cgImageUrl } from '@/cg/service';
import { parseCgPrompt } from '@/cg/prompt-writer';
import { deleteGenerated } from '@/assets/store';
import type { ItemEvent } from '@/stage/events';
import {
    ITEMS_PROMPT_KEY,
    ITEM_BASE_TAGS,
    ITEM_IMAGE_SYSTEM,
    buildItemImageRequest,
    buildItemsPrompt,
    collectItems,
    normalizeItemStore,
    type ItemRecord,
} from '@/modules/items/model';

const IN_CHAT = 1;
const ROLE_SYSTEM = 0;
const ITEM_SIZE = 512;

let ctx: ModuleContext | null = null;
let unsubscribe: (() => void) | null = null;
let items: ItemRecord[] = [];
const drawing = new Map<string, Promise<void>>();

const currentChatId = (host: Host) => String((host.ctx() as Record<string, any>).getCurrentChatId?.() ?? '');

function inject(host: Host, text: string): void {
    const c = host.ctx() as Record<string, any>;
    if (typeof c.setExtensionPrompt !== 'function') return;
    c.setExtensionPrompt(ITEMS_PROMPT_KEY, text, IN_CHAT, ctx?.settings.prompt.depth ?? 1, false, ROLE_SYSTEM);
}

function panel(): HTMLElement | null {
    return document.querySelector<HTMLElement>('#stgal-settings-panel [data-stgal="items-panel"]');
}

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function render(): void {
    const el = panel();
    if (!el) return;
    if (!items.length) {
        el.innerHTML = '<small data-stgal-items-empty>本聊天还没有获得物品。</small>';
        return;
    }
    const images = itemImages.value;
    el.innerHTML = `<table class="stgal-items-table"><tbody>${items.map((i) => `
        <tr data-stgal-items-row="${escapeHtml(i.name)}">
            <td>${escapeHtml(i.name)}</td><td>×${i.total}</td>
            <td><small>${escapeHtml(i.note)}</small></td>
            <td><small>第 ${i.firstFloor + 1} 楼${images[i.name] ? ' · 有图' : ''}</small></td>
        </tr>`).join('')}</tbody></table>`;
}

async function refresh(host: Host): Promise<void> {
    if (!ctx) return;
    const id = currentChatId(host);
    if (!id) {
        items = [];
        itemImages.value = {};
    } else {
        const floors = await readFloors(host);
        if (!ctx || currentChatId(host) !== id) return;
        items = collectItems(floors.map((f) => ({
            floor: f.index,
            items: parseEvents(f.text).filter((e): e is ItemEvent => e.kind === 'item'),
        })));
        itemImages.value = Object.freeze(normalizeItemStore(readChatState(host).modules.items).images);
    }
    inject(host, buildItemsPrompt(items));
    render();
}

async function writeItemImagePrompt(host: Host, name: string, note: string): Promise<string> {
    const st = host.ctx() as Record<string, any>;
    if (typeof st.generateRaw !== 'function') throw new Error('宿主不支持 generateRaw');
    const raw = await st.generateRaw({ systemPrompt: ITEM_IMAGE_SYSTEM, prompt: buildItemImageRequest(name, note), responseLength: 200 });
    const prompt = parseCgPrompt(String(raw ?? ''));
    if (!prompt) throw new Error('模型没有写出可用的物品标签');
    return `${prompt}, ${ITEM_BASE_TAGS}`;
}

async function drawItem(host: Host, name: string, note: string): Promise<void> {
    if (!ctx) throw new Error('物品模块未开启');
    const settings = ctx.settings;
    const chatId = currentChatId(host);
    if (!chatId) throw new Error('没有打开的聊天');
    if (normalizeItemStore(readChatState(host).modules.items).images[name]) return;
    const prompt = await writeItemImagePrompt(host, name, note);
    // 物品图不属于某个 CG 插图位：不按聊天归档，CG 图库的清理不会把它当成无人引用的图删掉
    const record = await generateAndStore(host, settings, { prompt, negativePrompt: settings.cg.negativePrompt, width: ITEM_SIZE, height: ITEM_SIZE }, { chatScoped: false });
    let replaced = '';
    await writeChatState(host, chatId, (state) => {
        const store = normalizeItemStore(state.modules.items);
        replaced = store.images[name] ?? '';
        store.images[name] = record.id;
        state.modules.items = store;
    }).catch(async (error) => {
        await deleteGenerated(record.id);
        throw error;
    });
    if (replaced && replaced !== record.id) void deleteGenerated(replaced);
    itemImages.value = Object.freeze({ ...itemImages.value, [name]: record.id });
    render();
}

const items_: StGalModule = {
    id: 'items',
    async activate(context) {
        ctx = context;
        const host = context.host;
        enableDirective('item', true);
        itemDrawer.value = {
            draw(name, note) {
                const running = drawing.get(name);
                if (running) return running;
                const job = drawItem(host, name, note).finally(() => drawing.delete(name));
                drawing.set(name, job);
                return job;
            },
            url(name) {
                const id = itemImages.value[name];
                return id ? cgImageUrl(id) : null;
            },
        };
        unsubscribe = subscribeChatUpdates(host, () => void refresh(host), 400);
        await refresh(host);
    },
    deactivate() {
        unsubscribe?.();
        unsubscribe = null;
        enableDirective('item', false);
        itemDrawer.value = null;
        itemImages.value = {};
        if (ctx) inject(ctx.host, '');
        const el = panel();
        if (el) el.innerHTML = '';
        ctx = null;
        items = [];
    },
};

export default items_;
