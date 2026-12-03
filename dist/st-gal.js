import { B as e, F as t, G as n, H as r, I as i, J as a, K as o, L as s, P as c, R as l, U as u, V as d, W as f, X as p, Y as m, a as h, i as g, n as _, o as v, q as y, r as b, t as x } from "./modules/settings.js";
import { T as S, et as C, m as w, p as ee, rt as T, tt as E, v as D } from "./modules/reactivity.esm-bundler.js";
import { o as te } from "./modules/nai.js";
import { _ as ne, c as re, d as ie, h as ae, o as oe, r as O, t as se } from "./modules/store.js";
import { i as ce, n as le, o as k, r as A, t as ue } from "./modules/runtime-dom.esm-bundler.js";
import { S as j, _ as M, a as N, b as de, d as P, g as fe, h as pe, i as F, l as I, m as me, o as L, p as he, r as R, s as z, t as B, u as ge, v as _e, x as V, y as H } from "./modules/runtime-core.esm-bundler.js";
import { t as ve } from "./modules/chat.js";
import { r as ye } from "./modules/directive-tags.js";
import { a as be, c as xe, d as Se, f as Ce, h as we, i as Te, l as Ee, m as De, n as Oe, p as ke, r as Ae, s as je, t as Me, u as Ne } from "./modules/service.js";
import { r as Pe } from "./modules/character-hook.js";
import { t as Fe } from "./modules/events.js";
import { t as Ie } from "./modules/bgm-hook.js";
import { n as Le, t as Re } from "./modules/item-hook.js";
import { n as ze, t as Be } from "./modules/challenge-hook.js";
import { n as Ve, t as He } from "./modules/mahjong-hook.js";
import { t as Ue } from "./modules/live2d-hook.js";
import { t as We } from "./modules/stats-hook.js";
// src/host/context.ts
function Ge() {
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
var Ke = /* @__PURE__ */ new Map();
function U(e, t) {
	Ke.has(e) || Ke.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function W(e) {
	for (let t of Ke.values()) {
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
function qe() {
	U("hello", () => import("./modules/hello.js")), U("state", () => import("./modules/state.js")), U("gallery", () => import("./modules/gallery.js")), U("items", () => import("./modules/items.js")), U("bgm", () => import("./modules/bgm.js")), U("profile", () => import("./modules/profile.js")), U("stats", () => import("./modules/stats.js")), U("live2d", () => import("./modules/live2d.js")), U("challenge", () => import("./modules/challenge.js")), U("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var Je = "stgal-wand-entry";
function Ye(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Je)) return;
	let i = document.createElement("div");
	i.id = Je, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Xe(t);
}
function Xe(e) {
	let t = document.getElementById(Je);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Ze = "igs-character-card", G = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Qe(e) {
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
function $e(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var et = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function tt(e, t) {
	let n = [];
	for (let r of Object.values(G(e))) {
		let e = G(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = G(e.files), o = null;
		for (let n of et) {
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
				let t = $e(e[n]);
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
function nt(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Ze} 图包`);
	let i = String(n.characterName ?? "").trim();
	if (!i) throw Error("图包未填写目标角色卡名（characterName）");
	let a = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: i,
		library: Qe(n.library),
		images: tt(n.images, a),
		moodGroups: r(n.moodGroups),
		timeGroups: r(n.timeGroups),
		weatherGroups: r(n.weatherGroups),
		spriteLayouts: G(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function rt(e) {
	return nt(te(e));
}
function it(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function at(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function ot(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = u(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of d(a)) if (e[t]) return {
		ref: e[t],
		slot: t,
		quality: "tier-fallback"
	};
	if (r && e.默认) return {
		ref: e.默认,
		slot: "默认",
		quality: "default"
	};
	if (e.平和) return {
		ref: e.平和,
		slot: "平和",
		quality: "calm"
	};
	let o = Object.keys(e).find((t) => e[t]);
	return o ? {
		ref: e[o],
		slot: o,
		quality: "any"
	} : null;
}
function st(e, t, n, r, i = "") {
	let a = at(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = ot(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = ot(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function ct(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = u(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function lt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function ut(e, t, n) {
	let r = lt(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = ct(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = ct(r.weathers, n.weather, t.weatherGroups);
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
function dt(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function ft() {
	let t = w([]), n = w(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	function a() {
		let n = [], r = [], i = [];
		for (let a of t.value) n = e(n, a.moodGroups), r = e(r, a.timeGroups), i = e(i, a.weatherGroups);
		return {
			moodGroups: n,
			timeGroups: r,
			weatherGroups: i
		};
	}
	async function o(e) {
		let n = [];
		for (let t of e) {
			let e = await re(t);
			e && n.push(e);
		}
		t.value = n;
	}
	function s(e, t) {
		n.value;
		let a = it(t);
		if (!a) return {
			url: t,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = r.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), oe(e.characterName, a).then((e) => {
			e && r.set(o, URL.createObjectURL(e)), i.delete(o), n.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(e) {
		for (let n of t.value) {
			let t = at(n.library, e);
			if (t) return t;
		}
		return e;
	}
	function l(e, n, r = "") {
		let i = a();
		for (let a of t.value) {
			let t = st(a.library, i, e, n, r);
			if (t.ref) return s(a, t.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function u(e) {
		if (!e.location && !e.time) return {
			url: null,
			pending: !1
		};
		let n = a();
		for (let r of t.value) {
			let t = ut(r.library, n, e);
			if (t.ref) return s(r, t.ref);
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
		packs: t,
		version: n,
		load: o,
		canonicalName: c,
		sprite: l,
		background: u,
		dispose: d
	};
}
// src/prompt/inject.ts
var pt = "ST-GaL", mt = 1, ht = 0, gt = 40, _t = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function K(e) {
	return e.length > gt ? `${e.slice(0, gt).join("、")}等` : e.join("、");
}
function vt(e) {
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
function yt(e) {
	let t = vt(e);
	return t ? `${_t}\n${t}` : _t;
}
function bt(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? yt(n) : "";
	r.setExtensionPrompt(pt, i, mt, t.prompt.depth, !1, ht);
}
// src/prompt/sync.ts
async function q(e, t) {
	let n = [];
	for (let t of dt(e)) try {
		let e = await re(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	bt(e, t, n);
}
function xt(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void q(e, t)), q(e, t);
}
// src/stage/script.ts
var St = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function Ct(e) {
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
function wt(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function Tt(e, t) {
	let n = { ...St }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Et(n, r));
	}
	return n;
}
function Et(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Dt(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && wt(t)) return n;
	}
	return -1;
}
function Ot(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && wt(t)) return n;
	}
	return -1;
}
function kt(e) {
	return Ot(e, e.length);
}
// src/stage/slots.ts
function At(e, t) {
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
function jt(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Mt(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(jt(n)) : n.index > t && a.push(jt(n)) : n.floor === r - 1 && n.index < t && i.push(jt(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: Tt(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/ui/reader-store.ts
var Nt = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Pt(e) {
	return !e || !Nt.has(e.kind);
}
function Ft(e, t) {
	let n = D([]), r = w(-1), i = w(t.layout), a = w(!0), o = ft(), s = D(/* @__PURE__ */ new Map()), c = w(0), l = R(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = R(() => Tt(n.value, r.value)), d = R(() => Dt(n.value, r.value) < 0), f = R(() => Ot(n.value, r.value) < 0), p = R(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), m = R(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return At(e).slots;
	}), h = R(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || Pe(r.character)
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
		let r = Me(e, n);
		return {
			target: n,
			url: r ? Oe(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Ae.get(be(n)) ?? null
		};
	}
	async function x(r) {
		let i = v(r);
		if (i) try {
			await Te(e, t, i, Mt(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function S() {
		let e = Dt(n.value, r.value);
		e >= 0 && (r.value = e), a.value = Dt(n.value, r.value) < 0;
	}
	function C() {
		let e = Ot(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function ee() {
		r.value = kt(n.value), a.value = !0;
	}
	function T(n) {
		i.value = n, t.layout = n, b(e);
	}
	async function E() {
		await o.load(dt(e));
		let t = await ve(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => {
			let t = ye(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = o.canonicalName(e.character));
			return t;
		});
		n.value = Ct(i), (a.value || r.value >= n.value.length) && (r.value = kt(n.value));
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
		jumpToEnd: ee,
		setLayout: T,
		refresh: E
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
}), It = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>"
}), Y = (e) => () => e, X = (e) => () => e, Lt = [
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
		icon: X(It.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? It.hideOn : J.hide,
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
		icon: X(It.skin)
	},
	{
		id: "profile",
		title: Y("人物资料"),
		icon: X(It.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	}
];
for (let e of Lt) if (!g.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var Rt = new Map(Lt.map((e) => [e.id, e]));
function zt(e, t) {
	let n = Rt.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Bt = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Vt(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ht(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${y.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Vt(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Vt(a(t.skin).desc)}</div>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Vt(t.customCss)}</textarea>
        </details>
    `;
}
function Ut(e, t, r) {
	t.theme = o({
		...t.theme,
		...r
	}), n(t.theme), b(e);
}
function Wt(e, t, n) {
	let r = (e) => Ut(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), o = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, s = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), o(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), o("skinDesc", a(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
	}), s("skinScale", (e) => `${Math.round(e.skinScale * 100)}%`), s("fontScale", (e) => `${Math.round(e.fontScale * 100)}%`), s("spriteHeight", (e) => `${e.spriteHeight}%`);
	let c = (e, t, a) => {
		i(t).addEventListener("input", (t) => {
			let i = t.target.value;
			r({ veil: {
				...n.theme.veil,
				[e]: a ? Number(i) : i
			} });
		});
	};
	c("color", "veilColor", !1), c("height", "veilHeight", !0), c("opacity", "veilOpacity", !0);
	let l = null;
	i("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		l && clearTimeout(l), l = setTimeout(() => r({ customCss: t }), 300);
	});
}
// src/ui/toolbar/ToolbarItem.vue?vue&type=script&setup=true&lang.ts
var Gt = [
	"id",
	"aria-label",
	"data-act"
], Kt = [
	"title",
	"aria-pressed",
	"data-stgal-layout",
	"onClick"
], qt = [
	"id",
	"title",
	"data-act"
], Jt = ["innerHTML"], Yt = ["aria-label", "value"], Xt = ["value", "title"], Zt = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Qt = /* @__PURE__ */ P({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = R(() => Rt.get(t.id)), r = R(() => n.value.title(t.ctx)), i = R(() => n.value.pressed?.(t.ctx)), a = R(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			Ut(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (M(), z("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: C(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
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
		}, T(t.label), 9, Kt)), 64))], 10, Gt)) : n.value.kind === "skin" ? (M(), z("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: C(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [F("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, Jt), F("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: S(f),
			onChange: s,
			onKeydown: c[0] ||= k(() => {}, ["stop"])
		}, [(M(!0), z(B, null, H(S(y), (e) => (M(), z("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, T(e.name), 9, Xt))), 128))], 40, Yt)], 10, qt)) : (M(), z("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: C(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, Zt));
	}
}), $t = ["data-stgal-cg-slot", "data-stgal-cg-state"], en = ["src", "title"], tn = {
	key: 1,
	class: "stgal-cg-status"
}, nn = /* @__PURE__ */ P({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = w(""), r = R(() => t.store.cgView(t.step)), i = R(() => {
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
			class: C(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (M(), z("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, en)) : L("", !0), i.value === "done" ? e.variant === "stage" ? (M(), z("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: k(o, ["stop"])
		}, "↻")) : L("", !0) : (M(), z("div", tn, [F("span", null, T(a.value), 1), i.value === "empty" || i.value === "error" ? (M(), z("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: k(o, ["stop"])
		}, T(i.value === "error" ? "重试" : "生成插图"), 1)) : L("", !0)]))], 10, $t));
	}
}), rn = ["data-stgal-item"], an = { class: "stgal-item-icon" }, on = ["src"], sn = { key: 1 }, cn = { class: "stgal-item-info" }, ln = { class: "stgal-item-title" }, un = { key: 0 }, dn = {
	key: 0,
	class: "stgal-item-note"
}, fn = ["disabled"], pn = {
	key: 2,
	class: "stgal-item-error"
}, mn = /* @__PURE__ */ P({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = w(!1), r = w(""), i = R(() => (Le.value, Re.value?.url(t.item.name) ?? null)), a = R(() => !!Re.value && !Le.value[t.item.name]);
		async function o() {
			if (Re.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await Re.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (M(), z("div", {
			class: C(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [F("div", an, [i.value ? (M(), z("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, on)) : (M(), z("span", sn, "🎁"))]), F("div", cn, [
			F("div", ln, [
				s[0] ||= I("获得 ", -1),
				F("b", null, T(e.item.name), 1),
				s[1] ||= I(),
				e.item.count > 1 ? (M(), z("span", un, "×" + T(e.item.count), 1)) : L("", !0)
			]),
			e.item.note ? (M(), z("div", dn, T(e.item.note), 1)) : L("", !0),
			a.value ? (M(), z("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: k(o, ["stop"])
			}, T(n.value ? "正在画…" : "画物品图"), 9, fn)) : L("", !0),
			r.value ? (M(), z("div", pn, "出图失败：" + T(r.value), 1)) : L("", !0)
		])], 10, rn));
	}
}), hn = ["data-stgal-challenge", "data-phase"], gn = { class: "stgal-challenge-info" }, _n = { class: "stgal-challenge-title" }, vn = { class: "stgal-challenge-meta" }, yn = { key: 0 }, bn = { key: 1 }, xn = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Sn = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Cn = {
	key: 2,
	class: "stgal-challenge-outcome"
}, wn = /* @__PURE__ */ P({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = R(() => (ze.value, Be.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = R(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Be.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (M(), z("div", {
			class: C(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= F("div", { class: "stgal-challenge-icon" }, "⚔", -1), F("div", gn, [
			F("div", _n, [r[0] ||= I("挑战 ", -1), F("b", null, T(e.challenge.event), 1)]),
			F("div", vn, [e.challenge.domain ? (M(), z("span", yn, T(e.challenge.domain), 1)) : L("", !0), e.challenge.difficulty ? (M(), z("span", bn, "难度：" + T(e.challenge.difficulty), 1)) : L("", !0)]),
			n.value?.phase === "settled" ? (M(), z("div", xn, "结果：" + T(n.value.outcome), 1)) : n.value?.phase === "pending" ? (M(), z("div", Sn, "已打完（" + T(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (M(), z("div", Cn, "扩展更新后这局无法继续，只能重打")) : L("", !0),
			i.value ? (M(), z("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: k(a, ["stop"])
			}, T(i.value), 1)) : L("", !0)
		])], 10, hn));
	}
}), Tn = ["data-phase"], En = { class: "stgal-challenge-info" }, Dn = { class: "stgal-challenge-meta" }, On = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, kn = {
	key: 1,
	class: "stgal-challenge-outcome"
}, An = {
	key: 2,
	class: "stgal-challenge-outcome"
}, jn = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Mn = /* @__PURE__ */ P({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = R(() => (Ve.value, He.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = R(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = R(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			He.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (M(), z("div", {
			class: C(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= F("div", { class: "stgal-challenge-icon" }, "🀄", -1), F("div", En, [
			r[0] ||= F("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			F("div", Dn, [F("span", null, "对手：" + T(a.value), 1)]),
			n.value?.phase === "settled" ? (M(), z("div", On, "结果：" + T(n.value.note), 1)) : n.value?.phase === "pending" ? (M(), z("div", kn, "已打完（" + T(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (M(), z("div", An, T(n.value.note), 1)) : n.value?.phase === "stale" ? (M(), z("div", jn, "扩展更新后这局无法继续，只能重开")) : L("", !0),
			i.value ? (M(), z("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: k(o, ["stop"])
			}, T(i.value), 1)) : L("", !0)
		])], 10, Tn));
	}
});
// src/modules/live2d/frame.ts
function Nn(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Pn.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Pn(e) {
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
var Fn = ["srcdoc", "data-stgal-live2d-ready"], In = 45e3, Ln = /* @__PURE__ */ P({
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
		let n = e, r = t, i = w(null), a = w(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = Nn(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return fe(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), In), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), V(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), pe(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (M(), z("iframe", {
			ref_key: "frame",
			ref: i,
			class: C(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: S(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, Fn));
	}
});
// src/skins/slice-scale.ts
function Rn(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function zn(e) {
	let t = () => Rn(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var Bn = {
	key: 1,
	class: "stgal-adv-scene"
}, Vn = { class: "stgal-adv-cast" }, Hn = ["data-stgal-actor"], Un = ["src", "alt"], Wn = { key: 2 }, Gn = {
	key: 6,
	class: "igs-dialog-layer"
}, Kn = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], qn = {
	key: 0,
	class: "igs-speaker"
}, Jn = ["data-igs-wait"], Yn = ["data-igs-align"], Xn = /* @__PURE__ */ P({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = he(Bt), r = n.ctx.dialogHidden, i = R(() => n.placement.value.dialog), a = R(() => n.align.value === "auto" ? void 0 : n.align.value);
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
		}), p = R(() => f.value), m = w(null);
		V([m, p], ([e], t, n) => {
			e && n(zn(e).stop);
		}, { flush: "post" });
		let h = R(() => {
			let e = s.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : c.value.left === t.character ? "left" : c.value.right === t.character ? "right" : null;
		});
		function g() {
			let e = l.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let _ = w(/* @__PURE__ */ new Set()), v = w(null), y = R(() => {
			let e = s.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (v.value = e.character), v.value;
		});
		function b(e) {
			let n = Ue.value;
			if (!n || !e || e !== y.value || _.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function x(e, t) {
			_.value = /* @__PURE__ */ new Set([..._.value, e]), Ue.value?.markFailed(e, t);
		}
		return (t, l) => (M(), z("div", {
			class: "stgal-adv",
			onClick: o
		}, [
			e.store.backgroundUrl.value ? (M(), z("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: E({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : L("", !0),
			g() ? (M(), z("div", Bn, T(g()), 1)) : L("", !0),
			F("div", Vn, [(M(), z(B, null, H(["left", "right"], (t) => (M(), z(B, { key: t }, [c.value[t] ? (M(), z("div", {
				key: 0,
				class: C(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": h.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(c.value[t])
				}]]),
				"data-stgal-actor": c.value[t]
			}, [b(c.value[t]) ? (M(), N(Ln, {
				key: b(c.value[t]).binding.modelId,
				binding: b(c.value[t]).binding,
				action: b(c.value[t]).action,
				runtime: b(c.value[t]).provider.runtime(),
				load: b(c.value[t]).provider.load,
				onFail: (e) => x(c.value[t], e)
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
			}, null, 8, Un)) : (M(), z("span", Wn, T(c.value[t]), 1))], 10, Hn)) : L("", !0)], 64))), 64))]),
			s.value?.event.kind === "image" ? (M(), N(nn, {
				key: 2,
				store: e.store,
				step: s.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : s.value?.event.kind === "item" ? (M(), N(mn, {
				key: s.value.index,
				item: s.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : s.value?.event.kind === "challenge" ? (M(), N(wn, {
				key: s.value.index,
				challenge: s.value.event,
				floor: s.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : s.value?.event.kind === "mahjong" ? (M(), N(Mn, {
				key: s.value.index,
				mahjong: s.value.event,
				floor: s.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : L("", !0),
			S(Pt)(s.value?.event) && !S(r) ? (M(), z("div", Gn, [l[2] ||= F("div", { class: "igs-dialog-gradient-veil" }, null, -1), F("div", {
				ref_key: "dialogEl",
				ref: m,
				class: "igs-dialog",
				"data-igs-dialog-skin": p.value,
				"data-igs-has-speaker": u.value ? "1" : void 0,
				"data-igs-kind": s.value?.event.kind === "say" || s.value?.event.kind === "thought" || s.value?.event.kind === "narration" ? s.value.event.kind : void 0
			}, [
				u.value ? (M(), z("div", qn, T(u.value), 1)) : L("", !0),
				F("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : ""
				}, T(d.value), 9, Jn),
				l[1] ||= F("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (M(), z("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: l[0] ||= k(() => {}, ["stop"])
				}, [(M(!0), z(B, null, H(i.value, (e) => (M(), N(Qt, {
					id: e.id,
					key: e.id,
					ctx: S(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Yn)) : L("", !0)
			], 8, Kn)])) : L("", !0)
		]));
	}
}), Zn = { class: "stgal-nvl-side stgal-nvl-side-left" }, Qn = ["data-stgal-actor"], $n = ["src", "alt"], er = { key: 1 }, tr = {
	key: 0,
	class: "stgal-nvl-name"
}, nr = {
	key: 5,
	class: "stgal-nvl-text"
}, rr = { class: "stgal-nvl-side stgal-nvl-side-right" }, ir = ["data-stgal-actor"], ar = ["src", "alt"], or = { key: 1 }, sr = /* @__PURE__ */ P({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => t.store.slots.value), r = R(() => t.store.visibleHistory.value), i = R(() => t.store.current.value), a = R(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = w(null);
		V(() => t.store.cursor.value, async () => {
			await me(), o.value?.scrollTo({ top: o.value.scrollHeight });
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
				style: E({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : L("", !0),
			F("div", Zn, [n.value.left ? (M(), z("div", {
				key: 0,
				class: C(["stgal-nvl-sprite", {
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
			}, null, 8, $n)) : (M(), z("span", er, T(n.value.left), 1))], 10, Qn)) : L("", !0)]),
			F("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(M(!0), z(B, null, H(r.value, (t) => (M(), z("div", {
				key: t.index,
				class: C(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (M(), z("span", tr, T(s(t)), 1)) : L("", !0), t.event.kind === "image" ? (M(), N(nn, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (M(), N(mn, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (M(), N(wn, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (M(), N(Mn, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (M(), z("span", nr, T(c(t)), 1))], 2))), 128))], 512),
			F("div", rr, [n.value.right ? (M(), z("div", {
				key: 0,
				class: C(["stgal-nvl-sprite", {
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
			}, null, 8, ar)) : (M(), z("span", or, T(n.value.right), 1))], 10, ir)) : L("", !0)])
		]));
	}
}), cr = { class: "stgal-log" }, lr = ["onClick"], ur = {
	key: 0,
	class: "stgal-log-name"
}, dr = {
	key: 5,
	class: "stgal-log-text"
}, fr = /* @__PURE__ */ P({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => t.store.steps.value.filter(wt));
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
		return (t, o) => (M(), z("div", cr, [(M(!0), z(B, null, H(n.value, (t) => (M(), z("div", {
			key: t.index,
			class: C(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (M(), z("span", ur, T(r(t)), 1)) : L("", !0), t.event.kind === "image" ? (M(), N(nn, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (M(), N(mn, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (M(), N(wn, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (M(), N(Mn, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (M(), z("span", dr, T(i(t)), 1))], 10, lr))), 128))]));
	}
}), pr = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, mr = ["data-igs-dialog-skin", "data-igs-dread"], hr = { class: "stgal-stage-bar" }, gr = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, _r = { id: "igs-bar-btns" }, vr = { id: "igs-bar-pinned" }, yr = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], br = ["innerHTML"], xr = { class: "stgal-stage-body" }, Sr = {
	key: 1,
	class: "stgal-empty"
}, Cr = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, wr = ["data-igs-dialog-skin"], Tr = /* @__PURE__ */ P({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Ft(n.host, n.settings), o = ge(() => import("./modules/HudBar.js")), s = n.settings.modules.hud === !0, c = R(() => [i.slots.value.left, i.slots.value.right]);
		V([
			i.steps,
			i.cursor,
			Ie
		], () => Ie.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let l = R(() => a(f.value)), u = w(null);
		V([u, () => l.value.id], ([e], t, n) => {
			e && n(p(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = R(() => l.value.dread === void 0 ? void 0 : String(l.value.dread)), m = w(!1), g = w(!1), _ = R(() => i.layout.value === "adv");
		V(() => i.layout.value, () => {
			g.value = !1;
		});
		let y = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: g,
			hasDialog: _
		}, b = R(() => v({
			settings: n.settings.toolbar,
			available: (e) => zt(e, y),
			dialogShown: _.value && !g.value && Pt(i.current.value?.event)
		}));
		_e(Bt, {
			ctx: y,
			placement: b,
			align: R(() => n.settings.toolbar.dialogBarAlign)
		});
		let x = w(null);
		function ee() {
			let e = u.value, t = x.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = h(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		V([u, () => l.value.id], () => void me(ee), { flush: "post" });
		let T = R(() => {
			switch (i.layout.value) {
				case "nvl": return sr;
				case "log": return fr;
				default: return Xn;
			}
		});
		function E(e) {
			document.querySelector(".stgal-gallery-overlay") || (e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), g.value ? g.value = !1 : i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd()));
		}
		let D = null;
		return fe(() => {
			i.refresh(), D = Fe(n.host, () => void i.refresh()), document.addEventListener("keydown", E);
		}), pe(() => {
			Ie.value?.stop(), D?.(), document.removeEventListener("keydown", E);
		}), (e, t) => (M(), z("div", pr, [F("div", {
			ref_key: "stageEl",
			ref: u,
			class: C(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !m.value,
				"igs-dialog-hidden": g.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value
		}, [F("header", hr, [t[2] ||= F("span", { class: "stgal-stage-title" }, "ST-GaL", -1), F("div", gr, [
			j(F("div", _r, [(M(!0), z(B, null, H(b.value.top, (e) => (M(), N(Qt, {
				id: e.id,
				key: e.id,
				ctx: y,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))], 512), [[ce, !m.value]]),
			F("div", vr, [(M(!0), z(B, null, H(b.value.pinned, (e) => (M(), N(Qt, {
				id: e.id,
				key: e.id,
				ctx: y,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))]),
			F("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "toggle-bar",
				title: m.value ? "展开工具栏" : "收起工具栏",
				"aria-label": m.value ? "展开工具栏" : "收起工具栏",
				"aria-expanded": !m.value,
				onClick: t[0] ||= (e) => m.value = !m.value,
				innerHTML: S(J).toggleBar
			}, null, 8, yr),
			F("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "close",
				title: "退出",
				"aria-label": "退出",
				onClick: t[1] ||= (e) => r("close"),
				innerHTML: S(J).close
			}, null, 8, br)
		])]), F("main", xr, [
			t[4] ||= F("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			s ? (M(), N(S(o), {
				key: 0,
				scene: S(i).scene.value,
				cast: c.value
			}, null, 8, ["scene", "cast"])) : L("", !0),
			(M(), N(de(T.value), { store: S(i) }, null, 8, ["store"])),
			S(i).steps.value.length ? L("", !0) : (M(), z("div", Sr, "当前聊天没有可演出的内容。")),
			F("div", Cr, [F("div", {
				ref_key: "probeEl",
				ref: x,
				class: "igs-dialog",
				"data-igs-dialog-skin": l.value.id
			}, [...t[3] ||= [F("div", { class: "igs-text" }, "　", -1)]], 8, wr)])
		])], 10, mr)]));
	}
}), Er = "stgal-root", Dr = null;
function Or(e, t) {
	if (document.getElementById(Er)) return;
	let n = document.createElement("div");
	n.id = Er, document.body.appendChild(n), Dr = ue(Tr, {
		host: e,
		settings: t,
		onClose: () => kr()
	}), Dr.mount(n);
}
function kr() {
	Dr &&= (Dr.unmount(), null), document.getElementById(Er)?.remove();
}
// src/host/power.ts
var Ar = /* @__PURE__ */ new Set();
function jr(e) {
	return Ar.add(e), () => Ar.delete(e);
}
async function Mr(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, b(e), n || kr();
		for (let e of Ar) e(n);
		await q(e, t), await W({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var Nr = "stgal-qr", Pr = "ST-Gal", Fr = null, Ir = null;
function Lr() {
	Ir?.remove(), Ir = null;
}
function Rr(e, t) {
	Lr();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", Lr);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), Lr(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), Ir = n;
}
function zr() {
	let e = document.getElementById("extensions-settings-button")?.querySelector(".drawer-toggle"), t = document.getElementById("rm_extensions_block");
	e && t && !t.classList.contains("openDrawer") && e.click();
	let n = document.getElementById("stgal-settings-panel"), r = n?.querySelector(".inline-drawer-content");
	n && r && getComputedStyle(r).display === "none" && n.querySelector(".inline-drawer-toggle")?.click(), setTimeout(() => n?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	}), 300);
}
function Br() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Vr(e, t, n) {
	let r = document.createElement("div");
	r.id = Nr, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${Pr}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void Mr(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void Mr(e, t, !0)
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
			run: zr
		}
	];
	return i.addEventListener("click", (e) => {
		t.enabled ? n.openReader() : Rr(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), Rr(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Rr(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function Hr(e, t, n) {
	let r = document.getElementById(Nr);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Br();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Vr(e, t, n))));
}
function Ur(e, t, n) {
	if (Fr) return;
	let r = () => Hr(e, t, n);
	Fr = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && Fr.observe(i, {
		childList: !0,
		subtree: !0
	}), Fr.observe(document.body, { childList: !0 }), jr(() => document.getElementById(Nr)?.stgalSync?.()), r();
}
function Wr(e, t, n) {
	Hr(e, t, n);
}
// src/ui/draw-panel.ts
function Z(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Gr(e) {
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
function Kr(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of xe()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Z(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = ke();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = we(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Z(e.version)} 可用 · 白名单 ${Z(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = ke();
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
			await De(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await Ce(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Z(e.message)}</small>`;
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
			let r = await Ne(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && se(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Z(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), Ce(t).then(o);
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
var qr = {
	tolerance: 40,
	feather: !0
};
function Jr(e, t, n) {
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
function Yr(e, t, n, r = qr) {
	let [i, a, o] = Jr(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Xr(e, t = qr) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Yr(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function Zr(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Qr(e, n, r, i, a, o, s) {
	let c = t(n, r), u = await Ee(e, {
		prompt: c,
		negativePrompt: n.negativePrompt,
		width: n.width,
		height: n.height,
		seed: l(n.seed, i),
		baseImage: s ? {
			blob: s.blob,
			strength: s.strength,
			noise: 0
		} : void 0,
		signal: o
	});
	return {
		blob: a ? await Xr(u.blob, a) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: c,
		channel: u.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var $r = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, ei = { class: "stgal-studio-head" }, ti = { class: "stgal-studio-card" }, ni = { class: "stgal-studio-form" }, ri = { class: "stgal-studio-row" }, ii = ["value"], ai = ["value"], oi = { class: "stgal-studio-row" }, si = { class: "stgal-studio-row stgal-studio-row-top" }, ci = { class: "stgal-studio-row" }, li = { class: "stgal-studio-row" }, ui = ["disabled"], di = { class: "stgal-studio-row" }, fi = ["disabled"], pi = { class: "stgal-studio-moods" }, mi = ["value"], hi = { class: "stgal-studio-actions" }, gi = ["disabled"], _i = ["disabled"], vi = ["disabled"], yi = { "data-stgal-studio-mode": "" }, bi = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, xi = { class: "stgal-studio-grid" }, Si = ["data-stgal-studio-cell", "data-stgal-studio-state"], Ci = { class: "stgal-studio-thumb" }, wi = ["src", "alt"], Ti = { key: 1 }, Ei = {
	key: 2,
	class: "stgal-studio-error"
}, Di = { key: 3 }, Oi = { class: "stgal-studio-cell-bar" }, ki = { key: 0 }, Ai = ["onUpdate:modelValue"], ji = ["disabled", "onClick"], Q = "平和", Mi = /* @__PURE__ */ P({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = dt(n.host)[0] ?? "", o = n.settings.studio, l = w(o.dna[0]?.name ?? ""), u = ee(structuredClone(o.dna[0] ?? i(""))), d = w([...o.moods]), f = ee(/* @__PURE__ */ new Map()), p = w(!1), m = w(""), h = w(null), g = w(""), _ = null, v = (e) => {
			let t = f.get(e);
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
			}, f.set(e, t)), t;
		}, y = R(() => [...f].filter(([, e]) => e.state === "done" && e.keep && e.blob)), x = R(() => !p.value && !!u.name.trim() && !!u.appearance.trim());
		function C() {
			let e = s(u);
			if (!e) return;
			let t = o.dna.findIndex((t) => t.name === (l.value || e.name));
			t >= 0 ? o.dna.splice(t, 1, e) : o.dna.push(e), l.value = e.name, o.moods = [...d.value], b(n.host);
		}
		function E() {
			for (let e of f.values()) e.url && URL.revokeObjectURL(e.url);
			f.clear();
		}
		function D(e) {
			let t = o.dna.find((t) => t.name === e);
			Object.assign(u, structuredClone(t ?? i(""))), l.value = t?.name ?? "", E();
		}
		function te() {
			u.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function re() {
			let e = await je(n.settings);
			h.value = e ? e.img2img : null, g.value = e?.label ?? "";
		}
		let ie = R(() => h.value === null ? "没有可用的出图通道" : h.value ? `图生图差分（${g.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${g.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function ae(e) {
			let t = f.get(Q);
			return t?.state === "done" && t.raw && t.key === Zr(e) ? t.raw : null;
		}
		async function oe(e, t) {
			let r = v(e);
			r.state = "running", r.error = "";
			try {
				let i = s(u);
				if (!i) throw Error("请先填写角色名");
				let a = o.cutout ? {
					tolerance: o.tolerance,
					feather: !0
				} : null, c = e !== Q && h.value ? ae(i) : null;
				if (e !== Q && h.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: o.strength
				} : void 0, d = await Qr(n.settings, i, e, t, a, _?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(d.blob),
					blob: d.blob,
					raw: d.raw,
					key: Zr(i),
					seed: d.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function O(e, t) {
			if (x.value) {
				C(), p.value = !0, m.value = "", _ = new AbortController();
				try {
					await re();
					for (let n of e) if (_.signal.aborted || (await oe(n, t(n)), n === Q && h.value && v(n).state !== "done")) break;
				} finally {
					p.value = !1, _ = null;
				}
			}
		}
		let se = () => O([Q], () => 0);
		function ce() {
			let e = s(u), t = d.value.filter((e) => e !== Q && v(e).state !== "done");
			return O(!e || !ae(e) || d.value.includes(Q) && v(Q).state !== "done" ? [Q, ...t] : t, () => 0);
		}
		async function k(e) {
			await O([e], () => v(e).attempt + 1), e === Q && h.value && [...f].some(([e, t]) => e !== Q && t.state === "done") && (m.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ue = () => _?.abort();
		async function N() {
			if (!p.value && a && y.value.length) {
				C(), p.value = !0;
				try {
					let e = y.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ne(a, u.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: a } })), m.value = `已写入「${a}」图包：${u.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					m.value = `写入失败：${e?.message ?? e}`;
				} finally {
					p.value = !1;
				}
			}
		}
		return V(d, () => {
			o.moods = [...d.value], b(n.host);
		}), fe(() => void re()), pe(() => {
			_?.abort(), E();
		}), (t, n) => (M(), z("div", $r, [
			F("header", ei, [
				n[15] ||= F("b", null, "立绘工坊", -1),
				F("span", ti, "写入角色卡：" + T(S(a) || "（未打开角色聊天）"), 1),
				F("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			F("section", ni, [
				F("div", ri, [n[17] ||= F("label", null, "已存角色", -1), F("select", {
					value: l.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => D(e.target.value)
				}, [n[16] ||= F("option", { value: "" }, "（新角色）", -1), (M(!0), z(B, null, H(S(o).dna, (e) => (M(), z("option", {
					key: e.name,
					value: e.name
				}, T(e.name), 9, ai))), 128))], 40, ii)]),
				F("div", oi, [n[18] ||= F("label", null, "角色名", -1), j(F("input", {
					"onUpdate:modelValue": n[2] ||= (e) => u.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[A, u.name]])]),
				F("div", si, [n[19] ||= F("label", null, "外观标签", -1), j(F("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => u.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[A, u.appearance]])]),
				F("div", ci, [n[20] ||= F("label", null, "负面词", -1), j(F("input", {
					"onUpdate:modelValue": n[4] ||= (e) => u.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[A, u.negativePrompt]])]),
				F("div", li, [
					n[21] ||= F("label", null, "尺寸", -1),
					j(F("input", {
						"onUpdate:modelValue": n[5] ||= (e) => u.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						A,
						u.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= F("span", null, "×", -1),
					j(F("input", {
						"onUpdate:modelValue": n[6] ||= (e) => u.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						A,
						u.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= F("label", null, "种子", -1),
					j(F("input", {
						"onUpdate:modelValue": n[7] ||= (e) => u.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						A,
						u.seed,
						void 0,
						{ number: !0 }
					]]),
					F("button", {
						type: "button",
						title: "换一个种子",
						disabled: p.value,
						onClick: te
					}, "🎲", 8, ui)
				]),
				F("div", di, [
					F("label", null, [j(F("input", {
						"onUpdate:modelValue": n[8] ||= (e) => S(o).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => S(b)(e.host)
					}, null, 544), [[le, S(o).cutout]]), n[24] ||= I(" 抠除纯色背景", -1)]),
					n[25] ||= F("label", null, "容差", -1),
					j(F("input", {
						"onUpdate:modelValue": n[10] ||= (e) => S(o).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => S(b)(e.host)
					}, null, 544), [[
						A,
						S(o).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= F("label", null, "差分强度", -1),
					j(F("input", {
						"onUpdate:modelValue": n[12] ||= (e) => S(o).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: h.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => S(b)(e.host)
					}, null, 40, fi), [[
						A,
						S(o).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				F("div", pi, [(M(!0), z(B, null, H(S(c), (e) => (M(), z("label", { key: e }, [j(F("input", {
					"onUpdate:modelValue": n[14] ||= (e) => d.value = e,
					type: "checkbox",
					value: e
				}, null, 8, mi), [[le, d.value]]), I(" " + T(e), 1)]))), 128))]),
				F("div", hi, [
					F("button", {
						type: "button",
						disabled: !x.value,
						"data-stgal-studio-action": "base",
						onClick: se
					}, "试画底图（平和）", 8, gi),
					F("button", {
						type: "button",
						disabled: !x.value,
						"data-stgal-studio-action": "all",
						onClick: ce
					}, "批量生成所选表情", 8, _i),
					p.value ? (M(), z("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ue
					}, "停止")) : L("", !0),
					F("button", {
						type: "button",
						disabled: p.value || !S(a) || !y.value.length,
						"data-stgal-studio-action": "commit",
						onClick: N
					}, " 写入图包（" + T(y.value.length) + "） ", 9, vi)
				]),
				F("small", yi, T(ie.value), 1),
				m.value ? (M(), z("div", bi, T(m.value), 1)) : L("", !0)
			]),
			F("section", xi, [(M(!0), z(B, null, H(d.value, (e) => (M(), z("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": v(e).state
			}, [F("div", Ci, [v(e).url ? (M(), z("img", {
				key: 0,
				src: v(e).url,
				alt: e
			}, null, 8, wi)) : v(e).state === "running" ? (M(), z("span", Ti, "出图中…")) : v(e).state === "error" ? (M(), z("span", Ei, T(v(e).error), 1)) : (M(), z("span", Di, "未生成"))]), F("div", Oi, [
				F("b", null, T(e), 1),
				v(e).state === "done" ? (M(), z("label", ki, [j(F("input", {
					"onUpdate:modelValue": (t) => v(e).keep = t,
					type: "checkbox"
				}, null, 8, Ai), [[le, v(e).keep]]), n[27] ||= I(" 保留", -1)])) : L("", !0),
				F("button", {
					type: "button",
					disabled: !x.value,
					title: "换种子重画这一张",
					onClick: (t) => k(e)
				}, "↻", 8, ji)
			])], 8, Si))), 128))])
		]));
	}
}), Ni = "stgal-studio-root", $ = null;
function Pi(e, t) {
	if ($) return;
	let n = document.createElement("div");
	n.id = Ni, n.className = "stgal-studio-overlay", document.body.appendChild(n), $ = ue(Mi, {
		host: e,
		settings: t,
		onClose: Fi
	}), $.mount(n);
}
function Fi() {
	$?.unmount(), $ = null, document.getElementById(Ni)?.remove();
}
// src/ui/settings-panel.ts
var Ii = "stgal-settings-panel";
function Li(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ri(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function zi(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Bi(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Ii)) return;
	let i = document.createElement("div");
	i.id = Ii, i.innerHTML = `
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
                <div data-stgal="theme">${Ht(t)}</div>
                <hr>
                <div data-stgal="draw">${Gr(t)}</div>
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
		Mr(e, t, n.target.checked);
	}), jr((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, b(e), Wr(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Xe(t), b(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, b(e), q(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), b(e), q(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, b(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, b(e), W({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, b(e), We.value?.refresh();
	}), a("mod-live2d").addEventListener("change", (n) => {
		t.modules.live2d = n.target.checked, b(e), W({
			host: e,
			settings: t
		});
	}), a("mod-challenge").addEventListener("change", (n) => {
		t.modules.challenge = n.target.checked, b(e), W({
			host: e,
			settings: t
		});
	}), a("mod-mahjong").addEventListener("change", (n) => {
		t.modules.mahjong = n.target.checked, b(e), W({
			host: e,
			settings: t
		});
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, b(e), W({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, b(e), W({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, b(e), W({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, b(e), W({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, b(e), W({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => Pi(e, t)), Wt(a("theme"), e, t), Kr(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			Hi(e, t, a.settings), zi("success", "设置已导入。"), i.remove(), Bi(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			zi("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				zi("success", `已导入角色卡「${await Ui(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				zi("error", `导入失败：${e.message}`);
			}
			await l(), q(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await O(i), await l(), q(e, t));
	});
	async function l() {
		try {
			let e = await ie();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Li(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Ri(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Li(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${Li(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), Vi && window.removeEventListener("stgal:packs-changed", Vi), Vi = () => {
		l(), q(e, t);
	}, window.addEventListener("stgal:packs-changed", Vi);
}
var Vi = null;
function Hi(e, t, r) {
	Object.assign(t, _(r)), b(e), n(t.theme), Xe(t), q(e, t);
}
async function Ui(e) {
	let t = rt(new Uint8Array(await e.arrayBuffer()));
	return await ae(t), t.characterName;
}
// src/cg/auto.ts
var Wi = !1;
async function Gi(e, t) {
	if (Wi) return 0;
	Wi = !0;
	let n = 0;
	try {
		let r = (await ve(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = Ct(r.map((e) => ye(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Me(e, o)) try {
				await Te(e, t, o, Mt(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Wi = !1;
	}
	return n;
}
function Ki(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Gi(e, t);
	});
}
// src/main.ts
async function qi() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Ge();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = x(e);
	m(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), n(t.theme), Se(e, t);
	let r = {
		openReader: () => {
			t.enabled && Or(e, t);
		},
		closeReader: () => kr()
	};
	Ye(e, t, r), Ur(e, t, r), Bi(e, t, r), xt(e, t), Ki(e, t), qe(), await W({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Ji() {
	qi();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Ji) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Ji, { once: !0 }) : Ji();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
