import { $ as e, $t as t, A as n, At as r, B as i, Bn as a, Bt as o, C as s, Ct as c, D as l, Dt as u, E as d, Et as f, F as p, Ft as m, G as h, Gn as g, Gt as _, H as v, Hn as y, Ht as b, I as x, In as S, It as C, J as w, Jn as T, Jt as E, K as D, Kn as O, Kt as ee, L as k, Ln as A, Lt as j, M, Mt as te, N as ne, Nt as re, O as N, Ot as ie, P as ae, Pt as oe, Q as se, Qn as ce, Qt as le, R as ue, Rn as de, Rt as fe, S as pe, St as me, T as he, Tt as ge, U as _e, Un as ve, Ut as ye, V as be, Vn as xe, Vt as Se, W as Ce, Wn as we, Wt as Te, X as Ee, Xn as De, Xt as Oe, Y as ke, Yn as Ae, Yt as je, Z as Me, Zn as Ne, Zt as Pe, _ as Fe, _t as Ie, a as Le, an as Re, at as ze, b as Be, bt as Ve, c as He, cn as Ue, ct as We, d as Ge, dt as Ke, en as qe, et as Je, f as Ye, ft as Xe, g as Ze, gt as Qe, h as $e, ht as et, i as P, in as tt, it as nt, j as rt, jt as it, k as at, kt as ot, l as st, lt as ct, m as lt, mt as ut, n as dt, nn as ft, nt as pt, o as mt, on as ht, ot as gt, p as _t, pt as vt, q as yt, qn as bt, qt as xt, r as St, rn as Ct, rt as wt, s as Tt, sn as Et, st as Dt, t as Ot, tn as kt, tt as At, u as jt, ut as Mt, v as Nt, vt as Pt, w as Ft, wt as It, x as Lt, xt as Rt, y as zt, yt as Bt, z as Vt, zn as Ht, zt as Ut } from "./modules/settings.js";
import { i as Wt, r as Gt, t as Kt } from "./modules/registry.js";
import { a as qt, c as Jt, d as Yt, f as Xt, i as Zt, l as Qt, m as $t, o as en, p as tn, r as nn, s as rn, t as an, x as on } from "./modules/framing.js";
import { E as F, h as I, it as sn, m as cn, nt as L, ot as R, rt as ln, y as un } from "./modules/reactivity.esm-bundler.js";
import { C as dn, E as fn, S as pn, T as mn, a as hn, b as gn, f as _n, h as vn, l as yn, m as bn, r as xn, s as Sn, t as Cn, v as wn, w as Tn, x as En } from "./modules/store.js";
import { A as z, C as Dn, D as On, E as kn, F as B, I as An, L as jn, M as V, N as Mn, O as Nn, P as Pn, R as H, T as Fn, _ as U, a as In, b as W, c as Ln, d as G, f as K, g as Rn, h as q, i as zn, j as Bn, k as Vn, l as J, m as Y, n as Hn, o as Un, p as X, r as Wn, s as Gn, t as Kn, u as Z, v as qn, w as Jn, x as Yn, y as Xn } from "./modules/runtime-dom.esm-bundler.js";
import { n as Zn, t as Qn } from "./modules/stats-hook.js";
import { n as $n, r as er, t as tr } from "./modules/chat.js";
import { i as nr } from "./modules/directive-tags.js";
import { a as rr, c as ir, d as ar, f as or, h as sr, i as cr, l as lr, m as ur, n as dr, p as fr, r as pr, s as mr, t as hr, u as gr } from "./modules/service.js";
import { r as _r } from "./modules/character-hook.js";
import { t as vr } from "./modules/events.js";
import { t as yr } from "./modules/bgm-hook.js";
import { n as br, r as xr, t as Sr } from "./modules/fullscreen.js";
import { n as Cr, t as wr } from "./modules/item-hook.js";
import { n as Tr, t as Er } from "./modules/challenge-hook.js";
import { n as Dr, t as Or } from "./modules/mahjong-hook.js";
import { t as kr } from "./modules/live2d-hook.js";
import { r as Ar } from "./modules/actions.js";
// src/host/context.ts
function jr() {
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
function Mr() {
	Kt("hello", () => import("./modules/hello.js")), Kt("state", () => import("./modules/state.js")), Kt("gallery", () => import("./modules/gallery.js")), Kt("items", () => import("./modules/items.js")), Kt("bgm", () => import("./modules/bgm.js")), Kt("profile", () => import("./modules/profile.js")), Kt("stats", () => import("./modules/stats.js")), Kt("live2d", () => import("./modules/live2d.js")), Kt("challenge", () => import("./modules/challenge.js")), Kt("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var Nr = "stgal-wand-entry";
function Pr(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Nr)) return;
	let i = document.createElement("div");
	i.id = Nr, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Fr(t);
}
function Fr(e) {
	let t = document.getElementById(Nr);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/match.ts
function Ir(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Lr(e, t, n) {
	if (!e) return null;
	let r = Yt(e, t, n);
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
function Rr(e, t, n, r, i = "") {
	let a = Ir(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Lr(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Lr(e.characters[a], r, t.moodGroups);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function zr(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = $t(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
var Br = (e) => {
	let t = It(e);
	return t === "midnight" ? "night" : t;
};
function Vr(e, t) {
	let n = Br(t);
	return !n || !e ? null : Object.keys(e).find((t) => {
		let r = e[t];
		return !!(typeof r == "string" ? r : r?.url) && Br(t) === n;
	}) ?? null;
}
function Hr(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Ur(e, t, n) {
	let r = Hr(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = zr(o.times, n.time, t.timeGroups) ?? Vr(o.times, n.time);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = zr(r.weathers, n.weather, t.weatherGroups);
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
var Wr = "assets/backgrounds/", Gr = Object.freeze([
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
function Kr(e, t, n) {
	let r = new Set(e), i = {}, a = (e) => `${n}${Wr}${e}`;
	for (let e of Gr) {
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
function qr(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let [e, r] of Object.entries(n.scenes)) if (t.add(e.trim()), typeof r == "object") for (let e of r.words ?? []) e.trim() && t.add(e.trim());
	return t;
}
// src/assets/library.ts
function Jr(e) {
	let { groups: t, groupId: n } = e.ctx();
	return Array.isArray(t) ? t.find((e) => String(e?.id) === String(n)) : void 0;
}
function Yr(e) {
	if (e.ctx().groupId != null) return {
		title: String(Jr(e)?.name || "群聊"),
		cover: ""
	};
	let t = Xr(e)[0], n = t?.avatar, r = n && n !== "none" && !/[\\/]/.test(n) && !/^\.{1,2}$/.test(n) ? `/characters/${encodeURIComponent(n)}` : "";
	return {
		title: t?.name || "ST-GaL",
		cover: r
	};
}
function Xr(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null) {
		let t = Jr(e);
		return (Array.isArray(t?.members) ? t.members : []).map((e) => n.find((t) => t.avatar === e)).filter((e) => !!e?.name);
	}
	let r = t.characterId == null ? void 0 : n[Number(t.characterId)];
	return r?.name ? [r] : typeof t.name2 == "string" && t.name2 ? [{ name: t.name2 }] : [];
}
function Zr(e) {
	return Xr(e).map((e) => e.name);
}
function Qr(e) {
	return Xr(e).map((e) => {
		let t = e.data?.extensions?.stgal?.worldview;
		return typeof t == "string" ? t : "";
	});
}
function $r(e) {
	return e.默认 || Object.values(e).find(Boolean);
}
function ei(e, t, n, r, i, a) {
	let o = e?.frames, s = o?.[rn(t, n, r)];
	return {
		author: s ?? o?.[rn(t, n)],
		base: s ? i : a || i
	};
}
function ti(e = {}) {
	let t = I([]), n = I(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
	function o() {
		let e = Qt, n = [], r = [];
		for (let i of t.value) e = Xt(e, i.moodGroups), n = Xt(n, i.timeGroups), r = Xt(r, i.weatherGroups);
		return {
			moodGroups: e,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function s(e) {
		let n = [];
		for (let t of e) {
			let e = await yn(t);
			e && n.push(e);
		}
		a.clear(), t.value = n;
	}
	function c(e, t) {
		n.value;
		let o = mn(t);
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
		} : (i.has(s) || (i.add(s), Sn(e.characterName, o).then((e) => {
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
			let t = Ir(n.library, e);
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
		return $t(e, o().moodGroups) ?? e;
	}
	function f(e, t, n) {
		let r = n ? e.library.characterOutfits[t]?.[n]?.moods : e.library.characters[t];
		if (!r) return null;
		let i = $r(r);
		if (!i) return null;
		let a = rn(t, n);
		return {
			pack: e,
			key: a,
			character: t,
			outfit: n,
			slots: r,
			base: i,
			id: Jt(e.characterName, a)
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
			let t = Rr(a.library, i, e, n, r);
			if (t.ref) {
				let e = f(a, t.character, t.outfit), n = c(a, t.ref), { author: r, base: i } = ei(a.library, t.character, t.outfit, t.slot, t.ref, e?.base), o = i === t.ref ? n.url : c(a, i).url;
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
			library: Kr(qr(t.value.map((e) => e.library)), r, De())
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
			let i = Ur(r, t, e);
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
			let i = Ur(r, t, e);
			if (!i.ref) continue;
			let a = mn(i.ref);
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
		} : c(i, pn + n.slice(r + 1));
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
var ni = "ST-GaL", ri = 1, ii = 0, ai = 40, oi = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function si(e) {
	return e.length > ai ? `${e.slice(0, ai).join("、")}等` : e.join("、");
}
function ci(e, t = []) {
	let n = [];
	for (let t of e) {
		let e = t.library;
		for (let [t, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[t] ?? {}), o = e.characterAliases[t] ?? [], s = `- ${t}`;
			o.length && (s += `（又称${si(o)}）`), i.length && (s += `：表情 ${si(i)}`), a.length && (s += `；服装 ${si(a)}`), n.push(s);
		}
		for (let [t, r] of Object.entries(e.characterOutfits)) e.characters[t] || n.push(`- ${t}：服装 ${si(Object.keys(r))}`);
	}
	let r = [...new Set([...e.flatMap((e) => Object.keys(e.library.scenes)), ...t].filter((e) => e !== "默认"))], i = [];
	return n.length && i.push("可用角色立绘（优先使用列出的名字与表情）：", ...n), r.length && i.push(`可用场景：${si(r)}`), i.join("\n");
}
function li(e, t = h, n = []) {
	let r = ci(e, n);
	return [
		oi,
		Ee(t),
		r
	].filter(Boolean).join("\n");
}
function ui(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = ke({
		card: Qr(e),
		packs: n.map((e) => e.worldview),
		manual: t.worldview
	}).id, a = t.defaultBackgrounds ? Object.keys(Kr(qr(n.map((e) => e.library)), i, "").scenes) : [], o = t.enabled && t.prompt.enabled ? li(n, i, a) : "";
	r.setExtensionPrompt(ni, o, ri, t.prompt.depth, !1, ii);
}
// src/prompt/sync.ts
async function di(e, t) {
	let n = [];
	for (let t of Zr(e)) try {
		let e = await yn(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	ui(e, t, n);
}
function fi(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void di(e, t)), di(e, t);
}
function pi(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function mi(e, t, n) {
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
var hi = [
	[],
	[50],
	[22, 78],
	[
		18,
		50,
		82
	]
];
function gi(e, t, n = !1) {
	return t ? e === "adv" ? hi[t] : t === 1 ? n ? [50] : [20] : n ? [26, 74] : [13.5, 86.5] : [];
}
function _i(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function vi(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function yi(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(vi(n)) : n.index > t && a.push(vi(n)) : n.floor === r - 1 && n.index < t && i.push(vi(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: ae(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function bi(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function xi(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function Si(e) {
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
function Ci(e) {
	let t = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (!n(r)) continue;
		let e = t.get(r.floor);
		e ? e.push(r.index) : t.set(r.floor, [r.index]);
	}
	return t;
}
function wi(e, t, r, i = -1, a = Ci(e)) {
	let o = e[t];
	if (!o || !n(o)) return null;
	let s = a.get(o.floor) ?? [], c = s.indexOf(t);
	if (c < 0) return null;
	let l = o.floor === i ? void 0 : r(o.floor);
	return {
		floor: o.floor,
		page: c,
		total: s.length,
		head: bi(Si(o)),
		hash: l === void 0 ? "" : xi(l)
	};
}
function Ti(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function Ei(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function Di(e, t, n, r = Ci(e)) {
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
	let o = r.get(a), s = o.map((t) => bi(Si(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && xi(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var Oi = "stgal.reading:", ki = "stgal_reading", Ai = "quick";
function ji() {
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
function Mi(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function Ni(e) {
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
function Pi(e) {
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
var Fi = /^(https?:|\/|user\/|cg:|pack:)/;
function Ii(e) {
	let t = Pi(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && Fi.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Li = (e, t) => t.at - e.at;
function Ri(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = Ii(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Li).slice(0, 10);
}
function zi(e) {
	let t = ji();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = Pi(n.last), t.far = Pi(n.far);
	let r = Ni(n.read);
	t.read = Mi(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = Ii(n.quick);
	return t.quick = i ? {
		...i,
		key: Ai
	} : null, t.slots = Ri(n.slots), t;
}
var Bi = (e, t) => e ? t && t.at > e.at ? t : e : t, Vi = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Hi = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function Ui(e, t) {
	let n = zi(e), r = zi(t), i = Ni(n.read);
	for (let e of Ni(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Hi(o.get(e.key), e));
	return {
		v: 1,
		last: Bi(n.last, r.last),
		far: Vi(n.far, r.far),
		read: Mi(i),
		partial: a,
		quick: Hi(n.quick, r.quick),
		slots: [...o.values()].sort(Li).slice(0, 10)
	};
}
function Wi(e, t, n) {
	let r = zi(e), i = (e) => !!(e && e.floor <= t), a = [...Ni(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: Mi(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Gi(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = ji(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = Mi(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(Oi + s, JSON.stringify(n)), o.localWrites++;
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
		return Ii({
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
			if (g(), s = n, c = ji(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(Oi + s);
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
				c = Ui(t, n), n && (u = JSON.stringify(zi(n)));
			}
			return l = Ni(c.read), f++, p();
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
			let t = x(e, Ai, c.quick?.name ?? "");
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
			s && (c = zi(e), l = Ni(c.read), y());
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
var Ki = "stgal.rewind", qi = "已从此处开始新分支，原剧情保留在原聊天", Ji = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", Yi = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Xi = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, Zi = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), Qi = (e) => ({
	ok: !1,
	reason: e,
	text: Xi[e]
});
function $i(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function ea(e) {
	try {
		e?.removeItem(Ki);
	} catch {}
}
async function ta(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = tr(t.host);
	if (!a || !r) return Qi("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return Qi("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return Qi("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return Qi("swipe-changed");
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
			seed: Wi(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Ki, JSON.stringify(i));
	} catch {
		return ea(r), Qi("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return ea(r), Qi("branch-failed");
	let f = $i(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Ki, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function na(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = $i(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (ea(n), null) : Zi(e, String(r.from ?? "")) || r.branch && !Zi(e, r.branch) ? null : (ea(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function ra(e) {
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
var ia = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), aa = "stgal.index.group";
function oa(e) {
	return ia.some(([t]) => t === e) ? e : "place";
}
function sa(e = globalThis.localStorage) {
	try {
		return oa(e?.getItem(aa));
	} catch {
		return "place";
	}
}
function ca(e, t = globalThis.localStorage) {
	try {
		t?.setItem(aa, e);
	} catch {}
}
var la = Object.freeze({
	chapter: 34,
	floor: 56
}), ua = (e) => String(e).padStart(2, "0");
function da(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${ua(t.getMonth() + 1)}-${ua(t.getDate())}`;
}
function fa(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? da(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : da(n);
}
function pa(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function ma(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? pa(e.day, n) : "" : t === "place" ? e.place : "";
}
function ha(e, t, n = /* @__PURE__ */ new Set(), r = da(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = ma(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function ga(e, t = la) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function _a(e, t, n, r, i = 8) {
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
function va(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function ya(e, t, n, r = da(Date.now())) {
	let i = ha(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function ba(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function xa(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/stage/dice-check.ts
var Sa = "meta:检定结果";
function Ca(e) {
	let t = e;
	return !!t && typeof t.getAttributeValue == "function" && typeof t.checkByCharacter == "function" && typeof t.contest == "function";
}
var wa = {
	普通: 0,
	困难: 1,
	极难: 2
}, Ta = [
	1,
	2,
	5
], Ea = /^(发起方(?:成功|胜|失败|败|负)|平局)$/;
function Da(e) {
	return String(e ?? "").replace(/^[\s"'`“”‘’「」『』]+|[\s"'`“”‘’「」『』]+$/g, "").replace(/[[\]【】()（）]/g, " ").replace(/[，,；;]\s*/g, " ").replace(/[\s　]+/g, " ").trim().replace(/^对抗(?:检定)?\s*[:：]\s*/, "对抗 ").replace(/^对抗检定\s+/, "对抗 ").replace(/^普通检定\s*[:：]?\s*/, "检定 ").replace(/^检定\s*[:：]\s*/, "检定 ");
}
function Oa(e) {
	let t = {};
	return {
		rest: e.replace(/(\S+?)\s*[=＝]\s*(\S+)/g, (e, n, r) => (t[n] = r, " ")).replace(/\s+/g, " ").trim(),
		params: t
	};
}
function ka(e) {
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
function Aa(e, t) {
	for (let [n, r] of Object.entries(e)) {
		if (n === "奖惩") return "奖惩骰需要本地掷骰，骰子系统的公开接口不支持";
		if (/^dc$/i.test(n)) return "DC（d20）检定需要本地掷骰与战斗六维，新版不支持";
		if (!t.includes(n)) return `无法识别的参数：${n}=${r}`;
		if (n === "难度" && !(r in wa)) return `难度只写 普通/困难/极难：${r}`;
		if (n === "平局" && !Ea.test(r)) return `平局只写 发起方成功/发起方失败/平局：${r}`;
	}
	return null;
}
function ja(e) {
	let t = Da(e);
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
		let { rest: e, params: n } = Oa(t.slice(3)), r = Aa(n, ["难度"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = ka(e);
		return i ? {
			kind: "check",
			actor: i,
			difficulty: wa[n.难度 ?? "普通"] ?? 0
		} : {
			kind: "invalid",
			reason: "普通检定命令格式应为：检定 <角色> <属性>"
		};
	}
	if (t.startsWith("对抗 ")) {
		let { rest: e, params: n } = Oa(t.slice(3)), r = Aa(n, ["难度", "平局"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = e.replace(/\s*[VvＶｖ][SsＳｓ]\s*/g, " vs ").replace(/\s+(?:对|对抗)\s+/g, " vs ").split(/\s+vs\s+/i), a = i.length === 2 ? ka(i[0]) : null, o = i.length === 2 ? ka(i[1]) : null;
		if (!a || !o) return {
			kind: "invalid",
			reason: "对抗检定命令格式应为：对抗 <角色> <属性> vs <角色> <属性>"
		};
		let s = n.平局 ?? "";
		return {
			kind: "contest",
			left: a,
			right: o,
			difficulty: wa[n.难度 ?? "普通"] ?? 0,
			tieRule: /发起方(?:成功|胜)/.test(s) ? "initiator_win" : s === "平局" ? "tie" : "initiator_lose"
		};
	}
	return {
		kind: "invalid",
		reason: `无法识别的骰子命令：${t}`
	};
}
function Ma(e, t) {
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
var Na = (e, t) => t ? e.replace(/<user>|\{\{user\}\}/gi, t) : e;
function Pa(e, t) {
	let n = null;
	try {
		n = e.getAttributeValue(t.name, t.attribute);
	} catch {
		n = null;
	}
	let r = Number(n);
	return n == null || n === "" || !Number.isFinite(r) ? null : r;
}
async function Fa(e, t, n = "") {
	let r = ja(e);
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
			let e = Na(r.actor.name, n), i = Pa(t, r.actor);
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
			let s = Ma(o, i), c = Math.floor(i / Ta[r.difficulty]), l = s.level >= r.difficulty ? s.name : s.level >= 0 ? `失败（${s.name}，未达${r.difficulty === 2 ? "极难" : "困难"}）` : s.name;
			return {
				ok: !0,
				line: `元叙事：${e}发起了【${r.actor.attribute}】检定，1d100=${o}，需≤${c}，【${l}】。`
			};
		}
		let e = Na(r.left.name, n), i = Na(r.right.name, n), a = Pa(t, r.left);
		if (a === null) return {
			ok: !1,
			reason: `未找到 ${e} 的属性「${r.left.attribute}」`
		};
		let o = Pa(t, r.right);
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
		let u = Ma(c, a), d = Ma(l, o), f = u.level > d.level ? "left" : u.level < d.level ? "right" : r.tieRule === "initiator_win" ? "left" : r.tieRule === "tie" ? "tie" : "right", p = f === "left" ? `${e}胜出` : f === "right" ? `${i}胜出` : "双方平局";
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
function Ia(e, t) {
	let n = e.trim(), r = n && !/[。！？!?…]$/.test(n) ? `${n}。` : n;
	if (!t) return r;
	let i = `<${Sa}>\n${t}\n</${Sa}>`;
	return r ? `${r} ${i}` : i;
}
// src/host/acu.ts
var La = () => globalThis.AutoCardUpdaterAPI ?? null;
function Ra() {
	let e = La();
	if (typeof e?.exportTableAsJson != "function") return [];
	try {
		return At(e.exportTableAsJson());
	} catch {
		return [];
	}
}
function za(e) {
	let t = La();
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
function Ba() {
	let e = [
		() => globalThis,
		() => globalThis.top,
		() => globalThis.parent
	];
	for (let t of e) try {
		let e = t()?.AcuDice;
		if (Ca(e)) return e;
	} catch {}
	return null;
}
// src/host/input.ts
var Va = "#send_textarea", Ha = "#send_but";
function Ua(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function Wa(e, t, n = document) {
	let r = n.querySelector(Va);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(Ha);
		return t ? (Ua(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return Ua(r, e), { ok: !0 };
}
function Ga(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var Ka = [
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
], qa = Ka.flatMap((e) => [...e.tabs]), Q = I({
	open: !1,
	tab: "look",
	closeReader: !1
}), Ja = I(0), Ya = I(0), Xa = I(0), Za = I(0);
function Qa(e = {}) {
	let t = Q.value;
	Q.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function $a() {
	let { closeReader: e } = Q.value;
	return Q.value = {
		...Q.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/reading/playback.ts
var eo = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), to = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), no = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), ro = Object.freeze({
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
}), io = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), ao = "stgal.playback";
function oo() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var so = (e, t) => e.some(([e]) => e === t);
function co(e) {
	let t = e && typeof e == "object" ? e : {}, n = oo();
	return {
		typeSpeed: so(eo, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: so(no, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: so(io, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function lo(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(ao);
		return co(t ? JSON.parse(t) : null);
	} catch {
		return oo();
	}
}
var uo = I(lo());
function fo(e, t = globalThis.localStorage) {
	let n = co({
		...uo.value,
		...e
	});
	uo.value = n;
	try {
		t?.setItem(ao, JSON.stringify(n));
	} catch {}
	return n;
}
function po(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function mo(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function ho(e, t) {
	let n = ro[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function go(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function _o(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/sprite-probe.ts
var vo = 1500, yo = cn(/* @__PURE__ */ new Map()), bo = /* @__PURE__ */ new Set();
async function xo(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, vo))]), !t.naturalWidth || !t.naturalHeight) return {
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
			feet: Ut(fe(e, 48, r)),
			head: o(e, 48, r),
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
function So(e) {
	return e ? yo.get(e) || (bo.has(e) || (bo.add(e), xo(e).then((t) => {
		yo.set(e, t);
	}).finally(() => bo.delete(e))), null) : null;
}
// src/ui/sprite-stage.ts
var Co = "cubic-bezier(.2,.7,.3,1)", wo = 180;
function To() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function Eo(e, t) {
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
function Do(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, o = G(() => (Ya.value, n.sprite)), s = () => !!r.skip.value || To(), c = G(() => t.current.value?.event ?? null), l = G(() => {
		let e = c.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), d = G(() => po(c.value ?? void 0)), p = G(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), m = a === "nvl" ? t.nvlCast : t.cast, h = G(() => {
		let e = m.value, n = gi(a, e.length, a === "nvl" && t.nvlStacked.value);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: _i(n[t])
		}));
	});
	function g(e) {
		return h.value.find((t) => t.actor === e)?.x ?? null;
	}
	function _(e) {
		return ee(e, l.value, d.value, t.assets.aliasesOf(e));
	}
	let v = G(() => {
		let e = o.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function y(e) {
		if (!e) return {};
		let r = g(e), i = p.value, s = i ? g(i) : null, c = _(e), l = oe(e), u = a === "nvl";
		Ya.value;
		let d = t.spriteImage(e), m = d?.group, h = So(d?.baseUrl ?? null), v = u ? t.nvlStacked.value || t.stageSize.value.height < 520 ? "compact" : "nvl" : "adv", y = o.value.plantFeet ? h?.feet ?? 0 : 0;
		return {
			...nn(h, d?.author, m ? n.reader.frames[m.id] : void 0, n.reader.edges, v, o.value.plantFeet),
			"--stgal-seat-x": String(r ?? 50),
			"z-index": c === "speaker" ? "3" : c === "called" ? "2" : "1",
			"--igs-sprite-dim": f(c, t.grade.value),
			"--igs-sprite-lean": `${r != null && e !== i ? b(r, s) : 0}deg`,
			"--igs-cast-breathe": `${l.period}s`,
			"--igs-cast-breathe-delay": `${l.delay}s`,
			"--igs-sprite-feet": String(y)
		};
	}
	function x(e) {
		let t = h.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	function S(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function w(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!o.value.motion.enterExit || s() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = j(r), a = C(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: Co,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: Co,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function T(e, t) {
		w(e, !0, t);
	}
	function E(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), w(e, !1, t);
	}
	let D = [];
	function O() {
		for (let e of D) try {
			e.cancel();
		} catch {}
		D = [];
	}
	B(() => ({
		cursor: t.cursor.value,
		cast: m.value
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		O();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = c.value, a = l.value;
		if (!a || !i || s()) return;
		let d = !n.cast.includes(a), f = Te({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: d
		}, o.value);
		if (!f) return;
		await kn();
		let p = S(a);
		if (!p || p.hasAttribute("data-stgal-live2d")) return;
		let m = p.querySelector(".stgal-sprite-img") ?? p, h = f.type === "action" ? ie[f.kind] : u, g = Eo(m, h);
		f.type === "action" && p.setAttribute("data-igs-sprite-action", f.kind), g && (D.push(g), g.onfinish = () => {
			h.fill || p.removeAttribute("data-igs-sprite-action");
		});
	}), B(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), B(() => m.value.map((e) => ({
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
			await kn();
			for (let e of n) {
				let t = S(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: wo,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	});
	let k = /* @__PURE__ */ new Map();
	function A() {
		for (let e of [...k.values()]) try {
			e.cancel();
		} catch {}
		k.clear();
	}
	return B(() => h.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!o.value.motion.enterExit || s()) {
			A();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of h.value) {
			let n = S(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await kn();
			for (let [t, n] of e) {
				let e = S(t);
				if (!e || typeof e.animate != "function") continue;
				k.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: Co,
						composite: "add"
					});
					e.setAttribute("data-stgal-moving", ""), k.set(t, n);
					let i = () => {
						k.get(t) === n && (k.delete(t), e.removeAttribute("data-stgal-moving"));
					};
					n.onfinish = i, n.oncancel = i;
				} catch {}
			}
		}
	}), B(() => r.skip.value, (e) => {
		e && A();
	}), On(() => {
		O(), A();
	}), {
		sprite: o,
		seats: h,
		rootAttrs: v,
		spriteStyle: y,
		seatAttrs: x,
		tierOf: _,
		onEnter: T,
		onLeave: E
	};
}
// src/sound/sfx.ts
var Oo = .35, ko = .3, Ao = .005, jo = .6, Mo = .001, No = 80, Po = .04, Fo = ["pointerdown", "keydown"], Io = null, Lo = null, Ro = null, zo = /* @__PURE__ */ new Map(), Bo = /* @__PURE__ */ new Set(), Vo = -1e400;
function Ho() {
	if (Lo && Lo.state !== "closed") return Lo;
	let e = globalThis.AudioContext ?? globalThis.webkitAudioContext;
	if (!e) return null;
	try {
		Lo = new e({ latencyHint: "playback" });
	} catch {
		return null;
	}
	return Ro = null, zo.clear(), Lo;
}
function Uo() {
	Lo?.state === "suspended" && document.visibilityState !== "hidden" && Lo.resume().catch(() => {});
}
function Wo() {
	document.visibilityState === "hidden" && Go();
}
function Go() {
	for (let e of [...Bo]) e.stop();
}
function Ko(e) {
	if (!Io) {
		if (Io = e, e.sound.enabled) {
			let t = Ho();
			if (Uo(), t && e.sound.typing.enabled) for (let n of ["dialogue", "narration"]) {
				let r = jt[e.sound.typing[n]];
				"sample" in r && ns(t, r.sample);
			}
		}
		for (let e of Fo) document.addEventListener(e, Uo, !0);
		document.addEventListener("visibilitychange", Wo);
	}
}
function qo() {
	if (Io) {
		Io = null, Go();
		for (let e of Fo) document.removeEventListener(e, Uo, !0);
		document.removeEventListener("visibilitychange", Wo);
	}
}
function Jo(e) {
	return Io ? Tt(Io.sound, e, {
		readerOpen: !0,
		hidden: document.visibilityState === "hidden",
		reducedMotion: To()
	}) : 0;
}
function Yo(e) {
	if (Ro) return Ro;
	let t = e.sampleRate || 44100;
	Ro = e.createBuffer(1, t, t);
	let n = Ro.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return Ro;
}
function Xo(e, t) {
	let n = e.createGain();
	return n.gain.value = t, n.connect(e.destination), n;
}
function Zo(e, t, n, r, i, a = 1) {
	let o = [];
	for (let s of n) {
		let n = r + s.start, c = s.gain * i, l = s.attack ?? Ao, u = e.createGain();
		u.gain.setValueAtTime(0, n), u.gain.linearRampToValueAtTime(c, n + l), u.gain.exponentialRampToValueAtTime(Math.max(1e-6, c * Mo), n + s.duration), u.connect(t);
		let d = s.duration * (s.sweep ?? jo), f;
		if (s.wave === "noise") {
			let t = e.createBufferSource();
			t.buffer = Yo(e), t.loop = !0;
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
function Qo(e, t, n) {
	let r = Jo(e);
	if (!(r > 0)) return null;
	let i = Ho();
	if (!i) return null;
	Uo();
	let a = Xo(i, r), o = [], s = !1, c = null, l = { stop() {
		if (!s) {
			s = !0, c && clearTimeout(c), Bo.delete(l);
			for (let e of o) try {
				e.stop();
			} catch {}
			try {
				a.disconnect();
			} catch {}
		}
	} };
	Bo.add(l);
	let u = i.currentTime + .01;
	return Promise.resolve(t(i, a, u)).then((e) => {
		o = e, s ? l.stop() : c = setTimeout(() => {
			c = null, l.stop();
		}, (n + .2) * 1e3);
	}, () => l.stop()), l;
}
var $o = (e) => e.reduce((e, t) => Math.max(e, t.start + t.duration), 0);
function es(e) {
	if (e === "hover") {
		let e = performance.now();
		if (e - Vo < No) return null;
		Vo = e;
	}
	let t = Ye[lt(ve.value)][e];
	return Qo("ui", (e, n, r) => Zo(e, n, t, r, Oo), $o(t));
}
function ts(e) {
	let t = He[e];
	return Qo("fx", (e, n, r) => Zo(e, n, t, r, Oo), $o(t));
}
function ns(e, t) {
	let n = zo.get(t);
	return n || (n = fetch(`${De()}assets/audio/typewriter-${t}.ogg`).then((e) => e.ok ? e.arrayBuffer() : Promise.reject(Error(String(e.status)))).then((t) => e.decodeAudioData(t)).catch(() => null), zo.set(t, n)), n;
}
function rs(e, t, n) {
	let r = _t(e, t);
	if (!r.length || !Io) return null;
	let i = jt[Io.sound.typing[n]];
	return Qo("typing", async (e, t, n) => {
		let a = () => 1 + (Math.random() * 2 - 1) * Po;
		if ("partials" in i) return r.flatMap((r) => Zo(e, t, i.partials, n + r / 1e3, ko, a()));
		let o = await ns(e, i.sample);
		if (!o) return [];
		let s = n;
		return r.filter((t) => s + t / 1e3 > e.currentTime).map((n) => {
			let r = e.createBufferSource();
			return r.buffer = o, r.playbackRate.value = (i.rate ?? 1) * a(), r.connect(t), r.start(s + n / 1e3), r;
		});
	}, r[r.length - 1] / 1e3 + .3);
}
// src/ui/reader-store.ts
var is = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function as(e) {
	return !e || !is.has(e.kind);
}
function os(e) {
	return Gi({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => tr(e),
			read: () => e.ctx().chatMetadata?.[ki],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[ki] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[ki] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function ss(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var cs = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", ls = "已找回最接近的位置", us = "10/10";
function ds(t, r, i = os(t)) {
	let a = un([]), o = /* @__PURE__ */ new Map(), s = un([]), c = /* @__PURE__ */ new Map(), u = (e) => o.get(e), f = I(-1), p = I(r.layout), m = I({
		width: 0,
		height: 0
	}), h = G(() => (Za.value, pe(r.reader.autoLog, m.value.width))), g = G(() => h.value ? "log" : p.value), _ = () => (Za.value, r.reader.perTap), v = I(!0), y = ti({ defaults: () => {
		Ya.value;
		let e = b.value;
		return r.defaultBackgrounds ? e : null;
	} }), b = G(() => (Ya.value, y.packs.value, ke({
		card: Qr(t),
		packs: y.worldviews(),
		manual: r.worldview
	}).id)), x = un(/* @__PURE__ */ new Map()), S = I(0), C = I(0), w = I(null), T = I(0), E = I("");
	function D() {
		w.value ? et() : E.value = "";
	}
	let O = !1, ee = null, k = G(() => f.value >= 0 ? a.value[f.value] ?? null : null), A = G(() => Ci(a.value)), j = G(() => wi(a.value, f.value, u, -1, A.value)), te = G(() => {
		let e = j.value;
		if (!e) return null;
		let t = s.value;
		for (let n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.floor <= e.floor) return r;
		}
		return null;
	}), re = G(() => new Set(a.value.filter((e) => e.isUser).map((e) => e.floor))), ie = (e) => {
		let t = j.value;
		return t ? Ei(A.value, t.floor, e, (e) => re.value.has(e)) : -1;
	}, oe = G(() => (j.value?.page ?? 0) <= 0), se = G(() => !j.value || j.value.page >= j.value.total - 1), ce = G(() => ie(-1) >= 0), le = G(() => ie(1) >= 0);
	function ue() {
		if (!O || E.value) return;
		let e = wi(a.value, f.value, u, er(t), A.value);
		e && (i.note({
			...e,
			streaming: e.floor === er(t)
		}), C.value++);
	}
	function de() {
		O = !0;
	}
	let fe = G(() => ae(a.value, f.value)), me = G(() => M(a.value, f.value) < 0), he = G(() => ne(a.value, f.value) < 0), _e = G(() => pi(m.value.width, m.value.height)), ve = G(() => a.value.map((e) => e.event)), ye = G(() => {
		let e = [...new Set(y.spriteGroups().map((e) => e.character))].map((e) => ({
			name: e,
			labels: [e, ...y.aliasesOf(e)]
		}));
		return (t) => e.filter((e) => Se(t, e.labels)).map((e) => e.name);
	}), be = G(() => mi(ve.value, _e.value, ye.value)), xe = G(() => be.value[f.value] ?? []), Ce = G(() => mi(ve.value, "nvl", ye.value)), we = G(() => Ce.value[f.value] ?? []), Te = G(() => {
		let { width: e, height: t } = m.value;
		return e > 0 && (e < 560 || t >= e);
	}), Ee = [], De = I(0);
	function Oe(e) {
		let t = e.event;
		if (t.kind !== "say" && t.kind !== "thought") return "center";
		let n = Ce.value[e.index], r = gi("nvl", n.length, Te.value)[n.indexOf(t.character)], i = r === void 0 ? "center" : _i(r);
		return m.value.width ? Ee[e.index] ??= i : i;
	}
	let Ae = G(() => a.value.filter(n)), je = G(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= f.value && t < a.value.length; t++) {
			let n = a.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let r = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || r?.mood || "",
				outfit: n.outfit || r?.outfit || _r(n.character)
			});
		}
		return e;
	});
	function Me(e) {
		if (!e) return null;
		let t = je.value.get(e);
		return y.sprite(e, t?.mood ?? "", t?.outfit ?? "");
	}
	function Ne(e) {
		return Me(e)?.url ?? null;
	}
	function Pe(e, t) {
		let n = je.value.get(e)?.outfit ?? "", { url: r, group: i, baseUrl: a, author: o } = y.sprite(e, t, n), s = !!(r && t && r !== y.sprite(e, "", n).url);
		return {
			url: r,
			outfit: i?.outfit ?? n,
			own: s,
			baseUrl: a,
			author: o
		};
	}
	let Fe = {
		url: null,
		timed: !1,
		scene: N
	}, Ie = G(() => {
		let e = y.background(fe.value);
		return e.pending || (Fe = {
			url: e.url,
			timed: e.timed,
			scene: fe.value
		}), Fe;
	}), Le = G(() => Ie.value.url), Re = G(() => {
		Ya.value;
		let e = Ie.value;
		return ge({
			settings: r.scene.grade,
			...e.scene,
			timedBackground: e.timed
		});
	});
	function ze(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: x.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function Be(e) {
		let n = ze(e);
		if (!n) return null;
		S.value;
		let r = hr(t, n);
		return {
			target: n,
			url: r ? dr(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: pr.get(rr(n)) ?? null
		};
	}
	async function Ve(e) {
		let n = ze(e);
		if (n) try {
			await cr(t, r, n, yi(a.value, e.index));
		} finally {
			S.value++;
		}
	}
	let He = un(null);
	function Ue(e, t, n) {
		let r = a.value[e];
		He.value = {
			index: e,
			from: t,
			fresh: n && !!r && !Ut(r)
		};
	}
	function We(e, t = !1) {
		e < 0 || e >= a.value.length || (E.value = "", de(), w.value = null, Jt.value = -1, Yt.value = -1, Xt.value = null, Ue(e, f.value, t), f.value = e, v.value = M(a.value, e) < 0, ue());
	}
	function Ge() {
		return g.value === "log" ? d(a.value, f.value, _()) : M(a.value, f.value);
	}
	function Ke(e = !1) {
		let t = Ge();
		t >= 0 ? (We(t, !0), e || es("page")) : (de(), v.value = !0);
	}
	function qe() {
		let e = g.value === "log" ? l(a.value, f.value, _()) : ne(a.value, f.value);
		e >= 0 && (We(e), es("page")), v.value = !1;
	}
	function Ye() {
		let e = ie(-1);
		e >= 0 && We(Ti(A.value, e, "first"));
	}
	function Xe() {
		let e = ie(1);
		e >= 0 && We(Ti(A.value, e, "first"));
	}
	function Ze() {
		let e = j.value;
		e && We(Ti(A.value, e.floor, "first"));
	}
	function Qe() {
		let e = j.value;
		e && We(Ti(A.value, e.floor, "last"));
	}
	function $e() {
		We(rt(a.value)), v.value = !0;
	}
	function et() {
		let e = w.value;
		e && We(e.index);
	}
	function tt() {
		w.value && (w.value = null, de(), ue());
	}
	function it(e) {
		p.value = e, r.layout = e, P(t);
	}
	async function ot() {
		await y.load(Zr(t));
		let e = await $n(t), n = wi(a.value, f.value, u, er(t), A.value), l = tr(t), d = l !== ee, p = x.value;
		x.value = new Map(e.map((e) => [e.index, e.swipeId]));
		let m = [...e].reverse().find((e) => !e.isSystem);
		Wt.value = m ? {
			index: m.index,
			isUser: m.isUser
		} : null, Gt.value = er(t) >= 0 || Ga(), Kt.value = Ra(), o = new Map(e.filter((e) => !e.missing).map((e) => [e.index, e.text])), c = new Map(e.map((e) => [e.index, fa(e.sendDate)])), S.value++;
		let h = e.filter((e) => !e.isSystem).map((e) => {
			let t = nr(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = y.canonicalName(e.character));
			return t;
		});
		s.value = h.flatMap(({ floor: e, cardStatus: t }) => t ? [{
			floor: e,
			text: t
		}] : []);
		let g = at(h), _ = 0;
		if (!d) for (; _ < Ee.length && _ < g.length;) {
			let e = a.value[_], t = g[_];
			if (e.floor !== t.floor || p.get(e.floor) !== x.value.get(t.floor) || e.event.kind !== t.event.kind) break;
			let n = t.event;
			if (n.kind === "scene" && e.event.kind === "scene" && e.event.location !== n.location || (n.kind === "say" || n.kind === "thought") && (e.event.kind === "say" || e.event.kind === "thought") && (e.event.character !== n.character || !n.text.startsWith(e.event.text))) break;
			_++;
		}
		if (Ee.length = _, d) {
			E.value = "", De.value++, ee = l, qt.value = "", Jt.value = -1, O = !1, v.value = !0, i.open(l);
			let e = na(l);
			if (e && i.replace(e.seed), C.value++, T.value++, a.value = g, He.value = null, f.value = rt(g), e) {
				let t = Di(g, e.pos, u, A.value);
				t.index >= 0 ? We(t.index) : de(), dt(qi);
				return;
			}
			st(), r.reader.autoHome && !i.last() && j.value?.floor === 0 && !Gt.value && (E.value = "opening");
			return;
		}
		a.value = g;
		let b = rt(g), w = g[b];
		if (w || (E.value = ""), v.value && w && (!n || w.floor > n.floor)) {
			We(Ti(A.value, w.floor, "first"), !0);
			return;
		}
		let D = Di(g, n, u, A.value), k = D.index >= 0 ? D.index : b;
		k !== f.value && (He.value = null), f.value = k, v.value && (v.value = k === b, ue());
	}
	function st() {
		w.value = null;
		let e = i.last(), t = Di(a.value, e, u, A.value), n = j.value?.floor ?? -1;
		t.index < 0 || n < 0 ? de() : t.floor >= n ? (He.value = null, f.value = t.index, v.value = M(a.value, t.index) < 0, de()) : w.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function ct() {
		i.flush();
	}
	let lt = I(null), ut = 0;
	function dt(e) {
		lt.value = {
			id: ++ut,
			text: e
		};
	}
	let ft = I("");
	function mt(e = "floors") {
		ft.value = e;
	}
	function ht() {
		ft.value = "";
	}
	function gt(e) {
		e < 0 || (ht(), We(e));
	}
	function _t() {
		let e = k.value;
		if (!e) return "";
		for (let n = f.value; n >= 0; n--) {
			let r = a.value[n];
			if (!r || r.floor !== e.floor) break;
			if (r.event.kind !== "image") continue;
			let i = ze(r), o = i ? hr(t, i) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return y.backgroundRef(fe.value);
	}
	function vt() {
		let e = j.value;
		return e ? {
			floor: e.floor,
			page: e.page,
			head: e.head,
			hash: e.floor === er(t) ? "" : e.hash,
			thumb: _t(),
			place: fe.value.location,
			swipe: x.value.get(e.floor) ?? null
		} : null;
	}
	let yt = G(() => (T.value, i.quick())), bt = G(() => (T.value, i.slots()));
	function xt() {
		T.value++, C.value++;
	}
	function St() {
		let e = vt(), t = e ? i.quickSave(e) : null;
		return xt(), dt(t?.ok ? `已快速存档：${ss(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function Ct(e) {
		let t = vt();
		if (!t) return dt("存档失败：当前没有可存的位置"), null;
		let n = i.saveSlot(t, e);
		return xt(), n.ok ? dt(e ? `已覆盖：${n.slot.name || ss(n.slot)}` : `已存档：${ss(n.slot)}`) : dt(n.reason === "full" ? `档位已满（${us}），请覆盖或删除旧档` : "存档失败"), n.ok ? n.slot : null;
	}
	function Tt(e, t) {
		let n = i.renameSlot(e, t);
		return xt(), n;
	}
	function Et(e) {
		let t = i.removeSlot(e);
		return xt(), t && dt("已删除存档"), t;
	}
	function Dt(e) {
		if (!e) return dt("还没有快速存档"), !1;
		let t = Di(a.value, e, u, A.value);
		if (t.index < 0) return dt("当前聊天没有可演出的内容"), !1;
		gt(t.index);
		let n = [];
		t.reason !== "exact" && n.push(ls);
		let r = x.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && r != null && r !== e.swipe && n.push(cs), n.length && dt(n.join("；")), !0;
	}
	function Ot() {
		return Dt(i.quick());
	}
	let kt = I(!1);
	async function At(e, n = !1) {
		kt.value = !0;
		try {
			let r = await ta(e, {
				host: t,
				data: () => i.data(),
				useCurrentSwipe: n
			});
			return r.ok && ht(), r;
		} finally {
			kt.value = !1;
		}
	}
	function jt(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function Mt(e) {
		return e ? e.startsWith("cg:") ? dr(e.slice(3)) : y.imageUrl(e).url : null;
	}
	let Nt = G(() => {
		let e = [], t = "", n = -1;
		for (let r of a.value) r.event.kind === "scene" ? r.event.location && (t = r.event.location) : r.event.kind !== "bgm" && r.floor !== n && (n = r.floor, e.push({
			floor: r.floor,
			isUser: r.isUser,
			place: t,
			day: c.get(r.floor) ?? ""
		}));
		return e;
	}), Pt = null, Ft = /* @__PURE__ */ new Map();
	function It(e) {
		Pt !== a.value && (Ft.clear(), Pt = a.value);
		let t = Ft.get(e);
		if (t) return t;
		let n = A.value.get(e) ?? [], r = "", i = "";
		for (let e of n) {
			let t = ra(a.value[e]);
			if (!r && t.label && (r = t.label), !i && t.text && (i = t.text), r && i) break;
		}
		let o = n.length ? a.value[n[0]] : void 0, s = {
			speaker: r || o?.speaker || "",
			text: i.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return Ft.set(e, s), s;
	}
	function Lt(e) {
		return (A.value.get(e) ?? []).map((e, t) => {
			let n = a.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...ra(n)
			};
		});
	}
	function Rt(e) {
		return C.value, i.floorState(e);
	}
	function zt(e) {
		C.value;
		let t = (A.value.get(e) ?? []).findIndex((t, n) => !i.isPageRead(e, n));
		return t < 0 ? 0 : t;
	}
	let Bt = G(() => (C.value, ba(Nt.value, i.far()?.floor ?? null, (e) => i.floorState(e))));
	function Vt(e, t = 0) {
		let n = A.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function Ht(e) {
		let t = Nt.value, n = -1;
		if (e === "resume") n = w.value?.index ?? Di(a.value, i.last(), u, A.value).index;
		else if (e === "first") n = t.length ? Vt(t[0].floor) : -1;
		else if (e === "latest") n = t.length ? Vt(t[t.length - 1].floor) : -1;
		else {
			let e = Bt.value;
			e != null && (n = Vt(e, zt(e)));
		}
		return n < 0 ? !1 : (gt(n), !0);
	}
	function Ut(e) {
		C.value;
		let t = A.value.get(e.floor), n = t ? t.indexOf(e.index) : -1;
		return n >= 0 && i.isPageRead(e.floor, n);
	}
	let Wt = un(null), Gt = I(!1), Kt = un([]), qt = I(""), Jt = I(-1), Yt = I(-1), Xt = un(null), Zt = G(() => {
		Xa.value;
		let e = j.value;
		return e ? pt({
			steps: a.value,
			floor: e.floor,
			rawText: o.get(e.floor),
			settings: r.choices,
			table: e.floor === Wt.value?.index ? Kt.value : [],
			inventory: Zn.value?.inventory ?? []
		}) : null;
	});
	function Qt(e) {
		let t = [
			...e.options,
			...e.quick,
			...e.items.map((e) => e.name)
		];
		return `${e.floor}:${x.value.get(e.floor) ?? 0}:${t.join("")}`;
	}
	let $t = G(() => {
		let e = Zt.value, t = j.value, n = Wt.value;
		return !e || !t || !n || !Je({
			floor: t.floor,
			atFloorEnd: se.value,
			latestFloor: n.index,
			latestIsUser: n.isUser,
			generating: Gt.value
		}) || qt.value === Qt(e) || Jt.value === f.value ? null : e;
	}), en = G(() => $t.value ? e($t.value) : []), tn = G(() => wt(xe.value, String(t.ctx().name1 ?? "")));
	function nn() {
		return $t.value ? (Yt.value = -1, Xt.value ? (Xt.value = null, !0) : (Jt.value = f.value, !0)) : !1;
	}
	function rn(e) {
		let t = en.value.length;
		return !t || Xt.value ? !!t : (Yt.value = Yt.value < 0 ? e > 0 ? 0 : t - 1 : (Yt.value + e + t) % t, !0);
	}
	function an(e, t, n = !1) {
		let i = n ? "fill" : r.choices.clickAction, a = Wa(t, i);
		return a.ok ? (qt.value = Qt(e), Yt.value = -1, Xt.value = null, i === "fill" && dt(n ? "已填入输入框，补上要交给的人再发送" : "已填入酒馆输入框"), !0) : (dt(`选项没有发出：${a.reason}`), !1);
	}
	async function on(e, n, r) {
		let i = `${n} ${r}`, a = Ba();
		if (!a) {
			dt("骰子系统未就绪，已按原命令发送"), an(e, i);
			return;
		}
		qt.value = Qt(e);
		let o = await Fa(r, a, String(t.ctx().name1 ?? ""));
		o.ok ? an(e, Ia(n, o.line)) : (dt(`检定未执行：${o.reason}，已按原命令发送`), an(e, i));
	}
	function F(e) {
		let t = $t.value, n = en.value[e];
		return !t || !n || Xt.value ? !1 : n.kind === "items" ? (es("confirm"), Xt.value = { item: null }, Yt.value = -1, !0) : (es("confirm"), n.kind === "option" && n.dice ? (on(t, n.text, n.dice), !0) : an(t, n.text));
	}
	function sn(e) {
		$t.value && (es("confirm"), Xt.value = e === null && !Xt.value?.item ? null : { item: e });
	}
	function cn(e, t = "") {
		let n = $t.value, r = Xt.value?.item;
		return !n || !r ? !1 : (es("confirm"), an(n, nt(e, r, t), e === "give" && !t));
	}
	return {
		home: E,
		continueReading: D,
		steps: a,
		cursor: f,
		layout: g,
		chosenLayout: p,
		autoLog: h,
		stageSize: m,
		follow: v,
		arrival: He,
		current: k,
		scene: fe,
		cast: xe,
		castCapacity: _e,
		nvlCast: we,
		nvlStacked: Te,
		visibleSteps: Ae,
		nvlSide: Oe,
		chatEpoch: De,
		atEnd: me,
		atStart: he,
		position: j,
		cardStatus: te,
		atFloorStart: oe,
		atFloorEnd: se,
		hasPrevTurn: ce,
		hasNextTurn: le,
		assets: y,
		worldview: b,
		looks: je,
		spriteImage: Me,
		spriteUrl: Ne,
		avatarImage: Pe,
		backgroundUrl: Le,
		grade: Re,
		cgView: Be,
		generateCgAt: Ve,
		go: We,
		next: Ke,
		nextTarget: Ge,
		prev: qe,
		prevTurn: Ye,
		nextTurn: Xe,
		firstPage: Ze,
		lastPage: Qe,
		jumpToEnd: $e,
		setLayout: it,
		refresh: ot,
		progress: i,
		readVersion: C,
		resumeOffer: w,
		acceptResume: et,
		dismissResume: tt,
		flushProgress: ct,
		isStepRead: Ut,
		notice: lt,
		notify: dt,
		indexTab: ft,
		openIndex: mt,
		closeIndex: ht,
		jumpTo: gt,
		quickSlot: yt,
		saveSlots: bt,
		saveInput: vt,
		indexFloors: Nt,
		floorSummary: It,
		recallLines: Lt,
		floorState: Rt,
		farUnreadFloor: Bt,
		floorStart: Vt,
		indexJump: Ht,
		pagesByFloor: A,
		quickSave: St,
		quickLoad: Ot,
		saveToSlot: Ct,
		renameSlot: Tt,
		removeSlot: Et,
		loadSlot: Dt,
		thumbUrl: Mt,
		rewind: At,
		rewinding: kt,
		floorRewindTarget: jt,
		latestFloor: Wt,
		generating: Gt,
		tableChoices: Kt,
		choiceSet: Zt,
		choices: $t,
		entries: en,
		giveTo: tn,
		itemPanel: Xt,
		choiceFocus: Yt,
		collapseChoices: nn,
		moveChoiceFocus: rn,
		choose: F,
		openItem: sn,
		itemAction: cn
	};
}
// src/ui/playback.ts
var fs = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), ps = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function ms(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? ps, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = I(null), s = null, c = 0, l = 0, u = null;
	function d() {
		s != null && i.clear(s), s = null, u?.stop(), u = null;
	}
	function f() {
		return po(t.current.value?.event);
	}
	function p() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = mo(f()), r = go(i.now() - c, l, n);
		r >= n ? (o.value = null, u = null) : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(p, Math.max(16, l)));
	}
	function m() {
		d(), o.value = null;
		let e = t.current.value;
		l = to[uo.value.typeSpeed], e && l > 0 && !y.value && !a() && (mo(po(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, u = rs(po(e.event), l, e.event.kind === "narration" ? "narration" : "dialogue"), s = i.set(p, Math.max(16, l))));
	}
	function h() {
		return o.value ? (d(), o.value = null, !0) : !1;
	}
	function g(e) {
		let t = po(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : _o(t, n.shown);
	}
	let _ = G(() => o.value !== null && o.value.index === t.cursor.value), v = I(!1), y = I(""), b = I(""), x = null, S = null, C = -1;
	function w() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? er(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function T(e) {
		x != null && i.clear(x), x = i.set(D, e);
	}
	function E() {
		x != null && i.clear(x), x = null, S = null, b.value = "";
	}
	function D() {
		if (x = null, y.value) return ee();
		if (v.value) return O();
	}
	function O() {
		let e = w();
		if (b.value = e, e || _.value) return S = null, T(e ? 200 : 60);
		let n = i.now();
		S ??= n;
		let r = ho(uo.value.autoSpeed, mo(f())) - (n - S);
		if (r > 0) return T(Math.min(200, r));
		S = null, t.next(), T(60);
	}
	function ee() {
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
	function k() {
		v.value ? (v.value = !1, E()) : (j(), v.value = !0, S = null, T(0));
	}
	function A(t) {
		e.hold?.release(), v.value = !1, E(), h(), y.value = t, T(0);
	}
	function j() {
		y.value && (y.value = "", E(), v.value && T(0));
	}
	function M(e = uo.value.skipMode) {
		y.value === e ? j() : A(e);
	}
	function te() {
		y.value ? j() : e.hold?.release() || h() || t.next();
	}
	let ne = B(() => t.cursor.value, (e) => {
		S = null, y.value && e !== C && j(), m();
	}, { flush: "sync" }), re = B(() => uo.value.typeSpeed, (e) => {
		to[e] <= 0 && h();
	});
	function N() {
		ne(), re(), d(), E(), v.value = !1, y.value = "";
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
		toggleAuto: k,
		toggleSkip: M,
		startSkip: A,
		stopSkip: j,
		advance: te,
		dispose: N
	};
}
// src/ui/shortcuts.ts
var hs = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), gs = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), _s = Object.freeze([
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
		keys: hs,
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
]), vs = new Map(_s.flatMap((e) => e.keys.map((t) => [t, e.action]))), ys = {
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
function bs(e) {
	return e.split("+").map((e) => ys[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function xs(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function Ss(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (xs(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = vs.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var Cs = Object.freeze({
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
}), ws = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), $ = I(null);
function Ts(e) {
	return $.value?.draft ?? e.adjust;
}
function Es(e) {
	$.value = {
		draft: JSON.parse(JSON.stringify(e.reader.adjust)),
		pick: null
	};
}
function Ds(e, t, n) {
	let r = $.value;
	r && ($.value = null, n && (t.reader = {
		...t.reader,
		adjust: r.draft
	}, P(e), Za.value++));
}
function Os(e, t) {
	$.value ? Ds(e, t, !0) : Es(t);
}
function ks(e, t) {
	let n = $.value;
	if (!n) return;
	let r = zt(n.draft, e)?.adjust ?? {
		x: 0,
		y: 0,
		z: 1
	};
	n.draft = {
		...n.draft,
		[e.own]: Nt({
			...r,
			...t(r)
		})
	}, n.pick = e;
}
function As() {
	let e = $.value;
	if (!e?.pick) return;
	let t = zt(e.draft, e.pick);
	if (!t) return;
	let { [t.key]: n, ...r } = e.draft;
	e.draft = r;
}
// src/ui/toolbar/buttons.ts
var js = (e) => () => e, Ms = (e) => () => e, Ns = [
	{
		id: "first-turn",
		title: js("目录（续读、跳到某楼、回想、存档）"),
		icon: Ms(Cs.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: js("上一轮"),
		icon: Ms(Cs.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: js("第一页"),
		icon: Ms(Cs.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: js("上一页"),
		icon: Ms(Cs.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: js("下一页"),
		icon: Ms(Cs.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: js("最后一页"),
		icon: Ms(Cs.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: js("下一轮"),
		icon: Ms(Cs.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? Cs.stop : Cs.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : uo.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: Ms(ws.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: js("快速存档"),
		icon: Ms(Cs.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: Ms(Cs.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: js("CG 图库"),
		icon: Ms(ws.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? ws.hideOn : Cs.hide,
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
		icon: js(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? ws.fullscreenExit : ws.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: js("对话框皮肤"),
		icon: Ms(ws.skin)
	},
	{
		id: "profile",
		title: js("人物资料"),
		icon: Ms(ws.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "sprite-edit",
		title: () => $.value ? "保存头像取景" : "调整立绘（拖动、缩放纵向头像的取景）",
		icon: Ms(Cs.spriteEdit),
		available: ({ store: e }) => e.layout.value === "log",
		pressed: () => $.value !== null,
		run: ({ host: e, settings: t }) => Os(e, t)
	},
	{
		id: "settings",
		title: js("设置"),
		icon: Ms(Cs.settings),
		pressed: () => Q.value.open,
		run: () => Q.value.open ? void $a() : Qa()
	}
];
for (let e of Ns) if (!t.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var Ps = new Map(Ns.map((e) => [e.id, e]));
function Fs(e, t) {
	let n = Ps.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Is = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Ls(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Rs(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Ls(n)}</option>`;
	return t(y, "跟随皮肤") + bt.map((e) => t(e.key, e.label)).join("");
}
function zs(e) {
	let t = e.theme, n = T.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Ls(e.name)}</option>`).join("");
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
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Ls(Ae(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${Rs(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${Rs(t.textFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${t.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${t.spriteHeight}%</span>
        </div>
        </details>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内，排在皮肤之后）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Ls(t.customCss)}</textarea>
        </details>
    `;
}
function Bs(e, t, n) {
	t.theme = O({
		...t.theme,
		...n
	}), we(t.theme), P(e);
}
function Vs(e, t, n) {
	let r = (e) => Bs(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", Ae(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var Hs = [
	"id",
	"aria-label",
	"data-act"
], Us = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], Ws = [
	"id",
	"title",
	"data-act"
], Gs = ["innerHTML"], Ks = ["aria-label", "value"], qs = ["value", "title"], Js = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Ys = ["title"], Xs = { "aria-hidden": "true" }, Zs = ["value"], Qs = ["value"], $s = /* @__PURE__ */ W({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = G(() => Ps.get(t.id)), r = G(() => n.value.title(t.ctx)), i = G(() => n.value.pressed?.(t.ctx)), a = G(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			Bs(n, r, { skin: e.target.value });
		}
		return (t, c) => (z(), q(Z, null, [n.value.kind === "layout" ? (z(), q("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: L(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(z(), q(Z, null, V(o, (t) => K("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: a.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, R(t.label), 9, Us)), 64))], 10, Hs)) : n.value.kind === "skin" ? (z(), q("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: L(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [K("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, Gs), K("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: F(ve),
			onChange: s,
			onKeydown: c[0] ||= J(() => {}, ["stop"])
		}, [(z(!0), q(Z, null, V(F(T), (e) => (z(), q("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, R(e.name), 9, qs))), 128))], 40, Ks)], 10, Ws)) : (z(), q("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: L(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: c[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, Js)), e.id === "fullscreen" && e.ctx.fullscreen.active.value ? (z(), q("label", {
			key: 3,
			class: "igs-icon-btn igs-bar-skin stgal-direction",
			title: `全屏方向：${F(xr)[e.ctx.fullscreen.orientation.direction.value]}`
		}, [K("span", Xs, R(e.ctx.fullscreen.orientation.direction.value === "auto" ? "方向" : F(xr)[e.ctx.fullscreen.orientation.direction.value]), 1), K("select", {
			"aria-label": "全屏方向",
			value: e.ctx.fullscreen.orientation.direction.value,
			onChange: c[2] ||= (t) => e.ctx.fullscreen.orientation.choose(t.target.value),
			onKeydown: c[3] ||= J(() => {}, ["stop"])
		}, [(z(!0), q(Z, null, V(F(xr), (e, t) => (z(), q("option", {
			key: t,
			value: t
		}, R(e), 9, Qs))), 128))], 40, Zs)], 8, Ys)) : Y("", !0)], 64));
	}
}), ec = ["data-stgal-cg-slot", "data-stgal-cg-state"], tc = ["src", "title"], nc = {
	key: 1,
	class: "stgal-cg-status"
}, rc = /* @__PURE__ */ W({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = I(""), r = G(() => t.store.cgView(t.step)), i = G(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = G(() => {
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
		return (t, n) => (z(), q("div", {
			class: L(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (z(), q("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, tc)) : Y("", !0), i.value === "done" ? e.variant === "stage" ? (z(), q("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: J(o, ["stop"])
		}, "↻")) : Y("", !0) : (z(), q("div", nc, [K("span", null, R(a.value), 1), i.value === "empty" || i.value === "error" ? (z(), q("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: J(o, ["stop"])
		}, R(i.value === "error" ? "重试" : "生成插图"), 1)) : Y("", !0)]))], 10, ec));
	}
}), ic = ["data-stgal-item"], ac = { class: "stgal-item-icon" }, oc = ["src"], sc = { key: 1 }, cc = { class: "stgal-item-info" }, lc = { class: "stgal-item-title" }, uc = { key: 0 }, dc = {
	key: 0,
	class: "stgal-item-note"
}, fc = ["disabled"], pc = {
	key: 2,
	class: "stgal-item-error"
}, mc = /* @__PURE__ */ W({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = I(!1), r = I(""), i = G(() => (Cr.value, wr.value?.url(t.item.name) ?? null)), a = G(() => !!wr.value && !Cr.value[t.item.name]);
		async function o() {
			if (wr.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await wr.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (z(), q("div", {
			class: L(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [K("div", ac, [i.value ? (z(), q("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, oc)) : (z(), q("span", sc, "🎁"))]), K("div", cc, [
			K("div", lc, [
				s[0] ||= U("获得 ", -1),
				K("b", null, R(e.item.name), 1),
				s[1] ||= U(),
				e.item.count > 1 ? (z(), q("span", uc, "×" + R(e.item.count), 1)) : Y("", !0)
			]),
			e.item.note ? (z(), q("div", dc, R(e.item.note), 1)) : Y("", !0),
			a.value ? (z(), q("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: J(o, ["stop"])
			}, R(n.value ? "正在画…" : "画物品图"), 9, fc)) : Y("", !0),
			r.value ? (z(), q("div", pc, "出图失败：" + R(r.value), 1)) : Y("", !0)
		])], 10, ic));
	}
}), hc = ["data-stgal-challenge", "data-phase"], gc = { class: "stgal-challenge-info" }, _c = { class: "stgal-challenge-title" }, vc = { class: "stgal-challenge-meta" }, yc = { key: 0 }, bc = { key: 1 }, xc = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Sc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Cc = {
	key: 2,
	class: "stgal-challenge-outcome"
}, wc = /* @__PURE__ */ W({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = G(() => (Tr.value, Er.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = G(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			Er.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (z(), q("div", {
			class: L(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "⚔", -1), K("div", gc, [
			K("div", _c, [r[0] ||= U("挑战 ", -1), K("b", null, R(e.challenge.event), 1)]),
			K("div", vc, [e.challenge.domain ? (z(), q("span", yc, R(e.challenge.domain), 1)) : Y("", !0), e.challenge.difficulty ? (z(), q("span", bc, "难度：" + R(e.challenge.difficulty), 1)) : Y("", !0)]),
			n.value?.phase === "settled" ? (z(), q("div", xc, "结果：" + R(n.value.outcome), 1)) : n.value?.phase === "pending" ? (z(), q("div", Sc, "已打完（" + R(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (z(), q("div", Cc, "扩展更新后这局无法继续，只能重打")) : Y("", !0),
			i.value ? (z(), q("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: J(a, ["stop"])
			}, R(i.value), 1)) : Y("", !0)
		])], 10, hc));
	}
}), Tc = ["data-phase"], Ec = { class: "stgal-challenge-info" }, Dc = { class: "stgal-challenge-meta" }, Oc = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, kc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Ac = {
	key: 2,
	class: "stgal-challenge-outcome"
}, jc = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Mc = /* @__PURE__ */ W({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = G(() => (Dr.value, Or.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = G(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = G(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Or.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (z(), q("div", {
			class: L(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= K("div", { class: "stgal-challenge-icon" }, "🀄", -1), K("div", Ec, [
			r[0] ||= K("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			K("div", Dc, [K("span", null, "对手：" + R(a.value), 1)]),
			n.value?.phase === "settled" ? (z(), q("div", Oc, "结果：" + R(n.value.note), 1)) : n.value?.phase === "pending" ? (z(), q("div", kc, "已打完（" + R(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (z(), q("div", Ac, R(n.value.note), 1)) : n.value?.phase === "stale" ? (z(), q("div", jc, "扩展更新后这局无法继续，只能重开")) : Y("", !0),
			i.value ? (z(), q("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: J(o, ["stop"])
			}, R(i.value), 1)) : Y("", !0)
		])], 10, Tc));
	}
});
// src/modules/live2d/frame.ts
function Nc(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Pc.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Pc(e) {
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
var Fc = ["srcdoc", "data-stgal-live2d-ready"], Ic = 45e3, Lc = /* @__PURE__ */ W({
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
		let n = e, r = t, i = I(null), a = I(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = Nc(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return Nn(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Ic), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), B(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), On(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (z(), q("iframe", {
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
		}, null, 10, Fc));
	}
});
// src/skins/slice-scale.ts
function Rc(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function zc(e) {
	let t = () => Rc(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var Bc = {
	key: 0,
	class: "stgal-intertitle"
}, Vc = { key: 0 }, Hc = ["data-stgal-grade"], Uc = ["data-stgal-transition", "data-stgal-grade"], Wc = ["data-stgal-grade"], Gc = 1500, Kc = /* @__PURE__ */ W({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = Dn(Is).ctx, r = G(() => (Ya.value, n.settings.scene)), i = un({
			url: t.store.backgroundUrl.value,
			ghost: null,
			token: 0
		}), a = t.store.scene.value.location;
		B(() => [
			t.store.backgroundUrl.value,
			t.store.scene.value.location,
			t.store.grade.value
		], ([e, t], o) => {
			if (e === i.value.url) return;
			let s = !!t && t === a;
			a = t;
			let c = !!n.playback.skip.value || To(), l = et({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			i.value = Xe(i.value, e, l, o?.[2] ?? null), i.value.ghost && f(i.value.ghost.token, e);
		});
		let o = G(() => r.value.grade.enabled), s = (e) => ({
			"data-stgal-grade": o.value ? e?.key ?? "" : void 0,
			style: c(e)
		}), l = I(null), u = I(null);
		function d(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, Gc))]);
		}
		async function f(e, t) {
			await kn(), await d(t);
			let n = i.value.ghost, r = l.value;
			if (!n || n.token !== e || !r) return;
			let a = [];
			for (let e of Ve(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? u.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					a.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(a.map((e) => e.finished)).catch(() => null), i.value = vt(i.value, e);
		}
		let p = G(() => {
			let { store: e } = t;
			if (e.layout.value === "log" || e.current.value?.event.kind !== "narration" || n.dialogHidden.value || (t.variant === "nvl" ? e.nvlCast : e.cast).value.length || e.backgroundUrl.value) return null;
			let { location: r, time: i, weather: a } = e.scene.value;
			return {
				title: r || "旁白",
				caption: [i, a].filter(Boolean).join(" · ")
			};
		}), m = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (z(), q(Z, null, [K("div", {
			class: L(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [
			p.value ? (z(), q("div", Bc, [
				n[0] ||= K("span", null, "✦", -1),
				K("strong", null, R(p.value.title), 1),
				p.value.caption ? (z(), q("small", Vc, R(p.value.caption), 1)) : Y("", !0)
			])) : Y("", !0),
			i.value.url ? (z(), q("div", {
				key: 1,
				class: L(["stgal-bg-img", `stgal-${e.variant}-bg`]),
				"data-stgal-grade": s(e.store.grade.value)["data-stgal-grade"],
				style: sn({
					backgroundImage: m(i.value.url),
					...s(e.store.grade.value).style
				})
			}, null, 14, Hc)) : Y("", !0),
			i.value.ghost ? (z(), q("div", {
				key: i.value.ghost.token,
				ref_key: "ghostEl",
				ref: l,
				class: L(["stgal-bg-ghost", [`stgal-${e.variant}-bg`, { "stgal-bg-img": i.value.ghost.choice.effect !== "blinds" }]]),
				"data-stgal-transition": i.value.ghost.choice.effect,
				"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
				style: sn({
					...i.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: m(i.value.ghost.url) },
					...s(i.value.ghost.grade).style
				})
			}, [i.value.ghost.choice.effect === "blinds" ? (z(!0), q(Z, { key: 0 }, V(F(8), (e) => (z(), q("div", {
				key: e,
				class: "stgal-bg-stripe stgal-bg-img",
				"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
				style: sn({
					backgroundImage: m(i.value.ghost.url),
					clipPath: F(Ie)(e - 1)
				})
			}, null, 12, Wc))), 128)) : Y("", !0)], 14, Uc)) : Y("", !0)
		], 2), i.value.ghost?.choice.effect === "black" ? (z(), q("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: u,
			class: L(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : Y("", !0)], 64));
	}
}), qc = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], Jc = ["src", "alt"], Yc = { key: 2 }, Xc = {
	key: 4,
	class: "igs-dialog-layer"
}, Zc = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Qc = {
	key: 0,
	class: "igs-speaker"
}, $c = ["data-igs-wait", "data-igs-typewriter"], el = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, tl = ["data-igs-align"], nl = /* @__PURE__ */ W({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Dn(Is), r = n.ctx.dialogHidden, i = G(() => n.placement.value.dialog), a = G(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = I(null), c = Do({
			store: t.store,
			settings: n.ctx.settings,
			playback: o,
			root: s,
			layout: "adv"
		}), l = c.seats;
		function u() {
			r.value ? r.value = !1 : o.advance();
		}
		let d = G(() => t.store.current.value), f = G(() => {
			let e = d.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), p = G(() => o.typedParts(d.value)), m = G(() => o.isTyping.value), h = G(() => ve.value), g = I(null);
		B([g, h], ([e], t, n) => {
			let r = s.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = zc(e), a = () => {
				let t = s.value;
				if (!t || !r) return;
				let n = parseFloat(getComputedStyle(e).getPropertyValue("--igs-skin-plate-rise")) || 0;
				r.style.setProperty("--stgal-dialog-clear", `${Math.max(0, Math.round(t.clientHeight - e.offsetTop + n))}px`);
			}, o = typeof ResizeObserver == "function" ? new ResizeObserver(a) : null;
			o?.observe(e), s.value && o?.observe(s.value), a(), n(() => {
				i.stop(), o?.disconnect();
			});
		}, { flush: "post" });
		let _ = I(/* @__PURE__ */ new Set()), v = I(null), y = G(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (v.value = e.character), v.value;
		});
		function b(e) {
			let n = kr.value;
			if (!n || !e || e !== y.value || _.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function x(e, t) {
			_.value = /* @__PURE__ */ new Set([..._.value, e]), kr.value?.markFailed(e, t);
		}
		return (t, o) => (z(), q("div", Fn({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, F(c).rootAttrs.value, { onClick: u }), [
			qn(Kc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			qn(Hn, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": F(l).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(c).onEnter,
				onLeave: F(c).onLeave
			}, {
				default: jn(() => [(z(!0), q(Z, null, V(F(l), ({ actor: t }) => (z(), q("div", Fn({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": f.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, F(c).seatAttrs(t), {
					"data-igs-tier": F(c).tierOf(t),
					"data-stgal-live2d": b(t) ? "" : void 0,
					style: F(c).spriteStyle(t)
				}), [b(t) ? (z(), X(Lc, {
					key: b(t).binding.modelId,
					binding: b(t).binding,
					action: b(t).action,
					runtime: b(t).provider.runtime(),
					load: b(t).provider.load,
					onFail: (e) => x(t, e)
				}, null, 8, [
					"binding",
					"action",
					"runtime",
					"load",
					"onFail"
				])) : e.store.spriteUrl(t) ? (z(), q("img", {
					key: 1,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Jc)) : (z(), q("span", Yc, R(t), 1))], 16, qc))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			d.value?.event.kind === "image" ? (z(), X(rc, {
				key: 0,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (z(), X(mc, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (z(), X(wc, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (z(), X(Mc, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : Y("", !0),
			F(as)(d.value?.event) && !F(r) ? (z(), q("div", Xc, [o[2] ||= K("div", { class: "igs-dialog-gradient-veil" }, null, -1), K("div", {
				ref_key: "dialogEl",
				ref: g,
				class: "igs-dialog",
				"data-igs-dialog-skin": h.value,
				"data-igs-has-speaker": f.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				f.value ? (z(), q("div", Qc, R(f.value), 1)) : Y("", !0),
				K("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": m.value ? "running" : "complete"
				}, [U(R(p.value[0]), 1), p.value[1] ? (z(), q("span", el, R(p.value[1]), 1)) : Y("", !0)], 8, $c),
				o[1] ||= K("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (z(), q("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= J(() => {}, ["stop"])
				}, [(z(!0), q(Z, null, V(i.value, (e) => (z(), X($s, {
					id: e.id,
					key: e.id,
					ctx: F(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, tl)) : Y("", !0)
			], 8, Zc)])) : Y("", !0)
		], 16));
	}
}), rl = ["data-stacked", "data-has-art"], il = ["data-stgal-actor", "data-igs-tier"], al = ["src", "alt"], ol = { key: 1 }, sl = ["data-side"], cl = {
	key: 0,
	class: "stgal-nvl-name"
}, ll = ["data-igs-typewriter"], ul = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, dl = 32, fl = /* @__PURE__ */ W({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Dn(Is).ctx, r = n.playback, i = I(null), a = Do({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = G(() => o.value.some(({ actor: e }) => t.store.spriteUrl(e))), c = I(null), l = I(!0), u = I(dl), d = G(() => t.store.visibleSteps.value.indexOf(t.store.current.value) + 1), f = G(() => t.store.visibleSteps.value.slice(Math.max(0, d.value - u.value), d.value));
		function p() {
			let e = c.value;
			e && l.value && (e.scrollTop = e.scrollHeight);
		}
		function m() {
			l.value = !0, u.value = dl, kn(p);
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
			u.value += dl, await kn(), t.isConnected && !l.value && (e.scrollTop += t.getBoundingClientRect().top - n);
		}
		let g = new ResizeObserver(p);
		function _() {
			if (g.disconnect(), c.value) {
				g.observe(c.value);
				for (let e of c.value.children) g.observe(e);
				p();
			}
		}
		Nn(_), On(() => g.disconnect()), B(f, _, { flush: "post" }), B(t.store.chatEpoch, m), B(d, (e, t) => {
			e < t ? m() : l.value || (u.value += e - t);
		});
		function v(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		let y = G(() => t.store.current.value && v(t.store.current.value)), b = r.typedParts;
		return (t, n) => (z(), q("div", Fn({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, F(a).rootAttrs.value, {
			"data-stacked": e.store.nvlStacked.value ? "" : void 0,
			"data-has-art": s.value ? "" : void 0,
			onClick: n[0] ||= (e) => l.value && F(r).advance()
		}), [
			qn(Kc, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			qn(Hn, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": F(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(a).onEnter,
				onLeave: F(a).onLeave
			}, {
				default: jn(() => [(z(!0), q(Z, null, V(F(o), ({ actor: t }) => (z(), q("div", Fn({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": y.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, F(a).seatAttrs(t), {
					"data-igs-tier": F(a).tierOf(t),
					style: F(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (z(), q("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, al)) : (z(), q("span", ol, R(t), 1))], 16, il))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			K("div", {
				ref_key: "stream",
				ref: c,
				class: "stgal-nvl-stream",
				onScrollPassive: h
			}, [(z(!0), q(Z, null, V(f.value, (t) => (z(), q("div", {
				key: t.index,
				"data-side": e.store.nvlSide(t),
				class: L(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [v(t) ? (z(), q("span", cl, R(v(t)), 1)) : Y("", !0), t.event.kind === "image" ? (z(), X(rc, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (z(), X(mc, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (z(), X(wc, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (z(), X(Mc, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (z(), q("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [U(R(F(b)(t)[0]), 1), F(b)(t)[1] ? (z(), q("span", ul, R(F(b)(t)[1]), 1)) : Y("", !0)], 8, ll))], 10, sl))), 128))], 544),
			l.value ? Y("", !0) : (z(), q("button", {
				key: 0,
				type: "button",
				class: "stgal-nvl-return",
				onClick: J(m, ["stop"])
			}, "↓ 返回当前"))
		], 16, rl));
	}
}), pl = ["aria-valuemax", "aria-valuenow"], ml = /* @__PURE__ */ W({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = I(null), a = I(-1), o = G(() => a.value >= 0 ? a.value : n.index), s = G(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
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
		return (t, n) => (z(), q("div", {
			ref_key: "el",
			ref: i,
			class: L(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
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
			n[1] ||= K("div", { class: "stgal-scrubber-track" }, null, -1),
			K("div", {
				class: "stgal-scrubber-fill",
				style: sn({ width: s.value })
			}, null, 4),
			K("div", {
				class: "stgal-scrubber-knob",
				style: sn({ left: s.value })
			}, null, 4),
			K("div", {
				class: "stgal-scrubber-tip",
				style: sn({ left: s.value })
			}, R(o.value + 1) + " / " + R(e.total), 5)
		], 42, pl));
	}
}), hl = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge",
	"data-stgal-editing"
], gl = { class: "stgal-log-list" }, _l = {
	key: 0,
	class: "stgal-log-scene"
}, vl = [
	"data-read",
	"data-stgal-step",
	"onClick"
], yl = [
	"data-stgal-av-step",
	"data-stgal-av-key",
	"data-stgal-picked"
], bl = {
	key: 0,
	class: "stgal-log-cut",
	"aria-hidden": "true"
}, xl = [
	"data-stgal-kind",
	"onClick",
	"innerHTML"
], Sl = { class: "stgal-log-body" }, Cl = ["data-stgal-kind", "onClick"], wl = ["data-igs-typewriter"], Tl = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, El = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, Dl = ["disabled"], Ol = ["disabled"], kl = ["disabled"], Al = 1600, jl = 1.06, Ml = /* @__PURE__ */ W({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Dn(Is).ctx, r = n.playback, i = G(() => (Za.value, n.settings.reader)), a = G(() => (Ya.value, n.settings.sprite.symbols)), o = G(() => Ft(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), c = G(() => s(t.store.steps.value, t.store.cursor.value, i.value.perTap)), l = (e) => e.step.index >= c.value && e.step.index <= t.store.cursor.value, u = (e) => !!e.speaker && !e.cont && (!e.step.isUser || i.value.userAvatar);
		function d(e) {
			let n = { "--stgal-log-hue": he(e.speaker) }, r = t.store.avatarImage(e.speaker, e.mood);
			if (!r.url) return {
				url: null,
				keys: null,
				style: n
			};
			let a = Ze(e.speaker, r.outfit, e.mood ? t.store.assets.moodGroup(e.mood) : "", r.own), o = So(r.baseUrl), s = an(r.author, o), c = $e(s, o?.aspect ?? 0, Fe(i.value.avatarStyle), zt(Ts(i.value), a)?.adjust ?? null), l = {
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
		let f = G(() => new Map(o.value.filter(u).map((e) => [e.step.index, d(e)]))), p = (e) => f.value.get(e.step.index) ?? {
			url: null,
			keys: null,
			style: {}
		};
		function m(e) {
			return !a.value.enabled || i.value.emotion === "off" || !u(e) || !e.mood ? null : Pe(e.mood, a.value.words);
		}
		let h = (e) => e.mood ? Pe(e.mood, a.value.words) ?? void 0 : void 0, g = G(() => o.value.filter((e) => m(e)).map((e) => e.step.index)), _ = I(/* @__PURE__ */ new Set()), v = /* @__PURE__ */ new Map();
		function y(e) {
			clearTimeout(v.get(e));
			let t = new Set(_.value);
			t.delete(e), _.value = t, kn(() => requestAnimationFrame(() => {
				_.value = /* @__PURE__ */ new Set([..._.value, e]), v.set(e, setTimeout(() => {
					let t = new Set(_.value);
					t.delete(e), _.value = t, v.delete(e);
				}, Al));
			}));
		}
		function b(e) {
			let t = e.step.index;
			return {
				"is-loop": i.value.emotion === "loop" && g.value.slice(-2).includes(t) && !_.value.has(t),
				"is-once": _.value.has(t)
			};
		}
		B(() => t.store.arrival.value, (e) => {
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
				}, ks(t.keys, () => ({}));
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
				t.dist && ks(t.keys, (e) => ({ z: e.z * (r / t.dist) })), t.dist = r;
				return;
			}
			let n = (e.clientX - t.x) / t.unit, r = (e.clientY - t.y) / t.unit;
			ks(t.keys, (e) => ({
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
		function ee(e) {
			let t = $.value ? T(e) : null;
			t && (e.preventDefault(), ks(t.keys, (t) => ({ z: t.z * (e.deltaY < 0 ? jl : 1 / jl) })));
		}
		function k(e) {
			let t = $.value?.pick;
			t && ks(t, (t) => ({ z: t.z * e }));
		}
		function A(e) {
			Ds(n.host, n.settings, e);
		}
		On(() => {
			A(!1);
			for (let e of v.values()) clearTimeout(e);
		});
		function j() {
			$.value || r.advance();
		}
		function M(e) {
			return r.typedParts(e.step);
		}
		function te(e, n) {
			$.value ? n.stopPropagation() : l(e) || e.step.index === t.store.cursor.value || (n.stopPropagation(), t.store.go(e.step.index));
		}
		let ne = G(() => {
			let e = t.store.current.value;
			return e ? t.store.pagesByFloor.value.get(e.floor) ?? [] : [];
		}), re = G(() => Math.max(0, ne.value.indexOf(t.store.cursor.value)));
		function N(e) {
			let n = ne.value[e];
			n !== void 0 && t.store.go(n);
		}
		let ie = I(null);
		return B(() => [t.store.cursor.value, o.value.length], async () => {
			await kn();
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
		}), (t, n) => (z(), q("div", {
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
			onWheel: ee
		}, [
			qn(Kc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[7] ||= K("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			i.value.scrubber && ne.value.length > 1 ? (z(), X(ml, {
				key: 0,
				index: re.value,
				total: ne.value.length,
				onSeek: N
			}, null, 8, ["index", "total"])) : Y("", !0),
			K("div", {
				ref_key: "scrollEl",
				ref: ie,
				class: "stgal-log-scroll"
			}, [K("div", gl, [(z(!0), q(Z, null, V(o.value, (t) => (z(), q(Z, { key: t.step.index }, [t.scene ? (z(), q("div", _l, R(t.scene), 1)) : Y("", !0), K("div", {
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
				onClick: (e) => te(t, e)
			}, [u(t) ? (z(), q("span", {
				key: 0,
				class: L(["stgal-log-av", { "stgal-log-av-letter": !p(t).url }]),
				style: sn(p(t).style),
				"data-stgal-av-step": p(t).url ? t.step.index : void 0,
				"data-stgal-av-key": p(t).keys?.own,
				"data-stgal-picked": S(t) ? "" : void 0
			}, [p(t).url ? (z(), q("span", bl)) : (z(), q(Z, { key: 1 }, [U(R(t.speaker.slice(0, 1)), 1)], 64)), m(t) ? (z(), q("span", {
				key: 2,
				class: L(["stgal-fx-symbol", b(t)]),
				"data-stgal-kind": m(t),
				"aria-hidden": "true",
				onClick: (e) => x(t, e),
				innerHTML: F(je)[m(t)]
			}, null, 10, xl)) : Y("", !0)], 14, yl)) : Y("", !0), K("div", Sl, [t.speaker && !t.cont ? (z(), q("span", {
				key: 0,
				class: "stgal-log-name",
				style: sn({ "--stgal-log-hue": F(he)(t.speaker) })
			}, [K("b", null, R(t.speaker), 1), i.value.chip && t.mood ? (z(), q("span", {
				key: 0,
				class: "stgal-log-chip",
				"data-stgal-kind": h(t),
				onClick: (e) => x(t, e)
			}, R(t.mood), 9, Cl)) : Y("", !0)], 4)) : Y("", !0), t.step.event.kind === "image" ? (z(), X(rc, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (z(), X(mc, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (z(), X(wc, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (z(), X(Mc, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (z(), q("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [U(R(M(t)[0]), 1), M(t)[1] ? (z(), q("span", Tl, R(M(t)[1]), 1)) : Y("", !0)], 8, wl))])], 10, vl)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (z(), q("div", El, "生成中…")) : Y("", !0)])], 512),
			F($) ? (z(), q("div", {
				key: 1,
				class: "stgal-log-edit-bar",
				onClick: n[5] ||= J(() => {}, ["stop"])
			}, [
				n[6] ||= K("span", null, "拖动头像取景", -1),
				K("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-out",
					disabled: !F($).pick,
					"aria-label": "缩小",
					onClick: n[0] ||= (e) => k(1 / jl)
				}, "－", 8, Dl),
				K("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-in",
					disabled: !F($).pick,
					"aria-label": "放大",
					onClick: n[1] ||= (e) => k(jl)
				}, "＋", 8, Ol),
				K("button", {
					type: "button",
					"data-stgal-av-edit": "reset",
					disabled: !F($).pick,
					title: "去掉选中头像的手调，回到自动取景",
					onClick: n[2] ||= (e) => F(As)()
				}, "重置", 8, kl),
				K("button", {
					type: "button",
					"data-stgal-av-edit": "cancel",
					onClick: n[3] ||= (e) => A(!1)
				}, "取消"),
				K("button", {
					type: "button",
					"data-stgal-av-edit": "save",
					onClick: n[4] ||= (e) => A(!0)
				}, "保存")
			])) : Y("", !0)
		], 40, hl));
	}
}), Nl = { class: "row" }, Pl = ["value"], Fl = { class: "well" }, Il = ["src", "alt"], Ll = { key: 1 }, Rl = {
	adv: "ADV",
	nvl: "电脑 NVL",
	compact: "手机 NVL（横 / 竖）",
	head: "头部",
	start: "起镜特写"
}, zl = /*@__PURE__*/ W({
	__name: "FramePreview",
	props: /*@__PURE__*/ Jn({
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
		let t = e, n = Pn(e, "modelValue"), r = I(), i;
		function a() {
			i?.cancel(), i = void 0;
		}
		On(a);
		function o() {
			a();
			let e = r.value, o = So(t.baseUrl);
			if (!e || !o || To() || !e.animate) {
				n.value = "head";
				return;
			}
			let s = e.parentElement, c = e.getBoundingClientRect();
			if (!c.height) return;
			let l = s.style.cssText, u = ["start", "head"].map((n) => {
				for (let [e, r] of Object.entries(nn(o, t.author, t.player, t.edges, n))) s.style.setProperty(e, r);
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
		return B([
			n,
			() => t.url,
			() => t.author,
			() => t.player
		], a, { deep: !0 }), (t, i) => (z(), q(Z, null, [
			K("label", Nl, [i[1] ||= K("strong", null, "个人预览", -1), H(K("select", {
				"onUpdate:modelValue": i[0] ||= (e) => n.value = e,
				"aria-label": "取景模式"
			}, [(z(), q(Z, null, V(Rl, (e, t) => K("option", {
				key: t,
				value: t
			}, R(e), 9, Pl)), 64))], 512), [[In, n.value]])]),
			K("div", Fl, [e.url && e.baseUrl ? (z(), q("div", {
				key: 0,
				class: L(["slot", n.value])
			}, [K("div", {
				class: "stgal-frame-viewport",
				style: sn(F(nn)(F(So)(e.baseUrl), e.author, e.player, e.edges, n.value))
			}, [K("img", {
				ref_key: "preview",
				ref: r,
				class: "stgal-framed-image",
				src: e.url,
				alt: `${Rl[n.value]}取景预览`,
				draggable: "false"
			}, null, 8, Il)], 4)], 2)) : (z(), q("span", Ll, "正在读取基准图…"))]),
			K("button", {
				type: "button",
				onClick: o
			}, "预览运镜 · 起镜 → 头部")
		], 64));
	}
}), Bl = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Vl = /*#__PURE__*/ Bl(zl, [["__scopeId", "data-v-d840c532"]]), Hl = { class: "editor" }, Ul = {
	class: "choices pane-picker",
	role: "group",
	"aria-label": "取景工作区"
}, Wl = ["aria-pressed"], Gl = ["aria-pressed"], Kl = ["data-pane"], ql = { "aria-label": "作者取景" }, Jl = { class: "row" }, Yl = ["value"], Xl = { class: "well" }, Zl = ["src"], Ql = {
	key: 1,
	role: "status"
}, $l = {
	class: "choices",
	role: "group",
	"aria-label": "框选区域"
}, eu = [
	"aria-pressed",
	"aria-label",
	"onClick"
], tu = { class: "row" }, nu = { "aria-live": "polite" }, ru = {
	key: 0,
	open: ""
}, iu = [
	"min",
	"max",
	"value",
	"aria-valuetext",
	"onInput"
], au = { "aria-label": "预览与玩家调节" }, ou = {
	class: "choices",
	role: "group",
	"aria-label": "玩家调节布局"
}, su = ["aria-pressed"], cu = ["aria-pressed"], lu = [
	"onUpdate:modelValue",
	"min",
	"max",
	"aria-valuetext"
], uu = { class: "row" }, du = {
	key: 0,
	"aria-label": "边缘处理"
}, fu = { class: "row" }, pu = ["value"], mu = {
	key: 0,
	class: "pair"
}, hu = [
	"onUpdate:modelValue",
	"max",
	"aria-valuetext"
], gu = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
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
		}, c = I("author"), l = I("head"), u = I("adv"), d = I("adv"), f = G(() => t.player[d.value]), p = G(() => t.author[l.value]), m = I(!1);
		B(u, (e) => {
			e === "adv" && (d.value = "adv"), (e === "nvl" || e === "compact") && (d.value = "nvl");
		});
		function h(e) {
			d.value = e, (e !== "nvl" || u.value !== "compact") && (u.value = e);
		}
		let g = I();
		B([
			() => t.baseUrl,
			() => t.url,
			() => t.author,
			l
		], () => {
			g.value = void 0;
		}), B(() => t.baseUrl, () => {
			m.value = !1;
		});
		let _ = G(() => {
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
		return (g, v) => (z(), q("div", Hl, [
			K("div", Ul, [K("button", {
				type: "button",
				"aria-pressed": c.value === "author",
				onClick: v[0] ||= (e) => c.value = "author"
			}, "作者框选", 8, Wl), K("button", {
				type: "button",
				"aria-pressed": c.value === "player",
				onClick: v[1] ||= (e) => c.value = "player"
			}, R(e.authorOnly ? "预览" : "预览与校准"), 9, Gl)]),
			K("div", {
				class: "pair workspace",
				"data-pane": c.value
			}, [K("section", ql, [
				K("label", Jl, [v[12] ||= K("strong", null, "原图镜别", -1), H(K("select", { "onUpdate:modelValue": v[2] ||= (t) => e.author.shot = t }, [(z(), q(Z, null, V(n, (e, t) => K("option", {
					key: t,
					value: t
				}, R(e), 9, Yl)), 64))], 512), [[In, e.author.shot]])]),
				K("div", Xl, [e.baseUrl && !m.value ? (z(), q("div", {
					key: e.baseUrl,
					class: "surface",
					onPointerdown: J(y, ["prevent"]),
					onPointermove: b,
					onPointerup: x,
					onPointercancel: x,
					onLostpointercapture: x
				}, [K("img", {
					src: e.baseUrl,
					alt: "立绘原图",
					draggable: "false",
					onError: v[3] ||= (e) => m.value = !0
				}, null, 40, Zl), _.value ? (z(), q("span", {
					key: 0,
					class: "outline",
					style: sn(_.value)
				}, null, 4)) : Y("", !0)], 32)) : (z(), q("span", Ql, R(m.value ? "原图加载失败" : "暂无原图"), 1))]),
				K("div", $l, [(z(), q(Z, null, V(r, (t, n) => K("button", {
					key: n,
					type: "button",
					"aria-pressed": l.value === n,
					"aria-label": `${t}，${e.author[n] ? "已框选" : "自动"}`,
					onClick: (e) => l.value = n
				}, R(t) + R(e.author[n] ? " ✓" : ""), 9, eu)), 64))]),
				v[14] ||= K("small", null, "在原图拖出矩形，或用下方控件设置范围。", -1),
				K("div", tu, [K("span", nu, R(r[l.value]) + " · " + R(p.value ? "手动" : "自动"), 1), p.value ? (z(), q("button", {
					key: 0,
					type: "button",
					onClick: S
				}, "恢复自动")) : (z(), q("button", {
					key: 1,
					type: "button",
					onClick: v[4] ||= (t) => e.author[l.value] = {
						x: .25,
						y: .1,
						w: .5,
						h: .5
					}
				}, "手动设置"))]),
				p.value ? (z(), q("details", ru, [v[13] ||= K("summary", null, "微调选区", -1), (z(), q(Z, null, V(i, (e, t) => K("label", {
					key: t,
					class: "slider"
				}, [
					U(R(e) + " ", 1),
					K("input", {
						type: "range",
						min: t === "w" || t === "h" ? 10 : 0,
						max: C(p.value, t),
						value: Math.round(p.value[t] * 1e3),
						"aria-valuetext": `${(p.value[t] * 100).toFixed(1)}%`,
						onInput: (e) => w(t, e)
					}, null, 40, iu),
					K("span", null, R((p.value[t] * 100).toFixed(1)) + "%", 1)
				])), 64))])) : Y("", !0)
			]), K("section", au, [qn(Vl, Fn({
				modelValue: u.value,
				"onUpdate:modelValue": v[5] ||= (e) => u.value = e
			}, t), null, 16, ["modelValue"]), e.authorOnly ? Y("", !0) : (z(), q(Z, { key: 0 }, [
				K("div", ou, [K("button", {
					type: "button",
					"aria-pressed": d.value === "adv",
					onClick: v[6] ||= (e) => h("adv")
				}, "ADV 调节", 8, su), K("button", {
					type: "button",
					"aria-pressed": d.value === "nvl",
					onClick: v[7] ||= (e) => h("nvl")
				}, "NVL 调节", 8, cu)]),
				(z(), q(Z, null, V(a, (e, t) => K("label", {
					key: t,
					class: "slider"
				}, [
					U(R(e) + " ", 1),
					H(K("input", {
						"onUpdate:modelValue": (e) => f.value[t] = e,
						type: "range",
						min: t === "zoom" ? 50 : -50,
						max: t === "zoom" ? 200 : 50,
						"aria-valuetext": `${f.value[t]}%`
					}, null, 8, lu), [[
						Un,
						f.value[t],
						void 0,
						{ number: !0 }
					]]),
					K("span", null, R(f.value[t]) + "%", 1)
				])), 64)),
				K("div", uu, [K("label", null, [H(K("input", {
					"onUpdate:modelValue": v[8] ||= (e) => f.value.fixed = e,
					type: "checkbox"
				}, null, 512), [[zn, f.value.fixed]]), v[15] ||= U(" 固定并覆盖自动取景", -1)]), K("button", {
					type: "button",
					onClick: v[9] ||= (e) => Object.assign(f.value, {
						x: 0,
						y: 0,
						zoom: 100,
						fixed: !1
					})
				}, "还原 " + R(d.value.toUpperCase()), 1)])
			], 64))])], 8, Kl),
			e.authorOnly ? Y("", !0) : (z(), q("section", du, [K("div", fu, [K("label", null, [v[16] ||= K("strong", null, "全局柔边", -1), H(K("select", { "onUpdate:modelValue": v[10] ||= (t) => e.edges.mode = t }, [(z(), q(Z, null, V(o, (e, t) => K("option", {
				key: t,
				value: t
			}, R(e), 9, pu)), 64))], 512), [[In, e.edges.mode]])]), K("button", {
				type: "button",
				onClick: v[11] ||= (t) => Object.assign(e.edges, {
					mode: "fade",
					bottom: 9,
					side: 4
				})
			}, "还原边缘")]), e.edges.mode === "raw" ? Y("", !0) : (z(), q("div", mu, [(z(), q(Z, null, V(s, (t, n) => K("label", {
				key: n,
				class: "slider"
			}, [
				U(R(t) + " ", 1),
				H(K("input", {
					"onUpdate:modelValue": (t) => e.edges[n] = t,
					type: "range",
					min: "0",
					max: n === "bottom" ? 35 : 20,
					"aria-valuetext": `${e.edges[n]}%`
				}, null, 8, hu), [[
					Un,
					e.edges[n],
					void 0,
					{ number: !0 }
				]]),
				K("span", null, R(e.edges[n]) + "%", 1)
			])), 64))]))]))
		]));
	}
}), [["__scopeId", "data-v-f34c9181"]]), _u = { class: "frame-panel" }, vu = { key: 0 }, yu = { class: "frame-actions" }, bu = ["disabled"], xu = ["value"], Su = ["disabled"], Cu = ["value"], wu = ["disabled"], Tu = ["disabled"], Eu = { key: 1 }, Du = { class: "frame-save" }, Ou = { role: "status" }, ku = ["disabled"], Au = ["disabled"], ju = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
	__name: "FramingPanel",
	props: {
		store: {},
		settings: {},
		host: {}
	},
	setup(e) {
		let t = G(e.store.assets.spriteGroups), n = I(""), r = I(""), i = G(() => t.value.find((e) => e.id === n.value) ?? t.value[0]), a = I(!1), o = G(() => i.value ? rn(i.value.character, i.value.outfit, r.value) : ""), s = G(() => a.value ? c.value : i.value && e.store.assets.urlOf(i.value.pack, i.value.base).url), c = G(() => {
			let t = i.value;
			return t && e.store.assets.urlOf(t.pack, t.slots[r.value] || t.base).url;
		}), l = I(Zt(null)), u = I(en()), d = I(qt()), f = I(""), p = I(!1), m = I();
		function h() {
			let t = i.value;
			t && (g(), u.value = en(e.settings.reader.frames[t.id]), d.value = qt(e.settings.reader.edges), f.value = "");
		}
		function g() {
			let e = i.value;
			if (!e) return;
			f.value = "";
			let t = e.pack.library.frames?.[o.value];
			a.value = !!t, m.value = t ?? e.pack.library.frames?.[e.key], l.value = Zt(m.value);
		}
		B(r, () => {
			(a.value || i.value?.pack.library.frames?.[o.value]) && g();
		}), B(() => i.value?.id, (e) => {
			e && (n.value = e, r.value = Object.keys(i.value.slots).find((e) => i.value.slots[e] === i.value.base) ?? "", h());
		}, { immediate: !0 });
		async function _() {
			let t = i.value;
			if (!t || p.value) return;
			p.value = !0;
			let n = a.value ? o.value : t.key, r = Zt(l.value), s = en(u.value), c = qt(d.value);
			try {
				(a.value && !m.value || JSON.stringify(Zt(m.value)) !== JSON.stringify(r)) && (await vn(t.pack, n, m.value, r), m.value = r), e.settings.reader.frames[t.id] = s, e.settings.reader.edges = c, P(e.host), Ya.value++, f.value = "已保存";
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
					m.value && await vn(i.value.pack, o.value, m.value, void 0), g(), f.value = "已恢复跟随造型";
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
		return (e, o) => (z(), q("div", _u, [i.value ? (z(), q(Z, { key: 1 }, [
			K("div", yu, [
				H(K("select", {
					"onUpdate:modelValue": o[0] ||= (e) => n.value = e,
					"aria-label": "图包人物与造型",
					disabled: p.value
				}, [(z(!0), q(Z, null, V(t.value, (e) => (z(), q("option", {
					key: e.id,
					value: e.id
				}, R(e.pack.characterName) + " · " + R(e.character) + " / " + R(e.outfit || "原装"), 9, xu))), 128))], 8, bu), [[In, n.value]]),
				H(K("select", {
					"onUpdate:modelValue": o[1] ||= (e) => r.value = e,
					disabled: p.value,
					"aria-label": "预览差分"
				}, [(z(!0), q(Z, null, V(i.value.slots, (e, t) => (z(), q("option", {
					key: t,
					value: t
				}, R(t || "默认"), 9, Cu))), 128))], 8, Su), [[In, r.value]]),
				a.value ? (z(), q("button", {
					key: 0,
					type: "button",
					disabled: p.value,
					onClick: v
				}, R(m.value ? "删除独立标记并跟随造型" : "取消独立框选"), 9, wu)) : (z(), q("button", {
					key: 1,
					type: "button",
					disabled: p.value,
					onClick: y
				}, "此差分单独框选", 8, Tu))
			]),
			K("p", null, R(a.value ? "独立差分" : "造型共用") + " · 切换前请先保存。框选写入本地图包，校准仅自己可见。", 1),
			c.value && s.value ? (z(), X(gu, {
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
			])) : (z(), q("p", Eu, "正在读取图包，请确认基准图和差分文件可用。")),
			K("footer", Du, [
				K("span", Ou, R(f.value), 1),
				K("button", {
					type: "button",
					disabled: p.value,
					onClick: h
				}, "撤销修改", 8, ku),
				K("button", {
					class: "primary",
					type: "button",
					disabled: p.value || !c.value,
					onClick: _
				}, "保存取景", 8, Au)
			])
		], 64)) : (z(), q("p", vu, "当前聊天没有可用立绘。请先在「素材」导入图包，或使用立绘工坊。"))]));
	}
}), [["__scopeId", "data-v-7aea40b9"]]);
// src/ui/playback-panel.ts
function Mu(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function Nu() {
	let e = uo.value, t = _s.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(bs).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${Mu("typeSpeed", "打字速度", eo, e.typeSpeed)}
        ${Mu("autoSpeed", "自动播放速度", no, e.autoSpeed)}
        ${Mu("skipMode", "跳过", io, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function Pu(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && fo({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
var Fu = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function Iu(e) {
	let t = e.choices, n = Me.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`, i = (e, n) => `<option value="${e}" ${t.position === e ? "selected" : ""}>${n}</option>`, a = (e, n) => `<label class="checkbox_label"><input type="checkbox" data-stgal-choice="${e}" ${t[e] ? "checked" : ""}><span>${n}</span></label>`;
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
            <textarea class="text_pole" rows="3" data-stgal-choice="quickActions" placeholder="观察四周&#10;离开这里">${Fu(t.quickActions.join("\n"))}</textarea>
        </label>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。装了数据库插件且有「选项 / 选项表 / 行动选项 / 检定建议表」时以表为准；检定建议表的骰子命令经骰子系统判定。</small>
    `;
}
function Lu(e, t, n) {
	t.choices = ze({
		...t.choices,
		...n
	}), P(e), Xa.value++;
}
function Ru(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" || i === "widthFollowsText" || i === "itemButton" ? Lu(t, n, { [i]: r.checked }) : i === "clickAction" ? Lu(t, n, { clickAction: r.value }) : i === "fontSize" ? Lu(t, n, { fontSize: Number(r.value) }) : i === "position" ? Lu(t, n, { position: r.value }) : i === "quickActions" && (Lu(t, n, { quickActions: gt(r.value) }), r.value = n.choices.quickActions.join("\n"));
	});
}
// src/ui/stage-panel.ts
var zu = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function Bu(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Vu(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function Hu(e, t = !0) {
	let n = Qe(e.sprite, e.scene);
	return [...it, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${te[e]}</option>`).join("");
}
function Uu(e) {
	let t = e.transition, n = [["off", "关"], ...Dt.map((e) => [e, We[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join(""), r = ct.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${Mt[e]}</option>`).join(""), i = e.grade, a = Rt.map((e) => `<option value="${e}" ${i.strength === e ? "selected" : ""}>${me[e]}</option>`).join("");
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
            ${Vu("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", e.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${Vu("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", e.titleCard.onLocation)}
                ${Vu("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", e.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${Vu("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${Vu("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function Wu(e, t) {
	return `<input type="range" min="0" max="1" step="0.05" value="${t}" ${e}>`;
}
function Gu(e) {
	return st.map((t) => `<option value="${t}" ${t === e ? "selected" : ""}>${Ge[t]}</option>`).join("");
}
function Ku(e) {
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="sound">
            ${Vu("data-stgal-sound=\"enabled\"", "<b>音效</b>（总开关）", e.enabled)}
            <div class="stgal-settings-row"><span>总音量</span>${Wu("data-stgal-sound=\"volume\"", e.volume)}</div>
            ${Vu("data-stgal-sound=\"fx\"", "演出音效（获得物品、过场标题卡）", e.fx.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Wu("data-stgal-sound=\"fxVolume\"", e.fx.volume)}</div>
            ${Vu("data-stgal-sound=\"ui\"", "界面音效（翻页、选项、设置开合，音色跟皮肤）", e.ui.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Wu("data-stgal-sound=\"uiVolume\"", e.ui.volume)}</div>
            ${Vu("data-stgal-sound=\"typing\"", "打字音（打字机不是「瞬间」时逐字响）", e.typing.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Wu("data-stgal-sound=\"typingVolume\"", e.typing.volume)}</div>
            <div class="stgal-settings-row stgal-settings-sub"><span>台词音色</span><select class="text_pole" data-stgal-sound="dialogue">${Gu(e.typing.dialogue)}</select></div>
            <div class="stgal-settings-row stgal-settings-sub"><span>旁白音色</span><select class="text_pole" data-stgal-sound="narration">${Gu(e.typing.narration)}</select></div>
            <small class="stgal-settings-hint">只在演出打开、页面在前台时出声；系统开了「减少动态效果」时不出声。档位「推荐」「全开」打开演出与界面音效，「轻量」「全部关闭」关掉；打字音不跟档位。场景 BGM 的音量在模块里单独设。</small>
        </div>`;
}
function qu(e) {
	let t = e.sprite, n = ot.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${r[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${Bu(t.actions.words[e].join("，"))}">
        </div>`).join(""), i = xt.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${E[e]}</span>
            <input type="text" class="text_pole" data-stgal-symbol-words="${e}" value="${Bu(t.symbols.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>世界观</span>
            <select class="text_pole" data-stgal-stage="worldview">${D.map((t) => `<option value="${t}" ${e.worldview === t ? "selected" : ""}>${yt[t]}</option>`).join("")}</select>
        </div>
        <small class="stgal-settings-hint">故事发生的时代 / 题材：换过场标题卡与物品卡的样子（古代出宣纸竖幅），并告诉模型用这个时代的说法。角色卡或图包清单写了世界观时以它们为准，这里是都没写时用的。</small>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${Hu(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${zu.map(([e, n]) => Vu(`data-stgal-sprite-motion="${e}"`, n, t.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${Vu("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", t.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${n}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="symbols">
            ${Vu("data-stgal-sprite=\"symbols\"", "<b>情绪符号</b>（说话人的表情词命中词表就出一枚漫画符号，目前在纵向头像旁）", t.symbols.enabled)}
            <details>
                <summary>词表</summary>
                ${i}
                <small class="stgal-settings-hint">只认表情词本身（精确匹配）；同一个词写在几张表里时排在前面的符号优先。清空一张表就不再出那种符号。</small>
                <button type="button" class="menu_button" data-stgal-symbol-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${Vu("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", t.plantFeet)}
        ${Uu(e.scene)}
        ${Ku(e.sound)}
    `;
}
function Ju(e, t, n) {
	n.sprite && (t.sprite = ye(n.sprite)), n.scene && (t.scene = ut(n.scene)), n.sound && (t.sound = mt(n.sound)), n.worldview !== void 0 && (t.worldview = w(n.worldview), di(e, t)), P(e), Ya.value++;
}
function Yu(e, t, n) {
	let r = () => {
		e.innerHTML = qu(n);
	}, i = (e, i = !1) => {
		Ju(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = Hu(n, !1), t.value = Qe(n.sprite, n.scene));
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
					sprite: re(r, e),
					scene: Ke(a, e),
					sound: Le(n.sound, e)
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
						[u]: _(t.value)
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
				[d]: _(t.value)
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
				words: Oe()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"symbols\"] details")?.setAttribute("open", "")) : r.closest("[data-stgal-sprite-words-reset]") && (i({ sprite: {
			...a,
			actions: {
				...a.actions,
				words: m()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"actions\"] details")?.setAttribute("open", ""));
	});
}
// src/ui/draw-panel.ts
function Xu(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Zu(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Xu(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Xu(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Xu(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Xu(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Qu(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of ir()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Xu(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = fr();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = sr(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Xu(e.version)} 可用 · 白名单 ${Xu(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = fr();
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
			await ur(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await or(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Xu(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = St({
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
			let r = await gr(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Cn(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Xu(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), or(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = St({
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
// src/assets/pack-export.ts
function $u(e, t, n) {
	function r(e, n, i) {
		if (typeof e == "string") return t(e, n), e;
		let a = {};
		e?.url && (t(e.url, n), a.url = e.url), i === 0 && e && "words" in e && Array.isArray(e.words) && (a.words = e.words.filter((e) => typeof e == "string"));
		let o = i === 0 ? e?.times : i === 1 ? e?.weathers : void 0;
		return o && (a[i === 0 ? "times" : "weathers"] = Object.fromEntries(Object.entries(o).map(([e, t]) => [e, r(t, `${n} / ${e}`, i + 1)]))), !a.url && !Object.keys(o ?? {}).length && t("", n), a;
	}
	return r(e, `场景 / ${n}`, 0);
}
async function ed(e, t = Sn) {
	let { characterName: n, worldview: r } = e, i = Tn(e.library), a = Xt(Qt, e.moodGroups), o = [], s = [], c = [], l = new Set(Object.entries(e.edits ?? {}).filter(([e, t]) => e !== t.sourceId).map(([, e]) => e.sourceId)), u = /* @__PURE__ */ new Map();
	function d(e, t) {
		let n = typeof e == "string" ? mn(e) : null;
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
		let n = S.filter((e) => {
			let n = Yt(t, e, a);
			return !n || n.quality === "tier-fallback";
		});
		n.length && s.push(`${e}：${n.join("、")}`);
	}
	for (let [e, t] of Object.entries(i.characters)) f(`${e} / 原装`, t);
	for (let [e, t] of Object.entries(i.characterOutfits)) for (let [n, r] of Object.entries(t)) f(`${e} / ${n}`, r.moods ?? {});
	i.scenes = Object.fromEntries(Object.entries(i.scenes).map(([e, t]) => [e, $u(t, d, e)]));
	let p = [], m = Object.create(null);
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
		}), m[e] = {
			id: e,
			files: { dataUrl: {
				name: a,
				mime: i.type
			} }
		};
	}
	let h = new TextEncoder().encode(JSON.stringify({
		format: dn,
		version: 1,
		characterName: n,
		library: i,
		images: m,
		worldview: r,
		moodGroups: tn(e.moodGroups),
		timeGroups: tn(e.timeGroups),
		weatherGroups: tn(e.weatherGroups)
	})), g = p.reduce((e, t) => e + t.blob.size, h.length);
	(p.length >= 65535 || g >= 2 ** 32) && o.push("超过普通 ZIP 容量，请拆分图包");
	async function _() {
		if (o.length) throw Error(o[0]);
		let e = [{
			name: "pack.json",
			bytes: h
		}];
		for (let { name: t, blob: n } of p) e.push({
			name: t,
			bytes: new Uint8Array(await n.arrayBuffer())
		});
		return on(e);
	}
	return {
		summary: {
			bytes: g,
			storedBytes: e.bytes,
			images: p.length,
			errors: o,
			missing: s,
			external: c
		},
		zip: _
	};
}
// src/ui/studio/PackExport.vue?vue&type=script&setup=true&lang.ts
var td = { class: "stgal-pack-export" }, nd = { class: "stgal-studio-row" }, rd = ["disabled"], id = ["disabled"], ad = { role: "status" }, od = { class: "metrics" }, sd = {
	key: 0,
	open: ""
}, cd = { key: 1 }, ld = { key: 2 }, ud = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
	__name: "PackExport",
	props: { card: {} },
	setup(e) {
		let t = e, n = un(), r = I(""), i = I(!1), a = 0, o = (e) => e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KiB` : `${(e / 1048576).toFixed(2)} MiB`;
		async function s(e = !1) {
			let s = ++a, c = t.card;
			n.value = void 0, i.value = !0, r.value = "正在检查已保存素材…";
			try {
				let t = c && await yn(c);
				if (a !== s) return;
				if (!t) {
					r.value = c ? "当前卡还没有图包，请先保存素材。" : "请先打开角色聊天。";
					return;
				}
				let i = await ed(t);
				if (a !== s || (n.value = i.summary, r.value = "", !e || i.summary.errors.length)) return;
				r.value = "正在打包…";
				let l = await i.zip();
				if (a !== s) return;
				Ar(new Blob([l], { type: "application/zip" }), `st-gal-${c.replace(/[\\/:*?"<>|]/g, "_")}.zip`), r.value = `已请求保存 ZIP（${o(l.length)}）`;
			} catch (e) {
				a === s && (r.value = e instanceof Error ? e.message : String(e));
			} finally {
				a === s && (i.value = !1);
			}
		}
		return B(() => t.card, () => s(), { immediate: !0 }), On(() => {
			a++;
		}), (t, a) => (z(), q("section", td, [
			K("div", nd, [
				a[2] ||= K("strong", null, "图包检查", -1),
				K("button", {
					type: "button",
					disabled: i.value || !e.card,
					onClick: a[0] ||= (e) => s()
				}, "刷新检查", 8, rd),
				K("button", {
					class: "primary",
					type: "button",
					disabled: i.value || !e.card || !n.value || !!n.value.errors.length,
					onClick: a[1] ||= (e) => s(!0)
				}, "导出正式 ZIP", 8, id)
			]),
			a[6] ||= K("small", null, "导出时重读已保存图包，保留作者取景，不含个人设置、草稿、编辑源图或未引用图。", -1),
			K("div", ad, R(r.value), 1),
			n.value ? (z(), q(Z, { key: 0 }, [
				K("div", od, [
					K("span", null, [a[3] ||= U("本地图片", -1), K("strong", null, R(o(n.value.storedBytes)), 1)]),
					K("span", null, [a[4] ||= U("引用文件", -1), K("strong", null, R(n.value.images) + " 张", 1)]),
					K("span", null, [a[5] ||= U("导出内容", -1), K("strong", null, R(o(n.value.bytes)), 1)])
				]),
				K("b", { class: L({ invalid: n.value.errors.length }) }, R(n.value.errors.length ? "请修复以下问题后刷新检查" : "引用检查通过，可以导出"), 3),
				n.value.errors.length ? (z(), q("details", sd, [K("summary", null, "无法导出 · " + R(n.value.errors.length) + " 处无效引用或容量问题", 1), (z(!0), q(Z, null, V(n.value.errors, (e) => (z(), q("div", { key: e }, R(e), 1))), 128))])) : Y("", !0),
				n.value.external.length ? (z(), q("details", cd, [K("summary", null, R(n.value.external.length) + " 处外部路径只保留地址，未联网验证", 1), (z(!0), q(Z, null, V(n.value.external, (e) => (z(), q("div", { key: e }, R(e), 1))), 128))])) : Y("", !0),
				n.value.missing.length ? (z(), q("details", ld, [K("summary", null, R(n.value.missing.length) + " 套造型缺少工坊常用差分（不影响导出）", 1), (z(!0), q(Z, null, V(n.value.missing, (e) => (z(), q("div", { key: e }, R(e), 1))), 128))])) : Y("", !0)
			], 64)) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-130e867a"]]);
// src/studio/import-image.ts
async function dd(e) {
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
var fd = ["inert"], pd = { role: "status" }, md = {
	key: 0,
	class: "tiles"
}, hd = ["src"], gd = ["onUpdate:modelValue"], _d = ["onClick"], vd = { key: 1 }, yd = { key: 2 }, bd = { class: "tiles" }, xd = ["aria-pressed", "onClick"], Sd = ["src"], Cd = ["disabled"], wd = ["disabled"], Td = ["disabled"], Ed = { class: "comparison" }, Dd = ["src"], Od = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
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
		let r = e, i = n, a = ti(), o = G(() => (r.outfit ? r.pack?.library.characterOutfits[r.name]?.[r.outfit]?.moods : r.pack?.library.characters[r.name]) ?? {}), s = G(() => $r(o.value)), c = rn(r.name, r.outfit), l = I(Object.keys(o.value).find((e) => o.value[e] === s.value) ?? ""), u = G(() => o.value[l.value]), d = I(""), f = I(!1), p = I([]), m = un(), h = I(Zt(null)), g = en(r.reader?.frames[Jt(r.card, c)]), _ = qt(r.reader?.edges);
		function v(e) {
			return e && r.pack ? a.urlOf(r.pack, e).url ?? "" : "";
		}
		function y() {
			p.value.forEach((e) => URL.revokeObjectURL(e.url)), p.value = [];
		}
		On(() => {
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
				for (let { file: e, mood: n } of p.value) (await dd(e)).close(), t.push({
					mood: n,
					blob: e,
					edit: {
						source: e,
						strokes: [],
						cutout: !1,
						expectedRef: Object.hasOwn(o.value, n) ? o.value[n] : null
					}
				});
				let n = await gn(r.card, r.name, t, r.outfit);
				i("updated", n), l.value = e[0], y(), d.value = `已导入 ${e.length} 张差分`;
			});
		}
		function T() {
			u.value && confirm(`将「${l.value}」设为本造型默认图？原表情仍保留。`) && C(async () => {
				let e = await gn(r.card, r.name, [], r.outfit, {
					ref: u.value,
					previous: o.value.默认
				});
				i("updated", e), d.value = "已更新默认图";
			});
		}
		function E(e) {
			let t = e ? rn(r.name, r.outfit, l.value) : c, n = r.pack?.library.frames;
			h.value = Zt(n?.[t] ?? n?.[c]), m.value = {
				key: t,
				url: v(u.value),
				baseUrl: v(e ? u.value : s.value)
			};
		}
		function D() {
			C(async () => {
				let e = r.pack, t = m.value.key;
				await vn(e, t, e.library.frames?.[t], Zt(h.value));
				let n = await yn(r.card);
				n && i("updated", n), m.value = void 0, d.value = "作者取景已保存";
			});
		}
		return (t, n) => (z(), q("div", {
			class: "sheet",
			inert: f.value
		}, [
			K("header", null, [K("strong", null, R(e.name) + " · " + R(e.outfit || "原装"), 1), K("button", {
				type: "button",
				onClick: n[0] ||= (e) => b() && i("close")
			}, "返回修图")]),
			K("small", pd, R(d.value), 1),
			m.value ? (z(), q(Z, { key: 0 }, [K("header", null, [
				K("b", null, R(m.value.key === F(c) ? "造型共用取景" : `单独取景 · ${l.value}`), 1),
				K("button", {
					type: "button",
					onClick: n[1] ||= (e) => m.value = void 0
				}, "取消框选"),
				K("button", {
					class: "primary",
					type: "button",
					onClick: D
				}, "保存作者取景")
			]), qn(gu, {
				url: m.value.url,
				"base-url": m.value.baseUrl,
				author: h.value,
				player: F(g),
				edges: F(_),
				"author-only": ""
			}, null, 8, [
				"url",
				"base-url",
				"author",
				"player",
				"edges"
			])], 64)) : (z(), q(Z, { key: 1 }, [
				K("label", null, [n[4] ||= U("批量导入 · 文件名作为表情，可修改 ", -1), K("input", {
					type: "file",
					multiple: "",
					accept: "image/png,image/webp,image/jpeg",
					onChange: S
				}, null, 32)]),
				p.value.length ? (z(), q("div", md, [(z(!0), q(Z, null, V(p.value, (e, t) => (z(), q("div", { key: e.url }, [
					K("img", {
						src: e.url,
						alt: "待导入"
					}, null, 8, hd),
					H(K("input", {
						"onUpdate:modelValue": (t) => e.mood = t,
						"aria-label": "表情名"
					}, null, 8, gd), [[
						Un,
						e.mood,
						void 0,
						{ trim: !0 }
					]]),
					K("button", {
						type: "button",
						onClick: (e) => x(t)
					}, "移除", 8, _d)
				]))), 128))])) : Y("", !0),
				p.value.length ? (z(), q("header", vd, [K("button", {
					type: "button",
					onClick: y
				}, "清空候选"), K("button", {
					class: "primary",
					type: "button",
					onClick: w
				}, "确认导入 " + R(p.value.length) + " 张", 1)])) : Y("", !0),
				Object.keys(o.value).length ? (z(), q("p", yd, "选择下方差分，与基准图对齐检查")) : Y("", !0),
				K("div", bd, [(z(!0), q(Z, null, V(o.value, (e, t) => (z(), q("button", {
					key: t,
					type: "button",
					"aria-pressed": l.value === t,
					onClick: (e) => l.value = String(t)
				}, [K("img", {
					src: v(e) || void 0,
					alt: ""
				}, null, 8, Sd), U(R(t), 1)], 8, xd))), 128))]),
				u.value ? (z(), q(Z, { key: 3 }, [K("header", null, [
					K("button", {
						type: "button",
						disabled: o.value.默认 === u.value,
						onClick: T
					}, "设为默认", 8, Cd),
					K("button", {
						type: "button",
						disabled: !v(s.value) || !v(u.value),
						onClick: n[2] ||= (e) => E(!1)
					}, "造型框选", 8, wd),
					K("button", {
						type: "button",
						disabled: !v(u.value),
						onClick: n[3] ||= (e) => E(!0)
					}, "此差分单独框选", 8, Td)
				]), K("div", Ed, [(z(!0), q(Z, null, V([s.value, u.value], (e, t) => (z(), q("figure", { key: t }, [K("figcaption", null, R(t ? l.value : "基准图"), 1), K("img", {
					src: v(e) || void 0,
					alt: ""
				}, null, 8, Dd)]))), 128))])], 64)) : Y("", !0)
			], 64))
		], 8, fd));
	}
}), [["__scopeId", "data-v-99ac51e3"]]), kd = { class: "canvas-tools" }, Ad = { key: 0 }, jd = ["aria-pressed"], Md = ["aria-pressed"], Nd = { key: 0 }, Pd = ["src"], Fd = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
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
		let r = e, i = n, a = I(), o = I(), s = I("grid"), c = I(""), l = I(!1), u = I(!1), d = I(1), f = I(0), p = I(0), m = I(), h = G(() => `translate(${f.value}px,${p.value}px) scale(${d.value})`), g;
		function _() {
			d.value = 1, f.value = p.value = 0, m.value = void 0;
		}
		B(() => r.source, (e, t, n) => {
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
		return t({ surface: a }), (t, n) => (z(), q("section", kd, [e.source ? (z(), q("nav", Ad, [
			K("button", {
				type: "button",
				"aria-label": "缩小",
				onClick: n[0] ||= (e) => v(.8)
			}, "−"),
			K("button", {
				type: "button",
				title: "重置视图",
				onClick: _
			}, R(Math.round(d.value * 100)) + "%", 1),
			K("button", {
				type: "button",
				"aria-label": "放大",
				onClick: n[1] ||= (e) => v(1.25)
			}, "＋"),
			K("button", {
				type: "button",
				"aria-pressed": u.value,
				onClick: n[2] ||= (e) => u.value = !u.value
			}, "平移", 8, jd),
			K("button", {
				type: "button",
				"aria-pressed": l.value,
				onClick: n[3] ||= (e) => l.value = !l.value
			}, R(l.value ? "返回成品" : "对照原图"), 9, Md),
			H(K("select", {
				"onUpdate:modelValue": n[4] ||= (e) => s.value = e,
				"aria-label": "检查底色"
			}, [...n[7] ||= [
				K("option", { value: "grid" }, "棋盘格", -1),
				K("option", { value: "dark" }, "深底", -1),
				K("option", { value: "light" }, "浅底", -1)
			]], 512), [[In, s.value]])
		])) : Y("", !0), K("div", {
			ref_key: "board",
			ref: o,
			tabindex: "0",
			class: L(["board", [s.value, { hand: u.value }]]),
			onWheel: n[5] ||= (t) => e.source && !(t.ctrlKey || t.metaKey) && (t.preventDefault(), v(t.deltaY < 0 ? 1.12 : 1 / 1.12, t)),
			onPointerdown: J(y, ["prevent"]),
			onPointermove: b,
			onPointerup: x,
			onPointercancel: x,
			onLostpointercapture: x,
			onPointerleave: n[6] ||= (e) => m.value = void 0
		}, [
			e.source ? Y("", !0) : (z(), q("span", Nd, "选择本地立绘，或读取已有差分")),
			H(K("canvas", {
				ref_key: "surface",
				ref: a,
				style: sn({ transform: h.value }),
				"aria-label": "透明遮罩"
			}, null, 4), [[Gn, e.source && !l.value]]),
			l.value ? (z(), q("img", {
				key: 1,
				src: c.value,
				style: sn({ transform: h.value }),
				draggable: "false",
				alt: "原始图片"
			}, null, 12, Pd)) : Y("", !0),
			m.value ? (z(), q("i", {
				key: 2,
				style: sn(m.value),
				class: L({ restore: e.restore })
			}, null, 6)) : Y("", !0)
		], 34)]));
	}
}), [["__scopeId", "data-v-7984f841"]]), Id = {
	tolerance: 40,
	feather: !0
};
function Ld(e, t, n) {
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
function Rd(e, t, n, r = Id) {
	let [i, a, o] = Ld(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function zd(e, t = Id) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Rd(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/ui/studio/LocalSprites.vue?vue&type=script&setup=true&lang.ts
var Bd = { key: 0 }, Vd = ["inert"], Hd = ["aria-expanded"], Ud = { class: "fields" }, Wd = { id: "studio-people" }, Gd = ["value"], Kd = { id: "studio-looks" }, qd = ["value"], Jd = { id: "studio-moods" }, Yd = ["value"], Xd = { class: "import pick" }, Zd = ["disabled"], Qd = ["disabled"], $d = {
	key: 0,
	class: "hint"
}, ef = {
	key: 1,
	class: "import"
}, tf = { class: "thumbs" }, nf = ["aria-pressed", "onClick"], rf = { class: "thumbs" }, af = ["aria-pressed", "onClick"], of = {
	key: 2,
	class: "hint"
}, sf = ["onClick"], cf = ["onClick"], lf = {
	key: 3,
	class: "hint"
}, uf = {
	key: 4,
	class: "thumbs"
}, df = [
	"aria-pressed",
	"title",
	"onClick"
], ff = ["src"], pf = {
	key: 0,
	class: "preview"
}, mf = { class: "tools" }, hf = ["disabled"], gf = ["disabled"], _f = ["disabled"], vf = { class: "cutout" }, yf = {
	key: 0,
	class: "size"
}, bf = ["aria-pressed"], xf = ["aria-pressed"], Sf = { class: "size" }, Cf = ["disabled"], wf = ["disabled"], Tf = { key: 0 }, Ef = { role: "status" }, Df = ["disabled"], Of = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
	__name: "LocalSprites",
	props: {
		card: {},
		reader: {}
	},
	setup(e, { expose: t }) {
		let n = e, r = I(!1), i = I(!1), a = I(), o = un(null), s = I(n.card), c = I(""), l = I("默认"), u = ti(), d = I(""), f = G(() => `${s.value} / ${c.value || "原装"} / ${l.value}`), p = G(() => [.../* @__PURE__ */ new Set([...Object.keys(o.value?.library.characters ?? {}), ...Object.keys(o.value?.library.characterOutfits ?? {})])]), m = G(() => o.value?.library.characterOutfits[s.value]), h = G(() => c.value ? m.value?.[c.value]?.moods : o.value?.library.characters[s.value]), g = G(() => Object.hasOwn(h.value ?? {}, l.value) ? h.value[l.value] : null);
		function _(e) {
			let t = g.value;
			o.value = e, b.value && t !== g.value && (M(), me?.close(), me = void 0, b.value = void 0, O.value = "目标差分已更换，请重新读取");
		}
		let v = I(), y = G(() => v.value?.surface), b = un(), x = document.createElement("canvas"), S = document.createElement("canvas"), C = I(!1), w = I(!1), T = I(!1), E = I(!1), D = I(36), O = I("导入 PNG、WebP 或 JPEG。透明图无需抠除。"), ee = I(Id.tolerance), k = un([]), A = un([]), j = I("");
		function M() {
			j.value && URL.revokeObjectURL(j.value), j.value = "";
		}
		let te = G(() => {
			let e = j.value, t = $r({
				...h.value,
				[l.value]: e
			}), r = ei(o.value?.library, s.value, c.value, l.value, e, t), i = Jt(n.card, rn(s.value, c.value));
			return {
				url: e,
				baseUrl: r.base !== e && o.value ? u.urlOf(o.value, r.base).url || "" : e,
				author: Zt(r.author),
				player: en(n.reader?.frames[i]),
				edges: qt(n.reader?.edges)
			};
		});
		function ne() {
			return !T.value && !k.value.length ? Promise.resolve(b.value) : new Promise((e, t) => y.value.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("PNG 编码失败")), "image/png"));
		}
		function re() {
			if (j.value) return M();
			_e(async () => {
				let e = await ne();
				he || (j.value = URL.createObjectURL(e));
			});
		}
		let N = un([]), ie = G(() => [
			n.card,
			s.value,
			c.value,
			l.value
		]), ae = G(() => JSON.stringify(ie.value)), oe = I(""), se, ce = Promise.resolve();
		function le() {
			M(), w.value = !0;
			let e = ie.value;
			if (!s.value || !l.value || !b.value) {
				oe.value = "请补全人物和表情";
				return;
			}
			let t = ae.value;
			se?.id !== t && (se = {
				id: t,
				revision: 0,
				expectedRef: g.value
			});
			let n = se, r = {
				source: b.value,
				cutout: T.value,
				tolerance: ee.value,
				strokes: k.value,
				expectedRef: n.expectedRef
			}, i = f.value;
			oe.value = "暂存中…", ce = ce.then(async () => {
				n.revision = await En(e, n.revision, r), N.value.some((e) => JSON.stringify(e) === t) || (N.value = [...N.value, e]), n === se && (oe.value = `已暂存 · ${i}`);
			}).catch((e) => {
				se === n && (oe.value = `未暂存：${e}`);
			});
		}
		function ue(e, t = !1) {
			(t ? !confirm("仅删除本地草稿？图包不会改变。") : !ge()) || _e(async () => {
				await ce;
				let n = await bn(e);
				if (!n) throw Error("草稿已不存在，请重新打开工坊");
				let r = JSON.stringify(e);
				t ? (await En(e, n.revision, null), N.value = N.value.filter((e) => JSON.stringify(e) !== r), se?.id === r && (se = void 0, oe.value = "已删除暂存，画布仍保留")) : (await xe(n.source, !0, n), [, s.value, c.value, l.value] = e, d.value = f.value, se = {
					id: r,
					revision: n.revision,
					expectedRef: n.expectedRef
				}, w.value = !0, oe.value = "已恢复草稿");
			});
		}
		function de(e) {
			if (pe || C.value) return;
			let t = e ? A : k, n = e ? k : A, r = t.value.at(-1);
			r && (t.value = t.value.slice(0, -1), n.value = [...n.value, r], le(), be());
		}
		function fe(e) {
			if (j.value || !(e.ctrlKey || e.metaKey) || e.target instanceof HTMLInputElement) return;
			let t = e.key.toLowerCase();
			(t === "z" || t === "y") && (e.preventDefault(), e.stopPropagation(), de(e.shiftKey || t === "y"));
		}
		let pe, me, he = !1;
		function ge() {
			return !C.value && a.value?.canLeave() !== !1 && (!w.value || confirm(`${oe.value}。离开当前画布？只有已暂存的修改可恢复。`));
		}
		t({ canLeave: ge }), On(() => {
			he = !0, M(), me?.close(), u.dispose();
		});
		async function _e(e) {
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
		Nn(() => {
			n.card && _e(async () => {
				o.value = await yn(n.card), N.value = await hn(n.card);
			});
		});
		function ve(e, t = 0) {
			let n = S.getContext("2d");
			n.globalCompositeOperation = e.restore ? "source-over" : "destination-out", n.lineCap = n.lineJoin = "round", n.lineWidth = e.radius * 2;
			let r = e.points[t];
			n.beginPath(), n.moveTo(...r), n.lineTo(r[0] + .01, r[1]);
			for (let r = t + 1; r < e.points.length; r++) n.lineTo(...e.points[r]);
			n.stroke();
		}
		function ye() {
			let e = y.value.getContext("2d");
			e.globalCompositeOperation = "copy", e.drawImage(x, 0, 0), e.globalCompositeOperation = "destination-in", e.drawImage(S, 0, 0);
		}
		function be() {
			if (!me) return;
			let { width: e, height: t } = me, n = x.getContext("2d");
			if (n.globalCompositeOperation = "copy", n.drawImage(me, 0, 0), T.value) {
				let r = n.getImageData(0, 0, e, t);
				Rd(r.data, e, t, {
					tolerance: ee.value,
					feather: !0
				}), n.putImageData(r, 0, 0);
			}
			let r = S.getContext("2d");
			r.globalCompositeOperation = "source-over", r.fillRect(0, 0, e, t);
			for (let e of k.value) ve(e);
			ye();
		}
		async function xe(e, t = !1, n) {
			let r = await dd(e);
			if (he) r.close();
			else {
				M(), se = void 0, oe.value = "", me?.close(), me = r;
				for (let e of [
					x,
					S,
					y.value
				]) e.width = r.width, e.height = r.height;
				A.value = [], k.value = n?.strokes.slice() ?? [], T.value = !!n?.cutout, ee.value = n?.tolerance ?? Id.tolerance, b.value = e, be(), i.value = !1, w.value = !t, O.value = `${r.width} × ${r.height} · ${t ? "已读取源图与遮罩" : "保留原始尺寸"}`;
			}
		}
		function Se(e) {
			let t = e.target, n = t.files?.[0];
			t.value = "", n && ge() && _e(async () => {
				await xe(n), d.value = n.name, le();
			});
		}
		function Ce(e) {
			let t = h.value?.[e];
			t && ge() && _e(async () => {
				let r = mn(t);
				if (!r) throw Error("外部引用请下载后从本地导入");
				let i = o.value?.edits?.[r], a = await Sn(n.card, i?.sourceId ?? r);
				if (!a) throw Error("图包缺少源图");
				await xe(a, !0, i), l.value = e, d.value = f.value;
			});
		}
		function we(e) {
			let t = y.value, n = t.getBoundingClientRect();
			return [(e.clientX - n.left) * t.width / n.width, (e.clientY - n.top) * t.height / n.height];
		}
		function Te(e) {
			!b.value || C.value || pe || e.button !== 0 || (y.value.setPointerCapture(e.pointerId), pe = {
				id: e.pointerId,
				stroke: {
					restore: E.value,
					radius: D.value / 2,
					points: [we(e)]
				}
			}, ve(pe.stroke), ye());
		}
		function Ee(e) {
			if (pe?.id !== e.pointerId) return;
			let { stroke: t } = pe;
			t.points.push(we(e)), ve(t, t.points.length - 2), ye();
		}
		function De(e) {
			pe?.id === e.pointerId && (e.type === "pointerup" && (A.value = [], k.value = [...k.value, pe.stroke], le()), pe = void 0, e.type !== "pointerup" && be());
		}
		function Oe() {
			b.value && !pe && s.value && l.value && (!g.value || confirm(`替换「${s.value} / ${c.value || "原装"} / ${l.value}」的显示图？`)) && _e(async () => {
				let e = b.value;
				await ce;
				let t = se?.id === ae.value ? se : void 0;
				if (N.value.some((e) => JSON.stringify(e) === ae.value) && !t?.revision) throw Error("同一目标已有未读取草稿，请先恢复、删除或换名另存");
				let r = await ne();
				o.value = await gn(n.card, s.value, [{
					mood: l.value,
					blob: r,
					draftRevision: t?.revision,
					edit: {
						source: e,
						strokes: k.value,
						cutout: T.value,
						tolerance: ee.value,
						expectedRef: t ? t.expectedRef : g.value
					}
				}], c.value), t?.revision && (N.value = N.value.filter((e) => JSON.stringify(e) !== t.id)), se = void 0, oe.value = "", d.value = f.value, w.value = !1, O.value = "已写入本地图包 · 可在设置 → 立绘取景校准";
			});
		}
		return (t, n) => e.card ? (z(), q("section", {
			key: 1,
			class: "studio-local",
			inert: C.value,
			onKeydown: fe,
			tabindex: "-1"
		}, [
			r.value ? (z(), X(Od, {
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
			b.value && !r.value ? (z(), q("button", {
				key: 1,
				type: "button",
				class: "drawer",
				"aria-expanded": i.value,
				onClick: n[1] ||= (e) => i.value = !i.value
			}, R(i.value ? "返回画布" : "素材与草稿") + " · " + R(f.value), 9, Hd)) : Y("", !0),
			H(K("div", { class: L(["workbench", {
				loaded: !!b.value,
				browsing: i.value
			}]) }, [
				K("div", Ud, [
					n[21] ||= K("strong", { class: "hint" }, "保存目标", -1),
					n[22] ||= K("small", { class: "hint" }, "改名另存，不切换画布", -1),
					K("label", null, [n[17] ||= U("人物", -1), H(K("input", {
						"onUpdate:modelValue": n[2] ||= (e) => s.value = e,
						list: "studio-people",
						placeholder: "角色名"
					}, null, 512), [[
						Un,
						s.value,
						void 0,
						{ trim: !0 }
					]])]),
					K("datalist", Wd, [(z(!0), q(Z, null, V(p.value, (e) => (z(), q("option", {
						key: e,
						value: e
					}, null, 8, Gd))), 128))]),
					K("label", null, [n[18] ||= U("造型", -1), H(K("input", {
						"onUpdate:modelValue": n[3] ||= (e) => c.value = e,
						list: "studio-looks",
						placeholder: "留空为原装"
					}, null, 512), [[
						Un,
						c.value,
						void 0,
						{ trim: !0 }
					]])]),
					K("datalist", Kd, [(z(!0), q(Z, null, V(m.value, (e, t) => (z(), q("option", {
						key: t,
						value: t
					}, null, 8, qd))), 128))]),
					K("label", null, [n[19] ||= U("表情", -1), H(K("input", {
						"onUpdate:modelValue": n[4] ||= (e) => l.value = e,
						list: "studio-moods"
					}, null, 512), [[
						Un,
						l.value,
						void 0,
						{ trim: !0 }
					]])]),
					K("datalist", Jd, [(z(!0), q(Z, null, V(h.value, (e, t) => (z(), q("option", {
						key: t,
						value: t
					}, null, 8, Yd))), 128))]),
					K("label", Xd, [U(R(b.value ? "更换图片" : "＋ 导入图片"), 1), K("input", {
						type: "file",
						accept: "image/png,image/webp,image/jpeg",
						onChange: Se
					}, null, 32)]),
					K("button", {
						type: "button",
						disabled: !g.value,
						onClick: n[5] ||= (e) => Ce(l.value)
					}, "读取此差分", 8, Zd),
					K("button", {
						type: "button",
						class: "import",
						disabled: !s.value || w.value,
						onClick: n[6] ||= (e) => r.value = !0
					}, "批量导入与造型整理", 8, Qd),
					w.value ? (z(), q("small", $d, "整理前请保存或重新打开工坊以保留草稿。")) : Y("", !0),
					p.value.length ? (z(), q("details", ef, [
						n[20] ||= K("summary", null, "人物与造型", -1),
						K("div", tf, [(z(!0), q(Z, null, V(p.value, (e) => (z(), q("button", {
							key: e,
							type: "button",
							"aria-pressed": e === s.value,
							onClick: (t) => {
								s.value = e, c.value = "";
							}
						}, R(e), 9, nf))), 128))]),
						K("div", rf, [(z(!0), q(Z, null, V(["", ...Object.keys(m.value ?? {})], (e) => (z(), q("button", {
							key: e,
							type: "button",
							"aria-pressed": e === c.value,
							onClick: (t) => c.value = e
						}, R(e || "原装"), 9, af))), 128))])
					])) : Y("", !0),
					N.value.length ? (z(), q("strong", of, "本地草稿 · " + R(N.value.length), 1)) : Y("", !0),
					(z(!0), q(Z, null, V(N.value, (e) => (z(), q("div", {
						key: JSON.stringify(e),
						class: "draft"
					}, [
						K("small", null, R(e[1]) + " / " + R(e[2] || "原装") + " / " + R(e[3]), 1),
						K("button", {
							type: "button",
							onClick: (t) => ue(e)
						}, "恢复草稿", 8, sf),
						K("button", {
							type: "button",
							onClick: (t) => ue(e, !0)
						}, "删除草稿", 8, cf)
					]))), 128)),
					h.value ? (z(), q("strong", lf, "已保存的差分")) : Y("", !0),
					o.value && h.value ? (z(), q("div", uf, [(z(!0), q(Z, null, V(h.value, (e, t) => (z(), q("button", {
						key: t,
						type: "button",
						"aria-pressed": t === l.value,
						title: `读取 ${t}`,
						onClick: (e) => Ce(String(t))
					}, [F(mn)(e) ? (z(), q("img", {
						key: 0,
						src: F(u).urlOf(o.value, e).url || void 0,
						alt: "",
						loading: "lazy"
					}, null, 8, ff)) : Y("", !0), U(" " + R(t), 1)], 8, df))), 128))])) : Y("", !0)
				]),
				j.value ? (z(), q("section", pf, [qn(Vl, ln(Yn(te.value)), null, 16)])) : Y("", !0),
				H(qn(Fd, {
					ref_key: "board",
					ref: v,
					source: b.value,
					diameter: D.value,
					restore: E.value,
					onBegin: Te,
					onMove: Ee,
					onFinish: De
				}, null, 8, [
					"source",
					"diameter",
					"restore"
				]), [[Gn, !j.value]]),
				K("div", mf, [
					K("button", {
						type: "button",
						disabled: !b.value,
						onClick: re
					}, R(j.value ? "返回修图" : "演出取景预览"), 9, hf),
					K("button", {
						type: "button",
						disabled: !b.value || !s.value || !l.value,
						onClick: le
					}, "暂存到当前目标", 8, gf),
					j.value ? Y("", !0) : (z(), q("fieldset", {
						key: 0,
						disabled: !b.value
					}, [
						n[24] ||= K("legend", null, "修整背景", -1),
						K("label", vf, [H(K("input", {
							"onUpdate:modelValue": n[7] ||= (e) => T.value = e,
							type: "checkbox",
							onChange: n[8] ||= (e) => {
								le(), be();
							}
						}, null, 544), [[zn, T.value]]), n[23] ||= U(" 抠除纯色背景", -1)]),
						T.value ? (z(), q("label", yf, [U("容差 " + R(ee.value), 1), H(K("input", {
							"onUpdate:modelValue": n[9] ||= (e) => ee.value = e,
							type: "range",
							min: "0",
							max: "160",
							onChange: n[10] ||= (e) => {
								le(), be();
							}
						}, null, 544), [[
							Un,
							ee.value,
							void 0,
							{ number: !0 }
						]])])) : Y("", !0),
						K("button", {
							type: "button",
							"aria-pressed": !E.value,
							onClick: n[11] ||= (e) => E.value = !1
						}, "擦除", 8, bf),
						K("button", {
							type: "button",
							"aria-pressed": E.value,
							onClick: n[12] ||= (e) => E.value = !0,
							"aria-label": "恢复笔刷区域"
						}, "恢复", 8, xf),
						K("label", Sf, [U("笔径 " + R(D.value) + " px", 1), H(K("input", {
							"onUpdate:modelValue": n[13] ||= (e) => D.value = e,
							type: "range",
							min: "2",
							max: "240"
						}, null, 512), [[
							Un,
							D.value,
							void 0,
							{ number: !0 }
						]])]),
						K("button", {
							type: "button",
							disabled: !k.value.length,
							onClick: n[14] ||= (e) => de(!1)
						}, "撤销一笔", 8, Cf),
						K("button", {
							type: "button",
							disabled: !A.value.length,
							onClick: n[15] ||= (e) => de(!0)
						}, "重做一笔", 8, wf),
						K("button", {
							type: "button",
							onClick: n[16] ||= (e) => {
								A.value = [], k.value = [], T.value = !1, le(), be();
							}
						}, "还原源图")
					], 8, _f))
				])
			], 2), [[Gn, !r.value]]),
			H(K("footer", null, [K("div", null, [oe.value || b.value ? (z(), q("small", Tf, R(oe.value || d.value), 1)) : Y("", !0), K("span", Ef, R(w.value ? "未写入图包 · " : "") + R(O.value), 1)]), K("button", {
				class: "primary",
				type: "button",
				disabled: !b.value || !s.value || !l.value,
				onClick: Oe
			}, "保存到图包", 8, Df)], 512), [[Gn, !r.value]])
		], 40, Vd)) : (z(), q("p", Bd, "请先打开角色聊天，指定图包归属。"));
	}
}), [["__scopeId", "data-v-bdc504a9"]]);
// src/studio/runner.ts
function kf(e) {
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
async function Af(e, t, n, r, i, a, o) {
	let s = de(t, n), c = await lr(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: xe(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await zd(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var jf = ["onKeydown"], Mf = { class: "stgal-studio-head" }, Nf = ["title"], Pf = { "aria-label": "立绘来源" }, Ff = [
	"aria-pressed",
	"disabled",
	"onClick"
], If = { class: "generator" }, Lf = { class: "stgal-studio-form" }, Rf = ["inert"], zf = { class: "stgal-studio-row" }, Bf = ["value"], Vf = ["value"], Hf = { class: "stgal-studio-row" }, Uf = { class: "stgal-studio-row" }, Wf = { class: "stgal-studio-row stgal-studio-row-top" }, Gf = { class: "stgal-studio-row" }, Kf = { class: "stgal-studio-row" }, qf = ["disabled"], Jf = { class: "stgal-studio-row" }, Yf = ["disabled"], Xf = { class: "stgal-studio-moods" }, Zf = ["value"], Qf = {
	key: 0,
	class: "base-options"
}, $f = [
	"aria-pressed",
	"disabled",
	"onClick"
], ep = ["src"], tp = { class: "stgal-studio-actions" }, np = ["disabled"], rp = ["disabled"], ip = ["disabled"], ap = ["disabled"], op = { key: 1 }, sp = { "data-stgal-studio-mode": "" }, cp = {
	key: 2,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, lp = { class: "results" }, up = { class: "review" }, dp = ["aria-pressed", "onClick"], fp = { class: "stgal-studio-grid" }, pp = { key: 0 }, mp = ["data-stgal-studio-cell", "data-stgal-studio-state"], hp = { class: "stgal-studio-thumb" }, gp = ["src", "alt"], _p = { key: 1 }, vp = {
	key: 2,
	class: "stgal-studio-error"
}, yp = { key: 3 }, bp = { class: "stgal-studio-cell-bar" }, xp = { key: 0 }, Sp = ["onUpdate:modelValue"], Cp = ["disabled", "onClick"], wp = ["disabled", "onClick"], Tp = "平和", Ep = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Zr(n.host)[0] ?? "", o = {
			local: "本地素材",
			generate: "生成差分",
			export: "图包导出"
		}, s = I("local"), c = I(), l = n.settings.studio, u = (e) => rn(e.name, e.outfit ?? ""), d = I(l.dna[0] ? u(l.dna[0]) : ""), f = cn(structuredClone(l.dna[0] ?? Ht(""))), p = I([...l.moods]), m = cn(/* @__PURE__ */ new Map()), h = I(!1), g = I(""), _ = I(null), v = I(""), y = null, b = (e) => {
			let t = m.get(e);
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
			}, m.set(e, t)), t;
		}, x = I("all"), S = I([]), C = I(""), w = G(() => a(f)), T = G(() => !!w.value && !!C.value && C.value === m.get(Tp)?.url && !!re(w.value)), E = G(() => [...m].filter(([e, t]) => T.value && p.value.includes(e) && t.state === "done" && t.keep && t.blob)), D = G(() => !h.value && !!f.name.trim() && !!f.appearance.trim()), O = G(() => p.value.filter((e) => {
			let t = m.get(e);
			return x.value === "all" || t?.state === "done" && (x.value === "done" || t.keep);
		}));
		function ee() {
			let e = a(f);
			if (!e) return;
			let t = l.dna.findIndex((t) => u(t) === u(e));
			t >= 0 ? l.dna.splice(t, 1, e) : l.dna.push(e), d.value = u(e), l.moods = [...p.value], P(n.host);
		}
		function k() {
			for (let [e, t] of m) e !== Tp && t.url && URL.revokeObjectURL(t.url);
			m.clear(), S.value.forEach((e) => URL.revokeObjectURL(e.url)), x.value = "all", S.value = [], C.value = "";
		}
		function j(e) {
			if (S.value.length && !confirm("切换造型会清空未保存的生成候选，继续？")) return;
			let t = l.dna.find((t) => u(t) === e);
			Object.assign(f, structuredClone(t ?? Ht(""))), d.value = t ? u(t) : "", k();
		}
		function M() {
			f.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function te() {
			let e = await mr(n.settings);
			_.value = e ? e.img2img : null, v.value = e?.label ?? "";
		}
		let ne = G(() => _.value === null ? "没有可用的出图通道" : _.value ? `图生图差分（${v.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${v.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function re(e) {
			let t = m.get(Tp);
			return t?.state === "done" && t.raw && t.key === kf(e) ? t.raw : null;
		}
		function N(e) {
			if (w.value && e.key === kf(w.value) && !h.value && (![...m].some(([e, t]) => e !== Tp && t.blob) || confirm("更换基准会清除尚未写入的旧差分，继续？"))) {
				for (let [e, t] of m) e !== Tp && t.url && URL.revokeObjectURL(t.url);
				m.clear(), m.set(Tp, { ...e }), C.value = e.url, g.value = `已确认基准 · 种子 ${e.seed}`;
			}
		}
		async function ie(e, t) {
			let r = b(e), i = { ...r };
			r.state = "running", r.error = "";
			try {
				let o = a(f);
				if (!o) throw Error("请先填写角色名");
				let s = l.cutout ? {
					tolerance: l.tolerance,
					feather: !0
				} : null, c = e !== Tp && _.value ? re(o) : null;
				if (e !== Tp && _.value && !c) throw Error("请先画底图（平和）");
				let u = c ? {
					blob: c,
					strength: l.strength
				} : void 0, d = e === Tp ? o : {
					...o,
					seed: b(Tp).seed
				}, p = await Af(n.settings, d, e, t, s, y?.signal, u);
				if (y?.signal.aborted) throw Error("已停止");
				e !== Tp && r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(p.blob),
					blob: p.blob,
					raw: p.raw,
					key: kf(o),
					seed: p.seed,
					tolerance: s?.tolerance,
					attempt: t
				}), e === Tp && (S.value.push({ ...r }), Object.assign(r, i));
			} catch (e) {
				i.blob ? Object.assign(r, i) : r.state = "error", g.value = r.error = e?.message ?? String(e);
			}
		}
		async function ae(e, t) {
			if (D.value && e.length) {
				ee(), h.value = !0, g.value = "", y = new AbortController();
				try {
					await te();
					for (let n of e) if (y.signal.aborted || (await ie(n, t(n)), n === Tp && _.value && b(n).state !== "done")) break;
				} catch (e) {
					g.value = String(e);
				} finally {
					h.value = !1, y = null;
				}
			}
		}
		let oe = () => ae([Tp], () => S.value.filter((e) => w.value && e.key === kf(w.value)).length);
		function se() {
			if (!T.value) return;
			let e = p.value.filter((e) => e !== Tp && b(e).state !== "done");
			if (!e.length) g.value = "没有待生成差分，可单独重画";
			else if (confirm(`将请求生成 ${e.length} 张差分，可能消耗额度。继续？`)) return ae(e, () => 0);
		}
		function ce(e) {
			if (e === Tp) return oe();
			if (T.value) return ae([e], () => b(e).attempt + 1);
		}
		async function le(e) {
			let { name: t, outfit: n = "" } = w.value, r = (await yn(i))?.library, a = n ? r?.characterOutfits[t]?.[n]?.moods : r?.characters[t];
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
		async function ue(e) {
			if (T.value && i && !h.value) {
				h.value = !0;
				try {
					let t = b(e), [n] = await le([[e, t]]);
					await En([
						i,
						w.value.name,
						w.value.outfit ?? "",
						e
					], 0, n.edit), t.keep = !1, s.value = "local";
				} catch (e) {
					g.value = String(e);
				} finally {
					h.value = !1;
				}
			}
		}
		let de = () => y?.abort();
		async function fe() {
			if (!h.value && i && E.value.length) {
				ee(), h.value = !0;
				try {
					let e = await le(E.value), t = e.filter((e) => e.edit.expectedRef).map((e) => e.mood);
					if (t.length && !confirm(`确认覆盖已有表情：${t.join("、")}？`)) return;
					await gn(i, w.value.name, e, w.value.outfit), g.value = `已写入「${i}」图包：${f.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					g.value = `写入失败：${e?.message ?? e}`;
				} finally {
					h.value = !1;
				}
			}
		}
		function pe(e) {
			!h.value && s.value !== e && c.value?.canLeave() !== !1 && (s.value = e);
		}
		function me() {
			h.value || c.value?.canLeave() === !1 || (!S.value.length || confirm("关闭将清除本次生成候选。已写入图包和已暂存的素材会保留。继续？")) && r("close");
		}
		return B(p, () => {
			l.moods = [...p.value], P(n.host);
		}), B(s, (e) => {
			e === "generate" && te().catch((e) => {
				g.value = String(e);
			});
		}), On(() => {
			y?.abort(), k();
		}), (t, n) => (z(), q("div", {
			class: "stgal-studio",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "立绘工坊",
			"data-stgal-studio": "",
			onKeydown: Ln(J(me, ["stop"]), ["esc"])
		}, [
			K("header", Mf, [
				n[16] ||= K("b", null, "立绘工坊", -1),
				K("span", {
					class: "stgal-studio-card",
					title: F(i)
				}, R(F(i) || "未打开角色聊天"), 9, Nf),
				K("nav", Pf, [(z(), q(Z, null, V(o, (e, t) => K("button", {
					key: t,
					type: "button",
					"aria-pressed": s.value === t,
					disabled: h.value,
					onClick: (e) => pe(t)
				}, R(e), 9, Ff)), 64))]),
				K("button", {
					type: "button",
					class: "stgal-studio-close",
					"aria-label": "关闭工坊",
					title: "关闭工坊",
					onClick: me
				}, "✕")
			]),
			s.value === "export" ? (z(), X(ud, {
				key: 0,
				card: F(i)
			}, null, 8, ["card"])) : Y("", !0),
			s.value === "local" ? (z(), X(Of, {
				key: 1,
				ref_key: "workspace",
				ref: c,
				card: F(i),
				reader: e.settings.reader
			}, null, 8, ["card", "reader"])) : Y("", !0),
			H(K("div", If, [K("section", Lf, [
				n[31] ||= K("strong", null, "角色与服装", -1),
				K("div", {
					inert: h.value,
					class: "dna-fields"
				}, [
					K("div", zf, [n[18] ||= K("label", null, "已存角色", -1), K("select", {
						value: d.value,
						"data-stgal-studio-field": "pick",
						onChange: n[0] ||= (e) => j(e.target.value)
					}, [n[17] ||= K("option", { value: "" }, "（新角色）", -1), (z(!0), q(Z, null, V(F(l).dna, (e) => (z(), q("option", {
						key: u(e),
						value: u(e)
					}, R(e.name) + " · " + R(e.outfit || "原装"), 9, Vf))), 128))], 40, Bf)]),
					K("div", Hf, [n[19] ||= K("label", null, "角色名", -1), H(K("input", {
						"onUpdate:modelValue": n[1] ||= (e) => f.name = e,
						type: "text",
						placeholder: "与 [igs-char:名|…] 中一致",
						"data-stgal-studio-field": "name"
					}, null, 512), [[Un, f.name]])]),
					K("div", Uf, [
						n[20] ||= K("label", null, "造型名", -1),
						H(K("input", {
							"onUpdate:modelValue": n[2] ||= (e) => f.outfit = e,
							type: "text",
							placeholder: "留空为原装",
							"data-stgal-studio-field": "outfit"
						}, null, 512), [[
							Un,
							f.outfit,
							void 0,
							{ trim: !0 }
						]]),
						n[21] ||= K("label", null, "服装标签", -1),
						H(K("input", {
							"onUpdate:modelValue": n[3] ||= (e) => f.clothing = e,
							type: "text",
							placeholder: "school uniform, blue skirt",
							"data-stgal-studio-field": "clothing"
						}, null, 512), [[Un, f.clothing]])
					]),
					K("div", Wf, [n[22] ||= K("label", null, "外观标签", -1), H(K("textarea", {
						"onUpdate:modelValue": n[4] ||= (e) => f.appearance = e,
						rows: "3",
						placeholder: "1girl, silver hair, long hair, blue eyes, …",
						"data-stgal-studio-field": "appearance"
					}, null, 512), [[Un, f.appearance]])]),
					K("details", null, [
						n[30] ||= K("summary", null, "尺寸、种子与抠图参数", -1),
						K("div", Gf, [n[23] ||= K("label", null, "负面词", -1), H(K("input", {
							"onUpdate:modelValue": n[5] ||= (e) => f.negativePrompt = e,
							type: "text",
							"data-stgal-studio-field": "negative"
						}, null, 512), [[Un, f.negativePrompt]])]),
						K("div", Kf, [
							n[24] ||= K("label", null, "尺寸", -1),
							H(K("input", {
								"onUpdate:modelValue": n[6] ||= (e) => f.width = e,
								type: "number",
								step: "64",
								min: "256",
								max: "2048",
								"data-stgal-studio-field": "width"
							}, null, 512), [[
								Un,
								f.width,
								void 0,
								{ number: !0 }
							]]),
							n[25] ||= K("span", null, "×", -1),
							H(K("input", {
								"onUpdate:modelValue": n[7] ||= (e) => f.height = e,
								type: "number",
								step: "64",
								min: "256",
								max: "2048",
								"data-stgal-studio-field": "height"
							}, null, 512), [[
								Un,
								f.height,
								void 0,
								{ number: !0 }
							]]),
							n[26] ||= K("label", null, "种子", -1),
							H(K("input", {
								"onUpdate:modelValue": n[8] ||= (e) => f.seed = e,
								type: "number",
								class: "stgal-studio-seed",
								"data-stgal-studio-field": "seed"
							}, null, 512), [[
								Un,
								f.seed,
								void 0,
								{ number: !0 }
							]]),
							K("button", {
								type: "button",
								title: "换一个种子",
								disabled: h.value,
								onClick: M
							}, "🎲", 8, qf)
						]),
						K("div", Jf, [
							K("label", null, [H(K("input", {
								"onUpdate:modelValue": n[9] ||= (e) => F(l).cutout = e,
								type: "checkbox",
								onChange: n[10] ||= (t) => F(P)(e.host)
							}, null, 544), [[zn, F(l).cutout]]), n[27] ||= U(" 抠除纯色背景", -1)]),
							n[28] ||= K("label", null, "容差", -1),
							H(K("input", {
								"onUpdate:modelValue": n[11] ||= (e) => F(l).tolerance = e,
								type: "number",
								min: "0",
								max: "160",
								onChange: n[12] ||= (t) => F(P)(e.host)
							}, null, 544), [[
								Un,
								F(l).tolerance,
								void 0,
								{ number: !0 }
							]]),
							n[29] ||= K("label", null, "差分强度", -1),
							H(K("input", {
								"onUpdate:modelValue": n[13] ||= (e) => F(l).strength = e,
								type: "number",
								min: "0.1",
								max: "0.9",
								step: "0.05",
								title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
								disabled: _.value === !1,
								"data-stgal-studio-field": "strength",
								onChange: n[14] ||= (t) => F(P)(e.host)
							}, null, 40, Yf), [[
								Un,
								F(l).strength,
								void 0,
								{ number: !0 }
							]])
						])
					]),
					K("details", null, [K("summary", null, "选择表情 · 已选 " + R(p.value.length) + " 项", 1), K("div", Xf, [(z(!0), q(Z, null, V(F(A), (e) => (z(), q("label", { key: e }, [H(K("input", {
						"onUpdate:modelValue": n[15] ||= (e) => p.value = e,
						type: "checkbox",
						value: e
					}, null, 8, Zf), [[zn, p.value]]), U(" " + R(e), 1)]))), 128))])])
				], 8, Rf),
				S.value.length ? (z(), q("div", Qf, [(z(!0), q(Z, null, V(S.value, (e) => (z(), q("button", {
					key: e.url,
					type: "button",
					"aria-pressed": T.value && C.value === e.url,
					disabled: h.value || !w.value || e.key !== F(kf)(w.value) || T.value && C.value === e.url,
					onClick: (t) => N(e)
				}, [K("img", {
					src: e.url,
					alt: "基准候选"
				}, null, 8, ep), U(R(T.value && C.value === e.url ? "已选" : "确认基准") + " · " + R(e.seed), 1)], 8, $f))), 128))])) : Y("", !0),
				K("div", tp, [
					K("button", {
						type: "button",
						disabled: h.value || !w.value,
						onClick: ee
					}, "保存造型", 8, np),
					K("button", {
						type: "button",
						disabled: !D.value,
						"data-stgal-studio-action": "base",
						onClick: oe
					}, "试画底图（平和）", 8, rp),
					K("button", {
						type: "button",
						disabled: !D.value || !T.value,
						"data-stgal-studio-action": "all",
						onClick: se
					}, "批量生成所选表情", 8, ip),
					h.value ? (z(), q("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: de
					}, "停止")) : Y("", !0),
					K("button", {
						type: "button",
						disabled: h.value || !F(i) || !E.value.length,
						class: "primary",
						"data-stgal-studio-action": "commit",
						onClick: fe
					}, " 写入图包（" + R(E.value.length) + "） ", 9, ap)
				]),
				T.value ? Y("", !0) : (z(), q("small", op, "先试画一张或多张底图，再点击候选确认基准。每次试画均会调用出图通道。")),
				K("small", sp, R(ne.value), 1),
				g.value ? (z(), q("div", cp, R(g.value), 1)) : Y("", !0)
			]), K("section", lp, [K("div", up, [n[32] ||= K("strong", null, "差分审阅", -1), (z(), q(Z, null, V({
				all: "全部",
				done: "已生成",
				kept: "保留"
			}, (e, t) => K("button", {
				key: t,
				type: "button",
				"aria-pressed": x.value === t,
				onClick: (e) => x.value = t
			}, R(e), 9, dp)), 64))]), K("div", fp, [O.value.length ? Y("", !0) : (z(), q("small", pp, "暂无匹配的差分")), (z(!0), q(Z, null, V(O.value, (e) => (z(), q("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": b(e).state
			}, [K("div", hp, [b(e).url ? (z(), q("img", {
				key: 0,
				src: b(e).url,
				alt: e
			}, null, 8, gp)) : b(e).state === "running" ? (z(), q("span", _p, "出图中…")) : b(e).state === "error" ? (z(), q("span", vp, R(b(e).error), 1)) : (z(), q("span", yp, "未生成"))]), K("div", bp, [
				K("b", null, R(e), 1),
				b(e).state === "done" ? (z(), q("label", xp, [H(K("input", {
					"onUpdate:modelValue": (t) => b(e).keep = t,
					type: "checkbox"
				}, null, 8, Sp), [[zn, b(e).keep]]), n[33] ||= U(" 保留", -1)])) : Y("", !0),
				T.value && b(e).blob ? (z(), q("button", {
					key: 1,
					type: "button",
					disabled: h.value || !F(i),
					onClick: (t) => ue(e)
				}, "转草稿修边", 8, Cp)) : Y("", !0),
				K("button", {
					type: "button",
					disabled: !D.value || e !== Tp && !T.value,
					title: "换种子重画这一张",
					onClick: (t) => ce(e)
				}, "重画", 8, wp)
			])], 8, mp))), 128))])])], 512), [[Gn, s.value === "generate"]])
		], 40, jf));
	}
}), [["__scopeId", "data-v-3e253b1f"]]), Dp = "data-stgal-select-native", Op = "(max-width: 640px)", kp = 0, Ap = /* @__PURE__ */ new WeakMap(), jp = /* @__PURE__ */ new WeakSet();
function Mp(e, t, n, r) {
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
var Np = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function Pp(e) {
	if (Ap.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${Np}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, Rp?.entry.select === e && Rp.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	Ap.set(e, o), e.setAttribute(Dp, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), Mp(e, HTMLSelectElement.prototype, "value", a), Mp(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) jp.has(t) || (jp.add(t), Mp(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => Rp?.entry === o ? Hp() : Bp(o)), n.addEventListener("keydown", (e) => Kp(e, o)), a();
}
function Fp(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function Ip(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function Lp(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!Ip(e)) {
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
var Rp = null;
function zp(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function Bp(e) {
	Hp();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(Op).matches, i = `stgal-select-${++kp}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(Lp(n))) a.style.setProperty(e, t);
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
	Rp = l, l.render();
	let u = Fp(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), Vp(a, n, r), Wp(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && Up(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && Hp();
	}, f = (e) => {
		a.contains(e.target) || Hp();
	}, p = () => Hp();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => Hp()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function Vp(e, t, n) {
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
function Hp() {
	let e = Rp;
	Rp = null, e?.cleanup();
}
function Up(e, t) {
	let { select: n, button: r } = e;
	Hp(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function Wp(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Gp(e, t) {
	e.active = t, e.render(), Wp(e.list);
}
function Kp(e, t) {
	if (e.key === "Tab") {
		Hp();
		return;
	}
	let n = Rp?.entry === t ? Rp : null, r = zp(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), Bp(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Gp(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Gp(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Gp(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Gp(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), Up(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), Hp();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Gp(n, o);
	}
}
var qp = /* @__PURE__ */ new WeakSet();
function Jp(e) {
	if (qp.has(e)) return;
	qp.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	Mp(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function Yp(e) {
	e instanceof HTMLSelectElement ? Pp(e) : e instanceof HTMLInputElement && e.type === "range" && Jp(e), e.querySelectorAll?.("select").forEach((e) => Pp(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => Jp(e));
}
function Xp(e) {
	Yp(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && Yp(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || Ap.get(e)?.button.remove();
		});
		Rp && !Rp.entry.select.isConnected && Hp();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), Rp && e.contains(Rp.entry.button) && Hp();
	};
}
// src/ui/studio-root.ts
var Zp = "stgal-studio-root", Qp = null, $p = null;
function em(e, t) {
	if (Qp) return;
	let n = document.createElement("div");
	n.id = Zp, n.className = "stgal-studio-overlay", Sr().appendChild(n), Qp = Wn(Ep, {
		host: e,
		settings: t,
		onClose: tm
	}), Qp.mount(n), $p = Xp(n);
}
function tm() {
	$p?.(), $p = null, Qp?.unmount(), Qp = null, document.getElementById(Zp)?.remove();
}
// src/ui/settings/sections.ts
function nm(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function rm(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function im(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function am(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${nm(t)}</option>`).join("")}</select>`;
}
var om = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function sm(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${am("data-stgal", "layout", om, e)}
        </div>
    `;
}
function cm(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function lm(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = Lt.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${am("data-stgal-reader", "window", x, t.window)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoHome" ${t.autoHome ? "checked" : ""}><span>首次从开场进入时显示游戏主页</span></label>
        <label class="stgal-settings-row">
            <span>游戏主页风格</span>
            ${am("data-stgal-reader", "homeStyle", Object.entries(Ot), t.homeStyle)}
        </label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <details><summary>纵向阅读 · 翻页、头像与底纱</summary>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${am("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${am("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${am("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${am("data-stgal-reader", "avatarStyle", dm("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${am("data-stgal-reader", "edge", dm("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${am("data-stgal-reader", "userSide", dm("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${am("data-stgal-reader", "moodSize", dm("moodSize"), t.moodSize)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向情绪符号</span>
            ${am("data-stgal-reader", "emotion", dm("emotion"), t.emotion)}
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
var um = {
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
function dm(e) {
	let t = um[e];
	return Be[e].map((e) => [e, t[e]]);
}
var fm = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function pm(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : fm.has(r) ? Number(e.value) : e.value;
			n.reader = St({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, P(t), Za.value++;
		});
	});
}
var mm = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, hm = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, gm = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function _m(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? nm(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function vm(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${am("data-stgal-tb", "plate", qe.map((e) => [e, mm[e]]), t.plate)}
        </div>
        ${_m("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${am("data-stgal-tb", "split", kt.map((e) => [e, hm[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${_m("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${am("data-stgal-tb", "dialogBarAlign", le.map((e) => [e, gm[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function ym(e, t, n) {
	let r = (e) => {
		n.toolbar = ht({
			...n.toolbar,
			...e
		}), P(t), Ja.value++, i();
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
			let t = tt();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = vm(n);
		}
	});
}
function bm(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function xm(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), P(t), di(t, n);
	});
}
function Sm() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊支持本地导入、修整透明背景和生成差分。</small>\n        <hr>\n        <b>默认背景</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"default-bg\"></button>\n        </div>\n        <small data-stgal=\"default-bg-hint\"></small>\n    ";
}
function Cm(e, t) {
	e.querySelector("[data-stgal=\"default-bg\"]").textContent = t ? "移除默认背景" : "加入默认背景", e.querySelector("[data-stgal=\"default-bg-hint\"]").textContent = t ? `已加入内置的 ${Gr.length} 个场景（现代 ${Gr.filter((e) => !e.ancient).length}、古风 ${Gr.filter((e) => e.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。` : "内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。";
}
async function wm(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = fn(t);
	return await wn(n), n.characterName;
}
function Tm(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await _n();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${nm(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${rm(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${nm(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${nm(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => em(t, n)), Cm(e, n.defaultBackgrounds), r("default-bg").addEventListener("click", () => {
		n.defaultBackgrounds = !n.defaultBackgrounds, P(t), Ya.value++, Cm(e, n.defaultBackgrounds), di(t, n), im("success", n.defaultBackgrounds ? "已加入默认背景。" : "已移除默认背景。");
	});
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				im("success", `已导入角色卡「${await wm(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				im("error", `导入失败：${e.message}`);
			}
			await a(), di(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await xn(i), await a(), di(t, n));
	}), a();
	let s = () => {
		a(), di(t, n);
	};
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function Em() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Dm(e, t, n) {
	Object.assign(t, St(n)), P(e), we(t.theme), Fr(t), Ya.value++, di(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function Om(e, t, n, r) {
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
			Dm(t, n, i.settings), im("success", "设置已导入。"), r();
		} catch (e) {
			im("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var km = ["data-tab"], Am = { class: "stgal-ix-bar" }, jm = { class: "stgal-ix-title" }, Mm = { class: "stgal-set-location" }, Nm = { class: "stgal-set-policy" }, Pm = { class: "stgal-set-main" }, Fm = ["aria-orientation"], Im = {
	class: "stgal-set-category",
	"aria-hidden": "true"
}, Lm = [
	"data-stgal-set-tab",
	"tabindex",
	"aria-selected",
	"onClick"
], Rm = ["data-stgal-set-body"], zm = 640, Bm = /* @__PURE__ */ W({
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
		], a = I(null), o = I(null), s = I(typeof window < "u" && window.innerWidth <= zm), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="reader"><b>阅读方式</b>${sm(c.chosenLayout.value)}${lm(s)}</div>
                <div data-stgal="theme">${zs(s)}</div>`, Vs(u(t, "theme"), r, s), cm(t, (e) => c.setLayout(e)), pm(u(t, "reader"), r, s);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${Nu()}</div><hr><div data-stgal="choices">${Iu(s)}</div>`, Pu(u(t, "playback")), Ru(u(t, "choices"), r, s);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${qu(s)}</div>`, Yu(u(t, "stage"), r, s);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${vm(s)}</div>`, ym(u(t, "toolbar"), r, s);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${Zu(s)}</div>`, Qu(u(t, "draw"), r, s);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${Sm()}</div>`, l = Tm(u(t, "assets"), r, s);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), Gt();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${bm(s)}</div><hr><div data-stgal="data">${Em()}</div>`, xm(t, r, s), Om(t, r, s, () => {
					Ja.value++, d("data");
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
			let t = qa.findIndex(([e]) => e === Q.value.tab), n = qa.length, r = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (t + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1) + n) % n;
			p(qa[r][0]), a.value?.querySelectorAll(".stgal-set-tab")[r]?.focus();
		}
		function p(e) {
			Q.value = {
				...Q.value,
				tab: e
			};
		}
		let m = I(Q.value.tab === "framing");
		return B(() => Q.value.tab, (e) => {
			e === "framing" && (m.value = !0), kn(() => d(e));
		}), Nn(() => {
			if (es("open"), d(Q.value.tab), kn(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= zm);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), On(() => {
			es("close"), l?.(), c?.disconnect();
		}), (e, t) => (z(), q("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= J((e) => r("close"), ["self"]), t[2] ||= J(() => {}, ["stop"])]
		}, [K("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: L(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": F(Q).tab
		}, [K("header", Am, [
			K("b", jm, [t[3] ||= U("设置 ", -1), K("span", Mm, "/　" + R(F(qa).find(([e]) => e === F(Q).tab)?.[1]), 1)]),
			K("small", Nm, R(F(Q).tab === "framing" ? "手动保存" : [
				"look",
				"play",
				"stage",
				"toolbar"
			].includes(F(Q).tab) ? "调整即生效" : ""), 1),
			K("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭设置",
				"data-stgal-settings-close": "",
				onClick: t[0] ||= (e) => r("close")
			}, "×")
		]), K("div", Pm, [
			K("nav", {
				class: "stgal-set-tabs",
				role: "tablist",
				"aria-label": "设置分区",
				"aria-orientation": s.value ? "horizontal" : "vertical",
				onKeydown: f
			}, [(z(!0), q(Z, null, V(F(Ka), (e) => (z(), q(Z, { key: e.label }, [K("span", Im, R(e.label), 1), (z(!0), q(Z, null, V(e.tabs, ([e, t]) => (z(), q("button", {
				key: e,
				type: "button",
				role: "tab",
				class: "stgal-set-tab",
				"data-stgal-set-tab": e,
				tabindex: F(Q).tab === e ? 0 : -1,
				"aria-selected": F(Q).tab === e,
				onClick: (t) => p(e)
			}, R(t), 9, Lm))), 128))], 64))), 128))], 40, Fm),
			m.value ? H((z(), X(ju, Fn({
				key: 0,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": "framing"
			}, n), null, 16)), [[Gn, F(Q).tab === "framing"]]) : Y("", !0),
			F(Q).tab === "framing" ? Y("", !0) : (z(), q("div", {
				key: 1,
				ref_key: "bodyEl",
				ref: o,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": F(Q).tab
			}, null, 8, Rm))
		])], 10, km)]));
	}
}), Vm = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
	__name: "OrbitField",
	props: { tint: {} },
	setup(e) {
		let t = e, n = I(), r;
		return Nn(() => {
			let e = n.value, i = e.getContext("2d");
			if (!i) return;
			let a = matchMedia("(prefers-reduced-motion: reduce)"), o = getComputedStyle(e).color;
			B(() => t.tint, () => {
				o = getComputedStyle(e).color, a.matches && f(0);
			}, { flush: "post" });
			let s = 0, c = 0, l = 0, u = 0, d = Array.from({ length: 96 }, (e, t) => ({
				x: t * 73 % 97 / 97,
				y: t * t * 17 % 199 / 199,
				phase: t * 2.39
			})), f = (e) => {
				let t = c >= s ? 30 : 42;
				i.clearRect(0, 0, s, c), i.fillStyle = i.strokeStyle = o, i.font = "10px monospace", i.textAlign = "center", i.globalAlpha = .075, i.beginPath();
				for (let e = .5; e < s; e += t) i.moveTo(e, 0), i.lineTo(e, c);
				for (let e = .5; e < c; e += t) i.moveTo(0, e), i.lineTo(s, e);
				i.stroke();
				for (let n of d) {
					let r = Math.floor(s * n.x / t) * t + .5, a = Math.floor(c * n.y / t) * t + .5, o = (.5 + .5 * Math.sin(e * 1.4 + n.phase)) ** 4;
					i.globalAlpha = o * .07, i.fillRect(r, a, t, t), i.globalAlpha = .09 + o * .48, i.fillRect(r - 1, a - 1, 2, 2), o > .1 && i.fillText(Math.floor(e + n.phase * 17).toString(16).slice(-2).toUpperCase(), r + t / 2, a + t / 2 + 3);
				}
				for (let n = 1; n * t < c; n += 2) {
					let r = (n * 137 + e * (45 + n % 5 * 12)) % (s + 120);
					for (let e = 0; e < 16; e++) i.globalAlpha = .7 * (1 - e / 16) ** 2, i.fillRect(r - e * 7, n * t, e ? 5 : 3, e ? 1 : 2);
				}
			};
			function p(e) {
				e - u >= 40 && (f(e / 1e3), u = e), l = requestAnimationFrame(p);
			}
			let m = () => {
				if (cancelAnimationFrame(l), s = e.clientWidth, c = e.clientHeight, !s || !c || document.hidden) return;
				let t = Math.min(devicePixelRatio, 1.5, 2048 / Math.max(s, c));
				e.width = Math.round(s * t), e.height = Math.round(c * t), i.setTransform(t, 0, 0, t, 0, 0), f(0), a.matches || (l = requestAnimationFrame(p));
			}, h = new ResizeObserver(m);
			h.observe(e), a.addEventListener("change", m), document.addEventListener("visibilitychange", m), r = () => {
				cancelAnimationFrame(l), h.disconnect(), a.removeEventListener("change", m), document.removeEventListener("visibilitychange", m);
			};
		}), Vn(() => r?.()), (e, t) => (z(), q("canvas", {
			ref_key: "field",
			ref: n,
			"aria-hidden": "true"
		}, null, 512));
	}
}), [["__scopeId", "data-v-027a7cae"]]);
// src/ui/moon-scene.ts
function Hm(e, t, n) {
	let r = e.querySelector(".river"), i = r.querySelector("canvas"), a = i.getContext("2d"), o = r.querySelector("svg"), s = e.querySelector(".picture"), c = s.querySelector("canvas"), l = c.getContext("2d"), u = 43, d = "", f = () => (u = u * 16807 % 0x7fffffff) / 0x7fffffff, p = matchMedia("(prefers-reduced-motion:reduce)"), { sin: m, cos: h, PI: g } = Math, _ = document.createElement("canvas"), v, y, b, x, S = 0, C = 0, w = 0;
	function T() {
		r.clientWidth && r.clientHeight && (A(), y = i.width = r.clientWidth * 2, b = i.height = r.clientHeight * 2, x = Math.floor(b * .64), u = 43, d = getComputedStyle(r).color, v = Array.from({ length: 4 }, (e, t) => {
			let n = document.createElement("canvas");
			n.width = y, n.height = x;
			let r = n.getContext("2d"), i = x * (.91 - .18 * t), a = 1.8 * t, o = Math.max(2, Math.round(y / b * .57) + t), s = r.createLinearGradient(0, x - i, 0, x);
			s.addColorStop(0, d), s.addColorStop(.62, d), s.addColorStop(1, t < 3 ? "transparent" : d), r.fillStyle = s, r.globalAlpha = .17 + .065 * t, r.beginPath(), r.moveTo(0, x);
			for (let e = 0; e < y; e++) {
				let n = e / y * 2 * g, s = n * o + a + .84 * m(3 * n + t) + .46 * m(7 * n + a), c = x - i * (.47 + .1 * m(2 * n + a) + .21 * h(s) + .1 * h(s * 2 + a) + .06 * m(n * 17) + .033 * m(n * 43) + .019 * m(n * 103) + .03 * f());
				r.lineTo(e, c), r.globalAlpha = .08 * f(), r.fillStyle = d, r.save(), r.translate(e, c), r.rotate(.52 * m(n * 17 + t) + .26 * f()), r.fillRect(0, 0, 1 + f() * 2, f() * i * .43), r.restore(), r.fillRect(e, c - 4 * f(), f() * 5, f() * 4);
			}
			return r.lineTo(y, x), r.globalAlpha = .16 + .06 * t, r.fillStyle = s, r.fill(), n;
		}), O());
	}
	function E() {
		te(S), a.clearRect(0, 0, y, b), a.globalAlpha = 1, v.forEach((e, t) => {
			let n = -S * [
				2,
				4,
				9,
				17
			][t] % y;
			a.drawImage(e, n, 0), a.drawImage(e, n + y, 0);
		});
		let e = _.getContext("2d");
		(_.width !== y || _.height !== x) && (_.width = y, _.height = x), e.clearRect(0, 0, y, x), e.drawImage(i, 0, 0);
		let t = b - x;
		a.fillStyle = d, a.globalAlpha = .105, a.fillRect(0, x, y, t);
		for (let e = 0; e < t; e += 2) {
			let n = e / t, r = (2 + 17 * n) * (m(S * 2 + e * .52) + .49 * h(e * 5 - S));
			a.globalAlpha = (1 - .8 * n) * (.55 + .17 * m(e * 18 + S)), a.drawImage(_, 0, x - 2 - Math.floor(n * (x - 2) * .83), y, 2, r, x + e, y, 2);
		}
		u = 80;
		for (let e = 0; e < y * .22; e++) {
			let n = f(), r = (f() * (y + 80) - S * (12 + 34 * n)) % (y + 80);
			r < 0 && (r += y + 80), a.globalAlpha = (.32 + .29 * m(S * 1.6 + e)) * (1 - n * .45), a.fillStyle = e % 4 ? "#fffdf1" : "#b3854a", a.fillRect(r - 60, x + t * n, 3 + f() * (13 + n * 43), 1 + 2 * n);
		}
		o.style.transform = `translate(${Math.min(y * .034, 56) * m(S * .09)}px,${1.35 * m(S * 1.6)}px) rotate(${1.2 * m(S * 1.7)}deg)`;
	}
	function D(e) {
		e - C >= 40 && (C && (S += (e - C) / 1e3), C = e, E()), w = requestAnimationFrame(D);
	}
	function O() {
		cancelAnimationFrame(w), C = 0, e.classList.toggle("paused", document.hidden), v && !document.hidden && (E(), p.matches || (w = requestAnimationFrame(D)));
	}
	let ee, k;
	function A() {
		if (!t?.naturalWidth) {
			c.width = 0;
			return;
		}
		let e = t.naturalWidth / t.naturalHeight, r = s.clientWidth, i = s.clientHeight, a = e * i / r, o = n ? 1.28 : 1 + .225 * Math.min(1, e / .65, 1.9 / e), l = Math.min(o, Math.max(a, 1 / a) ** .72), u = r * Math.min(1, a * l), d = i * Math.min(1, l / a), f = Math.min(2, 1120 / Math.max(u, d));
		c.style.width = u + "px", c.style.height = d + "px", c.width = Math.round(u * f), c.height = Math.round(d * f);
		let p = Math.max(c.height, c.width / e), m = p * e;
		ee = [
			(c.width - m) * .43,
			(c.height - p) * (n ? 0 : .36),
			m,
			p
		], k ??= M(n), j = -1;
	}
	let j = -1;
	function M(e) {
		let t = document.createElement("canvas");
		t.width = t.height = 480;
		let n = t.getContext("2d"), r = n.createImageData(480, 480), i = [];
		u = 321;
		function a() {
			let e = /* @__PURE__ */ new Float32Array(230400);
			for (let [t, n] of [
				[6, .044],
				[14, .042],
				[35, .031],
				[81, .018],
				[195, .012],
				[461, .011]
			]) {
				let r = Float32Array.from({ length: (t + 1) ** 2 }, () => f() * 2 - 1);
				for (let i = 0; i < 480; i++) for (let a = 0; a < 480; a++) {
					let o = a / 480 * t, s = i / 480 * t, c = (s | 0) * (t + 1) + (o | 0), l = c + t + 1;
					o %= 1, s %= 1, e[i * 480 + a] = e[i * 480 + a] + n * ((1 - s) * (r[c] * (1 - o) + o * r[c + 1]) + s * (r[l] * (1 - o) + o * r[l + 1]));
				}
			}
			return e;
		}
		let o = a(), s = a(), c = a(), l = (e) => Math.max(0, Math.min(1, e));
		for (let t = 0; t < 230400; t++) {
			let n = t % 480 / 479, a = (t / 480 | 0) / 479, u = e ? 1 - a : Math.min(n, 1 - n, a, 1 - a), d = e ? .95 - a : .47 - (Math.abs(n - .5) ** 3.5 + Math.abs(a - .5) ** 3.5) ** (1 / 3.5);
			e || (d += .029 * l((a - .74) * 7)), d += c[t] * .85 - (e ? .03 : .031);
			let f = (e) => 255 * l(u * 50) * (.66 * l(.5 + e * 38) + .34 * l(.5 + e * 8)), p = f(d + o[t]), h = f(d + s[t]), g = 4 * t + 3;
			r.data[g] = p, Math.abs(p - h) > 1 && i.push([
				g,
				p,
				h - p,
				Math.floor(28 * (1 + m(n * 13 + a * 18 + c[t] * 6)))
			]);
		}
		return (e) => {
			let a = Array.from({ length: 58 }, (t, n) => .5 + .5 * m(n * .22 + e * (.83 + .27 * h(n))));
			for (let [e, t, n, o] of i) r.data[e] = t + n * a[o];
			return n.putImageData(r, 0, 0), t;
		};
	}
	function te(e) {
		!t || !k || e - j < .08 || (j = e, l.globalCompositeOperation = "copy", l.drawImage(t, ...ee), l.globalCompositeOperation = "destination-in", l.drawImage(k(e), 0, 0, c.width, c.height));
	}
	let ne = new ResizeObserver(T);
	return ne.observe(e), document.addEventListener("visibilitychange", O), p.addEventListener("change", O), () => {
		ne.disconnect(), cancelAnimationFrame(w), document.removeEventListener("visibilitychange", O), p.removeEventListener("change", O);
	};
}
// src/ui/MoonScene.vue?vue&type=script&setup=true&lang.ts
var Um = {
	class: "branch",
	viewBox: "0 0 340 160"
}, Wm = ["transform"], Gm = ["transform", "opacity"], Km = {
	class: "full",
	style: {
		opacity: ".17",
		"mix-blend-mode": "multiply"
	}
}, qm = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
	__name: "MoonScene",
	props: {
		image: {},
		transparent: { type: Boolean }
	},
	setup(e) {
		let t = e, n = I();
		An((e) => {
			n.value && e(Hm(n.value, t.image, t.transparent));
		});
		let r = [
			[64, 26],
			[84, 23],
			[123, 32],
			[151, 18],
			[171, 9],
			[145, 48],
			[150, 69],
			[176, 54],
			[211, 32],
			[222, 30],
			[250, 31],
			[197, 68],
			[225, 76],
			[271, 62],
			[278, 97],
			[300, 91],
			[291, 94],
			[207, 84],
			[217, 91],
			[112, 40]
		].map(([e, t], n) => `translate(${e},${t}) scale(${.35 + (n * 17 + 4) % 23 / 25})`);
		return (e, t) => (z(), q("div", {
			ref_key: "scene",
			ref: n,
			class: "scene",
			"aria-hidden": "true"
		}, [
			t[3] ||= Rn("<svg class=\"full\" data-v-2cc4a063><defs data-v-2cc4a063><filter id=\"stgal-moon-paper\" data-v-2cc4a063><feTurbulence baseFrequency=\".68\" numOctaves=\"3\" data-v-2cc4a063></feTurbulence></filter><filter id=\"stgal-moon-ink\" data-v-2cc4a063><feTurbulence baseFrequency=\".16\" numOctaves=\"3\" result=\"n\" data-v-2cc4a063></feTurbulence><feDisplacementMap in=\"SourceGraphic\" in2=\"n\" scale=\"5\" data-v-2cc4a063></feDisplacementMap></filter><g id=\"stgal-moon-c\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" data-v-2cc4a063><path d=\"M-5 64H23A41 41 0 0 1 64 23V-5M-5 72H23A49 49 0 0 1 72 23V-5M-5 15H15V-5M-5 34H34V-5M-3 104H15V88H34V72M104 -3V15H88V34H72\" data-v-2cc4a063></path><path stroke-width=\"1.2\" d=\"M-5 43H16V22H43V-5M22 16V43H-5M-5 82H31Q53 82 65 68M82 -5V31Q82 53 68 65M-4 116H26L40 102 26 88M116 -4V26L102 40 88 26M15 116V206M116 15H245M24 138V175M138 24H198M69 69Q80 85 98 85M69 69Q85 80 85 98\" data-v-2cc4a063></path><path d=\"M138 -4V28H127V16M-4 138H28V127H16M150 0V7H198M0 150H7V185\" data-v-2cc4a063></path><g transform=\"translate(54 54) rotate(45)\" stroke-width=\"1.6\" fill=\"#f4ead1\" data-v-2cc4a063><path d=\"M0 -16Q3 -6 10 -10Q6 -3 16 0Q6 3 10 10Q3 6 0 16Q-3 6 -10 10Q-6 3 -16 0Q-6 -3 -10 -10Q-3 -6 0 -16Z\" data-v-2cc4a063></path><circle r=\"3\" fill=\"#a35136\" stroke=\"none\" data-v-2cc4a063></circle></g><path fill=\"currentColor\" stroke=\"none\" d=\"M24 145l4 7-4 7-4-7ZM145 24l7-4 7 4-7 4Z\" data-v-2cc4a063></path></g></defs></svg><div class=\"river\" data-v-2cc4a063><canvas data-v-2cc4a063></canvas><i data-v-2cc4a063></i><svg viewBox=\"0 0 100 45\" data-v-2cc4a063><path fill=\"#263d3c\" d=\"M10 26Q42 32 86 25L74 32H21ZM26 27Q28 7 48 13L56 27H53Q47 8 43 27ZM60 15L66 9 72 15 67 14 70 26 60 26 64 14Z\" data-v-2cc4a063></path><path fill=\"none\" stroke=\"#354947\" d=\"M58 17L88 36M0 33h58m6 0h31M27 36h49M40 39h15\" data-v-2cc4a063></path></svg></div><div class=\"picture\" data-v-2cc4a063><canvas data-v-2cc4a063></canvas></div>", 3),
			(z(), q("svg", Um, [t[1] ||= K("g", {
				fill: "#41382f",
				filter: "url(#stgal-moon-ink)"
			}, [
				K("path", { d: "M-28 -50Q34 18 48 16L56 22 76 21L81 19 84 15 89 19Q99 31 132 27L146 42Q165 52 175 49L205 68Q229 67 249 86L278 95 322 87 277 98Q236 87 223 78L191 70Q164 55 145 51L125 33Q78 40 61 30Q31 29 14 -6L-26 -23Z" }),
				K("path", { d: "M80 26Q116 9 153 16L170 6 199 5 173 8 155 19Q122 17 98 29ZM176 55L211 31 246 30 272 11 249 33 212 34 184 59ZM248 84Q267 78 271 60L296 54 273 63Q269 77 251 89ZM204 67L207 84 224 97 210 83ZM104 26L111 38 134 50 109 40ZM137 44L149 71 165 76 193 102 164 78 145 73Z" }),
				K("path", {
					fill: "none",
					stroke: "#b4946b",
					"stroke-width": "1.1",
					opacity: ".72",
					d: "M21 6L37 17 57 21M94 29L111 27 123 31M18 3Q48 28 72 25L89 23M65 30L90 28 119 30M142 44L164 50M182 58L205 70"
				})
			], -1), (z(!0), q(Z, null, V(F(r), (e, n) => (z(), q("g", {
				key: n,
				transform: e
			}, [(z(), q(Z, null, V(5, (e) => K("path", {
				key: e,
				transform: `rotate(${72 * e + n * e % 23})`,
				d: "M0 0C-11 -4 -4 -14 0 -10C5 -14 8 -3 0 0",
				fill: "#ad3327",
				opacity: .44 + (n + e * 3) % 6 * .09
			}, null, 8, Gm)), 64)), t[0] ||= K("path", {
				d: "M-2 1h1M1 -2h1M1 2h1",
				stroke: "#ffe7ab",
				"stroke-width": "1.6"
			}, null, -1)], 8, Wm))), 128))])),
			t[4] ||= Rn("<i class=\"petal\" data-v-2cc4a063></i><i class=\"petal late\" data-v-2cc4a063></i><svg class=\"corner\" viewBox=\"0 0 250 210\" data-v-2cc4a063><use href=\"#stgal-moon-c\" data-v-2cc4a063></use></svg><svg class=\"corner end\" viewBox=\"0 0 250 210\" data-v-2cc4a063><use href=\"#stgal-moon-c\" data-v-2cc4a063></use></svg><div class=\"signature\" data-v-2cc4a063>月笺 <b data-v-2cc4a063>记</b></div>", 5),
			(z(), q("svg", Km, [...t[2] ||= [K("rect", {
				width: "100%",
				height: "100%",
				filter: "url(#stgal-moon-paper)"
			}, null, -1)]]))
		], 512));
	}
}), [["__scopeId", "data-v-2cc4a063"]]), Jm = ["data-home"], Ym = {
	class: "stgal-home-art",
	"aria-hidden": "true"
}, Xm = ["src"], Zm = { class: "stgal-home-print" }, Qm = ["src"], $m = {
	key: 1,
	viewBox: "0 0 200 200",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "0.6"
}, eh = ["transform"], th = { class: "stgal-home-page" }, nh = {
	key: 0,
	class: "orbit-mark",
	"aria-hidden": "true",
	viewBox: "0 0 278 60",
	fill: "none",
	stroke: "currentColor"
}, rh = { key: 1 }, ih = {
	key: 2,
	class: "folio",
	"aria-hidden": "true"
}, ah = { class: "ticket" }, oh = ["title"], sh = ["title"], ch = {
	key: 5,
	"aria-hidden": "true",
	class: "moon-seal",
	viewBox: "0 0 60 60"
}, lh = { "aria-label": "故事菜单" }, uh = { key: 0 }, dh = /*#__PURE__*/ Bl(/* @__PURE__ */ W({
	__name: "GameHome",
	props: {
		variant: {},
		store: {},
		title: {},
		cover: {}
	},
	setup(e) {
		let t = e, n = un(), r = I(!1);
		B(() => t.cover, () => {
			i.value = !1, n.value = a.value = void 0;
		});
		let i = I(!1), a = I();
		function o(e) {
			n.value = e.target, r.value = !1, a.value = void 0;
			let t = document.createElement("canvas");
			t.width = t.height = 32;
			let i = t.getContext("2d");
			if (!i) return;
			i.drawImage(e.target, 0, 0, 32, 32);
			let o;
			try {
				o = i.getImageData(0, 0, 32, 32).data;
			} catch (e) {
				if (e instanceof DOMException && e.name === "SecurityError") return;
				throw e;
			}
			let s = Array(24).fill(0), c = 0, l = 0, u = 0, d = 0;
			for (let e = 0; e < o.length; e += 4) {
				let t = o[e], n = o[e + 1], r = o[e + 2], i = Math.max(t, n, r) - Math.min(t, n, r);
				if (o[e + 3] < 160 || (c += t, l += n, u += r, d++, i < 25)) continue;
				let a = Math.atan2(Math.sqrt(3) * (n - r), 2 * t - n - r), f = (Math.round(a * 12 / Math.PI) + 24) % 24;
				s[f] = s[f] + i;
			}
			r.value = d < 900;
			let f = Math.max(...s);
			d && (a.value = {
				ambient: `rgb(${c / d} ${l / d} ${u / d})`,
				accent: f >= 1024 ? `hsl(${s.indexOf(f) * 15} 48% 48%)` : void 0
			});
		}
		return (t, s) => (z(), q("section", {
			class: "stgal-home",
			"data-home": e.variant,
			style: sn({
				"--cover": a.value?.accent,
				"--ambient": a.value?.ambient
			}),
			"aria-label": "游戏主页",
			onClick: s[5] ||= J(() => {}, ["stop"]),
			onWheel: s[6] ||= J(() => {}, ["stop"])
		}, [
			e.variant === "moon" ? (z(), X(qm, {
				key: 0,
				image: n.value,
				transparent: r.value
			}, null, 8, ["image", "transparent"])) : Y("", !0),
			e.variant === "orbit" ? (z(), X(Vm, {
				key: 1,
				tint: a.value?.accent
			}, null, 8, ["tint"])) : Y("", !0),
			K("div", Ym, [e.cover && !i.value ? (z(), q(Z, { key: 0 }, [e.variant === "european" ? (z(), q("img", {
				key: 0,
				class: "stgal-home-wash",
				src: e.cover,
				alt: ""
			}, null, 8, Xm)) : Y("", !0), K("div", Zm, [K("img", {
				src: e.cover,
				alt: "",
				onLoad: o,
				onError: s[0] ||= (e) => {
					i.value = !0, n.value = void 0, a.value = void 0;
				}
			}, null, 40, Qm)])], 64)) : (z(), q("svg", $m, [
				s[7] ||= K("circle", {
					cx: "100",
					cy: "100",
					r: "88"
				}, null, -1),
				s[8] ||= K("circle", {
					cx: "100",
					cy: "100",
					r: "82"
				}, null, -1),
				(z(), q(Z, null, V(12, (e) => K("ellipse", {
					key: e,
					cx: "100",
					cy: "100",
					rx: "31",
					ry: "77",
					transform: `rotate(${15 * e} 100 100)`
				}, null, 8, eh)), 64)),
				s[9] ||= K("path", {
					d: "M100 5 Q105 95 170 100 Q105 105 100 195 Q95 105 30 100 Q95 95 100 5Z",
					fill: "currentColor"
				}, null, -1)
			]))]),
			K("div", th, [
				e.variant === "orbit" ? (z(), q("svg", nh, [...s[10] ||= [Rn("<path opacity=\".86\" stroke-width=\"3.4\" d=\"M18 10H8a3.7 3.7 0 0 0 0 7.4h5a3.7 3.7 0 0 1 0 7.4H3M3 32H18M10.5 32V49\" data-v-96073680></path><g transform=\"translate(33 0) skewX(-13)\" data-v-96073680><path stroke-width=\"5.4\" d=\"M43 7H24a21 21 0 0 0 0 42H43V31H24 M56 19H83V49H63a7.5 7.5 0 0 1 0-15H83 M97 7V49H142\" data-v-96073680></path><path stroke-width=\"1.6\" d=\"M141 49H245\" data-v-96073680></path></g><path stroke-width=\"1.5\" d=\"M141 7Q153 0 150 9L145 16\" data-v-96073680></path><path class=\"arc\" stroke-width=\"1.5\" data-v-96073680></path><path class=\"arc star\" pathLength=\"100\" stroke-linecap=\"round\" stroke-width=\"7\" stroke-dasharray=\".1 110\" data-v-96073680></path><text x=\"171\" y=\"39\" fill=\"currentColor\" stroke=\"none\" data-v-96073680>ORBIT</text>", 6)]])) : Y("", !0),
				e.variant === "european" ? (z(), q("small", rh, "✦　 ST-GaL　 /　 VISUAL NOVEL")) : Y("", !0),
				e.variant.startsWith("magazine") ? (z(), q("div", ih, [...s[11] ||= [K("strong", null, [U("G"), K("em", null, "ST · GaL")], -1), K("div", null, [
					U("VISUAL NOVEL"),
					K("br"),
					U("COLLECTION　/　01"),
					K("br"),
					K("b", null, "創 刊 号")
				], -1)]])) : Y("", !0),
				e.variant === "tactical" ? (z(), q(Z, { key: 3 }, [s[14] ||= K("svg", {
					class: "flight",
					"aria-hidden": "true",
					viewBox: "0 0 1000 400",
					preserveAspectRatio: "none",
					fill: "none",
					stroke: "currentColor"
				}, [K("path", { d: "M0 24 C440 -60 650 420 1000 335" }), K("circle", {
					cx: "811",
					cy: "321",
					r: "5",
					fill: "currentColor"
				})], -1), K("div", ah, [
					s[12] ||= K("svg", {
						class: "signature",
						"aria-hidden": "true",
						viewBox: "0 0 438 84",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "3.6",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, [K("path", {
						pathLength: "1",
						d: "M80 23C112 -9 14 10 25 28C32 39 91 36 67 54C42 73 -22 59 29 46L95 33M105 8Q58 88 111 41M73 32L132 24M131 34C126 20 99 52 115 55C129 58 140 24 126 34Q127 48 151 36L142 54Q163 21 169 32Q163 45 180 34Q158 75 204 32C184 88 156 87 170 69L235 35M235 45C286 13 289 -7 269 9Q255 20 238 58Q263 45 298 60M307 29Q282 75 325 31L316 54Q353 10 339 41Q330 65 362 36C378 13 389 34 359 40Q350 68 429 24M313 16L315 13M238 70Q298 55 405 62"
					})], -1),
					s[13] ||= K("div", {
						class: "imprint",
						"aria-hidden": "true"
					}, "ST—GaL　 /　 STORY FILE　＋　01", -1),
					K("h1", {
						title: e.title,
						class: L({ long: e.title.length > 9 })
					}, [/^[\u3400-\u9fff]{2,9}$/.test(e.title) ? (z(!0), q(Z, { key: 0 }, V(e.title, (e, t) => (z(), q("span", { key: t }, R(e), 1))), 128)) : (z(), q(Z, { key: 1 }, [U(R(e.title), 1)], 64))], 10, oh)
				])], 64)) : (z(), q("h1", {
					key: 4,
					title: e.title,
					class: L({ long: e.title.length > 12 })
				}, R(e.title), 11, sh)),
				e.variant === "moon" ? (z(), q("svg", ch, [...s[15] ||= [K("g", { filter: "url(#stgal-moon-ink)" }, [K("rect", {
					x: "2",
					y: "2",
					width: "56",
					height: "56",
					rx: "6",
					fill: "#ae3522"
				}), K("path", {
					fill: "none",
					stroke: "#fff1cf",
					"stroke-width": "3",
					d: "M6 6H54V54H6ZM27 12H12V18H26V25H11M32 18V12H49V18M40 12V26M25 37V32H12V48H25V41H18M32 32V48H49V41M40 31V41H45V32"
				})], -1)]])) : Y("", !0),
				K("nav", lh, [
					K("button", {
						type: "button",
						onClick: s[1] ||= (t) => e.store.indexJump("first")
					}, [...s[16] ||= [U("开始游戏", -1), K("i", { "aria-hidden": "true" }, "START", -1)]]),
					e.store.home.value === "menu" ? (z(), q("button", {
						key: 0,
						type: "button",
						onClick: s[2] ||= (t) => e.store.continueReading()
					}, [
						s[17] ||= U(" 继续阅读", -1),
						s[18] ||= K("i", { "aria-hidden": "true" }, "RESUME", -1),
						s[19] ||= U(),
						e.store.position.value ? (z(), q("small", uh, "第 " + R(e.store.resumeOffer.value?.floor ?? e.store.position.value.floor) + " 楼", 1)) : Y("", !0)
					])) : Y("", !0),
					K("button", {
						type: "button",
						onClick: s[3] ||= (t) => e.store.openIndex("saves")
					}, [...s[20] ||= [U("读取存档", -1), K("i", { "aria-hidden": "true" }, "LOAD", -1)]]),
					K("button", {
						type: "button",
						onClick: s[4] ||= (e) => F(Qa)()
					}, [...s[21] ||= [U("游戏设置", -1), K("i", { "aria-hidden": "true" }, "CONFIG", -1)]])
				])
			])
		], 44, Jm));
	}
}), [["__scopeId", "data-v-96073680"]]), fh = { class: "stgal-resume-label" }, ph = 8e3, mh = /* @__PURE__ */ W({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = G(() => t.store.resumeOffer.value), r = I(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = G(() => t.store.indexTab.value ? null : n.value);
		return B(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), ph), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), On(a), (t, n) => (z(), X(Kn, { name: "stgal-resume" }, {
			default: jn(() => [s.value ? (z(), q("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= J(() => {}, ["stop"])
			}, [
				K("span", fh, [
					n[3] ||= U("上次读到", -1),
					K("b", null, "第 " + R(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (z(), q(Z, { key: 0 }, [U(" · 第 " + R(s.value.page + 1) + " 页", 1)], 64)) : Y("", !0)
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
			], 512)) : Y("", !0)]),
			_: 1
		}));
	}
}), hh = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, gh = /* @__PURE__ */ W({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = I(""), i = null;
		return B(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), On(() => {
			i && clearTimeout(i);
		}), (e, t) => (z(), X(Kn, { name: "stgal-notice" }, {
			default: jn(() => [r.value ? (z(), q("div", hh, R(r.value), 1)) : Y("", !0)]),
			_: 1
		}));
	}
}), _h = ["data-stage"], vh = { class: "stgal-rewind-text" }, yh = { class: "stgal-rewind-actions" }, bh = ["disabled"], xh = ["disabled"], Sh = /* @__PURE__ */ W({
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
		return (t, n) => (z(), q("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [K("p", vh, R(i.value === "confirm" ? F(Ji) : i.value === "swipe" ? F(Yi) : a.value), 1), K("div", yh, [i.value === "failed" ? Y("", !0) : (z(), q("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, R(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, bh)), K("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, R(i.value === "failed" ? "知道了" : "取消"), 9, xh)])], 8, _h));
	}
}), Ch = ["data-drawer"], wh = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, Th = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, Eh = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, Dh = ["disabled"], Oh = ["disabled"], kh = ["disabled", "title"], Ah = ["disabled"], jh = { class: "stgal-floors-tools" }, Mh = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Nh = ["value"], Ph = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, Fh = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Ih = { class: "stgal-floors-chapter-name" }, Lh = { "aria-hidden": "true" }, Rh = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], zh = { class: "stgal-floors-no" }, Bh = { class: "stgal-floors-copy" }, Vh = { class: "stgal-floors-who" }, Hh = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, Uh = {
	key: 1,
	class: "stgal-floors-mark"
}, Wh = { class: "stgal-floors-text" }, Gh = ["aria-label"], Kh = {
	key: 2,
	class: "stgal-floors-empty"
}, qh = ["data-stgal-recall-floor"], Jh = { class: "stgal-floors-head" }, Yh = ["aria-expanded"], Xh = { class: "stgal-floors-meta" }, Zh = { key: 0 }, Qh = { key: 1 }, $h = ["aria-expanded"], eg = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], tg = {
	key: 0,
	class: "stgal-recall-name"
}, ng = { class: "stgal-recall-text" }, rg = {
	key: 2,
	class: "stgal-floors-empty"
}, ig = { class: "stgal-floors-nav" }, ag = ["disabled"], og = ["disabled"], sg = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, cg = 28, lg = /* @__PURE__ */ W({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = da(Date.now()), i = I(sa());
		B(i, (e) => ca(e));
		let a = I(/* @__PURE__ */ new Set()), o = G(() => n.indexFloors.value), s = G(() => new Map(o.value.map((e) => [e.floor, e]))), c = G(() => ha(o.value, i.value, a.value, r)), l = G(() => ga(c.value)), u = G(() => n.position.value?.floor ?? -1), d = G(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = I(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = I(""), m = G(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = G(() => {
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
		let x = G(() => _a(l.value.offsets, l.value.total, _.value, v.value)), S = G(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		Nn(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), kn(() => w(f.value));
		}), On(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = va(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - la.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		B(i, () => void kn(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = I(t.narrow);
		B(() => t.narrow, (e) => {
			E.value = e;
		});
		function D(e) {
			E.value = e, e && kn(() => w(f.value));
		}
		let O = null;
		function ee(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			O = E.value || n.clientX - r <= cg ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function k(e) {
			if (!O) return;
			let t = e.changedTouches[0], n = O;
			if (O = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !E.value ? D(!0) : r < 0 && E.value && D(!1));
		}
		function A(e) {
			f.value = e, p.value = "", t.narrow && (E.value = !1);
		}
		let j = I(!1);
		B(f, () => {
			j.value = !1;
		});
		let M = I("");
		function te() {
			let e = String(M.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = xa(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = ya(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, kn(() => w(s.floor));
		}
		let ne = G(() => n.farUnreadFloor.value), re = G(() => d.value >= 0), N = G(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ie = G(() => n.position.value?.floor === f.value ? n.position.value.page : -1), ae = {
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
			n && (f.value = n.floor, kn(() => w(n.floor)));
		}
		let ce = I(null);
		return B(f, () => void kn(() => {
			let e = ce.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (z(), q("div", {
			class: L(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ee,
			onTouchendPassive: k
		}, [
			K("aside", wh, [
				K("p", Th, R(h.value), 1),
				K("div", Eh, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !re.value,
						onClick: _[0] ||= (e) => F(n).indexJump("resume")
					}, "续读", 8, Dh),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => F(n).indexJump("first")
					}, "第一楼", 8, Oh),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: ne.value == null,
						title: ne.value == null ? "没有未读的楼" : `第 ${ne.value} 楼`,
						onClick: _[2] ||= (e) => F(n).indexJump("unread")
					}, "最远未读", 8, kh),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => F(n).indexJump("latest")
					}, "最新", 8, Ah)
				]),
				K("div", jh, [K("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: J(te, ["prevent"])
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
				}), K("path", { d: "m20 20-3.5-3.5" })], -1), H(K("input", {
					"onUpdate:modelValue": _[4] ||= (e) => M.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[Un, M.value]])], 32), K("label", Mh, [_[15] ||= K("span", { class: "stgal-sr" }, "楼层分组", -1), H(K("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(z(!0), q(Z, null, V(F(ia), ([e, t]) => (z(), q("option", {
					key: e,
					value: e
				}, R(t), 9, Nh))), 128))], 512), [[In, i.value]])])]),
				p.value ? (z(), q("p", Ph, R(p.value), 1)) : Y("", !0),
				c.value.length ? (z(), q("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [K("div", {
					class: "stgal-floors-inner",
					style: sn({ height: `${l.value.total}px` })
				}, [(z(!0), q(Z, null, V(S.value, (e) => (z(), q(Z, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (z(), q("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: sn({
						top: `${e.top}px`,
						height: `${F(la).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					K("span", Ih, R(e.row.name), 1),
					K("small", null, R(e.row.count) + " 楼", 1),
					K("i", Lh, R(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, Fh)) : (z(), q("button", {
					key: 1,
					type: "button",
					class: L(["stgal-floors-row stgal-floors-floor", [`is-${F(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: sn({
						top: `${e.top}px`,
						height: `${F(la).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": F(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => A(e.row.floor)
				}, [
					K("span", zh, R(e.row.floor), 1),
					K("span", Bh, [K("span", Vh, [K("b", null, R(F(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (z(), q("small", Hh, "当前")) : e.row.floor === d.value ? (z(), q("small", Uh, "书签")) : Y("", !0)]), K("span", Wh, R(F(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					F(n).floorState(e.row.floor) === "read" ? Y("", !0) : (z(), q("i", {
						key: 0,
						class: L(["stgal-floors-dot", `is-${F(n).floorState(e.row.floor)}`]),
						"aria-label": ae[F(n).floorState(e.row.floor)]
					}, null, 10, Gh))
				], 14, Rh))], 64))), 128))], 4)], 544)) : (z(), q("p", Kh, "没有可读的楼层"))
			]),
			e.narrow ? (z(), q("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => D(!1)
			})) : Y("", !0),
			N.value ? (z(), q("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": N.value.floor
			}, [
				K("header", Jh, [
					e.narrow ? (z(), q("button", {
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
					}, [K("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), U("楼层 ", -1)]], 8, Yh)) : Y("", !0),
					K("p", Xh, [
						K("span", null, "第 " + R(N.value.floor) + " 楼", 1),
						N.value.place ? (z(), q("span", Zh, R(N.value.place), 1)) : Y("", !0),
						N.value.day ? (z(), q("span", Qh, R(F(pa)(N.value.day, F(r))), 1)) : Y("", !0),
						K("span", { class: L(`is-${N.value.state}`) }, R(ae[N.value.state]), 3)
					]),
					K("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => F(n).jumpTo(F(n).floorStart(N.value.floor))
					}, "阅读"),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": j.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => j.value = !j.value
					}, "重来", 8, $h)
				]),
				j.value ? (z(), X(Sh, {
					key: 0,
					store: F(n),
					target: F(n).floorRewindTarget(N.value.floor),
					onDone: _[10] ||= (e) => j.value = !1
				}, null, 8, ["store", "target"])) : Y("", !0),
				N.value.lines.length ? (z(), q("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: ce,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(z(!0), q(Z, null, V(N.value.lines, (e) => (z(), q("li", { key: e.index }, [K("button", {
					type: "button",
					class: L(["stgal-recall-line", {
						"is-unread": !oe(N.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ie.value ? "true" : void 0,
					onClick: (t) => F(n).jumpTo(e.index)
				}, [e.label ? (z(), q("b", tg, R(e.label), 1)) : Y("", !0), K("span", ng, R(e.text), 1)], 10, eg)]))), 128))], 512)) : (z(), q("p", rg, "这楼没有可读的文字")),
				K("footer", ig, [
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: N.value.pos <= 0,
						onClick: _[11] ||= (e) => se(-1)
					}, "← 上一楼", 8, ag),
					K("span", null, R(N.value.pos + 1) + " / " + R(o.value.length), 1),
					K("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: N.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => se(1)
					}, "下一楼 →", 8, og)
				])
			], 8, qh)) : (z(), q("div", sg, [
				e.narrow ? (z(), q("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => D(!0)
				}, "楼层")) : Y("", !0),
				_[17] ||= K("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				K("h3", null, R(m.value) + " / " + R(o.value.length) + " 楼", 1),
				_[18] ||= K("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, Ch));
	}
}), ug = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, dg = { class: "stgal-saves-side" }, fg = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, pg = ["disabled"], mg = ["disabled", "title"], hg = { "data-stgal-save-count": "" }, gg = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, _g = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], vg = ["src"], yg = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, bg = { class: "stgal-saves-copy" }, xg = {
	key: 0,
	class: "stgal-saves-tag"
}, Sg = {
	key: 1,
	class: "stgal-saves-empty"
}, Cg = ["data-stgal-detail"], wg = { class: "stgal-saves-hero" }, Tg = ["src"], Eg = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, Dg = { class: "stgal-saves-meta" }, Og = { key: 0 }, kg = {
	key: 1,
	class: "stgal-saves-title"
}, Ag = {
	key: 2,
	class: "stgal-saves-head"
}, jg = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Mg = {
	key: 5,
	class: "stgal-saves-actions"
}, Ng = ["disabled"], Pg = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, Fg = /* @__PURE__ */ W({
	__name: "SaveSlotsPane",
	props: { store: {} },
	setup(e) {
		let t = e, n = G(() => {
			let e = t.store.quickSlot.value;
			return [...e ? [{
				...e,
				isQuick: !0
			}] : [], ...t.store.saveSlots.value.map((e) => ({
				...e,
				isQuick: !1
			}))];
		}), r = G(() => t.store.saveSlots.value.length), i = G(() => r.value >= 10), a = G(() => !!t.store.position.value), o = I(""), s = G(() => n.value.find((e) => e.key === o.value) ?? null);
		B(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = I(""), l = I(!1), u = I(""), d = I(null);
		B(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : ss(e);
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
			t.store.quickSave() && (o.value = Ai);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await kn(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === ss(e) ? "" : u.value), !1);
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
		return (t, p) => (z(), q("div", ug, [K("aside", dg, [K("div", fg, [K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, pg), K("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= U(" 存到新档位", -1), K("small", hg, R(r.value) + "/" + R(F(10)), 1)], 8, mg)]), n.value.length ? (z(), q("ol", gg, [(z(!0), q(Z, null, V(n.value, (t) => (z(), q("li", { key: t.key }, [K("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (z(), q("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, vg)) : (z(), q("span", yg)), K("span", bg, [K("strong", null, [t.isQuick ? (z(), q("i", xg, "快速")) : Y("", !0), U(R(f(t)), 1)]), K("small", null, R(F(ss)(t)) + " · " + R(m(t.at)), 1)])], 8, _g)]))), 128))])) : (z(), q("p", Sg, "还没有存档"))]), s.value ? (z(), q("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			K("div", wg, [e.store.thumbUrl(s.value.thumb) ? (z(), q("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, Tg)) : (z(), q("span", Eg))]),
			K("p", Dg, [
				K("span", null, R(F(ss)(s.value)), 1),
				s.value.place ? (z(), q("span", Og, R(s.value.place), 1)) : Y("", !0),
				K("span", null, R(m(s.value.at)), 1)
			]),
			l.value ? H((z(), q("input", {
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
			}, null, 544)), [[Un, u.value]]) : (z(), q("h3", kg, R(f(s.value)), 1)),
			s.value.head ? (z(), q("p", Ag, R(s.value.head), 1)) : Y("", !0),
			c.value === "rewind" ? (z(), X(Sh, {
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
			}, null, 8, ["store", "target"])) : c.value ? (z(), q("div", jg, [
				K("span", null, R(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				K("button", {
					type: "button",
					class: L(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, R(c.value === "delete" ? "删除" : "覆盖"), 3),
				K("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (z(), q("div", Mg, [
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
				}, "覆盖", 8, Ng),
				K("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, Cg)) : (z(), q("div", Pg, [p[12] ||= K("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), K("p", null, R(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Ig = ["data-tab"], Lg = { class: "stgal-ix-bar" }, Rg = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, zg = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Bg = 640, Vg = /* @__PURE__ */ W({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = I(null), n = I(typeof window < "u" && window.innerWidth <= Bg), r = null;
		Nn(() => {
			if (kn(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Bg);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), On(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (z(), q("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= J((t) => e.store.closeIndex(), ["self"]), a[2] ||= J(() => {}, ["stop"])]
		}, [K("section", {
			ref_key: "el",
			ref: t,
			class: L(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [K("header", Lg, [
			a[3] ||= K("b", { class: "stgal-ix-title" }, "目录", -1),
			K("div", Rg, [(z(), q(Z, null, V(i, ([t, n]) => K("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, R(n), 9, zg)), 64))]),
			K("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (z(), X(lg, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (z(), X(Fg, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, Ig));
	}
}), Hg = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], Ug = {
	key: 0,
	class: "stgal-title-main"
}, Wg = {
	key: 1,
	class: "stgal-title-sub"
}, Gg = /* @__PURE__ */ W({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = G(() => t.title.card.value), r = G(() => Ae(ve.value).tone);
		return (t, i) => n.value ? (z(), q("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": n.value.ancient ? void 0 : r.value,
			"data-stgal-ancient": n.value.ancient || void 0,
			"data-igs-seal": n.value.seal,
			style: sn({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= J((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (z(), q("div", Ug, R(n.value.main), 1)) : Y("", !0), n.value.sub ? (z(), q("div", Wg, R(n.value.sub), 1)) : Y("", !0)], 12, Hg)) : Y("", !0);
	}
}), Kg = [
	"data-stgal-choice-source",
	"data-igs-pos",
	"data-igs-width",
	"data-igs-panel"
], qg = [
	"data-stgal-choice",
	"data-stgal-choice-dice",
	"onClick"
], Jg = {
	key: 0,
	class: "igs-option-row",
	"data-stgal-choice-quick": ""
}, Yg = ["data-stgal-choice", "onClick"], Xg = ["data-stgal-choice"], Zg = {
	key: 1,
	class: "igs-option-panel igs-option-items",
	"data-stgal-item-pick": ""
}, Qg = { class: "igs-option-grid" }, $g = ["data-stgal-item", "onClick"], e_ = ["src"], t_ = { class: "igs-option-item-name" }, n_ = {
	key: 1,
	class: "igs-option-item-desc"
}, r_ = { class: "igs-option-row" }, i_ = {
	key: 2,
	class: "igs-option-panel igs-option-actions",
	"data-stgal-item-actions": ""
}, a_ = { class: "igs-option-panel-title" }, o_ = {
	key: 0,
	class: "igs-option-panel-desc"
}, s_ = { class: "igs-option-row" }, c_ = ["data-stgal-give", "onClick"], l_ = /* @__PURE__ */ W({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = G(() => t.store.choices.value), r = G(() => t.store.itemPanel.value), i = G(() => (Xa.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), a = G(() => (Xa.value, t.settings.choices.position)), o = G(() => (Xa.value, t.settings.choices.widthFollowsText ? "text" : "dialog")), s = G(() => n.value?.options.length ?? 0), c = G(() => s.value + (n.value?.quick.length ?? 0)), l = G(() => r.value?.item ? n.value?.items.find((e) => e.name === r.value.item) ?? null : null), u = (e) => (Cr.value, wr.value?.url(e) ?? null), d = I(null);
		B(() => t.store.choiceFocus.value, async (e) => {
			if (e < 0) return;
			await kn();
			let t = d.value?.querySelector(`[data-stgal-choice="${e}"]`);
			t?.focus({ preventScroll: !1 }), t?.scrollIntoView({ block: "nearest" });
		});
		let f = (e) => e < 9 ? {
			"aria-keyshortcuts": String(e + 1),
			title: `按 ${e + 1} 选择`
		} : {};
		function p(e) {
			e.target?.matches?.("button") && es("hover");
		}
		return (t, m) => n.value ? (z(), q("div", {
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
			style: sn(i.value),
			onClick: m[6] ||= J(() => {}, ["stop"]),
			onPointerenterCapture: p
		}, [r.value ? l.value ? (z(), q("div", i_, [
			K("div", a_, "【" + R(l.value.name) + "】", 1),
			l.value.note ? (z(), q("div", o_, R(l.value.note), 1)) : Y("", !0),
			K("div", s_, [
				K("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "use",
					onClick: m[2] ||= (t) => e.store.itemAction("use")
				}, "使用"),
				(z(!0), q(Z, null, V(e.store.giveTo.value, (t) => (z(), q("button", {
					key: t,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					"data-stgal-give": t,
					onClick: (n) => e.store.itemAction("give", t)
				}, "交给" + R(t), 9, c_))), 128)),
				e.store.giveTo.value.length ? Y("", !0) : (z(), q("button", {
					key: 0,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					title: "只填入输入框，补上要交给的人再发送",
					onClick: m[3] ||= (t) => e.store.itemAction("give")
				}, "交给…")),
				K("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "inspect",
					onClick: m[4] ||= (t) => e.store.itemAction("inspect")
				}, "查看"),
				K("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-back": "",
					onClick: m[5] ||= (t) => e.store.openItem(null)
				}, "返回")
			])
		])) : (z(), q("div", Zg, [K("div", Qg, [(z(!0), q(Z, null, V(n.value.items, (t) => (z(), q("button", {
			key: t.name,
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-item",
			"data-stgal-item": t.name,
			onClick: (n) => e.store.openItem(t.name)
		}, [
			u(t.name) ? (z(), q("img", {
				key: 0,
				class: "igs-option-item-img",
				src: u(t.name),
				alt: "",
				draggable: "false"
			}, null, 8, e_)) : Y("", !0),
			K("span", t_, [U(R(t.name), 1), t.held > 1 ? (z(), q(Z, { key: 0 }, [U(" ×" + R(t.held), 1)], 64)) : Y("", !0)]),
			t.note ? (z(), q("span", n_, R(t.note), 1)) : Y("", !0)
		], 8, $g))), 128))]), K("div", r_, [K("button", {
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-mini",
			"data-stgal-item-back": "",
			onClick: m[1] ||= (t) => e.store.openItem(null)
		}, "返回")])])) : (z(), q(Z, { key: 0 }, [
			(z(!0), q(Z, null, V(n.value.options, (t, r) => (z(), q("button", Fn({
				key: `o:${n.value.floor}:${r}:${t}`,
				type: "button",
				class: ["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }],
				"data-stgal-choice": r,
				"data-stgal-choice-dice": n.value.dice[r] || void 0
			}, { ref_for: !0 }, f(r), { onClick: (t) => e.store.choose(r) }), R(t), 17, qg))), 128)),
			n.value.quick.length ? (z(), q("div", Jg, [(z(!0), q(Z, null, V(n.value.quick, (t, n) => (z(), q("button", Fn({
				key: `q:${n}:${t}`,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-option-mini",
				"data-stgal-choice": s.value + n
			}, { ref_for: !0 }, f(s.value + n), { onClick: (t) => e.store.choose(s.value + n) }), R(t), 17, Yg))), 128))])) : Y("", !0),
			n.value.items.length ? (z(), q("button", Fn({
				key: 1,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-item-entry-bubble",
				"data-stgal-choice": c.value,
				"data-stgal-choice-items": ""
			}, f(c.value), { onClick: m[0] ||= (t) => e.store.choose(c.value) }), "使用物品", 16, Xg)) : Y("", !0)
		], 64))], 44, Kg)) : Y("", !0);
	}
});
// src/ui/title-card.ts
function u_(e) {
	let { store: t, settings: n } = e, r = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, i = I(null), a = 0, o = null;
	function s() {
		return o != null && r.clear(o), o = null, i.value ? (i.value = null, !0) : !1;
	}
	function c(e, t) {
		s();
		let c = Pt(n.scene.transition.speed, Ae(ve.value).titleCard?.minMs);
		i.value = {
			...e,
			id: ++a,
			ms: c,
			ancient: t,
			seal: Array.from(e.main)[0] ?? ""
		}, ts("title"), o = r.set(() => {
			o = null, i.value = null;
		}, c);
	}
	let l = B(() => t.arrival.value, (r) => {
		s(), Ya.value;
		let i = n.scene.titleCard;
		if (!r?.fresh || !i.enabled || e.layout.value === "log" || e.still()) return;
		let a = t.steps.value, o = t.worldview.value === "ancient", l = Bt(ae(a, r.from), ae(a, r.index), {
			onLocation: i.onLocation,
			onTime: i.onTime,
			ancient: o
		});
		l && c(l, o);
	}), u = B(() => e.skipping(), (e) => {
		e && s();
	}), d = B(() => e.layout.value, (e) => {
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
function d_() {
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
var f_ = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, p_ = "button, select, input, textarea, label, a, [role=\"button\"]";
function m_(e) {
	let t = I(null), n = I("");
	function r() {
		let n = e.value;
		t.value = i(n) ? Vt(n, d_(), be(n), f_()) : null;
	}
	B(e, r, { immediate: !0 });
	function a() {
		t.value &&= k(t.value, d_());
	}
	let o = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", a), globalThis.addEventListener?.("orientationchange", a), o?.addEventListener("resize", a), o?.addEventListener("scroll", a);
	let s = null;
	function c(r, a, o) {
		let c = t.value, l = e.value;
		if (!c || !i(l) || r.button !== 0) return;
		let u = r.clientX, d = r.clientY, f = o === "resize";
		f && (r.preventDefault(), n.value = o);
		let p = (e) => {
			let r = e.clientX - u, i = e.clientY - d;
			!f && Math.hypot(r, i) < 6 || (f = !0, n.value = o, e.preventDefault(), t.value = a(c, r, i, d_()));
		}, m = () => {
			s?.(), f && t.value && Ce(l, t.value), n.value = "";
		};
		s?.(), document.addEventListener("pointermove", p), document.addEventListener("pointerup", m), document.addEventListener("pointercancel", m), s = () => {
			document.removeEventListener("pointermove", p), document.removeEventListener("pointerup", m), document.removeEventListener("pointercancel", m), s = null;
		};
	}
	function l(e) {
		e.target?.closest?.(p_) || c(e, v, "move");
	}
	function u(e, t) {
		t.stopPropagation(), c(t, (t, n, r, i) => _e(t, e, n, r, i), "resize");
	}
	let d = G(() => {
		let e = t.value;
		return e ? {
			left: `${e.left}px`,
			top: `${e.top}px`,
			width: `${e.width}px`,
			height: `${e.height}px`
		} : void 0;
	});
	return On(() => {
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
var h_ = "data-stgal-embed", g_ = (e, t) => e.getAttribute(t) === "true";
function __(e) {
	let t = [...e.querySelectorAll(":scope > .mes")], n = t[ue(t.map((e) => ({
		isUser: g_(e, "is_user"),
		isSystem: g_(e, "is_system")
	})))], r = n?.querySelector(".mes_block > .mes_text");
	return n && r ? {
		mes: n,
		block: r.parentElement,
		text: r
	} : null;
}
function v_(e) {
	let t = globalThis.visualViewport?.height || globalThis.innerHeight || 0, n = e ? e.getBoundingClientRect().top : t;
	return Math.max(0, Math.round(n > 0 ? Math.min(n, t) : t));
}
function y_(e, t) {
	let n = I(!1);
	B(e, (e, n, a) => {
		let o = t();
		o && (e === "dock" && a(r(o)), e === "embedded" && a(i(o)));
	}, { immediate: !0 });
	function r(e) {
		let t = document.getElementById("form_sheld"), n = () => e.style.setProperty("--stgal-dock-h", `${v_(t)}px`);
		n();
		let r = globalThis.visualViewport, i = typeof ResizeObserver == "function" && t ? new ResizeObserver(n) : null;
		return t && i?.observe(t), globalThis.addEventListener("resize", n), r?.addEventListener("resize", n), r?.addEventListener("scroll", n), () => {
			i?.disconnect(), globalThis.removeEventListener("resize", n), r?.removeEventListener("resize", n), r?.removeEventListener("scroll", n), e.style.removeProperty("--stgal-dock-h");
		};
	}
	function i(e) {
		let t = document.getElementById("chat"), r = null, i = () => {
			r?.removeAttribute(h_), r = null;
		}, a = () => {
			let a = t ? __(t) : null;
			if (!a) i(), e.parentElement !== document.body && document.body.appendChild(e), n.value = !1;
			else {
				if (r !== a.mes && (i(), r = a.mes, r.setAttribute(h_, "")), e.nextElementSibling !== a.text || e.parentElement !== a.block) {
					let n = e.contains(document.activeElement);
					a.block.insertBefore(e, a.text), n && e.querySelector(".stgal-overlay")?.focus({ preventScroll: !0 }), requestAnimationFrame(() => b_(t, e));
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
function b_(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
	r.bottom > n.bottom ? e.scrollTop += Math.min(r.bottom - n.bottom, r.top - n.top) : r.top < n.top && (e.scrollTop -= n.top - r.top);
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var x_ = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], S_ = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-worldview",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], C_ = {
	key: 0,
	class: "stgal-fullscreen-notice",
	role: "status"
}, w_ = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, T_ = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, E_ = { id: "igs-bar-btns" }, D_ = { id: "igs-bar-pinned" }, O_ = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], k_ = ["innerHTML"], A_ = { class: "stgal-stage-body" }, j_ = {
	key: 4,
	class: "stgal-empty"
}, M_ = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, N_ = ["data-igs-dialog-skin"], P_ = ["data-stgal-corner", "onPointerdown"], F_ = /* @__PURE__ */ W({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = ds(n.host, n.settings), o = Xn(() => import("./modules/HudBar.js")), { home: s } = a, c = G(() => (a.chatEpoch.value, Yr(n.host))), l = n.settings.modules.hud === !0, u = I(null), d = G(() => a.cast.value);
		B([
			a.steps,
			a.cursor,
			yr
		], () => yr.value?.update(a.steps.value, a.cursor.value), { immediate: !0 });
		let f = G(() => Ae(ve.value)), m = I(null);
		B([m, () => f.value.id], ([e], t, n) => {
			e && n(ce(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let h = G(() => f.value.dread === void 0 ? void 0 : String(f.value.dread));
		B(() => a.worldview.value, (e) => g(e), { immediate: !0 });
		let _ = G(() => (Za.value, n.settings.reader.homeStyle)), v = G(() => (Za.value, n.settings.reader.window)), y = G(() => i(v.value)), b = m_(v), x = () => document.getElementById("stgal-root"), S = y_(v, x), C = G(() => v.value === "embedded" && !S.embedded.value ? "overlay" : v.value), w = br(x), T = G(() => {
			Za.value;
			let e = n.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		B(m, (e, t, n) => {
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
		let E = I(Re());
		B(E, (e) => Ue(e));
		let D = I(!1), O = G(() => a.layout.value === "adv"), ee = G(() => !D.value && !!a.choices.value);
		B(() => a.layout.value, () => {
			D.value = !1;
		});
		let k = () => !!document.querySelector(".stgal-gallery-overlay"), A = ms({
			hold: {
				active: () => j.isOpen(),
				release: () => j.dismiss()
			},
			host: n.host,
			store: a,
			dialogHidden: D,
			overlayOpen: () => !!s.value || a.indexTab.value !== "" || Q.value.open || k(),
			pageActive: () => document.visibilityState !== "hidden"
		}), j = u_({
			store: a,
			settings: n.settings,
			still: () => !!A.skip.value || To(),
			skipping: () => !!A.skip.value,
			layout: a.layout
		});
		B(() => a.arrival.value, (e) => {
			if (!e?.fresh || A.skip.value) return;
			let t = a.steps.value;
			for (let n = Math.max(0, e.from + 1); n <= e.index; n++) if (t[n]?.event.kind === "item") {
				ts("item-gain");
				return;
			}
		});
		let M = {
			host: n.host,
			settings: n.settings,
			store: a,
			dialogHidden: D,
			hasDialog: O,
			playback: A,
			fullscreen: w
		}, te = G(() => A.skip.value ? A.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : A.auto.value ? A.pause.value ? `自动播放 · ${fs[A.pause.value]}` : "自动播放" : ""), ne = G(() => (Ja.value, Et({
			settings: n.settings.toolbar,
			available: (e) => Fs(e, M),
			dialogShown: O.value && !D.value && as(a.current.value?.event)
		})));
		Bn(Is, {
			ctx: M,
			placement: ne,
			align: G(() => (Ja.value, n.settings.toolbar.dialogBarAlign))
		});
		let re = G(() => (Ja.value, n.settings.toolbar.plate)), N = G(() => {
			Ja.value;
			let e = ft(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function ie() {
			$a() ? r("close") : ue.value?.focus({ preventScroll: !0 });
		}
		let ae = I(null);
		function oe() {
			let e = m.value, t = ae.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = Ct(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		B([m, () => f.value.id], () => void kn(oe), { flush: "post" });
		let le = G(() => {
			switch (a.layout.value) {
				case "nvl": return fl;
				case "log": return Ml;
				default: return nl;
			}
		}), ue = I(null), de = a.chosenLayout.value === "log" ? "adv" : a.chosenLayout.value;
		function fe(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return D.value ? D.value = !1 : A.advance(), !0;
				case "force-skip": return A.toggleSkip("all"), !0;
				case "log": return !a.autoLog.value && (a.chosenLayout.value === "log" ? a.setLayout(de) : (de = a.chosenLayout.value, a.setLayout("log")), !0);
				case "turn-first": return a.indexJump("first");
				case "turn-latest": return a.jumpToEnd(), !0;
			}
			let t = Ps.get(e);
			return !t?.run || !Fs(e, M) || t.disabled?.(M) ? !1 : (t.run(M), !0);
		}
		function pe(e) {
			if (k()) return;
			let t = Ss(e, ue.value);
			if (t) {
				if (Q.value.open) t === "close" && (e.preventDefault(), ie());
				else if (a.indexTab.value) t === "close" && (e.preventDefault(), a.closeIndex());
				else if (s.value) t === "close" && (e.preventDefault(), s.value === "menu" ? s.value = "" : r("close"));
				else if (t === "close" && u.value?.dismiss()) e.preventDefault();
				else if (gs.has(t)) {
					if (!ee.value) return;
					e.preventDefault(), t === "choice" ? a.choose(se(e.code)) : a.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && w.active.value ? (e.preventDefault(), w.exit()) : t === "close" && ee.value && a.collapseChoices() ? (e.preventDefault(), ue.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), fe(t));
			}
		}
		let me = null, he = null;
		function ge() {
			document.visibilityState === "hidden" && a.flushProgress();
		}
		let _e = () => void a.refresh();
		return Nn(() => {
			window.addEventListener("stgal:packs-changed", _e), a.refresh(), me = vr(n.host, () => void a.refresh()), he = za(() => void a.refresh()), document.addEventListener("keydown", pe), document.addEventListener("visibilitychange", ge), ue.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", a.flushProgress);
		}), On(() => {
			window.removeEventListener("stgal:packs-changed", _e), Q.value.open && $a(), A.dispose(), j.dispose(), a.flushProgress(), yr.value?.stop(), me?.(), he?.(), document.removeEventListener("keydown", pe), document.removeEventListener("visibilitychange", ge), window.removeEventListener("pagehide", a.flushProgress);
		}), (t, n) => (z(), q("div", {
			ref_key: "overlayEl",
			ref: ue,
			class: "stgal-overlay",
			"data-stgal-window": C.value,
			"data-stgal-fullscreen": F(w).active.value || void 0,
			"data-stgal-dragging": F(b).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [K("div", {
			ref_key: "stageEl",
			ref: m,
			class: L(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !E.value,
				"igs-dialog-hidden": D.value
			}]),
			"data-igs-dialog-skin": f.value.id,
			"data-igs-dread": h.value,
			"data-stgal-worldview": F(a).worldview.value,
			"data-igs-bar-plate": re.value,
			style: sn([
				N.value,
				T.value,
				F(w).active.value ? void 0 : F(b).style.value
			]),
			"data-stgal-auto": F(A).auto.value ? "1" : void 0,
			"data-stgal-skip": F(A).skip.value || void 0,
			"data-stgal-pause": F(A).pause.value || void 0
		}, [
			F(w).notice.value ? (z(), q("div", C_, R(F(w).notice.value), 1)) : Y("", !0),
			K("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[3] ||= (e) => F(w).active.value || F(b).onBarPointerDown(e)
			}, [
				n[6] ||= K("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				te.value ? (z(), q("span", w_, R(te.value), 1)) : Y("", !0),
				K("div", T_, [
					!F(s) && F(a).position.value ? (z(), q("button", {
						key: 0,
						type: "button",
						class: "igs-icon-btn",
						"data-act": "home",
						title: "游戏主页",
						"aria-label": "游戏主页",
						onClick: n[0] ||= (e) => s.value = "menu"
					}, [...n[5] ||= [K("svg", {
						width: "18",
						height: "18",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "1.7",
						"aria-hidden": "true"
					}, [K("path", { d: "M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9" })], -1)]])) : Y("", !0),
					H(K("div", E_, [(z(!0), q(Z, null, V(ne.value.top, (e) => (z(), X($s, {
						id: e.id,
						key: e.id,
						ctx: M,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Gn, !E.value && !F(s)]]),
					H(K("div", D_, [(z(!0), q(Z, null, V(ne.value.pinned, (e) => (z(), X($s, {
						id: e.id,
						key: e.id,
						ctx: M,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Gn, !F(s)]]),
					F(s) ? Y("", !0) : (z(), q("button", {
						key: 1,
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: E.value ? "展开工具栏" : "收起工具栏",
						"aria-label": E.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !E.value,
						onClick: n[1] ||= (e) => E.value = !E.value,
						innerHTML: F(Cs).toggleBar
					}, null, 8, O_)),
					K("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[2] ||= (e) => r("close"),
						innerHTML: F(Cs).close
					}, null, 8, k_)
				])
			], 32),
			K("main", A_, [
				F(s) ? (z(), X(dh, Fn({
					variant: _.value,
					key: F(a).chatEpoch.value,
					store: F(a)
				}, c.value, { inert: !!F(a).indexTab.value || F(Q).open }), null, 16, [
					"variant",
					"store",
					"inert"
				])) : (z(), q(Z, { key: 1 }, [
					n[7] ||= K("div", {
						class: "igs-click-layer",
						"aria-hidden": "true"
					}, null, -1),
					l || F(Zn) || F(a).cardStatus.value || O.value ? (z(), X(F(o), {
						key: 0,
						ref_key: "hud",
						ref: u,
						"show-people": l,
						card: F(a).cardStatus.value,
						scene: F(a).scene.value,
						cast: d.value,
						suppressed: ee.value
					}, null, 8, [
						"card",
						"scene",
						"cast",
						"suppressed"
					])) : Y("", !0),
					(z(), X(Mn(le.value), { store: F(a) }, null, 8, ["store"])),
					ee.value ? (z(), X(l_, {
						key: 1,
						store: F(a),
						settings: e.settings,
						"data-stgal-choice-layout": F(a).layout.value
					}, null, 8, [
						"store",
						"settings",
						"data-stgal-choice-layout"
					])) : Y("", !0),
					qn(Gg, { title: F(j) }, null, 8, ["title"]),
					qn(mh, { store: F(a) }, null, 8, ["store"])
				], 64)),
				qn(gh, { store: F(a) }, null, 8, ["store"]),
				F(a).indexTab.value ? (z(), X(Vg, {
					key: 2,
					store: F(a)
				}, null, 8, ["store"])) : Y("", !0),
				F(Q).open ? (z(), X(Bm, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: F(a),
					onClose: ie
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : Y("", !0),
				F(a).steps.value.length ? Y("", !0) : (z(), q("div", j_, "当前聊天没有可演出的内容。")),
				K("div", M_, [K("div", {
					ref_key: "probeEl",
					ref: ae,
					class: "igs-dialog",
					"data-igs-dialog-skin": f.value.id
				}, [...n[8] ||= [K("div", { class: "igs-text" }, "　", -1)]], 8, N_)])
			]),
			y.value && !F(w).active.value ? (z(!0), q(Z, { key: 1 }, V(F(p), (e) => (z(), q("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => F(b).onCornerPointerDown(e, t),
				onClick: n[4] ||= J(() => {}, ["stop"])
			}, null, 40, P_))), 128)) : Y("", !0)
		], 14, S_)], 8, x_));
	}
}), I_ = "stgal-root", L_ = null, R_ = null;
function z_() {
	return !!document.getElementById(I_);
}
function B_(e, t) {
	if (document.getElementById(I_)) return;
	let n = document.createElement("div");
	n.id = I_, document.body.appendChild(n), Ko(t), L_ = Wn(F_, {
		host: e,
		settings: t,
		onClose: () => V_()
	}), L_.mount(n), R_ = Xp(n);
}
function V_() {
	R_?.(), R_ = null, L_ &&= (L_.unmount(), null), document.getElementById(I_)?.remove(), qo();
}
// src/host/power.ts
var H_ = /* @__PURE__ */ new Set();
function U_(e) {
	return H_.add(e), () => H_.delete(e);
}
async function W_(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, P(e), n || V_();
		for (let e of H_) e(n);
		await di(e, t), await Wt({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var G_ = "stgal-qr", K_ = "ST-Gal", q_ = null, J_ = null;
function Y_() {
	J_?.remove(), J_ = null;
}
function X_(e, t) {
	Y_();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", Y_);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), Y_(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), J_ = n;
}
function Z_() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Q_(e, t, n) {
	let r = document.createElement("div");
	r.id = G_, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${K_}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void W_(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void W_(e, t, !0)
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
		t.enabled ? n.openReader() : X_(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), X_(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), X_(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function $_(e, t, n) {
	let r = document.getElementById(G_);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Z_();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Q_(e, t, n))));
}
function e1(e, t, n) {
	if (q_) return;
	let r = () => $_(e, t, n);
	q_ = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && q_.observe(i, {
		childList: !0,
		subtree: !0
	}), q_.observe(document.body, { childList: !0 }), U_(() => document.getElementById(G_)?.stgalSync?.()), r();
}
function t1(e, t, n) {
	$_(e, t, n);
}
// src/ui/settings-panel.ts
var n1 = "stgal-settings-panel", r1 = [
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
function i1(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function a1(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(n1)) return;
	let i = document.createElement("div");
	i.id = n1, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${i1("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${i1("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${i1("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${i1("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${r1.map(([e, n]) => i1(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		W_(e, t, n.target.checked);
	}), U_((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, P(e), t1(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Fr(t), P(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, P(e), di(e, t);
	});
	for (let [n, , r] of r1) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, P(e), r === "sync" ? Wt({
			host: e,
			settings: t
		}) : r === "shop" && Qn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of r1) a(`mod-${e}`).checked = t.modules[e] === !0;
		t1(e, t, n), Wt({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var o1 = !1;
async function s1(e, t) {
	if (o1) return 0;
	o1 = !0;
	let n = 0;
	try {
		let r = (await $n(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = at(r.map((e) => nr(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!hr(e, o)) try {
				await cr(e, t, o, yi(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		o1 = !1;
	}
	return n;
}
function c1(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && s1(e, t);
	});
}
// src/main.ts
async function l1() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = jr();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = dt(e);
	Ne(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), we(t.theme), ar(e, t);
	let n = {
		openReader: () => {
			t.enabled && B_(e, t);
		},
		closeReader: () => V_(),
		openSettings: () => {
			let n = z_();
			n || B_(e, t), Qa({ closeReader: !n });
		}
	};
	Pr(e, t, n), e1(e, t, n), a1(e, t, n), fi(e, t), c1(e, t), Mr(), await Wt({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function u1() {
	l1();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, u1) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", u1, { once: !0 }) : u1();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
