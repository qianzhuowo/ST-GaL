import { n as e } from "./registry.js";
import { n as t } from "./chat.js";
import { t as n } from "./events.js";
import { Cn as r, Sn as i, _n as a, an as o, bn as s, cn as c, dn as l, fn as u, gn as d, hn as f, in as p, ln as m, mn as h, on as g, pn as _, r as v, rn as y, sn as b, un as x, vn as S, xn as C, yn as w } from "./settings.js";
import { a as T, o as E, r as D } from "./directive-tags.js";
import { r as O, s as k } from "./chat-state.js";
import { n as A, t as j } from "./stats-hook.js";
// src/modules/stats/index.ts
var M = [
	"stat",
	"money",
	"use"
], N = 1, P = 0, F = null, I = null, L = [], R = m(), z = null, B = "", V = (e) => String(e.ctx().getCurrentChatId?.() ?? ""), H = () => F?.settings.modules.items === !0, U = () => F?.settings.modules.shop === !0 ? F.settings.shop : null, W = !1;
function G() {
	let e = !!(F && U());
	e !== W && (e ? T("points") : E("points"), W = e);
}
var K = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function q(e, t) {
	let n = e.ctx();
	typeof n.setExtensionPrompt == "function" && n.setExtensionPrompt(o, t, N, F?.settings.prompt.depth ?? 1, !1, P);
}
function J() {
	return e("stats");
}
function Y(e) {
	if (!F) return;
	let t = F.settings.stats, n = U();
	G(), z = _(L, R, t, n), A.value = Object.freeze({
		bars: z.bars.map((e) => ({
			name: e.name,
			value: e.value,
			max: e.max
		})),
		money: z.money,
		currency: t.currency,
		points: n ? {
			name: n.pointsName,
			value: z.points
		} : null,
		inventory: z.inventory.map((e) => ({
			name: e.name,
			held: e.held,
			note: e.note
		}))
	}), q(e, x(z, t, L.length - 1, H(), n)), $(e);
}
async function X(e) {
	if (!F) return;
	let n = V(e);
	if (B = n, !n) L = [], R = m();
	else {
		let r = await t(e);
		if (!F || V(e) !== n) return;
		let i = H();
		L = r.map((e) => ({
			index: e.index,
			swipeId: e.swipeId,
			text: e.text,
			missing: e.missing,
			gains: i ? D(e.text).filter((e) => e.kind === "item") : []
		})), R = h(O(e).modules.stats), d(R, L.length) && Z(e, n);
	}
	Y(e);
}
async function Z(e, t) {
	let n = JSON.parse(JSON.stringify(R));
	await k(e, t, (e) => {
		e.modules.stats = n;
	});
}
async function Q(e, t) {
	if (!F || !B || !L.length) return;
	let n = L[L.length - 1];
	b(R, n.index, n.swipeId, t), Y(e), await Z(e, B);
}
function $(e) {
	let t = J();
	if (!t || !F || !z) return;
	let n = F.settings.stats, r = g(L, R), i = z.bars.map((e) => `
        <tr data-stgal-stats-bar="${K(e.name)}">
            <td>${K(e.name)}</td>
            <td><input type="number" class="text_pole" data-stgal-stats-set="${K(e.id)}" min="0" max="${e.max}" value="${e.value}"></td>
            <td><small>/ ${e.max}</small></td>
        </tr>`).join(""), a = H() ? z.inventory.length ? `<table class="stgal-items-table"><tbody>${z.inventory.map((e) => `
                <tr data-stgal-stats-item="${K(e.name)}">
                    <td>${K(e.name)}</td><td>×${e.held}</td><td><small>${K(e.note)}</small></td>
                    <td><button type="button" class="menu_button" data-stgal-stats-use="${K(e.name)}">使用</button>
                        <button type="button" class="menu_button" data-stgal-stats-discard="${K(e.name)}">丢弃</button></td>
                </tr>`).join("")}</tbody></table>` : "<small data-stgal-stats-empty>背包是空的。</small>" : "<small data-stgal-stats-noitems>开启「物品」模块后显示背包。</small>", o = z.shortfalls.length ? `<small data-stgal-stats-shortfall>有 ${z.shortfalls.length} 笔花费超过余额没有成立（最近：第 ${z.shortfalls[z.shortfalls.length - 1].floor + 1} 楼）。</small>` : "";
	t.innerHTML = `
        <div class="stgal-stats-panel">
            <label>数值条（名称:上限:初始值，逗号分隔，最多 6 条）
                <input type="text" class="text_pole" data-stgal-stats-config="bars" value="${K(c(n.bars))}">
            </label>
            <div class="stgal-settings-actions">
                <label>货币名 <input type="text" class="text_pole" data-stgal-stats-config="currency" value="${K(n.currency)}"></label>
                <label>初始金钱 <input type="number" class="text_pole" min="0" data-stgal-stats-config="initialMoney" value="${n.initialMoney}"></label>
            </div>
            ${B ? `<table class="stgal-state-table"><tbody>${i}
                <tr data-stgal-stats-bar="金钱"><td>金钱</td>
                    <td><input type="number" class="text_pole" data-stgal-stats-set="${y}" min="0" value="${z.money}"></td>
                    <td><small>${K(n.currency)}</small></td></tr>
            </tbody></table>
            ${o}
            <b>背包</b>
            ${a}
            ${ee()}
            <div class="stgal-settings-actions">
                <button type="button" class="menu_button" data-stgal-stats="undo-manual" ${r ? "" : "disabled"}>撤销手动操作（${r}）</button>
            </div>` : "<small>打开一个聊天后显示当前数值。</small>"}
        </div>`, ne(t, e);
}
function ee() {
	let e = U();
	if (!e || !z || !F) return "";
	let t = F.settings.stats, n = u(z), i = e.pity ? `（保底：已连续 ${n} 次未出「${K(e.pool[e.pool.length - 1].name)}」，第 ${e.pity} 次必出）` : "", a = e.items.map((e) => `
        <tr data-stgal-shop-item="${K(e.name)}">
            <td>${K(e.name)}</td><td>${e.price}</td><td><small>${K(e.note)}</small></td>
            <td><button type="button" class="menu_button" data-stgal-shop-buy="${K(e.name)}" ${z.points >= e.price ? "" : "disabled"}>购买</button></td>
        </tr>`).join(""), o = z.log.slice(-8).reverse().map((n) => `
        <li data-stgal-stats-log="${n.status}" class="${n.status === "ok" ? "" : "stgal-stats-log-gray"}">
            第 ${n.floor + 1} 楼：${K(l(n.op, t, e))}${n.status === "off" ? "（该楼已换回复）" : n.status === "skipped" ? "（已不成立）" : ""}
        </li>`).join("");
	return `
        <div class="stgal-shop" data-stgal-shop>
            <b>随身系统</b>
            <div class="stgal-settings-actions">
                <span>${K(e.pointsName)}</span>
                <input type="number" class="text_pole" min="0" data-stgal-stats-set="${p}" value="${z.points}">
                ${z.pointsCapped ? `<small data-stgal-shop-capped>有 ${z.pointsCapped} ${K(e.pointsName)}超出单笔 20 或连续 10 楼 100 的上限，没有计入。</small>` : ""}
            </div>
            <table class="stgal-items-table"><tbody>${a}</tbody></table>
            <div class="stgal-settings-actions">
                <button type="button" class="menu_button" data-stgal-shop="draw" ${z.points >= e.drawCost ? "" : "disabled"}>抽奖（${e.drawCost} ${K(e.pointsName)}）</button>
                <small>${i}</small>
            </div>
            <div class="stgal-settings-actions">
                <input type="number" class="text_pole" min="1" data-stgal-shop="exchange-amount" placeholder="${K(e.pointsName)}数">
                <button type="button" class="menu_button" data-stgal-shop="exchange">兑换成金钱（1 : ${e.rate}）</button>
            </div>
            ${o ? `<ul class="stgal-stats-log">${o}</ul>` : ""}
            <details>
                <summary>商城与奖池设置</summary>
                <label>商品（一行一个：名称:价格:说明）<textarea class="text_pole" rows="3" data-stgal-shop-config="items">${K(r(e.items))}</textarea></label>
                <label>奖池（一行一档：档名:权重:奖品，最后一档为最高档）<textarea class="text_pole" rows="5" data-stgal-shop-config="pool">${K(C(e.pool))}</textarea></label>
                <div class="stgal-settings-actions">
                    <label>积分名 <input type="text" class="text_pole" data-stgal-shop-config="pointsName" value="${K(e.pointsName)}"></label>
                    <label>每抽 <input type="number" class="text_pole" min="1" data-stgal-shop-config="drawCost" value="${e.drawCost}"></label>
                    <label>保底（0 不保底） <input type="number" class="text_pole" min="0" data-stgal-shop-config="pity" value="${e.pity}"></label>
                    <label>1 ${K(e.pointsName)}换 <input type="number" class="text_pole" min="1" data-stgal-shop-config="rate" value="${e.rate}"></label>
                </div>
            </details>
        </div>`;
}
function te(e, t) {
	let n = U();
	if (!n || !F) return;
	let r = F.settings;
	e.querySelectorAll("[data-stgal-shop-buy]").forEach((e) => e.addEventListener("click", () => {
		let r = n.items.find((t) => t.name === e.dataset.stgalShopBuy);
		r && z && z.points >= r.price && Q(t, {
			kind: "buy",
			item: r.name,
			price: r.price
		});
	})), e.querySelector("[data-stgal-shop=\"draw\"]")?.addEventListener("click", () => {
		if (!z || z.points < n.drawCost) return;
		let e = a(), r = i(e, n.pool, u(z), n.pity);
		Q(t, {
			kind: "draw",
			seed: e,
			cost: n.drawCost,
			...r
		});
	}), e.querySelector("[data-stgal-shop=\"exchange\"]")?.addEventListener("click", () => {
		let r = Math.round(Number(e.querySelector("[data-stgal-shop=\"exchange-amount\"]")?.value));
		z && Number.isFinite(r) && r > 0 && r <= z.points && Q(t, {
			kind: "exchange",
			points: r,
			rate: n.rate
		});
	});
	let o = (n, i) => {
		e.querySelector(`[data-stgal-shop-config="${n}"]`)?.addEventListener("change", (e) => {
			i(e.target.value), r.shop = S(r.shop), v(t), Y(t);
		});
	};
	o("items", (e) => {
		r.shop.items = s(e);
	}), o("pool", (e) => {
		r.shop.pool = w(e, r.shop.pool);
	}), o("pointsName", (e) => {
		r.shop.pointsName = e;
	}), o("drawCost", (e) => {
		r.shop.drawCost = Number(e);
	}), o("pity", (e) => {
		r.shop.pity = Number(e);
	}), o("rate", (e) => {
		r.shop.rate = Number(e);
	});
}
function ne(e, t) {
	te(e, t);
	let n = F.settings, r = () => {
		v(t), Y(t);
	};
	e.querySelector("[data-stgal-stats-config=\"bars\"]")?.addEventListener("change", (e) => {
		n.stats.bars = f(e.target.value), r();
	}), e.querySelector("[data-stgal-stats-config=\"currency\"]")?.addEventListener("change", (e) => {
		n.stats.currency = e.target.value.trim().slice(0, 8) || "元", r();
	}), e.querySelector("[data-stgal-stats-config=\"initialMoney\"]")?.addEventListener("change", (e) => {
		let t = Math.round(Number(e.target.value));
		n.stats.initialMoney = Number.isFinite(t) && t >= 0 ? Math.min(t, 99999999) : 0, r();
	}), e.querySelectorAll("[data-stgal-stats-set]").forEach((e) => e.addEventListener("change", () => {
		let n = Math.round(Number(e.value));
		Number.isFinite(n) && n >= 0 ? Q(t, {
			kind: "set",
			target: e.dataset.stgalStatsSet,
			value: n
		}) : $(t);
	})), e.querySelectorAll("[data-stgal-stats-use]").forEach((e) => e.addEventListener("click", () => {
		Q(t, {
			kind: "use",
			item: e.dataset.stgalStatsUse,
			count: 1
		});
	})), e.querySelectorAll("[data-stgal-stats-discard]").forEach((e) => e.addEventListener("click", () => {
		Q(t, {
			kind: "discard",
			item: e.dataset.stgalStatsDiscard,
			count: 1
		});
	})), e.querySelector("[data-stgal-stats=\"undo-manual\"]")?.addEventListener("click", () => {
		B && (R = m(), Y(t), Z(t, B));
	});
}
var re = {
	id: "stats",
	renderPanel() {
		F && $(F.host);
	},
	async activate(e) {
		F = e;
		let t = e.host;
		for (let e of M) T(e);
		j.value = { refresh: () => void X(t) }, I = n(t, () => void X(t), 400), await X(t);
	},
	deactivate() {
		I?.(), I = null;
		for (let e of M) E(e);
		W && E("points"), W = !1, j.value = null, A.value = null, F && q(F.host, "");
		let e = J();
		e && (e.innerHTML = ""), F = null, L = [], R = m(), z = null, B = "";
	}
};
export { re as default };
