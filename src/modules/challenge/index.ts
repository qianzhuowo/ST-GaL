// 可选模块 10：日常挑战卡牌战斗。默认关闭，开启后：
// - 正文 [igs-challenge:事件|领域|难度] 解析成演出事件，阅读器显示挑战卡片与「应战」按钮；
// - 进行中的局只存 {seed, setup, actions}（按 楼层:回复:事件 存在本聊天），打开时用引擎回放恢复；
// - 打完后把 [igs-challenge-result:事件|档位]（模块 8 开启时附带数值标签）填进输入框，随下一条用户消息发出；
//   结算状态每次从楼层正文推出，删掉那条消息就回到「可重打」；
// - 注入标签说明（独立 extension prompt ST-GaL-challenge）。
import { createApp, h, shallowRef, type App } from 'vue';
import { layerHost } from '@/ui/window/fullscreen';
import type { StGalModule, ModuleContext } from '@/modules/registry';
import type { Host } from '@/host/context';
import { readFloors, type Floor } from '@/host/chat';
import { subscribeChatUpdates } from '@/host/events';
import { enableDirective, registerStrippedDirective, unregisterStrippedDirective } from '@/parse/directive-tags';
import { readChatState, writeChatState } from '@/state/chat-state';
import { challengeProvider, challengeRevision, type ChallengeCardState } from '@/state/challenge-hook';
import type { ChallengeEvent } from '@/stage/events';
import {
    ENGINE_VERSION,
    challengeOutcome,
    createChallenge,
    replayChallenge,
    tryApplyAction,
    type BattleEvent,
    type BattleState,
} from '@/modules/challenge/engine';
import {
    CHALLENGE_PROMPT_KEY,
    buildChallengePrompt,
    isCurrentVersion,
    normalizeChallengeStore,
    pruneSessions,
    resultMessage,
    sessionKey,
    settledOutcome,
    type ChallengeAction,
    type ChallengeSession,
    type ChallengeStore,
    type Outcome,
} from '@/modules/challenge/model';
import ChallengePanel from '@/modules/challenge/ChallengePanel.vue';

const IN_CHAT = 1;
const ROLE_SYSTEM = 0;
const LOG_LINES = 8;

let ctx: ModuleContext | null = null;
let unsubscribe: (() => void) | null = null;
let floors: Floor[] = [];
let store: ChallengeStore = { sessions: {} };
/** 回放缓存：key → 动作数与局面，避免每次读卡片状态都整局重算 */
const replayCache = new Map<string, { length: number; gaveUp: boolean; state: BattleState }>();

const currentChatId = (host: Host) => String((host.ctx() as Record<string, any>).getCurrentChatId?.() ?? '');
const bump = () => { challengeRevision.value++; };

function inject(host: Host, text: string): void {
    const c = host.ctx() as Record<string, any>;
    if (typeof c.setExtensionPrompt !== 'function') return;
    c.setExtensionPrompt(CHALLENGE_PROMPT_KEY, text, IN_CHAT, ctx?.settings.prompt.depth ?? 1, false, ROLE_SYSTEM);
}

const keyOf = (floor: number, ev: ChallengeEvent) => sessionKey(floor, floors[floor]?.swipeId ?? 0, ev.event);
const floorTexts = () => floors.map((f) => ({ floor: f.index, isUser: f.isUser, text: f.text }));

function stateOf(key: string, session: ChallengeSession): BattleState | null {
    const hit = replayCache.get(key);
    if (hit && hit.length === session.actions.length && hit.gaveUp === Boolean(session.gaveUp)) return hit.state;
    try {
        const state = replayChallenge(session.seed, session.setup, session.actions);
        replayCache.set(key, { length: session.actions.length, gaveUp: Boolean(session.gaveUp), state });
        return state;
    } catch {
        return null;
    }
}

const outcomeOf = (state: BattleState, session: ChallengeSession): Outcome | null => challengeOutcome(state, { gaveUp: session.gaveUp });

