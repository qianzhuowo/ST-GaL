import { t as e } from "./chat.js";
import { t } from "./events.js";
import { A as n, C as r, D as i, E as a, M as o, N as s, O as c, S as l, T as u, _ as d, b as f, g as p, h as m, j as h, k as g, m as _, p as v, r as y, v as b, w as x, x as S, y as C } from "./settings.js";
import { a as w, i as T, n as E } from "./directive-tags.js";
import { r as D, s as O } from "./chat-state.js";
import { n as k, t as A } from "./stats-hook.js";
// src/modules/stats/index.ts
var j = [
	"stat",
	"money",
	"use"
], M = 1, N = 0, P = null, F = null, I = [], L = C(), R = null, z = "", B = (e) => String(e.ctx().getCurrentChatId?.() ?? ""), V = () => P?.settings.modules.items === !0, H = () => P?.settings.modules.shop === !0 ? P.settings.shop : null, U = !1;
function W() {
	let e = !!(P && H());
	e !== U && (e ? T("points") : w("points"), U = e);
}
var G = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function K(e, t) {
	let n = e.ctx();
	typeof n.setExtensionPrompt == "function" && n.setExtensionPrompt(m, t, M, P?.settings.prompt.depth ?? 1, !1, N);
}
function q() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"stats-panel\"]");
}
function J(e) {
	if (!P) return;
	let t = P.settings.stats, n = H();
	W(), R = r(I, L, t, n), k.value = Object.freeze({
		bars: R.bars.map((e) => ({
			name: e.name,
			value: e.value,
			max: e.max
		})),
		money: R.money,
		currency: t.currency,
		points: n ? {
			name: n.pointsName,
			value: R.points
		} : null
	}), K(e, f(R, t, I.length - 1, V(), n)), Q(e);
}
async function Y(t) {
	if (!P) return;
	let n = B(t);
	if (z = n, !n) I = [], L = C();
	else {
		let r = await e(t);
		if (!P || B(t) !== n) return;
		let i = V();
		I = r.map((e) => ({
			index: e.index,
			swipeId: e.swipeId,
			text: e.text,
			missing: e.missing,
			gains: i ? E(e.text).filter((e) => e.kind === "item") : []
		})), L = x(D(t).modules.stats), a(L, I.length) && X(t, n);
	}
	J(t);
}
async function X(e, t) {
	let n = JSON.parse(JSON.stringify(L));
	await O(e, t, (e) => {
		e.modules.stats = n;
	});
}
async function Z(e, t) {
	if (!P || !z || !I.length) return;
	let n = I[I.length - 1];
	d(L, n.index, n.swipeId, t), J(e), await X(e, z);
}
function Q(e) {
	let t = q();
	if (!t || !P || !R) return;
	let n = P.settings.stats, r = p(I, L), i = R.bars.map((e) => `
        <tr data-stgal-stats-bar="${G(e.name)}">
            <td>${G(e.name)}</td>
            <td><input type="number" class="text_pole" data-stgal-stats-set="${G(e.id)}" min="0" max="${e.max}" value="${e.value}"></td>
            <td><small>/ ${e.max}</small></td>
        </tr>`).join(""), a = V() ? R.inventory.length ? `<table class="stgal-items-table"><tbody>${R.inventory.map((e) => `
                <tr data-stgal-stats-item="${G(e.name)}">
                    <td>${G(e.name)}</td><td>×${e.held}</td><td><small>${G(e.note)}</small></td>
                    <td><button type="button" class="menu_button" data-stgal-stats-use="${G(e.name)}">使用</button>
                        <button type="button" class="menu_button" data-stgal-stats-discard="${G(e.name)}">丢弃</button></td>
                </tr>`).join("")}</tbody></table>` : "<small data-stgal-stats-empty>背包是空的。</small>" : "<small data-stgal-stats-noitems>开启「物品」模块后显示背包。</small>", o = R.shortfalls.length ? `<small data-stgal-stats-shortfall>有 ${R.shortfalls.length} 笔花费超过余额没有成立（最近：第 ${R.shortfalls[R.shortfalls.length - 1].floor + 1} 楼）。</small>` : "";
	t.innerHTML = `
        <div class="stgal-stats-panel">
            <label>数值条（名称:上限:初始值，逗号分隔，最多 6 条）
                <input type="text" class="text_pole" data-stgal-stats-config="bars" value="${G(b(n.bars))}">
            </label>
            <div class="stgal-settings-actions">
                <label>货币名 <input type="text" class="text_pole" data-stgal-stats-config="currency" value="${G(n.currency)}"></label>
                <label>初始金钱 <input type="number" class="text_pole" min="0" data-stgal-stats-config="initialMoney" value="${n.initialMoney}"></label>
            </div>
            ${z ? `<table class="stgal-state-table"><tbody>${i}
                <tr data-stgal-stats-bar="金钱"><td>金钱</td>
                    <td><input type="number" class="text_pole" data-stgal-stats-set="${v}" min="0" value="${R.money}"></td>
                    <td><small>${G(n.currency)}</small></td></tr>
            </tbody></table>
            ${o}
            <b>背包</b>
            ${a}
            ${$()}
            <div class="stgal-settings-actions">
                <button type="button" class="menu_button" data-stgal-stats="undo-manual" ${r ? "" : "disabled"}>撤销手动操作（${r}）</button>
            </div>` : "<small>打开一个聊天后显示当前数值。</small>"}
        </div>`, te(t, e);
}
function $() {
	let e = H();
	if (!e || !R || !P) return "";
	let t = P.settings.stats, n = l(R), r = e.pity ? `（保底：已连续 ${n} 次未出「${G(e.pool[e.pool.length - 1].name)}」，第 ${e.pity} 次必出）` : "", i = e.items.map((e) => `
        <tr data-stgal-shop-item="${G(e.name)}">
            <td>${G(e.name)}</td><td>${e.price}</td><td><small>${G(e.note)}</small></td>
            <td><button type="button" class="menu_button" data-stgal-shop-buy="${G(e.name)}" ${R.points >= e.price ? "" : "disabled"}>购买</button></td>
        </tr>`).join(""), a = R.log.slice(-8).reverse().map((n) => `
        <li data-stgal-stats-log="${n.status}" class="${n.status === "ok" ? "" : "stgal-stats-log-gray"}">
            第 ${n.floor + 1} 楼：${G(S(n.op, t, e))}${n.status === "off" ? "（该楼已换回复）" : n.status === "skipped" ? "（已不成立）" : ""}
        </li>`).join("");
	return `
        <div class="stgal-shop" data-stgal-shop>
            <b>随身系统</b>
            <div class="stgal-settings-actions">
                <span>${G(e.pointsName)}</span>
                <input type="number" class="text_pole" min="0" data-stgal-stats-set="${_}" value="${R.points}">
                ${R.pointsCapped ? `<small data-stgal-shop-capped>有 ${R.pointsCapped} ${G(e.pointsName)}超出单笔 20 或连续 10 楼 100 的上限，没有计入。</small>` : ""}
            </div>
            <table class="stgal-items-table"><tbody>${i}</tbody></table>
            <div class="stgal-settings-actions">
                <button type="button" class="menu_button" data-stgal-shop="draw" ${R.points >= e.drawCost ? "" : "disabled"}>抽奖（${e.drawCost} ${G(e.pointsName)}）</button>
                <small>${r}</small>
            </div>
            <div class="stgal-settings-actions">
                <input type="number" class="text_pole" min="1" data-stgal-shop="exchange-amount" placeholder="${G(e.pointsName)}数">
                <button type="button" class="menu_button" data-stgal-shop="exchange">兑换成金钱（1 : ${e.rate}）</button>
            </div>
            ${a ? `<ul class="stgal-stats-log">${a}</ul>` : ""}
            <details>
                <summary>商城与奖池设置</summary>
                <label>商品（一行一个：名称:价格:说明）<textarea class="text_pole" rows="3" data-stgal-shop-config="items">${G(s(e.items))}</textarea></label>
                <label>奖池（一行一档：档名:权重:奖品，最后一档为最高档）<textarea class="text_pole" rows="5" data-stgal-shop-config="pool">${G(h(e.pool))}</textarea></label>
                <div class="stgal-settings-actions">
                    <label>积分名 <input type="text" class="text_pole" data-stgal-shop-config="pointsName" value="${G(e.pointsName)}"></label>
                    <label>每抽 <input type="number" class="text_pole" min="1" data-stgal-shop-config="drawCost" value="${e.drawCost}"></label>
                    <label>保底（0 不保底） <input type="number" class="text_pole" min="0" data-stgal-shop-config="pity" value="${e.pity}"></label>
                    <label>1 ${G(e.pointsName)}换 <input type="number" class="text_pole" min="1" data-stgal-shop-config="rate" value="${e.rate}"></label>
                </div>
            </details>
        </div>`;
}
function ee(e, t) {
	let r = H();
	if (!r || !P) return;
	let a = P.settings;
	e.querySelectorAll("[data-stgal-shop-buy]").forEach((e) => e.addEventListener("click", () => {
		let n = r.items.find((t) => t.name === e.dataset.stgalShopBuy);
		n && R && R.points >= n.price && Z(t, {
			kind: "buy",
			item: n.name,
			price: n.price
		});
	})), e.querySelector("[data-stgal-shop=\"draw\"]")?.addEventListener("click", () => {
		if (!R || R.points < r.drawCost) return;
		let e = i(), n = o(e, r.pool, l(R), r.pity);
		Z(t, {
			kind: "draw",
			seed: e,
			cost: r.drawCost,
			...n
		});
	}), e.querySelector("[data-stgal-shop=\"exchange\"]")?.addEventListener("click", () => {
		let n = Math.round(Number(e.querySelector("[data-stgal-shop=\"exchange-amount\"]")?.value));
		R && Number.isFinite(n) && n > 0 && n <= R.points && Z(t, {
			kind: "exchange",
			points: n,
			rate: r.rate
		});
	});
	let s = (n, r) => {
		e.querySelector(`[data-stgal-shop-config="${n}"]`)?.addEventListener("change", (e) => {
			r(e.target.value), a.shop = c(a.shop), y(t), J(t);
		});
	};
	s("items", (e) => {
		a.shop.items = n(e);
	}), s("pool", (e) => {
		a.shop.pool = g(e, a.shop.pool);
	}), s("pointsName", (e) => {
		a.shop.pointsName = e;
	}), s("drawCost", (e) => {
		a.shop.drawCost = Number(e);
	}), s("pity", (e) => {
		a.shop.pity = Number(e);
	}), s("rate", (e) => {
		a.shop.rate = Number(e);
	});
}
function te(e, t) {
	ee(e, t);
	let n = P.settings, r = () => {
		y(t), J(t);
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
		Number.isFinite(n) && n >= 0 ? Z(t, {
			kind: "set",
			target: e.dataset.stgalStatsSet,
			value: n
		}) : Q(t);
	})), e.querySelectorAll("[data-stgal-stats-use]").forEach((e) => e.addEventListener("click", () => {
		Z(t, {
			kind: "use",
			item: e.dataset.stgalStatsUse,
			count: 1
		});
	})), e.querySelectorAll("[data-stgal-stats-discard]").forEach((e) => e.addEventListener("click", () => {
		Z(t, {
			kind: "discard",
			item: e.dataset.stgalStatsDiscard,
			count: 1
		});
	})), e.querySelector("[data-stgal-stats=\"undo-manual\"]")?.addEventListener("click", () => {
		z && (L = C(), J(t), X(t, z));
	});
}
var ne = {
	id: "stats",
	async activate(e) {
		P = e;
		let n = e.host;
		for (let e of j) T(e);
		A.value = { refresh: () => void Y(n) }, F = t(n, () => void Y(n), 400), await Y(n);
	},
	deactivate() {
		F?.(), F = null;
		for (let e of j) w(e);
		U && w("points"), U = !1, A.value = null, k.value = null, P && K(P.host, "");
		let e = q();
		e && (e.innerHTML = ""), P = null, I = [], L = C(), R = null, z = "";
	}
};
export { ne as default };
