import { $ as e, $t as t, A as n, B as r, C as i, Ct as a, D as o, E as s, F as c, G as l, H as u, I as d, J as f, K as p, L as m, M as h, N as g, O as _, P as v, Q as y, R as b, S as x, St as S, T as C, Tt as w, U as T, V as E, W as D, X as ee, Y as te, Z as ne, _ as O, _n as re, _t as ie, a as ae, an as oe, at as se, b as k, bt as ce, c as le, cn as ue, ct as de, d as fe, dn as pe, dt as me, en as he, et as ge, f as _e, fn as ve, ft as ye, g as be, gn as xe, gt as Se, h as Ce, hn as we, ht as Te, i as Ee, it as De, j as Oe, k as ke, l as Ae, ln as je, lt as Me, m as Ne, mn as Pe, mt as Fe, n as Ie, nn as Le, nt as Re, o as ze, on as Be, ot as Ve, p as He, pn as Ue, pt as We, q as Ge, r as A, rn as Ke, rt as qe, s as Je, sn as Ye, st as Xe, t as Ze, tn as Qe, tt as $e, u as et, un as tt, ut as nt, v as rt, vt as it, w as at, wt as ot, x as st, xt as ct, y as lt, yt as ut, z as dt } from "./modules/settings.js";
import { i as ft, r as pt, t as mt } from "./modules/registry.js";
import { T as j, et as M, m as N, p as ht, rt as P, tt as gt, v as _t } from "./modules/reactivity.esm-bundler.js";
import { o as vt } from "./modules/nai.js";
import { _ as yt, c as bt, d as xt, h as St, o as Ct, r as wt, t as Tt } from "./modules/store.js";
import { a as Et, c as F, d as I, i as Dt, l as Ot, n as kt, o as At, r as jt, s as Mt, t as Nt } from "./modules/fullscreen.js";
import { D as Pt, E as L, M as Ft, N as R, S as It, T as Lt, a as z, b as B, c as V, d as H, f as Rt, j as U, l as W, m as G, o as K, p as zt, r as q, s as J, v as Bt, w as Y, x as Vt, y as Ht } from "./modules/runtime-core.esm-bundler.js";
import { n as Ut, r as Wt, t as Gt } from "./modules/chat.js";
import { i as Kt } from "./modules/directive-tags.js";
import { a as qt, c as Jt, d as Yt, f as Xt, h as Zt, i as Qt, l as $t, m as en, n as tn, p as nn, r as rn, s as an, t as on, u as sn } from "./modules/service.js";
import { r as cn } from "./modules/character-hook.js";
import { t as ln } from "./modules/events.js";
import { t as un } from "./modules/bgm-hook.js";
import { n as dn, t as fn } from "./modules/item-hook.js";
import { n as pn, t as mn } from "./modules/challenge-hook.js";
import { n as hn, t as gn } from "./modules/mahjong-hook.js";
import { t as _n } from "./modules/live2d-hook.js";
import { t as vn } from "./modules/stats-hook.js";
// src/host/context.ts
function yn() {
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
function bn() {
	mt("hello", () => import("./modules/hello.js")), mt("state", () => import("./modules/state.js")), mt("gallery", () => import("./modules/gallery.js")), mt("items", () => import("./modules/items.js")), mt("bgm", () => import("./modules/bgm.js")), mt("profile", () => import("./modules/profile.js")), mt("stats", () => import("./modules/stats.js")), mt("live2d", () => import("./modules/live2d.js")), mt("challenge", () => import("./modules/challenge.js")), mt("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var xn = "stgal-wand-entry";
function Sn(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(xn)) return;
	let i = document.createElement("div");
	i.id = xn, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Cn(t);
}
function Cn(e) {
	let t = document.getElementById(xn);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var wn = "igs-character-card", Tn = "igs-gen:", X = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function En(e) {
	let t = X(e), n = {};
	for (let [e, r] of Object.entries(X(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(X(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(X(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(X(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(X(n))) {
			let n = {};
			for (let [e, t] of Object.entries(X(X(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(X(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function Dn(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var On = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function kn(e, t) {
	let n = [];
	for (let r of Object.values(X(e))) {
		let e = X(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = X(e.files), o = null;
		for (let n of On) {
			let r = X(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Dn(e[n]);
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
function An(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${wn} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: En(n.library),
		images: kn(n.images, i),
		moodGroups: Ye(n.moodGroups),
		timeGroups: Ye(n.timeGroups),
		weatherGroups: Ye(n.weatherGroups),
		spriteLayouts: X(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function jn(e) {
	return An(vt(e));
}
function Mn(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function Nn(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Pn(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = ue(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of Be(a)) if (e[t]) return {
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
function Fn(e, t, n, r, i = "") {
	let a = Nn(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Pn(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Pn(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function In(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = ue(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function Ln(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Rn(e, t, n) {
	let r = Ln(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = In(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = In(r.weathers, n.weather, t.weatherGroups);
		if (a && r.weathers) {
			let e = r.weathers[a], t = typeof e == "string" ? e : e?.url;
			if (t) return {
				ref: t,
				scene: i,
				quality: s,
				timed: !0
			};
		}
		if (r.url) return {
			ref: r.url,
			scene: i,
			quality: s,
			timed: !0
		};
	}
	return {
		ref: o.url || null,
		scene: i,
		quality: s,
		timed: !1
	};
}
// src/assets/library.ts
function zn(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Bn() {
	let e = N([]), t = N(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = oe(t, i.moodGroups), n = oe(n, i.timeGroups), r = oe(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await bt(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = Mn(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), Ct(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t) {
		for (let n of e.value) {
			let e = Nn(n.library, t);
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
			let e = Fn(i.library, a, t, n, r);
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
			pending: !1,
			timed: !1
		};
		let n = i();
		for (let r of e.value) {
			let e = Rn(r.library, n, t);
			if (e.ref) return {
				...o(r, e.ref),
				timed: e.timed
			};
		}
		return {
			url: null,
			pending: !1,
			timed: !1
		};
	}
	function d(t) {
		if (!t.location && !t.time) return "";
		let n = i();
		for (let r of e.value) {
			let e = Rn(r.library, n, t);
			if (!e.ref) continue;
			let i = Mn(e.ref);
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
		} : o(i, Tn + n.slice(r + 1));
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
var Vn = "ST-GaL", Hn = 1, Un = 0, Wn = 40, Gn = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Kn(e) {
	return e.length > Wn ? `${e.slice(0, Wn).join("、")}等` : e.join("、");
}
function qn(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Kn(o)}）`), i.length && (s += `：表情 ${Kn(i)}`), a.length && (s += `；服装 ${Kn(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Kn(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Kn(n)}`), r.join("\n");
}
function Jn(e) {
	let t = qn(e);
	return t ? `${Gn}\n${t}` : Gn;
}
function Yn(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? Jn(n) : "";
	r.setExtensionPrompt(Vn, i, Hn, t.prompt.depth, !1, Un);
}
// src/prompt/sync.ts
async function Xn(e, t) {
	let n = [];
	for (let t of zn(e)) try {
		let e = await bt(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Yn(e, t, n);
}
function Zn(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Xn(e, t)), Xn(e, t);
}
function Qn(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function $n(e, t = 3) {
	let n = Math.max(1, Math.min(3, Math.floor(Number(t)) || 1)), r = /* @__PURE__ */ new Map(), i = "", a = 0, o = 0;
	for (let t of e) {
		if (t.kind === "scene") {
			let e = t.location.trim();
			e && e !== i && (r.clear(), a = 0, i = e);
			continue;
		}
		if (t.kind !== "say" && t.kind !== "thought") continue;
		let e = t.character;
		if (!e) continue;
		let n = r.get(e);
		r.set(e, {
			order: n ? n.order : a++,
			last: o++
		});
	}
	let s = e[e.length - 1], c = s && (s.kind === "say" || s.kind === "thought") && r.has(s.character) ? s.character : null, l = [...r.entries()].filter(([e]) => e !== c).sort((e, t) => t[1].last - e[1].last).slice(0, c ? n - 1 : n).map(([e]) => e);
	return c && l.push(c), l.sort((e, t) => r.get(e).order - r.get(t).order);
}
var er = Object.freeze({
	adv: Object.freeze({
		1: [50],
		2: [22, 78],
		3: [
			18,
			50,
			82
		]
	}),
	nvl: Object.freeze({
		1: [11],
		2: [11, 89],
		3: [
			11,
			50,
			89
		]
	})
});
function tr(e, t) {
	let n = Math.max(0, Math.min(3, Math.floor(t)));
	return n ? er[e][n] : [];
}
function nr(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function rr(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function ir(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(rr(n)) : n.index > t && a.push(rr(n)) : n.floor === r - 1 && n.index < t && i.push(rr(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: O(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function ar(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function or(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function sr(e) {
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
function cr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!He(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function lr(e, t, n, r = -1, i = cr(e)) {
	let a = e[t];
	if (!a || !He(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: ar(sr(a)),
		hash: c === void 0 ? "" : or(c)
	};
}
function ur(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function dr(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function fr(e, t, n, r = cr(e)) {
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
	let o = r.get(a), s = o.map((t) => ar(sr(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && or(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var pr = "stgal.reading:", mr = "stgal_reading", hr = "quick";
function gr() {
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
function _r(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function vr(e) {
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
function yr(e) {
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
var br = /^(https?:|\/|user\/|cg:|pack:)/;
function xr(e) {
	let t = yr(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && br.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Sr = (e, t) => t.at - e.at;
function Cr(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = xr(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Sr).slice(0, 10);
}
function wr(e) {
	let t = gr();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = yr(n.last), t.far = yr(n.far);
	let r = vr(n.read);
	t.read = _r(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = xr(n.quick);
	return t.quick = i ? {
		...i,
		key: hr
	} : null, t.slots = Cr(n.slots), t;
}
var Tr = (e, t) => e ? t && t.at > e.at ? t : e : t, Er = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Dr = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function Or(e, t) {
	let n = wr(e), r = wr(t), i = vr(n.read);
	for (let e of vr(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Dr(o.get(e.key), e));
	return {
		v: 1,
		last: Tr(n.last, r.last),
		far: Er(n.far, r.far),
		read: _r(i),
		partial: a,
		quick: Dr(n.quick, r.quick),
		slots: [...o.values()].sort(Sr).slice(0, 10)
	};
}
function kr(e, t, n) {
	let r = wr(e), i = (e) => !!(e && e.floor <= t), a = [...vr(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: _r(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Ar(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = gr(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = _r(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(pr + s, JSON.stringify(n)), o.localWrites++;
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
		return xr({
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
			if (g(), s = n, c = gr(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(pr + s);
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
				c = Or(t, n), n && (u = JSON.stringify(wr(n)));
			}
			return l = vr(c.read), f++, p();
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
			let t = x(e, hr, c.quick?.name ?? "");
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
			s && (c = wr(e), l = vr(c.read), y());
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
var jr = "stgal.rewind", Mr = "已从此处开始新分支，原剧情保留在原聊天", Nr = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", Pr = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Fr = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, Ir = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), Lr = (e) => ({
	ok: !1,
	reason: e,
	text: Fr[e]
});
function Rr(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function zr(e) {
	try {
		e?.removeItem(jr);
	} catch {}
}
async function Br(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = Gt(t.host);
	if (!a || !r) return Lr("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return Lr("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return Lr("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return Lr("swipe-changed");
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
			seed: kr(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(jr, JSON.stringify(i));
	} catch {
		return zr(r), Lr("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return zr(r), Lr("branch-failed");
	let f = Rr(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(jr, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function Vr(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = Rr(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (zr(n), null) : Ir(e, String(r.from ?? "")) || r.branch && !Ir(e, r.branch) ? null : (zr(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function Hr(e) {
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
var Ur = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), Wr = "stgal.index.group";
function Gr(e) {
	return Ur.some(([t]) => t === e) ? e : "place";
}
function Kr(e = globalThis.localStorage) {
	try {
		return Gr(e?.getItem(Wr));
	} catch {
		return "place";
	}
}
function qr(e, t = globalThis.localStorage) {
	try {
		t?.setItem(Wr, e);
	} catch {}
}
var Jr = Object.freeze({
	chapter: 34,
	floor: 56
}), Yr = (e) => String(e).padStart(2, "0");
function Xr(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${Yr(t.getMonth() + 1)}-${Yr(t.getDate())}`;
}
function Zr(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? Xr(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : Xr(n);
}
function Qr(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function $r(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? Qr(e.day, n) : "" : t === "place" ? e.place : "";
}
function ei(e, t, n = /* @__PURE__ */ new Set(), r = Xr(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = $r(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function ti(e, t = Jr) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function ni(e, t, n, r, i = 8) {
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
function ri(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function ii(e, t, n, r = Xr(Date.now())) {
	let i = ei(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function ai(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function oi(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/host/input.ts
var si = "#send_textarea", ci = "#send_but";
function li(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function ui(e, t, n = document) {
	let r = n.querySelector(si);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(ci);
		return t ? (li(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return li(r, e), { ok: !0 };
}
function di(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var fi = [
	["look", "外观"],
	["play", "播放"],
	["stage", "演出"],
	["toolbar", "工具栏"],
	["draw", "出图"],
	["assets", "素材"],
	["modules", "模块"],
	["data", "其他"]
], Z = N({
	open: !1,
	tab: "look",
	closeReader: !1
}), pi = N(0), mi = N(0), hi = N(0), gi = N(0);
function _i(e = {}) {
	let t = Z.value;
	Z.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function vi() {
	let { closeReader: e } = Z.value;
	return Z.value = {
		...Z.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/ui/reader-store.ts
var yi = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function bi(e) {
	return !e || !yi.has(e.kind);
}
function xi(e) {
	return Ar({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => Gt(e),
			read: () => e.ctx().chatMetadata?.[mr],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[mr] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[mr] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function Si(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var Ci = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", wi = "已找回最接近的位置", Ti = "10/10";
function Ei(e, t, r = xi(e)) {
	let i = _t([]), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = (e) => a.get(e), c = N(-1), l = N(t.layout), u = N({
		width: 0,
		height: 0
	}), d = z(() => (gi.value, ae(t.reader.autoLog, u.value.width))), f = z(() => d.value ? "log" : l.value), p = () => (gi.value, t.reader.perTap), m = N(!0), h = Bn(), g = _t(/* @__PURE__ */ new Map()), _ = N(0), v = N(0), y = N(null), b = N(0), x = !1, S = null, C = z(() => c.value >= 0 ? i.value[c.value] ?? null : null), w = z(() => cr(i.value)), T = z(() => lr(i.value, c.value, s, -1, w.value)), E = z(() => new Set(i.value.filter((e) => e.isUser).map((e) => e.floor))), D = (e) => {
		let t = T.value;
		return t ? dr(w.value, t.floor, e, (e) => E.value.has(e)) : -1;
	}, ee = z(() => (T.value?.page ?? 0) <= 0), ne = z(() => !T.value || T.value.page >= T.value.total - 1), re = z(() => D(-1) >= 0), ie = z(() => D(1) >= 0);
	function oe() {
		if (!x) return;
		let t = lr(i.value, c.value, s, Wt(e), w.value);
		t && (r.note({
			...t,
			streaming: t.floor === Wt(e)
		}), v.value++);
	}
	function se() {
		x = !0;
	}
	let k = z(() => O(i.value, c.value)), ce = z(() => Ce(i.value, c.value) < 0), le = z(() => be(i.value, c.value) < 0), ue = z(() => i.value.slice(0, c.value + 1).filter((e) => e.event.kind !== "scene")), de = z(() => Qn(u.value.width, u.value.height)), pe = z(() => {
		let e = [];
		for (let t = 0; t <= c.value && t < i.value.length; t++) {
			let n = i.value[t]?.event;
			n && e.push(n);
		}
		return $n(e, de.value);
	}), me = z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= c.value && t < i.value.length; t++) {
			let n = i.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let r = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || r?.mood || "",
				outfit: n.outfit || r?.outfit || cn(n.character)
			});
		}
		return e;
	});
	function he(e) {
		if (!e) return null;
		let t = me.value.get(e);
		return h.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let ge = {
		url: null,
		timed: !1,
		scene: fe
	}, ve = z(() => {
		let e = h.background(k.value);
		return e.pending || (ge = {
			url: e.url,
			timed: e.timed,
			scene: k.value
		}), ge;
	}), ye = z(() => ve.value.url), xe = z(() => {
		mi.value;
		let e = ve.value;
		return te({
			settings: t.scene.grade,
			...e.scene,
			timedBackground: e.timed
		});
	});
	function Se(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: g.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function we(t) {
		let n = Se(t);
		if (!n) return null;
		_.value;
		let r = on(e, n);
		return {
			target: n,
			url: r ? tn(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: rn.get(qt(n)) ?? null
		};
	}
	async function Te(n) {
		let r = Se(n);
		if (r) try {
			await Qt(e, t, r, ir(i.value, n.index));
		} finally {
			_.value++;
		}
	}
	let Ee = _t(null);
	function De(e, t, n) {
		let r = i.value[e];
		Ee.value = {
			index: e,
			from: t,
			fresh: n && !!r && !Ct(r)
		};
	}
	function Oe(e, t = !1) {
		e < 0 || e >= i.value.length || (se(), y.value = null, F.value = -1, I.value = -1, De(e, c.value, t), c.value = e, m.value = Ce(i.value, e) < 0, oe());
	}
	function je() {
		return f.value === "log" ? Ae(i.value, c.value, p()) : Ce(i.value, c.value);
	}
	function Me() {
		let e = je();
		e >= 0 ? Oe(e, !0) : (se(), m.value = !0);
	}
	function Pe() {
		let e = f.value === "log" ? et(i.value, c.value, p()) : be(i.value, c.value);
		e >= 0 && Oe(e), m.value = !1;
	}
	function Fe() {
		let e = D(-1);
		e >= 0 && Oe(ur(w.value, e, "first"));
	}
	function Ie() {
		let e = D(1);
		e >= 0 && Oe(ur(w.value, e, "first"));
	}
	function Le() {
		let e = T.value;
		e && Oe(ur(w.value, e.floor, "first"));
	}
	function Re() {
		let e = T.value;
		e && Oe(ur(w.value, e.floor, "last"));
	}
	function ze() {
		Oe(Ne(i.value)), m.value = !0;
	}
	function Be() {
		let e = y.value;
		e && Oe(e.index);
	}
	function Ve() {
		y.value && (y.value = null, se(), oe());
	}
	function He(n) {
		l.value = n, t.layout = n, A(e);
	}
	async function Ue() {
		await h.load(zn(e));
		let t = await Ut(e), n = m.value ? null : lr(i.value, c.value, s, Wt(e), w.value), l = Gt(e), u = l !== S;
		g.value = new Map(t.map((e) => [e.index, e.swipeId]));
		let d = [...t].reverse().find((e) => !e.isSystem);
		wt.value = d ? {
			index: d.index,
			isUser: d.isUser
		} : null, Tt.value = Wt(e) >= 0 || di(), a = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), o = new Map(t.map((e) => [e.index, Zr(e.sendDate)])), _.value++;
		let f = t.filter((e) => !e.isSystem).map((e) => {
			let t = Kt(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = h.canonicalName(e.character));
			return t;
		}), p = _e(f);
		if (u) {
			S = l, Et.value = "", F.value = -1, x = !1, m.value = !0, r.open(l);
			let e = Vr(l);
			if (e && r.replace(e.seed), v.value++, b.value++, i.value = p, Ee.value = null, c.value = Ne(p), e) {
				let t = fr(p, e.pos, s, w.value);
				t.index >= 0 ? Oe(t.index) : se(), Je(Mr);
				return;
			}
			We();
		} else if (i.value = p, m.value || c.value >= p.length) {
			let e = c.value, t = Ne(p);
			t !== e && t >= 0 && De(t, e, !0), c.value = t, oe();
		} else if (n) {
			let e = fr(p, n, s, w.value);
			e.index >= 0 && e.index !== c.value && (Ee.value = null, c.value = e.index);
		}
	}
	function We() {
		y.value = null;
		let e = r.last(), t = fr(i.value, e, s, w.value), n = T.value?.floor ?? -1;
		t.index < 0 || n < 0 ? se() : t.floor >= n ? (Ee.value = null, c.value = t.index, m.value = Ce(i.value, t.index) < 0, se()) : y.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function Ge() {
		r.flush();
	}
	let Ke = N(null), qe = 0;
	function Je(e) {
		Ke.value = {
			id: ++qe,
			text: e
		};
	}
	let Ye = N("");
	function Xe(e = "floors") {
		Ye.value = e;
	}
	function Ze() {
		Ye.value = "";
	}
	function Qe(e) {
		e < 0 || (Ze(), Oe(e));
	}
	function $e() {
		let t = C.value;
		if (!t) return "";
		for (let n = c.value; n >= 0; n--) {
			let r = i.value[n];
			if (!r || r.floor !== t.floor) break;
			if (r.event.kind !== "image") continue;
			let a = Se(r), o = a ? on(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return h.backgroundRef(k.value);
	}
	function tt() {
		let t = T.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === Wt(e) ? "" : t.hash,
			thumb: $e(),
			place: k.value.location,
			swipe: g.value.get(t.floor) ?? null
		} : null;
	}
	let nt = z(() => (b.value, r.quick())), rt = z(() => (b.value, r.slots()));
	function it() {
		b.value++, v.value++;
	}
	function at() {
		let e = tt(), t = e ? r.quickSave(e) : null;
		return it(), Je(t?.ok ? `已快速存档：${Si(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function ot(e) {
		let t = tt();
		if (!t) return Je("存档失败：当前没有可存的位置"), null;
		let n = r.saveSlot(t, e);
		return it(), n.ok ? Je(e ? `已覆盖：${n.slot.name || Si(n.slot)}` : `已存档：${Si(n.slot)}`) : Je(n.reason === "full" ? `档位已满（${Ti}），请覆盖或删除旧档` : "存档失败"), n.ok ? n.slot : null;
	}
	function st(e, t) {
		let n = r.renameSlot(e, t);
		return it(), n;
	}
	function ct(e) {
		let t = r.removeSlot(e);
		return it(), t && Je("已删除存档"), t;
	}
	function lt(e) {
		if (!e) return Je("还没有快速存档"), !1;
		let t = fr(i.value, e, s, w.value);
		if (t.index < 0) return Je("当前聊天没有可演出的内容"), !1;
		Qe(t.index);
		let n = [];
		t.reason !== "exact" && n.push(wi);
		let r = g.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && r != null && r !== e.swipe && n.push(Ci), n.length && Je(n.join("；")), !0;
	}
	function ut() {
		return lt(r.quick());
	}
	let dt = N(!1);
	async function ft(t, n = !1) {
		dt.value = !0;
		try {
			let i = await Br(t, {
				host: e,
				data: () => r.data(),
				useCurrentSwipe: n
			});
			return i.ok && Ze(), i;
		} finally {
			dt.value = !1;
		}
	}
	function pt(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function mt(e) {
		return e ? e.startsWith("cg:") ? tn(e.slice(3)) : h.imageUrl(e).url : null;
	}
	let j = z(() => {
		let e = [], t = "", n = -1;
		for (let r of i.value) r.event.kind === "scene" ? r.event.location && (t = r.event.location) : r.event.kind !== "bgm" && r.floor !== n && (n = r.floor, e.push({
			floor: r.floor,
			isUser: r.isUser,
			place: t,
			day: o.get(r.floor) ?? ""
		}));
		return e;
	}), M = null, ht = /* @__PURE__ */ new Map();
	function P(e) {
		M !== i.value && (ht.clear(), M = i.value);
		let t = ht.get(e);
		if (t) return t;
		let n = w.value.get(e) ?? [], r = "", a = "";
		for (let e of n) {
			let t = Hr(i.value[e]);
			if (!r && t.label && (r = t.label), !a && t.text && (a = t.text), r && a) break;
		}
		let o = n.length ? i.value[n[0]] : void 0, s = {
			speaker: r || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return ht.set(e, s), s;
	}
	function gt(e) {
		return (w.value.get(e) ?? []).map((e, t) => {
			let n = i.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...Hr(n)
			};
		});
	}
	function vt(e) {
		return v.value, r.floorState(e);
	}
	function yt(e) {
		v.value;
		let t = (w.value.get(e) ?? []).findIndex((t, n) => !r.isPageRead(e, n));
		return t < 0 ? 0 : t;
	}
	let bt = z(() => (v.value, ai(j.value, r.far()?.floor ?? null, (e) => r.floorState(e))));
	function xt(e, t = 0) {
		let n = w.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function St(e) {
		let t = j.value, n = -1;
		if (e === "resume") n = y.value?.index ?? fr(i.value, r.last(), s, w.value).index;
		else if (e === "first") n = t.length ? xt(t[0].floor) : -1;
		else if (e === "latest") n = t.length ? xt(t[t.length - 1].floor) : -1;
		else {
			let e = bt.value;
			e != null && (n = xt(e, yt(e)));
		}
		return n < 0 ? !1 : (Qe(n), !0);
	}
	function Ct(e) {
		v.value;
		let t = w.value.get(e.floor), n = t ? t.indexOf(e.index) : -1;
		return n >= 0 && r.isPageRead(e.floor, n);
	}
	let wt = _t(null), Tt = N(!1), Et = N(""), F = N(-1), I = N(-1), Dt = z(() => {
		hi.value;
		let e = T.value;
		return e ? n(i.value, e.floor, a.get(e.floor), t.choices.bodyFallback) : null;
	});
	function Ot(e) {
		return `${e.floor}:${g.value.get(e.floor) ?? 0}:${e.options.join("")}`;
	}
	let kt = z(() => {
		let e = Dt.value, t = T.value, n = wt.value;
		return !e || !t || !n || !ke({
			floor: t.floor,
			atFloorEnd: ne.value,
			latestFloor: n.index,
			latestIsUser: n.isUser,
			generating: Tt.value
		}) || Et.value === Ot(e) || F.value === c.value ? null : e;
	});
	function At() {
		return kt.value ? (F.value = c.value, I.value = -1, !0) : !1;
	}
	function jt(e) {
		let t = kt.value;
		if (!t) return !1;
		let n = t.options.length;
		return I.value = I.value < 0 ? e > 0 ? 0 : n - 1 : (I.value + e + n) % n, !0;
	}
	function Mt(e) {
		let n = kt.value, r = n?.options[e];
		if (!n || r == null) return !1;
		let i = t.choices.clickAction, a = ui(r, i);
		return a.ok ? (Et.value = Ot(n), I.value = -1, i === "fill" && Je("已填入酒馆输入框"), !0) : (Je(`选项没有发出：${a.reason}`), !1);
	}
	return {
		steps: i,
		cursor: c,
		layout: f,
		chosenLayout: l,
		autoLog: d,
		stageSize: u,
		follow: m,
		arrival: Ee,
		current: C,
		scene: k,
		cast: pe,
		castCapacity: de,
		visibleHistory: ue,
		atEnd: ce,
		atStart: le,
		position: T,
		atFloorStart: ee,
		atFloorEnd: ne,
		hasPrevTurn: re,
		hasNextTurn: ie,
		assets: h,
		looks: me,
		spriteUrl: he,
		backgroundUrl: ye,
		grade: xe,
		cgView: we,
		generateCgAt: Te,
		go: Oe,
		next: Me,
		nextTarget: je,
		prev: Pe,
		prevTurn: Fe,
		nextTurn: Ie,
		firstPage: Le,
		lastPage: Re,
		jumpToEnd: ze,
		setLayout: He,
		refresh: Ue,
		progress: r,
		readVersion: v,
		resumeOffer: y,
		acceptResume: Be,
		dismissResume: Ve,
		flushProgress: Ge,
		isStepRead: Ct,
		notice: Ke,
		notify: Je,
		indexTab: Ye,
		openIndex: Xe,
		closeIndex: Ze,
		jumpTo: Qe,
		quickSlot: nt,
		saveSlots: rt,
		saveInput: tt,
		indexFloors: j,
		floorSummary: P,
		recallLines: gt,
		floorState: vt,
		farUnreadFloor: bt,
		floorStart: xt,
		indexJump: St,
		pagesByFloor: w,
		quickSave: at,
		quickLoad: ut,
		saveToSlot: ot,
		renameSlot: st,
		removeSlot: ct,
		loadSlot: lt,
		thumbUrl: mt,
		rewind: ft,
		rewinding: dt,
		floorRewindTarget: pt,
		latestFloor: wt,
		generating: Tt,
		choiceSet: Dt,
		choices: kt,
		choiceFocus: I,
		collapseChoices: At,
		moveChoiceFocus: jt,
		choose: Mt
	};
}
// src/reading/playback.ts
var Di = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Oi = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), ki = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ai = Object.freeze({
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
}), ji = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), Mi = "stgal.playback";
function Ni() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var Pi = (e, t) => e.some(([e]) => e === t);
function Fi(e) {
	let t = e && typeof e == "object" ? e : {}, n = Ni();
	return {
		typeSpeed: Pi(Di, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: Pi(ki, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: Pi(ji, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function Ii(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(Mi);
		return Fi(t ? JSON.parse(t) : null);
	} catch {
		return Ni();
	}
}
var Li = N(Ii());
function Ri(e, t = globalThis.localStorage) {
	let n = Fi({
		...Li.value,
		...e
	});
	Li.value = n;
	try {
		t?.setItem(Mi, JSON.stringify(n));
	} catch {}
	return n;
}
function zi(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function Bi(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function Vi(e, t) {
	let n = Ai[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function Hi(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function Ui(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/playback.ts
var Wi = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), Gi = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function Ki(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? Gi, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = N(null), s = null, c = 0, l = 0;
	function u() {
		s != null && i.clear(s), s = null;
	}
	function d() {
		return zi(t.current.value?.event);
	}
	function f() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = Bi(d()), r = Hi(i.now() - c, l, n);
		r >= n ? o.value = null : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(f, Math.max(16, l)));
	}
	function p() {
		u(), o.value = null;
		let e = t.current.value;
		l = Oi[Li.value.typeSpeed], e && l > 0 && !v.value && !a() && (Bi(zi(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, s = i.set(f, Math.max(16, l))));
	}
	function m() {
		return o.value ? (u(), o.value = null, !0) : !1;
	}
	function h(e) {
		let t = zi(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : Ui(t, n.shown);
	}
	let g = z(() => o.value !== null && o.value.index === t.cursor.value), _ = N(!1), v = N(""), y = N(""), b = null, x = null, S = -1;
	function C() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? Wt(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function w(e) {
		b != null && i.clear(b), b = i.set(E, e);
	}
	function T() {
		b != null && i.clear(b), b = null, x = null, y.value = "";
	}
	function E() {
		if (b = null, v.value) return ee();
		if (_.value) return D();
	}
	function D() {
		let e = C();
		if (y.value = e, e || g.value) return x = null, w(e ? 200 : 60);
		let n = i.now();
		x ??= n;
		let r = Vi(Li.value.autoSpeed, Bi(d())) - (n - x);
		if (r > 0) return w(Math.min(200, r));
		x = null, t.next(), w(60);
	}
	function ee() {
		let e = C();
		if (e) {
			let n = v.value;
			O(), e === "end" || e === "generating" ? t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读") : e === "choice" && t.notify("已停在选项处");
			return;
		}
		let n = t.steps.value, r = t.nextTarget();
		if (r < 0) {
			O();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (S = r, t.next(), a && v.value === "read") {
			O();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else w(45);
	}
	function te() {
		_.value ? (_.value = !1, T()) : (O(), _.value = !0, x = null, w(0));
	}
	function ne(t) {
		e.hold?.release(), _.value = !1, T(), m(), v.value = t, w(0);
	}
	function O() {
		v.value && (v.value = "", T(), _.value && w(0));
	}
	function re(e = Li.value.skipMode) {
		v.value === e ? O() : ne(e);
	}
	function ie() {
		v.value ? O() : e.hold?.release() || m() || t.next();
	}
	let ae = U(() => t.cursor.value, (e) => {
		x = null, v.value && e !== S && O(), p();
	}, { flush: "sync" }), oe = U(() => Li.value.typeSpeed, (e) => {
		Oi[e] <= 0 && m();
	});
	function se() {
		ae(), oe(), u(), T(), _.value = !1, v.value = "";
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
		toggleAuto: te,
		toggleSkip: re,
		startSkip: ne,
		stopSkip: O,
		advance: ie,
		dispose: se
	};
}
// src/ui/shortcuts.ts
var qi = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), Ji = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), Yi = Object.freeze([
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
		label: "纵向阅读 开 / 关"
	},
	{
		action: "fullscreen",
		keys: ["Shift+Enter"],
		label: "全屏 进入 / 退出（Esc 也能退出）"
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
		action: "choice",
		keys: qi,
		keysLabel: "1–9",
		label: "选第 N 个选项（有选项时）"
	},
	{
		action: "choice-prev",
		keys: ["ArrowUp"],
		label: "上一个选项（回车选定）"
	},
	{
		action: "choice-next",
		keys: ["ArrowDown"],
		label: "下一个选项（回车选定）"
	},
	{
		action: "close",
		keys: ["Escape"],
		label: "收起选项 / 关闭浮层；都没有时退出演出"
	}
]), Xi = new Map(Yi.flatMap((e) => e.keys.map((t) => [t, e.action]))), Zi = {
	ArrowLeft: "←",
	ArrowRight: "→",
	ArrowUp: "↑",
	ArrowDown: "↓",
	Space: "空格",
	Enter: "回车",
	BracketLeft: "[",
	BracketRight: "]",
	Escape: "Esc"
};
function Qi(e) {
	return e.split("+").map((e) => Zi[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function $i(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function ea(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if ($i(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = Xi.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var Q = Object.freeze({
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
}), ta = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), na = (e) => () => e, $ = (e) => () => e, ra = [
	{
		id: "first-turn",
		title: na("目录（续读、跳到某楼、回想、存档）"),
		icon: $(Q.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: na("上一轮"),
		icon: $(Q.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: na("第一页"),
		icon: $(Q.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: na("上一页"),
		icon: $(Q.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: na("下一页"),
		icon: $(Q.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: na("最后一页"),
		icon: $(Q.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: na("下一轮"),
		icon: $(Q.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? Q.stop : Q.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Li.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: $(ta.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: na("快速存档"),
		icon: $(Q.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: $(Q.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: na("CG 图库"),
		icon: $(ta.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? ta.hideOn : Q.hide,
		available: ({ hasDialog: e }) => e.value,
		pressed: ({ dialogHidden: e }) => e.value,
		run: ({ dialogHidden: e }) => {
			e.value = !e.value;
		}
	},
	{
		id: "layout",
		kind: "layout",
		title: ({ store: e }) => e.autoLog.value ? "演出布局（窄屏自动纵向中，窗口变宽后回到所选布局）" : "演出布局",
		icon: na(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? ta.fullscreenExit : ta.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: na("对话框皮肤"),
		icon: $(ta.skin)
	},
	{
		id: "profile",
		title: na("人物资料"),
		icon: $(ta.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "settings",
		title: na("设置"),
		icon: $(Q.settings),
		pressed: () => Z.value.open,
		run: () => Z.value.open ? void vi() : _i()
	}
];
for (let e of ra) if (!Se.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var ia = new Map(ra.map((e) => [e.id, e]));
function aa(e, t) {
	let n = ia.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var oa = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function sa(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ca(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${sa(n)}</option>`;
	return t(je, "跟随皮肤") + Ue.map((e) => t(e.key, e.label)).join("");
}
function la(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${Pe.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${sa(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${sa(we(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${ca(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${ca(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${sa(t.customCss)}</textarea>
        </details>
    `;
}
function ua(e, t, n) {
	t.theme = ve({
		...t.theme,
		...n
	}), pe(t.theme), A(e);
}
function da(e, t, n) {
	let r = (e) => ua(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", we(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var fa = [
	"id",
	"aria-label",
	"data-act"
], pa = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], ma = [
	"id",
	"title",
	"data-act"
], ha = ["innerHTML"], ga = ["aria-label", "value"], _a = ["value", "title"], va = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], ya = /* @__PURE__ */ G({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = z(() => ia.get(t.id)), r = z(() => n.value.title(t.ctx)), i = z(() => n.value.pressed?.(t.ctx)), a = z(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
				label: "纵向",
				title: "纵向阅读：一列读下来，点旧行跳回"
			}
		];
		function s(e) {
			let { host: n, settings: r } = t.ctx;
			ua(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (Y(), W("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: M(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(Y(), W(q, null, L(o, (t) => K("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: a.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, P(t.label), 9, pa)), 64))], 10, fa)) : n.value.kind === "skin" ? (Y(), W("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: M(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [K("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, ha), K("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: j(tt),
			onChange: s,
			onKeydown: c[0] ||= I(() => {}, ["stop"])
		}, [(Y(!0), W(q, null, L(j(Pe), (e) => (Y(), W("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, P(e.name), 9, _a))), 128))], 40, ga)], 10, ma)) : (Y(), W("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: M(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, va));
	}
}), ba = ["data-stgal-cg-slot", "data-stgal-cg-state"], xa = ["src", "title"], Sa = {
	key: 1,
	class: "stgal-cg-status"
}, Ca = /* @__PURE__ */ G({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = N(""), r = z(() => t.store.cgView(t.step)), i = z(() => {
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
		return (t, n) => (Y(), W("div", {
			class: M(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (Y(), W("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, xa)) : V("", !0), i.value === "done" ? e.variant === "stage" ? (Y(), W("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: I(o, ["stop"])
		}, "↻")) : V("", !0) : (Y(), W("div", Sa, [K("span", null, P(a.value), 1), i.value === "empty" || i.value === "error" ? (Y(), W("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: I(o, ["stop"])
		}, P(i.value === "error" ? "重试" : "生成插图"), 1)) : V("", !0)]))], 10, ba));
	}
}), wa = ["data-stgal-item"], Ta = { class: "stgal-item-icon" }, Ea = ["src"], Da = { key: 1 }, Oa = { class: "stgal-item-info" }, ka = { class: "stgal-item-title" }, Aa = { key: 0 }, ja = {
	key: 0,
	class: "stgal-item-note"
}, Ma = ["disabled"], Na = {
	key: 2,
	class: "stgal-item-error"
}, Pa = /* @__PURE__ */ G({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = N(!1), r = N(""), i = z(() => (dn.value, fn.value?.url(t.item.name) ?? null)), a = z(() => !!fn.value && !dn.value[t.item.name]);
		async function o() {
			if (fn.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await fn.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (Y(), W("div", {
			class: M(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [K("div", Ta, [i.value ? (Y(), W("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Ea)) : (Y(), W("span", Da, "🎁"))]), K("div", Oa, [
			K("div", ka, [
				s[0] ||= H("获得 ", -1),
				K("b", null, P(e.item.name), 1),
				s[1] ||= H(),
				e.item.count > 1 ? (Y(), W("span", Aa, "×" + P(e.item.count), 1)) : V("", !0)
			]),
			e.item.note ? (Y(), W("div", ja, P(e.item.note), 1)) : V("", !0),
			a.value ? (Y(), W("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: I(o, ["stop"])
			}, P(n.value ? "正在画…" : "画物品图"), 9, Ma)) : V("", !0),
			r.value ? (Y(), W("div", Na, "出图失败：" + P(r.value), 1)) : V("", !0)
		])], 10, wa));
	}
}), Fa = ["data-stgal-challenge", "data-phase"], Ia = { class: "stgal-challenge-info" }, La = { class: "stgal-challenge-title" }, Ra = { class: "stgal-challenge-meta" }, za = { key: 0 }, Ba = { key: 1 }, Va = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Ha = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Ua = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Wa = /* @__PURE__ */ G({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (pn.value, mn.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			mn.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (Y(), W("div", {
			class: M(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "⚔", -1), K("div", Ia, [
			K("div", La, [r[0] ||= H("挑战 ", -1), K("b", null, P(e.challenge.event), 1)]),
			K("div", Ra, [e.challenge.domain ? (Y(), W("span", za, P(e.challenge.domain), 1)) : V("", !0), e.challenge.difficulty ? (Y(), W("span", Ba, "难度：" + P(e.challenge.difficulty), 1)) : V("", !0)]),
			n.value?.phase === "settled" ? (Y(), W("div", Va, "结果：" + P(n.value.outcome), 1)) : n.value?.phase === "pending" ? (Y(), W("div", Ha, "已打完（" + P(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (Y(), W("div", Ua, "扩展更新后这局无法继续，只能重打")) : V("", !0),
			i.value ? (Y(), W("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: I(a, ["stop"])
			}, P(i.value), 1)) : V("", !0)
		])], 10, Fa));
	}
}), Ga = ["data-phase"], Ka = { class: "stgal-challenge-info" }, qa = { class: "stgal-challenge-meta" }, Ja = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Ya = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Xa = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Za = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Qa = /* @__PURE__ */ G({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (hn.value, gn.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = z(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			gn.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (Y(), W("div", {
			class: M(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "🀄", -1), K("div", Ka, [
			r[0] ||= K("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			K("div", qa, [K("span", null, "对手：" + P(a.value), 1)]),
			n.value?.phase === "settled" ? (Y(), W("div", Ja, "结果：" + P(n.value.note), 1)) : n.value?.phase === "pending" ? (Y(), W("div", Ya, "已打完（" + P(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (Y(), W("div", Xa, P(n.value.note), 1)) : n.value?.phase === "stale" ? (Y(), W("div", Za, "扩展更新后这局无法继续，只能重开")) : V("", !0),
			i.value ? (Y(), W("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: I(o, ["stop"])
			}, P(i.value), 1)) : V("", !0)
		])], 10, Ga));
	}
});
// src/modules/live2d/frame.ts
function $a(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + eo.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function eo(e) {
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
var to = ["srcdoc", "data-stgal-live2d-ready"], no = 45e3, ro = /* @__PURE__ */ G({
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
		let n = e, r = t, i = N(null), a = N(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = $a(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return It(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), no), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), U(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), Vt(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (Y(), W("iframe", {
			ref_key: "frame",
			ref: i,
			class: M(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: j(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, to));
	}
});
// src/skins/slice-scale.ts
function io(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function ao(e) {
	let t = () => io(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/sprite-stage.ts
var oo = "cubic-bezier(.2,.7,.3,1)", so = 180, co = 1500;
function lo() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
var uo = ht(/* @__PURE__ */ new Map()), fo = /* @__PURE__ */ new Set();
async function po(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, co))]), !t.naturalWidth || !t.naturalHeight) return null;
	let n = Math.max(1, Math.round(t.naturalHeight * 48 / t.naturalWidth)), r = document.createElement("canvas");
	r.width = 48, r.height = n;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) return null;
	i.drawImage(t, 0, 0, 48, n);
	try {
		return de(i.getImageData(0, 0, 48, n).data, 48, n);
	} catch {
		return null;
	}
}
function mo(e) {
	!e || uo.has(e) || fo.has(e) || (fo.add(e), po(e).then((t) => {
		uo.set(e, Me(t));
	}).finally(() => fo.delete(e)));
}
function ho(e, t) {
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
function go(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, o = z(() => (mi.value, n.sprite)), s = () => !!r.skip.value || lo(), c = z(() => t.current.value?.event ?? null), l = z(() => {
		let e = c.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), u = z(() => zi(c.value ?? void 0)), d = z(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), f = z(() => {
		let e = t.cast.value, n = tr(a, e.length);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: nr(n[t])
		}));
	});
	function p(e) {
		return f.value.find((t) => t.actor === e)?.x ?? null;
	}
	function m(e) {
		return Fe(e, l.value, u.value, t.assets.aliasesOf(e));
	}
	let h = z(() => {
		let e = o.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function g(e) {
		if (!e) return {};
		let n = p(e), r = d.value, i = r ? p(r) : null, a = m(e), s = De(e), c = o.value.plantFeet ? t.spriteUrl(e) : null, l = c ? uo.get(c) ?? 0 : 0;
		return {
			"--stgal-seat-x": String(n ?? 50),
			"z-index": a === "speaker" ? "3" : a === "called" ? "2" : "1",
			"--igs-sprite-dim": ee(a, t.grade.value),
			"--igs-sprite-lean": `${n != null && e !== r ? nt(n, i) : 0}deg`,
			"--igs-cast-breathe": `${s.period}s`,
			"--igs-cast-breathe-delay": `${s.delay}s`,
			"--igs-sprite-feet": String(l)
		};
	}
	function _(e) {
		let t = f.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	U(() => o.value.plantFeet ? t.cast.value.map((e) => t.spriteUrl(e)) : [], (e) => e.forEach(mo), { immediate: !0 });
	function v(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function b(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!o.value.motion.enterExit || s() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = Xe(r), a = Ve(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: oo,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: oo,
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
	U(() => ({
		cursor: t.cursor.value,
		cast: t.cast.value
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		w();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = c.value, a = l.value;
		if (!a || !i || s()) return;
		let u = !n.cast.includes(a), d = ye({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: u
		}, o.value);
		if (!d) return;
		await B();
		let f = v(a);
		if (!f || f.hasAttribute("data-stgal-live2d")) return;
		let p = f.querySelector(".stgal-sprite-img") ?? f, m = d.type === "action" ? y[d.kind] : ne, h = ho(p, m);
		d.type === "action" && f.setAttribute("data-igs-sprite-action", d.kind), h && (C.push(h), h.onfinish = () => {
			m.fill || f.removeAttribute("data-igs-sprite-action");
		});
	}), U(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), U(() => t.cast.value.map((e) => ({
		actor: e,
		url: t.spriteUrl(e)
	})), async (e, t) => {
		if (!o.value.motion.emotionFade || s()) return;
		let n = [];
		for (let r of e) {
			let e = t.find((e) => e.actor === r.actor);
			e && r.url && e.url && r.url !== e.url && n.push({
				actor: r.actor,
				oldUrl: e.url
			});
		}
		if (n.length) {
			await B();
			for (let e of n) {
				let t = v(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: so,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	});
	let T = /* @__PURE__ */ new Map();
	function E() {
		for (let e of [...T.values()]) try {
			e.cancel();
		} catch {}
		T.clear();
	}
	return U(() => f.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!o.value.motion.enterExit || s()) {
			E();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of f.value) {
			let n = v(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await B();
			for (let [t, n] of e) {
				let e = v(t);
				if (!e || typeof e.animate != "function") continue;
				T.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: oo,
						composite: "add"
					});
					e.setAttribute("data-stgal-moving", ""), T.set(t, n);
					let i = () => {
						T.get(t) === n && (T.delete(t), e.removeAttribute("data-stgal-moving"));
					};
					n.onfinish = i, n.oncancel = i;
				} catch {}
			}
		}
	}), U(() => r.skip.value, (e) => {
		e && E();
	}), Vt(() => {
		w(), E();
	}), {
		sprite: o,
		seats: f,
		rootAttrs: h,
		spriteStyle: g,
		seatAttrs: _,
		tierOf: m,
		onEnter: x,
		onLeave: S
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var _o = ["data-stgal-grade"], vo = ["data-stgal-transition", "data-stgal-grade"], yo = ["data-stgal-grade"], bo = 1500, xo = /* @__PURE__ */ G({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = Bt(oa).ctx, r = z(() => (mi.value, n.settings.scene)), i = _t({
			url: t.store.backgroundUrl.value,
			ghost: null,
			token: 0
		}), a = t.store.scene.value.location;
		U(() => [
			t.store.backgroundUrl.value,
			t.store.scene.value.location,
			t.store.grade.value
		], ([e, t], o) => {
			if (e === i.value.url) return;
			let s = !!t && t === a;
			a = t;
			let c = !!n.playback.skip.value || lo(), l = E({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			i.value = b(i.value, e, l, o?.[2] ?? null), i.value.ghost && p(i.value.ghost.token, e);
		});
		let o = z(() => r.value.grade.enabled), s = (e) => ({
			"data-stgal-grade": o.value ? e?.key ?? "" : void 0,
			style: f(e)
		}), c = N(null), u = N(null);
		function d(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, bo))]);
		}
		async function p(e, t) {
			await B(), await d(t);
			let n = i.value.ghost, r = c.value;
			if (!n || n.token !== e || !r) return;
			let a = [];
			for (let e of l(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? u.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					a.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(a.map((e) => e.finished)).catch(() => null), i.value = dt(i.value, e);
		}
		let m = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (Y(), W(q, null, [K("div", {
			class: M(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [i.value.url ? (Y(), W("div", {
			key: 0,
			class: M(["stgal-bg-img", `stgal-${e.variant}-bg`]),
			"data-stgal-grade": s(e.store.grade.value)["data-stgal-grade"],
			style: gt({
				backgroundImage: m(i.value.url),
				...s(e.store.grade.value).style
			})
		}, null, 14, _o)) : V("", !0), i.value.ghost ? (Y(), W("div", {
			key: i.value.ghost.token,
			ref_key: "ghostEl",
			ref: c,
			class: M(["stgal-bg-ghost", [`stgal-${e.variant}-bg`, { "stgal-bg-img": i.value.ghost.choice.effect !== "blinds" }]]),
			"data-stgal-transition": i.value.ghost.choice.effect,
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: gt({
				...i.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: m(i.value.ghost.url) },
				...s(i.value.ghost.grade).style
			})
		}, [i.value.ghost.choice.effect === "blinds" ? (Y(!0), W(q, { key: 0 }, L(j(8), (e) => (Y(), W("div", {
			key: e,
			class: "stgal-bg-stripe stgal-bg-img",
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: gt({
				backgroundImage: m(i.value.ghost.url),
				clipPath: j(T)(e - 1)
			})
		}, null, 12, yo))), 128)) : V("", !0)], 14, vo)) : V("", !0)], 2), i.value.ghost?.choice.effect === "black" ? (Y(), W("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: u,
			class: M(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : V("", !0)], 64));
	}
}), So = {
	key: 0,
	class: "stgal-adv-scene"
}, Co = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], wo = ["src", "alt"], To = { key: 2 }, Eo = {
	key: 5,
	class: "igs-dialog-layer"
}, Do = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Oo = {
	key: 0,
	class: "igs-speaker"
}, ko = ["data-igs-wait", "data-igs-typewriter"], Ao = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, jo = ["data-igs-align"], Mo = /* @__PURE__ */ G({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Bt(oa), r = n.ctx.dialogHidden, i = z(() => n.placement.value.dialog), a = z(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = N(null), c = go({
			store: t.store,
			settings: n.ctx.settings,
			playback: o,
			root: s,
			layout: "adv"
		}), l = c.seats;
		function u() {
			r.value ? r.value = !1 : o.advance();
		}
		let d = z(() => t.store.current.value), f = z(() => t.store.scene.value), p = z(() => {
			let e = d.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), m = z(() => o.typedParts(d.value)), h = z(() => o.isTyping.value), g = z(() => tt.value), _ = N(null);
		U([_, g], ([e], t, n) => {
			let r = s.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = ao(e), a = () => {
				let t = s.value;
				if (!t || !r) return;
				let n = parseFloat(getComputedStyle(e).getPropertyValue("--igs-skin-plate-rise")) || 0;
				r.style.setProperty("--stgal-dialog-clear", `${Math.max(0, Math.round(t.clientHeight - e.offsetTop + n))}px`);
			}, o = typeof ResizeObserver == "function" ? new ResizeObserver(a) : null;
			o?.observe(e), s.value && o?.observe(s.value), a(), n(() => {
				i.stop(), o?.disconnect();
			});
		}, { flush: "post" });
		function v() {
			let e = f.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let y = N(/* @__PURE__ */ new Set()), b = N(null), x = z(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (b.value = e.character), b.value;
		});
		function S(e) {
			let n = _n.value;
			if (!n || !e || e !== x.value || y.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function C(e, t) {
			y.value = /* @__PURE__ */ new Set([...y.value, e]), _n.value?.markFailed(e, t);
		}
		return (t, o) => (Y(), W("div", Ht({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, j(c).rootAttrs.value, { onClick: u }), [
			Rt(xo, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			v() ? (Y(), W("div", So, P(v()), 1)) : V("", !0),
			Rt(Dt, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": j(l).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: j(c).onEnter,
				onLeave: j(c).onLeave
			}, {
				default: Ft(() => [(Y(!0), W(q, null, L(j(l), ({ actor: t }) => (Y(), W("div", Ht({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": p.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, j(c).seatAttrs(t), {
					"data-igs-tier": j(c).tierOf(t),
					"data-stgal-live2d": S(t) ? "" : void 0,
					style: j(c).spriteStyle(t)
				}), [S(t) ? (Y(), J(ro, {
					key: S(t).binding.modelId,
					binding: S(t).binding,
					action: S(t).action,
					runtime: S(t).provider.runtime(),
					load: S(t).provider.load,
					onFail: (e) => C(t, e)
				}, null, 8, [
					"binding",
					"action",
					"runtime",
					"load",
					"onFail"
				])) : e.store.spriteUrl(t) ? (Y(), W("img", {
					key: 1,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, wo)) : (Y(), W("span", To, P(t), 1))], 16, Co))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			d.value?.event.kind === "image" ? (Y(), J(Ca, {
				key: 1,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (Y(), J(Pa, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (Y(), J(Wa, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (Y(), J(Qa, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : V("", !0),
			j(bi)(d.value?.event) && !j(r) ? (Y(), W("div", Eo, [o[2] ||= K("div", { class: "igs-dialog-gradient-veil" }, null, -1), K("div", {
				ref_key: "dialogEl",
				ref: _,
				class: "igs-dialog",
				"data-igs-dialog-skin": g.value,
				"data-igs-has-speaker": p.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				p.value ? (Y(), W("div", Oo, P(p.value), 1)) : V("", !0),
				K("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": h.value ? "running" : "complete"
				}, [H(P(m.value[0]), 1), m.value[1] ? (Y(), W("span", Ao, P(m.value[1]), 1)) : V("", !0)], 8, ko),
				o[1] ||= K("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (Y(), W("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= I(() => {}, ["stop"])
				}, [(Y(!0), W(q, null, L(i.value, (e) => (Y(), J(ya, {
					id: e.id,
					key: e.id,
					ctx: j(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, jo)) : V("", !0)
			], 8, Do)])) : V("", !0)
		], 16));
	}
}), No = ["data-stgal-actor", "data-igs-tier"], Po = ["src", "alt"], Fo = { key: 1 }, Io = ["data-stgal-veil"], Lo = {
	key: 0,
	class: "stgal-nvl-name"
}, Ro = ["data-igs-typewriter"], zo = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Bo = /* @__PURE__ */ G({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Bt(oa).ctx, r = n.playback, i = N(null), a = go({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = z(() => t.store.visibleHistory.value), c = z(() => t.store.current.value), l = z(() => {
			let e = c.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), u = N(null);
		U(() => t.store.cursor.value, async () => {
			await B(), u.value?.scrollTo({ top: u.value.scrollHeight });
		});
		function d(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function f(e) {
			return r.typedParts(e);
		}
		return (t, n) => (Y(), W("div", Ht({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, j(a).rootAttrs.value, { onClick: n[0] ||= (e) => j(r).advance() }), [
			Rt(xo, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			Rt(Dt, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": j(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: j(a).onEnter,
				onLeave: j(a).onLeave
			}, {
				default: Ft(() => [(Y(!0), W(q, null, L(j(o), ({ actor: t }) => (Y(), W("div", Ht({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": l.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, j(a).seatAttrs(t), {
					"data-igs-tier": j(a).tierOf(t),
					style: j(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (Y(), W("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Po)) : (Y(), W("span", Fo, P(t), 1))], 16, No))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			K("div", {
				ref_key: "streamRef",
				ref: u,
				class: "stgal-nvl-stream",
				"data-stgal-veil": j(o).length > 2 ? "" : void 0
			}, [(Y(!0), W(q, null, L(s.value, (t) => (Y(), W("div", {
				key: t.index,
				class: M(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [d(t) ? (Y(), W("span", Lo, P(d(t)), 1)) : V("", !0), t.event.kind === "image" ? (Y(), J(Ca, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (Y(), J(Pa, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (Y(), J(Wa, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (Y(), J(Qa, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Y(), W("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? j(r).isTyping.value ? "running" : "complete" : void 0
			}, [H(P(f(t)[0]), 1), f(t)[1] ? (Y(), W("span", zo, P(f(t)[1]), 1)) : V("", !0)], 8, Ro))], 2))), 128))], 8, Io)
		], 16));
	}
}), Vo = { class: "stgal-log-list" }, Ho = {
	key: 0,
	class: "stgal-log-scene"
}, Uo = [
	"data-read",
	"data-stgal-step",
	"onClick"
], Wo = { class: "stgal-log-body" }, Go = ["data-igs-typewriter"], Ko = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, qo = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, Jo = /* @__PURE__ */ G({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Bt(oa).ctx, r = n.playback, i = z(() => Je(t.store.steps.value, t.store.cursor.value, t.store.isStepRead)), a = z(() => (gi.value, ze(t.store.steps.value, t.store.cursor.value, n.settings.reader.perTap))), o = (e) => e.step.index >= a.value && e.step.index <= t.store.cursor.value;
		function s(e) {
			let t = e.step.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let n = s(e), r = t.store.spriteUrl(n);
			return r ? {
				backgroundImage: `url("${r.replace(/"/g, "%22")}")`,
				"--stgal-log-hue": le(n)
			} : { "--stgal-log-hue": le(n) };
		}
		function l(e) {
			return r.typedParts(e.step);
		}
		function u(e, n) {
			o(e) || e.step.index === t.store.cursor.value || (n.stopPropagation(), t.store.go(e.step.index));
		}
		let d = N(null);
		return U(() => [t.store.cursor.value, i.value.length], async () => {
			await B();
			let e = d.value;
			if (!e) return;
			let n = e.querySelector(".stgal-log-row-current"), r = i.value[i.value.length - 1];
			if (!n || r?.step.index === t.store.cursor.value) {
				e.scrollTop = e.scrollHeight;
				return;
			}
			let a = e.getBoundingClientRect(), o = n.getBoundingClientRect();
			e.scrollTop += o.top - a.top - (a.height - o.height) / 2;
		}, {
			immediate: !0,
			flush: "post"
		}), (t, n) => (Y(), W("div", {
			class: "stgal-log",
			onClick: n[0] ||= (e) => j(r).advance()
		}, [
			Rt(xo, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[1] ||= K("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			K("div", {
				ref_key: "scrollEl",
				ref: d,
				class: "stgal-log-scroll"
			}, [K("div", Vo, [(Y(!0), W(q, null, L(i.value, (t) => (Y(), W(q, { key: t.step.index }, [t.scene ? (Y(), W("div", Ho, P(t.scene), 1)) : V("", !0), K("div", {
				class: M(["stgal-log-row", {
					"stgal-log-row-current": t.step.index === e.store.cursor.value,
					"stgal-log-row-new": o(t),
					"stgal-log-row-cont": t.cont,
					"stgal-log-row-narration": t.step.event.kind === "narration",
					"stgal-log-row-thought": t.step.event.kind === "thought",
					"stgal-log-row-user": t.step.isUser,
					"stgal-log-row-unread": !e.store.isStepRead(t.step)
				}]),
				"data-read": e.store.isStepRead(t.step) ? "1" : "0",
				"data-stgal-step": t.step.index,
				onClick: (e) => u(t, e)
			}, [s(t) && !t.cont ? (Y(), W("span", {
				key: 0,
				class: M(["stgal-log-av", { "stgal-log-av-letter": !e.store.spriteUrl(s(t)) }]),
				style: gt(c(t)),
				"aria-hidden": "true"
			}, P(e.store.spriteUrl(s(t)) ? "" : s(t).slice(0, 1)), 7)) : V("", !0), K("div", Wo, [s(t) && !t.cont ? (Y(), W("span", {
				key: 0,
				class: "stgal-log-name",
				style: gt({ "--stgal-log-hue": j(le)(s(t)) })
			}, P(s(t)), 5)) : V("", !0), t.step.event.kind === "image" ? (Y(), J(Ca, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (Y(), J(Pa, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (Y(), J(Wa, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (Y(), J(Qa, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Y(), W("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? j(r).isTyping.value ? "running" : "complete" : void 0
			}, [H(P(l(t)[0]), 1), l(t)[1] ? (Y(), W("span", Ko, P(l(t)[1]), 1)) : V("", !0)], 8, Go))])], 10, Uo)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (Y(), W("div", qo, "生成中…")) : V("", !0)])], 512)
		]));
	}
});
// src/ui/playback-panel.ts
function Yo(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function Xo() {
	let e = Li.value, t = Yi.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(Qi).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${Yo("typeSpeed", "打字速度", Di, e.typeSpeed)}
        ${Yo("autoSpeed", "自动播放速度", ki, e.autoSpeed)}
        ${Yo("skipMode", "跳过", ji, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function Zo(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Ri({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
function Qo(e) {
	let t = e.choices, n = o.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`;
	return `
        <b>选项</b>
        <label class="checkbox_label"><input type="checkbox" data-stgal-choice="bodyFallback" ${t.bodyFallback ? "checked" : ""}><span>没有选项标签时，识别正文末尾的选项列表</span></label>
        <div class="stgal-settings-row">
            <span>点击选项后</span>
            <select class="text_pole" data-stgal-choice="clickAction">${r("send", "填入输入框并发送")}${r("fill", "只填入输入框（自己改了再发）")}</select>
        </div>
        <div class="stgal-settings-row">
            <span>选项字号</span>
            <select class="text_pole" data-stgal-choice="fontSize">${n}</select>
        </div>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。</small>
    `;
}
function $o(e, t, n) {
	t.choices = Oe({
		...t.choices,
		...n
	}), A(e), hi.value++;
}
function es(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" ? $o(t, n, { bodyFallback: r.checked }) : i === "clickAction" ? $o(t, n, { clickAction: r.value }) : i === "fontSize" && $o(t, n, { fontSize: Number(r.value) });
	});
}
// src/ui/stage-panel.ts
var ts = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function ns(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function rs(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function is(e, t = !0) {
	let n = u(e.sprite, e.scene);
	return [...$e, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${Re[e]}</option>`).join("");
}
function as(e) {
	let t = e.transition, n = [["off", "关"], ...g.map((e) => [e, v[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join(""), r = c.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${d[e]}</option>`).join(""), i = e.grade, a = p.map((e) => `<option value="${e}" ${i.strength === e ? "selected" : ""}>${Ge[e]}</option>`).join("");
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="scene">
            <b>转场与标题卡</b>
            <div class="stgal-settings-row">
                <span>背景转场</span>
                <select class="text_pole" data-stgal-scene="effect">${n}</select>
            </div>
            <div class="stgal-settings-row">
                <span>转场速度</span>
                <select class="text_pole" data-stgal-scene="speed">${r}</select>
            </div>
            ${rs("data-stgal-scene=\"titleCard\"", "过场标题卡（换地点或时间时报幕，点击或推进可提前收起）", e.titleCard)}
            <small class="stgal-settings-hint">同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${rs("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${rs("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function os(t) {
	let n = t.sprite, r = e.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${ge[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${ns(n.actions.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${is(t)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${ts.map(([e, t]) => rs(`data-stgal-sprite-motion="${e}"`, t, n.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${rs("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", n.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${r}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${rs("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", n.plantFeet)}
        ${as(t.scene)}
    `;
}
function ss(e, t, n) {
	n.sprite && (t.sprite = me(n.sprite)), n.scene && (t.scene = r(n.scene)), A(e), mi.value++;
}
function cs(e, t, n) {
	let r = () => {
		e.innerHTML = os(n);
	}, i = (e, i = !1) => {
		ss(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = is(n, !1), t.value = u(n.sprite, n.scene));
	};
	e.addEventListener("change", (e) => {
		let t = e.target, r = n.sprite, a = n.scene;
		if (t.dataset.stgalStage === "preset") {
			if (t.value !== "custom") {
				let e = t.value;
				i({
					sprite: qe(r, e),
					scene: m(a, e)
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
		let s = t.dataset.stgalGrade;
		if (s === "enabled" || s === "night") return i({ scene: {
			...a,
			grade: {
				...a.grade,
				[s]: t.checked
			}
		} });
		if (s === "strength") return i({ scene: {
			...a,
			grade: {
				...a.grade,
				strength: t.value
			}
		} });
		let c = t.dataset.stgalSpriteMotion;
		if (c) return i({ sprite: {
			...r,
			motion: {
				...r.motion,
				[c]: t.checked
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
				[l]: We(t.value)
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
				words: se()
			}
		} }, !0), e.querySelector("details")?.setAttribute("open", "");
	});
}
// src/ui/draw-panel.ts
function ls(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function us(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${ls(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${ls(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${ls(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${ls(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function ds(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Jt()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : ls(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = nn();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Zt(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${ls(e.version)} 可用 · 白名单 ${ls(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = nn();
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
			await en(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await Xt(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${ls(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = Ie({
			...n,
			draw: n.draw
		}).draw, A(t), o();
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
			let r = await sn(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Tt(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${ls(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), Xt(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = Ie({
			...n,
			cg: n.cg
		}).cg, A(t);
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
var fs = {
	tolerance: 40,
	feather: !0
};
function ps(e, t, n) {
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
function ms(e, t, n, r = fs) {
	let [i, a, o] = ps(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function hs(e, t = fs) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return ms(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function gs(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function _s(e, t, n, r, i, a, o) {
	let s = he(t, n), c = await $t(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: Ke(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await hs(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var vs = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, ys = { class: "stgal-studio-head" }, bs = { class: "stgal-studio-card" }, xs = { class: "stgal-studio-form" }, Ss = { class: "stgal-studio-row" }, Cs = ["value"], ws = ["value"], Ts = { class: "stgal-studio-row" }, Es = { class: "stgal-studio-row stgal-studio-row-top" }, Ds = { class: "stgal-studio-row" }, Os = { class: "stgal-studio-row" }, ks = ["disabled"], As = { class: "stgal-studio-row" }, js = ["disabled"], Ms = { class: "stgal-studio-moods" }, Ns = ["value"], Ps = { class: "stgal-studio-actions" }, Fs = ["disabled"], Is = ["disabled"], Ls = ["disabled"], Rs = { "data-stgal-studio-mode": "" }, zs = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Bs = { class: "stgal-studio-grid" }, Vs = ["data-stgal-studio-cell", "data-stgal-studio-state"], Hs = { class: "stgal-studio-thumb" }, Us = ["src", "alt"], Ws = { key: 1 }, Gs = {
	key: 2,
	class: "stgal-studio-error"
}, Ks = { key: 3 }, qs = { class: "stgal-studio-cell-bar" }, Js = { key: 0 }, Ys = ["onUpdate:modelValue"], Xs = ["disabled", "onClick"], Zs = "平和", Qs = /* @__PURE__ */ G({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: n }) {
		let r = e, i = n, a = zn(r.host)[0] ?? "", o = r.settings.studio, s = N(o.dna[0]?.name ?? ""), c = ht(structuredClone(o.dna[0] ?? Qe(""))), l = N([...o.moods]), u = ht(/* @__PURE__ */ new Map()), d = N(!1), f = N(""), p = N(null), m = N(""), h = null, g = (e) => {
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
			let e = Le(c);
			if (!e) return;
			let t = o.dna.findIndex((t) => t.name === (s.value || e.name));
			t >= 0 ? o.dna.splice(t, 1, e) : o.dna.push(e), s.value = e.name, o.moods = [...l.value], A(r.host);
		}
		function b() {
			for (let e of u.values()) e.url && URL.revokeObjectURL(e.url);
			u.clear();
		}
		function x(e) {
			let t = o.dna.find((t) => t.name === e);
			Object.assign(c, structuredClone(t ?? Qe(""))), s.value = t?.name ?? "", b();
		}
		function S() {
			c.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function C() {
			let e = await an(r.settings);
			p.value = e ? e.img2img : null, m.value = e?.label ?? "";
		}
		let w = z(() => p.value === null ? "没有可用的出图通道" : p.value ? `图生图差分（${m.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${m.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function T(e) {
			let t = u.get(Zs);
			return t?.state === "done" && t.raw && t.key === gs(e) ? t.raw : null;
		}
		async function E(e, t) {
			let n = g(e);
			n.state = "running", n.error = "";
			try {
				let i = Le(c);
				if (!i) throw Error("请先填写角色名");
				let a = o.cutout ? {
					tolerance: o.tolerance,
					feather: !0
				} : null, s = e !== Zs && p.value ? T(i) : null;
				if (e !== Zs && p.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: o.strength
				} : void 0, u = await _s(r.settings, i, e, t, a, h?.signal, l);
				n.url && URL.revokeObjectURL(n.url), Object.assign(n, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: gs(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				n.state = "error", n.error = e?.message ?? String(e);
			}
		}
		async function D(e, t) {
			if (v.value) {
				y(), d.value = !0, f.value = "", h = new AbortController();
				try {
					await C();
					for (let n of e) if (h.signal.aborted || (await E(n, t(n)), n === Zs && p.value && g(n).state !== "done")) break;
				} finally {
					d.value = !1, h = null;
				}
			}
		}
		let ee = () => D([Zs], () => 0);
		function te() {
			let e = Le(c), t = l.value.filter((e) => e !== Zs && g(e).state !== "done");
			return D(!e || !T(e) || l.value.includes(Zs) && g(Zs).state !== "done" ? [Zs, ...t] : t, () => 0);
		}
		async function ne(e) {
			await D([e], () => g(e).attempt + 1), e === Zs && p.value && [...u].some(([e, t]) => e !== Zs && t.state === "done") && (f.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let O = () => h?.abort();
		async function re() {
			if (!d.value && a && _.value.length) {
				y(), d.value = !0;
				try {
					let e = _.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await yt(a, c.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: a } })), f.value = `已写入「${a}」图包：${c.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					f.value = `写入失败：${e?.message ?? e}`;
				} finally {
					d.value = !1;
				}
			}
		}
		return U(l, () => {
			o.moods = [...l.value], A(r.host);
		}), It(() => void C()), Vt(() => {
			h?.abort(), b();
		}), (n, r) => (Y(), W("div", vs, [
			K("header", ys, [
				r[15] ||= K("b", null, "立绘工坊", -1),
				K("span", bs, "写入角色卡：" + P(j(a) || "（未打开角色聊天）"), 1),
				K("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: r[0] ||= (e) => i("close")
				}, "✕")
			]),
			K("section", xs, [
				K("div", Ss, [r[17] ||= K("label", null, "已存角色", -1), K("select", {
					value: s.value,
					"data-stgal-studio-field": "pick",
					onChange: r[1] ||= (e) => x(e.target.value)
				}, [r[16] ||= K("option", { value: "" }, "（新角色）", -1), (Y(!0), W(q, null, L(j(o).dna, (e) => (Y(), W("option", {
					key: e.name,
					value: e.name
				}, P(e.name), 9, ws))), 128))], 40, Cs)]),
				K("div", Ts, [r[18] ||= K("label", null, "角色名", -1), R(K("input", {
					"onUpdate:modelValue": r[2] ||= (e) => c.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[F, c.name]])]),
				K("div", Es, [r[19] ||= K("label", null, "外观标签", -1), R(K("textarea", {
					"onUpdate:modelValue": r[3] ||= (e) => c.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[F, c.appearance]])]),
				K("div", Ds, [r[20] ||= K("label", null, "负面词", -1), R(K("input", {
					"onUpdate:modelValue": r[4] ||= (e) => c.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[F, c.negativePrompt]])]),
				K("div", Os, [
					r[21] ||= K("label", null, "尺寸", -1),
					R(K("input", {
						"onUpdate:modelValue": r[5] ||= (e) => c.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						F,
						c.width,
						void 0,
						{ number: !0 }
					]]),
					r[22] ||= K("span", null, "×", -1),
					R(K("input", {
						"onUpdate:modelValue": r[6] ||= (e) => c.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						F,
						c.height,
						void 0,
						{ number: !0 }
					]]),
					r[23] ||= K("label", null, "种子", -1),
					R(K("input", {
						"onUpdate:modelValue": r[7] ||= (e) => c.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						F,
						c.seed,
						void 0,
						{ number: !0 }
					]]),
					K("button", {
						type: "button",
						title: "换一个种子",
						disabled: d.value,
						onClick: S
					}, "🎲", 8, ks)
				]),
				K("div", As, [
					K("label", null, [R(K("input", {
						"onUpdate:modelValue": r[8] ||= (e) => j(o).cutout = e,
						type: "checkbox",
						onChange: r[9] ||= (t) => j(A)(e.host)
					}, null, 544), [[At, j(o).cutout]]), r[24] ||= H(" 抠除纯色背景", -1)]),
					r[25] ||= K("label", null, "容差", -1),
					R(K("input", {
						"onUpdate:modelValue": r[10] ||= (e) => j(o).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: r[11] ||= (t) => j(A)(e.host)
					}, null, 544), [[
						F,
						j(o).tolerance,
						void 0,
						{ number: !0 }
					]]),
					r[26] ||= K("label", null, "差分强度", -1),
					R(K("input", {
						"onUpdate:modelValue": r[12] ||= (e) => j(o).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: p.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: r[13] ||= (t) => j(A)(e.host)
					}, null, 40, js), [[
						F,
						j(o).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				K("div", Ms, [(Y(!0), W(q, null, L(j(t), (e) => (Y(), W("label", { key: e }, [R(K("input", {
					"onUpdate:modelValue": r[14] ||= (e) => l.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Ns), [[At, l.value]]), H(" " + P(e), 1)]))), 128))]),
				K("div", Ps, [
					K("button", {
						type: "button",
						disabled: !v.value,
						"data-stgal-studio-action": "base",
						onClick: ee
					}, "试画底图（平和）", 8, Fs),
					K("button", {
						type: "button",
						disabled: !v.value,
						"data-stgal-studio-action": "all",
						onClick: te
					}, "批量生成所选表情", 8, Is),
					d.value ? (Y(), W("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: O
					}, "停止")) : V("", !0),
					K("button", {
						type: "button",
						disabled: d.value || !j(a) || !_.value.length,
						"data-stgal-studio-action": "commit",
						onClick: re
					}, " 写入图包（" + P(_.value.length) + "） ", 9, Ls)
				]),
				K("small", Rs, P(w.value), 1),
				f.value ? (Y(), W("div", zs, P(f.value), 1)) : V("", !0)
			]),
			K("section", Bs, [(Y(!0), W(q, null, L(l.value, (e) => (Y(), W("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": g(e).state
			}, [K("div", Hs, [g(e).url ? (Y(), W("img", {
				key: 0,
				src: g(e).url,
				alt: e
			}, null, 8, Us)) : g(e).state === "running" ? (Y(), W("span", Ws, "出图中…")) : g(e).state === "error" ? (Y(), W("span", Gs, P(g(e).error), 1)) : (Y(), W("span", Ks, "未生成"))]), K("div", qs, [
				K("b", null, P(e), 1),
				g(e).state === "done" ? (Y(), W("label", Js, [R(K("input", {
					"onUpdate:modelValue": (t) => g(e).keep = t,
					type: "checkbox"
				}, null, 8, Ys), [[At, g(e).keep]]), r[27] ||= H(" 保留", -1)])) : V("", !0),
				K("button", {
					type: "button",
					disabled: !v.value,
					title: "换种子重画这一张",
					onClick: (t) => ne(e)
				}, "↻", 8, Xs)
			])], 8, Vs))), 128))])
		]));
	}
}), $s = "data-stgal-select-native", ec = "(max-width: 640px)", tc = 0, nc = /* @__PURE__ */ new WeakMap(), rc = /* @__PURE__ */ new WeakSet();
function ic(e, t, n, r) {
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
var ac = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function oc(e) {
	if (nc.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${ac}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, uc?.entry.select === e && uc.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	nc.set(e, o), e.setAttribute($s, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), ic(e, HTMLSelectElement.prototype, "value", a), ic(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) rc.has(t) || (rc.add(t), ic(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => uc?.entry === o ? mc() : fc(o)), n.addEventListener("keydown", (e) => vc(e, o)), a();
}
function sc(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function cc(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function lc(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!cc(e)) {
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
var uc = null;
function dc(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function fc(e) {
	mc();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(ec).matches, i = `stgal-select-${++tc}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(lc(n))) a.style.setProperty(e, t);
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
	uc = l, l.render();
	let u = sc(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), pc(a, n, r), gc(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && hc(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && mc();
	}, f = (e) => {
		a.contains(e.target) || mc();
	}, p = () => mc();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => mc()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function pc(e, t, n) {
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
function mc() {
	let e = uc;
	uc = null, e?.cleanup();
}
function hc(e, t) {
	let { select: n, button: r } = e;
	mc(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function gc(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function _c(e, t) {
	e.active = t, e.render(), gc(e.list);
}
function vc(e, t) {
	if (e.key === "Tab") {
		mc();
		return;
	}
	let n = uc?.entry === t ? uc : null, r = dc(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), fc(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), _c(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), _c(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), _c(n, r[0]);
			return;
		case "End":
			e.preventDefault(), _c(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), hc(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), mc();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && _c(n, o);
	}
}
var yc = /* @__PURE__ */ new WeakSet();
function bc(e) {
	if (yc.has(e)) return;
	yc.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	ic(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function xc(e) {
	e instanceof HTMLSelectElement ? oc(e) : e instanceof HTMLInputElement && e.type === "range" && bc(e), e.querySelectorAll?.("select").forEach((e) => oc(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => bc(e));
}
function Sc(e) {
	xc(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && xc(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || nc.get(e)?.button.remove();
		});
		uc && !uc.entry.select.isConnected && mc();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), uc && e.contains(uc.entry.button) && mc();
	};
}
// src/ui/studio-root.ts
var Cc = "stgal-studio-root", wc = null, Tc = null;
function Ec(e, t) {
	if (wc) return;
	let n = document.createElement("div");
	n.id = Cc, n.className = "stgal-studio-overlay", Nt().appendChild(n), wc = Et(Qs, {
		host: e,
		settings: t,
		onClose: Dc
	}), wc.mount(n), Tc = Sc(n);
}
function Dc() {
	Tc?.(), Tc = null, wc?.unmount(), wc = null, document.getElementById(Cc)?.remove();
}
// src/ui/settings/sections.ts
function Oc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function kc(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Ac(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function jc(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${Oc(t)}</option>`).join("")}</select>`;
}
var Mc = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function Nc(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${jc("data-stgal", "layout", Mc, e)}
        </div>
    `;
}
function Pc(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function Fc(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = Ee.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${jc("data-stgal-reader", "window", lt, t.window)}
        </div>
        <small class="stgal-settings-hint">浮窗：拖顶栏移动、拖四角改大小，位置大小记在本机。工具栏的「全屏」按钮（Shift+回车）在哪种窗口里都能用。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${jc("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${jc("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${jc("data-stgal-reader", "density", r, String(t.density))}
        </div>
    `;
}
function Ic(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : r === "window" ? e.value : Number(e.value);
			n.reader = Ie({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, A(t), gi.value++;
		});
	});
}
var Lc = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, Rc = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, zc = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function Bc(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? Oc(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function Vc(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${jc("data-stgal-tb", "plate", ie.map((e) => [e, Lc[e]]), t.plate)}
        </div>
        ${Bc("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${jc("data-stgal-tb", "split", it.map((e) => [e, Rc[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${Bc("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${jc("data-stgal-tb", "dialogBarAlign", Te.map((e) => [e, zc[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function Hc(e, t, n) {
	let r = (e) => {
		n.toolbar = a({
			...n.toolbar,
			...e
		}), A(t), pi.value++, i();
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
			let t = ct();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = Vc(n);
		}
	});
}
function Uc(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function Wc(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), A(t), Xn(t, n);
	});
}
function Gc() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n    ";
}
async function Kc(e) {
	let t = jn(new Uint8Array(await e.arrayBuffer()));
	return await St(t), t.characterName;
}
function qc(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await xt();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Oc(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${kc(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Oc(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${Oc(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Ec(t, n));
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				Ac("success", `已导入角色卡「${await Kc(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Ac("error", `导入失败：${e.message}`);
			}
			await a(), Xn(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await wt(i), await a(), Xn(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function Jc() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Yc(e, t, n) {
	Object.assign(t, Ie(n)), A(e), pe(t.theme), Cn(t), mi.value++, Xn(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function Xc(e, t, n, r) {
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
			Yc(t, n, i.settings), Ac("success", "设置已导入。"), r();
		} catch (e) {
			Ac("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var Zc = ["data-tab"], Qc = { class: "stgal-ix-bar" }, $c = { class: "stgal-set-main" }, el = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, tl = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], nl = ["data-stgal-set-body"], rl = 640, il = /* @__PURE__ */ G({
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
		], a = N(null), o = N(null), s = N(typeof window < "u" && window.innerWidth <= rl), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="theme">${la(a)}</div>${Nc(s.chosenLayout.value)}<div data-stgal="reader">${Fc(a)}</div>`, da(u(t, "theme"), r, a), Pc(t, (e) => s.setLayout(e)), Ic(u(t, "reader"), r, a);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${Xo()}</div><hr><div data-stgal="choices">${Qo(a)}</div>`, Zo(u(t, "playback")), es(u(t, "choices"), r, a);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${os(a)}</div>`, cs(u(t, "stage"), r, a);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${Vc(a)}</div>`, Hc(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${us(a)}</div>`, ds(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${Gc()}</div>`, l = qc(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), pt();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${Uc(a)}</div><hr><div data-stgal="data">${Jc()}</div>`, Wc(t, r, a), Xc(t, r, a, () => {
					pi.value++, d("data");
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
		return U(() => Z.value.tab, (e) => void B(() => d(e))), It(() => {
			if (d(Z.value.tab), B(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= rl);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), Vt(() => {
			l?.(), c?.disconnect();
		}), (e, t) => (Y(), W("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= I((e) => r("close"), ["self"]), t[2] ||= I(() => {}, ["stop"])]
		}, [K("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: M(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": j(Z).tab
		}, [K("header", Qc, [t[3] ||= K("b", { class: "stgal-ix-title" }, "设置", -1), K("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), K("div", $c, [K("nav", el, [(Y(!0), W(q, null, L(j(fi), ([e, t]) => (Y(), W("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": j(Z).tab === e,
			onClick: (t) => f(e)
		}, P(t), 9, tl))), 128))]), K("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": j(Z).tab
		}, null, 8, nl)])], 10, Zc)]));
	}
}), al = { class: "stgal-resume-label" }, ol = 8e3, sl = /* @__PURE__ */ G({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.resumeOffer.value), r = N(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = z(() => t.store.indexTab.value ? null : n.value);
		return U(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), ol), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), Vt(a), (t, n) => (Y(), J(jt, { name: "stgal-resume" }, {
			default: Ft(() => [s.value ? (Y(), W("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= I(() => {}, ["stop"])
			}, [
				K("span", al, [
					n[3] ||= H("上次读到", -1),
					K("b", null, "第 " + P(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (Y(), W(q, { key: 0 }, [H(" · 第 " + P(s.value.page + 1) + " 页", 1)], 64)) : V("", !0)
				]),
				K("button", {
					type: "button",
					class: "stgal-resume-btn stgal-resume-go",
					"data-stgal-resume": "continue",
					onClick: n[0] ||= (t) => e.store.acceptResume()
				}, "继续"),
				K("button", {
					type: "button",
					class: "stgal-resume-btn",
					"data-stgal-resume": "latest",
					onClick: n[1] ||= (t) => e.store.jumpToEnd()
				}, "从最新开始")
			], 512)) : V("", !0)]),
			_: 1
		}));
	}
}), cl = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, ll = /* @__PURE__ */ G({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = N(""), i = null;
		return U(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), Vt(() => {
			i && clearTimeout(i);
		}), (e, t) => (Y(), J(jt, { name: "stgal-notice" }, {
			default: Ft(() => [r.value ? (Y(), W("div", cl, P(r.value), 1)) : V("", !0)]),
			_: 1
		}));
	}
}), ul = ["data-stage"], dl = { class: "stgal-rewind-text" }, fl = { class: "stgal-rewind-actions" }, pl = ["disabled"], ml = ["disabled"], hl = /* @__PURE__ */ G({
	__name: "RewindConfirm",
	props: {
		store: {},
		target: {}
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = N("confirm"), a = N("");
		async function o(e = !1) {
			let t = await n.store.rewind(n.target, e);
			t.ok ? r("done") : t.reason === "swipe-changed" && !e ? i.value = "swipe" : (a.value = t.text, i.value = "failed");
		}
		return (t, n) => (Y(), W("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [K("p", dl, P(i.value === "confirm" ? j(Nr) : i.value === "swipe" ? j(Pr) : a.value), 1), K("div", fl, [i.value === "failed" ? V("", !0) : (Y(), W("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, P(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, pl)), K("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, P(i.value === "failed" ? "知道了" : "取消"), 9, ml)])], 8, ul));
	}
}), gl = ["data-drawer"], _l = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, vl = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, yl = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, bl = ["disabled"], xl = ["disabled"], Sl = ["disabled", "title"], Cl = ["disabled"], wl = { class: "stgal-floors-tools" }, Tl = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, El = ["value"], Dl = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, Ol = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], kl = { class: "stgal-floors-chapter-name" }, Al = { "aria-hidden": "true" }, jl = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], Ml = { class: "stgal-floors-no" }, Nl = { class: "stgal-floors-copy" }, Pl = { class: "stgal-floors-who" }, Fl = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, Il = {
	key: 1,
	class: "stgal-floors-mark"
}, Ll = { class: "stgal-floors-text" }, Rl = ["aria-label"], zl = {
	key: 2,
	class: "stgal-floors-empty"
}, Bl = ["data-stgal-recall-floor"], Vl = { class: "stgal-floors-head" }, Hl = ["aria-expanded"], Ul = { class: "stgal-floors-meta" }, Wl = { key: 0 }, Gl = { key: 1 }, Kl = ["aria-expanded"], ql = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], Jl = {
	key: 0,
	class: "stgal-recall-name"
}, Yl = { class: "stgal-recall-text" }, Xl = {
	key: 2,
	class: "stgal-floors-empty"
}, Zl = { class: "stgal-floors-nav" }, Ql = ["disabled"], $l = ["disabled"], eu = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, tu = 28, nu = /* @__PURE__ */ G({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = Xr(Date.now()), i = N(Kr());
		U(i, (e) => qr(e));
		let a = N(/* @__PURE__ */ new Set()), o = z(() => n.indexFloors.value), s = z(() => new Map(o.value.map((e) => [e.floor, e]))), c = z(() => ei(o.value, i.value, a.value, r)), l = z(() => ti(c.value)), u = z(() => n.position.value?.floor ?? -1), d = z(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = N(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = N(""), m = z(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = z(() => {
			let e = [], t = d.value;
			e.push(t >= 0 ? `上次 第 ${t} 楼` : "还没有阅读记录"), n.readVersion.value;
			let r = n.progress.far();
			r && e.push(`最远 第 ${r.floor} 楼`);
			let i = o.value[o.value.length - 1];
			return i && e.push(`最新 第 ${i.floor} 楼`), e.join(" · ");
		}), g = N(null), _ = N(0), v = N(400), y = 0;
		function b() {
			y ||= requestAnimationFrame(() => {
				y = 0, _.value = g.value?.scrollTop ?? 0;
			});
		}
		let x = z(() => ni(l.value.offsets, l.value.total, _.value, v.value)), S = z(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		It(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), B(() => w(f.value));
		}), Vt(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = ri(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - Jr.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		U(i, () => void B(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = N(t.narrow);
		U(() => t.narrow, (e) => {
			E.value = e;
		});
		function D(e) {
			E.value = e, e && B(() => w(f.value));
		}
		let ee = null;
		function te(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			ee = E.value || n.clientX - r <= tu ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function ne(e) {
			if (!ee) return;
			let t = e.changedTouches[0], n = ee;
			if (ee = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !E.value ? D(!0) : r < 0 && E.value && D(!1));
		}
		function O(e) {
			f.value = e, p.value = "", t.narrow && (E.value = !1);
		}
		let re = N(!1);
		U(f, () => {
			re.value = !1;
		});
		let ie = N("");
		function ae() {
			let e = String(ie.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = oi(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = ii(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, B(() => w(s.floor));
		}
		let oe = z(() => n.farUnreadFloor.value), se = z(() => d.value >= 0), k = z(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ce = z(() => n.position.value?.floor === f.value ? n.position.value.page : -1), le = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function ue(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function de(e) {
			let t = k.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, B(() => w(n.floor)));
		}
		let fe = N(null);
		return U(f, () => void B(() => {
			let e = fe.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (Y(), W("div", {
			class: M(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: te,
			onTouchendPassive: ne
		}, [
			K("aside", _l, [
				K("p", vl, P(h.value), 1),
				K("div", yl, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !se.value,
						onClick: _[0] ||= (e) => j(n).indexJump("resume")
					}, "续读", 8, bl),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => j(n).indexJump("first")
					}, "第一楼", 8, xl),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: oe.value == null,
						title: oe.value == null ? "没有未读的楼" : `第 ${oe.value} 楼`,
						onClick: _[2] ||= (e) => j(n).indexJump("unread")
					}, "最远未读", 8, Sl),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => j(n).indexJump("latest")
					}, "最新", 8, Cl)
				]),
				K("div", wl, [K("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: I(ae, ["prevent"])
				}, [_[14] ||= K("svg", {
					viewBox: "0 0 24 24",
					width: "15",
					height: "15",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"aria-hidden": "true"
				}, [K("circle", {
					cx: "11",
					cy: "11",
					r: "7"
				}), K("path", { d: "m20 20-3.5-3.5" })], -1), R(K("input", {
					"onUpdate:modelValue": _[4] ||= (e) => ie.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[F, ie.value]])], 32), K("label", Tl, [_[15] ||= K("span", { class: "stgal-sr" }, "楼层分组", -1), R(K("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(Y(!0), W(q, null, L(j(Ur), ([e, t]) => (Y(), W("option", {
					key: e,
					value: e
				}, P(t), 9, El))), 128))], 512), [[Mt, i.value]])])]),
				p.value ? (Y(), W("p", Dl, P(p.value), 1)) : V("", !0),
				c.value.length ? (Y(), W("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [K("div", {
					class: "stgal-floors-inner",
					style: gt({ height: `${l.value.total}px` })
				}, [(Y(!0), W(q, null, L(S.value, (e) => (Y(), W(q, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (Y(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: gt({
						top: `${e.top}px`,
						height: `${j(Jr).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					K("span", kl, P(e.row.name), 1),
					K("small", null, P(e.row.count) + " 楼", 1),
					K("i", Al, P(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, Ol)) : (Y(), W("button", {
					key: 1,
					type: "button",
					class: M(["stgal-floors-row stgal-floors-floor", [`is-${j(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: gt({
						top: `${e.top}px`,
						height: `${j(Jr).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": j(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => O(e.row.floor)
				}, [
					K("span", Ml, P(e.row.floor), 1),
					K("span", Nl, [K("span", Pl, [K("b", null, P(j(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (Y(), W("small", Fl, "当前")) : e.row.floor === d.value ? (Y(), W("small", Il, "书签")) : V("", !0)]), K("span", Ll, P(j(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					j(n).floorState(e.row.floor) === "read" ? V("", !0) : (Y(), W("i", {
						key: 0,
						class: M(["stgal-floors-dot", `is-${j(n).floorState(e.row.floor)}`]),
						"aria-label": le[j(n).floorState(e.row.floor)]
					}, null, 10, Rl))
				], 14, jl))], 64))), 128))], 4)], 544)) : (Y(), W("p", zl, "没有可读的楼层"))
			]),
			e.narrow ? (Y(), W("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => D(!1)
			})) : V("", !0),
			k.value ? (Y(), W("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": k.value.floor
			}, [
				K("header", Vl, [
					e.narrow ? (Y(), W("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": E.value,
						onClick: _[7] ||= (e) => D(!E.value)
					}, [..._[16] ||= [K("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [K("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), H("楼层 ", -1)]], 8, Hl)) : V("", !0),
					K("p", Ul, [
						K("span", null, "第 " + P(k.value.floor) + " 楼", 1),
						k.value.place ? (Y(), W("span", Wl, P(k.value.place), 1)) : V("", !0),
						k.value.day ? (Y(), W("span", Gl, P(j(Qr)(k.value.day, j(r))), 1)) : V("", !0),
						K("span", { class: M(`is-${k.value.state}`) }, P(le[k.value.state]), 3)
					]),
					K("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => j(n).jumpTo(j(n).floorStart(k.value.floor))
					}, "阅读"),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": re.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => re.value = !re.value
					}, "重来", 8, Kl)
				]),
				re.value ? (Y(), J(hl, {
					key: 0,
					store: j(n),
					target: j(n).floorRewindTarget(k.value.floor),
					onDone: _[10] ||= (e) => re.value = !1
				}, null, 8, ["store", "target"])) : V("", !0),
				k.value.lines.length ? (Y(), W("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: fe,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(Y(!0), W(q, null, L(k.value.lines, (e) => (Y(), W("li", { key: e.index }, [K("button", {
					type: "button",
					class: M(["stgal-recall-line", {
						"is-unread": !ue(k.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ce.value ? "true" : void 0,
					onClick: (t) => j(n).jumpTo(e.index)
				}, [e.label ? (Y(), W("b", Jl, P(e.label), 1)) : V("", !0), K("span", Yl, P(e.text), 1)], 10, ql)]))), 128))], 512)) : (Y(), W("p", Xl, "这楼没有可读的文字")),
				K("footer", Zl, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: k.value.pos <= 0,
						onClick: _[11] ||= (e) => de(-1)
					}, "← 上一楼", 8, Ql),
					K("span", null, P(k.value.pos + 1) + " / " + P(o.value.length), 1),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: k.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => de(1)
					}, "下一楼 →", 8, $l)
				])
			], 8, Bl)) : (Y(), W("div", eu, [
				e.narrow ? (Y(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => D(!0)
				}, "楼层")) : V("", !0),
				_[17] ||= K("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				K("h3", null, P(m.value) + " / " + P(o.value.length) + " 楼", 1),
				_[18] ||= K("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, gl));
	}
}), ru = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, iu = { class: "stgal-saves-side" }, au = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, ou = ["disabled"], su = ["disabled", "title"], cu = { "data-stgal-save-count": "" }, lu = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, uu = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], du = ["src"], fu = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, pu = { class: "stgal-saves-copy" }, mu = {
	key: 0,
	class: "stgal-saves-tag"
}, hu = {
	key: 1,
	class: "stgal-saves-empty"
}, gu = ["data-stgal-detail"], _u = { class: "stgal-saves-hero" }, vu = ["src"], yu = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, bu = { class: "stgal-saves-meta" }, xu = { key: 0 }, Su = {
	key: 1,
	class: "stgal-saves-title"
}, Cu = {
	key: 2,
	class: "stgal-saves-head"
}, wu = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Tu = {
	key: 5,
	class: "stgal-saves-actions"
}, Eu = ["disabled"], Du = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, Ou = /* @__PURE__ */ G({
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
		}), r = z(() => t.store.saveSlots.value.length), i = z(() => r.value >= 10), a = z(() => !!t.store.position.value), o = N(""), s = z(() => n.value.find((e) => e.key === o.value) ?? null);
		U(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = N(""), l = N(!1), u = N(""), d = N(null);
		U(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : Si(e);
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
			t.store.quickSave() && (o.value = hr);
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
			l.value &&= (t.store.renameSlot(e.key, u.value === Si(e) ? "" : u.value), !1);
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
		return (t, p) => (Y(), W("div", ru, [K("aside", iu, [K("div", au, [K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, ou), K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= H(" 存到新档位", -1), K("small", cu, P(r.value) + "/" + P(j(10)), 1)], 8, su)]), n.value.length ? (Y(), W("ol", lu, [(Y(!0), W(q, null, L(n.value, (t) => (Y(), W("li", { key: t.key }, [K("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (Y(), W("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, du)) : (Y(), W("span", fu)), K("span", pu, [K("strong", null, [t.isQuick ? (Y(), W("i", mu, "快速")) : V("", !0), H(P(f(t)), 1)]), K("small", null, P(j(Si)(t)) + " · " + P(m(t.at)), 1)])], 8, uu)]))), 128))])) : (Y(), W("p", hu, "还没有存档"))]), s.value ? (Y(), W("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			K("div", _u, [e.store.thumbUrl(s.value.thumb) ? (Y(), W("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, vu)) : (Y(), W("span", yu))]),
			K("p", bu, [
				K("span", null, P(j(Si)(s.value)), 1),
				s.value.place ? (Y(), W("span", xu, P(s.value.place), 1)) : V("", !0),
				K("span", null, P(m(s.value.at)), 1)
			]),
			l.value ? R((Y(), W("input", {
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
			}, null, 544)), [[F, u.value]]) : (Y(), W("h3", Su, P(f(s.value)), 1)),
			s.value.head ? (Y(), W("p", Cu, P(s.value.head), 1)) : V("", !0),
			c.value === "rewind" ? (Y(), J(hl, {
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
			}, null, 8, ["store", "target"])) : c.value ? (Y(), W("div", wu, [
				K("span", null, P(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				K("button", {
					type: "button",
					class: M(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, P(c.value === "delete" ? "删除" : "覆盖"), 3),
				K("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (Y(), W("div", Tu, [
				K("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-primary",
					"data-stgal-act": "read",
					onClick: p[6] ||= (e) => v(s.value)
				}, "阅读"),
				K("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rewind",
					title: "从这个存档开一个新分支聊天，原聊天不变",
					onClick: p[7] ||= (e) => c.value = "rewind"
				}, "重来"),
				K("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rename",
					onClick: p[8] ||= (e) => y(s.value)
				}, "改名"),
				K("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "overwrite",
					disabled: !a.value,
					onClick: p[9] ||= (e) => c.value = "overwrite"
				}, "覆盖", 8, Eu),
				K("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, gu)) : (Y(), W("div", Du, [p[12] ||= K("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), K("p", null, P(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), ku = ["data-tab"], Au = { class: "stgal-ix-bar" }, ju = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, Mu = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Nu = 640, Pu = /* @__PURE__ */ G({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = N(null), n = N(typeof window < "u" && window.innerWidth <= Nu), r = null;
		It(() => {
			if (B(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Nu);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), Vt(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (Y(), W("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= I((t) => e.store.closeIndex(), ["self"]), a[2] ||= I(() => {}, ["stop"])]
		}, [K("section", {
			ref_key: "el",
			ref: t,
			class: M(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [K("header", Au, [
			a[3] ||= K("b", { class: "stgal-ix-title" }, "目录", -1),
			K("div", ju, [(Y(), W(q, null, L(i, ([t, n]) => K("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, P(n), 9, Mu)), 64))]),
			K("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (Y(), J(nu, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (Y(), J(Ou, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, ku));
	}
}), Fu = ["data-igs-tone"], Iu = {
	key: 0,
	class: "stgal-title-main"
}, Lu = {
	key: 1,
	class: "stgal-title-sub"
}, Ru = /* @__PURE__ */ G({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = z(() => t.title.card.value), r = z(() => we(tt.value).tone);
		return (t, i) => n.value ? (Y(), W("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": r.value,
			style: gt({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= I((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (Y(), W("div", Iu, P(n.value.main), 1)) : V("", !0), n.value.sub ? (Y(), W("div", Lu, P(n.value.sub), 1)) : V("", !0)], 12, Fu)) : V("", !0);
	}
}), zu = ["data-stgal-choice-source"], Bu = [
	"data-stgal-choice",
	"aria-keyshortcuts",
	"title",
	"onClick"
], Vu = /* @__PURE__ */ G({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = z(() => t.store.choices.value), r = z(() => (hi.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), i = N(null);
		return U(() => t.store.choiceFocus.value, async (e) => {
			if (e < 0) return;
			await B();
			let t = i.value?.querySelectorAll(".igs-option-bubble")[e];
			t?.focus({ preventScroll: !1 }), t?.scrollIntoView({ block: "nearest" });
		}), (t, a) => n.value ? (Y(), W("div", {
			key: 0,
			ref_key: "listEl",
			ref: i,
			class: "igs-option-bubbles",
			role: "group",
			"aria-label": "选项",
			"data-stgal-choice-source": n.value.source,
			style: gt(r.value),
			onClick: a[0] ||= I(() => {}, ["stop"])
		}, [(Y(!0), W(q, null, L(n.value.options, (t, r) => (Y(), W("button", {
			key: `${n.value.floor}:${r}:${t}`,
			type: "button",
			class: M(["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }]),
			"data-stgal-choice": r,
			"aria-keyshortcuts": r < 9 ? String(r + 1) : void 0,
			title: r < 9 ? `按 ${r + 1} 选择` : void 0,
			onClick: (t) => e.store.choose(r)
		}, P(t), 11, Bu))), 128))], 12, zu)) : V("", !0);
	}
});
// src/ui/title-card.ts
function Hu(e) {
	let { store: t, settings: n } = e, r = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, i = N(null), a = 0, o = null;
	function s() {
		return o != null && r.clear(o), o = null, i.value ? (i.value = null, !0) : !1;
	}
	function c(e) {
		s(), i.value = {
			...e,
			id: ++a,
			ms: h
		}, o = r.set(() => {
			o = null, i.value = null;
		}, h);
	}
	let l = U(() => t.arrival.value, (r) => {
		if (s(), mi.value, !r?.fresh || !n.scene.titleCard || e.layout.value === "log" || e.still()) return;
		let i = t.steps.value, a = D(O(i, r.from), O(i, r.index));
		a && c(a);
	}), u = U(() => e.skipping(), (e) => {
		e && s();
	}), d = U(() => e.layout.value, (e) => {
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
// src/ui/window/floating.ts
function Uu() {
	let e = globalThis.visualViewport, t = globalThis.innerWidth || 0, n = globalThis.innerHeight || 0, { left: r, top: i, width: a, height: o } = e ? {
		left: e.offsetLeft,
		top: e.offsetTop,
		width: e.width,
		height: e.height
	} : {
		left: 0,
		top: 0,
		width: t,
		height: n
	};
	return a < 240 && t >= 240 && (a = t, r = 0), o < 240 && n >= 240 && (o = n, i = 0), {
		left: Math.round(r),
		top: Math.round(i),
		width: Math.round(a) || 320,
		height: Math.round(o) || 480
	};
}
var Wu = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, Gu = "button, select, input, textarea, label, a, [role=\"button\"]";
function Ku(e) {
	let t = N(null), n = N("");
	function r() {
		let n = e.value;
		t.value = x(n) ? st(n, Uu(), i(n), Wu()) : null;
	}
	U(e, r, { immediate: !0 });
	function a() {
		t.value &&= k(t.value, Uu());
	}
	let o = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", a), globalThis.addEventListener?.("orientationchange", a), o?.addEventListener("resize", a), o?.addEventListener("scroll", a);
	let c = null;
	function l(r, i, a) {
		let o = t.value, l = e.value;
		if (!o || !x(l) || r.button !== 0) return;
		let u = r.clientX, d = r.clientY, f = a === "resize";
		f && (r.preventDefault(), n.value = a);
		let p = (e) => {
			let r = e.clientX - u, s = e.clientY - d;
			!f && Math.hypot(r, s) < 6 || (f = !0, n.value = a, e.preventDefault(), t.value = i(o, r, s, Uu()));
		}, m = () => {
			c?.(), f && t.value && s(l, t.value), n.value = "";
		};
		c?.(), document.addEventListener("pointermove", p), document.addEventListener("pointerup", m), document.addEventListener("pointercancel", m), c = () => {
			document.removeEventListener("pointermove", p), document.removeEventListener("pointerup", m), document.removeEventListener("pointercancel", m), c = null;
		};
	}
	function u(e) {
		e.target?.closest?.(Gu) || l(e, at, "move");
	}
	function d(e, t) {
		t.stopPropagation(), l(t, (t, n, r, i) => C(t, e, n, r, i), "resize");
	}
	let f = z(() => {
		let e = t.value;
		return e ? {
			left: `${e.left}px`,
			top: `${e.top}px`,
			width: `${e.width}px`,
			height: `${e.height}px`
		} : void 0;
	});
	return Vt(() => {
		c?.(), globalThis.removeEventListener?.("resize", a), globalThis.removeEventListener?.("orientationchange", a), o?.removeEventListener("resize", a), o?.removeEventListener("scroll", a);
	}), {
		rect: t,
		style: f,
		dragging: n,
		onBarPointerDown: u,
		onCornerPointerDown: d
	};
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var qu = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], Ju = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], Yu = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, Xu = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Zu = { id: "igs-bar-btns" }, Qu = { id: "igs-bar-pinned" }, $u = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], ed = ["innerHTML"], td = { class: "stgal-stage-body" }, nd = {
	key: 4,
	class: "stgal-empty"
}, rd = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, id = ["data-igs-dialog-skin"], ad = ["data-stgal-corner", "onPointerdown"], od = /* @__PURE__ */ G({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Ei(n.host, n.settings), a = zt(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = z(() => i.cast.value);
		U([
			i.steps,
			i.cursor,
			un
		], () => un.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let c = z(() => we(tt.value)), l = N(null);
		U([l, () => c.value.id], ([e], t, n) => {
			e && n(re(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let u = z(() => c.value.dread === void 0 ? void 0 : String(c.value.dread)), d = z(() => (gi.value, n.settings.reader.window)), f = z(() => x(d.value)), p = Ku(d), m = kt(() => document.getElementById("stgal-root")), h = z(() => {
			gi.value;
			let e = n.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		U(l, (e, t, n) => {
			if (!e) return;
			let r = () => {
				i.stageSize.value = {
					width: e.clientWidth,
					height: e.clientHeight
				};
			};
			if (r(), typeof ResizeObserver != "function") return;
			let a = new ResizeObserver(r);
			a.observe(e), n(() => a.disconnect());
		}, { flush: "post" });
		let g = N(S());
		U(g, (e) => w(e));
		let v = N(!1), y = z(() => i.layout.value === "adv"), b = z(() => !v.value && !!i.choices.value);
		U(() => i.layout.value, () => {
			v.value = !1;
		});
		let C = () => !!document.querySelector(".stgal-gallery-overlay"), T = Ki({
			hold: {
				active: () => E.isOpen(),
				release: () => E.dismiss()
			},
			host: n.host,
			store: i,
			dialogHidden: v,
			overlayOpen: () => i.indexTab.value !== "" || Z.value.open || C(),
			pageActive: () => document.visibilityState !== "hidden"
		}), E = Hu({
			store: i,
			settings: n.settings,
			still: () => !!T.skip.value || lo(),
			skipping: () => !!T.skip.value,
			layout: i.layout
		}), D = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: v,
			hasDialog: y,
			playback: T,
			fullscreen: m
		}, ee = z(() => T.skip.value ? T.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : T.auto.value ? T.pause.value ? `自动播放 · ${Wi[T.pause.value]}` : "自动播放" : ""), te = z(() => (pi.value, ot({
			settings: n.settings.toolbar,
			available: (e) => aa(e, D),
			dialogShown: y.value && !v.value && bi(i.current.value?.event)
		})));
		Lt(oa, {
			ctx: D,
			placement: te,
			align: z(() => (pi.value, n.settings.toolbar.dialogBarAlign))
		});
		let ne = z(() => (pi.value, n.settings.toolbar.plate)), O = z(() => {
			pi.value;
			let e = ut(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function ie() {
			vi() ? r("close") : k.value?.focus({ preventScroll: !0 });
		}
		let ae = N(null);
		function oe() {
			let e = l.value, t = ae.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = ce(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		U([l, () => c.value.id], () => void B(oe), { flush: "post" });
		let se = z(() => {
			switch (i.layout.value) {
				case "nvl": return Bo;
				case "log": return Jo;
				default: return Mo;
			}
		}), k = N(null), le = i.chosenLayout.value === "log" ? "adv" : i.chosenLayout.value;
		function ue(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return v.value ? v.value = !1 : T.advance(), !0;
				case "force-skip": return T.toggleSkip("all"), !0;
				case "log": return !i.autoLog.value && (i.chosenLayout.value === "log" ? i.setLayout(le) : (le = i.chosenLayout.value, i.setLayout("log")), !0);
				case "turn-first": return i.indexJump("first");
				case "turn-latest": return i.jumpToEnd(), !0;
			}
			let t = ia.get(e);
			return !t?.run || !aa(e, D) || t.disabled?.(D) ? !1 : (t.run(D), !0);
		}
		function de(e) {
			if (C()) return;
			let t = ea(e, k.value);
			if (t) {
				if (Z.value.open) t === "close" && (e.preventDefault(), ie());
				else if (i.indexTab.value) t === "close" && (e.preventDefault(), i.closeIndex());
				else if (Ji.has(t)) {
					if (!b.value) return;
					e.preventDefault(), t === "choice" ? i.choose(_(e.code)) : i.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && m.active.value ? (e.preventDefault(), m.exit()) : t === "close" && b.value && i.collapseChoices() ? (e.preventDefault(), k.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), ue(t));
			}
		}
		let fe = null;
		function pe() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		return It(() => {
			i.refresh(), fe = ln(n.host, () => void i.refresh()), document.addEventListener("keydown", de), document.addEventListener("visibilitychange", pe), k.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", i.flushProgress);
		}), Vt(() => {
			m.exit(), Z.value.open && vi(), T.dispose(), E.dispose(), i.flushProgress(), un.value?.stop(), fe?.(), document.removeEventListener("keydown", de), document.removeEventListener("visibilitychange", pe), window.removeEventListener("pagehide", i.flushProgress);
		}), (t, n) => (Y(), W("div", {
			ref_key: "overlayEl",
			ref: k,
			class: "stgal-overlay",
			"data-stgal-window": d.value,
			"data-stgal-fullscreen": j(m).active.value || void 0,
			"data-stgal-dragging": j(p).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [K("div", {
			ref_key: "stageEl",
			ref: l,
			class: M(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !g.value,
				"igs-dialog-hidden": v.value
			}]),
			"data-igs-dialog-skin": c.value.id,
			"data-igs-dread": u.value,
			"data-igs-bar-plate": ne.value,
			style: gt([
				O.value,
				h.value,
				j(m).active.value ? void 0 : j(p).style.value
			]),
			"data-stgal-auto": j(T).auto.value ? "1" : void 0,
			"data-stgal-skip": j(T).skip.value || void 0,
			"data-stgal-pause": j(T).pause.value || void 0
		}, [
			K("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[2] ||= (e) => j(m).active.value || j(p).onBarPointerDown(e)
			}, [
				n[4] ||= K("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				ee.value ? (Y(), W("span", Yu, P(ee.value), 1)) : V("", !0),
				K("div", Xu, [
					R(K("div", Zu, [(Y(!0), W(q, null, L(te.value.top, (e) => (Y(), J(ya, {
						id: e.id,
						key: e.id,
						ctx: D,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Ot, !g.value]]),
					K("div", Qu, [(Y(!0), W(q, null, L(te.value.pinned, (e) => (Y(), J(ya, {
						id: e.id,
						key: e.id,
						ctx: D,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))]),
					K("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: g.value ? "展开工具栏" : "收起工具栏",
						"aria-label": g.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !g.value,
						onClick: n[0] ||= (e) => g.value = !g.value,
						innerHTML: j(Q).toggleBar
					}, null, 8, $u),
					K("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[1] ||= (e) => r("close"),
						innerHTML: j(Q).close
					}, null, 8, ed)
				])
			], 32),
			K("main", td, [
				n[6] ||= K("div", {
					class: "igs-click-layer",
					"aria-hidden": "true"
				}, null, -1),
				o ? (Y(), J(j(a), {
					key: 0,
					scene: j(i).scene.value,
					cast: s.value
				}, null, 8, ["scene", "cast"])) : V("", !0),
				(Y(), J(Pt(se.value), { store: j(i) }, null, 8, ["store"])),
				b.value ? (Y(), J(Vu, {
					key: 1,
					store: j(i),
					settings: e.settings,
					"data-stgal-choice-layout": j(i).layout.value
				}, null, 8, [
					"store",
					"settings",
					"data-stgal-choice-layout"
				])) : V("", !0),
				Rt(Ru, { title: j(E) }, null, 8, ["title"]),
				Rt(sl, { store: j(i) }, null, 8, ["store"]),
				Rt(ll, { store: j(i) }, null, 8, ["store"]),
				j(i).indexTab.value ? (Y(), J(Pu, {
					key: 2,
					store: j(i)
				}, null, 8, ["store"])) : V("", !0),
				j(Z).open ? (Y(), J(il, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: j(i),
					onClose: ie
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : V("", !0),
				j(i).steps.value.length ? V("", !0) : (Y(), W("div", nd, "当前聊天没有可演出的内容。")),
				K("div", rd, [K("div", {
					ref_key: "probeEl",
					ref: ae,
					class: "igs-dialog",
					"data-igs-dialog-skin": c.value.id
				}, [...n[5] ||= [K("div", { class: "igs-text" }, "　", -1)]], 8, id)])
			]),
			f.value && !j(m).active.value ? (Y(!0), W(q, { key: 0 }, L(j(rt), (e) => (Y(), W("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => j(p).onCornerPointerDown(e, t),
				onClick: n[3] ||= I(() => {}, ["stop"])
			}, null, 40, ad))), 128)) : V("", !0)
		], 14, Ju)], 8, qu));
	}
}), sd = "stgal-root", cd = null, ld = null;
function ud() {
	return !!document.getElementById(sd);
}
function dd(e, t) {
	if (document.getElementById(sd)) return;
	let n = document.createElement("div");
	n.id = sd, document.body.appendChild(n), cd = Et(od, {
		host: e,
		settings: t,
		onClose: () => fd()
	}), cd.mount(n), ld = Sc(n);
}
function fd() {
	ld?.(), ld = null, cd &&= (cd.unmount(), null), document.getElementById(sd)?.remove();
}
// src/host/power.ts
var pd = /* @__PURE__ */ new Set();
function md(e) {
	return pd.add(e), () => pd.delete(e);
}
async function hd(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, A(e), n || fd();
		for (let e of pd) e(n);
		await Xn(e, t), await ft({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var gd = "stgal-qr", _d = "ST-Gal", vd = null, yd = null;
function bd() {
	yd?.remove(), yd = null;
}
function xd(e, t) {
	bd();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", bd);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), bd(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), yd = n;
}
function Sd() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Cd(e, t, n) {
	let r = document.createElement("div");
	r.id = gd, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${_d}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void hd(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void hd(e, t, !0)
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
		t.enabled ? n.openReader() : xd(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), xd(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), xd(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function wd(e, t, n) {
	let r = document.getElementById(gd);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Sd();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Cd(e, t, n))));
}
function Td(e, t, n) {
	if (vd) return;
	let r = () => wd(e, t, n);
	vd = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && vd.observe(i, {
		childList: !0,
		subtree: !0
	}), vd.observe(document.body, { childList: !0 }), md(() => document.getElementById(gd)?.stgalSync?.()), r();
}
function Ed(e, t, n) {
	wd(e, t, n);
}
// src/ui/settings-panel.ts
var Dd = "stgal-settings-panel", Od = [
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
function kd(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function Ad(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Dd)) return;
	let i = document.createElement("div");
	i.id = Dd, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${kd("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${kd("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${kd("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${kd("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${Od.map(([e, n]) => kd(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		hd(e, t, n.target.checked);
	}), md((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, A(e), Ed(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Cn(t), A(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, A(e), Xn(e, t);
	});
	for (let [n, , r] of Od) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, A(e), r === "sync" ? ft({
			host: e,
			settings: t
		}) : r === "shop" && vn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of Od) a(`mod-${e}`).checked = t.modules[e] === !0;
		Ed(e, t, n), ft({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var jd = !1;
async function Md(e, t) {
	if (jd) return 0;
	jd = !0;
	let n = 0;
	try {
		let r = (await Ut(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = _e(r.map((e) => Kt(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!on(e, o)) try {
				await Qt(e, t, o, ir(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		jd = !1;
	}
	return n;
}
function Nd(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Md(e, t);
	});
}
// src/main.ts
async function Pd() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = yn();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = Ze(e);
	xe(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), pe(t.theme), Yt(e, t);
	let n = {
		openReader: () => {
			t.enabled && dd(e, t);
		},
		closeReader: () => fd(),
		openSettings: () => {
			let n = ud();
			n || dd(e, t), _i({ closeReader: !n });
		}
	};
	Sn(e, t, n), Td(e, t, n), Ad(e, t, n), Zn(e, t), Nd(e, t), bn(), await ft({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Fd() {
	Pd();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Fd) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Fd, { once: !0 }) : Fd();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
