// src/assets/store.ts
var e = null;
function t() {
	return e || (e = new Promise((t, n) => {
		let r = indexedDB.open("stgal-assets", 4);
		r.onupgradeneeded = () => {
			let e = r.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images"), e.objectStoreNames.contains("generated") || e.createObjectStore("generated", { keyPath: "id" }).createIndex("chatId", "chatId"), e.objectStoreNames.contains("audio") || e.createObjectStore("audio", { keyPath: "id" }), e.objectStoreNames.contains("live2d") || e.createObjectStore("live2d", { keyPath: "id" });
		}, r.onsuccess = () => t(r.result), r.onerror = () => {
			e = null, n(r.error);
		};
	}), e);
}
function n(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function r(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var i = (e, t) => `${e}\u0000${t}`;
async function a(e) {
	let r = await t(), a = await s(e.characterName), o = r.transaction(["packs", "images"], "readwrite"), c = o.objectStore("images");
	for (let t of a?.imageIds ?? []) c.delete(i(e.characterName, t));
	let l = 0;
	for (let t of e.images) l += t.bytes.byteLength, c.put(new Blob([t.bytes], { type: t.mime }), i(e.characterName, t.id));
	let u = {
		characterName: e.characterName,
		library: e.library,
		moodGroups: e.moodGroups,
		timeGroups: e.timeGroups,
		weatherGroups: e.weatherGroups,
		worldview: e.worldview,
		imageIds: e.images.map((e) => e.id),
		bytes: l,
		importedAt: Date.now()
	};
	return o.objectStore("packs").put(u), await n(o), u;
}
async function o(e, i, a, o) {
	let s = (await t()).transaction("packs", "readwrite"), c = s.objectStore("packs"), l = await r(c.get(e.characterName));
	if (!l || l.importedAt !== e.importedAt || JSON.stringify(l.library.frames?.[i]) !== JSON.stringify(a)) throw Error("图包或取景已更新，请重载后再编辑");
	o ? (l.library.frames ??= {})[i] = o : delete l.library.frames?.[i], c.put(l), await n(s), o ? (e.library.frames ??= {})[i] = o : delete e.library.frames?.[i];
}
async function s(e) {
	return await r((await t()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function c() {
	return await r((await t()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function l(e) {
	let r = await s(e);
	if (!r) return;
	let a = (await t()).transaction(["packs", "images"], "readwrite"), o = a.objectStore("images");
	for (let t of r.imageIds) o.delete(i(e, t));
	a.objectStore("packs").delete(e), await n(a);
}
async function u(e, n) {
	return await r((await t()).transaction("images", "readonly").objectStore("images").get(i(e, n))) ?? null;
}
var d = "studio-";
async function f(e, a, o) {
	let s = (await t()).transaction(["packs", "images"], "readwrite"), c = s.objectStore("packs"), l = s.objectStore("images"), u = await r(c.get(e)) ?? null ?? {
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
	}, f = { ...u.library.characters[a] ?? {} }, p = new Set(u.imageIds), m = Date.now().toString(36);
	for (let [t, n] of o.entries()) {
		let r = f[n.mood], a = r?.startsWith("igs-gen:") ? r.slice(8) : null;
		a?.startsWith("studio-") && (l.delete(i(e, a)), p.delete(a));
		let o = `${d}${m}-${t}`;
		l.put(n.blob, i(e, o)), p.add(o), f[n.mood] = `igs-gen:${o}`, u.bytes += n.blob.size;
	}
	return u.library = {
		...u.library,
		characters: {
			...u.library.characters,
			[a]: f
		}
	}, u.imageIds = [...p], u.importedAt = Date.now(), c.put(u), await n(s), u;
}
async function p(e) {
	let r = (await t()).transaction("generated", "readwrite");
	r.objectStore("generated").put(e), await n(r);
}
async function m(e) {
	return await r((await t()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function h(e) {
	let n = (await t()).transaction("generated", "readonly").objectStore("generated").index("chatId"), r = [];
	return await new Promise((t, i) => {
		let a = n.openCursor(IDBKeyRange.only(e));
		a.onsuccess = () => {
			let e = a.result;
			if (!e) return t();
			let n = e.value;
			r.push({
				id: n.id,
				createdAt: n.createdAt
			}), e.continue();
		}, a.onerror = () => i(a.error);
	}), r;
}
async function g(e) {
	let r = (await t()).transaction("generated", "readwrite");
	r.objectStore("generated").delete(e), await n(r);
}
async function _(e) {
	let r = (await t()).transaction("audio", "readwrite");
	r.objectStore("audio").put(e), await n(r);
}
async function v() {
	return (await r((await t()).transaction("audio", "readonly").objectStore("audio").getAll())).sort((e, t) => e.createdAt - t.createdAt);
}
async function y(e) {
	let r = (await t()).transaction("audio", "readwrite");
	r.objectStore("audio").delete(e), await n(r);
}
async function b(e) {
	let r = (await t()).transaction("live2d", "readwrite");
	r.objectStore("live2d").put(e), await n(r);
}
async function x(e) {
	return await r((await t()).transaction("live2d", "readonly").objectStore("live2d").get(e)) ?? null;
}
async function S() {
	return (await r((await t()).transaction("live2d", "readonly").objectStore("live2d").getAll())).map(({ files: e, ...t }) => t).sort((e, t) => e.importedAt - t.importedAt);
}
async function C(e) {
	let r = (await t()).transaction("live2d", "readwrite");
	r.objectStore("live2d").delete(e), await n(r);
}
export { _, m as a, s as c, c as d, v as f, a as g, b as h, y as i, h as l, p as m, C as n, u as o, o as p, l as r, x as s, g as t, S as u, f as v };
