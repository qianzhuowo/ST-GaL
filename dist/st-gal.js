import { $ as e, $t as t, A as n, At as r, B as i, Bn as a, Bt as o, C as s, Ct as c, D as l, Dt as u, E as d, Et as f, F as p, Ft as m, G as h, Gn as g, Gt as _, H as v, Hn as y, Ht as b, I as x, In as S, It as C, J as w, Jn as T, Jt as E, K as D, Kn as O, Kt as ee, L as k, Ln as A, Lt as j, M, Mt as te, N as ne, Nt as re, O as N, Ot as ie, P as ae, Pt as oe, Q as se, Qn as ce, Qt as le, R as ue, Rn as de, Rt as fe, S as pe, St as me, T as he, Tt as ge, U as _e, Un as ve, Ut as ye, V as be, Vn as xe, Vt as Se, W as Ce, Wn as we, Wt as Te, X as Ee, Xn as De, Xt as Oe, Y as ke, Yn as Ae, Yt as je, Z as Me, Zn as Ne, Zt as Pe, _ as Fe, _t as Ie, a as Le, an as Re, at as ze, b as Be, bt as Ve, c as He, cn as Ue, ct as We, d as Ge, dt as Ke, en as qe, et as Je, f as Ye, ft as Xe, g as Ze, gt as Qe, h as $e, ht as et, i as P, in as tt, it as nt, j as rt, jt as it, k as at, kt as ot, l as st, lt as ct, m as lt, mt as ut, n as dt, nn as ft, nt as pt, o as mt, on as ht, ot as gt, p as _t, pt as vt, q as yt, qn as bt, qt as xt, r as St, rn as Ct, rt as wt, s as Tt, sn as Et, st as Dt, t as Ot, tn as kt, tt as At, u as jt, ut as Mt, v as Nt, vt as Pt, w as Ft, wt as It, x as Lt, xt as Rt, y as zt, yt as Bt, z as Vt, zn as Ht, zt as Ut } from "./modules/settings.js";
import { i as Wt, r as Gt, t as Kt } from "./modules/registry.js";
import { a as qt, c as Jt, d as Yt, f as Xt, i as Zt, l as Qt, m as $t, o as en, p as tn, r as nn, s as rn, t as an, x as on } from "./modules/framing.js";
import { E as F, h as I, it as sn, m as cn, nt as L, ot as R, rt as ln, y as un } from "./modules/reactivity.esm-bundler.js";
import { C as dn, E as fn, S as pn, T as mn, a as hn, b as gn, f as _n, h as vn, l as yn, m as bn, r as xn, s as Sn, t as Cn, v as wn, w as Tn, x as En } from "./modules/store.js";
import { A as Dn, C as On, D as kn, E as An, F as jn, I as z, M as Mn, N as Nn, O as Pn, P as B, S as Fn, T as In, _ as Ln, a as Rn, b as zn, c as Bn, d as V, f as H, g as U, h as W, i as Vn, j as G, k as K, l as q, m as J, n as Hn, o as Un, p as Y, r as Wn, s as Gn, t as Kn, u as X, v as qn, w as Jn, y as Z } from "./modules/runtime-dom.esm-bundler.js";
import { n as Yn, t as Xn } from "./modules/stats-hook.js";
import { n as Zn, r as Qn, t as $n } from "./modules/chat.js";
import { i as er } from "./modules/directive-tags.js";
import { a as tr, c as nr, d as rr, f as ir, h as ar, i as or, l as sr, m as cr, n as lr, p as ur, r as dr, s as fr, t as pr, u as mr } from "./modules/service.js";
import { r as hr } from "./modules/character-hook.js";
import { t as gr } from "./modules/events.js";
import { t as _r } from "./modules/bgm-hook.js";
import { n as vr, r as yr, t as br } from "./modules/fullscreen.js";
import { n as xr, t as Sr } from "./modules/item-hook.js";
import { n as Cr, t as wr } from "./modules/challenge-hook.js";
import { n as Tr, t as Er } from "./modules/mahjong-hook.js";
import { t as Dr } from "./modules/live2d-hook.js";
import { r as Or } from "./modules/actions.js";
// src/host/context.ts
function kr() {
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
function Ar() {
	Kt("hello", () => import("./modules/hello.js")), Kt("state", () => import("./modules/state.js")), Kt("gallery", () => import("./modules/gallery.js")), Kt("items", () => import("./modules/items.js")), Kt("bgm", () => import("./modules/bgm.js")), Kt("profile", () => import("./modules/profile.js")), Kt("stats", () => import("./modules/stats.js")), Kt("live2d", () => import("./modules/live2d.js")), Kt("challenge", () => import("./modules/challenge.js")), Kt("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var jr = "stgal-wand-entry";
function Mr(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(jr)) return;
	let i = document.createElement("div");
	i.id = jr, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Nr(t);
}
function Nr(e) {
	let t = document.getElementById(jr);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/match.ts
function Pr(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Fr(e, t, n) {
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
function Ir(e, t, n, r, i = "") {
	let a = Pr(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Fr(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Fr(e.characters[a], r, t.moodGroups);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function Lr(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = $t(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
var Rr = (e) => {
	let t = It(e);
	return t === "midnight" ? "night" : t;
};
function zr(e, t) {
	let n = Rr(t);
	return !n || !e ? null : Object.keys(e).find((t) => {
		let r = e[t];
		return !!(typeof r == "string" ? r : r?.url) && Rr(t) === n;
	}) ?? null;
}
function Br(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Vr(e, t, n) {
	let r = Br(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = Lr(o.times, n.time, t.timeGroups) ?? zr(o.times, n.time);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = Lr(r.weathers, n.weather, t.weatherGroups);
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
var Hr = "assets/backgrounds/", Ur = Object.freeze([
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
function Wr(e, t, n) {
	let r = new Set(e), i = {}, a = (e) => `${n}${Hr}${e}`;
	for (let e of Ur) {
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
function Gr(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let [e, r] of Object.entries(n.scenes)) if (t.add(e.trim()), typeof r == "object") for (let e of r.words ?? []) e.trim() && t.add(e.trim());
	return t;
}
// src/assets/library.ts
function Kr(e) {
	let { groups: t, groupId: n } = e.ctx();
	return Array.isArray(t) ? t.find((e) => String(e?.id) === String(n)) : void 0;
}
function qr(e) {
	if (e.ctx().groupId != null) return {
		title: String(Kr(e)?.name || "群聊"),
		cover: ""
	};
	let t = Jr(e)[0], n = t?.avatar, r = n && n !== "none" && !/[\\/]/.test(n) && !/^\.{1,2}$/.test(n) ? `/characters/${encodeURIComponent(n)}` : "";
	return {
		title: t?.name || "ST-GaL",
		cover: r
	};
}
function Jr(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null) {
		let t = Kr(e);
		return (Array.isArray(t?.members) ? t.members : []).map((e) => n.find((t) => t.avatar === e)).filter((e) => !!e?.name);
	}
	let r = t.characterId == null ? void 0 : n[Number(t.characterId)];
	return r?.name ? [r] : typeof t.name2 == "string" && t.name2 ? [{ name: t.name2 }] : [];
}
function Yr(e) {
	return Jr(e).map((e) => e.name);
}
function Xr(e) {
	return Jr(e).map((e) => {
		let t = e.data?.extensions?.stgal?.worldview;
		return typeof t == "string" ? t : "";
	});
}
function Zr(e) {
	return e.默认 || Object.values(e).find(Boolean);
}
function Qr(e, t, n, r, i, a) {
	let o = e?.frames, s = o?.[rn(t, n, r)];
	return {
		author: s ?? o?.[rn(t, n)],
		base: s ? i : a || i
	};
}
function $r(e = {}) {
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
			let t = Pr(n.library, e);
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
		let i = Zr(r);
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
			let t = Ir(a.library, i, e, n, r);
			if (t.ref) {
				let e = f(a, t.character, t.outfit), n = c(a, t.ref), { author: r, base: i } = Qr(a.library, t.character, t.outfit, t.slot, t.ref, e?.base), o = i === t.ref ? n.url : c(a, i).url;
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
			library: Wr(Gr(t.value.map((e) => e.library)), r, De())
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
			let i = Vr(r, t, e);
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
			let i = Vr(r, t, e);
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
var ei = "ST-GaL", ti = 1, ni = 0, ri = 40, ii = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function ai(e) {
	return e.length > ri ? `${e.slice(0, ri).join("、")}等` : e.join("、");
}
function oi(e, t = []) {
	let n = [];
	for (let t of e) {
		let e = t.library;
		for (let [t, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[t] ?? {}), o = e.characterAliases[t] ?? [], s = `- ${t}`;
			o.length && (s += `（又称${ai(o)}）`), i.length && (s += `：表情 ${ai(i)}`), a.length && (s += `；服装 ${ai(a)}`), n.push(s);
		}
		for (let [t, r] of Object.entries(e.characterOutfits)) e.characters[t] || n.push(`- ${t}：服装 ${ai(Object.keys(r))}`);
	}
	let r = [...new Set([...e.flatMap((e) => Object.keys(e.library.scenes)), ...t].filter((e) => e !== "默认"))], i = [];
	return n.length && i.push("可用角色立绘（优先使用列出的名字与表情）：", ...n), r.length && i.push(`可用场景：${ai(r)}`), i.join("\n");
}
function si(e, t = h, n = []) {
	let r = oi(e, n);
	return [
		ii,
		Ee(t),
		r
	].filter(Boolean).join("\n");
}
function ci(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = ke({
		card: Xr(e),
		packs: n.map((e) => e.worldview),
		manual: t.worldview
	}).id, a = t.defaultBackgrounds ? Object.keys(Wr(Gr(n.map((e) => e.library)), i, "").scenes) : [], o = t.enabled && t.prompt.enabled ? si(n, i, a) : "";
	r.setExtensionPrompt(ei, o, ti, t.prompt.depth, !1, ni);
}
// src/prompt/sync.ts
async function li(e, t) {
	let n = [];
	for (let t of Yr(e)) try {
		let e = await yn(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	ci(e, t, n);
}
function ui(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void li(e, t)), li(e, t);
}
function di(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function fi(e, t, n) {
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
var pi = [
	[],
	[50],
	[22, 78],
	[
		18,
		50,
		82
	]
];
function mi(e, t, n = !1) {
	return t ? e === "adv" ? pi[t] : t === 1 ? n ? [50] : [20] : n ? [26, 74] : [13.5, 86.5] : [];
}
function hi(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function gi(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function _i(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(gi(n)) : n.index > t && a.push(gi(n)) : n.floor === r - 1 && n.index < t && i.push(gi(n));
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
function vi(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function yi(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function bi(e) {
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
function xi(e) {
	let t = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (!n(r)) continue;
		let e = t.get(r.floor);
		e ? e.push(r.index) : t.set(r.floor, [r.index]);
	}
	return t;
}
function Si(e, t, r, i = -1, a = xi(e)) {
	let o = e[t];
	if (!o || !n(o)) return null;
	let s = a.get(o.floor) ?? [], c = s.indexOf(t);
	if (c < 0) return null;
	let l = o.floor === i ? void 0 : r(o.floor);
	return {
		floor: o.floor,
		page: c,
		total: s.length,
		head: vi(bi(o)),
		hash: l === void 0 ? "" : yi(l)
	};
}
function Ci(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function wi(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function Ti(e, t, n, r = xi(e)) {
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
	let o = r.get(a), s = o.map((t) => vi(bi(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && yi(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var Ei = "stgal.reading:", Di = "stgal_reading", Oi = "quick";
function ki() {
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
function Ai(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function ji(e) {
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
function Mi(e) {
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
var Ni = /^(https?:|\/|user\/|cg:|pack:)/;
function Pi(e) {
	let t = Mi(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && Ni.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Fi = (e, t) => t.at - e.at;
function Ii(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = Pi(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Fi).slice(0, 10);
}
function Li(e) {
	let t = ki();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = Mi(n.last), t.far = Mi(n.far);
	let r = ji(n.read);
	t.read = Ai(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = Pi(n.quick);
	return t.quick = i ? {
		...i,
		key: Oi
	} : null, t.slots = Ii(n.slots), t;
}
var Ri = (e, t) => e ? t && t.at > e.at ? t : e : t, zi = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Bi = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function Vi(e, t) {
	let n = Li(e), r = Li(t), i = ji(n.read);
	for (let e of ji(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Bi(o.get(e.key), e));
	return {
		v: 1,
		last: Ri(n.last, r.last),
		far: zi(n.far, r.far),
		read: Ai(i),
		partial: a,
		quick: Bi(n.quick, r.quick),
		slots: [...o.values()].sort(Fi).slice(0, 10)
	};
}
function Hi(e, t, n) {
	let r = Li(e), i = (e) => !!(e && e.floor <= t), a = [...ji(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: Ai(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Ui(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = ki(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = Ai(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(Ei + s, JSON.stringify(n)), o.localWrites++;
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
		return Pi({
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
			if (g(), s = n, c = ki(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(Ei + s);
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
				c = Vi(t, n), n && (u = JSON.stringify(Li(n)));
			}
			return l = ji(c.read), f++, p();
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
			let t = x(e, Oi, c.quick?.name ?? "");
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
			s && (c = Li(e), l = ji(c.read), y());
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
var Wi = "stgal.rewind", Gi = "已从此处开始新分支，原剧情保留在原聊天", Ki = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", qi = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Ji = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, Yi = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), Xi = (e) => ({
	ok: !1,
	reason: e,
	text: Ji[e]
});
function Zi(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function Qi(e) {
	try {
		e?.removeItem(Wi);
	} catch {}
}
async function $i(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = $n(t.host);
	if (!a || !r) return Xi("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return Xi("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return Xi("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return Xi("swipe-changed");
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
			seed: Hi(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Wi, JSON.stringify(i));
	} catch {
		return Qi(r), Xi("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return Qi(r), Xi("branch-failed");
	let f = Zi(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Wi, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function ea(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = Zi(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (Qi(n), null) : Yi(e, String(r.from ?? "")) || r.branch && !Yi(e, r.branch) ? null : (Qi(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function ta(e) {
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
var na = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), ra = "stgal.index.group";
function ia(e) {
	return na.some(([t]) => t === e) ? e : "place";
}
function aa(e = globalThis.localStorage) {
	try {
		return ia(e?.getItem(ra));
	} catch {
		return "place";
	}
}
function oa(e, t = globalThis.localStorage) {
	try {
		t?.setItem(ra, e);
	} catch {}
}
var sa = Object.freeze({
	chapter: 34,
	floor: 56
}), ca = (e) => String(e).padStart(2, "0");
function la(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${ca(t.getMonth() + 1)}-${ca(t.getDate())}`;
}
function ua(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? la(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : la(n);
}
function da(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function fa(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? da(e.day, n) : "" : t === "place" ? e.place : "";
}
function pa(e, t, n = /* @__PURE__ */ new Set(), r = la(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = fa(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function ma(e, t = sa) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function ha(e, t, n, r, i = 8) {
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
function ga(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function _a(e, t, n, r = la(Date.now())) {
	let i = pa(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function va(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function ya(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/stage/dice-check.ts
var ba = "meta:检定结果";
function xa(e) {
	let t = e;
	return !!t && typeof t.getAttributeValue == "function" && typeof t.checkByCharacter == "function" && typeof t.contest == "function";
}
var Sa = {
	普通: 0,
	困难: 1,
	极难: 2
}, Ca = [
	1,
	2,
	5
], wa = /^(发起方(?:成功|胜|失败|败|负)|平局)$/;
function Ta(e) {
	return String(e ?? "").replace(/^[\s"'`“”‘’「」『』]+|[\s"'`“”‘’「」『』]+$/g, "").replace(/[[\]【】()（）]/g, " ").replace(/[，,；;]\s*/g, " ").replace(/[\s　]+/g, " ").trim().replace(/^对抗(?:检定)?\s*[:：]\s*/, "对抗 ").replace(/^对抗检定\s+/, "对抗 ").replace(/^普通检定\s*[:：]?\s*/, "检定 ").replace(/^检定\s*[:：]\s*/, "检定 ");
}
function Ea(e) {
	let t = {};
	return {
		rest: e.replace(/(\S+?)\s*[=＝]\s*(\S+)/g, (e, n, r) => (t[n] = r, " ")).replace(/\s+/g, " ").trim(),
		params: t
	};
}
function Da(e) {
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
function Oa(e, t) {
	for (let [n, r] of Object.entries(e)) {
		if (n === "奖惩") return "奖惩骰需要本地掷骰，骰子系统的公开接口不支持";
		if (/^dc$/i.test(n)) return "DC（d20）检定需要本地掷骰与战斗六维，新版不支持";
		if (!t.includes(n)) return `无法识别的参数：${n}=${r}`;
		if (n === "难度" && !(r in Sa)) return `难度只写 普通/困难/极难：${r}`;
		if (n === "平局" && !wa.test(r)) return `平局只写 发起方成功/发起方失败/平局：${r}`;
	}
	return null;
}
function ka(e) {
	let t = Ta(e);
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
		let { rest: e, params: n } = Ea(t.slice(3)), r = Oa(n, ["难度"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = Da(e);
		return i ? {
			kind: "check",
			actor: i,
			difficulty: Sa[n.难度 ?? "普通"] ?? 0
		} : {
			kind: "invalid",
			reason: "普通检定命令格式应为：检定 <角色> <属性>"
		};
	}
	if (t.startsWith("对抗 ")) {
		let { rest: e, params: n } = Ea(t.slice(3)), r = Oa(n, ["难度", "平局"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = e.replace(/\s*[VvＶｖ][SsＳｓ]\s*/g, " vs ").replace(/\s+(?:对|对抗)\s+/g, " vs ").split(/\s+vs\s+/i), a = i.length === 2 ? Da(i[0]) : null, o = i.length === 2 ? Da(i[1]) : null;
		if (!a || !o) return {
			kind: "invalid",
			reason: "对抗检定命令格式应为：对抗 <角色> <属性> vs <角色> <属性>"
		};
		let s = n.平局 ?? "";
		return {
			kind: "contest",
			left: a,
			right: o,
			difficulty: Sa[n.难度 ?? "普通"] ?? 0,
			tieRule: /发起方(?:成功|胜)/.test(s) ? "initiator_win" : s === "平局" ? "tie" : "initiator_lose"
		};
	}
	return {
		kind: "invalid",
		reason: `无法识别的骰子命令：${t}`
	};
}
function Aa(e, t) {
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
var ja = (e, t) => t ? e.replace(/<user>|\{\{user\}\}/gi, t) : e;
function Ma(e, t) {
	let n = null;
	try {
		n = e.getAttributeValue(t.name, t.attribute);
	} catch {
		n = null;
	}
	let r = Number(n);
	return n == null || n === "" || !Number.isFinite(r) ? null : r;
}
async function Na(e, t, n = "") {
	let r = ka(e);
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
			let e = ja(r.actor.name, n), i = Ma(t, r.actor);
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
			let s = Aa(o, i), c = Math.floor(i / Ca[r.difficulty]), l = s.level >= r.difficulty ? s.name : s.level >= 0 ? `失败（${s.name}，未达${r.difficulty === 2 ? "极难" : "困难"}）` : s.name;
			return {
				ok: !0,
				line: `元叙事：${e}发起了【${r.actor.attribute}】检定，1d100=${o}，需≤${c}，【${l}】。`
			};
		}
		let e = ja(r.left.name, n), i = ja(r.right.name, n), a = Ma(t, r.left);
		if (a === null) return {
			ok: !1,
			reason: `未找到 ${e} 的属性「${r.left.attribute}」`
		};
		let o = Ma(t, r.right);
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
		let u = Aa(c, a), d = Aa(l, o), f = u.level > d.level ? "left" : u.level < d.level ? "right" : r.tieRule === "initiator_win" ? "left" : r.tieRule === "tie" ? "tie" : "right", p = f === "left" ? `${e}胜出` : f === "right" ? `${i}胜出` : "双方平局";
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
function Pa(e, t) {
	let n = e.trim(), r = n && !/[。！？!?…]$/.test(n) ? `${n}。` : n;
	if (!t) return r;
	let i = `<${ba}>\n${t}\n</${ba}>`;
	return r ? `${r} ${i}` : i;
}
// src/host/acu.ts
var Fa = () => globalThis.AutoCardUpdaterAPI ?? null;
function Ia() {
	let e = Fa();
	if (typeof e?.exportTableAsJson != "function") return [];
	try {
		return At(e.exportTableAsJson());
	} catch {
		return [];
	}
}
function La(e) {
	let t = Fa();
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
function Ra() {
	let e = [
		() => globalThis,
		() => globalThis.top,
		() => globalThis.parent
	];
	for (let t of e) try {
		let e = t()?.AcuDice;
		if (xa(e)) return e;
	} catch {}
	return null;
}
// src/host/input.ts
var za = "#send_textarea", Ba = "#send_but";
function Va(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function Ha(e, t, n = document) {
	let r = n.querySelector(za);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(Ba);
		return t ? (Va(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return Va(r, e), { ok: !0 };
}
function Ua(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var Wa = [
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
], Ga = Wa.flatMap((e) => [...e.tabs]), Q = I({
	open: !1,
	tab: "look",
	closeReader: !1
}), Ka = I(0), qa = I(0), Ja = I(0), Ya = I(0);
function Xa(e = {}) {
	let t = Q.value;
	Q.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function Za() {
	let { closeReader: e } = Q.value;
	return Q.value = {
		...Q.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/reading/playback.ts
var Qa = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), $a = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), eo = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), to = Object.freeze({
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
}), no = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), ro = "stgal.playback";
function io() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var ao = (e, t) => e.some(([e]) => e === t);
function oo(e) {
	let t = e && typeof e == "object" ? e : {}, n = io();
	return {
		typeSpeed: ao(Qa, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: ao(eo, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: ao(no, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function so(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(ro);
		return oo(t ? JSON.parse(t) : null);
	} catch {
		return io();
	}
}
var co = I(so());
function lo(e, t = globalThis.localStorage) {
	let n = oo({
		...co.value,
		...e
	});
	co.value = n;
	try {
		t?.setItem(ro, JSON.stringify(n));
	} catch {}
	return n;
}
function uo(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function fo(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function po(e, t) {
	let n = to[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function mo(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function ho(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/sprite-probe.ts
var go = 1500, _o = cn(/* @__PURE__ */ new Map()), vo = /* @__PURE__ */ new Set();
async function yo(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, go))]), !t.naturalWidth || !t.naturalHeight) return {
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
function bo(e) {
	return e ? _o.get(e) || (vo.has(e) || (vo.add(e), yo(e).then((t) => {
		_o.set(e, t);
	}).finally(() => vo.delete(e))), null) : null;
}
// src/ui/sprite-stage.ts
var xo = "cubic-bezier(.2,.7,.3,1)", So = 180;
function Co() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function wo(e, t) {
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
function To(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, o = V(() => (qa.value, n.sprite)), s = () => !!r.skip.value || Co(), c = V(() => t.current.value?.event ?? null), l = V(() => {
		let e = c.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), d = V(() => uo(c.value ?? void 0)), p = V(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), m = a === "nvl" ? t.nvlCast : t.cast, h = V(() => {
		let e = m.value, n = mi(a, e.length, a === "nvl" && t.nvlStacked.value);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: hi(n[t])
		}));
	});
	function g(e) {
		return h.value.find((t) => t.actor === e)?.x ?? null;
	}
	function _(e) {
		return ee(e, l.value, d.value, t.assets.aliasesOf(e));
	}
	let v = V(() => {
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
		qa.value;
		let d = t.spriteImage(e), m = d?.group, h = bo(d?.baseUrl ?? null), v = u ? t.nvlStacked.value || t.stageSize.value.height < 520 ? "compact" : "nvl" : "adv", y = o.value.plantFeet ? h?.feet ?? 0 : 0;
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
				easing: xo,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: xo,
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
		await In();
		let p = S(a);
		if (!p || p.hasAttribute("data-stgal-live2d")) return;
		let m = p.querySelector(".stgal-sprite-img") ?? p, h = f.type === "action" ? ie[f.kind] : u, g = wo(m, h);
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
			await In();
			for (let e of n) {
				let t = S(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: So,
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
			await In();
			for (let [t, n] of e) {
				let e = S(t);
				if (!e || typeof e.animate != "function") continue;
				k.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: xo,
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
	}), An(() => {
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
var Eo = .35, Do = .3, Oo = .005, ko = .6, Ao = .001, jo = 80, Mo = .04, No = ["pointerdown", "keydown"], Po = null, Fo = null, Io = null, Lo = /* @__PURE__ */ new Map(), Ro = /* @__PURE__ */ new Set(), zo = -1e400;
function Bo() {
	if (Fo && Fo.state !== "closed") return Fo;
	let e = globalThis.AudioContext ?? globalThis.webkitAudioContext;
	if (!e) return null;
	try {
		Fo = new e({ latencyHint: "playback" });
	} catch {
		return null;
	}
	return Io = null, Lo.clear(), Fo;
}
function Vo() {
	Fo?.state === "suspended" && document.visibilityState !== "hidden" && Fo.resume().catch(() => {});
}
function Ho() {
	document.visibilityState === "hidden" && Uo();
}
function Uo() {
	for (let e of [...Ro]) e.stop();
}
function Wo(e) {
	if (!Po) {
		if (Po = e, e.sound.enabled) {
			let t = Bo();
			if (Vo(), t && e.sound.typing.enabled) for (let n of ["dialogue", "narration"]) {
				let r = jt[e.sound.typing[n]];
				"sample" in r && es(t, r.sample);
			}
		}
		for (let e of No) document.addEventListener(e, Vo, !0);
		document.addEventListener("visibilitychange", Ho);
	}
}
function Go() {
	if (Po) {
		Po = null, Uo();
		for (let e of No) document.removeEventListener(e, Vo, !0);
		document.removeEventListener("visibilitychange", Ho);
	}
}
function Ko(e) {
	return Po ? Tt(Po.sound, e, {
		readerOpen: !0,
		hidden: document.visibilityState === "hidden",
		reducedMotion: Co()
	}) : 0;
}
function qo(e) {
	if (Io) return Io;
	let t = e.sampleRate || 44100;
	Io = e.createBuffer(1, t, t);
	let n = Io.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return Io;
}
function Jo(e, t) {
	let n = e.createGain();
	return n.gain.value = t, n.connect(e.destination), n;
}
function Yo(e, t, n, r, i, a = 1) {
	let o = [];
	for (let s of n) {
		let n = r + s.start, c = s.gain * i, l = s.attack ?? Oo, u = e.createGain();
		u.gain.setValueAtTime(0, n), u.gain.linearRampToValueAtTime(c, n + l), u.gain.exponentialRampToValueAtTime(Math.max(1e-6, c * Ao), n + s.duration), u.connect(t);
		let d = s.duration * (s.sweep ?? ko), f;
		if (s.wave === "noise") {
			let t = e.createBufferSource();
			t.buffer = qo(e), t.loop = !0;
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
function Xo(e, t, n) {
	let r = Ko(e);
	if (!(r > 0)) return null;
	let i = Bo();
	if (!i) return null;
	Vo();
	let a = Jo(i, r), o = [], s = !1, c = null, l = { stop() {
		if (!s) {
			s = !0, c && clearTimeout(c), Ro.delete(l);
			for (let e of o) try {
				e.stop();
			} catch {}
			try {
				a.disconnect();
			} catch {}
		}
	} };
	Ro.add(l);
	let u = i.currentTime + .01;
	return Promise.resolve(t(i, a, u)).then((e) => {
		o = e, s ? l.stop() : c = setTimeout(() => {
			c = null, l.stop();
		}, (n + .2) * 1e3);
	}, () => l.stop()), l;
}
var Zo = (e) => e.reduce((e, t) => Math.max(e, t.start + t.duration), 0);
function Qo(e) {
	if (e === "hover") {
		let e = performance.now();
		if (e - zo < jo) return null;
		zo = e;
	}
	let t = Ye[lt(ve.value)][e];
	return Xo("ui", (e, n, r) => Yo(e, n, t, r, Eo), Zo(t));
}
function $o(e) {
	let t = He[e];
	return Xo("fx", (e, n, r) => Yo(e, n, t, r, Eo), Zo(t));
}
function es(e, t) {
	let n = Lo.get(t);
	return n || (n = fetch(`${De()}assets/audio/typewriter-${t}.ogg`).then((e) => e.ok ? e.arrayBuffer() : Promise.reject(Error(String(e.status)))).then((t) => e.decodeAudioData(t)).catch(() => null), Lo.set(t, n)), n;
}
function ts(e, t, n) {
	let r = _t(e, t);
	if (!r.length || !Po) return null;
	let i = jt[Po.sound.typing[n]];
	return Xo("typing", async (e, t, n) => {
		let a = () => 1 + (Math.random() * 2 - 1) * Mo;
		if ("partials" in i) return r.flatMap((r) => Yo(e, t, i.partials, n + r / 1e3, Do, a()));
		let o = await es(e, i.sample);
		if (!o) return [];
		let s = n;
		return r.filter((t) => s + t / 1e3 > e.currentTime).map((n) => {
			let r = e.createBufferSource();
			return r.buffer = o, r.playbackRate.value = (i.rate ?? 1) * a(), r.connect(t), r.start(s + n / 1e3), r;
		});
	}, r[r.length - 1] / 1e3 + .3);
}
// src/ui/reader-store.ts
var ns = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function rs(e) {
	return !e || !ns.has(e.kind);
}
function is(e) {
	return Ui({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => $n(e),
			read: () => e.ctx().chatMetadata?.[Di],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[Di] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[Di] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function as(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var os = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", ss = "已找回最接近的位置", cs = "10/10";
function ls(t, r, i = is(t)) {
	let a = un([]), o = /* @__PURE__ */ new Map(), s = un([]), c = /* @__PURE__ */ new Map(), u = (e) => o.get(e), f = I(-1), p = I(r.layout), m = I({
		width: 0,
		height: 0
	}), h = V(() => (Ya.value, pe(r.reader.autoLog, m.value.width))), g = V(() => h.value ? "log" : p.value), _ = () => (Ya.value, r.reader.perTap), v = I(!0), y = $r({ defaults: () => {
		qa.value;
		let e = b.value;
		return r.defaultBackgrounds ? e : null;
	} }), b = V(() => (qa.value, y.packs.value, ke({
		card: Xr(t),
		packs: y.worldviews(),
		manual: r.worldview
	}).id)), x = un(/* @__PURE__ */ new Map()), S = I(0), C = I(0), w = I(null), T = I(0), E = I("");
	function D() {
		w.value ? et() : E.value = "";
	}
	let O = !1, ee = null, k = V(() => f.value >= 0 ? a.value[f.value] ?? null : null), A = V(() => xi(a.value)), j = V(() => Si(a.value, f.value, u, -1, A.value)), te = V(() => {
		let e = j.value;
		if (!e) return null;
		let t = s.value;
		for (let n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.floor <= e.floor) return r;
		}
		return null;
	}), re = V(() => new Set(a.value.filter((e) => e.isUser).map((e) => e.floor))), ie = (e) => {
		let t = j.value;
		return t ? wi(A.value, t.floor, e, (e) => re.value.has(e)) : -1;
	}, oe = V(() => (j.value?.page ?? 0) <= 0), se = V(() => !j.value || j.value.page >= j.value.total - 1), ce = V(() => ie(-1) >= 0), le = V(() => ie(1) >= 0);
	function ue() {
		if (!O || E.value) return;
		let e = Si(a.value, f.value, u, Qn(t), A.value);
		e && (i.note({
			...e,
			streaming: e.floor === Qn(t)
		}), C.value++);
	}
	function de() {
		O = !0;
	}
	let fe = V(() => ae(a.value, f.value)), me = V(() => M(a.value, f.value) < 0), he = V(() => ne(a.value, f.value) < 0), _e = V(() => di(m.value.width, m.value.height)), ve = V(() => a.value.map((e) => e.event)), ye = V(() => {
		let e = [...new Set(y.spriteGroups().map((e) => e.character))].map((e) => ({
			name: e,
			labels: [e, ...y.aliasesOf(e)]
		}));
		return (t) => e.filter((e) => Se(t, e.labels)).map((e) => e.name);
	}), be = V(() => fi(ve.value, _e.value, ye.value)), xe = V(() => be.value[f.value] ?? []), Ce = V(() => fi(ve.value, "nvl", ye.value)), we = V(() => Ce.value[f.value] ?? []), Te = V(() => {
		let { width: e, height: t } = m.value;
		return e > 0 && (e < 560 || t >= e);
	}), Ee = [], De = I(0);
	function Oe(e) {
		let t = e.event;
		if (t.kind !== "say" && t.kind !== "thought") return "center";
		let n = Ce.value[e.index], r = mi("nvl", n.length, Te.value)[n.indexOf(t.character)], i = r === void 0 ? "center" : hi(r);
		return m.value.width ? Ee[e.index] ??= i : i;
	}
	let Ae = V(() => a.value.filter(n)), je = V(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= f.value && t < a.value.length; t++) {
			let n = a.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let r = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || r?.mood || "",
				outfit: n.outfit || r?.outfit || hr(n.character)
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
	}, Ie = V(() => {
		let e = y.background(fe.value);
		return e.pending || (Fe = {
			url: e.url,
			timed: e.timed,
			scene: fe.value
		}), Fe;
	}), Le = V(() => Ie.value.url), Re = V(() => {
		qa.value;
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
		let r = pr(t, n);
		return {
			target: n,
			url: r ? lr(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: dr.get(tr(n)) ?? null
		};
	}
	async function Ve(e) {
		let n = ze(e);
		if (n) try {
			await or(t, r, n, _i(a.value, e.index));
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
		t >= 0 ? (We(t, !0), e || Qo("page")) : (de(), v.value = !0);
	}
	function qe() {
		let e = g.value === "log" ? l(a.value, f.value, _()) : ne(a.value, f.value);
		e >= 0 && (We(e), Qo("page")), v.value = !1;
	}
	function Ye() {
		let e = ie(-1);
		e >= 0 && We(Ci(A.value, e, "first"));
	}
	function Xe() {
		let e = ie(1);
		e >= 0 && We(Ci(A.value, e, "first"));
	}
	function Ze() {
		let e = j.value;
		e && We(Ci(A.value, e.floor, "first"));
	}
	function Qe() {
		let e = j.value;
		e && We(Ci(A.value, e.floor, "last"));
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
		await y.load(Yr(t));
		let e = await Zn(t), n = Si(a.value, f.value, u, Qn(t), A.value), l = $n(t), d = l !== ee, p = x.value;
		x.value = new Map(e.map((e) => [e.index, e.swipeId]));
		let m = [...e].reverse().find((e) => !e.isSystem);
		Wt.value = m ? {
			index: m.index,
			isUser: m.isUser
		} : null, Gt.value = Qn(t) >= 0 || Ua(), Kt.value = Ia(), o = new Map(e.filter((e) => !e.missing).map((e) => [e.index, e.text])), c = new Map(e.map((e) => [e.index, ua(e.sendDate)])), S.value++;
		let h = e.filter((e) => !e.isSystem).map((e) => {
			let t = er(e.index, e.name, e.isUser, e.text);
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
			let e = ea(l);
			if (e && i.replace(e.seed), C.value++, T.value++, a.value = g, He.value = null, f.value = rt(g), e) {
				let t = Ti(g, e.pos, u, A.value);
				t.index >= 0 ? We(t.index) : de(), dt(Gi);
				return;
			}
			st(), r.reader.autoHome && !i.last() && j.value?.floor === 0 && !Gt.value && (E.value = "opening");
			return;
		}
		a.value = g;
		let b = rt(g), w = g[b];
		if (w || (E.value = ""), v.value && w && (!n || w.floor > n.floor)) {
			We(Ci(A.value, w.floor, "first"), !0);
			return;
		}
		let D = Ti(g, n, u, A.value), k = D.index >= 0 ? D.index : b;
		k !== f.value && (He.value = null), f.value = k, v.value && (v.value = k === b, ue());
	}
	function st() {
		w.value = null;
		let e = i.last(), t = Ti(a.value, e, u, A.value), n = j.value?.floor ?? -1;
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
			let i = ze(r), o = i ? pr(t, i) : null;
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
			hash: e.floor === Qn(t) ? "" : e.hash,
			thumb: _t(),
			place: fe.value.location,
			swipe: x.value.get(e.floor) ?? null
		} : null;
	}
	let yt = V(() => (T.value, i.quick())), bt = V(() => (T.value, i.slots()));
	function xt() {
		T.value++, C.value++;
	}
	function St() {
		let e = vt(), t = e ? i.quickSave(e) : null;
		return xt(), dt(t?.ok ? `已快速存档：${as(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function Ct(e) {
		let t = vt();
		if (!t) return dt("存档失败：当前没有可存的位置"), null;
		let n = i.saveSlot(t, e);
		return xt(), n.ok ? dt(e ? `已覆盖：${n.slot.name || as(n.slot)}` : `已存档：${as(n.slot)}`) : dt(n.reason === "full" ? `档位已满（${cs}），请覆盖或删除旧档` : "存档失败"), n.ok ? n.slot : null;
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
		let t = Ti(a.value, e, u, A.value);
		if (t.index < 0) return dt("当前聊天没有可演出的内容"), !1;
		gt(t.index);
		let n = [];
		t.reason !== "exact" && n.push(ss);
		let r = x.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && r != null && r !== e.swipe && n.push(os), n.length && dt(n.join("；")), !0;
	}
	function Ot() {
		return Dt(i.quick());
	}
	let kt = I(!1);
	async function At(e, n = !1) {
		kt.value = !0;
		try {
			let r = await $i(e, {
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
		return e ? e.startsWith("cg:") ? lr(e.slice(3)) : y.imageUrl(e).url : null;
	}
	let Nt = V(() => {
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
			let t = ta(a.value[e]);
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
				...ta(n)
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
	let Bt = V(() => (C.value, va(Nt.value, i.far()?.floor ?? null, (e) => i.floorState(e))));
	function Vt(e, t = 0) {
		let n = A.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function Ht(e) {
		let t = Nt.value, n = -1;
		if (e === "resume") n = w.value?.index ?? Ti(a.value, i.last(), u, A.value).index;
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
	let Wt = un(null), Gt = I(!1), Kt = un([]), qt = I(""), Jt = I(-1), Yt = I(-1), Xt = un(null), Zt = V(() => {
		Ja.value;
		let e = j.value;
		return e ? pt({
			steps: a.value,
			floor: e.floor,
			rawText: o.get(e.floor),
			settings: r.choices,
			table: e.floor === Wt.value?.index ? Kt.value : [],
			inventory: Yn.value?.inventory ?? []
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
	let $t = V(() => {
		let e = Zt.value, t = j.value, n = Wt.value;
		return !e || !t || !n || !Je({
			floor: t.floor,
			atFloorEnd: se.value,
			latestFloor: n.index,
			latestIsUser: n.isUser,
			generating: Gt.value
		}) || qt.value === Qt(e) || Jt.value === f.value ? null : e;
	}), en = V(() => $t.value ? e($t.value) : []), tn = V(() => wt(xe.value, String(t.ctx().name1 ?? "")));
	function nn() {
		return $t.value ? (Yt.value = -1, Xt.value ? (Xt.value = null, !0) : (Jt.value = f.value, !0)) : !1;
	}
	function rn(e) {
		let t = en.value.length;
		return !t || Xt.value ? !!t : (Yt.value = Yt.value < 0 ? e > 0 ? 0 : t - 1 : (Yt.value + e + t) % t, !0);
	}
	function an(e, t, n = !1) {
		let i = n ? "fill" : r.choices.clickAction, a = Ha(t, i);
		return a.ok ? (qt.value = Qt(e), Yt.value = -1, Xt.value = null, i === "fill" && dt(n ? "已填入输入框，补上要交给的人再发送" : "已填入酒馆输入框"), !0) : (dt(`选项没有发出：${a.reason}`), !1);
	}
	async function on(e, n, r) {
		let i = `${n} ${r}`, a = Ra();
		if (!a) {
			dt("骰子系统未就绪，已按原命令发送"), an(e, i);
			return;
		}
		qt.value = Qt(e);
		let o = await Na(r, a, String(t.ctx().name1 ?? ""));
		o.ok ? an(e, Pa(n, o.line)) : (dt(`检定未执行：${o.reason}，已按原命令发送`), an(e, i));
	}
	function F(e) {
		let t = $t.value, n = en.value[e];
		return !t || !n || Xt.value ? !1 : n.kind === "items" ? (Qo("confirm"), Xt.value = { item: null }, Yt.value = -1, !0) : (Qo("confirm"), n.kind === "option" && n.dice ? (on(t, n.text, n.dice), !0) : an(t, n.text));
	}
	function sn(e) {
		$t.value && (Qo("confirm"), Xt.value = e === null && !Xt.value?.item ? null : { item: e });
	}
	function cn(e, t = "") {
		let n = $t.value, r = Xt.value?.item;
		return !n || !r ? !1 : (Qo("confirm"), an(n, nt(e, r, t), e === "give" && !t));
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
var us = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), ds = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function fs(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? ds, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = I(null), s = null, c = 0, l = 0, u = null;
	function d() {
		s != null && i.clear(s), s = null, u?.stop(), u = null;
	}
	function f() {
		return uo(t.current.value?.event);
	}
	function p() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = fo(f()), r = mo(i.now() - c, l, n);
		r >= n ? (o.value = null, u = null) : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(p, Math.max(16, l)));
	}
	function m() {
		d(), o.value = null;
		let e = t.current.value;
		l = $a[co.value.typeSpeed], e && l > 0 && !y.value && !a() && (fo(uo(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, u = ts(uo(e.event), l, e.event.kind === "narration" ? "narration" : "dialogue"), s = i.set(p, Math.max(16, l))));
	}
	function h() {
		return o.value ? (d(), o.value = null, !0) : !1;
	}
	function g(e) {
		let t = uo(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : ho(t, n.shown);
	}
	let _ = V(() => o.value !== null && o.value.index === t.cursor.value), v = I(!1), y = I(""), b = I(""), x = null, S = null, C = -1;
	function w() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? Qn(n) >= 0 ? "generating" : "end" : "" : "hidden";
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
		let r = po(co.value.autoSpeed, fo(f())) - (n - S);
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
	function M(e = co.value.skipMode) {
		y.value === e ? j() : A(e);
	}
	function te() {
		y.value ? j() : e.hold?.release() || h() || t.next();
	}
	let ne = B(() => t.cursor.value, (e) => {
		S = null, y.value && e !== C && j(), m();
	}, { flush: "sync" }), re = B(() => co.value.typeSpeed, (e) => {
		$a[e] <= 0 && h();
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
var ps = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), ms = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), hs = Object.freeze([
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
		keys: ps,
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
]), gs = new Map(hs.flatMap((e) => e.keys.map((t) => [t, e.action]))), _s = {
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
function vs(e) {
	return e.split("+").map((e) => _s[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function ys(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function bs(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (ys(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = gs.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var xs = Object.freeze({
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
}), Ss = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), $ = I(null);
function Cs(e) {
	return $.value?.draft ?? e.adjust;
}
function ws(e) {
	$.value = {
		draft: JSON.parse(JSON.stringify(e.reader.adjust)),
		pick: null
	};
}
function Ts(e, t, n) {
	let r = $.value;
	r && ($.value = null, n && (t.reader = {
		...t.reader,
		adjust: r.draft
	}, P(e), Ya.value++));
}
function Es(e, t) {
	$.value ? Ts(e, t, !0) : ws(t);
}
function Ds(e, t) {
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
function Os() {
	let e = $.value;
	if (!e?.pick) return;
	let t = zt(e.draft, e.pick);
	if (!t) return;
	let { [t.key]: n, ...r } = e.draft;
	e.draft = r;
}
// src/ui/toolbar/buttons.ts
var ks = (e) => () => e, As = (e) => () => e, js = [
	{
		id: "first-turn",
		title: ks("目录（续读、跳到某楼、回想、存档）"),
		icon: As(xs.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: ks("上一轮"),
		icon: As(xs.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: ks("第一页"),
		icon: As(xs.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: ks("上一页"),
		icon: As(xs.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: ks("下一页"),
		icon: As(xs.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: ks("最后一页"),
		icon: As(xs.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: ks("下一轮"),
		icon: As(xs.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? xs.stop : xs.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : co.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: As(Ss.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: ks("快速存档"),
		icon: As(xs.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: As(xs.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: ks("CG 图库"),
		icon: As(Ss.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? Ss.hideOn : xs.hide,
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
		icon: ks(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? Ss.fullscreenExit : Ss.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: ks("对话框皮肤"),
		icon: As(Ss.skin)
	},
	{
		id: "profile",
		title: ks("人物资料"),
		icon: As(Ss.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "sprite-edit",
		title: () => $.value ? "保存头像取景" : "调整立绘（拖动、缩放纵向头像的取景）",
		icon: As(xs.spriteEdit),
		available: ({ store: e }) => e.layout.value === "log",
		pressed: () => $.value !== null,
		run: ({ host: e, settings: t }) => Es(e, t)
	},
	{
		id: "settings",
		title: ks("设置"),
		icon: As(xs.settings),
		pressed: () => Q.value.open,
		run: () => Q.value.open ? void Za() : Xa()
	}
];
for (let e of js) if (!t.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var Ms = new Map(js.map((e) => [e.id, e]));
function Ns(e, t) {
	let n = Ms.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Ps = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Fs(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Is(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Fs(n)}</option>`;
	return t(y, "跟随皮肤") + bt.map((e) => t(e.key, e.label)).join("");
}
function Ls(e) {
	let t = e.theme, n = T.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Fs(e.name)}</option>`).join("");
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
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Fs(Ae(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${Is(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${Is(t.textFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${t.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${t.spriteHeight}%</span>
        </div>
        </details>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内，排在皮肤之后）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Fs(t.customCss)}</textarea>
        </details>
    `;
}
function Rs(e, t, n) {
	t.theme = O({
		...t.theme,
		...n
	}), we(t.theme), P(e);
}
function zs(e, t, n) {
	let r = (e) => Rs(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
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
var Bs = [
	"id",
	"aria-label",
	"data-act"
], Vs = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], Hs = [
	"id",
	"title",
	"data-act"
], Us = ["innerHTML"], Ws = ["aria-label", "value"], Gs = ["value", "title"], Ks = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], qs = ["title"], Js = { "aria-hidden": "true" }, Ys = ["value"], Xs = ["value"], Zs = /* @__PURE__ */ Z({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = V(() => Ms.get(t.id)), r = V(() => n.value.title(t.ctx)), i = V(() => n.value.pressed?.(t.ctx)), a = V(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			Rs(n, r, { skin: e.target.value });
		}
		return (t, c) => (K(), W(X, null, [n.value.kind === "layout" ? (K(), W("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: L(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(K(), W(X, null, G(o, (t) => H("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: a.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, R(t.label), 9, Vs)), 64))], 10, Bs)) : n.value.kind === "skin" ? (K(), W("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: L(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [H("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, Us), H("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: F(ve),
			onChange: s,
			onKeydown: c[0] ||= q(() => {}, ["stop"])
		}, [(K(!0), W(X, null, G(F(T), (e) => (K(), W("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, R(e.name), 9, Gs))), 128))], 40, Ws)], 10, Hs)) : (K(), W("button", {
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
		}, null, 10, Ks)), e.id === "fullscreen" && e.ctx.fullscreen.active.value ? (K(), W("label", {
			key: 3,
			class: "igs-icon-btn igs-bar-skin stgal-direction",
			title: `全屏方向：${F(yr)[e.ctx.fullscreen.orientation.direction.value]}`
		}, [H("span", Js, R(e.ctx.fullscreen.orientation.direction.value === "auto" ? "方向" : F(yr)[e.ctx.fullscreen.orientation.direction.value]), 1), H("select", {
			"aria-label": "全屏方向",
			value: e.ctx.fullscreen.orientation.direction.value,
			onChange: c[2] ||= (t) => e.ctx.fullscreen.orientation.choose(t.target.value),
			onKeydown: c[3] ||= q(() => {}, ["stop"])
		}, [(K(!0), W(X, null, G(F(yr), (e, t) => (K(), W("option", {
			key: t,
			value: t
		}, R(e), 9, Xs))), 128))], 40, Ys)], 8, qs)) : J("", !0)], 64));
	}
}), Qs = ["data-stgal-cg-slot", "data-stgal-cg-state"], $s = ["src", "title"], ec = {
	key: 1,
	class: "stgal-cg-status"
}, tc = /* @__PURE__ */ Z({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = I(""), r = V(() => t.store.cgView(t.step)), i = V(() => {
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
		return (t, n) => (K(), W("div", {
			class: L(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (K(), W("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, $s)) : J("", !0), i.value === "done" ? e.variant === "stage" ? (K(), W("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: q(o, ["stop"])
		}, "↻")) : J("", !0) : (K(), W("div", ec, [H("span", null, R(a.value), 1), i.value === "empty" || i.value === "error" ? (K(), W("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: q(o, ["stop"])
		}, R(i.value === "error" ? "重试" : "生成插图"), 1)) : J("", !0)]))], 10, Qs));
	}
}), nc = ["data-stgal-item"], rc = { class: "stgal-item-icon" }, ic = ["src"], ac = { key: 1 }, oc = { class: "stgal-item-info" }, sc = { class: "stgal-item-title" }, cc = { key: 0 }, lc = {
	key: 0,
	class: "stgal-item-note"
}, uc = ["disabled"], dc = {
	key: 2,
	class: "stgal-item-error"
}, fc = /* @__PURE__ */ Z({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = I(!1), r = I(""), i = V(() => (xr.value, Sr.value?.url(t.item.name) ?? null)), a = V(() => !!Sr.value && !xr.value[t.item.name]);
		async function o() {
			if (Sr.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await Sr.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (K(), W("div", {
			class: L(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [H("div", rc, [i.value ? (K(), W("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, ic)) : (K(), W("span", ac, "🎁"))]), H("div", oc, [
			H("div", sc, [
				s[0] ||= U("获得 ", -1),
				H("b", null, R(e.item.name), 1),
				s[1] ||= U(),
				e.item.count > 1 ? (K(), W("span", cc, "×" + R(e.item.count), 1)) : J("", !0)
			]),
			e.item.note ? (K(), W("div", lc, R(e.item.note), 1)) : J("", !0),
			a.value ? (K(), W("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: q(o, ["stop"])
			}, R(n.value ? "正在画…" : "画物品图"), 9, uc)) : J("", !0),
			r.value ? (K(), W("div", dc, "出图失败：" + R(r.value), 1)) : J("", !0)
		])], 10, nc));
	}
}), pc = ["data-stgal-challenge", "data-phase"], mc = { class: "stgal-challenge-info" }, hc = { class: "stgal-challenge-title" }, gc = { class: "stgal-challenge-meta" }, _c = { key: 0 }, vc = { key: 1 }, yc = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, bc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, xc = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Sc = /* @__PURE__ */ Z({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = V(() => (Cr.value, wr.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = V(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			wr.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (K(), W("div", {
			class: L(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= H("div", { class: "stgal-challenge-icon" }, "⚔", -1), H("div", mc, [
			H("div", hc, [r[0] ||= U("挑战 ", -1), H("b", null, R(e.challenge.event), 1)]),
			H("div", gc, [e.challenge.domain ? (K(), W("span", _c, R(e.challenge.domain), 1)) : J("", !0), e.challenge.difficulty ? (K(), W("span", vc, "难度：" + R(e.challenge.difficulty), 1)) : J("", !0)]),
			n.value?.phase === "settled" ? (K(), W("div", yc, "结果：" + R(n.value.outcome), 1)) : n.value?.phase === "pending" ? (K(), W("div", bc, "已打完（" + R(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (K(), W("div", xc, "扩展更新后这局无法继续，只能重打")) : J("", !0),
			i.value ? (K(), W("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: q(a, ["stop"])
			}, R(i.value), 1)) : J("", !0)
		])], 10, pc));
	}
}), Cc = ["data-phase"], wc = { class: "stgal-challenge-info" }, Tc = { class: "stgal-challenge-meta" }, Ec = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Dc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Oc = {
	key: 2,
	class: "stgal-challenge-outcome"
}, kc = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Ac = /* @__PURE__ */ Z({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = V(() => (Tr.value, Er.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = V(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = V(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Er.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (K(), W("div", {
			class: L(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= H("div", { class: "stgal-challenge-icon" }, "🀄", -1), H("div", wc, [
			r[0] ||= H("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			H("div", Tc, [H("span", null, "对手：" + R(a.value), 1)]),
			n.value?.phase === "settled" ? (K(), W("div", Ec, "结果：" + R(n.value.note), 1)) : n.value?.phase === "pending" ? (K(), W("div", Dc, "已打完（" + R(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (K(), W("div", Oc, R(n.value.note), 1)) : n.value?.phase === "stale" ? (K(), W("div", kc, "扩展更新后这局无法继续，只能重开")) : J("", !0),
			i.value ? (K(), W("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: q(o, ["stop"])
			}, R(i.value), 1)) : J("", !0)
		])], 10, Cc));
	}
});
// src/modules/live2d/frame.ts
function jc(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Mc.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Mc(e) {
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
var Nc = ["srcdoc", "data-stgal-live2d-ready"], Pc = 45e3, Fc = /* @__PURE__ */ Z({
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
		let n = e, r = t, i = I(null), a = I(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = jc(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return kn(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Pc), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), B(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), An(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (K(), W("iframe", {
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
		}, null, 10, Nc));
	}
});
// src/skins/slice-scale.ts
function Ic(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Lc(e) {
	let t = () => Ic(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var Rc = {
	key: 0,
	class: "stgal-intertitle"
}, zc = { key: 0 }, Bc = ["data-stgal-grade"], Vc = ["data-stgal-transition", "data-stgal-grade"], Hc = ["data-stgal-grade"], Uc = 1500, Wc = /* @__PURE__ */ Z({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = Fn(Ps).ctx, r = V(() => (qa.value, n.settings.scene)), i = un({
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
			let c = !!n.playback.skip.value || Co(), l = et({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			i.value = Xe(i.value, e, l, o?.[2] ?? null), i.value.ghost && f(i.value.ghost.token, e);
		});
		let o = V(() => r.value.grade.enabled), s = (e) => ({
			"data-stgal-grade": o.value ? e?.key ?? "" : void 0,
			style: c(e)
		}), l = I(null), u = I(null);
		function d(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, Uc))]);
		}
		async function f(e, t) {
			await In(), await d(t);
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
		let p = V(() => {
			let { store: e } = t;
			if (e.layout.value === "log" || e.current.value?.event.kind !== "narration" || n.dialogHidden.value || (t.variant === "nvl" ? e.nvlCast : e.cast).value.length || e.backgroundUrl.value) return null;
			let { location: r, time: i, weather: a } = e.scene.value;
			return {
				title: r || "旁白",
				caption: [i, a].filter(Boolean).join(" · ")
			};
		}), m = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (K(), W(X, null, [H("div", {
			class: L(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [
			p.value ? (K(), W("div", Rc, [
				n[0] ||= H("span", null, "✦", -1),
				H("strong", null, R(p.value.title), 1),
				p.value.caption ? (K(), W("small", zc, R(p.value.caption), 1)) : J("", !0)
			])) : J("", !0),
			i.value.url ? (K(), W("div", {
				key: 1,
				class: L(["stgal-bg-img", `stgal-${e.variant}-bg`]),
				"data-stgal-grade": s(e.store.grade.value)["data-stgal-grade"],
				style: sn({
					backgroundImage: m(i.value.url),
					...s(e.store.grade.value).style
				})
			}, null, 14, Bc)) : J("", !0),
			i.value.ghost ? (K(), W("div", {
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
			}, [i.value.ghost.choice.effect === "blinds" ? (K(!0), W(X, { key: 0 }, G(F(8), (e) => (K(), W("div", {
				key: e,
				class: "stgal-bg-stripe stgal-bg-img",
				"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
				style: sn({
					backgroundImage: m(i.value.ghost.url),
					clipPath: F(Ie)(e - 1)
				})
			}, null, 12, Hc))), 128)) : J("", !0)], 14, Vc)) : J("", !0)
		], 2), i.value.ghost?.choice.effect === "black" ? (K(), W("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: u,
			class: L(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : J("", !0)], 64));
	}
}), Gc = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], Kc = ["src", "alt"], qc = { key: 2 }, Jc = {
	key: 4,
	class: "igs-dialog-layer"
}, Yc = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Xc = {
	key: 0,
	class: "igs-speaker"
}, Zc = ["data-igs-wait", "data-igs-typewriter"], Qc = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, $c = ["data-igs-align"], el = /* @__PURE__ */ Z({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Fn(Ps), r = n.ctx.dialogHidden, i = V(() => n.placement.value.dialog), a = V(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = I(null), c = To({
			store: t.store,
			settings: n.ctx.settings,
			playback: o,
			root: s,
			layout: "adv"
		}), l = c.seats;
		function u() {
			r.value ? r.value = !1 : o.advance();
		}
		let d = V(() => t.store.current.value), f = V(() => {
			let e = d.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), p = V(() => o.typedParts(d.value)), m = V(() => o.isTyping.value), h = V(() => ve.value), g = I(null);
		B([g, h], ([e], t, n) => {
			let r = s.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = Lc(e), a = () => {
				let t = s.value;
				if (!t || !r) return;
				let n = parseFloat(getComputedStyle(e).getPropertyValue("--igs-skin-plate-rise")) || 0;
				r.style.setProperty("--stgal-dialog-clear", `${Math.max(0, Math.round(t.clientHeight - e.offsetTop + n))}px`);
			}, o = typeof ResizeObserver == "function" ? new ResizeObserver(a) : null;
			o?.observe(e), s.value && o?.observe(s.value), a(), n(() => {
				i.stop(), o?.disconnect();
			});
		}, { flush: "post" });
		let _ = I(/* @__PURE__ */ new Set()), v = I(null), y = V(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (v.value = e.character), v.value;
		});
		function b(e) {
			let n = Dr.value;
			if (!n || !e || e !== y.value || _.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function x(e, t) {
			_.value = /* @__PURE__ */ new Set([..._.value, e]), Dr.value?.markFailed(e, t);
		}
		return (t, o) => (K(), W("div", Jn({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, F(c).rootAttrs.value, { onClick: u }), [
			Ln(Wc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			Ln(Hn, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": F(l).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(c).onEnter,
				onLeave: F(c).onLeave
			}, {
				default: jn(() => [(K(!0), W(X, null, G(F(l), ({ actor: t }) => (K(), W("div", Jn({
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
				}), [b(t) ? (K(), Y(Fc, {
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
				])) : e.store.spriteUrl(t) ? (K(), W("img", {
					key: 1,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Kc)) : (K(), W("span", qc, R(t), 1))], 16, Gc))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			d.value?.event.kind === "image" ? (K(), Y(tc, {
				key: 0,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (K(), Y(fc, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (K(), Y(Sc, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (K(), Y(Ac, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : J("", !0),
			F(rs)(d.value?.event) && !F(r) ? (K(), W("div", Jc, [o[2] ||= H("div", { class: "igs-dialog-gradient-veil" }, null, -1), H("div", {
				ref_key: "dialogEl",
				ref: g,
				class: "igs-dialog",
				"data-igs-dialog-skin": h.value,
				"data-igs-has-speaker": f.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				f.value ? (K(), W("div", Xc, R(f.value), 1)) : J("", !0),
				H("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": m.value ? "running" : "complete"
				}, [U(R(p.value[0]), 1), p.value[1] ? (K(), W("span", Qc, R(p.value[1]), 1)) : J("", !0)], 8, Zc),
				o[1] ||= H("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (K(), W("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= q(() => {}, ["stop"])
				}, [(K(!0), W(X, null, G(i.value, (e) => (K(), Y(Zs, {
					id: e.id,
					key: e.id,
					ctx: F(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, $c)) : J("", !0)
			], 8, Yc)])) : J("", !0)
		], 16));
	}
}), tl = ["data-stacked", "data-has-art"], nl = ["data-stgal-actor", "data-igs-tier"], rl = ["src", "alt"], il = { key: 1 }, al = ["data-side"], ol = {
	key: 0,
	class: "stgal-nvl-name"
}, sl = ["data-igs-typewriter"], cl = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, ll = 32, ul = /* @__PURE__ */ Z({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Fn(Ps).ctx, r = n.playback, i = I(null), a = To({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = V(() => o.value.some(({ actor: e }) => t.store.spriteUrl(e))), c = I(null), l = I(!0), u = I(ll), d = V(() => t.store.visibleSteps.value.indexOf(t.store.current.value) + 1), f = V(() => t.store.visibleSteps.value.slice(Math.max(0, d.value - u.value), d.value));
		function p() {
			let e = c.value;
			e && l.value && (e.scrollTop = e.scrollHeight);
		}
		function m() {
			l.value = !0, u.value = ll, In(p);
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
			u.value += ll, await In(), t.isConnected && !l.value && (e.scrollTop += t.getBoundingClientRect().top - n);
		}
		let g = new ResizeObserver(p);
		function _() {
			if (g.disconnect(), c.value) {
				g.observe(c.value);
				for (let e of c.value.children) g.observe(e);
				p();
			}
		}
		kn(_), An(() => g.disconnect()), B(f, _, { flush: "post" }), B(t.store.chatEpoch, m), B(d, (e, t) => {
			e < t ? m() : l.value || (u.value += e - t);
		});
		function v(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		let y = V(() => t.store.current.value && v(t.store.current.value)), b = r.typedParts;
		return (t, n) => (K(), W("div", Jn({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, F(a).rootAttrs.value, {
			"data-stacked": e.store.nvlStacked.value ? "" : void 0,
			"data-has-art": s.value ? "" : void 0,
			onClick: n[0] ||= (e) => l.value && F(r).advance()
		}), [
			Ln(Wc, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			Ln(Hn, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": F(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(a).onEnter,
				onLeave: F(a).onLeave
			}, {
				default: jn(() => [(K(!0), W(X, null, G(F(o), ({ actor: t }) => (K(), W("div", Jn({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": y.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, F(a).seatAttrs(t), {
					"data-igs-tier": F(a).tierOf(t),
					style: F(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (K(), W("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, rl)) : (K(), W("span", il, R(t), 1))], 16, nl))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			H("div", {
				ref_key: "stream",
				ref: c,
				class: "stgal-nvl-stream",
				onScrollPassive: h
			}, [(K(!0), W(X, null, G(f.value, (t) => (K(), W("div", {
				key: t.index,
				"data-side": e.store.nvlSide(t),
				class: L(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [v(t) ? (K(), W("span", ol, R(v(t)), 1)) : J("", !0), t.event.kind === "image" ? (K(), Y(tc, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (K(), Y(fc, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (K(), Y(Sc, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (K(), Y(Ac, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (K(), W("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [U(R(F(b)(t)[0]), 1), F(b)(t)[1] ? (K(), W("span", cl, R(F(b)(t)[1]), 1)) : J("", !0)], 8, sl))], 10, al))), 128))], 544),
			l.value ? J("", !0) : (K(), W("button", {
				key: 0,
				type: "button",
				class: "stgal-nvl-return",
				onClick: q(m, ["stop"])
			}, "↓ 返回当前"))
		], 16, tl));
	}
}), dl = ["aria-valuemax", "aria-valuenow"], fl = /* @__PURE__ */ Z({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = I(null), a = I(-1), o = V(() => a.value >= 0 ? a.value : n.index), s = V(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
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
		return (t, n) => (K(), W("div", {
			ref_key: "el",
			ref: i,
			class: L(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
			role: "slider",
			"aria-label": "页码进度",
			"aria-valuemin": "1",
			"aria-valuemax": e.total,
			"aria-valuenow": o.value + 1,
			onPointerdown: q(l, ["stop"]),
			onPointermove: u,
			onPointerup: q(d, ["stop"]),
			onPointercancel: d,
			onClick: n[0] ||= q(() => {}, ["stop"])
		}, [
			n[1] ||= H("div", { class: "stgal-scrubber-track" }, null, -1),
			H("div", {
				class: "stgal-scrubber-fill",
				style: sn({ width: s.value })
			}, null, 4),
			H("div", {
				class: "stgal-scrubber-knob",
				style: sn({ left: s.value })
			}, null, 4),
			H("div", {
				class: "stgal-scrubber-tip",
				style: sn({ left: s.value })
			}, R(o.value + 1) + " / " + R(e.total), 5)
		], 42, dl));
	}
}), pl = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge",
	"data-stgal-editing"
], ml = { class: "stgal-log-list" }, hl = {
	key: 0,
	class: "stgal-log-scene"
}, gl = [
	"data-read",
	"data-stgal-step",
	"onClick"
], _l = [
	"data-stgal-av-step",
	"data-stgal-av-key",
	"data-stgal-picked"
], vl = {
	key: 0,
	class: "stgal-log-cut",
	"aria-hidden": "true"
}, yl = [
	"data-stgal-kind",
	"onClick",
	"innerHTML"
], bl = { class: "stgal-log-body" }, xl = ["data-stgal-kind", "onClick"], Sl = ["data-igs-typewriter"], Cl = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, wl = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, Tl = ["disabled"], El = ["disabled"], Dl = ["disabled"], Ol = 1600, kl = 1.06, Al = /* @__PURE__ */ Z({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Fn(Ps).ctx, r = n.playback, i = V(() => (Ya.value, n.settings.reader)), a = V(() => (qa.value, n.settings.sprite.symbols)), o = V(() => Ft(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), c = V(() => s(t.store.steps.value, t.store.cursor.value, i.value.perTap)), l = (e) => e.step.index >= c.value && e.step.index <= t.store.cursor.value, u = (e) => !!e.speaker && !e.cont && (!e.step.isUser || i.value.userAvatar);
		function d(e) {
			let n = { "--stgal-log-hue": he(e.speaker) }, r = t.store.avatarImage(e.speaker, e.mood);
			if (!r.url) return {
				url: null,
				keys: null,
				style: n
			};
			let a = Ze(e.speaker, r.outfit, e.mood ? t.store.assets.moodGroup(e.mood) : "", r.own), o = bo(r.baseUrl), s = an(r.author, o), c = $e(s, o?.aspect ?? 0, Fe(i.value.avatarStyle), zt(Cs(i.value), a)?.adjust ?? null), l = {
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
		let f = V(() => new Map(o.value.filter(u).map((e) => [e.step.index, d(e)]))), p = (e) => f.value.get(e.step.index) ?? {
			url: null,
			keys: null,
			style: {}
		};
		function m(e) {
			return !a.value.enabled || i.value.emotion === "off" || !u(e) || !e.mood ? null : Pe(e.mood, a.value.words);
		}
		let h = (e) => e.mood ? Pe(e.mood, a.value.words) ?? void 0 : void 0, g = V(() => o.value.filter((e) => m(e)).map((e) => e.step.index)), _ = I(/* @__PURE__ */ new Set()), v = /* @__PURE__ */ new Map();
		function y(e) {
			clearTimeout(v.get(e));
			let t = new Set(_.value);
			t.delete(e), _.value = t, In(() => requestAnimationFrame(() => {
				_.value = /* @__PURE__ */ new Set([..._.value, e]), v.set(e, setTimeout(() => {
					let t = new Set(_.value);
					t.delete(e), _.value = t, v.delete(e);
				}, Ol));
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
				}, Ds(t.keys, () => ({}));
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
				t.dist && Ds(t.keys, (e) => ({ z: e.z * (r / t.dist) })), t.dist = r;
				return;
			}
			let n = (e.clientX - t.x) / t.unit, r = (e.clientY - t.y) / t.unit;
			Ds(t.keys, (e) => ({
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
			t && (e.preventDefault(), Ds(t.keys, (t) => ({ z: t.z * (e.deltaY < 0 ? kl : 1 / kl) })));
		}
		function k(e) {
			let t = $.value?.pick;
			t && Ds(t, (t) => ({ z: t.z * e }));
		}
		function A(e) {
			Ts(n.host, n.settings, e);
		}
		An(() => {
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
		let ne = V(() => {
			let e = t.store.current.value;
			return e ? t.store.pagesByFloor.value.get(e.floor) ?? [] : [];
		}), re = V(() => Math.max(0, ne.value.indexOf(t.store.cursor.value)));
		function N(e) {
			let n = ne.value[e];
			n !== void 0 && t.store.go(n);
		}
		let ie = I(null);
		return B(() => [t.store.cursor.value, o.value.length], async () => {
			await In();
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
		}), (t, n) => (K(), W("div", {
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
			Ln(Wc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[7] ||= H("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			i.value.scrubber && ne.value.length > 1 ? (K(), Y(fl, {
				key: 0,
				index: re.value,
				total: ne.value.length,
				onSeek: N
			}, null, 8, ["index", "total"])) : J("", !0),
			H("div", {
				ref_key: "scrollEl",
				ref: ie,
				class: "stgal-log-scroll"
			}, [H("div", ml, [(K(!0), W(X, null, G(o.value, (t) => (K(), W(X, { key: t.step.index }, [t.scene ? (K(), W("div", hl, R(t.scene), 1)) : J("", !0), H("div", {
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
			}, [u(t) ? (K(), W("span", {
				key: 0,
				class: L(["stgal-log-av", { "stgal-log-av-letter": !p(t).url }]),
				style: sn(p(t).style),
				"data-stgal-av-step": p(t).url ? t.step.index : void 0,
				"data-stgal-av-key": p(t).keys?.own,
				"data-stgal-picked": S(t) ? "" : void 0
			}, [p(t).url ? (K(), W("span", vl)) : (K(), W(X, { key: 1 }, [U(R(t.speaker.slice(0, 1)), 1)], 64)), m(t) ? (K(), W("span", {
				key: 2,
				class: L(["stgal-fx-symbol", b(t)]),
				"data-stgal-kind": m(t),
				"aria-hidden": "true",
				onClick: (e) => x(t, e),
				innerHTML: F(je)[m(t)]
			}, null, 10, yl)) : J("", !0)], 14, _l)) : J("", !0), H("div", bl, [t.speaker && !t.cont ? (K(), W("span", {
				key: 0,
				class: "stgal-log-name",
				style: sn({ "--stgal-log-hue": F(he)(t.speaker) })
			}, [H("b", null, R(t.speaker), 1), i.value.chip && t.mood ? (K(), W("span", {
				key: 0,
				class: "stgal-log-chip",
				"data-stgal-kind": h(t),
				onClick: (e) => x(t, e)
			}, R(t.mood), 9, xl)) : J("", !0)], 4)) : J("", !0), t.step.event.kind === "image" ? (K(), Y(tc, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (K(), Y(fc, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (K(), Y(Sc, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (K(), Y(Ac, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (K(), W("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [U(R(M(t)[0]), 1), M(t)[1] ? (K(), W("span", Cl, R(M(t)[1]), 1)) : J("", !0)], 8, Sl))])], 10, gl)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (K(), W("div", wl, "生成中…")) : J("", !0)])], 512),
			F($) ? (K(), W("div", {
				key: 1,
				class: "stgal-log-edit-bar",
				onClick: n[5] ||= q(() => {}, ["stop"])
			}, [
				n[6] ||= H("span", null, "拖动头像取景", -1),
				H("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-out",
					disabled: !F($).pick,
					"aria-label": "缩小",
					onClick: n[0] ||= (e) => k(1 / kl)
				}, "－", 8, Tl),
				H("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-in",
					disabled: !F($).pick,
					"aria-label": "放大",
					onClick: n[1] ||= (e) => k(kl)
				}, "＋", 8, El),
				H("button", {
					type: "button",
					"data-stgal-av-edit": "reset",
					disabled: !F($).pick,
					title: "去掉选中头像的手调，回到自动取景",
					onClick: n[2] ||= (e) => F(Os)()
				}, "重置", 8, Dl),
				H("button", {
					type: "button",
					"data-stgal-av-edit": "cancel",
					onClick: n[3] ||= (e) => A(!1)
				}, "取消"),
				H("button", {
					type: "button",
					"data-stgal-av-edit": "save",
					onClick: n[4] ||= (e) => A(!0)
				}, "保存")
			])) : J("", !0)
		], 40, pl));
	}
}), jl = { class: "row" }, Ml = ["value"], Nl = { class: "well" }, Pl = ["src", "alt"], Fl = { key: 1 }, Il = {
	adv: "ADV",
	nvl: "电脑 NVL",
	compact: "手机 NVL（横 / 竖）",
	head: "头部",
	start: "起镜特写"
}, Ll = /*@__PURE__*/ Z({
	__name: "FramePreview",
	props: /*@__PURE__*/ On({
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
			let e = r.value, o = bo(t.baseUrl);
			if (!e || !o || Co() || !e.animate) {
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
		], a, { deep: !0 }), (t, i) => (K(), W(X, null, [
			H("label", jl, [i[1] ||= H("strong", null, "个人预览", -1), z(H("select", {
				"onUpdate:modelValue": i[0] ||= (e) => n.value = e,
				"aria-label": "取景模式"
			}, [(K(), W(X, null, G(Il, (e, t) => H("option", {
				key: t,
				value: t
			}, R(e), 9, Ml)), 64))], 512), [[Rn, n.value]])]),
			H("div", Nl, [e.url && e.baseUrl ? (K(), W("div", {
				key: 0,
				class: L(["slot", n.value])
			}, [H("div", {
				class: "stgal-frame-viewport",
				style: sn(F(nn)(F(bo)(e.baseUrl), e.author, e.player, e.edges, n.value))
			}, [H("img", {
				ref_key: "preview",
				ref: r,
				class: "stgal-framed-image",
				src: e.url,
				alt: `${Il[n.value]}取景预览`,
				draggable: "false"
			}, null, 8, Pl)], 4)], 2)) : (K(), W("span", Fl, "正在读取基准图…"))]),
			H("button", {
				type: "button",
				onClick: o
			}, "预览运镜 · 起镜 → 头部")
		], 64));
	}
}), Rl = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, zl = /*#__PURE__*/ Rl(Ll, [["__scopeId", "data-v-d840c532"]]), Bl = { class: "editor" }, Vl = {
	class: "choices pane-picker",
	role: "group",
	"aria-label": "取景工作区"
}, Hl = ["aria-pressed"], Ul = ["aria-pressed"], Wl = ["data-pane"], Gl = { "aria-label": "作者取景" }, Kl = { class: "row" }, ql = ["value"], Jl = { class: "well" }, Yl = ["src"], Xl = {
	key: 1,
	role: "status"
}, Zl = {
	class: "choices",
	role: "group",
	"aria-label": "框选区域"
}, Ql = [
	"aria-pressed",
	"aria-label",
	"onClick"
], $l = { class: "row" }, eu = { "aria-live": "polite" }, tu = {
	key: 0,
	open: ""
}, nu = [
	"min",
	"max",
	"value",
	"aria-valuetext",
	"onInput"
], ru = { "aria-label": "预览与玩家调节" }, iu = {
	class: "choices",
	role: "group",
	"aria-label": "玩家调节布局"
}, au = ["aria-pressed"], ou = ["aria-pressed"], su = [
	"onUpdate:modelValue",
	"min",
	"max",
	"aria-valuetext"
], cu = { class: "row" }, lu = {
	key: 0,
	"aria-label": "边缘处理"
}, uu = { class: "row" }, du = ["value"], fu = {
	key: 0,
	class: "pair"
}, pu = [
	"onUpdate:modelValue",
	"max",
	"aria-valuetext"
], mu = /*#__PURE__*/ Rl(/* @__PURE__ */ Z({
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
		}, c = I("author"), l = I("head"), u = I("adv"), d = I("adv"), f = V(() => t.player[d.value]), p = V(() => t.author[l.value]), m = I(!1);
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
		let _ = V(() => {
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
		return (g, v) => (K(), W("div", Bl, [
			H("div", Vl, [H("button", {
				type: "button",
				"aria-pressed": c.value === "author",
				onClick: v[0] ||= (e) => c.value = "author"
			}, "作者框选", 8, Hl), H("button", {
				type: "button",
				"aria-pressed": c.value === "player",
				onClick: v[1] ||= (e) => c.value = "player"
			}, R(e.authorOnly ? "预览" : "预览与校准"), 9, Ul)]),
			H("div", {
				class: "pair workspace",
				"data-pane": c.value
			}, [H("section", Gl, [
				H("label", Kl, [v[12] ||= H("strong", null, "原图镜别", -1), z(H("select", { "onUpdate:modelValue": v[2] ||= (t) => e.author.shot = t }, [(K(), W(X, null, G(n, (e, t) => H("option", {
					key: t,
					value: t
				}, R(e), 9, ql)), 64))], 512), [[Rn, e.author.shot]])]),
				H("div", Jl, [e.baseUrl && !m.value ? (K(), W("div", {
					key: e.baseUrl,
					class: "surface",
					onPointerdown: q(y, ["prevent"]),
					onPointermove: b,
					onPointerup: x,
					onPointercancel: x,
					onLostpointercapture: x
				}, [H("img", {
					src: e.baseUrl,
					alt: "立绘原图",
					draggable: "false",
					onError: v[3] ||= (e) => m.value = !0
				}, null, 40, Yl), _.value ? (K(), W("span", {
					key: 0,
					class: "outline",
					style: sn(_.value)
				}, null, 4)) : J("", !0)], 32)) : (K(), W("span", Xl, R(m.value ? "原图加载失败" : "暂无原图"), 1))]),
				H("div", Zl, [(K(), W(X, null, G(r, (t, n) => H("button", {
					key: n,
					type: "button",
					"aria-pressed": l.value === n,
					"aria-label": `${t}，${e.author[n] ? "已框选" : "自动"}`,
					onClick: (e) => l.value = n
				}, R(t) + R(e.author[n] ? " ✓" : ""), 9, Ql)), 64))]),
				v[14] ||= H("small", null, "在原图拖出矩形，或用下方控件设置范围。", -1),
				H("div", $l, [H("span", eu, R(r[l.value]) + " · " + R(p.value ? "手动" : "自动"), 1), p.value ? (K(), W("button", {
					key: 0,
					type: "button",
					onClick: S
				}, "恢复自动")) : (K(), W("button", {
					key: 1,
					type: "button",
					onClick: v[4] ||= (t) => e.author[l.value] = {
						x: .25,
						y: .1,
						w: .5,
						h: .5
					}
				}, "手动设置"))]),
				p.value ? (K(), W("details", tu, [v[13] ||= H("summary", null, "微调选区", -1), (K(), W(X, null, G(i, (e, t) => H("label", {
					key: t,
					class: "slider"
				}, [
					U(R(e) + " ", 1),
					H("input", {
						type: "range",
						min: t === "w" || t === "h" ? 10 : 0,
						max: C(p.value, t),
						value: Math.round(p.value[t] * 1e3),
						"aria-valuetext": `${(p.value[t] * 100).toFixed(1)}%`,
						onInput: (e) => w(t, e)
					}, null, 40, nu),
					H("span", null, R((p.value[t] * 100).toFixed(1)) + "%", 1)
				])), 64))])) : J("", !0)
			]), H("section", ru, [Ln(zl, Jn({
				modelValue: u.value,
				"onUpdate:modelValue": v[5] ||= (e) => u.value = e
			}, t), null, 16, ["modelValue"]), e.authorOnly ? J("", !0) : (K(), W(X, { key: 0 }, [
				H("div", iu, [H("button", {
					type: "button",
					"aria-pressed": d.value === "adv",
					onClick: v[6] ||= (e) => h("adv")
				}, "ADV 调节", 8, au), H("button", {
					type: "button",
					"aria-pressed": d.value === "nvl",
					onClick: v[7] ||= (e) => h("nvl")
				}, "NVL 调节", 8, ou)]),
				(K(), W(X, null, G(a, (e, t) => H("label", {
					key: t,
					class: "slider"
				}, [
					U(R(e) + " ", 1),
					z(H("input", {
						"onUpdate:modelValue": (e) => f.value[t] = e,
						type: "range",
						min: t === "zoom" ? 50 : -50,
						max: t === "zoom" ? 200 : 50,
						"aria-valuetext": `${f.value[t]}%`
					}, null, 8, su), [[
						Un,
						f.value[t],
						void 0,
						{ number: !0 }
					]]),
					H("span", null, R(f.value[t]) + "%", 1)
				])), 64)),
				H("div", cu, [H("label", null, [z(H("input", {
					"onUpdate:modelValue": v[8] ||= (e) => f.value.fixed = e,
					type: "checkbox"
				}, null, 512), [[Vn, f.value.fixed]]), v[15] ||= U(" 固定并覆盖自动取景", -1)]), H("button", {
					type: "button",
					onClick: v[9] ||= (e) => Object.assign(f.value, {
						x: 0,
						y: 0,
						zoom: 100,
						fixed: !1
					})
				}, "还原 " + R(d.value.toUpperCase()), 1)])
			], 64))])], 8, Wl),
			e.authorOnly ? J("", !0) : (K(), W("section", lu, [H("div", uu, [H("label", null, [v[16] ||= H("strong", null, "全局柔边", -1), z(H("select", { "onUpdate:modelValue": v[10] ||= (t) => e.edges.mode = t }, [(K(), W(X, null, G(o, (e, t) => H("option", {
				key: t,
				value: t
			}, R(e), 9, du)), 64))], 512), [[Rn, e.edges.mode]])]), H("button", {
				type: "button",
				onClick: v[11] ||= (t) => Object.assign(e.edges, {
					mode: "fade",
					bottom: 9,
					side: 4
				})
			}, "还原边缘")]), e.edges.mode === "raw" ? J("", !0) : (K(), W("div", fu, [(K(), W(X, null, G(s, (t, n) => H("label", {
				key: n,
				class: "slider"
			}, [
				U(R(t) + " ", 1),
				z(H("input", {
					"onUpdate:modelValue": (t) => e.edges[n] = t,
					type: "range",
					min: "0",
					max: n === "bottom" ? 35 : 20,
					"aria-valuetext": `${e.edges[n]}%`
				}, null, 8, pu), [[
					Un,
					e.edges[n],
					void 0,
					{ number: !0 }
				]]),
				H("span", null, R(e.edges[n]) + "%", 1)
			])), 64))]))]))
		]));
	}
}), [["__scopeId", "data-v-f34c9181"]]), hu = { class: "frame-panel" }, gu = { key: 0 }, _u = { class: "frame-actions" }, vu = ["disabled"], yu = ["value"], bu = ["disabled"], xu = ["value"], Su = ["disabled"], Cu = ["disabled"], wu = { key: 1 }, Tu = { class: "frame-save" }, Eu = { role: "status" }, Du = ["disabled"], Ou = ["disabled"], ku = /*#__PURE__*/ Rl(/* @__PURE__ */ Z({
	__name: "FramingPanel",
	props: {
		store: {},
		settings: {},
		host: {}
	},
	setup(e) {
		let t = V(e.store.assets.spriteGroups), n = I(""), r = I(""), i = V(() => t.value.find((e) => e.id === n.value) ?? t.value[0]), a = I(!1), o = V(() => i.value ? rn(i.value.character, i.value.outfit, r.value) : ""), s = V(() => a.value ? c.value : i.value && e.store.assets.urlOf(i.value.pack, i.value.base).url), c = V(() => {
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
				(a.value && !m.value || JSON.stringify(Zt(m.value)) !== JSON.stringify(r)) && (await vn(t.pack, n, m.value, r), m.value = r), e.settings.reader.frames[t.id] = s, e.settings.reader.edges = c, P(e.host), qa.value++, f.value = "已保存";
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
		return (e, o) => (K(), W("div", hu, [i.value ? (K(), W(X, { key: 1 }, [
			H("div", _u, [
				z(H("select", {
					"onUpdate:modelValue": o[0] ||= (e) => n.value = e,
					"aria-label": "图包人物与造型",
					disabled: p.value
				}, [(K(!0), W(X, null, G(t.value, (e) => (K(), W("option", {
					key: e.id,
					value: e.id
				}, R(e.pack.characterName) + " · " + R(e.character) + " / " + R(e.outfit || "原装"), 9, yu))), 128))], 8, vu), [[Rn, n.value]]),
				z(H("select", {
					"onUpdate:modelValue": o[1] ||= (e) => r.value = e,
					disabled: p.value,
					"aria-label": "预览差分"
				}, [(K(!0), W(X, null, G(i.value.slots, (e, t) => (K(), W("option", {
					key: t,
					value: t
				}, R(t || "默认"), 9, xu))), 128))], 8, bu), [[Rn, r.value]]),
				a.value ? (K(), W("button", {
					key: 0,
					type: "button",
					disabled: p.value,
					onClick: v
				}, R(m.value ? "删除独立标记并跟随造型" : "取消独立框选"), 9, Su)) : (K(), W("button", {
					key: 1,
					type: "button",
					disabled: p.value,
					onClick: y
				}, "此差分单独框选", 8, Cu))
			]),
			H("p", null, R(a.value ? "独立差分" : "造型共用") + " · 切换前请先保存。框选写入本地图包，校准仅自己可见。", 1),
			c.value && s.value ? (K(), Y(mu, {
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
			])) : (K(), W("p", wu, "正在读取图包，请确认基准图和差分文件可用。")),
			H("footer", Tu, [
				H("span", Eu, R(f.value), 1),
				H("button", {
					type: "button",
					disabled: p.value,
					onClick: h
				}, "撤销修改", 8, Du),
				H("button", {
					class: "primary",
					type: "button",
					disabled: p.value || !c.value,
					onClick: _
				}, "保存取景", 8, Ou)
			])
		], 64)) : (K(), W("p", gu, "当前聊天没有可用立绘。请先在「素材」导入图包，或使用立绘工坊。"))]));
	}
}), [["__scopeId", "data-v-7aea40b9"]]);
// src/ui/playback-panel.ts
function Au(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function ju() {
	let e = co.value, t = hs.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(vs).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${Au("typeSpeed", "打字速度", Qa, e.typeSpeed)}
        ${Au("autoSpeed", "自动播放速度", eo, e.autoSpeed)}
        ${Au("skipMode", "跳过", no, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function Mu(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && lo({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
var Nu = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function Pu(e) {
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
            <textarea class="text_pole" rows="3" data-stgal-choice="quickActions" placeholder="观察四周&#10;离开这里">${Nu(t.quickActions.join("\n"))}</textarea>
        </label>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。装了数据库插件且有「选项 / 选项表 / 行动选项 / 检定建议表」时以表为准；检定建议表的骰子命令经骰子系统判定。</small>
    `;
}
function Fu(e, t, n) {
	t.choices = ze({
		...t.choices,
		...n
	}), P(e), Ja.value++;
}
function Iu(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" || i === "widthFollowsText" || i === "itemButton" ? Fu(t, n, { [i]: r.checked }) : i === "clickAction" ? Fu(t, n, { clickAction: r.value }) : i === "fontSize" ? Fu(t, n, { fontSize: Number(r.value) }) : i === "position" ? Fu(t, n, { position: r.value }) : i === "quickActions" && (Fu(t, n, { quickActions: gt(r.value) }), r.value = n.choices.quickActions.join("\n"));
	});
}
// src/ui/stage-panel.ts
var Lu = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function Ru(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function zu(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function Bu(e, t = !0) {
	let n = Qe(e.sprite, e.scene);
	return [...it, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${te[e]}</option>`).join("");
}
function Vu(e) {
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
            ${zu("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", e.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${zu("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", e.titleCard.onLocation)}
                ${zu("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", e.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${zu("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${zu("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function Hu(e, t) {
	return `<input type="range" min="0" max="1" step="0.05" value="${t}" ${e}>`;
}
function Uu(e) {
	return st.map((t) => `<option value="${t}" ${t === e ? "selected" : ""}>${Ge[t]}</option>`).join("");
}
function Wu(e) {
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="sound">
            ${zu("data-stgal-sound=\"enabled\"", "<b>音效</b>（总开关）", e.enabled)}
            <div class="stgal-settings-row"><span>总音量</span>${Hu("data-stgal-sound=\"volume\"", e.volume)}</div>
            ${zu("data-stgal-sound=\"fx\"", "演出音效（获得物品、过场标题卡）", e.fx.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Hu("data-stgal-sound=\"fxVolume\"", e.fx.volume)}</div>
            ${zu("data-stgal-sound=\"ui\"", "界面音效（翻页、选项、设置开合，音色跟皮肤）", e.ui.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Hu("data-stgal-sound=\"uiVolume\"", e.ui.volume)}</div>
            ${zu("data-stgal-sound=\"typing\"", "打字音（打字机不是「瞬间」时逐字响）", e.typing.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Hu("data-stgal-sound=\"typingVolume\"", e.typing.volume)}</div>
            <div class="stgal-settings-row stgal-settings-sub"><span>台词音色</span><select class="text_pole" data-stgal-sound="dialogue">${Uu(e.typing.dialogue)}</select></div>
            <div class="stgal-settings-row stgal-settings-sub"><span>旁白音色</span><select class="text_pole" data-stgal-sound="narration">${Uu(e.typing.narration)}</select></div>
            <small class="stgal-settings-hint">只在演出打开、页面在前台时出声；系统开了「减少动态效果」时不出声。档位「推荐」「全开」打开演出与界面音效，「轻量」「全部关闭」关掉；打字音不跟档位。场景 BGM 的音量在模块里单独设。</small>
        </div>`;
}
function Gu(e) {
	let t = e.sprite, n = ot.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${r[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${Ru(t.actions.words[e].join("，"))}">
        </div>`).join(""), i = xt.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${E[e]}</span>
            <input type="text" class="text_pole" data-stgal-symbol-words="${e}" value="${Ru(t.symbols.words[e].join("，"))}">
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
            <select class="text_pole" data-stgal-stage="preset">${Bu(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${Lu.map(([e, n]) => zu(`data-stgal-sprite-motion="${e}"`, n, t.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${zu("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", t.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${n}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="symbols">
            ${zu("data-stgal-sprite=\"symbols\"", "<b>情绪符号</b>（说话人的表情词命中词表就出一枚漫画符号，目前在纵向头像旁）", t.symbols.enabled)}
            <details>
                <summary>词表</summary>
                ${i}
                <small class="stgal-settings-hint">只认表情词本身（精确匹配）；同一个词写在几张表里时排在前面的符号优先。清空一张表就不再出那种符号。</small>
                <button type="button" class="menu_button" data-stgal-symbol-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${zu("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", t.plantFeet)}
        ${Vu(e.scene)}
        ${Wu(e.sound)}
    `;
}
function Ku(e, t, n) {
	n.sprite && (t.sprite = ye(n.sprite)), n.scene && (t.scene = ut(n.scene)), n.sound && (t.sound = mt(n.sound)), n.worldview !== void 0 && (t.worldview = w(n.worldview), li(e, t)), P(e), qa.value++;
}
function qu(e, t, n) {
	let r = () => {
		e.innerHTML = Gu(n);
	}, i = (e, i = !1) => {
		Ku(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = Bu(n, !1), t.value = Qe(n.sprite, n.scene));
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
function Ju(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Yu(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Ju(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Ju(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Ju(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Ju(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Xu(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of nr()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Ju(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = ur();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = ar(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Ju(e.version)} 可用 · 白名单 ${Ju(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = ur();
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
			await cr(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await ir(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Ju(e.message)}</small>`;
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
			let r = await mr(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Cn(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Ju(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), ir(t).then(o);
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
function Zu(e, t, n) {
	function r(e, n, i) {
		if (typeof e == "string") return t(e, n), e;
		let a = {};
		e?.url && (t(e.url, n), a.url = e.url), i === 0 && e && "words" in e && Array.isArray(e.words) && (a.words = e.words.filter((e) => typeof e == "string"));
		let o = i === 0 ? e?.times : i === 1 ? e?.weathers : void 0;
		return o && (a[i === 0 ? "times" : "weathers"] = Object.fromEntries(Object.entries(o).map(([e, t]) => [e, r(t, `${n} / ${e}`, i + 1)]))), !a.url && !Object.keys(o ?? {}).length && t("", n), a;
	}
	return r(e, `场景 / ${n}`, 0);
}
async function Qu(e, t = Sn) {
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
	i.scenes = Object.fromEntries(Object.entries(i.scenes).map(([e, t]) => [e, Zu(t, d, e)]));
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
var $u = { class: "stgal-pack-export" }, ed = { class: "stgal-studio-row" }, td = ["disabled"], nd = ["disabled"], rd = { role: "status" }, id = { class: "metrics" }, ad = {
	key: 0,
	open: ""
}, od = { key: 1 }, sd = { key: 2 }, cd = /*#__PURE__*/ Rl(/* @__PURE__ */ Z({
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
				let i = await Qu(t);
				if (a !== s || (n.value = i.summary, r.value = "", !e || i.summary.errors.length)) return;
				r.value = "正在打包…";
				let l = await i.zip();
				if (a !== s) return;
				Or(new Blob([l], { type: "application/zip" }), `st-gal-${c.replace(/[\\/:*?"<>|]/g, "_")}.zip`), r.value = `已请求保存 ZIP（${o(l.length)}）`;
			} catch (e) {
				a === s && (r.value = e instanceof Error ? e.message : String(e));
			} finally {
				a === s && (i.value = !1);
			}
		}
		return B(() => t.card, () => s(), { immediate: !0 }), An(() => {
			a++;
		}), (t, a) => (K(), W("section", $u, [
			H("div", ed, [
				a[2] ||= H("strong", null, "图包检查", -1),
				H("button", {
					type: "button",
					disabled: i.value || !e.card,
					onClick: a[0] ||= (e) => s()
				}, "刷新检查", 8, td),
				H("button", {
					class: "primary",
					type: "button",
					disabled: i.value || !e.card || !n.value || !!n.value.errors.length,
					onClick: a[1] ||= (e) => s(!0)
				}, "导出正式 ZIP", 8, nd)
			]),
			a[6] ||= H("small", null, "导出时重读已保存图包，保留作者取景，不含个人设置、草稿、编辑源图或未引用图。", -1),
			H("div", rd, R(r.value), 1),
			n.value ? (K(), W(X, { key: 0 }, [
				H("div", id, [
					H("span", null, [a[3] ||= U("本地图片", -1), H("strong", null, R(o(n.value.storedBytes)), 1)]),
					H("span", null, [a[4] ||= U("引用文件", -1), H("strong", null, R(n.value.images) + " 张", 1)]),
					H("span", null, [a[5] ||= U("导出内容", -1), H("strong", null, R(o(n.value.bytes)), 1)])
				]),
				H("b", { class: L({ invalid: n.value.errors.length }) }, R(n.value.errors.length ? "请修复以下问题后刷新检查" : "引用检查通过，可以导出"), 3),
				n.value.errors.length ? (K(), W("details", ad, [H("summary", null, "无法导出 · " + R(n.value.errors.length) + " 处无效引用或容量问题", 1), (K(!0), W(X, null, G(n.value.errors, (e) => (K(), W("div", { key: e }, R(e), 1))), 128))])) : J("", !0),
				n.value.external.length ? (K(), W("details", od, [H("summary", null, R(n.value.external.length) + " 处外部路径只保留地址，未联网验证", 1), (K(!0), W(X, null, G(n.value.external, (e) => (K(), W("div", { key: e }, R(e), 1))), 128))])) : J("", !0),
				n.value.missing.length ? (K(), W("details", sd, [H("summary", null, R(n.value.missing.length) + " 套造型缺少工坊常用差分（不影响导出）", 1), (K(!0), W(X, null, G(n.value.missing, (e) => (K(), W("div", { key: e }, R(e), 1))), 128))])) : J("", !0)
			], 64)) : J("", !0)
		]));
	}
}), [["__scopeId", "data-v-130e867a"]]);
// src/studio/import-image.ts
async function ld(e) {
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
var ud = ["inert"], dd = { role: "status" }, fd = {
	key: 0,
	class: "tiles"
}, pd = ["src"], md = ["onUpdate:modelValue"], hd = ["onClick"], gd = { key: 1 }, _d = { key: 2 }, vd = { class: "tiles" }, yd = ["aria-pressed", "onClick"], bd = ["src"], xd = ["disabled"], Sd = ["disabled"], Cd = ["disabled"], wd = { class: "comparison" }, Td = ["src"], Ed = /*#__PURE__*/ Rl(/* @__PURE__ */ Z({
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
		let r = e, i = n, a = $r(), o = V(() => (r.outfit ? r.pack?.library.characterOutfits[r.name]?.[r.outfit]?.moods : r.pack?.library.characters[r.name]) ?? {}), s = V(() => Zr(o.value)), c = rn(r.name, r.outfit), l = I(Object.keys(o.value).find((e) => o.value[e] === s.value) ?? ""), u = V(() => o.value[l.value]), d = I(""), f = I(!1), p = I([]), m = un(), h = I(Zt(null)), g = en(r.reader?.frames[Jt(r.card, c)]), _ = qt(r.reader?.edges);
		function v(e) {
			return e && r.pack ? a.urlOf(r.pack, e).url ?? "" : "";
		}
		function y() {
			p.value.forEach((e) => URL.revokeObjectURL(e.url)), p.value = [];
		}
		An(() => {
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
				for (let { file: e, mood: n } of p.value) (await ld(e)).close(), t.push({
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
		return (t, n) => (K(), W("div", {
			class: "sheet",
			inert: f.value
		}, [
			H("header", null, [H("strong", null, R(e.name) + " · " + R(e.outfit || "原装"), 1), H("button", {
				type: "button",
				onClick: n[0] ||= (e) => b() && i("close")
			}, "返回修图")]),
			H("small", dd, R(d.value), 1),
			m.value ? (K(), W(X, { key: 0 }, [H("header", null, [
				H("b", null, R(m.value.key === F(c) ? "造型共用取景" : `单独取景 · ${l.value}`), 1),
				H("button", {
					type: "button",
					onClick: n[1] ||= (e) => m.value = void 0
				}, "取消框选"),
				H("button", {
					class: "primary",
					type: "button",
					onClick: D
				}, "保存作者取景")
			]), Ln(mu, {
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
			])], 64)) : (K(), W(X, { key: 1 }, [
				H("label", null, [n[4] ||= U("批量导入 · 文件名作为表情，可修改 ", -1), H("input", {
					type: "file",
					multiple: "",
					accept: "image/png,image/webp,image/jpeg",
					onChange: S
				}, null, 32)]),
				p.value.length ? (K(), W("div", fd, [(K(!0), W(X, null, G(p.value, (e, t) => (K(), W("div", { key: e.url }, [
					H("img", {
						src: e.url,
						alt: "待导入"
					}, null, 8, pd),
					z(H("input", {
						"onUpdate:modelValue": (t) => e.mood = t,
						"aria-label": "表情名"
					}, null, 8, md), [[
						Un,
						e.mood,
						void 0,
						{ trim: !0 }
					]]),
					H("button", {
						type: "button",
						onClick: (e) => x(t)
					}, "移除", 8, hd)
				]))), 128))])) : J("", !0),
				p.value.length ? (K(), W("header", gd, [H("button", {
					type: "button",
					onClick: y
				}, "清空候选"), H("button", {
					class: "primary",
					type: "button",
					onClick: w
				}, "确认导入 " + R(p.value.length) + " 张", 1)])) : J("", !0),
				Object.keys(o.value).length ? (K(), W("p", _d, "选择下方差分，与基准图对齐检查")) : J("", !0),
				H("div", vd, [(K(!0), W(X, null, G(o.value, (e, t) => (K(), W("button", {
					key: t,
					type: "button",
					"aria-pressed": l.value === t,
					onClick: (e) => l.value = String(t)
				}, [H("img", {
					src: v(e) || void 0,
					alt: ""
				}, null, 8, bd), U(R(t), 1)], 8, yd))), 128))]),
				u.value ? (K(), W(X, { key: 3 }, [H("header", null, [
					H("button", {
						type: "button",
						disabled: o.value.默认 === u.value,
						onClick: T
					}, "设为默认", 8, xd),
					H("button", {
						type: "button",
						disabled: !v(s.value) || !v(u.value),
						onClick: n[2] ||= (e) => E(!1)
					}, "造型框选", 8, Sd),
					H("button", {
						type: "button",
						disabled: !v(u.value),
						onClick: n[3] ||= (e) => E(!0)
					}, "此差分单独框选", 8, Cd)
				]), H("div", wd, [(K(!0), W(X, null, G([s.value, u.value], (e, t) => (K(), W("figure", { key: t }, [H("figcaption", null, R(t ? l.value : "基准图"), 1), H("img", {
					src: v(e) || void 0,
					alt: ""
				}, null, 8, Td)]))), 128))])], 64)) : J("", !0)
			], 64))
		], 8, ud));
	}
}), [["__scopeId", "data-v-99ac51e3"]]), Dd = { class: "canvas-tools" }, Od = { key: 0 }, kd = ["aria-pressed"], Ad = ["aria-pressed"], jd = { key: 0 }, Md = ["src"], Nd = /*#__PURE__*/ Rl(/* @__PURE__ */ Z({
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
		let r = e, i = n, a = I(), o = I(), s = I("grid"), c = I(""), l = I(!1), u = I(!1), d = I(1), f = I(0), p = I(0), m = I(), h = V(() => `translate(${f.value}px,${p.value}px) scale(${d.value})`), g;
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
		return t({ surface: a }), (t, n) => (K(), W("section", Dd, [e.source ? (K(), W("nav", Od, [
			H("button", {
				type: "button",
				"aria-label": "缩小",
				onClick: n[0] ||= (e) => v(.8)
			}, "−"),
			H("button", {
				type: "button",
				title: "重置视图",
				onClick: _
			}, R(Math.round(d.value * 100)) + "%", 1),
			H("button", {
				type: "button",
				"aria-label": "放大",
				onClick: n[1] ||= (e) => v(1.25)
			}, "＋"),
			H("button", {
				type: "button",
				"aria-pressed": u.value,
				onClick: n[2] ||= (e) => u.value = !u.value
			}, "平移", 8, kd),
			H("button", {
				type: "button",
				"aria-pressed": l.value,
				onClick: n[3] ||= (e) => l.value = !l.value
			}, R(l.value ? "返回成品" : "对照原图"), 9, Ad),
			z(H("select", {
				"onUpdate:modelValue": n[4] ||= (e) => s.value = e,
				"aria-label": "检查底色"
			}, [...n[7] ||= [
				H("option", { value: "grid" }, "棋盘格", -1),
				H("option", { value: "dark" }, "深底", -1),
				H("option", { value: "light" }, "浅底", -1)
			]], 512), [[Rn, s.value]])
		])) : J("", !0), H("div", {
			ref_key: "board",
			ref: o,
			tabindex: "0",
			class: L(["board", [s.value, { hand: u.value }]]),
			onWheel: n[5] ||= (t) => e.source && !(t.ctrlKey || t.metaKey) && (t.preventDefault(), v(t.deltaY < 0 ? 1.12 : 1 / 1.12, t)),
			onPointerdown: q(y, ["prevent"]),
			onPointermove: b,
			onPointerup: x,
			onPointercancel: x,
			onLostpointercapture: x,
			onPointerleave: n[6] ||= (e) => m.value = void 0
		}, [
			e.source ? J("", !0) : (K(), W("span", jd, "选择本地立绘，或读取已有差分")),
			z(H("canvas", {
				ref_key: "surface",
				ref: a,
				style: sn({ transform: h.value }),
				"aria-label": "透明遮罩"
			}, null, 4), [[Gn, e.source && !l.value]]),
			l.value ? (K(), W("img", {
				key: 1,
				src: c.value,
				style: sn({ transform: h.value }),
				draggable: "false",
				alt: "原始图片"
			}, null, 12, Md)) : J("", !0),
			m.value ? (K(), W("i", {
				key: 2,
				style: sn(m.value),
				class: L({ restore: e.restore })
			}, null, 6)) : J("", !0)
		], 34)]));
	}
}), [["__scopeId", "data-v-7984f841"]]), Pd = {
	tolerance: 40,
	feather: !0
};
function Fd(e, t, n) {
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
function Id(e, t, n, r = Pd) {
	let [i, a, o] = Fd(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Ld(e, t = Pd) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Id(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/ui/studio/LocalSprites.vue?vue&type=script&setup=true&lang.ts
var Rd = { key: 0 }, zd = ["inert"], Bd = ["aria-expanded"], Vd = { class: "fields" }, Hd = { id: "studio-people" }, Ud = ["value"], Wd = { id: "studio-looks" }, Gd = ["value"], Kd = { id: "studio-moods" }, qd = ["value"], Jd = { class: "import pick" }, Yd = ["disabled"], Xd = ["disabled"], Zd = {
	key: 0,
	class: "hint"
}, Qd = {
	key: 1,
	class: "import"
}, $d = { class: "thumbs" }, ef = ["aria-pressed", "onClick"], tf = { class: "thumbs" }, nf = ["aria-pressed", "onClick"], rf = {
	key: 2,
	class: "hint"
}, af = ["onClick"], of = ["onClick"], sf = {
	key: 3,
	class: "hint"
}, cf = {
	key: 4,
	class: "thumbs"
}, lf = [
	"aria-pressed",
	"title",
	"onClick"
], uf = ["src"], df = {
	key: 0,
	class: "preview"
}, ff = { class: "tools" }, pf = ["disabled"], mf = ["disabled"], hf = ["disabled"], gf = { class: "cutout" }, _f = {
	key: 0,
	class: "size"
}, vf = ["aria-pressed"], yf = ["aria-pressed"], bf = { class: "size" }, xf = ["disabled"], Sf = ["disabled"], Cf = { key: 0 }, wf = { role: "status" }, Tf = ["disabled"], Ef = /*#__PURE__*/ Rl(/* @__PURE__ */ Z({
	__name: "LocalSprites",
	props: {
		card: {},
		reader: {}
	},
	setup(e, { expose: t }) {
		let n = e, r = I(!1), i = I(!1), a = I(), o = un(null), s = I(n.card), c = I(""), l = I("默认"), u = $r(), d = I(""), f = V(() => `${s.value} / ${c.value || "原装"} / ${l.value}`), p = V(() => [.../* @__PURE__ */ new Set([...Object.keys(o.value?.library.characters ?? {}), ...Object.keys(o.value?.library.characterOutfits ?? {})])]), m = V(() => o.value?.library.characterOutfits[s.value]), h = V(() => c.value ? m.value?.[c.value]?.moods : o.value?.library.characters[s.value]), g = V(() => Object.hasOwn(h.value ?? {}, l.value) ? h.value[l.value] : null);
		function _(e) {
			let t = g.value;
			o.value = e, b.value && t !== g.value && (M(), me?.close(), me = void 0, b.value = void 0, O.value = "目标差分已更换，请重新读取");
		}
		let v = I(), y = V(() => v.value?.surface), b = un(), x = document.createElement("canvas"), S = document.createElement("canvas"), C = I(!1), w = I(!1), T = I(!1), E = I(!1), D = I(36), O = I("导入 PNG、WebP 或 JPEG。透明图无需抠除。"), ee = I(Pd.tolerance), k = un([]), A = un([]), j = I("");
		function M() {
			j.value && URL.revokeObjectURL(j.value), j.value = "";
		}
		let te = V(() => {
			let e = j.value, t = Zr({
				...h.value,
				[l.value]: e
			}), r = Qr(o.value?.library, s.value, c.value, l.value, e, t), i = Jt(n.card, rn(s.value, c.value));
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
		let N = un([]), ie = V(() => [
			n.card,
			s.value,
			c.value,
			l.value
		]), ae = V(() => JSON.stringify(ie.value)), oe = I(""), se, ce = Promise.resolve();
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
		t({ canLeave: ge }), An(() => {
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
		kn(() => {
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
				Id(r.data, e, t, {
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
			let r = await ld(e);
			if (he) r.close();
			else {
				M(), se = void 0, oe.value = "", me?.close(), me = r;
				for (let e of [
					x,
					S,
					y.value
				]) e.width = r.width, e.height = r.height;
				A.value = [], k.value = n?.strokes.slice() ?? [], T.value = !!n?.cutout, ee.value = n?.tolerance ?? Pd.tolerance, b.value = e, be(), i.value = !1, w.value = !t, O.value = `${r.width} × ${r.height} · ${t ? "已读取源图与遮罩" : "保留原始尺寸"}`;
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
		return (t, n) => e.card ? (K(), W("section", {
			key: 1,
			class: "studio-local",
			inert: C.value,
			onKeydown: fe,
			tabindex: "-1"
		}, [
			r.value ? (K(), Y(Ed, {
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
			])) : J("", !0),
			b.value && !r.value ? (K(), W("button", {
				key: 1,
				type: "button",
				class: "drawer",
				"aria-expanded": i.value,
				onClick: n[1] ||= (e) => i.value = !i.value
			}, R(i.value ? "返回画布" : "素材与草稿") + " · " + R(f.value), 9, Bd)) : J("", !0),
			z(H("div", { class: L(["workbench", {
				loaded: !!b.value,
				browsing: i.value
			}]) }, [
				H("div", Vd, [
					n[21] ||= H("strong", { class: "hint" }, "保存目标", -1),
					n[22] ||= H("small", { class: "hint" }, "改名另存，不切换画布", -1),
					H("label", null, [n[17] ||= U("人物", -1), z(H("input", {
						"onUpdate:modelValue": n[2] ||= (e) => s.value = e,
						list: "studio-people",
						placeholder: "角色名"
					}, null, 512), [[
						Un,
						s.value,
						void 0,
						{ trim: !0 }
					]])]),
					H("datalist", Hd, [(K(!0), W(X, null, G(p.value, (e) => (K(), W("option", {
						key: e,
						value: e
					}, null, 8, Ud))), 128))]),
					H("label", null, [n[18] ||= U("造型", -1), z(H("input", {
						"onUpdate:modelValue": n[3] ||= (e) => c.value = e,
						list: "studio-looks",
						placeholder: "留空为原装"
					}, null, 512), [[
						Un,
						c.value,
						void 0,
						{ trim: !0 }
					]])]),
					H("datalist", Wd, [(K(!0), W(X, null, G(m.value, (e, t) => (K(), W("option", {
						key: t,
						value: t
					}, null, 8, Gd))), 128))]),
					H("label", null, [n[19] ||= U("表情", -1), z(H("input", {
						"onUpdate:modelValue": n[4] ||= (e) => l.value = e,
						list: "studio-moods"
					}, null, 512), [[
						Un,
						l.value,
						void 0,
						{ trim: !0 }
					]])]),
					H("datalist", Kd, [(K(!0), W(X, null, G(h.value, (e, t) => (K(), W("option", {
						key: t,
						value: t
					}, null, 8, qd))), 128))]),
					H("label", Jd, [U(R(b.value ? "更换图片" : "＋ 导入图片"), 1), H("input", {
						type: "file",
						accept: "image/png,image/webp,image/jpeg",
						onChange: Se
					}, null, 32)]),
					H("button", {
						type: "button",
						disabled: !g.value,
						onClick: n[5] ||= (e) => Ce(l.value)
					}, "读取此差分", 8, Yd),
					H("button", {
						type: "button",
						class: "import",
						disabled: !s.value || w.value,
						onClick: n[6] ||= (e) => r.value = !0
					}, "批量导入与造型整理", 8, Xd),
					w.value ? (K(), W("small", Zd, "整理前请保存或重新打开工坊以保留草稿。")) : J("", !0),
					p.value.length ? (K(), W("details", Qd, [
						n[20] ||= H("summary", null, "人物与造型", -1),
						H("div", $d, [(K(!0), W(X, null, G(p.value, (e) => (K(), W("button", {
							key: e,
							type: "button",
							"aria-pressed": e === s.value,
							onClick: (t) => {
								s.value = e, c.value = "";
							}
						}, R(e), 9, ef))), 128))]),
						H("div", tf, [(K(!0), W(X, null, G(["", ...Object.keys(m.value ?? {})], (e) => (K(), W("button", {
							key: e,
							type: "button",
							"aria-pressed": e === c.value,
							onClick: (t) => c.value = e
						}, R(e || "原装"), 9, nf))), 128))])
					])) : J("", !0),
					N.value.length ? (K(), W("strong", rf, "本地草稿 · " + R(N.value.length), 1)) : J("", !0),
					(K(!0), W(X, null, G(N.value, (e) => (K(), W("div", {
						key: JSON.stringify(e),
						class: "draft"
					}, [
						H("small", null, R(e[1]) + " / " + R(e[2] || "原装") + " / " + R(e[3]), 1),
						H("button", {
							type: "button",
							onClick: (t) => ue(e)
						}, "恢复草稿", 8, af),
						H("button", {
							type: "button",
							onClick: (t) => ue(e, !0)
						}, "删除草稿", 8, of)
					]))), 128)),
					h.value ? (K(), W("strong", sf, "已保存的差分")) : J("", !0),
					o.value && h.value ? (K(), W("div", cf, [(K(!0), W(X, null, G(h.value, (e, t) => (K(), W("button", {
						key: t,
						type: "button",
						"aria-pressed": t === l.value,
						title: `读取 ${t}`,
						onClick: (e) => Ce(String(t))
					}, [F(mn)(e) ? (K(), W("img", {
						key: 0,
						src: F(u).urlOf(o.value, e).url || void 0,
						alt: "",
						loading: "lazy"
					}, null, 8, uf)) : J("", !0), U(" " + R(t), 1)], 8, lf))), 128))])) : J("", !0)
				]),
				j.value ? (K(), W("section", df, [Ln(zl, ln(zn(te.value)), null, 16)])) : J("", !0),
				z(Ln(Nd, {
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
				H("div", ff, [
					H("button", {
						type: "button",
						disabled: !b.value,
						onClick: re
					}, R(j.value ? "返回修图" : "演出取景预览"), 9, pf),
					H("button", {
						type: "button",
						disabled: !b.value || !s.value || !l.value,
						onClick: le
					}, "暂存到当前目标", 8, mf),
					j.value ? J("", !0) : (K(), W("fieldset", {
						key: 0,
						disabled: !b.value
					}, [
						n[24] ||= H("legend", null, "修整背景", -1),
						H("label", gf, [z(H("input", {
							"onUpdate:modelValue": n[7] ||= (e) => T.value = e,
							type: "checkbox",
							onChange: n[8] ||= (e) => {
								le(), be();
							}
						}, null, 544), [[Vn, T.value]]), n[23] ||= U(" 抠除纯色背景", -1)]),
						T.value ? (K(), W("label", _f, [U("容差 " + R(ee.value), 1), z(H("input", {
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
						]])])) : J("", !0),
						H("button", {
							type: "button",
							"aria-pressed": !E.value,
							onClick: n[11] ||= (e) => E.value = !1
						}, "擦除", 8, vf),
						H("button", {
							type: "button",
							"aria-pressed": E.value,
							onClick: n[12] ||= (e) => E.value = !0,
							"aria-label": "恢复笔刷区域"
						}, "恢复", 8, yf),
						H("label", bf, [U("笔径 " + R(D.value) + " px", 1), z(H("input", {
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
						H("button", {
							type: "button",
							disabled: !k.value.length,
							onClick: n[14] ||= (e) => de(!1)
						}, "撤销一笔", 8, xf),
						H("button", {
							type: "button",
							disabled: !A.value.length,
							onClick: n[15] ||= (e) => de(!0)
						}, "重做一笔", 8, Sf),
						H("button", {
							type: "button",
							onClick: n[16] ||= (e) => {
								A.value = [], k.value = [], T.value = !1, le(), be();
							}
						}, "还原源图")
					], 8, hf))
				])
			], 2), [[Gn, !r.value]]),
			z(H("footer", null, [H("div", null, [oe.value || b.value ? (K(), W("small", Cf, R(oe.value || d.value), 1)) : J("", !0), H("span", wf, R(w.value ? "未写入图包 · " : "") + R(O.value), 1)]), H("button", {
				class: "primary",
				type: "button",
				disabled: !b.value || !s.value || !l.value,
				onClick: Oe
			}, "保存到图包", 8, Tf)], 512), [[Gn, !r.value]])
		], 40, zd)) : (K(), W("p", Rd, "请先打开角色聊天，指定图包归属。"));
	}
}), [["__scopeId", "data-v-bdc504a9"]]);
// src/studio/runner.ts
function Df(e) {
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
async function Of(e, t, n, r, i, a, o) {
	let s = de(t, n), c = await sr(e, {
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
		blob: i ? await Ld(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var kf = ["onKeydown"], Af = { class: "stgal-studio-head" }, jf = ["title"], Mf = { "aria-label": "立绘来源" }, Nf = [
	"aria-pressed",
	"disabled",
	"onClick"
], Pf = { class: "generator" }, Ff = { class: "stgal-studio-form" }, If = ["inert"], Lf = { class: "stgal-studio-row" }, Rf = ["value"], zf = ["value"], Bf = { class: "stgal-studio-row" }, Vf = { class: "stgal-studio-row" }, Hf = { class: "stgal-studio-row stgal-studio-row-top" }, Uf = { class: "stgal-studio-row" }, Wf = { class: "stgal-studio-row" }, Gf = ["disabled"], Kf = { class: "stgal-studio-row" }, qf = ["disabled"], Jf = { class: "stgal-studio-moods" }, Yf = ["value"], Xf = {
	key: 0,
	class: "base-options"
}, Zf = [
	"aria-pressed",
	"disabled",
	"onClick"
], Qf = ["src"], $f = { class: "stgal-studio-actions" }, ep = ["disabled"], tp = ["disabled"], np = ["disabled"], rp = ["disabled"], ip = { key: 1 }, ap = { "data-stgal-studio-mode": "" }, op = {
	key: 2,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, sp = { class: "results" }, cp = { class: "review" }, lp = ["aria-pressed", "onClick"], up = { class: "stgal-studio-grid" }, dp = { key: 0 }, fp = ["data-stgal-studio-cell", "data-stgal-studio-state"], pp = { class: "stgal-studio-thumb" }, mp = ["src", "alt"], hp = { key: 1 }, gp = {
	key: 2,
	class: "stgal-studio-error"
}, _p = { key: 3 }, vp = { class: "stgal-studio-cell-bar" }, yp = { key: 0 }, bp = ["onUpdate:modelValue"], xp = ["disabled", "onClick"], Sp = ["disabled", "onClick"], Cp = "平和", wp = /*#__PURE__*/ Rl(/* @__PURE__ */ Z({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Yr(n.host)[0] ?? "", o = {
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
		}, x = I("all"), S = I([]), C = I(""), w = V(() => a(f)), T = V(() => !!w.value && !!C.value && C.value === m.get(Cp)?.url && !!re(w.value)), E = V(() => [...m].filter(([e, t]) => T.value && p.value.includes(e) && t.state === "done" && t.keep && t.blob)), D = V(() => !h.value && !!f.name.trim() && !!f.appearance.trim()), O = V(() => p.value.filter((e) => {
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
			for (let [e, t] of m) e !== Cp && t.url && URL.revokeObjectURL(t.url);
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
			let e = await fr(n.settings);
			_.value = e ? e.img2img : null, v.value = e?.label ?? "";
		}
		let ne = V(() => _.value === null ? "没有可用的出图通道" : _.value ? `图生图差分（${v.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${v.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function re(e) {
			let t = m.get(Cp);
			return t?.state === "done" && t.raw && t.key === Df(e) ? t.raw : null;
		}
		function N(e) {
			if (w.value && e.key === Df(w.value) && !h.value && (![...m].some(([e, t]) => e !== Cp && t.blob) || confirm("更换基准会清除尚未写入的旧差分，继续？"))) {
				for (let [e, t] of m) e !== Cp && t.url && URL.revokeObjectURL(t.url);
				m.clear(), m.set(Cp, { ...e }), C.value = e.url, g.value = `已确认基准 · 种子 ${e.seed}`;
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
				} : null, c = e !== Cp && _.value ? re(o) : null;
				if (e !== Cp && _.value && !c) throw Error("请先画底图（平和）");
				let u = c ? {
					blob: c,
					strength: l.strength
				} : void 0, d = e === Cp ? o : {
					...o,
					seed: b(Cp).seed
				}, p = await Of(n.settings, d, e, t, s, y?.signal, u);
				if (y?.signal.aborted) throw Error("已停止");
				e !== Cp && r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(p.blob),
					blob: p.blob,
					raw: p.raw,
					key: Df(o),
					seed: p.seed,
					tolerance: s?.tolerance,
					attempt: t
				}), e === Cp && (S.value.push({ ...r }), Object.assign(r, i));
			} catch (e) {
				i.blob ? Object.assign(r, i) : r.state = "error", g.value = r.error = e?.message ?? String(e);
			}
		}
		async function ae(e, t) {
			if (D.value && e.length) {
				ee(), h.value = !0, g.value = "", y = new AbortController();
				try {
					await te();
					for (let n of e) if (y.signal.aborted || (await ie(n, t(n)), n === Cp && _.value && b(n).state !== "done")) break;
				} catch (e) {
					g.value = String(e);
				} finally {
					h.value = !1, y = null;
				}
			}
		}
		let oe = () => ae([Cp], () => S.value.filter((e) => w.value && e.key === Df(w.value)).length);
		function se() {
			if (!T.value) return;
			let e = p.value.filter((e) => e !== Cp && b(e).state !== "done");
			if (!e.length) g.value = "没有待生成差分，可单独重画";
			else if (confirm(`将请求生成 ${e.length} 张差分，可能消耗额度。继续？`)) return ae(e, () => 0);
		}
		function ce(e) {
			if (e === Cp) return oe();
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
		}), An(() => {
			y?.abort(), k();
		}), (t, n) => (K(), W("div", {
			class: "stgal-studio",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "立绘工坊",
			"data-stgal-studio": "",
			onKeydown: Bn(q(me, ["stop"]), ["esc"])
		}, [
			H("header", Af, [
				n[16] ||= H("b", null, "立绘工坊", -1),
				H("span", {
					class: "stgal-studio-card",
					title: F(i)
				}, R(F(i) || "未打开角色聊天"), 9, jf),
				H("nav", Mf, [(K(), W(X, null, G(o, (e, t) => H("button", {
					key: t,
					type: "button",
					"aria-pressed": s.value === t,
					disabled: h.value,
					onClick: (e) => pe(t)
				}, R(e), 9, Nf)), 64))]),
				H("button", {
					type: "button",
					class: "stgal-studio-close",
					"aria-label": "关闭工坊",
					title: "关闭工坊",
					onClick: me
				}, "✕")
			]),
			s.value === "export" ? (K(), Y(cd, {
				key: 0,
				card: F(i)
			}, null, 8, ["card"])) : J("", !0),
			s.value === "local" ? (K(), Y(Ef, {
				key: 1,
				ref_key: "workspace",
				ref: c,
				card: F(i),
				reader: e.settings.reader
			}, null, 8, ["card", "reader"])) : J("", !0),
			z(H("div", Pf, [H("section", Ff, [
				n[31] ||= H("strong", null, "角色与服装", -1),
				H("div", {
					inert: h.value,
					class: "dna-fields"
				}, [
					H("div", Lf, [n[18] ||= H("label", null, "已存角色", -1), H("select", {
						value: d.value,
						"data-stgal-studio-field": "pick",
						onChange: n[0] ||= (e) => j(e.target.value)
					}, [n[17] ||= H("option", { value: "" }, "（新角色）", -1), (K(!0), W(X, null, G(F(l).dna, (e) => (K(), W("option", {
						key: u(e),
						value: u(e)
					}, R(e.name) + " · " + R(e.outfit || "原装"), 9, zf))), 128))], 40, Rf)]),
					H("div", Bf, [n[19] ||= H("label", null, "角色名", -1), z(H("input", {
						"onUpdate:modelValue": n[1] ||= (e) => f.name = e,
						type: "text",
						placeholder: "与 [igs-char:名|…] 中一致",
						"data-stgal-studio-field": "name"
					}, null, 512), [[Un, f.name]])]),
					H("div", Vf, [
						n[20] ||= H("label", null, "造型名", -1),
						z(H("input", {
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
						n[21] ||= H("label", null, "服装标签", -1),
						z(H("input", {
							"onUpdate:modelValue": n[3] ||= (e) => f.clothing = e,
							type: "text",
							placeholder: "school uniform, blue skirt",
							"data-stgal-studio-field": "clothing"
						}, null, 512), [[Un, f.clothing]])
					]),
					H("div", Hf, [n[22] ||= H("label", null, "外观标签", -1), z(H("textarea", {
						"onUpdate:modelValue": n[4] ||= (e) => f.appearance = e,
						rows: "3",
						placeholder: "1girl, silver hair, long hair, blue eyes, …",
						"data-stgal-studio-field": "appearance"
					}, null, 512), [[Un, f.appearance]])]),
					H("details", null, [
						n[30] ||= H("summary", null, "尺寸、种子与抠图参数", -1),
						H("div", Uf, [n[23] ||= H("label", null, "负面词", -1), z(H("input", {
							"onUpdate:modelValue": n[5] ||= (e) => f.negativePrompt = e,
							type: "text",
							"data-stgal-studio-field": "negative"
						}, null, 512), [[Un, f.negativePrompt]])]),
						H("div", Wf, [
							n[24] ||= H("label", null, "尺寸", -1),
							z(H("input", {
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
							n[25] ||= H("span", null, "×", -1),
							z(H("input", {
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
							n[26] ||= H("label", null, "种子", -1),
							z(H("input", {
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
							H("button", {
								type: "button",
								title: "换一个种子",
								disabled: h.value,
								onClick: M
							}, "🎲", 8, Gf)
						]),
						H("div", Kf, [
							H("label", null, [z(H("input", {
								"onUpdate:modelValue": n[9] ||= (e) => F(l).cutout = e,
								type: "checkbox",
								onChange: n[10] ||= (t) => F(P)(e.host)
							}, null, 544), [[Vn, F(l).cutout]]), n[27] ||= U(" 抠除纯色背景", -1)]),
							n[28] ||= H("label", null, "容差", -1),
							z(H("input", {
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
							n[29] ||= H("label", null, "差分强度", -1),
							z(H("input", {
								"onUpdate:modelValue": n[13] ||= (e) => F(l).strength = e,
								type: "number",
								min: "0.1",
								max: "0.9",
								step: "0.05",
								title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
								disabled: _.value === !1,
								"data-stgal-studio-field": "strength",
								onChange: n[14] ||= (t) => F(P)(e.host)
							}, null, 40, qf), [[
								Un,
								F(l).strength,
								void 0,
								{ number: !0 }
							]])
						])
					]),
					H("details", null, [H("summary", null, "选择表情 · 已选 " + R(p.value.length) + " 项", 1), H("div", Jf, [(K(!0), W(X, null, G(F(A), (e) => (K(), W("label", { key: e }, [z(H("input", {
						"onUpdate:modelValue": n[15] ||= (e) => p.value = e,
						type: "checkbox",
						value: e
					}, null, 8, Yf), [[Vn, p.value]]), U(" " + R(e), 1)]))), 128))])])
				], 8, If),
				S.value.length ? (K(), W("div", Xf, [(K(!0), W(X, null, G(S.value, (e) => (K(), W("button", {
					key: e.url,
					type: "button",
					"aria-pressed": T.value && C.value === e.url,
					disabled: h.value || !w.value || e.key !== F(Df)(w.value) || T.value && C.value === e.url,
					onClick: (t) => N(e)
				}, [H("img", {
					src: e.url,
					alt: "基准候选"
				}, null, 8, Qf), U(R(T.value && C.value === e.url ? "已选" : "确认基准") + " · " + R(e.seed), 1)], 8, Zf))), 128))])) : J("", !0),
				H("div", $f, [
					H("button", {
						type: "button",
						disabled: h.value || !w.value,
						onClick: ee
					}, "保存造型", 8, ep),
					H("button", {
						type: "button",
						disabled: !D.value,
						"data-stgal-studio-action": "base",
						onClick: oe
					}, "试画底图（平和）", 8, tp),
					H("button", {
						type: "button",
						disabled: !D.value || !T.value,
						"data-stgal-studio-action": "all",
						onClick: se
					}, "批量生成所选表情", 8, np),
					h.value ? (K(), W("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: de
					}, "停止")) : J("", !0),
					H("button", {
						type: "button",
						disabled: h.value || !F(i) || !E.value.length,
						class: "primary",
						"data-stgal-studio-action": "commit",
						onClick: fe
					}, " 写入图包（" + R(E.value.length) + "） ", 9, rp)
				]),
				T.value ? J("", !0) : (K(), W("small", ip, "先试画一张或多张底图，再点击候选确认基准。每次试画均会调用出图通道。")),
				H("small", ap, R(ne.value), 1),
				g.value ? (K(), W("div", op, R(g.value), 1)) : J("", !0)
			]), H("section", sp, [H("div", cp, [n[32] ||= H("strong", null, "差分审阅", -1), (K(), W(X, null, G({
				all: "全部",
				done: "已生成",
				kept: "保留"
			}, (e, t) => H("button", {
				key: t,
				type: "button",
				"aria-pressed": x.value === t,
				onClick: (e) => x.value = t
			}, R(e), 9, lp)), 64))]), H("div", up, [O.value.length ? J("", !0) : (K(), W("small", dp, "暂无匹配的差分")), (K(!0), W(X, null, G(O.value, (e) => (K(), W("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": b(e).state
			}, [H("div", pp, [b(e).url ? (K(), W("img", {
				key: 0,
				src: b(e).url,
				alt: e
			}, null, 8, mp)) : b(e).state === "running" ? (K(), W("span", hp, "出图中…")) : b(e).state === "error" ? (K(), W("span", gp, R(b(e).error), 1)) : (K(), W("span", _p, "未生成"))]), H("div", vp, [
				H("b", null, R(e), 1),
				b(e).state === "done" ? (K(), W("label", yp, [z(H("input", {
					"onUpdate:modelValue": (t) => b(e).keep = t,
					type: "checkbox"
				}, null, 8, bp), [[Vn, b(e).keep]]), n[33] ||= U(" 保留", -1)])) : J("", !0),
				T.value && b(e).blob ? (K(), W("button", {
					key: 1,
					type: "button",
					disabled: h.value || !F(i),
					onClick: (t) => ue(e)
				}, "转草稿修边", 8, xp)) : J("", !0),
				H("button", {
					type: "button",
					disabled: !D.value || e !== Cp && !T.value,
					title: "换种子重画这一张",
					onClick: (t) => ce(e)
				}, "重画", 8, Sp)
			])], 8, fp))), 128))])])], 512), [[Gn, s.value === "generate"]])
		], 40, kf));
	}
}), [["__scopeId", "data-v-3e253b1f"]]), Tp = "data-stgal-select-native", Ep = "(max-width: 640px)", Dp = 0, Op = /* @__PURE__ */ new WeakMap(), kp = /* @__PURE__ */ new WeakSet();
function Ap(e, t, n, r) {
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
var jp = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function Mp(e) {
	if (Op.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${jp}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, Ip?.entry.select === e && Ip.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	Op.set(e, o), e.setAttribute(Tp, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), Ap(e, HTMLSelectElement.prototype, "value", a), Ap(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) kp.has(t) || (kp.add(t), Ap(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => Ip?.entry === o ? Bp() : Rp(o)), n.addEventListener("keydown", (e) => Wp(e, o)), a();
}
function Np(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function Pp(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function Fp(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!Pp(e)) {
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
var Ip = null;
function Lp(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function Rp(e) {
	Bp();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(Ep).matches, i = `stgal-select-${++Dp}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(Fp(n))) a.style.setProperty(e, t);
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
	Ip = l, l.render();
	let u = Np(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), zp(a, n, r), Hp(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && Vp(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && Bp();
	}, f = (e) => {
		a.contains(e.target) || Bp();
	}, p = () => Bp();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => Bp()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function zp(e, t, n) {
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
function Bp() {
	let e = Ip;
	Ip = null, e?.cleanup();
}
function Vp(e, t) {
	let { select: n, button: r } = e;
	Bp(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function Hp(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Up(e, t) {
	e.active = t, e.render(), Hp(e.list);
}
function Wp(e, t) {
	if (e.key === "Tab") {
		Bp();
		return;
	}
	let n = Ip?.entry === t ? Ip : null, r = Lp(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), Rp(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Up(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Up(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Up(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Up(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), Vp(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), Bp();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Up(n, o);
	}
}
var Gp = /* @__PURE__ */ new WeakSet();
function Kp(e) {
	if (Gp.has(e)) return;
	Gp.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	Ap(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function qp(e) {
	e instanceof HTMLSelectElement ? Mp(e) : e instanceof HTMLInputElement && e.type === "range" && Kp(e), e.querySelectorAll?.("select").forEach((e) => Mp(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => Kp(e));
}
function Jp(e) {
	qp(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && qp(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || Op.get(e)?.button.remove();
		});
		Ip && !Ip.entry.select.isConnected && Bp();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), Ip && e.contains(Ip.entry.button) && Bp();
	};
}
// src/ui/studio-root.ts
var Yp = "stgal-studio-root", Xp = null, Zp = null;
function Qp(e, t) {
	if (Xp) return;
	let n = document.createElement("div");
	n.id = Yp, n.className = "stgal-studio-overlay", br().appendChild(n), Xp = Wn(wp, {
		host: e,
		settings: t,
		onClose: $p
	}), Xp.mount(n), Zp = Jp(n);
}
function $p() {
	Zp?.(), Zp = null, Xp?.unmount(), Xp = null, document.getElementById(Yp)?.remove();
}
// src/ui/settings/sections.ts
function em(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function tm(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function nm(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function rm(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${em(t)}</option>`).join("")}</select>`;
}
var im = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function am(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${rm("data-stgal", "layout", im, e)}
        </div>
    `;
}
function om(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function sm(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = Lt.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${rm("data-stgal-reader", "window", x, t.window)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoHome" ${t.autoHome ? "checked" : ""}><span>首次从开场进入时显示游戏主页</span></label>
        <label class="stgal-settings-row">
            <span>游戏主页风格</span>
            ${rm("data-stgal-reader", "homeStyle", Object.entries(Ot), t.homeStyle)}
        </label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <details><summary>纵向阅读 · 翻页、头像与底纱</summary>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${rm("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${rm("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${rm("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${rm("data-stgal-reader", "avatarStyle", lm("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${rm("data-stgal-reader", "edge", lm("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${rm("data-stgal-reader", "userSide", lm("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${rm("data-stgal-reader", "moodSize", lm("moodSize"), t.moodSize)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向情绪符号</span>
            ${rm("data-stgal-reader", "emotion", lm("emotion"), t.emotion)}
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
var cm = {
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
function lm(e) {
	let t = cm[e];
	return Be[e].map((e) => [e, t[e]]);
}
var um = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function dm(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : um.has(r) ? Number(e.value) : e.value;
			n.reader = St({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, P(t), Ya.value++;
		});
	});
}
var fm = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, pm = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, mm = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function hm(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? em(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function gm(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${rm("data-stgal-tb", "plate", qe.map((e) => [e, fm[e]]), t.plate)}
        </div>
        ${hm("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${rm("data-stgal-tb", "split", kt.map((e) => [e, pm[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${hm("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${rm("data-stgal-tb", "dialogBarAlign", le.map((e) => [e, mm[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function _m(e, t, n) {
	let r = (e) => {
		n.toolbar = ht({
			...n.toolbar,
			...e
		}), P(t), Ka.value++, i();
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
			i.innerHTML = gm(n);
		}
	});
}
function vm(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function ym(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), P(t), li(t, n);
	});
}
function bm() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊支持本地导入、修整透明背景和生成差分。</small>\n        <hr>\n        <b>默认背景</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"default-bg\"></button>\n        </div>\n        <small data-stgal=\"default-bg-hint\"></small>\n    ";
}
function xm(e, t) {
	e.querySelector("[data-stgal=\"default-bg\"]").textContent = t ? "移除默认背景" : "加入默认背景", e.querySelector("[data-stgal=\"default-bg-hint\"]").textContent = t ? `已加入内置的 ${Ur.length} 个场景（现代 ${Ur.filter((e) => !e.ancient).length}、古风 ${Ur.filter((e) => e.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。` : "内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。";
}
async function Sm(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = fn(t);
	return await wn(n), n.characterName;
}
function Cm(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await _n();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${em(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${tm(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${em(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${em(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Qp(t, n)), xm(e, n.defaultBackgrounds), r("default-bg").addEventListener("click", () => {
		n.defaultBackgrounds = !n.defaultBackgrounds, P(t), qa.value++, xm(e, n.defaultBackgrounds), li(t, n), nm("success", n.defaultBackgrounds ? "已加入默认背景。" : "已移除默认背景。");
	});
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				nm("success", `已导入角色卡「${await Sm(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				nm("error", `导入失败：${e.message}`);
			}
			await a(), li(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await xn(i), await a(), li(t, n));
	}), a();
	let s = () => {
		a(), li(t, n);
	};
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function wm() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Tm(e, t, n) {
	Object.assign(t, St(n)), P(e), we(t.theme), Nr(t), qa.value++, li(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function Em(e, t, n, r) {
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
			Tm(t, n, i.settings), nm("success", "设置已导入。"), r();
		} catch (e) {
			nm("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var Dm = ["data-tab"], Om = { class: "stgal-ix-bar" }, km = { class: "stgal-ix-title" }, Am = { class: "stgal-set-location" }, jm = { class: "stgal-set-policy" }, Mm = { class: "stgal-set-main" }, Nm = ["aria-orientation"], Pm = {
	class: "stgal-set-category",
	"aria-hidden": "true"
}, Fm = [
	"data-stgal-set-tab",
	"tabindex",
	"aria-selected",
	"onClick"
], Im = ["data-stgal-set-body"], Lm = 640, Rm = /* @__PURE__ */ Z({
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
		], a = I(null), o = I(null), s = I(typeof window < "u" && window.innerWidth <= Lm), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="reader"><b>阅读方式</b>${am(c.chosenLayout.value)}${sm(s)}</div>
                <div data-stgal="theme">${Ls(s)}</div>`, zs(u(t, "theme"), r, s), om(t, (e) => c.setLayout(e)), dm(u(t, "reader"), r, s);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${ju()}</div><hr><div data-stgal="choices">${Pu(s)}</div>`, Mu(u(t, "playback")), Iu(u(t, "choices"), r, s);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${Gu(s)}</div>`, qu(u(t, "stage"), r, s);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${gm(s)}</div>`, _m(u(t, "toolbar"), r, s);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${Yu(s)}</div>`, Xu(u(t, "draw"), r, s);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${bm()}</div>`, l = Cm(u(t, "assets"), r, s);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), Gt();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${vm(s)}</div><hr><div data-stgal="data">${wm()}</div>`, ym(t, r, s), Em(t, r, s, () => {
					Ka.value++, d("data");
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
			let t = Ga.findIndex(([e]) => e === Q.value.tab), n = Ga.length, r = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (t + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1) + n) % n;
			p(Ga[r][0]), a.value?.querySelectorAll(".stgal-set-tab")[r]?.focus();
		}
		function p(e) {
			Q.value = {
				...Q.value,
				tab: e
			};
		}
		let m = I(Q.value.tab === "framing");
		return B(() => Q.value.tab, (e) => {
			e === "framing" && (m.value = !0), In(() => d(e));
		}), kn(() => {
			if (Qo("open"), d(Q.value.tab), In(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= Lm);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), An(() => {
			Qo("close"), l?.(), c?.disconnect();
		}), (e, t) => (K(), W("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= q((e) => r("close"), ["self"]), t[2] ||= q(() => {}, ["stop"])]
		}, [H("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: L(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": F(Q).tab
		}, [H("header", Om, [
			H("b", km, [t[3] ||= U("设置 ", -1), H("span", Am, "/　" + R(F(Ga).find(([e]) => e === F(Q).tab)?.[1]), 1)]),
			H("small", jm, R(F(Q).tab === "framing" ? "手动保存" : [
				"look",
				"play",
				"stage",
				"toolbar"
			].includes(F(Q).tab) ? "调整即生效" : ""), 1),
			H("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭设置",
				"data-stgal-settings-close": "",
				onClick: t[0] ||= (e) => r("close")
			}, "×")
		]), H("div", Mm, [
			H("nav", {
				class: "stgal-set-tabs",
				role: "tablist",
				"aria-label": "设置分区",
				"aria-orientation": s.value ? "horizontal" : "vertical",
				onKeydown: f
			}, [(K(!0), W(X, null, G(F(Wa), (e) => (K(), W(X, { key: e.label }, [H("span", Pm, R(e.label), 1), (K(!0), W(X, null, G(e.tabs, ([e, t]) => (K(), W("button", {
				key: e,
				type: "button",
				role: "tab",
				class: "stgal-set-tab",
				"data-stgal-set-tab": e,
				tabindex: F(Q).tab === e ? 0 : -1,
				"aria-selected": F(Q).tab === e,
				onClick: (t) => p(e)
			}, R(t), 9, Fm))), 128))], 64))), 128))], 40, Nm),
			m.value ? z((K(), Y(ku, Jn({
				key: 0,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": "framing"
			}, n), null, 16)), [[Gn, F(Q).tab === "framing"]]) : J("", !0),
			F(Q).tab === "framing" ? J("", !0) : (K(), W("div", {
				key: 1,
				ref_key: "bodyEl",
				ref: o,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": F(Q).tab
			}, null, 8, Im))
		])], 10, Dm)]));
	}
}), zm = /*#__PURE__*/ Rl(/* @__PURE__ */ Z({
	__name: "OrbitField",
	props: { tint: {} },
	setup(e) {
		let t = e, n = I(), r;
		return kn(() => {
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
		}), Pn(() => r?.()), (e, t) => (K(), W("canvas", {
			ref_key: "field",
			ref: n,
			"aria-hidden": "true"
		}, null, 512));
	}
}), [["__scopeId", "data-v-027a7cae"]]), Bm = ["data-home"], Vm = {
	class: "stgal-home-art",
	"aria-hidden": "true"
}, Hm = ["src"], Um = { class: "stgal-home-print" }, Wm = ["src"], Gm = {
	key: 1,
	viewBox: "0 0 200 200",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "0.6"
}, Km = ["transform"], qm = { class: "stgal-home-page" }, Jm = { key: 0 }, Ym = {
	key: 1,
	class: "folio",
	"aria-hidden": "true"
}, Xm = { class: "ticket" }, Zm = ["title"], Qm = ["title"], $m = { "aria-label": "故事菜单" }, eh = { key: 0 }, th = /*#__PURE__*/ Rl(/* @__PURE__ */ Z({
	__name: "GameHome",
	props: {
		variant: {},
		store: {},
		title: {},
		cover: {}
	},
	setup(e) {
		let t = I(!1), n = I();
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
			let a = Array(24).fill(0), o = 0, s = 0, c = 0, l = 0;
			for (let e = 0; e < i.length; e += 4) {
				let t = i[e], n = i[e + 1], r = i[e + 2], u = Math.max(t, n, r) - Math.min(t, n, r);
				if (i[e + 3] < 160 || (o += t, s += n, c += r, l++, u < 25)) continue;
				let d = Math.atan2(Math.sqrt(3) * (n - r), 2 * t - n - r), f = (Math.round(d * 12 / Math.PI) + 24) % 24;
				a[f] = a[f] + u;
			}
			let u = Math.max(...a);
			l && (n.value = {
				ambient: `rgb(${o / l} ${s / l} ${c / l})`,
				accent: u >= 1024 ? `hsl(${a.indexOf(u) * 15} 48% 48%)` : void 0
			});
		}
		return (i, a) => (K(), W("section", {
			class: "stgal-home",
			"data-home": e.variant,
			style: sn({
				"--cover": n.value?.accent,
				"--ambient": n.value?.ambient
			}),
			"aria-label": "游戏主页",
			onClick: a[5] ||= q(() => {}, ["stop"]),
			onWheel: a[6] ||= q(() => {}, ["stop"])
		}, [
			e.variant === "orbit" ? (K(), Y(zm, {
				key: 0,
				tint: n.value?.accent
			}, null, 8, ["tint"])) : J("", !0),
			H("div", Vm, [e.cover && !t.value ? (K(), W(X, { key: 0 }, [e.variant === "european" ? (K(), W("img", {
				key: 0,
				class: "stgal-home-wash",
				src: e.cover,
				alt: ""
			}, null, 8, Hm)) : J("", !0), H("div", Um, [H("img", {
				src: e.cover,
				alt: "",
				onLoad: r,
				onError: a[0] ||= (e) => {
					t.value = !0, n.value = void 0;
				}
			}, null, 40, Wm)])], 64)) : (K(), W("svg", Gm, [
				a[7] ||= H("circle", {
					cx: "100",
					cy: "100",
					r: "88"
				}, null, -1),
				a[8] ||= H("circle", {
					cx: "100",
					cy: "100",
					r: "82"
				}, null, -1),
				(K(), W(X, null, G(12, (e) => H("ellipse", {
					key: e,
					cx: "100",
					cy: "100",
					rx: "31",
					ry: "77",
					transform: `rotate(${15 * e} 100 100)`
				}, null, 8, Km)), 64)),
				a[9] ||= H("path", {
					d: "M100 5 Q105 95 170 100 Q105 105 100 195 Q95 105 30 100 Q95 95 100 5Z",
					fill: "currentColor"
				}, null, -1)
			]))]),
			H("div", qm, [
				e.variant === "european" ? (K(), W("small", Jm, "✦　 ST-GaL　 /　 VISUAL NOVEL")) : J("", !0),
				e.variant.startsWith("magazine") ? (K(), W("div", Ym, [...a[10] ||= [H("strong", null, [U("G"), H("em", null, "ST · GaL")], -1), H("div", null, [
					U("VISUAL NOVEL"),
					H("br"),
					U("COLLECTION　/　01"),
					H("br"),
					H("b", null, "創 刊 号")
				], -1)]])) : J("", !0),
				e.variant === "tactical" ? (K(), W(X, { key: 2 }, [a[13] ||= H("svg", {
					class: "flight",
					"aria-hidden": "true",
					viewBox: "0 0 1000 400",
					preserveAspectRatio: "none",
					fill: "none",
					stroke: "currentColor"
				}, [H("path", { d: "M0 24 C440 -60 650 420 1000 335" }), H("circle", {
					cx: "811",
					cy: "321",
					r: "5",
					fill: "currentColor"
				})], -1), H("div", Xm, [
					a[11] ||= H("svg", {
						class: "signature",
						"aria-hidden": "true",
						viewBox: "0 0 438 84",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "3.6",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, [H("path", {
						pathLength: "1",
						d: "M80 23C112 -9 14 10 25 28C32 39 91 36 67 54C42 73 -22 59 29 46L95 33M105 8Q58 88 111 41M73 32L132 24M131 34C126 20 99 52 115 55C129 58 140 24 126 34Q127 48 151 36L142 54Q163 21 169 32Q163 45 180 34Q158 75 204 32C184 88 156 87 170 69L235 35M235 45C286 13 289 -7 269 9Q255 20 238 58Q263 45 298 60M307 29Q282 75 325 31L316 54Q353 10 339 41Q330 65 362 36C378 13 389 34 359 40Q350 68 429 24M313 16L315 13M238 70Q298 55 405 62"
					})], -1),
					a[12] ||= H("div", {
						class: "imprint",
						"aria-hidden": "true"
					}, "ST—GaL　 /　 STORY FILE　＋　01", -1),
					H("h1", {
						title: e.title,
						class: L({ long: e.title.length > 9 })
					}, [/^[\u3400-\u9fff]{2,9}$/.test(e.title) ? (K(!0), W(X, { key: 0 }, G(e.title, (e, t) => (K(), W("span", { key: t }, R(e), 1))), 128)) : (K(), W(X, { key: 1 }, [U(R(e.title), 1)], 64))], 10, Zm)
				])], 64)) : (K(), W("h1", {
					key: 3,
					title: e.title,
					class: L({ long: e.title.length > 12 })
				}, R(e.title), 11, Qm)),
				H("nav", $m, [
					H("button", {
						type: "button",
						onClick: a[1] ||= (t) => e.store.indexJump("first")
					}, [...a[14] ||= [U("开始游戏", -1), H("i", { "aria-hidden": "true" }, "START", -1)]]),
					e.store.home.value === "menu" ? (K(), W("button", {
						key: 0,
						type: "button",
						onClick: a[2] ||= (t) => e.store.continueReading()
					}, [
						a[15] ||= U(" 继续阅读", -1),
						a[16] ||= H("i", { "aria-hidden": "true" }, "RESUME", -1),
						a[17] ||= U(),
						e.store.position.value ? (K(), W("small", eh, "第 " + R(e.store.resumeOffer.value?.floor ?? e.store.position.value.floor) + " 楼", 1)) : J("", !0)
					])) : J("", !0),
					H("button", {
						type: "button",
						onClick: a[3] ||= (t) => e.store.openIndex("saves")
					}, [...a[18] ||= [U("读取存档", -1), H("i", { "aria-hidden": "true" }, "LOAD", -1)]]),
					H("button", {
						type: "button",
						onClick: a[4] ||= (e) => F(Xa)()
					}, [...a[19] ||= [U("游戏设置", -1), H("i", { "aria-hidden": "true" }, "CONFIG", -1)]])
				])
			])
		], 44, Bm));
	}
}), [["__scopeId", "data-v-7da31b1e"]]), nh = { class: "stgal-resume-label" }, rh = 8e3, ih = /* @__PURE__ */ Z({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = V(() => t.store.resumeOffer.value), r = I(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = V(() => t.store.indexTab.value ? null : n.value);
		return B(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), rh), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), An(a), (t, n) => (K(), Y(Kn, { name: "stgal-resume" }, {
			default: jn(() => [s.value ? (K(), W("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= q(() => {}, ["stop"])
			}, [
				H("span", nh, [
					n[3] ||= U("上次读到", -1),
					H("b", null, "第 " + R(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (K(), W(X, { key: 0 }, [U(" · 第 " + R(s.value.page + 1) + " 页", 1)], 64)) : J("", !0)
				]),
				H("button", {
					type: "button",
					class: "stgal-resume-btn stgal-resume-go",
					"data-stgal-resume": "continue",
					onClick: n[0] ||= (t) => e.store.acceptResume()
				}, "继续"),
				H("button", {
					type: "button",
					class: "stgal-resume-btn",
					"data-stgal-resume": "latest",
					onClick: n[1] ||= (t) => e.store.jumpToEnd()
				}, "从最新开始")
			], 512)) : J("", !0)]),
			_: 1
		}));
	}
}), ah = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, oh = /* @__PURE__ */ Z({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = I(""), i = null;
		return B(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), An(() => {
			i && clearTimeout(i);
		}), (e, t) => (K(), Y(Kn, { name: "stgal-notice" }, {
			default: jn(() => [r.value ? (K(), W("div", ah, R(r.value), 1)) : J("", !0)]),
			_: 1
		}));
	}
}), sh = ["data-stage"], ch = { class: "stgal-rewind-text" }, lh = { class: "stgal-rewind-actions" }, uh = ["disabled"], dh = ["disabled"], fh = /* @__PURE__ */ Z({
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
		return (t, n) => (K(), W("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [H("p", ch, R(i.value === "confirm" ? F(Ki) : i.value === "swipe" ? F(qi) : a.value), 1), H("div", lh, [i.value === "failed" ? J("", !0) : (K(), W("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, R(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, uh)), H("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, R(i.value === "failed" ? "知道了" : "取消"), 9, dh)])], 8, sh));
	}
}), ph = ["data-drawer"], mh = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, hh = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, gh = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, _h = ["disabled"], vh = ["disabled"], yh = ["disabled", "title"], bh = ["disabled"], xh = { class: "stgal-floors-tools" }, Sh = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Ch = ["value"], wh = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, Th = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Eh = { class: "stgal-floors-chapter-name" }, Dh = { "aria-hidden": "true" }, Oh = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], kh = { class: "stgal-floors-no" }, Ah = { class: "stgal-floors-copy" }, jh = { class: "stgal-floors-who" }, Mh = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, Nh = {
	key: 1,
	class: "stgal-floors-mark"
}, Ph = { class: "stgal-floors-text" }, Fh = ["aria-label"], Ih = {
	key: 2,
	class: "stgal-floors-empty"
}, Lh = ["data-stgal-recall-floor"], Rh = { class: "stgal-floors-head" }, zh = ["aria-expanded"], Bh = { class: "stgal-floors-meta" }, Vh = { key: 0 }, Hh = { key: 1 }, Uh = ["aria-expanded"], Wh = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], Gh = {
	key: 0,
	class: "stgal-recall-name"
}, Kh = { class: "stgal-recall-text" }, qh = {
	key: 2,
	class: "stgal-floors-empty"
}, Jh = { class: "stgal-floors-nav" }, Yh = ["disabled"], Xh = ["disabled"], Zh = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, Qh = 28, $h = /* @__PURE__ */ Z({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = la(Date.now()), i = I(aa());
		B(i, (e) => oa(e));
		let a = I(/* @__PURE__ */ new Set()), o = V(() => n.indexFloors.value), s = V(() => new Map(o.value.map((e) => [e.floor, e]))), c = V(() => pa(o.value, i.value, a.value, r)), l = V(() => ma(c.value)), u = V(() => n.position.value?.floor ?? -1), d = V(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = I(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = I(""), m = V(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = V(() => {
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
		let x = V(() => ha(l.value.offsets, l.value.total, _.value, v.value)), S = V(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		kn(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), In(() => w(f.value));
		}), An(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = ga(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - sa.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		B(i, () => void In(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = I(t.narrow);
		B(() => t.narrow, (e) => {
			E.value = e;
		});
		function D(e) {
			E.value = e, e && In(() => w(f.value));
		}
		let O = null;
		function ee(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			O = E.value || n.clientX - r <= Qh ? {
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
			let s = ya(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = _a(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, In(() => w(s.floor));
		}
		let ne = V(() => n.farUnreadFloor.value), re = V(() => d.value >= 0), N = V(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ie = V(() => n.position.value?.floor === f.value ? n.position.value.page : -1), ae = {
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
			n && (f.value = n.floor, In(() => w(n.floor)));
		}
		let ce = I(null);
		return B(f, () => void In(() => {
			let e = ce.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (K(), W("div", {
			class: L(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ee,
			onTouchendPassive: k
		}, [
			H("aside", mh, [
				H("p", hh, R(h.value), 1),
				H("div", gh, [
					H("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !re.value,
						onClick: _[0] ||= (e) => F(n).indexJump("resume")
					}, "续读", 8, _h),
					H("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => F(n).indexJump("first")
					}, "第一楼", 8, vh),
					H("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: ne.value == null,
						title: ne.value == null ? "没有未读的楼" : `第 ${ne.value} 楼`,
						onClick: _[2] ||= (e) => F(n).indexJump("unread")
					}, "最远未读", 8, yh),
					H("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => F(n).indexJump("latest")
					}, "最新", 8, bh)
				]),
				H("div", xh, [H("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: q(te, ["prevent"])
				}, [_[14] ||= H("svg", {
					viewBox: "0 0 24 24",
					width: "15",
					height: "15",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"aria-hidden": "true"
				}, [H("circle", {
					cx: "11",
					cy: "11",
					r: "7"
				}), H("path", { d: "m20 20-3.5-3.5" })], -1), z(H("input", {
					"onUpdate:modelValue": _[4] ||= (e) => M.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[Un, M.value]])], 32), H("label", Sh, [_[15] ||= H("span", { class: "stgal-sr" }, "楼层分组", -1), z(H("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(K(!0), W(X, null, G(F(na), ([e, t]) => (K(), W("option", {
					key: e,
					value: e
				}, R(t), 9, Ch))), 128))], 512), [[Rn, i.value]])])]),
				p.value ? (K(), W("p", wh, R(p.value), 1)) : J("", !0),
				c.value.length ? (K(), W("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [H("div", {
					class: "stgal-floors-inner",
					style: sn({ height: `${l.value.total}px` })
				}, [(K(!0), W(X, null, G(S.value, (e) => (K(), W(X, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (K(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: sn({
						top: `${e.top}px`,
						height: `${F(sa).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					H("span", Eh, R(e.row.name), 1),
					H("small", null, R(e.row.count) + " 楼", 1),
					H("i", Dh, R(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, Th)) : (K(), W("button", {
					key: 1,
					type: "button",
					class: L(["stgal-floors-row stgal-floors-floor", [`is-${F(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: sn({
						top: `${e.top}px`,
						height: `${F(sa).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": F(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => A(e.row.floor)
				}, [
					H("span", kh, R(e.row.floor), 1),
					H("span", Ah, [H("span", jh, [H("b", null, R(F(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (K(), W("small", Mh, "当前")) : e.row.floor === d.value ? (K(), W("small", Nh, "书签")) : J("", !0)]), H("span", Ph, R(F(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					F(n).floorState(e.row.floor) === "read" ? J("", !0) : (K(), W("i", {
						key: 0,
						class: L(["stgal-floors-dot", `is-${F(n).floorState(e.row.floor)}`]),
						"aria-label": ae[F(n).floorState(e.row.floor)]
					}, null, 10, Fh))
				], 14, Oh))], 64))), 128))], 4)], 544)) : (K(), W("p", Ih, "没有可读的楼层"))
			]),
			e.narrow ? (K(), W("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => D(!1)
			})) : J("", !0),
			N.value ? (K(), W("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": N.value.floor
			}, [
				H("header", Rh, [
					e.narrow ? (K(), W("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": E.value,
						onClick: _[7] ||= (e) => D(!E.value)
					}, [..._[16] ||= [H("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [H("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), U("楼层 ", -1)]], 8, zh)) : J("", !0),
					H("p", Bh, [
						H("span", null, "第 " + R(N.value.floor) + " 楼", 1),
						N.value.place ? (K(), W("span", Vh, R(N.value.place), 1)) : J("", !0),
						N.value.day ? (K(), W("span", Hh, R(F(da)(N.value.day, F(r))), 1)) : J("", !0),
						H("span", { class: L(`is-${N.value.state}`) }, R(ae[N.value.state]), 3)
					]),
					H("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => F(n).jumpTo(F(n).floorStart(N.value.floor))
					}, "阅读"),
					H("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": j.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => j.value = !j.value
					}, "重来", 8, Uh)
				]),
				j.value ? (K(), Y(fh, {
					key: 0,
					store: F(n),
					target: F(n).floorRewindTarget(N.value.floor),
					onDone: _[10] ||= (e) => j.value = !1
				}, null, 8, ["store", "target"])) : J("", !0),
				N.value.lines.length ? (K(), W("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: ce,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(K(!0), W(X, null, G(N.value.lines, (e) => (K(), W("li", { key: e.index }, [H("button", {
					type: "button",
					class: L(["stgal-recall-line", {
						"is-unread": !oe(N.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ie.value ? "true" : void 0,
					onClick: (t) => F(n).jumpTo(e.index)
				}, [e.label ? (K(), W("b", Gh, R(e.label), 1)) : J("", !0), H("span", Kh, R(e.text), 1)], 10, Wh)]))), 128))], 512)) : (K(), W("p", qh, "这楼没有可读的文字")),
				H("footer", Jh, [
					H("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: N.value.pos <= 0,
						onClick: _[11] ||= (e) => se(-1)
					}, "← 上一楼", 8, Yh),
					H("span", null, R(N.value.pos + 1) + " / " + R(o.value.length), 1),
					H("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: N.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => se(1)
					}, "下一楼 →", 8, Xh)
				])
			], 8, Lh)) : (K(), W("div", Zh, [
				e.narrow ? (K(), W("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => D(!0)
				}, "楼层")) : J("", !0),
				_[17] ||= H("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				H("h3", null, R(m.value) + " / " + R(o.value.length) + " 楼", 1),
				_[18] ||= H("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, ph));
	}
}), eg = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, tg = { class: "stgal-saves-side" }, ng = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, rg = ["disabled"], ig = ["disabled", "title"], ag = { "data-stgal-save-count": "" }, og = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, sg = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], cg = ["src"], lg = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, ug = { class: "stgal-saves-copy" }, dg = {
	key: 0,
	class: "stgal-saves-tag"
}, fg = {
	key: 1,
	class: "stgal-saves-empty"
}, pg = ["data-stgal-detail"], mg = { class: "stgal-saves-hero" }, hg = ["src"], gg = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, _g = { class: "stgal-saves-meta" }, vg = { key: 0 }, yg = {
	key: 1,
	class: "stgal-saves-title"
}, bg = {
	key: 2,
	class: "stgal-saves-head"
}, xg = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Sg = {
	key: 5,
	class: "stgal-saves-actions"
}, Cg = ["disabled"], wg = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, Tg = /* @__PURE__ */ Z({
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
		}), r = V(() => t.store.saveSlots.value.length), i = V(() => r.value >= 10), a = V(() => !!t.store.position.value), o = I(""), s = V(() => n.value.find((e) => e.key === o.value) ?? null);
		B(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = I(""), l = I(!1), u = I(""), d = I(null);
		B(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : as(e);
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
			t.store.quickSave() && (o.value = Oi);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await In(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === as(e) ? "" : u.value), !1);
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
		return (t, p) => (K(), W("div", eg, [H("aside", tg, [H("div", ng, [H("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, rg), H("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= U(" 存到新档位", -1), H("small", ag, R(r.value) + "/" + R(F(10)), 1)], 8, ig)]), n.value.length ? (K(), W("ol", og, [(K(!0), W(X, null, G(n.value, (t) => (K(), W("li", { key: t.key }, [H("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (K(), W("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, cg)) : (K(), W("span", lg)), H("span", ug, [H("strong", null, [t.isQuick ? (K(), W("i", dg, "快速")) : J("", !0), U(R(f(t)), 1)]), H("small", null, R(F(as)(t)) + " · " + R(m(t.at)), 1)])], 8, sg)]))), 128))])) : (K(), W("p", fg, "还没有存档"))]), s.value ? (K(), W("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			H("div", mg, [e.store.thumbUrl(s.value.thumb) ? (K(), W("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, hg)) : (K(), W("span", gg))]),
			H("p", _g, [
				H("span", null, R(F(as)(s.value)), 1),
				s.value.place ? (K(), W("span", vg, R(s.value.place), 1)) : J("", !0),
				H("span", null, R(m(s.value.at)), 1)
			]),
			l.value ? z((K(), W("input", {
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
			}, null, 544)), [[Un, u.value]]) : (K(), W("h3", yg, R(f(s.value)), 1)),
			s.value.head ? (K(), W("p", bg, R(s.value.head), 1)) : J("", !0),
			c.value === "rewind" ? (K(), Y(fh, {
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
			}, null, 8, ["store", "target"])) : c.value ? (K(), W("div", xg, [
				H("span", null, R(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				H("button", {
					type: "button",
					class: L(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, R(c.value === "delete" ? "删除" : "覆盖"), 3),
				H("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (K(), W("div", Sg, [
				H("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-primary",
					"data-stgal-act": "read",
					onClick: p[6] ||= (e) => v(s.value)
				}, "阅读"),
				H("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rewind",
					title: "从这个存档开一个新分支聊天，原聊天不变",
					onClick: p[7] ||= (e) => c.value = "rewind"
				}, "重来"),
				H("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rename",
					onClick: p[8] ||= (e) => y(s.value)
				}, "改名"),
				H("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "overwrite",
					disabled: !a.value,
					onClick: p[9] ||= (e) => c.value = "overwrite"
				}, "覆盖", 8, Cg),
				H("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, pg)) : (K(), W("div", wg, [p[12] ||= H("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), H("p", null, R(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Eg = ["data-tab"], Dg = { class: "stgal-ix-bar" }, Og = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, kg = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Ag = 640, jg = /* @__PURE__ */ Z({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = I(null), n = I(typeof window < "u" && window.innerWidth <= Ag), r = null;
		kn(() => {
			if (In(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Ag);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), An(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (K(), W("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= q((t) => e.store.closeIndex(), ["self"]), a[2] ||= q(() => {}, ["stop"])]
		}, [H("section", {
			ref_key: "el",
			ref: t,
			class: L(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [H("header", Dg, [
			a[3] ||= H("b", { class: "stgal-ix-title" }, "目录", -1),
			H("div", Og, [(K(), W(X, null, G(i, ([t, n]) => H("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, R(n), 9, kg)), 64))]),
			H("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (K(), Y($h, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (K(), Y(Tg, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, Eg));
	}
}), Mg = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], Ng = {
	key: 0,
	class: "stgal-title-main"
}, Pg = {
	key: 1,
	class: "stgal-title-sub"
}, Fg = /* @__PURE__ */ Z({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = V(() => t.title.card.value), r = V(() => Ae(ve.value).tone);
		return (t, i) => n.value ? (K(), W("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": n.value.ancient ? void 0 : r.value,
			"data-stgal-ancient": n.value.ancient || void 0,
			"data-igs-seal": n.value.seal,
			style: sn({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= q((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (K(), W("div", Ng, R(n.value.main), 1)) : J("", !0), n.value.sub ? (K(), W("div", Pg, R(n.value.sub), 1)) : J("", !0)], 12, Mg)) : J("", !0);
	}
}), Ig = [
	"data-stgal-choice-source",
	"data-igs-pos",
	"data-igs-width",
	"data-igs-panel"
], Lg = [
	"data-stgal-choice",
	"data-stgal-choice-dice",
	"onClick"
], Rg = {
	key: 0,
	class: "igs-option-row",
	"data-stgal-choice-quick": ""
}, zg = ["data-stgal-choice", "onClick"], Bg = ["data-stgal-choice"], Vg = {
	key: 1,
	class: "igs-option-panel igs-option-items",
	"data-stgal-item-pick": ""
}, Hg = { class: "igs-option-grid" }, Ug = ["data-stgal-item", "onClick"], Wg = ["src"], Gg = { class: "igs-option-item-name" }, Kg = {
	key: 1,
	class: "igs-option-item-desc"
}, qg = { class: "igs-option-row" }, Jg = {
	key: 2,
	class: "igs-option-panel igs-option-actions",
	"data-stgal-item-actions": ""
}, Yg = { class: "igs-option-panel-title" }, Xg = {
	key: 0,
	class: "igs-option-panel-desc"
}, Zg = { class: "igs-option-row" }, Qg = ["data-stgal-give", "onClick"], $g = /* @__PURE__ */ Z({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = V(() => t.store.choices.value), r = V(() => t.store.itemPanel.value), i = V(() => (Ja.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), a = V(() => (Ja.value, t.settings.choices.position)), o = V(() => (Ja.value, t.settings.choices.widthFollowsText ? "text" : "dialog")), s = V(() => n.value?.options.length ?? 0), c = V(() => s.value + (n.value?.quick.length ?? 0)), l = V(() => r.value?.item ? n.value?.items.find((e) => e.name === r.value.item) ?? null : null), u = (e) => (xr.value, Sr.value?.url(e) ?? null), d = I(null);
		B(() => t.store.choiceFocus.value, async (e) => {
			if (e < 0) return;
			await In();
			let t = d.value?.querySelector(`[data-stgal-choice="${e}"]`);
			t?.focus({ preventScroll: !1 }), t?.scrollIntoView({ block: "nearest" });
		});
		let f = (e) => e < 9 ? {
			"aria-keyshortcuts": String(e + 1),
			title: `按 ${e + 1} 选择`
		} : {};
		function p(e) {
			e.target?.matches?.("button") && Qo("hover");
		}
		return (t, m) => n.value ? (K(), W("div", {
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
			onClick: m[6] ||= q(() => {}, ["stop"]),
			onPointerenterCapture: p
		}, [r.value ? l.value ? (K(), W("div", Jg, [
			H("div", Yg, "【" + R(l.value.name) + "】", 1),
			l.value.note ? (K(), W("div", Xg, R(l.value.note), 1)) : J("", !0),
			H("div", Zg, [
				H("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "use",
					onClick: m[2] ||= (t) => e.store.itemAction("use")
				}, "使用"),
				(K(!0), W(X, null, G(e.store.giveTo.value, (t) => (K(), W("button", {
					key: t,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					"data-stgal-give": t,
					onClick: (n) => e.store.itemAction("give", t)
				}, "交给" + R(t), 9, Qg))), 128)),
				e.store.giveTo.value.length ? J("", !0) : (K(), W("button", {
					key: 0,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					title: "只填入输入框，补上要交给的人再发送",
					onClick: m[3] ||= (t) => e.store.itemAction("give")
				}, "交给…")),
				H("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "inspect",
					onClick: m[4] ||= (t) => e.store.itemAction("inspect")
				}, "查看"),
				H("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-back": "",
					onClick: m[5] ||= (t) => e.store.openItem(null)
				}, "返回")
			])
		])) : (K(), W("div", Vg, [H("div", Hg, [(K(!0), W(X, null, G(n.value.items, (t) => (K(), W("button", {
			key: t.name,
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-item",
			"data-stgal-item": t.name,
			onClick: (n) => e.store.openItem(t.name)
		}, [
			u(t.name) ? (K(), W("img", {
				key: 0,
				class: "igs-option-item-img",
				src: u(t.name),
				alt: "",
				draggable: "false"
			}, null, 8, Wg)) : J("", !0),
			H("span", Gg, [U(R(t.name), 1), t.held > 1 ? (K(), W(X, { key: 0 }, [U(" ×" + R(t.held), 1)], 64)) : J("", !0)]),
			t.note ? (K(), W("span", Kg, R(t.note), 1)) : J("", !0)
		], 8, Ug))), 128))]), H("div", qg, [H("button", {
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-mini",
			"data-stgal-item-back": "",
			onClick: m[1] ||= (t) => e.store.openItem(null)
		}, "返回")])])) : (K(), W(X, { key: 0 }, [
			(K(!0), W(X, null, G(n.value.options, (t, r) => (K(), W("button", Jn({
				key: `o:${n.value.floor}:${r}:${t}`,
				type: "button",
				class: ["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }],
				"data-stgal-choice": r,
				"data-stgal-choice-dice": n.value.dice[r] || void 0
			}, { ref_for: !0 }, f(r), { onClick: (t) => e.store.choose(r) }), R(t), 17, Lg))), 128)),
			n.value.quick.length ? (K(), W("div", Rg, [(K(!0), W(X, null, G(n.value.quick, (t, n) => (K(), W("button", Jn({
				key: `q:${n}:${t}`,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-option-mini",
				"data-stgal-choice": s.value + n
			}, { ref_for: !0 }, f(s.value + n), { onClick: (t) => e.store.choose(s.value + n) }), R(t), 17, zg))), 128))])) : J("", !0),
			n.value.items.length ? (K(), W("button", Jn({
				key: 1,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-item-entry-bubble",
				"data-stgal-choice": c.value,
				"data-stgal-choice-items": ""
			}, f(c.value), { onClick: m[0] ||= (t) => e.store.choose(c.value) }), "使用物品", 16, Bg)) : J("", !0)
		], 64))], 44, Ig)) : J("", !0);
	}
});
// src/ui/title-card.ts
function e_(e) {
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
		}, $o("title"), o = r.set(() => {
			o = null, i.value = null;
		}, c);
	}
	let l = B(() => t.arrival.value, (r) => {
		s(), qa.value;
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
function t_() {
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
var n_ = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, r_ = "button, select, input, textarea, label, a, [role=\"button\"]";
function i_(e) {
	let t = I(null), n = I("");
	function r() {
		let n = e.value;
		t.value = i(n) ? Vt(n, t_(), be(n), n_()) : null;
	}
	B(e, r, { immediate: !0 });
	function a() {
		t.value &&= k(t.value, t_());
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
			!f && Math.hypot(r, i) < 6 || (f = !0, n.value = o, e.preventDefault(), t.value = a(c, r, i, t_()));
		}, m = () => {
			s?.(), f && t.value && Ce(l, t.value), n.value = "";
		};
		s?.(), document.addEventListener("pointermove", p), document.addEventListener("pointerup", m), document.addEventListener("pointercancel", m), s = () => {
			document.removeEventListener("pointermove", p), document.removeEventListener("pointerup", m), document.removeEventListener("pointercancel", m), s = null;
		};
	}
	function l(e) {
		e.target?.closest?.(r_) || c(e, v, "move");
	}
	function u(e, t) {
		t.stopPropagation(), c(t, (t, n, r, i) => _e(t, e, n, r, i), "resize");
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
var a_ = "data-stgal-embed", o_ = (e, t) => e.getAttribute(t) === "true";
function s_(e) {
	let t = [...e.querySelectorAll(":scope > .mes")], n = t[ue(t.map((e) => ({
		isUser: o_(e, "is_user"),
		isSystem: o_(e, "is_system")
	})))], r = n?.querySelector(".mes_block > .mes_text");
	return n && r ? {
		mes: n,
		block: r.parentElement,
		text: r
	} : null;
}
function c_(e) {
	let t = globalThis.visualViewport?.height || globalThis.innerHeight || 0, n = e ? e.getBoundingClientRect().top : t;
	return Math.max(0, Math.round(n > 0 ? Math.min(n, t) : t));
}
function l_(e, t) {
	let n = I(!1);
	B(e, (e, n, a) => {
		let o = t();
		o && (e === "dock" && a(r(o)), e === "embedded" && a(i(o)));
	}, { immediate: !0 });
	function r(e) {
		let t = document.getElementById("form_sheld"), n = () => e.style.setProperty("--stgal-dock-h", `${c_(t)}px`);
		n();
		let r = globalThis.visualViewport, i = typeof ResizeObserver == "function" && t ? new ResizeObserver(n) : null;
		return t && i?.observe(t), globalThis.addEventListener("resize", n), r?.addEventListener("resize", n), r?.addEventListener("scroll", n), () => {
			i?.disconnect(), globalThis.removeEventListener("resize", n), r?.removeEventListener("resize", n), r?.removeEventListener("scroll", n), e.style.removeProperty("--stgal-dock-h");
		};
	}
	function i(e) {
		let t = document.getElementById("chat"), r = null, i = () => {
			r?.removeAttribute(a_), r = null;
		}, a = () => {
			let a = t ? s_(t) : null;
			if (!a) i(), e.parentElement !== document.body && document.body.appendChild(e), n.value = !1;
			else {
				if (r !== a.mes && (i(), r = a.mes, r.setAttribute(a_, "")), e.nextElementSibling !== a.text || e.parentElement !== a.block) {
					let n = e.contains(document.activeElement);
					a.block.insertBefore(e, a.text), n && e.querySelector(".stgal-overlay")?.focus({ preventScroll: !0 }), requestAnimationFrame(() => u_(t, e));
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
function u_(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
	r.bottom > n.bottom ? e.scrollTop += Math.min(r.bottom - n.bottom, r.top - n.top) : r.top < n.top && (e.scrollTop -= n.top - r.top);
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var d_ = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], f_ = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-worldview",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], p_ = {
	key: 0,
	class: "stgal-fullscreen-notice",
	role: "status"
}, m_ = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, h_ = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, g_ = { id: "igs-bar-btns" }, __ = { id: "igs-bar-pinned" }, v_ = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], y_ = ["innerHTML"], b_ = { class: "stgal-stage-body" }, x_ = {
	key: 4,
	class: "stgal-empty"
}, S_ = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, C_ = ["data-igs-dialog-skin"], w_ = ["data-stgal-corner", "onPointerdown"], T_ = /* @__PURE__ */ Z({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = ls(n.host, n.settings), o = qn(() => import("./modules/HudBar.js")), { home: s } = a, c = V(() => (a.chatEpoch.value, qr(n.host))), l = n.settings.modules.hud === !0, u = I(null), d = V(() => a.cast.value);
		B([
			a.steps,
			a.cursor,
			_r
		], () => _r.value?.update(a.steps.value, a.cursor.value), { immediate: !0 });
		let f = V(() => Ae(ve.value)), m = I(null);
		B([m, () => f.value.id], ([e], t, n) => {
			e && n(ce(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let h = V(() => f.value.dread === void 0 ? void 0 : String(f.value.dread));
		B(() => a.worldview.value, (e) => g(e), { immediate: !0 });
		let _ = V(() => (Ya.value, n.settings.reader.homeStyle)), v = V(() => (Ya.value, n.settings.reader.window)), y = V(() => i(v.value)), b = i_(v), x = () => document.getElementById("stgal-root"), S = l_(v, x), C = V(() => v.value === "embedded" && !S.embedded.value ? "overlay" : v.value), w = vr(x), T = V(() => {
			Ya.value;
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
		let D = I(!1), O = V(() => a.layout.value === "adv"), ee = V(() => !D.value && !!a.choices.value);
		B(() => a.layout.value, () => {
			D.value = !1;
		});
		let k = () => !!document.querySelector(".stgal-gallery-overlay"), A = fs({
			hold: {
				active: () => j.isOpen(),
				release: () => j.dismiss()
			},
			host: n.host,
			store: a,
			dialogHidden: D,
			overlayOpen: () => !!s.value || a.indexTab.value !== "" || Q.value.open || k(),
			pageActive: () => document.visibilityState !== "hidden"
		}), j = e_({
			store: a,
			settings: n.settings,
			still: () => !!A.skip.value || Co(),
			skipping: () => !!A.skip.value,
			layout: a.layout
		});
		B(() => a.arrival.value, (e) => {
			if (!e?.fresh || A.skip.value) return;
			let t = a.steps.value;
			for (let n = Math.max(0, e.from + 1); n <= e.index; n++) if (t[n]?.event.kind === "item") {
				$o("item-gain");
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
		}, te = V(() => A.skip.value ? A.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : A.auto.value ? A.pause.value ? `自动播放 · ${us[A.pause.value]}` : "自动播放" : ""), ne = V(() => (Ka.value, Et({
			settings: n.settings.toolbar,
			available: (e) => Ns(e, M),
			dialogShown: O.value && !D.value && rs(a.current.value?.event)
		})));
		Dn(Ps, {
			ctx: M,
			placement: ne,
			align: V(() => (Ka.value, n.settings.toolbar.dialogBarAlign))
		});
		let re = V(() => (Ka.value, n.settings.toolbar.plate)), N = V(() => {
			Ka.value;
			let e = ft(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function ie() {
			Za() ? r("close") : ue.value?.focus({ preventScroll: !0 });
		}
		let ae = I(null);
		function oe() {
			let e = m.value, t = ae.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = Ct(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		B([m, () => f.value.id], () => void In(oe), { flush: "post" });
		let le = V(() => {
			switch (a.layout.value) {
				case "nvl": return ul;
				case "log": return Al;
				default: return el;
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
			let t = Ms.get(e);
			return !t?.run || !Ns(e, M) || t.disabled?.(M) ? !1 : (t.run(M), !0);
		}
		function pe(e) {
			if (k()) return;
			let t = bs(e, ue.value);
			if (t) {
				if (Q.value.open) t === "close" && (e.preventDefault(), ie());
				else if (a.indexTab.value) t === "close" && (e.preventDefault(), a.closeIndex());
				else if (s.value) t === "close" && (e.preventDefault(), s.value === "menu" ? s.value = "" : r("close"));
				else if (t === "close" && u.value?.dismiss()) e.preventDefault();
				else if (ms.has(t)) {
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
		return kn(() => {
			window.addEventListener("stgal:packs-changed", _e), a.refresh(), me = gr(n.host, () => void a.refresh()), he = La(() => void a.refresh()), document.addEventListener("keydown", pe), document.addEventListener("visibilitychange", ge), ue.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", a.flushProgress);
		}), An(() => {
			window.removeEventListener("stgal:packs-changed", _e), Q.value.open && Za(), A.dispose(), j.dispose(), a.flushProgress(), _r.value?.stop(), me?.(), he?.(), document.removeEventListener("keydown", pe), document.removeEventListener("visibilitychange", ge), window.removeEventListener("pagehide", a.flushProgress);
		}), (t, n) => (K(), W("div", {
			ref_key: "overlayEl",
			ref: ue,
			class: "stgal-overlay",
			"data-stgal-window": C.value,
			"data-stgal-fullscreen": F(w).active.value || void 0,
			"data-stgal-dragging": F(b).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [H("div", {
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
			F(w).notice.value ? (K(), W("div", p_, R(F(w).notice.value), 1)) : J("", !0),
			H("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[3] ||= (e) => F(w).active.value || F(b).onBarPointerDown(e)
			}, [
				n[6] ||= H("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				te.value ? (K(), W("span", m_, R(te.value), 1)) : J("", !0),
				H("div", h_, [
					!F(s) && F(a).position.value ? (K(), W("button", {
						key: 0,
						type: "button",
						class: "igs-icon-btn",
						"data-act": "home",
						title: "游戏主页",
						"aria-label": "游戏主页",
						onClick: n[0] ||= (e) => s.value = "menu"
					}, [...n[5] ||= [H("svg", {
						width: "18",
						height: "18",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "1.7",
						"aria-hidden": "true"
					}, [H("path", { d: "M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9" })], -1)]])) : J("", !0),
					z(H("div", g_, [(K(!0), W(X, null, G(ne.value.top, (e) => (K(), Y(Zs, {
						id: e.id,
						key: e.id,
						ctx: M,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Gn, !E.value && !F(s)]]),
					z(H("div", __, [(K(!0), W(X, null, G(ne.value.pinned, (e) => (K(), Y(Zs, {
						id: e.id,
						key: e.id,
						ctx: M,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Gn, !F(s)]]),
					F(s) ? J("", !0) : (K(), W("button", {
						key: 1,
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: E.value ? "展开工具栏" : "收起工具栏",
						"aria-label": E.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !E.value,
						onClick: n[1] ||= (e) => E.value = !E.value,
						innerHTML: F(xs).toggleBar
					}, null, 8, v_)),
					H("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[2] ||= (e) => r("close"),
						innerHTML: F(xs).close
					}, null, 8, y_)
				])
			], 32),
			H("main", b_, [
				F(s) ? (K(), Y(th, Jn({
					variant: _.value,
					key: F(a).chatEpoch.value,
					store: F(a)
				}, c.value, { inert: !!F(a).indexTab.value || F(Q).open }), null, 16, [
					"variant",
					"store",
					"inert"
				])) : (K(), W(X, { key: 1 }, [
					n[7] ||= H("div", {
						class: "igs-click-layer",
						"aria-hidden": "true"
					}, null, -1),
					l || F(Yn) || F(a).cardStatus.value || O.value ? (K(), Y(F(o), {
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
					])) : J("", !0),
					(K(), Y(Mn(le.value), { store: F(a) }, null, 8, ["store"])),
					ee.value ? (K(), Y($g, {
						key: 1,
						store: F(a),
						settings: e.settings,
						"data-stgal-choice-layout": F(a).layout.value
					}, null, 8, [
						"store",
						"settings",
						"data-stgal-choice-layout"
					])) : J("", !0),
					Ln(Fg, { title: F(j) }, null, 8, ["title"]),
					Ln(ih, { store: F(a) }, null, 8, ["store"])
				], 64)),
				Ln(oh, { store: F(a) }, null, 8, ["store"]),
				F(a).indexTab.value ? (K(), Y(jg, {
					key: 2,
					store: F(a)
				}, null, 8, ["store"])) : J("", !0),
				F(Q).open ? (K(), Y(Rm, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: F(a),
					onClose: ie
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : J("", !0),
				F(a).steps.value.length ? J("", !0) : (K(), W("div", x_, "当前聊天没有可演出的内容。")),
				H("div", S_, [H("div", {
					ref_key: "probeEl",
					ref: ae,
					class: "igs-dialog",
					"data-igs-dialog-skin": f.value.id
				}, [...n[8] ||= [H("div", { class: "igs-text" }, "　", -1)]], 8, C_)])
			]),
			y.value && !F(w).active.value ? (K(!0), W(X, { key: 1 }, G(F(p), (e) => (K(), W("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => F(b).onCornerPointerDown(e, t),
				onClick: n[4] ||= q(() => {}, ["stop"])
			}, null, 40, w_))), 128)) : J("", !0)
		], 14, f_)], 8, d_));
	}
}), E_ = "stgal-root", D_ = null, O_ = null;
function k_() {
	return !!document.getElementById(E_);
}
function A_(e, t) {
	if (document.getElementById(E_)) return;
	let n = document.createElement("div");
	n.id = E_, document.body.appendChild(n), Wo(t), D_ = Wn(T_, {
		host: e,
		settings: t,
		onClose: () => j_()
	}), D_.mount(n), O_ = Jp(n);
}
function j_() {
	O_?.(), O_ = null, D_ &&= (D_.unmount(), null), document.getElementById(E_)?.remove(), Go();
}
// src/host/power.ts
var M_ = /* @__PURE__ */ new Set();
function N_(e) {
	return M_.add(e), () => M_.delete(e);
}
async function P_(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, P(e), n || j_();
		for (let e of M_) e(n);
		await li(e, t), await Wt({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var F_ = "stgal-qr", I_ = "ST-Gal", L_ = null, R_ = null;
function z_() {
	R_?.remove(), R_ = null;
}
function B_(e, t) {
	z_();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", z_);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), z_(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), R_ = n;
}
function V_() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function H_(e, t, n) {
	let r = document.createElement("div");
	r.id = F_, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${I_}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void P_(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void P_(e, t, !0)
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
		t.enabled ? n.openReader() : B_(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), B_(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), B_(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function U_(e, t, n) {
	let r = document.getElementById(F_);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = V_();
	i && (r && r.parentElement === i || (r?.remove(), i.append(H_(e, t, n))));
}
function W_(e, t, n) {
	if (L_) return;
	let r = () => U_(e, t, n);
	L_ = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && L_.observe(i, {
		childList: !0,
		subtree: !0
	}), L_.observe(document.body, { childList: !0 }), N_(() => document.getElementById(F_)?.stgalSync?.()), r();
}
function G_(e, t, n) {
	U_(e, t, n);
}
// src/ui/settings-panel.ts
var K_ = "stgal-settings-panel", q_ = [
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
function J_(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function Y_(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(K_)) return;
	let i = document.createElement("div");
	i.id = K_, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${J_("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${J_("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${J_("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${J_("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${q_.map(([e, n]) => J_(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		P_(e, t, n.target.checked);
	}), N_((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, P(e), G_(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Nr(t), P(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, P(e), li(e, t);
	});
	for (let [n, , r] of q_) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, P(e), r === "sync" ? Wt({
			host: e,
			settings: t
		}) : r === "shop" && Xn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of q_) a(`mod-${e}`).checked = t.modules[e] === !0;
		G_(e, t, n), Wt({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var X_ = !1;
async function Z_(e, t) {
	if (X_) return 0;
	X_ = !0;
	let n = 0;
	try {
		let r = (await Zn(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = at(r.map((e) => er(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!pr(e, o)) try {
				await or(e, t, o, _i(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		X_ = !1;
	}
	return n;
}
function Q_(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Z_(e, t);
	});
}
// src/main.ts
async function $_() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = kr();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = dt(e);
	Ne(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), we(t.theme), rr(e, t);
	let n = {
		openReader: () => {
			t.enabled && A_(e, t);
		},
		closeReader: () => j_(),
		openSettings: () => {
			let n = k_();
			n || A_(e, t), Xa({ closeReader: !n });
		}
	};
	Mr(e, t, n), W_(e, t, n), Y_(e, t, n), ui(e, t), Q_(e, t), Ar(), await Wt({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function e1() {
	$_();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, e1) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e1, { once: !0 }) : e1();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