function status(floor: number, ev: ChallengeEvent): ChallengeCardState {
    const settled = settledOutcome(floorTexts(), floor, ev.event);
    if (settled) return { phase: 'settled', outcome: settled };
    const key = keyOf(floor, ev);
    const session = store.sessions[key];
    if (!session) return { phase: 'new', outcome: '' };
    if (!isCurrentVersion(session)) return { phase: 'stale', outcome: '' };
    const state = stateOf(key, session);
    if (!state) return { phase: 'stale', outcome: '' };
    const outcome = outcomeOf(state, session);
    return outcome ? { phase: 'pending', outcome } : { phase: 'playing', outcome: '' };
}

async function persist(host: Host, mutate: (s: ChallengeStore) => void): Promise<void> {
    const chatId = currentChatId(host);
    if (!chatId) throw new Error('没有打开的聊天');
    await writeChatState(host, chatId, (state) => {
        const next = normalizeChallengeStore(state.modules.challenge);
        mutate(next);
        state.modules.challenge = next;
        store = next;
    });
    bump();
}

function barNames(): string[] {
    if (!ctx || ctx.settings.modules.stats !== true) return [];
    return ctx.settings.stats.bars.map((b) => b.name);
}

/** 把结果追加进宿主输入框（不自动发送） */
function fillInput(text: string): boolean {
    const box = document.querySelector<HTMLTextAreaElement>('#send_textarea');
    if (!box) return false;
    box.value = box.value.trim() ? `${box.value.replace(/\s+$/, '')}\n${text}` : text;
    box.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
}

function describe(e: BattleEvent, state: BattleState): string {
    const name = (id: string) => (id === 'hero' ? state.units.hero.name : state.units.foe.name);
    switch (e.type) {
        case 'card': return `${name(e.unitId)}：${e.name}`;
        case 'skill': return `${name(e.unitId)}：${e.name}`;
        case 'damage': return `${name(e.target)} 受到 ${e.hpLoss}${e.blocked ? `（挡下 ${e.blocked}）` : ''}`;
        case 'block': return `${name(e.target)} 防守 +${e.amount}`;
        case 'status': return `${name(e.target)} ${e.stacks > 0 ? '+' : ''}${e.stacks} 层状态`;
        case 'turn-start': return e.unitId === 'hero' ? `—— 第 ${e.turn} 回合 ——` : '';
        default: return '';
    }
}

// ---- 战斗面板 ----
interface PanelView {
    key: string;
    event: string;
    /** 面板持有这局的权威动作序列（保存排队时 refresh 读到的元数据可能还是旧的） */
    session: ChallengeSession;
    state: BattleState;
    outcome: Outcome | null;
    log: string[];
    sent: boolean;
}
const panelView = shallowRef<PanelView | null>(null);
let panelApp: App | null = null;
let panelEl: HTMLElement | null = null;

function closePanel(): void {
    panelApp?.unmount();
    panelEl?.remove();
    panelApp = null;
    panelEl = null;
    panelView.value = null;
}

function mountPanel(): void {
    if (panelApp) return;
    panelEl = document.createElement('div');
    panelEl.className = 'stgal-challenge-root';
    layerHost().appendChild(panelEl);
    panelApp = createApp({
        render: () => {
            const v = panelView.value;
            if (!v) return null;
            return h(ChallengePanel, {
                state: v.state,
                outcome: v.outcome,
                log: v.log,
                sent: v.sent,
                onAct: (a: ChallengeAction) => void act(a).catch((error) => {
                    saving = Promise.resolve();
                    console.warn('[ST-GaL] 挑战保存失败', error);
                }),
                onClose: closePanel,
                onRetry: () => void retry(),
                onSend: () => send(),
            });
        },
    });
    panelApp.mount(panelEl);
}

function send(): void {
    const v = panelView.value;
    if (!v?.outcome) return;
    const ok = fillInput(resultMessage(v.event, v.outcome, barNames()));
    panelView.value = { ...v, sent: ok };
}

