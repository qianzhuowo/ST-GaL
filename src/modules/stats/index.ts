// 可选模块 8：数值、货币与背包。默认关闭，开启后：
// - 正文 [igs-stat] / [igs-money] / [igs-use] 从演出正文剥离，由这里按楼层当前回复结算（切换回复、删楼自动回退）；
// - 注入标签写法与当前数值、余额、背包（独立 extension prompt ST-GaL-stats）；
// - 状态栏显示数值条与余额；设置面板可配数值条与货币，可对背包物品「使用 / 丢弃」、直接修正数值，并可撤销。
// 背包的获得来自模块 4「物品」：模块 4 未开启时不显示背包。
import type { StGalModule, ModuleContext } from '@/modules/registry';
import type { Host } from '@/host/context';
import { readFloors } from '@/host/chat';
import { subscribeChatUpdates } from '@/host/events';
import { saveSettings } from '@/host/settings';
import { parseEvents, registerStrippedDirective, unregisterStrippedDirective } from '@/parse/directive-tags';
import { readChatState, writeChatState } from '@/state/chat-state';
import { statsView } from '@/state/stats-hook';
import type { ItemEvent } from '@/stage/events';
import {
    MONEY_ID,
    STATS_PROMPT_KEY,
    activeManualCount,
    addManualOp,
    barsText,
    blankStatsStore,
    buildStatsPrompt,
    foldStats,
    normalizeStatsStore,
    parseBarsText,
    pruneManual,
    type ManualOp,
    type StatsFloor,
    type StatsStore,
    type StatsView,
} from '@/modules/stats/model';

const DIRECTIVES = ['stat', 'money', 'use'];
const IN_CHAT = 1;
const ROLE_SYSTEM = 0;

let ctx: ModuleContext | null = null;
let unsubscribe: (() => void) | null = null;
let floors: StatsFloor[] = [];
let store: StatsStore = blankStatsStore();
let view: StatsView | null = null;
let chatId = '';

const currentChatId = (host: Host) => String((host.ctx() as Record<string, any>).getCurrentChatId?.() ?? '');
const itemsOn = () => ctx?.settings.modules.items === true;
const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function inject(host: Host, text: string): void {
    const c = host.ctx() as Record<string, any>;
    if (typeof c.setExtensionPrompt !== 'function') return;
    c.setExtensionPrompt(STATS_PROMPT_KEY, text, IN_CHAT, ctx?.settings.prompt.depth ?? 1, false, ROLE_SYSTEM);
}

function panel(): HTMLElement | null {
    return document.querySelector<HTMLElement>('#stgal-settings-panel [data-stgal="stats-panel"]');
}

function recompute(host: Host): void {
    if (!ctx) return;
    const config = ctx.settings.stats;
    view = foldStats(floors, store, config);
    statsView.value = Object.freeze({ bars: view.bars.map((b) => ({ name: b.name, value: b.value, max: b.max })), money: view.money, currency: config.currency });
    inject(host, buildStatsPrompt(view, config, floors.length - 1, itemsOn()));
    render(host);
}

async function refresh(host: Host): Promise<void> {
    if (!ctx) return;
    const id = currentChatId(host);
    chatId = id;
    if (!id) {
        floors = [];
        store = blankStatsStore();
    } else {
        const read = await readFloors(host);
        if (!ctx || currentChatId(host) !== id) return;
        const withItems = itemsOn();
        floors = read.map((f) => ({
            index: f.index,
            swipeId: f.swipeId,
            text: f.text,
            missing: f.missing,
            gains: withItems ? parseEvents(f.text).filter((e): e is ItemEvent => e.kind === 'item') : [],
        }));
        store = normalizeStatsStore(readChatState(host).modules.stats);
        // 删楼后清掉已不存在楼层上的手动操作
        if (pruneManual(store, floors.length)) void persist(host, id);
    }
    recompute(host);
}

async function persist(host: Host, id: string): Promise<void> {
    const snapshot = JSON.parse(JSON.stringify(store)) as StatsStore;
    await writeChatState(host, id, (state) => {
        state.modules.stats = snapshot;
    });
}

async function manual(host: Host, op: ManualOp): Promise<void> {
    if (!ctx || !chatId || !floors.length) return;
    const last = floors[floors.length - 1]!;
    addManualOp(store, last.index, last.swipeId, op);
    recompute(host);
    await persist(host, chatId);
}

