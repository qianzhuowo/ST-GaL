import { $ as e, B as t, G as n, H as r, I as i, J as a, K as o, L as s, Q as c, R as l, U as u, W as d, X as f, Y as p, Z as m, a as h, c as g, et as _, i as v, n as y, o as b, q as x, r as S, s as C, t as w, z as T } from "./modules/settings.js";
import { T as E, et as D, m as O, p as k, rt as A, tt as j, v as M } from "./modules/reactivity.esm-bundler.js";
import { o as N } from "./modules/nai.js";
import { _ as ee, c as te, d as ne, h as re, o as ie, r as ae, t as oe } from "./modules/store.js";
import { a as se, c as P, i as F, n as I, o as ce, r as le, t as ue } from "./modules/runtime-dom.esm-bundler.js";
import { C as de, E as L, S as R, T as fe, _ as z, a as B, b as V, c as H, d as U, f as pe, g as me, l as W, m as G, o as K, p as he, r as q, s as J, v as ge, w as Y, x as _e, y as ve } from "./modules/runtime-core.esm-bundler.js";
import { n as ye, r as be, t as xe } from "./modules/chat.js";
import { r as Se } from "./modules/directive-tags.js";
import { a as Ce, c as we, d as Te, f as Ee, h as De, i as Oe, l as ke, m as Ae, n as je, p as Me, r as Ne, s as Pe, t as Fe, u as Ie } from "./modules/service.js";
import { r as Le } from "./modules/character-hook.js";
import { t as Re } from "./modules/events.js";
import { t as ze } from "./modules/bgm-hook.js";
import { n as Be, t as Ve } from "./modules/item-hook.js";
import { n as He, t as Ue } from "./modules/challenge-hook.js";
import { n as We, t as Ge } from "./modules/mahjong-hook.js";
import { t as Ke } from "./modules/live2d-hook.js";
import { t as qe } from "./modules/stats-hook.js";
// src/host/context.ts
function Je() {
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
var Ye = /* @__PURE__ */ new Map();
function Xe(e, t) {
	Ye.has(e) || Ye.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function Ze(e) {
	for (let t of Ye.values()) {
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
function Qe() {
	Xe("hello", () => import("./modules/hello.js")), Xe("state", () => import("./modules/state.js")), Xe("gallery", () => import("./modules/gallery.js")), Xe("items", () => import("./modules/items.js")), Xe("bgm", () => import("./modules/bgm.js")), Xe("profile", () => import("./modules/profile.js")), Xe("stats", () => import("./modules/stats.js")), Xe("live2d", () => import("./modules/live2d.js")), Xe("challenge", () => import("./modules/challenge.js")), Xe("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var $e = "stgal-wand-entry";
function et(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById($e)) return;
	let i = document.createElement("div");
	i.id = $e, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), tt(t);
}
function tt(e) {
	let t = document.getElementById($e);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var nt = "igs-character-card", rt = "igs-gen:", X = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function it(e) {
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
function at(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var ot = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function st(e, t) {
	let n = [];
	for (let r of Object.values(X(e))) {
		let e = X(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = X(e.files), o = null;
		for (let n of ot) {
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
				let t = at(e[n]);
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
function ct(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${nt} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: it(n.library),
		images: st(n.images, i),
		moodGroups: d(n.moodGroups),
		timeGroups: d(n.timeGroups),
		weatherGroups: d(n.weatherGroups),
		spriteLayouts: X(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function lt(e) {
	return ct(N(e));
}
function ut(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function dt(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function ft(e, t, r, i) {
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
function pt(e, t, n, r, i = "") {
	let a = dt(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = ft(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = ft(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function mt(e, t, r) {
	let i = String(t ?? "").trim();
	if (!i || !e) return null;
	if (e[i] != null) return i;
	let a = n(i, r.length ? r : [{
		label: i,
		words: []
	}]);
	return a && e[a] != null ? a : null;
}
function ht(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function gt(e, t, n) {
	let r = ht(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = mt(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = mt(r.weathers, n.weather, t.weatherGroups);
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
function _t(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function vt() {
	let e = O([]), t = O(0), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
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
			let t = await te(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, r) {
		t.value;
		let a = ut(r);
		if (!a) return {
			url: r,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), ie(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), i.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t) {
		for (let n of e.value) {
			let e = dt(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t, n, r = "") {
		let i = a();
		for (let a of e.value) {
			let e = pt(a.library, i, t, n, r);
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
			let e = gt(r.library, n, t);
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
			let e = gt(r.library, n, t);
			if (!e.ref) continue;
			let i = ut(e.ref);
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
		} : s(i, rt + n.slice(r + 1));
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
var yt = "ST-GaL", bt = 1, xt = 0, St = 40, Ct = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function wt(e) {
	return e.length > St ? `${e.slice(0, St).join("、")}等` : e.join("、");
}
function Tt(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${wt(o)}）`), i.length && (s += `：表情 ${wt(i)}`), a.length && (s += `；服装 ${wt(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${wt(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${wt(n)}`), r.join("\n");
}
function Et(e) {
	let t = Tt(e);
	return t ? `${Ct}\n${t}` : Ct;
}
function Dt(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.enabled && t.prompt.enabled ? Et(n) : "";
	r.setExtensionPrompt(yt, i, bt, t.prompt.depth, !1, xt);
}
// src/prompt/sync.ts
async function Ot(e, t) {
	let n = [];
	for (let t of _t(e)) try {
		let e = await te(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Dt(e, t, n);
}
function kt(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Ot(e, t)), Ot(e, t);
}
// src/stage/script.ts
var At = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function jt(e) {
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
function Mt(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function Nt(e, t) {
	let n = { ...At }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Pt(n, r));
	}
	return n;
}
function Pt(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Ft(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && Mt(t)) return n;
	}
	return -1;
}
function It(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && Mt(t)) return n;
	}
	return -1;
}
function Lt(e) {
	return It(e, e.length);
}
// src/stage/slots.ts
function Rt(e, t) {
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
function zt(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Bt(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(zt(n)) : n.index > t && a.push(zt(n)) : n.floor === r - 1 && n.index < t && i.push(zt(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: Nt(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function Vt(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function Ht(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function Ut(e) {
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
function Wt(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!Mt(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function Gt(e, t, n, r = -1, i = Wt(e)) {
	let a = e[t];
	if (!a || !Mt(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: Vt(Ut(a)),
		hash: c === void 0 ? "" : Ht(c)
	};
}
function Kt(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function qt(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function Jt(e, t, n, r = Wt(e)) {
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
	let o = r.get(a), s = o.map((t) => Vt(Ut(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && Ht(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var Yt = "stgal.reading:", Xt = "stgal_reading", Zt = "quick";
function Qt() {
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
function $t(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function en(e) {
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
function tn(e) {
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
var nn = /^(https?:|\/|user\/|cg:|pack:)/;
function rn(e) {
	let t = tn(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && nn.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var an = (e, t) => t.at - e.at;
function on(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = rn(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(an).slice(0, 10);
}
function sn(e) {
	let t = Qt();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = tn(n.last), t.far = tn(n.far);
	let r = en(n.read);
	t.read = $t(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = rn(n.quick);
	return t.quick = i ? {
		...i,
		key: Zt
	} : null, t.slots = on(n.slots), t;
}
var cn = (e, t) => e ? t && t.at > e.at ? t : e : t, ln = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, un = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function dn(e, t) {
	let n = sn(e), r = sn(t), i = en(n.read);
	for (let e of en(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, un(o.get(e.key), e));
	return {
		v: 1,
		last: cn(n.last, r.last),
		far: ln(n.far, r.far),
		read: $t(i),
		partial: a,
		quick: un(n.quick, r.quick),
		slots: [...o.values()].sort(an).slice(0, 10)
	};
}
function fn(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = Qt(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = $t(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(Yt + s, JSON.stringify(n)), o.localWrites++;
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
		return rn({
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
			if (g(), s = n, c = Qt(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(Yt + s);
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
				c = dn(t, n), n && (u = JSON.stringify(sn(n)));
			}
			return l = en(c.read), f++, p();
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
			let t = x(e, Zt, c.quick?.name ?? "");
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
function pn(e) {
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
var mn = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), hn = "stgal.index.group";
function gn(e) {
	return mn.some(([t]) => t === e) ? e : "place";
}
function _n(e = globalThis.localStorage) {
	try {
		return gn(e?.getItem(hn));
	} catch {
		return "place";
	}
}
function vn(e, t = globalThis.localStorage) {
	try {
		t?.setItem(hn, e);
	} catch {}
}
var yn = Object.freeze({
	chapter: 34,
	floor: 56
}), bn = (e) => String(e).padStart(2, "0");
function xn(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${bn(t.getMonth() + 1)}-${bn(t.getDate())}`;
}
function Sn(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? xn(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : xn(n);
}
function Cn(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function wn(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? Cn(e.day, n) : "" : t === "place" ? e.place : "";
}
function Tn(e, t, n = /* @__PURE__ */ new Set(), r = xn(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = wn(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function En(e, t = yn) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function Dn(e, t, n, r, i = 8) {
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
function On(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function kn(e, t, n, r = xn(Date.now())) {
	let i = Tn(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function An(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function jn(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/ui/reader-store.ts
var Mn = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Nn(e) {
	return !e || !Mn.has(e.kind);
}
function Pn(e) {
	return fn({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => xe(e),
			read: () => e.ctx().chatMetadata?.[Xt],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[Xt] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[Xt] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function Fn(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var In = "该存档对应另一个版本（swipe），重来功能后续提供", Ln = "已找回最接近的位置", Rn = "10/10";
function zn(e, t, n = Pn(e)) {
	let r = M([]), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = (e) => i.get(e), s = O(-1), c = O(t.layout), l = O(!0), u = vt(), d = M(/* @__PURE__ */ new Map()), f = O(0), p = O(0), m = O(null), h = O(0), g = !1, _ = null, v = B(() => s.value >= 0 ? r.value[s.value] ?? null : null), y = B(() => Wt(r.value)), b = B(() => Gt(r.value, s.value, o, -1, y.value)), x = B(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), C = (e) => {
		let t = b.value;
		return t ? qt(y.value, t.floor, e, (e) => x.value.has(e)) : -1;
	}, w = B(() => (b.value?.page ?? 0) <= 0), T = B(() => !b.value || b.value.page >= b.value.total - 1), E = B(() => C(-1) >= 0), D = B(() => C(1) >= 0);
	function k() {
		if (!g) return;
		let t = Gt(r.value, s.value, o, be(e), y.value);
		t && (n.note({
			...t,
			streaming: t.floor === be(e)
		}), p.value++);
	}
	function A() {
		g = !0;
	}
	let j = B(() => Nt(r.value, s.value)), N = B(() => Ft(r.value, s.value) < 0), ee = B(() => It(r.value, s.value) < 0), te = B(() => r.value.slice(0, s.value + 1).filter((e) => e.event.kind !== "scene")), ne = B(() => {
		let e = [];
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return Rt(e).slots;
	}), re = B(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || Le(n.character)
			});
		}
		return e;
	});
	function ie(e) {
		if (!e) return null;
		let t = re.value.get(e);
		return u.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let ae = B(() => u.background(j.value).url);
	function oe(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: d.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function se(t) {
		let n = oe(t);
		if (!n) return null;
		f.value;
		let r = Fe(e, n);
		return {
			target: n,
			url: r ? je(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Ne.get(Ce(n)) ?? null
		};
	}
	async function P(n) {
		let i = oe(n);
		if (i) try {
			await Oe(e, t, i, Bt(r.value, n.index));
		} finally {
			f.value++;
		}
	}
	function F(e) {
		e < 0 || e >= r.value.length || (A(), m.value = null, s.value = e, l.value = Ft(r.value, e) < 0, k());
	}
	function I() {
		let e = Ft(r.value, s.value);
		e >= 0 ? F(e) : (A(), l.value = !0);
	}
	function ce() {
		let e = It(r.value, s.value);
		e >= 0 && F(e), l.value = !1;
	}
	function le() {
		let e = C(-1);
		e >= 0 && F(Kt(y.value, e, "first"));
	}
	function ue() {
		let e = C(1);
		e >= 0 && F(Kt(y.value, e, "first"));
	}
	function de() {
		let e = b.value;
		e && F(Kt(y.value, e.floor, "first"));
	}
	function L() {
		let e = b.value;
		e && F(Kt(y.value, e.floor, "last"));
	}
	function R() {
		F(Lt(r.value)), l.value = !0;
	}
	function fe() {
		let e = m.value;
		e && F(e.index);
	}
	function z() {
		m.value && (m.value = null, A(), k());
	}
	function V(n) {
		c.value = n, t.layout = n, S(e);
	}
	async function H() {
		await u.load(_t(e));
		let t = await ye(e), c = l.value ? null : Gt(r.value, s.value, o, be(e), y.value), m = xe(e), v = m !== _;
		d.value = new Map(t.map((e) => [e.index, e.swipeId])), i = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), a = new Map(t.map((e) => [e.index, Sn(e.sendDate)])), f.value++;
		let b = jt(t.filter((e) => !e.isSystem).map((e) => {
			let t = Se(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = u.canonicalName(e.character));
			return t;
		}));
		if (v) _ = m, g = !1, l.value = !0, n.open(m), p.value++, h.value++, r.value = b, s.value = Lt(b), U();
		else if (r.value = b, l.value || s.value >= b.length) s.value = Lt(b), k();
		else if (c) {
			let e = Jt(b, c, o, y.value);
			e.index >= 0 && (s.value = e.index);
		}
	}
	function U() {
		m.value = null;
		let e = n.last(), t = Jt(r.value, e, o, y.value), i = b.value?.floor ?? -1;
		t.index < 0 || i < 0 ? A() : t.floor >= i ? (s.value = t.index, l.value = Ft(r.value, t.index) < 0, A()) : m.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function pe() {
		n.flush();
	}
	let me = O(null), W = 0;
	function G(e) {
		me.value = {
			id: ++W,
			text: e
		};
	}
	let K = O("");
	function he(e = "floors") {
		K.value = e;
	}
	function q() {
		K.value = "";
	}
	function J(e) {
		e < 0 || (q(), F(e));
	}
	function ge() {
		let t = v.value;
		if (!t) return "";
		for (let n = s.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = oe(i), o = a ? Fe(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return u.backgroundRef(j.value);
	}
	function Y() {
		let t = b.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === be(e) ? "" : t.hash,
			thumb: ge(),
			place: j.value.location,
			swipe: d.value.get(t.floor) ?? null
		} : null;
	}
	let _e = B(() => (h.value, n.quick())), ve = B(() => (h.value, n.slots()));
	function we() {
		h.value++, p.value++;
	}
	function Te() {
		let e = Y(), t = e ? n.quickSave(e) : null;
		return we(), G(t?.ok ? `已快速存档：${Fn(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function Ee(e) {
		let t = Y();
		if (!t) return G("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return we(), r.ok ? G(e ? `已覆盖：${r.slot.name || Fn(r.slot)}` : `已存档：${Fn(r.slot)}`) : G(r.reason === "full" ? `档位已满（${Rn}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function De(e, t) {
		let r = n.renameSlot(e, t);
		return we(), r;
	}
	function ke(e) {
		let t = n.removeSlot(e);
		return we(), t && G("已删除存档"), t;
	}
	function Ae(e) {
		if (!e) return G("还没有快速存档"), !1;
		let t = Jt(r.value, e, o, y.value);
		if (t.index < 0) return G("当前聊天没有可演出的内容"), !1;
		J(t.index);
		let n = [];
		t.reason !== "exact" && n.push(Ln);
		let i = d.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(In), n.length && G(n.join("；")), !0;
	}
	function Me() {
		return Ae(n.quick());
	}
	function Pe(e) {
		return e ? e.startsWith("cg:") ? je(e.slice(3)) : u.imageUrl(e).url : null;
	}
	let Ie = B(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: a.get(i.floor) ?? ""
		}));
		return e;
	}), Re = null, ze = /* @__PURE__ */ new Map();
	function Be(e) {
		Re !== r.value && (ze.clear(), Re = r.value);
		let t = ze.get(e);
		if (t) return t;
		let n = y.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = pn(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return ze.set(e, s), s;
	}
	function Ve(e) {
		return (y.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...pn(n)
			};
		});
	}
	function He(e) {
		return p.value, n.floorState(e);
	}
	function Ue(e) {
		p.value;
		let t = (y.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let We = B(() => (p.value, An(Ie.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function Ge(e, t = 0) {
		let n = y.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function Ke(e) {
		let t = Ie.value, i = -1;
		if (e === "resume") i = m.value?.index ?? Jt(r.value, n.last(), o, y.value).index;
		else if (e === "first") i = t.length ? Ge(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? Ge(t[t.length - 1].floor) : -1;
		else {
			let e = We.value;
			e != null && (i = Ge(e, Ue(e)));
		}
		return i < 0 ? !1 : (J(i), !0);
	}
	function qe(e) {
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
		scene: j,
		slots: ne,
		visibleHistory: te,
		atEnd: N,
		atStart: ee,
		position: b,
		atFloorStart: w,
		atFloorEnd: T,
		hasPrevTurn: E,
		hasNextTurn: D,
		assets: u,
		looks: re,
		spriteUrl: ie,
		backgroundUrl: ae,
		cgView: se,
		generateCgAt: P,
		go: F,
		next: I,
		prev: ce,
		prevTurn: le,
		nextTurn: ue,
		firstPage: de,
		lastPage: L,
		jumpToEnd: R,
		setLayout: V,
		refresh: H,
		progress: n,
		readVersion: p,
		resumeOffer: m,
		acceptResume: fe,
		dismissResume: z,
		flushProgress: pe,
		isStepRead: qe,
		notice: me,
		notify: G,
		indexTab: K,
		openIndex: he,
		closeIndex: q,
		jumpTo: J,
		quickSlot: _e,
		saveSlots: ve,
		saveInput: Y,
		indexFloors: Ie,
		floorSummary: Be,
		recallLines: Ve,
		floorState: He,
		farUnreadFloor: We,
		floorStart: Ge,
		indexJump: Ke,
		pagesByFloor: y,
		quickSave: Te,
		quickLoad: Me,
		saveToSlot: Ee,
		renameSlot: De,
		removeSlot: ke,
		loadSlot: Ae,
		thumbUrl: Pe
	};
}
// src/reading/playback.ts
var Bn = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Vn = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), Hn = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Un = Object.freeze({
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
}), Wn = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), Gn = "stgal.playback";
function Kn() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var qn = (e, t) => e.some(([e]) => e === t);
function Jn(e) {
	let t = e && typeof e == "object" ? e : {}, n = Kn();
	return {
		typeSpeed: qn(Bn, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: qn(Hn, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: qn(Wn, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function Yn(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(Gn);
		return Jn(t ? JSON.parse(t) : null);
	} catch {
		return Kn();
	}
}
var Xn = O(Yn());
function Zn(e, t = globalThis.localStorage) {
	let n = Jn({
		...Xn.value,
		...e
	});
	Xn.value = n;
	try {
		t?.setItem(Gn, JSON.stringify(n));
	} catch {}
	return n;
}
function Qn(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function $n(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function er(e, t) {
	let n = Un[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function tr(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function nr(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/playback.ts
var rr = Object.freeze({
	overlay: "浮层打开",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	log: "日志布局",
	generating: "等待 AI 生成",
	end: "已到最新"
}), ir = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function ar(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? ir, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = O(null), s = null, c = 0, l = 0;
	function u() {
		s != null && i.clear(s), s = null;
	}
	function d() {
		return Qn(t.current.value?.event);
	}
	function f() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = $n(d()), r = tr(i.now() - c, l, n);
		r >= n ? o.value = null : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(f, Math.max(16, l)));
	}
	function p() {
		u(), o.value = null;
		let e = t.current.value;
		l = Vn[Xn.value.typeSpeed], e && l > 0 && !v.value && !a() && ($n(Qn(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, s = i.set(f, Math.max(16, l))));
	}
	function m() {
		return o.value ? (u(), o.value = null, !0) : !1;
	}
	function h(e) {
		let t = Qn(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : nr(t, n.shown);
	}
	let g = B(() => o.value !== null && o.value.index === t.cursor.value), _ = O(!1), v = O(""), y = O(""), b = null, x = null, S = -1;
	function C() {
		return e.overlayOpen() ? "overlay" : e.pageActive() ? t.layout.value === "log" ? "log" : r.value ? "dialog" : t.atEnd.value ? be(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function w(e) {
		b != null && i.clear(b), b = i.set(E, e);
	}
	function T() {
		b != null && i.clear(b), b = null, x = null, y.value = "";
	}
	function E() {
		if (b = null, v.value) return k();
		if (_.value) return D();
	}
	function D() {
		let e = C();
		if (y.value = e, e || g.value) return x = null, w(e ? 200 : 60);
		let n = i.now();
		x ??= n;
		let r = er(Xn.value.autoSpeed, $n(d())) - (n - x);
		if (r > 0) return w(Math.min(200, r));
		x = null, t.next(), w(60);
	}
	function k() {
		let e = C();
		if (e) {
			let n = v.value;
			M(), (e === "end" || e === "generating") && t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读");
			return;
		}
		let n = t.steps.value, r = Ft(n, t.cursor.value);
		if (r < 0) {
			M();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (S = r, t.next(), a && v.value === "read") {
			M();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else w(45);
	}
	function A() {
		_.value ? (_.value = !1, T()) : (M(), _.value = !0, x = null, w(0));
	}
	function j(e) {
		_.value = !1, T(), m(), v.value = e, w(0);
	}
	function M() {
		v.value && (v.value = "", T(), _.value && w(0));
	}
	function N(e = Xn.value.skipMode) {
		v.value === e ? M() : j(e);
	}
	function ee() {
		v.value ? M() : m() || t.next();
	}
	let te = Y(() => t.cursor.value, (e) => {
		x = null, v.value && e !== S && M(), p();
	}, { flush: "sync" }), ne = Y(() => Xn.value.typeSpeed, (e) => {
		Vn[e] <= 0 && m();
	});
	function re() {
		te(), ne(), u(), T(), _.value = !1, v.value = "";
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
		toggleAuto: A,
		toggleSkip: N,
		startSkip: j,
		stopSkip: M,
		advance: ee,
		dispose: re
	};
}
// src/ui/shortcuts.ts
var or = Object.freeze([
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
]), sr = new Map(or.flatMap((e) => e.keys.map((t) => [t, e.action]))), cr = {
	ArrowLeft: "←",
	ArrowRight: "→",
	Space: "空格",
	Enter: "回车",
	BracketLeft: "[",
	BracketRight: "]",
	Escape: "Esc"
};
function lr(e) {
	return e.split("+").map((e) => cr[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function ur(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function dr(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (ur(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = sr.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var Z = Object.freeze({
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
}), fr = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>"
}), Q = (e) => () => e, $ = (e) => () => e, pr = [
	{
		id: "first-turn",
		title: Q("目录（续读、跳到某楼、回想、存档）"),
		icon: $(Z.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: Q("上一轮"),
		icon: $(Z.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: Q("第一页"),
		icon: $(Z.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: Q("上一页"),
		icon: $(Z.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: Q("下一页"),
		icon: $(Z.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: Q("最后一页"),
		icon: $(Z.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: Q("下一轮"),
		icon: $(Z.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? Z.stop : Z.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Xn.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: $(fr.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: Q("快速存档"),
		icon: $(Z.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: $(Z.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: Q("CG 图库"),
		icon: $(fr.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? fr.hideOn : Z.hide,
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
		icon: $(fr.skin)
	},
	{
		id: "profile",
		title: Q("人物资料"),
		icon: $(fr.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	}
];
for (let e of pr) if (!v.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var mr = new Map(pr.map((e) => [e.id, e]));
function hr(e, t) {
	let n = mr.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var gr = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function _r(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function vr(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${_r(n)}</option>`;
	return t(o, "跟随皮肤") + f.map((e) => t(e.key, e.label)).join("");
}
function yr(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${m.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${_r(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${_r(c(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${vr(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${vr(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${_r(t.customCss)}</textarea>
        </details>
    `;
}
function br(e, t, n) {
	t.theme = p({
		...t.theme,
		...n
	}), a(t.theme), S(e);
}
function xr(e, t, n) {
	let r = (e) => br(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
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
var Sr = [
	"id",
	"aria-label",
	"data-act"
], Cr = [
	"title",
	"aria-pressed",
	"data-stgal-layout",
	"onClick"
], wr = [
	"id",
	"title",
	"data-act"
], Tr = ["innerHTML"], Er = ["aria-label", "value"], Dr = ["value", "title"], Or = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], kr = /* @__PURE__ */ G({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = B(() => mr.get(t.id)), r = B(() => n.value.title(t.ctx)), i = B(() => n.value.pressed?.(t.ctx)), a = B(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			br(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (V(), W("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: D(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(V(), W(q, null, R(o, (t) => K("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, A(t.label), 9, Cr)), 64))], 10, Sr)) : n.value.kind === "skin" ? (V(), W("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: D(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [K("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, Tr), K("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: E(x),
			onChange: s,
			onKeydown: c[0] ||= P(() => {}, ["stop"])
		}, [(V(!0), W(q, null, R(E(m), (e) => (V(), W("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, A(e.name), 9, Dr))), 128))], 40, Er)], 10, wr)) : (V(), W("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: D(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, Or));
	}
}), Ar = ["data-stgal-cg-slot", "data-stgal-cg-state"], jr = ["src", "title"], Mr = {
	key: 1,
	class: "stgal-cg-status"
}, Nr = /* @__PURE__ */ G({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = O(""), r = B(() => t.store.cgView(t.step)), i = B(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = B(() => {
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
		return (t, n) => (V(), W("div", {
			class: D(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (V(), W("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, jr)) : H("", !0), i.value === "done" ? e.variant === "stage" ? (V(), W("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: P(o, ["stop"])
		}, "↻")) : H("", !0) : (V(), W("div", Mr, [K("span", null, A(a.value), 1), i.value === "empty" || i.value === "error" ? (V(), W("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: P(o, ["stop"])
		}, A(i.value === "error" ? "重试" : "生成插图"), 1)) : H("", !0)]))], 10, Ar));
	}
}), Pr = ["data-stgal-item"], Fr = { class: "stgal-item-icon" }, Ir = ["src"], Lr = { key: 1 }, Rr = { class: "stgal-item-info" }, zr = { class: "stgal-item-title" }, Br = { key: 0 }, Vr = {
	key: 0,
	class: "stgal-item-note"
}, Hr = ["disabled"], Ur = {
	key: 2,
	class: "stgal-item-error"
}, Wr = /* @__PURE__ */ G({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = O(!1), r = O(""), i = B(() => (Be.value, Ve.value?.url(t.item.name) ?? null)), a = B(() => !!Ve.value && !Be.value[t.item.name]);
		async function o() {
			if (Ve.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await Ve.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (V(), W("div", {
			class: D(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [K("div", Fr, [i.value ? (V(), W("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Ir)) : (V(), W("span", Lr, "🎁"))]), K("div", Rr, [
			K("div", zr, [
				s[0] ||= U("获得 ", -1),
				K("b", null, A(e.item.name), 1),
				s[1] ||= U(),
				e.item.count > 1 ? (V(), W("span", Br, "×" + A(e.item.count), 1)) : H("", !0)
			]),
			e.item.note ? (V(), W("div", Vr, A(e.item.note), 1)) : H("", !0),
			a.value ? (V(), W("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: P(o, ["stop"])
			}, A(n.value ? "正在画…" : "画物品图"), 9, Hr)) : H("", !0),
			r.value ? (V(), W("div", Ur, "出图失败：" + A(r.value), 1)) : H("", !0)
		])], 10, Pr));
	}
}), Gr = ["data-stgal-challenge", "data-phase"], Kr = { class: "stgal-challenge-info" }, qr = { class: "stgal-challenge-title" }, Jr = { class: "stgal-challenge-meta" }, Yr = { key: 0 }, Xr = { key: 1 }, Zr = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Qr = {
	key: 1,
	class: "stgal-challenge-outcome"
}, $r = {
	key: 2,
	class: "stgal-challenge-outcome"
}, ei = /* @__PURE__ */ G({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = B(() => (He.value, Ue.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = B(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Ue.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (V(), W("div", {
			class: D(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "⚔", -1), K("div", Kr, [
			K("div", qr, [r[0] ||= U("挑战 ", -1), K("b", null, A(e.challenge.event), 1)]),
			K("div", Jr, [e.challenge.domain ? (V(), W("span", Yr, A(e.challenge.domain), 1)) : H("", !0), e.challenge.difficulty ? (V(), W("span", Xr, "难度：" + A(e.challenge.difficulty), 1)) : H("", !0)]),
			n.value?.phase === "settled" ? (V(), W("div", Zr, "结果：" + A(n.value.outcome), 1)) : n.value?.phase === "pending" ? (V(), W("div", Qr, "已打完（" + A(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (V(), W("div", $r, "扩展更新后这局无法继续，只能重打")) : H("", !0),
			i.value ? (V(), W("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: P(a, ["stop"])
			}, A(i.value), 1)) : H("", !0)
		])], 10, Gr));
	}
}), ti = ["data-phase"], ni = { class: "stgal-challenge-info" }, ri = { class: "stgal-challenge-meta" }, ii = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, ai = {
	key: 1,
	class: "stgal-challenge-outcome"
}, oi = {
	key: 2,
	class: "stgal-challenge-outcome"
}, si = {
	key: 3,
	class: "stgal-challenge-outcome"
}, ci = /* @__PURE__ */ G({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = B(() => (We.value, Ge.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = B(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = B(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Ge.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (V(), W("div", {
			class: D(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "🀄", -1), K("div", ni, [
			r[0] ||= K("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			K("div", ri, [K("span", null, "对手：" + A(a.value), 1)]),
			n.value?.phase === "settled" ? (V(), W("div", ii, "结果：" + A(n.value.note), 1)) : n.value?.phase === "pending" ? (V(), W("div", ai, "已打完（" + A(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (V(), W("div", oi, A(n.value.note), 1)) : n.value?.phase === "stale" ? (V(), W("div", si, "扩展更新后这局无法继续，只能重开")) : H("", !0),
			i.value ? (V(), W("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: P(o, ["stop"])
			}, A(i.value), 1)) : H("", !0)
		])], 10, ti));
	}
});
// src/modules/live2d/frame.ts
function li(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + ui.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function ui(e) {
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
var di = ["srcdoc", "data-stgal-live2d-ready"], fi = 45e3, pi = /* @__PURE__ */ G({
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
		let n = e, r = t, i = O(null), a = O(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = li(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return ve(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), fi), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), Y(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), ge(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (V(), W("iframe", {
			ref_key: "frame",
			ref: i,
			class: D(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: E(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, di));
	}
});
// src/skins/slice-scale.ts
function mi(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function hi(e) {
	let t = () => mi(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var gi = {
	key: 1,
	class: "stgal-adv-scene"
}, _i = { class: "stgal-adv-cast" }, vi = ["data-stgal-actor"], yi = ["src", "alt"], bi = { key: 2 }, xi = {
	key: 6,
	class: "igs-dialog-layer"
}, Si = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Ci = {
	key: 0,
	class: "igs-speaker"
}, wi = ["data-igs-wait", "data-igs-typewriter"], Ti = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Ei = ["data-igs-align"], Di = /* @__PURE__ */ G({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = me(gr), r = n.ctx.dialogHidden, i = B(() => n.placement.value.dialog), a = B(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback;
		function s() {
			r.value ? r.value = !1 : o.advance();
		}
		let c = B(() => t.store.current.value), l = B(() => t.store.slots.value), u = B(() => t.store.scene.value), d = B(() => {
			let e = c.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), f = B(() => o.typedParts(c.value)), p = B(() => o.isTyping.value), m = B(() => x.value), h = O(null);
		Y([h, m], ([e], t, n) => {
			e && n(hi(e).stop);
		}, { flush: "post" });
		let g = B(() => {
			let e = c.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : l.value.left === t.character ? "left" : l.value.right === t.character ? "right" : null;
		});
		function _() {
			let e = u.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let v = O(/* @__PURE__ */ new Set()), y = O(null), b = B(() => {
			let e = c.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (y.value = e.character), y.value;
		});
		function S(e) {
			let n = Ke.value;
			if (!n || !e || e !== b.value || v.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function C(e, t) {
			v.value = /* @__PURE__ */ new Set([...v.value, e]), Ke.value?.markFailed(e, t);
		}
		return (t, o) => (V(), W("div", {
			class: "stgal-adv",
			onClick: s
		}, [
			e.store.backgroundUrl.value ? (V(), W("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: j({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : H("", !0),
			_() ? (V(), W("div", gi, A(_()), 1)) : H("", !0),
			K("div", _i, [(V(), W(q, null, R(["left", "right"], (t) => (V(), W(q, { key: t }, [l.value[t] ? (V(), W("div", {
				key: 0,
				class: D(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": g.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(l.value[t])
				}]]),
				"data-stgal-actor": l.value[t]
			}, [S(l.value[t]) ? (V(), J(pi, {
				key: S(l.value[t]).binding.modelId,
				binding: S(l.value[t]).binding,
				action: S(l.value[t]).action,
				runtime: S(l.value[t]).provider.runtime(),
				load: S(l.value[t]).provider.load,
				onFail: (e) => C(l.value[t], e)
			}, null, 8, [
				"binding",
				"action",
				"runtime",
				"load",
				"onFail"
			])) : e.store.spriteUrl(l.value[t]) ? (V(), W("img", {
				key: 1,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(l.value[t]),
				alt: l.value[t],
				draggable: "false"
			}, null, 8, yi)) : (V(), W("span", bi, A(l.value[t]), 1))], 10, vi)) : H("", !0)], 64))), 64))]),
			c.value?.event.kind === "image" ? (V(), J(Nr, {
				key: 2,
				store: e.store,
				step: c.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : c.value?.event.kind === "item" ? (V(), J(Wr, {
				key: c.value.index,
				item: c.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : c.value?.event.kind === "challenge" ? (V(), J(ei, {
				key: c.value.index,
				challenge: c.value.event,
				floor: c.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : c.value?.event.kind === "mahjong" ? (V(), J(ci, {
				key: c.value.index,
				mahjong: c.value.event,
				floor: c.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : H("", !0),
			E(Nn)(c.value?.event) && !E(r) ? (V(), W("div", xi, [o[2] ||= K("div", { class: "igs-dialog-gradient-veil" }, null, -1), K("div", {
				ref_key: "dialogEl",
				ref: h,
				class: "igs-dialog",
				"data-igs-dialog-skin": m.value,
				"data-igs-has-speaker": d.value ? "1" : void 0,
				"data-igs-kind": c.value?.event.kind === "say" || c.value?.event.kind === "thought" || c.value?.event.kind === "narration" ? c.value.event.kind : void 0
			}, [
				d.value ? (V(), W("div", Ci, A(d.value), 1)) : H("", !0),
				K("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": p.value ? "running" : "complete"
				}, [U(A(f.value[0]), 1), f.value[1] ? (V(), W("span", Ti, A(f.value[1]), 1)) : H("", !0)], 8, wi),
				o[1] ||= K("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (V(), W("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= P(() => {}, ["stop"])
				}, [(V(!0), W(q, null, R(i.value, (e) => (V(), J(kr, {
					id: e.id,
					key: e.id,
					ctx: E(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Ei)) : H("", !0)
			], 8, Si)])) : H("", !0)
		]));
	}
}), Oi = { class: "stgal-nvl-side stgal-nvl-side-left" }, ki = ["data-stgal-actor"], Ai = ["src", "alt"], ji = { key: 1 }, Mi = {
	key: 0,
	class: "stgal-nvl-name"
}, Ni = ["data-igs-typewriter"], Pi = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Fi = { class: "stgal-nvl-side stgal-nvl-side-right" }, Ii = ["data-stgal-actor"], Li = ["src", "alt"], Ri = { key: 1 }, zi = /* @__PURE__ */ G({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = me(gr).ctx.playback, r = B(() => t.store.slots.value), i = B(() => t.store.visibleHistory.value), a = B(() => t.store.current.value), o = B(() => {
			let e = a.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), s = O(null);
		Y(() => t.store.cursor.value, async () => {
			await z(), s.value?.scrollTo({ top: s.value.scrollHeight });
		});
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function l(e) {
			return n.typedParts(e);
		}
		return (t, a) => (V(), W("div", {
			class: "stgal-nvl",
			onClick: a[0] ||= (e) => E(n).advance()
		}, [
			e.store.backgroundUrl.value ? (V(), W("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: j({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : H("", !0),
			K("div", Oi, [r.value.left ? (V(), W("div", {
				key: 0,
				class: D(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": o.value === r.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(r.value.left)
				}]),
				"data-stgal-actor": r.value.left
			}, [e.store.spriteUrl(r.value.left) ? (V(), W("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value.left),
				alt: r.value.left,
				draggable: "false"
			}, null, 8, Ai)) : (V(), W("span", ji, A(r.value.left), 1))], 10, ki)) : H("", !0)]),
			K("div", {
				ref_key: "streamRef",
				ref: s,
				class: "stgal-nvl-stream"
			}, [(V(!0), W(q, null, R(i.value, (t) => (V(), W("div", {
				key: t.index,
				class: D(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [c(t) ? (V(), W("span", Mi, A(c(t)), 1)) : H("", !0), t.event.kind === "image" ? (V(), J(Nr, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (V(), J(Wr, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (V(), J(ei, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (V(), J(ci, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (V(), W("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? E(n).isTyping.value ? "running" : "complete" : void 0
			}, [U(A(l(t)[0]), 1), l(t)[1] ? (V(), W("span", Pi, A(l(t)[1]), 1)) : H("", !0)], 8, Ni))], 2))), 128))], 512),
			K("div", Fi, [r.value.right ? (V(), W("div", {
				key: 0,
				class: D(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": o.value === r.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(r.value.right)
				}]),
				"data-stgal-actor": r.value.right
			}, [e.store.spriteUrl(r.value.right) ? (V(), W("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value.right),
				alt: r.value.right,
				draggable: "false"
			}, null, 8, Li)) : (V(), W("span", Ri, A(r.value.right), 1))], 10, Ii)) : H("", !0)])
		]));
	}
}), Bi = { class: "stgal-log" }, Vi = ["data-read", "onClick"], Hi = {
	key: 0,
	class: "stgal-log-name"
}, Ui = {
	key: 5,
	class: "stgal-log-text"
}, Wi = /* @__PURE__ */ G({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = B(() => t.store.steps.value.filter(Mt));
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
		return (t, o) => (V(), W("div", Bi, [(V(!0), W(q, null, R(n.value, (t) => (V(), W("div", {
			key: t.index,
			class: D(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration",
				"stgal-log-entry-unread": !e.store.isStepRead(t)
			}]),
			"data-read": e.store.isStepRead(t) ? "1" : "0",
			onClick: (e) => a(t.index)
		}, [r(t) ? (V(), W("span", Hi, A(r(t)), 1)) : H("", !0), t.event.kind === "image" ? (V(), J(Nr, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (V(), J(Wr, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : t.event.kind === "challenge" ? (V(), J(ei, {
			key: 3,
			challenge: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (V(), J(ci, {
			key: 4,
			mahjong: t.event,
			floor: t.floor,
			variant: "inline"
		}, null, 8, ["mahjong", "floor"])) : (V(), W("span", Ui, A(i(t)), 1))], 10, Vi))), 128))]));
	}
}), Gi = { class: "stgal-resume-label" }, Ki = 8e3, qi = /* @__PURE__ */ G({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = B(() => t.store.resumeOffer.value), r = O(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = B(() => t.store.indexTab.value ? null : n.value);
		return Y(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), Ki), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), ge(a), (t, n) => (V(), J(ue, { name: "stgal-resume" }, {
			default: fe(() => [s.value ? (V(), W("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= P(() => {}, ["stop"])
			}, [
				K("span", Gi, [
					n[3] ||= U("上次读到", -1),
					K("b", null, "第 " + A(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (V(), W(q, { key: 0 }, [U(" · 第 " + A(s.value.page + 1) + " 页", 1)], 64)) : H("", !0)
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
			], 512)) : H("", !0)]),
			_: 1
		}));
	}
}), Ji = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, Yi = /* @__PURE__ */ G({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = O(""), i = null;
		return Y(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), ge(() => {
			i && clearTimeout(i);
		}), (e, t) => (V(), J(ue, { name: "stgal-notice" }, {
			default: fe(() => [r.value ? (V(), W("div", Ji, A(r.value), 1)) : H("", !0)]),
			_: 1
		}));
	}
}), Xi = ["data-drawer"], Zi = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, Qi = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, $i = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, ea = ["disabled"], ta = ["disabled"], na = ["disabled", "title"], ra = ["disabled"], ia = { class: "stgal-floors-tools" }, aa = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, oa = ["value"], sa = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, ca = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], la = { class: "stgal-floors-chapter-name" }, ua = { "aria-hidden": "true" }, da = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], fa = { class: "stgal-floors-no" }, pa = { class: "stgal-floors-copy" }, ma = { class: "stgal-floors-who" }, ha = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, ga = {
	key: 1,
	class: "stgal-floors-mark"
}, _a = { class: "stgal-floors-text" }, va = ["aria-label"], ya = {
	key: 2,
	class: "stgal-floors-empty"
}, ba = ["data-stgal-recall-floor"], xa = { class: "stgal-floors-head" }, Sa = ["aria-expanded"], Ca = { class: "stgal-floors-meta" }, wa = { key: 0 }, Ta = { key: 1 }, Ea = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], Da = {
	key: 0,
	class: "stgal-recall-name"
}, Oa = { class: "stgal-recall-text" }, ka = {
	key: 1,
	class: "stgal-floors-empty"
}, Aa = { class: "stgal-floors-nav" }, ja = ["disabled"], Ma = ["disabled"], Na = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, Pa = 28, Fa = /* @__PURE__ */ G({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = xn(Date.now()), i = O(_n());
		Y(i, (e) => vn(e));
		let a = O(/* @__PURE__ */ new Set()), o = B(() => n.indexFloors.value), s = B(() => new Map(o.value.map((e) => [e.floor, e]))), c = B(() => Tn(o.value, i.value, a.value, r)), l = B(() => En(c.value)), u = B(() => n.position.value?.floor ?? -1), d = B(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = O(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = O(""), m = B(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = B(() => {
			let e = [], t = d.value;
			e.push(t >= 0 ? `上次 第 ${t} 楼` : "还没有阅读记录"), n.readVersion.value;
			let r = n.progress.far();
			r && e.push(`最远 第 ${r.floor} 楼`);
			let i = o.value[o.value.length - 1];
			return i && e.push(`最新 第 ${i.floor} 楼`), e.join(" · ");
		}), g = O(null), _ = O(0), v = O(400), y = 0;
		function b() {
			y ||= requestAnimationFrame(() => {
				y = 0, _.value = g.value?.scrollTop ?? 0;
			});
		}
		let x = B(() => Dn(l.value.offsets, l.value.total, _.value, v.value)), S = B(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		ve(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), z(() => w(f.value));
		}), ge(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = On(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - yn.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		Y(i, () => void z(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let k = O(t.narrow);
		Y(() => t.narrow, (e) => {
			k.value = e;
		});
		function M(e) {
			k.value = e, e && z(() => w(f.value));
		}
		let N = null;
		function ee(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			N = k.value || n.clientX - r <= Pa ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function te(e) {
			if (!N) return;
			let t = e.changedTouches[0], n = N;
			if (N = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !k.value ? M(!0) : r < 0 && k.value && M(!1));
		}
		function ne(e) {
			f.value = e, p.value = "", t.narrow && (k.value = !1);
		}
		let re = O("");
		function ie() {
			let e = String(re.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = jn(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = kn(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, z(() => w(s.floor));
		}
		let ae = B(() => n.farUnreadFloor.value), oe = B(() => d.value >= 0), I = B(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ce = B(() => n.position.value?.floor === f.value ? n.position.value.page : -1), le = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function ue(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function de(e) {
			let t = I.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, z(() => w(n.floor)));
		}
		let fe = O(null);
		return Y(f, () => void z(() => {
			let e = fe.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (V(), W("div", {
			class: D(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && k.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? k.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ee,
			onTouchendPassive: te
		}, [
			K("aside", Zi, [
				K("p", Qi, A(h.value), 1),
				K("div", $i, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !oe.value,
						onClick: _[0] ||= (e) => E(n).indexJump("resume")
					}, "续读", 8, ea),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => E(n).indexJump("first")
					}, "第一楼", 8, ta),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: ae.value == null,
						title: ae.value == null ? "没有未读的楼" : `第 ${ae.value} 楼`,
						onClick: _[2] ||= (e) => E(n).indexJump("unread")
					}, "最远未读", 8, na),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => E(n).indexJump("latest")
					}, "最新", 8, ra)
				]),
				K("div", ia, [K("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: P(ie, ["prevent"])
				}, [_[12] ||= K("svg", {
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
				}), K("path", { d: "m20 20-3.5-3.5" })], -1), L(K("input", {
					"onUpdate:modelValue": _[4] ||= (e) => re.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[se, re.value]])], 32), K("label", aa, [_[13] ||= K("span", { class: "stgal-sr" }, "楼层分组", -1), L(K("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(V(!0), W(q, null, R(E(mn), ([e, t]) => (V(), W("option", {
					key: e,
					value: e
				}, A(t), 9, oa))), 128))], 512), [[F, i.value]])])]),
				p.value ? (V(), W("p", sa, A(p.value), 1)) : H("", !0),
				c.value.length ? (V(), W("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [K("div", {
					class: "stgal-floors-inner",
					style: j({ height: `${l.value.total}px` })
				}, [(V(!0), W(q, null, R(S.value, (e) => (V(), W(q, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (V(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: j({
						top: `${e.top}px`,
						height: `${E(yn).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					K("span", la, A(e.row.name), 1),
					K("small", null, A(e.row.count) + " 楼", 1),
					K("i", ua, A(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, ca)) : (V(), W("button", {
					key: 1,
					type: "button",
					class: D(["stgal-floors-row stgal-floors-floor", [`is-${E(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: j({
						top: `${e.top}px`,
						height: `${E(yn).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": E(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => ne(e.row.floor)
				}, [
					K("span", fa, A(e.row.floor), 1),
					K("span", pa, [K("span", ma, [K("b", null, A(E(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (V(), W("small", ha, "当前")) : e.row.floor === d.value ? (V(), W("small", ga, "书签")) : H("", !0)]), K("span", _a, A(E(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					E(n).floorState(e.row.floor) === "read" ? H("", !0) : (V(), W("i", {
						key: 0,
						class: D(["stgal-floors-dot", `is-${E(n).floorState(e.row.floor)}`]),
						"aria-label": le[E(n).floorState(e.row.floor)]
					}, null, 10, va))
				], 14, da))], 64))), 128))], 4)], 544)) : (V(), W("p", ya, "没有可读的楼层"))
			]),
			e.narrow ? (V(), W("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => M(!1)
			})) : H("", !0),
			I.value ? (V(), W("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": I.value.floor
			}, [
				K("header", xa, [
					e.narrow ? (V(), W("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": k.value,
						onClick: _[7] ||= (e) => M(!k.value)
					}, [..._[14] ||= [K("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [K("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), U("楼层 ", -1)]], 8, Sa)) : H("", !0),
					K("p", Ca, [
						K("span", null, "第 " + A(I.value.floor) + " 楼", 1),
						I.value.place ? (V(), W("span", wa, A(I.value.place), 1)) : H("", !0),
						I.value.day ? (V(), W("span", Ta, A(E(Cn)(I.value.day, E(r))), 1)) : H("", !0),
						K("span", { class: D(`is-${I.value.state}`) }, A(le[I.value.state]), 3)
					]),
					K("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => E(n).jumpTo(E(n).floorStart(I.value.floor))
					}, "阅读")
				]),
				I.value.lines.length ? (V(), W("ol", {
					key: 0,
					ref_key: "recallEl",
					ref: fe,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(V(!0), W(q, null, R(I.value.lines, (e) => (V(), W("li", { key: e.index }, [K("button", {
					type: "button",
					class: D(["stgal-recall-line", {
						"is-unread": !ue(I.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ce.value ? "true" : void 0,
					onClick: (t) => E(n).jumpTo(e.index)
				}, [e.label ? (V(), W("b", Da, A(e.label), 1)) : H("", !0), K("span", Oa, A(e.text), 1)], 10, Ea)]))), 128))], 512)) : (V(), W("p", ka, "这楼没有可读的文字")),
				K("footer", Aa, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: I.value.pos <= 0,
						onClick: _[9] ||= (e) => de(-1)
					}, "← 上一楼", 8, ja),
					K("span", null, A(I.value.pos + 1) + " / " + A(o.value.length), 1),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: I.value.pos >= o.value.length - 1,
						onClick: _[10] ||= (e) => de(1)
					}, "下一楼 →", 8, Ma)
				])
			], 8, ba)) : (V(), W("div", Na, [
				e.narrow ? (V(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[11] ||= (e) => M(!0)
				}, "楼层")) : H("", !0),
				_[15] ||= K("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				K("h3", null, A(m.value) + " / " + A(o.value.length) + " 楼", 1),
				_[16] ||= K("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, Xi));
	}
}), Ia = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, La = { class: "stgal-saves-side" }, Ra = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, za = ["disabled"], Ba = ["disabled", "title"], Va = { "data-stgal-save-count": "" }, Ha = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, Ua = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], Wa = ["src"], Ga = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, Ka = { class: "stgal-saves-copy" }, qa = {
	key: 0,
	class: "stgal-saves-tag"
}, Ja = {
	key: 1,
	class: "stgal-saves-empty"
}, Ya = ["data-stgal-detail"], Xa = { class: "stgal-saves-hero" }, Za = ["src"], Qa = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, $a = { class: "stgal-saves-meta" }, eo = { key: 0 }, to = {
	key: 1,
	class: "stgal-saves-title"
}, no = {
	key: 2,
	class: "stgal-saves-head"
}, ro = {
	key: 3,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, io = {
	key: 4,
	class: "stgal-saves-actions"
}, ao = ["disabled"], oo = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, so = /* @__PURE__ */ G({
	__name: "SaveSlotsPane",
	props: { store: {} },
	setup(e) {
		let t = e, n = B(() => {
			let e = t.store.quickSlot.value;
			return [...e ? [{
				...e,
				isQuick: !0
			}] : [], ...t.store.saveSlots.value.map((e) => ({
				...e,
				isQuick: !1
			}))];
		}), r = B(() => t.store.saveSlots.value.length), i = B(() => r.value >= 10), a = B(() => !!t.store.position.value), o = O(""), s = B(() => n.value.find((e) => e.key === o.value) ?? null);
		Y(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = O(""), l = O(!1), u = O(""), d = O(null);
		Y(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : Fn(e);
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
			t.store.quickSave() && (o.value = Zt);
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
			l.value &&= (t.store.renameSlot(e.key, u.value === Fn(e) ? "" : u.value), !1);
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
		return (t, p) => (V(), W("div", Ia, [K("aside", La, [K("div", Ra, [K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, za), K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[9] ||= U(" 存到新档位", -1), K("small", Va, A(r.value) + "/" + A(E(10)), 1)], 8, Ba)]), n.value.length ? (V(), W("ol", Ha, [(V(!0), W(q, null, R(n.value, (t) => (V(), W("li", { key: t.key }, [K("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (V(), W("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, Wa)) : (V(), W("span", Ga)), K("span", Ka, [K("strong", null, [t.isQuick ? (V(), W("i", qa, "快速")) : H("", !0), U(A(f(t)), 1)]), K("small", null, A(E(Fn)(t)) + " · " + A(m(t.at)), 1)])], 8, Ua)]))), 128))])) : (V(), W("p", Ja, "还没有存档"))]), s.value ? (V(), W("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			K("div", Xa, [e.store.thumbUrl(s.value.thumb) ? (V(), W("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, Za)) : (V(), W("span", Qa))]),
			K("p", $a, [
				K("span", null, A(E(Fn)(s.value)), 1),
				s.value.place ? (V(), W("span", eo, A(s.value.place), 1)) : H("", !0),
				K("span", null, A(m(s.value.at)), 1)
			]),
			l.value ? L((V(), W("input", {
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
			}, null, 544)), [[se, u.value]]) : (V(), W("h3", to, A(f(s.value)), 1)),
			s.value.head ? (V(), W("p", no, A(s.value.head), 1)) : H("", !0),
			c.value ? (V(), W("div", ro, [
				K("span", null, A(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				K("button", {
					type: "button",
					class: D(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[3] ||= (e) => S(s.value)
				}, A(c.value === "delete" ? "删除" : "覆盖"), 3),
				K("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[4] ||= (e) => c.value = ""
				}, "取消")
			])) : (V(), W("div", io, [
				K("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-primary",
					"data-stgal-act": "read",
					onClick: p[5] ||= (e) => v(s.value)
				}, "阅读"),
				K("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rename",
					onClick: p[6] ||= (e) => y(s.value)
				}, "改名"),
				K("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "overwrite",
					disabled: !a.value,
					onClick: p[7] ||= (e) => c.value = "overwrite"
				}, "覆盖", 8, ao),
				K("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[8] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, Ya)) : (V(), W("div", oo, [p[10] ||= K("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), K("p", null, A(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), co = ["data-tab"], lo = { class: "stgal-ix-bar" }, uo = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, fo = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], po = 640, mo = /* @__PURE__ */ G({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = O(null), n = O(typeof window < "u" && window.innerWidth <= po), r = null;
		ve(() => {
			if (z(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= po);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), ge(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (V(), W("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= P((t) => e.store.closeIndex(), ["self"]), a[2] ||= P(() => {}, ["stop"])]
		}, [K("section", {
			ref_key: "el",
			ref: t,
			class: D(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [K("header", lo, [
			a[3] ||= K("b", { class: "stgal-ix-title" }, "目录", -1),
			K("div", uo, [(V(), W(q, null, R(i, ([t, n]) => K("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, A(n), 9, fo)), 64))]),
			K("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (V(), J(Fa, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (V(), J(so, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, co));
	}
}), ho = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], go = { class: "stgal-stage-bar" }, _o = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, vo = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, yo = { id: "igs-bar-btns" }, bo = { id: "igs-bar-pinned" }, xo = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], So = ["innerHTML"], Co = { class: "stgal-stage-body" }, wo = {
	key: 2,
	class: "stgal-empty"
}, To = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Eo = ["data-igs-dialog-skin"], Do = /* @__PURE__ */ G({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = zn(n.host, n.settings), a = he(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = B(() => [i.slots.value.left, i.slots.value.right]);
		Y([
			i.steps,
			i.cursor,
			ze
		], () => ze.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let l = B(() => c(x.value)), u = O(null);
		Y([u, () => l.value.id], ([e], t, n) => {
			e && n(_(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = B(() => l.value.dread === void 0 ? void 0 : String(l.value.dread)), f = O(b());
		Y(f, (e) => g(e));
		let p = O(!1), m = B(() => i.layout.value === "adv");
		Y(() => i.layout.value, () => {
			p.value = !1;
		});
		let v = () => !!document.querySelector(".stgal-gallery-overlay"), y = ar({
			host: n.host,
			store: i,
			dialogHidden: p,
			overlayOpen: () => i.indexTab.value !== "" || v(),
			pageActive: () => document.visibilityState !== "hidden"
		}), S = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: p,
			hasDialog: m,
			playback: y
		}, w = B(() => y.skip.value ? y.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : y.auto.value ? y.pause.value ? `自动播放 · ${rr[y.pause.value]}` : "自动播放" : ""), T = B(() => C({
			settings: n.settings.toolbar,
			available: (e) => hr(e, S),
			dialogShown: m.value && !p.value && Nn(i.current.value?.event)
		}));
		_e(gr, {
			ctx: S,
			placement: T,
			align: B(() => n.settings.toolbar.dialogBarAlign)
		});
		let k = O(null);
		function j() {
			let e = u.value, t = k.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = h(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		Y([u, () => l.value.id], () => void z(j), { flush: "post" });
		let M = B(() => {
			switch (i.layout.value) {
				case "nvl": return zi;
				case "log": return Wi;
				default: return Di;
			}
		}), N = O(null), ee = i.layout.value === "log" ? "adv" : i.layout.value;
		function te(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return p.value ? p.value = !1 : y.advance(), !0;
				case "force-skip": return y.toggleSkip("all"), !0;
				case "log": return i.layout.value === "log" ? i.setLayout(ee) : (ee = i.layout.value, i.setLayout("log")), !0;
				case "turn-first": return i.indexJump("first");
				case "turn-latest": return i.jumpToEnd(), !0;
			}
			let t = mr.get(e);
			return !t?.run || !hr(e, S) || t.disabled?.(S) ? !1 : (t.run(S), !0);
		}
		function ne(e) {
			if (v()) return;
			let t = dr(e, N.value);
			t && (i.indexTab.value ? t === "close" && (e.preventDefault(), i.closeIndex()) : (e.preventDefault(), te(t)));
		}
		let re = null;
		function ie() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		return ve(() => {
			i.refresh(), re = Re(n.host, () => void i.refresh()), document.addEventListener("keydown", ne), document.addEventListener("visibilitychange", ie), N.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", i.flushProgress);
		}), ge(() => {
			y.dispose(), i.flushProgress(), ze.value?.stop(), re?.(), document.removeEventListener("keydown", ne), document.removeEventListener("visibilitychange", ie), window.removeEventListener("pagehide", i.flushProgress);
		}), (e, t) => (V(), W("div", {
			ref_key: "overlayEl",
			ref: N,
			class: "stgal-overlay",
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [K("div", {
			ref_key: "stageEl",
			ref: u,
			class: D(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !f.value,
				"igs-dialog-hidden": p.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value,
			"data-stgal-auto": E(y).auto.value ? "1" : void 0,
			"data-stgal-skip": E(y).skip.value || void 0,
			"data-stgal-pause": E(y).pause.value || void 0
		}, [K("header", go, [
			t[2] ||= K("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			w.value ? (V(), W("span", _o, A(w.value), 1)) : H("", !0),
			K("div", vo, [
				L(K("div", yo, [(V(!0), W(q, null, R(T.value.top, (e) => (V(), J(kr, {
					id: e.id,
					key: e.id,
					ctx: S,
					"group-start": e.groupStart
				}, null, 8, ["id", "group-start"]))), 128))], 512), [[ce, !f.value]]),
				K("div", bo, [(V(!0), W(q, null, R(T.value.pinned, (e) => (V(), J(kr, {
					id: e.id,
					key: e.id,
					ctx: S,
					"group-start": e.groupStart
				}, null, 8, ["id", "group-start"]))), 128))]),
				K("button", {
					type: "button",
					class: "igs-icon-btn",
					"data-act": "toggle-bar",
					title: f.value ? "展开工具栏" : "收起工具栏",
					"aria-label": f.value ? "展开工具栏" : "收起工具栏",
					"aria-expanded": !f.value,
					onClick: t[0] ||= (e) => f.value = !f.value,
					innerHTML: E(Z).toggleBar
				}, null, 8, xo),
				K("button", {
					type: "button",
					class: "igs-icon-btn",
					"data-act": "close",
					title: "退出",
					"aria-label": "退出",
					onClick: t[1] ||= (e) => r("close"),
					innerHTML: E(Z).close
				}, null, 8, So)
			])
		]), K("main", Co, [
			t[4] ||= K("div", {
				class: "igs-click-layer",
				"aria-hidden": "true"
			}, null, -1),
			o ? (V(), J(E(a), {
				key: 0,
				scene: E(i).scene.value,
				cast: s.value
			}, null, 8, ["scene", "cast"])) : H("", !0),
			(V(), J(de(M.value), { store: E(i) }, null, 8, ["store"])),
			pe(qi, { store: E(i) }, null, 8, ["store"]),
			pe(Yi, { store: E(i) }, null, 8, ["store"]),
			E(i).indexTab.value ? (V(), J(mo, {
				key: 1,
				store: E(i)
			}, null, 8, ["store"])) : H("", !0),
			E(i).steps.value.length ? H("", !0) : (V(), W("div", wo, "当前聊天没有可演出的内容。")),
			K("div", To, [K("div", {
				ref_key: "probeEl",
				ref: k,
				class: "igs-dialog",
				"data-igs-dialog-skin": l.value.id
			}, [...t[3] ||= [K("div", { class: "igs-text" }, "　", -1)]], 8, Eo)])
		])], 10, ho)], 512));
	}
}), Oo = "stgal-root", ko = null;
function Ao(e, t) {
	if (document.getElementById(Oo)) return;
	let n = document.createElement("div");
	n.id = Oo, document.body.appendChild(n), ko = I(Do, {
		host: e,
		settings: t,
		onClose: () => jo()
	}), ko.mount(n);
}
function jo() {
	ko &&= (ko.unmount(), null), document.getElementById(Oo)?.remove();
}
// src/host/power.ts
var Mo = /* @__PURE__ */ new Set();
function No(e) {
	return Mo.add(e), () => Mo.delete(e);
}
async function Po(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, S(e), n || jo();
		for (let e of Mo) e(n);
		await Ot(e, t), await Ze({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var Fo = "stgal-qr", Io = "ST-Gal", Lo = null, Ro = null;
function zo() {
	Ro?.remove(), Ro = null;
}
function Bo(e, t) {
	zo();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", zo);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), zo(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), Ro = n;
}
function Vo() {
	let e = document.getElementById("extensions-settings-button")?.querySelector(".drawer-toggle"), t = document.getElementById("rm_extensions_block");
	e && t && !t.classList.contains("openDrawer") && e.click();
	let n = document.getElementById("stgal-settings-panel"), r = n?.querySelector(".inline-drawer-content");
	n && r && getComputedStyle(r).display === "none" && n.querySelector(".inline-drawer-toggle")?.click(), setTimeout(() => n?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	}), 300);
}
function Ho() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Uo(e, t, n) {
	let r = document.createElement("div");
	r.id = Fo, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${Io}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void Po(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void Po(e, t, !0)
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
			run: Vo
		}
	];
	return i.addEventListener("click", (e) => {
		t.enabled ? n.openReader() : Bo(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), Bo(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Bo(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function Wo(e, t, n) {
	let r = document.getElementById(Fo);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Ho();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Uo(e, t, n))));
}
function Go(e, t, n) {
	if (Lo) return;
	let r = () => Wo(e, t, n);
	Lo = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && Lo.observe(i, {
		childList: !0,
		subtree: !0
	}), Lo.observe(document.body, { childList: !0 }), No(() => document.getElementById(Fo)?.stgalSync?.()), r();
}
function Ko(e, t, n) {
	Wo(e, t, n);
}
// src/ui/draw-panel.ts
function qo(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Jo(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${qo(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${qo(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${qo(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${qo(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Yo(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of we()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : qo(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Me();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = De(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${qo(e.version)} 可用 · 白名单 ${qo(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Me();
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
			await Ae(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await Ee(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${qo(e.message)}</small>`;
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
			let r = await Ie(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && oe(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${qo(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), Ee(t).then(o);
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
// src/ui/playback-panel.ts
function Xo(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function Zo() {
	let e = Xn.value, t = or.map((e) => `<tr><td>${e.keys.map(lr).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${Xo("typeSpeed", "打字速度", Bn, e.typeSpeed)}
        ${Xo("autoSpeed", "自动播放速度", Hn, e.autoSpeed)}
        ${Xo("skipMode", "跳过", Wn, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function Qo(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Zn({ [n]: t.value });
	});
}
// src/studio/cutout.ts
var $o = {
	tolerance: 40,
	feather: !0
};
function es(e, t, n) {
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
function ts(e, t, n, r = $o) {
	let [i, a, o] = es(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function ns(e, t = $o) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return ts(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function rs(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function is(e, n, r, i, a, o, c) {
	let l = s(n, r), u = await ke(e, {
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
		blob: a ? await ns(u.blob, a) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: l,
		channel: u.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var as = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, os = { class: "stgal-studio-head" }, ss = { class: "stgal-studio-card" }, cs = { class: "stgal-studio-form" }, ls = { class: "stgal-studio-row" }, us = ["value"], ds = ["value"], fs = { class: "stgal-studio-row" }, ps = { class: "stgal-studio-row stgal-studio-row-top" }, ms = { class: "stgal-studio-row" }, hs = { class: "stgal-studio-row" }, gs = ["disabled"], _s = { class: "stgal-studio-row" }, vs = ["disabled"], ys = { class: "stgal-studio-moods" }, bs = ["value"], xs = { class: "stgal-studio-actions" }, Ss = ["disabled"], Cs = ["disabled"], ws = ["disabled"], Ts = { "data-stgal-studio-mode": "" }, Es = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Ds = { class: "stgal-studio-grid" }, Os = ["data-stgal-studio-cell", "data-stgal-studio-state"], ks = { class: "stgal-studio-thumb" }, As = ["src", "alt"], js = { key: 1 }, Ms = {
	key: 2,
	class: "stgal-studio-error"
}, Ns = { key: 3 }, Ps = { class: "stgal-studio-cell-bar" }, Fs = { key: 0 }, Is = ["onUpdate:modelValue"], Ls = ["disabled", "onClick"], Rs = "平和", zs = /* @__PURE__ */ G({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = _t(n.host)[0] ?? "", o = n.settings.studio, s = O(o.dna[0]?.name ?? ""), c = k(structuredClone(o.dna[0] ?? l(""))), u = O([...o.moods]), d = k(/* @__PURE__ */ new Map()), f = O(!1), p = O(""), m = O(null), h = O(""), g = null, _ = (e) => {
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
		}, v = B(() => [...d].filter(([, e]) => e.state === "done" && e.keep && e.blob)), y = B(() => !f.value && !!c.name.trim() && !!c.appearance.trim());
		function b() {
			let e = T(c);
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
		function w() {
			c.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function D() {
			let e = await Pe(n.settings);
			m.value = e ? e.img2img : null, h.value = e?.label ?? "";
		}
		let j = B(() => m.value === null ? "没有可用的出图通道" : m.value ? `图生图差分（${h.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${h.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function M(e) {
			let t = d.get(Rs);
			return t?.state === "done" && t.raw && t.key === rs(e) ? t.raw : null;
		}
		async function N(e, t) {
			let r = _(e);
			r.state = "running", r.error = "";
			try {
				let i = T(c);
				if (!i) throw Error("请先填写角色名");
				let a = o.cutout ? {
					tolerance: o.tolerance,
					feather: !0
				} : null, s = e !== Rs && m.value ? M(i) : null;
				if (e !== Rs && m.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: o.strength
				} : void 0, u = await is(n.settings, i, e, t, a, g?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: rs(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function te(e, t) {
			if (y.value) {
				b(), f.value = !0, p.value = "", g = new AbortController();
				try {
					await D();
					for (let n of e) if (g.signal.aborted || (await N(n, t(n)), n === Rs && m.value && _(n).state !== "done")) break;
				} finally {
					f.value = !1, g = null;
				}
			}
		}
		let ne = () => te([Rs], () => 0);
		function re() {
			let e = T(c), t = u.value.filter((e) => e !== Rs && _(e).state !== "done");
			return te(!e || !M(e) || u.value.includes(Rs) && _(Rs).state !== "done" ? [Rs, ...t] : t, () => 0);
		}
		async function ie(e) {
			await te([e], () => _(e).attempt + 1), e === Rs && m.value && [...d].some(([e, t]) => e !== Rs && t.state === "done") && (p.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ae = () => g?.abort();
		async function oe() {
			if (!f.value && a && v.value.length) {
				b(), f.value = !0;
				try {
					let e = v.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ee(a, c.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: a } })), p.value = `已写入「${a}」图包：${c.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					p.value = `写入失败：${e?.message ?? e}`;
				} finally {
					f.value = !1;
				}
			}
		}
		return Y(u, () => {
			o.moods = [...u.value], S(n.host);
		}), ve(() => void D()), ge(() => {
			g?.abort(), x();
		}), (t, n) => (V(), W("div", as, [
			K("header", os, [
				n[15] ||= K("b", null, "立绘工坊", -1),
				K("span", ss, "写入角色卡：" + A(E(a) || "（未打开角色聊天）"), 1),
				K("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			K("section", cs, [
				K("div", ls, [n[17] ||= K("label", null, "已存角色", -1), K("select", {
					value: s.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => C(e.target.value)
				}, [n[16] ||= K("option", { value: "" }, "（新角色）", -1), (V(!0), W(q, null, R(E(o).dna, (e) => (V(), W("option", {
					key: e.name,
					value: e.name
				}, A(e.name), 9, ds))), 128))], 40, us)]),
				K("div", fs, [n[18] ||= K("label", null, "角色名", -1), L(K("input", {
					"onUpdate:modelValue": n[2] ||= (e) => c.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[se, c.name]])]),
				K("div", ps, [n[19] ||= K("label", null, "外观标签", -1), L(K("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => c.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[se, c.appearance]])]),
				K("div", ms, [n[20] ||= K("label", null, "负面词", -1), L(K("input", {
					"onUpdate:modelValue": n[4] ||= (e) => c.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[se, c.negativePrompt]])]),
				K("div", hs, [
					n[21] ||= K("label", null, "尺寸", -1),
					L(K("input", {
						"onUpdate:modelValue": n[5] ||= (e) => c.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						se,
						c.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= K("span", null, "×", -1),
					L(K("input", {
						"onUpdate:modelValue": n[6] ||= (e) => c.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						se,
						c.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= K("label", null, "种子", -1),
					L(K("input", {
						"onUpdate:modelValue": n[7] ||= (e) => c.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						se,
						c.seed,
						void 0,
						{ number: !0 }
					]]),
					K("button", {
						type: "button",
						title: "换一个种子",
						disabled: f.value,
						onClick: w
					}, "🎲", 8, gs)
				]),
				K("div", _s, [
					K("label", null, [L(K("input", {
						"onUpdate:modelValue": n[8] ||= (e) => E(o).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => E(S)(e.host)
					}, null, 544), [[le, E(o).cutout]]), n[24] ||= U(" 抠除纯色背景", -1)]),
					n[25] ||= K("label", null, "容差", -1),
					L(K("input", {
						"onUpdate:modelValue": n[10] ||= (e) => E(o).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => E(S)(e.host)
					}, null, 544), [[
						se,
						E(o).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= K("label", null, "差分强度", -1),
					L(K("input", {
						"onUpdate:modelValue": n[12] ||= (e) => E(o).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: m.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => E(S)(e.host)
					}, null, 40, vs), [[
						se,
						E(o).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				K("div", ys, [(V(!0), W(q, null, R(E(i), (e) => (V(), W("label", { key: e }, [L(K("input", {
					"onUpdate:modelValue": n[14] ||= (e) => u.value = e,
					type: "checkbox",
					value: e
				}, null, 8, bs), [[le, u.value]]), U(" " + A(e), 1)]))), 128))]),
				K("div", xs, [
					K("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "base",
						onClick: ne
					}, "试画底图（平和）", 8, Ss),
					K("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "all",
						onClick: re
					}, "批量生成所选表情", 8, Cs),
					f.value ? (V(), W("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ae
					}, "停止")) : H("", !0),
					K("button", {
						type: "button",
						disabled: f.value || !E(a) || !v.value.length,
						"data-stgal-studio-action": "commit",
						onClick: oe
					}, " 写入图包（" + A(v.value.length) + "） ", 9, ws)
				]),
				K("small", Ts, A(j.value), 1),
				p.value ? (V(), W("div", Es, A(p.value), 1)) : H("", !0)
			]),
			K("section", Ds, [(V(!0), W(q, null, R(u.value, (e) => (V(), W("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": _(e).state
			}, [K("div", ks, [_(e).url ? (V(), W("img", {
				key: 0,
				src: _(e).url,
				alt: e
			}, null, 8, As)) : _(e).state === "running" ? (V(), W("span", js, "出图中…")) : _(e).state === "error" ? (V(), W("span", Ms, A(_(e).error), 1)) : (V(), W("span", Ns, "未生成"))]), K("div", Ps, [
				K("b", null, A(e), 1),
				_(e).state === "done" ? (V(), W("label", Fs, [L(K("input", {
					"onUpdate:modelValue": (t) => _(e).keep = t,
					type: "checkbox"
				}, null, 8, Is), [[le, _(e).keep]]), n[27] ||= U(" 保留", -1)])) : H("", !0),
				K("button", {
					type: "button",
					disabled: !y.value,
					title: "换种子重画这一张",
					onClick: (t) => ie(e)
				}, "↻", 8, Ls)
			])], 8, Os))), 128))])
		]));
	}
}), Bs = "stgal-studio-root", Vs = null;
function Hs(e, t) {
	if (Vs) return;
	let n = document.createElement("div");
	n.id = Bs, n.className = "stgal-studio-overlay", document.body.appendChild(n), Vs = I(zs, {
		host: e,
		settings: t,
		onClose: Us
	}), Vs.mount(n);
}
function Us() {
	Vs?.unmount(), Vs = null, document.getElementById(Bs)?.remove();
}
// src/ui/settings-panel.ts
var Ws = "stgal-settings-panel";
function Gs(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ks(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function qs(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Js(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Ws)) return;
	let i = document.createElement("div");
	i.id = Ws, i.innerHTML = `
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
                <div data-stgal="theme">${yr(t)}</div>
                <hr>
                <div data-stgal="playback">${Zo()}</div>
                <hr>
                <div data-stgal="draw">${Jo(t)}</div>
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
		Po(e, t, n.target.checked);
	}), No((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, S(e), Ko(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, tt(t), S(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, S(e), Ot(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), S(e), Ot(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, S(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, S(e), Ze({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, S(e), qe.value?.refresh();
	}), a("mod-live2d").addEventListener("change", (n) => {
		t.modules.live2d = n.target.checked, S(e), Ze({
			host: e,
			settings: t
		});
	}), a("mod-challenge").addEventListener("change", (n) => {
		t.modules.challenge = n.target.checked, S(e), Ze({
			host: e,
			settings: t
		});
	}), a("mod-mahjong").addEventListener("change", (n) => {
		t.modules.mahjong = n.target.checked, S(e), Ze({
			host: e,
			settings: t
		});
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, S(e), Ze({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, S(e), Ze({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, S(e), Ze({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, S(e), Ze({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, S(e), Ze({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => Hs(e, t)), xr(a("theme"), e, t), Yo(a("draw"), e, t), Qo(a("playback")), a("export-settings").addEventListener("click", () => {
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
			Xs(e, t, a.settings), qs("success", "设置已导入。"), i.remove(), Js(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			qs("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				qs("success", `已导入角色卡「${await Zs(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				qs("error", `导入失败：${e.message}`);
			}
			await l(), Ot(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await ae(i), await l(), Ot(e, t));
	});
	async function l() {
		try {
			let e = await ne();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Gs(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Ks(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Gs(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${Gs(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), Ys && window.removeEventListener("stgal:packs-changed", Ys), Ys = () => {
		l(), Ot(e, t);
	}, window.addEventListener("stgal:packs-changed", Ys);
}
var Ys = null;
function Xs(e, t, n) {
	Object.assign(t, y(n)), S(e), a(t.theme), tt(t), Ot(e, t);
}
async function Zs(e) {
	let t = lt(new Uint8Array(await e.arrayBuffer()));
	return await re(t), t.characterName;
}
// src/cg/auto.ts
var Qs = !1;
async function $s(e, t) {
	if (Qs) return 0;
	Qs = !0;
	let n = 0;
	try {
		let r = (await ye(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = jt(r.map((e) => Se(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Fe(e, o)) try {
				await Oe(e, t, o, Bt(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Qs = !1;
	}
	return n;
}
function ec(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && $s(e, t);
	});
}
// src/main.ts
async function tc() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = Je();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = w(t);
	e(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), a(n.theme), Te(t, n);
	let r = {
		openReader: () => {
			n.enabled && Ao(t, n);
		},
		closeReader: () => jo()
	};
	et(t, n, r), Go(t, n, r), Js(t, n, r), kt(t, n), ec(t, n), Qe(), await Ze({
		host: t,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function nc() {
	tc();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, nc) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", nc, { once: !0 }) : nc();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
