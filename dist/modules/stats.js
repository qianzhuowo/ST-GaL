import { t as e } from "./chat.js";
import { t } from "./events.js";
import { a as n, c as r, d as i, f as a, i as o, l as s, m as c, o as l, p as u, r as d, s as f, u as p } from "./settings.js";
import { a as m, i as h, n as g } from "./directive-tags.js";
import { r as _, s as v } from "./chat-state.js";
import { t as y } from "./stats-hook.js";
// src/modules/stats/index.ts
var b = [
	"stat",
	"money",
	"use"
], x = 1, S = 0, C = null, w = null, T = [], E = s(), D = null, O = "", k = (e) => String(e.ctx().getCurrentChatId?.() ?? ""), A = () => C?.settings.modules.items === !0, j = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function M(e, t) {
	let r = e.ctx();
	typeof r.setExtensionPrompt == "function" && r.setExtensionPrompt(n, t, x, C?.settings.prompt.depth ?? 1, !1, S);
}
function N() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"stats-panel\"]");
}
function P(e) {
	if (!C) return;
	let t = C.settings.stats;
	D = i(T, E, t), y.value = Object.freeze({
		bars: D.bars.map((e) => ({
			name: e.name,
			value: e.value,
			max: e.max
		})),
		money: D.money,
		currency: t.currency
	}), M(e, p(D, t, T.length - 1, A())), R(e);
}
async function F(t) {
	if (!C) return;
	let n = k(t);
	if (O = n, !n) T = [], E = s();
	else {
		let r = await e(t);
		if (!C || k(t) !== n) return;
		let i = A();
		T = r.map((e) => ({
			index: e.index,
			swipeId: e.swipeId,
			text: e.text,
			missing: e.missing,
			gains: i ? g(e.text).filter((e) => e.kind === "item") : []
		})), E = a(_(t).modules.stats), c(E, T.length) && I(t, n);
	}
	P(t);
}
async function I(e, t) {
	let n = JSON.parse(JSON.stringify(E));
	await v(e, t, (e) => {
		e.modules.stats = n;
	});
}
async function L(e, t) {
	if (!C || !O || !T.length) return;
	let n = T[T.length - 1];
	f(E, n.index, n.swipeId, t), P(e), await I(e, O);
}
function R(e) {
	let t = N();
	if (!t || !C || !D) return;
	let n = C.settings.stats, i = l(T, E), a = D.bars.map((e) => `
        <tr data-stgal-stats-bar="${j(e.name)}">
            <td>${j(e.name)}</td>
            <td><input type="number" class="text_pole" data-stgal-stats-set="${j(e.id)}" min="0" max="${e.max}" value="${e.value}"></td>
            <td><small>/ ${e.max}</small></td>
        </tr>`).join(""), s = A() ? D.inventory.length ? `<table class="stgal-items-table"><tbody>${D.inventory.map((e) => `
                <tr data-stgal-stats-item="${j(e.name)}">
                    <td>${j(e.name)}</td><td>×${e.held}</td><td><small>${j(e.note)}</small></td>
                    <td><button type="button" class="menu_button" data-stgal-stats-use="${j(e.name)}">使用</button>
                        <button type="button" class="menu_button" data-stgal-stats-discard="${j(e.name)}">丢弃</button></td>
                </tr>`).join("")}</tbody></table>` : "<small data-stgal-stats-empty>背包是空的。</small>" : "<small data-stgal-stats-noitems>开启「物品」模块后显示背包。</small>", c = D.shortfalls.length ? `<small data-stgal-stats-shortfall>有 ${D.shortfalls.length} 笔花费超过余额没有成立（最近：第 ${D.shortfalls[D.shortfalls.length - 1].floor + 1} 楼）。</small>` : "";
	t.innerHTML = `
        <div class="stgal-stats-panel">
            <label>数值条（名称:上限:初始值，逗号分隔，最多 6 条）
                <input type="text" class="text_pole" data-stgal-stats-config="bars" value="${j(r(n.bars))}">
            </label>
            <div class="stgal-settings-actions">
                <label>货币名 <input type="text" class="text_pole" data-stgal-stats-config="currency" value="${j(n.currency)}"></label>
                <label>初始金钱 <input type="number" class="text_pole" min="0" data-stgal-stats-config="initialMoney" value="${n.initialMoney}"></label>
            </div>
            ${O ? `<table class="stgal-state-table"><tbody>${a}
                <tr data-stgal-stats-bar="金钱"><td>金钱</td>
                    <td><input type="number" class="text_pole" data-stgal-stats-set="${o}" min="0" value="${D.money}"></td>
                    <td><small>${j(n.currency)}</small></td></tr>
            </tbody></table>
            ${c}
            <b>背包</b>
            ${s}
            <div class="stgal-settings-actions">
                <button type="button" class="menu_button" data-stgal-stats="undo-manual" ${i ? "" : "disabled"}>撤销手动操作（${i}）</button>
            </div>` : "<small>打开一个聊天后显示当前数值。</small>"}
        </div>`, z(t, e);
}
function z(e, t) {
	let n = C.settings, r = () => {
		d(t), P(t);
	};
	e.querySelector("[data-stgal-stats-config=\"bars\"]")?.addEventListener("change", (e) => {
		n.stats.bars = u(e.target.value), r();
	}), e.querySelector("[data-stgal-stats-config=\"currency\"]")?.addEventListener("change", (e) => {
		n.stats.currency = e.target.value.trim().slice(0, 8) || "元", r();
	}), e.querySelector("[data-stgal-stats-config=\"initialMoney\"]")?.addEventListener("change", (e) => {
		let t = Math.round(Number(e.target.value));
		n.stats.initialMoney = Number.isFinite(t) && t >= 0 ? Math.min(t, 99999999) : 0, r();
	}), e.querySelectorAll("[data-stgal-stats-set]").forEach((e) => e.addEventListener("change", () => {
		let n = Math.round(Number(e.value));
		Number.isFinite(n) && n >= 0 ? L(t, {
			kind: "set",
			target: e.dataset.stgalStatsSet,
			value: n
		}) : R(t);
	})), e.querySelectorAll("[data-stgal-stats-use]").forEach((e) => e.addEventListener("click", () => {
		L(t, {
			kind: "use",
			item: e.dataset.stgalStatsUse,
			count: 1
		});
	})), e.querySelectorAll("[data-stgal-stats-discard]").forEach((e) => e.addEventListener("click", () => {
		L(t, {
			kind: "discard",
			item: e.dataset.stgalStatsDiscard,
			count: 1
		});
	})), e.querySelector("[data-stgal-stats=\"undo-manual\"]")?.addEventListener("click", () => {
		O && (E = s(), P(t), I(t, O));
	});
}
var B = {
	id: "stats",
	async activate(e) {
		C = e;
		let n = e.host;
		for (let e of b) h(e);
		w = t(n, () => void F(n), 400), await F(n);
	},
	deactivate() {
		w?.(), w = null;
		for (let e of b) m(e);
		y.value = null, C && M(C.host, "");
		let e = N();
		e && (e.innerHTML = ""), C = null, T = [], E = s(), D = null, O = "";
	}
};
export { B as default };
