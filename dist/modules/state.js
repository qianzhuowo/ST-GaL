import { n as e } from "./registry.js";
import { n as t } from "./chat.js";
import { t as n } from "./events.js";
import { r, s as i } from "./chat-state.js";
import { t as a } from "./character-hook.js";
import { a as o, i as s } from "./directive-tags.js";
import { a as c, c as l, i as u, n as d, o as f, r as p, s as m, t as h } from "./model.js";
// src/modules/state/index.ts
var g = "ST-GaL-state", _ = 1, v = 0, y = 1500, b = null, x = null, S = p(), C = {}, w = "", T = 0, E = 0, D = null, O = Promise.resolve(), k = (e) => String(e.ctx().getCurrentChatId?.() ?? "");
function A(e, t) {
	let n = e.ctx();
	if (typeof n.setExtensionPrompt != "function") return;
	let r = b?.settings.prompt.depth ?? 1;
	n.setExtensionPrompt(g, t, _, r, !1, v);
}
function j(e) {
	D && clearTimeout(D);
	let t = w;
	D = setTimeout(() => {
		D = null, M(e, t);
	}, y);
}
async function M(e, t) {
	if (!t || t !== w) return;
	let n = JSON.parse(JSON.stringify(S));
	try {
		await i(e, t, (e) => {
			e.modules.state = n;
		});
	} catch (e) {
		console.warn("[ST-GaL] 角色状态保存失败", e), N("error", `角色状态保存失败：${e?.message ?? e}`);
	}
}
function N(e, t) {
	let n = globalThis.toastr;
	n?.[e] && n[e](t, "ST-GaL");
}
function P() {
	return O = O.then(F, F), O;
}
async function F() {
	if (!b) return;
	let { host: e } = b, n = k(e);
	if (n !== w && (D &&= (clearTimeout(D), null), w = n, S = m(r(e).modules.state)), !n) {
		C = {}, T = 0, E = 0, a({}), A(e, ""), R();
		return;
	}
	let i = await t(e);
	b && k(e) === n && (T = i.length, E = i[i.length - 1]?.swipeId ?? 0, l(S, i, i.length) && j(e), C = f(S), a(C), A(e, u(C)), R());
}
var I = (e) => e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
function L() {
	return e("state");
}
function R() {
	let e = L();
	if (!e) return;
	if (!b) {
		e.innerHTML = "";
		return;
	}
	let t = Object.keys(C), n = t.map((e) => {
		let t = C[e], n = I(e);
		return `<tr data-stgal-state-row="${n}">
                <td>${n}</td>
                <td><input type="number" class="text_pole" min="-100" max="100" data-field="favor" value="${t.favor}"> <small>${c(t.favor)}</small></td>
                <td><input type="text" class="text_pole" data-field="outfit" value="${I(t.outfit)}" placeholder="未指定"></td>
                <td><input type="text" class="text_pole" data-field="mood" value="${I(t.mood)}" placeholder="未指定"></td>
            </tr>`;
	}).join(""), r = Object.keys(S.manual).reduce((e, t) => e + h(S, t).length, 0);
	e.innerHTML = `
        <b>角色状态（本聊天）</b>
        ${t.length ? `<table class="stgal-state-table"><thead><tr><th>角色</th><th>好感</th><th>服装</th><th>心情</th></tr></thead><tbody>${n}</tbody></table>` : "<small data-stgal-state-empty>还没有角色状态。AI 在正文里写 [igs-state:角色名|好感+3|服装=校服|心情=害羞] 后会出现在这里。</small>"}
        <div class="stgal-settings-actions">
            <button type="button" class="menu_button" data-stgal-state="undo-manual" ${r ? "" : "disabled"}>撤销手动修改（${r}）</button>
        </div>`, e.querySelectorAll("tr[data-stgal-state-row] input").forEach((e) => {
		e.addEventListener("change", () => {
			let t = e.closest("tr").getAttribute("data-stgal-state-row") ?? "", n = e.dataset.field, r = n === "favor" ? { favor: Number(e.value) } : { [n]: e.value };
			B(z(t), r);
		});
	}), e.querySelector("[data-stgal-state=\"undo-manual\"]")?.addEventListener("click", () => void V());
}
function z(e) {
	let t = document.createElement("textarea");
	return t.innerHTML = e, t.value;
}
async function B(e, t) {
	b && w && (d(S, T - 1, E, e, t) && await M(b.host, w), await P());
}
async function V() {
	b && w && (S.manual = {}, S.swipes = {}, await M(b.host, w), await P());
}
var H = {
	id: "state",
	renderPanel() {
		R();
	},
	async activate(e) {
		b = e, w = "", S = p(), s("state"), a({}), x = n(e.host, () => void P(), 400), await P();
	},
	async deactivate() {
		x?.(), x = null, D && b && (clearTimeout(D), D = null, await M(b.host, w)), b && A(b.host, ""), o("state"), a(null), b = null, C = {}, R();
	}
};
export { g as STATE_PROMPT_KEY, H as default };
