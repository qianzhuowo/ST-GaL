import { B as e, F as t, G as n, H as r, K as i, L as a, M as o, N as s, P as c, R as l, U as u, V as d, W as f, j as p, n as m, q as h, r as g, t as _, z as v } from "./modules/settings.js";
import { T as y, et as b, m as x, p as S, rt as C, tt as w, v as T } from "./modules/reactivity.esm-bundler.js";
import { o as E } from "./modules/nai.js";
import { _ as ee, c as D, d as te, h as ne, o as re, r as ie, t as ae } from "./modules/store.js";
import { a as O, n as oe, r as k, t as A } from "./modules/runtime-dom.esm-bundler.js";
import { _ as j, a as M, b as N, d as P, g as F, h as se, i as I, l as L, m as ce, o as R, p as le, r as z, s as B, t as V, u as ue, v as de, y as H } from "./modules/runtime-core.esm-bundler.js";
import { t as fe } from "./modules/chat.js";
import { r as pe } from "./modules/directive-tags.js";
import { a as me, c as he, d as ge, f as _e, h as ve, i as ye, l as be, m as xe, n as Se, p as Ce, r as we, s as Te, t as Ee, u as De } from "./modules/service.js";
import { r as Oe } from "./modules/character-hook.js";
import { t as ke } from "./modules/events.js";
import { t as Ae } from "./modules/bgm-hook.js";
import { n as je, t as U } from "./modules/item-hook.js";
import { n as Me, t as Ne } from "./modules/challenge-hook.js";
import { n as Pe, t as Fe } from "./modules/mahjong-hook.js";
import { t as Ie } from "./modules/live2d-hook.js";
import { t as Le } from "./modules/stats-hook.js";
// src/host/context.ts
function Re() {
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
var ze = /* @__PURE__ */ new Map();
function W(e, t) {
	ze.has(e) || ze.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function G(e) {
	for (let t of ze.values()) {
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
function Be() {
	W("hello", () => import("./modules/hello.js")), W("state", () => import("./modules/state.js")), W("gallery", () => import("./modules/gallery.js")), W("items", () => import("./modules/items.js")), W("bgm", () => import("./modules/bgm.js")), W("profile", () => import("./modules/profile.js")), W("stats", () => import("./modules/stats.js")), W("live2d", () => import("./modules/live2d.js")), W("challenge", () => import("./modules/challenge.js")), W("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var Ve = "stgal-wand-entry";
function He(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Ve)) return;
	let i = document.createElement("div");
	i.id = Ve, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Ue(t);
}
function Ue(e) {
	let t = document.getElementById(Ve);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var We = "igs-character-card", K = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Ge(e) {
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
function Ke(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var qe = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function Je(e, t) {
	let n = [];
	for (let r of Object.values(K(e))) {
		let e = K(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = K(e.files), o = null;
		for (let n of qe) {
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
				let t = Ke(e[n]);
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
function Ye(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${We} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: Ge(n.library),
		images: Je(n.images, i),
		moodGroups: v(n.moodGroups),
		timeGroups: v(n.timeGroups),
		weatherGroups: v(n.weatherGroups),
		spriteLayouts: K(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Xe(e) {
	return Ye(E(e));
}
function Ze(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function Qe(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function $e(t, n, r, i) {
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
	for (let e of l(o)) if (t[e]) return {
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
function et(e, t, n, r, i = "") {
	let a = Qe(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = $e(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = $e(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function tt(t, n, r) {
	let i = String(n ?? "").trim();
	if (!i || !t) return null;
	if (t[i] != null) return i;
	let a = e(i, r.length ? r : [{
		label: i,
		words: []
	}]);
	return a && t[a] != null ? a : null;
}
function nt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function rt(e, t, n) {
	let r = nt(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = tt(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = tt(r.weathers, n.weather, t.weatherGroups);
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
function it(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function at() {
	let e = x([]), t = x(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = a(t, i.moodGroups), n = a(n, i.timeGroups), r = a(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function o(t) {
		let n = [];
		for (let e of t) {
			let t = await D(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, i) {
		t.value;
		let a = Ze(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), re(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t) {
		for (let n of e.value) {
			let e = Qe(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = et(i.library, a, t, n, r);
			if (e.ref) return s(i, e.ref);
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
		let n = i();
		for (let r of e.value) {
			let e = rt(r.library, n, t);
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
var ot = "ST-GaL", st = 1, ct = 0, lt = 40, ut = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function q(e) {
	return e.length > lt ? `${e.slice(0, lt).join("、")}等` : e.join("、");
}
function dt(e) {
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
function ft(e) {
	let t = dt(e);
	return t ? `${ut}\n${t}` : ut;
}
function pt(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? ft(n) : "";
	r.setExtensionPrompt(ot, i, st, t.prompt.depth, !1, ct);
}
// src/prompt/sync.ts
async function J(e, t) {
	let n = [];
	for (let t of it(e)) try {
		let e = await D(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	pt(e, t, n);
}
function mt(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void J(e, t)), J(e, t);
}
// src/stage/script.ts
var ht = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function gt(e) {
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
function _t(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function vt(e, t) {
	let n = { ...ht }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = yt(n, r));
	}
	return n;
}
function yt(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function bt(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && _t(t)) return n;
	}
	return -1;
}
function xt(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && _t(t)) return n;
	}
	return -1;
}
function St(e) {
	return xt(e, e.length);
}
// src/stage/slots.ts
function Ct(e, t) {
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
function wt(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Tt(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(wt(n)) : n.index > t && a.push(wt(n)) : n.floor === r - 1 && n.index < t && i.push(wt(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: vt(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/ui/reader-store.ts
function Et(e, t) {
	let n = T([]), r = x(-1), i = x(t.layout), a = x(!0), o = at(), s = T(/* @__PURE__ */ new Map()), c = x(0), l = z(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = z(() => vt(n.value, r.value)), d = z(() => bt(n.value, r.value) < 0), f = z(() => xt(n.value, r.value) < 0), p = z(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), m = z(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return Ct(e).slots;
	}), h = z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || Oe(r.character)
			});
		}
		return e;
	});
	function _(e) {
		if (!e) return null;
		let t = h.value.get(e);
		return o.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let v = z(() => o.background(u.value).url);
	function y(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: s.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function b(t) {
		let n = y(t);
		if (!n) return null;
		c.value;
		let r = Ee(e, n);
		return {
			target: n,
			url: r ? Se(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: we.get(me(n)) ?? null
		};
	}
	async function S(r) {
		let i = y(r);
		if (i) try {
			await ye(e, t, i, Tt(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function C() {
		let e = bt(n.value, r.value);
		e >= 0 && (r.value = e), a.value = bt(n.value, r.value) < 0;
	}
	function w() {
		let e = xt(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function E() {
		r.value = St(n.value), a.value = !0;
	}
	function ee(n) {
		i.value = n, t.layout = n, g(e);
	}
	async function D() {
		await o.load(it(e));
		let t = await fe(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => {
			let t = pe(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = o.canonicalName(e.character));
			return t;
		});
		n.value = gt(i), (a.value || r.value >= n.value.length) && (r.value = St(n.value));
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
		spriteUrl: _,
		backgroundUrl: v,
		cgView: b,
		generateCgAt: S,
		next: C,
		prev: w,
		jumpToEnd: E,
		setLayout: ee,
		refresh: D
	};
}
// src/ui/CgSlot.vue?vue&type=script&setup=true&lang.ts
var Dt = ["data-stgal-cg-slot", "data-stgal-cg-state"], Ot = ["src", "title"], kt = {
	key: 1,
	class: "stgal-cg-status"
}, At = /* @__PURE__ */ P({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = x(""), r = z(() => t.store.cgView(t.step)), i = z(() => {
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
			class: b(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (F(), B("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Ot)) : R("", !0), i.value === "done" ? e.variant === "stage" ? (F(), B("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: O(o, ["stop"])
		}, "↻")) : R("", !0) : (F(), B("div", kt, [I("span", null, C(a.value), 1), i.value === "empty" || i.value === "error" ? (F(), B("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: O(o, ["stop"])
		}, C(i.value === "error" ? "重试" : "生成插图"), 1)) : R("", !0)]))], 10, Dt));
	}
}), jt = ["data-stgal-item"], Mt = { class: "stgal-item-icon" }, Nt = ["src"], Pt = { key: 1 }, Ft = { class: "stgal-item-info" }, It = { class: "stgal-item-title" }, Lt = { key: 0 }, Rt = {
	key: 0,
	class: "stgal-item-note"
}, zt = ["disabled"], Bt = {
	key: 2,
	class: "stgal-item-error"
}, Vt = /* @__PURE__ */ P({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = x(!1), r = x(""), i = z(() => (je.value, U.value?.url(t.item.name) ?? null)), a = z(() => !!U.value && !je.value[t.item.name]);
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
			class: b(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [I("div", Mt, [i.value ? (F(), B("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Nt)) : (F(), B("span", Pt, "🎁"))]), I("div", Ft, [
			I("div", It, [
				s[0] ||= L("获得 ", -1),
				I("b", null, C(e.item.name), 1),
				s[1] ||= L(),
				e.item.count > 1 ? (F(), B("span", Lt, "×" + C(e.item.count), 1)) : R("", !0)
			]),
			e.item.note ? (F(), B("div", Rt, C(e.item.note), 1)) : R("", !0),
			a.value ? (F(), B("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: O(o, ["stop"])
			}, C(n.value ? "正在画…" : "画物品图"), 9, zt)) : R("", !0),
			r.value ? (F(), B("div", Bt, "出图失败：" + C(r.value), 1)) : R("", !0)
		])], 10, jt));
	}
}), Ht = ["data-stgal-challenge", "data-phase"], Ut = { class: "stgal-challenge-info" }, Wt = { class: "stgal-challenge-title" }, Gt = { class: "stgal-challenge-meta" }, Kt = { key: 0 }, qt = { key: 1 }, Jt = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Yt = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Xt = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Zt = /* @__PURE__ */ P({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (Me.value, Ne.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Ne.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (F(), B("div", {
			class: b(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= I("div", { class: "stgal-challenge-icon" }, "⚔", -1), I("div", Ut, [
			I("div", Wt, [r[0] ||= L("挑战 ", -1), I("b", null, C(e.challenge.event), 1)]),
			I("div", Gt, [e.challenge.domain ? (F(), B("span", Kt, C(e.challenge.domain), 1)) : R("", !0), e.challenge.difficulty ? (F(), B("span", qt, "难度：" + C(e.challenge.difficulty), 1)) : R("", !0)]),
			n.value?.phase === "settled" ? (F(), B("div", Jt, "结果：" + C(n.value.outcome), 1)) : n.value?.phase === "pending" ? (F(), B("div", Yt, "已打完（" + C(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (F(), B("div", Xt, "扩展更新后这局无法继续，只能重打")) : R("", !0),
			i.value ? (F(), B("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: O(a, ["stop"])
			}, C(i.value), 1)) : R("", !0)
		])], 10, Ht));
	}
}), Qt = ["data-phase"], $t = { class: "stgal-challenge-info" }, en = { class: "stgal-challenge-meta" }, tn = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, nn = {
	key: 1,
	class: "stgal-challenge-outcome"
}, rn = {
	key: 2,
	class: "stgal-challenge-outcome"
}, an = {
	key: 3,
	class: "stgal-challenge-outcome"
}, on = /* @__PURE__ */ P({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (Pe.value, Fe.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = z(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Fe.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (F(), B("div", {
			class: b(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= I("div", { class: "stgal-challenge-icon" }, "🀄", -1), I("div", $t, [
			r[0] ||= I("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			I("div", en, [I("span", null, "对手：" + C(a.value), 1)]),
			n.value?.phase === "settled" ? (F(), B("div", tn, "结果：" + C(n.value.note), 1)) : n.value?.phase === "pending" ? (F(), B("div", nn, "已打完（" + C(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (F(), B("div", rn, C(n.value.note), 1)) : n.value?.phase === "stale" ? (F(), B("div", an, "扩展更新后这局无法继续，只能重开")) : R("", !0),
			i.value ? (F(), B("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: O(o, ["stop"])
			}, C(i.value), 1)) : R("", !0)
		])], 10, Qt));
	}
});
// src/modules/live2d/frame.ts
function sn(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + cn.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function cn(e) {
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
var ln = ["srcdoc", "data-stgal-live2d-ready"], un = 45e3, dn = /* @__PURE__ */ P({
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
		let n = e, r = t, i = x(null), a = x(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = sn(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return se(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), un), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), H(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), ce(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (F(), B("iframe", {
			ref_key: "frame",
			ref: i,
			class: b(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: y(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, ln));
	}
});
// src/skins/slice-scale.ts
function fn(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function pn(e) {
	let t = () => fn(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var mn = {
	key: 1,
	class: "stgal-adv-scene"
}, hn = { class: "stgal-adv-cast" }, gn = ["data-stgal-actor"], _n = ["src", "alt"], vn = { key: 2 }, yn = {
	key: 6,
	class: "igs-dialog-layer"
}, bn = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], xn = {
	key: 0,
	class: "igs-speaker"
}, Sn = ["data-igs-wait"], Cn = /* @__PURE__ */ P({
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
		}), s = z(() => d.value), c = x(null);
		H([c, s], ([e], t, n) => {
			e && n(pn(e).stop);
		}, { flush: "post" });
		let l = z(() => {
			let e = n.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : r.value.left === t.character ? "left" : r.value.right === t.character ? "right" : null;
		});
		function u() {
			let e = i.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let f = x(/* @__PURE__ */ new Set()), p = x(null), m = z(() => {
			let e = n.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (p.value = e.character), p.value;
		});
		function h(e) {
			let n = Ie.value;
			if (!n || !e || e !== m.value || f.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function g(e, t) {
			f.value = /* @__PURE__ */ new Set([...f.value, e]), Ie.value?.markFailed(e, t);
		}
		return (t, i) => (F(), B("div", {
			class: "stgal-adv",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (F(), B("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: w({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : R("", !0),
			u() ? (F(), B("div", mn, C(u()), 1)) : R("", !0),
			I("div", hn, [(F(), B(V, null, j(["left", "right"], (t) => (F(), B(V, { key: t }, [r.value[t] ? (F(), B("div", {
				key: 0,
				class: b(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": l.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(r.value[t])
				}]]),
				"data-stgal-actor": r.value[t]
			}, [h(r.value[t]) ? (F(), M(dn, {
				key: h(r.value[t]).binding.modelId,
				binding: h(r.value[t]).binding,
				action: h(r.value[t]).action,
				runtime: h(r.value[t]).provider.runtime(),
				load: h(r.value[t]).provider.load,
				onFail: (e) => g(r.value[t], e)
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
			}, null, 8, _n)) : (F(), B("span", vn, C(r.value[t]), 1))], 10, gn)) : R("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (F(), M(At, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : n.value?.event.kind === "item" ? (F(), M(Vt, {
				key: n.value.index,
				item: n.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : n.value?.event.kind === "challenge" ? (F(), M(Zt, {
				key: n.value.index,
				challenge: n.value.event,
				floor: n.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : n.value?.event.kind === "mahjong" ? (F(), M(on, {
				key: n.value.index,
				mahjong: n.value.event,
				floor: n.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : R("", !0),
			n.value?.event.kind !== "image" && n.value?.event.kind !== "item" && n.value?.event.kind !== "challenge" && n.value?.event.kind !== "mahjong" ? (F(), B("div", yn, [i[2] ||= I("div", { class: "igs-dialog-gradient-veil" }, null, -1), I("div", {
				ref_key: "dialogEl",
				ref: c,
				class: "igs-dialog",
				"data-igs-dialog-skin": s.value,
				"data-igs-has-speaker": a.value ? "1" : void 0,
				"data-igs-kind": n.value?.event.kind === "say" || n.value?.event.kind === "thought" || n.value?.event.kind === "narration" ? n.value.event.kind : void 0
			}, [
				a.value ? (F(), B("div", xn, C(a.value), 1)) : R("", !0),
				I("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : ""
				}, C(o.value), 9, Sn),
				i[1] ||= I("div", { class: "igs-controls" }, null, -1)
			], 8, bn)])) : R("", !0)
		]));
	}
}), wn = { class: "stgal-nvl-side stgal-nvl-side-left" }, Tn = ["data-stgal-actor"], En = ["src", "alt"], Dn = { key: 1 }, On = {
	key: 0,
	class: "stgal-nvl-name"
}, kn = {
	key: 5,
	class: "stgal-nvl-text"
}, An = { class: "stgal-nvl-side stgal-nvl-side-right" }, jn = ["data-stgal-actor"], Mn = ["src", "alt"], Nn = { key: 1 }, Pn = /* @__PURE__ */ P({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.slots.value), r = z(() => t.store.visibleHistory.value), i = z(() => t.store.current.value), a = z(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = x(null);
		H(() => t.store.cursor.value, async () => {
			await le(), o.value?.scrollTo({ top: o.value.scrollHeight });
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
				style: w({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : R("", !0),
			I("div", wn, [n.value.left ? (F(), B("div", {
				key: 0,
				class: b(["stgal-nvl-sprite", {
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
			}, null, 8, En)) : (F(), B("span", Dn, C(n.value.left), 1))], 10, Tn)) : R("", !0)]),
			I("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(F(!0), B(V, null, j(r.value, (t) => (F(), B("div", {
				key: t.index,
				class: b(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (F(), B("span", On, C(s(t)), 1)) : R("", !0), t.event.kind === "image" ? (F(), M(At, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (F(), M(Vt, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (F(), M(Zt, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (F(), M(on, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (F(), B("span", kn, C(c(t)), 1))], 2))), 128))], 512),
			I("div", An, [n.value.right ? (F(), B("div", {
				key: 0,
				class: b(["stgal-nvl-sprite", {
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
			}, null, 8, Mn)) : (F(), B("span", Nn, C(n.value.right), 1))], 10, jn)) : R("", !0)])
		]));
	}
}), Fn = { class: "stgal-log" }, In = ["onClick"], Ln = {
	key: 0,
	class: "stgal-log-name"
}, Rn = {
	key: 5,
	class: "stgal-log-text"
}, zn = /* @__PURE__ */ P({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.steps.value.filter(_t));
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
		return (t, o) => (F(), B("div", Fn, [(F(!0), B(V, null, j(n.value, (t) => (F(), B("div", {
			key: t.index,
			class: b(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (F(), B("span", Ln, C(r(t)), 1)) : R("", !0), t.event.kind === "image" ? (F(), M(At, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (F(), M(Vt, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (F(), M(Zt, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (F(), M(on, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (F(), B("span", Rn, C(i(t)), 1))], 10, In))), 128))]));
	}
});
// src/ui/theme-panel.ts
function Bn(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Vn(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${f.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Bn(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Bn(n(t.skin).desc)}</div>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Bn(t.customCss)}</textarea>
        </details>
    `;
}
function Hn(e, t, n) {
	t.theme = u({
		...t.theme,
		...n
	}), r(t.theme), g(e);
}
function Un(e, t, r) {
	let i = (e) => Hn(t, r, e), a = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), o = (t, n) => {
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
var Wn = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, Gn = ["data-igs-dialog-skin", "data-igs-dread"], Kn = { class: "stgal-stage-bar" }, qn = { class: "stgal-layout-switch" }, Jn = ["data-stgal-layout", "onClick"], Yn = { class: "stgal-stage-controls" }, Xn = ["value"], Zn = ["value", "title"], Qn = ["disabled"], $n = ["disabled"], er = ["disabled"], tr = { class: "stgal-stage-body" }, nr = {
	key: 1,
	class: "stgal-empty"
}, rr = /* @__PURE__ */ P({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = Et(r.host, r.settings), o = ue(() => import("./modules/HudBar.js")), s = r.settings.modules.hud === !0, c = z(() => [a.slots.value.left, a.slots.value.right]);
		H([
			a.steps,
			a.cursor,
			Ae
		], () => Ae.value?.update(a.steps.value, a.cursor.value), { immediate: !0 });
		let l = z(() => n(d.value)), u = x(null);
		H([u, () => l.value.id], ([e], t, n) => {
			e && n(h(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let p = z(() => l.value.dread === void 0 ? void 0 : String(l.value.dread));
		function m(e) {
			Hn(r.host, r.settings, { skin: e.target.value });
		}
		let g = [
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
		], _ = z(() => {
			switch (a.layout.value) {
				case "nvl": return Pn;
				case "log": return zn;
				default: return Cn;
			}
		});
		function v(e) {
			e.key === "Escape" ? i("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), a.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), a.prev()) : e.key === "End" && (e.preventDefault(), a.jumpToEnd());
		}
		let S = null;
		return se(() => {
			a.refresh(), S = ke(r.host, () => void a.refresh()), document.addEventListener("keydown", v);
		}), ce(() => {
			Ae.value?.stop(), S?.(), document.removeEventListener("keydown", v);
		}), (e, t) => (F(), B("div", Wn, [I("div", {
			ref_key: "stageEl",
			ref: u,
			class: "stgal-stage",
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": p.value
		}, [I("header", Kn, [
			t[5] ||= I("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			I("nav", qn, [(F(), B(V, null, j(g, (e) => I("button", {
				key: e.kind,
				type: "button",
				class: b(["stgal-layout-btn", { "stgal-layout-btn-active": y(a).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => y(a).setLayout(e.kind)
			}, C(e.label), 11, Jn)), 64))]),
			I("div", Yn, [
				I("select", {
					class: "stgal-skin-switch",
					title: "对话框皮肤",
					"aria-label": "对话框皮肤",
					value: l.value.id,
					onChange: m,
					onKeydown: t[0] ||= O(() => {}, ["stop"])
				}, [(F(!0), B(V, null, j(y(f), (e) => (F(), B("option", {
					key: e.id,
					value: e.id,
					title: e.desc
				}, C(e.name), 9, Zn))), 128))], 40, Xn),
				I("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: y(a).atStart.value,
					onClick: t[1] ||= (e) => y(a).prev()
				}, "⟨", 8, Qn),
				I("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: y(a).atEnd.value,
					onClick: t[2] ||= (e) => y(a).next()
				}, "⟩", 8, $n),
				I("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: y(a).atEnd.value,
					onClick: t[3] ||= (e) => y(a).jumpToEnd()
				}, "⇥", 8, er),
				I("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[4] ||= (e) => i("close")
				}, "×")
			])
		]), I("main", tr, [
			t[6] ||= I("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			s ? (F(), M(y(o), {
				key: 0,
				scene: y(a).scene.value,
				cast: c.value
			}, null, 8, ["scene", "cast"])) : R("", !0),
			(F(), M(de(_.value), { store: y(a) }, null, 8, ["store"])),
			y(a).steps.value.length ? R("", !0) : (F(), B("div", nr, "当前聊天没有可演出的内容。"))
		])], 8, Gn)]));
	}
}), ir = "stgal-root", Y = null;
function ar(e, t) {
	if (document.getElementById(ir)) return;
	let n = document.createElement("div");
	n.id = ir, document.body.appendChild(n), Y = A(rr, {
		host: e,
		settings: t,
		onClose: () => or()
	}), Y.mount(n);
}
function or() {
	Y &&= (Y.unmount(), null), document.getElementById(ir)?.remove();
}
// src/host/power.ts
var sr = /* @__PURE__ */ new Set();
function cr(e) {
	return sr.add(e), () => sr.delete(e);
}
async function lr(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, g(e), n || or();
		for (let e of sr) e(n);
		await J(e, t), await G({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var ur = "stgal-qr", dr = "ST-Gal", fr = null, pr = null;
function mr() {
	pr?.remove(), pr = null;
}
function hr(e, t) {
	mr();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", mr);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), mr(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), pr = n;
}
function gr() {
	let e = document.getElementById("extensions-settings-button")?.querySelector(".drawer-toggle"), t = document.getElementById("rm_extensions_block");
	e && t && !t.classList.contains("openDrawer") && e.click();
	let n = document.getElementById("stgal-settings-panel"), r = n?.querySelector(".inline-drawer-content");
	n && r && getComputedStyle(r).display === "none" && n.querySelector(".inline-drawer-toggle")?.click(), setTimeout(() => n?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	}), 300);
}
function _r() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function vr(e, t, n) {
	let r = document.createElement("div");
	r.id = ur, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${dr}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void lr(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void lr(e, t, !0)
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
			run: gr
		}
	];
	return i.addEventListener("click", (e) => {
		t.enabled ? n.openReader() : hr(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), hr(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), hr(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function yr(e, t, n) {
	let r = document.getElementById(ur);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = _r();
	i && (r && r.parentElement === i || (r?.remove(), i.append(vr(e, t, n))));
}
function br(e, t, n) {
	if (fr) return;
	let r = () => yr(e, t, n);
	fr = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && fr.observe(i, {
		childList: !0,
		subtree: !0
	}), fr.observe(document.body, { childList: !0 }), cr(() => document.getElementById(ur)?.stgalSync?.()), r();
}
function xr(e, t, n) {
	yr(e, t, n);
}
// src/ui/draw-panel.ts
function X(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Sr(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${X(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${X(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${X(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${X(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Cr(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of he()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : X(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Ce();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = ve(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${X(e.version)} 可用 · 白名单 ${X(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Ce();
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
			await xe(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await _e(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${X(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = m({
			...n,
			draw: n.draw
		}).draw, g(t), o();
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
			let r = await De(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && ae(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${X(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), _e(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = m({
			...n,
			cg: n.cg
		}).cg, g(t);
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
var wr = {
	tolerance: 40,
	feather: !0
};
function Tr(e, t, n) {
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
function Er(e, t, n, r = wr) {
	let [i, a, o] = Tr(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Dr(e, t = wr) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Er(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function Or(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function kr(e, n, r, i, a, s, c) {
	let l = o(n, r), u = await be(e, {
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
		blob: a ? await Dr(u.blob, a) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: l,
		channel: u.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var Ar = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, jr = { class: "stgal-studio-head" }, Mr = { class: "stgal-studio-card" }, Nr = { class: "stgal-studio-form" }, Pr = { class: "stgal-studio-row" }, Fr = ["value"], Ir = ["value"], Lr = { class: "stgal-studio-row" }, Rr = { class: "stgal-studio-row stgal-studio-row-top" }, zr = { class: "stgal-studio-row" }, Br = { class: "stgal-studio-row" }, Vr = ["disabled"], Hr = { class: "stgal-studio-row" }, Ur = ["disabled"], Wr = { class: "stgal-studio-moods" }, Gr = ["value"], Kr = { class: "stgal-studio-actions" }, qr = ["disabled"], Jr = ["disabled"], Yr = ["disabled"], Xr = { "data-stgal-studio-mode": "" }, Zr = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Qr = { class: "stgal-studio-grid" }, $r = ["data-stgal-studio-cell", "data-stgal-studio-state"], ei = { class: "stgal-studio-thumb" }, ti = ["src", "alt"], ni = { key: 1 }, ri = {
	key: 2,
	class: "stgal-studio-error"
}, ii = { key: 3 }, ai = { class: "stgal-studio-cell-bar" }, oi = { key: 0 }, si = ["onUpdate:modelValue"], ci = ["disabled", "onClick"], Z = "平和", li = /* @__PURE__ */ P({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = it(n.host)[0] ?? "", a = n.settings.studio, o = x(a.dna[0]?.name ?? ""), l = S(structuredClone(a.dna[0] ?? s(""))), u = x([...a.moods]), d = S(/* @__PURE__ */ new Map()), f = x(!1), m = x(""), h = x(null), _ = x(""), v = null, b = (e) => {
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
		}, w = z(() => [...d].filter(([, e]) => e.state === "done" && e.keep && e.blob)), T = z(() => !f.value && !!l.name.trim() && !!l.appearance.trim());
		function E() {
			let e = c(l);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...u.value], g(n.host);
		}
		function D() {
			for (let e of d.values()) e.url && URL.revokeObjectURL(e.url);
			d.clear();
		}
		function te(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(l, structuredClone(t ?? s(""))), o.value = t?.name ?? "", D();
		}
		function ne() {
			l.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function re() {
			let e = await Te(n.settings);
			h.value = e ? e.img2img : null, _.value = e?.label ?? "";
		}
		let ie = z(() => h.value === null ? "没有可用的出图通道" : h.value ? `图生图差分（${_.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${_.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function ae(e) {
			let t = d.get(Z);
			return t?.state === "done" && t.raw && t.key === Or(e) ? t.raw : null;
		}
		async function O(e, t) {
			let r = b(e);
			r.state = "running", r.error = "";
			try {
				let i = c(l);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, s = e !== Z && h.value ? ae(i) : null;
				if (e !== Z && h.value && !s) throw Error("请先画底图（平和）");
				let u = s ? {
					blob: s,
					strength: a.strength
				} : void 0, d = await kr(n.settings, i, e, t, o, v?.signal, u);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(d.blob),
					blob: d.blob,
					raw: d.raw,
					key: Or(i),
					seed: d.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function A(e, t) {
			if (T.value) {
				E(), f.value = !0, m.value = "", v = new AbortController();
				try {
					await re();
					for (let n of e) if (v.signal.aborted || (await O(n, t(n)), n === Z && h.value && b(n).state !== "done")) break;
				} finally {
					f.value = !1, v = null;
				}
			}
		}
		let M = () => A([Z], () => 0);
		function P() {
			let e = c(l), t = u.value.filter((e) => e !== Z && b(e).state !== "done");
			return A(!e || !ae(e) || u.value.includes(Z) && b(Z).state !== "done" ? [Z, ...t] : t, () => 0);
		}
		async function le(e) {
			await A([e], () => b(e).attempt + 1), e === Z && h.value && [...d].some(([e, t]) => e !== Z && t.state === "done") && (m.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ue = () => v?.abort();
		async function de() {
			if (!f.value && i && w.value.length) {
				E(), f.value = !0;
				try {
					let e = w.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ee(i, l.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), m.value = `已写入「${i}」图包：${l.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					m.value = `写入失败：${e?.message ?? e}`;
				} finally {
					f.value = !1;
				}
			}
		}
		return H(u, () => {
			a.moods = [...u.value], g(n.host);
		}), se(() => void re()), ce(() => {
			v?.abort(), D();
		}), (t, n) => (F(), B("div", Ar, [
			I("header", jr, [
				n[15] ||= I("b", null, "立绘工坊", -1),
				I("span", Mr, "写入角色卡：" + C(y(i) || "（未打开角色聊天）"), 1),
				I("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			I("section", Nr, [
				I("div", Pr, [n[17] ||= I("label", null, "已存角色", -1), I("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => te(e.target.value)
				}, [n[16] ||= I("option", { value: "" }, "（新角色）", -1), (F(!0), B(V, null, j(y(a).dna, (e) => (F(), B("option", {
					key: e.name,
					value: e.name
				}, C(e.name), 9, Ir))), 128))], 40, Fr)]),
				I("div", Lr, [n[18] ||= I("label", null, "角色名", -1), N(I("input", {
					"onUpdate:modelValue": n[2] ||= (e) => l.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[k, l.name]])]),
				I("div", Rr, [n[19] ||= I("label", null, "外观标签", -1), N(I("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => l.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[k, l.appearance]])]),
				I("div", zr, [n[20] ||= I("label", null, "负面词", -1), N(I("input", {
					"onUpdate:modelValue": n[4] ||= (e) => l.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[k, l.negativePrompt]])]),
				I("div", Br, [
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
						disabled: f.value,
						onClick: ne
					}, "🎲", 8, Vr)
				]),
				I("div", Hr, [
					I("label", null, [N(I("input", {
						"onUpdate:modelValue": n[8] ||= (e) => y(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => y(g)(e.host)
					}, null, 544), [[oe, y(a).cutout]]), n[24] ||= L(" 抠除纯色背景", -1)]),
					n[25] ||= I("label", null, "容差", -1),
					N(I("input", {
						"onUpdate:modelValue": n[10] ||= (e) => y(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => y(g)(e.host)
					}, null, 544), [[
						k,
						y(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= I("label", null, "差分强度", -1),
					N(I("input", {
						"onUpdate:modelValue": n[12] ||= (e) => y(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: h.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => y(g)(e.host)
					}, null, 40, Ur), [[
						k,
						y(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				I("div", Wr, [(F(!0), B(V, null, j(y(p), (e) => (F(), B("label", { key: e }, [N(I("input", {
					"onUpdate:modelValue": n[14] ||= (e) => u.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Gr), [[oe, u.value]]), L(" " + C(e), 1)]))), 128))]),
				I("div", Kr, [
					I("button", {
						type: "button",
						disabled: !T.value,
						"data-stgal-studio-action": "base",
						onClick: M
					}, "试画底图（平和）", 8, qr),
					I("button", {
						type: "button",
						disabled: !T.value,
						"data-stgal-studio-action": "all",
						onClick: P
					}, "批量生成所选表情", 8, Jr),
					f.value ? (F(), B("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ue
					}, "停止")) : R("", !0),
					I("button", {
						type: "button",
						disabled: f.value || !y(i) || !w.value.length,
						"data-stgal-studio-action": "commit",
						onClick: de
					}, " 写入图包（" + C(w.value.length) + "） ", 9, Yr)
				]),
				I("small", Xr, C(ie.value), 1),
				m.value ? (F(), B("div", Zr, C(m.value), 1)) : R("", !0)
			]),
			I("section", Qr, [(F(!0), B(V, null, j(u.value, (e) => (F(), B("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": b(e).state
			}, [I("div", ei, [b(e).url ? (F(), B("img", {
				key: 0,
				src: b(e).url,
				alt: e
			}, null, 8, ti)) : b(e).state === "running" ? (F(), B("span", ni, "出图中…")) : b(e).state === "error" ? (F(), B("span", ri, C(b(e).error), 1)) : (F(), B("span", ii, "未生成"))]), I("div", ai, [
				I("b", null, C(e), 1),
				b(e).state === "done" ? (F(), B("label", oi, [N(I("input", {
					"onUpdate:modelValue": (t) => b(e).keep = t,
					type: "checkbox"
				}, null, 8, si), [[oe, b(e).keep]]), n[27] ||= L(" 保留", -1)])) : R("", !0),
				I("button", {
					type: "button",
					disabled: !T.value,
					title: "换种子重画这一张",
					onClick: (t) => le(e)
				}, "↻", 8, ci)
			])], 8, $r))), 128))])
		]));
	}
}), ui = "stgal-studio-root", Q = null;
function di(e, t) {
	if (Q) return;
	let n = document.createElement("div");
	n.id = ui, n.className = "stgal-studio-overlay", document.body.appendChild(n), Q = A(li, {
		host: e,
		settings: t,
		onClose: fi
	}), Q.mount(n);
}
function fi() {
	Q?.unmount(), Q = null, document.getElementById(ui)?.remove();
}
// src/ui/settings-panel.ts
var pi = "stgal-settings-panel";
function mi(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function hi(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function gi(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function _i(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(pi)) return;
	let i = document.createElement("div");
	i.id = pi, i.innerHTML = `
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
                <div data-stgal="theme">${Vn(t)}</div>
                <hr>
                <div data-stgal="draw">${Sr(t)}</div>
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
		lr(e, t, n.target.checked);
	}), cr((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, g(e), xr(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Ue(t), g(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, g(e), J(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), g(e), J(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, g(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, g(e), G({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, g(e), Le.value?.refresh();
	}), a("mod-live2d").addEventListener("change", (n) => {
		t.modules.live2d = n.target.checked, g(e), G({
			host: e,
			settings: t
		});
	}), a("mod-challenge").addEventListener("change", (n) => {
		t.modules.challenge = n.target.checked, g(e), G({
			host: e,
			settings: t
		});
	}), a("mod-mahjong").addEventListener("change", (n) => {
		t.modules.mahjong = n.target.checked, g(e), G({
			host: e,
			settings: t
		});
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, g(e), G({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, g(e), G({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, g(e), G({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, g(e), G({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, g(e), G({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => di(e, t)), Un(a("theme"), e, t), Cr(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			vi(e, t, a.settings), gi("success", "设置已导入。"), i.remove(), _i(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			gi("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				gi("success", `已导入角色卡「${await yi(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				gi("error", `导入失败：${e.message}`);
			}
			await l(), J(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await ie(i), await l(), J(e, t));
	});
	async function l() {
		try {
			let e = await te();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${mi(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${hi(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${mi(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${mi(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), $ && window.removeEventListener("stgal:packs-changed", $), $ = () => {
		l(), J(e, t);
	}, window.addEventListener("stgal:packs-changed", $);
}
var $ = null;
function vi(e, t, n) {
	Object.assign(t, m(n)), g(e), r(t.theme), Ue(t), J(e, t);
}
async function yi(e) {
	let t = Xe(new Uint8Array(await e.arrayBuffer()));
	return await ne(t), t.characterName;
}
// src/cg/auto.ts
var bi = !1;
async function xi(e, t) {
	if (bi) return 0;
	bi = !0;
	let n = 0;
	try {
		let r = (await fe(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = gt(r.map((e) => pe(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Ee(e, o)) try {
				await ye(e, t, o, Tt(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		bi = !1;
	}
	return n;
}
function Si(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && xi(e, t);
	});
}
// src/main.ts
async function Ci() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Re();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = _(e);
	i(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), r(t.theme), ge(e, t);
	let n = {
		openReader: () => {
			t.enabled && ar(e, t);
		},
		closeReader: () => or()
	};
	He(e, t, n), br(e, t, n), _i(e, t, n), mt(e, t), Si(e, t), Be(), await G({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function wi() {
	Ci();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, wi) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", wi, { once: !0 }) : wi();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
