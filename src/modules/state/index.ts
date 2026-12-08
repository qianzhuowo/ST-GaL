// 可选模块 1：角色状态（好感 / 服装 / 心情）。默认关闭，开启后：
// - 正文 [igs-state:…] 从演出里剥离，按楼层记录变化，切换 swipe、删楼后自动跟着变；
// - 当前状态每轮注入给模型（独立的 extension prompt，不和素材清单混在一起）；
// - 当前服装作为演出层选立绘的默认服装；
// - 设置浮层「模块」页显示本聊天的角色状态，可手动修改或撤销手动修改。
import { modulePanel, type StGalModule, type ModuleContext } from '@/modules/registry';
import type { Host } from '@/host/context';
import { readFloors } from '@/host/chat';
import { subscribeChatUpdates } from '@/host/events';
import { readChatState, writeChatState } from '@/state/chat-state';
import { setStateChars } from '@/state/character-hook';
import { registerStrippedDirective, unregisterStrippedDirective } from '@/parse/directive-tags';
import {
    activeManual,
    addManualEdit,
    blankStore,
    buildStatePrompt,
    favorLabel,
    foldState,
    normalizeStore,
    syncFloors,
    type CharState,
    type StateStore,
} from '@/modules/state/model';

export const STATE_PROMPT_KEY = 'ST-GaL-state';
const IN_CHAT = 1;
const ROLE_SYSTEM = 0;
/** 正文变化后延迟保存，避免流式输出时频繁写聊天文件 */
const SAVE_DELAY = 1500;

let ctx: ModuleContext | null = null;
let unsubscribe: (() => void) | null = null;
let store: StateStore = blankStore();
let chars: Record<string, CharState> = {};
let chatId = '';
let floorCount = 0;
/** 最后一楼当前 swipe（手动修改挂在最后一楼上） */
let lastSwipe = 0;
let saveTimer: ReturnType<typeof setTimeout> | null = null;
let queue: Promise<void> = Promise.resolve();

const currentChatId = (host: Host) => String((host.ctx() as Record<string, any>).getCurrentChatId?.() ?? '');

function inject(host: Host, text: string): void {
    const c = host.ctx() as Record<string, any>;
    if (typeof c.setExtensionPrompt !== 'function') return;
    const depth = ctx?.settings.prompt.depth ?? 1;
    c.setExtensionPrompt(STATE_PROMPT_KEY, text, IN_CHAT, depth, false, ROLE_SYSTEM);
}

function persistSoon(host: Host): void {
    if (saveTimer) clearTimeout(saveTimer);
    const id = chatId;
    saveTimer = setTimeout(() => {
        saveTimer = null;
        void persist(host, id);
    }, SAVE_DELAY);
}

async function persist(host: Host, id: string): Promise<void> {
    if (!id || id !== chatId) return;
    const snapshot = JSON.parse(JSON.stringify(store));
    try {
        await writeChatState(host, id, (state) => {
            state.modules.state = snapshot;
        });
    } catch (error) {
        console.warn('[ST-GaL] 角色状态保存失败', error);
        toast('error', `角色状态保存失败：${(error as Error)?.message ?? error}`);
    }
}

function toast(kind: 'success' | 'error', text: string): void {
    const t = (globalThis as any).toastr;
    if (t?.[kind]) t[kind](text, 'ST-GaL');
}

/** 读正文 → 更新记录 → 合成状态 → 注入、刷新面板。串行执行，避免事件密集时交错 */
function refresh(): Promise<void> {
    queue = queue.then(refreshNow, refreshNow);
    return queue;
}

async function refreshNow(): Promise<void> {
    if (!ctx) return;
    const { host } = ctx;
    const id = currentChatId(host);
    if (id !== chatId) {
        // 换聊天：先把上一个聊天待保存的变化写掉，再读新聊天的正本
        if (saveTimer) {
            clearTimeout(saveTimer);
            saveTimer = null;
        }
        chatId = id;
        store = normalizeStore(readChatState(host).modules.state);
    }
    if (!id) {
        chars = {};
        floorCount = 0;
        lastSwipe = 0;
        setStateChars({});
        inject(host, '');
        render();
        return;
    }
    const floors = await readFloors(host);
    if (!ctx || currentChatId(host) !== id) return;
    floorCount = floors.length;
    lastSwipe = floors[floors.length - 1]?.swipeId ?? 0;
    if (syncFloors(store, floors, floors.length)) persistSoon(host);
    chars = foldState(store);
    setStateChars(chars);
    inject(host, buildStatePrompt(chars));
    render();
}

