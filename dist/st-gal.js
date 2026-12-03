import { B as e, F as t, G as n, H as r, L as i, M as a, N as o, P as s, R as c, U as l, V as u, W as d, j as f, n as p, r as m, t as h, z as g } from "./modules/settings.js";
import { T as _, et as v, m as y, p as b, rt as x, tt as S, v as C } from "./modules/reactivity.esm-bundler.js";
import { o as w } from "./modules/nai.js";
import { _ as ee, c as T, d as E, h as D, o as te, r as ne, t as re } from "./modules/store.js";
import { a as O, n as ie, r as k, t as A } from "./modules/runtime-dom.esm-bundler.js";
import { _ as j, a as M, b as N, d as P, g as F, h as ae, i as I, l as L, m as oe, o as R, p as se, r as z, s as B, t as V, u as ce, v as le, y as H } from "./modules/runtime-core.esm-bundler.js";
import { t as ue } from "./modules/chat.js";
import { r as de } from "./modules/directive-tags.js";
import { a as fe, c as pe, d as me, f as he, h as ge, i as _e, l as ve, m as ye, n as be, p as xe, r as Se, s as Ce, t as we, u as Te } from "./modules/service.js";
import { r as Ee } from "./modules/character-hook.js";
import { t as De } from "./modules/events.js";
import { t as Oe } from "./modules/bgm-hook.js";
import { n as ke, t as U } from "./modules/item-hook.js";
import { n as Ae, t as je } from "./modules/challenge-hook.js";
import { n as Me, t as Ne } from "./modules/mahjong-hook.js";
import { t as Pe } from "./modules/live2d-hook.js";
import { t as Fe } from "./modules/stats-hook.js";
// src/host/context.ts
function Ie() {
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
var Le = /* @__PURE__ */ new Map();
function W(e, t) {
	Le.has(e) || Le.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function G(e) {
	for (let t of Le.values()) {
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
function Re() {
	W("hello", () => import("./modules/hello.js")), W("state", () => import("./modules/state.js")), W("gallery", () => import("./modules/gallery.js")), W("items", () => import("./modules/items.js")), W("bgm", () => import("./modules/bgm.js")), W("profile", () => import("./modules/profile.js")), W("stats", () => import("./modules/stats.js")), W("live2d", () => import("./modules/live2d.js")), W("challenge", () => import("./modules/challenge.js")), W("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var ze = "stgal-wand-entry";
function Be(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(ze)) return;
	let i = document.createElement("div");
	i.id = ze, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Ve(t);
}
function Ve(e) {
	let t = document.getElementById(ze);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var He = "igs-character-card", K = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Ue(e) {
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
function We(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Ge = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function Ke(e, t) {
	let n = [];
	for (let r of Object.values(K(e))) {
		let e = K(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = K(e.files), o = null;
		for (let n of Ge) {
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
				let t = We(e[n]);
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
function qe(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${He} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: Ue(n.library),
		images: Ke(n.images, i),
		moodGroups: g(n.moodGroups),
		timeGroups: g(n.timeGroups),
		weatherGroups: g(n.weatherGroups),
		spriteLayouts: K(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Je(e) {
	return qe(w(e));
}
function Ye(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function Xe(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Ze(t, n, r, i) {
	if (!t) return null;
	let a = String(n ?? "").trim();
	if (a && t[a]) return {
		ref: t[a],
		slot: a,
		quality: "exact"
	};
	let o = e(a, r);
	if (o && t[o]) return {
		ref: t[o],
		slot: o,
		quality: "group"
	};
	for (let e of c(o)) if (t[e]) return {
		ref: t[e],
		slot: e,
		quality: "tier-fallback"
	};
	if (i && t.默认) return {
		ref: t.默认,
		slot: "默认",
		quality: "default"
	};
	if (t.平和) return {
		ref: t.平和,
		slot: "平和",
		quality: "calm"
	};
	let s = Object.keys(t).find((e) => t[e]);
	return s ? {
		ref: t[s],
		slot: s,
		quality: "any"
	} : null;
}
function Qe(e, t, n, r, i = "") {
	let a = Xe(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Ze(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Ze(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function $e(t, n, r) {
	let i = String(n ?? "").trim();
	if (!i || !t) return null;
	if (t[i] != null) return i;
	let a = e(i, r.length ? r : [{
		label: i,
		words: []
	}]);
	return a && t[a] != null ? a : null;
}
function et(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function tt(e, t, n) {
	let r = et(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = $e(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = $e(r.weathers, n.weather, t.weatherGroups);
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
function nt(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function rt() {
	let e = y([]), t = y(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function a() {
		let t = [], n = [], r = [];
		for (let a of e.value) t = i(t, a.moodGroups), n = i(n, a.timeGroups), r = i(r, a.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function o(t) {
		let n = [];
		for (let e of t) {
			let t = await T(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, i) {
		t.value;
		let a = Ye(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), te(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t) {
		for (let n of e.value) {
			let e = Xe(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t, n, r = "") {
		let i = a();
		for (let a of e.value) {
			let e = Qe(a.library, i, t, n, r);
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
			let e = tt(r.library, n, t);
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
var it = "ST-GaL", at = 1, ot = 0, st = 40, ct = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function q(e) {
	return e.length > st ? `${e.slice(0, st).join("、")}等` : e.join("、");
}
function lt(e) {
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
function ut(e) {
	let t = lt(e);
	return t ? `${ct}\n${t}` : ct;
}
function dt(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? ut(n) : "";
	r.setExtensionPrompt(it, i, at, t.prompt.depth, !1, ot);
}
// src/prompt/sync.ts
async function J(e, t) {
	let n = [];
	for (let t of nt(e)) try {
		let e = await T(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	dt(e, t, n);
}
function ft(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void J(e, t)), J(e, t);
}
// src/stage/script.ts
var pt = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function mt(e) {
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
function ht(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function gt(e, t) {
	let n = { ...pt }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = _t(n, r));
	}
	return n;
}
function _t(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function vt(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && ht(t)) return n;
	}
	return -1;
}
function yt(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && ht(t)) return n;
	}
	return -1;
}
function bt(e) {
	return yt(e, e.length);
}
// src/stage/slots.ts
function xt(e, t) {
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
function St(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Ct(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(St(n)) : n.index > t && a.push(St(n)) : n.floor === r - 1 && n.index < t && i.push(St(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: gt(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/ui/reader-store.ts
function wt(e, t) {
	let n = C([]), r = y(-1), i = y(t.layout), a = y(!0), o = rt(), s = C(/* @__PURE__ */ new Map()), c = y(0), l = z(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = z(() => gt(n.value, r.value)), d = z(() => vt(n.value, r.value) < 0), f = z(() => yt(n.value, r.value) < 0), p = z(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), h = z(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return xt(e).slots;
	}), g = z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || Ee(r.character)
			});
		}
		return e;
	});
	function _(e) {
		if (!e) return null;
		let t = g.value.get(e);
		return o.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let v = z(() => o.background(u.value).url);
	function b(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: s.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function x(t) {
		let n = b(t);
		if (!n) return null;
		c.value;
		let r = we(e, n);
		return {
			target: n,
			url: r ? be(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Se.get(fe(n)) ?? null
		};
	}
	async function S(r) {
		let i = b(r);
		if (i) try {
			await _e(e, t, i, Ct(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function w() {
		let e = vt(n.value, r.value);
		e >= 0 && (r.value = e), a.value = vt(n.value, r.value) < 0;
	}
	function ee() {
		let e = yt(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function T() {
		r.value = bt(n.value), a.value = !0;
	}
	function E(n) {
		i.value = n, t.layout = n, m(e);
	}
	async function D() {
		await o.load(nt(e));
		let t = await ue(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => {
			let t = de(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = o.canonicalName(e.character));
			return t;
		});
		n.value = mt(i), (a.value || r.value >= n.value.length) && (r.value = bt(n.value));
	}
	return {
		steps: n,
		cursor: r,
		layout: i,
		follow: a,
		current: l,
		scene: u,
		slots: h,
		visibleHistory: p,
		atEnd: d,
		atStart: f,
		assets: o,
		looks: g,
		spriteUrl: _,
		backgroundUrl: v,
		cgView: x,
		generateCgAt: S,
		next: w,
		prev: ee,
		jumpToEnd: T,
		setLayout: E,
		refresh: D
	};
}
// src/ui/CgSlot.vue?vue&type=script&setup=true&lang.ts
var Tt = ["data-stgal-cg-slot", "data-stgal-cg-state"], Et = ["src", "title"], Dt = {
	key: 1,
	class: "stgal-cg-status"
}, Ot = /* @__PURE__ */ P({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = y(""), r = z(() => t.store.cgView(t.step)), i = z(() => {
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
		return (t, n) => (F(), B("div", {
			class: v(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (F(), B("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Et)) : R("", !0), i.value === "done" ? e.variant === "stage" ? (F(), B("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: O(o, ["stop"])
		}, "↻")) : R("", !0) : (F(), B("div", Dt, [I("span", null, x(a.value), 1), i.value === "empty" || i.value === "error" ? (F(), B("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: O(o, ["stop"])
		}, x(i.value === "error" ? "重试" : "生成插图"), 1)) : R("", !0)]))], 10, Tt));
	}
}), kt = ["data-stgal-item"], At = { class: "stgal-item-icon" }, jt = ["src"], Mt = { key: 1 }, Nt = { class: "stgal-item-info" }, Pt = { class: "stgal-item-title" }, Ft = { key: 0 }, It = {
	key: 0,
	class: "stgal-item-note"
}, Lt = ["disabled"], Rt = {
	key: 2,
	class: "stgal-item-error"
}, zt = /* @__PURE__ */ P({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = y(!1), r = y(""), i = z(() => (ke.value, U.value?.url(t.item.name) ?? null)), a = z(() => !!U.value && !ke.value[t.item.name]);
		async function o() {
			if (U.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await U.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (F(), B("div", {
			class: v(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [I("div", At, [i.value ? (F(), B("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, jt)) : (F(), B("span", Mt, "🎁"))]), I("div", Nt, [
			I("div", Pt, [
				s[0] ||= L("获得 ", -1),
				I("b", null, x(e.item.name), 1),
				s[1] ||= L(),
				e.item.count > 1 ? (F(), B("span", Ft, "×" + x(e.item.count), 1)) : R("", !0)
			]),
			e.item.note ? (F(), B("div", It, x(e.item.note), 1)) : R("", !0),
			a.value ? (F(), B("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: O(o, ["stop"])
			}, x(n.value ? "正在画…" : "画物品图"), 9, Lt)) : R("", !0),
			r.value ? (F(), B("div", Rt, "出图失败：" + x(r.value), 1)) : R("", !0)
		])], 10, kt));
	}
}), Bt = ["data-stgal-challenge", "data-phase"], Vt = { class: "stgal-challenge-info" }, Ht = { class: "stgal-challenge-title" }, Ut = { class: "stgal-challenge-meta" }, Wt = { key: 0 }, Gt = { key: 1 }, Kt = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, qt = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Jt = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Yt = /* @__PURE__ */ P({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (Ae.value, je.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			je.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (F(), B("div", {
			class: v(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= I("div", { class: "stgal-challenge-icon" }, "⚔", -1), I("div", Vt, [
			I("div", Ht, [r[0] ||= L("挑战 ", -1), I("b", null, x(e.challenge.event), 1)]),
			I("div", Ut, [e.challenge.domain ? (F(), B("span", Wt, x(e.challenge.domain), 1)) : R("", !0), e.challenge.difficulty ? (F(), B("span", Gt, "难度：" + x(e.challenge.difficulty), 1)) : R("", !0)]),
			n.value?.phase === "settled" ? (F(), B("div", Kt, "结果：" + x(n.value.outcome), 1)) : n.value?.phase === "pending" ? (F(), B("div", qt, "已打完（" + x(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (F(), B("div", Jt, "扩展更新后这局无法继续，只能重打")) : R("", !0),
			i.value ? (F(), B("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: O(a, ["stop"])
			}, x(i.value), 1)) : R("", !0)
		])], 10, Bt));
	}
}), Xt = ["data-phase"], Zt = { class: "stgal-challenge-info" }, Qt = { class: "stgal-challenge-meta" }, $t = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, en = {
	key: 1,
	class: "stgal-challenge-outcome"
}, tn = {
	key: 2,
	class: "stgal-challenge-outcome"
}, nn = {
	key: 3,
	class: "stgal-challenge-outcome"
}, rn = /* @__PURE__ */ P({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (Me.value, Ne.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = z(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Ne.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (F(), B("div", {
			class: v(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= I("div", { class: "stgal-challenge-icon" }, "🀄", -1), I("div", Zt, [
			r[0] ||= I("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			I("div", Qt, [I("span", null, "对手：" + x(a.value), 1)]),
			n.value?.phase === "settled" ? (F(), B("div", $t, "结果：" + x(n.value.note), 1)) : n.value?.phase === "pending" ? (F(), B("div", en, "已打完（" + x(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (F(), B("div", tn, x(n.value.note), 1)) : n.value?.phase === "stale" ? (F(), B("div", nn, "扩展更新后这局无法继续，只能重开")) : R("", !0),
			i.value ? (F(), B("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: O(o, ["stop"])
			}, x(i.value), 1)) : R("", !0)
		])], 10, Xt));
	}
});
// src/modules/live2d/frame.ts
function an(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + on.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function on(e) {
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
var sn = ["srcdoc", "data-stgal-live2d-ready"], cn = 45e3, ln = /* @__PURE__ */ P({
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
		let n = e, r = t, i = y(null), a = y(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = an(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return ae(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), cn), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), H(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), oe(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (F(), B("iframe", {
			ref_key: "frame",
			ref: i,
			class: v(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: _(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, sn));
	}
}), un = {
	key: 1,
	class: "stgal-adv-scene"
}, dn = { class: "stgal-adv-cast" }, fn = ["data-stgal-actor"], pn = ["src", "alt"], mn = { key: 2 }, hn = {
	key: 6,
	class: "igs-dialog-layer"
}, gn = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], _n = {
	key: 0,
	class: "igs-speaker"
}, vn = ["data-igs-wait"], yn = /* @__PURE__ */ P({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.current.value), r = z(() => t.store.slots.value), i = z(() => t.store.scene.value), a = z(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), o = z(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}), s = z(() => u.value), c = z(() => {
			let e = n.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : r.value.left === t.character ? "left" : r.value.right === t.character ? "right" : null;
		});
		function l() {
			let e = i.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let d = y(/* @__PURE__ */ new Set()), f = y(null), p = z(() => {
			let e = n.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (f.value = e.character), f.value;
		});
		function m(e) {
			let n = Pe.value;
			if (!n || !e || e !== p.value || d.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function h(e, t) {
			d.value = /* @__PURE__ */ new Set([...d.value, e]), Pe.value?.markFailed(e, t);
		}
		return (t, i) => (F(), B("div", {
			class: "stgal-adv",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (F(), B("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: S({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : R("", !0),
			l() ? (F(), B("div", un, x(l()), 1)) : R("", !0),
			I("div", dn, [(F(), B(V, null, j(["left", "right"], (t) => (F(), B(V, { key: t }, [r.value[t] ? (F(), B("div", {
				key: 0,
				class: v(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": c.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(r.value[t])
				}]]),
				"data-stgal-actor": r.value[t]
			}, [m(r.value[t]) ? (F(), M(ln, {
				key: m(r.value[t]).binding.modelId,
				binding: m(r.value[t]).binding,
				action: m(r.value[t]).action,
				runtime: m(r.value[t]).provider.runtime(),
				load: m(r.value[t]).provider.load,
				onFail: (e) => h(r.value[t], e)
			}, null, 8, [
				"binding",
				"action",
				"runtime",
				"load",
				"onFail"
			])) : e.store.spriteUrl(r.value[t]) ? (F(), B("img", {
				key: 1,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value[t]),
				alt: r.value[t],
				draggable: "false"
			}, null, 8, pn)) : (F(), B("span", mn, x(r.value[t]), 1))], 10, fn)) : R("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (F(), M(Ot, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : n.value?.event.kind === "item" ? (F(), M(zt, {
				key: n.value.index,
				item: n.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : n.value?.event.kind === "challenge" ? (F(), M(Yt, {
				key: n.value.index,
				challenge: n.value.event,
				floor: n.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : n.value?.event.kind === "mahjong" ? (F(), M(rn, {
				key: n.value.index,
				mahjong: n.value.event,
				floor: n.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : R("", !0),
			n.value?.event.kind !== "image" && n.value?.event.kind !== "item" && n.value?.event.kind !== "challenge" && n.value?.event.kind !== "mahjong" ? (F(), B("div", hn, [i[2] ||= I("div", { class: "igs-dialog-gradient-veil" }, null, -1), I("div", {
				class: "igs-dialog",
				"data-igs-dialog-skin": s.value,
				"data-igs-has-speaker": a.value ? "1" : void 0,
				"data-igs-kind": n.value?.event.kind === "say" || n.value?.event.kind === "thought" || n.value?.event.kind === "narration" ? n.value.event.kind : void 0
			}, [
				a.value ? (F(), B("div", _n, x(a.value), 1)) : R("", !0),
				I("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : ""
				}, x(o.value), 9, vn),
				i[1] ||= I("div", { class: "igs-controls" }, null, -1)
			], 8, gn)])) : R("", !0)
		]));
	}
}), bn = { class: "stgal-nvl-side stgal-nvl-side-left" }, xn = ["data-stgal-actor"], Sn = ["src", "alt"], Cn = { key: 1 }, wn = {
	key: 0,
	class: "stgal-nvl-name"
}, Tn = {
	key: 5,
	class: "stgal-nvl-text"
}, En = { class: "stgal-nvl-side stgal-nvl-side-right" }, Dn = ["data-stgal-actor"], On = ["src", "alt"], kn = { key: 1 }, An = /* @__PURE__ */ P({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.slots.value), r = z(() => t.store.visibleHistory.value), i = z(() => t.store.current.value), a = z(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = y(null);
		H(() => t.store.cursor.value, async () => {
			await se(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (F(), B("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (F(), B("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: S({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : R("", !0),
			I("div", bn, [n.value.left ? (F(), B("div", {
				key: 0,
				class: v(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (F(), B("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, Sn)) : (F(), B("span", Cn, x(n.value.left), 1))], 10, xn)) : R("", !0)]),
			I("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(F(!0), B(V, null, j(r.value, (t) => (F(), B("div", {
				key: t.index,
				class: v(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (F(), B("span", wn, x(s(t)), 1)) : R("", !0), t.event.kind === "image" ? (F(), M(Ot, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (F(), M(zt, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (F(), M(Yt, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (F(), M(rn, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (F(), B("span", Tn, x(c(t)), 1))], 2))), 128))], 512),
			I("div", En, [n.value.right ? (F(), B("div", {
				key: 0,
				class: v(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (F(), B("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, On)) : (F(), B("span", kn, x(n.value.right), 1))], 10, Dn)) : R("", !0)])
		]));
	}
}), jn = { class: "stgal-log" }, Mn = ["onClick"], Nn = {
	key: 0,
	class: "stgal-log-name"
}, Pn = {
	key: 5,
	class: "stgal-log-text"
}, Fn = /* @__PURE__ */ P({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.steps.value.filter(ht));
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
		return (t, o) => (F(), B("div", jn, [(F(!0), B(V, null, j(n.value, (t) => (F(), B("div", {
			key: t.index,
			class: v(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (F(), B("span", Nn, x(r(t)), 1)) : R("", !0), t.event.kind === "image" ? (F(), M(Ot, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (F(), M(zt, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (F(), M(Yt, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (F(), M(rn, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (F(), B("span", Pn, x(i(t)), 1))], 10, Mn))), 128))]));
	}
});
// src/ui/theme-panel.ts
function In(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ln(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${d.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${In(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${In(n(t.skin).desc)}</div>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${In(t.customCss)}</textarea>
        </details>
    `;
}
function Rn(e, t, n) {
	t.theme = l({
		...t.theme,
		...n
	}), r(t.theme), m(e);
}
function zn(e, t, r) {
	let i = (e) => Rn(t, r, e), a = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), o = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, s = (e, t) => {
		a(e).addEventListener("input", (n) => {
			i({ [e]: Number(n.target.value) }), o(e, t(r.theme));
		});
	};
	a("skin").addEventListener("change", (t) => {
		i({ skin: t.target.value }), o("skinDesc", n(r.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = r.theme.skin !== "gradient-veil";
	}), s("skinScale", (e) => `${Math.round(e.skinScale * 100)}%`), s("fontScale", (e) => `${Math.round(e.fontScale * 100)}%`), s("spriteHeight", (e) => `${e.spriteHeight}%`);
	let c = (e, t, n) => {
		a(t).addEventListener("input", (t) => {
			let a = t.target.value;
			i({ veil: {
				...r.theme.veil,
				[e]: n ? Number(a) : a
			} });
		});
	};
	c("color", "veilColor", !1), c("height", "veilHeight", !0), c("opacity", "veilOpacity", !0);
	let l = null;
	a("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		l && clearTimeout(l), l = setTimeout(() => i({ customCss: t }), 300);
	});
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var Bn = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, Vn = ["data-igs-dialog-skin", "data-igs-dread"], Hn = { class: "stgal-stage-bar" }, Un = { class: "stgal-layout-switch" }, Wn = ["data-stgal-layout", "onClick"], Gn = { class: "stgal-stage-controls" }, Kn = ["value"], qn = ["value", "title"], Jn = ["disabled"], Yn = ["disabled"], Xn = ["disabled"], Zn = { class: "stgal-stage-body" }, Qn = {
	key: 1,
	class: "stgal-empty"
}, $n = /* @__PURE__ */ P({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = wt(r.host, r.settings), o = ce(() => import("./modules/HudBar.js")), s = r.settings.modules.hud === !0, c = z(() => [a.slots.value.left, a.slots.value.right]);
		H([
			a.steps,
			a.cursor,
			Oe
		], () => Oe.value?.update(a.steps.value, a.cursor.value), { immediate: !0 });
		let l = z(() => n(u.value)), f = z(() => l.value.dread === void 0 ? void 0 : String(l.value.dread));
		function p(e) {
			Rn(r.host, r.settings, { skin: e.target.value });
		}
		let m = [
			{
				kind: "adv",
				label: "ADV"
			},
			{
				kind: "nvl",
				label: "舞台"
			},
			{
				kind: "log",
				label: "日志"
			}
		], h = z(() => {
			switch (a.layout.value) {
				case "nvl": return An;
				case "log": return Fn;
				default: return yn;
			}
		});
		function g(e) {
			e.key === "Escape" ? i("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), a.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), a.prev()) : e.key === "End" && (e.preventDefault(), a.jumpToEnd());
		}
		let y = null;
		return ae(() => {
			a.refresh(), y = De(r.host, () => void a.refresh()), document.addEventListener("keydown", g);
		}), oe(() => {
			Oe.value?.stop(), y?.(), document.removeEventListener("keydown", g);
		}), (e, t) => (F(), B("div", Bn, [I("div", {
			class: "stgal-stage",
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": f.value
		}, [I("header", Hn, [
			t[5] ||= I("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			I("nav", Un, [(F(), B(V, null, j(m, (e) => I("button", {
				key: e.kind,
				type: "button",
				class: v(["stgal-layout-btn", { "stgal-layout-btn-active": _(a).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => _(a).setLayout(e.kind)
			}, x(e.label), 11, Wn)), 64))]),
			I("div", Gn, [
				I("select", {
					class: "stgal-skin-switch",
					title: "对话框皮肤",
					"aria-label": "对话框皮肤",
					value: l.value.id,
					onChange: p,
					onKeydown: t[0] ||= O(() => {}, ["stop"])
				}, [(F(!0), B(V, null, j(_(d), (e) => (F(), B("option", {
					key: e.id,
					value: e.id,
					title: e.desc
				}, x(e.name), 9, qn))), 128))], 40, Kn),
				I("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: _(a).atStart.value,
					onClick: t[1] ||= (e) => _(a).prev()
				}, "⟨", 8, Jn),
				I("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: _(a).atEnd.value,
					onClick: t[2] ||= (e) => _(a).next()
				}, "⟩", 8, Yn),
				I("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: _(a).atEnd.value,
					onClick: t[3] ||= (e) => _(a).jumpToEnd()
				}, "⇥", 8, Xn),
				I("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[4] ||= (e) => i("close")
				}, "×")
			])
		]), I("main", Zn, [
			t[6] ||= I("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			s ? (F(), M(_(o), {
				key: 0,
				scene: _(a).scene.value,
				cast: c.value
			}, null, 8, ["scene", "cast"])) : R("", !0),
			(F(), M(le(h.value), { store: _(a) }, null, 8, ["store"])),
			_(a).steps.value.length ? R("", !0) : (F(), B("div", Qn, "当前聊天没有可演出的内容。"))
		])], 8, Vn)]));
	}
}), er = "stgal-root", Y = null;
function tr(e, t) {
	if (document.getElementById(er)) return;
	let n = document.createElement("div");
	n.id = er, document.body.appendChild(n), Y = A($n, {
		host: e,
		settings: t,
		onClose: () => nr()
	}), Y.mount(n);
}
function nr() {
	Y &&= (Y.unmount(), null), document.getElementById(er)?.remove();
}
// src/host/power.ts
var rr = /* @__PURE__ */ new Set();
function ir(e) {
	return rr.add(e), () => rr.delete(e);
}
async function ar(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, m(e), n || nr();
		for (let e of rr) e(n);
		await J(e, t), await G({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var or = "stgal-qr", sr = "ST-Gal", X = null, cr = null;
function lr() {
	cr?.remove(), cr = null;
}
function ur(e, t) {
	lr();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", lr);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), lr(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), cr = n;
}
function dr() {
	let e = document.getElementById("extensions-settings-button")?.querySelector(".drawer-toggle"), t = document.getElementById("rm_extensions_block");
	e && t && !t.classList.contains("openDrawer") && e.click();
	let n = document.getElementById("stgal-settings-panel"), r = n?.querySelector(".inline-drawer-content");
	n && r && getComputedStyle(r).display === "none" && n.querySelector(".inline-drawer-toggle")?.click(), setTimeout(() => n?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	}), 300);
}
function fr() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function pr(e, t, n) {
	let r = document.createElement("div");
	r.id = or, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${sr}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void ar(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void ar(e, t, !0)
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
			run: dr
		}
	];
	return i.addEventListener("click", (e) => {
		t.enabled ? n.openReader() : ur(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), ur(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), ur(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function mr(e, t, n) {
	let r = document.getElementById(or);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = fr();
	i && (r && r.parentElement === i || (r?.remove(), i.append(pr(e, t, n))));
}
function hr(e, t, n) {
	if (X) return;
	let r = () => mr(e, t, n);
	X = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && X.observe(i, {
		childList: !0,
		subtree: !0
	}), X.observe(document.body, { childList: !0 }), ir(() => document.getElementById(or)?.stgalSync?.()), r();
}
function gr(e, t, n) {
	mr(e, t, n);
}
// src/ui/draw-panel.ts
function Z(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function _r(e) {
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
function vr(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of pe()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Z(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = xe();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = ge(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Z(e.version)} 可用 · 白名单 ${Z(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = xe();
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
			await ye(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await he(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Z(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = p({
			...n,
			draw: n.draw
		}).draw, m(t), o();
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
			let r = await Te(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && re(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Z(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), he(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = p({
			...n,
			cg: n.cg
		}).cg, m(t);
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
var yr = {
	tolerance: 40,
	feather: !0
};
function br(e, t, n) {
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
function xr(e, t, n, r = yr) {
	let [i, a, o] = br(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Sr(e, t = yr) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return xr(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function Cr(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function wr(e, n, r, i, o, s, c) {
	let l = a(n, r), u = await ve(e, {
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
		signal: s
	});
	return {
		blob: o ? await Sr(u.blob, o) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: l,
		channel: u.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var Tr = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Er = { class: "stgal-studio-head" }, Dr = { class: "stgal-studio-card" }, Or = { class: "stgal-studio-form" }, kr = { class: "stgal-studio-row" }, Ar = ["value"], jr = ["value"], Mr = { class: "stgal-studio-row" }, Nr = { class: "stgal-studio-row stgal-studio-row-top" }, Pr = { class: "stgal-studio-row" }, Fr = { class: "stgal-studio-row" }, Ir = ["disabled"], Lr = { class: "stgal-studio-row" }, Rr = ["disabled"], zr = { class: "stgal-studio-moods" }, Br = ["value"], Vr = { class: "stgal-studio-actions" }, Hr = ["disabled"], Ur = ["disabled"], Wr = ["disabled"], Gr = { "data-stgal-studio-mode": "" }, Kr = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, qr = { class: "stgal-studio-grid" }, Jr = ["data-stgal-studio-cell", "data-stgal-studio-state"], Yr = { class: "stgal-studio-thumb" }, Xr = ["src", "alt"], Zr = { key: 1 }, Qr = {
	key: 2,
	class: "stgal-studio-error"
}, $r = { key: 3 }, ei = { class: "stgal-studio-cell-bar" }, ti = { key: 0 }, ni = ["onUpdate:modelValue"], ri = ["disabled", "onClick"], Q = "平和", ii = /* @__PURE__ */ P({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = nt(n.host)[0] ?? "", a = n.settings.studio, c = y(a.dna[0]?.name ?? ""), l = b(structuredClone(a.dna[0] ?? o(""))), u = y([...a.moods]), d = b(/* @__PURE__ */ new Map()), p = y(!1), h = y(""), g = y(null), v = y(""), S = null, C = (e) => {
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
		}, w = z(() => [...d].filter(([, e]) => e.state === "done" && e.keep && e.blob)), T = z(() => !p.value && !!l.name.trim() && !!l.appearance.trim());
		function E() {
			let e = s(l);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (c.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), c.value = e.name, a.moods = [...u.value], m(n.host);
		}
		function D() {
			for (let e of d.values()) e.url && URL.revokeObjectURL(e.url);
			d.clear();
		}
		function te(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(l, structuredClone(t ?? o(""))), c.value = t?.name ?? "", D();
		}
		function ne() {
			l.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function re() {
			let e = await Ce(n.settings);
			g.value = e ? e.img2img : null, v.value = e?.label ?? "";
		}
		let O = z(() => g.value === null ? "没有可用的出图通道" : g.value ? `图生图差分（${v.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${v.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function A(e) {
			let t = d.get(Q);
			return t?.state === "done" && t.raw && t.key === Cr(e) ? t.raw : null;
		}
		async function M(e, t) {
			let r = C(e);
			r.state = "running", r.error = "";
			try {
				let i = s(l);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== Q && g.value ? A(i) : null;
				if (e !== Q && g.value && !c) throw Error("请先画底图（平和）");
				let u = c ? {
					blob: c,
					strength: a.strength
				} : void 0, d = await wr(n.settings, i, e, t, o, S?.signal, u);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(d.blob),
					blob: d.blob,
					raw: d.raw,
					key: Cr(i),
					seed: d.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function P(e, t) {
			if (T.value) {
				E(), p.value = !0, h.value = "", S = new AbortController();
				try {
					await re();
					for (let n of e) if (S.signal.aborted || (await M(n, t(n)), n === Q && g.value && C(n).state !== "done")) break;
				} finally {
					p.value = !1, S = null;
				}
			}
		}
		let se = () => P([Q], () => 0);
		function ce() {
			let e = s(l), t = u.value.filter((e) => e !== Q && C(e).state !== "done");
			return P(!e || !A(e) || u.value.includes(Q) && C(Q).state !== "done" ? [Q, ...t] : t, () => 0);
		}
		async function le(e) {
			await P([e], () => C(e).attempt + 1), e === Q && g.value && [...d].some(([e, t]) => e !== Q && t.state === "done") && (h.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ue = () => S?.abort();
		async function de() {
			if (!p.value && i && w.value.length) {
				E(), p.value = !0;
				try {
					let e = w.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ee(i, l.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), h.value = `已写入「${i}」图包：${l.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					h.value = `写入失败：${e?.message ?? e}`;
				} finally {
					p.value = !1;
				}
			}
		}
		return H(u, () => {
			a.moods = [...u.value], m(n.host);
		}), ae(() => void re()), oe(() => {
			S?.abort(), D();
		}), (t, n) => (F(), B("div", Tr, [
			I("header", Er, [
				n[15] ||= I("b", null, "立绘工坊", -1),
				I("span", Dr, "写入角色卡：" + x(_(i) || "（未打开角色聊天）"), 1),
				I("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			I("section", Or, [
				I("div", kr, [n[17] ||= I("label", null, "已存角色", -1), I("select", {
					value: c.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => te(e.target.value)
				}, [n[16] ||= I("option", { value: "" }, "（新角色）", -1), (F(!0), B(V, null, j(_(a).dna, (e) => (F(), B("option", {
					key: e.name,
					value: e.name
				}, x(e.name), 9, jr))), 128))], 40, Ar)]),
				I("div", Mr, [n[18] ||= I("label", null, "角色名", -1), N(I("input", {
					"onUpdate:modelValue": n[2] ||= (e) => l.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[k, l.name]])]),
				I("div", Nr, [n[19] ||= I("label", null, "外观标签", -1), N(I("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => l.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[k, l.appearance]])]),
				I("div", Pr, [n[20] ||= I("label", null, "负面词", -1), N(I("input", {
					"onUpdate:modelValue": n[4] ||= (e) => l.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[k, l.negativePrompt]])]),
				I("div", Fr, [
					n[21] ||= I("label", null, "尺寸", -1),
					N(I("input", {
						"onUpdate:modelValue": n[5] ||= (e) => l.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						k,
						l.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= I("span", null, "×", -1),
					N(I("input", {
						"onUpdate:modelValue": n[6] ||= (e) => l.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						k,
						l.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= I("label", null, "种子", -1),
					N(I("input", {
						"onUpdate:modelValue": n[7] ||= (e) => l.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						k,
						l.seed,
						void 0,
						{ number: !0 }
					]]),
					I("button", {
						type: "button",
						title: "换一个种子",
						disabled: p.value,
						onClick: ne
					}, "🎲", 8, Ir)
				]),
				I("div", Lr, [
					I("label", null, [N(I("input", {
						"onUpdate:modelValue": n[8] ||= (e) => _(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => _(m)(e.host)
					}, null, 544), [[ie, _(a).cutout]]), n[24] ||= L(" 抠除纯色背景", -1)]),
					n[25] ||= I("label", null, "容差", -1),
					N(I("input", {
						"onUpdate:modelValue": n[10] ||= (e) => _(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => _(m)(e.host)
					}, null, 544), [[
						k,
						_(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= I("label", null, "差分强度", -1),
					N(I("input", {
						"onUpdate:modelValue": n[12] ||= (e) => _(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: g.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => _(m)(e.host)
					}, null, 40, Rr), [[
						k,
						_(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				I("div", zr, [(F(!0), B(V, null, j(_(f), (e) => (F(), B("label", { key: e }, [N(I("input", {
					"onUpdate:modelValue": n[14] ||= (e) => u.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Br), [[ie, u.value]]), L(" " + x(e), 1)]))), 128))]),
				I("div", Vr, [
					I("button", {
						type: "button",
						disabled: !T.value,
						"data-stgal-studio-action": "base",
						onClick: se
					}, "试画底图（平和）", 8, Hr),
					I("button", {
						type: "button",
						disabled: !T.value,
						"data-stgal-studio-action": "all",
						onClick: ce
					}, "批量生成所选表情", 8, Ur),
					p.value ? (F(), B("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ue
					}, "停止")) : R("", !0),
					I("button", {
						type: "button",
						disabled: p.value || !_(i) || !w.value.length,
						"data-stgal-studio-action": "commit",
						onClick: de
					}, " 写入图包（" + x(w.value.length) + "） ", 9, Wr)
				]),
				I("small", Gr, x(O.value), 1),
				h.value ? (F(), B("div", Kr, x(h.value), 1)) : R("", !0)
			]),
			I("section", qr, [(F(!0), B(V, null, j(u.value, (e) => (F(), B("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": C(e).state
			}, [I("div", Yr, [C(e).url ? (F(), B("img", {
				key: 0,
				src: C(e).url,
				alt: e
			}, null, 8, Xr)) : C(e).state === "running" ? (F(), B("span", Zr, "出图中…")) : C(e).state === "error" ? (F(), B("span", Qr, x(C(e).error), 1)) : (F(), B("span", $r, "未生成"))]), I("div", ei, [
				I("b", null, x(e), 1),
				C(e).state === "done" ? (F(), B("label", ti, [N(I("input", {
					"onUpdate:modelValue": (t) => C(e).keep = t,
					type: "checkbox"
				}, null, 8, ni), [[ie, C(e).keep]]), n[27] ||= L(" 保留", -1)])) : R("", !0),
				I("button", {
					type: "button",
					disabled: !T.value,
					title: "换种子重画这一张",
					onClick: (t) => le(e)
				}, "↻", 8, ri)
			])], 8, Jr))), 128))])
		]));
	}
}), ai = "stgal-studio-root", $ = null;
function oi(e, t) {
	if ($) return;
	let n = document.createElement("div");
	n.id = ai, n.className = "stgal-studio-overlay", document.body.appendChild(n), $ = A(ii, {
		host: e,
		settings: t,
		onClose: si
	}), $.mount(n);
}
function si() {
	$?.unmount(), $ = null, document.getElementById(ai)?.remove();
}
// src/ui/settings-panel.ts
var ci = "stgal-settings-panel";
function li(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ui(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function di(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function fi(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(ci)) return;
	let i = document.createElement("div");
	i.id = ci, i.innerHTML = `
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
                <div data-stgal="theme">${Ln(t)}</div>
                <hr>
                <div data-stgal="draw">${_r(t)}</div>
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
		ar(e, t, n.target.checked);
	}), ir((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, m(e), gr(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Ve(t), m(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, m(e), J(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), m(e), J(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, m(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, m(e), G({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, m(e), Fe.value?.refresh();
	}), a("mod-live2d").addEventListener("change", (n) => {
		t.modules.live2d = n.target.checked, m(e), G({
			host: e,
			settings: t
		});
	}), a("mod-challenge").addEventListener("change", (n) => {
		t.modules.challenge = n.target.checked, m(e), G({
			host: e,
			settings: t
		});
	}), a("mod-mahjong").addEventListener("change", (n) => {
		t.modules.mahjong = n.target.checked, m(e), G({
			host: e,
			settings: t
		});
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, m(e), G({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, m(e), G({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, m(e), G({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, m(e), G({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, m(e), G({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => oi(e, t)), zn(a("theme"), e, t), vr(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			mi(e, t, a.settings), di("success", "设置已导入。"), i.remove(), fi(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			di("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				di("success", `已导入角色卡「${await hi(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				di("error", `导入失败：${e.message}`);
			}
			await l(), J(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await ne(i), await l(), J(e, t));
	});
	async function l() {
		try {
			let e = await E();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${li(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${ui(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${li(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${li(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), pi && window.removeEventListener("stgal:packs-changed", pi), pi = () => {
		l(), J(e, t);
	}, window.addEventListener("stgal:packs-changed", pi);
}
var pi = null;
function mi(e, t, n) {
	Object.assign(t, p(n)), m(e), r(t.theme), Ve(t), J(e, t);
}
async function hi(e) {
	let t = Je(new Uint8Array(await e.arrayBuffer()));
	return await D(t), t.characterName;
}
// src/cg/auto.ts
var gi = !1;
async function _i(e, t) {
	if (gi) return 0;
	gi = !0;
	let n = 0;
	try {
		let r = (await ue(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = mt(r.map((e) => de(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!we(e, o)) try {
				await _e(e, t, o, Ct(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		gi = !1;
	}
	return n;
}
function vi(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && _i(e, t);
	});
}
// src/main.ts
async function yi() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Ie();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = h(e);
	r(t.theme), me(e, t);
	let n = {
		openReader: () => {
			t.enabled && tr(e, t);
		},
		closeReader: () => nr()
	};
	Be(e, t, n), hr(e, t, n), fi(e, t, n), ft(e, t), vi(e, t), Re(), await G({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function bi() {
	yi();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, bi) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", bi, { once: !0 }) : bi();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
