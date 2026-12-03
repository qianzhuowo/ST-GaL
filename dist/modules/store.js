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
	let r = await t(), a = await o(e.characterName), s = r.transaction(["packs", "images"], "readwrite"), c = s.objectStore("images");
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
	return s.objectStore("packs").put(u), await n(s), u;
}
async function o(e) {
	return await r((await t()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function s() {
	return await r((await t()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function c(e) {
	let r = await o(e);
	if (!r) return;
	let a = (await t()).transaction(["packs", "images"], "readwrite"), s = a.objectStore("images");
	for (let t of r.imageIds) s.delete(i(e, t));
	a.objectStore("packs").delete(e), await n(a);
}
async function l(e, n) {
	return await r((await t()).transaction("images", "readonly").objectStore("images").get(i(e, n))) ?? null;
}
var u = "studio-";
async function d(e, a, o) {
	let s = (await t()).transaction(["packs", "images"], "readwrite"), c = s.objectStore("packs"), l = s.objectStore("images"), d = await r(c.get(e)) ?? null ?? {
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
	}, f = { ...d.library.characters[a] ?? {} }, p = new Set(d.imageIds), m = Date.now().toString(36);
	for (let [t, n] of o.entries()) {
		let r = f[n.mood], a = r?.startsWith("igs-gen:") ? r.slice(8) : null;
		a?.startsWith("studio-") && (l.delete(i(e, a)), p.delete(a));
		let o = `${u}${m}-${t}`;
		l.put(n.blob, i(e, o)), p.add(o), f[n.mood] = `igs-gen:${o}`, d.bytes += n.blob.size;
	}
	return d.library = {
		...d.library,
		characters: {
			...d.library.characters,
			[a]: f
		}
	}, d.imageIds = [...p], d.importedAt = Date.now(), c.put(d), await n(s), d;
}
async function f(e) {
	let r = (await t()).transaction("generated", "readwrite");
	r.objectStore("generated").put(e), await n(r);
}
async function p(e) {
	return await r((await t()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function m(e) {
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
async function h(e) {
	let r = (await t()).transaction("generated", "readwrite");
	r.objectStore("generated").delete(e), await n(r);
}
async function g(e) {
	let r = (await t()).transaction("audio", "readwrite");
	r.objectStore("audio").put(e), await n(r);
}
async function _() {
	return (await r((await t()).transaction("audio", "readonly").objectStore("audio").getAll())).sort((e, t) => e.createdAt - t.createdAt);
}
async function v(e) {
	let r = (await t()).transaction("audio", "readwrite");
	r.objectStore("audio").delete(e), await n(r);
}
async function y(e) {
	let r = (await t()).transaction("live2d", "readwrite");
	r.objectStore("live2d").put(e), await n(r);
}
async function b(e) {
	return await r((await t()).transaction("live2d", "readonly").objectStore("live2d").get(e)) ?? null;
}
async function x() {
	return (await r((await t()).transaction("live2d", "readonly").objectStore("live2d").getAll())).map(({ files: e, ...t }) => t).sort((e, t) => e.importedAt - t.importedAt);
}
async function S(e) {
	let r = (await t()).transaction("live2d", "readwrite");
	r.objectStore("live2d").delete(e), await n(r);
}
export { d as _, p as a, o as c, s as d, _ as f, g, a as h, v as i, m as l, y as m, S as n, l as o, f as p, c as r, b as s, h as t, x as u };
