import { B as e, G as t, H as n, I as r, J as i, K as a, L as o, Q as s, R as c, U as l, W as u, X as d, Y as f, Z as p, a as m, c as h, i as g, n as _, o as v, q as y, r as b, s as x, t as S, z as C } from "./modules/settings.js";
import { T as w, et as T, m as E, p as ee, rt as D, tt as O, v as k } from "./modules/reactivity.esm-bundler.js";
import { o as te } from "./modules/nai.js";
import { _ as ne, c as re, d as ie, h as ae, o as oe, r as se, t as ce } from "./modules/store.js";
import { i as le, n as ue, o as A, r as j, t as de } from "./modules/runtime-dom.esm-bundler.js";
import { S as M, _ as N, a as P, b as fe, d as F, g as pe, h as me, i as I, l as L, m as he, o as R, p as ge, r as z, s as B, t as V, u as _e, v as ve, x as H, y as U } from "./modules/runtime-core.esm-bundler.js";
import { t as ye } from "./modules/chat.js";
import { r as be } from "./modules/directive-tags.js";
import { a as xe, c as Se, d as Ce, f as we, h as Te, i as Ee, l as De, m as Oe, n as ke, p as Ae, r as je, s as Me, t as Ne, u as Pe } from "./modules/service.js";
import { r as Fe } from "./modules/character-hook.js";
import { t as Ie } from "./modules/events.js";
import { t as Le } from "./modules/bgm-hook.js";
import { n as Re, t as ze } from "./modules/item-hook.js";
import { n as Be, t as Ve } from "./modules/challenge-hook.js";
import { n as He, t as Ue } from "./modules/mahjong-hook.js";
import { t as We } from "./modules/live2d-hook.js";
import { t as Ge } from "./modules/stats-hook.js";
// src/host/context.ts
function Ke() {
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
var qe = /* @__PURE__ */ new Map();
function W(e, t) {
	qe.has(e) || qe.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function G(e) {
	for (let t of qe.values()) {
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
function Je() {
	W("hello", () => import("./modules/hello.js")), W("state", () => import("./modules/state.js")), W("gallery", () => import("./modules/gallery.js")), W("items", () => import("./modules/items.js")), W("bgm", () => import("./modules/bgm.js")), W("profile", () => import("./modules/profile.js")), W("stats", () => import("./modules/stats.js")), W("live2d", () => import("./modules/live2d.js")), W("challenge", () => import("./modules/challenge.js")), W("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var Ye = "stgal-wand-entry";
function Xe(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Ye)) return;
	let i = document.createElement("div");
	i.id = Ye, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Ze(t);
}
function Ze(e) {
	let t = document.getElementById(Ye);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Qe = "igs-character-card", K = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function $e(e) {
	let t = K(e), n = {};
	for (let [e, r] of Object.entries(K(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(K(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(K(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(K(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(K(n))) {
			let n = {};
			for (let [e, t] of Object.entries(K(K(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(K(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function et(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var tt = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function nt(e, t) {
	let n = [];
	for (let r of Object.values(K(e))) {
		let e = K(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = K(e.files), o = null;
		for (let n of tt) {
			let r = K(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = et(e[n]);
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
function rt(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Qe} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: $e(n.library),
		images: nt(n.images, i),
		moodGroups: u(n.moodGroups),
		timeGroups: u(n.timeGroups),
		weatherGroups: u(n.weatherGroups),
		spriteLayouts: K(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function it(e) {
	return rt(te(e));
}
function at(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function ot(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function st(e, n, r, i) {
	if (!e) return null;
	let a = String(n ?? "").trim();
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "exact"
	};
	let o = t(a, r);
	if (o && e[o]) return {
		ref: e[o],
		slot: o,
		quality: "group"
	};
	for (let t of l(o)) if (e[t]) return {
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
function ct(e, t, n, r, i = "") {
	let a = ot(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = st(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = st(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function lt(e, n, r) {
	let i = String(n ?? "").trim();
	if (!i || !e) return null;
	if (e[i] != null) return i;
	let a = t(i, r.length ? r : [{
		label: i,
		words: []
	}]);
	return a && e[a] != null ? a : null;
}
function ut(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function dt(e, t, n) {
	let r = ut(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = lt(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = lt(r.weathers, n.weather, t.weatherGroups);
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
function ft(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function pt() {
	let e = E([]), t = E(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	function a() {
		let t = [], r = [], i = [];
		for (let a of e.value) t = n(t, a.moodGroups), r = n(r, a.timeGroups), i = n(i, a.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: r,
			weatherGroups: i
		};
	}
	async function o(t) {
		let n = [];
		for (let e of t) {
			let t = await re(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, n) {
		t.value;
		let a = at(n);
		if (!a) return {
			url: n,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = r.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), oe(e.characterName, a).then((e) => {
			e && r.set(o, URL.createObjectURL(e)), i.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t) {
		for (let n of e.value) {
			let e = ot(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t, n, r = "") {
		let i = a();
		for (let a of e.value) {
			let e = ct(a.library, i, t, n, r);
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
			let e = dt(r.library, n, t);
			if (e.ref) return s(r, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function d() {
		for (let e of r.values()) URL.revokeObjectURL(e);
		r.clear();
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
var mt = "ST-GaL", ht = 1, gt = 0, _t = 40, vt = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function q(e) {
	return e.length > _t ? `${e.slice(0, _t).join("、")}等` : e.join("、");
}
function yt(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${q(o)}）`), i.length && (s += `：表情 ${q(i)}`), a.length && (s += `；服装 ${q(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${q(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${q(n)}`), r.join("\n");
}
function bt(e) {
	let t = yt(e);
	return t ? `${vt}\n${t}` : vt;
}
function xt(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? bt(n) : "";
	r.setExtensionPrompt(mt, i, ht, t.prompt.depth, !1, gt);
}
// src/prompt/sync.ts
async function J(e, t) {
	let n = [];
	for (let t of ft(e)) try {
		let e = await re(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	xt(e, t, n);
}
function St(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void J(e, t)), J(e, t);
}
// src/stage/script.ts
var Ct = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function wt(e) {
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
function Tt(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function Et(e, t) {
	let n = { ...Ct }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Dt(n, r));
	}
	return n;
}
function Dt(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Ot(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && Tt(t)) return n;
	}
	return -1;
}
function kt(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && Tt(t)) return n;
	}
	return -1;
}
function At(e) {
	return kt(e, e.length);
}
// src/stage/slots.ts
function jt(e, t) {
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
function Mt(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Nt(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Mt(n)) : n.index > t && a.push(Mt(n)) : n.floor === r - 1 && n.index < t && i.push(Mt(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: Et(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/ui/reader-store.ts
var Pt = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Ft(e) {
	return !e || !Pt.has(e.kind);
}
function It(e, t) {
	let n = k([]), r = E(-1), i = E(t.layout), a = E(!0), o = pt(), s = k(/* @__PURE__ */ new Map()), c = E(0), l = z(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = z(() => Et(n.value, r.value)), d = z(() => Ot(n.value, r.value) < 0), f = z(() => kt(n.value, r.value) < 0), p = z(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), m = z(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return jt(e).slots;
	}), h = z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || Fe(r.character)
			});
		}
		return e;
	});
	function g(e) {
		if (!e) return null;
		let t = h.value.get(e);
		return o.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let _ = z(() => o.background(u.value).url);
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
		let r = Ne(e, n);
		return {
			target: n,
			url: r ? ke(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: je.get(xe(n)) ?? null
		};
	}
	async function x(r) {
		let i = v(r);
		if (i) try {
			await Ee(e, t, i, Nt(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function S() {
		let e = Ot(n.value, r.value);
		e >= 0 && (r.value = e), a.value = Ot(n.value, r.value) < 0;
	}
	function C() {
		let e = kt(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function w() {
		r.value = At(n.value), a.value = !0;
	}
	function T(n) {
		i.value = n, t.layout = n, b(e);
	}
	async function ee() {
		await o.load(ft(e));
		let t = await ye(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => {
			let t = be(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = o.canonicalName(e.character));
			return t;
		});
		n.value = wt(i), (a.value || r.value >= n.value.length) && (r.value = At(n.value));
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
		generateCgAt: x,
		next: S,
		prev: C,
		jumpToEnd: w,
		setLayout: T,
		refresh: ee
	};
}
// src/ui/toolbar/icons.ts
var Y = Object.freeze({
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
}), Lt = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>"
}), X = (e) => () => e, Z = (e) => () => e, Rt = [
	{
		id: "prev",
		title: X("上一页"),
		icon: Z(Y.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: X("下一页"),
		icon: Z(Y.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ store: e }) => e.next()
	},
	{
		id: "last-page",
		title: X("跳到最新"),
		icon: Z(Y.lastPage),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ store: e }) => e.jumpToEnd()
	},
	{
		id: "cg-gallery",
		title: X("CG 图库"),
		icon: Z(Lt.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? Lt.hideOn : Y.hide,
		available: ({ hasDialog: e }) => e.value,
		pressed: ({ dialogHidden: e }) => e.value,
		run: ({ dialogHidden: e }) => {
			e.value = !e.value;
		}
	},
	{
		id: "layout",
		kind: "layout",
		title: X("演出布局"),
		icon: X("")
	},
	{
		id: "skin",
		kind: "skin",
		title: X("对话框皮肤"),
		icon: Z(Lt.skin)
	},
	{
		id: "profile",
		title: X("人物资料"),
		icon: Z(Lt.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	}
];
for (let e of Rt) if (!g.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var zt = new Map(Rt.map((e) => [e.id, e]));
function Bt(e, t) {
	let n = zt.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Vt = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Ht(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ut(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${f.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Ht(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Ht(d(t.skin).desc)}</div>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Ht(t.customCss)}</textarea>
        </details>
    `;
}
function Wt(e, t, n) {
	t.theme = i({
		...t.theme,
		...n
	}), y(t.theme), b(e);
}
function Gt(e, t, n) {
	let r = (e) => Wt(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", d(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
	}), o("skinScale", (e) => `${Math.round(e.skinScale * 100)}%`), o("fontScale", (e) => `${Math.round(e.fontScale * 100)}%`), o("spriteHeight", (e) => `${e.spriteHeight}%`);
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
	let c = null;
	i("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		c && clearTimeout(c), c = setTimeout(() => r({ customCss: t }), 300);
	});
}
// src/ui/toolbar/ToolbarItem.vue?vue&type=script&setup=true&lang.ts
var Kt = [
	"id",
	"aria-label",
	"data-act"
], qt = [
	"title",
	"aria-pressed",
	"data-stgal-layout",
	"onClick"
], Jt = [
	"id",
	"title",
	"data-act"
], Yt = ["innerHTML"], Xt = ["aria-label", "value"], Zt = ["value", "title"], Qt = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], $t = /* @__PURE__ */ F({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = z(() => zt.get(t.id)), r = z(() => n.value.title(t.ctx)), i = z(() => n.value.pressed?.(t.ctx)), o = z(() => n.value.disabled?.(t.ctx) ?? !1), s = [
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
		function c(e) {
			let { host: n, settings: r } = t.ctx;
			Wt(n, r, { skin: e.target.value });
		}
		return (t, l) => n.value.kind === "layout" ? (N(), B("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: T(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(N(), B(V, null, U(s, (t) => I("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, D(t.label), 9, qt)), 64))], 10, Kt)) : n.value.kind === "skin" ? (N(), B("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: T(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [I("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, Yt), I("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: w(a),
			onChange: c,
			onKeydown: l[0] ||= A(() => {}, ["stop"])
		}, [(N(!0), B(V, null, U(w(f), (e) => (N(), B("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, D(e.name), 9, Zt))), 128))], 40, Xt)], 10, Jt)) : (N(), B("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: T(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: o.value,
			onClick: l[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, Qt));
	}
}), en = ["data-stgal-cg-slot", "data-stgal-cg-state"], tn = ["src", "title"], nn = {
	key: 1,
	class: "stgal-cg-status"
}, rn = /* @__PURE__ */ F({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = E(""), r = z(() => t.store.cgView(t.step)), i = z(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = z(() => {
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
		return (t, n) => (N(), B("div", {
			class: T(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (N(), B("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, tn)) : R("", !0), i.value === "done" ? e.variant === "stage" ? (N(), B("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: A(o, ["stop"])
		}, "↻")) : R("", !0) : (N(), B("div", nn, [I("span", null, D(a.value), 1), i.value === "empty" || i.value === "error" ? (N(), B("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: A(o, ["stop"])
		}, D(i.value === "error" ? "重试" : "生成插图"), 1)) : R("", !0)]))], 10, en));
	}
}), an = ["data-stgal-item"], on = { class: "stgal-item-icon" }, sn = ["src"], cn = { key: 1 }, ln = { class: "stgal-item-info" }, un = { class: "stgal-item-title" }, dn = { key: 0 }, fn = {
	key: 0,
	class: "stgal-item-note"
}, pn = ["disabled"], mn = {
	key: 2,
	class: "stgal-item-error"
}, hn = /* @__PURE__ */ F({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = E(!1), r = E(""), i = z(() => (Re.value, ze.value?.url(t.item.name) ?? null)), a = z(() => !!ze.value && !Re.value[t.item.name]);
		async function o() {
			if (ze.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await ze.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (N(), B("div", {
			class: T(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [I("div", on, [i.value ? (N(), B("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, sn)) : (N(), B("span", cn, "🎁"))]), I("div", ln, [
			I("div", un, [
				s[0] ||= L("获得 ", -1),
				I("b", null, D(e.item.name), 1),
				s[1] ||= L(),
				e.item.count > 1 ? (N(), B("span", dn, "×" + D(e.item.count), 1)) : R("", !0)
			]),
			e.item.note ? (N(), B("div", fn, D(e.item.note), 1)) : R("", !0),
			a.value ? (N(), B("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: A(o, ["stop"])
			}, D(n.value ? "正在画…" : "画物品图"), 9, pn)) : R("", !0),
			r.value ? (N(), B("div", mn, "出图失败：" + D(r.value), 1)) : R("", !0)
		])], 10, an));
	}
}), gn = ["data-stgal-challenge", "data-phase"], _n = { class: "stgal-challenge-info" }, vn = { class: "stgal-challenge-title" }, yn = { class: "stgal-challenge-meta" }, bn = { key: 0 }, xn = { key: 1 }, Sn = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Cn = {
	key: 1,
	class: "stgal-challenge-outcome"
}, wn = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Tn = /* @__PURE__ */ F({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (Be.value, Ve.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Ve.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (N(), B("div", {
			class: T(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= I("div", { class: "stgal-challenge-icon" }, "⚔", -1), I("div", _n, [
			I("div", vn, [r[0] ||= L("挑战 ", -1), I("b", null, D(e.challenge.event), 1)]),
			I("div", yn, [e.challenge.domain ? (N(), B("span", bn, D(e.challenge.domain), 1)) : R("", !0), e.challenge.difficulty ? (N(), B("span", xn, "难度：" + D(e.challenge.difficulty), 1)) : R("", !0)]),
			n.value?.phase === "settled" ? (N(), B("div", Sn, "结果：" + D(n.value.outcome), 1)) : n.value?.phase === "pending" ? (N(), B("div", Cn, "已打完（" + D(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (N(), B("div", wn, "扩展更新后这局无法继续，只能重打")) : R("", !0),
			i.value ? (N(), B("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: A(a, ["stop"])
			}, D(i.value), 1)) : R("", !0)
		])], 10, gn));
	}
}), En = ["data-phase"], Dn = { class: "stgal-challenge-info" }, On = { class: "stgal-challenge-meta" }, kn = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, An = {
	key: 1,
	class: "stgal-challenge-outcome"
}, jn = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Mn = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Nn = /* @__PURE__ */ F({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (He.value, Ue.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = z(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Ue.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (N(), B("div", {
			class: T(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= I("div", { class: "stgal-challenge-icon" }, "🀄", -1), I("div", Dn, [
			r[0] ||= I("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			I("div", On, [I("span", null, "对手：" + D(a.value), 1)]),
			n.value?.phase === "settled" ? (N(), B("div", kn, "结果：" + D(n.value.note), 1)) : n.value?.phase === "pending" ? (N(), B("div", An, "已打完（" + D(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (N(), B("div", jn, D(n.value.note), 1)) : n.value?.phase === "stale" ? (N(), B("div", Mn, "扩展更新后这局无法继续，只能重开")) : R("", !0),
			i.value ? (N(), B("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: A(o, ["stop"])
			}, D(i.value), 1)) : R("", !0)
		])], 10, En));
	}
});
// src/modules/live2d/frame.ts
function Pn(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Fn.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Fn(e) {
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
var In = ["srcdoc", "data-stgal-live2d-ready"], Ln = 45e3, Rn = /* @__PURE__ */ F({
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
		let n = e, r = t, i = E(null), a = E(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = Pn(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return pe(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Ln), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), H(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), me(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (N(), B("iframe", {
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
		}, null, 10, In));
	}
});
// src/skins/slice-scale.ts
function zn(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Bn(e) {
	let t = () => zn(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var Vn = {
	key: 1,
	class: "stgal-adv-scene"
}, Hn = { class: "stgal-adv-cast" }, Un = ["data-stgal-actor"], Wn = ["src", "alt"], Gn = { key: 2 }, Kn = {
	key: 6,
	class: "igs-dialog-layer"
}, qn = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Jn = {
	key: 0,
	class: "igs-speaker"
}, Yn = ["data-igs-wait"], Xn = ["data-igs-align"], Zn = /* @__PURE__ */ F({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = ge(Vt), r = n.ctx.dialogHidden, i = z(() => n.placement.value.dialog), o = z(() => n.align.value === "auto" ? void 0 : n.align.value);
		function s() {
			r.value ? r.value = !1 : t.store.next();
		}
		let c = z(() => t.store.current.value), l = z(() => t.store.slots.value), u = z(() => t.store.scene.value), d = z(() => {
			let e = c.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), f = z(() => {
			let e = c.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}), p = z(() => a.value), m = E(null);
		H([m, p], ([e], t, n) => {
			e && n(Bn(e).stop);
		}, { flush: "post" });
		let h = z(() => {
			let e = c.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : l.value.left === t.character ? "left" : l.value.right === t.character ? "right" : null;
		});
		function g() {
			let e = u.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let _ = E(/* @__PURE__ */ new Set()), v = E(null), y = z(() => {
			let e = c.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (v.value = e.character), v.value;
		});
		function b(e) {
			let n = We.value;
			if (!n || !e || e !== y.value || _.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function x(e, t) {
			_.value = /* @__PURE__ */ new Set([..._.value, e]), We.value?.markFailed(e, t);
		}
		return (t, a) => (N(), B("div", {
			class: "stgal-adv",
			onClick: s
		}, [
			e.store.backgroundUrl.value ? (N(), B("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: O({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : R("", !0),
			g() ? (N(), B("div", Vn, D(g()), 1)) : R("", !0),
			I("div", Hn, [(N(), B(V, null, U(["left", "right"], (t) => (N(), B(V, { key: t }, [l.value[t] ? (N(), B("div", {
				key: 0,
				class: T(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": h.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(l.value[t])
				}]]),
				"data-stgal-actor": l.value[t]
			}, [b(l.value[t]) ? (N(), P(Rn, {
				key: b(l.value[t]).binding.modelId,
				binding: b(l.value[t]).binding,
				action: b(l.value[t]).action,
				runtime: b(l.value[t]).provider.runtime(),
				load: b(l.value[t]).provider.load,
				onFail: (e) => x(l.value[t], e)
			}, null, 8, [
				"binding",
				"action",
				"runtime",
				"load",
				"onFail"
			])) : e.store.spriteUrl(l.value[t]) ? (N(), B("img", {
				key: 1,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(l.value[t]),
				alt: l.value[t],
				draggable: "false"
			}, null, 8, Wn)) : (N(), B("span", Gn, D(l.value[t]), 1))], 10, Un)) : R("", !0)], 64))), 64))]),
			c.value?.event.kind === "image" ? (N(), P(rn, {
				key: 2,
				store: e.store,
				step: c.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : c.value?.event.kind === "item" ? (N(), P(hn, {
				key: c.value.index,
				item: c.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : c.value?.event.kind === "challenge" ? (N(), P(Tn, {
				key: c.value.index,
				challenge: c.value.event,
				floor: c.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : c.value?.event.kind === "mahjong" ? (N(), P(Nn, {
				key: c.value.index,
				mahjong: c.value.event,
				floor: c.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : R("", !0),
			w(Ft)(c.value?.event) && !w(r) ? (N(), B("div", Kn, [a[2] ||= I("div", { class: "igs-dialog-gradient-veil" }, null, -1), I("div", {
				ref_key: "dialogEl",
				ref: m,
				class: "igs-dialog",
				"data-igs-dialog-skin": p.value,
				"data-igs-has-speaker": d.value ? "1" : void 0,
				"data-igs-kind": c.value?.event.kind === "say" || c.value?.event.kind === "thought" || c.value?.event.kind === "narration" ? c.value.event.kind : void 0
			}, [
				d.value ? (N(), B("div", Jn, D(d.value), 1)) : R("", !0),
				I("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : ""
				}, D(f.value), 9, Yn),
				a[1] ||= I("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (N(), B("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": o.value,
					onClick: a[0] ||= A(() => {}, ["stop"])
				}, [(N(!0), B(V, null, U(i.value, (e) => (N(), P($t, {
					id: e.id,
					key: e.id,
					ctx: w(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Xn)) : R("", !0)
			], 8, qn)])) : R("", !0)
		]));
	}
}), Qn = { class: "stgal-nvl-side stgal-nvl-side-left" }, $n = ["data-stgal-actor"], er = ["src", "alt"], tr = { key: 1 }, nr = {
	key: 0,
	class: "stgal-nvl-name"
}, rr = {
	key: 5,
	class: "stgal-nvl-text"
}, ir = { class: "stgal-nvl-side stgal-nvl-side-right" }, ar = ["data-stgal-actor"], or = ["src", "alt"], sr = { key: 1 }, cr = /* @__PURE__ */ F({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.slots.value), r = z(() => t.store.visibleHistory.value), i = z(() => t.store.current.value), a = z(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = E(null);
		H(() => t.store.cursor.value, async () => {
			await he(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (N(), B("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (N(), B("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: O({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : R("", !0),
			I("div", Qn, [n.value.left ? (N(), B("div", {
				key: 0,
				class: T(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (N(), B("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, er)) : (N(), B("span", tr, D(n.value.left), 1))], 10, $n)) : R("", !0)]),
			I("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(N(!0), B(V, null, U(r.value, (t) => (N(), B("div", {
				key: t.index,
				class: T(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (N(), B("span", nr, D(s(t)), 1)) : R("", !0), t.event.kind === "image" ? (N(), P(rn, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (N(), P(hn, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (N(), P(Tn, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (N(), P(Nn, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (N(), B("span", rr, D(c(t)), 1))], 2))), 128))], 512),
			I("div", ir, [n.value.right ? (N(), B("div", {
				key: 0,
				class: T(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (N(), B("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, or)) : (N(), B("span", sr, D(n.value.right), 1))], 10, ar)) : R("", !0)])
		]));
	}
}), lr = { class: "stgal-log" }, ur = ["onClick"], dr = {
	key: 0,
	class: "stgal-log-name"
}, fr = {
	key: 5,
	class: "stgal-log-text"
}, pr = /* @__PURE__ */ F({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.steps.value.filter(Tt));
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
		return (t, o) => (N(), B("div", lr, [(N(!0), B(V, null, U(n.value, (t) => (N(), B("div", {
			key: t.index,
			class: T(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (N(), B("span", dr, D(r(t)), 1)) : R("", !0), t.event.kind === "image" ? (N(), P(rn, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (N(), P(hn, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (N(), P(Tn, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (N(), P(Nn, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (N(), B("span", fr, D(i(t)), 1))], 10, ur))), 128))]));
	}
}), mr = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, hr = ["data-igs-dialog-skin", "data-igs-dread"], gr = { class: "stgal-stage-bar" }, _r = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, vr = { id: "igs-bar-btns" }, yr = { id: "igs-bar-pinned" }, br = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], xr = ["innerHTML"], Sr = { class: "stgal-stage-body" }, Cr = {
	key: 1,
	class: "stgal-empty"
}, wr = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Tr = ["data-igs-dialog-skin"], Er = /* @__PURE__ */ F({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = It(n.host, n.settings), o = _e(() => import("./modules/HudBar.js")), c = n.settings.modules.hud === !0, l = z(() => [i.slots.value.left, i.slots.value.right]);
		H([
			i.steps,
			i.cursor,
			Le
		], () => Le.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let u = z(() => d(a.value)), f = E(null);
		H([f, () => u.value.id], ([e], t, n) => {
			e && n(s(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let p = z(() => u.value.dread === void 0 ? void 0 : String(u.value.dread)), g = E(v());
		H(g, (e) => h(e));
		let _ = E(!1), y = z(() => i.layout.value === "adv");
		H(() => i.layout.value, () => {
			_.value = !1;
		});
		let b = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: _,
			hasDialog: y
		}, S = z(() => x({
			settings: n.settings.toolbar,
			available: (e) => Bt(e, b),
			dialogShown: y.value && !_.value && Ft(i.current.value?.event)
		}));
		ve(Vt, {
			ctx: b,
			placement: S,
			align: z(() => n.settings.toolbar.dialogBarAlign)
		});
		let C = E(null);
		function ee() {
			let e = f.value, t = C.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = m(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		H([f, () => u.value.id], () => void he(ee), { flush: "post" });
		let D = z(() => {
			switch (i.layout.value) {
				case "nvl": return cr;
				case "log": return pr;
				default: return Zn;
			}
		});
		function O(e) {
			document.querySelector(".stgal-gallery-overlay") || (e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), _.value ? _.value = !1 : i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd()));
		}
		let k = null;
		return pe(() => {
			i.refresh(), k = Ie(n.host, () => void i.refresh()), document.addEventListener("keydown", O);
		}), me(() => {
			Le.value?.stop(), k?.(), document.removeEventListener("keydown", O);
		}), (e, t) => (N(), B("div", mr, [I("div", {
			ref_key: "stageEl",
			ref: f,
			class: T(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !g.value,
				"igs-dialog-hidden": _.value
			}]),
			"data-igs-dialog-skin": u.value.id,
			"data-igs-dread": p.value
		}, [I("header", gr, [t[2] ||= I("span", { class: "stgal-stage-title" }, "ST-GaL", -1), I("div", _r, [
			M(I("div", vr, [(N(!0), B(V, null, U(S.value.top, (e) => (N(), P($t, {
				id: e.id,
				key: e.id,
				ctx: b,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))], 512), [[le, !g.value]]),
			I("div", yr, [(N(!0), B(V, null, U(S.value.pinned, (e) => (N(), P($t, {
				id: e.id,
				key: e.id,
				ctx: b,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))]),
			I("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "toggle-bar",
				title: g.value ? "展开工具栏" : "收起工具栏",
				"aria-label": g.value ? "展开工具栏" : "收起工具栏",
				"aria-expanded": !g.value,
				onClick: t[0] ||= (e) => g.value = !g.value,
				innerHTML: w(Y).toggleBar
			}, null, 8, br),
			I("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "close",
				title: "退出",
				"aria-label": "退出",
				onClick: t[1] ||= (e) => r("close"),
				innerHTML: w(Y).close
			}, null, 8, xr)
		])]), I("main", Sr, [
			t[4] ||= I("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			c ? (N(), P(w(o), {
				key: 0,
				scene: w(i).scene.value,
				cast: l.value
			}, null, 8, ["scene", "cast"])) : R("", !0),
			(N(), P(fe(D.value), { store: w(i) }, null, 8, ["store"])),
			w(i).steps.value.length ? R("", !0) : (N(), B("div", Cr, "当前聊天没有可演出的内容。")),
			I("div", wr, [I("div", {
				ref_key: "probeEl",
				ref: C,
				class: "igs-dialog",
				"data-igs-dialog-skin": u.value.id
			}, [...t[3] ||= [I("div", { class: "igs-text" }, "　", -1)]], 8, Tr)])
		])], 10, hr)]));
	}
}), Dr = "stgal-root", Or = null;
function kr(e, t) {
	if (document.getElementById(Dr)) return;
	let n = document.createElement("div");
	n.id = Dr, document.body.appendChild(n), Or = de(Er, {
		host: e,
		settings: t,
		onClose: () => Ar()
	}), Or.mount(n);
}
function Ar() {
	Or &&= (Or.unmount(), null), document.getElementById(Dr)?.remove();
}
// src/host/power.ts
var jr = /* @__PURE__ */ new Set();
function Mr(e) {
	return jr.add(e), () => jr.delete(e);
}
async function Nr(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, b(e), n || Ar();
		for (let e of jr) e(n);
		await J(e, t), await G({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var Pr = "stgal-qr", Fr = "ST-Gal", Ir = null, Lr = null;
function Rr() {
	Lr?.remove(), Lr = null;
}
function zr(e, t) {
	Rr();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", Rr);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), Rr(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), Lr = n;
}
function Br() {
	let e = document.getElementById("extensions-settings-button")?.querySelector(".drawer-toggle"), t = document.getElementById("rm_extensions_block");
	e && t && !t.classList.contains("openDrawer") && e.click();
	let n = document.getElementById("stgal-settings-panel"), r = n?.querySelector(".inline-drawer-content");
	n && r && getComputedStyle(r).display === "none" && n.querySelector(".inline-drawer-toggle")?.click(), setTimeout(() => n?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	}), 300);
}
function Vr() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Hr(e, t, n) {
	let r = document.createElement("div");
	r.id = Pr, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${Fr}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void Nr(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void Nr(e, t, !0)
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
			run: Br
		}
	];
	return i.addEventListener("click", (e) => {
		t.enabled ? n.openReader() : zr(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), zr(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), zr(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function Ur(e, t, n) {
	let r = document.getElementById(Pr);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Vr();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Hr(e, t, n))));
}
function Wr(e, t, n) {
	if (Ir) return;
	let r = () => Ur(e, t, n);
	Ir = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && Ir.observe(i, {
		childList: !0,
		subtree: !0
	}), Ir.observe(document.body, { childList: !0 }), Mr(() => document.getElementById(Pr)?.stgalSync?.()), r();
}
function Gr(e, t, n) {
	Ur(e, t, n);
}
// src/ui/draw-panel.ts
function Q(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Kr(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Q(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Q(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Q(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Q(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function qr(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Se()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Q(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Ae();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Te(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Q(e.version)} 可用 · 白名单 ${Q(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Ae();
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
			await Oe(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await we(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Q(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = _({
			...n,
			draw: n.draw
		}).draw, b(t), o();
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
			let r = await Pe(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && ce(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Q(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), we(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = _({
			...n,
			cg: n.cg
		}).cg, b(t);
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
var Jr = {
	tolerance: 40,
	feather: !0
};
function Yr(e, t, n) {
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
function Xr(e, t, n, r = Jr) {
	let [i, a, o] = Yr(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Zr(e, t = Jr) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Xr(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function Qr(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function $r(t, n, r, i, a, s, c) {
	let l = o(n, r), u = await De(t, {
		prompt: l,
		negativePrompt: n.negativePrompt,
		width: n.width,
		height: n.height,
		seed: e(n.seed, i),
		baseImage: c ? {
			blob: c.blob,
			strength: c.strength,
			noise: 0
		} : void 0,
		signal: s
	});
	return {
		blob: a ? await Zr(u.blob, a) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: l,
		channel: u.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var ei = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, ti = { class: "stgal-studio-head" }, ni = { class: "stgal-studio-card" }, ri = { class: "stgal-studio-form" }, ii = { class: "stgal-studio-row" }, ai = ["value"], oi = ["value"], si = { class: "stgal-studio-row" }, ci = { class: "stgal-studio-row stgal-studio-row-top" }, li = { class: "stgal-studio-row" }, ui = { class: "stgal-studio-row" }, di = ["disabled"], fi = { class: "stgal-studio-row" }, pi = ["disabled"], mi = { class: "stgal-studio-moods" }, hi = ["value"], gi = { class: "stgal-studio-actions" }, _i = ["disabled"], vi = ["disabled"], yi = ["disabled"], bi = { "data-stgal-studio-mode": "" }, xi = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Si = { class: "stgal-studio-grid" }, Ci = ["data-stgal-studio-cell", "data-stgal-studio-state"], wi = { class: "stgal-studio-thumb" }, Ti = ["src", "alt"], Ei = { key: 1 }, Di = {
	key: 2,
	class: "stgal-studio-error"
}, Oi = { key: 3 }, ki = { class: "stgal-studio-cell-bar" }, Ai = { key: 0 }, ji = ["onUpdate:modelValue"], Mi = ["disabled", "onClick"], $ = "平和", Ni = /* @__PURE__ */ F({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, i = t, a = ft(n.host)[0] ?? "", o = n.settings.studio, s = E(o.dna[0]?.name ?? ""), l = ee(structuredClone(o.dna[0] ?? c(""))), u = E([...o.moods]), d = ee(/* @__PURE__ */ new Map()), f = E(!1), p = E(""), m = E(null), h = E(""), g = null, _ = (e) => {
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
		}, v = z(() => [...d].filter(([, e]) => e.state === "done" && e.keep && e.blob)), y = z(() => !f.value && !!l.name.trim() && !!l.appearance.trim());
		function x() {
			let e = C(l);
			if (!e) return;
			let t = o.dna.findIndex((t) => t.name === (s.value || e.name));
			t >= 0 ? o.dna.splice(t, 1, e) : o.dna.push(e), s.value = e.name, o.moods = [...u.value], b(n.host);
		}
		function S() {
			for (let e of d.values()) e.url && URL.revokeObjectURL(e.url);
			d.clear();
		}
		function T(e) {
			let t = o.dna.find((t) => t.name === e);
			Object.assign(l, structuredClone(t ?? c(""))), s.value = t?.name ?? "", S();
		}
		function O() {
			l.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function k() {
			let e = await Me(n.settings);
			m.value = e ? e.img2img : null, h.value = e?.label ?? "";
		}
		let te = z(() => m.value === null ? "没有可用的出图通道" : m.value ? `图生图差分（${h.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${h.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function re(e) {
			let t = d.get($);
			return t?.state === "done" && t.raw && t.key === Qr(e) ? t.raw : null;
		}
		async function ie(e, t) {
			let r = _(e);
			r.state = "running", r.error = "";
			try {
				let i = C(l);
				if (!i) throw Error("请先填写角色名");
				let a = o.cutout ? {
					tolerance: o.tolerance,
					feather: !0
				} : null, s = e !== $ && m.value ? re(i) : null;
				if (e !== $ && m.value && !s) throw Error("请先画底图（平和）");
				let c = s ? {
					blob: s,
					strength: o.strength
				} : void 0, u = await $r(n.settings, i, e, t, a, g?.signal, c);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: Qr(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function ae(e, t) {
			if (y.value) {
				x(), f.value = !0, p.value = "", g = new AbortController();
				try {
					await k();
					for (let n of e) if (g.signal.aborted || (await ie(n, t(n)), n === $ && m.value && _(n).state !== "done")) break;
				} finally {
					f.value = !1, g = null;
				}
			}
		}
		let oe = () => ae([$], () => 0);
		function se() {
			let e = C(l), t = u.value.filter((e) => e !== $ && _(e).state !== "done");
			return ae(!e || !re(e) || u.value.includes($) && _($).state !== "done" ? [$, ...t] : t, () => 0);
		}
		async function ce(e) {
			await ae([e], () => _(e).attempt + 1), e === $ && m.value && [...d].some(([e, t]) => e !== $ && t.state === "done") && (p.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let le = () => g?.abort();
		async function A() {
			if (!f.value && a && v.value.length) {
				x(), f.value = !0;
				try {
					let e = v.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ne(a, l.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: a } })), p.value = `已写入「${a}」图包：${l.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					p.value = `写入失败：${e?.message ?? e}`;
				} finally {
					f.value = !1;
				}
			}
		}
		return H(u, () => {
			o.moods = [...u.value], b(n.host);
		}), pe(() => void k()), me(() => {
			g?.abort(), S();
		}), (t, n) => (N(), B("div", ei, [
			I("header", ti, [
				n[15] ||= I("b", null, "立绘工坊", -1),
				I("span", ni, "写入角色卡：" + D(w(a) || "（未打开角色聊天）"), 1),
				I("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => i("close")
				}, "✕")
			]),
			I("section", ri, [
				I("div", ii, [n[17] ||= I("label", null, "已存角色", -1), I("select", {
					value: s.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => T(e.target.value)
				}, [n[16] ||= I("option", { value: "" }, "（新角色）", -1), (N(!0), B(V, null, U(w(o).dna, (e) => (N(), B("option", {
					key: e.name,
					value: e.name
				}, D(e.name), 9, oi))), 128))], 40, ai)]),
				I("div", si, [n[18] ||= I("label", null, "角色名", -1), M(I("input", {
					"onUpdate:modelValue": n[2] ||= (e) => l.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[j, l.name]])]),
				I("div", ci, [n[19] ||= I("label", null, "外观标签", -1), M(I("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => l.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[j, l.appearance]])]),
				I("div", li, [n[20] ||= I("label", null, "负面词", -1), M(I("input", {
					"onUpdate:modelValue": n[4] ||= (e) => l.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[j, l.negativePrompt]])]),
				I("div", ui, [
					n[21] ||= I("label", null, "尺寸", -1),
					M(I("input", {
						"onUpdate:modelValue": n[5] ||= (e) => l.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						j,
						l.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= I("span", null, "×", -1),
					M(I("input", {
						"onUpdate:modelValue": n[6] ||= (e) => l.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						j,
						l.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= I("label", null, "种子", -1),
					M(I("input", {
						"onUpdate:modelValue": n[7] ||= (e) => l.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						j,
						l.seed,
						void 0,
						{ number: !0 }
					]]),
					I("button", {
						type: "button",
						title: "换一个种子",
						disabled: f.value,
						onClick: O
					}, "🎲", 8, di)
				]),
				I("div", fi, [
					I("label", null, [M(I("input", {
						"onUpdate:modelValue": n[8] ||= (e) => w(o).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => w(b)(e.host)
					}, null, 544), [[ue, w(o).cutout]]), n[24] ||= L(" 抠除纯色背景", -1)]),
					n[25] ||= I("label", null, "容差", -1),
					M(I("input", {
						"onUpdate:modelValue": n[10] ||= (e) => w(o).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => w(b)(e.host)
					}, null, 544), [[
						j,
						w(o).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= I("label", null, "差分强度", -1),
					M(I("input", {
						"onUpdate:modelValue": n[12] ||= (e) => w(o).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: m.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => w(b)(e.host)
					}, null, 40, pi), [[
						j,
						w(o).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				I("div", mi, [(N(!0), B(V, null, U(w(r), (e) => (N(), B("label", { key: e }, [M(I("input", {
					"onUpdate:modelValue": n[14] ||= (e) => u.value = e,
					type: "checkbox",
					value: e
				}, null, 8, hi), [[ue, u.value]]), L(" " + D(e), 1)]))), 128))]),
				I("div", gi, [
					I("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "base",
						onClick: oe
					}, "试画底图（平和）", 8, _i),
					I("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "all",
						onClick: se
					}, "批量生成所选表情", 8, vi),
					f.value ? (N(), B("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: le
					}, "停止")) : R("", !0),
					I("button", {
						type: "button",
						disabled: f.value || !w(a) || !v.value.length,
						"data-stgal-studio-action": "commit",
						onClick: A
					}, " 写入图包（" + D(v.value.length) + "） ", 9, yi)
				]),
				I("small", bi, D(te.value), 1),
				p.value ? (N(), B("div", xi, D(p.value), 1)) : R("", !0)
			]),
			I("section", Si, [(N(!0), B(V, null, U(u.value, (e) => (N(), B("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": _(e).state
			}, [I("div", wi, [_(e).url ? (N(), B("img", {
				key: 0,
				src: _(e).url,
				alt: e
			}, null, 8, Ti)) : _(e).state === "running" ? (N(), B("span", Ei, "出图中…")) : _(e).state === "error" ? (N(), B("span", Di, D(_(e).error), 1)) : (N(), B("span", Oi, "未生成"))]), I("div", ki, [
				I("b", null, D(e), 1),
				_(e).state === "done" ? (N(), B("label", Ai, [M(I("input", {
					"onUpdate:modelValue": (t) => _(e).keep = t,
					type: "checkbox"
				}, null, 8, ji), [[ue, _(e).keep]]), n[27] ||= L(" 保留", -1)])) : R("", !0),
				I("button", {
					type: "button",
					disabled: !y.value,
					title: "换种子重画这一张",
					onClick: (t) => ce(e)
				}, "↻", 8, Mi)
			])], 8, Ci))), 128))])
		]));
	}
}), Pi = "stgal-studio-root", Fi = null;
function Ii(e, t) {
	if (Fi) return;
	let n = document.createElement("div");
	n.id = Pi, n.className = "stgal-studio-overlay", document.body.appendChild(n), Fi = de(Ni, {
		host: e,
		settings: t,
		onClose: Li
	}), Fi.mount(n);
}
function Li() {
	Fi?.unmount(), Fi = null, document.getElementById(Pi)?.remove();
}
// src/ui/settings-panel.ts
var Ri = "stgal-settings-panel";
function zi(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Bi(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Vi(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Hi(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Ri)) return;
	let i = document.createElement("div");
	i.id = Ri, i.innerHTML = `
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
                <div data-stgal="theme">${Ut(t)}</div>
                <hr>
                <div data-stgal="draw">${Kr(t)}</div>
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
		Nr(e, t, n.target.checked);
	}), Mr((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, b(e), Gr(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Ze(t), b(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, b(e), J(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), b(e), J(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, b(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, b(e), G({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, b(e), Ge.value?.refresh();
	}), a("mod-live2d").addEventListener("change", (n) => {
		t.modules.live2d = n.target.checked, b(e), G({
			host: e,
			settings: t
		});
	}), a("mod-challenge").addEventListener("change", (n) => {
		t.modules.challenge = n.target.checked, b(e), G({
			host: e,
			settings: t
		});
	}), a("mod-mahjong").addEventListener("change", (n) => {
		t.modules.mahjong = n.target.checked, b(e), G({
			host: e,
			settings: t
		});
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, b(e), G({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, b(e), G({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, b(e), G({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, b(e), G({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, b(e), G({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => Ii(e, t)), Gt(a("theme"), e, t), qr(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			Wi(e, t, a.settings), Vi("success", "设置已导入。"), i.remove(), Hi(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			Vi("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				Vi("success", `已导入角色卡「${await Gi(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Vi("error", `导入失败：${e.message}`);
			}
			await l(), J(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await se(i), await l(), J(e, t));
	});
	async function l() {
		try {
			let e = await ie();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${zi(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Bi(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${zi(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${zi(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), Ui && window.removeEventListener("stgal:packs-changed", Ui), Ui = () => {
		l(), J(e, t);
	}, window.addEventListener("stgal:packs-changed", Ui);
}
var Ui = null;
function Wi(e, t, n) {
	Object.assign(t, _(n)), b(e), y(t.theme), Ze(t), J(e, t);
}
async function Gi(e) {
	let t = it(new Uint8Array(await e.arrayBuffer()));
	return await ae(t), t.characterName;
}
// src/cg/auto.ts
var Ki = !1;
async function qi(e, t) {
	if (Ki) return 0;
	Ki = !0;
	let n = 0;
	try {
		let r = (await ye(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = wt(r.map((e) => be(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Ne(e, o)) try {
				await Ee(e, t, o, Nt(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Ki = !1;
	}
	return n;
}
function Ji(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && qi(e, t);
	});
}
// src/main.ts
async function Yi() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Ke();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = S(e);
	p(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), y(t.theme), Ce(e, t);
	let n = {
		openReader: () => {
			t.enabled && kr(e, t);
		},
		closeReader: () => Ar()
	};
	Xe(e, t, n), Wr(e, t, n), Hi(e, t, n), St(e, t), Ji(e, t), Je(), await G({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Xi() {
	Yi();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Xi) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Xi, { once: !0 }) : Xi();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
