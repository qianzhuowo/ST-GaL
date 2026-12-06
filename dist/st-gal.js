import { $ as e, B as t, G as n, H as r, I as i, J as a, K as o, L as s, Q as c, R as l, U as u, W as d, X as f, Y as p, Z as m, a as h, c as g, et as _, i as v, n as y, o as b, q as x, r as S, s as ee, t as te, z as ne } from "./modules/settings.js";
import { T as C, et as w, m as T, p as E, rt as D, tt as O, v as re } from "./modules/reactivity.esm-bundler.js";
import { o as ie } from "./modules/nai.js";
import { _ as ae, c as k, d as oe, h as se, o as ce, r as le, t as ue } from "./modules/store.js";
import { a as de, i as A, n as fe, r as pe, s as j, t as me } from "./modules/runtime-dom.esm-bundler.js";
import { C as he, E as M, S as N, T as ge, _ as _e, a as P, b as F, c as I, d as L, f as ve, g as ye, l as R, m as z, o as B, p as be, r as V, s as H, v as xe, w as U, x as Se, y as Ce } from "./modules/runtime-core.esm-bundler.js";
import { n as we, r as Te, t as Ee } from "./modules/chat.js";
import { r as De } from "./modules/directive-tags.js";
import { a as Oe, c as ke, d as Ae, f as je, h as Me, i as Ne, l as Pe, m as Fe, n as Ie, p as Le, r as Re, s as ze, t as Be, u as Ve } from "./modules/service.js";
import { r as He } from "./modules/character-hook.js";
import { t as Ue } from "./modules/events.js";
import { t as We } from "./modules/bgm-hook.js";
import { n as Ge, t as Ke } from "./modules/item-hook.js";
import { n as qe, t as Je } from "./modules/challenge-hook.js";
import { n as Ye, t as Xe } from "./modules/mahjong-hook.js";
import { t as Ze } from "./modules/live2d-hook.js";
import { t as Qe } from "./modules/stats-hook.js";
// src/host/context.ts
function $e() {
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
var et = /* @__PURE__ */ new Map();
function W(e, t) {
	et.has(e) || et.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function G(e) {
	for (let t of et.values()) {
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
function tt() {
	W("hello", () => import("./modules/hello.js")), W("state", () => import("./modules/state.js")), W("gallery", () => import("./modules/gallery.js")), W("items", () => import("./modules/items.js")), W("bgm", () => import("./modules/bgm.js")), W("profile", () => import("./modules/profile.js")), W("stats", () => import("./modules/stats.js")), W("live2d", () => import("./modules/live2d.js")), W("challenge", () => import("./modules/challenge.js")), W("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var nt = "stgal-wand-entry";
function rt(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(nt)) return;
	let i = document.createElement("div");
	i.id = nt, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), it(t);
}
function it(e) {
	let t = document.getElementById(nt);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var at = "igs-character-card", ot = "igs-gen:", K = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function st(e) {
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
function ct(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var lt = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function ut(e, t) {
	let n = [];
	for (let r of Object.values(K(e))) {
		let e = K(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = K(e.files), o = null;
		for (let n of lt) {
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
				let t = ct(e[n]);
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
function dt(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${at} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: st(n.library),
		images: ut(n.images, i),
		moodGroups: d(n.moodGroups),
		timeGroups: d(n.timeGroups),
		weatherGroups: d(n.weatherGroups),
		spriteLayouts: K(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function ft(e) {
	return dt(ie(e));
}
function pt(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function mt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function ht(e, t, r, i) {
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
function gt(e, t, n, r, i = "") {
	let a = mt(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = ht(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = ht(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function _t(e, t, r) {
	let i = String(t ?? "").trim();
	if (!i || !e) return null;
	if (e[i] != null) return i;
	let a = n(i, r.length ? r : [{
		label: i,
		words: []
	}]);
	return a && e[a] != null ? a : null;
}
function vt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function yt(e, t, n) {
	let r = vt(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = _t(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = _t(r.weathers, n.weather, t.weatherGroups);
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
function bt(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function xt() {
	let e = T([]), t = T(0), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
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
			let t = await k(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, r) {
		t.value;
		let a = pt(r);
		if (!a) return {
			url: r,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), ce(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), i.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t) {
		for (let n of e.value) {
			let e = mt(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t, n, r = "") {
		let i = a();
		for (let a of e.value) {
			let e = gt(a.library, i, t, n, r);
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
			let e = yt(r.library, n, t);
			if (e.ref) return s(r, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function d(t) {
		if (!t.location && !t.time) return "";
		let n = a();
		for (let r of e.value) {
			let e = yt(r.library, n, t);
			if (!e.ref) continue;
			let i = pt(e.ref);
			return i ? `pack:${r.characterName}:${i}` : /^(https?:|\/|user\/)/.test(e.ref) ? e.ref : "";
		}
		return "";
	}
	function f(t) {
		if (!t.startsWith("pack:")) return {
			url: t || null,
			pending: !1
		};
		let n = t.slice(5), r = n.lastIndexOf(":"), i = e.value.find((e) => e.characterName === n.slice(0, r));
		return r <= 0 || !i ? {
			url: null,
			pending: !1
		} : s(i, ot + n.slice(r + 1));
	}
	function p() {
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
		backgroundRef: d,
		imageUrl: f,
		dispose: p
	};
}
// src/prompt/inject.ts
var St = "ST-GaL", Ct = 1, wt = 0, Tt = 40, Et = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Dt(e) {
	return e.length > Tt ? `${e.slice(0, Tt).join("、")}等` : e.join("、");
}
function Ot(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Dt(o)}）`), i.length && (s += `：表情 ${Dt(i)}`), a.length && (s += `；服装 ${Dt(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Dt(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Dt(n)}`), r.join("\n");
}
function kt(e) {
	let t = Ot(e);
	return t ? `${Et}\n${t}` : Et;
}
function At(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? kt(n) : "";
	r.setExtensionPrompt(St, i, Ct, t.prompt.depth, !1, wt);
}
// src/prompt/sync.ts
async function q(e, t) {
	let n = [];
	for (let t of bt(e)) try {
		let e = await k(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	At(e, t, n);
}
function jt(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void q(e, t)), q(e, t);
}
// src/stage/script.ts
var Mt = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function Nt(e) {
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
function Pt(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function Ft(e, t) {
	let n = { ...Mt }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = It(n, r));
	}
	return n;
}
function It(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Lt(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && Pt(t)) return n;
	}
	return -1;
}
function Rt(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && Pt(t)) return n;
	}
	return -1;
}
function zt(e) {
	return Rt(e, e.length);
}
// src/stage/slots.ts
function Bt(e, t) {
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
function Vt(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Ht(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Vt(n)) : n.index > t && a.push(Vt(n)) : n.floor === r - 1 && n.index < t && i.push(Vt(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: Ft(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function Ut(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function Wt(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function Gt(e) {
	let t = e.event;
	switch (t.kind) {
		case "say":
		case "thought": return `${t.character}${t.text}`;
		case "narration": return t.text;
		case "image": return `[img:${t.ref}]`;
		case "item": return `[item:${t.name}]`;
		case "challenge": return `[challenge:${t.event}]`;
		case "mahjong": return `[mahjong:${t.opponents.join("|")}]`;
		default: return "";
	}
}
function Kt(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!Pt(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function qt(e, t, n, r = -1, i = Kt(e)) {
	let a = e[t];
	if (!a || !Pt(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: Ut(Gt(a)),
		hash: c === void 0 ? "" : Wt(c)
	};
}
function Jt(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function Yt(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function Xt(e, t, n, r = Kt(e)) {
	let i = [...r.keys()];
	if (!t || i.length === 0) return {
		index: -1,
		floor: -1,
		page: 0,
		reason: "none"
	};
	let a = t.floor;
	if (!r.has(a)) {
		let e = i.filter((e) => e < t.floor);
		return a = e.length ? e[e.length - 1] : i[0], {
			index: r.get(a)[0],
			floor: a,
			page: 0,
			reason: "missing"
		};
	}
	let o = r.get(a), s = o.map((t) => Ut(Gt(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && Wt(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var Zt = "stgal.reading:", Qt = "stgal_reading", $t = "quick";
function en() {
	return {
		v: 1,
		last: null,
		far: null,
		read: "",
		partial: {},
		quick: null,
		slots: []
	};
}
function tn(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function nn(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of String(e ?? "").split(",")) {
		if (!n.trim()) continue;
		let [e, r] = n.split("-").map((e) => Number(e));
		if (!Number.isInteger(e) || e < 0) continue;
		let i = Number.isInteger(r) && r >= e && r - e < 1e5 ? r : e;
		for (let n = e; n <= i; n++) t.add(n);
	}
	return t;
}
function rn(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = Number(t.floor);
	return !Number.isInteger(n) || n < 0 ? null : {
		floor: n,
		page: Math.max(0, Math.floor(Number(t.page) || 0)),
		head: String(t.head ?? "").slice(0, 24),
		hash: String(t.hash ?? ""),
		at: Number(t.at) || 0
	};
}
var an = /^(https?:|\/|user\/|cg:|pack:)/;
function on(e) {
	let t = rn(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && an.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var sn = (e, t) => t.at - e.at;
function cn(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = on(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(sn).slice(0, 10);
}
function ln(e) {
	let t = en();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = rn(n.last), t.far = rn(n.far);
	let r = nn(n.read);
	t.read = tn(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = on(n.quick);
	return t.quick = i ? {
		...i,
		key: $t
	} : null, t.slots = cn(n.slots), t;
}
var un = (e, t) => e ? t && t.at > e.at ? t : e : t, dn = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, fn = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function pn(e, t) {
	let n = ln(e), r = ln(t), i = nn(n.read);
	for (let e of nn(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, fn(o.get(e.key), e));
	return {
		v: 1,
		last: un(n.last, r.last),
		far: dn(n.far, r.far),
		read: tn(i),
		partial: a,
		quick: fn(n.quick, r.quick),
		slots: [...o.values()].sort(sn).slice(0, 10)
	};
}
function mn(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = en(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = tn(l), JSON.parse(JSON.stringify(c));
	}
	function m() {
		d != null && (i(d), d = null);
		let t = a();
		if (!s) return;
		let n = p();
		try {
			e.metadata?.chatId() === s && e.metadata.mirror(n);
		} catch {}
		if (t) try {
			t.setItem(Zt + s, JSON.stringify(n)), o.localWrites++;
		} catch {}
	}
	function h(e, t) {
		if (l.has(e)) return !0;
		let n = c.partial[String(e)];
		return n != null && t <= n;
	}
	function g() {
		s && (m(), v());
	}
	function _() {
		d ??= r(() => {
			d = null, m();
		}, n);
	}
	function v() {
		let t = e.metadata;
		if (!s || !t || t.chatId() !== s) return !1;
		let n = p(), r = JSON.stringify(n);
		return r === u || !t.write(n) ? !1 : (u = r, o.metadataWrites++, !0);
	}
	function y() {
		f++, m(), v();
	}
	function b() {
		let e = `s${t()}`;
		for (let n = 1; c.slots.some((t) => t.key === e); n++) e = `s${t()}-${n}`;
		return e;
	}
	function x(e, n, r) {
		return on({
			...e,
			key: n,
			name: r,
			at: t()
		});
	}
	return {
		stats: o,
		get version() {
			return f;
		},
		get chatId() {
			return s;
		},
		open(t) {
			let n = String(t ?? "");
			if (n === s && n) return p();
			if (g(), s = n, c = en(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(Zt + s);
					e && (t = JSON.parse(e));
				} catch {
					t = null;
				}
				let n = null;
				try {
					e.metadata?.chatId() === s && (n = e.metadata.read() ?? null);
				} catch {
					n = null;
				}
				c = pn(t, n), n && (u = JSON.stringify(ln(n)));
			}
			return l = nn(c.read), f++, p();
		},
		note(e) {
			if (!s || !Number.isInteger(e.floor) || e.floor < 0) return null;
			let n = Math.max(1, e.total), r = Math.max(0, Math.min(n - 1, e.page)), i = {
				floor: e.floor,
				page: r,
				head: e.head,
				hash: e.streaming ? "" : e.hash,
				at: t()
			}, a = c.last;
			if (a && a.floor === i.floor && a.page === i.page && a.head === i.head && a.hash === i.hash && (e.streaming || h(i.floor, r))) return a;
			c.last = i;
			let o = c.far;
			(!o || i.floor > o.floor || i.floor === o.floor && r > o.page) && (c.far = i);
			let u = !1;
			if (!e.streaming) {
				let e = String(i.floor);
				r >= n - 1 ? (u = !l.has(i.floor), l.add(i.floor), delete c.partial[e]) : l.has(i.floor) || (c.partial[e] = Math.max(c.partial[e] ?? 0, r));
			}
			return f++, u ? m() : _(), i;
		},
		floorState(e) {
			return l.has(e) ? "read" : c.partial[String(e)] == null ? "unread" : "partial";
		},
		isPageRead: h,
		quick: () => c.quick,
		slots: () => c.slots.slice(),
		quickSave(e) {
			if (!s) return {
				ok: !1,
				reason: "closed"
			};
			let t = x(e, $t, c.quick?.name ?? "");
			return c.quick = t, y(), {
				ok: !0,
				slot: t
			};
		},
		saveSlot(e, t) {
			if (!s) return {
				ok: !1,
				reason: "closed"
			};
			if (t === "quick") return this.quickSave(e);
			if (t) {
				let n = c.slots.find((e) => e.key === t);
				if (!n) return {
					ok: !1,
					reason: "missing"
				};
				let r = x(e, t, n.name);
				return c.slots = [r, ...c.slots.filter((e) => e.key !== t)], y(), {
					ok: !0,
					slot: r
				};
			}
			if (c.slots.length >= 10) return {
				ok: !1,
				reason: "full"
			};
			let n = x(e, b(), "");
			return c.slots = [n, ...c.slots], y(), {
				ok: !0,
				slot: n
			};
		},
		renameSlot(e, t) {
			let n = e === "quick" ? c.quick : c.slots.find((t) => t.key === e);
			if (!n) return !1;
			let r = String(t ?? "").trim().slice(0, 40);
			return r === n.name || (n.name = r, y()), !0;
		},
		removeSlot(e) {
			if (e === "quick") {
				if (!c.quick) return !1;
				c.quick = null;
			} else {
				let t = c.slots.length;
				if (c.slots = c.slots.filter((t) => t.key !== e), c.slots.length === t) return !1;
			}
			return y(), !0;
		},
		last: () => c.last,
		far: () => c.far,
		data: () => p(),
		flush: g,
		flushLocal() {
			m();
		}
	};
}
// src/ui/reader-store.ts
var hn = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function gn(e) {
	return !e || !hn.has(e.kind);
}
function _n(e) {
	return mn({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => Ee(e),
			read: () => e.ctx().chatMetadata?.[Qt],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[Qt] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[Qt] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function J(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var vn = "该存档对应另一个版本（swipe），重来功能后续提供", yn = "已找回最接近的位置", bn = "10/10";
function xn(e, t, n = _n(e)) {
	let r = re([]), i = /* @__PURE__ */ new Map(), a = (e) => i.get(e), o = T(-1), s = T(t.layout), c = T(!0), l = xt(), u = re(/* @__PURE__ */ new Map()), d = T(0), f = T(0), p = T(null), m = T(0), h = !1, g = null, _ = P(() => o.value >= 0 ? r.value[o.value] ?? null : null), v = P(() => Kt(r.value)), y = P(() => qt(r.value, o.value, a, -1, v.value)), b = P(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), x = (e) => {
		let t = y.value;
		return t ? Yt(v.value, t.floor, e, (e) => b.value.has(e)) : -1;
	}, ee = P(() => (y.value?.page ?? 0) <= 0), te = P(() => !y.value || y.value.page >= y.value.total - 1), ne = P(() => x(-1) >= 0), C = P(() => x(1) >= 0);
	function w() {
		if (!h) return;
		let t = qt(r.value, o.value, a, Te(e), v.value);
		t && (n.note({
			...t,
			streaming: t.floor === Te(e)
		}), f.value++);
	}
	function E() {
		h = !0;
	}
	let D = P(() => Ft(r.value, o.value)), O = P(() => Lt(r.value, o.value) < 0), ie = P(() => Rt(r.value, o.value) < 0), ae = P(() => r.value.slice(0, o.value + 1).filter((e) => e.event.kind !== "scene")), k = P(() => {
		let e = [];
		for (let t = 0; t <= o.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return Bt(e).slots;
	}), oe = P(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= o.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || He(n.character)
			});
		}
		return e;
	});
	function se(e) {
		if (!e) return null;
		let t = oe.value.get(e);
		return l.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let ce = P(() => l.background(D.value).url);
	function le(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: u.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function ue(t) {
		let n = le(t);
		if (!n) return null;
		d.value;
		let r = Be(e, n);
		return {
			target: n,
			url: r ? Ie(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Re.get(Oe(n)) ?? null
		};
	}
	async function de(n) {
		let i = le(n);
		if (i) try {
			await Ne(e, t, i, Ht(r.value, n.index));
		} finally {
			d.value++;
		}
	}
	function A(e) {
		e < 0 || e >= r.value.length || (E(), p.value = null, o.value = e, c.value = Lt(r.value, e) < 0, w());
	}
	function fe() {
		let e = Lt(r.value, o.value);
		e >= 0 ? A(e) : (E(), c.value = !0);
	}
	function pe() {
		let e = Rt(r.value, o.value);
		e >= 0 && A(e), c.value = !1;
	}
	function j() {
		let e = x(-1);
		e >= 0 && A(Jt(v.value, e, "first"));
	}
	function me() {
		let e = x(1);
		e >= 0 && A(Jt(v.value, e, "first"));
	}
	function he() {
		let e = y.value;
		e && A(Jt(v.value, e.floor, "first"));
	}
	function M() {
		let e = y.value;
		e && A(Jt(v.value, e.floor, "last"));
	}
	function N() {
		A(zt(r.value)), c.value = !0;
	}
	function ge() {
		let e = p.value;
		e && A(e.index);
	}
	function _e() {
		p.value && (p.value = null, E(), w());
	}
	function F(n) {
		s.value = n, t.layout = n, S(e);
	}
	async function I() {
		await l.load(bt(e));
		let t = await we(e), s = c.value ? null : qt(r.value, o.value, a, Te(e), v.value), p = Ee(e), _ = p !== g;
		u.value = new Map(t.map((e) => [e.index, e.swipeId])), i = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), d.value++;
		let y = Nt(t.filter((e) => !e.isSystem).map((e) => {
			let t = De(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = l.canonicalName(e.character));
			return t;
		}));
		if (_) g = p, h = !1, c.value = !0, n.open(p), f.value++, m.value++, r.value = y, o.value = zt(y), L();
		else if (r.value = y, c.value || o.value >= y.length) o.value = zt(y), w();
		else if (s) {
			let e = Xt(y, s, a, v.value);
			e.index >= 0 && (o.value = e.index);
		}
	}
	function L() {
		p.value = null;
		let e = n.last(), t = Xt(r.value, e, a, v.value), i = y.value?.floor ?? -1;
		t.index < 0 || i < 0 ? E() : t.floor >= i ? (o.value = t.index, c.value = Lt(r.value, t.index) < 0, E()) : p.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function ve() {
		n.flush();
	}
	let ye = T(null), R = 0;
	function z(e) {
		ye.value = {
			id: ++R,
			text: e
		};
	}
	let B = T(!1);
	function be() {
		let t = _.value;
		if (!t) return "";
		for (let n = o.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = le(i), o = a ? Be(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return l.backgroundRef(D.value);
	}
	function V() {
		let t = y.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === Te(e) ? "" : t.hash,
			thumb: be(),
			place: D.value.location,
			swipe: u.value.get(t.floor) ?? null
		} : null;
	}
	let H = P(() => (m.value, n.quick())), xe = P(() => (m.value, n.slots()));
	function U() {
		m.value++, f.value++;
	}
	function Se() {
		let e = V(), t = e ? n.quickSave(e) : null;
		return U(), z(t?.ok ? `已快速存档：${J(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function Ce(e) {
		let t = V();
		if (!t) return z("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return U(), r.ok ? z(e ? `已覆盖：${r.slot.name || J(r.slot)}` : `已存档：${J(r.slot)}`) : z(r.reason === "full" ? `档位已满（${bn}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function ke(e, t) {
		let r = n.renameSlot(e, t);
		return U(), r;
	}
	function Ae(e) {
		let t = n.removeSlot(e);
		return U(), t && z("已删除存档"), t;
	}
	function je(e) {
		if (!e) return z("还没有快速存档"), !1;
		let t = Xt(r.value, e, a, v.value);
		if (t.index < 0) return z("当前聊天没有可演出的内容"), !1;
		B.value = !1, A(t.index);
		let n = [];
		t.reason !== "exact" && n.push(yn);
		let i = u.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(vn), n.length && z(n.join("；")), !0;
	}
	function Me() {
		return je(n.quick());
	}
	function Pe(e) {
		return e ? e.startsWith("cg:") ? Ie(e.slice(3)) : l.imageUrl(e).url : null;
	}
	function Fe(e) {
		f.value;
		let t = v.value.get(e.floor), r = t ? t.indexOf(e.index) : -1;
		return r >= 0 && n.isPageRead(e.floor, r);
	}
	return {
		steps: r,
		cursor: o,
		layout: s,
		follow: c,
		current: _,
		scene: D,
		slots: k,
		visibleHistory: ae,
		atEnd: O,
		atStart: ie,
		position: y,
		atFloorStart: ee,
		atFloorEnd: te,
		hasPrevTurn: ne,
		hasNextTurn: C,
		assets: l,
		looks: oe,
		spriteUrl: se,
		backgroundUrl: ce,
		cgView: ue,
		generateCgAt: de,
		go: A,
		next: fe,
		prev: pe,
		prevTurn: j,
		nextTurn: me,
		firstPage: he,
		lastPage: M,
		jumpToEnd: N,
		setLayout: F,
		refresh: I,
		progress: n,
		readVersion: f,
		resumeOffer: p,
		acceptResume: ge,
		dismissResume: _e,
		flushProgress: ve,
		isStepRead: Fe,
		notice: ye,
		notify: z,
		savePanelOpen: B,
		quickSlot: H,
		saveSlots: xe,
		saveInput: V,
		quickSave: Se,
		quickLoad: Me,
		saveToSlot: Ce,
		renameSlot: ke,
		removeSlot: Ae,
		loadSlot: je,
		thumbUrl: Pe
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
}), Sn = Object.freeze({
	savePanel: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M8 3.5h11v15.5l-5.5-4-5.5 4z\"/><path d=\"M5 7v13.5l3-2.2\"/></svg>",
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>"
}), X = (e) => () => e, Z = (e) => () => e, Cn = [
	{
		id: "prev-turn",
		title: X("上一轮"),
		icon: Z(Y.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: X("第一页"),
		icon: Z(Y.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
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
		title: X("最后一页"),
		icon: Z(Y.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: X("下一轮"),
		icon: Z(Y.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "quick-save",
		title: X("快速存档"),
		icon: Z(Y.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: Z(Y.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "save-panel",
		title: X("存档"),
		icon: Z(Sn.savePanel),
		pressed: ({ store: e }) => e.savePanelOpen.value,
		run: ({ store: e }) => {
			e.savePanelOpen.value = !e.savePanelOpen.value;
		}
	},
	{
		id: "cg-gallery",
		title: X("CG 图库"),
		icon: Z(Sn.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? Sn.hideOn : Y.hide,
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
		icon: Z(Sn.skin)
	},
	{
		id: "profile",
		title: X("人物资料"),
		icon: Z(Sn.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	}
];
for (let e of Cn) if (!v.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var wn = new Map(Cn.map((e) => [e.id, e]));
function Tn(e, t) {
	let n = wn.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var En = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Dn(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function On(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Dn(n)}</option>`;
	return t(o, "跟随皮肤") + f.map((e) => t(e.key, e.label)).join("");
}
function kn(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${m.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Dn(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Dn(c(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${On(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${On(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Dn(t.customCss)}</textarea>
        </details>
    `;
}
function An(e, t, n) {
	t.theme = p({
		...t.theme,
		...n
	}), a(t.theme), S(e);
}
function jn(e, t, n) {
	let r = (e) => An(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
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
var Mn = [
	"id",
	"aria-label",
	"data-act"
], Nn = [
	"title",
	"aria-pressed",
	"data-stgal-layout",
	"onClick"
], Pn = [
	"id",
	"title",
	"data-act"
], Fn = ["innerHTML"], In = ["aria-label", "value"], Ln = ["value", "title"], Rn = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], zn = /* @__PURE__ */ z({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = P(() => wn.get(t.id)), r = P(() => n.value.title(t.ctx)), i = P(() => n.value.pressed?.(t.ctx)), a = P(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			An(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (F(), R("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: w(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(F(), R(V, null, N(o, (t) => B("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, D(t.label), 9, Nn)), 64))], 10, Mn)) : n.value.kind === "skin" ? (F(), R("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: w(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [B("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, Fn), B("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: C(x),
			onChange: s,
			onKeydown: c[0] ||= j(() => {}, ["stop"])
		}, [(F(!0), R(V, null, N(C(m), (e) => (F(), R("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, D(e.name), 9, Ln))), 128))], 40, In)], 10, Pn)) : (F(), R("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: w(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, Rn));
	}
}), Bn = ["data-stgal-cg-slot", "data-stgal-cg-state"], Vn = ["src", "title"], Hn = {
	key: 1,
	class: "stgal-cg-status"
}, Un = /* @__PURE__ */ z({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = T(""), r = P(() => t.store.cgView(t.step)), i = P(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = P(() => {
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
		return (t, n) => (F(), R("div", {
			class: w(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (F(), R("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Vn)) : I("", !0), i.value === "done" ? e.variant === "stage" ? (F(), R("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: j(o, ["stop"])
		}, "↻")) : I("", !0) : (F(), R("div", Hn, [B("span", null, D(a.value), 1), i.value === "empty" || i.value === "error" ? (F(), R("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: j(o, ["stop"])
		}, D(i.value === "error" ? "重试" : "生成插图"), 1)) : I("", !0)]))], 10, Bn));
	}
}), Wn = ["data-stgal-item"], Gn = { class: "stgal-item-icon" }, Kn = ["src"], qn = { key: 1 }, Jn = { class: "stgal-item-info" }, Yn = { class: "stgal-item-title" }, Xn = { key: 0 }, Zn = {
	key: 0,
	class: "stgal-item-note"
}, Qn = ["disabled"], $n = {
	key: 2,
	class: "stgal-item-error"
}, er = /* @__PURE__ */ z({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = T(!1), r = T(""), i = P(() => (Ge.value, Ke.value?.url(t.item.name) ?? null)), a = P(() => !!Ke.value && !Ge.value[t.item.name]);
		async function o() {
			if (Ke.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await Ke.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (F(), R("div", {
			class: w(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [B("div", Gn, [i.value ? (F(), R("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Kn)) : (F(), R("span", qn, "🎁"))]), B("div", Jn, [
			B("div", Yn, [
				s[0] ||= L("获得 ", -1),
				B("b", null, D(e.item.name), 1),
				s[1] ||= L(),
				e.item.count > 1 ? (F(), R("span", Xn, "×" + D(e.item.count), 1)) : I("", !0)
			]),
			e.item.note ? (F(), R("div", Zn, D(e.item.note), 1)) : I("", !0),
			a.value ? (F(), R("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: j(o, ["stop"])
			}, D(n.value ? "正在画…" : "画物品图"), 9, Qn)) : I("", !0),
			r.value ? (F(), R("div", $n, "出图失败：" + D(r.value), 1)) : I("", !0)
		])], 10, Wn));
	}
}), tr = ["data-stgal-challenge", "data-phase"], nr = { class: "stgal-challenge-info" }, rr = { class: "stgal-challenge-title" }, ir = { class: "stgal-challenge-meta" }, ar = { key: 0 }, or = { key: 1 }, sr = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, cr = {
	key: 1,
	class: "stgal-challenge-outcome"
}, lr = {
	key: 2,
	class: "stgal-challenge-outcome"
}, ur = /* @__PURE__ */ z({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = P(() => (qe.value, Je.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = P(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Je.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (F(), R("div", {
			class: w(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= B("div", { class: "stgal-challenge-icon" }, "⚔", -1), B("div", nr, [
			B("div", rr, [r[0] ||= L("挑战 ", -1), B("b", null, D(e.challenge.event), 1)]),
			B("div", ir, [e.challenge.domain ? (F(), R("span", ar, D(e.challenge.domain), 1)) : I("", !0), e.challenge.difficulty ? (F(), R("span", or, "难度：" + D(e.challenge.difficulty), 1)) : I("", !0)]),
			n.value?.phase === "settled" ? (F(), R("div", sr, "结果：" + D(n.value.outcome), 1)) : n.value?.phase === "pending" ? (F(), R("div", cr, "已打完（" + D(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (F(), R("div", lr, "扩展更新后这局无法继续，只能重打")) : I("", !0),
			i.value ? (F(), R("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: j(a, ["stop"])
			}, D(i.value), 1)) : I("", !0)
		])], 10, tr));
	}
}), dr = ["data-phase"], fr = { class: "stgal-challenge-info" }, pr = { class: "stgal-challenge-meta" }, mr = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, hr = {
	key: 1,
	class: "stgal-challenge-outcome"
}, gr = {
	key: 2,
	class: "stgal-challenge-outcome"
}, _r = {
	key: 3,
	class: "stgal-challenge-outcome"
}, vr = /* @__PURE__ */ z({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = P(() => (Ye.value, Xe.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = P(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = P(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Xe.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (F(), R("div", {
			class: w(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= B("div", { class: "stgal-challenge-icon" }, "🀄", -1), B("div", fr, [
			r[0] ||= B("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			B("div", pr, [B("span", null, "对手：" + D(a.value), 1)]),
			n.value?.phase === "settled" ? (F(), R("div", mr, "结果：" + D(n.value.note), 1)) : n.value?.phase === "pending" ? (F(), R("div", hr, "已打完（" + D(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (F(), R("div", gr, D(n.value.note), 1)) : n.value?.phase === "stale" ? (F(), R("div", _r, "扩展更新后这局无法继续，只能重开")) : I("", !0),
			i.value ? (F(), R("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: j(o, ["stop"])
			}, D(i.value), 1)) : I("", !0)
		])], 10, dr));
	}
});
// src/modules/live2d/frame.ts
function yr(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + br.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function br(e) {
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
var xr = ["srcdoc", "data-stgal-live2d-ready"], Sr = 45e3, Cr = /* @__PURE__ */ z({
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
		let n = e, r = t, i = T(null), a = T(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = yr(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return Ce(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Sr), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), U(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), xe(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (F(), R("iframe", {
			ref_key: "frame",
			ref: i,
			class: w(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: C(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, xr));
	}
});
// src/skins/slice-scale.ts
function wr(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Tr(e) {
	let t = () => wr(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var Er = {
	key: 1,
	class: "stgal-adv-scene"
}, Dr = { class: "stgal-adv-cast" }, Or = ["data-stgal-actor"], kr = ["src", "alt"], Ar = { key: 2 }, jr = {
	key: 6,
	class: "igs-dialog-layer"
}, Mr = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Nr = {
	key: 0,
	class: "igs-speaker"
}, Pr = ["data-igs-wait"], Fr = ["data-igs-align"], Ir = /* @__PURE__ */ z({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = ye(En), r = n.ctx.dialogHidden, i = P(() => n.placement.value.dialog), a = P(() => n.align.value === "auto" ? void 0 : n.align.value);
		function o() {
			r.value ? r.value = !1 : t.store.next();
		}
		let s = P(() => t.store.current.value), c = P(() => t.store.slots.value), l = P(() => t.store.scene.value), u = P(() => {
			let e = s.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), d = P(() => {
			let e = s.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}), f = P(() => x.value), p = T(null);
		U([p, f], ([e], t, n) => {
			e && n(Tr(e).stop);
		}, { flush: "post" });
		let m = P(() => {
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
		let g = T(/* @__PURE__ */ new Set()), _ = T(null), v = P(() => {
			let e = s.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (_.value = e.character), _.value;
		});
		function y(e) {
			let n = Ze.value;
			if (!n || !e || e !== v.value || g.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function b(e, t) {
			g.value = /* @__PURE__ */ new Set([...g.value, e]), Ze.value?.markFailed(e, t);
		}
		return (t, l) => (F(), R("div", {
			class: "stgal-adv",
			onClick: o
		}, [
			e.store.backgroundUrl.value ? (F(), R("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: O({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : I("", !0),
			h() ? (F(), R("div", Er, D(h()), 1)) : I("", !0),
			B("div", Dr, [(F(), R(V, null, N(["left", "right"], (t) => (F(), R(V, { key: t }, [c.value[t] ? (F(), R("div", {
				key: 0,
				class: w(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": m.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(c.value[t])
				}]]),
				"data-stgal-actor": c.value[t]
			}, [y(c.value[t]) ? (F(), H(Cr, {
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
			])) : e.store.spriteUrl(c.value[t]) ? (F(), R("img", {
				key: 1,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(c.value[t]),
				alt: c.value[t],
				draggable: "false"
			}, null, 8, kr)) : (F(), R("span", Ar, D(c.value[t]), 1))], 10, Or)) : I("", !0)], 64))), 64))]),
			s.value?.event.kind === "image" ? (F(), H(Un, {
				key: 2,
				store: e.store,
				step: s.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : s.value?.event.kind === "item" ? (F(), H(er, {
				key: s.value.index,
				item: s.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : s.value?.event.kind === "challenge" ? (F(), H(ur, {
				key: s.value.index,
				challenge: s.value.event,
				floor: s.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : s.value?.event.kind === "mahjong" ? (F(), H(vr, {
				key: s.value.index,
				mahjong: s.value.event,
				floor: s.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : I("", !0),
			C(gn)(s.value?.event) && !C(r) ? (F(), R("div", jr, [l[2] ||= B("div", { class: "igs-dialog-gradient-veil" }, null, -1), B("div", {
				ref_key: "dialogEl",
				ref: p,
				class: "igs-dialog",
				"data-igs-dialog-skin": f.value,
				"data-igs-has-speaker": u.value ? "1" : void 0,
				"data-igs-kind": s.value?.event.kind === "say" || s.value?.event.kind === "thought" || s.value?.event.kind === "narration" ? s.value.event.kind : void 0
			}, [
				u.value ? (F(), R("div", Nr, D(u.value), 1)) : I("", !0),
				B("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : ""
				}, D(d.value), 9, Pr),
				l[1] ||= B("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (F(), R("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: l[0] ||= j(() => {}, ["stop"])
				}, [(F(!0), R(V, null, N(i.value, (e) => (F(), H(zn, {
					id: e.id,
					key: e.id,
					ctx: C(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Fr)) : I("", !0)
			], 8, Mr)])) : I("", !0)
		]));
	}
}), Lr = { class: "stgal-nvl-side stgal-nvl-side-left" }, Rr = ["data-stgal-actor"], zr = ["src", "alt"], Br = { key: 1 }, Vr = {
	key: 0,
	class: "stgal-nvl-name"
}, Hr = {
	key: 5,
	class: "stgal-nvl-text"
}, Ur = { class: "stgal-nvl-side stgal-nvl-side-right" }, Wr = ["data-stgal-actor"], Gr = ["src", "alt"], Kr = { key: 1 }, qr = /* @__PURE__ */ z({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = P(() => t.store.slots.value), r = P(() => t.store.visibleHistory.value), i = P(() => t.store.current.value), a = P(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = T(null);
		U(() => t.store.cursor.value, async () => {
			await _e(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (F(), R("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (F(), R("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: O({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : I("", !0),
			B("div", Lr, [n.value.left ? (F(), R("div", {
				key: 0,
				class: w(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (F(), R("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, zr)) : (F(), R("span", Br, D(n.value.left), 1))], 10, Rr)) : I("", !0)]),
			B("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(F(!0), R(V, null, N(r.value, (t) => (F(), R("div", {
				key: t.index,
				class: w(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (F(), R("span", Vr, D(s(t)), 1)) : I("", !0), t.event.kind === "image" ? (F(), H(Un, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (F(), H(er, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (F(), H(ur, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (F(), H(vr, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (F(), R("span", Hr, D(c(t)), 1))], 2))), 128))], 512),
			B("div", Ur, [n.value.right ? (F(), R("div", {
				key: 0,
				class: w(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (F(), R("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, Gr)) : (F(), R("span", Kr, D(n.value.right), 1))], 10, Wr)) : I("", !0)])
		]));
	}
}), Jr = { class: "stgal-log" }, Yr = ["data-read", "onClick"], Xr = {
	key: 0,
	class: "stgal-log-name"
}, Zr = {
	key: 5,
	class: "stgal-log-text"
}, Qr = /* @__PURE__ */ z({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = P(() => t.store.steps.value.filter(Pt));
		function r(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function i(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		function a(e) {
			t.store.go(e);
		}
		return (t, o) => (F(), R("div", Jr, [(F(!0), R(V, null, N(n.value, (t) => (F(), R("div", {
			key: t.index,
			class: w(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration",
				"stgal-log-entry-unread": !e.store.isStepRead(t)
			}]),
			"data-read": e.store.isStepRead(t) ? "1" : "0",
			onClick: (e) => a(t.index)
		}, [r(t) ? (F(), R("span", Xr, D(r(t)), 1)) : I("", !0), t.event.kind === "image" ? (F(), H(Un, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (F(), H(er, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (F(), H(ur, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (F(), H(vr, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (F(), R("span", Zr, D(i(t)), 1))], 10, Yr))), 128))]));
	}
}), $r = { class: "stgal-resume-label" }, ei = 8e3, ti = /* @__PURE__ */ z({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = P(() => t.store.resumeOffer.value), r = T(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || t.store.dismissResume();
		}
		return U(n, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), ei), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), xe(a), (t, i) => (F(), H(me, { name: "stgal-resume" }, {
			default: ge(() => [n.value ? (F(), R("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: i[2] ||= j(() => {}, ["stop"])
			}, [
				B("span", $r, [
					i[3] ||= L("上次读到", -1),
					B("b", null, "第 " + D(n.value.floor) + " 楼", 1),
					n.value.page > 0 ? (F(), R(V, { key: 0 }, [L(" · 第 " + D(n.value.page + 1) + " 页", 1)], 64)) : I("", !0)
				]),
				B("button", {
					type: "button",
					class: "stgal-resume-btn stgal-resume-go",
					"data-stgal-resume": "continue",
					onClick: i[0] ||= (t) => e.store.acceptResume()
				}, "继续"),
				B("button", {
					type: "button",
					class: "stgal-resume-btn",
					"data-stgal-resume": "latest",
					onClick: i[1] ||= (t) => e.store.jumpToEnd()
				}, "从最新开始")
			], 512)) : I("", !0)]),
			_: 1
		}));
	}
}), ni = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, ri = /* @__PURE__ */ z({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = T(""), i = null;
		return U(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), xe(() => {
			i && clearTimeout(i);
		}), (e, t) => (F(), H(me, { name: "stgal-notice" }, {
			default: ge(() => [r.value ? (F(), R("div", ni, D(r.value), 1)) : I("", !0)]),
			_: 1
		}));
	}
}), ii = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, ai = { class: "stgal-saves-side" }, oi = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, si = ["disabled"], ci = ["disabled", "title"], li = { "data-stgal-save-count": "" }, ui = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, di = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], fi = ["src"], pi = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, mi = { class: "stgal-saves-copy" }, hi = {
	key: 0,
	class: "stgal-saves-tag"
}, gi = {
	key: 1,
	class: "stgal-saves-empty"
}, _i = ["data-stgal-detail"], vi = { class: "stgal-saves-hero" }, yi = ["src"], bi = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, xi = { class: "stgal-saves-meta" }, Si = { key: 0 }, Ci = {
	key: 1,
	class: "stgal-saves-title"
}, wi = {
	key: 2,
	class: "stgal-saves-head"
}, Ti = {
	key: 3,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Ei = {
	key: 4,
	class: "stgal-saves-actions"
}, Di = ["disabled"], Oi = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, ki = /* @__PURE__ */ z({
	__name: "SaveSlotsPane",
	props: { store: {} },
	setup(e) {
		let t = e, n = P(() => {
			let e = t.store.quickSlot.value;
			return [...e ? [{
				...e,
				isQuick: !0
			}] : [], ...t.store.saveSlots.value.map((e) => ({
				...e,
				isQuick: !1
			}))];
		}), r = P(() => t.store.saveSlots.value.length), i = P(() => r.value >= 10), a = P(() => !!t.store.position.value), o = T(""), s = P(() => n.value.find((e) => e.key === o.value) ?? null);
		U(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = T(""), l = T(!1), u = T(""), d = T(null);
		U(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : J(e);
		}
		let p = (e) => String(e).padStart(2, "0");
		function m(e) {
			if (!e) return "";
			let t = new Date(e), n = `${p(t.getMonth() + 1)}-${p(t.getDate())} ${p(t.getHours())}:${p(t.getMinutes())}`;
			return t.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? n : `${t.getFullYear()}-${n}`;
		}
		function h(e) {
			o.value = e;
		}
		function g() {
			t.store.quickSave() && (o.value = $t);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await _e(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === J(e) ? "" : u.value), !1);
		}
		function x(e, t) {
			e.key === "Escape" ? (e.stopPropagation(), l.value = !1) : e.key === "Enter" && (e.preventDefault(), b(t));
		}
		function S(e) {
			if (c.value === "overwrite") {
				let n = e.isQuick ? t.store.quickSave() : t.store.saveToSlot(e.key);
				n && (o.value = n.key);
			} else c.value === "delete" && t.store.removeSlot(e.key);
			c.value = "";
		}
		return (t, p) => (F(), R("div", ii, [B("aside", ai, [B("div", oi, [B("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, si), B("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[9] ||= L(" 存到新档位", -1), B("small", li, D(r.value) + "/" + D(C(10)), 1)], 8, ci)]), n.value.length ? (F(), R("ol", ui, [(F(!0), R(V, null, N(n.value, (t) => (F(), R("li", { key: t.key }, [B("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (F(), R("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, fi)) : (F(), R("span", pi)), B("span", mi, [B("strong", null, [t.isQuick ? (F(), R("i", hi, "快速")) : I("", !0), L(D(f(t)), 1)]), B("small", null, D(C(J)(t)) + " · " + D(m(t.at)), 1)])], 8, di)]))), 128))])) : (F(), R("p", gi, "还没有存档"))]), s.value ? (F(), R("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			B("div", vi, [e.store.thumbUrl(s.value.thumb) ? (F(), R("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, yi)) : (F(), R("span", bi))]),
			B("p", xi, [
				B("span", null, D(C(J)(s.value)), 1),
				s.value.place ? (F(), R("span", Si, D(s.value.place), 1)) : I("", !0),
				B("span", null, D(m(s.value.at)), 1)
			]),
			l.value ? M((F(), R("input", {
				key: 0,
				ref_key: "renameInput",
				ref: d,
				"onUpdate:modelValue": p[0] ||= (e) => u.value = e,
				class: "stgal-saves-rename text_pole",
				maxlength: "40",
				"aria-label": "存档名",
				"data-stgal-rename": "",
				onKeydown: p[1] ||= (e) => x(e, s.value),
				onBlur: p[2] ||= (e) => b(s.value)
			}, null, 544)), [[A, u.value]]) : (F(), R("h3", Ci, D(f(s.value)), 1)),
			s.value.head ? (F(), R("p", wi, D(s.value.head), 1)) : I("", !0),
			c.value ? (F(), R("div", Ti, [
				B("span", null, D(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				B("button", {
					type: "button",
					class: w(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[3] ||= (e) => S(s.value)
				}, D(c.value === "delete" ? "删除" : "覆盖"), 3),
				B("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[4] ||= (e) => c.value = ""
				}, "取消")
			])) : (F(), R("div", Ei, [
				B("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-primary",
					"data-stgal-act": "read",
					onClick: p[5] ||= (e) => v(s.value)
				}, "阅读"),
				B("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rename",
					onClick: p[6] ||= (e) => y(s.value)
				}, "改名"),
				B("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "overwrite",
					disabled: !a.value,
					onClick: p[7] ||= (e) => c.value = "overwrite"
				}, "覆盖", 8, Di),
				B("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[8] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, _i)) : (F(), R("div", Oi, [p[10] ||= B("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), B("p", null, D(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Ai = /* @__PURE__ */ z({
	__name: "SavePanel",
	props: { store: {} },
	setup(e) {
		let t = e, n = T(null);
		function r() {
			t.store.savePanelOpen.value = !1;
		}
		return Ce(() => void _e(() => n.value?.focus())), (t, i) => (F(), R("div", {
			class: "stgal-save-overlay",
			"data-stgal-save-panel": "",
			onClick: [j(r, ["self"]), i[0] ||= j(() => {}, ["stop"])]
		}, [B("section", {
			ref_key: "el",
			ref: n,
			class: "stgal-save-panel",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "存档",
			tabindex: "-1"
		}, [B("header", { class: "stgal-save-bar" }, [i[1] ||= B("b", null, "存档", -1), B("button", {
			type: "button",
			class: "stgal-save-close",
			"aria-label": "关闭",
			"data-stgal-save-close": "",
			onClick: r
		}, "×")]), ve(ki, { store: e.store }, null, 8, ["store"])], 512)]));
	}
}), ji = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, Mi = ["data-igs-dialog-skin", "data-igs-dread"], Ni = { class: "stgal-stage-bar" }, Pi = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Fi = { id: "igs-bar-btns" }, Ii = { id: "igs-bar-pinned" }, Li = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], Ri = ["innerHTML"], zi = { class: "stgal-stage-body" }, Bi = {
	key: 2,
	class: "stgal-empty"
}, Vi = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Hi = ["data-igs-dialog-skin"], Ui = /* @__PURE__ */ z({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = xn(n.host, n.settings), a = be(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = P(() => [i.slots.value.left, i.slots.value.right]);
		U([
			i.steps,
			i.cursor,
			We
		], () => We.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let l = P(() => c(x.value)), u = T(null);
		U([u, () => l.value.id], ([e], t, n) => {
			e && n(_(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = P(() => l.value.dread === void 0 ? void 0 : String(l.value.dread)), f = T(b());
		U(f, (e) => g(e));
		let p = T(!1), m = P(() => i.layout.value === "adv");
		U(() => i.layout.value, () => {
			p.value = !1;
		});
		let v = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: p,
			hasDialog: m
		}, y = P(() => ee({
			settings: n.settings.toolbar,
			available: (e) => Tn(e, v),
			dialogShown: m.value && !p.value && gn(i.current.value?.event)
		}));
		Se(En, {
			ctx: v,
			placement: y,
			align: P(() => n.settings.toolbar.dialogBarAlign)
		});
		let S = T(null);
		function te() {
			let e = u.value, t = S.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = h(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		U([u, () => l.value.id], () => void _e(te), { flush: "post" });
		let ne = P(() => {
			switch (i.layout.value) {
				case "nvl": return qr;
				case "log": return Qr;
				default: return Ir;
			}
		});
		function E(e) {
			document.querySelector(".stgal-gallery-overlay") || (i.savePanelOpen.value ? e.key === "Escape" && (e.preventDefault(), i.savePanelOpen.value = !1) : e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), p.value ? p.value = !1 : i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd()));
		}
		let D = null;
		function O() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		return Ce(() => {
			i.refresh(), D = Ue(n.host, () => void i.refresh()), document.addEventListener("keydown", E), document.addEventListener("visibilitychange", O), window.addEventListener("pagehide", i.flushProgress);
		}), xe(() => {
			i.flushProgress(), We.value?.stop(), D?.(), document.removeEventListener("keydown", E), document.removeEventListener("visibilitychange", O), window.removeEventListener("pagehide", i.flushProgress);
		}), (e, t) => (F(), R("div", ji, [B("div", {
			ref_key: "stageEl",
			ref: u,
			class: w(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !f.value,
				"igs-dialog-hidden": p.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value
		}, [B("header", Ni, [t[2] ||= B("span", { class: "stgal-stage-title" }, "ST-GaL", -1), B("div", Pi, [
			M(B("div", Fi, [(F(!0), R(V, null, N(y.value.top, (e) => (F(), H(zn, {
				id: e.id,
				key: e.id,
				ctx: v,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))], 512), [[de, !f.value]]),
			B("div", Ii, [(F(!0), R(V, null, N(y.value.pinned, (e) => (F(), H(zn, {
				id: e.id,
				key: e.id,
				ctx: v,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))]),
			B("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "toggle-bar",
				title: f.value ? "展开工具栏" : "收起工具栏",
				"aria-label": f.value ? "展开工具栏" : "收起工具栏",
				"aria-expanded": !f.value,
				onClick: t[0] ||= (e) => f.value = !f.value,
				innerHTML: C(Y).toggleBar
			}, null, 8, Li),
			B("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "close",
				title: "退出",
				"aria-label": "退出",
				onClick: t[1] ||= (e) => r("close"),
				innerHTML: C(Y).close
			}, null, 8, Ri)
		])]), B("main", zi, [
			t[4] ||= B("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			o ? (F(), H(C(a), {
				key: 0,
				scene: C(i).scene.value,
				cast: s.value
			}, null, 8, ["scene", "cast"])) : I("", !0),
			(F(), H(he(ne.value), { store: C(i) }, null, 8, ["store"])),
			ve(ti, { store: C(i) }, null, 8, ["store"]),
			ve(ri, { store: C(i) }, null, 8, ["store"]),
			C(i).savePanelOpen.value ? (F(), H(Ai, {
				key: 1,
				store: C(i)
			}, null, 8, ["store"])) : I("", !0),
			C(i).steps.value.length ? I("", !0) : (F(), R("div", Bi, "当前聊天没有可演出的内容。")),
			B("div", Vi, [B("div", {
				ref_key: "probeEl",
				ref: S,
				class: "igs-dialog",
				"data-igs-dialog-skin": l.value.id
			}, [...t[3] ||= [B("div", { class: "igs-text" }, "　", -1)]], 8, Hi)])
		])], 10, Mi)]));
	}
}), Wi = "stgal-root", Gi = null;
function Ki(e, t) {
	if (document.getElementById(Wi)) return;
	let n = document.createElement("div");
	n.id = Wi, document.body.appendChild(n), Gi = fe(Ui, {
		host: e,
		settings: t,
		onClose: () => qi()
	}), Gi.mount(n);
}
function qi() {
	Gi &&= (Gi.unmount(), null), document.getElementById(Wi)?.remove();
}
// src/host/power.ts
var Ji = /* @__PURE__ */ new Set();
function Yi(e) {
	return Ji.add(e), () => Ji.delete(e);
}
async function Xi(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, S(e), n || qi();
		for (let e of Ji) e(n);
		await q(e, t), await G({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var Zi = "stgal-qr", Qi = "ST-Gal", $i = null, ea = null;
function ta() {
	ea?.remove(), ea = null;
}
function na(e, t) {
	ta();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", ta);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), ta(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), ea = n;
}
function ra() {
	let e = document.getElementById("extensions-settings-button")?.querySelector(".drawer-toggle"), t = document.getElementById("rm_extensions_block");
	e && t && !t.classList.contains("openDrawer") && e.click();
	let n = document.getElementById("stgal-settings-panel"), r = n?.querySelector(".inline-drawer-content");
	n && r && getComputedStyle(r).display === "none" && n.querySelector(".inline-drawer-toggle")?.click(), setTimeout(() => n?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	}), 300);
}
function ia() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function aa(e, t, n) {
	let r = document.createElement("div");
	r.id = Zi, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${Qi}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void Xi(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void Xi(e, t, !0)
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
			run: ra
		}
	];
	return i.addEventListener("click", (e) => {
		t.enabled ? n.openReader() : na(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), na(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), na(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function oa(e, t, n) {
	let r = document.getElementById(Zi);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = ia();
	i && (r && r.parentElement === i || (r?.remove(), i.append(aa(e, t, n))));
}
function sa(e, t, n) {
	if ($i) return;
	let r = () => oa(e, t, n);
	$i = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && $i.observe(i, {
		childList: !0,
		subtree: !0
	}), $i.observe(document.body, { childList: !0 }), Yi(() => document.getElementById(Zi)?.stgalSync?.()), r();
}
function ca(e, t, n) {
	oa(e, t, n);
}
// src/ui/draw-panel.ts
function Q(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function la(e) {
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
function ua(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of ke()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Q(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Le();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Me(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Q(e.version)} 可用 · 白名单 ${Q(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Le();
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
			await Fe(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await je(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Q(e.message)}</small>`;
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
			let r = await Ve(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && ue(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Q(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), je(t).then(o);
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
var da = {
	tolerance: 40,
	feather: !0
};
function fa(e, t, n) {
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
function pa(e, t, n, r = da) {
	let [i, a, o] = fa(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function ma(e, t = da) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return pa(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function ha(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function ga(e, n, r, i, a, o, c) {
	let l = s(n, r), u = await Pe(e, {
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
		blob: a ? await ma(u.blob, a) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: l,
		channel: u.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var _a = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, va = { class: "stgal-studio-head" }, ya = { class: "stgal-studio-card" }, ba = { class: "stgal-studio-form" }, xa = { class: "stgal-studio-row" }, Sa = ["value"], Ca = ["value"], wa = { class: "stgal-studio-row" }, Ta = { class: "stgal-studio-row stgal-studio-row-top" }, Ea = { class: "stgal-studio-row" }, Da = { class: "stgal-studio-row" }, Oa = ["disabled"], ka = { class: "stgal-studio-row" }, Aa = ["disabled"], ja = { class: "stgal-studio-moods" }, Ma = ["value"], Na = { class: "stgal-studio-actions" }, Pa = ["disabled"], Fa = ["disabled"], Ia = ["disabled"], La = { "data-stgal-studio-mode": "" }, Ra = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, za = { class: "stgal-studio-grid" }, Ba = ["data-stgal-studio-cell", "data-stgal-studio-state"], Va = { class: "stgal-studio-thumb" }, Ha = ["src", "alt"], Ua = { key: 1 }, Wa = {
	key: 2,
	class: "stgal-studio-error"
}, Ga = { key: 3 }, Ka = { class: "stgal-studio-cell-bar" }, qa = { key: 0 }, Ja = ["onUpdate:modelValue"], Ya = ["disabled", "onClick"], $ = "平和", Xa = /* @__PURE__ */ z({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = bt(n.host)[0] ?? "", o = n.settings.studio, s = T(o.dna[0]?.name ?? ""), c = E(structuredClone(o.dna[0] ?? l(""))), u = T([...o.moods]), d = E(/* @__PURE__ */ new Map()), f = T(!1), p = T(""), m = T(null), h = T(""), g = null, _ = (e) => {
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
		}, v = P(() => [...d].filter(([, e]) => e.state === "done" && e.keep && e.blob)), y = P(() => !f.value && !!c.name.trim() && !!c.appearance.trim());
		function b() {
			let e = ne(c);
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
		async function w() {
			let e = await ze(n.settings);
			m.value = e ? e.img2img : null, h.value = e?.label ?? "";
		}
		let O = P(() => m.value === null ? "没有可用的出图通道" : m.value ? `图生图差分（${h.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${h.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function re(e) {
			let t = d.get($);
			return t?.state === "done" && t.raw && t.key === ha(e) ? t.raw : null;
		}
		async function ie(e, t) {
			let r = _(e);
			r.state = "running", r.error = "";
			try {
				let i = ne(c);
				if (!i) throw Error("请先填写角色名");
				let a = o.cutout ? {
					tolerance: o.tolerance,
					feather: !0
				} : null, s = e !== $ && m.value ? re(i) : null;
				if (e !== $ && m.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: o.strength
				} : void 0, u = await ga(n.settings, i, e, t, a, g?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: ha(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function k(e, t) {
			if (y.value) {
				b(), f.value = !0, p.value = "", g = new AbortController();
				try {
					await w();
					for (let n of e) if (g.signal.aborted || (await ie(n, t(n)), n === $ && m.value && _(n).state !== "done")) break;
				} finally {
					f.value = !1, g = null;
				}
			}
		}
		let oe = () => k([$], () => 0);
		function se() {
			let e = ne(c), t = u.value.filter((e) => e !== $ && _(e).state !== "done");
			return k(!e || !re(e) || u.value.includes($) && _($).state !== "done" ? [$, ...t] : t, () => 0);
		}
		async function ce(e) {
			await k([e], () => _(e).attempt + 1), e === $ && m.value && [...d].some(([e, t]) => e !== $ && t.state === "done") && (p.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let le = () => g?.abort();
		async function ue() {
			if (!f.value && a && v.value.length) {
				b(), f.value = !0;
				try {
					let e = v.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ae(a, c.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: a } })), p.value = `已写入「${a}」图包：${c.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					p.value = `写入失败：${e?.message ?? e}`;
				} finally {
					f.value = !1;
				}
			}
		}
		return U(u, () => {
			o.moods = [...u.value], S(n.host);
		}), Ce(() => void w()), xe(() => {
			g?.abort(), x();
		}), (t, n) => (F(), R("div", _a, [
			B("header", va, [
				n[15] ||= B("b", null, "立绘工坊", -1),
				B("span", ya, "写入角色卡：" + D(C(a) || "（未打开角色聊天）"), 1),
				B("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			B("section", ba, [
				B("div", xa, [n[17] ||= B("label", null, "已存角色", -1), B("select", {
					value: s.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => ee(e.target.value)
				}, [n[16] ||= B("option", { value: "" }, "（新角色）", -1), (F(!0), R(V, null, N(C(o).dna, (e) => (F(), R("option", {
					key: e.name,
					value: e.name
				}, D(e.name), 9, Ca))), 128))], 40, Sa)]),
				B("div", wa, [n[18] ||= B("label", null, "角色名", -1), M(B("input", {
					"onUpdate:modelValue": n[2] ||= (e) => c.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[A, c.name]])]),
				B("div", Ta, [n[19] ||= B("label", null, "外观标签", -1), M(B("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => c.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[A, c.appearance]])]),
				B("div", Ea, [n[20] ||= B("label", null, "负面词", -1), M(B("input", {
					"onUpdate:modelValue": n[4] ||= (e) => c.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[A, c.negativePrompt]])]),
				B("div", Da, [
					n[21] ||= B("label", null, "尺寸", -1),
					M(B("input", {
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
					n[22] ||= B("span", null, "×", -1),
					M(B("input", {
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
					n[23] ||= B("label", null, "种子", -1),
					M(B("input", {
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
					B("button", {
						type: "button",
						title: "换一个种子",
						disabled: f.value,
						onClick: te
					}, "🎲", 8, Oa)
				]),
				B("div", ka, [
					B("label", null, [M(B("input", {
						"onUpdate:modelValue": n[8] ||= (e) => C(o).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => C(S)(e.host)
					}, null, 544), [[pe, C(o).cutout]]), n[24] ||= L(" 抠除纯色背景", -1)]),
					n[25] ||= B("label", null, "容差", -1),
					M(B("input", {
						"onUpdate:modelValue": n[10] ||= (e) => C(o).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => C(S)(e.host)
					}, null, 544), [[
						A,
						C(o).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= B("label", null, "差分强度", -1),
					M(B("input", {
						"onUpdate:modelValue": n[12] ||= (e) => C(o).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: m.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => C(S)(e.host)
					}, null, 40, Aa), [[
						A,
						C(o).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				B("div", ja, [(F(!0), R(V, null, N(C(i), (e) => (F(), R("label", { key: e }, [M(B("input", {
					"onUpdate:modelValue": n[14] ||= (e) => u.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Ma), [[pe, u.value]]), L(" " + D(e), 1)]))), 128))]),
				B("div", Na, [
					B("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "base",
						onClick: oe
					}, "试画底图（平和）", 8, Pa),
					B("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "all",
						onClick: se
					}, "批量生成所选表情", 8, Fa),
					f.value ? (F(), R("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: le
					}, "停止")) : I("", !0),
					B("button", {
						type: "button",
						disabled: f.value || !C(a) || !v.value.length,
						"data-stgal-studio-action": "commit",
						onClick: ue
					}, " 写入图包（" + D(v.value.length) + "） ", 9, Ia)
				]),
				B("small", La, D(O.value), 1),
				p.value ? (F(), R("div", Ra, D(p.value), 1)) : I("", !0)
			]),
			B("section", za, [(F(!0), R(V, null, N(u.value, (e) => (F(), R("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": _(e).state
			}, [B("div", Va, [_(e).url ? (F(), R("img", {
				key: 0,
				src: _(e).url,
				alt: e
			}, null, 8, Ha)) : _(e).state === "running" ? (F(), R("span", Ua, "出图中…")) : _(e).state === "error" ? (F(), R("span", Wa, D(_(e).error), 1)) : (F(), R("span", Ga, "未生成"))]), B("div", Ka, [
				B("b", null, D(e), 1),
				_(e).state === "done" ? (F(), R("label", qa, [M(B("input", {
					"onUpdate:modelValue": (t) => _(e).keep = t,
					type: "checkbox"
				}, null, 8, Ja), [[pe, _(e).keep]]), n[27] ||= L(" 保留", -1)])) : I("", !0),
				B("button", {
					type: "button",
					disabled: !y.value,
					title: "换种子重画这一张",
					onClick: (t) => ce(e)
				}, "↻", 8, Ya)
			])], 8, Ba))), 128))])
		]));
	}
}), Za = "stgal-studio-root", Qa = null;
function $a(e, t) {
	if (Qa) return;
	let n = document.createElement("div");
	n.id = Za, n.className = "stgal-studio-overlay", document.body.appendChild(n), Qa = fe(Xa, {
		host: e,
		settings: t,
		onClose: eo
	}), Qa.mount(n);
}
function eo() {
	Qa?.unmount(), Qa = null, document.getElementById(Za)?.remove();
}
// src/ui/settings-panel.ts
var to = "stgal-settings-panel";
function no(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ro(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function io(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function ao(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(to)) return;
	let i = document.createElement("div");
	i.id = to, i.innerHTML = `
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
                <div data-stgal="theme">${kn(t)}</div>
                <hr>
                <div data-stgal="draw">${la(t)}</div>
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
		Xi(e, t, n.target.checked);
	}), Yi((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, S(e), ca(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, it(t), S(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, S(e), q(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), S(e), q(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, S(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, S(e), G({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, S(e), Qe.value?.refresh();
	}), a("mod-live2d").addEventListener("change", (n) => {
		t.modules.live2d = n.target.checked, S(e), G({
			host: e,
			settings: t
		});
	}), a("mod-challenge").addEventListener("change", (n) => {
		t.modules.challenge = n.target.checked, S(e), G({
			host: e,
			settings: t
		});
	}), a("mod-mahjong").addEventListener("change", (n) => {
		t.modules.mahjong = n.target.checked, S(e), G({
			host: e,
			settings: t
		});
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, S(e), G({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, S(e), G({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, S(e), G({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, S(e), G({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, S(e), G({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => $a(e, t)), jn(a("theme"), e, t), ua(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			so(e, t, a.settings), io("success", "设置已导入。"), i.remove(), ao(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			io("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				io("success", `已导入角色卡「${await co(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				io("error", `导入失败：${e.message}`);
			}
			await l(), q(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await le(i), await l(), q(e, t));
	});
	async function l() {
		try {
			let e = await oe();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${no(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${ro(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${no(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${no(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), oo && window.removeEventListener("stgal:packs-changed", oo), oo = () => {
		l(), q(e, t);
	}, window.addEventListener("stgal:packs-changed", oo);
}
var oo = null;
function so(e, t, n) {
	Object.assign(t, y(n)), S(e), a(t.theme), it(t), q(e, t);
}
async function co(e) {
	let t = ft(new Uint8Array(await e.arrayBuffer()));
	return await se(t), t.characterName;
}
// src/cg/auto.ts
var lo = !1;
async function uo(e, t) {
	if (lo) return 0;
	lo = !0;
	let n = 0;
	try {
		let r = (await we(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = Nt(r.map((e) => De(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Be(e, o)) try {
				await Ne(e, t, o, Ht(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		lo = !1;
	}
	return n;
}
function fo(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && uo(e, t);
	});
}
// src/main.ts
async function po() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = $e();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = te(t);
	e(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), a(n.theme), Ae(t, n);
	let r = {
		openReader: () => {
			n.enabled && Ki(t, n);
		},
		closeReader: () => qi()
	};
	rt(t, n, r), sa(t, n, r), ao(t, n, r), jt(t, n), fo(t, n), tt(), await G({
		host: t,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function mo() {
	po();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, mo) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", mo, { once: !0 }) : mo();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
