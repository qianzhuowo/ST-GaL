import { $ as e, $n as t, $t as n, A as r, At as i, B as a, Bn as o, Bt as s, C as c, Ct as l, D as u, Dt as d, E as f, Et as p, F as m, Fn as h, Ft as g, G as _, Gn as v, Gt as y, H as b, Hn as x, Ht as S, I as C, In as w, It as T, J as E, Jn as D, Jt as O, K as k, Kn as A, Kt as ee, L as j, Ln as te, Lt as ne, M as re, Mt as ie, N as M, Nt as ae, O as oe, Ot as se, P as ce, Pn as le, Pt as ue, Q as de, Qn as fe, Qt as pe, R as me, Rn as he, Rt as ge, S as _e, St as ve, T as ye, Tt as be, U as xe, Un as Se, Ut as Ce, V as we, Vn as Te, Vt as Ee, W as De, Wn as Oe, Wt as ke, X as Ae, Xn as je, Xt as Me, Y as Ne, Yn as Pe, Yt as Fe, Z as Ie, Zn as N, Zt as Le, _ as Re, _t as ze, a as Be, an as Ve, at as He, b as Ue, bt as We, c as Ge, ct as Ke, d as qe, dt as Je, en as Ye, er as Xe, et as Ze, f as Qe, ft as $e, g as et, gt as tt, h as nt, ht as rt, i as it, in as at, it as ot, j as st, jt as ct, k as lt, kt as ut, l as dt, lt as ft, m as pt, mt, n as ht, nn as gt, nt as _t, o as vt, on as yt, ot as bt, p as xt, pt as St, q as Ct, qn as wt, qt as Tt, r as P, rn as Et, rt as Dt, s as Ot, st as kt, t as At, tn as jt, tt as Mt, u as Nt, ut as Pt, v as Ft, vt as It, w as Lt, wt as Rt, x as zt, xt as Bt, y as Vt, yt as Ht, z as Ut, zn as Wt, zt as Gt } from "./modules/settings.js";
import { i as Kt, r as qt, t as Jt } from "./modules/registry.js";
import { T as F, et as I, m as L, p as Yt, rt as R, tt as Xt, v as Zt } from "./modules/reactivity.esm-bundler.js";
import { o as Qt } from "./modules/nai.js";
import { _ as $t, c as en, d as tn, h as nn, o as rn, r as an, t as on } from "./modules/store.js";
import { a as sn, c as cn, d as z, i as ln, l as un, n as dn, o as fn, r as pn, s as mn, t as hn } from "./modules/fullscreen.js";
import { D as gn, E as B, M as _n, N as vn, S as yn, T as bn, a as V, b as H, c as U, d as W, f as xn, j as G, l as K, m as q, o as J, p as Sn, r as Y, s as X, v as Cn, w as Z, x as wn, y as Tn } from "./modules/runtime-core.esm-bundler.js";
import { n as En, r as Dn, t as On } from "./modules/chat.js";
import { i as kn } from "./modules/directive-tags.js";
import { a as An, c as jn, d as Mn, f as Nn, h as Pn, i as Fn, l as In, m as Ln, n as Rn, p as zn, r as Bn, s as Vn, t as Hn, u as Un } from "./modules/service.js";
import { r as Wn } from "./modules/character-hook.js";
import { n as Gn, t as Kn } from "./modules/stats-hook.js";
import { t as qn } from "./modules/events.js";
import { t as Jn } from "./modules/bgm-hook.js";
import { n as Yn, t as Xn } from "./modules/item-hook.js";
import { n as Zn, t as Qn } from "./modules/challenge-hook.js";
import { n as $n, t as er } from "./modules/mahjong-hook.js";
import { t as tr } from "./modules/live2d-hook.js";
// src/host/context.ts
function nr() {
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
function rr() {
	Jt("hello", () => import("./modules/hello.js")), Jt("state", () => import("./modules/state.js")), Jt("gallery", () => import("./modules/gallery.js")), Jt("items", () => import("./modules/items.js")), Jt("bgm", () => import("./modules/bgm.js")), Jt("profile", () => import("./modules/profile.js")), Jt("stats", () => import("./modules/stats.js")), Jt("live2d", () => import("./modules/live2d.js")), Jt("challenge", () => import("./modules/challenge.js")), Jt("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var ir = "stgal-wand-entry";
function ar(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(ir)) return;
	let i = document.createElement("div");
	i.id = ir, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), or(t);
}
function or(e) {
	let t = document.getElementById(ir);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var sr = "igs-character-card", cr = "igs-gen:", lr = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function ur(e) {
	let t = lr(e), n = {};
	for (let [e, r] of Object.entries(lr(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(lr(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(lr(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(lr(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(lr(n))) {
			let n = {};
			for (let [e, t] of Object.entries(lr(lr(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(lr(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function dr(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var fr = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function pr(e, t) {
	let n = [];
	for (let r of Object.values(lr(e))) {
		let e = lr(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = lr(e.files), o = null;
		for (let n of fr) {
			let r = lr(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = dr(e[n]);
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
function mr(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${sr} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: ur(n.library),
		images: pr(n.images, i),
		moodGroups: x(n.moodGroups),
		timeGroups: x(n.timeGroups),
		weatherGroups: x(n.weatherGroups),
		spriteLayouts: lr(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function hr(e) {
	return mr(Qt(e));
}
function gr(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function _r(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function vr(e, t, n, r) {
	if (!e) return null;
	let i = o(e, t, n);
	if (i) return {
		...i,
		ref: e[i.slot]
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
	let a = Object.keys(e).find((t) => e[t]);
	return a ? {
		ref: e[a],
		slot: a,
		quality: "any"
	} : null;
}
function yr(e, t, n, r, i = "") {
	let a = _r(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = vr(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = vr(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function br(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = Se(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
var xr = (e) => {
	let t = l(e);
	return t === "midnight" ? "night" : t;
};
function Sr(e, t) {
	let n = xr(t);
	return !n || !e ? null : Object.keys(e).find((t) => {
		let r = e[t];
		return !!(typeof r == "string" ? r : r?.url) && xr(t) === n;
	}) ?? null;
}
function Cr(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function wr(e, t, n) {
	let r = Cr(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = br(o.times, n.time, t.timeGroups) ?? Sr(o.times, n.time);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = br(r.weathers, n.weather, t.weatherGroups);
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
var Tr = "assets/backgrounds/", Er = Object.freeze([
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
function Dr(e, t, n) {
	let r = new Set(e), i = {}, a = (e) => `${n}${Tr}${e}`;
	for (let e of Er) {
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
function Or(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let [e, r] of Object.entries(n.scenes)) if (t.add(e.trim()), typeof r == "object") for (let e of r.words ?? []) e.trim() && t.add(e.trim());
	return t;
}
// src/assets/library.ts
function kr(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)).filter((e) => !!e?.name);
	}
	let r = t.characterId == null ? void 0 : n[Number(t.characterId)];
	return r?.name ? [r] : typeof t.name2 == "string" && t.name2 ? [{ name: t.name2 }] : [];
}
function Ar(e) {
	return kr(e).map((e) => e.name);
}
function jr(e) {
	return kr(e).map((e) => {
		let t = e.data?.extensions?.stgal?.worldview;
		return typeof t == "string" ? t : "";
	});
}
function Mr(e = {}) {
	let t = L([]), n = L(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	function a() {
		let e = Wt, n = [], r = [];
		for (let i of t.value) e = Te(e, i.moodGroups), n = Te(n, i.timeGroups), r = Te(r, i.weatherGroups);
		return {
			moodGroups: e,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function o(e) {
		let n = [];
		for (let t of e) {
			let e = await en(t);
			e && n.push(e);
		}
		t.value = n;
	}
	function s(e, t) {
		n.value;
		let a = gr(t);
		if (!a) return {
			url: t,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = r.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), rn(e.characterName, a).then((e) => {
			e && r.set(o, URL.createObjectURL(e)), i.delete(o), n.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(e) {
		for (let n of t.value) {
			let t = _r(n.library, e);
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
		return Se(e, a().moodGroups) ?? e;
	}
	function d(e, n, r = "") {
		let i = a();
		for (let a of t.value) {
			let t = yr(a.library, i, e, n, r);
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
			library: Dr(Or(t.value.map((e) => e.library)), r, fe())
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
			let i = wr(r, t, e);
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
			let i = wr(r, t, e);
			if (!i.ref) continue;
			let a = gr(i.ref);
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
		} : s(i, cr + n.slice(r + 1));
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
var Nr = "ST-GaL", Pr = 1, Fr = 0, Ir = 40, Lr = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Rr(e) {
	return e.length > Ir ? `${e.slice(0, Ir).join("、")}等` : e.join("、");
}
function zr(e, t = []) {
	let n = [];
	for (let t of e) {
		let e = t.library;
		for (let [t, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[t] ?? {}), o = e.characterAliases[t] ?? [], s = `- ${t}`;
			o.length && (s += `（又称${Rr(o)}）`), i.length && (s += `：表情 ${Rr(i)}`), a.length && (s += `；服装 ${Rr(a)}`), n.push(s);
		}
		for (let [t, r] of Object.entries(e.characterOutfits)) e.characters[t] || n.push(`- ${t}：服装 ${Rr(Object.keys(r))}`);
	}
	let r = [...new Set([...e.flatMap((e) => Object.keys(e.library.scenes)), ...t].filter((e) => e !== "默认"))], i = [];
	return n.length && i.push("可用角色立绘（优先使用列出的名字与表情）：", ...n), r.length && i.push(`可用场景：${Rr(r)}`), i.join("\n");
}
function Br(e, t = De, n = []) {
	let r = zr(e, n);
	return [
		Lr,
		Ne(t),
		r
	].filter(Boolean).join("\n");
}
function Vr(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = E({
		card: jr(e),
		packs: n.map((e) => e.worldview),
		manual: t.worldview
	}).id, a = t.defaultBackgrounds ? Object.keys(Dr(Or(n.map((e) => e.library)), i, "").scenes) : [], o = t.enabled && t.prompt.enabled ? Br(n, i, a) : "";
	r.setExtensionPrompt(Nr, o, Pr, t.prompt.depth, !1, Fr);
}
// src/prompt/sync.ts
async function Hr(e, t) {
	let n = [];
	for (let t of Ar(e)) try {
		let e = await en(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Vr(e, t, n);
}
function Ur(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Hr(e, t)), Hr(e, t);
}
function Wr(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function Gr(e, t) {
	let n = t === "nvl" ? 2 : Math.max(1, Math.min(3, Math.floor(Number(t)) || 1)), r = /* @__PURE__ */ new Map(), i = "", a = [], o = [];
	return e.map((e) => {
		if (e.kind === "scene") {
			let t = e.location.trim();
			t && t !== i && (r.clear(), a = [], o = [], i = t);
		} else if ((e.kind === "say" || e.kind === "thought") && e.character) {
			let i = e.character;
			a = [i, ...a.filter((e) => e !== i)].slice(0, n), t === "nvl" ? o.includes(i) || (o = o.length < n ? [...o, i] : o.map((e) => e === a[1] ? e : i)) : (r.has(i) || r.set(i, r.size), o = [...a].sort((e, t) => r.get(e) - r.get(t)));
		}
		return o;
	});
}
var Kr = [
	[],
	[50],
	[22, 78],
	[
		18,
		50,
		82
	]
];
function qr(e, t, n = !1) {
	return t ? e === "adv" ? Kr[t] : t === 1 ? n ? [50] : [20] : n ? [26, 74] : [13.5, 86.5] : [];
}
function Jr(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function Yr(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Xr(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Yr(n)) : n.index > t && a.push(Yr(n)) : n.floor === r - 1 && n.index < t && i.push(Yr(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: M(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function Zr(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function Qr(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function $r(e) {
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
function ei(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!lt(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function ti(e, t, n, r = -1, i = ei(e)) {
	let a = e[t];
	if (!a || !lt(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: Zr($r(a)),
		hash: c === void 0 ? "" : Qr(c)
	};
}
function ni(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function ri(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function ii(e, t, n, r = ei(e)) {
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
	let o = r.get(a), s = o.map((t) => Zr($r(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && Qr(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var ai = "stgal.reading:", oi = "stgal_reading", si = "quick";
function ci() {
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
function li(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function ui(e) {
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
function di(e) {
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
var fi = /^(https?:|\/|user\/|cg:|pack:)/;
function pi(e) {
	let t = di(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && fi.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var mi = (e, t) => t.at - e.at;
function hi(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = pi(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(mi).slice(0, 10);
}
function gi(e) {
	let t = ci();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = di(n.last), t.far = di(n.far);
	let r = ui(n.read);
	t.read = li(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = pi(n.quick);
	return t.quick = i ? {
		...i,
		key: si
	} : null, t.slots = hi(n.slots), t;
}
var _i = (e, t) => e ? t && t.at > e.at ? t : e : t, vi = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, yi = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function bi(e, t) {
	let n = gi(e), r = gi(t), i = ui(n.read);
	for (let e of ui(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, yi(o.get(e.key), e));
	return {
		v: 1,
		last: _i(n.last, r.last),
		far: vi(n.far, r.far),
		read: li(i),
		partial: a,
		quick: yi(n.quick, r.quick),
		slots: [...o.values()].sort(mi).slice(0, 10)
	};
}
function xi(e, t, n) {
	let r = gi(e), i = (e) => !!(e && e.floor <= t), a = [...ui(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: li(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Si(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = ci(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = li(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(ai + s, JSON.stringify(n)), o.localWrites++;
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
		return pi({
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
			if (g(), s = n, c = ci(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(ai + s);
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
				c = bi(t, n), n && (u = JSON.stringify(gi(n)));
			}
			return l = ui(c.read), f++, p();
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
			let t = x(e, si, c.quick?.name ?? "");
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
			s && (c = gi(e), l = ui(c.read), y());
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
var Ci = "stgal.rewind", wi = "已从此处开始新分支，原剧情保留在原聊天", Ti = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", Ei = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Di = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, Oi = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), ki = (e) => ({
	ok: !1,
	reason: e,
	text: Di[e]
});
function Ai(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function ji(e) {
	try {
		e?.removeItem(Ci);
	} catch {}
}
async function Mi(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = On(t.host);
	if (!a || !r) return ki("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return ki("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return ki("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return ki("swipe-changed");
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
			seed: xi(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Ci, JSON.stringify(i));
	} catch {
		return ji(r), ki("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return ji(r), ki("branch-failed");
	let f = Ai(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Ci, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function Ni(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = Ai(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (ji(n), null) : Oi(e, String(r.from ?? "")) || r.branch && !Oi(e, r.branch) ? null : (ji(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function Pi(e) {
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
var Fi = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), Ii = "stgal.index.group";
function Li(e) {
	return Fi.some(([t]) => t === e) ? e : "place";
}
function Ri(e = globalThis.localStorage) {
	try {
		return Li(e?.getItem(Ii));
	} catch {
		return "place";
	}
}
function zi(e, t = globalThis.localStorage) {
	try {
		t?.setItem(Ii, e);
	} catch {}
}
var Bi = Object.freeze({
	chapter: 34,
	floor: 56
}), Vi = (e) => String(e).padStart(2, "0");
function Hi(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${Vi(t.getMonth() + 1)}-${Vi(t.getDate())}`;
}
function Ui(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? Hi(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : Hi(n);
}
function Wi(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function Gi(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? Wi(e.day, n) : "" : t === "place" ? e.place : "";
}
function Ki(e, t, n = /* @__PURE__ */ new Set(), r = Hi(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = Gi(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function qi(e, t = Bi) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function Ji(e, t, n, r, i = 8) {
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
function Yi(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function Xi(e, t, n, r = Hi(Date.now())) {
	let i = Ki(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function Zi(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function Qi(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/stage/dice-check.ts
var $i = "meta:检定结果";
function ea(e) {
	let t = e;
	return !!t && typeof t.getAttributeValue == "function" && typeof t.checkByCharacter == "function" && typeof t.contest == "function";
}
var ta = {
	普通: 0,
	困难: 1,
	极难: 2
}, na = [
	1,
	2,
	5
], ra = /^(发起方(?:成功|胜|失败|败|负)|平局)$/;
function ia(e) {
	return String(e ?? "").replace(/^[\s"'`“”‘’「」『』]+|[\s"'`“”‘’「」『』]+$/g, "").replace(/[[\]【】()（）]/g, " ").replace(/[，,；;]\s*/g, " ").replace(/[\s　]+/g, " ").trim().replace(/^对抗(?:检定)?\s*[:：]\s*/, "对抗 ").replace(/^对抗检定\s+/, "对抗 ").replace(/^普通检定\s*[:：]?\s*/, "检定 ").replace(/^检定\s*[:：]\s*/, "检定 ");
}
function aa(e) {
	let t = {};
	return {
		rest: e.replace(/(\S+?)\s*[=＝]\s*(\S+)/g, (e, n, r) => (t[n] = r, " ")).replace(/\s+/g, " ").trim(),
		params: t
	};
}
function oa(e) {
	let t = e.trim().split(/\s+/).filter(Boolean);
	if (t.length === 1) {
		let e = /^([^=\s]+)[.。:：/·]([^=\s]+)$/.exec(t[0]);
		if (e) return {
			name: e[1],
			attribute: e[2]
		};
	}
	return t.length < 2 ? null : {
		name: t[0],
		attribute: t.slice(1).join(" ")
	};
}
function sa(e, t) {
	for (let [n, r] of Object.entries(e)) {
		if (n === "奖惩") return "奖惩骰需要本地掷骰，骰子系统的公开接口不支持";
		if (/^dc$/i.test(n)) return "DC（d20）检定需要本地掷骰与战斗六维，新版不支持";
		if (!t.includes(n)) return `无法识别的参数：${n}=${r}`;
		if (n === "难度" && !(r in ta)) return `难度只写 普通/困难/极难：${r}`;
		if (n === "平局" && !ra.test(r)) return `平局只写 发起方成功/发起方失败/平局：${r}`;
	}
	return null;
}
function ca(e) {
	let t = ia(e);
	if (!t) return {
		kind: "invalid",
		reason: "骰子命令为空"
	};
	if (/^(必成|必定成功|自动成功)(?:\s|$)/.test(t)) return {
		kind: "fixed",
		success: !0
	};
	if (/^(必败|必定失败|自动失败)(?:\s|$)/.test(t)) return {
		kind: "fixed",
		success: !1
	};
	if (/^(无|无需检定|不检定|无检定)(?:\s|$)/.test(t)) return { kind: "none" };
	if (/^(骰池|掷骰|投骰)\s/.test(t)) return {
		kind: "invalid",
		reason: "骰池需要本地掷骰，骰子系统的公开接口不支持"
	};
	if (t.startsWith("检定 ")) {
		let { rest: e, params: n } = aa(t.slice(3)), r = sa(n, ["难度"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = oa(e);
		return i ? {
			kind: "check",
			actor: i,
			difficulty: ta[n.难度 ?? "普通"] ?? 0
		} : {
			kind: "invalid",
			reason: "普通检定命令格式应为：检定 <角色> <属性>"
		};
	}
	if (t.startsWith("对抗 ")) {
		let { rest: e, params: n } = aa(t.slice(3)), r = sa(n, ["难度", "平局"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = e.replace(/\s*[VvＶｖ][SsＳｓ]\s*/g, " vs ").replace(/\s+(?:对|对抗)\s+/g, " vs ").split(/\s+vs\s+/i), a = i.length === 2 ? oa(i[0]) : null, o = i.length === 2 ? oa(i[1]) : null;
		if (!a || !o) return {
			kind: "invalid",
			reason: "对抗检定命令格式应为：对抗 <角色> <属性> vs <角色> <属性>"
		};
		let s = n.平局 ?? "";
		return {
			kind: "contest",
			left: a,
			right: o,
			difficulty: ta[n.难度 ?? "普通"] ?? 0,
			tieRule: /发起方(?:成功|胜)/.test(s) ? "initiator_win" : s === "平局" ? "tie" : "initiator_lose"
		};
	}
	return {
		kind: "invalid",
		reason: `无法识别的骰子命令：${t}`
	};
}
function la(e, t) {
	return e <= 5 ? {
		level: 3,
		name: "大成功"
	} : e >= 96 ? {
		level: -1,
		name: "大失败"
	} : e <= Math.floor(t / 5) ? {
		level: 2,
		name: "极难成功"
	} : e <= Math.floor(t / 2) ? {
		level: 1,
		name: "困难成功"
	} : e <= t ? {
		level: 0,
		name: "普通成功"
	} : {
		level: -1,
		name: "失败"
	};
}
var ua = (e, t) => t ? e.replace(/<user>|\{\{user\}\}/gi, t) : e;
function da(e, t) {
	let n = null;
	try {
		n = e.getAttributeValue(t.name, t.attribute);
	} catch {
		n = null;
	}
	let r = Number(n);
	return n == null || n === "" || !Number.isFinite(r) ? null : r;
}
async function fa(e, t, n = "") {
	let r = ca(e);
	if (r.kind === "invalid") return {
		ok: !1,
		reason: r.reason
	};
	if (r.kind === "none") return {
		ok: !0,
		line: ""
	};
	if (r.kind === "fixed") return {
		ok: !0,
		line: `元叙事：无需投骰，【${r.success ? "必定成功" : "必定失败"}】。`
	};
	if (!t) return {
		ok: !1,
		reason: "骰子系统未就绪"
	};
	try {
		if (r.kind === "check") {
			let e = ua(r.actor.name, n), i = da(t, r.actor);
			if (i === null) return {
				ok: !1,
				reason: `未找到 ${e} 的属性「${r.actor.attribute}」`
			};
			let a = await t.checkByCharacter({
				name: r.actor.name,
				attribute: r.actor.attribute,
				diceType: "1d100",
				successCriteria: "lte"
			}), o = Number(a?.roll);
			if (!Number.isFinite(o)) return {
				ok: !1,
				reason: "骰子系统未返回有效骰点"
			};
			let s = la(o, i), c = Math.floor(i / na[r.difficulty]), l = s.level >= r.difficulty ? s.name : s.level >= 0 ? `失败（${s.name}，未达${r.difficulty === 2 ? "极难" : "困难"}）` : s.name;
			return {
				ok: !0,
				line: `元叙事：${e}发起了【${r.actor.attribute}】检定，1d100=${o}，需≤${c}，【${l}】。`
			};
		}
		let e = ua(r.left.name, n), i = ua(r.right.name, n), a = da(t, r.left);
		if (a === null) return {
			ok: !1,
			reason: `未找到 ${e} 的属性「${r.left.attribute}」`
		};
		let o = da(t, r.right);
		if (o === null) return {
			ok: !1,
			reason: `未找到 ${i} 的属性「${r.right.attribute}」`
		};
		let s = await t.contest({
			left: r.left,
			right: r.right,
			diceType: "1d100",
			rule: r.tieRule
		}), c = Number(s?.left?.roll), l = Number(s?.right?.roll);
		if (!Number.isFinite(c) || !Number.isFinite(l)) return {
			ok: !1,
			reason: "骰子系统未返回有效骰点"
		};
		let u = la(c, a), d = la(l, o), f = u.level > d.level ? "left" : u.level < d.level ? "right" : r.tieRule === "initiator_win" ? "left" : r.tieRule === "tie" ? "tie" : "right", p = f === "left" ? `${e}胜出` : f === "right" ? `${i}胜出` : "双方平局";
		return {
			ok: !0,
			line: `元叙事：${e}以【${r.left.attribute}】对抗${i}的【${r.right.attribute}】，1d100=${c}/${l}，目标=${a}/${o}，结果：${p}（${u.name} vs ${d.name}）。`
		};
	} catch (e) {
		return {
			ok: !1,
			reason: String(e?.message ?? e ?? "检定执行失败")
		};
	}
}
function pa(e, t) {
	let n = e.trim(), r = n && !/[。！？!?…]$/.test(n) ? `${n}。` : n;
	if (!t) return r;
	let i = `<${$i}>\n${t}\n</${$i}>`;
	return r ? `${r} ${i}` : i;
}
// src/host/acu.ts
var ma = () => globalThis.AutoCardUpdaterAPI ?? null;
function ha() {
	let e = ma();
	if (typeof e?.exportTableAsJson != "function") return [];
	try {
		return Ze(e.exportTableAsJson());
	} catch {
		return [];
	}
}
function ga(e) {
	let t = ma();
	if (typeof t?.registerTableUpdateCallback != "function") return () => {};
	try {
		t.registerTableUpdateCallback(e);
	} catch {
		return () => {};
	}
	return () => {
		try {
			t.unregisterTableUpdateCallback?.(e);
		} catch {}
	};
}
function _a() {
	let e = [
		() => globalThis,
		() => globalThis.top,
		() => globalThis.parent
	];
	for (let t of e) try {
		let e = t()?.AcuDice;
		if (ea(e)) return e;
	} catch {}
	return null;
}
// src/host/input.ts
var va = "#send_textarea", ya = "#send_but";
function ba(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function xa(e, t, n = document) {
	let r = n.querySelector(va);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(ya);
		return t ? (ba(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return ba(r, e), { ok: !0 };
}
function Sa(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var Ca = [
	["look", "外观"],
	["play", "播放"],
	["stage", "演出"],
	["toolbar", "工具栏"],
	["draw", "出图"],
	["assets", "素材"],
	["modules", "模块"],
	["data", "其他"]
], Q = L({
	open: !1,
	tab: "look",
	closeReader: !1
}), wa = L(0), Ta = L(0), Ea = L(0), Da = L(0);
function Oa(e = {}) {
	let t = Q.value;
	Q.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function ka() {
	let { closeReader: e } = Q.value;
	return Q.value = {
		...Q.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/reading/playback.ts
var Aa = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), ja = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), Ma = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Na = Object.freeze({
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
}), Pa = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), Fa = "stgal.playback";
function Ia() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var La = (e, t) => e.some(([e]) => e === t);
function Ra(e) {
	let t = e && typeof e == "object" ? e : {}, n = Ia();
	return {
		typeSpeed: La(Aa, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: La(Ma, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: La(Pa, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function za(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(Fa);
		return Ra(t ? JSON.parse(t) : null);
	} catch {
		return Ia();
	}
}
var Ba = L(za());
function Va(e, t = globalThis.localStorage) {
	let n = Ra({
		...Ba.value,
		...e
	});
	Ba.value = n;
	try {
		t?.setItem(Fa, JSON.stringify(n));
	} catch {}
	return n;
}
function Ha(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function Ua(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function Wa(e, t) {
	let n = Na[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function Ga(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function Ka(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/sprite-probe.ts
var qa = 1500, Ja = Yt(/* @__PURE__ */ new Map()), Ya = /* @__PURE__ */ new Set();
async function Xa(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, qa))]), !t.naturalWidth || !t.naturalHeight) return {
		feet: 0,
		head: null,
		aspect: 0
	};
	let n = t.naturalHeight / t.naturalWidth, r = Math.max(1, Math.round(n * 48)), i = document.createElement("canvas");
	i.width = 48, i.height = r;
	let a = i.getContext("2d", { willReadFrequently: !0 });
	if (!a) return {
		feet: 0,
		head: null,
		aspect: n
	};
	a.drawImage(t, 0, 0, 48, r);
	try {
		let e = a.getImageData(0, 0, 48, r).data;
		return {
			feet: ge(ne(e, 48, r)),
			head: Gt(e, 48, r),
			aspect: n
		};
	} catch {
		return {
			feet: 0,
			head: null,
			aspect: n
		};
	}
}
function Za(e) {
	return e ? Ja.get(e) || (Ya.has(e) || (Ya.add(e), Xa(e).then((t) => {
		Ja.set(e, t);
	}).finally(() => Ya.delete(e))), null) : null;
}
// src/ui/sprite-stage.ts
var Qa = "cubic-bezier(.2,.7,.3,1)", $a = 180;
function eo() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function to(e, t) {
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
function no(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, o = V(() => (Ta.value, n.sprite)), c = () => !!r.skip.value || eo(), l = V(() => t.current.value?.event ?? null), u = V(() => {
		let e = l.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), f = V(() => Ha(l.value ?? void 0)), m = V(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), h = a === "nvl" ? t.nvlCast : t.cast, _ = V(() => {
		let e = h.value, n = qr(a, e.length, a === "nvl" && t.nvlStacked.value);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: Jr(n[t])
		}));
	});
	function v(e) {
		return _.value.find((t) => t.actor === e)?.x ?? null;
	}
	function y(e) {
		return ke(e, u.value, f.value, t.assets.aliasesOf(e));
	}
	let b = V(() => {
		let e = o.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function x(e) {
		if (!e) return {};
		let n = v(e), r = m.value, i = r ? v(r) : null, a = y(e), c = ae(e), l = o.value.plantFeet ? t.spriteUrl(e) : null, u = l ? Za(l)?.feet ?? 0 : 0;
		return {
			"--stgal-seat-x": String(n ?? 50),
			"z-index": a === "speaker" ? "3" : a === "called" ? "2" : "1",
			"--igs-sprite-dim": be(a, t.grade.value),
			"--igs-sprite-lean": `${n != null && e !== r ? s(n, i) : 0}deg`,
			"--igs-cast-breathe": `${c.period}s`,
			"--igs-cast-breathe-delay": `${c.delay}s`,
			"--igs-sprite-feet": String(u)
		};
	}
	function C(e) {
		let t = _.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	function w(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function E(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!o.value.motion.enterExit || c() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = T(r), a = g(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: Qa,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: Qa,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function D(e, t) {
		E(e, !0, t);
	}
	function O(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), E(e, !1, t);
	}
	let k = [];
	function A() {
		for (let e of k) try {
			e.cancel();
		} catch {}
		k = [];
	}
	G(() => ({
		cursor: t.cursor.value,
		cast: h.value
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		A();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = l.value, a = u.value;
		if (!a || !i || c()) return;
		let s = !n.cast.includes(a), f = S({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: s
		}, o.value);
		if (!f) return;
		await H();
		let m = w(a);
		if (!m || m.hasAttribute("data-stgal-live2d")) return;
		let h = m.querySelector(".stgal-sprite-img") ?? m, g = f.type === "action" ? d[f.kind] : p, _ = to(h, g);
		f.type === "action" && m.setAttribute("data-igs-sprite-action", f.kind), _ && (k.push(_), _.onfinish = () => {
			g.fill || m.removeAttribute("data-igs-sprite-action");
		});
	}), G(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), G(() => h.value.map((e) => ({
		actor: e,
		url: t.spriteUrl(e)
	})), async (e, t) => {
		if (!o.value.motion.emotionFade || c()) return;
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
				let t = w(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: $a,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	});
	let ee = /* @__PURE__ */ new Map();
	function j() {
		for (let e of [...ee.values()]) try {
			e.cancel();
		} catch {}
		ee.clear();
	}
	return G(() => _.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!o.value.motion.enterExit || c()) {
			j();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of _.value) {
			let n = w(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await H();
			for (let [t, n] of e) {
				let e = w(t);
				if (!e || typeof e.animate != "function") continue;
				ee.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: Qa,
						composite: "add"
					});
					e.setAttribute("data-stgal-moving", ""), ee.set(t, n);
					let i = () => {
						ee.get(t) === n && (ee.delete(t), e.removeAttribute("data-stgal-moving"));
					};
					n.onfinish = i, n.oncancel = i;
				} catch {}
			}
		}
	}), G(() => r.skip.value, (e) => {
		e && j();
	}), wn(() => {
		A(), j();
	}), {
		sprite: o,
		seats: _,
		rootAttrs: b,
		spriteStyle: x,
		seatAttrs: C,
		tierOf: y,
		onEnter: D,
		onLeave: O
	};
}
// src/sound/sfx.ts
var ro = .35, io = .3, ao = .005, oo = .6, so = .001, co = 80, lo = .04, uo = ["pointerdown", "keydown"], fo = null, po = null, mo = null, ho = /* @__PURE__ */ new Map(), go = /* @__PURE__ */ new Set(), _o = -1e400;
function vo() {
	if (po && po.state !== "closed") return po;
	let e = globalThis.AudioContext ?? globalThis.webkitAudioContext;
	if (!e) return null;
	try {
		po = new e({ latencyHint: "playback" });
	} catch {
		return null;
	}
	return mo = null, ho.clear(), po;
}
function yo() {
	po?.state === "suspended" && document.visibilityState !== "hidden" && po.resume().catch(() => {});
}
function bo() {
	document.visibilityState === "hidden" && xo();
}
function xo() {
	for (let e of [...go]) e.stop();
}
function So(e) {
	if (!fo) {
		if (fo = e, e.sound.enabled) {
			let t = vo();
			if (yo(), t && e.sound.typing.enabled) for (let n of ["dialogue", "narration"]) {
				let r = dt[e.sound.typing[n]];
				"sample" in r && Mo(t, r.sample);
			}
		}
		for (let e of uo) document.addEventListener(e, yo, !0);
		document.addEventListener("visibilitychange", bo);
	}
}
function Co() {
	if (fo) {
		fo = null, xo();
		for (let e of uo) document.removeEventListener(e, yo, !0);
		document.removeEventListener("visibilitychange", bo);
	}
}
function wo(e) {
	return fo ? vt(fo.sound, e, {
		readerOpen: !0,
		hidden: document.visibilityState === "hidden",
		reducedMotion: eo()
	}) : 0;
}
function To(e) {
	if (mo) return mo;
	let t = e.sampleRate || 44100;
	mo = e.createBuffer(1, t, t);
	let n = mo.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return mo;
}
function Eo(e, t) {
	let n = e.createGain();
	return n.gain.value = t, n.connect(e.destination), n;
}
function Do(e, t, n, r, i, a = 1) {
	let o = [];
	for (let s of n) {
		let n = r + s.start, c = s.gain * i, l = s.attack ?? ao, u = e.createGain();
		u.gain.setValueAtTime(0, n), u.gain.linearRampToValueAtTime(c, n + l), u.gain.exponentialRampToValueAtTime(Math.max(1e-6, c * so), n + s.duration), u.connect(t);
		let d = s.duration * (s.sweep ?? oo), f;
		if (s.wave === "noise") {
			let t = e.createBufferSource();
			t.buffer = To(e), t.loop = !0;
			let r = e.createBiquadFilter();
			r.type = s.filter ?? "bandpass", r.Q.setValueAtTime(s.q ?? 1, n), r.frequency.setValueAtTime(s.from * a, n), s.from !== s.to && r.frequency.exponentialRampToValueAtTime(s.to * a, n + d), t.connect(r), r.connect(u), f = t;
		} else {
			let t = e.createOscillator();
			t.type = s.wave, t.frequency.setValueAtTime(s.from * a, n), s.from !== s.to && t.frequency.exponentialRampToValueAtTime(s.to * a, n + d), t.connect(u), f = t;
		}
		f.start(n), f.stop(n + s.duration + .02), o.push(f);
	}
	return o;
}
function Oo(e, t, n) {
	let r = wo(e);
	if (!(r > 0)) return null;
	let i = vo();
	if (!i) return null;
	yo();
	let a = Eo(i, r), o = [], s = !1, c = null, l = { stop() {
		if (!s) {
			s = !0, c && clearTimeout(c), go.delete(l);
			for (let e of o) try {
				e.stop();
			} catch {}
			try {
				a.disconnect();
			} catch {}
		}
	} };
	go.add(l);
	let u = i.currentTime + .01;
	return Promise.resolve(t(i, a, u)).then((e) => {
		o = e, s ? l.stop() : c = setTimeout(() => {
			c = null, l.stop();
		}, (n + .2) * 1e3);
	}, () => l.stop()), l;
}
var ko = (e) => e.reduce((e, t) => Math.max(e, t.start + t.duration), 0);
function Ao(e) {
	if (e === "hover") {
		let e = performance.now();
		if (e - _o < co) return null;
		_o = e;
	}
	let t = qe[xt(v.value)][e];
	return Oo("ui", (e, n, r) => Do(e, n, t, r, ro), ko(t));
}
function jo(e) {
	let t = Ot[e];
	return Oo("fx", (e, n, r) => Do(e, n, t, r, ro), ko(t));
}
function Mo(e, t) {
	let n = ho.get(t);
	return n || (n = fetch(`${fe()}assets/audio/typewriter-${t}.ogg`).then((e) => e.ok ? e.arrayBuffer() : Promise.reject(Error(String(e.status)))).then((t) => e.decodeAudioData(t)).catch(() => null), ho.set(t, n)), n;
}
function No(e, t, n) {
	let r = Qe(e, t);
	if (!r.length || !fo) return null;
	let i = dt[fo.sound.typing[n]];
	return Oo("typing", async (e, t, n) => {
		let a = () => 1 + (Math.random() * 2 - 1) * lo;
		if ("partials" in i) return r.flatMap((r) => Do(e, t, i.partials, n + r / 1e3, io, a()));
		let o = await Mo(e, i.sample);
		if (!o) return [];
		let s = n;
		return r.filter((t) => s + t / 1e3 > e.currentTime).map((n) => {
			let r = e.createBufferSource();
			return r.buffer = o, r.playbackRate.value = (i.rate ?? 1) * a(), r.connect(t), r.start(s + n / 1e3), r;
		});
	}, r[r.length - 1] / 1e3 + .3);
}
// src/ui/reader-store.ts
var Po = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Fo(e) {
	return !e || !Po.has(e.kind);
}
function Io(e) {
	return Si({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => On(e),
			read: () => e.ctx().chatMetadata?.[oi],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[oi] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[oi] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function Lo(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var Ro = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", zo = "已找回最接近的位置", Bo = "10/10";
function Vo(t, n, i = Io(t)) {
	let a = Zt([]), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = (e) => o.get(e), l = L(-1), d = L(n.layout), p = L({
		width: 0,
		height: 0
	}), m = V(() => (Da.value, zt(n.reader.autoLog, p.value.width))), h = V(() => m.value ? "log" : d.value), g = () => (Da.value, n.reader.perTap), _ = L(!0), v = Mr({ defaults: () => {
		Ta.value;
		let e = y.value;
		return n.defaultBackgrounds ? e : null;
	} }), y = V(() => (Ta.value, v.packs.value, E({
		card: jr(t),
		packs: v.worldviews(),
		manual: n.worldview
	}).id)), b = Zt(/* @__PURE__ */ new Map()), x = L(0), S = L(0), C = L(null), w = L(0), T = !1, D = null, O = V(() => l.value >= 0 ? a.value[l.value] ?? null : null), k = V(() => ei(a.value)), A = V(() => ti(a.value, l.value, c, -1, k.value)), ee = V(() => new Set(a.value.filter((e) => e.isUser).map((e) => e.floor))), j = (e) => {
		let t = A.value;
		return t ? ri(k.value, t.floor, e, (e) => ee.value.has(e)) : -1;
	}, te = V(() => (A.value?.page ?? 0) <= 0), ne = V(() => !A.value || A.value.page >= A.value.total - 1), ie = V(() => j(-1) >= 0), ae = V(() => j(1) >= 0);
	function se() {
		if (!T) return;
		let e = ti(a.value, l.value, c, Dn(t), k.value);
		e && (i.note({
			...e,
			streaming: e.floor === Dn(t)
		}), S.value++);
	}
	function ce() {
		T = !0;
	}
	let le = V(() => M(a.value, l.value)), ue = V(() => st(a.value, l.value) < 0), fe = V(() => re(a.value, l.value) < 0), pe = V(() => Wr(p.value.width, p.value.height)), me = V(() => a.value.map((e) => e.event)), he = V(() => Gr(me.value, pe.value)), ge = V(() => he.value[l.value] ?? []), _e = V(() => Gr(me.value, "nvl")), ve = V(() => _e.value[l.value] ?? []), be = V(() => {
		let { width: e, height: t } = p.value;
		return e > 0 && (e < 560 || t >= e);
	}), xe = [], Se = L(0);
	function Ce(e) {
		let t = e.event;
		if (t.kind !== "say" && t.kind !== "thought") return "center";
		let n = _e.value[e.index], r = qr("nvl", n.length, be.value)[n.indexOf(t.character)], i = r === void 0 ? "center" : Jr(r);
		return p.value.width ? xe[e.index] ??= i : i;
	}
	let we = V(() => a.value.filter(lt)), Te = V(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= l.value && t < a.value.length; t++) {
			let n = a.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let r = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || r?.mood || "",
				outfit: n.outfit || r?.outfit || Wn(n.character)
			});
		}
		return e;
	});
	function Ee(e) {
		if (!e) return null;
		let t = Te.value.get(e);
		return v.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	function De(e, t) {
		let n = Te.value.get(e)?.outfit ?? "", r = v.sprite(e, t, n).url;
		return {
			url: r,
			outfit: n,
			own: !!(r && t && r !== v.sprite(e, "", n).url)
		};
	}
	let Oe = {
		url: null,
		timed: !1,
		scene: u
	}, ke = V(() => {
		let e = v.background(le.value);
		return e.pending || (Oe = {
			url: e.url,
			timed: e.timed,
			scene: le.value
		}), Oe;
	}), Ae = V(() => ke.value.url), je = V(() => {
		Ta.value;
		let e = ke.value;
		return Rt({
			settings: n.scene.grade,
			...e.scene,
			timedBackground: e.timed
		});
	});
	function Me(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: b.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function Ne(e) {
		let n = Me(e);
		if (!n) return null;
		x.value;
		let r = Hn(t, n);
		return {
			target: n,
			url: r ? Rn(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Bn.get(An(n)) ?? null
		};
	}
	async function Pe(e) {
		let r = Me(e);
		if (r) try {
			await Fn(t, n, r, Xr(a.value, e.index));
		} finally {
			x.value++;
		}
	}
	let Fe = Zt(null);
	function Ie(e, t, n) {
		let r = a.value[e];
		Fe.value = {
			index: e,
			from: t,
			fresh: n && !!r && !Pt(r)
		};
	}
	function N(e, t = !1) {
		e < 0 || e >= a.value.length || (ce(), C.value = null, Vt.value = -1, Ht.value = -1, Ut.value = null, Ie(e, l.value, t), l.value = e, _.value = st(a.value, e) < 0, se());
	}
	function Le() {
		return h.value === "log" ? ye(a.value, l.value, g()) : st(a.value, l.value);
	}
	function Re(e = !1) {
		let t = Le();
		t >= 0 ? (N(t, !0), e || Ao("page")) : (ce(), _.value = !0);
	}
	function ze() {
		let e = h.value === "log" ? f(a.value, l.value, g()) : re(a.value, l.value);
		e >= 0 && (N(e), Ao("page")), _.value = !1;
	}
	function Be() {
		let e = j(-1);
		e >= 0 && N(ni(k.value, e, "first"));
	}
	function Ve() {
		let e = j(1);
		e >= 0 && N(ni(k.value, e, "first"));
	}
	function He() {
		let e = A.value;
		e && N(ni(k.value, e.floor, "first"));
	}
	function Ue() {
		let e = A.value;
		e && N(ni(k.value, e.floor, "last"));
	}
	function We() {
		N(r(a.value)), _.value = !0;
	}
	function Ge() {
		let e = C.value;
		e && N(e.index);
	}
	function Ke() {
		C.value && (C.value = null, ce(), se());
	}
	function qe(e) {
		d.value = e, n.layout = e, P(t);
	}
	async function Je() {
		await v.load(Ar(t));
		let e = await En(t), n = ti(a.value, l.value, c, Dn(t), k.value), u = On(t), d = u !== D, f = b.value;
		b.value = new Map(e.map((e) => [e.index, e.swipeId]));
		let p = [...e].reverse().find((e) => !e.isSystem);
		Ft.value = p ? {
			index: p.index,
			isUser: p.isUser
		} : null, It.value = Dn(t) >= 0 || Sa(), Lt.value = ha(), o = new Map(e.filter((e) => !e.missing).map((e) => [e.index, e.text])), s = new Map(e.map((e) => [e.index, Ui(e.sendDate)])), x.value++;
		let m = e.filter((e) => !e.isSystem).map((e) => {
			let t = kn(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = v.canonicalName(e.character));
			return t;
		}), h = oe(m), g = 0;
		if (!d) for (; g < xe.length && g < h.length;) {
			let e = a.value[g], t = h[g];
			if (e.floor !== t.floor || f.get(e.floor) !== b.value.get(t.floor) || e.event.kind !== t.event.kind) break;
			let n = t.event;
			if (n.kind === "scene" && e.event.kind === "scene" && e.event.location !== n.location || (n.kind === "say" || n.kind === "thought") && (e.event.kind === "say" || e.event.kind === "thought") && (e.event.character !== n.character || !n.text.startsWith(e.event.text))) break;
			g++;
		}
		if (xe.length = g, d) {
			Se.value++, D = u, Bt.value = "", Vt.value = -1, T = !1, _.value = !0, i.open(u);
			let e = Ni(u);
			if (e && i.replace(e.seed), S.value++, w.value++, a.value = h, Fe.value = null, l.value = r(h), e) {
				let t = ii(h, e.pos, c, k.value);
				t.index >= 0 ? N(t.index) : ce(), $e(wi);
				return;
			}
			Ye();
			return;
		}
		a.value = h;
		let y = r(h), C = h[y];
		if (_.value && C && (!n || C.floor > n.floor)) {
			N(ni(k.value, C.floor, "first"), !0);
			return;
		}
		let E = ii(h, n, c, k.value), O = E.index >= 0 ? E.index : y;
		O !== l.value && (Fe.value = null), l.value = O, _.value && (_.value = O === y, se());
	}
	function Ye() {
		C.value = null;
		let e = i.last(), t = ii(a.value, e, c, k.value), n = A.value?.floor ?? -1;
		t.index < 0 || n < 0 ? ce() : t.floor >= n ? (Fe.value = null, l.value = t.index, _.value = st(a.value, t.index) < 0, ce()) : C.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function Xe() {
		i.flush();
	}
	let Ze = L(null), Qe = 0;
	function $e(e) {
		Ze.value = {
			id: ++Qe,
			text: e
		};
	}
	let et = L("");
	function tt(e = "floors") {
		et.value = e;
	}
	function nt() {
		et.value = "";
	}
	function rt(e) {
		e < 0 || (nt(), N(e));
	}
	function it() {
		let e = O.value;
		if (!e) return "";
		for (let n = l.value; n >= 0; n--) {
			let r = a.value[n];
			if (!r || r.floor !== e.floor) break;
			if (r.event.kind !== "image") continue;
			let i = Me(r), o = i ? Hn(t, i) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return v.backgroundRef(le.value);
	}
	function at() {
		let e = A.value;
		return e ? {
			floor: e.floor,
			page: e.page,
			head: e.head,
			hash: e.floor === Dn(t) ? "" : e.hash,
			thumb: it(),
			place: le.value.location,
			swipe: b.value.get(e.floor) ?? null
		} : null;
	}
	let ot = V(() => (w.value, i.quick())), ct = V(() => (w.value, i.slots()));
	function ut() {
		w.value++, S.value++;
	}
	function dt() {
		let e = at(), t = e ? i.quickSave(e) : null;
		return ut(), $e(t?.ok ? `已快速存档：${Lo(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function ft(e) {
		let t = at();
		if (!t) return $e("存档失败：当前没有可存的位置"), null;
		let n = i.saveSlot(t, e);
		return ut(), n.ok ? $e(e ? `已覆盖：${n.slot.name || Lo(n.slot)}` : `已存档：${Lo(n.slot)}`) : $e(n.reason === "full" ? `档位已满（${Bo}），请覆盖或删除旧档` : "存档失败"), n.ok ? n.slot : null;
	}
	function pt(e, t) {
		let n = i.renameSlot(e, t);
		return ut(), n;
	}
	function mt(e) {
		let t = i.removeSlot(e);
		return ut(), t && $e("已删除存档"), t;
	}
	function ht(e) {
		if (!e) return $e("还没有快速存档"), !1;
		let t = ii(a.value, e, c, k.value);
		if (t.index < 0) return $e("当前聊天没有可演出的内容"), !1;
		rt(t.index);
		let n = [];
		t.reason !== "exact" && n.push(zo);
		let r = b.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && r != null && r !== e.swipe && n.push(Ro), n.length && $e(n.join("；")), !0;
	}
	function gt() {
		return ht(i.quick());
	}
	let vt = L(!1);
	async function yt(e, n = !1) {
		vt.value = !0;
		try {
			let r = await Mi(e, {
				host: t,
				data: () => i.data(),
				useCurrentSwipe: n
			});
			return r.ok && nt(), r;
		} finally {
			vt.value = !1;
		}
	}
	function bt(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function xt(e) {
		return e ? e.startsWith("cg:") ? Rn(e.slice(3)) : v.imageUrl(e).url : null;
	}
	let St = V(() => {
		let e = [], t = "", n = -1;
		for (let r of a.value) r.event.kind === "scene" ? r.event.location && (t = r.event.location) : r.event.kind !== "bgm" && r.floor !== n && (n = r.floor, e.push({
			floor: r.floor,
			isUser: r.isUser,
			place: t,
			day: s.get(r.floor) ?? ""
		}));
		return e;
	}), Ct = null, wt = /* @__PURE__ */ new Map();
	function Tt(e) {
		Ct !== a.value && (wt.clear(), Ct = a.value);
		let t = wt.get(e);
		if (t) return t;
		let n = k.value.get(e) ?? [], r = "", i = "";
		for (let e of n) {
			let t = Pi(a.value[e]);
			if (!r && t.label && (r = t.label), !i && t.text && (i = t.text), r && i) break;
		}
		let o = n.length ? a.value[n[0]] : void 0, s = {
			speaker: r || o?.speaker || "",
			text: i.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return wt.set(e, s), s;
	}
	function Et(e) {
		return (k.value.get(e) ?? []).map((e, t) => {
			let n = a.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...Pi(n)
			};
		});
	}
	function Ot(e) {
		return S.value, i.floorState(e);
	}
	function kt(e) {
		S.value;
		let t = (k.value.get(e) ?? []).findIndex((t, n) => !i.isPageRead(e, n));
		return t < 0 ? 0 : t;
	}
	let At = V(() => (S.value, Zi(St.value, i.far()?.floor ?? null, (e) => i.floorState(e))));
	function jt(e, t = 0) {
		let n = k.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function Nt(e) {
		let t = St.value, n = -1;
		if (e === "resume") n = C.value?.index ?? ii(a.value, i.last(), c, k.value).index;
		else if (e === "first") n = t.length ? jt(t[0].floor) : -1;
		else if (e === "latest") n = t.length ? jt(t[t.length - 1].floor) : -1;
		else {
			let e = At.value;
			e != null && (n = jt(e, kt(e)));
		}
		return n < 0 ? !1 : (rt(n), !0);
	}
	function Pt(e) {
		S.value;
		let t = k.value.get(e.floor), n = t ? t.indexOf(e.index) : -1;
		return n >= 0 && i.isPageRead(e.floor, n);
	}
	let Ft = Zt(null), It = L(!1), Lt = Zt([]), Bt = L(""), Vt = L(-1), Ht = L(-1), Ut = Zt(null), Wt = V(() => {
		Ea.value;
		let e = A.value;
		return e ? Mt({
			steps: a.value,
			floor: e.floor,
			rawText: o.get(e.floor),
			settings: n.choices,
			table: e.floor === Ft.value?.index ? Lt.value : [],
			inventory: Gn.value?.inventory ?? []
		}) : null;
	});
	function Gt(e) {
		let t = [
			...e.options,
			...e.quick,
			...e.items.map((e) => e.name)
		];
		return `${e.floor}:${b.value.get(e.floor) ?? 0}:${t.join("")}`;
	}
	let Kt = V(() => {
		let t = Wt.value, n = A.value, r = Ft.value;
		return !t || !n || !r || !e({
			floor: n.floor,
			atFloorEnd: ne.value,
			latestFloor: r.index,
			latestIsUser: r.isUser,
			generating: It.value
		}) || Bt.value === Gt(t) || Vt.value === l.value ? null : t;
	}), qt = V(() => Kt.value ? de(Kt.value) : []), Jt = V(() => _t(ge.value, String(t.ctx().name1 ?? "")));
	function F() {
		return Kt.value ? (Ht.value = -1, Ut.value ? (Ut.value = null, !0) : (Vt.value = l.value, !0)) : !1;
	}
	function I(e) {
		let t = qt.value.length;
		return !t || Ut.value ? !!t : (Ht.value = Ht.value < 0 ? e > 0 ? 0 : t - 1 : (Ht.value + e + t) % t, !0);
	}
	function Yt(e, t, r = !1) {
		let i = r ? "fill" : n.choices.clickAction, a = xa(t, i);
		return a.ok ? (Bt.value = Gt(e), Ht.value = -1, Ut.value = null, i === "fill" && $e(r ? "已填入输入框，补上要交给的人再发送" : "已填入酒馆输入框"), !0) : ($e(`选项没有发出：${a.reason}`), !1);
	}
	async function R(e, n, r) {
		let i = `${n} ${r}`, a = _a();
		if (!a) {
			$e("骰子系统未就绪，已按原命令发送"), Yt(e, i);
			return;
		}
		Bt.value = Gt(e);
		let o = await fa(r, a, String(t.ctx().name1 ?? ""));
		o.ok ? Yt(e, pa(n, o.line)) : ($e(`检定未执行：${o.reason}，已按原命令发送`), Yt(e, i));
	}
	function Xt(e) {
		let t = Kt.value, n = qt.value[e];
		return !t || !n || Ut.value ? !1 : n.kind === "items" ? (Ao("confirm"), Ut.value = { item: null }, Ht.value = -1, !0) : (Ao("confirm"), n.kind === "option" && n.dice ? (R(t, n.text, n.dice), !0) : Yt(t, n.text));
	}
	function Qt(e) {
		Kt.value && (Ao("confirm"), Ut.value = e === null && !Ut.value?.item ? null : { item: e });
	}
	function $t(e, t = "") {
		let n = Kt.value, r = Ut.value?.item;
		return !n || !r ? !1 : (Ao("confirm"), Yt(n, Dt(e, r, t), e === "give" && !t));
	}
	return {
		steps: a,
		cursor: l,
		layout: h,
		chosenLayout: d,
		autoLog: m,
		stageSize: p,
		follow: _,
		arrival: Fe,
		current: O,
		scene: le,
		cast: ge,
		castCapacity: pe,
		nvlCast: ve,
		nvlStacked: be,
		visibleSteps: we,
		nvlSide: Ce,
		chatEpoch: Se,
		atEnd: ue,
		atStart: fe,
		position: A,
		atFloorStart: te,
		atFloorEnd: ne,
		hasPrevTurn: ie,
		hasNextTurn: ae,
		assets: v,
		worldview: y,
		looks: Te,
		spriteUrl: Ee,
		avatarImage: De,
		backgroundUrl: Ae,
		grade: je,
		cgView: Ne,
		generateCgAt: Pe,
		go: N,
		next: Re,
		nextTarget: Le,
		prev: ze,
		prevTurn: Be,
		nextTurn: Ve,
		firstPage: He,
		lastPage: Ue,
		jumpToEnd: We,
		setLayout: qe,
		refresh: Je,
		progress: i,
		readVersion: S,
		resumeOffer: C,
		acceptResume: Ge,
		dismissResume: Ke,
		flushProgress: Xe,
		isStepRead: Pt,
		notice: Ze,
		notify: $e,
		indexTab: et,
		openIndex: tt,
		closeIndex: nt,
		jumpTo: rt,
		quickSlot: ot,
		saveSlots: ct,
		saveInput: at,
		indexFloors: St,
		floorSummary: Tt,
		recallLines: Et,
		floorState: Ot,
		farUnreadFloor: At,
		floorStart: jt,
		indexJump: Nt,
		pagesByFloor: k,
		quickSave: dt,
		quickLoad: gt,
		saveToSlot: ft,
		renameSlot: pt,
		removeSlot: mt,
		loadSlot: ht,
		thumbUrl: xt,
		rewind: yt,
		rewinding: vt,
		floorRewindTarget: bt,
		latestFloor: Ft,
		generating: It,
		tableChoices: Lt,
		choiceSet: Wt,
		choices: Kt,
		entries: qt,
		giveTo: Jt,
		itemPanel: Ut,
		choiceFocus: Ht,
		collapseChoices: F,
		moveChoiceFocus: I,
		choose: Xt,
		openItem: Qt,
		itemAction: $t
	};
}
// src/ui/playback.ts
var Ho = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), Uo = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function Wo(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? Uo, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = L(null), s = null, c = 0, l = 0, u = null;
	function d() {
		s != null && i.clear(s), s = null, u?.stop(), u = null;
	}
	function f() {
		return Ha(t.current.value?.event);
	}
	function p() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = Ua(f()), r = Ga(i.now() - c, l, n);
		r >= n ? (o.value = null, u = null) : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(p, Math.max(16, l)));
	}
	function m() {
		d(), o.value = null;
		let e = t.current.value;
		l = ja[Ba.value.typeSpeed], e && l > 0 && !y.value && !a() && (Ua(Ha(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, u = No(Ha(e.event), l, e.event.kind === "narration" ? "narration" : "dialogue"), s = i.set(p, Math.max(16, l))));
	}
	function h() {
		return o.value ? (d(), o.value = null, !0) : !1;
	}
	function g(e) {
		let t = Ha(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : Ka(t, n.shown);
	}
	let _ = V(() => o.value !== null && o.value.index === t.cursor.value), v = L(!1), y = L(""), b = L(""), x = null, S = null, C = -1;
	function w() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? Dn(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function T(e) {
		x != null && i.clear(x), x = i.set(D, e);
	}
	function E() {
		x != null && i.clear(x), x = null, S = null, b.value = "";
	}
	function D() {
		if (x = null, y.value) return k();
		if (v.value) return O();
	}
	function O() {
		let e = w();
		if (b.value = e, e || _.value) return S = null, T(e ? 200 : 60);
		let n = i.now();
		S ??= n;
		let r = Wa(Ba.value.autoSpeed, Ua(f())) - (n - S);
		if (r > 0) return T(Math.min(200, r));
		S = null, t.next(), T(60);
	}
	function k() {
		let e = w();
		if (e) {
			let n = y.value;
			j(), e === "end" || e === "generating" ? t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读") : e === "choice" && t.notify("已停在选项处");
			return;
		}
		let n = t.steps.value, r = t.nextTarget();
		if (r < 0) {
			j();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (C = r, t.next(!0), a && y.value === "read") {
			j();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else T(45);
	}
	function A() {
		v.value ? (v.value = !1, E()) : (j(), v.value = !0, S = null, T(0));
	}
	function ee(t) {
		e.hold?.release(), v.value = !1, E(), h(), y.value = t, T(0);
	}
	function j() {
		y.value && (y.value = "", E(), v.value && T(0));
	}
	function te(e = Ba.value.skipMode) {
		y.value === e ? j() : ee(e);
	}
	function ne() {
		y.value ? j() : e.hold?.release() || h() || t.next();
	}
	let re = G(() => t.cursor.value, (e) => {
		S = null, y.value && e !== C && j(), m();
	}, { flush: "sync" }), ie = G(() => Ba.value.typeSpeed, (e) => {
		ja[e] <= 0 && h();
	});
	function M() {
		re(), ie(), d(), E(), v.value = !1, y.value = "";
	}
	return {
		typing: o,
		isTyping: _,
		typedParts: g,
		finishTyping: h,
		startTyping: m,
		auto: v,
		skip: y,
		pause: b,
		toggleAuto: A,
		toggleSkip: te,
		startSkip: ee,
		stopSkip: j,
		advance: ne,
		dispose: M
	};
}
// src/ui/shortcuts.ts
var Go = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), Ko = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), qo = Object.freeze([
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
		keys: Go,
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
]), Jo = new Map(qo.flatMap((e) => e.keys.map((t) => [t, e.action]))), Yo = {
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
function Xo(e) {
	return e.split("+").map((e) => Yo[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function Zo(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function Qo(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (Zo(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = Jo.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var $o = Object.freeze({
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
}), es = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), $ = L(null);
function ts(e) {
	return $.value?.draft ?? e.adjust;
}
function ns(e) {
	$.value = {
		draft: JSON.parse(JSON.stringify(e.reader.adjust)),
		pick: null
	};
}
function rs(e, t, n) {
	let r = $.value;
	r && ($.value = null, n && (t.reader = {
		...t.reader,
		adjust: r.draft
	}, P(e), Da.value++));
}
function is(e, t) {
	$.value ? rs(e, t, !0) : ns(t);
}
function as(e, t) {
	let n = $.value;
	if (!n) return;
	let r = Ft(n.draft, e)?.adjust ?? {
		x: 0,
		y: 0,
		z: 1
	};
	n.draft = {
		...n.draft,
		[e.own]: Re({
			...r,
			...t(r)
		})
	}, n.pick = e;
}
function os() {
	let e = $.value;
	if (!e?.pick) return;
	let t = Ft(e.draft, e.pick);
	if (!t) return;
	let { [t.key]: n, ...r } = e.draft;
	e.draft = r;
}
// src/ui/toolbar/buttons.ts
var ss = (e) => () => e, cs = (e) => () => e, ls = [
	{
		id: "first-turn",
		title: ss("目录（续读、跳到某楼、回想、存档）"),
		icon: cs($o.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: ss("上一轮"),
		icon: cs($o.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: ss("第一页"),
		icon: cs($o.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: ss("上一页"),
		icon: cs($o.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: ss("下一页"),
		icon: cs($o.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: ss("最后一页"),
		icon: cs($o.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: ss("下一轮"),
		icon: cs($o.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? $o.stop : $o.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Ba.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: cs(es.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: ss("快速存档"),
		icon: cs($o.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: cs($o.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: ss("CG 图库"),
		icon: cs(es.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? es.hideOn : $o.hide,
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
		icon: ss(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? es.fullscreenExit : es.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: ss("对话框皮肤"),
		icon: cs(es.skin)
	},
	{
		id: "profile",
		title: ss("人物资料"),
		icon: cs(es.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "sprite-edit",
		title: () => $.value ? "保存头像取景" : "调整立绘（拖动、缩放纵向头像的取景）",
		icon: cs($o.spriteEdit),
		available: ({ store: e }) => e.layout.value === "log",
		pressed: () => $.value !== null,
		run: ({ host: e, settings: t }) => is(e, t)
	},
	{
		id: "settings",
		title: ss("设置"),
		icon: cs($o.settings),
		pressed: () => Q.value.open,
		run: () => Q.value.open ? void ka() : Oa()
	}
];
for (let e of ls) if (!Le.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var us = new Map(ls.map((e) => [e.id, e]));
function ds(e, t) {
	let n = us.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var fs = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function ps(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ms(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${ps(n)}</option>`;
	return t(Oe, "跟随皮肤") + Pe.map((e) => t(e.key, e.label)).join("");
}
function hs(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${je.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${ps(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${ps(N(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${ms(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${ms(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${ps(t.customCss)}</textarea>
        </details>
    `;
}
function gs(e, t, n) {
	t.theme = D({
		...t.theme,
		...n
	}), A(t.theme), P(e);
}
function _s(e, t, n) {
	let r = (e) => gs(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", N(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var vs = [
	"id",
	"aria-label",
	"data-act"
], ys = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], bs = [
	"id",
	"title",
	"data-act"
], xs = ["innerHTML"], Ss = ["aria-label", "value"], Cs = ["value", "title"], ws = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Ts = /* @__PURE__ */ q({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = V(() => us.get(t.id)), r = V(() => n.value.title(t.ctx)), i = V(() => n.value.pressed?.(t.ctx)), a = V(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			gs(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (Z(), K("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: I(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(Z(), K(Y, null, B(o, (t) => J("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: a.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, R(t.label), 9, ys)), 64))], 10, vs)) : n.value.kind === "skin" ? (Z(), K("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: I(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [J("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, xs), J("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: F(v),
			onChange: s,
			onKeydown: c[0] ||= z(() => {}, ["stop"])
		}, [(Z(!0), K(Y, null, B(F(je), (e) => (Z(), K("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, R(e.name), 9, Cs))), 128))], 40, Ss)], 10, bs)) : (Z(), K("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: I(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, ws));
	}
}), Es = ["data-stgal-cg-slot", "data-stgal-cg-state"], Ds = ["src", "title"], Os = {
	key: 1,
	class: "stgal-cg-status"
}, ks = /* @__PURE__ */ q({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = L(""), r = V(() => t.store.cgView(t.step)), i = V(() => {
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
			class: I(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (Z(), K("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Ds)) : U("", !0), i.value === "done" ? e.variant === "stage" ? (Z(), K("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: z(o, ["stop"])
		}, "↻")) : U("", !0) : (Z(), K("div", Os, [J("span", null, R(a.value), 1), i.value === "empty" || i.value === "error" ? (Z(), K("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: z(o, ["stop"])
		}, R(i.value === "error" ? "重试" : "生成插图"), 1)) : U("", !0)]))], 10, Es));
	}
}), As = ["data-stgal-item"], js = { class: "stgal-item-icon" }, Ms = ["src"], Ns = { key: 1 }, Ps = { class: "stgal-item-info" }, Fs = { class: "stgal-item-title" }, Is = { key: 0 }, Ls = {
	key: 0,
	class: "stgal-item-note"
}, Rs = ["disabled"], zs = {
	key: 2,
	class: "stgal-item-error"
}, Bs = /* @__PURE__ */ q({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = L(!1), r = L(""), i = V(() => (Yn.value, Xn.value?.url(t.item.name) ?? null)), a = V(() => !!Xn.value && !Yn.value[t.item.name]);
		async function o() {
			if (Xn.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await Xn.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (Z(), K("div", {
			class: I(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [J("div", js, [i.value ? (Z(), K("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Ms)) : (Z(), K("span", Ns, "🎁"))]), J("div", Ps, [
			J("div", Fs, [
				s[0] ||= W("获得 ", -1),
				J("b", null, R(e.item.name), 1),
				s[1] ||= W(),
				e.item.count > 1 ? (Z(), K("span", Is, "×" + R(e.item.count), 1)) : U("", !0)
			]),
			e.item.note ? (Z(), K("div", Ls, R(e.item.note), 1)) : U("", !0),
			a.value ? (Z(), K("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: z(o, ["stop"])
			}, R(n.value ? "正在画…" : "画物品图"), 9, Rs)) : U("", !0),
			r.value ? (Z(), K("div", zs, "出图失败：" + R(r.value), 1)) : U("", !0)
		])], 10, As));
	}
}), Vs = ["data-stgal-challenge", "data-phase"], Hs = { class: "stgal-challenge-info" }, Us = { class: "stgal-challenge-title" }, Ws = { class: "stgal-challenge-meta" }, Gs = { key: 0 }, Ks = { key: 1 }, qs = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Js = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Ys = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Xs = /* @__PURE__ */ q({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = V(() => (Zn.value, Qn.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = V(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Qn.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (Z(), K("div", {
			class: I(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= J("div", { class: "stgal-challenge-icon" }, "⚔", -1), J("div", Hs, [
			J("div", Us, [r[0] ||= W("挑战 ", -1), J("b", null, R(e.challenge.event), 1)]),
			J("div", Ws, [e.challenge.domain ? (Z(), K("span", Gs, R(e.challenge.domain), 1)) : U("", !0), e.challenge.difficulty ? (Z(), K("span", Ks, "难度：" + R(e.challenge.difficulty), 1)) : U("", !0)]),
			n.value?.phase === "settled" ? (Z(), K("div", qs, "结果：" + R(n.value.outcome), 1)) : n.value?.phase === "pending" ? (Z(), K("div", Js, "已打完（" + R(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (Z(), K("div", Ys, "扩展更新后这局无法继续，只能重打")) : U("", !0),
			i.value ? (Z(), K("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: z(a, ["stop"])
			}, R(i.value), 1)) : U("", !0)
		])], 10, Vs));
	}
}), Zs = ["data-phase"], Qs = { class: "stgal-challenge-info" }, $s = { class: "stgal-challenge-meta" }, ec = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, tc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, nc = {
	key: 2,
	class: "stgal-challenge-outcome"
}, rc = {
	key: 3,
	class: "stgal-challenge-outcome"
}, ic = /* @__PURE__ */ q({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = V(() => ($n.value, er.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = V(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = V(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			er.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (Z(), K("div", {
			class: I(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= J("div", { class: "stgal-challenge-icon" }, "🀄", -1), J("div", Qs, [
			r[0] ||= J("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			J("div", $s, [J("span", null, "对手：" + R(a.value), 1)]),
			n.value?.phase === "settled" ? (Z(), K("div", ec, "结果：" + R(n.value.note), 1)) : n.value?.phase === "pending" ? (Z(), K("div", tc, "已打完（" + R(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (Z(), K("div", nc, R(n.value.note), 1)) : n.value?.phase === "stale" ? (Z(), K("div", rc, "扩展更新后这局无法继续，只能重开")) : U("", !0),
			i.value ? (Z(), K("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: z(o, ["stop"])
			}, R(i.value), 1)) : U("", !0)
		])], 10, Zs));
	}
});
// src/modules/live2d/frame.ts
function ac(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + oc.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function oc(e) {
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
var sc = ["srcdoc", "data-stgal-live2d-ready"], cc = 45e3, lc = /* @__PURE__ */ q({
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
		let n = e, r = t, i = L(null), a = L(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = ac(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return yn(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), cc), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), G(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), wn(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (Z(), K("iframe", {
			ref_key: "frame",
			ref: i,
			class: I(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: F(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, sc));
	}
});
// src/skins/slice-scale.ts
function uc(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function dc(e) {
	let t = () => uc(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var fc = ["data-stgal-grade"], pc = ["data-stgal-transition", "data-stgal-grade"], mc = ["data-stgal-grade"], hc = 1500, gc = /* @__PURE__ */ q({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = Cn(fs).ctx, r = V(() => (Ta.value, n.settings.scene)), i = Zt({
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
			let c = !!n.playback.skip.value || eo(), l = mt({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			i.value = Je(i.value, e, l, o?.[2] ?? null), i.value.ghost && d(i.value.ghost.token, e);
		});
		let o = V(() => r.value.grade.enabled), s = (e) => ({
			"data-stgal-grade": o.value ? e?.key ?? "" : void 0,
			style: ve(e)
		}), c = L(null), l = L(null);
		function u(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, hc))]);
		}
		async function d(e, t) {
			await H(), await u(t);
			let n = i.value.ghost, r = c.value;
			if (!n || n.token !== e || !r) return;
			let a = [];
			for (let e of Ht(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? l.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					a.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(a.map((e) => e.finished)).catch(() => null), i.value = $e(i.value, e);
		}
		let f = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (Z(), K(Y, null, [J("div", {
			class: I(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [i.value.url ? (Z(), K("div", {
			key: 0,
			class: I(["stgal-bg-img", `stgal-${e.variant}-bg`]),
			"data-stgal-grade": s(e.store.grade.value)["data-stgal-grade"],
			style: Xt({
				backgroundImage: f(i.value.url),
				...s(e.store.grade.value).style
			})
		}, null, 14, fc)) : U("", !0), i.value.ghost ? (Z(), K("div", {
			key: i.value.ghost.token,
			ref_key: "ghostEl",
			ref: c,
			class: I(["stgal-bg-ghost", [`stgal-${e.variant}-bg`, { "stgal-bg-img": i.value.ghost.choice.effect !== "blinds" }]]),
			"data-stgal-transition": i.value.ghost.choice.effect,
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: Xt({
				...i.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: f(i.value.ghost.url) },
				...s(i.value.ghost.grade).style
			})
		}, [i.value.ghost.choice.effect === "blinds" ? (Z(!0), K(Y, { key: 0 }, B(F(8), (e) => (Z(), K("div", {
			key: e,
			class: "stgal-bg-stripe stgal-bg-img",
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: Xt({
				backgroundImage: f(i.value.ghost.url),
				clipPath: F(tt)(e - 1)
			})
		}, null, 12, mc))), 128)) : U("", !0)], 14, pc)) : U("", !0)], 2), i.value.ghost?.choice.effect === "black" ? (Z(), K("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: l,
			class: I(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : U("", !0)], 64));
	}
}), _c = {
	key: 0,
	class: "stgal-adv-scene"
}, vc = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], yc = ["src", "alt"], bc = { key: 2 }, xc = {
	key: 5,
	class: "igs-dialog-layer"
}, Sc = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Cc = {
	key: 0,
	class: "igs-speaker"
}, wc = ["data-igs-wait", "data-igs-typewriter"], Tc = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Ec = ["data-igs-align"], Dc = /* @__PURE__ */ q({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Cn(fs), r = n.ctx.dialogHidden, i = V(() => n.placement.value.dialog), a = V(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = L(null), c = no({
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
		}), m = V(() => o.typedParts(d.value)), h = V(() => o.isTyping.value), g = V(() => v.value), _ = L(null);
		G([_, g], ([e], t, n) => {
			let r = s.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = dc(e), a = () => {
				let t = s.value;
				if (!t || !r) return;
				let n = parseFloat(getComputedStyle(e).getPropertyValue("--igs-skin-plate-rise")) || 0;
				r.style.setProperty("--stgal-dialog-clear", `${Math.max(0, Math.round(t.clientHeight - e.offsetTop + n))}px`);
			}, o = typeof ResizeObserver == "function" ? new ResizeObserver(a) : null;
			o?.observe(e), s.value && o?.observe(s.value), a(), n(() => {
				i.stop(), o?.disconnect();
			});
		}, { flush: "post" });
		function y() {
			let e = f.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let b = L(/* @__PURE__ */ new Set()), x = L(null), S = V(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (x.value = e.character), x.value;
		});
		function C(e) {
			let n = tr.value;
			if (!n || !e || e !== S.value || b.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function w(e, t) {
			b.value = /* @__PURE__ */ new Set([...b.value, e]), tr.value?.markFailed(e, t);
		}
		return (t, o) => (Z(), K("div", Tn({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, F(c).rootAttrs.value, { onClick: u }), [
			xn(gc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			y() ? (Z(), K("div", _c, R(y()), 1)) : U("", !0),
			xn(ln, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": F(l).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(c).onEnter,
				onLeave: F(c).onLeave
			}, {
				default: _n(() => [(Z(!0), K(Y, null, B(F(l), ({ actor: t }) => (Z(), K("div", Tn({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": p.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, F(c).seatAttrs(t), {
					"data-igs-tier": F(c).tierOf(t),
					"data-stgal-live2d": C(t) ? "" : void 0,
					style: F(c).spriteStyle(t)
				}), [C(t) ? (Z(), X(lc, {
					key: C(t).binding.modelId,
					binding: C(t).binding,
					action: C(t).action,
					runtime: C(t).provider.runtime(),
					load: C(t).provider.load,
					onFail: (e) => w(t, e)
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
				}, null, 8, yc)) : (Z(), K("span", bc, R(t), 1))], 16, vc))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			d.value?.event.kind === "image" ? (Z(), X(ks, {
				key: 1,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (Z(), X(Bs, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (Z(), X(Xs, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (Z(), X(ic, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : U("", !0),
			F(Fo)(d.value?.event) && !F(r) ? (Z(), K("div", xc, [o[2] ||= J("div", { class: "igs-dialog-gradient-veil" }, null, -1), J("div", {
				ref_key: "dialogEl",
				ref: _,
				class: "igs-dialog",
				"data-igs-dialog-skin": g.value,
				"data-igs-has-speaker": p.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				p.value ? (Z(), K("div", Cc, R(p.value), 1)) : U("", !0),
				J("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": h.value ? "running" : "complete"
				}, [W(R(m.value[0]), 1), m.value[1] ? (Z(), K("span", Tc, R(m.value[1]), 1)) : U("", !0)], 8, wc),
				o[1] ||= J("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (Z(), K("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= z(() => {}, ["stop"])
				}, [(Z(!0), K(Y, null, B(i.value, (e) => (Z(), X(Ts, {
					id: e.id,
					key: e.id,
					ctx: F(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Ec)) : U("", !0)
			], 8, Sc)])) : U("", !0)
		], 16));
	}
}), Oc = ["data-stacked", "data-has-art"], kc = ["data-stgal-actor", "data-igs-tier"], Ac = ["src", "alt"], jc = { key: 1 }, Mc = ["data-side"], Nc = {
	key: 0,
	class: "stgal-nvl-name"
}, Pc = ["data-igs-typewriter"], Fc = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Ic = 32, Lc = /* @__PURE__ */ q({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Cn(fs).ctx, r = n.playback, i = L(null), a = no({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = V(() => o.value.some(({ actor: e }) => t.store.spriteUrl(e))), c = L(null), l = L(!0), u = L(Ic), d = V(() => t.store.visibleSteps.value.indexOf(t.store.current.value) + 1), f = V(() => t.store.visibleSteps.value.slice(Math.max(0, d.value - u.value), d.value));
		function p() {
			let e = c.value;
			e && l.value && (e.scrollTop = e.scrollHeight);
		}
		function m() {
			l.value = !0, u.value = Ic, H(p);
		}
		async function h() {
			let e = c.value;
			if (!e) return;
			if (e.scrollHeight - e.clientHeight - e.scrollTop <= 12) {
				l.value || m();
				return;
			}
			if (l.value && (l.value = !1, r.auto.value && r.toggleAuto(), r.stopSkip()), e.scrollTop > 80 || d.value <= u.value) return;
			let t = e.firstElementChild, n = t.getBoundingClientRect().top;
			u.value += Ic, await H(), t.isConnected && !l.value && (e.scrollTop += t.getBoundingClientRect().top - n);
		}
		let g = new ResizeObserver(p);
		function _() {
			if (g.disconnect(), c.value) {
				g.observe(c.value);
				for (let e of c.value.children) g.observe(e);
				p();
			}
		}
		yn(_), wn(() => g.disconnect()), G(f, _, { flush: "post" }), G(t.store.chatEpoch, m), G(d, (e, t) => {
			e < t ? m() : l.value || (u.value += e - t);
		});
		function v(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		let y = V(() => t.store.current.value && v(t.store.current.value)), b = r.typedParts;
		return (t, n) => (Z(), K("div", Tn({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, F(a).rootAttrs.value, {
			"data-stacked": e.store.nvlStacked.value ? "" : void 0,
			"data-has-art": s.value ? "" : void 0,
			onClick: n[0] ||= (e) => l.value && F(r).advance()
		}), [
			xn(gc, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			xn(ln, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": F(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(a).onEnter,
				onLeave: F(a).onLeave
			}, {
				default: _n(() => [(Z(!0), K(Y, null, B(F(o), ({ actor: t }) => (Z(), K("div", Tn({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": y.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, F(a).seatAttrs(t), {
					"data-igs-tier": F(a).tierOf(t),
					style: F(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (Z(), K("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Ac)) : (Z(), K("span", jc, R(t), 1))], 16, kc))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			J("div", {
				ref_key: "stream",
				ref: c,
				class: "stgal-nvl-stream",
				onScrollPassive: h
			}, [(Z(!0), K(Y, null, B(f.value, (t) => (Z(), K("div", {
				key: t.index,
				"data-side": e.store.nvlSide(t),
				class: I(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [v(t) ? (Z(), K("span", Nc, R(v(t)), 1)) : U("", !0), t.event.kind === "image" ? (Z(), X(ks, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (Z(), X(Bs, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (Z(), X(Xs, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (Z(), X(ic, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Z(), K("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [W(R(F(b)(t)[0]), 1), F(b)(t)[1] ? (Z(), K("span", Fc, R(F(b)(t)[1]), 1)) : U("", !0)], 8, Pc))], 10, Mc))), 128))], 544),
			l.value ? U("", !0) : (Z(), K("button", {
				key: 0,
				type: "button",
				class: "stgal-nvl-return",
				onClick: z(m, ["stop"])
			}, "↓ 返回当前"))
		], 16, Oc));
	}
}), Rc = ["aria-valuemax", "aria-valuenow"], zc = /* @__PURE__ */ q({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = L(null), a = L(-1), o = V(() => a.value >= 0 ? a.value : n.index), s = V(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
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
			class: I(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
			role: "slider",
			"aria-label": "页码进度",
			"aria-valuemin": "1",
			"aria-valuemax": e.total,
			"aria-valuenow": o.value + 1,
			onPointerdown: z(l, ["stop"]),
			onPointermove: u,
			onPointerup: z(d, ["stop"]),
			onPointercancel: d,
			onClick: n[0] ||= z(() => {}, ["stop"])
		}, [
			n[1] ||= J("div", { class: "stgal-scrubber-track" }, null, -1),
			J("div", {
				class: "stgal-scrubber-fill",
				style: Xt({ width: s.value })
			}, null, 4),
			J("div", {
				class: "stgal-scrubber-knob",
				style: Xt({ left: s.value })
			}, null, 4),
			J("div", {
				class: "stgal-scrubber-tip",
				style: Xt({ left: s.value })
			}, R(o.value + 1) + " / " + R(e.total), 5)
		], 42, Rc));
	}
}), Bc = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge",
	"data-stgal-editing"
], Vc = { class: "stgal-log-list" }, Hc = {
	key: 0,
	class: "stgal-log-scene"
}, Uc = [
	"data-read",
	"data-stgal-step",
	"onClick"
], Wc = [
	"data-stgal-av-step",
	"data-stgal-av-key",
	"data-stgal-picked"
], Gc = {
	key: 0,
	class: "stgal-log-cut",
	"aria-hidden": "true"
}, Kc = [
	"data-stgal-kind",
	"onClick",
	"innerHTML"
], qc = { class: "stgal-log-body" }, Jc = ["data-stgal-kind", "onClick"], Yc = ["data-igs-typewriter"], Xc = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Zc = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, Qc = ["disabled"], $c = ["disabled"], el = ["disabled"], tl = 1600, nl = 1.06, rl = /* @__PURE__ */ q({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Cn(fs).ctx, r = n.playback, i = V(() => (Da.value, n.settings.reader)), a = V(() => (Ta.value, n.settings.sprite.symbols)), o = V(() => c(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), s = V(() => _e(t.store.steps.value, t.store.cursor.value, i.value.perTap)), l = (e) => e.step.index >= s.value && e.step.index <= t.store.cursor.value, u = (e) => !!e.speaker && !e.cont && (!e.step.isUser || i.value.userAvatar);
		function d(e) {
			let n = { "--stgal-log-hue": Lt(e.speaker) }, r = t.store.avatarImage(e.speaker, e.mood);
			if (!r.url) return {
				url: null,
				keys: null,
				style: n
			};
			let a = nt(e.speaker, r.outfit, e.mood ? t.store.assets.moodGroup(e.mood) : "", r.own), o = Za(r.url), s = pt(o?.head ?? null, o?.aspect ?? 0, et(i.value.avatarStyle), Ft(ts(i.value), a)?.adjust ?? null), c = {
				...n,
				"--stgal-log-img": `url("${r.url.replace(/"/g, "%22")}")`,
				"--stgal-log-fs": String(s.size),
				"--stgal-log-fx": String(s.x),
				"--stgal-log-fy": String(s.y)
			};
			return o?.head && o.aspect > 0 && Object.assign(c, {
				"--stgal-log-sym-x": String(s.symX),
				"--stgal-log-sym-xl": String(s.symXl),
				"--stgal-log-sym-y": String(s.symY)
			}), {
				url: r.url,
				keys: a,
				style: c
			};
		}
		let f = V(() => new Map(o.value.filter(u).map((e) => [e.step.index, d(e)]))), p = (e) => f.value.get(e.step.index) ?? {
			url: null,
			keys: null,
			style: {}
		};
		function m(e) {
			return !a.value.enabled || i.value.emotion === "off" || !u(e) || !e.mood ? null : Fe(e.mood, a.value.words);
		}
		let h = (e) => e.mood ? Fe(e.mood, a.value.words) ?? void 0 : void 0, g = V(() => o.value.filter((e) => m(e)).map((e) => e.step.index)), _ = L(/* @__PURE__ */ new Set()), v = /* @__PURE__ */ new Map();
		function y(e) {
			clearTimeout(v.get(e));
			let t = new Set(_.value);
			t.delete(e), _.value = t, H(() => requestAnimationFrame(() => {
				_.value = /* @__PURE__ */ new Set([..._.value, e]), v.set(e, setTimeout(() => {
					let t = new Set(_.value);
					t.delete(e), _.value = t, v.delete(e);
				}, tl));
			}));
		}
		function b(e) {
			let t = e.step.index;
			return {
				"is-loop": i.value.emotion === "loop" && g.value.slice(-2).includes(t) && !_.value.has(t),
				"is-once": _.value.has(t)
			};
		}
		G(() => t.store.arrival.value, (e) => {
			if (e?.fresh && !r.skip.value && i.value.emotion !== "off") for (let t of o.value) t.step.index > e.from && t.step.index <= e.index && m(t) && y(t.step.index);
		}, { flush: "post" });
		function x(e, t) {
			!$.value && m(e) && (t.stopPropagation(), y(e.step.index));
		}
		let S = (e) => !!($.value?.pick && p(e).keys?.own === $.value.pick.own), C = /* @__PURE__ */ new Map(), w = null;
		function T(e) {
			let t = e.target?.closest(".stgal-log-av[data-stgal-av-step]"), n = t ? o.value.find((e) => e.step.index === Number(t.dataset.stgalAvStep)) : void 0, r = n ? p(n).keys : null;
			return t && n && r ? {
				row: n,
				keys: r,
				el: t
			} : null;
		}
		function E(e) {
			if (!$.value || e.target.closest(".stgal-log-edit-bar")) return;
			if (w && C.size === 1) {
				e.preventDefault(), C.set(e.pointerId, {
					x: e.clientX,
					y: e.clientY
				}), w.dist = 0;
				return;
			}
			let t = T(e);
			if (t) {
				e.preventDefault(), C.set(e.pointerId, {
					x: e.clientX,
					y: e.clientY
				});
				try {
					e.currentTarget.setPointerCapture(e.pointerId);
				} catch {}
				w = {
					keys: t.keys,
					x: e.clientX,
					y: e.clientY,
					dist: 0,
					unit: t.el.getBoundingClientRect().width || 56
				}, as(t.keys, () => ({}));
			}
		}
		function D(e) {
			if (!w || !$.value || !C.has(e.pointerId)) return;
			C.set(e.pointerId, {
				x: e.clientX,
				y: e.clientY
			});
			let t = w;
			if (C.size === 2) {
				let [e, n] = [...C.values()], r = Math.hypot(e.x - n.x, e.y - n.y);
				t.dist && as(t.keys, (e) => ({ z: e.z * (r / t.dist) })), t.dist = r;
				return;
			}
			let n = (e.clientX - t.x) / t.unit, r = (e.clientY - t.y) / t.unit;
			as(t.keys, (e) => ({
				x: e.x + n,
				y: e.y + r
			})), t.x = e.clientX, t.y = e.clientY;
		}
		function O(e) {
			if (C.delete(e.pointerId), !C.size) {
				w = null;
				return;
			}
			let [t] = [...C.values()];
			w && t && Object.assign(w, {
				x: t.x,
				y: t.y,
				dist: 0
			});
		}
		function k(e) {
			let t = $.value ? T(e) : null;
			t && (e.preventDefault(), as(t.keys, (t) => ({ z: t.z * (e.deltaY < 0 ? nl : 1 / nl) })));
		}
		function A(e) {
			let t = $.value?.pick;
			t && as(t, (t) => ({ z: t.z * e }));
		}
		function ee(e) {
			rs(n.host, n.settings, e);
		}
		wn(() => {
			ee(!1);
			for (let e of v.values()) clearTimeout(e);
		});
		function j() {
			$.value || r.advance();
		}
		function te(e) {
			return r.typedParts(e.step);
		}
		function ne(e, n) {
			$.value ? n.stopPropagation() : l(e) || e.step.index === t.store.cursor.value || (n.stopPropagation(), t.store.go(e.step.index));
		}
		let re = V(() => {
			let e = t.store.current.value;
			return e ? t.store.pagesByFloor.value.get(e.floor) ?? [] : [];
		}), ie = V(() => Math.max(0, re.value.indexOf(t.store.cursor.value)));
		function M(e) {
			let n = re.value[e];
			n !== void 0 && t.store.go(n);
		}
		let ae = L(null);
		return G(() => [t.store.cursor.value, o.value.length], async () => {
			await H();
			let e = ae.value;
			if (!e) return;
			let n = e.querySelector(".stgal-log-row-current"), r = o.value[o.value.length - 1];
			if (!n || r?.step.index === t.store.cursor.value) {
				e.scrollTop = e.scrollHeight;
				return;
			}
			let i = e.getBoundingClientRect(), a = n.getBoundingClientRect();
			e.scrollTop += a.top - i.top - (i.height - a.height) / 2;
		}, {
			immediate: !0,
			flush: "post"
		}), (t, n) => (Z(), K("div", {
			class: "stgal-log",
			"data-stgal-avatar": i.value.avatarStyle,
			"data-stgal-user-side": i.value.userSide,
			"data-stgal-mood-size": i.value.moodSize,
			"data-stgal-edge": i.value.edge,
			"data-stgal-editing": F($) ? "" : void 0,
			onClick: j,
			onPointerdown: E,
			onPointermove: D,
			onPointerup: O,
			onPointercancel: O,
			onWheel: k
		}, [
			xn(gc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[7] ||= J("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			i.value.scrubber && re.value.length > 1 ? (Z(), X(zc, {
				key: 0,
				index: ie.value,
				total: re.value.length,
				onSeek: M
			}, null, 8, ["index", "total"])) : U("", !0),
			J("div", {
				ref_key: "scrollEl",
				ref: ae,
				class: "stgal-log-scroll"
			}, [J("div", Vc, [(Z(!0), K(Y, null, B(o.value, (t) => (Z(), K(Y, { key: t.step.index }, [t.scene ? (Z(), K("div", Hc, R(t.scene), 1)) : U("", !0), J("div", {
				class: I(["stgal-log-row", {
					"stgal-log-row-current": t.step.index === e.store.cursor.value,
					"stgal-log-row-new": l(t),
					"stgal-log-row-cont": t.cont,
					"stgal-log-row-narration": t.step.event.kind === "narration" && !t.speaker,
					"stgal-log-row-thought": t.step.event.kind === "thought",
					"stgal-log-row-user": t.step.isUser,
					"stgal-log-row-noav": !!t.speaker && t.step.isUser && !i.value.userAvatar,
					"stgal-log-row-unread": !e.store.isStepRead(t.step)
				}]),
				"data-read": e.store.isStepRead(t.step) ? "1" : "0",
				"data-stgal-step": t.step.index,
				onClick: (e) => ne(t, e)
			}, [u(t) ? (Z(), K("span", {
				key: 0,
				class: I(["stgal-log-av", { "stgal-log-av-letter": !p(t).url }]),
				style: Xt(p(t).style),
				"data-stgal-av-step": p(t).url ? t.step.index : void 0,
				"data-stgal-av-key": p(t).keys?.own,
				"data-stgal-picked": S(t) ? "" : void 0
			}, [p(t).url ? (Z(), K("span", Gc)) : (Z(), K(Y, { key: 1 }, [W(R(t.speaker.slice(0, 1)), 1)], 64)), m(t) ? (Z(), K("span", {
				key: 2,
				class: I(["stgal-fx-symbol", b(t)]),
				"data-stgal-kind": m(t),
				"aria-hidden": "true",
				onClick: (e) => x(t, e),
				innerHTML: F(Tt)[m(t)]
			}, null, 10, Kc)) : U("", !0)], 14, Wc)) : U("", !0), J("div", qc, [t.speaker && !t.cont ? (Z(), K("span", {
				key: 0,
				class: "stgal-log-name",
				style: Xt({ "--stgal-log-hue": F(Lt)(t.speaker) })
			}, [J("b", null, R(t.speaker), 1), i.value.chip && t.mood ? (Z(), K("span", {
				key: 0,
				class: "stgal-log-chip",
				"data-stgal-kind": h(t),
				onClick: (e) => x(t, e)
			}, R(t.mood), 9, Jc)) : U("", !0)], 4)) : U("", !0), t.step.event.kind === "image" ? (Z(), X(ks, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (Z(), X(Bs, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (Z(), X(Xs, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (Z(), X(ic, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Z(), K("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [W(R(te(t)[0]), 1), te(t)[1] ? (Z(), K("span", Xc, R(te(t)[1]), 1)) : U("", !0)], 8, Yc))])], 10, Uc)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (Z(), K("div", Zc, "生成中…")) : U("", !0)])], 512),
			F($) ? (Z(), K("div", {
				key: 1,
				class: "stgal-log-edit-bar",
				onClick: n[5] ||= z(() => {}, ["stop"])
			}, [
				n[6] ||= J("span", null, "拖动头像取景", -1),
				J("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-out",
					disabled: !F($).pick,
					"aria-label": "缩小",
					onClick: n[0] ||= (e) => A(1 / nl)
				}, "－", 8, Qc),
				J("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-in",
					disabled: !F($).pick,
					"aria-label": "放大",
					onClick: n[1] ||= (e) => A(nl)
				}, "＋", 8, $c),
				J("button", {
					type: "button",
					"data-stgal-av-edit": "reset",
					disabled: !F($).pick,
					title: "去掉选中头像的手调，回到自动取景",
					onClick: n[2] ||= (e) => F(os)()
				}, "重置", 8, el),
				J("button", {
					type: "button",
					"data-stgal-av-edit": "cancel",
					onClick: n[3] ||= (e) => ee(!1)
				}, "取消"),
				J("button", {
					type: "button",
					"data-stgal-av-edit": "save",
					onClick: n[4] ||= (e) => ee(!0)
				}, "保存")
			])) : U("", !0)
		], 40, Bc));
	}
});
// src/ui/playback-panel.ts
function il(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function al() {
	let e = Ba.value, t = qo.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(Xo).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${il("typeSpeed", "打字速度", Aa, e.typeSpeed)}
        ${il("autoSpeed", "自动播放速度", Ma, e.autoSpeed)}
        ${il("skipMode", "跳过", Pa, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function ol(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Va({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
var sl = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function cl(e) {
	let t = e.choices, n = Ae.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`, i = (e, n) => `<option value="${e}" ${t.position === e ? "selected" : ""}>${n}</option>`, a = (e, n) => `<label class="checkbox_label"><input type="checkbox" data-stgal-choice="${e}" ${t[e] ? "checked" : ""}><span>${n}</span></label>`;
	return `
        <b>选项</b>
        ${a("bodyFallback", "没有选项标签和选项表时，识别正文末尾的选项列表")}
        <div class="stgal-settings-row">
            <span>点击选项后</span>
            <select class="text_pole" data-stgal-choice="clickAction">${r("send", "填入输入框并发送")}${r("fill", "只填入输入框（自己改了再发）")}</select>
        </div>
        <div class="stgal-settings-row">
            <span>选项字号</span>
            <select class="text_pole" data-stgal-choice="fontSize">${n}</select>
        </div>
        <div class="stgal-settings-row">
            <span>选项位置</span>
            <select class="text_pole" data-stgal-choice="position">${i("top-left", "左上角")}${i("top-center", "正上方居中")}${i("top-right", "右上角")}</select>
        </div>
        ${a("widthFollowsText", "按钮宽度跟随文字（关：跟随对话框）")}
        ${a("itemButton", "显示「使用物品」按钮（需开启「物品」和「数值、货币与背包」模块，背包空时不出现）")}
        <label class="stgal-settings-row stgal-settings-col">
            <span>常用行动（每行一条，最多 8 条，附在选项后面）</span>
            <textarea class="text_pole" rows="3" data-stgal-choice="quickActions" placeholder="观察四周&#10;离开这里">${sl(t.quickActions.join("\n"))}</textarea>
        </label>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。装了数据库插件且有「选项 / 选项表 / 行动选项 / 检定建议表」时以表为准；检定建议表的骰子命令经骰子系统判定。</small>
    `;
}
function ll(e, t, n) {
	t.choices = ot({
		...t.choices,
		...n
	}), P(e), Ea.value++;
}
function ul(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" || i === "widthFollowsText" || i === "itemButton" ? ll(t, n, { [i]: r.checked }) : i === "clickAction" ? ll(t, n, { clickAction: r.value }) : i === "fontSize" ? ll(t, n, { fontSize: Number(r.value) }) : i === "position" ? ll(t, n, { position: r.value }) : i === "quickActions" && (ll(t, n, { quickActions: He(r.value) }), r.value = n.choices.quickActions.join("\n"));
	});
}
// src/ui/stage-panel.ts
var dl = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function fl(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function pl(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function ml(e, t = !0) {
	let n = rt(e.sprite, e.scene);
	return [...i, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${ct[e]}</option>`).join("");
}
function hl(e) {
	let t = e.transition, n = [["off", "关"], ...bt.map((e) => [e, kt[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join(""), r = Ke.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${ft[e]}</option>`).join(""), i = e.grade, a = We.map((e) => `<option value="${e}" ${i.strength === e ? "selected" : ""}>${Bt[e]}</option>`).join("");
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
            ${pl("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", e.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${pl("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", e.titleCard.onLocation)}
                ${pl("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", e.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${pl("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${pl("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function gl(e, t) {
	return `<input type="range" min="0" max="1" step="0.05" value="${t}" ${e}>`;
}
function _l(e) {
	return Ge.map((t) => `<option value="${t}" ${t === e ? "selected" : ""}>${Nt[t]}</option>`).join("");
}
function vl(e) {
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="sound">
            ${pl("data-stgal-sound=\"enabled\"", "<b>音效</b>（总开关）", e.enabled)}
            <div class="stgal-settings-row"><span>总音量</span>${gl("data-stgal-sound=\"volume\"", e.volume)}</div>
            ${pl("data-stgal-sound=\"fx\"", "演出音效（获得物品、过场标题卡）", e.fx.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${gl("data-stgal-sound=\"fxVolume\"", e.fx.volume)}</div>
            ${pl("data-stgal-sound=\"ui\"", "界面音效（翻页、选项、设置开合，音色跟皮肤）", e.ui.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${gl("data-stgal-sound=\"uiVolume\"", e.ui.volume)}</div>
            ${pl("data-stgal-sound=\"typing\"", "打字音（打字机不是「瞬间」时逐字响）", e.typing.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${gl("data-stgal-sound=\"typingVolume\"", e.typing.volume)}</div>
            <div class="stgal-settings-row stgal-settings-sub"><span>台词音色</span><select class="text_pole" data-stgal-sound="dialogue">${_l(e.typing.dialogue)}</select></div>
            <div class="stgal-settings-row stgal-settings-sub"><span>旁白音色</span><select class="text_pole" data-stgal-sound="narration">${_l(e.typing.narration)}</select></div>
            <small class="stgal-settings-hint">只在演出打开、页面在前台时出声；系统开了「减少动态效果」时不出声。档位「推荐」「全开」打开演出与界面音效，「轻量」「全部关闭」关掉；打字音不跟档位。场景 BGM 的音量在模块里单独设。</small>
        </div>`;
}
function yl(e) {
	let t = e.sprite, n = se.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${ut[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${fl(t.actions.words[e].join("，"))}">
        </div>`).join(""), r = y.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${ee[e]}</span>
            <input type="text" class="text_pole" data-stgal-symbol-words="${e}" value="${fl(t.symbols.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>世界观</span>
            <select class="text_pole" data-stgal-stage="worldview">${_.map((t) => `<option value="${t}" ${e.worldview === t ? "selected" : ""}>${k[t]}</option>`).join("")}</select>
        </div>
        <small class="stgal-settings-hint">故事发生的时代 / 题材：换过场标题卡与物品卡的样子（古代出宣纸竖幅），并告诉模型用这个时代的说法。角色卡或图包清单写了世界观时以它们为准，这里是都没写时用的。</small>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${ml(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${dl.map(([e, n]) => pl(`data-stgal-sprite-motion="${e}"`, n, t.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${pl("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", t.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${n}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="symbols">
            ${pl("data-stgal-sprite=\"symbols\"", "<b>情绪符号</b>（说话人的表情词命中词表就出一枚漫画符号，目前在纵向头像旁）", t.symbols.enabled)}
            <details>
                <summary>词表</summary>
                ${r}
                <small class="stgal-settings-hint">只认表情词本身（精确匹配）；同一个词写在几张表里时排在前面的符号优先。清空一张表就不再出那种符号。</small>
                <button type="button" class="menu_button" data-stgal-symbol-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${pl("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", t.plantFeet)}
        ${hl(e.scene)}
        ${vl(e.sound)}
    `;
}
function bl(e, t, n) {
	n.sprite && (t.sprite = Ee(n.sprite)), n.scene && (t.scene = St(n.scene)), n.sound && (t.sound = Be(n.sound)), n.worldview !== void 0 && (t.worldview = Ct(n.worldview), Hr(e, t)), P(e), Ta.value++;
}
function xl(e, t, n) {
	let r = () => {
		e.innerHTML = yl(n);
	}, i = (e, i = !1) => {
		bl(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = ml(n, !1), t.value = rt(n.sprite, n.scene));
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
					sprite: ie(r, e),
					scene: Pt(a, e),
					sound: it(n.sound, e)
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
		let c = t.dataset.stgalSound;
		if (c) {
			let e = n.sound, r = t.checked, a = Number(t.value);
			switch (c) {
				case "enabled": return i({ sound: {
					...e,
					enabled: r
				} });
				case "volume": return i({ sound: {
					...e,
					volume: a
				} });
				case "fx":
				case "ui":
				case "typing": return i({ sound: {
					...e,
					[c]: {
						...e[c],
						enabled: r
					}
				} });
				case "fxVolume": return i({ sound: {
					...e,
					fx: {
						...e.fx,
						volume: a
					}
				} });
				case "uiVolume": return i({ sound: {
					...e,
					ui: {
						...e.ui,
						volume: a
					}
				} });
				case "typingVolume": return i({ sound: {
					...e,
					typing: {
						...e.typing,
						volume: a
					}
				} });
				case "dialogue":
				case "narration": return i({ sound: {
					...e,
					typing: {
						...e.typing,
						[c]: t.value
					}
				} });
			}
			return;
		}
		let l = t.dataset.stgalSpriteMotion;
		if (l) return i({ sprite: {
			...r,
			motion: {
				...r.motion,
				[l]: t.checked
			}
		} });
		if (t.dataset.stgalSprite === "actions") return i({ sprite: {
			...r,
			actions: {
				...r.actions,
				enabled: t.checked
			}
		} });
		if (t.dataset.stgalSprite === "symbols") return i({ sprite: {
			...r,
			symbols: {
				...r.symbols,
				enabled: t.checked
			}
		} });
		let u = t.dataset.stgalSymbolWords;
		if (u) {
			i({ sprite: {
				...r,
				symbols: {
					...r.symbols,
					words: {
						...r.symbols.words,
						[u]: Ce(t.value)
					}
				}
			} }), t.value = n.sprite.symbols.words[u].join("，");
			return;
		}
		if (t.dataset.stgalSprite === "plantFeet") return i({ sprite: {
			...r,
			plantFeet: t.checked
		} });
		let d = t.dataset.stgalSpriteWords;
		if (d) {
			let e = {
				...r.actions.words,
				[d]: Ce(t.value)
			};
			i({ sprite: {
				...r,
				actions: {
					...r.actions,
					words: e
				}
			} }), t.value = n.sprite.actions.words[d].join("，");
		}
	}), e.addEventListener("click", (t) => {
		let r = t.target, a = n.sprite;
		r.closest("[data-stgal-symbol-words-reset]") ? (i({ sprite: {
			...a,
			symbols: {
				...a.symbols,
				words: O()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"symbols\"] details")?.setAttribute("open", "")) : r.closest("[data-stgal-sprite-words-reset]") && (i({ sprite: {
			...a,
			actions: {
				...a.actions,
				words: ue()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"actions\"] details")?.setAttribute("open", ""));
	});
}
// src/ui/draw-panel.ts
function Sl(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Cl(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Sl(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Sl(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Sl(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Sl(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function wl(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of jn()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Sl(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = zn();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Pn(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Sl(e.version)} 可用 · 白名单 ${Sl(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = zn();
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
			await Ln(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await Nn(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Sl(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = ht({
			...n,
			draw: n.draw
		}).draw, P(t), o();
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
			let r = await Un(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && on(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Sl(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), Nn(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = ht({
			...n,
			cg: n.cg
		}).cg, P(t);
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
var Tl = {
	tolerance: 40,
	feather: !0
};
function El(e, t, n) {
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
function Dl(e, t, n, r = Tl) {
	let [i, a, o] = El(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Ol(e, t = Tl) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Dl(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function kl(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Al(e, t, n, r, i, a, o) {
	let s = h(t, n), c = await In(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: he(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await Ol(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var jl = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Ml = { class: "stgal-studio-head" }, Nl = { class: "stgal-studio-card" }, Pl = { class: "stgal-studio-form" }, Fl = { class: "stgal-studio-row" }, Il = ["value"], Ll = ["value"], Rl = { class: "stgal-studio-row" }, zl = { class: "stgal-studio-row stgal-studio-row-top" }, Bl = { class: "stgal-studio-row" }, Vl = { class: "stgal-studio-row" }, Hl = ["disabled"], Ul = { class: "stgal-studio-row" }, Wl = ["disabled"], Gl = { class: "stgal-studio-moods" }, Kl = ["value"], ql = { class: "stgal-studio-actions" }, Jl = ["disabled"], Yl = ["disabled"], Xl = ["disabled"], Zl = { "data-stgal-studio-mode": "" }, Ql = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, $l = { class: "stgal-studio-grid" }, eu = ["data-stgal-studio-cell", "data-stgal-studio-state"], tu = { class: "stgal-studio-thumb" }, nu = ["src", "alt"], ru = { key: 1 }, iu = {
	key: 2,
	class: "stgal-studio-error"
}, au = { key: 3 }, ou = { class: "stgal-studio-cell-bar" }, su = { key: 0 }, cu = ["onUpdate:modelValue"], lu = ["disabled", "onClick"], uu = "平和", du = /* @__PURE__ */ q({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Ar(n.host)[0] ?? "", a = n.settings.studio, o = L(a.dna[0]?.name ?? ""), s = Yt(structuredClone(a.dna[0] ?? w(""))), c = L([...a.moods]), l = Yt(/* @__PURE__ */ new Map()), u = L(!1), d = L(""), f = L(null), p = L(""), m = null, h = (e) => {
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
			let e = te(s);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...c.value], P(n.host);
		}
		function y() {
			for (let e of l.values()) e.url && URL.revokeObjectURL(e.url);
			l.clear();
		}
		function b(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(s, structuredClone(t ?? w(""))), o.value = t?.name ?? "", y();
		}
		function x() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function S() {
			let e = await Vn(n.settings);
			f.value = e ? e.img2img : null, p.value = e?.label ?? "";
		}
		let C = V(() => f.value === null ? "没有可用的出图通道" : f.value ? `图生图差分（${p.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${p.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function T(e) {
			let t = l.get(uu);
			return t?.state === "done" && t.raw && t.key === kl(e) ? t.raw : null;
		}
		async function E(e, t) {
			let r = h(e);
			r.state = "running", r.error = "";
			try {
				let i = te(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== uu && f.value ? T(i) : null;
				if (e !== uu && f.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await Al(n.settings, i, e, t, o, m?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: kl(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function D(e, t) {
			if (_.value) {
				v(), u.value = !0, d.value = "", m = new AbortController();
				try {
					await S();
					for (let n of e) if (m.signal.aborted || (await E(n, t(n)), n === uu && f.value && h(n).state !== "done")) break;
				} finally {
					u.value = !1, m = null;
				}
			}
		}
		let O = () => D([uu], () => 0);
		function k() {
			let e = te(s), t = c.value.filter((e) => e !== uu && h(e).state !== "done");
			return D(!e || !T(e) || c.value.includes(uu) && h(uu).state !== "done" ? [uu, ...t] : t, () => 0);
		}
		async function A(e) {
			await D([e], () => h(e).attempt + 1), e === uu && f.value && [...l].some(([e, t]) => e !== uu && t.state === "done") && (d.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ee = () => m?.abort();
		async function j() {
			if (!u.value && i && g.value.length) {
				v(), u.value = !0;
				try {
					let e = g.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await $t(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return G(c, () => {
			a.moods = [...c.value], P(n.host);
		}), yn(() => void S()), wn(() => {
			m?.abort(), y();
		}), (t, n) => (Z(), K("div", jl, [
			J("header", Ml, [
				n[15] ||= J("b", null, "立绘工坊", -1),
				J("span", Nl, "写入角色卡：" + R(F(i) || "（未打开角色聊天）"), 1),
				J("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			J("section", Pl, [
				J("div", Fl, [n[17] ||= J("label", null, "已存角色", -1), J("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => b(e.target.value)
				}, [n[16] ||= J("option", { value: "" }, "（新角色）", -1), (Z(!0), K(Y, null, B(F(a).dna, (e) => (Z(), K("option", {
					key: e.name,
					value: e.name
				}, R(e.name), 9, Ll))), 128))], 40, Il)]),
				J("div", Rl, [n[18] ||= J("label", null, "角色名", -1), vn(J("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[cn, s.name]])]),
				J("div", zl, [n[19] ||= J("label", null, "外观标签", -1), vn(J("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[cn, s.appearance]])]),
				J("div", Bl, [n[20] ||= J("label", null, "负面词", -1), vn(J("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[cn, s.negativePrompt]])]),
				J("div", Vl, [
					n[21] ||= J("label", null, "尺寸", -1),
					vn(J("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						cn,
						s.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= J("span", null, "×", -1),
					vn(J("input", {
						"onUpdate:modelValue": n[6] ||= (e) => s.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						cn,
						s.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= J("label", null, "种子", -1),
					vn(J("input", {
						"onUpdate:modelValue": n[7] ||= (e) => s.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						cn,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					J("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: x
					}, "🎲", 8, Hl)
				]),
				J("div", Ul, [
					J("label", null, [vn(J("input", {
						"onUpdate:modelValue": n[8] ||= (e) => F(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => F(P)(e.host)
					}, null, 544), [[fn, F(a).cutout]]), n[24] ||= W(" 抠除纯色背景", -1)]),
					n[25] ||= J("label", null, "容差", -1),
					vn(J("input", {
						"onUpdate:modelValue": n[10] ||= (e) => F(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => F(P)(e.host)
					}, null, 544), [[
						cn,
						F(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= J("label", null, "差分强度", -1),
					vn(J("input", {
						"onUpdate:modelValue": n[12] ||= (e) => F(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: f.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => F(P)(e.host)
					}, null, 40, Wl), [[
						cn,
						F(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				J("div", Gl, [(Z(!0), K(Y, null, B(F(le), (e) => (Z(), K("label", { key: e }, [vn(J("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Kl), [[fn, c.value]]), W(" " + R(e), 1)]))), 128))]),
				J("div", ql, [
					J("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "base",
						onClick: O
					}, "试画底图（平和）", 8, Jl),
					J("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "all",
						onClick: k
					}, "批量生成所选表情", 8, Yl),
					u.value ? (Z(), K("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ee
					}, "停止")) : U("", !0),
					J("button", {
						type: "button",
						disabled: u.value || !F(i) || !g.value.length,
						"data-stgal-studio-action": "commit",
						onClick: j
					}, " 写入图包（" + R(g.value.length) + "） ", 9, Xl)
				]),
				J("small", Zl, R(C.value), 1),
				d.value ? (Z(), K("div", Ql, R(d.value), 1)) : U("", !0)
			]),
			J("section", $l, [(Z(!0), K(Y, null, B(c.value, (e) => (Z(), K("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": h(e).state
			}, [J("div", tu, [h(e).url ? (Z(), K("img", {
				key: 0,
				src: h(e).url,
				alt: e
			}, null, 8, nu)) : h(e).state === "running" ? (Z(), K("span", ru, "出图中…")) : h(e).state === "error" ? (Z(), K("span", iu, R(h(e).error), 1)) : (Z(), K("span", au, "未生成"))]), J("div", ou, [
				J("b", null, R(e), 1),
				h(e).state === "done" ? (Z(), K("label", su, [vn(J("input", {
					"onUpdate:modelValue": (t) => h(e).keep = t,
					type: "checkbox"
				}, null, 8, cu), [[fn, h(e).keep]]), n[27] ||= W(" 保留", -1)])) : U("", !0),
				J("button", {
					type: "button",
					disabled: !_.value,
					title: "换种子重画这一张",
					onClick: (t) => A(e)
				}, "↻", 8, lu)
			])], 8, eu))), 128))])
		]));
	}
}), fu = "data-stgal-select-native", pu = "(max-width: 640px)", mu = 0, hu = /* @__PURE__ */ new WeakMap(), gu = /* @__PURE__ */ new WeakSet();
function _u(e, t, n, r) {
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
var vu = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function yu(e) {
	if (hu.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${vu}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, Cu?.entry.select === e && Cu.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	hu.set(e, o), e.setAttribute(fu, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), _u(e, HTMLSelectElement.prototype, "value", a), _u(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) gu.has(t) || (gu.add(t), _u(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => Cu?.entry === o ? Du() : Tu(o)), n.addEventListener("keydown", (e) => ju(e, o)), a();
}
function bu(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function xu(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function Su(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!xu(e)) {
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
var Cu = null;
function wu(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function Tu(e) {
	Du();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(pu).matches, i = `stgal-select-${++mu}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(Su(n))) a.style.setProperty(e, t);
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
	Cu = l, l.render();
	let u = bu(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), Eu(a, n, r), ku(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && Ou(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && Du();
	}, f = (e) => {
		a.contains(e.target) || Du();
	}, p = () => Du();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => Du()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function Eu(e, t, n) {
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
function Du() {
	let e = Cu;
	Cu = null, e?.cleanup();
}
function Ou(e, t) {
	let { select: n, button: r } = e;
	Du(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function ku(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Au(e, t) {
	e.active = t, e.render(), ku(e.list);
}
function ju(e, t) {
	if (e.key === "Tab") {
		Du();
		return;
	}
	let n = Cu?.entry === t ? Cu : null, r = wu(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), Tu(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Au(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Au(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Au(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Au(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), Ou(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), Du();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Au(n, o);
	}
}
var Mu = /* @__PURE__ */ new WeakSet();
function Nu(e) {
	if (Mu.has(e)) return;
	Mu.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	_u(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function Pu(e) {
	e instanceof HTMLSelectElement ? yu(e) : e instanceof HTMLInputElement && e.type === "range" && Nu(e), e.querySelectorAll?.("select").forEach((e) => yu(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => Nu(e));
}
function Fu(e) {
	Pu(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && Pu(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || hu.get(e)?.button.remove();
		});
		Cu && !Cu.entry.select.isConnected && Du();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), Cu && e.contains(Cu.entry.button) && Du();
	};
}
// src/ui/studio-root.ts
var Iu = "stgal-studio-root", Lu = null, Ru = null;
function zu(e, t) {
	if (Lu) return;
	let n = document.createElement("div");
	n.id = Iu, n.className = "stgal-studio-overlay", hn().appendChild(n), Lu = sn(du, {
		host: e,
		settings: t,
		onClose: Bu
	}), Lu.mount(n), Ru = Fu(n);
}
function Bu() {
	Ru?.(), Ru = null, Lu?.unmount(), Lu = null, document.getElementById(Iu)?.remove();
}
// src/ui/settings/sections.ts
function Vu(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Hu(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Uu(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Wu(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${Vu(t)}</option>`).join("")}</select>`;
}
var Gu = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function Ku(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${Wu("data-stgal", "layout", Gu, e)}
        </div>
    `;
}
function qu(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function Ju(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = Ue.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${Wu("data-stgal-reader", "window", m, t.window)}
        </div>
        <small class="stgal-settings-hint">浮窗：拖顶栏移动、拖四角改大小，位置大小记在本机。网页全屏：盖住整个酒馆页面。停靠：铺到酒馆输入框上方，可以边看边打字。楼层内嵌：替换最新一楼的正文、跟着聊天滚动，编辑这楼时暂时退回正文。工具栏的「全屏」按钮（Shift+回车）在哪种窗口里都能用。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${Wu("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${Wu("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${Wu("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${Wu("data-stgal-reader", "avatarStyle", Xu("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${Wu("data-stgal-reader", "edge", Xu("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${Wu("data-stgal-reader", "userSide", Xu("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${Wu("data-stgal-reader", "moodSize", Xu("moodSize"), t.moodSize)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向情绪符号</span>
            ${Wu("data-stgal-reader", "emotion", Xu("emotion"), t.emotion)}
        </div>
        <small class="stgal-settings-hint">头像右上角的漫画符号（青筋、汗滴、爱心……），点符号或情绪胶囊重播。要「演出」分区的「情绪符号」开着，词表也在那里。头像取景用工具栏「调整立绘」手调。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="scrubber" ${t.scrubber ? "checked" : ""}><span>纵向页码进度条（顶部一条，拖到本楼哪页就跳到哪页）</span></label>
        <small class="stgal-settings-hint">头像描边与底色、情绪胶囊的样子跟着皮肤。出字方式与速度在「播放」分区的打字机里调。</small>
    `;
}
var Yu = {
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
	emotion: {
		once: "播一遍",
		loop: "循环（最新两枚）",
		off: "关闭"
	},
	edge: {
		flush: "贴边",
		normal: "标准",
		wide: "宽松"
	}
};
function Xu(e) {
	let t = Yu[e];
	return Vt[e].map((e) => [e, t[e]]);
}
var Zu = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function Qu(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : Zu.has(r) ? Number(e.value) : e.value;
			n.reader = ht({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, P(t), Da.value++;
		});
	});
}
var $u = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, ed = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, td = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function nd(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? Vu(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function rd(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${Wu("data-stgal-tb", "plate", pe.map((e) => [e, $u[e]]), t.plate)}
        </div>
        ${nd("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${Wu("data-stgal-tb", "split", n.map((e) => [e, ed[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${nd("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${Wu("data-stgal-tb", "dialogBarAlign", Me.map((e) => [e, td[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function id(e, t, n) {
	let r = (e) => {
		n.toolbar = at({
			...n.toolbar,
			...e
		}), P(t), wa.value++, i();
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
			let t = gt();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = rd(n);
		}
	});
}
function ad(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function od(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), P(t), Hr(t, n);
	});
}
function sd() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n        <hr>\n        <b>默认背景</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"default-bg\"></button>\n        </div>\n        <small data-stgal=\"default-bg-hint\"></small>\n    ";
}
function cd(e, t) {
	e.querySelector("[data-stgal=\"default-bg\"]").textContent = t ? "移除默认背景" : "加入默认背景", e.querySelector("[data-stgal=\"default-bg-hint\"]").textContent = t ? `已加入内置的 ${Er.length} 个场景（现代 ${Er.filter((e) => !e.ancient).length}、古风 ${Er.filter((e) => e.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。` : "内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。";
}
async function ld(e) {
	let t = hr(new Uint8Array(await e.arrayBuffer()));
	return await nn(t), t.characterName;
}
function ud(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await tn();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Vu(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Hu(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Vu(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${Vu(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => zu(t, n)), cd(e, n.defaultBackgrounds), r("default-bg").addEventListener("click", () => {
		n.defaultBackgrounds = !n.defaultBackgrounds, P(t), Ta.value++, cd(e, n.defaultBackgrounds), Hr(t, n), Uu("success", n.defaultBackgrounds ? "已加入默认背景。" : "已移除默认背景。");
	});
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				Uu("success", `已导入角色卡「${await ld(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Uu("error", `导入失败：${e.message}`);
			}
			await a(), Hr(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await an(i), await a(), Hr(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function dd() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function fd(e, t, n) {
	Object.assign(t, ht(n)), P(e), A(t.theme), or(t), Ta.value++, Hr(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function pd(e, t, n, r) {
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
			fd(t, n, i.settings), Uu("success", "设置已导入。"), r();
		} catch (e) {
			Uu("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var md = ["data-tab"], hd = { class: "stgal-ix-bar" }, gd = { class: "stgal-set-main" }, _d = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, vd = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], yd = ["data-stgal-set-body"], bd = 640, xd = /* @__PURE__ */ q({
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
		], a = L(null), o = L(null), s = L(typeof window < "u" && window.innerWidth <= bd), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="theme">${hs(a)}</div>${Ku(s.chosenLayout.value)}<div data-stgal="reader">${Ju(a)}</div>`, _s(u(t, "theme"), r, a), qu(t, (e) => s.setLayout(e)), Qu(u(t, "reader"), r, a);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${al()}</div><hr><div data-stgal="choices">${cl(a)}</div>`, ol(u(t, "playback")), ul(u(t, "choices"), r, a);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${yl(a)}</div>`, xl(u(t, "stage"), r, a);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${rd(a)}</div>`, id(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${Cl(a)}</div>`, wl(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${sd()}</div>`, l = ud(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), qt();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${ad(a)}</div><hr><div data-stgal="data">${dd()}</div>`, od(t, r, a), pd(t, r, a, () => {
					wa.value++, d("data");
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
		return G(() => Q.value.tab, (e) => void H(() => d(e))), yn(() => {
			if (Ao("open"), d(Q.value.tab), H(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= bd);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), wn(() => {
			Ao("close"), l?.(), c?.disconnect();
		}), (e, t) => (Z(), K("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= z((e) => r("close"), ["self"]), t[2] ||= z(() => {}, ["stop"])]
		}, [J("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: I(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": F(Q).tab
		}, [J("header", hd, [t[3] ||= J("b", { class: "stgal-ix-title" }, "设置", -1), J("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), J("div", gd, [J("nav", _d, [(Z(!0), K(Y, null, B(F(Ca), ([e, t]) => (Z(), K("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": F(Q).tab === e,
			onClick: (t) => f(e)
		}, R(t), 9, vd))), 128))]), J("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": F(Q).tab
		}, null, 8, yd)])], 10, md)]));
	}
}), Sd = { class: "stgal-resume-label" }, Cd = 8e3, wd = /* @__PURE__ */ q({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = V(() => t.store.resumeOffer.value), r = L(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = V(() => t.store.indexTab.value ? null : n.value);
		return G(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), Cd), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), wn(a), (t, n) => (Z(), X(pn, { name: "stgal-resume" }, {
			default: _n(() => [s.value ? (Z(), K("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= z(() => {}, ["stop"])
			}, [
				J("span", Sd, [
					n[3] ||= W("上次读到", -1),
					J("b", null, "第 " + R(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (Z(), K(Y, { key: 0 }, [W(" · 第 " + R(s.value.page + 1) + " 页", 1)], 64)) : U("", !0)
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
}), Td = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, Ed = /* @__PURE__ */ q({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = L(""), i = null;
		return G(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), wn(() => {
			i && clearTimeout(i);
		}), (e, t) => (Z(), X(pn, { name: "stgal-notice" }, {
			default: _n(() => [r.value ? (Z(), K("div", Td, R(r.value), 1)) : U("", !0)]),
			_: 1
		}));
	}
}), Dd = ["data-stage"], Od = { class: "stgal-rewind-text" }, kd = { class: "stgal-rewind-actions" }, Ad = ["disabled"], jd = ["disabled"], Md = /* @__PURE__ */ q({
	__name: "RewindConfirm",
	props: {
		store: {},
		target: {}
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = L("confirm"), a = L("");
		async function o(e = !1) {
			let t = await n.store.rewind(n.target, e);
			t.ok ? r("done") : t.reason === "swipe-changed" && !e ? i.value = "swipe" : (a.value = t.text, i.value = "failed");
		}
		return (t, n) => (Z(), K("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [J("p", Od, R(i.value === "confirm" ? F(Ti) : i.value === "swipe" ? F(Ei) : a.value), 1), J("div", kd, [i.value === "failed" ? U("", !0) : (Z(), K("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, R(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, Ad)), J("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, R(i.value === "failed" ? "知道了" : "取消"), 9, jd)])], 8, Dd));
	}
}), Nd = ["data-drawer"], Pd = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, Fd = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, Id = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, Ld = ["disabled"], Rd = ["disabled"], zd = ["disabled", "title"], Bd = ["disabled"], Vd = { class: "stgal-floors-tools" }, Hd = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Ud = ["value"], Wd = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, Gd = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Kd = { class: "stgal-floors-chapter-name" }, qd = { "aria-hidden": "true" }, Jd = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], Yd = { class: "stgal-floors-no" }, Xd = { class: "stgal-floors-copy" }, Zd = { class: "stgal-floors-who" }, Qd = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, $d = {
	key: 1,
	class: "stgal-floors-mark"
}, ef = { class: "stgal-floors-text" }, tf = ["aria-label"], nf = {
	key: 2,
	class: "stgal-floors-empty"
}, rf = ["data-stgal-recall-floor"], af = { class: "stgal-floors-head" }, of = ["aria-expanded"], sf = { class: "stgal-floors-meta" }, cf = { key: 0 }, lf = { key: 1 }, uf = ["aria-expanded"], df = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], ff = {
	key: 0,
	class: "stgal-recall-name"
}, pf = { class: "stgal-recall-text" }, mf = {
	key: 2,
	class: "stgal-floors-empty"
}, hf = { class: "stgal-floors-nav" }, gf = ["disabled"], _f = ["disabled"], vf = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, yf = 28, bf = /* @__PURE__ */ q({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = Hi(Date.now()), i = L(Ri());
		G(i, (e) => zi(e));
		let a = L(/* @__PURE__ */ new Set()), o = V(() => n.indexFloors.value), s = V(() => new Map(o.value.map((e) => [e.floor, e]))), c = V(() => Ki(o.value, i.value, a.value, r)), l = V(() => qi(c.value)), u = V(() => n.position.value?.floor ?? -1), d = V(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = L(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = L(""), m = V(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = V(() => {
			let e = [], t = d.value;
			e.push(t >= 0 ? `上次 第 ${t} 楼` : "还没有阅读记录"), n.readVersion.value;
			let r = n.progress.far();
			r && e.push(`最远 第 ${r.floor} 楼`);
			let i = o.value[o.value.length - 1];
			return i && e.push(`最新 第 ${i.floor} 楼`), e.join(" · ");
		}), g = L(null), _ = L(0), v = L(400), y = 0;
		function b() {
			y ||= requestAnimationFrame(() => {
				y = 0, _.value = g.value?.scrollTop ?? 0;
			});
		}
		let x = V(() => Ji(l.value.offsets, l.value.total, _.value, v.value)), S = V(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		yn(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), H(() => w(f.value));
		}), wn(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = Yi(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - Bi.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		G(i, () => void H(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = L(t.narrow);
		G(() => t.narrow, (e) => {
			E.value = e;
		});
		function D(e) {
			E.value = e, e && H(() => w(f.value));
		}
		let O = null;
		function k(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			O = E.value || n.clientX - r <= yf ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function A(e) {
			if (!O) return;
			let t = e.changedTouches[0], n = O;
			if (O = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !E.value ? D(!0) : r < 0 && E.value && D(!1));
		}
		function ee(e) {
			f.value = e, p.value = "", t.narrow && (E.value = !1);
		}
		let j = L(!1);
		G(f, () => {
			j.value = !1;
		});
		let te = L("");
		function ne() {
			let e = String(te.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = Qi(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = Xi(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, H(() => w(s.floor));
		}
		let re = V(() => n.farUnreadFloor.value), ie = V(() => d.value >= 0), M = V(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ae = V(() => n.position.value?.floor === f.value ? n.position.value.page : -1), oe = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function se(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function ce(e) {
			let t = M.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, H(() => w(n.floor)));
		}
		let le = L(null);
		return G(f, () => void H(() => {
			let e = le.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (Z(), K("div", {
			class: I(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: k,
			onTouchendPassive: A
		}, [
			J("aside", Pd, [
				J("p", Fd, R(h.value), 1),
				J("div", Id, [
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !ie.value,
						onClick: _[0] ||= (e) => F(n).indexJump("resume")
					}, "续读", 8, Ld),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => F(n).indexJump("first")
					}, "第一楼", 8, Rd),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: re.value == null,
						title: re.value == null ? "没有未读的楼" : `第 ${re.value} 楼`,
						onClick: _[2] ||= (e) => F(n).indexJump("unread")
					}, "最远未读", 8, zd),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => F(n).indexJump("latest")
					}, "最新", 8, Bd)
				]),
				J("div", Vd, [J("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: z(ne, ["prevent"])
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
				}), J("path", { d: "m20 20-3.5-3.5" })], -1), vn(J("input", {
					"onUpdate:modelValue": _[4] ||= (e) => te.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[cn, te.value]])], 32), J("label", Hd, [_[15] ||= J("span", { class: "stgal-sr" }, "楼层分组", -1), vn(J("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(Z(!0), K(Y, null, B(F(Fi), ([e, t]) => (Z(), K("option", {
					key: e,
					value: e
				}, R(t), 9, Ud))), 128))], 512), [[mn, i.value]])])]),
				p.value ? (Z(), K("p", Wd, R(p.value), 1)) : U("", !0),
				c.value.length ? (Z(), K("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [J("div", {
					class: "stgal-floors-inner",
					style: Xt({ height: `${l.value.total}px` })
				}, [(Z(!0), K(Y, null, B(S.value, (e) => (Z(), K(Y, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (Z(), K("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: Xt({
						top: `${e.top}px`,
						height: `${F(Bi).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					J("span", Kd, R(e.row.name), 1),
					J("small", null, R(e.row.count) + " 楼", 1),
					J("i", qd, R(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, Gd)) : (Z(), K("button", {
					key: 1,
					type: "button",
					class: I(["stgal-floors-row stgal-floors-floor", [`is-${F(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: Xt({
						top: `${e.top}px`,
						height: `${F(Bi).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": F(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => ee(e.row.floor)
				}, [
					J("span", Yd, R(e.row.floor), 1),
					J("span", Xd, [J("span", Zd, [J("b", null, R(F(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (Z(), K("small", Qd, "当前")) : e.row.floor === d.value ? (Z(), K("small", $d, "书签")) : U("", !0)]), J("span", ef, R(F(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					F(n).floorState(e.row.floor) === "read" ? U("", !0) : (Z(), K("i", {
						key: 0,
						class: I(["stgal-floors-dot", `is-${F(n).floorState(e.row.floor)}`]),
						"aria-label": oe[F(n).floorState(e.row.floor)]
					}, null, 10, tf))
				], 14, Jd))], 64))), 128))], 4)], 544)) : (Z(), K("p", nf, "没有可读的楼层"))
			]),
			e.narrow ? (Z(), K("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => D(!1)
			})) : U("", !0),
			M.value ? (Z(), K("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": M.value.floor
			}, [
				J("header", af, [
					e.narrow ? (Z(), K("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": E.value,
						onClick: _[7] ||= (e) => D(!E.value)
					}, [..._[16] ||= [J("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [J("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), W("楼层 ", -1)]], 8, of)) : U("", !0),
					J("p", sf, [
						J("span", null, "第 " + R(M.value.floor) + " 楼", 1),
						M.value.place ? (Z(), K("span", cf, R(M.value.place), 1)) : U("", !0),
						M.value.day ? (Z(), K("span", lf, R(F(Wi)(M.value.day, F(r))), 1)) : U("", !0),
						J("span", { class: I(`is-${M.value.state}`) }, R(oe[M.value.state]), 3)
					]),
					J("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => F(n).jumpTo(F(n).floorStart(M.value.floor))
					}, "阅读"),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": j.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => j.value = !j.value
					}, "重来", 8, uf)
				]),
				j.value ? (Z(), X(Md, {
					key: 0,
					store: F(n),
					target: F(n).floorRewindTarget(M.value.floor),
					onDone: _[10] ||= (e) => j.value = !1
				}, null, 8, ["store", "target"])) : U("", !0),
				M.value.lines.length ? (Z(), K("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: le,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(Z(!0), K(Y, null, B(M.value.lines, (e) => (Z(), K("li", { key: e.index }, [J("button", {
					type: "button",
					class: I(["stgal-recall-line", {
						"is-unread": !se(M.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ae.value ? "true" : void 0,
					onClick: (t) => F(n).jumpTo(e.index)
				}, [e.label ? (Z(), K("b", ff, R(e.label), 1)) : U("", !0), J("span", pf, R(e.text), 1)], 10, df)]))), 128))], 512)) : (Z(), K("p", mf, "这楼没有可读的文字")),
				J("footer", hf, [
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: M.value.pos <= 0,
						onClick: _[11] ||= (e) => ce(-1)
					}, "← 上一楼", 8, gf),
					J("span", null, R(M.value.pos + 1) + " / " + R(o.value.length), 1),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: M.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => ce(1)
					}, "下一楼 →", 8, _f)
				])
			], 8, rf)) : (Z(), K("div", vf, [
				e.narrow ? (Z(), K("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => D(!0)
				}, "楼层")) : U("", !0),
				_[17] ||= J("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				J("h3", null, R(m.value) + " / " + R(o.value.length) + " 楼", 1),
				_[18] ||= J("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, Nd));
	}
}), xf = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, Sf = { class: "stgal-saves-side" }, Cf = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, wf = ["disabled"], Tf = ["disabled", "title"], Ef = { "data-stgal-save-count": "" }, Df = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, Of = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], kf = ["src"], Af = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, jf = { class: "stgal-saves-copy" }, Mf = {
	key: 0,
	class: "stgal-saves-tag"
}, Nf = {
	key: 1,
	class: "stgal-saves-empty"
}, Pf = ["data-stgal-detail"], Ff = { class: "stgal-saves-hero" }, If = ["src"], Lf = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, Rf = { class: "stgal-saves-meta" }, zf = { key: 0 }, Bf = {
	key: 1,
	class: "stgal-saves-title"
}, Vf = {
	key: 2,
	class: "stgal-saves-head"
}, Hf = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Uf = {
	key: 5,
	class: "stgal-saves-actions"
}, Wf = ["disabled"], Gf = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, Kf = /* @__PURE__ */ q({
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
		}), r = V(() => t.store.saveSlots.value.length), i = V(() => r.value >= 10), a = V(() => !!t.store.position.value), o = L(""), s = V(() => n.value.find((e) => e.key === o.value) ?? null);
		G(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = L(""), l = L(!1), u = L(""), d = L(null);
		G(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : Lo(e);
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
			t.store.quickSave() && (o.value = si);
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
			l.value &&= (t.store.renameSlot(e.key, u.value === Lo(e) ? "" : u.value), !1);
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
		return (t, p) => (Z(), K("div", xf, [J("aside", Sf, [J("div", Cf, [J("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, wf), J("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= W(" 存到新档位", -1), J("small", Ef, R(r.value) + "/" + R(F(10)), 1)], 8, Tf)]), n.value.length ? (Z(), K("ol", Df, [(Z(!0), K(Y, null, B(n.value, (t) => (Z(), K("li", { key: t.key }, [J("button", {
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
		}, null, 8, kf)) : (Z(), K("span", Af)), J("span", jf, [J("strong", null, [t.isQuick ? (Z(), K("i", Mf, "快速")) : U("", !0), W(R(f(t)), 1)]), J("small", null, R(F(Lo)(t)) + " · " + R(m(t.at)), 1)])], 8, Of)]))), 128))])) : (Z(), K("p", Nf, "还没有存档"))]), s.value ? (Z(), K("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			J("div", Ff, [e.store.thumbUrl(s.value.thumb) ? (Z(), K("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, If)) : (Z(), K("span", Lf))]),
			J("p", Rf, [
				J("span", null, R(F(Lo)(s.value)), 1),
				s.value.place ? (Z(), K("span", zf, R(s.value.place), 1)) : U("", !0),
				J("span", null, R(m(s.value.at)), 1)
			]),
			l.value ? vn((Z(), K("input", {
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
			}, null, 544)), [[cn, u.value]]) : (Z(), K("h3", Bf, R(f(s.value)), 1)),
			s.value.head ? (Z(), K("p", Vf, R(s.value.head), 1)) : U("", !0),
			c.value === "rewind" ? (Z(), X(Md, {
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
			}, null, 8, ["store", "target"])) : c.value ? (Z(), K("div", Hf, [
				J("span", null, R(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				J("button", {
					type: "button",
					class: I(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, R(c.value === "delete" ? "删除" : "覆盖"), 3),
				J("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (Z(), K("div", Uf, [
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
				}, "覆盖", 8, Wf),
				J("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, Pf)) : (Z(), K("div", Gf, [p[12] ||= J("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), J("p", null, R(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), qf = ["data-tab"], Jf = { class: "stgal-ix-bar" }, Yf = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, Xf = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Zf = 640, Qf = /* @__PURE__ */ q({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = L(null), n = L(typeof window < "u" && window.innerWidth <= Zf), r = null;
		yn(() => {
			if (H(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Zf);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), wn(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (Z(), K("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= z((t) => e.store.closeIndex(), ["self"]), a[2] ||= z(() => {}, ["stop"])]
		}, [J("section", {
			ref_key: "el",
			ref: t,
			class: I(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [J("header", Jf, [
			a[3] ||= J("b", { class: "stgal-ix-title" }, "目录", -1),
			J("div", Yf, [(Z(), K(Y, null, B(i, ([t, n]) => J("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, R(n), 9, Xf)), 64))]),
			J("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (Z(), X(bf, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (Z(), X(Kf, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, qf));
	}
}), $f = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], ep = {
	key: 0,
	class: "stgal-title-main"
}, tp = {
	key: 1,
	class: "stgal-title-sub"
}, np = /* @__PURE__ */ q({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = V(() => t.title.card.value), r = V(() => N(v.value).tone);
		return (t, i) => n.value ? (Z(), K("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": n.value.ancient ? void 0 : r.value,
			"data-stgal-ancient": n.value.ancient || void 0,
			"data-igs-seal": n.value.seal,
			style: Xt({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= z((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (Z(), K("div", ep, R(n.value.main), 1)) : U("", !0), n.value.sub ? (Z(), K("div", tp, R(n.value.sub), 1)) : U("", !0)], 12, $f)) : U("", !0);
	}
}), rp = [
	"data-stgal-choice-source",
	"data-igs-pos",
	"data-igs-width",
	"data-igs-panel"
], ip = [
	"data-stgal-choice",
	"data-stgal-choice-dice",
	"onClick"
], ap = {
	key: 0,
	class: "igs-option-row",
	"data-stgal-choice-quick": ""
}, op = ["data-stgal-choice", "onClick"], sp = ["data-stgal-choice"], cp = {
	key: 1,
	class: "igs-option-panel igs-option-items",
	"data-stgal-item-pick": ""
}, lp = { class: "igs-option-grid" }, up = ["data-stgal-item", "onClick"], dp = ["src"], fp = { class: "igs-option-item-name" }, pp = {
	key: 1,
	class: "igs-option-item-desc"
}, mp = { class: "igs-option-row" }, hp = {
	key: 2,
	class: "igs-option-panel igs-option-actions",
	"data-stgal-item-actions": ""
}, gp = { class: "igs-option-panel-title" }, _p = {
	key: 0,
	class: "igs-option-panel-desc"
}, vp = { class: "igs-option-row" }, yp = ["data-stgal-give", "onClick"], bp = /* @__PURE__ */ q({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = V(() => t.store.choices.value), r = V(() => t.store.itemPanel.value), i = V(() => (Ea.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), a = V(() => (Ea.value, t.settings.choices.position)), o = V(() => (Ea.value, t.settings.choices.widthFollowsText ? "text" : "dialog")), s = V(() => n.value?.options.length ?? 0), c = V(() => s.value + (n.value?.quick.length ?? 0)), l = V(() => r.value?.item ? n.value?.items.find((e) => e.name === r.value.item) ?? null : null), u = (e) => (Yn.value, Xn.value?.url(e) ?? null), d = L(null);
		G(() => t.store.choiceFocus.value, async (e) => {
			if (e < 0) return;
			await H();
			let t = d.value?.querySelector(`[data-stgal-choice="${e}"]`);
			t?.focus({ preventScroll: !1 }), t?.scrollIntoView({ block: "nearest" });
		});
		let f = (e) => e < 9 ? {
			"aria-keyshortcuts": String(e + 1),
			title: `按 ${e + 1} 选择`
		} : {};
		function p(e) {
			e.target?.matches?.("button") && Ao("hover");
		}
		return (t, m) => n.value ? (Z(), K("div", {
			key: 0,
			ref_key: "listEl",
			ref: d,
			class: "igs-option-bubbles",
			role: "group",
			"aria-label": "选项",
			"data-stgal-choice-source": n.value.source ?? "none",
			"data-igs-pos": a.value,
			"data-igs-width": o.value,
			"data-igs-panel": r.value ? "item" : void 0,
			style: Xt(i.value),
			onClick: m[6] ||= z(() => {}, ["stop"]),
			onPointerenterCapture: p
		}, [r.value ? l.value ? (Z(), K("div", hp, [
			J("div", gp, "【" + R(l.value.name) + "】", 1),
			l.value.note ? (Z(), K("div", _p, R(l.value.note), 1)) : U("", !0),
			J("div", vp, [
				J("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "use",
					onClick: m[2] ||= (t) => e.store.itemAction("use")
				}, "使用"),
				(Z(!0), K(Y, null, B(e.store.giveTo.value, (t) => (Z(), K("button", {
					key: t,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					"data-stgal-give": t,
					onClick: (n) => e.store.itemAction("give", t)
				}, "交给" + R(t), 9, yp))), 128)),
				e.store.giveTo.value.length ? U("", !0) : (Z(), K("button", {
					key: 0,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					title: "只填入输入框，补上要交给的人再发送",
					onClick: m[3] ||= (t) => e.store.itemAction("give")
				}, "交给…")),
				J("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "inspect",
					onClick: m[4] ||= (t) => e.store.itemAction("inspect")
				}, "查看"),
				J("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-back": "",
					onClick: m[5] ||= (t) => e.store.openItem(null)
				}, "返回")
			])
		])) : (Z(), K("div", cp, [J("div", lp, [(Z(!0), K(Y, null, B(n.value.items, (t) => (Z(), K("button", {
			key: t.name,
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-item",
			"data-stgal-item": t.name,
			onClick: (n) => e.store.openItem(t.name)
		}, [
			u(t.name) ? (Z(), K("img", {
				key: 0,
				class: "igs-option-item-img",
				src: u(t.name),
				alt: "",
				draggable: "false"
			}, null, 8, dp)) : U("", !0),
			J("span", fp, [W(R(t.name), 1), t.held > 1 ? (Z(), K(Y, { key: 0 }, [W(" ×" + R(t.held), 1)], 64)) : U("", !0)]),
			t.note ? (Z(), K("span", pp, R(t.note), 1)) : U("", !0)
		], 8, up))), 128))]), J("div", mp, [J("button", {
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-mini",
			"data-stgal-item-back": "",
			onClick: m[1] ||= (t) => e.store.openItem(null)
		}, "返回")])])) : (Z(), K(Y, { key: 0 }, [
			(Z(!0), K(Y, null, B(n.value.options, (t, r) => (Z(), K("button", Tn({
				key: `o:${n.value.floor}:${r}:${t}`,
				type: "button",
				class: ["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }],
				"data-stgal-choice": r,
				"data-stgal-choice-dice": n.value.dice[r] || void 0
			}, { ref_for: !0 }, f(r), { onClick: (t) => e.store.choose(r) }), R(t), 17, ip))), 128)),
			n.value.quick.length ? (Z(), K("div", ap, [(Z(!0), K(Y, null, B(n.value.quick, (t, n) => (Z(), K("button", Tn({
				key: `q:${n}:${t}`,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-option-mini",
				"data-stgal-choice": s.value + n
			}, { ref_for: !0 }, f(s.value + n), { onClick: (t) => e.store.choose(s.value + n) }), R(t), 17, op))), 128))])) : U("", !0),
			n.value.items.length ? (Z(), K("button", Tn({
				key: 1,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-item-entry-bubble",
				"data-stgal-choice": c.value,
				"data-stgal-choice-items": ""
			}, f(c.value), { onClick: m[0] ||= (t) => e.store.choose(c.value) }), "使用物品", 16, sp)) : U("", !0)
		], 64))], 44, rp)) : U("", !0);
	}
});
// src/ui/title-card.ts
function xp(e) {
	let { store: t, settings: n } = e, r = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, i = L(null), a = 0, o = null;
	function s() {
		return o != null && r.clear(o), o = null, i.value ? (i.value = null, !0) : !1;
	}
	function c(e, t) {
		s();
		let c = ze(n.scene.transition.speed, N(v.value).titleCard?.minMs);
		i.value = {
			...e,
			id: ++a,
			ms: c,
			ancient: t,
			seal: Array.from(e.main)[0] ?? ""
		}, jo("title"), o = r.set(() => {
			o = null, i.value = null;
		}, c);
	}
	let l = G(() => t.arrival.value, (r) => {
		s(), Ta.value;
		let i = n.scene.titleCard;
		if (!r?.fresh || !i.enabled || e.layout.value === "log" || e.still()) return;
		let a = t.steps.value, o = t.worldview.value === "ancient", l = It(M(a, r.from), M(a, r.index), {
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
function Sp() {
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
var Cp = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, wp = "button, select, input, textarea, label, a, [role=\"button\"]";
function Tp(e) {
	let t = L(null), n = L("");
	function r() {
		let n = e.value;
		t.value = Ut(n) ? me(n, Sp(), a(n), Cp()) : null;
	}
	G(e, r, { immediate: !0 });
	function i() {
		t.value &&= C(t.value, Sp());
	}
	let o = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", i), globalThis.addEventListener?.("orientationchange", i), o?.addEventListener("resize", i), o?.addEventListener("scroll", i);
	let s = null;
	function c(r, i, a) {
		let o = t.value, c = e.value;
		if (!o || !Ut(c) || r.button !== 0) return;
		let l = r.clientX, u = r.clientY, d = a === "resize";
		d && (r.preventDefault(), n.value = a);
		let f = (e) => {
			let r = e.clientX - l, s = e.clientY - u;
			!d && Math.hypot(r, s) < 6 || (d = !0, n.value = a, e.preventDefault(), t.value = i(o, r, s, Sp()));
		}, p = () => {
			s?.(), d && t.value && xe(c, t.value), n.value = "";
		};
		s?.(), document.addEventListener("pointermove", f), document.addEventListener("pointerup", p), document.addEventListener("pointercancel", p), s = () => {
			document.removeEventListener("pointermove", f), document.removeEventListener("pointerup", p), document.removeEventListener("pointercancel", p), s = null;
		};
	}
	function l(e) {
		e.target?.closest?.(wp) || c(e, we, "move");
	}
	function u(e, t) {
		t.stopPropagation(), c(t, (t, n, r, i) => b(t, e, n, r, i), "resize");
	}
	let d = V(() => {
		let e = t.value;
		return e ? {
			left: `${e.left}px`,
			top: `${e.top}px`,
			width: `${e.width}px`,
			height: `${e.height}px`
		} : void 0;
	});
	return wn(() => {
		s?.(), globalThis.removeEventListener?.("resize", i), globalThis.removeEventListener?.("orientationchange", i), o?.removeEventListener("resize", i), o?.removeEventListener("scroll", i);
	}), {
		rect: t,
		style: d,
		dragging: n,
		onBarPointerDown: l,
		onCornerPointerDown: u
	};
}
// src/ui/window/placement.ts
var Ep = "data-stgal-embed", Dp = (e, t) => e.getAttribute(t) === "true";
function Op(e) {
	let t = [...e.querySelectorAll(":scope > .mes")], n = t[j(t.map((e) => ({
		isUser: Dp(e, "is_user"),
		isSystem: Dp(e, "is_system")
	})))], r = n?.querySelector(".mes_block > .mes_text");
	return n && r ? {
		mes: n,
		block: r.parentElement,
		text: r
	} : null;
}
function kp(e) {
	let t = globalThis.visualViewport?.height || globalThis.innerHeight || 0, n = e ? e.getBoundingClientRect().top : t;
	return Math.max(0, Math.round(n > 0 ? Math.min(n, t) : t));
}
function Ap(e, t) {
	let n = L(!1);
	G(e, (e, n, a) => {
		let o = t();
		o && (e === "dock" && a(r(o)), e === "embedded" && a(i(o)));
	}, { immediate: !0 });
	function r(e) {
		let t = document.getElementById("form_sheld"), n = () => e.style.setProperty("--stgal-dock-h", `${kp(t)}px`);
		n();
		let r = globalThis.visualViewport, i = typeof ResizeObserver == "function" && t ? new ResizeObserver(n) : null;
		return t && i?.observe(t), globalThis.addEventListener("resize", n), r?.addEventListener("resize", n), r?.addEventListener("scroll", n), () => {
			i?.disconnect(), globalThis.removeEventListener("resize", n), r?.removeEventListener("resize", n), r?.removeEventListener("scroll", n), e.style.removeProperty("--stgal-dock-h");
		};
	}
	function i(e) {
		let t = document.getElementById("chat"), r = null, i = () => {
			r?.removeAttribute(Ep), r = null;
		}, a = () => {
			let a = t ? Op(t) : null;
			if (!a) i(), e.parentElement !== document.body && document.body.appendChild(e), n.value = !1;
			else {
				if (r !== a.mes && (i(), r = a.mes, r.setAttribute(Ep, "")), e.nextElementSibling !== a.text || e.parentElement !== a.block) {
					let n = e.contains(document.activeElement);
					a.block.insertBefore(e, a.text), n && e.querySelector(".stgal-overlay")?.focus({ preventScroll: !0 }), requestAnimationFrame(() => jp(t, e));
				}
				n.value = !0;
			}
		};
		a();
		let o = t ? new MutationObserver(a) : null;
		t && o?.observe(t, { childList: !0 });
		let s = (e) => e.stopPropagation();
		return e.addEventListener("touchstart", s), e.addEventListener("touchend", s), () => {
			o?.disconnect(), e.removeEventListener("touchstart", s), e.removeEventListener("touchend", s), i(), e.parentElement !== document.body && document.body.appendChild(e), n.value = !1;
		};
	}
	return { embedded: n };
}
function jp(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
	r.bottom > n.bottom ? e.scrollTop += Math.min(r.bottom - n.bottom, r.top - n.top) : r.top < n.top && (e.scrollTop -= n.top - r.top);
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var Mp = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], Np = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-worldview",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], Pp = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, Fp = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Ip = { id: "igs-bar-btns" }, Lp = { id: "igs-bar-pinned" }, Rp = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], zp = ["innerHTML"], Bp = { class: "stgal-stage-body" }, Vp = {
	key: 4,
	class: "stgal-empty"
}, Hp = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Up = ["data-igs-dialog-skin"], Wp = ["data-stgal-corner", "onPointerdown"], Gp = /* @__PURE__ */ q({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Vo(n.host, n.settings), a = Sn(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = V(() => i.cast.value);
		G([
			i.steps,
			i.cursor,
			Jn
		], () => Jn.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let c = V(() => N(v.value)), l = L(null);
		G([l, () => c.value.id], ([e], t, n) => {
			e && n(Xe(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let u = V(() => c.value.dread === void 0 ? void 0 : String(c.value.dread));
		G(() => i.worldview.value, (e) => wt(e), { immediate: !0 });
		let d = V(() => (Da.value, n.settings.reader.window)), f = V(() => Ut(d.value)), p = Tp(d), m = () => document.getElementById("stgal-root"), h = Ap(d, m), g = V(() => d.value === "embedded" && !h.embedded.value ? "overlay" : d.value), _ = dn(m), y = V(() => {
			Da.value;
			let e = n.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		G(l, (e, t, n) => {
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
		let b = L(Et());
		G(b, (e) => yt(e));
		let x = L(!1), S = V(() => i.layout.value === "adv"), C = V(() => !x.value && !!i.choices.value);
		G(() => i.layout.value, () => {
			x.value = !1;
		});
		let w = () => !!document.querySelector(".stgal-gallery-overlay"), T = Wo({
			hold: {
				active: () => E.isOpen(),
				release: () => E.dismiss()
			},
			host: n.host,
			store: i,
			dialogHidden: x,
			overlayOpen: () => i.indexTab.value !== "" || Q.value.open || w(),
			pageActive: () => document.visibilityState !== "hidden"
		}), E = xp({
			store: i,
			settings: n.settings,
			still: () => !!T.skip.value || eo(),
			skipping: () => !!T.skip.value,
			layout: i.layout
		});
		G(() => i.arrival.value, (e) => {
			if (!e?.fresh || T.skip.value) return;
			let t = i.steps.value;
			for (let n = Math.max(0, e.from + 1); n <= e.index; n++) if (t[n]?.event.kind === "item") {
				jo("item-gain");
				return;
			}
		});
		let D = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: x,
			hasDialog: S,
			playback: T,
			fullscreen: _
		}, O = V(() => T.skip.value ? T.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : T.auto.value ? T.pause.value ? `自动播放 · ${Ho[T.pause.value]}` : "自动播放" : ""), k = V(() => (wa.value, Ve({
			settings: n.settings.toolbar,
			available: (e) => ds(e, D),
			dialogShown: S.value && !x.value && Fo(i.current.value?.event)
		})));
		bn(fs, {
			ctx: D,
			placement: k,
			align: V(() => (wa.value, n.settings.toolbar.dialogBarAlign))
		});
		let A = V(() => (wa.value, n.settings.toolbar.plate)), ee = V(() => {
			wa.value;
			let e = Ye(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function j() {
			ka() ? r("close") : ie.value?.focus({ preventScroll: !0 });
		}
		let te = L(null);
		function ne() {
			let e = l.value, t = te.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = jt(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		G([l, () => c.value.id], () => void H(ne), { flush: "post" });
		let re = V(() => {
			switch (i.layout.value) {
				case "nvl": return Lc;
				case "log": return rl;
				default: return Dc;
			}
		}), ie = L(null), M = i.chosenLayout.value === "log" ? "adv" : i.chosenLayout.value;
		function ae(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return x.value ? x.value = !1 : T.advance(), !0;
				case "force-skip": return T.toggleSkip("all"), !0;
				case "log": return !i.autoLog.value && (i.chosenLayout.value === "log" ? i.setLayout(M) : (M = i.chosenLayout.value, i.setLayout("log")), !0);
				case "turn-first": return i.indexJump("first");
				case "turn-latest": return i.jumpToEnd(), !0;
			}
			let t = us.get(e);
			return !t?.run || !ds(e, D) || t.disabled?.(D) ? !1 : (t.run(D), !0);
		}
		function oe(e) {
			if (w()) return;
			let t = Qo(e, ie.value);
			if (t) {
				if (Q.value.open) t === "close" && (e.preventDefault(), j());
				else if (i.indexTab.value) t === "close" && (e.preventDefault(), i.closeIndex());
				else if (Ko.has(t)) {
					if (!C.value) return;
					e.preventDefault(), t === "choice" ? i.choose(Ie(e.code)) : i.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && _.active.value ? (e.preventDefault(), _.exit()) : t === "close" && C.value && i.collapseChoices() ? (e.preventDefault(), ie.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), ae(t));
			}
		}
		let se = null, le = null;
		function ue() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		return yn(() => {
			i.refresh(), se = qn(n.host, () => void i.refresh()), le = ga(() => void i.refresh()), document.addEventListener("keydown", oe), document.addEventListener("visibilitychange", ue), ie.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", i.flushProgress);
		}), wn(() => {
			_.exit(), Q.value.open && ka(), T.dispose(), E.dispose(), i.flushProgress(), Jn.value?.stop(), se?.(), le?.(), document.removeEventListener("keydown", oe), document.removeEventListener("visibilitychange", ue), window.removeEventListener("pagehide", i.flushProgress);
		}), (t, n) => (Z(), K("div", {
			ref_key: "overlayEl",
			ref: ie,
			class: "stgal-overlay",
			"data-stgal-window": g.value,
			"data-stgal-fullscreen": F(_).active.value || void 0,
			"data-stgal-dragging": F(p).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [J("div", {
			ref_key: "stageEl",
			ref: l,
			class: I(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !b.value,
				"igs-dialog-hidden": x.value
			}]),
			"data-igs-dialog-skin": c.value.id,
			"data-igs-dread": u.value,
			"data-stgal-worldview": F(i).worldview.value,
			"data-igs-bar-plate": A.value,
			style: Xt([
				ee.value,
				y.value,
				F(_).active.value ? void 0 : F(p).style.value
			]),
			"data-stgal-auto": F(T).auto.value ? "1" : void 0,
			"data-stgal-skip": F(T).skip.value || void 0,
			"data-stgal-pause": F(T).pause.value || void 0
		}, [
			J("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[2] ||= (e) => F(_).active.value || F(p).onBarPointerDown(e)
			}, [
				n[4] ||= J("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				O.value ? (Z(), K("span", Pp, R(O.value), 1)) : U("", !0),
				J("div", Fp, [
					vn(J("div", Ip, [(Z(!0), K(Y, null, B(k.value.top, (e) => (Z(), X(Ts, {
						id: e.id,
						key: e.id,
						ctx: D,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[un, !b.value]]),
					J("div", Lp, [(Z(!0), K(Y, null, B(k.value.pinned, (e) => (Z(), X(Ts, {
						id: e.id,
						key: e.id,
						ctx: D,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))]),
					J("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: b.value ? "展开工具栏" : "收起工具栏",
						"aria-label": b.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !b.value,
						onClick: n[0] ||= (e) => b.value = !b.value,
						innerHTML: F($o).toggleBar
					}, null, 8, Rp),
					J("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[1] ||= (e) => r("close"),
						innerHTML: F($o).close
					}, null, 8, zp)
				])
			], 32),
			J("main", Bp, [
				n[6] ||= J("div", {
					class: "igs-click-layer",
					"aria-hidden": "true"
				}, null, -1),
				o ? (Z(), X(F(a), {
					key: 0,
					scene: F(i).scene.value,
					cast: s.value,
					suppressed: C.value
				}, null, 8, [
					"scene",
					"cast",
					"suppressed"
				])) : U("", !0),
				(Z(), X(gn(re.value), { store: F(i) }, null, 8, ["store"])),
				C.value ? (Z(), X(bp, {
					key: 1,
					store: F(i),
					settings: e.settings,
					"data-stgal-choice-layout": F(i).layout.value
				}, null, 8, [
					"store",
					"settings",
					"data-stgal-choice-layout"
				])) : U("", !0),
				xn(np, { title: F(E) }, null, 8, ["title"]),
				xn(wd, { store: F(i) }, null, 8, ["store"]),
				xn(Ed, { store: F(i) }, null, 8, ["store"]),
				F(i).indexTab.value ? (Z(), X(Qf, {
					key: 2,
					store: F(i)
				}, null, 8, ["store"])) : U("", !0),
				F(Q).open ? (Z(), X(xd, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: F(i),
					onClose: j
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : U("", !0),
				F(i).steps.value.length ? U("", !0) : (Z(), K("div", Vp, "当前聊天没有可演出的内容。")),
				J("div", Hp, [J("div", {
					ref_key: "probeEl",
					ref: te,
					class: "igs-dialog",
					"data-igs-dialog-skin": c.value.id
				}, [...n[5] ||= [J("div", { class: "igs-text" }, "　", -1)]], 8, Up)])
			]),
			f.value && !F(_).active.value ? (Z(!0), K(Y, { key: 0 }, B(F(ce), (e) => (Z(), K("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => F(p).onCornerPointerDown(e, t),
				onClick: n[3] ||= z(() => {}, ["stop"])
			}, null, 40, Wp))), 128)) : U("", !0)
		], 14, Np)], 8, Mp));
	}
}), Kp = "stgal-root", qp = null, Jp = null;
function Yp() {
	return !!document.getElementById(Kp);
}
function Xp(e, t) {
	if (document.getElementById(Kp)) return;
	let n = document.createElement("div");
	n.id = Kp, document.body.appendChild(n), So(t), qp = sn(Gp, {
		host: e,
		settings: t,
		onClose: () => Zp()
	}), qp.mount(n), Jp = Fu(n);
}
function Zp() {
	Jp?.(), Jp = null, qp &&= (qp.unmount(), null), document.getElementById(Kp)?.remove(), Co();
}
// src/host/power.ts
var Qp = /* @__PURE__ */ new Set();
function $p(e) {
	return Qp.add(e), () => Qp.delete(e);
}
async function em(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, P(e), n || Zp();
		for (let e of Qp) e(n);
		await Hr(e, t), await Kt({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var tm = "stgal-qr", nm = "ST-Gal", rm = null, im = null;
function am() {
	im?.remove(), im = null;
}
function om(e, t) {
	am();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", am);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), am(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), im = n;
}
function sm() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function cm(e, t, n) {
	let r = document.createElement("div");
	r.id = tm, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${nm}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void em(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void em(e, t, !0)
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
		t.enabled ? n.openReader() : om(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), om(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), om(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function lm(e, t, n) {
	let r = document.getElementById(tm);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = sm();
	i && (r && r.parentElement === i || (r?.remove(), i.append(cm(e, t, n))));
}
function um(e, t, n) {
	if (rm) return;
	let r = () => lm(e, t, n);
	rm = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && rm.observe(i, {
		childList: !0,
		subtree: !0
	}), rm.observe(document.body, { childList: !0 }), $p(() => document.getElementById(tm)?.stgalSync?.()), r();
}
function dm(e, t, n) {
	lm(e, t, n);
}
// src/ui/settings-panel.ts
var fm = "stgal-settings-panel", pm = [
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
function mm(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function hm(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(fm)) return;
	let i = document.createElement("div");
	i.id = fm, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${mm("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${mm("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${mm("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${mm("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${pm.map(([e, n]) => mm(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		em(e, t, n.target.checked);
	}), $p((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, P(e), dm(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, or(t), P(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, P(e), Hr(e, t);
	});
	for (let [n, , r] of pm) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, P(e), r === "sync" ? Kt({
			host: e,
			settings: t
		}) : r === "shop" && Kn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of pm) a(`mod-${e}`).checked = t.modules[e] === !0;
		dm(e, t, n), Kt({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var gm = !1;
async function _m(e, t) {
	if (gm) return 0;
	gm = !0;
	let n = 0;
	try {
		let r = (await En(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = oe(r.map((e) => kn(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Hn(e, o)) try {
				await Fn(e, t, o, Xr(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		gm = !1;
	}
	return n;
}
function vm(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && _m(e, t);
	});
}
// src/main.ts
async function ym() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = nr();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = At(e);
	t(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), A(n.theme), Mn(e, n);
	let r = {
		openReader: () => {
			n.enabled && Xp(e, n);
		},
		closeReader: () => Zp(),
		openSettings: () => {
			let t = Yp();
			t || Xp(e, n), Oa({ closeReader: !t });
		}
	};
	ar(e, n, r), um(e, n, r), hm(e, n, r), Ur(e, n), vm(e, n), rr(), await Kt({
		host: e,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function bm() {
	ym();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, bm) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", bm, { once: !0 }) : bm();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