// ---- 设置浮层「模块」页 ----

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function slot(): HTMLElement | null {
    return modulePanel('state');
}

function render(): void {
    const el = slot();
    if (!el) return;
    if (!ctx) {
        el.innerHTML = '';
        return;
    }
    const names = Object.keys(chars);
    const rows = names
        .map((name) => {
            const c = chars[name]!;
            const n = escapeHtml(name);
            return `<tr data-stgal-state-row="${n}">
                <td>${n}</td>
                <td><input type="number" class="text_pole" min="-100" max="100" data-field="favor" value="${c.favor}"> <small>${favorLabel(c.favor)}</small></td>
                <td><input type="text" class="text_pole" data-field="outfit" value="${escapeHtml(c.outfit)}" placeholder="未指定"></td>
                <td><input type="text" class="text_pole" data-field="mood" value="${escapeHtml(c.mood)}" placeholder="未指定"></td>
            </tr>`;
        })
        .join('');
    const manualCount = Object.keys(store.manual).reduce((n, key) => n + activeManual(store, key).length, 0);
    el.innerHTML = `
        <b>角色状态（本聊天）</b>
        ${
            names.length
                ? `<table class="stgal-state-table"><thead><tr><th>角色</th><th>好感</th><th>服装</th><th>心情</th></tr></thead><tbody>${rows}</tbody></table>`
                : '<small data-stgal-state-empty>还没有角色状态。AI 在正文里写 [igs-state:角色名|好感+3|服装=校服|心情=害羞] 后会出现在这里。</small>'
        }
        <div class="stgal-settings-actions">
            <button type="button" class="menu_button" data-stgal-state="undo-manual" ${manualCount ? '' : 'disabled'}>撤销手动修改（${manualCount}）</button>
        </div>`;
    el.querySelectorAll<HTMLInputElement>('tr[data-stgal-state-row] input').forEach((input) => {
        input.addEventListener('change', () => {
            const row = input.closest('tr')!;
            const name = row.getAttribute('data-stgal-state-row') ?? '';
            const field = input.dataset.field as keyof CharState;
            const value = field === 'favor' ? { favor: Number(input.value) } : { [field]: input.value };
            void editManual(decodeEntities(name), value);
        });
    });
    el.querySelector('[data-stgal-state="undo-manual"]')?.addEventListener('click', () => void undoManual());
}

function decodeEntities(text: string): string {
    const t = document.createElement('textarea');
    t.innerHTML = text;
    return t.value;
}

async function editManual(name: string, next: Partial<CharState>): Promise<void> {
    if (!ctx || !chatId) return;
    if (addManualEdit(store, floorCount - 1, lastSwipe, name, next)) {
        await persist(ctx.host, chatId);
    }
    await refresh();
}

async function undoManual(): Promise<void> {
    if (!ctx || !chatId) return;
    store.manual = {};
    store.swipes = {};
    await persist(ctx.host, chatId);
    await refresh();
}

const stateModule: StGalModule = {
    id: 'state',
    renderPanel() {
        render();
    },
    async activate(context) {
        ctx = context;
        chatId = '';
        store = blankStore();
        registerStrippedDirective('state');
        setStateChars({});
        unsubscribe = subscribeChatUpdates(context.host, () => void refresh(), 400);
        await refresh();
    },
    async deactivate() {
        unsubscribe?.();
        unsubscribe = null;
        if (saveTimer && ctx) {
            clearTimeout(saveTimer);
            saveTimer = null;
            await persist(ctx.host, chatId);
        }
        if (ctx) inject(ctx.host, '');
        unregisterStrippedDirective('state');
        setStateChars(null);
        ctx = null;
        chars = {};
        render();
    },
};

export default stateModule;
