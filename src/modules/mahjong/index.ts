// 可选模块 11：立直麻将（东风战，玩家对三家本地 AI，LLM 不出牌）。默认关闭，开启后：
// - 正文 [igs-mahjong:对手A|对手B|对手C] 解析成演出事件，阅读器显示麻将卡片与「开局」；
// - 进行中的牌局只存 {seed, opts, choices}（按 楼层:回复 存在本聊天），打开时回放恢复，本次会话内缓存引擎；
// - 终局把 [igs-mahjong-final] 与自家参与的各局 [igs-mahjong-result] 填进输入框，随下一条用户消息发出；
//   结算状态从楼层正文推出，删掉那条消息就回到「可重打」；
// - 注入标签说明（独立 extension prompt ST-GaL-mahjong）。
import { createApp, h, shallowRef, type App } from 'vue';
import { layerHost } from '@/ui/window/fullscreen';
import type { StGalModule, ModuleContext } from '@/modules/registry';
import type { Host } from '@/host/context';
import { readFloors, type Floor } from '@/host/chat';
import { subscribeChatUpdates } from '@/host/events';
import { enableDirective, registerStrippedDirective, unregisterStrippedDirective } from '@/parse/directive-tags';
import { readChatState, writeChatState } from '@/state/chat-state';
import { mahjongProvider, mahjongRevision, type MahjongCardState } from '@/state/mahjong-hook';
import type { MahjongEvent } from '@/stage/events';
import { createMahjong, replayMahjong, type MahjongChoice, type MahjongEngine } from '@/modules/mahjong/engine';
import {
    MAHJONG_PROMPT_KEY,
    MAHJONG_SAVE_VERSION,
    buildMahjongPrompt,
    mahjongKey,
    mahjongMessage,
    normalizeMahjongStore,
    pruneMahjong,
    seatNames,
    settledRank,
    type MahjongSession,
    type MahjongStore,
} from '@/modules/mahjong/model';
import MahjongTable from '@/modules/mahjong/MahjongTable.vue';

const IN_CHAT = 1;
const ROLE_SYSTEM = 0;

let ctx: ModuleContext | null = null;
let unsubscribe: (() => void) | null = null;
let floors: Floor[] = [];
let store: MahjongStore = { sessions: {} };
/** 本次会话内的引擎缓存：key → 引擎（choices 长度与存档一致时直接用） */
const engines = new Map<string, MahjongEngine>();

const currentChatId = (host: Host) => String((host.ctx() as Record<string, any>).getCurrentChatId?.() ?? '');
const bump = () => { mahjongRevision.value++; };
const keyOf = (floor: number) => mahjongKey(floor, floors[floor]?.swipeId ?? 0);

function inject(host: Host, text: string): void {
    const c = host.ctx() as Record<string, any>;
    if (typeof c.setExtensionPrompt !== 'function') return;
    c.setExtensionPrompt(MAHJONG_PROMPT_KEY, text, IN_CHAT, ctx?.settings.prompt.depth ?? 1, false, ROLE_SYSTEM);
}

function status(floor: number): MahjongCardState {
    const rank = settledRank(floors.map((f) => ({ floor: f.index, isUser: f.isUser, text: f.text })), floor);
    if (rank) return { phase: 'settled', note: rank };
    const session = store.sessions[keyOf(floor)];
    if (!session) return { phase: 'new', note: '' };
    if (session.version !== MAHJONG_SAVE_VERSION) return { phase: 'stale', note: '' };
    return { phase: session.done ? 'pending' : 'playing', note: session.note ?? '' };
}

async function persist(host: Host, mutate: (s: MahjongStore) => void): Promise<void> {
    const chatId = currentChatId(host);
    if (!chatId) throw new Error('没有打开的聊天');
    await writeChatState(host, chatId, (state) => {
        const next = normalizeMahjongStore(state.modules.mahjong);
        mutate(next);
        state.modules.mahjong = next;
        store = next;
    });
    bump();
}

function fillInput(text: string): boolean {
    const box = document.querySelector<HTMLTextAreaElement>('#send_textarea');
    if (!box) return false;
    box.value = box.value.trim() ? `${box.value.replace(/\s+$/, '')}\n${text}` : text;
    box.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
}

function sessionOf(engine: MahjongEngine): MahjongSession {
    const save = engine.save();
    const final = engine.final();
    const note = final ? `第${final.ranks[0]}位` : `${engine.view().round.label} · ${engine.view().players[0].score}点`;
    return { version: MAHJONG_SAVE_VERSION, ...save, choices: [...save.choices], done: engine.finished || undefined, note };
}

// ---- 牌桌 ----
interface TableView {
    key: string;
    engine: MahjongEngine;
    names: [string, string, string, string];
    /** 每步自增，让牌桌重新读 view() */
    tick: number;
    sent: boolean;
    session: MahjongSession;
}
const table = shallowRef<TableView | null>(null);
let app: App | null = null;
let root: HTMLElement | null = null;

function closeTable(): void {
    app?.unmount();
    root?.remove();
    app = null;
    root = null;
    table.value = null;
}

