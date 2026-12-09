import { A as e, C as t, Ct as n, D as r, E as i, Et as a, M as o, N as s, O as c, P as l, S as u, St as d, T as f, Tt as p, _ as m, _t as h, a as g, b as _, bt as v, c as y, ct as b, d as x, dt as S, f as ee, ft as C, g as w, gt as T, h as te, ht as E, i as ne, j as re, k as ie, l as ae, lt as oe, m as se, mt as ce, n as le, o as D, p as ue, r as O, s as de, t as k, u as fe, ut as pe, v as me, vt as he, w as ge, wt as _e, x as ve, xt as ye, y as be, yt as xe } from "./modules/settings.js";
import { i as Se, r as Ce, t as we } from "./modules/registry.js";
import { T as A, et as j, m as M, p as N, rt as P, tt as Te, v as Ee } from "./modules/reactivity.esm-bundler.js";
import { o as De } from "./modules/nai.js";
import { _ as Oe, c as ke, d as Ae, h as je, o as Me, r as Ne, t as Pe } from "./modules/store.js";
import { a as Fe, i as Ie, l as F, n as Le, o as Re, r as ze, s as Be, t as Ve } from "./modules/runtime-dom.esm-bundler.js";
import { D as He, E as I, M as Ue, N as L, S as We, T as Ge, a as R, b as z, c as B, d as V, f as Ke, j as H, l as U, m as W, o as G, p as qe, r as K, s as q, v as Je, w as J, x as Ye, y as Xe } from "./modules/runtime-core.esm-bundler.js";
import { n as Ze, r as Qe, t as $e } from "./modules/chat.js";
import { r as et } from "./modules/directive-tags.js";
import { a as tt, c as nt, d as rt, f as it, h as at, i as ot, l as st, m as ct, n as lt, p as ut, r as dt, s as ft, t as pt, u as mt } from "./modules/service.js";
import { r as ht } from "./modules/character-hook.js";
import { t as gt } from "./modules/events.js";
import { t as _t } from "./modules/bgm-hook.js";
import { n as vt, t as yt } from "./modules/item-hook.js";
import { n as bt, t as xt } from "./modules/challenge-hook.js";
import { n as St, t as Ct } from "./modules/mahjong-hook.js";
import { t as wt } from "./modules/live2d-hook.js";
import { t as Tt } from "./modules/stats-hook.js";
// src/host/context.ts
function Et() {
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
// src/modules/manifest.ts
function Dt() {
	we("hello", () => import("./modules/hello.js")), we("state", () => import("./modules/state.js")), we("gallery", () => import("./modules/gallery.js")), we("items", () => import("./modules/items.js")), we("bgm", () => import("./modules/bgm.js")), we("profile", () => import("./modules/profile.js")), we("stats", () => import("./modules/stats.js")), we("live2d", () => import("./modules/live2d.js")), we("challenge", () => import("./modules/challenge.js")), we("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var Ot = "stgal-wand-entry";
function kt(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Ot)) return;
	let i = document.createElement("div");
	i.id = Ot, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), At(t);
}
function At(e) {
	let t = document.getElementById(Ot);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var jt = "igs-character-card", Mt = "igs-gen:", Y = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Nt(e) {
	let t = Y(e), n = {};
	for (let [e, r] of Object.entries(Y(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(Y(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(Y(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(Y(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(Y(n))) {
			let n = {};
			for (let [e, t] of Object.entries(Y(Y(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(Y(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function Pt(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Ft = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function It(e, t) {
	let n = [];
	for (let r of Object.values(Y(e))) {
		let e = Y(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = Y(e.files), o = null;
		for (let n of Ft) {
			let r = Y(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Pt(e[n]);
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
function Lt(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${jt} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: Nt(n.library),
		images: It(n.images, i),
		moodGroups: T(n.moodGroups),
		timeGroups: T(n.timeGroups),
		weatherGroups: T(n.weatherGroups),
		spriteLayouts: Y(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Rt(e) {
	return Lt(De(e));
}
function zt(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function Bt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Vt(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = h(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of E(a)) if (e[t]) return {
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
function Ht(e, t, n, r, i = "") {
	let a = Bt(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Vt(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Vt(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function Ut(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = h(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function Wt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Gt(e, t, n) {
	let r = Wt(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = Ut(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = Ut(r.weathers, n.weather, t.weatherGroups);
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
function Kt(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function qt() {
	let e = M([]), t = M(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = ce(t, i.moodGroups), n = ce(n, i.timeGroups), r = ce(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await ke(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = zt(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), Me(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t) {
		for (let n of e.value) {
			let e = Bt(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function c(t) {
		let n = /* @__PURE__ */ new Set();
		for (let r of e.value) for (let e of r.library.characterAliases[t] ?? []) n.add(e);
		return [...n];
	}
	function l(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = Ht(i.library, a, t, n, r);
			if (e.ref) return o(i, e.ref);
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
			let e = Gt(r.library, n, t);
			if (e.ref) return o(r, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function d(t) {
		if (!t.location && !t.time) return "";
		let n = i();
		for (let r of e.value) {
			let e = Gt(r.library, n, t);
			if (!e.ref) continue;
			let i = zt(e.ref);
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
		} : o(i, Mt + n.slice(r + 1));
	}
	function p() {
		for (let e of n.values()) URL.revokeObjectURL(e);
		n.clear();
	}
	return {
		packs: e,
		version: t,
		load: a,
		canonicalName: s,
		aliasesOf: c,
		sprite: l,
		background: u,
		backgroundRef: d,
		imageUrl: f,
		dispose: p
	};
}
// src/prompt/inject.ts
var Jt = "ST-GaL", Yt = 1, Xt = 0, Zt = 40, Qt = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function $t(e) {
	return e.length > Zt ? `${e.slice(0, Zt).join("、")}等` : e.join("、");
}
function en(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${$t(o)}）`), i.length && (s += `：表情 ${$t(i)}`), a.length && (s += `；服装 ${$t(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${$t(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${$t(n)}`), r.join("\n");
}
function tn(e) {
	let t = en(e);
	return t ? `${Qt}\n${t}` : Qt;
}
function nn(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? tn(n) : "";
	r.setExtensionPrompt(Jt, i, Yt, t.prompt.depth, !1, Xt);
}
// src/prompt/sync.ts
async function rn(e, t) {
	let n = [];
	for (let t of Kt(e)) try {
		let e = await ke(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	nn(e, t, n);
}
function an(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void rn(e, t)), rn(e, t);
}
// src/stage/script.ts
var on = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function sn(e) {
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
function cn(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function ln(e, t) {
	let n = { ...on }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = un(n, r));
	}
	return n;
}
function un(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function dn(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && cn(t)) return n;
	}
	return -1;
}
function fn(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && cn(t)) return n;
	}
	return -1;
}
function pn(e) {
	return fn(e, e.length);
}
// src/stage/slots.ts
function mn(e, t) {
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
function hn(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function gn(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(hn(n)) : n.index > t && a.push(hn(n)) : n.floor === r - 1 && n.index < t && i.push(hn(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: ln(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function _n(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function vn(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function yn(e) {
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
function bn(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!cn(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function xn(e, t, n, r = -1, i = bn(e)) {
	let a = e[t];
	if (!a || !cn(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: _n(yn(a)),
		hash: c === void 0 ? "" : vn(c)
	};
}
function Sn(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function Cn(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function wn(e, t, n, r = bn(e)) {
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
	let o = r.get(a), s = o.map((t) => _n(yn(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && vn(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var Tn = "stgal.reading:", En = "stgal_reading", Dn = "quick";
function On() {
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
function kn(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function An(e) {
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
function jn(e) {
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
var Mn = /^(https?:|\/|user\/|cg:|pack:)/;
function Nn(e) {
	let t = jn(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && Mn.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Pn = (e, t) => t.at - e.at;
function Fn(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = Nn(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Pn).slice(0, 10);
}
function In(e) {
	let t = On();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = jn(n.last), t.far = jn(n.far);
	let r = An(n.read);
	t.read = kn(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = Nn(n.quick);
	return t.quick = i ? {
		...i,
		key: Dn
	} : null, t.slots = Fn(n.slots), t;
}
var Ln = (e, t) => e ? t && t.at > e.at ? t : e : t, Rn = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, zn = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function Bn(e, t) {
	let n = In(e), r = In(t), i = An(n.read);
	for (let e of An(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, zn(o.get(e.key), e));
	return {
		v: 1,
		last: Ln(n.last, r.last),
		far: Rn(n.far, r.far),
		read: kn(i),
		partial: a,
		quick: zn(n.quick, r.quick),
		slots: [...o.values()].sort(Pn).slice(0, 10)
	};
}
function Vn(e, t, n) {
	let r = In(e), i = (e) => !!(e && e.floor <= t), a = [...An(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: kn(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Hn(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = On(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = kn(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(Tn + s, JSON.stringify(n)), o.localWrites++;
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
		return Nn({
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
			if (g(), s = n, c = On(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(Tn + s);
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
				c = Bn(t, n), n && (u = JSON.stringify(In(n)));
			}
			return l = An(c.read), f++, p();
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
			let t = x(e, Dn, c.quick?.name ?? "");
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
		replace(e) {
			s && (c = In(e), l = An(c.read), y());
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
// src/reading/rewind.ts
var Un = "stgal.rewind", Wn = "已从此处开始新分支，原剧情保留在原聊天", Gn = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", Kn = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", qn = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, Jn = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), Yn = (e) => ({
	ok: !1,
	reason: e,
	text: qn[e]
});
function Xn(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function Zn(e) {
	try {
		e?.removeItem(Un);
	} catch {}
}
async function Qn(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = $e(t.host);
	if (!a || !r) return Yn("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return Yn("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return Yn("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return Yn("swipe-changed");
	let u = l ? {
		floor: e.floor,
		page: 0,
		head: "",
		hash: "",
		at: n()
	} : {
		floor: e.floor,
		page: Math.max(0, e.page),
		head: e.head,
		hash: e.hash,
		at: n()
	};
	try {
		let i = {
			from: a,
			seed: Vn(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Un, JSON.stringify(i));
	} catch {
		return Zn(r), Yn("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return Zn(r), Yn("branch-failed");
	let f = Xn(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Un, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function $n(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = Xn(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (Zn(n), null) : Jn(e, String(r.from ?? "")) || r.branch && !Jn(e, r.branch) ? null : (Zn(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function er(e) {
	let t = e.event;
	switch (t.kind) {
		case "say":
		case "thought": return {
			label: t.character,
			text: t.text
		};
		case "narration": return {
			label: "",
			text: t.text
		};
		case "image": return {
			label: "",
			text: "［插图］"
		};
		case "item": return {
			label: "",
			text: `［获得：${t.name}］`
		};
		case "challenge": return {
			label: "",
			text: `［挑战：${t.event}］`
		};
		case "mahjong": return {
			label: "",
			text: "［麻将］"
		};
		default: return {
			label: "",
			text: ""
		};
	}
}
var tr = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), nr = "stgal.index.group";
function rr(e) {
	return tr.some(([t]) => t === e) ? e : "place";
}
function ir(e = globalThis.localStorage) {
	try {
		return rr(e?.getItem(nr));
	} catch {
		return "place";
	}
}
function ar(e, t = globalThis.localStorage) {
	try {
		t?.setItem(nr, e);
	} catch {}
}
var or = Object.freeze({
	chapter: 34,
	floor: 56
}), sr = (e) => String(e).padStart(2, "0");
function cr(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${sr(t.getMonth() + 1)}-${sr(t.getDate())}`;
}
function lr(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? cr(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : cr(n);
}
function ur(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function dr(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? ur(e.day, n) : "" : t === "place" ? e.place : "";
}
function fr(e, t, n = /* @__PURE__ */ new Set(), r = cr(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = dr(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
		e && e !== a?.name && (a = {
			kind: "chapter",
			key: `${t}:${o.floor}`,
			name: e,
			count: 0
		}, i.push(a)), a.count++, n.has(a.key) || i.push({
			kind: "floor",
			floor: o.floor
		});
	}
	return i;
}
function pr(e, t = or) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function mr(e, t, n, r, i = 8) {
	let a = e.length;
	if (!a) return {
		from: 0,
		to: 0
	};
	let o = Math.max(0, Math.min(n, t)), s = o + Math.max(0, r), c = 0, l = a - 1;
	for (; c < l;) {
		let t = c + l + 1 >> 1;
		e[t] <= o ? c = t : l = t - 1;
	}
	let u = c;
	for (; u < a && e[u] < s;) u++;
	return {
		from: Math.max(0, c - i),
		to: Math.min(a, Math.max(u, c + 1) + i)
	};
}
function hr(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function gr(e, t, n, r = cr(Date.now())) {
	let i = fr(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function _r(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function vr(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/ui/reader-store.ts
var yr = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function br(e) {
	return !e || !yr.has(e.kind);
}
function xr(e) {
	return Hn({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => $e(e),
			read: () => e.ctx().chatMetadata?.[En],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[En] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[En] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function Sr(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var Cr = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", wr = "已找回最接近的位置", Tr = "10/10";
function Er(e, t, n = xr(e)) {
	let r = Ee([]), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = (e) => i.get(e), s = M(-1), c = M(t.layout), l = M(!0), u = qt(), d = Ee(/* @__PURE__ */ new Map()), f = M(0), p = M(0), m = M(null), h = M(0), g = !1, _ = null, v = R(() => s.value >= 0 ? r.value[s.value] ?? null : null), y = R(() => bn(r.value)), b = R(() => xn(r.value, s.value, o, -1, y.value)), x = R(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), S = (e) => {
		let t = b.value;
		return t ? Cn(y.value, t.floor, e, (e) => x.value.has(e)) : -1;
	}, ee = R(() => (b.value?.page ?? 0) <= 0), C = R(() => !b.value || b.value.page >= b.value.total - 1), w = R(() => S(-1) >= 0), T = R(() => S(1) >= 0);
	function te() {
		if (!g) return;
		let t = xn(r.value, s.value, o, Qe(e), y.value);
		t && (n.note({
			...t,
			streaming: t.floor === Qe(e)
		}), p.value++);
	}
	function E() {
		g = !0;
	}
	let ne = R(() => ln(r.value, s.value)), re = R(() => dn(r.value, s.value) < 0), ie = R(() => fn(r.value, s.value) < 0), ae = R(() => r.value.slice(0, s.value + 1).filter((e) => e.event.kind !== "scene")), oe = R(() => {
		let e = [];
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return mn(e).slots;
	}), se = R(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || ht(n.character)
			});
		}
		return e;
	});
	function ce(e) {
		if (!e) return null;
		let t = se.value.get(e);
		return u.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let le = R(() => u.background(ne.value).url);
	function D(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: d.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function ue(t) {
		let n = D(t);
		if (!n) return null;
		f.value;
		let r = pt(e, n);
		return {
			target: n,
			url: r ? lt(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: dt.get(tt(n)) ?? null
		};
	}
	async function de(n) {
		let i = D(n);
		if (i) try {
			await ot(e, t, i, gn(r.value, n.index));
		} finally {
			f.value++;
		}
	}
	function k(e) {
		e < 0 || e >= r.value.length || (E(), m.value = null, s.value = e, l.value = dn(r.value, e) < 0, te());
	}
	function fe() {
		let e = dn(r.value, s.value);
		e >= 0 ? k(e) : (E(), l.value = !0);
	}
	function pe() {
		let e = fn(r.value, s.value);
		e >= 0 && k(e), l.value = !1;
	}
	function me() {
		let e = S(-1);
		e >= 0 && k(Sn(y.value, e, "first"));
	}
	function he() {
		let e = S(1);
		e >= 0 && k(Sn(y.value, e, "first"));
	}
	function ge() {
		let e = b.value;
		e && k(Sn(y.value, e.floor, "first"));
	}
	function _e() {
		let e = b.value;
		e && k(Sn(y.value, e.floor, "last"));
	}
	function ve() {
		k(pn(r.value)), l.value = !0;
	}
	function ye() {
		let e = m.value;
		e && k(e.index);
	}
	function be() {
		m.value && (m.value = null, E(), te());
	}
	function xe(n) {
		c.value = n, t.layout = n, O(e);
	}
	async function Se() {
		await u.load(Kt(e));
		let t = await Ze(e), c = l.value ? null : xn(r.value, s.value, o, Qe(e), y.value), m = $e(e), v = m !== _;
		d.value = new Map(t.map((e) => [e.index, e.swipeId])), i = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), a = new Map(t.map((e) => [e.index, lr(e.sendDate)])), f.value++;
		let b = sn(t.filter((e) => !e.isSystem).map((e) => {
			let t = et(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = u.canonicalName(e.character));
			return t;
		}));
		if (v) {
			_ = m, g = !1, l.value = !0, n.open(m);
			let e = $n(m);
			if (e && n.replace(e.seed), p.value++, h.value++, r.value = b, s.value = pn(b), e) {
				let t = wn(b, e.pos, o, y.value);
				t.index >= 0 ? k(t.index) : E(), N(Wn);
				return;
			}
			Ce();
		} else if (r.value = b, l.value || s.value >= b.length) s.value = pn(b), te();
		else if (c) {
			let e = wn(b, c, o, y.value);
			e.index >= 0 && (s.value = e.index);
		}
	}
	function Ce() {
		m.value = null;
		let e = n.last(), t = wn(r.value, e, o, y.value), i = b.value?.floor ?? -1;
		t.index < 0 || i < 0 ? E() : t.floor >= i ? (s.value = t.index, l.value = dn(r.value, t.index) < 0, E()) : m.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function we() {
		n.flush();
	}
	let A = M(null), j = 0;
	function N(e) {
		A.value = {
			id: ++j,
			text: e
		};
	}
	let P = M("");
	function Te(e = "floors") {
		P.value = e;
	}
	function De() {
		P.value = "";
	}
	function Oe(e) {
		e < 0 || (De(), k(e));
	}
	function ke() {
		let t = v.value;
		if (!t) return "";
		for (let n = s.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = D(i), o = a ? pt(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return u.backgroundRef(ne.value);
	}
	function Ae() {
		let t = b.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === Qe(e) ? "" : t.hash,
			thumb: ke(),
			place: ne.value.location,
			swipe: d.value.get(t.floor) ?? null
		} : null;
	}
	let je = R(() => (h.value, n.quick())), Me = R(() => (h.value, n.slots()));
	function Ne() {
		h.value++, p.value++;
	}
	function Pe() {
		let e = Ae(), t = e ? n.quickSave(e) : null;
		return Ne(), N(t?.ok ? `已快速存档：${Sr(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function Fe(e) {
		let t = Ae();
		if (!t) return N("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return Ne(), r.ok ? N(e ? `已覆盖：${r.slot.name || Sr(r.slot)}` : `已存档：${Sr(r.slot)}`) : N(r.reason === "full" ? `档位已满（${Tr}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function Ie(e, t) {
		let r = n.renameSlot(e, t);
		return Ne(), r;
	}
	function F(e) {
		let t = n.removeSlot(e);
		return Ne(), t && N("已删除存档"), t;
	}
	function Le(e) {
		if (!e) return N("还没有快速存档"), !1;
		let t = wn(r.value, e, o, y.value);
		if (t.index < 0) return N("当前聊天没有可演出的内容"), !1;
		Oe(t.index);
		let n = [];
		t.reason !== "exact" && n.push(wr);
		let i = d.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(Cr), n.length && N(n.join("；")), !0;
	}
	function Re() {
		return Le(n.quick());
	}
	let ze = M(!1);
	async function Be(t, r = !1) {
		ze.value = !0;
		try {
			let i = await Qn(t, {
				host: e,
				data: () => n.data(),
				useCurrentSwipe: r
			});
			return i.ok && De(), i;
		} finally {
			ze.value = !1;
		}
	}
	function Ve(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function He(e) {
		return e ? e.startsWith("cg:") ? lt(e.slice(3)) : u.imageUrl(e).url : null;
	}
	let I = R(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: a.get(i.floor) ?? ""
		}));
		return e;
	}), Ue = null, L = /* @__PURE__ */ new Map();
	function We(e) {
		Ue !== r.value && (L.clear(), Ue = r.value);
		let t = L.get(e);
		if (t) return t;
		let n = y.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = er(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return L.set(e, s), s;
	}
	function Ge(e) {
		return (y.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...er(n)
			};
		});
	}
	function z(e) {
		return p.value, n.floorState(e);
	}
	function B(e) {
		p.value;
		let t = (y.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let V = R(() => (p.value, _r(I.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function Ke(e, t = 0) {
		let n = y.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function H(e) {
		let t = I.value, i = -1;
		if (e === "resume") i = m.value?.index ?? wn(r.value, n.last(), o, y.value).index;
		else if (e === "first") i = t.length ? Ke(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? Ke(t[t.length - 1].floor) : -1;
		else {
			let e = V.value;
			e != null && (i = Ke(e, B(e)));
		}
		return i < 0 ? !1 : (Oe(i), !0);
	}
	function U(e) {
		p.value;
		let t = y.value.get(e.floor), r = t ? t.indexOf(e.index) : -1;
		return r >= 0 && n.isPageRead(e.floor, r);
	}
	return {
		steps: r,
		cursor: s,
		layout: c,
		follow: l,
		current: v,
		scene: ne,
		slots: oe,
		visibleHistory: ae,
		atEnd: re,
		atStart: ie,
		position: b,
		atFloorStart: ee,
		atFloorEnd: C,
		hasPrevTurn: w,
		hasNextTurn: T,
		assets: u,
		looks: se,
		spriteUrl: ce,
		backgroundUrl: le,
		cgView: ue,
		generateCgAt: de,
		go: k,
		next: fe,
		prev: pe,
		prevTurn: me,
		nextTurn: he,
		firstPage: ge,
		lastPage: _e,
		jumpToEnd: ve,
		setLayout: xe,
		refresh: Se,
		progress: n,
		readVersion: p,
		resumeOffer: m,
		acceptResume: ye,
		dismissResume: be,
		flushProgress: we,
		isStepRead: U,
		notice: A,
		notify: N,
		indexTab: P,
		openIndex: Te,
		closeIndex: De,
		jumpTo: Oe,
		quickSlot: je,
		saveSlots: Me,
		saveInput: Ae,
		indexFloors: I,
		floorSummary: We,
		recallLines: Ge,
		floorState: z,
		farUnreadFloor: V,
		floorStart: Ke,
		indexJump: H,
		pagesByFloor: y,
		quickSave: Pe,
		quickLoad: Re,
		saveToSlot: Fe,
		renameSlot: Ie,
		removeSlot: F,
		loadSlot: Le,
		thumbUrl: He,
		rewind: Be,
		rewinding: ze,
		floorRewindTarget: Ve
	};
}
// src/reading/playback.ts
var Dr = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Or = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), kr = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ar = Object.freeze({
	fast: {
		base: 800,
		perChar: 25,
		fixed: 1500,
		min: 900,
		max: 6e3
	},
	medium: {
		base: 1500,
		perChar: 50,
		fixed: 3e3,
		min: 1600,
		max: 1e4
	},
	slow: {
		base: 2500,
		perChar: 80,
		fixed: 5e3,
		min: 2600,
		max: 15e3
	}
}), jr = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), Mr = "stgal.playback";
function Nr() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var Pr = (e, t) => e.some(([e]) => e === t);
function Fr(e) {
	let t = e && typeof e == "object" ? e : {}, n = Nr();
	return {
		typeSpeed: Pr(Dr, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: Pr(kr, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: Pr(jr, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function Ir(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(Mr);
		return Fr(t ? JSON.parse(t) : null);
	} catch {
		return Nr();
	}
}
var Lr = M(Ir());
function Rr(e, t = globalThis.localStorage) {
	let n = Fr({
		...Lr.value,
		...e
	});
	Lr.value = n;
	try {
		t?.setItem(Mr, JSON.stringify(n));
	} catch {}
	return n;
}
function zr(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function Br(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function Vr(e, t) {
	let n = Ar[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function Hr(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function Ur(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/playback.ts
var Wr = Object.freeze({
	overlay: "浮层打开",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	log: "日志布局",
	generating: "等待 AI 生成",
	end: "已到最新"
}), Gr = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function Kr(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? Gr, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = M(null), s = null, c = 0, l = 0;
	function u() {
		s != null && i.clear(s), s = null;
	}
	function d() {
		return zr(t.current.value?.event);
	}
	function f() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = Br(d()), r = Hr(i.now() - c, l, n);
		r >= n ? o.value = null : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(f, Math.max(16, l)));
	}
	function p() {
		u(), o.value = null;
		let e = t.current.value;
		l = Or[Lr.value.typeSpeed], e && l > 0 && !v.value && !a() && (Br(zr(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, s = i.set(f, Math.max(16, l))));
	}
	function m() {
		return o.value ? (u(), o.value = null, !0) : !1;
	}
	function h(e) {
		let t = zr(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : Ur(t, n.shown);
	}
	let g = R(() => o.value !== null && o.value.index === t.cursor.value), _ = M(!1), v = M(""), y = M(""), b = null, x = null, S = -1;
	function ee() {
		return e.overlayOpen() ? "overlay" : e.pageActive() ? t.layout.value === "log" ? "log" : r.value ? "dialog" : t.atEnd.value ? Qe(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function C(e) {
		b != null && i.clear(b), b = i.set(T, e);
	}
	function w() {
		b != null && i.clear(b), b = null, x = null, y.value = "";
	}
	function T() {
		if (b = null, v.value) return E();
		if (_.value) return te();
	}
	function te() {
		let e = ee();
		if (y.value = e, e || g.value) return x = null, C(e ? 200 : 60);
		let n = i.now();
		x ??= n;
		let r = Vr(Lr.value.autoSpeed, Br(d())) - (n - x);
		if (r > 0) return C(Math.min(200, r));
		x = null, t.next(), C(60);
	}
	function E() {
		let e = ee();
		if (e) {
			let n = v.value;
			ie(), (e === "end" || e === "generating") && t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读");
			return;
		}
		let n = t.steps.value, r = dn(n, t.cursor.value);
		if (r < 0) {
			ie();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (S = r, t.next(), a && v.value === "read") {
			ie();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else C(45);
	}
	function ne() {
		_.value ? (_.value = !1, w()) : (ie(), _.value = !0, x = null, C(0));
	}
	function re(e) {
		_.value = !1, w(), m(), v.value = e, C(0);
	}
	function ie() {
		v.value && (v.value = "", w(), _.value && C(0));
	}
	function ae(e = Lr.value.skipMode) {
		v.value === e ? ie() : re(e);
	}
	function oe() {
		v.value ? ie() : m() || t.next();
	}
	let se = H(() => t.cursor.value, (e) => {
		x = null, v.value && e !== S && ie(), p();
	}, { flush: "sync" }), ce = H(() => Lr.value.typeSpeed, (e) => {
		Or[e] <= 0 && m();
	});
	function le() {
		se(), ce(), u(), w(), _.value = !1, v.value = "";
	}
	return {
		typing: o,
		isTyping: g,
		typedParts: h,
		finishTyping: m,
		startTyping: p,
		auto: _,
		skip: v,
		pause: y,
		toggleAuto: ne,
		toggleSkip: ae,
		startSkip: re,
		stopSkip: ie,
		advance: oe,
		dispose: le
	};
}
// src/ui/shortcuts.ts
var qr = Object.freeze([
	{
		action: "next",
		keys: [
			"Space",
			"Enter",
			"ArrowRight"
		],
		label: "下一页（打字中先显示整页）"
	},
	{
		action: "prev",
		keys: ["ArrowLeft"],
		label: "上一页"
	},
	{
		action: "first-page",
		keys: ["Shift+ArrowLeft"],
		label: "本楼第一页"
	},
	{
		action: "last-page",
		keys: ["Shift+ArrowRight"],
		label: "本楼最后一页"
	},
	{
		action: "prev-turn",
		keys: ["BracketLeft"],
		label: "上一轮"
	},
	{
		action: "next-turn",
		keys: ["BracketRight"],
		label: "下一轮"
	},
	{
		action: "auto-play",
		keys: ["KeyA"],
		label: "自动播放 开 / 关"
	},
	{
		action: "skip-read",
		keys: ["KeyF"],
		label: "跳过（按设置：只跳已读 / 含未读）"
	},
	{
		action: "force-skip",
		keys: ["Shift+KeyF"],
		label: "强制跳过（含未读）"
	},
	{
		action: "hide",
		keys: ["KeyH"],
		label: "隐藏 / 显示对话框"
	},
	{
		action: "log",
		keys: ["KeyV"],
		label: "日志 开 / 关"
	},
	{
		action: "first-turn",
		keys: ["KeyM"],
		label: "目录"
	},
	{
		action: "quick-save",
		keys: ["KeyS"],
		label: "快速存档"
	},
	{
		action: "quick-load",
		keys: ["KeyL"],
		label: "快速读档"
	},
	{
		action: "cg-gallery",
		keys: ["KeyC"],
		label: "CG 图库（模块开启时）"
	},
	{
		action: "turn-first",
		keys: ["Home"],
		label: "第一楼"
	},
	{
		action: "turn-latest",
		keys: ["End"],
		label: "最新"
	},
	{
		action: "close",
		keys: ["Escape"],
		label: "关闭浮层；没有浮层时退出演出"
	}
]), Jr = new Map(qr.flatMap((e) => e.keys.map((t) => [t, e.action]))), Yr = {
	ArrowLeft: "←",
	ArrowRight: "→",
	Space: "空格",
	Enter: "回车",
	BracketLeft: "[",
	BracketRight: "]",
	Escape: "Esc"
};
function Xr(e) {
	return e.split("+").map((e) => Yr[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function Zr(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function Qr(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (Zr(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = Jr.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var X = Object.freeze({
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
}), $r = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>"
}), ei = [
	["look", "外观"],
	["play", "播放"],
	["sprite", "立绘"],
	["toolbar", "工具栏"],
	["draw", "出图"],
	["assets", "素材"],
	["modules", "模块"],
	["data", "其他"]
], Z = M({
	open: !1,
	tab: "look",
	closeReader: !1
}), ti = M(0), ni = M(0);
function ri(e = {}) {
	let t = Z.value;
	Z.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function ii() {
	let { closeReader: e } = Z.value;
	return Z.value = {
		...Z.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/ui/toolbar/buttons.ts
var Q = (e) => () => e, $ = (e) => () => e, ai = [
	{
		id: "first-turn",
		title: Q("目录（续读、跳到某楼、回想、存档）"),
		icon: $(X.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: Q("上一轮"),
		icon: $(X.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: Q("第一页"),
		icon: $(X.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: Q("上一页"),
		icon: $(X.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: Q("下一页"),
		icon: $(X.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: Q("最后一页"),
		icon: $(X.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: Q("下一轮"),
		icon: $(X.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? X.stop : X.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Lr.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: $($r.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: Q("快速存档"),
		icon: $(X.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: $(X.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: Q("CG 图库"),
		icon: $($r.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? $r.hideOn : X.hide,
		available: ({ hasDialog: e }) => e.value,
		pressed: ({ dialogHidden: e }) => e.value,
		run: ({ dialogHidden: e }) => {
			e.value = !e.value;
		}
	},
	{
		id: "layout",
		kind: "layout",
		title: Q("演出布局"),
		icon: Q("")
	},
	{
		id: "skin",
		kind: "skin",
		title: Q("对话框皮肤"),
		icon: $($r.skin)
	},
	{
		id: "profile",
		title: Q("人物资料"),
		icon: $($r.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "settings",
		title: Q("设置"),
		icon: $(X.settings),
		pressed: () => Z.value.open,
		run: () => Z.value.open ? void ii() : ri()
	}
];
for (let e of ai) if (!f.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var oi = new Map(ai.map((e) => [e.id, e]));
function si(e, t) {
	let n = oi.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var ci = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function li(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ui(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${li(n)}</option>`;
	return t(he, "跟随皮肤") + d.map((e) => t(e.key, e.label)).join("");
}
function di(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${n.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${li(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${li(_e(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${ui(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${ui(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${li(t.customCss)}</textarea>
        </details>
    `;
}
function fi(e, t, n) {
	t.theme = ye({
		...t.theme,
		...n
	}), v(t.theme), O(e);
}
function pi(e, t, n) {
	let r = (e) => fi(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", _e(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
	let c = null;
	i("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		c && clearTimeout(c), c = setTimeout(() => r({ customCss: t }), 300);
	});
}
// src/ui/toolbar/ToolbarItem.vue?vue&type=script&setup=true&lang.ts
var mi = [
	"id",
	"aria-label",
	"data-act"
], hi = [
	"title",
	"aria-pressed",
	"data-stgal-layout",
	"onClick"
], gi = [
	"id",
	"title",
	"data-act"
], _i = ["innerHTML"], vi = ["aria-label", "value"], yi = ["value", "title"], bi = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], xi = /* @__PURE__ */ W({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, r = R(() => oi.get(t.id)), i = R(() => r.value.title(t.ctx)), a = R(() => r.value.pressed?.(t.ctx)), o = R(() => r.value.disabled?.(t.ctx) ?? !1), s = [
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
			fi(n, r, { skin: e.target.value });
		}
		return (t, l) => r.value.kind === "layout" ? (J(), U("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: j(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": i.value,
			"data-act": e.id
		}, [(J(), U(K, null, I(s, (t) => G("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, P(t.label), 9, hi)), 64))], 10, mi)) : r.value.kind === "skin" ? (J(), U("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: j(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: i.value,
			"data-act": e.id
		}, [G("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: r.value.icon(e.ctx)
		}, null, 8, _i), G("select", {
			class: "stgal-skin-switch",
			"aria-label": i.value,
			value: A(xe),
			onChange: c,
			onKeydown: l[0] ||= F(() => {}, ["stop"])
		}, [(J(!0), U(K, null, I(A(n), (e) => (J(), U("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, P(e.name), 9, yi))), 128))], 40, vi)], 10, gi)) : (J(), U("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: j(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: i.value,
			"aria-label": i.value,
			"aria-pressed": a.value,
			disabled: o.value,
			onClick: l[1] ||= (t) => r.value.run?.(e.ctx),
			innerHTML: r.value.icon(e.ctx)
		}, null, 10, bi));
	}
}), Si = ["data-stgal-cg-slot", "data-stgal-cg-state"], Ci = ["src", "title"], wi = {
	key: 1,
	class: "stgal-cg-status"
}, Ti = /* @__PURE__ */ W({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = M(""), r = R(() => t.store.cgView(t.step)), i = R(() => {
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
		return (t, n) => (J(), U("div", {
			class: j(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (J(), U("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Ci)) : B("", !0), i.value === "done" ? e.variant === "stage" ? (J(), U("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: F(o, ["stop"])
		}, "↻")) : B("", !0) : (J(), U("div", wi, [G("span", null, P(a.value), 1), i.value === "empty" || i.value === "error" ? (J(), U("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: F(o, ["stop"])
		}, P(i.value === "error" ? "重试" : "生成插图"), 1)) : B("", !0)]))], 10, Si));
	}
}), Ei = ["data-stgal-item"], Di = { class: "stgal-item-icon" }, Oi = ["src"], ki = { key: 1 }, Ai = { class: "stgal-item-info" }, ji = { class: "stgal-item-title" }, Mi = { key: 0 }, Ni = {
	key: 0,
	class: "stgal-item-note"
}, Pi = ["disabled"], Fi = {
	key: 2,
	class: "stgal-item-error"
}, Ii = /* @__PURE__ */ W({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = M(!1), r = M(""), i = R(() => (vt.value, yt.value?.url(t.item.name) ?? null)), a = R(() => !!yt.value && !vt.value[t.item.name]);
		async function o() {
			if (yt.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await yt.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (J(), U("div", {
			class: j(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [G("div", Di, [i.value ? (J(), U("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Oi)) : (J(), U("span", ki, "🎁"))]), G("div", Ai, [
			G("div", ji, [
				s[0] ||= V("获得 ", -1),
				G("b", null, P(e.item.name), 1),
				s[1] ||= V(),
				e.item.count > 1 ? (J(), U("span", Mi, "×" + P(e.item.count), 1)) : B("", !0)
			]),
			e.item.note ? (J(), U("div", Ni, P(e.item.note), 1)) : B("", !0),
			a.value ? (J(), U("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: F(o, ["stop"])
			}, P(n.value ? "正在画…" : "画物品图"), 9, Pi)) : B("", !0),
			r.value ? (J(), U("div", Fi, "出图失败：" + P(r.value), 1)) : B("", !0)
		])], 10, Ei));
	}
}), Li = ["data-stgal-challenge", "data-phase"], Ri = { class: "stgal-challenge-info" }, zi = { class: "stgal-challenge-title" }, Bi = { class: "stgal-challenge-meta" }, Vi = { key: 0 }, Hi = { key: 1 }, Ui = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Wi = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Gi = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Ki = /* @__PURE__ */ W({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = R(() => (bt.value, xt.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = R(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			xt.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (J(), U("div", {
			class: j(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= G("div", { class: "stgal-challenge-icon" }, "⚔", -1), G("div", Ri, [
			G("div", zi, [r[0] ||= V("挑战 ", -1), G("b", null, P(e.challenge.event), 1)]),
			G("div", Bi, [e.challenge.domain ? (J(), U("span", Vi, P(e.challenge.domain), 1)) : B("", !0), e.challenge.difficulty ? (J(), U("span", Hi, "难度：" + P(e.challenge.difficulty), 1)) : B("", !0)]),
			n.value?.phase === "settled" ? (J(), U("div", Ui, "结果：" + P(n.value.outcome), 1)) : n.value?.phase === "pending" ? (J(), U("div", Wi, "已打完（" + P(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (J(), U("div", Gi, "扩展更新后这局无法继续，只能重打")) : B("", !0),
			i.value ? (J(), U("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: F(a, ["stop"])
			}, P(i.value), 1)) : B("", !0)
		])], 10, Li));
	}
}), qi = ["data-phase"], Ji = { class: "stgal-challenge-info" }, Yi = { class: "stgal-challenge-meta" }, Xi = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Zi = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Qi = {
	key: 2,
	class: "stgal-challenge-outcome"
}, $i = {
	key: 3,
	class: "stgal-challenge-outcome"
}, ea = /* @__PURE__ */ W({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = R(() => (St.value, Ct.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = R(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = R(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Ct.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (J(), U("div", {
			class: j(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= G("div", { class: "stgal-challenge-icon" }, "🀄", -1), G("div", Ji, [
			r[0] ||= G("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			G("div", Yi, [G("span", null, "对手：" + P(a.value), 1)]),
			n.value?.phase === "settled" ? (J(), U("div", Xi, "结果：" + P(n.value.note), 1)) : n.value?.phase === "pending" ? (J(), U("div", Zi, "已打完（" + P(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (J(), U("div", Qi, P(n.value.note), 1)) : n.value?.phase === "stale" ? (J(), U("div", $i, "扩展更新后这局无法继续，只能重开")) : B("", !0),
			i.value ? (J(), U("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: F(o, ["stop"])
			}, P(i.value), 1)) : B("", !0)
		])], 10, qi));
	}
});
// src/modules/live2d/frame.ts
function ta(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + na.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function na(e) {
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
var ra = ["srcdoc", "data-stgal-live2d-ready"], ia = 45e3, aa = /* @__PURE__ */ W({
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
		let n = e, r = t, i = M(null), a = M(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = ta(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return We(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), ia), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), H(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), Ye(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (J(), U("iframe", {
			ref_key: "frame",
			ref: i,
			class: j(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: A(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, ra));
	}
});
// src/skins/slice-scale.ts
function oa(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function sa(e) {
	let t = () => oa(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/sprite-stage.ts
var ca = "cubic-bezier(.2,.7,.3,1)", la = 180, ua = 1500;
function da() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
var fa = N(/* @__PURE__ */ new Map()), pa = /* @__PURE__ */ new Set();
async function ma(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, ua))]), !t.naturalWidth || !t.naturalHeight) return null;
	let n = Math.max(1, Math.round(t.naturalHeight * 48 / t.naturalWidth)), r = document.createElement("canvas");
	r.width = 48, r.height = n;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) return null;
	i.drawImage(t, 0, 0, 48, n);
	try {
		return w(i.getImageData(0, 0, 48, n).data, 48, n);
	} catch {
		return null;
	}
}
function ha(e) {
	!e || fa.has(e) || pa.has(e) || (pa.add(e), ma(e).then((t) => {
		fa.set(e, m(t));
	}).finally(() => pa.delete(e)));
}
function ga(e, t) {
	if (typeof e.animate != "function") return null;
	try {
		return e.animate(t.frames.map((e) => ({ transform: e })), {
			duration: t.duration,
			easing: t.easing,
			composite: "add",
			fill: t.fill ?? "none"
		});
	} catch {
		return null;
	}
}
function _a(e) {
	let { store: n, settings: r, playback: i, root: a, seatX: o } = e, s = R(() => (ni.value, r.sprite)), c = () => !!i.skip.value || da(), l = R(() => n.current.value?.event ?? null), u = R(() => {
		let e = l.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), d = R(() => zr(l.value ?? void 0)), f = R(() => {
		let e = n.steps.value;
		for (let t = Math.min(n.cursor.value, e.length - 1); t >= 0; t--) {
			let n = e[t]?.event;
			if (n?.kind === "say" || n?.kind === "thought") return n.character;
		}
		return null;
	});
	function p(e) {
		let t = n.slots.value;
		return t.left === e ? "left" : t.right === e ? "right" : null;
	}
	function m(e) {
		return t(e, u.value, d.value, n.assets.aliasesOf(e));
	}
	let h = R(() => {
		let e = s.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function v(e) {
		if (!e) return {};
		let t = p(e), r = f.value, i = r ? p(r) : null, a = ee(e), c = s.value.plantFeet ? n.spriteUrl(e) : null, l = c ? fa.get(c) ?? 0 : 0;
		return {
			"--igs-sprite-dim": fe[m(e)],
			"--igs-sprite-lean": `${t && e !== r ? me(o[t], i ? o[i] : null) : 0}deg`,
			"--igs-cast-breathe": `${a.period}s`,
			"--igs-cast-breathe-delay": `${a.delay}s`,
			"--igs-sprite-feet": String(l)
		};
	}
	H(() => s.value.plantFeet ? [n.spriteUrl(n.slots.value.left), n.spriteUrl(n.slots.value.right)] : [], (e) => e.forEach(ha), { immediate: !0 });
	function y(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return a.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function b(e, t, n) {
		let r = e.dataset.stgalSeat;
		if (!s.value.motion.enterExit || c() || !r || typeof e.animate != "function") {
			n();
			return;
		}
		let i = te(o[r]), a = se(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: ca,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: ca,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function x(e, t) {
		b(e, !0, t);
	}
	function S(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), b(e, !1, t);
	}
	let C = [];
	function w() {
		for (let e of C) try {
			e.cancel();
		} catch {}
		C = [];
	}
	return H(() => ({
		cursor: n.cursor.value,
		left: n.slots.value.left,
		right: n.slots.value.right
	}), async (e, t) => {
		if (e.cursor === t.cursor) return;
		w();
		let n = l.value, r = u.value;
		if (!r || !n || c()) return;
		let i = t.left !== r && t.right !== r, a = _({
			speaker: r,
			kind: n.kind === "say" || n.kind === "thought" ? n.kind : "other",
			mood: n.kind === "say" || n.kind === "thought" ? n.mood : "",
			entered: i
		}, s.value);
		if (!a) return;
		await z();
		let o = y(r);
		if (!o || o.hasAttribute("data-stgal-live2d")) return;
		let d = o.querySelector(".stgal-sprite-img") ?? o, f = a.type === "action" ? g[a.kind] : ne, p = ga(d, f);
		a.type === "action" && o.setAttribute("data-igs-sprite-action", a.kind), p && (C.push(p), p.onfinish = () => {
			f.fill || o.removeAttribute("data-igs-sprite-action");
		});
	}), H(() => n.cursor.value, () => {
		a.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), H(() => ["left", "right"].map((e) => {
		let t = n.slots.value[e];
		return {
			seat: e,
			actor: t,
			url: t ? n.spriteUrl(t) : null
		};
	}), async (e, t) => {
		if (!s.value.motion.emotionFade || c()) return;
		let n = [];
		if (e.forEach((e, r) => {
			let i = t[r];
			i && e.actor && e.actor === i.actor && e.url && i.url && e.url !== i.url && n.push({
				actor: e.actor,
				oldUrl: i.url
			});
		}), n.length) {
			await z();
			for (let e of n) {
				let t = y(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: la,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	}), Ye(w), {
		sprite: s,
		rootAttrs: h,
		spriteStyle: v,
		tierOf: m,
		onEnter: x,
		onLeave: S
	};
}
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var va = {
	key: 1,
	class: "stgal-adv-scene"
}, ya = [
	"data-stgal-actor",
	"data-stgal-seat",
	"data-igs-tier",
	"data-stgal-live2d"
], ba = ["src", "alt"], xa = { key: 2 }, Sa = {
	key: 6,
	class: "igs-dialog-layer"
}, Ca = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], wa = {
	key: 0,
	class: "igs-speaker"
}, Ta = ["data-igs-wait", "data-igs-typewriter"], Ea = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Da = ["data-igs-align"], Oa = /* @__PURE__ */ W({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Je(ci), r = n.ctx.dialogHidden, i = R(() => n.placement.value.dialog), a = R(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = M(null), c = _a({
			store: t.store,
			settings: n.ctx.settings,
			playback: o,
			root: s,
			seatX: {
				left: 22,
				right: 78
			}
		}), l = R(() => ["left", "right"].filter((e) => f.value[e]).map((e) => ({
			seat: e,
			actor: f.value[e]
		})));
		function u() {
			r.value ? r.value = !1 : o.advance();
		}
		let d = R(() => t.store.current.value), f = R(() => t.store.slots.value), p = R(() => t.store.scene.value), m = R(() => {
			let e = d.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), h = R(() => o.typedParts(d.value)), g = R(() => o.isTyping.value), _ = R(() => xe.value), v = M(null);
		H([v, _], ([e], t, n) => {
			e && n(sa(e).stop);
		}, { flush: "post" });
		let y = R(() => {
			let e = d.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : f.value.left === t.character ? "left" : f.value.right === t.character ? "right" : null;
		});
		function b() {
			let e = p.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let x = M(/* @__PURE__ */ new Set()), S = M(null), ee = R(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (S.value = e.character), S.value;
		});
		function C(e) {
			let n = wt.value;
			if (!n || !e || e !== ee.value || x.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function w(e, t) {
			x.value = /* @__PURE__ */ new Set([...x.value, e]), wt.value?.markFailed(e, t);
		}
		return (t, o) => (J(), U("div", Xe({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, A(c).rootAttrs.value, { onClick: u }), [
			e.store.backgroundUrl.value ? (J(), U("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: Te({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : B("", !0),
			b() ? (J(), U("div", va, P(b()), 1)) : B("", !0),
			Ke(Le, {
				tag: "div",
				class: "stgal-adv-cast",
				css: !1,
				onEnter: A(c).onEnter,
				onLeave: A(c).onLeave
			}, {
				default: Ue(() => [(J(!0), U(K, null, I(l.value, ({ seat: t, actor: n }) => (J(), U("div", {
					key: n,
					class: j(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
						"stgal-adv-sprite-active": y.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(n)
					}]]),
					"data-stgal-actor": n,
					"data-stgal-seat": t,
					"data-igs-tier": A(c).tierOf(n),
					"data-stgal-live2d": C(n) ? "" : void 0,
					style: Te(A(c).spriteStyle(n))
				}, [C(n) ? (J(), q(aa, {
					key: C(n).binding.modelId,
					binding: C(n).binding,
					action: C(n).action,
					runtime: C(n).provider.runtime(),
					load: C(n).provider.load,
					onFail: (e) => w(n, e)
				}, null, 8, [
					"binding",
					"action",
					"runtime",
					"load",
					"onFail"
				])) : e.store.spriteUrl(n) ? (J(), U("img", {
					key: 1,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(n),
					alt: n,
					draggable: "false"
				}, null, 8, ba)) : (J(), U("span", xa, P(n), 1))], 14, ya))), 128))]),
				_: 1
			}, 8, ["onEnter", "onLeave"]),
			d.value?.event.kind === "image" ? (J(), q(Ti, {
				key: 2,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (J(), q(Ii, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (J(), q(Ki, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (J(), q(ea, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : B("", !0),
			A(br)(d.value?.event) && !A(r) ? (J(), U("div", Sa, [o[2] ||= G("div", { class: "igs-dialog-gradient-veil" }, null, -1), G("div", {
				ref_key: "dialogEl",
				ref: v,
				class: "igs-dialog",
				"data-igs-dialog-skin": _.value,
				"data-igs-has-speaker": m.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				m.value ? (J(), U("div", wa, P(m.value), 1)) : B("", !0),
				G("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": g.value ? "running" : "complete"
				}, [V(P(h.value[0]), 1), h.value[1] ? (J(), U("span", Ea, P(h.value[1]), 1)) : B("", !0)], 8, Ta),
				o[1] ||= G("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (J(), U("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= F(() => {}, ["stop"])
				}, [(J(!0), U(K, null, I(i.value, (e) => (J(), q(xi, {
					id: e.id,
					key: e.id,
					ctx: A(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Da)) : B("", !0)
			], 8, Ca)])) : B("", !0)
		], 16));
	}
}), ka = { class: "stgal-nvl-side stgal-nvl-side-left" }, Aa = ["data-stgal-actor", "data-igs-tier"], ja = ["src", "alt"], Ma = { key: 1 }, Na = {
	key: 0,
	class: "stgal-nvl-name"
}, Pa = ["data-igs-typewriter"], Fa = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Ia = { class: "stgal-nvl-side stgal-nvl-side-right" }, La = ["data-stgal-actor", "data-igs-tier"], Ra = ["src", "alt"], za = { key: 1 }, Ba = /* @__PURE__ */ W({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Je(ci).ctx, r = n.playback, i = M(null), a = _a({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			seatX: {
				left: 11,
				right: 89
			}
		}), o = R(() => t.store.slots.value), s = R(() => t.store.visibleHistory.value), c = R(() => t.store.current.value), l = R(() => {
			let e = c.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), u = M(null);
		H(() => t.store.cursor.value, async () => {
			await z(), u.value?.scrollTo({ top: u.value.scrollHeight });
		});
		function d(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function f(e) {
			return r.typedParts(e);
		}
		return (t, n) => (J(), U("div", Xe({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, A(a).rootAttrs.value, { onClick: n[0] ||= (e) => A(r).advance() }), [
			e.store.backgroundUrl.value ? (J(), U("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: Te({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : B("", !0),
			G("div", ka, [Ke(Ve, {
				css: !1,
				onEnter: A(a).onEnter,
				onLeave: A(a).onLeave
			}, {
				default: Ue(() => [o.value.left ? (J(), U("div", {
					key: o.value.left,
					class: j(["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": l.value === o.value.left,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(o.value.left)
					}]),
					"data-stgal-actor": o.value.left,
					"data-stgal-seat": "left",
					"data-igs-tier": A(a).tierOf(o.value.left),
					style: Te(A(a).spriteStyle(o.value.left))
				}, [e.store.spriteUrl(o.value.left) ? (J(), U("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(o.value.left),
					alt: o.value.left,
					draggable: "false"
				}, null, 8, ja)) : (J(), U("span", Ma, P(o.value.left), 1))], 14, Aa)) : B("", !0)]),
				_: 1
			}, 8, ["onEnter", "onLeave"])]),
			G("div", {
				ref_key: "streamRef",
				ref: u,
				class: "stgal-nvl-stream"
			}, [(J(!0), U(K, null, I(s.value, (t) => (J(), U("div", {
				key: t.index,
				class: j(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [d(t) ? (J(), U("span", Na, P(d(t)), 1)) : B("", !0), t.event.kind === "image" ? (J(), q(Ti, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (J(), q(Ii, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (J(), q(Ki, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (J(), q(ea, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (J(), U("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? A(r).isTyping.value ? "running" : "complete" : void 0
			}, [V(P(f(t)[0]), 1), f(t)[1] ? (J(), U("span", Fa, P(f(t)[1]), 1)) : B("", !0)], 8, Pa))], 2))), 128))], 512),
			G("div", Ia, [Ke(Ve, {
				css: !1,
				onEnter: A(a).onEnter,
				onLeave: A(a).onLeave
			}, {
				default: Ue(() => [o.value.right ? (J(), U("div", {
					key: o.value.right,
					class: j(["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": l.value === o.value.right,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(o.value.right)
					}]),
					"data-stgal-actor": o.value.right,
					"data-stgal-seat": "right",
					"data-igs-tier": A(a).tierOf(o.value.right),
					style: Te(A(a).spriteStyle(o.value.right))
				}, [e.store.spriteUrl(o.value.right) ? (J(), U("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(o.value.right),
					alt: o.value.right,
					draggable: "false"
				}, null, 8, Ra)) : (J(), U("span", za, P(o.value.right), 1))], 14, La)) : B("", !0)]),
				_: 1
			}, 8, ["onEnter", "onLeave"])])
		], 16));
	}
}), Va = { class: "stgal-log" }, Ha = ["data-read", "onClick"], Ua = {
	key: 0,
	class: "stgal-log-name"
}, Wa = {
	key: 5,
	class: "stgal-log-text"
}, Ga = /* @__PURE__ */ W({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => t.store.steps.value.filter(cn));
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
		return (t, o) => (J(), U("div", Va, [(J(!0), U(K, null, I(n.value, (t) => (J(), U("div", {
			key: t.index,
			class: j(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration",
				"stgal-log-entry-unread": !e.store.isStepRead(t)
			}]),
			"data-read": e.store.isStepRead(t) ? "1" : "0",
			onClick: (e) => a(t.index)
		}, [r(t) ? (J(), U("span", Ua, P(r(t)), 1)) : B("", !0), t.event.kind === "image" ? (J(), q(Ti, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (J(), q(Ii, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (J(), q(Ki, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (J(), q(ea, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (J(), U("span", Wa, P(i(t)), 1))], 10, Ha))), 128))]));
	}
});
// src/ui/playback-panel.ts
function Ka(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function qa() {
	let e = Lr.value, t = qr.map((e) => `<tr><td>${e.keys.map(Xr).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${Ka("typeSpeed", "打字速度", Dr, e.typeSpeed)}
        ${Ka("autoSpeed", "自动播放速度", kr, e.autoSpeed)}
        ${Ka("skipMode", "跳过", jr, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function Ja(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Rr({ [n]: t.value });
	});
}
// src/ui/sprite-panel.ts
var Ya = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function Xa(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Za(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function Qa(e) {
	let t = e.sprite, n = u(t), r = [...y, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${e === n ? "selected" : ""}>${ae[e]}</option>`).join(""), i = D.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${de[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${Xa(t.actions.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>立绘</b>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-sprite="preset">${r}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${Ya.map(([e, n]) => Za(`data-stgal-sprite-motion="${e}"`, n, t.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${Za("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", t.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${i}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${Za("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", t.plantFeet)}
    `;
}
function $a(e, t, n) {
	t.sprite = be(n), O(e), ni.value++;
}
function eo(e, t, n) {
	let r = () => {
		e.innerHTML = Qa(n);
	}, i = (e, i = !1) => {
		$a(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-sprite=\"preset\"]");
		if (!t) return;
		let r = u(n.sprite);
		t.innerHTML = [...y, ...r === "custom" ? ["custom"] : []].map((e) => `<option value="${e}">${ae[e]}</option>`).join(""), t.value = r;
	};
	e.addEventListener("change", (e) => {
		let t = e.target, r = n.sprite;
		if (t.dataset.stgalSprite === "preset") {
			t.value !== "custom" && i(x(r, t.value), !0);
			return;
		}
		let a = t.dataset.stgalSpriteMotion;
		if (a) return i({
			...r,
			motion: {
				...r.motion,
				[a]: t.checked
			}
		});
		if (t.dataset.stgalSprite === "actions") return i({
			...r,
			actions: {
				...r.actions,
				enabled: t.checked
			}
		});
		if (t.dataset.stgalSprite === "plantFeet") return i({
			...r,
			plantFeet: t.checked
		});
		let o = t.dataset.stgalSpriteWords;
		if (o) {
			let e = {
				...r.actions.words,
				[o]: ve(t.value)
			};
			i({
				...r,
				actions: {
					...r.actions,
					words: e
				}
			}), t.value = n.sprite.actions.words[o].join("，");
		}
	}), e.addEventListener("click", (t) => {
		if (!t.target.closest("[data-stgal-sprite-words-reset]")) return;
		let r = n.sprite;
		i({
			...r,
			actions: {
				...r.actions,
				words: ue()
			}
		}, !0), e.querySelector("details")?.setAttribute("open", "");
	});
}
// src/ui/draw-panel.ts
function to(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function no(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${to(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${to(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${to(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${to(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function ro(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of nt()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : to(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = ut();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = at(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${to(e.version)} 可用 · 白名单 ${to(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = ut();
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
			await ct(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await it(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${to(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = le({
			...n,
			draw: n.draw
		}).draw, O(t), o();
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
			let r = await mt(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Pe(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${to(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), it(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = le({
			...n,
			cg: n.cg
		}).cg, O(t);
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
var io = {
	tolerance: 40,
	feather: !0
};
function ao(e, t, n) {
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
function oo(e, t, n, r = io) {
	let [i, a, o] = ao(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function so(e, t = io) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return oo(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function co(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function lo(e, t, n, r, i, a, o) {
	let s = oe(t, n), c = await st(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: C(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await so(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var uo = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, fo = { class: "stgal-studio-head" }, po = { class: "stgal-studio-card" }, mo = { class: "stgal-studio-form" }, ho = { class: "stgal-studio-row" }, go = ["value"], _o = ["value"], vo = { class: "stgal-studio-row" }, yo = { class: "stgal-studio-row stgal-studio-row-top" }, bo = { class: "stgal-studio-row" }, xo = { class: "stgal-studio-row" }, So = ["disabled"], Co = { class: "stgal-studio-row" }, wo = ["disabled"], To = { class: "stgal-studio-moods" }, Eo = ["value"], Do = { class: "stgal-studio-actions" }, Oo = ["disabled"], ko = ["disabled"], Ao = ["disabled"], jo = { "data-stgal-studio-mode": "" }, Mo = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, No = { class: "stgal-studio-grid" }, Po = ["data-stgal-studio-cell", "data-stgal-studio-state"], Fo = { class: "stgal-studio-thumb" }, Io = ["src", "alt"], Lo = { key: 1 }, Ro = {
	key: 2,
	class: "stgal-studio-error"
}, zo = { key: 3 }, Bo = { class: "stgal-studio-cell-bar" }, Vo = { key: 0 }, Ho = ["onUpdate:modelValue"], Uo = ["disabled", "onClick"], Wo = "平和", Go = /* @__PURE__ */ W({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Kt(n.host)[0] ?? "", a = n.settings.studio, o = M(a.dna[0]?.name ?? ""), s = N(structuredClone(a.dna[0] ?? pe(""))), c = M([...a.moods]), l = N(/* @__PURE__ */ new Map()), u = M(!1), d = M(""), f = M(null), p = M(""), m = null, h = (e) => {
			let t = l.get(e);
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
			}, l.set(e, t)), t;
		}, g = R(() => [...l].filter(([, e]) => e.state === "done" && e.keep && e.blob)), _ = R(() => !u.value && !!s.name.trim() && !!s.appearance.trim());
		function v() {
			let e = S(s);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...c.value], O(n.host);
		}
		function y() {
			for (let e of l.values()) e.url && URL.revokeObjectURL(e.url);
			l.clear();
		}
		function x(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(s, structuredClone(t ?? pe(""))), o.value = t?.name ?? "", y();
		}
		function ee() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function C() {
			let e = await ft(n.settings);
			f.value = e ? e.img2img : null, p.value = e?.label ?? "";
		}
		let w = R(() => f.value === null ? "没有可用的出图通道" : f.value ? `图生图差分（${p.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${p.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function T(e) {
			let t = l.get(Wo);
			return t?.state === "done" && t.raw && t.key === co(e) ? t.raw : null;
		}
		async function te(e, t) {
			let r = h(e);
			r.state = "running", r.error = "";
			try {
				let i = S(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== Wo && f.value ? T(i) : null;
				if (e !== Wo && f.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await lo(n.settings, i, e, t, o, m?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: co(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function E(e, t) {
			if (_.value) {
				v(), u.value = !0, d.value = "", m = new AbortController();
				try {
					await C();
					for (let n of e) if (m.signal.aborted || (await te(n, t(n)), n === Wo && f.value && h(n).state !== "done")) break;
				} finally {
					u.value = !1, m = null;
				}
			}
		}
		let ne = () => E([Wo], () => 0);
		function re() {
			let e = S(s), t = c.value.filter((e) => e !== Wo && h(e).state !== "done");
			return E(!e || !T(e) || c.value.includes(Wo) && h(Wo).state !== "done" ? [Wo, ...t] : t, () => 0);
		}
		async function ie(e) {
			await E([e], () => h(e).attempt + 1), e === Wo && f.value && [...l].some(([e, t]) => e !== Wo && t.state === "done") && (d.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ae = () => m?.abort();
		async function oe() {
			if (!u.value && i && g.value.length) {
				v(), u.value = !0;
				try {
					let e = g.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await Oe(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return H(c, () => {
			a.moods = [...c.value], O(n.host);
		}), We(() => void C()), Ye(() => {
			m?.abort(), y();
		}), (t, n) => (J(), U("div", uo, [
			G("header", fo, [
				n[15] ||= G("b", null, "立绘工坊", -1),
				G("span", po, "写入角色卡：" + P(A(i) || "（未打开角色聊天）"), 1),
				G("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			G("section", mo, [
				G("div", ho, [n[17] ||= G("label", null, "已存角色", -1), G("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => x(e.target.value)
				}, [n[16] ||= G("option", { value: "" }, "（新角色）", -1), (J(!0), U(K, null, I(A(a).dna, (e) => (J(), U("option", {
					key: e.name,
					value: e.name
				}, P(e.name), 9, _o))), 128))], 40, go)]),
				G("div", vo, [n[18] ||= G("label", null, "角色名", -1), L(G("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[Re, s.name]])]),
				G("div", yo, [n[19] ||= G("label", null, "外观标签", -1), L(G("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[Re, s.appearance]])]),
				G("div", bo, [n[20] ||= G("label", null, "负面词", -1), L(G("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[Re, s.negativePrompt]])]),
				G("div", xo, [
					n[21] ||= G("label", null, "尺寸", -1),
					L(G("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						Re,
						s.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= G("span", null, "×", -1),
					L(G("input", {
						"onUpdate:modelValue": n[6] ||= (e) => s.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						Re,
						s.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= G("label", null, "种子", -1),
					L(G("input", {
						"onUpdate:modelValue": n[7] ||= (e) => s.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						Re,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					G("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: ee
					}, "🎲", 8, So)
				]),
				G("div", Co, [
					G("label", null, [L(G("input", {
						"onUpdate:modelValue": n[8] ||= (e) => A(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => A(O)(e.host)
					}, null, 544), [[Ie, A(a).cutout]]), n[24] ||= V(" 抠除纯色背景", -1)]),
					n[25] ||= G("label", null, "容差", -1),
					L(G("input", {
						"onUpdate:modelValue": n[10] ||= (e) => A(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => A(O)(e.host)
					}, null, 544), [[
						Re,
						A(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= G("label", null, "差分强度", -1),
					L(G("input", {
						"onUpdate:modelValue": n[12] ||= (e) => A(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: f.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => A(O)(e.host)
					}, null, 40, wo), [[
						Re,
						A(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				G("div", To, [(J(!0), U(K, null, I(A(b), (e) => (J(), U("label", { key: e }, [L(G("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Eo), [[Ie, c.value]]), V(" " + P(e), 1)]))), 128))]),
				G("div", Do, [
					G("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "base",
						onClick: ne
					}, "试画底图（平和）", 8, Oo),
					G("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "all",
						onClick: re
					}, "批量生成所选表情", 8, ko),
					u.value ? (J(), U("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ae
					}, "停止")) : B("", !0),
					G("button", {
						type: "button",
						disabled: u.value || !A(i) || !g.value.length,
						"data-stgal-studio-action": "commit",
						onClick: oe
					}, " 写入图包（" + P(g.value.length) + "） ", 9, Ao)
				]),
				G("small", jo, P(w.value), 1),
				d.value ? (J(), U("div", Mo, P(d.value), 1)) : B("", !0)
			]),
			G("section", No, [(J(!0), U(K, null, I(c.value, (e) => (J(), U("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": h(e).state
			}, [G("div", Fo, [h(e).url ? (J(), U("img", {
				key: 0,
				src: h(e).url,
				alt: e
			}, null, 8, Io)) : h(e).state === "running" ? (J(), U("span", Lo, "出图中…")) : h(e).state === "error" ? (J(), U("span", Ro, P(h(e).error), 1)) : (J(), U("span", zo, "未生成"))]), G("div", Bo, [
				G("b", null, P(e), 1),
				h(e).state === "done" ? (J(), U("label", Vo, [L(G("input", {
					"onUpdate:modelValue": (t) => h(e).keep = t,
					type: "checkbox"
				}, null, 8, Ho), [[Ie, h(e).keep]]), n[27] ||= V(" 保留", -1)])) : B("", !0),
				G("button", {
					type: "button",
					disabled: !_.value,
					title: "换种子重画这一张",
					onClick: (t) => ie(e)
				}, "↻", 8, Uo)
			])], 8, Po))), 128))])
		]));
	}
}), Ko = "data-stgal-select-native", qo = "(max-width: 640px)", Jo = 0, Yo = /* @__PURE__ */ new WeakMap(), Xo = /* @__PURE__ */ new WeakSet();
function Zo(e, t, n, r) {
	let i = Object.getOwnPropertyDescriptor(t, n);
	i?.get && i.set && Object.defineProperty(e, n, {
		configurable: !0,
		enumerable: i.enumerable,
		get() {
			return i.get.call(this);
		},
		set(e) {
			i.set.call(this, e), r();
		}
	});
}
var Qo = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function $o(e) {
	if (Yo.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${Qo}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, rs?.entry.select === e && rs.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	Yo.set(e, o), e.setAttribute(Ko, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), Zo(e, HTMLSelectElement.prototype, "value", a), Zo(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) Xo.has(t) || (Xo.add(t), Zo(t, HTMLOptionElement.prototype, "selected", a));
	};
	s(), e.addEventListener("change", a), new MutationObserver(() => {
		s(), a();
	}).observe(e, {
		childList: !0,
		subtree: !0,
		characterData: !0,
		attributes: !0,
		attributeFilter: [
			"disabled",
			"label",
			"selected"
		]
	}), n.addEventListener("click", () => rs?.entry === o ? ss() : as(o)), n.addEventListener("keydown", (e) => ds(e, o)), a();
}
function es(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function ts(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function ns(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!ts(e)) {
			n = e;
			break;
		}
	}
	return {
		"--sx-plate": n || "#26262e",
		"--sx-base": t.getPropertyValue("--stgal-bg").trim() || "#1e1f24",
		"--sx-ink": t.color,
		"font-family": t.fontFamily
	};
}
var rs = null;
function is(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function as(e) {
	ss();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(qo).matches, i = `stgal-select-${++Jo}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(ns(n))) a.style.setProperty(e, t);
	let o = document.createElement("div");
	o.className = "stgal-select-list", o.id = i, o.setAttribute("role", "listbox");
	let s = n.getAttribute("aria-label");
	if (s && o.setAttribute("aria-label", s), r && s) {
		let e = document.createElement("div");
		e.className = "stgal-select-sheet-title", e.textContent = s, a.append(e);
	}
	a.append(o);
	let c = r ? document.createElement("div") : null;
	c && (c.className = "stgal-select-backdrop");
	let l = {
		entry: e,
		pop: a,
		list: o,
		active: t.selectedIndex,
		render: () => {
			o.textContent = "", [...t.options].forEach((e, n) => {
				let r = document.createElement("div");
				r.className = "stgal-select-option", r.id = `${i}-${n}`, r.setAttribute("role", "option"), r.setAttribute("aria-selected", String(n === t.selectedIndex)), e.disabled && r.setAttribute("aria-disabled", "true"), n === l.active && r.classList.add("is-active"), e.title && (r.title = e.title), r.dataset.index = String(n), r.textContent = e.textContent?.trim() ?? "", o.append(r);
			}), n.setAttribute("aria-activedescendant", `${i}-${l.active}`);
		},
		cleanup: () => {}
	};
	rs = l, l.render();
	let u = es(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), os(a, n, r), ls(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && cs(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && ss();
	}, f = (e) => {
		a.contains(e.target) || ss();
	}, p = () => ss();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => ss()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function os(e, t, n) {
	let r = window.innerWidth, i = window.innerHeight;
	if (n) {
		e.style.left = "0px", e.style.width = `${r}px`, e.style.top = `${i - e.offsetHeight}px`;
		return;
	}
	let a = t.getBoundingClientRect();
	e.style.minWidth = `${Math.max(a.width, 140)}px`;
	let o = e.offsetHeight, s = e.offsetWidth, c = i - a.bottom - 8, l = o <= c || a.top < c ? a.bottom + 4 : a.top - 4 - o;
	e.style.top = `${Math.max(8, Math.min(l, i - o - 8))}px`, e.style.left = `${Math.max(8, Math.min(a.left, r - s - 8))}px`;
}
function ss() {
	let e = rs;
	rs = null, e?.cleanup();
}
function cs(e, t) {
	let { select: n, button: r } = e;
	ss(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function ls(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function us(e, t) {
	e.active = t, e.render(), ls(e.list);
}
function ds(e, t) {
	if (e.key === "Tab") {
		ss();
		return;
	}
	let n = rs?.entry === t ? rs : null, r = is(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), as(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), us(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), us(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), us(n, r[0]);
			return;
		case "End":
			e.preventDefault(), us(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), cs(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), ss();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && us(n, o);
	}
}
var fs = /* @__PURE__ */ new WeakSet();
function ps(e) {
	if (fs.has(e)) return;
	fs.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	Zo(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function ms(e) {
	e instanceof HTMLSelectElement ? $o(e) : e instanceof HTMLInputElement && e.type === "range" && ps(e), e.querySelectorAll?.("select").forEach((e) => $o(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => ps(e));
}
function hs(e) {
	ms(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && ms(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || Yo.get(e)?.button.remove();
		});
		rs && !rs.entry.select.isConnected && ss();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), rs && e.contains(rs.entry.button) && ss();
	};
}
// src/ui/studio-root.ts
var gs = "stgal-studio-root", _s = null, vs = null;
function ys(e, t) {
	if (_s) return;
	let n = document.createElement("div");
	n.id = gs, n.className = "stgal-studio-overlay", document.body.appendChild(n), _s = ze(Go, {
		host: e,
		settings: t,
		onClose: bs
	}), _s.mount(n), vs = hs(n);
}
function bs() {
	vs?.(), vs = null, _s?.unmount(), _s = null, document.getElementById(gs)?.remove();
}
// src/ui/settings/sections.ts
function xs(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ss(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Cs(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function ws(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${xs(t)}</option>`).join("")}</select>`;
}
var Ts = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "日志"]
];
function Es(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${ws("data-stgal", "layout", Ts, e)}
        </div>
    `;
}
function Ds(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
var Os = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, ks = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, As = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function js(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? xs(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function Ms(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${ws("data-stgal-tb", "plate", i.map((e) => [e, Os[e]]), t.plate)}
        </div>
        ${js("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${ws("data-stgal-tb", "split", r.map((e) => [e, ks[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${js("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${ws("data-stgal-tb", "dialogBarAlign", ge.map((e) => [e, As[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function Ns(t, n, r) {
	let i = (e) => {
		r.toolbar = o({
			...r.toolbar,
			...e
		}), O(n), ti.value++, a();
	}, a = () => {
		let e = r.toolbar, n = t.querySelector("[data-stgal-tb-dialog]");
		n && (n.hidden = e.split === "top");
		for (let n of ["toolbarColor", "dialogBarColor"]) {
			let r = t.querySelector(`[data-stgal-tb-out="${n}"]`);
			r && (r.textContent = e[n] || (n === "toolbarColor" ? "跟随皮肤" : "跟随工具栏颜色"));
			let i = t.querySelector(`[data-stgal-tb-clear="${n}"]`);
			i && (i.disabled = !e[n]);
		}
	};
	t.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalTb;
		n && i({ [n]: t.value });
	}), t.addEventListener("input", (e) => {
		let t = e.target;
		t.type === "color" && t.dataset.stgalTb && i({ [t.dataset.stgalTb]: t.value });
	}), t.addEventListener("click", (n) => {
		let a = n.target, o = a.closest("[data-stgal-tb-clear]");
		if (o && i({ [o.dataset.stgalTbClear]: "" }), a.closest("[data-stgal-tb-reset]")) {
			let n = e();
			i({
				plate: n.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: n.split,
				dialogBarAlign: n.dialogBarAlign
			});
			let a = t.querySelector("[data-stgal=\"toolbar\"]") ?? t;
			a.innerHTML = Ms(r);
		}
	});
}
function Ps(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function Fs(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), O(t), rn(t, n);
	});
}
function Is() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n    ";
}
async function Ls(e) {
	let t = Rt(new Uint8Array(await e.arrayBuffer()));
	return await je(t), t.characterName;
}
function Rs(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await Ae();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${xs(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Ss(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${xs(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${xs(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => ys(t, n));
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				Cs("success", `已导入角色卡「${await Ls(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Cs("error", `导入失败：${e.message}`);
			}
			await a(), rn(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await Ne(i), await a(), rn(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function zs() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Bs(e, t, n) {
	Object.assign(t, le(n)), O(e), v(t.theme), At(t), ni.value++, rn(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function Vs(e, t, n, r) {
	let i = (t) => e.querySelector(`[data-stgal="${t}"]`);
	i("export-settings").addEventListener("click", () => {
		let e = new Blob([JSON.stringify({
			format: "st-gal-settings",
			settings: n
		}, null, 2)], { type: "application/json" }), t = document.createElement("a");
		t.href = URL.createObjectURL(e), t.download = "st-gal-settings.json", t.click(), setTimeout(() => URL.revokeObjectURL(t.href), 1e3);
	});
	let a = i("settings-file");
	i("import-settings").addEventListener("click", () => a.click()), a.addEventListener("change", async () => {
		let e = a.files?.[0];
		if (a.value = "", e) try {
			let i = JSON.parse(await e.text());
			if (i?.format !== "st-gal-settings") throw Error("不是 ST-GaL 设置文件");
			Bs(t, n, i.settings), Cs("success", "设置已导入。"), r();
		} catch (e) {
			Cs("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var Hs = ["data-tab"], Us = { class: "stgal-ix-bar" }, Ws = { class: "stgal-set-main" }, Gs = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, Ks = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], qs = ["data-stgal-set-body"], Js = 640, Ys = /* @__PURE__ */ W({
	__name: "SettingsOverlay",
	props: {
		host: {},
		settings: {},
		store: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = [
			["state", "角色状态"],
			["gallery", "CG 图库"],
			["items", "物品"],
			["bgm", "场景 BGM"],
			["profile", "资料页"],
			["live2d", "Live2D 立绘"],
			["stats", "数值与背包（含随身系统）"]
		], a = M(null), o = M(null), s = M(typeof window < "u" && window.innerWidth <= Js), c = null, l = null;
		function u(e, t) {
			return e.querySelector(`[data-stgal="${t}"]`);
		}
		function d(e) {
			let t = o.value;
			if (!t) return;
			l?.(), l = null;
			let { host: r, settings: a, store: s } = n;
			switch (e) {
				case "look":
					t.innerHTML = `<div data-stgal="theme">${di(a)}</div>${Es(s.layout.value)}`, pi(u(t, "theme"), r, a), Ds(t, (e) => s.setLayout(e));
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${qa()}</div>`, Ja(u(t, "playback"));
					break;
				case "sprite":
					t.innerHTML = `<div data-stgal="sprite">${Qa(a)}</div>`, eo(u(t, "sprite"), r, a);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${Ms(a)}</div>`, Ns(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${no(a)}</div>`, ro(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${Is()}</div>`, l = Rs(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), Ce();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${Ps(a)}</div><hr><div data-stgal="data">${zs()}</div>`, Fs(t, r, a), Vs(t, r, a, () => {
					ti.value++, d("data");
				});
			}
			t.scrollTop = 0;
		}
		function f(e) {
			Z.value = {
				...Z.value,
				tab: e
			};
		}
		return H(() => Z.value.tab, (e) => void z(() => d(e))), We(() => {
			if (d(Z.value.tab), z(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= Js);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), Ye(() => {
			l?.(), c?.disconnect();
		}), (e, t) => (J(), U("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= F((e) => r("close"), ["self"]), t[2] ||= F(() => {}, ["stop"])]
		}, [G("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: j(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": A(Z).tab
		}, [G("header", Us, [t[3] ||= G("b", { class: "stgal-ix-title" }, "设置", -1), G("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), G("div", Ws, [G("nav", Gs, [(J(!0), U(K, null, I(A(ei), ([e, t]) => (J(), U("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": A(Z).tab === e,
			onClick: (t) => f(e)
		}, P(t), 9, Ks))), 128))]), G("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": A(Z).tab
		}, null, 8, qs)])], 10, Hs)]));
	}
}), Xs = { class: "stgal-resume-label" }, Zs = 8e3, Qs = /* @__PURE__ */ W({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => t.store.resumeOffer.value), r = M(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = R(() => t.store.indexTab.value ? null : n.value);
		return H(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), Zs), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), Ye(a), (t, n) => (J(), q(Ve, { name: "stgal-resume" }, {
			default: Ue(() => [s.value ? (J(), U("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= F(() => {}, ["stop"])
			}, [
				G("span", Xs, [
					n[3] ||= V("上次读到", -1),
					G("b", null, "第 " + P(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (J(), U(K, { key: 0 }, [V(" · 第 " + P(s.value.page + 1) + " 页", 1)], 64)) : B("", !0)
				]),
				G("button", {
					type: "button",
					class: "stgal-resume-btn stgal-resume-go",
					"data-stgal-resume": "continue",
					onClick: n[0] ||= (t) => e.store.acceptResume()
				}, "继续"),
				G("button", {
					type: "button",
					class: "stgal-resume-btn",
					"data-stgal-resume": "latest",
					onClick: n[1] ||= (t) => e.store.jumpToEnd()
				}, "从最新开始")
			], 512)) : B("", !0)]),
			_: 1
		}));
	}
}), $s = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, ec = /* @__PURE__ */ W({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = M(""), i = null;
		return H(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), Ye(() => {
			i && clearTimeout(i);
		}), (e, t) => (J(), q(Ve, { name: "stgal-notice" }, {
			default: Ue(() => [r.value ? (J(), U("div", $s, P(r.value), 1)) : B("", !0)]),
			_: 1
		}));
	}
}), tc = ["data-stage"], nc = { class: "stgal-rewind-text" }, rc = { class: "stgal-rewind-actions" }, ic = ["disabled"], ac = ["disabled"], oc = /* @__PURE__ */ W({
	__name: "RewindConfirm",
	props: {
		store: {},
		target: {}
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = M("confirm"), a = M("");
		async function o(e = !1) {
			let t = await n.store.rewind(n.target, e);
			t.ok ? r("done") : t.reason === "swipe-changed" && !e ? i.value = "swipe" : (a.value = t.text, i.value = "failed");
		}
		return (t, n) => (J(), U("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [G("p", nc, P(i.value === "confirm" ? A(Gn) : i.value === "swipe" ? A(Kn) : a.value), 1), G("div", rc, [i.value === "failed" ? B("", !0) : (J(), U("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, P(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, ic)), G("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, P(i.value === "failed" ? "知道了" : "取消"), 9, ac)])], 8, tc));
	}
}), sc = ["data-drawer"], cc = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, lc = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, uc = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, dc = ["disabled"], fc = ["disabled"], pc = ["disabled", "title"], mc = ["disabled"], hc = { class: "stgal-floors-tools" }, gc = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, _c = ["value"], vc = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, yc = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], bc = { class: "stgal-floors-chapter-name" }, xc = { "aria-hidden": "true" }, Sc = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], Cc = { class: "stgal-floors-no" }, wc = { class: "stgal-floors-copy" }, Tc = { class: "stgal-floors-who" }, Ec = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, Dc = {
	key: 1,
	class: "stgal-floors-mark"
}, Oc = { class: "stgal-floors-text" }, kc = ["aria-label"], Ac = {
	key: 2,
	class: "stgal-floors-empty"
}, jc = ["data-stgal-recall-floor"], Mc = { class: "stgal-floors-head" }, Nc = ["aria-expanded"], Pc = { class: "stgal-floors-meta" }, Fc = { key: 0 }, Ic = { key: 1 }, Lc = ["aria-expanded"], Rc = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], zc = {
	key: 0,
	class: "stgal-recall-name"
}, Bc = { class: "stgal-recall-text" }, Vc = {
	key: 2,
	class: "stgal-floors-empty"
}, Hc = { class: "stgal-floors-nav" }, Uc = ["disabled"], Wc = ["disabled"], Gc = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, Kc = 28, qc = /* @__PURE__ */ W({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = cr(Date.now()), i = M(ir());
		H(i, (e) => ar(e));
		let a = M(/* @__PURE__ */ new Set()), o = R(() => n.indexFloors.value), s = R(() => new Map(o.value.map((e) => [e.floor, e]))), c = R(() => fr(o.value, i.value, a.value, r)), l = R(() => pr(c.value)), u = R(() => n.position.value?.floor ?? -1), d = R(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = M(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = M(""), m = R(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = R(() => {
			let e = [], t = d.value;
			e.push(t >= 0 ? `上次 第 ${t} 楼` : "还没有阅读记录"), n.readVersion.value;
			let r = n.progress.far();
			r && e.push(`最远 第 ${r.floor} 楼`);
			let i = o.value[o.value.length - 1];
			return i && e.push(`最新 第 ${i.floor} 楼`), e.join(" · ");
		}), g = M(null), _ = M(0), v = M(400), y = 0;
		function b() {
			y ||= requestAnimationFrame(() => {
				y = 0, _.value = g.value?.scrollTop ?? 0;
			});
		}
		let x = R(() => mr(l.value.offsets, l.value.total, _.value, v.value)), S = R(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), ee = null;
		We(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, ee = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), ee.observe(e)), z(() => C(f.value));
		}), Ye(() => {
			ee?.disconnect(), y && cancelAnimationFrame(y);
		});
		function C(e) {
			let t = g.value, n = hr(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - or.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		H(i, () => void z(() => C(f.value)));
		function w(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let T = M(t.narrow);
		H(() => t.narrow, (e) => {
			T.value = e;
		});
		function te(e) {
			T.value = e, e && z(() => C(f.value));
		}
		let E = null;
		function ne(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			E = T.value || n.clientX - r <= Kc ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function re(e) {
			if (!E) return;
			let t = e.changedTouches[0], n = E;
			if (E = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !T.value ? te(!0) : r < 0 && T.value && te(!1));
		}
		function ie(e) {
			f.value = e, p.value = "", t.narrow && (T.value = !1);
		}
		let ae = M(!1);
		H(f, () => {
			ae.value = !1;
		});
		let oe = M("");
		function se() {
			let e = String(oe.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = vr(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = gr(o.value, i.value, s.floor, r);
			c && a.value.has(c) && w(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, z(() => C(s.floor));
		}
		let ce = R(() => n.farUnreadFloor.value), le = R(() => d.value >= 0), D = R(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ue = R(() => n.position.value?.floor === f.value ? n.position.value.page : -1), O = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function de(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function k(e) {
			let t = D.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, z(() => C(n.floor)));
		}
		let fe = M(null);
		return H(f, () => void z(() => {
			let e = fe.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (J(), U("div", {
			class: j(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && T.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? T.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ne,
			onTouchendPassive: re
		}, [
			G("aside", cc, [
				G("p", lc, P(h.value), 1),
				G("div", uc, [
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !le.value,
						onClick: _[0] ||= (e) => A(n).indexJump("resume")
					}, "续读", 8, dc),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => A(n).indexJump("first")
					}, "第一楼", 8, fc),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: ce.value == null,
						title: ce.value == null ? "没有未读的楼" : `第 ${ce.value} 楼`,
						onClick: _[2] ||= (e) => A(n).indexJump("unread")
					}, "最远未读", 8, pc),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => A(n).indexJump("latest")
					}, "最新", 8, mc)
				]),
				G("div", hc, [G("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: F(se, ["prevent"])
				}, [_[14] ||= G("svg", {
					viewBox: "0 0 24 24",
					width: "15",
					height: "15",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"aria-hidden": "true"
				}, [G("circle", {
					cx: "11",
					cy: "11",
					r: "7"
				}), G("path", { d: "m20 20-3.5-3.5" })], -1), L(G("input", {
					"onUpdate:modelValue": _[4] ||= (e) => oe.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[Re, oe.value]])], 32), G("label", gc, [_[15] ||= G("span", { class: "stgal-sr" }, "楼层分组", -1), L(G("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(J(!0), U(K, null, I(A(tr), ([e, t]) => (J(), U("option", {
					key: e,
					value: e
				}, P(t), 9, _c))), 128))], 512), [[Fe, i.value]])])]),
				p.value ? (J(), U("p", vc, P(p.value), 1)) : B("", !0),
				c.value.length ? (J(), U("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [G("div", {
					class: "stgal-floors-inner",
					style: Te({ height: `${l.value.total}px` })
				}, [(J(!0), U(K, null, I(S.value, (e) => (J(), U(K, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (J(), U("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: Te({
						top: `${e.top}px`,
						height: `${A(or).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => w(e.row.key)
				}, [
					G("span", bc, P(e.row.name), 1),
					G("small", null, P(e.row.count) + " 楼", 1),
					G("i", xc, P(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, yc)) : (J(), U("button", {
					key: 1,
					type: "button",
					class: j(["stgal-floors-row stgal-floors-floor", [`is-${A(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: Te({
						top: `${e.top}px`,
						height: `${A(or).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": A(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => ie(e.row.floor)
				}, [
					G("span", Cc, P(e.row.floor), 1),
					G("span", wc, [G("span", Tc, [G("b", null, P(A(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (J(), U("small", Ec, "当前")) : e.row.floor === d.value ? (J(), U("small", Dc, "书签")) : B("", !0)]), G("span", Oc, P(A(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					A(n).floorState(e.row.floor) === "read" ? B("", !0) : (J(), U("i", {
						key: 0,
						class: j(["stgal-floors-dot", `is-${A(n).floorState(e.row.floor)}`]),
						"aria-label": O[A(n).floorState(e.row.floor)]
					}, null, 10, kc))
				], 14, Sc))], 64))), 128))], 4)], 544)) : (J(), U("p", Ac, "没有可读的楼层"))
			]),
			e.narrow ? (J(), U("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => te(!1)
			})) : B("", !0),
			D.value ? (J(), U("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": D.value.floor
			}, [
				G("header", Mc, [
					e.narrow ? (J(), U("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": T.value,
						onClick: _[7] ||= (e) => te(!T.value)
					}, [..._[16] ||= [G("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [G("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), V("楼层 ", -1)]], 8, Nc)) : B("", !0),
					G("p", Pc, [
						G("span", null, "第 " + P(D.value.floor) + " 楼", 1),
						D.value.place ? (J(), U("span", Fc, P(D.value.place), 1)) : B("", !0),
						D.value.day ? (J(), U("span", Ic, P(A(ur)(D.value.day, A(r))), 1)) : B("", !0),
						G("span", { class: j(`is-${D.value.state}`) }, P(O[D.value.state]), 3)
					]),
					G("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => A(n).jumpTo(A(n).floorStart(D.value.floor))
					}, "阅读"),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": ae.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => ae.value = !ae.value
					}, "重来", 8, Lc)
				]),
				ae.value ? (J(), q(oc, {
					key: 0,
					store: A(n),
					target: A(n).floorRewindTarget(D.value.floor),
					onDone: _[10] ||= (e) => ae.value = !1
				}, null, 8, ["store", "target"])) : B("", !0),
				D.value.lines.length ? (J(), U("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: fe,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(J(!0), U(K, null, I(D.value.lines, (e) => (J(), U("li", { key: e.index }, [G("button", {
					type: "button",
					class: j(["stgal-recall-line", {
						"is-unread": !de(D.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ue.value ? "true" : void 0,
					onClick: (t) => A(n).jumpTo(e.index)
				}, [e.label ? (J(), U("b", zc, P(e.label), 1)) : B("", !0), G("span", Bc, P(e.text), 1)], 10, Rc)]))), 128))], 512)) : (J(), U("p", Vc, "这楼没有可读的文字")),
				G("footer", Hc, [
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: D.value.pos <= 0,
						onClick: _[11] ||= (e) => k(-1)
					}, "← 上一楼", 8, Uc),
					G("span", null, P(D.value.pos + 1) + " / " + P(o.value.length), 1),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: D.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => k(1)
					}, "下一楼 →", 8, Wc)
				])
			], 8, jc)) : (J(), U("div", Gc, [
				e.narrow ? (J(), U("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => te(!0)
				}, "楼层")) : B("", !0),
				_[17] ||= G("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				G("h3", null, P(m.value) + " / " + P(o.value.length) + " 楼", 1),
				_[18] ||= G("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, sc));
	}
}), Jc = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, Yc = { class: "stgal-saves-side" }, Xc = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, Zc = ["disabled"], Qc = ["disabled", "title"], $c = { "data-stgal-save-count": "" }, el = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, tl = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], nl = ["src"], rl = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, il = { class: "stgal-saves-copy" }, al = {
	key: 0,
	class: "stgal-saves-tag"
}, ol = {
	key: 1,
	class: "stgal-saves-empty"
}, sl = ["data-stgal-detail"], cl = { class: "stgal-saves-hero" }, ll = ["src"], ul = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, dl = { class: "stgal-saves-meta" }, fl = { key: 0 }, pl = {
	key: 1,
	class: "stgal-saves-title"
}, ml = {
	key: 2,
	class: "stgal-saves-head"
}, hl = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, gl = {
	key: 5,
	class: "stgal-saves-actions"
}, _l = ["disabled"], vl = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, yl = /* @__PURE__ */ W({
	__name: "SaveSlotsPane",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => {
			let e = t.store.quickSlot.value;
			return [...e ? [{
				...e,
				isQuick: !0
			}] : [], ...t.store.saveSlots.value.map((e) => ({
				...e,
				isQuick: !1
			}))];
		}), r = R(() => t.store.saveSlots.value.length), i = R(() => r.value >= 10), a = R(() => !!t.store.position.value), o = M(""), s = R(() => n.value.find((e) => e.key === o.value) ?? null);
		H(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = M(""), l = M(!1), u = M(""), d = M(null);
		H(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : Sr(e);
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
			t.store.quickSave() && (o.value = Dn);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await z(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === Sr(e) ? "" : u.value), !1);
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
		return (t, p) => (J(), U("div", Jc, [G("aside", Yc, [G("div", Xc, [G("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, Zc), G("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= V(" 存到新档位", -1), G("small", $c, P(r.value) + "/" + P(A(10)), 1)], 8, Qc)]), n.value.length ? (J(), U("ol", el, [(J(!0), U(K, null, I(n.value, (t) => (J(), U("li", { key: t.key }, [G("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (J(), U("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, nl)) : (J(), U("span", rl)), G("span", il, [G("strong", null, [t.isQuick ? (J(), U("i", al, "快速")) : B("", !0), V(P(f(t)), 1)]), G("small", null, P(A(Sr)(t)) + " · " + P(m(t.at)), 1)])], 8, tl)]))), 128))])) : (J(), U("p", ol, "还没有存档"))]), s.value ? (J(), U("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			G("div", cl, [e.store.thumbUrl(s.value.thumb) ? (J(), U("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, ll)) : (J(), U("span", ul))]),
			G("p", dl, [
				G("span", null, P(A(Sr)(s.value)), 1),
				s.value.place ? (J(), U("span", fl, P(s.value.place), 1)) : B("", !0),
				G("span", null, P(m(s.value.at)), 1)
			]),
			l.value ? L((J(), U("input", {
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
			}, null, 544)), [[Re, u.value]]) : (J(), U("h3", pl, P(f(s.value)), 1)),
			s.value.head ? (J(), U("p", ml, P(s.value.head), 1)) : B("", !0),
			c.value === "rewind" ? (J(), q(oc, {
				key: 3,
				store: e.store,
				target: {
					floor: s.value.floor,
					page: s.value.page,
					head: s.value.head,
					hash: s.value.hash,
					swipe: s.value.swipe
				},
				onDone: p[3] ||= (e) => c.value = ""
			}, null, 8, ["store", "target"])) : c.value ? (J(), U("div", hl, [
				G("span", null, P(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				G("button", {
					type: "button",
					class: j(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, P(c.value === "delete" ? "删除" : "覆盖"), 3),
				G("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (J(), U("div", gl, [
				G("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-primary",
					"data-stgal-act": "read",
					onClick: p[6] ||= (e) => v(s.value)
				}, "阅读"),
				G("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rewind",
					title: "从这个存档开一个新分支聊天，原聊天不变",
					onClick: p[7] ||= (e) => c.value = "rewind"
				}, "重来"),
				G("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rename",
					onClick: p[8] ||= (e) => y(s.value)
				}, "改名"),
				G("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "overwrite",
					disabled: !a.value,
					onClick: p[9] ||= (e) => c.value = "overwrite"
				}, "覆盖", 8, _l),
				G("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, sl)) : (J(), U("div", vl, [p[12] ||= G("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), G("p", null, P(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), bl = ["data-tab"], xl = { class: "stgal-ix-bar" }, Sl = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, Cl = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], wl = 640, Tl = /* @__PURE__ */ W({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = M(null), n = M(typeof window < "u" && window.innerWidth <= wl), r = null;
		We(() => {
			if (z(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= wl);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), Ye(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (J(), U("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= F((t) => e.store.closeIndex(), ["self"]), a[2] ||= F(() => {}, ["stop"])]
		}, [G("section", {
			ref_key: "el",
			ref: t,
			class: j(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [G("header", xl, [
			a[3] ||= G("b", { class: "stgal-ix-title" }, "目录", -1),
			G("div", Sl, [(J(), U(K, null, I(i, ([t, n]) => G("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, P(n), 9, Cl)), 64))]),
			G("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (J(), q(qc, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (J(), q(yl, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, bl));
	}
}), El = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], Dl = { class: "stgal-stage-bar" }, Ol = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, kl = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Al = { id: "igs-bar-btns" }, jl = { id: "igs-bar-pinned" }, Ml = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], Nl = ["innerHTML"], Pl = { class: "stgal-stage-body" }, Fl = {
	key: 3,
	class: "stgal-empty"
}, Il = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Ll = ["data-igs-dialog-skin"], Rl = /* @__PURE__ */ W({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Er(n.host, n.settings), o = qe(() => import("./modules/HudBar.js")), u = n.settings.modules.hud === !0, d = R(() => [i.slots.value.left, i.slots.value.right]);
		H([
			i.steps,
			i.cursor,
			_t
		], () => _t.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let f = R(() => _e(xe.value)), p = M(null);
		H([p, () => f.value.id], ([e], t, n) => {
			e && n(a(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let m = R(() => f.value.dread === void 0 ? void 0 : String(f.value.dread)), h = M(re());
		H(h, (e) => l(e));
		let g = M(!1), _ = R(() => i.layout.value === "adv");
		H(() => i.layout.value, () => {
			g.value = !1;
		});
		let v = () => !!document.querySelector(".stgal-gallery-overlay"), y = Kr({
			host: n.host,
			store: i,
			dialogHidden: g,
			overlayOpen: () => i.indexTab.value !== "" || Z.value.open || v(),
			pageActive: () => document.visibilityState !== "hidden"
		}), b = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: g,
			hasDialog: _,
			playback: y
		}, x = R(() => y.skip.value ? y.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : y.auto.value ? y.pause.value ? `自动播放 · ${Wr[y.pause.value]}` : "自动播放" : ""), S = R(() => (ti.value, s({
			settings: n.settings.toolbar,
			available: (e) => si(e, b),
			dialogShown: _.value && !g.value && br(i.current.value?.event)
		})));
		Ge(ci, {
			ctx: b,
			placement: S,
			align: R(() => (ti.value, n.settings.toolbar.dialogBarAlign))
		});
		let ee = R(() => (ti.value, n.settings.toolbar.plate)), C = R(() => {
			ti.value;
			let e = c(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function w() {
			ii() ? r("close") : ne.value?.focus({ preventScroll: !0 });
		}
		let T = M(null);
		function te() {
			let e = p.value, t = T.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = ie(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		H([p, () => f.value.id], () => void z(te), { flush: "post" });
		let E = R(() => {
			switch (i.layout.value) {
				case "nvl": return Ba;
				case "log": return Ga;
				default: return Oa;
			}
		}), ne = M(null), ae = i.layout.value === "log" ? "adv" : i.layout.value;
		function oe(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return g.value ? g.value = !1 : y.advance(), !0;
				case "force-skip": return y.toggleSkip("all"), !0;
				case "log": return i.layout.value === "log" ? i.setLayout(ae) : (ae = i.layout.value, i.setLayout("log")), !0;
				case "turn-first": return i.indexJump("first");
				case "turn-latest": return i.jumpToEnd(), !0;
			}
			let t = oi.get(e);
			return !t?.run || !si(e, b) || t.disabled?.(b) ? !1 : (t.run(b), !0);
		}
		function se(e) {
			if (v()) return;
			let t = Qr(e, ne.value);
			t && (Z.value.open ? t === "close" && (e.preventDefault(), w()) : i.indexTab.value ? t === "close" && (e.preventDefault(), i.closeIndex()) : (e.preventDefault(), oe(t)));
		}
		let ce = null;
		function le() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		return We(() => {
			i.refresh(), ce = gt(n.host, () => void i.refresh()), document.addEventListener("keydown", se), document.addEventListener("visibilitychange", le), ne.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", i.flushProgress);
		}), Ye(() => {
			Z.value.open && ii(), y.dispose(), i.flushProgress(), _t.value?.stop(), ce?.(), document.removeEventListener("keydown", se), document.removeEventListener("visibilitychange", le), window.removeEventListener("pagehide", i.flushProgress);
		}), (t, n) => (J(), U("div", {
			ref_key: "overlayEl",
			ref: ne,
			class: "stgal-overlay",
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [G("div", {
			ref_key: "stageEl",
			ref: p,
			class: j(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !h.value,
				"igs-dialog-hidden": g.value
			}]),
			"data-igs-dialog-skin": f.value.id,
			"data-igs-dread": m.value,
			"data-igs-bar-plate": ee.value,
			style: Te(C.value),
			"data-stgal-auto": A(y).auto.value ? "1" : void 0,
			"data-stgal-skip": A(y).skip.value || void 0,
			"data-stgal-pause": A(y).pause.value || void 0
		}, [G("header", Dl, [
			n[2] ||= G("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			x.value ? (J(), U("span", Ol, P(x.value), 1)) : B("", !0),
			G("div", kl, [
				L(G("div", Al, [(J(!0), U(K, null, I(S.value.top, (e) => (J(), q(xi, {
					id: e.id,
					key: e.id,
					ctx: b,
					"group-start": e.groupStart
				}, null, 8, ["id", "group-start"]))), 128))], 512), [[Be, !h.value]]),
				G("div", jl, [(J(!0), U(K, null, I(S.value.pinned, (e) => (J(), q(xi, {
					id: e.id,
					key: e.id,
					ctx: b,
					"group-start": e.groupStart
				}, null, 8, ["id", "group-start"]))), 128))]),
				G("button", {
					type: "button",
					class: "igs-icon-btn",
					"data-act": "toggle-bar",
					title: h.value ? "展开工具栏" : "收起工具栏",
					"aria-label": h.value ? "展开工具栏" : "收起工具栏",
					"aria-expanded": !h.value,
					onClick: n[0] ||= (e) => h.value = !h.value,
					innerHTML: A(X).toggleBar
				}, null, 8, Ml),
				G("button", {
					type: "button",
					class: "igs-icon-btn",
					"data-act": "close",
					title: "退出",
					"aria-label": "退出",
					onClick: n[1] ||= (e) => r("close"),
					innerHTML: A(X).close
				}, null, 8, Nl)
			])
		]), G("main", Pl, [
			n[4] ||= G("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			u ? (J(), q(A(o), {
				key: 0,
				scene: A(i).scene.value,
				cast: d.value
			}, null, 8, ["scene", "cast"])) : B("", !0),
			(J(), q(He(E.value), { store: A(i) }, null, 8, ["store"])),
			Ke(Qs, { store: A(i) }, null, 8, ["store"]),
			Ke(ec, { store: A(i) }, null, 8, ["store"]),
			A(i).indexTab.value ? (J(), q(Tl, {
				key: 1,
				store: A(i)
			}, null, 8, ["store"])) : B("", !0),
			A(Z).open ? (J(), q(Ys, {
				key: 2,
				host: e.host,
				settings: e.settings,
				store: A(i),
				onClose: w
			}, null, 8, [
				"host",
				"settings",
				"store"
			])) : B("", !0),
			A(i).steps.value.length ? B("", !0) : (J(), U("div", Fl, "当前聊天没有可演出的内容。")),
			G("div", Il, [G("div", {
				ref_key: "probeEl",
				ref: T,
				class: "igs-dialog",
				"data-igs-dialog-skin": f.value.id
			}, [...n[3] ||= [G("div", { class: "igs-text" }, "　", -1)]], 8, Ll)])
		])], 14, El)], 512));
	}
}), zl = "stgal-root", Bl = null, Vl = null;
function Hl() {
	return !!document.getElementById(zl);
}
function Ul(e, t) {
	if (document.getElementById(zl)) return;
	let n = document.createElement("div");
	n.id = zl, document.body.appendChild(n), Bl = ze(Rl, {
		host: e,
		settings: t,
		onClose: () => Wl()
	}), Bl.mount(n), Vl = hs(n);
}
function Wl() {
	Vl?.(), Vl = null, Bl &&= (Bl.unmount(), null), document.getElementById(zl)?.remove();
}
// src/host/power.ts
var Gl = /* @__PURE__ */ new Set();
function Kl(e) {
	return Gl.add(e), () => Gl.delete(e);
}
async function ql(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, O(e), n || Wl();
		for (let e of Gl) e(n);
		await rn(e, t), await Se({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var Jl = "stgal-qr", Yl = "ST-Gal", Xl = null, Zl = null;
function Ql() {
	Zl?.remove(), Zl = null;
}
function $l(e, t) {
	Ql();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", Ql);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), Ql(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), Zl = n;
}
function eu() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function tu(e, t, n) {
	let r = document.createElement("div");
	r.id = Jl, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${Yl}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void ql(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void ql(e, t, !0)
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
			run: () => n.openSettings()
		}
	];
	return i.addEventListener("click", (e) => {
		t.enabled ? n.openReader() : $l(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), $l(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), $l(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function nu(e, t, n) {
	let r = document.getElementById(Jl);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = eu();
	i && (r && r.parentElement === i || (r?.remove(), i.append(tu(e, t, n))));
}
function ru(e, t, n) {
	if (Xl) return;
	let r = () => nu(e, t, n);
	Xl = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && Xl.observe(i, {
		childList: !0,
		subtree: !0
	}), Xl.observe(document.body, { childList: !0 }), Kl(() => document.getElementById(Jl)?.stgalSync?.()), r();
}
function iu(e, t, n) {
	nu(e, t, n);
}
// src/ui/settings-panel.ts
var au = "stgal-settings-panel", ou = [
	[
		"state",
		"角色状态：好感、服装、心情按聊天记录并注入给模型",
		"sync"
	],
	[
		"hud",
		"状态栏：演出上方显示地点、时间、天气；开启角色状态后再显示在场角色的好感与心情（重新打开演出后生效）",
		"save"
	],
	[
		"gallery",
		"CG 图库：按楼层浏览本聊天的 CG，切换历史版本、删除、导出 ZIP、清理过期图片",
		"sync"
	],
	[
		"items",
		"物品：[igs-item:名称|数量|说明] 在演出里显示获得卡片，记录本聊天获得的物品；卡片上可画物品图（重新打开演出后生效）",
		"sync"
	],
	[
		"bgm",
		"场景 BGM：导入自己的曲目，演出时按场景自动选曲，正文 [igs-bgm:曲名] 可指定（重新打开演出后生效）",
		"sync"
	],
	[
		"profile",
		"资料页：日记（按场景时间汇总）、人物关系、去过的地点，只读",
		"sync"
	],
	[
		"live2d",
		"Live2D 立绘：导入本地 Cubism 3+ 模型 zip，绑定到角色，ADV 演出里最近说话的角色按表情播放表情/动作；运行库从 CDN 加载，失败时退回静态立绘（重新打开演出后生效）",
		"sync"
	],
	[
		"stats",
		"数值与背包：体力、压力等数值条和金钱由 [igs-stat] / [igs-money] 按档位结算，余额不够不扣；开启「物品」后可在背包里使用或丢弃物品",
		"sync"
	],
	[
		"shop",
		"随身系统：[igs-points] 获得积分，在「数值与背包」面板里用积分购买商品、抽奖（可保底）、兑换金钱（需先开启数值与背包）",
		"shop"
	],
	[
		"challenge",
		"日常挑战：[igs-challenge:事件|领域|难度] 在演出里显示「应战」，打一场小型卡牌战斗；结果填进输入框，随下一条消息告诉 AI（开启数值与背包时同时结算压力、体力）",
		"sync"
	],
	[
		"mahjong",
		"立直麻将：[igs-mahjong:对手A|对手B|对手C] 在演出里显示「开局」，和三家本地 AI 打一场东风战（AI 来自 kobalab 的 majiang-ai，不消耗对话模型）；终局结果填进输入框，随下一条消息告诉 AI",
		"sync"
	]
];
function su(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function cu(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(au)) return;
	let i = document.createElement("div");
	i.id = au, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${su("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${su("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${su("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${su("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${ou.map(([e, n]) => su(`mod-${e}`, t.modules[e] === !0, n)).join("")}
                <hr>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="open-settings">打开设置</button>
                </div>
                <small>外观、播放、工具栏、出图、图包、导入导出与各模块的设置都在演出里的设置浮层；演出没开时会先打开演出。</small>
                <small class="stgal-settings-version">v0.1.0 · ${e.kind === "tauritavern" ? "TauriTavern" : "SillyTavern"}</small>
            </div>
        </div>
    `;
	let a = (e) => i.querySelector(`[data-stgal="${e}"]`);
	a("enabled").addEventListener("change", (n) => {
		ql(e, t, n.target.checked);
	}), Kl((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, O(e), iu(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, At(t), O(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, O(e), rn(e, t);
	});
	for (let [n, , r] of ou) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, O(e), r === "sync" ? Se({
			host: e,
			settings: t
		}) : r === "shop" && Tt.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of ou) a(`mod-${e}`).checked = t.modules[e] === !0;
		iu(e, t, n), Se({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var lu = !1;
async function uu(e, t) {
	if (lu) return 0;
	lu = !0;
	let n = 0;
	try {
		let r = (await Ze(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = sn(r.map((e) => et(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!pt(e, o)) try {
				await ot(e, t, o, gn(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		lu = !1;
	}
	return n;
}
function du(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && uu(e, t);
	});
}
// src/main.ts
async function fu() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Et();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = k(e);
	p(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), v(t.theme), rt(e, t);
	let n = {
		openReader: () => {
			t.enabled && Ul(e, t);
		},
		closeReader: () => Wl(),
		openSettings: () => {
			let n = Hl();
			n || Ul(e, t), ri({ closeReader: !n });
		}
	};
	kt(e, t, n), ru(e, t, n), cu(e, t, n), an(e, t), du(e, t), Dt(), await Se({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function pu() {
	fu();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, pu) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", pu, { once: !0 }) : pu();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
