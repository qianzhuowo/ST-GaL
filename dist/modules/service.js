import { $ as e, B as t, H as n, J as r, L as i, M as a, P as o, Q as s, R as c, V as l, W as u, X as d, Y as f, Z as p, j as m, m as ee, p as te, q as h, z as ne } from "./reactivity.esm-bundler.js";
import { c as re, n as g } from "./runtime-core.esm-bundler.js";
import { n as ie, r as ae, s as oe, t as _ } from "./chat-state.js";
// src/assets/zip.ts
function se(e) {
	let t = -1;
	for (let n = 0; n < e.length; n++) {
		t ^= e[n];
		for (let e = 0; e < 8; e++) t = t >>> 1 ^ 0xedb88320 & -(t & 1);
	}
	return ~t >>> 0;
}
function ce(e) {
	return e.length >= 4 && e[0] === 80 && e[1] === 75 && e[2] === 3 && e[3] === 4;
}
function le(e) {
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
function ue(e) {
	let t = new TextEncoder(), n = [], r = [], i = 0;
	for (let a of e) {
		let e = t.encode(a.name), o = a.bytes, s = se(o), c = new Uint8Array(30 + e.length), l = new DataView(c.buffer);
		l.setUint32(0, 67324752, !0), l.setUint16(4, 20, !0), l.setUint16(6, 2048, !0), l.setUint32(14, s, !0), l.setUint32(18, o.length, !0), l.setUint32(22, o.length, !0), l.setUint16(26, e.length, !0), c.set(e, 30), n.push(c, o);
		let u = new Uint8Array(46 + e.length), d = new DataView(u.buffer);
		d.setUint32(0, 33639248, !0), d.setUint16(4, 20, !0), d.setUint16(6, 20, !0), d.setUint16(8, 2048, !0), d.setUint32(16, s, !0), d.setUint32(20, o.length, !0), d.setUint32(24, o.length, !0), d.setUint16(28, e.length, !0), d.setUint32(42, i, !0), u.set(e, 46), r.push(u), i += c.length + o.length;
	}
	let a = r.reduce((e, t) => e + t.length, 0), o = /* @__PURE__ */ new Uint8Array(22), s = new DataView(o.buffer);
	s.setUint32(0, 0x6054b50, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, a, !0), s.setUint32(16, i, !0);
	let c = new Uint8Array(i + a + o.length), l = 0;
	for (let e of [
		...n,
		...r,
		o
	]) c.set(e, l), l += e.length;
	return c;
}
// src/draw/types.ts
var v = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e, this.name = "DrawError";
	}
};
function de() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
// src/draw/nai.ts
function fe() {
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
var y = (e, t) => fetch(e, {
	method: "POST",
	headers: t.headers,
	body: t.body,
	signal: t.signal
}), pe = (e) => /nai-diffusion-4/.test(e);
function me(e, t, n) {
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
	if (pe(e.model)) {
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
	return n && t.baseImage ? (i.image = n, i.strength = he(t.baseImage.strength, .01, 1), i.noise = he(t.baseImage.noise, 0, 1), i.extra_noise_seed = t.seed, {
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
var he = (e, t, n) => Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : t;
async function ge(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "";
	for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
	return btoa(n);
}
function _e(e) {
	if (ce(e)) {
		let t = le(e).find((e) => /\.(png|jpe?g|webp)$/i.test(e.name));
		if (!t) throw new v("invalid_result", "出图响应的压缩包里没有图片");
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
	throw new v("invalid_result", "出图响应不是图片");
}
async function ve(e) {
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
	return new v(n, `NAI 出图失败（HTTP ${e.status}）${t ? `：${t}` : ""}${r}`);
}
function ye(e, t = y, n = () => null, r = () => "酒馆里可改用「小白X」通道。") {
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
			let i = e(), a = `${i.endpoint.replace(/\/+$/, "")}/ai/generate-image`, o, s = n.baseImage ? await ge(n.baseImage.blob) : void 0;
			try {
				o = await t(a, {
					headers: {
						Authorization: `Bearer ${i.key}`,
						"Content-Type": "application/json"
					},
					body: JSON.stringify(me(i, n, s)),
					signal: n.signal
				});
			} catch (e) {
				throw e?.name === "AbortError" ? new v("aborted", "已取消") : e instanceof v ? e : new v("network", `无法连接 ${new URL(a).host}：浏览器直连需要该端点开放跨域（CORS）。${r()}`);
			}
			if (!o.ok) throw await ve(o);
			let c = _e(new Uint8Array(await o.arrayBuffer()));
			return new Blob([c.bytes], { type: c.mime });
		}
	};
}
// src/assets/store.ts
var be = "stgal-assets", xe = 2, b = null;
function x() {
	return b || (b = new Promise((e, t) => {
		let n = indexedDB.open(be, xe);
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
async function Se(e) {
	let t = await x(), n = await T(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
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
async function T(e) {
	return await C((await x()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function Ce() {
	return await C((await x()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function we(e) {
	let t = await T(e);
	if (!t) return;
	let n = (await x()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(w(e, n));
	n.objectStore("packs").delete(e), await S(n);
}
async function Te(e, t) {
	return await C((await x()).transaction("images", "readonly").objectStore("images").get(w(e, t))) ?? null;
}
var Ee = "studio-";
async function De(e, t, n) {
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
		let u = `${Ee}${l}-${t}`;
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
async function Oe(e) {
	let t = (await x()).transaction("generated", "readwrite");
	t.objectStore("generated").put(e), await S(t);
}
async function E(e) {
	return await C((await x()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function ke(e) {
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
async function D(e) {
	let t = (await x()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await S(t);
}
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var O = void 0, k = typeof window < "u" && window.trustedTypes;
if (k) try {
	O = /* @__PURE__ */ k.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Ae = O ? (e) => O.createHTML(e) : (e) => e, je = "http://www.w3.org/2000/svg", Me = "http://www.w3.org/1998/Math/MathML", A = typeof document < "u" ? document : null, Ne = A && /* @__PURE__ */ A.createElement("template"), Pe = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? A.createElementNS(je, e) : t === "mathml" ? A.createElementNS(Me, e) : n ? A.createElement(e, { is: n }) : A.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => A.createTextNode(e),
	createComment: (e) => A.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => A.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Ne.innerHTML = Ae(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ne.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Fe = /* @__PURE__ */ Symbol("_vtc");
function Ie(e, t, n) {
	let r = e[Fe];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Le = /* @__PURE__ */ Symbol("_vod"), Re = /* @__PURE__ */ Symbol("_vsh"), ze = /* @__PURE__ */ Symbol(""), Be = /(?:^|;)\s*display\s*:/;
function Ve(e, t, n) {
	let r = e.style, i = f(n), a = !1;
	if (n && !i) {
		if (t) {
			if (f(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? M(r, t, "");
			}
			else for (let e in t) n[e] ?? M(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? M(r, i, "") : We(e, i, !f(t) && t ? t[i] : void 0, o) || M(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ze];
			e && (n += ";" + e), r.cssText = n, a = Be.test(n);
		}
	} else t && e.removeAttribute("style");
	Le in e && (i && t === n || (e[Le] = a ? r.display : ""), e[Re] && (r.display = "none"));
}
var j = /\s*!important$/;
function M(e, n, r) {
	if (t(r)) r.forEach((t) => M(e, n, t));
	else if (r ??= "", n.startsWith("--")) j.test(r) ? e.setProperty(n, r.replace(j, ""), "important") : e.setProperty(n, r);
	else {
		let t = Ue(e, n);
		j.test(r) ? e.setProperty(i(t), r.replace(j, ""), "important") : e[t] = r;
	}
}
var He = [
	"Webkit",
	"Moz",
	"ms"
], N = {};
function Ue(e, t) {
	let n = N[t];
	if (n) return n;
	let r = m(t);
	if (r !== "filter" && r in e) return N[t] = r;
	r = a(r);
	for (let n = 0; n < He.length; n++) {
		let i = He[n] + r;
		if (i in e) return N[t] = i;
	}
	return t;
}
function We(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && f(r) && n === r;
}
var P = "http://www.w3.org/1999/xlink";
function F(e, t, n, i, a, o = r(t)) {
	i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(P, t.slice(6, t.length)) : e.setAttributeNS(P, t, n) : n == null || o && !c(n) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : d(n) ? String(n) : n);
}
function I(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Ae(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = c(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function L(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ge(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var R = /* @__PURE__ */ Symbol("_vei");
function Ke(e, t, n, r, i = null) {
	let a = e[R] || (e[R] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Ye(t);
		r ? L(e, n, a[t] = Qe(r, i), s) : o && (Ge(e, n, o, s), a[t] = void 0);
	}
}
var qe = /(Once|Passive|Capture)$/, Je = /^on:?(?:Once|Passive|Capture)$/;
function Ye(e) {
	let t, n;
	for (; (n = e.match(qe)) && !Je.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : i(e.slice(2)), t];
}
var z = 0, Xe = /* @__PURE__ */ Promise.resolve(), Ze = () => z ||= (Xe.then(() => z = 0), Date.now());
function Qe(e, n) {
	let r = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= r.attached) return;
		let i = r.value;
		if (t(i)) {
			let t = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				t.call(e), e._stopped = !0;
			};
			let r = i.slice(), a = [e];
			for (let t = 0; t < r.length && !e._stopped; t++) {
				let e = r[t];
				e && g(e, n, 5, a);
			}
		} else g(i, n, 5, [e]);
	};
	return r.value = e, r.attached = Ze(), r;
}
var B = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, $e = (e, t, r, i, a, o) => {
	let s = a === "svg";
	t === "class" ? Ie(e, i, s) : t === "style" ? Ve(e, r, i) : u(t) ? n(t) || Ke(e, t, r, i, o) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : et(e, t, i, s)) ? (I(e, t, i), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || F(e, t, i, s, o, t !== "value")) : e._isVueCE && (tt(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !f(i))) ? I(e, m(t), i, o, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), F(e, t, i, s));
};
function et(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && B(t) && l(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return B(t) && f(n) ? !1 : t in e;
}
function tt(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = m(t);
	return Array.isArray(n) ? n.some((e) => m(e) === r) : Object.keys(n).some((e) => m(e) === r);
}
var V = (e) => {
	let n = e.props["onUpdate:modelValue"] || !1;
	return t(n) ? (e) => ne(n, e) : n;
};
function nt(e) {
	e.target.composing = !0;
}
function H(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var U = /* @__PURE__ */ Symbol("_assign"), W = /* @__PURE__ */ Symbol("_initialValue");
function G(t, n, r) {
	return n && (t = t.trim()), r && (t = e(t)), t;
}
var rt = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[W] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[W] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[U] = V(i);
		let a = r || i.props && i.props.type === "number";
		L(e, t ? "change" : "input", (t) => {
			t.target.composing || e[U](G(e.value, n, a));
		}), (n || a) && L(e, "change", () => {
			e.value = G(e.value, n, a);
		}), t || (L(e, "compositionstart", nt), L(e, "compositionend", H), L(e, "change", H));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[W];
		delete e[W], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[U](G(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(t, { value: n, oldValue: r, modifiers: { lazy: i, trim: a, number: o } }, s) {
		if (t[U] = V(s), t.composing) return;
		let c = (o || t.type === "number") && !/^0\d/.test(t.value) ? e(t.value) : t.value, l = n ?? "";
		if (c === l) return;
		let u = t.getRootNode();
		(u instanceof Document || u instanceof ShadowRoot) && u.activeElement === t && t.type !== "range" && (i && n === r || a && t.value.trim() === l) || (t.value = l);
	}
}, it = {
	deep: !0,
	created(e, n, r) {
		e[U] = V(r), L(e, "change", () => {
			let n = e._modelValue, r = ot(e), i = e.checked, a = e[U];
			if (t(n)) {
				let e = s(n, r), t = e !== -1;
				if (i && !t) a(n.concat(r));
				else if (!i && t) {
					let t = [...n];
					t.splice(e, 1), a(t);
				}
			} else if (h(n)) {
				let e = new Set(n);
				i ? e.add(r) : e.delete(r), a(e);
			} else a(st(e, i));
		});
	},
	mounted: at,
	beforeUpdate(e, t, n) {
		e[U] = V(n), at(e, t, n);
	}
};
function at(e, { value: n, oldValue: r }, i) {
	e._modelValue = n;
	let a;
	if (t(n)) a = s(n, i.props.value) > -1;
	else if (h(n)) a = n.has(i.props.value);
	else {
		if (n === r) return;
		a = p(n, st(e, !0));
	}
	e.checked !== a && (e.checked = a);
}
function ot(e) {
	return "_value" in e ? e._value : e.value;
}
function st(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var ct = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], lt = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => ct.some((n) => e[`${n}Key`] && !t.includes(n))
}, ut = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = lt[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, dt = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, ft = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = i(n.key);
		if (t.some((e) => e === r || dt[e] === r)) return e(n);
	}));
}, pt = /* @__PURE__ */ o({ patchProp: $e }, Pe), mt;
function ht() {
	return mt ||= re(pt);
}
var gt = ((...e) => {
	let t = ht().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = vt(e);
		if (!r) return;
		let i = t._component;
		l(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, _t(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function _t(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function vt(e) {
	return f(e) ? document.querySelector(e) : e;
}
// src/draw/service.ts
async function yt(e, t) {
	if (t !== "auto") {
		let n = e.find((e) => e.id === t);
		if (!n) throw new v("unavailable", `未知的出图通道：${t}`);
		let r = await n.status();
		if (!r.ok) throw new v("unavailable", `${n.label}不可用：${r.reason ?? "未知原因"}`);
		return n;
	}
	let n = [];
	for (let t of e) {
		let e = await t.status();
		if (e.ok) return t;
		n.push(`${t.label}：${e.reason ?? "不可用"}`);
	}
	throw new v("unavailable", `没有可用的出图通道（${n.join("；")}）`);
}
function bt(e, t) {
	let n = Promise.resolve(), r = 0;
	function i(i) {
		r++;
		let a = async () => {
			if (i.signal?.aborted) throw new v("aborted", "已取消");
			let n = await yt(e, t());
			if (i.baseImage && !n.img2img) throw new v("unavailable", `${n.label}不支持图生图`);
			let r = i.seed ?? de();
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
function xt() {
	let e = globalThis.xiaobaixDraw;
	return e && typeof e.generate == "function" ? e : null;
}
var St = {
	disabled: "unavailable",
	not_configured: "unavailable",
	aborted: "aborted",
	invalid_result: "invalid_result",
	provider_error: "provider"
};
function Ct() {
	return {
		id: "xiaobaix",
		label: "小白X",
		img2img: !1,
		async status() {
			let e = xt();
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
			let t = xt();
			if (!t) throw new v("unavailable", "未安装或未启用小白X");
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
				if (!(r instanceof Blob)) throw new v("invalid_result", "小白X 没有返回图片");
				return r;
			} catch (e) {
				if (e instanceof v) throw e;
				let t = e;
				throw new v(St[t.code ?? ""] ?? "provider", `小白X：${t.message ?? String(e)}`);
			}
		}
	};
}
// src/draw/server.ts
var K = "/api/plugins/stgal";
function q(e) {
	let t = e.ctx();
	return {
		...typeof t.getRequestHeaders == "function" ? t.getRequestHeaders() : {},
		"Content-Type": "application/json"
	};
}
function wt(e) {
	return (Array.isArray(e) ? e : []).filter((e) => typeof e?.host == "string").map((e) => ({
		host: String(e.host).toLowerCase(),
		insecure: e.insecure === !0,
		allowHttp: e.allowHttp === !0
	}));
}
async function Tt(e) {
	if (e.kind !== "sillytavern") return null;
	try {
		let t = await fetch(`${K}/status`, { headers: q(e) });
		if (!t.ok || !(t.headers.get("content-type") ?? "").includes("json")) return null;
		let n = await t.json();
		return n?.ok ? {
			version: String(n.version ?? ""),
			sites: wt(n.sites)
		} : null;
	} catch {
		return null;
	}
}
function Et(e, t) {
	let n;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	let r = e.sites.find((e) => e.host === n.host.toLowerCase());
	return !!(r && (n.protocol === "https:" || n.protocol === "http:" && r.allowHttp));
}
function Dt(e) {
	return async (t, n) => {
		let r = await fetch(`${K}/forward`, {
			method: "POST",
			headers: q(e),
			body: JSON.stringify({
				url: t,
				method: "POST",
				headers: n.headers,
				bodyText: n.body
			}),
			signal: n.signal
		}), i = r.headers.get("x-stgal-error");
		if (i) throw new v("network", `stgal-server：${decodeURIComponent(i)}`);
		return r;
	};
}
async function Ot(e, t) {
	let n = await fetch(`${K}/sites`, {
		method: "PUT",
		headers: q(e),
		body: JSON.stringify({ sites: t })
	}), r = n.headers.get("x-stgal-error");
	if (!n.ok) throw Error(r ? decodeURIComponent(r) : `HTTP ${n.status}`);
	return wt((await n.json()).sites);
}
// src/draw/runtime.ts
var J = [], Y = null, X = null;
function kt(e, t) {
	let n = Dt(e), r = ye(() => t.draw.nai, (e, t) => (X ? n : y)(e, t), (e) => X && !Et(X, e.endpoint) ? `${At(e.endpoint)} 未加入 stgal-server 转发白名单` : null, () => e.kind === "sillytavern" ? "可改用「小白X」通道，或安装 stgal-server 插件转发。" : "酒馆里可改用「小白X」通道。");
	return J = [Ct(), r], Y = bt(J, () => t.draw.channel), jt(e), Y;
}
function At(e) {
	try {
		return new URL(e).host;
	} catch {
		return e;
	}
}
async function jt(e) {
	return X = await Tt(e), X;
}
function Mt() {
	return X;
}
function Nt() {
	return J;
}
async function Pt(e) {
	try {
		return await yt(J, e.draw.channel);
	} catch {
		return null;
	}
}
function Ft() {
	if (!Y) throw Error("出图服务未初始化");
	return Y;
}
function It(e, t) {
	return Ft().generate({
		...t,
		width: t.width ?? e.draw.width,
		height: t.height ?? e.draw.height
	});
}
async function Lt(e, t, n, r = {}) {
	let i = await It(t, n), a = {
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
	return await Oe(c), c;
}
// src/cg/prompt-writer.ts
var Rt = "You write image-generation prompts for anime-style illustrations (NovelAI / Danbooru tags). Output ONE line of comma-separated English tags only: subject count (e.g. 1girl, 2girls), characters' appearance and expressions, action and pose, camera framing, location, time of day, lighting, weather. No sentences, no explanations, no quotes, no markdown. Do not invent characters not present. At most 60 tags.";
function zt(e) {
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
function Bt(e) {
	let t = String(e ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/```[a-z]*\n?|```/gi, "").trim();
	t = (t.split(/\r?\n/).map((e) => e.trim()).find((e) => e.includes(",")) ?? t.split(/\r?\n/)[0] ?? "").replace(/^(prompt|tags)\s*[:：]\s*/i, "").replace(/^["'“”]+|["'“”]+$/g, "");
	let n = t.split(/[,，]/).map((e) => e.trim()).filter(Boolean);
	return [...new Set(n)].slice(0, 60).join(", ");
}
async function Vt(e, t) {
	let n = e.ctx();
	if (typeof n.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let r = await n.generateRaw({
		systemPrompt: Rt,
		prompt: zt(t),
		responseLength: 300
	}), i = Bt(String(r ?? ""));
	if (!i) throw Error("模型没有写出可用的插图标签");
	return i;
}
// src/cg/service.ts
var Z = te(/* @__PURE__ */ new Map()), Ht = ee(0), Ut = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Set(), $ = (e) => `${_(e.floor, e.swipeId)}#${e.slot}`;
function Wt(e) {
	return Ht.value, Ut.get(e) || (Q.has(e) || (Q.add(e), E(e).then((t) => {
		t && Ut.set(e, URL.createObjectURL(t.blob)), Q.delete(e), Ht.value++;
	})), null);
}
async function Gt(e, t, n, r) {
	let i = $(n), a = Z.get(i);
	if (a && a.state !== "error") return;
	let o = e.ctx(), s = String(o.getCurrentChatId?.() ?? "");
	try {
		Z.set(i, { state: "writing" });
		let a = await Vt(e, r);
		Z.set(i, { state: "drawing" });
		let o = await Lt(e, t, {
			prompt: a,
			negativePrompt: t.cg.negativePrompt,
			width: t.cg.width,
			height: t.cg.height
		}), c = [];
		await oe(e, s, (e) => {
			c = ie(e, _(n.floor, n.swipeId), n.slot, {
				imageId: o.id,
				prompt: a,
				seed: o.seed,
				width: o.width,
				height: o.height,
				createdAt: o.createdAt
			});
		}).catch(async (e) => {
			throw await D(o.id), e;
		});
		for (let e of c) D(e);
		Z.delete(i);
	} catch (e) {
		throw Z.set(i, {
			state: "error",
			message: e?.message ?? String(e)
		}), e;
	}
}
function Kt(e, t) {
	return ae(e).cg[_(t.floor, t.swipeId)]?.[t.slot] ?? null;
}
export { le as A, Te as C, Se as D, Ce as E, De as O, E as S, ke as T, rt as _, $ as a, D as b, It as c, jt as d, Mt as f, it as g, gt as h, Gt as i, ue as j, fe as k, Lt as l, Et as m, Wt as n, Pt as o, Ot as p, Z as r, Nt as s, Kt as t, kt as u, ft as v, T as w, we as x, ut as y };
