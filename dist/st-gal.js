import { $ as e, $n as t, $t as n, A as r, At as i, B as a, Bt as o, C as s, Ct as c, D as l, Dt as u, E as d, Et as f, F as p, Ft as m, G as h, Gn as g, Gt as _, H as v, Hn as y, Ht as b, I as x, It as S, J as C, Jn as w, Jt as T, K as E, Kn as D, Kt as O, L as ee, Lt as te, M as ne, Mt as k, N as re, Nt as ie, O as ae, Ot as oe, P as A, Pt as se, Q as ce, Qn as le, Qt as ue, R as de, Rt as fe, S as pe, St as me, T as he, Tt as ge, U as _e, Un as ve, Ut as ye, V as be, Vt as xe, W as Se, Wn as Ce, Wt as we, X as Te, Xn as Ee, Xt as De, Y as Oe, Yn as ke, Yt as Ae, Z as je, Zn as Me, Zt as Ne, _ as Pe, _t as Fe, a as Ie, an as Le, ar as Re, at as ze, b as Be, bt as Ve, c as He, cn as Ue, cr as We, ct as Ge, d as Ke, dn as qe, dt as Je, en as Ye, er as Xe, et as Ze, f as Qe, fn as $e, ft as et, g as tt, gt as nt, h as rt, ht as it, i as at, in as ot, ir as st, it as ct, j as lt, jt as ut, k as dt, kt as ft, l as pt, ln as mt, lt as ht, m as gt, mn as _t, mt as vt, n as yt, nn as bt, nr as xt, nt as St, o as Ct, on as wt, or as Tt, ot as Et, p as Dt, pn as Ot, pt as kt, q as At, qn as jt, qt as Mt, r as j, rn as Nt, rr as Pt, rt as Ft, s as It, sn as Lt, sr as Rt, st as zt, t as Bt, tn as Vt, tr as Ht, tt as Ut, u as Wt, un as Gt, ut as Kt, v as qt, vt as Jt, w as Yt, wt as Xt, x as Zt, xt as Qt, y as $t, yt as en, z as tn, zt as nn } from "./modules/settings.js";
import { i as rn, r as an, t as on } from "./modules/registry.js";
import { T as M, et as N, m as P, p as sn, rt as F, tt as I, v as cn } from "./modules/reactivity.esm-bundler.js";
import { o as ln } from "./modules/nai.js";
import { c as un, d as dn, g as fn, o as pn, p as mn, r as hn, t as gn, v as _n } from "./modules/store.js";
import { a as vn, c as yn, f as L, i as bn, l as xn, n as Sn, o as Cn, r as wn, s as Tn, t as En, u as Dn } from "./modules/fullscreen.js";
import { D as On, E as R, M as kn, N as z, S as An, T as jn, a as B, b as V, c as H, d as U, f as Mn, j as W, l as G, m as K, o as q, p as Nn, r as J, s as Y, v as Pn, w as X, x as Fn, y as In } from "./modules/runtime-core.esm-bundler.js";
import { n as Ln, r as Rn, t as zn } from "./modules/chat.js";
import { i as Bn } from "./modules/directive-tags.js";
import { a as Vn, c as Hn, d as Un, f as Wn, h as Gn, i as Kn, l as qn, m as Jn, n as Yn, p as Xn, r as Zn, s as Qn, t as $n, u as er } from "./modules/service.js";
import { r as tr } from "./modules/character-hook.js";
import { n as nr, t as rr } from "./modules/stats-hook.js";
import { t as ir } from "./modules/events.js";
import { t as ar } from "./modules/bgm-hook.js";
import { n as or, t as sr } from "./modules/item-hook.js";
import { n as cr, t as lr } from "./modules/challenge-hook.js";
import { n as ur, t as dr } from "./modules/mahjong-hook.js";
import { t as fr } from "./modules/live2d-hook.js";
// src/host/context.ts
function pr() {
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
function mr() {
	on("hello", () => import("./modules/hello.js")), on("state", () => import("./modules/state.js")), on("gallery", () => import("./modules/gallery.js")), on("items", () => import("./modules/items.js")), on("bgm", () => import("./modules/bgm.js")), on("profile", () => import("./modules/profile.js")), on("stats", () => import("./modules/stats.js")), on("live2d", () => import("./modules/live2d.js")), on("challenge", () => import("./modules/challenge.js")), on("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var hr = "stgal-wand-entry";
function gr(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(hr)) return;
	let i = document.createElement("div");
	i.id = hr, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), _r(t);
}
function _r(e) {
	let t = document.getElementById(hr);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var vr = "igs-character-card", yr = "igs-gen:", br = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function xr(e) {
	let t = br(e), n = {};
	for (let [e, r] of Object.entries(br(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(br(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(br(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(br(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(br(n))) {
			let n = {};
			for (let [e, t] of Object.entries(br(br(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(br(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	let o = Ie(t.frames, It);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a,
		...Object.keys(o).length ? { frames: o } : {}
	};
}
function Sr(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Cr = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function wr(e, t) {
	let n = [];
	for (let r of Object.values(br(e))) {
		let e = br(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = br(e.files), o = null;
		for (let n of Cr) {
			let r = br(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Sr(e[n]);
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
function Tr(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${vr} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: xr(n.library),
		images: wr(n.images, i),
		moodGroups: Ee(n.moodGroups),
		timeGroups: Ee(n.timeGroups),
		weatherGroups: Ee(n.weatherGroups),
		spriteLayouts: br(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Er(e) {
	return Tr(ln(e));
}
function Dr(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function Or(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function kr(e, t, n, r) {
	if (!e) return null;
	let i = w(e, t, n);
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
function Ar(e, t, n, r, i = "") {
	let a = Or(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = kr(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = kr(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function jr(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = Me(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
var Mr = (e) => {
	let t = ut(e);
	return t === "midnight" ? "night" : t;
};
function Nr(e, t) {
	let n = Mr(t);
	return !n || !e ? null : Object.keys(e).find((t) => {
		let r = e[t];
		return !!(typeof r == "string" ? r : r?.url) && Mr(t) === n;
	}) ?? null;
}
function Pr(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Fr(e, t, n) {
	let r = Pr(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = jr(o.times, n.time, t.timeGroups) ?? Nr(o.times, n.time);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = jr(r.weathers, n.weather, t.weatherGroups);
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
var Ir = "assets/backgrounds/", Lr = Object.freeze([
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
function Rr(e, t, n) {
	let r = new Set(e), i = {}, a = (e) => `${n}${Ir}${e}`;
	for (let e of Lr) {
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
function zr(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let [e, r] of Object.entries(n.scenes)) if (t.add(e.trim()), typeof r == "object") for (let e of r.words ?? []) e.trim() && t.add(e.trim());
	return t;
}
// src/assets/library.ts
function Br(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)).filter((e) => !!e?.name);
	}
	let r = t.characterId == null ? void 0 : n[Number(t.characterId)];
	return r?.name ? [r] : typeof t.name2 == "string" && t.name2 ? [{ name: t.name2 }] : [];
}
function Vr(e) {
	return Br(e).map((e) => e.name);
}
function Hr(e) {
	return Br(e).map((e) => {
		let t = e.data?.extensions?.stgal?.worldview;
		return typeof t == "string" ? t : "";
	});
}
function Ur(e = {}) {
	let t = P([]), n = P(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
	function o() {
		let e = jt, n = [], r = [];
		for (let i of t.value) e = ke(e, i.moodGroups), n = ke(n, i.timeGroups), r = ke(r, i.weatherGroups);
		return {
			moodGroups: e,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function s(e) {
		let n = [];
		for (let t of e) {
			let e = await un(t);
			e && n.push(e);
		}
		a.clear(), t.value = n;
	}
	function c(e, t) {
		n.value;
		let o = Dr(t);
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
		} : (i.has(s) || (i.add(s), pn(e.characterName, o).then((e) => {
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
			let t = Or(n.library, e);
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
		return Me(e, o().moodGroups) ?? e;
	}
	function f(e, t, n) {
		let r = n ? e.library.characterOutfits[t]?.[n]?.moods : e.library.characters[t];
		if (!r) return null;
		let i = r.默认 || Object.values(r).find(Boolean);
		if (!i) return null;
		let a = Wt(t, n);
		return {
			pack: e,
			key: a,
			character: t,
			outfit: n,
			slots: r,
			base: i,
			id: Ke(e.characterName, a)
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
			let t = Ar(a.library, i, e, n, r);
			if (t.ref) {
				let e = f(a, t.character, t.outfit), n = c(a, t.ref), r = a.library.frames?.[Wt(t.character, t.outfit, t.slot)], i = !r && e && e.base !== t.ref ? c(a, e.base).url : n.url, o = r ?? (e && a.library.frames?.[e.key]) ?? void 0;
				return {
					...n,
					group: e,
					baseUrl: i,
					author: o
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
			library: Rr(zr(t.value.map((e) => e.library)), r, Tt())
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
			let i = Fr(r, t, e);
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
			let i = Fr(r, t, e);
			if (!i.ref) continue;
			let a = Dr(i.ref);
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
		} : c(i, yr + n.slice(r + 1));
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
var Wr = "ST-GaL", Gr = 1, Kr = 0, qr = 40, Jr = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Yr(e) {
	return e.length > qr ? `${e.slice(0, qr).join("、")}等` : e.join("、");
}
function Xr(e, t = []) {
	let n = [];
	for (let t of e) {
		let e = t.library;
		for (let [t, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[t] ?? {}), o = e.characterAliases[t] ?? [], s = `- ${t}`;
			o.length && (s += `（又称${Yr(o)}）`), i.length && (s += `：表情 ${Yr(i)}`), a.length && (s += `；服装 ${Yr(a)}`), n.push(s);
		}
		for (let [t, r] of Object.entries(e.characterOutfits)) e.characters[t] || n.push(`- ${t}：服装 ${Yr(Object.keys(r))}`);
	}
	let r = [...new Set([...e.flatMap((e) => Object.keys(e.library.scenes)), ...t].filter((e) => e !== "默认"))], i = [];
	return n.length && i.push("可用角色立绘（优先使用列出的名字与表情）：", ...n), r.length && i.push(`可用场景：${Yr(r)}`), i.join("\n");
}
function Zr(e, t = ce, n = []) {
	let r = Xr(e, n);
	return [
		Jr,
		Ft(t),
		r
	].filter(Boolean).join("\n");
}
function Qr(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = St({
		card: Hr(e),
		packs: n.map((e) => e.worldview),
		manual: t.worldview
	}).id, a = t.defaultBackgrounds ? Object.keys(Rr(zr(n.map((e) => e.library)), i, "").scenes) : [], o = t.enabled && t.prompt.enabled ? Zr(n, i, a) : "";
	r.setExtensionPrompt(Wr, o, Gr, t.prompt.depth, !1, Kr);
}
// src/prompt/sync.ts
async function $r(e, t) {
	let n = [];
	for (let t of Vr(e)) try {
		let e = await un(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Qr(e, t, n);
}
function ei(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void $r(e, t)), $r(e, t);
}
function ti(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function ni(e, t) {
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
var ri = [
	[],
	[50],
	[22, 78],
	[
		18,
		50,
		82
	]
];
function ii(e, t, n = !1) {
	return t ? e === "adv" ? ri[t] : t === 1 ? n ? [50] : [20] : n ? [26, 74] : [13.5, 86.5] : [];
}
function ai(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function oi(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function si(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(oi(n)) : n.index > t && a.push(oi(n)) : n.floor === r - 1 && n.index < t && i.push(oi(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: be(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function ci(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function li(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function ui(e) {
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
function di(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!ee(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function fi(e, t, n, r = -1, i = di(e)) {
	let a = e[t];
	if (!a || !ee(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: ci(ui(a)),
		hash: c === void 0 ? "" : li(c)
	};
}
function pi(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function mi(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function hi(e, t, n, r = di(e)) {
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
	let o = r.get(a), s = o.map((t) => ci(ui(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && li(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var gi = "stgal.reading:", _i = "stgal_reading", vi = "quick";
function yi() {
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
function bi(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function xi(e) {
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
function Si(e) {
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
var Ci = /^(https?:|\/|user\/|cg:|pack:)/;
function wi(e) {
	let t = Si(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && Ci.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Ti = (e, t) => t.at - e.at;
function Ei(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = wi(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Ti).slice(0, 10);
}
function Di(e) {
	let t = yi();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = Si(n.last), t.far = Si(n.far);
	let r = xi(n.read);
	t.read = bi(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = wi(n.quick);
	return t.quick = i ? {
		...i,
		key: vi
	} : null, t.slots = Ei(n.slots), t;
}
var Oi = (e, t) => e ? t && t.at > e.at ? t : e : t, ki = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Ai = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function ji(e, t) {
	let n = Di(e), r = Di(t), i = xi(n.read);
	for (let e of xi(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Ai(o.get(e.key), e));
	return {
		v: 1,
		last: Oi(n.last, r.last),
		far: ki(n.far, r.far),
		read: bi(i),
		partial: a,
		quick: Ai(n.quick, r.quick),
		slots: [...o.values()].sort(Ti).slice(0, 10)
	};
}
function Mi(e, t, n) {
	let r = Di(e), i = (e) => !!(e && e.floor <= t), a = [...xi(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: bi(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function Ni(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = yi(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = bi(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(gi + s, JSON.stringify(n)), o.localWrites++;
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
		return wi({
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
			if (g(), s = n, c = yi(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(gi + s);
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
				c = ji(t, n), n && (u = JSON.stringify(Di(n)));
			}
			return l = xi(c.read), f++, p();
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
			let t = x(e, vi, c.quick?.name ?? "");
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
			s && (c = Di(e), l = xi(c.read), y());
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
var Pi = "stgal.rewind", Fi = "已从此处开始新分支，原剧情保留在原聊天", Ii = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", Li = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", Ri = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, zi = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), Bi = (e) => ({
	ok: !1,
	reason: e,
	text: Ri[e]
});
function Vi(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function Hi(e) {
	try {
		e?.removeItem(Pi);
	} catch {}
}
async function Ui(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = zn(t.host);
	if (!a || !r) return Bi("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return Bi("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return Bi("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return Bi("swipe-changed");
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
			seed: Mi(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(Pi, JSON.stringify(i));
	} catch {
		return Hi(r), Bi("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return Hi(r), Bi("branch-failed");
	let f = Vi(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(Pi, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function Wi(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = Vi(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (Hi(n), null) : zi(e, String(r.from ?? "")) || r.branch && !zi(e, r.branch) ? null : (Hi(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function Gi(e) {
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
var Ki = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), qi = "stgal.index.group";
function Ji(e) {
	return Ki.some(([t]) => t === e) ? e : "place";
}
function Yi(e = globalThis.localStorage) {
	try {
		return Ji(e?.getItem(qi));
	} catch {
		return "place";
	}
}
function Xi(e, t = globalThis.localStorage) {
	try {
		t?.setItem(qi, e);
	} catch {}
}
var Zi = Object.freeze({
	chapter: 34,
	floor: 56
}), Qi = (e) => String(e).padStart(2, "0");
function $i(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${Qi(t.getMonth() + 1)}-${Qi(t.getDate())}`;
}
function ea(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? $i(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : $i(n);
}
function ta(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function na(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? ta(e.day, n) : "" : t === "place" ? e.place : "";
}
function ra(e, t, n = /* @__PURE__ */ new Set(), r = $i(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = na(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function ia(e, t = Zi) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function aa(e, t, n, r, i = 8) {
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
function oa(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function sa(e, t, n, r = $i(Date.now())) {
	let i = ra(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function ca(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function la(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/stage/dice-check.ts
var ua = "meta:检定结果";
function da(e) {
	let t = e;
	return !!t && typeof t.getAttributeValue == "function" && typeof t.checkByCharacter == "function" && typeof t.contest == "function";
}
var fa = {
	普通: 0,
	困难: 1,
	极难: 2
}, pa = [
	1,
	2,
	5
], ma = /^(发起方(?:成功|胜|失败|败|负)|平局)$/;
function ha(e) {
	return String(e ?? "").replace(/^[\s"'`“”‘’「」『』]+|[\s"'`“”‘’「」『』]+$/g, "").replace(/[[\]【】()（）]/g, " ").replace(/[，,；;]\s*/g, " ").replace(/[\s　]+/g, " ").trim().replace(/^对抗(?:检定)?\s*[:：]\s*/, "对抗 ").replace(/^对抗检定\s+/, "对抗 ").replace(/^普通检定\s*[:：]?\s*/, "检定 ").replace(/^检定\s*[:：]\s*/, "检定 ");
}
function ga(e) {
	let t = {};
	return {
		rest: e.replace(/(\S+?)\s*[=＝]\s*(\S+)/g, (e, n, r) => (t[n] = r, " ")).replace(/\s+/g, " ").trim(),
		params: t
	};
}
function _a(e) {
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
function va(e, t) {
	for (let [n, r] of Object.entries(e)) {
		if (n === "奖惩") return "奖惩骰需要本地掷骰，骰子系统的公开接口不支持";
		if (/^dc$/i.test(n)) return "DC（d20）检定需要本地掷骰与战斗六维，新版不支持";
		if (!t.includes(n)) return `无法识别的参数：${n}=${r}`;
		if (n === "难度" && !(r in fa)) return `难度只写 普通/困难/极难：${r}`;
		if (n === "平局" && !ma.test(r)) return `平局只写 发起方成功/发起方失败/平局：${r}`;
	}
	return null;
}
function ya(e) {
	let t = ha(e);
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
		let { rest: e, params: n } = ga(t.slice(3)), r = va(n, ["难度"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = _a(e);
		return i ? {
			kind: "check",
			actor: i,
			difficulty: fa[n.难度 ?? "普通"] ?? 0
		} : {
			kind: "invalid",
			reason: "普通检定命令格式应为：检定 <角色> <属性>"
		};
	}
	if (t.startsWith("对抗 ")) {
		let { rest: e, params: n } = ga(t.slice(3)), r = va(n, ["难度", "平局"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = e.replace(/\s*[VvＶｖ][SsＳｓ]\s*/g, " vs ").replace(/\s+(?:对|对抗)\s+/g, " vs ").split(/\s+vs\s+/i), a = i.length === 2 ? _a(i[0]) : null, o = i.length === 2 ? _a(i[1]) : null;
		if (!a || !o) return {
			kind: "invalid",
			reason: "对抗检定命令格式应为：对抗 <角色> <属性> vs <角色> <属性>"
		};
		let s = n.平局 ?? "";
		return {
			kind: "contest",
			left: a,
			right: o,
			difficulty: fa[n.难度 ?? "普通"] ?? 0,
			tieRule: /发起方(?:成功|胜)/.test(s) ? "initiator_win" : s === "平局" ? "tie" : "initiator_lose"
		};
	}
	return {
		kind: "invalid",
		reason: `无法识别的骰子命令：${t}`
	};
}
function ba(e, t) {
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
var xa = (e, t) => t ? e.replace(/<user>|\{\{user\}\}/gi, t) : e;
function Sa(e, t) {
	let n = null;
	try {
		n = e.getAttributeValue(t.name, t.attribute);
	} catch {
		n = null;
	}
	let r = Number(n);
	return n == null || n === "" || !Number.isFinite(r) ? null : r;
}
async function Ca(e, t, n = "") {
	let r = ya(e);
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
			let e = xa(r.actor.name, n), i = Sa(t, r.actor);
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
			let s = ba(o, i), c = Math.floor(i / pa[r.difficulty]), l = s.level >= r.difficulty ? s.name : s.level >= 0 ? `失败（${s.name}，未达${r.difficulty === 2 ? "极难" : "困难"}）` : s.name;
			return {
				ok: !0,
				line: `元叙事：${e}发起了【${r.actor.attribute}】检定，1d100=${o}，需≤${c}，【${l}】。`
			};
		}
		let e = xa(r.left.name, n), i = xa(r.right.name, n), a = Sa(t, r.left);
		if (a === null) return {
			ok: !1,
			reason: `未找到 ${e} 的属性「${r.left.attribute}」`
		};
		let o = Sa(t, r.right);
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
		let u = ba(c, a), d = ba(l, o), f = u.level > d.level ? "left" : u.level < d.level ? "right" : r.tieRule === "initiator_win" ? "left" : r.tieRule === "tie" ? "tie" : "right", p = f === "left" ? `${e}胜出` : f === "right" ? `${i}胜出` : "双方平局";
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
function wa(e, t) {
	let n = e.trim(), r = n && !/[。！？!?…]$/.test(n) ? `${n}。` : n;
	if (!t) return r;
	let i = `<${ua}>\n${t}\n</${ua}>`;
	return r ? `${r} ${i}` : i;
}
// src/host/acu.ts
var Ta = () => globalThis.AutoCardUpdaterAPI ?? null;
function Ea() {
	let e = Ta();
	if (typeof e?.exportTableAsJson != "function") return [];
	try {
		return Ge(e.exportTableAsJson());
	} catch {
		return [];
	}
}
function Da(e) {
	let t = Ta();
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
function Oa() {
	let e = [
		() => globalThis,
		() => globalThis.top,
		() => globalThis.parent
	];
	for (let t of e) try {
		let e = t()?.AcuDice;
		if (da(e)) return e;
	} catch {}
	return null;
}
// src/host/input.ts
var ka = "#send_textarea", Aa = "#send_but";
function ja(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function Ma(e, t, n = document) {
	let r = n.querySelector(ka);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(Aa);
		return t ? (ja(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return ja(r, e), { ok: !0 };
}
function Na(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var Pa = [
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
], Fa = Pa.flatMap((e) => [...e.tabs]), Z = P({
	open: !1,
	tab: "look",
	closeReader: !1
}), Ia = P(0), La = P(0), Ra = P(0), za = P(0);
function Ba(e = {}) {
	let t = Z.value;
	Z.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function Va() {
	let { closeReader: e } = Z.value;
	return Z.value = {
		...Z.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/reading/playback.ts
var Ha = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ua = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), Wa = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), Ga = Object.freeze({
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
}), Ka = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), qa = "stgal.playback";
function Ja() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var Ya = (e, t) => e.some(([e]) => e === t);
function Xa(e) {
	let t = e && typeof e == "object" ? e : {}, n = Ja();
	return {
		typeSpeed: Ya(Ha, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: Ya(Wa, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: Ya(Ka, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function Za(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(qa);
		return Xa(t ? JSON.parse(t) : null);
	} catch {
		return Ja();
	}
}
var Qa = P(Za());
function $a(e, t = globalThis.localStorage) {
	let n = Xa({
		...Qa.value,
		...e
	});
	Qa.value = n;
	try {
		t?.setItem(qa, JSON.stringify(n));
	} catch {}
	return n;
}
function eo(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function to(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function no(e, t) {
	let n = Ga[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function ro(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function io(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/sprite-probe.ts
var ao = 1500, oo = sn(/* @__PURE__ */ new Map()), so = /* @__PURE__ */ new Set();
async function co(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, ao))]), !t.naturalWidth || !t.naturalHeight) return {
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
			feet: O(_(e, 48, r)),
			head: Mt(e, 48, r),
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
function lo(e) {
	return e ? oo.get(e) || (so.has(e) || (so.add(e), co(e).then((t) => {
		oo.set(e, t);
	}).finally(() => so.delete(e))), null) : null;
}
// src/ui/sprite-stage.ts
var uo = "cubic-bezier(.2,.7,.3,1)", fo = 180;
function po() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function mo(e, t) {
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
function ho(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, o = B(() => (La.value, n.sprite)), s = () => !!r.skip.value || po(), c = B(() => t.current.value?.event ?? null), l = B(() => {
		let e = c.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), u = B(() => eo(c.value ?? void 0)), d = B(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), f = a === "nvl" ? t.nvlCast : t.cast, p = B(() => {
		let e = f.value, n = ii(a, e.length, a === "nvl" && t.nvlStacked.value);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: ai(n[t])
		}));
	});
	function h(e) {
		return p.value.find((t) => t.actor === e)?.x ?? null;
	}
	function g(e) {
		return ue(e, l.value, u.value, t.assets.aliasesOf(e));
	}
	let _ = B(() => {
		let e = o.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function v(e) {
		if (!e) return {};
		let r = h(e), i = d.value, s = i ? h(i) : null, c = g(e), l = xe(e), u = a === "nvl";
		La.value;
		let f = t.spriteImage(e), p = f?.group, m = lo(f?.baseUrl ?? null), _ = u ? t.nvlStacked.value || t.stageSize.value.height < 520 ? "compact" : "nvl" : "adv", v = o.value.plantFeet ? m?.feet ?? 0 : 0;
		return {
			...Ct(m, f?.author, p ? n.reader.frames[p.id] : void 0, n.reader.edges, _, o.value.plantFeet),
			"--stgal-seat-x": String(r ?? 50),
			"z-index": c === "speaker" ? "3" : c === "called" ? "2" : "1",
			"--igs-sprite-dim": ie(c, t.grade.value),
			"--igs-sprite-lean": `${r != null && e !== i ? T(r, s) : 0}deg`,
			"--igs-cast-breathe": `${l.period}s`,
			"--igs-cast-breathe-delay": `${l.delay}s`,
			"--igs-sprite-feet": String(v)
		};
	}
	function y(e) {
		let t = p.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	function b(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function x(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!o.value.motion.enterExit || s() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = we(r), a = ye(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: uo,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: uo,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function S(e, t) {
		x(e, !0, t);
	}
	function C(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), x(e, !1, t);
	}
	let w = [];
	function E() {
		for (let e of w) try {
			e.cancel();
		} catch {}
		w = [];
	}
	W(() => ({
		cursor: t.cursor.value,
		cast: f.value
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		E();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = c.value, a = l.value;
		if (!a || !i || s()) return;
		let u = !n.cast.includes(a), d = De({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: u
		}, o.value);
		if (!d) return;
		await V();
		let f = b(a);
		if (!f || f.hasAttribute("data-stgal-live2d")) return;
		let p = f.querySelector(".stgal-sprite-img") ?? f, h = d.type === "action" ? m[d.kind] : se, g = mo(p, h);
		d.type === "action" && f.setAttribute("data-igs-sprite-action", d.kind), g && (w.push(g), g.onfinish = () => {
			h.fill || f.removeAttribute("data-igs-sprite-action");
		});
	}), W(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), W(() => f.value.map((e) => ({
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
			await V();
			for (let e of n) {
				let t = b(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: fo,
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
	return W(() => p.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!o.value.motion.enterExit || s()) {
			O();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of p.value) {
			let n = b(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await V();
			for (let [t, n] of e) {
				let e = b(t);
				if (!e || typeof e.animate != "function") continue;
				D.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: uo,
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
	}), W(() => r.skip.value, (e) => {
		e && O();
	}), Fn(() => {
		E(), O();
	}), {
		sprite: o,
		seats: p,
		rootAttrs: _,
		spriteStyle: v,
		seatAttrs: y,
		tierOf: g,
		onEnter: S,
		onLeave: C
	};
}
// src/sound/sfx.ts
var go = .35, _o = .3, vo = .005, yo = .6, bo = .001, xo = 80, So = .04, Co = ["pointerdown", "keydown"], wo = null, To = null, Eo = null, Do = /* @__PURE__ */ new Map(), Oo = /* @__PURE__ */ new Set(), ko = -1e400;
function Ao() {
	if (To && To.state !== "closed") return To;
	let e = globalThis.AudioContext ?? globalThis.webkitAudioContext;
	if (!e) return null;
	try {
		To = new e({ latencyHint: "playback" });
	} catch {
		return null;
	}
	return Eo = null, Do.clear(), To;
}
function jo() {
	To?.state === "suspended" && document.visibilityState !== "hidden" && To.resume().catch(() => {});
}
function Mo() {
	document.visibilityState === "hidden" && No();
}
function No() {
	for (let e of [...Oo]) e.stop();
}
function Po(e) {
	if (!wo) {
		if (wo = e, e.sound.enabled) {
			let t = Ao();
			if (jo(), t && e.sound.typing.enabled) for (let n of ["dialogue", "narration"]) {
				let r = Pe[e.sound.typing[n]];
				"sample" in r && Wo(t, r.sample);
			}
		}
		for (let e of Co) document.addEventListener(e, jo, !0);
		document.addEventListener("visibilitychange", Mo);
	}
}
function Fo() {
	if (wo) {
		wo = null, No();
		for (let e of Co) document.removeEventListener(e, jo, !0);
		document.removeEventListener("visibilitychange", Mo);
	}
}
function Io(e) {
	return wo ? gt(wo.sound, e, {
		readerOpen: !0,
		hidden: document.visibilityState === "hidden",
		reducedMotion: po()
	}) : 0;
}
function Lo(e) {
	if (Eo) return Eo;
	let t = e.sampleRate || 44100;
	Eo = e.createBuffer(1, t, t);
	let n = Eo.getChannelData(0);
	for (let e = 0; e < n.length; e++) n[e] = Math.random() * 2 - 1;
	return Eo;
}
function Ro(e, t) {
	let n = e.createGain();
	return n.gain.value = t, n.connect(e.destination), n;
}
function zo(e, t, n, r, i, a = 1) {
	let o = [];
	for (let s of n) {
		let n = r + s.start, c = s.gain * i, l = s.attack ?? vo, u = e.createGain();
		u.gain.setValueAtTime(0, n), u.gain.linearRampToValueAtTime(c, n + l), u.gain.exponentialRampToValueAtTime(Math.max(1e-6, c * bo), n + s.duration), u.connect(t);
		let d = s.duration * (s.sweep ?? yo), f;
		if (s.wave === "noise") {
			let t = e.createBufferSource();
			t.buffer = Lo(e), t.loop = !0;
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
function Bo(e, t, n) {
	let r = Io(e);
	if (!(r > 0)) return null;
	let i = Ao();
	if (!i) return null;
	jo();
	let a = Ro(i, r), o = [], s = !1, c = null, l = { stop() {
		if (!s) {
			s = !0, c && clearTimeout(c), Oo.delete(l);
			for (let e of o) try {
				e.stop();
			} catch {}
			try {
				a.disconnect();
			} catch {}
		}
	} };
	Oo.add(l);
	let u = i.currentTime + .01;
	return Promise.resolve(t(i, a, u)).then((e) => {
		o = e, s ? l.stop() : c = setTimeout(() => {
			c = null, l.stop();
		}, (n + .2) * 1e3);
	}, () => l.stop()), l;
}
var Vo = (e) => e.reduce((e, t) => Math.max(e, t.start + t.duration), 0);
function Ho(e) {
	if (e === "hover") {
		let e = performance.now();
		if (e - ko < xo) return null;
		ko = e;
	}
	let n = $t[Zt(t.value)][e];
	return Bo("ui", (e, t, r) => zo(e, t, n, r, go), Vo(n));
}
function Uo(e) {
	let t = rt[e];
	return Bo("fx", (e, n, r) => zo(e, n, t, r, go), Vo(t));
}
function Wo(e, t) {
	let n = Do.get(t);
	return n || (n = fetch(`${Tt()}assets/audio/typewriter-${t}.ogg`).then((e) => e.ok ? e.arrayBuffer() : Promise.reject(Error(String(e.status)))).then((t) => e.decodeAudioData(t)).catch(() => null), Do.set(t, n)), n;
}
function Go(e, t, n) {
	let r = Be(e, t);
	if (!r.length || !wo) return null;
	let i = Pe[wo.sound.typing[n]];
	return Bo("typing", async (e, t, n) => {
		let a = () => 1 + (Math.random() * 2 - 1) * So;
		if ("partials" in i) return r.flatMap((r) => zo(e, t, i.partials, n + r / 1e3, _o, a()));
		let o = await Wo(e, i.sample);
		if (!o) return [];
		let s = n;
		return r.filter((t) => s + t / 1e3 > e.currentTime).map((n) => {
			let r = e.createBufferSource();
			return r.buffer = o, r.playbackRate.value = (i.rate ?? 1) * a(), r.connect(t), r.start(s + n / 1e3), r;
		});
	}, r[r.length - 1] / 1e3 + .3);
}
// src/ui/reader-store.ts
var Ko = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function qo(e) {
	return !e || !Ko.has(e.kind);
}
function Jo(e) {
	return Ni({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => zn(e),
			read: () => e.ctx().chatMetadata?.[_i],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[_i] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[_i] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function Yo(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var Xo = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", Zo = "已找回最接近的位置", Qo = "10/10";
function $o(e, t, n = Jo(e)) {
	let r = cn([]), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = (e) => i.get(e), c = P(-1), l = P(t.layout), u = P({
		width: 0,
		height: 0
	}), d = B(() => (za.value, dt(t.reader.autoLog, u.value.width))), f = B(() => d.value ? "log" : l.value), m = () => (za.value, t.reader.perTap), h = P(!0), g = Ur({ defaults: () => {
		La.value;
		let e = _.value;
		return t.defaultBackgrounds ? e : null;
	} }), _ = B(() => (La.value, g.packs.value, St({
		card: Hr(e),
		packs: g.worldviews(),
		manual: t.worldview
	}).id)), v = cn(/* @__PURE__ */ new Map()), y = P(0), b = P(0), S = P(null), C = P(0), w = !1, T = null, E = B(() => c.value >= 0 ? r.value[c.value] ?? null : null), D = B(() => di(r.value)), O = B(() => fi(r.value, c.value, s, -1, D.value)), te = B(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), ne = (e) => {
		let t = O.value;
		return t ? mi(D.value, t.floor, e, (e) => te.value.has(e)) : -1;
	}, ie = B(() => (O.value?.page ?? 0) <= 0), ae = B(() => !O.value || O.value.page >= O.value.total - 1), oe = B(() => ne(-1) >= 0), se = B(() => ne(1) >= 0);
	function ce() {
		if (!w) return;
		let t = fi(r.value, c.value, s, Rn(e), D.value);
		t && (n.note({
			...t,
			streaming: t.floor === Rn(e)
		}), b.value++);
	}
	function le() {
		w = !0;
	}
	let ue = B(() => be(r.value, c.value)), fe = B(() => tn(r.value, c.value) < 0), pe = B(() => a(r.value, c.value) < 0), me = B(() => ti(u.value.width, u.value.height)), he = B(() => r.value.map((e) => e.event)), ge = B(() => ni(he.value, me.value)), _e = B(() => ge.value[c.value] ?? []), ve = B(() => ni(he.value, "nvl")), ye = B(() => ve.value[c.value] ?? []), xe = B(() => {
		let { width: e, height: t } = u.value;
		return e > 0 && (e < 560 || t >= e);
	}), Se = [], Ce = P(0);
	function we(e) {
		let t = e.event;
		if (t.kind !== "say" && t.kind !== "thought") return "center";
		let n = ve.value[e.index], r = ii("nvl", n.length, xe.value)[n.indexOf(t.character)], i = r === void 0 ? "center" : ai(r);
		return u.value.width ? Se[e.index] ??= i : i;
	}
	let Te = B(() => r.value.filter(ee)), Ee = B(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= c.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || tr(n.character)
			});
		}
		return e;
	});
	function De(e) {
		if (!e) return null;
		let t = Ee.value.get(e);
		return g.sprite(e, t?.mood ?? "", t?.outfit ?? "");
	}
	function Oe(e) {
		return De(e)?.url ?? null;
	}
	function ke(e, t) {
		let n = Ee.value.get(e)?.outfit ?? "", { url: r, group: i, baseUrl: a, author: o } = g.sprite(e, t, n), s = !!(r && t && r !== g.sprite(e, "", n).url);
		return {
			url: r,
			outfit: i?.outfit ?? n,
			own: s,
			baseUrl: a,
			author: o
		};
	}
	let Ae = {
		url: null,
		timed: !1,
		scene: p
	}, je = B(() => {
		let e = g.background(ue.value);
		return e.pending || (Ae = {
			url: e.url,
			timed: e.timed,
			scene: ue.value
		}), Ae;
	}), Me = B(() => je.value.url), Ne = B(() => {
		La.value;
		let e = je.value;
		return k({
			settings: t.scene.grade,
			...e.scene,
			timedBackground: e.timed
		});
	});
	function Pe(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: v.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function Fe(t) {
		let n = Pe(t);
		if (!n) return null;
		y.value;
		let r = $n(e, n);
		return {
			target: n,
			url: r ? Yn(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Zn.get(Vn(n)) ?? null
		};
	}
	async function Ie(n) {
		let i = Pe(n);
		if (i) try {
			await Kn(e, t, i, si(r.value, n.index));
		} finally {
			y.value++;
		}
	}
	let Le = cn(null);
	function Re(e, t, n) {
		let i = r.value[e];
		Le.value = {
			index: e,
			from: t,
			fresh: n && !!i && !Lt(i)
		};
	}
	function ze(e, t = !1) {
		e < 0 || e >= r.value.length || (le(), S.value = null, Ut.value = -1, Wt.value = -1, Gt.value = null, Re(e, c.value, t), c.value = e, h.value = tn(r.value, e) < 0, ce());
	}
	function Be() {
		return f.value === "log" ? re(r.value, c.value, m()) : tn(r.value, c.value);
	}
	function Ve(e = !1) {
		let t = Be();
		t >= 0 ? (ze(t, !0), e || Ho("page")) : (le(), h.value = !0);
	}
	function He() {
		let e = f.value === "log" ? A(r.value, c.value, m()) : a(r.value, c.value);
		e >= 0 && (ze(e), Ho("page")), h.value = !1;
	}
	function Ue() {
		let e = ne(-1);
		e >= 0 && ze(pi(D.value, e, "first"));
	}
	function We() {
		let e = ne(1);
		e >= 0 && ze(pi(D.value, e, "first"));
	}
	function Ge() {
		let e = O.value;
		e && ze(pi(D.value, e.floor, "first"));
	}
	function Ke() {
		let e = O.value;
		e && ze(pi(D.value, e.floor, "last"));
	}
	function qe() {
		ze(de(r.value)), h.value = !0;
	}
	function Ye() {
		let e = S.value;
		e && ze(e.index);
	}
	function Xe() {
		S.value && (S.value = null, le(), ce());
	}
	function Ze(n) {
		l.value = n, t.layout = n, j(e);
	}
	async function Qe() {
		await g.load(Vr(e));
		let t = await Ln(e), a = fi(r.value, c.value, s, Rn(e), D.value), l = zn(e), u = l !== T, d = v.value;
		v.value = new Map(t.map((e) => [e.index, e.swipeId]));
		let f = [...t].reverse().find((e) => !e.isSystem);
		Rt.value = f ? {
			index: f.index,
			isUser: f.isUser
		} : null, Bt.value = Rn(e) >= 0 || Na(), Vt.value = Ea(), i = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), o = new Map(t.map((e) => [e.index, ea(e.sendDate)])), y.value++;
		let p = t.filter((e) => !e.isSystem).map((e) => {
			let t = Bn(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = g.canonicalName(e.character));
			return t;
		}), m = x(p), _ = 0;
		if (!u) for (; _ < Se.length && _ < m.length;) {
			let e = r.value[_], t = m[_];
			if (e.floor !== t.floor || d.get(e.floor) !== v.value.get(t.floor) || e.event.kind !== t.event.kind) break;
			let n = t.event;
			if (n.kind === "scene" && e.event.kind === "scene" && e.event.location !== n.location || (n.kind === "say" || n.kind === "thought") && (e.event.kind === "say" || e.event.kind === "thought") && (e.event.character !== n.character || !n.text.startsWith(e.event.text))) break;
			_++;
		}
		if (Se.length = _, u) {
			Ce.value++, T = l, Ht.value = "", Ut.value = -1, w = !1, h.value = !0, n.open(l);
			let e = Wi(l);
			if (e && n.replace(e.seed), b.value++, C.value++, r.value = m, Le.value = null, c.value = de(m), e) {
				let t = hi(m, e.pos, s, D.value);
				t.index >= 0 ? ze(t.index) : le(), rt(Fi);
				return;
			}
			$e();
			return;
		}
		r.value = m;
		let S = de(m), E = m[S];
		if (h.value && E && (!a || E.floor > a.floor)) {
			ze(pi(D.value, E.floor, "first"), !0);
			return;
		}
		let O = hi(m, a, s, D.value), ee = O.index >= 0 ? O.index : S;
		ee !== c.value && (Le.value = null), c.value = ee, h.value && (h.value = ee === S, ce());
	}
	function $e() {
		S.value = null;
		let e = n.last(), t = hi(r.value, e, s, D.value), i = O.value?.floor ?? -1;
		t.index < 0 || i < 0 ? le() : t.floor >= i ? (Le.value = null, c.value = t.index, h.value = tn(r.value, t.index) < 0, le()) : S.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function et() {
		n.flush();
	}
	let tt = P(null), nt = 0;
	function rt(e) {
		tt.value = {
			id: ++nt,
			text: e
		};
	}
	let it = P("");
	function at(e = "floors") {
		it.value = e;
	}
	function ot() {
		it.value = "";
	}
	function st(e) {
		e < 0 || (ot(), ze(e));
	}
	function ct() {
		let t = E.value;
		if (!t) return "";
		for (let n = c.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = Pe(i), o = a ? $n(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return g.backgroundRef(ue.value);
	}
	function lt() {
		let t = O.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === Rn(e) ? "" : t.hash,
			thumb: ct(),
			place: ue.value.location,
			swipe: v.value.get(t.floor) ?? null
		} : null;
	}
	let ut = B(() => (C.value, n.quick())), ft = B(() => (C.value, n.slots()));
	function pt() {
		C.value++, b.value++;
	}
	function mt() {
		let e = lt(), t = e ? n.quickSave(e) : null;
		return pt(), rt(t?.ok ? `已快速存档：${Yo(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function gt(e) {
		let t = lt();
		if (!t) return rt("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return pt(), r.ok ? rt(e ? `已覆盖：${r.slot.name || Yo(r.slot)}` : `已存档：${Yo(r.slot)}`) : rt(r.reason === "full" ? `档位已满（${Qo}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function _t(e, t) {
		let r = n.renameSlot(e, t);
		return pt(), r;
	}
	function vt(e) {
		let t = n.removeSlot(e);
		return pt(), t && rt("已删除存档"), t;
	}
	function yt(e) {
		if (!e) return rt("还没有快速存档"), !1;
		let t = hi(r.value, e, s, D.value);
		if (t.index < 0) return rt("当前聊天没有可演出的内容"), !1;
		st(t.index);
		let n = [];
		t.reason !== "exact" && n.push(Zo);
		let i = v.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(Xo), n.length && rt(n.join("；")), !0;
	}
	function bt() {
		return yt(n.quick());
	}
	let xt = P(!1);
	async function Ct(t, r = !1) {
		xt.value = !0;
		try {
			let i = await Ui(t, {
				host: e,
				data: () => n.data(),
				useCurrentSwipe: r
			});
			return i.ok && ot(), i;
		} finally {
			xt.value = !1;
		}
	}
	function wt(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function Tt(e) {
		return e ? e.startsWith("cg:") ? Yn(e.slice(3)) : g.imageUrl(e).url : null;
	}
	let Dt = B(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: o.get(i.floor) ?? ""
		}));
		return e;
	}), Ot = null, kt = /* @__PURE__ */ new Map();
	function At(e) {
		Ot !== r.value && (kt.clear(), Ot = r.value);
		let t = kt.get(e);
		if (t) return t;
		let n = D.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = Gi(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return kt.set(e, s), s;
	}
	function jt(e) {
		return (D.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...Gi(n)
			};
		});
	}
	function Mt(e) {
		return b.value, n.floorState(e);
	}
	function Nt(e) {
		b.value;
		let t = (D.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let Pt = B(() => (b.value, ca(Dt.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function Ft(e, t = 0) {
		let n = D.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function It(e) {
		let t = Dt.value, i = -1;
		if (e === "resume") i = S.value?.index ?? hi(r.value, n.last(), s, D.value).index;
		else if (e === "first") i = t.length ? Ft(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? Ft(t[t.length - 1].floor) : -1;
		else {
			let e = Pt.value;
			e != null && (i = Ft(e, Nt(e)));
		}
		return i < 0 ? !1 : (st(i), !0);
	}
	function Lt(e) {
		b.value;
		let t = D.value.get(e.floor), r = t ? t.indexOf(e.index) : -1;
		return r >= 0 && n.isPageRead(e.floor, r);
	}
	let Rt = cn(null), Bt = P(!1), Vt = cn([]), Ht = P(""), Ut = P(-1), Wt = P(-1), Gt = cn(null), qt = B(() => {
		Ra.value;
		let e = O.value;
		return e ? ht({
			steps: r.value,
			floor: e.floor,
			rawText: i.get(e.floor),
			settings: t.choices,
			table: e.floor === Rt.value?.index ? Vt.value : [],
			inventory: nr.value?.inventory ?? []
		}) : null;
	});
	function Jt(e) {
		let t = [
			...e.options,
			...e.quick,
			...e.items.map((e) => e.name)
		];
		return `${e.floor}:${v.value.get(e.floor) ?? 0}:${t.join("")}`;
	}
	let Yt = B(() => {
		let e = qt.value, t = O.value, n = Rt.value;
		return !e || !t || !n || !zt({
			floor: t.floor,
			atFloorEnd: ae.value,
			latestFloor: n.index,
			latestIsUser: n.isUser,
			generating: Bt.value
		}) || Ht.value === Jt(e) || Ut.value === c.value ? null : e;
	}), Xt = B(() => Yt.value ? Et(Yt.value) : []), Zt = B(() => Kt(_e.value, String(e.ctx().name1 ?? "")));
	function Qt() {
		return Yt.value ? (Wt.value = -1, Gt.value ? (Gt.value = null, !0) : (Ut.value = c.value, !0)) : !1;
	}
	function $t(e) {
		let t = Xt.value.length;
		return !t || Gt.value ? !!t : (Wt.value = Wt.value < 0 ? e > 0 ? 0 : t - 1 : (Wt.value + e + t) % t, !0);
	}
	function en(e, n, r = !1) {
		let i = r ? "fill" : t.choices.clickAction, a = Ma(n, i);
		return a.ok ? (Ht.value = Jt(e), Wt.value = -1, Gt.value = null, i === "fill" && rt(r ? "已填入输入框，补上要交给的人再发送" : "已填入酒馆输入框"), !0) : (rt(`选项没有发出：${a.reason}`), !1);
	}
	async function nn(t, n, r) {
		let i = `${n} ${r}`, a = Oa();
		if (!a) {
			rt("骰子系统未就绪，已按原命令发送"), en(t, i);
			return;
		}
		Ht.value = Jt(t);
		let o = await Ca(r, a, String(e.ctx().name1 ?? ""));
		o.ok ? en(t, wa(n, o.line)) : (rt(`检定未执行：${o.reason}，已按原命令发送`), en(t, i));
	}
	function rn(e) {
		let t = Yt.value, n = Xt.value[e];
		return !t || !n || Gt.value ? !1 : n.kind === "items" ? (Ho("confirm"), Gt.value = { item: null }, Wt.value = -1, !0) : (Ho("confirm"), n.kind === "option" && n.dice ? (nn(t, n.text, n.dice), !0) : en(t, n.text));
	}
	function an(e) {
		Yt.value && (Ho("confirm"), Gt.value = e === null && !Gt.value?.item ? null : { item: e });
	}
	function on(e, t = "") {
		let n = Yt.value, r = Gt.value?.item;
		return !n || !r ? !1 : (Ho("confirm"), en(n, Je(e, r, t), e === "give" && !t));
	}
	return {
		steps: r,
		cursor: c,
		layout: f,
		chosenLayout: l,
		autoLog: d,
		stageSize: u,
		follow: h,
		arrival: Le,
		current: E,
		scene: ue,
		cast: _e,
		castCapacity: me,
		nvlCast: ye,
		nvlStacked: xe,
		visibleSteps: Te,
		nvlSide: we,
		chatEpoch: Ce,
		atEnd: fe,
		atStart: pe,
		position: O,
		atFloorStart: ie,
		atFloorEnd: ae,
		hasPrevTurn: oe,
		hasNextTurn: se,
		assets: g,
		worldview: _,
		looks: Ee,
		spriteImage: De,
		spriteUrl: Oe,
		avatarImage: ke,
		backgroundUrl: Me,
		grade: Ne,
		cgView: Fe,
		generateCgAt: Ie,
		go: ze,
		next: Ve,
		nextTarget: Be,
		prev: He,
		prevTurn: Ue,
		nextTurn: We,
		firstPage: Ge,
		lastPage: Ke,
		jumpToEnd: qe,
		setLayout: Ze,
		refresh: Qe,
		progress: n,
		readVersion: b,
		resumeOffer: S,
		acceptResume: Ye,
		dismissResume: Xe,
		flushProgress: et,
		isStepRead: Lt,
		notice: tt,
		notify: rt,
		indexTab: it,
		openIndex: at,
		closeIndex: ot,
		jumpTo: st,
		quickSlot: ut,
		saveSlots: ft,
		saveInput: lt,
		indexFloors: Dt,
		floorSummary: At,
		recallLines: jt,
		floorState: Mt,
		farUnreadFloor: Pt,
		floorStart: Ft,
		indexJump: It,
		pagesByFloor: D,
		quickSave: mt,
		quickLoad: bt,
		saveToSlot: gt,
		renameSlot: _t,
		removeSlot: vt,
		loadSlot: yt,
		thumbUrl: Tt,
		rewind: Ct,
		rewinding: xt,
		floorRewindTarget: wt,
		latestFloor: Rt,
		generating: Bt,
		tableChoices: Vt,
		choiceSet: qt,
		choices: Yt,
		entries: Xt,
		giveTo: Zt,
		itemPanel: Gt,
		choiceFocus: Wt,
		collapseChoices: Qt,
		moveChoiceFocus: $t,
		choose: rn,
		openItem: an,
		itemAction: on
	};
}
// src/ui/playback.ts
var es = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), ts = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function ns(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? ts, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = P(null), s = null, c = 0, l = 0, u = null;
	function d() {
		s != null && i.clear(s), s = null, u?.stop(), u = null;
	}
	function f() {
		return eo(t.current.value?.event);
	}
	function p() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = to(f()), r = ro(i.now() - c, l, n);
		r >= n ? (o.value = null, u = null) : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(p, Math.max(16, l)));
	}
	function m() {
		d(), o.value = null;
		let e = t.current.value;
		l = Ua[Qa.value.typeSpeed], e && l > 0 && !y.value && !a() && (to(eo(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, u = Go(eo(e.event), l, e.event.kind === "narration" ? "narration" : "dialogue"), s = i.set(p, Math.max(16, l))));
	}
	function h() {
		return o.value ? (d(), o.value = null, !0) : !1;
	}
	function g(e) {
		let t = eo(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : io(t, n.shown);
	}
	let _ = B(() => o.value !== null && o.value.index === t.cursor.value), v = P(!1), y = P(""), b = P(""), x = null, S = null, C = -1;
	function w() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? Rn(n) >= 0 ? "generating" : "end" : "" : "hidden";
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
		let r = no(Qa.value.autoSpeed, to(f())) - (n - S);
		if (r > 0) return T(Math.min(200, r));
		S = null, t.next(), T(60);
	}
	function ee() {
		let e = w();
		if (e) {
			let n = y.value;
			k(), e === "end" || e === "generating" ? t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读") : e === "choice" && t.notify("已停在选项处");
			return;
		}
		let n = t.steps.value, r = t.nextTarget();
		if (r < 0) {
			k();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (C = r, t.next(!0), a && y.value === "read") {
			k();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else T(45);
	}
	function te() {
		v.value ? (v.value = !1, E()) : (k(), v.value = !0, S = null, T(0));
	}
	function ne(t) {
		e.hold?.release(), v.value = !1, E(), h(), y.value = t, T(0);
	}
	function k() {
		y.value && (y.value = "", E(), v.value && T(0));
	}
	function re(e = Qa.value.skipMode) {
		y.value === e ? k() : ne(e);
	}
	function ie() {
		y.value ? k() : e.hold?.release() || h() || t.next();
	}
	let ae = W(() => t.cursor.value, (e) => {
		S = null, y.value && e !== C && k(), m();
	}, { flush: "sync" }), oe = W(() => Qa.value.typeSpeed, (e) => {
		Ua[e] <= 0 && h();
	});
	function A() {
		ae(), oe(), d(), E(), v.value = !1, y.value = "";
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
		toggleAuto: te,
		toggleSkip: re,
		startSkip: ne,
		stopSkip: k,
		advance: ie,
		dispose: A
	};
}
// src/ui/shortcuts.ts
var rs = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), is = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), as = Object.freeze([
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
		keys: rs,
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
]), os = new Map(as.flatMap((e) => e.keys.map((t) => [t, e.action]))), ss = {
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
function cs(e) {
	return e.split("+").map((e) => ss[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function ls(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function us(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (ls(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = os.get(i) ?? null;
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
}), ds = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), $ = P(null);
function fs(e) {
	return $.value?.draft ?? e.adjust;
}
function ps(e) {
	$.value = {
		draft: JSON.parse(JSON.stringify(e.reader.adjust)),
		pick: null
	};
}
function ms(e, t, n) {
	let r = $.value;
	r && ($.value = null, n && (t.reader = {
		...t.reader,
		adjust: r.draft
	}, j(e), za.value++));
}
function hs(e, t) {
	$.value ? ms(e, t, !0) : ps(t);
}
function gs(e, t) {
	let n = $.value;
	if (!n) return;
	let r = d(n.draft, e)?.adjust ?? {
		x: 0,
		y: 0,
		z: 1
	};
	n.draft = {
		...n.draft,
		[e.own]: he({
			...r,
			...t(r)
		})
	}, n.pick = e;
}
function _s() {
	let e = $.value;
	if (!e?.pick) return;
	let t = d(e.draft, e.pick);
	if (!t) return;
	let { [t.key]: n, ...r } = e.draft;
	e.draft = r;
}
// src/ui/toolbar/buttons.ts
var vs = (e) => () => e, ys = (e) => () => e, bs = [
	{
		id: "first-turn",
		title: vs("目录（续读、跳到某楼、回想、存档）"),
		icon: ys(Q.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: vs("上一轮"),
		icon: ys(Q.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: vs("第一页"),
		icon: ys(Q.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: vs("上一页"),
		icon: ys(Q.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: vs("下一页"),
		icon: ys(Q.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: vs("最后一页"),
		icon: ys(Q.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: vs("下一轮"),
		icon: ys(Q.nextTurn),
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
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Qa.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: ys(ds.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: vs("快速存档"),
		icon: ys(Q.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: ys(Q.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: vs("CG 图库"),
		icon: ys(ds.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? ds.hideOn : Q.hide,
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
		icon: vs(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? ds.fullscreenExit : ds.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: vs("对话框皮肤"),
		icon: ys(ds.skin)
	},
	{
		id: "profile",
		title: vs("人物资料"),
		icon: ys(ds.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "sprite-edit",
		title: () => $.value ? "保存头像取景" : "调整立绘（拖动、缩放纵向头像的取景）",
		icon: ys(Q.spriteEdit),
		available: ({ store: e }) => e.layout.value === "log",
		pressed: () => $.value !== null,
		run: ({ host: e, settings: t }) => hs(e, t)
	},
	{
		id: "settings",
		title: vs("设置"),
		icon: ys(Q.settings),
		pressed: () => Z.value.open,
		run: () => Z.value.open ? void Va() : Ba()
	}
];
for (let e of bs) if (!Le.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var xs = new Map(bs.map((e) => [e.id, e]));
function Ss(e, t) {
	let n = xs.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Cs = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function ws(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ts(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${ws(n)}</option>`;
	return t(le, "跟随皮肤") + Pt.map((e) => t(e.key, e.label)).join("");
}
function Es(e) {
	let t = e.theme, n = st.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${ws(e.name)}</option>`).join("");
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
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${ws(Re(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${Ts(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${Ts(t.textFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${t.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${t.spriteHeight}%</span>
        </div>
        </details>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内，排在皮肤之后）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${ws(t.customCss)}</textarea>
        </details>
    `;
}
function Ds(e, t, n) {
	t.theme = xt({
		...t.theme,
		...n
	}), Xe(t.theme), j(e);
}
function Os(e, t, n) {
	let r = (e) => Ds(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", Re(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var ks = [
	"id",
	"aria-label",
	"data-act"
], As = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], js = [
	"id",
	"title",
	"data-act"
], Ms = ["innerHTML"], Ns = ["aria-label", "value"], Ps = ["value", "title"], Fs = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], Is = ["title"], Ls = { "aria-hidden": "true" }, Rs = ["value"], zs = ["value"], Bs = /* @__PURE__ */ K({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let n = e, r = B(() => xs.get(n.id)), i = B(() => r.value.title(n.ctx)), a = B(() => r.value.pressed?.(n.ctx)), o = B(() => r.value.disabled?.(n.ctx) ?? !1), s = [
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
			let { host: t, settings: r } = n.ctx;
			Ds(t, r, { skin: e.target.value });
		}
		return (n, l) => (X(), G(J, null, [r.value.kind === "layout" ? (X(), G("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: N(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": i.value,
			"data-act": e.id
		}, [(X(), G(J, null, R(s, (t) => q("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: o.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, F(t.label), 9, As)), 64))], 10, ks)) : r.value.kind === "skin" ? (X(), G("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: N(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: i.value,
			"data-act": e.id
		}, [q("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: r.value.icon(e.ctx)
		}, null, 8, Ms), q("select", {
			class: "stgal-skin-switch",
			"aria-label": i.value,
			value: M(t),
			onChange: c,
			onKeydown: l[0] ||= L(() => {}, ["stop"])
		}, [(X(!0), G(J, null, R(M(st), (e) => (X(), G("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, F(e.name), 9, Ps))), 128))], 40, Ns)], 10, js)) : (X(), G("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: N(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: i.value,
			"aria-label": i.value,
			"aria-pressed": a.value,
			disabled: o.value,
			onClick: l[1] ||= (t) => r.value.run?.(e.ctx),
			innerHTML: r.value.icon(e.ctx)
		}, null, 10, Fs)), e.id === "fullscreen" && e.ctx.fullscreen.active.value ? (X(), G("label", {
			key: 3,
			class: "igs-icon-btn igs-bar-skin stgal-direction",
			title: `全屏方向：${M(wn)[e.ctx.fullscreen.orientation.direction.value]}`
		}, [q("span", Ls, F(e.ctx.fullscreen.orientation.direction.value === "auto" ? "方向" : M(wn)[e.ctx.fullscreen.orientation.direction.value]), 1), q("select", {
			"aria-label": "全屏方向",
			value: e.ctx.fullscreen.orientation.direction.value,
			onChange: l[2] ||= (t) => e.ctx.fullscreen.orientation.choose(t.target.value),
			onKeydown: l[3] ||= L(() => {}, ["stop"])
		}, [(X(!0), G(J, null, R(M(wn), (e, t) => (X(), G("option", {
			key: t,
			value: t
		}, F(e), 9, zs))), 128))], 40, Rs)], 8, Is)) : H("", !0)], 64));
	}
}), Vs = ["data-stgal-cg-slot", "data-stgal-cg-state"], Hs = ["src", "title"], Us = {
	key: 1,
	class: "stgal-cg-status"
}, Ws = /* @__PURE__ */ K({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = P(""), r = B(() => t.store.cgView(t.step)), i = B(() => {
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
		return (t, n) => (X(), G("div", {
			class: N(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (X(), G("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Hs)) : H("", !0), i.value === "done" ? e.variant === "stage" ? (X(), G("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: L(o, ["stop"])
		}, "↻")) : H("", !0) : (X(), G("div", Us, [q("span", null, F(a.value), 1), i.value === "empty" || i.value === "error" ? (X(), G("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: L(o, ["stop"])
		}, F(i.value === "error" ? "重试" : "生成插图"), 1)) : H("", !0)]))], 10, Vs));
	}
}), Gs = ["data-stgal-item"], Ks = { class: "stgal-item-icon" }, qs = ["src"], Js = { key: 1 }, Ys = { class: "stgal-item-info" }, Xs = { class: "stgal-item-title" }, Zs = { key: 0 }, Qs = {
	key: 0,
	class: "stgal-item-note"
}, $s = ["disabled"], ec = {
	key: 2,
	class: "stgal-item-error"
}, tc = /* @__PURE__ */ K({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = P(!1), r = P(""), i = B(() => (or.value, sr.value?.url(t.item.name) ?? null)), a = B(() => !!sr.value && !or.value[t.item.name]);
		async function o() {
			if (sr.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await sr.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (X(), G("div", {
			class: N(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [q("div", Ks, [i.value ? (X(), G("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, qs)) : (X(), G("span", Js, "🎁"))]), q("div", Ys, [
			q("div", Xs, [
				s[0] ||= U("获得 ", -1),
				q("b", null, F(e.item.name), 1),
				s[1] ||= U(),
				e.item.count > 1 ? (X(), G("span", Zs, "×" + F(e.item.count), 1)) : H("", !0)
			]),
			e.item.note ? (X(), G("div", Qs, F(e.item.note), 1)) : H("", !0),
			a.value ? (X(), G("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: L(o, ["stop"])
			}, F(n.value ? "正在画…" : "画物品图"), 9, $s)) : H("", !0),
			r.value ? (X(), G("div", ec, "出图失败：" + F(r.value), 1)) : H("", !0)
		])], 10, Gs));
	}
}), nc = ["data-stgal-challenge", "data-phase"], rc = { class: "stgal-challenge-info" }, ic = { class: "stgal-challenge-title" }, ac = { class: "stgal-challenge-meta" }, oc = { key: 0 }, sc = { key: 1 }, cc = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, lc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, uc = {
	key: 2,
	class: "stgal-challenge-outcome"
}, dc = /* @__PURE__ */ K({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = B(() => (cr.value, lr.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = B(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			lr.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (X(), G("div", {
			class: N(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= q("div", { class: "stgal-challenge-icon" }, "⚔", -1), q("div", rc, [
			q("div", ic, [r[0] ||= U("挑战 ", -1), q("b", null, F(e.challenge.event), 1)]),
			q("div", ac, [e.challenge.domain ? (X(), G("span", oc, F(e.challenge.domain), 1)) : H("", !0), e.challenge.difficulty ? (X(), G("span", sc, "难度：" + F(e.challenge.difficulty), 1)) : H("", !0)]),
			n.value?.phase === "settled" ? (X(), G("div", cc, "结果：" + F(n.value.outcome), 1)) : n.value?.phase === "pending" ? (X(), G("div", lc, "已打完（" + F(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (X(), G("div", uc, "扩展更新后这局无法继续，只能重打")) : H("", !0),
			i.value ? (X(), G("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: L(a, ["stop"])
			}, F(i.value), 1)) : H("", !0)
		])], 10, nc));
	}
}), fc = ["data-phase"], pc = { class: "stgal-challenge-info" }, mc = { class: "stgal-challenge-meta" }, hc = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, gc = {
	key: 1,
	class: "stgal-challenge-outcome"
}, _c = {
	key: 2,
	class: "stgal-challenge-outcome"
}, vc = {
	key: 3,
	class: "stgal-challenge-outcome"
}, yc = /* @__PURE__ */ K({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = B(() => (ur.value, dr.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = B(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = B(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			dr.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (X(), G("div", {
			class: N(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= q("div", { class: "stgal-challenge-icon" }, "🀄", -1), q("div", pc, [
			r[0] ||= q("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			q("div", mc, [q("span", null, "对手：" + F(a.value), 1)]),
			n.value?.phase === "settled" ? (X(), G("div", hc, "结果：" + F(n.value.note), 1)) : n.value?.phase === "pending" ? (X(), G("div", gc, "已打完（" + F(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (X(), G("div", _c, F(n.value.note), 1)) : n.value?.phase === "stale" ? (X(), G("div", vc, "扩展更新后这局无法继续，只能重开")) : H("", !0),
			i.value ? (X(), G("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: L(o, ["stop"])
			}, F(i.value), 1)) : H("", !0)
		])], 10, fc));
	}
});
// src/modules/live2d/frame.ts
function bc(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + xc.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function xc(e) {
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
var Sc = ["srcdoc", "data-stgal-live2d-ready"], Cc = 45e3, wc = /* @__PURE__ */ K({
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
		let n = e, r = t, i = P(null), a = P(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = bc(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return An(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Cc), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), W(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), Fn(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (X(), G("iframe", {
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
		}, null, 10, Sc));
	}
});
// src/skins/slice-scale.ts
function Tc(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Ec(e) {
	let t = () => Tc(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var Dc = ["data-stgal-grade"], Oc = ["data-stgal-transition", "data-stgal-grade"], kc = ["data-stgal-grade"], Ac = 1500, jc = /* @__PURE__ */ K({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = Pn(Cs).ctx, r = B(() => (La.value, n.settings.scene)), a = cn({
			url: t.store.backgroundUrl.value,
			ghost: null,
			token: 0
		}), o = t.store.scene.value.location;
		W(() => [
			t.store.backgroundUrl.value,
			t.store.scene.value.location,
			t.store.grade.value
		], ([e, t], i) => {
			if (e === a.value.url) return;
			let s = !!t && t === o;
			o = t;
			let c = !!n.playback.skip.value || po(), l = me({
				settings: r.value,
				from: a.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			a.value = en(a.value, e, l, i?.[2] ?? null), a.value.ghost && p(a.value.ghost.token, e);
		});
		let s = B(() => r.value.grade.enabled), c = (e) => ({
			"data-stgal-grade": s.value ? e?.key ?? "" : void 0,
			style: i(e)
		}), l = P(null), d = P(null);
		function f(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, Ac))]);
		}
		async function p(e, t) {
			await V(), await f(t);
			let n = a.value.ghost, r = l.value;
			if (!n || n.token !== e || !r) return;
			let i = [];
			for (let e of u(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? d.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					i.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(i.map((e) => e.finished)).catch(() => null), a.value = Ve(a.value, e);
		}
		let m = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (X(), G(J, null, [q("div", {
			class: N(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [a.value.url ? (X(), G("div", {
			key: 0,
			class: N(["stgal-bg-img", `stgal-${e.variant}-bg`]),
			"data-stgal-grade": c(e.store.grade.value)["data-stgal-grade"],
			style: I({
				backgroundImage: m(a.value.url),
				...c(e.store.grade.value).style
			})
		}, null, 14, Dc)) : H("", !0), a.value.ghost ? (X(), G("div", {
			key: a.value.ghost.token,
			ref_key: "ghostEl",
			ref: l,
			class: N(["stgal-bg-ghost", [`stgal-${e.variant}-bg`, { "stgal-bg-img": a.value.ghost.choice.effect !== "blinds" }]]),
			"data-stgal-transition": a.value.ghost.choice.effect,
			"data-stgal-grade": c(a.value.ghost.grade)["data-stgal-grade"],
			style: I({
				...a.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: m(a.value.ghost.url) },
				...c(a.value.ghost.grade).style
			})
		}, [a.value.ghost.choice.effect === "blinds" ? (X(!0), G(J, { key: 0 }, R(M(8), (e) => (X(), G("div", {
			key: e,
			class: "stgal-bg-stripe stgal-bg-img",
			"data-stgal-grade": c(a.value.ghost.grade)["data-stgal-grade"],
			style: I({
				backgroundImage: m(a.value.ghost.url),
				clipPath: M(Xt)(e - 1)
			})
		}, null, 12, kc))), 128)) : H("", !0)], 14, Oc)) : H("", !0)], 2), a.value.ghost?.choice.effect === "black" ? (X(), G("div", {
			key: `c${a.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: d,
			class: N(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : H("", !0)], 64));
	}
}), Mc = {
	key: 0,
	class: "stgal-adv-scene"
}, Nc = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], Pc = ["src", "alt"], Fc = { key: 2 }, Ic = {
	key: 5,
	class: "igs-dialog-layer"
}, Lc = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], Rc = {
	key: 0,
	class: "igs-speaker"
}, zc = ["data-igs-wait", "data-igs-typewriter"], Bc = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Vc = ["data-igs-align"], Hc = /* @__PURE__ */ K({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let n = e, r = Pn(Cs), i = r.ctx.dialogHidden, a = B(() => r.placement.value.dialog), o = B(() => r.align.value === "auto" ? void 0 : r.align.value), s = r.ctx.playback, c = P(null), l = ho({
			store: n.store,
			settings: r.ctx.settings,
			playback: s,
			root: c,
			layout: "adv"
		}), u = l.seats;
		function d() {
			i.value ? i.value = !1 : s.advance();
		}
		let f = B(() => n.store.current.value), p = B(() => n.store.scene.value), m = B(() => {
			let e = f.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), h = B(() => s.typedParts(f.value)), g = B(() => s.isTyping.value), _ = B(() => t.value), v = P(null);
		W([v, _], ([e], t, n) => {
			let r = c.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = Ec(e), a = () => {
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
		let b = P(/* @__PURE__ */ new Set()), x = P(null), S = B(() => {
			let e = f.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (x.value = e.character), x.value;
		});
		function C(e) {
			let t = fr.value;
			if (!t || !e || e !== S.value || b.value.has(e)) return null;
			let r = t.binding(e);
			return r ? {
				provider: t,
				binding: r,
				action: t.action(e, n.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function w(e, t) {
			b.value = /* @__PURE__ */ new Set([...b.value, e]), fr.value?.markFailed(e, t);
		}
		return (t, n) => (X(), G("div", In({
			ref_key: "rootEl",
			ref: c,
			class: "stgal-adv"
		}, M(l).rootAttrs.value, { onClick: d }), [
			Mn(jc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			y() ? (X(), G("div", Mc, F(y()), 1)) : H("", !0),
			Mn(vn, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": M(u).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: M(l).onEnter,
				onLeave: M(l).onLeave
			}, {
				default: kn(() => [(X(!0), G(J, null, R(M(u), ({ actor: t }) => (X(), G("div", In({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": m.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, M(l).seatAttrs(t), {
					"data-igs-tier": M(l).tierOf(t),
					"data-stgal-live2d": C(t) ? "" : void 0,
					style: M(l).spriteStyle(t)
				}), [C(t) ? (X(), Y(wc, {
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
				])) : e.store.spriteUrl(t) ? (X(), G("img", {
					key: 1,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Pc)) : (X(), G("span", Fc, F(t), 1))], 16, Nc))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			f.value?.event.kind === "image" ? (X(), Y(Ws, {
				key: 1,
				store: e.store,
				step: f.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : f.value?.event.kind === "item" ? (X(), Y(tc, {
				key: f.value.index,
				item: f.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : f.value?.event.kind === "challenge" ? (X(), Y(dc, {
				key: f.value.index,
				challenge: f.value.event,
				floor: f.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : f.value?.event.kind === "mahjong" ? (X(), Y(yc, {
				key: f.value.index,
				mahjong: f.value.event,
				floor: f.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : H("", !0),
			M(qo)(f.value?.event) && !M(i) ? (X(), G("div", Ic, [n[2] ||= q("div", { class: "igs-dialog-gradient-veil" }, null, -1), q("div", {
				ref_key: "dialogEl",
				ref: v,
				class: "igs-dialog",
				"data-igs-dialog-skin": _.value,
				"data-igs-has-speaker": m.value ? "1" : void 0,
				"data-igs-kind": f.value?.event.kind === "say" || f.value?.event.kind === "thought" || f.value?.event.kind === "narration" ? f.value.event.kind : void 0
			}, [
				m.value ? (X(), G("div", Rc, F(m.value), 1)) : H("", !0),
				q("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": g.value ? "running" : "complete"
				}, [U(F(h.value[0]), 1), h.value[1] ? (X(), G("span", Bc, F(h.value[1]), 1)) : H("", !0)], 8, zc),
				n[1] ||= q("div", { class: "igs-controls" }, null, -1),
				a.value.length ? (X(), G("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": o.value,
					onClick: n[0] ||= L(() => {}, ["stop"])
				}, [(X(!0), G(J, null, R(a.value, (e) => (X(), Y(Bs, {
					id: e.id,
					key: e.id,
					ctx: M(r).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Vc)) : H("", !0)
			], 8, Lc)])) : H("", !0)
		], 16));
	}
}), Uc = ["data-stacked", "data-has-art"], Wc = ["data-stgal-actor", "data-igs-tier"], Gc = ["src", "alt"], Kc = { key: 1 }, qc = ["data-side"], Jc = {
	key: 0,
	class: "stgal-nvl-name"
}, Yc = ["data-igs-typewriter"], Xc = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Zc = 32, Qc = /* @__PURE__ */ K({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Pn(Cs).ctx, r = n.playback, i = P(null), a = ho({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = B(() => o.value.some(({ actor: e }) => t.store.spriteUrl(e))), c = P(null), l = P(!0), u = P(Zc), d = B(() => t.store.visibleSteps.value.indexOf(t.store.current.value) + 1), f = B(() => t.store.visibleSteps.value.slice(Math.max(0, d.value - u.value), d.value));
		function p() {
			let e = c.value;
			e && l.value && (e.scrollTop = e.scrollHeight);
		}
		function m() {
			l.value = !0, u.value = Zc, V(p);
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
			u.value += Zc, await V(), t.isConnected && !l.value && (e.scrollTop += t.getBoundingClientRect().top - n);
		}
		let g = new ResizeObserver(p);
		function _() {
			if (g.disconnect(), c.value) {
				g.observe(c.value);
				for (let e of c.value.children) g.observe(e);
				p();
			}
		}
		An(_), Fn(() => g.disconnect()), W(f, _, { flush: "post" }), W(t.store.chatEpoch, m), W(d, (e, t) => {
			e < t ? m() : l.value || (u.value += e - t);
		});
		function v(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		let y = B(() => t.store.current.value && v(t.store.current.value)), b = r.typedParts;
		return (t, n) => (X(), G("div", In({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, M(a).rootAttrs.value, {
			"data-stacked": e.store.nvlStacked.value ? "" : void 0,
			"data-has-art": s.value ? "" : void 0,
			onClick: n[0] ||= (e) => l.value && M(r).advance()
		}), [
			Mn(jc, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			Mn(vn, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": M(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: M(a).onEnter,
				onLeave: M(a).onLeave
			}, {
				default: kn(() => [(X(!0), G(J, null, R(M(o), ({ actor: t }) => (X(), G("div", In({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": y.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, M(a).seatAttrs(t), {
					"data-igs-tier": M(a).tierOf(t),
					style: M(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (X(), G("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Gc)) : (X(), G("span", Kc, F(t), 1))], 16, Wc))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			q("div", {
				ref_key: "stream",
				ref: c,
				class: "stgal-nvl-stream",
				onScrollPassive: h
			}, [(X(!0), G(J, null, R(f.value, (t) => (X(), G("div", {
				key: t.index,
				"data-side": e.store.nvlSide(t),
				class: N(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [v(t) ? (X(), G("span", Jc, F(v(t)), 1)) : H("", !0), t.event.kind === "image" ? (X(), Y(Ws, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (X(), Y(tc, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (X(), Y(dc, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (X(), Y(yc, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (X(), G("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? M(r).isTyping.value ? "running" : "complete" : void 0
			}, [U(F(M(b)(t)[0]), 1), M(b)(t)[1] ? (X(), G("span", Xc, F(M(b)(t)[1]), 1)) : H("", !0)], 8, Yc))], 10, qc))), 128))], 544),
			l.value ? H("", !0) : (X(), G("button", {
				key: 0,
				type: "button",
				class: "stgal-nvl-return",
				onClick: L(m, ["stop"])
			}, "↓ 返回当前"))
		], 16, Uc));
	}
}), $c = ["aria-valuemax", "aria-valuenow"], el = /* @__PURE__ */ K({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = P(null), a = P(-1), o = B(() => a.value >= 0 ? a.value : n.index), s = B(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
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
		return (t, n) => (X(), G("div", {
			ref_key: "el",
			ref: i,
			class: N(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
			role: "slider",
			"aria-label": "页码进度",
			"aria-valuemin": "1",
			"aria-valuemax": e.total,
			"aria-valuenow": o.value + 1,
			onPointerdown: L(l, ["stop"]),
			onPointermove: u,
			onPointerup: L(d, ["stop"]),
			onPointercancel: d,
			onClick: n[0] ||= L(() => {}, ["stop"])
		}, [
			n[1] ||= q("div", { class: "stgal-scrubber-track" }, null, -1),
			q("div", {
				class: "stgal-scrubber-fill",
				style: I({ width: s.value })
			}, null, 4),
			q("div", {
				class: "stgal-scrubber-knob",
				style: I({ left: s.value })
			}, null, 4),
			q("div", {
				class: "stgal-scrubber-tip",
				style: I({ left: s.value })
			}, F(o.value + 1) + " / " + F(e.total), 5)
		], 42, $c));
	}
}), tl = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge",
	"data-stgal-editing"
], nl = { class: "stgal-log-list" }, rl = {
	key: 0,
	class: "stgal-log-scene"
}, il = [
	"data-read",
	"data-stgal-step",
	"onClick"
], al = [
	"data-stgal-av-step",
	"data-stgal-av-key",
	"data-stgal-picked"
], ol = {
	key: 0,
	class: "stgal-log-cut",
	"aria-hidden": "true"
}, sl = [
	"data-stgal-kind",
	"onClick",
	"innerHTML"
], cl = { class: "stgal-log-body" }, ll = ["data-stgal-kind", "onClick"], ul = ["data-igs-typewriter"], dl = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, fl = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, pl = ["disabled"], ml = ["disabled"], hl = ["disabled"], gl = 1600, _l = 1.06, vl = /* @__PURE__ */ K({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = Pn(Cs).ctx, i = n.playback, a = B(() => (za.value, n.settings.reader)), o = B(() => (La.value, n.settings.sprite.symbols)), c = B(() => lt(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), l = B(() => r(t.store.steps.value, t.store.cursor.value, a.value.perTap)), u = (e) => e.step.index >= l.value && e.step.index <= t.store.cursor.value, f = (e) => !!e.speaker && !e.cont && (!e.step.isUser || a.value.userAvatar);
		function p(e) {
			let n = { "--stgal-log-hue": ne(e.speaker) }, r = t.store.avatarImage(e.speaker, e.mood);
			if (!r.url) return {
				url: null,
				keys: null,
				style: n
			};
			let i = s(e.speaker, r.outfit, e.mood ? t.store.assets.moodGroup(e.mood) : "", r.own), o = lo(r.baseUrl), c = at(r.author, o), l = pe(c, o?.aspect ?? 0, Yt(a.value.avatarStyle), d(fs(a.value), i)?.adjust ?? null), u = {
				...n,
				"--stgal-log-img": `url("${r.url.replace(/"/g, "%22")}")`,
				"--stgal-log-fs": String(l.size),
				"--stgal-log-fx": String(l.x),
				"--stgal-log-fy": String(l.y)
			};
			return c && o && o.aspect > 0 && Object.assign(u, {
				"--stgal-log-sym-x": String(l.symX),
				"--stgal-log-sym-xl": String(l.symXl),
				"--stgal-log-sym-y": String(l.symY)
			}), {
				url: r.url,
				keys: i,
				style: u
			};
		}
		let m = B(() => new Map(c.value.filter(f).map((e) => [e.step.index, p(e)]))), h = (e) => m.value.get(e.step.index) ?? {
			url: null,
			keys: null,
			style: {}
		};
		function g(e) {
			return !o.value.enabled || a.value.emotion === "off" || !f(e) || !e.mood ? null : Nt(e.mood, o.value.words);
		}
		let _ = (e) => e.mood ? Nt(e.mood, o.value.words) ?? void 0 : void 0, v = B(() => c.value.filter((e) => g(e)).map((e) => e.step.index)), y = P(/* @__PURE__ */ new Set()), b = /* @__PURE__ */ new Map();
		function x(e) {
			clearTimeout(b.get(e));
			let t = new Set(y.value);
			t.delete(e), y.value = t, V(() => requestAnimationFrame(() => {
				y.value = /* @__PURE__ */ new Set([...y.value, e]), b.set(e, setTimeout(() => {
					let t = new Set(y.value);
					t.delete(e), y.value = t, b.delete(e);
				}, gl));
			}));
		}
		function S(e) {
			let t = e.step.index;
			return {
				"is-loop": a.value.emotion === "loop" && v.value.slice(-2).includes(t) && !y.value.has(t),
				"is-once": y.value.has(t)
			};
		}
		W(() => t.store.arrival.value, (e) => {
			if (e?.fresh && !i.skip.value && a.value.emotion !== "off") for (let t of c.value) t.step.index > e.from && t.step.index <= e.index && g(t) && x(t.step.index);
		}, { flush: "post" });
		function C(e, t) {
			!$.value && g(e) && (t.stopPropagation(), x(e.step.index));
		}
		let w = (e) => !!($.value?.pick && h(e).keys?.own === $.value.pick.own), T = /* @__PURE__ */ new Map(), E = null;
		function D(e) {
			let t = e.target?.closest(".stgal-log-av[data-stgal-av-step]"), n = t ? c.value.find((e) => e.step.index === Number(t.dataset.stgalAvStep)) : void 0, r = n ? h(n).keys : null;
			return t && n && r ? {
				row: n,
				keys: r,
				el: t
			} : null;
		}
		function O(e) {
			if (!$.value || e.target.closest(".stgal-log-edit-bar")) return;
			if (E && T.size === 1) {
				e.preventDefault(), T.set(e.pointerId, {
					x: e.clientX,
					y: e.clientY
				}), E.dist = 0;
				return;
			}
			let t = D(e);
			if (t) {
				e.preventDefault(), T.set(e.pointerId, {
					x: e.clientX,
					y: e.clientY
				});
				try {
					e.currentTarget.setPointerCapture(e.pointerId);
				} catch {}
				E = {
					keys: t.keys,
					x: e.clientX,
					y: e.clientY,
					dist: 0,
					unit: t.el.getBoundingClientRect().width || 56
				}, gs(t.keys, () => ({}));
			}
		}
		function ee(e) {
			if (!E || !$.value || !T.has(e.pointerId)) return;
			T.set(e.pointerId, {
				x: e.clientX,
				y: e.clientY
			});
			let t = E;
			if (T.size === 2) {
				let [e, n] = [...T.values()], r = Math.hypot(e.x - n.x, e.y - n.y);
				t.dist && gs(t.keys, (e) => ({ z: e.z * (r / t.dist) })), t.dist = r;
				return;
			}
			let n = (e.clientX - t.x) / t.unit, r = (e.clientY - t.y) / t.unit;
			gs(t.keys, (e) => ({
				x: e.x + n,
				y: e.y + r
			})), t.x = e.clientX, t.y = e.clientY;
		}
		function te(e) {
			if (T.delete(e.pointerId), !T.size) {
				E = null;
				return;
			}
			let [t] = [...T.values()];
			E && t && Object.assign(E, {
				x: t.x,
				y: t.y,
				dist: 0
			});
		}
		function k(e) {
			let t = $.value ? D(e) : null;
			t && (e.preventDefault(), gs(t.keys, (t) => ({ z: t.z * (e.deltaY < 0 ? _l : 1 / _l) })));
		}
		function re(e) {
			let t = $.value?.pick;
			t && gs(t, (t) => ({ z: t.z * e }));
		}
		function ie(e) {
			ms(n.host, n.settings, e);
		}
		Fn(() => {
			ie(!1);
			for (let e of b.values()) clearTimeout(e);
		});
		function ae() {
			$.value || i.advance();
		}
		function oe(e) {
			return i.typedParts(e.step);
		}
		function A(e, n) {
			$.value ? n.stopPropagation() : u(e) || e.step.index === t.store.cursor.value || (n.stopPropagation(), t.store.go(e.step.index));
		}
		let se = B(() => {
			let e = t.store.current.value;
			return e ? t.store.pagesByFloor.value.get(e.floor) ?? [] : [];
		}), ce = B(() => Math.max(0, se.value.indexOf(t.store.cursor.value)));
		function le(e) {
			let n = se.value[e];
			n !== void 0 && t.store.go(n);
		}
		let ue = P(null);
		return W(() => [t.store.cursor.value, c.value.length], async () => {
			await V();
			let e = ue.value;
			if (!e) return;
			let n = e.querySelector(".stgal-log-row-current"), r = c.value[c.value.length - 1];
			if (!n || r?.step.index === t.store.cursor.value) {
				e.scrollTop = e.scrollHeight;
				return;
			}
			let i = e.getBoundingClientRect(), a = n.getBoundingClientRect();
			e.scrollTop += a.top - i.top - (i.height - a.height) / 2;
		}, {
			immediate: !0,
			flush: "post"
		}), (t, n) => (X(), G("div", {
			class: "stgal-log",
			"data-stgal-avatar": a.value.avatarStyle,
			"data-stgal-user-side": a.value.userSide,
			"data-stgal-mood-size": a.value.moodSize,
			"data-stgal-edge": a.value.edge,
			"data-stgal-editing": M($) ? "" : void 0,
			onClick: ae,
			onPointerdown: O,
			onPointermove: ee,
			onPointerup: te,
			onPointercancel: te,
			onWheel: k
		}, [
			Mn(jc, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[7] ||= q("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			a.value.scrubber && se.value.length > 1 ? (X(), Y(el, {
				key: 0,
				index: ce.value,
				total: se.value.length,
				onSeek: le
			}, null, 8, ["index", "total"])) : H("", !0),
			q("div", {
				ref_key: "scrollEl",
				ref: ue,
				class: "stgal-log-scroll"
			}, [q("div", nl, [(X(!0), G(J, null, R(c.value, (t) => (X(), G(J, { key: t.step.index }, [t.scene ? (X(), G("div", rl, F(t.scene), 1)) : H("", !0), q("div", {
				class: N(["stgal-log-row", {
					"stgal-log-row-current": t.step.index === e.store.cursor.value,
					"stgal-log-row-new": u(t),
					"stgal-log-row-cont": t.cont,
					"stgal-log-row-narration": t.step.event.kind === "narration" && !t.speaker,
					"stgal-log-row-thought": t.step.event.kind === "thought",
					"stgal-log-row-user": t.step.isUser,
					"stgal-log-row-noav": !!t.speaker && t.step.isUser && !a.value.userAvatar,
					"stgal-log-row-unread": !e.store.isStepRead(t.step)
				}]),
				"data-read": e.store.isStepRead(t.step) ? "1" : "0",
				"data-stgal-step": t.step.index,
				onClick: (e) => A(t, e)
			}, [f(t) ? (X(), G("span", {
				key: 0,
				class: N(["stgal-log-av", { "stgal-log-av-letter": !h(t).url }]),
				style: I(h(t).style),
				"data-stgal-av-step": h(t).url ? t.step.index : void 0,
				"data-stgal-av-key": h(t).keys?.own,
				"data-stgal-picked": w(t) ? "" : void 0
			}, [h(t).url ? (X(), G("span", ol)) : (X(), G(J, { key: 1 }, [U(F(t.speaker.slice(0, 1)), 1)], 64)), g(t) ? (X(), G("span", {
				key: 2,
				class: N(["stgal-fx-symbol", S(t)]),
				"data-stgal-kind": g(t),
				"aria-hidden": "true",
				onClick: (e) => C(t, e),
				innerHTML: M(Vt)[g(t)]
			}, null, 10, sl)) : H("", !0)], 14, al)) : H("", !0), q("div", cl, [t.speaker && !t.cont ? (X(), G("span", {
				key: 0,
				class: "stgal-log-name",
				style: I({ "--stgal-log-hue": M(ne)(t.speaker) })
			}, [q("b", null, F(t.speaker), 1), a.value.chip && t.mood ? (X(), G("span", {
				key: 0,
				class: "stgal-log-chip",
				"data-stgal-kind": _(t),
				onClick: (e) => C(t, e)
			}, F(t.mood), 9, ll)) : H("", !0)], 4)) : H("", !0), t.step.event.kind === "image" ? (X(), Y(Ws, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (X(), Y(tc, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (X(), Y(dc, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (X(), Y(yc, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (X(), G("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? M(i).isTyping.value ? "running" : "complete" : void 0
			}, [U(F(oe(t)[0]), 1), oe(t)[1] ? (X(), G("span", dl, F(oe(t)[1]), 1)) : H("", !0)], 8, ul))])], 10, il)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (X(), G("div", fl, "生成中…")) : H("", !0)])], 512),
			M($) ? (X(), G("div", {
				key: 1,
				class: "stgal-log-edit-bar",
				onClick: n[5] ||= L(() => {}, ["stop"])
			}, [
				n[6] ||= q("span", null, "拖动头像取景", -1),
				q("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-out",
					disabled: !M($).pick,
					"aria-label": "缩小",
					onClick: n[0] ||= (e) => re(1 / _l)
				}, "－", 8, pl),
				q("button", {
					type: "button",
					"data-stgal-av-edit": "zoom-in",
					disabled: !M($).pick,
					"aria-label": "放大",
					onClick: n[1] ||= (e) => re(_l)
				}, "＋", 8, ml),
				q("button", {
					type: "button",
					"data-stgal-av-edit": "reset",
					disabled: !M($).pick,
					title: "去掉选中头像的手调，回到自动取景",
					onClick: n[2] ||= (e) => M(_s)()
				}, "重置", 8, hl),
				q("button", {
					type: "button",
					"data-stgal-av-edit": "cancel",
					onClick: n[3] ||= (e) => ie(!1)
				}, "取消"),
				q("button", {
					type: "button",
					"data-stgal-av-edit": "save",
					onClick: n[4] ||= (e) => ie(!0)
				}, "保存")
			])) : H("", !0)
		], 40, tl));
	}
}), yl = { class: "editor" }, bl = {
	class: "choices pane-picker",
	role: "group",
	"aria-label": "取景工作区"
}, xl = ["aria-pressed"], Sl = ["aria-pressed"], Cl = ["data-pane"], wl = { "aria-label": "作者取景" }, Tl = { class: "row" }, El = ["value"], Dl = { class: "well" }, Ol = ["src"], kl = {
	key: 1,
	role: "status"
}, Al = {
	class: "choices",
	role: "group",
	"aria-label": "框选区域"
}, jl = [
	"aria-pressed",
	"aria-label",
	"onClick"
], Ml = { class: "row" }, Nl = { "aria-live": "polite" }, Pl = {
	key: 0,
	open: ""
}, Fl = [
	"min",
	"max",
	"value",
	"aria-valuetext",
	"onInput"
], Il = { "aria-label": "预览与玩家调节" }, Ll = { class: "row" }, Rl = ["value"], zl = { class: "well" }, Bl = ["src", "alt"], Vl = { key: 1 }, Hl = {
	class: "choices",
	role: "group",
	"aria-label": "玩家调节布局"
}, Ul = ["aria-pressed"], Wl = ["aria-pressed"], Gl = [
	"onUpdate:modelValue",
	"min",
	"max",
	"aria-valuetext"
], Kl = { class: "row" }, ql = { "aria-label": "边缘处理" }, Jl = { class: "row" }, Yl = ["value"], Xl = {
	key: 0,
	class: "pair"
}, Zl = [
	"onUpdate:modelValue",
	"max",
	"aria-valuetext"
], Ql = /*@__PURE__*/ K({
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
			adv: "ADV",
			nvl: "电脑 NVL",
			compact: "手机 NVL（横 / 竖）",
			head: "头部",
			start: "起镜特写"
		}, a = {
			x: "左距",
			y: "顶距",
			w: "宽度",
			h: "高度"
		}, o = {
			x: "水平",
			y: "垂直",
			zoom: "缩放"
		}, s = {
			raw: "原边",
			fade: "渐隐",
			blur: "模糊"
		}, c = {
			bottom: "底部",
			side: "两侧"
		}, l = P("author"), u = P("head"), d = P(), f;
		function p() {
			f?.cancel(), f = void 0;
		}
		Fn(p);
		function m() {
			p();
			let e = d.value, n = lo(t.baseUrl);
			if (!e || !n || po() || !e.animate) {
				h.value = "head";
				return;
			}
			let r = e.parentElement, i = e.getBoundingClientRect();
			if (!i.height) return;
			let a = r.style.cssText, o = ["start", "head"].map((o) => {
				for (let [e, i] of Object.entries(Ct(n, t.author, t.player, t.edges, o))) r.style.setProperty(e, i);
				let s = e.getBoundingClientRect();
				return r.style.cssText = a, {
					transform: `translate(${s.left - i.left}px, ${s.top - i.top}px) scale(${s.height / i.height})`,
					transformOrigin: "0 0"
				};
			});
			f = e.animate([...o, {
				transform: "none",
				transformOrigin: "0 0"
			}], {
				duration: 2300,
				easing: "ease-in-out"
			});
		}
		let h = P("adv"), g = P("adv"), _ = B(() => t.player[g.value]), v = B(() => t.author[u.value]), y = P(!1);
		W([
			h,
			() => t.url,
			() => t.author,
			() => t.player
		], p, { deep: !0 }), W(h, (e) => {
			e === "adv" && (g.value = "adv"), (e === "nvl" || e === "compact") && (g.value = "nvl");
		});
		function b(e) {
			g.value = e, (e !== "nvl" || h.value !== "compact") && (h.value = e);
		}
		let x = P();
		W([
			() => t.baseUrl,
			() => t.url,
			() => t.author,
			u
		], () => {
			x.value = void 0;
		}), W(() => t.baseUrl, () => {
			y.value = !1;
		});
		let S = B(() => {
			let e = x.value?.box ?? v.value;
			if (e) return {
				left: `${e.x * 100}%`,
				top: `${e.y * 100}%`,
				width: `${e.w * 100}%`,
				height: `${e.h * 100}%`
			};
		});
		function C(e) {
			let t = e.currentTarget.getBoundingClientRect(), n = (e) => Math.max(0, Math.min(1, e));
			return {
				x: n((e.clientX - t.left) / t.width),
				y: n((e.clientY - t.top) / t.height)
			};
		}
		function w(e) {
			e.button === 0 && e.isPrimary && !x.value && (e.currentTarget.setPointerCapture(e.pointerId), x.value = {
				id: e.pointerId,
				...C(e)
			});
		}
		function T(e) {
			let t = x.value;
			if (!t || t.id !== e.pointerId) return;
			let { x: n, y: r } = C(e);
			t.box = {
				x: Math.min(n, t.x),
				y: Math.min(r, t.y),
				w: Math.abs(n - t.x),
				h: Math.abs(r - t.y)
			};
		}
		function E(e) {
			if (x.value?.id === e.pointerId) {
				if (e.type === "pointerup") {
					T(e);
					let n = x.value.box;
					n && n.w >= .01 && n.h >= .01 && (t.author[u.value] = n);
				}
				x.value = void 0;
			}
		}
		function D() {
			x.value = void 0, delete t.author[u.value];
		}
		function O(e, t) {
			let n = {
				x: e.w,
				y: e.h,
				w: e.x,
				h: e.y
			};
			return Math.floor((1 - n[t]) * 1e3 + 1e-7);
		}
		function ee(e, t) {
			v.value && (v.value[e] = t.target.valueAsNumber / 1e3);
		}
		return (t, f) => (X(), G("div", yl, [
			q("div", bl, [q("button", {
				type: "button",
				"aria-pressed": l.value === "author",
				onClick: f[0] ||= (e) => l.value = "author"
			}, "作者框选", 8, xl), q("button", {
				type: "button",
				"aria-pressed": l.value === "player",
				onClick: f[1] ||= (e) => l.value = "player"
			}, "预览与校准", 8, Sl)]),
			q("div", {
				class: "pair workspace",
				"data-pane": l.value
			}, [q("section", wl, [
				q("label", Tl, [f[12] ||= q("strong", null, "原图镜别", -1), z(q("select", { "onUpdate:modelValue": f[2] ||= (t) => e.author.shot = t }, [(X(), G(J, null, R(n, (e, t) => q("option", {
					key: t,
					value: t
				}, F(e), 9, El)), 64))], 512), [[yn, e.author.shot]])]),
				q("div", Dl, [e.baseUrl && !y.value ? (X(), G("div", {
					key: e.baseUrl,
					class: "surface",
					onPointerdown: L(w, ["prevent"]),
					onPointermove: T,
					onPointerup: E,
					onPointercancel: E,
					onLostpointercapture: E
				}, [q("img", {
					src: e.baseUrl,
					alt: "立绘原图",
					draggable: "false",
					onError: f[3] ||= (e) => y.value = !0
				}, null, 40, Ol), S.value ? (X(), G("span", {
					key: 0,
					class: "outline",
					style: I(S.value)
				}, null, 4)) : H("", !0)], 32)) : (X(), G("span", kl, F(y.value ? "原图加载失败" : "暂无原图"), 1))]),
				q("div", Al, [(X(), G(J, null, R(r, (t, n) => q("button", {
					key: n,
					type: "button",
					"aria-pressed": u.value === n,
					"aria-label": `${t}，${e.author[n] ? "已框选" : "自动"}`,
					onClick: (e) => u.value = n
				}, F(t) + F(e.author[n] ? " ✓" : ""), 9, jl)), 64))]),
				f[14] ||= q("small", null, "在原图拖出矩形，或用下方控件设置范围。", -1),
				q("div", Ml, [q("span", Nl, F(r[u.value]) + " · " + F(v.value ? "手动" : "自动"), 1), v.value ? (X(), G("button", {
					key: 0,
					type: "button",
					onClick: D
				}, "恢复自动")) : (X(), G("button", {
					key: 1,
					type: "button",
					onClick: f[4] ||= (t) => e.author[u.value] = {
						x: .25,
						y: .1,
						w: .5,
						h: .5
					}
				}, "手动设置"))]),
				v.value ? (X(), G("details", Pl, [f[13] ||= q("summary", null, "微调选区", -1), (X(), G(J, null, R(a, (e, t) => q("label", {
					key: t,
					class: "slider"
				}, [
					U(F(e) + " ", 1),
					q("input", {
						type: "range",
						min: t === "w" || t === "h" ? 10 : 0,
						max: O(v.value, t),
						value: Math.round(v.value[t] * 1e3),
						"aria-valuetext": `${(v.value[t] * 100).toFixed(1)}%`,
						onInput: (e) => ee(t, e)
					}, null, 40, Fl),
					q("span", null, F((v.value[t] * 100).toFixed(1)) + "%", 1)
				])), 64))])) : H("", !0)
			]), q("section", Il, [
				q("label", Ll, [f[15] ||= q("strong", null, "个人预览", -1), z(q("select", { "onUpdate:modelValue": f[5] ||= (e) => h.value = e }, [(X(), G(J, null, R(i, (e, t) => q("option", {
					key: t,
					value: t
				}, F(e), 9, Rl)), 64))], 512), [[yn, h.value]])]),
				q("div", zl, [e.url && e.baseUrl ? (X(), G("div", {
					key: 0,
					class: N(["slot", h.value])
				}, [q("div", {
					class: "stgal-frame-viewport",
					style: I(M(Ct)(M(lo)(e.baseUrl), e.author, e.player, e.edges, h.value))
				}, [q("img", {
					ref_key: "preview",
					ref: d,
					class: "stgal-framed-image",
					src: e.url,
					alt: `${i[h.value]}取景预览`,
					draggable: "false"
				}, null, 8, Bl)], 4)], 2)) : (X(), G("span", Vl, "暂无预览"))]),
				q("button", {
					type: "button",
					onClick: m
				}, "预览运镜 · 起镜 → 头部"),
				q("div", Hl, [q("button", {
					type: "button",
					"aria-pressed": g.value === "adv",
					onClick: f[6] ||= (e) => b("adv")
				}, "ADV 调节", 8, Ul), q("button", {
					type: "button",
					"aria-pressed": g.value === "nvl",
					onClick: f[7] ||= (e) => b("nvl")
				}, "NVL 调节", 8, Wl)]),
				(X(), G(J, null, R(o, (e, t) => q("label", {
					key: t,
					class: "slider"
				}, [
					U(F(e) + " ", 1),
					z(q("input", {
						"onUpdate:modelValue": (e) => _.value[t] = e,
						type: "range",
						min: t === "zoom" ? 50 : -50,
						max: t === "zoom" ? 200 : 50,
						"aria-valuetext": `${_.value[t]}%`
					}, null, 8, Gl), [[
						xn,
						_.value[t],
						void 0,
						{ number: !0 }
					]]),
					q("span", null, F(_.value[t]) + "%", 1)
				])), 64)),
				q("div", Kl, [q("label", null, [z(q("input", {
					"onUpdate:modelValue": f[8] ||= (e) => _.value.fixed = e,
					type: "checkbox"
				}, null, 512), [[Tn, _.value.fixed]]), f[16] ||= U(" 固定并覆盖自动取景", -1)]), q("button", {
					type: "button",
					onClick: f[9] ||= (e) => Object.assign(_.value, {
						x: 0,
						y: 0,
						zoom: 100,
						fixed: !1
					})
				}, "还原 " + F(g.value.toUpperCase()), 1)])
			])], 8, Cl),
			q("section", ql, [q("div", Jl, [q("label", null, [f[17] ||= q("strong", null, "全局柔边", -1), z(q("select", { "onUpdate:modelValue": f[10] ||= (t) => e.edges.mode = t }, [(X(), G(J, null, R(s, (e, t) => q("option", {
				key: t,
				value: t
			}, F(e), 9, Yl)), 64))], 512), [[yn, e.edges.mode]])]), q("button", {
				type: "button",
				onClick: f[11] ||= (t) => Object.assign(e.edges, {
					mode: "fade",
					bottom: 9,
					side: 4
				})
			}, "还原边缘")]), e.edges.mode === "raw" ? H("", !0) : (X(), G("div", Xl, [(X(), G(J, null, R(c, (t, n) => q("label", {
				key: n,
				class: "slider"
			}, [
				U(F(t) + " ", 1),
				z(q("input", {
					"onUpdate:modelValue": (t) => e.edges[n] = t,
					type: "range",
					min: "0",
					max: n === "bottom" ? 35 : 20,
					"aria-valuetext": `${e.edges[n]}%`
				}, null, 8, Zl), [[
					xn,
					e.edges[n],
					void 0,
					{ number: !0 }
				]]),
				q("span", null, F(e.edges[n]) + "%", 1)
			])), 64))]))])
		]));
	}
}), $l = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, eu = /*#__PURE__*/ $l(Ql, [["__scopeId", "data-v-95c61088"]]), tu = { class: "frame-panel" }, nu = { key: 0 }, ru = { class: "frame-actions" }, iu = ["disabled"], au = ["value"], ou = ["disabled"], su = ["value"], cu = ["disabled"], lu = ["disabled"], uu = { key: 1 }, du = { class: "frame-save" }, fu = { role: "status" }, pu = ["disabled"], mu = ["disabled"], hu = /*#__PURE__*/ $l(/* @__PURE__ */ K({
	__name: "FramingPanel",
	props: {
		store: {},
		settings: {},
		host: {}
	},
	setup(e) {
		let t = B(e.store.assets.spriteGroups), n = P(""), r = P(""), i = B(() => t.value.find((e) => e.id === n.value) ?? t.value[0]), a = P(!1), o = B(() => i.value ? Wt(i.value.character, i.value.outfit, r.value) : ""), s = B(() => a.value ? c.value : i.value && e.store.assets.urlOf(i.value.pack, i.value.base).url), c = B(() => {
			let t = i.value;
			return t && e.store.assets.urlOf(t.pack, t.slots[r.value] || t.base).url;
		}), l = P(It(null)), u = P(pt()), d = P(He()), f = P(""), p = P(!1), m = P();
		function h() {
			let t = i.value;
			t && (g(), u.value = pt(e.settings.reader.frames[t.id]), d.value = He(e.settings.reader.edges), f.value = "");
		}
		function g() {
			let e = i.value;
			if (!e) return;
			f.value = "";
			let t = e.pack.library.frames?.[o.value];
			a.value = !!t, m.value = t ?? e.pack.library.frames?.[e.key], l.value = It(m.value);
		}
		W(r, () => {
			(a.value || i.value?.pack.library.frames?.[o.value]) && g();
		}), W(() => i.value?.id, (e) => {
			e && (n.value = e, r.value = Object.keys(i.value.slots).find((e) => i.value.slots[e] === i.value.base) ?? "", h());
		}, { immediate: !0 });
		async function _() {
			let t = i.value;
			if (!t || p.value) return;
			p.value = !0;
			let n = a.value ? o.value : t.key, r = It(l.value), s = pt(u.value), c = He(d.value);
			try {
				(a.value && !m.value || JSON.stringify(It(m.value)) !== JSON.stringify(r)) && (await mn(t.pack, n, m.value, r), m.value = r), e.settings.reader.frames[t.id] = s, e.settings.reader.edges = c, j(e.host), La.value++, f.value = "已保存";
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
					m.value && await mn(i.value.pack, o.value, m.value, void 0), g(), f.value = "已恢复跟随造型";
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
		return (e, o) => (X(), G("div", tu, [i.value ? (X(), G(J, { key: 1 }, [
			q("div", ru, [
				z(q("select", {
					"onUpdate:modelValue": o[0] ||= (e) => n.value = e,
					"aria-label": "图包人物与造型",
					disabled: p.value
				}, [(X(!0), G(J, null, R(t.value, (e) => (X(), G("option", {
					key: e.id,
					value: e.id
				}, F(e.pack.characterName) + " · " + F(e.character) + " / " + F(e.outfit || "原装"), 9, au))), 128))], 8, iu), [[yn, n.value]]),
				z(q("select", {
					"onUpdate:modelValue": o[1] ||= (e) => r.value = e,
					disabled: p.value,
					"aria-label": "预览差分"
				}, [(X(!0), G(J, null, R(i.value.slots, (e, t) => (X(), G("option", {
					key: t,
					value: t
				}, F(t || "默认"), 9, su))), 128))], 8, ou), [[yn, r.value]]),
				a.value ? (X(), G("button", {
					key: 0,
					type: "button",
					disabled: p.value,
					onClick: v
				}, F(m.value ? "删除独立标记并跟随造型" : "取消独立框选"), 9, cu)) : (X(), G("button", {
					key: 1,
					type: "button",
					disabled: p.value,
					onClick: y
				}, "此差分单独框选", 8, lu))
			]),
			q("p", null, F(a.value ? "独立差分" : "造型共用") + " · 切换前请先保存。框选写入本地图包，校准仅自己可见。", 1),
			c.value && s.value ? (X(), Y(eu, {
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
			])) : (X(), G("p", uu, "正在读取图包，请确认基准图和差分文件可用。")),
			q("footer", du, [
				q("span", fu, F(f.value), 1),
				q("button", {
					type: "button",
					disabled: p.value,
					onClick: h
				}, "撤销修改", 8, pu),
				q("button", {
					class: "primary",
					type: "button",
					disabled: p.value || !c.value,
					onClick: _
				}, "保存取景", 8, mu)
			])
		], 64)) : (X(), G("p", nu, "当前聊天没有可用立绘。请先在「素材」导入图包，或使用立绘工坊。"))]));
	}
}), [["__scopeId", "data-v-7aea40b9"]]);
// src/ui/playback-panel.ts
function gu(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function _u() {
	let e = Qa.value, t = as.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(cs).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${gu("typeSpeed", "打字速度", Ha, e.typeSpeed)}
        ${gu("autoSpeed", "自动播放速度", Wa, e.autoSpeed)}
        ${gu("skipMode", "跳过", Ka, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function vu(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && $a({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
var yu = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function bu(e) {
	let t = e.choices, n = ct.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`, i = (e, n) => `<option value="${e}" ${t.position === e ? "selected" : ""}>${n}</option>`, a = (e, n) => `<label class="checkbox_label"><input type="checkbox" data-stgal-choice="${e}" ${t[e] ? "checked" : ""}><span>${n}</span></label>`;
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
            <textarea class="text_pole" rows="3" data-stgal-choice="quickActions" placeholder="观察四周&#10;离开这里">${yu(t.quickActions.join("\n"))}</textarea>
        </label>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。装了数据库插件且有「选项 / 选项表 / 行动选项 / 检定建议表」时以表为准；检定建议表的骰子命令经骰子系统判定。</small>
    `;
}
function xu(e, t, n) {
	t.choices = et({
		...t.choices,
		...n
	}), j(e), Ra.value++;
}
function Su(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" || i === "widthFollowsText" || i === "itemButton" ? xu(t, n, { [i]: r.checked }) : i === "clickAction" ? xu(t, n, { clickAction: r.value }) : i === "fontSize" ? xu(t, n, { fontSize: Number(r.value) }) : i === "position" ? xu(t, n, { position: r.value }) : i === "quickActions" && (xu(t, n, { quickActions: kt(r.value) }), r.value = n.choices.quickActions.join("\n"));
	});
}
// src/ui/stage-panel.ts
var Cu = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function wu(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Tu(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function Eu(e, t = !0) {
	let n = c(e.sprite, e.scene);
	return [...fe, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${nn[e]}</option>`).join("");
}
function Du(e) {
	let t = e.transition, n = [["off", "关"], ...vt.map((e) => [e, it[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join(""), r = nt.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${Fe[e]}</option>`).join(""), i = e.grade, a = oe.map((e) => `<option value="${e}" ${i.strength === e ? "selected" : ""}>${ft[e]}</option>`).join("");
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
            ${Tu("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", e.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${Tu("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", e.titleCard.onLocation)}
                ${Tu("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", e.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${Tu("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${Tu("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function Ou(e, t) {
	return `<input type="range" min="0" max="1" step="0.05" value="${t}" ${e}>`;
}
function ku(e) {
	return tt.map((t) => `<option value="${t}" ${t === e ? "selected" : ""}>${qt[t]}</option>`).join("");
}
function Au(e) {
	return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="sound">
            ${Tu("data-stgal-sound=\"enabled\"", "<b>音效</b>（总开关）", e.enabled)}
            <div class="stgal-settings-row"><span>总音量</span>${Ou("data-stgal-sound=\"volume\"", e.volume)}</div>
            ${Tu("data-stgal-sound=\"fx\"", "演出音效（获得物品、过场标题卡）", e.fx.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Ou("data-stgal-sound=\"fxVolume\"", e.fx.volume)}</div>
            ${Tu("data-stgal-sound=\"ui\"", "界面音效（翻页、选项、设置开合，音色跟皮肤）", e.ui.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Ou("data-stgal-sound=\"uiVolume\"", e.ui.volume)}</div>
            ${Tu("data-stgal-sound=\"typing\"", "打字音（打字机不是「瞬间」时逐字响）", e.typing.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${Ou("data-stgal-sound=\"typingVolume\"", e.typing.volume)}</div>
            <div class="stgal-settings-row stgal-settings-sub"><span>台词音色</span><select class="text_pole" data-stgal-sound="dialogue">${ku(e.typing.dialogue)}</select></div>
            <div class="stgal-settings-row stgal-settings-sub"><span>旁白音色</span><select class="text_pole" data-stgal-sound="narration">${ku(e.typing.narration)}</select></div>
            <small class="stgal-settings-hint">只在演出打开、页面在前台时出声；系统开了「减少动态效果」时不出声。档位「推荐」「全开」打开演出与界面音效，「轻量」「全部关闭」关掉；打字音不跟档位。场景 BGM 的音量在模块里单独设。</small>
        </div>`;
}
function ju(t) {
	let r = t.sprite, i = S.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${te[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${wu(r.actions.words[e].join("，"))}">
        </div>`).join(""), a = n.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${Ye[e]}</span>
            <input type="text" class="text_pole" data-stgal-symbol-words="${e}" value="${wu(r.symbols.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>世界观</span>
            <select class="text_pole" data-stgal-stage="worldview">${e.map((e) => `<option value="${e}" ${t.worldview === e ? "selected" : ""}>${Ze[e]}</option>`).join("")}</select>
        </div>
        <small class="stgal-settings-hint">故事发生的时代 / 题材：换过场标题卡与物品卡的样子（古代出宣纸竖幅），并告诉模型用这个时代的说法。角色卡或图包清单写了世界观时以它们为准，这里是都没写时用的。</small>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${Eu(t)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${Cu.map(([e, t]) => Tu(`data-stgal-sprite-motion="${e}"`, t, r.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${Tu("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", r.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${i}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="symbols">
            ${Tu("data-stgal-sprite=\"symbols\"", "<b>情绪符号</b>（说话人的表情词命中词表就出一枚漫画符号，目前在纵向头像旁）", r.symbols.enabled)}
            <details>
                <summary>词表</summary>
                ${a}
                <small class="stgal-settings-hint">只认表情词本身（精确匹配）；同一个词写在几张表里时排在前面的符号优先。清空一张表就不再出那种符号。</small>
                <button type="button" class="menu_button" data-stgal-symbol-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${Tu("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", r.plantFeet)}
        ${Du(t.scene)}
        ${Au(t.sound)}
    `;
}
function Mu(e, t, n) {
	n.sprite && (t.sprite = Ae(n.sprite)), n.scene && (t.scene = Qt(n.scene)), n.sound && (t.sound = Dt(n.sound)), n.worldview !== void 0 && (t.worldview = Ut(n.worldview), $r(e, t)), j(e), La.value++;
}
function Nu(e, t, n) {
	let r = () => {
		e.innerHTML = ju(n);
	}, i = (e, i = !1) => {
		Mu(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = Eu(n, !1), t.value = c(n.sprite, n.scene));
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
					sprite: o(r, e),
					scene: Jt(a, e),
					sound: Qe(n.sound, e)
				}, !0);
			}
			return;
		}
		let s = t.dataset.stgalScene;
		if (s === "effect") {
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
		if (s === "speed") return i({ scene: {
			...a,
			transition: {
				...a.transition,
				speed: t.value
			}
		} });
		if (s === "titleCard" || s === "titleOnLocation" || s === "titleOnTime") {
			let e = {
				titleCard: "enabled",
				titleOnLocation: "onLocation",
				titleOnTime: "onTime"
			}[s];
			return i({ scene: {
				...a,
				titleCard: {
					...a.titleCard,
					[e]: t.checked
				}
			} });
		}
		let c = t.dataset.stgalGrade;
		if (c === "enabled" || c === "night") return i({ scene: {
			...a,
			grade: {
				...a.grade,
				[c]: t.checked
			}
		} });
		if (c === "strength") return i({ scene: {
			...a,
			grade: {
				...a.grade,
				strength: t.value
			}
		} });
		let l = t.dataset.stgalSound;
		if (l) {
			let e = n.sound, r = t.checked, a = Number(t.value);
			switch (l) {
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
					[l]: {
						...e[l],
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
						[l]: t.value
					}
				} });
			}
			return;
		}
		let u = t.dataset.stgalSpriteMotion;
		if (u) return i({ sprite: {
			...r,
			motion: {
				...r.motion,
				[u]: t.checked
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
		let d = t.dataset.stgalSymbolWords;
		if (d) {
			i({ sprite: {
				...r,
				symbols: {
					...r.symbols,
					words: {
						...r.symbols.words,
						[d]: Ne(t.value)
					}
				}
			} }), t.value = n.sprite.symbols.words[d].join("，");
			return;
		}
		if (t.dataset.stgalSprite === "plantFeet") return i({ sprite: {
			...r,
			plantFeet: t.checked
		} });
		let f = t.dataset.stgalSpriteWords;
		if (f) {
			let e = {
				...r.actions.words,
				[f]: Ne(t.value)
			};
			i({ sprite: {
				...r,
				actions: {
					...r.actions,
					words: e
				}
			} }), t.value = n.sprite.actions.words[f].join("，");
		}
	}), e.addEventListener("click", (t) => {
		let r = t.target, a = n.sprite;
		r.closest("[data-stgal-symbol-words-reset]") ? (i({ sprite: {
			...a,
			symbols: {
				...a.symbols,
				words: bt()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"symbols\"] details")?.setAttribute("open", "")) : r.closest("[data-stgal-sprite-words-reset]") && (i({ sprite: {
			...a,
			actions: {
				...a.actions,
				words: b()
			}
		} }, !0), e.querySelector("[data-stgal-sprite-group=\"actions\"] details")?.setAttribute("open", ""));
	});
}
// src/ui/draw-panel.ts
function Pu(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Fu(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Pu(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Pu(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Pu(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Pu(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Iu(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Hn()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Pu(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Xn();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Gn(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Pu(e.version)} 可用 · 白名单 ${Pu(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Xn();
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
			await Jn(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await Wn(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Pu(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = yt({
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
			let r = await er(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && gn(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Pu(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), Wn(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = yt({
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
var Lu = {
	tolerance: 40,
	feather: !0
};
function Ru(e, t, n) {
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
function zu(e, t, n, r = Lu) {
	let [i, a, o] = Ru(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Bu(e, t = Lu) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return zu(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function Vu(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Hu(e, t, n, r, i, a, o) {
	let s = ve(t, n), c = await qn(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: D(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await Bu(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var Uu = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Wu = { class: "stgal-studio-head" }, Gu = { class: "stgal-studio-card" }, Ku = { class: "stgal-studio-form" }, qu = { class: "stgal-studio-row" }, Ju = ["value"], Yu = ["value"], Xu = { class: "stgal-studio-row" }, Zu = { class: "stgal-studio-row stgal-studio-row-top" }, Qu = { class: "stgal-studio-row" }, $u = { class: "stgal-studio-row" }, ed = ["disabled"], td = { class: "stgal-studio-row" }, nd = ["disabled"], rd = { class: "stgal-studio-moods" }, id = ["value"], ad = { class: "stgal-studio-actions" }, od = ["disabled"], sd = ["disabled"], cd = ["disabled"], ld = { "data-stgal-studio-mode": "" }, ud = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, dd = { class: "stgal-studio-grid" }, fd = ["data-stgal-studio-cell", "data-stgal-studio-state"], pd = { class: "stgal-studio-thumb" }, md = ["src", "alt"], hd = { key: 1 }, gd = {
	key: 2,
	class: "stgal-studio-error"
}, _d = { key: 3 }, vd = { class: "stgal-studio-cell-bar" }, yd = { key: 0 }, bd = ["onUpdate:modelValue"], xd = ["disabled", "onClick"], Sd = "平和", Cd = /* @__PURE__ */ K({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Vr(n.host)[0] ?? "", a = n.settings.studio, o = P(a.dna[0]?.name ?? ""), s = sn(structuredClone(a.dna[0] ?? Ce(""))), c = P([...a.moods]), l = sn(/* @__PURE__ */ new Map()), u = P(!1), d = P(""), f = P(null), p = P(""), m = null, h = (e) => {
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
		}, _ = B(() => [...l].filter(([, e]) => e.state === "done" && e.keep && e.blob)), v = B(() => !u.value && !!s.name.trim() && !!s.appearance.trim());
		function b() {
			let e = g(s);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...c.value], j(n.host);
		}
		function x() {
			for (let e of l.values()) e.url && URL.revokeObjectURL(e.url);
			l.clear();
		}
		function S(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(s, structuredClone(t ?? Ce(""))), o.value = t?.name ?? "", x();
		}
		function C() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function w() {
			let e = await Qn(n.settings);
			f.value = e ? e.img2img : null, p.value = e?.label ?? "";
		}
		let T = B(() => f.value === null ? "没有可用的出图通道" : f.value ? `图生图差分（${p.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${p.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function E(e) {
			let t = l.get(Sd);
			return t?.state === "done" && t.raw && t.key === Vu(e) ? t.raw : null;
		}
		async function D(e, t) {
			let r = h(e);
			r.state = "running", r.error = "";
			try {
				let i = g(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== Sd && f.value ? E(i) : null;
				if (e !== Sd && f.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await Hu(n.settings, i, e, t, o, m?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: Vu(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function O(e, t) {
			if (v.value) {
				b(), u.value = !0, d.value = "", m = new AbortController();
				try {
					await w();
					for (let n of e) if (m.signal.aborted || (await D(n, t(n)), n === Sd && f.value && h(n).state !== "done")) break;
				} finally {
					u.value = !1, m = null;
				}
			}
		}
		let ee = () => O([Sd], () => 0);
		function te() {
			let e = g(s), t = c.value.filter((e) => e !== Sd && h(e).state !== "done");
			return O(!e || !E(e) || c.value.includes(Sd) && h(Sd).state !== "done" ? [Sd, ...t] : t, () => 0);
		}
		async function ne(e) {
			await O([e], () => h(e).attempt + 1), e === Sd && f.value && [...l].some(([e, t]) => e !== Sd && t.state === "done") && (d.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let k = () => m?.abort();
		async function re() {
			if (!u.value && i && _.value.length) {
				b(), u.value = !0;
				try {
					let e = _.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await _n(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return W(c, () => {
			a.moods = [...c.value], j(n.host);
		}), An(() => void w()), Fn(() => {
			m?.abort(), x();
		}), (t, n) => (X(), G("div", Uu, [
			q("header", Wu, [
				n[15] ||= q("b", null, "立绘工坊", -1),
				q("span", Gu, "写入角色卡：" + F(M(i) || "（未打开角色聊天）"), 1),
				q("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			q("section", Ku, [
				q("div", qu, [n[17] ||= q("label", null, "已存角色", -1), q("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => S(e.target.value)
				}, [n[16] ||= q("option", { value: "" }, "（新角色）", -1), (X(!0), G(J, null, R(M(a).dna, (e) => (X(), G("option", {
					key: e.name,
					value: e.name
				}, F(e.name), 9, Yu))), 128))], 40, Ju)]),
				q("div", Xu, [n[18] ||= q("label", null, "角色名", -1), z(q("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[xn, s.name]])]),
				q("div", Zu, [n[19] ||= q("label", null, "外观标签", -1), z(q("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[xn, s.appearance]])]),
				q("div", Qu, [n[20] ||= q("label", null, "负面词", -1), z(q("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[xn, s.negativePrompt]])]),
				q("div", $u, [
					n[21] ||= q("label", null, "尺寸", -1),
					z(q("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						xn,
						s.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= q("span", null, "×", -1),
					z(q("input", {
						"onUpdate:modelValue": n[6] ||= (e) => s.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						xn,
						s.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= q("label", null, "种子", -1),
					z(q("input", {
						"onUpdate:modelValue": n[7] ||= (e) => s.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						xn,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					q("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: C
					}, "🎲", 8, ed)
				]),
				q("div", td, [
					q("label", null, [z(q("input", {
						"onUpdate:modelValue": n[8] ||= (e) => M(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => M(j)(e.host)
					}, null, 544), [[Tn, M(a).cutout]]), n[24] ||= U(" 抠除纯色背景", -1)]),
					n[25] ||= q("label", null, "容差", -1),
					z(q("input", {
						"onUpdate:modelValue": n[10] ||= (e) => M(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => M(j)(e.host)
					}, null, 544), [[
						xn,
						M(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= q("label", null, "差分强度", -1),
					z(q("input", {
						"onUpdate:modelValue": n[12] ||= (e) => M(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: f.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => M(j)(e.host)
					}, null, 40, nd), [[
						xn,
						M(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				q("div", rd, [(X(!0), G(J, null, R(M(y), (e) => (X(), G("label", { key: e }, [z(q("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, id), [[Tn, c.value]]), U(" " + F(e), 1)]))), 128))]),
				q("div", ad, [
					q("button", {
						type: "button",
						disabled: !v.value,
						"data-stgal-studio-action": "base",
						onClick: ee
					}, "试画底图（平和）", 8, od),
					q("button", {
						type: "button",
						disabled: !v.value,
						"data-stgal-studio-action": "all",
						onClick: te
					}, "批量生成所选表情", 8, sd),
					u.value ? (X(), G("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: k
					}, "停止")) : H("", !0),
					q("button", {
						type: "button",
						disabled: u.value || !M(i) || !_.value.length,
						"data-stgal-studio-action": "commit",
						onClick: re
					}, " 写入图包（" + F(_.value.length) + "） ", 9, cd)
				]),
				q("small", ld, F(T.value), 1),
				d.value ? (X(), G("div", ud, F(d.value), 1)) : H("", !0)
			]),
			q("section", dd, [(X(!0), G(J, null, R(c.value, (e) => (X(), G("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": h(e).state
			}, [q("div", pd, [h(e).url ? (X(), G("img", {
				key: 0,
				src: h(e).url,
				alt: e
			}, null, 8, md)) : h(e).state === "running" ? (X(), G("span", hd, "出图中…")) : h(e).state === "error" ? (X(), G("span", gd, F(h(e).error), 1)) : (X(), G("span", _d, "未生成"))]), q("div", vd, [
				q("b", null, F(e), 1),
				h(e).state === "done" ? (X(), G("label", yd, [z(q("input", {
					"onUpdate:modelValue": (t) => h(e).keep = t,
					type: "checkbox"
				}, null, 8, bd), [[Tn, h(e).keep]]), n[27] ||= U(" 保留", -1)])) : H("", !0),
				q("button", {
					type: "button",
					disabled: !v.value,
					title: "换种子重画这一张",
					onClick: (t) => ne(e)
				}, "↻", 8, xd)
			])], 8, fd))), 128))])
		]));
	}
}), wd = "data-stgal-select-native", Td = "(max-width: 640px)", Ed = 0, Dd = /* @__PURE__ */ new WeakMap(), Od = /* @__PURE__ */ new WeakSet();
function kd(e, t, n, r) {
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
var Ad = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function jd(e) {
	if (Dd.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${Ad}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, Fd?.entry.select === e && Fd.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	Dd.set(e, o), e.setAttribute(wd, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), kd(e, HTMLSelectElement.prototype, "value", a), kd(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) Od.has(t) || (Od.add(t), kd(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => Fd?.entry === o ? zd() : Ld(o)), n.addEventListener("keydown", (e) => Ud(e, o)), a();
}
function Md(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function Nd(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function Pd(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!Nd(e)) {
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
var Fd = null;
function Id(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function Ld(e) {
	zd();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(Td).matches, i = `stgal-select-${++Ed}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(Pd(n))) a.style.setProperty(e, t);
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
	Fd = l, l.render();
	let u = Md(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), Rd(a, n, r), Vd(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && Bd(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && zd();
	}, f = (e) => {
		a.contains(e.target) || zd();
	}, p = () => zd();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => zd()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function Rd(e, t, n) {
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
function zd() {
	let e = Fd;
	Fd = null, e?.cleanup();
}
function Bd(e, t) {
	let { select: n, button: r } = e;
	zd(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function Vd(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function Hd(e, t) {
	e.active = t, e.render(), Vd(e.list);
}
function Ud(e, t) {
	if (e.key === "Tab") {
		zd();
		return;
	}
	let n = Fd?.entry === t ? Fd : null, r = Id(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), Ld(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), Hd(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), Hd(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), Hd(n, r[0]);
			return;
		case "End":
			e.preventDefault(), Hd(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), Bd(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), zd();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && Hd(n, o);
	}
}
var Wd = /* @__PURE__ */ new WeakSet();
function Gd(e) {
	if (Wd.has(e)) return;
	Wd.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	kd(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function Kd(e) {
	e instanceof HTMLSelectElement ? jd(e) : e instanceof HTMLInputElement && e.type === "range" && Gd(e), e.querySelectorAll?.("select").forEach((e) => jd(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => Gd(e));
}
function qd(e) {
	Kd(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && Kd(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || Dd.get(e)?.button.remove();
		});
		Fd && !Fd.entry.select.isConnected && zd();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), Fd && e.contains(Fd.entry.button) && zd();
	};
}
// src/ui/studio-root.ts
var Jd = "stgal-studio-root", Yd = null, Xd = null;
function Zd(e, t) {
	if (Yd) return;
	let n = document.createElement("div");
	n.id = Jd, n.className = "stgal-studio-overlay", En().appendChild(n), Yd = Cn(Cd, {
		host: e,
		settings: t,
		onClose: Qd
	}), Yd.mount(n), Xd = qd(n);
}
function Qd() {
	Xd?.(), Xd = null, Yd?.unmount(), Yd = null, document.getElementById(Jd)?.remove();
}
// src/ui/settings/sections.ts
function $d(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ef(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function tf(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function nf(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${$d(t)}</option>`).join("")}</select>`;
}
var rf = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function af(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${nf("data-stgal", "layout", rf, e)}
        </div>
    `;
}
function of(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function sf(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = ae.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${nf("data-stgal-reader", "window", _e, t.window)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <details><summary>纵向阅读 · 翻页、头像与底纱</summary>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${nf("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${nf("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${nf("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${nf("data-stgal-reader", "avatarStyle", lf("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${nf("data-stgal-reader", "edge", lf("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${nf("data-stgal-reader", "userSide", lf("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${nf("data-stgal-reader", "moodSize", lf("moodSize"), t.moodSize)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向情绪符号</span>
            ${nf("data-stgal-reader", "emotion", lf("emotion"), t.emotion)}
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
var cf = {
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
function lf(e) {
	let t = cf[e];
	return l[e].map((e) => [e, t[e]]);
}
var uf = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function df(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : uf.has(r) ? Number(e.value) : e.value;
			n.reader = yt({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, j(t), za.value++;
		});
	});
}
var ff = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, pf = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, mf = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function hf(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? $d(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function gf(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${nf("data-stgal-tb", "plate", wt.map((e) => [e, ff[e]]), t.plate)}
        </div>
        ${hf("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${nf("data-stgal-tb", "split", Lt.map((e) => [e, pf[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${hf("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${nf("data-stgal-tb", "dialogBarAlign", ot.map((e) => [e, mf[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function _f(e, t, n) {
	let r = (e) => {
		n.toolbar = $e({
			...n.toolbar,
			...e
		}), j(t), Ia.value++, i();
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
			let t = Gt();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = gf(n);
		}
	});
}
function vf(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function yf(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), j(t), $r(t, n);
	});
}
function bf() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n        <hr>\n        <b>默认背景</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"default-bg\"></button>\n        </div>\n        <small data-stgal=\"default-bg-hint\"></small>\n    ";
}
function xf(e, t) {
	e.querySelector("[data-stgal=\"default-bg\"]").textContent = t ? "移除默认背景" : "加入默认背景", e.querySelector("[data-stgal=\"default-bg-hint\"]").textContent = t ? `已加入内置的 ${Lr.length} 个场景（现代 ${Lr.filter((e) => !e.ancient).length}、古风 ${Lr.filter((e) => e.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。` : "内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。";
}
async function Sf(e) {
	let t = Er(new Uint8Array(await e.arrayBuffer()));
	return await fn(t), t.characterName;
}
function Cf(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await dn();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${$d(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${ef(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${$d(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${$d(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Zd(t, n)), xf(e, n.defaultBackgrounds), r("default-bg").addEventListener("click", () => {
		n.defaultBackgrounds = !n.defaultBackgrounds, j(t), La.value++, xf(e, n.defaultBackgrounds), $r(t, n), tf("success", n.defaultBackgrounds ? "已加入默认背景。" : "已移除默认背景。");
	});
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				tf("success", `已导入角色卡「${await Sf(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				tf("error", `导入失败：${e.message}`);
			}
			await a(), $r(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await hn(i), await a(), $r(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function wf() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Tf(e, t, n) {
	Object.assign(t, yt(n)), j(e), Xe(t.theme), _r(t), La.value++, $r(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function Ef(e, t, n, r) {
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
			Tf(t, n, i.settings), tf("success", "设置已导入。"), r();
		} catch (e) {
			tf("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var Df = ["data-tab"], Of = { class: "stgal-ix-bar" }, kf = { class: "stgal-ix-title" }, Af = { class: "stgal-set-location" }, jf = { class: "stgal-set-policy" }, Mf = { class: "stgal-set-main" }, Nf = ["aria-orientation"], Pf = {
	class: "stgal-set-category",
	"aria-hidden": "true"
}, Ff = [
	"data-stgal-set-tab",
	"tabindex",
	"aria-selected",
	"onClick"
], If = ["data-stgal-set-body"], Lf = 640, Rf = /* @__PURE__ */ K({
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
		], a = P(null), o = P(null), s = P(typeof window < "u" && window.innerWidth <= Lf), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="reader"><b>阅读方式</b>${af(c.chosenLayout.value)}${sf(s)}</div>
                <div data-stgal="theme">${Es(s)}</div>`, Os(u(t, "theme"), r, s), of(t, (e) => c.setLayout(e)), df(u(t, "reader"), r, s);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${_u()}</div><hr><div data-stgal="choices">${bu(s)}</div>`, vu(u(t, "playback")), Su(u(t, "choices"), r, s);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${ju(s)}</div>`, Nu(u(t, "stage"), r, s);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${gf(s)}</div>`, _f(u(t, "toolbar"), r, s);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${Fu(s)}</div>`, Iu(u(t, "draw"), r, s);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${bf()}</div>`, l = Cf(u(t, "assets"), r, s);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), an();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${vf(s)}</div><hr><div data-stgal="data">${wf()}</div>`, yf(t, r, s), Ef(t, r, s, () => {
					Ia.value++, d("data");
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
			let t = Fa.findIndex(([e]) => e === Z.value.tab), n = Fa.length, r = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (t + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1) + n) % n;
			p(Fa[r][0]), a.value?.querySelectorAll(".stgal-set-tab")[r]?.focus();
		}
		function p(e) {
			Z.value = {
				...Z.value,
				tab: e
			};
		}
		let m = P(Z.value.tab === "framing");
		return W(() => Z.value.tab, (e) => {
			e === "framing" && (m.value = !0), V(() => d(e));
		}), An(() => {
			if (Ho("open"), d(Z.value.tab), V(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= Lf);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), Fn(() => {
			Ho("close"), l?.(), c?.disconnect();
		}), (e, t) => (X(), G("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= L((e) => r("close"), ["self"]), t[2] ||= L(() => {}, ["stop"])]
		}, [q("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: N(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": M(Z).tab
		}, [q("header", Of, [
			q("b", kf, [t[3] ||= U("设置 ", -1), q("span", Af, "/　" + F(M(Fa).find(([e]) => e === M(Z).tab)?.[1]), 1)]),
			q("small", jf, F(M(Z).tab === "framing" ? "手动保存" : [
				"look",
				"play",
				"stage",
				"toolbar"
			].includes(M(Z).tab) ? "调整即生效" : ""), 1),
			q("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭设置",
				"data-stgal-settings-close": "",
				onClick: t[0] ||= (e) => r("close")
			}, "×")
		]), q("div", Mf, [
			q("nav", {
				class: "stgal-set-tabs",
				role: "tablist",
				"aria-label": "设置分区",
				"aria-orientation": s.value ? "horizontal" : "vertical",
				onKeydown: f
			}, [(X(!0), G(J, null, R(M(Pa), (e) => (X(), G(J, { key: e.label }, [q("span", Pf, F(e.label), 1), (X(!0), G(J, null, R(e.tabs, ([e, t]) => (X(), G("button", {
				key: e,
				type: "button",
				role: "tab",
				class: "stgal-set-tab",
				"data-stgal-set-tab": e,
				tabindex: M(Z).tab === e ? 0 : -1,
				"aria-selected": M(Z).tab === e,
				onClick: (t) => p(e)
			}, F(t), 9, Ff))), 128))], 64))), 128))], 40, Nf),
			m.value ? z((X(), Y(hu, In({
				key: 0,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": "framing"
			}, n), null, 16)), [[Dn, M(Z).tab === "framing"]]) : H("", !0),
			M(Z).tab === "framing" ? H("", !0) : (X(), G("div", {
				key: 1,
				ref_key: "bodyEl",
				ref: o,
				class: "stgal-set-body",
				role: "tabpanel",
				"data-stgal-set-body": M(Z).tab
			}, null, 8, If))
		])], 10, Df)]));
	}
}), zf = { class: "stgal-resume-label" }, Bf = 8e3, Vf = /* @__PURE__ */ K({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = B(() => t.store.resumeOffer.value), r = P(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = B(() => t.store.indexTab.value ? null : n.value);
		return W(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), Bf), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), Fn(a), (t, n) => (X(), Y(bn, { name: "stgal-resume" }, {
			default: kn(() => [s.value ? (X(), G("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= L(() => {}, ["stop"])
			}, [
				q("span", zf, [
					n[3] ||= U("上次读到", -1),
					q("b", null, "第 " + F(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (X(), G(J, { key: 0 }, [U(" · 第 " + F(s.value.page + 1) + " 页", 1)], 64)) : H("", !0)
				]),
				q("button", {
					type: "button",
					class: "stgal-resume-btn stgal-resume-go",
					"data-stgal-resume": "continue",
					onClick: n[0] ||= (t) => e.store.acceptResume()
				}, "继续"),
				q("button", {
					type: "button",
					class: "stgal-resume-btn",
					"data-stgal-resume": "latest",
					onClick: n[1] ||= (t) => e.store.jumpToEnd()
				}, "从最新开始")
			], 512)) : H("", !0)]),
			_: 1
		}));
	}
}), Hf = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, Uf = /* @__PURE__ */ K({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = P(""), i = null;
		return W(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), Fn(() => {
			i && clearTimeout(i);
		}), (e, t) => (X(), Y(bn, { name: "stgal-notice" }, {
			default: kn(() => [r.value ? (X(), G("div", Hf, F(r.value), 1)) : H("", !0)]),
			_: 1
		}));
	}
}), Wf = ["data-stage"], Gf = { class: "stgal-rewind-text" }, Kf = { class: "stgal-rewind-actions" }, qf = ["disabled"], Jf = ["disabled"], Yf = /* @__PURE__ */ K({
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
		return (t, n) => (X(), G("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [q("p", Gf, F(i.value === "confirm" ? M(Ii) : i.value === "swipe" ? M(Li) : a.value), 1), q("div", Kf, [i.value === "failed" ? H("", !0) : (X(), G("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, F(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, qf)), q("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, F(i.value === "failed" ? "知道了" : "取消"), 9, Jf)])], 8, Wf));
	}
}), Xf = ["data-drawer"], Zf = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, Qf = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, $f = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, ep = ["disabled"], tp = ["disabled"], np = ["disabled", "title"], rp = ["disabled"], ip = { class: "stgal-floors-tools" }, ap = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, op = ["value"], sp = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, cp = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], lp = { class: "stgal-floors-chapter-name" }, up = { "aria-hidden": "true" }, dp = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], fp = { class: "stgal-floors-no" }, pp = { class: "stgal-floors-copy" }, mp = { class: "stgal-floors-who" }, hp = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, gp = {
	key: 1,
	class: "stgal-floors-mark"
}, _p = { class: "stgal-floors-text" }, vp = ["aria-label"], yp = {
	key: 2,
	class: "stgal-floors-empty"
}, bp = ["data-stgal-recall-floor"], xp = { class: "stgal-floors-head" }, Sp = ["aria-expanded"], Cp = { class: "stgal-floors-meta" }, wp = { key: 0 }, Tp = { key: 1 }, Ep = ["aria-expanded"], Dp = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], Op = {
	key: 0,
	class: "stgal-recall-name"
}, kp = { class: "stgal-recall-text" }, Ap = {
	key: 2,
	class: "stgal-floors-empty"
}, jp = { class: "stgal-floors-nav" }, Mp = ["disabled"], Np = ["disabled"], Pp = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, Fp = 28, Ip = /* @__PURE__ */ K({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = $i(Date.now()), i = P(Yi());
		W(i, (e) => Xi(e));
		let a = P(/* @__PURE__ */ new Set()), o = B(() => n.indexFloors.value), s = B(() => new Map(o.value.map((e) => [e.floor, e]))), c = B(() => ra(o.value, i.value, a.value, r)), l = B(() => ia(c.value)), u = B(() => n.position.value?.floor ?? -1), d = B(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = P(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = P(""), m = B(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = B(() => {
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
		let x = B(() => aa(l.value.offsets, l.value.total, _.value, v.value)), S = B(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		An(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), V(() => w(f.value));
		}), Fn(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = oa(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - Zi.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		W(i, () => void V(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = P(t.narrow);
		W(() => t.narrow, (e) => {
			E.value = e;
		});
		function D(e) {
			E.value = e, e && V(() => w(f.value));
		}
		let O = null;
		function ee(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			O = E.value || n.clientX - r <= Fp ? {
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
		function ne(e) {
			f.value = e, p.value = "", t.narrow && (E.value = !1);
		}
		let k = P(!1);
		W(f, () => {
			k.value = !1;
		});
		let re = P("");
		function ie() {
			let e = String(re.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = la(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = sa(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, V(() => w(s.floor));
		}
		let ae = B(() => n.farUnreadFloor.value), oe = B(() => d.value >= 0), A = B(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), se = B(() => n.position.value?.floor === f.value ? n.position.value.page : -1), ce = {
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
			n && (f.value = n.floor, V(() => w(n.floor)));
		}
		let de = P(null);
		return W(f, () => void V(() => {
			let e = de.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (X(), G("div", {
			class: N(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: ee,
			onTouchendPassive: te
		}, [
			q("aside", Zf, [
				q("p", Qf, F(h.value), 1),
				q("div", $f, [
					q("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !oe.value,
						onClick: _[0] ||= (e) => M(n).indexJump("resume")
					}, "续读", 8, ep),
					q("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => M(n).indexJump("first")
					}, "第一楼", 8, tp),
					q("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: ae.value == null,
						title: ae.value == null ? "没有未读的楼" : `第 ${ae.value} 楼`,
						onClick: _[2] ||= (e) => M(n).indexJump("unread")
					}, "最远未读", 8, np),
					q("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => M(n).indexJump("latest")
					}, "最新", 8, rp)
				]),
				q("div", ip, [q("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: L(ie, ["prevent"])
				}, [_[14] ||= q("svg", {
					viewBox: "0 0 24 24",
					width: "15",
					height: "15",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"aria-hidden": "true"
				}, [q("circle", {
					cx: "11",
					cy: "11",
					r: "7"
				}), q("path", { d: "m20 20-3.5-3.5" })], -1), z(q("input", {
					"onUpdate:modelValue": _[4] ||= (e) => re.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[xn, re.value]])], 32), q("label", ap, [_[15] ||= q("span", { class: "stgal-sr" }, "楼层分组", -1), z(q("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(X(!0), G(J, null, R(M(Ki), ([e, t]) => (X(), G("option", {
					key: e,
					value: e
				}, F(t), 9, op))), 128))], 512), [[yn, i.value]])])]),
				p.value ? (X(), G("p", sp, F(p.value), 1)) : H("", !0),
				c.value.length ? (X(), G("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [q("div", {
					class: "stgal-floors-inner",
					style: I({ height: `${l.value.total}px` })
				}, [(X(!0), G(J, null, R(S.value, (e) => (X(), G(J, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (X(), G("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: I({
						top: `${e.top}px`,
						height: `${M(Zi).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					q("span", lp, F(e.row.name), 1),
					q("small", null, F(e.row.count) + " 楼", 1),
					q("i", up, F(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, cp)) : (X(), G("button", {
					key: 1,
					type: "button",
					class: N(["stgal-floors-row stgal-floors-floor", [`is-${M(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: I({
						top: `${e.top}px`,
						height: `${M(Zi).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": M(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => ne(e.row.floor)
				}, [
					q("span", fp, F(e.row.floor), 1),
					q("span", pp, [q("span", mp, [q("b", null, F(M(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (X(), G("small", hp, "当前")) : e.row.floor === d.value ? (X(), G("small", gp, "书签")) : H("", !0)]), q("span", _p, F(M(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					M(n).floorState(e.row.floor) === "read" ? H("", !0) : (X(), G("i", {
						key: 0,
						class: N(["stgal-floors-dot", `is-${M(n).floorState(e.row.floor)}`]),
						"aria-label": ce[M(n).floorState(e.row.floor)]
					}, null, 10, vp))
				], 14, dp))], 64))), 128))], 4)], 544)) : (X(), G("p", yp, "没有可读的楼层"))
			]),
			e.narrow ? (X(), G("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => D(!1)
			})) : H("", !0),
			A.value ? (X(), G("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": A.value.floor
			}, [
				q("header", xp, [
					e.narrow ? (X(), G("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": E.value,
						onClick: _[7] ||= (e) => D(!E.value)
					}, [..._[16] ||= [q("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [q("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), U("楼层 ", -1)]], 8, Sp)) : H("", !0),
					q("p", Cp, [
						q("span", null, "第 " + F(A.value.floor) + " 楼", 1),
						A.value.place ? (X(), G("span", wp, F(A.value.place), 1)) : H("", !0),
						A.value.day ? (X(), G("span", Tp, F(M(ta)(A.value.day, M(r))), 1)) : H("", !0),
						q("span", { class: N(`is-${A.value.state}`) }, F(ce[A.value.state]), 3)
					]),
					q("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => M(n).jumpTo(M(n).floorStart(A.value.floor))
					}, "阅读"),
					q("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": k.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => k.value = !k.value
					}, "重来", 8, Ep)
				]),
				k.value ? (X(), Y(Yf, {
					key: 0,
					store: M(n),
					target: M(n).floorRewindTarget(A.value.floor),
					onDone: _[10] ||= (e) => k.value = !1
				}, null, 8, ["store", "target"])) : H("", !0),
				A.value.lines.length ? (X(), G("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: de,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(X(!0), G(J, null, R(A.value.lines, (e) => (X(), G("li", { key: e.index }, [q("button", {
					type: "button",
					class: N(["stgal-recall-line", {
						"is-unread": !le(A.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === se.value ? "true" : void 0,
					onClick: (t) => M(n).jumpTo(e.index)
				}, [e.label ? (X(), G("b", Op, F(e.label), 1)) : H("", !0), q("span", kp, F(e.text), 1)], 10, Dp)]))), 128))], 512)) : (X(), G("p", Ap, "这楼没有可读的文字")),
				q("footer", jp, [
					q("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: A.value.pos <= 0,
						onClick: _[11] ||= (e) => ue(-1)
					}, "← 上一楼", 8, Mp),
					q("span", null, F(A.value.pos + 1) + " / " + F(o.value.length), 1),
					q("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: A.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => ue(1)
					}, "下一楼 →", 8, Np)
				])
			], 8, bp)) : (X(), G("div", Pp, [
				e.narrow ? (X(), G("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => D(!0)
				}, "楼层")) : H("", !0),
				_[17] ||= q("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				q("h3", null, F(m.value) + " / " + F(o.value.length) + " 楼", 1),
				_[18] ||= q("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, Xf));
	}
}), Lp = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, Rp = { class: "stgal-saves-side" }, zp = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, Bp = ["disabled"], Vp = ["disabled", "title"], Hp = { "data-stgal-save-count": "" }, Up = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, Wp = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], Gp = ["src"], Kp = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, qp = { class: "stgal-saves-copy" }, Jp = {
	key: 0,
	class: "stgal-saves-tag"
}, Yp = {
	key: 1,
	class: "stgal-saves-empty"
}, Xp = ["data-stgal-detail"], Zp = { class: "stgal-saves-hero" }, Qp = ["src"], $p = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, em = { class: "stgal-saves-meta" }, tm = { key: 0 }, nm = {
	key: 1,
	class: "stgal-saves-title"
}, rm = {
	key: 2,
	class: "stgal-saves-head"
}, im = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, am = {
	key: 5,
	class: "stgal-saves-actions"
}, om = ["disabled"], sm = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, cm = /* @__PURE__ */ K({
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
		}), r = B(() => t.store.saveSlots.value.length), i = B(() => r.value >= 10), a = B(() => !!t.store.position.value), o = P(""), s = B(() => n.value.find((e) => e.key === o.value) ?? null);
		W(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = P(""), l = P(!1), u = P(""), d = P(null);
		W(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : Yo(e);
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
			t.store.quickSave() && (o.value = vi);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await V(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === Yo(e) ? "" : u.value), !1);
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
		return (t, p) => (X(), G("div", Lp, [q("aside", Rp, [q("div", zp, [q("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, Bp), q("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= U(" 存到新档位", -1), q("small", Hp, F(r.value) + "/" + F(M(10)), 1)], 8, Vp)]), n.value.length ? (X(), G("ol", Up, [(X(!0), G(J, null, R(n.value, (t) => (X(), G("li", { key: t.key }, [q("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (X(), G("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, Gp)) : (X(), G("span", Kp)), q("span", qp, [q("strong", null, [t.isQuick ? (X(), G("i", Jp, "快速")) : H("", !0), U(F(f(t)), 1)]), q("small", null, F(M(Yo)(t)) + " · " + F(m(t.at)), 1)])], 8, Wp)]))), 128))])) : (X(), G("p", Yp, "还没有存档"))]), s.value ? (X(), G("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			q("div", Zp, [e.store.thumbUrl(s.value.thumb) ? (X(), G("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, Qp)) : (X(), G("span", $p))]),
			q("p", em, [
				q("span", null, F(M(Yo)(s.value)), 1),
				s.value.place ? (X(), G("span", tm, F(s.value.place), 1)) : H("", !0),
				q("span", null, F(m(s.value.at)), 1)
			]),
			l.value ? z((X(), G("input", {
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
			}, null, 544)), [[xn, u.value]]) : (X(), G("h3", nm, F(f(s.value)), 1)),
			s.value.head ? (X(), G("p", rm, F(s.value.head), 1)) : H("", !0),
			c.value === "rewind" ? (X(), Y(Yf, {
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
			}, null, 8, ["store", "target"])) : c.value ? (X(), G("div", im, [
				q("span", null, F(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				q("button", {
					type: "button",
					class: N(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, F(c.value === "delete" ? "删除" : "覆盖"), 3),
				q("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (X(), G("div", am, [
				q("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-primary",
					"data-stgal-act": "read",
					onClick: p[6] ||= (e) => v(s.value)
				}, "阅读"),
				q("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rewind",
					title: "从这个存档开一个新分支聊天，原聊天不变",
					onClick: p[7] ||= (e) => c.value = "rewind"
				}, "重来"),
				q("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "rename",
					onClick: p[8] ||= (e) => y(s.value)
				}, "改名"),
				q("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "overwrite",
					disabled: !a.value,
					onClick: p[9] ||= (e) => c.value = "overwrite"
				}, "覆盖", 8, om),
				q("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, Xp)) : (X(), G("div", sm, [p[12] ||= q("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), q("p", null, F(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), lm = ["data-tab"], um = { class: "stgal-ix-bar" }, dm = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, fm = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], pm = 640, mm = /* @__PURE__ */ K({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = P(null), n = P(typeof window < "u" && window.innerWidth <= pm), r = null;
		An(() => {
			if (V(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= pm);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), Fn(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (X(), G("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= L((t) => e.store.closeIndex(), ["self"]), a[2] ||= L(() => {}, ["stop"])]
		}, [q("section", {
			ref_key: "el",
			ref: t,
			class: N(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [q("header", um, [
			a[3] ||= q("b", { class: "stgal-ix-title" }, "目录", -1),
			q("div", dm, [(X(), G(J, null, R(i, ([t, n]) => q("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, F(n), 9, fm)), 64))]),
			q("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (X(), Y(Ip, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (X(), Y(cm, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, lm));
	}
}), hm = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], gm = {
	key: 0,
	class: "stgal-title-main"
}, _m = {
	key: 1,
	class: "stgal-title-sub"
}, vm = /* @__PURE__ */ K({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let n = e, r = B(() => n.title.card.value), i = B(() => Re(t.value).tone);
		return (t, n) => r.value ? (X(), G("div", {
			key: r.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": r.value.ancient ? void 0 : i.value,
			"data-stgal-ancient": r.value.ancient || void 0,
			"data-igs-seal": r.value.seal,
			style: I({ "--stgal-title-ms": `${r.value.ms}ms` }),
			onClick: n[0] ||= L((t) => e.title.dismiss(), ["stop"])
		}, [r.value.main ? (X(), G("div", gm, F(r.value.main), 1)) : H("", !0), r.value.sub ? (X(), G("div", _m, F(r.value.sub), 1)) : H("", !0)], 12, hm)) : H("", !0);
	}
}), ym = [
	"data-stgal-choice-source",
	"data-igs-pos",
	"data-igs-width",
	"data-igs-panel"
], bm = [
	"data-stgal-choice",
	"data-stgal-choice-dice",
	"onClick"
], xm = {
	key: 0,
	class: "igs-option-row",
	"data-stgal-choice-quick": ""
}, Sm = ["data-stgal-choice", "onClick"], Cm = ["data-stgal-choice"], wm = {
	key: 1,
	class: "igs-option-panel igs-option-items",
	"data-stgal-item-pick": ""
}, Tm = { class: "igs-option-grid" }, Em = ["data-stgal-item", "onClick"], Dm = ["src"], Om = { class: "igs-option-item-name" }, km = {
	key: 1,
	class: "igs-option-item-desc"
}, Am = { class: "igs-option-row" }, jm = {
	key: 2,
	class: "igs-option-panel igs-option-actions",
	"data-stgal-item-actions": ""
}, Mm = { class: "igs-option-panel-title" }, Nm = {
	key: 0,
	class: "igs-option-panel-desc"
}, Pm = { class: "igs-option-row" }, Fm = ["data-stgal-give", "onClick"], Im = /* @__PURE__ */ K({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = B(() => t.store.choices.value), r = B(() => t.store.itemPanel.value), i = B(() => (Ra.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), a = B(() => (Ra.value, t.settings.choices.position)), o = B(() => (Ra.value, t.settings.choices.widthFollowsText ? "text" : "dialog")), s = B(() => n.value?.options.length ?? 0), c = B(() => s.value + (n.value?.quick.length ?? 0)), l = B(() => r.value?.item ? n.value?.items.find((e) => e.name === r.value.item) ?? null : null), u = (e) => (or.value, sr.value?.url(e) ?? null), d = P(null);
		W(() => t.store.choiceFocus.value, async (e) => {
			if (e < 0) return;
			await V();
			let t = d.value?.querySelector(`[data-stgal-choice="${e}"]`);
			t?.focus({ preventScroll: !1 }), t?.scrollIntoView({ block: "nearest" });
		});
		let f = (e) => e < 9 ? {
			"aria-keyshortcuts": String(e + 1),
			title: `按 ${e + 1} 选择`
		} : {};
		function p(e) {
			e.target?.matches?.("button") && Ho("hover");
		}
		return (t, m) => n.value ? (X(), G("div", {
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
			style: I(i.value),
			onClick: m[6] ||= L(() => {}, ["stop"]),
			onPointerenterCapture: p
		}, [r.value ? l.value ? (X(), G("div", jm, [
			q("div", Mm, "【" + F(l.value.name) + "】", 1),
			l.value.note ? (X(), G("div", Nm, F(l.value.note), 1)) : H("", !0),
			q("div", Pm, [
				q("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "use",
					onClick: m[2] ||= (t) => e.store.itemAction("use")
				}, "使用"),
				(X(!0), G(J, null, R(e.store.giveTo.value, (t) => (X(), G("button", {
					key: t,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					"data-stgal-give": t,
					onClick: (n) => e.store.itemAction("give", t)
				}, "交给" + F(t), 9, Fm))), 128)),
				e.store.giveTo.value.length ? H("", !0) : (X(), G("button", {
					key: 0,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					title: "只填入输入框，补上要交给的人再发送",
					onClick: m[3] ||= (t) => e.store.itemAction("give")
				}, "交给…")),
				q("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "inspect",
					onClick: m[4] ||= (t) => e.store.itemAction("inspect")
				}, "查看"),
				q("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-back": "",
					onClick: m[5] ||= (t) => e.store.openItem(null)
				}, "返回")
			])
		])) : (X(), G("div", wm, [q("div", Tm, [(X(!0), G(J, null, R(n.value.items, (t) => (X(), G("button", {
			key: t.name,
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-item",
			"data-stgal-item": t.name,
			onClick: (n) => e.store.openItem(t.name)
		}, [
			u(t.name) ? (X(), G("img", {
				key: 0,
				class: "igs-option-item-img",
				src: u(t.name),
				alt: "",
				draggable: "false"
			}, null, 8, Dm)) : H("", !0),
			q("span", Om, [U(F(t.name), 1), t.held > 1 ? (X(), G(J, { key: 0 }, [U(" ×" + F(t.held), 1)], 64)) : H("", !0)]),
			t.note ? (X(), G("span", km, F(t.note), 1)) : H("", !0)
		], 8, Em))), 128))]), q("div", Am, [q("button", {
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-mini",
			"data-stgal-item-back": "",
			onClick: m[1] ||= (t) => e.store.openItem(null)
		}, "返回")])])) : (X(), G(J, { key: 0 }, [
			(X(!0), G(J, null, R(n.value.options, (t, r) => (X(), G("button", In({
				key: `o:${n.value.floor}:${r}:${t}`,
				type: "button",
				class: ["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }],
				"data-stgal-choice": r,
				"data-stgal-choice-dice": n.value.dice[r] || void 0
			}, { ref_for: !0 }, f(r), { onClick: (t) => e.store.choose(r) }), F(t), 17, bm))), 128)),
			n.value.quick.length ? (X(), G("div", xm, [(X(!0), G(J, null, R(n.value.quick, (t, n) => (X(), G("button", In({
				key: `q:${n}:${t}`,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-option-mini",
				"data-stgal-choice": s.value + n
			}, { ref_for: !0 }, f(s.value + n), { onClick: (t) => e.store.choose(s.value + n) }), F(t), 17, Sm))), 128))])) : H("", !0),
			n.value.items.length ? (X(), G("button", In({
				key: 1,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-item-entry-bubble",
				"data-stgal-choice": c.value,
				"data-stgal-choice-items": ""
			}, f(c.value), { onClick: m[0] ||= (t) => e.store.choose(c.value) }), "使用物品", 16, Cm)) : H("", !0)
		], 64))], 44, ym)) : H("", !0);
	}
});
// src/ui/title-card.ts
function Lm(e) {
	let { store: n, settings: r } = e, i = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, a = P(null), o = 0, s = null;
	function c() {
		return s != null && i.clear(s), s = null, a.value ? (a.value = null, !0) : !1;
	}
	function l(e, n) {
		c();
		let l = ge(r.scene.transition.speed, Re(t.value).titleCard?.minMs);
		a.value = {
			...e,
			id: ++o,
			ms: l,
			ancient: n,
			seal: Array.from(e.main)[0] ?? ""
		}, Uo("title"), s = i.set(() => {
			s = null, a.value = null;
		}, l);
	}
	let u = W(() => n.arrival.value, (t) => {
		c(), La.value;
		let i = r.scene.titleCard;
		if (!t?.fresh || !i.enabled || e.layout.value === "log" || e.still()) return;
		let a = n.steps.value, o = n.worldview.value === "ancient", s = f(be(a, t.from), be(a, t.index), {
			onLocation: i.onLocation,
			onTime: i.onTime,
			ancient: o
		});
		s && l(s, o);
	}), d = W(() => e.skipping(), (e) => {
		e && c();
	}), p = W(() => e.layout.value, (e) => {
		e === "log" && c();
	});
	function m() {
		u(), d(), p(), c();
	}
	return {
		card: a,
		dismiss: c,
		dispose: m,
		isOpen: () => a.value !== null
	};
}
// src/ui/window/floating.ts
function Rm() {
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
var zm = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, Bm = "button, select, input, textarea, label, a, [role=\"button\"]";
function Vm(e) {
	let t = P(null), n = P("");
	function r() {
		let n = e.value;
		t.value = At(n) ? E(n, Rm(), C(n), zm()) : null;
	}
	W(e, r, { immediate: !0 });
	function i() {
		t.value &&= Se(t.value, Rm());
	}
	let a = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", i), globalThis.addEventListener?.("orientationchange", i), a?.addEventListener("resize", i), a?.addEventListener("scroll", i);
	let o = null;
	function s(r, i, a) {
		let s = t.value, c = e.value;
		if (!s || !At(c) || r.button !== 0) return;
		let l = r.clientX, u = r.clientY, d = a === "resize";
		d && (r.preventDefault(), n.value = a);
		let f = (e) => {
			let r = e.clientX - l, o = e.clientY - u;
			!d && Math.hypot(r, o) < 6 || (d = !0, n.value = a, e.preventDefault(), t.value = i(s, r, o, Rm()));
		}, p = () => {
			o?.(), d && t.value && je(c, t.value), n.value = "";
		};
		o?.(), document.addEventListener("pointermove", f), document.addEventListener("pointerup", p), document.addEventListener("pointercancel", p), o = () => {
			document.removeEventListener("pointermove", f), document.removeEventListener("pointerup", p), document.removeEventListener("pointercancel", p), o = null;
		};
	}
	function c(e) {
		e.target?.closest?.(Bm) || s(e, Oe, "move");
	}
	function l(e, t) {
		t.stopPropagation(), s(t, (t, n, r, i) => Te(t, e, n, r, i), "resize");
	}
	let u = B(() => {
		let e = t.value;
		return e ? {
			left: `${e.left}px`,
			top: `${e.top}px`,
			width: `${e.width}px`,
			height: `${e.height}px`
		} : void 0;
	});
	return Fn(() => {
		o?.(), globalThis.removeEventListener?.("resize", i), globalThis.removeEventListener?.("orientationchange", i), a?.removeEventListener("resize", i), a?.removeEventListener("scroll", i);
	}), {
		rect: t,
		style: u,
		dragging: n,
		onBarPointerDown: c,
		onCornerPointerDown: l
	};
}
// src/ui/window/placement.ts
var Hm = "data-stgal-embed", Um = (e, t) => e.getAttribute(t) === "true";
function Wm(e) {
	let t = [...e.querySelectorAll(":scope > .mes")], n = t[h(t.map((e) => ({
		isUser: Um(e, "is_user"),
		isSystem: Um(e, "is_system")
	})))], r = n?.querySelector(".mes_block > .mes_text");
	return n && r ? {
		mes: n,
		block: r.parentElement,
		text: r
	} : null;
}
function Gm(e) {
	let t = globalThis.visualViewport?.height || globalThis.innerHeight || 0, n = e ? e.getBoundingClientRect().top : t;
	return Math.max(0, Math.round(n > 0 ? Math.min(n, t) : t));
}
function Km(e, t) {
	let n = P(!1);
	W(e, (e, n, a) => {
		let o = t();
		o && (e === "dock" && a(r(o)), e === "embedded" && a(i(o)));
	}, { immediate: !0 });
	function r(e) {
		let t = document.getElementById("form_sheld"), n = () => e.style.setProperty("--stgal-dock-h", `${Gm(t)}px`);
		n();
		let r = globalThis.visualViewport, i = typeof ResizeObserver == "function" && t ? new ResizeObserver(n) : null;
		return t && i?.observe(t), globalThis.addEventListener("resize", n), r?.addEventListener("resize", n), r?.addEventListener("scroll", n), () => {
			i?.disconnect(), globalThis.removeEventListener("resize", n), r?.removeEventListener("resize", n), r?.removeEventListener("scroll", n), e.style.removeProperty("--stgal-dock-h");
		};
	}
	function i(e) {
		let t = document.getElementById("chat"), r = null, i = () => {
			r?.removeAttribute(Hm), r = null;
		}, a = () => {
			let a = t ? Wm(t) : null;
			if (!a) i(), e.parentElement !== document.body && document.body.appendChild(e), n.value = !1;
			else {
				if (r !== a.mes && (i(), r = a.mes, r.setAttribute(Hm, "")), e.nextElementSibling !== a.text || e.parentElement !== a.block) {
					let n = e.contains(document.activeElement);
					a.block.insertBefore(e, a.text), n && e.querySelector(".stgal-overlay")?.focus({ preventScroll: !0 }), requestAnimationFrame(() => qm(t, e));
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
function qm(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
	r.bottom > n.bottom ? e.scrollTop += Math.min(r.bottom - n.bottom, r.top - n.top) : r.top < n.top && (e.scrollTop -= n.top - r.top);
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var Jm = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], Ym = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-worldview",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], Xm = {
	key: 0,
	class: "stgal-fullscreen-notice",
	role: "status"
}, Zm = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, Qm = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, $m = { id: "igs-bar-btns" }, eh = { id: "igs-bar-pinned" }, th = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], nh = ["innerHTML"], rh = { class: "stgal-stage-body" }, ih = {
	key: 4,
	class: "stgal-empty"
}, ah = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, oh = ["data-igs-dialog-skin"], sh = ["data-stgal-corner", "onPointerdown"], ch = /* @__PURE__ */ K({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: n }) {
		let r = e, i = n, a = $o(r.host, r.settings), o = Nn(() => import("./modules/HudBar.js")), s = r.settings.modules.hud === !0, c = B(() => a.cast.value);
		W([
			a.steps,
			a.cursor,
			ar
		], () => ar.value?.update(a.steps.value, a.cursor.value), { immediate: !0 });
		let l = B(() => Re(t.value)), u = P(null);
		W([u, () => l.value.id], ([e], t, n) => {
			e && n(We(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = B(() => l.value.dread === void 0 ? void 0 : String(l.value.dread));
		W(() => a.worldview.value, (e) => Ht(e), { immediate: !0 });
		let f = B(() => (za.value, r.settings.reader.window)), p = B(() => At(f.value)), m = Vm(f), h = () => document.getElementById("stgal-root"), g = Km(f, h), _ = B(() => f.value === "embedded" && !g.embedded.value ? "overlay" : f.value), y = Sn(h), b = B(() => {
			za.value;
			let e = r.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		W(u, (e, t, n) => {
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
		let x = P(qe());
		W(x, (e) => _t(e));
		let S = P(!1), C = B(() => a.layout.value === "adv"), w = B(() => !S.value && !!a.choices.value);
		W(() => a.layout.value, () => {
			S.value = !1;
		});
		let T = () => !!document.querySelector(".stgal-gallery-overlay"), E = ns({
			hold: {
				active: () => D.isOpen(),
				release: () => D.dismiss()
			},
			host: r.host,
			store: a,
			dialogHidden: S,
			overlayOpen: () => a.indexTab.value !== "" || Z.value.open || T(),
			pageActive: () => document.visibilityState !== "hidden"
		}), D = Lm({
			store: a,
			settings: r.settings,
			still: () => !!E.skip.value || po(),
			skipping: () => !!E.skip.value,
			layout: a.layout
		});
		W(() => a.arrival.value, (e) => {
			if (!e?.fresh || E.skip.value) return;
			let t = a.steps.value;
			for (let n = Math.max(0, e.from + 1); n <= e.index; n++) if (t[n]?.event.kind === "item") {
				Uo("item-gain");
				return;
			}
		});
		let O = {
			host: r.host,
			settings: r.settings,
			store: a,
			dialogHidden: S,
			hasDialog: C,
			playback: E,
			fullscreen: y
		}, ee = B(() => E.skip.value ? E.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : E.auto.value ? E.pause.value ? `自动播放 · ${es[E.pause.value]}` : "自动播放" : ""), te = B(() => (Ia.value, Ot({
			settings: r.settings.toolbar,
			available: (e) => Ss(e, O),
			dialogShown: C.value && !S.value && qo(a.current.value?.event)
		})));
		jn(Cs, {
			ctx: O,
			placement: te,
			align: B(() => (Ia.value, r.settings.toolbar.dialogBarAlign))
		});
		let ne = B(() => (Ia.value, r.settings.toolbar.plate)), k = B(() => {
			Ia.value;
			let e = Ue(r.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function re() {
			Va() ? i("close") : A.value?.focus({ preventScroll: !0 });
		}
		let ie = P(null);
		function ae() {
			let e = u.value, t = ie.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = mt(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		W([u, () => l.value.id], () => void V(ae), { flush: "post" });
		let oe = B(() => {
			switch (a.layout.value) {
				case "nvl": return Qc;
				case "log": return vl;
				default: return Hc;
			}
		}), A = P(null), se = a.chosenLayout.value === "log" ? "adv" : a.chosenLayout.value;
		function ce(e) {
			switch (e) {
				case "close": return i("close"), !0;
				case "next": return S.value ? S.value = !1 : E.advance(), !0;
				case "force-skip": return E.toggleSkip("all"), !0;
				case "log": return !a.autoLog.value && (a.chosenLayout.value === "log" ? a.setLayout(se) : (se = a.chosenLayout.value, a.setLayout("log")), !0);
				case "turn-first": return a.indexJump("first");
				case "turn-latest": return a.jumpToEnd(), !0;
			}
			let t = xs.get(e);
			return !t?.run || !Ss(e, O) || t.disabled?.(O) ? !1 : (t.run(O), !0);
		}
		function le(e) {
			if (T()) return;
			let t = us(e, A.value);
			if (t) {
				if (Z.value.open) t === "close" && (e.preventDefault(), re());
				else if (a.indexTab.value) t === "close" && (e.preventDefault(), a.closeIndex());
				else if (is.has(t)) {
					if (!w.value) return;
					e.preventDefault(), t === "choice" ? a.choose(ze(e.code)) : a.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && y.active.value ? (e.preventDefault(), y.exit()) : t === "close" && w.value && a.collapseChoices() ? (e.preventDefault(), A.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), ce(t));
			}
		}
		let ue = null, de = null;
		function fe() {
			document.visibilityState === "hidden" && a.flushProgress();
		}
		return An(() => {
			a.refresh(), ue = ir(r.host, () => void a.refresh()), de = Da(() => void a.refresh()), document.addEventListener("keydown", le), document.addEventListener("visibilitychange", fe), A.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", a.flushProgress);
		}), Fn(() => {
			Z.value.open && Va(), E.dispose(), D.dispose(), a.flushProgress(), ar.value?.stop(), ue?.(), de?.(), document.removeEventListener("keydown", le), document.removeEventListener("visibilitychange", fe), window.removeEventListener("pagehide", a.flushProgress);
		}), (t, n) => (X(), G("div", {
			ref_key: "overlayEl",
			ref: A,
			class: "stgal-overlay",
			"data-stgal-window": _.value,
			"data-stgal-fullscreen": M(y).active.value || void 0,
			"data-stgal-dragging": M(m).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [q("div", {
			ref_key: "stageEl",
			ref: u,
			class: N(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !x.value,
				"igs-dialog-hidden": S.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value,
			"data-stgal-worldview": M(a).worldview.value,
			"data-igs-bar-plate": ne.value,
			style: I([
				k.value,
				b.value,
				M(y).active.value ? void 0 : M(m).style.value
			]),
			"data-stgal-auto": M(E).auto.value ? "1" : void 0,
			"data-stgal-skip": M(E).skip.value || void 0,
			"data-stgal-pause": M(E).pause.value || void 0
		}, [
			M(y).notice.value ? (X(), G("div", Xm, F(M(y).notice.value), 1)) : H("", !0),
			q("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[2] ||= (e) => M(y).active.value || M(m).onBarPointerDown(e)
			}, [
				n[4] ||= q("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				ee.value ? (X(), G("span", Zm, F(ee.value), 1)) : H("", !0),
				q("div", Qm, [
					z(q("div", $m, [(X(!0), G(J, null, R(te.value.top, (e) => (X(), Y(Bs, {
						id: e.id,
						key: e.id,
						ctx: O,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Dn, !x.value]]),
					q("div", eh, [(X(!0), G(J, null, R(te.value.pinned, (e) => (X(), Y(Bs, {
						id: e.id,
						key: e.id,
						ctx: O,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))]),
					q("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: x.value ? "展开工具栏" : "收起工具栏",
						"aria-label": x.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !x.value,
						onClick: n[0] ||= (e) => x.value = !x.value,
						innerHTML: M(Q).toggleBar
					}, null, 8, th),
					q("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[1] ||= (e) => i("close"),
						innerHTML: M(Q).close
					}, null, 8, nh)
				])
			], 32),
			q("main", rh, [
				n[6] ||= q("div", {
					class: "igs-click-layer",
					"aria-hidden": "true"
				}, null, -1),
				s ? (X(), Y(M(o), {
					key: 0,
					scene: M(a).scene.value,
					cast: c.value,
					suppressed: w.value
				}, null, 8, [
					"scene",
					"cast",
					"suppressed"
				])) : H("", !0),
				(X(), Y(On(oe.value), { store: M(a) }, null, 8, ["store"])),
				w.value ? (X(), Y(Im, {
					key: 1,
					store: M(a),
					settings: e.settings,
					"data-stgal-choice-layout": M(a).layout.value
				}, null, 8, [
					"store",
					"settings",
					"data-stgal-choice-layout"
				])) : H("", !0),
				Mn(vm, { title: M(D) }, null, 8, ["title"]),
				Mn(Vf, { store: M(a) }, null, 8, ["store"]),
				Mn(Uf, { store: M(a) }, null, 8, ["store"]),
				M(a).indexTab.value ? (X(), Y(mm, {
					key: 2,
					store: M(a)
				}, null, 8, ["store"])) : H("", !0),
				M(Z).open ? (X(), Y(Rf, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: M(a),
					onClose: re
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : H("", !0),
				M(a).steps.value.length ? H("", !0) : (X(), G("div", ih, "当前聊天没有可演出的内容。")),
				q("div", ah, [q("div", {
					ref_key: "probeEl",
					ref: ie,
					class: "igs-dialog",
					"data-igs-dialog-skin": l.value.id
				}, [...n[5] ||= [q("div", { class: "igs-text" }, "　", -1)]], 8, oh)])
			]),
			p.value && !M(y).active.value ? (X(!0), G(J, { key: 1 }, R(M(v), (e) => (X(), G("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => M(m).onCornerPointerDown(e, t),
				onClick: n[3] ||= L(() => {}, ["stop"])
			}, null, 40, sh))), 128)) : H("", !0)
		], 14, Ym)], 8, Jm));
	}
}), lh = "stgal-root", uh = null, dh = null;
function fh() {
	return !!document.getElementById(lh);
}
function ph(e, t) {
	if (document.getElementById(lh)) return;
	let n = document.createElement("div");
	n.id = lh, document.body.appendChild(n), Po(t), uh = Cn(ch, {
		host: e,
		settings: t,
		onClose: () => mh()
	}), uh.mount(n), dh = qd(n);
}
function mh() {
	dh?.(), dh = null, uh &&= (uh.unmount(), null), document.getElementById(lh)?.remove(), Fo();
}
// src/host/power.ts
var hh = /* @__PURE__ */ new Set();
function gh(e) {
	return hh.add(e), () => hh.delete(e);
}
async function _h(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, j(e), n || mh();
		for (let e of hh) e(n);
		await $r(e, t), await rn({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var vh = "stgal-qr", yh = "ST-Gal", bh = null, xh = null;
function Sh() {
	xh?.remove(), xh = null;
}
function Ch(e, t) {
	Sh();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", Sh);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), Sh(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), xh = n;
}
function wh() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Th(e, t, n) {
	let r = document.createElement("div");
	r.id = vh, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${yh}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void _h(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void _h(e, t, !0)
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
		t.enabled ? n.openReader() : Ch(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), Ch(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Ch(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function Eh(e, t, n) {
	let r = document.getElementById(vh);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = wh();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Th(e, t, n))));
}
function Dh(e, t, n) {
	if (bh) return;
	let r = () => Eh(e, t, n);
	bh = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && bh.observe(i, {
		childList: !0,
		subtree: !0
	}), bh.observe(document.body, { childList: !0 }), gh(() => document.getElementById(vh)?.stgalSync?.()), r();
}
function Oh(e, t, n) {
	Eh(e, t, n);
}
// src/ui/settings-panel.ts
var kh = "stgal-settings-panel", Ah = [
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
function jh(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function Mh(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(kh)) return;
	let i = document.createElement("div");
	i.id = kh, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${jh("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${jh("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${jh("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${jh("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${Ah.map(([e, n]) => jh(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		_h(e, t, n.target.checked);
	}), gh((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, j(e), Oh(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, _r(t), j(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, j(e), $r(e, t);
	});
	for (let [n, , r] of Ah) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, j(e), r === "sync" ? rn({
			host: e,
			settings: t
		}) : r === "shop" && rr.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of Ah) a(`mod-${e}`).checked = t.modules[e] === !0;
		Oh(e, t, n), rn({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var Nh = !1;
async function Ph(e, t) {
	if (Nh) return 0;
	Nh = !0;
	let n = 0;
	try {
		let r = (await Ln(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = x(r.map((e) => Bn(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!$n(e, o)) try {
				await Kn(e, t, o, si(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Nh = !1;
	}
	return n;
}
function Fh(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Ph(e, t);
	});
}
// src/main.ts
async function Ih() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = pr();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = Bt(e);
	Rt(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), Xe(t.theme), Un(e, t);
	let n = {
		openReader: () => {
			t.enabled && ph(e, t);
		},
		closeReader: () => mh(),
		openSettings: () => {
			let n = fh();
			n || ph(e, t), Ba({ closeReader: !n });
		}
	};
	gr(e, t, n), Dh(e, t, n), Mh(e, t, n), ei(e, t), Fh(e, t), mr(), await rn({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Lh() {
	Ih();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Lh) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Lh, { once: !0 }) : Lh();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
