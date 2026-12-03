// src/assets/zip.ts
function e(e) {
	let t = -1;
	for (let n = 0; n < e.length; n++) {
		t ^= e[n];
		for (let e = 0; e < 8; e++) t = t >>> 1 ^ 0xedb88320 & -(t & 1);
	}
	return ~t >>> 0;
}
function t(e) {
	return e.length >= 4 && e[0] === 80 && e[1] === 75 && e[2] === 3 && e[3] === 4;
}
function n(e) {
	let t = e, n = new DataView(t.buffer, t.byteOffset, t.byteLength), r = -1, i = Math.max(0, t.length - 22 - 65535);
	for (let e = t.length - 22; e >= i; e--) if (n.getUint32(e, !0) === 0x6054b50) {
		r = e;
		break;
	}
	if (r < 0) throw Error("不是有效的 ZIP 文件");
	let a = n.getUint16(r + 8, !0), o = n.getUint32(r + 16, !0), s = new TextDecoder(), c = [];
	for (let e = 0; e < a; e++) {
		if (o + 46 > t.length || n.getUint32(o, !0) !== 33639248) throw Error("ZIP 目录损坏");
		let e = n.getUint16(o + 10, !0), r = n.getUint32(o + 20, !0), i = n.getUint16(o + 28, !0), a = n.getUint16(o + 30, !0), l = n.getUint16(o + 32, !0), u = n.getUint32(o + 42, !0), d = s.decode(t.subarray(o + 46, o + 46 + i));
		if (e !== 0) throw Error(`图包须为不压缩(STORE)的 ZIP：${d}`);
		let f = n.getUint16(u + 26, !0), p = n.getUint16(u + 28, !0), m = u + 30 + f + p;
		c.push({
			name: d,
			bytes: t.slice(m, m + r)
		}), o += 46 + i + a + l;
	}
	return c;
}
function r(t) {
	let n = new TextEncoder(), r = [], i = [], a = 0;
	for (let o of t) {
		let t = n.encode(o.name), s = o.bytes, c = e(s), l = new Uint8Array(30 + t.length), u = new DataView(l.buffer);
		u.setUint32(0, 67324752, !0), u.setUint16(4, 20, !0), u.setUint16(6, 2048, !0), u.setUint32(14, c, !0), u.setUint32(18, s.length, !0), u.setUint32(22, s.length, !0), u.setUint16(26, t.length, !0), l.set(t, 30), r.push(l, s);
		let d = new Uint8Array(46 + t.length), f = new DataView(d.buffer);
		f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), f.setUint16(6, 20, !0), f.setUint16(8, 2048, !0), f.setUint32(16, c, !0), f.setUint32(20, s.length, !0), f.setUint32(24, s.length, !0), f.setUint16(28, t.length, !0), f.setUint32(42, a, !0), d.set(t, 46), i.push(d), a += l.length + s.length;
	}
	let o = i.reduce((e, t) => e + t.length, 0), s = /* @__PURE__ */ new Uint8Array(22), c = new DataView(s.buffer);
	c.setUint32(0, 0x6054b50, !0), c.setUint16(8, t.length, !0), c.setUint16(10, t.length, !0), c.setUint32(12, o, !0), c.setUint32(16, a, !0);
	let l = new Uint8Array(a + o + s.length), u = 0;
	for (let e of [
		...r,
		...i,
		s
	]) l.set(e, u), u += e.length;
	return l;
}
// src/draw/types.ts
var i = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e, this.name = "DrawError";
	}
};
function a() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
// src/draw/nai.ts
function o() {
	return {
		endpoint: "https://image.novelai.net",
		key: "",
		model: "nai-diffusion-4-5-full",
		steps: 23,
		scale: 5,
		sampler: "k_euler_ancestral",
		noiseSchedule: "karras"
	};
}
var s = (e, t) => fetch(e, {
	method: "POST",
	headers: t.headers,
	body: t.body,
	signal: t.signal
}), c = (e) => /nai-diffusion-4/.test(e);
function l(e, t, n) {
	let r = t.negativePrompt ?? "", i = {
		params_version: 3,
		width: t.width,
		height: t.height,
		scale: e.scale,
		sampler: e.sampler,
		steps: e.steps,
		n_samples: 1,
		seed: t.seed,
		ucPreset: 0,
		qualityToggle: !0,
		noise_schedule: e.noiseSchedule,
		negative_prompt: r
	};
	if (c(e.model)) {
		let e = t.characterPrompts ?? [], n = e.some((e) => e.center);
		i.v4_prompt = {
			caption: {
				base_caption: t.prompt,
				char_captions: e.map((e) => ({
					char_caption: e.prompt,
					centers: [e.center ?? {
						x: .5,
						y: .5
					}]
				}))
			},
			use_coords: n,
			use_order: !0
		}, i.v4_negative_prompt = {
			caption: {
				base_caption: r,
				char_captions: e.map((e) => ({
					char_caption: e.uc ?? "",
					centers: [e.center ?? {
						x: .5,
						y: .5
					}]
				}))
			},
			legacy_uc: !1
		};
	}
	return n && t.baseImage ? (i.image = n, i.strength = u(t.baseImage.strength, .01, 1), i.noise = u(t.baseImage.noise, 0, 1), i.extra_noise_seed = t.seed, {
		input: t.prompt,
		model: e.model,
		action: "img2img",
		parameters: i
	}) : {
		input: t.prompt,
		model: e.model,
		action: "generate",
		parameters: i
	};
}
var u = (e, t, n) => Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : t;
async function d(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "";
	for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
	return btoa(n);
}
function f(e) {
	if (t(e)) {
		let t = n(e).find((e) => /\.(png|jpe?g|webp)$/i.test(e.name));
		if (!t) throw new i("invalid_result", "出图响应的压缩包里没有图片");
		return {
			mime: /\.png$/i.test(t.name) ? "image/png" : /\.webp$/i.test(t.name) ? "image/webp" : "image/jpeg",
			bytes: t.bytes
		};
	}
	if (e[0] === 137 && e[1] === 80) return {
		mime: "image/png",
		bytes: e
	};
	if (e[0] === 255 && e[1] === 216) return {
		mime: "image/jpeg",
		bytes: e
	};
	throw new i("invalid_result", "出图响应不是图片");
}
async function p(e) {
	let t = "";
	try {
		let n = await e.text();
		try {
			t = String(JSON.parse(n)?.message ?? n);
		} catch {
			t = n;
		}
	} catch {}
	t = t.replace(/\s+/g, " ").slice(0, 200);
	let n = e.status === 401 || e.status === 403 ? "auth" : e.status === 402 || e.status === 429 ? "quota" : "provider", r = e.status === 410 ? "（端点临时没能返回结果，重画一次即可）" : "";
	return new i(n, `NAI 出图失败（HTTP ${e.status}）${t ? `：${t}` : ""}${r}`);
}
function m(e, t = s, n = () => null, r = () => "酒馆里可改用「小白X」通道。") {
	return {
		id: "nai",
		label: "NovelAI 兼容端点",
		img2img: !0,
		async status() {
			let t = e();
			if (!t.endpoint) return {
				ok: !1,
				reason: "未填写端点地址"
			};
			if (!t.key) return {
				ok: !1,
				reason: "未填写密钥"
			};
			let r = n(t);
			return r ? {
				ok: !1,
				reason: r
			} : { ok: !0 };
		},
		async generate(n) {
			let a = e(), o = `${a.endpoint.replace(/\/+$/, "")}/ai/generate-image`, s, c = n.baseImage ? await d(n.baseImage.blob) : void 0;
			try {
				s = await t(o, {
					headers: {
						Authorization: `Bearer ${a.key}`,
						"Content-Type": "application/json"
					},
					body: JSON.stringify(l(a, n, c)),
					signal: n.signal
				});
			} catch (e) {
				throw e?.name === "AbortError" ? new i("aborted", "已取消") : e instanceof i ? e : new i("network", `无法连接 ${new URL(o).host}：浏览器直连需要该端点开放跨域（CORS）。${r()}`);
			}
			if (!s.ok) throw await p(s);
			let u = f(new Uint8Array(await s.arrayBuffer()));
			return new Blob([u.bytes], { type: u.mime });
		}
	};
}
// src/assets/store.ts
var h = "stgal-assets", g = 3, _ = null;
function v() {
	return _ || (_ = new Promise((e, t) => {
		let n = indexedDB.open(h, g);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images"), e.objectStoreNames.contains("generated") || e.createObjectStore("generated", { keyPath: "id" }).createIndex("chatId", "chatId"), e.objectStoreNames.contains("audio") || e.createObjectStore("audio", { keyPath: "id" });
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
			_ = null, t(n.error);
		};
	}), _);
}
function y(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function b(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var x = (e, t) => `${e}\u0000${t}`;
async function S(e) {
	let t = await v(), n = await C(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
	for (let t of n?.imageIds ?? []) i.delete(x(e.characterName, t));
	let a = 0;
	for (let t of e.images) a += t.bytes.byteLength, i.put(new Blob([t.bytes], { type: t.mime }), x(e.characterName, t.id));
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
	return r.objectStore("packs").put(o), await y(r), o;
}
async function C(e) {
	return await b((await v()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function w() {
	return await b((await v()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function T(e) {
	let t = await C(e);
	if (!t) return;
	let n = (await v()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(x(e, n));
	n.objectStore("packs").delete(e), await y(n);
}
async function E(e, t) {
	return await b((await v()).transaction("images", "readonly").objectStore("images").get(x(e, t))) ?? null;
}
var D = "studio-";
async function O(e, t, n) {
	let r = (await v()).transaction(["packs", "images"], "readwrite"), i = r.objectStore("packs"), a = r.objectStore("images"), o = await b(i.get(e)) ?? null ?? {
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
	}, s = { ...o.library.characters[t] ?? {} }, c = new Set(o.imageIds), l = Date.now().toString(36);
	for (let [t, r] of n.entries()) {
		let n = s[r.mood], i = n?.startsWith("igs-gen:") ? n.slice(8) : null;
		i?.startsWith("studio-") && (a.delete(x(e, i)), c.delete(i));
		let u = `${D}${l}-${t}`;
		a.put(r.blob, x(e, u)), c.add(u), s[r.mood] = `igs-gen:${u}`, o.bytes += r.blob.size;
	}
	return o.library = {
		...o.library,
		characters: {
			...o.library.characters,
			[t]: s
		}
	}, o.imageIds = [...c], o.importedAt = Date.now(), i.put(o), await y(r), o;
}
async function k(e) {
	let t = (await v()).transaction("generated", "readwrite");
	t.objectStore("generated").put(e), await y(t);
}
async function A(e) {
	return await b((await v()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function j(e) {
	let t = (await v()).transaction("generated", "readonly").objectStore("generated").index("chatId"), n = [];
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
async function M(e) {
	let t = (await v()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await y(t);
}
async function N(e) {
	let t = (await v()).transaction("audio", "readwrite");
	t.objectStore("audio").put(e), await y(t);
}
async function P() {
	return (await b((await v()).transaction("audio", "readonly").objectStore("audio").getAll())).sort((e, t) => e.createdAt - t.createdAt);
}
async function F(e) {
	let t = (await v()).transaction("audio", "readwrite");
	t.objectStore("audio").delete(e), await y(t);
}
export { i as _, E as a, r as b, w as c, S as d, N as f, s as g, o as h, A as i, P as l, m, T as n, C as o, O as p, F as r, j as s, M as t, k as u, a as v, n as y };
