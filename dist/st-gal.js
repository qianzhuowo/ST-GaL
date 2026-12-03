import { $ as e, B as t, G as n, H as r, I as i, J as a, K as o, L as s, Q as c, R as l, U as u, W as d, X as f, Y as p, Z as m, a as h, c as g, et as _, i as v, n as y, o as b, q as x, r as S, s as ee, t as te, z as C } from "./modules/settings.js";
import { T as w, et as T, m as E, p as ne, rt as D, tt as re, v as ie } from "./modules/reactivity.esm-bundler.js";
import { o as ae } from "./modules/nai.js";
import { _ as oe, c as O, d as se, h as ce, o as le, r as ue, t as de } from "./modules/store.js";
import { i as fe, n as pe, o as k, r as A, t as me } from "./modules/runtime-dom.esm-bundler.js";
import { S as j, _ as M, a as N, b as he, d as P, g as ge, h as _e, i as F, l as I, m as ve, o as L, p as ye, r as R, s as z, t as B, u as be, v as xe, x as V, y as H } from "./modules/runtime-core.esm-bundler.js";
import { t as Se } from "./modules/chat.js";
import { r as Ce } from "./modules/directive-tags.js";
import { a as we, c as Te, d as Ee, f as De, h as Oe, i as ke, l as Ae, m as je, n as Me, p as Ne, r as Pe, s as Fe, t as Ie, u as Le } from "./modules/service.js";
import { r as Re } from "./modules/character-hook.js";
import { t as ze } from "./modules/events.js";
import { t as Be } from "./modules/bgm-hook.js";
import { n as Ve, t as He } from "./modules/item-hook.js";
import { n as Ue, t as We } from "./modules/challenge-hook.js";
import { n as Ge, t as Ke } from "./modules/mahjong-hook.js";
import { t as qe } from "./modules/live2d-hook.js";
import { t as Je } from "./modules/stats-hook.js";
// src/host/context.ts
function Ye() {
	let e = globalThis.SillyTavern;
	if (typeof e?.getContext != "function") return { ok: !1 };
	let t = globalThis.__TAURITAVERN__;
	return t && typeof t == "object" ? {
		ok: !0,
		kind: "tauritavern",
		ctx: () => e.getContext(),
		tt: t
	} : {
		ok: !0,
		kind: "sillytavern",
		ctx: () => e.getContext()
	};
}
// src/modules/registry.ts
var Xe = /* @__PURE__ */ new Map();
function U(e, t) {
	Xe.has(e) || Xe.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function W(e) {
	for (let t of Xe.values()) {
		let n = e.settings.enabled && e.settings.modules[t.id] === !0;
		if (n && !t.active) try {
			t.instance ??= (await t.load()).default, await t.instance.activate(e), t.active = !0;
		} catch (e) {
			console.error(`[ST-GaL] 模块 ${t.id} 加载失败`, e);
		}
		else if (!n && t.active) try {
			await t.instance?.deactivate?.();
		} finally {
			t.active = !1;
		}
	}
}
// src/modules/manifest.ts
function Ze() {
	U("hello", () => import("./modules/hello.js")), U("state", () => import("./modules/state.js")), U("gallery", () => import("./modules/gallery.js")), U("items", () => import("./modules/items.js")), U("bgm", () => import("./modules/bgm.js")), U("profile", () => import("./modules/profile.js")), U("stats", () => import("./modules/stats.js")), U("live2d", () => import("./modules/live2d.js")), U("challenge", () => import("./modules/challenge.js")), U("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var Qe = "stgal-wand-entry";
function $e(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Qe)) return;
	let i = document.createElement("div");
	i.id = Qe, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), et(t);
}
function et(e) {
	let t = document.getElementById(Qe);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var tt = "igs-character-card", G = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function nt(e) {
	let t = G(e), n = {};
	for (let [e, r] of Object.entries(G(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(G(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(G(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(G(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(G(n))) {
			let n = {};
			for (let [e, t] of Object.entries(G(G(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(G(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function rt(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var it = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function at(e, t) {
	let n = [];
	for (let r of Object.values(G(e))) {
		let e = G(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = G(e.files), o = null;
		for (let n of it) {
			let r = G(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = rt(e[n]);
				if (t) {
					o = {
						id: i,
						...t
					};
					break;
				}
			}
		}
		o && n.push(o);
	}
	return n;
}
function ot(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${tt} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: nt(n.library),
		images: at(n.images, i),
		moodGroups: d(n.moodGroups),
		timeGroups: d(n.timeGroups),
		weatherGroups: d(n.weatherGroups),
		spriteLayouts: G(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function st(e) {
	return ot(ae(e));
}
function ct(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function lt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function ut(e, t, r, i) {
	if (!e) return null;
	let a = String(t ?? "").trim();
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "exact"
	};
	let o = n(a, r);
	if (o && e[o]) return {
		ref: e[o],
		slot: o,
		quality: "group"
	};
	for (let t of u(o)) if (e[t]) return {
		ref: e[t],
		slot: t,
		quality: "tier-fallback"
	};
	if (i && e.默认) return {
		ref: e.默认,
		slot: "默认",
		quality: "default"
	};
	if (e.平和) return {
		ref: e.平和,
		slot: "平和",
		quality: "calm"
	};
	let s = Object.keys(e).find((t) => e[t]);
	return s ? {
		ref: e[s],
		slot: s,
		quality: "any"
	} : null;
}
function dt(e, t, n, r, i = "") {
	let a = lt(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = ut(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = ut(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function ft(e, t, r) {
	let i = String(t ?? "").trim();
	if (!i || !e) return null;
	if (e[i] != null) return i;
	let a = n(i, r.length ? r : [{
		label: i,
		words: []
	}]);
	return a && e[a] != null ? a : null;
}
function pt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function mt(e, t, n) {
	let r = pt(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = ft(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = ft(r.weathers, n.weather, t.weatherGroups);
		if (a && r.weathers) {
			let e = r.weathers[a], t = typeof e == "string" ? e : e?.url;
			if (t) return {
				ref: t,
				scene: i,
				quality: s
			};
		}
		if (r.url) return {
			ref: r.url,
			scene: i,
			quality: s
		};
	}
	return {
		ref: o.url || null,
		scene: i,
		quality: s
	};
}
// src/assets/library.ts
function ht(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function gt() {
	let e = E([]), t = E(0), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	function a() {
		let t = [], n = [], i = [];
		for (let a of e.value) t = r(t, a.moodGroups), n = r(n, a.timeGroups), i = r(i, a.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: i
		};
	}
	async function o(t) {
		let n = [];
		for (let e of t) {
			let t = await O(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, r) {
		t.value;
		let a = ct(r);
		if (!a) return {
			url: r,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), le(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), i.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t) {
		for (let n of e.value) {
			let e = lt(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t, n, r = "") {
		let i = a();
		for (let a of e.value) {
			let e = dt(a.library, i, t, n, r);
			if (e.ref) return s(a, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function u(t) {
		if (!t.location && !t.time) return {
			url: null,
			pending: !1
		};
		let n = a();
		for (let r of e.value) {
			let e = mt(r.library, n, t);
			if (e.ref) return s(r, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function d() {
		for (let e of n.values()) URL.revokeObjectURL(e);
		n.clear();
	}
	return {
		packs: e,
		version: t,
		load: o,
		canonicalName: c,
		sprite: l,
		background: u,
		dispose: d
	};
}
// src/prompt/inject.ts
var _t = "ST-GaL", vt = 1, yt = 0, bt = 40, xt = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function K(e) {
	return e.length > bt ? `${e.slice(0, bt).join("、")}等` : e.join("、");
}
function St(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${K(o)}）`), i.length && (s += `：表情 ${K(i)}`), a.length && (s += `；服装 ${K(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${K(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${K(n)}`), r.join("\n");
}
function Ct(e) {
	let t = St(e);
	return t ? `${xt}\n${t}` : xt;
}
function wt(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? Ct(n) : "";
	r.setExtensionPrompt(_t, i, vt, t.prompt.depth, !1, yt);
}
// src/prompt/sync.ts
async function q(e, t) {
	let n = [];
	for (let t of ht(e)) try {
		let e = await O(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	wt(e, t, n);
}
function Tt(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void q(e, t)), q(e, t);
}
// src/stage/script.ts
var Et = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function Dt(e) {
	let t = [];
	for (let n of e) for (let e of n.events) t.push({
		index: t.length,
		floor: n.floor,
		speaker: n.speaker,
		isUser: n.isUser,
		event: e
	});
	return t;
}
function Ot(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function kt(e, t) {
	let n = { ...Et }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = At(n, r));
	}
	return n;
}
function At(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function jt(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && Ot(t)) return n;
	}
	return -1;
}
function Mt(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && Ot(t)) return n;
	}
	return -1;
}
function Nt(e) {
	return Mt(e, e.length);
}
// src/stage/slots.ts
function Pt(e, t) {
	let n = {
		left: t?.left ?? null,
		right: t?.right ?? null
	}, r = {
		left: -1,
		right: -1
	}, i = /* @__PURE__ */ new Map(), a = 0;
	return e.forEach((e, t) => {
		if (e.kind !== "say" && e.kind !== "thought") return;
		let o = e.character;
		if (!o) return;
		let s = n.left === o ? "left" : n.right === o ? "right" : n.left === null ? "left" : n.right === null ? "right" : r.left <= r.right ? "left" : "right";
		n[s] = o, r[s] = a++, i.set(t, s);
	}), {
		slots: n,
		seatByEvent: i
	};
}
// src/cg/context.ts
function Ft(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function It(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Ft(n)) : n.index > t && a.push(Ft(n)) : n.floor === r - 1 && n.index < t && i.push(Ft(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: kt(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/ui/reader-store.ts
var Lt = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Rt(e) {
	return !e || !Lt.has(e.kind);
}
function zt(e, t) {
	let n = ie([]), r = E(-1), i = E(t.layout), a = E(!0), o = gt(), s = ie(/* @__PURE__ */ new Map()), c = E(0), l = R(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = R(() => kt(n.value, r.value)), d = R(() => jt(n.value, r.value) < 0), f = R(() => Mt(n.value, r.value) < 0), p = R(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), m = R(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return Pt(e).slots;
	}), h = R(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || Re(r.character)
			});
		}
		return e;
	});
	function g(e) {
		if (!e) return null;
		let t = h.value.get(e);
		return o.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let _ = R(() => o.background(u.value).url);
	function v(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: s.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function y(t) {
		let n = v(t);
		if (!n) return null;
		c.value;
		let r = Ie(e, n);
		return {
			target: n,
			url: r ? Me(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Pe.get(we(n)) ?? null
		};
	}
	async function b(r) {
		let i = v(r);
		if (i) try {
			await ke(e, t, i, It(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function x() {
		let e = jt(n.value, r.value);
		e >= 0 && (r.value = e), a.value = jt(n.value, r.value) < 0;
	}
	function ee() {
		let e = Mt(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function te() {
		r.value = Nt(n.value), a.value = !0;
	}
	function C(n) {
		i.value = n, t.layout = n, S(e);
	}
	async function w() {
		await o.load(ht(e));
		let t = await Se(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => {
			let t = Ce(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = o.canonicalName(e.character));
			return t;
		});
		n.value = Dt(i), (a.value || r.value >= n.value.length) && (r.value = Nt(n.value));
	}
	return {
		steps: n,
		cursor: r,
		layout: i,
		follow: a,
		current: l,
		scene: u,
		slots: m,
		visibleHistory: p,
		atEnd: d,
		atStart: f,
		assets: o,
		looks: h,
		spriteUrl: g,
		backgroundUrl: _,
		cgView: y,
		generateCgAt: b,
		next: x,
		prev: ee,
		jumpToEnd: te,
		setLayout: C,
		refresh: w
	};
}
// src/ui/toolbar/icons.ts
var J = Object.freeze({
	db: "<svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5\"/><path d=\"M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3\"/></svg>",
	prev: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><polyline points=\"15 18 9 12 15 6\"/></svg>",
	next: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><polyline points=\"9 18 15 12 9 6\"/></svg>",
	play: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m8 5 11 7-11 7z\"/></svg>",
	chainOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 6h10M4 12h10M4 18h7\"/><path d=\"m16 15 5 3-5 3z\"/></svg>",
	chainOff: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 12h10\"/><path d=\"m16 9 5 3-5 3z\"/></svg>",
	logModeOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"6\" y=\"2.5\" width=\"12\" height=\"19\" rx=\"2.5\"/><path d=\"M9 11h6M9 14.5h6M9 18h4\"/></svg>",
	logModeOff: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"6\" y=\"2.5\" width=\"12\" height=\"19\" rx=\"2.5\"/></svg>",
	chatModeOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 5.5h16v10H10l-4.5 3.5v-3.5H4z\"/><path d=\"M8 10.5h8\"/></svg>",
	chatModeOff: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 5.5h16v10H10l-4.5 3.5v-3.5H4z\"/></svg>",
	forumModeOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M8 9h8M8 13h8M8 17h5\"/></svg>",
	forumModeOff: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/></svg>",
	replay: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9v6h4l5 4V5L8 9z\"/><path d=\"M16.5 8.5a5 5 0 0 1 0 7\"/><path d=\"M19 6a8.5 8.5 0 0 1 0 12\"/></svg>",
	stop: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"display:block\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1\"/></svg>",
	assets: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><circle cx=\"9\" cy=\"7\" r=\"3.2\"/><path d=\"M3.5 20v-1.5A4.5 4.5 0 0 1 8 14h2\"/><path d=\"M13 20l3.2-4.2 2 2.5 1.3-1.6L22 20z\"/><path d=\"M18 4v5M15.5 6.5h5\"/></svg>",
	regen: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M8 3h11a2 2 0 0 1 2 2v11\"/><rect x=\"3\" y=\"7\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M10 9.6l1.1 2.6 2.6 1.1-2.6 1.1-1.1 2.6-1.1-2.6-2.6-1.1 2.6-1.1z\" fill=\"currentColor\"/></svg>",
	clearCg: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M3 6h18\"/><path d=\"M8 6V4h8v2\"/><path d=\"M19 6l-1 14H6L5 6\"/><path d=\"M10 10v6M14 10v6\"/></svg>",
	clearFloorCg: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M3 6h18\"/><path d=\"M8 6V4h8v2\"/><path d=\"M19 6l-1 14H6L5 6\"/><path d=\"M10 10v6M14 10v6\"/><path d=\"M4 3h16\"/></svg>",
	ttsReroll: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M3 9v6h3l4 3V6L6 9z\"/><path d=\"M20.5 12a4.5 4.5 0 1 1-1.32-3.18\"/><path d=\"M20.5 6.5v3h-3\"/></svg>",
	rerollCg: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16.5 12a4.5 4.5 0 1 1-1.32-3.18\"/><path d=\"M16.5 6.5v3h-3\"/></svg>",
	consistencyCg: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"10\" cy=\"9\" r=\"2.5\"/><path d=\"M6 17a4 4 0 0 1 8 0M16 10l2 2 3-3\"/></svg>",
	rescan: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M1 4v6h6\"/><path d=\"M23 20v-6h-6\"/><path d=\"M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15\"/></svg>",
	save: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\"/></svg>",
	settings: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.6 19a1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 5 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 5a1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.2.4.6.8 1 1 .3.2.7.3 1.1.3H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 15Z\"/></svg>",
	hide: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>",
	prevTurn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><polygon points=\"19 20 9 12 19 4 19 20\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"5\" y1=\"19\" x2=\"5\" y2=\"5\"/></svg>",
	nextTurn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><polygon points=\"5 4 15 12 5 20 5 4\" fill=\"currentColor\" stroke=\"none\"/><line x1=\"19\" y1=\"5\" x2=\"19\" y2=\"19\"/></svg>",
	firstTurn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z\"/><path d=\"M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5\"/></svg>",
	quickSave: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M6 3.5h12v17l-6-4.5-6 4.5z\"/><path d=\"M12 6.5v6M9.5 10l2.5 2.5 2.5-2.5\"/></svg>",
	quickLoad: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M6 3.5h12v17l-6-4.5-6 4.5z\"/><path d=\"M12 12.5v-6M9.5 9l2.5-2.5L14.5 9\"/></svg>",
	toggleBar: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" style=\"display:block\"><line x1=\"3\" y1=\"6\" x2=\"21\" y2=\"6\"/><line x1=\"3\" y1=\"12\" x2=\"15\" y2=\"12\"/><line x1=\"3\" y1=\"18\" x2=\"21\" y2=\"18\"/></svg>",
	firstPage: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><polyline points=\"11 17 6 12 11 7\"/><polyline points=\"18 17 13 12 18 7\"/></svg>",
	lastPage: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><polyline points=\"13 17 18 12 13 7\"/><polyline points=\"6 17 11 12 6 7\"/></svg>",
	pencil: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4z\"/></svg>",
	promptText: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6\"/><path d=\"M8 13h8M8 17h5\"/></svg>",
	games: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M6.5 8h11a4 4 0 0 1 3.9 3.1l1 4.6a2.4 2.4 0 0 1-4.1 2.1L16 15.5H8l-2.3 2.3a2.4 2.4 0 0 1-4.1-2.1l1-4.6A4 4 0 0 1 6.5 8z\"/><path d=\"M7 11v3M5.5 12.5h3\"/><circle cx=\"16\" cy=\"11.5\" r=\".6\" fill=\"currentColor\"/><circle cx=\"18\" cy=\"13.5\" r=\".6\" fill=\"currentColor\"/></svg>",
	close: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" style=\"display:block\"><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"/><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"/></svg>",
	spriteEdit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><polyline points=\"5 9 2 12 5 15\"/><polyline points=\"9 5 12 2 15 5\"/><polyline points=\"15 19 12 22 9 19\"/><polyline points=\"19 15 22 12 19 9\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><line x1=\"12\" y1=\"2\" x2=\"12\" y2=\"22\"/></svg>"
}), Bt = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>"
}), Y = (e) => () => e, X = (e) => () => e, Vt = [
	{
		id: "prev",
		title: Y("上一页"),
		icon: X(J.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: Y("下一页"),
		icon: X(J.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ store: e }) => e.next()
	},
	{
		id: "last-page",
		title: Y("跳到最新"),
		icon: X(J.lastPage),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ store: e }) => e.jumpToEnd()
	},
	{
		id: "cg-gallery",
		title: Y("CG 图库"),
		icon: X(Bt.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? Bt.hideOn : J.hide,
		available: ({ hasDialog: e }) => e.value,
		pressed: ({ dialogHidden: e }) => e.value,
		run: ({ dialogHidden: e }) => {
			e.value = !e.value;
		}
	},
	{
		id: "layout",
		kind: "layout",
		title: Y("演出布局"),
		icon: Y("")
	},
	{
		id: "skin",
		kind: "skin",
		title: Y("对话框皮肤"),
		icon: X(Bt.skin)
	},
	{
		id: "profile",
		title: Y("人物资料"),
		icon: X(Bt.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	}
];
for (let e of Vt) if (!v.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var Ht = new Map(Vt.map((e) => [e.id, e]));
function Ut(e, t) {
	let n = Ht.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Wt = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Gt(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Kt(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Gt(n)}</option>`;
	return t(o, "跟随皮肤") + f.map((e) => t(e.key, e.label)).join("");
}
function qt(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${m.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Gt(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Gt(c(t.skin).desc)}</div>
        <div class="stgal-settings-row">
            <span>皮肤缩放</span>
            <input type="range" min="0.7" max="1.3" step="0.05" data-stgal-theme="skinScale" value="${t.skinScale}">
            <span data-stgal-theme-out="skinScale">${Math.round(t.skinScale * 100)}%</span>
        </div>
        <div class="stgal-settings-row" data-stgal-theme-veil ${t.skin === "gradient-veil" ? "" : "hidden"}>
            <span>黑幕</span>
            <input type="color" data-stgal-theme="veilColor" value="${t.veil.color}" title="黑幕颜色">
            <input type="range" min="20" max="90" step="1" data-stgal-theme="veilHeight" value="${t.veil.height}" title="黑幕高度">
            <input type="range" min="0" max="1" step="0.05" data-stgal-theme="veilOpacity" value="${t.veil.opacity}" title="黑幕浓度">
        </div>
        <div class="stgal-settings-row">
            <span>名牌字体</span>
            <select class="text_pole" data-stgal-theme="nameFont">${Kt(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${Kt(t.textFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>文字大小</span>
            <input type="range" min="0.8" max="1.6" step="0.05" data-stgal-theme="fontScale" value="${t.fontScale}">
            <span data-stgal-theme-out="fontScale">${Math.round(t.fontScale * 100)}%</span>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${t.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${t.spriteHeight}%</span>
        </div>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内，排在皮肤之后）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Gt(t.customCss)}</textarea>
        </details>
    `;
}
function Jt(e, t, n) {
	t.theme = p({
		...t.theme,
		...n
	}), a(t.theme), S(e);
}
function Yt(e, t, n) {
	let r = (e) => Jt(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", c(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
	});
	for (let e of ["nameFont", "textFont"]) i(e).addEventListener("change", (t) => r({ [e]: t.target.value }));
	o("skinScale", (e) => `${Math.round(e.skinScale * 100)}%`), o("fontScale", (e) => `${Math.round(e.fontScale * 100)}%`), o("spriteHeight", (e) => `${e.spriteHeight}%`);
	let s = (e, t, a) => {
		i(t).addEventListener("input", (t) => {
			let i = t.target.value;
			r({ veil: {
				...n.theme.veil,
				[e]: a ? Number(i) : i
			} });
		});
	};
	s("color", "veilColor", !1), s("height", "veilHeight", !0), s("opacity", "veilOpacity", !0);
	let l = null;
	i("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		l && clearTimeout(l), l = setTimeout(() => r({ customCss: t }), 300);
	});
}
// src/ui/toolbar/ToolbarItem.vue?vue&type=script&setup=true&lang.ts
var Xt = [
	"id",
	"aria-label",
	"data-act"
], Zt = [
	"title",
	"aria-pressed",
	"data-stgal-layout",
	"onClick"
], Qt = [
	"id",
	"title",
	"data-act"
], $t = ["innerHTML"], en = ["aria-label", "value"], tn = ["value", "title"], nn = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], rn = /* @__PURE__ */ P({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = R(() => Ht.get(t.id)), r = R(() => n.value.title(t.ctx)), i = R(() => n.value.pressed?.(t.ctx)), a = R(() => n.value.disabled?.(t.ctx) ?? !1), o = [
			{
				kind: "adv",
				label: "ADV",
				title: "ADV：立绘 + 对话框"
			},
			{
				kind: "nvl",
				label: "舞台",
				title: "舞台：整屏文字"
			},
			{
				kind: "log",
				label: "日志",
				title: "日志：回看全部台词"
			}
		];
		function s(e) {
			let { host: n, settings: r } = t.ctx;
			Jt(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (M(), z("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: T(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(M(), z(B, null, H(o, (t) => F("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, D(t.label), 9, Zt)), 64))], 10, Xt)) : n.value.kind === "skin" ? (M(), z("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: T(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [F("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, $t), F("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: w(x),
			onChange: s,
			onKeydown: c[0] ||= k(() => {}, ["stop"])
		}, [(M(!0), z(B, null, H(w(m), (e) => (M(), z("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, D(e.name), 9, tn))), 128))], 40, en)], 10, Qt)) : (M(), z("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: T(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, nn));
	}
}), an = ["data-stgal-cg-slot", "data-stgal-cg-state"], on = ["src", "title"], sn = {
	key: 1,
	class: "stgal-cg-status"
}, cn = /* @__PURE__ */ P({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = E(""), r = R(() => t.store.cgView(t.step)), i = R(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = R(() => {
			switch (i.value) {
				case "writing": return "正在写插图提示词…";
				case "drawing": return "正在出图…";
				case "error": return `出图失败：${r.value?.job?.state === "error" ? r.value.job.message : n.value}`;
				default: return `插图 ${r.value?.target.slot ?? ""}`;
			}
		});
		async function o() {
			n.value = "";
			try {
				await t.store.generateCgAt(t.step);
			} catch (e) {
				n.value = e?.message ?? String(e);
			}
		}
		return (t, n) => (M(), z("div", {
			class: T(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (M(), z("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, on)) : L("", !0), i.value === "done" ? e.variant === "stage" ? (M(), z("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: k(o, ["stop"])
		}, "↻")) : L("", !0) : (M(), z("div", sn, [F("span", null, D(a.value), 1), i.value === "empty" || i.value === "error" ? (M(), z("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: k(o, ["stop"])
		}, D(i.value === "error" ? "重试" : "生成插图"), 1)) : L("", !0)]))], 10, an));
	}
}), ln = ["data-stgal-item"], un = { class: "stgal-item-icon" }, dn = ["src"], fn = { key: 1 }, pn = { class: "stgal-item-info" }, mn = { class: "stgal-item-title" }, hn = { key: 0 }, gn = {
	key: 0,
	class: "stgal-item-note"
}, _n = ["disabled"], vn = {
	key: 2,
	class: "stgal-item-error"
}, yn = /* @__PURE__ */ P({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = E(!1), r = E(""), i = R(() => (Ve.value, He.value?.url(t.item.name) ?? null)), a = R(() => !!He.value && !Ve.value[t.item.name]);
		async function o() {
			if (He.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await He.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (M(), z("div", {
			class: T(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [F("div", un, [i.value ? (M(), z("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, dn)) : (M(), z("span", fn, "🎁"))]), F("div", pn, [
			F("div", mn, [
				s[0] ||= I("获得 ", -1),
				F("b", null, D(e.item.name), 1),
				s[1] ||= I(),
				e.item.count > 1 ? (M(), z("span", hn, "×" + D(e.item.count), 1)) : L("", !0)
			]),
			e.item.note ? (M(), z("div", gn, D(e.item.note), 1)) : L("", !0),
			a.value ? (M(), z("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: k(o, ["stop"])
			}, D(n.value ? "正在画…" : "画物品图"), 9, _n)) : L("", !0),
			r.value ? (M(), z("div", vn, "出图失败：" + D(r.value), 1)) : L("", !0)
		])], 10, ln));
	}
}), bn = ["data-stgal-challenge", "data-phase"], xn = { class: "stgal-challenge-info" }, Sn = { class: "stgal-challenge-title" }, Cn = { class: "stgal-challenge-meta" }, wn = { key: 0 }, Tn = { key: 1 }, En = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Dn = {
	key: 1,
	class: "stgal-challenge-outcome"
}, On = {
	key: 2,
	class: "stgal-challenge-outcome"
}, kn = /* @__PURE__ */ P({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = R(() => (Ue.value, We.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = R(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			We.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (M(), z("div", {
			class: T(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= F("div", { class: "stgal-challenge-icon" }, "⚔", -1), F("div", xn, [
			F("div", Sn, [r[0] ||= I("挑战 ", -1), F("b", null, D(e.challenge.event), 1)]),
			F("div", Cn, [e.challenge.domain ? (M(), z("span", wn, D(e.challenge.domain), 1)) : L("", !0), e.challenge.difficulty ? (M(), z("span", Tn, "难度：" + D(e.challenge.difficulty), 1)) : L("", !0)]),
			n.value?.phase === "settled" ? (M(), z("div", En, "结果：" + D(n.value.outcome), 1)) : n.value?.phase === "pending" ? (M(), z("div", Dn, "已打完（" + D(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (M(), z("div", On, "扩展更新后这局无法继续，只能重打")) : L("", !0),
			i.value ? (M(), z("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: k(a, ["stop"])
			}, D(i.value), 1)) : L("", !0)
		])], 10, bn));
	}
}), An = ["data-phase"], jn = { class: "stgal-challenge-info" }, Mn = { class: "stgal-challenge-meta" }, Nn = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Pn = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Fn = {
	key: 2,
	class: "stgal-challenge-outcome"
}, In = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Ln = /* @__PURE__ */ P({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = R(() => (Ge.value, Ke.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = R(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = R(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Ke.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (M(), z("div", {
			class: T(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= F("div", { class: "stgal-challenge-icon" }, "🀄", -1), F("div", jn, [
			r[0] ||= F("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			F("div", Mn, [F("span", null, "对手：" + D(a.value), 1)]),
			n.value?.phase === "settled" ? (M(), z("div", Nn, "结果：" + D(n.value.note), 1)) : n.value?.phase === "pending" ? (M(), z("div", Pn, "已打完（" + D(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (M(), z("div", Fn, D(n.value.note), 1)) : n.value?.phase === "stale" ? (M(), z("div", In, "扩展更新后这局无法继续，只能重开")) : L("", !0),
			i.value ? (M(), z("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: k(o, ["stop"])
			}, D(i.value), 1)) : L("", !0)
		])], 10, An));
	}
});
// src/modules/live2d/frame.ts
function Rn(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + zn.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function zn(e) {
	let t = window, n = null, r = null, i = null, a = !1, o = !1, s = "", c = 0, l = !1, u = [], d = (t, n = {}) => parent.postMessage({
		channel: e,
		type: t,
		...n
	}, "*"), f = (e) => new Promise((t, n) => {
		let r = document.createElement("script");
		r.src = e, r.onload = () => t(), r.onerror = () => n(/* @__PURE__ */ Error("运行库加载失败：" + e)), document.head.append(r);
	});
	function p() {
		if (!r || !i) return;
		let e = i.layout || {}, t = innerHeight * Number(e.scale || 100) / 100, n = t / r.internalModel.height;
		r.scale.set(n), r.position.set((innerWidth - r.internalModel.width * n) * Number(e.posX ?? 50) / 100, (innerHeight - t) * Number(e.posY ?? 100) / 100);
	}
	async function m() {
		if (!r || o) return;
		let e = JSON.stringify(i.action || {});
		if (e !== s && (s = e, c++, !l)) {
			l = !0;
			try {
				for (; !o;) {
					let e = c, t = i.action || {}, n = r.internalModel.motionManager;
					n.stopAllMotions();
					let a = n.expressionManager;
					if (a && (a.reserveExpressionIndex = -1, a.currentExpression = a.defaultExpression, a.resetExpression()), t.expression) {
						let n = await r.expression(t.expression);
						if (o) return;
						if (e !== c) continue;
						n || d("warning", { message: "表情不存在：" + t.expression });
					}
					if (t.motion) {
						let n = await r.motion(t.motion, t.index || 0, 3);
						if (o) return;
						if (e !== c) continue;
						n || d("warning", { message: "动作不存在：" + t.motion + "[" + (t.index || 0) + "]" });
					}
					d("action", { action: t });
					break;
				}
			} finally {
				l = !1;
			}
		}
	}
	function h() {
		if (!n || !r) return;
		p();
		let e = !!i.paused;
		r.autoUpdate !== !e && (r.autoUpdate = !e), e ? n.stop() : n.start(), m().catch((e) => d("warning", { message: String(e?.message || e) })), e && n.render();
	}
	async function g() {
		let e = i.package, a = JSON.parse(new TextDecoder().decode(e.files[e.entry])), s = "https://stgal-local.invalid/" + e.entry.split("/").map(encodeURIComponent).join("/");
		a.url = s;
		let c = /* @__PURE__ */ new Map(), l = {
			png: "image/png",
			jpg: "image/jpeg",
			jpeg: "image/jpeg",
			webp: "image/webp",
			json: "application/json",
			wav: "audio/wav",
			mp3: "audio/mpeg"
		}, m = (t) => {
			let n = decodeURIComponent(new URL(String(t).replace(/\\/g, "/"), s).pathname.slice(1));
			if (!Object.prototype.hasOwnProperty.call(e.files, n)) throw Error("缺少模型文件：" + t);
			if (!c.has(n)) {
				let t = URL.createObjectURL(new Blob([e.files[n]], { type: l[n.split(".").pop().toLowerCase()] || "application/octet-stream" }));
				c.set(n, t), u.push(t);
			}
			return c.get(n);
		}, g = (e, t) => {
			e?.[t] && (e[t] = m(e[t]));
		}, _ = a.FileReferences;
		for (let e of [
			"Moc",
			"Physics",
			"Pose",
			"UserData",
			"DisplayInfo"
		]) g(_, e);
		for (let e = 0; e < (_.Textures || []).length; e++) g(_.Textures, e);
		for (let e of _.Expressions || []) g(e, "File");
		for (let e of Object.values(_.Motions || {})) for (let t of e) g(t, "File"), g(t, "Sound");
		let v = i.runtime;
		await f(v.pixi), o || (await f(v.core), o || (await f(v.display), o || (n = new t.PIXI.Application({
			resizeTo: window,
			backgroundAlpha: 0,
			antialias: !0,
			resolution: Math.min(devicePixelRatio || 1, 2),
			autoDensity: !0,
			autoStart: !1
		}), n.view.addEventListener("webglcontextlost", (e) => {
			e.preventDefault(), d("error", { message: "WebGL 上下文丢失" });
		}), document.body.append(n.view), r = await t.PIXI.live2d.Live2DModel.from(a, {
			autoInteract: !1,
			autoUpdate: !1
		}), o || (n.stage.addChild(r), addEventListener("resize", p), d("ready", {
			expressions: (_.Expressions || []).map((e) => e.Name).filter(Boolean),
			motions: Object.keys(_.Motions || {})
		}), h()))));
	}
	addEventListener("message", (t) => {
		let n = t.data;
		if (t.source === parent && n?.channel === e && n.type === "update") {
			if (i = {
				...i || {},
				...n.state
			}, r) return h();
			!a && i.package && (a = !0, g().catch((e) => d("error", { message: String(e?.message || e) })));
		}
	}), addEventListener("pagehide", () => {
		o = !0;
		try {
			r?.destroy(), n?.destroy(!0, {
				children: !0,
				texture: !0,
				baseTexture: !0
			});
		} catch {}
		for (let e of u) URL.revokeObjectURL(e);
	}), d("boot");
}
// src/ui/Live2dStage.vue?vue&type=script&setup=true&lang.ts
var Bn = ["srcdoc", "data-stgal-live2d-ready"], Vn = 45e3, Hn = /* @__PURE__ */ P({
	__name: "Live2dStage",
	props: {
		binding: {},
		action: {},
		runtime: {},
		load: { type: Function },
		paused: { type: Boolean }
	},
	emits: ["fail", "ready"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = E(null), a = E(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = Rn(o), c = !1, l = null, u = !1, d = !1, f = 0;
		function p(e) {
			d || (d = !0, window.clearTimeout(f), r("fail", e));
		}
		function m() {
			let e = i.value?.contentWindow;
			if (!c || !l || !e || d && !a.value) return;
			let t = {
				runtime: { ...n.runtime },
				action: { ...n.action },
				layout: {
					scale: n.binding.scale,
					posX: n.binding.posX,
					posY: n.binding.posY
				},
				paused: !!n.paused || document.hidden
			};
			u || (t.package = {
				entry: l.entry,
				files: l.files
			}), u = !0, e.postMessage({
				channel: o,
				type: "update",
				state: t
			}, "*");
		}
		function h(e) {
			if (e.source !== i.value?.contentWindow || e.data?.channel !== o) return;
			let t = e.data;
			t.type === "boot" ? (c = !0, m()) : t.type === "ready" ? (window.clearTimeout(f), a.value = !0, r("ready")) : t.type === "error" && p(t.message ?? "Live2D 加载失败");
		}
		return ge(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Vn), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), V(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), _e(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (M(), z("iframe", {
			ref_key: "frame",
			ref: i,
			class: T(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: w(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, Bn));
	}
});
// src/skins/slice-scale.ts
function Un(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Wn(e) {
	let t = () => Un(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var Gn = {
	key: 1,
	class: "stgal-adv-scene"
}, Kn = { class: "stgal-adv-cast" }, qn = ["data-stgal-actor"], Jn = ["src", "alt"], Yn = { key: 2 }, Xn = {
	key: 6,
	class: "igs-dialog-layer"
}, Zn = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Qn = {
	key: 0,
	class: "igs-speaker"
}, $n = ["data-igs-wait"], er = ["data-igs-align"], tr = /* @__PURE__ */ P({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = ye(Wt), r = n.ctx.dialogHidden, i = R(() => n.placement.value.dialog), a = R(() => n.align.value === "auto" ? void 0 : n.align.value);
		function o() {
			r.value ? r.value = !1 : t.store.next();
		}
		let s = R(() => t.store.current.value), c = R(() => t.store.slots.value), l = R(() => t.store.scene.value), u = R(() => {
			let e = s.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), d = R(() => {
			let e = s.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}), f = R(() => x.value), p = E(null);
		V([p, f], ([e], t, n) => {
			e && n(Wn(e).stop);
		}, { flush: "post" });
		let m = R(() => {
			let e = s.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : c.value.left === t.character ? "left" : c.value.right === t.character ? "right" : null;
		});
		function h() {
			let e = l.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let g = E(/* @__PURE__ */ new Set()), _ = E(null), v = R(() => {
			let e = s.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (_.value = e.character), _.value;
		});
		function y(e) {
			let n = qe.value;
			if (!n || !e || e !== v.value || g.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function b(e, t) {
			g.value = /* @__PURE__ */ new Set([...g.value, e]), qe.value?.markFailed(e, t);
		}
		return (t, l) => (M(), z("div", {
			class: "stgal-adv",
			onClick: o
		}, [
			e.store.backgroundUrl.value ? (M(), z("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: re({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : L("", !0),
			h() ? (M(), z("div", Gn, D(h()), 1)) : L("", !0),
			F("div", Kn, [(M(), z(B, null, H(["left", "right"], (t) => (M(), z(B, { key: t }, [c.value[t] ? (M(), z("div", {
				key: 0,
				class: T(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": m.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(c.value[t])
				}]]),
				"data-stgal-actor": c.value[t]
			}, [y(c.value[t]) ? (M(), N(Hn, {
				key: y(c.value[t]).binding.modelId,
				binding: y(c.value[t]).binding,
				action: y(c.value[t]).action,
				runtime: y(c.value[t]).provider.runtime(),
				load: y(c.value[t]).provider.load,
				onFail: (e) => b(c.value[t], e)
			}, null, 8, [
				"binding",
				"action",
				"runtime",
				"load",
				"onFail"
			])) : e.store.spriteUrl(c.value[t]) ? (M(), z("img", {
				key: 1,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(c.value[t]),
				alt: c.value[t],
				draggable: "false"
			}, null, 8, Jn)) : (M(), z("span", Yn, D(c.value[t]), 1))], 10, qn)) : L("", !0)], 64))), 64))]),
			s.value?.event.kind === "image" ? (M(), N(cn, {
				key: 2,
				store: e.store,
				step: s.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : s.value?.event.kind === "item" ? (M(), N(yn, {
				key: s.value.index,
				item: s.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : s.value?.event.kind === "challenge" ? (M(), N(kn, {
				key: s.value.index,
				challenge: s.value.event,
				floor: s.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : s.value?.event.kind === "mahjong" ? (M(), N(Ln, {
				key: s.value.index,
				mahjong: s.value.event,
				floor: s.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : L("", !0),
			w(Rt)(s.value?.event) && !w(r) ? (M(), z("div", Xn, [l[2] ||= F("div", { class: "igs-dialog-gradient-veil" }, null, -1), F("div", {
				ref_key: "dialogEl",
				ref: p,
				class: "igs-dialog",
				"data-igs-dialog-skin": f.value,
				"data-igs-has-speaker": u.value ? "1" : void 0,
				"data-igs-kind": s.value?.event.kind === "say" || s.value?.event.kind === "thought" || s.value?.event.kind === "narration" ? s.value.event.kind : void 0
			}, [
				u.value ? (M(), z("div", Qn, D(u.value), 1)) : L("", !0),
				F("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : ""
				}, D(d.value), 9, $n),
				l[1] ||= F("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (M(), z("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: l[0] ||= k(() => {}, ["stop"])
				}, [(M(!0), z(B, null, H(i.value, (e) => (M(), N(rn, {
					id: e.id,
					key: e.id,
					ctx: w(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, er)) : L("", !0)
			], 8, Zn)])) : L("", !0)
		]));
	}
}), nr = { class: "stgal-nvl-side stgal-nvl-side-left" }, rr = ["data-stgal-actor"], ir = ["src", "alt"], ar = { key: 1 }, or = {
	key: 0,
	class: "stgal-nvl-name"
}, sr = {
	key: 5,
	class: "stgal-nvl-text"
}, cr = { class: "stgal-nvl-side stgal-nvl-side-right" }, lr = ["data-stgal-actor"], ur = ["src", "alt"], dr = { key: 1 }, fr = /* @__PURE__ */ P({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => t.store.slots.value), r = R(() => t.store.visibleHistory.value), i = R(() => t.store.current.value), a = R(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = E(null);
		V(() => t.store.cursor.value, async () => {
			await ve(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (M(), z("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (M(), z("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: re({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : L("", !0),
			F("div", nr, [n.value.left ? (M(), z("div", {
				key: 0,
				class: T(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (M(), z("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, ir)) : (M(), z("span", ar, D(n.value.left), 1))], 10, rr)) : L("", !0)]),
			F("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(M(!0), z(B, null, H(r.value, (t) => (M(), z("div", {
				key: t.index,
				class: T(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (M(), z("span", or, D(s(t)), 1)) : L("", !0), t.event.kind === "image" ? (M(), N(cn, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (M(), N(yn, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (M(), N(kn, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (M(), N(Ln, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (M(), z("span", sr, D(c(t)), 1))], 2))), 128))], 512),
			F("div", cr, [n.value.right ? (M(), z("div", {
				key: 0,
				class: T(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (M(), z("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, ur)) : (M(), z("span", dr, D(n.value.right), 1))], 10, lr)) : L("", !0)])
		]));
	}
}), pr = { class: "stgal-log" }, mr = ["onClick"], hr = {
	key: 0,
	class: "stgal-log-name"
}, gr = {
	key: 5,
	class: "stgal-log-text"
}, _r = /* @__PURE__ */ P({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => t.store.steps.value.filter(Ot));
		function r(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function i(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		function a(e) {
			t.store.cursor.value = e, t.store.follow.value = !1;
		}
		return (t, o) => (M(), z("div", pr, [(M(!0), z(B, null, H(n.value, (t) => (M(), z("div", {
			key: t.index,
			class: T(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (M(), z("span", hr, D(r(t)), 1)) : L("", !0), t.event.kind === "image" ? (M(), N(cn, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (M(), N(yn, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (M(), N(kn, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (M(), N(Ln, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (M(), z("span", gr, D(i(t)), 1))], 10, mr))), 128))]));
	}
}), vr = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, yr = ["data-igs-dialog-skin", "data-igs-dread"], br = { class: "stgal-stage-bar" }, xr = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Sr = { id: "igs-bar-btns" }, Cr = { id: "igs-bar-pinned" }, wr = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], Tr = ["innerHTML"], Er = { class: "stgal-stage-body" }, Dr = {
	key: 1,
	class: "stgal-empty"
}, Or = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, kr = ["data-igs-dialog-skin"], Ar = /* @__PURE__ */ P({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = zt(n.host, n.settings), a = be(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = R(() => [i.slots.value.left, i.slots.value.right]);
		V([
			i.steps,
			i.cursor,
			Be
		], () => Be.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let l = R(() => c(x.value)), u = E(null);
		V([u, () => l.value.id], ([e], t, n) => {
			e && n(_(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = R(() => l.value.dread === void 0 ? void 0 : String(l.value.dread)), f = E(b());
		V(f, (e) => g(e));
		let p = E(!1), m = R(() => i.layout.value === "adv");
		V(() => i.layout.value, () => {
			p.value = !1;
		});
		let v = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: p,
			hasDialog: m
		}, y = R(() => ee({
			settings: n.settings.toolbar,
			available: (e) => Ut(e, v),
			dialogShown: m.value && !p.value && Rt(i.current.value?.event)
		}));
		xe(Wt, {
			ctx: v,
			placement: y,
			align: R(() => n.settings.toolbar.dialogBarAlign)
		});
		let S = E(null);
		function te() {
			let e = u.value, t = S.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = h(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		V([u, () => l.value.id], () => void ve(te), { flush: "post" });
		let C = R(() => {
			switch (i.layout.value) {
				case "nvl": return fr;
				case "log": return _r;
				default: return tr;
			}
		});
		function ne(e) {
			document.querySelector(".stgal-gallery-overlay") || (e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), p.value ? p.value = !1 : i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd()));
		}
		let D = null;
		return ge(() => {
			i.refresh(), D = ze(n.host, () => void i.refresh()), document.addEventListener("keydown", ne);
		}), _e(() => {
			Be.value?.stop(), D?.(), document.removeEventListener("keydown", ne);
		}), (e, t) => (M(), z("div", vr, [F("div", {
			ref_key: "stageEl",
			ref: u,
			class: T(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !f.value,
				"igs-dialog-hidden": p.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value
		}, [F("header", br, [t[2] ||= F("span", { class: "stgal-stage-title" }, "ST-GaL", -1), F("div", xr, [
			j(F("div", Sr, [(M(!0), z(B, null, H(y.value.top, (e) => (M(), N(rn, {
				id: e.id,
				key: e.id,
				ctx: v,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))], 512), [[fe, !f.value]]),
			F("div", Cr, [(M(!0), z(B, null, H(y.value.pinned, (e) => (M(), N(rn, {
				id: e.id,
				key: e.id,
				ctx: v,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))]),
			F("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "toggle-bar",
				title: f.value ? "展开工具栏" : "收起工具栏",
				"aria-label": f.value ? "展开工具栏" : "收起工具栏",
				"aria-expanded": !f.value,
				onClick: t[0] ||= (e) => f.value = !f.value,
				innerHTML: w(J).toggleBar
			}, null, 8, wr),
			F("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "close",
				title: "退出",
				"aria-label": "退出",
				onClick: t[1] ||= (e) => r("close"),
				innerHTML: w(J).close
			}, null, 8, Tr)
		])]), F("main", Er, [
			t[4] ||= F("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			o ? (M(), N(w(a), {
				key: 0,
				scene: w(i).scene.value,
				cast: s.value
			}, null, 8, ["scene", "cast"])) : L("", !0),
			(M(), N(he(C.value), { store: w(i) }, null, 8, ["store"])),
			w(i).steps.value.length ? L("", !0) : (M(), z("div", Dr, "当前聊天没有可演出的内容。")),
			F("div", Or, [F("div", {
				ref_key: "probeEl",
				ref: S,
				class: "igs-dialog",
				"data-igs-dialog-skin": l.value.id
			}, [...t[3] ||= [F("div", { class: "igs-text" }, "　", -1)]], 8, kr)])
		])], 10, yr)]));
	}
}), jr = "stgal-root", Mr = null;
function Nr(e, t) {
	if (document.getElementById(jr)) return;
	let n = document.createElement("div");
	n.id = jr, document.body.appendChild(n), Mr = me(Ar, {
		host: e,
		settings: t,
		onClose: () => Pr()
	}), Mr.mount(n);
}
function Pr() {
	Mr &&= (Mr.unmount(), null), document.getElementById(jr)?.remove();
}
// src/host/power.ts
var Fr = /* @__PURE__ */ new Set();
function Ir(e) {
	return Fr.add(e), () => Fr.delete(e);
}
async function Lr(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, S(e), n || Pr();
		for (let e of Fr) e(n);
		await q(e, t), await W({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var Rr = "stgal-qr", zr = "ST-Gal", Br = null, Vr = null;
function Hr() {
	Vr?.remove(), Vr = null;
}
function Ur(e, t) {
	Hr();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", Hr);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), Hr(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), Vr = n;
}
function Wr() {
	let e = document.getElementById("extensions-settings-button")?.querySelector(".drawer-toggle"), t = document.getElementById("rm_extensions_block");
	e && t && !t.classList.contains("openDrawer") && e.click();
	let n = document.getElementById("stgal-settings-panel"), r = n?.querySelector(".inline-drawer-content");
	n && r && getComputedStyle(r).display === "none" && n.querySelector(".inline-drawer-toggle")?.click(), setTimeout(() => n?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	}), 300);
}
function Gr() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Kr(e, t, n) {
	let r = document.createElement("div");
	r.id = Rr, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${zr}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void Lr(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void Lr(e, t, !0)
		},
		...t.enabled ? [{
			key: "open",
			icon: "fa-gamepad",
			label: "打开演出",
			run: () => n.openReader()
		}] : [],
		{
			key: "settings",
			icon: "fa-gear",
			label: "设置",
			run: Wr
		}
	];
	return i.addEventListener("click", (e) => {
		t.enabled ? n.openReader() : Ur(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), Ur(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Ur(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function qr(e, t, n) {
	let r = document.getElementById(Rr);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Gr();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Kr(e, t, n))));
}
function Jr(e, t, n) {
	if (Br) return;
	let r = () => qr(e, t, n);
	Br = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && Br.observe(i, {
		childList: !0,
		subtree: !0
	}), Br.observe(document.body, { childList: !0 }), Ir(() => document.getElementById(Rr)?.stgalSync?.()), r();
}
function Yr(e, t, n) {
	qr(e, t, n);
}
// src/ui/draw-panel.ts
function Z(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Xr(e) {
	let t = e.draw, n = (e, n) => `<option value="${e}" ${t.channel === e ? "selected" : ""}>${n}</option>`;
	return `
        <b>出图</b>
        <div class="stgal-settings-row">
            <span>通道</span>
            <select class="text_pole" data-stgal-draw="channel">
                ${n("auto", "自动（小白X 优先）")}${n("xiaobaix", "小白X")}${n("nai", "NovelAI 兼容端点")}
            </select>
        </div>
        <div class="stgal-settings-row" data-stgal-draw-out="status"><small>通道状态读取中…</small></div>
        <div class="stgal-settings-row">
            <span>默认尺寸</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-draw="width" value="${t.width}">
            <span>×</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-draw="height" value="${t.height}">
        </div>
        <details>
            <summary>NovelAI 兼容端点</summary>
            <div class="stgal-settings-row"><span>端点</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Z(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Z(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Z(t.nai.model)}"></div>
            <small>密钥保存在本机酒馆设置中。浏览器直连要求端点开放跨域（CORS）。</small>
        </details>
        <div class="stgal-settings-row">
            <input type="text" class="text_pole" data-stgal-draw="test-prompt" value="1girl, solo, school uniform, smile, upper body, simple background">
            <button type="button" class="menu_button" data-stgal-draw="test">测试出图</button>
        </div>
        <div data-stgal-draw-out="result"></div>
        <b>实时 CG</b>
        <label class="checkbox_label"><input type="checkbox" data-stgal-cg="auto" ${e.cg.auto ? "checked" : ""}>
            <span>新消息自动为 [igs-img:N] 出图（消耗 LLM 与绘图调用）</span></label>
        <div class="stgal-settings-row">
            <span>CG 尺寸</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-cg="width" value="${e.cg.width}">
            <span>×</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-cg="height" value="${e.cg.height}">
        </div>
        <div class="stgal-settings-row"><span>负面词</span>
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Z(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Zr(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Te()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Z(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Ne();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Oe(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Z(e.version)} 可用 · 白名单 ${Z(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Ne();
		if (!r || !i) return;
		let s = "";
		try {
			s = new URL(n.draw.nai.endpoint).host.toLowerCase();
		} catch {
			return;
		}
		r.disabled = !0;
		try {
			let e = i.sites.filter((e) => e.host !== s);
			await je(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await De(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Z(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = y({
			...n,
			draw: n.draw
		}).draw, S(t), o();
	};
	r("channel").addEventListener("change", (e) => {
		n.draw.channel = e.target.value, s();
	});
	for (let e of ["width", "height"]) r(e).addEventListener("change", (t) => {
		n.draw[e] = Number(t.target.value), s(), t.target.value = String(n.draw[e]);
	});
	for (let e of [
		"endpoint",
		"key",
		"model"
	]) r(`nai.${e}`).addEventListener("change", (t) => {
		n.draw.nai[e] = t.target.value, s();
	});
	let c = "", l = "", u = r("test");
	u.addEventListener("click", async () => {
		let e = r("test-prompt").value.trim();
		if (!e) return;
		u.disabled = !0, a.innerHTML = "<small data-stgal-draw-state=\"running\">出图中…</small>";
		let i = Date.now();
		try {
			let r = await Le(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && de(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Z(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), De(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = y({
			...n,
			cg: n.cg
		}).cg, S(t);
	};
	d("auto").addEventListener("change", (e) => {
		n.cg.auto = e.target.checked, f();
	});
	for (let e of ["width", "height"]) d(e).addEventListener("change", (t) => {
		n.cg[e] = Number(t.target.value), f(), t.target.value = String(n.cg[e]);
	});
	d("negativePrompt").addEventListener("change", (e) => {
		n.cg.negativePrompt = e.target.value, f();
	});
}
// src/studio/cutout.ts
var Qr = {
	tolerance: 40,
	feather: !0
};
function $r(e, t, n) {
	let r = [], i = [], a = [], o = [
		[0, 0],
		[t - 4, 0],
		[0, n - 4],
		[t - 4, n - 4]
	];
	for (let [s, c] of o) for (let o = Math.max(0, c); o < Math.min(n, c + 4); o++) for (let n = Math.max(0, s); n < Math.min(t, s + 4); n++) {
		let s = (o * t + n) * 4;
		r.push(e[s]), i.push(e[s + 1]), a.push(e[s + 2]);
	}
	let s = (e) => e.sort((e, t) => e - t)[e.length >> 1] ?? 255;
	return [
		s(r),
		s(i),
		s(a)
	];
}
function ei(e, t, n, r = Qr) {
	let [i, a, o] = $r(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
		let n = t * 4, r = e[n] - i, s = e[n + 1] - a, c = e[n + 2] - o;
		return r * r + s * s + c * c;
	}, l = new Uint8Array(t * n), u = new Int32Array(t * n), d = 0, f = 0, p = (e) => {
		l[e] || (l[e] = 1, c(e) <= s && (u[f++] = e));
	};
	for (let e = 0; e < t; e++) p(e), p((n - 1) * t + e);
	for (let e = 0; e < n; e++) p(e * t), p(e * t + t - 1);
	let m = new Uint8Array(t * n);
	for (; d < f;) {
		let e = u[d++];
		m[e] = 1;
		let r = e % t, i = e / t | 0;
		r > 0 && p(e - 1), r < t - 1 && p(e + 1), i > 0 && p(e - t), i < n - 1 && p(e + t);
	}
	let h = 0;
	for (let r = 0; r < t * n; r++) m[r] && (e[r * 4 + 3] = 0, h++);
	if (r.feather) {
		let r = s * 4;
		for (let i = 0; i < t * n; i++) {
			if (m[i]) continue;
			let a = i % t, o = i / t | 0;
			if (!(a > 0 && m[i - 1] || a < t - 1 && m[i + 1] || o > 0 && m[i - t] || o < n - 1 && m[i + t])) continue;
			let s = c(i);
			s < r && (e[i * 4 + 3] = Math.round(e[i * 4 + 3] * Math.sqrt(s) / Math.sqrt(r)));
		}
	}
	return h;
}
async function ti(e, t = Qr) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return ei(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function ni(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function ri(e, n, r, i, a, o, c) {
	let l = s(n, r), u = await Ae(e, {
		prompt: l,
		negativePrompt: n.negativePrompt,
		width: n.width,
		height: n.height,
		seed: t(n.seed, i),
		baseImage: c ? {
			blob: c.blob,
			strength: c.strength,
			noise: 0
		} : void 0,
		signal: o
	});
	return {
		blob: a ? await ti(u.blob, a) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: l,
		channel: u.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var ii = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, ai = { class: "stgal-studio-head" }, oi = { class: "stgal-studio-card" }, si = { class: "stgal-studio-form" }, ci = { class: "stgal-studio-row" }, li = ["value"], ui = ["value"], di = { class: "stgal-studio-row" }, fi = { class: "stgal-studio-row stgal-studio-row-top" }, pi = { class: "stgal-studio-row" }, mi = { class: "stgal-studio-row" }, hi = ["disabled"], gi = { class: "stgal-studio-row" }, _i = ["disabled"], vi = { class: "stgal-studio-moods" }, yi = ["value"], bi = { class: "stgal-studio-actions" }, xi = ["disabled"], Si = ["disabled"], Ci = ["disabled"], wi = { "data-stgal-studio-mode": "" }, Ti = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Ei = { class: "stgal-studio-grid" }, Di = ["data-stgal-studio-cell", "data-stgal-studio-state"], Oi = { class: "stgal-studio-thumb" }, ki = ["src", "alt"], Ai = { key: 1 }, ji = {
	key: 2,
	class: "stgal-studio-error"
}, Mi = { key: 3 }, Ni = { class: "stgal-studio-cell-bar" }, Pi = { key: 0 }, Fi = ["onUpdate:modelValue"], Ii = ["disabled", "onClick"], Q = "平和", Li = /* @__PURE__ */ P({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = ht(n.host)[0] ?? "", o = n.settings.studio, s = E(o.dna[0]?.name ?? ""), c = ne(structuredClone(o.dna[0] ?? l(""))), u = E([...o.moods]), d = ne(/* @__PURE__ */ new Map()), f = E(!1), p = E(""), m = E(null), h = E(""), g = null, _ = (e) => {
			let t = d.get(e);
			return t || (t = {
				state: "idle",
				url: "",
				blob: null,
				raw: null,
				key: "",
				seed: 0,
				attempt: 0,
				keep: !0,
				error: ""
			}, d.set(e, t)), t;
		}, v = R(() => [...d].filter(([, e]) => e.state === "done" && e.keep && e.blob)), y = R(() => !f.value && !!c.name.trim() && !!c.appearance.trim());
		function b() {
			let e = C(c);
			if (!e) return;
			let t = o.dna.findIndex((t) => t.name === (s.value || e.name));
			t >= 0 ? o.dna.splice(t, 1, e) : o.dna.push(e), s.value = e.name, o.moods = [...u.value], S(n.host);
		}
		function x() {
			for (let e of d.values()) e.url && URL.revokeObjectURL(e.url);
			d.clear();
		}
		function ee(e) {
			let t = o.dna.find((t) => t.name === e);
			Object.assign(c, structuredClone(t ?? l(""))), s.value = t?.name ?? "", x();
		}
		function te() {
			c.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function T() {
			let e = await Fe(n.settings);
			m.value = e ? e.img2img : null, h.value = e?.label ?? "";
		}
		let re = R(() => m.value === null ? "没有可用的出图通道" : m.value ? `图生图差分（${h.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${h.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function ie(e) {
			let t = d.get(Q);
			return t?.state === "done" && t.raw && t.key === ni(e) ? t.raw : null;
		}
		async function ae(e, t) {
			let r = _(e);
			r.state = "running", r.error = "";
			try {
				let i = C(c);
				if (!i) throw Error("请先填写角色名");
				let a = o.cutout ? {
					tolerance: o.tolerance,
					feather: !0
				} : null, s = e !== Q && m.value ? ie(i) : null;
				if (e !== Q && m.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: o.strength
				} : void 0, u = await ri(n.settings, i, e, t, a, g?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: ni(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function O(e, t) {
			if (y.value) {
				b(), f.value = !0, p.value = "", g = new AbortController();
				try {
					await T();
					for (let n of e) if (g.signal.aborted || (await ae(n, t(n)), n === Q && m.value && _(n).state !== "done")) break;
				} finally {
					f.value = !1, g = null;
				}
			}
		}
		let se = () => O([Q], () => 0);
		function ce() {
			let e = C(c), t = u.value.filter((e) => e !== Q && _(e).state !== "done");
			return O(!e || !ie(e) || u.value.includes(Q) && _(Q).state !== "done" ? [Q, ...t] : t, () => 0);
		}
		async function le(e) {
			await O([e], () => _(e).attempt + 1), e === Q && m.value && [...d].some(([e, t]) => e !== Q && t.state === "done") && (p.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ue = () => g?.abort();
		async function de() {
			if (!f.value && a && v.value.length) {
				b(), f.value = !0;
				try {
					let e = v.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await oe(a, c.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: a } })), p.value = `已写入「${a}」图包：${c.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					p.value = `写入失败：${e?.message ?? e}`;
				} finally {
					f.value = !1;
				}
			}
		}
		return V(u, () => {
			o.moods = [...u.value], S(n.host);
		}), ge(() => void T()), _e(() => {
			g?.abort(), x();
		}), (t, n) => (M(), z("div", ii, [
			F("header", ai, [
				n[15] ||= F("b", null, "立绘工坊", -1),
				F("span", oi, "写入角色卡：" + D(w(a) || "（未打开角色聊天）"), 1),
				F("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			F("section", si, [
				F("div", ci, [n[17] ||= F("label", null, "已存角色", -1), F("select", {
					value: s.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => ee(e.target.value)
				}, [n[16] ||= F("option", { value: "" }, "（新角色）", -1), (M(!0), z(B, null, H(w(o).dna, (e) => (M(), z("option", {
					key: e.name,
					value: e.name
				}, D(e.name), 9, ui))), 128))], 40, li)]),
				F("div", di, [n[18] ||= F("label", null, "角色名", -1), j(F("input", {
					"onUpdate:modelValue": n[2] ||= (e) => c.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[A, c.name]])]),
				F("div", fi, [n[19] ||= F("label", null, "外观标签", -1), j(F("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => c.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[A, c.appearance]])]),
				F("div", pi, [n[20] ||= F("label", null, "负面词", -1), j(F("input", {
					"onUpdate:modelValue": n[4] ||= (e) => c.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[A, c.negativePrompt]])]),
				F("div", mi, [
					n[21] ||= F("label", null, "尺寸", -1),
					j(F("input", {
						"onUpdate:modelValue": n[5] ||= (e) => c.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						A,
						c.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= F("span", null, "×", -1),
					j(F("input", {
						"onUpdate:modelValue": n[6] ||= (e) => c.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						A,
						c.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= F("label", null, "种子", -1),
					j(F("input", {
						"onUpdate:modelValue": n[7] ||= (e) => c.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						A,
						c.seed,
						void 0,
						{ number: !0 }
					]]),
					F("button", {
						type: "button",
						title: "换一个种子",
						disabled: f.value,
						onClick: te
					}, "🎲", 8, hi)
				]),
				F("div", gi, [
					F("label", null, [j(F("input", {
						"onUpdate:modelValue": n[8] ||= (e) => w(o).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => w(S)(e.host)
					}, null, 544), [[pe, w(o).cutout]]), n[24] ||= I(" 抠除纯色背景", -1)]),
					n[25] ||= F("label", null, "容差", -1),
					j(F("input", {
						"onUpdate:modelValue": n[10] ||= (e) => w(o).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => w(S)(e.host)
					}, null, 544), [[
						A,
						w(o).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= F("label", null, "差分强度", -1),
					j(F("input", {
						"onUpdate:modelValue": n[12] ||= (e) => w(o).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: m.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => w(S)(e.host)
					}, null, 40, _i), [[
						A,
						w(o).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				F("div", vi, [(M(!0), z(B, null, H(w(i), (e) => (M(), z("label", { key: e }, [j(F("input", {
					"onUpdate:modelValue": n[14] ||= (e) => u.value = e,
					type: "checkbox",
					value: e
				}, null, 8, yi), [[pe, u.value]]), I(" " + D(e), 1)]))), 128))]),
				F("div", bi, [
					F("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "base",
						onClick: se
					}, "试画底图（平和）", 8, xi),
					F("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "all",
						onClick: ce
					}, "批量生成所选表情", 8, Si),
					f.value ? (M(), z("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ue
					}, "停止")) : L("", !0),
					F("button", {
						type: "button",
						disabled: f.value || !w(a) || !v.value.length,
						"data-stgal-studio-action": "commit",
						onClick: de
					}, " 写入图包（" + D(v.value.length) + "） ", 9, Ci)
				]),
				F("small", wi, D(re.value), 1),
				p.value ? (M(), z("div", Ti, D(p.value), 1)) : L("", !0)
			]),
			F("section", Ei, [(M(!0), z(B, null, H(u.value, (e) => (M(), z("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": _(e).state
			}, [F("div", Oi, [_(e).url ? (M(), z("img", {
				key: 0,
				src: _(e).url,
				alt: e
			}, null, 8, ki)) : _(e).state === "running" ? (M(), z("span", Ai, "出图中…")) : _(e).state === "error" ? (M(), z("span", ji, D(_(e).error), 1)) : (M(), z("span", Mi, "未生成"))]), F("div", Ni, [
				F("b", null, D(e), 1),
				_(e).state === "done" ? (M(), z("label", Pi, [j(F("input", {
					"onUpdate:modelValue": (t) => _(e).keep = t,
					type: "checkbox"
				}, null, 8, Fi), [[pe, _(e).keep]]), n[27] ||= I(" 保留", -1)])) : L("", !0),
				F("button", {
					type: "button",
					disabled: !y.value,
					title: "换种子重画这一张",
					onClick: (t) => le(e)
				}, "↻", 8, Ii)
			])], 8, Di))), 128))])
		]));
	}
}), Ri = "stgal-studio-root", $ = null;
function zi(e, t) {
	if ($) return;
	let n = document.createElement("div");
	n.id = Ri, n.className = "stgal-studio-overlay", document.body.appendChild(n), $ = me(Li, {
		host: e,
		settings: t,
		onClose: Bi
	}), $.mount(n);
}
function Bi() {
	$?.unmount(), $ = null, document.getElementById(Ri)?.remove();
}
// src/ui/settings-panel.ts
var Vi = "stgal-settings-panel";
function Hi(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ui(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Wi(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Gi(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Vi)) return;
	let i = document.createElement("div");
	i.id = Vi, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="enabled" ${t.enabled ? "checked" : ""}>
                    <span><b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="qr" ${t.entry.qr ? "checked" : ""}>
                    <span>在快速回复（QR）栏显示 ST-Gal 按钮</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="wand" ${t.entry.wand ? "checked" : ""}>
                    <span>在魔法棒菜单显示入口</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="prompt" ${t.prompt.enabled ? "checked" : ""}>
                    <span>向模型注入演出标签说明与图包素材清单</span>
                </label>
                <div class="stgal-settings-row">
                    <span>注入深度</span>
                    <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${t.prompt.depth}">
                </div>
                <hr>
                <div data-stgal="theme">${qt(t)}</div>
                <hr>
                <div data-stgal="draw">${Xr(t)}</div>
                <hr>
                <b>角色图包（igs-character-card）</b>
                <div class="stgal-pack-list" data-stgal="packs"><small>读取中…</small></div>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="import">导入图包 .zip</button>
                    <button type="button" class="menu_button" data-stgal="studio">立绘工坊</button>
                    <button type="button" class="menu_button" data-stgal="open">打开演出</button>
                </div>
                <input type="file" accept=".zip,application/zip" data-stgal="file" hidden>
                <hr>
                <b>可选模块</b>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-state" ${t.modules.state === !0 ? "checked" : ""}>
                    <span>角色状态：好感、服装、心情按聊天记录并注入给模型</span>
                </label>
                <div data-stgal="state-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-hud" ${t.modules.hud === !0 ? "checked" : ""}>
                    <span>状态栏：演出上方显示地点、时间、天气；开启角色状态后再显示在场角色的好感与心情（重新打开演出后生效）</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-gallery" ${t.modules.gallery === !0 ? "checked" : ""}>
                    <span>CG 图库：按楼层浏览本聊天的 CG，切换历史版本、删除、导出 ZIP、清理过期图片</span>
                </label>
                <div data-stgal="gallery-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-items" ${t.modules.items === !0 ? "checked" : ""}>
                    <span>物品：[igs-item:名称|数量|说明] 在演出里显示获得卡片，记录本聊天获得的物品；卡片上可画物品图（重新打开演出后生效）</span>
                </label>
                <div data-stgal="items-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-bgm" ${t.modules.bgm === !0 ? "checked" : ""}>
                    <span>场景 BGM：导入自己的曲目，演出时按场景自动选曲，正文 [igs-bgm:曲名] 可指定（重新打开演出后生效）</span>
                </label>
                <div data-stgal="bgm-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-profile" ${t.modules.profile === !0 ? "checked" : ""}>
                    <span>资料页：日记（按场景时间汇总）、人物关系、去过的地点，只读</span>
                </label>
                <div data-stgal="profile-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-live2d" ${t.modules.live2d === !0 ? "checked" : ""}>
                    <span>Live2D 立绘：导入本地 Cubism 3+ 模型 zip，绑定到角色，ADV 演出里最近说话的角色按表情播放表情/动作；运行库从 CDN 加载，失败时退回静态立绘（重新打开演出后生效）</span>
                </label>
                <div data-stgal="live2d-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-stats" ${t.modules.stats === !0 ? "checked" : ""}>
                    <span>数值与背包：体力、压力等数值条和金钱由 [igs-stat] / [igs-money] 按档位结算，余额不够不扣；开启「物品」后可在背包里使用或丢弃物品</span>
                </label>
                <div data-stgal="stats-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-shop" ${t.modules.shop === !0 ? "checked" : ""}>
                    <span>随身系统：[igs-points] 获得积分，在「数值与背包」面板里用积分购买商品、抽奖（可保底）、兑换金钱（需先开启数值与背包）</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-challenge" ${t.modules.challenge === !0 ? "checked" : ""}>
                    <span>日常挑战：[igs-challenge:事件|领域|难度] 在演出里显示「应战」，打一场小型卡牌战斗；结果填进输入框，随下一条消息告诉 AI（开启数值与背包时同时结算压力、体力）</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-mahjong" ${t.modules.mahjong === !0 ? "checked" : ""}>
                    <span>立直麻将：[igs-mahjong:对手A|对手B|对手C] 在演出里显示「开局」，和三家本地 AI 打一场东风战（AI 来自 kobalab 的 majiang-ai，不消耗对话模型）；终局结果填进输入框，随下一条消息告诉 AI</span>
                </label>
                <hr>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="export-settings">导出设置</button>
                    <button type="button" class="menu_button" data-stgal="import-settings">导入设置</button>
                </div>
                <input type="file" accept=".json,application/json" data-stgal="settings-file" hidden>
                <small class="stgal-settings-version">v0.1.0 · ${e.kind === "tauritavern" ? "TauriTavern" : "SillyTavern"}</small>
            </div>
        </div>
    `;
	let a = (e) => i.querySelector(`[data-stgal="${e}"]`);
	a("enabled").addEventListener("change", (n) => {
		Lr(e, t, n.target.checked);
	}), Ir((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, S(e), Yr(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, et(t), S(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, S(e), q(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), S(e), q(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, S(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, S(e), W({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, S(e), Je.value?.refresh();
	}), a("mod-live2d").addEventListener("change", (n) => {
		t.modules.live2d = n.target.checked, S(e), W({
			host: e,
			settings: t
		});
	}), a("mod-challenge").addEventListener("change", (n) => {
		t.modules.challenge = n.target.checked, S(e), W({
			host: e,
			settings: t
		});
	}), a("mod-mahjong").addEventListener("change", (n) => {
		t.modules.mahjong = n.target.checked, S(e), W({
			host: e,
			settings: t
		});
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, S(e), W({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, S(e), W({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, S(e), W({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, S(e), W({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, S(e), W({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => zi(e, t)), Yt(a("theme"), e, t), Zr(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
		let e = new Blob([JSON.stringify({
			format: "st-gal-settings",
			settings: t
		}, null, 2)], { type: "application/json" }), n = document.createElement("a");
		n.href = URL.createObjectURL(e), n.download = "st-gal-settings.json", n.click(), setTimeout(() => URL.revokeObjectURL(n.href), 1e3);
	});
	let o = a("settings-file");
	a("import-settings").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let r = o.files?.[0];
		if (o.value = "", r) try {
			let a = JSON.parse(await r.text());
			if (a?.format !== "st-gal-settings") throw Error("不是 ST-GaL 设置文件");
			qi(e, t, a.settings), Wi("success", "设置已导入。"), i.remove(), Gi(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			Wi("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				Wi("success", `已导入角色卡「${await Ji(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Wi("error", `导入失败：${e.message}`);
			}
			await l(), q(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await ue(i), await l(), q(e, t));
	});
	async function l() {
		try {
			let e = await se();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Hi(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Ui(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Hi(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${Hi(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), Ki && window.removeEventListener("stgal:packs-changed", Ki), Ki = () => {
		l(), q(e, t);
	}, window.addEventListener("stgal:packs-changed", Ki);
}
var Ki = null;
function qi(e, t, n) {
	Object.assign(t, y(n)), S(e), a(t.theme), et(t), q(e, t);
}
async function Ji(e) {
	let t = st(new Uint8Array(await e.arrayBuffer()));
	return await ce(t), t.characterName;
}
// src/cg/auto.ts
var Yi = !1;
async function Xi(e, t) {
	if (Yi) return 0;
	Yi = !0;
	let n = 0;
	try {
		let r = (await Se(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = Dt(r.map((e) => Ce(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Ie(e, o)) try {
				await ke(e, t, o, It(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Yi = !1;
	}
	return n;
}
function Zi(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Xi(e, t);
	});
}
// src/main.ts
async function Qi() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = Ye();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = te(t);
	e(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), a(n.theme), Ee(t, n);
	let r = {
		openReader: () => {
			n.enabled && Nr(t, n);
		},
		closeReader: () => Pr()
	};
	$e(t, n, r), Jr(t, n, r), Gi(t, n, r), Tt(t, n), Zi(t, n), Ze(), await W({
		host: t,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function $i() {
	Qi();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, $i) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", $i, { once: !0 }) : $i();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
