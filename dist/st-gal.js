import { A as e, At as t, B as n, C as r, Ct as i, D as a, Dt as o, E as s, F as c, Ft as l, G as u, H as d, I as f, It as p, K as m, L as h, Lt as g, M as _, Mt as v, N as y, Nt as b, O as x, Ot as S, P as C, Pt as w, R as T, Rt as E, S as D, St as O, T as ee, Tt as te, U as k, V as ne, W as re, _ as ie, a as ae, b as oe, c as A, d as se, f as ce, g as le, h as ue, i as de, j as fe, jt as pe, k as me, kt as he, l as ge, m as _e, n as ve, o as ye, p as be, q as xe, r as j, s as Se, t as Ce, u as we, v as Te, w as Ee, wt as De, x as Oe, xt as ke, y as Ae, z as je, zt as Me } from "./modules/settings.js";
import { i as Ne, r as Pe, t as Fe } from "./modules/registry.js";
import { T as M, et as N, m as P, p as Ie, rt as F, tt as Le, v as Re } from "./modules/reactivity.esm-bundler.js";
import { o as ze } from "./modules/nai.js";
import { _ as Be, c as Ve, d as He, h as Ue, o as We, r as Ge, t as Ke } from "./modules/store.js";
import { a as qe, i as Je, l as I, n as Ye, o as Xe, r as Ze, s as Qe, t as $e } from "./modules/runtime-dom.esm-bundler.js";
import { D as et, E as L, M as tt, N as R, S as nt, T as rt, a as z, b as B, c as V, d as it, f as at, j as H, l as U, m as W, o as G, p as ot, r as K, s as q, v as st, w as J, x as ct, y as lt } from "./modules/runtime-core.esm-bundler.js";
import { n as ut, r as dt, t as ft } from "./modules/chat.js";
import { r as pt } from "./modules/directive-tags.js";
import { a as mt, c as ht, d as gt, f as _t, h as vt, i as yt, l as bt, m as xt, n as St, p as Ct, r as wt, s as Tt, t as Et, u as Dt } from "./modules/service.js";
import { r as Ot } from "./modules/character-hook.js";
import { t as kt } from "./modules/events.js";
import { t as At } from "./modules/bgm-hook.js";
import { n as jt, t as Mt } from "./modules/item-hook.js";
import { n as Nt, t as Pt } from "./modules/challenge-hook.js";
import { n as Ft, t as It } from "./modules/mahjong-hook.js";
import { t as Lt } from "./modules/live2d-hook.js";
import { t as Rt } from "./modules/stats-hook.js";
// src/host/context.ts
function zt() {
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
function Bt() {
	Fe("hello", () => import("./modules/hello.js")), Fe("state", () => import("./modules/state.js")), Fe("gallery", () => import("./modules/gallery.js")), Fe("items", () => import("./modules/items.js")), Fe("bgm", () => import("./modules/bgm.js")), Fe("profile", () => import("./modules/profile.js")), Fe("stats", () => import("./modules/stats.js")), Fe("live2d", () => import("./modules/live2d.js")), Fe("challenge", () => import("./modules/challenge.js")), Fe("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var Vt = "stgal-wand-entry";
function Ht(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Vt)) return;
	let i = document.createElement("div");
	i.id = Vt, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Ut(t);
}
function Ut(e) {
	let t = document.getElementById(Vt);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Wt = "igs-character-card", Gt = "igs-gen:", Y = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Kt(e) {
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
function qt(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Jt = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function Yt(e, t) {
	let n = [];
	for (let r of Object.values(Y(e))) {
		let e = Y(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = Y(e.files), o = null;
		for (let n of Jt) {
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
				let t = qt(e[n]);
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
function Xt(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Wt} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: Kt(n.library),
		images: Yt(n.images, i),
		moodGroups: he(n.moodGroups),
		timeGroups: he(n.timeGroups),
		weatherGroups: he(n.weatherGroups),
		spriteLayouts: Y(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Zt(e) {
	return Xt(ze(e));
}
function Qt(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function $t(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function en(e, n, r, i) {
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
	for (let t of S(o)) if (e[t]) return {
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
function tn(e, t, n, r, i = "") {
	let a = $t(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = en(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = en(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function nn(e, n, r) {
	let i = String(n ?? "").trim();
	if (!i || !e) return null;
	if (e[i] != null) return i;
	let a = t(i, r.length ? r : [{
		label: i,
		words: []
	}]);
	return a && e[a] != null ? a : null;
}
function rn(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function an(e, t, n) {
	let r = rn(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = nn(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = nn(r.weathers, n.weather, t.weatherGroups);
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
function on(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function sn() {
	let e = P([]), t = P(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = o(t, i.moodGroups), n = o(n, i.timeGroups), r = o(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await Ve(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, i) {
		t.value;
		let a = Qt(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), We(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t) {
		for (let n of e.value) {
			let e = $t(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t) {
		let n = /* @__PURE__ */ new Set();
		for (let r of e.value) for (let e of r.library.characterAliases[t] ?? []) n.add(e);
		return [...n];
	}
	function u(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = tn(i.library, a, t, n, r);
			if (e.ref) return s(i, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function d(t) {
		if (!t.location && !t.time) return {
			url: null,
			pending: !1
		};
		let n = i();
		for (let r of e.value) {
			let e = an(r.library, n, t);
			if (e.ref) return s(r, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function f(t) {
		if (!t.location && !t.time) return "";
		let n = i();
		for (let r of e.value) {
			let e = an(r.library, n, t);
			if (!e.ref) continue;
			let i = Qt(e.ref);
			return i ? `pack:${r.characterName}:${i}` : /^(https?:|\/|user\/)/.test(e.ref) ? e.ref : "";
		}
		return "";
	}
	function p(t) {
		if (!t.startsWith("pack:")) return {
			url: t || null,
			pending: !1
		};
		let n = t.slice(5), r = n.lastIndexOf(":"), i = e.value.find((e) => e.characterName === n.slice(0, r));
		return r <= 0 || !i ? {
			url: null,
			pending: !1
		} : s(i, Gt + n.slice(r + 1));
	}
	function m() {
		for (let e of n.values()) URL.revokeObjectURL(e);
		n.clear();
	}
	return {
		packs: e,
		version: t,
		load: a,
		canonicalName: c,
		aliasesOf: l,
		sprite: u,
		background: d,
		backgroundRef: f,
		imageUrl: p,
		dispose: m
	};
}
// src/prompt/inject.ts
var cn = "ST-GaL", ln = 1, un = 0, dn = 40, fn = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function pn(e) {
	return e.length > dn ? `${e.slice(0, dn).join("、")}等` : e.join("、");
}
function mn(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${pn(o)}）`), i.length && (s += `：表情 ${pn(i)}`), a.length && (s += `；服装 ${pn(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${pn(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${pn(n)}`), r.join("\n");
}
function hn(e) {
	let t = mn(e);
	return t ? `${fn}\n${t}` : fn;
}
function gn(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? hn(n) : "";
	r.setExtensionPrompt(cn, i, ln, t.prompt.depth, !1, un);
}
// src/prompt/sync.ts
async function _n(e, t) {
	let n = [];
	for (let t of on(e)) try {
		let e = await Ve(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	gn(e, t, n);
}
function vn(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void _n(e, t)), _n(e, t);
}
// src/stage/script.ts
var yn = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function bn(e) {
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
function xn(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function Sn(e, t) {
	let n = { ...yn }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Cn(n, r));
	}
	return n;
}
function Cn(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function wn(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && xn(t)) return n;
	}
	return -1;
}
function Tn(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && xn(t)) return n;
	}
	return -1;
}
function En(e) {
	return Tn(e, e.length);
}
// src/stage/slots.ts
function Dn(e, t) {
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
function On(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function kn(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(On(n)) : n.index > t && a.push(On(n)) : n.floor === r - 1 && n.index < t && i.push(On(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: Sn(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function An(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function jn(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function Mn(e) {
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
function Nn(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!xn(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function Pn(e, t, n, r = -1, i = Nn(e)) {
	let a = e[t];
	if (!a || !xn(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: An(Mn(a)),
		hash: c === void 0 ? "" : jn(c)
	};
}
function Fn(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function In(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function Ln(e, t, n, r = Nn(e)) {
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
	let o = r.get(a), s = o.map((t) => An(Mn(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && jn(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var Rn = "stgal.reading:", zn = "stgal_reading", Bn = "quick";
function Vn() {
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
function Hn(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function Un(e) {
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
function Wn(e) {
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
var Gn = /^(https?:|\/|user\/|cg:|pack:)/;
function Kn(e) {
	let t = Wn(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && Gn.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var qn = (e, t) => t.at - e.at;
function Jn(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = Kn(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(qn).slice(0, 10);
}
function Yn(e) {
	let t = Vn();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = Wn(n.last), t.far = Wn(n.far);
	let r = Un(n.read);
	t.read = Hn(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = Kn(n.quick);
	return t.quick = i ? {
		...i,
		key: Bn
	} : null, t.slots = Jn(n.slots), t;
}
var Xn = (e, t) => e ? t && t.at > e.at ? t : e : t, Zn = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Qn = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function $n(e, t) {
	let n = Yn(e), r = Yn(t), i = Un(n.read);
	for (let e of Un(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Qn(o.get(e.key), e));
	return {
		v: 1,
		last: Xn(n.last, r.last),
		far: Zn(n.far, r.far),
		read: Hn(i),
		partial: a,
		quick: Qn(n.quick, r.quick),
		slots: [...o.values()].sort(qn).slice(0, 10)
	};
}
function er(e, t, n) {
	let r = Yn(e), i = (e) => !!(e && e.floor <= t), a = [...Un(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: Hn(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function tr(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = Vn(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = Hn(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(Rn + s, JSON.stringify(n)), o.localWrites++;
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
		return Kn({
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
			if (g(), s = n, c = Vn(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(Rn + s);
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
				c = $n(t, n), n && (u = JSON.stringify(Yn(n)));
			}
			return l = Un(c.read), f++, p();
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
			let t = x(e, Bn, c.quick?.name ?? "");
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
			s && (c = Yn(e), l = Un(c.read), y());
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
var nr = "stgal.rewind", rr = "已从此处开始新分支，原剧情保留在原聊天", ir = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", ar = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", or = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, sr = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), cr = (e) => ({
	ok: !1,
	reason: e,
	text: or[e]
});
function lr(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function ur(e) {
	try {
		e?.removeItem(nr);
	} catch {}
}
async function dr(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = ft(t.host);
	if (!a || !r) return cr("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return cr("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return cr("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return cr("swipe-changed");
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
			seed: er(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(nr, JSON.stringify(i));
	} catch {
		return ur(r), cr("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return ur(r), cr("branch-failed");
	let f = lr(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(nr, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function fr(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = lr(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (ur(n), null) : sr(e, String(r.from ?? "")) || r.branch && !sr(e, r.branch) ? null : (ur(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function pr(e) {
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
var mr = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), hr = "stgal.index.group";
function gr(e) {
	return mr.some(([t]) => t === e) ? e : "place";
}
function _r(e = globalThis.localStorage) {
	try {
		return gr(e?.getItem(hr));
	} catch {
		return "place";
	}
}
function vr(e, t = globalThis.localStorage) {
	try {
		t?.setItem(hr, e);
	} catch {}
}
var yr = Object.freeze({
	chapter: 34,
	floor: 56
}), br = (e) => String(e).padStart(2, "0");
function xr(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${br(t.getMonth() + 1)}-${br(t.getDate())}`;
}
function Sr(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? xr(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : xr(n);
}
function Cr(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function wr(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? Cr(e.day, n) : "" : t === "place" ? e.place : "";
}
function Tr(e, t, n = /* @__PURE__ */ new Set(), r = xr(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = wr(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function Er(e, t = yr) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function Dr(e, t, n, r, i = 8) {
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
function Or(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function kr(e, t, n, r = xr(Date.now())) {
	let i = Tr(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function Ar(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function jr(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/ui/reader-store.ts
var Mr = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Nr(e) {
	return !e || !Mr.has(e.kind);
}
function Pr(e) {
	return tr({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => ft(e),
			read: () => e.ctx().chatMetadata?.[zn],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[zn] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[zn] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function Fr(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var Ir = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", Lr = "已找回最接近的位置", Rr = "10/10";
function zr(e, t, n = Pr(e)) {
	let r = Re([]), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = (e) => i.get(e), s = P(-1), c = P(t.layout), l = P(!0), u = sn(), d = Re(/* @__PURE__ */ new Map()), f = P(0), p = P(0), m = P(null), h = P(0), g = !1, _ = null, v = z(() => s.value >= 0 ? r.value[s.value] ?? null : null), y = z(() => Nn(r.value)), b = z(() => Pn(r.value, s.value, o, -1, y.value)), x = z(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), S = (e) => {
		let t = b.value;
		return t ? In(y.value, t.floor, e, (e) => x.value.has(e)) : -1;
	}, C = z(() => (b.value?.page ?? 0) <= 0), w = z(() => !b.value || b.value.page >= b.value.total - 1), T = z(() => S(-1) >= 0), E = z(() => S(1) >= 0);
	function D() {
		if (!g) return;
		let t = Pn(r.value, s.value, o, dt(e), y.value);
		t && (n.note({
			...t,
			streaming: t.floor === dt(e)
		}), p.value++);
	}
	function O() {
		g = !0;
	}
	let ee = z(() => Sn(r.value, s.value)), te = z(() => wn(r.value, s.value) < 0), k = z(() => Tn(r.value, s.value) < 0), ne = z(() => r.value.slice(0, s.value + 1).filter((e) => e.event.kind !== "scene")), re = z(() => {
		let e = [];
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return Dn(e).slots;
	}), ie = z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || Ot(n.character)
			});
		}
		return e;
	});
	function ae(e) {
		if (!e) return null;
		let t = ie.value.get(e);
		return u.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let oe = null, A = z(() => {
		let e = u.background(ee.value);
		return e.pending || (oe = e.url), oe;
	});
	function se(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: d.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function ce(t) {
		let n = se(t);
		if (!n) return null;
		f.value;
		let r = Et(e, n);
		return {
			target: n,
			url: r ? St(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: wt.get(mt(n)) ?? null
		};
	}
	async function le(n) {
		let i = se(n);
		if (i) try {
			await yt(e, t, i, kn(r.value, n.index));
		} finally {
			f.value++;
		}
	}
	let ue = Re(null);
	function de(e, t, n) {
		let i = r.value[e];
		ue.value = {
			index: e,
			from: t,
			fresh: n && !!i && !L(i)
		};
	}
	function fe(e, t = !1) {
		e < 0 || e >= r.value.length || (O(), m.value = null, de(e, s.value, t), s.value = e, l.value = wn(r.value, e) < 0, D());
	}
	function pe() {
		let e = wn(r.value, s.value);
		e >= 0 ? fe(e, !0) : (O(), l.value = !0);
	}
	function me() {
		let e = Tn(r.value, s.value);
		e >= 0 && fe(e), l.value = !1;
	}
	function he() {
		let e = S(-1);
		e >= 0 && fe(Fn(y.value, e, "first"));
	}
	function ge() {
		let e = S(1);
		e >= 0 && fe(Fn(y.value, e, "first"));
	}
	function _e() {
		let e = b.value;
		e && fe(Fn(y.value, e.floor, "first"));
	}
	function ve() {
		let e = b.value;
		e && fe(Fn(y.value, e.floor, "last"));
	}
	function ye() {
		fe(En(r.value)), l.value = !0;
	}
	function be() {
		let e = m.value;
		e && fe(e.index);
	}
	function xe() {
		m.value && (m.value = null, O(), D());
	}
	function Se(n) {
		c.value = n, t.layout = n, j(e);
	}
	async function Ce() {
		await u.load(on(e));
		let t = await ut(e), c = l.value ? null : Pn(r.value, s.value, o, dt(e), y.value), m = ft(e), v = m !== _;
		d.value = new Map(t.map((e) => [e.index, e.swipeId])), i = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), a = new Map(t.map((e) => [e.index, Sr(e.sendDate)])), f.value++;
		let b = bn(t.filter((e) => !e.isSystem).map((e) => {
			let t = pt(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = u.canonicalName(e.character));
			return t;
		}));
		if (v) {
			_ = m, g = !1, l.value = !0, n.open(m);
			let e = fr(m);
			if (e && n.replace(e.seed), p.value++, h.value++, r.value = b, ue.value = null, s.value = En(b), e) {
				let t = Ln(b, e.pos, o, y.value);
				t.index >= 0 ? fe(t.index) : O(), Oe(rr);
				return;
			}
			we();
		} else if (r.value = b, l.value || s.value >= b.length) {
			let e = s.value, t = En(b);
			t !== e && t >= 0 && de(t, e, !0), s.value = t, D();
		} else if (c) {
			let e = Ln(b, c, o, y.value);
			e.index >= 0 && e.index !== s.value && (ue.value = null, s.value = e.index);
		}
	}
	function we() {
		m.value = null;
		let e = n.last(), t = Ln(r.value, e, o, y.value), i = b.value?.floor ?? -1;
		t.index < 0 || i < 0 ? O() : t.floor >= i ? (ue.value = null, s.value = t.index, l.value = wn(r.value, t.index) < 0, O()) : m.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function Te() {
		n.flush();
	}
	let Ee = P(null), De = 0;
	function Oe(e) {
		Ee.value = {
			id: ++De,
			text: e
		};
	}
	let ke = P("");
	function Ae(e = "floors") {
		ke.value = e;
	}
	function je() {
		ke.value = "";
	}
	function Me(e) {
		e < 0 || (je(), fe(e));
	}
	function Ne() {
		let t = v.value;
		if (!t) return "";
		for (let n = s.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = se(i), o = a ? Et(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return u.backgroundRef(ee.value);
	}
	function Pe() {
		let t = b.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === dt(e) ? "" : t.hash,
			thumb: Ne(),
			place: ee.value.location,
			swipe: d.value.get(t.floor) ?? null
		} : null;
	}
	let Fe = z(() => (h.value, n.quick())), M = z(() => (h.value, n.slots()));
	function N() {
		h.value++, p.value++;
	}
	function Ie() {
		let e = Pe(), t = e ? n.quickSave(e) : null;
		return N(), Oe(t?.ok ? `已快速存档：${Fr(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function F(e) {
		let t = Pe();
		if (!t) return Oe("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return N(), r.ok ? Oe(e ? `已覆盖：${r.slot.name || Fr(r.slot)}` : `已存档：${Fr(r.slot)}`) : Oe(r.reason === "full" ? `档位已满（${Rr}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function Le(e, t) {
		let r = n.renameSlot(e, t);
		return N(), r;
	}
	function ze(e) {
		let t = n.removeSlot(e);
		return N(), t && Oe("已删除存档"), t;
	}
	function Be(e) {
		if (!e) return Oe("还没有快速存档"), !1;
		let t = Ln(r.value, e, o, y.value);
		if (t.index < 0) return Oe("当前聊天没有可演出的内容"), !1;
		Me(t.index);
		let n = [];
		t.reason !== "exact" && n.push(Lr);
		let i = d.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(Ir), n.length && Oe(n.join("；")), !0;
	}
	function Ve() {
		return Be(n.quick());
	}
	let He = P(!1);
	async function Ue(t, r = !1) {
		He.value = !0;
		try {
			let i = await dr(t, {
				host: e,
				data: () => n.data(),
				useCurrentSwipe: r
			});
			return i.ok && je(), i;
		} finally {
			He.value = !1;
		}
	}
	function We(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function Ge(e) {
		return e ? e.startsWith("cg:") ? St(e.slice(3)) : u.imageUrl(e).url : null;
	}
	let Ke = z(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: a.get(i.floor) ?? ""
		}));
		return e;
	}), qe = null, Je = /* @__PURE__ */ new Map();
	function I(e) {
		qe !== r.value && (Je.clear(), qe = r.value);
		let t = Je.get(e);
		if (t) return t;
		let n = y.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = pr(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return Je.set(e, s), s;
	}
	function Ye(e) {
		return (y.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...pr(n)
			};
		});
	}
	function Xe(e) {
		return p.value, n.floorState(e);
	}
	function Ze(e) {
		p.value;
		let t = (y.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let Qe = z(() => (p.value, Ar(Ke.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function $e(e, t = 0) {
		let n = y.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function et(e) {
		let t = Ke.value, i = -1;
		if (e === "resume") i = m.value?.index ?? Ln(r.value, n.last(), o, y.value).index;
		else if (e === "first") i = t.length ? $e(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? $e(t[t.length - 1].floor) : -1;
		else {
			let e = Qe.value;
			e != null && (i = $e(e, Ze(e)));
		}
		return i < 0 ? !1 : (Me(i), !0);
	}
	function L(e) {
		p.value;
		let t = y.value.get(e.floor), r = t ? t.indexOf(e.index) : -1;
		return r >= 0 && n.isPageRead(e.floor, r);
	}
	return {
		steps: r,
		cursor: s,
		layout: c,
		follow: l,
		arrival: ue,
		current: v,
		scene: ee,
		slots: re,
		visibleHistory: ne,
		atEnd: te,
		atStart: k,
		position: b,
		atFloorStart: C,
		atFloorEnd: w,
		hasPrevTurn: T,
		hasNextTurn: E,
		assets: u,
		looks: ie,
		spriteUrl: ae,
		backgroundUrl: A,
		cgView: ce,
		generateCgAt: le,
		go: fe,
		next: pe,
		prev: me,
		prevTurn: he,
		nextTurn: ge,
		firstPage: _e,
		lastPage: ve,
		jumpToEnd: ye,
		setLayout: Se,
		refresh: Ce,
		progress: n,
		readVersion: p,
		resumeOffer: m,
		acceptResume: be,
		dismissResume: xe,
		flushProgress: Te,
		isStepRead: L,
		notice: Ee,
		notify: Oe,
		indexTab: ke,
		openIndex: Ae,
		closeIndex: je,
		jumpTo: Me,
		quickSlot: Fe,
		saveSlots: M,
		saveInput: Pe,
		indexFloors: Ke,
		floorSummary: I,
		recallLines: Ye,
		floorState: Xe,
		farUnreadFloor: Qe,
		floorStart: $e,
		indexJump: et,
		pagesByFloor: y,
		quickSave: Ie,
		quickLoad: Ve,
		saveToSlot: F,
		renameSlot: Le,
		removeSlot: ze,
		loadSlot: Be,
		thumbUrl: Ge,
		rewind: Ue,
		rewinding: He,
		floorRewindTarget: We
	};
}
// src/reading/playback.ts
var Br = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Vr = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), Hr = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ur = Object.freeze({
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
}), Wr = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), Gr = "stgal.playback";
function Kr() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var qr = (e, t) => e.some(([e]) => e === t);
function Jr(e) {
	let t = e && typeof e == "object" ? e : {}, n = Kr();
	return {
		typeSpeed: qr(Br, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: qr(Hr, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: qr(Wr, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function Yr(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(Gr);
		return Jr(t ? JSON.parse(t) : null);
	} catch {
		return Kr();
	}
}
var Xr = P(Yr());
function Zr(e, t = globalThis.localStorage) {
	let n = Jr({
		...Xr.value,
		...e
	});
	Xr.value = n;
	try {
		t?.setItem(Gr, JSON.stringify(n));
	} catch {}
	return n;
}
function Qr(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function $r(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function ei(e, t) {
	let n = Ur[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function ti(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function ni(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/playback.ts
var ri = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	log: "日志布局",
	generating: "等待 AI 生成",
	end: "已到最新"
}), ii = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function ai(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? ii, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = P(null), s = null, c = 0, l = 0;
	function u() {
		s != null && i.clear(s), s = null;
	}
	function d() {
		return Qr(t.current.value?.event);
	}
	function f() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = $r(d()), r = ti(i.now() - c, l, n);
		r >= n ? o.value = null : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(f, Math.max(16, l)));
	}
	function p() {
		u(), o.value = null;
		let e = t.current.value;
		l = Vr[Xr.value.typeSpeed], e && l > 0 && !v.value && !a() && ($r(Qr(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, s = i.set(f, Math.max(16, l))));
	}
	function m() {
		return o.value ? (u(), o.value = null, !0) : !1;
	}
	function h(e) {
		let t = Qr(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : ni(t, n.shown);
	}
	let g = z(() => o.value !== null && o.value.index === t.cursor.value), _ = P(!1), v = P(""), y = P(""), b = null, x = null, S = -1;
	function C() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? t.layout.value === "log" ? "log" : r.value ? "dialog" : t.atEnd.value ? dt(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function w(e) {
		b != null && i.clear(b), b = i.set(E, e);
	}
	function T() {
		b != null && i.clear(b), b = null, x = null, y.value = "";
	}
	function E() {
		if (b = null, v.value) return O();
		if (_.value) return D();
	}
	function D() {
		let e = C();
		if (y.value = e, e || g.value) return x = null, w(e ? 200 : 60);
		let n = i.now();
		x ??= n;
		let r = ei(Xr.value.autoSpeed, $r(d())) - (n - x);
		if (r > 0) return w(Math.min(200, r));
		x = null, t.next(), w(60);
	}
	function O() {
		let e = C();
		if (e) {
			let n = v.value;
			k(), (e === "end" || e === "generating") && t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读");
			return;
		}
		let n = t.steps.value, r = wn(n, t.cursor.value);
		if (r < 0) {
			k();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (S = r, t.next(), a && v.value === "read") {
			k();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else w(45);
	}
	function ee() {
		_.value ? (_.value = !1, T()) : (k(), _.value = !0, x = null, w(0));
	}
	function te(t) {
		e.hold?.release(), _.value = !1, T(), m(), v.value = t, w(0);
	}
	function k() {
		v.value && (v.value = "", T(), _.value && w(0));
	}
	function ne(e = Xr.value.skipMode) {
		v.value === e ? k() : te(e);
	}
	function re() {
		v.value ? k() : e.hold?.release() || m() || t.next();
	}
	let ie = H(() => t.cursor.value, (e) => {
		x = null, v.value && e !== S && k(), p();
	}, { flush: "sync" }), ae = H(() => Xr.value.typeSpeed, (e) => {
		Vr[e] <= 0 && m();
	});
	function oe() {
		ie(), ae(), u(), T(), _.value = !1, v.value = "";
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
		toggleAuto: ee,
		toggleSkip: ne,
		startSkip: te,
		stopSkip: k,
		advance: re,
		dispose: oe
	};
}
// src/ui/shortcuts.ts
var oi = Object.freeze([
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
]), si = new Map(oi.flatMap((e) => e.keys.map((t) => [t, e.action]))), ci = {
	ArrowLeft: "←",
	ArrowRight: "→",
	Space: "空格",
	Enter: "回车",
	BracketLeft: "[",
	BracketRight: "]",
	Escape: "Esc"
};
function li(e) {
	return e.split("+").map((e) => ci[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function ui(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function di(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (ui(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = si.get(i) ?? null;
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
}), fi = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>"
}), pi = [
	["look", "外观"],
	["play", "播放"],
	["stage", "演出"],
	["toolbar", "工具栏"],
	["draw", "出图"],
	["assets", "素材"],
	["modules", "模块"],
	["data", "其他"]
], Z = P({
	open: !1,
	tab: "look",
	closeReader: !1
}), mi = P(0), hi = P(0);
function gi(e = {}) {
	let t = Z.value;
	Z.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function _i() {
	let { closeReader: e } = Z.value;
	return Z.value = {
		...Z.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/ui/toolbar/buttons.ts
var Q = (e) => () => e, $ = (e) => () => e, vi = [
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
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Xr.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: $(fi.skip),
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
		icon: $(fi.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? fi.hideOn : X.hide,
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
		icon: $(fi.skin)
	},
	{
		id: "profile",
		title: Q("人物资料"),
		icon: $(fi.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "settings",
		title: Q("设置"),
		icon: $(X.settings),
		pressed: () => Z.value.open,
		run: () => Z.value.open ? void _i() : gi()
	}
];
for (let e of vi) if (!T.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var yi = new Map(vi.map((e) => [e.id, e]));
function bi(e, t) {
	let n = yi.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var xi = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Si(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ci(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Si(n)}</option>`;
	return t(pe, "跟随皮肤") + l.map((e) => t(e.key, e.label)).join("");
}
function wi(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${p.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Si(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Si(g(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${Ci(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${Ci(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Si(t.customCss)}</textarea>
        </details>
    `;
}
function Ti(e, t, n) {
	t.theme = w({
		...t.theme,
		...n
	}), b(t.theme), j(e);
}
function Ei(e, t, n) {
	let r = (e) => Ti(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", g(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var Di = [
	"id",
	"aria-label",
	"data-act"
], Oi = [
	"title",
	"aria-pressed",
	"data-stgal-layout",
	"onClick"
], ki = [
	"id",
	"title",
	"data-act"
], Ai = ["innerHTML"], ji = ["aria-label", "value"], Mi = ["value", "title"], Ni = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Pi = /* @__PURE__ */ W({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = z(() => yi.get(t.id)), r = z(() => n.value.title(t.ctx)), i = z(() => n.value.pressed?.(t.ctx)), a = z(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			Ti(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (J(), U("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: N(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(J(), U(K, null, L(o, (t) => G("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, F(t.label), 9, Oi)), 64))], 10, Di)) : n.value.kind === "skin" ? (J(), U("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: N(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [G("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, Ai), G("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: M(v),
			onChange: s,
			onKeydown: c[0] ||= I(() => {}, ["stop"])
		}, [(J(!0), U(K, null, L(M(p), (e) => (J(), U("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, F(e.name), 9, Mi))), 128))], 40, ji)], 10, ki)) : (J(), U("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: N(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, Ni));
	}
}), Fi = ["data-stgal-cg-slot", "data-stgal-cg-state"], Ii = ["src", "title"], Li = {
	key: 1,
	class: "stgal-cg-status"
}, Ri = /* @__PURE__ */ W({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = P(""), r = z(() => t.store.cgView(t.step)), i = z(() => {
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
		return (t, n) => (J(), U("div", {
			class: N(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (J(), U("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Ii)) : V("", !0), i.value === "done" ? e.variant === "stage" ? (J(), U("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: I(o, ["stop"])
		}, "↻")) : V("", !0) : (J(), U("div", Li, [G("span", null, F(a.value), 1), i.value === "empty" || i.value === "error" ? (J(), U("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: I(o, ["stop"])
		}, F(i.value === "error" ? "重试" : "生成插图"), 1)) : V("", !0)]))], 10, Fi));
	}
}), zi = ["data-stgal-item"], Bi = { class: "stgal-item-icon" }, Vi = ["src"], Hi = { key: 1 }, Ui = { class: "stgal-item-info" }, Wi = { class: "stgal-item-title" }, Gi = { key: 0 }, Ki = {
	key: 0,
	class: "stgal-item-note"
}, qi = ["disabled"], Ji = {
	key: 2,
	class: "stgal-item-error"
}, Yi = /* @__PURE__ */ W({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = P(!1), r = P(""), i = z(() => (jt.value, Mt.value?.url(t.item.name) ?? null)), a = z(() => !!Mt.value && !jt.value[t.item.name]);
		async function o() {
			if (Mt.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await Mt.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (J(), U("div", {
			class: N(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [G("div", Bi, [i.value ? (J(), U("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Vi)) : (J(), U("span", Hi, "🎁"))]), G("div", Ui, [
			G("div", Wi, [
				s[0] ||= it("获得 ", -1),
				G("b", null, F(e.item.name), 1),
				s[1] ||= it(),
				e.item.count > 1 ? (J(), U("span", Gi, "×" + F(e.item.count), 1)) : V("", !0)
			]),
			e.item.note ? (J(), U("div", Ki, F(e.item.note), 1)) : V("", !0),
			a.value ? (J(), U("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: I(o, ["stop"])
			}, F(n.value ? "正在画…" : "画物品图"), 9, qi)) : V("", !0),
			r.value ? (J(), U("div", Ji, "出图失败：" + F(r.value), 1)) : V("", !0)
		])], 10, zi));
	}
}), Xi = ["data-stgal-challenge", "data-phase"], Zi = { class: "stgal-challenge-info" }, Qi = { class: "stgal-challenge-title" }, $i = { class: "stgal-challenge-meta" }, ea = { key: 0 }, ta = { key: 1 }, na = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, ra = {
	key: 1,
	class: "stgal-challenge-outcome"
}, ia = {
	key: 2,
	class: "stgal-challenge-outcome"
}, aa = /* @__PURE__ */ W({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (Nt.value, Pt.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Pt.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (J(), U("div", {
			class: N(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= G("div", { class: "stgal-challenge-icon" }, "⚔", -1), G("div", Zi, [
			G("div", Qi, [r[0] ||= it("挑战 ", -1), G("b", null, F(e.challenge.event), 1)]),
			G("div", $i, [e.challenge.domain ? (J(), U("span", ea, F(e.challenge.domain), 1)) : V("", !0), e.challenge.difficulty ? (J(), U("span", ta, "难度：" + F(e.challenge.difficulty), 1)) : V("", !0)]),
			n.value?.phase === "settled" ? (J(), U("div", na, "结果：" + F(n.value.outcome), 1)) : n.value?.phase === "pending" ? (J(), U("div", ra, "已打完（" + F(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (J(), U("div", ia, "扩展更新后这局无法继续，只能重打")) : V("", !0),
			i.value ? (J(), U("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: I(a, ["stop"])
			}, F(i.value), 1)) : V("", !0)
		])], 10, Xi));
	}
}), oa = ["data-phase"], sa = { class: "stgal-challenge-info" }, ca = { class: "stgal-challenge-meta" }, la = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, ua = {
	key: 1,
	class: "stgal-challenge-outcome"
}, da = {
	key: 2,
	class: "stgal-challenge-outcome"
}, fa = {
	key: 3,
	class: "stgal-challenge-outcome"
}, pa = /* @__PURE__ */ W({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (Ft.value, It.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = z(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			It.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (J(), U("div", {
			class: N(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= G("div", { class: "stgal-challenge-icon" }, "🀄", -1), G("div", sa, [
			r[0] ||= G("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			G("div", ca, [G("span", null, "对手：" + F(a.value), 1)]),
			n.value?.phase === "settled" ? (J(), U("div", la, "结果：" + F(n.value.note), 1)) : n.value?.phase === "pending" ? (J(), U("div", ua, "已打完（" + F(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (J(), U("div", da, F(n.value.note), 1)) : n.value?.phase === "stale" ? (J(), U("div", fa, "扩展更新后这局无法继续，只能重开")) : V("", !0),
			i.value ? (J(), U("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: I(o, ["stop"])
			}, F(i.value), 1)) : V("", !0)
		])], 10, oa));
	}
});
// src/modules/live2d/frame.ts
function ma(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + ha.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function ha(e) {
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
var ga = ["srcdoc", "data-stgal-live2d-ready"], _a = 45e3, va = /* @__PURE__ */ W({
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
		let n = e, r = t, i = P(null), a = P(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = ma(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return nt(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), _a), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), H(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), ct(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (J(), U("iframe", {
			ref_key: "frame",
			ref: i,
			class: N(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: M(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, ga));
	}
});
// src/skins/slice-scale.ts
function ya(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function ba(e) {
	let t = () => ya(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/sprite-stage.ts
var xa = "cubic-bezier(.2,.7,.3,1)", Sa = 180, Ca = 1500;
function wa() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
var Ta = Ie(/* @__PURE__ */ new Map()), Ea = /* @__PURE__ */ new Set();
async function Da(t) {
	let n = new Image();
	if (n.decoding = "async", n.src = t, await Promise.race([n.decode().catch(() => {}), new Promise((e) => setTimeout(e, Ca))]), !n.naturalWidth || !n.naturalHeight) return null;
	let r = Math.max(1, Math.round(n.naturalHeight * 48 / n.naturalWidth)), i = document.createElement("canvas");
	i.width = 48, i.height = r;
	let a = i.getContext("2d", { willReadFrequently: !0 });
	if (!a) return null;
	a.drawImage(n, 0, 0, 48, r);
	try {
		return e(a.getImageData(0, 0, 48, r).data, 48, r);
	} catch {
		return null;
	}
}
function Oa(e) {
	!e || Ta.has(e) || Ea.has(e) || (Ea.add(e), Da(e).then((t) => {
		Ta.set(e, fe(t));
	}).finally(() => Ea.delete(e)));
}
function ka(e, t) {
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
function Aa(e) {
	let { store: t, settings: n, playback: r, root: i, seatX: a } = e, o = z(() => (hi.value, n.sprite)), c = () => !!r.skip.value || wa(), l = z(() => t.current.value?.event ?? null), u = z(() => {
		let e = l.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), d = z(() => Qr(l.value ?? void 0)), p = z(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	});
	function m(e) {
		let n = t.slots.value;
		return n.left === e ? "left" : n.right === e ? "right" : null;
	}
	function h(e) {
		return f(e, u.value, d.value, t.assets.aliasesOf(e));
	}
	let g = z(() => {
		let e = o.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function v(e) {
		if (!e) return {};
		let n = m(e), r = p.value, i = r ? m(r) : null, c = s(e), l = o.value.plantFeet ? t.spriteUrl(e) : null, u = l ? Ta.get(l) ?? 0 : 0;
		return {
			"--igs-sprite-dim": Ee[h(e)],
			"--igs-sprite-lean": `${n && e !== r ? _(a[n], i ? a[i] : null) : 0}deg`,
			"--igs-cast-breathe": `${c.period}s`,
			"--igs-cast-breathe-delay": `${c.delay}s`,
			"--igs-sprite-feet": String(u)
		};
	}
	H(() => o.value.plantFeet ? [t.spriteUrl(t.slots.value.left), t.spriteUrl(t.slots.value.right)] : [], (e) => e.forEach(Oa), { immediate: !0 });
	function y(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function b(e, t, n) {
		let r = e.dataset.stgalSeat;
		if (!o.value.motion.enterExit || c() || !r || typeof e.animate != "function") {
			n();
			return;
		}
		let i = me(a[r]), s = x(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: xa,
				fill: t ? "none" : "forwards"
			});
			e.animate(s.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: xa,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function S(e, t) {
		b(e, !0, t);
	}
	function w(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), b(e, !1, t);
	}
	let T = [];
	function E() {
		for (let e of T) try {
			e.cancel();
		} catch {}
		T = [];
	}
	return H(() => ({
		cursor: t.cursor.value,
		left: t.slots.value.left,
		right: t.slots.value.right
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		E();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = l.value, a = u.value;
		if (!a || !i || c()) return;
		let s = n.left !== a && n.right !== a, d = C({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: s
		}, o.value);
		if (!d) return;
		await B();
		let f = y(a);
		if (!f || f.hasAttribute("data-stgal-live2d")) return;
		let p = f.querySelector(".stgal-sprite-img") ?? f, m = d.type === "action" ? Ae[d.kind] : Te, h = ka(p, m);
		d.type === "action" && f.setAttribute("data-igs-sprite-action", d.kind), h && (T.push(h), h.onfinish = () => {
			m.fill || f.removeAttribute("data-igs-sprite-action");
		});
	}), H(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), H(() => ["left", "right"].map((e) => {
		let n = t.slots.value[e];
		return {
			seat: e,
			actor: n,
			url: n ? t.spriteUrl(n) : null
		};
	}), async (e, t) => {
		if (!o.value.motion.emotionFade || c()) return;
		let n = [];
		if (e.forEach((e, r) => {
			let i = t[r];
			i && e.actor && e.actor === i.actor && e.url && i.url && e.url !== i.url && n.push({
				actor: e.actor,
				oldUrl: i.url
			});
		}), n.length) {
			await B();
			for (let e of n) {
				let t = y(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: Sa,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	}), ct(E), {
		sprite: o,
		rootAttrs: g,
		spriteStyle: v,
		tierOf: h,
		onEnter: S,
		onLeave: w
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var ja = ["data-stgal-transition"], Ma = 1500, Na = /* @__PURE__ */ W({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = st(xi).ctx, r = z(() => (hi.value, n.settings.scene)), i = Re({
			url: t.store.backgroundUrl.value,
			ghost: null,
			token: 0
		}), a = t.store.scene.value.location;
		H(() => [t.store.backgroundUrl.value, t.store.scene.value.location], ([e, t]) => {
			if (e === i.value.url) return;
			let o = !!t && t === a;
			a = t;
			let s = !!n.playback.skip.value || wa(), c = be({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: o,
				still: s
			});
			i.value = we(i.value, e, c), i.value.ghost && l(i.value.ghost.token, e);
		});
		let o = P(null), s = P(null);
		function c(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, Ma))]);
		}
		async function l(e, t) {
			await B(), await c(t);
			let n = i.value.ghost, r = o.value;
			if (!n || n.token !== e || !r) return;
			let a = [];
			for (let e of ie(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? s.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					a.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(a.map((e) => e.finished)).catch(() => null), i.value = se(i.value, e);
		}
		let u = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (J(), U(K, null, [G("div", {
			class: N(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [i.value.url ? (J(), U("div", {
			key: 0,
			class: N(`stgal-${e.variant}-bg`),
			style: Le({ backgroundImage: u(i.value.url) })
		}, null, 6)) : V("", !0), i.value.ghost ? (J(), U("div", {
			key: i.value.ghost.token,
			ref_key: "ghostEl",
			ref: o,
			class: N(["stgal-bg-ghost", `stgal-${e.variant}-bg`]),
			"data-stgal-transition": i.value.ghost.choice.effect,
			style: Le(i.value.ghost.choice.effect === "blinds" ? void 0 : { backgroundImage: u(i.value.ghost.url) })
		}, [i.value.ghost.choice.effect === "blinds" ? (J(!0), U(K, { key: 0 }, L(M(8), (e) => (J(), U("div", {
			key: e,
			class: "stgal-bg-stripe",
			style: Le({
				backgroundImage: u(i.value.ghost.url),
				clipPath: M(ue)(e - 1)
			})
		}, null, 4))), 128)) : V("", !0)], 14, ja)) : V("", !0)], 2), i.value.ghost?.choice.effect === "black" ? (J(), U("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: s,
			class: N(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : V("", !0)], 64));
	}
}), Pa = {
	key: 0,
	class: "stgal-adv-scene"
}, Fa = [
	"data-stgal-actor",
	"data-stgal-seat",
	"data-igs-tier",
	"data-stgal-live2d"
], Ia = ["src", "alt"], La = { key: 2 }, Ra = {
	key: 5,
	class: "igs-dialog-layer"
}, za = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Ba = {
	key: 0,
	class: "igs-speaker"
}, Va = ["data-igs-wait", "data-igs-typewriter"], Ha = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Ua = ["data-igs-align"], Wa = /* @__PURE__ */ W({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = st(xi), r = n.ctx.dialogHidden, i = z(() => n.placement.value.dialog), a = z(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = P(null), c = Aa({
			store: t.store,
			settings: n.ctx.settings,
			playback: o,
			root: s,
			seatX: {
				left: 22,
				right: 78
			}
		}), l = z(() => ["left", "right"].filter((e) => f.value[e]).map((e) => ({
			seat: e,
			actor: f.value[e]
		})));
		function u() {
			r.value ? r.value = !1 : o.advance();
		}
		let d = z(() => t.store.current.value), f = z(() => t.store.slots.value), p = z(() => t.store.scene.value), m = z(() => {
			let e = d.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), h = z(() => o.typedParts(d.value)), g = z(() => o.isTyping.value), _ = z(() => v.value), y = P(null);
		H([y, _], ([e], t, n) => {
			e && n(ba(e).stop);
		}, { flush: "post" });
		let b = z(() => {
			let e = d.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : f.value.left === t.character ? "left" : f.value.right === t.character ? "right" : null;
		});
		function x() {
			let e = p.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let S = P(/* @__PURE__ */ new Set()), C = P(null), w = z(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (C.value = e.character), C.value;
		});
		function T(e) {
			let n = Lt.value;
			if (!n || !e || e !== w.value || S.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function E(e, t) {
			S.value = /* @__PURE__ */ new Set([...S.value, e]), Lt.value?.markFailed(e, t);
		}
		return (t, o) => (J(), U("div", lt({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, M(c).rootAttrs.value, { onClick: u }), [
			at(Na, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			x() ? (J(), U("div", Pa, F(x()), 1)) : V("", !0),
			at(Ye, {
				tag: "div",
				class: "stgal-adv-cast",
				css: !1,
				onEnter: M(c).onEnter,
				onLeave: M(c).onLeave
			}, {
				default: tt(() => [(J(!0), U(K, null, L(l.value, ({ seat: t, actor: n }) => (J(), U("div", {
					key: n,
					class: N(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
						"stgal-adv-sprite-active": b.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(n)
					}]]),
					"data-stgal-actor": n,
					"data-stgal-seat": t,
					"data-igs-tier": M(c).tierOf(n),
					"data-stgal-live2d": T(n) ? "" : void 0,
					style: Le(M(c).spriteStyle(n))
				}, [T(n) ? (J(), q(va, {
					key: T(n).binding.modelId,
					binding: T(n).binding,
					action: T(n).action,
					runtime: T(n).provider.runtime(),
					load: T(n).provider.load,
					onFail: (e) => E(n, e)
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
				}, null, 8, Ia)) : (J(), U("span", La, F(n), 1))], 14, Fa))), 128))]),
				_: 1
			}, 8, ["onEnter", "onLeave"]),
			d.value?.event.kind === "image" ? (J(), q(Ri, {
				key: 1,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (J(), q(Yi, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (J(), q(aa, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (J(), q(pa, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : V("", !0),
			M(Nr)(d.value?.event) && !M(r) ? (J(), U("div", Ra, [o[2] ||= G("div", { class: "igs-dialog-gradient-veil" }, null, -1), G("div", {
				ref_key: "dialogEl",
				ref: y,
				class: "igs-dialog",
				"data-igs-dialog-skin": _.value,
				"data-igs-has-speaker": m.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				m.value ? (J(), U("div", Ba, F(m.value), 1)) : V("", !0),
				G("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": g.value ? "running" : "complete"
				}, [it(F(h.value[0]), 1), h.value[1] ? (J(), U("span", Ha, F(h.value[1]), 1)) : V("", !0)], 8, Va),
				o[1] ||= G("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (J(), U("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= I(() => {}, ["stop"])
				}, [(J(!0), U(K, null, L(i.value, (e) => (J(), q(Pi, {
					id: e.id,
					key: e.id,
					ctx: M(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Ua)) : V("", !0)
			], 8, za)])) : V("", !0)
		], 16));
	}
}), Ga = { class: "stgal-nvl-side stgal-nvl-side-left" }, Ka = ["data-stgal-actor", "data-igs-tier"], qa = ["src", "alt"], Ja = { key: 1 }, Ya = {
	key: 0,
	class: "stgal-nvl-name"
}, Xa = ["data-igs-typewriter"], Za = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Qa = { class: "stgal-nvl-side stgal-nvl-side-right" }, $a = ["data-stgal-actor", "data-igs-tier"], eo = ["src", "alt"], to = { key: 1 }, no = /* @__PURE__ */ W({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = st(xi).ctx, r = n.playback, i = P(null), a = Aa({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			seatX: {
				left: 11,
				right: 89
			}
		}), o = z(() => t.store.slots.value), s = z(() => t.store.visibleHistory.value), c = z(() => t.store.current.value), l = z(() => {
			let e = c.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), u = P(null);
		H(() => t.store.cursor.value, async () => {
			await B(), u.value?.scrollTo({ top: u.value.scrollHeight });
		});
		function d(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function f(e) {
			return r.typedParts(e);
		}
		return (t, n) => (J(), U("div", lt({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, M(a).rootAttrs.value, { onClick: n[0] ||= (e) => M(r).advance() }), [
			at(Na, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			G("div", Ga, [at($e, {
				css: !1,
				onEnter: M(a).onEnter,
				onLeave: M(a).onLeave
			}, {
				default: tt(() => [o.value.left ? (J(), U("div", {
					key: o.value.left,
					class: N(["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": l.value === o.value.left,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(o.value.left)
					}]),
					"data-stgal-actor": o.value.left,
					"data-stgal-seat": "left",
					"data-igs-tier": M(a).tierOf(o.value.left),
					style: Le(M(a).spriteStyle(o.value.left))
				}, [e.store.spriteUrl(o.value.left) ? (J(), U("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(o.value.left),
					alt: o.value.left,
					draggable: "false"
				}, null, 8, qa)) : (J(), U("span", Ja, F(o.value.left), 1))], 14, Ka)) : V("", !0)]),
				_: 1
			}, 8, ["onEnter", "onLeave"])]),
			G("div", {
				ref_key: "streamRef",
				ref: u,
				class: "stgal-nvl-stream"
			}, [(J(!0), U(K, null, L(s.value, (t) => (J(), U("div", {
				key: t.index,
				class: N(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [d(t) ? (J(), U("span", Ya, F(d(t)), 1)) : V("", !0), t.event.kind === "image" ? (J(), q(Ri, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (J(), q(Yi, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (J(), q(aa, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (J(), q(pa, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (J(), U("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? M(r).isTyping.value ? "running" : "complete" : void 0
			}, [it(F(f(t)[0]), 1), f(t)[1] ? (J(), U("span", Za, F(f(t)[1]), 1)) : V("", !0)], 8, Xa))], 2))), 128))], 512),
			G("div", Qa, [at($e, {
				css: !1,
				onEnter: M(a).onEnter,
				onLeave: M(a).onLeave
			}, {
				default: tt(() => [o.value.right ? (J(), U("div", {
					key: o.value.right,
					class: N(["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": l.value === o.value.right,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(o.value.right)
					}]),
					"data-stgal-actor": o.value.right,
					"data-stgal-seat": "right",
					"data-igs-tier": M(a).tierOf(o.value.right),
					style: Le(M(a).spriteStyle(o.value.right))
				}, [e.store.spriteUrl(o.value.right) ? (J(), U("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(o.value.right),
					alt: o.value.right,
					draggable: "false"
				}, null, 8, eo)) : (J(), U("span", to, F(o.value.right), 1))], 14, $a)) : V("", !0)]),
				_: 1
			}, 8, ["onEnter", "onLeave"])])
		], 16));
	}
}), ro = { class: "stgal-log" }, io = ["data-read", "onClick"], ao = {
	key: 0,
	class: "stgal-log-name"
}, oo = {
	key: 5,
	class: "stgal-log-text"
}, so = /* @__PURE__ */ W({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.steps.value.filter(xn));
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
		return (t, o) => (J(), U("div", ro, [(J(!0), U(K, null, L(n.value, (t) => (J(), U("div", {
			key: t.index,
			class: N(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration",
				"stgal-log-entry-unread": !e.store.isStepRead(t)
			}]),
			"data-read": e.store.isStepRead(t) ? "1" : "0",
			onClick: (e) => a(t.index)
		}, [r(t) ? (J(), U("span", ao, F(r(t)), 1)) : V("", !0), t.event.kind === "image" ? (J(), q(Ri, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (J(), q(Yi, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (J(), q(aa, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (J(), q(pa, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (J(), U("span", oo, F(i(t)), 1))], 10, io))), 128))]));
	}
});
// src/ui/playback-panel.ts
function co(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function lo() {
	let e = Xr.value, t = oi.map((e) => `<tr><td>${e.keys.map(li).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${co("typeSpeed", "打字速度", Br, e.typeSpeed)}
        ${co("autoSpeed", "自动播放速度", Hr, e.autoSpeed)}
        ${co("skipMode", "跳过", Wr, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function uo(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Zr({ [n]: t.value });
	});
}
// src/ui/stage-panel.ts
var fo = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function po(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function mo(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function ho(e, t = !0) {
	let n = _e(e.sprite, e.scene);
	return [...D, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${r[e]}</option>`).join("");
}
function go(e) {
	let t = e.transition;
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="scene">
            <b>转场与标题卡</b>
            <div class="stgal-settings-row">
                <span>背景转场</span>
                <select class="text_pole" data-stgal-scene="effect">${[["off", "关"], ...ae.map((e) => [e, ye[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join("")}</select>
            </div>
            <div class="stgal-settings-row">
                <span>转场速度</span>
                <select class="text_pole" data-stgal-scene="speed">${Se.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${A[e]}</option>`).join("")}</select>
            </div>
            ${mo("data-stgal-scene=\"titleCard\"", "过场标题卡（换地点或时间时报幕，点击或推进可提前收起）", e.titleCard)}
            <small class="stgal-settings-hint">同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。</small>
        </div>`;
}
function _o(e) {
	let t = e.sprite, n = oe.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${Oe[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${po(t.actions.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${ho(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘与转场一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${fo.map(([e, n]) => mo(`data-stgal-sprite-motion="${e}"`, n, t.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${mo("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", t.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${n}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${mo("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", t.plantFeet)}
        ${go(e.scene)}
    `;
}
function vo(e, t, n) {
	n.sprite && (t.sprite = y(n.sprite)), n.scene && (t.scene = ce(n.scene)), j(e), hi.value++;
}
function yo(e, t, n) {
	let r = () => {
		e.innerHTML = _o(n);
	}, i = (e, i = !1) => {
		vo(t, n, e), i ? r() : o();
	}, o = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = ho(n, !1), t.value = _e(n.sprite, n.scene));
	};
	e.addEventListener("change", (e) => {
		let t = e.target, r = n.sprite, a = n.scene;
		if (t.dataset.stgalStage === "preset") {
			if (t.value !== "custom") {
				let e = t.value;
				i({
					sprite: ee(r, e),
					scene: ge(a, e)
				}, !0);
			}
			return;
		}
		let o = t.dataset.stgalScene;
		if (o === "effect") {
			let e = t.value;
			return i({ scene: {
				...a,
				transition: e === "off" ? {
					...a.transition,
					enabled: !1
				} : {
					...a.transition,
					enabled: !0,
					effect: e
				}
			} });
		}
		if (o === "speed") return i({ scene: {
			...a,
			transition: {
				...a.transition,
				speed: t.value
			}
		} });
		if (o === "titleCard") return i({ scene: {
			...a,
			titleCard: t.checked
		} });
		let s = t.dataset.stgalSpriteMotion;
		if (s) return i({ sprite: {
			...r,
			motion: {
				...r.motion,
				[s]: t.checked
			}
		} });
		if (t.dataset.stgalSprite === "actions") return i({ sprite: {
			...r,
			actions: {
				...r.actions,
				enabled: t.checked
			}
		} });
		if (t.dataset.stgalSprite === "plantFeet") return i({ sprite: {
			...r,
			plantFeet: t.checked
		} });
		let l = t.dataset.stgalSpriteWords;
		if (l) {
			let e = {
				...r.actions.words,
				[l]: c(t.value)
			};
			i({ sprite: {
				...r,
				actions: {
					...r.actions,
					words: e
				}
			} }), t.value = n.sprite.actions.words[l].join("，");
		}
	}), e.addEventListener("click", (t) => {
		if (!t.target.closest("[data-stgal-sprite-words-reset]")) return;
		let r = n.sprite;
		i({ sprite: {
			...r,
			actions: {
				...r.actions,
				words: a()
			}
		} }, !0), e.querySelector("details")?.setAttribute("open", "");
	});
}
// src/ui/draw-panel.ts
function bo(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function xo(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${bo(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${bo(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${bo(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${bo(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function So(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of ht()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : bo(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Ct();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = vt(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${bo(e.version)} 可用 · 白名单 ${bo(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Ct();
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
			await xt(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await _t(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${bo(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = ve({
			...n,
			draw: n.draw
		}).draw, j(t), o();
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
			let r = await Dt(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Ke(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${bo(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), _t(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = ve({
			...n,
			cg: n.cg
		}).cg, j(t);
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
var Co = {
	tolerance: 40,
	feather: !0
};
function wo(e, t, n) {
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
function To(e, t, n, r = Co) {
	let [i, a, o] = wo(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Eo(e, t = Co) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return To(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function Do(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Oo(e, t, n, r, i, a, o) {
	let s = O(t, n), c = await bt(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: te(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await Eo(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var ko = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Ao = { class: "stgal-studio-head" }, jo = { class: "stgal-studio-card" }, Mo = { class: "stgal-studio-form" }, No = { class: "stgal-studio-row" }, Po = ["value"], Fo = ["value"], Io = { class: "stgal-studio-row" }, Lo = { class: "stgal-studio-row stgal-studio-row-top" }, Ro = { class: "stgal-studio-row" }, zo = { class: "stgal-studio-row" }, Bo = ["disabled"], Vo = { class: "stgal-studio-row" }, Ho = ["disabled"], Uo = { class: "stgal-studio-moods" }, Wo = ["value"], Go = { class: "stgal-studio-actions" }, Ko = ["disabled"], qo = ["disabled"], Jo = ["disabled"], Yo = { "data-stgal-studio-mode": "" }, Xo = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Zo = { class: "stgal-studio-grid" }, Qo = ["data-stgal-studio-cell", "data-stgal-studio-state"], $o = { class: "stgal-studio-thumb" }, es = ["src", "alt"], ts = { key: 1 }, ns = {
	key: 2,
	class: "stgal-studio-error"
}, rs = { key: 3 }, is = { class: "stgal-studio-cell-bar" }, as = { key: 0 }, os = ["onUpdate:modelValue"], ss = ["disabled", "onClick"], cs = "平和", ls = /* @__PURE__ */ W({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = on(n.host)[0] ?? "", o = n.settings.studio, s = P(o.dna[0]?.name ?? ""), c = Ie(structuredClone(o.dna[0] ?? i(""))), l = P([...o.moods]), u = Ie(/* @__PURE__ */ new Map()), d = P(!1), f = P(""), p = P(null), m = P(""), h = null, g = (e) => {
			let t = u.get(e);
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
			}, u.set(e, t)), t;
		}, _ = z(() => [...u].filter(([, e]) => e.state === "done" && e.keep && e.blob)), v = z(() => !d.value && !!c.name.trim() && !!c.appearance.trim());
		function y() {
			let e = De(c);
			if (!e) return;
			let t = o.dna.findIndex((t) => t.name === (s.value || e.name));
			t >= 0 ? o.dna.splice(t, 1, e) : o.dna.push(e), s.value = e.name, o.moods = [...l.value], j(n.host);
		}
		function b() {
			for (let e of u.values()) e.url && URL.revokeObjectURL(e.url);
			u.clear();
		}
		function x(e) {
			let t = o.dna.find((t) => t.name === e);
			Object.assign(c, structuredClone(t ?? i(""))), s.value = t?.name ?? "", b();
		}
		function S() {
			c.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function C() {
			let e = await Tt(n.settings);
			p.value = e ? e.img2img : null, m.value = e?.label ?? "";
		}
		let w = z(() => p.value === null ? "没有可用的出图通道" : p.value ? `图生图差分（${m.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${m.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function T(e) {
			let t = u.get(cs);
			return t?.state === "done" && t.raw && t.key === Do(e) ? t.raw : null;
		}
		async function E(e, t) {
			let r = g(e);
			r.state = "running", r.error = "";
			try {
				let i = De(c);
				if (!i) throw Error("请先填写角色名");
				let a = o.cutout ? {
					tolerance: o.tolerance,
					feather: !0
				} : null, s = e !== cs && p.value ? T(i) : null;
				if (e !== cs && p.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: o.strength
				} : void 0, u = await Oo(n.settings, i, e, t, a, h?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: Do(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function D(e, t) {
			if (v.value) {
				y(), d.value = !0, f.value = "", h = new AbortController();
				try {
					await C();
					for (let n of e) if (h.signal.aborted || (await E(n, t(n)), n === cs && p.value && g(n).state !== "done")) break;
				} finally {
					d.value = !1, h = null;
				}
			}
		}
		let O = () => D([cs], () => 0);
		function ee() {
			let e = De(c), t = l.value.filter((e) => e !== cs && g(e).state !== "done");
			return D(!e || !T(e) || l.value.includes(cs) && g(cs).state !== "done" ? [cs, ...t] : t, () => 0);
		}
		async function te(e) {
			await D([e], () => g(e).attempt + 1), e === cs && p.value && [...u].some(([e, t]) => e !== cs && t.state === "done") && (f.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let k = () => h?.abort();
		async function ne() {
			if (!d.value && a && _.value.length) {
				y(), d.value = !0;
				try {
					let e = _.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await Be(a, c.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: a } })), f.value = `已写入「${a}」图包：${c.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					f.value = `写入失败：${e?.message ?? e}`;
				} finally {
					d.value = !1;
				}
			}
		}
		return H(l, () => {
			o.moods = [...l.value], j(n.host);
		}), nt(() => void C()), ct(() => {
			h?.abort(), b();
		}), (t, n) => (J(), U("div", ko, [
			G("header", Ao, [
				n[15] ||= G("b", null, "立绘工坊", -1),
				G("span", jo, "写入角色卡：" + F(M(a) || "（未打开角色聊天）"), 1),
				G("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			G("section", Mo, [
				G("div", No, [n[17] ||= G("label", null, "已存角色", -1), G("select", {
					value: s.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => x(e.target.value)
				}, [n[16] ||= G("option", { value: "" }, "（新角色）", -1), (J(!0), U(K, null, L(M(o).dna, (e) => (J(), U("option", {
					key: e.name,
					value: e.name
				}, F(e.name), 9, Fo))), 128))], 40, Po)]),
				G("div", Io, [n[18] ||= G("label", null, "角色名", -1), R(G("input", {
					"onUpdate:modelValue": n[2] ||= (e) => c.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[Xe, c.name]])]),
				G("div", Lo, [n[19] ||= G("label", null, "外观标签", -1), R(G("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => c.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[Xe, c.appearance]])]),
				G("div", Ro, [n[20] ||= G("label", null, "负面词", -1), R(G("input", {
					"onUpdate:modelValue": n[4] ||= (e) => c.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[Xe, c.negativePrompt]])]),
				G("div", zo, [
					n[21] ||= G("label", null, "尺寸", -1),
					R(G("input", {
						"onUpdate:modelValue": n[5] ||= (e) => c.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						Xe,
						c.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= G("span", null, "×", -1),
					R(G("input", {
						"onUpdate:modelValue": n[6] ||= (e) => c.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						Xe,
						c.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= G("label", null, "种子", -1),
					R(G("input", {
						"onUpdate:modelValue": n[7] ||= (e) => c.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						Xe,
						c.seed,
						void 0,
						{ number: !0 }
					]]),
					G("button", {
						type: "button",
						title: "换一个种子",
						disabled: d.value,
						onClick: S
					}, "🎲", 8, Bo)
				]),
				G("div", Vo, [
					G("label", null, [R(G("input", {
						"onUpdate:modelValue": n[8] ||= (e) => M(o).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => M(j)(e.host)
					}, null, 544), [[Je, M(o).cutout]]), n[24] ||= it(" 抠除纯色背景", -1)]),
					n[25] ||= G("label", null, "容差", -1),
					R(G("input", {
						"onUpdate:modelValue": n[10] ||= (e) => M(o).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => M(j)(e.host)
					}, null, 544), [[
						Xe,
						M(o).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= G("label", null, "差分强度", -1),
					R(G("input", {
						"onUpdate:modelValue": n[12] ||= (e) => M(o).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: p.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => M(j)(e.host)
					}, null, 40, Ho), [[
						Xe,
						M(o).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				G("div", Uo, [(J(!0), U(K, null, L(M(ke), (e) => (J(), U("label", { key: e }, [R(G("input", {
					"onUpdate:modelValue": n[14] ||= (e) => l.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Wo), [[Je, l.value]]), it(" " + F(e), 1)]))), 128))]),
				G("div", Go, [
					G("button", {
						type: "button",
						disabled: !v.value,
						"data-stgal-studio-action": "base",
						onClick: O
					}, "试画底图（平和）", 8, Ko),
					G("button", {
						type: "button",
						disabled: !v.value,
						"data-stgal-studio-action": "all",
						onClick: ee
					}, "批量生成所选表情", 8, qo),
					d.value ? (J(), U("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: k
					}, "停止")) : V("", !0),
					G("button", {
						type: "button",
						disabled: d.value || !M(a) || !_.value.length,
						"data-stgal-studio-action": "commit",
						onClick: ne
					}, " 写入图包（" + F(_.value.length) + "） ", 9, Jo)
				]),
				G("small", Yo, F(w.value), 1),
				f.value ? (J(), U("div", Xo, F(f.value), 1)) : V("", !0)
			]),
			G("section", Zo, [(J(!0), U(K, null, L(l.value, (e) => (J(), U("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": g(e).state
			}, [G("div", $o, [g(e).url ? (J(), U("img", {
				key: 0,
				src: g(e).url,
				alt: e
			}, null, 8, es)) : g(e).state === "running" ? (J(), U("span", ts, "出图中…")) : g(e).state === "error" ? (J(), U("span", ns, F(g(e).error), 1)) : (J(), U("span", rs, "未生成"))]), G("div", is, [
				G("b", null, F(e), 1),
				g(e).state === "done" ? (J(), U("label", as, [R(G("input", {
					"onUpdate:modelValue": (t) => g(e).keep = t,
					type: "checkbox"
				}, null, 8, os), [[Je, g(e).keep]]), n[27] ||= it(" 保留", -1)])) : V("", !0),
				G("button", {
					type: "button",
					disabled: !v.value,
					title: "换种子重画这一张",
					onClick: (t) => te(e)
				}, "↻", 8, ss)
			])], 8, Qo))), 128))])
		]));
	}
}), us = "data-stgal-select-native", ds = "(max-width: 640px)", fs = 0, ps = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakSet();
function hs(e, t, n, r) {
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
var gs = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function _s(e) {
	if (ps.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${gs}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, xs?.entry.select === e && xs.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	ps.set(e, o), e.setAttribute(us, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), hs(e, HTMLSelectElement.prototype, "value", a), hs(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) ms.has(t) || (ms.add(t), hs(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => xs?.entry === o ? Ts() : Cs(o)), n.addEventListener("keydown", (e) => ks(e, o)), a();
}
function vs(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function ys(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function bs(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!ys(e)) {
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
var xs = null;
function Ss(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function Cs(e) {
	Ts();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(ds).matches, i = `stgal-select-${++fs}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(bs(n))) a.style.setProperty(e, t);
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
	xs = l, l.render();
	let u = vs(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), ws(a, n, r), Ds(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && Es(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && Ts();
	}, f = (e) => {
		a.contains(e.target) || Ts();
	}, p = () => Ts();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => Ts()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function ws(e, t, n) {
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
function Ts() {
	let e = xs;
	xs = null, e?.cleanup();
}
function Es(e, t) {
	let { select: n, button: r } = e;
	Ts(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function Ds(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Os(e, t) {
	e.active = t, e.render(), Ds(e.list);
}
function ks(e, t) {
	if (e.key === "Tab") {
		Ts();
		return;
	}
	let n = xs?.entry === t ? xs : null, r = Ss(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), Cs(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Os(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Os(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Os(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Os(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), Es(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), Ts();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Os(n, o);
	}
}
var As = /* @__PURE__ */ new WeakSet();
function js(e) {
	if (As.has(e)) return;
	As.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	hs(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function Ms(e) {
	e instanceof HTMLSelectElement ? _s(e) : e instanceof HTMLInputElement && e.type === "range" && js(e), e.querySelectorAll?.("select").forEach((e) => _s(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => js(e));
}
function Ns(e) {
	Ms(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && Ms(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || ps.get(e)?.button.remove();
		});
		xs && !xs.entry.select.isConnected && Ts();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), xs && e.contains(xs.entry.button) && Ts();
	};
}
// src/ui/studio-root.ts
var Ps = "stgal-studio-root", Fs = null, Is = null;
function Ls(e, t) {
	if (Fs) return;
	let n = document.createElement("div");
	n.id = Ps, n.className = "stgal-studio-overlay", document.body.appendChild(n), Fs = Ze(ls, {
		host: e,
		settings: t,
		onClose: Rs
	}), Fs.mount(n), Is = Ns(n);
}
function Rs() {
	Is?.(), Is = null, Fs?.unmount(), Fs = null, document.getElementById(Ps)?.remove();
}
// src/ui/settings/sections.ts
function zs(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Bs(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Vs(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Hs(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${zs(t)}</option>`).join("")}</select>`;
}
var Us = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "日志"]
];
function Ws(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${Hs("data-stgal", "layout", Us, e)}
        </div>
    `;
}
function Gs(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
var Ks = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, qs = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, Js = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function Ys(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? zs(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function Xs(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${Hs("data-stgal-tb", "plate", je.map((e) => [e, Ks[e]]), t.plate)}
        </div>
        ${Ys("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${Hs("data-stgal-tb", "split", n.map((e) => [e, qs[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${Ys("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${Hs("data-stgal-tb", "dialogBarAlign", h.map((e) => [e, Js[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function Zs(e, t, n) {
	let r = (e) => {
		n.toolbar = u({
			...n.toolbar,
			...e
		}), j(t), mi.value++, i();
	}, i = () => {
		let t = n.toolbar, r = e.querySelector("[data-stgal-tb-dialog]");
		r && (r.hidden = t.split === "top");
		for (let n of ["toolbarColor", "dialogBarColor"]) {
			let r = e.querySelector(`[data-stgal-tb-out="${n}"]`);
			r && (r.textContent = t[n] || (n === "toolbarColor" ? "跟随皮肤" : "跟随工具栏颜色"));
			let i = e.querySelector(`[data-stgal-tb-clear="${n}"]`);
			i && (i.disabled = !t[n]);
		}
	};
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalTb;
		n && r({ [n]: t.value });
	}), e.addEventListener("input", (e) => {
		let t = e.target;
		t.type === "color" && t.dataset.stgalTb && r({ [t.dataset.stgalTb]: t.value });
	}), e.addEventListener("click", (t) => {
		let i = t.target, a = i.closest("[data-stgal-tb-clear]");
		if (a && r({ [a.dataset.stgalTbClear]: "" }), i.closest("[data-stgal-tb-reset]")) {
			let t = k();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = Xs(n);
		}
	});
}
function Qs(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function $s(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), j(t), _n(t, n);
	});
}
function ec() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n    ";
}
async function tc(e) {
	let t = Zt(new Uint8Array(await e.arrayBuffer()));
	return await Ue(t), t.characterName;
}
function nc(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await He();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${zs(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Bs(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${zs(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${zs(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Ls(t, n));
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				Vs("success", `已导入角色卡「${await tc(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Vs("error", `导入失败：${e.message}`);
			}
			await a(), _n(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await Ge(i), await a(), _n(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function rc() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function ic(e, t, n) {
	Object.assign(t, ve(n)), j(e), b(t.theme), Ut(t), hi.value++, _n(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function ac(e, t, n, r) {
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
			ic(t, n, i.settings), Vs("success", "设置已导入。"), r();
		} catch (e) {
			Vs("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var oc = ["data-tab"], sc = { class: "stgal-ix-bar" }, cc = { class: "stgal-set-main" }, lc = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, uc = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], dc = ["data-stgal-set-body"], fc = 640, pc = /* @__PURE__ */ W({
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
		], a = P(null), o = P(null), s = P(typeof window < "u" && window.innerWidth <= fc), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="theme">${wi(a)}</div>${Ws(s.layout.value)}`, Ei(u(t, "theme"), r, a), Gs(t, (e) => s.setLayout(e));
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${lo()}</div>`, uo(u(t, "playback"));
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${_o(a)}</div>`, yo(u(t, "stage"), r, a);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${Xs(a)}</div>`, Zs(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${xo(a)}</div>`, So(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${ec()}</div>`, l = nc(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), Pe();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${Qs(a)}</div><hr><div data-stgal="data">${rc()}</div>`, $s(t, r, a), ac(t, r, a, () => {
					mi.value++, d("data");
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
		return H(() => Z.value.tab, (e) => void B(() => d(e))), nt(() => {
			if (d(Z.value.tab), B(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= fc);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), ct(() => {
			l?.(), c?.disconnect();
		}), (e, t) => (J(), U("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= I((e) => r("close"), ["self"]), t[2] ||= I(() => {}, ["stop"])]
		}, [G("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: N(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": M(Z).tab
		}, [G("header", sc, [t[3] ||= G("b", { class: "stgal-ix-title" }, "设置", -1), G("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), G("div", cc, [G("nav", lc, [(J(!0), U(K, null, L(M(pi), ([e, t]) => (J(), U("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": M(Z).tab === e,
			onClick: (t) => f(e)
		}, F(t), 9, uc))), 128))]), G("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": M(Z).tab
		}, null, 8, dc)])], 10, oc)]));
	}
}), mc = { class: "stgal-resume-label" }, hc = 8e3, gc = /* @__PURE__ */ W({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.resumeOffer.value), r = P(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = z(() => t.store.indexTab.value ? null : n.value);
		return H(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), hc), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), ct(a), (t, n) => (J(), q($e, { name: "stgal-resume" }, {
			default: tt(() => [s.value ? (J(), U("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= I(() => {}, ["stop"])
			}, [
				G("span", mc, [
					n[3] ||= it("上次读到", -1),
					G("b", null, "第 " + F(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (J(), U(K, { key: 0 }, [it(" · 第 " + F(s.value.page + 1) + " 页", 1)], 64)) : V("", !0)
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
			], 512)) : V("", !0)]),
			_: 1
		}));
	}
}), _c = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, vc = /* @__PURE__ */ W({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = P(""), i = null;
		return H(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), ct(() => {
			i && clearTimeout(i);
		}), (e, t) => (J(), q($e, { name: "stgal-notice" }, {
			default: tt(() => [r.value ? (J(), U("div", _c, F(r.value), 1)) : V("", !0)]),
			_: 1
		}));
	}
}), yc = ["data-stage"], bc = { class: "stgal-rewind-text" }, xc = { class: "stgal-rewind-actions" }, Sc = ["disabled"], Cc = ["disabled"], wc = /* @__PURE__ */ W({
	__name: "RewindConfirm",
	props: {
		store: {},
		target: {}
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = P("confirm"), a = P("");
		async function o(e = !1) {
			let t = await n.store.rewind(n.target, e);
			t.ok ? r("done") : t.reason === "swipe-changed" && !e ? i.value = "swipe" : (a.value = t.text, i.value = "failed");
		}
		return (t, n) => (J(), U("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [G("p", bc, F(i.value === "confirm" ? M(ir) : i.value === "swipe" ? M(ar) : a.value), 1), G("div", xc, [i.value === "failed" ? V("", !0) : (J(), U("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, F(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, Sc)), G("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, F(i.value === "failed" ? "知道了" : "取消"), 9, Cc)])], 8, yc));
	}
}), Tc = ["data-drawer"], Ec = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, Dc = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, Oc = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, kc = ["disabled"], Ac = ["disabled"], jc = ["disabled", "title"], Mc = ["disabled"], Nc = { class: "stgal-floors-tools" }, Pc = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Fc = ["value"], Ic = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, Lc = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Rc = { class: "stgal-floors-chapter-name" }, zc = { "aria-hidden": "true" }, Bc = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], Vc = { class: "stgal-floors-no" }, Hc = { class: "stgal-floors-copy" }, Uc = { class: "stgal-floors-who" }, Wc = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, Gc = {
	key: 1,
	class: "stgal-floors-mark"
}, Kc = { class: "stgal-floors-text" }, qc = ["aria-label"], Jc = {
	key: 2,
	class: "stgal-floors-empty"
}, Yc = ["data-stgal-recall-floor"], Xc = { class: "stgal-floors-head" }, Zc = ["aria-expanded"], Qc = { class: "stgal-floors-meta" }, $c = { key: 0 }, el = { key: 1 }, tl = ["aria-expanded"], nl = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], rl = {
	key: 0,
	class: "stgal-recall-name"
}, il = { class: "stgal-recall-text" }, al = {
	key: 2,
	class: "stgal-floors-empty"
}, ol = { class: "stgal-floors-nav" }, sl = ["disabled"], cl = ["disabled"], ll = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, ul = 28, dl = /* @__PURE__ */ W({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = xr(Date.now()), i = P(_r());
		H(i, (e) => vr(e));
		let a = P(/* @__PURE__ */ new Set()), o = z(() => n.indexFloors.value), s = z(() => new Map(o.value.map((e) => [e.floor, e]))), c = z(() => Tr(o.value, i.value, a.value, r)), l = z(() => Er(c.value)), u = z(() => n.position.value?.floor ?? -1), d = z(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = P(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = P(""), m = z(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = z(() => {
			let e = [], t = d.value;
			e.push(t >= 0 ? `上次 第 ${t} 楼` : "还没有阅读记录"), n.readVersion.value;
			let r = n.progress.far();
			r && e.push(`最远 第 ${r.floor} 楼`);
			let i = o.value[o.value.length - 1];
			return i && e.push(`最新 第 ${i.floor} 楼`), e.join(" · ");
		}), g = P(null), _ = P(0), v = P(400), y = 0;
		function b() {
			y ||= requestAnimationFrame(() => {
				y = 0, _.value = g.value?.scrollTop ?? 0;
			});
		}
		let x = z(() => Dr(l.value.offsets, l.value.total, _.value, v.value)), S = z(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		nt(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), B(() => w(f.value));
		}), ct(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = Or(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - yr.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		H(i, () => void B(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = P(t.narrow);
		H(() => t.narrow, (e) => {
			E.value = e;
		});
		function D(e) {
			E.value = e, e && B(() => w(f.value));
		}
		let O = null;
		function ee(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			O = E.value || n.clientX - r <= ul ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function te(e) {
			if (!O) return;
			let t = e.changedTouches[0], n = O;
			if (O = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !E.value ? D(!0) : r < 0 && E.value && D(!1));
		}
		function k(e) {
			f.value = e, p.value = "", t.narrow && (E.value = !1);
		}
		let ne = P(!1);
		H(f, () => {
			ne.value = !1;
		});
		let re = P("");
		function ie() {
			let e = String(re.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = jr(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = kr(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, B(() => w(s.floor));
		}
		let ae = z(() => n.farUnreadFloor.value), oe = z(() => d.value >= 0), A = z(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), se = z(() => n.position.value?.floor === f.value ? n.position.value.page : -1), ce = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function le(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function ue(e) {
			let t = A.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, B(() => w(n.floor)));
		}
		let de = P(null);
		return H(f, () => void B(() => {
			let e = de.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (J(), U("div", {
			class: N(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ee,
			onTouchendPassive: te
		}, [
			G("aside", Ec, [
				G("p", Dc, F(h.value), 1),
				G("div", Oc, [
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !oe.value,
						onClick: _[0] ||= (e) => M(n).indexJump("resume")
					}, "续读", 8, kc),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => M(n).indexJump("first")
					}, "第一楼", 8, Ac),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: ae.value == null,
						title: ae.value == null ? "没有未读的楼" : `第 ${ae.value} 楼`,
						onClick: _[2] ||= (e) => M(n).indexJump("unread")
					}, "最远未读", 8, jc),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => M(n).indexJump("latest")
					}, "最新", 8, Mc)
				]),
				G("div", Nc, [G("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: I(ie, ["prevent"])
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
				}), G("path", { d: "m20 20-3.5-3.5" })], -1), R(G("input", {
					"onUpdate:modelValue": _[4] ||= (e) => re.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[Xe, re.value]])], 32), G("label", Pc, [_[15] ||= G("span", { class: "stgal-sr" }, "楼层分组", -1), R(G("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(J(!0), U(K, null, L(M(mr), ([e, t]) => (J(), U("option", {
					key: e,
					value: e
				}, F(t), 9, Fc))), 128))], 512), [[qe, i.value]])])]),
				p.value ? (J(), U("p", Ic, F(p.value), 1)) : V("", !0),
				c.value.length ? (J(), U("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [G("div", {
					class: "stgal-floors-inner",
					style: Le({ height: `${l.value.total}px` })
				}, [(J(!0), U(K, null, L(S.value, (e) => (J(), U(K, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (J(), U("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: Le({
						top: `${e.top}px`,
						height: `${M(yr).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					G("span", Rc, F(e.row.name), 1),
					G("small", null, F(e.row.count) + " 楼", 1),
					G("i", zc, F(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, Lc)) : (J(), U("button", {
					key: 1,
					type: "button",
					class: N(["stgal-floors-row stgal-floors-floor", [`is-${M(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: Le({
						top: `${e.top}px`,
						height: `${M(yr).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": M(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => k(e.row.floor)
				}, [
					G("span", Vc, F(e.row.floor), 1),
					G("span", Hc, [G("span", Uc, [G("b", null, F(M(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (J(), U("small", Wc, "当前")) : e.row.floor === d.value ? (J(), U("small", Gc, "书签")) : V("", !0)]), G("span", Kc, F(M(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					M(n).floorState(e.row.floor) === "read" ? V("", !0) : (J(), U("i", {
						key: 0,
						class: N(["stgal-floors-dot", `is-${M(n).floorState(e.row.floor)}`]),
						"aria-label": ce[M(n).floorState(e.row.floor)]
					}, null, 10, qc))
				], 14, Bc))], 64))), 128))], 4)], 544)) : (J(), U("p", Jc, "没有可读的楼层"))
			]),
			e.narrow ? (J(), U("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => D(!1)
			})) : V("", !0),
			A.value ? (J(), U("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": A.value.floor
			}, [
				G("header", Xc, [
					e.narrow ? (J(), U("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": E.value,
						onClick: _[7] ||= (e) => D(!E.value)
					}, [..._[16] ||= [G("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [G("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), it("楼层 ", -1)]], 8, Zc)) : V("", !0),
					G("p", Qc, [
						G("span", null, "第 " + F(A.value.floor) + " 楼", 1),
						A.value.place ? (J(), U("span", $c, F(A.value.place), 1)) : V("", !0),
						A.value.day ? (J(), U("span", el, F(M(Cr)(A.value.day, M(r))), 1)) : V("", !0),
						G("span", { class: N(`is-${A.value.state}`) }, F(ce[A.value.state]), 3)
					]),
					G("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => M(n).jumpTo(M(n).floorStart(A.value.floor))
					}, "阅读"),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": ne.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => ne.value = !ne.value
					}, "重来", 8, tl)
				]),
				ne.value ? (J(), q(wc, {
					key: 0,
					store: M(n),
					target: M(n).floorRewindTarget(A.value.floor),
					onDone: _[10] ||= (e) => ne.value = !1
				}, null, 8, ["store", "target"])) : V("", !0),
				A.value.lines.length ? (J(), U("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: de,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(J(!0), U(K, null, L(A.value.lines, (e) => (J(), U("li", { key: e.index }, [G("button", {
					type: "button",
					class: N(["stgal-recall-line", {
						"is-unread": !le(A.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === se.value ? "true" : void 0,
					onClick: (t) => M(n).jumpTo(e.index)
				}, [e.label ? (J(), U("b", rl, F(e.label), 1)) : V("", !0), G("span", il, F(e.text), 1)], 10, nl)]))), 128))], 512)) : (J(), U("p", al, "这楼没有可读的文字")),
				G("footer", ol, [
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: A.value.pos <= 0,
						onClick: _[11] ||= (e) => ue(-1)
					}, "← 上一楼", 8, sl),
					G("span", null, F(A.value.pos + 1) + " / " + F(o.value.length), 1),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: A.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => ue(1)
					}, "下一楼 →", 8, cl)
				])
			], 8, Yc)) : (J(), U("div", ll, [
				e.narrow ? (J(), U("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => D(!0)
				}, "楼层")) : V("", !0),
				_[17] ||= G("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				G("h3", null, F(m.value) + " / " + F(o.value.length) + " 楼", 1),
				_[18] ||= G("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, Tc));
	}
}), fl = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, pl = { class: "stgal-saves-side" }, ml = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, hl = ["disabled"], gl = ["disabled", "title"], _l = { "data-stgal-save-count": "" }, vl = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, yl = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], bl = ["src"], xl = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, Sl = { class: "stgal-saves-copy" }, Cl = {
	key: 0,
	class: "stgal-saves-tag"
}, wl = {
	key: 1,
	class: "stgal-saves-empty"
}, Tl = ["data-stgal-detail"], El = { class: "stgal-saves-hero" }, Dl = ["src"], Ol = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, kl = { class: "stgal-saves-meta" }, Al = { key: 0 }, jl = {
	key: 1,
	class: "stgal-saves-title"
}, Ml = {
	key: 2,
	class: "stgal-saves-head"
}, Nl = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Pl = {
	key: 5,
	class: "stgal-saves-actions"
}, Fl = ["disabled"], Il = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, Ll = /* @__PURE__ */ W({
	__name: "SaveSlotsPane",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => {
			let e = t.store.quickSlot.value;
			return [...e ? [{
				...e,
				isQuick: !0
			}] : [], ...t.store.saveSlots.value.map((e) => ({
				...e,
				isQuick: !1
			}))];
		}), r = z(() => t.store.saveSlots.value.length), i = z(() => r.value >= 10), a = z(() => !!t.store.position.value), o = P(""), s = z(() => n.value.find((e) => e.key === o.value) ?? null);
		H(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = P(""), l = P(!1), u = P(""), d = P(null);
		H(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : Fr(e);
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
			t.store.quickSave() && (o.value = Bn);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await B(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === Fr(e) ? "" : u.value), !1);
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
		return (t, p) => (J(), U("div", fl, [G("aside", pl, [G("div", ml, [G("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, hl), G("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= it(" 存到新档位", -1), G("small", _l, F(r.value) + "/" + F(M(10)), 1)], 8, gl)]), n.value.length ? (J(), U("ol", vl, [(J(!0), U(K, null, L(n.value, (t) => (J(), U("li", { key: t.key }, [G("button", {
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
		}, null, 8, bl)) : (J(), U("span", xl)), G("span", Sl, [G("strong", null, [t.isQuick ? (J(), U("i", Cl, "快速")) : V("", !0), it(F(f(t)), 1)]), G("small", null, F(M(Fr)(t)) + " · " + F(m(t.at)), 1)])], 8, yl)]))), 128))])) : (J(), U("p", wl, "还没有存档"))]), s.value ? (J(), U("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			G("div", El, [e.store.thumbUrl(s.value.thumb) ? (J(), U("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, Dl)) : (J(), U("span", Ol))]),
			G("p", kl, [
				G("span", null, F(M(Fr)(s.value)), 1),
				s.value.place ? (J(), U("span", Al, F(s.value.place), 1)) : V("", !0),
				G("span", null, F(m(s.value.at)), 1)
			]),
			l.value ? R((J(), U("input", {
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
			}, null, 544)), [[Xe, u.value]]) : (J(), U("h3", jl, F(f(s.value)), 1)),
			s.value.head ? (J(), U("p", Ml, F(s.value.head), 1)) : V("", !0),
			c.value === "rewind" ? (J(), q(wc, {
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
			}, null, 8, ["store", "target"])) : c.value ? (J(), U("div", Nl, [
				G("span", null, F(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				G("button", {
					type: "button",
					class: N(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, F(c.value === "delete" ? "删除" : "覆盖"), 3),
				G("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (J(), U("div", Pl, [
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
				}, "覆盖", 8, Fl),
				G("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, Tl)) : (J(), U("div", Il, [p[12] ||= G("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), G("p", null, F(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Rl = ["data-tab"], zl = { class: "stgal-ix-bar" }, Bl = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, Vl = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Hl = 640, Ul = /* @__PURE__ */ W({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = P(null), n = P(typeof window < "u" && window.innerWidth <= Hl), r = null;
		nt(() => {
			if (B(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Hl);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), ct(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (J(), U("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= I((t) => e.store.closeIndex(), ["self"]), a[2] ||= I(() => {}, ["stop"])]
		}, [G("section", {
			ref_key: "el",
			ref: t,
			class: N(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [G("header", zl, [
			a[3] ||= G("b", { class: "stgal-ix-title" }, "目录", -1),
			G("div", Bl, [(J(), U(K, null, L(i, ([t, n]) => G("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, F(n), 9, Vl)), 64))]),
			G("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (J(), q(dl, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (J(), q(Ll, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, Rl));
	}
}), Wl = ["data-igs-tone"], Gl = {
	key: 0,
	class: "stgal-title-main"
}, Kl = {
	key: 1,
	class: "stgal-title-sub"
}, ql = /* @__PURE__ */ W({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = z(() => t.title.card.value), r = z(() => g(v.value).tone);
		return (t, i) => n.value ? (J(), U("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": r.value,
			style: Le({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= I((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (J(), U("div", Gl, F(n.value.main), 1)) : V("", !0), n.value.sub ? (J(), U("div", Kl, F(n.value.sub), 1)) : V("", !0)], 12, Wl)) : V("", !0);
	}
});
// src/ui/title-card.ts
function Jl(e) {
	let { store: t, settings: n } = e, r = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, i = P(null), a = 0, o = null;
	function s() {
		return o != null && r.clear(o), o = null, i.value ? (i.value = null, !0) : !1;
	}
	function c(e) {
		s(), i.value = {
			...e,
			id: ++a,
			ms: de
		}, o = r.set(() => {
			o = null, i.value = null;
		}, de);
	}
	let l = H(() => t.arrival.value, (r) => {
		if (s(), hi.value, !r?.fresh || !n.scene.titleCard || e.layout.value === "log" || e.still()) return;
		let i = t.steps.value, a = le(Sn(i, r.from), Sn(i, r.index));
		a && c(a);
	}), u = H(() => e.skipping(), (e) => {
		e && s();
	}), d = H(() => e.layout.value, (e) => {
		e === "log" && s();
	});
	function f() {
		l(), u(), d(), s();
	}
	return {
		card: i,
		dismiss: s,
		dispose: f,
		isOpen: () => i.value !== null
	};
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var Yl = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], Xl = { class: "stgal-stage-bar" }, Zl = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, Ql = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, $l = { id: "igs-bar-btns" }, eu = { id: "igs-bar-pinned" }, tu = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], nu = ["innerHTML"], ru = { class: "stgal-stage-body" }, iu = {
	key: 3,
	class: "stgal-empty"
}, au = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, ou = ["data-igs-dialog-skin"], su = /* @__PURE__ */ W({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = zr(n.host, n.settings), a = ot(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = z(() => [i.slots.value.left, i.slots.value.right]);
		H([
			i.steps,
			i.cursor,
			At
		], () => At.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let c = z(() => g(v.value)), l = P(null);
		H([l, () => c.value.id], ([e], t, n) => {
			e && n(Me(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let u = z(() => c.value.dread === void 0 ? void 0 : String(c.value.dread)), f = P(re());
		H(f, (e) => xe(e));
		let p = P(!1), h = z(() => i.layout.value === "adv");
		H(() => i.layout.value, () => {
			p.value = !1;
		});
		let _ = () => !!document.querySelector(".stgal-gallery-overlay"), y = ai({
			hold: {
				active: () => b.isOpen(),
				release: () => b.dismiss()
			},
			host: n.host,
			store: i,
			dialogHidden: p,
			overlayOpen: () => i.indexTab.value !== "" || Z.value.open || _(),
			pageActive: () => document.visibilityState !== "hidden"
		}), b = Jl({
			store: i,
			settings: n.settings,
			still: () => !!y.skip.value || wa(),
			skipping: () => !!y.skip.value,
			layout: i.layout
		}), x = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: p,
			hasDialog: h,
			playback: y
		}, S = z(() => y.skip.value ? y.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : y.auto.value ? y.pause.value ? `自动播放 · ${ri[y.pause.value]}` : "自动播放" : ""), C = z(() => (mi.value, m({
			settings: n.settings.toolbar,
			available: (e) => bi(e, x),
			dialogShown: h.value && !p.value && Nr(i.current.value?.event)
		})));
		rt(xi, {
			ctx: x,
			placement: C,
			align: z(() => (mi.value, n.settings.toolbar.dialogBarAlign))
		});
		let w = z(() => (mi.value, n.settings.toolbar.plate)), T = z(() => {
			mi.value;
			let e = ne(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function E() {
			_i() ? r("close") : te.value?.focus({ preventScroll: !0 });
		}
		let D = P(null);
		function O() {
			let e = l.value, t = D.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = d(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		H([l, () => c.value.id], () => void B(O), { flush: "post" });
		let ee = z(() => {
			switch (i.layout.value) {
				case "nvl": return no;
				case "log": return so;
				default: return Wa;
			}
		}), te = P(null), k = i.layout.value === "log" ? "adv" : i.layout.value;
		function ie(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return p.value ? p.value = !1 : y.advance(), !0;
				case "force-skip": return y.toggleSkip("all"), !0;
				case "log": return i.layout.value === "log" ? i.setLayout(k) : (k = i.layout.value, i.setLayout("log")), !0;
				case "turn-first": return i.indexJump("first");
				case "turn-latest": return i.jumpToEnd(), !0;
			}
			let t = yi.get(e);
			return !t?.run || !bi(e, x) || t.disabled?.(x) ? !1 : (t.run(x), !0);
		}
		function ae(e) {
			if (_()) return;
			let t = di(e, te.value);
			t && (Z.value.open ? t === "close" && (e.preventDefault(), E()) : i.indexTab.value ? t === "close" && (e.preventDefault(), i.closeIndex()) : (e.preventDefault(), ie(t)));
		}
		let oe = null;
		function A() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		return nt(() => {
			i.refresh(), oe = kt(n.host, () => void i.refresh()), document.addEventListener("keydown", ae), document.addEventListener("visibilitychange", A), te.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", i.flushProgress);
		}), ct(() => {
			Z.value.open && _i(), y.dispose(), b.dispose(), i.flushProgress(), At.value?.stop(), oe?.(), document.removeEventListener("keydown", ae), document.removeEventListener("visibilitychange", A), window.removeEventListener("pagehide", i.flushProgress);
		}), (t, n) => (J(), U("div", {
			ref_key: "overlayEl",
			ref: te,
			class: "stgal-overlay",
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [G("div", {
			ref_key: "stageEl",
			ref: l,
			class: N(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !f.value,
				"igs-dialog-hidden": p.value
			}]),
			"data-igs-dialog-skin": c.value.id,
			"data-igs-dread": u.value,
			"data-igs-bar-plate": w.value,
			style: Le(T.value),
			"data-stgal-auto": M(y).auto.value ? "1" : void 0,
			"data-stgal-skip": M(y).skip.value || void 0,
			"data-stgal-pause": M(y).pause.value || void 0
		}, [G("header", Xl, [
			n[2] ||= G("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			S.value ? (J(), U("span", Zl, F(S.value), 1)) : V("", !0),
			G("div", Ql, [
				R(G("div", $l, [(J(!0), U(K, null, L(C.value.top, (e) => (J(), q(Pi, {
					id: e.id,
					key: e.id,
					ctx: x,
					"group-start": e.groupStart
				}, null, 8, ["id", "group-start"]))), 128))], 512), [[Qe, !f.value]]),
				G("div", eu, [(J(!0), U(K, null, L(C.value.pinned, (e) => (J(), q(Pi, {
					id: e.id,
					key: e.id,
					ctx: x,
					"group-start": e.groupStart
				}, null, 8, ["id", "group-start"]))), 128))]),
				G("button", {
					type: "button",
					class: "igs-icon-btn",
					"data-act": "toggle-bar",
					title: f.value ? "展开工具栏" : "收起工具栏",
					"aria-label": f.value ? "展开工具栏" : "收起工具栏",
					"aria-expanded": !f.value,
					onClick: n[0] ||= (e) => f.value = !f.value,
					innerHTML: M(X).toggleBar
				}, null, 8, tu),
				G("button", {
					type: "button",
					class: "igs-icon-btn",
					"data-act": "close",
					title: "退出",
					"aria-label": "退出",
					onClick: n[1] ||= (e) => r("close"),
					innerHTML: M(X).close
				}, null, 8, nu)
			])
		]), G("main", ru, [
			n[4] ||= G("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			o ? (J(), q(M(a), {
				key: 0,
				scene: M(i).scene.value,
				cast: s.value
			}, null, 8, ["scene", "cast"])) : V("", !0),
			(J(), q(et(ee.value), { store: M(i) }, null, 8, ["store"])),
			at(ql, { title: M(b) }, null, 8, ["title"]),
			at(gc, { store: M(i) }, null, 8, ["store"]),
			at(vc, { store: M(i) }, null, 8, ["store"]),
			M(i).indexTab.value ? (J(), q(Ul, {
				key: 1,
				store: M(i)
			}, null, 8, ["store"])) : V("", !0),
			M(Z).open ? (J(), q(pc, {
				key: 2,
				host: e.host,
				settings: e.settings,
				store: M(i),
				onClose: E
			}, null, 8, [
				"host",
				"settings",
				"store"
			])) : V("", !0),
			M(i).steps.value.length ? V("", !0) : (J(), U("div", iu, "当前聊天没有可演出的内容。")),
			G("div", au, [G("div", {
				ref_key: "probeEl",
				ref: D,
				class: "igs-dialog",
				"data-igs-dialog-skin": c.value.id
			}, [...n[3] ||= [G("div", { class: "igs-text" }, "　", -1)]], 8, ou)])
		])], 14, Yl)], 512));
	}
}), cu = "stgal-root", lu = null, uu = null;
function du() {
	return !!document.getElementById(cu);
}
function fu(e, t) {
	if (document.getElementById(cu)) return;
	let n = document.createElement("div");
	n.id = cu, document.body.appendChild(n), lu = Ze(su, {
		host: e,
		settings: t,
		onClose: () => pu()
	}), lu.mount(n), uu = Ns(n);
}
function pu() {
	uu?.(), uu = null, lu &&= (lu.unmount(), null), document.getElementById(cu)?.remove();
}
// src/host/power.ts
var mu = /* @__PURE__ */ new Set();
function hu(e) {
	return mu.add(e), () => mu.delete(e);
}
async function gu(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, j(e), n || pu();
		for (let e of mu) e(n);
		await _n(e, t), await Ne({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var _u = "stgal-qr", vu = "ST-Gal", yu = null, bu = null;
function xu() {
	bu?.remove(), bu = null;
}
function Su(e, t) {
	xu();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", xu);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), xu(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), bu = n;
}
function Cu() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function wu(e, t, n) {
	let r = document.createElement("div");
	r.id = _u, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${vu}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void gu(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void gu(e, t, !0)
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
		t.enabled ? n.openReader() : Su(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), Su(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Su(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function Tu(e, t, n) {
	let r = document.getElementById(_u);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Cu();
	i && (r && r.parentElement === i || (r?.remove(), i.append(wu(e, t, n))));
}
function Eu(e, t, n) {
	if (yu) return;
	let r = () => Tu(e, t, n);
	yu = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && yu.observe(i, {
		childList: !0,
		subtree: !0
	}), yu.observe(document.body, { childList: !0 }), hu(() => document.getElementById(_u)?.stgalSync?.()), r();
}
function Du(e, t, n) {
	Tu(e, t, n);
}
// src/ui/settings-panel.ts
var Ou = "stgal-settings-panel", ku = [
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
function Au(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function ju(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Ou)) return;
	let i = document.createElement("div");
	i.id = Ou, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${Au("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${Au("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${Au("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${Au("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${ku.map(([e, n]) => Au(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		gu(e, t, n.target.checked);
	}), hu((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, j(e), Du(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Ut(t), j(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, j(e), _n(e, t);
	});
	for (let [n, , r] of ku) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, j(e), r === "sync" ? Ne({
			host: e,
			settings: t
		}) : r === "shop" && Rt.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of ku) a(`mod-${e}`).checked = t.modules[e] === !0;
		Du(e, t, n), Ne({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var Mu = !1;
async function Nu(e, t) {
	if (Mu) return 0;
	Mu = !0;
	let n = 0;
	try {
		let r = (await ut(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = bn(r.map((e) => pt(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Et(e, o)) try {
				await yt(e, t, o, kn(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Mu = !1;
	}
	return n;
}
function Pu(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Nu(e, t);
	});
}
// src/main.ts
async function Fu() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = zt();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = Ce(e);
	E(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), b(t.theme), gt(e, t);
	let n = {
		openReader: () => {
			t.enabled && fu(e, t);
		},
		closeReader: () => pu(),
		openSettings: () => {
			let n = du();
			n || fu(e, t), gi({ closeReader: !n });
		}
	};
	Ht(e, t, n), Eu(e, t, n), ju(e, t, n), vn(e, t), Pu(e, t), Bt(), await Ne({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Iu() {
	Fu();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Iu) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Iu, { once: !0 }) : Iu();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
