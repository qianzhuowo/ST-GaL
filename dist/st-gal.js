import { $ as e, $t as t, A as n, At as r, B as i, Bn as a, Bt as o, C as s, Ct as c, D as l, Dt as u, E as d, Et as f, F as p, Fn as m, Ft as h, G as g, Gn as _, Gt as v, H as y, Hn as b, Ht as x, I as S, In as C, It as w, J as T, Jn as E, Jt as D, K as O, Kn as k, Kt as A, L as j, Ln as M, Lt as N, M as ee, Mt as P, N as te, Nt as F, O as ne, Ot as re, P as ie, Pt as ae, Q as oe, Qt as se, R as ce, Rn as le, Rt as ue, S as de, St as fe, T as pe, Tt as me, U as he, Un as ge, Ut as _e, V as ve, Vn as ye, Vt as be, W as xe, Wn as Se, Wt as Ce, X as we, Xn as Te, Xt as Ee, Y as De, Yn as Oe, Yt as ke, Z as Ae, Zn as je, Zt as Me, _ as Ne, _t as Pe, a as Fe, an as Ie, at as Le, b as Re, bt as ze, c as Be, ct as Ve, d as He, dt as Ue, en as We, et as Ge, f as Ke, ft as qe, g as Je, gt as Ye, h as Xe, ht as Ze, i as Qe, in as $e, it as et, j as tt, jt as nt, k as rt, kt as it, l as at, lt as ot, m as st, mt as ct, n as lt, nn as ut, nt as dt, o as ft, on as pt, ot as mt, p as ht, pt as gt, q as _t, qn as vt, qt as yt, r as bt, rn as xt, rt as St, s as Ct, sn as wt, st as Tt, t as Et, tn as Dt, tt as Ot, u as kt, ut as At, v as jt, vt as Mt, w as Nt, wt as Pt, x as Ft, xt as It, y as Lt, yt as Rt, z as zt, zn as Bt, zt as Vt } from "./modules/settings.js";
import { i as Ht, r as Ut, t as Wt } from "./modules/registry.js";
import { a as Gt, c as Kt, d as qt, f as Jt, i as Yt, l as Xt, m as Zt, o as Qt, p as $t, r as en, s as tn, t as nn, x as rn } from "./modules/framing.js";
import { E as I, h as L, it as an, m as on, nt as R, ot as z, rt as sn, y as cn } from "./modules/reactivity.esm-bundler.js";
import { C as ln, E as un, S as dn, T as fn, a as pn, b as mn, f as hn, h as gn, l as _n, m as vn, r as yn, s as bn, t as xn, v as Sn, w as Cn, x as wn } from "./modules/store.js";
import { A as B, C as Tn, D as En, E as Dn, F as V, M as On, N as H, O as U, P as kn, S as An, T as jn, _ as Mn, a as Nn, b as Pn, c as Fn, d as W, f as G, g as K, h as q, i as In, j as Ln, k as Rn, l as J, m as Y, n as zn, o as Bn, p as X, r as Vn, s as Hn, t as Un, u as Z, v as Wn, w as Gn, y as Q } from "./modules/runtime-dom.esm-bundler.js";
import { n as Kn, t as qn } from "./modules/stats-hook.js";
import { n as Jn, r as Yn, t as Xn } from "./modules/chat.js";
import { i as Zn } from "./modules/directive-tags.js";
import { a as Qn, c as $n, d as er, f as tr, h as nr, i as rr, l as ir, m as ar, n as or, p as sr, r as cr, s as lr, t as ur, u as dr } from "./modules/service.js";
import { r as fr } from "./modules/character-hook.js";
import { t as pr } from "./modules/events.js";
import { t as mr } from "./modules/bgm-hook.js";
import { n as hr, r as gr, t as _r } from "./modules/fullscreen.js";
import { n as vr, t as yr } from "./modules/item-hook.js";
import { n as br, t as xr } from "./modules/challenge-hook.js";
import { n as Sr, t as Cr } from "./modules/mahjong-hook.js";
import { t as wr } from "./modules/live2d-hook.js";
import { r as Tr } from "./modules/actions.js";
// src/host/context.ts
function Er() {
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
function Dr() {
	Wt("hello", () => import("./modules/hello.js")), Wt("state", () => import("./modules/state.js")), Wt("gallery", () => import("./modules/gallery.js")), Wt("items", () => import("./modules/items.js")), Wt("bgm", () => import("./modules/bgm.js")), Wt("profile", () => import("./modules/profile.js")), Wt("stats", () => import("./modules/stats.js")), Wt("live2d", () => import("./modules/live2d.js")), Wt("challenge", () => import("./modules/challenge.js")), Wt("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var Or = "stgal-wand-entry";
function kr(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Or)) return;
	let i = document.createElement("div");
	i.id = Or, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Ar(t);
}
function Ar(e) {
	let t = document.getElementById(Or);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/match.ts
function jr(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Mr(e, t, n) {
	if (!e) return null;
	let r = qt(e, t, n);
	if (r) return {
		...r,
		ref: e[r.slot]
	};
	if (e.默认) return {
		ref: e.默认,
		slot: "默认",
		quality: "default"
	};
	if (e.平和) return {
		ref: e.平和,
		slot: "平和",
		quality: "calm"
	};
	let i = Object.keys(e).find((t) => e[t]);
	return i ? {
		ref: e[i],
		slot: i,
		quality: "any"
	} : null;
}
function Nr(e, t, n, r, i = "") {
	let a = jr(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Mr(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Mr(e.characters[a], r, t.moodGroups);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function Pr(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = Zt(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
var Fr = (e) => {
	let t = c(e);
	return t === "midnight" ? "night" : t;
};
function Ir(e, t) {
	let n = Fr(t);
	return !n || !e ? null : Object.keys(e).find((t) => {
		let r = e[t];
		return !!(typeof r == "string" ? r : r?.url) && Fr(t) === n;
	}) ?? null;
}
function Lr(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Rr(e, t, n) {
	let r = Lr(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = Pr(o.times, n.time, t.timeGroups) ?? Ir(o.times, n.time);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = Pr(r.weathers, n.weather, t.weatherGroups);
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
var zr = "assets/backgrounds/", Br = Object.freeze([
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
function Vr(e, t, n) {
	let r = new Set(e), i = {}, a = (e) => `${n}${zr}${e}`;
	for (let e of Br) {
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
function Hr(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let [e, r] of Object.entries(n.scenes)) if (t.add(e.trim()), typeof r == "object") for (let e of r.words ?? []) e.trim() && t.add(e.trim());
	return t;
}
// src/assets/library.ts
function Ur(e) {
	let { groups: t, groupId: n } = e.ctx();
	return Array.isArray(t) ? t.find((e) => String(e?.id) === String(n)) : void 0;
}
function Wr(e) {
	if (e.ctx().groupId != null) return {
		title: String(Ur(e)?.name || "群聊"),
		cover: ""
	};
	let t = Gr(e)[0], n = t?.avatar, r = n && n !== "none" && !/[\\/]/.test(n) && !/^\.{1,2}$/.test(n) ? `/characters/${encodeURIComponent(n)}` : "";
	return {
		title: t?.name || "ST-GaL",
		cover: r
	};
}
function Gr(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null) {
		let t = Ur(e);
		return (Array.isArray(t?.members) ? t.members : []).map((e) => n.find((t) => t.avatar === e)).filter((e) => !!e?.name);
	}
	let r = t.characterId == null ? void 0 : n[Number(t.characterId)];
	return r?.name ? [r] : typeof t.name2 == "string" && t.name2 ? [{ name: t.name2 }] : [];
}
function Kr(e) {
	return Gr(e).map((e) => e.name);
}
function qr(e) {
	return Gr(e).map((e) => {
		let t = e.data?.extensions?.stgal?.worldview;
		return typeof t == "string" ? t : "";
	});
}
function Jr(e) {
	return e.默认 || Object.values(e).find(Boolean);
}
function Yr(e, t, n, r, i, a) {
	let o = e?.frames, s = o?.[tn(t, n, r)];
	return {
		author: s ?? o?.[tn(t, n)],
		base: s ? i : a || i
	};
}
function Xr(e = {}) {
	let t = L([]), n = L(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
	function o() {
		let e = Xt, n = [], r = [];
		for (let i of t.value) e = Jt(e, i.moodGroups), n = Jt(n, i.timeGroups), r = Jt(r, i.weatherGroups);
		return {
			moodGroups: e,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function s(e) {
		let n = [];
		for (let t of e) {
			let e = await _n(t);
			e && n.push(e);
		}
		a.clear(), t.value = n;
	}
	function c(e, t) {
		n.value;
		let o = fn(t);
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
		} : (i.has(s) || (i.add(s), bn(e.characterName, o).then((e) => {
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
			let t = jr(n.library, e);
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
		return Zt(e, o().moodGroups) ?? e;
	}
	function f(e, t, n) {
		let r = n ? e.library.characterOutfits[t]?.[n]?.moods : e.library.characters[t];
		if (!r) return null;
		let i = Jr(r);
		if (!i) return null;
		let a = tn(t, n);
		return {
			pack: e,
			key: a,
			character: t,
			outfit: n,
			slots: r,
			base: i,
			id: Kt(e.characterName, a)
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
			let t = Nr(a.library, i, e, n, r);
			if (t.ref) {
				let e = f(a, t.character, t.outfit), n = c(a, t.ref), { author: r, base: i } = Yr(a.library, t.character, t.outfit, t.slot, t.ref, e?.base), o = i === t.ref ? n.url : c(a, i).url;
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
			library: Vr(Hr(t.value.map((e) => e.library)), r, Oe())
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
			let i = Rr(r, t, e);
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
			let i = Rr(r, t, e);
			if (!i.ref) continue;
			let a = fn(i.ref);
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
		} : c(i, dn + n.slice(r + 1));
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
var Zr = "ST-GaL", Qr = 1, $r = 0, ei = 40, ti = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function ni(e) {
	return e.length > ei ? `${e.slice(0, ei).join("、")}等` : e.join("、");
}
function ri(e, t = []) {
	let n = [];
	for (let t of e) {
		let e = t.library;
		for (let [t, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[t] ?? {}), o = e.characterAliases[t] ?? [], s = `- ${t}`;
			o.length && (s += `（又称${ni(o)}）`), i.length && (s += `：表情 ${ni(i)}`), a.length && (s += `；服装 ${ni(a)}`), n.push(s);
		}
		for (let [t, r] of Object.entries(e.characterOutfits)) e.characters[t] || n.push(`- ${t}：服装 ${ni(Object.keys(r))}`);
	}
	let r = [...new Set([...e.flatMap((e) => Object.keys(e.library.scenes)), ...t].filter((e) => e !== "默认"))], i = [];
	return n.length && i.push("可用角色立绘（优先使用列出的名字与表情）：", ...n), r.length && i.push(`可用场景：${ni(r)}`), i.join("\n");
}
function ii(e, t = xe, n = []) {
	let r = ri(e, n);
	return [
		ti,
		De(t),
		r
	].filter(Boolean).join("\n");
}
function ai(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = T({
		card: qr(e),
		packs: n.map((e) => e.worldview),
		manual: t.worldview
	}).id, a = t.defaultBackgrounds ? Object.keys(Vr(Hr(n.map((e) => e.library)), i, "").scenes) : [], o = t.enabled && t.prompt.enabled ? ii(n, i, a) : "";
	r.setExtensionPrompt(Zr, o, Qr, t.prompt.depth, !1, $r);
}
// src/prompt/sync.ts
async function oi(e, t) {
	let n = [];
	for (let t of Kr(e)) try {
		let e = await _n(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	ai(e, t, n);
}
function si(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void oi(e, t)), oi(e, t);
}
function ci(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function li(e, t, n) {
	let r = t === "nvl" ? 2 : Math.max(1, Math.min(3, Math.floor(Number(t)) || 1)), i = /* @__PURE__ */ new Map(), a = "", o = [], s = [];
	return e.map((e) => {
		if (e.kind === "scene") {
			let t = e.location.trim();
			t && t !== a && (i.clear(), o = [], s = [], a = t);
		} else if (e.kind === "narration" && !s.length && n) s = n(e.text).slice(0, r), o = [...s], s.forEach((e, t) => i.set(e, t));
		else if ((e.kind === "say" || e.kind === "thought") && e.character) {
			let n = e.character;
			o = [n, ...o.filter((e) => e !== n)].slice(0, r), t === "nvl" ? s.includes(n) || (s = s.length < r ? [...s, n] : s.map((e) => e === o[1] ? e : n)) : (i.has(n) || i.set(n, i.size), s = [...o].sort((e, t) => i.get(e) - i.get(t)));
		}
		return s;
	});
}
var ui = [
	[],
	[50],
	[22, 78],
	[
		18,
		50,
		82
	]
];
function di(e, t, n = !1) {
	return t ? e === "adv" ? ui[t] : t === 1 ? n ? [50] : [20] : n ? [26, 74] : [13.5, 86.5] : [];
}
function fi(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function pi(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function mi(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(pi(n)) : n.index > t && a.push(pi(n)) : n.floor === r - 1 && n.index < t && i.push(pi(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: te(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function hi(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function gi(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function _i(e) {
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
function vi(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!rt(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function yi(e, t, n, r = -1, i = vi(e)) {
	let a = e[t];
	if (!a || !rt(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: hi(_i(a)),
		hash: c === void 0 ? "" : gi(c)
	};
}
function bi(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function xi(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function Si(e, t, n, r = vi(e)) {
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
	let o = r.get(a), s = o.map((t) => hi(_i(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && gi(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var Ci = "stgal.reading:", wi = "stgal_reading", Ti = "quick";
function Ei() {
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
function Di(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function Oi(e) {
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
function ki(e) {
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
var Ai = /^(https?:|\/|user\/|cg:|pack:)/;
function ji(e) {
	let t = ki(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && Ai.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Mi = (e, t) => t.at - e.at;
function Ni(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = ji(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Mi).slice(0, 10);
}
function Pi(e) {
	let t = Ei();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = ki(n.last), t.far = ki(n.far);
	let r = Oi(n.read);
	t.read = Di(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = ji(n.quick);
	return t.quick = i ? {
		...i,
		key: Ti
	} : null, t.slots = Ni(n.slots), t;
}
var Fi = (e, t) => e ? t && t.at > e.at ? t : e : t, Ii = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Li = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function Ri(e, t) {
	let n = Pi(e), r = Pi(t), i = Oi(n.read);
	for (let e of Oi(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Li(o.get(e.key), e));
	return {
		v: 1,
		last: Fi(n.last, r.last),
		far: Ii(n.far, r.far),
		read: Di(i),
		partial: a,
		quick: Li(n.quick, r.quick),
		slots: [...o.values()].sort(Mi).slice(0, 10)
	};
}
function zi(e, t, n) {
	let r = Pi(e), i = (e) => !!(e && e.floor <= t), a = [...Oi(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: Di(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Bi(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = Ei(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = Di(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(Ci + s, JSON.stringify(n)), o.localWrites++;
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
		return ji({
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
			if (g(), s = n, c = Ei(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(Ci + s);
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
				c = Ri(t, n), n && (u = JSON.stringify(Pi(n)));
			}
			return l = Oi(c.read), f++, p();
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
			let t = x(e, Ti, c.quick?.name ?? "");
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
			s && (c = Pi(e), l = Oi(c.read), y());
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
var Vi = "stgal.rewind", Hi = "已从此处开始新分支，原剧情保留在原聊天", Ui = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", Wi = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Gi = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, Ki = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), qi = (e) => ({
	ok: !1,
	reason: e,
	text: Gi[e]
});
function Ji(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function Yi(e) {
	try {
		e?.removeItem(Vi);
	} catch {}
}
async function Xi(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = Xn(t.host);
	if (!a || !r) return qi("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return qi("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return qi("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return qi("swipe-changed");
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
			seed: zi(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Vi, JSON.stringify(i));
	} catch {
		return Yi(r), qi("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return Yi(r), qi("branch-failed");
	let f = Ji(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Vi, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function Zi(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = Ji(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (Yi(n), null) : Ki(e, String(r.from ?? "")) || r.branch && !Ki(e, r.branch) ? null : (Yi(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function Qi(e) {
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
var $i = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), ea = "stgal.index.group";
function ta(e) {
	return $i.some(([t]) => t === e) ? e : "place";
}
function na(e = globalThis.localStorage) {
	try {
		return ta(e?.getItem(ea));
	} catch {
		return "place";
	}
}
function ra(e, t = globalThis.localStorage) {
	try {
		t?.setItem(ea, e);
	} catch {}
}
var ia = Object.freeze({
	chapter: 34,
	floor: 56
}), aa = (e) => String(e).padStart(2, "0");
function oa(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${aa(t.getMonth() + 1)}-${aa(t.getDate())}`;
}
function sa(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? oa(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : oa(n);
}
function ca(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function la(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? ca(e.day, n) : "" : t === "place" ? e.place : "";
}
function ua(e, t, n = /* @__PURE__ */ new Set(), r = oa(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = la(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function da(e, t = ia) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function fa(e, t, n, r, i = 8) {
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
function pa(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function ma(e, t, n, r = oa(Date.now())) {
	let i = ua(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function ha(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function ga(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/stage/dice-check.ts
var _a = "meta:检定结果";
function va(e) {
	let t = e;
	return !!t && typeof t.getAttributeValue == "function" && typeof t.checkByCharacter == "function" && typeof t.contest == "function";
}
var ya = {
	普通: 0,
	困难: 1,
	极难: 2
}, ba = [
	1,
	2,
	5
], xa = /^(发起方(?:成功|胜|失败|败|负)|平局)$/;
function Sa(e) {
	return String(e ?? "").replace(/^[\s"'`“”‘’「」『』]+|[\s"'`“”‘’「」『』]+$/g, "").replace(/[[\]【】()（）]/g, " ").replace(/[，,；;]\s*/g, " ").replace(/[\s　]+/g, " ").trim().replace(/^对抗(?:检定)?\s*[:：]\s*/, "对抗 ").replace(/^对抗检定\s+/, "对抗 ").replace(/^普通检定\s*[:：]?\s*/, "检定 ").replace(/^检定\s*[:：]\s*/, "检定 ");
}
function Ca(e) {
	let t = {};
	return {
		rest: e.replace(/(\S+?)\s*[=＝]\s*(\S+)/g, (e, n, r) => (t[n] = r, " ")).replace(/\s+/g, " ").trim(),
		params: t
	};
}
function wa(e) {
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
function Ta(e, t) {
	for (let [n, r] of Object.entries(e)) {
		if (n === "奖惩") return "奖惩骰需要本地掷骰，骰子系统的公开接口不支持";
		if (/^dc$/i.test(n)) return "DC（d20）检定需要本地掷骰与战斗六维，新版不支持";
		if (!t.includes(n)) return `无法识别的参数：${n}=${r}`;
		if (n === "难度" && !(r in ya)) return `难度只写 普通/困难/极难：${r}`;
		if (n === "平局" && !xa.test(r)) return `平局只写 发起方成功/发起方失败/平局：${r}`;
	}
	return null;
}
function Ea(e) {
	let t = Sa(e);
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
		let { rest: e, params: n } = Ca(t.slice(3)), r = Ta(n, ["难度"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = wa(e);
		return i ? {
			kind: "check",
			actor: i,
			difficulty: ya[n.难度 ?? "普通"] ?? 0
		} : {
			kind: "invalid",
			reason: "普通检定命令格式应为：检定 <角色> <属性>"
		};
	}
	if (t.startsWith("对抗 ")) {
		let { rest: e, params: n } = Ca(t.slice(3)), r = Ta(n, ["难度", "平局"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = e.replace(/\s*[VvＶｖ][SsＳｓ]\s*/g, " vs ").replace(/\s+(?:对|对抗)\s+/g, " vs ").split(/\s+vs\s+/i), a = i.length === 2 ? wa(i[0]) : null, o = i.length === 2 ? wa(i[1]) : null;
		if (!a || !o) return {
			kind: "invalid",
			reason: "对抗检定命令格式应为：对抗 <角色> <属性> vs <角色> <属性>"
		};
		let s = n.平局 ?? "";
		return {
			kind: "contest",
			left: a,
			right: o,
			difficulty: ya[n.难度 ?? "普通"] ?? 0,
			tieRule: /发起方(?:成功|胜)/.test(s) ? "initiator_win" : s === "平局" ? "tie" : "initiator_lose"
		};
	}
	return {
		kind: "invalid",
		reason: `无法识别的骰子命令：${t}`
	};
}
function Da(e, t) {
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
var Oa = (e, t) => t ? e.replace(/<user>|\{\{user\}\}/gi, t) : e;
function ka(e, t) {
	let n = null;
	try {
		n = e.getAttributeValue(t.name, t.attribute);
	} catch {
		n = null;
	}
	let r = Number(n);
	return n == null || n === "" || !Number.isFinite(r) ? null : r;
}
async function Aa(e, t, n = "") {
	let r = Ea(e);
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
			let e = Oa(r.actor.name, n), i = ka(t, r.actor);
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
			let s = Da(o, i), c = Math.floor(i / ba[r.difficulty]), l = s.level >= r.difficulty ? s.name : s.level >= 0 ? `失败（${s.name}，未达${r.difficulty === 2 ? "极难" : "困难"}）` : s.name;
			return {
				ok: !0,
				line: `元叙事：${e}发起了【${r.actor.attribute}】检定，1d100=${o}，需≤${c}，【${l}】。`
			};
		}
		let e = Oa(r.left.name, n), i = Oa(r.right.name, n), a = ka(t, r.left);
		if (a === null) return {
			ok: !1,
			reason: `未找到 ${e} 的属性「${r.left.attribute}」`
		};
		let o = ka(t, r.right);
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
		let u = Da(c, a), d = Da(l, o), f = u.level > d.level ? "left" : u.level < d.level ? "right" : r.tieRule === "initiator_win" ? "left" : r.tieRule === "tie" ? "tie" : "right", p = f === "left" ? `${e}胜出` : f === "right" ? `${i}胜出` : "双方平局";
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
function ja(e, t) {
	let n = e.trim(), r = n && !/[。！？!?…]$/.test(n) ? `${n}。` : n;
	if (!t) return r;
	let i = `<${_a}>\n${t}\n</${_a}>`;
	return r ? `${r} ${i}` : i;
}
// src/host/acu.ts
var Ma = () => globalThis.AutoCardUpdaterAPI ?? null;
function Na() {
	let e = Ma();
	if (typeof e?.exportTableAsJson != "function") return [];
	try {
		return Ge(e.exportTableAsJson());
	} catch {
		return [];
	}
}
function Pa(e) {
	let t = Ma();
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
function Fa() {
	let e = [
		() => globalThis,
		() => globalThis.top,
		() => globalThis.parent
	];
	for (let t of e) try {
		let e = t()?.AcuDice;
		if (va(e)) return e;
	} catch {}
	return null;
}
// src/host/input.ts
var Ia = "#send_textarea", La = "#send_but";
function Ra(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function za(e, t, n = document) {
	let r = n.querySelector(Ia);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(La);
		return t ? (Ra(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return Ra(r, e), { ok: !0 };
}
function Ba(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var Va = [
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
], Ha = Va.flatMap((e) => [...e.tabs]), $ = L({
	open: !1,
	tab: "look",
	closeReader: !1
}), Ua = L(0), Wa = L(0), Ga = L(0), Ka = L(0);
function qa(e = {}) {
	let t = $.value;
	$.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function Ja() {
	let { closeReader: e } = $.value;
	return $.value = {
		...$.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/reading/playback.ts
var Ya = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Xa = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), Za = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Qa = Object.freeze({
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
}), $a = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), eo = "stgal.playback";
function to() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var no = (e, t) => e.some(([e]) => e === t);
function ro(e) {
	let t = e && typeof e == "object" ? e : {}, n = to();
	return {
		typeSpeed: no(Ya, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: no(Za, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: no($a, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function io(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(eo);
		return ro(t ? JSON.parse(t) : null);
	} catch {
		return to();
	}
}
var ao = L(io());
function oo(e, t = globalThis.localStorage) {
	let n = ro({
		...ao.value,
		...e
	});
	ao.value = n;
	try {
		t?.setItem(eo, JSON.stringify(n));
	} catch {}
	return n;
}
function so(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function co(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function lo(e, t) {
	let n = Qa[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function uo(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function fo(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/sprite-probe.ts
var po = 1500, mo = on(/* @__PURE__ */ new Map()), ho = /* @__PURE__ */ new Set();
async function go(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, po))]), !t.naturalWidth || !t.naturalHeight) return {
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
			feet: ue(N(e, 48, r)),
			head: Vt(e, 48, r),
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
function _o(e) {
	return e ? mo.get(e) || (ho.has(e) || (ho.add(e), go(e).then((t) => {
		mo.set(e, t);
	}).finally(() => ho.delete(e))), null) : null;
}
// src/ui/sprite-stage.ts
var vo = "cubic-bezier(.2,.7,.3,1)", yo = 180;
function bo() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function xo(e, t) {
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
function So(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, o = W(() => (Wa.value, n.sprite)), s = () => !!r.skip.value || bo(), c = W(() => t.current.value?.event ?? null), l = W(() => {
		let e = c.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), d = W(() => so(c.value ?? void 0)), p = W(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), m = a === "nvl" ? t.nvlCast : t.cast, g = W(() => {
		let e = m.value, n = di(a, e.length, a === "nvl" && t.nvlStacked.value);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: fi(n[t])
		}));
	});
	function _(e) {
		return g.value.find((t) => t.actor === e)?.x ?? null;
	}
	function y(e) {
		return v(e, l.value, d.value, t.assets.aliasesOf(e));
	}
	let b = W(() => {
		let e = o.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function x(e) {
		if (!e) return {};
		let r = _(e), i = p.value, s = i ? _(i) : null, c = y(e), l = F(e), u = a === "nvl";
		Wa.value;
		let d = t.spriteImage(e), f = d?.group, m = _o(d?.baseUrl ?? null), h = u ? t.nvlStacked.value || t.stageSize.value.height < 520 ? "compact" : "nvl" : "adv", g = o.value.plantFeet ? m?.feet ?? 0 : 0;
		return {
			...en(m, d?.author, f ? n.reader.frames[f.id] : void 0, n.reader.edges, h, o.value.plantFeet),
			"--stgal-seat-x": String(r ?? 50),
			"z-index": c === "speaker" ? "3" : c === "called" ? "2" : "1",
			"--igs-sprite-dim": me(c, t.grade.value),
			"--igs-sprite-lean": `${r != null && e !== i ? be(r, s) : 0}deg`,
			"--igs-cast-breathe": `${l.period}s`,
			"--igs-cast-breathe-delay": `${l.delay}s`,
			"--igs-sprite-feet": String(g)
		};
	}
	function S(e) {
		let t = g.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	function C(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function T(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!o.value.motion.enterExit || s() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = w(r), a = h(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: vo,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: vo,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function E(e, t) {
		T(e, !0, t);
	}
	function D(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), T(e, !1, t);
	}
	let O = [];
	function k() {
		for (let e of O) try {
			e.cancel();
		} catch {}
		O = [];
	}
	H(() => ({
		cursor: t.cursor.value,
		cast: m.value
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		k();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = c.value, a = l.value;
		if (!a || !i || s()) return;
		let d = !n.cast.includes(a), p = _e({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: d
		}, o.value);
		if (!p) return;
		await jn();
		let m = C(a);
		if (!m || m.hasAttribute("data-stgal-live2d")) return;
		let h = m.querySelector(".stgal-sprite-img") ?? m, g = p.type === "action" ? u[p.kind] : f, _ = xo(h, g);
		p.type === "action" && m.setAttribute("data-igs-sprite-action", p.kind), _ && (O.push(_), _.onfinish = () => {
			g.fill || m.removeAttribute("data-igs-sprite-action");
		});
	}), H(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), H(() => m.value.map((e) => ({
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
			await jn();
			for (let e of n) {
				let t = C(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: yo,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	});
	let A = /* @__PURE__ */ new Map();
	function j() {
		for (let e of [...A.values()]) try {
			e.cancel();
		} catch {}
		A.clear();
	}
	return H(() => g.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!o.value.motion.enterExit || s()) {
			j();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of g.value) {
			let n = C(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await jn();
			for (let [t, n] of e) {
				let e = C(t);
				if (!e || typeof e.animate != "function") continue;
				A.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: vo,
						composite: "add"
					});
					e.setAttribute("data-stgal-moving", ""), A.set(t, n);
					let i = () => {
						A.get(t) === n && (A.delete(t), e.removeAttribute("data-stgal-moving"));
					};
					n.onfinish = i, n.oncancel = i;
				} catch {}
			}
		}
	}), H(() => r.skip.value, (e) => {
		e && j();
	}), Dn(() => {
		k(), j();
	}), {
		sprite: o,
		seats: g,
		rootAttrs: b,
		spriteStyle: x,
		seatAttrs: S,
		tierOf: y,
		onEnter: E,
		onLeave: D
	};
}
// src/sound/sfx.ts
var Co = .35, wo = .3, To = .005, Eo = .6, Do = .001, Oo = 80, ko = .04, Ao = ["pointerdown", "keydown"], jo = null, Mo = null, No = null, Po = /* @__PURE__ */ new Map(), Fo = /* @__PURE__ */ new Set(), Io = -1e400;
function Lo() {
	if (Mo && Mo.state !== "closed") return Mo;
	let e = globalThis.AudioContext ?? globalThis.webkitAudioContext;
	if (!e) return null;
	try {
		Mo = new e({ latencyHint: "playback" });
	} catch {
		return null;
	}
	return No = null, Po.clear(), Mo;
}
function Ro() {
	Mo?.state === "suspended" && document.visibilityState !== "hidden" && Mo.resume().catch(() => {});
}
function zo() {
	document.visibilityState === "hidden" && Bo();
}
function Bo() {
	for (let e of [...Fo]) e.stop();
}
function Vo(e) {
	if (!jo) {
		if (jo = e, e.sound.enabled) {
			let t = Lo();
			if (Ro(), t && e.sound.typing.enabled) for (let n of ["dialogue", "narration"]) {
				let r = at[e.sound.typing[n]];
				"sample" in r && Zo(t, r.sample);
			}
		}
		for (let e of Ao) document.addEventListener(e, Ro, !0);
		document.addEventListener("visibilitychange", zo);
	}
}
function Ho() {
	if (jo) {
		jo = null, Bo();
		for (let e of Ao) document.removeEventListener(e, Ro, !0);
		document.removeEventListener("visibilitychange", zo);
	}
}
function Uo(e) {
	return jo ? ft(jo.sound, e, {
		readerOpen: !0,
		hidden: document.visibilityState === "hidden",
		reducedMotion: bo()
	}) : 0;
}
function Wo(e) {
	if (No) return No;
	let t = e.sampleRate || 44100;
	No = e.createBuffer(1, t, t);
	let n = No.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return No;
}
function Go(e, t) {
	let n = e.createGain();
	return n.gain.value = t, n.connect(e.destination), n;
}
function Ko(e, t, n, r, i, a = 1) {
	let o = [];
	for (let s of n) {
		let n = r + s.start, c = s.gain * i, l = s.attack ?? To, u = e.createGain();
		u.gain.setValueAtTime(0, n), u.gain.linearRampToValueAtTime(c, n + l), u.gain.exponentialRampToValueAtTime(Math.max(1e-6, c * Do), n + s.duration), u.connect(t);
		let d = s.duration * (s.sweep ?? Eo), f;
		if (s.wave === "noise") {
			let t = e.createBufferSource();
			t.buffer = Wo(e), t.loop = !0;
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
function qo(e, t, n) {
	let r = Uo(e);
	if (!(r > 0)) return null;
	let i = Lo();
	if (!i) return null;
	Ro();
	let a = Go(i, r), o = [], s = !1, c = null, l = { stop() {
		if (!s) {
			s = !0, c && clearTimeout(c), Fo.delete(l);
			for (let e of o) try {
				e.stop();
			} catch {}
			try {
				a.disconnect();
			} catch {}
		}
	} };
	Fo.add(l);
	let u = i.currentTime + .01;
	return Promise.resolve(t(i, a, u)).then((e) => {
		o = e, s ? l.stop() : c = setTimeout(() => {
			c = null, l.stop();
		}, (n + .2) * 1e3);
	}, () => l.stop()), l;
}
var Jo = (e) => e.reduce((e, t) => Math.max(e, t.start + t.duration), 0);
function Yo(e) {
	if (e === "hover") {
		let e = performance.now();
		if (e - Io < Oo) return null;
		Io = e;
	}
	let t = He[ht(b.value)][e];
	return qo("ui", (e, n, r) => Ko(e, n, t, r, Co), Jo(t));
}
function Xo(e) {
	let t = Ct[e];
	return qo("fx", (e, n, r) => Ko(e, n, t, r, Co), Jo(t));
}
function Zo(e, t) {
	let n = Po.get(t);
	return n || (n = fetch(`${Oe()}assets/audio/typewriter-${t}.ogg`).then((e) => e.ok ? e.arrayBuffer() : Promise.reject(Error(String(e.status)))).then((t) => e.decodeAudioData(t)).catch(() => null), Po.set(t, n)), n;
}
function Qo(e, t, n) {
	let r = Ke(e, t);
	if (!r.length || !jo) return null;
	let i = at[jo.sound.typing[n]];
	return qo("typing", async (e, t, n) => {
		let a = () => 1 + (Math.random() * 2 - 1) * ko;
		if ("partials" in i) return r.flatMap((r) => Ko(e, t, i.partials, n + r / 1e3, wo, a()));
		let o = await Zo(e, i.sample);
		if (!o) return [];
		let s = n;
		return r.filter((t) => s + t / 1e3 > e.currentTime).map((n) => {
			let r = e.createBufferSource();
			return r.buffer = o, r.playbackRate.value = (i.rate ?? 1) * a(), r.connect(t), r.start(s + n / 1e3), r;
		});
	}, r[r.length - 1] / 1e3 + .3);
}
// src/ui/reader-store.ts
var $o = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function es(e) {
	return !e || !$o.has(e.kind);
}
function ts(e) {
	return Bi({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => Xn(e),
			read: () => e.ctx().chatMetadata?.[wi],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[wi] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[wi] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function ns(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var rs = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", is = "已找回最接近的位置", as = "10/10";
function os(t, r, i = ts(t)) {
	let a = cn([]), s = /* @__PURE__ */ new Map(), c = cn([]), u = /* @__PURE__ */ new Map(), f = (e) => s.get(e), p = L(-1), m = L(r.layout), h = L({
		width: 0,
		height: 0
	}), g = W(() => (Ka.value, Ft(r.reader.autoLog, h.value.width))), _ = W(() => g.value ? "log" : m.value), v = () => (Ka.value, r.reader.perTap), y = L(!0), b = Xr({ defaults: () => {
		Wa.value;
		let e = x.value;
		return r.defaultBackgrounds ? e : null;
	} }), x = W(() => (Wa.value, b.packs.value, T({
		card: qr(t),
		packs: b.worldviews(),
		manual: r.worldview
	}).id)), S = cn(/* @__PURE__ */ new Map()), C = L(0), w = L(0), E = L(null), D = L(0), O = L("");
	function k() {
		E.value ? Xe() : O.value = "";
	}
	let A = !1, j = null, M = W(() => p.value >= 0 ? a.value[p.value] ?? null : null), N = W(() => vi(a.value)), P = W(() => yi(a.value, p.value, f, -1, N.value)), F = W(() => {
		let e = P.value;
		if (!e) return null;
		let t = c.value;
		for (let n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.floor <= e.floor) return r;
		}
		return null;
	}), re = W(() => new Set(a.value.filter((e) => e.isUser).map((e) => e.floor))), ie = (e) => {
		let t = P.value;
		return t ? xi(N.value, t.floor, e, (e) => re.value.has(e)) : -1;
	}, ae = W(() => (P.value?.page ?? 0) <= 0), se = W(() => !P.value || P.value.page >= P.value.total - 1), ce = W(() => ie(-1) >= 0), le = W(() => ie(1) >= 0);
	function ue() {
		if (!A || O.value) return;
		let e = yi(a.value, p.value, f, Yn(t), N.value);
		e && (i.note({
			...e,
			streaming: e.floor === Yn(t)
		}), w.value++);
	}
	function de() {
		A = !0;
	}
	let fe = W(() => te(a.value, p.value)), me = W(() => tt(a.value, p.value) < 0), he = W(() => ee(a.value, p.value) < 0), ge = W(() => ci(h.value.width, h.value.height)), _e = W(() => a.value.map((e) => e.event)), ve = W(() => {
		let e = [...new Set(b.spriteGroups().map((e) => e.character))].map((e) => ({
			name: e,
			labels: [e, ...b.aliasesOf(e)]
		}));
		return (t) => e.filter((e) => o(t, e.labels)).map((e) => e.name);
	}), ye = W(() => li(_e.value, ge.value, ve.value)), be = W(() => ye.value[p.value] ?? []), xe = W(() => li(_e.value, "nvl", ve.value)), Se = W(() => xe.value[p.value] ?? []), Ce = W(() => {
		let { width: e, height: t } = h.value;
		return e > 0 && (e < 560 || t >= e);
	}), we = [], Te = L(0);
	function Ee(e) {
		let t = e.event;
		if (t.kind !== "say" && t.kind !== "thought") return "center";
		let n = xe.value[e.index], r = di("nvl", n.length, Ce.value)[n.indexOf(t.character)], i = r === void 0 ? "center" : fi(r);
		return h.value.width ? we[e.index] ??= i : i;
	}
	let De = W(() => a.value.filter(rt)), Oe = W(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= p.value && t < a.value.length; t++) {
			let n = a.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let r = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || r?.mood || "",
				outfit: n.outfit || r?.outfit || fr(n.character)
			});
		}
		return e;
	});
	function ke(e) {
		if (!e) return null;
		let t = Oe.value.get(e);
		return b.sprite(e, t?.mood ?? "", t?.outfit ?? "");
	}
	function Ae(e) {
		return ke(e)?.url ?? null;
	}
	function je(e, t) {
		let n = Oe.value.get(e)?.outfit ?? "", { url: r, group: i, baseUrl: a, author: o } = b.sprite(e, t, n), s = !!(r && t && r !== b.sprite(e, "", n).url);
		return {
			url: r,
			outfit: i?.outfit ?? n,
			own: s,
			baseUrl: a,
			author: o
		};
	}
	let Me = {
		url: null,
		timed: !1,
		scene: l
	}, Ne = W(() => {
		let e = b.background(fe.value);
		return e.pending || (Me = {
			url: e.url,
			timed: e.timed,
			scene: fe.value
		}), Me;
	}), Pe = W(() => Ne.value.url), Fe = W(() => {
		Wa.value;
		let e = Ne.value;
		return Pt({
			settings: r.scene.grade,
			...e.scene,
			timedBackground: e.timed
		});
	});
	function Ie(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: S.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function Le(e) {
		let n = Ie(e);
		if (!n) return null;
		C.value;
		let r = ur(t, n);
		return {
			target: n,
			url: r ? or(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: cr.get(Qn(n)) ?? null
		};
	}
	async function Re(e) {
		let n = Ie(e);
		if (n) try {
			await rr(t, r, n, mi(a.value, e.index));
		} finally {
			C.value++;
		}
	}
	let ze = cn(null);
	function Be(e, t, n) {
		let r = a.value[e];
		ze.value = {
			index: e,
			from: t,
			fresh: n && !!r && !Ht(r)
		};
	}
	function Ve(e, t = !1) {
		e < 0 || e >= a.value.length || (O.value = "", de(), E.value = null, qt.value = -1, Jt.value = -1, Yt.value = null, Be(e, p.value, t), p.value = e, y.value = tt(a.value, e) < 0, ue());
	}
	function He() {
		return _.value === "log" ? pe(a.value, p.value, v()) : tt(a.value, p.value);
	}
	function Ue(e = !1) {
		let t = He();
		t >= 0 ? (Ve(t, !0), e || Yo("page")) : (de(), y.value = !0);
	}
	function We() {
		let e = _.value === "log" ? d(a.value, p.value, v()) : ee(a.value, p.value);
		e >= 0 && (Ve(e), Yo("page")), y.value = !1;
	}
	function Ge() {
		let e = ie(-1);
		e >= 0 && Ve(bi(N.value, e, "first"));
	}
	function Ke() {
		let e = ie(1);
		e >= 0 && Ve(bi(N.value, e, "first"));
	}
	function qe() {
		let e = P.value;
		e && Ve(bi(N.value, e.floor, "first"));
	}
	function Je() {
		let e = P.value;
		e && Ve(bi(N.value, e.floor, "last"));
	}
	function Ye() {
		Ve(n(a.value)), y.value = !0;
	}
	function Xe() {
		let e = E.value;
		e && Ve(e.index);
	}
	function Ze() {
		E.value && (E.value = null, de(), ue());
	}
	function Qe(e) {
		m.value = e, r.layout = e, bt(t);
	}
	async function $e() {
		await b.load(Kr(t));
		let e = await Jn(t), o = yi(a.value, p.value, f, Yn(t), N.value), l = Xn(t), d = l !== j, m = S.value;
		S.value = new Map(e.map((e) => [e.index, e.swipeId]));
		let h = [...e].reverse().find((e) => !e.isSystem);
		Ut.value = h ? {
			index: h.index,
			isUser: h.isUser
		} : null, Wt.value = Yn(t) >= 0 || Ba(), Gt.value = Na(), s = new Map(e.filter((e) => !e.missing).map((e) => [e.index, e.text])), u = new Map(e.map((e) => [e.index, sa(e.sendDate)])), C.value++;
		let g = e.filter((e) => !e.isSystem).map((e) => {
			let t = Zn(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = b.canonicalName(e.character));
			return t;
		});
		c.value = g.flatMap(({ floor: e, cardStatus: t }) => t ? [{
			floor: e,
			text: t
		}] : []);
		let _ = ne(g), v = 0;
		if (!d) for (; v < we.length && v < _.length;) {
			let e = a.value[v], t = _[v];
			if (e.floor !== t.floor || m.get(e.floor) !== S.value.get(t.floor) || e.event.kind !== t.event.kind) break;
			let n = t.event;
			if (n.kind === "scene" && e.event.kind === "scene" && e.event.location !== n.location || (n.kind === "say" || n.kind === "thought") && (e.event.kind === "say" || e.event.kind === "thought") && (e.event.character !== n.character || !n.text.startsWith(e.event.text))) break;
			v++;
		}
		if (we.length = v, d) {
			O.value = "", Te.value++, j = l, Kt.value = "", qt.value = -1, A = !1, y.value = !0, i.open(l);
			let e = Zi(l);
			if (e && i.replace(e.seed), w.value++, D.value++, a.value = _, ze.value = null, p.value = n(_), e) {
				let t = Si(_, e.pos, f, N.value);
				t.index >= 0 ? Ve(t.index) : de(), ot(Hi);
				return;
			}
			et(), r.reader.autoHome && !i.last() && P.value?.floor === 0 && !Wt.value && (O.value = "opening");
			return;
		}
		a.value = _;
		let x = n(_), T = _[x];
		if (T || (O.value = ""), y.value && T && (!o || T.floor > o.floor)) {
			Ve(bi(N.value, T.floor, "first"), !0);
			return;
		}
		let E = Si(_, o, f, N.value), k = E.index >= 0 ? E.index : x;
		k !== p.value && (ze.value = null), p.value = k, y.value && (y.value = k === x, ue());
	}
	function et() {
		E.value = null;
		let e = i.last(), t = Si(a.value, e, f, N.value), n = P.value?.floor ?? -1;
		t.index < 0 || n < 0 ? de() : t.floor >= n ? (ze.value = null, p.value = t.index, y.value = tt(a.value, t.index) < 0, de()) : E.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function nt() {
		i.flush();
	}
	let it = L(null), at = 0;
	function ot(e) {
		it.value = {
			id: ++at,
			text: e
		};
	}
	let st = L("");
	function ct(e = "floors") {
		st.value = e;
	}
	function lt() {
		st.value = "";
	}
	function ut(e) {
		e < 0 || (lt(), Ve(e));
	}
	function ft() {
		let e = M.value;
		if (!e) return "";
		for (let n = p.value; n >= 0; n--) {
			let r = a.value[n];
			if (!r || r.floor !== e.floor) break;
			if (r.event.kind !== "image") continue;
			let i = Ie(r), o = i ? ur(t, i) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return b.backgroundRef(fe.value);
	}
	function pt() {
		let e = P.value;
		return e ? {
			floor: e.floor,
			page: e.page,
			head: e.head,
			hash: e.floor === Yn(t) ? "" : e.hash,
			thumb: ft(),
			place: fe.value.location,
			swipe: S.value.get(e.floor) ?? null
		} : null;
	}
	let mt = W(() => (D.value, i.quick())), ht = W(() => (D.value, i.slots()));
	function gt() {
		D.value++, w.value++;
	}
	function _t() {
		let e = pt(), t = e ? i.quickSave(e) : null;
		return gt(), ot(t?.ok ? `已快速存档：${ns(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function vt(e) {
		let t = pt();
		if (!t) return ot("存档失败：当前没有可存的位置"), null;
		let n = i.saveSlot(t, e);
		return gt(), n.ok ? ot(e ? `已覆盖：${n.slot.name || ns(n.slot)}` : `已存档：${ns(n.slot)}`) : ot(n.reason === "full" ? `档位已满（${as}），请覆盖或删除旧档` : "存档失败"), n.ok ? n.slot : null;
	}
	function yt(e, t) {
		let n = i.renameSlot(e, t);
		return gt(), n;
	}
	function xt(e) {
		let t = i.removeSlot(e);
		return gt(), t && ot("已删除存档"), t;
	}
	function Ct(e) {
		if (!e) return ot("还没有快速存档"), !1;
		let t = Si(a.value, e, f, N.value);
		if (t.index < 0) return ot("当前聊天没有可演出的内容"), !1;
		ut(t.index);
		let n = [];
		t.reason !== "exact" && n.push(is);
		let r = S.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && r != null && r !== e.swipe && n.push(rs), n.length && ot(n.join("；")), !0;
	}
	function wt() {
		return Ct(i.quick());
	}
	let Tt = L(!1);
	async function Et(e, n = !1) {
		Tt.value = !0;
		try {
			let r = await Xi(e, {
				host: t,
				data: () => i.data(),
				useCurrentSwipe: n
			});
			return r.ok && lt(), r;
		} finally {
			Tt.value = !1;
		}
	}
	function Dt(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function kt(e) {
		return e ? e.startsWith("cg:") ? or(e.slice(3)) : b.imageUrl(e).url : null;
	}
	let At = W(() => {
		let e = [], t = "", n = -1;
		for (let r of a.value) r.event.kind === "scene" ? r.event.location && (t = r.event.location) : r.event.kind !== "bgm" && r.floor !== n && (n = r.floor, e.push({
			floor: r.floor,
			isUser: r.isUser,
			place: t,
			day: u.get(r.floor) ?? ""
		}));
		return e;
	}), jt = null, Mt = /* @__PURE__ */ new Map();
	function Nt(e) {
		jt !== a.value && (Mt.clear(), jt = a.value);
		let t = Mt.get(e);
		if (t) return t;
		let n = N.value.get(e) ?? [], r = "", i = "";
		for (let e of n) {
			let t = Qi(a.value[e]);
			if (!r && t.label && (r = t.label), !i && t.text && (i = t.text), r && i) break;
		}
		let o = n.length ? a.value[n[0]] : void 0, s = {
			speaker: r || o?.speaker || "",
			text: i.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return Mt.set(e, s), s;
	}
	function It(e) {
		return (N.value.get(e) ?? []).map((e, t) => {
			let n = a.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...Qi(n)
			};
		});
	}
	function Lt(e) {
		return w.value, i.floorState(e);
	}
	function Rt(e) {
		w.value;
		let t = (N.value.get(e) ?? []).findIndex((t, n) => !i.isPageRead(e, n));
		return t < 0 ? 0 : t;
	}
	let zt = W(() => (w.value, ha(At.value, i.far()?.floor ?? null, (e) => i.floorState(e))));
	function Bt(e, t = 0) {
		let n = N.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function Vt(e) {
		let t = At.value, n = -1;
		if (e === "resume") n = E.value?.index ?? Si(a.value, i.last(), f, N.value).index;
		else if (e === "first") n = t.length ? Bt(t[0].floor) : -1;
		else if (e === "latest") n = t.length ? Bt(t[t.length - 1].floor) : -1;
		else {
			let e = zt.value;
			e != null && (n = Bt(e, Rt(e)));
		}
		return n < 0 ? !1 : (ut(n), !0);
	}
	function Ht(e) {
		w.value;
		let t = N.value.get(e.floor), n = t ? t.indexOf(e.index) : -1;
		return n >= 0 && i.isPageRead(e.floor, n);
	}
	let Ut = cn(null), Wt = L(!1), Gt = cn([]), Kt = L(""), qt = L(-1), Jt = L(-1), Yt = cn(null), Xt = W(() => {
		Ga.value;
		let e = P.value;
		return e ? Ot({
			steps: a.value,
			floor: e.floor,
			rawText: s.get(e.floor),
			settings: r.choices,
			table: e.floor === Ut.value?.index ? Gt.value : [],
			inventory: Kn.value?.inventory ?? []
		}) : null;
	});
	function Zt(e) {
		let t = [
			...e.options,
			...e.quick,
			...e.items.map((e) => e.name)
		];
		return `${e.floor}:${S.value.get(e.floor) ?? 0}:${t.join("")}`;
	}
	let Qt = W(() => {
		let t = Xt.value, n = P.value, r = Ut.value;
		return !t || !n || !r || !e({
			floor: n.floor,
			atFloorEnd: se.value,
			latestFloor: r.index,
			latestIsUser: r.isUser,
			generating: Wt.value
		}) || Kt.value === Zt(t) || qt.value === p.value ? null : t;
	}), $t = W(() => Qt.value ? oe(Qt.value) : []), en = W(() => dt(be.value, String(t.ctx().name1 ?? "")));
	function tn() {
		return Qt.value ? (Jt.value = -1, Yt.value ? (Yt.value = null, !0) : (qt.value = p.value, !0)) : !1;
	}
	function nn(e) {
		let t = $t.value.length;
		return !t || Yt.value ? !!t : (Jt.value = Jt.value < 0 ? e > 0 ? 0 : t - 1 : (Jt.value + e + t) % t, !0);
	}
	function rn(e, t, n = !1) {
		let i = n ? "fill" : r.choices.clickAction, a = za(t, i);
		return a.ok ? (Kt.value = Zt(e), Jt.value = -1, Yt.value = null, i === "fill" && ot(n ? "已填入输入框，补上要交给的人再发送" : "已填入酒馆输入框"), !0) : (ot(`选项没有发出：${a.reason}`), !1);
	}
	async function I(e, n, r) {
		let i = `${n} ${r}`, a = Fa();
		if (!a) {
			ot("骰子系统未就绪，已按原命令发送"), rn(e, i);
			return;
		}
		Kt.value = Zt(e);
		let o = await Aa(r, a, String(t.ctx().name1 ?? ""));
		o.ok ? rn(e, ja(n, o.line)) : (ot(`检定未执行：${o.reason}，已按原命令发送`), rn(e, i));
	}
	function an(e) {
		let t = Qt.value, n = $t.value[e];
		return !t || !n || Yt.value ? !1 : n.kind === "items" ? (Yo("confirm"), Yt.value = { item: null }, Jt.value = -1, !0) : (Yo("confirm"), n.kind === "option" && n.dice ? (I(t, n.text, n.dice), !0) : rn(t, n.text));
	}
	function on(e) {
		Qt.value && (Yo("confirm"), Yt.value = e === null && !Yt.value?.item ? null : { item: e });
	}
	function R(e, t = "") {
		let n = Qt.value, r = Yt.value?.item;
		return !n || !r ? !1 : (Yo("confirm"), rn(n, St(e, r, t), e === "give" && !t));
	}
	return {
		home: O,
		continueReading: k,
		steps: a,
		cursor: p,
		layout: _,
		chosenLayout: m,
		autoLog: g,
		stageSize: h,
		follow: y,
		arrival: ze,
		current: M,
		scene: fe,
		cast: be,
		castCapacity: ge,
		nvlCast: Se,
		nvlStacked: Ce,
		visibleSteps: De,
		nvlSide: Ee,
		chatEpoch: Te,
		atEnd: me,
		atStart: he,
		position: P,
		cardStatus: F,
		atFloorStart: ae,
		atFloorEnd: se,
		hasPrevTurn: ce,
		hasNextTurn: le,
		assets: b,
		worldview: x,
		looks: Oe,
		spriteImage: ke,
		spriteUrl: Ae,
		avatarImage: je,
		backgroundUrl: Pe,
		grade: Fe,
		cgView: Le,
		generateCgAt: Re,
		go: Ve,
		next: Ue,
		nextTarget: He,
		prev: We,
		prevTurn: Ge,
		nextTurn: Ke,
		firstPage: qe,
		lastPage: Je,
		jumpToEnd: Ye,
		setLayout: Qe,
		refresh: $e,
		progress: i,
		readVersion: w,
		resumeOffer: E,
		acceptResume: Xe,
		dismissResume: Ze,
		flushProgress: nt,
		isStepRead: Ht,
		notice: it,
		notify: ot,
		indexTab: st,
		openIndex: ct,
		closeIndex: lt,
		jumpTo: ut,
		quickSlot: mt,
		saveSlots: ht,
		saveInput: pt,
		indexFloors: At,
		floorSummary: Nt,
		recallLines: It,
		floorState: Lt,
		farUnreadFloor: zt,
		floorStart: Bt,
		indexJump: Vt,
		pagesByFloor: N,
		quickSave: _t,
		quickLoad: wt,
		saveToSlot: vt,
		renameSlot: yt,
		removeSlot: xt,
		loadSlot: Ct,
		thumbUrl: kt,
		rewind: Et,
		rewinding: Tt,
		floorRewindTarget: Dt,
		latestFloor: Ut,
		generating: Wt,
		tableChoices: Gt,
		choiceSet: Xt,
		choices: Qt,
		entries: $t,
		giveTo: en,
		itemPanel: Yt,
		choiceFocus: Jt,
		collapseChoices: tn,
		moveChoiceFocus: nn,
		choose: an,
		openItem: on,
		itemAction: R
	};
}
// src/ui/playback.ts
var ss = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), cs = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function ls(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? cs, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = L(null), s = null, c = 0, l = 0, u = null;
	function d() {
		s != null && i.clear(s), s = null, u?.stop(), u = null;
	}
	function f() {
		return so(t.current.value?.event);
	}
	function p() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = co(f()), r = uo(i.now() - c, l, n);
		r >= n ? (o.value = null, u = null) : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(p, Math.max(16, l)));
	}
	function m() {
		d(), o.value = null;
		let e = t.current.value;
		l = Xa[ao.value.typeSpeed], e && l > 0 && !y.value && !a() && (co(so(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, u = Qo(so(e.event), l, e.event.kind === "narration" ? "narration" : "dialogue"), s = i.set(p, Math.max(16, l))));
	}
	function h() {
		return o.value ? (d(), o.value = null, !0) : !1;
	}
	function g(e) {
		let t = so(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : fo(t, n.shown);
	}
	let _ = W(() => o.value !== null && o.value.index === t.cursor.value), v = L(!1), y = L(""), b = L(""), x = null, S = null, C = -1;
	function w() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? Yn(n) >= 0 ? "generating" : "end" : "" : "hidden";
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
		let r = lo(ao.value.autoSpeed, co(f())) - (n - S);
		if (r > 0) return T(Math.min(200, r));
		S = null, t.next(), T(60);
	}
	function k() {
		let e = w();
		if (e) {
			let n = y.value;
			M(), e === "end" || e === "generating" ? t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读") : e === "choice" && t.notify("已停在选项处");
			return;
		}
		let n = t.steps.value, r = t.nextTarget();
		if (r < 0) {
			M();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (C = r, t.next(!0), a && y.value === "read") {
			M();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else T(45);
	}
	function A() {
		v.value ? (v.value = !1, E()) : (M(), v.value = !0, S = null, T(0));
	}
	function j(t) {
		e.hold?.release(), v.value = !1, E(), h(), y.value = t, T(0);
	}
	function M() {
		y.value && (y.value = "", E(), v.value && T(0));
	}
	function N(e = ao.value.skipMode) {
		y.value === e ? M() : j(e);
	}
	function ee() {
		y.value ? M() : e.hold?.release() || h() || t.next();
	}
	let P = H(() => t.cursor.value, (e) => {
		S = null, y.value && e !== C && M(), m();
	}, { flush: "sync" }), te = H(() => ao.value.typeSpeed, (e) => {
		Xa[e] <= 0 && h();
	});
	function F() {
		P(), te(), d(), E(), v.value = !1, y.value = "";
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
		toggleSkip: N,
		startSkip: j,
		stopSkip: M,
		advance: ee,
		dispose: F
	};
}
// src/ui/shortcuts.ts
var us = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), ds = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), fs = Object.freeze([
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
		keys: us,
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
]), ps = new Map(fs.flatMap((e) => e.keys.map((t) => [t, e.action]))), ms = {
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
function hs(e) {
	return e.split("+").map((e) => ms[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function gs(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function _s(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (gs(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = ps.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var vs = Object.freeze({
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
}), ys = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), bs = L(null);
function xs(e) {
	return bs.value?.draft ?? e.adjust;
}
function Ss(e) {
	bs.value = {
		draft: JSON.parse(JSON.stringify(e.reader.adjust)),
		pick: null
	};
}
function Cs(e, t, n) {
	let r = bs.value;
	r && (bs.value = null, n && (t.reader = {
		...t.reader,
		adjust: r.draft
	}, bt(e), Ka.value++));
}
function ws(e, t) {
	bs.value ? Cs(e, t, !0) : Ss(t);
}
function Ts(e, t) {
	let n = bs.value;
	if (!n) return;
	let r = jt(n.draft, e)?.adjust ?? {
		x: 0,
		y: 0,
		z: 1
	};
	n.draft = {
		...n.draft,
		[e.own]: Ne({
			...r,
			...t(r)
		})
	}, n.pick = e;
}
function Es() {
	let e = bs.value;
	if (!e?.pick) return;
	let t = jt(e.draft, e.pick);
	if (!t) return;
	let { [t.key]: n, ...r } = e.draft;
	e.draft = r;
}
// src/ui/toolbar/buttons.ts
var Ds = (e) => () => e, Os = (e) => () => e, ks = [
	{
		id: "first-turn",
		title: Ds("目录（续读、跳到某楼、回想、存档）"),
		icon: Os(vs.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: Ds("上一轮"),
		icon: Os(vs.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: Ds("第一页"),
		icon: Os(vs.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: Ds("上一页"),
		icon: Os(vs.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: Ds("下一页"),
		icon: Os(vs.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: Ds("最后一页"),
		icon: Os(vs.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: Ds("下一轮"),
		icon: Os(vs.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? vs.stop : vs.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : ao.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: Os(ys.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: Ds("快速存档"),
		icon: Os(vs.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: Os(vs.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: Ds("CG 图库"),
		icon: Os(ys.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? ys.hideOn : vs.hide,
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
		icon: Ds(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? ys.fullscreenExit : ys.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: Ds("对话框皮肤"),
		icon: Os(ys.skin)
	},
	{
		id: "profile",
		title: Ds("人物资料"),
		icon: Os(ys.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "sprite-edit",
		title: () => bs.value ? "保存头像取景" : "调整立绘（拖动、缩放纵向头像的取景）",
		icon: Os(vs.spriteEdit),
		available: ({ store: e }) => e.layout.value === "log",
		pressed: () => bs.value !== null,
		run: ({ host: e, settings: t }) => ws(e, t)
	},
	{
		id: "settings",
		title: Ds("设置"),
		icon: Os(vs.settings),
		pressed: () => $.value.open,
		run: () => $.value.open ? void Ja() : qa()
	}
];
for (let e of ks) if (!se.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var As = new Map(ks.map((e) => [e.id, e]));
function js(e, t) {
	let n = As.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Ms = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Ns(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ps(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Ns(n)}</option>`;
	return t(ye, "跟随皮肤") + k.map((e) => t(e.key, e.label)).join("");
}
function Fs(e) {
	let t = e.theme, n = vt.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Ns(e.name)}</option>`).join("");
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
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Ns(E(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${Ps(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${Ps(t.textFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${t.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${t.spriteHeight}%</span>
        </div>
        </details>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内，排在皮肤之后）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Ns(t.customCss)}</textarea>
        </details>
    `;
}
function Is(e, t, n) {
	t.theme = _({
		...t.theme,
		...n
	}), ge(t.theme), bt(e);
}
function Ls(e, t, n) {
	let r = (e) => Is(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", E(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var Rs = [
	"id",
	"aria-label",
	"data-act"
], zs = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], Bs = [
	"id",
	"title",
	"data-act"
], Vs = ["innerHTML"], Hs = ["aria-label", "value"], Us = ["value", "title"], Ws = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Gs = ["title"], Ks = { "aria-hidden": "true" }, qs = ["value"], Js = ["value"], Ys = /* @__PURE__ */ Q({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = W(() => As.get(t.id)), r = W(() => n.value.title(t.ctx)), i = W(() => n.value.pressed?.(t.ctx)), a = W(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			Is(n, r, { skin: e.target.value });
		}
		return (t, c) => (U(), q(Z, null, [n.value.kind === "layout" ? (U(), q("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: R(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(U(), q(Z, null, B(o, (t) => G("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: a.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, z(t.label), 9, zs)), 64))], 10, Rs)) : n.value.kind === "skin" ? (U(), q("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: R(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [G("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, Vs), G("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: I(b),
			onChange: s,
			onKeydown: c[0] ||= J(() => {}, ["stop"])
		}, [(U(!0), q(Z, null, B(I(vt), (e) => (U(), q("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, z(e.name), 9, Us))), 128))], 40, Hs)], 10, Bs)) : (U(), q("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: R(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, Ws)), e.id === "fullscreen" && e.ctx.fullscreen.active.value ? (U(), q("label", {
			key: 3,
			class: "igs-icon-btn igs-bar-skin stgal-direction",
			title: `全屏方向：${I(gr)[e.ctx.fullscreen.orientation.direction.value]}`
		}, [G("span", Ks, z(e.ctx.fullscreen.orientation.direction.value === "auto" ? "方向" : I(gr)[e.ctx.fullscreen.orientation.direction.value]), 1), G("select", {
			"aria-label": "全屏方向",
			value: e.ctx.fullscreen.orientation.direction.value,
			onChange: c[2] ||= (t) => e.ctx.fullscreen.orientation.choose(t.target.value),
			onKeydown: c[3] ||= J(() => {}, ["stop"])
		}, [(U(!0), q(Z, null, B(I(gr), (e, t) => (U(), q("option", {
			key: t,
			value: t
		}, z(e), 9, Js))), 128))], 40, qs)], 8, Gs)) : Y("", !0)], 64));
	}
}), Xs = ["data-stgal-cg-slot", "data-stgal-cg-state"], Zs = ["src", "title"], Qs = {
	key: 1,
	class: "stgal-cg-status"
}, $s = /* @__PURE__ */ Q({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = L(""), r = W(() => t.store.cgView(t.step)), i = W(() => {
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
		return (t, n) => (U(), q("div", {
			class: R(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (U(), q("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Zs)) : Y("", !0), i.value === "done" ? e.variant === "stage" ? (U(), q("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: J(o, ["stop"])
		}, "↻")) : Y("", !0) : (U(), q("div", Qs, [G("span", null, z(a.value), 1), i.value === "empty" || i.value === "error" ? (U(), q("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: J(o, ["stop"])
		}, z(i.value === "error" ? "重试" : "生成插图"), 1)) : Y("", !0)]))], 10, Xs));
	}
}), ec = ["data-stgal-item"], tc = { class: "stgal-item-icon" }, nc = ["src"], rc = { key: 1 }, ic = { class: "stgal-item-info" }, ac = { class: "stgal-item-title" }, oc = { key: 0 }, sc = {
	key: 0,
	class: "stgal-item-note"
}, cc = ["disabled"], lc = {
	key: 2,
	class: "stgal-item-error"
}, uc = /* @__PURE__ */ Q({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = L(!1), r = L(""), i = W(() => (vr.value, yr.value?.url(t.item.name) ?? null)), a = W(() => !!yr.value && !vr.value[t.item.name]);
		async function o() {
			if (yr.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await yr.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (U(), q("div", {
			class: R(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [G("div", tc, [i.value ? (U(), q("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, nc)) : (U(), q("span", rc, "🎁"))]), G("div", ic, [
			G("div", ac, [
				s[0] ||= K("获得 ", -1),
				G("b", null, z(e.item.name), 1),
				s[1] ||= K(),
				e.item.count > 1 ? (U(), q("span", oc, "×" + z(e.item.count), 1)) : Y("", !0)
			]),
			e.item.note ? (U(), q("div", sc, z(e.item.note), 1)) : Y("", !0),
			a.value ? (U(), q("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: J(o, ["stop"])
			}, z(n.value ? "正在画…" : "画物品图"), 9, cc)) : Y("", !0),
			r.value ? (U(), q("div", lc, "出图失败：" + z(r.value), 1)) : Y("", !0)
		])], 10, ec));
	}
}), dc = ["data-stgal-challenge", "data-phase"], fc = { class: "stgal-challenge-info" }, pc = { class: "stgal-challenge-title" }, mc = { class: "stgal-challenge-meta" }, hc = { key: 0 }, gc = { key: 1 }, _c = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, vc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, yc = {
	key: 2,
	class: "stgal-challenge-outcome"
}, bc = /* @__PURE__ */ Q({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = W(() => (br.value, xr.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = W(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			xr.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (U(), q("div", {
			class: R(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= G("div", { class: "stgal-challenge-icon" }, "⚔", -1), G("div", fc, [
			G("div", pc, [r[0] ||= K("挑战 ", -1), G("b", null, z(e.challenge.event), 1)]),
			G("div", mc, [e.challenge.domain ? (U(), q("span", hc, z(e.challenge.domain), 1)) : Y("", !0), e.challenge.difficulty ? (U(), q("span", gc, "难度：" + z(e.challenge.difficulty), 1)) : Y("", !0)]),
			n.value?.phase === "settled" ? (U(), q("div", _c, "结果：" + z(n.value.outcome), 1)) : n.value?.phase === "pending" ? (U(), q("div", vc, "已打完（" + z(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (U(), q("div", yc, "扩展更新后这局无法继续，只能重打")) : Y("", !0),
			i.value ? (U(), q("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: J(a, ["stop"])
			}, z(i.value), 1)) : Y("", !0)
		])], 10, dc));
	}
}), xc = ["data-phase"], Sc = { class: "stgal-challenge-info" }, Cc = { class: "stgal-challenge-meta" }, wc = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Tc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Ec = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Dc = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Oc = /* @__PURE__ */ Q({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = W(() => (Sr.value, Cr.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = W(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = W(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Cr.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (U(), q("div", {
			class: R(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= G("div", { class: "stgal-challenge-icon" }, "🀄", -1), G("div", Sc, [
			r[0] ||= G("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			G("div", Cc, [G("span", null, "对手：" + z(a.value), 1)]),
			n.value?.phase === "settled" ? (U(), q("div", wc, "结果：" + z(n.value.note), 1)) : n.value?.phase === "pending" ? (U(), q("div", Tc, "已打完（" + z(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (U(), q("div", Ec, z(n.value.note), 1)) : n.value?.phase === "stale" ? (U(), q("div", Dc, "扩展更新后这局无法继续，只能重开")) : Y("", !0),
			i.value ? (U(), q("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: J(o, ["stop"])
			}, z(i.value), 1)) : Y("", !0)
		])], 10, xc));
	}
});
// src/modules/live2d/frame.ts
function kc(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Ac.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Ac(e) {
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
var jc = ["srcdoc", "data-stgal-live2d-ready"], Mc = 45e3, Nc = /* @__PURE__ */ Q({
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
		let n = e, r = t, i = L(null), a = L(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = kc(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return En(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Mc), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), H(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), Dn(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (U(), q("iframe", {
			ref_key: "frame",
			ref: i,
			class: R(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: I(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, jc));
	}
});
// src/skins/slice-scale.ts
function Pc(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Fc(e) {
	let t = () => Pc(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var Ic = {
	key: 0,
	class: "stgal-intertitle"
}, Lc = { key: 0 }, Rc = ["data-stgal-grade"], zc = ["data-stgal-transition", "data-stgal-grade"], Bc = ["data-stgal-grade"], Vc = 1500, Hc = /* @__PURE__ */ Q({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = An(Ms).ctx, r = W(() => (Wa.value, n.settings.scene)), i = cn({
			url: t.store.backgroundUrl.value,
			ghost: null,
			token: 0
		}), a = t.store.scene.value.location;
		H(() => [
			t.store.backgroundUrl.value,
			t.store.scene.value.location,
			t.store.grade.value
		], ([e, t], o) => {
			if (e === i.value.url) return;
			let s = !!t && t === a;
			a = t;
			let c = !!n.playback.skip.value || bo(), l = ct({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			i.value = Ue(i.value, e, l, o?.[2] ?? null), i.value.ghost && d(i.value.ghost.token, e);
		});
		let o = W(() => r.value.grade.enabled), s = (e) => ({
			"data-stgal-grade": o.value ? e?.key ?? "" : void 0,
			style: fe(e)
		}), c = L(null), l = L(null);
		function u(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, Vc))]);
		}
		async function d(e, t) {
			await jn(), await u(t);
			let n = i.value.ghost, r = c.value;
			if (!n || n.token !== e || !r) return;
			let a = [];
			for (let e of Rt(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? l.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					a.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(a.map((e) => e.finished)).catch(() => null), i.value = qe(i.value, e);
		}
		let f = W(() => {
			let { store: e } = t;
			if (e.layout.value === "log" || e.current.value?.event.kind !== "narration" || n.dialogHidden.value || (t.variant === "nvl" ? e.nvlCast : e.cast).value.length || e.backgroundUrl.value) return null;
			let { location: r, time: i, weather: a } = e.scene.value;
			return {
				title: r || "旁白",
				caption: [i, a].filter(Boolean).join(" · ")
			};
		}), p = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (U(), q(Z, null, [G("div", {
			class: R(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [
			f.value ? (U(), q("div", Ic, [
				n[0] ||= G("span", null, "✦", -1),
				G("strong", null, z(f.value.title), 1),
				f.value.caption ? (U(), q("small", Lc, z(f.value.caption), 1)) : Y("", !0)
			])) : Y("", !0),
			i.value.url ? (U(), q("div", {
				key: 1,
				class: R(["stgal-bg-img", `stgal-${e.variant}-bg`]),
				"data-stgal-grade": s(e.store.grade.value)["data-stgal-grade"],
				style: an({
					backgroundImage: p(i.value.url),
					...s(e.store.grade.value).style
				})
			}, null, 14, Rc)) : Y("", !0),
			i.value.ghost ? (U(), q("div", {
				key: i.value.ghost.token,
				ref_key: "ghostEl",
				ref: c,
				class: R(["stgal-bg-ghost", [`stgal-${e.variant}-bg`, { "stgal-bg-img": i.value.ghost.choice.effect !== "blinds" }]]),
				"data-stgal-transition": i.value.ghost.choice.effect,
				"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
				style: an({
					...i.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: p(i.value.ghost.url) },
					...s(i.value.ghost.grade).style
				})
			}, [i.value.ghost.choice.effect === "blinds" ? (U(!0), q(Z, { key: 0 }, B(I(8), (e) => (U(), q("div", {
				key: e,
				class: "stgal-bg-stripe stgal-bg-img",
				"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
				style: an({
					backgroundImage: p(i.value.ghost.url),
					clipPath: I(Ye)(e - 1)
				})
			}, null, 12, Bc))), 128)) : Y("", !0)], 14, zc)) : Y("", !0)
		], 2), i.value.ghost?.choice.effect === "black" ? (U(), q("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: l,
			class: R(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : Y("", !0)], 64));
	}
}), Uc = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], Wc = ["src", "alt"], Gc = { key: 2 }, Kc = {
	key: 4,
	class: "igs-dialog-layer"
}, qc = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Jc = {
	key: 0,
	class: "igs-speaker"
}, Yc = ["data-igs-wait", "data-igs-typewriter"], Xc = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Zc = ["data-igs-align"], Qc = /* @__PURE__ */ Q({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = An(Ms), r = n.ctx.dialogHidden, i = W(() => n.placement.value.dialog), a = W(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = L(null), c = So({
			store: t.store,
			settings: n.ctx.settings,
			playback: o,
			root: s,
			layout: "adv"
		}), l = c.seats;
		function u() {
			r.value ? r.value = !1 : o.advance();
		}
		let d = W(() => t.store.current.value), f = W(() => {
			let e = d.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), p = W(() => o.typedParts(d.value)), m = W(() => o.isTyping.value), h = W(() => b.value), g = L(null);
		H([g, h], ([e], t, n) => {
			let r = s.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = Fc(e), a = () => {
				let t = s.value;
				if (!t || !r) return;
				let n = parseFloat(getComputedStyle(e).getPropertyValue("--igs-skin-plate-rise")) || 0;
				r.style.setProperty("--stgal-dialog-clear", `${Math.max(0, Math.round(t.clientHeight - e.offsetTop + n))}px`);
			}, o = typeof ResizeObserver == "function" ? new ResizeObserver(a) : null;
			o?.observe(e), s.value && o?.observe(s.value), a(), n(() => {
				i.stop(), o?.disconnect();
			});
		}, { flush: "post" });
		let _ = L(/* @__PURE__ */ new Set()), v = L(null), y = W(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (v.value = e.character), v.value;
		});
		function x(e) {
			let n = wr.value;
			if (!n || !e || e !== y.value || _.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function S(e, t) {
			_.value = /* @__PURE__ */ new Set([..._.value, e]), wr.value?.markFailed(e, t);
		}
		return (t, o) => (U(), q("div", Gn({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, I(c).rootAttrs.value, { onClick: u }), [
			Mn(Hc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			Mn(zn, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": I(l).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: I(c).onEnter,
				onLeave: I(c).onLeave
			}, {
				default: kn(() => [(U(!0), q(Z, null, B(I(l), ({ actor: t }) => (U(), q("div", Gn({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": f.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, I(c).seatAttrs(t), {
					"data-igs-tier": I(c).tierOf(t),
					"data-stgal-live2d": x(t) ? "" : void 0,
					style: I(c).spriteStyle(t)
				}), [x(t) ? (U(), X(Nc, {
					key: x(t).binding.modelId,
					binding: x(t).binding,
					action: x(t).action,
					runtime: x(t).provider.runtime(),
					load: x(t).provider.load,
					onFail: (e) => S(t, e)
				}, null, 8, [
					"binding",
					"action",
					"runtime",
					"load",
					"onFail"
				])) : e.store.spriteUrl(t) ? (U(), q("img", {
					key: 1,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Wc)) : (U(), q("span", Gc, z(t), 1))], 16, Uc))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			d.value?.event.kind === "image" ? (U(), X($s, {
				key: 0,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (U(), X(uc, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (U(), X(bc, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (U(), X(Oc, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : Y("", !0),
			I(es)(d.value?.event) && !I(r) ? (U(), q("div", Kc, [o[2] ||= G("div", { class: "igs-dialog-gradient-veil" }, null, -1), G("div", {
				ref_key: "dialogEl",
				ref: g,
				class: "igs-dialog",
				"data-igs-dialog-skin": h.value,
				"data-igs-has-speaker": f.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				f.value ? (U(), q("div", Jc, z(f.value), 1)) : Y("", !0),
				G("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": m.value ? "running" : "complete"
				}, [K(z(p.value[0]), 1), p.value[1] ? (U(), q("span", Xc, z(p.value[1]), 1)) : Y("", !0)], 8, Yc),
				o[1] ||= G("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (U(), q("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= J(() => {}, ["stop"])
				}, [(U(!0), q(Z, null, B(i.value, (e) => (U(), X(Ys, {
					id: e.id,
					key: e.id,
					ctx: I(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Zc)) : Y("", !0)
			], 8, qc)])) : Y("", !0)
		], 16));
	}
}), $c = ["data-stacked", "data-has-art"], el = ["data-stgal-actor", "data-igs-tier"], tl = ["src", "alt"], nl = { key: 1 }, rl = ["data-side"], il = {
	key: 0,
	class: "stgal-nvl-name"
}, al = ["data-igs-typewriter"], ol = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, sl = 32, cl = /* @__PURE__ */ Q({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = An(Ms).ctx, r = n.playback, i = L(null), a = So({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = W(() => o.value.some(({ actor: e }) => t.store.spriteUrl(e))), c = L(null), l = L(!0), u = L(sl), d = W(() => t.store.visibleSteps.value.indexOf(t.store.current.value) + 1), f = W(() => t.store.visibleSteps.value.slice(Math.max(0, d.value - u.value), d.value));
		function p() {
			let e = c.value;
			e && l.value && (e.scrollTop = e.scrollHeight);
		}
		function m() {
			l.value = !0, u.value = sl, jn(p);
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
			u.value += sl, await jn(), t.isConnected && !l.value && (e.scrollTop += t.getBoundingClientRect().top - n);
		}
		let g = new ResizeObserver(p);
		function _() {
			if (g.disconnect(), c.value) {
				g.observe(c.value);
				for (let e of c.value.children) g.observe(e);
				p();
			}
		}
		En(_), Dn(() => g.disconnect()), H(f, _, { flush: "post" }), H(t.store.chatEpoch, m), H(d, (e, t) => {
			e < t ? m() : l.value || (u.value += e - t);
		});
		function v(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		let y = W(() => t.store.current.value && v(t.store.current.value)), b = r.typedParts;
		return (t, n) => (U(), q("div", Gn({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, I(a).rootAttrs.value, {
			"data-stacked": e.store.nvlStacked.value ? "" : void 0,
			"data-has-art": s.value ? "" : void 0,
			onClick: n[0] ||= (e) => l.value && I(r).advance()
		}), [
			Mn(Hc, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			Mn(zn, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": I(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: I(a).onEnter,
				onLeave: I(a).onLeave
			}, {
				default: kn(() => [(U(!0), q(Z, null, B(I(o), ({ actor: t }) => (U(), q("div", Gn({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": y.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, I(a).seatAttrs(t), {
					"data-igs-tier": I(a).tierOf(t),
					style: I(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (U(), q("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, tl)) : (U(), q("span", nl, z(t), 1))], 16, el))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			G("div", {
				ref_key: "stream",
				ref: c,
				class: "stgal-nvl-stream",
				onScrollPassive: h
			}, [(U(!0), q(Z, null, B(f.value, (t) => (U(), q("div", {
				key: t.index,
				"data-side": e.store.nvlSide(t),
				class: R(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [v(t) ? (U(), q("span", il, z(v(t)), 1)) : Y("", !0), t.event.kind === "image" ? (U(), X($s, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (U(), X(uc, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (U(), X(bc, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (U(), X(Oc, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (U(), q("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? I(r).isTyping.value ? "running" : "complete" : void 0
			}, [K(z(I(b)(t)[0]), 1), I(b)(t)[1] ? (U(), q("span", ol, z(I(b)(t)[1]), 1)) : Y("", !0)], 8, al))], 10, rl))), 128))], 544),
			l.value ? Y("", !0) : (U(), q("button", {
				key: 0,
				type: "button",
				class: "stgal-nvl-return",
				onClick: J(m, ["stop"])
			}, "↓ 返回当前"))
		], 16, $c));
	}
}), ll = ["aria-valuemax", "aria-valuenow"], ul = /* @__PURE__ */ Q({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = L(null), a = L(-1), o = W(() => a.value >= 0 ? a.value : n.index), s = W(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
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
		return (t, n) => (U(), q("div", {
			ref_key: "el",
			ref: i,
			class: R(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
			role: "slider",
			"aria-label": "页码进度",
			"aria-valuemin": "1",
			"aria-valuemax": e.total,
			"aria-valuenow": o.value + 1,
			onPointerdown: J(l, ["stop"]),
			onPointermove: u,
			onPointerup: J(d, ["stop"]),
			onPointercancel: d,
			onClick: n[0] ||= J(() => {}, ["stop"])
		}, [
			n[1] ||= G("div", { class: "stgal-scrubber-track" }, null, -1),
			G("div", {
				class: "stgal-scrubber-fill",
				style: an({ width: s.value })
			}, null, 4),
			G("div", {
				class: "stgal-scrubber-knob",
				style: an({ left: s.value })
			}, null, 4),
			G("div", {
				class: "stgal-scrubber-tip",
				style: an({ left: s.value })
			}, z(o.value + 1) + " / " + z(e.total), 5)
		], 42, ll));
	}
}), dl = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge",
	"data-stgal-editing"
], fl = { class: "stgal-log-list" }, pl = {
	key: 0,
	class: "stgal-log-scene"
}, ml = [
	"data-read",
	"data-stgal-step",
	"onClick"
], hl = [
	"data-stgal-av-step",
	"data-stgal-av-key",
	"data-stgal-picked"
], gl = {
	key: 0,
	class: "stgal-log-cut",
	"aria-hidden": "true"
}, _l = [
	"data-stgal-kind",
	"onClick",
	"innerHTML"
], vl = { class: "stgal-log-body" }, yl = ["data-stgal-kind", "onClick"], bl = ["data-igs-typewriter"], xl = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Sl = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, Cl = ["disabled"], wl = ["disabled"], Tl = ["disabled"], El = 1600, Dl = 1.06, Ol = /* @__PURE__ */ Q({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = An(Ms).ctx, r = n.playback, i = W(() => (Ka.value, n.settings.reader)), a = W(() => (Wa.value, n.settings.sprite.symbols)), o = W(() => s(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), c = W(() => de(t.store.steps.value, t.store.cursor.value, i.value.perTap)), l = (e) => e.step.index >= c.value && e.step.index <= t.store.cursor.value, u = (e) => !!e.speaker && !e.cont && (!e.step.isUser || i.value.userAvatar);
		function d(e) {
			let n = { "--stgal-log-hue": Nt(e.speaker) }, r = t.store.avatarImage(e.speaker, e.mood);
			if (!r.url) return {
				url: null,
				keys: null,
				style: n
			};
			let a = Xe(e.speaker, r.outfit, e.mood ? t.store.assets.moodGroup(e.mood) : "", r.own), o = _o(r.baseUrl), s = nn(r.author, o), c = st(s, o?.aspect ?? 0, Je(i.value.avatarStyle), jt(xs(i.value), a)?.adjust ?? null), l = {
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
			return !a.value.enabled || i.value.emotion === "off" || !u(e) || !e.mood ? null : Ee(e.mood, a.value.words);
		}
		let h = (e) => e.mood ? Ee(e.mood, a.value.words) ?? void 0 : void 0, g = W(() => o.value.filter((e) => m(e)).map((e) => e.step.index)), _ = L(/* @__PURE__ */ new Set()), v = /* @__PURE__ */ new Map();
		function y(e) {
			clearTimeout(v.get(e));
			let t = new Set(_.value);
			t.delete(e), _.value = t, jn(() => requestAnimationFrame(() => {
				_.value = /* @__PURE__ */ new Set([..._.value, e]), v.set(e, setTimeout(() => {
					let t = new Set(_.value);
					t.delete(e), _.value = t, v.delete(e);
				}, El));
			}));
		}
		function b(e) {
			let t = e.step.index;
			return {
				"is-loop": i.value.emotion === "loop" && g.value.slice(-2).includes(t) && !_.value.has(t),
				"is-once": _.value.has(t)
			};
		}
		H(() => t.store.arrival.value, (e) => {
			if (e?.fresh && !r.skip.value && i.value.emotion !== "off") for (let t of o.value) t.step.index > e.from && t.step.index <= e.index && m(t) && y(t.step.index);
		}, { flush: "post" });
		function x(e, t) {
			!bs.value && m(e) && (t.stopPropagation(), y(e.step.index));
		}
		let S = (e) => !!(bs.value?.pick && p(e).keys?.own === bs.value.pick.own), C = /* @__PURE__ */ new Map(), w = null;
		function T(e) {
			let t = e.target?.closest(".stgal-log-av[data-stgal-av-step]"), n = t ? o.value.find((e) => e.step.index === Number(t.dataset.stgalAvStep)) : void 0, r = n ? p(n).keys : null;
			return t && n && r ? {
				row: n,
				keys: r,
				el: t
			} : null;
		}
		function E(e) {
			if (!bs.value || e.target.closest(".stgal-log-edit-bar")) return;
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
				}, Ts(t.keys, () => ({}));
			}
		}
		function O(e) {
			if (!w || !bs.value || !C.has(e.pointerId)) return;
			C.set(e.pointerId, {
				x: e.clientX,
				y: e.clientY
			});
			let t = w;
			if (C.size === 2) {
				let [e, n] = [...C.values()], r = Math.hypot(e.x - n.x, e.y - n.y);
				t.dist && Ts(t.keys, (e) => ({ z: e.z * (r / t.dist) })), t.dist = r;
				return;
			}
			let n = (e.clientX - t.x) / t.unit, r = (e.clientY - t.y) / t.unit;
			Ts(t.keys, (e) => ({
				x: e.x + n,
				y: e.y + r
			})), t.x = e.clientX, t.y = e.clientY;
		}
		function k(e) {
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
		function A(e) {
			let t = bs.value ? T(e) : null;
			t && (e.preventDefault(), Ts(t.keys, (t) => ({ z: t.z * (e.deltaY < 0 ? Dl : 1 / Dl) })));
		}
		function j(e) {
			let t = bs.value?.pick;
			t && Ts(t, (t) => ({ z: t.z * e }));
		}
		function M(e) {
			Cs(n.host, n.settings, e);
		}
		Dn(() => {
			M(!1);
			for (let e of v.values()) clearTimeout(e);
		});
		function N() {
			bs.value || r.advance();
		}
		function ee(e) {
			return r.typedParts(e.step);
		}
		function P(e, n) {
			bs.value ? n.stopPropagation() : l(e) || e.step.index === t.store.cursor.value || (n.stopPropagation(), t.store.go(e.step.index));
		}
		let te = W(() => {
			let e = t.store.current.value;
			return e ? t.store.pagesByFloor.value.get(e.floor) ?? [] : [];
		}), F = W(() => Math.max(0, te.value.indexOf(t.store.cursor.value)));
		function ne(e) {
			let n = te.value[e];
			n !== void 0 && t.store.go(n);
		}
		let re = L(null);
		return H(() => [t.store.cursor.value, o.value.length], async () => {
			await jn();
			let e = re.value;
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
		}), (t, n) => (U(), q("div", {
			class: "stgal-log",
			"data-stgal-avatar": i.value.avatarStyle,
			"data-stgal-user-side": i.value.userSide,
			"data-stgal-mood-size": i.value.moodSize,
			"data-stgal-edge": i.value.edge,
			"data-stgal-editing": I(bs) ? "" : void 0,
			onClick: N,
			onPointerdown: E,
			onPointermove: O,
			onPointerup: k,
			onPointercancel: k,
			onWheel: A
		}, [
			Mn(Hc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[7] ||= G("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			i.value.scrubber && te.value.length > 1 ? (U(), X(ul, {
				key: 0,
				index: F.value,
				total: te.value.length,
				onSeek: ne
			}, null, 8, ["index", "total"])) : Y("", !0),
			G("div", {
				ref_key: "scrollEl",
				ref: re,
				class: "stgal-log-scroll"
			}, [G("div", fl, [(U(!0), q(Z, null, B(o.value, (t) => (U(), q(Z, { key: t.step.index }, [t.scene ? (U(), q("div", pl, z(t.scene), 1)) : Y("", !0), G("div", {
				class: R(["stgal-log-row", {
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
				onClick: (e) => P(t, e)
			}, [u(t) ? (U(), q("span", {
				key: 0,
				class: R(["stgal-log-av", { "stgal-log-av-letter": !p(t).url }]),
				style: an(p(t).style),
				"data-stgal-av-step": p(t).url ? t.step.index : void 0,
				"data-stgal-av-key": p(t).keys?.own,
				"data-stgal-picked": S(t) ? "" : void 0
			}, [p(t).url ? (U(), q("span", gl)) : (U(), q(Z, { key: 1 }, [K(z(t.speaker.slice(0, 1)), 1)], 64)), m(t) ? (U(), q("span", {
				key: 2,
				class: R(["stgal-fx-symbol", b(t)]),
				"data-stgal-kind": m(t),
				"aria-hidden": "true",
				onClick: (e) => x(t, e),
				innerHTML: I(D)[m(t)]
			}, null, 10, _l)) : Y("", !0)], 14, hl)) : Y("", !0), G("div", vl, [t.speaker && !t.cont ? (U(), q("span", {
				key: 0,
				class: "stgal-log-name",
				style: an({ "--stgal-log-hue": I(Nt)(t.speaker) })
			}, [G("b", null, z(t.speaker), 1), i.value.chip && t.mood ? (U(), q("span", {
				key: 0,
				class: "stgal-log-chip",
				"data-stgal-kind": h(t),
				onClick: (e) => x(t, e)
			}, z(t.mood), 9, yl)) : Y("", !0)], 4)) : Y("", !0), t.step.event.kind === "image" ? (U(), X($s, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (U(), X(uc, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (U(), X(bc, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (U(), X(Oc, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (U(), q("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? I(r).isTyping.value ? "running" : "complete" : void 0
			}, [K(z(ee(t)[0]), 1), ee(t)[1] ? (U(), q("span", xl, z(ee(t)[1]), 1)) : Y("", !0)], 8, bl))])], 10, ml)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (U(), q("div", Sl, "生成中…")) : Y("", !0)])], 512),
			I(bs) ? (U(), q("div", {
				key: 1,
				class: "stgal-log-edit-bar",
				onClick: n[5] ||= J(() => {}, ["stop"])
			}, [
				n[6] ||= G("span", null, "拖动头像取景", -1),
				G("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-out",
					disabled: !I(bs).pick,
					"aria-label": "缩小",
					onClick: n[0] ||= (e) => j(1 / Dl)
				}, "－", 8, Cl),
				G("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-in",
					disabled: !I(bs).pick,
					"aria-label": "放大",
					onClick: n[1] ||= (e) => j(Dl)
				}, "＋", 8, wl),
				G("button", {
					type: "button",
					"data-stgal-av-edit": "reset",
					disabled: !I(bs).pick,
					title: "去掉选中头像的手调，回到自动取景",
					onClick: n[2] ||= (e) => I(Es)()
				}, "重置", 8, Tl),
				G("button", {
					type: "button",
					"data-stgal-av-edit": "cancel",
					onClick: n[3] ||= (e) => M(!1)
				}, "取消"),
				G("button", {
					type: "button",
					"data-stgal-av-edit": "save",
					onClick: n[4] ||= (e) => M(!0)
				}, "保存")
			])) : Y("", !0)
		], 40, dl));
	}
}), kl = { class: "row" }, Al = ["value"], jl = { class: "well" }, Ml = ["src", "alt"], Nl = { key: 1 }, Pl = {
	adv: "ADV",
	nvl: "电脑 NVL",
	compact: "手机 NVL（横 / 竖）",
	head: "头部",
	start: "起镜特写"
}, Fl = /*@__PURE__*/ Q({
	__name: "FramePreview",
	props: /*@__PURE__*/ Tn({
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
		let t = e, n = On(e, "modelValue"), r = L(), i;
		function a() {
			i?.cancel(), i = void 0;
		}
		Dn(a);
		function o() {
			a();
			let e = r.value, o = _o(t.baseUrl);
			if (!e || !o || bo() || !e.animate) {
				n.value = "head";
				return;
			}
			let s = e.parentElement, c = e.getBoundingClientRect();
			if (!c.height) return;
			let l = s.style.cssText, u = ["start", "head"].map((n) => {
				for (let [e, r] of Object.entries(en(o, t.author, t.player, t.edges, n))) s.style.setProperty(e, r);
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
		return H([
			n,
			() => t.url,
			() => t.author,
			() => t.player
		], a, { deep: !0 }), (t, i) => (U(), q(Z, null, [
			G("label", kl, [i[1] ||= G("strong", null, "个人预览", -1), V(G("select", {
				"onUpdate:modelValue": i[0] ||= (e) => n.value = e,
				"aria-label": "取景模式"
			}, [(U(), q(Z, null, B(Pl, (e, t) => G("option", {
				key: t,
				value: t
			}, z(e), 9, Al)), 64))], 512), [[Nn, n.value]])]),
			G("div", jl, [e.url && e.baseUrl ? (U(), q("div", {
				key: 0,
				class: R(["slot", n.value])
			}, [G("div", {
				class: "stgal-frame-viewport",
				style: an(I(en)(I(_o)(e.baseUrl), e.author, e.player, e.edges, n.value))
			}, [G("img", {
				ref_key: "preview",
				ref: r,
				class: "stgal-framed-image",
				src: e.url,
				alt: `${Pl[n.value]}取景预览`,
				draggable: "false"
			}, null, 8, Ml)], 4)], 2)) : (U(), q("span", Nl, "正在读取基准图…"))]),
			G("button", {
				type: "button",
				onClick: o
			}, "预览运镜 · 起镜 → 头部")
		], 64));
	}
}), Il = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Ll = /*#__PURE__*/ Il(Fl, [["__scopeId", "data-v-d840c532"]]), Rl = { class: "editor" }, zl = {
	class: "choices pane-picker",
	role: "group",
	"aria-label": "取景工作区"
}, Bl = ["aria-pressed"], Vl = ["aria-pressed"], Hl = ["data-pane"], Ul = { "aria-label": "作者取景" }, Wl = { class: "row" }, Gl = ["value"], Kl = { class: "well" }, ql = ["src"], Jl = {
	key: 1,
	role: "status"
}, Yl = {
	class: "choices",
	role: "group",
	"aria-label": "框选区域"
}, Xl = [
	"aria-pressed",
	"aria-label",
	"onClick"
], Zl = { class: "row" }, Ql = { "aria-live": "polite" }, $l = {
	key: 0,
	open: ""
}, eu = [
	"min",
	"max",
	"value",
	"aria-valuetext",
	"onInput"
], tu = { "aria-label": "预览与玩家调节" }, nu = {
	class: "choices",
	role: "group",
	"aria-label": "玩家调节布局"
}, ru = ["aria-pressed"], iu = ["aria-pressed"], au = [
	"onUpdate:modelValue",
	"min",
	"max",
	"aria-valuetext"
], ou = { class: "row" }, su = {
	key: 0,
	"aria-label": "边缘处理"
}, cu = { class: "row" }, lu = ["value"], uu = {
	key: 0,
	class: "pair"
}, du = [
	"onUpdate:modelValue",
	"max",
	"aria-valuetext"
], fu = /*#__PURE__*/ Il(/* @__PURE__ */ Q({
	__name: "FrameEditor",
	props: {
		authorOnly: { type: Boolean },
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
		}, c = L("author"), l = L("head"), u = L("adv"), d = L("adv"), f = W(() => t.player[d.value]), p = W(() => t.author[l.value]), m = L(!1);
		H(u, (e) => {
			e === "adv" && (d.value = "adv"), (e === "nvl" || e === "compact") && (d.value = "nvl");
		});
		function h(e) {
			d.value = e, (e !== "nvl" || u.value !== "compact") && (u.value = e);
		}
		let g = L();
		H([
			() => t.baseUrl,
			() => t.url,
			() => t.author,
			l
		], () => {
			g.value = void 0;
		}), H(() => t.baseUrl, () => {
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
		return (g, v) => (U(), q("div", Rl, [
			G("div", zl, [G("button", {
				type: "button",
				"aria-pressed": c.value === "author",
				onClick: v[0] ||= (e) => c.value = "author"
			}, "作者框选", 8, Bl), G("button", {
				type: "button",
				"aria-pressed": c.value === "player",
				onClick: v[1] ||= (e) => c.value = "player"
			}, z(e.authorOnly ? "预览" : "预览与校准"), 9, Vl)]),
			G("div", {
				class: "pair workspace",
				"data-pane": c.value
			}, [G("section", Ul, [
				G("label", Wl, [v[12] ||= G("strong", null, "原图镜别", -1), V(G("select", { "onUpdate:modelValue": v[2] ||= (t) => e.author.shot = t }, [(U(), q(Z, null, B(n, (e, t) => G("option", {
					key: t,
					value: t
				}, z(e), 9, Gl)), 64))], 512), [[Nn, e.author.shot]])]),
				G("div", Kl, [e.baseUrl && !m.value ? (U(), q("div", {
					key: e.baseUrl,
					class: "surface",
					onPointerdown: J(y, ["prevent"]),
					onPointermove: b,
					onPointerup: x,
					onPointercancel: x,
					onLostpointercapture: x
				}, [G("img", {
					src: e.baseUrl,
					alt: "立绘原图",
					draggable: "false",
					onError: v[3] ||= (e) => m.value = !0
				}, null, 40, ql), _.value ? (U(), q("span", {
					key: 0,
					class: "outline",
					style: an(_.value)
				}, null, 4)) : Y("", !0)], 32)) : (U(), q("span", Jl, z(m.value ? "原图加载失败" : "暂无原图"), 1))]),
				G("div", Yl, [(U(), q(Z, null, B(r, (t, n) => G("button", {
					key: n,
					type: "button",
					"aria-pressed": l.value === n,
					"aria-label": `${t}，${e.author[n] ? "已框选" : "自动"}`,
					onClick: (e) => l.value = n
				}, z(t) + z(e.author[n] ? " ✓" : ""), 9, Xl)), 64))]),
				v[14] ||= G("small", null, "在原图拖出矩形，或用下方控件设置范围。", -1),
				G("div", Zl, [G("span", Ql, z(r[l.value]) + " · " + z(p.value ? "手动" : "自动"), 1), p.value ? (U(), q("button", {
					key: 0,
					type: "button",
					onClick: S
				}, "恢复自动")) : (U(), q("button", {
					key: 1,
					type: "button",
					onClick: v[4] ||= (t) => e.author[l.value] = {
						x: .25,
						y: .1,
						w: .5,
						h: .5
					}
				}, "手动设置"))]),
				p.value ? (U(), q("details", $l, [v[13] ||= G("summary", null, "微调选区", -1), (U(), q(Z, null, B(i, (e, t) => G("label", {
					key: t,
					class: "slider"
				}, [
					K(z(e) + " ", 1),
					G("input", {
						type: "range",
						min: t === "w" || t === "h" ? 10 : 0,
						max: C(p.value, t),
						value: Math.round(p.value[t] * 1e3),
						"aria-valuetext": `${(p.value[t] * 100).toFixed(1)}%`,
						onInput: (e) => w(t, e)
					}, null, 40, eu),
					G("span", null, z((p.value[t] * 100).toFixed(1)) + "%", 1)
				])), 64))])) : Y("", !0)
			]), G("section", tu, [Mn(Ll, Gn({
				modelValue: u.value,
				"onUpdate:modelValue": v[5] ||= (e) => u.value = e
			}, t), null, 16, ["modelValue"]), e.authorOnly ? Y("", !0) : (U(), q(Z, { key: 0 }, [
				G("div", nu, [G("button", {
					type: "button",
					"aria-pressed": d.value === "adv",
					onClick: v[6] ||= (e) => h("adv")
				}, "ADV 调节", 8, ru), G("button", {
					type: "button",
					"aria-pressed": d.value === "nvl",
					onClick: v[7] ||= (e) => h("nvl")
				}, "NVL 调节", 8, iu)]),
				(U(), q(Z, null, B(a, (e, t) => G("label", {
					key: t,
					class: "slider"
				}, [
					K(z(e) + " ", 1),
					V(G("input", {
						"onUpdate:modelValue": (e) => f.value[t] = e,
						type: "range",
						min: t === "zoom" ? 50 : -50,
						max: t === "zoom" ? 200 : 50,
						"aria-valuetext": `${f.value[t]}%`
					}, null, 8, au), [[
						Bn,
						f.value[t],
						void 0,
						{ number: !0 }
					]]),
					G("span", null, z(f.value[t]) + "%", 1)
				])), 64)),
				G("div", ou, [G("label", null, [V(G("input", {
					"onUpdate:modelValue": v[8] ||= (e) => f.value.fixed = e,
					type: "checkbox"
				}, null, 512), [[In, f.value.fixed]]), v[15] ||= K(" 固定并覆盖自动取景", -1)]), G("button", {
					type: "button",
					onClick: v[9] ||= (e) => Object.assign(f.value, {
						x: 0,
						y: 0,
						zoom: 100,
						fixed: !1
					})
				}, "还原 " + z(d.value.toUpperCase()), 1)])
			], 64))])], 8, Hl),
			e.authorOnly ? Y("", !0) : (U(), q("section", su, [G("div", cu, [G("label", null, [v[16] ||= G("strong", null, "全局柔边", -1), V(G("select", { "onUpdate:modelValue": v[10] ||= (t) => e.edges.mode = t }, [(U(), q(Z, null, B(o, (e, t) => G("option", {
				key: t,
				value: t
			}, z(e), 9, lu)), 64))], 512), [[Nn, e.edges.mode]])]), G("button", {
				type: "button",
				onClick: v[11] ||= (t) => Object.assign(e.edges, {
					mode: "fade",
					bottom: 9,
					side: 4
				})
			}, "还原边缘")]), e.edges.mode === "raw" ? Y("", !0) : (U(), q("div", uu, [(U(), q(Z, null, B(s, (t, n) => G("label", {
				key: n,
				class: "slider"
			}, [
				K(z(t) + " ", 1),
				V(G("input", {
					"onUpdate:modelValue": (t) => e.edges[n] = t,
					type: "range",
					min: "0",
					max: n === "bottom" ? 35 : 20,
					"aria-valuetext": `${e.edges[n]}%`
				}, null, 8, du), [[
					Bn,
					e.edges[n],
					void 0,
					{ number: !0 }
				]]),
				G("span", null, z(e.edges[n]) + "%", 1)
			])), 64))]))]))
		]));
	}
}), [["__scopeId", "data-v-f34c9181"]]), pu = { class: "frame-panel" }, mu = { key: 0 }, hu = { class: "frame-actions" }, gu = ["disabled"], _u = ["value"], vu = ["disabled"], yu = ["value"], bu = ["disabled"], xu = ["disabled"], Su = { key: 1 }, Cu = { class: "frame-save" }, wu = { role: "status" }, Tu = ["disabled"], Eu = ["disabled"], Du = /*#__PURE__*/ Il(/* @__PURE__ */ Q({
	__name: "FramingPanel",
	props: {
		store: {},
		settings: {},
		host: {}
	},
	setup(e) {
		let t = W(e.store.assets.spriteGroups), n = L(""), r = L(""), i = W(() => t.value.find((e) => e.id === n.value) ?? t.value[0]), a = L(!1), o = W(() => i.value ? tn(i.value.character, i.value.outfit, r.value) : ""), s = W(() => a.value ? c.value : i.value && e.store.assets.urlOf(i.value.pack, i.value.base).url), c = W(() => {
			let t = i.value;
			return t && e.store.assets.urlOf(t.pack, t.slots[r.value] || t.base).url;
		}), l = L(Yt(null)), u = L(Qt()), d = L(Gt()), f = L(""), p = L(!1), m = L();
		function h() {
			let t = i.value;
			t && (g(), u.value = Qt(e.settings.reader.frames[t.id]), d.value = Gt(e.settings.reader.edges), f.value = "");
		}
		function g() {
			let e = i.value;
			if (!e) return;
			f.value = "";
			let t = e.pack.library.frames?.[o.value];
			a.value = !!t, m.value = t ?? e.pack.library.frames?.[e.key], l.value = Yt(m.value);
		}
		H(r, () => {
			(a.value || i.value?.pack.library.frames?.[o.value]) && g();
		}), H(() => i.value?.id, (e) => {
			e && (n.value = e, r.value = Object.keys(i.value.slots).find((e) => i.value.slots[e] === i.value.base) ?? "", h());
		}, { immediate: !0 });
		async function _() {
			let t = i.value;
			if (!t || p.value) return;
			p.value = !0;
			let n = a.value ? o.value : t.key, r = Yt(l.value), s = Qt(u.value), c = Gt(d.value);
			try {
				(a.value && !m.value || JSON.stringify(Yt(m.value)) !== JSON.stringify(r)) && (await gn(t.pack, n, m.value, r), m.value = r), e.settings.reader.frames[t.id] = s, e.settings.reader.edges = c, bt(e.host), Wa.value++, f.value = "已保存";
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
					m.value && await gn(i.value.pack, o.value, m.value, void 0), g(), f.value = "已恢复跟随造型";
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
		return (e, o) => (U(), q("div", pu, [i.value ? (U(), q(Z, { key: 1 }, [
			G("div", hu, [
				V(G("select", {
					"onUpdate:modelValue": o[0] ||= (e) => n.value = e,
					"aria-label": "图包人物与造型",
					disabled: p.value
				}, [(U(!0), q(Z, null, B(t.value, (e) => (U(), q("option", {
					key: e.id,
					value: e.id
				}, z(e.pack.characterName) + " · " + z(e.character) + " / " + z(e.outfit || "原装"), 9, _u))), 128))], 8, gu), [[Nn, n.value]]),
				V(G("select", {
					"onUpdate:modelValue": o[1] ||= (e) => r.value = e,
					disabled: p.value,
					"aria-label": "预览差分"
				}, [(U(!0), q(Z, null, B(i.value.slots, (e, t) => (U(), q("option", {
					key: t,
					value: t
				}, z(t || "默认"), 9, yu))), 128))], 8, vu), [[Nn, r.value]]),
				a.value ? (U(), q("button", {
					key: 0,
					type: "button",
					disabled: p.value,
					onClick: v
				}, z(m.value ? "删除独立标记并跟随造型" : "取消独立框选"), 9, bu)) : (U(), q("button", {
					key: 1,
					type: "button",
					disabled: p.value,
					onClick: y
				}, "此差分单独框选", 8, xu))
			]),
			G("p", null, z(a.value ? "独立差分" : "造型共用") + " · 切换前请先保存。框选写入本地图包，校准仅自己可见。", 1),
			c.value && s.value ? (U(), X(fu, {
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
			])) : (U(), q("p", Su, "正在读取图包，请确认基准图和差分文件可用。")),
			G("footer", Cu, [
				G("span", wu, z(f.value), 1),
				G("button", {
					type: "button",
					disabled: p.value,
					onClick: h
				}, "撤销修改", 8, Tu),
				G("button", {
					class: "primary",
					type: "button",
					disabled: p.value || !c.value,
					onClick: _
				}, "保存取景", 8, Eu)
			])
		], 64)) : (U(), q("p", mu, "当前聊天没有可用立绘。请先在「素材」导入图包，或使用立绘工坊。"))]));
	}
}), [["__scopeId", "data-v-7aea40b9"]]);
// src/ui/playback-panel.ts
function Ou(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function ku() {
	let e = ao.value, t = fs.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(hs).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${Ou("typeSpeed", "打字速度", Ya, e.typeSpeed)}
        ${Ou("autoSpeed", "自动播放速度", Za, e.autoSpeed)}
        ${Ou("skipMode", "跳过", $a, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function Au(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && oo({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
var ju = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function Mu(e) {
	let t = e.choices, n = we.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`, i = (e, n) => `<option value="${e}" ${t.position === e ? "selected" : ""}>${n}</option>`, a = (e, n) => `<label class="checkbox_label"><input type="checkbox" data-stgal-choice="${e}" ${t[e] ? "checked" : ""}><span>${n}</span></label>`;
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
            <textarea class="text_pole" rows="3" data-stgal-choice="quickActions" placeholder="观察四周&#10;离开这里">${ju(t.quickActions.join("\n"))}</textarea>
        </label>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。装了数据库插件且有「选项 / 选项表 / 行动选项 / 检定建议表」时以表为准；检定建议表的骰子命令经骰子系统判定。</small>
    `;
}
function Nu(e, t, n) {
	t.choices = et({
		...t.choices,
		...n
	}), bt(e), Ga.value++;
}
function Pu(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" || i === "widthFollowsText" || i === "itemButton" ? Nu(t, n, { [i]: r.checked }) : i === "clickAction" ? Nu(t, n, { clickAction: r.value }) : i === "fontSize" ? Nu(t, n, { fontSize: Number(r.value) }) : i === "position" ? Nu(t, n, { position: r.value }) : i === "quickActions" && (Nu(t, n, { quickActions: Le(r.value) }), r.value = n.choices.quickActions.join("\n"));
	});
}
// src/ui/stage-panel.ts
var Fu = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function Iu(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Lu(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function Ru(e, t = !0) {
	let n = Ze(e.sprite, e.scene);
	return [...r, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${nt[e]}</option>`).join("");
}
function zu(e) {
	let t = e.transition, n = [["off", "关"], ...mt.map((e) => [e, Tt[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join(""), r = Ve.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${ot[e]}</option>`).join(""), i = e.grade, a = ze.map((e) => `<option value="${e}" ${i.strength === e ? "selected" : ""}>${It[e]}</option>`).join("");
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
            ${Lu("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", e.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${Lu("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", e.titleCard.onLocation)}
                ${Lu("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", e.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${Lu("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${Lu("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function Bu(e, t) {
	return `<input type="range" min="0" max="1" step="0.05" value="${t}" ${e}>`;
}
function Vu(e) {
	return Be.map((t) => `<option value="${t}" ${t === e ? "selected" : ""}>${kt[t]}</option>`).join("");
}
function Hu(e) {
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="sound">
            ${Lu("data-stgal-sound=\"enabled\"", "<b>音效</b>（总开关）", e.enabled)}
            <div class="stgal-settings-row"><span>总音量</span>${Bu("data-stgal-sound=\"volume\"", e.volume)}</div>
            ${Lu("data-stgal-sound=\"fx\"", "演出音效（获得物品、过场标题卡）", e.fx.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Bu("data-stgal-sound=\"fxVolume\"", e.fx.volume)}</div>
            ${Lu("data-stgal-sound=\"ui\"", "界面音效（翻页、选项、设置开合，音色跟皮肤）", e.ui.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Bu("data-stgal-sound=\"uiVolume\"", e.ui.volume)}</div>
            ${Lu("data-stgal-sound=\"typing\"", "打字音（打字机不是「瞬间」时逐字响）", e.typing.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Bu("data-stgal-sound=\"typingVolume\"", e.typing.volume)}</div>
            <div class="stgal-settings-row stgal-settings-sub"><span>台词音色</span><select class="text_pole" data-stgal-sound="dialogue">${Vu(e.typing.dialogue)}</select></div>
            <div class="stgal-settings-row stgal-settings-sub"><span>旁白音色</span><select class="text_pole" data-stgal-sound="narration">${Vu(e.typing.narration)}</select></div>
            <small class="stgal-settings-hint">只在演出打开、页面在前台时出声；系统开了「减少动态效果」时不出声。档位「推荐」「全开」打开演出与界面音效，「轻量」「全部关闭」关掉；打字音不跟档位。场景 BGM 的音量在模块里单独设。</small>
        </div>`;
}
function Uu(e) {
	let t = e.sprite, n = re.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${it[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${Iu(t.actions.words[e].join("，"))}">
        </div>`).join(""), r = A.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${yt[e]}</span>
            <input type="text" class="text_pole" data-stgal-symbol-words="${e}" value="${Iu(t.symbols.words[e].join("，"))}">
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
            <select class="text_pole" data-stgal-stage="preset">${Ru(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${Fu.map(([e, n]) => Lu(`data-stgal-sprite-motion="${e}"`, n, t.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${Lu("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", t.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${n}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="symbols">
            ${Lu("data-stgal-sprite=\"symbols\"", "<b>情绪符号</b>（说话人的表情词命中词表就出一枚漫画符号，目前在纵向头像旁）", t.symbols.enabled)}
            <details>
                <summary>词表</summary>
                ${r}
                <small class="stgal-settings-hint">只认表情词本身（精确匹配）；同一个词写在几张表里时排在前面的符号优先。清空一张表就不再出那种符号。</small>
                <button type="button" class="menu_button" data-stgal-symbol-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${Lu("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", t.plantFeet)}
        ${zu(e.scene)}
        ${Hu(e.sound)}
    `;
}
function Wu(e, t, n) {
	n.sprite && (t.sprite = x(n.sprite)), n.scene && (t.scene = gt(n.scene)), n.sound && (t.sound = Fe(n.sound)), n.worldview !== void 0 && (t.worldview = _t(n.worldview), oi(e, t)), bt(e), Wa.value++;
}
function Gu(e, t, n) {
	let r = () => {
		e.innerHTML = Uu(n);
	}, i = (e, i = !1) => {
		Wu(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = Ru(n, !1), t.value = Ze(n.sprite, n.scene));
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
					sprite: P(r, e),
					scene: At(a, e),
					sound: Qe(n.sound, e)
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
				words: ke()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"symbols\"] details")?.setAttribute("open", "")) : r.closest("[data-stgal-sprite-words-reset]") && (i({ sprite: {
			...a,
			actions: {
				...a.actions,
				words: ae()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"actions\"] details")?.setAttribute("open", ""));
	});
}
// src/ui/draw-panel.ts
function Ku(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function qu(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Ku(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Ku(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Ku(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Ku(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Ju(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of $n()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Ku(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = sr();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = nr(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Ku(e.version)} 可用 · 白名单 ${Ku(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = sr();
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
			await ar(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await tr(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Ku(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = lt({
			...n,
			draw: n.draw
		}).draw, bt(t), o();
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
			let r = await dr(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && xn(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Ku(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), tr(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = lt({
			...n,
			cg: n.cg
		}).cg, bt(t);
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
// src/assets/pack-export.ts
function Yu(e, t, n) {
	function r(e, n, i) {
		if (typeof e == "string") return t(e, n), e;
		let a = {};
		e?.url && (t(e.url, n), a.url = e.url), i === 0 && e && "words" in e && Array.isArray(e.words) && (a.words = e.words.filter((e) => typeof e == "string"));
		let o = i === 0 ? e?.times : i === 1 ? e?.weathers : void 0;
		return o && (a[i === 0 ? "times" : "weathers"] = Object.fromEntries(Object.entries(o).map(([e, t]) => [e, r(t, `${n} / ${e}`, i + 1)]))), !a.url && !Object.keys(o ?? {}).length && t("", n), a;
	}
	return r(e, `场景 / ${n}`, 0);
}
async function Xu(e, t = bn) {
	let { characterName: n, worldview: r } = e, i = Cn(e.library), a = Jt(Xt, e.moodGroups), o = [], s = [], c = [], l = new Set(Object.entries(e.edits ?? {}).filter(([e, t]) => e !== t.sourceId).map(([, e]) => e.sourceId)), u = /* @__PURE__ */ new Map();
	function d(e, t) {
		let n = typeof e == "string" ? fn(e) : null;
		if (n !== null) !n || n !== n.trim() || l.has(n) ? o.push(`${t}：无效成品引用`) : (u.has(n) || u.set(n, []), u.get(n).push(t));
		else {
			if (typeof e == "string") {
				if (/^data:image\/[\w+.-]+;base64,[a-z0-9+/]+={0,2}$/i.test(e)) return;
				if (/^(?:https?:\/\/|\/|user\/)\S+/i.test(e) && !/[?#@\\\s]/.test(e) && URL.canParse(e, "https://local.invalid/")) {
					c.push(t);
					return;
				}
			}
			o.push(`${t}：无效或可能含凭据的图片地址`);
		}
	}
	function f(e, t) {
		for (let [n, r] of Object.entries(t)) d(r, `${e} / ${n}`);
		let n = m.filter((e) => {
			let n = qt(t, e, a);
			return !n || n.quality === "tier-fallback";
		});
		n.length && s.push(`${e}：${n.join("、")}`);
	}
	for (let [e, t] of Object.entries(i.characters)) f(`${e} / 原装`, t);
	for (let [e, t] of Object.entries(i.characterOutfits)) for (let [n, r] of Object.entries(t)) f(`${e} / ${n}`, r.moods ?? {});
	i.scenes = Object.fromEntries(Object.entries(i.scenes).map(([e, t]) => [e, Yu(t, d, e)]));
	let p = [], h = Object.create(null);
	for (let [e, r] of u) {
		let i = await t(n, e);
		if (!i?.size || !/^image\/[\w+.-]+$/.test(i.type)) {
			o.push(...r.map((e) => `${e}：图片缺失或类型无效`));
			continue;
		}
		let a = `images/${p.length + 1}.${i.type.slice(6)}`;
		p.push({
			name: a,
			blob: i
		}), h[e] = {
			id: e,
			files: { dataUrl: {
				name: a,
				mime: i.type
			} }
		};
	}
	let g = new TextEncoder().encode(JSON.stringify({
		format: ln,
		version: 1,
		characterName: n,
		library: i,
		images: h,
		worldview: r,
		moodGroups: $t(e.moodGroups),
		timeGroups: $t(e.timeGroups),
		weatherGroups: $t(e.weatherGroups)
	})), _ = p.reduce((e, t) => e + t.blob.size, g.length);
	(p.length >= 65535 || _ >= 2 ** 32) && o.push("超过普通 ZIP 容量，请拆分图包");
	async function v() {
		if (o.length) throw Error(o[0]);
		let e = [{
			name: "pack.json",
			bytes: g
		}];
		for (let { name: t, blob: n } of p) e.push({
			name: t,
			bytes: new Uint8Array(await n.arrayBuffer())
		});
		return rn(e);
	}
	return {
		summary: {
			bytes: _,
			storedBytes: e.bytes,
			images: p.length,
			errors: o,
			missing: s,
			external: c
		},
		zip: v
	};
}
// src/ui/studio/PackExport.vue?vue&type=script&setup=true&lang.ts
var Zu = { class: "stgal-pack-export" }, Qu = { class: "stgal-studio-row" }, $u = ["disabled"], ed = ["disabled"], td = { role: "status" }, nd = { class: "metrics" }, rd = {
	key: 0,
	open: ""
}, id = { key: 1 }, ad = { key: 2 }, od = /*#__PURE__*/ Il(/* @__PURE__ */ Q({
	__name: "PackExport",
	props: { card: {} },
	setup(e) {
		let t = e, n = cn(), r = L(""), i = L(!1), a = 0, o = (e) => e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KiB` : `${(e / 1048576).toFixed(2)} MiB`;
		async function s(e = !1) {
			let s = ++a, c = t.card;
			n.value = void 0, i.value = !0, r.value = "正在检查已保存素材…";
			try {
				let t = c && await _n(c);
				if (a !== s) return;
				if (!t) {
					r.value = c ? "当前卡还没有图包，请先保存素材。" : "请先打开角色聊天。";
					return;
				}
				let i = await Xu(t);
				if (a !== s || (n.value = i.summary, r.value = "", !e || i.summary.errors.length)) return;
				r.value = "正在打包…";
				let l = await i.zip();
				if (a !== s) return;
				Tr(new Blob([l], { type: "application/zip" }), `st-gal-${c.replace(/[\\/:*?"<>|]/g, "_")}.zip`), r.value = `已请求保存 ZIP（${o(l.length)}）`;
			} catch (e) {
				a === s && (r.value = e instanceof Error ? e.message : String(e));
			} finally {
				a === s && (i.value = !1);
			}
		}
		return H(() => t.card, () => s(), { immediate: !0 }), Dn(() => {
			a++;
		}), (t, a) => (U(), q("section", Zu, [
			G("div", Qu, [
				a[2] ||= G("strong", null, "图包检查", -1),
				G("button", {
					type: "button",
					disabled: i.value || !e.card,
					onClick: a[0] ||= (e) => s()
				}, "刷新检查", 8, $u),
				G("button", {
					class: "primary",
					type: "button",
					disabled: i.value || !e.card || !n.value || !!n.value.errors.length,
					onClick: a[1] ||= (e) => s(!0)
				}, "导出正式 ZIP", 8, ed)
			]),
			a[6] ||= G("small", null, "导出时重读已保存图包，保留作者取景，不含个人设置、草稿、编辑源图或未引用图。", -1),
			G("div", td, z(r.value), 1),
			n.value ? (U(), q(Z, { key: 0 }, [
				G("div", nd, [
					G("span", null, [a[3] ||= K("本地图片", -1), G("strong", null, z(o(n.value.storedBytes)), 1)]),
					G("span", null, [a[4] ||= K("引用文件", -1), G("strong", null, z(n.value.images) + " 张", 1)]),
					G("span", null, [a[5] ||= K("导出内容", -1), G("strong", null, z(o(n.value.bytes)), 1)])
				]),
				G("b", { class: R({ invalid: n.value.errors.length }) }, z(n.value.errors.length ? "请修复以下问题后刷新检查" : "引用检查通过，可以导出"), 3),
				n.value.errors.length ? (U(), q("details", rd, [G("summary", null, "无法导出 · " + z(n.value.errors.length) + " 处无效引用或容量问题", 1), (U(!0), q(Z, null, B(n.value.errors, (e) => (U(), q("div", { key: e }, z(e), 1))), 128))])) : Y("", !0),
				n.value.external.length ? (U(), q("details", id, [G("summary", null, z(n.value.external.length) + " 处外部路径只保留地址，未联网验证", 1), (U(!0), q(Z, null, B(n.value.external, (e) => (U(), q("div", { key: e }, z(e), 1))), 128))])) : Y("", !0),
				n.value.missing.length ? (U(), q("details", ad, [G("summary", null, z(n.value.missing.length) + " 套造型缺少工坊常用差分（不影响导出）", 1), (U(!0), q(Z, null, B(n.value.missing, (e) => (U(), q("div", { key: e }, z(e), 1))), 128))])) : Y("", !0)
			], 64)) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-130e867a"]]);
// src/studio/import-image.ts
async function sd(e) {
	if (e instanceof File && ![
		"image/png",
		"image/jpeg",
		"image/webp"
	].includes(e.type)) throw Error(`不支持的图片格式：${e.name}`);
	let t = await createImageBitmap(e);
	if (t.width * t.height > 16e6 || Math.max(t.width, t.height) > 8192) throw t.close(), Error("图片过大，请缩至 1600 万像素、单边 8192 以内");
	return t;
}
// src/ui/studio/OutfitSheet.vue?vue&type=script&setup=true&lang.ts
var cd = ["inert"], ld = { role: "status" }, ud = {
	key: 0,
	class: "tiles"
}, dd = ["src"], fd = ["onUpdate:modelValue"], pd = ["onClick"], md = { key: 1 }, hd = { key: 2 }, gd = { class: "tiles" }, _d = ["aria-pressed", "onClick"], vd = ["src"], yd = ["disabled"], bd = ["disabled"], xd = ["disabled"], Sd = { class: "comparison" }, Cd = ["src"], wd = /*#__PURE__*/ Il(/* @__PURE__ */ Q({
	__name: "OutfitSheet",
	props: {
		card: {},
		name: {},
		outfit: {},
		pack: {},
		reader: {}
	},
	emits: ["close", "updated"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Xr(), o = W(() => (r.outfit ? r.pack?.library.characterOutfits[r.name]?.[r.outfit]?.moods : r.pack?.library.characters[r.name]) ?? {}), s = W(() => Jr(o.value)), c = tn(r.name, r.outfit), l = L(Object.keys(o.value).find((e) => o.value[e] === s.value) ?? ""), u = W(() => o.value[l.value]), d = L(""), f = L(!1), p = L([]), m = cn(), h = L(Yt(null)), g = Qt(r.reader?.frames[Kt(r.card, c)]), _ = Gt(r.reader?.edges);
		function v(e) {
			return e && r.pack ? a.urlOf(r.pack, e).url ?? "" : "";
		}
		function y() {
			p.value.forEach((e) => URL.revokeObjectURL(e.url)), p.value = [];
		}
		Dn(() => {
			y(), a.dispose();
		});
		function b() {
			return !f.value && (!p.value.length && !m.value || confirm("放弃尚未写入的批量候选或取景？"));
		}
		t({ canLeave: b });
		function x(e) {
			let [t] = p.value.splice(e, 1);
			t && URL.revokeObjectURL(t.url);
		}
		function S(e) {
			let t = e.target;
			for (let e of Array.from(t.files ?? [])) p.value.push({
				file: e,
				url: URL.createObjectURL(e),
				mood: e.name.replace(/\.[^.]+$/, "").trim()
			});
			t.value = "";
		}
		async function C(e) {
			if (!f.value) {
				d.value = "", f.value = !0;
				try {
					await e();
				} catch (e) {
					d.value = String(e);
				} finally {
					f.value = !1;
				}
			}
		}
		function w() {
			let e = p.value.map((e) => e.mood.trim());
			if (e.some((e) => !e) || new Set(e).size !== e.length) {
				d.value = "表情名不能为空或重复";
				return;
			}
			let t = e.filter((e) => Object.hasOwn(o.value, e));
			(!t.length || confirm(`将替换：${t.join("、")}。继续？`)) && C(async () => {
				let t = [];
				for (let { file: e, mood: n } of p.value) (await sd(e)).close(), t.push({
					mood: n,
					blob: e,
					edit: {
						source: e,
						strokes: [],
						cutout: !1,
						expectedRef: Object.hasOwn(o.value, n) ? o.value[n] : null
					}
				});
				let n = await mn(r.card, r.name, t, r.outfit);
				i("updated", n), l.value = e[0], y(), d.value = `已导入 ${e.length} 张差分`;
			});
		}
		function T() {
			u.value && confirm(`将「${l.value}」设为本造型默认图？原表情仍保留。`) && C(async () => {
				let e = await mn(r.card, r.name, [], r.outfit, {
					ref: u.value,
					previous: o.value.默认
				});
				i("updated", e), d.value = "已更新默认图";
			});
		}
		function E(e) {
			let t = e ? tn(r.name, r.outfit, l.value) : c, n = r.pack?.library.frames;
			h.value = Yt(n?.[t] ?? n?.[c]), m.value = {
				key: t,
				url: v(u.value),
				baseUrl: v(e ? u.value : s.value)
			};
		}
		function D() {
			C(async () => {
				let e = r.pack, t = m.value.key;
				await gn(e, t, e.library.frames?.[t], Yt(h.value));
				let n = await _n(r.card);
				n && i("updated", n), m.value = void 0, d.value = "作者取景已保存";
			});
		}
		return (t, n) => (U(), q("div", {
			class: "sheet",
			inert: f.value
		}, [
			G("header", null, [G("strong", null, z(e.name) + " · " + z(e.outfit || "原装"), 1), G("button", {
				type: "button",
				onClick: n[0] ||= (e) => b() && i("close")
			}, "返回修图")]),
			G("small", ld, z(d.value), 1),
			m.value ? (U(), q(Z, { key: 0 }, [G("header", null, [
				G("b", null, z(m.value.key === I(c) ? "造型共用取景" : `单独取景 · ${l.value}`), 1),
				G("button", {
					type: "button",
					onClick: n[1] ||= (e) => m.value = void 0
				}, "取消框选"),
				G("button", {
					class: "primary",
					type: "button",
					onClick: D
				}, "保存作者取景")
			]), Mn(fu, {
				url: m.value.url,
				"base-url": m.value.baseUrl,
				author: h.value,
				player: I(g),
				edges: I(_),
				"author-only": ""
			}, null, 8, [
				"url",
				"base-url",
				"author",
				"player",
				"edges"
			])], 64)) : (U(), q(Z, { key: 1 }, [
				G("label", null, [n[4] ||= K("批量导入 · 文件名作为表情，可修改 ", -1), G("input", {
					type: "file",
					multiple: "",
					accept: "image/png,image/webp,image/jpeg",
					onChange: S
				}, null, 32)]),
				p.value.length ? (U(), q("div", ud, [(U(!0), q(Z, null, B(p.value, (e, t) => (U(), q("div", { key: e.url }, [
					G("img", {
						src: e.url,
						alt: "待导入"
					}, null, 8, dd),
					V(G("input", {
						"onUpdate:modelValue": (t) => e.mood = t,
						"aria-label": "表情名"
					}, null, 8, fd), [[
						Bn,
						e.mood,
						void 0,
						{ trim: !0 }
					]]),
					G("button", {
						type: "button",
						onClick: (e) => x(t)
					}, "移除", 8, pd)
				]))), 128))])) : Y("", !0),
				p.value.length ? (U(), q("header", md, [G("button", {
					type: "button",
					onClick: y
				}, "清空候选"), G("button", {
					class: "primary",
					type: "button",
					onClick: w
				}, "确认导入 " + z(p.value.length) + " 张", 1)])) : Y("", !0),
				Object.keys(o.value).length ? (U(), q("p", hd, "选择下方差分，与基准图对齐检查")) : Y("", !0),
				G("div", gd, [(U(!0), q(Z, null, B(o.value, (e, t) => (U(), q("button", {
					key: t,
					type: "button",
					"aria-pressed": l.value === t,
					onClick: (e) => l.value = String(t)
				}, [G("img", {
					src: v(e) || void 0,
					alt: ""
				}, null, 8, vd), K(z(t), 1)], 8, _d))), 128))]),
				u.value ? (U(), q(Z, { key: 3 }, [G("header", null, [
					G("button", {
						type: "button",
						disabled: o.value.默认 === u.value,
						onClick: T
					}, "设为默认", 8, yd),
					G("button", {
						type: "button",
						disabled: !v(s.value) || !v(u.value),
						onClick: n[2] ||= (e) => E(!1)
					}, "造型框选", 8, bd),
					G("button", {
						type: "button",
						disabled: !v(u.value),
						onClick: n[3] ||= (e) => E(!0)
					}, "此差分单独框选", 8, xd)
				]), G("div", Sd, [(U(!0), q(Z, null, B([s.value, u.value], (e, t) => (U(), q("figure", { key: t }, [G("figcaption", null, z(t ? l.value : "基准图"), 1), G("img", {
					src: v(e) || void 0,
					alt: ""
				}, null, 8, Cd)]))), 128))])], 64)) : Y("", !0)
			], 64))
		], 8, cd));
	}
}), [["__scopeId", "data-v-99ac51e3"]]), Td = { class: "canvas-tools" }, Ed = { key: 0 }, Dd = ["aria-pressed"], Od = ["aria-pressed"], kd = { key: 0 }, Ad = ["src"], jd = /*#__PURE__*/ Il(/* @__PURE__ */ Q({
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
		let r = e, i = n, a = L(), o = L(), s = L("grid"), c = L(""), l = L(!1), u = L(!1), d = L(1), f = L(0), p = L(0), m = L(), h = W(() => `translate(${f.value}px,${p.value}px) scale(${d.value})`), g;
		function _() {
			d.value = 1, f.value = p.value = 0, m.value = void 0;
		}
		H(() => r.source, (e, t, n) => {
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
		return t({ surface: a }), (t, n) => (U(), q("section", Td, [e.source ? (U(), q("nav", Ed, [
			G("button", {
				type: "button",
				"aria-label": "缩小",
				onClick: n[0] ||= (e) => v(.8)
			}, "−"),
			G("button", {
				type: "button",
				title: "重置视图",
				onClick: _
			}, z(Math.round(d.value * 100)) + "%", 1),
			G("button", {
				type: "button",
				"aria-label": "放大",
				onClick: n[1] ||= (e) => v(1.25)
			}, "＋"),
			G("button", {
				type: "button",
				"aria-pressed": u.value,
				onClick: n[2] ||= (e) => u.value = !u.value
			}, "平移", 8, Dd),
			G("button", {
				type: "button",
				"aria-pressed": l.value,
				onClick: n[3] ||= (e) => l.value = !l.value
			}, z(l.value ? "返回成品" : "对照原图"), 9, Od),
			V(G("select", {
				"onUpdate:modelValue": n[4] ||= (e) => s.value = e,
				"aria-label": "检查底色"
			}, [...n[7] ||= [
				G("option", { value: "grid" }, "棋盘格", -1),
				G("option", { value: "dark" }, "深底", -1),
				G("option", { value: "light" }, "浅底", -1)
			]], 512), [[Nn, s.value]])
		])) : Y("", !0), G("div", {
			ref_key: "board",
			ref: o,
			tabindex: "0",
			class: R(["board", [s.value, { hand: u.value }]]),
			onWheel: n[5] ||= (t) => e.source && !(t.ctrlKey || t.metaKey) && (t.preventDefault(), v(t.deltaY < 0 ? 1.12 : 1 / 1.12, t)),
			onPointerdown: J(y, ["prevent"]),
			onPointermove: b,
			onPointerup: x,
			onPointercancel: x,
			onLostpointercapture: x,
			onPointerleave: n[6] ||= (e) => m.value = void 0
		}, [
			e.source ? Y("", !0) : (U(), q("span", kd, "选择本地立绘，或读取已有差分")),
			V(G("canvas", {
				ref_key: "surface",
				ref: a,
				style: an({ transform: h.value }),
				"aria-label": "透明遮罩"
			}, null, 4), [[Hn, e.source && !l.value]]),
			l.value ? (U(), q("img", {
				key: 1,
				src: c.value,
				style: an({ transform: h.value }),
				draggable: "false",
				alt: "原始图片"
			}, null, 12, Ad)) : Y("", !0),
			m.value ? (U(), q("i", {
				key: 2,
				style: an(m.value),
				class: R({ restore: e.restore })
			}, null, 6)) : Y("", !0)
		], 34)]));
	}
}), [["__scopeId", "data-v-7984f841"]]), Md = {
	tolerance: 40,
	feather: !0
};
function Nd(e, t, n) {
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
function Pd(e, t, n, r = Md) {
	let [i, a, o] = Nd(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Fd(e, t = Md) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Pd(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/ui/studio/LocalSprites.vue?vue&type=script&setup=true&lang.ts
var Id = { key: 0 }, Ld = ["inert"], Rd = ["aria-expanded"], zd = { class: "fields" }, Bd = { id: "studio-people" }, Vd = ["value"], Hd = { id: "studio-looks" }, Ud = ["value"], Wd = { id: "studio-moods" }, Gd = ["value"], Kd = { class: "import pick" }, qd = ["disabled"], Jd = ["disabled"], Yd = {
	key: 0,
	class: "hint"
}, Xd = {
	key: 1,
	class: "import"
}, Zd = { class: "thumbs" }, Qd = ["aria-pressed", "onClick"], $d = { class: "thumbs" }, ef = ["aria-pressed", "onClick"], tf = {
	key: 2,
	class: "hint"
}, nf = ["onClick"], rf = ["onClick"], af = {
	key: 3,
	class: "hint"
}, of = {
	key: 4,
	class: "thumbs"
}, sf = [
	"aria-pressed",
	"title",
	"onClick"
], cf = ["src"], lf = {
	key: 0,
	class: "preview"
}, uf = { class: "tools" }, df = ["disabled"], ff = ["disabled"], pf = ["disabled"], mf = { class: "cutout" }, hf = {
	key: 0,
	class: "size"
}, gf = ["aria-pressed"], _f = ["aria-pressed"], vf = { class: "size" }, yf = ["disabled"], bf = ["disabled"], xf = { key: 0 }, Sf = { role: "status" }, Cf = ["disabled"], wf = /*#__PURE__*/ Il(/* @__PURE__ */ Q({
	__name: "LocalSprites",
	props: {
		card: {},
		reader: {}
	},
	setup(e, { expose: t }) {
		let n = e, r = L(!1), i = L(!1), a = L(), o = cn(null), s = L(n.card), c = L(""), l = L("默认"), u = Xr(), d = L(""), f = W(() => `${s.value} / ${c.value || "原装"} / ${l.value}`), p = W(() => [.../* @__PURE__ */ new Set([...Object.keys(o.value?.library.characters ?? {}), ...Object.keys(o.value?.library.characterOutfits ?? {})])]), m = W(() => o.value?.library.characterOutfits[s.value]), h = W(() => c.value ? m.value?.[c.value]?.moods : o.value?.library.characters[s.value]), g = W(() => Object.hasOwn(h.value ?? {}, l.value) ? h.value[l.value] : null);
		function _(e) {
			let t = g.value;
			o.value = e, b.value && t !== g.value && (N(), fe?.close(), fe = void 0, b.value = void 0, O.value = "目标差分已更换，请重新读取");
		}
		let v = L(), y = W(() => v.value?.surface), b = cn(), x = document.createElement("canvas"), S = document.createElement("canvas"), C = L(!1), w = L(!1), T = L(!1), E = L(!1), D = L(36), O = L("导入 PNG、WebP 或 JPEG。透明图无需抠除。"), k = L(Md.tolerance), A = cn([]), j = cn([]), M = L("");
		function N() {
			M.value && URL.revokeObjectURL(M.value), M.value = "";
		}
		let ee = W(() => {
			let e = M.value, t = Jr({
				...h.value,
				[l.value]: e
			}), r = Yr(o.value?.library, s.value, c.value, l.value, e, t), i = Kt(n.card, tn(s.value, c.value));
			return {
				url: e,
				baseUrl: r.base !== e && o.value ? u.urlOf(o.value, r.base).url || "" : e,
				author: Yt(r.author),
				player: Qt(n.reader?.frames[i]),
				edges: Gt(n.reader?.edges)
			};
		});
		function P() {
			return !T.value && !A.value.length ? Promise.resolve(b.value) : new Promise((e, t) => y.value.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("PNG 编码失败")), "image/png"));
		}
		function te() {
			if (M.value) return N();
			he(async () => {
				let e = await P();
				pe || (M.value = URL.createObjectURL(e));
			});
		}
		let F = cn([]), ne = W(() => [
			n.card,
			s.value,
			c.value,
			l.value
		]), re = W(() => JSON.stringify(ne.value)), ie = L(""), ae, oe = Promise.resolve();
		function se() {
			N(), w.value = !0;
			let e = ne.value;
			if (!s.value || !l.value || !b.value) {
				ie.value = "请补全人物和表情";
				return;
			}
			let t = re.value;
			ae?.id !== t && (ae = {
				id: t,
				revision: 0,
				expectedRef: g.value
			});
			let n = ae, r = {
				source: b.value,
				cutout: T.value,
				tolerance: k.value,
				strokes: A.value,
				expectedRef: n.expectedRef
			}, i = f.value;
			ie.value = "暂存中…", oe = oe.then(async () => {
				n.revision = await wn(e, n.revision, r), F.value.some((e) => JSON.stringify(e) === t) || (F.value = [...F.value, e]), n === ae && (ie.value = `已暂存 · ${i}`);
			}).catch((e) => {
				ae === n && (ie.value = `未暂存：${e}`);
			});
		}
		function ce(e, t = !1) {
			(t ? !confirm("仅删除本地草稿？图包不会改变。") : !me()) || he(async () => {
				await oe;
				let n = await vn(e);
				if (!n) throw Error("草稿已不存在，请重新打开工坊");
				let r = JSON.stringify(e);
				t ? (await wn(e, n.revision, null), F.value = F.value.filter((e) => JSON.stringify(e) !== r), ae?.id === r && (ae = void 0, ie.value = "已删除暂存，画布仍保留")) : (await ye(n.source, !0, n), [, s.value, c.value, l.value] = e, d.value = f.value, ae = {
					id: r,
					revision: n.revision,
					expectedRef: n.expectedRef
				}, w.value = !0, ie.value = "已恢复草稿");
			});
		}
		function le(e) {
			if (de || C.value) return;
			let t = e ? j : A, n = e ? A : j, r = t.value.at(-1);
			r && (t.value = t.value.slice(0, -1), n.value = [...n.value, r], se(), ve());
		}
		function ue(e) {
			if (M.value || !(e.ctrlKey || e.metaKey) || e.target instanceof HTMLInputElement) return;
			let t = e.key.toLowerCase();
			(t === "z" || t === "y") && (e.preventDefault(), e.stopPropagation(), le(e.shiftKey || t === "y"));
		}
		let de, fe, pe = !1;
		function me() {
			return !C.value && a.value?.canLeave() !== !1 && (!w.value || confirm(`${ie.value}。离开当前画布？只有已暂存的修改可恢复。`));
		}
		t({ canLeave: me }), Dn(() => {
			pe = !0, N(), fe?.close(), u.dispose();
		});
		async function he(e) {
			if (!C.value) {
				C.value = !0;
				try {
					await e();
				} catch (e) {
					O.value = String(e);
				} finally {
					C.value = !1;
				}
			}
		}
		En(() => {
			n.card && he(async () => {
				o.value = await _n(n.card), F.value = await pn(n.card);
			});
		});
		function ge(e, t = 0) {
			let n = S.getContext("2d");
			n.globalCompositeOperation = e.restore ? "source-over" : "destination-out", n.lineCap = n.lineJoin = "round", n.lineWidth = e.radius * 2;
			let r = e.points[t];
			n.beginPath(), n.moveTo(...r), n.lineTo(r[0] + .01, r[1]);
			for (let r = t + 1; r < e.points.length; r++) n.lineTo(...e.points[r]);
			n.stroke();
		}
		function _e() {
			let e = y.value.getContext("2d");
			e.globalCompositeOperation = "copy", e.drawImage(x, 0, 0), e.globalCompositeOperation = "destination-in", e.drawImage(S, 0, 0);
		}
		function ve() {
			if (!fe) return;
			let { width: e, height: t } = fe, n = x.getContext("2d");
			if (n.globalCompositeOperation = "copy", n.drawImage(fe, 0, 0), T.value) {
				let r = n.getImageData(0, 0, e, t);
				Pd(r.data, e, t, {
					tolerance: k.value,
					feather: !0
				}), n.putImageData(r, 0, 0);
			}
			let r = S.getContext("2d");
			r.globalCompositeOperation = "source-over", r.fillRect(0, 0, e, t);
			for (let e of A.value) ge(e);
			_e();
		}
		async function ye(e, t = !1, n) {
			let r = await sd(e);
			if (pe) r.close();
			else {
				N(), ae = void 0, ie.value = "", fe?.close(), fe = r;
				for (let e of [
					x,
					S,
					y.value
				]) e.width = r.width, e.height = r.height;
				j.value = [], A.value = n?.strokes.slice() ?? [], T.value = !!n?.cutout, k.value = n?.tolerance ?? Md.tolerance, b.value = e, ve(), i.value = !1, w.value = !t, O.value = `${r.width} × ${r.height} · ${t ? "已读取源图与遮罩" : "保留原始尺寸"}`;
			}
		}
		function be(e) {
			let t = e.target, n = t.files?.[0];
			t.value = "", n && me() && he(async () => {
				await ye(n), d.value = n.name, se();
			});
		}
		function xe(e) {
			let t = h.value?.[e];
			t && me() && he(async () => {
				let r = fn(t);
				if (!r) throw Error("外部引用请下载后从本地导入");
				let i = o.value?.edits?.[r], a = await bn(n.card, i?.sourceId ?? r);
				if (!a) throw Error("图包缺少源图");
				await ye(a, !0, i), l.value = e, d.value = f.value;
			});
		}
		function Se(e) {
			let t = y.value, n = t.getBoundingClientRect();
			return [(e.clientX - n.left) * t.width / n.width, (e.clientY - n.top) * t.height / n.height];
		}
		function Ce(e) {
			!b.value || C.value || de || e.button !== 0 || (y.value.setPointerCapture(e.pointerId), de = {
				id: e.pointerId,
				stroke: {
					restore: E.value,
					radius: D.value / 2,
					points: [Se(e)]
				}
			}, ge(de.stroke), _e());
		}
		function we(e) {
			if (de?.id !== e.pointerId) return;
			let { stroke: t } = de;
			t.points.push(Se(e)), ge(t, t.points.length - 2), _e();
		}
		function Te(e) {
			de?.id === e.pointerId && (e.type === "pointerup" && (j.value = [], A.value = [...A.value, de.stroke], se()), de = void 0, e.type !== "pointerup" && ve());
		}
		function Ee() {
			b.value && !de && s.value && l.value && (!g.value || confirm(`替换「${s.value} / ${c.value || "原装"} / ${l.value}」的显示图？`)) && he(async () => {
				let e = b.value;
				await oe;
				let t = ae?.id === re.value ? ae : void 0;
				if (F.value.some((e) => JSON.stringify(e) === re.value) && !t?.revision) throw Error("同一目标已有未读取草稿，请先恢复、删除或换名另存");
				let r = await P();
				o.value = await mn(n.card, s.value, [{
					mood: l.value,
					blob: r,
					draftRevision: t?.revision,
					edit: {
						source: e,
						strokes: A.value,
						cutout: T.value,
						tolerance: k.value,
						expectedRef: t ? t.expectedRef : g.value
					}
				}], c.value), t?.revision && (F.value = F.value.filter((e) => JSON.stringify(e) !== t.id)), ae = void 0, ie.value = "", d.value = f.value, w.value = !1, O.value = "已写入本地图包 · 可在设置 → 立绘取景校准";
			});
		}
		return (t, n) => e.card ? (U(), q("section", {
			key: 1,
			class: "studio-local",
			inert: C.value,
			onKeydown: ue,
			tabindex: "-1"
		}, [
			r.value ? (U(), X(wd, {
				key: 0,
				ref_key: "sheet",
				ref: a,
				card: e.card,
				pack: o.value,
				name: s.value,
				outfit: c.value,
				reader: e.reader,
				onUpdated: _,
				onClose: n[0] ||= (e) => r.value = !1
			}, null, 8, [
				"card",
				"pack",
				"name",
				"outfit",
				"reader"
			])) : Y("", !0),
			b.value && !r.value ? (U(), q("button", {
				key: 1,
				type: "button",
				class: "drawer",
				"aria-expanded": i.value,
				onClick: n[1] ||= (e) => i.value = !i.value
			}, z(i.value ? "返回画布" : "素材与草稿") + " · " + z(f.value), 9, Rd)) : Y("", !0),
			V(G("div", { class: R(["workbench", {
				loaded: !!b.value,
				browsing: i.value
			}]) }, [
				G("div", zd, [
					n[21] ||= G("strong", { class: "hint" }, "保存目标", -1),
					n[22] ||= G("small", { class: "hint" }, "改名另存，不切换画布", -1),
					G("label", null, [n[17] ||= K("人物", -1), V(G("input", {
						"onUpdate:modelValue": n[2] ||= (e) => s.value = e,
						list: "studio-people",
						placeholder: "角色名"
					}, null, 512), [[
						Bn,
						s.value,
						void 0,
						{ trim: !0 }
					]])]),
					G("datalist", Bd, [(U(!0), q(Z, null, B(p.value, (e) => (U(), q("option", {
						key: e,
						value: e
					}, null, 8, Vd))), 128))]),
					G("label", null, [n[18] ||= K("造型", -1), V(G("input", {
						"onUpdate:modelValue": n[3] ||= (e) => c.value = e,
						list: "studio-looks",
						placeholder: "留空为原装"
					}, null, 512), [[
						Bn,
						c.value,
						void 0,
						{ trim: !0 }
					]])]),
					G("datalist", Hd, [(U(!0), q(Z, null, B(m.value, (e, t) => (U(), q("option", {
						key: t,
						value: t
					}, null, 8, Ud))), 128))]),
					G("label", null, [n[19] ||= K("表情", -1), V(G("input", {
						"onUpdate:modelValue": n[4] ||= (e) => l.value = e,
						list: "studio-moods"
					}, null, 512), [[
						Bn,
						l.value,
						void 0,
						{ trim: !0 }
					]])]),
					G("datalist", Wd, [(U(!0), q(Z, null, B(h.value, (e, t) => (U(), q("option", {
						key: t,
						value: t
					}, null, 8, Gd))), 128))]),
					G("label", Kd, [K(z(b.value ? "更换图片" : "＋ 导入图片"), 1), G("input", {
						type: "file",
						accept: "image/png,image/webp,image/jpeg",
						onChange: be
					}, null, 32)]),
					G("button", {
						type: "button",
						disabled: !g.value,
						onClick: n[5] ||= (e) => xe(l.value)
					}, "读取此差分", 8, qd),
					G("button", {
						type: "button",
						class: "import",
						disabled: !s.value || w.value,
						onClick: n[6] ||= (e) => r.value = !0
					}, "批量导入与造型整理", 8, Jd),
					w.value ? (U(), q("small", Yd, "整理前请保存或重新打开工坊以保留草稿。")) : Y("", !0),
					p.value.length ? (U(), q("details", Xd, [
						n[20] ||= G("summary", null, "人物与造型", -1),
						G("div", Zd, [(U(!0), q(Z, null, B(p.value, (e) => (U(), q("button", {
							key: e,
							type: "button",
							"aria-pressed": e === s.value,
							onClick: (t) => {
								s.value = e, c.value = "";
							}
						}, z(e), 9, Qd))), 128))]),
						G("div", $d, [(U(!0), q(Z, null, B(["", ...Object.keys(m.value ?? {})], (e) => (U(), q("button", {
							key: e,
							type: "button",
							"aria-pressed": e === c.value,
							onClick: (t) => c.value = e
						}, z(e || "原装"), 9, ef))), 128))])
					])) : Y("", !0),
					F.value.length ? (U(), q("strong", tf, "本地草稿 · " + z(F.value.length), 1)) : Y("", !0),
					(U(!0), q(Z, null, B(F.value, (e) => (U(), q("div", {
						key: JSON.stringify(e),
						class: "draft"
					}, [
						G("small", null, z(e[1]) + " / " + z(e[2] || "原装") + " / " + z(e[3]), 1),
						G("button", {
							type: "button",
							onClick: (t) => ce(e)
						}, "恢复草稿", 8, nf),
						G("button", {
							type: "button",
							onClick: (t) => ce(e, !0)
						}, "删除草稿", 8, rf)
					]))), 128)),
					h.value ? (U(), q("strong", af, "已保存的差分")) : Y("", !0),
					o.value && h.value ? (U(), q("div", of, [(U(!0), q(Z, null, B(h.value, (e, t) => (U(), q("button", {
						key: t,
						type: "button",
						"aria-pressed": t === l.value,
						title: `读取 ${t}`,
						onClick: (e) => xe(String(t))
					}, [I(fn)(e) ? (U(), q("img", {
						key: 0,
						src: I(u).urlOf(o.value, e).url || void 0,
						alt: "",
						loading: "lazy"
					}, null, 8, cf)) : Y("", !0), K(" " + z(t), 1)], 8, sf))), 128))])) : Y("", !0)
				]),
				M.value ? (U(), q("section", lf, [Mn(Ll, sn(Pn(ee.value)), null, 16)])) : Y("", !0),
				V(Mn(jd, {
					ref_key: "board",
					ref: v,
					source: b.value,
					diameter: D.value,
					restore: E.value,
					onBegin: Ce,
					onMove: we,
					onFinish: Te
				}, null, 8, [
					"source",
					"diameter",
					"restore"
				]), [[Hn, !M.value]]),
				G("div", uf, [
					G("button", {
						type: "button",
						disabled: !b.value,
						onClick: te
					}, z(M.value ? "返回修图" : "演出取景预览"), 9, df),
					G("button", {
						type: "button",
						disabled: !b.value || !s.value || !l.value,
						onClick: se
					}, "暂存到当前目标", 8, ff),
					M.value ? Y("", !0) : (U(), q("fieldset", {
						key: 0,
						disabled: !b.value
					}, [
						n[24] ||= G("legend", null, "修整背景", -1),
						G("label", mf, [V(G("input", {
							"onUpdate:modelValue": n[7] ||= (e) => T.value = e,
							type: "checkbox",
							onChange: n[8] ||= (e) => {
								se(), ve();
							}
						}, null, 544), [[In, T.value]]), n[23] ||= K(" 抠除纯色背景", -1)]),
						T.value ? (U(), q("label", hf, [K("容差 " + z(k.value), 1), V(G("input", {
							"onUpdate:modelValue": n[9] ||= (e) => k.value = e,
							type: "range",
							min: "0",
							max: "160",
							onChange: n[10] ||= (e) => {
								se(), ve();
							}
						}, null, 544), [[
							Bn,
							k.value,
							void 0,
							{ number: !0 }
						]])])) : Y("", !0),
						G("button", {
							type: "button",
							"aria-pressed": !E.value,
							onClick: n[11] ||= (e) => E.value = !1
						}, "擦除", 8, gf),
						G("button", {
							type: "button",
							"aria-pressed": E.value,
							onClick: n[12] ||= (e) => E.value = !0,
							"aria-label": "恢复笔刷区域"
						}, "恢复", 8, _f),
						G("label", vf, [K("笔径 " + z(D.value) + " px", 1), V(G("input", {
							"onUpdate:modelValue": n[13] ||= (e) => D.value = e,
							type: "range",
							min: "2",
							max: "240"
						}, null, 512), [[
							Bn,
							D.value,
							void 0,
							{ number: !0 }
						]])]),
						G("button", {
							type: "button",
							disabled: !A.value.length,
							onClick: n[14] ||= (e) => le(!1)
						}, "撤销一笔", 8, yf),
						G("button", {
							type: "button",
							disabled: !j.value.length,
							onClick: n[15] ||= (e) => le(!0)
						}, "重做一笔", 8, bf),
						G("button", {
							type: "button",
							onClick: n[16] ||= (e) => {
								j.value = [], A.value = [], T.value = !1, se(), ve();
							}
						}, "还原源图")
					], 8, pf))
				])
			], 2), [[Hn, !r.value]]),
			V(G("footer", null, [G("div", null, [ie.value || b.value ? (U(), q("small", xf, z(ie.value || d.value), 1)) : Y("", !0), G("span", Sf, z(w.value ? "未写入图包 · " : "") + z(O.value), 1)]), G("button", {
				class: "primary",
				type: "button",
				disabled: !b.value || !s.value || !l.value,
				onClick: Ee
			}, "保存到图包", 8, Cf)], 512), [[Hn, !r.value]])
		], 40, Ld)) : (U(), q("p", Id, "请先打开角色聊天，指定图包归属。"));
	}
}), [["__scopeId", "data-v-bdc504a9"]]);
// src/studio/runner.ts
function Tf(e) {
	return JSON.stringify([
		e.name,
		e.outfit,
		e.width,
		e.height,
		e.seed,
		e.appearance.trim(),
		e.clothing,
		e.negativePrompt.trim()
	]);
}
async function Ef(e, t, n, r, i, o, s) {
	let c = M(t, n), l = await ir(e, {
		prompt: c,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: a(t.seed, r),
		baseImage: s ? {
			blob: s.blob,
			strength: s.strength,
			noise: 0
		} : void 0,
		signal: o
	});
	return {
		blob: i ? await Fd(l.blob, i) : l.blob,
		raw: l.blob,
		seed: l.seed,
		prompt: c,
		channel: l.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var Df = ["onKeydown"], Of = { class: "stgal-studio-head" }, kf = ["title"], Af = { "aria-label": "立绘来源" }, jf = [
	"aria-pressed",
	"disabled",
	"onClick"
], Mf = { class: "generator" }, Nf = { class: "stgal-studio-form" }, Pf = ["inert"], Ff = { class: "stgal-studio-row" }, If = ["value"], Lf = ["value"], Rf = { class: "stgal-studio-row" }, zf = { class: "stgal-studio-row" }, Bf = { class: "stgal-studio-row stgal-studio-row-top" }, Vf = { class: "stgal-studio-row" }, Hf = { class: "stgal-studio-row" }, Uf = ["disabled"], Wf = { class: "stgal-studio-row" }, Gf = ["disabled"], Kf = { class: "stgal-studio-moods" }, qf = ["value"], Jf = {
	key: 0,
	class: "base-options"
}, Yf = [
	"aria-pressed",
	"disabled",
	"onClick"
], Xf = ["src"], Zf = { class: "stgal-studio-actions" }, Qf = ["disabled"], $f = ["disabled"], ep = ["disabled"], tp = ["disabled"], np = { key: 1 }, rp = { "data-stgal-studio-mode": "" }, ip = {
	key: 2,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, ap = { class: "results" }, op = { class: "review" }, sp = ["aria-pressed", "onClick"], cp = { class: "stgal-studio-grid" }, lp = { key: 0 }, up = ["data-stgal-studio-cell", "data-stgal-studio-state"], dp = { class: "stgal-studio-thumb" }, fp = ["src", "alt"], pp = { key: 1 }, mp = {
	key: 2,
	class: "stgal-studio-error"
}, hp = { key: 3 }, gp = { class: "stgal-studio-cell-bar" }, _p = { key: 0 }, vp = ["onUpdate:modelValue"], yp = ["disabled", "onClick"], bp = ["disabled", "onClick"], xp = "平和", Sp = /*#__PURE__*/ Il(/* @__PURE__ */ Q({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Kr(n.host)[0] ?? "", a = {
			local: "本地素材",
			generate: "生成差分",
			export: "图包导出"
		}, o = L("local"), s = L(), c = n.settings.studio, l = (e) => tn(e.name, e.outfit ?? ""), u = L(c.dna[0] ? l(c.dna[0]) : ""), d = on(structuredClone(c.dna[0] ?? le(""))), f = L([...c.moods]), p = on(/* @__PURE__ */ new Map()), m = L(!1), h = L(""), g = L(null), _ = L(""), v = null, y = (e) => {
			let t = p.get(e);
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
			}, p.set(e, t)), t;
		}, b = L("all"), x = L([]), S = L(""), w = W(() => Bt(d)), T = W(() => !!w.value && !!S.value && S.value === p.get(xp)?.url && !!P(w.value)), E = W(() => [...p].filter(([e, t]) => T.value && f.value.includes(e) && t.state === "done" && t.keep && t.blob)), D = W(() => !m.value && !!d.name.trim() && !!d.appearance.trim()), O = W(() => f.value.filter((e) => {
			let t = p.get(e);
			return b.value === "all" || t?.state === "done" && (b.value === "done" || t.keep);
		}));
		function k() {
			let e = Bt(d);
			if (!e) return;
			let t = c.dna.findIndex((t) => l(t) === l(e));
			t >= 0 ? c.dna.splice(t, 1, e) : c.dna.push(e), u.value = l(e), c.moods = [...f.value], bt(n.host);
		}
		function A() {
			for (let [e, t] of p) e !== xp && t.url && URL.revokeObjectURL(t.url);
			p.clear(), x.value.forEach((e) => URL.revokeObjectURL(e.url)), b.value = "all", x.value = [], S.value = "";
		}
		function j(e) {
			if (x.value.length && !confirm("切换造型会清空未保存的生成候选，继续？")) return;
			let t = c.dna.find((t) => l(t) === e);
			Object.assign(d, structuredClone(t ?? le(""))), u.value = t ? l(t) : "", A();
		}
		function M() {
			d.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function N() {
			let e = await lr(n.settings);
			g.value = e ? e.img2img : null, _.value = e?.label ?? "";
		}
		let ee = W(() => g.value === null ? "没有可用的出图通道" : g.value ? `图生图差分（${_.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${_.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function P(e) {
			let t = p.get(xp);
			return t?.state === "done" && t.raw && t.key === Tf(e) ? t.raw : null;
		}
		function te(e) {
			if (w.value && e.key === Tf(w.value) && !m.value && (![...p].some(([e, t]) => e !== xp && t.blob) || confirm("更换基准会清除尚未写入的旧差分，继续？"))) {
				for (let [e, t] of p) e !== xp && t.url && URL.revokeObjectURL(t.url);
				p.clear(), p.set(xp, { ...e }), S.value = e.url, h.value = `已确认基准 · 种子 ${e.seed}`;
			}
		}
		async function F(e, t) {
			let r = y(e), i = { ...r };
			r.state = "running", r.error = "";
			try {
				let a = Bt(d);
				if (!a) throw Error("请先填写角色名");
				let o = c.cutout ? {
					tolerance: c.tolerance,
					feather: !0
				} : null, s = e !== xp && g.value ? P(a) : null;
				if (e !== xp && g.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: c.strength
				} : void 0, u = e === xp ? a : {
					...a,
					seed: y(xp).seed
				}, f = await Ef(n.settings, u, e, t, o, v?.signal, l);
				if (v?.signal.aborted) throw Error("已停止");
				e !== xp && r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(f.blob),
					blob: f.blob,
					raw: f.raw,
					key: Tf(a),
					seed: f.seed,
					tolerance: o?.tolerance,
					attempt: t
				}), e === xp && (x.value.push({ ...r }), Object.assign(r, i));
			} catch (e) {
				i.blob ? Object.assign(r, i) : r.state = "error", h.value = r.error = e?.message ?? String(e);
			}
		}
		async function ne(e, t) {
			if (D.value && e.length) {
				k(), m.value = !0, h.value = "", v = new AbortController();
				try {
					await N();
					for (let n of e) if (v.signal.aborted || (await F(n, t(n)), n === xp && g.value && y(n).state !== "done")) break;
				} catch (e) {
					h.value = String(e);
				} finally {
					m.value = !1, v = null;
				}
			}
		}
		let re = () => ne([xp], () => x.value.filter((e) => w.value && e.key === Tf(w.value)).length);
		function ie() {
			if (!T.value) return;
			let e = f.value.filter((e) => e !== xp && y(e).state !== "done");
			if (!e.length) h.value = "没有待生成差分，可单独重画";
			else if (confirm(`将请求生成 ${e.length} 张差分，可能消耗额度。继续？`)) return ne(e, () => 0);
		}
		function ae(e) {
			if (e === xp) return re();
			if (T.value) return ne([e], () => y(e).attempt + 1);
		}
		async function oe(e) {
			let { name: t, outfit: n = "" } = w.value, r = (await _n(i))?.library, a = n ? r?.characterOutfits[t]?.[n]?.moods : r?.characters[t];
			return e.map(([e, t]) => ({
				mood: e,
				blob: t.blob,
				edit: {
					source: t.raw,
					strokes: [],
					cutout: t.tolerance !== void 0,
					tolerance: t.tolerance,
					expectedRef: a?.[e] ?? null
				}
			}));
		}
		async function se(e) {
			if (T.value && i && !m.value) {
				m.value = !0;
				try {
					let t = y(e), [n] = await oe([[e, t]]);
					await wn([
						i,
						w.value.name,
						w.value.outfit ?? "",
						e
					], 0, n.edit), t.keep = !1, o.value = "local";
				} catch (e) {
					h.value = String(e);
				} finally {
					m.value = !1;
				}
			}
		}
		let ce = () => v?.abort();
		async function ue() {
			if (!m.value && i && E.value.length) {
				k(), m.value = !0;
				try {
					let e = await oe(E.value), t = e.filter((e) => e.edit.expectedRef).map((e) => e.mood);
					if (t.length && !confirm(`确认覆盖已有表情：${t.join("、")}？`)) return;
					await mn(i, w.value.name, e, w.value.outfit), h.value = `已写入「${i}」图包：${d.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					h.value = `写入失败：${e?.message ?? e}`;
				} finally {
					m.value = !1;
				}
			}
		}
		function de(e) {
			!m.value && o.value !== e && s.value?.canLeave() !== !1 && (o.value = e);
		}
		function fe() {
			m.value || s.value?.canLeave() === !1 || (!x.value.length || confirm("关闭将清除本次生成候选。已写入图包和已暂存的素材会保留。继续？")) && r("close");
		}
		return H(f, () => {
			c.moods = [...f.value], bt(n.host);
		}), H(o, (e) => {
			e === "generate" && N().catch((e) => {
				h.value = String(e);
			});
		}), Dn(() => {
			v?.abort(), A();
		}), (t, n) => (U(), q("div", {
			class: "stgal-studio",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "立绘工坊",
			"data-stgal-studio": "",
			onKeydown: Fn(J(fe, ["stop"]), ["esc"])
		}, [
			G("header", Of, [
				n[16] ||= G("b", null, "立绘工坊", -1),
				G("span", {
					class: "stgal-studio-card",
					title: I(i)
				}, z(I(i) || "未打开角色聊天"), 9, kf),
				G("nav", Af, [(U(), q(Z, null, B(a, (e, t) => G("button", {
					key: t,
					type: "button",
					"aria-pressed": o.value === t,
					disabled: m.value,
					onClick: (e) => de(t)
				}, z(e), 9, jf)), 64))]),
				G("button", {
					type: "button",
					class: "stgal-studio-close",
					"aria-label": "关闭工坊",
					title: "关闭工坊",
					onClick: fe
				}, "✕")
			]),
			o.value === "export" ? (U(), X(od, {
				key: 0,
				card: I(i)
			}, null, 8, ["card"])) : Y("", !0),
			o.value === "local" ? (U(), X(wf, {
				key: 1,
				ref_key: "workspace",
				ref: s,
				card: I(i),
				reader: e.settings.reader
			}, null, 8, ["card", "reader"])) : Y("", !0),
			V(G("div", Mf, [G("section", Nf, [
				n[31] ||= G("strong", null, "角色与服装", -1),
				G("div", {
					inert: m.value,
					class: "dna-fields"
				}, [
					G("div", Ff, [n[18] ||= G("label", null, "已存角色", -1), G("select", {
						value: u.value,
						"data-stgal-studio-field": "pick",
						onChange: n[0] ||= (e) => j(e.target.value)
					}, [n[17] ||= G("option", { value: "" }, "（新角色）", -1), (U(!0), q(Z, null, B(I(c).dna, (e) => (U(), q("option", {
						key: l(e),
						value: l(e)
					}, z(e.name) + " · " + z(e.outfit || "原装"), 9, Lf))), 128))], 40, If)]),
					G("div", Rf, [n[19] ||= G("label", null, "角色名", -1), V(G("input", {
						"onUpdate:modelValue": n[1] ||= (e) => d.name = e,
						type: "text",
						placeholder: "与 [igs-char:名|…] 中一致",
						"data-stgal-studio-field": "name"
					}, null, 512), [[Bn, d.name]])]),
					G("div", zf, [
						n[20] ||= G("label", null, "造型名", -1),
						V(G("input", {
							"onUpdate:modelValue": n[2] ||= (e) => d.outfit = e,
							type: "text",
							placeholder: "留空为原装",
							"data-stgal-studio-field": "outfit"
						}, null, 512), [[
							Bn,
							d.outfit,
							void 0,
							{ trim: !0 }
						]]),
						n[21] ||= G("label", null, "服装标签", -1),
						V(G("input", {
							"onUpdate:modelValue": n[3] ||= (e) => d.clothing = e,
							type: "text",
							placeholder: "school uniform, blue skirt",
							"data-stgal-studio-field": "clothing"
						}, null, 512), [[Bn, d.clothing]])
					]),
					G("div", Bf, [n[22] ||= G("label", null, "外观标签", -1), V(G("textarea", {
						"onUpdate:modelValue": n[4] ||= (e) => d.appearance = e,
						rows: "3",
						placeholder: "1girl, silver hair, long hair, blue eyes, …",
						"data-stgal-studio-field": "appearance"
					}, null, 512), [[Bn, d.appearance]])]),
					G("details", null, [
						n[30] ||= G("summary", null, "尺寸、种子与抠图参数", -1),
						G("div", Vf, [n[23] ||= G("label", null, "负面词", -1), V(G("input", {
							"onUpdate:modelValue": n[5] ||= (e) => d.negativePrompt = e,
							type: "text",
							"data-stgal-studio-field": "negative"
						}, null, 512), [[Bn, d.negativePrompt]])]),
						G("div", Hf, [
							n[24] ||= G("label", null, "尺寸", -1),
							V(G("input", {
								"onUpdate:modelValue": n[6] ||= (e) => d.width = e,
								type: "number",
								step: "64",
								min: "256",
								max: "2048",
								"data-stgal-studio-field": "width"
							}, null, 512), [[
								Bn,
								d.width,
								void 0,
								{ number: !0 }
							]]),
							n[25] ||= G("span", null, "×", -1),
							V(G("input", {
								"onUpdate:modelValue": n[7] ||= (e) => d.height = e,
								type: "number",
								step: "64",
								min: "256",
								max: "2048",
								"data-stgal-studio-field": "height"
							}, null, 512), [[
								Bn,
								d.height,
								void 0,
								{ number: !0 }
							]]),
							n[26] ||= G("label", null, "种子", -1),
							V(G("input", {
								"onUpdate:modelValue": n[8] ||= (e) => d.seed = e,
								type: "number",
								class: "stgal-studio-seed",
								"data-stgal-studio-field": "seed"
							}, null, 512), [[
								Bn,
								d.seed,
								void 0,
								{ number: !0 }
							]]),
							G("button", {
								type: "button",
								title: "换一个种子",
								disabled: m.value,
								onClick: M
							}, "🎲", 8, Uf)
						]),
						G("div", Wf, [
							G("label", null, [V(G("input", {
								"onUpdate:modelValue": n[9] ||= (e) => I(c).cutout = e,
								type: "checkbox",
								onChange: n[10] ||= (t) => I(bt)(e.host)
							}, null, 544), [[In, I(c).cutout]]), n[27] ||= K(" 抠除纯色背景", -1)]),
							n[28] ||= G("label", null, "容差", -1),
							V(G("input", {
								"onUpdate:modelValue": n[11] ||= (e) => I(c).tolerance = e,
								type: "number",
								min: "0",
								max: "160",
								onChange: n[12] ||= (t) => I(bt)(e.host)
							}, null, 544), [[
								Bn,
								I(c).tolerance,
								void 0,
								{ number: !0 }
							]]),
							n[29] ||= G("label", null, "差分强度", -1),
							V(G("input", {
								"onUpdate:modelValue": n[13] ||= (e) => I(c).strength = e,
								type: "number",
								min: "0.1",
								max: "0.9",
								step: "0.05",
								title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
								disabled: g.value === !1,
								"data-stgal-studio-field": "strength",
								onChange: n[14] ||= (t) => I(bt)(e.host)
							}, null, 40, Gf), [[
								Bn,
								I(c).strength,
								void 0,
								{ number: !0 }
							]])
						])
					]),
					G("details", null, [G("summary", null, "选择表情 · 已选 " + z(f.value.length) + " 项", 1), G("div", Kf, [(U(!0), q(Z, null, B(I(C), (e) => (U(), q("label", { key: e }, [V(G("input", {
						"onUpdate:modelValue": n[15] ||= (e) => f.value = e,
						type: "checkbox",
						value: e
					}, null, 8, qf), [[In, f.value]]), K(" " + z(e), 1)]))), 128))])])
				], 8, Pf),
				x.value.length ? (U(), q("div", Jf, [(U(!0), q(Z, null, B(x.value, (e) => (U(), q("button", {
					key: e.url,
					type: "button",
					"aria-pressed": T.value && S.value === e.url,
					disabled: m.value || !w.value || e.key !== I(Tf)(w.value) || T.value && S.value === e.url,
					onClick: (t) => te(e)
				}, [G("img", {
					src: e.url,
					alt: "基准候选"
				}, null, 8, Xf), K(z(T.value && S.value === e.url ? "已选" : "确认基准") + " · " + z(e.seed), 1)], 8, Yf))), 128))])) : Y("", !0),
				G("div", Zf, [
					G("button", {
						type: "button",
						disabled: m.value || !w.value,
						onClick: k
					}, "保存造型", 8, Qf),
					G("button", {
						type: "button",
						disabled: !D.value,
						"data-stgal-studio-action": "base",
						onClick: re
					}, "试画底图（平和）", 8, $f),
					G("button", {
						type: "button",
						disabled: !D.value || !T.value,
						"data-stgal-studio-action": "all",
						onClick: ie
					}, "批量生成所选表情", 8, ep),
					m.value ? (U(), q("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ce
					}, "停止")) : Y("", !0),
					G("button", {
						type: "button",
						disabled: m.value || !I(i) || !E.value.length,
						class: "primary",
						"data-stgal-studio-action": "commit",
						onClick: ue
					}, " 写入图包（" + z(E.value.length) + "） ", 9, tp)
				]),
				T.value ? Y("", !0) : (U(), q("small", np, "先试画一张或多张底图，再点击候选确认基准。每次试画均会调用出图通道。")),
				G("small", rp, z(ee.value), 1),
				h.value ? (U(), q("div", ip, z(h.value), 1)) : Y("", !0)
			]), G("section", ap, [G("div", op, [n[32] ||= G("strong", null, "差分审阅", -1), (U(), q(Z, null, B({
				all: "全部",
				done: "已生成",
				kept: "保留"
			}, (e, t) => G("button", {
				key: t,
				type: "button",
				"aria-pressed": b.value === t,
				onClick: (e) => b.value = t
			}, z(e), 9, sp)), 64))]), G("div", cp, [O.value.length ? Y("", !0) : (U(), q("small", lp, "暂无匹配的差分")), (U(!0), q(Z, null, B(O.value, (e) => (U(), q("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": y(e).state
			}, [G("div", dp, [y(e).url ? (U(), q("img", {
				key: 0,
				src: y(e).url,
				alt: e
			}, null, 8, fp)) : y(e).state === "running" ? (U(), q("span", pp, "出图中…")) : y(e).state === "error" ? (U(), q("span", mp, z(y(e).error), 1)) : (U(), q("span", hp, "未生成"))]), G("div", gp, [
				G("b", null, z(e), 1),
				y(e).state === "done" ? (U(), q("label", _p, [V(G("input", {
					"onUpdate:modelValue": (t) => y(e).keep = t,
					type: "checkbox"
				}, null, 8, vp), [[In, y(e).keep]]), n[33] ||= K(" 保留", -1)])) : Y("", !0),
				T.value && y(e).blob ? (U(), q("button", {
					key: 1,
					type: "button",
					disabled: m.value || !I(i),
					onClick: (t) => se(e)
				}, "转草稿修边", 8, yp)) : Y("", !0),
				G("button", {
					type: "button",
					disabled: !D.value || e !== xp && !T.value,
					title: "换种子重画这一张",
					onClick: (t) => ae(e)
				}, "重画", 8, bp)
			])], 8, up))), 128))])])], 512), [[Hn, o.value === "generate"]])
		], 40, Df));
	}
}), [["__scopeId", "data-v-3e253b1f"]]), Cp = "data-stgal-select-native", wp = "(max-width: 640px)", Tp = 0, Ep = /* @__PURE__ */ new WeakMap(), Dp = /* @__PURE__ */ new WeakSet();
function Op(e, t, n, r) {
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
var kp = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function Ap(e) {
	if (Ep.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${kp}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, Pp?.entry.select === e && Pp.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	Ep.set(e, o), e.setAttribute(Cp, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), Op(e, HTMLSelectElement.prototype, "value", a), Op(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) Dp.has(t) || (Dp.add(t), Op(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => Pp?.entry === o ? Rp() : Ip(o)), n.addEventListener("keydown", (e) => Hp(e, o)), a();
}
function jp(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function Mp(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function Np(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!Mp(e)) {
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
var Pp = null;
function Fp(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function Ip(e) {
	Rp();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(wp).matches, i = `stgal-select-${++Tp}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(Np(n))) a.style.setProperty(e, t);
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
	Pp = l, l.render();
	let u = jp(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), Lp(a, n, r), Bp(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && zp(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && Rp();
	}, f = (e) => {
		a.contains(e.target) || Rp();
	}, p = () => Rp();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => Rp()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function Lp(e, t, n) {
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
function Rp() {
	let e = Pp;
	Pp = null, e?.cleanup();
}
function zp(e, t) {
	let { select: n, button: r } = e;
	Rp(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function Bp(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Vp(e, t) {
	e.active = t, e.render(), Bp(e.list);
}
function Hp(e, t) {
	if (e.key === "Tab") {
		Rp();
		return;
	}
	let n = Pp?.entry === t ? Pp : null, r = Fp(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), Ip(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Vp(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Vp(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Vp(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Vp(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), zp(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), Rp();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Vp(n, o);
	}
}
var Up = /* @__PURE__ */ new WeakSet();
function Wp(e) {
	if (Up.has(e)) return;
	Up.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	Op(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function Gp(e) {
	e instanceof HTMLSelectElement ? Ap(e) : e instanceof HTMLInputElement && e.type === "range" && Wp(e), e.querySelectorAll?.("select").forEach((e) => Ap(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => Wp(e));
}
function Kp(e) {
	Gp(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && Gp(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || Ep.get(e)?.button.remove();
		});
		Pp && !Pp.entry.select.isConnected && Rp();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), Pp && e.contains(Pp.entry.button) && Rp();
	};
}
// src/ui/studio-root.ts
var qp = "stgal-studio-root", Jp = null, Yp = null;
function Xp(e, t) {
	if (Jp) return;
	let n = document.createElement("div");
	n.id = qp, n.className = "stgal-studio-overlay", _r().appendChild(n), Jp = Vn(Sp, {
		host: e,
		settings: t,
		onClose: Zp
	}), Jp.mount(n), Yp = Kp(n);
}
function Zp() {
	Yp?.(), Yp = null, Jp?.unmount(), Jp = null, document.getElementById(qp)?.remove();
}
// src/ui/settings/sections.ts
function Qp(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function $p(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function em(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function tm(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${Qp(t)}</option>`).join("")}</select>`;
}
var nm = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function rm(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${tm("data-stgal", "layout", nm, e)}
        </div>
    `;
}
function im(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function am(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = Re.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${tm("data-stgal-reader", "window", p, t.window)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoHome" ${t.autoHome ? "checked" : ""}><span>首次从开场进入时显示游戏主页</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <details><summary>纵向阅读 · 翻页、头像与底纱</summary>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${tm("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${tm("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${tm("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${tm("data-stgal-reader", "avatarStyle", sm("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${tm("data-stgal-reader", "edge", sm("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${tm("data-stgal-reader", "userSide", sm("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${tm("data-stgal-reader", "moodSize", sm("moodSize"), t.moodSize)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向情绪符号</span>
            ${tm("data-stgal-reader", "emotion", sm("emotion"), t.emotion)}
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
var om = {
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
function sm(e) {
	let t = om[e];
	return Lt[e].map((e) => [e, t[e]]);
}
var cm = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function lm(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : cm.has(r) ? Number(e.value) : e.value;
			n.reader = lt({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, bt(t), Ka.value++;
		});
	});
}
var um = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, dm = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, fm = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function pm(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? Qp(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function mm(e) {
	let n = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${tm("data-stgal-tb", "plate", t.map((e) => [e, um[e]]), n.plate)}
        </div>
        ${pm("toolbarColor", "工具栏颜色", n.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${tm("data-stgal-tb", "split", We.map((e) => [e, dm[e]]), n.split)}
        </div>
        <div data-stgal-tb-dialog ${n.split === "top" ? "hidden" : ""}>
            ${pm("dialogBarColor", "对话框下按钮颜色", n.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${tm("data-stgal-tb", "dialogBarAlign", Me.map((e) => [e, fm[e]]), n.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function hm(e, t, n) {
	let r = (e) => {
		n.toolbar = Ie({
			...n.toolbar,
			...e
		}), bt(t), Ua.value++, i();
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
			let t = xt();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = mm(n);
		}
	});
}
function gm(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function _m(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), bt(t), oi(t, n);
	});
}
function vm() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊支持本地导入、修整透明背景和生成差分。</small>\n        <hr>\n        <b>默认背景</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"default-bg\"></button>\n        </div>\n        <small data-stgal=\"default-bg-hint\"></small>\n    ";
}
function ym(e, t) {
	e.querySelector("[data-stgal=\"default-bg\"]").textContent = t ? "移除默认背景" : "加入默认背景", e.querySelector("[data-stgal=\"default-bg-hint\"]").textContent = t ? `已加入内置的 ${Br.length} 个场景（现代 ${Br.filter((e) => !e.ancient).length}、古风 ${Br.filter((e) => e.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。` : "内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。";
}
async function bm(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = un(t);
	return await Sn(n), n.characterName;
}
function xm(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await hn();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Qp(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${$p(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Qp(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${Qp(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Xp(t, n)), ym(e, n.defaultBackgrounds), r("default-bg").addEventListener("click", () => {
		n.defaultBackgrounds = !n.defaultBackgrounds, bt(t), Wa.value++, ym(e, n.defaultBackgrounds), oi(t, n), em("success", n.defaultBackgrounds ? "已加入默认背景。" : "已移除默认背景。");
	});
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				em("success", `已导入角色卡「${await bm(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				em("error", `导入失败：${e.message}`);
			}
			await a(), oi(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await yn(i), await a(), oi(t, n));
	}), a();
	let s = () => {
		a(), oi(t, n);
	};
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function Sm() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Cm(e, t, n) {
	Object.assign(t, lt(n)), bt(e), ge(t.theme), Ar(t), Wa.value++, oi(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function wm(e, t, n, r) {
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
			Cm(t, n, i.settings), em("success", "设置已导入。"), r();
		} catch (e) {
			em("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var Tm = ["data-tab"], Em = { class: "stgal-ix-bar" }, Dm = { class: "stgal-ix-title" }, Om = { class: "stgal-set-location" }, km = { class: "stgal-set-policy" }, Am = { class: "stgal-set-main" }, jm = ["aria-orientation"], Mm = {
	class: "stgal-set-category",
	"aria-hidden": "true"
}, Nm = [
	"data-stgal-set-tab",
	"tabindex",
	"aria-selected",
	"onClick"
], Pm = ["data-stgal-set-body"], Fm = 640, Im = /* @__PURE__ */ Q({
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
		], a = L(null), o = L(null), s = L(typeof window < "u" && window.innerWidth <= Fm), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="reader"><b>阅读方式</b>${rm(c.chosenLayout.value)}${am(s)}</div>
                <div data-stgal="theme">${Fs(s)}</div>`, Ls(u(t, "theme"), r, s), im(t, (e) => c.setLayout(e)), lm(u(t, "reader"), r, s);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${ku()}</div><hr><div data-stgal="choices">${Mu(s)}</div>`, Au(u(t, "playback")), Pu(u(t, "choices"), r, s);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${Uu(s)}</div>`, Gu(u(t, "stage"), r, s);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${mm(s)}</div>`, hm(u(t, "toolbar"), r, s);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${qu(s)}</div>`, Ju(u(t, "draw"), r, s);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${vm()}</div>`, l = xm(u(t, "assets"), r, s);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), Ut();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${gm(s)}</div><hr><div data-stgal="data">${Sm()}</div>`, _m(t, r, s), wm(t, r, s, () => {
					Ua.value++, d("data");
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
			let t = Ha.findIndex(([e]) => e === $.value.tab), n = Ha.length, r = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (t + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1) + n) % n;
			p(Ha[r][0]), a.value?.querySelectorAll(".stgal-set-tab")[r]?.focus();
		}
		function p(e) {
			$.value = {
				...$.value,
				tab: e
			};
		}
		let m = L($.value.tab === "framing");
		return H(() => $.value.tab, (e) => {
			e === "framing" && (m.value = !0), jn(() => d(e));
		}), En(() => {
			if (Yo("open"), d($.value.tab), jn(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= Fm);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), Dn(() => {
			Yo("close"), l?.(), c?.disconnect();
		}), (e, t) => (U(), q("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= J((e) => r("close"), ["self"]), t[2] ||= J(() => {}, ["stop"])]
		}, [G("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: R(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": I($).tab
		}, [G("header", Em, [
			G("b", Dm, [t[3] ||= K("设置 ", -1), G("span", Om, "/　" + z(I(Ha).find(([e]) => e === I($).tab)?.[1]), 1)]),
			G("small", km, z(I($).tab === "framing" ? "手动保存" : [
				"look",
				"play",
				"stage",
				"toolbar"
			].includes(I($).tab) ? "调整即生效" : ""), 1),
			G("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭设置",
				"data-stgal-settings-close": "",
				onClick: t[0] ||= (e) => r("close")
			}, "×")
		]), G("div", Am, [
			G("nav", {
				class: "stgal-set-tabs",
				role: "tablist",
				"aria-label": "设置分区",
				"aria-orientation": s.value ? "horizontal" : "vertical",
				onKeydown: f
			}, [(U(!0), q(Z, null, B(I(Va), (e) => (U(), q(Z, { key: e.label }, [G("span", Mm, z(e.label), 1), (U(!0), q(Z, null, B(e.tabs, ([e, t]) => (U(), q("button", {
				key: e,
				type: "button",
				role: "tab",
				class: "stgal-set-tab",
				"data-stgal-set-tab": e,
				tabindex: I($).tab === e ? 0 : -1,
				"aria-selected": I($).tab === e,
				onClick: (t) => p(e)
			}, z(t), 9, Nm))), 128))], 64))), 128))], 40, jm),
			m.value ? V((U(), X(Du, Gn({
				key: 0,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": "framing"
			}, n), null, 16)), [[Hn, I($).tab === "framing"]]) : Y("", !0),
			I($).tab === "framing" ? Y("", !0) : (U(), q("div", {
				key: 1,
				ref_key: "bodyEl",
				ref: o,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": I($).tab
			}, null, 8, Pm))
		])], 10, Tm)]));
	}
}), Lm = {
	class: "stgal-home-art",
	"aria-hidden": "true"
}, Rm = ["src"], zm = { class: "stgal-home-print" }, Bm = ["src"], Vm = {
	key: 1,
	viewBox: "0 0 200 200",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "0.6"
}, Hm = ["transform"], Um = { class: "stgal-home-page" }, Wm = { "aria-label": "故事菜单" }, Gm = { key: 0 }, Km = /*#__PURE__*/ Il(/* @__PURE__ */ Q({
	__name: "GameHome",
	props: {
		store: {},
		title: {},
		cover: {}
	},
	setup(e) {
		let t = L(!1), n = L();
		function r(e) {
			n.value = void 0;
			let t = document.createElement("canvas");
			t.width = t.height = 32;
			let r = t.getContext("2d");
			if (!r) return;
			r.drawImage(e.target, 0, 0, 32, 32);
			let i;
			try {
				i = r.getImageData(0, 0, 32, 32).data;
			} catch (e) {
				if (e instanceof DOMException && e.name === "SecurityError") return;
				throw e;
			}
			let a = Array(24).fill(0);
			for (let e = 0; e < i.length; e += 4) {
				let t = i[e], n = i[e + 1], r = i[e + 2], o = Math.max(t, n, r) - Math.min(t, n, r);
				if (i[e + 3] < 160 || o < 25) continue;
				let s = Math.atan2(Math.sqrt(3) * (n - r), 2 * t - n - r), c = (Math.round(s * 12 / Math.PI) + 24) % 24;
				a[c] = a[c] + o;
			}
			let o = Math.max(...a);
			o >= 1024 && (n.value = `hsl(${a.indexOf(o) * 15} 48% 48%)`);
		}
		return (i, a) => (U(), q("section", {
			class: "stgal-home",
			style: an({ "--cover": n.value }),
			"aria-label": "游戏主页",
			onClick: a[5] ||= J(() => {}, ["stop"]),
			onWheel: a[6] ||= J(() => {}, ["stop"])
		}, [G("div", Lm, [e.cover && !t.value ? (U(), q(Z, { key: 0 }, [G("img", {
			class: "stgal-home-wash",
			src: e.cover,
			alt: ""
		}, null, 8, Rm), G("div", zm, [G("img", {
			src: e.cover,
			alt: "",
			onLoad: r,
			onError: a[0] ||= (e) => {
				t.value = !0, n.value = void 0;
			}
		}, null, 40, Bm)])], 64)) : (U(), q("svg", Vm, [
			a[7] ||= G("circle", {
				cx: "100",
				cy: "100",
				r: "88"
			}, null, -1),
			a[8] ||= G("circle", {
				cx: "100",
				cy: "100",
				r: "82"
			}, null, -1),
			(U(), q(Z, null, B(12, (e) => G("ellipse", {
				key: e,
				cx: "100",
				cy: "100",
				rx: "31",
				ry: "77",
				transform: `rotate(${15 * e} 100 100)`
			}, null, 8, Hm)), 64)),
			a[9] ||= G("path", {
				d: "M100 5 Q105 95 170 100 Q105 105 100 195 Q95 105 30 100 Q95 95 100 5Z",
				fill: "currentColor"
			}, null, -1)
		]))]), G("div", Um, [
			a[11] ||= G("small", null, "✦　 ST-GaL　 /　 VISUAL NOVEL", -1),
			G("h1", { class: R({ long: e.title.length > 12 }) }, z(e.title), 3),
			G("nav", Wm, [
				G("button", {
					type: "button",
					onClick: a[1] ||= (t) => e.store.indexJump("first")
				}, "开始游戏"),
				e.store.home.value === "menu" ? (U(), q("button", {
					key: 0,
					type: "button",
					onClick: a[2] ||= (t) => e.store.continueReading()
				}, [a[10] ||= K(" 继续阅读 ", -1), e.store.position.value ? (U(), q("small", Gm, "第 " + z(e.store.resumeOffer.value?.floor ?? e.store.position.value.floor) + " 楼", 1)) : Y("", !0)])) : Y("", !0),
				G("button", {
					type: "button",
					onClick: a[3] ||= (t) => e.store.openIndex("saves")
				}, "读取存档"),
				G("button", {
					type: "button",
					onClick: a[4] ||= (e) => I(qa)()
				}, "游戏设置")
			])
		])], 36));
	}
}), [["__scopeId", "data-v-acf2d002"]]), qm = { class: "stgal-resume-label" }, Jm = 8e3, Ym = /* @__PURE__ */ Q({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = W(() => t.store.resumeOffer.value), r = L(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = W(() => t.store.indexTab.value ? null : n.value);
		return H(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), Jm), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), Dn(a), (t, n) => (U(), X(Un, { name: "stgal-resume" }, {
			default: kn(() => [s.value ? (U(), q("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= J(() => {}, ["stop"])
			}, [
				G("span", qm, [
					n[3] ||= K("上次读到", -1),
					G("b", null, "第 " + z(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (U(), q(Z, { key: 0 }, [K(" · 第 " + z(s.value.page + 1) + " 页", 1)], 64)) : Y("", !0)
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
			], 512)) : Y("", !0)]),
			_: 1
		}));
	}
}), Xm = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, Zm = /* @__PURE__ */ Q({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = L(""), i = null;
		return H(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), Dn(() => {
			i && clearTimeout(i);
		}), (e, t) => (U(), X(Un, { name: "stgal-notice" }, {
			default: kn(() => [r.value ? (U(), q("div", Xm, z(r.value), 1)) : Y("", !0)]),
			_: 1
		}));
	}
}), Qm = ["data-stage"], $m = { class: "stgal-rewind-text" }, eh = { class: "stgal-rewind-actions" }, th = ["disabled"], nh = ["disabled"], rh = /* @__PURE__ */ Q({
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
		return (t, n) => (U(), q("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [G("p", $m, z(i.value === "confirm" ? I(Ui) : i.value === "swipe" ? I(Wi) : a.value), 1), G("div", eh, [i.value === "failed" ? Y("", !0) : (U(), q("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, z(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, th)), G("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, z(i.value === "failed" ? "知道了" : "取消"), 9, nh)])], 8, Qm));
	}
}), ih = ["data-drawer"], ah = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, oh = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, sh = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, ch = ["disabled"], lh = ["disabled"], uh = ["disabled", "title"], dh = ["disabled"], fh = { class: "stgal-floors-tools" }, ph = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, mh = ["value"], hh = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, gh = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], _h = { class: "stgal-floors-chapter-name" }, vh = { "aria-hidden": "true" }, yh = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], bh = { class: "stgal-floors-no" }, xh = { class: "stgal-floors-copy" }, Sh = { class: "stgal-floors-who" }, Ch = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, wh = {
	key: 1,
	class: "stgal-floors-mark"
}, Th = { class: "stgal-floors-text" }, Eh = ["aria-label"], Dh = {
	key: 2,
	class: "stgal-floors-empty"
}, Oh = ["data-stgal-recall-floor"], kh = { class: "stgal-floors-head" }, Ah = ["aria-expanded"], jh = { class: "stgal-floors-meta" }, Mh = { key: 0 }, Nh = { key: 1 }, Ph = ["aria-expanded"], Fh = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], Ih = {
	key: 0,
	class: "stgal-recall-name"
}, Lh = { class: "stgal-recall-text" }, Rh = {
	key: 2,
	class: "stgal-floors-empty"
}, zh = { class: "stgal-floors-nav" }, Bh = ["disabled"], Vh = ["disabled"], Hh = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, Uh = 28, Wh = /* @__PURE__ */ Q({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = oa(Date.now()), i = L(na());
		H(i, (e) => ra(e));
		let a = L(/* @__PURE__ */ new Set()), o = W(() => n.indexFloors.value), s = W(() => new Map(o.value.map((e) => [e.floor, e]))), c = W(() => ua(o.value, i.value, a.value, r)), l = W(() => da(c.value)), u = W(() => n.position.value?.floor ?? -1), d = W(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = L(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = L(""), m = W(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = W(() => {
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
		let x = W(() => fa(l.value.offsets, l.value.total, _.value, v.value)), S = W(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		En(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), jn(() => w(f.value));
		}), Dn(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = pa(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - ia.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		H(i, () => void jn(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = L(t.narrow);
		H(() => t.narrow, (e) => {
			E.value = e;
		});
		function D(e) {
			E.value = e, e && jn(() => w(f.value));
		}
		let O = null;
		function k(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			O = E.value || n.clientX - r <= Uh ? {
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
		function j(e) {
			f.value = e, p.value = "", t.narrow && (E.value = !1);
		}
		let M = L(!1);
		H(f, () => {
			M.value = !1;
		});
		let N = L("");
		function ee() {
			let e = String(N.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = ga(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = ma(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, jn(() => w(s.floor));
		}
		let P = W(() => n.farUnreadFloor.value), te = W(() => d.value >= 0), F = W(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ne = W(() => n.position.value?.floor === f.value ? n.position.value.page : -1), re = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function ie(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function ae(e) {
			let t = F.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, jn(() => w(n.floor)));
		}
		let oe = L(null);
		return H(f, () => void jn(() => {
			let e = oe.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (U(), q("div", {
			class: R(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: k,
			onTouchendPassive: A
		}, [
			G("aside", ah, [
				G("p", oh, z(h.value), 1),
				G("div", sh, [
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !te.value,
						onClick: _[0] ||= (e) => I(n).indexJump("resume")
					}, "续读", 8, ch),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => I(n).indexJump("first")
					}, "第一楼", 8, lh),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: P.value == null,
						title: P.value == null ? "没有未读的楼" : `第 ${P.value} 楼`,
						onClick: _[2] ||= (e) => I(n).indexJump("unread")
					}, "最远未读", 8, uh),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => I(n).indexJump("latest")
					}, "最新", 8, dh)
				]),
				G("div", fh, [G("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: J(ee, ["prevent"])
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
				}), G("path", { d: "m20 20-3.5-3.5" })], -1), V(G("input", {
					"onUpdate:modelValue": _[4] ||= (e) => N.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[Bn, N.value]])], 32), G("label", ph, [_[15] ||= G("span", { class: "stgal-sr" }, "楼层分组", -1), V(G("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(U(!0), q(Z, null, B(I($i), ([e, t]) => (U(), q("option", {
					key: e,
					value: e
				}, z(t), 9, mh))), 128))], 512), [[Nn, i.value]])])]),
				p.value ? (U(), q("p", hh, z(p.value), 1)) : Y("", !0),
				c.value.length ? (U(), q("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [G("div", {
					class: "stgal-floors-inner",
					style: an({ height: `${l.value.total}px` })
				}, [(U(!0), q(Z, null, B(S.value, (e) => (U(), q(Z, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (U(), q("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: an({
						top: `${e.top}px`,
						height: `${I(ia).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					G("span", _h, z(e.row.name), 1),
					G("small", null, z(e.row.count) + " 楼", 1),
					G("i", vh, z(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, gh)) : (U(), q("button", {
					key: 1,
					type: "button",
					class: R(["stgal-floors-row stgal-floors-floor", [`is-${I(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: an({
						top: `${e.top}px`,
						height: `${I(ia).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": I(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => j(e.row.floor)
				}, [
					G("span", bh, z(e.row.floor), 1),
					G("span", xh, [G("span", Sh, [G("b", null, z(I(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (U(), q("small", Ch, "当前")) : e.row.floor === d.value ? (U(), q("small", wh, "书签")) : Y("", !0)]), G("span", Th, z(I(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					I(n).floorState(e.row.floor) === "read" ? Y("", !0) : (U(), q("i", {
						key: 0,
						class: R(["stgal-floors-dot", `is-${I(n).floorState(e.row.floor)}`]),
						"aria-label": re[I(n).floorState(e.row.floor)]
					}, null, 10, Eh))
				], 14, yh))], 64))), 128))], 4)], 544)) : (U(), q("p", Dh, "没有可读的楼层"))
			]),
			e.narrow ? (U(), q("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => D(!1)
			})) : Y("", !0),
			F.value ? (U(), q("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": F.value.floor
			}, [
				G("header", kh, [
					e.narrow ? (U(), q("button", {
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
					}, [G("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), K("楼层 ", -1)]], 8, Ah)) : Y("", !0),
					G("p", jh, [
						G("span", null, "第 " + z(F.value.floor) + " 楼", 1),
						F.value.place ? (U(), q("span", Mh, z(F.value.place), 1)) : Y("", !0),
						F.value.day ? (U(), q("span", Nh, z(I(ca)(F.value.day, I(r))), 1)) : Y("", !0),
						G("span", { class: R(`is-${F.value.state}`) }, z(re[F.value.state]), 3)
					]),
					G("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => I(n).jumpTo(I(n).floorStart(F.value.floor))
					}, "阅读"),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": M.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => M.value = !M.value
					}, "重来", 8, Ph)
				]),
				M.value ? (U(), X(rh, {
					key: 0,
					store: I(n),
					target: I(n).floorRewindTarget(F.value.floor),
					onDone: _[10] ||= (e) => M.value = !1
				}, null, 8, ["store", "target"])) : Y("", !0),
				F.value.lines.length ? (U(), q("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: oe,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(U(!0), q(Z, null, B(F.value.lines, (e) => (U(), q("li", { key: e.index }, [G("button", {
					type: "button",
					class: R(["stgal-recall-line", {
						"is-unread": !ie(F.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ne.value ? "true" : void 0,
					onClick: (t) => I(n).jumpTo(e.index)
				}, [e.label ? (U(), q("b", Ih, z(e.label), 1)) : Y("", !0), G("span", Lh, z(e.text), 1)], 10, Fh)]))), 128))], 512)) : (U(), q("p", Rh, "这楼没有可读的文字")),
				G("footer", zh, [
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: F.value.pos <= 0,
						onClick: _[11] ||= (e) => ae(-1)
					}, "← 上一楼", 8, Bh),
					G("span", null, z(F.value.pos + 1) + " / " + z(o.value.length), 1),
					G("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: F.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => ae(1)
					}, "下一楼 →", 8, Vh)
				])
			], 8, Oh)) : (U(), q("div", Hh, [
				e.narrow ? (U(), q("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => D(!0)
				}, "楼层")) : Y("", !0),
				_[17] ||= G("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				G("h3", null, z(m.value) + " / " + z(o.value.length) + " 楼", 1),
				_[18] ||= G("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, ih));
	}
}), Gh = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, Kh = { class: "stgal-saves-side" }, qh = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, Jh = ["disabled"], Yh = ["disabled", "title"], Xh = { "data-stgal-save-count": "" }, Zh = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, Qh = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], $h = ["src"], eg = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, tg = { class: "stgal-saves-copy" }, ng = {
	key: 0,
	class: "stgal-saves-tag"
}, rg = {
	key: 1,
	class: "stgal-saves-empty"
}, ig = ["data-stgal-detail"], ag = { class: "stgal-saves-hero" }, og = ["src"], sg = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, cg = { class: "stgal-saves-meta" }, lg = { key: 0 }, ug = {
	key: 1,
	class: "stgal-saves-title"
}, dg = {
	key: 2,
	class: "stgal-saves-head"
}, fg = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, pg = {
	key: 5,
	class: "stgal-saves-actions"
}, mg = ["disabled"], hg = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, gg = /* @__PURE__ */ Q({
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
		}), r = W(() => t.store.saveSlots.value.length), i = W(() => r.value >= 10), a = W(() => !!t.store.position.value), o = L(""), s = W(() => n.value.find((e) => e.key === o.value) ?? null);
		H(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = L(""), l = L(!1), u = L(""), d = L(null);
		H(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : ns(e);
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
			t.store.quickSave() && (o.value = Ti);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await jn(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === ns(e) ? "" : u.value), !1);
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
		return (t, p) => (U(), q("div", Gh, [G("aside", Kh, [G("div", qh, [G("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, Jh), G("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= K(" 存到新档位", -1), G("small", Xh, z(r.value) + "/" + z(I(10)), 1)], 8, Yh)]), n.value.length ? (U(), q("ol", Zh, [(U(!0), q(Z, null, B(n.value, (t) => (U(), q("li", { key: t.key }, [G("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (U(), q("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, $h)) : (U(), q("span", eg)), G("span", tg, [G("strong", null, [t.isQuick ? (U(), q("i", ng, "快速")) : Y("", !0), K(z(f(t)), 1)]), G("small", null, z(I(ns)(t)) + " · " + z(m(t.at)), 1)])], 8, Qh)]))), 128))])) : (U(), q("p", rg, "还没有存档"))]), s.value ? (U(), q("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			G("div", ag, [e.store.thumbUrl(s.value.thumb) ? (U(), q("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, og)) : (U(), q("span", sg))]),
			G("p", cg, [
				G("span", null, z(I(ns)(s.value)), 1),
				s.value.place ? (U(), q("span", lg, z(s.value.place), 1)) : Y("", !0),
				G("span", null, z(m(s.value.at)), 1)
			]),
			l.value ? V((U(), q("input", {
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
			}, null, 544)), [[Bn, u.value]]) : (U(), q("h3", ug, z(f(s.value)), 1)),
			s.value.head ? (U(), q("p", dg, z(s.value.head), 1)) : Y("", !0),
			c.value === "rewind" ? (U(), X(rh, {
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
			}, null, 8, ["store", "target"])) : c.value ? (U(), q("div", fg, [
				G("span", null, z(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				G("button", {
					type: "button",
					class: R(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, z(c.value === "delete" ? "删除" : "覆盖"), 3),
				G("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (U(), q("div", pg, [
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
				}, "覆盖", 8, mg),
				G("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, ig)) : (U(), q("div", hg, [p[12] ||= G("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), G("p", null, z(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), _g = ["data-tab"], vg = { class: "stgal-ix-bar" }, yg = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, bg = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], xg = 640, Sg = /* @__PURE__ */ Q({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = L(null), n = L(typeof window < "u" && window.innerWidth <= xg), r = null;
		En(() => {
			if (jn(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= xg);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), Dn(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (U(), q("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= J((t) => e.store.closeIndex(), ["self"]), a[2] ||= J(() => {}, ["stop"])]
		}, [G("section", {
			ref_key: "el",
			ref: t,
			class: R(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [G("header", vg, [
			a[3] ||= G("b", { class: "stgal-ix-title" }, "目录", -1),
			G("div", yg, [(U(), q(Z, null, B(i, ([t, n]) => G("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, z(n), 9, bg)), 64))]),
			G("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (U(), X(Wh, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (U(), X(gg, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, _g));
	}
}), Cg = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], wg = {
	key: 0,
	class: "stgal-title-main"
}, Tg = {
	key: 1,
	class: "stgal-title-sub"
}, Eg = /* @__PURE__ */ Q({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = W(() => t.title.card.value), r = W(() => E(b.value).tone);
		return (t, i) => n.value ? (U(), q("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": n.value.ancient ? void 0 : r.value,
			"data-stgal-ancient": n.value.ancient || void 0,
			"data-igs-seal": n.value.seal,
			style: an({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= J((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (U(), q("div", wg, z(n.value.main), 1)) : Y("", !0), n.value.sub ? (U(), q("div", Tg, z(n.value.sub), 1)) : Y("", !0)], 12, Cg)) : Y("", !0);
	}
}), Dg = [
	"data-stgal-choice-source",
	"data-igs-pos",
	"data-igs-width",
	"data-igs-panel"
], Og = [
	"data-stgal-choice",
	"data-stgal-choice-dice",
	"onClick"
], kg = {
	key: 0,
	class: "igs-option-row",
	"data-stgal-choice-quick": ""
}, Ag = ["data-stgal-choice", "onClick"], jg = ["data-stgal-choice"], Mg = {
	key: 1,
	class: "igs-option-panel igs-option-items",
	"data-stgal-item-pick": ""
}, Ng = { class: "igs-option-grid" }, Pg = ["data-stgal-item", "onClick"], Fg = ["src"], Ig = { class: "igs-option-item-name" }, Lg = {
	key: 1,
	class: "igs-option-item-desc"
}, Rg = { class: "igs-option-row" }, zg = {
	key: 2,
	class: "igs-option-panel igs-option-actions",
	"data-stgal-item-actions": ""
}, Bg = { class: "igs-option-panel-title" }, Vg = {
	key: 0,
	class: "igs-option-panel-desc"
}, Hg = { class: "igs-option-row" }, Ug = ["data-stgal-give", "onClick"], Wg = /* @__PURE__ */ Q({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = W(() => t.store.choices.value), r = W(() => t.store.itemPanel.value), i = W(() => (Ga.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), a = W(() => (Ga.value, t.settings.choices.position)), o = W(() => (Ga.value, t.settings.choices.widthFollowsText ? "text" : "dialog")), s = W(() => n.value?.options.length ?? 0), c = W(() => s.value + (n.value?.quick.length ?? 0)), l = W(() => r.value?.item ? n.value?.items.find((e) => e.name === r.value.item) ?? null : null), u = (e) => (vr.value, yr.value?.url(e) ?? null), d = L(null);
		H(() => t.store.choiceFocus.value, async (e) => {
			if (e < 0) return;
			await jn();
			let t = d.value?.querySelector(`[data-stgal-choice="${e}"]`);
			t?.focus({ preventScroll: !1 }), t?.scrollIntoView({ block: "nearest" });
		});
		let f = (e) => e < 9 ? {
			"aria-keyshortcuts": String(e + 1),
			title: `按 ${e + 1} 选择`
		} : {};
		function p(e) {
			e.target?.matches?.("button") && Yo("hover");
		}
		return (t, m) => n.value ? (U(), q("div", {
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
			style: an(i.value),
			onClick: m[6] ||= J(() => {}, ["stop"]),
			onPointerenterCapture: p
		}, [r.value ? l.value ? (U(), q("div", zg, [
			G("div", Bg, "【" + z(l.value.name) + "】", 1),
			l.value.note ? (U(), q("div", Vg, z(l.value.note), 1)) : Y("", !0),
			G("div", Hg, [
				G("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "use",
					onClick: m[2] ||= (t) => e.store.itemAction("use")
				}, "使用"),
				(U(!0), q(Z, null, B(e.store.giveTo.value, (t) => (U(), q("button", {
					key: t,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					"data-stgal-give": t,
					onClick: (n) => e.store.itemAction("give", t)
				}, "交给" + z(t), 9, Ug))), 128)),
				e.store.giveTo.value.length ? Y("", !0) : (U(), q("button", {
					key: 0,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					title: "只填入输入框，补上要交给的人再发送",
					onClick: m[3] ||= (t) => e.store.itemAction("give")
				}, "交给…")),
				G("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "inspect",
					onClick: m[4] ||= (t) => e.store.itemAction("inspect")
				}, "查看"),
				G("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-back": "",
					onClick: m[5] ||= (t) => e.store.openItem(null)
				}, "返回")
			])
		])) : (U(), q("div", Mg, [G("div", Ng, [(U(!0), q(Z, null, B(n.value.items, (t) => (U(), q("button", {
			key: t.name,
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-item",
			"data-stgal-item": t.name,
			onClick: (n) => e.store.openItem(t.name)
		}, [
			u(t.name) ? (U(), q("img", {
				key: 0,
				class: "igs-option-item-img",
				src: u(t.name),
				alt: "",
				draggable: "false"
			}, null, 8, Fg)) : Y("", !0),
			G("span", Ig, [K(z(t.name), 1), t.held > 1 ? (U(), q(Z, { key: 0 }, [K(" ×" + z(t.held), 1)], 64)) : Y("", !0)]),
			t.note ? (U(), q("span", Lg, z(t.note), 1)) : Y("", !0)
		], 8, Pg))), 128))]), G("div", Rg, [G("button", {
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-mini",
			"data-stgal-item-back": "",
			onClick: m[1] ||= (t) => e.store.openItem(null)
		}, "返回")])])) : (U(), q(Z, { key: 0 }, [
			(U(!0), q(Z, null, B(n.value.options, (t, r) => (U(), q("button", Gn({
				key: `o:${n.value.floor}:${r}:${t}`,
				type: "button",
				class: ["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }],
				"data-stgal-choice": r,
				"data-stgal-choice-dice": n.value.dice[r] || void 0
			}, { ref_for: !0 }, f(r), { onClick: (t) => e.store.choose(r) }), z(t), 17, Og))), 128)),
			n.value.quick.length ? (U(), q("div", kg, [(U(!0), q(Z, null, B(n.value.quick, (t, n) => (U(), q("button", Gn({
				key: `q:${n}:${t}`,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-option-mini",
				"data-stgal-choice": s.value + n
			}, { ref_for: !0 }, f(s.value + n), { onClick: (t) => e.store.choose(s.value + n) }), z(t), 17, Ag))), 128))])) : Y("", !0),
			n.value.items.length ? (U(), q("button", Gn({
				key: 1,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-item-entry-bubble",
				"data-stgal-choice": c.value,
				"data-stgal-choice-items": ""
			}, f(c.value), { onClick: m[0] ||= (t) => e.store.choose(c.value) }), "使用物品", 16, jg)) : Y("", !0)
		], 64))], 44, Dg)) : Y("", !0);
	}
});
// src/ui/title-card.ts
function Gg(e) {
	let { store: t, settings: n } = e, r = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, i = L(null), a = 0, o = null;
	function s() {
		return o != null && r.clear(o), o = null, i.value ? (i.value = null, !0) : !1;
	}
	function c(e, t) {
		s();
		let c = Pe(n.scene.transition.speed, E(b.value).titleCard?.minMs);
		i.value = {
			...e,
			id: ++a,
			ms: c,
			ancient: t,
			seal: Array.from(e.main)[0] ?? ""
		}, Xo("title"), o = r.set(() => {
			o = null, i.value = null;
		}, c);
	}
	let l = H(() => t.arrival.value, (r) => {
		s(), Wa.value;
		let i = n.scene.titleCard;
		if (!r?.fresh || !i.enabled || e.layout.value === "log" || e.still()) return;
		let a = t.steps.value, o = t.worldview.value === "ancient", l = Mt(te(a, r.from), te(a, r.index), {
			onLocation: i.onLocation,
			onTime: i.onTime,
			ancient: o
		});
		l && c(l, o);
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
// src/ui/window/floating.ts
function Kg() {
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
var qg = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, Jg = "button, select, input, textarea, label, a, [role=\"button\"]";
function Yg(e) {
	let t = L(null), n = L("");
	function r() {
		let n = e.value;
		t.value = zt(n) ? ce(n, Kg(), i(n), qg()) : null;
	}
	H(e, r, { immediate: !0 });
	function a() {
		t.value &&= S(t.value, Kg());
	}
	let o = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", a), globalThis.addEventListener?.("orientationchange", a), o?.addEventListener("resize", a), o?.addEventListener("scroll", a);
	let s = null;
	function c(r, i, a) {
		let o = t.value, c = e.value;
		if (!o || !zt(c) || r.button !== 0) return;
		let l = r.clientX, u = r.clientY, d = a === "resize";
		d && (r.preventDefault(), n.value = a);
		let f = (e) => {
			let r = e.clientX - l, s = e.clientY - u;
			!d && Math.hypot(r, s) < 6 || (d = !0, n.value = a, e.preventDefault(), t.value = i(o, r, s, Kg()));
		}, p = () => {
			s?.(), d && t.value && he(c, t.value), n.value = "";
		};
		s?.(), document.addEventListener("pointermove", f), document.addEventListener("pointerup", p), document.addEventListener("pointercancel", p), s = () => {
			document.removeEventListener("pointermove", f), document.removeEventListener("pointerup", p), document.removeEventListener("pointercancel", p), s = null;
		};
	}
	function l(e) {
		e.target?.closest?.(Jg) || c(e, ve, "move");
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
	return Dn(() => {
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
var Xg = "data-stgal-embed", Zg = (e, t) => e.getAttribute(t) === "true";
function Qg(e) {
	let t = [...e.querySelectorAll(":scope > .mes")], n = t[j(t.map((e) => ({
		isUser: Zg(e, "is_user"),
		isSystem: Zg(e, "is_system")
	})))], r = n?.querySelector(".mes_block > .mes_text");
	return n && r ? {
		mes: n,
		block: r.parentElement,
		text: r
	} : null;
}
function $g(e) {
	let t = globalThis.visualViewport?.height || globalThis.innerHeight || 0, n = e ? e.getBoundingClientRect().top : t;
	return Math.max(0, Math.round(n > 0 ? Math.min(n, t) : t));
}
function e_(e, t) {
	let n = L(!1);
	H(e, (e, n, a) => {
		let o = t();
		o && (e === "dock" && a(r(o)), e === "embedded" && a(i(o)));
	}, { immediate: !0 });
	function r(e) {
		let t = document.getElementById("form_sheld"), n = () => e.style.setProperty("--stgal-dock-h", `${$g(t)}px`);
		n();
		let r = globalThis.visualViewport, i = typeof ResizeObserver == "function" && t ? new ResizeObserver(n) : null;
		return t && i?.observe(t), globalThis.addEventListener("resize", n), r?.addEventListener("resize", n), r?.addEventListener("scroll", n), () => {
			i?.disconnect(), globalThis.removeEventListener("resize", n), r?.removeEventListener("resize", n), r?.removeEventListener("scroll", n), e.style.removeProperty("--stgal-dock-h");
		};
	}
	function i(e) {
		let t = document.getElementById("chat"), r = null, i = () => {
			r?.removeAttribute(Xg), r = null;
		}, a = () => {
			let a = t ? Qg(t) : null;
			if (!a) i(), e.parentElement !== document.body && document.body.appendChild(e), n.value = !1;
			else {
				if (r !== a.mes && (i(), r = a.mes, r.setAttribute(Xg, "")), e.nextElementSibling !== a.text || e.parentElement !== a.block) {
					let n = e.contains(document.activeElement);
					a.block.insertBefore(e, a.text), n && e.querySelector(".stgal-overlay")?.focus({ preventScroll: !0 }), requestAnimationFrame(() => t_(t, e));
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
function t_(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
	r.bottom > n.bottom ? e.scrollTop += Math.min(r.bottom - n.bottom, r.top - n.top) : r.top < n.top && (e.scrollTop -= n.top - r.top);
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var n_ = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], r_ = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-worldview",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], i_ = {
	key: 0,
	class: "stgal-fullscreen-notice",
	role: "status"
}, a_ = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, o_ = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, s_ = { id: "igs-bar-btns" }, c_ = { id: "igs-bar-pinned" }, l_ = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], u_ = ["innerHTML"], d_ = { class: "stgal-stage-body" }, f_ = {
	key: 4,
	class: "stgal-empty"
}, p_ = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, m_ = ["data-igs-dialog-skin"], h_ = ["data-stgal-corner", "onPointerdown"], g_ = /* @__PURE__ */ Q({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = os(n.host, n.settings), a = Wn(() => import("./modules/HudBar.js")), { home: o } = i, s = W(() => (i.chatEpoch.value, Wr(n.host))), c = n.settings.modules.hud === !0, l = L(null), u = W(() => i.cast.value);
		H([
			i.steps,
			i.cursor,
			mr
		], () => mr.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let d = W(() => E(b.value)), f = L(null);
		H([f, () => d.value.id], ([e], t, n) => {
			e && n(je(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let p = W(() => d.value.dread === void 0 ? void 0 : String(d.value.dread));
		H(() => i.worldview.value, (e) => Se(e), { immediate: !0 });
		let m = W(() => (Ka.value, n.settings.reader.window)), h = W(() => zt(m.value)), g = Yg(m), _ = () => document.getElementById("stgal-root"), v = e_(m, _), y = W(() => m.value === "embedded" && !v.embedded.value ? "overlay" : m.value), x = hr(_), S = W(() => {
			Ka.value;
			let e = n.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		H(f, (e, t, n) => {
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
		let C = L($e());
		H(C, (e) => wt(e));
		let w = L(!1), T = W(() => i.layout.value === "adv"), D = W(() => !w.value && !!i.choices.value);
		H(() => i.layout.value, () => {
			w.value = !1;
		});
		let O = () => !!document.querySelector(".stgal-gallery-overlay"), k = ls({
			hold: {
				active: () => A.isOpen(),
				release: () => A.dismiss()
			},
			host: n.host,
			store: i,
			dialogHidden: w,
			overlayOpen: () => !!o.value || i.indexTab.value !== "" || $.value.open || O(),
			pageActive: () => document.visibilityState !== "hidden"
		}), A = Gg({
			store: i,
			settings: n.settings,
			still: () => !!k.skip.value || bo(),
			skipping: () => !!k.skip.value,
			layout: i.layout
		});
		H(() => i.arrival.value, (e) => {
			if (!e?.fresh || k.skip.value) return;
			let t = i.steps.value;
			for (let n = Math.max(0, e.from + 1); n <= e.index; n++) if (t[n]?.event.kind === "item") {
				Xo("item-gain");
				return;
			}
		});
		let j = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: w,
			hasDialog: T,
			playback: k,
			fullscreen: x
		}, M = W(() => k.skip.value ? k.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : k.auto.value ? k.pause.value ? `自动播放 · ${ss[k.pause.value]}` : "自动播放" : ""), N = W(() => (Ua.value, pt({
			settings: n.settings.toolbar,
			available: (e) => js(e, j),
			dialogShown: T.value && !w.value && es(i.current.value?.event)
		})));
		Rn(Ms, {
			ctx: j,
			placement: N,
			align: W(() => (Ua.value, n.settings.toolbar.dialogBarAlign))
		});
		let ee = W(() => (Ua.value, n.settings.toolbar.plate)), P = W(() => {
			Ua.value;
			let e = Dt(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function te() {
			Ja() ? r("close") : ae.value?.focus({ preventScroll: !0 });
		}
		let F = L(null);
		function ne() {
			let e = f.value, t = F.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = ut(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		H([f, () => d.value.id], () => void jn(ne), { flush: "post" });
		let re = W(() => {
			switch (i.layout.value) {
				case "nvl": return cl;
				case "log": return Ol;
				default: return Qc;
			}
		}), ae = L(null), oe = i.chosenLayout.value === "log" ? "adv" : i.chosenLayout.value;
		function se(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return w.value ? w.value = !1 : k.advance(), !0;
				case "force-skip": return k.toggleSkip("all"), !0;
				case "log": return !i.autoLog.value && (i.chosenLayout.value === "log" ? i.setLayout(oe) : (oe = i.chosenLayout.value, i.setLayout("log")), !0);
				case "turn-first": return i.indexJump("first");
				case "turn-latest": return i.jumpToEnd(), !0;
			}
			let t = As.get(e);
			return !t?.run || !js(e, j) || t.disabled?.(j) ? !1 : (t.run(j), !0);
		}
		function ce(e) {
			if (O()) return;
			let t = _s(e, ae.value);
			if (t) {
				if ($.value.open) t === "close" && (e.preventDefault(), te());
				else if (i.indexTab.value) t === "close" && (e.preventDefault(), i.closeIndex());
				else if (o.value) t === "close" && (e.preventDefault(), o.value === "menu" ? o.value = "" : r("close"));
				else if (t === "close" && l.value?.dismiss()) e.preventDefault();
				else if (ds.has(t)) {
					if (!D.value) return;
					e.preventDefault(), t === "choice" ? i.choose(Ae(e.code)) : i.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && x.active.value ? (e.preventDefault(), x.exit()) : t === "close" && D.value && i.collapseChoices() ? (e.preventDefault(), ae.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), se(t));
			}
		}
		let le = null, ue = null;
		function de() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		let fe = () => void i.refresh();
		return En(() => {
			window.addEventListener("stgal:packs-changed", fe), i.refresh(), le = pr(n.host, () => void i.refresh()), ue = Pa(() => void i.refresh()), document.addEventListener("keydown", ce), document.addEventListener("visibilitychange", de), ae.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", i.flushProgress);
		}), Dn(() => {
			window.removeEventListener("stgal:packs-changed", fe), $.value.open && Ja(), k.dispose(), A.dispose(), i.flushProgress(), mr.value?.stop(), le?.(), ue?.(), document.removeEventListener("keydown", ce), document.removeEventListener("visibilitychange", de), window.removeEventListener("pagehide", i.flushProgress);
		}), (t, n) => (U(), q("div", {
			ref_key: "overlayEl",
			ref: ae,
			class: "stgal-overlay",
			"data-stgal-window": y.value,
			"data-stgal-fullscreen": I(x).active.value || void 0,
			"data-stgal-dragging": I(g).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [G("div", {
			ref_key: "stageEl",
			ref: f,
			class: R(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !C.value,
				"igs-dialog-hidden": w.value
			}]),
			"data-igs-dialog-skin": d.value.id,
			"data-igs-dread": p.value,
			"data-stgal-worldview": I(i).worldview.value,
			"data-igs-bar-plate": ee.value,
			style: an([
				P.value,
				S.value,
				I(x).active.value ? void 0 : I(g).style.value
			]),
			"data-stgal-auto": I(k).auto.value ? "1" : void 0,
			"data-stgal-skip": I(k).skip.value || void 0,
			"data-stgal-pause": I(k).pause.value || void 0
		}, [
			I(x).notice.value ? (U(), q("div", i_, z(I(x).notice.value), 1)) : Y("", !0),
			G("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[3] ||= (e) => I(x).active.value || I(g).onBarPointerDown(e)
			}, [
				n[6] ||= G("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				M.value ? (U(), q("span", a_, z(M.value), 1)) : Y("", !0),
				G("div", o_, [
					!I(o) && I(i).position.value ? (U(), q("button", {
						key: 0,
						type: "button",
						class: "igs-icon-btn",
						"data-act": "home",
						title: "游戏主页",
						"aria-label": "游戏主页",
						onClick: n[0] ||= (e) => o.value = "menu"
					}, [...n[5] ||= [G("svg", {
						width: "18",
						height: "18",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "1.7",
						"aria-hidden": "true"
					}, [G("path", { d: "M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9" })], -1)]])) : Y("", !0),
					V(G("div", s_, [(U(!0), q(Z, null, B(N.value.top, (e) => (U(), X(Ys, {
						id: e.id,
						key: e.id,
						ctx: j,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Hn, !C.value && !I(o)]]),
					V(G("div", c_, [(U(!0), q(Z, null, B(N.value.pinned, (e) => (U(), X(Ys, {
						id: e.id,
						key: e.id,
						ctx: j,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Hn, !I(o)]]),
					I(o) ? Y("", !0) : (U(), q("button", {
						key: 1,
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: C.value ? "展开工具栏" : "收起工具栏",
						"aria-label": C.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !C.value,
						onClick: n[1] ||= (e) => C.value = !C.value,
						innerHTML: I(vs).toggleBar
					}, null, 8, l_)),
					G("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[2] ||= (e) => r("close"),
						innerHTML: I(vs).close
					}, null, 8, u_)
				])
			], 32),
			G("main", d_, [
				I(o) ? (U(), X(Km, Gn({
					key: I(i).chatEpoch.value,
					store: I(i)
				}, s.value, { inert: !!I(i).indexTab.value || I($).open }), null, 16, ["store", "inert"])) : (U(), q(Z, { key: 1 }, [
					n[7] ||= G("div", {
						class: "igs-click-layer",
						"aria-hidden": "true"
					}, null, -1),
					c || I(Kn) || I(i).cardStatus.value || T.value ? (U(), X(I(a), {
						key: 0,
						ref_key: "hud",
						ref: l,
						"show-people": c,
						card: I(i).cardStatus.value,
						scene: I(i).scene.value,
						cast: u.value,
						suppressed: D.value
					}, null, 8, [
						"card",
						"scene",
						"cast",
						"suppressed"
					])) : Y("", !0),
					(U(), X(Ln(re.value), { store: I(i) }, null, 8, ["store"])),
					D.value ? (U(), X(Wg, {
						key: 1,
						store: I(i),
						settings: e.settings,
						"data-stgal-choice-layout": I(i).layout.value
					}, null, 8, [
						"store",
						"settings",
						"data-stgal-choice-layout"
					])) : Y("", !0),
					Mn(Eg, { title: I(A) }, null, 8, ["title"]),
					Mn(Ym, { store: I(i) }, null, 8, ["store"])
				], 64)),
				Mn(Zm, { store: I(i) }, null, 8, ["store"]),
				I(i).indexTab.value ? (U(), X(Sg, {
					key: 2,
					store: I(i)
				}, null, 8, ["store"])) : Y("", !0),
				I($).open ? (U(), X(Im, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: I(i),
					onClose: te
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : Y("", !0),
				I(i).steps.value.length ? Y("", !0) : (U(), q("div", f_, "当前聊天没有可演出的内容。")),
				G("div", p_, [G("div", {
					ref_key: "probeEl",
					ref: F,
					class: "igs-dialog",
					"data-igs-dialog-skin": d.value.id
				}, [...n[8] ||= [G("div", { class: "igs-text" }, "　", -1)]], 8, m_)])
			]),
			h.value && !I(x).active.value ? (U(!0), q(Z, { key: 1 }, B(I(ie), (e) => (U(), q("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => I(g).onCornerPointerDown(e, t),
				onClick: n[4] ||= J(() => {}, ["stop"])
			}, null, 40, h_))), 128)) : Y("", !0)
		], 14, r_)], 8, n_));
	}
}), __ = "stgal-root", v_ = null, y_ = null;
function b_() {
	return !!document.getElementById(__);
}
function x_(e, t) {
	if (document.getElementById(__)) return;
	let n = document.createElement("div");
	n.id = __, document.body.appendChild(n), Vo(t), v_ = Vn(g_, {
		host: e,
		settings: t,
		onClose: () => S_()
	}), v_.mount(n), y_ = Kp(n);
}
function S_() {
	y_?.(), y_ = null, v_ &&= (v_.unmount(), null), document.getElementById(__)?.remove(), Ho();
}
// src/host/power.ts
var C_ = /* @__PURE__ */ new Set();
function w_(e) {
	return C_.add(e), () => C_.delete(e);
}
async function T_(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, bt(e), n || S_();
		for (let e of C_) e(n);
		await oi(e, t), await Ht({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var E_ = "stgal-qr", D_ = "ST-Gal", O_ = null, k_ = null;
function A_() {
	k_?.remove(), k_ = null;
}
function j_(e, t) {
	A_();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", A_);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), A_(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), k_ = n;
}
function M_() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function N_(e, t, n) {
	let r = document.createElement("div");
	r.id = E_, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${D_}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void T_(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void T_(e, t, !0)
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
		t.enabled ? n.openReader() : j_(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), j_(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), j_(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function P_(e, t, n) {
	let r = document.getElementById(E_);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = M_();
	i && (r && r.parentElement === i || (r?.remove(), i.append(N_(e, t, n))));
}
function F_(e, t, n) {
	if (O_) return;
	let r = () => P_(e, t, n);
	O_ = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && O_.observe(i, {
		childList: !0,
		subtree: !0
	}), O_.observe(document.body, { childList: !0 }), w_(() => document.getElementById(E_)?.stgalSync?.()), r();
}
function I_(e, t, n) {
	P_(e, t, n);
}
// src/ui/settings-panel.ts
var L_ = "stgal-settings-panel", R_ = [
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
function z_(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function B_(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(L_)) return;
	let i = document.createElement("div");
	i.id = L_, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${z_("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${z_("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${z_("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${z_("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${R_.map(([e, n]) => z_(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		T_(e, t, n.target.checked);
	}), w_((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, bt(e), I_(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Ar(t), bt(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, bt(e), oi(e, t);
	});
	for (let [n, , r] of R_) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, bt(e), r === "sync" ? Ht({
			host: e,
			settings: t
		}) : r === "shop" && qn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of R_) a(`mod-${e}`).checked = t.modules[e] === !0;
		I_(e, t, n), Ht({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var V_ = !1;
async function H_(e, t) {
	if (V_) return 0;
	V_ = !0;
	let n = 0;
	try {
		let r = (await Jn(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = ne(r.map((e) => Zn(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!ur(e, o)) try {
				await rr(e, t, o, mi(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		V_ = !1;
	}
	return n;
}
function U_(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && H_(e, t);
	});
}
// src/main.ts
async function W_() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Er();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = Et(e);
	Te(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), ge(t.theme), er(e, t);
	let n = {
		openReader: () => {
			t.enabled && x_(e, t);
		},
		closeReader: () => S_(),
		openSettings: () => {
			let n = b_();
			n || x_(e, t), qa({ closeReader: !n });
		}
	};
	kr(e, t, n), F_(e, t, n), B_(e, t, n), si(e, t), U_(e, t), Dr(), await Ht({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function G_() {
	W_();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, G_) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", G_, { once: !0 }) : G_();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
