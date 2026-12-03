import { t as e } from "./chat.js";
import { t } from "./events.js";
import { r as n, s as r } from "./chat-state.js";
import { t as i } from "./character-hook.js";
import { a, i as o } from "./directive-tags.js";
import { a as s, i as c, n as l, o as u, r as d, s as f, t as p } from "./model.js";
// src/modules/state/index.ts
var m = "ST-GaL-state", h = 1, g = 0, _ = 1500, v = null, y = null, b = l(), x = {}, S = "", C = 0, w = null, T = Promise.resolve(), E = (e) => String(e.ctx().getCurrentChatId?.() ?? "");
function D(e, t) {
	let n = e.ctx();
	if (typeof n.setExtensionPrompt != "function") return;
	let r = v?.settings.prompt.depth ?? 1;
	n.setExtensionPrompt(m, t, h, r, !1, g);
}
function O(e) {
	w && clearTimeout(w);
	let t = S;
	w = setTimeout(() => {
		w = null, k(e, t);
	}, _);
}
async function k(e, t) {
	if (!t || t !== S) return;
	let n = JSON.parse(JSON.stringify(b));
	try {
		await r(e, t, (e) => {
			e.modules.state = n;
		});
	} catch (e) {
		console.warn("[ST-GaL] 角色状态保存失败", e), A("error", `角色状态保存失败：${e?.message ?? e}`);
	}
}
function A(e, t) {
	let n = globalThis.toastr;
	n?.[e] && n[e](t, "ST-GaL");
}
function j() {
	return T = T.then(M, M), T;
}
async function M() {
	if (!v) return;
	let { host: t } = v, r = E(t);
	if (r !== S && (w &&= (clearTimeout(w), null), S = r, b = u(n(t).modules.state)), !r) {
		x = {}, C = 0, i({}), D(t, ""), F();
		return;
	}
	let a = await e(t);
	v && E(t) === r && (C = a.length, f(b, a, a.length) && O(t), x = s(b), i(x), D(t, d(x)), F());
}
var N = (e) => e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
function P() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"state-panel\"]");
}
function F() {
	let e = P();
	if (!e) return;
	if (!v) {
		e.innerHTML = "";
		return;
	}
	let t = Object.keys(x), n = t.map((e) => {
		let t = x[e], n = N(e);
		return `<tr data-stgal-state-row="${n}">
                <td>${n}</td>
                <td><input type="number" class="text_pole" min="-100" max="100" data-field="favor" value="${t.favor}"> <small>${c(t.favor)}</small></td>
                <td><input type="text" class="text_pole" data-field="outfit" value="${N(t.outfit)}" placeholder="未指定"></td>
                <td><input type="text" class="text_pole" data-field="mood" value="${N(t.mood)}" placeholder="未指定"></td>
            </tr>`;
	}).join(""), r = Object.values(b.manual).reduce((e, t) => e + t.length, 0);
	e.innerHTML = `
        <b>角色状态（本聊天）</b>
        ${t.length ? `<table class="stgal-state-table"><thead><tr><th>角色</th><th>好感</th><th>服装</th><th>心情</th></tr></thead><tbody>${n}</tbody></table>` : "<small data-stgal-state-empty>还没有角色状态。AI 在正文里写 [igs-state:角色名|好感+3|服装=校服|心情=害羞] 后会出现在这里。</small>"}
        <div class="stgal-settings-actions">
            <button type="button" class="menu_button" data-stgal-state="undo-manual" ${r ? "" : "disabled"}>撤销手动修改（${r}）</button>
        </div>`, e.querySelectorAll("tr[data-stgal-state-row] input").forEach((e) => {
		e.addEventListener("change", () => {
			let t = e.closest("tr").getAttribute("data-stgal-state-row") ?? "", n = e.dataset.field, r = n === "favor" ? { favor: Number(e.value) } : { [n]: e.value };
			L(I(t), r);
		});
	}), e.querySelector("[data-stgal-state=\"undo-manual\"]")?.addEventListener("click", () => void R());
}
function I(e) {
	let t = document.createElement("textarea");
	return t.innerHTML = e, t.value;
}
async function L(e, t) {
	v && S && (p(b, C - 1, e, t) && await k(v.host, S), await j());
}
async function R() {
	v && S && (b.manual = {}, await k(v.host, S), await j());
}
var z = {
	id: "state",
	async activate(e) {
		v = e, S = "", b = l(), o("state"), i({}), y = t(e.host, () => void j(), 400), await j();
	},
	async deactivate() {
		y?.(), y = null, w && v && (clearTimeout(w), w = null, await k(v.host, S)), v && D(v.host, ""), a("state"), i(null), v = null, x = {}, F();
	}
};
export { m as STATE_PROMPT_KEY, z as default };
