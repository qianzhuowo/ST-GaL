import { $ as e, A as t, B as n, C as r, Ct as i, D as a, Dt as o, E as s, Et as c, F as l, G as u, H as d, I as f, J as p, K as m, L as h, M as g, N as _, O as v, P as y, Q as b, R as x, S, St as ee, T as C, Tt as w, U as T, V as E, W as te, X as ne, Y as re, Z as ie, _ as ae, _n as oe, _t as se, a as ce, an as le, at as D, b as ue, bt as de, c as fe, cn as pe, ct as me, d as he, dn as ge, dt as _e, et as ve, f as ye, fn as be, ft as xe, g as Se, gn as Ce, gt as we, h as Te, hn as Ee, ht as De, i as Oe, in as O, it as ke, j as Ae, k as je, l as Me, ln as Ne, lt as Pe, m as Fe, mn as Ie, mt as Le, n as Re, nn as ze, nt as Be, o as Ve, on as He, ot as Ue, p as We, pn as Ge, pt as Ke, q as qe, r as k, rn as A, rt as Je, s as Ye, sn as Xe, st as Ze, t as Qe, tn as $e, tt as et, u as tt, un as nt, ut as rt, v as it, vn as at, vt as ot, w as st, wt as ct, x as lt, xt as ut, y as dt, yn as ft, yt as pt, z as mt } from "./modules/settings.js";
import { i as ht, r as gt, t as _t } from "./modules/registry.js";
import { T as j, et as M, m as N, p as vt, rt as P, tt as F, v as yt } from "./modules/reactivity.esm-bundler.js";
import { o as bt } from "./modules/nai.js";
import { _ as xt, c as St, d as Ct, h as wt, o as Tt, r as Et, t as Dt } from "./modules/store.js";
import { a as Ot, c as kt, d as I, i as At, l as jt, n as Mt, o as Nt, r as Pt, s as Ft, t as It } from "./modules/fullscreen.js";
import { D as Lt, E as L, M as Rt, N as R, S as zt, T as Bt, a as z, b as B, c as V, d as H, f as Vt, j as U, l as W, m as G, o as K, p as Ht, r as q, s as J, v as Ut, w as Y, x as Wt, y as Gt } from "./modules/runtime-core.esm-bundler.js";
import { n as Kt, r as qt, t as Jt } from "./modules/chat.js";
import { i as Yt } from "./modules/directive-tags.js";
import { a as Xt, c as Zt, d as Qt, f as $t, h as en, i as tn, l as nn, m as rn, n as an, p as on, r as sn, s as cn, t as ln, u as un } from "./modules/service.js";
import { r as dn } from "./modules/character-hook.js";
import { t as fn } from "./modules/events.js";
import { t as pn } from "./modules/bgm-hook.js";
import { n as mn, t as hn } from "./modules/item-hook.js";
import { n as gn, t as _n } from "./modules/challenge-hook.js";
import { n as vn, t as yn } from "./modules/mahjong-hook.js";
import { t as bn } from "./modules/live2d-hook.js";
import { t as xn } from "./modules/stats-hook.js";
// src/host/context.ts
function Sn() {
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
function Cn() {
	_t("hello", () => import("./modules/hello.js")), _t("state", () => import("./modules/state.js")), _t("gallery", () => import("./modules/gallery.js")), _t("items", () => import("./modules/items.js")), _t("bgm", () => import("./modules/bgm.js")), _t("profile", () => import("./modules/profile.js")), _t("stats", () => import("./modules/stats.js")), _t("live2d", () => import("./modules/live2d.js")), _t("challenge", () => import("./modules/challenge.js")), _t("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var wn = "stgal-wand-entry";
function Tn(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(wn)) return;
	let i = document.createElement("div");
	i.id = wn, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), En(t);
}
function En(e) {
	let t = document.getElementById(wn);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Dn = "igs-character-card", On = "igs-gen:", X = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function kn(e) {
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
function An(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var jn = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function Mn(e, t) {
	let n = [];
	for (let r of Object.values(X(e))) {
		let e = X(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = X(e.files), o = null;
		for (let n of jn) {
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
				let t = An(e[n]);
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
function Nn(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Dn} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: kn(n.library),
		images: Mn(n.images, i),
		moodGroups: Ne(n.moodGroups),
		timeGroups: Ne(n.timeGroups),
		weatherGroups: Ne(n.weatherGroups),
		spriteLayouts: X(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Pn(e) {
	return Nn(bt(e));
}
function Fn(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function In(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Ln(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = nt(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of pe(a)) if (e[t]) return {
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
function Rn(e, t, n, r, i = "") {
	let a = In(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Ln(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Ln(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function zn(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = nt(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function Bn(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Vn(e, t, n) {
	let r = Bn(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = zn(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = zn(r.weathers, n.weather, t.weatherGroups);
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
function Hn(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Un() {
	let e = N([]), t = N(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = Xe(t, i.moodGroups), n = Xe(n, i.timeGroups), r = Xe(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await St(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = Fn(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), Tt(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t) {
		for (let n of e.value) {
			let e = In(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function c(t) {
		let n = /* @__PURE__ */ new Set();
		for (let r of e.value) for (let e of r.library.characterAliases[t] ?? []) n.add(e);
		return [...n];
	}
	function l(e) {
		return nt(e, Xe(He, i().moodGroups)) ?? e;
	}
	function u(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = Rn(i.library, a, t, n, r);
			if (e.ref) return o(i, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function d(t) {
		if (!t.location && !t.time) return {
			url: null,
			pending: !1,
			timed: !1
		};
		let n = i();
		for (let r of e.value) {
			let e = Vn(r.library, n, t);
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
	function f(t) {
		if (!t.location && !t.time) return "";
		let n = i();
		for (let r of e.value) {
			let e = Vn(r.library, n, t);
			if (!e.ref) continue;
			let i = Fn(e.ref);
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
		} : o(i, On + n.slice(r + 1));
	}
	function m() {
		return e.value.map((e) => e.worldview ?? "").filter(Boolean);
	}
	function h() {
		for (let e of n.values()) URL.revokeObjectURL(e);
		n.clear();
	}
	return {
		packs: e,
		version: t,
		load: a,
		canonicalName: s,
		aliasesOf: c,
		moodGroup: l,
		sprite: u,
		background: d,
		backgroundRef: f,
		imageUrl: p,
		worldviews: m,
		dispose: h
	};
}
// src/prompt/inject.ts
var Wn = "ST-GaL", Gn = 1, Kn = 0, qn = 40, Jn = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Yn(e) {
	return e.length > qn ? `${e.slice(0, qn).join("、")}等` : e.join("、");
}
function Xn(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Yn(o)}）`), i.length && (s += `：表情 ${Yn(i)}`), a.length && (s += `；服装 ${Yn(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Yn(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Yn(n)}`), r.join("\n");
}
function Zn(e) {
	let t = Xn(e);
	return t ? `${Jn}\n${t}` : Jn;
}
function Qn(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? Zn(n) : "";
	r.setExtensionPrompt(Wn, i, Gn, t.prompt.depth, !1, Kn);
}
// src/prompt/sync.ts
async function $n(e, t) {
	let n = [];
	for (let t of Hn(e)) try {
		let e = await St(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Qn(e, t, n);
}
function er(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void $n(e, t)), $n(e, t);
}
function tr(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function nr(e, t = 3) {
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
var rr = Object.freeze({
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
function ir(e, t) {
	let n = Math.max(0, Math.min(3, Math.floor(t)));
	return n ? rr[e][n] : [];
}
function ar(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function or(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function sr(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(or(n)) : n.index > t && a.push(or(n)) : n.floor === r - 1 && n.index < t && i.push(or(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: it(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function cr(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function lr(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function ur(e) {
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
function dr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!Fe(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function fr(e, t, n, r = -1, i = dr(e)) {
	let a = e[t];
	if (!a || !Fe(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: cr(ur(a)),
		hash: c === void 0 ? "" : lr(c)
	};
}
function pr(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function mr(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function hr(e, t, n, r = dr(e)) {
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
	let o = r.get(a), s = o.map((t) => cr(ur(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && lr(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var gr = "stgal.reading:", _r = "stgal_reading", vr = "quick";
function yr() {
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
function br(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function xr(e) {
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
function Sr(e) {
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
var Cr = /^(https?:|\/|user\/|cg:|pack:)/;
function wr(e) {
	let t = Sr(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && Cr.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Tr = (e, t) => t.at - e.at;
function Er(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = wr(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Tr).slice(0, 10);
}
function Dr(e) {
	let t = yr();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = Sr(n.last), t.far = Sr(n.far);
	let r = xr(n.read);
	t.read = br(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = wr(n.quick);
	return t.quick = i ? {
		...i,
		key: vr
	} : null, t.slots = Er(n.slots), t;
}
var Or = (e, t) => e ? t && t.at > e.at ? t : e : t, kr = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Ar = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function jr(e, t) {
	let n = Dr(e), r = Dr(t), i = xr(n.read);
	for (let e of xr(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Ar(o.get(e.key), e));
	return {
		v: 1,
		last: Or(n.last, r.last),
		far: kr(n.far, r.far),
		read: br(i),
		partial: a,
		quick: Ar(n.quick, r.quick),
		slots: [...o.values()].sort(Tr).slice(0, 10)
	};
}
function Mr(e, t, n) {
	let r = Dr(e), i = (e) => !!(e && e.floor <= t), a = [...xr(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: br(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Nr(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = yr(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = br(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(gr + s, JSON.stringify(n)), o.localWrites++;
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
		return wr({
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
			if (g(), s = n, c = yr(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(gr + s);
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
				c = jr(t, n), n && (u = JSON.stringify(Dr(n)));
			}
			return l = xr(c.read), f++, p();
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
			let t = x(e, vr, c.quick?.name ?? "");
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
			s && (c = Dr(e), l = xr(c.read), y());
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
var Pr = "stgal.rewind", Fr = "已从此处开始新分支，原剧情保留在原聊天", Ir = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", Lr = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Rr = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, zr = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), Br = (e) => ({
	ok: !1,
	reason: e,
	text: Rr[e]
});
function Vr(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function Hr(e) {
	try {
		e?.removeItem(Pr);
	} catch {}
}
async function Ur(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = Jt(t.host);
	if (!a || !r) return Br("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return Br("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return Br("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return Br("swipe-changed");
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
			seed: Mr(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Pr, JSON.stringify(i));
	} catch {
		return Hr(r), Br("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return Hr(r), Br("branch-failed");
	let f = Vr(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Pr, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function Wr(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = Vr(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (Hr(n), null) : zr(e, String(r.from ?? "")) || r.branch && !zr(e, r.branch) ? null : (Hr(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function Gr(e) {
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
var Kr = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), qr = "stgal.index.group";
function Jr(e) {
	return Kr.some(([t]) => t === e) ? e : "place";
}
function Yr(e = globalThis.localStorage) {
	try {
		return Jr(e?.getItem(qr));
	} catch {
		return "place";
	}
}
function Xr(e, t = globalThis.localStorage) {
	try {
		t?.setItem(qr, e);
	} catch {}
}
var Zr = Object.freeze({
	chapter: 34,
	floor: 56
}), Qr = (e) => String(e).padStart(2, "0");
function $r(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${Qr(t.getMonth() + 1)}-${Qr(t.getDate())}`;
}
function ei(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? $r(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : $r(n);
}
function ti(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function ni(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? ti(e.day, n) : "" : t === "place" ? e.place : "";
}
function ri(e, t, n = /* @__PURE__ */ new Set(), r = $r(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = ni(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function ii(e, t = Zr) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function ai(e, t, n, r, i = 8) {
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
function oi(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function si(e, t, n, r = $r(Date.now())) {
	let i = ri(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function ci(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function li(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/host/input.ts
var ui = "#send_textarea", di = "#send_but";
function fi(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function pi(e, t, n = document) {
	let r = n.querySelector(ui);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(di);
		return t ? (fi(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return fi(r, e), { ok: !0 };
}
function mi(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var hi = [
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
}), gi = N(0), _i = N(0), vi = N(0), yi = N(0);
function bi(e = {}) {
	let t = Z.value;
	Z.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function xi() {
	let { closeReader: e } = Z.value;
	return Z.value = {
		...Z.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/ui/reader-store.ts
var Si = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Ci(e) {
	return !e || !Si.has(e.kind);
}
function wi(e) {
	return Nr({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => Jt(e),
			read: () => e.ctx().chatMetadata?.[_r],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[_r] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[_r] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function Ti(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var Ei = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", Di = "已找回最接近的位置", Oi = "10/10";
function ki(e, n, r = wi(e)) {
	let i = yt([]), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = (e) => a.get(e), c = N(-1), l = N(n.layout), u = N({
		width: 0,
		height: 0
	}), d = z(() => (yi.value, Ve(n.reader.autoLog, u.value.width))), f = z(() => d.value ? "log" : l.value), p = () => (yi.value, n.reader.perTap), m = N(!0), h = Un(), g = yt(/* @__PURE__ */ new Map()), _ = N(0), v = N(0), y = N(null), b = N(0), x = !1, S = null, ee = z(() => c.value >= 0 ? i.value[c.value] ?? null : null), C = z(() => dr(i.value)), w = z(() => fr(i.value, c.value, s, -1, C.value)), T = z(() => new Set(i.value.filter((e) => e.isUser).map((e) => e.floor))), E = (e) => {
		let t = w.value;
		return t ? mr(C.value, t.floor, e, (e) => T.value.has(e)) : -1;
	}, te = z(() => (w.value?.page ?? 0) <= 0), ne = z(() => !w.value || w.value.page >= w.value.total - 1), re = z(() => E(-1) >= 0), oe = z(() => E(1) >= 0);
	function se() {
		if (!x) return;
		let t = fr(i.value, c.value, s, qt(e), C.value);
		t && (r.note({
			...t,
			streaming: t.floor === qt(e)
		}), v.value++);
	}
	function ce() {
		x = !0;
	}
	let le = z(() => it(i.value, c.value)), D = z(() => Se(i.value, c.value) < 0), ue = z(() => ae(i.value, c.value) < 0), de = z(() => i.value.slice(0, c.value + 1).filter((e) => e.event.kind !== "scene")), fe = z(() => tr(u.value.width, u.value.height)), pe = z(() => {
		let e = [];
		for (let t = 0; t <= c.value && t < i.value.length; t++) {
			let n = i.value[t]?.event;
			n && e.push(n);
		}
		return nr(e, fe.value);
	}), me = z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= c.value && t < i.value.length; t++) {
			let n = i.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let r = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || r?.mood || "",
				outfit: n.outfit || r?.outfit || dn(n.character)
			});
		}
		return e;
	});
	function ge(e) {
		if (!e) return null;
		let t = me.value.get(e);
		return h.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let _e = {
		url: null,
		timed: !1,
		scene: ye
	}, ve = z(() => {
		let e = h.background(le.value);
		return e.pending || (_e = {
			url: e.url,
			timed: e.timed,
			scene: le.value
		}), _e;
	}), be = z(() => ve.value.url), xe = z(() => {
		_i.value;
		let e = ve.value;
		return ie({
			settings: n.scene.grade,
			...e.scene,
			timedBackground: e.timed
		});
	});
	function Ce(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: g.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function we(t) {
		let n = Ce(t);
		if (!n) return null;
		_.value;
		let r = ln(e, n);
		return {
			target: n,
			url: r ? an(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: sn.get(Xt(n)) ?? null
		};
	}
	async function Ee(t) {
		let r = Ce(t);
		if (r) try {
			await tn(e, n, r, sr(i.value, t.index));
		} finally {
			_.value++;
		}
	}
	let De = yt(null);
	function Oe(e, t, n) {
		let r = i.value[e];
		De.value = {
			index: e,
			from: t,
			fresh: n && !!r && !St(r)
		};
	}
	function O(e, t = !1) {
		e < 0 || e >= i.value.length || (ce(), y.value = null, Et.value = -1, Dt.value = -1, Oe(e, c.value, t), c.value = e, m.value = Se(i.value, e) < 0, se());
	}
	function ke() {
		return f.value === "log" ? tt(i.value, c.value, p()) : Se(i.value, c.value);
	}
	function je() {
		let e = ke();
		e >= 0 ? O(e, !0) : (ce(), m.value = !0);
	}
	function Me() {
		let e = f.value === "log" ? he(i.value, c.value, p()) : ae(i.value, c.value);
		e >= 0 && O(e), m.value = !1;
	}
	function Ne() {
		let e = E(-1);
		e >= 0 && O(pr(C.value, e, "first"));
	}
	function Pe() {
		let e = E(1);
		e >= 0 && O(pr(C.value, e, "first"));
	}
	function Fe() {
		let e = w.value;
		e && O(pr(C.value, e.floor, "first"));
	}
	function Ie() {
		let e = w.value;
		e && O(pr(C.value, e.floor, "last"));
	}
	function Le() {
		O(Te(i.value)), m.value = !0;
	}
	function Re() {
		let e = y.value;
		e && O(e.index);
	}
	function ze() {
		y.value && (y.value = null, ce(), se());
	}
	function Be(t) {
		l.value = t, n.layout = t, k(e);
	}
	async function He() {
		await h.load(Hn(e));
		let t = await Kt(e), n = m.value ? null : fr(i.value, c.value, s, qt(e), C.value), l = Jt(e), u = l !== S;
		g.value = new Map(t.map((e) => [e.index, e.swipeId]));
		let d = [...t].reverse().find((e) => !e.isSystem);
		Ct.value = d ? {
			index: d.index,
			isUser: d.isUser
		} : null, wt.value = qt(e) >= 0 || mi(), a = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), o = new Map(t.map((e) => [e.index, ei(e.sendDate)])), _.value++;
		let f = t.filter((e) => !e.isSystem).map((e) => {
			let t = Yt(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = h.canonicalName(e.character));
			return t;
		}), p = We(f);
		if (u) {
			S = l, Tt.value = "", Et.value = -1, x = !1, m.value = !0, r.open(l);
			let e = Wr(l);
			if (e && r.replace(e.seed), v.value++, b.value++, i.value = p, De.value = null, c.value = Te(p), e) {
				let t = hr(p, e.pos, s, C.value);
				t.index >= 0 ? O(t.index) : ce(), A(Fr);
				return;
			}
			Ue();
		} else if (i.value = p, m.value || c.value >= p.length) {
			let e = c.value, t = Te(p);
			t !== e && t >= 0 && Oe(t, e, !0), c.value = t, se();
		} else if (n) {
			let e = hr(p, n, s, C.value);
			e.index >= 0 && e.index !== c.value && (De.value = null, c.value = e.index);
		}
	}
	function Ue() {
		y.value = null;
		let e = r.last(), t = hr(i.value, e, s, C.value), n = w.value?.floor ?? -1;
		t.index < 0 || n < 0 ? ce() : t.floor >= n ? (De.value = null, c.value = t.index, m.value = Se(i.value, t.index) < 0, ce()) : y.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function Ge() {
		r.flush();
	}
	let Ke = N(null), qe = 0;
	function A(e) {
		Ke.value = {
			id: ++qe,
			text: e
		};
	}
	let Je = N("");
	function Ye(e = "floors") {
		Je.value = e;
	}
	function Xe() {
		Je.value = "";
	}
	function Ze(e) {
		e < 0 || (Xe(), O(e));
	}
	function Qe() {
		let t = ee.value;
		if (!t) return "";
		for (let n = c.value; n >= 0; n--) {
			let r = i.value[n];
			if (!r || r.floor !== t.floor) break;
			if (r.event.kind !== "image") continue;
			let a = Ce(r), o = a ? ln(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return h.backgroundRef(le.value);
	}
	function $e() {
		let t = w.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === qt(e) ? "" : t.hash,
			thumb: Qe(),
			place: le.value.location,
			swipe: g.value.get(t.floor) ?? null
		} : null;
	}
	let et = z(() => (b.value, r.quick())), nt = z(() => (b.value, r.slots()));
	function rt() {
		b.value++, v.value++;
	}
	function at() {
		let e = $e(), t = e ? r.quickSave(e) : null;
		return rt(), A(t?.ok ? `已快速存档：${Ti(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function ot(e) {
		let t = $e();
		if (!t) return A("存档失败：当前没有可存的位置"), null;
		let n = r.saveSlot(t, e);
		return rt(), n.ok ? A(e ? `已覆盖：${n.slot.name || Ti(n.slot)}` : `已存档：${Ti(n.slot)}`) : A(n.reason === "full" ? `档位已满（${Oi}），请覆盖或删除旧档` : "存档失败"), n.ok ? n.slot : null;
	}
	function st(e, t) {
		let n = r.renameSlot(e, t);
		return rt(), n;
	}
	function ct(e) {
		let t = r.removeSlot(e);
		return rt(), t && A("已删除存档"), t;
	}
	function lt(e) {
		if (!e) return A("还没有快速存档"), !1;
		let t = hr(i.value, e, s, C.value);
		if (t.index < 0) return A("当前聊天没有可演出的内容"), !1;
		Ze(t.index);
		let n = [];
		t.reason !== "exact" && n.push(Di);
		let r = g.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && r != null && r !== e.swipe && n.push(Ei), n.length && A(n.join("；")), !0;
	}
	function ut() {
		return lt(r.quick());
	}
	let dt = N(!1);
	async function ft(t, n = !1) {
		dt.value = !0;
		try {
			let i = await Ur(t, {
				host: e,
				data: () => r.data(),
				useCurrentSwipe: n
			});
			return i.ok && Xe(), i;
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
		return e ? e.startsWith("cg:") ? an(e.slice(3)) : h.imageUrl(e).url : null;
	}
	let ht = z(() => {
		let e = [], t = "", n = -1;
		for (let r of i.value) r.event.kind === "scene" ? r.event.location && (t = r.event.location) : r.event.kind !== "bgm" && r.floor !== n && (n = r.floor, e.push({
			floor: r.floor,
			isUser: r.isUser,
			place: t,
			day: o.get(r.floor) ?? ""
		}));
		return e;
	}), gt = null, _t = /* @__PURE__ */ new Map();
	function j(e) {
		gt !== i.value && (_t.clear(), gt = i.value);
		let t = _t.get(e);
		if (t) return t;
		let n = C.value.get(e) ?? [], r = "", a = "";
		for (let e of n) {
			let t = Gr(i.value[e]);
			if (!r && t.label && (r = t.label), !a && t.text && (a = t.text), r && a) break;
		}
		let o = n.length ? i.value[n[0]] : void 0, s = {
			speaker: r || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return _t.set(e, s), s;
	}
	function M(e) {
		return (C.value.get(e) ?? []).map((e, t) => {
			let n = i.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...Gr(n)
			};
		});
	}
	function vt(e) {
		return v.value, r.floorState(e);
	}
	function P(e) {
		v.value;
		let t = (C.value.get(e) ?? []).findIndex((t, n) => !r.isPageRead(e, n));
		return t < 0 ? 0 : t;
	}
	let F = z(() => (v.value, ci(ht.value, r.far()?.floor ?? null, (e) => r.floorState(e))));
	function bt(e, t = 0) {
		let n = C.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function xt(e) {
		let t = ht.value, n = -1;
		if (e === "resume") n = y.value?.index ?? hr(i.value, r.last(), s, C.value).index;
		else if (e === "first") n = t.length ? bt(t[0].floor) : -1;
		else if (e === "latest") n = t.length ? bt(t[t.length - 1].floor) : -1;
		else {
			let e = F.value;
			e != null && (n = bt(e, P(e)));
		}
		return n < 0 ? !1 : (Ze(n), !0);
	}
	function St(e) {
		v.value;
		let t = C.value.get(e.floor), n = t ? t.indexOf(e.index) : -1;
		return n >= 0 && r.isPageRead(e.floor, n);
	}
	let Ct = yt(null), wt = N(!1), Tt = N(""), Et = N(-1), Dt = N(-1), Ot = z(() => {
		vi.value;
		let e = w.value;
		return e ? Ae(i.value, e.floor, a.get(e.floor), n.choices.bodyFallback) : null;
	});
	function kt(e) {
		return `${e.floor}:${g.value.get(e.floor) ?? 0}:${e.options.join("")}`;
	}
	let I = z(() => {
		let e = Ot.value, n = w.value, r = Ct.value;
		return !e || !n || !r || !t({
			floor: n.floor,
			atFloorEnd: ne.value,
			latestFloor: r.index,
			latestIsUser: r.isUser,
			generating: wt.value
		}) || Tt.value === kt(e) || Et.value === c.value ? null : e;
	});
	function At() {
		return I.value ? (Et.value = c.value, Dt.value = -1, !0) : !1;
	}
	function jt(e) {
		let t = I.value;
		if (!t) return !1;
		let n = t.options.length;
		return Dt.value = Dt.value < 0 ? e > 0 ? 0 : n - 1 : (Dt.value + e + n) % n, !0;
	}
	function Mt(e) {
		let t = I.value, r = t?.options[e];
		if (!t || r == null) return !1;
		let i = n.choices.clickAction, a = pi(r, i);
		return a.ok ? (Tt.value = kt(t), Dt.value = -1, i === "fill" && A("已填入酒馆输入框"), !0) : (A(`选项没有发出：${a.reason}`), !1);
	}
	return {
		steps: i,
		cursor: c,
		layout: f,
		chosenLayout: l,
		autoLog: d,
		stageSize: u,
		follow: m,
		arrival: De,
		current: ee,
		scene: le,
		cast: pe,
		castCapacity: fe,
		visibleHistory: de,
		atEnd: D,
		atStart: ue,
		position: w,
		atFloorStart: te,
		atFloorEnd: ne,
		hasPrevTurn: re,
		hasNextTurn: oe,
		assets: h,
		looks: me,
		spriteUrl: ge,
		backgroundUrl: be,
		grade: xe,
		cgView: we,
		generateCgAt: Ee,
		go: O,
		next: je,
		nextTarget: ke,
		prev: Me,
		prevTurn: Ne,
		nextTurn: Pe,
		firstPage: Fe,
		lastPage: Ie,
		jumpToEnd: Le,
		setLayout: Be,
		refresh: He,
		progress: r,
		readVersion: v,
		resumeOffer: y,
		acceptResume: Re,
		dismissResume: ze,
		flushProgress: Ge,
		isStepRead: St,
		notice: Ke,
		notify: A,
		indexTab: Je,
		openIndex: Ye,
		closeIndex: Xe,
		jumpTo: Ze,
		quickSlot: et,
		saveSlots: nt,
		saveInput: $e,
		indexFloors: ht,
		floorSummary: j,
		recallLines: M,
		floorState: vt,
		farUnreadFloor: F,
		floorStart: bt,
		indexJump: xt,
		pagesByFloor: C,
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
		latestFloor: Ct,
		generating: wt,
		choiceSet: Ot,
		choices: I,
		choiceFocus: Dt,
		collapseChoices: At,
		moveChoiceFocus: jt,
		choose: Mt
	};
}
// src/reading/playback.ts
var Ai = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), ji = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), Mi = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ni = Object.freeze({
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
}), Pi = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), Fi = "stgal.playback";
function Ii() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var Li = (e, t) => e.some(([e]) => e === t);
function Ri(e) {
	let t = e && typeof e == "object" ? e : {}, n = Ii();
	return {
		typeSpeed: Li(Ai, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: Li(Mi, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: Li(Pi, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function zi(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(Fi);
		return Ri(t ? JSON.parse(t) : null);
	} catch {
		return Ii();
	}
}
var Bi = N(zi());
function Vi(e, t = globalThis.localStorage) {
	let n = Ri({
		...Bi.value,
		...e
	});
	Bi.value = n;
	try {
		t?.setItem(Fi, JSON.stringify(n));
	} catch {}
	return n;
}
function Hi(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function Ui(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function Wi(e, t) {
	let n = Ni[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function Gi(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function Ki(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/playback.ts
var qi = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), Ji = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function Yi(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? Ji, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = N(null), s = null, c = 0, l = 0;
	function u() {
		s != null && i.clear(s), s = null;
	}
	function d() {
		return Hi(t.current.value?.event);
	}
	function f() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = Ui(d()), r = Gi(i.now() - c, l, n);
		r >= n ? o.value = null : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(f, Math.max(16, l)));
	}
	function p() {
		u(), o.value = null;
		let e = t.current.value;
		l = ji[Bi.value.typeSpeed], e && l > 0 && !v.value && !a() && (Ui(Hi(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, s = i.set(f, Math.max(16, l))));
	}
	function m() {
		return o.value ? (u(), o.value = null, !0) : !1;
	}
	function h(e) {
		let t = Hi(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : Ki(t, n.shown);
	}
	let g = z(() => o.value !== null && o.value.index === t.cursor.value), _ = N(!1), v = N(""), y = N(""), b = null, x = null, S = -1;
	function ee() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? qt(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function C(e) {
		b != null && i.clear(b), b = i.set(T, e);
	}
	function w() {
		b != null && i.clear(b), b = null, x = null, y.value = "";
	}
	function T() {
		if (b = null, v.value) return te();
		if (_.value) return E();
	}
	function E() {
		let e = ee();
		if (y.value = e, e || g.value) return x = null, C(e ? 200 : 60);
		let n = i.now();
		x ??= n;
		let r = Wi(Bi.value.autoSpeed, Ui(d())) - (n - x);
		if (r > 0) return C(Math.min(200, r));
		x = null, t.next(), C(60);
	}
	function te() {
		let e = ee();
		if (e) {
			let n = v.value;
			ie(), e === "end" || e === "generating" ? t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读") : e === "choice" && t.notify("已停在选项处");
			return;
		}
		let n = t.steps.value, r = t.nextTarget();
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
	function re(t) {
		e.hold?.release(), _.value = !1, w(), m(), v.value = t, C(0);
	}
	function ie() {
		v.value && (v.value = "", w(), _.value && C(0));
	}
	function ae(e = Bi.value.skipMode) {
		v.value === e ? ie() : re(e);
	}
	function oe() {
		v.value ? ie() : e.hold?.release() || m() || t.next();
	}
	let se = U(() => t.cursor.value, (e) => {
		x = null, v.value && e !== S && ie(), p();
	}, { flush: "sync" }), ce = U(() => Bi.value.typeSpeed, (e) => {
		ji[e] <= 0 && m();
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
var Xi = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), Zi = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), Qi = Object.freeze([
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
		keys: Xi,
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
]), $i = new Map(Qi.flatMap((e) => e.keys.map((t) => [t, e.action]))), ea = {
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
function ta(e) {
	return e.split("+").map((e) => ea[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function na(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function ra(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (na(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = $i.get(i) ?? null;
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
}), ia = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), aa = (e) => () => e, $ = (e) => () => e, oa = [
	{
		id: "first-turn",
		title: aa("目录（续读、跳到某楼、回想、存档）"),
		icon: $(Q.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: aa("上一轮"),
		icon: $(Q.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: aa("第一页"),
		icon: $(Q.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: aa("上一页"),
		icon: $(Q.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: aa("下一页"),
		icon: $(Q.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: aa("最后一页"),
		icon: $(Q.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: aa("下一轮"),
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
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Bi.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: $(ia.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: aa("快速存档"),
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
		title: aa("CG 图库"),
		icon: $(ia.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? ia.hideOn : Q.hide,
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
		icon: aa(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? ia.fullscreenExit : ia.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: aa("对话框皮肤"),
		icon: $(ia.skin)
	},
	{
		id: "profile",
		title: aa("人物资料"),
		icon: $(ia.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "settings",
		title: aa("设置"),
		icon: $(Q.settings),
		pressed: () => Z.value.open,
		run: () => Z.value.open ? void xi() : bi()
	}
];
for (let e of oa) if (!ot.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var sa = new Map(oa.map((e) => [e.id, e]));
function ca(e, t) {
	let n = sa.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var la = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function ua(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function da(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${ua(n)}</option>`;
	return t(ge, "跟随皮肤") + Ee.map((e) => t(e.key, e.label)).join("");
}
function fa(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${Ce.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${ua(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${ua(oe(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${da(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${da(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${ua(t.customCss)}</textarea>
        </details>
    `;
}
function pa(e, t, n) {
	t.theme = Ie({
		...t.theme,
		...n
	}), Ge(t.theme), k(e);
}
function ma(e, t, n) {
	let r = (e) => pa(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", oe(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var ha = [
	"id",
	"aria-label",
	"data-act"
], ga = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], _a = [
	"id",
	"title",
	"data-act"
], va = ["innerHTML"], ya = ["aria-label", "value"], ba = ["value", "title"], xa = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Sa = /* @__PURE__ */ G({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = z(() => sa.get(t.id)), r = z(() => n.value.title(t.ctx)), i = z(() => n.value.pressed?.(t.ctx)), a = z(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			pa(n, r, { skin: e.target.value });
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
		}, P(t.label), 9, ga)), 64))], 10, ha)) : n.value.kind === "skin" ? (Y(), W("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: M(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [K("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, va), K("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: j(be),
			onChange: s,
			onKeydown: c[0] ||= I(() => {}, ["stop"])
		}, [(Y(!0), W(q, null, L(j(Ce), (e) => (Y(), W("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, P(e.name), 9, ba))), 128))], 40, ya)], 10, _a)) : (Y(), W("button", {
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
		}, null, 10, xa));
	}
}), Ca = ["data-stgal-cg-slot", "data-stgal-cg-state"], wa = ["src", "title"], Ta = {
	key: 1,
	class: "stgal-cg-status"
}, Ea = /* @__PURE__ */ G({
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
		}, null, 8, wa)) : V("", !0), i.value === "done" ? e.variant === "stage" ? (Y(), W("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: I(o, ["stop"])
		}, "↻")) : V("", !0) : (Y(), W("div", Ta, [K("span", null, P(a.value), 1), i.value === "empty" || i.value === "error" ? (Y(), W("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: I(o, ["stop"])
		}, P(i.value === "error" ? "重试" : "生成插图"), 1)) : V("", !0)]))], 10, Ca));
	}
}), Da = ["data-stgal-item"], Oa = { class: "stgal-item-icon" }, ka = ["src"], Aa = { key: 1 }, ja = { class: "stgal-item-info" }, Ma = { class: "stgal-item-title" }, Na = { key: 0 }, Pa = {
	key: 0,
	class: "stgal-item-note"
}, Fa = ["disabled"], Ia = {
	key: 2,
	class: "stgal-item-error"
}, La = /* @__PURE__ */ G({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = N(!1), r = N(""), i = z(() => (mn.value, hn.value?.url(t.item.name) ?? null)), a = z(() => !!hn.value && !mn.value[t.item.name]);
		async function o() {
			if (hn.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await hn.value.draw(t.item.name, t.item.note);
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
		}, [K("div", Oa, [i.value ? (Y(), W("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, ka)) : (Y(), W("span", Aa, "🎁"))]), K("div", ja, [
			K("div", Ma, [
				s[0] ||= H("获得 ", -1),
				K("b", null, P(e.item.name), 1),
				s[1] ||= H(),
				e.item.count > 1 ? (Y(), W("span", Na, "×" + P(e.item.count), 1)) : V("", !0)
			]),
			e.item.note ? (Y(), W("div", Pa, P(e.item.note), 1)) : V("", !0),
			a.value ? (Y(), W("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: I(o, ["stop"])
			}, P(n.value ? "正在画…" : "画物品图"), 9, Fa)) : V("", !0),
			r.value ? (Y(), W("div", Ia, "出图失败：" + P(r.value), 1)) : V("", !0)
		])], 10, Da));
	}
}), Ra = ["data-stgal-challenge", "data-phase"], za = { class: "stgal-challenge-info" }, Ba = { class: "stgal-challenge-title" }, Va = { class: "stgal-challenge-meta" }, Ha = { key: 0 }, Ua = { key: 1 }, Wa = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Ga = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Ka = {
	key: 2,
	class: "stgal-challenge-outcome"
}, qa = /* @__PURE__ */ G({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (gn.value, _n.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			_n.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (Y(), W("div", {
			class: M(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "⚔", -1), K("div", za, [
			K("div", Ba, [r[0] ||= H("挑战 ", -1), K("b", null, P(e.challenge.event), 1)]),
			K("div", Va, [e.challenge.domain ? (Y(), W("span", Ha, P(e.challenge.domain), 1)) : V("", !0), e.challenge.difficulty ? (Y(), W("span", Ua, "难度：" + P(e.challenge.difficulty), 1)) : V("", !0)]),
			n.value?.phase === "settled" ? (Y(), W("div", Wa, "结果：" + P(n.value.outcome), 1)) : n.value?.phase === "pending" ? (Y(), W("div", Ga, "已打完（" + P(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (Y(), W("div", Ka, "扩展更新后这局无法继续，只能重打")) : V("", !0),
			i.value ? (Y(), W("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: I(a, ["stop"])
			}, P(i.value), 1)) : V("", !0)
		])], 10, Ra));
	}
}), Ja = ["data-phase"], Ya = { class: "stgal-challenge-info" }, Xa = { class: "stgal-challenge-meta" }, Za = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Qa = {
	key: 1,
	class: "stgal-challenge-outcome"
}, $a = {
	key: 2,
	class: "stgal-challenge-outcome"
}, eo = {
	key: 3,
	class: "stgal-challenge-outcome"
}, to = /* @__PURE__ */ G({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (vn.value, yn.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = z(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			yn.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (Y(), W("div", {
			class: M(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "🀄", -1), K("div", Ya, [
			r[0] ||= K("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			K("div", Xa, [K("span", null, "对手：" + P(a.value), 1)]),
			n.value?.phase === "settled" ? (Y(), W("div", Za, "结果：" + P(n.value.note), 1)) : n.value?.phase === "pending" ? (Y(), W("div", Qa, "已打完（" + P(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (Y(), W("div", $a, P(n.value.note), 1)) : n.value?.phase === "stale" ? (Y(), W("div", eo, "扩展更新后这局无法继续，只能重开")) : V("", !0),
			i.value ? (Y(), W("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: I(o, ["stop"])
			}, P(i.value), 1)) : V("", !0)
		])], 10, Ja));
	}
});
// src/modules/live2d/frame.ts
function no(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + ro.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function ro(e) {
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
var io = ["srcdoc", "data-stgal-live2d-ready"], ao = 45e3, oo = /* @__PURE__ */ G({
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
		let n = e, r = t, i = N(null), a = N(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = no(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return zt(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), ao), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), U(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), Wt(() => {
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
		}, null, 10, io));
	}
});
// src/skins/slice-scale.ts
function so(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function co(e) {
	let t = () => so(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/sprite-stage.ts
var lo = "cubic-bezier(.2,.7,.3,1)", uo = 180, fo = 1500;
function po() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
var mo = vt(/* @__PURE__ */ new Map()), ho = /* @__PURE__ */ new Set();
async function go(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, fo))]), !t.naturalWidth || !t.naturalHeight) return null;
	let n = Math.max(1, Math.round(t.naturalHeight * 48 / t.naturalWidth)), r = document.createElement("canvas");
	r.width = 48, r.height = n;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) return null;
	i.drawImage(t, 0, 0, 48, n);
	try {
		return rt(i.getImageData(0, 0, 48, n).data, 48, n);
	} catch {
		return null;
	}
}
function _o(e) {
	!e || mo.has(e) || ho.has(e) || (ho.add(e), go(e).then((t) => {
		mo.set(e, _e(t));
	}).finally(() => ho.delete(e)));
}
function vo(e, t) {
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
function yo(t) {
	let { store: n, settings: r, playback: i, root: a, layout: o } = t, s = z(() => (_i.value, r.sprite)), c = () => !!i.skip.value || po(), l = z(() => n.current.value?.event ?? null), u = z(() => {
		let e = l.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), d = z(() => Hi(l.value ?? void 0)), f = z(() => {
		let e = n.steps.value;
		for (let t = Math.min(n.cursor.value, e.length - 1); t >= 0; t--) {
			let n = e[t]?.event;
			if (n?.kind === "say" || n?.kind === "thought") return n.character;
		}
		return null;
	}), p = z(() => {
		let e = n.cast.value, t = ir(o, e.length);
		return e.map((e, n) => ({
			actor: e,
			index: n,
			x: t[n],
			side: ar(t[n])
		}));
	});
	function m(e) {
		return p.value.find((t) => t.actor === e)?.x ?? null;
	}
	function h(e) {
		return we(e, u.value, d.value, n.assets.aliasesOf(e));
	}
	let g = z(() => {
		let e = s.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function _(e) {
		if (!e) return {};
		let t = m(e), r = f.value, i = r ? m(r) : null, a = h(e), o = Ue(e), c = s.value.plantFeet ? n.spriteUrl(e) : null, l = c ? mo.get(c) ?? 0 : 0;
		return {
			"--stgal-seat-x": String(t ?? 50),
			"z-index": a === "speaker" ? "3" : a === "called" ? "2" : "1",
			"--igs-sprite-dim": b(a, n.grade.value),
			"--igs-sprite-lean": `${t != null && e !== r ? xe(t, i) : 0}deg`,
			"--igs-cast-breathe": `${o.period}s`,
			"--igs-cast-breathe-delay": `${o.delay}s`,
			"--igs-sprite-feet": String(l)
		};
	}
	function v(e) {
		let t = p.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	U(() => s.value.plantFeet ? n.cast.value.map((e) => n.spriteUrl(e)) : [], (e) => e.forEach(_o), { immediate: !0 });
	function y(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return a.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function x(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!s.value.motion.enterExit || c() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = Pe(r), a = me(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: lo,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: lo,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function S(e, t) {
		x(e, !0, t);
	}
	function ee(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), x(e, !1, t);
	}
	let C = [];
	function w() {
		for (let e of C) try {
			e.cancel();
		} catch {}
		C = [];
	}
	U(() => ({
		cursor: n.cursor.value,
		cast: n.cast.value
	}), async (t, r) => {
		if (t.cursor === r.cursor) return;
		w();
		let i = n.arrival.value;
		if (!i || i.index !== t.cursor || !i.fresh) return;
		let a = l.value, o = u.value;
		if (!o || !a || c()) return;
		let d = !r.cast.includes(o), f = Le({
			speaker: o,
			kind: a.kind === "say" || a.kind === "thought" ? a.kind : "other",
			mood: a.kind === "say" || a.kind === "thought" ? a.mood : "",
			entered: d
		}, s.value);
		if (!f) return;
		await B();
		let p = y(o);
		if (!p || p.hasAttribute("data-stgal-live2d")) return;
		let m = p.querySelector(".stgal-sprite-img") ?? p, h = f.type === "action" ? ve[f.kind] : e, g = vo(m, h);
		f.type === "action" && p.setAttribute("data-igs-sprite-action", f.kind), g && (C.push(g), g.onfinish = () => {
			h.fill || p.removeAttribute("data-igs-sprite-action");
		});
	}), U(() => n.cursor.value, () => {
		a.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), U(() => n.cast.value.map((e) => ({
		actor: e,
		url: n.spriteUrl(e)
	})), async (e, t) => {
		if (!s.value.motion.emotionFade || c()) return;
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
				let t = y(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: uo,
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
	return U(() => p.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!s.value.motion.enterExit || c()) {
			E();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of p.value) {
			let n = y(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await B();
			for (let [t, n] of e) {
				let e = y(t);
				if (!e || typeof e.animate != "function") continue;
				T.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: lo,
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
	}), U(() => i.skip.value, (e) => {
		e && E();
	}), Wt(() => {
		w(), E();
	}), {
		sprite: s,
		seats: p,
		rootAttrs: g,
		spriteStyle: _,
		seatAttrs: v,
		tierOf: h,
		onEnter: S,
		onLeave: ee
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var bo = ["data-stgal-grade"], xo = ["data-stgal-transition", "data-stgal-grade"], So = ["data-stgal-grade"], Co = 1500, wo = /* @__PURE__ */ G({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = Ut(la).ctx, r = z(() => (_i.value, n.settings.scene)), i = yt({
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
			let c = !!n.playback.skip.value || po(), l = d({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			i.value = x(i.value, e, l, o?.[2] ?? null), i.value.ghost && f(i.value.ghost.token, e);
		});
		let o = z(() => r.value.grade.enabled), s = (e) => ({
			"data-stgal-grade": o.value ? e?.key ?? "" : void 0,
			style: ne(e)
		}), c = N(null), l = N(null);
		function u(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, Co))]);
		}
		async function f(e, t) {
			await B(), await u(t);
			let n = i.value.ghost, r = c.value;
			if (!n || n.token !== e || !r) return;
			let a = [];
			for (let e of qe(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? l.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					a.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(a.map((e) => e.finished)).catch(() => null), i.value = mt(i.value, e);
		}
		let p = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (Y(), W(q, null, [K("div", {
			class: M(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [i.value.url ? (Y(), W("div", {
			key: 0,
			class: M(["stgal-bg-img", `stgal-${e.variant}-bg`]),
			"data-stgal-grade": s(e.store.grade.value)["data-stgal-grade"],
			style: F({
				backgroundImage: p(i.value.url),
				...s(e.store.grade.value).style
			})
		}, null, 14, bo)) : V("", !0), i.value.ghost ? (Y(), W("div", {
			key: i.value.ghost.token,
			ref_key: "ghostEl",
			ref: c,
			class: M(["stgal-bg-ghost", [`stgal-${e.variant}-bg`, { "stgal-bg-img": i.value.ghost.choice.effect !== "blinds" }]]),
			"data-stgal-transition": i.value.ghost.choice.effect,
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: F({
				...i.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: p(i.value.ghost.url) },
				...s(i.value.ghost.grade).style
			})
		}, [i.value.ghost.choice.effect === "blinds" ? (Y(!0), W(q, { key: 0 }, L(j(8), (e) => (Y(), W("div", {
			key: e,
			class: "stgal-bg-stripe stgal-bg-img",
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: F({
				backgroundImage: p(i.value.ghost.url),
				clipPath: j(te)(e - 1)
			})
		}, null, 12, So))), 128)) : V("", !0)], 14, xo)) : V("", !0)], 2), i.value.ghost?.choice.effect === "black" ? (Y(), W("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: l,
			class: M(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : V("", !0)], 64));
	}
}), To = {
	key: 0,
	class: "stgal-adv-scene"
}, Eo = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], Do = ["src", "alt"], Oo = { key: 2 }, ko = {
	key: 5,
	class: "igs-dialog-layer"
}, Ao = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], jo = {
	key: 0,
	class: "igs-speaker"
}, Mo = ["data-igs-wait", "data-igs-typewriter"], No = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Po = ["data-igs-align"], Fo = /* @__PURE__ */ G({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Ut(la), r = n.ctx.dialogHidden, i = z(() => n.placement.value.dialog), a = z(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = N(null), c = yo({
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
		}), m = z(() => o.typedParts(d.value)), h = z(() => o.isTyping.value), g = z(() => be.value), _ = N(null);
		U([_, g], ([e], t, n) => {
			let r = s.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = co(e), a = () => {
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
			let n = bn.value;
			if (!n || !e || e !== x.value || y.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function ee(e, t) {
			y.value = /* @__PURE__ */ new Set([...y.value, e]), bn.value?.markFailed(e, t);
		}
		return (t, o) => (Y(), W("div", Gt({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, j(c).rootAttrs.value, { onClick: u }), [
			Vt(wo, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			v() ? (Y(), W("div", To, P(v()), 1)) : V("", !0),
			Vt(At, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": j(l).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: j(c).onEnter,
				onLeave: j(c).onLeave
			}, {
				default: Rt(() => [(Y(!0), W(q, null, L(j(l), ({ actor: t }) => (Y(), W("div", Gt({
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
				}), [S(t) ? (Y(), J(oo, {
					key: S(t).binding.modelId,
					binding: S(t).binding,
					action: S(t).action,
					runtime: S(t).provider.runtime(),
					load: S(t).provider.load,
					onFail: (e) => ee(t, e)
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
				}, null, 8, Do)) : (Y(), W("span", Oo, P(t), 1))], 16, Eo))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			d.value?.event.kind === "image" ? (Y(), J(Ea, {
				key: 1,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (Y(), J(La, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (Y(), J(qa, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (Y(), J(to, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : V("", !0),
			j(Ci)(d.value?.event) && !j(r) ? (Y(), W("div", ko, [o[2] ||= K("div", { class: "igs-dialog-gradient-veil" }, null, -1), K("div", {
				ref_key: "dialogEl",
				ref: _,
				class: "igs-dialog",
				"data-igs-dialog-skin": g.value,
				"data-igs-has-speaker": p.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				p.value ? (Y(), W("div", jo, P(p.value), 1)) : V("", !0),
				K("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": h.value ? "running" : "complete"
				}, [H(P(m.value[0]), 1), m.value[1] ? (Y(), W("span", No, P(m.value[1]), 1)) : V("", !0)], 8, Mo),
				o[1] ||= K("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (Y(), W("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= I(() => {}, ["stop"])
				}, [(Y(!0), W(q, null, L(i.value, (e) => (Y(), J(Sa, {
					id: e.id,
					key: e.id,
					ctx: j(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Po)) : V("", !0)
			], 8, Ao)])) : V("", !0)
		], 16));
	}
}), Io = ["data-stgal-actor", "data-igs-tier"], Lo = ["src", "alt"], Ro = { key: 1 }, zo = ["data-stgal-veil"], Bo = {
	key: 0,
	class: "stgal-nvl-name"
}, Vo = ["data-igs-typewriter"], Ho = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Uo = /* @__PURE__ */ G({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Ut(la).ctx, r = n.playback, i = N(null), a = yo({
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
		return (t, n) => (Y(), W("div", Gt({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, j(a).rootAttrs.value, { onClick: n[0] ||= (e) => j(r).advance() }), [
			Vt(wo, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			Vt(At, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": j(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: j(a).onEnter,
				onLeave: j(a).onLeave
			}, {
				default: Rt(() => [(Y(!0), W(q, null, L(j(o), ({ actor: t }) => (Y(), W("div", Gt({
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
				}, null, 8, Lo)) : (Y(), W("span", Ro, P(t), 1))], 16, Io))), 128))]),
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
			}, [d(t) ? (Y(), W("span", Bo, P(d(t)), 1)) : V("", !0), t.event.kind === "image" ? (Y(), J(Ea, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (Y(), J(La, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (Y(), J(qa, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (Y(), J(to, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Y(), W("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? j(r).isTyping.value ? "running" : "complete" : void 0
			}, [H(P(f(t)[0]), 1), f(t)[1] ? (Y(), W("span", Ho, P(f(t)[1]), 1)) : V("", !0)], 8, Vo))], 2))), 128))], 8, zo)
		], 16));
	}
}), Wo = ["aria-valuemax", "aria-valuenow"], Go = /* @__PURE__ */ G({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = N(null), a = N(-1), o = z(() => a.value >= 0 ? a.value : n.index), s = z(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
		function c(e) {
			let t = i.value.getBoundingClientRect(), r = t.width > 0 ? Math.max(0, Math.min(1, (e - t.left) / t.width)) : 0;
			return Math.round(r * (n.total - 1));
		}
		function l(e) {
			i.value?.setPointerCapture?.(e.pointerId), a.value = c(e.clientX);
		}
		function u(e) {
			a.value >= 0 && (a.value = c(e.clientX));
		}
		function d(e) {
			if (a.value < 0) return;
			let t = e.type === "pointercancel" ? -1 : a.value;
			a.value = -1, t >= 0 && t !== n.index && r("seek", t);
		}
		return (t, n) => (Y(), W("div", {
			ref_key: "el",
			ref: i,
			class: M(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
			role: "slider",
			"aria-label": "页码进度",
			"aria-valuemin": "1",
			"aria-valuemax": e.total,
			"aria-valuenow": o.value + 1,
			onPointerdown: I(l, ["stop"]),
			onPointermove: u,
			onPointerup: I(d, ["stop"]),
			onPointercancel: d,
			onClick: n[0] ||= I(() => {}, ["stop"])
		}, [
			n[1] ||= K("div", { class: "stgal-scrubber-track" }, null, -1),
			K("div", {
				class: "stgal-scrubber-fill",
				style: F({ width: s.value })
			}, null, 4),
			K("div", {
				class: "stgal-scrubber-knob",
				style: F({ left: s.value })
			}, null, 4),
			K("div", {
				class: "stgal-scrubber-tip",
				style: F({ left: s.value })
			}, P(o.value + 1) + " / " + P(e.total), 5)
		], 42, Wo));
	}
}), Ko = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge"
], qo = { class: "stgal-log-list" }, Jo = {
	key: 0,
	class: "stgal-log-scene"
}, Yo = [
	"data-read",
	"data-stgal-step",
	"onClick"
], Xo = {
	key: 0,
	class: "stgal-log-cut"
}, Zo = { class: "stgal-log-body" }, Qo = {
	key: 0,
	class: "stgal-log-chip"
}, $o = ["data-igs-typewriter"], es = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, ts = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, ns = /* @__PURE__ */ G({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Ut(la).ctx, r = n.playback, i = z(() => (yi.value, n.settings.reader)), a = z(() => fe(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), o = z(() => Ye(t.store.steps.value, t.store.cursor.value, i.value.perTap)), s = (e) => e.step.index >= o.value && e.step.index <= t.store.cursor.value, c = (e) => !!e.speaker && !e.cont && (!e.step.isUser || i.value.userAvatar);
		function l(e) {
			let n = t.store.spriteUrl(e.speaker), r = { "--stgal-log-hue": Me(e.speaker) };
			return n ? {
				"--stgal-log-img": `url("${n.replace(/"/g, "%22")}")`,
				...r
			} : r;
		}
		function u(e) {
			return r.typedParts(e.step);
		}
		function d(e, n) {
			s(e) || e.step.index === t.store.cursor.value || (n.stopPropagation(), t.store.go(e.step.index));
		}
		let f = z(() => {
			let e = t.store.current.value;
			return e ? t.store.pagesByFloor.value.get(e.floor) ?? [] : [];
		}), p = z(() => Math.max(0, f.value.indexOf(t.store.cursor.value)));
		function m(e) {
			let n = f.value[e];
			n !== void 0 && t.store.go(n);
		}
		let h = N(null);
		return U(() => [t.store.cursor.value, a.value.length], async () => {
			await B();
			let e = h.value;
			if (!e) return;
			let n = e.querySelector(".stgal-log-row-current"), r = a.value[a.value.length - 1];
			if (!n || r?.step.index === t.store.cursor.value) {
				e.scrollTop = e.scrollHeight;
				return;
			}
			let i = e.getBoundingClientRect(), o = n.getBoundingClientRect();
			e.scrollTop += o.top - i.top - (i.height - o.height) / 2;
		}, {
			immediate: !0,
			flush: "post"
		}), (t, n) => (Y(), W("div", {
			class: "stgal-log",
			"data-stgal-avatar": i.value.avatarStyle,
			"data-stgal-user-side": i.value.userSide,
			"data-stgal-mood-size": i.value.moodSize,
			"data-stgal-edge": i.value.edge,
			onClick: n[0] ||= (e) => j(r).advance()
		}, [
			Vt(wo, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[1] ||= K("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			i.value.scrubber && f.value.length > 1 ? (Y(), J(Go, {
				key: 0,
				index: p.value,
				total: f.value.length,
				onSeek: m
			}, null, 8, ["index", "total"])) : V("", !0),
			K("div", {
				ref_key: "scrollEl",
				ref: h,
				class: "stgal-log-scroll"
			}, [K("div", qo, [(Y(!0), W(q, null, L(a.value, (t) => (Y(), W(q, { key: t.step.index }, [t.scene ? (Y(), W("div", Jo, P(t.scene), 1)) : V("", !0), K("div", {
				class: M(["stgal-log-row", {
					"stgal-log-row-current": t.step.index === e.store.cursor.value,
					"stgal-log-row-new": s(t),
					"stgal-log-row-cont": t.cont,
					"stgal-log-row-narration": t.step.event.kind === "narration" && !t.speaker,
					"stgal-log-row-thought": t.step.event.kind === "thought",
					"stgal-log-row-user": t.step.isUser,
					"stgal-log-row-noav": !!t.speaker && t.step.isUser && !i.value.userAvatar,
					"stgal-log-row-unread": !e.store.isStepRead(t.step)
				}]),
				"data-read": e.store.isStepRead(t.step) ? "1" : "0",
				"data-stgal-step": t.step.index,
				onClick: (e) => d(t, e)
			}, [c(t) ? (Y(), W("span", {
				key: 0,
				class: M(["stgal-log-av", { "stgal-log-av-letter": !e.store.spriteUrl(t.speaker) }]),
				style: F(l(t)),
				"aria-hidden": "true"
			}, [e.store.spriteUrl(t.speaker) ? (Y(), W("span", Xo)) : (Y(), W(q, { key: 1 }, [H(P(t.speaker.slice(0, 1)), 1)], 64))], 6)) : V("", !0), K("div", Zo, [t.speaker && !t.cont ? (Y(), W("span", {
				key: 0,
				class: "stgal-log-name",
				style: F({ "--stgal-log-hue": j(Me)(t.speaker) })
			}, [K("b", null, P(t.speaker), 1), i.value.chip && t.mood ? (Y(), W("span", Qo, P(t.mood), 1)) : V("", !0)], 4)) : V("", !0), t.step.event.kind === "image" ? (Y(), J(Ea, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (Y(), J(La, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (Y(), J(qa, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (Y(), J(to, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Y(), W("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? j(r).isTyping.value ? "running" : "complete" : void 0
			}, [H(P(u(t)[0]), 1), u(t)[1] ? (Y(), W("span", es, P(u(t)[1]), 1)) : V("", !0)], 8, $o))])], 10, Yo)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (Y(), W("div", ts, "生成中…")) : V("", !0)])], 512)
		], 8, Ko));
	}
});
// src/ui/playback-panel.ts
function rs(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function is() {
	let e = Bi.value, t = Qi.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(ta).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${rs("typeSpeed", "打字速度", Ai, e.typeSpeed)}
        ${rs("autoSpeed", "自动播放速度", Mi, e.autoSpeed)}
        ${rs("skipMode", "跳过", Pi, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function as(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Vi({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
function os(e) {
	let t = e.choices, n = v.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`;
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
function ss(e, t, n) {
	t.choices = g({
		...t.choices,
		...n
	}), k(e), vi.value++;
}
function cs(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" ? ss(t, n, { bodyFallback: r.checked }) : i === "clickAction" ? ss(t, n, { clickAction: r.value }) : i === "fontSize" && ss(t, n, { fontSize: Number(r.value) });
	});
}
// src/ui/stage-panel.ts
var ls = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function us(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ds(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function fs(e, t = !0) {
	let n = T(e.sprite, e.scene);
	return [...Je, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${ke[e]}</option>`).join("");
}
function ps(e) {
	let t = e.transition, n = [["off", "关"], ..._.map((e) => [e, y[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join(""), r = l.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${f[e]}</option>`).join(""), i = e.grade, a = p.map((e) => `<option value="${e}" ${i.strength === e ? "selected" : ""}>${re[e]}</option>`).join("");
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="scene">
            <b>转场与标题卡</b>
            <div class="stgal-settings-row">
                <span>背景转场</span>
                <select class="text_pole" data-stgal-scene="effect">${n}</select>
            </div>
            <div class="stgal-settings-row">
                <span>过场速度</span>
                <select class="text_pole" data-stgal-scene="speed">${r}</select>
            </div>
            ${ds("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", e.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${ds("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", e.titleCard.onLocation)}
                ${ds("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", e.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${ds("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${ds("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function ms(e) {
	let t = e.sprite, n = et.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${Be[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${us(t.actions.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${fs(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${ls.map(([e, n]) => ds(`data-stgal-sprite-motion="${e}"`, n, t.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${ds("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", t.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${n}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${ds("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", t.plantFeet)}
        ${ps(e.scene)}
    `;
}
function hs(e, t, n) {
	n.sprite && (t.sprite = Ke(n.sprite)), n.scene && (t.scene = E(n.scene)), k(e), _i.value++;
}
function gs(e, t, n) {
	let r = () => {
		e.innerHTML = ms(n);
	}, i = (e, i = !1) => {
		hs(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = fs(n, !1), t.value = T(n.sprite, n.scene));
	};
	e.addEventListener("change", (e) => {
		let t = e.target, r = n.sprite, a = n.scene;
		if (t.dataset.stgalStage === "preset") {
			if (t.value !== "custom") {
				let e = t.value;
				i({
					sprite: D(r, e),
					scene: h(a, e)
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
		if (o === "titleCard" || o === "titleOnLocation" || o === "titleOnTime") {
			let e = {
				titleCard: "enabled",
				titleOnLocation: "onLocation",
				titleOnTime: "onTime"
			}[o];
			return i({ scene: {
				...a,
				titleCard: {
					...a.titleCard,
					[e]: t.checked
				}
			} });
		}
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
				[l]: De(t.value)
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
				words: Ze()
			}
		} }, !0), e.querySelector("details")?.setAttribute("open", "");
	});
}
// src/ui/draw-panel.ts
function _s(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function vs(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${_s(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${_s(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${_s(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${_s(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function ys(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Zt()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : _s(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = on();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = en(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${_s(e.version)} 可用 · 白名单 ${_s(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = on();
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
			await rn(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await $t(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${_s(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = Re({
			...n,
			draw: n.draw
		}).draw, k(t), o();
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
			let r = await un(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Dt(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${_s(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), $t(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = Re({
			...n,
			cg: n.cg
		}).cg, k(t);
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
var bs = {
	tolerance: 40,
	feather: !0
};
function xs(e, t, n) {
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
function Ss(e, t, n, r = bs) {
	let [i, a, o] = xs(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Cs(e, t = bs) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Ss(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function ws(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Ts(e, t, n, r, i, a, o) {
	let s = ze(t, n), c = await nn(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: le(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await Cs(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var Es = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Ds = { class: "stgal-studio-head" }, Os = { class: "stgal-studio-card" }, ks = { class: "stgal-studio-form" }, As = { class: "stgal-studio-row" }, js = ["value"], Ms = ["value"], Ns = { class: "stgal-studio-row" }, Ps = { class: "stgal-studio-row stgal-studio-row-top" }, Fs = { class: "stgal-studio-row" }, Is = { class: "stgal-studio-row" }, Ls = ["disabled"], Rs = { class: "stgal-studio-row" }, zs = ["disabled"], Bs = { class: "stgal-studio-moods" }, Vs = ["value"], Hs = { class: "stgal-studio-actions" }, Us = ["disabled"], Ws = ["disabled"], Gs = ["disabled"], Ks = { "data-stgal-studio-mode": "" }, qs = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Js = { class: "stgal-studio-grid" }, Ys = ["data-stgal-studio-cell", "data-stgal-studio-state"], Xs = { class: "stgal-studio-thumb" }, Zs = ["src", "alt"], Qs = { key: 1 }, $s = {
	key: 2,
	class: "stgal-studio-error"
}, ec = { key: 3 }, tc = { class: "stgal-studio-cell-bar" }, nc = { key: 0 }, rc = ["onUpdate:modelValue"], ic = ["disabled", "onClick"], ac = "平和", oc = /* @__PURE__ */ G({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Hn(n.host)[0] ?? "", a = n.settings.studio, o = N(a.dna[0]?.name ?? ""), s = vt(structuredClone(a.dna[0] ?? A(""))), c = N([...a.moods]), l = vt(/* @__PURE__ */ new Map()), u = N(!1), d = N(""), f = N(null), p = N(""), m = null, h = (e) => {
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
		}, g = z(() => [...l].filter(([, e]) => e.state === "done" && e.keep && e.blob)), _ = z(() => !u.value && !!s.name.trim() && !!s.appearance.trim());
		function v() {
			let e = O(s);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...c.value], k(n.host);
		}
		function y() {
			for (let e of l.values()) e.url && URL.revokeObjectURL(e.url);
			l.clear();
		}
		function b(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(s, structuredClone(t ?? A(""))), o.value = t?.name ?? "", y();
		}
		function x() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function S() {
			let e = await cn(n.settings);
			f.value = e ? e.img2img : null, p.value = e?.label ?? "";
		}
		let ee = z(() => f.value === null ? "没有可用的出图通道" : f.value ? `图生图差分（${p.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${p.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function C(e) {
			let t = l.get(ac);
			return t?.state === "done" && t.raw && t.key === ws(e) ? t.raw : null;
		}
		async function w(e, t) {
			let r = h(e);
			r.state = "running", r.error = "";
			try {
				let i = O(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== ac && f.value ? C(i) : null;
				if (e !== ac && f.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await Ts(n.settings, i, e, t, o, m?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: ws(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function T(e, t) {
			if (_.value) {
				v(), u.value = !0, d.value = "", m = new AbortController();
				try {
					await S();
					for (let n of e) if (m.signal.aborted || (await w(n, t(n)), n === ac && f.value && h(n).state !== "done")) break;
				} finally {
					u.value = !1, m = null;
				}
			}
		}
		let E = () => T([ac], () => 0);
		function te() {
			let e = O(s), t = c.value.filter((e) => e !== ac && h(e).state !== "done");
			return T(!e || !C(e) || c.value.includes(ac) && h(ac).state !== "done" ? [ac, ...t] : t, () => 0);
		}
		async function ne(e) {
			await T([e], () => h(e).attempt + 1), e === ac && f.value && [...l].some(([e, t]) => e !== ac && t.state === "done") && (d.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let re = () => m?.abort();
		async function ie() {
			if (!u.value && i && g.value.length) {
				v(), u.value = !0;
				try {
					let e = g.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await xt(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return U(c, () => {
			a.moods = [...c.value], k(n.host);
		}), zt(() => void S()), Wt(() => {
			m?.abort(), y();
		}), (t, n) => (Y(), W("div", Es, [
			K("header", Ds, [
				n[15] ||= K("b", null, "立绘工坊", -1),
				K("span", Os, "写入角色卡：" + P(j(i) || "（未打开角色聊天）"), 1),
				K("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			K("section", ks, [
				K("div", As, [n[17] ||= K("label", null, "已存角色", -1), K("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => b(e.target.value)
				}, [n[16] ||= K("option", { value: "" }, "（新角色）", -1), (Y(!0), W(q, null, L(j(a).dna, (e) => (Y(), W("option", {
					key: e.name,
					value: e.name
				}, P(e.name), 9, Ms))), 128))], 40, js)]),
				K("div", Ns, [n[18] ||= K("label", null, "角色名", -1), R(K("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[kt, s.name]])]),
				K("div", Ps, [n[19] ||= K("label", null, "外观标签", -1), R(K("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[kt, s.appearance]])]),
				K("div", Fs, [n[20] ||= K("label", null, "负面词", -1), R(K("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[kt, s.negativePrompt]])]),
				K("div", Is, [
					n[21] ||= K("label", null, "尺寸", -1),
					R(K("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						kt,
						s.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= K("span", null, "×", -1),
					R(K("input", {
						"onUpdate:modelValue": n[6] ||= (e) => s.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						kt,
						s.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= K("label", null, "种子", -1),
					R(K("input", {
						"onUpdate:modelValue": n[7] ||= (e) => s.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						kt,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					K("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: x
					}, "🎲", 8, Ls)
				]),
				K("div", Rs, [
					K("label", null, [R(K("input", {
						"onUpdate:modelValue": n[8] ||= (e) => j(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => j(k)(e.host)
					}, null, 544), [[Nt, j(a).cutout]]), n[24] ||= H(" 抠除纯色背景", -1)]),
					n[25] ||= K("label", null, "容差", -1),
					R(K("input", {
						"onUpdate:modelValue": n[10] ||= (e) => j(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => j(k)(e.host)
					}, null, 544), [[
						kt,
						j(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= K("label", null, "差分强度", -1),
					R(K("input", {
						"onUpdate:modelValue": n[12] ||= (e) => j(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: f.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => j(k)(e.host)
					}, null, 40, zs), [[
						kt,
						j(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				K("div", Bs, [(Y(!0), W(q, null, L(j($e), (e) => (Y(), W("label", { key: e }, [R(K("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Vs), [[Nt, c.value]]), H(" " + P(e), 1)]))), 128))]),
				K("div", Hs, [
					K("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "base",
						onClick: E
					}, "试画底图（平和）", 8, Us),
					K("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "all",
						onClick: te
					}, "批量生成所选表情", 8, Ws),
					u.value ? (Y(), W("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: re
					}, "停止")) : V("", !0),
					K("button", {
						type: "button",
						disabled: u.value || !j(i) || !g.value.length,
						"data-stgal-studio-action": "commit",
						onClick: ie
					}, " 写入图包（" + P(g.value.length) + "） ", 9, Gs)
				]),
				K("small", Ks, P(ee.value), 1),
				d.value ? (Y(), W("div", qs, P(d.value), 1)) : V("", !0)
			]),
			K("section", Js, [(Y(!0), W(q, null, L(c.value, (e) => (Y(), W("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": h(e).state
			}, [K("div", Xs, [h(e).url ? (Y(), W("img", {
				key: 0,
				src: h(e).url,
				alt: e
			}, null, 8, Zs)) : h(e).state === "running" ? (Y(), W("span", Qs, "出图中…")) : h(e).state === "error" ? (Y(), W("span", $s, P(h(e).error), 1)) : (Y(), W("span", ec, "未生成"))]), K("div", tc, [
				K("b", null, P(e), 1),
				h(e).state === "done" ? (Y(), W("label", nc, [R(K("input", {
					"onUpdate:modelValue": (t) => h(e).keep = t,
					type: "checkbox"
				}, null, 8, rc), [[Nt, h(e).keep]]), n[27] ||= H(" 保留", -1)])) : V("", !0),
				K("button", {
					type: "button",
					disabled: !_.value,
					title: "换种子重画这一张",
					onClick: (t) => ne(e)
				}, "↻", 8, ic)
			])], 8, Ys))), 128))])
		]));
	}
}), sc = "data-stgal-select-native", cc = "(max-width: 640px)", lc = 0, uc = /* @__PURE__ */ new WeakMap(), dc = /* @__PURE__ */ new WeakSet();
function fc(e, t, n, r) {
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
var pc = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function mc(e) {
	if (uc.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${pc}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, vc?.entry.select === e && vc.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	uc.set(e, o), e.setAttribute(sc, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), fc(e, HTMLSelectElement.prototype, "value", a), fc(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) dc.has(t) || (dc.add(t), fc(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => vc?.entry === o ? Sc() : bc(o)), n.addEventListener("keydown", (e) => Ec(e, o)), a();
}
function hc(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function gc(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function _c(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!gc(e)) {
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
var vc = null;
function yc(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function bc(e) {
	Sc();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(cc).matches, i = `stgal-select-${++lc}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(_c(n))) a.style.setProperty(e, t);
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
	vc = l, l.render();
	let u = hc(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), xc(a, n, r), wc(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && Cc(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && Sc();
	}, f = (e) => {
		a.contains(e.target) || Sc();
	}, p = () => Sc();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => Sc()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function xc(e, t, n) {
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
function Sc() {
	let e = vc;
	vc = null, e?.cleanup();
}
function Cc(e, t) {
	let { select: n, button: r } = e;
	Sc(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function wc(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Tc(e, t) {
	e.active = t, e.render(), wc(e.list);
}
function Ec(e, t) {
	if (e.key === "Tab") {
		Sc();
		return;
	}
	let n = vc?.entry === t ? vc : null, r = yc(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), bc(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Tc(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Tc(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Tc(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Tc(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), Cc(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), Sc();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Tc(n, o);
	}
}
var Dc = /* @__PURE__ */ new WeakSet();
function Oc(e) {
	if (Dc.has(e)) return;
	Dc.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	fc(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function kc(e) {
	e instanceof HTMLSelectElement ? mc(e) : e instanceof HTMLInputElement && e.type === "range" && Oc(e), e.querySelectorAll?.("select").forEach((e) => mc(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => Oc(e));
}
function Ac(e) {
	kc(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && kc(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || uc.get(e)?.button.remove();
		});
		vc && !vc.entry.select.isConnected && Sc();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), vc && e.contains(vc.entry.button) && Sc();
	};
}
// src/ui/studio-root.ts
var jc = "stgal-studio-root", Mc = null, Nc = null;
function Pc(e, t) {
	if (Mc) return;
	let n = document.createElement("div");
	n.id = jc, n.className = "stgal-studio-overlay", It().appendChild(n), Mc = Ot(oc, {
		host: e,
		settings: t,
		onClose: Fc
	}), Mc.mount(n), Nc = Ac(n);
}
function Fc() {
	Nc?.(), Nc = null, Mc?.unmount(), Mc = null, document.getElementById(jc)?.remove();
}
// src/ui/settings/sections.ts
function Ic(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Lc(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Rc(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function zc(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${Ic(t)}</option>`).join("")}</select>`;
}
var Bc = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function Vc(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${zc("data-stgal", "layout", Bc, e)}
        </div>
    `;
}
function Hc(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function Uc(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = ce.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${zc("data-stgal-reader", "window", ue, t.window)}
        </div>
        <small class="stgal-settings-hint">浮窗：拖顶栏移动、拖四角改大小，位置大小记在本机。工具栏的「全屏」按钮（Shift+回车）在哪种窗口里都能用。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${zc("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${zc("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${zc("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${zc("data-stgal-reader", "avatarStyle", Gc("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${zc("data-stgal-reader", "edge", Gc("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${zc("data-stgal-reader", "userSide", Gc("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${zc("data-stgal-reader", "moodSize", Gc("moodSize"), t.moodSize)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="scrubber" ${t.scrubber ? "checked" : ""}><span>纵向页码进度条（顶部一条，拖到本楼哪页就跳到哪页）</span></label>
        <small class="stgal-settings-hint">头像描边与底色、情绪胶囊的样子跟着皮肤。出字方式与速度在「播放」分区的打字机里调。</small>
    `;
}
var Wc = {
	avatarStyle: {
		card: "圆角方",
		circle: "圆形",
		"break-square": "破框 · 方形底框",
		"break-circle": "破框 · 圆形底框",
		"break-diamond": "破框 · 菱形底框"
	},
	userSide: {
		same: "与角色同侧",
		right: "靠右"
	},
	moodSize: {
		l: "大",
		m: "中",
		s: "小"
	},
	edge: {
		flush: "贴边",
		normal: "标准",
		wide: "宽松"
	}
};
function Gc(e) {
	let t = Wc[e];
	return Oe[e].map((e) => [e, t[e]]);
}
var Kc = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function qc(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : Kc.has(r) ? Number(e.value) : e.value;
			n.reader = Re({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, k(t), yi.value++;
		});
	});
}
var Jc = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, Yc = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, Xc = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function Zc(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? Ic(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function Qc(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${zc("data-stgal-tb", "plate", pt.map((e) => [e, Jc[e]]), t.plate)}
        </div>
        ${Zc("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${zc("data-stgal-tb", "split", de.map((e) => [e, Yc[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${Zc("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${zc("data-stgal-tb", "dialogBarAlign", se.map((e) => [e, Xc[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function $c(e, t, n) {
	let r = (e) => {
		n.toolbar = w({
			...n.toolbar,
			...e
		}), k(t), gi.value++, a();
	}, a = () => {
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
		let a = t.target, o = a.closest("[data-stgal-tb-clear]");
		if (o && r({ [o.dataset.stgalTbClear]: "" }), a.closest("[data-stgal-tb-reset]")) {
			let t = i();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let a = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			a.innerHTML = Qc(n);
		}
	});
}
function el(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function tl(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), k(t), $n(t, n);
	});
}
function nl() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n    ";
}
async function rl(e) {
	let t = Pn(new Uint8Array(await e.arrayBuffer()));
	return await wt(t), t.characterName;
}
function il(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await Ct();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Ic(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Lc(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Ic(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${Ic(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Pc(t, n));
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				Rc("success", `已导入角色卡「${await rl(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Rc("error", `导入失败：${e.message}`);
			}
			await a(), $n(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await Et(i), await a(), $n(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function al() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function ol(e, t, n) {
	Object.assign(t, Re(n)), k(e), Ge(t.theme), En(t), _i.value++, $n(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function sl(e, t, n, r) {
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
			ol(t, n, i.settings), Rc("success", "设置已导入。"), r();
		} catch (e) {
			Rc("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var cl = ["data-tab"], ll = { class: "stgal-ix-bar" }, ul = { class: "stgal-set-main" }, dl = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, fl = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], pl = ["data-stgal-set-body"], ml = 640, hl = /* @__PURE__ */ G({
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
		], a = N(null), o = N(null), s = N(typeof window < "u" && window.innerWidth <= ml), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="theme">${fa(a)}</div>${Vc(s.chosenLayout.value)}<div data-stgal="reader">${Uc(a)}</div>`, ma(u(t, "theme"), r, a), Hc(t, (e) => s.setLayout(e)), qc(u(t, "reader"), r, a);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${is()}</div><hr><div data-stgal="choices">${os(a)}</div>`, as(u(t, "playback")), cs(u(t, "choices"), r, a);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${ms(a)}</div>`, gs(u(t, "stage"), r, a);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${Qc(a)}</div>`, $c(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${vs(a)}</div>`, ys(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${nl()}</div>`, l = il(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), gt();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${el(a)}</div><hr><div data-stgal="data">${al()}</div>`, tl(t, r, a), sl(t, r, a, () => {
					gi.value++, d("data");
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
		return U(() => Z.value.tab, (e) => void B(() => d(e))), zt(() => {
			if (d(Z.value.tab), B(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= ml);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), Wt(() => {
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
		}, [K("header", ll, [t[3] ||= K("b", { class: "stgal-ix-title" }, "设置", -1), K("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), K("div", ul, [K("nav", dl, [(Y(!0), W(q, null, L(j(hi), ([e, t]) => (Y(), W("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": j(Z).tab === e,
			onClick: (t) => f(e)
		}, P(t), 9, fl))), 128))]), K("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": j(Z).tab
		}, null, 8, pl)])], 10, cl)]));
	}
}), gl = { class: "stgal-resume-label" }, _l = 8e3, vl = /* @__PURE__ */ G({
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
			a(), e && (i = setTimeout(() => t.store.dismissResume(), _l), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), Wt(a), (t, n) => (Y(), J(Pt, { name: "stgal-resume" }, {
			default: Rt(() => [s.value ? (Y(), W("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= I(() => {}, ["stop"])
			}, [
				K("span", gl, [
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
}), yl = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, bl = /* @__PURE__ */ G({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = N(""), i = null;
		return U(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), Wt(() => {
			i && clearTimeout(i);
		}), (e, t) => (Y(), J(Pt, { name: "stgal-notice" }, {
			default: Rt(() => [r.value ? (Y(), W("div", yl, P(r.value), 1)) : V("", !0)]),
			_: 1
		}));
	}
}), xl = ["data-stage"], Sl = { class: "stgal-rewind-text" }, Cl = { class: "stgal-rewind-actions" }, wl = ["disabled"], Tl = ["disabled"], El = /* @__PURE__ */ G({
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
		}, [K("p", Sl, P(i.value === "confirm" ? j(Ir) : i.value === "swipe" ? j(Lr) : a.value), 1), K("div", Cl, [i.value === "failed" ? V("", !0) : (Y(), W("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, P(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, wl)), K("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, P(i.value === "failed" ? "知道了" : "取消"), 9, Tl)])], 8, xl));
	}
}), Dl = ["data-drawer"], Ol = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, kl = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, Al = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, jl = ["disabled"], Ml = ["disabled"], Nl = ["disabled", "title"], Pl = ["disabled"], Fl = { class: "stgal-floors-tools" }, Il = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Ll = ["value"], Rl = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, zl = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Bl = { class: "stgal-floors-chapter-name" }, Vl = { "aria-hidden": "true" }, Hl = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], Ul = { class: "stgal-floors-no" }, Wl = { class: "stgal-floors-copy" }, Gl = { class: "stgal-floors-who" }, Kl = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, ql = {
	key: 1,
	class: "stgal-floors-mark"
}, Jl = { class: "stgal-floors-text" }, Yl = ["aria-label"], Xl = {
	key: 2,
	class: "stgal-floors-empty"
}, Zl = ["data-stgal-recall-floor"], Ql = { class: "stgal-floors-head" }, $l = ["aria-expanded"], eu = { class: "stgal-floors-meta" }, tu = { key: 0 }, nu = { key: 1 }, ru = ["aria-expanded"], iu = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], au = {
	key: 0,
	class: "stgal-recall-name"
}, ou = { class: "stgal-recall-text" }, su = {
	key: 2,
	class: "stgal-floors-empty"
}, cu = { class: "stgal-floors-nav" }, lu = ["disabled"], uu = ["disabled"], du = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, fu = 28, pu = /* @__PURE__ */ G({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = $r(Date.now()), i = N(Yr());
		U(i, (e) => Xr(e));
		let a = N(/* @__PURE__ */ new Set()), o = z(() => n.indexFloors.value), s = z(() => new Map(o.value.map((e) => [e.floor, e]))), c = z(() => ri(o.value, i.value, a.value, r)), l = z(() => ii(c.value)), u = z(() => n.position.value?.floor ?? -1), d = z(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = N(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = N(""), m = z(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = z(() => {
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
		let x = z(() => ai(l.value.offsets, l.value.total, _.value, v.value)), S = z(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), ee = null;
		zt(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, ee = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), ee.observe(e)), B(() => C(f.value));
		}), Wt(() => {
			ee?.disconnect(), y && cancelAnimationFrame(y);
		});
		function C(e) {
			let t = g.value, n = oi(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - Zr.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		U(i, () => void B(() => C(f.value)));
		function w(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let T = N(t.narrow);
		U(() => t.narrow, (e) => {
			T.value = e;
		});
		function E(e) {
			T.value = e, e && B(() => C(f.value));
		}
		let te = null;
		function ne(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			te = T.value || n.clientX - r <= fu ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function re(e) {
			if (!te) return;
			let t = e.changedTouches[0], n = te;
			if (te = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !T.value ? E(!0) : r < 0 && T.value && E(!1));
		}
		function ie(e) {
			f.value = e, p.value = "", t.narrow && (T.value = !1);
		}
		let ae = N(!1);
		U(f, () => {
			ae.value = !1;
		});
		let oe = N("");
		function se() {
			let e = String(oe.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = li(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = si(o.value, i.value, s.floor, r);
			c && a.value.has(c) && w(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, B(() => C(s.floor));
		}
		let ce = z(() => n.farUnreadFloor.value), le = z(() => d.value >= 0), D = z(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ue = z(() => n.position.value?.floor === f.value ? n.position.value.page : -1), de = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function fe(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function pe(e) {
			let t = D.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, B(() => C(n.floor)));
		}
		let me = N(null);
		return U(f, () => void B(() => {
			let e = me.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (Y(), W("div", {
			class: M(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && T.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? T.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ne,
			onTouchendPassive: re
		}, [
			K("aside", Ol, [
				K("p", kl, P(h.value), 1),
				K("div", Al, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !le.value,
						onClick: _[0] ||= (e) => j(n).indexJump("resume")
					}, "续读", 8, jl),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => j(n).indexJump("first")
					}, "第一楼", 8, Ml),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: ce.value == null,
						title: ce.value == null ? "没有未读的楼" : `第 ${ce.value} 楼`,
						onClick: _[2] ||= (e) => j(n).indexJump("unread")
					}, "最远未读", 8, Nl),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => j(n).indexJump("latest")
					}, "最新", 8, Pl)
				]),
				K("div", Fl, [K("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: I(se, ["prevent"])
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
					"onUpdate:modelValue": _[4] ||= (e) => oe.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[kt, oe.value]])], 32), K("label", Il, [_[15] ||= K("span", { class: "stgal-sr" }, "楼层分组", -1), R(K("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(Y(!0), W(q, null, L(j(Kr), ([e, t]) => (Y(), W("option", {
					key: e,
					value: e
				}, P(t), 9, Ll))), 128))], 512), [[Ft, i.value]])])]),
				p.value ? (Y(), W("p", Rl, P(p.value), 1)) : V("", !0),
				c.value.length ? (Y(), W("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [K("div", {
					class: "stgal-floors-inner",
					style: F({ height: `${l.value.total}px` })
				}, [(Y(!0), W(q, null, L(S.value, (e) => (Y(), W(q, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (Y(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: F({
						top: `${e.top}px`,
						height: `${j(Zr).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => w(e.row.key)
				}, [
					K("span", Bl, P(e.row.name), 1),
					K("small", null, P(e.row.count) + " 楼", 1),
					K("i", Vl, P(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, zl)) : (Y(), W("button", {
					key: 1,
					type: "button",
					class: M(["stgal-floors-row stgal-floors-floor", [`is-${j(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: F({
						top: `${e.top}px`,
						height: `${j(Zr).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": j(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => ie(e.row.floor)
				}, [
					K("span", Ul, P(e.row.floor), 1),
					K("span", Wl, [K("span", Gl, [K("b", null, P(j(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (Y(), W("small", Kl, "当前")) : e.row.floor === d.value ? (Y(), W("small", ql, "书签")) : V("", !0)]), K("span", Jl, P(j(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					j(n).floorState(e.row.floor) === "read" ? V("", !0) : (Y(), W("i", {
						key: 0,
						class: M(["stgal-floors-dot", `is-${j(n).floorState(e.row.floor)}`]),
						"aria-label": de[j(n).floorState(e.row.floor)]
					}, null, 10, Yl))
				], 14, Hl))], 64))), 128))], 4)], 544)) : (Y(), W("p", Xl, "没有可读的楼层"))
			]),
			e.narrow ? (Y(), W("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => E(!1)
			})) : V("", !0),
			D.value ? (Y(), W("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": D.value.floor
			}, [
				K("header", Ql, [
					e.narrow ? (Y(), W("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": T.value,
						onClick: _[7] ||= (e) => E(!T.value)
					}, [..._[16] ||= [K("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [K("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), H("楼层 ", -1)]], 8, $l)) : V("", !0),
					K("p", eu, [
						K("span", null, "第 " + P(D.value.floor) + " 楼", 1),
						D.value.place ? (Y(), W("span", tu, P(D.value.place), 1)) : V("", !0),
						D.value.day ? (Y(), W("span", nu, P(j(ti)(D.value.day, j(r))), 1)) : V("", !0),
						K("span", { class: M(`is-${D.value.state}`) }, P(de[D.value.state]), 3)
					]),
					K("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => j(n).jumpTo(j(n).floorStart(D.value.floor))
					}, "阅读"),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": ae.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => ae.value = !ae.value
					}, "重来", 8, ru)
				]),
				ae.value ? (Y(), J(El, {
					key: 0,
					store: j(n),
					target: j(n).floorRewindTarget(D.value.floor),
					onDone: _[10] ||= (e) => ae.value = !1
				}, null, 8, ["store", "target"])) : V("", !0),
				D.value.lines.length ? (Y(), W("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: me,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(Y(!0), W(q, null, L(D.value.lines, (e) => (Y(), W("li", { key: e.index }, [K("button", {
					type: "button",
					class: M(["stgal-recall-line", {
						"is-unread": !fe(D.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ue.value ? "true" : void 0,
					onClick: (t) => j(n).jumpTo(e.index)
				}, [e.label ? (Y(), W("b", au, P(e.label), 1)) : V("", !0), K("span", ou, P(e.text), 1)], 10, iu)]))), 128))], 512)) : (Y(), W("p", su, "这楼没有可读的文字")),
				K("footer", cu, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: D.value.pos <= 0,
						onClick: _[11] ||= (e) => pe(-1)
					}, "← 上一楼", 8, lu),
					K("span", null, P(D.value.pos + 1) + " / " + P(o.value.length), 1),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: D.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => pe(1)
					}, "下一楼 →", 8, uu)
				])
			], 8, Zl)) : (Y(), W("div", du, [
				e.narrow ? (Y(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => E(!0)
				}, "楼层")) : V("", !0),
				_[17] ||= K("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				K("h3", null, P(m.value) + " / " + P(o.value.length) + " 楼", 1),
				_[18] ||= K("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, Dl));
	}
}), mu = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, hu = { class: "stgal-saves-side" }, gu = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, _u = ["disabled"], vu = ["disabled", "title"], yu = { "data-stgal-save-count": "" }, bu = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, xu = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], Su = ["src"], Cu = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, wu = { class: "stgal-saves-copy" }, Tu = {
	key: 0,
	class: "stgal-saves-tag"
}, Eu = {
	key: 1,
	class: "stgal-saves-empty"
}, Du = ["data-stgal-detail"], Ou = { class: "stgal-saves-hero" }, ku = ["src"], Au = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, ju = { class: "stgal-saves-meta" }, Mu = { key: 0 }, Nu = {
	key: 1,
	class: "stgal-saves-title"
}, Pu = {
	key: 2,
	class: "stgal-saves-head"
}, Fu = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Iu = {
	key: 5,
	class: "stgal-saves-actions"
}, Lu = ["disabled"], Ru = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, zu = /* @__PURE__ */ G({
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
			return e.name ? e.name : e.isQuick ? "快速存档" : Ti(e);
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
			t.store.quickSave() && (o.value = vr);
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
			l.value &&= (t.store.renameSlot(e.key, u.value === Ti(e) ? "" : u.value), !1);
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
		return (t, p) => (Y(), W("div", mu, [K("aside", hu, [K("div", gu, [K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, _u), K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= H(" 存到新档位", -1), K("small", yu, P(r.value) + "/" + P(j(10)), 1)], 8, vu)]), n.value.length ? (Y(), W("ol", bu, [(Y(!0), W(q, null, L(n.value, (t) => (Y(), W("li", { key: t.key }, [K("button", {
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
		}, null, 8, Su)) : (Y(), W("span", Cu)), K("span", wu, [K("strong", null, [t.isQuick ? (Y(), W("i", Tu, "快速")) : V("", !0), H(P(f(t)), 1)]), K("small", null, P(j(Ti)(t)) + " · " + P(m(t.at)), 1)])], 8, xu)]))), 128))])) : (Y(), W("p", Eu, "还没有存档"))]), s.value ? (Y(), W("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			K("div", Ou, [e.store.thumbUrl(s.value.thumb) ? (Y(), W("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, ku)) : (Y(), W("span", Au))]),
			K("p", ju, [
				K("span", null, P(j(Ti)(s.value)), 1),
				s.value.place ? (Y(), W("span", Mu, P(s.value.place), 1)) : V("", !0),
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
			}, null, 544)), [[kt, u.value]]) : (Y(), W("h3", Nu, P(f(s.value)), 1)),
			s.value.head ? (Y(), W("p", Pu, P(s.value.head), 1)) : V("", !0),
			c.value === "rewind" ? (Y(), J(El, {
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
			}, null, 8, ["store", "target"])) : c.value ? (Y(), W("div", Fu, [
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
			])) : (Y(), W("div", Iu, [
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
				}, "覆盖", 8, Lu),
				K("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, Du)) : (Y(), W("div", Ru, [p[12] ||= K("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), K("p", null, P(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Bu = ["data-tab"], Vu = { class: "stgal-ix-bar" }, Hu = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, Uu = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Wu = 640, Gu = /* @__PURE__ */ G({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = N(null), n = N(typeof window < "u" && window.innerWidth <= Wu), r = null;
		zt(() => {
			if (B(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Wu);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), Wt(() => r?.disconnect());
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
		}, [K("header", Vu, [
			a[3] ||= K("b", { class: "stgal-ix-title" }, "目录", -1),
			K("div", Hu, [(Y(), W(q, null, L(i, ([t, n]) => K("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, P(n), 9, Uu)), 64))]),
			K("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (Y(), J(pu, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (Y(), J(zu, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, Bu));
	}
}), Ku = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], qu = {
	key: 0,
	class: "stgal-title-main"
}, Ju = {
	key: 1,
	class: "stgal-title-sub"
}, Yu = /* @__PURE__ */ G({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = z(() => t.title.card.value), r = z(() => oe(be.value).tone);
		return (t, i) => n.value ? (Y(), W("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": n.value.ancient ? void 0 : r.value,
			"data-stgal-ancient": n.value.ancient || void 0,
			"data-igs-seal": n.value.seal,
			style: F({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= I((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (Y(), W("div", qu, P(n.value.main), 1)) : V("", !0), n.value.sub ? (Y(), W("div", Ju, P(n.value.sub), 1)) : V("", !0)], 12, Ku)) : V("", !0);
	}
}), Xu = ["data-stgal-choice-source"], Zu = [
	"data-stgal-choice",
	"aria-keyshortcuts",
	"title",
	"onClick"
], Qu = /* @__PURE__ */ G({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = z(() => t.store.choices.value), r = z(() => (vi.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), i = N(null);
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
			style: F(r.value),
			onClick: a[0] ||= I(() => {}, ["stop"])
		}, [(Y(!0), W(q, null, L(n.value.options, (t, r) => (Y(), W("button", {
			key: `${n.value.floor}:${r}:${t}`,
			type: "button",
			class: M(["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }]),
			"data-stgal-choice": r,
			"aria-keyshortcuts": r < 9 ? String(r + 1) : void 0,
			title: r < 9 ? `按 ${r + 1} 选择` : void 0,
			onClick: (t) => e.store.choose(r)
		}, P(t), 11, Zu))), 128))], 12, Xu)) : V("", !0);
	}
});
// src/ui/title-card.ts
function $u(e) {
	let { store: t, settings: r } = e, i = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, a = N(null), o = 0, s = null;
	function c() {
		return s != null && i.clear(s), s = null, a.value ? (a.value = null, !0) : !1;
	}
	function l(e, t) {
		c();
		let n = u(r.scene.transition.speed, oe(be.value).titleCard?.minMs);
		a.value = {
			...e,
			id: ++o,
			ms: n,
			ancient: t,
			seal: Array.from(e.main)[0] ?? ""
		}, s = i.set(() => {
			s = null, a.value = null;
		}, n);
	}
	let d = U(() => t.arrival.value, (i) => {
		c(), _i.value;
		let a = r.scene.titleCard;
		if (!i?.fresh || !a.enabled || e.layout.value === "log" || e.still()) return;
		let o = t.steps.value, s = n(t.assets.worldviews()), u = m(it(o, i.from), it(o, i.index), {
			onLocation: a.onLocation,
			onTime: a.onTime,
			ancient: s
		});
		u && l(u, s);
	}), f = U(() => e.skipping(), (e) => {
		e && c();
	}), p = U(() => e.layout.value, (e) => {
		e === "log" && c();
	});
	function h() {
		d(), f(), p(), c();
	}
	return {
		card: a,
		dismiss: c,
		dispose: h,
		isOpen: () => a.value !== null
	};
}
// src/ui/window/floating.ts
function ed() {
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
var td = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, nd = "button, select, input, textarea, label, a, [role=\"button\"]";
function rd(e) {
	let t = N(null), n = N("");
	function i() {
		let n = e.value;
		t.value = r(n) ? S(n, ed(), st(n), td()) : null;
	}
	U(e, i, { immediate: !0 });
	function o() {
		t.value &&= lt(t.value, ed());
	}
	let c = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", o), globalThis.addEventListener?.("orientationchange", o), c?.addEventListener("resize", o), c?.addEventListener("scroll", o);
	let l = null;
	function u(i, o, s) {
		let c = t.value, u = e.value;
		if (!c || !r(u) || i.button !== 0) return;
		let d = i.clientX, f = i.clientY, p = s === "resize";
		p && (i.preventDefault(), n.value = s);
		let m = (e) => {
			let r = e.clientX - d, i = e.clientY - f;
			!p && Math.hypot(r, i) < 6 || (p = !0, n.value = s, e.preventDefault(), t.value = o(c, r, i, ed()));
		}, h = () => {
			l?.(), p && t.value && a(u, t.value), n.value = "";
		};
		l?.(), document.addEventListener("pointermove", m), document.addEventListener("pointerup", h), document.addEventListener("pointercancel", h), l = () => {
			document.removeEventListener("pointermove", m), document.removeEventListener("pointerup", h), document.removeEventListener("pointercancel", h), l = null;
		};
	}
	function d(e) {
		e.target?.closest?.(nd) || u(e, C, "move");
	}
	function f(e, t) {
		t.stopPropagation(), u(t, (t, n, r, i) => s(t, e, n, r, i), "resize");
	}
	let p = z(() => {
		let e = t.value;
		return e ? {
			left: `${e.left}px`,
			top: `${e.top}px`,
			width: `${e.width}px`,
			height: `${e.height}px`
		} : void 0;
	});
	return Wt(() => {
		l?.(), globalThis.removeEventListener?.("resize", o), globalThis.removeEventListener?.("orientationchange", o), c?.removeEventListener("resize", o), c?.removeEventListener("scroll", o);
	}), {
		rect: t,
		style: p,
		dragging: n,
		onBarPointerDown: d,
		onCornerPointerDown: f
	};
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var id = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], ad = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], od = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, sd = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, cd = { id: "igs-bar-btns" }, ld = { id: "igs-bar-pinned" }, ud = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], dd = ["innerHTML"], fd = { class: "stgal-stage-body" }, pd = {
	key: 4,
	class: "stgal-empty"
}, md = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, hd = ["data-igs-dialog-skin"], gd = ["data-stgal-corner", "onPointerdown"], _d = /* @__PURE__ */ G({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, i = t, a = ki(n.host, n.settings), s = Ht(() => import("./modules/HudBar.js")), l = n.settings.modules.hud === !0, u = z(() => a.cast.value);
		U([
			a.steps,
			a.cursor,
			pn
		], () => pn.value?.update(a.steps.value, a.cursor.value), { immediate: !0 });
		let d = z(() => oe(be.value)), f = N(null);
		U([f, () => d.value.id], ([e], t, n) => {
			e && n(ft(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let p = z(() => d.value.dread === void 0 ? void 0 : String(d.value.dread)), m = z(() => (yi.value, n.settings.reader.window)), h = z(() => r(m.value)), g = rd(m), _ = Mt(() => document.getElementById("stgal-root")), v = z(() => {
			yi.value;
			let e = n.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		U(f, (e, t, n) => {
			if (!e) return;
			let r = () => {
				a.stageSize.value = {
					width: e.clientWidth,
					height: e.clientHeight
				};
			};
			if (r(), typeof ResizeObserver != "function") return;
			let i = new ResizeObserver(r);
			i.observe(e), n(() => i.disconnect());
		}, { flush: "post" });
		let y = N(ct());
		U(y, (e) => o(e));
		let b = N(!1), x = z(() => a.layout.value === "adv"), S = z(() => !b.value && !!a.choices.value);
		U(() => a.layout.value, () => {
			b.value = !1;
		});
		let C = () => !!document.querySelector(".stgal-gallery-overlay"), w = Yi({
			hold: {
				active: () => T.isOpen(),
				release: () => T.dismiss()
			},
			host: n.host,
			store: a,
			dialogHidden: b,
			overlayOpen: () => a.indexTab.value !== "" || Z.value.open || C(),
			pageActive: () => document.visibilityState !== "hidden"
		}), T = $u({
			store: a,
			settings: n.settings,
			still: () => !!w.skip.value || po(),
			skipping: () => !!w.skip.value,
			layout: a.layout
		}), E = {
			host: n.host,
			settings: n.settings,
			store: a,
			dialogHidden: b,
			hasDialog: x,
			playback: w,
			fullscreen: _
		}, te = z(() => w.skip.value ? w.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : w.auto.value ? w.pause.value ? `自动播放 · ${qi[w.pause.value]}` : "自动播放" : ""), ne = z(() => (gi.value, c({
			settings: n.settings.toolbar,
			available: (e) => ca(e, E),
			dialogShown: x.value && !b.value && Ci(a.current.value?.event)
		})));
		Bt(la, {
			ctx: E,
			placement: ne,
			align: z(() => (gi.value, n.settings.toolbar.dialogBarAlign))
		});
		let re = z(() => (gi.value, n.settings.toolbar.plate)), ie = z(() => {
			gi.value;
			let e = ut(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function ae() {
			xi() ? i("close") : D.value?.focus({ preventScroll: !0 });
		}
		let se = N(null);
		function ce() {
			let e = f.value, t = se.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = ee(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		U([f, () => d.value.id], () => void B(ce), { flush: "post" });
		let le = z(() => {
			switch (a.layout.value) {
				case "nvl": return Uo;
				case "log": return ns;
				default: return Fo;
			}
		}), D = N(null), ue = a.chosenLayout.value === "log" ? "adv" : a.chosenLayout.value;
		function de(e) {
			switch (e) {
				case "close": return i("close"), !0;
				case "next": return b.value ? b.value = !1 : w.advance(), !0;
				case "force-skip": return w.toggleSkip("all"), !0;
				case "log": return !a.autoLog.value && (a.chosenLayout.value === "log" ? a.setLayout(ue) : (ue = a.chosenLayout.value, a.setLayout("log")), !0);
				case "turn-first": return a.indexJump("first");
				case "turn-latest": return a.jumpToEnd(), !0;
			}
			let t = sa.get(e);
			return !t?.run || !ca(e, E) || t.disabled?.(E) ? !1 : (t.run(E), !0);
		}
		function fe(e) {
			if (C()) return;
			let t = ra(e, D.value);
			if (t) {
				if (Z.value.open) t === "close" && (e.preventDefault(), ae());
				else if (a.indexTab.value) t === "close" && (e.preventDefault(), a.closeIndex());
				else if (Zi.has(t)) {
					if (!S.value) return;
					e.preventDefault(), t === "choice" ? a.choose(je(e.code)) : a.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && _.active.value ? (e.preventDefault(), _.exit()) : t === "close" && S.value && a.collapseChoices() ? (e.preventDefault(), D.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), de(t));
			}
		}
		let pe = null;
		function me() {
			document.visibilityState === "hidden" && a.flushProgress();
		}
		return zt(() => {
			a.refresh(), pe = fn(n.host, () => void a.refresh()), document.addEventListener("keydown", fe), document.addEventListener("visibilitychange", me), D.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", a.flushProgress);
		}), Wt(() => {
			_.exit(), Z.value.open && xi(), w.dispose(), T.dispose(), a.flushProgress(), pn.value?.stop(), pe?.(), document.removeEventListener("keydown", fe), document.removeEventListener("visibilitychange", me), window.removeEventListener("pagehide", a.flushProgress);
		}), (t, n) => (Y(), W("div", {
			ref_key: "overlayEl",
			ref: D,
			class: "stgal-overlay",
			"data-stgal-window": m.value,
			"data-stgal-fullscreen": j(_).active.value || void 0,
			"data-stgal-dragging": j(g).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [K("div", {
			ref_key: "stageEl",
			ref: f,
			class: M(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !y.value,
				"igs-dialog-hidden": b.value
			}]),
			"data-igs-dialog-skin": d.value.id,
			"data-igs-dread": p.value,
			"data-igs-bar-plate": re.value,
			style: F([
				ie.value,
				v.value,
				j(_).active.value ? void 0 : j(g).style.value
			]),
			"data-stgal-auto": j(w).auto.value ? "1" : void 0,
			"data-stgal-skip": j(w).skip.value || void 0,
			"data-stgal-pause": j(w).pause.value || void 0
		}, [
			K("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[2] ||= (e) => j(_).active.value || j(g).onBarPointerDown(e)
			}, [
				n[4] ||= K("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				te.value ? (Y(), W("span", od, P(te.value), 1)) : V("", !0),
				K("div", sd, [
					R(K("div", cd, [(Y(!0), W(q, null, L(ne.value.top, (e) => (Y(), J(Sa, {
						id: e.id,
						key: e.id,
						ctx: E,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[jt, !y.value]]),
					K("div", ld, [(Y(!0), W(q, null, L(ne.value.pinned, (e) => (Y(), J(Sa, {
						id: e.id,
						key: e.id,
						ctx: E,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))]),
					K("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: y.value ? "展开工具栏" : "收起工具栏",
						"aria-label": y.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !y.value,
						onClick: n[0] ||= (e) => y.value = !y.value,
						innerHTML: j(Q).toggleBar
					}, null, 8, ud),
					K("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[1] ||= (e) => i("close"),
						innerHTML: j(Q).close
					}, null, 8, dd)
				])
			], 32),
			K("main", fd, [
				n[6] ||= K("div", {
					class: "igs-click-layer",
					"aria-hidden": "true"
				}, null, -1),
				l ? (Y(), J(j(s), {
					key: 0,
					scene: j(a).scene.value,
					cast: u.value
				}, null, 8, ["scene", "cast"])) : V("", !0),
				(Y(), J(Lt(le.value), { store: j(a) }, null, 8, ["store"])),
				S.value ? (Y(), J(Qu, {
					key: 1,
					store: j(a),
					settings: e.settings,
					"data-stgal-choice-layout": j(a).layout.value
				}, null, 8, [
					"store",
					"settings",
					"data-stgal-choice-layout"
				])) : V("", !0),
				Vt(Yu, { title: j(T) }, null, 8, ["title"]),
				Vt(vl, { store: j(a) }, null, 8, ["store"]),
				Vt(bl, { store: j(a) }, null, 8, ["store"]),
				j(a).indexTab.value ? (Y(), J(Gu, {
					key: 2,
					store: j(a)
				}, null, 8, ["store"])) : V("", !0),
				j(Z).open ? (Y(), J(hl, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: j(a),
					onClose: ae
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : V("", !0),
				j(a).steps.value.length ? V("", !0) : (Y(), W("div", pd, "当前聊天没有可演出的内容。")),
				K("div", md, [K("div", {
					ref_key: "probeEl",
					ref: se,
					class: "igs-dialog",
					"data-igs-dialog-skin": d.value.id
				}, [...n[5] ||= [K("div", { class: "igs-text" }, "　", -1)]], 8, hd)])
			]),
			h.value && !j(_).active.value ? (Y(!0), W(q, { key: 0 }, L(j(dt), (e) => (Y(), W("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => j(g).onCornerPointerDown(e, t),
				onClick: n[3] ||= I(() => {}, ["stop"])
			}, null, 40, gd))), 128)) : V("", !0)
		], 14, ad)], 8, id));
	}
}), vd = "stgal-root", yd = null, bd = null;
function xd() {
	return !!document.getElementById(vd);
}
function Sd(e, t) {
	if (document.getElementById(vd)) return;
	let n = document.createElement("div");
	n.id = vd, document.body.appendChild(n), yd = Ot(_d, {
		host: e,
		settings: t,
		onClose: () => Cd()
	}), yd.mount(n), bd = Ac(n);
}
function Cd() {
	bd?.(), bd = null, yd &&= (yd.unmount(), null), document.getElementById(vd)?.remove();
}
// src/host/power.ts
var wd = /* @__PURE__ */ new Set();
function Td(e) {
	return wd.add(e), () => wd.delete(e);
}
async function Ed(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, k(e), n || Cd();
		for (let e of wd) e(n);
		await $n(e, t), await ht({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var Dd = "stgal-qr", Od = "ST-Gal", kd = null, Ad = null;
function jd() {
	Ad?.remove(), Ad = null;
}
function Md(e, t) {
	jd();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", jd);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), jd(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), Ad = n;
}
function Nd() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Pd(e, t, n) {
	let r = document.createElement("div");
	r.id = Dd, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${Od}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void Ed(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void Ed(e, t, !0)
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
		t.enabled ? n.openReader() : Md(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), Md(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Md(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function Fd(e, t, n) {
	let r = document.getElementById(Dd);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Nd();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Pd(e, t, n))));
}
function Id(e, t, n) {
	if (kd) return;
	let r = () => Fd(e, t, n);
	kd = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && kd.observe(i, {
		childList: !0,
		subtree: !0
	}), kd.observe(document.body, { childList: !0 }), Td(() => document.getElementById(Dd)?.stgalSync?.()), r();
}
function Ld(e, t, n) {
	Fd(e, t, n);
}
// src/ui/settings-panel.ts
var Rd = "stgal-settings-panel", zd = [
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
function Bd(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function Vd(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Rd)) return;
	let i = document.createElement("div");
	i.id = Rd, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${Bd("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${Bd("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${Bd("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${Bd("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${zd.map(([e, n]) => Bd(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		Ed(e, t, n.target.checked);
	}), Td((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, k(e), Ld(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, En(t), k(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, k(e), $n(e, t);
	});
	for (let [n, , r] of zd) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, k(e), r === "sync" ? ht({
			host: e,
			settings: t
		}) : r === "shop" && xn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of zd) a(`mod-${e}`).checked = t.modules[e] === !0;
		Ld(e, t, n), ht({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var Hd = !1;
async function Ud(e, t) {
	if (Hd) return 0;
	Hd = !0;
	let n = 0;
	try {
		let r = (await Kt(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = We(r.map((e) => Yt(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!ln(e, o)) try {
				await tn(e, t, o, sr(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Hd = !1;
	}
	return n;
}
function Wd(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Ud(e, t);
	});
}
// src/main.ts
async function Gd() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Sn();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = Qe(e);
	at(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), Ge(t.theme), Qt(e, t);
	let n = {
		openReader: () => {
			t.enabled && Sd(e, t);
		},
		closeReader: () => Cd(),
		openSettings: () => {
			let n = xd();
			n || Sd(e, t), bi({ closeReader: !n });
		}
	};
	Tn(e, t, n), Id(e, t, n), Vd(e, t, n), er(e, t), Wd(e, t), Cn(), await ht({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Kd() {
	Gd();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Kd) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Kd, { once: !0 }) : Kd();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
