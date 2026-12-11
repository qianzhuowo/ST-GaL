import { $ as e, A as t, At as n, B as r, C as i, Cn as a, Ct as o, D as s, Dn as c, Dt as l, E as u, En as d, Et as f, F as p, G as m, H as h, I as g, J as _, K as v, L as y, M as b, Mt as x, N as S, Nt as C, O as w, Ot as ee, P as T, Q as E, R as D, S as O, Sn as te, St as k, T as ne, Tn as re, Tt as ie, U as ae, V as oe, W as A, X as se, Y as ce, Z as le, _ as ue, _n as de, _t as fe, a as pe, at as me, b as he, bn as ge, bt as _e, c as ve, cn as ye, ct as be, d as xe, dn as Se, dt as Ce, et as we, f as Te, fn as Ee, ft as De, g as Oe, gn as ke, gt as Ae, h as je, hn as Me, ht as Ne, i as Pe, it as Fe, j as Ie, jt as Le, k as Re, kt as ze, l as Be, ln as Ve, lt as He, m as Ue, mn as We, mt as Ge, n as Ke, nt as qe, o as Je, ot as Ye, p as Xe, pn as Ze, pt as Qe, q as $e, r as j, rt as et, s as tt, sn as nt, st as rt, t as it, tt as at, u as ot, un as st, ut as ct, v as lt, vn as ut, vt as dt, w as ft, wn as pt, wt as mt, x as ht, xn as gt, xt as _t, y as vt, yn as yt, yt as bt, z as xt } from "./modules/settings.js";
import { i as St, r as Ct, t as M } from "./modules/registry.js";
import { T as N, et as P, m as F, p as wt, rt as I, tt as L, v as Tt } from "./modules/reactivity.esm-bundler.js";
import { o as Et } from "./modules/nai.js";
import { _ as Dt, c as Ot, d as kt, h as At, o as jt, r as Mt, t as Nt } from "./modules/store.js";
import { a as Pt, c as Ft, d as R, i as It, l as Lt, n as Rt, o as zt, r as Bt, s as Vt, t as Ht } from "./modules/fullscreen.js";
import { D as Ut, E as z, M as Wt, N as B, S as Gt, T as Kt, a as V, b as H, c as U, d as W, f as qt, j as G, l as K, m as q, o as J, p as Jt, r as Y, s as X, v as Yt, w as Z, x as Xt, y as Zt } from "./modules/runtime-core.esm-bundler.js";
import { n as Qt, r as $t, t as en } from "./modules/chat.js";
import { i as tn } from "./modules/directive-tags.js";
import { a as nn, c as rn, d as an, f as on, h as sn, i as cn, l as ln, m as un, n as dn, p as fn, r as pn, s as mn, t as hn, u as gn } from "./modules/service.js";
import { r as _n } from "./modules/character-hook.js";
import { t as vn } from "./modules/events.js";
import { t as yn } from "./modules/bgm-hook.js";
import { n as bn, t as xn } from "./modules/item-hook.js";
import { n as Sn, t as Cn } from "./modules/challenge-hook.js";
import { n as wn, t as Tn } from "./modules/mahjong-hook.js";
import { t as En } from "./modules/live2d-hook.js";
import { t as Dn } from "./modules/stats-hook.js";
// src/host/context.ts
function On() {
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
function kn() {
	M("hello", () => import("./modules/hello.js")), M("state", () => import("./modules/state.js")), M("gallery", () => import("./modules/gallery.js")), M("items", () => import("./modules/items.js")), M("bgm", () => import("./modules/bgm.js")), M("profile", () => import("./modules/profile.js")), M("stats", () => import("./modules/stats.js")), M("live2d", () => import("./modules/live2d.js")), M("challenge", () => import("./modules/challenge.js")), M("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var An = "stgal-wand-entry";
function jn(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(An)) return;
	let i = document.createElement("div");
	i.id = An, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Mn(t);
}
function Mn(e) {
	let t = document.getElementById(An);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Nn = "igs-character-card", Pn = "igs-gen:", Fn = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function In(e) {
	let t = Fn(e), n = {};
	for (let [e, r] of Object.entries(Fn(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(Fn(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(Fn(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(Fn(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(Fn(n))) {
			let n = {};
			for (let [e, t] of Object.entries(Fn(Fn(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(Fn(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function Ln(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Rn = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function zn(e, t) {
	let n = [];
	for (let r of Object.values(Fn(e))) {
		let e = Fn(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = Fn(e.files), o = null;
		for (let n of Rn) {
			let r = Fn(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Ln(e[n]);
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
function Bn(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Nn} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: In(n.library),
		images: zn(n.images, i),
		moodGroups: Me(n.moodGroups),
		timeGroups: Me(n.timeGroups),
		weatherGroups: Me(n.weatherGroups),
		spriteLayouts: Fn(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Vn(e) {
	return Bn(Et(e));
}
function Hn(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function Un(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Wn(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = ke(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of We(a)) if (e[t]) return {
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
function Gn(e, t, n, r, i = "") {
	let a = Un(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Wn(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Wn(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function Kn(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = ke(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
var qn = (e) => {
	let t = qe(e);
	return t === "midnight" ? "night" : t;
};
function Jn(e, t) {
	let n = qn(t);
	return !n || !e ? null : Object.keys(e).find((t) => {
		let r = e[t];
		return !!(typeof r == "string" ? r : r?.url) && qn(t) === n;
	}) ?? null;
}
function Yn(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Xn(e, t, n) {
	let r = Yn(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = Kn(o.times, n.time, t.timeGroups) ?? Jn(o.times, n.time);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = Kn(r.weathers, n.weather, t.weatherGroups);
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
// src/assets/default-backgrounds.ts
var Zn = "assets/backgrounds/", Qn = Object.freeze([
	{
		name: "双人卧室",
		ancient: !1,
		words: [
			"卧室",
			"主卧",
			"卧房",
			"寝室",
			"家中主卧"
		],
		file: "r-2228bfbe0d4a.webp",
		times: { 白天: "r-4260310d62cb.webp" }
	},
	{
		name: "卧室门口",
		ancient: !1,
		words: [
			"卧室门前",
			"房间门口",
			"房门口",
			"家中主卧门前"
		],
		file: "r-6ecb6b95f1d5.webp"
	},
	{
		name: "别墅车库",
		ancient: !1,
		words: [
			"车库",
			"私家车库",
			"室内车库"
		],
		file: "r-301b589435ff.webp"
	},
	{
		name: "地下停车场",
		ancient: !1,
		words: [
			"地下车库",
			"停车场",
			"地库",
			"学校地下车库"
		],
		file: "r-19fe85ceaa37.webp"
	},
	{
		name: "别墅电梯",
		ancient: !1,
		words: [
			"电梯",
			"电梯内部",
			"家用电梯",
			"电梯轿厢"
		],
		file: "r-913bf230743c.webp"
	},
	{
		name: "办公室门口",
		ancient: !1,
		words: [
			"教研室门口",
			"教研室门前",
			"办公室门前",
			"楼道走廊"
		],
		file: "r-ca963fe91e5c.webp"
	},
	{
		name: "教研室",
		ancient: !1,
		words: [
			"教师办公室",
			"老师办公室",
			"美术教研室",
			"学校办公室"
		],
		file: "r-aa512adff2d7.webp"
	},
	{
		name: "城市街道",
		ancient: !1,
		words: [
			"街道",
			"街头",
			"马路",
			"大街",
			"市中心",
			"商业街"
		],
		file: "r-e910e991ef3e.webp"
	},
	{
		name: "拉面馆",
		ancient: !1,
		words: [
			"面馆",
			"拉面店",
			"小饭馆",
			"老街面馆"
		],
		file: "r-20d32d9d142f.webp"
	},
	{
		name: "拉面馆门口",
		ancient: !1,
		words: [
			"拉面馆门前",
			"面馆门口",
			"小店门口"
		],
		file: "r-1c0049aff40b.webp"
	},
	{
		name: "老街巷口",
		ancient: !1,
		words: [
			"巷口",
			"胡同口",
			"小巷口",
			"老城区巷口"
		],
		file: "r-dc80b391f050.webp"
	},
	{
		name: "琴房",
		ancient: !1,
		words: [
			"钢琴房",
			"音乐室",
			"练琴房"
		],
		file: "r-351c640da841.webp"
	},
	{
		name: "开放式厨房",
		ancient: !1,
		words: [
			"厨房吧台",
			"吧台",
			"一楼开放式厨房"
		],
		file: "r-89f053883549.webp"
	},
	{
		name: "客厅",
		ancient: !1,
		words: [
			"起居室",
			"家中客厅",
			"一楼客厅",
			"家里客厅"
		],
		file: "r-69a13b8da2c7.webp"
	},
	{
		name: "餐厅",
		ancient: !1,
		words: [
			"饭厅",
			"家中餐厅",
			"餐桌"
		],
		file: "r-340ca8006997.webp"
	},
	{
		name: "车内",
		ancient: !1,
		words: [
			"汽车内",
			"车里",
			"驾驶座",
			"副驾驶",
			"街道与车内"
		],
		file: "r-9ccbd1f052fa.webp"
	},
	{
		name: "新中式庭院",
		ancient: !1,
		words: [
			"中式庭院",
			"会所庭院",
			"庭院前",
			"外庭院"
		],
		file: "r-7957a9003f9d.webp"
	},
	{
		name: "水榭回廊",
		ancient: !1,
		words: [
			"回廊",
			"临水回廊",
			"会所回廊"
		],
		file: "r-d76abbf0e2f3.webp"
	},
	{
		name: "水榭正厅",
		ancient: !1,
		words: [
			"水榭",
			"会所正厅",
			"会所大厅"
		],
		file: "r-579449f08e65.webp"
	},
	{
		name: "玄关",
		ancient: !1,
		words: [
			"门厅",
			"入户",
			"家中玄关",
			"进门处"
		],
		file: "r-b4d1fe06586b.webp"
	},
	{
		name: "浴室",
		ancient: !1,
		words: [
			"浴缸",
			"淋浴间",
			"家中浴室"
		],
		file: "r-d65f753ef4fc.webp"
	},
	{
		name: "别墅主卧",
		ancient: !1,
		words: [
			"主卧室",
			"宅邸卧室",
			"豪宅卧室",
			"大卧室"
		],
		file: "r-c5d265ece8a7.webp",
		times: { 夜晚: "r-4934d70995f9.webp" }
	},
	{
		name: "老式女生卧室",
		ancient: !1,
		words: [
			"大院卧室",
			"家属院卧室",
			"女儿房",
			"旧公寓卧室"
		],
		file: "r-d4c82bcb4338.webp"
	},
	{
		name: "老式客厅",
		ancient: !1,
		words: [
			"大院客厅",
			"家属院客厅",
			"老式会客室",
			"旧式客厅"
		],
		file: "r-33d29aed7722.webp"
	},
	{
		name: "茶室",
		ancient: !1,
		words: [
			"中式茶室",
			"品茶室",
			"茶房"
		],
		file: "r-08720bcc90e8.webp"
	},
	{
		name: "游戏厅",
		ancient: !1,
		words: [
			"电玩城",
			"街机厅",
			"游戏中心"
		],
		file: "r-0e93f26d84ea.webp"
	},
	{
		name: "游戏厅门口",
		ancient: !1,
		words: ["电玩城门口", "街机厅门口"],
		file: "r-b3f4db342871.webp"
	},
	{
		name: "武馆门厅",
		ancient: !1,
		words: [
			"武道馆门厅",
			"武馆",
			"武术馆",
			"道馆大厅"
		],
		file: "r-52c726e58664.webp"
	},
	{
		name: "公寓客厅",
		ancient: !1,
		words: [
			"小客厅",
			"小户型客厅",
			"宅邸客厅"
		],
		file: "r-6a44a4a25a86.webp",
		times: {
			夜晚: "r-d52340b66d4b.webp",
			深夜: "r-026c82baea12.webp"
		}
	},
	{
		name: "形体室",
		ancient: !1,
		words: [
			"多功能形体室",
			"舞蹈室",
			"练功房",
			"健身房",
			"瑜伽室"
		],
		file: "r-e1ebbc27aa97.webp"
	},
	{
		name: "家庭厨房",
		ancient: !1,
		words: [
			"厨房",
			"家里厨房",
			"宅邸厨房"
		],
		file: "r-1eb4c1e595d3.webp"
	},
	{
		name: "洗手间",
		ancient: !1,
		words: [
			"卫生间",
			"厕所",
			"洗手台"
		],
		file: "r-376603ed3498.webp"
	},
	{
		name: "贵宾室",
		ancient: !1,
		words: [
			"VIP室",
			"贵宾休息室",
			"接待室"
		],
		file: "r-b5db973cd550.webp"
	},
	{
		name: "汽车旅馆房间",
		ancient: !1,
		words: [
			"汽车旅馆",
			"汽车旅店",
			"路边旅馆",
			"廉价旅馆"
		],
		file: "r-35f0da8a53ff.webp"
	},
	{
		name: "洋馆书房",
		ancient: !1,
		words: [
			"洋馆的书房",
			"西式书房",
			"古董书房",
			"藏书室"
		],
		file: "r-44b60b1c4cd4.webp"
	},
	{
		name: "高层公寓客厅",
		ancient: !1,
		words: [
			"私人公寓",
			"高级公寓",
			"公寓夜景"
		],
		file: "r-f5cdebe91b88.webp"
	},
	{
		name: "刑警办公室",
		ancient: !1,
		words: [
			"刑侦办公室",
			"警局办公室",
			"刑警队",
			"警察局",
			"执务室"
		],
		file: "r-a73a36846c45.webp"
	},
	{
		name: "公寓书房",
		ancient: !1,
		words: [
			"书房",
			"家庭办公室",
			"工作间"
		],
		file: "r-0aef3a21a13c.webp"
	},
	{
		name: "少女卧室",
		ancient: !1,
		words: [
			"女生卧室",
			"女孩房间",
			"粉色卧室",
			"公寓卧室"
		],
		file: "r-dcb20a2ebaa5.webp"
	},
	{
		name: "废弃小巷",
		ancient: !1,
		words: [
			"暗巷",
			"后巷",
			"小巷",
			"陈旧暗巷"
		],
		file: "r-886415bfe4ac.webp"
	},
	{
		name: "西式沙龙",
		ancient: !1,
		words: [
			"沙龙",
			"法式沙龙",
			"欧式会客厅",
			"壁炉客厅"
		],
		file: "r-056b6801cdc8.webp"
	},
	{
		name: "街角咖啡馆",
		ancient: !1,
		words: [
			"咖啡馆",
			"咖啡厅",
			"咖啡店",
			"露天咖啡座"
		],
		file: "l-1781016691949.webp"
	},
	{
		name: "城中村巷道",
		ancient: !1,
		words: [
			"城中村",
			"握手楼",
			"城中村小巷"
		],
		file: "l-1782874355558.webp"
	},
	{
		name: "城中村楼下",
		ancient: !1,
		words: [
			"城中村楼底",
			"老居民楼楼下",
			"居民楼下"
		],
		file: "l-20260701_105536.webp"
	},
	{
		name: "出租屋",
		ancient: !1,
		words: [
			"城中村出租屋",
			"出租房",
			"小单间"
		],
		file: "l-20260628_035824.webp"
	},
	{
		name: "凌乱出租屋",
		ancient: !1,
		words: ["杂乱出租屋", "脏乱房间"],
		file: "l-20260628_0426.webp"
	},
	{
		name: "公共电梯",
		ancient: !1,
		words: [
			"写字楼电梯",
			"公寓电梯",
			"电梯里"
		],
		file: "l-20260701_131156.webp"
	},
	{
		name: "公寓玄关",
		ancient: !1,
		words: ["公寓门厅", "入户玄关"],
		file: "l-20260702_00511.webp"
	},
	{
		name: "面包车内",
		ancient: !1,
		words: [
			"面包车",
			"车后座",
			"旧车内"
		],
		file: "l-20260702_022548.webp"
	},
	{
		name: "化妆间",
		ancient: !1,
		words: [
			"后台化妆间",
			"化妆室",
			"会所化妆间"
		],
		file: "l-20260702_02493.webp"
	},
	{
		name: "KTV包厢",
		ancient: !1,
		words: [
			"包厢",
			"夜总会包厢",
			"卡拉OK"
		],
		file: "l-20260703_032340.webp"
	},
	{
		name: "酒店套房卧室",
		ancient: !1,
		words: [
			"酒店房间",
			"酒店卧室",
			"豪华套房",
			"酒店大床房"
		],
		file: "l-20260703_111556.webp"
	},
	{
		name: "酒店套房客厅",
		ancient: !1,
		words: ["套房客厅", "酒店客厅"],
		file: "l-20260703_112849.webp"
	},
	{
		name: "中式茶馆",
		ancient: !1,
		words: [
			"茶馆",
			"茶楼",
			"茶舍"
		],
		file: "l-20260626_114618.webp"
	},
	{
		name: "府邸前院",
		ancient: !0,
		words: [
			"古代府邸前院",
			"府衙前院",
			"宅院前院"
		],
		file: "l-1782151847239.webp"
	},
	{
		name: "古风小院",
		ancient: !0,
		words: [
			"中式小院",
			"古代庭院",
			"四合院",
			"天井",
			"院子"
		],
		file: "l-20260620_032544.webp"
	},
	{
		name: "闺阁廊下",
		ancient: !0,
		words: [
			"廊下",
			"闺房外廊",
			"檐廊"
		],
		file: "l-20260620_03397.webp"
	},
	{
		name: "后花园",
		ancient: !0,
		words: [
			"古风花园",
			"园子",
			"花园",
			"庭院花园"
		],
		file: "l-20260620_03444.webp"
	},
	{
		name: "府邸侧院",
		ancient: !0,
		words: [
			"侧院",
			"偏院",
			"月洞门小径"
		],
		file: "l-20260620_035422.webp"
	},
	{
		name: "正堂",
		ancient: !0,
		words: [
			"厅堂",
			"堂屋",
			"大堂",
			"会客堂"
		],
		file: "l-20260621_205658.webp"
	},
	{
		name: "马车内",
		ancient: !0,
		words: [
			"马车",
			"车厢",
			"马车车厢"
		],
		file: "l-20260623_003613.webp"
	},
	{
		name: "假山",
		ancient: !0,
		words: [
			"后院假山",
			"太湖石",
			"府邸后院"
		],
		file: "l-20260623_091749.webp"
	},
	{
		name: "府邸长廊",
		ancient: !0,
		words: [
			"长廊",
			"府中长廊",
			"曲廊",
			"游廊"
		],
		file: "l-20260623_10937.webp"
	},
	{
		name: "花厅",
		ancient: !0,
		words: ["府邸花厅", "偏厅"],
		file: "l-20260623_14141.webp"
	},
	{
		name: "竹林小径",
		ancient: !0,
		words: [
			"竹林",
			"竹径",
			"后园竹林"
		],
		file: "l-20260623_204611.webp"
	},
	{
		name: "床帐内",
		ancient: !0,
		words: [
			"床榻",
			"床帐",
			"拔步床",
			"躺在床上"
		],
		file: "l-20260624_02341.webp"
	},
	{
		name: "闺房",
		ancient: !0,
		words: [
			"古代闺房",
			"小姐闺房",
			"绣房",
			"女子闺阁"
		],
		file: "l-20260617_063614.webp"
	},
	{
		name: "闺房2",
		ancient: !0,
		words: [],
		file: "l-20260617_063733.webp"
	},
	{
		name: "闺房3",
		ancient: !0,
		words: [],
		file: "l-20260617_063822.webp"
	},
	{
		name: "闺房4",
		ancient: !0,
		words: [],
		file: "l-20260617_063853.webp"
	},
	{
		name: "古宅前庭",
		ancient: !0,
		words: [
			"古代前庭",
			"前庭",
			"宅子前庭"
		],
		file: "l-20260622_155715.webp"
	},
	{
		name: "古宅前庭2",
		ancient: !0,
		words: [],
		file: "l-20260622_155839.webp"
	}
]);
function $n(e, t, n) {
	let r = new Set(e), i = {}, a = (e) => `${n}${Zn}${e}`;
	for (let e of Qn) {
		if (t === "ancient" && !e.ancient || r.has(e.name)) continue;
		let n = e.words.filter((e) => !r.has(e)), o = Object.fromEntries(Object.entries(e.times ?? {}).map(([e, t]) => [e, { url: a(t) }]));
		i[e.name] = {
			url: a(e.file),
			times: o,
			...n.length ? { words: n } : {}
		}, r.add(e.name);
		for (let e of n) r.add(e);
	}
	return {
		characters: {},
		characterAliases: {},
		characterOutfits: {},
		scenes: i
	};
}
function er(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let [e, r] of Object.entries(n.scenes)) if (t.add(e.trim()), typeof r == "object") for (let e of r.words ?? []) e.trim() && t.add(e.trim());
	return t;
}
// src/assets/library.ts
function tr(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)).filter((e) => !!e?.name);
	}
	let r = t.characterId == null ? void 0 : n[Number(t.characterId)];
	return r?.name ? [r] : typeof t.name2 == "string" && t.name2 ? [{ name: t.name2 }] : [];
}
function nr(e) {
	return tr(e).map((e) => e.name);
}
function rr(e) {
	return tr(e).map((e) => {
		let t = e.data?.extensions?.stgal?.worldview;
		return typeof t == "string" ? t : "";
	});
}
function ir(e = {}) {
	let t = F([]), n = F(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	function a() {
		let e = [], n = [], r = [];
		for (let i of t.value) e = Ze(e, i.moodGroups), n = Ze(n, i.timeGroups), r = Ze(r, i.weatherGroups);
		return {
			moodGroups: e,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function o(e) {
		let n = [];
		for (let t of e) {
			let e = await Ot(t);
			e && n.push(e);
		}
		t.value = n;
	}
	function s(e, t) {
		n.value;
		let a = Hn(t);
		if (!a) return {
			url: t,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = r.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), jt(e.characterName, a).then((e) => {
			e && r.set(o, URL.createObjectURL(e)), i.delete(o), n.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(e) {
		for (let n of t.value) {
			let t = Un(n.library, e);
			if (t) return t;
		}
		return e;
	}
	function l(e) {
		let n = /* @__PURE__ */ new Set();
		for (let r of t.value) for (let t of r.library.characterAliases[e] ?? []) n.add(t);
		return [...n];
	}
	function u(e) {
		return ke(e, Ze(Ee, a().moodGroups)) ?? e;
	}
	function d(e, n, r = "") {
		let i = a();
		for (let a of t.value) {
			let t = Gn(a.library, i, e, n, r);
			if (t.ref) return s(a, t.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function f() {
		let n = t.value.map((e) => ({
			pack: e,
			library: e.library
		})), r = e.defaults?.() ?? null;
		return r && n.push({
			pack: null,
			library: $n(er(t.value.map((e) => e.library)), r, re())
		}), n;
	}
	function p(e) {
		if (!e.location && !e.time) return {
			url: null,
			pending: !1,
			timed: !1
		};
		let t = a();
		for (let { pack: n, library: r } of f()) {
			let i = Xn(r, t, e);
			if (i.ref) return {
				...n ? s(n, i.ref) : {
					url: i.ref,
					pending: !1
				},
				timed: i.timed
			};
		}
		return {
			url: null,
			pending: !1,
			timed: !1
		};
	}
	function m(e) {
		if (!e.location && !e.time) return "";
		let t = a();
		for (let { pack: n, library: r } of f()) {
			let i = Xn(r, t, e);
			if (!i.ref) continue;
			let a = Hn(i.ref);
			return a && n ? `pack:${n.characterName}:${a}` : /^(https?:|\/|user\/)/.test(i.ref) ? i.ref : "";
		}
		return "";
	}
	function h(e) {
		if (!e.startsWith("pack:")) return {
			url: e || null,
			pending: !1
		};
		let n = e.slice(5), r = n.lastIndexOf(":"), i = t.value.find((e) => e.characterName === n.slice(0, r));
		return r <= 0 || !i ? {
			url: null,
			pending: !1
		} : s(i, Pn + n.slice(r + 1));
	}
	function g() {
		return t.value.map((e) => e.worldview ?? "").filter(Boolean);
	}
	function _() {
		for (let e of r.values()) URL.revokeObjectURL(e);
		r.clear();
	}
	return {
		packs: t,
		version: n,
		load: o,
		canonicalName: c,
		aliasesOf: l,
		moodGroup: u,
		sprite: d,
		background: p,
		backgroundRef: m,
		imageUrl: h,
		worldviews: g,
		dispose: _
	};
}
// src/prompt/inject.ts
var ar = "ST-GaL", or = 1, sr = 0, cr = 40, lr = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function ur(e) {
	return e.length > cr ? `${e.slice(0, cr).join("、")}等` : e.join("、");
}
function dr(e, t = []) {
	let n = [];
	for (let t of e) {
		let e = t.library;
		for (let [t, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[t] ?? {}), o = e.characterAliases[t] ?? [], s = `- ${t}`;
			o.length && (s += `（又称${ur(o)}）`), i.length && (s += `：表情 ${ur(i)}`), a.length && (s += `；服装 ${ur(a)}`), n.push(s);
		}
		for (let [t, r] of Object.entries(e.characterOutfits)) e.characters[t] || n.push(`- ${t}：服装 ${ur(Object.keys(r))}`);
	}
	let r = [...new Set([...e.flatMap((e) => Object.keys(e.library.scenes)), ...t].filter((e) => e !== "默认"))], i = [];
	return n.length && i.push("可用角色立绘（优先使用列出的名字与表情）：", ...n), r.length && i.push(`可用场景：${ur(r)}`), i.join("\n");
}
function fr(e, t = w, n = []) {
	let r = dr(e, n);
	return [
		lr,
		S(t),
		r
	].filter(Boolean).join("\n");
}
function pr(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = b({
		card: rr(e),
		packs: n.map((e) => e.worldview),
		manual: t.worldview
	}).id, a = t.defaultBackgrounds ? Object.keys($n(er(n.map((e) => e.library)), i, "").scenes) : [], o = t.enabled && t.prompt.enabled ? fr(n, i, a) : "";
	r.setExtensionPrompt(ar, o, or, t.prompt.depth, !1, sr);
}
// src/prompt/sync.ts
async function mr(e, t) {
	let n = [];
	for (let t of nr(e)) try {
		let e = await Ot(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	pr(e, t, n);
}
function hr(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void mr(e, t)), mr(e, t);
}
function gr(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function _r(e, t = 3) {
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
var vr = Object.freeze({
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
function yr(e, t) {
	let n = Math.max(0, Math.min(3, Math.floor(t)));
	return n ? vr[e][n] : [];
}
function br(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function xr(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Sr(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(xr(n)) : n.index > t && a.push(xr(n)) : n.floor === r - 1 && n.index < t && i.push(xr(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: lt(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function Cr(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function wr(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function Tr(e) {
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
function Er(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!Ue(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function Dr(e, t, n, r = -1, i = Er(e)) {
	let a = e[t];
	if (!a || !Ue(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: Cr(Tr(a)),
		hash: c === void 0 ? "" : wr(c)
	};
}
function Or(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function kr(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function Ar(e, t, n, r = Er(e)) {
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
	let o = r.get(a), s = o.map((t) => Cr(Tr(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && wr(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var jr = "stgal.reading:", Mr = "stgal_reading", Nr = "quick";
function Pr() {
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
function Fr(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function Ir(e) {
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
function Lr(e) {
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
var Rr = /^(https?:|\/|user\/|cg:|pack:)/;
function zr(e) {
	let t = Lr(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && Rr.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Br = (e, t) => t.at - e.at;
function Vr(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = zr(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Br).slice(0, 10);
}
function Hr(e) {
	let t = Pr();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = Lr(n.last), t.far = Lr(n.far);
	let r = Ir(n.read);
	t.read = Fr(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = zr(n.quick);
	return t.quick = i ? {
		...i,
		key: Nr
	} : null, t.slots = Vr(n.slots), t;
}
var Ur = (e, t) => e ? t && t.at > e.at ? t : e : t, Wr = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Gr = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function Kr(e, t) {
	let n = Hr(e), r = Hr(t), i = Ir(n.read);
	for (let e of Ir(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Gr(o.get(e.key), e));
	return {
		v: 1,
		last: Ur(n.last, r.last),
		far: Wr(n.far, r.far),
		read: Fr(i),
		partial: a,
		quick: Gr(n.quick, r.quick),
		slots: [...o.values()].sort(Br).slice(0, 10)
	};
}
function qr(e, t, n) {
	let r = Hr(e), i = (e) => !!(e && e.floor <= t), a = [...Ir(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: Fr(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Jr(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = Pr(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = Fr(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(jr + s, JSON.stringify(n)), o.localWrites++;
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
		return zr({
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
			if (g(), s = n, c = Pr(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(jr + s);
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
				c = Kr(t, n), n && (u = JSON.stringify(Hr(n)));
			}
			return l = Ir(c.read), f++, p();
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
			let t = x(e, Nr, c.quick?.name ?? "");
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
			s && (c = Hr(e), l = Ir(c.read), y());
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
var Yr = "stgal.rewind", Xr = "已从此处开始新分支，原剧情保留在原聊天", Zr = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", Qr = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", $r = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, ei = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), ti = (e) => ({
	ok: !1,
	reason: e,
	text: $r[e]
});
function ni(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function ri(e) {
	try {
		e?.removeItem(Yr);
	} catch {}
}
async function ii(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = en(t.host);
	if (!a || !r) return ti("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return ti("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return ti("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return ti("swipe-changed");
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
			seed: qr(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Yr, JSON.stringify(i));
	} catch {
		return ri(r), ti("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return ri(r), ti("branch-failed");
	let f = ni(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Yr, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function ai(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = ni(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (ri(n), null) : ei(e, String(r.from ?? "")) || r.branch && !ei(e, r.branch) ? null : (ri(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function oi(e) {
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
var si = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), ci = "stgal.index.group";
function li(e) {
	return si.some(([t]) => t === e) ? e : "place";
}
function ui(e = globalThis.localStorage) {
	try {
		return li(e?.getItem(ci));
	} catch {
		return "place";
	}
}
function di(e, t = globalThis.localStorage) {
	try {
		t?.setItem(ci, e);
	} catch {}
}
var fi = Object.freeze({
	chapter: 34,
	floor: 56
}), pi = (e) => String(e).padStart(2, "0");
function mi(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${pi(t.getMonth() + 1)}-${pi(t.getDate())}`;
}
function hi(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? mi(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : mi(n);
}
function gi(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function _i(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? gi(e.day, n) : "" : t === "place" ? e.place : "";
}
function vi(e, t, n = /* @__PURE__ */ new Set(), r = mi(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = _i(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function yi(e, t = fi) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function bi(e, t, n, r, i = 8) {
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
function xi(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function Si(e, t, n, r = mi(Date.now())) {
	let i = vi(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function Ci(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function wi(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/host/input.ts
var Ti = "#send_textarea", Ei = "#send_but";
function Di(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function Oi(e, t, n = document) {
	let r = n.querySelector(Ti);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(Ei);
		return t ? (Di(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return Di(r, e), { ok: !0 };
}
function ki(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var Ai = [
	["look", "外观"],
	["play", "播放"],
	["stage", "演出"],
	["toolbar", "工具栏"],
	["draw", "出图"],
	["assets", "素材"],
	["modules", "模块"],
	["data", "其他"]
], Q = F({
	open: !1,
	tab: "look",
	closeReader: !1
}), ji = F(0), Mi = F(0), Ni = F(0), Pi = F(0);
function Fi(e = {}) {
	let t = Q.value;
	Q.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function Ii() {
	let { closeReader: e } = Q.value;
	return Q.value = {
		...Q.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/ui/reader-store.ts
var Li = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Ri(e) {
	return !e || !Li.has(e.kind);
}
function zi(e) {
	return Jr({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => en(e),
			read: () => e.ctx().chatMetadata?.[Mr],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[Mr] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[Mr] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function Bi(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var Vi = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", Hi = "已找回最接近的位置", Ui = "10/10";
function Wi(e, t, n = zi(e)) {
	let r = Tt([]), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = (e) => i.get(e), s = F(-1), c = F(t.layout), l = F({
		width: 0,
		height: 0
	}), u = V(() => (Pi.value, Je(t.reader.autoLog, l.value.width))), d = V(() => u.value ? "log" : c.value), f = () => (Pi.value, t.reader.perTap), p = F(!0), m = ir({ defaults: () => {
		Mi.value;
		let e = h.value;
		return t.defaultBackgrounds ? e : null;
	} }), h = V(() => (Mi.value, m.packs.value, b({
		card: rr(e),
		packs: m.worldviews(),
		manual: t.worldview
	}).id)), _ = Tt(/* @__PURE__ */ new Map()), v = F(0), x = F(0), S = F(null), C = F(0), w = !1, ee = null, T = V(() => s.value >= 0 ? r.value[s.value] ?? null : null), E = V(() => Er(r.value)), D = V(() => Dr(r.value, s.value, o, -1, E.value)), O = V(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), te = (e) => {
		let t = D.value;
		return t ? kr(E.value, t.floor, e, (e) => O.value.has(e)) : -1;
	}, k = V(() => (D.value?.page ?? 0) <= 0), ne = V(() => !D.value || D.value.page >= D.value.total - 1), re = V(() => te(-1) >= 0), ie = V(() => te(1) >= 0);
	function ae() {
		if (!w) return;
		let t = Dr(r.value, s.value, o, $t(e), E.value);
		t && (n.note({
			...t,
			streaming: t.floor === $t(e)
		}), x.value++);
	}
	function oe() {
		w = !0;
	}
	let A = V(() => lt(r.value, s.value)), se = V(() => Oe(r.value, s.value) < 0), ce = V(() => ue(r.value, s.value) < 0), le = V(() => r.value.slice(0, s.value + 1).filter((e) => e.event.kind !== "scene")), de = V(() => gr(l.value.width, l.value.height)), fe = V(() => {
		let e = [];
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return _r(e, de.value);
	}), pe = V(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= s.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || _n(n.character)
			});
		}
		return e;
	});
	function me(e) {
		if (!e) return null;
		let t = pe.value.get(e);
		return m.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let he = {
		url: null,
		timed: !1,
		scene: Te
	}, ge = V(() => {
		let e = m.background(A.value);
		return e.pending || (he = {
			url: e.url,
			timed: e.timed,
			scene: A.value
		}), he;
	}), _e = V(() => ge.value.url), ve = V(() => {
		Mi.value;
		let e = ge.value;
		return et({
			settings: t.scene.grade,
			...e.scene,
			timedBackground: e.timed
		});
	});
	function ye(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: _.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function be(t) {
		let n = ye(t);
		if (!n) return null;
		v.value;
		let r = hn(e, n);
		return {
			target: n,
			url: r ? dn(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: pn.get(nn(n)) ?? null
		};
	}
	async function Se(n) {
		let i = ye(n);
		if (i) try {
			await cn(e, t, i, Sr(r.value, n.index));
		} finally {
			v.value++;
		}
	}
	let Ce = Tt(null);
	function we(e, t, n) {
		let i = r.value[e];
		Ce.value = {
			index: e,
			from: t,
			fresh: n && !!i && !P(i)
		};
	}
	function Ee(e, t = !1) {
		e < 0 || e >= r.value.length || (oe(), S.value = null, Et.value = -1, Dt.value = -1, we(e, s.value, t), s.value = e, p.value = Oe(r.value, e) < 0, ae());
	}
	function De() {
		return d.value === "log" ? ot(r.value, s.value, f()) : Oe(r.value, s.value);
	}
	function ke() {
		let e = De();
		e >= 0 ? Ee(e, !0) : (oe(), p.value = !0);
	}
	function Ae() {
		let e = d.value === "log" ? xe(r.value, s.value, f()) : ue(r.value, s.value);
		e >= 0 && Ee(e), p.value = !1;
	}
	function Me() {
		let e = te(-1);
		e >= 0 && Ee(Or(E.value, e, "first"));
	}
	function Ne() {
		let e = te(1);
		e >= 0 && Ee(Or(E.value, e, "first"));
	}
	function Pe() {
		let e = D.value;
		e && Ee(Or(E.value, e.floor, "first"));
	}
	function Fe() {
		let e = D.value;
		e && Ee(Or(E.value, e.floor, "last"));
	}
	function Ie() {
		Ee(je(r.value)), p.value = !0;
	}
	function Le() {
		let e = S.value;
		e && Ee(e.index);
	}
	function Re() {
		S.value && (S.value = null, oe(), ae());
	}
	function ze(n) {
		c.value = n, t.layout = n, j(e);
	}
	async function Be() {
		await m.load(nr(e));
		let t = await Qt(e), c = p.value ? null : Dr(r.value, s.value, o, $t(e), E.value), l = en(e), u = l !== ee;
		_.value = new Map(t.map((e) => [e.index, e.swipeId]));
		let d = [...t].reverse().find((e) => !e.isSystem);
		wt.value = d ? {
			index: d.index,
			isUser: d.isUser
		} : null, I.value = $t(e) >= 0 || ki(), i = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), a = new Map(t.map((e) => [e.index, hi(e.sendDate)])), v.value++;
		let f = t.filter((e) => !e.isSystem).map((e) => {
			let t = tn(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = m.canonicalName(e.character));
			return t;
		}), h = Xe(f);
		if (u) {
			ee = l, L.value = "", Et.value = -1, w = !1, p.value = !0, n.open(l);
			let e = ai(l);
			if (e && n.replace(e.seed), x.value++, C.value++, r.value = h, Ce.value = null, s.value = je(h), e) {
				let t = Ar(h, e.pos, o, E.value);
				t.index >= 0 ? Ee(t.index) : oe(), Ge(Xr);
				return;
			}
			Ve();
		} else if (r.value = h, p.value || s.value >= h.length) {
			let e = s.value, t = je(h);
			t !== e && t >= 0 && we(t, e, !0), s.value = t, ae();
		} else if (c) {
			let e = Ar(h, c, o, E.value);
			e.index >= 0 && e.index !== s.value && (Ce.value = null, s.value = e.index);
		}
	}
	function Ve() {
		S.value = null;
		let e = n.last(), t = Ar(r.value, e, o, E.value), i = D.value?.floor ?? -1;
		t.index < 0 || i < 0 ? oe() : t.floor >= i ? (Ce.value = null, s.value = t.index, p.value = Oe(r.value, t.index) < 0, oe()) : S.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function He() {
		n.flush();
	}
	let Ue = F(null), We = 0;
	function Ge(e) {
		Ue.value = {
			id: ++We,
			text: e
		};
	}
	let Ke = F("");
	function qe(e = "floors") {
		Ke.value = e;
	}
	function Ye() {
		Ke.value = "";
	}
	function Ze(e) {
		e < 0 || (Ye(), Ee(e));
	}
	function Qe() {
		let t = T.value;
		if (!t) return "";
		for (let n = s.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = ye(i), o = a ? hn(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return m.backgroundRef(A.value);
	}
	function $e() {
		let t = D.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === $t(e) ? "" : t.hash,
			thumb: Qe(),
			place: A.value.location,
			swipe: _.value.get(t.floor) ?? null
		} : null;
	}
	let tt = V(() => (C.value, n.quick())), nt = V(() => (C.value, n.slots()));
	function rt() {
		C.value++, x.value++;
	}
	function it() {
		let e = $e(), t = e ? n.quickSave(e) : null;
		return rt(), Ge(t?.ok ? `已快速存档：${Bi(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function at(e) {
		let t = $e();
		if (!t) return Ge("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return rt(), r.ok ? Ge(e ? `已覆盖：${r.slot.name || Bi(r.slot)}` : `已存档：${Bi(r.slot)}`) : Ge(r.reason === "full" ? `档位已满（${Ui}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function st(e, t) {
		let r = n.renameSlot(e, t);
		return rt(), r;
	}
	function ct(e) {
		let t = n.removeSlot(e);
		return rt(), t && Ge("已删除存档"), t;
	}
	function ut(e) {
		if (!e) return Ge("还没有快速存档"), !1;
		let t = Ar(r.value, e, o, E.value);
		if (t.index < 0) return Ge("当前聊天没有可演出的内容"), !1;
		Ze(t.index);
		let n = [];
		t.reason !== "exact" && n.push(Hi);
		let i = _.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(Vi), n.length && Ge(n.join("；")), !0;
	}
	function dt() {
		return ut(n.quick());
	}
	let ft = F(!1);
	async function pt(t, r = !1) {
		ft.value = !0;
		try {
			let i = await ii(t, {
				host: e,
				data: () => n.data(),
				useCurrentSwipe: r
			});
			return i.ok && Ye(), i;
		} finally {
			ft.value = !1;
		}
	}
	function mt(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function ht(e) {
		return e ? e.startsWith("cg:") ? dn(e.slice(3)) : m.imageUrl(e).url : null;
	}
	let gt = V(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: a.get(i.floor) ?? ""
		}));
		return e;
	}), _t = null, vt = /* @__PURE__ */ new Map();
	function yt(e) {
		_t !== r.value && (vt.clear(), _t = r.value);
		let t = vt.get(e);
		if (t) return t;
		let n = E.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = oi(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return vt.set(e, s), s;
	}
	function bt(e) {
		return (E.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...oi(n)
			};
		});
	}
	function xt(e) {
		return x.value, n.floorState(e);
	}
	function St(e) {
		x.value;
		let t = (E.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let Ct = V(() => (x.value, Ci(gt.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function M(e, t = 0) {
		let n = E.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function N(e) {
		let t = gt.value, i = -1;
		if (e === "resume") i = S.value?.index ?? Ar(r.value, n.last(), o, E.value).index;
		else if (e === "first") i = t.length ? M(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? M(t[t.length - 1].floor) : -1;
		else {
			let e = Ct.value;
			e != null && (i = M(e, St(e)));
		}
		return i < 0 ? !1 : (Ze(i), !0);
	}
	function P(e) {
		x.value;
		let t = E.value.get(e.floor), r = t ? t.indexOf(e.index) : -1;
		return r >= 0 && n.isPageRead(e.floor, r);
	}
	let wt = Tt(null), I = F(!1), L = F(""), Et = F(-1), Dt = F(-1), Ot = V(() => {
		Ni.value;
		let e = D.value;
		return e ? y(r.value, e.floor, i.get(e.floor), t.choices.bodyFallback) : null;
	});
	function kt(e) {
		return `${e.floor}:${_.value.get(e.floor) ?? 0}:${e.options.join("")}`;
	}
	let At = V(() => {
		let e = Ot.value, t = D.value, n = wt.value;
		return !e || !t || !n || !g({
			floor: t.floor,
			atFloorEnd: ne.value,
			latestFloor: n.index,
			latestIsUser: n.isUser,
			generating: I.value
		}) || L.value === kt(e) || Et.value === s.value ? null : e;
	});
	function jt() {
		return At.value ? (Et.value = s.value, Dt.value = -1, !0) : !1;
	}
	function Mt(e) {
		let t = At.value;
		if (!t) return !1;
		let n = t.options.length;
		return Dt.value = Dt.value < 0 ? e > 0 ? 0 : n - 1 : (Dt.value + e + n) % n, !0;
	}
	function Nt(e) {
		let n = At.value, r = n?.options[e];
		if (!n || r == null) return !1;
		let i = t.choices.clickAction, a = Oi(r, i);
		return a.ok ? (L.value = kt(n), Dt.value = -1, i === "fill" && Ge("已填入酒馆输入框"), !0) : (Ge(`选项没有发出：${a.reason}`), !1);
	}
	return {
		steps: r,
		cursor: s,
		layout: d,
		chosenLayout: c,
		autoLog: u,
		stageSize: l,
		follow: p,
		arrival: Ce,
		current: T,
		scene: A,
		cast: fe,
		castCapacity: de,
		visibleHistory: le,
		atEnd: se,
		atStart: ce,
		position: D,
		atFloorStart: k,
		atFloorEnd: ne,
		hasPrevTurn: re,
		hasNextTurn: ie,
		assets: m,
		worldview: h,
		looks: pe,
		spriteUrl: me,
		backgroundUrl: _e,
		grade: ve,
		cgView: be,
		generateCgAt: Se,
		go: Ee,
		next: ke,
		nextTarget: De,
		prev: Ae,
		prevTurn: Me,
		nextTurn: Ne,
		firstPage: Pe,
		lastPage: Fe,
		jumpToEnd: Ie,
		setLayout: ze,
		refresh: Be,
		progress: n,
		readVersion: x,
		resumeOffer: S,
		acceptResume: Le,
		dismissResume: Re,
		flushProgress: He,
		isStepRead: P,
		notice: Ue,
		notify: Ge,
		indexTab: Ke,
		openIndex: qe,
		closeIndex: Ye,
		jumpTo: Ze,
		quickSlot: tt,
		saveSlots: nt,
		saveInput: $e,
		indexFloors: gt,
		floorSummary: yt,
		recallLines: bt,
		floorState: xt,
		farUnreadFloor: Ct,
		floorStart: M,
		indexJump: N,
		pagesByFloor: E,
		quickSave: it,
		quickLoad: dt,
		saveToSlot: at,
		renameSlot: st,
		removeSlot: ct,
		loadSlot: ut,
		thumbUrl: ht,
		rewind: pt,
		rewinding: ft,
		floorRewindTarget: mt,
		latestFloor: wt,
		generating: I,
		choiceSet: Ot,
		choices: At,
		choiceFocus: Dt,
		collapseChoices: jt,
		moveChoiceFocus: Mt,
		choose: Nt
	};
}
// src/reading/playback.ts
var Gi = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ki = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), qi = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ji = Object.freeze({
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
}), Yi = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), Xi = "stgal.playback";
function Zi() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var Qi = (e, t) => e.some(([e]) => e === t);
function $i(e) {
	let t = e && typeof e == "object" ? e : {}, n = Zi();
	return {
		typeSpeed: Qi(Gi, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: Qi(qi, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: Qi(Yi, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function ea(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(Xi);
		return $i(t ? JSON.parse(t) : null);
	} catch {
		return Zi();
	}
}
var ta = F(ea());
function na(e, t = globalThis.localStorage) {
	let n = $i({
		...ta.value,
		...e
	});
	ta.value = n;
	try {
		t?.setItem(Xi, JSON.stringify(n));
	} catch {}
	return n;
}
function ra(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function ia(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function aa(e, t) {
	let n = Ji[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function oa(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function sa(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/playback.ts
var ca = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), la = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function ua(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? la, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = F(null), s = null, c = 0, l = 0;
	function u() {
		s != null && i.clear(s), s = null;
	}
	function d() {
		return ra(t.current.value?.event);
	}
	function f() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = ia(d()), r = oa(i.now() - c, l, n);
		r >= n ? o.value = null : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(f, Math.max(16, l)));
	}
	function p() {
		u(), o.value = null;
		let e = t.current.value;
		l = Ki[ta.value.typeSpeed], e && l > 0 && !v.value && !a() && (ia(ra(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, s = i.set(f, Math.max(16, l))));
	}
	function m() {
		return o.value ? (u(), o.value = null, !0) : !1;
	}
	function h(e) {
		let t = ra(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : sa(t, n.shown);
	}
	let g = V(() => o.value !== null && o.value.index === t.cursor.value), _ = F(!1), v = F(""), y = F(""), b = null, x = null, S = -1;
	function C() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? $t(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function w(e) {
		b != null && i.clear(b), b = i.set(T, e);
	}
	function ee() {
		b != null && i.clear(b), b = null, x = null, y.value = "";
	}
	function T() {
		if (b = null, v.value) return D();
		if (_.value) return E();
	}
	function E() {
		let e = C();
		if (y.value = e, e || g.value) return x = null, w(e ? 200 : 60);
		let n = i.now();
		x ??= n;
		let r = aa(ta.value.autoSpeed, ia(d())) - (n - x);
		if (r > 0) return w(Math.min(200, r));
		x = null, t.next(), w(60);
	}
	function D() {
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
	function O() {
		_.value ? (_.value = !1, ee()) : (k(), _.value = !0, x = null, w(0));
	}
	function te(t) {
		e.hold?.release(), _.value = !1, ee(), m(), v.value = t, w(0);
	}
	function k() {
		v.value && (v.value = "", ee(), _.value && w(0));
	}
	function ne(e = ta.value.skipMode) {
		v.value === e ? k() : te(e);
	}
	function re() {
		v.value ? k() : e.hold?.release() || m() || t.next();
	}
	let ie = G(() => t.cursor.value, (e) => {
		x = null, v.value && e !== S && k(), p();
	}, { flush: "sync" }), ae = G(() => ta.value.typeSpeed, (e) => {
		Ki[e] <= 0 && m();
	});
	function oe() {
		ie(), ae(), u(), ee(), _.value = !1, v.value = "";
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
		toggleAuto: O,
		toggleSkip: ne,
		startSkip: te,
		stopSkip: k,
		advance: re,
		dispose: oe
	};
}
// src/ui/shortcuts.ts
var da = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), fa = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), pa = Object.freeze([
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
		keys: da,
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
]), ma = new Map(pa.flatMap((e) => e.keys.map((t) => [t, e.action]))), ha = {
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
function ga(e) {
	return e.split("+").map((e) => ha[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function _a(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function va(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (_a(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = ma.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var $ = Object.freeze({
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
}), ya = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), ba = (e) => () => e, xa = (e) => () => e, Sa = [
	{
		id: "first-turn",
		title: ba("目录（续读、跳到某楼、回想、存档）"),
		icon: xa($.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: ba("上一轮"),
		icon: xa($.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: ba("第一页"),
		icon: xa($.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: ba("上一页"),
		icon: xa($.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: ba("下一页"),
		icon: xa($.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: ba("最后一页"),
		icon: xa($.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: ba("下一轮"),
		icon: xa($.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? $.stop : $.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : ta.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: xa(ya.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: ba("快速存档"),
		icon: xa($.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: xa($.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: ba("CG 图库"),
		icon: xa(ya.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? ya.hideOn : $.hide,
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
		icon: ba(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? ya.fullscreenExit : ya.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: ba("对话框皮肤"),
		icon: xa(ya.skin)
	},
	{
		id: "profile",
		title: ba("人物资料"),
		icon: xa(ya.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "settings",
		title: ba("设置"),
		icon: xa($.settings),
		pressed: () => Q.value.open,
		run: () => Q.value.open ? void Ii() : Fi()
	}
];
for (let e of Sa) if (!mt.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var Ca = new Map(Sa.map((e) => [e.id, e]));
function wa(e, t) {
	let n = Ca.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Ta = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Ea(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Da(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Ea(n)}</option>`;
	return t(de, "跟随皮肤") + te.map((e) => t(e.key, e.label)).join("");
}
function Oa(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${a.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Ea(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Ea(pt(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${Da(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${Da(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Ea(t.customCss)}</textarea>
        </details>
    `;
}
function ka(e, t, n) {
	t.theme = gt({
		...t.theme,
		...n
	}), yt(t.theme), j(e);
}
function Aa(e, t, n) {
	let r = (e) => ka(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", pt(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var ja = [
	"id",
	"aria-label",
	"data-act"
], Ma = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], Na = [
	"id",
	"title",
	"data-act"
], Pa = ["innerHTML"], Fa = ["aria-label", "value"], Ia = ["value", "title"], La = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Ra = /* @__PURE__ */ q({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = V(() => Ca.get(t.id)), r = V(() => n.value.title(t.ctx)), i = V(() => n.value.pressed?.(t.ctx)), o = V(() => n.value.disabled?.(t.ctx) ?? !1), s = [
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
		function c(e) {
			let { host: n, settings: r } = t.ctx;
			ka(n, r, { skin: e.target.value });
		}
		return (t, l) => n.value.kind === "layout" ? (Z(), K("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: P(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(Z(), K(Y, null, z(s, (t) => J("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: o.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, I(t.label), 9, Ma)), 64))], 10, ja)) : n.value.kind === "skin" ? (Z(), K("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: P(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [J("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, Pa), J("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: N(ut),
			onChange: c,
			onKeydown: l[0] ||= R(() => {}, ["stop"])
		}, [(Z(!0), K(Y, null, z(N(a), (e) => (Z(), K("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, I(e.name), 9, Ia))), 128))], 40, Fa)], 10, Na)) : (Z(), K("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: P(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: o.value,
			onClick: l[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, La));
	}
}), za = ["data-stgal-cg-slot", "data-stgal-cg-state"], Ba = ["src", "title"], Va = {
	key: 1,
	class: "stgal-cg-status"
}, Ha = /* @__PURE__ */ q({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = F(""), r = V(() => t.store.cgView(t.step)), i = V(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = V(() => {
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
		return (t, n) => (Z(), K("div", {
			class: P(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (Z(), K("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Ba)) : U("", !0), i.value === "done" ? e.variant === "stage" ? (Z(), K("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: R(o, ["stop"])
		}, "↻")) : U("", !0) : (Z(), K("div", Va, [J("span", null, I(a.value), 1), i.value === "empty" || i.value === "error" ? (Z(), K("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: R(o, ["stop"])
		}, I(i.value === "error" ? "重试" : "生成插图"), 1)) : U("", !0)]))], 10, za));
	}
}), Ua = ["data-stgal-item"], Wa = { class: "stgal-item-icon" }, Ga = ["src"], Ka = { key: 1 }, qa = { class: "stgal-item-info" }, Ja = { class: "stgal-item-title" }, Ya = { key: 0 }, Xa = {
	key: 0,
	class: "stgal-item-note"
}, Za = ["disabled"], Qa = {
	key: 2,
	class: "stgal-item-error"
}, $a = /* @__PURE__ */ q({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = F(!1), r = F(""), i = V(() => (bn.value, xn.value?.url(t.item.name) ?? null)), a = V(() => !!xn.value && !bn.value[t.item.name]);
		async function o() {
			if (xn.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await xn.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (Z(), K("div", {
			class: P(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [J("div", Wa, [i.value ? (Z(), K("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Ga)) : (Z(), K("span", Ka, "🎁"))]), J("div", qa, [
			J("div", Ja, [
				s[0] ||= W("获得 ", -1),
				J("b", null, I(e.item.name), 1),
				s[1] ||= W(),
				e.item.count > 1 ? (Z(), K("span", Ya, "×" + I(e.item.count), 1)) : U("", !0)
			]),
			e.item.note ? (Z(), K("div", Xa, I(e.item.note), 1)) : U("", !0),
			a.value ? (Z(), K("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: R(o, ["stop"])
			}, I(n.value ? "正在画…" : "画物品图"), 9, Za)) : U("", !0),
			r.value ? (Z(), K("div", Qa, "出图失败：" + I(r.value), 1)) : U("", !0)
		])], 10, Ua));
	}
}), eo = ["data-stgal-challenge", "data-phase"], to = { class: "stgal-challenge-info" }, no = { class: "stgal-challenge-title" }, ro = { class: "stgal-challenge-meta" }, io = { key: 0 }, ao = { key: 1 }, oo = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, so = {
	key: 1,
	class: "stgal-challenge-outcome"
}, co = {
	key: 2,
	class: "stgal-challenge-outcome"
}, lo = /* @__PURE__ */ q({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = V(() => (Sn.value, Cn.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = V(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Cn.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (Z(), K("div", {
			class: P(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= J("div", { class: "stgal-challenge-icon" }, "⚔", -1), J("div", to, [
			J("div", no, [r[0] ||= W("挑战 ", -1), J("b", null, I(e.challenge.event), 1)]),
			J("div", ro, [e.challenge.domain ? (Z(), K("span", io, I(e.challenge.domain), 1)) : U("", !0), e.challenge.difficulty ? (Z(), K("span", ao, "难度：" + I(e.challenge.difficulty), 1)) : U("", !0)]),
			n.value?.phase === "settled" ? (Z(), K("div", oo, "结果：" + I(n.value.outcome), 1)) : n.value?.phase === "pending" ? (Z(), K("div", so, "已打完（" + I(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (Z(), K("div", co, "扩展更新后这局无法继续，只能重打")) : U("", !0),
			i.value ? (Z(), K("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: R(a, ["stop"])
			}, I(i.value), 1)) : U("", !0)
		])], 10, eo));
	}
}), uo = ["data-phase"], fo = { class: "stgal-challenge-info" }, po = { class: "stgal-challenge-meta" }, mo = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, ho = {
	key: 1,
	class: "stgal-challenge-outcome"
}, go = {
	key: 2,
	class: "stgal-challenge-outcome"
}, _o = {
	key: 3,
	class: "stgal-challenge-outcome"
}, vo = /* @__PURE__ */ q({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = V(() => (wn.value, Tn.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = V(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = V(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Tn.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (Z(), K("div", {
			class: P(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= J("div", { class: "stgal-challenge-icon" }, "🀄", -1), J("div", fo, [
			r[0] ||= J("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			J("div", po, [J("span", null, "对手：" + I(a.value), 1)]),
			n.value?.phase === "settled" ? (Z(), K("div", mo, "结果：" + I(n.value.note), 1)) : n.value?.phase === "pending" ? (Z(), K("div", ho, "已打完（" + I(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (Z(), K("div", go, I(n.value.note), 1)) : n.value?.phase === "stale" ? (Z(), K("div", _o, "扩展更新后这局无法继续，只能重开")) : U("", !0),
			i.value ? (Z(), K("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: R(o, ["stop"])
			}, I(i.value), 1)) : U("", !0)
		])], 10, uo));
	}
});
// src/modules/live2d/frame.ts
function yo(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + bo.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function bo(e) {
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
var xo = ["srcdoc", "data-stgal-live2d-ready"], So = 45e3, Co = /* @__PURE__ */ q({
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
		let n = e, r = t, i = F(null), a = F(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = yo(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return Gt(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), So), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), G(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), Xt(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (Z(), K("iframe", {
			ref_key: "frame",
			ref: i,
			class: P(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: N(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, xo));
	}
});
// src/skins/slice-scale.ts
function wo(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function To(e) {
	let t = () => wo(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/sprite-stage.ts
var Eo = "cubic-bezier(.2,.7,.3,1)", Do = 180, Oo = 1500;
function ko() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
var Ao = wt(/* @__PURE__ */ new Map()), jo = /* @__PURE__ */ new Set();
async function Mo(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, Oo))]), !t.naturalWidth || !t.naturalHeight) return null;
	let n = Math.max(1, Math.round(t.naturalHeight * 48 / t.naturalWidth)), r = document.createElement("canvas");
	r.width = 48, r.height = n;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) return null;
	i.drawImage(t, 0, 0, 48, n);
	try {
		return Ae(i.getImageData(0, 0, 48, n).data, 48, n);
	} catch {
		return null;
	}
}
function No(e) {
	!e || Ao.has(e) || jo.has(e) || (jo.add(e), Mo(e).then((t) => {
		Ao.set(e, fe(t));
	}).finally(() => jo.delete(e)));
}
function Po(e, t) {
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
function Fo(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, o = V(() => (Mi.value, n.sprite)), s = () => !!r.skip.value || ko(), c = V(() => t.current.value?.event ?? null), l = V(() => {
		let e = c.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), u = V(() => ra(c.value ?? void 0)), d = V(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), f = V(() => {
		let e = t.cast.value, n = yr(a, e.length);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: br(n[t])
		}));
	});
	function p(e) {
		return f.value.find((t) => t.actor === e)?.x ?? null;
	}
	function m(e) {
		return k(e, l.value, u.value, t.assets.aliasesOf(e));
	}
	let h = V(() => {
		let e = o.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function g(e) {
		if (!e) return {};
		let n = p(e), r = d.value, i = r ? p(r) : null, a = m(e), s = De(e), c = o.value.plantFeet ? t.spriteUrl(e) : null, l = c ? Ao.get(c) ?? 0 : 0;
		return {
			"--stgal-seat-x": String(n ?? 50),
			"z-index": a === "speaker" ? "3" : a === "called" ? "2" : "1",
			"--igs-sprite-dim": Fe(a, t.grade.value),
			"--igs-sprite-lean": `${n != null && e !== r ? dt(n, i) : 0}deg`,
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
	G(() => o.value.plantFeet ? t.cast.value.map((e) => t.spriteUrl(e)) : [], (e) => e.forEach(No), { immediate: !0 });
	function v(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function y(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!o.value.motion.enterExit || s() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = Ne(r), a = Ge(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: Eo,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: Eo,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function b(e, t) {
		y(e, !0, t);
	}
	function x(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), y(e, !1, t);
	}
	let S = [];
	function C() {
		for (let e of S) try {
			e.cancel();
		} catch {}
		S = [];
	}
	G(() => ({
		cursor: t.cursor.value,
		cast: t.cast.value
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		C();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = c.value, a = l.value;
		if (!a || !i || s()) return;
		let u = !n.cast.includes(a), d = _e({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: u
		}, o.value);
		if (!d) return;
		await H();
		let f = v(a);
		if (!f || f.hasAttribute("data-stgal-live2d")) return;
		let p = f.querySelector(".stgal-sprite-img") ?? f, m = d.type === "action" ? Ye[d.kind] : me, h = Po(p, m);
		d.type === "action" && f.setAttribute("data-igs-sprite-action", d.kind), h && (S.push(h), h.onfinish = () => {
			m.fill || f.removeAttribute("data-igs-sprite-action");
		});
	}), G(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), G(() => t.cast.value.map((e) => ({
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
			await H();
			for (let e of n) {
				let t = v(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: Do,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	});
	let w = /* @__PURE__ */ new Map();
	function ee() {
		for (let e of [...w.values()]) try {
			e.cancel();
		} catch {}
		w.clear();
	}
	return G(() => f.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!o.value.motion.enterExit || s()) {
			ee();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of f.value) {
			let n = v(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await H();
			for (let [t, n] of e) {
				let e = v(t);
				if (!e || typeof e.animate != "function") continue;
				w.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: Eo,
						composite: "add"
					});
					e.setAttribute("data-stgal-moving", ""), w.set(t, n);
					let i = () => {
						w.get(t) === n && (w.delete(t), e.removeAttribute("data-stgal-moving"));
					};
					n.onfinish = i, n.oncancel = i;
				} catch {}
			}
		}
	}), G(() => r.skip.value, (e) => {
		e && ee();
	}), Xt(() => {
		C(), ee();
	}), {
		sprite: o,
		seats: f,
		rootAttrs: h,
		spriteStyle: g,
		seatAttrs: _,
		tierOf: m,
		onEnter: b,
		onLeave: x
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var Io = ["data-stgal-grade"], Lo = ["data-stgal-transition", "data-stgal-grade"], Ro = ["data-stgal-grade"], zo = 1500, Bo = /* @__PURE__ */ q({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = Yt(Ta).ctx, r = V(() => (Mi.value, n.settings.scene)), i = Tt({
			url: t.store.backgroundUrl.value,
			ghost: null,
			token: 0
		}), a = t.store.scene.value.location;
		G(() => [
			t.store.backgroundUrl.value,
			t.store.scene.value.location,
			t.store.grade.value
		], ([e, t], o) => {
			if (e === i.value.url) return;
			let s = !!t && t === a;
			a = t;
			let c = !!n.playback.skip.value || ko(), l = $e({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			i.value = A(i.value, e, l, o?.[2] ?? null), i.value.ghost && d(i.value.ghost.token, e);
		});
		let o = V(() => r.value.grade.enabled), s = (e) => ({
			"data-stgal-grade": o.value ? e?.key ?? "" : void 0,
			style: at(e)
		}), c = F(null), l = F(null);
		function u(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, zo))]);
		}
		async function d(e, t) {
			await H(), await u(t);
			let n = i.value.ghost, r = c.value;
			if (!n || n.token !== e || !r) return;
			let a = [];
			for (let e of E(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? l.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					a.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(a.map((e) => e.finished)).catch(() => null), i.value = m(i.value, e);
		}
		let f = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (Z(), K(Y, null, [J("div", {
			class: P(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [i.value.url ? (Z(), K("div", {
			key: 0,
			class: P(["stgal-bg-img", `stgal-${e.variant}-bg`]),
			"data-stgal-grade": s(e.store.grade.value)["data-stgal-grade"],
			style: L({
				backgroundImage: f(i.value.url),
				...s(e.store.grade.value).style
			})
		}, null, 14, Io)) : U("", !0), i.value.ghost ? (Z(), K("div", {
			key: i.value.ghost.token,
			ref_key: "ghostEl",
			ref: c,
			class: P(["stgal-bg-ghost", [`stgal-${e.variant}-bg`, { "stgal-bg-img": i.value.ghost.choice.effect !== "blinds" }]]),
			"data-stgal-transition": i.value.ghost.choice.effect,
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: L({
				...i.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: f(i.value.ghost.url) },
				...s(i.value.ghost.grade).style
			})
		}, [i.value.ghost.choice.effect === "blinds" ? (Z(!0), K(Y, { key: 0 }, z(N(8), (e) => (Z(), K("div", {
			key: e,
			class: "stgal-bg-stripe stgal-bg-img",
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: L({
				backgroundImage: f(i.value.ghost.url),
				clipPath: N(ce)(e - 1)
			})
		}, null, 12, Ro))), 128)) : U("", !0)], 14, Lo)) : U("", !0)], 2), i.value.ghost?.choice.effect === "black" ? (Z(), K("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: l,
			class: P(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : U("", !0)], 64));
	}
}), Vo = {
	key: 0,
	class: "stgal-adv-scene"
}, Ho = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], Uo = ["src", "alt"], Wo = { key: 2 }, Go = {
	key: 5,
	class: "igs-dialog-layer"
}, Ko = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], qo = {
	key: 0,
	class: "igs-speaker"
}, Jo = ["data-igs-wait", "data-igs-typewriter"], Yo = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Xo = ["data-igs-align"], Zo = /* @__PURE__ */ q({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Yt(Ta), r = n.ctx.dialogHidden, i = V(() => n.placement.value.dialog), a = V(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = F(null), c = Fo({
			store: t.store,
			settings: n.ctx.settings,
			playback: o,
			root: s,
			layout: "adv"
		}), l = c.seats;
		function u() {
			r.value ? r.value = !1 : o.advance();
		}
		let d = V(() => t.store.current.value), f = V(() => t.store.scene.value), p = V(() => {
			let e = d.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), m = V(() => o.typedParts(d.value)), h = V(() => o.isTyping.value), g = V(() => ut.value), _ = F(null);
		G([_, g], ([e], t, n) => {
			let r = s.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = To(e), a = () => {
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
		let y = F(/* @__PURE__ */ new Set()), b = F(null), x = V(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (b.value = e.character), b.value;
		});
		function S(e) {
			let n = En.value;
			if (!n || !e || e !== x.value || y.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function C(e, t) {
			y.value = /* @__PURE__ */ new Set([...y.value, e]), En.value?.markFailed(e, t);
		}
		return (t, o) => (Z(), K("div", Zt({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, N(c).rootAttrs.value, { onClick: u }), [
			qt(Bo, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			v() ? (Z(), K("div", Vo, I(v()), 1)) : U("", !0),
			qt(It, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": N(l).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: N(c).onEnter,
				onLeave: N(c).onLeave
			}, {
				default: Wt(() => [(Z(!0), K(Y, null, z(N(l), ({ actor: t }) => (Z(), K("div", Zt({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": p.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, N(c).seatAttrs(t), {
					"data-igs-tier": N(c).tierOf(t),
					"data-stgal-live2d": S(t) ? "" : void 0,
					style: N(c).spriteStyle(t)
				}), [S(t) ? (Z(), X(Co, {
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
				])) : e.store.spriteUrl(t) ? (Z(), K("img", {
					key: 1,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Uo)) : (Z(), K("span", Wo, I(t), 1))], 16, Ho))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			d.value?.event.kind === "image" ? (Z(), X(Ha, {
				key: 1,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (Z(), X($a, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (Z(), X(lo, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (Z(), X(vo, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : U("", !0),
			N(Ri)(d.value?.event) && !N(r) ? (Z(), K("div", Go, [o[2] ||= J("div", { class: "igs-dialog-gradient-veil" }, null, -1), J("div", {
				ref_key: "dialogEl",
				ref: _,
				class: "igs-dialog",
				"data-igs-dialog-skin": g.value,
				"data-igs-has-speaker": p.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				p.value ? (Z(), K("div", qo, I(p.value), 1)) : U("", !0),
				J("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": h.value ? "running" : "complete"
				}, [W(I(m.value[0]), 1), m.value[1] ? (Z(), K("span", Yo, I(m.value[1]), 1)) : U("", !0)], 8, Jo),
				o[1] ||= J("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (Z(), K("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= R(() => {}, ["stop"])
				}, [(Z(!0), K(Y, null, z(i.value, (e) => (Z(), X(Ra, {
					id: e.id,
					key: e.id,
					ctx: N(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Xo)) : U("", !0)
			], 8, Ko)])) : U("", !0)
		], 16));
	}
}), Qo = ["data-stgal-actor", "data-igs-tier"], $o = ["src", "alt"], es = { key: 1 }, ts = ["data-stgal-veil"], ns = {
	key: 0,
	class: "stgal-nvl-name"
}, rs = ["data-igs-typewriter"], is = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, as = /* @__PURE__ */ q({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Yt(Ta).ctx, r = n.playback, i = F(null), a = Fo({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = V(() => t.store.visibleHistory.value), c = V(() => t.store.current.value), l = V(() => {
			let e = c.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), u = F(null);
		G(() => t.store.cursor.value, async () => {
			await H(), u.value?.scrollTo({ top: u.value.scrollHeight });
		});
		function d(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function f(e) {
			return r.typedParts(e);
		}
		return (t, n) => (Z(), K("div", Zt({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, N(a).rootAttrs.value, { onClick: n[0] ||= (e) => N(r).advance() }), [
			qt(Bo, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			qt(It, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": N(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: N(a).onEnter,
				onLeave: N(a).onLeave
			}, {
				default: Wt(() => [(Z(!0), K(Y, null, z(N(o), ({ actor: t }) => (Z(), K("div", Zt({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": l.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, N(a).seatAttrs(t), {
					"data-igs-tier": N(a).tierOf(t),
					style: N(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (Z(), K("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, $o)) : (Z(), K("span", es, I(t), 1))], 16, Qo))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			J("div", {
				ref_key: "streamRef",
				ref: u,
				class: "stgal-nvl-stream",
				"data-stgal-veil": N(o).length > 2 ? "" : void 0
			}, [(Z(!0), K(Y, null, z(s.value, (t) => (Z(), K("div", {
				key: t.index,
				class: P(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [d(t) ? (Z(), K("span", ns, I(d(t)), 1)) : U("", !0), t.event.kind === "image" ? (Z(), X(Ha, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (Z(), X($a, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (Z(), X(lo, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (Z(), X(vo, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Z(), K("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? N(r).isTyping.value ? "running" : "complete" : void 0
			}, [W(I(f(t)[0]), 1), f(t)[1] ? (Z(), K("span", is, I(f(t)[1]), 1)) : U("", !0)], 8, rs))], 2))), 128))], 8, ts)
		], 16));
	}
}), os = ["aria-valuemax", "aria-valuenow"], ss = /* @__PURE__ */ q({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = F(null), a = F(-1), o = V(() => a.value >= 0 ? a.value : n.index), s = V(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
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
		return (t, n) => (Z(), K("div", {
			ref_key: "el",
			ref: i,
			class: P(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
			role: "slider",
			"aria-label": "页码进度",
			"aria-valuemin": "1",
			"aria-valuemax": e.total,
			"aria-valuenow": o.value + 1,
			onPointerdown: R(l, ["stop"]),
			onPointermove: u,
			onPointerup: R(d, ["stop"]),
			onPointercancel: d,
			onClick: n[0] ||= R(() => {}, ["stop"])
		}, [
			n[1] ||= J("div", { class: "stgal-scrubber-track" }, null, -1),
			J("div", {
				class: "stgal-scrubber-fill",
				style: L({ width: s.value })
			}, null, 4),
			J("div", {
				class: "stgal-scrubber-knob",
				style: L({ left: s.value })
			}, null, 4),
			J("div", {
				class: "stgal-scrubber-tip",
				style: L({ left: s.value })
			}, I(o.value + 1) + " / " + I(e.total), 5)
		], 42, os));
	}
}), cs = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge"
], ls = { class: "stgal-log-list" }, us = {
	key: 0,
	class: "stgal-log-scene"
}, ds = [
	"data-read",
	"data-stgal-step",
	"onClick"
], fs = {
	key: 0,
	class: "stgal-log-cut"
}, ps = { class: "stgal-log-body" }, ms = {
	key: 0,
	class: "stgal-log-chip"
}, hs = ["data-igs-typewriter"], gs = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, _s = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, vs = /* @__PURE__ */ q({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Yt(Ta).ctx, r = n.playback, i = V(() => (Pi.value, n.settings.reader)), a = V(() => ve(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), o = V(() => tt(t.store.steps.value, t.store.cursor.value, i.value.perTap)), s = (e) => e.step.index >= o.value && e.step.index <= t.store.cursor.value, c = (e) => !!e.speaker && !e.cont && (!e.step.isUser || i.value.userAvatar);
		function l(e) {
			let n = t.store.spriteUrl(e.speaker), r = { "--stgal-log-hue": Be(e.speaker) };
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
		let f = V(() => {
			let e = t.store.current.value;
			return e ? t.store.pagesByFloor.value.get(e.floor) ?? [] : [];
		}), p = V(() => Math.max(0, f.value.indexOf(t.store.cursor.value)));
		function m(e) {
			let n = f.value[e];
			n !== void 0 && t.store.go(n);
		}
		let h = F(null);
		return G(() => [t.store.cursor.value, a.value.length], async () => {
			await H();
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
		}), (t, n) => (Z(), K("div", {
			class: "stgal-log",
			"data-stgal-avatar": i.value.avatarStyle,
			"data-stgal-user-side": i.value.userSide,
			"data-stgal-mood-size": i.value.moodSize,
			"data-stgal-edge": i.value.edge,
			onClick: n[0] ||= (e) => N(r).advance()
		}, [
			qt(Bo, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[1] ||= J("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			i.value.scrubber && f.value.length > 1 ? (Z(), X(ss, {
				key: 0,
				index: p.value,
				total: f.value.length,
				onSeek: m
			}, null, 8, ["index", "total"])) : U("", !0),
			J("div", {
				ref_key: "scrollEl",
				ref: h,
				class: "stgal-log-scroll"
			}, [J("div", ls, [(Z(!0), K(Y, null, z(a.value, (t) => (Z(), K(Y, { key: t.step.index }, [t.scene ? (Z(), K("div", us, I(t.scene), 1)) : U("", !0), J("div", {
				class: P(["stgal-log-row", {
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
			}, [c(t) ? (Z(), K("span", {
				key: 0,
				class: P(["stgal-log-av", { "stgal-log-av-letter": !e.store.spriteUrl(t.speaker) }]),
				style: L(l(t)),
				"aria-hidden": "true"
			}, [e.store.spriteUrl(t.speaker) ? (Z(), K("span", fs)) : (Z(), K(Y, { key: 1 }, [W(I(t.speaker.slice(0, 1)), 1)], 64))], 6)) : U("", !0), J("div", ps, [t.speaker && !t.cont ? (Z(), K("span", {
				key: 0,
				class: "stgal-log-name",
				style: L({ "--stgal-log-hue": N(Be)(t.speaker) })
			}, [J("b", null, I(t.speaker), 1), i.value.chip && t.mood ? (Z(), K("span", ms, I(t.mood), 1)) : U("", !0)], 4)) : U("", !0), t.step.event.kind === "image" ? (Z(), X(Ha, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (Z(), X($a, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (Z(), X(lo, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (Z(), X(vo, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Z(), K("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? N(r).isTyping.value ? "running" : "complete" : void 0
			}, [W(I(u(t)[0]), 1), u(t)[1] ? (Z(), K("span", gs, I(u(t)[1]), 1)) : U("", !0)], 8, hs))])], 10, ds)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (Z(), K("div", _s, "生成中…")) : U("", !0)])], 512)
		], 8, cs));
	}
});
// src/ui/playback-panel.ts
function ys(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function bs() {
	let e = ta.value, t = pa.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(ga).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${ys("typeSpeed", "打字速度", Gi, e.typeSpeed)}
        ${ys("autoSpeed", "自动播放速度", qi, e.autoSpeed)}
        ${ys("skipMode", "跳过", Yi, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function xs(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && na({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
function Ss(e) {
	let t = e.choices, n = T.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`;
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
function Cs(e, t, n) {
	t.choices = D({
		...t.choices,
		...n
	}), j(e), Ni.value++;
}
function ws(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" ? Cs(t, n, { bodyFallback: r.checked }) : i === "clickAction" ? Cs(t, n, { clickAction: r.value }) : i === "fontSize" && Cs(t, n, { fontSize: Number(r.value) });
	});
}
// src/ui/stage-panel.ts
var Ts = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function Es(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ds(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function Os(e, t = !0) {
	let n = _(e.sprite, e.scene);
	return [...He, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${ct[e]}</option>`).join("");
}
function ks(t) {
	let n = t.transition, i = [["off", "关"], ...xt.map((e) => [e, r[e]])].map(([e, t]) => `<option value="${e}" ${(n.enabled ? n.effect : "off") === e ? "selected" : ""}>${t}</option>`).join(""), a = oe.map((e) => `<option value="${e}" ${n.speed === e ? "selected" : ""}>${h[e]}</option>`).join(""), o = t.grade, s = e.map((e) => `<option value="${e}" ${o.strength === e ? "selected" : ""}>${we[e]}</option>`).join("");
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="scene">
            <b>转场与标题卡</b>
            <div class="stgal-settings-row">
                <span>背景转场</span>
                <select class="text_pole" data-stgal-scene="effect">${i}</select>
            </div>
            <div class="stgal-settings-row">
                <span>过场速度</span>
                <select class="text_pole" data-stgal-scene="speed">${a}</select>
            </div>
            ${Ds("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", t.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${Ds("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", t.titleCard.onLocation)}
                ${Ds("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", t.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${Ds("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", o.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${s}</select>
            </div>
            ${Ds("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", o.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function As(e) {
	let n = e.sprite, r = rt.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${be[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${Es(n.actions.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>世界观</span>
            <select class="text_pole" data-stgal-stage="worldview">${Re.map((n) => `<option value="${n}" ${e.worldview === n ? "selected" : ""}>${t[n]}</option>`).join("")}</select>
        </div>
        <small class="stgal-settings-hint">故事发生的时代 / 题材：换过场标题卡与物品卡的样子（古代出宣纸竖幅），并告诉模型用这个时代的说法。角色卡或图包清单写了世界观时以它们为准，这里是都没写时用的。</small>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${Os(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${Ts.map(([e, t]) => Ds(`data-stgal-sprite-motion="${e}"`, t, n.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${Ds("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", n.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${r}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${Ds("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", n.plantFeet)}
        ${ks(e.scene)}
    `;
}
function js(e, t, n) {
	n.sprite && (t.sprite = bt(n.sprite)), n.scene && (t.scene = v(n.scene)), n.worldview !== void 0 && (t.worldview = Ie(n.worldview), mr(e, t)), j(e), Mi.value++;
}
function Ms(e, t, n) {
	let r = () => {
		e.innerHTML = As(n);
	}, i = (e, i = !1) => {
		js(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = Os(n, !1), t.value = _(n.sprite, n.scene));
	};
	e.addEventListener("change", (e) => {
		let t = e.target, r = n.sprite, a = n.scene;
		if (t.dataset.stgalStage === "worldview") {
			i({ worldview: t.value });
			return;
		}
		if (t.dataset.stgalStage === "preset") {
			if (t.value !== "custom") {
				let e = t.value;
				i({
					sprite: Ce(r, e),
					scene: ae(a, e)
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
				[l]: _t(t.value)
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
				words: Qe()
			}
		} }, !0), e.querySelector("details")?.setAttribute("open", "");
	});
}
// src/ui/draw-panel.ts
function Ns(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ps(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Ns(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Ns(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Ns(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Ns(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Fs(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of rn()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Ns(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = fn();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = sn(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Ns(e.version)} 可用 · 白名单 ${Ns(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = fn();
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
			await un(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await on(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Ns(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = Ke({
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
			let r = await gn(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Nt(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Ns(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), on(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = Ke({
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
var Is = {
	tolerance: 40,
	feather: !0
};
function Ls(e, t, n) {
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
function Rs(e, t, n, r = Is) {
	let [i, a, o] = Ls(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function zs(e, t = Is) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Rs(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function Bs(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Vs(e, t, n, r, i, a, o) {
	let s = ye(t, n), c = await ln(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: Se(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await zs(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var Hs = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Us = { class: "stgal-studio-head" }, Ws = { class: "stgal-studio-card" }, Gs = { class: "stgal-studio-form" }, Ks = { class: "stgal-studio-row" }, qs = ["value"], Js = ["value"], Ys = { class: "stgal-studio-row" }, Xs = { class: "stgal-studio-row stgal-studio-row-top" }, Zs = { class: "stgal-studio-row" }, Qs = { class: "stgal-studio-row" }, $s = ["disabled"], ec = { class: "stgal-studio-row" }, tc = ["disabled"], nc = { class: "stgal-studio-moods" }, rc = ["value"], ic = { class: "stgal-studio-actions" }, ac = ["disabled"], oc = ["disabled"], sc = ["disabled"], cc = { "data-stgal-studio-mode": "" }, lc = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, uc = { class: "stgal-studio-grid" }, dc = ["data-stgal-studio-cell", "data-stgal-studio-state"], fc = { class: "stgal-studio-thumb" }, pc = ["src", "alt"], mc = { key: 1 }, hc = {
	key: 2,
	class: "stgal-studio-error"
}, gc = { key: 3 }, _c = { class: "stgal-studio-cell-bar" }, vc = { key: 0 }, yc = ["onUpdate:modelValue"], bc = ["disabled", "onClick"], xc = "平和", Sc = /* @__PURE__ */ q({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = nr(n.host)[0] ?? "", a = n.settings.studio, o = F(a.dna[0]?.name ?? ""), s = wt(structuredClone(a.dna[0] ?? Ve(""))), c = F([...a.moods]), l = wt(/* @__PURE__ */ new Map()), u = F(!1), d = F(""), f = F(null), p = F(""), m = null, h = (e) => {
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
		}, g = V(() => [...l].filter(([, e]) => e.state === "done" && e.keep && e.blob)), _ = V(() => !u.value && !!s.name.trim() && !!s.appearance.trim());
		function v() {
			let e = st(s);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...c.value], j(n.host);
		}
		function y() {
			for (let e of l.values()) e.url && URL.revokeObjectURL(e.url);
			l.clear();
		}
		function b(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(s, structuredClone(t ?? Ve(""))), o.value = t?.name ?? "", y();
		}
		function x() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function S() {
			let e = await mn(n.settings);
			f.value = e ? e.img2img : null, p.value = e?.label ?? "";
		}
		let C = V(() => f.value === null ? "没有可用的出图通道" : f.value ? `图生图差分（${p.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${p.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function w(e) {
			let t = l.get(xc);
			return t?.state === "done" && t.raw && t.key === Bs(e) ? t.raw : null;
		}
		async function ee(e, t) {
			let r = h(e);
			r.state = "running", r.error = "";
			try {
				let i = st(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== xc && f.value ? w(i) : null;
				if (e !== xc && f.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await Vs(n.settings, i, e, t, o, m?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: Bs(i),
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
					for (let n of e) if (m.signal.aborted || (await ee(n, t(n)), n === xc && f.value && h(n).state !== "done")) break;
				} finally {
					u.value = !1, m = null;
				}
			}
		}
		let E = () => T([xc], () => 0);
		function D() {
			let e = st(s), t = c.value.filter((e) => e !== xc && h(e).state !== "done");
			return T(!e || !w(e) || c.value.includes(xc) && h(xc).state !== "done" ? [xc, ...t] : t, () => 0);
		}
		async function O(e) {
			await T([e], () => h(e).attempt + 1), e === xc && f.value && [...l].some(([e, t]) => e !== xc && t.state === "done") && (d.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let te = () => m?.abort();
		async function k() {
			if (!u.value && i && g.value.length) {
				v(), u.value = !0;
				try {
					let e = g.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await Dt(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return G(c, () => {
			a.moods = [...c.value], j(n.host);
		}), Gt(() => void S()), Xt(() => {
			m?.abort(), y();
		}), (t, n) => (Z(), K("div", Hs, [
			J("header", Us, [
				n[15] ||= J("b", null, "立绘工坊", -1),
				J("span", Ws, "写入角色卡：" + I(N(i) || "（未打开角色聊天）"), 1),
				J("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			J("section", Gs, [
				J("div", Ks, [n[17] ||= J("label", null, "已存角色", -1), J("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => b(e.target.value)
				}, [n[16] ||= J("option", { value: "" }, "（新角色）", -1), (Z(!0), K(Y, null, z(N(a).dna, (e) => (Z(), K("option", {
					key: e.name,
					value: e.name
				}, I(e.name), 9, Js))), 128))], 40, qs)]),
				J("div", Ys, [n[18] ||= J("label", null, "角色名", -1), B(J("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[Ft, s.name]])]),
				J("div", Xs, [n[19] ||= J("label", null, "外观标签", -1), B(J("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[Ft, s.appearance]])]),
				J("div", Zs, [n[20] ||= J("label", null, "负面词", -1), B(J("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[Ft, s.negativePrompt]])]),
				J("div", Qs, [
					n[21] ||= J("label", null, "尺寸", -1),
					B(J("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						Ft,
						s.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= J("span", null, "×", -1),
					B(J("input", {
						"onUpdate:modelValue": n[6] ||= (e) => s.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						Ft,
						s.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= J("label", null, "种子", -1),
					B(J("input", {
						"onUpdate:modelValue": n[7] ||= (e) => s.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						Ft,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					J("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: x
					}, "🎲", 8, $s)
				]),
				J("div", ec, [
					J("label", null, [B(J("input", {
						"onUpdate:modelValue": n[8] ||= (e) => N(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => N(j)(e.host)
					}, null, 544), [[zt, N(a).cutout]]), n[24] ||= W(" 抠除纯色背景", -1)]),
					n[25] ||= J("label", null, "容差", -1),
					B(J("input", {
						"onUpdate:modelValue": n[10] ||= (e) => N(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => N(j)(e.host)
					}, null, 544), [[
						Ft,
						N(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= J("label", null, "差分强度", -1),
					B(J("input", {
						"onUpdate:modelValue": n[12] ||= (e) => N(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: f.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => N(j)(e.host)
					}, null, 40, tc), [[
						Ft,
						N(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				J("div", nc, [(Z(!0), K(Y, null, z(N(nt), (e) => (Z(), K("label", { key: e }, [B(J("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, rc), [[zt, c.value]]), W(" " + I(e), 1)]))), 128))]),
				J("div", ic, [
					J("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "base",
						onClick: E
					}, "试画底图（平和）", 8, ac),
					J("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "all",
						onClick: D
					}, "批量生成所选表情", 8, oc),
					u.value ? (Z(), K("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: te
					}, "停止")) : U("", !0),
					J("button", {
						type: "button",
						disabled: u.value || !N(i) || !g.value.length,
						"data-stgal-studio-action": "commit",
						onClick: k
					}, " 写入图包（" + I(g.value.length) + "） ", 9, sc)
				]),
				J("small", cc, I(C.value), 1),
				d.value ? (Z(), K("div", lc, I(d.value), 1)) : U("", !0)
			]),
			J("section", uc, [(Z(!0), K(Y, null, z(c.value, (e) => (Z(), K("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": h(e).state
			}, [J("div", fc, [h(e).url ? (Z(), K("img", {
				key: 0,
				src: h(e).url,
				alt: e
			}, null, 8, pc)) : h(e).state === "running" ? (Z(), K("span", mc, "出图中…")) : h(e).state === "error" ? (Z(), K("span", hc, I(h(e).error), 1)) : (Z(), K("span", gc, "未生成"))]), J("div", _c, [
				J("b", null, I(e), 1),
				h(e).state === "done" ? (Z(), K("label", vc, [B(J("input", {
					"onUpdate:modelValue": (t) => h(e).keep = t,
					type: "checkbox"
				}, null, 8, yc), [[zt, h(e).keep]]), n[27] ||= W(" 保留", -1)])) : U("", !0),
				J("button", {
					type: "button",
					disabled: !_.value,
					title: "换种子重画这一张",
					onClick: (t) => O(e)
				}, "↻", 8, bc)
			])], 8, dc))), 128))])
		]));
	}
}), Cc = "data-stgal-select-native", wc = "(max-width: 640px)", Tc = 0, Ec = /* @__PURE__ */ new WeakMap(), Dc = /* @__PURE__ */ new WeakSet();
function Oc(e, t, n, r) {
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
var kc = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function Ac(e) {
	if (Ec.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${kc}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, Pc?.entry.select === e && Pc.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	Ec.set(e, o), e.setAttribute(Cc, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), Oc(e, HTMLSelectElement.prototype, "value", a), Oc(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) Dc.has(t) || (Dc.add(t), Oc(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => Pc?.entry === o ? Rc() : Ic(o)), n.addEventListener("keydown", (e) => Hc(e, o)), a();
}
function jc(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function Mc(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function Nc(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!Mc(e)) {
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
var Pc = null;
function Fc(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function Ic(e) {
	Rc();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(wc).matches, i = `stgal-select-${++Tc}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(Nc(n))) a.style.setProperty(e, t);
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
	Pc = l, l.render();
	let u = jc(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), Lc(a, n, r), Bc(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && zc(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && Rc();
	}, f = (e) => {
		a.contains(e.target) || Rc();
	}, p = () => Rc();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => Rc()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function Lc(e, t, n) {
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
function Rc() {
	let e = Pc;
	Pc = null, e?.cleanup();
}
function zc(e, t) {
	let { select: n, button: r } = e;
	Rc(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function Bc(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Vc(e, t) {
	e.active = t, e.render(), Bc(e.list);
}
function Hc(e, t) {
	if (e.key === "Tab") {
		Rc();
		return;
	}
	let n = Pc?.entry === t ? Pc : null, r = Fc(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), Ic(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Vc(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Vc(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Vc(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Vc(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), zc(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), Rc();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Vc(n, o);
	}
}
var Uc = /* @__PURE__ */ new WeakSet();
function Wc(e) {
	if (Uc.has(e)) return;
	Uc.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	Oc(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function Gc(e) {
	e instanceof HTMLSelectElement ? Ac(e) : e instanceof HTMLInputElement && e.type === "range" && Wc(e), e.querySelectorAll?.("select").forEach((e) => Ac(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => Wc(e));
}
function Kc(e) {
	Gc(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && Gc(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || Ec.get(e)?.button.remove();
		});
		Pc && !Pc.entry.select.isConnected && Rc();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), Pc && e.contains(Pc.entry.button) && Rc();
	};
}
// src/ui/studio-root.ts
var qc = "stgal-studio-root", Jc = null, Yc = null;
function Xc(e, t) {
	if (Jc) return;
	let n = document.createElement("div");
	n.id = qc, n.className = "stgal-studio-overlay", Ht().appendChild(n), Jc = Pt(Sc, {
		host: e,
		settings: t,
		onClose: Zc
	}), Jc.mount(n), Yc = Kc(n);
}
function Zc() {
	Yc?.(), Yc = null, Jc?.unmount(), Jc = null, document.getElementById(qc)?.remove();
}
// src/ui/settings/sections.ts
function Qc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function $c(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function el(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function tl(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${Qc(t)}</option>`).join("")}</select>`;
}
var nl = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function rl(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${tl("data-stgal", "layout", nl, e)}
        </div>
    `;
}
function il(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function al(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = pe.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${tl("data-stgal-reader", "window", he, t.window)}
        </div>
        <small class="stgal-settings-hint">浮窗：拖顶栏移动、拖四角改大小，位置大小记在本机。工具栏的「全屏」按钮（Shift+回车）在哪种窗口里都能用。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${tl("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${tl("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${tl("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${tl("data-stgal-reader", "avatarStyle", sl("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${tl("data-stgal-reader", "edge", sl("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${tl("data-stgal-reader", "userSide", sl("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${tl("data-stgal-reader", "moodSize", sl("moodSize"), t.moodSize)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="scrubber" ${t.scrubber ? "checked" : ""}><span>纵向页码进度条（顶部一条，拖到本楼哪页就跳到哪页）</span></label>
        <small class="stgal-settings-hint">头像描边与底色、情绪胶囊的样子跟着皮肤。出字方式与速度在「播放」分区的打字机里调。</small>
    `;
}
var ol = {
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
function sl(e) {
	let t = ol[e];
	return Pe[e].map((e) => [e, t[e]]);
}
var cl = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function ll(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : cl.has(r) ? Number(e.value) : e.value;
			n.reader = Ke({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, j(t), Pi.value++;
		});
	});
}
var ul = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, dl = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, fl = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function pl(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? Qc(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function ml(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${tl("data-stgal-tb", "plate", ie.map((e) => [e, ul[e]]), t.plate)}
        </div>
        ${pl("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${tl("data-stgal-tb", "split", f.map((e) => [e, dl[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${pl("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${tl("data-stgal-tb", "dialogBarAlign", o.map((e) => [e, fl[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function hl(e, t, n) {
	let r = (e) => {
		n.toolbar = Le({
			...n.toolbar,
			...e
		}), j(t), ji.value++, i();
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
			let t = ze();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = ml(n);
		}
	});
}
function gl(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function _l(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), j(t), mr(t, n);
	});
}
function vl() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n        <hr>\n        <b>默认背景</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"default-bg\"></button>\n        </div>\n        <small data-stgal=\"default-bg-hint\"></small>\n    ";
}
function yl(e, t) {
	e.querySelector("[data-stgal=\"default-bg\"]").textContent = t ? "移除默认背景" : "加入默认背景", e.querySelector("[data-stgal=\"default-bg-hint\"]").textContent = t ? `已加入内置的 ${Qn.length} 个场景（现代 ${Qn.filter((e) => !e.ancient).length}、古风 ${Qn.filter((e) => e.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。` : "内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。";
}
async function bl(e) {
	let t = Vn(new Uint8Array(await e.arrayBuffer()));
	return await At(t), t.characterName;
}
function xl(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await kt();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Qc(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${$c(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Qc(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${Qc(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Xc(t, n)), yl(e, n.defaultBackgrounds), r("default-bg").addEventListener("click", () => {
		n.defaultBackgrounds = !n.defaultBackgrounds, j(t), Mi.value++, yl(e, n.defaultBackgrounds), mr(t, n), el("success", n.defaultBackgrounds ? "已加入默认背景。" : "已移除默认背景。");
	});
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				el("success", `已导入角色卡「${await bl(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				el("error", `导入失败：${e.message}`);
			}
			await a(), mr(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await Mt(i), await a(), mr(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function Sl() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Cl(e, t, n) {
	Object.assign(t, Ke(n)), j(e), yt(t.theme), Mn(t), Mi.value++, mr(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function wl(e, t, n, r) {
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
			Cl(t, n, i.settings), el("success", "设置已导入。"), r();
		} catch (e) {
			el("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var Tl = ["data-tab"], El = { class: "stgal-ix-bar" }, Dl = { class: "stgal-set-main" }, Ol = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, kl = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], Al = ["data-stgal-set-body"], jl = 640, Ml = /* @__PURE__ */ q({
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
		], a = F(null), o = F(null), s = F(typeof window < "u" && window.innerWidth <= jl), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="theme">${Oa(a)}</div>${rl(s.chosenLayout.value)}<div data-stgal="reader">${al(a)}</div>`, Aa(u(t, "theme"), r, a), il(t, (e) => s.setLayout(e)), ll(u(t, "reader"), r, a);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${bs()}</div><hr><div data-stgal="choices">${Ss(a)}</div>`, xs(u(t, "playback")), ws(u(t, "choices"), r, a);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${As(a)}</div>`, Ms(u(t, "stage"), r, a);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${ml(a)}</div>`, hl(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${Ps(a)}</div>`, Fs(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${vl()}</div>`, l = xl(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), Ct();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${gl(a)}</div><hr><div data-stgal="data">${Sl()}</div>`, _l(t, r, a), wl(t, r, a, () => {
					ji.value++, d("data");
				});
			}
			t.scrollTop = 0;
		}
		function f(e) {
			Q.value = {
				...Q.value,
				tab: e
			};
		}
		return G(() => Q.value.tab, (e) => void H(() => d(e))), Gt(() => {
			if (d(Q.value.tab), H(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= jl);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), Xt(() => {
			l?.(), c?.disconnect();
		}), (e, t) => (Z(), K("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= R((e) => r("close"), ["self"]), t[2] ||= R(() => {}, ["stop"])]
		}, [J("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: P(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": N(Q).tab
		}, [J("header", El, [t[3] ||= J("b", { class: "stgal-ix-title" }, "设置", -1), J("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), J("div", Dl, [J("nav", Ol, [(Z(!0), K(Y, null, z(N(Ai), ([e, t]) => (Z(), K("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": N(Q).tab === e,
			onClick: (t) => f(e)
		}, I(t), 9, kl))), 128))]), J("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": N(Q).tab
		}, null, 8, Al)])], 10, Tl)]));
	}
}), Nl = { class: "stgal-resume-label" }, Pl = 8e3, Fl = /* @__PURE__ */ q({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = V(() => t.store.resumeOffer.value), r = F(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = V(() => t.store.indexTab.value ? null : n.value);
		return G(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), Pl), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), Xt(a), (t, n) => (Z(), X(Bt, { name: "stgal-resume" }, {
			default: Wt(() => [s.value ? (Z(), K("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= R(() => {}, ["stop"])
			}, [
				J("span", Nl, [
					n[3] ||= W("上次读到", -1),
					J("b", null, "第 " + I(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (Z(), K(Y, { key: 0 }, [W(" · 第 " + I(s.value.page + 1) + " 页", 1)], 64)) : U("", !0)
				]),
				J("button", {
					type: "button",
					class: "stgal-resume-btn stgal-resume-go",
					"data-stgal-resume": "continue",
					onClick: n[0] ||= (t) => e.store.acceptResume()
				}, "继续"),
				J("button", {
					type: "button",
					class: "stgal-resume-btn",
					"data-stgal-resume": "latest",
					onClick: n[1] ||= (t) => e.store.jumpToEnd()
				}, "从最新开始")
			], 512)) : U("", !0)]),
			_: 1
		}));
	}
}), Il = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, Ll = /* @__PURE__ */ q({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = F(""), i = null;
		return G(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), Xt(() => {
			i && clearTimeout(i);
		}), (e, t) => (Z(), X(Bt, { name: "stgal-notice" }, {
			default: Wt(() => [r.value ? (Z(), K("div", Il, I(r.value), 1)) : U("", !0)]),
			_: 1
		}));
	}
}), Rl = ["data-stage"], zl = { class: "stgal-rewind-text" }, Bl = { class: "stgal-rewind-actions" }, Vl = ["disabled"], Hl = ["disabled"], Ul = /* @__PURE__ */ q({
	__name: "RewindConfirm",
	props: {
		store: {},
		target: {}
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = F("confirm"), a = F("");
		async function o(e = !1) {
			let t = await n.store.rewind(n.target, e);
			t.ok ? r("done") : t.reason === "swipe-changed" && !e ? i.value = "swipe" : (a.value = t.text, i.value = "failed");
		}
		return (t, n) => (Z(), K("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [J("p", zl, I(i.value === "confirm" ? N(Zr) : i.value === "swipe" ? N(Qr) : a.value), 1), J("div", Bl, [i.value === "failed" ? U("", !0) : (Z(), K("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, I(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, Vl)), J("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, I(i.value === "failed" ? "知道了" : "取消"), 9, Hl)])], 8, Rl));
	}
}), Wl = ["data-drawer"], Gl = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, Kl = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, ql = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, Jl = ["disabled"], Yl = ["disabled"], Xl = ["disabled", "title"], Zl = ["disabled"], Ql = { class: "stgal-floors-tools" }, $l = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, eu = ["value"], tu = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, nu = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], ru = { class: "stgal-floors-chapter-name" }, iu = { "aria-hidden": "true" }, au = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], ou = { class: "stgal-floors-no" }, su = { class: "stgal-floors-copy" }, cu = { class: "stgal-floors-who" }, lu = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, uu = {
	key: 1,
	class: "stgal-floors-mark"
}, du = { class: "stgal-floors-text" }, fu = ["aria-label"], pu = {
	key: 2,
	class: "stgal-floors-empty"
}, mu = ["data-stgal-recall-floor"], hu = { class: "stgal-floors-head" }, gu = ["aria-expanded"], _u = { class: "stgal-floors-meta" }, vu = { key: 0 }, yu = { key: 1 }, bu = ["aria-expanded"], xu = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], Su = {
	key: 0,
	class: "stgal-recall-name"
}, Cu = { class: "stgal-recall-text" }, wu = {
	key: 2,
	class: "stgal-floors-empty"
}, Tu = { class: "stgal-floors-nav" }, Eu = ["disabled"], Du = ["disabled"], Ou = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, ku = 28, Au = /* @__PURE__ */ q({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = mi(Date.now()), i = F(ui());
		G(i, (e) => di(e));
		let a = F(/* @__PURE__ */ new Set()), o = V(() => n.indexFloors.value), s = V(() => new Map(o.value.map((e) => [e.floor, e]))), c = V(() => vi(o.value, i.value, a.value, r)), l = V(() => yi(c.value)), u = V(() => n.position.value?.floor ?? -1), d = V(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = F(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = F(""), m = V(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = V(() => {
			let e = [], t = d.value;
			e.push(t >= 0 ? `上次 第 ${t} 楼` : "还没有阅读记录"), n.readVersion.value;
			let r = n.progress.far();
			r && e.push(`最远 第 ${r.floor} 楼`);
			let i = o.value[o.value.length - 1];
			return i && e.push(`最新 第 ${i.floor} 楼`), e.join(" · ");
		}), g = F(null), _ = F(0), v = F(400), y = 0;
		function b() {
			y ||= requestAnimationFrame(() => {
				y = 0, _.value = g.value?.scrollTop ?? 0;
			});
		}
		let x = V(() => bi(l.value.offsets, l.value.total, _.value, v.value)), S = V(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		Gt(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), H(() => w(f.value));
		}), Xt(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = xi(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - fi.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		G(i, () => void H(() => w(f.value)));
		function ee(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let T = F(t.narrow);
		G(() => t.narrow, (e) => {
			T.value = e;
		});
		function E(e) {
			T.value = e, e && H(() => w(f.value));
		}
		let D = null;
		function O(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			D = T.value || n.clientX - r <= ku ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function te(e) {
			if (!D) return;
			let t = e.changedTouches[0], n = D;
			if (D = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !T.value ? E(!0) : r < 0 && T.value && E(!1));
		}
		function k(e) {
			f.value = e, p.value = "", t.narrow && (T.value = !1);
		}
		let ne = F(!1);
		G(f, () => {
			ne.value = !1;
		});
		let re = F("");
		function ie() {
			let e = String(re.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = wi(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = Si(o.value, i.value, s.floor, r);
			c && a.value.has(c) && ee(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, H(() => w(s.floor));
		}
		let ae = V(() => n.farUnreadFloor.value), oe = V(() => d.value >= 0), A = V(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), se = V(() => n.position.value?.floor === f.value ? n.position.value.page : -1), ce = {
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
			n && (f.value = n.floor, H(() => w(n.floor)));
		}
		let de = F(null);
		return G(f, () => void H(() => {
			let e = de.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (Z(), K("div", {
			class: P(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && T.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? T.value ? "open" : "closed" : void 0,
			onTouchstartPassive: O,
			onTouchendPassive: te
		}, [
			J("aside", Gl, [
				J("p", Kl, I(h.value), 1),
				J("div", ql, [
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !oe.value,
						onClick: _[0] ||= (e) => N(n).indexJump("resume")
					}, "续读", 8, Jl),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => N(n).indexJump("first")
					}, "第一楼", 8, Yl),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: ae.value == null,
						title: ae.value == null ? "没有未读的楼" : `第 ${ae.value} 楼`,
						onClick: _[2] ||= (e) => N(n).indexJump("unread")
					}, "最远未读", 8, Xl),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => N(n).indexJump("latest")
					}, "最新", 8, Zl)
				]),
				J("div", Ql, [J("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: R(ie, ["prevent"])
				}, [_[14] ||= J("svg", {
					viewBox: "0 0 24 24",
					width: "15",
					height: "15",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"aria-hidden": "true"
				}, [J("circle", {
					cx: "11",
					cy: "11",
					r: "7"
				}), J("path", { d: "m20 20-3.5-3.5" })], -1), B(J("input", {
					"onUpdate:modelValue": _[4] ||= (e) => re.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[Ft, re.value]])], 32), J("label", $l, [_[15] ||= J("span", { class: "stgal-sr" }, "楼层分组", -1), B(J("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(Z(!0), K(Y, null, z(N(si), ([e, t]) => (Z(), K("option", {
					key: e,
					value: e
				}, I(t), 9, eu))), 128))], 512), [[Vt, i.value]])])]),
				p.value ? (Z(), K("p", tu, I(p.value), 1)) : U("", !0),
				c.value.length ? (Z(), K("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [J("div", {
					class: "stgal-floors-inner",
					style: L({ height: `${l.value.total}px` })
				}, [(Z(!0), K(Y, null, z(S.value, (e) => (Z(), K(Y, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (Z(), K("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: L({
						top: `${e.top}px`,
						height: `${N(fi).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => ee(e.row.key)
				}, [
					J("span", ru, I(e.row.name), 1),
					J("small", null, I(e.row.count) + " 楼", 1),
					J("i", iu, I(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, nu)) : (Z(), K("button", {
					key: 1,
					type: "button",
					class: P(["stgal-floors-row stgal-floors-floor", [`is-${N(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: L({
						top: `${e.top}px`,
						height: `${N(fi).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": N(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => k(e.row.floor)
				}, [
					J("span", ou, I(e.row.floor), 1),
					J("span", su, [J("span", cu, [J("b", null, I(N(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (Z(), K("small", lu, "当前")) : e.row.floor === d.value ? (Z(), K("small", uu, "书签")) : U("", !0)]), J("span", du, I(N(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					N(n).floorState(e.row.floor) === "read" ? U("", !0) : (Z(), K("i", {
						key: 0,
						class: P(["stgal-floors-dot", `is-${N(n).floorState(e.row.floor)}`]),
						"aria-label": ce[N(n).floorState(e.row.floor)]
					}, null, 10, fu))
				], 14, au))], 64))), 128))], 4)], 544)) : (Z(), K("p", pu, "没有可读的楼层"))
			]),
			e.narrow ? (Z(), K("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => E(!1)
			})) : U("", !0),
			A.value ? (Z(), K("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": A.value.floor
			}, [
				J("header", hu, [
					e.narrow ? (Z(), K("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": T.value,
						onClick: _[7] ||= (e) => E(!T.value)
					}, [..._[16] ||= [J("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [J("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), W("楼层 ", -1)]], 8, gu)) : U("", !0),
					J("p", _u, [
						J("span", null, "第 " + I(A.value.floor) + " 楼", 1),
						A.value.place ? (Z(), K("span", vu, I(A.value.place), 1)) : U("", !0),
						A.value.day ? (Z(), K("span", yu, I(N(gi)(A.value.day, N(r))), 1)) : U("", !0),
						J("span", { class: P(`is-${A.value.state}`) }, I(ce[A.value.state]), 3)
					]),
					J("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => N(n).jumpTo(N(n).floorStart(A.value.floor))
					}, "阅读"),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": ne.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => ne.value = !ne.value
					}, "重来", 8, bu)
				]),
				ne.value ? (Z(), X(Ul, {
					key: 0,
					store: N(n),
					target: N(n).floorRewindTarget(A.value.floor),
					onDone: _[10] ||= (e) => ne.value = !1
				}, null, 8, ["store", "target"])) : U("", !0),
				A.value.lines.length ? (Z(), K("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: de,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(Z(!0), K(Y, null, z(A.value.lines, (e) => (Z(), K("li", { key: e.index }, [J("button", {
					type: "button",
					class: P(["stgal-recall-line", {
						"is-unread": !le(A.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === se.value ? "true" : void 0,
					onClick: (t) => N(n).jumpTo(e.index)
				}, [e.label ? (Z(), K("b", Su, I(e.label), 1)) : U("", !0), J("span", Cu, I(e.text), 1)], 10, xu)]))), 128))], 512)) : (Z(), K("p", wu, "这楼没有可读的文字")),
				J("footer", Tu, [
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: A.value.pos <= 0,
						onClick: _[11] ||= (e) => ue(-1)
					}, "← 上一楼", 8, Eu),
					J("span", null, I(A.value.pos + 1) + " / " + I(o.value.length), 1),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: A.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => ue(1)
					}, "下一楼 →", 8, Du)
				])
			], 8, mu)) : (Z(), K("div", Ou, [
				e.narrow ? (Z(), K("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => E(!0)
				}, "楼层")) : U("", !0),
				_[17] ||= J("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				J("h3", null, I(m.value) + " / " + I(o.value.length) + " 楼", 1),
				_[18] ||= J("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, Wl));
	}
}), ju = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, Mu = { class: "stgal-saves-side" }, Nu = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, Pu = ["disabled"], Fu = ["disabled", "title"], Iu = { "data-stgal-save-count": "" }, Lu = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, Ru = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], zu = ["src"], Bu = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, Vu = { class: "stgal-saves-copy" }, Hu = {
	key: 0,
	class: "stgal-saves-tag"
}, Uu = {
	key: 1,
	class: "stgal-saves-empty"
}, Wu = ["data-stgal-detail"], Gu = { class: "stgal-saves-hero" }, Ku = ["src"], qu = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, Ju = { class: "stgal-saves-meta" }, Yu = { key: 0 }, Xu = {
	key: 1,
	class: "stgal-saves-title"
}, Zu = {
	key: 2,
	class: "stgal-saves-head"
}, Qu = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, $u = {
	key: 5,
	class: "stgal-saves-actions"
}, ed = ["disabled"], td = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, nd = /* @__PURE__ */ q({
	__name: "SaveSlotsPane",
	props: { store: {} },
	setup(e) {
		let t = e, n = V(() => {
			let e = t.store.quickSlot.value;
			return [...e ? [{
				...e,
				isQuick: !0
			}] : [], ...t.store.saveSlots.value.map((e) => ({
				...e,
				isQuick: !1
			}))];
		}), r = V(() => t.store.saveSlots.value.length), i = V(() => r.value >= 10), a = V(() => !!t.store.position.value), o = F(""), s = V(() => n.value.find((e) => e.key === o.value) ?? null);
		G(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = F(""), l = F(!1), u = F(""), d = F(null);
		G(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : Bi(e);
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
			t.store.quickSave() && (o.value = Nr);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await H(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === Bi(e) ? "" : u.value), !1);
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
		return (t, p) => (Z(), K("div", ju, [J("aside", Mu, [J("div", Nu, [J("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, Pu), J("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= W(" 存到新档位", -1), J("small", Iu, I(r.value) + "/" + I(N(10)), 1)], 8, Fu)]), n.value.length ? (Z(), K("ol", Lu, [(Z(!0), K(Y, null, z(n.value, (t) => (Z(), K("li", { key: t.key }, [J("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (Z(), K("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, zu)) : (Z(), K("span", Bu)), J("span", Vu, [J("strong", null, [t.isQuick ? (Z(), K("i", Hu, "快速")) : U("", !0), W(I(f(t)), 1)]), J("small", null, I(N(Bi)(t)) + " · " + I(m(t.at)), 1)])], 8, Ru)]))), 128))])) : (Z(), K("p", Uu, "还没有存档"))]), s.value ? (Z(), K("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			J("div", Gu, [e.store.thumbUrl(s.value.thumb) ? (Z(), K("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, Ku)) : (Z(), K("span", qu))]),
			J("p", Ju, [
				J("span", null, I(N(Bi)(s.value)), 1),
				s.value.place ? (Z(), K("span", Yu, I(s.value.place), 1)) : U("", !0),
				J("span", null, I(m(s.value.at)), 1)
			]),
			l.value ? B((Z(), K("input", {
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
			}, null, 544)), [[Ft, u.value]]) : (Z(), K("h3", Xu, I(f(s.value)), 1)),
			s.value.head ? (Z(), K("p", Zu, I(s.value.head), 1)) : U("", !0),
			c.value === "rewind" ? (Z(), X(Ul, {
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
			}, null, 8, ["store", "target"])) : c.value ? (Z(), K("div", Qu, [
				J("span", null, I(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				J("button", {
					type: "button",
					class: P(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, I(c.value === "delete" ? "删除" : "覆盖"), 3),
				J("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (Z(), K("div", $u, [
				J("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-primary",
					"data-stgal-act": "read",
					onClick: p[6] ||= (e) => v(s.value)
				}, "阅读"),
				J("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rewind",
					title: "从这个存档开一个新分支聊天，原聊天不变",
					onClick: p[7] ||= (e) => c.value = "rewind"
				}, "重来"),
				J("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rename",
					onClick: p[8] ||= (e) => y(s.value)
				}, "改名"),
				J("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "overwrite",
					disabled: !a.value,
					onClick: p[9] ||= (e) => c.value = "overwrite"
				}, "覆盖", 8, ed),
				J("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, Wu)) : (Z(), K("div", td, [p[12] ||= J("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), J("p", null, I(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), rd = ["data-tab"], id = { class: "stgal-ix-bar" }, ad = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, od = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], sd = 640, cd = /* @__PURE__ */ q({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = F(null), n = F(typeof window < "u" && window.innerWidth <= sd), r = null;
		Gt(() => {
			if (H(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= sd);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), Xt(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (Z(), K("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= R((t) => e.store.closeIndex(), ["self"]), a[2] ||= R(() => {}, ["stop"])]
		}, [J("section", {
			ref_key: "el",
			ref: t,
			class: P(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [J("header", id, [
			a[3] ||= J("b", { class: "stgal-ix-title" }, "目录", -1),
			J("div", ad, [(Z(), K(Y, null, z(i, ([t, n]) => J("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, I(n), 9, od)), 64))]),
			J("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (Z(), X(Au, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (Z(), X(nd, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, rd));
	}
}), ld = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], ud = {
	key: 0,
	class: "stgal-title-main"
}, dd = {
	key: 1,
	class: "stgal-title-sub"
}, fd = /* @__PURE__ */ q({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = V(() => t.title.card.value), r = V(() => pt(ut.value).tone);
		return (t, i) => n.value ? (Z(), K("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": n.value.ancient ? void 0 : r.value,
			"data-stgal-ancient": n.value.ancient || void 0,
			"data-igs-seal": n.value.seal,
			style: L({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= R((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (Z(), K("div", ud, I(n.value.main), 1)) : U("", !0), n.value.sub ? (Z(), K("div", dd, I(n.value.sub), 1)) : U("", !0)], 12, ld)) : U("", !0);
	}
}), pd = ["data-stgal-choice-source"], md = [
	"data-stgal-choice",
	"aria-keyshortcuts",
	"title",
	"onClick"
], hd = /* @__PURE__ */ q({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = V(() => t.store.choices.value), r = V(() => (Ni.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), i = F(null);
		return G(() => t.store.choiceFocus.value, async (e) => {
			if (e < 0) return;
			await H();
			let t = i.value?.querySelectorAll(".igs-option-bubble")[e];
			t?.focus({ preventScroll: !1 }), t?.scrollIntoView({ block: "nearest" });
		}), (t, a) => n.value ? (Z(), K("div", {
			key: 0,
			ref_key: "listEl",
			ref: i,
			class: "igs-option-bubbles",
			role: "group",
			"aria-label": "选项",
			"data-stgal-choice-source": n.value.source,
			style: L(r.value),
			onClick: a[0] ||= R(() => {}, ["stop"])
		}, [(Z(!0), K(Y, null, z(n.value.options, (t, r) => (Z(), K("button", {
			key: `${n.value.floor}:${r}:${t}`,
			type: "button",
			class: P(["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }]),
			"data-stgal-choice": r,
			"aria-keyshortcuts": r < 9 ? String(r + 1) : void 0,
			title: r < 9 ? `按 ${r + 1} 选择` : void 0,
			onClick: (t) => e.store.choose(r)
		}, I(t), 11, md))), 128))], 12, pd)) : U("", !0);
	}
});
// src/ui/title-card.ts
function gd(e) {
	let { store: t, settings: n } = e, r = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, i = F(null), a = 0, o = null;
	function s() {
		return o != null && r.clear(o), o = null, i.value ? (i.value = null, !0) : !1;
	}
	function c(e, t) {
		s();
		let c = se(n.scene.transition.speed, pt(ut.value).titleCard?.minMs);
		i.value = {
			...e,
			id: ++a,
			ms: c,
			ancient: t,
			seal: Array.from(e.main)[0] ?? ""
		}, o = r.set(() => {
			o = null, i.value = null;
		}, c);
	}
	let l = G(() => t.arrival.value, (r) => {
		s(), Mi.value;
		let i = n.scene.titleCard;
		if (!r?.fresh || !i.enabled || e.layout.value === "log" || e.still()) return;
		let a = t.steps.value, o = t.worldview.value === "ancient", l = le(lt(a, r.from), lt(a, r.index), {
			onLocation: i.onLocation,
			onTime: i.onTime,
			ancient: o
		});
		l && c(l, o);
	}), u = G(() => e.skipping(), (e) => {
		e && s();
	}), d = G(() => e.layout.value, (e) => {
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
function _d() {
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
var vd = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, yd = "button, select, input, textarea, label, a, [role=\"button\"]";
function bd(e) {
	let t = F(null), n = F("");
	function r() {
		let n = e.value;
		t.value = i(n) ? O(n, _d(), ft(n), vd()) : null;
	}
	G(e, r, { immediate: !0 });
	function a() {
		t.value &&= ht(t.value, _d());
	}
	let o = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", a), globalThis.addEventListener?.("orientationchange", a), o?.addEventListener("resize", a), o?.addEventListener("scroll", a);
	let c = null;
	function l(r, a, o) {
		let l = t.value, u = e.value;
		if (!l || !i(u) || r.button !== 0) return;
		let d = r.clientX, f = r.clientY, p = o === "resize";
		p && (r.preventDefault(), n.value = o);
		let m = (e) => {
			let r = e.clientX - d, i = e.clientY - f;
			!p && Math.hypot(r, i) < 6 || (p = !0, n.value = o, e.preventDefault(), t.value = a(l, r, i, _d()));
		}, h = () => {
			c?.(), p && t.value && s(u, t.value), n.value = "";
		};
		c?.(), document.addEventListener("pointermove", m), document.addEventListener("pointerup", h), document.addEventListener("pointercancel", h), c = () => {
			document.removeEventListener("pointermove", m), document.removeEventListener("pointerup", h), document.removeEventListener("pointercancel", h), c = null;
		};
	}
	function d(e) {
		e.target?.closest?.(yd) || l(e, ne, "move");
	}
	function f(e, t) {
		t.stopPropagation(), l(t, (t, n, r, i) => u(t, e, n, r, i), "resize");
	}
	let p = V(() => {
		let e = t.value;
		return e ? {
			left: `${e.left}px`,
			top: `${e.top}px`,
			width: `${e.width}px`,
			height: `${e.height}px`
		} : void 0;
	});
	return Xt(() => {
		c?.(), globalThis.removeEventListener?.("resize", a), globalThis.removeEventListener?.("orientationchange", a), o?.removeEventListener("resize", a), o?.removeEventListener("scroll", a);
	}), {
		rect: t,
		style: p,
		dragging: n,
		onBarPointerDown: d,
		onCornerPointerDown: f
	};
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var xd = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], Sd = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-worldview",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], Cd = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, wd = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Td = { id: "igs-bar-btns" }, Ed = { id: "igs-bar-pinned" }, Dd = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], Od = ["innerHTML"], kd = { class: "stgal-stage-body" }, Ad = {
	key: 4,
	class: "stgal-empty"
}, jd = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Md = ["data-igs-dialog-skin"], Nd = ["data-stgal-corner", "onPointerdown"], Pd = /* @__PURE__ */ q({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let r = e, a = t, o = Wi(r.host, r.settings), s = Jt(() => import("./modules/HudBar.js")), u = r.settings.modules.hud === !0, d = V(() => o.cast.value);
		G([
			o.steps,
			o.cursor,
			yn
		], () => yn.value?.update(o.steps.value, o.cursor.value), { immediate: !0 });
		let f = V(() => pt(ut.value)), m = F(null);
		G([m, () => f.value.id], ([e], t, n) => {
			e && n(c(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let h = V(() => f.value.dread === void 0 ? void 0 : String(f.value.dread));
		G(() => o.worldview.value, (e) => ge(e), { immediate: !0 });
		let g = V(() => (Pi.value, r.settings.reader.window)), _ = V(() => i(g.value)), v = bd(g), y = Rt(() => document.getElementById("stgal-root")), b = V(() => {
			Pi.value;
			let e = r.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		G(m, (e, t, n) => {
			if (!e) return;
			let r = () => {
				o.stageSize.value = {
					width: e.clientWidth,
					height: e.clientHeight
				};
			};
			if (r(), typeof ResizeObserver != "function") return;
			let i = new ResizeObserver(r);
			i.observe(e), n(() => i.disconnect());
		}, { flush: "post" });
		let S = F(n());
		G(S, (e) => C(e));
		let w = F(!1), T = V(() => o.layout.value === "adv"), E = V(() => !w.value && !!o.choices.value);
		G(() => o.layout.value, () => {
			w.value = !1;
		});
		let D = () => !!document.querySelector(".stgal-gallery-overlay"), O = ua({
			hold: {
				active: () => te.isOpen(),
				release: () => te.dismiss()
			},
			host: r.host,
			store: o,
			dialogHidden: w,
			overlayOpen: () => o.indexTab.value !== "" || Q.value.open || D(),
			pageActive: () => document.visibilityState !== "hidden"
		}), te = gd({
			store: o,
			settings: r.settings,
			still: () => !!O.skip.value || ko(),
			skipping: () => !!O.skip.value,
			layout: o.layout
		}), k = {
			host: r.host,
			settings: r.settings,
			store: o,
			dialogHidden: w,
			hasDialog: T,
			playback: O,
			fullscreen: y
		}, ne = V(() => O.skip.value ? O.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : O.auto.value ? O.pause.value ? `自动播放 · ${ca[O.pause.value]}` : "自动播放" : ""), re = V(() => (ji.value, x({
			settings: r.settings.toolbar,
			available: (e) => wa(e, k),
			dialogShown: T.value && !w.value && Ri(o.current.value?.event)
		})));
		Kt(Ta, {
			ctx: k,
			placement: re,
			align: V(() => (ji.value, r.settings.toolbar.dialogBarAlign))
		});
		let ie = V(() => (ji.value, r.settings.toolbar.plate)), ae = V(() => {
			ji.value;
			let e = l(r.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function oe() {
			Ii() ? a("close") : le.value?.focus({ preventScroll: !0 });
		}
		let A = F(null);
		function se() {
			let e = m.value, t = A.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = ee(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		G([m, () => f.value.id], () => void H(se), { flush: "post" });
		let ce = V(() => {
			switch (o.layout.value) {
				case "nvl": return as;
				case "log": return vs;
				default: return Zo;
			}
		}), le = F(null), ue = o.chosenLayout.value === "log" ? "adv" : o.chosenLayout.value;
		function de(e) {
			switch (e) {
				case "close": return a("close"), !0;
				case "next": return w.value ? w.value = !1 : O.advance(), !0;
				case "force-skip": return O.toggleSkip("all"), !0;
				case "log": return !o.autoLog.value && (o.chosenLayout.value === "log" ? o.setLayout(ue) : (ue = o.chosenLayout.value, o.setLayout("log")), !0);
				case "turn-first": return o.indexJump("first");
				case "turn-latest": return o.jumpToEnd(), !0;
			}
			let t = Ca.get(e);
			return !t?.run || !wa(e, k) || t.disabled?.(k) ? !1 : (t.run(k), !0);
		}
		function fe(e) {
			if (D()) return;
			let t = va(e, le.value);
			if (t) {
				if (Q.value.open) t === "close" && (e.preventDefault(), oe());
				else if (o.indexTab.value) t === "close" && (e.preventDefault(), o.closeIndex());
				else if (fa.has(t)) {
					if (!E.value) return;
					e.preventDefault(), t === "choice" ? o.choose(p(e.code)) : o.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && y.active.value ? (e.preventDefault(), y.exit()) : t === "close" && E.value && o.collapseChoices() ? (e.preventDefault(), le.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), de(t));
			}
		}
		let pe = null;
		function me() {
			document.visibilityState === "hidden" && o.flushProgress();
		}
		return Gt(() => {
			o.refresh(), pe = vn(r.host, () => void o.refresh()), document.addEventListener("keydown", fe), document.addEventListener("visibilitychange", me), le.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", o.flushProgress);
		}), Xt(() => {
			y.exit(), Q.value.open && Ii(), O.dispose(), te.dispose(), o.flushProgress(), yn.value?.stop(), pe?.(), document.removeEventListener("keydown", fe), document.removeEventListener("visibilitychange", me), window.removeEventListener("pagehide", o.flushProgress);
		}), (t, n) => (Z(), K("div", {
			ref_key: "overlayEl",
			ref: le,
			class: "stgal-overlay",
			"data-stgal-window": g.value,
			"data-stgal-fullscreen": N(y).active.value || void 0,
			"data-stgal-dragging": N(v).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [J("div", {
			ref_key: "stageEl",
			ref: m,
			class: P(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !S.value,
				"igs-dialog-hidden": w.value
			}]),
			"data-igs-dialog-skin": f.value.id,
			"data-igs-dread": h.value,
			"data-stgal-worldview": N(o).worldview.value,
			"data-igs-bar-plate": ie.value,
			style: L([
				ae.value,
				b.value,
				N(y).active.value ? void 0 : N(v).style.value
			]),
			"data-stgal-auto": N(O).auto.value ? "1" : void 0,
			"data-stgal-skip": N(O).skip.value || void 0,
			"data-stgal-pause": N(O).pause.value || void 0
		}, [
			J("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[2] ||= (e) => N(y).active.value || N(v).onBarPointerDown(e)
			}, [
				n[4] ||= J("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				ne.value ? (Z(), K("span", Cd, I(ne.value), 1)) : U("", !0),
				J("div", wd, [
					B(J("div", Td, [(Z(!0), K(Y, null, z(re.value.top, (e) => (Z(), X(Ra, {
						id: e.id,
						key: e.id,
						ctx: k,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Lt, !S.value]]),
					J("div", Ed, [(Z(!0), K(Y, null, z(re.value.pinned, (e) => (Z(), X(Ra, {
						id: e.id,
						key: e.id,
						ctx: k,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))]),
					J("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: S.value ? "展开工具栏" : "收起工具栏",
						"aria-label": S.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !S.value,
						onClick: n[0] ||= (e) => S.value = !S.value,
						innerHTML: N($).toggleBar
					}, null, 8, Dd),
					J("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[1] ||= (e) => a("close"),
						innerHTML: N($).close
					}, null, 8, Od)
				])
			], 32),
			J("main", kd, [
				n[6] ||= J("div", {
					class: "igs-click-layer",
					"aria-hidden": "true"
				}, null, -1),
				u ? (Z(), X(N(s), {
					key: 0,
					scene: N(o).scene.value,
					cast: d.value
				}, null, 8, ["scene", "cast"])) : U("", !0),
				(Z(), X(Ut(ce.value), { store: N(o) }, null, 8, ["store"])),
				E.value ? (Z(), X(hd, {
					key: 1,
					store: N(o),
					settings: e.settings,
					"data-stgal-choice-layout": N(o).layout.value
				}, null, 8, [
					"store",
					"settings",
					"data-stgal-choice-layout"
				])) : U("", !0),
				qt(fd, { title: N(te) }, null, 8, ["title"]),
				qt(Fl, { store: N(o) }, null, 8, ["store"]),
				qt(Ll, { store: N(o) }, null, 8, ["store"]),
				N(o).indexTab.value ? (Z(), X(cd, {
					key: 2,
					store: N(o)
				}, null, 8, ["store"])) : U("", !0),
				N(Q).open ? (Z(), X(Ml, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: N(o),
					onClose: oe
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : U("", !0),
				N(o).steps.value.length ? U("", !0) : (Z(), K("div", Ad, "当前聊天没有可演出的内容。")),
				J("div", jd, [J("div", {
					ref_key: "probeEl",
					ref: A,
					class: "igs-dialog",
					"data-igs-dialog-skin": f.value.id
				}, [...n[5] ||= [J("div", { class: "igs-text" }, "　", -1)]], 8, Md)])
			]),
			_.value && !N(y).active.value ? (Z(!0), K(Y, { key: 0 }, z(N(vt), (e) => (Z(), K("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => N(v).onCornerPointerDown(e, t),
				onClick: n[3] ||= R(() => {}, ["stop"])
			}, null, 40, Nd))), 128)) : U("", !0)
		], 14, Sd)], 8, xd));
	}
}), Fd = "stgal-root", Id = null, Ld = null;
function Rd() {
	return !!document.getElementById(Fd);
}
function zd(e, t) {
	if (document.getElementById(Fd)) return;
	let n = document.createElement("div");
	n.id = Fd, document.body.appendChild(n), Id = Pt(Pd, {
		host: e,
		settings: t,
		onClose: () => Bd()
	}), Id.mount(n), Ld = Kc(n);
}
function Bd() {
	Ld?.(), Ld = null, Id &&= (Id.unmount(), null), document.getElementById(Fd)?.remove();
}
// src/host/power.ts
var Vd = /* @__PURE__ */ new Set();
function Hd(e) {
	return Vd.add(e), () => Vd.delete(e);
}
async function Ud(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, j(e), n || Bd();
		for (let e of Vd) e(n);
		await mr(e, t), await St({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var Wd = "stgal-qr", Gd = "ST-Gal", Kd = null, qd = null;
function Jd() {
	qd?.remove(), qd = null;
}
function Yd(e, t) {
	Jd();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", Jd);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), Jd(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), qd = n;
}
function Xd() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Zd(e, t, n) {
	let r = document.createElement("div");
	r.id = Wd, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${Gd}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void Ud(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void Ud(e, t, !0)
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
		t.enabled ? n.openReader() : Yd(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), Yd(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Yd(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function Qd(e, t, n) {
	let r = document.getElementById(Wd);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Xd();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Zd(e, t, n))));
}
function $d(e, t, n) {
	if (Kd) return;
	let r = () => Qd(e, t, n);
	Kd = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && Kd.observe(i, {
		childList: !0,
		subtree: !0
	}), Kd.observe(document.body, { childList: !0 }), Hd(() => document.getElementById(Wd)?.stgalSync?.()), r();
}
function ef(e, t, n) {
	Qd(e, t, n);
}
// src/ui/settings-panel.ts
var tf = "stgal-settings-panel", nf = [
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
function rf(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function af(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(tf)) return;
	let i = document.createElement("div");
	i.id = tf, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${rf("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${rf("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${rf("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${rf("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${nf.map(([e, n]) => rf(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		Ud(e, t, n.target.checked);
	}), Hd((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, j(e), ef(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Mn(t), j(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, j(e), mr(e, t);
	});
	for (let [n, , r] of nf) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, j(e), r === "sync" ? St({
			host: e,
			settings: t
		}) : r === "shop" && Dn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of nf) a(`mod-${e}`).checked = t.modules[e] === !0;
		ef(e, t, n), St({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var of = !1;
async function sf(e, t) {
	if (of) return 0;
	of = !0;
	let n = 0;
	try {
		let r = (await Qt(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = Xe(r.map((e) => tn(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!hn(e, o)) try {
				await cn(e, t, o, Sr(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		of = !1;
	}
	return n;
}
function cf(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && sf(e, t);
	});
}
// src/main.ts
async function lf() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = On();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = it(e);
	d(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), yt(t.theme), an(e, t);
	let n = {
		openReader: () => {
			t.enabled && zd(e, t);
		},
		closeReader: () => Bd(),
		openSettings: () => {
			let n = Rd();
			n || zd(e, t), Fi({ closeReader: !n });
		}
	};
	jn(e, t, n), $d(e, t, n), af(e, t, n), hr(e, t), cf(e, t), kn(), await St({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function uf() {
	lf();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, uf) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", uf, { once: !0 }) : uf();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
