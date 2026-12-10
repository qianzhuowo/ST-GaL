import { $ as e, A as t, B as n, C as r, D as i, E as a, F as o, G as s, H as c, I as l, J as u, Jt as d, K as f, L as p, M as m, N as h, O as g, P as _, Q as v, Qt as y, R as b, S as x, T as S, U as C, V as w, W as T, X as E, Xt as D, Y as O, Yt as ee, Z as te, Zt as k, _ as ne, _t as re, a as ie, an as ae, at as oe, b as A, bt as se, c as ce, cn as le, ct as ue, d as de, dn as fe, dt as pe, en as me, et as he, f as ge, fn as _e, ft as ve, g as ye, gt as be, h as xe, ht as Se, i as Ce, in as we, it as Te, j as Ee, k as De, l as Oe, ln as ke, lt as Ae, m as je, mt as Me, n as Ne, nn as Pe, nt as Fe, o as Ie, on as Le, ot as Re, p as ze, pt as Be, q as Ve, r as j, rn as He, rt as Ue, s as We, sn as Ge, st as Ke, t as qe, tn as Je, tt as Ye, u as Xe, un as Ze, ut as Qe, v as $e, vt as et, w as tt, x as nt, y as rt, yt as it, z as at } from "./modules/settings.js";
import { i as ot, r as st, t as ct } from "./modules/registry.js";
import { T as M, et as N, m as P, p as lt, rt as F, tt as ut, v as dt } from "./modules/reactivity.esm-bundler.js";
import { o as ft } from "./modules/nai.js";
import { _ as pt, c as mt, d as ht, h as gt, o as _t, r as vt, t as yt } from "./modules/store.js";
import { a as bt, c as xt, d as I, i as St, l as Ct, n as wt, o as Tt, r as Et, s as Dt, t as Ot } from "./modules/fullscreen.js";
import { D as kt, E as L, M as At, N as R, S as jt, T as Mt, a as z, b as B, c as V, d as H, f as Nt, j as U, l as W, m as G, o as K, p as Pt, r as q, s as J, v as Ft, w as Y, x as It, y as Lt } from "./modules/runtime-core.esm-bundler.js";
import { n as Rt, r as zt, t as Bt } from "./modules/chat.js";
import { i as Vt } from "./modules/directive-tags.js";
import { a as Ht, c as Ut, d as Wt, f as Gt, h as Kt, i as qt, l as Jt, m as Yt, n as Xt, p as Zt, r as Qt, s as $t, t as en, u as tn } from "./modules/service.js";
import { r as nn } from "./modules/character-hook.js";
import { t as rn } from "./modules/events.js";
import { t as an } from "./modules/bgm-hook.js";
import { n as on, t as sn } from "./modules/item-hook.js";
import { n as cn, t as ln } from "./modules/challenge-hook.js";
import { n as un, t as dn } from "./modules/mahjong-hook.js";
import { t as fn } from "./modules/live2d-hook.js";
import { t as pn } from "./modules/stats-hook.js";
// src/host/context.ts
function mn() {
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
function hn() {
	ct("hello", () => import("./modules/hello.js")), ct("state", () => import("./modules/state.js")), ct("gallery", () => import("./modules/gallery.js")), ct("items", () => import("./modules/items.js")), ct("bgm", () => import("./modules/bgm.js")), ct("profile", () => import("./modules/profile.js")), ct("stats", () => import("./modules/stats.js")), ct("live2d", () => import("./modules/live2d.js")), ct("challenge", () => import("./modules/challenge.js")), ct("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var gn = "stgal-wand-entry";
function _n(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(gn)) return;
	let i = document.createElement("div");
	i.id = gn, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), vn(t);
}
function vn(e) {
	let t = document.getElementById(gn);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var yn = "igs-character-card", bn = "igs-gen:", X = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function xn(e) {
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
function Sn(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Cn = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function wn(e, t) {
	let n = [];
	for (let r of Object.values(X(e))) {
		let e = X(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = X(e.files), o = null;
		for (let n of Cn) {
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
				let t = Sn(e[n]);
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
function Tn(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${yn} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: xn(n.library),
		images: wn(n.images, i),
		moodGroups: Pe(n.moodGroups),
		timeGroups: Pe(n.timeGroups),
		weatherGroups: Pe(n.weatherGroups),
		spriteLayouts: X(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function En(e) {
	return Tn(ft(e));
}
function Dn(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function On(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function kn(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = He(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of Je(a)) if (e[t]) return {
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
function An(e, t, n, r, i = "") {
	let a = On(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = kn(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = kn(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function jn(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = He(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function Mn(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Nn(e, t, n) {
	let r = Mn(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = jn(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = jn(r.weathers, n.weather, t.weatherGroups);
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
function Pn(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Fn() {
	let e = P([]), t = P(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = me(t, i.moodGroups), n = me(n, i.timeGroups), r = me(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await mt(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = Dn(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), _t(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t) {
		for (let n of e.value) {
			let e = On(n.library, t);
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
			let e = An(i.library, a, t, n, r);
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
			let e = Nn(r.library, n, t);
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
			let e = Nn(r.library, n, t);
			if (!e.ref) continue;
			let i = Dn(e.ref);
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
		} : o(i, bn + n.slice(r + 1));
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
var In = "ST-GaL", Ln = 1, Rn = 0, zn = 40, Bn = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Vn(e) {
	return e.length > zn ? `${e.slice(0, zn).join("、")}等` : e.join("、");
}
function Hn(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Vn(o)}）`), i.length && (s += `：表情 ${Vn(i)}`), a.length && (s += `；服装 ${Vn(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Vn(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Vn(n)}`), r.join("\n");
}
function Un(e) {
	let t = Hn(e);
	return t ? `${Bn}\n${t}` : Bn;
}
function Wn(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? Un(n) : "";
	r.setExtensionPrompt(In, i, Ln, t.prompt.depth, !1, Rn);
}
// src/prompt/sync.ts
async function Gn(e, t) {
	let n = [];
	for (let t of Pn(e)) try {
		let e = await mt(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Wn(e, t, n);
}
function Kn(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Gn(e, t)), Gn(e, t);
}
function qn(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function Jn(e, t = 3) {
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
var Yn = Object.freeze({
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
function Xn(e, t) {
	let n = Math.max(0, Math.min(3, Math.floor(t)));
	return n ? Yn[e][n] : [];
}
function Zn(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function Qn(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function $n(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Qn(n)) : n.index > t && a.push(Qn(n)) : n.floor === r - 1 && n.index < t && i.push(Qn(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: ye(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function er(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function tr(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function nr(e) {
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
function rr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!ge(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function ir(e, t, n, r = -1, i = rr(e)) {
	let a = e[t];
	if (!a || !ge(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: er(nr(a)),
		hash: c === void 0 ? "" : tr(c)
	};
}
function ar(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function or(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function sr(e, t, n, r = rr(e)) {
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
	let o = r.get(a), s = o.map((t) => er(nr(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && tr(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var cr = "stgal.reading:", lr = "stgal_reading", ur = "quick";
function dr() {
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
function fr(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function pr(e) {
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
function mr(e) {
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
var hr = /^(https?:|\/|user\/|cg:|pack:)/;
function gr(e) {
	let t = mr(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && hr.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var _r = (e, t) => t.at - e.at;
function vr(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = gr(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(_r).slice(0, 10);
}
function yr(e) {
	let t = dr();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = mr(n.last), t.far = mr(n.far);
	let r = pr(n.read);
	t.read = fr(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = gr(n.quick);
	return t.quick = i ? {
		...i,
		key: ur
	} : null, t.slots = vr(n.slots), t;
}
var br = (e, t) => e ? t && t.at > e.at ? t : e : t, xr = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Sr = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function Cr(e, t) {
	let n = yr(e), r = yr(t), i = pr(n.read);
	for (let e of pr(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Sr(o.get(e.key), e));
	return {
		v: 1,
		last: br(n.last, r.last),
		far: xr(n.far, r.far),
		read: fr(i),
		partial: a,
		quick: Sr(n.quick, r.quick),
		slots: [...o.values()].sort(_r).slice(0, 10)
	};
}
function wr(e, t, n) {
	let r = yr(e), i = (e) => !!(e && e.floor <= t), a = [...pr(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: fr(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Tr(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = dr(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = fr(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(cr + s, JSON.stringify(n)), o.localWrites++;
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
		return gr({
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
			if (g(), s = n, c = dr(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(cr + s);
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
				c = Cr(t, n), n && (u = JSON.stringify(yr(n)));
			}
			return l = pr(c.read), f++, p();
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
			let t = x(e, ur, c.quick?.name ?? "");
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
			s && (c = yr(e), l = pr(c.read), y());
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
var Er = "stgal.rewind", Dr = "已从此处开始新分支，原剧情保留在原聊天", Or = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", kr = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Ar = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, jr = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), Mr = (e) => ({
	ok: !1,
	reason: e,
	text: Ar[e]
});
function Nr(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function Pr(e) {
	try {
		e?.removeItem(Er);
	} catch {}
}
async function Fr(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = Bt(t.host);
	if (!a || !r) return Mr("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return Mr("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return Mr("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return Mr("swipe-changed");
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
			seed: wr(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Er, JSON.stringify(i));
	} catch {
		return Pr(r), Mr("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return Pr(r), Mr("branch-failed");
	let f = Nr(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Er, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function Ir(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = Nr(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (Pr(n), null) : jr(e, String(r.from ?? "")) || r.branch && !jr(e, r.branch) ? null : (Pr(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function Lr(e) {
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
var Rr = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), zr = "stgal.index.group";
function Br(e) {
	return Rr.some(([t]) => t === e) ? e : "place";
}
function Vr(e = globalThis.localStorage) {
	try {
		return Br(e?.getItem(zr));
	} catch {
		return "place";
	}
}
function Hr(e, t = globalThis.localStorage) {
	try {
		t?.setItem(zr, e);
	} catch {}
}
var Ur = Object.freeze({
	chapter: 34,
	floor: 56
}), Wr = (e) => String(e).padStart(2, "0");
function Gr(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${Wr(t.getMonth() + 1)}-${Wr(t.getDate())}`;
}
function Kr(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? Gr(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : Gr(n);
}
function qr(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function Jr(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? qr(e.day, n) : "" : t === "place" ? e.place : "";
}
function Yr(e, t, n = /* @__PURE__ */ new Set(), r = Gr(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = Jr(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function Xr(e, t = Ur) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function Zr(e, t, n, r, i = 8) {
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
function Qr(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function $r(e, t, n, r = Gr(Date.now())) {
	let i = Yr(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function ei(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function ti(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/host/input.ts
var ni = "#send_textarea", ri = "#send_but";
function ii(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function ai(e, t, n = document) {
	let r = n.querySelector(ni);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(ri);
		return t ? (ii(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return ii(r, e), { ok: !0 };
}
function oi(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var si = [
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
}), ci = P(0), li = P(0), ui = P(0), di = P(0);
function fi(e = {}) {
	let t = Z.value;
	Z.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function pi() {
	let { closeReader: e } = Z.value;
	return Z.value = {
		...Z.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/ui/reader-store.ts
var mi = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function hi(e) {
	return !e || !mi.has(e.kind);
}
function gi(e) {
	return Tr({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => Bt(e),
			read: () => e.ctx().chatMetadata?.[lr],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[lr] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[lr] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function _i(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var vi = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", yi = "已找回最接近的位置", bi = "10/10";
function xi(e, t, n = gi(e)) {
	let r = dt([]), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = (e) => i.get(e), s = P(-1), c = P(t.layout), l = P({
		width: 0,
		height: 0
	}), u = z(() => (di.value, ie(t.reader.autoLog, l.value.width))), d = z(() => u.value ? "log" : c.value), f = () => (di.value, t.reader.perTap), p = P(!0), m = Fn(), h = dt(/* @__PURE__ */ new Map()), _ = P(0), v = P(0), y = P(null), b = P(0), x = !1, S = null, C = z(() => s.value >= 0 ? r.value[s.value] ?? null : null), w = z(() => rr(r.value)), T = z(() => ir(r.value, s.value, o, -1, w.value)), E = z(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), D = (e) => {
		let t = T.value;
		return t ? or(w.value, t.floor, e, (e) => E.value.has(e)) : -1;
	}, O = z(() => (T.value?.page ?? 0) <= 0), ee = z(() => !T.value || T.value.page >= T.value.total - 1), te = z(() => D(-1) >= 0), k = z(() => D(1) >= 0);
	function ne() {
		if (!x) return;
		let t = ir(r.value, s.value, o, zt(e), w.value);
		t && (n.note({
			...t,
			streaming: t.floor === zt(e)
		}), v.value++);
	}
	function re() {
		x = !0;
	}
	let ae = z(() => ye(r.value, s.value)), oe = z(() => je(r.value, s.value) < 0), A = z(() => xe(r.value, s.value) < 0), se = z(() => r.value.slice(0, s.value + 1).filter((e) => e.event.kind !== "scene")), ce = z(() => qn(l.value.width, l.value.height)), le = z(() => {
		let e = [];
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return Jn(e, ce.value);
	}), ue = z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || nn(n.character)
			});
		}
		return e;
	});
	function fe(e) {
		if (!e) return null;
		let t = ue.value.get(e);
		return m.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let pe = null, me = z(() => {
		let e = m.background(ae.value);
		return e.pending || (pe = e.url), pe;
	});
	function he(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: h.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function ge(t) {
		let n = he(t);
		if (!n) return null;
		_.value;
		let r = en(e, n);
		return {
			target: n,
			url: r ? Xt(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Qt.get(Ht(n)) ?? null
		};
	}
	async function _e(n) {
		let i = he(n);
		if (i) try {
			await qt(e, t, i, $n(r.value, n.index));
		} finally {
			_.value++;
		}
	}
	let ve = dt(null);
	function be(e, t, n) {
		let i = r.value[e];
		ve.value = {
			index: e,
			from: t,
			fresh: n && !!i && !vt(i)
		};
	}
	function Se(e, t = !1) {
		e < 0 || e >= r.value.length || (re(), y.value = null, I.value = -1, St.value = -1, be(e, s.value, t), s.value = e, p.value = je(r.value, e) < 0, ne());
	}
	function Ce() {
		return d.value === "log" ? Oe(r.value, s.value, f()) : je(r.value, s.value);
	}
	function we() {
		let e = Ce();
		e >= 0 ? Se(e, !0) : (re(), p.value = !0);
	}
	function Te() {
		let e = d.value === "log" ? Xe(r.value, s.value, f()) : xe(r.value, s.value);
		e >= 0 && Se(e), p.value = !1;
	}
	function Ee() {
		let e = D(-1);
		e >= 0 && Se(ar(w.value, e, "first"));
	}
	function ke() {
		let e = D(1);
		e >= 0 && Se(ar(w.value, e, "first"));
	}
	function Ae() {
		let e = T.value;
		e && Se(ar(w.value, e.floor, "first"));
	}
	function Me() {
		let e = T.value;
		e && Se(ar(w.value, e.floor, "last"));
	}
	function Ne() {
		Se(ze(r.value)), p.value = !0;
	}
	function Pe() {
		let e = y.value;
		e && Se(e.index);
	}
	function Fe() {
		y.value && (y.value = null, re(), ne());
	}
	function Ie(n) {
		c.value = n, t.layout = n, j(e);
	}
	async function Le() {
		await m.load(Pn(e));
		let t = await Rt(e), c = p.value ? null : ir(r.value, s.value, o, zt(e), w.value), l = Bt(e), u = l !== S;
		h.value = new Map(t.map((e) => [e.index, e.swipeId]));
		let d = [...t].reverse().find((e) => !e.isSystem);
		yt.value = d ? {
			index: d.index,
			isUser: d.isUser
		} : null, bt.value = zt(e) >= 0 || oi(), i = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), a = new Map(t.map((e) => [e.index, Kr(e.sendDate)])), _.value++;
		let f = t.filter((e) => !e.isSystem).map((e) => {
			let t = Vt(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = m.canonicalName(e.character));
			return t;
		}), g = de(f);
		if (u) {
			S = l, xt.value = "", I.value = -1, x = !1, p.value = !0, n.open(l);
			let e = Ir(l);
			if (e && n.replace(e.seed), v.value++, b.value++, r.value = g, ve.value = null, s.value = ze(g), e) {
				let t = sr(g, e.pos, o, w.value);
				t.index >= 0 ? Se(t.index) : re(), Ue(Dr);
				return;
			}
			Re();
		} else if (r.value = g, p.value || s.value >= g.length) {
			let e = s.value, t = ze(g);
			t !== e && t >= 0 && be(t, e, !0), s.value = t, ne();
		} else if (c) {
			let e = sr(g, c, o, w.value);
			e.index >= 0 && e.index !== s.value && (ve.value = null, s.value = e.index);
		}
	}
	function Re() {
		y.value = null;
		let e = n.last(), t = sr(r.value, e, o, w.value), i = T.value?.floor ?? -1;
		t.index < 0 || i < 0 ? re() : t.floor >= i ? (ve.value = null, s.value = t.index, p.value = je(r.value, t.index) < 0, re()) : y.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function Be() {
		n.flush();
	}
	let Ve = P(null), He = 0;
	function Ue(e) {
		Ve.value = {
			id: ++He,
			text: e
		};
	}
	let We = P("");
	function Ge(e = "floors") {
		We.value = e;
	}
	function Ke() {
		We.value = "";
	}
	function qe(e) {
		e < 0 || (Ke(), Se(e));
	}
	function Je() {
		let t = C.value;
		if (!t) return "";
		for (let n = s.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = he(i), o = a ? en(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return m.backgroundRef(ae.value);
	}
	function Ye() {
		let t = T.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === zt(e) ? "" : t.hash,
			thumb: Je(),
			place: ae.value.location,
			swipe: h.value.get(t.floor) ?? null
		} : null;
	}
	let Ze = z(() => (b.value, n.quick())), Qe = z(() => (b.value, n.slots()));
	function $e() {
		b.value++, v.value++;
	}
	function et() {
		let e = Ye(), t = e ? n.quickSave(e) : null;
		return $e(), Ue(t?.ok ? `已快速存档：${_i(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function tt(e) {
		let t = Ye();
		if (!t) return Ue("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return $e(), r.ok ? Ue(e ? `已覆盖：${r.slot.name || _i(r.slot)}` : `已存档：${_i(r.slot)}`) : Ue(r.reason === "full" ? `档位已满（${bi}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function nt(e, t) {
		let r = n.renameSlot(e, t);
		return $e(), r;
	}
	function rt(e) {
		let t = n.removeSlot(e);
		return $e(), t && Ue("已删除存档"), t;
	}
	function it(e) {
		if (!e) return Ue("还没有快速存档"), !1;
		let t = sr(r.value, e, o, w.value);
		if (t.index < 0) return Ue("当前聊天没有可演出的内容"), !1;
		qe(t.index);
		let n = [];
		t.reason !== "exact" && n.push(yi);
		let i = h.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(vi), n.length && Ue(n.join("；")), !0;
	}
	function at() {
		return it(n.quick());
	}
	let ot = P(!1);
	async function st(t, r = !1) {
		ot.value = !0;
		try {
			let i = await Fr(t, {
				host: e,
				data: () => n.data(),
				useCurrentSwipe: r
			});
			return i.ok && Ke(), i;
		} finally {
			ot.value = !1;
		}
	}
	function ct(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function M(e) {
		return e ? e.startsWith("cg:") ? Xt(e.slice(3)) : m.imageUrl(e).url : null;
	}
	let N = z(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: a.get(i.floor) ?? ""
		}));
		return e;
	}), lt = null, F = /* @__PURE__ */ new Map();
	function ut(e) {
		lt !== r.value && (F.clear(), lt = r.value);
		let t = F.get(e);
		if (t) return t;
		let n = w.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = Lr(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return F.set(e, s), s;
	}
	function ft(e) {
		return (w.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...Lr(n)
			};
		});
	}
	function pt(e) {
		return v.value, n.floorState(e);
	}
	function mt(e) {
		v.value;
		let t = (w.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let ht = z(() => (v.value, ei(N.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function gt(e, t = 0) {
		let n = w.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function _t(e) {
		let t = N.value, i = -1;
		if (e === "resume") i = y.value?.index ?? sr(r.value, n.last(), o, w.value).index;
		else if (e === "first") i = t.length ? gt(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? gt(t[t.length - 1].floor) : -1;
		else {
			let e = ht.value;
			e != null && (i = gt(e, mt(e)));
		}
		return i < 0 ? !1 : (qe(i), !0);
	}
	function vt(e) {
		v.value;
		let t = w.value.get(e.floor), r = t ? t.indexOf(e.index) : -1;
		return r >= 0 && n.isPageRead(e.floor, r);
	}
	let yt = dt(null), bt = P(!1), xt = P(""), I = P(-1), St = P(-1), Ct = z(() => {
		ui.value;
		let e = T.value;
		return e ? De(r.value, e.floor, i.get(e.floor), t.choices.bodyFallback) : null;
	});
	function wt(e) {
		return `${e.floor}:${h.value.get(e.floor) ?? 0}:${e.options.join("")}`;
	}
	let Tt = z(() => {
		let e = Ct.value, t = T.value, n = yt.value;
		return !e || !t || !n || !g({
			floor: t.floor,
			atFloorEnd: ee.value,
			latestFloor: n.index,
			latestIsUser: n.isUser,
			generating: bt.value
		}) || xt.value === wt(e) || I.value === s.value ? null : e;
	});
	function Et() {
		return Tt.value ? (I.value = s.value, St.value = -1, !0) : !1;
	}
	function Dt(e) {
		let t = Tt.value;
		if (!t) return !1;
		let n = t.options.length;
		return St.value = St.value < 0 ? e > 0 ? 0 : n - 1 : (St.value + e + n) % n, !0;
	}
	function Ot(e) {
		let n = Tt.value, r = n?.options[e];
		if (!n || r == null) return !1;
		let i = t.choices.clickAction, a = ai(r, i);
		return a.ok ? (xt.value = wt(n), St.value = -1, i === "fill" && Ue("已填入酒馆输入框"), !0) : (Ue(`选项没有发出：${a.reason}`), !1);
	}
	return {
		steps: r,
		cursor: s,
		layout: d,
		chosenLayout: c,
		autoLog: u,
		stageSize: l,
		follow: p,
		arrival: ve,
		current: C,
		scene: ae,
		cast: le,
		castCapacity: ce,
		visibleHistory: se,
		atEnd: oe,
		atStart: A,
		position: T,
		atFloorStart: O,
		atFloorEnd: ee,
		hasPrevTurn: te,
		hasNextTurn: k,
		assets: m,
		looks: ue,
		spriteUrl: fe,
		backgroundUrl: me,
		cgView: ge,
		generateCgAt: _e,
		go: Se,
		next: we,
		nextTarget: Ce,
		prev: Te,
		prevTurn: Ee,
		nextTurn: ke,
		firstPage: Ae,
		lastPage: Me,
		jumpToEnd: Ne,
		setLayout: Ie,
		refresh: Le,
		progress: n,
		readVersion: v,
		resumeOffer: y,
		acceptResume: Pe,
		dismissResume: Fe,
		flushProgress: Be,
		isStepRead: vt,
		notice: Ve,
		notify: Ue,
		indexTab: We,
		openIndex: Ge,
		closeIndex: Ke,
		jumpTo: qe,
		quickSlot: Ze,
		saveSlots: Qe,
		saveInput: Ye,
		indexFloors: N,
		floorSummary: ut,
		recallLines: ft,
		floorState: pt,
		farUnreadFloor: ht,
		floorStart: gt,
		indexJump: _t,
		pagesByFloor: w,
		quickSave: et,
		quickLoad: at,
		saveToSlot: tt,
		renameSlot: nt,
		removeSlot: rt,
		loadSlot: it,
		thumbUrl: M,
		rewind: st,
		rewinding: ot,
		floorRewindTarget: ct,
		latestFloor: yt,
		generating: bt,
		choiceSet: Ct,
		choices: Tt,
		choiceFocus: St,
		collapseChoices: Et,
		moveChoiceFocus: Dt,
		choose: Ot
	};
}
// src/reading/playback.ts
var Si = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ci = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), wi = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ti = Object.freeze({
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
}), Ei = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), Di = "stgal.playback";
function Oi() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var ki = (e, t) => e.some(([e]) => e === t);
function Ai(e) {
	let t = e && typeof e == "object" ? e : {}, n = Oi();
	return {
		typeSpeed: ki(Si, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: ki(wi, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: ki(Ei, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function ji(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(Di);
		return Ai(t ? JSON.parse(t) : null);
	} catch {
		return Oi();
	}
}
var Mi = P(ji());
function Ni(e, t = globalThis.localStorage) {
	let n = Ai({
		...Mi.value,
		...e
	});
	Mi.value = n;
	try {
		t?.setItem(Di, JSON.stringify(n));
	} catch {}
	return n;
}
function Pi(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function Fi(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function Ii(e, t) {
	let n = Ti[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function Li(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function Ri(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/playback.ts
var zi = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), Bi = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function Vi(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? Bi, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = P(null), s = null, c = 0, l = 0;
	function u() {
		s != null && i.clear(s), s = null;
	}
	function d() {
		return Pi(t.current.value?.event);
	}
	function f() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = Fi(d()), r = Li(i.now() - c, l, n);
		r >= n ? o.value = null : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(f, Math.max(16, l)));
	}
	function p() {
		u(), o.value = null;
		let e = t.current.value;
		l = Ci[Mi.value.typeSpeed], e && l > 0 && !v.value && !a() && (Fi(Pi(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, s = i.set(f, Math.max(16, l))));
	}
	function m() {
		return o.value ? (u(), o.value = null, !0) : !1;
	}
	function h(e) {
		let t = Pi(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : Ri(t, n.shown);
	}
	let g = z(() => o.value !== null && o.value.index === t.cursor.value), _ = P(!1), v = P(""), y = P(""), b = null, x = null, S = -1;
	function C() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? zt(n) >= 0 ? "generating" : "end" : "" : "hidden";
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
		let r = Ii(Mi.value.autoSpeed, Fi(d())) - (n - x);
		if (r > 0) return w(Math.min(200, r));
		x = null, t.next(), w(60);
	}
	function O() {
		let e = C();
		if (e) {
			let n = v.value;
			k(), e === "end" || e === "generating" ? t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读") : e === "choice" && t.notify("已停在选项处");
			return;
		}
		let n = t.steps.value, r = t.nextTarget();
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
	function ne(e = Mi.value.skipMode) {
		v.value === e ? k() : te(e);
	}
	function re() {
		v.value ? k() : e.hold?.release() || m() || t.next();
	}
	let ie = U(() => t.cursor.value, (e) => {
		x = null, v.value && e !== S && k(), p();
	}, { flush: "sync" }), ae = U(() => Mi.value.typeSpeed, (e) => {
		Ci[e] <= 0 && m();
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
var Hi = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), Ui = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), Wi = Object.freeze([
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
		keys: Hi,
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
]), Gi = new Map(Wi.flatMap((e) => e.keys.map((t) => [t, e.action]))), Ki = {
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
function qi(e) {
	return e.split("+").map((e) => Ki[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function Ji(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function Yi(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (Ji(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = Gi.get(i) ?? null;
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
}), Xi = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), Zi = (e) => () => e, $ = (e) => () => e, Qi = [
	{
		id: "first-turn",
		title: Zi("目录（续读、跳到某楼、回想、存档）"),
		icon: $(Q.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: Zi("上一轮"),
		icon: $(Q.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: Zi("第一页"),
		icon: $(Q.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: Zi("上一页"),
		icon: $(Q.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: Zi("下一页"),
		icon: $(Q.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: Zi("最后一页"),
		icon: $(Q.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: Zi("下一轮"),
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
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Mi.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: $(Xi.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: Zi("快速存档"),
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
		title: Zi("CG 图库"),
		icon: $(Xi.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? Xi.hideOn : Q.hide,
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
		icon: Zi(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? Xi.fullscreenExit : Xi.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: Zi("对话框皮肤"),
		icon: $(Xi.skin)
	},
	{
		id: "profile",
		title: Zi("人物资料"),
		icon: $(Xi.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "settings",
		title: Zi("设置"),
		icon: $(Q.settings),
		pressed: () => Z.value.open,
		run: () => Z.value.open ? void pi() : fi()
	}
];
for (let e of Qi) if (!pe.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var $i = new Map(Qi.map((e) => [e.id, e]));
function ea(e, t) {
	let n = $i.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var ta = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function na(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ra(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${na(n)}</option>`;
	return t(we, "跟随皮肤") + le.map((e) => t(e.key, e.label)).join("");
}
function ia(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${ke.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${na(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${na(Ze(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${ra(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${ra(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${na(t.customCss)}</textarea>
        </details>
    `;
}
function aa(e, t, n) {
	t.theme = Ge({
		...t.theme,
		...n
	}), Le(t.theme), j(e);
}
function oa(e, t, n) {
	let r = (e) => aa(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", Ze(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var sa = [
	"id",
	"aria-label",
	"data-act"
], ca = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], la = [
	"id",
	"title",
	"data-act"
], ua = ["innerHTML"], da = ["aria-label", "value"], fa = ["value", "title"], pa = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], ma = /* @__PURE__ */ G({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = z(() => $i.get(t.id)), r = z(() => n.value.title(t.ctx)), i = z(() => n.value.pressed?.(t.ctx)), a = z(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			aa(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (Y(), W("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: N(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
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
		}, F(t.label), 9, ca)), 64))], 10, sa)) : n.value.kind === "skin" ? (Y(), W("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: N(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [K("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, ua), K("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: M(ae),
			onChange: s,
			onKeydown: c[0] ||= I(() => {}, ["stop"])
		}, [(Y(!0), W(q, null, L(M(ke), (e) => (Y(), W("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, F(e.name), 9, fa))), 128))], 40, da)], 10, la)) : (Y(), W("button", {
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
		}, null, 10, pa));
	}
}), ha = ["data-stgal-cg-slot", "data-stgal-cg-state"], ga = ["src", "title"], _a = {
	key: 1,
	class: "stgal-cg-status"
}, va = /* @__PURE__ */ G({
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
		return (t, n) => (Y(), W("div", {
			class: N(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (Y(), W("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, ga)) : V("", !0), i.value === "done" ? e.variant === "stage" ? (Y(), W("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: I(o, ["stop"])
		}, "↻")) : V("", !0) : (Y(), W("div", _a, [K("span", null, F(a.value), 1), i.value === "empty" || i.value === "error" ? (Y(), W("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: I(o, ["stop"])
		}, F(i.value === "error" ? "重试" : "生成插图"), 1)) : V("", !0)]))], 10, ha));
	}
}), ya = ["data-stgal-item"], ba = { class: "stgal-item-icon" }, xa = ["src"], Sa = { key: 1 }, Ca = { class: "stgal-item-info" }, wa = { class: "stgal-item-title" }, Ta = { key: 0 }, Ea = {
	key: 0,
	class: "stgal-item-note"
}, Da = ["disabled"], Oa = {
	key: 2,
	class: "stgal-item-error"
}, ka = /* @__PURE__ */ G({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = P(!1), r = P(""), i = z(() => (on.value, sn.value?.url(t.item.name) ?? null)), a = z(() => !!sn.value && !on.value[t.item.name]);
		async function o() {
			if (sn.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await sn.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (Y(), W("div", {
			class: N(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [K("div", ba, [i.value ? (Y(), W("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, xa)) : (Y(), W("span", Sa, "🎁"))]), K("div", Ca, [
			K("div", wa, [
				s[0] ||= H("获得 ", -1),
				K("b", null, F(e.item.name), 1),
				s[1] ||= H(),
				e.item.count > 1 ? (Y(), W("span", Ta, "×" + F(e.item.count), 1)) : V("", !0)
			]),
			e.item.note ? (Y(), W("div", Ea, F(e.item.note), 1)) : V("", !0),
			a.value ? (Y(), W("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: I(o, ["stop"])
			}, F(n.value ? "正在画…" : "画物品图"), 9, Da)) : V("", !0),
			r.value ? (Y(), W("div", Oa, "出图失败：" + F(r.value), 1)) : V("", !0)
		])], 10, ya));
	}
}), Aa = ["data-stgal-challenge", "data-phase"], ja = { class: "stgal-challenge-info" }, Ma = { class: "stgal-challenge-title" }, Na = { class: "stgal-challenge-meta" }, Pa = { key: 0 }, Fa = { key: 1 }, Ia = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, La = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Ra = {
	key: 2,
	class: "stgal-challenge-outcome"
}, za = /* @__PURE__ */ G({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (cn.value, ln.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			ln.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (Y(), W("div", {
			class: N(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "⚔", -1), K("div", ja, [
			K("div", Ma, [r[0] ||= H("挑战 ", -1), K("b", null, F(e.challenge.event), 1)]),
			K("div", Na, [e.challenge.domain ? (Y(), W("span", Pa, F(e.challenge.domain), 1)) : V("", !0), e.challenge.difficulty ? (Y(), W("span", Fa, "难度：" + F(e.challenge.difficulty), 1)) : V("", !0)]),
			n.value?.phase === "settled" ? (Y(), W("div", Ia, "结果：" + F(n.value.outcome), 1)) : n.value?.phase === "pending" ? (Y(), W("div", La, "已打完（" + F(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (Y(), W("div", Ra, "扩展更新后这局无法继续，只能重打")) : V("", !0),
			i.value ? (Y(), W("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: I(a, ["stop"])
			}, F(i.value), 1)) : V("", !0)
		])], 10, Aa));
	}
}), Ba = ["data-phase"], Va = { class: "stgal-challenge-info" }, Ha = { class: "stgal-challenge-meta" }, Ua = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Wa = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Ga = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Ka = {
	key: 3,
	class: "stgal-challenge-outcome"
}, qa = /* @__PURE__ */ G({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (un.value, dn.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = z(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			dn.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (Y(), W("div", {
			class: N(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "🀄", -1), K("div", Va, [
			r[0] ||= K("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			K("div", Ha, [K("span", null, "对手：" + F(a.value), 1)]),
			n.value?.phase === "settled" ? (Y(), W("div", Ua, "结果：" + F(n.value.note), 1)) : n.value?.phase === "pending" ? (Y(), W("div", Wa, "已打完（" + F(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (Y(), W("div", Ga, F(n.value.note), 1)) : n.value?.phase === "stale" ? (Y(), W("div", Ka, "扩展更新后这局无法继续，只能重开")) : V("", !0),
			i.value ? (Y(), W("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: I(o, ["stop"])
			}, F(i.value), 1)) : V("", !0)
		])], 10, Ba));
	}
});
// src/modules/live2d/frame.ts
function Ja(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Ya.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Ya(e) {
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
var Xa = ["srcdoc", "data-stgal-live2d-ready"], Za = 45e3, Qa = /* @__PURE__ */ G({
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
		let n = e, r = t, i = P(null), a = P(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = Ja(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return jt(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Za), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), U(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), It(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (Y(), W("iframe", {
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
		}, null, 10, Xa));
	}
});
// src/skins/slice-scale.ts
function $a(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function eo(e) {
	let t = () => $a(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/sprite-stage.ts
var to = "cubic-bezier(.2,.7,.3,1)", no = 180, ro = 1500;
function io() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
var ao = lt(/* @__PURE__ */ new Map()), oo = /* @__PURE__ */ new Set();
async function so(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, ro))]), !t.naturalWidth || !t.naturalHeight) return null;
	let n = Math.max(1, Math.round(t.naturalHeight * 48 / t.naturalWidth)), r = document.createElement("canvas");
	r.width = 48, r.height = n;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) return null;
	i.drawImage(t, 0, 0, 48, n);
	try {
		return Ue(i.getImageData(0, 0, 48, n).data, 48, n);
	} catch {
		return null;
	}
}
function co(e) {
	!e || ao.has(e) || oo.has(e) || (oo.add(e), so(e).then((t) => {
		ao.set(e, Te(t));
	}).finally(() => oo.delete(e)));
}
function lo(e, t) {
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
function uo(t) {
	let { store: n, settings: r, playback: i, root: a, layout: o } = t, c = z(() => (li.value, r.sprite)), l = () => !!i.skip.value || io(), u = z(() => n.current.value?.event ?? null), d = z(() => {
		let e = u.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), p = z(() => Pi(u.value ?? void 0)), m = z(() => {
		let e = n.steps.value;
		for (let t = Math.min(n.cursor.value, e.length - 1); t >= 0; t--) {
			let n = e[t]?.event;
			if (n?.kind === "say" || n?.kind === "thought") return n.character;
		}
		return null;
	}), h = z(() => {
		let e = n.cast.value, t = Xn(o, e.length);
		return e.map((e, n) => ({
			actor: e,
			index: n,
			x: t[n],
			side: Zn(t[n])
		}));
	});
	function g(e) {
		return h.value.find((t) => t.actor === e)?.x ?? null;
	}
	function _(e) {
		return Ae(e, d.value, p.value, n.assets.aliasesOf(e));
	}
	let v = z(() => {
		let e = c.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function y(t) {
		if (!t) return {};
		let r = g(t), i = m.value, a = i ? g(i) : null, o = _(t), s = e(t), l = c.value.plantFeet ? n.spriteUrl(t) : null, u = l ? ao.get(l) ?? 0 : 0;
		return {
			"--stgal-seat-x": String(r ?? 50),
			"z-index": o === "speaker" ? "3" : o === "called" ? "2" : "1",
			"--igs-sprite-dim": te[o],
			"--igs-sprite-lean": `${r != null && t !== i ? oe(r, a) : 0}deg`,
			"--igs-cast-breathe": `${s.period}s`,
			"--igs-cast-breathe-delay": `${s.delay}s`,
			"--igs-sprite-feet": String(u)
		};
	}
	function b(e) {
		let t = h.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	U(() => c.value.plantFeet ? n.cast.value.map((e) => n.spriteUrl(e)) : [], (e) => e.forEach(co), { immediate: !0 });
	function x(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return a.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function S(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!c.value.motion.enterExit || l() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = Fe(r), a = Ye(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: to,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: to,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function C(e, t) {
		S(e, !0, t);
	}
	function w(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), S(e, !1, t);
	}
	let T = [];
	function E() {
		for (let e of T) try {
			e.cancel();
		} catch {}
		T = [];
	}
	U(() => ({
		cursor: n.cursor.value,
		cast: n.cast.value
	}), async (e, t) => {
		if (e.cursor === t.cursor) return;
		E();
		let r = n.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = u.value, a = d.value;
		if (!a || !i || l()) return;
		let o = !t.cast.includes(a), p = Ke({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: o
		}, c.value);
		if (!p) return;
		await B();
		let m = x(a);
		if (!m || m.hasAttribute("data-stgal-live2d")) return;
		let h = m.querySelector(".stgal-sprite-img") ?? m, g = p.type === "action" ? f[p.kind] : s, _ = lo(h, g);
		p.type === "action" && m.setAttribute("data-igs-sprite-action", p.kind), _ && (T.push(_), _.onfinish = () => {
			g.fill || m.removeAttribute("data-igs-sprite-action");
		});
	}), U(() => n.cursor.value, () => {
		a.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), U(() => n.cast.value.map((e) => ({
		actor: e,
		url: n.spriteUrl(e)
	})), async (e, t) => {
		if (!c.value.motion.emotionFade || l()) return;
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
				let t = x(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: no,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	});
	let D = /* @__PURE__ */ new Map();
	function O() {
		for (let e of [...D.values()]) try {
			e.cancel();
		} catch {}
		D.clear();
	}
	return U(() => h.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!c.value.motion.enterExit || l()) {
			O();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of h.value) {
			let n = x(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await B();
			for (let [t, n] of e) {
				let e = x(t);
				if (!e || typeof e.animate != "function") continue;
				D.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: to,
						composite: "add"
					});
					e.setAttribute("data-stgal-moving", ""), D.set(t, n);
					let i = () => {
						D.get(t) === n && (D.delete(t), e.removeAttribute("data-stgal-moving"));
					};
					n.onfinish = i, n.oncancel = i;
				} catch {}
			}
		}
	}), U(() => i.skip.value, (e) => {
		e && O();
	}), It(() => {
		E(), O();
	}), {
		sprite: c,
		seats: h,
		rootAttrs: v,
		spriteStyle: y,
		seatAttrs: b,
		tierOf: _,
		onEnter: C,
		onLeave: w
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var fo = ["data-stgal-transition"], po = 1500, mo = /* @__PURE__ */ G({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, r = Ft(ta).ctx, i = z(() => (li.value, r.settings.scene)), a = dt({
			url: t.store.backgroundUrl.value,
			ghost: null,
			token: 0
		}), o = t.store.scene.value.location;
		U(() => [t.store.backgroundUrl.value, t.store.scene.value.location], ([e, t]) => {
			if (e === a.value.url) return;
			let s = !!t && t === o;
			o = t;
			let c = !!r.playback.skip.value || io(), l = n({
				settings: i.value,
				from: a.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			a.value = p(a.value, e, l), a.value.ghost && d(a.value.ghost.token, e);
		});
		let s = P(null), l = P(null);
		function u(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, po))]);
		}
		async function d(e, t) {
			await B(), await u(t);
			let n = a.value.ghost, r = s.value;
			if (!n || n.token !== e || !r) return;
			let i = [];
			for (let e of T(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? l.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					i.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(i.map((e) => e.finished)).catch(() => null), a.value = b(a.value, e);
		}
		let f = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (Y(), W(q, null, [K("div", {
			class: N(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [a.value.url ? (Y(), W("div", {
			key: 0,
			class: N(`stgal-${e.variant}-bg`),
			style: ut({ backgroundImage: f(a.value.url) })
		}, null, 6)) : V("", !0), a.value.ghost ? (Y(), W("div", {
			key: a.value.ghost.token,
			ref_key: "ghostEl",
			ref: s,
			class: N(["stgal-bg-ghost", `stgal-${e.variant}-bg`]),
			"data-stgal-transition": a.value.ghost.choice.effect,
			style: ut(a.value.ghost.choice.effect === "blinds" ? void 0 : { backgroundImage: f(a.value.ghost.url) })
		}, [a.value.ghost.choice.effect === "blinds" ? (Y(!0), W(q, { key: 0 }, L(M(8), (e) => (Y(), W("div", {
			key: e,
			class: "stgal-bg-stripe",
			style: ut({
				backgroundImage: f(a.value.ghost.url),
				clipPath: M(c)(e - 1)
			})
		}, null, 4))), 128)) : V("", !0)], 14, fo)) : V("", !0)], 2), a.value.ghost?.choice.effect === "black" ? (Y(), W("div", {
			key: `c${a.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: l,
			class: N(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : V("", !0)], 64));
	}
}), ho = {
	key: 0,
	class: "stgal-adv-scene"
}, go = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], _o = ["src", "alt"], vo = { key: 2 }, yo = {
	key: 5,
	class: "igs-dialog-layer"
}, bo = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], xo = {
	key: 0,
	class: "igs-speaker"
}, So = ["data-igs-wait", "data-igs-typewriter"], Co = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, wo = ["data-igs-align"], To = /* @__PURE__ */ G({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Ft(ta), r = n.ctx.dialogHidden, i = z(() => n.placement.value.dialog), a = z(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = P(null), c = uo({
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
		}), m = z(() => o.typedParts(d.value)), h = z(() => o.isTyping.value), g = z(() => ae.value), _ = P(null);
		U([_, g], ([e], t, n) => {
			let r = s.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = eo(e), a = () => {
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
		let y = P(/* @__PURE__ */ new Set()), b = P(null), x = z(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (b.value = e.character), b.value;
		});
		function S(e) {
			let n = fn.value;
			if (!n || !e || e !== x.value || y.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function C(e, t) {
			y.value = /* @__PURE__ */ new Set([...y.value, e]), fn.value?.markFailed(e, t);
		}
		return (t, o) => (Y(), W("div", Lt({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, M(c).rootAttrs.value, { onClick: u }), [
			Nt(mo, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			v() ? (Y(), W("div", ho, F(v()), 1)) : V("", !0),
			Nt(St, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": M(l).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: M(c).onEnter,
				onLeave: M(c).onLeave
			}, {
				default: At(() => [(Y(!0), W(q, null, L(M(l), ({ actor: t }) => (Y(), W("div", Lt({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": p.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, M(c).seatAttrs(t), {
					"data-igs-tier": M(c).tierOf(t),
					"data-stgal-live2d": S(t) ? "" : void 0,
					style: M(c).spriteStyle(t)
				}), [S(t) ? (Y(), J(Qa, {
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
				}, null, 8, _o)) : (Y(), W("span", vo, F(t), 1))], 16, go))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			d.value?.event.kind === "image" ? (Y(), J(va, {
				key: 1,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (Y(), J(ka, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (Y(), J(za, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (Y(), J(qa, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : V("", !0),
			M(hi)(d.value?.event) && !M(r) ? (Y(), W("div", yo, [o[2] ||= K("div", { class: "igs-dialog-gradient-veil" }, null, -1), K("div", {
				ref_key: "dialogEl",
				ref: _,
				class: "igs-dialog",
				"data-igs-dialog-skin": g.value,
				"data-igs-has-speaker": p.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				p.value ? (Y(), W("div", xo, F(p.value), 1)) : V("", !0),
				K("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": h.value ? "running" : "complete"
				}, [H(F(m.value[0]), 1), m.value[1] ? (Y(), W("span", Co, F(m.value[1]), 1)) : V("", !0)], 8, So),
				o[1] ||= K("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (Y(), W("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= I(() => {}, ["stop"])
				}, [(Y(!0), W(q, null, L(i.value, (e) => (Y(), J(ma, {
					id: e.id,
					key: e.id,
					ctx: M(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, wo)) : V("", !0)
			], 8, bo)])) : V("", !0)
		], 16));
	}
}), Eo = ["data-stgal-actor", "data-igs-tier"], Do = ["src", "alt"], Oo = { key: 1 }, ko = ["data-stgal-veil"], Ao = {
	key: 0,
	class: "stgal-nvl-name"
}, jo = ["data-igs-typewriter"], Mo = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, No = /* @__PURE__ */ G({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Ft(ta).ctx, r = n.playback, i = P(null), a = uo({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = z(() => t.store.visibleHistory.value), c = z(() => t.store.current.value), l = z(() => {
			let e = c.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), u = P(null);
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
		return (t, n) => (Y(), W("div", Lt({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, M(a).rootAttrs.value, { onClick: n[0] ||= (e) => M(r).advance() }), [
			Nt(mo, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			Nt(St, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": M(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: M(a).onEnter,
				onLeave: M(a).onLeave
			}, {
				default: At(() => [(Y(!0), W(q, null, L(M(o), ({ actor: t }) => (Y(), W("div", Lt({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": l.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, M(a).seatAttrs(t), {
					"data-igs-tier": M(a).tierOf(t),
					style: M(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (Y(), W("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Do)) : (Y(), W("span", Oo, F(t), 1))], 16, Eo))), 128))]),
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
				"data-stgal-veil": M(o).length > 2 ? "" : void 0
			}, [(Y(!0), W(q, null, L(s.value, (t) => (Y(), W("div", {
				key: t.index,
				class: N(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [d(t) ? (Y(), W("span", Ao, F(d(t)), 1)) : V("", !0), t.event.kind === "image" ? (Y(), J(va, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (Y(), J(ka, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (Y(), J(za, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (Y(), J(qa, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Y(), W("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? M(r).isTyping.value ? "running" : "complete" : void 0
			}, [H(F(f(t)[0]), 1), f(t)[1] ? (Y(), W("span", Mo, F(f(t)[1]), 1)) : V("", !0)], 8, jo))], 2))), 128))], 8, ko)
		], 16));
	}
}), Po = { class: "stgal-log-list" }, Fo = {
	key: 0,
	class: "stgal-log-scene"
}, Io = [
	"data-read",
	"data-stgal-step",
	"onClick"
], Lo = { class: "stgal-log-body" }, Ro = ["data-igs-typewriter"], zo = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Bo = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, Vo = /* @__PURE__ */ G({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Ft(ta).ctx, r = n.playback, i = z(() => We(t.store.steps.value, t.store.cursor.value, t.store.isStepRead)), a = z(() => (di.value, Ie(t.store.steps.value, t.store.cursor.value, n.settings.reader.perTap))), o = (e) => e.step.index >= a.value && e.step.index <= t.store.cursor.value;
		function s(e) {
			let t = e.step.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let n = s(e), r = t.store.spriteUrl(n);
			return r ? {
				backgroundImage: `url("${r.replace(/"/g, "%22")}")`,
				"--stgal-log-hue": ce(n)
			} : { "--stgal-log-hue": ce(n) };
		}
		function l(e) {
			return r.typedParts(e.step);
		}
		function u(e, n) {
			o(e) || e.step.index === t.store.cursor.value || (n.stopPropagation(), t.store.go(e.step.index));
		}
		let d = P(null);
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
			onClick: n[0] ||= (e) => M(r).advance()
		}, [
			Nt(mo, {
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
			}, [K("div", Po, [(Y(!0), W(q, null, L(i.value, (t) => (Y(), W(q, { key: t.step.index }, [t.scene ? (Y(), W("div", Fo, F(t.scene), 1)) : V("", !0), K("div", {
				class: N(["stgal-log-row", {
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
				class: N(["stgal-log-av", { "stgal-log-av-letter": !e.store.spriteUrl(s(t)) }]),
				style: ut(c(t)),
				"aria-hidden": "true"
			}, F(e.store.spriteUrl(s(t)) ? "" : s(t).slice(0, 1)), 7)) : V("", !0), K("div", Lo, [s(t) && !t.cont ? (Y(), W("span", {
				key: 0,
				class: "stgal-log-name",
				style: ut({ "--stgal-log-hue": M(ce)(s(t)) })
			}, F(s(t)), 5)) : V("", !0), t.step.event.kind === "image" ? (Y(), J(va, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (Y(), J(ka, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (Y(), J(za, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (Y(), J(qa, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Y(), W("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? M(r).isTyping.value ? "running" : "complete" : void 0
			}, [H(F(l(t)[0]), 1), l(t)[1] ? (Y(), W("span", zo, F(l(t)[1]), 1)) : V("", !0)], 8, Ro))])], 10, Io)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (Y(), W("div", Bo, "生成中…")) : V("", !0)])], 512)
		]));
	}
});
// src/ui/playback-panel.ts
function Ho(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function Uo() {
	let e = Mi.value, t = Wi.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(qi).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${Ho("typeSpeed", "打字速度", Si, e.typeSpeed)}
        ${Ho("autoSpeed", "自动播放速度", wi, e.autoSpeed)}
        ${Ho("skipMode", "跳过", Ei, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function Wo(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Ni({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
function Go(e) {
	let t = e.choices, n = a.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`;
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
function Ko(e, n, r) {
	n.choices = t({
		...n.choices,
		...r
	}), j(e), ui.value++;
}
function qo(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" ? Ko(t, n, { bodyFallback: r.checked }) : i === "clickAction" ? Ko(t, n, { clickAction: r.value }) : i === "fontSize" && Ko(t, n, { fontSize: Number(r.value) });
	});
}
// src/ui/stage-panel.ts
var Jo = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function Yo(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Xo(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function Zo(e, t = !0) {
	let n = w(e.sprite, e.scene);
	return [...O, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${E[e]}</option>`).join("");
}
function Qo(e) {
	let t = e.transition;
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="scene">
            <b>转场与标题卡</b>
            <div class="stgal-settings-row">
                <span>背景转场</span>
                <select class="text_pole" data-stgal-scene="effect">${[["off", "关"], ...m.map((e) => [e, h[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join("")}</select>
            </div>
            <div class="stgal-settings-row">
                <span>转场速度</span>
                <select class="text_pole" data-stgal-scene="speed">${_.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${o[e]}</option>`).join("")}</select>
            </div>
            ${Xo("data-stgal-scene=\"titleCard\"", "过场标题卡（换地点或时间时报幕，点击或推进可提前收起）", e.titleCard)}
            <small class="stgal-settings-hint">同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。</small>
        </div>`;
}
function $o(e) {
	let t = e.sprite, n = Ve.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${u[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${Yo(t.actions.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${Zo(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘与转场一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${Jo.map(([e, n]) => Xo(`data-stgal-sprite-motion="${e}"`, n, t.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${Xo("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", t.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${n}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${Xo("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", t.plantFeet)}
        ${Qo(e.scene)}
    `;
}
function es(e, t, n) {
	n.sprite && (t.sprite = Re(n.sprite)), n.scene && (t.scene = at(n.scene)), j(e), li.value++;
}
function ts(e, t, n) {
	let r = () => {
		e.innerHTML = $o(n);
	}, i = (e, i = !1) => {
		es(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = Zo(n, !1), t.value = w(n.sprite, n.scene));
	};
	e.addEventListener("change", (e) => {
		let t = e.target, r = n.sprite, a = n.scene;
		if (t.dataset.stgalStage === "preset") {
			if (t.value !== "custom") {
				let e = t.value;
				i({
					sprite: v(r, e),
					scene: l(a, e)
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
		let c = t.dataset.stgalSpriteWords;
		if (c) {
			let e = {
				...r.actions.words,
				[c]: ue(t.value)
			};
			i({ sprite: {
				...r,
				actions: {
					...r.actions,
					words: e
				}
			} }), t.value = n.sprite.actions.words[c].join("，");
		}
	}), e.addEventListener("click", (t) => {
		if (!t.target.closest("[data-stgal-sprite-words-reset]")) return;
		let r = n.sprite;
		i({ sprite: {
			...r,
			actions: {
				...r.actions,
				words: he()
			}
		} }, !0), e.querySelector("details")?.setAttribute("open", "");
	});
}
// src/ui/draw-panel.ts
function ns(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function rs(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${ns(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${ns(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${ns(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${ns(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function is(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Ut()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : ns(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Zt();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Kt(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${ns(e.version)} 可用 · 白名单 ${ns(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Zt();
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
			await Yt(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await Gt(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${ns(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = Ne({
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
			let r = await tn(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && yt(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${ns(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), Gt(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = Ne({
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
var as = {
	tolerance: 40,
	feather: !0
};
function os(e, t, n) {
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
function ss(e, t, n, r = as) {
	let [i, a, o] = os(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function cs(e, t = as) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return ss(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function ls(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function us(e, t, n, r, i, a, o) {
	let s = ee(t, n), c = await Jt(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: y(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await cs(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var ds = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, fs = { class: "stgal-studio-head" }, ps = { class: "stgal-studio-card" }, ms = { class: "stgal-studio-form" }, hs = { class: "stgal-studio-row" }, gs = ["value"], _s = ["value"], vs = { class: "stgal-studio-row" }, ys = { class: "stgal-studio-row stgal-studio-row-top" }, bs = { class: "stgal-studio-row" }, xs = { class: "stgal-studio-row" }, Ss = ["disabled"], Cs = { class: "stgal-studio-row" }, ws = ["disabled"], Ts = { class: "stgal-studio-moods" }, Es = ["value"], Ds = { class: "stgal-studio-actions" }, Os = ["disabled"], ks = ["disabled"], As = ["disabled"], js = { "data-stgal-studio-mode": "" }, Ms = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Ns = { class: "stgal-studio-grid" }, Ps = ["data-stgal-studio-cell", "data-stgal-studio-state"], Fs = { class: "stgal-studio-thumb" }, Is = ["src", "alt"], Ls = { key: 1 }, Rs = {
	key: 2,
	class: "stgal-studio-error"
}, zs = { key: 3 }, Bs = { class: "stgal-studio-cell-bar" }, Vs = { key: 0 }, Hs = ["onUpdate:modelValue"], Us = ["disabled", "onClick"], Ws = "平和", Gs = /* @__PURE__ */ G({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Pn(n.host)[0] ?? "", a = n.settings.studio, o = P(a.dna[0]?.name ?? ""), s = lt(structuredClone(a.dna[0] ?? D(""))), c = P([...a.moods]), l = lt(/* @__PURE__ */ new Map()), u = P(!1), f = P(""), p = P(null), m = P(""), h = null, g = (e) => {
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
		}, _ = z(() => [...l].filter(([, e]) => e.state === "done" && e.keep && e.blob)), v = z(() => !u.value && !!s.name.trim() && !!s.appearance.trim());
		function y() {
			let e = k(s);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...c.value], j(n.host);
		}
		function b() {
			for (let e of l.values()) e.url && URL.revokeObjectURL(e.url);
			l.clear();
		}
		function x(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(s, structuredClone(t ?? D(""))), o.value = t?.name ?? "", b();
		}
		function S() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function C() {
			let e = await $t(n.settings);
			p.value = e ? e.img2img : null, m.value = e?.label ?? "";
		}
		let w = z(() => p.value === null ? "没有可用的出图通道" : p.value ? `图生图差分（${m.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${m.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function T(e) {
			let t = l.get(Ws);
			return t?.state === "done" && t.raw && t.key === ls(e) ? t.raw : null;
		}
		async function E(e, t) {
			let r = g(e);
			r.state = "running", r.error = "";
			try {
				let i = k(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== Ws && p.value ? T(i) : null;
				if (e !== Ws && p.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await us(n.settings, i, e, t, o, h?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: ls(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function O(e, t) {
			if (v.value) {
				y(), u.value = !0, f.value = "", h = new AbortController();
				try {
					await C();
					for (let n of e) if (h.signal.aborted || (await E(n, t(n)), n === Ws && p.value && g(n).state !== "done")) break;
				} finally {
					u.value = !1, h = null;
				}
			}
		}
		let ee = () => O([Ws], () => 0);
		function te() {
			let e = k(s), t = c.value.filter((e) => e !== Ws && g(e).state !== "done");
			return O(!e || !T(e) || c.value.includes(Ws) && g(Ws).state !== "done" ? [Ws, ...t] : t, () => 0);
		}
		async function ne(e) {
			await O([e], () => g(e).attempt + 1), e === Ws && p.value && [...l].some(([e, t]) => e !== Ws && t.state === "done") && (f.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let re = () => h?.abort();
		async function ie() {
			if (!u.value && i && _.value.length) {
				y(), u.value = !0;
				try {
					let e = _.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await pt(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), f.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					f.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return U(c, () => {
			a.moods = [...c.value], j(n.host);
		}), jt(() => void C()), It(() => {
			h?.abort(), b();
		}), (t, n) => (Y(), W("div", ds, [
			K("header", fs, [
				n[15] ||= K("b", null, "立绘工坊", -1),
				K("span", ps, "写入角色卡：" + F(M(i) || "（未打开角色聊天）"), 1),
				K("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			K("section", ms, [
				K("div", hs, [n[17] ||= K("label", null, "已存角色", -1), K("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => x(e.target.value)
				}, [n[16] ||= K("option", { value: "" }, "（新角色）", -1), (Y(!0), W(q, null, L(M(a).dna, (e) => (Y(), W("option", {
					key: e.name,
					value: e.name
				}, F(e.name), 9, _s))), 128))], 40, gs)]),
				K("div", vs, [n[18] ||= K("label", null, "角色名", -1), R(K("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[xt, s.name]])]),
				K("div", ys, [n[19] ||= K("label", null, "外观标签", -1), R(K("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[xt, s.appearance]])]),
				K("div", bs, [n[20] ||= K("label", null, "负面词", -1), R(K("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[xt, s.negativePrompt]])]),
				K("div", xs, [
					n[21] ||= K("label", null, "尺寸", -1),
					R(K("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						xt,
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
						xt,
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
						xt,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					K("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: S
					}, "🎲", 8, Ss)
				]),
				K("div", Cs, [
					K("label", null, [R(K("input", {
						"onUpdate:modelValue": n[8] ||= (e) => M(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => M(j)(e.host)
					}, null, 544), [[Tt, M(a).cutout]]), n[24] ||= H(" 抠除纯色背景", -1)]),
					n[25] ||= K("label", null, "容差", -1),
					R(K("input", {
						"onUpdate:modelValue": n[10] ||= (e) => M(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => M(j)(e.host)
					}, null, 544), [[
						xt,
						M(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= K("label", null, "差分强度", -1),
					R(K("input", {
						"onUpdate:modelValue": n[12] ||= (e) => M(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: p.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => M(j)(e.host)
					}, null, 40, ws), [[
						xt,
						M(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				K("div", Ts, [(Y(!0), W(q, null, L(M(d), (e) => (Y(), W("label", { key: e }, [R(K("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Es), [[Tt, c.value]]), H(" " + F(e), 1)]))), 128))]),
				K("div", Ds, [
					K("button", {
						type: "button",
						disabled: !v.value,
						"data-stgal-studio-action": "base",
						onClick: ee
					}, "试画底图（平和）", 8, Os),
					K("button", {
						type: "button",
						disabled: !v.value,
						"data-stgal-studio-action": "all",
						onClick: te
					}, "批量生成所选表情", 8, ks),
					u.value ? (Y(), W("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: re
					}, "停止")) : V("", !0),
					K("button", {
						type: "button",
						disabled: u.value || !M(i) || !_.value.length,
						"data-stgal-studio-action": "commit",
						onClick: ie
					}, " 写入图包（" + F(_.value.length) + "） ", 9, As)
				]),
				K("small", js, F(w.value), 1),
				f.value ? (Y(), W("div", Ms, F(f.value), 1)) : V("", !0)
			]),
			K("section", Ns, [(Y(!0), W(q, null, L(c.value, (e) => (Y(), W("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": g(e).state
			}, [K("div", Fs, [g(e).url ? (Y(), W("img", {
				key: 0,
				src: g(e).url,
				alt: e
			}, null, 8, Is)) : g(e).state === "running" ? (Y(), W("span", Ls, "出图中…")) : g(e).state === "error" ? (Y(), W("span", Rs, F(g(e).error), 1)) : (Y(), W("span", zs, "未生成"))]), K("div", Bs, [
				K("b", null, F(e), 1),
				g(e).state === "done" ? (Y(), W("label", Vs, [R(K("input", {
					"onUpdate:modelValue": (t) => g(e).keep = t,
					type: "checkbox"
				}, null, 8, Hs), [[Tt, g(e).keep]]), n[27] ||= H(" 保留", -1)])) : V("", !0),
				K("button", {
					type: "button",
					disabled: !v.value,
					title: "换种子重画这一张",
					onClick: (t) => ne(e)
				}, "↻", 8, Us)
			])], 8, Ps))), 128))])
		]));
	}
}), Ks = "data-stgal-select-native", qs = "(max-width: 640px)", Js = 0, Ys = /* @__PURE__ */ new WeakMap(), Xs = /* @__PURE__ */ new WeakSet();
function Zs(e, t, n, r) {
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
var Qs = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function $s(e) {
	if (Ys.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${Qs}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, rc?.entry.select === e && rc.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	Ys.set(e, o), e.setAttribute(Ks, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), Zs(e, HTMLSelectElement.prototype, "value", a), Zs(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) Xs.has(t) || (Xs.add(t), Zs(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => rc?.entry === o ? sc() : ac(o)), n.addEventListener("keydown", (e) => dc(e, o)), a();
}
function ec(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function tc(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function nc(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!tc(e)) {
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
var rc = null;
function ic(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function ac(e) {
	sc();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(qs).matches, i = `stgal-select-${++Js}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(nc(n))) a.style.setProperty(e, t);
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
	rc = l, l.render();
	let u = ec(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), oc(a, n, r), lc(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && cc(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && sc();
	}, f = (e) => {
		a.contains(e.target) || sc();
	}, p = () => sc();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => sc()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function oc(e, t, n) {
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
function sc() {
	let e = rc;
	rc = null, e?.cleanup();
}
function cc(e, t) {
	let { select: n, button: r } = e;
	sc(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function lc(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function uc(e, t) {
	e.active = t, e.render(), lc(e.list);
}
function dc(e, t) {
	if (e.key === "Tab") {
		sc();
		return;
	}
	let n = rc?.entry === t ? rc : null, r = ic(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), ac(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), uc(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), uc(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), uc(n, r[0]);
			return;
		case "End":
			e.preventDefault(), uc(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), cc(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), sc();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && uc(n, o);
	}
}
var fc = /* @__PURE__ */ new WeakSet();
function pc(e) {
	if (fc.has(e)) return;
	fc.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	Zs(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function mc(e) {
	e instanceof HTMLSelectElement ? $s(e) : e instanceof HTMLInputElement && e.type === "range" && pc(e), e.querySelectorAll?.("select").forEach((e) => $s(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => pc(e));
}
function hc(e) {
	mc(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && mc(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || Ys.get(e)?.button.remove();
		});
		rc && !rc.entry.select.isConnected && sc();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), rc && e.contains(rc.entry.button) && sc();
	};
}
// src/ui/studio-root.ts
var gc = "stgal-studio-root", _c = null, vc = null;
function yc(e, t) {
	if (_c) return;
	let n = document.createElement("div");
	n.id = gc, n.className = "stgal-studio-overlay", Ot().appendChild(n), _c = bt(Gs, {
		host: e,
		settings: t,
		onClose: bc
	}), _c.mount(n), vc = hc(n);
}
function bc() {
	vc?.(), vc = null, _c?.unmount(), _c = null, document.getElementById(gc)?.remove();
}
// src/ui/settings/sections.ts
function xc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Sc(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Cc(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function wc(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${xc(t)}</option>`).join("")}</select>`;
}
var Tc = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function Ec(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${wc("data-stgal", "layout", Tc, e)}
        </div>
    `;
}
function Dc(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function Oc(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = Ce.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${wc("data-stgal-reader", "window", $e, t.window)}
        </div>
        <small class="stgal-settings-hint">浮窗：拖顶栏移动、拖四角改大小，位置大小记在本机。工具栏的「全屏」按钮（Shift+回车）在哪种窗口里都能用。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${wc("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${wc("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${wc("data-stgal-reader", "density", r, String(t.density))}
        </div>
    `;
}
function kc(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : r === "window" ? e.value : Number(e.value);
			n.reader = Ne({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, j(t), di.value++;
		});
	});
}
var Ac = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, jc = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, Mc = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function Nc(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? xc(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function Pc(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${wc("data-stgal-tb", "plate", ve.map((e) => [e, Ac[e]]), t.plate)}
        </div>
        ${Nc("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${wc("data-stgal-tb", "split", Be.map((e) => [e, jc[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${Nc("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${wc("data-stgal-tb", "dialogBarAlign", Qe.map((e) => [e, Mc[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function Fc(e, t, n) {
	let r = (e) => {
		n.toolbar = et({
			...n.toolbar,
			...e
		}), j(t), ci.value++, i();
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
			let t = be();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = Pc(n);
		}
	});
}
function Ic(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function Lc(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), j(t), Gn(t, n);
	});
}
function Rc() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n    ";
}
async function zc(e) {
	let t = En(new Uint8Array(await e.arrayBuffer()));
	return await gt(t), t.characterName;
}
function Bc(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await ht();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${xc(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Sc(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${xc(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${xc(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => yc(t, n));
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				Cc("success", `已导入角色卡「${await zc(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Cc("error", `导入失败：${e.message}`);
			}
			await a(), Gn(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await vt(i), await a(), Gn(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function Vc() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Hc(e, t, n) {
	Object.assign(t, Ne(n)), j(e), Le(t.theme), vn(t), li.value++, Gn(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function Uc(e, t, n, r) {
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
			Hc(t, n, i.settings), Cc("success", "设置已导入。"), r();
		} catch (e) {
			Cc("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var Wc = ["data-tab"], Gc = { class: "stgal-ix-bar" }, Kc = { class: "stgal-set-main" }, qc = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, Jc = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], Yc = ["data-stgal-set-body"], Xc = 640, Zc = /* @__PURE__ */ G({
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
		], a = P(null), o = P(null), s = P(typeof window < "u" && window.innerWidth <= Xc), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="theme">${ia(a)}</div>${Ec(s.chosenLayout.value)}<div data-stgal="reader">${Oc(a)}</div>`, oa(u(t, "theme"), r, a), Dc(t, (e) => s.setLayout(e)), kc(u(t, "reader"), r, a);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${Uo()}</div><hr><div data-stgal="choices">${Go(a)}</div>`, Wo(u(t, "playback")), qo(u(t, "choices"), r, a);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${$o(a)}</div>`, ts(u(t, "stage"), r, a);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${Pc(a)}</div>`, Fc(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${rs(a)}</div>`, is(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${Rc()}</div>`, l = Bc(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), st();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${Ic(a)}</div><hr><div data-stgal="data">${Vc()}</div>`, Lc(t, r, a), Uc(t, r, a, () => {
					ci.value++, d("data");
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
		return U(() => Z.value.tab, (e) => void B(() => d(e))), jt(() => {
			if (d(Z.value.tab), B(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= Xc);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), It(() => {
			l?.(), c?.disconnect();
		}), (e, t) => (Y(), W("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= I((e) => r("close"), ["self"]), t[2] ||= I(() => {}, ["stop"])]
		}, [K("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: N(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": M(Z).tab
		}, [K("header", Gc, [t[3] ||= K("b", { class: "stgal-ix-title" }, "设置", -1), K("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), K("div", Kc, [K("nav", qc, [(Y(!0), W(q, null, L(M(si), ([e, t]) => (Y(), W("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": M(Z).tab === e,
			onClick: (t) => f(e)
		}, F(t), 9, Jc))), 128))]), K("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": M(Z).tab
		}, null, 8, Yc)])], 10, Wc)]));
	}
}), Qc = { class: "stgal-resume-label" }, $c = 8e3, el = /* @__PURE__ */ G({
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
		return U(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), $c), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), It(a), (t, n) => (Y(), J(Et, { name: "stgal-resume" }, {
			default: At(() => [s.value ? (Y(), W("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= I(() => {}, ["stop"])
			}, [
				K("span", Qc, [
					n[3] ||= H("上次读到", -1),
					K("b", null, "第 " + F(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (Y(), W(q, { key: 0 }, [H(" · 第 " + F(s.value.page + 1) + " 页", 1)], 64)) : V("", !0)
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
}), tl = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, nl = /* @__PURE__ */ G({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = P(""), i = null;
		return U(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), It(() => {
			i && clearTimeout(i);
		}), (e, t) => (Y(), J(Et, { name: "stgal-notice" }, {
			default: At(() => [r.value ? (Y(), W("div", tl, F(r.value), 1)) : V("", !0)]),
			_: 1
		}));
	}
}), rl = ["data-stage"], il = { class: "stgal-rewind-text" }, al = { class: "stgal-rewind-actions" }, ol = ["disabled"], sl = ["disabled"], cl = /* @__PURE__ */ G({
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
		return (t, n) => (Y(), W("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [K("p", il, F(i.value === "confirm" ? M(Or) : i.value === "swipe" ? M(kr) : a.value), 1), K("div", al, [i.value === "failed" ? V("", !0) : (Y(), W("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, F(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, ol)), K("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, F(i.value === "failed" ? "知道了" : "取消"), 9, sl)])], 8, rl));
	}
}), ll = ["data-drawer"], ul = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, dl = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, fl = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, pl = ["disabled"], ml = ["disabled"], hl = ["disabled", "title"], gl = ["disabled"], _l = { class: "stgal-floors-tools" }, vl = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, yl = ["value"], bl = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, xl = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Sl = { class: "stgal-floors-chapter-name" }, Cl = { "aria-hidden": "true" }, wl = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], Tl = { class: "stgal-floors-no" }, El = { class: "stgal-floors-copy" }, Dl = { class: "stgal-floors-who" }, Ol = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, kl = {
	key: 1,
	class: "stgal-floors-mark"
}, Al = { class: "stgal-floors-text" }, jl = ["aria-label"], Ml = {
	key: 2,
	class: "stgal-floors-empty"
}, Nl = ["data-stgal-recall-floor"], Pl = { class: "stgal-floors-head" }, Fl = ["aria-expanded"], Il = { class: "stgal-floors-meta" }, Ll = { key: 0 }, Rl = { key: 1 }, zl = ["aria-expanded"], Bl = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], Vl = {
	key: 0,
	class: "stgal-recall-name"
}, Hl = { class: "stgal-recall-text" }, Ul = {
	key: 2,
	class: "stgal-floors-empty"
}, Wl = { class: "stgal-floors-nav" }, Gl = ["disabled"], Kl = ["disabled"], ql = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, Jl = 28, Yl = /* @__PURE__ */ G({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = Gr(Date.now()), i = P(Vr());
		U(i, (e) => Hr(e));
		let a = P(/* @__PURE__ */ new Set()), o = z(() => n.indexFloors.value), s = z(() => new Map(o.value.map((e) => [e.floor, e]))), c = z(() => Yr(o.value, i.value, a.value, r)), l = z(() => Xr(c.value)), u = z(() => n.position.value?.floor ?? -1), d = z(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = P(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = P(""), m = z(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = z(() => {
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
		let x = z(() => Zr(l.value.offsets, l.value.total, _.value, v.value)), S = z(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		jt(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), B(() => w(f.value));
		}), It(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = Qr(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - Ur.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		U(i, () => void B(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = P(t.narrow);
		U(() => t.narrow, (e) => {
			E.value = e;
		});
		function D(e) {
			E.value = e, e && B(() => w(f.value));
		}
		let O = null;
		function ee(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			O = E.value || n.clientX - r <= Jl ? {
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
		U(f, () => {
			ne.value = !1;
		});
		let re = P("");
		function ie() {
			let e = String(re.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = ti(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = $r(o.value, i.value, s.floor, r);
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
		return U(f, () => void B(() => {
			let e = de.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (Y(), W("div", {
			class: N(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ee,
			onTouchendPassive: te
		}, [
			K("aside", ul, [
				K("p", dl, F(h.value), 1),
				K("div", fl, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !oe.value,
						onClick: _[0] ||= (e) => M(n).indexJump("resume")
					}, "续读", 8, pl),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => M(n).indexJump("first")
					}, "第一楼", 8, ml),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: ae.value == null,
						title: ae.value == null ? "没有未读的楼" : `第 ${ae.value} 楼`,
						onClick: _[2] ||= (e) => M(n).indexJump("unread")
					}, "最远未读", 8, hl),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => M(n).indexJump("latest")
					}, "最新", 8, gl)
				]),
				K("div", _l, [K("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: I(ie, ["prevent"])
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
					"onUpdate:modelValue": _[4] ||= (e) => re.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[xt, re.value]])], 32), K("label", vl, [_[15] ||= K("span", { class: "stgal-sr" }, "楼层分组", -1), R(K("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(Y(!0), W(q, null, L(M(Rr), ([e, t]) => (Y(), W("option", {
					key: e,
					value: e
				}, F(t), 9, yl))), 128))], 512), [[Dt, i.value]])])]),
				p.value ? (Y(), W("p", bl, F(p.value), 1)) : V("", !0),
				c.value.length ? (Y(), W("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [K("div", {
					class: "stgal-floors-inner",
					style: ut({ height: `${l.value.total}px` })
				}, [(Y(!0), W(q, null, L(S.value, (e) => (Y(), W(q, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (Y(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: ut({
						top: `${e.top}px`,
						height: `${M(Ur).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					K("span", Sl, F(e.row.name), 1),
					K("small", null, F(e.row.count) + " 楼", 1),
					K("i", Cl, F(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, xl)) : (Y(), W("button", {
					key: 1,
					type: "button",
					class: N(["stgal-floors-row stgal-floors-floor", [`is-${M(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: ut({
						top: `${e.top}px`,
						height: `${M(Ur).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": M(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => k(e.row.floor)
				}, [
					K("span", Tl, F(e.row.floor), 1),
					K("span", El, [K("span", Dl, [K("b", null, F(M(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (Y(), W("small", Ol, "当前")) : e.row.floor === d.value ? (Y(), W("small", kl, "书签")) : V("", !0)]), K("span", Al, F(M(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					M(n).floorState(e.row.floor) === "read" ? V("", !0) : (Y(), W("i", {
						key: 0,
						class: N(["stgal-floors-dot", `is-${M(n).floorState(e.row.floor)}`]),
						"aria-label": ce[M(n).floorState(e.row.floor)]
					}, null, 10, jl))
				], 14, wl))], 64))), 128))], 4)], 544)) : (Y(), W("p", Ml, "没有可读的楼层"))
			]),
			e.narrow ? (Y(), W("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => D(!1)
			})) : V("", !0),
			A.value ? (Y(), W("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": A.value.floor
			}, [
				K("header", Pl, [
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
					}, [K("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), H("楼层 ", -1)]], 8, Fl)) : V("", !0),
					K("p", Il, [
						K("span", null, "第 " + F(A.value.floor) + " 楼", 1),
						A.value.place ? (Y(), W("span", Ll, F(A.value.place), 1)) : V("", !0),
						A.value.day ? (Y(), W("span", Rl, F(M(qr)(A.value.day, M(r))), 1)) : V("", !0),
						K("span", { class: N(`is-${A.value.state}`) }, F(ce[A.value.state]), 3)
					]),
					K("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => M(n).jumpTo(M(n).floorStart(A.value.floor))
					}, "阅读"),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": ne.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => ne.value = !ne.value
					}, "重来", 8, zl)
				]),
				ne.value ? (Y(), J(cl, {
					key: 0,
					store: M(n),
					target: M(n).floorRewindTarget(A.value.floor),
					onDone: _[10] ||= (e) => ne.value = !1
				}, null, 8, ["store", "target"])) : V("", !0),
				A.value.lines.length ? (Y(), W("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: de,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(Y(!0), W(q, null, L(A.value.lines, (e) => (Y(), W("li", { key: e.index }, [K("button", {
					type: "button",
					class: N(["stgal-recall-line", {
						"is-unread": !le(A.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === se.value ? "true" : void 0,
					onClick: (t) => M(n).jumpTo(e.index)
				}, [e.label ? (Y(), W("b", Vl, F(e.label), 1)) : V("", !0), K("span", Hl, F(e.text), 1)], 10, Bl)]))), 128))], 512)) : (Y(), W("p", Ul, "这楼没有可读的文字")),
				K("footer", Wl, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: A.value.pos <= 0,
						onClick: _[11] ||= (e) => ue(-1)
					}, "← 上一楼", 8, Gl),
					K("span", null, F(A.value.pos + 1) + " / " + F(o.value.length), 1),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: A.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => ue(1)
					}, "下一楼 →", 8, Kl)
				])
			], 8, Nl)) : (Y(), W("div", ql, [
				e.narrow ? (Y(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => D(!0)
				}, "楼层")) : V("", !0),
				_[17] ||= K("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				K("h3", null, F(m.value) + " / " + F(o.value.length) + " 楼", 1),
				_[18] ||= K("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, ll));
	}
}), Xl = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, Zl = { class: "stgal-saves-side" }, Ql = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, $l = ["disabled"], eu = ["disabled", "title"], tu = { "data-stgal-save-count": "" }, nu = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, ru = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], iu = ["src"], au = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, ou = { class: "stgal-saves-copy" }, su = {
	key: 0,
	class: "stgal-saves-tag"
}, cu = {
	key: 1,
	class: "stgal-saves-empty"
}, lu = ["data-stgal-detail"], uu = { class: "stgal-saves-hero" }, du = ["src"], fu = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, pu = { class: "stgal-saves-meta" }, mu = { key: 0 }, hu = {
	key: 1,
	class: "stgal-saves-title"
}, gu = {
	key: 2,
	class: "stgal-saves-head"
}, _u = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, vu = {
	key: 5,
	class: "stgal-saves-actions"
}, yu = ["disabled"], bu = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, xu = /* @__PURE__ */ G({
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
		U(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = P(""), l = P(!1), u = P(""), d = P(null);
		U(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : _i(e);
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
			t.store.quickSave() && (o.value = ur);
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
			l.value &&= (t.store.renameSlot(e.key, u.value === _i(e) ? "" : u.value), !1);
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
		return (t, p) => (Y(), W("div", Xl, [K("aside", Zl, [K("div", Ql, [K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, $l), K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= H(" 存到新档位", -1), K("small", tu, F(r.value) + "/" + F(M(10)), 1)], 8, eu)]), n.value.length ? (Y(), W("ol", nu, [(Y(!0), W(q, null, L(n.value, (t) => (Y(), W("li", { key: t.key }, [K("button", {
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
		}, null, 8, iu)) : (Y(), W("span", au)), K("span", ou, [K("strong", null, [t.isQuick ? (Y(), W("i", su, "快速")) : V("", !0), H(F(f(t)), 1)]), K("small", null, F(M(_i)(t)) + " · " + F(m(t.at)), 1)])], 8, ru)]))), 128))])) : (Y(), W("p", cu, "还没有存档"))]), s.value ? (Y(), W("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			K("div", uu, [e.store.thumbUrl(s.value.thumb) ? (Y(), W("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, du)) : (Y(), W("span", fu))]),
			K("p", pu, [
				K("span", null, F(M(_i)(s.value)), 1),
				s.value.place ? (Y(), W("span", mu, F(s.value.place), 1)) : V("", !0),
				K("span", null, F(m(s.value.at)), 1)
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
			}, null, 544)), [[xt, u.value]]) : (Y(), W("h3", hu, F(f(s.value)), 1)),
			s.value.head ? (Y(), W("p", gu, F(s.value.head), 1)) : V("", !0),
			c.value === "rewind" ? (Y(), J(cl, {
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
			}, null, 8, ["store", "target"])) : c.value ? (Y(), W("div", _u, [
				K("span", null, F(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				K("button", {
					type: "button",
					class: N(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, F(c.value === "delete" ? "删除" : "覆盖"), 3),
				K("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (Y(), W("div", vu, [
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
				}, "覆盖", 8, yu),
				K("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, lu)) : (Y(), W("div", bu, [p[12] ||= K("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), K("p", null, F(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Su = ["data-tab"], Cu = { class: "stgal-ix-bar" }, wu = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, Tu = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Eu = 640, Du = /* @__PURE__ */ G({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = P(null), n = P(typeof window < "u" && window.innerWidth <= Eu), r = null;
		jt(() => {
			if (B(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Eu);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), It(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (Y(), W("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= I((t) => e.store.closeIndex(), ["self"]), a[2] ||= I(() => {}, ["stop"])]
		}, [K("section", {
			ref_key: "el",
			ref: t,
			class: N(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [K("header", Cu, [
			a[3] ||= K("b", { class: "stgal-ix-title" }, "目录", -1),
			K("div", wu, [(Y(), W(q, null, L(i, ([t, n]) => K("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, F(n), 9, Tu)), 64))]),
			K("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (Y(), J(Yl, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (Y(), J(xu, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, Su));
	}
}), Ou = ["data-igs-tone"], ku = {
	key: 0,
	class: "stgal-title-main"
}, Au = {
	key: 1,
	class: "stgal-title-sub"
}, ju = /* @__PURE__ */ G({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = z(() => t.title.card.value), r = z(() => Ze(ae.value).tone);
		return (t, i) => n.value ? (Y(), W("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": r.value,
			style: ut({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= I((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (Y(), W("div", ku, F(n.value.main), 1)) : V("", !0), n.value.sub ? (Y(), W("div", Au, F(n.value.sub), 1)) : V("", !0)], 12, Ou)) : V("", !0);
	}
}), Mu = ["data-stgal-choice-source"], Nu = [
	"data-stgal-choice",
	"aria-keyshortcuts",
	"title",
	"onClick"
], Pu = /* @__PURE__ */ G({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = z(() => t.store.choices.value), r = z(() => (ui.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), i = P(null);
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
			style: ut(r.value),
			onClick: a[0] ||= I(() => {}, ["stop"])
		}, [(Y(!0), W(q, null, L(n.value.options, (t, r) => (Y(), W("button", {
			key: `${n.value.floor}:${r}:${t}`,
			type: "button",
			class: N(["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }]),
			"data-stgal-choice": r,
			"aria-keyshortcuts": r < 9 ? String(r + 1) : void 0,
			title: r < 9 ? `按 ${r + 1} 选择` : void 0,
			onClick: (t) => e.store.choose(r)
		}, F(t), 11, Nu))), 128))], 12, Mu)) : V("", !0);
	}
});
// src/ui/title-card.ts
function Fu(e) {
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
			ms: Ee
		}, o = r.set(() => {
			o = null, i.value = null;
		}, Ee);
	}
	let l = U(() => t.arrival.value, (r) => {
		if (s(), li.value, !r?.fresh || !n.scene.titleCard || e.layout.value === "log" || e.still()) return;
		let i = t.steps.value, a = C(ye(i, r.from), ye(i, r.index));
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
function Iu() {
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
var Lu = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, Ru = "button, select, input, textarea, label, a, [role=\"button\"]";
function zu(e) {
	let t = P(null), n = P("");
	function i() {
		let n = e.value;
		t.value = nt(n) ? A(n, Iu(), x(n), Lu()) : null;
	}
	U(e, i, { immediate: !0 });
	function a() {
		t.value &&= rt(t.value, Iu());
	}
	let o = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", a), globalThis.addEventListener?.("orientationchange", a), o?.addEventListener("resize", a), o?.addEventListener("scroll", a);
	let s = null;
	function c(r, i, a) {
		let o = t.value, c = e.value;
		if (!o || !nt(c) || r.button !== 0) return;
		let l = r.clientX, u = r.clientY, d = a === "resize";
		d && (r.preventDefault(), n.value = a);
		let f = (e) => {
			let r = e.clientX - l, s = e.clientY - u;
			!d && Math.hypot(r, s) < 6 || (d = !0, n.value = a, e.preventDefault(), t.value = i(o, r, s, Iu()));
		}, p = () => {
			s?.(), d && t.value && S(c, t.value), n.value = "";
		};
		s?.(), document.addEventListener("pointermove", f), document.addEventListener("pointerup", p), document.addEventListener("pointercancel", p), s = () => {
			document.removeEventListener("pointermove", f), document.removeEventListener("pointerup", p), document.removeEventListener("pointercancel", p), s = null;
		};
	}
	function l(e) {
		e.target?.closest?.(Ru) || c(e, r, "move");
	}
	function u(e, t) {
		t.stopPropagation(), c(t, (t, n, r, i) => tt(t, e, n, r, i), "resize");
	}
	let d = z(() => {
		let e = t.value;
		return e ? {
			left: `${e.left}px`,
			top: `${e.top}px`,
			width: `${e.width}px`,
			height: `${e.height}px`
		} : void 0;
	});
	return It(() => {
		s?.(), globalThis.removeEventListener?.("resize", a), globalThis.removeEventListener?.("orientationchange", a), o?.removeEventListener("resize", a), o?.removeEventListener("scroll", a);
	}), {
		rect: t,
		style: d,
		dragging: n,
		onBarPointerDown: l,
		onCornerPointerDown: u
	};
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var Bu = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], Vu = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], Hu = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, Uu = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Wu = { id: "igs-bar-btns" }, Gu = { id: "igs-bar-pinned" }, Ku = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], qu = ["innerHTML"], Ju = { class: "stgal-stage-body" }, Yu = {
	key: 4,
	class: "stgal-empty"
}, Xu = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Zu = ["data-igs-dialog-skin"], Qu = ["data-stgal-corner", "onPointerdown"], $u = /* @__PURE__ */ G({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = xi(n.host, n.settings), o = Pt(() => import("./modules/HudBar.js")), s = n.settings.modules.hud === !0, c = z(() => a.cast.value);
		U([
			a.steps,
			a.cursor,
			an
		], () => an.value?.update(a.steps.value, a.cursor.value), { immediate: !0 });
		let l = z(() => Ze(ae.value)), u = P(null);
		U([u, () => l.value.id], ([e], t, n) => {
			e && n(_e(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = z(() => l.value.dread === void 0 ? void 0 : String(l.value.dread)), f = z(() => (di.value, n.settings.reader.window)), p = z(() => nt(f.value)), m = zu(f), h = wt(() => document.getElementById("stgal-root")), g = z(() => {
			di.value;
			let e = n.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		U(u, (e, t, n) => {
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
		let _ = P(re());
		U(_, (e) => se(e));
		let v = P(!1), y = z(() => a.layout.value === "adv"), b = z(() => !v.value && !!a.choices.value);
		U(() => a.layout.value, () => {
			v.value = !1;
		});
		let x = () => !!document.querySelector(".stgal-gallery-overlay"), S = Vi({
			hold: {
				active: () => C.isOpen(),
				release: () => C.dismiss()
			},
			host: n.host,
			store: a,
			dialogHidden: v,
			overlayOpen: () => a.indexTab.value !== "" || Z.value.open || x(),
			pageActive: () => document.visibilityState !== "hidden"
		}), C = Fu({
			store: a,
			settings: n.settings,
			still: () => !!S.skip.value || io(),
			skipping: () => !!S.skip.value,
			layout: a.layout
		}), w = {
			host: n.host,
			settings: n.settings,
			store: a,
			dialogHidden: v,
			hasDialog: y,
			playback: S,
			fullscreen: h
		}, T = z(() => S.skip.value ? S.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : S.auto.value ? S.pause.value ? `自动播放 · ${zi[S.pause.value]}` : "自动播放" : ""), E = z(() => (ci.value, it({
			settings: n.settings.toolbar,
			available: (e) => ea(e, w),
			dialogShown: y.value && !v.value && hi(a.current.value?.event)
		})));
		Mt(ta, {
			ctx: w,
			placement: E,
			align: z(() => (ci.value, n.settings.toolbar.dialogBarAlign))
		});
		let D = z(() => (ci.value, n.settings.toolbar.plate)), O = z(() => {
			ci.value;
			let e = Me(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function ee() {
			pi() ? r("close") : oe.value?.focus({ preventScroll: !0 });
		}
		let te = P(null);
		function k() {
			let e = u.value, t = te.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = Se(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		U([u, () => l.value.id], () => void B(k), { flush: "post" });
		let ie = z(() => {
			switch (a.layout.value) {
				case "nvl": return No;
				case "log": return Vo;
				default: return To;
			}
		}), oe = P(null), A = a.chosenLayout.value === "log" ? "adv" : a.chosenLayout.value;
		function ce(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return v.value ? v.value = !1 : S.advance(), !0;
				case "force-skip": return S.toggleSkip("all"), !0;
				case "log": return !a.autoLog.value && (a.chosenLayout.value === "log" ? a.setLayout(A) : (A = a.chosenLayout.value, a.setLayout("log")), !0);
				case "turn-first": return a.indexJump("first");
				case "turn-latest": return a.jumpToEnd(), !0;
			}
			let t = $i.get(e);
			return !t?.run || !ea(e, w) || t.disabled?.(w) ? !1 : (t.run(w), !0);
		}
		function le(e) {
			if (x()) return;
			let t = Yi(e, oe.value);
			if (t) {
				if (Z.value.open) t === "close" && (e.preventDefault(), ee());
				else if (a.indexTab.value) t === "close" && (e.preventDefault(), a.closeIndex());
				else if (Ui.has(t)) {
					if (!b.value) return;
					e.preventDefault(), t === "choice" ? a.choose(i(e.code)) : a.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && h.active.value ? (e.preventDefault(), h.exit()) : t === "close" && b.value && a.collapseChoices() ? (e.preventDefault(), oe.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), ce(t));
			}
		}
		let ue = null;
		function de() {
			document.visibilityState === "hidden" && a.flushProgress();
		}
		return jt(() => {
			a.refresh(), ue = rn(n.host, () => void a.refresh()), document.addEventListener("keydown", le), document.addEventListener("visibilitychange", de), oe.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", a.flushProgress);
		}), It(() => {
			h.exit(), Z.value.open && pi(), S.dispose(), C.dispose(), a.flushProgress(), an.value?.stop(), ue?.(), document.removeEventListener("keydown", le), document.removeEventListener("visibilitychange", de), window.removeEventListener("pagehide", a.flushProgress);
		}), (t, n) => (Y(), W("div", {
			ref_key: "overlayEl",
			ref: oe,
			class: "stgal-overlay",
			"data-stgal-window": f.value,
			"data-stgal-fullscreen": M(h).active.value || void 0,
			"data-stgal-dragging": M(m).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [K("div", {
			ref_key: "stageEl",
			ref: u,
			class: N(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !_.value,
				"igs-dialog-hidden": v.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value,
			"data-igs-bar-plate": D.value,
			style: ut([
				O.value,
				g.value,
				M(h).active.value ? void 0 : M(m).style.value
			]),
			"data-stgal-auto": M(S).auto.value ? "1" : void 0,
			"data-stgal-skip": M(S).skip.value || void 0,
			"data-stgal-pause": M(S).pause.value || void 0
		}, [
			K("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[2] ||= (e) => M(h).active.value || M(m).onBarPointerDown(e)
			}, [
				n[4] ||= K("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				T.value ? (Y(), W("span", Hu, F(T.value), 1)) : V("", !0),
				K("div", Uu, [
					R(K("div", Wu, [(Y(!0), W(q, null, L(E.value.top, (e) => (Y(), J(ma, {
						id: e.id,
						key: e.id,
						ctx: w,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Ct, !_.value]]),
					K("div", Gu, [(Y(!0), W(q, null, L(E.value.pinned, (e) => (Y(), J(ma, {
						id: e.id,
						key: e.id,
						ctx: w,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))]),
					K("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: _.value ? "展开工具栏" : "收起工具栏",
						"aria-label": _.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !_.value,
						onClick: n[0] ||= (e) => _.value = !_.value,
						innerHTML: M(Q).toggleBar
					}, null, 8, Ku),
					K("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[1] ||= (e) => r("close"),
						innerHTML: M(Q).close
					}, null, 8, qu)
				])
			], 32),
			K("main", Ju, [
				n[6] ||= K("div", {
					class: "igs-click-layer",
					"aria-hidden": "true"
				}, null, -1),
				s ? (Y(), J(M(o), {
					key: 0,
					scene: M(a).scene.value,
					cast: c.value
				}, null, 8, ["scene", "cast"])) : V("", !0),
				(Y(), J(kt(ie.value), { store: M(a) }, null, 8, ["store"])),
				b.value ? (Y(), J(Pu, {
					key: 1,
					store: M(a),
					settings: e.settings,
					"data-stgal-choice-layout": M(a).layout.value
				}, null, 8, [
					"store",
					"settings",
					"data-stgal-choice-layout"
				])) : V("", !0),
				Nt(ju, { title: M(C) }, null, 8, ["title"]),
				Nt(el, { store: M(a) }, null, 8, ["store"]),
				Nt(nl, { store: M(a) }, null, 8, ["store"]),
				M(a).indexTab.value ? (Y(), J(Du, {
					key: 2,
					store: M(a)
				}, null, 8, ["store"])) : V("", !0),
				M(Z).open ? (Y(), J(Zc, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: M(a),
					onClose: ee
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : V("", !0),
				M(a).steps.value.length ? V("", !0) : (Y(), W("div", Yu, "当前聊天没有可演出的内容。")),
				K("div", Xu, [K("div", {
					ref_key: "probeEl",
					ref: te,
					class: "igs-dialog",
					"data-igs-dialog-skin": l.value.id
				}, [...n[5] ||= [K("div", { class: "igs-text" }, "　", -1)]], 8, Zu)])
			]),
			p.value && !M(h).active.value ? (Y(!0), W(q, { key: 0 }, L(M(ne), (e) => (Y(), W("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => M(m).onCornerPointerDown(e, t),
				onClick: n[3] ||= I(() => {}, ["stop"])
			}, null, 40, Qu))), 128)) : V("", !0)
		], 14, Vu)], 8, Bu));
	}
}), ed = "stgal-root", td = null, nd = null;
function rd() {
	return !!document.getElementById(ed);
}
function id(e, t) {
	if (document.getElementById(ed)) return;
	let n = document.createElement("div");
	n.id = ed, document.body.appendChild(n), td = bt($u, {
		host: e,
		settings: t,
		onClose: () => ad()
	}), td.mount(n), nd = hc(n);
}
function ad() {
	nd?.(), nd = null, td &&= (td.unmount(), null), document.getElementById(ed)?.remove();
}
// src/host/power.ts
var od = /* @__PURE__ */ new Set();
function sd(e) {
	return od.add(e), () => od.delete(e);
}
async function cd(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, j(e), n || ad();
		for (let e of od) e(n);
		await Gn(e, t), await ot({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var ld = "stgal-qr", ud = "ST-Gal", dd = null, fd = null;
function pd() {
	fd?.remove(), fd = null;
}
function md(e, t) {
	pd();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", pd);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), pd(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), fd = n;
}
function hd() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function gd(e, t, n) {
	let r = document.createElement("div");
	r.id = ld, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${ud}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void cd(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void cd(e, t, !0)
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
		t.enabled ? n.openReader() : md(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), md(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), md(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function _d(e, t, n) {
	let r = document.getElementById(ld);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = hd();
	i && (r && r.parentElement === i || (r?.remove(), i.append(gd(e, t, n))));
}
function vd(e, t, n) {
	if (dd) return;
	let r = () => _d(e, t, n);
	dd = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && dd.observe(i, {
		childList: !0,
		subtree: !0
	}), dd.observe(document.body, { childList: !0 }), sd(() => document.getElementById(ld)?.stgalSync?.()), r();
}
function yd(e, t, n) {
	_d(e, t, n);
}
// src/ui/settings-panel.ts
var bd = "stgal-settings-panel", xd = [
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
function Sd(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function Cd(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(bd)) return;
	let i = document.createElement("div");
	i.id = bd, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${Sd("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${Sd("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${Sd("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${Sd("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${xd.map(([e, n]) => Sd(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		cd(e, t, n.target.checked);
	}), sd((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, j(e), yd(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, vn(t), j(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, j(e), Gn(e, t);
	});
	for (let [n, , r] of xd) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, j(e), r === "sync" ? ot({
			host: e,
			settings: t
		}) : r === "shop" && pn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of xd) a(`mod-${e}`).checked = t.modules[e] === !0;
		yd(e, t, n), ot({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var wd = !1;
async function Td(e, t) {
	if (wd) return 0;
	wd = !0;
	let n = 0;
	try {
		let r = (await Rt(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = de(r.map((e) => Vt(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!en(e, o)) try {
				await qt(e, t, o, $n(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		wd = !1;
	}
	return n;
}
function Ed(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Td(e, t);
	});
}
// src/main.ts
async function Dd() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = mn();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = qe(e);
	fe(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), Le(t.theme), Wt(e, t);
	let n = {
		openReader: () => {
			t.enabled && id(e, t);
		},
		closeReader: () => ad(),
		openSettings: () => {
			let n = rd();
			n || id(e, t), fi({ closeReader: !n });
		}
	};
	_n(e, t, n), vd(e, t, n), Cd(e, t, n), Kn(e, t), Ed(e, t), hn(), await ot({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Od() {
	Dd();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Od) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Od, { once: !0 }) : Od();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