function render(host: Host): void {
    const el = panel();
    if (!el || !ctx || !view) return;
    const config = ctx.settings.stats;
    const manualCount = activeManualCount(floors, store);
    const bars = view.bars.map((b) => `
        <tr data-stgal-stats-bar="${escapeHtml(b.name)}">
            <td>${escapeHtml(b.name)}</td>
            <td><input type="number" class="text_pole" data-stgal-stats-set="${escapeHtml(b.id)}" min="0" max="${b.max}" value="${b.value}"></td>
            <td><small>/ ${b.max}</small></td>
        </tr>`).join('');
    const inventory = !itemsOn()
        ? '<small data-stgal-stats-noitems>开启「物品」模块后显示背包。</small>'
        : view.inventory.length
            ? `<table class="stgal-items-table"><tbody>${view.inventory.map((i) => `
                <tr data-stgal-stats-item="${escapeHtml(i.name)}">
                    <td>${escapeHtml(i.name)}</td><td>×${i.held}</td><td><small>${escapeHtml(i.note)}</small></td>
                    <td><button type="button" class="menu_button" data-stgal-stats-use="${escapeHtml(i.name)}">使用</button>
                        <button type="button" class="menu_button" data-stgal-stats-discard="${escapeHtml(i.name)}">丢弃</button></td>
                </tr>`).join('')}</tbody></table>`
            : '<small data-stgal-stats-empty>背包是空的。</small>';
    const shortfall = view.shortfalls.length
        ? `<small data-stgal-stats-shortfall>有 ${view.shortfalls.length} 笔花费超过余额没有成立（最近：第 ${view.shortfalls[view.shortfalls.length - 1]!.floor + 1} 楼）。</small>`
        : '';
    el.innerHTML = `
        <div class="stgal-stats-panel">
            <label>数值条（名称:上限:初始值，逗号分隔，最多 6 条）
                <input type="text" class="text_pole" data-stgal-stats-config="bars" value="${escapeHtml(barsText(config.bars))}">
            </label>
            <div class="stgal-settings-actions">
                <label>货币名 <input type="text" class="text_pole" data-stgal-stats-config="currency" value="${escapeHtml(config.currency)}"></label>
                <label>初始金钱 <input type="number" class="text_pole" min="0" data-stgal-stats-config="initialMoney" value="${config.initialMoney}"></label>
            </div>
            ${chatId ? `<table class="stgal-state-table"><tbody>${bars}
                <tr data-stgal-stats-bar="金钱"><td>金钱</td>
                    <td><input type="number" class="text_pole" data-stgal-stats-set="${MONEY_ID}" min="0" value="${view.money}"></td>
                    <td><small>${escapeHtml(config.currency)}</small></td></tr>
            </tbody></table>
            ${shortfall}
            <b>背包</b>
            ${inventory}
            <div class="stgal-settings-actions">
                <button type="button" class="menu_button" data-stgal-stats="undo-manual" ${manualCount ? '' : 'disabled'}>撤销手动操作（${manualCount}）</button>
            </div>` : '<small>打开一个聊天后显示当前数值。</small>'}
        </div>`;
    bind(el, host);
}

function bind(el: HTMLElement, host: Host): void {
    const settings = ctx!.settings;
    const saveConfig = () => {
        saveSettings(host);
        recompute(host);
    };
    el.querySelector<HTMLInputElement>('[data-stgal-stats-config="bars"]')?.addEventListener('change', (e) => {
        settings.stats.bars = parseBarsText((e.target as HTMLInputElement).value);
        saveConfig();
    });
    el.querySelector<HTMLInputElement>('[data-stgal-stats-config="currency"]')?.addEventListener('change', (e) => {
        settings.stats.currency = (e.target as HTMLInputElement).value.trim().slice(0, 8) || '元';
        saveConfig();
    });
    el.querySelector<HTMLInputElement>('[data-stgal-stats-config="initialMoney"]')?.addEventListener('change', (e) => {
        const n = Math.round(Number((e.target as HTMLInputElement).value));
        settings.stats.initialMoney = Number.isFinite(n) && n >= 0 ? Math.min(n, 99_999_999) : 0;
        saveConfig();
    });
    el.querySelectorAll<HTMLInputElement>('[data-stgal-stats-set]').forEach((input) => input.addEventListener('change', () => {
        const n = Math.round(Number(input.value));
        if (Number.isFinite(n) && n >= 0) void manual(host, { kind: 'set', target: input.dataset.stgalStatsSet!, value: n });
        else render(host);
    }));
    el.querySelectorAll<HTMLButtonElement>('[data-stgal-stats-use]').forEach((b) => b.addEventListener('click', () => {
        void manual(host, { kind: 'use', item: b.dataset.stgalStatsUse!, count: 1 });
    }));
    el.querySelectorAll<HTMLButtonElement>('[data-stgal-stats-discard]').forEach((b) => b.addEventListener('click', () => {
        void manual(host, { kind: 'discard', item: b.dataset.stgalStatsDiscard!, count: 1 });
    }));
    el.querySelector<HTMLButtonElement>('[data-stgal-stats="undo-manual"]')?.addEventListener('click', () => {
        if (!chatId) return;
        store = blankStatsStore();
        recompute(host);
        void persist(host, chatId);
    });
}

const stats: StGalModule = {
    id: 'stats',
    async activate(context) {
        ctx = context;
        const host = context.host;
        for (const d of DIRECTIVES) registerStrippedDirective(d);
        unsubscribe = subscribeChatUpdates(host, () => void refresh(host), 400);
        await refresh(host);
    },
    deactivate() {
        unsubscribe?.();
        unsubscribe = null;
        for (const d of DIRECTIVES) unregisterStrippedDirective(d);
        statsView.value = null;
        if (ctx) inject(ctx.host, '');
        const el = panel();
        if (el) el.innerHTML = '';
        ctx = null;
        floors = [];
        store = blankStatsStore();
        view = null;
        chatId = '';
    },
};

export default stats;
