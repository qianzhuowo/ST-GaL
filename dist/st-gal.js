import { $ as e, B as t, G as n, H as r, I as i, J as a, K as o, L as s, Q as c, R as l, U as u, W as d, X as f, Y as p, Z as m, a as h, c as g, et as _, i as v, n as y, o as b, q as x, r as S, s as C, t as ee, z as te } from "./modules/settings.js";
import { T as w, et as T, m as E, p as D, rt as O, tt as k, v as ne } from "./modules/reactivity.esm-bundler.js";
import { o as re } from "./modules/nai.js";
import { _ as ie, c as ae, d as oe, h as se, o as ce, r as le, t as ue } from "./modules/store.js";
import { a as A, c as j, i as M, n as N, o as de, r as fe, t as pe } from "./modules/runtime-dom.esm-bundler.js";
import { C as me, E as P, S as F, T as he, _ as I, a as L, b as R, c as z, d as B, f as ge, g as _e, l as V, m as H, o as U, p as ve, r as W, s as G, v as ye, w as K, x as be, y as xe } from "./modules/runtime-core.esm-bundler.js";
import { n as Se, r as Ce, t as we } from "./modules/chat.js";
import { r as Te } from "./modules/directive-tags.js";
import { a as Ee, c as De, d as Oe, f as ke, h as Ae, i as je, l as Me, m as Ne, n as Pe, p as Fe, r as Ie, s as Le, t as Re, u as ze } from "./modules/service.js";
import { r as Be } from "./modules/character-hook.js";
import { t as Ve } from "./modules/events.js";
import { t as He } from "./modules/bgm-hook.js";
import { n as Ue, t as We } from "./modules/item-hook.js";
import { n as Ge, t as Ke } from "./modules/challenge-hook.js";
import { n as qe, t as Je } from "./modules/mahjong-hook.js";
import { t as Ye } from "./modules/live2d-hook.js";
import { t as Xe } from "./modules/stats-hook.js";
// src/host/context.ts
function Ze() {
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
var Qe = /* @__PURE__ */ new Map();
function q(e, t) {
	Qe.has(e) || Qe.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function J(e) {
	for (let t of Qe.values()) {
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
function $e() {
	q("hello", () => import("./modules/hello.js")), q("state", () => import("./modules/state.js")), q("gallery", () => import("./modules/gallery.js")), q("items", () => import("./modules/items.js")), q("bgm", () => import("./modules/bgm.js")), q("profile", () => import("./modules/profile.js")), q("stats", () => import("./modules/stats.js")), q("live2d", () => import("./modules/live2d.js")), q("challenge", () => import("./modules/challenge.js")), q("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var et = "stgal-wand-entry";
function tt(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(et)) return;
	let i = document.createElement("div");
	i.id = et, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), nt(t);
}
function nt(e) {
	let t = document.getElementById(et);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var rt = "igs-character-card", it = "igs-gen:", Y = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function at(e) {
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
function ot(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var st = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function ct(e, t) {
	let n = [];
	for (let r of Object.values(Y(e))) {
		let e = Y(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = Y(e.files), o = null;
		for (let n of st) {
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
				let t = ot(e[n]);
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
function lt(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${rt} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: at(n.library),
		images: ct(n.images, i),
		moodGroups: d(n.moodGroups),
		timeGroups: d(n.timeGroups),
		weatherGroups: d(n.weatherGroups),
		spriteLayouts: Y(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function ut(e) {
	return lt(re(e));
}
function dt(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function ft(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function pt(e, t, r, i) {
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
function mt(e, t, n, r, i = "") {
	let a = ft(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = pt(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = pt(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function ht(e, t, r) {
	let i = String(t ?? "").trim();
	if (!i || !e) return null;
	if (e[i] != null) return i;
	let a = n(i, r.length ? r : [{
		label: i,
		words: []
	}]);
	return a && e[a] != null ? a : null;
}
function gt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function _t(e, t, n) {
	let r = gt(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = ht(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = ht(r.weathers, n.weather, t.weatherGroups);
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
function vt(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function yt() {
	let e = E([]), t = E(0), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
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
			let t = await ae(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, r) {
		t.value;
		let a = dt(r);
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
			let e = ft(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t, n, r = "") {
		let i = a();
		for (let a of e.value) {
			let e = mt(a.library, i, t, n, r);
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
			let e = _t(r.library, n, t);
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
			let e = _t(r.library, n, t);
			if (!e.ref) continue;
			let i = dt(e.ref);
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
		} : s(i, it + n.slice(r + 1));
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
var bt = "ST-GaL", xt = 1, St = 0, Ct = 40, wt = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Tt(e) {
	return e.length > Ct ? `${e.slice(0, Ct).join("、")}等` : e.join("、");
}
function Et(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Tt(o)}）`), i.length && (s += `：表情 ${Tt(i)}`), a.length && (s += `；服装 ${Tt(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Tt(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Tt(n)}`), r.join("\n");
}
function Dt(e) {
	let t = Et(e);
	return t ? `${wt}\n${t}` : wt;
}
function Ot(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? Dt(n) : "";
	r.setExtensionPrompt(bt, i, xt, t.prompt.depth, !1, St);
}
// src/prompt/sync.ts
async function kt(e, t) {
	let n = [];
	for (let t of vt(e)) try {
		let e = await ae(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Ot(e, t, n);
}
function At(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void kt(e, t)), kt(e, t);
}
// src/stage/script.ts
var jt = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function Mt(e) {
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
function Nt(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function Pt(e, t) {
	let n = { ...jt }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Ft(n, r));
	}
	return n;
}
function Ft(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function It(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && Nt(t)) return n;
	}
	return -1;
}
function Lt(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && Nt(t)) return n;
	}
	return -1;
}
function Rt(e) {
	return Lt(e, e.length);
}
// src/stage/slots.ts
function zt(e, t) {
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
function Bt(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Vt(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Bt(n)) : n.index > t && a.push(Bt(n)) : n.floor === r - 1 && n.index < t && i.push(Bt(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: Pt(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function Ht(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function Ut(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function Wt(e) {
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
function Gt(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!Nt(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function Kt(e, t, n, r = -1, i = Gt(e)) {
	let a = e[t];
	if (!a || !Nt(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: Ht(Wt(a)),
		hash: c === void 0 ? "" : Ut(c)
	};
}
function qt(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function Jt(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function Yt(e, t, n, r = Gt(e)) {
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
	let o = r.get(a), s = o.map((t) => Ht(Wt(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && Ut(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var Xt = "stgal.reading:", Zt = "stgal_reading", Qt = "quick";
function $t() {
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
function en(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function tn(e) {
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
function nn(e) {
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
var rn = /^(https?:|\/|user\/|cg:|pack:)/;
function an(e) {
	let t = nn(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && rn.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var on = (e, t) => t.at - e.at;
function sn(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = an(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(on).slice(0, 10);
}
function cn(e) {
	let t = $t();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = nn(n.last), t.far = nn(n.far);
	let r = tn(n.read);
	t.read = en(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = an(n.quick);
	return t.quick = i ? {
		...i,
		key: Qt
	} : null, t.slots = sn(n.slots), t;
}
var ln = (e, t) => e ? t && t.at > e.at ? t : e : t, un = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, dn = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function fn(e, t) {
	let n = cn(e), r = cn(t), i = tn(n.read);
	for (let e of tn(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, dn(o.get(e.key), e));
	return {
		v: 1,
		last: ln(n.last, r.last),
		far: un(n.far, r.far),
		read: en(i),
		partial: a,
		quick: dn(n.quick, r.quick),
		slots: [...o.values()].sort(on).slice(0, 10)
	};
}
function pn(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = $t(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = en(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(Xt + s, JSON.stringify(n)), o.localWrites++;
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
		return an({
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
			if (g(), s = n, c = $t(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(Xt + s);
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
				c = fn(t, n), n && (u = JSON.stringify(cn(n)));
			}
			return l = tn(c.read), f++, p();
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
			let t = x(e, Qt, c.quick?.name ?? "");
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
// src/reading/turn-index.ts
function mn(e) {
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
var hn = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), gn = "stgal.index.group";
function _n(e) {
	return hn.some(([t]) => t === e) ? e : "place";
}
function vn(e = globalThis.localStorage) {
	try {
		return _n(e?.getItem(gn));
	} catch {
		return "place";
	}
}
function yn(e, t = globalThis.localStorage) {
	try {
		t?.setItem(gn, e);
	} catch {}
}
var bn = Object.freeze({
	chapter: 34,
	floor: 56
}), xn = (e) => String(e).padStart(2, "0");
function Sn(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${xn(t.getMonth() + 1)}-${xn(t.getDate())}`;
}
function Cn(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? Sn(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : Sn(n);
}
function wn(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function Tn(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? wn(e.day, n) : "" : t === "place" ? e.place : "";
}
function En(e, t, n = /* @__PURE__ */ new Set(), r = Sn(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = Tn(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function Dn(e, t = bn) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function On(e, t, n, r, i = 8) {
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
function kn(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function An(e, t, n, r = Sn(Date.now())) {
	let i = En(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function jn(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function Mn(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/ui/reader-store.ts
var Nn = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Pn(e) {
	return !e || !Nn.has(e.kind);
}
function Fn(e) {
	return pn({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => we(e),
			read: () => e.ctx().chatMetadata?.[Zt],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[Zt] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[Zt] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function In(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var Ln = "该存档对应另一个版本（swipe），重来功能后续提供", Rn = "已找回最接近的位置", zn = "10/10";
function Bn(e, t, n = Fn(e)) {
	let r = ne([]), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = (e) => i.get(e), s = E(-1), c = E(t.layout), l = E(!0), u = yt(), d = ne(/* @__PURE__ */ new Map()), f = E(0), p = E(0), m = E(null), h = E(0), g = !1, _ = null, v = L(() => s.value >= 0 ? r.value[s.value] ?? null : null), y = L(() => Gt(r.value)), b = L(() => Kt(r.value, s.value, o, -1, y.value)), x = L(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), C = (e) => {
		let t = b.value;
		return t ? Jt(y.value, t.floor, e, (e) => x.value.has(e)) : -1;
	}, ee = L(() => (b.value?.page ?? 0) <= 0), te = L(() => !b.value || b.value.page >= b.value.total - 1), w = L(() => C(-1) >= 0), T = L(() => C(1) >= 0);
	function D() {
		if (!g) return;
		let t = Kt(r.value, s.value, o, Ce(e), y.value);
		t && (n.note({
			...t,
			streaming: t.floor === Ce(e)
		}), p.value++);
	}
	function O() {
		g = !0;
	}
	let k = L(() => Pt(r.value, s.value)), re = L(() => It(r.value, s.value) < 0), ie = L(() => Lt(r.value, s.value) < 0), ae = L(() => r.value.slice(0, s.value + 1).filter((e) => e.event.kind !== "scene")), oe = L(() => {
		let e = [];
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return zt(e).slots;
	}), se = L(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || Be(n.character)
			});
		}
		return e;
	});
	function ce(e) {
		if (!e) return null;
		let t = se.value.get(e);
		return u.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let le = L(() => u.background(k.value).url);
	function ue(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: d.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function A(t) {
		let n = ue(t);
		if (!n) return null;
		f.value;
		let r = Re(e, n);
		return {
			target: n,
			url: r ? Pe(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Ie.get(Ee(n)) ?? null
		};
	}
	async function j(n) {
		let i = ue(n);
		if (i) try {
			await je(e, t, i, Vt(r.value, n.index));
		} finally {
			f.value++;
		}
	}
	function M(e) {
		e < 0 || e >= r.value.length || (O(), m.value = null, s.value = e, l.value = It(r.value, e) < 0, D());
	}
	function N() {
		let e = It(r.value, s.value);
		e >= 0 ? M(e) : (O(), l.value = !0);
	}
	function de() {
		let e = Lt(r.value, s.value);
		e >= 0 && M(e), l.value = !1;
	}
	function fe() {
		let e = C(-1);
		e >= 0 && M(qt(y.value, e, "first"));
	}
	function pe() {
		let e = C(1);
		e >= 0 && M(qt(y.value, e, "first"));
	}
	function me() {
		let e = b.value;
		e && M(qt(y.value, e.floor, "first"));
	}
	function P() {
		let e = b.value;
		e && M(qt(y.value, e.floor, "last"));
	}
	function F() {
		M(Rt(r.value)), l.value = !0;
	}
	function he() {
		let e = m.value;
		e && M(e.index);
	}
	function I() {
		m.value && (m.value = null, O(), D());
	}
	function R(n) {
		c.value = n, t.layout = n, S(e);
	}
	async function z() {
		await u.load(vt(e));
		let t = await Se(e), c = l.value ? null : Kt(r.value, s.value, o, Ce(e), y.value), m = we(e), v = m !== _;
		d.value = new Map(t.map((e) => [e.index, e.swipeId])), i = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), a = new Map(t.map((e) => [e.index, Cn(e.sendDate)])), f.value++;
		let b = Mt(t.filter((e) => !e.isSystem).map((e) => {
			let t = Te(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = u.canonicalName(e.character));
			return t;
		}));
		if (v) _ = m, g = !1, l.value = !0, n.open(m), p.value++, h.value++, r.value = b, s.value = Rt(b), B();
		else if (r.value = b, l.value || s.value >= b.length) s.value = Rt(b), D();
		else if (c) {
			let e = Yt(b, c, o, y.value);
			e.index >= 0 && (s.value = e.index);
		}
	}
	function B() {
		m.value = null;
		let e = n.last(), t = Yt(r.value, e, o, y.value), i = b.value?.floor ?? -1;
		t.index < 0 || i < 0 ? O() : t.floor >= i ? (s.value = t.index, l.value = It(r.value, t.index) < 0, O()) : m.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function ge() {
		n.flush();
	}
	let _e = E(null), V = 0;
	function H(e) {
		_e.value = {
			id: ++V,
			text: e
		};
	}
	let U = E("");
	function ve(e = "floors") {
		U.value = e;
	}
	function W() {
		U.value = "";
	}
	function G(e) {
		e < 0 || (W(), M(e));
	}
	function ye() {
		let t = v.value;
		if (!t) return "";
		for (let n = s.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = ue(i), o = a ? Re(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return u.backgroundRef(k.value);
	}
	function K() {
		let t = b.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === Ce(e) ? "" : t.hash,
			thumb: ye(),
			place: k.value.location,
			swipe: d.value.get(t.floor) ?? null
		} : null;
	}
	let be = L(() => (h.value, n.quick())), xe = L(() => (h.value, n.slots()));
	function De() {
		h.value++, p.value++;
	}
	function Oe() {
		let e = K(), t = e ? n.quickSave(e) : null;
		return De(), H(t?.ok ? `已快速存档：${In(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function ke(e) {
		let t = K();
		if (!t) return H("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return De(), r.ok ? H(e ? `已覆盖：${r.slot.name || In(r.slot)}` : `已存档：${In(r.slot)}`) : H(r.reason === "full" ? `档位已满（${zn}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function Ae(e, t) {
		let r = n.renameSlot(e, t);
		return De(), r;
	}
	function Me(e) {
		let t = n.removeSlot(e);
		return De(), t && H("已删除存档"), t;
	}
	function Ne(e) {
		if (!e) return H("还没有快速存档"), !1;
		let t = Yt(r.value, e, o, y.value);
		if (t.index < 0) return H("当前聊天没有可演出的内容"), !1;
		G(t.index);
		let n = [];
		t.reason !== "exact" && n.push(Rn);
		let i = d.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(Ln), n.length && H(n.join("；")), !0;
	}
	function Fe() {
		return Ne(n.quick());
	}
	function Le(e) {
		return e ? e.startsWith("cg:") ? Pe(e.slice(3)) : u.imageUrl(e).url : null;
	}
	let ze = L(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: a.get(i.floor) ?? ""
		}));
		return e;
	}), Ve = null, He = /* @__PURE__ */ new Map();
	function Ue(e) {
		Ve !== r.value && (He.clear(), Ve = r.value);
		let t = He.get(e);
		if (t) return t;
		let n = y.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = mn(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return He.set(e, s), s;
	}
	function We(e) {
		return (y.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...mn(n)
			};
		});
	}
	function Ge(e) {
		return p.value, n.floorState(e);
	}
	function Ke(e) {
		p.value;
		let t = (y.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let qe = L(() => (p.value, jn(ze.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function Je(e, t = 0) {
		let n = y.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function Ye(e) {
		let t = ze.value, i = -1;
		if (e === "resume") i = m.value?.index ?? Yt(r.value, n.last(), o, y.value).index;
		else if (e === "first") i = t.length ? Je(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? Je(t[t.length - 1].floor) : -1;
		else {
			let e = qe.value;
			e != null && (i = Je(e, Ke(e)));
		}
		return i < 0 ? !1 : (G(i), !0);
	}
	function Xe(e) {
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
		scene: k,
		slots: oe,
		visibleHistory: ae,
		atEnd: re,
		atStart: ie,
		position: b,
		atFloorStart: ee,
		atFloorEnd: te,
		hasPrevTurn: w,
		hasNextTurn: T,
		assets: u,
		looks: se,
		spriteUrl: ce,
		backgroundUrl: le,
		cgView: A,
		generateCgAt: j,
		go: M,
		next: N,
		prev: de,
		prevTurn: fe,
		nextTurn: pe,
		firstPage: me,
		lastPage: P,
		jumpToEnd: F,
		setLayout: R,
		refresh: z,
		progress: n,
		readVersion: p,
		resumeOffer: m,
		acceptResume: he,
		dismissResume: I,
		flushProgress: ge,
		isStepRead: Xe,
		notice: _e,
		notify: H,
		indexTab: U,
		openIndex: ve,
		closeIndex: W,
		jumpTo: G,
		quickSlot: be,
		saveSlots: xe,
		saveInput: K,
		indexFloors: ze,
		floorSummary: Ue,
		recallLines: We,
		floorState: Ge,
		farUnreadFloor: qe,
		floorStart: Je,
		indexJump: Ye,
		pagesByFloor: y,
		quickSave: Oe,
		quickLoad: Fe,
		saveToSlot: ke,
		renameSlot: Ae,
		removeSlot: Me,
		loadSlot: Ne,
		thumbUrl: Le
	};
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
}), Vn = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>"
}), Z = (e) => () => e, Q = (e) => () => e, Hn = [
	{
		id: "first-turn",
		title: Z("目录（续读、跳到某楼、回想、存档）"),
		icon: Q(X.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: Z("上一轮"),
		icon: Q(X.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: Z("第一页"),
		icon: Q(X.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: Z("上一页"),
		icon: Q(X.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: Z("下一页"),
		icon: Q(X.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ store: e }) => e.next()
	},
	{
		id: "last-page",
		title: Z("最后一页"),
		icon: Q(X.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: Z("下一轮"),
		icon: Q(X.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "quick-save",
		title: Z("快速存档"),
		icon: Q(X.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: Q(X.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: Z("CG 图库"),
		icon: Q(Vn.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? Vn.hideOn : X.hide,
		available: ({ hasDialog: e }) => e.value,
		pressed: ({ dialogHidden: e }) => e.value,
		run: ({ dialogHidden: e }) => {
			e.value = !e.value;
		}
	},
	{
		id: "layout",
		kind: "layout",
		title: Z("演出布局"),
		icon: Z("")
	},
	{
		id: "skin",
		kind: "skin",
		title: Z("对话框皮肤"),
		icon: Q(Vn.skin)
	},
	{
		id: "profile",
		title: Z("人物资料"),
		icon: Q(Vn.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	}
];
for (let e of Hn) if (!v.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var Un = new Map(Hn.map((e) => [e.id, e]));
function Wn(e, t) {
	let n = Un.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Gn = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Kn(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function qn(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Kn(n)}</option>`;
	return t(o, "跟随皮肤") + f.map((e) => t(e.key, e.label)).join("");
}
function Jn(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${m.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Kn(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Kn(c(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${qn(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${qn(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Kn(t.customCss)}</textarea>
        </details>
    `;
}
function Yn(e, t, n) {
	t.theme = p({
		...t.theme,
		...n
	}), a(t.theme), S(e);
}
function Xn(e, t, n) {
	let r = (e) => Yn(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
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
var Zn = [
	"id",
	"aria-label",
	"data-act"
], Qn = [
	"title",
	"aria-pressed",
	"data-stgal-layout",
	"onClick"
], $n = [
	"id",
	"title",
	"data-act"
], er = ["innerHTML"], tr = ["aria-label", "value"], nr = ["value", "title"], rr = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], ir = /* @__PURE__ */ H({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = L(() => Un.get(t.id)), r = L(() => n.value.title(t.ctx)), i = L(() => n.value.pressed?.(t.ctx)), a = L(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			Yn(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (R(), V("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: T(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(R(), V(W, null, F(o, (t) => U("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, O(t.label), 9, Qn)), 64))], 10, Zn)) : n.value.kind === "skin" ? (R(), V("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: T(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [U("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, er), U("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: w(x),
			onChange: s,
			onKeydown: c[0] ||= j(() => {}, ["stop"])
		}, [(R(!0), V(W, null, F(w(m), (e) => (R(), V("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, O(e.name), 9, nr))), 128))], 40, tr)], 10, $n)) : (R(), V("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: T(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, rr));
	}
}), ar = ["data-stgal-cg-slot", "data-stgal-cg-state"], or = ["src", "title"], sr = {
	key: 1,
	class: "stgal-cg-status"
}, cr = /* @__PURE__ */ H({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = E(""), r = L(() => t.store.cgView(t.step)), i = L(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = L(() => {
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
		return (t, n) => (R(), V("div", {
			class: T(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (R(), V("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, or)) : z("", !0), i.value === "done" ? e.variant === "stage" ? (R(), V("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: j(o, ["stop"])
		}, "↻")) : z("", !0) : (R(), V("div", sr, [U("span", null, O(a.value), 1), i.value === "empty" || i.value === "error" ? (R(), V("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: j(o, ["stop"])
		}, O(i.value === "error" ? "重试" : "生成插图"), 1)) : z("", !0)]))], 10, ar));
	}
}), lr = ["data-stgal-item"], ur = { class: "stgal-item-icon" }, dr = ["src"], fr = { key: 1 }, pr = { class: "stgal-item-info" }, mr = { class: "stgal-item-title" }, hr = { key: 0 }, gr = {
	key: 0,
	class: "stgal-item-note"
}, _r = ["disabled"], vr = {
	key: 2,
	class: "stgal-item-error"
}, yr = /* @__PURE__ */ H({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = E(!1), r = E(""), i = L(() => (Ue.value, We.value?.url(t.item.name) ?? null)), a = L(() => !!We.value && !Ue.value[t.item.name]);
		async function o() {
			if (We.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await We.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (R(), V("div", {
			class: T(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [U("div", ur, [i.value ? (R(), V("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, dr)) : (R(), V("span", fr, "🎁"))]), U("div", pr, [
			U("div", mr, [
				s[0] ||= B("获得 ", -1),
				U("b", null, O(e.item.name), 1),
				s[1] ||= B(),
				e.item.count > 1 ? (R(), V("span", hr, "×" + O(e.item.count), 1)) : z("", !0)
			]),
			e.item.note ? (R(), V("div", gr, O(e.item.note), 1)) : z("", !0),
			a.value ? (R(), V("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: j(o, ["stop"])
			}, O(n.value ? "正在画…" : "画物品图"), 9, _r)) : z("", !0),
			r.value ? (R(), V("div", vr, "出图失败：" + O(r.value), 1)) : z("", !0)
		])], 10, lr));
	}
}), br = ["data-stgal-challenge", "data-phase"], xr = { class: "stgal-challenge-info" }, Sr = { class: "stgal-challenge-title" }, Cr = { class: "stgal-challenge-meta" }, wr = { key: 0 }, Tr = { key: 1 }, Er = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Dr = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Or = {
	key: 2,
	class: "stgal-challenge-outcome"
}, kr = /* @__PURE__ */ H({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = L(() => (Ge.value, Ke.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = L(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Ke.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (R(), V("div", {
			class: T(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= U("div", { class: "stgal-challenge-icon" }, "⚔", -1), U("div", xr, [
			U("div", Sr, [r[0] ||= B("挑战 ", -1), U("b", null, O(e.challenge.event), 1)]),
			U("div", Cr, [e.challenge.domain ? (R(), V("span", wr, O(e.challenge.domain), 1)) : z("", !0), e.challenge.difficulty ? (R(), V("span", Tr, "难度：" + O(e.challenge.difficulty), 1)) : z("", !0)]),
			n.value?.phase === "settled" ? (R(), V("div", Er, "结果：" + O(n.value.outcome), 1)) : n.value?.phase === "pending" ? (R(), V("div", Dr, "已打完（" + O(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (R(), V("div", Or, "扩展更新后这局无法继续，只能重打")) : z("", !0),
			i.value ? (R(), V("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: j(a, ["stop"])
			}, O(i.value), 1)) : z("", !0)
		])], 10, br));
	}
}), Ar = ["data-phase"], jr = { class: "stgal-challenge-info" }, Mr = { class: "stgal-challenge-meta" }, Nr = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Pr = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Fr = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Ir = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Lr = /* @__PURE__ */ H({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = L(() => (qe.value, Je.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = L(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = L(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Je.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (R(), V("div", {
			class: T(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= U("div", { class: "stgal-challenge-icon" }, "🀄", -1), U("div", jr, [
			r[0] ||= U("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			U("div", Mr, [U("span", null, "对手：" + O(a.value), 1)]),
			n.value?.phase === "settled" ? (R(), V("div", Nr, "结果：" + O(n.value.note), 1)) : n.value?.phase === "pending" ? (R(), V("div", Pr, "已打完（" + O(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (R(), V("div", Fr, O(n.value.note), 1)) : n.value?.phase === "stale" ? (R(), V("div", Ir, "扩展更新后这局无法继续，只能重开")) : z("", !0),
			i.value ? (R(), V("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: j(o, ["stop"])
			}, O(i.value), 1)) : z("", !0)
		])], 10, Ar));
	}
});
// src/modules/live2d/frame.ts
function Rr(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + zr.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function zr(e) {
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
var Br = ["srcdoc", "data-stgal-live2d-ready"], Vr = 45e3, Hr = /* @__PURE__ */ H({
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
		let n = e, r = t, i = E(null), a = E(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = Rr(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return xe(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Vr), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), K(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), ye(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (R(), V("iframe", {
			ref_key: "frame",
			ref: i,
			class: T(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: w(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, Br));
	}
});
// src/skins/slice-scale.ts
function Ur(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Wr(e) {
	let t = () => Ur(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var Gr = {
	key: 1,
	class: "stgal-adv-scene"
}, Kr = { class: "stgal-adv-cast" }, qr = ["data-stgal-actor"], Jr = ["src", "alt"], Yr = { key: 2 }, Xr = {
	key: 6,
	class: "igs-dialog-layer"
}, Zr = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Qr = {
	key: 0,
	class: "igs-speaker"
}, $r = ["data-igs-wait"], ei = ["data-igs-align"], ti = /* @__PURE__ */ H({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = _e(Gn), r = n.ctx.dialogHidden, i = L(() => n.placement.value.dialog), a = L(() => n.align.value === "auto" ? void 0 : n.align.value);
		function o() {
			r.value ? r.value = !1 : t.store.next();
		}
		let s = L(() => t.store.current.value), c = L(() => t.store.slots.value), l = L(() => t.store.scene.value), u = L(() => {
			let e = s.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), d = L(() => {
			let e = s.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}), f = L(() => x.value), p = E(null);
		K([p, f], ([e], t, n) => {
			e && n(Wr(e).stop);
		}, { flush: "post" });
		let m = L(() => {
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
		let g = E(/* @__PURE__ */ new Set()), _ = E(null), v = L(() => {
			let e = s.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (_.value = e.character), _.value;
		});
		function y(e) {
			let n = Ye.value;
			if (!n || !e || e !== v.value || g.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function b(e, t) {
			g.value = /* @__PURE__ */ new Set([...g.value, e]), Ye.value?.markFailed(e, t);
		}
		return (t, l) => (R(), V("div", {
			class: "stgal-adv",
			onClick: o
		}, [
			e.store.backgroundUrl.value ? (R(), V("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: k({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : z("", !0),
			h() ? (R(), V("div", Gr, O(h()), 1)) : z("", !0),
			U("div", Kr, [(R(), V(W, null, F(["left", "right"], (t) => (R(), V(W, { key: t }, [c.value[t] ? (R(), V("div", {
				key: 0,
				class: T(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": m.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(c.value[t])
				}]]),
				"data-stgal-actor": c.value[t]
			}, [y(c.value[t]) ? (R(), G(Hr, {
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
			])) : e.store.spriteUrl(c.value[t]) ? (R(), V("img", {
				key: 1,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(c.value[t]),
				alt: c.value[t],
				draggable: "false"
			}, null, 8, Jr)) : (R(), V("span", Yr, O(c.value[t]), 1))], 10, qr)) : z("", !0)], 64))), 64))]),
			s.value?.event.kind === "image" ? (R(), G(cr, {
				key: 2,
				store: e.store,
				step: s.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : s.value?.event.kind === "item" ? (R(), G(yr, {
				key: s.value.index,
				item: s.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : s.value?.event.kind === "challenge" ? (R(), G(kr, {
				key: s.value.index,
				challenge: s.value.event,
				floor: s.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : s.value?.event.kind === "mahjong" ? (R(), G(Lr, {
				key: s.value.index,
				mahjong: s.value.event,
				floor: s.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : z("", !0),
			w(Pn)(s.value?.event) && !w(r) ? (R(), V("div", Xr, [l[2] ||= U("div", { class: "igs-dialog-gradient-veil" }, null, -1), U("div", {
				ref_key: "dialogEl",
				ref: p,
				class: "igs-dialog",
				"data-igs-dialog-skin": f.value,
				"data-igs-has-speaker": u.value ? "1" : void 0,
				"data-igs-kind": s.value?.event.kind === "say" || s.value?.event.kind === "thought" || s.value?.event.kind === "narration" ? s.value.event.kind : void 0
			}, [
				u.value ? (R(), V("div", Qr, O(u.value), 1)) : z("", !0),
				U("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : ""
				}, O(d.value), 9, $r),
				l[1] ||= U("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (R(), V("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: l[0] ||= j(() => {}, ["stop"])
				}, [(R(!0), V(W, null, F(i.value, (e) => (R(), G(ir, {
					id: e.id,
					key: e.id,
					ctx: w(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, ei)) : z("", !0)
			], 8, Zr)])) : z("", !0)
		]));
	}
}), ni = { class: "stgal-nvl-side stgal-nvl-side-left" }, ri = ["data-stgal-actor"], ii = ["src", "alt"], ai = { key: 1 }, oi = {
	key: 0,
	class: "stgal-nvl-name"
}, si = {
	key: 5,
	class: "stgal-nvl-text"
}, ci = { class: "stgal-nvl-side stgal-nvl-side-right" }, li = ["data-stgal-actor"], ui = ["src", "alt"], di = { key: 1 }, fi = /* @__PURE__ */ H({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.slots.value), r = L(() => t.store.visibleHistory.value), i = L(() => t.store.current.value), a = L(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = E(null);
		K(() => t.store.cursor.value, async () => {
			await I(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (R(), V("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (R(), V("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: k({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : z("", !0),
			U("div", ni, [n.value.left ? (R(), V("div", {
				key: 0,
				class: T(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (R(), V("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, ii)) : (R(), V("span", ai, O(n.value.left), 1))], 10, ri)) : z("", !0)]),
			U("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(R(!0), V(W, null, F(r.value, (t) => (R(), V("div", {
				key: t.index,
				class: T(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (R(), V("span", oi, O(s(t)), 1)) : z("", !0), t.event.kind === "image" ? (R(), G(cr, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (R(), G(yr, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (R(), G(kr, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (R(), G(Lr, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (R(), V("span", si, O(c(t)), 1))], 2))), 128))], 512),
			U("div", ci, [n.value.right ? (R(), V("div", {
				key: 0,
				class: T(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (R(), V("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, ui)) : (R(), V("span", di, O(n.value.right), 1))], 10, li)) : z("", !0)])
		]));
	}
}), pi = { class: "stgal-log" }, mi = ["data-read", "onClick"], hi = {
	key: 0,
	class: "stgal-log-name"
}, gi = {
	key: 5,
	class: "stgal-log-text"
}, _i = /* @__PURE__ */ H({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.steps.value.filter(Nt));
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
		return (t, o) => (R(), V("div", pi, [(R(!0), V(W, null, F(n.value, (t) => (R(), V("div", {
			key: t.index,
			class: T(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration",
				"stgal-log-entry-unread": !e.store.isStepRead(t)
			}]),
			"data-read": e.store.isStepRead(t) ? "1" : "0",
			onClick: (e) => a(t.index)
		}, [r(t) ? (R(), V("span", hi, O(r(t)), 1)) : z("", !0), t.event.kind === "image" ? (R(), G(cr, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (R(), G(yr, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (R(), G(kr, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (R(), G(Lr, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (R(), V("span", gi, O(i(t)), 1))], 10, mi))), 128))]));
	}
}), vi = { class: "stgal-resume-label" }, yi = 8e3, bi = /* @__PURE__ */ H({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.resumeOffer.value), r = E(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = L(() => t.store.indexTab.value ? null : n.value);
		return K(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), yi), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), ye(a), (t, n) => (R(), G(pe, { name: "stgal-resume" }, {
			default: he(() => [s.value ? (R(), V("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= j(() => {}, ["stop"])
			}, [
				U("span", vi, [
					n[3] ||= B("上次读到", -1),
					U("b", null, "第 " + O(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (R(), V(W, { key: 0 }, [B(" · 第 " + O(s.value.page + 1) + " 页", 1)], 64)) : z("", !0)
				]),
				U("button", {
					type: "button",
					class: "stgal-resume-btn stgal-resume-go",
					"data-stgal-resume": "continue",
					onClick: n[0] ||= (t) => e.store.acceptResume()
				}, "继续"),
				U("button", {
					type: "button",
					class: "stgal-resume-btn",
					"data-stgal-resume": "latest",
					onClick: n[1] ||= (t) => e.store.jumpToEnd()
				}, "从最新开始")
			], 512)) : z("", !0)]),
			_: 1
		}));
	}
}), xi = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, Si = /* @__PURE__ */ H({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = E(""), i = null;
		return K(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), ye(() => {
			i && clearTimeout(i);
		}), (e, t) => (R(), G(pe, { name: "stgal-notice" }, {
			default: he(() => [r.value ? (R(), V("div", xi, O(r.value), 1)) : z("", !0)]),
			_: 1
		}));
	}
}), Ci = ["data-drawer"], wi = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, Ti = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, Ei = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, Di = ["disabled"], Oi = ["disabled"], ki = ["disabled", "title"], Ai = ["disabled"], ji = { class: "stgal-floors-tools" }, Mi = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Ni = ["value"], Pi = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, Fi = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Ii = { class: "stgal-floors-chapter-name" }, Li = { "aria-hidden": "true" }, Ri = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], zi = { class: "stgal-floors-no" }, Bi = { class: "stgal-floors-copy" }, Vi = { class: "stgal-floors-who" }, Hi = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, Ui = {
	key: 1,
	class: "stgal-floors-mark"
}, Wi = { class: "stgal-floors-text" }, Gi = ["aria-label"], Ki = {
	key: 2,
	class: "stgal-floors-empty"
}, qi = ["data-stgal-recall-floor"], Ji = { class: "stgal-floors-head" }, Yi = ["aria-expanded"], Xi = { class: "stgal-floors-meta" }, Zi = { key: 0 }, Qi = { key: 1 }, $i = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], ea = {
	key: 0,
	class: "stgal-recall-name"
}, ta = { class: "stgal-recall-text" }, na = {
	key: 1,
	class: "stgal-floors-empty"
}, ra = { class: "stgal-floors-nav" }, ia = ["disabled"], aa = ["disabled"], oa = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, sa = 28, ca = /* @__PURE__ */ H({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = Sn(Date.now()), i = E(vn());
		K(i, (e) => yn(e));
		let a = E(/* @__PURE__ */ new Set()), o = L(() => n.indexFloors.value), s = L(() => new Map(o.value.map((e) => [e.floor, e]))), c = L(() => En(o.value, i.value, a.value, r)), l = L(() => Dn(c.value)), u = L(() => n.position.value?.floor ?? -1), d = L(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = E(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = E(""), m = L(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = L(() => {
			let e = [], t = d.value;
			e.push(t >= 0 ? `上次 第 ${t} 楼` : "还没有阅读记录"), n.readVersion.value;
			let r = n.progress.far();
			r && e.push(`最远 第 ${r.floor} 楼`);
			let i = o.value[o.value.length - 1];
			return i && e.push(`最新 第 ${i.floor} 楼`), e.join(" · ");
		}), g = E(null), _ = E(0), v = E(400), y = 0;
		function b() {
			y ||= requestAnimationFrame(() => {
				y = 0, _.value = g.value?.scrollTop ?? 0;
			});
		}
		let x = L(() => On(l.value.offsets, l.value.total, _.value, v.value)), S = L(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		xe(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), I(() => ee(f.value));
		}), ye(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function ee(e) {
			let t = g.value, n = kn(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - bn.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		K(i, () => void I(() => ee(f.value)));
		function te(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let D = E(t.narrow);
		K(() => t.narrow, (e) => {
			D.value = e;
		});
		function ne(e) {
			D.value = e, e && I(() => ee(f.value));
		}
		let re = null;
		function ie(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			re = D.value || n.clientX - r <= sa ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function ae(e) {
			if (!re) return;
			let t = e.changedTouches[0], n = re;
			if (re = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !D.value ? ne(!0) : r < 0 && D.value && ne(!1));
		}
		function oe(e) {
			f.value = e, p.value = "", t.narrow && (D.value = !1);
		}
		let se = E("");
		function ce() {
			let e = String(se.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = Mn(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = An(o.value, i.value, s.floor, r);
			c && a.value.has(c) && te(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, I(() => ee(s.floor));
		}
		let le = L(() => n.farUnreadFloor.value), ue = L(() => d.value >= 0), N = L(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), de = L(() => n.position.value?.floor === f.value ? n.position.value.page : -1), fe = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function pe(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function me(e) {
			let t = N.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, I(() => ee(n.floor)));
		}
		let he = E(null);
		return K(f, () => void I(() => {
			let e = he.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (R(), V("div", {
			class: T(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && D.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? D.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ie,
			onTouchendPassive: ae
		}, [
			U("aside", wi, [
				U("p", Ti, O(h.value), 1),
				U("div", Ei, [
					U("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !ue.value,
						onClick: _[0] ||= (e) => w(n).indexJump("resume")
					}, "续读", 8, Di),
					U("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => w(n).indexJump("first")
					}, "第一楼", 8, Oi),
					U("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: le.value == null,
						title: le.value == null ? "没有未读的楼" : `第 ${le.value} 楼`,
						onClick: _[2] ||= (e) => w(n).indexJump("unread")
					}, "最远未读", 8, ki),
					U("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => w(n).indexJump("latest")
					}, "最新", 8, Ai)
				]),
				U("div", ji, [U("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: j(ce, ["prevent"])
				}, [_[12] ||= U("svg", {
					viewBox: "0 0 24 24",
					width: "15",
					height: "15",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"aria-hidden": "true"
				}, [U("circle", {
					cx: "11",
					cy: "11",
					r: "7"
				}), U("path", { d: "m20 20-3.5-3.5" })], -1), P(U("input", {
					"onUpdate:modelValue": _[4] ||= (e) => se.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[A, se.value]])], 32), U("label", Mi, [_[13] ||= U("span", { class: "stgal-sr" }, "楼层分组", -1), P(U("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(R(!0), V(W, null, F(w(hn), ([e, t]) => (R(), V("option", {
					key: e,
					value: e
				}, O(t), 9, Ni))), 128))], 512), [[M, i.value]])])]),
				p.value ? (R(), V("p", Pi, O(p.value), 1)) : z("", !0),
				c.value.length ? (R(), V("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [U("div", {
					class: "stgal-floors-inner",
					style: k({ height: `${l.value.total}px` })
				}, [(R(!0), V(W, null, F(S.value, (e) => (R(), V(W, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (R(), V("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: k({
						top: `${e.top}px`,
						height: `${w(bn).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => te(e.row.key)
				}, [
					U("span", Ii, O(e.row.name), 1),
					U("small", null, O(e.row.count) + " 楼", 1),
					U("i", Li, O(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, Fi)) : (R(), V("button", {
					key: 1,
					type: "button",
					class: T(["stgal-floors-row stgal-floors-floor", [`is-${w(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: k({
						top: `${e.top}px`,
						height: `${w(bn).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": w(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => oe(e.row.floor)
				}, [
					U("span", zi, O(e.row.floor), 1),
					U("span", Bi, [U("span", Vi, [U("b", null, O(w(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (R(), V("small", Hi, "当前")) : e.row.floor === d.value ? (R(), V("small", Ui, "书签")) : z("", !0)]), U("span", Wi, O(w(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					w(n).floorState(e.row.floor) === "read" ? z("", !0) : (R(), V("i", {
						key: 0,
						class: T(["stgal-floors-dot", `is-${w(n).floorState(e.row.floor)}`]),
						"aria-label": fe[w(n).floorState(e.row.floor)]
					}, null, 10, Gi))
				], 14, Ri))], 64))), 128))], 4)], 544)) : (R(), V("p", Ki, "没有可读的楼层"))
			]),
			e.narrow ? (R(), V("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => ne(!1)
			})) : z("", !0),
			N.value ? (R(), V("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": N.value.floor
			}, [
				U("header", Ji, [
					e.narrow ? (R(), V("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": D.value,
						onClick: _[7] ||= (e) => ne(!D.value)
					}, [..._[14] ||= [U("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [U("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), B("楼层 ", -1)]], 8, Yi)) : z("", !0),
					U("p", Xi, [
						U("span", null, "第 " + O(N.value.floor) + " 楼", 1),
						N.value.place ? (R(), V("span", Zi, O(N.value.place), 1)) : z("", !0),
						N.value.day ? (R(), V("span", Qi, O(w(wn)(N.value.day, w(r))), 1)) : z("", !0),
						U("span", { class: T(`is-${N.value.state}`) }, O(fe[N.value.state]), 3)
					]),
					U("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => w(n).jumpTo(w(n).floorStart(N.value.floor))
					}, "阅读")
				]),
				N.value.lines.length ? (R(), V("ol", {
					key: 0,
					ref_key: "recallEl",
					ref: he,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(R(!0), V(W, null, F(N.value.lines, (e) => (R(), V("li", { key: e.index }, [U("button", {
					type: "button",
					class: T(["stgal-recall-line", {
						"is-unread": !pe(N.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === de.value ? "true" : void 0,
					onClick: (t) => w(n).jumpTo(e.index)
				}, [e.label ? (R(), V("b", ea, O(e.label), 1)) : z("", !0), U("span", ta, O(e.text), 1)], 10, $i)]))), 128))], 512)) : (R(), V("p", na, "这楼没有可读的文字")),
				U("footer", ra, [
					U("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: N.value.pos <= 0,
						onClick: _[9] ||= (e) => me(-1)
					}, "← 上一楼", 8, ia),
					U("span", null, O(N.value.pos + 1) + " / " + O(o.value.length), 1),
					U("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: N.value.pos >= o.value.length - 1,
						onClick: _[10] ||= (e) => me(1)
					}, "下一楼 →", 8, aa)
				])
			], 8, qi)) : (R(), V("div", oa, [
				e.narrow ? (R(), V("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[11] ||= (e) => ne(!0)
				}, "楼层")) : z("", !0),
				_[15] ||= U("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				U("h3", null, O(m.value) + " / " + O(o.value.length) + " 楼", 1),
				_[16] ||= U("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, Ci));
	}
}), la = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, ua = { class: "stgal-saves-side" }, da = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, fa = ["disabled"], pa = ["disabled", "title"], ma = { "data-stgal-save-count": "" }, ha = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, ga = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], _a = ["src"], va = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, ya = { class: "stgal-saves-copy" }, ba = {
	key: 0,
	class: "stgal-saves-tag"
}, xa = {
	key: 1,
	class: "stgal-saves-empty"
}, Sa = ["data-stgal-detail"], Ca = { class: "stgal-saves-hero" }, wa = ["src"], Ta = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, Ea = { class: "stgal-saves-meta" }, Da = { key: 0 }, Oa = {
	key: 1,
	class: "stgal-saves-title"
}, ka = {
	key: 2,
	class: "stgal-saves-head"
}, Aa = {
	key: 3,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, ja = {
	key: 4,
	class: "stgal-saves-actions"
}, Ma = ["disabled"], Na = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, Pa = /* @__PURE__ */ H({
	__name: "SaveSlotsPane",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => {
			let e = t.store.quickSlot.value;
			return [...e ? [{
				...e,
				isQuick: !0
			}] : [], ...t.store.saveSlots.value.map((e) => ({
				...e,
				isQuick: !1
			}))];
		}), r = L(() => t.store.saveSlots.value.length), i = L(() => r.value >= 10), a = L(() => !!t.store.position.value), o = E(""), s = L(() => n.value.find((e) => e.key === o.value) ?? null);
		K(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = E(""), l = E(!1), u = E(""), d = E(null);
		K(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : In(e);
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
			t.store.quickSave() && (o.value = Qt);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await I(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === In(e) ? "" : u.value), !1);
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
		return (t, p) => (R(), V("div", la, [U("aside", ua, [U("div", da, [U("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, fa), U("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[9] ||= B(" 存到新档位", -1), U("small", ma, O(r.value) + "/" + O(w(10)), 1)], 8, pa)]), n.value.length ? (R(), V("ol", ha, [(R(!0), V(W, null, F(n.value, (t) => (R(), V("li", { key: t.key }, [U("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (R(), V("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, _a)) : (R(), V("span", va)), U("span", ya, [U("strong", null, [t.isQuick ? (R(), V("i", ba, "快速")) : z("", !0), B(O(f(t)), 1)]), U("small", null, O(w(In)(t)) + " · " + O(m(t.at)), 1)])], 8, ga)]))), 128))])) : (R(), V("p", xa, "还没有存档"))]), s.value ? (R(), V("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			U("div", Ca, [e.store.thumbUrl(s.value.thumb) ? (R(), V("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, wa)) : (R(), V("span", Ta))]),
			U("p", Ea, [
				U("span", null, O(w(In)(s.value)), 1),
				s.value.place ? (R(), V("span", Da, O(s.value.place), 1)) : z("", !0),
				U("span", null, O(m(s.value.at)), 1)
			]),
			l.value ? P((R(), V("input", {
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
			}, null, 544)), [[A, u.value]]) : (R(), V("h3", Oa, O(f(s.value)), 1)),
			s.value.head ? (R(), V("p", ka, O(s.value.head), 1)) : z("", !0),
			c.value ? (R(), V("div", Aa, [
				U("span", null, O(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				U("button", {
					type: "button",
					class: T(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[3] ||= (e) => S(s.value)
				}, O(c.value === "delete" ? "删除" : "覆盖"), 3),
				U("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[4] ||= (e) => c.value = ""
				}, "取消")
			])) : (R(), V("div", ja, [
				U("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-primary",
					"data-stgal-act": "read",
					onClick: p[5] ||= (e) => v(s.value)
				}, "阅读"),
				U("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rename",
					onClick: p[6] ||= (e) => y(s.value)
				}, "改名"),
				U("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "overwrite",
					disabled: !a.value,
					onClick: p[7] ||= (e) => c.value = "overwrite"
				}, "覆盖", 8, Ma),
				U("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[8] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, Sa)) : (R(), V("div", Na, [p[10] ||= U("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), U("p", null, O(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Fa = ["data-tab"], Ia = { class: "stgal-ix-bar" }, La = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, Ra = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], za = 640, Ba = /* @__PURE__ */ H({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = E(null), n = E(typeof window < "u" && window.innerWidth <= za), r = null;
		xe(() => {
			if (I(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= za);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), ye(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (R(), V("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= j((t) => e.store.closeIndex(), ["self"]), a[2] ||= j(() => {}, ["stop"])]
		}, [U("section", {
			ref_key: "el",
			ref: t,
			class: T(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [U("header", Ia, [
			a[3] ||= U("b", { class: "stgal-ix-title" }, "目录", -1),
			U("div", La, [(R(), V(W, null, F(i, ([t, n]) => U("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, O(n), 9, Ra)), 64))]),
			U("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (R(), G(ca, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (R(), G(Pa, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, Fa));
	}
}), Va = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, Ha = ["data-igs-dialog-skin", "data-igs-dread"], Ua = { class: "stgal-stage-bar" }, Wa = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Ga = { id: "igs-bar-btns" }, Ka = { id: "igs-bar-pinned" }, qa = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], Ja = ["innerHTML"], Ya = { class: "stgal-stage-body" }, Xa = {
	key: 2,
	class: "stgal-empty"
}, Za = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Qa = ["data-igs-dialog-skin"], $a = /* @__PURE__ */ H({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Bn(n.host, n.settings), a = ve(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = L(() => [i.slots.value.left, i.slots.value.right]);
		K([
			i.steps,
			i.cursor,
			He
		], () => He.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let l = L(() => c(x.value)), u = E(null);
		K([u, () => l.value.id], ([e], t, n) => {
			e && n(_(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = L(() => l.value.dread === void 0 ? void 0 : String(l.value.dread)), f = E(b());
		K(f, (e) => g(e));
		let p = E(!1), m = L(() => i.layout.value === "adv");
		K(() => i.layout.value, () => {
			p.value = !1;
		});
		let v = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: p,
			hasDialog: m
		}, y = L(() => C({
			settings: n.settings.toolbar,
			available: (e) => Wn(e, v),
			dialogShown: m.value && !p.value && Pn(i.current.value?.event)
		}));
		be(Gn, {
			ctx: v,
			placement: y,
			align: L(() => n.settings.toolbar.dialogBarAlign)
		});
		let S = E(null);
		function ee() {
			let e = u.value, t = S.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = h(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		K([u, () => l.value.id], () => void I(ee), { flush: "post" });
		let te = L(() => {
			switch (i.layout.value) {
				case "nvl": return fi;
				case "log": return _i;
				default: return ti;
			}
		});
		function D(e) {
			document.querySelector(".stgal-gallery-overlay") || (i.indexTab.value ? e.key === "Escape" && (e.preventDefault(), i.closeIndex()) : e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), p.value ? p.value = !1 : i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd()));
		}
		let O = null;
		function k() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		return xe(() => {
			i.refresh(), O = Ve(n.host, () => void i.refresh()), document.addEventListener("keydown", D), document.addEventListener("visibilitychange", k), window.addEventListener("pagehide", i.flushProgress);
		}), ye(() => {
			i.flushProgress(), He.value?.stop(), O?.(), document.removeEventListener("keydown", D), document.removeEventListener("visibilitychange", k), window.removeEventListener("pagehide", i.flushProgress);
		}), (e, t) => (R(), V("div", Va, [U("div", {
			ref_key: "stageEl",
			ref: u,
			class: T(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !f.value,
				"igs-dialog-hidden": p.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value
		}, [U("header", Ua, [t[2] ||= U("span", { class: "stgal-stage-title" }, "ST-GaL", -1), U("div", Wa, [
			P(U("div", Ga, [(R(!0), V(W, null, F(y.value.top, (e) => (R(), G(ir, {
				id: e.id,
				key: e.id,
				ctx: v,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))], 512), [[de, !f.value]]),
			U("div", Ka, [(R(!0), V(W, null, F(y.value.pinned, (e) => (R(), G(ir, {
				id: e.id,
				key: e.id,
				ctx: v,
				"group-start": e.groupStart
			}, null, 8, ["id", "group-start"]))), 128))]),
			U("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "toggle-bar",
				title: f.value ? "展开工具栏" : "收起工具栏",
				"aria-label": f.value ? "展开工具栏" : "收起工具栏",
				"aria-expanded": !f.value,
				onClick: t[0] ||= (e) => f.value = !f.value,
				innerHTML: w(X).toggleBar
			}, null, 8, qa),
			U("button", {
				type: "button",
				class: "igs-icon-btn",
				"data-act": "close",
				title: "退出",
				"aria-label": "退出",
				onClick: t[1] ||= (e) => r("close"),
				innerHTML: w(X).close
			}, null, 8, Ja)
		])]), U("main", Ya, [
			t[4] ||= U("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			o ? (R(), G(w(a), {
				key: 0,
				scene: w(i).scene.value,
				cast: s.value
			}, null, 8, ["scene", "cast"])) : z("", !0),
			(R(), G(me(te.value), { store: w(i) }, null, 8, ["store"])),
			ge(bi, { store: w(i) }, null, 8, ["store"]),
			ge(Si, { store: w(i) }, null, 8, ["store"]),
			w(i).indexTab.value ? (R(), G(Ba, {
				key: 1,
				store: w(i)
			}, null, 8, ["store"])) : z("", !0),
			w(i).steps.value.length ? z("", !0) : (R(), V("div", Xa, "当前聊天没有可演出的内容。")),
			U("div", Za, [U("div", {
				ref_key: "probeEl",
				ref: S,
				class: "igs-dialog",
				"data-igs-dialog-skin": l.value.id
			}, [...t[3] ||= [U("div", { class: "igs-text" }, "　", -1)]], 8, Qa)])
		])], 10, Ha)]));
	}
}), eo = "stgal-root", to = null;
function no(e, t) {
	if (document.getElementById(eo)) return;
	let n = document.createElement("div");
	n.id = eo, document.body.appendChild(n), to = N($a, {
		host: e,
		settings: t,
		onClose: () => ro()
	}), to.mount(n);
}
function ro() {
	to &&= (to.unmount(), null), document.getElementById(eo)?.remove();
}
// src/host/power.ts
var io = /* @__PURE__ */ new Set();
function ao(e) {
	return io.add(e), () => io.delete(e);
}
async function oo(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, S(e), n || ro();
		for (let e of io) e(n);
		await kt(e, t), await J({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var so = "stgal-qr", co = "ST-Gal", lo = null, uo = null;
function fo() {
	uo?.remove(), uo = null;
}
function po(e, t) {
	fo();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", fo);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), fo(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), uo = n;
}
function mo() {
	let e = document.getElementById("extensions-settings-button")?.querySelector(".drawer-toggle"), t = document.getElementById("rm_extensions_block");
	e && t && !t.classList.contains("openDrawer") && e.click();
	let n = document.getElementById("stgal-settings-panel"), r = n?.querySelector(".inline-drawer-content");
	n && r && getComputedStyle(r).display === "none" && n.querySelector(".inline-drawer-toggle")?.click(), setTimeout(() => n?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	}), 300);
}
function ho() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function go(e, t, n) {
	let r = document.createElement("div");
	r.id = so, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${co}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void oo(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void oo(e, t, !0)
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
			run: mo
		}
	];
	return i.addEventListener("click", (e) => {
		t.enabled ? n.openReader() : po(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), po(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), po(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function _o(e, t, n) {
	let r = document.getElementById(so);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = ho();
	i && (r && r.parentElement === i || (r?.remove(), i.append(go(e, t, n))));
}
function vo(e, t, n) {
	if (lo) return;
	let r = () => _o(e, t, n);
	lo = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && lo.observe(i, {
		childList: !0,
		subtree: !0
	}), lo.observe(document.body, { childList: !0 }), ao(() => document.getElementById(so)?.stgalSync?.()), r();
}
function yo(e, t, n) {
	_o(e, t, n);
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
		for (let t of De()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : bo(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Fe();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Ae(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${bo(e.version)} 可用 · 白名单 ${bo(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Fe();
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
			await Ne(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await ke(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${bo(e.message)}</small>`;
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
			let r = await ze(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && ue(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${bo(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), ke(t).then(o);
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
async function Oo(e, n, r, i, a, o, c) {
	let l = s(n, r), u = await Me(e, {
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
		blob: a ? await Eo(u.blob, a) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: l,
		channel: u.channel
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
}, rs = { key: 3 }, is = { class: "stgal-studio-cell-bar" }, as = { key: 0 }, os = ["onUpdate:modelValue"], ss = ["disabled", "onClick"], $ = "平和", cs = /* @__PURE__ */ H({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = vt(n.host)[0] ?? "", o = n.settings.studio, s = E(o.dna[0]?.name ?? ""), c = D(structuredClone(o.dna[0] ?? l(""))), u = E([...o.moods]), d = D(/* @__PURE__ */ new Map()), f = E(!1), p = E(""), m = E(null), h = E(""), g = null, _ = (e) => {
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
		}, v = L(() => [...d].filter(([, e]) => e.state === "done" && e.keep && e.blob)), y = L(() => !f.value && !!c.name.trim() && !!c.appearance.trim());
		function b() {
			let e = te(c);
			if (!e) return;
			let t = o.dna.findIndex((t) => t.name === (s.value || e.name));
			t >= 0 ? o.dna.splice(t, 1, e) : o.dna.push(e), s.value = e.name, o.moods = [...u.value], S(n.host);
		}
		function x() {
			for (let e of d.values()) e.url && URL.revokeObjectURL(e.url);
			d.clear();
		}
		function C(e) {
			let t = o.dna.find((t) => t.name === e);
			Object.assign(c, structuredClone(t ?? l(""))), s.value = t?.name ?? "", x();
		}
		function ee() {
			c.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function T() {
			let e = await Le(n.settings);
			m.value = e ? e.img2img : null, h.value = e?.label ?? "";
		}
		let k = L(() => m.value === null ? "没有可用的出图通道" : m.value ? `图生图差分（${h.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${h.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function ne(e) {
			let t = d.get($);
			return t?.state === "done" && t.raw && t.key === Do(e) ? t.raw : null;
		}
		async function re(e, t) {
			let r = _(e);
			r.state = "running", r.error = "";
			try {
				let i = te(c);
				if (!i) throw Error("请先填写角色名");
				let a = o.cutout ? {
					tolerance: o.tolerance,
					feather: !0
				} : null, s = e !== $ && m.value ? ne(i) : null;
				if (e !== $ && m.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: o.strength
				} : void 0, u = await Oo(n.settings, i, e, t, a, g?.signal, l);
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
		async function ae(e, t) {
			if (y.value) {
				b(), f.value = !0, p.value = "", g = new AbortController();
				try {
					await T();
					for (let n of e) if (g.signal.aborted || (await re(n, t(n)), n === $ && m.value && _(n).state !== "done")) break;
				} finally {
					f.value = !1, g = null;
				}
			}
		}
		let oe = () => ae([$], () => 0);
		function se() {
			let e = te(c), t = u.value.filter((e) => e !== $ && _(e).state !== "done");
			return ae(!e || !ne(e) || u.value.includes($) && _($).state !== "done" ? [$, ...t] : t, () => 0);
		}
		async function ce(e) {
			await ae([e], () => _(e).attempt + 1), e === $ && m.value && [...d].some(([e, t]) => e !== $ && t.state === "done") && (p.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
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
					await ie(a, c.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: a } })), p.value = `已写入「${a}」图包：${c.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					p.value = `写入失败：${e?.message ?? e}`;
				} finally {
					f.value = !1;
				}
			}
		}
		return K(u, () => {
			o.moods = [...u.value], S(n.host);
		}), xe(() => void T()), ye(() => {
			g?.abort(), x();
		}), (t, n) => (R(), V("div", ko, [
			U("header", Ao, [
				n[15] ||= U("b", null, "立绘工坊", -1),
				U("span", jo, "写入角色卡：" + O(w(a) || "（未打开角色聊天）"), 1),
				U("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			U("section", Mo, [
				U("div", No, [n[17] ||= U("label", null, "已存角色", -1), U("select", {
					value: s.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => C(e.target.value)
				}, [n[16] ||= U("option", { value: "" }, "（新角色）", -1), (R(!0), V(W, null, F(w(o).dna, (e) => (R(), V("option", {
					key: e.name,
					value: e.name
				}, O(e.name), 9, Fo))), 128))], 40, Po)]),
				U("div", Io, [n[18] ||= U("label", null, "角色名", -1), P(U("input", {
					"onUpdate:modelValue": n[2] ||= (e) => c.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[A, c.name]])]),
				U("div", Lo, [n[19] ||= U("label", null, "外观标签", -1), P(U("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => c.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[A, c.appearance]])]),
				U("div", Ro, [n[20] ||= U("label", null, "负面词", -1), P(U("input", {
					"onUpdate:modelValue": n[4] ||= (e) => c.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[A, c.negativePrompt]])]),
				U("div", zo, [
					n[21] ||= U("label", null, "尺寸", -1),
					P(U("input", {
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
					n[22] ||= U("span", null, "×", -1),
					P(U("input", {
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
					n[23] ||= U("label", null, "种子", -1),
					P(U("input", {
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
					U("button", {
						type: "button",
						title: "换一个种子",
						disabled: f.value,
						onClick: ee
					}, "🎲", 8, Bo)
				]),
				U("div", Vo, [
					U("label", null, [P(U("input", {
						"onUpdate:modelValue": n[8] ||= (e) => w(o).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => w(S)(e.host)
					}, null, 544), [[fe, w(o).cutout]]), n[24] ||= B(" 抠除纯色背景", -1)]),
					n[25] ||= U("label", null, "容差", -1),
					P(U("input", {
						"onUpdate:modelValue": n[10] ||= (e) => w(o).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => w(S)(e.host)
					}, null, 544), [[
						A,
						w(o).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= U("label", null, "差分强度", -1),
					P(U("input", {
						"onUpdate:modelValue": n[12] ||= (e) => w(o).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: m.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => w(S)(e.host)
					}, null, 40, Ho), [[
						A,
						w(o).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				U("div", Uo, [(R(!0), V(W, null, F(w(i), (e) => (R(), V("label", { key: e }, [P(U("input", {
					"onUpdate:modelValue": n[14] ||= (e) => u.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Wo), [[fe, u.value]]), B(" " + O(e), 1)]))), 128))]),
				U("div", Go, [
					U("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "base",
						onClick: oe
					}, "试画底图（平和）", 8, Ko),
					U("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "all",
						onClick: se
					}, "批量生成所选表情", 8, qo),
					f.value ? (R(), V("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: le
					}, "停止")) : z("", !0),
					U("button", {
						type: "button",
						disabled: f.value || !w(a) || !v.value.length,
						"data-stgal-studio-action": "commit",
						onClick: ue
					}, " 写入图包（" + O(v.value.length) + "） ", 9, Jo)
				]),
				U("small", Yo, O(k.value), 1),
				p.value ? (R(), V("div", Xo, O(p.value), 1)) : z("", !0)
			]),
			U("section", Zo, [(R(!0), V(W, null, F(u.value, (e) => (R(), V("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": _(e).state
			}, [U("div", $o, [_(e).url ? (R(), V("img", {
				key: 0,
				src: _(e).url,
				alt: e
			}, null, 8, es)) : _(e).state === "running" ? (R(), V("span", ts, "出图中…")) : _(e).state === "error" ? (R(), V("span", ns, O(_(e).error), 1)) : (R(), V("span", rs, "未生成"))]), U("div", is, [
				U("b", null, O(e), 1),
				_(e).state === "done" ? (R(), V("label", as, [P(U("input", {
					"onUpdate:modelValue": (t) => _(e).keep = t,
					type: "checkbox"
				}, null, 8, os), [[fe, _(e).keep]]), n[27] ||= B(" 保留", -1)])) : z("", !0),
				U("button", {
					type: "button",
					disabled: !y.value,
					title: "换种子重画这一张",
					onClick: (t) => ce(e)
				}, "↻", 8, ss)
			])], 8, Qo))), 128))])
		]));
	}
}), ls = "stgal-studio-root", us = null;
function ds(e, t) {
	if (us) return;
	let n = document.createElement("div");
	n.id = ls, n.className = "stgal-studio-overlay", document.body.appendChild(n), us = N(cs, {
		host: e,
		settings: t,
		onClose: fs
	}), us.mount(n);
}
function fs() {
	us?.unmount(), us = null, document.getElementById(ls)?.remove();
}
// src/ui/settings-panel.ts
var ps = "stgal-settings-panel";
function ms(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function hs(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function gs(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function _s(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(ps)) return;
	let i = document.createElement("div");
	i.id = ps, i.innerHTML = `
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
                <div data-stgal="theme">${Jn(t)}</div>
                <hr>
                <div data-stgal="draw">${xo(t)}</div>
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
		oo(e, t, n.target.checked);
	}), ao((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, S(e), yo(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, nt(t), S(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, S(e), kt(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), S(e), kt(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, S(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, S(e), J({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, S(e), Xe.value?.refresh();
	}), a("mod-live2d").addEventListener("change", (n) => {
		t.modules.live2d = n.target.checked, S(e), J({
			host: e,
			settings: t
		});
	}), a("mod-challenge").addEventListener("change", (n) => {
		t.modules.challenge = n.target.checked, S(e), J({
			host: e,
			settings: t
		});
	}), a("mod-mahjong").addEventListener("change", (n) => {
		t.modules.mahjong = n.target.checked, S(e), J({
			host: e,
			settings: t
		});
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, S(e), J({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, S(e), J({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, S(e), J({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, S(e), J({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, S(e), J({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => ds(e, t)), Xn(a("theme"), e, t), So(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			ys(e, t, a.settings), gs("success", "设置已导入。"), i.remove(), _s(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			gs("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				gs("success", `已导入角色卡「${await bs(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				gs("error", `导入失败：${e.message}`);
			}
			await l(), kt(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await le(i), await l(), kt(e, t));
	});
	async function l() {
		try {
			let e = await oe();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${ms(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${hs(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${ms(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${ms(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), vs && window.removeEventListener("stgal:packs-changed", vs), vs = () => {
		l(), kt(e, t);
	}, window.addEventListener("stgal:packs-changed", vs);
}
var vs = null;
function ys(e, t, n) {
	Object.assign(t, y(n)), S(e), a(t.theme), nt(t), kt(e, t);
}
async function bs(e) {
	let t = ut(new Uint8Array(await e.arrayBuffer()));
	return await se(t), t.characterName;
}
// src/cg/auto.ts
var xs = !1;
async function Ss(e, t) {
	if (xs) return 0;
	xs = !0;
	let n = 0;
	try {
		let r = (await Se(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = Mt(r.map((e) => Te(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Re(e, o)) try {
				await je(e, t, o, Vt(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		xs = !1;
	}
	return n;
}
function Cs(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Ss(e, t);
	});
}
// src/main.ts
async function ws() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = Ze();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = ee(t);
	e(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), a(n.theme), Oe(t, n);
	let r = {
		openReader: () => {
			n.enabled && no(t, n);
		},
		closeReader: () => ro()
	};
	tt(t, n, r), vo(t, n, r), _s(t, n, r), At(t, n), Cs(t, n), $e(), await J({
		host: t,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function Ts() {
	ws();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Ts) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Ts, { once: !0 }) : Ts();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
