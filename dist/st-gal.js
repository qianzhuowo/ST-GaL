import { $ as e, G as t, H as n, J as r, K as i, Q as a, U as o, W as s, X as c, Y as l, Z as u, a as d, at as f, c as p, d as m, et as h, f as g, i as _, it as v, l as y, m as b, n as x, nt as S, o as ee, ot as C, p as te, r as w, rt as ne, s as re, t as ie, tt as T, u as E } from "./modules/settings.js";
import { i as D, r as ae, t as O } from "./modules/registry.js";
import { T as k, et as A, m as j, p as oe, rt as M, tt as se, v as ce } from "./modules/reactivity.esm-bundler.js";
import { o as N } from "./modules/nai.js";
import { _ as P, c as le, d as ue, h as de, o as fe, r as pe, t as me } from "./modules/store.js";
import { a as he, c as F, i as ge, n as _e, o as ve, r as ye, t as be } from "./modules/runtime-dom.esm-bundler.js";
import { C as xe, E as I, S as L, T as Se, _ as R, a as z, b as B, c as V, d as H, f as Ce, g as we, l as U, m as W, o as G, p as Te, r as K, s as q, v as Ee, w as J, x as De, y as Oe } from "./modules/runtime-core.esm-bundler.js";
import { n as ke, r as Ae, t as je } from "./modules/chat.js";
import { r as Me } from "./modules/directive-tags.js";
import { a as Ne, c as Pe, d as Fe, f as Ie, h as Le, i as Re, l as ze, m as Be, n as Ve, p as He, r as Ue, s as We, t as Ge, u as Ke } from "./modules/service.js";
import { r as qe } from "./modules/character-hook.js";
import { t as Je } from "./modules/events.js";
import { t as Ye } from "./modules/bgm-hook.js";
import { n as Xe, t as Ze } from "./modules/item-hook.js";
import { n as Qe, t as $e } from "./modules/challenge-hook.js";
import { n as et, t as tt } from "./modules/mahjong-hook.js";
import { t as nt } from "./modules/live2d-hook.js";
import { t as rt } from "./modules/stats-hook.js";
// src/host/context.ts
function it() {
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
function at() {
	O("hello", () => import("./modules/hello.js")), O("state", () => import("./modules/state.js")), O("gallery", () => import("./modules/gallery.js")), O("items", () => import("./modules/items.js")), O("bgm", () => import("./modules/bgm.js")), O("profile", () => import("./modules/profile.js")), O("stats", () => import("./modules/stats.js")), O("live2d", () => import("./modules/live2d.js")), O("challenge", () => import("./modules/challenge.js")), O("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var ot = "stgal-wand-entry";
function st(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(ot)) return;
	let i = document.createElement("div");
	i.id = ot, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), ct(t);
}
function ct(e) {
	let t = document.getElementById(ot);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var lt = "igs-character-card", ut = "igs-gen:", Y = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function dt(e) {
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
function ft(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var pt = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function mt(e, t) {
	let n = [];
	for (let r of Object.values(Y(e))) {
		let e = Y(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = Y(e.files), o = null;
		for (let n of pt) {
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
				let t = ft(e[n]);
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
function ht(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${lt} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: dt(n.library),
		images: mt(n.images, i),
		moodGroups: c(n.moodGroups),
		timeGroups: c(n.timeGroups),
		weatherGroups: c(n.weatherGroups),
		spriteLayouts: Y(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function gt(e) {
	return ht(N(e));
}
function _t(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function vt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function yt(e, t, n, r) {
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
	for (let t of l(a)) if (e[t]) return {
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
function bt(e, t, n, r, i = "") {
	let a = vt(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = yt(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = yt(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function xt(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = u(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function St(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Ct(e, t, n) {
	let r = St(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = xt(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = xt(r.weathers, n.weather, t.weatherGroups);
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
function wt(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Tt() {
	let e = j([]), t = j(0), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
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
			let t = await le(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, r) {
		t.value;
		let a = _t(r);
		if (!a) return {
			url: r,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), fe(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), i.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t) {
		for (let n of e.value) {
			let e = vt(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t, n, r = "") {
		let i = a();
		for (let a of e.value) {
			let e = bt(a.library, i, t, n, r);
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
			let e = Ct(r.library, n, t);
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
			let e = Ct(r.library, n, t);
			if (!e.ref) continue;
			let i = _t(e.ref);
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
		} : s(i, ut + n.slice(r + 1));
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
var Et = "ST-GaL", Dt = 1, Ot = 0, kt = 40, At = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function jt(e) {
	return e.length > kt ? `${e.slice(0, kt).join("、")}等` : e.join("、");
}
function Mt(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${jt(o)}）`), i.length && (s += `：表情 ${jt(i)}`), a.length && (s += `；服装 ${jt(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${jt(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${jt(n)}`), r.join("\n");
}
function Nt(e) {
	let t = Mt(e);
	return t ? `${At}\n${t}` : At;
}
function Pt(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? Nt(n) : "";
	r.setExtensionPrompt(Et, i, Dt, t.prompt.depth, !1, Ot);
}
// src/prompt/sync.ts
async function Ft(e, t) {
	let n = [];
	for (let t of wt(e)) try {
		let e = await le(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Pt(e, t, n);
}
function It(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Ft(e, t)), Ft(e, t);
}
// src/stage/script.ts
var Lt = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function Rt(e) {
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
function zt(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function Bt(e, t) {
	let n = { ...Lt }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Vt(n, r));
	}
	return n;
}
function Vt(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Ht(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && zt(t)) return n;
	}
	return -1;
}
function Ut(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && zt(t)) return n;
	}
	return -1;
}
function Wt(e) {
	return Ut(e, e.length);
}
// src/stage/slots.ts
function Gt(e, t) {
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
function Kt(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function qt(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Kt(n)) : n.index > t && a.push(Kt(n)) : n.floor === r - 1 && n.index < t && i.push(Kt(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: Bt(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function Jt(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function Yt(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function Xt(e) {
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
function Zt(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!zt(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function Qt(e, t, n, r = -1, i = Zt(e)) {
	let a = e[t];
	if (!a || !zt(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: Jt(Xt(a)),
		hash: c === void 0 ? "" : Yt(c)
	};
}
function $t(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function en(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function tn(e, t, n, r = Zt(e)) {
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
	let o = r.get(a), s = o.map((t) => Jt(Xt(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && Yt(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var nn = "stgal.reading:", rn = "stgal_reading", an = "quick";
function on() {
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
function sn(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function cn(e) {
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
function ln(e) {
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
var un = /^(https?:|\/|user\/|cg:|pack:)/;
function dn(e) {
	let t = ln(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && un.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var fn = (e, t) => t.at - e.at;
function pn(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = dn(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(fn).slice(0, 10);
}
function mn(e) {
	let t = on();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = ln(n.last), t.far = ln(n.far);
	let r = cn(n.read);
	t.read = sn(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = dn(n.quick);
	return t.quick = i ? {
		...i,
		key: an
	} : null, t.slots = pn(n.slots), t;
}
var hn = (e, t) => e ? t && t.at > e.at ? t : e : t, gn = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, _n = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function vn(e, t) {
	let n = mn(e), r = mn(t), i = cn(n.read);
	for (let e of cn(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, _n(o.get(e.key), e));
	return {
		v: 1,
		last: hn(n.last, r.last),
		far: gn(n.far, r.far),
		read: sn(i),
		partial: a,
		quick: _n(n.quick, r.quick),
		slots: [...o.values()].sort(fn).slice(0, 10)
	};
}
function yn(e, t, n) {
	let r = mn(e), i = (e) => !!(e && e.floor <= t), a = [...cn(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: sn(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function bn(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = on(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = sn(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(nn + s, JSON.stringify(n)), o.localWrites++;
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
		return dn({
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
			if (g(), s = n, c = on(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(nn + s);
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
				c = vn(t, n), n && (u = JSON.stringify(mn(n)));
			}
			return l = cn(c.read), f++, p();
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
			let t = x(e, an, c.quick?.name ?? "");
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
			s && (c = mn(e), l = cn(c.read), y());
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
var xn = "stgal.rewind", Sn = "已从此处开始新分支，原剧情保留在原聊天", Cn = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", wn = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Tn = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, En = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), Dn = (e) => ({
	ok: !1,
	reason: e,
	text: Tn[e]
});
function On(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function kn(e) {
	try {
		e?.removeItem(xn);
	} catch {}
}
async function An(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = je(t.host);
	if (!a || !r) return Dn("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return Dn("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return Dn("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return Dn("swipe-changed");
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
			seed: yn(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(xn, JSON.stringify(i));
	} catch {
		return kn(r), Dn("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return kn(r), Dn("branch-failed");
	let f = On(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(xn, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function jn(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = On(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (kn(n), null) : En(e, String(r.from ?? "")) || r.branch && !En(e, r.branch) ? null : (kn(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function Mn(e) {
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
var Nn = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), Pn = "stgal.index.group";
function Fn(e) {
	return Nn.some(([t]) => t === e) ? e : "place";
}
function In(e = globalThis.localStorage) {
	try {
		return Fn(e?.getItem(Pn));
	} catch {
		return "place";
	}
}
function Ln(e, t = globalThis.localStorage) {
	try {
		t?.setItem(Pn, e);
	} catch {}
}
var Rn = Object.freeze({
	chapter: 34,
	floor: 56
}), zn = (e) => String(e).padStart(2, "0");
function Bn(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${zn(t.getMonth() + 1)}-${zn(t.getDate())}`;
}
function Vn(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? Bn(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : Bn(n);
}
function Hn(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function Un(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? Hn(e.day, n) : "" : t === "place" ? e.place : "";
}
function Wn(e, t, n = /* @__PURE__ */ new Set(), r = Bn(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = Un(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function Gn(e, t = Rn) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function Kn(e, t, n, r, i = 8) {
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
function qn(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function Jn(e, t, n, r = Bn(Date.now())) {
	let i = Wn(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function Yn(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function Xn(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/ui/reader-store.ts
var Zn = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Qn(e) {
	return !e || !Zn.has(e.kind);
}
function $n(e) {
	return bn({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => je(e),
			read: () => e.ctx().chatMetadata?.[rn],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[rn] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[rn] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function er(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var tr = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", nr = "已找回最接近的位置", rr = "10/10";
function ir(e, t, n = $n(e)) {
	let r = ce([]), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = (e) => i.get(e), s = j(-1), c = j(t.layout), l = j(!0), u = Tt(), d = ce(/* @__PURE__ */ new Map()), f = j(0), p = j(0), m = j(null), h = j(0), g = !1, _ = null, v = z(() => s.value >= 0 ? r.value[s.value] ?? null : null), y = z(() => Zt(r.value)), b = z(() => Qt(r.value, s.value, o, -1, y.value)), x = z(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), S = (e) => {
		let t = b.value;
		return t ? en(y.value, t.floor, e, (e) => x.value.has(e)) : -1;
	}, ee = z(() => (b.value?.page ?? 0) <= 0), C = z(() => !b.value || b.value.page >= b.value.total - 1), te = z(() => S(-1) >= 0), ne = z(() => S(1) >= 0);
	function re() {
		if (!g) return;
		let t = Qt(r.value, s.value, o, Ae(e), y.value);
		t && (n.note({
			...t,
			streaming: t.floor === Ae(e)
		}), p.value++);
	}
	function ie() {
		g = !0;
	}
	let T = z(() => Bt(r.value, s.value)), E = z(() => Ht(r.value, s.value) < 0), D = z(() => Ut(r.value, s.value) < 0), ae = z(() => r.value.slice(0, s.value + 1).filter((e) => e.event.kind !== "scene")), O = z(() => {
		let e = [];
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return Gt(e).slots;
	}), k = z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || qe(n.character)
			});
		}
		return e;
	});
	function A(e) {
		if (!e) return null;
		let t = k.value.get(e);
		return u.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let oe = z(() => u.background(T.value).url);
	function M(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: d.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function se(t) {
		let n = M(t);
		if (!n) return null;
		f.value;
		let r = Ge(e, n);
		return {
			target: n,
			url: r ? Ve(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Ue.get(Ne(n)) ?? null
		};
	}
	async function N(n) {
		let i = M(n);
		if (i) try {
			await Re(e, t, i, qt(r.value, n.index));
		} finally {
			f.value++;
		}
	}
	function P(e) {
		e < 0 || e >= r.value.length || (ie(), m.value = null, s.value = e, l.value = Ht(r.value, e) < 0, re());
	}
	function le() {
		let e = Ht(r.value, s.value);
		e >= 0 ? P(e) : (ie(), l.value = !0);
	}
	function ue() {
		let e = Ut(r.value, s.value);
		e >= 0 && P(e), l.value = !1;
	}
	function de() {
		let e = S(-1);
		e >= 0 && P($t(y.value, e, "first"));
	}
	function fe() {
		let e = S(1);
		e >= 0 && P($t(y.value, e, "first"));
	}
	function pe() {
		let e = b.value;
		e && P($t(y.value, e.floor, "first"));
	}
	function me() {
		let e = b.value;
		e && P($t(y.value, e.floor, "last"));
	}
	function he() {
		P(Wt(r.value)), l.value = !0;
	}
	function F() {
		let e = m.value;
		e && P(e.index);
	}
	function ge() {
		m.value && (m.value = null, ie(), re());
	}
	function _e(n) {
		c.value = n, t.layout = n, w(e);
	}
	async function ve() {
		await u.load(wt(e));
		let t = await ke(e), c = l.value ? null : Qt(r.value, s.value, o, Ae(e), y.value), m = je(e), v = m !== _;
		d.value = new Map(t.map((e) => [e.index, e.swipeId])), i = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), a = new Map(t.map((e) => [e.index, Vn(e.sendDate)])), f.value++;
		let b = Rt(t.filter((e) => !e.isSystem).map((e) => {
			let t = Me(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = u.canonicalName(e.character));
			return t;
		}));
		if (v) {
			_ = m, g = !1, l.value = !0, n.open(m);
			let e = jn(m);
			if (e && n.replace(e.seed), p.value++, h.value++, r.value = b, s.value = Wt(b), e) {
				let t = tn(b, e.pos, o, y.value);
				t.index >= 0 ? P(t.index) : ie(), L(Sn);
				return;
			}
			ye();
		} else if (r.value = b, l.value || s.value >= b.length) s.value = Wt(b), re();
		else if (c) {
			let e = tn(b, c, o, y.value);
			e.index >= 0 && (s.value = e.index);
		}
	}
	function ye() {
		m.value = null;
		let e = n.last(), t = tn(r.value, e, o, y.value), i = b.value?.floor ?? -1;
		t.index < 0 || i < 0 ? ie() : t.floor >= i ? (s.value = t.index, l.value = Ht(r.value, t.index) < 0, ie()) : m.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function be() {
		n.flush();
	}
	let xe = j(null), I = 0;
	function L(e) {
		xe.value = {
			id: ++I,
			text: e
		};
	}
	let Se = j("");
	function R(e = "floors") {
		Se.value = e;
	}
	function B() {
		Se.value = "";
	}
	function V(e) {
		e < 0 || (B(), P(e));
	}
	function H() {
		let t = v.value;
		if (!t) return "";
		for (let n = s.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = M(i), o = a ? Ge(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return u.backgroundRef(T.value);
	}
	function Ce() {
		let t = b.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === Ae(e) ? "" : t.hash,
			thumb: H(),
			place: T.value.location,
			swipe: d.value.get(t.floor) ?? null
		} : null;
	}
	let we = z(() => (h.value, n.quick())), U = z(() => (h.value, n.slots()));
	function W() {
		h.value++, p.value++;
	}
	function G() {
		let e = Ce(), t = e ? n.quickSave(e) : null;
		return W(), L(t?.ok ? `已快速存档：${er(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function Te(e) {
		let t = Ce();
		if (!t) return L("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return W(), r.ok ? L(e ? `已覆盖：${r.slot.name || er(r.slot)}` : `已存档：${er(r.slot)}`) : L(r.reason === "full" ? `档位已满（${rr}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function K(e, t) {
		let r = n.renameSlot(e, t);
		return W(), r;
	}
	function q(e) {
		let t = n.removeSlot(e);
		return W(), t && L("已删除存档"), t;
	}
	function Ee(e) {
		if (!e) return L("还没有快速存档"), !1;
		let t = tn(r.value, e, o, y.value);
		if (t.index < 0) return L("当前聊天没有可演出的内容"), !1;
		V(t.index);
		let n = [];
		t.reason !== "exact" && n.push(nr);
		let i = d.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(tr), n.length && L(n.join("；")), !0;
	}
	function J() {
		return Ee(n.quick());
	}
	let De = j(!1);
	async function Oe(t, r = !1) {
		De.value = !0;
		try {
			let i = await An(t, {
				host: e,
				data: () => n.data(),
				useCurrentSwipe: r
			});
			return i.ok && B(), i;
		} finally {
			De.value = !1;
		}
	}
	function Pe(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function Fe(e) {
		return e ? e.startsWith("cg:") ? Ve(e.slice(3)) : u.imageUrl(e).url : null;
	}
	let Ie = z(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: a.get(i.floor) ?? ""
		}));
		return e;
	}), Le = null, ze = /* @__PURE__ */ new Map();
	function Be(e) {
		Le !== r.value && (ze.clear(), Le = r.value);
		let t = ze.get(e);
		if (t) return t;
		let n = y.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = Mn(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return ze.set(e, s), s;
	}
	function He(e) {
		return (y.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...Mn(n)
			};
		});
	}
	function We(e) {
		return p.value, n.floorState(e);
	}
	function Ke(e) {
		p.value;
		let t = (y.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let Je = z(() => (p.value, Yn(Ie.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function Ye(e, t = 0) {
		let n = y.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function Xe(e) {
		let t = Ie.value, i = -1;
		if (e === "resume") i = m.value?.index ?? tn(r.value, n.last(), o, y.value).index;
		else if (e === "first") i = t.length ? Ye(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? Ye(t[t.length - 1].floor) : -1;
		else {
			let e = Je.value;
			e != null && (i = Ye(e, Ke(e)));
		}
		return i < 0 ? !1 : (V(i), !0);
	}
	function Ze(e) {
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
		scene: T,
		slots: O,
		visibleHistory: ae,
		atEnd: E,
		atStart: D,
		position: b,
		atFloorStart: ee,
		atFloorEnd: C,
		hasPrevTurn: te,
		hasNextTurn: ne,
		assets: u,
		looks: k,
		spriteUrl: A,
		backgroundUrl: oe,
		cgView: se,
		generateCgAt: N,
		go: P,
		next: le,
		prev: ue,
		prevTurn: de,
		nextTurn: fe,
		firstPage: pe,
		lastPage: me,
		jumpToEnd: he,
		setLayout: _e,
		refresh: ve,
		progress: n,
		readVersion: p,
		resumeOffer: m,
		acceptResume: F,
		dismissResume: ge,
		flushProgress: be,
		isStepRead: Ze,
		notice: xe,
		notify: L,
		indexTab: Se,
		openIndex: R,
		closeIndex: B,
		jumpTo: V,
		quickSlot: we,
		saveSlots: U,
		saveInput: Ce,
		indexFloors: Ie,
		floorSummary: Be,
		recallLines: He,
		floorState: We,
		farUnreadFloor: Je,
		floorStart: Ye,
		indexJump: Xe,
		pagesByFloor: y,
		quickSave: G,
		quickLoad: J,
		saveToSlot: Te,
		renameSlot: K,
		removeSlot: q,
		loadSlot: Ee,
		thumbUrl: Fe,
		rewind: Oe,
		rewinding: De,
		floorRewindTarget: Pe
	};
}
// src/reading/playback.ts
var ar = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), or = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), sr = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), cr = Object.freeze({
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
}), lr = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), ur = "stgal.playback";
function dr() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var fr = (e, t) => e.some(([e]) => e === t);
function pr(e) {
	let t = e && typeof e == "object" ? e : {}, n = dr();
	return {
		typeSpeed: fr(ar, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: fr(sr, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: fr(lr, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function mr(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(ur);
		return pr(t ? JSON.parse(t) : null);
	} catch {
		return dr();
	}
}
var hr = j(mr());
function gr(e, t = globalThis.localStorage) {
	let n = pr({
		...hr.value,
		...e
	});
	hr.value = n;
	try {
		t?.setItem(ur, JSON.stringify(n));
	} catch {}
	return n;
}
function _r(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function vr(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function yr(e, t) {
	let n = cr[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function br(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function xr(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/playback.ts
var Sr = Object.freeze({
	overlay: "浮层打开",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	log: "日志布局",
	generating: "等待 AI 生成",
	end: "已到最新"
}), Cr = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function wr(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? Cr, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = j(null), s = null, c = 0, l = 0;
	function u() {
		s != null && i.clear(s), s = null;
	}
	function d() {
		return _r(t.current.value?.event);
	}
	function f() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = vr(d()), r = br(i.now() - c, l, n);
		r >= n ? o.value = null : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(f, Math.max(16, l)));
	}
	function p() {
		u(), o.value = null;
		let e = t.current.value;
		l = or[hr.value.typeSpeed], e && l > 0 && !v.value && !a() && (vr(_r(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, s = i.set(f, Math.max(16, l))));
	}
	function m() {
		return o.value ? (u(), o.value = null, !0) : !1;
	}
	function h(e) {
		let t = _r(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : xr(t, n.shown);
	}
	let g = z(() => o.value !== null && o.value.index === t.cursor.value), _ = j(!1), v = j(""), y = j(""), b = null, x = null, S = -1;
	function ee() {
		return e.overlayOpen() ? "overlay" : e.pageActive() ? t.layout.value === "log" ? "log" : r.value ? "dialog" : t.atEnd.value ? Ae(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function C(e) {
		b != null && i.clear(b), b = i.set(w, e);
	}
	function te() {
		b != null && i.clear(b), b = null, x = null, y.value = "";
	}
	function w() {
		if (b = null, v.value) return re();
		if (_.value) return ne();
	}
	function ne() {
		let e = ee();
		if (y.value = e, e || g.value) return x = null, C(e ? 200 : 60);
		let n = i.now();
		x ??= n;
		let r = yr(hr.value.autoSpeed, vr(d())) - (n - x);
		if (r > 0) return C(Math.min(200, r));
		x = null, t.next(), C(60);
	}
	function re() {
		let e = ee();
		if (e) {
			let n = v.value;
			E(), (e === "end" || e === "generating") && t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读");
			return;
		}
		let n = t.steps.value, r = Ht(n, t.cursor.value);
		if (r < 0) {
			E();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (S = r, t.next(), a && v.value === "read") {
			E();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else C(45);
	}
	function ie() {
		_.value ? (_.value = !1, te()) : (E(), _.value = !0, x = null, C(0));
	}
	function T(e) {
		_.value = !1, te(), m(), v.value = e, C(0);
	}
	function E() {
		v.value && (v.value = "", te(), _.value && C(0));
	}
	function D(e = hr.value.skipMode) {
		v.value === e ? E() : T(e);
	}
	function ae() {
		v.value ? E() : m() || t.next();
	}
	let O = J(() => t.cursor.value, (e) => {
		x = null, v.value && e !== S && E(), p();
	}, { flush: "sync" }), k = J(() => hr.value.typeSpeed, (e) => {
		or[e] <= 0 && m();
	});
	function A() {
		O(), k(), u(), te(), _.value = !1, v.value = "";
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
		toggleAuto: ie,
		toggleSkip: D,
		startSkip: T,
		stopSkip: E,
		advance: ae,
		dispose: A
	};
}
// src/ui/shortcuts.ts
var Tr = Object.freeze([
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
]), Er = new Map(Tr.flatMap((e) => e.keys.map((t) => [t, e.action]))), Dr = {
	ArrowLeft: "←",
	ArrowRight: "→",
	Space: "空格",
	Enter: "回车",
	BracketLeft: "[",
	BracketRight: "]",
	Escape: "Esc"
};
function Or(e) {
	return e.split("+").map((e) => Dr[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function kr(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function Ar(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (kr(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = Er.get(i) ?? null;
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
}), jr = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>"
}), Mr = [
	["look", "外观"],
	["play", "播放"],
	["toolbar", "工具栏"],
	["draw", "出图"],
	["assets", "素材"],
	["modules", "模块"],
	["data", "其他"]
], Z = j({
	open: !1,
	tab: "look",
	closeReader: !1
}), Nr = j(0);
function Pr(e = {}) {
	let t = Z.value;
	Z.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function Fr() {
	let { closeReader: e } = Z.value;
	return Z.value = {
		...Z.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/ui/toolbar/buttons.ts
var Q = (e) => () => e, $ = (e) => () => e, Ir = [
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
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : hr.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: $(jr.skip),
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
		icon: $(jr.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? jr.hideOn : X.hide,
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
		icon: $(jr.skin)
	},
	{
		id: "profile",
		title: Q("人物资料"),
		icon: $(jr.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "settings",
		title: Q("设置"),
		icon: $(X.settings),
		pressed: () => Z.value.open,
		run: () => Z.value.open ? void Fr() : Pr()
	}
];
for (let e of Ir) if (!d.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var Lr = new Map(Ir.map((e) => [e.id, e]));
function Rr(e, t) {
	let n = Lr.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var zr = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Br(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Vr(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Br(n)}</option>`;
	return t(a, "跟随皮肤") + S.map((e) => t(e.key, e.label)).join("");
}
function Hr(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${ne.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Br(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Br(v(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${Vr(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${Vr(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Br(t.customCss)}</textarea>
        </details>
    `;
}
function Ur(e, t, n) {
	t.theme = T({
		...t.theme,
		...n
	}), h(t.theme), w(e);
}
function Wr(e, t, n) {
	let r = (e) => Ur(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", v(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var Gr = [
	"id",
	"aria-label",
	"data-act"
], Kr = [
	"title",
	"aria-pressed",
	"data-stgal-layout",
	"onClick"
], qr = [
	"id",
	"title",
	"data-act"
], Jr = ["innerHTML"], Yr = ["aria-label", "value"], Xr = ["value", "title"], Zr = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Qr = /* @__PURE__ */ W({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(t) {
		let n = t, r = z(() => Lr.get(n.id)), i = z(() => r.value.title(n.ctx)), a = z(() => r.value.pressed?.(n.ctx)), o = z(() => r.value.disabled?.(n.ctx) ?? !1), s = [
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
			let { host: t, settings: r } = n.ctx;
			Ur(t, r, { skin: e.target.value });
		}
		return (n, l) => r.value.kind === "layout" ? (B(), U("div", {
			key: 0,
			id: `igs-btn-${t.id}`,
			class: A(["igs-bar-seg", { "igs-group-start": t.groupStart }]),
			role: "group",
			"aria-label": i.value,
			"data-act": t.id
		}, [(B(), U(K, null, L(s, (e) => G("button", {
			key: e.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: e.title,
			"aria-pressed": t.ctx.store.layout.value === e.kind,
			"data-stgal-layout": e.kind,
			onClick: (n) => t.ctx.store.setLayout(e.kind)
		}, M(e.label), 9, Kr)), 64))], 10, Gr)) : r.value.kind === "skin" ? (B(), U("label", {
			key: 1,
			id: `igs-btn-${t.id}`,
			class: A(["igs-icon-btn igs-bar-skin", { "igs-group-start": t.groupStart }]),
			title: i.value,
			"data-act": t.id
		}, [G("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: r.value.icon(t.ctx)
		}, null, 8, Jr), G("select", {
			class: "stgal-skin-switch",
			"aria-label": i.value,
			value: k(e),
			onChange: c,
			onKeydown: l[0] ||= F(() => {}, ["stop"])
		}, [(B(!0), U(K, null, L(k(ne), (e) => (B(), U("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, M(e.name), 9, Xr))), 128))], 40, Yr)], 10, qr)) : (B(), U("button", {
			key: 2,
			id: `igs-btn-${t.id}`,
			type: "button",
			class: A(["igs-icon-btn", { "igs-group-start": t.groupStart }]),
			"data-act": t.id,
			title: i.value,
			"aria-label": i.value,
			"aria-pressed": a.value,
			disabled: o.value,
			onClick: l[1] ||= (e) => r.value.run?.(t.ctx),
			innerHTML: r.value.icon(t.ctx)
		}, null, 10, Zr));
	}
}), $r = ["data-stgal-cg-slot", "data-stgal-cg-state"], ei = ["src", "title"], ti = {
	key: 1,
	class: "stgal-cg-status"
}, ni = /* @__PURE__ */ W({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = j(""), r = z(() => t.store.cgView(t.step)), i = z(() => {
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
		return (t, n) => (B(), U("div", {
			class: A(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (B(), U("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, ei)) : V("", !0), i.value === "done" ? e.variant === "stage" ? (B(), U("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: F(o, ["stop"])
		}, "↻")) : V("", !0) : (B(), U("div", ti, [G("span", null, M(a.value), 1), i.value === "empty" || i.value === "error" ? (B(), U("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: F(o, ["stop"])
		}, M(i.value === "error" ? "重试" : "生成插图"), 1)) : V("", !0)]))], 10, $r));
	}
}), ri = ["data-stgal-item"], ii = { class: "stgal-item-icon" }, ai = ["src"], oi = { key: 1 }, si = { class: "stgal-item-info" }, ci = { class: "stgal-item-title" }, li = { key: 0 }, ui = {
	key: 0,
	class: "stgal-item-note"
}, di = ["disabled"], fi = {
	key: 2,
	class: "stgal-item-error"
}, pi = /* @__PURE__ */ W({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = j(!1), r = j(""), i = z(() => (Xe.value, Ze.value?.url(t.item.name) ?? null)), a = z(() => !!Ze.value && !Xe.value[t.item.name]);
		async function o() {
			if (Ze.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await Ze.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (B(), U("div", {
			class: A(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [G("div", ii, [i.value ? (B(), U("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, ai)) : (B(), U("span", oi, "🎁"))]), G("div", si, [
			G("div", ci, [
				s[0] ||= H("获得 ", -1),
				G("b", null, M(e.item.name), 1),
				s[1] ||= H(),
				e.item.count > 1 ? (B(), U("span", li, "×" + M(e.item.count), 1)) : V("", !0)
			]),
			e.item.note ? (B(), U("div", ui, M(e.item.note), 1)) : V("", !0),
			a.value ? (B(), U("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: F(o, ["stop"])
			}, M(n.value ? "正在画…" : "画物品图"), 9, di)) : V("", !0),
			r.value ? (B(), U("div", fi, "出图失败：" + M(r.value), 1)) : V("", !0)
		])], 10, ri));
	}
}), mi = ["data-stgal-challenge", "data-phase"], hi = { class: "stgal-challenge-info" }, gi = { class: "stgal-challenge-title" }, _i = { class: "stgal-challenge-meta" }, vi = { key: 0 }, yi = { key: 1 }, bi = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, xi = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Si = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Ci = /* @__PURE__ */ W({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (Qe.value, $e.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			$e.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (B(), U("div", {
			class: A(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= G("div", { class: "stgal-challenge-icon" }, "⚔", -1), G("div", hi, [
			G("div", gi, [r[0] ||= H("挑战 ", -1), G("b", null, M(e.challenge.event), 1)]),
			G("div", _i, [e.challenge.domain ? (B(), U("span", vi, M(e.challenge.domain), 1)) : V("", !0), e.challenge.difficulty ? (B(), U("span", yi, "难度：" + M(e.challenge.difficulty), 1)) : V("", !0)]),
			n.value?.phase === "settled" ? (B(), U("div", bi, "结果：" + M(n.value.outcome), 1)) : n.value?.phase === "pending" ? (B(), U("div", xi, "已打完（" + M(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (B(), U("div", Si, "扩展更新后这局无法继续，只能重打")) : V("", !0),
			i.value ? (B(), U("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: F(a, ["stop"])
			}, M(i.value), 1)) : V("", !0)
		])], 10, mi));
	}
}), wi = ["data-phase"], Ti = { class: "stgal-challenge-info" }, Ei = { class: "stgal-challenge-meta" }, Di = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Oi = {
	key: 1,
	class: "stgal-challenge-outcome"
}, ki = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Ai = {
	key: 3,
	class: "stgal-challenge-outcome"
}, ji = /* @__PURE__ */ W({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = z(() => (et.value, tt.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = z(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = z(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			tt.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (B(), U("div", {
			class: A(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= G("div", { class: "stgal-challenge-icon" }, "🀄", -1), G("div", Ti, [
			r[0] ||= G("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			G("div", Ei, [G("span", null, "对手：" + M(a.value), 1)]),
			n.value?.phase === "settled" ? (B(), U("div", Di, "结果：" + M(n.value.note), 1)) : n.value?.phase === "pending" ? (B(), U("div", Oi, "已打完（" + M(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (B(), U("div", ki, M(n.value.note), 1)) : n.value?.phase === "stale" ? (B(), U("div", Ai, "扩展更新后这局无法继续，只能重开")) : V("", !0),
			i.value ? (B(), U("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: F(o, ["stop"])
			}, M(i.value), 1)) : V("", !0)
		])], 10, wi));
	}
});
// src/modules/live2d/frame.ts
function Mi(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Ni.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Ni(e) {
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
var Pi = ["srcdoc", "data-stgal-live2d-ready"], Fi = 45e3, Ii = /* @__PURE__ */ W({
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
		let n = e, r = t, i = j(null), a = j(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = Mi(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return Oe(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Fi), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), J(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), Ee(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (B(), U("iframe", {
			ref_key: "frame",
			ref: i,
			class: A(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: k(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, Pi));
	}
});
// src/skins/slice-scale.ts
function Li(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Ri(e) {
	let t = () => Li(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var zi = {
	key: 1,
	class: "stgal-adv-scene"
}, Bi = { class: "stgal-adv-cast" }, Vi = ["data-stgal-actor"], Hi = ["src", "alt"], Ui = { key: 2 }, Wi = {
	key: 6,
	class: "igs-dialog-layer"
}, Gi = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Ki = {
	key: 0,
	class: "igs-speaker"
}, qi = ["data-igs-wait", "data-igs-typewriter"], Ji = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Yi = ["data-igs-align"], Xi = /* @__PURE__ */ W({
	__name: "AdvLayout",
	props: { store: {} },
	setup(t) {
		let n = t, r = we(zr), i = r.ctx.dialogHidden, a = z(() => r.placement.value.dialog), o = z(() => r.align.value === "auto" ? void 0 : r.align.value), s = r.ctx.playback;
		function c() {
			i.value ? i.value = !1 : s.advance();
		}
		let l = z(() => n.store.current.value), u = z(() => n.store.slots.value), d = z(() => n.store.scene.value), f = z(() => {
			let e = l.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), p = z(() => s.typedParts(l.value)), m = z(() => s.isTyping.value), h = z(() => e.value), g = j(null);
		J([g, h], ([e], t, n) => {
			e && n(Ri(e).stop);
		}, { flush: "post" });
		let _ = z(() => {
			let e = l.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : u.value.left === t.character ? "left" : u.value.right === t.character ? "right" : null;
		});
		function v() {
			let e = d.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let y = j(/* @__PURE__ */ new Set()), b = j(null), x = z(() => {
			let e = l.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (b.value = e.character), b.value;
		});
		function S(e) {
			let t = nt.value;
			if (!t || !e || e !== x.value || y.value.has(e)) return null;
			let r = t.binding(e);
			return r ? {
				provider: t,
				binding: r,
				action: t.action(e, n.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function ee(e, t) {
			y.value = /* @__PURE__ */ new Set([...y.value, e]), nt.value?.markFailed(e, t);
		}
		return (e, n) => (B(), U("div", {
			class: "stgal-adv",
			onClick: c
		}, [
			t.store.backgroundUrl.value ? (B(), U("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: se({ backgroundImage: `url("${t.store.backgroundUrl.value}")` })
			}, null, 4)) : V("", !0),
			v() ? (B(), U("div", zi, M(v()), 1)) : V("", !0),
			G("div", Bi, [(B(), U(K, null, L(["left", "right"], (e) => (B(), U(K, { key: e }, [u.value[e] ? (B(), U("div", {
				key: 0,
				class: A(["stgal-adv-sprite", [`stgal-adv-sprite-${e}`, {
					"stgal-adv-sprite-active": _.value === e,
					"stgal-adv-sprite-has-img": !!t.store.spriteUrl(u.value[e])
				}]]),
				"data-stgal-actor": u.value[e]
			}, [S(u.value[e]) ? (B(), q(Ii, {
				key: S(u.value[e]).binding.modelId,
				binding: S(u.value[e]).binding,
				action: S(u.value[e]).action,
				runtime: S(u.value[e]).provider.runtime(),
				load: S(u.value[e]).provider.load,
				onFail: (t) => ee(u.value[e], t)
			}, null, 8, [
				"binding",
				"action",
				"runtime",
				"load",
				"onFail"
			])) : t.store.spriteUrl(u.value[e]) ? (B(), U("img", {
				key: 1,
				class: "stgal-sprite-img",
				src: t.store.spriteUrl(u.value[e]),
				alt: u.value[e],
				draggable: "false"
			}, null, 8, Hi)) : (B(), U("span", Ui, M(u.value[e]), 1))], 10, Vi)) : V("", !0)], 64))), 64))]),
			l.value?.event.kind === "image" ? (B(), q(ni, {
				key: 2,
				store: t.store,
				step: l.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : l.value?.event.kind === "item" ? (B(), q(pi, {
				key: l.value.index,
				item: l.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : l.value?.event.kind === "challenge" ? (B(), q(Ci, {
				key: l.value.index,
				challenge: l.value.event,
				floor: l.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : l.value?.event.kind === "mahjong" ? (B(), q(ji, {
				key: l.value.index,
				mahjong: l.value.event,
				floor: l.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : V("", !0),
			k(Qn)(l.value?.event) && !k(i) ? (B(), U("div", Wi, [n[2] ||= G("div", { class: "igs-dialog-gradient-veil" }, null, -1), G("div", {
				ref_key: "dialogEl",
				ref: g,
				class: "igs-dialog",
				"data-igs-dialog-skin": h.value,
				"data-igs-has-speaker": f.value ? "1" : void 0,
				"data-igs-kind": l.value?.event.kind === "say" || l.value?.event.kind === "thought" || l.value?.event.kind === "narration" ? l.value.event.kind : void 0
			}, [
				f.value ? (B(), U("div", Ki, M(f.value), 1)) : V("", !0),
				G("div", {
					class: "igs-text",
					"data-igs-wait": t.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": m.value ? "running" : "complete"
				}, [H(M(p.value[0]), 1), p.value[1] ? (B(), U("span", Ji, M(p.value[1]), 1)) : V("", !0)], 8, qi),
				n[1] ||= G("div", { class: "igs-controls" }, null, -1),
				a.value.length ? (B(), U("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": o.value,
					onClick: n[0] ||= F(() => {}, ["stop"])
				}, [(B(!0), U(K, null, L(a.value, (e) => (B(), q(Qr, {
					id: e.id,
					key: e.id,
					ctx: k(r).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Yi)) : V("", !0)
			], 8, Gi)])) : V("", !0)
		]));
	}
}), Zi = { class: "stgal-nvl-side stgal-nvl-side-left" }, Qi = ["data-stgal-actor"], $i = ["src", "alt"], ea = { key: 1 }, ta = {
	key: 0,
	class: "stgal-nvl-name"
}, na = ["data-igs-typewriter"], ra = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, ia = { class: "stgal-nvl-side stgal-nvl-side-right" }, aa = ["data-stgal-actor"], oa = ["src", "alt"], sa = { key: 1 }, ca = /* @__PURE__ */ W({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = we(zr).ctx.playback, r = z(() => t.store.slots.value), i = z(() => t.store.visibleHistory.value), a = z(() => t.store.current.value), o = z(() => {
			let e = a.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), s = j(null);
		J(() => t.store.cursor.value, async () => {
			await R(), s.value?.scrollTo({ top: s.value.scrollHeight });
		});
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function l(e) {
			return n.typedParts(e);
		}
		return (t, a) => (B(), U("div", {
			class: "stgal-nvl",
			onClick: a[0] ||= (e) => k(n).advance()
		}, [
			e.store.backgroundUrl.value ? (B(), U("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: se({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : V("", !0),
			G("div", Zi, [r.value.left ? (B(), U("div", {
				key: 0,
				class: A(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": o.value === r.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(r.value.left)
				}]),
				"data-stgal-actor": r.value.left
			}, [e.store.spriteUrl(r.value.left) ? (B(), U("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value.left),
				alt: r.value.left,
				draggable: "false"
			}, null, 8, $i)) : (B(), U("span", ea, M(r.value.left), 1))], 10, Qi)) : V("", !0)]),
			G("div", {
				ref_key: "streamRef",
				ref: s,
				class: "stgal-nvl-stream"
			}, [(B(!0), U(K, null, L(i.value, (t) => (B(), U("div", {
				key: t.index,
				class: A(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [c(t) ? (B(), U("span", ta, M(c(t)), 1)) : V("", !0), t.event.kind === "image" ? (B(), q(ni, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (B(), q(pi, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (B(), q(Ci, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (B(), q(ji, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (B(), U("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? k(n).isTyping.value ? "running" : "complete" : void 0
			}, [H(M(l(t)[0]), 1), l(t)[1] ? (B(), U("span", ra, M(l(t)[1]), 1)) : V("", !0)], 8, na))], 2))), 128))], 512),
			G("div", ia, [r.value.right ? (B(), U("div", {
				key: 0,
				class: A(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": o.value === r.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(r.value.right)
				}]),
				"data-stgal-actor": r.value.right
			}, [e.store.spriteUrl(r.value.right) ? (B(), U("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value.right),
				alt: r.value.right,
				draggable: "false"
			}, null, 8, oa)) : (B(), U("span", sa, M(r.value.right), 1))], 10, aa)) : V("", !0)])
		]));
	}
}), la = { class: "stgal-log" }, ua = ["data-read", "onClick"], da = {
	key: 0,
	class: "stgal-log-name"
}, fa = {
	key: 5,
	class: "stgal-log-text"
}, pa = /* @__PURE__ */ W({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.steps.value.filter(zt));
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
		return (t, o) => (B(), U("div", la, [(B(!0), U(K, null, L(n.value, (t) => (B(), U("div", {
			key: t.index,
			class: A(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration",
				"stgal-log-entry-unread": !e.store.isStepRead(t)
			}]),
			"data-read": e.store.isStepRead(t) ? "1" : "0",
			onClick: (e) => a(t.index)
		}, [r(t) ? (B(), U("span", da, M(r(t)), 1)) : V("", !0), t.event.kind === "image" ? (B(), q(ni, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (B(), q(pi, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (B(), q(Ci, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (B(), q(ji, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (B(), U("span", fa, M(i(t)), 1))], 10, ua))), 128))]));
	}
});
// src/ui/playback-panel.ts
function ma(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function ha() {
	let e = hr.value, t = Tr.map((e) => `<tr><td>${e.keys.map(Or).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${ma("typeSpeed", "打字速度", ar, e.typeSpeed)}
        ${ma("autoSpeed", "自动播放速度", sr, e.autoSpeed)}
        ${ma("skipMode", "跳过", lr, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function ga(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && gr({ [n]: t.value });
	});
}
// src/ui/draw-panel.ts
function _a(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function va(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${_a(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${_a(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${_a(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${_a(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function ya(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Pe()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : _a(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = He();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Le(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${_a(e.version)} 可用 · 白名单 ${_a(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = He();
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
			await Be(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await Ie(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${_a(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = x({
			...n,
			draw: n.draw
		}).draw, w(t), o();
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
			let r = await Ke(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && me(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${_a(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), Ie(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = x({
			...n,
			cg: n.cg
		}).cg, w(t);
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
var ba = {
	tolerance: 40,
	feather: !0
};
function xa(e, t, n) {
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
function Sa(e, t, n, r = ba) {
	let [i, a, o] = xa(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Ca(e, t = ba) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Sa(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function wa(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Ta(e, t, n, r, a, s, c) {
	let l = o(t, n), u = await ze(e, {
		prompt: l,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: i(t.seed, r),
		baseImage: c ? {
			blob: c.blob,
			strength: c.strength,
			noise: 0
		} : void 0,
		signal: s
	});
	return {
		blob: a ? await Ca(u.blob, a) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: l,
		channel: u.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var Ea = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Da = { class: "stgal-studio-head" }, Oa = { class: "stgal-studio-card" }, ka = { class: "stgal-studio-form" }, Aa = { class: "stgal-studio-row" }, ja = ["value"], Ma = ["value"], Na = { class: "stgal-studio-row" }, Pa = { class: "stgal-studio-row stgal-studio-row-top" }, Fa = { class: "stgal-studio-row" }, Ia = { class: "stgal-studio-row" }, La = ["disabled"], Ra = { class: "stgal-studio-row" }, za = ["disabled"], Ba = { class: "stgal-studio-moods" }, Va = ["value"], Ha = { class: "stgal-studio-actions" }, Ua = ["disabled"], Wa = ["disabled"], Ga = ["disabled"], Ka = { "data-stgal-studio-mode": "" }, qa = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Ja = { class: "stgal-studio-grid" }, Ya = ["data-stgal-studio-cell", "data-stgal-studio-state"], Xa = { class: "stgal-studio-thumb" }, Za = ["src", "alt"], Qa = { key: 1 }, $a = {
	key: 2,
	class: "stgal-studio-error"
}, eo = { key: 3 }, to = { class: "stgal-studio-cell-bar" }, no = { key: 0 }, ro = ["onUpdate:modelValue"], io = ["disabled", "onClick"], ao = "平和", oo = /* @__PURE__ */ W({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: r }) {
		let i = e, a = r, o = wt(i.host)[0] ?? "", c = i.settings.studio, l = j(c.dna[0]?.name ?? ""), u = oe(structuredClone(c.dna[0] ?? s(""))), d = j([...c.moods]), f = oe(/* @__PURE__ */ new Map()), p = j(!1), m = j(""), h = j(null), g = j(""), _ = null, v = (e) => {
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
		}, y = z(() => [...f].filter(([, e]) => e.state === "done" && e.keep && e.blob)), b = z(() => !p.value && !!u.name.trim() && !!u.appearance.trim());
		function x() {
			let e = t(u);
			if (!e) return;
			let n = c.dna.findIndex((t) => t.name === (l.value || e.name));
			n >= 0 ? c.dna.splice(n, 1, e) : c.dna.push(e), l.value = e.name, c.moods = [...d.value], w(i.host);
		}
		function S() {
			for (let e of f.values()) e.url && URL.revokeObjectURL(e.url);
			f.clear();
		}
		function ee(e) {
			let t = c.dna.find((t) => t.name === e);
			Object.assign(u, structuredClone(t ?? s(""))), l.value = t?.name ?? "", S();
		}
		function C() {
			u.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function te() {
			let e = await We(i.settings);
			h.value = e ? e.img2img : null, g.value = e?.label ?? "";
		}
		let ne = z(() => h.value === null ? "没有可用的出图通道" : h.value ? `图生图差分（${g.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${g.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function re(e) {
			let t = f.get(ao);
			return t?.state === "done" && t.raw && t.key === wa(e) ? t.raw : null;
		}
		async function ie(e, n) {
			let r = v(e);
			r.state = "running", r.error = "";
			try {
				let a = t(u);
				if (!a) throw Error("请先填写角色名");
				let o = c.cutout ? {
					tolerance: c.tolerance,
					feather: !0
				} : null, s = e !== ao && h.value ? re(a) : null;
				if (e !== ao && h.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: c.strength
				} : void 0, d = await Ta(i.settings, a, e, n, o, _?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(d.blob),
					blob: d.blob,
					raw: d.raw,
					key: wa(a),
					seed: d.seed,
					attempt: n
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function T(e, t) {
			if (b.value) {
				x(), p.value = !0, m.value = "", _ = new AbortController();
				try {
					await te();
					for (let n of e) if (_.signal.aborted || (await ie(n, t(n)), n === ao && h.value && v(n).state !== "done")) break;
				} finally {
					p.value = !1, _ = null;
				}
			}
		}
		let E = () => T([ao], () => 0);
		function D() {
			let e = t(u), n = d.value.filter((e) => e !== ao && v(e).state !== "done");
			return T(!e || !re(e) || d.value.includes(ao) && v(ao).state !== "done" ? [ao, ...n] : n, () => 0);
		}
		async function ae(e) {
			await T([e], () => v(e).attempt + 1), e === ao && h.value && [...f].some(([e, t]) => e !== ao && t.state === "done") && (m.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let O = () => _?.abort();
		async function A() {
			if (!p.value && o && y.value.length) {
				x(), p.value = !0;
				try {
					let e = y.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await P(o, u.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: o } })), m.value = `已写入「${o}」图包：${u.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					m.value = `写入失败：${e?.message ?? e}`;
				} finally {
					p.value = !1;
				}
			}
		}
		return J(d, () => {
			c.moods = [...d.value], w(i.host);
		}), Oe(() => void te()), Ee(() => {
			_?.abort(), S();
		}), (t, r) => (B(), U("div", Ea, [
			G("header", Da, [
				r[15] ||= G("b", null, "立绘工坊", -1),
				G("span", Oa, "写入角色卡：" + M(k(o) || "（未打开角色聊天）"), 1),
				G("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: r[0] ||= (e) => a("close")
				}, "✕")
			]),
			G("section", ka, [
				G("div", Aa, [r[17] ||= G("label", null, "已存角色", -1), G("select", {
					value: l.value,
					"data-stgal-studio-field": "pick",
					onChange: r[1] ||= (e) => ee(e.target.value)
				}, [r[16] ||= G("option", { value: "" }, "（新角色）", -1), (B(!0), U(K, null, L(k(c).dna, (e) => (B(), U("option", {
					key: e.name,
					value: e.name
				}, M(e.name), 9, Ma))), 128))], 40, ja)]),
				G("div", Na, [r[18] ||= G("label", null, "角色名", -1), I(G("input", {
					"onUpdate:modelValue": r[2] ||= (e) => u.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[he, u.name]])]),
				G("div", Pa, [r[19] ||= G("label", null, "外观标签", -1), I(G("textarea", {
					"onUpdate:modelValue": r[3] ||= (e) => u.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[he, u.appearance]])]),
				G("div", Fa, [r[20] ||= G("label", null, "负面词", -1), I(G("input", {
					"onUpdate:modelValue": r[4] ||= (e) => u.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[he, u.negativePrompt]])]),
				G("div", Ia, [
					r[21] ||= G("label", null, "尺寸", -1),
					I(G("input", {
						"onUpdate:modelValue": r[5] ||= (e) => u.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						he,
						u.width,
						void 0,
						{ number: !0 }
					]]),
					r[22] ||= G("span", null, "×", -1),
					I(G("input", {
						"onUpdate:modelValue": r[6] ||= (e) => u.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						he,
						u.height,
						void 0,
						{ number: !0 }
					]]),
					r[23] ||= G("label", null, "种子", -1),
					I(G("input", {
						"onUpdate:modelValue": r[7] ||= (e) => u.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						he,
						u.seed,
						void 0,
						{ number: !0 }
					]]),
					G("button", {
						type: "button",
						title: "换一个种子",
						disabled: p.value,
						onClick: C
					}, "🎲", 8, La)
				]),
				G("div", Ra, [
					G("label", null, [I(G("input", {
						"onUpdate:modelValue": r[8] ||= (e) => k(c).cutout = e,
						type: "checkbox",
						onChange: r[9] ||= (t) => k(w)(e.host)
					}, null, 544), [[ye, k(c).cutout]]), r[24] ||= H(" 抠除纯色背景", -1)]),
					r[25] ||= G("label", null, "容差", -1),
					I(G("input", {
						"onUpdate:modelValue": r[10] ||= (e) => k(c).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: r[11] ||= (t) => k(w)(e.host)
					}, null, 544), [[
						he,
						k(c).tolerance,
						void 0,
						{ number: !0 }
					]]),
					r[26] ||= G("label", null, "差分强度", -1),
					I(G("input", {
						"onUpdate:modelValue": r[12] ||= (e) => k(c).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: h.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: r[13] ||= (t) => k(w)(e.host)
					}, null, 40, za), [[
						he,
						k(c).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				G("div", Ba, [(B(!0), U(K, null, L(k(n), (e) => (B(), U("label", { key: e }, [I(G("input", {
					"onUpdate:modelValue": r[14] ||= (e) => d.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Va), [[ye, d.value]]), H(" " + M(e), 1)]))), 128))]),
				G("div", Ha, [
					G("button", {
						type: "button",
						disabled: !b.value,
						"data-stgal-studio-action": "base",
						onClick: E
					}, "试画底图（平和）", 8, Ua),
					G("button", {
						type: "button",
						disabled: !b.value,
						"data-stgal-studio-action": "all",
						onClick: D
					}, "批量生成所选表情", 8, Wa),
					p.value ? (B(), U("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: O
					}, "停止")) : V("", !0),
					G("button", {
						type: "button",
						disabled: p.value || !k(o) || !y.value.length,
						"data-stgal-studio-action": "commit",
						onClick: A
					}, " 写入图包（" + M(y.value.length) + "） ", 9, Ga)
				]),
				G("small", Ka, M(ne.value), 1),
				m.value ? (B(), U("div", qa, M(m.value), 1)) : V("", !0)
			]),
			G("section", Ja, [(B(!0), U(K, null, L(d.value, (e) => (B(), U("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": v(e).state
			}, [G("div", Xa, [v(e).url ? (B(), U("img", {
				key: 0,
				src: v(e).url,
				alt: e
			}, null, 8, Za)) : v(e).state === "running" ? (B(), U("span", Qa, "出图中…")) : v(e).state === "error" ? (B(), U("span", $a, M(v(e).error), 1)) : (B(), U("span", eo, "未生成"))]), G("div", to, [
				G("b", null, M(e), 1),
				v(e).state === "done" ? (B(), U("label", no, [I(G("input", {
					"onUpdate:modelValue": (t) => v(e).keep = t,
					type: "checkbox"
				}, null, 8, ro), [[ye, v(e).keep]]), r[27] ||= H(" 保留", -1)])) : V("", !0),
				G("button", {
					type: "button",
					disabled: !b.value,
					title: "换种子重画这一张",
					onClick: (t) => ae(e)
				}, "↻", 8, io)
			])], 8, Ya))), 128))])
		]));
	}
}), so = "data-stgal-select-native", co = "(max-width: 640px)", lo = 0, uo = /* @__PURE__ */ new WeakMap(), fo = /* @__PURE__ */ new WeakSet();
function po(e, t, n, r) {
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
var mo = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function ho(e) {
	if (uo.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${mo}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, yo?.entry.select === e && yo.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	uo.set(e, o), e.setAttribute(so, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), po(e, HTMLSelectElement.prototype, "value", a), po(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) fo.has(t) || (fo.add(t), po(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => yo?.entry === o ? Co() : xo(o)), n.addEventListener("keydown", (e) => Do(e, o)), a();
}
function go(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function _o(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function vo(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!_o(e)) {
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
var yo = null;
function bo(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function xo(e) {
	Co();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(co).matches, i = `stgal-select-${++lo}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(vo(n))) a.style.setProperty(e, t);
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
	yo = l, l.render();
	let u = go(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), So(a, n, r), To(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && wo(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && Co();
	}, f = (e) => {
		a.contains(e.target) || Co();
	}, p = () => Co();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => Co()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function So(e, t, n) {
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
function Co() {
	let e = yo;
	yo = null, e?.cleanup();
}
function wo(e, t) {
	let { select: n, button: r } = e;
	Co(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function To(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Eo(e, t) {
	e.active = t, e.render(), To(e.list);
}
function Do(e, t) {
	if (e.key === "Tab") {
		Co();
		return;
	}
	let n = yo?.entry === t ? yo : null, r = bo(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), xo(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Eo(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Eo(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Eo(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Eo(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), wo(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), Co();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Eo(n, o);
	}
}
var Oo = /* @__PURE__ */ new WeakSet();
function ko(e) {
	if (Oo.has(e)) return;
	Oo.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	po(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function Ao(e) {
	e instanceof HTMLSelectElement ? ho(e) : e instanceof HTMLInputElement && e.type === "range" && ko(e), e.querySelectorAll?.("select").forEach((e) => ho(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => ko(e));
}
function jo(e) {
	Ao(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && Ao(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || uo.get(e)?.button.remove();
		});
		yo && !yo.entry.select.isConnected && Co();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), yo && e.contains(yo.entry.button) && Co();
	};
}
// src/ui/studio-root.ts
var Mo = "stgal-studio-root", No = null, Po = null;
function Fo(e, t) {
	if (No) return;
	let n = document.createElement("div");
	n.id = Mo, n.className = "stgal-studio-overlay", document.body.appendChild(n), No = _e(oo, {
		host: e,
		settings: t,
		onClose: Io
	}), No.mount(n), Po = jo(n);
}
function Io() {
	Po?.(), Po = null, No?.unmount(), No = null, document.getElementById(Mo)?.remove();
}
// src/ui/settings/sections.ts
function Lo(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ro(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function zo(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Bo(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${Lo(t)}</option>`).join("")}</select>`;
}
var Vo = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "日志"]
];
function Ho(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${Bo("data-stgal", "layout", Vo, e)}
        </div>
    `;
}
function Uo(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
var Wo = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, Go = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, Ko = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function qo(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? Lo(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function Jo(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${Bo("data-stgal-tb", "plate", ee.map((e) => [e, Wo[e]]), t.plate)}
        </div>
        ${qo("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${Bo("data-stgal-tb", "split", re.map((e) => [e, Go[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${qo("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${Bo("data-stgal-tb", "dialogBarAlign", _.map((e) => [e, Ko[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function Yo(e, t, n) {
	let r = (e) => {
		n.toolbar = g({
			...n.toolbar,
			...e
		}), w(t), Nr.value++, i();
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
			let t = E();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = Jo(n);
		}
	});
}
function Xo(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function Zo(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), w(t), Ft(t, n);
	});
}
function Qo() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n    ";
}
async function $o(e) {
	let t = gt(new Uint8Array(await e.arrayBuffer()));
	return await de(t), t.characterName;
}
function es(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await ue();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Lo(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Ro(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Lo(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${Lo(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Fo(t, n));
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				zo("success", `已导入角色卡「${await $o(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				zo("error", `导入失败：${e.message}`);
			}
			await a(), Ft(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await pe(i), await a(), Ft(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function ts() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function ns(e, t, n) {
	Object.assign(t, x(n)), w(e), h(t.theme), ct(t), Ft(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function rs(e, t, n, r) {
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
			ns(t, n, i.settings), zo("success", "设置已导入。"), r();
		} catch (e) {
			zo("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var is = ["data-tab"], as = { class: "stgal-ix-bar" }, os = { class: "stgal-set-main" }, ss = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, cs = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], ls = ["data-stgal-set-body"], us = 640, ds = /* @__PURE__ */ W({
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
		], a = j(null), o = j(null), s = j(typeof window < "u" && window.innerWidth <= us), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="theme">${Hr(a)}</div>${Ho(s.layout.value)}`, Wr(u(t, "theme"), r, a), Uo(t, (e) => s.setLayout(e));
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${ha()}</div>`, ga(u(t, "playback"));
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${Jo(a)}</div>`, Yo(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${va(a)}</div>`, ya(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${Qo()}</div>`, l = es(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), ae();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${Xo(a)}</div><hr><div data-stgal="data">${ts()}</div>`, Zo(t, r, a), rs(t, r, a, () => {
					Nr.value++, d("data");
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
		return J(() => Z.value.tab, (e) => void R(() => d(e))), Oe(() => {
			if (d(Z.value.tab), R(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= us);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), Ee(() => {
			l?.(), c?.disconnect();
		}), (e, t) => (B(), U("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= F((e) => r("close"), ["self"]), t[2] ||= F(() => {}, ["stop"])]
		}, [G("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: A(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": k(Z).tab
		}, [G("header", as, [t[3] ||= G("b", { class: "stgal-ix-title" }, "设置", -1), G("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), G("div", os, [G("nav", ss, [(B(!0), U(K, null, L(k(Mr), ([e, t]) => (B(), U("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": k(Z).tab === e,
			onClick: (t) => f(e)
		}, M(t), 9, cs))), 128))]), G("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": k(Z).tab
		}, null, 8, ls)])], 10, is)]));
	}
}), fs = { class: "stgal-resume-label" }, ps = 8e3, ms = /* @__PURE__ */ W({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = z(() => t.store.resumeOffer.value), r = j(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = z(() => t.store.indexTab.value ? null : n.value);
		return J(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), ps), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), Ee(a), (t, n) => (B(), q(be, { name: "stgal-resume" }, {
			default: Se(() => [s.value ? (B(), U("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= F(() => {}, ["stop"])
			}, [
				G("span", fs, [
					n[3] ||= H("上次读到", -1),
					G("b", null, "第 " + M(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (B(), U(K, { key: 0 }, [H(" · 第 " + M(s.value.page + 1) + " 页", 1)], 64)) : V("", !0)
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
}), hs = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, gs = /* @__PURE__ */ W({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = j(""), i = null;
		return J(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), Ee(() => {
			i && clearTimeout(i);
		}), (e, t) => (B(), q(be, { name: "stgal-notice" }, {
			default: Se(() => [r.value ? (B(), U("div", hs, M(r.value), 1)) : V("", !0)]),
			_: 1
		}));
	}
}), _s = ["data-stage"], vs = { class: "stgal-rewind-text" }, ys = { class: "stgal-rewind-actions" }, bs = ["disabled"], xs = ["disabled"], Ss = /* @__PURE__ */ W({
	__name: "RewindConfirm",
	props: {
		store: {},
		target: {}
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = j("confirm"), a = j("");
		async function o(e = !1) {
			let t = await n.store.rewind(n.target, e);
			t.ok ? r("done") : t.reason === "swipe-changed" && !e ? i.value = "swipe" : (a.value = t.text, i.value = "failed");
		}
		return (t, n) => (B(), U("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [G("p", vs, M(i.value === "confirm" ? k(Cn) : i.value === "swipe" ? k(wn) : a.value), 1), G("div", ys, [i.value === "failed" ? V("", !0) : (B(), U("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, M(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, bs)), G("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, M(i.value === "failed" ? "知道了" : "取消"), 9, xs)])], 8, _s));
	}
}), Cs = ["data-drawer"], ws = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, Ts = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, Es = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, Ds = ["disabled"], Os = ["disabled"], ks = ["disabled", "title"], As = ["disabled"], js = { class: "stgal-floors-tools" }, Ms = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Ns = ["value"], Ps = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, Fs = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Is = { class: "stgal-floors-chapter-name" }, Ls = { "aria-hidden": "true" }, Rs = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], zs = { class: "stgal-floors-no" }, Bs = { class: "stgal-floors-copy" }, Vs = { class: "stgal-floors-who" }, Hs = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, Us = {
	key: 1,
	class: "stgal-floors-mark"
}, Ws = { class: "stgal-floors-text" }, Gs = ["aria-label"], Ks = {
	key: 2,
	class: "stgal-floors-empty"
}, qs = ["data-stgal-recall-floor"], Js = { class: "stgal-floors-head" }, Ys = ["aria-expanded"], Xs = { class: "stgal-floors-meta" }, Zs = { key: 0 }, Qs = { key: 1 }, $s = ["aria-expanded"], ec = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], tc = {
	key: 0,
	class: "stgal-recall-name"
}, nc = { class: "stgal-recall-text" }, rc = {
	key: 2,
	class: "stgal-floors-empty"
}, ic = { class: "stgal-floors-nav" }, ac = ["disabled"], oc = ["disabled"], sc = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, cc = 28, lc = /* @__PURE__ */ W({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = Bn(Date.now()), i = j(In());
		J(i, (e) => Ln(e));
		let a = j(/* @__PURE__ */ new Set()), o = z(() => n.indexFloors.value), s = z(() => new Map(o.value.map((e) => [e.floor, e]))), c = z(() => Wn(o.value, i.value, a.value, r)), l = z(() => Gn(c.value)), u = z(() => n.position.value?.floor ?? -1), d = z(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = j(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = j(""), m = z(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = z(() => {
			let e = [], t = d.value;
			e.push(t >= 0 ? `上次 第 ${t} 楼` : "还没有阅读记录"), n.readVersion.value;
			let r = n.progress.far();
			r && e.push(`最远 第 ${r.floor} 楼`);
			let i = o.value[o.value.length - 1];
			return i && e.push(`最新 第 ${i.floor} 楼`), e.join(" · ");
		}), g = j(null), _ = j(0), v = j(400), y = 0;
		function b() {
			y ||= requestAnimationFrame(() => {
				y = 0, _.value = g.value?.scrollTop ?? 0;
			});
		}
		let x = z(() => Kn(l.value.offsets, l.value.total, _.value, v.value)), S = z(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), ee = null;
		Oe(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, ee = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), ee.observe(e)), R(() => C(f.value));
		}), Ee(() => {
			ee?.disconnect(), y && cancelAnimationFrame(y);
		});
		function C(e) {
			let t = g.value, n = qn(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - Rn.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		J(i, () => void R(() => C(f.value)));
		function te(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let w = j(t.narrow);
		J(() => t.narrow, (e) => {
			w.value = e;
		});
		function ne(e) {
			w.value = e, e && R(() => C(f.value));
		}
		let re = null;
		function ie(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			re = w.value || n.clientX - r <= cc ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function T(e) {
			if (!re) return;
			let t = e.changedTouches[0], n = re;
			if (re = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !w.value ? ne(!0) : r < 0 && w.value && ne(!1));
		}
		function E(e) {
			f.value = e, p.value = "", t.narrow && (w.value = !1);
		}
		let D = j(!1);
		J(f, () => {
			D.value = !1;
		});
		let ae = j("");
		function O() {
			let e = String(ae.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = Xn(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = Jn(o.value, i.value, s.floor, r);
			c && a.value.has(c) && te(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, R(() => C(s.floor));
		}
		let oe = z(() => n.farUnreadFloor.value), ce = z(() => d.value >= 0), N = z(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), P = z(() => n.position.value?.floor === f.value ? n.position.value.page : -1), le = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function ue(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function de(e) {
			let t = N.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, R(() => C(n.floor)));
		}
		let fe = j(null);
		return J(f, () => void R(() => {
			let e = fe.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (B(), U("div", {
			class: A(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && w.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? w.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ie,
			onTouchendPassive: T
		}, [
			G("aside", ws, [
				G("p", Ts, M(h.value), 1),
				G("div", Es, [
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !ce.value,
						onClick: _[0] ||= (e) => k(n).indexJump("resume")
					}, "续读", 8, Ds),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => k(n).indexJump("first")
					}, "第一楼", 8, Os),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: oe.value == null,
						title: oe.value == null ? "没有未读的楼" : `第 ${oe.value} 楼`,
						onClick: _[2] ||= (e) => k(n).indexJump("unread")
					}, "最远未读", 8, ks),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => k(n).indexJump("latest")
					}, "最新", 8, As)
				]),
				G("div", js, [G("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: F(O, ["prevent"])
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
				}), G("path", { d: "m20 20-3.5-3.5" })], -1), I(G("input", {
					"onUpdate:modelValue": _[4] ||= (e) => ae.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[he, ae.value]])], 32), G("label", Ms, [_[15] ||= G("span", { class: "stgal-sr" }, "楼层分组", -1), I(G("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(B(!0), U(K, null, L(k(Nn), ([e, t]) => (B(), U("option", {
					key: e,
					value: e
				}, M(t), 9, Ns))), 128))], 512), [[ge, i.value]])])]),
				p.value ? (B(), U("p", Ps, M(p.value), 1)) : V("", !0),
				c.value.length ? (B(), U("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [G("div", {
					class: "stgal-floors-inner",
					style: se({ height: `${l.value.total}px` })
				}, [(B(!0), U(K, null, L(S.value, (e) => (B(), U(K, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (B(), U("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: se({
						top: `${e.top}px`,
						height: `${k(Rn).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => te(e.row.key)
				}, [
					G("span", Is, M(e.row.name), 1),
					G("small", null, M(e.row.count) + " 楼", 1),
					G("i", Ls, M(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, Fs)) : (B(), U("button", {
					key: 1,
					type: "button",
					class: A(["stgal-floors-row stgal-floors-floor", [`is-${k(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: se({
						top: `${e.top}px`,
						height: `${k(Rn).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": k(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => E(e.row.floor)
				}, [
					G("span", zs, M(e.row.floor), 1),
					G("span", Bs, [G("span", Vs, [G("b", null, M(k(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (B(), U("small", Hs, "当前")) : e.row.floor === d.value ? (B(), U("small", Us, "书签")) : V("", !0)]), G("span", Ws, M(k(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					k(n).floorState(e.row.floor) === "read" ? V("", !0) : (B(), U("i", {
						key: 0,
						class: A(["stgal-floors-dot", `is-${k(n).floorState(e.row.floor)}`]),
						"aria-label": le[k(n).floorState(e.row.floor)]
					}, null, 10, Gs))
				], 14, Rs))], 64))), 128))], 4)], 544)) : (B(), U("p", Ks, "没有可读的楼层"))
			]),
			e.narrow ? (B(), U("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => ne(!1)
			})) : V("", !0),
			N.value ? (B(), U("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": N.value.floor
			}, [
				G("header", Js, [
					e.narrow ? (B(), U("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": w.value,
						onClick: _[7] ||= (e) => ne(!w.value)
					}, [..._[16] ||= [G("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [G("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), H("楼层 ", -1)]], 8, Ys)) : V("", !0),
					G("p", Xs, [
						G("span", null, "第 " + M(N.value.floor) + " 楼", 1),
						N.value.place ? (B(), U("span", Zs, M(N.value.place), 1)) : V("", !0),
						N.value.day ? (B(), U("span", Qs, M(k(Hn)(N.value.day, k(r))), 1)) : V("", !0),
						G("span", { class: A(`is-${N.value.state}`) }, M(le[N.value.state]), 3)
					]),
					G("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => k(n).jumpTo(k(n).floorStart(N.value.floor))
					}, "阅读"),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": D.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => D.value = !D.value
					}, "重来", 8, $s)
				]),
				D.value ? (B(), q(Ss, {
					key: 0,
					store: k(n),
					target: k(n).floorRewindTarget(N.value.floor),
					onDone: _[10] ||= (e) => D.value = !1
				}, null, 8, ["store", "target"])) : V("", !0),
				N.value.lines.length ? (B(), U("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: fe,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(B(!0), U(K, null, L(N.value.lines, (e) => (B(), U("li", { key: e.index }, [G("button", {
					type: "button",
					class: A(["stgal-recall-line", {
						"is-unread": !ue(N.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === P.value ? "true" : void 0,
					onClick: (t) => k(n).jumpTo(e.index)
				}, [e.label ? (B(), U("b", tc, M(e.label), 1)) : V("", !0), G("span", nc, M(e.text), 1)], 10, ec)]))), 128))], 512)) : (B(), U("p", rc, "这楼没有可读的文字")),
				G("footer", ic, [
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: N.value.pos <= 0,
						onClick: _[11] ||= (e) => de(-1)
					}, "← 上一楼", 8, ac),
					G("span", null, M(N.value.pos + 1) + " / " + M(o.value.length), 1),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: N.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => de(1)
					}, "下一楼 →", 8, oc)
				])
			], 8, qs)) : (B(), U("div", sc, [
				e.narrow ? (B(), U("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => ne(!0)
				}, "楼层")) : V("", !0),
				_[17] ||= G("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				G("h3", null, M(m.value) + " / " + M(o.value.length) + " 楼", 1),
				_[18] ||= G("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, Cs));
	}
}), uc = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, dc = { class: "stgal-saves-side" }, fc = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, pc = ["disabled"], mc = ["disabled", "title"], hc = { "data-stgal-save-count": "" }, gc = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, _c = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], vc = ["src"], yc = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, bc = { class: "stgal-saves-copy" }, xc = {
	key: 0,
	class: "stgal-saves-tag"
}, Sc = {
	key: 1,
	class: "stgal-saves-empty"
}, Cc = ["data-stgal-detail"], wc = { class: "stgal-saves-hero" }, Tc = ["src"], Ec = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, Dc = { class: "stgal-saves-meta" }, Oc = { key: 0 }, kc = {
	key: 1,
	class: "stgal-saves-title"
}, Ac = {
	key: 2,
	class: "stgal-saves-head"
}, jc = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Mc = {
	key: 5,
	class: "stgal-saves-actions"
}, Nc = ["disabled"], Pc = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, Fc = /* @__PURE__ */ W({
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
		}), r = z(() => t.store.saveSlots.value.length), i = z(() => r.value >= 10), a = z(() => !!t.store.position.value), o = j(""), s = z(() => n.value.find((e) => e.key === o.value) ?? null);
		J(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = j(""), l = j(!1), u = j(""), d = j(null);
		J(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : er(e);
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
			t.store.quickSave() && (o.value = an);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await R(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === er(e) ? "" : u.value), !1);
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
		return (t, p) => (B(), U("div", uc, [G("aside", dc, [G("div", fc, [G("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, pc), G("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= H(" 存到新档位", -1), G("small", hc, M(r.value) + "/" + M(k(10)), 1)], 8, mc)]), n.value.length ? (B(), U("ol", gc, [(B(!0), U(K, null, L(n.value, (t) => (B(), U("li", { key: t.key }, [G("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (B(), U("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, vc)) : (B(), U("span", yc)), G("span", bc, [G("strong", null, [t.isQuick ? (B(), U("i", xc, "快速")) : V("", !0), H(M(f(t)), 1)]), G("small", null, M(k(er)(t)) + " · " + M(m(t.at)), 1)])], 8, _c)]))), 128))])) : (B(), U("p", Sc, "还没有存档"))]), s.value ? (B(), U("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			G("div", wc, [e.store.thumbUrl(s.value.thumb) ? (B(), U("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, Tc)) : (B(), U("span", Ec))]),
			G("p", Dc, [
				G("span", null, M(k(er)(s.value)), 1),
				s.value.place ? (B(), U("span", Oc, M(s.value.place), 1)) : V("", !0),
				G("span", null, M(m(s.value.at)), 1)
			]),
			l.value ? I((B(), U("input", {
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
			}, null, 544)), [[he, u.value]]) : (B(), U("h3", kc, M(f(s.value)), 1)),
			s.value.head ? (B(), U("p", Ac, M(s.value.head), 1)) : V("", !0),
			c.value === "rewind" ? (B(), q(Ss, {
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
			}, null, 8, ["store", "target"])) : c.value ? (B(), U("div", jc, [
				G("span", null, M(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				G("button", {
					type: "button",
					class: A(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, M(c.value === "delete" ? "删除" : "覆盖"), 3),
				G("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (B(), U("div", Mc, [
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
				}, "覆盖", 8, Nc),
				G("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, Cc)) : (B(), U("div", Pc, [p[12] ||= G("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), G("p", null, M(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Ic = ["data-tab"], Lc = { class: "stgal-ix-bar" }, Rc = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, zc = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Bc = 640, Vc = /* @__PURE__ */ W({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = j(null), n = j(typeof window < "u" && window.innerWidth <= Bc), r = null;
		Oe(() => {
			if (R(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Bc);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), Ee(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (B(), U("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= F((t) => e.store.closeIndex(), ["self"]), a[2] ||= F(() => {}, ["stop"])]
		}, [G("section", {
			ref_key: "el",
			ref: t,
			class: A(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [G("header", Lc, [
			a[3] ||= G("b", { class: "stgal-ix-title" }, "目录", -1),
			G("div", Rc, [(B(), U(K, null, L(i, ([t, n]) => G("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, M(n), 9, zc)), 64))]),
			G("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (B(), q(lc, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (B(), q(Fc, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, Ic));
	}
}), Hc = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], Uc = { class: "stgal-stage-bar" }, Wc = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, Gc = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Kc = { id: "igs-bar-btns" }, qc = { id: "igs-bar-pinned" }, Jc = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], Yc = ["innerHTML"], Xc = { class: "stgal-stage-body" }, Zc = {
	key: 3,
	class: "stgal-empty"
}, Qc = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, $c = ["data-igs-dialog-skin"], el = /* @__PURE__ */ W({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(t, { emit: n }) {
		let r = t, i = n, a = ir(r.host, r.settings), o = Te(() => import("./modules/HudBar.js")), s = r.settings.modules.hud === !0, c = z(() => [a.slots.value.left, a.slots.value.right]);
		J([
			a.steps,
			a.cursor,
			Ye
		], () => Ye.value?.update(a.steps.value, a.cursor.value), { immediate: !0 });
		let l = z(() => v(e.value)), u = j(null);
		J([u, () => l.value.id], ([e], t, n) => {
			e && n(C(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = z(() => l.value.dread === void 0 ? void 0 : String(l.value.dread)), f = j(m());
		J(f, (e) => b(e));
		let h = j(!1), g = z(() => a.layout.value === "adv");
		J(() => a.layout.value, () => {
			h.value = !1;
		});
		let _ = () => !!document.querySelector(".stgal-gallery-overlay"), x = wr({
			host: r.host,
			store: a,
			dialogHidden: h,
			overlayOpen: () => a.indexTab.value !== "" || Z.value.open || _(),
			pageActive: () => document.visibilityState !== "hidden"
		}), S = {
			host: r.host,
			settings: r.settings,
			store: a,
			dialogHidden: h,
			hasDialog: g,
			playback: x
		}, ee = z(() => x.skip.value ? x.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : x.auto.value ? x.pause.value ? `自动播放 · ${Sr[x.pause.value]}` : "自动播放" : ""), w = z(() => (Nr.value, te({
			settings: r.settings.toolbar,
			available: (e) => Rr(e, S),
			dialogShown: g.value && !h.value && Qn(a.current.value?.event)
		})));
		De(zr, {
			ctx: S,
			placement: w,
			align: z(() => (Nr.value, r.settings.toolbar.dialogBarAlign))
		});
		let ne = z(() => (Nr.value, r.settings.toolbar.plate)), re = z(() => {
			Nr.value;
			let e = p(r.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function ie() {
			Fr() ? i("close") : ae.value?.focus({ preventScroll: !0 });
		}
		let T = j(null);
		function E() {
			let e = u.value, t = T.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = y(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		J([u, () => l.value.id], () => void R(E), { flush: "post" });
		let D = z(() => {
			switch (a.layout.value) {
				case "nvl": return ca;
				case "log": return pa;
				default: return Xi;
			}
		}), ae = j(null), O = a.layout.value === "log" ? "adv" : a.layout.value;
		function oe(e) {
			switch (e) {
				case "close": return i("close"), !0;
				case "next": return h.value ? h.value = !1 : x.advance(), !0;
				case "force-skip": return x.toggleSkip("all"), !0;
				case "log": return a.layout.value === "log" ? a.setLayout(O) : (O = a.layout.value, a.setLayout("log")), !0;
				case "turn-first": return a.indexJump("first");
				case "turn-latest": return a.jumpToEnd(), !0;
			}
			let t = Lr.get(e);
			return !t?.run || !Rr(e, S) || t.disabled?.(S) ? !1 : (t.run(S), !0);
		}
		function ce(e) {
			if (_()) return;
			let t = Ar(e, ae.value);
			t && (Z.value.open ? t === "close" && (e.preventDefault(), ie()) : a.indexTab.value ? t === "close" && (e.preventDefault(), a.closeIndex()) : (e.preventDefault(), oe(t)));
		}
		let N = null;
		function P() {
			document.visibilityState === "hidden" && a.flushProgress();
		}
		return Oe(() => {
			a.refresh(), N = Je(r.host, () => void a.refresh()), document.addEventListener("keydown", ce), document.addEventListener("visibilitychange", P), ae.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", a.flushProgress);
		}), Ee(() => {
			Z.value.open && Fr(), x.dispose(), a.flushProgress(), Ye.value?.stop(), N?.(), document.removeEventListener("keydown", ce), document.removeEventListener("visibilitychange", P), window.removeEventListener("pagehide", a.flushProgress);
		}), (e, n) => (B(), U("div", {
			ref_key: "overlayEl",
			ref: ae,
			class: "stgal-overlay",
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [G("div", {
			ref_key: "stageEl",
			ref: u,
			class: A(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !f.value,
				"igs-dialog-hidden": h.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value,
			"data-igs-bar-plate": ne.value,
			style: se(re.value),
			"data-stgal-auto": k(x).auto.value ? "1" : void 0,
			"data-stgal-skip": k(x).skip.value || void 0,
			"data-stgal-pause": k(x).pause.value || void 0
		}, [G("header", Uc, [
			n[2] ||= G("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			ee.value ? (B(), U("span", Wc, M(ee.value), 1)) : V("", !0),
			G("div", Gc, [
				I(G("div", Kc, [(B(!0), U(K, null, L(w.value.top, (e) => (B(), q(Qr, {
					id: e.id,
					key: e.id,
					ctx: S,
					"group-start": e.groupStart
				}, null, 8, ["id", "group-start"]))), 128))], 512), [[ve, !f.value]]),
				G("div", qc, [(B(!0), U(K, null, L(w.value.pinned, (e) => (B(), q(Qr, {
					id: e.id,
					key: e.id,
					ctx: S,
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
					innerHTML: k(X).toggleBar
				}, null, 8, Jc),
				G("button", {
					type: "button",
					class: "igs-icon-btn",
					"data-act": "close",
					title: "退出",
					"aria-label": "退出",
					onClick: n[1] ||= (e) => i("close"),
					innerHTML: k(X).close
				}, null, 8, Yc)
			])
		]), G("main", Xc, [
			n[4] ||= G("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			s ? (B(), q(k(o), {
				key: 0,
				scene: k(a).scene.value,
				cast: c.value
			}, null, 8, ["scene", "cast"])) : V("", !0),
			(B(), q(xe(D.value), { store: k(a) }, null, 8, ["store"])),
			Ce(ms, { store: k(a) }, null, 8, ["store"]),
			Ce(gs, { store: k(a) }, null, 8, ["store"]),
			k(a).indexTab.value ? (B(), q(Vc, {
				key: 1,
				store: k(a)
			}, null, 8, ["store"])) : V("", !0),
			k(Z).open ? (B(), q(ds, {
				key: 2,
				host: t.host,
				settings: t.settings,
				store: k(a),
				onClose: ie
			}, null, 8, [
				"host",
				"settings",
				"store"
			])) : V("", !0),
			k(a).steps.value.length ? V("", !0) : (B(), U("div", Zc, "当前聊天没有可演出的内容。")),
			G("div", Qc, [G("div", {
				ref_key: "probeEl",
				ref: T,
				class: "igs-dialog",
				"data-igs-dialog-skin": l.value.id
			}, [...n[3] ||= [G("div", { class: "igs-text" }, "　", -1)]], 8, $c)])
		])], 14, Hc)], 512));
	}
}), tl = "stgal-root", nl = null, rl = null;
function il() {
	return !!document.getElementById(tl);
}
function al(e, t) {
	if (document.getElementById(tl)) return;
	let n = document.createElement("div");
	n.id = tl, document.body.appendChild(n), nl = _e(el, {
		host: e,
		settings: t,
		onClose: () => ol()
	}), nl.mount(n), rl = jo(n);
}
function ol() {
	rl?.(), rl = null, nl &&= (nl.unmount(), null), document.getElementById(tl)?.remove();
}
// src/host/power.ts
var sl = /* @__PURE__ */ new Set();
function cl(e) {
	return sl.add(e), () => sl.delete(e);
}
async function ll(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, w(e), n || ol();
		for (let e of sl) e(n);
		await Ft(e, t), await D({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var ul = "stgal-qr", dl = "ST-Gal", fl = null, pl = null;
function ml() {
	pl?.remove(), pl = null;
}
function hl(e, t) {
	ml();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", ml);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), ml(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), pl = n;
}
function gl() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function _l(e, t, n) {
	let r = document.createElement("div");
	r.id = ul, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${dl}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void ll(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void ll(e, t, !0)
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
		t.enabled ? n.openReader() : hl(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), hl(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), hl(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function vl(e, t, n) {
	let r = document.getElementById(ul);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = gl();
	i && (r && r.parentElement === i || (r?.remove(), i.append(_l(e, t, n))));
}
function yl(e, t, n) {
	if (fl) return;
	let r = () => vl(e, t, n);
	fl = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && fl.observe(i, {
		childList: !0,
		subtree: !0
	}), fl.observe(document.body, { childList: !0 }), cl(() => document.getElementById(ul)?.stgalSync?.()), r();
}
function bl(e, t, n) {
	vl(e, t, n);
}
// src/ui/settings-panel.ts
var xl = "stgal-settings-panel", Sl = [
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
function Cl(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function wl(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(xl)) return;
	let i = document.createElement("div");
	i.id = xl, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${Cl("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${Cl("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${Cl("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${Cl("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${Sl.map(([e, n]) => Cl(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		ll(e, t, n.target.checked);
	}), cl((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, w(e), bl(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, ct(t), w(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, w(e), Ft(e, t);
	});
	for (let [n, , r] of Sl) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, w(e), r === "sync" ? D({
			host: e,
			settings: t
		}) : r === "shop" && rt.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of Sl) a(`mod-${e}`).checked = t.modules[e] === !0;
		bl(e, t, n), D({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var Tl = !1;
async function El(e, t) {
	if (Tl) return 0;
	Tl = !0;
	let n = 0;
	try {
		let r = (await ke(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = Rt(r.map((e) => Me(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Ge(e, o)) try {
				await Re(e, t, o, qt(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Tl = !1;
	}
	return n;
}
function Dl(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && El(e, t);
	});
}
// src/main.ts
async function Ol() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = it();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = ie(e);
	f(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), h(t.theme), Fe(e, t);
	let n = {
		openReader: () => {
			t.enabled && al(e, t);
		},
		closeReader: () => ol(),
		openSettings: () => {
			let n = il();
			n || al(e, t), Pr({ closeReader: !n });
		}
	};
	st(e, t, n), yl(e, t, n), wl(e, t, n), It(e, t), Dl(e, t), at(), await D({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function kl() {
	Ol();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, kl) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", kl, { once: !0 }) : kl();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
