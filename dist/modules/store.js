import { b as e, i as t, n, p as r } from "./framing.js";
// src/assets/card-pack.ts
var i = "igs-character-card", a = "igs-gen:", o = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function s(e) {
	let r = o(e), i = {};
	for (let [e, t] of Object.entries(o(r.characters))) {
		let n = {};
		for (let [e, r] of Object.entries(o(t))) typeof r == "string" && r.trim() && (n[e.trim()] = r.trim());
		i[e.trim()] = n;
	}
	let a = {};
	for (let [e, t] of Object.entries(o(r.characterAliases))) Array.isArray(t) && (a[e] = t.map((e) => String(e ?? "").trim()).filter(Boolean));
	let s = {};
	for (let [e, t] of Object.entries(o(r.characterOutfits))) {
		let n = {};
		for (let [e, r] of Object.entries(o(t))) {
			let t = {};
			for (let [e, n] of Object.entries(o(o(r).moods))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
			n[e.trim()] = { moods: t };
		}
		s[e.trim()] = n;
	}
	let c = {};
	for (let [e, t] of Object.entries(o(r.scenes))) typeof t == "string" ? c[e.trim()] = t.trim() : t && typeof t == "object" && (c[e.trim()] = t);
	let l = n(r.frames, t);
	return {
		characters: i,
		characterAliases: a,
		characterOutfits: s,
		scenes: c,
		...Object.keys(l).length ? { frames: l } : {}
	};
}
function c(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var l = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function u(e, t) {
	let n = [];
	for (let r of Object.values(o(e))) {
		let e = o(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = o(e.files), s = null;
		for (let n of l) {
			let r = o(a[n]), l = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (l) {
				s = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: l
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = c(e[n]);
				if (t) {
					s = {
						id: i,
						...t
					};
					break;
				}
			}
		}
		s && n.push(s);
	}
	return n;
}
function d(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${i} 图包`);
	let a = String(n.characterName ?? "").trim();
	if (!a) throw Error("图包未填写目标角色卡名（characterName）");
	let c = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: a,
		library: s(n.library),
		images: u(n.images, c),
		moodGroups: r(n.moodGroups),
		timeGroups: r(n.timeGroups),
		weatherGroups: r(n.weatherGroups),
		spriteLayouts: o(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function f(t) {
	return d(e(t));
}
function p(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/store.ts
var m = "stgal-assets", h = 5;
async function g(e) {
	let t = await x(), n = IDBKeyRange.bound([e], [e, []]);
	return await C(t.transaction("spriteDrafts").objectStore("spriteDrafts").getAllKeys(n));
}
async function _(e) {
	return C((await x()).transaction("spriteDrafts").objectStore("spriteDrafts").get(e));
}
async function v(e, t, n) {
	let r = e.objectStore("spriteDrafts");
	if (((await C(r.get(t)))?.revision ?? 0) !== n) throw Error("此差分已有其他草稿，请先恢复或另存");
	return r;
}
async function y(e, t, n) {
	let r = (await x()).transaction("spriteDrafts", "readwrite"), i = await v(r, e, t), a = Math.max(Date.now(), t + 1);
	return n ? i.put({
		...n,
		revision: a
	}, e) : i.delete(e), await S(r), a;
}
var b = null;
function x() {
	return b || (b = new Promise((e, t) => {
		let n = indexedDB.open(m, h);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images"), e.objectStoreNames.contains("generated") || e.createObjectStore("generated", { keyPath: "id" }).createIndex("chatId", "chatId"), e.objectStoreNames.contains("audio") || e.createObjectStore("audio", { keyPath: "id" }), e.objectStoreNames.contains("spriteDrafts") || e.createObjectStore("spriteDrafts"), e.objectStoreNames.contains("live2d") || e.createObjectStore("live2d", { keyPath: "id" });
		}, n.onsuccess = () => {
			n.result.onversionchange = () => {
				n.result.close(), b = null;
			}, e(n.result);
		}, n.onerror = () => {
			b = null, t(n.error);
		};
	}), b);
}
function S(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function C(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var w = (e, t) => `${e}\u0000${t}`;
async function T(e) {
	let t = await x(), n = await D(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
	for (let t of n?.imageIds ?? []) i.delete(w(e.characterName, t));
	let a = 0;
	for (let t of e.images) a += t.bytes.byteLength, i.put(new Blob([t.bytes], { type: t.mime }), w(e.characterName, t.id));
	let o = {
		characterName: e.characterName,
		library: e.library,
		moodGroups: e.moodGroups,
		timeGroups: e.timeGroups,
		weatherGroups: e.weatherGroups,
		worldview: e.worldview,
		imageIds: e.images.map((e) => e.id),
		bytes: a,
		importedAt: Date.now()
	};
	return r.objectStore("packs").put(o), await S(r), o;
}
async function E(e, t, n, r) {
	let i = (await x()).transaction("packs", "readwrite"), a = i.objectStore("packs"), o = await C(a.get(e.characterName));
	if (!o || o.importedAt !== e.importedAt || JSON.stringify(o.library.frames?.[t]) !== JSON.stringify(n)) throw Error("图包或取景已更新，请重载后再编辑");
	r ? (o.library.frames ??= {})[t] = r : delete o.library.frames?.[t], a.put(o), await S(i), r ? (e.library.frames ??= {})[t] = r : delete e.library.frames?.[t];
}
async function D(e) {
	return await C((await x()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function O() {
	return await C((await x()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function k(e) {
	let t = await D(e);
	if (!t) return;
	let n = (await x()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(w(e, n));
	n.objectStore("packs").delete(e), await S(n);
}
async function A(e, t) {
	return await C((await x()).transaction("images", "readonly").objectStore("images").get(w(e, t))) ?? null;
}
var j = "studio-";
async function M(e, t, n, r = "") {
	let i = (await x()).transaction([
		"packs",
		"images",
		"spriteDrafts"
	], "readwrite"), o = i.objectStore("packs"), s = i.objectStore("images"), c = await C(o.get(e)) ?? null ?? {
		characterName: e,
		library: {
			characters: {},
			characterAliases: {},
			characterOutfits: {},
			scenes: {}
		},
		moodGroups: [],
		timeGroups: [],
		weatherGroups: [],
		worldview: "",
		imageIds: [],
		bytes: 0,
		importedAt: Date.now()
	}, l = c.library.characterOutfits[t], u = { ...r ? l?.[r]?.moods : c.library.characters[t] };
	for (let { mood: e, edit: t } of n) if (t && (Object.hasOwn(u, e) ? u[e] : null) !== t.expectedRef) throw Error("目标差分已变动，请重新载入后再保存");
	let d = n.flatMap(({ mood: n, draftRevision: i }) => i ? [{
		key: [
			e,
			t,
			r,
			n
		],
		revision: i
	}] : []);
	for (let { key: e, revision: t } of d) await v(i, e, t);
	let f = new Set(c.imageIds), m = Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(3)), (e) => e.toString(36)).join("-");
	function h(t, n) {
		s.put(n, w(e, t)), f.add(t), c.bytes += n.size;
	}
	let g = [];
	for (let [e, t] of n.entries()) {
		let n = p(u[t.mood] ?? "");
		n && c.edits?.[n] && g.push(n);
		let r = `${j}${m}-${e}`, i = t.edit, o = i && i.source !== t.blob ? `${r}-source` : r;
		i && o !== r && h(o, i.source), (c.edits ??= {})[r] = {
			sourceId: o,
			cutout: i?.cutout ?? !1,
			strokes: i?.strokes ?? []
		}, h(r, t.blob), Object.defineProperty(u, t.mood, {
			value: a + r,
			enumerable: !0,
			configurable: !0,
			writable: !0
		});
	}
	r ? c.library.characterOutfits = {
		...c.library.characterOutfits,
		[t]: {
			...l,
			[r]: {
				...l?.[r],
				moods: u
			}
		}
	} : c.library.characters = {
		...c.library.characters,
		[t]: u
	};
	let _ = JSON.stringify(c.library);
	for (let t of g) {
		if (_.includes("igs-gen:" + t)) continue;
		let n = c.edits[t].sourceId;
		delete c.edits[t];
		for (let r of /* @__PURE__ */ new Set([t, n])) {
			if (_.includes("igs-gen:" + r)) continue;
			let t = await C(s.get(w(e, r)));
			t && (c.bytes -= t.size), s.delete(w(e, r)), f.delete(r);
		}
	}
	c.imageIds = [...f], c.importedAt = Date.now(), o.put(c);
	for (let { key: e } of d) i.objectStore("spriteDrafts").delete(e);
	return await S(i), typeof window < "u" && window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: e } })), c;
}
async function N(e) {
	let t = (await x()).transaction("generated", "readwrite");
	t.objectStore("generated").put(e), await S(t);
}
async function P(e) {
	return await C((await x()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function F(e) {
	let t = (await x()).transaction("generated", "readonly").objectStore("generated").index("chatId"), n = [];
	return await new Promise((r, i) => {
		let a = t.openCursor(IDBKeyRange.only(e));
		a.onsuccess = () => {
			let e = a.result;
			if (!e) return r();
			let t = e.value;
			n.push({
				id: t.id,
				createdAt: t.createdAt
			}), e.continue();
		}, a.onerror = () => i(a.error);
	}), n;
}
async function I(e) {
	let t = (await x()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await S(t);
}
async function L(e) {
	let t = (await x()).transaction("audio", "readwrite");
	t.objectStore("audio").put(e), await S(t);
}
async function R() {
	return (await C((await x()).transaction("audio", "readonly").objectStore("audio").getAll())).sort((e, t) => e.createdAt - t.createdAt);
}
async function z(e) {
	let t = (await x()).transaction("audio", "readwrite");
	t.objectStore("audio").delete(e), await S(t);
}
async function B(e) {
	let t = (await x()).transaction("live2d", "readwrite");
	t.objectStore("live2d").put(e), await S(t);
}
async function V(e) {
	return await C((await x()).transaction("live2d", "readonly").objectStore("live2d").get(e)) ?? null;
}
async function H() {
	return (await C((await x()).transaction("live2d", "readonly").objectStore("live2d").getAll())).map(({ files: e, ...t }) => t).sort((e, t) => e.importedAt - t.importedAt);
}
async function U(e) {
	let t = (await x()).transaction("live2d", "readwrite");
	t.objectStore("live2d").delete(e), await S(t);
}
export { p as C, a as S, B as _, g as a, M as b, V as c, H as d, O as f, N as g, E as h, z as i, D as l, _ as m, U as n, P as o, R as p, k as r, A as s, I as t, F as u, T as v, f as w, y as x, L as y };