async function act(action: ChallengeAction): Promise<void> {
    const v = panelView.value;
    const host = ctx?.host;
    if (!v || !host || v.outcome) return;
    const step = tryApplyAction(v.state, action);
    if (!step.ok) return;
    // 先在内存里推进并刷新面板，再按顺序保存：连点时不会出现两次写入交错
    const gaveUp = action.type === 'escape';
    const next: ChallengeSession = { ...v.session, actions: [...v.session.actions, action], gaveUp: gaveUp || undefined };
    store.sessions[v.key] = next;
    replayCache.set(v.key, { length: next.actions.length, gaveUp, state: step.state });
    const outcome = challengeOutcome(step.state, { gaveUp });
    const lines = step.events.map((e) => describe(e, step.state)).filter(Boolean);
    panelView.value = { ...v, session: next, state: step.state, outcome, log: [...v.log, ...lines].slice(-LOG_LINES), sent: false };
    if (outcome) send();
    await queueSave(host, v.key, next);
}

let saving: Promise<void> = Promise.resolve();
/** 串行保存；排到时若已有更新的一步就跳过这次 */
function queueSave(host: Host, key: string, session: ChallengeSession): Promise<void> {
    saving = saving.then(() => {
        const v = panelView.value;
        if (v?.key === key && v.session !== session) return;
        return persist(host, (s) => { s.sessions[key] = session; });
    });
    return saving;
}

function newSession(ev: ChallengeEvent): ChallengeSession {
    const seed = crypto.getRandomValues(new Uint32Array(1))[0]!;
    const c = ctx?.host.ctx() as Record<string, any> | undefined;
    const state = createChallenge(seed, { event: ev.event, domain: ev.domain, difficulty: ev.difficulty, heroName: String(c?.name1 ?? '') || undefined });
    return { version: ENGINE_VERSION, seed, setup: state.setup, actions: [] };
}

async function start(key: string, ev: ChallengeEvent, fresh: boolean): Promise<void> {
    const host = ctx?.host;
    if (!host) return;
    let session = store.sessions[key];
    if (fresh || !session || !isCurrentVersion(session)) {
        session = newSession(ev);
        const created = session;
        replayCache.delete(key);
        await persist(host, (s) => { s.sessions[key] = created; });
    }
    const state = stateOf(key, session);
    if (!state) return;
    panelView.value = { key, event: ev.event, session, state, outcome: outcomeOf(state, session), log: [], sent: false };
    mountPanel();
}

async function retry(): Promise<void> {
    const v = panelView.value;
    if (!v) return;
    await start(v.key, { kind: 'challenge', event: v.event, domain: v.state.setup.domain, difficulty: v.state.setup.difficulty }, true);
}

async function refresh(host: Host): Promise<void> {
    if (!ctx) return;
    const id = currentChatId(host);
    if (!id) {
        floors = [];
        store = { sessions: {} };
    } else {
        const read = await readFloors(host);
        if (!ctx || currentChatId(host) !== id) return;
        floors = read;
        store = normalizeChallengeStore(readChatState(host).modules.challenge);
        if (pruneSessions(store, floors.length)) {
            const keep = Object.keys(store.sessions);
            void persist(host, (s) => { for (const k of Object.keys(s.sessions)) if (!keep.includes(k)) delete s.sessions[k]; }).catch(() => {});
        }
    }
    bump();
}

const challenge: StGalModule = {
    id: 'challenge',
    async activate(context) {
        ctx = context;
        const host = context.host;
        enableDirective('challenge', true);
        registerStrippedDirective('challenge-result');
        challengeProvider.value = {
            status,
            open(floor, ev) {
                void start(keyOf(floor, ev), ev, false).catch((error) => console.warn('[ST-GaL] 打开挑战失败', error));
            },
        };
        inject(host, buildChallengePrompt());
        unsubscribe = subscribeChatUpdates(host, () => void refresh(host), 400);
        await refresh(host);
    },
    deactivate() {
        unsubscribe?.();
        unsubscribe = null;
        closePanel();
        enableDirective('challenge', false);
        unregisterStrippedDirective('challenge-result');
        challengeProvider.value = null;
        if (ctx) inject(ctx.host, '');
        ctx = null;
        floors = [];
        store = { sessions: {} };
        replayCache.clear();
        bump();
    },
};

export default challenge;
