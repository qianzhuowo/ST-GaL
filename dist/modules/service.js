import { m as e, p as t } from "./reactivity.esm-bundler.js";
import { n, r, s as i, t as a } from "./chat-state.js";
// src/assets/zip.ts
function o(e) {
	let t = -1;
	for (let n = 0; n < e.length; n++) {
		t ^= e[n];
		for (let e = 0; e < 8; e++) t = t >>> 1 ^ 0xedb88320 & -(t & 1);
	}
	return ~t >>> 0;
}
function s(e) {
	return e.length >= 4 && e[0] === 80 && e[1] === 75 && e[2] === 3 && e[3] === 4;
}
function c(e) {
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
function l(e) {
	let t = new TextEncoder(), n = [], r = [], i = 0;
	for (let a of e) {
		let e = t.encode(a.name), s = a.bytes, c = o(s), l = new Uint8Array(30 + e.length), u = new DataView(l.buffer);
		u.setUint32(0, 67324752, !0), u.setUint16(4, 20, !0), u.setUint16(6, 2048, !0), u.setUint32(14, c, !0), u.setUint32(18, s.length, !0), u.setUint32(22, s.length, !0), u.setUint16(26, e.length, !0), l.set(e, 30), n.push(l, s);
		let d = new Uint8Array(46 + e.length), f = new DataView(d.buffer);
		f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), f.setUint16(6, 20, !0), f.setUint16(8, 2048, !0), f.setUint32(16, c, !0), f.setUint32(20, s.length, !0), f.setUint32(24, s.length, !0), f.setUint16(28, e.length, !0), f.setUint32(42, i, !0), d.set(e, 46), r.push(d), i += l.length + s.length;
	}
	let a = r.reduce((e, t) => e + t.length, 0), s = /* @__PURE__ */ new Uint8Array(22), c = new DataView(s.buffer);
	c.setUint32(0, 0x6054b50, !0), c.setUint16(8, e.length, !0), c.setUint16(10, e.length, !0), c.setUint32(12, a, !0), c.setUint32(16, i, !0);
	let l = new Uint8Array(i + a + s.length), u = 0;
	for (let e of [
		...n,
		...r,
		s
	]) l.set(e, u), u += e.length;
	return l;
}
// src/draw/types.ts
var u = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e, this.name = "DrawError";
	}
};
function d() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
// src/draw/nai.ts
function f() {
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
var p = (e, t) => fetch(e, {
	method: "POST",
	headers: t.headers,
	body: t.body,
	signal: t.signal
}), m = (e) => /nai-diffusion-4/.test(e);
function ee(e, t, n) {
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
	if (m(e.model)) {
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
	return n && t.baseImage ? (i.image = n, i.strength = h(t.baseImage.strength, .01, 1), i.noise = h(t.baseImage.noise, 0, 1), i.extra_noise_seed = t.seed, {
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
var h = (e, t, n) => Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : t;
async function g(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "";
	for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
	return btoa(n);
}
function _(e) {
	if (s(e)) {
		let t = c(e).find((e) => /\.(png|jpe?g|webp)$/i.test(e.name));
		if (!t) throw new u("invalid_result", "出图响应的压缩包里没有图片");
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
	throw new u("invalid_result", "出图响应不是图片");
}
async function v(e) {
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
	return new u(n, `NAI 出图失败（HTTP ${e.status}）${t ? `：${t}` : ""}${r}`);
}
function y(e, t = p, n = () => null, r = () => "酒馆里可改用「小白X」通道。") {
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
			let i = e(), a = `${i.endpoint.replace(/\/+$/, "")}/ai/generate-image`, o, s = n.baseImage ? await g(n.baseImage.blob) : void 0;
			try {
				o = await t(a, {
					headers: {
						Authorization: `Bearer ${i.key}`,
						"Content-Type": "application/json"
					},
					body: JSON.stringify(ee(i, n, s)),
					signal: n.signal
				});
			} catch (e) {
				throw e?.name === "AbortError" ? new u("aborted", "已取消") : e instanceof u ? e : new u("network", `无法连接 ${new URL(a).host}：浏览器直连需要该端点开放跨域（CORS）。${r()}`);
			}
			if (!o.ok) throw await v(o);
			let c = _(new Uint8Array(await o.arrayBuffer()));
			return new Blob([c.bytes], { type: c.mime });
		}
	};
}
// src/assets/store.ts
var te = "stgal-assets", ne = 2, b = null;
function x() {
	return b || (b = new Promise((e, t) => {
		let n = indexedDB.open(te, ne);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images"), e.objectStoreNames.contains("generated") || e.createObjectStore("generated", { keyPath: "id" }).createIndex("chatId", "chatId");
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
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
	let t = await x(), n = await E(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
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
async function E(e) {
	return await C((await x()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function D() {
	return await C((await x()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function O(e) {
	let t = await E(e);
	if (!t) return;
	let n = (await x()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(w(e, n));
	n.objectStore("packs").delete(e), await S(n);
}
async function k(e, t) {
	return await C((await x()).transaction("images", "readonly").objectStore("images").get(w(e, t))) ?? null;
}
var re = "studio-";
async function ie(e, t, n) {
	let r = (await x()).transaction(["packs", "images"], "readwrite"), i = r.objectStore("packs"), a = r.objectStore("images"), o = await C(i.get(e)) ?? null ?? {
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
		i?.startsWith("studio-") && (a.delete(w(e, i)), c.delete(i));
		let u = `${re}${l}-${t}`;
		a.put(r.blob, w(e, u)), c.add(u), s[r.mood] = `igs-gen:${u}`, o.bytes += r.blob.size;
	}
	return o.library = {
		...o.library,
		characters: {
			...o.library.characters,
			[t]: s
		}
	}, o.imageIds = [...c], o.importedAt = Date.now(), i.put(o), await S(r), o;
}
async function ae(e) {
	let t = (await x()).transaction("generated", "readwrite");
	t.objectStore("generated").put(e), await S(t);
}
async function A(e) {
	return await C((await x()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function j(e) {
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
async function M(e) {
	let t = (await x()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await S(t);
}
// src/draw/service.ts
async function N(e, t) {
	if (t !== "auto") {
		let n = e.find((e) => e.id === t);
		if (!n) throw new u("unavailable", `未知的出图通道：${t}`);
		let r = await n.status();
		if (!r.ok) throw new u("unavailable", `${n.label}不可用：${r.reason ?? "未知原因"}`);
		return n;
	}
	let n = [];
	for (let t of e) {
		let e = await t.status();
		if (e.ok) return t;
		n.push(`${t.label}：${e.reason ?? "不可用"}`);
	}
	throw new u("unavailable", `没有可用的出图通道（${n.join("；")}）`);
}
function oe(e, t) {
	let n = Promise.resolve(), r = 0;
	function i(i) {
		r++;
		let a = async () => {
			if (i.signal?.aborted) throw new u("aborted", "已取消");
			let n = await N(e, t());
			if (i.baseImage && !n.img2img) throw new u("unavailable", `${n.label}不支持图生图`);
			let r = i.seed ?? d();
			return {
				blob: await n.generate({
					...i,
					seed: r
				}),
				seed: r,
				channel: n.id
			};
		}, o = n.then(a, a);
		return n = o.catch(() => void 0).finally(() => {
			r--;
		}), o;
	}
	return {
		generate: i,
		pending: () => r
	};
}
// src/draw/xiaobaix.ts
function P() {
	let e = globalThis.xiaobaixDraw;
	return e && typeof e.generate == "function" ? e : null;
}
var se = {
	disabled: "unavailable",
	not_configured: "unavailable",
	aborted: "aborted",
	invalid_result: "invalid_result",
	provider_error: "provider"
};
function ce() {
	return {
		id: "xiaobaix",
		label: "小白X",
		img2img: !1,
		async status() {
			let e = P();
			if (!e) return {
				ok: !1,
				reason: "未安装或未启用小白X"
			};
			let t = await e.getStatus?.();
			return t?.enabled === !1 ? {
				ok: !1,
				reason: "小白X 画图功能未开启"
			} : t?.ready === !1 ? {
				ok: !1,
				reason: "小白X 画图尚未就绪"
			} : { ok: !0 };
		},
		async generate(e) {
			let t = P();
			if (!t) throw new u("unavailable", "未安装或未启用小白X");
			let n = {
				prompt: e.prompt,
				params: {
					width: e.width,
					height: e.height,
					seed: e.seed
				}
			};
			e.negativePrompt !== void 0 && (n.negativePrompt = e.negativePrompt), e.characterPrompts?.length && (n.characterPrompts = e.characterPrompts), e.signal && (n.signal = e.signal);
			try {
				let { images: e } = await t.generate(n), r = e?.[0];
				if (!(r instanceof Blob)) throw new u("invalid_result", "小白X 没有返回图片");
				return r;
			} catch (e) {
				if (e instanceof u) throw e;
				let t = e;
				throw new u(se[t.code ?? ""] ?? "provider", `小白X：${t.message ?? String(e)}`);
			}
		}
	};
}
// src/draw/server.ts
var F = "/api/plugins/stgal";
function I(e) {
	let t = e.ctx();
	return {
		...typeof t.getRequestHeaders == "function" ? t.getRequestHeaders() : {},
		"Content-Type": "application/json"
	};
}
function L(e) {
	return (Array.isArray(e) ? e : []).filter((e) => typeof e?.host == "string").map((e) => ({
		host: String(e.host).toLowerCase(),
		insecure: e.insecure === !0,
		allowHttp: e.allowHttp === !0
	}));
}
async function R(e) {
	if (e.kind !== "sillytavern") return null;
	try {
		let t = await fetch(`${F}/status`, { headers: I(e) });
		if (!t.ok || !(t.headers.get("content-type") ?? "").includes("json")) return null;
		let n = await t.json();
		return n?.ok ? {
			version: String(n.version ?? ""),
			sites: L(n.sites)
		} : null;
	} catch {
		return null;
	}
}
function z(e, t) {
	let n;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	let r = e.sites.find((e) => e.host === n.host.toLowerCase());
	return !!(r && (n.protocol === "https:" || n.protocol === "http:" && r.allowHttp));
}
function B(e) {
	return async (t, n) => {
		let r = await fetch(`${F}/forward`, {
			method: "POST",
			headers: I(e),
			body: JSON.stringify({
				url: t,
				method: "POST",
				headers: n.headers,
				bodyText: n.body
			}),
			signal: n.signal
		}), i = r.headers.get("x-stgal-error");
		if (i) throw new u("network", `stgal-server：${decodeURIComponent(i)}`);
		return r;
	};
}
async function V(e, t) {
	let n = await fetch(`${F}/sites`, {
		method: "PUT",
		headers: I(e),
		body: JSON.stringify({ sites: t })
	}), r = n.headers.get("x-stgal-error");
	if (!n.ok) throw Error(r ? decodeURIComponent(r) : `HTTP ${n.status}`);
	return L((await n.json()).sites);
}
// src/draw/runtime.ts
var H = [], U = null, W = null;
function le(e, t) {
	let n = B(e), r = y(() => t.draw.nai, (e, t) => (W ? n : p)(e, t), (e) => W && !z(W, e.endpoint) ? `${ue(e.endpoint)} 未加入 stgal-server 转发白名单` : null, () => e.kind === "sillytavern" ? "可改用「小白X」通道，或安装 stgal-server 插件转发。" : "酒馆里可改用「小白X」通道。");
	return H = [ce(), r], U = oe(H, () => t.draw.channel), G(e), U;
}
function ue(e) {
	try {
		return new URL(e).host;
	} catch {
		return e;
	}
}
async function G(e) {
	return W = await R(e), W;
}
function de() {
	return W;
}
function fe() {
	return H;
}
async function pe(e) {
	try {
		return await N(H, e.draw.channel);
	} catch {
		return null;
	}
}
function me() {
	if (!U) throw Error("出图服务未初始化");
	return U;
}
function K(e, t) {
	return me().generate({
		...t,
		width: t.width ?? e.draw.width,
		height: t.height ?? e.draw.height
	});
}
async function q(e, t, n, r = {}) {
	let i = await K(t, n), a = {
		width: n.width ?? t.draw.width,
		height: n.height ?? t.draw.height
	}, o = e.ctx(), s = r.chatScoped === !1 ? "" : String(o.getCurrentChatId?.() ?? o.chatId ?? ""), c = {
		id: `gen-${Date.now().toString(36)}-${i.seed.toString(36)}`,
		blob: i.blob,
		prompt: n.prompt,
		negativePrompt: n.negativePrompt ?? "",
		width: a.width,
		height: a.height,
		seed: i.seed,
		channel: i.channel,
		chatId: s,
		createdAt: Date.now()
	};
	return await ae(c), c;
}
// src/cg/prompt-writer.ts
var he = "You write image-generation prompts for anime-style illustrations (NovelAI / Danbooru tags). Output ONE line of comma-separated English tags only: subject count (e.g. 1girl, 2girls), characters' appearance and expressions, action and pose, camera framing, location, time of day, lighting, weather. No sentences, no explanations, no quotes, no markdown. Do not invent characters not present. At most 60 tags.";
function ge(e) {
	let t = e.before.slice(-1200), n = e.after.slice(0, 400), r = [
		e.scene.location,
		e.scene.time,
		e.scene.weather
	].filter(Boolean).join(" / "), i = e.cast.map((e) => e.mood ? `${e.name}（${e.mood}）` : e.name).join("、");
	return [
		r && `场景：${r}`,
		i && `在场角色：${i}`,
		`插图位置之前的剧情：\n${t || "（无）"}`,
		n && `插图位置之后的剧情：\n${n}`,
		"请为【插图位置】这一刻的画面写出标签。"
	].filter(Boolean).join("\n\n");
}
function J(e) {
	let t = String(e ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/```[a-z]*\n?|```/gi, "").trim();
	t = (t.split(/\r?\n/).map((e) => e.trim()).find((e) => e.includes(",")) ?? t.split(/\r?\n/)[0] ?? "").replace(/^(prompt|tags)\s*[:：]\s*/i, "").replace(/^["'“”]+|["'“”]+$/g, "");
	let n = t.split(/[,，]/).map((e) => e.trim()).filter(Boolean);
	return [...new Set(n)].slice(0, 60).join(", ");
}
async function _e(e, t) {
	let n = e.ctx();
	if (typeof n.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let r = await n.generateRaw({
		systemPrompt: he,
		prompt: ge(t),
		responseLength: 300
	}), i = J(String(r ?? ""));
	if (!i) throw Error("模型没有写出可用的插图标签");
	return i;
}
// src/cg/service.ts
var Y = t(/* @__PURE__ */ new Map()), X = e(0), Z = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Set(), $ = (e) => `${a(e.floor, e.swipeId)}#${e.slot}`;
function ve(e) {
	return X.value, Z.get(e) || (Q.has(e) || (Q.add(e), A(e).then((t) => {
		t && Z.set(e, URL.createObjectURL(t.blob)), Q.delete(e), X.value++;
	})), null);
}
async function ye(e, t, r, o) {
	let s = $(r), c = Y.get(s);
	if (c && c.state !== "error") return;
	let l = e.ctx(), u = String(l.getCurrentChatId?.() ?? "");
	try {
		Y.set(s, { state: "writing" });
		let c = await _e(e, o);
		Y.set(s, { state: "drawing" });
		let l = await q(e, t, {
			prompt: c,
			negativePrompt: t.cg.negativePrompt,
			width: t.cg.width,
			height: t.cg.height
		}), d = [];
		await i(e, u, (e) => {
			d = n(e, a(r.floor, r.swipeId), r.slot, {
				imageId: l.id,
				prompt: c,
				seed: l.seed,
				width: l.width,
				height: l.height,
				createdAt: l.createdAt
			});
		}).catch(async (e) => {
			throw await M(l.id), e;
		});
		for (let e of d) M(e);
		Y.delete(s);
	} catch (e) {
		throw Y.set(s, {
			state: "error",
			message: e?.message ?? String(e)
		}), e;
	}
}
function be(e, t) {
	return r(e).cg[a(t.floor, t.swipeId)]?.[t.slot] ?? null;
}
export { T as C, l as D, c as E, D as S, f as T, O as _, $ as a, E as b, fe as c, le as d, G as f, M as g, z as h, ye as i, K as l, V as m, ve as n, J as o, de as p, Y as r, pe as s, be as t, q as u, A as v, ie as w, j as x, k as y };
