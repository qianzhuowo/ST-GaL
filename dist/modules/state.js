import { t as e } from "./chat.js";
import { t } from "./events.js";
import { r as n, s as r } from "./chat-state.js";
import { t as i } from "./character-hook.js";
import { a, i as o } from "./directive-tags.js";
import { a as s, c, i as l, n as u, o as d, r as f, s as p, t as m } from "./model.js";
// src/modules/state/index.ts
var h = "ST-GaL-state", g = 1, _ = 0, v = 1500, y = null, b = null, x = f(), S = {}, C = "", w = 0, T = 0, E = null, D = Promise.resolve(), O = (e) => String(e.ctx().getCurrentChatId?.() ?? "");
function k(e, t) {
	let n = e.ctx();
	if (typeof n.setExtensionPrompt != "function") return;
	let r = y?.settings.prompt.depth ?? 1;
	n.setExtensionPrompt(h, t, g, r, !1, _);
}
function A(e) {
	E && clearTimeout(E);
	let t = C;
	E = setTimeout(() => {
		E = null, j(e, t);
	}, v);
}
async function j(e, t) {
	if (!t || t !== C) return;
	let n = JSON.parse(JSON.stringify(x));
	try {
		await r(e, t, (e) => {
			e.modules.state = n;
		});
	} catch (e) {
		console.warn("[ST-GaL] 角色状态保存失败", e), M("error", `角色状态保存失败：${e?.message ?? e}`);
	}
}
function M(e, t) {
	let n = globalThis.toastr;
	n?.[e] && n[e](t, "ST-GaL");
}
function N() {
	return D = D.then(P, P), D;
}
async function P() {
	if (!y) return;
	let { host: t } = y, r = O(t);
	if (r !== C && (E &&= (clearTimeout(E), null), C = r, x = p(n(t).modules.state)), !r) {
		S = {}, w = 0, T = 0, i({}), k(t, ""), L();
		return;
	}
	let a = await e(t);
	y && O(t) === r && (w = a.length, T = a[a.length - 1]?.swipeId ?? 0, c(x, a, a.length) && A(t), S = d(x), i(S), k(t, l(S)), L());
}
var F = (e) => e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
function I() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"state-panel\"]");
}
function L() {
	let e = I();
	if (!e) return;
	if (!y) {
		e.innerHTML = "";
		return;
	}
	let t = Object.keys(S), n = t.map((e) => {
		let t = S[e], n = F(e);
		return `<tr data-stgal-state-row="${n}">
                <td>${n}</td>
                <td><input type="number" class="text_pole" min="-100" max="100" data-field="favor" value="${t.favor}"> <small>${s(t.favor)}</small></td>
                <td><input type="text" class="text_pole" data-field="outfit" value="${F(t.outfit)}" placeholder="未指定"></td>
                <td><input type="text" class="text_pole" data-field="mood" value="${F(t.mood)}" placeholder="未指定"></td>
            </tr>`;
	}).join(""), r = Object.keys(x.manual).reduce((e, t) => e + m(x, t).length, 0);
	e.innerHTML = `
        <b>角色状态（本聊天）</b>
        ${t.length ? `<table class="stgal-state-table"><thead><tr><th>角色</th><th>好感</th><th>服装</th><th>心情</th></tr></thead><tbody>${n}</tbody></table>` : "<small data-stgal-state-empty>还没有角色状态。AI 在正文里写 [igs-state:角色名|好感+3|服装=校服|心情=害羞] 后会出现在这里。</small>"}
        <div class="stgal-settings-actions">
            <button type="button" class="menu_button" data-stgal-state="undo-manual" ${r ? "" : "disabled"}>撤销手动修改（${r}）</button>
        </div>`, e.querySelectorAll("tr[data-stgal-state-row] input").forEach((e) => {
		e.addEventListener("change", () => {
			let t = e.closest("tr").getAttribute("data-stgal-state-row") ?? "", n = e.dataset.field, r = n === "favor" ? { favor: Number(e.value) } : { [n]: e.value };
			z(R(t), r);
		});
	}), e.querySelector("[data-stgal-state=\"undo-manual\"]")?.addEventListener("click", () => void B());
}
function R(e) {
	let t = document.createElement("textarea");
	return t.innerHTML = e, t.value;
}
async function z(e, t) {
	y && C && (u(x, w - 1, T, e, t) && await j(y.host, C), await N());
}
async function B() {
	y && C && (x.manual = {}, x.swipes = {}, await j(y.host, C), await N());
}
var V = {
	id: "state",
	async activate(e) {
		y = e, C = "", x = f(), o("state"), i({}), b = t(e.host, () => void N(), 400), await N();
	},
	async deactivate() {
		b?.(), b = null, E && y && (clearTimeout(E), E = null, await j(y.host, C)), y && k(y.host, ""), a("state"), i(null), y = null, S = {}, L();
	}
};
export { h as STATE_PROMPT_KEY, V as default };
