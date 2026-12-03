import { c as e, r as t, s as n } from "./chat-state.js";
import { t as r } from "./events.js";
import { n as i, t as a } from "./directive-tags.js";
import { n as o, t as s } from "./item-hook.js";
import { n as c, o as l, u } from "./service.js";
import { t as d } from "./store.js";
// src/modules/items/model.ts
var f = "ST-GaL-items";
function p(e) {
	let t = {}, n = e?.images;
	if (n && typeof n == "object") for (let [e, r] of Object.entries(n)) e && typeof r == "string" && r && (t[e] = r);
	return { images: t };
}
function m(e) {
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
function h(e) {
	let t = ["【物品】角色获得物品时，在正文中写 [igs-item:名称|数量|说明]，例如 [igs-item:旧钥匙|1|能打开阁楼的门]。只写这一次获得的物品，不要重复写已有的。"];
	return e.length && t.push("已获得：" + e.slice(-30).map((e) => e.total > 1 ? `${e.name}×${e.total}` : e.name).join("、")), t.join("\n");
}
var g = "You write Danbooru-style tags for an item icon. Output one line of comma-separated English tags only.";
function _(e, t) {
	return [
		`Item: ${e}`,
		t ? `Description: ${t}` : "",
		"Write 8-20 tags describing only this object as a game item icon: no characters, no people, centered, simple background."
	].filter(Boolean).join("\n");
}
var v = "no humans, still life, object focus, centered, simple background, white background", y = 1, b = 0, x = 512, S = null, C = null, w = [], T = /* @__PURE__ */ new Map(), E = (e) => String(e.ctx().getCurrentChatId?.() ?? "");
function D(e, t) {
	let n = e.ctx();
	typeof n.setExtensionPrompt == "function" && n.setExtensionPrompt(f, t, y, S?.settings.prompt.depth ?? 1, !1, b);
}
function O() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"items-panel\"]");
}
var k = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function A() {
	let e = O();
	if (!e) return;
	if (!w.length) {
		e.innerHTML = "<small data-stgal-items-empty>本聊天还没有获得物品。</small>";
		return;
	}
	let t = o.value;
	e.innerHTML = `<table class="stgal-items-table"><tbody>${w.map((e) => `
        <tr data-stgal-items-row="${k(e.name)}">
            <td>${k(e.name)}</td><td>×${e.total}</td>
            <td><small>${k(e.note)}</small></td>
            <td><small>第 ${e.firstFloor + 1} 楼${t[e.name] ? " · 有图" : ""}</small></td>
        </tr>`).join("")}</tbody></table>`;
}
async function j(n) {
	if (!S) return;
	let r = E(n);
	if (!r) w = [], o.value = {};
	else {
		let a = await e(n);
		if (!S || E(n) !== r) return;
		w = m(a.map((e) => ({
			floor: e.index,
			items: i(e.text).filter((e) => e.kind === "item")
		}))), o.value = Object.freeze(p(t(n).modules.items).images);
	}
	D(n, h(w)), A();
}
async function M(e, t, n) {
	let r = e.ctx();
	if (typeof r.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let i = await r.generateRaw({
		systemPrompt: g,
		prompt: _(t, n),
		responseLength: 200
	}), a = l(String(i ?? ""));
	if (!a) throw Error("模型没有写出可用的物品标签");
	return `${a}, ${v}`;
}
async function N(e, r, i) {
	if (!S) throw Error("物品模块未开启");
	let a = S.settings, s = E(e);
	if (!s) throw Error("没有打开的聊天");
	if (p(t(e).modules.items).images[r]) return;
	let c = await M(e, r, i), l = await u(e, a, {
		prompt: c,
		negativePrompt: a.cg.negativePrompt,
		width: x,
		height: x
	}, { chatScoped: !1 }), f = "";
	await n(e, s, (e) => {
		let t = p(e.modules.items);
		f = t.images[r] ?? "", t.images[r] = l.id, e.modules.items = t;
	}).catch(async (e) => {
		throw await d(l.id), e;
	}), f && f !== l.id && d(f), o.value = Object.freeze({
		...o.value,
		[r]: l.id
	}), A();
}
var P = {
	id: "items",
	async activate(e) {
		S = e;
		let t = e.host;
		a("item", !0), s.value = {
			draw(e, n) {
				let r = T.get(e);
				if (r) return r;
				let i = N(t, e, n).finally(() => T.delete(e));
				return T.set(e, i), i;
			},
			url(e) {
				let t = o.value[e];
				return t ? c(t) : null;
			}
		}, C = r(t, () => void j(t), 400), await j(t);
	},
	deactivate() {
		C?.(), C = null, a("item", !1), s.value = null, o.value = {}, S && D(S.host, "");
		let e = O();
		e && (e.innerHTML = ""), S = null, w = [];
	}
};
export { P as default };