function mountTable(): void {
    if (app) return;
    root = document.createElement('div');
    root.className = 'stgal-challenge-root';
    layerHost().appendChild(root);
    app = createApp({
        render: () => {
            const t = table.value;
            if (!t) return null;
            void t.tick;
            return h(MahjongTable, {
                view: t.engine.view(),
                choices: t.engine.pendingChoices(),
                names: t.names,
                lastHand: t.engine.lastHand(),
                final: t.engine.final(),
                sent: t.sent,
                onAct: (c: MahjongChoice) => act(c),
                onClose: closeTable,
                onSend: () => send(),
                onRetry: () => void start(t.key, t.names, true).catch((e) => console.warn('[ST-GaL] 重新开局失败', e)),
            });
        },
    });
    app.mount(root);
}

function send(): void {
    const t = table.value;
    const final = t?.engine.final();
    if (!t || !final) return;
    table.value = { ...t, sent: fillInput(mahjongMessage(final, t.engine.hands())), tick: t.tick + 1 };
}

let saving: Promise<void> = Promise.resolve();
function queueSave(host: Host, key: string, session: MahjongSession): void {
    saving = saving
        .then(() => {
            const t = table.value;
            if (t?.key === key && t.session !== session) return; // 已有更新的一步排在后面
            return persist(host, (s) => { s.sessions[key] = session; });
        })
        .catch((error) => console.warn('[ST-GaL] 麻将存档失败', error));
}

function act(choice: MahjongChoice): void {
    const t = table.value;
    const host = ctx?.host;
    if (!t || !host || t.engine.finished) return;
    try {
        t.engine.act(choice);
    } catch (error) {
        console.warn('[ST-GaL] 麻将操作无效', error);
        return;
    }
    const session = sessionOf(t.engine);
    store.sessions[t.key] = session;
    table.value = { ...t, session, tick: t.tick + 1, sent: false };
    if (t.engine.finished) send();
    queueSave(host, t.key, session);
}

async function start(key: string, names: [string, string, string, string], fresh: boolean): Promise<void> {
    const host = ctx?.host;
    if (!host) return;
    let session = store.sessions[key];
    let engine: MahjongEngine | null = null;
    if (!fresh && session && session.version === MAHJONG_SAVE_VERSION) {
        const cached = engines.get(key);
        if (cached && cached.choices.length === session.choices.length) engine = cached;
        else {
            try {
                engine = replayMahjong(session.seed, session.opts, session.choices);
            } catch (error) {
                console.warn('[ST-GaL] 麻将存档回放失败，重新开局', error);
            }
        }
    }
    if (!engine) {
        engine = createMahjong(crypto.getRandomValues(new Uint32Array(1))[0]!, { dealer: 'self' });
        session = sessionOf(engine);
        const created = session;
        await persist(host, (s) => { s.sessions[key] = created; });
    }
    engines.set(key, engine);
    table.value = { key, engine, names, tick: 0, sent: false, session: session! };
    mountTable();
}

async function refresh(host: Host): Promise<void> {
    if (!ctx) return;
    const id = currentChatId(host);
    if (!id) {
        floors = [];
        store = { sessions: {} };
        engines.clear();
    } else {
        const read = await readFloors(host);
        if (!ctx || currentChatId(host) !== id) return;
        floors = read;
        store = normalizeMahjongStore(readChatState(host).modules.mahjong);
        const t = table.value;
        if (t) store.sessions[t.key] = t.session; // 牌桌上的这局以内存为准（保存可能还在排队）
        if (pruneMahjong(store, floors.length)) {
            const keep = new Set(Object.keys(store.sessions));
            for (const k of engines.keys()) if (!keep.has(k)) engines.delete(k);
            void persist(host, (s) => { for (const k of Object.keys(s.sessions)) if (!keep.has(k)) delete s.sessions[k]; }).catch(() => {});
        }
    }
    bump();
}

const mahjong: StGalModule = {
    id: 'mahjong',
    async activate(context) {
        ctx = context;
        const host = context.host;
        enableDirective('mahjong', true);
        registerStrippedDirective('mahjong-result');
        registerStrippedDirective('mahjong-final');
        mahjongProvider.value = {
            status,
            open(floor, ev: MahjongEvent) {
                const c = host.ctx() as Record<string, any>;
                const names = seatNames(ev.opponents, String(c.name1 ?? ''));
                void start(keyOf(floor), names, false).catch((error) => console.warn('[ST-GaL] 打开牌局失败', error));
            },
        };
        inject(host, buildMahjongPrompt());
        unsubscribe = subscribeChatUpdates(host, () => void refresh(host), 400);
        await refresh(host);
    },
    deactivate() {
        unsubscribe?.();
        unsubscribe = null;
        closeTable();
        enableDirective('mahjong', false);
        unregisterStrippedDirective('mahjong-result');
        unregisterStrippedDirective('mahjong-final');
        mahjongProvider.value = null;
        if (ctx) inject(ctx.host, '');
        ctx = null;
        floors = [];
        store = { sessions: {} };
        engines.clear();
        bump();
    },
};

export default mahjong;
