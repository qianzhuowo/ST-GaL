import { n as e } from "./registry.js";
import { n as t } from "./chat.js";
import { t as n } from "./events.js";
import { n as r, r as i } from "./directive-tags.js";
import { r as a, s as o } from "./chat-state.js";
import { n as s, t as c } from "./item-hook.js";
import { n as l, o as u, u as d } from "./service.js";
import { t as f } from "./store.js";
// src/modules/items/model.ts
var p = "ST-GaL-items";
function m(e) {
	let t = {}, n = e?.images;
	if (n && typeof n == "object") for (let [e, r] of Object.entries(n)) e && typeof r == "string" && r && (t[e] = r);
	return { images: t };
}
function h(e) {
	let t = /* @__PURE__ */ new Map();
	for (let { floor: n, items: r } of e) for (let e of r) {
		let r = t.get(e.name);
		r ? (r.total += e.count, r.lastFloor = n, e.note && (r.note = e.note)) : t.set(e.name, {
			name: e.name,
			total: e.count,
			note: e.note,
			firstFloor: n,
			lastFloor: n
		});
	}
	return [...t.values()].sort((e, t) => e.firstFloor - t.firstFloor);
}
function g(e) {
	let t = ["【物品】角色获得物品时，在正文中写 [igs-item:名称|数量|说明]，例如 [igs-item:旧钥匙|1|能打开阁楼的门]。只写这一次获得的物品，不要重复写已有的。"];
	return e.length && t.push("已获得：" + e.slice(-30).map((e) => e.total > 1 ? `${e.name}×${e.total}` : e.name).join("、")), t.join("\n");
}
var _ = "You write Danbooru-style tags for an item icon. Output one line of comma-separated English tags only.";
function v(e, t) {
	return [
		`Item: ${e}`,
		t ? `Description: ${t}` : "",
		"Write 8-20 tags describing only this object as a game item icon: no characters, no people, centered, simple background."
	].filter(Boolean).join("\n");
}
var y = "no humans, still life, object focus, centered, simple background, white background", b = 1, x = 0, S = 512, C = null, w = null, T = [], E = /* @__PURE__ */ new Map(), D = (e) => String(e.ctx().getCurrentChatId?.() ?? "");
function O(e, t) {
	let n = e.ctx();
	typeof n.setExtensionPrompt == "function" && n.setExtensionPrompt(p, t, b, C?.settings.prompt.depth ?? 1, !1, x);
}
function k() {
	return e("items");
}
var A = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function j() {
	let e = k();
	if (!e) return;
	if (!T.length) {
		e.innerHTML = "<small data-stgal-items-empty>本聊天还没有获得物品。</small>";
		return;
	}
	let t = s.value;
	e.innerHTML = `<table class="stgal-items-table"><tbody>${T.map((e) => `
        <tr data-stgal-items-row="${A(e.name)}">
            <td>${A(e.name)}</td><td>×${e.total}</td>
            <td><small>${A(e.note)}</small></td>
            <td><small>第 ${e.firstFloor + 1} 楼${t[e.name] ? " · 有图" : ""}</small></td>
        </tr>`).join("")}</tbody></table>`;
}
async function M(e) {
	if (!C) return;
	let n = D(e);
	if (!n) T = [], s.value = {};
	else {
		let r = await t(e);
		if (!C || D(e) !== n) return;
		T = h(r.map((e) => ({
			floor: e.index,
			items: i(e.text).filter((e) => e.kind === "item")
		}))), s.value = Object.freeze(m(a(e).modules.items).images);
	}
	O(e, g(T)), j();
}
async function N(e, t, n) {
	let r = e.ctx();
	if (typeof r.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let i = await r.generateRaw({
		systemPrompt: _,
		prompt: v(t, n),
		responseLength: 200
	}), a = u(String(i ?? ""));
	if (!a) throw Error("模型没有写出可用的物品标签");
	return `${a}, ${y}`;
}
async function P(e, t, n) {
	if (!C) throw Error("物品模块未开启");
	let r = C.settings, i = D(e);
	if (!i) throw Error("没有打开的聊天");
	if (m(a(e).modules.items).images[t]) return;
	let c = await N(e, t, n), l = await d(e, r, {
		prompt: c,
		negativePrompt: r.cg.negativePrompt,
		width: S,
		height: S
	}, { chatScoped: !1 }), u = "";
	await o(e, i, (e) => {
		let n = m(e.modules.items);
		u = n.images[t] ?? "", n.images[t] = l.id, e.modules.items = n;
	}).catch(async (e) => {
		throw await f(l.id), e;
	}), u && u !== l.id && f(u), s.value = Object.freeze({
		...s.value,
		[t]: l.id
	}), j();
}
var F = {
	id: "items",
	renderPanel() {
		j();
	},
	async activate(e) {
		C = e;
		let t = e.host;
		r("item", !0), c.value = {
			draw(e, n) {
				let r = E.get(e);
				if (r) return r;
				let i = P(t, e, n).finally(() => E.delete(e));
				return E.set(e, i), i;
			},
			url(e) {
				let t = s.value[e];
				return t ? l(t) : null;
			}
		}, w = n(t, () => void M(t), 400), await M(t);
	},
	deactivate() {
		w?.(), w = null, r("item", !1), c.value = null, s.value = {}, C && O(C.host, "");
		let e = k();
		e && (e.innerHTML = ""), C = null, T = [];
	}
};
export { F as default };
