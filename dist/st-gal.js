import { $ as e, A as t, An as n, At as r, B as i, C as a, Cn as o, Ct as s, D as c, Dn as l, Dt as u, E as d, En as f, Et as p, F as m, Ft as h, G as g, H as _, I as v, It as y, J as b, K as x, L as S, Lt as C, M as w, Mn as T, Mt as E, N as ee, Nn as D, Nt as O, O as k, On as A, Ot as j, P as te, Pt as ne, Q as re, R as ie, Rt as M, S as ae, Sn as oe, St as se, T as ce, Tn as le, Tt as ue, U as de, V as fe, W as pe, X as me, Y as he, Z as ge, _ as _e, _n as ve, _t as ye, a as be, at as xe, b as Se, bn as Ce, bt as we, c as Te, ct as Ee, d as De, dt as Oe, et as ke, f as Ae, ft as je, g as Me, gn as Ne, gt as Pe, h as Fe, hn as Ie, ht as Le, i as Re, it as ze, j as Be, jn as Ve, jt as He, k as Ue, kn as We, kt as Ge, l as N, lt as Ke, m as qe, mn as Je, mt as Ye, n as Xe, nt as Ze, o as Qe, ot as $e, p as et, pn as tt, pt as nt, q as rt, r as P, rt as it, s as at, st as ot, t as st, tt as ct, u as lt, ut, v as dt, vn as ft, vt as pt, w as mt, wn as ht, wt as gt, x as _t, xn as vt, xt as yt, y as bt, yn as xt, yt as St, z as Ct, zt as wt } from "./modules/settings.js";
import { i as Tt, r as Et, t as Dt } from "./modules/registry.js";
import { T as F, et as I, m as L, p as Ot, rt as R, tt as z, v as kt } from "./modules/reactivity.esm-bundler.js";
import { o as At } from "./modules/nai.js";
import { _ as jt, c as Mt, d as Nt, h as Pt, o as Ft, r as It, t as Lt } from "./modules/store.js";
import { a as Rt, c as zt, d as B, i as Bt, l as Vt, n as Ht, o as Ut, r as Wt, s as Gt, t as Kt } from "./modules/fullscreen.js";
import { D as qt, E as V, M as Jt, N as Yt, S as Xt, T as Zt, a as H, b as U, c as W, d as G, f as Qt, j as K, l as q, m as J, o as Y, p as $t, r as X, s as Z, v as en, w as Q, x as tn, y as nn } from "./modules/runtime-core.esm-bundler.js";
import { n as rn, r as an, t as on } from "./modules/chat.js";
import { i as sn } from "./modules/directive-tags.js";
import { a as cn, c as ln, d as un, f as dn, h as fn, i as pn, l as mn, m as hn, n as gn, p as _n, r as vn, s as yn, t as bn, u as xn } from "./modules/service.js";
import { r as Sn } from "./modules/character-hook.js";
import { n as Cn, t as wn } from "./modules/stats-hook.js";
import { t as Tn } from "./modules/events.js";
import { t as En } from "./modules/bgm-hook.js";
import { n as Dn, t as On } from "./modules/item-hook.js";
import { n as kn, t as An } from "./modules/challenge-hook.js";
import { n as jn, t as Mn } from "./modules/mahjong-hook.js";
import { t as Nn } from "./modules/live2d-hook.js";
// src/host/context.ts
function Pn() {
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
function Fn() {
	Dt("hello", () => import("./modules/hello.js")), Dt("state", () => import("./modules/state.js")), Dt("gallery", () => import("./modules/gallery.js")), Dt("items", () => import("./modules/items.js")), Dt("bgm", () => import("./modules/bgm.js")), Dt("profile", () => import("./modules/profile.js")), Dt("stats", () => import("./modules/stats.js")), Dt("live2d", () => import("./modules/live2d.js")), Dt("challenge", () => import("./modules/challenge.js")), Dt("mahjong", () => import("./modules/mahjong.js"));
}
// src/ui/wand-entry.ts
var In = "stgal-wand-entry";
function Ln(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(In)) return;
	let i = document.createElement("div");
	i.id = In, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>ST-Gal</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Rn(t);
}
function Rn(e) {
	let t = document.getElementById(In);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var zn = "igs-character-card", Bn = "igs-gen:", Vn = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Hn(e) {
	let t = Vn(e), n = {};
	for (let [e, r] of Object.entries(Vn(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(Vn(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(Vn(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(Vn(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(Vn(n))) {
			let n = {};
			for (let [e, t] of Object.entries(Vn(Vn(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(Vn(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function Un(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Wn = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function Gn(e, t) {
	let n = [];
	for (let r of Object.values(Vn(e))) {
		let e = Vn(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = Vn(e.files), o = null;
		for (let n of Wn) {
			let r = Vn(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Un(e[n]);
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
function Kn(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${zn} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: Hn(n.library),
		images: Gn(n.images, i),
		moodGroups: vt(n.moodGroups),
		timeGroups: vt(n.timeGroups),
		weatherGroups: vt(n.weatherGroups),
		spriteLayouts: Vn(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function qn(e) {
	return Kn(At(e));
}
function Jn(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function Yn(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Xn(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = oe(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of Ce(a)) if (e[t]) return {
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
function Zn(e, t, n, r, i = "") {
	let a = Yn(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Xn(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Xn(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function Qn(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = oe(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
var $n = (e) => {
	let t = Ee(e);
	return t === "midnight" ? "night" : t;
};
function er(e, t) {
	let n = $n(t);
	return !n || !e ? null : Object.keys(e).find((t) => {
		let r = e[t];
		return !!(typeof r == "string" ? r : r?.url) && $n(t) === n;
	}) ?? null;
}
function tr(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function nr(e, t, n) {
	let r = tr(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none",
		timed: !1
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = Qn(o.times, n.time, t.timeGroups) ?? er(o.times, n.time);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = Qn(r.weathers, n.weather, t.weatherGroups);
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
var rr = "assets/backgrounds/", ir = Object.freeze([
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
function ar(e, t, n) {
	let r = new Set(e), i = {}, a = (e) => `${n}${rr}${e}`;
	for (let e of ir) {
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
function or(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let [e, r] of Object.entries(n.scenes)) if (t.add(e.trim()), typeof r == "object") for (let e of r.words ?? []) e.trim() && t.add(e.trim());
	return t;
}
// src/assets/library.ts
function sr(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)).filter((e) => !!e?.name);
	}
	let r = t.characterId == null ? void 0 : n[Number(t.characterId)];
	return r?.name ? [r] : typeof t.name2 == "string" && t.name2 ? [{ name: t.name2 }] : [];
}
function cr(e) {
	return sr(e).map((e) => e.name);
}
function lr(e) {
	return sr(e).map((e) => {
		let t = e.data?.extensions?.stgal?.worldview;
		return typeof t == "string" ? t : "";
	});
}
function ur(e = {}) {
	let t = L([]), n = L(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	function a() {
		let e = [], n = [], r = [];
		for (let i of t.value) e = xt(e, i.moodGroups), n = xt(n, i.timeGroups), r = xt(r, i.weatherGroups);
		return {
			moodGroups: e,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function o(e) {
		let n = [];
		for (let t of e) {
			let e = await Mt(t);
			e && n.push(e);
		}
		t.value = n;
	}
	function s(e, t) {
		n.value;
		let a = Jn(t);
		if (!a) return {
			url: t,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = r.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), Ft(e.characterName, a).then((e) => {
			e && r.set(o, URL.createObjectURL(e)), i.delete(o), n.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(e) {
		for (let n of t.value) {
			let t = Yn(n.library, e);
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
		return oe(e, xt(ft, a().moodGroups)) ?? e;
	}
	function d(e, n, r = "") {
		let i = a();
		for (let a of t.value) {
			let t = Zn(a.library, i, e, n, r);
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
			library: ar(or(t.value.map((e) => e.library)), r, Ve())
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
			let i = nr(r, t, e);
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
			let i = nr(r, t, e);
			if (!i.ref) continue;
			let a = Jn(i.ref);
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
		} : s(i, Bn + n.slice(r + 1));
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
var dr = "ST-GaL", fr = 1, pr = 0, mr = 40, hr = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n- 行动选项：需要玩家做选择时，在回复最末尾写 [igs-choice:选项一|选项二|选项三]（2–4 项为宜，每项是玩家角色的一句行动，不带编号；不需要选择时不写）\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function gr(e) {
	return e.length > mr ? `${e.slice(0, mr).join("、")}等` : e.join("、");
}
function _r(e, t = []) {
	let n = [];
	for (let t of e) {
		let e = t.library;
		for (let [t, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[t] ?? {}), o = e.characterAliases[t] ?? [], s = `- ${t}`;
			o.length && (s += `（又称${gr(o)}）`), i.length && (s += `：表情 ${gr(i)}`), a.length && (s += `；服装 ${gr(a)}`), n.push(s);
		}
		for (let [t, r] of Object.entries(e.characterOutfits)) e.characters[t] || n.push(`- ${t}：服装 ${gr(Object.keys(r))}`);
	}
	let r = [...new Set([...e.flatMap((e) => Object.keys(e.library.scenes)), ...t].filter((e) => e !== "默认"))], i = [];
	return n.length && i.push("可用角色立绘（优先使用列出的名字与表情）：", ...n), r.length && i.push(`可用场景：${gr(r)}`), i.join("\n");
}
function vr(e, t = Ue, n = []) {
	let r = _r(e, n);
	return [
		hr,
		te(t),
		r
	].filter(Boolean).join("\n");
}
function yr(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = ee({
		card: lr(e),
		packs: n.map((e) => e.worldview),
		manual: t.worldview
	}).id, a = t.defaultBackgrounds ? Object.keys(ar(or(n.map((e) => e.library)), i, "").scenes) : [], o = t.enabled && t.prompt.enabled ? vr(n, i, a) : "";
	r.setExtensionPrompt(dr, o, fr, t.prompt.depth, !1, pr);
}
// src/prompt/sync.ts
async function br(e, t) {
	let n = [];
	for (let t of cr(e)) try {
		let e = await Mt(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	yr(e, t, n);
}
function xr(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void br(e, t)), br(e, t);
}
function Sr(e, t) {
	let n = Number(e) || 0, r = Number(t) || 0;
	return n > 0 && (n < 768 || r > n) ? 2 : 3;
}
function Cr(e, t = 3) {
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
var wr = Object.freeze({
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
function Tr(e, t) {
	let n = Math.max(0, Math.min(3, Math.floor(t)));
	return n ? wr[e][n] : [];
}
function Er(e) {
	return e > 55 ? "right" : e < 45 ? "left" : "center";
}
// src/cg/context.ts
function Dr(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Or(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Dr(n)) : n.index > t && a.push(Dr(n)) : n.floor === r - 1 && n.index < t && i.push(Dr(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: dt(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
function kr(e) {
	return String(e ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, "").slice(0, 24);
}
function Ar(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0).toString(36);
}
function jr(e) {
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
function Mr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!qe(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function Nr(e, t, n, r = -1, i = Mr(e)) {
	let a = e[t];
	if (!a || !qe(a)) return null;
	let o = i.get(a.floor) ?? [], s = o.indexOf(t);
	if (s < 0) return null;
	let c = a.floor === r ? void 0 : n(a.floor);
	return {
		floor: a.floor,
		page: s,
		total: o.length,
		head: kr(jr(a)),
		hash: c === void 0 ? "" : Ar(c)
	};
}
function Pr(e, t, n) {
	let r = e.get(t);
	return r?.length ? n === "first" ? r[0] : r[r.length - 1] : -1;
}
function Fr(e, t, n, r = () => !1) {
	let i = [...e.keys()].filter((e) => (n > 0 ? e > t : e < t) && !r(e));
	return i.length ? n > 0 ? Math.min(...i) : Math.max(...i) : -1;
}
function Ir(e, t, n, r = Mr(e)) {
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
	let o = r.get(a), s = o.map((t) => kr(jr(e[t]))), c = o.length - 1, l = (e, t) => ({
		index: o[e],
		floor: a,
		page: e,
		reason: t
	}), u = t.head ? s.indexOf(t.head) : -1, d = n(a);
	if (d !== void 0 && t.hash && Ar(d) !== t.hash) return u >= 0 ? l(u, "head") : l(0, "changed");
	let f = Math.min(Math.max(0, t.page), c);
	return t.head ? s[f] === t.head ? l(f, "exact") : u >= 0 ? l(u, "head") : l(f, t.page > c ? "clamped" : "repaged") : l(f, t.page > c ? "clamped" : "exact");
}
// src/reading/progress.ts
var Lr = "stgal.reading:", Rr = "stgal_reading", zr = "quick";
function Br() {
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
function Vr(e) {
	let t = [...new Set([...e].map(Number).filter(Number.isInteger))].sort((e, t) => e - t), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e], i = r;
		for (; t[e + 1] === i + 1;) i++, e++;
		n.push(r === i ? String(r) : `${r}-${i}`);
	}
	return n.join(",");
}
function Hr(e) {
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
function Ur(e) {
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
var Wr = /^(https?:|\/|user\/|cg:|pack:)/;
function Gr(e) {
	let t = Ur(e);
	if (!t) return null;
	let n = e, r = typeof n.thumb == "string" && Wr.test(n.thumb) && n.thumb.length < 600 ? n.thumb : "", i = n.swipe == null || n.swipe === "" ? null : Number(n.swipe);
	return {
		...t,
		key: String(n.key ?? "").slice(0, 40) || `s${t.at || 0}`,
		name: String(n.name ?? "").slice(0, 40),
		thumb: r,
		place: String(n.place ?? "").slice(0, 40),
		swipe: i != null && Number.isInteger(i) && i >= 0 ? i : null
	};
}
var Kr = (e, t) => t.at - e.at;
function qr(e) {
	let t = [];
	for (let n of Array.isArray(e) ? e : []) {
		let e = Gr(n);
		e && e.key !== "quick" && !t.some((t) => t.key === e.key) && t.push(e);
	}
	return t.sort(Kr).slice(0, 10);
}
function Jr(e) {
	let t = Br();
	if (!e || typeof e != "object") return t;
	let n = e;
	t.last = Ur(n.last), t.far = Ur(n.far);
	let r = Hr(n.read);
	t.read = Vr(r);
	for (let [e, i] of Object.entries(n.partial ?? {})) {
		let n = Number(i);
		Number.isInteger(Number(e)) && Number(e) >= 0 && n >= 0 && !r.has(Number(e)) && (t.partial[e] = Math.floor(n));
	}
	let i = Gr(n.quick);
	return t.quick = i ? {
		...i,
		key: zr
	} : null, t.slots = qr(n.slots), t;
}
var Yr = (e, t) => e ? t && t.at > e.at ? t : e : t, Xr = (e, t) => e ? t && (t.floor > e.floor || t.floor === e.floor && t.page > e.page) ? t : e : t, Zr = (e, t) => e ? t && t.at > e.at ? t : e : t ?? null;
function Qr(e, t) {
	let n = Jr(e), r = Jr(t), i = Hr(n.read);
	for (let e of Hr(r.read)) i.add(e);
	let a = { ...n.partial };
	for (let [e, t] of Object.entries(r.partial)) a[e] = Math.max(a[e] ?? 0, t);
	for (let e of i) delete a[e];
	let o = /* @__PURE__ */ new Map();
	for (let e of [...n.slots, ...r.slots]) o.set(e.key, Zr(o.get(e.key), e));
	return {
		v: 1,
		last: Yr(n.last, r.last),
		far: Xr(n.far, r.far),
		read: Vr(i),
		partial: a,
		quick: Zr(n.quick, r.quick),
		slots: [...o.values()].sort(Kr).slice(0, 10)
	};
}
function $r(e, t, n) {
	let r = Jr(e), i = (e) => !!(e && e.floor <= t), a = [...Hr(r.read)].filter((e) => e <= t);
	return {
		v: 1,
		last: { ...n },
		far: i(r.far) ? r.far : { ...n },
		read: Vr(a),
		partial: Object.fromEntries(Object.entries(r.partial).filter(([e]) => Number(e) <= t)),
		quick: i(r.quick) ? r.quick : null,
		slots: r.slots.filter(i)
	};
}
function ei(e = {}) {
	let t = e.now ?? (() => Date.now()), n = e.delay ?? 800, r = e.setTimer ?? ((e, t) => setTimeout(e, t)), i = e.clearTimer ?? ((e) => clearTimeout(e)), a = () => {
		try {
			return e.storage?.() ?? null;
		} catch {
			return null;
		}
	}, o = {
		localWrites: 0,
		metadataWrites: 0
	}, s = "", c = Br(), l = /* @__PURE__ */ new Set(), u = "", d = null, f = 0;
	function p() {
		return c.read = Vr(l), JSON.parse(JSON.stringify(c));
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
			t.setItem(Lr + s, JSON.stringify(n)), o.localWrites++;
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
		return Gr({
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
			if (g(), s = n, c = Br(), u = "", s) {
				let t = null;
				try {
					let e = a()?.getItem(Lr + s);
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
				c = Qr(t, n), n && (u = JSON.stringify(Jr(n)));
			}
			return l = Hr(c.read), f++, p();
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
			let t = x(e, zr, c.quick?.name ?? "");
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
			s && (c = Jr(e), l = Hr(c.read), y());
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
var ti = "stgal.rewind", ni = "已从此处开始新分支，原剧情保留在原聊天", ri = "从这里开一个新分支继续写？会新开一个分支聊天，这一楼之后的剧情不会带过去，原聊天不变。", ii = "存档之后，这一楼换过版本，无法还原成存档时的样子。要改用现在这一版开新分支吗？原聊天不会改动。", ai = {
	"no-chat": "当前没有打开聊天，没有做任何修改",
	"branch-unsupported": "当前酒馆不支持分支，没有做任何修改",
	"floor-missing": "这一楼已不存在，没有做任何修改",
	"swipe-changed": "存档之后这一楼换过版本，没有做任何修改",
	"branch-failed": "分支没有建成，没有做任何修改"
}, oi = (e, t) => e.replace(/\.jsonl$/i, "") === t.replace(/\.jsonl$/i, ""), si = (e) => ({
	ok: !1,
	reason: e,
	text: ai[e]
});
function ci(e) {
	try {
		let t = JSON.parse(e.getItem("stgal.rewind") ?? "null");
		return t && typeof t == "object" ? t : null;
	} catch {
		return null;
	}
}
function li(e) {
	try {
		e?.removeItem(ti);
	} catch {}
}
async function ui(e, t) {
	let n = t.now ?? Date.now, r = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})(), i = t.host.ctx(), a = on(t.host);
	if (!a || !r) return si("no-chat");
	let o = typeof i.executeSlashCommandsWithOptions == "function" ? i.executeSlashCommandsWithOptions : null;
	if (!o) return si("branch-unsupported");
	let s = Array.isArray(i.chat) ? i.chat[e.floor] : null;
	if (!(Number.isInteger(e.floor) && e.floor >= 0 && e.floor < (i.chat?.length ?? 0))) return si("floor-missing");
	let c = s && Number.isInteger(Number(s.swipe_id)) ? Number(s.swipe_id) : null, l = e.swipe != null && c != null && e.swipe !== c;
	if (l && !t.useCurrentSwipe) return si("swipe-changed");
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
			seed: $r(t.data(), e.floor, u),
			pos: u,
			at: n()
		};
		r.setItem(ti, JSON.stringify(i));
	} catch {
		return li(r), si("no-chat");
	}
	let d = "";
	try {
		let t = await o.call(i, `/branch-create ${e.floor}`, { showOutput: !1 });
		d = t && !t.isError && !t.isAborted ? String(t.pipe ?? "").trim() : "";
	} catch {
		d = "";
	}
	if (!d) return li(r), si("branch-failed");
	let f = ci(r);
	if (f && f.from === a && f.at === u.at) try {
		r.setItem(ti, JSON.stringify({
			...f,
			branch: d
		}));
	} catch {}
	return {
		ok: !0,
		branch: d
	};
}
function di(e, t = {}) {
	let n = (() => {
		try {
			return (t.storage ?? (() => globalThis.localStorage))() ?? null;
		} catch {
			return null;
		}
	})();
	if (!n || !e) return null;
	let r = ci(n);
	return r ? (t.now ?? Date.now)() - (Number(r.at) || 0) > 6e5 ? (li(n), null) : oi(e, String(r.from ?? "")) || r.branch && !oi(e, r.branch) ? null : (li(n), {
		seed: r.seed,
		pos: r.pos
	}) : null;
}
// src/reading/turn-index.ts
function fi(e) {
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
var pi = Object.freeze([
	["place", "按地点"],
	["ten", "每 10 楼"],
	["day", "按日期"],
	["none", "不分组"]
]), mi = "stgal.index.group";
function hi(e) {
	return pi.some(([t]) => t === e) ? e : "place";
}
function gi(e = globalThis.localStorage) {
	try {
		return hi(e?.getItem(mi));
	} catch {
		return "place";
	}
}
function _i(e, t = globalThis.localStorage) {
	try {
		t?.setItem(mi, e);
	} catch {}
}
var vi = Object.freeze({
	chapter: 34,
	floor: 56
}), yi = (e) => String(e).padStart(2, "0");
function bi(e) {
	let t = new Date(e);
	return `${t.getFullYear()}-${yi(t.getMonth() + 1)}-${yi(t.getDate())}`;
}
function xi(e) {
	if (e == null || e === "") return "";
	if (typeof e == "number" || /^\d+$/.test(String(e))) {
		let t = Number(e);
		return Number.isFinite(t) && t > 0 ? bi(t) : "";
	}
	let t = String(e).trim(), n = Date.parse(t);
	if (Number.isNaN(n)) {
		let e = /([A-Za-z]+\.? \d{1,2},? \d{4})/.exec(t) ?? /(\d{4}-\d{1,2}-\d{1,2})/.exec(t);
		n = e ? Date.parse(e[1].replace(/-/g, "/")) : NaN;
	}
	return Number.isNaN(n) ? "" : bi(n);
}
function Si(e, t) {
	if (!e) return "更早";
	if (e === t) return "今天";
	let [n, r, i] = e.split("-").map(Number), [a, o, s] = t.split("-").map(Number), c = new Date(a, o - 1, s - 1);
	return c.getFullYear() === n && c.getMonth() + 1 === r && c.getDate() === i ? "昨天" : n === a ? `${r} 月 ${i} 日` : `${n} 年 ${r} 月 ${i} 日`;
}
function Ci(e, t, n) {
	if (t === "ten") {
		let t = Math.floor(e.floor / 10) * 10;
		return `第 ${t}–${t + 9} 楼`;
	}
	return t === "day" ? e.day ? Si(e.day, n) : "" : t === "place" ? e.place : "";
}
function wi(e, t, n = /* @__PURE__ */ new Set(), r = bi(Date.now())) {
	if (t === "none") return e.map((e) => ({
		kind: "floor",
		floor: e.floor
	}));
	let i = [], a = null;
	for (let o of e) {
		let e = Ci(o, t, r) || (a ? "" : t === "day" ? "更早" : "开头");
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
function Ti(e, t = vi) {
	let n = Array(e.length), r = 0;
	for (let i = 0; i < e.length; i++) n[i] = r, r += t[e[i].kind];
	return {
		offsets: n,
		total: r
	};
}
function Ei(e, t, n, r, i = 8) {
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
function Di(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (i.kind === "chapter") n = r;
		else if (i.floor === t) return r;
		else if (i.floor > t) break;
	}
	return n;
}
function Oi(e, t, n, r = bi(Date.now())) {
	let i = wi(e, t, /* @__PURE__ */ new Set(), r), a = "";
	for (let e of i) if (e.kind === "chapter") a = e.key;
	else if (e.floor === n) return a;
	return "";
}
function ki(e, t, n) {
	let r = t ?? -1;
	return e.find((e) => !e.isUser && e.floor >= r && n(e.floor) !== "read")?.floor ?? null;
}
function Ai(e, t) {
	if (!Number.isInteger(t) || t < 0) return { ok: !1 };
	let n = e.find((e) => e.floor >= t);
	return n ? {
		ok: !0,
		floor: n.floor,
		exact: n.floor === t
	} : { ok: !1 };
}
// src/stage/dice-check.ts
var ji = "meta:检定结果";
function Mi(e) {
	let t = e;
	return !!t && typeof t.getAttributeValue == "function" && typeof t.checkByCharacter == "function" && typeof t.contest == "function";
}
var Ni = {
	普通: 0,
	困难: 1,
	极难: 2
}, Pi = [
	1,
	2,
	5
], Fi = /^(发起方(?:成功|胜|失败|败|负)|平局)$/;
function Ii(e) {
	return String(e ?? "").replace(/^[\s"'`“”‘’「」『』]+|[\s"'`“”‘’「」『』]+$/g, "").replace(/[[\]【】()（）]/g, " ").replace(/[，,；;]\s*/g, " ").replace(/[\s　]+/g, " ").trim().replace(/^对抗(?:检定)?\s*[:：]\s*/, "对抗 ").replace(/^对抗检定\s+/, "对抗 ").replace(/^普通检定\s*[:：]?\s*/, "检定 ").replace(/^检定\s*[:：]\s*/, "检定 ");
}
function Li(e) {
	let t = {};
	return {
		rest: e.replace(/(\S+?)\s*[=＝]\s*(\S+)/g, (e, n, r) => (t[n] = r, " ")).replace(/\s+/g, " ").trim(),
		params: t
	};
}
function Ri(e) {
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
function zi(e, t) {
	for (let [n, r] of Object.entries(e)) {
		if (n === "奖惩") return "奖惩骰需要本地掷骰，骰子系统的公开接口不支持";
		if (/^dc$/i.test(n)) return "DC（d20）检定需要本地掷骰与战斗六维，新版不支持";
		if (!t.includes(n)) return `无法识别的参数：${n}=${r}`;
		if (n === "难度" && !(r in Ni)) return `难度只写 普通/困难/极难：${r}`;
		if (n === "平局" && !Fi.test(r)) return `平局只写 发起方成功/发起方失败/平局：${r}`;
	}
	return null;
}
function Bi(e) {
	let t = Ii(e);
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
		let { rest: e, params: n } = Li(t.slice(3)), r = zi(n, ["难度"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = Ri(e);
		return i ? {
			kind: "check",
			actor: i,
			difficulty: Ni[n.难度 ?? "普通"] ?? 0
		} : {
			kind: "invalid",
			reason: "普通检定命令格式应为：检定 <角色> <属性>"
		};
	}
	if (t.startsWith("对抗 ")) {
		let { rest: e, params: n } = Li(t.slice(3)), r = zi(n, ["难度", "平局"]);
		if (r) return {
			kind: "invalid",
			reason: r
		};
		let i = e.replace(/\s*[VvＶｖ][SsＳｓ]\s*/g, " vs ").replace(/\s+(?:对|对抗)\s+/g, " vs ").split(/\s+vs\s+/i), a = i.length === 2 ? Ri(i[0]) : null, o = i.length === 2 ? Ri(i[1]) : null;
		if (!a || !o) return {
			kind: "invalid",
			reason: "对抗检定命令格式应为：对抗 <角色> <属性> vs <角色> <属性>"
		};
		let s = n.平局 ?? "";
		return {
			kind: "contest",
			left: a,
			right: o,
			difficulty: Ni[n.难度 ?? "普通"] ?? 0,
			tieRule: /发起方(?:成功|胜)/.test(s) ? "initiator_win" : s === "平局" ? "tie" : "initiator_lose"
		};
	}
	return {
		kind: "invalid",
		reason: `无法识别的骰子命令：${t}`
	};
}
function Vi(e, t) {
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
var Hi = (e, t) => t ? e.replace(/<user>|\{\{user\}\}/gi, t) : e;
function Ui(e, t) {
	let n = null;
	try {
		n = e.getAttributeValue(t.name, t.attribute);
	} catch {
		n = null;
	}
	let r = Number(n);
	return n == null || n === "" || !Number.isFinite(r) ? null : r;
}
async function Wi(e, t, n = "") {
	let r = Bi(e);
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
			let e = Hi(r.actor.name, n), i = Ui(t, r.actor);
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
			let s = Vi(o, i), c = Math.floor(i / Pi[r.difficulty]), l = s.level >= r.difficulty ? s.name : s.level >= 0 ? `失败（${s.name}，未达${r.difficulty === 2 ? "极难" : "困难"}）` : s.name;
			return {
				ok: !0,
				line: `元叙事：${e}发起了【${r.actor.attribute}】检定，1d100=${o}，需≤${c}，【${l}】。`
			};
		}
		let e = Hi(r.left.name, n), i = Hi(r.right.name, n), a = Ui(t, r.left);
		if (a === null) return {
			ok: !1,
			reason: `未找到 ${e} 的属性「${r.left.attribute}」`
		};
		let o = Ui(t, r.right);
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
		let u = Vi(c, a), d = Vi(l, o), f = u.level > d.level ? "left" : u.level < d.level ? "right" : r.tieRule === "initiator_win" ? "left" : r.tieRule === "tie" ? "tie" : "right", p = f === "left" ? `${e}胜出` : f === "right" ? `${i}胜出` : "双方平局";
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
function Gi(e, t) {
	let n = e.trim(), r = n && !/[。！？!?…]$/.test(n) ? `${n}。` : n;
	if (!t) return r;
	let i = `<${ji}>\n${t}\n</${ji}>`;
	return r ? `${r} ${i}` : i;
}
// src/host/acu.ts
var Ki = () => globalThis.AutoCardUpdaterAPI ?? null;
function qi() {
	let e = Ki();
	if (typeof e?.exportTableAsJson != "function") return [];
	try {
		return Ct(e.exportTableAsJson());
	} catch {
		return [];
	}
}
function Ji(e) {
	let t = Ki();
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
function Yi() {
	let e = [
		() => globalThis,
		() => globalThis.top,
		() => globalThis.parent
	];
	for (let t of e) try {
		let e = t()?.AcuDice;
		if (Mi(e)) return e;
	} catch {}
	return null;
}
// src/host/input.ts
var Xi = "#send_textarea", Zi = "#send_but";
function Qi(e, t) {
	let n = e.ownerDocument.defaultView ?? globalThis, r = Object.getOwnPropertyDescriptor(n.HTMLTextAreaElement?.prototype ?? {}, "value");
	r?.set ? r.set.call(e, t) : e.value = t;
	for (let t of ["input", "change"]) e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function $i(e, t, n = document) {
	let r = n.querySelector(Xi);
	if (!r) return {
		ok: !1,
		reason: "找不到酒馆输入框"
	};
	if (t === "send") {
		let t = n.querySelector(Zi);
		return t ? (Qi(r, e), t.click(), { ok: !0 }) : {
			ok: !1,
			reason: "找不到酒馆发送按钮"
		};
	}
	return Qi(r, e), { ok: !0 };
}
function ea(e = document) {
	return e.body?.dataset.generating === "true";
}
// src/ui/settings/state.ts
var ta = [
	["look", "外观"],
	["play", "播放"],
	["stage", "演出"],
	["toolbar", "工具栏"],
	["draw", "出图"],
	["assets", "素材"],
	["modules", "模块"],
	["data", "其他"]
], $ = L({
	open: !1,
	tab: "look",
	closeReader: !1
}), na = L(0), ra = L(0), ia = L(0), aa = L(0);
function oa(e = {}) {
	let t = $.value;
	$.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function sa() {
	let { closeReader: e } = $.value;
	return $.value = {
		...$.value,
		open: !1,
		closeReader: !1
	}, e;
}
// src/ui/reader-store.ts
var ca = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function la(e) {
	return !e || !ca.has(e.kind);
}
function ua(e) {
	return ei({
		storage: () => globalThis.localStorage,
		metadata: {
			chatId: () => on(e),
			read: () => e.ctx().chatMetadata?.[Rr],
			mirror: (t) => {
				let n = e.ctx().chatMetadata;
				n && (n[Rr] = t);
			},
			write: (t) => {
				let n = e.ctx();
				return !n.chatMetadata || typeof n.saveMetadata != "function" ? !1 : (n.chatMetadata[Rr] = t, Promise.resolve(n.saveMetadata()).catch((e) => console.warn("[ST-GaL] 阅读进度写入聊天元数据失败", e)), !0);
			}
		}
	});
}
function da(e) {
	return e.page > 0 ? `第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : `第 ${e.floor} 楼`;
}
var fa = "该存档对应另一个版本（swipe），可以用「重来」从这里开新分支", pa = "已找回最接近的位置", ma = "10/10";
function ha(e, t, n = ua(e)) {
	let r = kt([]), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = (e) => a.get(e), c = L(-1), l = L(t.layout), u = L({
		width: 0,
		height: 0
	}), d = H(() => (aa.value, Qe(t.reader.autoLog, u.value.width))), f = H(() => d.value ? "log" : l.value), p = () => (aa.value, t.reader.perTap), m = L(!0), h = ur({ defaults: () => {
		ra.value;
		let e = g.value;
		return t.defaultBackgrounds ? e : null;
	} }), g = H(() => (ra.value, h.packs.value, ee({
		card: lr(e),
		packs: h.worldviews(),
		manual: t.worldview
	}).id)), v = kt(/* @__PURE__ */ new Map()), y = L(0), b = L(0), x = L(null), C = L(0), w = !1, T = null, E = H(() => c.value >= 0 ? r.value[c.value] ?? null : null), D = H(() => Mr(r.value)), O = H(() => Nr(r.value, c.value, s, -1, D.value)), k = H(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), A = (e) => {
		let t = O.value;
		return t ? Fr(D.value, t.floor, e, (e) => k.value.has(e)) : -1;
	}, j = H(() => (O.value?.page ?? 0) <= 0), te = H(() => !O.value || O.value.page >= O.value.total - 1), ne = H(() => A(-1) >= 0), re = H(() => A(1) >= 0);
	function M() {
		if (!w) return;
		let t = Nr(r.value, c.value, s, an(e), D.value);
		t && (n.note({
			...t,
			streaming: t.floor === an(e)
		}), b.value++);
	}
	function ae() {
		w = !0;
	}
	let oe = H(() => dt(r.value, c.value)), se = H(() => Me(r.value, c.value) < 0), ce = H(() => _e(r.value, c.value) < 0), le = H(() => r.value.slice(0, c.value + 1).filter((e) => e.event.kind !== "scene")), ue = H(() => Sr(u.value.width, u.value.height)), de = H(() => {
		let e = [];
		for (let t = 0; t <= c.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return Cr(e, ue.value);
	}), pe = H(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= c.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let i = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || i?.mood || "",
				outfit: n.outfit || i?.outfit || Sn(n.character)
			});
		}
		return e;
	});
	function me(e) {
		if (!e) return null;
		let t = pe.value.get(e);
		return h.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let he = {
		url: null,
		timed: !1,
		scene: Ae
	}, ge = H(() => {
		let e = h.background(oe.value);
		return e.pending || (he = {
			url: e.url,
			timed: e.timed,
			scene: oe.value
		}), he;
	}), ve = H(() => ge.value.url), ye = H(() => {
		ra.value;
		let e = ge.value;
		return Ke({
			settings: t.scene.grade,
			...e.scene,
			timedBackground: e.timed
		});
	});
	function be(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: v.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function xe(t) {
		let n = be(t);
		if (!n) return null;
		y.value;
		let r = bn(e, n);
		return {
			target: n,
			url: r ? gn(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: vn.get(cn(n)) ?? null
		};
	}
	async function Se(n) {
		let i = be(n);
		if (i) try {
			await pn(e, t, i, Or(r.value, n.index));
		} finally {
			y.value++;
		}
	}
	let Ce = kt(null);
	function we(e, t, n) {
		let i = r.value[e];
		Ce.value = {
			index: e,
			from: t,
			fresh: n && !!i && !Et(i)
		};
	}
	function Te(e, t = !1) {
		e < 0 || e >= r.value.length || (ae(), x.value = null, R.value = -1, z.value = -1, At.value = null, we(e, c.value, t), c.value = e, m.value = Me(r.value, e) < 0, M());
	}
	function Ee() {
		return f.value === "log" ? lt(r.value, c.value, p()) : Me(r.value, c.value);
	}
	function Oe() {
		let e = Ee();
		e >= 0 ? Te(e, !0) : (ae(), m.value = !0);
	}
	function ke() {
		let e = f.value === "log" ? De(r.value, c.value, p()) : _e(r.value, c.value);
		e >= 0 && Te(e), m.value = !1;
	}
	function je() {
		let e = A(-1);
		e >= 0 && Te(Pr(D.value, e, "first"));
	}
	function Ne() {
		let e = A(1);
		e >= 0 && Te(Pr(D.value, e, "first"));
	}
	function Pe() {
		let e = O.value;
		e && Te(Pr(D.value, e.floor, "first"));
	}
	function Ie() {
		let e = O.value;
		e && Te(Pr(D.value, e.floor, "last"));
	}
	function Le() {
		Te(Fe(r.value)), m.value = !0;
	}
	function Re() {
		let e = x.value;
		e && Te(e.index);
	}
	function ze() {
		x.value && (x.value = null, ae(), M());
	}
	function Be(n) {
		l.value = n, t.layout = n, P(e);
	}
	async function Ve() {
		await h.load(cr(e));
		let t = await rn(e), i = m.value ? null : Nr(r.value, c.value, s, an(e), D.value), l = on(e), u = l !== T;
		v.value = new Map(t.map((e) => [e.index, e.swipeId]));
		let d = [...t].reverse().find((e) => !e.isSystem);
		Dt.value = d ? {
			index: d.index,
			isUser: d.isUser
		} : null, F.value = an(e) >= 0 || ea(), I.value = qi(), a = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), o = new Map(t.map((e) => [e.index, xi(e.sendDate)])), y.value++;
		let f = t.filter((e) => !e.isSystem).map((e) => {
			let t = sn(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = h.canonicalName(e.character));
			return t;
		}), p = et(f);
		if (u) {
			T = l, Ot.value = "", R.value = -1, w = !1, m.value = !0, n.open(l);
			let e = di(l);
			if (e && n.replace(e.seed), b.value++, C.value++, r.value = p, Ce.value = null, c.value = Fe(p), e) {
				let t = Ir(p, e.pos, s, D.value);
				t.index >= 0 ? Te(t.index) : ae(), N(ni);
				return;
			}
			He();
		} else if (r.value = p, m.value || c.value >= p.length) {
			let e = c.value, t = Fe(p);
			t !== e && t >= 0 && we(t, e, !0), c.value = t, M();
		} else if (i) {
			let e = Ir(p, i, s, D.value);
			e.index >= 0 && e.index !== c.value && (Ce.value = null, c.value = e.index);
		}
	}
	function He() {
		x.value = null;
		let e = n.last(), t = Ir(r.value, e, s, D.value), i = O.value?.floor ?? -1;
		t.index < 0 || i < 0 ? ae() : t.floor >= i ? (Ce.value = null, c.value = t.index, m.value = Me(r.value, t.index) < 0, ae()) : x.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function Ue() {
		n.flush();
	}
	let We = L(null), Ge = 0;
	function N(e) {
		We.value = {
			id: ++Ge,
			text: e
		};
	}
	let qe = L("");
	function Je(e = "floors") {
		qe.value = e;
	}
	function Ye() {
		qe.value = "";
	}
	function Xe(e) {
		e < 0 || (Ye(), Te(e));
	}
	function Ze() {
		let t = E.value;
		if (!t) return "";
		for (let n = c.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = be(i), o = a ? bn(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return h.backgroundRef(oe.value);
	}
	function $e() {
		let t = O.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === an(e) ? "" : t.hash,
			thumb: Ze(),
			place: oe.value.location,
			swipe: v.value.get(t.floor) ?? null
		} : null;
	}
	let tt = H(() => (C.value, n.quick())), nt = H(() => (C.value, n.slots()));
	function rt() {
		C.value++, b.value++;
	}
	function it() {
		let e = $e(), t = e ? n.quickSave(e) : null;
		return rt(), N(t?.ok ? `已快速存档：${da(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function at(e) {
		let t = $e();
		if (!t) return N("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return rt(), r.ok ? N(e ? `已覆盖：${r.slot.name || da(r.slot)}` : `已存档：${da(r.slot)}`) : N(r.reason === "full" ? `档位已满（${ma}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function ot(e, t) {
		let r = n.renameSlot(e, t);
		return rt(), r;
	}
	function st(e) {
		let t = n.removeSlot(e);
		return rt(), t && N("已删除存档"), t;
	}
	function ct(e) {
		if (!e) return N("还没有快速存档"), !1;
		let t = Ir(r.value, e, s, D.value);
		if (t.index < 0) return N("当前聊天没有可演出的内容"), !1;
		Xe(t.index);
		let n = [];
		t.reason !== "exact" && n.push(pa);
		let i = v.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(fa), n.length && N(n.join("；")), !0;
	}
	function ut() {
		return ct(n.quick());
	}
	let ft = L(!1);
	async function pt(t, r = !1) {
		ft.value = !0;
		try {
			let i = await ui(t, {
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
		return e ? e.startsWith("cg:") ? gn(e.slice(3)) : h.imageUrl(e).url : null;
	}
	let gt = H(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: o.get(i.floor) ?? ""
		}));
		return e;
	}), _t = null, vt = /* @__PURE__ */ new Map();
	function yt(e) {
		_t !== r.value && (vt.clear(), _t = r.value);
		let t = vt.get(e);
		if (t) return t;
		let n = D.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = fi(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return vt.set(e, s), s;
	}
	function bt(e) {
		return (D.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...fi(n)
			};
		});
	}
	function xt(e) {
		return b.value, n.floorState(e);
	}
	function St(e) {
		b.value;
		let t = (D.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let Ct = H(() => (b.value, ki(gt.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function wt(e, t = 0) {
		let n = D.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function Tt(e) {
		let t = gt.value, i = -1;
		if (e === "resume") i = x.value?.index ?? Ir(r.value, n.last(), s, D.value).index;
		else if (e === "first") i = t.length ? wt(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? wt(t[t.length - 1].floor) : -1;
		else {
			let e = Ct.value;
			e != null && (i = wt(e, St(e)));
		}
		return i < 0 ? !1 : (Xe(i), !0);
	}
	function Et(e) {
		b.value;
		let t = D.value.get(e.floor), r = t ? t.indexOf(e.index) : -1;
		return r >= 0 && n.isPageRead(e.floor, r);
	}
	let Dt = kt(null), F = L(!1), I = kt([]), Ot = L(""), R = L(-1), z = L(-1), At = kt(null), jt = H(() => {
		ia.value;
		let e = O.value;
		return e ? i({
			steps: r.value,
			floor: e.floor,
			rawText: a.get(e.floor),
			settings: t.choices,
			table: e.floor === Dt.value?.index ? I.value : [],
			inventory: Cn.value?.inventory ?? []
		}) : null;
	});
	function Mt(e) {
		let t = [
			...e.options,
			...e.quick,
			...e.items.map((e) => e.name)
		];
		return `${e.floor}:${v.value.get(e.floor) ?? 0}:${t.join("")}`;
	}
	let Nt = H(() => {
		let e = jt.value, t = O.value, n = Dt.value;
		return !e || !t || !n || !ie({
			floor: t.floor,
			atFloorEnd: te.value,
			latestFloor: n.index,
			latestIsUser: n.isUser,
			generating: F.value
		}) || Ot.value === Mt(e) || R.value === c.value ? null : e;
	}), Pt = H(() => Nt.value ? S(Nt.value) : []), Ft = H(() => fe(de.value, String(e.ctx().name1 ?? "")));
	function It() {
		return Nt.value ? (z.value = -1, At.value ? (At.value = null, !0) : (R.value = c.value, !0)) : !1;
	}
	function Lt(e) {
		let t = Pt.value.length;
		return !t || At.value ? !!t : (z.value = z.value < 0 ? e > 0 ? 0 : t - 1 : (z.value + e + t) % t, !0);
	}
	function Rt(e, n, r = !1) {
		let i = r ? "fill" : t.choices.clickAction, a = $i(n, i);
		return a.ok ? (Ot.value = Mt(e), z.value = -1, At.value = null, i === "fill" && N(r ? "已填入输入框，补上要交给的人再发送" : "已填入酒馆输入框"), !0) : (N(`选项没有发出：${a.reason}`), !1);
	}
	async function zt(t, n, r) {
		let i = `${n} ${r}`, a = Yi();
		if (!a) {
			N("骰子系统未就绪，已按原命令发送"), Rt(t, i);
			return;
		}
		Ot.value = Mt(t);
		let o = await Wi(r, a, String(e.ctx().name1 ?? ""));
		o.ok ? Rt(t, Gi(n, o.line)) : (N(`检定未执行：${o.reason}，已按原命令发送`), Rt(t, i));
	}
	function B(e) {
		let t = Nt.value, n = Pt.value[e];
		return !t || !n || At.value ? !1 : n.kind === "items" ? (At.value = { item: null }, z.value = -1, !0) : n.kind === "option" && n.dice ? (zt(t, n.text, n.dice), !0) : Rt(t, n.text);
	}
	function Bt(e) {
		Nt.value && (At.value = e === null && !At.value?.item ? null : { item: e });
	}
	function Vt(e, t = "") {
		let n = Nt.value, r = At.value?.item;
		return !n || !r ? !1 : Rt(n, _(e, r, t), e === "give" && !t);
	}
	return {
		steps: r,
		cursor: c,
		layout: f,
		chosenLayout: l,
		autoLog: d,
		stageSize: u,
		follow: m,
		arrival: Ce,
		current: E,
		scene: oe,
		cast: de,
		castCapacity: ue,
		visibleHistory: le,
		atEnd: se,
		atStart: ce,
		position: O,
		atFloorStart: j,
		atFloorEnd: te,
		hasPrevTurn: ne,
		hasNextTurn: re,
		assets: h,
		worldview: g,
		looks: pe,
		spriteUrl: me,
		backgroundUrl: ve,
		grade: ye,
		cgView: xe,
		generateCgAt: Se,
		go: Te,
		next: Oe,
		nextTarget: Ee,
		prev: ke,
		prevTurn: je,
		nextTurn: Ne,
		firstPage: Pe,
		lastPage: Ie,
		jumpToEnd: Le,
		setLayout: Be,
		refresh: Ve,
		progress: n,
		readVersion: b,
		resumeOffer: x,
		acceptResume: Re,
		dismissResume: ze,
		flushProgress: Ue,
		isStepRead: Et,
		notice: We,
		notify: N,
		indexTab: qe,
		openIndex: Je,
		closeIndex: Ye,
		jumpTo: Xe,
		quickSlot: tt,
		saveSlots: nt,
		saveInput: $e,
		indexFloors: gt,
		floorSummary: yt,
		recallLines: bt,
		floorState: xt,
		farUnreadFloor: Ct,
		floorStart: wt,
		indexJump: Tt,
		pagesByFloor: D,
		quickSave: it,
		quickLoad: ut,
		saveToSlot: at,
		renameSlot: ot,
		removeSlot: st,
		loadSlot: ct,
		thumbUrl: ht,
		rewind: pt,
		rewinding: ft,
		floorRewindTarget: mt,
		latestFloor: Dt,
		generating: F,
		tableChoices: I,
		choiceSet: jt,
		choices: Nt,
		entries: Pt,
		giveTo: Ft,
		itemPanel: At,
		choiceFocus: z,
		collapseChoices: It,
		moveChoiceFocus: Lt,
		choose: B,
		openItem: Bt,
		itemAction: Vt
	};
}
// src/reading/playback.ts
var ga = Object.freeze([
	["instant", "瞬间"],
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), _a = Object.freeze({
	instant: 0,
	fast: 14,
	medium: 28,
	slow: 48
}), va = Object.freeze([
	["fast", "快"],
	["medium", "中"],
	["slow", "慢"]
]), ya = Object.freeze({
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
}), ba = Object.freeze([["read", "只跳已读"], ["all", "全部跳过（含未读）"]]), xa = "stgal.playback";
function Sa() {
	return {
		typeSpeed: "instant",
		autoSpeed: "medium",
		skipMode: "read"
	};
}
var Ca = (e, t) => e.some(([e]) => e === t);
function wa(e) {
	let t = e && typeof e == "object" ? e : {}, n = Sa();
	return {
		typeSpeed: Ca(ga, t.typeSpeed) ? t.typeSpeed : n.typeSpeed,
		autoSpeed: Ca(va, t.autoSpeed) ? t.autoSpeed : n.autoSpeed,
		skipMode: Ca(ba, t.skipMode) ? t.skipMode : n.skipMode
	};
}
function Ta(e = globalThis.localStorage) {
	try {
		let t = e?.getItem(xa);
		return wa(t ? JSON.parse(t) : null);
	} catch {
		return Sa();
	}
}
var Ea = L(Ta());
function Da(e, t = globalThis.localStorage) {
	let n = wa({
		...Ea.value,
		...e
	});
	Ea.value = n;
	try {
		t?.setItem(xa, JSON.stringify(n));
	} catch {}
	return n;
}
function Oa(e) {
	return e && (e.kind === "say" || e.kind === "thought" || e.kind === "narration") ? e.text : "";
}
function ka(e) {
	let t = 0;
	for (let n of e) t++;
	return t;
}
function Aa(e, t) {
	let n = ya[e];
	return t > 0 ? Math.min(n.max, Math.max(n.min, n.base + n.perChar * t)) : n.fixed;
}
function ja(e, t, n) {
	return !(t > 0) || n <= 0 ? n : Math.min(n, Math.max(1, Math.floor(e / t) + 1));
}
function Ma(e, t) {
	if (t <= 0) return ["", e];
	let n = 0, r = 0;
	for (let i of e) {
		if (r >= t) break;
		n += i.length, r++;
	}
	return [e.slice(0, n), e.slice(n)];
}
// src/ui/playback.ts
var Na = Object.freeze({
	overlay: "浮层打开",
	title: "标题卡",
	hidden: "页面不在前台",
	dialog: "对话框已隐藏",
	choice: "等你选择",
	generating: "等待 AI 生成",
	end: "已到最新"
}), Pa = {
	now: () => globalThis.performance?.now?.() ?? Date.now(),
	set: (e, t) => setTimeout(e, t),
	clear: (e) => clearTimeout(e)
};
function Fa(e) {
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? Pa, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = L(null), s = null, c = 0, l = 0;
	function u() {
		s != null && i.clear(s), s = null;
	}
	function d() {
		return Oa(t.current.value?.event);
	}
	function f() {
		s = null;
		let e = o.value;
		if (!e || e.index !== t.cursor.value) {
			o.value = null;
			return;
		}
		let n = ka(d()), r = ja(i.now() - c, l, n);
		r >= n ? o.value = null : (r !== e.shown && (o.value = {
			index: e.index,
			shown: r
		}), s = i.set(f, Math.max(16, l)));
	}
	function p() {
		u(), o.value = null;
		let e = t.current.value;
		l = _a[Ea.value.typeSpeed], e && l > 0 && !v.value && !a() && (ka(Oa(e.event)) <= 1 || (c = i.now(), o.value = {
			index: e.index,
			shown: 1
		}, s = i.set(f, Math.max(16, l))));
	}
	function m() {
		return o.value ? (u(), o.value = null, !0) : !1;
	}
	function h(e) {
		let t = Oa(e?.event), n = o.value;
		return !e || !n || n.index !== e.index ? [t, ""] : Ma(t, n.shown);
	}
	let g = H(() => o.value !== null && o.value.index === t.cursor.value), _ = L(!1), v = L(""), y = L(""), b = null, x = null, S = -1;
	function C() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? an(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function w(e) {
		b != null && i.clear(b), b = i.set(E, e);
	}
	function T() {
		b != null && i.clear(b), b = null, x = null, y.value = "";
	}
	function E() {
		if (b = null, v.value) return D();
		if (_.value) return ee();
	}
	function ee() {
		let e = C();
		if (y.value = e, e || g.value) return x = null, w(e ? 200 : 60);
		let n = i.now();
		x ??= n;
		let r = Aa(Ea.value.autoSpeed, ka(d())) - (n - x);
		if (r > 0) return w(Math.min(200, r));
		x = null, t.next(), w(60);
	}
	function D() {
		let e = C();
		if (e) {
			let n = v.value;
			A(), e === "end" || e === "generating" ? t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读") : e === "choice" && t.notify("已停在选项处");
			return;
		}
		let n = t.steps.value, r = t.nextTarget();
		if (r < 0) {
			A();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (S = r, t.next(), a && v.value === "read") {
			A();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else w(45);
	}
	function O() {
		_.value ? (_.value = !1, T()) : (A(), _.value = !0, x = null, w(0));
	}
	function k(t) {
		e.hold?.release(), _.value = !1, T(), m(), v.value = t, w(0);
	}
	function A() {
		v.value && (v.value = "", T(), _.value && w(0));
	}
	function j(e = Ea.value.skipMode) {
		v.value === e ? A() : k(e);
	}
	function te() {
		v.value ? A() : e.hold?.release() || m() || t.next();
	}
	let ne = K(() => t.cursor.value, (e) => {
		x = null, v.value && e !== S && A(), p();
	}, { flush: "sync" }), re = K(() => Ea.value.typeSpeed, (e) => {
		_a[e] <= 0 && m();
	});
	function ie() {
		ne(), re(), u(), T(), _.value = !1, v.value = "";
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
		toggleSkip: j,
		startSkip: k,
		stopSkip: A,
		advance: te,
		dispose: ie
	};
}
// src/ui/shortcuts.ts
var Ia = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
].flatMap((e) => [`Digit${e}`, `Numpad${e}`]), La = /* @__PURE__ */ new Set([
	"choice",
	"choice-prev",
	"choice-next"
]), Ra = Object.freeze([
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
		keys: Ia,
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
]), za = new Map(Ra.flatMap((e) => e.keys.map((t) => [t, e.action]))), Ba = {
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
function Va(e) {
	return e.split("+").map((e) => Ba[e] ?? e.replace(/^Key/, "")).join(" + ");
}
function Ha(e) {
	let t = e;
	return !t || typeof t.closest != "function" ? !1 : !!t.closest("input, textarea, select, [contenteditable=\"\"], [contenteditable=\"true\"]");
}
function Ua(e, t) {
	if (e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return null;
	let n = e.target, r = t?.ownerDocument;
	if (n && n !== r?.body && n !== r?.documentElement && n !== r && !(t && n && t.contains(n))) return null;
	if (e.code === "Escape" || e.key === "Escape") return "close";
	if (Ha(n)) return null;
	let i = `${e.shiftKey ? "Shift+" : ""}${e.code}`, a = za.get(i) ?? null;
	return e.code === "Enter" && n?.closest?.("button, [role=\"button\"], summary, a[href]") ? null : a;
}
// src/ui/toolbar/icons.ts
var Wa = Object.freeze({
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
}), Ga = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), Ka = (e) => () => e, qa = (e) => () => e, Ja = [
	{
		id: "first-turn",
		title: Ka("目录（续读、跳到某楼、回想、存档）"),
		icon: qa(Wa.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: Ka("上一轮"),
		icon: qa(Wa.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: Ka("第一页"),
		icon: qa(Wa.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: Ka("上一页"),
		icon: qa(Wa.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: Ka("下一页"),
		icon: qa(Wa.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: Ka("最后一页"),
		icon: qa(Wa.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: Ka("下一轮"),
		icon: qa(Wa.nextTurn),
		disabled: ({ store: e }) => !e.hasNextTurn.value,
		run: ({ store: e }) => e.nextTurn()
	},
	{
		id: "auto-play",
		title: ({ playback: e }) => e.auto.value ? "停止自动播放" : "自动播放",
		icon: ({ playback: e }) => e.auto.value ? Wa.stop : Wa.play,
		pressed: ({ playback: e }) => e.auto.value,
		run: ({ playback: e }) => e.toggleAuto()
	},
	{
		id: "skip-read",
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Ea.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: qa(Ga.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: Ka("快速存档"),
		icon: qa(Wa.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: qa(Wa.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: Ka("CG 图库"),
		icon: qa(Ga.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? Ga.hideOn : Wa.hide,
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
		icon: Ka(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? Ga.fullscreenExit : Ga.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: Ka("对话框皮肤"),
		icon: qa(Ga.skin)
	},
	{
		id: "profile",
		title: Ka("人物资料"),
		icon: qa(Ga.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "settings",
		title: Ka("设置"),
		icon: qa(Wa.settings),
		pressed: () => $.value.open,
		run: () => $.value.open ? void sa() : oa()
	}
];
for (let e of Ja) if (!r.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var Ya = new Map(Ja.map((e) => [e.id, e]));
function Xa(e, t) {
	let n = Ya.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Za = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Qa(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function $a(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Qa(n)}</option>`;
	return t(o, "跟随皮肤") + A.map((e) => t(e.key, e.label)).join("");
}
function eo(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${We.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Qa(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Qa(n(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${$a(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${$a(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Qa(t.customCss)}</textarea>
        </details>
    `;
}
function to(e, t, n) {
	t.theme = l({
		...t.theme,
		...n
	}), le(t.theme), P(e);
}
function no(e, t, r) {
	let i = (e) => to(t, r, e), a = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), o = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, s = (e, t) => {
		a(e).addEventListener("input", (n) => {
			i({ [e]: Number(n.target.value) }), o(e, t(r.theme));
		});
	};
	a("skin").addEventListener("change", (t) => {
		i({ skin: t.target.value }), o("skinDesc", n(r.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = r.theme.skin !== "gradient-veil";
	});
	for (let e of ["nameFont", "textFont"]) a(e).addEventListener("change", (t) => i({ [e]: t.target.value }));
	s("skinScale", (e) => `${Math.round(e.skinScale * 100)}%`), s("fontScale", (e) => `${Math.round(e.fontScale * 100)}%`), s("spriteHeight", (e) => `${e.spriteHeight}%`);
	let c = (e, t, n) => {
		a(t).addEventListener("input", (t) => {
			let a = t.target.value;
			i({ veil: {
				...r.theme.veil,
				[e]: n ? Number(a) : a
			} });
		});
	};
	c("color", "veilColor", !1), c("height", "veilHeight", !0), c("opacity", "veilOpacity", !0);
	let l = null;
	a("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		l && clearTimeout(l), l = setTimeout(() => i({ customCss: t }), 300);
	});
}
// src/ui/toolbar/ToolbarItem.vue?vue&type=script&setup=true&lang.ts
var ro = [
	"id",
	"aria-label",
	"data-act"
], io = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], ao = [
	"id",
	"title",
	"data-act"
], oo = ["innerHTML"], so = ["aria-label", "value"], co = ["value", "title"], lo = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], uo = /* @__PURE__ */ J({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = H(() => Ya.get(t.id)), r = H(() => n.value.title(t.ctx)), i = H(() => n.value.pressed?.(t.ctx)), a = H(() => n.value.disabled?.(t.ctx) ?? !1), o = [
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
			to(n, r, { skin: e.target.value });
		}
		return (t, c) => n.value.kind === "layout" ? (Q(), q("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: I(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(Q(), q(X, null, V(o, (t) => Y("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: a.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, R(t.label), 9, io)), 64))], 10, ro)) : n.value.kind === "skin" ? (Q(), q("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: I(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [Y("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, oo), Y("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: F(ht),
			onChange: s,
			onKeydown: c[0] ||= B(() => {}, ["stop"])
		}, [(Q(!0), q(X, null, V(F(We), (e) => (Q(), q("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, R(e.name), 9, co))), 128))], 40, so)], 10, ao)) : (Q(), q("button", {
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
		}, null, 10, lo));
	}
}), fo = ["data-stgal-cg-slot", "data-stgal-cg-state"], po = ["src", "title"], mo = {
	key: 1,
	class: "stgal-cg-status"
}, ho = /* @__PURE__ */ J({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = L(""), r = H(() => t.store.cgView(t.step)), i = H(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = H(() => {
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
		return (t, n) => (Q(), q("div", {
			class: I(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (Q(), q("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, po)) : W("", !0), i.value === "done" ? e.variant === "stage" ? (Q(), q("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: B(o, ["stop"])
		}, "↻")) : W("", !0) : (Q(), q("div", mo, [Y("span", null, R(a.value), 1), i.value === "empty" || i.value === "error" ? (Q(), q("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: B(o, ["stop"])
		}, R(i.value === "error" ? "重试" : "生成插图"), 1)) : W("", !0)]))], 10, fo));
	}
}), go = ["data-stgal-item"], _o = { class: "stgal-item-icon" }, vo = ["src"], yo = { key: 1 }, bo = { class: "stgal-item-info" }, xo = { class: "stgal-item-title" }, So = { key: 0 }, Co = {
	key: 0,
	class: "stgal-item-note"
}, wo = ["disabled"], To = {
	key: 2,
	class: "stgal-item-error"
}, Eo = /* @__PURE__ */ J({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = L(!1), r = L(""), i = H(() => (Dn.value, On.value?.url(t.item.name) ?? null)), a = H(() => !!On.value && !Dn.value[t.item.name]);
		async function o() {
			if (On.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await On.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (Q(), q("div", {
			class: I(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [Y("div", _o, [i.value ? (Q(), q("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, vo)) : (Q(), q("span", yo, "🎁"))]), Y("div", bo, [
			Y("div", xo, [
				s[0] ||= G("获得 ", -1),
				Y("b", null, R(e.item.name), 1),
				s[1] ||= G(),
				e.item.count > 1 ? (Q(), q("span", So, "×" + R(e.item.count), 1)) : W("", !0)
			]),
			e.item.note ? (Q(), q("div", Co, R(e.item.note), 1)) : W("", !0),
			a.value ? (Q(), q("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: B(o, ["stop"])
			}, R(n.value ? "正在画…" : "画物品图"), 9, wo)) : W("", !0),
			r.value ? (Q(), q("div", To, "出图失败：" + R(r.value), 1)) : W("", !0)
		])], 10, go));
	}
}), Do = ["data-stgal-challenge", "data-phase"], Oo = { class: "stgal-challenge-info" }, ko = { class: "stgal-challenge-title" }, Ao = { class: "stgal-challenge-meta" }, jo = { key: 0 }, Mo = { key: 1 }, No = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, Po = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Fo = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Io = /* @__PURE__ */ J({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = H(() => (kn.value, An.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = H(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			An.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (Q(), q("div", {
			class: I(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= Y("div", { class: "stgal-challenge-icon" }, "⚔", -1), Y("div", Oo, [
			Y("div", ko, [r[0] ||= G("挑战 ", -1), Y("b", null, R(e.challenge.event), 1)]),
			Y("div", Ao, [e.challenge.domain ? (Q(), q("span", jo, R(e.challenge.domain), 1)) : W("", !0), e.challenge.difficulty ? (Q(), q("span", Mo, "难度：" + R(e.challenge.difficulty), 1)) : W("", !0)]),
			n.value?.phase === "settled" ? (Q(), q("div", No, "结果：" + R(n.value.outcome), 1)) : n.value?.phase === "pending" ? (Q(), q("div", Po, "已打完（" + R(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (Q(), q("div", Fo, "扩展更新后这局无法继续，只能重打")) : W("", !0),
			i.value ? (Q(), q("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: B(a, ["stop"])
			}, R(i.value), 1)) : W("", !0)
		])], 10, Do));
	}
}), Lo = ["data-phase"], Ro = { class: "stgal-challenge-info" }, zo = { class: "stgal-challenge-meta" }, Bo = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Vo = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Ho = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Uo = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Wo = /* @__PURE__ */ J({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = H(() => (jn.value, Mn.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = H(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = H(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Mn.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (Q(), q("div", {
			class: I(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= Y("div", { class: "stgal-challenge-icon" }, "🀄", -1), Y("div", Ro, [
			r[0] ||= Y("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			Y("div", zo, [Y("span", null, "对手：" + R(a.value), 1)]),
			n.value?.phase === "settled" ? (Q(), q("div", Bo, "结果：" + R(n.value.note), 1)) : n.value?.phase === "pending" ? (Q(), q("div", Vo, "已打完（" + R(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (Q(), q("div", Ho, R(n.value.note), 1)) : n.value?.phase === "stale" ? (Q(), q("div", Uo, "扩展更新后这局无法继续，只能重开")) : W("", !0),
			i.value ? (Q(), q("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: B(o, ["stop"])
			}, R(i.value), 1)) : W("", !0)
		])], 10, Lo));
	}
});
// src/modules/live2d/frame.ts
function Go(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Ko.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Ko(e) {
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
var qo = ["srcdoc", "data-stgal-live2d-ready"], Jo = 45e3, Yo = /* @__PURE__ */ J({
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
		let n = e, r = t, i = L(null), a = L(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = Go(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
		return Xt(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), Jo), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), K(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), tn(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (Q(), q("iframe", {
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
		}, null, 10, qo));
	}
});
// src/skins/slice-scale.ts
function Xo(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Zo(e) {
	let t = () => Xo(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/sprite-stage.ts
var Qo = "cubic-bezier(.2,.7,.3,1)", $o = 180, es = 1500;
function ts() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
var ns = Ot(/* @__PURE__ */ new Map()), rs = /* @__PURE__ */ new Set();
async function is(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, es))]), !t.naturalWidth || !t.naturalHeight) return null;
	let n = Math.max(1, Math.round(t.naturalHeight * 48 / t.naturalWidth)), r = document.createElement("canvas");
	r.width = 48, r.height = n;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) return null;
	i.drawImage(t, 0, 0, 48, n);
	try {
		return se(i.getImageData(0, 0, 48, n).data, 48, n);
	} catch {
		return null;
	}
}
function as(e) {
	!e || ns.has(e) || rs.has(e) || (rs.add(e), is(e).then((t) => {
		ns.set(e, s(t));
	}).finally(() => rs.delete(e)));
}
function os(e, t) {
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
function ss(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, o = H(() => (ra.value, n.sprite)), s = () => !!r.skip.value || ts(), c = H(() => t.current.value?.event ?? null), l = H(() => {
		let e = c.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), u = H(() => Oa(c.value ?? void 0)), d = H(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), f = H(() => {
		let e = t.cast.value, n = Tr(a, e.length);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: Er(n[t])
		}));
	});
	function m(e) {
		return f.value.find((t) => t.actor === e)?.x ?? null;
	}
	function h(e) {
		return j(e, l.value, u.value, t.assets.aliasesOf(e));
	}
	let g = H(() => {
		let e = o.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function _(e) {
		if (!e) return {};
		let n = m(e), r = d.value, i = r ? m(r) : null, a = h(e), s = pt(e), c = o.value.plantFeet ? t.spriteUrl(e) : null, l = c ? ns.get(c) ?? 0 : 0;
		return {
			"--stgal-seat-x": String(n ?? 50),
			"z-index": a === "speaker" ? "3" : a === "called" ? "2" : "1",
			"--igs-sprite-dim": ut(a, t.grade.value),
			"--igs-sprite-lean": `${n != null && e !== r ? gt(n, i) : 0}deg`,
			"--igs-cast-breathe": `${s.period}s`,
			"--igs-cast-breathe-delay": `${s.delay}s`,
			"--igs-sprite-feet": String(l)
		};
	}
	function v(e) {
		let t = f.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	K(() => o.value.plantFeet ? t.cast.value.map((e) => t.spriteUrl(e)) : [], (e) => e.forEach(as), { immediate: !0 });
	function y(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function b(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!o.value.motion.enterExit || s() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = yt(r), a = we(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: Qo,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: Qo,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function x(e, t) {
		b(e, !0, t);
	}
	function S(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), b(e, !1, t);
	}
	let C = [];
	function w() {
		for (let e of C) try {
			e.cancel();
		} catch {}
		C = [];
	}
	K(() => ({
		cursor: t.cursor.value,
		cast: t.cast.value
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		w();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = c.value, a = l.value;
		if (!a || !i || s()) return;
		let u = !n.cast.includes(a), d = p({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: u
		}, o.value);
		if (!d) return;
		await U();
		let f = y(a);
		if (!f || f.hasAttribute("data-stgal-live2d")) return;
		let m = f.querySelector(".stgal-sprite-img") ?? f, h = d.type === "action" ? je[d.kind] : Oe, g = os(m, h);
		d.type === "action" && f.setAttribute("data-igs-sprite-action", d.kind), g && (C.push(g), g.onfinish = () => {
			h.fill || f.removeAttribute("data-igs-sprite-action");
		});
	}), K(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), K(() => t.cast.value.map((e) => ({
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
			await U();
			for (let e of n) {
				let t = y(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: $o,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	});
	let T = /* @__PURE__ */ new Map();
	function E() {
		for (let e of [...T.values()]) try {
			e.cancel();
		} catch {}
		T.clear();
	}
	return K(() => f.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!o.value.motion.enterExit || s()) {
			E();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of f.value) {
			let n = y(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await U();
			for (let [t, n] of e) {
				let e = y(t);
				if (!e || typeof e.animate != "function") continue;
				T.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: Qo,
						composite: "add"
					});
					e.setAttribute("data-stgal-moving", ""), T.set(t, n);
					let i = () => {
						T.get(t) === n && (T.delete(t), e.removeAttribute("data-stgal-moving"));
					};
					n.onfinish = i, n.oncancel = i;
				} catch {}
			}
		}
	}), K(() => r.skip.value, (e) => {
		e && E();
	}), tn(() => {
		w(), E();
	}), {
		sprite: o,
		seats: f,
		rootAttrs: g,
		spriteStyle: _,
		seatAttrs: v,
		tierOf: h,
		onEnter: x,
		onLeave: S
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var cs = ["data-stgal-grade"], ls = ["data-stgal-transition", "data-stgal-grade"], us = ["data-stgal-grade"], ds = 1500, fs = /* @__PURE__ */ J({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(t) {
		let n = t, r = en(Za).ctx, i = H(() => (ra.value, r.settings.scene)), a = kt({
			url: n.store.backgroundUrl.value,
			ghost: null,
			token: 0
		}), o = n.store.scene.value.location;
		K(() => [
			n.store.backgroundUrl.value,
			n.store.scene.value.location,
			n.store.grade.value
		], ([t, n], s) => {
			if (t === a.value.url) return;
			let c = !!n && n === o;
			o = n;
			let l = !!r.playback.skip.value || ts(), u = e({
				settings: i.value,
				from: a.value.url,
				to: t,
				sameLocation: c,
				still: l
			});
			a.value = me(a.value, t, u, s?.[2] ?? null), a.value.ghost && f(a.value.ghost.token, t);
		});
		let s = H(() => i.value.grade.enabled), c = (e) => ({
			"data-stgal-grade": s.value ? e?.key ?? "" : void 0,
			style: ot(e)
		}), l = L(null), u = L(null);
		function d(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, ds))]);
		}
		async function f(e, t) {
			await U(), await d(t);
			let n = a.value.ghost, r = l.value;
			if (!n || n.token !== e || !r) return;
			let i = [];
			for (let e of ze(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? u.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					i.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(i.map((e) => e.finished)).catch(() => null), a.value = ge(a.value, e);
		}
		let p = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (e, n) => (Q(), q(X, null, [Y("div", {
			class: I(["stgal-bg-layer", `stgal-${t.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [a.value.url ? (Q(), q("div", {
			key: 0,
			class: I(["stgal-bg-img", `stgal-${t.variant}-bg`]),
			"data-stgal-grade": c(t.store.grade.value)["data-stgal-grade"],
			style: z({
				backgroundImage: p(a.value.url),
				...c(t.store.grade.value).style
			})
		}, null, 14, cs)) : W("", !0), a.value.ghost ? (Q(), q("div", {
			key: a.value.ghost.token,
			ref_key: "ghostEl",
			ref: l,
			class: I(["stgal-bg-ghost", [`stgal-${t.variant}-bg`, { "stgal-bg-img": a.value.ghost.choice.effect !== "blinds" }]]),
			"data-stgal-transition": a.value.ghost.choice.effect,
			"data-stgal-grade": c(a.value.ghost.grade)["data-stgal-grade"],
			style: z({
				...a.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: p(a.value.ghost.url) },
				...c(a.value.ghost.grade).style
			})
		}, [a.value.ghost.choice.effect === "blinds" ? (Q(!0), q(X, { key: 0 }, V(F(8), (e) => (Q(), q("div", {
			key: e,
			class: "stgal-bg-stripe stgal-bg-img",
			"data-stgal-grade": c(a.value.ghost.grade)["data-stgal-grade"],
			style: z({
				backgroundImage: p(a.value.ghost.url),
				clipPath: F(ct)(e - 1)
			})
		}, null, 12, us))), 128)) : W("", !0)], 14, ls)) : W("", !0)], 2), a.value.ghost?.choice.effect === "black" ? (Q(), q("div", {
			key: `c${a.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: u,
			class: I(["stgal-bg-curtain", `stgal-${t.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : W("", !0)], 64));
	}
}), ps = {
	key: 0,
	class: "stgal-adv-scene"
}, ms = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], hs = ["src", "alt"], gs = { key: 2 }, _s = {
	key: 5,
	class: "igs-dialog-layer"
}, vs = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], ys = {
	key: 0,
	class: "igs-speaker"
}, bs = ["data-igs-wait", "data-igs-typewriter"], xs = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Ss = ["data-igs-align"], Cs = /* @__PURE__ */ J({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = en(Za), r = n.ctx.dialogHidden, i = H(() => n.placement.value.dialog), a = H(() => n.align.value === "auto" ? void 0 : n.align.value), o = n.ctx.playback, s = L(null), c = ss({
			store: t.store,
			settings: n.ctx.settings,
			playback: o,
			root: s,
			layout: "adv"
		}), l = c.seats;
		function u() {
			r.value ? r.value = !1 : o.advance();
		}
		let d = H(() => t.store.current.value), f = H(() => t.store.scene.value), p = H(() => {
			let e = d.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), m = H(() => o.typedParts(d.value)), h = H(() => o.isTyping.value), g = H(() => ht.value), _ = L(null);
		K([_, g], ([e], t, n) => {
			let r = s.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = Zo(e), a = () => {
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
		let y = L(/* @__PURE__ */ new Set()), b = L(null), x = H(() => {
			let e = d.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (b.value = e.character), b.value;
		});
		function S(e) {
			let n = Nn.value;
			if (!n || !e || e !== x.value || y.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function C(e, t) {
			y.value = /* @__PURE__ */ new Set([...y.value, e]), Nn.value?.markFailed(e, t);
		}
		return (t, o) => (Q(), q("div", nn({
			ref_key: "rootEl",
			ref: s,
			class: "stgal-adv"
		}, F(c).rootAttrs.value, { onClick: u }), [
			Qt(fs, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			v() ? (Q(), q("div", ps, R(v()), 1)) : W("", !0),
			Qt(Bt, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": F(l).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(c).onEnter,
				onLeave: F(c).onLeave
			}, {
				default: Jt(() => [(Q(!0), q(X, null, V(F(l), ({ actor: t }) => (Q(), q("div", nn({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": p.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, F(c).seatAttrs(t), {
					"data-igs-tier": F(c).tierOf(t),
					"data-stgal-live2d": S(t) ? "" : void 0,
					style: F(c).spriteStyle(t)
				}), [S(t) ? (Q(), Z(Yo, {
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
				])) : e.store.spriteUrl(t) ? (Q(), q("img", {
					key: 1,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, hs)) : (Q(), q("span", gs, R(t), 1))], 16, ms))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			d.value?.event.kind === "image" ? (Q(), Z(ho, {
				key: 1,
				store: e.store,
				step: d.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : d.value?.event.kind === "item" ? (Q(), Z(Eo, {
				key: d.value.index,
				item: d.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : d.value?.event.kind === "challenge" ? (Q(), Z(Io, {
				key: d.value.index,
				challenge: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : d.value?.event.kind === "mahjong" ? (Q(), Z(Wo, {
				key: d.value.index,
				mahjong: d.value.event,
				floor: d.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : W("", !0),
			F(la)(d.value?.event) && !F(r) ? (Q(), q("div", _s, [o[2] ||= Y("div", { class: "igs-dialog-gradient-veil" }, null, -1), Y("div", {
				ref_key: "dialogEl",
				ref: _,
				class: "igs-dialog",
				"data-igs-dialog-skin": g.value,
				"data-igs-has-speaker": p.value ? "1" : void 0,
				"data-igs-kind": d.value?.event.kind === "say" || d.value?.event.kind === "thought" || d.value?.event.kind === "narration" ? d.value.event.kind : void 0
			}, [
				p.value ? (Q(), q("div", ys, R(p.value), 1)) : W("", !0),
				Y("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": h.value ? "running" : "complete"
				}, [G(R(m.value[0]), 1), m.value[1] ? (Q(), q("span", xs, R(m.value[1]), 1)) : W("", !0)], 8, bs),
				o[1] ||= Y("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (Q(), q("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= B(() => {}, ["stop"])
				}, [(Q(!0), q(X, null, V(i.value, (e) => (Q(), Z(uo, {
					id: e.id,
					key: e.id,
					ctx: F(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, Ss)) : W("", !0)
			], 8, vs)])) : W("", !0)
		], 16));
	}
}), ws = ["data-stgal-actor", "data-igs-tier"], Ts = ["src", "alt"], Es = { key: 1 }, Ds = ["data-stgal-veil"], Os = {
	key: 0,
	class: "stgal-nvl-name"
}, ks = ["data-igs-typewriter"], As = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, js = /* @__PURE__ */ J({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = en(Za).ctx, r = n.playback, i = L(null), a = ss({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = H(() => t.store.visibleHistory.value), c = H(() => t.store.current.value), l = H(() => {
			let e = c.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), u = L(null);
		K(() => t.store.cursor.value, async () => {
			await U(), u.value?.scrollTo({ top: u.value.scrollHeight });
		});
		function d(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function f(e) {
			return r.typedParts(e);
		}
		return (t, n) => (Q(), q("div", nn({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, F(a).rootAttrs.value, { onClick: n[0] ||= (e) => F(r).advance() }), [
			Qt(fs, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			Qt(Bt, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": F(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: F(a).onEnter,
				onLeave: F(a).onLeave
			}, {
				default: Jt(() => [(Q(!0), q(X, null, V(F(o), ({ actor: t }) => (Q(), q("div", nn({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": l.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, F(a).seatAttrs(t), {
					"data-igs-tier": F(a).tierOf(t),
					style: F(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (Q(), q("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, Ts)) : (Q(), q("span", Es, R(t), 1))], 16, ws))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			Y("div", {
				ref_key: "streamRef",
				ref: u,
				class: "stgal-nvl-stream",
				"data-stgal-veil": F(o).length > 2 ? "" : void 0
			}, [(Q(!0), q(X, null, V(s.value, (t) => (Q(), q("div", {
				key: t.index,
				class: I(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [d(t) ? (Q(), q("span", Os, R(d(t)), 1)) : W("", !0), t.event.kind === "image" ? (Q(), Z(ho, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (Q(), Z(Eo, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (Q(), Z(Io, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (Q(), Z(Wo, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Q(), q("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [G(R(f(t)[0]), 1), f(t)[1] ? (Q(), q("span", As, R(f(t)[1]), 1)) : W("", !0)], 8, ks))], 2))), 128))], 8, Ds)
		], 16));
	}
}), Ms = ["aria-valuemax", "aria-valuenow"], Ns = /* @__PURE__ */ J({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = L(null), a = L(-1), o = H(() => a.value >= 0 ? a.value : n.index), s = H(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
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
		return (t, n) => (Q(), q("div", {
			ref_key: "el",
			ref: i,
			class: I(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
			role: "slider",
			"aria-label": "页码进度",
			"aria-valuemin": "1",
			"aria-valuemax": e.total,
			"aria-valuenow": o.value + 1,
			onPointerdown: B(l, ["stop"]),
			onPointermove: u,
			onPointerup: B(d, ["stop"]),
			onPointercancel: d,
			onClick: n[0] ||= B(() => {}, ["stop"])
		}, [
			n[1] ||= Y("div", { class: "stgal-scrubber-track" }, null, -1),
			Y("div", {
				class: "stgal-scrubber-fill",
				style: z({ width: s.value })
			}, null, 4),
			Y("div", {
				class: "stgal-scrubber-knob",
				style: z({ left: s.value })
			}, null, 4),
			Y("div", {
				class: "stgal-scrubber-tip",
				style: z({ left: s.value })
			}, R(o.value + 1) + " / " + R(e.total), 5)
		], 42, Ms));
	}
}), Ps = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge"
], Fs = { class: "stgal-log-list" }, Is = {
	key: 0,
	class: "stgal-log-scene"
}, Ls = [
	"data-read",
	"data-stgal-step",
	"onClick"
], Rs = {
	key: 0,
	class: "stgal-log-cut"
}, zs = { class: "stgal-log-body" }, Bs = {
	key: 0,
	class: "stgal-log-chip"
}, Vs = ["data-igs-typewriter"], Hs = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Us = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, Ws = /* @__PURE__ */ J({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = en(Za).ctx, r = n.playback, i = H(() => (aa.value, n.settings.reader)), a = H(() => Te(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), o = H(() => at(t.store.steps.value, t.store.cursor.value, i.value.perTap)), s = (e) => e.step.index >= o.value && e.step.index <= t.store.cursor.value, c = (e) => !!e.speaker && !e.cont && (!e.step.isUser || i.value.userAvatar);
		function l(e) {
			let n = t.store.spriteUrl(e.speaker), r = { "--stgal-log-hue": N(e.speaker) };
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
		let f = H(() => {
			let e = t.store.current.value;
			return e ? t.store.pagesByFloor.value.get(e.floor) ?? [] : [];
		}), p = H(() => Math.max(0, f.value.indexOf(t.store.cursor.value)));
		function m(e) {
			let n = f.value[e];
			n !== void 0 && t.store.go(n);
		}
		let h = L(null);
		return K(() => [t.store.cursor.value, a.value.length], async () => {
			await U();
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
		}), (t, n) => (Q(), q("div", {
			class: "stgal-log",
			"data-stgal-avatar": i.value.avatarStyle,
			"data-stgal-user-side": i.value.userSide,
			"data-stgal-mood-size": i.value.moodSize,
			"data-stgal-edge": i.value.edge,
			onClick: n[0] ||= (e) => F(r).advance()
		}, [
			Qt(fs, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[1] ||= Y("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			i.value.scrubber && f.value.length > 1 ? (Q(), Z(Ns, {
				key: 0,
				index: p.value,
				total: f.value.length,
				onSeek: m
			}, null, 8, ["index", "total"])) : W("", !0),
			Y("div", {
				ref_key: "scrollEl",
				ref: h,
				class: "stgal-log-scroll"
			}, [Y("div", Fs, [(Q(!0), q(X, null, V(a.value, (t) => (Q(), q(X, { key: t.step.index }, [t.scene ? (Q(), q("div", Is, R(t.scene), 1)) : W("", !0), Y("div", {
				class: I(["stgal-log-row", {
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
			}, [c(t) ? (Q(), q("span", {
				key: 0,
				class: I(["stgal-log-av", { "stgal-log-av-letter": !e.store.spriteUrl(t.speaker) }]),
				style: z(l(t)),
				"aria-hidden": "true"
			}, [e.store.spriteUrl(t.speaker) ? (Q(), q("span", Rs)) : (Q(), q(X, { key: 1 }, [G(R(t.speaker.slice(0, 1)), 1)], 64))], 6)) : W("", !0), Y("div", zs, [t.speaker && !t.cont ? (Q(), q("span", {
				key: 0,
				class: "stgal-log-name",
				style: z({ "--stgal-log-hue": F(N)(t.speaker) })
			}, [Y("b", null, R(t.speaker), 1), i.value.chip && t.mood ? (Q(), q("span", Bs, R(t.mood), 1)) : W("", !0)], 4)) : W("", !0), t.step.event.kind === "image" ? (Q(), Z(ho, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (Q(), Z(Eo, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (Q(), Z(Io, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (Q(), Z(Wo, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Q(), q("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? F(r).isTyping.value ? "running" : "complete" : void 0
			}, [G(R(u(t)[0]), 1), u(t)[1] ? (Q(), q("span", Hs, R(u(t)[1]), 1)) : W("", !0)], 8, Vs))])], 10, Ls)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (Q(), q("div", Us, "生成中…")) : W("", !0)])], 512)
		], 8, Ps));
	}
});
// src/ui/playback-panel.ts
function Gs(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function Ks() {
	let e = Ea.value, t = Ra.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(Va).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${Gs("typeSpeed", "打字速度", ga, e.typeSpeed)}
        ${Gs("autoSpeed", "自动播放速度", va, e.autoSpeed)}
        ${Gs("skipMode", "跳过", ba, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function qs(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Da({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
var Js = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function Ys(e) {
	let t = e.choices, n = m.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`, i = (e, n) => `<option value="${e}" ${t.position === e ? "selected" : ""}>${n}</option>`, a = (e, n) => `<label class="checkbox_label"><input type="checkbox" data-stgal-choice="${e}" ${t[e] ? "checked" : ""}><span>${n}</span></label>`;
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
            <textarea class="text_pole" rows="3" data-stgal-choice="quickActions" placeholder="观察四周&#10;离开这里">${Js(t.quickActions.join("\n"))}</textarea>
        </label>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。装了数据库插件且有「选项 / 选项表 / 行动选项 / 检定建议表」时以表为准；检定建议表的骰子命令经骰子系统判定。</small>
    `;
}
function Xs(e, t, n) {
	t.choices = de({
		...t.choices,
		...n
	}), P(e), ia.value++;
}
function Zs(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" || i === "widthFollowsText" || i === "itemButton" ? Xs(t, n, { [i]: r.checked }) : i === "clickAction" ? Xs(t, n, { clickAction: r.value }) : i === "fontSize" ? Xs(t, n, { fontSize: Number(r.value) }) : i === "position" ? Xs(t, n, { position: r.value }) : i === "quickActions" && (Xs(t, n, { quickActions: pe(r.value) }), r.value = n.choices.quickActions.join("\n"));
	});
}
// src/ui/stage-panel.ts
var Qs = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function $s(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ec(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function tc(e, t = !0) {
	let n = ke(e.sprite, e.scene);
	return [...Le, ...n === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${t && e === n ? "selected" : ""}>${Pe[e]}</option>`).join("");
}
function nc(e) {
	let t = e.transition, n = [["off", "关"], ...g.map((e) => [e, x[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join(""), r = rt.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${b[e]}</option>`).join(""), i = e.grade, a = xe.map((e) => `<option value="${e}" ${i.strength === e ? "selected" : ""}>${$e[e]}</option>`).join("");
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
            ${ec("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", e.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${ec("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", e.titleCard.onLocation)}
                ${ec("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", e.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${ec("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${ec("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function rc(e) {
	let n = e.sprite, r = nt.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${Ye[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${$s(n.actions.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>世界观</span>
            <select class="text_pole" data-stgal-stage="worldview">${t.map((t) => `<option value="${t}" ${e.worldview === t ? "selected" : ""}>${Be[t]}</option>`).join("")}</select>
        </div>
        <small class="stgal-settings-hint">故事发生的时代 / 题材：换过场标题卡与物品卡的样子（古代出宣纸竖幅），并告诉模型用这个时代的说法。角色卡或图包清单写了世界观时以它们为准，这里是都没写时用的。</small>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${tc(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${Qs.map(([e, t]) => ec(`data-stgal-sprite-motion="${e}"`, t, n.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${ec("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", n.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${r}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${ec("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", n.plantFeet)}
        ${nc(e.scene)}
    `;
}
function ic(e, t, n) {
	n.sprite && (t.sprite = ue(n.sprite)), n.scene && (t.scene = re(n.scene)), n.worldview !== void 0 && (t.worldview = w(n.worldview), br(e, t)), P(e), ra.value++;
}
function ac(e, t, n) {
	let r = () => {
		e.innerHTML = rc(n);
	}, i = (e, i = !1) => {
		ic(t, n, e), i ? r() : a();
	}, a = () => {
		let t = e.querySelector("[data-stgal-stage=\"preset\"]");
		t && (t.innerHTML = tc(n, !1), t.value = ke(n.sprite, n.scene));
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
					sprite: ye(r, e),
					scene: he(a, e)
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
				[l]: u(t.value)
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
				words: St()
			}
		} }, !0), e.querySelector("details")?.setAttribute("open", "");
	});
}
// src/ui/draw-panel.ts
function oc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function sc(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${oc(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${oc(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${oc(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${oc(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function cc(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of ln()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : oc(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = _n();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = fn(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${oc(e.version)} 可用 · 白名单 ${oc(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = _n();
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
			await hn(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await dn(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${oc(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = Xe({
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
			let r = await xn(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Lt(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${oc(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), dn(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = Xe({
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
var lc = {
	tolerance: 40,
	feather: !0
};
function uc(e, t, n) {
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
function dc(e, t, n, r = lc) {
	let [i, a, o] = uc(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function fc(e, t = lc) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return dc(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function pc(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function mc(e, t, n, r, i, a, o) {
	let s = Je(t, n), c = await mn(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: ve(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await fc(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var hc = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, gc = { class: "stgal-studio-head" }, _c = { class: "stgal-studio-card" }, vc = { class: "stgal-studio-form" }, yc = { class: "stgal-studio-row" }, bc = ["value"], xc = ["value"], Sc = { class: "stgal-studio-row" }, Cc = { class: "stgal-studio-row stgal-studio-row-top" }, wc = { class: "stgal-studio-row" }, Tc = { class: "stgal-studio-row" }, Ec = ["disabled"], Dc = { class: "stgal-studio-row" }, Oc = ["disabled"], kc = { class: "stgal-studio-moods" }, Ac = ["value"], jc = { class: "stgal-studio-actions" }, Mc = ["disabled"], Nc = ["disabled"], Pc = ["disabled"], Fc = { "data-stgal-studio-mode": "" }, Ic = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Lc = { class: "stgal-studio-grid" }, Rc = ["data-stgal-studio-cell", "data-stgal-studio-state"], zc = { class: "stgal-studio-thumb" }, Bc = ["src", "alt"], Vc = { key: 1 }, Hc = {
	key: 2,
	class: "stgal-studio-error"
}, Uc = { key: 3 }, Wc = { class: "stgal-studio-cell-bar" }, Gc = { key: 0 }, Kc = ["onUpdate:modelValue"], qc = ["disabled", "onClick"], Jc = "平和", Yc = /* @__PURE__ */ J({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = cr(n.host)[0] ?? "", a = n.settings.studio, o = L(a.dna[0]?.name ?? ""), s = Ot(structuredClone(a.dna[0] ?? Ie(""))), c = L([...a.moods]), l = Ot(/* @__PURE__ */ new Map()), u = L(!1), d = L(""), f = L(null), p = L(""), m = null, h = (e) => {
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
		}, g = H(() => [...l].filter(([, e]) => e.state === "done" && e.keep && e.blob)), _ = H(() => !u.value && !!s.name.trim() && !!s.appearance.trim());
		function v() {
			let e = Ne(s);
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
			Object.assign(s, structuredClone(t ?? Ie(""))), o.value = t?.name ?? "", y();
		}
		function x() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function S() {
			let e = await yn(n.settings);
			f.value = e ? e.img2img : null, p.value = e?.label ?? "";
		}
		let C = H(() => f.value === null ? "没有可用的出图通道" : f.value ? `图生图差分（${p.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${p.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function w(e) {
			let t = l.get(Jc);
			return t?.state === "done" && t.raw && t.key === pc(e) ? t.raw : null;
		}
		async function T(e, t) {
			let r = h(e);
			r.state = "running", r.error = "";
			try {
				let i = Ne(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== Jc && f.value ? w(i) : null;
				if (e !== Jc && f.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await mc(n.settings, i, e, t, o, m?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: pc(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function E(e, t) {
			if (_.value) {
				v(), u.value = !0, d.value = "", m = new AbortController();
				try {
					await S();
					for (let n of e) if (m.signal.aborted || (await T(n, t(n)), n === Jc && f.value && h(n).state !== "done")) break;
				} finally {
					u.value = !1, m = null;
				}
			}
		}
		let ee = () => E([Jc], () => 0);
		function D() {
			let e = Ne(s), t = c.value.filter((e) => e !== Jc && h(e).state !== "done");
			return E(!e || !w(e) || c.value.includes(Jc) && h(Jc).state !== "done" ? [Jc, ...t] : t, () => 0);
		}
		async function O(e) {
			await E([e], () => h(e).attempt + 1), e === Jc && f.value && [...l].some(([e, t]) => e !== Jc && t.state === "done") && (d.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let k = () => m?.abort();
		async function A() {
			if (!u.value && i && g.value.length) {
				v(), u.value = !0;
				try {
					let e = g.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await jt(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return K(c, () => {
			a.moods = [...c.value], P(n.host);
		}), Xt(() => void S()), tn(() => {
			m?.abort(), y();
		}), (t, n) => (Q(), q("div", hc, [
			Y("header", gc, [
				n[15] ||= Y("b", null, "立绘工坊", -1),
				Y("span", _c, "写入角色卡：" + R(F(i) || "（未打开角色聊天）"), 1),
				Y("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			Y("section", vc, [
				Y("div", yc, [n[17] ||= Y("label", null, "已存角色", -1), Y("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => b(e.target.value)
				}, [n[16] ||= Y("option", { value: "" }, "（新角色）", -1), (Q(!0), q(X, null, V(F(a).dna, (e) => (Q(), q("option", {
					key: e.name,
					value: e.name
				}, R(e.name), 9, xc))), 128))], 40, bc)]),
				Y("div", Sc, [n[18] ||= Y("label", null, "角色名", -1), Yt(Y("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[zt, s.name]])]),
				Y("div", Cc, [n[19] ||= Y("label", null, "外观标签", -1), Yt(Y("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[zt, s.appearance]])]),
				Y("div", wc, [n[20] ||= Y("label", null, "负面词", -1), Yt(Y("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[zt, s.negativePrompt]])]),
				Y("div", Tc, [
					n[21] ||= Y("label", null, "尺寸", -1),
					Yt(Y("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						zt,
						s.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= Y("span", null, "×", -1),
					Yt(Y("input", {
						"onUpdate:modelValue": n[6] ||= (e) => s.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						zt,
						s.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= Y("label", null, "种子", -1),
					Yt(Y("input", {
						"onUpdate:modelValue": n[7] ||= (e) => s.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						zt,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					Y("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: x
					}, "🎲", 8, Ec)
				]),
				Y("div", Dc, [
					Y("label", null, [Yt(Y("input", {
						"onUpdate:modelValue": n[8] ||= (e) => F(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => F(P)(e.host)
					}, null, 544), [[Ut, F(a).cutout]]), n[24] ||= G(" 抠除纯色背景", -1)]),
					n[25] ||= Y("label", null, "容差", -1),
					Yt(Y("input", {
						"onUpdate:modelValue": n[10] ||= (e) => F(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => F(P)(e.host)
					}, null, 544), [[
						zt,
						F(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= Y("label", null, "差分强度", -1),
					Yt(Y("input", {
						"onUpdate:modelValue": n[12] ||= (e) => F(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: f.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => F(P)(e.host)
					}, null, 40, Oc), [[
						zt,
						F(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				Y("div", kc, [(Q(!0), q(X, null, V(F(tt), (e) => (Q(), q("label", { key: e }, [Yt(Y("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Ac), [[Ut, c.value]]), G(" " + R(e), 1)]))), 128))]),
				Y("div", jc, [
					Y("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "base",
						onClick: ee
					}, "试画底图（平和）", 8, Mc),
					Y("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "all",
						onClick: D
					}, "批量生成所选表情", 8, Nc),
					u.value ? (Q(), q("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: k
					}, "停止")) : W("", !0),
					Y("button", {
						type: "button",
						disabled: u.value || !F(i) || !g.value.length,
						"data-stgal-studio-action": "commit",
						onClick: A
					}, " 写入图包（" + R(g.value.length) + "） ", 9, Pc)
				]),
				Y("small", Fc, R(C.value), 1),
				d.value ? (Q(), q("div", Ic, R(d.value), 1)) : W("", !0)
			]),
			Y("section", Lc, [(Q(!0), q(X, null, V(c.value, (e) => (Q(), q("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": h(e).state
			}, [Y("div", zc, [h(e).url ? (Q(), q("img", {
				key: 0,
				src: h(e).url,
				alt: e
			}, null, 8, Bc)) : h(e).state === "running" ? (Q(), q("span", Vc, "出图中…")) : h(e).state === "error" ? (Q(), q("span", Hc, R(h(e).error), 1)) : (Q(), q("span", Uc, "未生成"))]), Y("div", Wc, [
				Y("b", null, R(e), 1),
				h(e).state === "done" ? (Q(), q("label", Gc, [Yt(Y("input", {
					"onUpdate:modelValue": (t) => h(e).keep = t,
					type: "checkbox"
				}, null, 8, Kc), [[Ut, h(e).keep]]), n[27] ||= G(" 保留", -1)])) : W("", !0),
				Y("button", {
					type: "button",
					disabled: !_.value,
					title: "换种子重画这一张",
					onClick: (t) => O(e)
				}, "↻", 8, qc)
			])], 8, Rc))), 128))])
		]));
	}
}), Xc = "data-stgal-select-native", Zc = "(max-width: 640px)", Qc = 0, $c = /* @__PURE__ */ new WeakMap(), el = /* @__PURE__ */ new WeakSet();
function tl(e, t, n, r) {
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
var nl = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function rl(e) {
	if ($c.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${nl}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, sl?.entry.select === e && sl.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	$c.set(e, o), e.setAttribute(Xc, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), tl(e, HTMLSelectElement.prototype, "value", a), tl(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) el.has(t) || (el.add(t), tl(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => sl?.entry === o ? dl() : ll(o)), n.addEventListener("keydown", (e) => hl(e, o)), a();
}
function il(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function al(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function ol(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!al(e)) {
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
var sl = null;
function cl(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function ll(e) {
	dl();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(Zc).matches, i = `stgal-select-${++Qc}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(ol(n))) a.style.setProperty(e, t);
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
	sl = l, l.render();
	let u = il(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), ul(a, n, r), pl(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && fl(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && dl();
	}, f = (e) => {
		a.contains(e.target) || dl();
	}, p = () => dl();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => dl()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function ul(e, t, n) {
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
function dl() {
	let e = sl;
	sl = null, e?.cleanup();
}
function fl(e, t) {
	let { select: n, button: r } = e;
	dl(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function pl(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function ml(e, t) {
	e.active = t, e.render(), pl(e.list);
}
function hl(e, t) {
	if (e.key === "Tab") {
		dl();
		return;
	}
	let n = sl?.entry === t ? sl : null, r = cl(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), ll(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), ml(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), ml(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), ml(n, r[0]);
			return;
		case "End":
			e.preventDefault(), ml(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), fl(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), dl();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && ml(n, o);
	}
}
var gl = /* @__PURE__ */ new WeakSet();
function _l(e) {
	if (gl.has(e)) return;
	gl.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	tl(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function vl(e) {
	e instanceof HTMLSelectElement ? rl(e) : e instanceof HTMLInputElement && e.type === "range" && _l(e), e.querySelectorAll?.("select").forEach((e) => rl(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => _l(e));
}
function yl(e) {
	vl(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && vl(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || $c.get(e)?.button.remove();
		});
		sl && !sl.entry.select.isConnected && dl();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), sl && e.contains(sl.entry.button) && dl();
	};
}
// src/ui/studio-root.ts
var bl = "stgal-studio-root", xl = null, Sl = null;
function Cl(e, t) {
	if (xl) return;
	let n = document.createElement("div");
	n.id = bl, n.className = "stgal-studio-overlay", Kt().appendChild(n), xl = Rt(Yc, {
		host: e,
		settings: t,
		onClose: wl
	}), xl.mount(n), Sl = yl(n);
}
function wl() {
	Sl?.(), Sl = null, xl?.unmount(), xl = null, document.getElementById(bl)?.remove();
}
// src/ui/settings/sections.ts
function Tl(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function El(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Dl(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Ol(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${Tl(t)}</option>`).join("")}</select>`;
}
var kl = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function Al(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${Ol("data-stgal", "layout", kl, e)}
        </div>
    `;
}
function jl(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function Ml(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = be.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${Ol("data-stgal-reader", "window", Se, t.window)}
        </div>
        <small class="stgal-settings-hint">浮窗：拖顶栏移动、拖四角改大小，位置大小记在本机。网页全屏：盖住整个酒馆页面。停靠：铺到酒馆输入框上方，可以边看边打字。楼层内嵌：替换最新一楼的正文、跟着聊天滚动，编辑这楼时暂时退回正文。工具栏的「全屏」按钮（Shift+回车）在哪种窗口里都能用。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${Ol("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${Ol("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${Ol("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${Ol("data-stgal-reader", "avatarStyle", Pl("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${Ol("data-stgal-reader", "edge", Pl("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${Ol("data-stgal-reader", "userSide", Pl("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${Ol("data-stgal-reader", "moodSize", Pl("moodSize"), t.moodSize)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="scrubber" ${t.scrubber ? "checked" : ""}><span>纵向页码进度条（顶部一条，拖到本楼哪页就跳到哪页）</span></label>
        <small class="stgal-settings-hint">头像描边与底色、情绪胶囊的样子跟着皮肤。出字方式与速度在「播放」分区的打字机里调。</small>
    `;
}
var Nl = {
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
function Pl(e) {
	let t = Nl[e];
	return Re[e].map((e) => [e, t[e]]);
}
var Fl = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function Il(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : Fl.has(r) ? Number(e.value) : e.value;
			n.reader = Xe({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, P(t), aa.value++;
		});
	});
}
var Ll = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, Rl = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, zl = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function Bl(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? Tl(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function Vl(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${Ol("data-stgal-tb", "plate", He.map((e) => [e, Ll[e]]), t.plate)}
        </div>
        ${Bl("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${Ol("data-stgal-tb", "split", E.map((e) => [e, Rl[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${Bl("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${Ol("data-stgal-tb", "dialogBarAlign", Ge.map((e) => [e, zl[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function Hl(e, t, n) {
	let r = (e) => {
		n.toolbar = C({
			...n.toolbar,
			...e
		}), P(t), na.value++, i();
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
			let t = h();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = Vl(n);
		}
	});
}
function Ul(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function Wl(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), P(t), br(t, n);
	});
}
function Gl() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n        <hr>\n        <b>默认背景</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"default-bg\"></button>\n        </div>\n        <small data-stgal=\"default-bg-hint\"></small>\n    ";
}
function Kl(e, t) {
	e.querySelector("[data-stgal=\"default-bg\"]").textContent = t ? "移除默认背景" : "加入默认背景", e.querySelector("[data-stgal=\"default-bg-hint\"]").textContent = t ? `已加入内置的 ${ir.length} 个场景（现代 ${ir.filter((e) => !e.ancient).length}、古风 ${ir.filter((e) => e.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。` : "内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。";
}
async function ql(e) {
	let t = qn(new Uint8Array(await e.arrayBuffer()));
	return await Pt(t), t.characterName;
}
function Jl(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await Nt();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Tl(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${El(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Tl(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${Tl(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Cl(t, n)), Kl(e, n.defaultBackgrounds), r("default-bg").addEventListener("click", () => {
		n.defaultBackgrounds = !n.defaultBackgrounds, P(t), ra.value++, Kl(e, n.defaultBackgrounds), br(t, n), Dl("success", n.defaultBackgrounds ? "已加入默认背景。" : "已移除默认背景。");
	});
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				Dl("success", `已导入角色卡「${await ql(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Dl("error", `导入失败：${e.message}`);
			}
			await a(), br(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await It(i), await a(), br(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function Yl() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Xl(e, t, n) {
	Object.assign(t, Xe(n)), P(e), le(t.theme), Rn(t), ra.value++, br(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function Zl(e, t, n, r) {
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
			Xl(t, n, i.settings), Dl("success", "设置已导入。"), r();
		} catch (e) {
			Dl("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var Ql = ["data-tab"], $l = { class: "stgal-ix-bar" }, eu = { class: "stgal-set-main" }, tu = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, nu = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], ru = ["data-stgal-set-body"], iu = 640, au = /* @__PURE__ */ J({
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
		], a = L(null), o = L(null), s = L(typeof window < "u" && window.innerWidth <= iu), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="theme">${eo(a)}</div>${Al(s.chosenLayout.value)}<div data-stgal="reader">${Ml(a)}</div>`, no(u(t, "theme"), r, a), jl(t, (e) => s.setLayout(e)), Il(u(t, "reader"), r, a);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${Ks()}</div><hr><div data-stgal="choices">${Ys(a)}</div>`, qs(u(t, "playback")), Zs(u(t, "choices"), r, a);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${rc(a)}</div>`, ac(u(t, "stage"), r, a);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${Vl(a)}</div>`, Hl(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${sc(a)}</div>`, cc(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${Gl()}</div>`, l = Jl(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), Et();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${Ul(a)}</div><hr><div data-stgal="data">${Yl()}</div>`, Wl(t, r, a), Zl(t, r, a, () => {
					na.value++, d("data");
				});
			}
			t.scrollTop = 0;
		}
		function f(e) {
			$.value = {
				...$.value,
				tab: e
			};
		}
		return K(() => $.value.tab, (e) => void U(() => d(e))), Xt(() => {
			if (d($.value.tab), U(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= iu);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), tn(() => {
			l?.(), c?.disconnect();
		}), (e, t) => (Q(), q("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= B((e) => r("close"), ["self"]), t[2] ||= B(() => {}, ["stop"])]
		}, [Y("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: I(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": F($).tab
		}, [Y("header", $l, [t[3] ||= Y("b", { class: "stgal-ix-title" }, "设置", -1), Y("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), Y("div", eu, [Y("nav", tu, [(Q(!0), q(X, null, V(F(ta), ([e, t]) => (Q(), q("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": F($).tab === e,
			onClick: (t) => f(e)
		}, R(t), 9, nu))), 128))]), Y("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": F($).tab
		}, null, 8, ru)])], 10, Ql)]));
	}
}), ou = { class: "stgal-resume-label" }, su = 8e3, cu = /* @__PURE__ */ J({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = H(() => t.store.resumeOffer.value), r = L(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = H(() => t.store.indexTab.value ? null : n.value);
		return K(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), su), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), tn(a), (t, n) => (Q(), Z(Wt, { name: "stgal-resume" }, {
			default: Jt(() => [s.value ? (Q(), q("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= B(() => {}, ["stop"])
			}, [
				Y("span", ou, [
					n[3] ||= G("上次读到", -1),
					Y("b", null, "第 " + R(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (Q(), q(X, { key: 0 }, [G(" · 第 " + R(s.value.page + 1) + " 页", 1)], 64)) : W("", !0)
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
			], 512)) : W("", !0)]),
			_: 1
		}));
	}
}), lu = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, uu = /* @__PURE__ */ J({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = L(""), i = null;
		return K(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), tn(() => {
			i && clearTimeout(i);
		}), (e, t) => (Q(), Z(Wt, { name: "stgal-notice" }, {
			default: Jt(() => [r.value ? (Q(), q("div", lu, R(r.value), 1)) : W("", !0)]),
			_: 1
		}));
	}
}), du = ["data-stage"], fu = { class: "stgal-rewind-text" }, pu = { class: "stgal-rewind-actions" }, mu = ["disabled"], hu = ["disabled"], gu = /* @__PURE__ */ J({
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
		return (t, n) => (Q(), q("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [Y("p", fu, R(i.value === "confirm" ? F(ri) : i.value === "swipe" ? F(ii) : a.value), 1), Y("div", pu, [i.value === "failed" ? W("", !0) : (Q(), q("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, R(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, mu)), Y("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, R(i.value === "failed" ? "知道了" : "取消"), 9, hu)])], 8, du));
	}
}), _u = ["data-drawer"], vu = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, yu = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, bu = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, xu = ["disabled"], Su = ["disabled"], Cu = ["disabled", "title"], wu = ["disabled"], Tu = { class: "stgal-floors-tools" }, Eu = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Du = ["value"], Ou = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, ku = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], Au = { class: "stgal-floors-chapter-name" }, ju = { "aria-hidden": "true" }, Mu = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], Nu = { class: "stgal-floors-no" }, Pu = { class: "stgal-floors-copy" }, Fu = { class: "stgal-floors-who" }, Iu = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, Lu = {
	key: 1,
	class: "stgal-floors-mark"
}, Ru = { class: "stgal-floors-text" }, zu = ["aria-label"], Bu = {
	key: 2,
	class: "stgal-floors-empty"
}, Vu = ["data-stgal-recall-floor"], Hu = { class: "stgal-floors-head" }, Uu = ["aria-expanded"], Wu = { class: "stgal-floors-meta" }, Gu = { key: 0 }, Ku = { key: 1 }, qu = ["aria-expanded"], Ju = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], Yu = {
	key: 0,
	class: "stgal-recall-name"
}, Xu = { class: "stgal-recall-text" }, Zu = {
	key: 2,
	class: "stgal-floors-empty"
}, Qu = { class: "stgal-floors-nav" }, $u = ["disabled"], ed = ["disabled"], td = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, nd = 28, rd = /* @__PURE__ */ J({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = bi(Date.now()), i = L(gi());
		K(i, (e) => _i(e));
		let a = L(/* @__PURE__ */ new Set()), o = H(() => n.indexFloors.value), s = H(() => new Map(o.value.map((e) => [e.floor, e]))), c = H(() => wi(o.value, i.value, a.value, r)), l = H(() => Ti(c.value)), u = H(() => n.position.value?.floor ?? -1), d = H(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = L(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = L(""), m = H(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = H(() => {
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
		let x = H(() => Ei(l.value.offsets, l.value.total, _.value, v.value)), S = H(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), C = null;
		Xt(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, C = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), C.observe(e)), U(() => w(f.value));
		}), tn(() => {
			C?.disconnect(), y && cancelAnimationFrame(y);
		});
		function w(e) {
			let t = g.value, n = Di(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - vi.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		K(i, () => void U(() => w(f.value)));
		function T(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let E = L(t.narrow);
		K(() => t.narrow, (e) => {
			E.value = e;
		});
		function ee(e) {
			E.value = e, e && U(() => w(f.value));
		}
		let D = null;
		function O(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			D = E.value || n.clientX - r <= nd ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function k(e) {
			if (!D) return;
			let t = e.changedTouches[0], n = D;
			if (D = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !E.value ? ee(!0) : r < 0 && E.value && ee(!1));
		}
		function A(e) {
			f.value = e, p.value = "", t.narrow && (E.value = !1);
		}
		let j = L(!1);
		K(f, () => {
			j.value = !1;
		});
		let te = L("");
		function ne() {
			let e = String(te.value ?? "").trim(), t = Number(e);
			if (e === "" || !Number.isInteger(t)) return;
			let s = Ai(o.value, t);
			if (!s.ok) {
				p.value = `没有第 ${t} 楼`;
				return;
			}
			if (s.exact) {
				n.jumpTo(n.floorStart(s.floor));
				return;
			}
			let c = Oi(o.value, i.value, s.floor, r);
			c && a.value.has(c) && T(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, U(() => w(s.floor));
		}
		let re = H(() => n.farUnreadFloor.value), ie = H(() => d.value >= 0), M = H(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ae = H(() => n.position.value?.floor === f.value ? n.position.value.page : -1), oe = {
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
			n && (f.value = n.floor, U(() => w(n.floor)));
		}
		let le = L(null);
		return K(f, () => void U(() => {
			let e = le.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (Q(), q("div", {
			class: I(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && E.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? E.value ? "open" : "closed" : void 0,
			onTouchstartPassive: O,
			onTouchendPassive: k
		}, [
			Y("aside", vu, [
				Y("p", yu, R(h.value), 1),
				Y("div", bu, [
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !ie.value,
						onClick: _[0] ||= (e) => F(n).indexJump("resume")
					}, "续读", 8, xu),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => F(n).indexJump("first")
					}, "第一楼", 8, Su),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: re.value == null,
						title: re.value == null ? "没有未读的楼" : `第 ${re.value} 楼`,
						onClick: _[2] ||= (e) => F(n).indexJump("unread")
					}, "最远未读", 8, Cu),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => F(n).indexJump("latest")
					}, "最新", 8, wu)
				]),
				Y("div", Tu, [Y("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: B(ne, ["prevent"])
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
				}), Y("path", { d: "m20 20-3.5-3.5" })], -1), Yt(Y("input", {
					"onUpdate:modelValue": _[4] ||= (e) => te.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[zt, te.value]])], 32), Y("label", Eu, [_[15] ||= Y("span", { class: "stgal-sr" }, "楼层分组", -1), Yt(Y("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(Q(!0), q(X, null, V(F(pi), ([e, t]) => (Q(), q("option", {
					key: e,
					value: e
				}, R(t), 9, Du))), 128))], 512), [[Gt, i.value]])])]),
				p.value ? (Q(), q("p", Ou, R(p.value), 1)) : W("", !0),
				c.value.length ? (Q(), q("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [Y("div", {
					class: "stgal-floors-inner",
					style: z({ height: `${l.value.total}px` })
				}, [(Q(!0), q(X, null, V(S.value, (e) => (Q(), q(X, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (Q(), q("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: z({
						top: `${e.top}px`,
						height: `${F(vi).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => T(e.row.key)
				}, [
					Y("span", Au, R(e.row.name), 1),
					Y("small", null, R(e.row.count) + " 楼", 1),
					Y("i", ju, R(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, ku)) : (Q(), q("button", {
					key: 1,
					type: "button",
					class: I(["stgal-floors-row stgal-floors-floor", [`is-${F(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: z({
						top: `${e.top}px`,
						height: `${F(vi).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": F(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => A(e.row.floor)
				}, [
					Y("span", Nu, R(e.row.floor), 1),
					Y("span", Pu, [Y("span", Fu, [Y("b", null, R(F(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (Q(), q("small", Iu, "当前")) : e.row.floor === d.value ? (Q(), q("small", Lu, "书签")) : W("", !0)]), Y("span", Ru, R(F(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					F(n).floorState(e.row.floor) === "read" ? W("", !0) : (Q(), q("i", {
						key: 0,
						class: I(["stgal-floors-dot", `is-${F(n).floorState(e.row.floor)}`]),
						"aria-label": oe[F(n).floorState(e.row.floor)]
					}, null, 10, zu))
				], 14, Mu))], 64))), 128))], 4)], 544)) : (Q(), q("p", Bu, "没有可读的楼层"))
			]),
			e.narrow ? (Q(), q("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => ee(!1)
			})) : W("", !0),
			M.value ? (Q(), q("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": M.value.floor
			}, [
				Y("header", Hu, [
					e.narrow ? (Q(), q("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": E.value,
						onClick: _[7] ||= (e) => ee(!E.value)
					}, [..._[16] ||= [Y("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [Y("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), G("楼层 ", -1)]], 8, Uu)) : W("", !0),
					Y("p", Wu, [
						Y("span", null, "第 " + R(M.value.floor) + " 楼", 1),
						M.value.place ? (Q(), q("span", Gu, R(M.value.place), 1)) : W("", !0),
						M.value.day ? (Q(), q("span", Ku, R(F(Si)(M.value.day, F(r))), 1)) : W("", !0),
						Y("span", { class: I(`is-${M.value.state}`) }, R(oe[M.value.state]), 3)
					]),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => F(n).jumpTo(F(n).floorStart(M.value.floor))
					}, "阅读"),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": j.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => j.value = !j.value
					}, "重来", 8, qu)
				]),
				j.value ? (Q(), Z(gu, {
					key: 0,
					store: F(n),
					target: F(n).floorRewindTarget(M.value.floor),
					onDone: _[10] ||= (e) => j.value = !1
				}, null, 8, ["store", "target"])) : W("", !0),
				M.value.lines.length ? (Q(), q("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: le,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(Q(!0), q(X, null, V(M.value.lines, (e) => (Q(), q("li", { key: e.index }, [Y("button", {
					type: "button",
					class: I(["stgal-recall-line", {
						"is-unread": !se(M.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ae.value ? "true" : void 0,
					onClick: (t) => F(n).jumpTo(e.index)
				}, [e.label ? (Q(), q("b", Yu, R(e.label), 1)) : W("", !0), Y("span", Xu, R(e.text), 1)], 10, Ju)]))), 128))], 512)) : (Q(), q("p", Zu, "这楼没有可读的文字")),
				Y("footer", Qu, [
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: M.value.pos <= 0,
						onClick: _[11] ||= (e) => ce(-1)
					}, "← 上一楼", 8, $u),
					Y("span", null, R(M.value.pos + 1) + " / " + R(o.value.length), 1),
					Y("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: M.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => ce(1)
					}, "下一楼 →", 8, ed)
				])
			], 8, Vu)) : (Q(), q("div", td, [
				e.narrow ? (Q(), q("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => ee(!0)
				}, "楼层")) : W("", !0),
				_[17] ||= Y("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				Y("h3", null, R(m.value) + " / " + R(o.value.length) + " 楼", 1),
				_[18] ||= Y("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, _u));
	}
}), id = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, ad = { class: "stgal-saves-side" }, od = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, sd = ["disabled"], cd = ["disabled", "title"], ld = { "data-stgal-save-count": "" }, ud = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, dd = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], fd = ["src"], pd = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, md = { class: "stgal-saves-copy" }, hd = {
	key: 0,
	class: "stgal-saves-tag"
}, gd = {
	key: 1,
	class: "stgal-saves-empty"
}, _d = ["data-stgal-detail"], vd = { class: "stgal-saves-hero" }, yd = ["src"], bd = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, xd = { class: "stgal-saves-meta" }, Sd = { key: 0 }, Cd = {
	key: 1,
	class: "stgal-saves-title"
}, wd = {
	key: 2,
	class: "stgal-saves-head"
}, Td = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Ed = {
	key: 5,
	class: "stgal-saves-actions"
}, Dd = ["disabled"], Od = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, kd = /* @__PURE__ */ J({
	__name: "SaveSlotsPane",
	props: { store: {} },
	setup(e) {
		let t = e, n = H(() => {
			let e = t.store.quickSlot.value;
			return [...e ? [{
				...e,
				isQuick: !0
			}] : [], ...t.store.saveSlots.value.map((e) => ({
				...e,
				isQuick: !1
			}))];
		}), r = H(() => t.store.saveSlots.value.length), i = H(() => r.value >= 10), a = H(() => !!t.store.position.value), o = L(""), s = H(() => n.value.find((e) => e.key === o.value) ?? null);
		K(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = L(""), l = L(!1), u = L(""), d = L(null);
		K(o, () => {
			c.value = "", l.value = !1;
		});
		function f(e) {
			return e.name ? e.name : e.isQuick ? "快速存档" : da(e);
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
			t.store.quickSave() && (o.value = zr);
		}
		function _() {
			let e = t.store.saveToSlot();
			e && (o.value = e.key);
		}
		function v(e) {
			t.store.loadSlot(e);
		}
		async function y(e) {
			c.value = "", u.value = e.name || f(e), l.value = !0, await U(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === da(e) ? "" : u.value), !1);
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
		return (t, p) => (Q(), q("div", id, [Y("aside", ad, [Y("div", od, [Y("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, sd), Y("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= G(" 存到新档位", -1), Y("small", ld, R(r.value) + "/" + R(F(10)), 1)], 8, cd)]), n.value.length ? (Q(), q("ol", ud, [(Q(!0), q(X, null, V(n.value, (t) => (Q(), q("li", { key: t.key }, [Y("button", {
			type: "button",
			class: "stgal-saves-item",
			"data-stgal-slot": t.key,
			"aria-current": t.key === o.value ? "true" : void 0,
			onClick: (e) => h(t.key)
		}, [e.store.thumbUrl(t.thumb) ? (Q(), q("img", {
			key: 0,
			class: "stgal-saves-thumb",
			src: e.store.thumbUrl(t.thumb),
			alt: "",
			decoding: "async",
			loading: "lazy"
		}, null, 8, fd)) : (Q(), q("span", pd)), Y("span", md, [Y("strong", null, [t.isQuick ? (Q(), q("i", hd, "快速")) : W("", !0), G(R(f(t)), 1)]), Y("small", null, R(F(da)(t)) + " · " + R(m(t.at)), 1)])], 8, dd)]))), 128))])) : (Q(), q("p", gd, "还没有存档"))]), s.value ? (Q(), q("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			Y("div", vd, [e.store.thumbUrl(s.value.thumb) ? (Q(), q("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, yd)) : (Q(), q("span", bd))]),
			Y("p", xd, [
				Y("span", null, R(F(da)(s.value)), 1),
				s.value.place ? (Q(), q("span", Sd, R(s.value.place), 1)) : W("", !0),
				Y("span", null, R(m(s.value.at)), 1)
			]),
			l.value ? Yt((Q(), q("input", {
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
			}, null, 544)), [[zt, u.value]]) : (Q(), q("h3", Cd, R(f(s.value)), 1)),
			s.value.head ? (Q(), q("p", wd, R(s.value.head), 1)) : W("", !0),
			c.value === "rewind" ? (Q(), Z(gu, {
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
			}, null, 8, ["store", "target"])) : c.value ? (Q(), q("div", Td, [
				Y("span", null, R(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				Y("button", {
					type: "button",
					class: I(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => S(s.value)
				}, R(c.value === "delete" ? "删除" : "覆盖"), 3),
				Y("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (Q(), q("div", Ed, [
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
				}, "覆盖", 8, Dd),
				Y("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, _d)) : (Q(), q("div", Od, [p[12] ||= Y("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), Y("p", null, R(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), Ad = ["data-tab"], jd = { class: "stgal-ix-bar" }, Md = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, Nd = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Pd = 640, Fd = /* @__PURE__ */ J({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = L(null), n = L(typeof window < "u" && window.innerWidth <= Pd), r = null;
		Xt(() => {
			if (U(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Pd);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), tn(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (Q(), q("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= B((t) => e.store.closeIndex(), ["self"]), a[2] ||= B(() => {}, ["stop"])]
		}, [Y("section", {
			ref_key: "el",
			ref: t,
			class: I(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [Y("header", jd, [
			a[3] ||= Y("b", { class: "stgal-ix-title" }, "目录", -1),
			Y("div", Md, [(Q(), q(X, null, V(i, ([t, n]) => Y("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, R(n), 9, Nd)), 64))]),
			Y("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (Q(), Z(rd, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (Q(), Z(kd, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, Ad));
	}
}), Id = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], Ld = {
	key: 0,
	class: "stgal-title-main"
}, Rd = {
	key: 1,
	class: "stgal-title-sub"
}, zd = /* @__PURE__ */ J({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, r = H(() => t.title.card.value), i = H(() => n(ht.value).tone);
		return (t, n) => r.value ? (Q(), q("div", {
			key: r.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": r.value.ancient ? void 0 : i.value,
			"data-stgal-ancient": r.value.ancient || void 0,
			"data-igs-seal": r.value.seal,
			style: z({ "--stgal-title-ms": `${r.value.ms}ms` }),
			onClick: n[0] ||= B((t) => e.title.dismiss(), ["stop"])
		}, [r.value.main ? (Q(), q("div", Ld, R(r.value.main), 1)) : W("", !0), r.value.sub ? (Q(), q("div", Rd, R(r.value.sub), 1)) : W("", !0)], 12, Id)) : W("", !0);
	}
}), Bd = [
	"data-stgal-choice-source",
	"data-igs-pos",
	"data-igs-width",
	"data-igs-panel"
], Vd = [
	"data-stgal-choice",
	"data-stgal-choice-dice",
	"onClick"
], Hd = {
	key: 0,
	class: "igs-option-row",
	"data-stgal-choice-quick": ""
}, Ud = ["data-stgal-choice", "onClick"], Wd = ["data-stgal-choice"], Gd = {
	key: 1,
	class: "igs-option-panel igs-option-items",
	"data-stgal-item-pick": ""
}, Kd = { class: "igs-option-grid" }, qd = ["data-stgal-item", "onClick"], Jd = ["src"], Yd = { class: "igs-option-item-name" }, Xd = {
	key: 1,
	class: "igs-option-item-desc"
}, Zd = { class: "igs-option-row" }, Qd = {
	key: 2,
	class: "igs-option-panel igs-option-actions",
	"data-stgal-item-actions": ""
}, $d = { class: "igs-option-panel-title" }, ef = {
	key: 0,
	class: "igs-option-panel-desc"
}, tf = { class: "igs-option-row" }, nf = ["data-stgal-give", "onClick"], rf = /* @__PURE__ */ J({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = H(() => t.store.choices.value), r = H(() => t.store.itemPanel.value), i = H(() => (ia.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), a = H(() => (ia.value, t.settings.choices.position)), o = H(() => (ia.value, t.settings.choices.widthFollowsText ? "text" : "dialog")), s = H(() => n.value?.options.length ?? 0), c = H(() => s.value + (n.value?.quick.length ?? 0)), l = H(() => r.value?.item ? n.value?.items.find((e) => e.name === r.value.item) ?? null : null), u = (e) => (Dn.value, On.value?.url(e) ?? null), d = L(null);
		K(() => t.store.choiceFocus.value, async (e) => {
			if (e < 0) return;
			await U();
			let t = d.value?.querySelector(`[data-stgal-choice="${e}"]`);
			t?.focus({ preventScroll: !1 }), t?.scrollIntoView({ block: "nearest" });
		});
		let f = (e) => e < 9 ? {
			"aria-keyshortcuts": String(e + 1),
			title: `按 ${e + 1} 选择`
		} : {};
		return (t, p) => n.value ? (Q(), q("div", {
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
			style: z(i.value),
			onClick: p[6] ||= B(() => {}, ["stop"])
		}, [r.value ? l.value ? (Q(), q("div", Qd, [
			Y("div", $d, "【" + R(l.value.name) + "】", 1),
			l.value.note ? (Q(), q("div", ef, R(l.value.note), 1)) : W("", !0),
			Y("div", tf, [
				Y("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "use",
					onClick: p[2] ||= (t) => e.store.itemAction("use")
				}, "使用"),
				(Q(!0), q(X, null, V(e.store.giveTo.value, (t) => (Q(), q("button", {
					key: t,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					"data-stgal-give": t,
					onClick: (n) => e.store.itemAction("give", t)
				}, "交给" + R(t), 9, nf))), 128)),
				e.store.giveTo.value.length ? W("", !0) : (Q(), q("button", {
					key: 0,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					title: "只填入输入框，补上要交给的人再发送",
					onClick: p[3] ||= (t) => e.store.itemAction("give")
				}, "交给…")),
				Y("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "inspect",
					onClick: p[4] ||= (t) => e.store.itemAction("inspect")
				}, "查看"),
				Y("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-back": "",
					onClick: p[5] ||= (t) => e.store.openItem(null)
				}, "返回")
			])
		])) : (Q(), q("div", Gd, [Y("div", Kd, [(Q(!0), q(X, null, V(n.value.items, (t) => (Q(), q("button", {
			key: t.name,
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-item",
			"data-stgal-item": t.name,
			onClick: (n) => e.store.openItem(t.name)
		}, [
			u(t.name) ? (Q(), q("img", {
				key: 0,
				class: "igs-option-item-img",
				src: u(t.name),
				alt: "",
				draggable: "false"
			}, null, 8, Jd)) : W("", !0),
			Y("span", Yd, [G(R(t.name), 1), t.held > 1 ? (Q(), q(X, { key: 0 }, [G(" ×" + R(t.held), 1)], 64)) : W("", !0)]),
			t.note ? (Q(), q("span", Xd, R(t.note), 1)) : W("", !0)
		], 8, qd))), 128))]), Y("div", Zd, [Y("button", {
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-mini",
			"data-stgal-item-back": "",
			onClick: p[1] ||= (t) => e.store.openItem(null)
		}, "返回")])])) : (Q(), q(X, { key: 0 }, [
			(Q(!0), q(X, null, V(n.value.options, (t, r) => (Q(), q("button", nn({
				key: `o:${n.value.floor}:${r}:${t}`,
				type: "button",
				class: ["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }],
				"data-stgal-choice": r,
				"data-stgal-choice-dice": n.value.dice[r] || void 0
			}, { ref_for: !0 }, f(r), { onClick: (t) => e.store.choose(r) }), R(t), 17, Vd))), 128)),
			n.value.quick.length ? (Q(), q("div", Hd, [(Q(!0), q(X, null, V(n.value.quick, (t, n) => (Q(), q("button", nn({
				key: `q:${n}:${t}`,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-option-mini",
				"data-stgal-choice": s.value + n
			}, { ref_for: !0 }, f(s.value + n), { onClick: (t) => e.store.choose(s.value + n) }), R(t), 17, Ud))), 128))])) : W("", !0),
			n.value.items.length ? (Q(), q("button", nn({
				key: 1,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-item-entry-bubble",
				"data-stgal-choice": c.value,
				"data-stgal-choice-items": ""
			}, f(c.value), { onClick: p[0] ||= (t) => e.store.choose(c.value) }), "使用物品", 16, Wd)) : W("", !0)
		], 64))], 12, Bd)) : W("", !0);
	}
});
// src/ui/title-card.ts
function af(e) {
	let { store: t, settings: r } = e, i = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, a = L(null), o = 0, s = null;
	function c() {
		return s != null && i.clear(s), s = null, a.value ? (a.value = null, !0) : !1;
	}
	function l(e, t) {
		c();
		let l = Ze(r.scene.transition.speed, n(ht.value).titleCard?.minMs);
		a.value = {
			...e,
			id: ++o,
			ms: l,
			ancient: t,
			seal: Array.from(e.main)[0] ?? ""
		}, s = i.set(() => {
			s = null, a.value = null;
		}, l);
	}
	let u = K(() => t.arrival.value, (n) => {
		c(), ra.value;
		let i = r.scene.titleCard;
		if (!n?.fresh || !i.enabled || e.layout.value === "log" || e.still()) return;
		let a = t.steps.value, o = t.worldview.value === "ancient", s = it(dt(a, n.from), dt(a, n.index), {
			onLocation: i.onLocation,
			onTime: i.onTime,
			ancient: o
		});
		s && l(s, o);
	}), d = K(() => e.skipping(), (e) => {
		e && c();
	}), f = K(() => e.layout.value, (e) => {
		e === "log" && c();
	});
	function p() {
		u(), d(), f(), c();
	}
	return {
		card: a,
		dismiss: c,
		dispose: p,
		isOpen: () => a.value !== null
	};
}
// src/ui/window/floating.ts
function of() {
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
var sf = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, cf = "button, select, input, textarea, label, a, [role=\"button\"]";
function lf(e) {
	let t = L(null), n = L("");
	function r() {
		let n = e.value;
		t.value = mt(n) ? a(n, of(), ce(n), sf()) : null;
	}
	K(e, r, { immediate: !0 });
	function i() {
		t.value &&= _t(t.value, of());
	}
	let o = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", i), globalThis.addEventListener?.("orientationchange", i), o?.addEventListener("resize", i), o?.addEventListener("scroll", i);
	let s = null;
	function l(r, i, a) {
		let o = t.value, c = e.value;
		if (!o || !mt(c) || r.button !== 0) return;
		let l = r.clientX, u = r.clientY, d = a === "resize";
		d && (r.preventDefault(), n.value = a);
		let f = (e) => {
			let r = e.clientX - l, s = e.clientY - u;
			!d && Math.hypot(r, s) < 6 || (d = !0, n.value = a, e.preventDefault(), t.value = i(o, r, s, of()));
		}, p = () => {
			s?.(), d && t.value && k(c, t.value), n.value = "";
		};
		s?.(), document.addEventListener("pointermove", f), document.addEventListener("pointerup", p), document.addEventListener("pointercancel", p), s = () => {
			document.removeEventListener("pointermove", f), document.removeEventListener("pointerup", p), document.removeEventListener("pointercancel", p), s = null;
		};
	}
	function u(e) {
		e.target?.closest?.(cf) || l(e, d, "move");
	}
	function f(e, t) {
		t.stopPropagation(), l(t, (t, n, r, i) => c(t, e, n, r, i), "resize");
	}
	let p = H(() => {
		let e = t.value;
		return e ? {
			left: `${e.left}px`,
			top: `${e.top}px`,
			width: `${e.width}px`,
			height: `${e.height}px`
		} : void 0;
	});
	return tn(() => {
		s?.(), globalThis.removeEventListener?.("resize", i), globalThis.removeEventListener?.("orientationchange", i), o?.removeEventListener("resize", i), o?.removeEventListener("scroll", i);
	}), {
		rect: t,
		style: p,
		dragging: n,
		onBarPointerDown: u,
		onCornerPointerDown: f
	};
}
// src/ui/window/placement.ts
var uf = "data-stgal-embed", df = (e, t) => e.getAttribute(t) === "true";
function ff(e) {
	let t = [...e.querySelectorAll(":scope > .mes")], n = t[ae(t.map((e) => ({
		isUser: df(e, "is_user"),
		isSystem: df(e, "is_system")
	})))], r = n?.querySelector(".mes_block > .mes_text");
	return n && r ? {
		mes: n,
		block: r.parentElement,
		text: r
	} : null;
}
function pf(e) {
	let t = globalThis.visualViewport?.height || globalThis.innerHeight || 0, n = e ? e.getBoundingClientRect().top : t;
	return Math.max(0, Math.round(n > 0 ? Math.min(n, t) : t));
}
function mf(e, t) {
	let n = L(!1);
	K(e, (e, n, a) => {
		let o = t();
		o && (e === "dock" && a(r(o)), e === "embedded" && a(i(o)));
	}, { immediate: !0 });
	function r(e) {
		let t = document.getElementById("form_sheld"), n = () => e.style.setProperty("--stgal-dock-h", `${pf(t)}px`);
		n();
		let r = globalThis.visualViewport, i = typeof ResizeObserver == "function" && t ? new ResizeObserver(n) : null;
		return t && i?.observe(t), globalThis.addEventListener("resize", n), r?.addEventListener("resize", n), r?.addEventListener("scroll", n), () => {
			i?.disconnect(), globalThis.removeEventListener("resize", n), r?.removeEventListener("resize", n), r?.removeEventListener("scroll", n), e.style.removeProperty("--stgal-dock-h");
		};
	}
	function i(e) {
		let t = document.getElementById("chat"), r = null, i = () => {
			r?.removeAttribute(uf), r = null;
		}, a = () => {
			let a = t ? ff(t) : null;
			if (!a) i(), e.parentElement !== document.body && document.body.appendChild(e), n.value = !1;
			else {
				if (r !== a.mes && (i(), r = a.mes, r.setAttribute(uf, "")), e.nextElementSibling !== a.text || e.parentElement !== a.block) {
					let n = e.contains(document.activeElement);
					a.block.insertBefore(e, a.text), n && e.querySelector(".stgal-overlay")?.focus({ preventScroll: !0 }), requestAnimationFrame(() => hf(t, e));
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
function hf(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
	r.bottom > n.bottom ? e.scrollTop += Math.min(r.bottom - n.bottom, r.top - n.top) : r.top < n.top && (e.scrollTop -= n.top - r.top);
}
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var gf = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], _f = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-worldview",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], vf = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, yf = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, bf = { id: "igs-bar-btns" }, xf = { id: "igs-bar-pinned" }, Sf = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], Cf = ["innerHTML"], wf = { class: "stgal-stage-body" }, Tf = {
	key: 4,
	class: "stgal-empty"
}, Ef = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, Df = ["data-igs-dialog-skin"], Of = ["data-stgal-corner", "onPointerdown"], kf = /* @__PURE__ */ J({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = ha(r.host, r.settings), o = $t(() => import("./modules/HudBar.js")), s = r.settings.modules.hud === !0, c = H(() => a.cast.value);
		K([
			a.steps,
			a.cursor,
			En
		], () => En.value?.update(a.steps.value, a.cursor.value), { immediate: !0 });
		let l = H(() => n(ht.value)), u = L(null);
		K([u, () => l.value.id], ([e], t, n) => {
			e && n(D(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let d = H(() => l.value.dread === void 0 ? void 0 : String(l.value.dread));
		K(() => a.worldview.value, (e) => f(e), { immediate: !0 });
		let p = H(() => (aa.value, r.settings.reader.window)), m = H(() => mt(p.value)), h = lf(p), g = () => document.getElementById("stgal-root"), _ = mf(p, g), b = H(() => p.value === "embedded" && !_.embedded.value ? "overlay" : p.value), x = Ht(g), S = H(() => {
			aa.value;
			let e = r.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		K(u, (e, t, n) => {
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
		let C = L(y());
		K(C, (e) => wt(e));
		let w = L(!1), T = H(() => a.layout.value === "adv"), E = H(() => !w.value && !!a.choices.value);
		K(() => a.layout.value, () => {
			w.value = !1;
		});
		let ee = () => !!document.querySelector(".stgal-gallery-overlay"), k = Fa({
			hold: {
				active: () => A.isOpen(),
				release: () => A.dismiss()
			},
			host: r.host,
			store: a,
			dialogHidden: w,
			overlayOpen: () => a.indexTab.value !== "" || $.value.open || ee(),
			pageActive: () => document.visibilityState !== "hidden"
		}), A = af({
			store: a,
			settings: r.settings,
			still: () => !!k.skip.value || ts(),
			skipping: () => !!k.skip.value,
			layout: a.layout
		}), j = {
			host: r.host,
			settings: r.settings,
			store: a,
			dialogHidden: w,
			hasDialog: T,
			playback: k,
			fullscreen: x
		}, te = H(() => k.skip.value ? k.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : k.auto.value ? k.pause.value ? `自动播放 · ${Na[k.pause.value]}` : "自动播放" : ""), re = H(() => (na.value, M({
			settings: r.settings.toolbar,
			available: (e) => Xa(e, j),
			dialogShown: T.value && !w.value && la(a.current.value?.event)
		})));
		Zt(Za, {
			ctx: j,
			placement: re,
			align: H(() => (na.value, r.settings.toolbar.dialogBarAlign))
		});
		let ie = H(() => (na.value, r.settings.toolbar.plate)), ae = H(() => {
			na.value;
			let e = O(r.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function oe() {
			sa() ? i("close") : ue.value?.focus({ preventScroll: !0 });
		}
		let se = L(null);
		function ce() {
			let e = u.value, t = se.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = ne(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		K([u, () => l.value.id], () => void U(ce), { flush: "post" });
		let le = H(() => {
			switch (a.layout.value) {
				case "nvl": return js;
				case "log": return Ws;
				default: return Cs;
			}
		}), ue = L(null), de = a.chosenLayout.value === "log" ? "adv" : a.chosenLayout.value;
		function fe(e) {
			switch (e) {
				case "close": return i("close"), !0;
				case "next": return w.value ? w.value = !1 : k.advance(), !0;
				case "force-skip": return k.toggleSkip("all"), !0;
				case "log": return !a.autoLog.value && (a.chosenLayout.value === "log" ? a.setLayout(de) : (de = a.chosenLayout.value, a.setLayout("log")), !0);
				case "turn-first": return a.indexJump("first");
				case "turn-latest": return a.jumpToEnd(), !0;
			}
			let t = Ya.get(e);
			return !t?.run || !Xa(e, j) || t.disabled?.(j) ? !1 : (t.run(j), !0);
		}
		function pe(e) {
			if (ee()) return;
			let t = Ua(e, ue.value);
			if (t) {
				if ($.value.open) t === "close" && (e.preventDefault(), oe());
				else if (a.indexTab.value) t === "close" && (e.preventDefault(), a.closeIndex());
				else if (La.has(t)) {
					if (!E.value) return;
					e.preventDefault(), t === "choice" ? a.choose(v(e.code)) : a.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && x.active.value ? (e.preventDefault(), x.exit()) : t === "close" && E.value && a.collapseChoices() ? (e.preventDefault(), ue.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), fe(t));
			}
		}
		let me = null, he = null;
		function ge() {
			document.visibilityState === "hidden" && a.flushProgress();
		}
		return Xt(() => {
			a.refresh(), me = Tn(r.host, () => void a.refresh()), he = Ji(() => void a.refresh()), document.addEventListener("keydown", pe), document.addEventListener("visibilitychange", ge), ue.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", a.flushProgress);
		}), tn(() => {
			x.exit(), $.value.open && sa(), k.dispose(), A.dispose(), a.flushProgress(), En.value?.stop(), me?.(), he?.(), document.removeEventListener("keydown", pe), document.removeEventListener("visibilitychange", ge), window.removeEventListener("pagehide", a.flushProgress);
		}), (t, n) => (Q(), q("div", {
			ref_key: "overlayEl",
			ref: ue,
			class: "stgal-overlay",
			"data-stgal-window": b.value,
			"data-stgal-fullscreen": F(x).active.value || void 0,
			"data-stgal-dragging": F(h).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [Y("div", {
			ref_key: "stageEl",
			ref: u,
			class: I(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !C.value,
				"igs-dialog-hidden": w.value
			}]),
			"data-igs-dialog-skin": l.value.id,
			"data-igs-dread": d.value,
			"data-stgal-worldview": F(a).worldview.value,
			"data-igs-bar-plate": ie.value,
			style: z([
				ae.value,
				S.value,
				F(x).active.value ? void 0 : F(h).style.value
			]),
			"data-stgal-auto": F(k).auto.value ? "1" : void 0,
			"data-stgal-skip": F(k).skip.value || void 0,
			"data-stgal-pause": F(k).pause.value || void 0
		}, [
			Y("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[2] ||= (e) => F(x).active.value || F(h).onBarPointerDown(e)
			}, [
				n[4] ||= Y("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				te.value ? (Q(), q("span", vf, R(te.value), 1)) : W("", !0),
				Y("div", yf, [
					Yt(Y("div", bf, [(Q(!0), q(X, null, V(re.value.top, (e) => (Q(), Z(uo, {
						id: e.id,
						key: e.id,
						ctx: j,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Vt, !C.value]]),
					Y("div", xf, [(Q(!0), q(X, null, V(re.value.pinned, (e) => (Q(), Z(uo, {
						id: e.id,
						key: e.id,
						ctx: j,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))]),
					Y("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "toggle-bar",
						title: C.value ? "展开工具栏" : "收起工具栏",
						"aria-label": C.value ? "展开工具栏" : "收起工具栏",
						"aria-expanded": !C.value,
						onClick: n[0] ||= (e) => C.value = !C.value,
						innerHTML: F(Wa).toggleBar
					}, null, 8, Sf),
					Y("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[1] ||= (e) => i("close"),
						innerHTML: F(Wa).close
					}, null, 8, Cf)
				])
			], 32),
			Y("main", wf, [
				n[6] ||= Y("div", {
					class: "igs-click-layer",
					"aria-hidden": "true"
				}, null, -1),
				s ? (Q(), Z(F(o), {
					key: 0,
					scene: F(a).scene.value,
					cast: c.value,
					suppressed: E.value
				}, null, 8, [
					"scene",
					"cast",
					"suppressed"
				])) : W("", !0),
				(Q(), Z(qt(le.value), { store: F(a) }, null, 8, ["store"])),
				E.value ? (Q(), Z(rf, {
					key: 1,
					store: F(a),
					settings: e.settings,
					"data-stgal-choice-layout": F(a).layout.value
				}, null, 8, [
					"store",
					"settings",
					"data-stgal-choice-layout"
				])) : W("", !0),
				Qt(zd, { title: F(A) }, null, 8, ["title"]),
				Qt(cu, { store: F(a) }, null, 8, ["store"]),
				Qt(uu, { store: F(a) }, null, 8, ["store"]),
				F(a).indexTab.value ? (Q(), Z(Fd, {
					key: 2,
					store: F(a)
				}, null, 8, ["store"])) : W("", !0),
				F($).open ? (Q(), Z(au, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: F(a),
					onClose: oe
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : W("", !0),
				F(a).steps.value.length ? W("", !0) : (Q(), q("div", Tf, "当前聊天没有可演出的内容。")),
				Y("div", Ef, [Y("div", {
					ref_key: "probeEl",
					ref: se,
					class: "igs-dialog",
					"data-igs-dialog-skin": l.value.id
				}, [...n[5] ||= [Y("div", { class: "igs-text" }, "　", -1)]], 8, Df)])
			]),
			m.value && !F(x).active.value ? (Q(!0), q(X, { key: 0 }, V(F(bt), (e) => (Q(), q("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => F(h).onCornerPointerDown(e, t),
				onClick: n[3] ||= B(() => {}, ["stop"])
			}, null, 40, Of))), 128)) : W("", !0)
		], 14, _f)], 8, gf));
	}
}), Af = "stgal-root", jf = null, Mf = null;
function Nf() {
	return !!document.getElementById(Af);
}
function Pf(e, t) {
	if (document.getElementById(Af)) return;
	let n = document.createElement("div");
	n.id = Af, document.body.appendChild(n), jf = Rt(kf, {
		host: e,
		settings: t,
		onClose: () => Ff()
	}), jf.mount(n), Mf = yl(n);
}
function Ff() {
	Mf?.(), Mf = null, jf &&= (jf.unmount(), null), document.getElementById(Af)?.remove();
}
// src/host/power.ts
var If = /* @__PURE__ */ new Set();
function Lf(e) {
	return If.add(e), () => If.delete(e);
}
async function Rf(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, P(e), n || Ff();
		for (let e of If) e(n);
		await br(e, t), await Tt({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var zf = "stgal-qr", Bf = "ST-Gal", Vf = null, Hf = null;
function Uf() {
	Hf?.remove(), Hf = null;
}
function Wf(e, t) {
	Uf();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", Uf);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), Uf(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), Hf = n;
}
function Gf() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function Kf(e, t, n) {
	let r = document.createElement("div");
	r.id = zf, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${Bf}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void Rf(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void Rf(e, t, !0)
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
		t.enabled ? n.openReader() : Wf(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), Wf(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Wf(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function qf(e, t, n) {
	let r = document.getElementById(zf);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Gf();
	i && (r && r.parentElement === i || (r?.remove(), i.append(Kf(e, t, n))));
}
function Jf(e, t, n) {
	if (Vf) return;
	let r = () => qf(e, t, n);
	Vf = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && Vf.observe(i, {
		childList: !0,
		subtree: !0
	}), Vf.observe(document.body, { childList: !0 }), Lf(() => document.getElementById(zf)?.stgalSync?.()), r();
}
function Yf(e, t, n) {
	qf(e, t, n);
}
// src/ui/settings-panel.ts
var Xf = "stgal-settings-panel", Zf = [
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
function Qf(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function $f(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Xf)) return;
	let i = document.createElement("div");
	i.id = Xf, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${Qf("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${Qf("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${Qf("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${Qf("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${Zf.map(([e, n]) => Qf(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		Rf(e, t, n.target.checked);
	}), Lf((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, P(e), Yf(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Rn(t), P(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, P(e), br(e, t);
	});
	for (let [n, , r] of Zf) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, P(e), r === "sync" ? Tt({
			host: e,
			settings: t
		}) : r === "shop" && wn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of Zf) a(`mod-${e}`).checked = t.modules[e] === !0;
		Yf(e, t, n), Tt({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var ep = !1;
async function tp(e, t) {
	if (ep) return 0;
	ep = !0;
	let n = 0;
	try {
		let r = (await rn(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = et(r.map((e) => sn(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!bn(e, o)) try {
				await pn(e, t, o, Or(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		ep = !1;
	}
	return n;
}
function np(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && tp(e, t);
	});
}
// src/main.ts
async function rp() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Pn();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = st(e);
	T(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), le(t.theme), un(e, t);
	let n = {
		openReader: () => {
			t.enabled && Pf(e, t);
		},
		closeReader: () => Ff(),
		openSettings: () => {
			let n = Nf();
			n || Pf(e, t), oa({ closeReader: !n });
		}
	};
	Ln(e, t, n), Jf(e, t, n), $f(e, t, n), xr(e, t), np(e, t), Fn(), await Tt({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function ip() {
	rp();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, ip) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", ip, { once: !0 }) : ip();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
