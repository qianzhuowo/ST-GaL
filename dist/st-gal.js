import { $ as e, $t as t, A as n, At as r, B as i, Bn as a, Bt as o, C as s, Ct as c, D as l, Dt as u, E as d, Et as f, F as p, Fn as m, Ft as h, G as g, Gn as _, Gt as v, H as y, Hn as b, Ht as x, I as S, In as C, It as w, J as T, Jn as E, Jt as D, K as O, Kn as k, Kt as A, L as ee, Ln as j, Lt as te, M as ne, Mt as M, N as re, Nt as N, O as ie, Ot as ae, P as oe, Pn as se, Pt as ce, Q as le, Qt as ue, R as de, Rn as fe, Rt as pe, S as me, St as he, T as ge, Tt as _e, U as ve, Un as ye, Ut as be, V as xe, Vn as Se, Vt as Ce, W as we, Wn as Te, Wt as Ee, X as De, Xt as Oe, Y as ke, Yn as Ae, Yt as je, Z as Me, Zt as Ne, _ as Pe, _t as Fe, a as Ie, an as Le, at as Re, b as ze, bt as Be, c as Ve, ct as He, d as Ue, dt as We, en as Ge, et as Ke, f as qe, ft as Je, g as Ye, gt as Xe, h as Ze, ht as Qe, i as $e, in as et, it as tt, j as nt, jt as rt, k as it, kt as at, l as ot, lt as st, m as ct, mt as lt, n as ut, nn as dt, nt as ft, o as pt, on as mt, ot as ht, p as gt, pt as _t, q as vt, qn as yt, qt as bt, r as P, rn as xt, rt as St, s as Ct, st as wt, t as Tt, tn as Et, tt as Dt, u as Ot, ut as kt, v as At, vt as jt, w as Mt, wt as Nt, x as Pt, xt as Ft, y as It, yt as Lt, z as Rt, zn as zt, zt as Bt } from "./modules/settings.js";
import { i as Vt, r as Ht, t as Ut } from "./modules/registry.js";
import { a as Wt, c as Gt, d as Kt, f as qt, i as Jt, l as Yt, m as Xt, o as Zt, r as Qt, s as $t, t as en } from "./modules/framing.js";
import { E as F, h as I, it as tn, m as nn, nt as L, ot as R, rt as rn, y as an } from "./modules/reactivity.esm-bundler.js";
import { C as on, S as sn, a as cn, b as ln, f as un, h as dn, l as fn, m as pn, r as mn, s as hn, t as gn, v as _n, w as vn, x as yn } from "./modules/store.js";
import { a as bn, c as xn, f as z, i as Sn, l as Cn, n as wn, o as Tn, r as En, s as Dn, t as On, u as kn } from "./modules/fullscreen.js";
import { C as An, D as jn, E as B, F as Mn, I as V, M as Nn, O as H, P as U, S as Pn, _ as Fn, a as W, b as In, c as G, d as K, f as Ln, k as Rn, l as q, m as J, o as Y, p as zn, r as X, s as Z, w as Bn, x as Vn, y as Hn } from "./modules/runtime-core.esm-bundler.js";
import { n as Un, r as Wn, t as Gn } from "./modules/chat.js";
import { i as Kn } from "./modules/directive-tags.js";
import { a as qn, c as Jn, d as Yn, f as Xn, h as Zn, i as Qn, l as $n, m as er, n as tr, p as nr, r as rr, s as ir, t as ar, u as or } from "./modules/service.js";
import { r as sr } from "./modules/character-hook.js";
import { n as cr, t as lr } from "./modules/stats-hook.js";
import { t as ur } from "./modules/events.js";
import { t as dr } from "./modules/bgm-hook.js";
import { n as fr, t as pr } from "./modules/item-hook.js";
import { n as mr, t as hr } from "./modules/challenge-hook.js";
import { n as gr, t as _r } from "./modules/mahjong-hook.js";
import { t as vr } from "./modules/live2d-hook.js";
// src/host/context.ts
function yr() {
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
function br() {
	Ut("hello", () => import("./modules/hello.js")), Ut("state", () => import("./modules/state.js")), Ut("gallery", () => import("./modules/gallery.js")), Ut("items", () => import("./modules/items.js")), Ut("bgm", () => import("./modules/bgm.js")), Ut("profile", () => import("./modules/profile.js")), Ut("stats", () => import("./modules/stats.js")), Ut("live2d", () => import("./modules/live2d.js")), Ut("challenge", () => import("./modules/challenge.js")), Ut("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var xr = "stgal-wand-entry";
function Sr(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(xr)) return;
	let i = document.createElement("div");
	i.id = xr, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Cr(t);
}
function Cr(e) {
	let t = document.getElementById(xr);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/match.ts
function wr(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Tr(e, t, n, r) {
	if (!e) return null;
	let i = Kt(e, t, n);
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
function Er(e, t, n, r, i = "") {
	let a = wr(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Tr(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Tr(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function Dr(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = Xt(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
var Or = (e) => {
	let t = c(e);
	return t === "midnight" ? "night" : t;
};
function kr(e, t) {
	let n = Or(t);
	return !n || !e ? null : Object.keys(e).find((t) => {
		let r = e[t];
		return !!(typeof r == "string" ? r : r?.url) && Or(t) === n;
	}) ?? null;
}
function Ar(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function jr(e, t, n) {
	let r = Ar(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = Dr(o.times, n.time, t.timeGroups) ?? kr(o.times, n.time);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = Dr(r.weathers, n.weather, t.weatherGroups);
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
var Mr = "assets/backgrounds/", Nr = Object.freeze([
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
function Pr(e, t, n) {
	let r = new Set(e), i = {}, a = (e) => `${n}${Mr}${e}`;
	for (let e of Nr) {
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
function Fr(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let [e, r] of Object.entries(n.scenes)) if (t.add(e.trim()), typeof r == "object") for (let e of r.words ?? []) e.trim() && t.add(e.trim());
	return t;
}
// src/assets/library.ts
function Ir(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)).filter((e) => !!e?.name);
	}
	let r = t.characterId == null ? void 0 : n[Number(t.characterId)];
	return r?.name ? [r] : typeof t.name2 == "string" && t.name2 ? [{ name: t.name2 }] : [];
}
function Lr(e) {
	return Ir(e).map((e) => e.name);
}
function Rr(e) {
	return Ir(e).map((e) => {
		let t = e.data?.extensions?.stgal?.worldview;
		return typeof t == "string" ? t : "";
	});
}
function zr(e) {
	return e.默认 || Object.values(e).find(Boolean);
}
function Br(e, t, n, r, i, a) {
	let o = e?.frames, s = o?.[$t(t, n, r)];
	return {
		author: s ?? o?.[$t(t, n)],
		base: s ? i : a || i
	};
}
function Vr(e = {}) {
	let t = I([]), n = I(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
	function o() {
		let e = Yt, n = [], r = [];
		for (let i of t.value) e = qt(e, i.moodGroups), n = qt(n, i.timeGroups), r = qt(r, i.weatherGroups);
		return {
			moodGroups: e,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function s(e) {
		let n = [];
		for (let t of e) {
			let e = await fn(t);
			e && n.push(e);
		}
		a.clear(), t.value = n;
	}
	function c(e, t) {
		n.value;
		let o = on(t);
		if (!o) return {
			url: t,
			pending: !1
		};
		let s = `${e.characterName}\u0000${o}`, c = r.get(s);
		return c ? {
			url: c,
			pending: !1
		} : a.has(s) ? {
			url: null,
			pending: !1
		} : (i.has(s) || (i.add(s), hn(e.characterName, o).then((e) => {
			e ? r.set(s, URL.createObjectURL(e)) : a.add(s);
		}).catch((e) => {
			a.add(s), console.warn("[ST-GaL] 图包图片读取失败", e);
		}).finally(() => {
			i.delete(s), n.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function l(e) {
		for (let n of t.value) {
			let t = wr(n.library, e);
			if (t) return t;
		}
		return e;
	}
	function u(e) {
		let n = /* @__PURE__ */ new Set();
		for (let r of t.value) for (let t of r.library.characterAliases[e] ?? []) n.add(t);
		return [...n];
	}
	function d(e) {
		return Xt(e, o().moodGroups) ?? e;
	}
	function f(e, t, n) {
		let r = n ? e.library.characterOutfits[t]?.[n]?.moods : e.library.characters[t];
		if (!r) return null;
		let i = zr(r);
		if (!i) return null;
		let a = $t(t, n);
		return {
			pack: e,
			key: a,
			character: t,
			outfit: n,
			slots: r,
			base: i,
			id: Gt(e.characterName, a)
		};
	}
	function p() {
		let e = [];
		for (let n of t.value) {
			let { characters: t, characterOutfits: r } = n.library;
			for (let i of /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(r)])) for (let t of ["", ...Object.keys(r[i] ?? {}).filter(Boolean)]) {
				let r = f(n, i, t);
				r && e.push(r);
			}
		}
		return e;
	}
	function m(e, n, r = "") {
		let i = o();
		for (let a of t.value) {
			let t = Er(a.library, i, e, n, r);
			if (t.ref) {
				let e = f(a, t.character, t.outfit), n = c(a, t.ref), { author: r, base: i } = Br(a.library, t.character, t.outfit, t.slot, t.ref, e?.base), o = i === t.ref ? n.url : c(a, i).url;
				return {
					...n,
					group: e,
					baseUrl: o,
					author: r
				};
			}
		}
		return {
			url: null,
			pending: !1,
			group: null,
			baseUrl: null,
			author: void 0
		};
	}
	function h() {
		let n = t.value.map((e) => ({
			pack: e,
			library: e.library
		})), r = e.defaults?.() ?? null;
		return r && n.push({
			pack: null,
			library: Pr(Fr(t.value.map((e) => e.library)), r, yt())
		}), n;
	}
	function g(e) {
		if (!e.location && !e.time) return {
			url: null,
			pending: !1,
			timed: !1
		};
		let t = o();
		for (let { pack: n, library: r } of h()) {
			let i = jr(r, t, e);
			if (i.ref) return {
				...n ? c(n, i.ref) : {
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
	function _(e) {
		if (!e.location && !e.time) return "";
		let t = o();
		for (let { pack: n, library: r } of h()) {
			let i = jr(r, t, e);
			if (!i.ref) continue;
			let a = on(i.ref);
			return a && n ? `pack:${n.characterName}:${a}` : /^(https?:|\/|user\/)/.test(i.ref) ? i.ref : "";
		}
		return "";
	}
	function v(e) {
		if (!e.startsWith("pack:")) return {
			url: e || null,
			pending: !1
		};
		let n = e.slice(5), r = n.lastIndexOf(":"), i = t.value.find((e) => e.characterName === n.slice(0, r));
		return r <= 0 || !i ? {
			url: null,
			pending: !1
		} : c(i, sn + n.slice(r + 1));
	}
	function y() {
		return t.value.map((e) => e.worldview ?? "").filter(Boolean);
	}
	function b() {
		for (let e of r.values()) URL.revokeObjectURL(e);
		r.clear();
	}
	return {
		packs: t,
		version: n,
		load: s,
		canonicalName: l,
		aliasesOf: u,
		moodGroup: d,
		sprite: m,
		spriteGroups: p,
		urlOf: c,
		background: g,
		backgroundRef: _,
		imageUrl: v,
		worldviews: y,
		dispose: b
	};
}
// src/prompt/inject.ts
var Hr = "ST-GaL", Ur = 1, Wr = 0, Gr = 40, Kr = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function qr(e) {
	return e.length > Gr ? `${e.slice(0, Gr).join("、")}等` : e.join("、");
}
function Jr(e, t = []) {
	let n = [];
	for (let t of e) {
		let e = t.library;
		for (let [t, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[t] ?? {}), o = e.characterAliases[t] ?? [], s = `- ${t}`;
			o.length && (s += `（又称${qr(o)}）`), i.length && (s += `：表情 ${qr(i)}`), a.length && (s += `；服装 ${qr(a)}`), n.push(s);
		}
		for (let [t, r] of Object.entries(e.characterOutfits)) e.characters[t] || n.push(`- ${t}：服装 ${qr(Object.keys(r))}`);
	}
	let r = [...new Set([...e.flatMap((e) => Object.keys(e.library.scenes)), ...t].filter((e) => e !== "默认"))], i = [];
	return n.length && i.push("可用角色立绘（优先使用列出的名字与表情）：", ...n), r.length && i.push(`可用场景：${qr(r)}`), i.join("\n");
}
function Yr(e, t = we, n = []) {
	let r = Jr(e, n);
	return [
		Kr,
		ke(t),
		r
	].filter(Boolean).join("\n");
}
function Xr(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = T({
		card: Rr(e),
		packs: n.map((e) => e.worldview),
		manual: t.worldview
	}).id, a = t.defaultBackgrounds ? Object.keys(Pr(Fr(n.map((e) => e.library)), i, "").scenes) : [], o = t.enabled && t.prompt.enabled ? Yr(n, i, a) : "";
	r.setExtensionPrompt(Hr, o, Ur, t.prompt.depth, !1, Wr);
}
// src/prompt/sync.ts
async function Zr(e, t) {
	let n = [];
	for (let t of Lr(e)) try {
		let e = await fn(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Xr(e, t, n);
}
function Qr(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Zr(e, t)), Zr(e, t);
}
function $r(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function ei(e, t) {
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
var ti = [
	[],
	[50],
	[22, 78],
	[
		18,
		50,
		82
	]
];
function ni(e, t, n = !1) {
	return t ? e === "adv" ? ti[t] : t === 1 ? n ? [50] : [20] : n ? [26, 74] : [13.5, 86.5] : [];
}
function ri(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function ii(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function ai(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(ii(n)) : n.index > t && a.push(ii(n)) : n.floor === r - 1 && n.index < t && i.push(ii(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: re(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function oi(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function si(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function ci(e) {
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
function li(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!it(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function ui(e, t, n, r = -1, i = li(e)) {
	let a = e[t];
	if (!a || !it(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: oi(ci(a)),
		hash: c === void 0 ? "" : si(c)
	};
}
function di(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function fi(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function pi(e, t, n, r = li(e)) {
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
	let o = r.get(a), s = o.map((t) => oi(ci(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && si(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var mi = "stgal.reading:", hi = "stgal_reading", gi = "quick";
function _i() {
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
function vi(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function yi(e) {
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
function bi(e) {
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
var xi = /^(https?:|\/|user\/|cg:|pack:)/;
function Si(e) {
	let t = bi(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && xi.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Ci = (e, t) => t.at - e.at;
function wi(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = Si(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Ci).slice(0, 10);
}
function Ti(e) {
	let t = _i();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = bi(n.last), t.far = bi(n.far);
	let r = yi(n.read);
	t.read = vi(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = Si(n.quick);
	return t.quick = i ? {
		...i,
		key: gi
	} : null, t.slots = wi(n.slots), t;
}
var Ei = (e, t) => e ? t && t.at > e.at ? t : e : t, Di = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Oi = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function ki(e, t) {
	let n = Ti(e), r = Ti(t), i = yi(n.read);
	for (let e of yi(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Oi(o.get(e.key), e));
	return {
		v: 1,
		last: Ei(n.last, r.last),
		far: Di(n.far, r.far),
		read: vi(i),
		partial: a,
		quick: Oi(n.quick, r.quick),
		slots: [...o.values()].sort(Ci).slice(0, 10)
	};
}
function Ai(e, t, n) {
	let r = Ti(e), i = (e) => !!(e && e.floor <= t), a = [...yi(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: vi(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function ji(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = _i(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = vi(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(mi + s, JSON.stringify(n)), o.localWrites++;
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
		return Si({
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
			if (g(), s = n, c = _i(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(mi + s);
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
				c = ki(t, n), n && (u = JSON.stringify(Ti(n)));
			}
			return l = yi(c.read), f++, p();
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
			let t = x(e, gi, c.quick?.name ?? "");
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
			s && (c = Ti(e), l = yi(c.read), y());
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
var Mi = "stgal.rewind", Ni = "已从此处开始新分支，原剧情保留在原聊天", Pi = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", Fi = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Ii = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, Li = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), Ri = (e) => ({
	ok: !1,
	reason: e,
	text: Ii[e]
});
function zi(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function Bi(e) {
	try {
		e?.removeItem(Mi);
	} catch {}
}
async function Vi(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = Gn(t.host);
	if (!a || !r) return Ri("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return Ri("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return Ri("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return Ri("swipe-changed");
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
			seed: Ai(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Mi, JSON.stringify(i));
	} catch {
		return Bi(r), Ri("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return Bi(r), Ri("branch-failed");
	let f = zi(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Mi, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function Hi(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = zi(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (Bi(n), null) : Li(e, String(r.from ?? "")) || r.branch && !Li(e, r.branch) ? null : (Bi(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function Ui(e) {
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
var Wi = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), Gi = "stgal.index.group";
function Ki(e) {
	return Wi.some(([t]) => t === e) ? e : "place";
}
function qi(e = globalThis.localStorage) {
	try {
		return Ki(e?.getItem(Gi));
	} catch {
		return "place";
	}
}
function Ji(e, t = globalThis.localStorage) {
	try {
		t?.setItem(Gi, e);
	} catch {}
}
var Yi = Object.freeze({
	chapter: 34,
	floor: 56
}), Xi = (e) => String(e).padStart(2, "0");
function Zi(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${Xi(t.getMonth() + 1)}-${Xi(t.getDate())}`;
}
function Qi(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? Zi(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : Zi(n);
}
function $i(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function ea(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? $i(e.day, n) : "" : t === "place" ? e.place : "";
}
function ta(e, t, n = /* @__PURE__ */ new Set(), r = Zi(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = ea(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function na(e, t = Yi) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function ra(e, t, n, r, i = 8) {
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
function ia(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function aa(e, t, n, r = Zi(Date.now())) {
	let i = ta(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function oa(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function sa(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/stage/dice-check.ts
var ca = "meta:检定结果";
function la(e) {
	let t = e;
	return !!t && typeof t.getAttributeValue == "function" && typeof t.checkByCharacter == "function" && typeof t.contest == "function";
}
var ua = {
	普通: 0,
	困难: 1,
	极难: 2
}, da = [
	1,
	2,
	5
], fa = /^(发起方(?:成功|胜|失败|败|负)|平局)$/;
function pa(e) {
	return String(e ?? "").replace(/^[\s"'`“”‘’「」『』]+|[\s"'`“”‘’「」『』]+$/g, "").replace(/[[\]【】()（）]/g, " ").replace(/[，,；;]\s*/g, " ").replace(/[\s　]+/g, " ").trim().replace(/^对抗(?:检定)?\s*[:：]\s*/, "对抗 ").replace(/^对抗检定\s+/, "对抗 ").replace(/^普通检定\s*[:：]?\s*/, "检定 ").replace(/^检定\s*[:：]\s*/, "检定 ");
}
function ma(e) {
	let t = {};
	return {
		rest: e.replace(/(\S+?)\s*[=＝]\s*(\S+)/g, (e, n, r) => (t[n] = r, " ")).replace(/\s+/g, " ").trim(),
		params: t
	};
}
function ha(e) {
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
function ga(e, t) {
	for (let [n, r] of Object.entries(e)) {
		if (n === "奖惩") return "奖惩骰需要本地掷骰，骰子系统的公开接口不支持";
		if (/^dc$/i.test(n)) return "DC（d20）检定需要本地掷骰与战斗六维，新版不支持";
		if (!t.includes(n)) return `无法识别的参数：${n}=${r}`;
		if (n === "难度" && !(r in ua)) return `难度只写 普通/困难/极难：${r}`;
		if (n === "平局" && !fa.test(r)) return `平局只写 发起方成功/发起方失败/平局：${r}`;
	}
	return null;
}
function _a(e) {
	let t = pa(e);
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
		let { rest: e, params: n } = ma(t.slice(3)), r = ga(n, ["难度"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = ha(e);
		return i ? {
			kind: "check",
			actor: i,
			difficulty: ua[n.难度 ?? "普通"] ?? 0
		} : {
			kind: "invalid",
			reason: "普通检定命令格式应为：检定 <角色> <属性>"
		};
	}
	if (t.startsWith("对抗 ")) {
		let { rest: e, params: n } = ma(t.slice(3)), r = ga(n, ["难度", "平局"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = e.replace(/\s*[VvＶｖ][SsＳｓ]\s*/g, " vs ").replace(/\s+(?:对|对抗)\s+/g, " vs ").split(/\s+vs\s+/i), a = i.length === 2 ? ha(i[0]) : null, o = i.length === 2 ? ha(i[1]) : null;
		if (!a || !o) return {
			kind: "invalid",
			reason: "对抗检定命令格式应为：对抗 <角色> <属性> vs <角色> <属性>"
		};
		let s = n.平局 ?? "";
		return {
			kind: "contest",
			left: a,
			right: o,
			difficulty: ua[n.难度 ?? "普通"] ?? 0,
			tieRule: /发起方(?:成功|胜)/.test(s) ? "initiator_win" : s === "平局" ? "tie" : "initiator_lose"
		};
	}
	return {
		kind: "invalid",
		reason: `无法识别的骰子命令：${t}`
	};
}
function va(e, t) {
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
var ya = (e, t) => t ? e.replace(/<user>|\{\{user\}\}/gi, t) : e;
function ba(e, t) {
	let n = null;
	try {
		n = e.getAttributeValue(t.name, t.attribute);
	} catch {
		n = null;
	}
	let r = Number(n);
	return n == null || n === "" || !Number.isFinite(r) ? null : r;
}
async function xa(e, t, n = "") {
	let r = _a(e);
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
			let e = ya(r.actor.name, n), i = ba(t, r.actor);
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
			let s = va(o, i), c = Math.floor(i / da[r.difficulty]), l = s.level >= r.difficulty ? s.name : s.level >= 0 ? `失败（${s.name}，未达${r.difficulty === 2 ? "极难" : "困难"}）` : s.name;
			return {
				ok: !0,
				line: `元叙事：${e}发起了【${r.actor.attribute}】检定，1d100=${o}，需≤${c}，【${l}】。`
			};
		}
		let e = ya(r.left.name, n), i = ya(r.right.name, n), a = ba(t, r.left);
		if (a === null) return {
			ok: !1,
			reason: `未找到 ${e} 的属性「${r.left.attribute}」`
		};
		let o = ba(t, r.right);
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
		let u = va(c, a), d = va(l, o), f = u.level > d.level ? "left" : u.level < d.level ? "right" : r.tieRule === "initiator_win" ? "left" : r.tieRule === "tie" ? "tie" : "right", p = f === "left" ? `${e}胜出` : f === "right" ? `${i}胜出` : "双方平局";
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
function Sa(e, t) {
	let n = e.trim(), r = n && !/[。！？!?…]$/.test(n) ? `${n}。` : n;
	if (!t) return r;
	let i = `<${ca}>\n${t}\n</${ca}>`;
	return r ? `${r} ${i}` : i;
}
// src/host/acu.ts
var Ca = () => globalThis.AutoCardUpdaterAPI ?? null;
function wa() {
	let e = Ca();
	if (typeof e?.exportTableAsJson != "function") return [];
	try {
		return Ke(e.exportTableAsJson());
	} catch {
		return [];
	}
}
function Ta(e) {
	let t = Ca();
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
function Ea() {
	let e = [
		() => globalThis,
		() => globalThis.top,
		() => globalThis.parent
	];
	for (let t of e) try {
		let e = t()?.AcuDice;
		if (la(e)) return e;
	} catch {}
	return null;
}
// src/host/input.ts
var Da = "#send_textarea", Oa = "#send_but";
function ka(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function Aa(e, t, n = document) {
	let r = n.querySelector(Da);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(Oa);
		return t ? (ka(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return ka(r, e), { ok: !0 };
}
function ja(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var Ma = [
	{
		label: "阅读与外观",
		tabs: [["look", "阅读与主题"], ["play", "播放与选项"]]
	},
	{
		label: "演出与控制",
		tabs: [["stage", "舞台与音效"], ["toolbar", "工具栏"]]
	},
	{
		label: "素材与创作",
		tabs: [
			["assets", "图包与背景"],
			["framing", "立绘取景"],
			["draw", "绘图与 CG"]
		]
	},
	{
		label: "扩展与数据",
		tabs: [["modules", "可选模块"], ["data", "提示词与备份"]]
	}
], Na = Ma.flatMap((e) => [...e.tabs]), Q = I({
	open: !1,
	tab: "look",
	closeReader: !1
}), Pa = I(0), Fa = I(0), Ia = I(0), La = I(0);
function Ra(e = {}) {
	let t = Q.value;
	Q.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function za() {
	let { closeReader: e } = Q.value;
	return Q.value = {
		...Q.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/reading/playback.ts
var Ba = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Va = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), Ha = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ua = Object.freeze({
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
}), Wa = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), Ga = "stgal.playback";
function Ka() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var qa = (e, t) => e.some(([e]) => e === t);
function Ja(e) {
	let t = e && typeof e == "object" ? e : {}, n = Ka();
	return {
		typeSpeed: qa(Ba, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: qa(Ha, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: qa(Wa, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function Ya(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(Ga);
		return Ja(t ? JSON.parse(t) : null);
	} catch {
		return Ka();
	}
}
var Xa = I(Ya());
function Za(e, t = globalThis.localStorage) {
	let n = Ja({
		...Xa.value,
		...e
	});
	Xa.value = n;
	try {
		t?.setItem(Ga, JSON.stringify(n));
	} catch {}
	return n;
}
function Qa(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function $a(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function eo(e, t) {
	let n = Ua[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function to(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function no(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/sprite-probe.ts
var ro = 1500, io = nn(/* @__PURE__ */ new Map()), ao = /* @__PURE__ */ new Set();
async function oo(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, ro))]), !t.naturalWidth || !t.naturalHeight) return {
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
			feet: pe(te(e, 48, r)),
			head: Bt(e, 48, r),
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
function so(e) {
	return e ? io.get(e) || (ao.has(e) || (ao.add(e), oo(e).then((t) => {
		io.set(e, t);
	}).finally(() => ao.delete(e))), null) : null;
}
// src/ui/sprite-stage.ts
var co = "cubic-bezier(.2,.7,.3,1)", lo = 180;
function uo() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function fo(e, t) {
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
function po(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, s = W(() => (Fa.value, n.sprite)), c = () => !!r.skip.value || uo(), l = W(() => t.current.value?.event ?? null), d = W(() => {
		let e = l.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), p = W(() => Qa(l.value ?? void 0)), m = W(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), g = a === "nvl" ? t.nvlCast : t.cast, _ = W(() => {
		let e = g.value, n = ni(a, e.length, a === "nvl" && t.nvlStacked.value);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: ri(n[t])
		}));
	});
	function v(e) {
		return _.value.find((t) => t.actor === e)?.x ?? null;
	}
	function y(e) {
		return Ee(e, d.value, p.value, t.assets.aliasesOf(e));
	}
	let b = W(() => {
		let e = s.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function S(e) {
		if (!e) return {};
		let r = v(e), i = m.value, c = i ? v(i) : null, l = y(e), u = N(e), d = a === "nvl";
		Fa.value;
		let f = t.spriteImage(e), p = f?.group, h = so(f?.baseUrl ?? null), g = d ? t.nvlStacked.value || t.stageSize.value.height < 520 ? "compact" : "nvl" : "adv", _ = s.value.plantFeet ? h?.feet ?? 0 : 0;
		return {
			...Qt(h, f?.author, p ? n.reader.frames[p.id] : void 0, n.reader.edges, g, s.value.plantFeet),
			"--stgal-seat-x": String(r ?? 50),
			"z-index": l === "speaker" ? "3" : l === "called" ? "2" : "1",
			"--igs-sprite-dim": _e(l, t.grade.value),
			"--igs-sprite-lean": `${r != null && e !== i ? o(r, c) : 0}deg`,
			"--igs-cast-breathe": `${u.period}s`,
			"--igs-cast-breathe-delay": `${u.delay}s`,
			"--igs-sprite-feet": String(_)
		};
	}
	function C(e) {
		let t = _.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	function T(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function E(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!s.value.motion.enterExit || c() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = w(r), a = h(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: co,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: co,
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
	U(() => ({
		cursor: t.cursor.value,
		cast: g.value
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		A();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = l.value, a = d.value;
		if (!a || !i || c()) return;
		let o = !n.cast.includes(a), p = x({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: o
		}, s.value);
		if (!p) return;
		await Pn();
		let m = T(a);
		if (!m || m.hasAttribute("data-stgal-live2d")) return;
		let h = m.querySelector(".stgal-sprite-img") ?? m, g = p.type === "action" ? u[p.kind] : f, _ = fo(h, g);
		p.type === "action" && m.setAttribute("data-igs-sprite-action", p.kind), _ && (k.push(_), _.onfinish = () => {
			g.fill || m.removeAttribute("data-igs-sprite-action");
		});
	}), U(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), U(() => g.value.map((e) => ({
		actor: e,
		url: t.spriteUrl(e)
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
			await Pn();
			for (let e of n) {
				let t = T(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: lo,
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
	return U(() => _.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!s.value.motion.enterExit || c()) {
			j();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of _.value) {
			let n = T(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await Pn();
			for (let [t, n] of e) {
				let e = T(t);
				if (!e || typeof e.animate != "function") continue;
				ee.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: co,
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
	}), U(() => r.skip.value, (e) => {
		e && j();
	}), An(() => {
		A(), j();
	}), {
		sprite: s,
		seats: _,
		rootAttrs: b,
		spriteStyle: S,
		seatAttrs: C,
		tierOf: y,
		onEnter: D,
		onLeave: O
	};
}
// src/sound/sfx.ts
var mo = .35, ho = .3, go = .005, _o = .6, vo = .001, yo = 80, bo = .04, xo = ["pointerdown", "keydown"], So = null, Co = null, wo = null, To = /* @__PURE__ */ new Map(), Eo = /* @__PURE__ */ new Set(), Do = -1e400;
function Oo() {
	if (Co && Co.state !== "closed") return Co;
	let e = globalThis.AudioContext ?? globalThis.webkitAudioContext;
	if (!e) return null;
	try {
		Co = new e({ latencyHint: "playback" });
	} catch {
		return null;
	}
	return wo = null, To.clear(), Co;
}
function ko() {
	Co?.state === "suspended" && document.visibilityState !== "hidden" && Co.resume().catch(() => {});
}
function Ao() {
	document.visibilityState === "hidden" && jo();
}
function jo() {
	for (let e of [...Eo]) e.stop();
}
function Mo(e) {
	if (!So) {
		if (So = e, e.sound.enabled) {
			let t = Oo();
			if (ko(), t && e.sound.typing.enabled) for (let n of ["dialogue", "narration"]) {
				let r = ot[e.sound.typing[n]];
				"sample" in r && Ho(t, r.sample);
			}
		}
		for (let e of xo) document.addEventListener(e, ko, !0);
		document.addEventListener("visibilitychange", Ao);
	}
}
function No() {
	if (So) {
		So = null, jo();
		for (let e of xo) document.removeEventListener(e, ko, !0);
		document.removeEventListener("visibilitychange", Ao);
	}
}
function Po(e) {
	return So ? pt(So.sound, e, {
		readerOpen: !0,
		hidden: document.visibilityState === "hidden",
		reducedMotion: uo()
	}) : 0;
}
function Fo(e) {
	if (wo) return wo;
	let t = e.sampleRate || 44100;
	wo = e.createBuffer(1, t, t);
	let n = wo.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return wo;
}
function Io(e, t) {
	let n = e.createGain();
	return n.gain.value = t, n.connect(e.destination), n;
}
function Lo(e, t, n, r, i, a = 1) {
	let o = [];
	for (let s of n) {
		let n = r + s.start, c = s.gain * i, l = s.attack ?? go, u = e.createGain();
		u.gain.setValueAtTime(0, n), u.gain.linearRampToValueAtTime(c, n + l), u.gain.exponentialRampToValueAtTime(Math.max(1e-6, c * vo), n + s.duration), u.connect(t);
		let d = s.duration * (s.sweep ?? _o), f;
		if (s.wave === "noise") {
			let t = e.createBufferSource();
			t.buffer = Fo(e), t.loop = !0;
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
function Ro(e, t, n) {
	let r = Po(e);
	if (!(r > 0)) return null;
	let i = Oo();
	if (!i) return null;
	ko();
	let a = Io(i, r), o = [], s = !1, c = null, l = { stop() {
		if (!s) {
			s = !0, c && clearTimeout(c), Eo.delete(l);
			for (let e of o) try {
				e.stop();
			} catch {}
			try {
				a.disconnect();
			} catch {}
		}
	} };
	Eo.add(l);
	let u = i.currentTime + .01;
	return Promise.resolve(t(i, a, u)).then((e) => {
		o = e, s ? l.stop() : c = setTimeout(() => {
			c = null, l.stop();
		}, (n + .2) * 1e3);
	}, () => l.stop()), l;
}
var zo = (e) => e.reduce((e, t) => Math.max(e, t.start + t.duration), 0);
function Bo(e) {
	if (e === "hover") {
		let e = performance.now();
		if (e - Do < yo) return null;
		Do = e;
	}
	let t = Ue[gt(a.value)][e];
	return Ro("ui", (e, n, r) => Lo(e, n, t, r, mo), zo(t));
}
function Vo(e) {
	let t = Ct[e];
	return Ro("fx", (e, n, r) => Lo(e, n, t, r, mo), zo(t));
}
function Ho(e, t) {
	let n = To.get(t);
	return n || (n = fetch(`${yt()}assets/audio/typewriter-${t}.ogg`).then((e) => e.ok ? e.arrayBuffer() : Promise.reject(Error(String(e.status)))).then((t) => e.decodeAudioData(t)).catch(() => null), To.set(t, n)), n;
}
function Uo(e, t, n) {
	let r = qe(e, t);
	if (!r.length || !So) return null;
	let i = ot[So.sound.typing[n]];
	return Ro("typing", async (e, t, n) => {
		let a = () => 1 + (Math.random() * 2 - 1) * bo;
		if ("partials" in i) return r.flatMap((r) => Lo(e, t, i.partials, n + r / 1e3, ho, a()));
		let o = await Ho(e, i.sample);
		if (!o) return [];
		let s = n;
		return r.filter((t) => s + t / 1e3 > e.currentTime).map((n) => {
			let r = e.createBufferSource();
			return r.buffer = o, r.playbackRate.value = (i.rate ?? 1) * a(), r.connect(t), r.start(s + n / 1e3), r;
		});
	}, r[r.length - 1] / 1e3 + .3);
}
// src/ui/reader-store.ts
var Wo = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function Go(e) {
	return !e || !Wo.has(e.kind);
}
function Ko(e) {
	return ji({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => Gn(e),
			read: () => e.ctx().chatMetadata?.[hi],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[hi] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[hi] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function qo(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var Jo = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", Yo = "已找回最接近的位置", Xo = "10/10";
function Zo(t, r, i = Ko(t)) {
	let a = an([]), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = (e) => o.get(e), u = I(-1), f = I(r.layout), p = I({
		width: 0,
		height: 0
	}), m = W(() => (La.value, Pt(r.reader.autoLog, p.value.width))), h = W(() => m.value ? "log" : f.value), g = () => (La.value, r.reader.perTap), _ = I(!0), v = Vr({ defaults: () => {
		Fa.value;
		let e = y.value;
		return r.defaultBackgrounds ? e : null;
	} }), y = W(() => (Fa.value, v.packs.value, T({
		card: Rr(t),
		packs: v.worldviews(),
		manual: r.worldview
	}).id)), b = an(/* @__PURE__ */ new Map()), x = I(0), S = I(0), C = I(null), w = I(0), E = !1, D = null, O = W(() => u.value >= 0 ? a.value[u.value] ?? null : null), k = W(() => li(a.value)), A = W(() => ui(a.value, u.value, c, -1, k.value)), ee = W(() => new Set(a.value.filter((e) => e.isUser).map((e) => e.floor))), j = (e) => {
		let t = A.value;
		return t ? fi(k.value, t.floor, e, (e) => ee.value.has(e)) : -1;
	}, te = W(() => (A.value?.page ?? 0) <= 0), M = W(() => !A.value || A.value.page >= A.value.total - 1), N = W(() => j(-1) >= 0), ae = W(() => j(1) >= 0);
	function oe() {
		if (!E) return;
		let e = ui(a.value, u.value, c, Wn(t), k.value);
		e && (i.note({
			...e,
			streaming: e.floor === Wn(t)
		}), S.value++);
	}
	function se() {
		E = !0;
	}
	let ce = W(() => re(a.value, u.value)), ue = W(() => nt(a.value, u.value) < 0), de = W(() => ne(a.value, u.value) < 0), fe = W(() => $r(p.value.width, p.value.height)), pe = W(() => a.value.map((e) => e.event)), me = W(() => ei(pe.value, fe.value)), he = W(() => me.value[u.value] ?? []), _e = W(() => ei(pe.value, "nvl")), ve = W(() => _e.value[u.value] ?? []), ye = W(() => {
		let { width: e, height: t } = p.value;
		return e > 0 && (e < 560 || t >= e);
	}), be = [], xe = I(0);
	function Se(e) {
		let t = e.event;
		if (t.kind !== "say" && t.kind !== "thought") return "center";
		let n = _e.value[e.index], r = ni("nvl", n.length, ye.value)[n.indexOf(t.character)], i = r === void 0 ? "center" : ri(r);
		return p.value.width ? be[e.index] ??= i : i;
	}
	let Ce = W(() => a.value.filter(it)), we = W(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= u.value && t < a.value.length; t++) {
			let n = a.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let r = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || r?.mood || "",
				outfit: n.outfit || r?.outfit || sr(n.character)
			});
		}
		return e;
	});
	function Te(e) {
		if (!e) return null;
		let t = we.value.get(e);
		return v.sprite(e, t?.mood ?? "", t?.outfit ?? "");
	}
	function Ee(e) {
		return Te(e)?.url ?? null;
	}
	function De(e, t) {
		let n = we.value.get(e)?.outfit ?? "", { url: r, group: i, baseUrl: a, author: o } = v.sprite(e, t, n), s = !!(r && t && r !== v.sprite(e, "", n).url);
		return {
			url: r,
			outfit: i?.outfit ?? n,
			own: s,
			baseUrl: a,
			author: o
		};
	}
	let Oe = {
		url: null,
		timed: !1,
		scene: l
	}, ke = W(() => {
		let e = v.background(ce.value);
		return e.pending || (Oe = {
			url: e.url,
			timed: e.timed,
			scene: ce.value
		}), Oe;
	}), Ae = W(() => ke.value.url), je = W(() => {
		Fa.value;
		let e = ke.value;
		return Nt({
			settings: r.scene.grade,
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
		let r = ar(t, n);
		return {
			target: n,
			url: r ? tr(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: rr.get(qn(n)) ?? null
		};
	}
	async function Pe(e) {
		let n = Me(e);
		if (n) try {
			await Qn(t, r, n, ai(a.value, e.index));
		} finally {
			x.value++;
		}
	}
	let Fe = an(null);
	function Ie(e, t, n) {
		let r = a.value[e];
		Fe.value = {
			index: e,
			from: t,
			fresh: n && !!r && !Lt(r)
		};
	}
	function Le(e, t = !1) {
		e < 0 || e >= a.value.length || (se(), C.value = null, Ht.value = -1, Ut.value = -1, Wt.value = null, Ie(e, u.value, t), u.value = e, _.value = nt(a.value, e) < 0, oe());
	}
	function Re() {
		return h.value === "log" ? ge(a.value, u.value, g()) : nt(a.value, u.value);
	}
	function ze(e = !1) {
		let t = Re();
		t >= 0 ? (Le(t, !0), e || Bo("page")) : (se(), _.value = !0);
	}
	function Be() {
		let e = h.value === "log" ? d(a.value, u.value, g()) : ne(a.value, u.value);
		e >= 0 && (Le(e), Bo("page")), _.value = !1;
	}
	function Ve() {
		let e = j(-1);
		e >= 0 && Le(di(k.value, e, "first"));
	}
	function He() {
		let e = j(1);
		e >= 0 && Le(di(k.value, e, "first"));
	}
	function Ue() {
		let e = A.value;
		e && Le(di(k.value, e.floor, "first"));
	}
	function We() {
		let e = A.value;
		e && Le(di(k.value, e.floor, "last"));
	}
	function Ge() {
		Le(n(a.value)), _.value = !0;
	}
	function Ke() {
		let e = C.value;
		e && Le(e.index);
	}
	function qe() {
		C.value && (C.value = null, se(), oe());
	}
	function Je(e) {
		f.value = e, r.layout = e, P(t);
	}
	async function Ye() {
		await v.load(Lr(t));
		let e = await Un(t), r = ui(a.value, u.value, c, Wn(t), k.value), l = Gn(t), d = l !== D, f = b.value;
		b.value = new Map(e.map((e) => [e.index, e.swipeId]));
		let p = [...e].reverse().find((e) => !e.isSystem);
		Rt.value = p ? {
			index: p.index,
			isUser: p.isUser
		} : null, zt.value = Wn(t) >= 0 || ja(), Bt.value = wa(), o = new Map(e.filter((e) => !e.missing).map((e) => [e.index, e.text])), s = new Map(e.map((e) => [e.index, Qi(e.sendDate)])), x.value++;
		let m = e.filter((e) => !e.isSystem).map((e) => {
			let t = Kn(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = v.canonicalName(e.character));
			return t;
		}), h = ie(m), g = 0;
		if (!d) for (; g < be.length && g < h.length;) {
			let e = a.value[g], t = h[g];
			if (e.floor !== t.floor || f.get(e.floor) !== b.value.get(t.floor) || e.event.kind !== t.event.kind) break;
			let n = t.event;
			if (n.kind === "scene" && e.event.kind === "scene" && e.event.location !== n.location || (n.kind === "say" || n.kind === "thought") && (e.event.kind === "say" || e.event.kind === "thought") && (e.event.character !== n.character || !n.text.startsWith(e.event.text))) break;
			g++;
		}
		if (be.length = g, d) {
			xe.value++, D = l, Vt.value = "", Ht.value = -1, E = !1, _.value = !0, i.open(l);
			let e = Hi(l);
			if (e && i.replace(e.seed), S.value++, w.value++, a.value = h, Fe.value = null, u.value = n(h), e) {
				let t = pi(h, e.pos, c, k.value);
				t.index >= 0 ? Le(t.index) : se(), et(Ni);
				return;
			}
			Xe();
			return;
		}
		a.value = h;
		let y = n(h), C = h[y];
		if (_.value && C && (!r || C.floor > r.floor)) {
			Le(di(k.value, C.floor, "first"), !0);
			return;
		}
		let T = pi(h, r, c, k.value), O = T.index >= 0 ? T.index : y;
		O !== u.value && (Fe.value = null), u.value = O, _.value && (_.value = O === y, oe());
	}
	function Xe() {
		C.value = null;
		let e = i.last(), t = pi(a.value, e, c, k.value), n = A.value?.floor ?? -1;
		t.index < 0 || n < 0 ? se() : t.floor >= n ? (Fe.value = null, u.value = t.index, _.value = nt(a.value, t.index) < 0, se()) : C.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function Ze() {
		i.flush();
	}
	let Qe = I(null), $e = 0;
	function et(e) {
		Qe.value = {
			id: ++$e,
			text: e
		};
	}
	let tt = I("");
	function rt(e = "floors") {
		tt.value = e;
	}
	function at() {
		tt.value = "";
	}
	function ot(e) {
		e < 0 || (at(), Le(e));
	}
	function st() {
		let e = O.value;
		if (!e) return "";
		for (let n = u.value; n >= 0; n--) {
			let r = a.value[n];
			if (!r || r.floor !== e.floor) break;
			if (r.event.kind !== "image") continue;
			let i = Me(r), o = i ? ar(t, i) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return v.backgroundRef(ce.value);
	}
	function ct() {
		let e = A.value;
		return e ? {
			floor: e.floor,
			page: e.page,
			head: e.head,
			hash: e.floor === Wn(t) ? "" : e.hash,
			thumb: st(),
			place: ce.value.location,
			swipe: b.value.get(e.floor) ?? null
		} : null;
	}
	let lt = W(() => (w.value, i.quick())), ut = W(() => (w.value, i.slots()));
	function dt() {
		w.value++, S.value++;
	}
	function pt() {
		let e = ct(), t = e ? i.quickSave(e) : null;
		return dt(), et(t?.ok ? `已快速存档：${qo(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function mt(e) {
		let t = ct();
		if (!t) return et("存档失败：当前没有可存的位置"), null;
		let n = i.saveSlot(t, e);
		return dt(), n.ok ? et(e ? `已覆盖：${n.slot.name || qo(n.slot)}` : `已存档：${qo(n.slot)}`) : et(n.reason === "full" ? `档位已满（${Xo}），请覆盖或删除旧档` : "存档失败"), n.ok ? n.slot : null;
	}
	function ht(e, t) {
		let n = i.renameSlot(e, t);
		return dt(), n;
	}
	function gt(e) {
		let t = i.removeSlot(e);
		return dt(), t && et("已删除存档"), t;
	}
	function _t(e) {
		if (!e) return et("还没有快速存档"), !1;
		let t = pi(a.value, e, c, k.value);
		if (t.index < 0) return et("当前聊天没有可演出的内容"), !1;
		ot(t.index);
		let n = [];
		t.reason !== "exact" && n.push(Yo);
		let r = b.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && r != null && r !== e.swipe && n.push(Jo), n.length && et(n.join("；")), !0;
	}
	function vt() {
		return _t(i.quick());
	}
	let yt = I(!1);
	async function bt(e, n = !1) {
		yt.value = !0;
		try {
			let r = await Vi(e, {
				host: t,
				data: () => i.data(),
				useCurrentSwipe: n
			});
			return r.ok && at(), r;
		} finally {
			yt.value = !1;
		}
	}
	function xt(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function Ct(e) {
		return e ? e.startsWith("cg:") ? tr(e.slice(3)) : v.imageUrl(e).url : null;
	}
	let wt = W(() => {
		let e = [], t = "", n = -1;
		for (let r of a.value) r.event.kind === "scene" ? r.event.location && (t = r.event.location) : r.event.kind !== "bgm" && r.floor !== n && (n = r.floor, e.push({
			floor: r.floor,
			isUser: r.isUser,
			place: t,
			day: s.get(r.floor) ?? ""
		}));
		return e;
	}), Tt = null, Et = /* @__PURE__ */ new Map();
	function Ot(e) {
		Tt !== a.value && (Et.clear(), Tt = a.value);
		let t = Et.get(e);
		if (t) return t;
		let n = k.value.get(e) ?? [], r = "", i = "";
		for (let e of n) {
			let t = Ui(a.value[e]);
			if (!r && t.label && (r = t.label), !i && t.text && (i = t.text), r && i) break;
		}
		let o = n.length ? a.value[n[0]] : void 0, s = {
			speaker: r || o?.speaker || "",
			text: i.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return Et.set(e, s), s;
	}
	function kt(e) {
		return (k.value.get(e) ?? []).map((e, t) => {
			let n = a.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...Ui(n)
			};
		});
	}
	function At(e) {
		return S.value, i.floorState(e);
	}
	function jt(e) {
		S.value;
		let t = (k.value.get(e) ?? []).findIndex((t, n) => !i.isPageRead(e, n));
		return t < 0 ? 0 : t;
	}
	let Mt = W(() => (S.value, oa(wt.value, i.far()?.floor ?? null, (e) => i.floorState(e))));
	function Ft(e, t = 0) {
		let n = k.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function It(e) {
		let t = wt.value, n = -1;
		if (e === "resume") n = C.value?.index ?? pi(a.value, i.last(), c, k.value).index;
		else if (e === "first") n = t.length ? Ft(t[0].floor) : -1;
		else if (e === "latest") n = t.length ? Ft(t[t.length - 1].floor) : -1;
		else {
			let e = Mt.value;
			e != null && (n = Ft(e, jt(e)));
		}
		return n < 0 ? !1 : (ot(n), !0);
	}
	function Lt(e) {
		S.value;
		let t = k.value.get(e.floor), n = t ? t.indexOf(e.index) : -1;
		return n >= 0 && i.isPageRead(e.floor, n);
	}
	let Rt = an(null), zt = I(!1), Bt = an([]), Vt = I(""), Ht = I(-1), Ut = I(-1), Wt = an(null), Gt = W(() => {
		Ia.value;
		let e = A.value;
		return e ? Dt({
			steps: a.value,
			floor: e.floor,
			rawText: o.get(e.floor),
			settings: r.choices,
			table: e.floor === Rt.value?.index ? Bt.value : [],
			inventory: cr.value?.inventory ?? []
		}) : null;
	});
	function Kt(e) {
		let t = [
			...e.options,
			...e.quick,
			...e.items.map((e) => e.name)
		];
		return `${e.floor}:${b.value.get(e.floor) ?? 0}:${t.join("")}`;
	}
	let qt = W(() => {
		let t = Gt.value, n = A.value, r = Rt.value;
		return !t || !n || !r || !e({
			floor: n.floor,
			atFloorEnd: M.value,
			latestFloor: r.index,
			latestIsUser: r.isUser,
			generating: zt.value
		}) || Vt.value === Kt(t) || Ht.value === u.value ? null : t;
	}), Jt = W(() => qt.value ? le(qt.value) : []), Yt = W(() => ft(he.value, String(t.ctx().name1 ?? "")));
	function Xt() {
		return qt.value ? (Ut.value = -1, Wt.value ? (Wt.value = null, !0) : (Ht.value = u.value, !0)) : !1;
	}
	function Zt(e) {
		let t = Jt.value.length;
		return !t || Wt.value ? !!t : (Ut.value = Ut.value < 0 ? e > 0 ? 0 : t - 1 : (Ut.value + e + t) % t, !0);
	}
	function Qt(e, t, n = !1) {
		let i = n ? "fill" : r.choices.clickAction, a = Aa(t, i);
		return a.ok ? (Vt.value = Kt(e), Ut.value = -1, Wt.value = null, i === "fill" && et(n ? "已填入输入框，补上要交给的人再发送" : "已填入酒馆输入框"), !0) : (et(`选项没有发出：${a.reason}`), !1);
	}
	async function $t(e, n, r) {
		let i = `${n} ${r}`, a = Ea();
		if (!a) {
			et("骰子系统未就绪，已按原命令发送"), Qt(e, i);
			return;
		}
		Vt.value = Kt(e);
		let o = await xa(r, a, String(t.ctx().name1 ?? ""));
		o.ok ? Qt(e, Sa(n, o.line)) : (et(`检定未执行：${o.reason}，已按原命令发送`), Qt(e, i));
	}
	function en(e) {
		let t = qt.value, n = Jt.value[e];
		return !t || !n || Wt.value ? !1 : n.kind === "items" ? (Bo("confirm"), Wt.value = { item: null }, Ut.value = -1, !0) : (Bo("confirm"), n.kind === "option" && n.dice ? ($t(t, n.text, n.dice), !0) : Qt(t, n.text));
	}
	function F(e) {
		qt.value && (Bo("confirm"), Wt.value = e === null && !Wt.value?.item ? null : { item: e });
	}
	function tn(e, t = "") {
		let n = qt.value, r = Wt.value?.item;
		return !n || !r ? !1 : (Bo("confirm"), Qt(n, St(e, r, t), e === "give" && !t));
	}
	return {
		steps: a,
		cursor: u,
		layout: h,
		chosenLayout: f,
		autoLog: m,
		stageSize: p,
		follow: _,
		arrival: Fe,
		current: O,
		scene: ce,
		cast: he,
		castCapacity: fe,
		nvlCast: ve,
		nvlStacked: ye,
		visibleSteps: Ce,
		nvlSide: Se,
		chatEpoch: xe,
		atEnd: ue,
		atStart: de,
		position: A,
		atFloorStart: te,
		atFloorEnd: M,
		hasPrevTurn: N,
		hasNextTurn: ae,
		assets: v,
		worldview: y,
		looks: we,
		spriteImage: Te,
		spriteUrl: Ee,
		avatarImage: De,
		backgroundUrl: Ae,
		grade: je,
		cgView: Ne,
		generateCgAt: Pe,
		go: Le,
		next: ze,
		nextTarget: Re,
		prev: Be,
		prevTurn: Ve,
		nextTurn: He,
		firstPage: Ue,
		lastPage: We,
		jumpToEnd: Ge,
		setLayout: Je,
		refresh: Ye,
		progress: i,
		readVersion: S,
		resumeOffer: C,
		acceptResume: Ke,
		dismissResume: qe,
		flushProgress: Ze,
		isStepRead: Lt,
		notice: Qe,
		notify: et,
		indexTab: tt,
		openIndex: rt,
		closeIndex: at,
		jumpTo: ot,
		quickSlot: lt,
		saveSlots: ut,
		saveInput: ct,
		indexFloors: wt,
		floorSummary: Ot,
		recallLines: kt,
		floorState: At,
		farUnreadFloor: Mt,
		floorStart: Ft,
		indexJump: It,
		pagesByFloor: k,
		quickSave: pt,
		quickLoad: vt,
		saveToSlot: mt,
		renameSlot: ht,
		removeSlot: gt,
		loadSlot: _t,
		thumbUrl: Ct,
		rewind: bt,
		rewinding: yt,
		floorRewindTarget: xt,
		latestFloor: Rt,
		generating: zt,
		tableChoices: Bt,
		choiceSet: Gt,
		choices: qt,
		entries: Jt,
		giveTo: Yt,
		itemPanel: Wt,
		choiceFocus: Ut,
		collapseChoices: Xt,
		moveChoiceFocus: Zt,
		choose: en,
		openItem: F,
		itemAction: tn
	};
}
// src/ui/playback.ts
var Qo = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), $o = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function es(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? $o, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = I(null), s = null, c = 0, l = 0, u = null;
	function d() {
		s != null && i.clear(s), s = null, u?.stop(), u = null;
	}
	function f() {
		return Qa(t.current.value?.event);
	}
	function p() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = $a(f()), r = to(i.now() - c, l, n);
		r >= n ? (o.value = null, u = null) : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(p, Math.max(16, l)));
	}
	function m() {
		d(), o.value = null;
		let e = t.current.value;
		l = Va[Xa.value.typeSpeed], e && l > 0 && !y.value && !a() && ($a(Qa(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, u = Uo(Qa(e.event), l, e.event.kind === "narration" ? "narration" : "dialogue"), s = i.set(p, Math.max(16, l))));
	}
	function h() {
		return o.value ? (d(), o.value = null, !0) : !1;
	}
	function g(e) {
		let t = Qa(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : no(t, n.shown);
	}
	let _ = W(() => o.value !== null && o.value.index === t.cursor.value), v = I(!1), y = I(""), b = I(""), x = null, S = null, C = -1;
	function w() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? Wn(n) >= 0 ? "generating" : "end" : "" : "hidden";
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
		let r = eo(Xa.value.autoSpeed, $a(f())) - (n - S);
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
	function te(e = Xa.value.skipMode) {
		y.value === e ? j() : ee(e);
	}
	function ne() {
		y.value ? j() : e.hold?.release() || h() || t.next();
	}
	let M = U(() => t.cursor.value, (e) => {
		S = null, y.value && e !== C && j(), m();
	}, { flush: "sync" }), re = U(() => Xa.value.typeSpeed, (e) => {
		Va[e] <= 0 && h();
	});
	function N() {
		M(), re(), d(), E(), v.value = !1, y.value = "";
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
		dispose: N
	};
}
// src/ui/shortcuts.ts
var ts = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), ns = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), rs = Object.freeze([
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
		keys: ts,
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
]), is = new Map(rs.flatMap((e) => e.keys.map((t) => [t, e.action]))), as = {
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
function os(e) {
	return e.split("+").map((e) => as[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function ss(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function cs(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (ss(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = is.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var ls = Object.freeze({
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
}), us = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), $ = I(null);
function ds(e) {
	return $.value?.draft ?? e.adjust;
}
function fs(e) {
	$.value = {
		draft: JSON.parse(JSON.stringify(e.reader.adjust)),
		pick: null
	};
}
function ps(e, t, n) {
	let r = $.value;
	r && ($.value = null, n && (t.reader = {
		...t.reader,
		adjust: r.draft
	}, P(e), La.value++));
}
function ms(e, t) {
	$.value ? ps(e, t, !0) : fs(t);
}
function hs(e, t) {
	let n = $.value;
	if (!n) return;
	let r = At(n.draft, e)?.adjust ?? {
		x: 0,
		y: 0,
		z: 1
	};
	n.draft = {
		...n.draft,
		[e.own]: Pe({
			...r,
			...t(r)
		})
	}, n.pick = e;
}
function gs() {
	let e = $.value;
	if (!e?.pick) return;
	let t = At(e.draft, e.pick);
	if (!t) return;
	let { [t.key]: n, ...r } = e.draft;
	e.draft = r;
}
// src/ui/toolbar/buttons.ts
var _s = (e) => () => e, vs = (e) => () => e, ys = [
	{
		id: "first-turn",
		title: _s("目录（续读、跳到某楼、回想、存档）"),
		icon: vs(ls.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: _s("上一轮"),
		icon: vs(ls.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: _s("第一页"),
		icon: vs(ls.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: _s("上一页"),
		icon: vs(ls.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: _s("下一页"),
		icon: vs(ls.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: _s("最后一页"),
		icon: vs(ls.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: _s("下一轮"),
		icon: vs(ls.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? ls.stop : ls.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Xa.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: vs(us.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: _s("快速存档"),
		icon: vs(ls.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: vs(ls.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: _s("CG 图库"),
		icon: vs(us.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? us.hideOn : ls.hide,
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
		icon: _s(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? us.fullscreenExit : us.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: _s("对话框皮肤"),
		icon: vs(us.skin)
	},
	{
		id: "profile",
		title: _s("人物资料"),
		icon: vs(us.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "sprite-edit",
		title: () => $.value ? "保存头像取景" : "调整立绘（拖动、缩放纵向头像的取景）",
		icon: vs(ls.spriteEdit),
		available: ({ store: e }) => e.layout.value === "log",
		pressed: () => $.value !== null,
		run: ({ host: e, settings: t }) => ms(e, t)
	},
	{
		id: "settings",
		title: _s("设置"),
		icon: vs(ls.settings),
		pressed: () => Q.value.open,
		run: () => Q.value.open ? void za() : Ra()
	}
];
for (let e of ys) if (!Ne.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var bs = new Map(ys.map((e) => [e.id, e]));
function xs(e, t) {
	let n = bs.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Ss = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Cs(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ws(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Cs(n)}</option>`;
	return t(zt, "跟随皮肤") + Te.map((e) => t(e.key, e.label)).join("");
}
function Ts(e) {
	let t = e.theme, n = _.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Cs(e.name)}</option>`).join("");
	return `
        <b>字号与皮肤</b>
        <div class="stgal-settings-row">
            <span>文字大小</span>
            <input type="range" min="0.8" max="1.6" step="0.05" data-stgal-theme="fontScale" value="${t.fontScale}">
            <span data-stgal-theme-out="fontScale">${Math.round(t.fontScale * 100)}%</span>
        </div>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${n}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Cs(k(t.skin).desc)}</div>
        <details><summary>字体、立绘高度与皮肤细节</summary>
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
            <select class="text_pole" data-stgal-theme="nameFont">${ws(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${ws(t.textFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${t.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${t.spriteHeight}%</span>
        </div>
        </details>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内，排在皮肤之后）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Cs(t.customCss)}</textarea>
        </details>
    `;
}
function Es(e, t, n) {
	t.theme = ye({
		...t.theme,
		...n
	}), Se(t.theme), P(e);
}
function Ds(e, t, n) {
	let r = (e) => Es(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", k(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var Os = [
	"id",
	"aria-label",
	"data-act"
], ks = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], As = [
	"id",
	"title",
	"data-act"
], js = ["innerHTML"], Ms = ["aria-label", "value"], Ns = ["value", "title"], Ps = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Fs = ["title"], Is = { "aria-hidden": "true" }, Ls = ["value"], Rs = ["value"], zs = /* @__PURE__ */ J({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = W(() => bs.get(t.id)), r = W(() => n.value.title(t.ctx)), i = W(() => n.value.pressed?.(t.ctx)), o = W(() => n.value.disabled?.(t.ctx) ?? !1), s = [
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
			Es(n, r, { skin: e.target.value });
		}
		return (t, l) => (B(), q(X, null, [n.value.kind === "layout" ? (B(), q("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: L(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(B(), q(X, null, H(s, (t) => Y("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: o.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, R(t.label), 9, ks)), 64))], 10, Os)) : n.value.kind === "skin" ? (B(), q("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: L(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [Y("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, js), Y("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: F(a),
			onChange: c,
			onKeydown: l[0] ||= z(() => {}, ["stop"])
		}, [(B(!0), q(X, null, H(F(_), (e) => (B(), q("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, R(e.name), 9, Ns))), 128))], 40, Ms)], 10, As)) : (B(), q("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: L(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: o.value,
			onClick: l[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, Ps)), e.id === "fullscreen" && e.ctx.fullscreen.active.value ? (B(), q("label", {
			key: 3,
			class: "igs-icon-btn igs-bar-skin stgal-direction",
			title: `全屏方向：${F(En)[e.ctx.fullscreen.orientation.direction.value]}`
		}, [Y("span", Is, R(e.ctx.fullscreen.orientation.direction.value === "auto" ? "方向" : F(En)[e.ctx.fullscreen.orientation.direction.value]), 1), Y("select", {
			"aria-label": "全屏方向",
			value: e.ctx.fullscreen.orientation.direction.value,
			onChange: l[2] ||= (t) => e.ctx.fullscreen.orientation.choose(t.target.value),
			onKeydown: l[3] ||= z(() => {}, ["stop"])
		}, [(B(!0), q(X, null, H(F(En), (e, t) => (B(), q("option", {
			key: t,
			value: t
		}, R(e), 9, Rs))), 128))], 40, Ls)], 8, Fs)) : G("", !0)], 64));
	}
}), Bs = ["data-stgal-cg-slot", "data-stgal-cg-state"], Vs = ["src", "title"], Hs = {
	key: 1,
	class: "stgal-cg-status"
}, Us = /* @__PURE__ */ J({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = I(""), r = W(() => t.store.cgView(t.step)), i = W(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = W(() => {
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
		return (t, n) => (B(), q("div", {
			class: L(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (B(), q("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Vs)) : G("", !0), i.value === "done" ? e.variant === "stage" ? (B(), q("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: z(o, ["stop"])
		}, "↻")) : G("", !0) : (B(), q("div", Hs, [Y("span", null, R(a.value), 1), i.value === "empty" || i.value === "error" ? (B(), q("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: z(o, ["stop"])
		}, R(i.value === "error" ? "重试" : "生成插图"), 1)) : G("", !0)]))], 10, Bs));
	}
}), Ws = ["data-stgal-item"], Gs = { class: "stgal-item-icon" }, Ks = ["src"], qs = { key: 1 }, Js = { class: "stgal-item-info" }, Ys = { class: "stgal-item-title" }, Xs = { key: 0 }, Zs = {
	key: 0,
	class: "stgal-item-note"
}, Qs = ["disabled"], $s = {
	key: 2,
	class: "stgal-item-error"
}, ec = /* @__PURE__ */ J({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = I(!1), r = I(""), i = W(() => (fr.value, pr.value?.url(t.item.name) ?? null)), a = W(() => !!pr.value && !fr.value[t.item.name]);
		async function o() {
			if (pr.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await pr.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (B(), q("div", {
			class: L(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [Y("div", Gs, [i.value ? (B(), q("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Ks)) : (B(), q("span", qs, "🎁"))]), Y("div", Js, [
			Y("div", Ys, [
				s[0] ||= K("获得 ", -1),
				Y("b", null, R(e.item.name), 1),
				s[1] ||= K(),
				e.item.count > 1 ? (B(), q("span", Xs, "×" + R(e.item.count), 1)) : G("", !0)
			]),
			e.item.note ? (B(), q("div", Zs, R(e.item.note), 1)) : G("", !0),
			a.value ? (B(), q("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: z(o, ["stop"])
			}, R(n.value ? "正在画…" : "画物品图"), 9, Qs)) : G("", !0),
			r.value ? (B(), q("div", $s, "出图失败：" + R(r.value), 1)) : G("", !0)
		])], 10, Ws));
	}
}), tc = ["data-stgal-challenge", "data-phase"], nc = { class: "stgal-challenge-info" }, rc = { class: "stgal-challenge-title" }, ic = { class: "stgal-challenge-meta" }, ac = { key: 0 }, oc = { key: 1 }, sc = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, cc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, lc = {
	key: 2,
	class: "stgal-challenge-outcome"
}, uc = /* @__PURE__ */ J({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = W(() => (mr.value, hr.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = W(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			hr.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (B(), q("div", {
			class: L(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= Y("div", { class: "stgal-challenge-icon" }, "⚔", -1), Y("div", nc, [
			Y("div", rc, [r[0] ||= K("挑战 ", -1), Y("b", null, R(e.challenge.event), 1)]),
			Y("div", ic, [e.challenge.domain ? (B(), q("span", ac, R(e.challenge.domain), 1)) : G("", !0), e.challenge.difficulty ? (B(), q("span", oc, "难度：" + R(e.challenge.difficulty), 1)) : G("", !0)]),
			n.value?.phase === "settled" ? (B(), q("div", sc, "结果：" + R(n.value.outcome), 1)) : n.value?.phase === "pending" ? (B(), q("div", cc, "已打完（" + R(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (B(), q("div", lc, "扩展更新后这局无法继续，只能重打")) : G("", !0),
			i.value ? (B(), q("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: z(a, ["stop"])
			}, R(i.value), 1)) : G("", !0)
		])], 10, tc));
	}
}), dc = ["data-phase"], fc = { class: "stgal-challenge-info" }, pc = { class: "stgal-challenge-meta" }, mc = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, hc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, gc = {
	key: 2,
	class: "stgal-challenge-outcome"
}, _c = {
	key: 3,
	class: "stgal-challenge-outcome"
}, vc = /* @__PURE__ */ J({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = W(() => (gr.value, _r.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = W(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = W(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			_r.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (B(), q("div", {
			class: L(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= Y("div", { class: "stgal-challenge-icon" }, "🀄", -1), Y("div", fc, [
			r[0] ||= Y("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			Y("div", pc, [Y("span", null, "对手：" + R(a.value), 1)]),
			n.value?.phase === "settled" ? (B(), q("div", mc, "结果：" + R(n.value.note), 1)) : n.value?.phase === "pending" ? (B(), q("div", hc, "已打完（" + R(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (B(), q("div", gc, R(n.value.note), 1)) : n.value?.phase === "stale" ? (B(), q("div", _c, "扩展更新后这局无法继续，只能重开")) : G("", !0),
			i.value ? (B(), q("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: z(o, ["stop"])
			}, R(i.value), 1)) : G("", !0)
		])], 10, dc));
	}
});
// src/modules/live2d/frame.ts
function yc(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + bc.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function bc(e) {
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
var xc = ["srcdoc", "data-stgal-live2d-ready"], Sc = 45e3, Cc = /* @__PURE__ */ J({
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
		let n = e, r = t, i = I(null), a = I(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = yc(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return Bn(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Sc), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), U(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), An(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (B(), q("iframe", {
			ref_key: "frame",
			ref: i,
			class: L(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: F(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, xc));
	}
});
// src/skins/slice-scale.ts
function wc(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Tc(e) {
	let t = () => wc(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var Ec = ["data-stgal-grade"], Dc = ["data-stgal-transition", "data-stgal-grade"], Oc = ["data-stgal-grade"], kc = 1500, Ac = /* @__PURE__ */ J({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = Hn(Ss).ctx, r = W(() => (Fa.value, n.settings.scene)), i = an({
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
			let c = !!n.playback.skip.value || uo(), l = lt({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			i.value = We(i.value, e, l, o?.[2] ?? null), i.value.ghost && d(i.value.ghost.token, e);
		});
		let o = W(() => r.value.grade.enabled), s = (e) => ({
			"data-stgal-grade": o.value ? e?.key ?? "" : void 0,
			style: he(e)
		}), c = I(null), l = I(null);
		function u(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, kc))]);
		}
		async function d(e, t) {
			await Pn(), await u(t);
			let n = i.value.ghost, r = c.value;
			if (!n || n.token !== e || !r) return;
			let a = [];
			for (let e of Lt(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? l.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					a.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(a.map((e) => e.finished)).catch(() => null), i.value = Je(i.value, e);
		}
		let f = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (B(), q(X, null, [Y("div", {
			class: L(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [i.value.url ? (B(), q("div", {
			key: 0,
			class: L(["stgal-bg-img", `stgal-${e.variant}-bg`]),
			"data-stgal-grade": s(e.store.grade.value)["data-stgal-grade"],
			style: tn({
				backgroundImage: f(i.value.url),
				...s(e.store.grade.value).style
			})
		}, null, 14, Ec)) : G("", !0), i.value.ghost ? (B(), q("div", {
			key: i.value.ghost.token,
			ref_key: "ghostEl",
			ref: c,
			class: L(["stgal-bg-ghost", [`stgal-${e.variant}-bg`, { "stgal-bg-img": i.value.ghost.choice.effect !== "blinds" }]]),
			"data-stgal-transition": i.value.ghost.choice.effect,
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: tn({
				...i.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: f(i.value.ghost.url) },
				...s(i.value.ghost.grade).style
			})
		}, [i.value.ghost.choice.effect === "blinds" ? (B(!0), q(X, { key: 0 }, H(F(8), (e) => (B(), q("div", {
			key: e,
			class: "stgal-bg-stripe stgal-bg-img",
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: tn({
				backgroundImage: f(i.value.ghost.url),
				clipPath: F(Xe)(e - 1)
			})
		}, null, 12, Oc))), 128)) : G("", !0)], 14, Dc)) : G("", !0)], 2), i.value.ghost?.choice.effect === "black" ? (B(), q("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: l,
			class: L(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : G("", !0)], 64));
	}
}), jc = {
	key: 0,
	class: "stgal-adv-scene"
}, Mc = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], Nc = ["src", "alt"], Pc = { key: 2 }, Fc = {
	key: 5,
	class: "igs-dialog-layer"
}, Ic = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Lc = {
	key: 0,
	class: "igs-speaker"
}, Rc = ["data-igs-wait", "data-igs-typewriter"], zc = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Bc = ["data-igs-align"], Vc = /* @__PURE__ */ J({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Hn(Ss), r = n.ctx.dialogHidden, i = W(() => n.placement.value.dialog), o = W(() => n.align.value === "auto" ? void 0 : n.align.value), s = n.ctx.playback, c = I(null), l = po({
			store: t.store,
			settings: n.ctx.settings,
			playback: s,
			root: c,
			layout: "adv"
		}), u = l.seats;
		function d() {
			r.value ? r.value = !1 : s.advance();
		}
		let f = W(() => t.store.current.value), p = W(() => t.store.scene.value), m = W(() => {
			let e = f.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), h = W(() => s.typedParts(f.value)), g = W(() => s.isTyping.value), _ = W(() => a.value), v = I(null);
		U([v, _], ([e], t, n) => {
			let r = c.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = Tc(e), a = () => {
				let t = c.value;
				if (!t || !r) return;
				let n = parseFloat(getComputedStyle(e).getPropertyValue("--igs-skin-plate-rise")) || 0;
				r.style.setProperty("--stgal-dialog-clear", `${Math.max(0, Math.round(t.clientHeight - e.offsetTop + n))}px`);
			}, o = typeof ResizeObserver == "function" ? new ResizeObserver(a) : null;
			o?.observe(e), c.value && o?.observe(c.value), a(), n(() => {
				i.stop(), o?.disconnect();
			});
		}, { flush: "post" });
		function y() {
			let e = p.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let b = I(/* @__PURE__ */ new Set()), x = I(null), S = W(() => {
			let e = f.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (x.value = e.character), x.value;
		});
		function C(e) {
			let n = vr.value;
			if (!n || !e || e !== S.value || b.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function w(e, t) {
			b.value = /* @__PURE__ */ new Set([...b.value, e]), vr.value?.markFailed(e, t);
		}
		return (t, a) => (B(), q("div", Vn({
			ref_key: "rootEl",
			ref: c,
			class: "stgal-adv"
		}, F(l).rootAttrs.value, { onClick: d }), [
			Ln(Ac, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			y() ? (B(), q("div", jc, R(y()), 1)) : G("", !0),
			Ln(bn, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": F(u).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(l).onEnter,
				onLeave: F(l).onLeave
			}, {
				default: Mn(() => [(B(!0), q(X, null, H(F(u), ({ actor: t }) => (B(), q("div", Vn({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": m.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, F(l).seatAttrs(t), {
					"data-igs-tier": F(l).tierOf(t),
					"data-stgal-live2d": C(t) ? "" : void 0,
					style: F(l).spriteStyle(t)
				}), [C(t) ? (B(), Z(Cc, {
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
				])) : e.store.spriteUrl(t) ? (B(), q("img", {
					key: 1,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Nc)) : (B(), q("span", Pc, R(t), 1))], 16, Mc))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			f.value?.event.kind === "image" ? (B(), Z(Us, {
				key: 1,
				store: e.store,
				step: f.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : f.value?.event.kind === "item" ? (B(), Z(ec, {
				key: f.value.index,
				item: f.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : f.value?.event.kind === "challenge" ? (B(), Z(uc, {
				key: f.value.index,
				challenge: f.value.event,
				floor: f.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : f.value?.event.kind === "mahjong" ? (B(), Z(vc, {
				key: f.value.index,
				mahjong: f.value.event,
				floor: f.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : G("", !0),
			F(Go)(f.value?.event) && !F(r) ? (B(), q("div", Fc, [a[2] ||= Y("div", { class: "igs-dialog-gradient-veil" }, null, -1), Y("div", {
				ref_key: "dialogEl",
				ref: v,
				class: "igs-dialog",
				"data-igs-dialog-skin": _.value,
				"data-igs-has-speaker": m.value ? "1" : void 0,
				"data-igs-kind": f.value?.event.kind === "say" || f.value?.event.kind === "thought" || f.value?.event.kind === "narration" ? f.value.event.kind : void 0
			}, [
				m.value ? (B(), q("div", Lc, R(m.value), 1)) : G("", !0),
				Y("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": g.value ? "running" : "complete"
				}, [K(R(h.value[0]), 1), h.value[1] ? (B(), q("span", zc, R(h.value[1]), 1)) : G("", !0)], 8, Rc),
				a[1] ||= Y("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (B(), q("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": o.value,
					onClick: a[0] ||= z(() => {}, ["stop"])
				}, [(B(!0), q(X, null, H(i.value, (e) => (B(), Z(zs, {
					id: e.id,
					key: e.id,
					ctx: F(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Bc)) : G("", !0)
			], 8, Ic)])) : G("", !0)
		], 16));
	}
}), Hc = ["data-stacked", "data-has-art"], Uc = ["data-stgal-actor", "data-igs-tier"], Wc = ["src", "alt"], Gc = { key: 1 }, Kc = ["data-side"], qc = {
	key: 0,
	class: "stgal-nvl-name"
}, Jc = ["data-igs-typewriter"], Yc = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Xc = 32, Zc = /* @__PURE__ */ J({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Hn(Ss).ctx, r = n.playback, i = I(null), a = po({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = W(() => o.value.some(({ actor: e }) => t.store.spriteUrl(e))), c = I(null), l = I(!0), u = I(Xc), d = W(() => t.store.visibleSteps.value.indexOf(t.store.current.value) + 1), f = W(() => t.store.visibleSteps.value.slice(Math.max(0, d.value - u.value), d.value));
		function p() {
			let e = c.value;
			e && l.value && (e.scrollTop = e.scrollHeight);
		}
		function m() {
			l.value = !0, u.value = Xc, Pn(p);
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
			u.value += Xc, await Pn(), t.isConnected && !l.value && (e.scrollTop += t.getBoundingClientRect().top - n);
		}
		let g = new ResizeObserver(p);
		function _() {
			if (g.disconnect(), c.value) {
				g.observe(c.value);
				for (let e of c.value.children) g.observe(e);
				p();
			}
		}
		Bn(_), An(() => g.disconnect()), U(f, _, { flush: "post" }), U(t.store.chatEpoch, m), U(d, (e, t) => {
			e < t ? m() : l.value || (u.value += e - t);
		});
		function v(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		let y = W(() => t.store.current.value && v(t.store.current.value)), b = r.typedParts;
		return (t, n) => (B(), q("div", Vn({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, F(a).rootAttrs.value, {
			"data-stacked": e.store.nvlStacked.value ? "" : void 0,
			"data-has-art": s.value ? "" : void 0,
			onClick: n[0] ||= (e) => l.value && F(r).advance()
		}), [
			Ln(Ac, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			Ln(bn, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": F(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(a).onEnter,
				onLeave: F(a).onLeave
			}, {
				default: Mn(() => [(B(!0), q(X, null, H(F(o), ({ actor: t }) => (B(), q("div", Vn({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": y.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, F(a).seatAttrs(t), {
					"data-igs-tier": F(a).tierOf(t),
					style: F(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (B(), q("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Wc)) : (B(), q("span", Gc, R(t), 1))], 16, Uc))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			Y("div", {
				ref_key: "stream",
				ref: c,
				class: "stgal-nvl-stream",
				onScrollPassive: h
			}, [(B(!0), q(X, null, H(f.value, (t) => (B(), q("div", {
				key: t.index,
				"data-side": e.store.nvlSide(t),
				class: L(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [v(t) ? (B(), q("span", qc, R(v(t)), 1)) : G("", !0), t.event.kind === "image" ? (B(), Z(Us, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (B(), Z(ec, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (B(), Z(uc, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (B(), Z(vc, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (B(), q("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [K(R(F(b)(t)[0]), 1), F(b)(t)[1] ? (B(), q("span", Yc, R(F(b)(t)[1]), 1)) : G("", !0)], 8, Jc))], 10, Kc))), 128))], 544),
			l.value ? G("", !0) : (B(), q("button", {
				key: 0,
				type: "button",
				class: "stgal-nvl-return",
				onClick: z(m, ["stop"])
			}, "↓ 返回当前"))
		], 16, Hc));
	}
}), Qc = ["aria-valuemax", "aria-valuenow"], $c = /* @__PURE__ */ J({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = I(null), a = I(-1), o = W(() => a.value >= 0 ? a.value : n.index), s = W(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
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
		return (t, n) => (B(), q("div", {
			ref_key: "el",
			ref: i,
			class: L(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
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
			n[1] ||= Y("div", { class: "stgal-scrubber-track" }, null, -1),
			Y("div", {
				class: "stgal-scrubber-fill",
				style: tn({ width: s.value })
			}, null, 4),
			Y("div", {
				class: "stgal-scrubber-knob",
				style: tn({ left: s.value })
			}, null, 4),
			Y("div", {
				class: "stgal-scrubber-tip",
				style: tn({ left: s.value })
			}, R(o.value + 1) + " / " + R(e.total), 5)
		], 42, Qc));
	}
}), el = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge",
	"data-stgal-editing"
], tl = { class: "stgal-log-list" }, nl = {
	key: 0,
	class: "stgal-log-scene"
}, rl = [
	"data-read",
	"data-stgal-step",
	"onClick"
], il = [
	"data-stgal-av-step",
	"data-stgal-av-key",
	"data-stgal-picked"
], al = {
	key: 0,
	class: "stgal-log-cut",
	"aria-hidden": "true"
}, ol = [
	"data-stgal-kind",
	"onClick",
	"innerHTML"
], sl = { class: "stgal-log-body" }, cl = ["data-stgal-kind", "onClick"], ll = ["data-igs-typewriter"], ul = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, dl = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, fl = ["disabled"], pl = ["disabled"], ml = ["disabled"], hl = 1600, gl = 1.06, _l = /* @__PURE__ */ J({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Hn(Ss).ctx, r = n.playback, i = W(() => (La.value, n.settings.reader)), a = W(() => (Fa.value, n.settings.sprite.symbols)), o = W(() => s(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), c = W(() => me(t.store.steps.value, t.store.cursor.value, i.value.perTap)), l = (e) => e.step.index >= c.value && e.step.index <= t.store.cursor.value, u = (e) => !!e.speaker && !e.cont && (!e.step.isUser || i.value.userAvatar);
		function d(e) {
			let n = { "--stgal-log-hue": Mt(e.speaker) }, r = t.store.avatarImage(e.speaker, e.mood);
			if (!r.url) return {
				url: null,
				keys: null,
				style: n
			};
			let a = Ze(e.speaker, r.outfit, e.mood ? t.store.assets.moodGroup(e.mood) : "", r.own), o = so(r.baseUrl), s = en(r.author, o), c = ct(s, o?.aspect ?? 0, Ye(i.value.avatarStyle), At(ds(i.value), a)?.adjust ?? null), l = {
				...n,
				"--stgal-log-img": `url("${r.url.replace(/"/g, "%22")}")`,
				"--stgal-log-fs": String(c.size),
				"--stgal-log-fx": String(c.x),
				"--stgal-log-fy": String(c.y)
			};
			return s && o && o.aspect > 0 && Object.assign(l, {
				"--stgal-log-sym-x": String(c.symX),
				"--stgal-log-sym-xl": String(c.symXl),
				"--stgal-log-sym-y": String(c.symY)
			}), {
				url: r.url,
				keys: a,
				style: l
			};
		}
		let f = W(() => new Map(o.value.filter(u).map((e) => [e.step.index, d(e)]))), p = (e) => f.value.get(e.step.index) ?? {
			url: null,
			keys: null,
			style: {}
		};
		function m(e) {
			return !a.value.enabled || i.value.emotion === "off" || !u(e) || !e.mood ? null : je(e.mood, a.value.words);
		}
		let h = (e) => e.mood ? je(e.mood, a.value.words) ?? void 0 : void 0, g = W(() => o.value.filter((e) => m(e)).map((e) => e.step.index)), _ = I(/* @__PURE__ */ new Set()), v = /* @__PURE__ */ new Map();
		function y(e) {
			clearTimeout(v.get(e));
			let t = new Set(_.value);
			t.delete(e), _.value = t, Pn(() => requestAnimationFrame(() => {
				_.value = /* @__PURE__ */ new Set([..._.value, e]), v.set(e, setTimeout(() => {
					let t = new Set(_.value);
					t.delete(e), _.value = t, v.delete(e);
				}, hl));
			}));
		}
		function b(e) {
			let t = e.step.index;
			return {
				"is-loop": i.value.emotion === "loop" && g.value.slice(-2).includes(t) && !_.value.has(t),
				"is-once": _.value.has(t)
			};
		}
		U(() => t.store.arrival.value, (e) => {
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
				}, hs(t.keys, () => ({}));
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
				t.dist && hs(t.keys, (e) => ({ z: e.z * (r / t.dist) })), t.dist = r;
				return;
			}
			let n = (e.clientX - t.x) / t.unit, r = (e.clientY - t.y) / t.unit;
			hs(t.keys, (e) => ({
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
			t && (e.preventDefault(), hs(t.keys, (t) => ({ z: t.z * (e.deltaY < 0 ? gl : 1 / gl) })));
		}
		function A(e) {
			let t = $.value?.pick;
			t && hs(t, (t) => ({ z: t.z * e }));
		}
		function ee(e) {
			ps(n.host, n.settings, e);
		}
		An(() => {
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
		let M = W(() => {
			let e = t.store.current.value;
			return e ? t.store.pagesByFloor.value.get(e.floor) ?? [] : [];
		}), re = W(() => Math.max(0, M.value.indexOf(t.store.cursor.value)));
		function N(e) {
			let n = M.value[e];
			n !== void 0 && t.store.go(n);
		}
		let ie = I(null);
		return U(() => [t.store.cursor.value, o.value.length], async () => {
			await Pn();
			let e = ie.value;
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
		}), (t, n) => (B(), q("div", {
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
			Ln(Ac, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[7] ||= Y("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			i.value.scrubber && M.value.length > 1 ? (B(), Z($c, {
				key: 0,
				index: re.value,
				total: M.value.length,
				onSeek: N
			}, null, 8, ["index", "total"])) : G("", !0),
			Y("div", {
				ref_key: "scrollEl",
				ref: ie,
				class: "stgal-log-scroll"
			}, [Y("div", tl, [(B(!0), q(X, null, H(o.value, (t) => (B(), q(X, { key: t.step.index }, [t.scene ? (B(), q("div", nl, R(t.scene), 1)) : G("", !0), Y("div", {
				class: L(["stgal-log-row", {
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
			}, [u(t) ? (B(), q("span", {
				key: 0,
				class: L(["stgal-log-av", { "stgal-log-av-letter": !p(t).url }]),
				style: tn(p(t).style),
				"data-stgal-av-step": p(t).url ? t.step.index : void 0,
				"data-stgal-av-key": p(t).keys?.own,
				"data-stgal-picked": S(t) ? "" : void 0
			}, [p(t).url ? (B(), q("span", al)) : (B(), q(X, { key: 1 }, [K(R(t.speaker.slice(0, 1)), 1)], 64)), m(t) ? (B(), q("span", {
				key: 2,
				class: L(["stgal-fx-symbol", b(t)]),
				"data-stgal-kind": m(t),
				"aria-hidden": "true",
				onClick: (e) => x(t, e),
				innerHTML: F(bt)[m(t)]
			}, null, 10, ol)) : G("", !0)], 14, il)) : G("", !0), Y("div", sl, [t.speaker && !t.cont ? (B(), q("span", {
				key: 0,
				class: "stgal-log-name",
				style: tn({ "--stgal-log-hue": F(Mt)(t.speaker) })
			}, [Y("b", null, R(t.speaker), 1), i.value.chip && t.mood ? (B(), q("span", {
				key: 0,
				class: "stgal-log-chip",
				"data-stgal-kind": h(t),
				onClick: (e) => x(t, e)
			}, R(t.mood), 9, cl)) : G("", !0)], 4)) : G("", !0), t.step.event.kind === "image" ? (B(), Z(Us, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (B(), Z(ec, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (B(), Z(uc, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (B(), Z(vc, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (B(), q("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [K(R(te(t)[0]), 1), te(t)[1] ? (B(), q("span", ul, R(te(t)[1]), 1)) : G("", !0)], 8, ll))])], 10, rl)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (B(), q("div", dl, "生成中…")) : G("", !0)])], 512),
			F($) ? (B(), q("div", {
				key: 1,
				class: "stgal-log-edit-bar",
				onClick: n[5] ||= z(() => {}, ["stop"])
			}, [
				n[6] ||= Y("span", null, "拖动头像取景", -1),
				Y("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-out",
					disabled: !F($).pick,
					"aria-label": "缩小",
					onClick: n[0] ||= (e) => A(1 / gl)
				}, "－", 8, fl),
				Y("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-in",
					disabled: !F($).pick,
					"aria-label": "放大",
					onClick: n[1] ||= (e) => A(gl)
				}, "＋", 8, pl),
				Y("button", {
					type: "button",
					"data-stgal-av-edit": "reset",
					disabled: !F($).pick,
					title: "去掉选中头像的手调，回到自动取景",
					onClick: n[2] ||= (e) => F(gs)()
				}, "重置", 8, ml),
				Y("button", {
					type: "button",
					"data-stgal-av-edit": "cancel",
					onClick: n[3] ||= (e) => ee(!1)
				}, "取消"),
				Y("button", {
					type: "button",
					"data-stgal-av-edit": "save",
					onClick: n[4] ||= (e) => ee(!0)
				}, "保存")
			])) : G("", !0)
		], 40, el));
	}
}), vl = { class: "row" }, yl = ["value"], bl = { class: "well" }, xl = ["src", "alt"], Sl = { key: 1 }, Cl = {
	adv: "ADV",
	nvl: "电脑 NVL",
	compact: "手机 NVL（横 / 竖）",
	head: "头部",
	start: "起镜特写"
}, wl = /*@__PURE__*/ J({
	__name: "FramePreview",
	props: /*@__PURE__*/ In({
		url: {},
		baseUrl: {},
		author: {},
		player: {},
		edges: {}
	}, {
		modelValue: { default: "adv" },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = Nn(e, "modelValue"), r = I(), i;
		function a() {
			i?.cancel(), i = void 0;
		}
		An(a);
		function o() {
			a();
			let e = r.value, o = so(t.baseUrl);
			if (!e || !o || uo() || !e.animate) {
				n.value = "head";
				return;
			}
			let s = e.parentElement, c = e.getBoundingClientRect();
			if (!c.height) return;
			let l = s.style.cssText, u = ["start", "head"].map((n) => {
				for (let [e, r] of Object.entries(Qt(o, t.author, t.player, t.edges, n))) s.style.setProperty(e, r);
				let r = e.getBoundingClientRect();
				return s.style.cssText = l, {
					transform: `translate(${r.left - c.left}px, ${r.top - c.top}px) scale(${r.height / c.height})`,
					transformOrigin: "0 0"
				};
			});
			i = e.animate([...u, {
				transform: "none",
				transformOrigin: "0 0"
			}], {
				duration: 2300,
				easing: "ease-in-out"
			});
		}
		return U([
			n,
			() => t.url,
			() => t.author,
			() => t.player
		], a, { deep: !0 }), (t, i) => (B(), q(X, null, [
			Y("label", vl, [i[1] ||= Y("strong", null, "个人预览", -1), V(Y("select", {
				"onUpdate:modelValue": i[0] ||= (e) => n.value = e,
				"aria-label": "取景模式"
			}, [(B(), q(X, null, H(Cl, (e, t) => Y("option", {
				key: t,
				value: t
			}, R(e), 9, yl)), 64))], 512), [[xn, n.value]])]),
			Y("div", bl, [e.url && e.baseUrl ? (B(), q("div", {
				key: 0,
				class: L(["slot", n.value])
			}, [Y("div", {
				class: "stgal-frame-viewport",
				style: tn(F(Qt)(F(so)(e.baseUrl), e.author, e.player, e.edges, n.value))
			}, [Y("img", {
				ref_key: "preview",
				ref: r,
				class: "stgal-framed-image",
				src: e.url,
				alt: `${Cl[n.value]}取景预览`,
				draggable: "false"
			}, null, 8, xl)], 4)], 2)) : (B(), q("span", Sl, "正在读取基准图…"))]),
			Y("button", {
				type: "button",
				onClick: o
			}, "预览运镜 · 起镜 → 头部")
		], 64));
	}
}), Tl = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, El = /*#__PURE__*/ Tl(wl, [["__scopeId", "data-v-d840c532"]]), Dl = { class: "editor" }, Ol = {
	class: "choices pane-picker",
	role: "group",
	"aria-label": "取景工作区"
}, kl = ["aria-pressed"], Al = ["aria-pressed"], jl = ["data-pane"], Ml = { "aria-label": "作者取景" }, Nl = { class: "row" }, Pl = ["value"], Fl = { class: "well" }, Il = ["src"], Ll = {
	key: 1,
	role: "status"
}, Rl = {
	class: "choices",
	role: "group",
	"aria-label": "框选区域"
}, zl = [
	"aria-pressed",
	"aria-label",
	"onClick"
], Bl = { class: "row" }, Vl = { "aria-live": "polite" }, Hl = {
	key: 0,
	open: ""
}, Ul = [
	"min",
	"max",
	"value",
	"aria-valuetext",
	"onInput"
], Wl = { "aria-label": "预览与玩家调节" }, Gl = {
	class: "choices",
	role: "group",
	"aria-label": "玩家调节布局"
}, Kl = ["aria-pressed"], ql = ["aria-pressed"], Jl = [
	"onUpdate:modelValue",
	"min",
	"max",
	"aria-valuetext"
], Yl = { class: "row" }, Xl = { "aria-label": "边缘处理" }, Zl = { class: "row" }, Ql = ["value"], $l = {
	key: 0,
	class: "pair"
}, eu = [
	"onUpdate:modelValue",
	"max",
	"aria-valuetext"
], tu = /*#__PURE__*/ Tl(/* @__PURE__ */ J({
	__name: "FrameEditor",
	props: {
		url: {},
		baseUrl: {},
		author: {},
		player: {},
		edges: {}
	},
	setup(e) {
		let t = e, n = {
			auto: "自动",
			full: "全身",
			cowboy: "大腿以上",
			upper: "上半身",
			bust: "胸像",
			close: "特写",
			custom: "自定义"
		}, r = {
			head: "头部",
			upper: "上半身",
			start: "起镜区"
		}, i = {
			x: "左距",
			y: "顶距",
			w: "宽度",
			h: "高度"
		}, a = {
			x: "水平",
			y: "垂直",
			zoom: "缩放"
		}, o = {
			raw: "原边",
			fade: "渐隐",
			blur: "模糊"
		}, s = {
			bottom: "底部",
			side: "两侧"
		}, c = I("author"), l = I("head"), u = I("adv"), d = I("adv"), f = W(() => t.player[d.value]), p = W(() => t.author[l.value]), m = I(!1);
		U(u, (e) => {
			e === "adv" && (d.value = "adv"), (e === "nvl" || e === "compact") && (d.value = "nvl");
		});
		function h(e) {
			d.value = e, (e !== "nvl" || u.value !== "compact") && (u.value = e);
		}
		let g = I();
		U([
			() => t.baseUrl,
			() => t.url,
			() => t.author,
			l
		], () => {
			g.value = void 0;
		}), U(() => t.baseUrl, () => {
			m.value = !1;
		});
		let _ = W(() => {
			let e = g.value?.box ?? p.value;
			if (e) return {
				left: `${e.x * 100}%`,
				top: `${e.y * 100}%`,
				width: `${e.w * 100}%`,
				height: `${e.h * 100}%`
			};
		});
		function v(e) {
			let t = e.currentTarget.getBoundingClientRect(), n = (e) => Math.max(0, Math.min(1, e));
			return {
				x: n((e.clientX - t.left) / t.width),
				y: n((e.clientY - t.top) / t.height)
			};
		}
		function y(e) {
			e.button === 0 && e.isPrimary && !g.value && (e.currentTarget.setPointerCapture(e.pointerId), g.value = {
				id: e.pointerId,
				...v(e)
			});
		}
		function b(e) {
			let t = g.value;
			if (!t || t.id !== e.pointerId) return;
			let { x: n, y: r } = v(e);
			t.box = {
				x: Math.min(n, t.x),
				y: Math.min(r, t.y),
				w: Math.abs(n - t.x),
				h: Math.abs(r - t.y)
			};
		}
		function x(e) {
			if (g.value?.id === e.pointerId) {
				if (e.type === "pointerup") {
					b(e);
					let n = g.value.box;
					n && n.w >= .01 && n.h >= .01 && (t.author[l.value] = n);
				}
				g.value = void 0;
			}
		}
		function S() {
			g.value = void 0, delete t.author[l.value];
		}
		function C(e, t) {
			let n = {
				x: e.w,
				y: e.h,
				w: e.x,
				h: e.y
			};
			return Math.floor((1 - n[t]) * 1e3 + 1e-7);
		}
		function w(e, t) {
			p.value && (p.value[e] = t.target.valueAsNumber / 1e3);
		}
		return (g, v) => (B(), q("div", Dl, [
			Y("div", Ol, [Y("button", {
				type: "button",
				"aria-pressed": c.value === "author",
				onClick: v[0] ||= (e) => c.value = "author"
			}, "作者框选", 8, kl), Y("button", {
				type: "button",
				"aria-pressed": c.value === "player",
				onClick: v[1] ||= (e) => c.value = "player"
			}, "预览与校准", 8, Al)]),
			Y("div", {
				class: "pair workspace",
				"data-pane": c.value
			}, [Y("section", Ml, [
				Y("label", Nl, [v[12] ||= Y("strong", null, "原图镜别", -1), V(Y("select", { "onUpdate:modelValue": v[2] ||= (t) => e.author.shot = t }, [(B(), q(X, null, H(n, (e, t) => Y("option", {
					key: t,
					value: t
				}, R(e), 9, Pl)), 64))], 512), [[xn, e.author.shot]])]),
				Y("div", Fl, [e.baseUrl && !m.value ? (B(), q("div", {
					key: e.baseUrl,
					class: "surface",
					onPointerdown: z(y, ["prevent"]),
					onPointermove: b,
					onPointerup: x,
					onPointercancel: x,
					onLostpointercapture: x
				}, [Y("img", {
					src: e.baseUrl,
					alt: "立绘原图",
					draggable: "false",
					onError: v[3] ||= (e) => m.value = !0
				}, null, 40, Il), _.value ? (B(), q("span", {
					key: 0,
					class: "outline",
					style: tn(_.value)
				}, null, 4)) : G("", !0)], 32)) : (B(), q("span", Ll, R(m.value ? "原图加载失败" : "暂无原图"), 1))]),
				Y("div", Rl, [(B(), q(X, null, H(r, (t, n) => Y("button", {
					key: n,
					type: "button",
					"aria-pressed": l.value === n,
					"aria-label": `${t}，${e.author[n] ? "已框选" : "自动"}`,
					onClick: (e) => l.value = n
				}, R(t) + R(e.author[n] ? " ✓" : ""), 9, zl)), 64))]),
				v[14] ||= Y("small", null, "在原图拖出矩形，或用下方控件设置范围。", -1),
				Y("div", Bl, [Y("span", Vl, R(r[l.value]) + " · " + R(p.value ? "手动" : "自动"), 1), p.value ? (B(), q("button", {
					key: 0,
					type: "button",
					onClick: S
				}, "恢复自动")) : (B(), q("button", {
					key: 1,
					type: "button",
					onClick: v[4] ||= (t) => e.author[l.value] = {
						x: .25,
						y: .1,
						w: .5,
						h: .5
					}
				}, "手动设置"))]),
				p.value ? (B(), q("details", Hl, [v[13] ||= Y("summary", null, "微调选区", -1), (B(), q(X, null, H(i, (e, t) => Y("label", {
					key: t,
					class: "slider"
				}, [
					K(R(e) + " ", 1),
					Y("input", {
						type: "range",
						min: t === "w" || t === "h" ? 10 : 0,
						max: C(p.value, t),
						value: Math.round(p.value[t] * 1e3),
						"aria-valuetext": `${(p.value[t] * 100).toFixed(1)}%`,
						onInput: (e) => w(t, e)
					}, null, 40, Ul),
					Y("span", null, R((p.value[t] * 100).toFixed(1)) + "%", 1)
				])), 64))])) : G("", !0)
			]), Y("section", Wl, [
				Ln(El, Vn({
					modelValue: u.value,
					"onUpdate:modelValue": v[5] ||= (e) => u.value = e
				}, t), null, 16, ["modelValue"]),
				Y("div", Gl, [Y("button", {
					type: "button",
					"aria-pressed": d.value === "adv",
					onClick: v[6] ||= (e) => h("adv")
				}, "ADV 调节", 8, Kl), Y("button", {
					type: "button",
					"aria-pressed": d.value === "nvl",
					onClick: v[7] ||= (e) => h("nvl")
				}, "NVL 调节", 8, ql)]),
				(B(), q(X, null, H(a, (e, t) => Y("label", {
					key: t,
					class: "slider"
				}, [
					K(R(e) + " ", 1),
					V(Y("input", {
						"onUpdate:modelValue": (e) => f.value[t] = e,
						type: "range",
						min: t === "zoom" ? 50 : -50,
						max: t === "zoom" ? 200 : 50,
						"aria-valuetext": `${f.value[t]}%`
					}, null, 8, Jl), [[
						Cn,
						f.value[t],
						void 0,
						{ number: !0 }
					]]),
					Y("span", null, R(f.value[t]) + "%", 1)
				])), 64)),
				Y("div", Yl, [Y("label", null, [V(Y("input", {
					"onUpdate:modelValue": v[8] ||= (e) => f.value.fixed = e,
					type: "checkbox"
				}, null, 512), [[Dn, f.value.fixed]]), v[15] ||= K(" 固定并覆盖自动取景", -1)]), Y("button", {
					type: "button",
					onClick: v[9] ||= (e) => Object.assign(f.value, {
						x: 0,
						y: 0,
						zoom: 100,
						fixed: !1
					})
				}, "还原 " + R(d.value.toUpperCase()), 1)])
			])], 8, jl),
			Y("section", Xl, [Y("div", Zl, [Y("label", null, [v[16] ||= Y("strong", null, "全局柔边", -1), V(Y("select", { "onUpdate:modelValue": v[10] ||= (t) => e.edges.mode = t }, [(B(), q(X, null, H(o, (e, t) => Y("option", {
				key: t,
				value: t
			}, R(e), 9, Ql)), 64))], 512), [[xn, e.edges.mode]])]), Y("button", {
				type: "button",
				onClick: v[11] ||= (t) => Object.assign(e.edges, {
					mode: "fade",
					bottom: 9,
					side: 4
				})
			}, "还原边缘")]), e.edges.mode === "raw" ? G("", !0) : (B(), q("div", $l, [(B(), q(X, null, H(s, (t, n) => Y("label", {
				key: n,
				class: "slider"
			}, [
				K(R(t) + " ", 1),
				V(Y("input", {
					"onUpdate:modelValue": (t) => e.edges[n] = t,
					type: "range",
					min: "0",
					max: n === "bottom" ? 35 : 20,
					"aria-valuetext": `${e.edges[n]}%`
				}, null, 8, eu), [[
					Cn,
					e.edges[n],
					void 0,
					{ number: !0 }
				]]),
				Y("span", null, R(e.edges[n]) + "%", 1)
			])), 64))]))])
		]));
	}
}), [["__scopeId", "data-v-77a62caf"]]), nu = { class: "frame-panel" }, ru = { key: 0 }, iu = { class: "frame-actions" }, au = ["disabled"], ou = ["value"], su = ["disabled"], cu = ["value"], lu = ["disabled"], uu = ["disabled"], du = { key: 1 }, fu = { class: "frame-save" }, pu = { role: "status" }, mu = ["disabled"], hu = ["disabled"], gu = /*#__PURE__*/ Tl(/* @__PURE__ */ J({
	__name: "FramingPanel",
	props: {
		store: {},
		settings: {},
		host: {}
	},
	setup(e) {
		let t = W(e.store.assets.spriteGroups), n = I(""), r = I(""), i = W(() => t.value.find((e) => e.id === n.value) ?? t.value[0]), a = I(!1), o = W(() => i.value ? $t(i.value.character, i.value.outfit, r.value) : ""), s = W(() => a.value ? c.value : i.value && e.store.assets.urlOf(i.value.pack, i.value.base).url), c = W(() => {
			let t = i.value;
			return t && e.store.assets.urlOf(t.pack, t.slots[r.value] || t.base).url;
		}), l = I(Jt(null)), u = I(Zt()), d = I(Wt()), f = I(""), p = I(!1), m = I();
		function h() {
			let t = i.value;
			t && (g(), u.value = Zt(e.settings.reader.frames[t.id]), d.value = Wt(e.settings.reader.edges), f.value = "");
		}
		function g() {
			let e = i.value;
			if (!e) return;
			f.value = "";
			let t = e.pack.library.frames?.[o.value];
			a.value = !!t, m.value = t ?? e.pack.library.frames?.[e.key], l.value = Jt(m.value);
		}
		U(r, () => {
			(a.value || i.value?.pack.library.frames?.[o.value]) && g();
		}), U(() => i.value?.id, (e) => {
			e && (n.value = e, r.value = Object.keys(i.value.slots).find((e) => i.value.slots[e] === i.value.base) ?? "", h());
		}, { immediate: !0 });
		async function _() {
			let t = i.value;
			if (!t || p.value) return;
			p.value = !0;
			let n = a.value ? o.value : t.key, r = Jt(l.value), s = Zt(u.value), c = Wt(d.value);
			try {
				(a.value && !m.value || JSON.stringify(Jt(m.value)) !== JSON.stringify(r)) && (await dn(t.pack, n, m.value, r), m.value = r), e.settings.reader.frames[t.id] = s, e.settings.reader.edges = c, P(e.host), Fa.value++, f.value = "已保存";
			} catch (e) {
				f.value = String(e);
			} finally {
				p.value = !1;
			}
		}
		async function v() {
			if (i.value && !p.value) {
				p.value = !0;
				try {
					m.value && await dn(i.value.pack, o.value, m.value, void 0), g(), f.value = "已恢复跟随造型";
				} catch (e) {
					f.value = String(e);
				} finally {
					p.value = !1;
				}
			}
		}
		function y() {
			m.value = void 0, a.value = !0, f.value = "仅为此差分编辑作者标记。玩家校准仍由同造型共用。";
		}
		return (e, o) => (B(), q("div", nu, [i.value ? (B(), q(X, { key: 1 }, [
			Y("div", iu, [
				V(Y("select", {
					"onUpdate:modelValue": o[0] ||= (e) => n.value = e,
					"aria-label": "图包人物与造型",
					disabled: p.value
				}, [(B(!0), q(X, null, H(t.value, (e) => (B(), q("option", {
					key: e.id,
					value: e.id
				}, R(e.pack.characterName) + " · " + R(e.character) + " / " + R(e.outfit || "原装"), 9, ou))), 128))], 8, au), [[xn, n.value]]),
				V(Y("select", {
					"onUpdate:modelValue": o[1] ||= (e) => r.value = e,
					disabled: p.value,
					"aria-label": "预览差分"
				}, [(B(!0), q(X, null, H(i.value.slots, (e, t) => (B(), q("option", {
					key: t,
					value: t
				}, R(t || "默认"), 9, cu))), 128))], 8, su), [[xn, r.value]]),
				a.value ? (B(), q("button", {
					key: 0,
					type: "button",
					disabled: p.value,
					onClick: v
				}, R(m.value ? "删除独立标记并跟随造型" : "取消独立框选"), 9, lu)) : (B(), q("button", {
					key: 1,
					type: "button",
					disabled: p.value,
					onClick: y
				}, "此差分单独框选", 8, uu))
			]),
			Y("p", null, R(a.value ? "独立差分" : "造型共用") + " · 切换前请先保存。框选写入本地图包，校准仅自己可见。", 1),
			c.value && s.value ? (B(), Z(tu, {
				key: i.value.id,
				url: c.value,
				"base-url": s.value,
				author: l.value,
				player: u.value,
				edges: d.value
			}, null, 8, [
				"url",
				"base-url",
				"author",
				"player",
				"edges"
			])) : (B(), q("p", du, "正在读取图包，请确认基准图和差分文件可用。")),
			Y("footer", fu, [
				Y("span", pu, R(f.value), 1),
				Y("button", {
					type: "button",
					disabled: p.value,
					onClick: h
				}, "撤销修改", 8, mu),
				Y("button", {
					class: "primary",
					type: "button",
					disabled: p.value || !c.value,
					onClick: _
				}, "保存取景", 8, hu)
			])
		], 64)) : (B(), q("p", ru, "当前聊天没有可用立绘。请先在「素材」导入图包，或使用立绘工坊。"))]));
	}
}), [["__scopeId", "data-v-7aea40b9"]]);
// src/ui/playback-panel.ts
function _u(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function vu() {
	let e = Xa.value, t = rs.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(os).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${_u("typeSpeed", "打字速度", Ba, e.typeSpeed)}
        ${_u("autoSpeed", "自动播放速度", Ha, e.autoSpeed)}
        ${_u("skipMode", "跳过", Wa, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function yu(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Za({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
var bu = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function xu(e) {
	let t = e.choices, n = De.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`, i = (e, n) => `<option value="${e}" ${t.position === e ? "selected" : ""}>${n}</option>`, a = (e, n) => `<label class="checkbox_label"><input type="checkbox" data-stgal-choice="${e}" ${t[e] ? "checked" : ""}><span>${n}</span></label>`;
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
            <textarea class="text_pole" rows="3" data-stgal-choice="quickActions" placeholder="观察四周&#10;离开这里">${bu(t.quickActions.join("\n"))}</textarea>
        </label>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。装了数据库插件且有「选项 / 选项表 / 行动选项 / 检定建议表」时以表为准；检定建议表的骰子命令经骰子系统判定。</small>
    `;
}
function Su(e, t, n) {
	t.choices = tt({
		...t.choices,
		...n
	}), P(e), Ia.value++;
}
function Cu(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" || i === "widthFollowsText" || i === "itemButton" ? Su(t, n, { [i]: r.checked }) : i === "clickAction" ? Su(t, n, { clickAction: r.value }) : i === "fontSize" ? Su(t, n, { fontSize: Number(r.value) }) : i === "position" ? Su(t, n, { position: r.value }) : i === "quickActions" && (Su(t, n, { quickActions: Re(r.value) }), r.value = n.choices.quickActions.join("\n"));
	});
}
// src/ui/stage-panel.ts
var wu = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function Tu(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Eu(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function Du(e, t = !0) {
	let n = Qe(e.sprite, e.scene);
	return [...r, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${rt[e]}</option>`).join("");
}
function Ou(e) {
	let t = e.transition, n = [["off", "关"], ...ht.map((e) => [e, wt[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join(""), r = He.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${st[e]}</option>`).join(""), i = e.grade, a = Be.map((e) => `<option value="${e}" ${i.strength === e ? "selected" : ""}>${Ft[e]}</option>`).join("");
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
            ${Eu("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", e.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${Eu("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", e.titleCard.onLocation)}
                ${Eu("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", e.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${Eu("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${Eu("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function ku(e, t) {
	return `<input type="range" min="0" max="1" step="0.05" value="${t}" ${e}>`;
}
function Au(e) {
	return Ve.map((t) => `<option value="${t}" ${t === e ? "selected" : ""}>${Ot[t]}</option>`).join("");
}
function ju(e) {
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="sound">
            ${Eu("data-stgal-sound=\"enabled\"", "<b>音效</b>（总开关）", e.enabled)}
            <div class="stgal-settings-row"><span>总音量</span>${ku("data-stgal-sound=\"volume\"", e.volume)}</div>
            ${Eu("data-stgal-sound=\"fx\"", "演出音效（获得物品、过场标题卡）", e.fx.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${ku("data-stgal-sound=\"fxVolume\"", e.fx.volume)}</div>
            ${Eu("data-stgal-sound=\"ui\"", "界面音效（翻页、选项、设置开合，音色跟皮肤）", e.ui.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${ku("data-stgal-sound=\"uiVolume\"", e.ui.volume)}</div>
            ${Eu("data-stgal-sound=\"typing\"", "打字音（打字机不是「瞬间」时逐字响）", e.typing.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${ku("data-stgal-sound=\"typingVolume\"", e.typing.volume)}</div>
            <div class="stgal-settings-row stgal-settings-sub"><span>台词音色</span><select class="text_pole" data-stgal-sound="dialogue">${Au(e.typing.dialogue)}</select></div>
            <div class="stgal-settings-row stgal-settings-sub"><span>旁白音色</span><select class="text_pole" data-stgal-sound="narration">${Au(e.typing.narration)}</select></div>
            <small class="stgal-settings-hint">只在演出打开、页面在前台时出声；系统开了「减少动态效果」时不出声。档位「推荐」「全开」打开演出与界面音效，「轻量」「全部关闭」关掉；打字音不跟档位。场景 BGM 的音量在模块里单独设。</small>
        </div>`;
}
function Mu(e) {
	let t = e.sprite, n = ae.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${at[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${Tu(t.actions.words[e].join("，"))}">
        </div>`).join(""), r = v.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${A[e]}</span>
            <input type="text" class="text_pole" data-stgal-symbol-words="${e}" value="${Tu(t.symbols.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>世界观</span>
            <select class="text_pole" data-stgal-stage="worldview">${g.map((t) => `<option value="${t}" ${e.worldview === t ? "selected" : ""}>${O[t]}</option>`).join("")}</select>
        </div>
        <small class="stgal-settings-hint">故事发生的时代 / 题材：换过场标题卡与物品卡的样子（古代出宣纸竖幅），并告诉模型用这个时代的说法。角色卡或图包清单写了世界观时以它们为准，这里是都没写时用的。</small>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${Du(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${wu.map(([e, n]) => Eu(`data-stgal-sprite-motion="${e}"`, n, t.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${Eu("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", t.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${n}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="symbols">
            ${Eu("data-stgal-sprite=\"symbols\"", "<b>情绪符号</b>（说话人的表情词命中词表就出一枚漫画符号，目前在纵向头像旁）", t.symbols.enabled)}
            <details>
                <summary>词表</summary>
                ${r}
                <small class="stgal-settings-hint">只认表情词本身（精确匹配）；同一个词写在几张表里时排在前面的符号优先。清空一张表就不再出那种符号。</small>
                <button type="button" class="menu_button" data-stgal-symbol-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${Eu("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", t.plantFeet)}
        ${Ou(e.scene)}
        ${ju(e.sound)}
    `;
}
function Nu(e, t, n) {
	n.sprite && (t.sprite = Ce(n.sprite)), n.scene && (t.scene = _t(n.scene)), n.sound && (t.sound = Ie(n.sound)), n.worldview !== void 0 && (t.worldview = vt(n.worldview), Zr(e, t)), P(e), Fa.value++;
}
function Pu(e, t, n) {
	let r = () => {
		e.innerHTML = Mu(n);
	}, i = (e, i = !1) => {
		Nu(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = Du(n, !1), t.value = Qe(n.sprite, n.scene));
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
					sprite: M(r, e),
					scene: kt(a, e),
					sound: $e(n.sound, e)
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
						[u]: be(t.value)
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
				[d]: be(t.value)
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
				words: D()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"symbols\"] details")?.setAttribute("open", "")) : r.closest("[data-stgal-sprite-words-reset]") && (i({ sprite: {
			...a,
			actions: {
				...a.actions,
				words: ce()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"actions\"] details")?.setAttribute("open", ""));
	});
}
// src/ui/draw-panel.ts
function Fu(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Iu(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Fu(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Fu(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Fu(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Fu(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Lu(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Jn()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Fu(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = nr();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Zn(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Fu(e.version)} 可用 · 白名单 ${Fu(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = nr();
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
			await er(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await Xn(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Fu(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = ut({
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
			let r = await or(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && gn(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Fu(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), Xn(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = ut({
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
// src/ui/studio/MaskBoard.vue?vue&type=script&setup=true&lang.ts
var Ru = { class: "canvas-tools" }, zu = { key: 0 }, Bu = ["aria-pressed"], Vu = ["aria-pressed"], Hu = { key: 0 }, Uu = ["src"], Wu = /*#__PURE__*/ Tl(/* @__PURE__ */ J({
	__name: "MaskBoard",
	props: {
		source: {},
		diameter: {},
		restore: { type: Boolean }
	},
	emits: [
		"begin",
		"move",
		"finish"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = I(), o = I(), s = I("grid"), c = I(""), l = I(!1), u = I(!1), d = I(1), f = I(0), p = I(0), m = I(), h = W(() => `translate(${f.value}px,${p.value}px) scale(${d.value})`), g;
		function _() {
			d.value = 1, f.value = p.value = 0, m.value = void 0;
		}
		U(() => r.source, (e, t, n) => {
			if (_(), l.value = u.value = !1, !e) return;
			let r = URL.createObjectURL(e);
			c.value = r, n(() => URL.revokeObjectURL(r));
		});
		function v(e, t) {
			let n = o.value.getBoundingClientRect(), r = t ? t.clientX - n.left - n.width / 2 : 0, i = t ? t.clientY - n.top - n.height / 2 : 0, a = Math.max(1, Math.min(8, d.value * e));
			if (a === 1) return _();
			f.value = r + (f.value - r) * a / d.value, p.value = i + (p.value - i) * a / d.value, d.value = a, m.value = void 0;
		}
		function y(e) {
			e.isPrimary && r.source && (o.value.focus({ preventScroll: !0 }), u.value || e.button === 1 ? (o.value.setPointerCapture(e.pointerId), g = {
				id: e.pointerId,
				x: e.clientX - f.value,
				y: e.clientY - p.value
			}) : !l.value && e.target === a.value && i("begin", e));
		}
		function b(e) {
			if (g?.id === e.pointerId) {
				f.value = e.clientX - g.x, p.value = e.clientY - g.y;
				return;
			}
			let t = a.value;
			if (e.target !== t || u.value || l.value || !r.source) {
				m.value = void 0;
				return;
			}
			let n = o.value.getBoundingClientRect();
			m.value = {
				left: `${e.clientX - n.left}px`,
				top: `${e.clientY - n.top}px`,
				width: `${r.diameter * t.getBoundingClientRect().width / t.width}px`
			}, i("move", e);
		}
		function x(e) {
			g?.id === e.pointerId ? g = void 0 : i("finish", e), m.value = void 0;
		}
		return t({ surface: a }), (t, n) => (B(), q("section", Ru, [e.source ? (B(), q("nav", zu, [
			Y("button", {
				type: "button",
				"aria-label": "缩小",
				onClick: n[0] ||= (e) => v(.8)
			}, "−"),
			Y("button", {
				type: "button",
				title: "重置视图",
				onClick: _
			}, R(Math.round(d.value * 100)) + "%", 1),
			Y("button", {
				type: "button",
				"aria-label": "放大",
				onClick: n[1] ||= (e) => v(1.25)
			}, "＋"),
			Y("button", {
				type: "button",
				"aria-pressed": u.value,
				onClick: n[2] ||= (e) => u.value = !u.value
			}, "平移", 8, Bu),
			Y("button", {
				type: "button",
				"aria-pressed": l.value,
				onClick: n[3] ||= (e) => l.value = !l.value
			}, R(l.value ? "返回成品" : "对照原图"), 9, Vu),
			V(Y("select", {
				"onUpdate:modelValue": n[4] ||= (e) => s.value = e,
				"aria-label": "检查底色"
			}, [...n[7] ||= [
				Y("option", { value: "grid" }, "棋盘格", -1),
				Y("option", { value: "dark" }, "深底", -1),
				Y("option", { value: "light" }, "浅底", -1)
			]], 512), [[xn, s.value]])
		])) : G("", !0), Y("div", {
			ref_key: "board",
			ref: o,
			tabindex: "0",
			class: L(["board", [s.value, { hand: u.value }]]),
			onWheel: n[5] ||= (t) => e.source && !(t.ctrlKey || t.metaKey) && (t.preventDefault(), v(t.deltaY < 0 ? 1.12 : 1 / 1.12, t)),
			onPointerdown: z(y, ["prevent"]),
			onPointermove: b,
			onPointerup: x,
			onPointercancel: x,
			onLostpointercapture: x,
			onPointerleave: n[6] ||= (e) => m.value = void 0
		}, [
			e.source ? G("", !0) : (B(), q("span", Hu, "选择本地立绘，或读取已有差分")),
			V(Y("canvas", {
				ref_key: "surface",
				ref: a,
				style: tn({ transform: h.value }),
				"aria-label": "透明遮罩"
			}, null, 4), [[kn, e.source && !l.value]]),
			l.value ? (B(), q("img", {
				key: 1,
				src: c.value,
				style: tn({ transform: h.value }),
				draggable: "false",
				alt: "原始图片"
			}, null, 12, Uu)) : G("", !0),
			m.value ? (B(), q("i", {
				key: 2,
				style: tn(m.value),
				class: L({ restore: e.restore })
			}, null, 6)) : G("", !0)
		], 34)]));
	}
}), [["__scopeId", "data-v-7984f841"]]), Gu = {
	tolerance: 40,
	feather: !0
};
function Ku(e, t, n) {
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
function qu(e, t, n, r = Gu) {
	let [i, a, o] = Ku(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Ju(e, t = Gu) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return qu(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/ui/studio/LocalSprites.vue?vue&type=script&setup=true&lang.ts
var Yu = { key: 0 }, Xu = ["inert"], Zu = { class: "workbench" }, Qu = { class: "fields" }, $u = { id: "studio-people" }, ed = ["value"], td = { id: "studio-looks" }, nd = ["value"], rd = { id: "studio-moods" }, id = ["value"], ad = ["disabled"], od = { class: "import" }, sd = ["onClick"], cd = ["onClick"], ld = {
	key: 0,
	class: "thumbs"
}, ud = [
	"aria-pressed",
	"title",
	"onClick"
], dd = ["src"], fd = {
	key: 0,
	class: "preview"
}, pd = { class: "tools" }, md = ["disabled"], hd = ["disabled"], gd = { key: 0 }, _d = ["disabled"], vd = { class: "cutout" }, yd = ["aria-pressed"], bd = ["aria-pressed"], xd = ["disabled"], Sd = ["disabled"], Cd = { key: 0 }, wd = { role: "status" }, Td = ["disabled"], Ed = /*#__PURE__*/ Tl(/* @__PURE__ */ J({
	__name: "LocalSprites",
	props: {
		card: {},
		reader: {}
	},
	setup(e, { expose: t }) {
		let n = e, r = an(null), i = I(n.card), a = I(""), o = I("默认"), s = Vr(), c = I(""), l = W(() => `${i.value} / ${a.value || "原装"} / ${o.value}`), u = W(() => [.../* @__PURE__ */ new Set([...Object.keys(r.value?.library.characters ?? {}), ...Object.keys(r.value?.library.characterOutfits ?? {})])]), d = W(() => r.value?.library.characterOutfits[i.value]), f = W(() => a.value ? d.value?.[a.value]?.moods : r.value?.library.characters[i.value]), p = W(() => Object.hasOwn(f.value ?? {}, o.value) ? f.value[o.value] : null), m = I(), h = W(() => m.value?.surface), g = an(), _ = document.createElement("canvas"), v = document.createElement("canvas"), y = I(!1), b = I(!1), x = I(!1), S = I(!1), C = I(36), w = I("导入 PNG、WebP 或 JPEG。透明图无需抠除。"), T = an([]), E = an([]), D = I("");
		function O() {
			D.value && URL.revokeObjectURL(D.value), D.value = "";
		}
		let k = W(() => {
			let e = D.value, t = zr({
				...f.value,
				[o.value]: e
			}), c = Br(r.value?.library, i.value, a.value, o.value, e, t), l = Gt(n.card, $t(i.value, a.value));
			return {
				url: e,
				baseUrl: c.base !== e && r.value ? s.urlOf(r.value, c.base).url || "" : e,
				author: Jt(c.author),
				player: Zt(n.reader?.frames[l]),
				edges: Wt(n.reader?.edges)
			};
		});
		function A() {
			return !x.value && !T.value.length ? Promise.resolve(g.value) : new Promise((e, t) => h.value.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("PNG 编码失败")), "image/png"));
		}
		function ee() {
			if (D.value) return O();
			fe(async () => {
				let e = await A();
				ue || (D.value = URL.createObjectURL(e));
			});
		}
		let j = an([]), te = W(() => [
			n.card,
			i.value,
			a.value,
			o.value
		]), ne = W(() => JSON.stringify(te.value)), M = I(""), re, N = Promise.resolve();
		function ie() {
			O(), b.value = !0;
			let e = te.value;
			if (!i.value || !o.value || !g.value) {
				M.value = "请补全人物和表情";
				return;
			}
			let t = ne.value;
			re?.id !== t && (re = {
				id: t,
				revision: 0,
				expectedRef: p.value
			});
			let n = re, r = {
				source: g.value,
				cutout: x.value,
				strokes: T.value,
				expectedRef: n.expectedRef
			}, a = l.value;
			M.value = "暂存中…", N = N.then(async () => {
				n.revision = await yn(e, n.revision, r), j.value.some((e) => JSON.stringify(e) === t) || (j.value = [...j.value, e]), n === re && (M.value = `已暂存 · ${a}`);
			}).catch((e) => {
				re === n && (M.value = `未暂存：${e}`);
			});
		}
		function ae(e, t = !1) {
			(t ? !confirm("仅删除本地草稿？图包不会改变。") : !de()) || fe(async () => {
				await N;
				let n = await pn(e);
				if (!n) throw Error("草稿已不存在，请重新打开工坊");
				let r = JSON.stringify(e);
				t ? (await yn(e, n.revision, null), j.value = j.value.filter((e) => JSON.stringify(e) !== r), re?.id === r && (re = void 0, M.value = "已删除暂存，画布仍保留")) : (await ge(n.source, !0, n), [, i.value, a.value, o.value] = e, c.value = l.value, re = {
					id: r,
					revision: n.revision,
					expectedRef: n.expectedRef
				}, b.value = !0, M.value = "已恢复草稿");
			});
		}
		function oe(e) {
			if (ce || y.value) return;
			let t = e ? E : T, n = e ? T : E, r = t.value.at(-1);
			r && (t.value = t.value.slice(0, -1), n.value = [...n.value, r], ie(), he());
		}
		function se(e) {
			if (D.value || !(e.ctrlKey || e.metaKey) || e.target instanceof HTMLInputElement) return;
			let t = e.key.toLowerCase();
			(t === "z" || t === "y") && (e.preventDefault(), e.stopPropagation(), oe(e.shiftKey || t === "y"));
		}
		let ce, le, ue = !1;
		function de() {
			return !y.value && (!b.value || confirm(`${M.value}。离开当前画布？只有已暂存的修改可恢复。`));
		}
		t({ canLeave: de }), An(() => {
			ue = !0, O(), le?.close(), s.dispose();
		});
		async function fe(e) {
			if (!y.value) {
				y.value = !0;
				try {
					await e();
				} catch (e) {
					w.value = String(e);
				} finally {
					y.value = !1;
				}
			}
		}
		Bn(() => {
			n.card && fe(async () => {
				r.value = await fn(n.card), j.value = await cn(n.card);
			});
		});
		function pe(e, t = 0) {
			let n = v.getContext("2d");
			n.globalCompositeOperation = e.restore ? "source-over" : "destination-out", n.lineCap = n.lineJoin = "round", n.lineWidth = e.radius * 2;
			let r = e.points[t];
			n.beginPath(), n.moveTo(...r), n.lineTo(r[0] + .01, r[1]);
			for (let r = t + 1; r < e.points.length; r++) n.lineTo(...e.points[r]);
			n.stroke();
		}
		function me() {
			let e = h.value.getContext("2d");
			e.globalCompositeOperation = "copy", e.drawImage(_, 0, 0), e.globalCompositeOperation = "destination-in", e.drawImage(v, 0, 0);
		}
		function he() {
			if (!le) return;
			let { width: e, height: t } = le, n = _.getContext("2d");
			if (n.globalCompositeOperation = "copy", n.drawImage(le, 0, 0), x.value) {
				let r = n.getImageData(0, 0, e, t);
				qu(r.data, e, t), n.putImageData(r, 0, 0);
			}
			let r = v.getContext("2d");
			r.globalCompositeOperation = "source-over", r.fillRect(0, 0, e, t);
			for (let e of T.value) pe(e);
			me();
		}
		async function ge(e, t = !1, n) {
			let r = await createImageBitmap(e);
			if (ue) r.close();
			else {
				if (r.width * r.height > 16e6 || Math.max(r.width, r.height) > 8192) throw r.close(), Error("图片过大，请缩至 1600 万像素、单边 8192 以内");
				O(), re = void 0, M.value = "", le?.close(), le = r;
				for (let e of [
					_,
					v,
					h.value
				]) e.width = r.width, e.height = r.height;
				E.value = [], T.value = n?.strokes.slice() ?? [], x.value = !!n?.cutout, g.value = e, he(), b.value = !t, w.value = `${r.width} × ${r.height} · ${t ? "已读取源图与遮罩" : "保留原始尺寸"}`;
			}
		}
		function _e(e) {
			let t = e.target, n = t.files?.[0];
			t.value = "", n && de() && fe(async () => {
				await ge(n), c.value = n.name, ie();
			});
		}
		function ve(e) {
			let t = f.value?.[e];
			t && de() && fe(async () => {
				let i = on(t);
				if (!i) throw Error("外部引用请下载后从本地导入");
				let a = r.value?.edits?.[i], s = await hn(n.card, a?.sourceId ?? i);
				if (!s) throw Error("图包缺少源图");
				await ge(s, !0, a), o.value = e, c.value = l.value;
			});
		}
		function ye(e) {
			let t = h.value, n = t.getBoundingClientRect();
			return [(e.clientX - n.left) * t.width / n.width, (e.clientY - n.top) * t.height / n.height];
		}
		function be(e) {
			!g.value || y.value || ce || e.button !== 0 || (h.value.setPointerCapture(e.pointerId), ce = {
				id: e.pointerId,
				stroke: {
					restore: S.value,
					radius: C.value / 2,
					points: [ye(e)]
				}
			}, pe(ce.stroke), me());
		}
		function xe(e) {
			if (ce?.id !== e.pointerId) return;
			let { stroke: t } = ce;
			t.points.push(ye(e)), pe(t, t.points.length - 2), me();
		}
		function Se(e) {
			ce?.id === e.pointerId && (e.type === "pointerup" && (E.value = [], T.value = [...T.value, ce.stroke], ie()), ce = void 0, e.type !== "pointerup" && he());
		}
		function Ce() {
			g.value && !ce && i.value && o.value && (!p.value || confirm(`替换「${i.value} / ${a.value || "原装"} / ${o.value}」的显示图？`)) && fe(async () => {
				let e = g.value;
				await N;
				let t = re?.id === ne.value ? re : void 0;
				if (j.value.some((e) => JSON.stringify(e) === ne.value) && !t?.revision) throw Error("同一目标已有未读取草稿，请先恢复、删除或换名另存");
				let s = await A();
				r.value = await ln(n.card, i.value, [{
					mood: o.value,
					blob: s,
					draftRevision: t?.revision,
					edit: {
						source: e,
						strokes: T.value,
						cutout: x.value,
						expectedRef: t ? t.expectedRef : p.value
					}
				}], a.value), t?.revision && (j.value = j.value.filter((e) => JSON.stringify(e) !== t.id)), re = void 0, M.value = "", c.value = l.value, b.value = !1, w.value = "已写入本地图包 · 可在设置 → 立绘取景校准";
			});
		}
		return (t, n) => e.card ? (B(), q("section", {
			key: 1,
			class: "studio-local",
			inert: y.value,
			onKeydown: se,
			tabindex: "-1"
		}, [Y("div", Zu, [
			Y("div", Qu, [
				n[16] ||= Y("small", { class: "hint" }, "保存目标 · 改名另存，不切换画布", -1),
				Y("label", null, [n[12] ||= K("人物", -1), V(Y("input", {
					"onUpdate:modelValue": n[0] ||= (e) => i.value = e,
					list: "studio-people",
					placeholder: "角色名"
				}, null, 512), [[
					Cn,
					i.value,
					void 0,
					{ trim: !0 }
				]])]),
				Y("datalist", $u, [(B(!0), q(X, null, H(u.value, (e) => (B(), q("option", {
					key: e,
					value: e
				}, null, 8, ed))), 128))]),
				Y("label", null, [n[13] ||= K("造型", -1), V(Y("input", {
					"onUpdate:modelValue": n[1] ||= (e) => a.value = e,
					list: "studio-looks",
					placeholder: "留空为原装"
				}, null, 512), [[
					Cn,
					a.value,
					void 0,
					{ trim: !0 }
				]])]),
				Y("datalist", td, [(B(!0), q(X, null, H(d.value, (e, t) => (B(), q("option", {
					key: t,
					value: t
				}, null, 8, nd))), 128))]),
				Y("label", null, [n[14] ||= K("表情", -1), V(Y("input", {
					"onUpdate:modelValue": n[2] ||= (e) => o.value = e,
					list: "studio-moods"
				}, null, 512), [[
					Cn,
					o.value,
					void 0,
					{ trim: !0 }
				]])]),
				Y("datalist", rd, [(B(!0), q(X, null, H(f.value, (e, t) => (B(), q("option", {
					key: t,
					value: t
				}, null, 8, id))), 128))]),
				Y("button", {
					type: "button",
					disabled: !p.value,
					onClick: n[3] ||= (e) => ve(o.value)
				}, "读取此差分", 8, ad),
				Y("label", od, [n[15] ||= K("导入图片", -1), Y("input", {
					type: "file",
					accept: "image/png,image/webp,image/jpeg",
					onChange: _e
				}, null, 32)]),
				(B(!0), q(X, null, H(j.value, (e) => (B(), q("div", {
					key: JSON.stringify(e),
					class: "draft"
				}, [
					Y("small", null, R(e[1]) + " / " + R(e[2] || "原装") + " / " + R(e[3]), 1),
					Y("button", {
						type: "button",
						onClick: (t) => ae(e)
					}, "恢复草稿", 8, sd),
					Y("button", {
						type: "button",
						onClick: (t) => ae(e, !0)
					}, "删除草稿", 8, cd)
				]))), 128)),
				r.value && f.value ? (B(), q("div", ld, [(B(!0), q(X, null, H(f.value, (e, t) => (B(), q("button", {
					key: t,
					type: "button",
					"aria-pressed": t === o.value,
					title: `读取 ${t}`,
					onClick: (e) => ve(String(t))
				}, [F(on)(e) ? (B(), q("img", {
					key: 0,
					src: F(s).urlOf(r.value, e).url || void 0,
					alt: "",
					loading: "lazy"
				}, null, 8, dd)) : G("", !0), K(" " + R(t), 1)], 8, ud))), 128))])) : G("", !0)
			]),
			D.value ? (B(), q("section", fd, [Ln(El, rn(Fn(k.value)), null, 16)])) : G("", !0),
			V(Ln(Wu, {
				ref_key: "board",
				ref: m,
				source: g.value,
				diameter: C.value,
				restore: S.value,
				onBegin: be,
				onMove: xe,
				onFinish: Se
			}, null, 8, [
				"source",
				"diameter",
				"restore"
			]), [[kn, !D.value]]),
			Y("div", pd, [
				Y("button", {
					type: "button",
					disabled: !g.value,
					onClick: ee
				}, R(D.value ? "返回修图" : "演出取景预览"), 9, md),
				Y("button", {
					type: "button",
					disabled: !g.value || !i.value || !o.value,
					onClick: ie
				}, "暂存到当前目标", 8, hd),
				M.value ? (B(), q("small", gd, R(M.value), 1)) : G("", !0),
				Y("fieldset", { disabled: !g.value || !!D.value }, [
					n[18] ||= Y("legend", null, "透明遮罩", -1),
					Y("label", vd, [V(Y("input", {
						"onUpdate:modelValue": n[4] ||= (e) => x.value = e,
						type: "checkbox",
						onChange: n[5] ||= (e) => {
							ie(), he();
						}
					}, null, 544), [[Dn, x.value]]), n[17] ||= K(" 抠除纯色背景", -1)]),
					Y("button", {
						type: "button",
						"aria-pressed": !S.value,
						onClick: n[6] ||= (e) => S.value = !1
					}, "擦除", 8, yd),
					Y("button", {
						type: "button",
						"aria-pressed": S.value,
						onClick: n[7] ||= (e) => S.value = !0
					}, "恢复笔刷区域", 8, bd),
					Y("label", null, [K("笔径 " + R(C.value) + " px", 1), V(Y("input", {
						"onUpdate:modelValue": n[8] ||= (e) => C.value = e,
						type: "range",
						min: "2",
						max: "240"
					}, null, 512), [[
						Cn,
						C.value,
						void 0,
						{ number: !0 }
					]])]),
					Y("button", {
						type: "button",
						disabled: !T.value.length,
						onClick: n[9] ||= (e) => oe(!1)
					}, "撤销一笔", 8, xd),
					Y("button", {
						type: "button",
						disabled: !E.value.length,
						onClick: n[10] ||= (e) => oe(!0)
					}, "重做一笔", 8, Sd),
					Y("button", {
						type: "button",
						onClick: n[11] ||= (e) => {
							E.value = [], T.value = [], x.value = !1, ie(), he();
						}
					}, "还原源图")
				], 8, _d)
			])
		]), Y("footer", null, [Y("div", null, [g.value ? (B(), q("small", Cd, R(c.value) + " → " + R(l.value), 1)) : G("", !0), Y("span", wd, R(b.value ? "未写入图包 · " : "") + R(w.value), 1)]), Y("button", {
			type: "button",
			disabled: !g.value || !i.value || !o.value,
			onClick: Ce
		}, "保存到图包", 8, Td)])], 40, Xu)) : (B(), q("p", Yu, "请先打开角色聊天，指定图包归属。"));
	}
}), [["__scopeId", "data-v-c68036d7"]]);
// src/studio/runner.ts
function Dd(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Od(e, t, n, r, i, a, o) {
	let s = m(t, n), c = await $n(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: fe(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await Ju(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var kd = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Ad = { class: "stgal-studio-head" }, jd = { class: "stgal-studio-card" }, Md = {
	class: "stgal-studio-row",
	"aria-label": "立绘来源"
}, Nd = ["aria-pressed", "disabled"], Pd = ["aria-pressed"], Fd = { class: "stgal-studio-form" }, Id = { class: "stgal-studio-row" }, Ld = ["value"], Rd = ["value"], zd = { class: "stgal-studio-row" }, Bd = { class: "stgal-studio-row stgal-studio-row-top" }, Vd = { class: "stgal-studio-row" }, Hd = { class: "stgal-studio-row" }, Ud = ["disabled"], Wd = { class: "stgal-studio-row" }, Gd = ["disabled"], Kd = { class: "stgal-studio-moods" }, qd = ["value"], Jd = { class: "stgal-studio-actions" }, Yd = ["disabled"], Xd = ["disabled"], Zd = ["disabled"], Qd = { "data-stgal-studio-mode": "" }, $d = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, ef = { class: "stgal-studio-grid" }, tf = ["data-stgal-studio-cell", "data-stgal-studio-state"], nf = { class: "stgal-studio-thumb" }, rf = ["src", "alt"], af = { key: 1 }, of = {
	key: 2,
	class: "stgal-studio-error"
}, sf = { key: 3 }, cf = { class: "stgal-studio-cell-bar" }, lf = { key: 0 }, uf = ["onUpdate:modelValue"], df = ["disabled", "onClick"], ff = "平和", pf = /* @__PURE__ */ J({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Lr(n.host)[0] ?? "", a = I(!0), o = I(), s = n.settings.studio, c = I(s.dna[0]?.name ?? ""), l = nn(structuredClone(s.dna[0] ?? C(""))), u = I([...s.moods]), d = nn(/* @__PURE__ */ new Map()), f = I(!1), p = I(""), m = I(null), h = I(""), g = null, _ = (e) => {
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
		}, v = W(() => [...d].filter(([, e]) => e.state === "done" && e.keep && e.blob)), y = W(() => !f.value && !!l.name.trim() && !!l.appearance.trim());
		function b() {
			let e = j(l);
			if (!e) return;
			let t = s.dna.findIndex((t) => t.name === (c.value || e.name));
			t >= 0 ? s.dna.splice(t, 1, e) : s.dna.push(e), c.value = e.name, s.moods = [...u.value], P(n.host);
		}
		function x() {
			for (let e of d.values()) e.url && URL.revokeObjectURL(e.url);
			d.clear();
		}
		function S(e) {
			let t = s.dna.find((t) => t.name === e);
			Object.assign(l, structuredClone(t ?? C(""))), c.value = t?.name ?? "", x();
		}
		function w() {
			l.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function T() {
			let e = await ir(n.settings);
			m.value = e ? e.img2img : null, h.value = e?.label ?? "";
		}
		let E = W(() => m.value === null ? "没有可用的出图通道" : m.value ? `图生图差分（${h.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${h.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function D(e) {
			let t = d.get(ff);
			return t?.state === "done" && t.raw && t.key === Dd(e) ? t.raw : null;
		}
		async function O(e, t) {
			let r = _(e);
			r.state = "running", r.error = "";
			try {
				let i = j(l);
				if (!i) throw Error("请先填写角色名");
				let a = s.cutout ? {
					tolerance: s.tolerance,
					feather: !0
				} : null, o = e !== ff && m.value ? D(i) : null;
				if (e !== ff && m.value && !o) throw Error("请先画底图（平和）");
				let c = o ? {
					blob: o,
					strength: s.strength
				} : void 0, u = await Od(n.settings, i, e, t, a, g?.signal, c);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: Dd(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function k(e, t) {
			if (y.value) {
				b(), f.value = !0, p.value = "", g = new AbortController();
				try {
					await T();
					for (let n of e) if (g.signal.aborted || (await O(n, t(n)), n === ff && m.value && _(n).state !== "done")) break;
				} finally {
					f.value = !1, g = null;
				}
			}
		}
		let A = () => k([ff], () => 0);
		function ee() {
			let e = j(l), t = u.value.filter((e) => e !== ff && _(e).state !== "done");
			return k(!e || !D(e) || u.value.includes(ff) && _(ff).state !== "done" ? [ff, ...t] : t, () => 0);
		}
		async function te(e) {
			await k([e], () => _(e).attempt + 1), e === ff && m.value && [...d].some(([e, t]) => e !== ff && t.state === "done") && (p.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ne = () => g?.abort();
		async function M() {
			if (!f.value && i && v.value.length) {
				b(), f.value = !0;
				try {
					let e = v.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ln(i, l.name.trim(), e), p.value = `已写入「${i}」图包：${l.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					p.value = `写入失败：${e?.message ?? e}`;
				} finally {
					f.value = !1;
				}
			}
		}
		return U(u, () => {
			s.moods = [...u.value], P(n.host);
		}), U(a, (e) => {
			e || T();
		}), An(() => {
			g?.abort(), x();
		}), (t, n) => (B(), q("div", kd, [
			Y("header", Ad, [
				n[17] ||= Y("b", null, "立绘工坊", -1),
				Y("span", jd, "写入角色卡：" + R(F(i) || "（未打开角色聊天）"), 1),
				Y("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => o.value?.canLeave() !== !1 && r("close")
				}, "✕")
			]),
			Y("nav", Md, [Y("button", {
				type: "button",
				"aria-pressed": a.value,
				disabled: f.value,
				onClick: n[1] ||= (e) => a.value = !0
			}, "本地素材", 8, Nd), Y("button", {
				type: "button",
				"aria-pressed": !a.value,
				onClick: n[2] ||= (e) => o.value?.canLeave() !== !1 && (a.value = !1)
			}, "生成差分", 8, Pd)]),
			a.value ? (B(), Z(Ed, {
				key: 0,
				ref_key: "workspace",
				ref: o,
				card: F(i),
				reader: e.settings.reader
			}, null, 8, ["card", "reader"])) : G("", !0),
			V(Y("section", Fd, [
				Y("div", Id, [n[19] ||= Y("label", null, "已存角色", -1), Y("select", {
					value: c.value,
					"data-stgal-studio-field": "pick",
					onChange: n[3] ||= (e) => S(e.target.value)
				}, [n[18] ||= Y("option", { value: "" }, "（新角色）", -1), (B(!0), q(X, null, H(F(s).dna, (e) => (B(), q("option", {
					key: e.name,
					value: e.name
				}, R(e.name), 9, Rd))), 128))], 40, Ld)]),
				Y("div", zd, [n[20] ||= Y("label", null, "角色名", -1), V(Y("input", {
					"onUpdate:modelValue": n[4] ||= (e) => l.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[Cn, l.name]])]),
				Y("div", Bd, [n[21] ||= Y("label", null, "外观标签", -1), V(Y("textarea", {
					"onUpdate:modelValue": n[5] ||= (e) => l.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[Cn, l.appearance]])]),
				Y("div", Vd, [n[22] ||= Y("label", null, "负面词", -1), V(Y("input", {
					"onUpdate:modelValue": n[6] ||= (e) => l.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[Cn, l.negativePrompt]])]),
				Y("div", Hd, [
					n[23] ||= Y("label", null, "尺寸", -1),
					V(Y("input", {
						"onUpdate:modelValue": n[7] ||= (e) => l.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						Cn,
						l.width,
						void 0,
						{ number: !0 }
					]]),
					n[24] ||= Y("span", null, "×", -1),
					V(Y("input", {
						"onUpdate:modelValue": n[8] ||= (e) => l.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						Cn,
						l.height,
						void 0,
						{ number: !0 }
					]]),
					n[25] ||= Y("label", null, "种子", -1),
					V(Y("input", {
						"onUpdate:modelValue": n[9] ||= (e) => l.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						Cn,
						l.seed,
						void 0,
						{ number: !0 }
					]]),
					Y("button", {
						type: "button",
						title: "换一个种子",
						disabled: f.value,
						onClick: w
					}, "🎲", 8, Ud)
				]),
				Y("div", Wd, [
					Y("label", null, [V(Y("input", {
						"onUpdate:modelValue": n[10] ||= (e) => F(s).cutout = e,
						type: "checkbox",
						onChange: n[11] ||= (t) => F(P)(e.host)
					}, null, 544), [[Dn, F(s).cutout]]), n[26] ||= K(" 抠除纯色背景", -1)]),
					n[27] ||= Y("label", null, "容差", -1),
					V(Y("input", {
						"onUpdate:modelValue": n[12] ||= (e) => F(s).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[13] ||= (t) => F(P)(e.host)
					}, null, 544), [[
						Cn,
						F(s).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[28] ||= Y("label", null, "差分强度", -1),
					V(Y("input", {
						"onUpdate:modelValue": n[14] ||= (e) => F(s).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: m.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[15] ||= (t) => F(P)(e.host)
					}, null, 40, Gd), [[
						Cn,
						F(s).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				Y("div", Kd, [(B(!0), q(X, null, H(F(se), (e) => (B(), q("label", { key: e }, [V(Y("input", {
					"onUpdate:modelValue": n[16] ||= (e) => u.value = e,
					type: "checkbox",
					value: e
				}, null, 8, qd), [[Dn, u.value]]), K(" " + R(e), 1)]))), 128))]),
				Y("div", Jd, [
					Y("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "base",
						onClick: A
					}, "试画底图（平和）", 8, Yd),
					Y("button", {
						type: "button",
						disabled: !y.value,
						"data-stgal-studio-action": "all",
						onClick: ee
					}, "批量生成所选表情", 8, Xd),
					f.value ? (B(), q("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ne
					}, "停止")) : G("", !0),
					Y("button", {
						type: "button",
						disabled: f.value || !F(i) || !v.value.length,
						"data-stgal-studio-action": "commit",
						onClick: M
					}, " 写入图包（" + R(v.value.length) + "） ", 9, Zd)
				]),
				Y("small", Qd, R(E.value), 1),
				p.value ? (B(), q("div", $d, R(p.value), 1)) : G("", !0)
			], 512), [[kn, !a.value]]),
			V(Y("section", ef, [(B(!0), q(X, null, H(u.value, (e) => (B(), q("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": _(e).state
			}, [Y("div", nf, [_(e).url ? (B(), q("img", {
				key: 0,
				src: _(e).url,
				alt: e
			}, null, 8, rf)) : _(e).state === "running" ? (B(), q("span", af, "出图中…")) : _(e).state === "error" ? (B(), q("span", of, R(_(e).error), 1)) : (B(), q("span", sf, "未生成"))]), Y("div", cf, [
				Y("b", null, R(e), 1),
				_(e).state === "done" ? (B(), q("label", lf, [V(Y("input", {
					"onUpdate:modelValue": (t) => _(e).keep = t,
					type: "checkbox"
				}, null, 8, uf), [[Dn, _(e).keep]]), n[29] ||= K(" 保留", -1)])) : G("", !0),
				Y("button", {
					type: "button",
					disabled: !y.value,
					title: "换种子重画这一张",
					onClick: (t) => te(e)
				}, "↻", 8, df)
			])], 8, tf))), 128))], 512), [[kn, !a.value]])
		]));
	}
}), mf = "data-stgal-select-native", hf = "(max-width: 640px)", gf = 0, _f = /* @__PURE__ */ new WeakMap(), vf = /* @__PURE__ */ new WeakSet();
function yf(e, t, n, r) {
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
var bf = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function xf(e) {
	if (_f.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${bf}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, Tf?.entry.select === e && Tf.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	_f.set(e, o), e.setAttribute(mf, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), yf(e, HTMLSelectElement.prototype, "value", a), yf(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) vf.has(t) || (vf.add(t), yf(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => Tf?.entry === o ? kf() : Df(o)), n.addEventListener("keydown", (e) => Nf(e, o)), a();
}
function Sf(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function Cf(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function wf(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!Cf(e)) {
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
var Tf = null;
function Ef(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function Df(e) {
	kf();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(hf).matches, i = `stgal-select-${++gf}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(wf(n))) a.style.setProperty(e, t);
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
	Tf = l, l.render();
	let u = Sf(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), Of(a, n, r), jf(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && Af(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && kf();
	}, f = (e) => {
		a.contains(e.target) || kf();
	}, p = () => kf();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => kf()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function Of(e, t, n) {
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
function kf() {
	let e = Tf;
	Tf = null, e?.cleanup();
}
function Af(e, t) {
	let { select: n, button: r } = e;
	kf(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function jf(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Mf(e, t) {
	e.active = t, e.render(), jf(e.list);
}
function Nf(e, t) {
	if (e.key === "Tab") {
		kf();
		return;
	}
	let n = Tf?.entry === t ? Tf : null, r = Ef(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), Df(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Mf(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Mf(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Mf(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Mf(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), Af(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), kf();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Mf(n, o);
	}
}
var Pf = /* @__PURE__ */ new WeakSet();
function Ff(e) {
	if (Pf.has(e)) return;
	Pf.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	yf(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function If(e) {
	e instanceof HTMLSelectElement ? xf(e) : e instanceof HTMLInputElement && e.type === "range" && Ff(e), e.querySelectorAll?.("select").forEach((e) => xf(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => Ff(e));
}
function Lf(e) {
	If(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && If(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || _f.get(e)?.button.remove();
		});
		Tf && !Tf.entry.select.isConnected && kf();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), Tf && e.contains(Tf.entry.button) && kf();
	};
}
// src/ui/studio-root.ts
var Rf = "stgal-studio-root", zf = null, Bf = null;
function Vf(e, t) {
	if (zf) return;
	let n = document.createElement("div");
	n.id = Rf, n.className = "stgal-studio-overlay", On().appendChild(n), zf = Tn(pf, {
		host: e,
		settings: t,
		onClose: Hf
	}), zf.mount(n), Bf = Lf(n);
}
function Hf() {
	Bf?.(), Bf = null, zf?.unmount(), zf = null, document.getElementById(Rf)?.remove();
}
// src/ui/settings/sections.ts
function Uf(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Wf(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Gf(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Kf(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${Uf(t)}</option>`).join("")}</select>`;
}
var qf = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function Jf(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${Kf("data-stgal", "layout", qf, e)}
        </div>
    `;
}
function Yf(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function Xf(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = ze.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${Kf("data-stgal-reader", "window", p, t.window)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <details><summary>纵向阅读 · 翻页、头像与底纱</summary>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${Kf("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${Kf("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${Kf("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${Kf("data-stgal-reader", "avatarStyle", Qf("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${Kf("data-stgal-reader", "edge", Qf("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${Kf("data-stgal-reader", "userSide", Qf("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${Kf("data-stgal-reader", "moodSize", Qf("moodSize"), t.moodSize)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向情绪符号</span>
            ${Kf("data-stgal-reader", "emotion", Qf("emotion"), t.emotion)}
        </div>
        <small class="stgal-settings-hint">头像右上角的漫画符号（青筋、汗滴、爱心……），点符号或情绪胶囊重播。要「演出」分区的「情绪符号」开着，词表也在那里。头像取景用工具栏「调整立绘」手调。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="scrubber" ${t.scrubber ? "checked" : ""}><span>纵向页码进度条（顶部一条，拖到本楼哪页就跳到哪页）</span></label>
        <small class="stgal-settings-hint">头像描边与底色、情绪胶囊的样子跟着皮肤。出字方式与速度在「播放」分区的打字机里调。</small>
        </details>
        <details><summary>各种窗口有什么区别？</summary>
        <small class="stgal-settings-hint">浮窗：拖顶栏移动、拖四角改大小，位置大小记在本机。网页全屏：盖住整个酒馆页面。停靠：铺到酒馆输入框上方，可以边看边打字。楼层内嵌：替换最新一楼的正文、跟着聊天滚动，编辑这楼时暂时退回正文。工具栏的「全屏」按钮（Shift+回车）在哪种窗口里都能用。</small>
        </details>
    `;
}
var Zf = {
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
function Qf(e) {
	let t = Zf[e];
	return It[e].map((e) => [e, t[e]]);
}
var $f = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function ep(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : $f.has(r) ? Number(e.value) : e.value;
			n.reader = ut({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, P(t), La.value++;
		});
	});
}
var tp = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, np = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, rp = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function ip(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? Uf(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function ap(e) {
	let n = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${Kf("data-stgal-tb", "plate", ue.map((e) => [e, tp[e]]), n.plate)}
        </div>
        ${ip("toolbarColor", "工具栏颜色", n.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${Kf("data-stgal-tb", "split", t.map((e) => [e, np[e]]), n.split)}
        </div>
        <div data-stgal-tb-dialog ${n.split === "top" ? "hidden" : ""}>
            ${ip("dialogBarColor", "对话框下按钮颜色", n.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${Kf("data-stgal-tb", "dialogBarAlign", Oe.map((e) => [e, rp[e]]), n.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function op(e, t, n) {
	let r = (e) => {
		n.toolbar = et({
			...n.toolbar,
			...e
		}), P(t), Pa.value++, i();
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
			let t = dt();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = ap(n);
		}
	});
}
function sp(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function cp(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), P(t), Zr(t, n);
	});
}
function lp() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊支持本地导入、修整透明背景和生成差分。</small>\n        <hr>\n        <b>默认背景</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"default-bg\"></button>\n        </div>\n        <small data-stgal=\"default-bg-hint\"></small>\n    ";
}
function up(e, t) {
	e.querySelector("[data-stgal=\"default-bg\"]").textContent = t ? "移除默认背景" : "加入默认背景", e.querySelector("[data-stgal=\"default-bg-hint\"]").textContent = t ? `已加入内置的 ${Nr.length} 个场景（现代 ${Nr.filter((e) => !e.ancient).length}、古风 ${Nr.filter((e) => e.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。` : "内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。";
}
async function dp(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = vn(t);
	return await _n(n), n.characterName;
}
function fp(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await un();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Uf(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Wf(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Uf(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${Uf(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Vf(t, n)), up(e, n.defaultBackgrounds), r("default-bg").addEventListener("click", () => {
		n.defaultBackgrounds = !n.defaultBackgrounds, P(t), Fa.value++, up(e, n.defaultBackgrounds), Zr(t, n), Gf("success", n.defaultBackgrounds ? "已加入默认背景。" : "已移除默认背景。");
	});
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				Gf("success", `已导入角色卡「${await dp(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Gf("error", `导入失败：${e.message}`);
			}
			await a(), Zr(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await mn(i), await a(), Zr(t, n));
	}), a();
	let s = () => {
		a(), Zr(t, n);
	};
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function pp() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function mp(e, t, n) {
	Object.assign(t, ut(n)), P(e), Se(t.theme), Cr(t), Fa.value++, Zr(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function hp(e, t, n, r) {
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
			mp(t, n, i.settings), Gf("success", "设置已导入。"), r();
		} catch (e) {
			Gf("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var gp = ["data-tab"], _p = { class: "stgal-ix-bar" }, vp = { class: "stgal-ix-title" }, yp = { class: "stgal-set-location" }, bp = { class: "stgal-set-policy" }, xp = { class: "stgal-set-main" }, Sp = ["aria-orientation"], Cp = {
	class: "stgal-set-category",
	"aria-hidden": "true"
}, wp = [
	"data-stgal-set-tab",
	"tabindex",
	"aria-selected",
	"onClick"
], Tp = ["data-stgal-set-body"], Ep = 640, Dp = /* @__PURE__ */ J({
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
		], a = I(null), o = I(null), s = I(typeof window < "u" && window.innerWidth <= Ep), c = null, l = null;
		function u(e, t) {
			return e.querySelector(`[data-stgal="${t}"]`);
		}
		function d(e) {
			a.value?.querySelector("[role=\"tab\"][aria-selected=\"true\"]")?.scrollIntoView({
				block: "nearest",
				inline: "nearest"
			}), l?.(), l = null;
			let t = o.value;
			if (!t) return;
			let { host: r, settings: s, store: c } = n;
			switch (e) {
				case "look":
					t.innerHTML = `<div data-stgal="reader"><b>阅读方式</b>${Jf(c.chosenLayout.value)}${Xf(s)}</div>
                <div data-stgal="theme">${Ts(s)}</div>`, Ds(u(t, "theme"), r, s), Yf(t, (e) => c.setLayout(e)), ep(u(t, "reader"), r, s);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${vu()}</div><hr><div data-stgal="choices">${xu(s)}</div>`, yu(u(t, "playback")), Cu(u(t, "choices"), r, s);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${Mu(s)}</div>`, Pu(u(t, "stage"), r, s);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${ap(s)}</div>`, op(u(t, "toolbar"), r, s);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${Iu(s)}</div>`, Lu(u(t, "draw"), r, s);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${lp()}</div>`, l = fp(u(t, "assets"), r, s);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), Ht();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${sp(s)}</div><hr><div data-stgal="data">${pp()}</div>`, cp(t, r, s), hp(t, r, s, () => {
					Pa.value++, d("data");
				});
			}
			t.scrollTop = 0;
		}
		function f(e) {
			if (![
				"ArrowLeft",
				"ArrowRight",
				"ArrowUp",
				"ArrowDown",
				"Home",
				"End"
			].includes(e.key)) return;
			e.preventDefault(), e.stopPropagation();
			let t = Na.findIndex(([e]) => e === Q.value.tab), n = Na.length, r = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (t + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1) + n) % n;
			p(Na[r][0]), a.value?.querySelectorAll(".stgal-set-tab")[r]?.focus();
		}
		function p(e) {
			Q.value = {
				...Q.value,
				tab: e
			};
		}
		let m = I(Q.value.tab === "framing");
		return U(() => Q.value.tab, (e) => {
			e === "framing" && (m.value = !0), Pn(() => d(e));
		}), Bn(() => {
			if (Bo("open"), d(Q.value.tab), Pn(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= Ep);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), An(() => {
			Bo("close"), l?.(), c?.disconnect();
		}), (e, t) => (B(), q("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= z((e) => r("close"), ["self"]), t[2] ||= z(() => {}, ["stop"])]
		}, [Y("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: L(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": F(Q).tab
		}, [Y("header", _p, [
			Y("b", vp, [t[3] ||= K("设置 ", -1), Y("span", yp, "/　" + R(F(Na).find(([e]) => e === F(Q).tab)?.[1]), 1)]),
			Y("small", bp, R(F(Q).tab === "framing" ? "手动保存" : [
				"look",
				"play",
				"stage",
				"toolbar"
			].includes(F(Q).tab) ? "调整即生效" : ""), 1),
			Y("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭设置",
				"data-stgal-settings-close": "",
				onClick: t[0] ||= (e) => r("close")
			}, "×")
		]), Y("div", xp, [
			Y("nav", {
				class: "stgal-set-tabs",
				role: "tablist",
				"aria-label": "设置分区",
				"aria-orientation": s.value ? "horizontal" : "vertical",
				onKeydown: f
			}, [(B(!0), q(X, null, H(F(Ma), (e) => (B(), q(X, { key: e.label }, [Y("span", Cp, R(e.label), 1), (B(!0), q(X, null, H(e.tabs, ([e, t]) => (B(), q("button", {
				key: e,
				type: "button",
				role: "tab",
				class: "stgal-set-tab",
				"data-stgal-set-tab": e,
				tabindex: F(Q).tab === e ? 0 : -1,
				"aria-selected": F(Q).tab === e,
				onClick: (t) => p(e)
			}, R(t), 9, wp))), 128))], 64))), 128))], 40, Sp),
			m.value ? V((B(), Z(gu, Vn({
				key: 0,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": "framing"
			}, n), null, 16)), [[kn, F(Q).tab === "framing"]]) : G("", !0),
			F(Q).tab === "framing" ? G("", !0) : (B(), q("div", {
				key: 1,
				ref_key: "bodyEl",
				ref: o,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": F(Q).tab
			}, null, 8, Tp))
		])], 10, gp)]));
	}
}), Op = { class: "stgal-resume-label" }, kp = 8e3, Ap = /* @__PURE__ */ J({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = W(() => t.store.resumeOffer.value), r = I(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = W(() => t.store.indexTab.value ? null : n.value);
		return U(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), kp), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), An(a), (t, n) => (B(), Z(Sn, { name: "stgal-resume" }, {
			default: Mn(() => [s.value ? (B(), q("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= z(() => {}, ["stop"])
			}, [
				Y("span", Op, [
					n[3] ||= K("上次读到", -1),
					Y("b", null, "第 " + R(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (B(), q(X, { key: 0 }, [K(" · 第 " + R(s.value.page + 1) + " 页", 1)], 64)) : G("", !0)
				]),
				Y("button", {
					type: "button",
					class: "stgal-resume-btn stgal-resume-go",
					"data-stgal-resume": "continue",
					onClick: n[0] ||= (t) => e.store.acceptResume()
				}, "继续"),
				Y("button", {
					type: "button",
					class: "stgal-resume-btn",
					"data-stgal-resume": "latest",
					onClick: n[1] ||= (t) => e.store.jumpToEnd()
				}, "从最新开始")
			], 512)) : G("", !0)]),
			_: 1
		}));
	}
}), jp = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, Mp = /* @__PURE__ */ J({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = I(""), i = null;
		return U(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), An(() => {
			i && clearTimeout(i);
		}), (e, t) => (B(), Z(Sn, { name: "stgal-notice" }, {
			default: Mn(() => [r.value ? (B(), q("div", jp, R(r.value), 1)) : G("", !0)]),
			_: 1
		}));
	}
}), Np = ["data-stage"], Pp = { class: "stgal-rewind-text" }, Fp = { class: "stgal-rewind-actions" }, Ip = ["disabled"], Lp = ["disabled"], Rp = /* @__PURE__ */ J({
	__name: "RewindConfirm",
	props: {
		store: {},
		target: {}
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = I("confirm"), a = I("");
		async function o(e = !1) {
			let t = await n.store.rewind(n.target, e);
			t.ok ? r("done") : t.reason === "swipe-changed" && !e ? i.value = "swipe" : (a.value = t.text, i.value = "failed");
		}
		return (t, n) => (B(), q("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [Y("p", Pp, R(i.value === "confirm" ? F(Pi) : i.value === "swipe" ? F(Fi) : a.value), 1), Y("div", Fp, [i.value === "failed" ? G("", !0) : (B(), q("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, R(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, Ip)), Y("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, R(i.value === "failed" ? "知道了" : "取消"), 9, Lp)])], 8, Np));
	}
}), zp = ["data-drawer"], Bp = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, Vp = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, Hp = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, Up = ["disabled"], Wp = ["disabled"], Gp = ["disabled", "title"], Kp = ["disabled"], qp = { class: "stgal-floors-tools" }, Jp = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Yp = ["value"], Xp = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, Zp = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Qp = { class: "stgal-floors-chapter-name" }, $p = { "aria-hidden": "true" }, em = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], tm = { class: "stgal-floors-no" }, nm = { class: "stgal-floors-copy" }, rm = { class: "stgal-floors-who" }, im = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, am = {
	key: 1,
	class: "stgal-floors-mark"
}, om = { class: "stgal-floors-text" }, sm = ["aria-label"], cm = {
	key: 2,
	class: "stgal-floors-empty"
}, lm = ["data-stgal-recall-floor"], um = { class: "stgal-floors-head" }, dm = ["aria-expanded"], fm = { class: "stgal-floors-meta" }, pm = { key: 0 }, mm = { key: 1 }, hm = ["aria-expanded"], gm = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], _m = {
	key: 0,
	class: "stgal-recall-name"
}, vm = { class: "stgal-recall-text" }, ym = {
	key: 2,
	class: "stgal-floors-empty"
}, bm = { class: "stgal-floors-nav" }, xm = ["disabled"], Sm = ["disabled"], Cm = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, wm = 28, Tm = /* @__PURE__ */ J({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = Zi(Date.now()), i = I(qi());
		U(i, (e) => Ji(e));
		let a = I(/* @__PURE__ */ new Set()), o = W(() => n.indexFloors.value), s = W(() => new Map(o.value.map((e) => [e.floor, e]))), c = W(() => ta(o.value, i.value, a.value, r)), l = W(() => na(c.value)), u = W(() => n.position.value?.floor ?? -1), d = W(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = I(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = I(""), m = W(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = W(() => {
			let e = [], t = d.value;
			e.push(t >= 0 ? `上次 第 ${t} 楼` : "还没有阅读记录"), n.readVersion.value;
			let r = n.progress.far();
			r && e.push(`最远 第 ${r.floor} 楼`);
			let i = o.value[o.value.length - 1];
			return i && e.push(`最新 第 ${i.floor} 楼`), e.join(" · ");
		}), g = I(null), _ = I(0), v = I(400), y = 0;
		function b() {
			y ||= requestAnimationFrame(() => {
				y = 0, _.value = g.value?.scrollTop ?? 0;
			});
		}
		let x = W(() => ra(l.value.offsets, l.value.total, _.value, v.value)), S = W(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		Bn(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), Pn(() => w(f.value));
		}), An(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = ia(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - Yi.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		U(i, () => void Pn(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = I(t.narrow);
		U(() => t.narrow, (e) => {
			E.value = e;
		});
		function D(e) {
			E.value = e, e && Pn(() => w(f.value));
		}
		let O = null;
		function k(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			O = E.value || n.clientX - r <= wm ? {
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
		let j = I(!1);
		U(f, () => {
			j.value = !1;
		});
		let te = I("");
		function ne() {
			let e = String(te.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = sa(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = aa(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, Pn(() => w(s.floor));
		}
		let M = W(() => n.farUnreadFloor.value), re = W(() => d.value >= 0), N = W(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ie = W(() => n.position.value?.floor === f.value ? n.position.value.page : -1), ae = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function oe(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function se(e) {
			let t = N.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, Pn(() => w(n.floor)));
		}
		let ce = I(null);
		return U(f, () => void Pn(() => {
			let e = ce.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (B(), q("div", {
			class: L(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: k,
			onTouchendPassive: A
		}, [
			Y("aside", Bp, [
				Y("p", Vp, R(h.value), 1),
				Y("div", Hp, [
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !re.value,
						onClick: _[0] ||= (e) => F(n).indexJump("resume")
					}, "续读", 8, Up),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => F(n).indexJump("first")
					}, "第一楼", 8, Wp),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: M.value == null,
						title: M.value == null ? "没有未读的楼" : `第 ${M.value} 楼`,
						onClick: _[2] ||= (e) => F(n).indexJump("unread")
					}, "最远未读", 8, Gp),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => F(n).indexJump("latest")
					}, "最新", 8, Kp)
				]),
				Y("div", qp, [Y("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: z(ne, ["prevent"])
				}, [_[14] ||= Y("svg", {
					viewBox: "0 0 24 24",
					width: "15",
					height: "15",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"aria-hidden": "true"
				}, [Y("circle", {
					cx: "11",
					cy: "11",
					r: "7"
				}), Y("path", { d: "m20 20-3.5-3.5" })], -1), V(Y("input", {
					"onUpdate:modelValue": _[4] ||= (e) => te.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[Cn, te.value]])], 32), Y("label", Jp, [_[15] ||= Y("span", { class: "stgal-sr" }, "楼层分组", -1), V(Y("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(B(!0), q(X, null, H(F(Wi), ([e, t]) => (B(), q("option", {
					key: e,
					value: e
				}, R(t), 9, Yp))), 128))], 512), [[xn, i.value]])])]),
				p.value ? (B(), q("p", Xp, R(p.value), 1)) : G("", !0),
				c.value.length ? (B(), q("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [Y("div", {
					class: "stgal-floors-inner",
					style: tn({ height: `${l.value.total}px` })
				}, [(B(!0), q(X, null, H(S.value, (e) => (B(), q(X, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (B(), q("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: tn({
						top: `${e.top}px`,
						height: `${F(Yi).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					Y("span", Qp, R(e.row.name), 1),
					Y("small", null, R(e.row.count) + " 楼", 1),
					Y("i", $p, R(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, Zp)) : (B(), q("button", {
					key: 1,
					type: "button",
					class: L(["stgal-floors-row stgal-floors-floor", [`is-${F(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: tn({
						top: `${e.top}px`,
						height: `${F(Yi).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": F(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => ee(e.row.floor)
				}, [
					Y("span", tm, R(e.row.floor), 1),
					Y("span", nm, [Y("span", rm, [Y("b", null, R(F(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (B(), q("small", im, "当前")) : e.row.floor === d.value ? (B(), q("small", am, "书签")) : G("", !0)]), Y("span", om, R(F(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					F(n).floorState(e.row.floor) === "read" ? G("", !0) : (B(), q("i", {
						key: 0,
						class: L(["stgal-floors-dot", `is-${F(n).floorState(e.row.floor)}`]),
						"aria-label": ae[F(n).floorState(e.row.floor)]
					}, null, 10, sm))
				], 14, em))], 64))), 128))], 4)], 544)) : (B(), q("p", cm, "没有可读的楼层"))
			]),
			e.narrow ? (B(), q("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => D(!1)
			})) : G("", !0),
			N.value ? (B(), q("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": N.value.floor
			}, [
				Y("header", um, [
					e.narrow ? (B(), q("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": E.value,
						onClick: _[7] ||= (e) => D(!E.value)
					}, [..._[16] ||= [Y("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [Y("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), K("楼层 ", -1)]], 8, dm)) : G("", !0),
					Y("p", fm, [
						Y("span", null, "第 " + R(N.value.floor) + " 楼", 1),
						N.value.place ? (B(), q("span", pm, R(N.value.place), 1)) : G("", !0),
						N.value.day ? (B(), q("span", mm, R(F($i)(N.value.day, F(r))), 1)) : G("", !0),
						Y("span", { class: L(`is-${N.value.state}`) }, R(ae[N.value.state]), 3)
					]),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => F(n).jumpTo(F(n).floorStart(N.value.floor))
					}, "阅读"),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": j.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => j.value = !j.value
					}, "重来", 8, hm)
				]),
				j.value ? (B(), Z(Rp, {
					key: 0,
					store: F(n),
					target: F(n).floorRewindTarget(N.value.floor),
					onDone: _[10] ||= (e) => j.value = !1
				}, null, 8, ["store", "target"])) : G("", !0),
				N.value.lines.length ? (B(), q("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: ce,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(B(!0), q(X, null, H(N.value.lines, (e) => (B(), q("li", { key: e.index }, [Y("button", {
					type: "button",
					class: L(["stgal-recall-line", {
						"is-unread": !oe(N.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ie.value ? "true" : void 0,
					onClick: (t) => F(n).jumpTo(e.index)
				}, [e.label ? (B(), q("b", _m, R(e.label), 1)) : G("", !0), Y("span", vm, R(e.text), 1)], 10, gm)]))), 128))], 512)) : (B(), q("p", ym, "这楼没有可读的文字")),
				Y("footer", bm, [
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: N.value.pos <= 0,
						onClick: _[11] ||= (e) => se(-1)
					}, "← 上一楼", 8, xm),
					Y("span", null, R(N.value.pos + 1) + " / " + R(o.value.length), 1),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: N.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => se(1)
					}, "下一楼 →", 8, Sm)
				])
			], 8, lm)) : (B(), q("div", Cm, [
				e.narrow ? (B(), q("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => D(!0)
				}, "楼层")) : G("", !0),
				_[17] ||= Y("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				Y("h3", null, R(m.value) + " / " + R(o.value.length) + " 楼", 1),
				_[18] ||= Y("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, zp));
	}
}), Em = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, Dm = { class: "stgal-saves-side" }, Om = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, km = ["disabled"], Am = ["disabled", "title"], jm = { "data-stgal-save-count": "" }, Mm = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, Nm = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], Pm = ["src"], Fm = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, Im = { class: "stgal-saves-copy" }, Lm = {
	key: 0,
	class: "stgal-saves-tag"
}, Rm = {
	key: 1,
	class: "stgal-saves-empty"
}, zm = ["data-stgal-detail"], Bm = { class: "stgal-saves-hero" }, Vm = ["src"], Hm = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, Um = { class: "stgal-saves-meta" }, Wm = { key: 0 }, Gm = {
	key: 1,
	class: "stgal-saves-title"
}, Km = {
	key: 2,
	class: "stgal-saves-head"
}, qm = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Jm = {
	key: 5,
	class: "stgal-saves-actions"
}, Ym = ["disabled"], Xm = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, Zm = /* @__PURE__ */ J({
	__name: "SaveSlotsPane",
	props: { store: {} },
	setup(e) {
		let t = e, n = W(() => {
			let e = t.store.quickSlot.value;
			return [...e ? [{
				...e,
				isQuick: !0
			}] : [], ...t.store.saveSlots.value.map((e) => ({
				...e,
				isQuick: !1
			}))];
		}), r = W(() => t.store.saveSlots.value.length), i = W(() => r.value >= 10), a = W(() => !!t.store.position.value), o = I(""), s = W(() => n.value.find((e) => e.key === o.value) ?? null);
		U(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = I(""), l = I(!1), u = I(""), d = I(null);
		U(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : qo(e);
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
			t.store.quickSave() && (o.value = gi);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await Pn(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === qo(e) ? "" : u.value), !1);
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
		return (t, p) => (B(), q("div", Em, [Y("aside", Dm, [Y("div", Om, [Y("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, km), Y("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= K(" 存到新档位", -1), Y("small", jm, R(r.value) + "/" + R(F(10)), 1)], 8, Am)]), n.value.length ? (B(), q("ol", Mm, [(B(!0), q(X, null, H(n.value, (t) => (B(), q("li", { key: t.key }, [Y("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (B(), q("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, Pm)) : (B(), q("span", Fm)), Y("span", Im, [Y("strong", null, [t.isQuick ? (B(), q("i", Lm, "快速")) : G("", !0), K(R(f(t)), 1)]), Y("small", null, R(F(qo)(t)) + " · " + R(m(t.at)), 1)])], 8, Nm)]))), 128))])) : (B(), q("p", Rm, "还没有存档"))]), s.value ? (B(), q("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			Y("div", Bm, [e.store.thumbUrl(s.value.thumb) ? (B(), q("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, Vm)) : (B(), q("span", Hm))]),
			Y("p", Um, [
				Y("span", null, R(F(qo)(s.value)), 1),
				s.value.place ? (B(), q("span", Wm, R(s.value.place), 1)) : G("", !0),
				Y("span", null, R(m(s.value.at)), 1)
			]),
			l.value ? V((B(), q("input", {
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
			}, null, 544)), [[Cn, u.value]]) : (B(), q("h3", Gm, R(f(s.value)), 1)),
			s.value.head ? (B(), q("p", Km, R(s.value.head), 1)) : G("", !0),
			c.value === "rewind" ? (B(), Z(Rp, {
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
			}, null, 8, ["store", "target"])) : c.value ? (B(), q("div", qm, [
				Y("span", null, R(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				Y("button", {
					type: "button",
					class: L(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, R(c.value === "delete" ? "删除" : "覆盖"), 3),
				Y("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (B(), q("div", Jm, [
				Y("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-primary",
					"data-stgal-act": "read",
					onClick: p[6] ||= (e) => v(s.value)
				}, "阅读"),
				Y("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rewind",
					title: "从这个存档开一个新分支聊天，原聊天不变",
					onClick: p[7] ||= (e) => c.value = "rewind"
				}, "重来"),
				Y("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rename",
					onClick: p[8] ||= (e) => y(s.value)
				}, "改名"),
				Y("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "overwrite",
					disabled: !a.value,
					onClick: p[9] ||= (e) => c.value = "overwrite"
				}, "覆盖", 8, Ym),
				Y("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, zm)) : (B(), q("div", Xm, [p[12] ||= Y("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), Y("p", null, R(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Qm = ["data-tab"], $m = { class: "stgal-ix-bar" }, eh = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, th = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], nh = 640, rh = /* @__PURE__ */ J({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = I(null), n = I(typeof window < "u" && window.innerWidth <= nh), r = null;
		Bn(() => {
			if (Pn(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= nh);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), An(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (B(), q("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= z((t) => e.store.closeIndex(), ["self"]), a[2] ||= z(() => {}, ["stop"])]
		}, [Y("section", {
			ref_key: "el",
			ref: t,
			class: L(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [Y("header", $m, [
			a[3] ||= Y("b", { class: "stgal-ix-title" }, "目录", -1),
			Y("div", eh, [(B(), q(X, null, H(i, ([t, n]) => Y("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, R(n), 9, th)), 64))]),
			Y("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (B(), Z(Tm, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (B(), Z(Zm, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, Qm));
	}
}), ih = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], ah = {
	key: 0,
	class: "stgal-title-main"
}, oh = {
	key: 1,
	class: "stgal-title-sub"
}, sh = /* @__PURE__ */ J({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = W(() => t.title.card.value), r = W(() => k(a.value).tone);
		return (t, i) => n.value ? (B(), q("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": n.value.ancient ? void 0 : r.value,
			"data-stgal-ancient": n.value.ancient || void 0,
			"data-igs-seal": n.value.seal,
			style: tn({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= z((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (B(), q("div", ah, R(n.value.main), 1)) : G("", !0), n.value.sub ? (B(), q("div", oh, R(n.value.sub), 1)) : G("", !0)], 12, ih)) : G("", !0);
	}
}), ch = [
	"data-stgal-choice-source",
	"data-igs-pos",
	"data-igs-width",
	"data-igs-panel"
], lh = [
	"data-stgal-choice",
	"data-stgal-choice-dice",
	"onClick"
], uh = {
	key: 0,
	class: "igs-option-row",
	"data-stgal-choice-quick": ""
}, dh = ["data-stgal-choice", "onClick"], fh = ["data-stgal-choice"], ph = {
	key: 1,
	class: "igs-option-panel igs-option-items",
	"data-stgal-item-pick": ""
}, mh = { class: "igs-option-grid" }, hh = ["data-stgal-item", "onClick"], gh = ["src"], _h = { class: "igs-option-item-name" }, vh = {
	key: 1,
	class: "igs-option-item-desc"
}, yh = { class: "igs-option-row" }, bh = {
	key: 2,
	class: "igs-option-panel igs-option-actions",
	"data-stgal-item-actions": ""
}, xh = { class: "igs-option-panel-title" }, Sh = {
	key: 0,
	class: "igs-option-panel-desc"
}, Ch = { class: "igs-option-row" }, wh = ["data-stgal-give", "onClick"], Th = /* @__PURE__ */ J({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = W(() => t.store.choices.value), r = W(() => t.store.itemPanel.value), i = W(() => (Ia.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), a = W(() => (Ia.value, t.settings.choices.position)), o = W(() => (Ia.value, t.settings.choices.widthFollowsText ? "text" : "dialog")), s = W(() => n.value?.options.length ?? 0), c = W(() => s.value + (n.value?.quick.length ?? 0)), l = W(() => r.value?.item ? n.value?.items.find((e) => e.name === r.value.item) ?? null : null), u = (e) => (fr.value, pr.value?.url(e) ?? null), d = I(null);
		U(() => t.store.choiceFocus.value, async (e) => {
			if (e < 0) return;
			await Pn();
			let t = d.value?.querySelector(`[data-stgal-choice="${e}"]`);
			t?.focus({ preventScroll: !1 }), t?.scrollIntoView({ block: "nearest" });
		});
		let f = (e) => e < 9 ? {
			"aria-keyshortcuts": String(e + 1),
			title: `按 ${e + 1} 选择`
		} : {};
		function p(e) {
			e.target?.matches?.("button") && Bo("hover");
		}
		return (t, m) => n.value ? (B(), q("div", {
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
			style: tn(i.value),
			onClick: m[6] ||= z(() => {}, ["stop"]),
			onPointerenterCapture: p
		}, [r.value ? l.value ? (B(), q("div", bh, [
			Y("div", xh, "【" + R(l.value.name) + "】", 1),
			l.value.note ? (B(), q("div", Sh, R(l.value.note), 1)) : G("", !0),
			Y("div", Ch, [
				Y("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "use",
					onClick: m[2] ||= (t) => e.store.itemAction("use")
				}, "使用"),
				(B(!0), q(X, null, H(e.store.giveTo.value, (t) => (B(), q("button", {
					key: t,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					"data-stgal-give": t,
					onClick: (n) => e.store.itemAction("give", t)
				}, "交给" + R(t), 9, wh))), 128)),
				e.store.giveTo.value.length ? G("", !0) : (B(), q("button", {
					key: 0,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					title: "只填入输入框，补上要交给的人再发送",
					onClick: m[3] ||= (t) => e.store.itemAction("give")
				}, "交给…")),
				Y("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "inspect",
					onClick: m[4] ||= (t) => e.store.itemAction("inspect")
				}, "查看"),
				Y("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-back": "",
					onClick: m[5] ||= (t) => e.store.openItem(null)
				}, "返回")
			])
		])) : (B(), q("div", ph, [Y("div", mh, [(B(!0), q(X, null, H(n.value.items, (t) => (B(), q("button", {
			key: t.name,
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-item",
			"data-stgal-item": t.name,
			onClick: (n) => e.store.openItem(t.name)
		}, [
			u(t.name) ? (B(), q("img", {
				key: 0,
				class: "igs-option-item-img",
				src: u(t.name),
				alt: "",
				draggable: "false"
			}, null, 8, gh)) : G("", !0),
			Y("span", _h, [K(R(t.name), 1), t.held > 1 ? (B(), q(X, { key: 0 }, [K(" ×" + R(t.held), 1)], 64)) : G("", !0)]),
			t.note ? (B(), q("span", vh, R(t.note), 1)) : G("", !0)
		], 8, hh))), 128))]), Y("div", yh, [Y("button", {
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-mini",
			"data-stgal-item-back": "",
			onClick: m[1] ||= (t) => e.store.openItem(null)
		}, "返回")])])) : (B(), q(X, { key: 0 }, [
			(B(!0), q(X, null, H(n.value.options, (t, r) => (B(), q("button", Vn({
				key: `o:${n.value.floor}:${r}:${t}`,
				type: "button",
				class: ["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }],
				"data-stgal-choice": r,
				"data-stgal-choice-dice": n.value.dice[r] || void 0
			}, { ref_for: !0 }, f(r), { onClick: (t) => e.store.choose(r) }), R(t), 17, lh))), 128)),
			n.value.quick.length ? (B(), q("div", uh, [(B(!0), q(X, null, H(n.value.quick, (t, n) => (B(), q("button", Vn({
				key: `q:${n}:${t}`,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-option-mini",
				"data-stgal-choice": s.value + n
			}, { ref_for: !0 }, f(s.value + n), { onClick: (t) => e.store.choose(s.value + n) }), R(t), 17, dh))), 128))])) : G("", !0),
			n.value.items.length ? (B(), q("button", Vn({
				key: 1,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-item-entry-bubble",
				"data-stgal-choice": c.value,
				"data-stgal-choice-items": ""
			}, f(c.value), { onClick: m[0] ||= (t) => e.store.choose(c.value) }), "使用物品", 16, fh)) : G("", !0)
		], 64))], 44, ch)) : G("", !0);
	}
});
// src/ui/title-card.ts
function Eh(e) {
	let { store: t, settings: n } = e, r = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, i = I(null), o = 0, s = null;
	function c() {
		return s != null && r.clear(s), s = null, i.value ? (i.value = null, !0) : !1;
	}
	function l(e, t) {
		c();
		let l = Fe(n.scene.transition.speed, k(a.value).titleCard?.minMs);
		i.value = {
			...e,
			id: ++o,
			ms: l,
			ancient: t,
			seal: Array.from(e.main)[0] ?? ""
		}, Vo("title"), s = r.set(() => {
			s = null, i.value = null;
		}, l);
	}
	let u = U(() => t.arrival.value, (r) => {
		c(), Fa.value;
		let i = n.scene.titleCard;
		if (!r?.fresh || !i.enabled || e.layout.value === "log" || e.still()) return;
		let a = t.steps.value, o = t.worldview.value === "ancient", s = jt(re(a, r.from), re(a, r.index), {
			onLocation: i.onLocation,
			onTime: i.onTime,
			ancient: o
		});
		s && l(s, o);
	}), d = U(() => e.skipping(), (e) => {
		e && c();
	}), f = U(() => e.layout.value, (e) => {
		e === "log" && c();
	});
	function p() {
		u(), d(), f(), c();
	}
	return {
		card: i,
		dismiss: c,
		dispose: p,
		isOpen: () => i.value !== null
	};
}
// src/ui/window/floating.ts
function Dh() {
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
var Oh = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, kh = "button, select, input, textarea, label, a, [role=\"button\"]";
function Ah(e) {
	let t = I(null), n = I("");
	function r() {
		let n = e.value;
		t.value = Rt(n) ? de(n, Dh(), i(n), Oh()) : null;
	}
	U(e, r, { immediate: !0 });
	function a() {
		t.value &&= S(t.value, Dh());
	}
	let o = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", a), globalThis.addEventListener?.("orientationchange", a), o?.addEventListener("resize", a), o?.addEventListener("scroll", a);
	let s = null;
	function c(r, i, a) {
		let o = t.value, c = e.value;
		if (!o || !Rt(c) || r.button !== 0) return;
		let l = r.clientX, u = r.clientY, d = a === "resize";
		d && (r.preventDefault(), n.value = a);
		let f = (e) => {
			let r = e.clientX - l, s = e.clientY - u;
			!d && Math.hypot(r, s) < 6 || (d = !0, n.value = a, e.preventDefault(), t.value = i(o, r, s, Dh()));
		}, p = () => {
			s?.(), d && t.value && ve(c, t.value), n.value = "";
		};
		s?.(), document.addEventListener("pointermove", f), document.addEventListener("pointerup", p), document.addEventListener("pointercancel", p), s = () => {
			document.removeEventListener("pointermove", f), document.removeEventListener("pointerup", p), document.removeEventListener("pointercancel", p), s = null;
		};
	}
	function l(e) {
		e.target?.closest?.(kh) || c(e, xe, "move");
	}
	function u(e, t) {
		t.stopPropagation(), c(t, (t, n, r, i) => y(t, e, n, r, i), "resize");
	}
	let d = W(() => {
		let e = t.value;
		return e ? {
			left: `${e.left}px`,
			top: `${e.top}px`,
			width: `${e.width}px`,
			height: `${e.height}px`
		} : void 0;
	});
	return An(() => {
		s?.(), globalThis.removeEventListener?.("resize", a), globalThis.removeEventListener?.("orientationchange", a), o?.removeEventListener("resize", a), o?.removeEventListener("scroll", a);
	}), {
		rect: t,
		style: d,
		dragging: n,
		onBarPointerDown: l,
		onCornerPointerDown: u
	};
}
// src/ui/window/placement.ts
var jh = "data-stgal-embed", Mh = (e, t) => e.getAttribute(t) === "true";
function Nh(e) {
	let t = [...e.querySelectorAll(":scope > .mes")], n = t[ee(t.map((e) => ({
		isUser: Mh(e, "is_user"),
		isSystem: Mh(e, "is_system")
	})))], r = n?.querySelector(".mes_block > .mes_text");
	return n && r ? {
		mes: n,
		block: r.parentElement,
		text: r
	} : null;
}
function Ph(e) {
	let t = globalThis.visualViewport?.height || globalThis.innerHeight || 0, n = e ? e.getBoundingClientRect().top : t;
	return Math.max(0, Math.round(n > 0 ? Math.min(n, t) : t));
}
function Fh(e, t) {
	let n = I(!1);
	U(e, (e, n, a) => {
		let o = t();
		o && (e === "dock" && a(r(o)), e === "embedded" && a(i(o)));
	}, { immediate: !0 });
	function r(e) {
		let t = document.getElementById("form_sheld"), n = () => e.style.setProperty("--stgal-dock-h", `${Ph(t)}px`);
		n();
		let r = globalThis.visualViewport, i = typeof ResizeObserver == "function" && t ? new ResizeObserver(n) : null;
		return t && i?.observe(t), globalThis.addEventListener("resize", n), r?.addEventListener("resize", n), r?.addEventListener("scroll", n), () => {
			i?.disconnect(), globalThis.removeEventListener("resize", n), r?.removeEventListener("resize", n), r?.removeEventListener("scroll", n), e.style.removeProperty("--stgal-dock-h");
		};
	}
	function i(e) {
		let t = document.getElementById("chat"), r = null, i = () => {
			r?.removeAttribute(jh), r = null;
		}, a = () => {
			let a = t ? Nh(t) : null;
			if (!a) i(), e.parentElement !== document.body && document.body.appendChild(e), n.value = !1;
			else {
				if (r !== a.mes && (i(), r = a.mes, r.setAttribute(jh, "")), e.nextElementSibling !== a.text || e.parentElement !== a.block) {
					let n = e.contains(document.activeElement);
					a.block.insertBefore(e, a.text), n && e.querySelector(".stgal-overlay")?.focus({ preventScroll: !0 }), requestAnimationFrame(() => Ih(t, e));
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
function Ih(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
	r.bottom > n.bottom ? e.scrollTop += Math.min(r.bottom - n.bottom, r.top - n.top) : r.top < n.top && (e.scrollTop -= n.top - r.top);
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var Lh = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], Rh = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-worldview",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], zh = {
	key: 0,
	class: "stgal-fullscreen-notice",
	role: "status"
}, Bh = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, Vh = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, Hh = { id: "igs-bar-btns" }, Uh = { id: "igs-bar-pinned" }, Wh = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], Gh = ["innerHTML"], Kh = { class: "stgal-stage-body" }, qh = {
	key: 4,
	class: "stgal-empty"
}, Jh = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Yh = ["data-igs-dialog-skin"], Xh = ["data-stgal-corner", "onPointerdown"], Zh = /* @__PURE__ */ J({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Zo(n.host, n.settings), o = zn(() => import("./modules/HudBar.js")), s = n.settings.modules.hud === !0, c = W(() => i.cast.value);
		U([
			i.steps,
			i.cursor,
			dr
		], () => dr.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let l = W(() => k(a.value)), u = I(null);
		U([u, () => l.value.id], ([e], t, n) => {
			e && n(Ae(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = W(() => l.value.dread === void 0 ? void 0 : String(l.value.dread));
		U(() => i.worldview.value, (e) => b(e), { immediate: !0 });
		let f = W(() => (La.value, n.settings.reader.window)), p = W(() => Rt(f.value)), m = Ah(f), h = () => document.getElementById("stgal-root"), g = Fh(f, h), _ = W(() => f.value === "embedded" && !g.embedded.value ? "overlay" : f.value), v = wn(h), y = W(() => {
			La.value;
			let e = n.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		U(u, (e, t, n) => {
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
		let x = I(xt());
		U(x, (e) => mt(e));
		let S = I(!1), C = W(() => i.layout.value === "adv"), w = W(() => !S.value && !!i.choices.value);
		U(() => i.layout.value, () => {
			S.value = !1;
		});
		let T = () => !!document.querySelector(".stgal-gallery-overlay"), E = es({
			hold: {
				active: () => D.isOpen(),
				release: () => D.dismiss()
			},
			host: n.host,
			store: i,
			dialogHidden: S,
			overlayOpen: () => i.indexTab.value !== "" || Q.value.open || T(),
			pageActive: () => document.visibilityState !== "hidden"
		}), D = Eh({
			store: i,
			settings: n.settings,
			still: () => !!E.skip.value || uo(),
			skipping: () => !!E.skip.value,
			layout: i.layout
		});
		U(() => i.arrival.value, (e) => {
			if (!e?.fresh || E.skip.value) return;
			let t = i.steps.value;
			for (let n = Math.max(0, e.from + 1); n <= e.index; n++) if (t[n]?.event.kind === "item") {
				Vo("item-gain");
				return;
			}
		});
		let O = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: S,
			hasDialog: C,
			playback: E,
			fullscreen: v
		}, A = W(() => E.skip.value ? E.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : E.auto.value ? E.pause.value ? `自动播放 · ${Qo[E.pause.value]}` : "自动播放" : ""), ee = W(() => (Pa.value, Le({
			settings: n.settings.toolbar,
			available: (e) => xs(e, O),
			dialogShown: C.value && !S.value && Go(i.current.value?.event)
		})));
		jn(Ss, {
			ctx: O,
			placement: ee,
			align: W(() => (Pa.value, n.settings.toolbar.dialogBarAlign))
		});
		let j = W(() => (Pa.value, n.settings.toolbar.plate)), te = W(() => {
			Pa.value;
			let e = Ge(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function ne() {
			za() ? r("close") : ie.value?.focus({ preventScroll: !0 });
		}
		let M = I(null);
		function re() {
			let e = u.value, t = M.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = Et(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		U([u, () => l.value.id], () => void Pn(re), { flush: "post" });
		let N = W(() => {
			switch (i.layout.value) {
				case "nvl": return Zc;
				case "log": return _l;
				default: return Vc;
			}
		}), ie = I(null), ae = i.chosenLayout.value === "log" ? "adv" : i.chosenLayout.value;
		function se(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return S.value ? S.value = !1 : E.advance(), !0;
				case "force-skip": return E.toggleSkip("all"), !0;
				case "log": return !i.autoLog.value && (i.chosenLayout.value === "log" ? i.setLayout(ae) : (ae = i.chosenLayout.value, i.setLayout("log")), !0);
				case "turn-first": return i.indexJump("first");
				case "turn-latest": return i.jumpToEnd(), !0;
			}
			let t = bs.get(e);
			return !t?.run || !xs(e, O) || t.disabled?.(O) ? !1 : (t.run(O), !0);
		}
		function ce(e) {
			if (T()) return;
			let t = cs(e, ie.value);
			if (t) {
				if (Q.value.open) t === "close" && (e.preventDefault(), ne());
				else if (i.indexTab.value) t === "close" && (e.preventDefault(), i.closeIndex());
				else if (ns.has(t)) {
					if (!w.value) return;
					e.preventDefault(), t === "choice" ? i.choose(Me(e.code)) : i.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && v.active.value ? (e.preventDefault(), v.exit()) : t === "close" && w.value && i.collapseChoices() ? (e.preventDefault(), ie.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), se(t));
			}
		}
		let le = null, ue = null;
		function de() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		let fe = () => void i.refresh();
		return Bn(() => {
			window.addEventListener("stgal:packs-changed", fe), i.refresh(), le = ur(n.host, () => void i.refresh()), ue = Ta(() => void i.refresh()), document.addEventListener("keydown", ce), document.addEventListener("visibilitychange", de), ie.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", i.flushProgress);
		}), An(() => {
			window.removeEventListener("stgal:packs-changed", fe), Q.value.open && za(), E.dispose(), D.dispose(), i.flushProgress(), dr.value?.stop(), le?.(), ue?.(), document.removeEventListener("keydown", ce), document.removeEventListener("visibilitychange", de), window.removeEventListener("pagehide", i.flushProgress);
		}), (t, n) => (B(), q("div", {
			ref_key: "overlayEl",
			ref: ie,
			class: "stgal-overlay",
			"data-stgal-window": _.value,
			"data-stgal-fullscreen": F(v).active.value || void 0,
			"data-stgal-dragging": F(m).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [Y("div", {
			ref_key: "stageEl",
			ref: u,
			class: L(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !x.value,
				"igs-dialog-hidden": S.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value,
			"data-stgal-worldview": F(i).worldview.value,
			"data-igs-bar-plate": j.value,
			style: tn([
				te.value,
				y.value,
				F(v).active.value ? void 0 : F(m).style.value
			]),
			"data-stgal-auto": F(E).auto.value ? "1" : void 0,
			"data-stgal-skip": F(E).skip.value || void 0,
			"data-stgal-pause": F(E).pause.value || void 0
		}, [
			F(v).notice.value ? (B(), q("div", zh, R(F(v).notice.value), 1)) : G("", !0),
			Y("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[2] ||= (e) => F(v).active.value || F(m).onBarPointerDown(e)
			}, [
				n[4] ||= Y("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				A.value ? (B(), q("span", Bh, R(A.value), 1)) : G("", !0),
				Y("div", Vh, [
					V(Y("div", Hh, [(B(!0), q(X, null, H(ee.value.top, (e) => (B(), Z(zs, {
						id: e.id,
						key: e.id,
						ctx: O,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[kn, !x.value]]),
					Y("div", Uh, [(B(!0), q(X, null, H(ee.value.pinned, (e) => (B(), Z(zs, {
						id: e.id,
						key: e.id,
						ctx: O,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))]),
					Y("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: x.value ? "展开工具栏" : "收起工具栏",
						"aria-label": x.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !x.value,
						onClick: n[0] ||= (e) => x.value = !x.value,
						innerHTML: F(ls).toggleBar
					}, null, 8, Wh),
					Y("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[1] ||= (e) => r("close"),
						innerHTML: F(ls).close
					}, null, 8, Gh)
				])
			], 32),
			Y("main", Kh, [
				n[6] ||= Y("div", {
					class: "igs-click-layer",
					"aria-hidden": "true"
				}, null, -1),
				s ? (B(), Z(F(o), {
					key: 0,
					scene: F(i).scene.value,
					cast: c.value,
					suppressed: w.value
				}, null, 8, [
					"scene",
					"cast",
					"suppressed"
				])) : G("", !0),
				(B(), Z(Rn(N.value), { store: F(i) }, null, 8, ["store"])),
				w.value ? (B(), Z(Th, {
					key: 1,
					store: F(i),
					settings: e.settings,
					"data-stgal-choice-layout": F(i).layout.value
				}, null, 8, [
					"store",
					"settings",
					"data-stgal-choice-layout"
				])) : G("", !0),
				Ln(sh, { title: F(D) }, null, 8, ["title"]),
				Ln(Ap, { store: F(i) }, null, 8, ["store"]),
				Ln(Mp, { store: F(i) }, null, 8, ["store"]),
				F(i).indexTab.value ? (B(), Z(rh, {
					key: 2,
					store: F(i)
				}, null, 8, ["store"])) : G("", !0),
				F(Q).open ? (B(), Z(Dp, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: F(i),
					onClose: ne
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : G("", !0),
				F(i).steps.value.length ? G("", !0) : (B(), q("div", qh, "当前聊天没有可演出的内容。")),
				Y("div", Jh, [Y("div", {
					ref_key: "probeEl",
					ref: M,
					class: "igs-dialog",
					"data-igs-dialog-skin": l.value.id
				}, [...n[5] ||= [Y("div", { class: "igs-text" }, "　", -1)]], 8, Yh)])
			]),
			p.value && !F(v).active.value ? (B(!0), q(X, { key: 1 }, H(F(oe), (e) => (B(), q("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => F(m).onCornerPointerDown(e, t),
				onClick: n[3] ||= z(() => {}, ["stop"])
			}, null, 40, Xh))), 128)) : G("", !0)
		], 14, Rh)], 8, Lh));
	}
}), Qh = "stgal-root", $h = null, eg = null;
function tg() {
	return !!document.getElementById(Qh);
}
function ng(e, t) {
	if (document.getElementById(Qh)) return;
	let n = document.createElement("div");
	n.id = Qh, document.body.appendChild(n), Mo(t), $h = Tn(Zh, {
		host: e,
		settings: t,
		onClose: () => rg()
	}), $h.mount(n), eg = Lf(n);
}
function rg() {
	eg?.(), eg = null, $h &&= ($h.unmount(), null), document.getElementById(Qh)?.remove(), No();
}
// src/host/power.ts
var ig = /* @__PURE__ */ new Set();
function ag(e) {
	return ig.add(e), () => ig.delete(e);
}
async function og(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, P(e), n || rg();
		for (let e of ig) e(n);
		await Zr(e, t), await Vt({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var sg = "stgal-qr", cg = "ST-Gal", lg = null, ug = null;
function dg() {
	ug?.remove(), ug = null;
}
function fg(e, t) {
	dg();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", dg);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), dg(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), ug = n;
}
function pg() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function mg(e, t, n) {
	let r = document.createElement("div");
	r.id = sg, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${cg}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void og(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void og(e, t, !0)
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
		t.enabled ? n.openReader() : fg(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), fg(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), fg(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function hg(e, t, n) {
	let r = document.getElementById(sg);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = pg();
	i && (r && r.parentElement === i || (r?.remove(), i.append(mg(e, t, n))));
}
function gg(e, t, n) {
	if (lg) return;
	let r = () => hg(e, t, n);
	lg = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && lg.observe(i, {
		childList: !0,
		subtree: !0
	}), lg.observe(document.body, { childList: !0 }), ag(() => document.getElementById(sg)?.stgalSync?.()), r();
}
function _g(e, t, n) {
	hg(e, t, n);
}
// src/ui/settings-panel.ts
var vg = "stgal-settings-panel", yg = [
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
function bg(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function xg(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(vg)) return;
	let i = document.createElement("div");
	i.id = vg, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${bg("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${bg("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${bg("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${bg("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${yg.map(([e, n]) => bg(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		og(e, t, n.target.checked);
	}), ag((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, P(e), _g(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Cr(t), P(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, P(e), Zr(e, t);
	});
	for (let [n, , r] of yg) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, P(e), r === "sync" ? Vt({
			host: e,
			settings: t
		}) : r === "shop" && lr.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of yg) a(`mod-${e}`).checked = t.modules[e] === !0;
		_g(e, t, n), Vt({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var Sg = !1;
async function Cg(e, t) {
	if (Sg) return 0;
	Sg = !0;
	let n = 0;
	try {
		let r = (await Un(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = ie(r.map((e) => Kn(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!ar(e, o)) try {
				await Qn(e, t, o, ai(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Sg = !1;
	}
	return n;
}
function wg(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Cg(e, t);
	});
}
// src/main.ts
async function Tg() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = yr();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = Tt(e);
	E(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), Se(t.theme), Yn(e, t);
	let n = {
		openReader: () => {
			t.enabled && ng(e, t);
		},
		closeReader: () => rg(),
		openSettings: () => {
			let n = tg();
			n || ng(e, t), Ra({ closeReader: !n });
		}
	};
	Sr(e, t, n), gg(e, t, n), xg(e, t, n), Qr(e, t), wg(e, t), br(), await Vt({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Eg() {
	Tg();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Eg) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Eg, { once: !0 }) : Eg();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
