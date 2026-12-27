import { n as e } from "./chat.js";
import { o as t, t as n, u as r } from "./store.js";
import { x as i } from "./framing.js";
import { a, i as o, o as s, r as c, s as l } from "./chat-state.js";
var u = 864e5;
function d(e) {
	let t = [];
	for (let [n, r] of Object.entries(e.cg)) {
		let [e, i] = n.split(":").map(Number);
		for (let [a, o] of Object.entries(r)) t.push({
			key: n,
			floor: e,
			swipeId: i,
			slot: a,
			entry: o
		});
	}
	t.sort((e, t) => e.floor - t.floor || e.swipeId - t.swipeId || e.slot.localeCompare(t.slot, void 0, { numeric: !0 }));
	let n = [];
	for (let e of t) {
		let t = n[n.length - 1];
		t?.floor === e.floor ? t.items.push(e) : n.push({
			floor: e.floor,
			items: [e]
		});
	}
	return n;
}
function f(e, t, n, r, i, a = 7) {
	let o = i - a * u, s = [];
	for (let n of d(e)) if (!(n.floor < t)) for (let e of n.items) e.entry.createdAt < o && s.push({
		key: e.key,
		slot: e.slot
	});
	return {
		stale: s,
		orphans: n.filter((e) => !r.has(e.id) && e.createdAt < o).map((e) => e.id)
	};
}
function p(e, t = 0) {
	return `${`第${e.floor + 1}楼-回复${e.swipeId + 1}-插图${e.slot}`.replace(/[\\/:*?"<>|]/g, "_")}${t ? `-v${t}` : ""}.png`;
}
// src/modules/gallery/actions.ts
function m(e) {
	let t = e.ctx();
	return String(t.getCurrentChatId?.() ?? "");
}
async function h(e) {
	for (let t of new Set(e)) await n(t);
}
async function g(e, t, n) {
	await l(e, m(e), (e) => {
		if (!s(e, t.key, t.slot, n)) throw Error("这个版本已不存在");
	});
}
async function _(e, t) {
	let n = [];
	return await l(e, m(e), (e) => {
		n = t.flatMap((t) => a(e, t.key, t.slot));
	}), await h(n), t.length;
}
async function v(e) {
	let n = [], r = [];
	for (let i of e) {
		let e = [i.entry, ...i.entry.history];
		for (let a = 0; a < e.length; a++) {
			let o = e[a], s = await t(o.imageId);
			if (!s) continue;
			let c = p(i, a);
			n.push({
				name: c,
				bytes: new Uint8Array(await s.blob.arrayBuffer())
			}), r.push({
				file: c,
				floor: i.floor + 1,
				swipe: i.swipeId + 1,
				slot: i.slot,
				current: a === 0,
				prompt: o.prompt,
				seed: o.seed,
				width: o.width,
				height: o.height,
				createdAt: o.createdAt
			});
		}
	}
	if (!n.length) throw Error("所选 CG 的图片已不在本地图库中");
	n.push({
		name: "index.json",
		bytes: new TextEncoder().encode(JSON.stringify(r, null, 2))
	});
	let a = i(n);
	return {
		blob: new Blob([a], { type: "application/zip" }),
		files: n.length - 1
	};
}
async function y(t, n = Date.now()) {
	let i = m(t);
	if (!i) return 0;
	let s = await e(t), u = await r(i), d = c(t), p = f(d, s.length, u, o(d), n), g = [];
	return p.stale.length && await l(t, i, (e) => {
		g = p.stale.flatMap((t) => a(e, t.key, t.slot));
	}), await h([...g, ...p.orphans]), (/* @__PURE__ */ new Set([...g, ...p.orphans])).size;
}
async function b(e) {
	let t = m(e);
	if (!t) return 0;
	let n = await r(t), i = [];
	await l(e, t, (e) => {
		i = [...o(e)], e.cg = {};
	});
	let a = /* @__PURE__ */ new Set([...i, ...n.map((e) => e.id)]);
	return await h(a), a.size;
}
function x(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e4);
}
export { _ as a, v as i, b as n, g as o, x as r, d as s, y as t };
