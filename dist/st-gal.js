import { $ as e, A as t, An as n, At as r, B as i, C as a, Cn as o, Ct as s, D as c, Dn as l, Dt as u, E as d, En as f, Et as p, F as m, Ft as h, G as g, H as _, I as v, It as y, J as b, K as x, L as ee, Lt as S, M as C, Mn as te, Mt as w, N as T, Nt as E, O as D, On as ne, Ot as O, P as re, Pt as ie, Q as ae, R as oe, Rt as se, S as k, Sn as ce, St as le, T as ue, Tn as de, Tt as fe, U as pe, V as me, W as he, X as ge, Y as _e, Z as ve, _ as ye, _n as be, _t as xe, a as Se, at as Ce, b as we, bn as Te, bt as Ee, c as De, ct as Oe, d as ke, dt as Ae, et as je, f as Me, fn as Ne, ft as Pe, g as Fe, gn as Ie, gt as Le, h as Re, hn as ze, ht as Be, i as Ve, it as He, j as Ue, jn as We, jt as Ge, k as Ke, kn as qe, kt as Je, l as A, lt as Ye, m as Xe, mn as Ze, mt as Qe, n as $e, nt as et, o as tt, ot as nt, p as rt, pn as it, pt as at, q as ot, r as j, rt as st, s as ct, st as lt, t as ut, tt as dt, u as ft, ut as pt, v as mt, vn as ht, vt as gt, w as _t, wn as vt, wt as yt, x as bt, xn as xt, xt as St, y as Ct, yn as wt, yt as Tt, z as Et } from "./modules/settings.js";
import { i as Dt, r as Ot, t as kt } from "./modules/registry.js";
import { T as M, et as N, m as P, p as At, rt as F, tt as I, v as jt } from "./modules/reactivity.esm-bundler.js";
import { o as Mt } from "./modules/nai.js";
import { _ as Nt, c as Pt, d as Ft, h as It, o as Lt, r as Rt, t as zt } from "./modules/store.js";
import { a as Bt, c as L, d as R, i as Vt, l as Ht, n as Ut, o as Wt, r as Gt, s as Kt, t as qt } from "./modules/fullscreen.js";
import { D as Jt, E as z, M as Yt, N as B, S as Xt, T as Zt, a as V, b as H, c as U, d as W, f as Qt, j as G, l as K, m as q, o as J, p as $t, r as Y, s as X, v as en, w as Z, x as tn, y as nn } from "./modules/runtime-core.esm-bundler.js";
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
	kt("hello", () => import("./modules/hello.js")), kt("state", () => import("./modules/state.js")), kt("gallery", () => import("./modules/gallery.js")), kt("items", () => import("./modules/items.js")), kt("bgm", () => import("./modules/bgm.js")), kt("profile", () => import("./modules/profile.js")), kt("stats", () => import("./modules/stats.js")), kt("live2d", () => import("./modules/live2d.js")), kt("challenge", () => import("./modules/challenge.js")), kt("mahjong", () => import("./modules/mahjong.js"));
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
		moodGroups: Te(n.moodGroups),
		timeGroups: Te(n.timeGroups),
		weatherGroups: Te(n.weatherGroups),
		spriteLayouts: Vn(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function qn(e) {
	return Kn(Mt(e));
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
	let a = xt(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of wt(a)) if (e[t]) return {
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
	let i = xt(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
var $n = (e) => {
	let t = lt(e);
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
	let t = P([]), r = P(0), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
	function o() {
		let e = [], n = [], r = [];
		for (let i of t.value) e = ht(e, i.moodGroups), n = ht(n, i.timeGroups), r = ht(r, i.weatherGroups);
		return {
			moodGroups: e,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function s(e) {
		let n = [];
		for (let t of e) {
			let e = await Pt(t);
			e && n.push(e);
		}
		t.value = n;
	}
	function c(e, t) {
		r.value;
		let n = Jn(t);
		if (!n) return {
			url: t,
			pending: !1
		};
		let o = `${e.characterName}\u0000${n}`, s = i.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (a.has(o) || (a.add(o), Lt(e.characterName, n).then((e) => {
			e && i.set(o, URL.createObjectURL(e)), a.delete(o), r.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function l(e) {
		for (let n of t.value) {
			let t = Yn(n.library, e);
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
		return xt(e, ht(be, o().moodGroups)) ?? e;
	}
	function f(e, n, r = "") {
		let i = o();
		for (let a of t.value) {
			let t = Zn(a.library, i, e, n, r);
			if (t.ref) return c(a, t.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function p() {
		let r = t.value.map((e) => ({
			pack: e,
			library: e.library
		})), i = e.defaults?.() ?? null;
		return i && r.push({
			pack: null,
			library: ar(or(t.value.map((e) => e.library)), i, n())
		}), r;
	}
	function m(e) {
		if (!e.location && !e.time) return {
			url: null,
			pending: !1,
			timed: !1
		};
		let t = o();
		for (let { pack: n, library: r } of p()) {
			let i = nr(r, t, e);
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
	function h(e) {
		if (!e.location && !e.time) return "";
		let t = o();
		for (let { pack: n, library: r } of p()) {
			let i = nr(r, t, e);
			if (!i.ref) continue;
			let a = Jn(i.ref);
			return a && n ? `pack:${n.characterName}:${a}` : /^(https?:|\/|user\/)/.test(i.ref) ? i.ref : "";
		}
		return "";
	}
	function g(e) {
		if (!e.startsWith("pack:")) return {
			url: e || null,
			pending: !1
		};
		let n = e.slice(5), r = n.lastIndexOf(":"), i = t.value.find((e) => e.characterName === n.slice(0, r));
		return r <= 0 || !i ? {
			url: null,
			pending: !1
		} : c(i, Bn + n.slice(r + 1));
	}
	function _() {
		return t.value.map((e) => e.worldview ?? "").filter(Boolean);
	}
	function v() {
		for (let e of i.values()) URL.revokeObjectURL(e);
		i.clear();
	}
	return {
		packs: t,
		version: r,
		load: s,
		canonicalName: l,
		aliasesOf: u,
		moodGroup: d,
		sprite: f,
		background: m,
		backgroundRef: h,
		imageUrl: g,
		worldviews: _,
		dispose: v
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
function vr(e, t = D, n = []) {
	let r = _r(e, n);
	return [
		hr,
		T(t),
		r
	].filter(Boolean).join("\n");
}
function yr(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = C({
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
		let e = await Pt(t);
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
		scene: mt(e, t),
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
		if (!Xe(n)) continue;
		let e = t.get(n.floor);
		e ? e.push(n.index) : t.set(n.floor, [n.index]);
	}
	return t;
}
function Nr(e, t, n, r = -1, i = Mr(e)) {
	let a = e[t];
	if (!a || !Xe(a)) return null;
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
		return oe(e.exportTableAsJson());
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
], Q = P({
	open: !1,
	tab: "look",
	closeReader: !1
}), na = P(0), ra = P(0), ia = P(0), aa = P(0);
function oa(e = {}) {
	let t = Q.value;
	Q.value = {
		open: !0,
		tab: e.tab ?? t.tab,
		closeReader: t.open ? t.closeReader : e.closeReader === !0
	};
}
function sa() {
	let { closeReader: e } = Q.value;
	return Q.value = {
		...Q.value,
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
	let r = jt([]), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = (e) => a.get(e), c = P(-1), l = P(t.layout), u = P({
		width: 0,
		height: 0
	}), d = V(() => (aa.value, tt(t.reader.autoLog, u.value.width))), f = V(() => d.value ? "log" : l.value), p = () => (aa.value, t.reader.perTap), m = P(!0), h = ur({ defaults: () => {
		ra.value;
		let e = g.value;
		return t.defaultBackgrounds ? e : null;
	} }), g = V(() => (ra.value, h.packs.value, C({
		card: lr(e),
		packs: h.worldviews(),
		manual: t.worldview
	}).id)), _ = jt(/* @__PURE__ */ new Map()), y = P(0), b = P(0), x = P(null), S = P(0), te = !1, w = null, T = V(() => c.value >= 0 ? r.value[c.value] ?? null : null), E = V(() => Mr(r.value)), D = V(() => Nr(r.value, c.value, s, -1, E.value)), ne = V(() => new Set(r.value.filter((e) => e.isUser).map((e) => e.floor))), O = (e) => {
		let t = D.value;
		return t ? Fr(E.value, t.floor, e, (e) => ne.value.has(e)) : -1;
	}, re = V(() => (D.value?.page ?? 0) <= 0), ie = V(() => !D.value || D.value.page >= D.value.total - 1), ae = V(() => O(-1) >= 0), oe = V(() => O(1) >= 0);
	function se() {
		if (!te) return;
		let t = Nr(r.value, c.value, s, an(e), E.value);
		t && (n.note({
			...t,
			streaming: t.floor === an(e)
		}), b.value++);
	}
	function k() {
		te = !0;
	}
	let ce = V(() => mt(r.value, c.value)), le = V(() => Fe(r.value, c.value) < 0), ue = V(() => ye(r.value, c.value) < 0), de = V(() => r.value.slice(0, c.value + 1).filter((e) => e.event.kind !== "scene")), fe = V(() => Sr(u.value.width, u.value.height)), pe = V(() => {
		let e = [];
		for (let t = 0; t <= c.value && t < r.value.length; t++) {
			let n = r.value[t]?.event;
			n && e.push(n);
		}
		return Cr(e, fe.value);
	}), he = V(() => {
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
	function ge(e) {
		if (!e) return null;
		let t = he.value.get(e);
		return h.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let _e = {
		url: null,
		timed: !1,
		scene: Me
	}, ve = V(() => {
		let e = h.background(ce.value);
		return e.pending || (_e = {
			url: e.url,
			timed: e.timed,
			scene: ce.value
		}), _e;
	}), be = V(() => ve.value.url), xe = V(() => {
		ra.value;
		let e = ve.value;
		return Oe({
			settings: t.scene.grade,
			...e.scene,
			timedBackground: e.timed
		});
	});
	function Se(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: _.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function Ce(t) {
		let n = Se(t);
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
	async function we(n) {
		let i = Se(n);
		if (i) try {
			await pn(e, t, i, Or(r.value, n.index));
		} finally {
			y.value++;
		}
	}
	let Te = jt(null);
	function Ee(e, t, n) {
		let i = r.value[e];
		Te.value = {
			index: e,
			from: t,
			fresh: n && !!i && !kt(i)
		};
	}
	function De(e, t = !1) {
		e < 0 || e >= r.value.length || (k(), x.value = null, I.value = -1, Mt.value = -1, Nt.value = null, Ee(e, c.value, t), c.value = e, m.value = Fe(r.value, e) < 0, se());
	}
	function Ae() {
		return f.value === "log" ? ft(r.value, c.value, p()) : Fe(r.value, c.value);
	}
	function je() {
		let e = Ae();
		e >= 0 ? De(e, !0) : (k(), m.value = !0);
	}
	function Ne() {
		let e = f.value === "log" ? ke(r.value, c.value, p()) : ye(r.value, c.value);
		e >= 0 && De(e), m.value = !1;
	}
	function Pe() {
		let e = O(-1);
		e >= 0 && De(Pr(E.value, e, "first"));
	}
	function Ie() {
		let e = O(1);
		e >= 0 && De(Pr(E.value, e, "first"));
	}
	function Le() {
		let e = D.value;
		e && De(Pr(E.value, e.floor, "first"));
	}
	function ze() {
		let e = D.value;
		e && De(Pr(E.value, e.floor, "last"));
	}
	function Be() {
		De(Re(r.value)), m.value = !0;
	}
	function Ve() {
		let e = x.value;
		e && De(e.index);
	}
	function He() {
		x.value && (x.value = null, k(), se());
	}
	function Ue(n) {
		l.value = n, t.layout = n, j(e);
	}
	async function We() {
		await h.load(cr(e));
		let t = await rn(e), i = m.value ? null : Nr(r.value, c.value, s, an(e), E.value), l = on(e), u = l !== w;
		_.value = new Map(t.map((e) => [e.index, e.swipeId]));
		let d = [...t].reverse().find((e) => !e.isSystem);
		M.value = d ? {
			index: d.index,
			isUser: d.isUser
		} : null, N.value = an(e) >= 0 || ea(), At.value = qi(), a = new Map(t.filter((e) => !e.missing).map((e) => [e.index, e.text])), o = new Map(t.map((e) => [e.index, xi(e.sendDate)])), y.value++;
		let f = t.filter((e) => !e.isSystem).map((e) => {
			let t = sn(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = h.canonicalName(e.character));
			return t;
		}), p = rt(f);
		if (u) {
			w = l, F.value = "", I.value = -1, te = !1, m.value = !0, n.open(l);
			let e = di(l);
			if (e && n.replace(e.seed), b.value++, S.value++, r.value = p, Te.value = null, c.value = Re(p), e) {
				let t = Ir(p, e.pos, s, E.value);
				t.index >= 0 ? De(t.index) : k(), A(ni);
				return;
			}
			Ge();
		} else if (r.value = p, m.value || c.value >= p.length) {
			let e = c.value, t = Re(p);
			t !== e && t >= 0 && Ee(t, e, !0), c.value = t, se();
		} else if (i) {
			let e = Ir(p, i, s, E.value);
			e.index >= 0 && e.index !== c.value && (Te.value = null, c.value = e.index);
		}
	}
	function Ge() {
		x.value = null;
		let e = n.last(), t = Ir(r.value, e, s, E.value), i = D.value?.floor ?? -1;
		t.index < 0 || i < 0 ? k() : t.floor >= i ? (Te.value = null, c.value = t.index, m.value = Fe(r.value, t.index) < 0, k()) : x.value = {
			floor: t.floor,
			page: t.page,
			index: t.index
		};
	}
	function Ke() {
		n.flush();
	}
	let qe = P(null), Je = 0;
	function A(e) {
		qe.value = {
			id: ++Je,
			text: e
		};
	}
	let Ye = P("");
	function Xe(e = "floors") {
		Ye.value = e;
	}
	function Ze() {
		Ye.value = "";
	}
	function Qe(e) {
		e < 0 || (Ze(), De(e));
	}
	function $e() {
		let t = T.value;
		if (!t) return "";
		for (let n = c.value; n >= 0; n--) {
			let i = r.value[n];
			if (!i || i.floor !== t.floor) break;
			if (i.event.kind !== "image") continue;
			let a = Se(i), o = a ? bn(e, a) : null;
			if (o?.imageId) return `cg:${o.imageId}`;
		}
		return h.backgroundRef(ce.value);
	}
	function et() {
		let t = D.value;
		return t ? {
			floor: t.floor,
			page: t.page,
			head: t.head,
			hash: t.floor === an(e) ? "" : t.hash,
			thumb: $e(),
			place: ce.value.location,
			swipe: _.value.get(t.floor) ?? null
		} : null;
	}
	let nt = V(() => (S.value, n.quick())), it = V(() => (S.value, n.slots()));
	function at() {
		S.value++, b.value++;
	}
	function ot() {
		let e = et(), t = e ? n.quickSave(e) : null;
		return at(), A(t?.ok ? `已快速存档：${da(t.slot)}` : "存档失败：当前没有可存的位置"), t?.ok ? t.slot : null;
	}
	function st(e) {
		let t = et();
		if (!t) return A("存档失败：当前没有可存的位置"), null;
		let r = n.saveSlot(t, e);
		return at(), r.ok ? A(e ? `已覆盖：${r.slot.name || da(r.slot)}` : `已存档：${da(r.slot)}`) : A(r.reason === "full" ? `档位已满（${ma}），请覆盖或删除旧档` : "存档失败"), r.ok ? r.slot : null;
	}
	function ct(e, t) {
		let r = n.renameSlot(e, t);
		return at(), r;
	}
	function lt(e) {
		let t = n.removeSlot(e);
		return at(), t && A("已删除存档"), t;
	}
	function ut(e) {
		if (!e) return A("还没有快速存档"), !1;
		let t = Ir(r.value, e, s, E.value);
		if (t.index < 0) return A("当前聊天没有可演出的内容"), !1;
		Qe(t.index);
		let n = [];
		t.reason !== "exact" && n.push(pa);
		let i = _.value.get(t.floor);
		return t.floor === e.floor && e.swipe != null && i != null && i !== e.swipe && n.push(fa), n.length && A(n.join("；")), !0;
	}
	function dt() {
		return ut(n.quick());
	}
	let pt = P(!1);
	async function ht(t, r = !1) {
		pt.value = !0;
		try {
			let i = await ui(t, {
				host: e,
				data: () => n.data(),
				useCurrentSwipe: r
			});
			return i.ok && Ze(), i;
		} finally {
			pt.value = !1;
		}
	}
	function gt(e) {
		return {
			floor: e,
			page: 0,
			head: "",
			hash: "",
			swipe: null
		};
	}
	function _t(e) {
		return e ? e.startsWith("cg:") ? gn(e.slice(3)) : h.imageUrl(e).url : null;
	}
	let vt = V(() => {
		let e = [], t = "", n = -1;
		for (let i of r.value) i.event.kind === "scene" ? i.event.location && (t = i.event.location) : i.event.kind !== "bgm" && i.floor !== n && (n = i.floor, e.push({
			floor: i.floor,
			isUser: i.isUser,
			place: t,
			day: o.get(i.floor) ?? ""
		}));
		return e;
	}), yt = null, bt = /* @__PURE__ */ new Map();
	function xt(e) {
		yt !== r.value && (bt.clear(), yt = r.value);
		let t = bt.get(e);
		if (t) return t;
		let n = E.value.get(e) ?? [], i = "", a = "";
		for (let e of n) {
			let t = fi(r.value[e]);
			if (!i && t.label && (i = t.label), !a && t.text && (a = t.text), i && a) break;
		}
		let o = n.length ? r.value[n[0]] : void 0, s = {
			speaker: i || o?.speaker || "",
			text: a.replace(/\s+/g, " ").trim().slice(0, 48)
		};
		return bt.set(e, s), s;
	}
	function St(e) {
		return (E.value.get(e) ?? []).map((e, t) => {
			let n = r.value[e];
			return {
				index: e,
				page: t,
				kind: n.event.kind,
				...fi(n)
			};
		});
	}
	function Ct(e) {
		return b.value, n.floorState(e);
	}
	function wt(e) {
		b.value;
		let t = (E.value.get(e) ?? []).findIndex((t, r) => !n.isPageRead(e, r));
		return t < 0 ? 0 : t;
	}
	let Tt = V(() => (b.value, ki(vt.value, n.far()?.floor ?? null, (e) => n.floorState(e))));
	function Dt(e, t = 0) {
		let n = E.value.get(e);
		return n?.length ? n[Math.min(Math.max(0, t), n.length - 1)] : -1;
	}
	function Ot(e) {
		let t = vt.value, i = -1;
		if (e === "resume") i = x.value?.index ?? Ir(r.value, n.last(), s, E.value).index;
		else if (e === "first") i = t.length ? Dt(t[0].floor) : -1;
		else if (e === "latest") i = t.length ? Dt(t[t.length - 1].floor) : -1;
		else {
			let e = Tt.value;
			e != null && (i = Dt(e, wt(e)));
		}
		return i < 0 ? !1 : (Qe(i), !0);
	}
	function kt(e) {
		b.value;
		let t = E.value.get(e.floor), r = t ? t.indexOf(e.index) : -1;
		return r >= 0 && n.isPageRead(e.floor, r);
	}
	let M = jt(null), N = P(!1), At = jt([]), F = P(""), I = P(-1), Mt = P(-1), Nt = jt(null), Pt = V(() => {
		ia.value;
		let e = D.value;
		return e ? Et({
			steps: r.value,
			floor: e.floor,
			rawText: a.get(e.floor),
			settings: t.choices,
			table: e.floor === M.value?.index ? At.value : [],
			inventory: Cn.value?.inventory ?? []
		}) : null;
	});
	function Ft(e) {
		let t = [
			...e.options,
			...e.quick,
			...e.items.map((e) => e.name)
		];
		return `${e.floor}:${_.value.get(e.floor) ?? 0}:${t.join("")}`;
	}
	let It = V(() => {
		let e = Pt.value, t = D.value, n = M.value;
		return !e || !t || !n || !ee({
			floor: t.floor,
			atFloorEnd: ie.value,
			latestFloor: n.index,
			latestIsUser: n.isUser,
			generating: N.value
		}) || F.value === Ft(e) || I.value === c.value ? null : e;
	}), Lt = V(() => It.value ? v(It.value) : []), Rt = V(() => i(pe.value, String(e.ctx().name1 ?? "")));
	function zt() {
		return It.value ? (Mt.value = -1, Nt.value ? (Nt.value = null, !0) : (I.value = c.value, !0)) : !1;
	}
	function Bt(e) {
		let t = Lt.value.length;
		return !t || Nt.value ? !!t : (Mt.value = Mt.value < 0 ? e > 0 ? 0 : t - 1 : (Mt.value + e + t) % t, !0);
	}
	function L(e, n, r = !1) {
		let i = r ? "fill" : t.choices.clickAction, a = $i(n, i);
		return a.ok ? (F.value = Ft(e), Mt.value = -1, Nt.value = null, i === "fill" && A(r ? "已填入输入框，补上要交给的人再发送" : "已填入酒馆输入框"), !0) : (A(`选项没有发出：${a.reason}`), !1);
	}
	async function R(t, n, r) {
		let i = `${n} ${r}`, a = Yi();
		if (!a) {
			A("骰子系统未就绪，已按原命令发送"), L(t, i);
			return;
		}
		F.value = Ft(t);
		let o = await Wi(r, a, String(e.ctx().name1 ?? ""));
		o.ok ? L(t, Gi(n, o.line)) : (A(`检定未执行：${o.reason}，已按原命令发送`), L(t, i));
	}
	function Vt(e) {
		let t = It.value, n = Lt.value[e];
		return !t || !n || Nt.value ? !1 : n.kind === "items" ? (Nt.value = { item: null }, Mt.value = -1, !0) : n.kind === "option" && n.dice ? (R(t, n.text, n.dice), !0) : L(t, n.text);
	}
	function Ht(e) {
		It.value && (Nt.value = e === null && !Nt.value?.item ? null : { item: e });
	}
	function Ut(e, t = "") {
		let n = It.value, r = Nt.value?.item;
		return !n || !r ? !1 : L(n, me(e, r, t), e === "give" && !t);
	}
	return {
		steps: r,
		cursor: c,
		layout: f,
		chosenLayout: l,
		autoLog: d,
		stageSize: u,
		follow: m,
		arrival: Te,
		current: T,
		scene: ce,
		cast: pe,
		castCapacity: fe,
		visibleHistory: de,
		atEnd: le,
		atStart: ue,
		position: D,
		atFloorStart: re,
		atFloorEnd: ie,
		hasPrevTurn: ae,
		hasNextTurn: oe,
		assets: h,
		worldview: g,
		looks: he,
		spriteUrl: ge,
		backgroundUrl: be,
		grade: xe,
		cgView: Ce,
		generateCgAt: we,
		go: De,
		next: je,
		nextTarget: Ae,
		prev: Ne,
		prevTurn: Pe,
		nextTurn: Ie,
		firstPage: Le,
		lastPage: ze,
		jumpToEnd: Be,
		setLayout: Ue,
		refresh: We,
		progress: n,
		readVersion: b,
		resumeOffer: x,
		acceptResume: Ve,
		dismissResume: He,
		flushProgress: Ke,
		isStepRead: kt,
		notice: qe,
		notify: A,
		indexTab: Ye,
		openIndex: Xe,
		closeIndex: Ze,
		jumpTo: Qe,
		quickSlot: nt,
		saveSlots: it,
		saveInput: et,
		indexFloors: vt,
		floorSummary: xt,
		recallLines: St,
		floorState: Ct,
		farUnreadFloor: Tt,
		floorStart: Dt,
		indexJump: Ot,
		pagesByFloor: E,
		quickSave: ot,
		quickLoad: dt,
		saveToSlot: st,
		renameSlot: ct,
		removeSlot: lt,
		loadSlot: ut,
		thumbUrl: _t,
		rewind: ht,
		rewinding: pt,
		floorRewindTarget: gt,
		latestFloor: M,
		generating: N,
		tableChoices: At,
		choiceSet: Pt,
		choices: It,
		entries: Lt,
		giveTo: Rt,
		itemPanel: Nt,
		choiceFocus: Mt,
		collapseChoices: zt,
		moveChoiceFocus: Bt,
		choose: Vt,
		openItem: Ht,
		itemAction: Ut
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
var Ea = P(Ta());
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
	let { store: t, host: n, dialogHidden: r } = e, i = e.timers ?? Pa, a = e.reducedMotion ?? (() => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches), o = P(null), s = null, c = 0, l = 0;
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
	let g = V(() => o.value !== null && o.value.index === t.cursor.value), _ = P(!1), v = P(""), y = P(""), b = null, x = null, ee = -1;
	function S() {
		return e.overlayOpen() ? "overlay" : e.hold?.active() ? "title" : e.pageActive() ? r.value ? "dialog" : t.choices.value ? "choice" : t.atEnd.value ? an(n) >= 0 ? "generating" : "end" : "" : "hidden";
	}
	function C(e) {
		b != null && i.clear(b), b = i.set(w, e);
	}
	function te() {
		b != null && i.clear(b), b = null, x = null, y.value = "";
	}
	function w() {
		if (b = null, v.value) return E();
		if (_.value) return T();
	}
	function T() {
		let e = S();
		if (y.value = e, e || g.value) return x = null, C(e ? 200 : 60);
		let n = i.now();
		x ??= n;
		let r = Aa(Ea.value.autoSpeed, ka(d())) - (n - x);
		if (r > 0) return C(Math.min(200, r));
		x = null, t.next(), C(60);
	}
	function E() {
		let e = S();
		if (e) {
			let n = v.value;
			O(), e === "end" || e === "generating" ? t.notify(n === "all" ? "已跳到最新" : "已跳到最新，没有遇到未读") : e === "choice" && t.notify("已停在选项处");
			return;
		}
		let n = t.steps.value, r = t.nextTarget();
		if (r < 0) {
			O();
			return;
		}
		let i = n[r], a = !i.isUser && !t.isStepRead(i);
		if (ee = r, t.next(), a && v.value === "read") {
			O();
			let e = t.position.value;
			t.notify(e ? `已停在第一个未读页：第 ${e.floor} 楼 · 第 ${e.page + 1} 页` : "已停在第一个未读页");
		} else C(45);
	}
	function D() {
		_.value ? (_.value = !1, te()) : (O(), _.value = !0, x = null, C(0));
	}
	function ne(t) {
		e.hold?.release(), _.value = !1, te(), m(), v.value = t, C(0);
	}
	function O() {
		v.value && (v.value = "", te(), _.value && C(0));
	}
	function re(e = Ea.value.skipMode) {
		v.value === e ? O() : ne(e);
	}
	function ie() {
		v.value ? O() : e.hold?.release() || m() || t.next();
	}
	let ae = G(() => t.cursor.value, (e) => {
		x = null, v.value && e !== ee && O(), p();
	}, { flush: "sync" }), oe = G(() => Ea.value.typeSpeed, (e) => {
		_a[e] <= 0 && m();
	});
	function se() {
		ae(), oe(), u(), te(), _.value = !1, v.value = "";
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
		toggleAuto: D,
		toggleSkip: re,
		startSkip: ne,
		stopSkip: O,
		advance: ie,
		dispose: se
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
}), Wa = Object.freeze({
	cgGallery: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>",
	fillItemImages: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 8h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M12 12v5\"/><path d=\"M9.5 14.5h5\"/></svg>",
	hideOn: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94\"/><path d=\"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19\"/><path d=\"M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"/></svg>",
	skin: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"14.5\" cy=\"7\" r=\"1\"/><circle cx=\"17\" cy=\"10.5\" r=\"1\"/></svg>",
	skip: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"m4 6 7 6-7 6z\"/><path d=\"m12 6 7 6-7 6z\"/><path d=\"M21 6v12\"/></svg>",
	profile: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2.5\"/><path d=\"M5.5 16.5c.6-1.7 2-2.6 3.5-2.6s2.9.9 3.5 2.6\"/><path d=\"M15 9h3M15 13h3\"/></svg>",
	fullscreenEnter: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/></svg>",
	fullscreenExit: "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"display:block\"><path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/></svg>"
}), Ga = (e) => () => e, Ka = (e) => () => e, qa = [
	{
		id: "first-turn",
		title: Ga("目录（续读、跳到某楼、回想、存档）"),
		icon: Ka($.firstTurn),
		pressed: ({ store: e }) => e.indexTab.value !== "",
		run: ({ store: e }) => {
			e.indexTab.value ? e.closeIndex() : e.openIndex("floors");
		}
	},
	{
		id: "prev-turn",
		title: Ga("上一轮"),
		icon: Ka($.prevTurn),
		disabled: ({ store: e }) => !e.hasPrevTurn.value,
		run: ({ store: e }) => e.prevTurn()
	},
	{
		id: "first-page",
		title: Ga("第一页"),
		icon: Ka($.firstPage),
		disabled: ({ store: e }) => e.atFloorStart.value,
		run: ({ store: e }) => e.firstPage()
	},
	{
		id: "prev",
		title: Ga("上一页"),
		icon: Ka($.prev),
		disabled: ({ store: e }) => e.atStart.value,
		run: ({ store: e }) => e.prev()
	},
	{
		id: "next",
		title: Ga("下一页"),
		icon: Ka($.next),
		disabled: ({ store: e }) => e.atEnd.value,
		run: ({ playback: e }) => e.advance()
	},
	{
		id: "last-page",
		title: Ga("最后一页"),
		icon: Ka($.lastPage),
		disabled: ({ store: e }) => e.atFloorEnd.value,
		run: ({ store: e }) => e.lastPage()
	},
	{
		id: "next-turn",
		title: Ga("下一轮"),
		icon: Ka($.nextTurn),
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
		title: ({ playback: e }) => e.skip.value ? "停止跳过" : Ea.value.skipMode === "all" ? "跳过（含未读）" : "跳过已读",
		icon: Ka(Wa.skip),
		pressed: ({ playback: e }) => e.skip.value !== "",
		disabled: ({ store: e, playback: t }) => !t.skip.value && e.atEnd.value,
		run: ({ playback: e }) => e.toggleSkip()
	},
	{
		id: "quick-save",
		title: Ga("快速存档"),
		icon: Ka($.quickSave),
		disabled: ({ store: e }) => !e.position.value,
		run: ({ store: e }) => void e.quickSave()
	},
	{
		id: "quick-load",
		title: ({ store: e }) => e.quickSlot.value ? "快速读档" : "快速读档（还没有快速存档）",
		icon: Ka($.quickLoad),
		run: ({ store: e }) => void e.quickLoad()
	},
	{
		id: "cg-gallery",
		title: Ga("CG 图库"),
		icon: Ka(Wa.cgGallery),
		available: ({ settings: e }) => e.modules.gallery === !0,
		run: ({ host: e }) => void import("./modules/gallery.js").then((t) => t.openGallery(e))
	},
	{
		id: "hide",
		title: ({ dialogHidden: e }) => e.value ? "显示对话框（点画面也可恢复）" : "隐藏对话框",
		icon: ({ dialogHidden: e }) => e.value ? Wa.hideOn : $.hide,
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
		icon: Ga(""),
		disabled: ({ store: e }) => e.autoLog.value
	},
	{
		id: "fullscreen",
		title: ({ fullscreen: e }) => e.active.value ? "退出全屏" : "全屏",
		icon: ({ fullscreen: e }) => e.active.value ? Wa.fullscreenExit : Wa.fullscreenEnter,
		available: ({ fullscreen: e }) => e.supported,
		pressed: ({ fullscreen: e }) => e.active.value,
		run: ({ fullscreen: e }) => e.toggle()
	},
	{
		id: "skin",
		kind: "skin",
		title: Ga("对话框皮肤"),
		icon: Ka(Wa.skin)
	},
	{
		id: "profile",
		title: Ga("人物资料"),
		icon: Ka(Wa.profile),
		available: ({ settings: e }) => e.modules.profile === !0,
		run: ({ host: e }) => void import("./modules/profile.js").then((t) => t.openProfile(e))
	},
	{
		id: "settings",
		title: Ga("设置"),
		icon: Ka($.settings),
		pressed: () => Q.value.open,
		run: () => Q.value.open ? void sa() : oa()
	}
];
for (let e of qa) if (!Je.includes(e.id)) throw Error(`工具栏按钮 ${e.id} 不在 TOOLBAR_ACTIONS 里`);
var Ja = new Map(qa.map((e) => [e.id, e]));
function Ya(e, t) {
	let n = Ja.get(e);
	return !!(n && (n.available?.(t) ?? !0));
}
var Xa = Symbol("stgal-toolbar");
// src/ui/theme-panel.ts
function Za(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Qa(e) {
	let t = (t, n) => `<option value="${t}" ${t === e ? "selected" : ""}>${Za(n)}</option>`;
	return t(ce, "跟随皮肤") + l.map((e) => t(e.key, e.label)).join("");
}
function $a(e) {
	let t = e.theme;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>对话框皮肤</span>
            <select class="text_pole" data-stgal-theme="skin">${ne.map((e) => `<option value="${e.id}" ${e.id === t.skin ? "selected" : ""}>${Za(e.name)}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row stgal-skin-desc" data-stgal-theme-out="skinDesc">${Za(qe(t.skin).desc)}</div>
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
            <select class="text_pole" data-stgal-theme="nameFont">${Qa(t.nameFont)}</select>
        </div>
        <div class="stgal-settings-row">
            <span>正文字体</span>
            <select class="text_pole" data-stgal-theme="textFont" title="含心里话与旁白">${Qa(t.textFont)}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .igs-dialog .igs-speaker { letter-spacing: 0; }">${Za(t.customCss)}</textarea>
        </details>
    `;
}
function eo(e, t, n) {
	t.theme = f({
		...t.theme,
		...n
	}), vt(t.theme), j(e);
}
function to(e, t, n) {
	let r = (e) => eo(t, n, e), i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = (e, t) => {
		i(e).addEventListener("input", (i) => {
			r({ [e]: Number(i.target.value) }), a(e, t(n.theme));
		});
	};
	i("skin").addEventListener("change", (t) => {
		r({ skin: t.target.value }), a("skinDesc", qe(n.theme.skin).desc), e.querySelector("[data-stgal-theme-veil]").hidden = n.theme.skin !== "gradient-veil";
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
var no = [
	"id",
	"aria-label",
	"data-act"
], ro = [
	"title",
	"aria-pressed",
	"disabled",
	"data-stgal-layout",
	"onClick"
], io = [
	"id",
	"title",
	"data-act"
], ao = ["innerHTML"], oo = ["aria-label", "value"], so = ["value", "title"], co = [
	"id",
	"data-act",
	"title",
	"aria-label",
	"aria-pressed",
	"disabled",
	"innerHTML"
], lo = /* @__PURE__ */ q({
	__name: "ToolbarItem",
	props: {
		id: {},
		ctx: {},
		groupStart: { type: Boolean }
	},
	setup(e) {
		let t = e, n = V(() => Ja.get(t.id)), r = V(() => n.value.title(t.ctx)), i = V(() => n.value.pressed?.(t.ctx)), a = V(() => n.value.disabled?.(t.ctx) ?? !1), s = [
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
			eo(n, r, { skin: e.target.value });
		}
		return (t, l) => n.value.kind === "layout" ? (Z(), K("div", {
			key: 0,
			id: `igs-btn-${e.id}`,
			class: N(["igs-bar-seg", { "igs-group-start": e.groupStart }]),
			role: "group",
			"aria-label": r.value,
			"data-act": e.id
		}, [(Z(), K(Y, null, z(s, (t) => J("button", {
			key: t.kind,
			type: "button",
			class: "igs-bar-seg-btn",
			title: t.title,
			"aria-pressed": e.ctx.store.layout.value === t.kind,
			disabled: a.value,
			"data-stgal-layout": t.kind,
			onClick: (n) => e.ctx.store.setLayout(t.kind)
		}, F(t.label), 9, ro)), 64))], 10, no)) : n.value.kind === "skin" ? (Z(), K("label", {
			key: 1,
			id: `igs-btn-${e.id}`,
			class: N(["igs-icon-btn igs-bar-skin", { "igs-group-start": e.groupStart }]),
			title: r.value,
			"data-act": e.id
		}, [J("span", {
			class: "igs-bar-icon",
			"aria-hidden": "true",
			innerHTML: n.value.icon(e.ctx)
		}, null, 8, ao), J("select", {
			class: "stgal-skin-switch",
			"aria-label": r.value,
			value: M(o),
			onChange: c,
			onKeydown: l[0] ||= R(() => {}, ["stop"])
		}, [(Z(!0), K(Y, null, z(M(ne), (e) => (Z(), K("option", {
			key: e.id,
			value: e.id,
			title: e.desc
		}, F(e.name), 9, so))), 128))], 40, oo)], 10, io)) : (Z(), K("button", {
			key: 2,
			id: `igs-btn-${e.id}`,
			type: "button",
			class: N(["igs-icon-btn", { "igs-group-start": e.groupStart }]),
			"data-act": e.id,
			title: r.value,
			"aria-label": r.value,
			"aria-pressed": i.value,
			disabled: a.value,
			onClick: l[1] ||= (t) => n.value.run?.(e.ctx),
			innerHTML: n.value.icon(e.ctx)
		}, null, 10, co));
	}
}), uo = ["data-stgal-cg-slot", "data-stgal-cg-state"], fo = ["src", "title"], po = {
	key: 1,
	class: "stgal-cg-status"
}, mo = /* @__PURE__ */ q({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = P(""), r = V(() => t.store.cgView(t.step)), i = V(() => {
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
			class: N(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (Z(), K("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, fo)) : U("", !0), i.value === "done" ? e.variant === "stage" ? (Z(), K("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: R(o, ["stop"])
		}, "↻")) : U("", !0) : (Z(), K("div", po, [J("span", null, F(a.value), 1), i.value === "empty" || i.value === "error" ? (Z(), K("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: R(o, ["stop"])
		}, F(i.value === "error" ? "重试" : "生成插图"), 1)) : U("", !0)]))], 10, uo));
	}
}), ho = ["data-stgal-item"], go = { class: "stgal-item-icon" }, _o = ["src"], vo = { key: 1 }, yo = { class: "stgal-item-info" }, bo = { class: "stgal-item-title" }, xo = { key: 0 }, So = {
	key: 0,
	class: "stgal-item-note"
}, Co = ["disabled"], wo = {
	key: 2,
	class: "stgal-item-error"
}, To = /* @__PURE__ */ q({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = P(!1), r = P(""), i = V(() => (Dn.value, On.value?.url(t.item.name) ?? null)), a = V(() => !!On.value && !Dn.value[t.item.name]);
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
		return (t, s) => (Z(), K("div", {
			class: N(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [J("div", go, [i.value ? (Z(), K("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, _o)) : (Z(), K("span", vo, "🎁"))]), J("div", yo, [
			J("div", bo, [
				s[0] ||= W("获得 ", -1),
				J("b", null, F(e.item.name), 1),
				s[1] ||= W(),
				e.item.count > 1 ? (Z(), K("span", xo, "×" + F(e.item.count), 1)) : U("", !0)
			]),
			e.item.note ? (Z(), K("div", So, F(e.item.note), 1)) : U("", !0),
			a.value ? (Z(), K("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: R(o, ["stop"])
			}, F(n.value ? "正在画…" : "画物品图"), 9, Co)) : U("", !0),
			r.value ? (Z(), K("div", wo, "出图失败：" + F(r.value), 1)) : U("", !0)
		])], 10, ho));
	}
}), Eo = ["data-stgal-challenge", "data-phase"], Do = { class: "stgal-challenge-info" }, Oo = { class: "stgal-challenge-title" }, ko = { class: "stgal-challenge-meta" }, Ao = { key: 0 }, jo = { key: 1 }, Mo = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-challenge-outcome": ""
}, No = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Po = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Fo = /* @__PURE__ */ q({
	__name: "ChallengeCard",
	props: {
		challenge: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = V(() => (kn.value, An.value?.status(t.floor, t.challenge) ?? null)), r = {
			new: "应战",
			playing: "继续挑战",
			pending: "查看结果",
			stale: "重新挑战"
		}, i = V(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : "");
		function a() {
			An.value?.open(t.floor, t.challenge);
		}
		return (t, r) => (Z(), K("div", {
			class: N(["stgal-challenge-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-challenge": e.challenge.event,
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= J("div", { class: "stgal-challenge-icon" }, "⚔", -1), J("div", Do, [
			J("div", Oo, [r[0] ||= W("挑战 ", -1), J("b", null, F(e.challenge.event), 1)]),
			J("div", ko, [e.challenge.domain ? (Z(), K("span", Ao, F(e.challenge.domain), 1)) : U("", !0), e.challenge.difficulty ? (Z(), K("span", jo, "难度：" + F(e.challenge.difficulty), 1)) : U("", !0)]),
			n.value?.phase === "settled" ? (Z(), K("div", Mo, "结果：" + F(n.value.outcome), 1)) : n.value?.phase === "pending" ? (Z(), K("div", No, "已打完（" + F(n.value.outcome) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "stale" ? (Z(), K("div", Po, "扩展更新后这局无法继续，只能重打")) : U("", !0),
			i.value ? (Z(), K("button", {
				key: 3,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-challenge-go": "",
				onClick: R(a, ["stop"])
			}, F(i.value), 1)) : U("", !0)
		])], 10, Eo));
	}
}), Io = ["data-phase"], Lo = { class: "stgal-challenge-info" }, Ro = { class: "stgal-challenge-meta" }, zo = {
	key: 0,
	class: "stgal-challenge-outcome",
	"data-stgal-mahjong-outcome": ""
}, Bo = {
	key: 1,
	class: "stgal-challenge-outcome"
}, Vo = {
	key: 2,
	class: "stgal-challenge-outcome"
}, Ho = {
	key: 3,
	class: "stgal-challenge-outcome"
}, Uo = /* @__PURE__ */ q({
	__name: "MahjongCard",
	props: {
		mahjong: {},
		floor: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = V(() => (jn.value, Mn.value?.status(t.floor) ?? null)), r = {
			new: "开局",
			playing: "继续牌局",
			pending: "查看结果",
			stale: "重新开局"
		}, i = V(() => n.value && n.value.phase !== "settled" ? r[n.value.phase] : ""), a = V(() => t.mahjong.opponents.join("、") || "三位对手");
		function o() {
			Mn.value?.open(t.floor, t.mahjong);
		}
		return (t, r) => (Z(), K("div", {
			class: N(["stgal-challenge-card stgal-mahjong-card", `stgal-challenge-card-${e.variant}`]),
			"data-stgal-mahjong": "",
			"data-phase": n.value?.phase ?? "off"
		}, [r[1] ||= J("div", { class: "stgal-challenge-icon" }, "🀄", -1), J("div", Lo, [
			r[0] ||= J("div", { class: "stgal-challenge-title" }, "立直麻将 · 东风战", -1),
			J("div", Ro, [J("span", null, "对手：" + F(a.value), 1)]),
			n.value?.phase === "settled" ? (Z(), K("div", zo, "结果：" + F(n.value.note), 1)) : n.value?.phase === "pending" ? (Z(), K("div", Bo, "已打完（" + F(n.value.note) + "），结果会随下一条消息发出", 1)) : n.value?.phase === "playing" && n.value.note ? (Z(), K("div", Vo, F(n.value.note), 1)) : n.value?.phase === "stale" ? (Z(), K("div", Ho, "扩展更新后这局无法继续，只能重开")) : U("", !0),
			i.value ? (Z(), K("button", {
				key: 4,
				type: "button",
				class: "stgal-challenge-go",
				"data-stgal-mahjong-go": "",
				onClick: R(o, ["stop"])
			}, F(i.value), 1)) : U("", !0)
		])], 10, Io));
	}
});
// src/modules/live2d/frame.ts
function Wo(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Go.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Go(e) {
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
var Ko = ["srcdoc", "data-stgal-live2d-ready"], qo = 45e3, Jo = /* @__PURE__ */ q({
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
		let n = e, r = t, i = P(null), a = P(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = Wo(o), c = !1, l = null, u = !1, d = !1, f = 0;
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
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), qo), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), G(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), tn(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (Z(), K("iframe", {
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
		}, null, 10, Ko));
	}
});
// src/skins/slice-scale.ts
function Yo(e) {
	let t = getComputedStyle(e), n = (e) => parseFloat(t.getPropertyValue(e)), r = n("--igs-skin-scale") > 0 ? n("--igs-skin-scale") : 1, i = n("--igs-slice-h") * r, a = n("--igs-slice-w") * r, o = e.offsetHeight, s = e.offsetWidth, c = 1;
	i > 0 && o > 0 && (c = Math.max(.3, o / i), c > 1 && a > 0 && s > 0 && (c = Math.max(1, Math.min(c, s * .5 / a))));
	let l = Math.abs(c - 1) < .005 ? "" : c.toFixed(3);
	e.style.getPropertyValue("--igs-slice-k") !== l && (l ? e.style.setProperty("--igs-slice-k", l) : e.style.removeProperty("--igs-slice-k"));
}
function Xo(e) {
	let t = () => Yo(e), n = typeof ResizeObserver == "function" ? new ResizeObserver(t) : null;
	return n?.observe(e), t(), {
		refresh: t,
		stop: () => n?.disconnect()
	};
}
// src/ui/sprite-stage.ts
var Zo = "cubic-bezier(.2,.7,.3,1)", Qo = 180, $o = 1500;
function es() {
	return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
var ts = At(/* @__PURE__ */ new Map()), ns = /* @__PURE__ */ new Set();
async function rs(e) {
	let t = new Image();
	if (t.decoding = "async", t.src = e, await Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, $o))]), !t.naturalWidth || !t.naturalHeight) return null;
	let n = Math.max(1, Math.round(t.naturalHeight * 48 / t.naturalWidth)), r = document.createElement("canvas");
	r.width = 48, r.height = n;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) return null;
	i.drawImage(t, 0, 0, 48, n);
	try {
		return St(i.getImageData(0, 0, 48, n).data, 48, n);
	} catch {
		return null;
	}
}
function is(e) {
	!e || ts.has(e) || ns.has(e) || (ns.add(e), rs(e).then((t) => {
		ts.set(e, le(t));
	}).finally(() => ns.delete(e)));
}
function as(e, t) {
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
function os(e) {
	let { store: t, settings: n, playback: r, root: i, layout: a } = e, o = V(() => (ra.value, n.sprite)), c = () => !!r.skip.value || es(), l = V(() => t.current.value?.event ?? null), d = V(() => {
		let e = l.value;
		return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
	}), f = V(() => Oa(l.value ?? void 0)), p = V(() => {
		let e = t.steps.value;
		for (let n = Math.min(t.cursor.value, e.length - 1); n >= 0; n--) {
			let t = e[n]?.event;
			if (t?.kind === "say" || t?.kind === "thought") return t.character;
		}
		return null;
	}), m = V(() => {
		let e = t.cast.value, n = Tr(a, e.length);
		return e.map((e, t) => ({
			actor: e,
			index: t,
			x: n[t],
			side: Er(n[t])
		}));
	});
	function h(e) {
		return m.value.find((t) => t.actor === e)?.x ?? null;
	}
	function g(e) {
		return u(e, d.value, f.value, t.assets.aliasesOf(e));
	}
	let _ = V(() => {
		let e = o.value.motion;
		return {
			"data-igs-sprite-breathe": e.breathing ? "" : void 0,
			"data-igs-cast-breathe": e.castBreathing ? "" : void 0,
			"data-igs-cast-lean": e.castLean ? "" : void 0
		};
	});
	function v(e) {
		if (!e) return {};
		let n = h(e), r = p.value, i = r ? h(r) : null, a = g(e), c = xe(e), l = o.value.plantFeet ? t.spriteUrl(e) : null, u = l ? ts.get(l) ?? 0 : 0;
		return {
			"--stgal-seat-x": String(n ?? 50),
			"z-index": a === "speaker" ? "3" : a === "called" ? "2" : "1",
			"--igs-sprite-dim": Ye(a, t.grade.value),
			"--igs-sprite-lean": `${n != null && e !== r ? s(n, i) : 0}deg`,
			"--igs-cast-breathe": `${c.period}s`,
			"--igs-cast-breathe-delay": `${c.delay}s`,
			"--igs-sprite-feet": String(u)
		};
	}
	function y(e) {
		let t = m.value.find((t) => t.actor === e);
		return {
			"data-stgal-seat": t?.side,
			"data-stgal-seat-x": t ? String(t.x) : void 0
		};
	}
	G(() => o.value.plantFeet ? t.cast.value.map((e) => t.spriteUrl(e)) : [], (e) => e.forEach(is), { immediate: !0 });
	function b(e) {
		let t = typeof CSS < "u" && CSS.escape ? CSS.escape(e) : e.replace(/"/g, "\\\"");
		return i.value?.querySelector(`[data-stgal-actor="${t}"]:not([data-stgal-leaving])`) ?? null;
	}
	function x(e, t, n) {
		let r = Number(e.dataset.stgalSeatX);
		if (!o.value.motion.enterExit || c() || !Number.isFinite(r) || typeof e.animate != "function") {
			n();
			return;
		}
		let i = Ee(r), a = Tt(i, t);
		try {
			let r = e.animate(t ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
				duration: t ? 460 : 380,
				easing: Zo,
				fill: t ? "none" : "forwards"
			});
			e.animate(a.map((e) => ({ transform: e })), {
				duration: t ? 460 : 380,
				easing: Zo,
				composite: "add",
				fill: t ? "none" : "forwards"
			}), r.onfinish = () => n(), r.oncancel = () => n();
		} catch {
			n();
		}
	}
	function ee(e, t) {
		x(e, !0, t);
	}
	function S(e, t) {
		let n = e;
		n.setAttribute("data-stgal-leaving", n.getAttribute("data-stgal-actor") ?? ""), n.removeAttribute("data-stgal-actor"), x(e, !1, t);
	}
	let C = [];
	function te() {
		for (let e of C) try {
			e.cancel();
		} catch {}
		C = [];
	}
	G(() => ({
		cursor: t.cursor.value,
		cast: t.cast.value
	}), async (e, n) => {
		if (e.cursor === n.cursor) return;
		te();
		let r = t.arrival.value;
		if (!r || r.index !== e.cursor || !r.fresh) return;
		let i = l.value, a = d.value;
		if (!a || !i || c()) return;
		let s = !n.cast.includes(a), u = fe({
			speaker: a,
			kind: i.kind === "say" || i.kind === "thought" ? i.kind : "other",
			mood: i.kind === "say" || i.kind === "thought" ? i.mood : "",
			entered: s
		}, o.value);
		if (!u) return;
		await H();
		let f = b(a);
		if (!f || f.hasAttribute("data-stgal-live2d")) return;
		let p = f.querySelector(".stgal-sprite-img") ?? f, m = u.type === "action" ? Ae[u.kind] : pt, h = as(p, m);
		u.type === "action" && f.setAttribute("data-igs-sprite-action", u.kind), h && (C.push(h), h.onfinish = () => {
			m.fill || f.removeAttribute("data-igs-sprite-action");
		});
	}), G(() => t.cursor.value, () => {
		i.value?.querySelectorAll("[data-igs-sprite-action]").forEach((e) => e.removeAttribute("data-igs-sprite-action"));
	}, { flush: "pre" }), G(() => t.cast.value.map((e) => ({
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
				let t = b(e.actor);
				if (!t || t.hasAttribute("data-stgal-live2d") || typeof t.animate != "function") continue;
				let n = document.createElement("img");
				n.className = "stgal-sprite-ghost", n.src = e.oldUrl, n.alt = "", n.setAttribute("aria-hidden", "true"), t.appendChild(n);
				let r = n.animate([{ opacity: 1 }, { opacity: 0 }], {
					duration: Qo,
					easing: "ease-out",
					fill: "forwards"
				}), i = () => n.remove();
				r.onfinish = i, r.oncancel = i;
			}
		}
	});
	let w = /* @__PURE__ */ new Map();
	function T() {
		for (let e of [...w.values()]) try {
			e.cancel();
		} catch {}
		w.clear();
	}
	return G(() => m.value.map((e) => `${e.actor}@${e.x}`).join("|"), async () => {
		if (!o.value.motion.enterExit || c()) {
			T();
			return;
		}
		let e = /* @__PURE__ */ new Map();
		for (let t of m.value) {
			let n = b(t.actor);
			n && e.set(t.actor, n.getBoundingClientRect().left);
		}
		if (e.size) {
			await H();
			for (let [t, n] of e) {
				let e = b(t);
				if (!e || typeof e.animate != "function") continue;
				w.get(t)?.cancel();
				let r = Math.round(n - e.getBoundingClientRect().left);
				if (!(Math.abs(r) < 1)) try {
					let n = e.animate([{ transform: `translateX(${r}px)` }, { transform: "translateX(0)" }], {
						duration: 420,
						easing: Zo,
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
		e && T();
	}), tn(() => {
		te(), T();
	}), {
		sprite: o,
		seats: m,
		rootAttrs: _,
		spriteStyle: v,
		seatAttrs: y,
		tierOf: g,
		onEnter: ee,
		onLeave: S
	};
}
// src/ui/StageBackground.vue?vue&type=script&setup=true&lang.ts
var ss = ["data-stgal-grade"], cs = ["data-stgal-transition", "data-stgal-grade"], ls = ["data-stgal-grade"], us = 1500, ds = /* @__PURE__ */ q({
	__name: "StageBackground",
	props: {
		store: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = en(Xa).ctx, r = V(() => (ra.value, n.settings.scene)), i = jt({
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
			let c = !!n.playback.skip.value || es(), l = ae({
				settings: r.value,
				from: i.value.url,
				to: e,
				sameLocation: s,
				still: c
			});
			i.value = _e(i.value, e, l, o?.[2] ?? null), i.value.ghost && d(i.value.ghost.token, e);
		});
		let o = V(() => r.value.grade.enabled), s = (e) => ({
			"data-stgal-grade": o.value ? e?.key ?? "" : void 0,
			style: nt(e)
		}), c = P(null), l = P(null);
		function u(e) {
			if (!e) return Promise.resolve();
			let t = new Image();
			return t.src = e, Promise.race([t.decode().catch(() => {}), new Promise((e) => setTimeout(e, us))]);
		}
		async function d(e, t) {
			await H(), await u(t);
			let n = i.value.ghost, r = c.value;
			if (!n || n.token !== e || !r) return;
			let a = [];
			for (let e of st(n.choice)) {
				let t = e.part === "ghost" ? r : e.part === "curtain" ? l.value : r.children[e.part];
				if (t && typeof t.animate == "function") try {
					a.push(t.animate(e.keyframes, e.options));
				} catch {}
			}
			await Promise.all(a.map((e) => e.finished)).catch(() => null), i.value = ge(i.value, e);
		}
		let f = (e) => `url("${e.replace(/"/g, "%22")}")`;
		return (t, n) => (Z(), K(Y, null, [J("div", {
			class: N(["stgal-bg-layer", `stgal-${e.variant}-bg-layer`]),
			"aria-hidden": "true"
		}, [i.value.url ? (Z(), K("div", {
			key: 0,
			class: N(["stgal-bg-img", `stgal-${e.variant}-bg`]),
			"data-stgal-grade": s(e.store.grade.value)["data-stgal-grade"],
			style: I({
				backgroundImage: f(i.value.url),
				...s(e.store.grade.value).style
			})
		}, null, 14, ss)) : U("", !0), i.value.ghost ? (Z(), K("div", {
			key: i.value.ghost.token,
			ref_key: "ghostEl",
			ref: c,
			class: N(["stgal-bg-ghost", [`stgal-${e.variant}-bg`, { "stgal-bg-img": i.value.ghost.choice.effect !== "blinds" }]]),
			"data-stgal-transition": i.value.ghost.choice.effect,
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: I({
				...i.value.ghost.choice.effect === "blinds" ? {} : { backgroundImage: f(i.value.ghost.url) },
				...s(i.value.ghost.grade).style
			})
		}, [i.value.ghost.choice.effect === "blinds" ? (Z(!0), K(Y, { key: 0 }, z(M(8), (e) => (Z(), K("div", {
			key: e,
			class: "stgal-bg-stripe stgal-bg-img",
			"data-stgal-grade": s(i.value.ghost.grade)["data-stgal-grade"],
			style: I({
				backgroundImage: f(i.value.ghost.url),
				clipPath: M(je)(e - 1)
			})
		}, null, 12, ls))), 128)) : U("", !0)], 14, cs)) : U("", !0)], 2), i.value.ghost?.choice.effect === "black" ? (Z(), K("div", {
			key: `c${i.value.ghost.token}`,
			ref_key: "curtainEl",
			ref: l,
			class: N(["stgal-bg-curtain", `stgal-${e.variant}-bg-curtain`]),
			"aria-hidden": "true"
		}, null, 2)) : U("", !0)], 64));
	}
}), fs = {
	key: 0,
	class: "stgal-adv-scene"
}, ps = [
	"data-stgal-actor",
	"data-igs-tier",
	"data-stgal-live2d"
], ms = ["src", "alt"], hs = { key: 2 }, gs = {
	key: 5,
	class: "igs-dialog-layer"
}, _s = [
	"data-igs-dialog-skin",
	"data-igs-has-speaker",
	"data-igs-kind"
], vs = {
	key: 0,
	class: "igs-speaker"
}, ys = ["data-igs-wait", "data-igs-typewriter"], bs = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, xs = ["data-igs-align"], Ss = /* @__PURE__ */ q({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = en(Xa), r = n.ctx.dialogHidden, i = V(() => n.placement.value.dialog), a = V(() => n.align.value === "auto" ? void 0 : n.align.value), s = n.ctx.playback, c = P(null), l = os({
			store: t.store,
			settings: n.ctx.settings,
			playback: s,
			root: c,
			layout: "adv"
		}), u = l.seats;
		function d() {
			r.value ? r.value = !1 : s.advance();
		}
		let f = V(() => t.store.current.value), p = V(() => t.store.scene.value), m = V(() => {
			let e = f.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), h = V(() => s.typedParts(f.value)), g = V(() => s.isTyping.value), _ = V(() => o.value), v = P(null);
		G([v, _], ([e], t, n) => {
			let r = c.value?.closest(".stgal-stage") ?? null;
			if (!e) {
				r?.style.removeProperty("--stgal-dialog-clear");
				return;
			}
			let i = Xo(e), a = () => {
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
		let b = P(/* @__PURE__ */ new Set()), x = P(null), ee = V(() => {
			let e = f.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (x.value = e.character), x.value;
		});
		function S(e) {
			let n = Nn.value;
			if (!n || !e || e !== ee.value || b.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function C(e, t) {
			b.value = /* @__PURE__ */ new Set([...b.value, e]), Nn.value?.markFailed(e, t);
		}
		return (t, o) => (Z(), K("div", nn({
			ref_key: "rootEl",
			ref: c,
			class: "stgal-adv"
		}, M(l).rootAttrs.value, { onClick: d }), [
			Qt(ds, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			y() ? (Z(), K("div", fs, F(y()), 1)) : U("", !0),
			Qt(Vt, {
				tag: "div",
				class: "stgal-adv-cast",
				"data-stgal-cast-count": M(u).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: M(l).onEnter,
				onLeave: M(l).onLeave
			}, {
				default: Yt(() => [(Z(!0), K(Y, null, z(M(u), ({ actor: t }) => (Z(), K("div", nn({
					key: t,
					class: ["stgal-adv-sprite", {
						"stgal-adv-sprite-active": m.value === t,
						"stgal-adv-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, M(l).seatAttrs(t), {
					"data-igs-tier": M(l).tierOf(t),
					"data-stgal-live2d": S(t) ? "" : void 0,
					style: M(l).spriteStyle(t)
				}), [S(t) ? (Z(), X(Jo, {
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
				}, null, 8, ms)) : (Z(), K("span", hs, F(t), 1))], 16, ps))), 128))]),
				_: 1
			}, 8, [
				"data-stgal-cast-count",
				"onEnter",
				"onLeave"
			]),
			f.value?.event.kind === "image" ? (Z(), X(mo, {
				key: 1,
				store: e.store,
				step: f.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : f.value?.event.kind === "item" ? (Z(), X(To, {
				key: f.value.index,
				item: f.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : f.value?.event.kind === "challenge" ? (Z(), X(Fo, {
				key: f.value.index,
				challenge: f.value.event,
				floor: f.value.floor,
				variant: "stage"
			}, null, 8, ["challenge", "floor"])) : f.value?.event.kind === "mahjong" ? (Z(), X(Uo, {
				key: f.value.index,
				mahjong: f.value.event,
				floor: f.value.floor,
				variant: "stage"
			}, null, 8, ["mahjong", "floor"])) : U("", !0),
			M(la)(f.value?.event) && !M(r) ? (Z(), K("div", gs, [o[2] ||= J("div", { class: "igs-dialog-gradient-veil" }, null, -1), J("div", {
				ref_key: "dialogEl",
				ref: v,
				class: "igs-dialog",
				"data-igs-dialog-skin": _.value,
				"data-igs-has-speaker": m.value ? "1" : void 0,
				"data-igs-kind": f.value?.event.kind === "say" || f.value?.event.kind === "thought" || f.value?.event.kind === "narration" ? f.value.event.kind : void 0
			}, [
				m.value ? (Z(), K("div", vs, F(m.value), 1)) : U("", !0),
				J("div", {
					class: "igs-text",
					"data-igs-wait": e.store.atEnd.value ? void 0 : "",
					"data-igs-typewriter": g.value ? "running" : "complete"
				}, [W(F(h.value[0]), 1), h.value[1] ? (Z(), K("span", bs, F(h.value[1]), 1)) : U("", !0)], 8, ys),
				o[1] ||= J("div", { class: "igs-controls" }, null, -1),
				i.value.length ? (Z(), K("div", {
					key: 1,
					id: "igs-dialog-bar",
					class: "igs-dialog-bar",
					role: "toolbar",
					"aria-label": "快捷操作",
					"data-igs-align": a.value,
					onClick: o[0] ||= R(() => {}, ["stop"])
				}, [(Z(!0), K(Y, null, z(i.value, (e) => (Z(), X(lo, {
					id: e.id,
					key: e.id,
					ctx: M(n).ctx,
					"group-start": e.groupStart
				}, null, 8, [
					"id",
					"ctx",
					"group-start"
				]))), 128))], 8, xs)) : U("", !0)
			], 8, _s)])) : U("", !0)
		], 16));
	}
}), Cs = ["data-stgal-actor", "data-igs-tier"], ws = ["src", "alt"], Ts = { key: 1 }, Es = ["data-stgal-veil"], Ds = {
	key: 0,
	class: "stgal-nvl-name"
}, Os = ["data-igs-typewriter"], ks = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, As = /* @__PURE__ */ q({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = en(Xa).ctx, r = n.playback, i = P(null), a = os({
			store: t.store,
			settings: n.settings,
			playback: r,
			root: i,
			layout: "nvl"
		}), o = a.seats, s = V(() => t.store.visibleHistory.value), c = V(() => t.store.current.value), l = V(() => {
			let e = c.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), u = P(null);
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
		return (t, n) => (Z(), K("div", nn({
			ref_key: "rootEl",
			ref: i,
			class: "stgal-nvl"
		}, M(a).rootAttrs.value, { onClick: n[0] ||= (e) => M(r).advance() }), [
			Qt(ds, {
				store: e.store,
				variant: "nvl"
			}, null, 8, ["store"]),
			Qt(Vt, {
				tag: "div",
				class: "stgal-nvl-cast",
				"data-stgal-cast-count": M(o).length,
				css: !1,
				"move-class": "stgal-cast-move",
				onEnter: M(a).onEnter,
				onLeave: M(a).onLeave
			}, {
				default: Yt(() => [(Z(!0), K(Y, null, z(M(o), ({ actor: t }) => (Z(), K("div", nn({
					key: t,
					class: ["stgal-nvl-sprite", {
						"stgal-nvl-sprite-active": l.value === t,
						"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(t)
					}],
					"data-stgal-actor": t
				}, { ref_for: !0 }, M(a).seatAttrs(t), {
					"data-igs-tier": M(a).tierOf(t),
					style: M(a).spriteStyle(t)
				}), [e.store.spriteUrl(t) ? (Z(), K("img", {
					key: 0,
					class: "stgal-sprite-img",
					src: e.store.spriteUrl(t),
					alt: t,
					draggable: "false"
				}, null, 8, ws)) : (Z(), K("span", Ts, F(t), 1))], 16, Cs))), 128))]),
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
				"data-stgal-veil": M(o).length > 2 ? "" : void 0
			}, [(Z(!0), K(Y, null, z(s.value, (t) => (Z(), K("div", {
				key: t.index,
				class: N(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [d(t) ? (Z(), K("span", Ds, F(d(t)), 1)) : U("", !0), t.event.kind === "image" ? (Z(), X(mo, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (Z(), X(To, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.event.kind === "challenge" ? (Z(), X(Fo, {
				key: 3,
				challenge: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.event.kind === "mahjong" ? (Z(), X(Uo, {
				key: 4,
				mahjong: t.event,
				floor: t.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Z(), K("span", {
				key: 5,
				class: "stgal-nvl-text",
				"data-igs-typewriter": t.index === e.store.cursor.value ? M(r).isTyping.value ? "running" : "complete" : void 0
			}, [W(F(f(t)[0]), 1), f(t)[1] ? (Z(), K("span", ks, F(f(t)[1]), 1)) : U("", !0)], 8, Os))], 2))), 128))], 8, Es)
		], 16));
	}
}), js = ["aria-valuemax", "aria-valuenow"], Ms = /* @__PURE__ */ q({
	__name: "PageScrubber",
	props: {
		index: {},
		total: {}
	},
	emits: ["seek"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = P(null), a = P(-1), o = V(() => a.value >= 0 ? a.value : n.index), s = V(() => `${(n.total > 1 ? o.value / (n.total - 1) * 100 : 0).toFixed(2)}%`);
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
			class: N(["stgal-scrubber", { "is-dragging": a.value >= 0 }]),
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
				style: I({ width: s.value })
			}, null, 4),
			J("div", {
				class: "stgal-scrubber-knob",
				style: I({ left: s.value })
			}, null, 4),
			J("div", {
				class: "stgal-scrubber-tip",
				style: I({ left: s.value })
			}, F(o.value + 1) + " / " + F(e.total), 5)
		], 42, js));
	}
}), Ns = [
	"data-stgal-avatar",
	"data-stgal-user-side",
	"data-stgal-mood-size",
	"data-stgal-edge"
], Ps = { class: "stgal-log-list" }, Fs = {
	key: 0,
	class: "stgal-log-scene"
}, Is = [
	"data-read",
	"data-stgal-step",
	"onClick"
], Ls = {
	key: 0,
	class: "stgal-log-cut"
}, Rs = { class: "stgal-log-body" }, zs = {
	key: 0,
	class: "stgal-log-chip"
}, Bs = ["data-igs-typewriter"], Vs = {
	key: 0,
	class: "stgal-type-rest",
	"aria-hidden": "true"
}, Hs = {
	key: 0,
	class: "stgal-log-generating",
	role: "status"
}, Us = /* @__PURE__ */ q({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = en(Xa).ctx, r = n.playback, i = V(() => (aa.value, n.settings.reader)), a = V(() => De(t.store.steps.value, t.store.cursor.value, t.store.isStepRead, (e) => t.store.assets.moodGroup(e))), o = V(() => ct(t.store.steps.value, t.store.cursor.value, i.value.perTap)), s = (e) => e.step.index >= o.value && e.step.index <= t.store.cursor.value, c = (e) => !!e.speaker && !e.cont && (!e.step.isUser || i.value.userAvatar);
		function l(e) {
			let n = t.store.spriteUrl(e.speaker), r = { "--stgal-log-hue": A(e.speaker) };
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
		let h = P(null);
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
			onClick: n[0] ||= (e) => M(r).advance()
		}, [
			Qt(ds, {
				store: e.store,
				variant: "adv"
			}, null, 8, ["store"]),
			n[1] ||= J("div", {
				class: "stgal-log-veil",
				"aria-hidden": "true"
			}, null, -1),
			i.value.scrubber && f.value.length > 1 ? (Z(), X(Ms, {
				key: 0,
				index: p.value,
				total: f.value.length,
				onSeek: m
			}, null, 8, ["index", "total"])) : U("", !0),
			J("div", {
				ref_key: "scrollEl",
				ref: h,
				class: "stgal-log-scroll"
			}, [J("div", Ps, [(Z(!0), K(Y, null, z(a.value, (t) => (Z(), K(Y, { key: t.step.index }, [t.scene ? (Z(), K("div", Fs, F(t.scene), 1)) : U("", !0), J("div", {
				class: N(["stgal-log-row", {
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
				class: N(["stgal-log-av", { "stgal-log-av-letter": !e.store.spriteUrl(t.speaker) }]),
				style: I(l(t)),
				"aria-hidden": "true"
			}, [e.store.spriteUrl(t.speaker) ? (Z(), K("span", Ls)) : (Z(), K(Y, { key: 1 }, [W(F(t.speaker.slice(0, 1)), 1)], 64))], 6)) : U("", !0), J("div", Rs, [t.speaker && !t.cont ? (Z(), K("span", {
				key: 0,
				class: "stgal-log-name",
				style: I({ "--stgal-log-hue": M(A)(t.speaker) })
			}, [J("b", null, F(t.speaker), 1), i.value.chip && t.mood ? (Z(), K("span", zs, F(t.mood), 1)) : U("", !0)], 4)) : U("", !0), t.step.event.kind === "image" ? (Z(), X(mo, {
				key: 1,
				store: e.store,
				step: t.step,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.step.event.kind === "item" ? (Z(), X(To, {
				key: 2,
				item: t.step.event,
				variant: "inline"
			}, null, 8, ["item"])) : t.step.event.kind === "challenge" ? (Z(), X(Fo, {
				key: 3,
				challenge: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["challenge", "floor"])) : t.step.event.kind === "mahjong" ? (Z(), X(Uo, {
				key: 4,
				mahjong: t.step.event,
				floor: t.step.floor,
				variant: "inline"
			}, null, 8, ["mahjong", "floor"])) : (Z(), K("span", {
				key: 5,
				class: "stgal-log-text",
				"data-igs-typewriter": t.step.index === e.store.cursor.value ? M(r).isTyping.value ? "running" : "complete" : void 0
			}, [W(F(u(t)[0]), 1), u(t)[1] ? (Z(), K("span", Vs, F(u(t)[1]), 1)) : U("", !0)], 8, Bs))])], 10, Is)], 64))), 128)), e.store.generating.value && e.store.atEnd.value ? (Z(), K("div", Hs, "生成中…")) : U("", !0)])], 512)
		], 8, Ns));
	}
});
// src/ui/playback-panel.ts
function Ws(e, t, n, r) {
	return `<div class="stgal-settings-row"><span>${t}</span><select class="text_pole" data-stgal-play="${e}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${t}</option>`).join("")}</select></div>`;
}
function Gs() {
	let e = Ea.value, t = Ra.map((e) => `<tr><td>${e.keysLabel ?? e.keys.map(Va).join(" / ")}</td><td>${e.label}</td></tr>`).join("");
	return `
        <b>播放</b>
        ${Ws("typeSpeed", "打字速度", ga, e.typeSpeed)}
        ${Ws("autoSpeed", "自动播放速度", va, e.autoSpeed)}
        ${Ws("skipMode", "跳过", ba, e.skipMode)}
        <small>打字中点画面先显示整页；自动播放按句子长短等待，到最新楼或 AI 生成中暂停；跳过只跳已读时停在第一个未读页。这三项只存在这台浏览器。</small>
        <details>
            <summary>快捷键</summary>
            <table class="stgal-shortcut-table"><tbody>${t}</tbody></table>
            <small>焦点在输入框里时快捷键不生效；不占用 Ctrl / Alt 组合。</small>
        </details>
    `;
}
function Ks(e) {
	e.addEventListener("change", (e) => {
		let t = e.target, n = t.dataset.stgalPlay;
		n && Da({ [n]: t.value });
	});
}
// src/ui/choice-panel.ts
var qs = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function Js(e) {
	let t = e.choices, n = re.map((e) => `<option value="${e}" ${e === t.fontSize ? "selected" : ""}>${e}px</option>`).join(""), r = (e, n) => `<option value="${e}" ${t.clickAction === e ? "selected" : ""}>${n}</option>`, i = (e, n) => `<option value="${e}" ${t.position === e ? "selected" : ""}>${n}</option>`, a = (e, n) => `<label class="checkbox_label"><input type="checkbox" data-stgal-choice="${e}" ${t[e] ? "checked" : ""}><span>${n}</span></label>`;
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
            <textarea class="text_pole" rows="3" data-stgal-choice="quickActions" placeholder="观察四周&#10;离开这里">${qs(t.quickActions.join("\n"))}</textarea>
        </label>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。装了数据库插件且有「选项 / 选项表 / 行动选项 / 检定建议表」时以表为准；检定建议表的骰子命令经骰子系统判定。</small>
    `;
}
function Ys(e, t, n) {
	t.choices = _({
		...t.choices,
		...n
	}), j(e), ia.value++;
}
function Xs(e, t, n) {
	e.addEventListener("change", (e) => {
		let r = e.target, i = r.dataset.stgalChoice;
		i === "bodyFallback" || i === "widthFollowsText" || i === "itemButton" ? Ys(t, n, { [i]: r.checked }) : i === "clickAction" ? Ys(t, n, { clickAction: r.value }) : i === "fontSize" ? Ys(t, n, { fontSize: Number(r.value) }) : i === "position" ? Ys(t, n, { position: r.value }) : i === "quickActions" && (Ys(t, n, { quickActions: pe(r.value) }), r.value = n.choices.quickActions.join("\n"));
	});
}
// src/ui/stage-panel.ts
var Zs = [
	["breathing", "说话人呼吸"],
	["castBreathing", "陪衬呼吸（按角色错开节奏）"],
	["castLean", "陪衬朝说话人微倾"],
	["speakBounce", "说话轻弹"],
	["enterExit", "入场 / 退场"],
	["emotionFade", "换表情时交叉淡化"]
];
function Qs(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function $s(e, t, n) {
	return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${e} ${n ? "checked" : ""}><span>${t}</span></label>`;
}
function ec(t, n = !0) {
	let r = e(t.sprite, t.scene);
	return [...Qe, ...r === "custom" ? ["custom"] : []].map((e) => `<option value="${e}" ${n && e === r ? "selected" : ""}>${Be[e]}</option>`).join("");
}
function tc(e) {
	let t = e.transition, n = [["off", "关"], ...he.map((e) => [e, g[e]])].map(([e, n]) => `<option value="${e}" ${(t.enabled ? t.effect : "off") === e ? "selected" : ""}>${n}</option>`).join(""), r = x.map((e) => `<option value="${e}" ${t.speed === e ? "selected" : ""}>${ot[e]}</option>`).join(""), i = e.grade, a = He.map((e) => `<option value="${e}" ${i.strength === e ? "selected" : ""}>${Ce[e]}</option>`).join("");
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
            ${$s("data-stgal-scene=\"titleCard\"", "过场标题卡（换场时报幕，点击或推进可提前收起）", e.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${$s("data-stgal-scene=\"titleOnLocation\"", "换地点时显示", e.titleCard.onLocation)}
                ${$s("data-stgal-scene=\"titleOnTime\"", "时间变化时显示", e.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${$s("data-stgal-grade=\"enabled\"", "<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）", i.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${a}</select>
            </div>
            ${$s("data-stgal-grade=\"night\"", "夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）", i.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}
function nc(e) {
	let n = e.sprite, r = Pe.map((e) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${at[e]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${e}" value="${Qs(n.actions.words[e].join("，"))}">
        </div>`).join("");
	return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>世界观</span>
            <select class="text_pole" data-stgal-stage="worldview">${Ke.map((n) => `<option value="${n}" ${e.worldview === n ? "selected" : ""}>${t[n]}</option>`).join("")}</select>
        </div>
        <small class="stgal-settings-hint">故事发生的时代 / 题材：换过场标题卡与物品卡的样子（古代出宣纸竖幅），并告诉模型用这个时代的说法。角色卡或图包清单写了世界观时以它们为准，这里是都没写时用的。</small>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${ec(e)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${Zs.map(([e, t]) => $s(`data-stgal-sprite-motion="${e}"`, t, n.motion[e])).join("")}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${$s("data-stgal-sprite=\"actions\"", "<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）", n.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${r}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${$s("data-stgal-sprite=\"plantFeet\"", "贴脚（立绘底部有透明边时，让脚落到画面底边）", n.plantFeet)}
        ${tc(e.scene)}
    `;
}
function rc(e, t, n) {
	n.sprite && (t.sprite = yt(n.sprite)), n.scene && (t.scene = ve(n.scene)), n.worldview !== void 0 && (t.worldview = Ue(n.worldview), br(e, t)), j(e), ra.value++;
}
function ic(t, n, r) {
	let i = () => {
		t.innerHTML = nc(r);
	}, a = (e, t = !1) => {
		rc(n, r, e), t ? i() : o();
	}, o = () => {
		let n = t.querySelector("[data-stgal-stage=\"preset\"]");
		n && (n.innerHTML = ec(r, !1), n.value = e(r.sprite, r.scene));
	};
	t.addEventListener("change", (e) => {
		let t = e.target, n = r.sprite, i = r.scene;
		if (t.dataset.stgalStage === "worldview") {
			a({ worldview: t.value });
			return;
		}
		if (t.dataset.stgalStage === "preset") {
			if (t.value !== "custom") {
				let e = t.value;
				a({
					sprite: Le(n, e),
					scene: b(i, e)
				}, !0);
			}
			return;
		}
		let o = t.dataset.stgalScene;
		if (o === "effect") {
			let e = t.value;
			return a({ scene: {
				...i,
				transition: e === "off" ? {
					...i.transition,
					enabled: !1
				} : {
					...i.transition,
					enabled: !0,
					effect: e
				}
			} });
		}
		if (o === "speed") return a({ scene: {
			...i,
			transition: {
				...i.transition,
				speed: t.value
			}
		} });
		if (o === "titleCard" || o === "titleOnLocation" || o === "titleOnTime") {
			let e = {
				titleCard: "enabled",
				titleOnLocation: "onLocation",
				titleOnTime: "onTime"
			}[o];
			return a({ scene: {
				...i,
				titleCard: {
					...i.titleCard,
					[e]: t.checked
				}
			} });
		}
		let s = t.dataset.stgalGrade;
		if (s === "enabled" || s === "night") return a({ scene: {
			...i,
			grade: {
				...i.grade,
				[s]: t.checked
			}
		} });
		if (s === "strength") return a({ scene: {
			...i,
			grade: {
				...i.grade,
				strength: t.value
			}
		} });
		let c = t.dataset.stgalSpriteMotion;
		if (c) return a({ sprite: {
			...n,
			motion: {
				...n.motion,
				[c]: t.checked
			}
		} });
		if (t.dataset.stgalSprite === "actions") return a({ sprite: {
			...n,
			actions: {
				...n.actions,
				enabled: t.checked
			}
		} });
		if (t.dataset.stgalSprite === "plantFeet") return a({ sprite: {
			...n,
			plantFeet: t.checked
		} });
		let l = t.dataset.stgalSpriteWords;
		if (l) {
			let e = {
				...n.actions.words,
				[l]: p(t.value)
			};
			a({ sprite: {
				...n,
				actions: {
					...n.actions,
					words: e
				}
			} }), t.value = r.sprite.actions.words[l].join("，");
		}
	}), t.addEventListener("click", (e) => {
		if (!e.target.closest("[data-stgal-sprite-words-reset]")) return;
		let n = r.sprite;
		a({ sprite: {
			...n,
			actions: {
				...n.actions,
				words: gt()
			}
		} }, !0), t.querySelector("details")?.setAttribute("open", "");
	});
}
// src/ui/draw-panel.ts
function ac(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function oc(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${ac(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${ac(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${ac(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${ac(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function sc(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of ln()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : ac(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = _n();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = fn(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${ac(e.version)} 可用 · 白名单 ${ac(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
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
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${ac(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = $e({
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
			let r = await xn(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && zt(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${ac(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), dn(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = $e({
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
var cc = {
	tolerance: 40,
	feather: !0
};
function lc(e, t, n) {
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
function uc(e, t, n, r = cc) {
	let [i, a, o] = lc(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function dc(e, t = cc) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return uc(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function fc(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function pc(e, t, n, r, i, a, o) {
	let s = it(t, n), c = await mn(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: Ie(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await dc(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var mc = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, hc = { class: "stgal-studio-head" }, gc = { class: "stgal-studio-card" }, _c = { class: "stgal-studio-form" }, vc = { class: "stgal-studio-row" }, yc = ["value"], bc = ["value"], xc = { class: "stgal-studio-row" }, Sc = { class: "stgal-studio-row stgal-studio-row-top" }, Cc = { class: "stgal-studio-row" }, wc = { class: "stgal-studio-row" }, Tc = ["disabled"], Ec = { class: "stgal-studio-row" }, Dc = ["disabled"], Oc = { class: "stgal-studio-moods" }, kc = ["value"], Ac = { class: "stgal-studio-actions" }, jc = ["disabled"], Mc = ["disabled"], Nc = ["disabled"], Pc = { "data-stgal-studio-mode": "" }, Fc = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Ic = { class: "stgal-studio-grid" }, Lc = ["data-stgal-studio-cell", "data-stgal-studio-state"], Rc = { class: "stgal-studio-thumb" }, zc = ["src", "alt"], Bc = { key: 1 }, Vc = {
	key: 2,
	class: "stgal-studio-error"
}, Hc = { key: 3 }, Uc = { class: "stgal-studio-cell-bar" }, Wc = { key: 0 }, Gc = ["onUpdate:modelValue"], Kc = ["disabled", "onClick"], qc = "平和", Jc = /* @__PURE__ */ q({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = cr(n.host)[0] ?? "", a = n.settings.studio, o = P(a.dna[0]?.name ?? ""), s = At(structuredClone(a.dna[0] ?? Ze(""))), c = P([...a.moods]), l = At(/* @__PURE__ */ new Map()), u = P(!1), d = P(""), f = P(null), p = P(""), m = null, h = (e) => {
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
			let e = ze(s);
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
			Object.assign(s, structuredClone(t ?? Ze(""))), o.value = t?.name ?? "", y();
		}
		function x() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function ee() {
			let e = await yn(n.settings);
			f.value = e ? e.img2img : null, p.value = e?.label ?? "";
		}
		let S = V(() => f.value === null ? "没有可用的出图通道" : f.value ? `图生图差分（${p.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${p.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function C(e) {
			let t = l.get(qc);
			return t?.state === "done" && t.raw && t.key === fc(e) ? t.raw : null;
		}
		async function te(e, t) {
			let r = h(e);
			r.state = "running", r.error = "";
			try {
				let i = ze(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== qc && f.value ? C(i) : null;
				if (e !== qc && f.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await pc(n.settings, i, e, t, o, m?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: fc(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function w(e, t) {
			if (_.value) {
				v(), u.value = !0, d.value = "", m = new AbortController();
				try {
					await ee();
					for (let n of e) if (m.signal.aborted || (await te(n, t(n)), n === qc && f.value && h(n).state !== "done")) break;
				} finally {
					u.value = !1, m = null;
				}
			}
		}
		let T = () => w([qc], () => 0);
		function E() {
			let e = ze(s), t = c.value.filter((e) => e !== qc && h(e).state !== "done");
			return w(!e || !C(e) || c.value.includes(qc) && h(qc).state !== "done" ? [qc, ...t] : t, () => 0);
		}
		async function D(e) {
			await w([e], () => h(e).attempt + 1), e === qc && f.value && [...l].some(([e, t]) => e !== qc && t.state === "done") && (d.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ne = () => m?.abort();
		async function O() {
			if (!u.value && i && g.value.length) {
				v(), u.value = !0;
				try {
					let e = g.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await Nt(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return G(c, () => {
			a.moods = [...c.value], j(n.host);
		}), Xt(() => void ee()), tn(() => {
			m?.abort(), y();
		}), (t, n) => (Z(), K("div", mc, [
			J("header", hc, [
				n[15] ||= J("b", null, "立绘工坊", -1),
				J("span", gc, "写入角色卡：" + F(M(i) || "（未打开角色聊天）"), 1),
				J("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			J("section", _c, [
				J("div", vc, [n[17] ||= J("label", null, "已存角色", -1), J("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => b(e.target.value)
				}, [n[16] ||= J("option", { value: "" }, "（新角色）", -1), (Z(!0), K(Y, null, z(M(a).dna, (e) => (Z(), K("option", {
					key: e.name,
					value: e.name
				}, F(e.name), 9, bc))), 128))], 40, yc)]),
				J("div", xc, [n[18] ||= J("label", null, "角色名", -1), B(J("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[L, s.name]])]),
				J("div", Sc, [n[19] ||= J("label", null, "外观标签", -1), B(J("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[L, s.appearance]])]),
				J("div", Cc, [n[20] ||= J("label", null, "负面词", -1), B(J("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[L, s.negativePrompt]])]),
				J("div", wc, [
					n[21] ||= J("label", null, "尺寸", -1),
					B(J("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						L,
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
						L,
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
						L,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					J("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: x
					}, "🎲", 8, Tc)
				]),
				J("div", Ec, [
					J("label", null, [B(J("input", {
						"onUpdate:modelValue": n[8] ||= (e) => M(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => M(j)(e.host)
					}, null, 544), [[Wt, M(a).cutout]]), n[24] ||= W(" 抠除纯色背景", -1)]),
					n[25] ||= J("label", null, "容差", -1),
					B(J("input", {
						"onUpdate:modelValue": n[10] ||= (e) => M(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => M(j)(e.host)
					}, null, 544), [[
						L,
						M(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= J("label", null, "差分强度", -1),
					B(J("input", {
						"onUpdate:modelValue": n[12] ||= (e) => M(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: f.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => M(j)(e.host)
					}, null, 40, Dc), [[
						L,
						M(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				J("div", Oc, [(Z(!0), K(Y, null, z(M(Ne), (e) => (Z(), K("label", { key: e }, [B(J("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, kc), [[Wt, c.value]]), W(" " + F(e), 1)]))), 128))]),
				J("div", Ac, [
					J("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "base",
						onClick: T
					}, "试画底图（平和）", 8, jc),
					J("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "all",
						onClick: E
					}, "批量生成所选表情", 8, Mc),
					u.value ? (Z(), K("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ne
					}, "停止")) : U("", !0),
					J("button", {
						type: "button",
						disabled: u.value || !M(i) || !g.value.length,
						"data-stgal-studio-action": "commit",
						onClick: O
					}, " 写入图包（" + F(g.value.length) + "） ", 9, Nc)
				]),
				J("small", Pc, F(S.value), 1),
				d.value ? (Z(), K("div", Fc, F(d.value), 1)) : U("", !0)
			]),
			J("section", Ic, [(Z(!0), K(Y, null, z(c.value, (e) => (Z(), K("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": h(e).state
			}, [J("div", Rc, [h(e).url ? (Z(), K("img", {
				key: 0,
				src: h(e).url,
				alt: e
			}, null, 8, zc)) : h(e).state === "running" ? (Z(), K("span", Bc, "出图中…")) : h(e).state === "error" ? (Z(), K("span", Vc, F(h(e).error), 1)) : (Z(), K("span", Hc, "未生成"))]), J("div", Uc, [
				J("b", null, F(e), 1),
				h(e).state === "done" ? (Z(), K("label", Wc, [B(J("input", {
					"onUpdate:modelValue": (t) => h(e).keep = t,
					type: "checkbox"
				}, null, 8, Gc), [[Wt, h(e).keep]]), n[27] ||= W(" 保留", -1)])) : U("", !0),
				J("button", {
					type: "button",
					disabled: !_.value,
					title: "换种子重画这一张",
					onClick: (t) => D(e)
				}, "↻", 8, Kc)
			])], 8, Lc))), 128))])
		]));
	}
}), Yc = "data-stgal-select-native", Xc = "(max-width: 640px)", Zc = 0, Qc = /* @__PURE__ */ new WeakMap(), $c = /* @__PURE__ */ new WeakSet();
function el(e, t, n, r) {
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
var tl = "<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 4.5 6 8l3.5-3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";
function nl(e) {
	if (Qc.has(e) || e.multiple) return;
	let t = !!e.closest(".igs-bar-skin"), n = document.createElement("button");
	n.type = "button", n.className = t ? "stgal-select-btn stgal-select-btn-icon" : "stgal-select-btn", n.setAttribute("aria-haspopup", "listbox"), n.setAttribute("aria-expanded", "false");
	let r = document.createElement("span");
	r.className = "stgal-select-label", n.append(r), t || n.insertAdjacentHTML("beforeend", `<span class="stgal-select-chevron">${tl}</span>`);
	let i = e.getAttribute("aria-label") ?? e.title;
	i && n.setAttribute("aria-label", i), e.title && (n.title = e.title);
	let a = () => {
		let t = e.selectedOptions[0];
		r.textContent = t?.textContent?.trim() ?? "", n.disabled = e.disabled, ol?.entry.select === e && ol.render();
	}, o = {
		select: e,
		button: n,
		label: r,
		sync: a
	};
	Qc.set(e, o), e.setAttribute(Yc, ""), e.tabIndex = -1, e.setAttribute("aria-hidden", "true"), e.after(n), el(e, HTMLSelectElement.prototype, "value", a), el(e, HTMLSelectElement.prototype, "selectedIndex", a);
	let s = () => {
		for (let t of e.options) $c.has(t) || ($c.add(t), el(t, HTMLOptionElement.prototype, "selected", a));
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
	}), n.addEventListener("click", () => ol?.entry === o ? ul() : cl(o)), n.addEventListener("keydown", (e) => ml(e, o)), a();
}
function rl(e) {
	return e.closest("#stgal-root, #stgal-studio-root, #stgal-gallery-root, #stgal-profile-root") ?? document.body;
}
function il(e) {
	return !e || e === "transparent" || /rgba\([^)]*,\s*0\)$/.test(e);
}
function al(e) {
	let t = getComputedStyle(e), n = t.getPropertyValue("--ix-plate").trim() || t.getPropertyValue("--igs-bar-plate").trim();
	if (!n) for (let t = e.parentElement; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (!il(e)) {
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
var ol = null;
function sl(e) {
	return [...e.options].flatMap((e, t) => e.disabled ? [] : [t]);
}
function cl(e) {
	ul();
	let { select: t, button: n } = e;
	if (t.disabled || !t.options.length) return;
	let r = window.matchMedia(Xc).matches, i = `stgal-select-${++Zc}`, a = document.createElement("div");
	a.className = r ? "stgal-select-pop is-sheet" : "stgal-select-pop";
	for (let [e, t] of Object.entries(al(n))) a.style.setProperty(e, t);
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
	ol = l, l.render();
	let u = rl(n);
	c && u.append(c), u.append(a), n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-controls", i), ll(a, n, r), fl(o), a.addEventListener("mousedown", (e) => e.preventDefault()), a.addEventListener("click", (t) => {
		let n = t.target.closest(".stgal-select-option");
		n && n.getAttribute("aria-disabled") !== "true" && dl(e, Number(n.dataset.index));
	});
	let d = (e) => {
		let t = e.target;
		!a.contains(t) && !n.contains(t) && ul();
	}, f = (e) => {
		a.contains(e.target) || ul();
	}, p = () => ul();
	document.addEventListener("pointerdown", d, !0), document.addEventListener("scroll", f, !0), window.addEventListener("resize", p), c?.addEventListener("click", () => ul()), l.cleanup = () => {
		document.removeEventListener("pointerdown", d, !0), document.removeEventListener("scroll", f, !0), window.removeEventListener("resize", p), c?.remove(), a.remove(), n.setAttribute("aria-expanded", "false"), n.removeAttribute("aria-activedescendant"), n.removeAttribute("aria-controls");
	};
}
function ll(e, t, n) {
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
function ul() {
	let e = ol;
	ol = null, e?.cleanup();
}
function dl(e, t) {
	let { select: n, button: r } = e;
	ul(), r.focus({ preventScroll: !0 }), t < 0 || t === n.selectedIndex || (n.selectedIndex = t, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function fl(e) {
	let t = e.querySelector(".is-active");
	if (!t) return;
	let n = t.offsetTop - e.offsetTop;
	n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
function pl(e, t) {
	e.active = t, e.render(), fl(e.list);
}
function ml(e, t) {
	if (e.key === "Tab") {
		ul();
		return;
	}
	let n = ol?.entry === t ? ol : null, r = sl(t.select);
	if (!n) {
		[
			"ArrowDown",
			"ArrowUp",
			"Enter",
			" "
		].includes(e.key) && (e.preventDefault(), e.stopPropagation(), cl(t));
		return;
	}
	if (e.stopPropagation(), !r.length) return;
	let i = (e) => Math.max(0, r.indexOf(e));
	switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), pl(n, r[Math.min(r.length - 1, i(n.active) + +!!r.includes(n.active))]);
			return;
		case "ArrowUp":
			e.preventDefault(), pl(n, r[Math.max(0, i(n.active) - 1)]);
			return;
		case "Home":
			e.preventDefault(), pl(n, r[0]);
			return;
		case "End":
			e.preventDefault(), pl(n, r[r.length - 1]);
			return;
		case "Enter":
		case " ":
			e.preventDefault(), dl(t, n.active);
			return;
		case "Escape":
			e.preventDefault(), ul();
			return;
	}
	if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
		let i = e.key.toLowerCase(), a = t.select.options, o = [...r.filter((e) => e > n.active), ...r.filter((e) => e <= n.active)].find((e) => a[e].textContent?.trim().toLowerCase().startsWith(i));
		o !== void 0 && pl(n, o);
	}
}
var hl = /* @__PURE__ */ new WeakSet();
function gl(e) {
	if (hl.has(e)) return;
	hl.add(e);
	let t = () => {
		let t = Number(e.min || 0), n = Number(e.max || 100), r = n > t ? (Number(e.value) - t) / (n - t) * 100 : 0;
		e.style.setProperty("--stgal-range-pct", `${Math.max(0, Math.min(100, r))}%`);
	};
	el(e, HTMLInputElement.prototype, "value", t), e.addEventListener("input", t), e.addEventListener("change", t), t();
}
function _l(e) {
	e instanceof HTMLSelectElement ? nl(e) : e instanceof HTMLInputElement && e.type === "range" && gl(e), e.querySelectorAll?.("select").forEach((e) => nl(e)), e.querySelectorAll?.("input[type=\"range\"]").forEach((e) => gl(e));
}
function vl(e) {
	_l(e);
	let t = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof Element && _l(e);
		}), t.removedNodes.forEach((e) => {
			if (!(e instanceof Element)) return;
			let t = e instanceof HTMLSelectElement ? [e] : [...e.querySelectorAll("select")];
			for (let e of t) e.isConnected || Qc.get(e)?.button.remove();
		});
		ol && !ol.entry.select.isConnected && ul();
	});
	return t.observe(e, {
		childList: !0,
		subtree: !0
	}), () => {
		t.disconnect(), ol && e.contains(ol.entry.button) && ul();
	};
}
// src/ui/studio-root.ts
var yl = "stgal-studio-root", bl = null, xl = null;
function Sl(e, t) {
	if (bl) return;
	let n = document.createElement("div");
	n.id = yl, n.className = "stgal-studio-overlay", qt().appendChild(n), bl = Bt(Jc, {
		host: e,
		settings: t,
		onClose: Cl
	}), bl.mount(n), xl = vl(n);
}
function Cl() {
	xl?.(), xl = null, bl?.unmount(), bl = null, document.getElementById(yl)?.remove();
}
// src/ui/settings/sections.ts
function wl(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Tl(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function El(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Dl(e, t, n, r) {
	return `<select class="text_pole" ${e}="${t}">${n.map(([e, t]) => `<option value="${e}" ${e === r ? "selected" : ""}>${wl(t)}</option>`).join("")}</select>`;
}
var Ol = [
	["adv", "ADV（对话框）"],
	["nvl", "舞台（NVL）"],
	["log", "纵向阅读"]
];
function kl(e) {
	return `
        <div class="stgal-settings-row">
            <span>演出布局</span>
            ${Dl("data-stgal", "layout", Ol, e)}
        </div>
    `;
}
function Al(e, t) {
	e.querySelector("[data-stgal=\"layout\"]")?.addEventListener("change", (e) => {
		t(e.target.value);
	});
}
function jl(e) {
	let t = e.reader, n = Array.from({ length: 5 }, (e, t) => {
		let n = String(1 + t);
		return [n, `${n} 页`];
	}), r = Se.map((e) => [String(e), `${e}%`]);
	return `
        <div class="stgal-settings-row">
            <span>演出窗口</span>
            ${Dl("data-stgal-reader", "window", we, t.window)}
        </div>
        <small class="stgal-settings-hint">浮窗：拖顶栏移动、拖四角改大小，位置大小记在本机。工具栏的「全屏」按钮（Shift+回车）在哪种窗口里都能用。</small>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="autoLog" ${t.autoLog ? "checked" : ""}><span>窄屏自动纵向（画面宽 ≤ 640 时用纵向阅读，变宽后回到上面选的布局）</span></label>
        <div class="stgal-settings-row">
            <span>纵向每次出</span>
            ${Dl("data-stgal-reader", "perTap", n, String(t.perTap))}
        </div>
        <small class="stgal-settings-hint">一次出多页时逐页打字、一页打完再出下一页；选 1 页即旧版的「连续播放：关」。</small>
        <div class="stgal-settings-row">
            <span>纵向底纱高度</span>
            ${Dl("data-stgal-reader", "veil", r, String(t.veil))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向底纱浓度</span>
            ${Dl("data-stgal-reader", "density", r, String(t.density))}
        </div>
        <div class="stgal-settings-row">
            <span>纵向头像样式</span>
            ${Dl("data-stgal-reader", "avatarStyle", Nl("avatarStyle"), t.avatarStyle)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向离边距离</span>
            ${Dl("data-stgal-reader", "edge", Nl("edge"), t.edge)}
        </div>
        <div class="stgal-settings-row">
            <span>纵向 User 位置</span>
            ${Dl("data-stgal-reader", "userSide", Nl("userSide"), t.userSide)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="userAvatar" ${t.userAvatar ? "checked" : ""}><span>纵向显示 User 头像</span></label>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="chip" ${t.chip ? "checked" : ""}><span>纵向名字后显示情绪</span></label>
        <div class="stgal-settings-row">
            <span>纵向情绪大小</span>
            ${Dl("data-stgal-reader", "moodSize", Nl("moodSize"), t.moodSize)}
        </div>
        <label class="checkbox_label"><input type="checkbox" data-stgal-reader="scrubber" ${t.scrubber ? "checked" : ""}><span>纵向页码进度条（顶部一条，拖到本楼哪页就跳到哪页）</span></label>
        <small class="stgal-settings-hint">头像描边与底色、情绪胶囊的样子跟着皮肤。出字方式与速度在「播放」分区的打字机里调。</small>
    `;
}
var Ml = {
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
function Nl(e) {
	let t = Ml[e];
	return Ve[e].map((e) => [e, t[e]]);
}
var Pl = /* @__PURE__ */ new Set([
	"perTap",
	"veil",
	"density"
]);
function Fl(e, t, n) {
	e.querySelectorAll("[data-stgal-reader]").forEach((e) => {
		e.addEventListener("change", () => {
			let r = e.dataset.stgalReader, i = e instanceof HTMLInputElement && e.type === "checkbox" ? e.checked : Pl.has(r) ? Number(e.value) : e.value;
			n.reader = $e({
				...n,
				reader: {
					...n.reader,
					[r]: i
				}
			}).reader, j(t), aa.value++;
		});
	});
}
var Il = {
	solid: "清晰（实色）",
	blur: "模糊（毛玻璃，浮在画面上）",
	off: "关闭（无底板，浮在画面上）"
}, Ll = {
	split: "顶栏 + 对话框下",
	top: "全在顶栏",
	dialog: "除设置外全放对话框下"
}, Rl = {
	auto: "自动（手机居中、电脑靠左）",
	left: "靠左",
	center: "居中",
	right: "靠右"
};
function zl(e, t, n, r) {
	return `
        <div class="stgal-settings-row" data-stgal-tb-row="${e}">
            <span>${t}</span>
            <input type="color" data-stgal-tb="${e}" value="${n || "#ffffff"}" ${n ? "" : "data-unset"}>
            <span class="stgal-settings-hint" data-stgal-tb-out="${e}">${n ? wl(n) : r}</span>
            <button type="button" class="menu_button" data-stgal-tb-clear="${e}" ${n ? "" : "disabled"}>跟随</button>
        </div>`;
}
function Bl(e) {
	let t = e.toolbar;
	return `
        <div class="stgal-settings-head"><b>工具栏</b><button type="button" class="menu_button" data-stgal-tb-reset>恢复默认</button></div>
        <div class="stgal-settings-row">
            <span>底板样式</span>
            ${Dl("data-stgal-tb", "plate", r.map((e) => [e, Il[e]]), t.plate)}
        </div>
        ${zl("toolbarColor", "工具栏颜色", t.toolbarColor, "跟随皮肤")}
        <div class="stgal-settings-row">
            <span>按钮分布</span>
            ${Dl("data-stgal-tb", "split", Ge.map((e) => [e, Ll[e]]), t.split)}
        </div>
        <div data-stgal-tb-dialog ${t.split === "top" ? "hidden" : ""}>
            ${zl("dialogBarColor", "对话框下按钮颜色", t.dialogBarColor, "跟随工具栏颜色")}
            <div class="stgal-settings-row">
                <span>对话框下按钮位置</span>
                ${Dl("data-stgal-tb", "dialogBarAlign", O.map((e) => [e, Rl[e]]), t.dialogBarAlign)}
            </div>
        </div>
        <small>底板只作用于顶栏：清晰 = 皮肤对话框底色的实色条；模糊 / 关闭时顶栏浮在画面上。工具栏颜色作用于顶栏按钮；对话框下按钮颜色作用于快捷栏，没设时跟随工具栏颜色。</small>
    `;
}
function Vl(e, t, n) {
	let r = (e) => {
		n.toolbar = y({
			...n.toolbar,
			...e
		}), j(t), na.value++, i();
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
			let t = ie();
			r({
				plate: t.plate,
				toolbarColor: "",
				dialogBarColor: "",
				split: t.split,
				dialogBarAlign: t.dialogBarAlign
			});
			let i = e.querySelector("[data-stgal=\"toolbar\"]") ?? e;
			i.innerHTML = Bl(n);
		}
	});
}
function Hl(e) {
	return `
        <b>提示词</b>
        <div class="stgal-settings-row">
            <span>注入深度</span>
            <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${e.prompt.depth}">
        </div>
        <small>演出标签说明与图包素材清单插在聊天里倒数第几条之后（0 = 最新一条之后）。是否注入在扩展面板里开关。</small>
    `;
}
function Ul(e, t, n) {
	e.querySelector("[data-stgal=\"depth\"]").addEventListener("change", (e) => {
		let r = e.target, i = Number(r.value);
		n.prompt.depth = Number.isInteger(i) && i >= 0 && i <= 100 ? i : 1, r.value = String(n.prompt.depth), j(t), br(t, n);
	});
}
function Wl() {
	return "\n        <b>角色图包（igs-character-card）</b>\n        <div class=\"stgal-pack-list\" data-stgal=\"packs\"><small>读取中…</small></div>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import\">导入图包 .zip</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"studio\">立绘工坊</button>\n        </div>\n        <input type=\"file\" accept=\".zip,application/zip\" data-stgal=\"file\" hidden>\n        <small>图包按角色卡名匹配：打开同名角色卡的聊天即可使用。立绘工坊画好的立绘也写进图包。</small>\n        <hr>\n        <b>默认背景</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"default-bg\"></button>\n        </div>\n        <small data-stgal=\"default-bg-hint\"></small>\n    ";
}
function Gl(e, t) {
	e.querySelector("[data-stgal=\"default-bg\"]").textContent = t ? "移除默认背景" : "加入默认背景", e.querySelector("[data-stgal=\"default-bg-hint\"]").textContent = t ? `已加入内置的 ${ir.length} 个场景（现代 ${ir.filter((e) => !e.ancient).length}、古风 ${ir.filter((e) => e.ancient).length}），排在你的图包之后：同名的场景以图包为准。古代世界观只用古风组。用到哪张才加载哪张。` : "内置一套背景（现代室内外与古风庭院，按地点词与时段匹配）。没有图包或图包里没有对应场景时用它们；不加入就不占任何东西。";
}
async function Kl(e) {
	let t = qn(new Uint8Array(await e.arrayBuffer()));
	return await It(t), t.characterName;
}
function ql(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal="${t}"]`), i = r("packs");
	async function a() {
		try {
			let e = await Ft();
			i.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${wl(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Tl(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${wl(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			i.innerHTML = `<small>素材库不可用：${wl(String(e?.message ?? e))}</small>`;
		}
	}
	r("studio").addEventListener("click", () => Sl(t, n)), Gl(e, n.defaultBackgrounds), r("default-bg").addEventListener("click", () => {
		n.defaultBackgrounds = !n.defaultBackgrounds, j(t), ra.value++, Gl(e, n.defaultBackgrounds), br(t, n), El("success", n.defaultBackgrounds ? "已加入默认背景。" : "已移除默认背景。");
	});
	let o = r("file");
	r("import").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let e = o.files?.[0];
		if (o.value = "", e) {
			try {
				El("success", `已导入角色卡「${await Kl(e)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				El("error", `导入失败：${e.message}`);
			}
			await a(), br(t, n);
		}
	}), i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await Rt(i), await a(), br(t, n));
	}), a();
	let s = () => void a();
	return window.addEventListener("stgal:packs-changed", s), () => window.removeEventListener("stgal:packs-changed", s);
}
function Jl() {
	return "\n        <b>设置文件</b>\n        <div class=\"stgal-settings-actions\">\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"export-settings\">导出设置</button>\n            <button type=\"button\" class=\"menu_button\" data-stgal=\"import-settings\">导入设置</button>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" data-stgal=\"settings-file\" hidden>\n        <small>导出 ST-GaL 的全部全局设置（含 NovelAI 密钥）为 JSON；导入后立即生效。播放设置与工具栏收起状态只在这台浏览器，不在文件里。</small>\n    ";
}
function Yl(e, t, n) {
	Object.assign(t, $e(n)), j(e), vt(t.theme), Rn(t), ra.value++, br(e, t), window.dispatchEvent(new CustomEvent("stgal:settings-replaced"));
}
function Xl(e, t, n, r) {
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
			Yl(t, n, i.settings), El("success", "设置已导入。"), r();
		} catch (e) {
			El("error", `导入失败：${e.message}`);
		}
	});
}
// src/ui/settings/SettingsOverlay.vue?vue&type=script&setup=true&lang.ts
var Zl = ["data-tab"], Ql = { class: "stgal-ix-bar" }, $l = { class: "stgal-set-main" }, eu = {
	class: "stgal-set-tabs",
	role: "tablist",
	"aria-label": "设置分区"
}, tu = [
	"data-stgal-set-tab",
	"aria-selected",
	"onClick"
], nu = ["data-stgal-set-body"], ru = 640, iu = /* @__PURE__ */ q({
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
		], a = P(null), o = P(null), s = P(typeof window < "u" && window.innerWidth <= ru), c = null, l = null;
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
					t.innerHTML = `<div data-stgal="theme">${$a(a)}</div>${kl(s.chosenLayout.value)}<div data-stgal="reader">${jl(a)}</div>`, to(u(t, "theme"), r, a), Al(t, (e) => s.setLayout(e)), Fl(u(t, "reader"), r, a);
					break;
				case "play":
					t.innerHTML = `<div data-stgal="playback">${Gs()}</div><hr><div data-stgal="choices">${Js(a)}</div>`, Ks(u(t, "playback")), Xs(u(t, "choices"), r, a);
					break;
				case "stage":
					t.innerHTML = `<div data-stgal="stage">${nc(a)}</div>`, ic(u(t, "stage"), r, a);
					break;
				case "toolbar":
					t.innerHTML = `<div data-stgal="toolbar">${Bl(a)}</div>`, Vl(u(t, "toolbar"), r, a);
					break;
				case "draw":
					t.innerHTML = `<div data-stgal="draw">${oc(a)}</div>`, sc(u(t, "draw"), r, a);
					break;
				case "assets":
					t.innerHTML = `<div data-stgal="assets">${Wl()}</div>`, l = ql(u(t, "assets"), r, a);
					break;
				case "modules":
					t.innerHTML = i.map(([e, t]) => `
                <section class="stgal-set-module" data-stgal-set-module="${e}">
                    <b>${t}</b>
                    <div data-stgal="${e}-panel"></div>
                    <small class="stgal-settings-hint stgal-set-module-off">未开启：在酒馆扩展面板 ST-GaL 的「可选模块」里开启。</small>
                </section>`).join(""), Ot();
					break;
				case "data": t.innerHTML = `<div data-stgal="prompt-depth">${Hl(a)}</div><hr><div data-stgal="data">${Jl()}</div>`, Ul(t, r, a), Xl(t, r, a, () => {
					na.value++, d("data");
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
		return G(() => Q.value.tab, (e) => void H(() => d(e))), Xt(() => {
			if (d(Q.value.tab), H(() => a.value?.focus({ preventScroll: !0 })), a.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = a.value?.clientWidth ?? 0;
					e > 0 && (s.value = e <= ru);
				};
				e(), c = new ResizeObserver(e), c.observe(a.value);
			}
		}), tn(() => {
			l?.(), c?.disconnect();
		}), (e, t) => (Z(), K("div", {
			class: "stgal-ix-overlay stgal-set-overlay",
			"data-stgal-settings-overlay": "",
			onClick: [t[1] ||= R((e) => r("close"), ["self"]), t[2] ||= R(() => {}, ["stop"])]
		}, [J("section", {
			id: "stgal-settings",
			ref_key: "panelEl",
			ref: a,
			class: N(["stgal-ix-panel stgal-set-panel", { "is-narrow": s.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "设置",
			tabindex: "-1",
			"data-tab": M(Q).tab
		}, [J("header", Ql, [t[3] ||= J("b", { class: "stgal-ix-title" }, "设置", -1), J("button", {
			type: "button",
			class: "stgal-ix-close",
			"aria-label": "关闭设置",
			"data-stgal-settings-close": "",
			onClick: t[0] ||= (e) => r("close")
		}, "×")]), J("div", $l, [J("nav", eu, [(Z(!0), K(Y, null, z(M(ta), ([e, t]) => (Z(), K("button", {
			key: e,
			type: "button",
			role: "tab",
			class: "stgal-set-tab",
			"data-stgal-set-tab": e,
			"aria-selected": M(Q).tab === e,
			onClick: (t) => f(e)
		}, F(t), 9, tu))), 128))]), J("div", {
			ref_key: "bodyEl",
			ref: o,
			class: "stgal-set-body",
			role: "tabpanel",
			"data-stgal-set-body": M(Q).tab
		}, null, 8, nu)])], 10, Zl)]));
	}
}), au = { class: "stgal-resume-label" }, ou = 8e3, su = /* @__PURE__ */ q({
	__name: "ResumeToast",
	props: { store: {} },
	setup(e) {
		let t = e, n = V(() => t.store.resumeOffer.value), r = P(null), i = null;
		function a() {
			i && clearTimeout(i), i = null, document.removeEventListener("pointerdown", o, !0);
		}
		function o(e) {
			r.value && e.target instanceof Node && r.value.contains(e.target) || e.target instanceof Element && e.target.closest("[data-act=\"first-turn\"]") || t.store.dismissResume();
		}
		let s = V(() => t.store.indexTab.value ? null : n.value);
		return G(s, (e) => {
			a(), e && (i = setTimeout(() => t.store.dismissResume(), ou), document.addEventListener("pointerdown", o, !0));
		}, { immediate: !0 }), tn(a), (t, n) => (Z(), X(Gt, { name: "stgal-resume" }, {
			default: Yt(() => [s.value ? (Z(), K("div", {
				key: 0,
				ref_key: "el",
				ref: r,
				class: "stgal-resume",
				role: "status",
				"aria-live": "polite",
				onClick: n[2] ||= R(() => {}, ["stop"])
			}, [
				J("span", au, [
					n[3] ||= W("上次读到", -1),
					J("b", null, "第 " + F(s.value.floor) + " 楼", 1),
					s.value.page > 0 ? (Z(), K(Y, { key: 0 }, [W(" · 第 " + F(s.value.page + 1) + " 页", 1)], 64)) : U("", !0)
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
}), cu = {
	key: 0,
	class: "stgal-notice",
	role: "status",
	"aria-live": "polite",
	"data-stgal-notice": ""
}, lu = /* @__PURE__ */ q({
	__name: "ReaderNotice",
	props: { store: {} },
	setup(e) {
		let t = e, n = (e) => Math.min(5e3, 2200 + e.length * 60), r = P(""), i = null;
		return G(() => t.store.notice.value, (e) => {
			i && clearTimeout(i), i = null, e && (r.value = e.text, i = setTimeout(() => {
				r.value = "", t.store.notice.value = null;
			}, n(e.text)));
		}), tn(() => {
			i && clearTimeout(i);
		}), (e, t) => (Z(), X(Gt, { name: "stgal-notice" }, {
			default: Yt(() => [r.value ? (Z(), K("div", cu, F(r.value), 1)) : U("", !0)]),
			_: 1
		}));
	}
}), uu = ["data-stage"], du = { class: "stgal-rewind-text" }, fu = { class: "stgal-rewind-actions" }, pu = ["disabled"], mu = ["disabled"], hu = /* @__PURE__ */ q({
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
		return (t, n) => (Z(), K("div", {
			class: "stgal-rewind",
			role: "group",
			"data-stgal-rewind-confirm": "",
			"data-stage": i.value
		}, [J("p", du, F(i.value === "confirm" ? M(ri) : i.value === "swipe" ? M(ii) : a.value), 1), J("div", fu, [i.value === "failed" ? U("", !0) : (Z(), K("button", {
			key: 0,
			type: "button",
			class: "stgal-ix-chip stgal-ix-primary",
			"data-stgal-rewind": "ok",
			disabled: e.store.rewinding.value,
			onClick: n[0] ||= (e) => o(i.value === "swipe")
		}, F(e.store.rewinding.value ? "正在建分支…" : i.value === "swipe" ? "当前版本" : "重来"), 9, pu)), J("button", {
			type: "button",
			class: "stgal-ix-chip",
			"data-stgal-rewind": "cancel",
			disabled: e.store.rewinding.value,
			onClick: n[1] ||= (e) => r("done")
		}, F(i.value === "failed" ? "知道了" : "取消"), 9, mu)])], 8, uu));
	}
}), gu = ["data-drawer"], _u = {
	class: "stgal-floors-side",
	"aria-label": "楼层列表"
}, vu = {
	class: "stgal-floors-summary",
	"data-stgal-index-summary": ""
}, yu = {
	class: "stgal-floors-quick",
	role: "group",
	"aria-label": "快速跳转"
}, bu = ["disabled"], xu = ["disabled"], Su = ["disabled", "title"], Cu = ["disabled"], wu = { class: "stgal-floors-tools" }, Tu = {
	class: "stgal-floors-group",
	title: "楼层分组"
}, Eu = ["value"], Du = {
	key: 0,
	class: "stgal-floors-notice",
	role: "status",
	"data-stgal-index-notice": ""
}, Ou = [
	"data-stgal-chapter",
	"aria-expanded",
	"onClick"
], ku = { class: "stgal-floors-chapter-name" }, Au = { "aria-hidden": "true" }, ju = [
	"data-stgal-floor-row",
	"data-state",
	"aria-current",
	"onClick"
], Mu = { class: "stgal-floors-no" }, Nu = { class: "stgal-floors-copy" }, Pu = { class: "stgal-floors-who" }, Fu = {
	key: 0,
	class: "stgal-floors-mark is-current"
}, Iu = {
	key: 1,
	class: "stgal-floors-mark"
}, Lu = { class: "stgal-floors-text" }, Ru = ["aria-label"], zu = {
	key: 2,
	class: "stgal-floors-empty"
}, Bu = ["data-stgal-recall-floor"], Vu = { class: "stgal-floors-head" }, Hu = ["aria-expanded"], Uu = { class: "stgal-floors-meta" }, Wu = { key: 0 }, Gu = { key: 1 }, Ku = ["aria-expanded"], qu = [
	"data-stgal-line",
	"aria-current",
	"onClick"
], Ju = {
	key: 0,
	class: "stgal-recall-name"
}, Yu = { class: "stgal-recall-text" }, Xu = {
	key: 2,
	class: "stgal-floors-empty"
}, Zu = { class: "stgal-floors-nav" }, Qu = ["disabled"], $u = ["disabled"], ed = {
	key: 2,
	class: "stgal-floors-detail stgal-floors-overview"
}, td = 28, nd = /* @__PURE__ */ q({
	__name: "FloorsPane",
	props: {
		store: {},
		narrow: { type: Boolean }
	},
	setup(e) {
		let t = e, n = t.store, r = bi(Date.now()), i = P(gi());
		G(i, (e) => _i(e));
		let a = P(/* @__PURE__ */ new Set()), o = V(() => n.indexFloors.value), s = V(() => new Map(o.value.map((e) => [e.floor, e]))), c = V(() => wi(o.value, i.value, a.value, r)), l = V(() => Ti(c.value)), u = V(() => n.position.value?.floor ?? -1), d = V(() => (n.readVersion.value, n.resumeOffer.value?.floor ?? n.progress.last()?.floor ?? -1)), f = P(u.value >= 0 ? u.value : o.value[o.value.length - 1]?.floor ?? -1), p = P(""), m = V(() => o.value.filter((e) => n.floorState(e.floor) === "read").length), h = V(() => {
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
		let x = V(() => Ei(l.value.offsets, l.value.total, _.value, v.value)), ee = V(() => {
			let e = [];
			for (let t = x.value.from; t < x.value.to; t++) e.push({
				row: c.value[t],
				top: l.value.offsets[t],
				i: t
			});
			return e;
		}), S = null;
		Xt(() => {
			let e = g.value;
			e && (v.value = e.clientHeight || 400, S = new ResizeObserver(() => {
				v.value = e.clientHeight || v.value;
			}), S.observe(e)), H(() => C(f.value));
		}), tn(() => {
			S?.disconnect(), y && cancelAnimationFrame(y);
		});
		function C(e) {
			let t = g.value, n = Di(c.value, e);
			if (!t || n < 0) return;
			let r = l.value.offsets[n] - (t.clientHeight - vi.floor) / 2;
			t.scrollTop = Math.max(0, r), _.value = t.scrollTop;
		}
		G(i, () => void H(() => C(f.value)));
		function te(e) {
			let t = new Set(a.value);
			t.has(e) ? t.delete(e) : t.add(e), a.value = t;
		}
		let w = P(t.narrow);
		G(() => t.narrow, (e) => {
			w.value = e;
		});
		function T(e) {
			w.value = e, e && H(() => C(f.value));
		}
		let E = null;
		function D(e) {
			if (!t.narrow || e.touches.length !== 1) return;
			let n = e.touches[0], r = e.currentTarget.getBoundingClientRect().left;
			E = w.value || n.clientX - r <= td ? {
				x: n.clientX,
				y: n.clientY
			} : null;
		}
		function ne(e) {
			if (!E) return;
			let t = e.changedTouches[0], n = E;
			if (E = null, !t) return;
			let r = t.clientX - n.x, i = t.clientY - n.y;
			Math.abs(r) < 48 || Math.abs(i) > Math.abs(r) * .7 || (r > 0 && !w.value ? T(!0) : r < 0 && w.value && T(!1));
		}
		function O(e) {
			f.value = e, p.value = "", t.narrow && (w.value = !1);
		}
		let re = P(!1);
		G(f, () => {
			re.value = !1;
		});
		let ie = P("");
		function ae() {
			let e = String(ie.value ?? "").trim(), t = Number(e);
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
			c && a.value.has(c) && te(c), f.value = s.floor, p.value = `第 ${t} 楼没有可演出的内容，已定位到第 ${s.floor} 楼`, H(() => C(s.floor));
		}
		let oe = V(() => n.farUnreadFloor.value), se = V(() => d.value >= 0), k = V(() => {
			let e = s.value.get(f.value);
			if (!e) return null;
			let t = n.recallLines(e.floor), r = o.value.indexOf(e);
			return {
				...e,
				lines: t,
				pos: r,
				state: n.floorState(e.floor)
			};
		}), ce = V(() => n.position.value?.floor === f.value ? n.position.value.page : -1), le = {
			read: "已读",
			partial: "读到一半",
			unread: "未读"
		};
		function ue(e, t) {
			return n.readVersion.value, n.progress.isPageRead(e, t);
		}
		function de(e) {
			let t = k.value;
			if (!t) return;
			let n = o.value[t.pos + e];
			n && (f.value = n.floor, H(() => C(n.floor)));
		}
		let fe = P(null);
		return G(f, () => void H(() => {
			let e = fe.value;
			e && (e.scrollTop = 0, e.querySelector("[aria-current=\"true\"]")?.scrollIntoView({ block: "center" }));
		})), (t, _) => (Z(), K("div", {
			class: N(["stgal-floors", {
				"is-narrow": e.narrow,
				"is-drawer-open": e.narrow && w.value
			}]),
			"data-stgal-floors": "",
			"data-drawer": e.narrow ? w.value ? "open" : "closed" : void 0,
			onTouchstartPassive: D,
			onTouchendPassive: ne
		}, [
			J("aside", _u, [
				J("p", vu, F(h.value), 1),
				J("div", yu, [
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "resume",
						disabled: !se.value,
						onClick: _[0] ||= (e) => M(n).indexJump("resume")
					}, "续读", 8, bu),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "first",
						disabled: !o.value.length,
						onClick: _[1] ||= (e) => M(n).indexJump("first")
					}, "第一楼", 8, xu),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "unread",
						disabled: oe.value == null,
						title: oe.value == null ? "没有未读的楼" : `第 ${oe.value} 楼`,
						onClick: _[2] ||= (e) => M(n).indexJump("unread")
					}, "最远未读", 8, Su),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-jump": "latest",
						disabled: !o.value.length,
						onClick: _[3] ||= (e) => M(n).indexJump("latest")
					}, "最新", 8, Cu)
				]),
				J("div", wu, [J("form", {
					class: "stgal-floors-goto",
					"data-stgal-goto": "",
					onSubmit: R(ae, ["prevent"])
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
					"onUpdate:modelValue": _[4] ||= (e) => ie.value = e,
					type: "number",
					inputmode: "numeric",
					min: "0",
					placeholder: "楼号，回车跳转",
					"aria-label": "输入楼号跳转",
					enterkeyhint: "go"
				}, null, 512), [[L, ie.value]])], 32), J("label", Tu, [_[15] ||= J("span", { class: "stgal-sr" }, "楼层分组", -1), B(J("select", {
					"onUpdate:modelValue": _[5] ||= (e) => i.value = e,
					"data-stgal-group": "",
					"aria-label": "楼层分组"
				}, [(Z(!0), K(Y, null, z(M(pi), ([e, t]) => (Z(), K("option", {
					key: e,
					value: e
				}, F(t), 9, Eu))), 128))], 512), [[Kt, i.value]])])]),
				p.value ? (Z(), K("p", Du, F(p.value), 1)) : U("", !0),
				c.value.length ? (Z(), K("div", {
					key: 1,
					ref_key: "listEl",
					ref: g,
					class: "stgal-floors-list",
					"data-stgal-floor-list": "",
					onScrollPassive: b
				}, [J("div", {
					class: "stgal-floors-inner",
					style: I({ height: `${l.value.total}px` })
				}, [(Z(!0), K(Y, null, z(ee.value, (e) => (Z(), K(Y, { key: e.row.kind === "chapter" ? e.row.key : e.row.floor }, [e.row.kind === "chapter" ? (Z(), K("button", {
					key: 0,
					type: "button",
					class: "stgal-floors-row stgal-floors-chapter",
					style: I({
						top: `${e.top}px`,
						height: `${M(vi).chapter}px`
					}),
					"data-stgal-chapter": e.row.key,
					"aria-expanded": !a.value.has(e.row.key),
					onClick: (t) => te(e.row.key)
				}, [
					J("span", ku, F(e.row.name), 1),
					J("small", null, F(e.row.count) + " 楼", 1),
					J("i", Au, F(a.value.has(e.row.key) ? "▸" : "▾"), 1)
				], 12, Ou)) : (Z(), K("button", {
					key: 1,
					type: "button",
					class: N(["stgal-floors-row stgal-floors-floor", [`is-${M(n).floorState(e.row.floor)}`, { "is-user": s.value.get(e.row.floor)?.isUser }]]),
					style: I({
						top: `${e.top}px`,
						height: `${M(vi).floor}px`
					}),
					"data-stgal-floor-row": e.row.floor,
					"data-state": M(n).floorState(e.row.floor),
					"aria-current": e.row.floor === f.value ? "true" : void 0,
					onClick: (t) => O(e.row.floor)
				}, [
					J("span", Mu, F(e.row.floor), 1),
					J("span", Nu, [J("span", Pu, [J("b", null, F(M(n).floorSummary(e.row.floor).speaker || "旁白"), 1), e.row.floor === u.value ? (Z(), K("small", Fu, "当前")) : e.row.floor === d.value ? (Z(), K("small", Iu, "书签")) : U("", !0)]), J("span", Lu, F(M(n).floorSummary(e.row.floor).text || "（空）"), 1)]),
					M(n).floorState(e.row.floor) === "read" ? U("", !0) : (Z(), K("i", {
						key: 0,
						class: N(["stgal-floors-dot", `is-${M(n).floorState(e.row.floor)}`]),
						"aria-label": le[M(n).floorState(e.row.floor)]
					}, null, 10, Ru))
				], 14, ju))], 64))), 128))], 4)], 544)) : (Z(), K("p", zu, "没有可读的楼层"))
			]),
			e.narrow ? (Z(), K("div", {
				key: 0,
				class: "stgal-floors-scrim",
				"aria-hidden": "true",
				onClick: _[6] ||= (e) => T(!1)
			})) : U("", !0),
			k.value ? (Z(), K("article", {
				key: 1,
				class: "stgal-floors-detail",
				"data-stgal-recall-floor": k.value.floor
			}, [
				J("header", Vu, [
					e.narrow ? (Z(), K("button", {
						key: 0,
						type: "button",
						class: "stgal-ix-chip stgal-floors-drawer-btn",
						"data-stgal-drawer-btn": "",
						"aria-expanded": w.value,
						onClick: _[7] ||= (e) => T(!w.value)
					}, [..._[16] ||= [J("svg", {
						viewBox: "0 0 24 24",
						width: "15",
						height: "15",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [J("path", { d: "M4 6h16M4 12h16M4 18h10" })], -1), W("楼层 ", -1)]], 8, Hu)) : U("", !0),
					J("p", Uu, [
						J("span", null, "第 " + F(k.value.floor) + " 楼", 1),
						k.value.place ? (Z(), K("span", Wu, F(k.value.place), 1)) : U("", !0),
						k.value.day ? (Z(), K("span", Gu, F(M(Si)(k.value.day, M(r))), 1)) : U("", !0),
						J("span", { class: N(`is-${k.value.state}`) }, F(le[k.value.state]), 3)
					]),
					J("button", {
						type: "button",
						class: "stgal-ix-chip stgal-ix-primary",
						"data-stgal-read-floor": "",
						onClick: _[8] ||= (e) => M(n).jumpTo(M(n).floorStart(k.value.floor))
					}, "阅读"),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-rewind-floor": "",
						"aria-expanded": re.value,
						title: "从这一楼开一个新分支聊天，原聊天不变",
						onClick: _[9] ||= (e) => re.value = !re.value
					}, "重来", 8, Ku)
				]),
				re.value ? (Z(), X(hu, {
					key: 0,
					store: M(n),
					target: M(n).floorRewindTarget(k.value.floor),
					onDone: _[10] ||= (e) => re.value = !1
				}, null, 8, ["store", "target"])) : U("", !0),
				k.value.lines.length ? (Z(), K("ol", {
					key: 1,
					ref_key: "recallEl",
					ref: fe,
					class: "stgal-recall",
					"aria-label": "回想",
					"data-stgal-recall": ""
				}, [(Z(!0), K(Y, null, z(k.value.lines, (e) => (Z(), K("li", { key: e.index }, [J("button", {
					type: "button",
					class: N(["stgal-recall-line", {
						"is-unread": !ue(k.value.floor, e.page),
						"is-narration": !e.label
					}]),
					"data-stgal-line": e.page,
					"aria-current": e.page === ce.value ? "true" : void 0,
					onClick: (t) => M(n).jumpTo(e.index)
				}, [e.label ? (Z(), K("b", Ju, F(e.label), 1)) : U("", !0), J("span", Yu, F(e.text), 1)], 10, qu)]))), 128))], 512)) : (Z(), K("p", Xu, "这楼没有可读的文字")),
				J("footer", Zu, [
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "-1",
						disabled: k.value.pos <= 0,
						onClick: _[11] ||= (e) => de(-1)
					}, "← 上一楼", 8, Qu),
					J("span", null, F(k.value.pos + 1) + " / " + F(o.value.length), 1),
					J("button", {
						type: "button",
						class: "stgal-ix-chip",
						"data-stgal-step": "1",
						disabled: k.value.pos >= o.value.length - 1,
						onClick: _[12] ||= (e) => de(1)
					}, "下一楼 →", 8, $u)
				])
			], 8, Bu)) : (Z(), K("div", ed, [
				e.narrow ? (Z(), K("button", {
					key: 0,
					type: "button",
					class: "stgal-ix-chip stgal-floors-drawer-btn",
					"data-stgal-drawer-btn": "",
					onClick: _[13] ||= (e) => T(!0)
				}, "楼层")) : U("", !0),
				_[17] ||= J("p", { class: "stgal-floors-meta" }, "阅读进度", -1),
				J("h3", null, F(m.value) + " / " + F(o.value.length) + " 楼", 1),
				_[18] ||= J("p", null, "在左边选一楼，看开头再决定从哪读", -1)
			]))
		], 42, gu));
	}
}), rd = {
	class: "stgal-saves",
	"data-stgal-saves": ""
}, id = { class: "stgal-saves-side" }, ad = {
	class: "stgal-saves-tools",
	role: "group",
	"aria-label": "存档"
}, od = ["disabled"], sd = ["disabled", "title"], cd = { "data-stgal-save-count": "" }, ld = {
	key: 0,
	class: "stgal-saves-list",
	"aria-label": "存档列表"
}, ud = [
	"data-stgal-slot",
	"aria-current",
	"onClick"
], dd = ["src"], fd = {
	key: 1,
	class: "stgal-saves-thumb stgal-saves-blank",
	"aria-hidden": "true"
}, pd = { class: "stgal-saves-copy" }, md = {
	key: 0,
	class: "stgal-saves-tag"
}, hd = {
	key: 1,
	class: "stgal-saves-empty"
}, gd = ["data-stgal-detail"], _d = { class: "stgal-saves-hero" }, vd = ["src"], yd = {
	key: 1,
	class: "stgal-saves-blank",
	"aria-hidden": "true"
}, bd = { class: "stgal-saves-meta" }, xd = { key: 0 }, Sd = {
	key: 1,
	class: "stgal-saves-title"
}, Cd = {
	key: 2,
	class: "stgal-saves-head"
}, wd = {
	key: 4,
	class: "stgal-saves-actions stgal-saves-confirm",
	role: "group"
}, Td = {
	key: 5,
	class: "stgal-saves-actions"
}, Ed = ["disabled"], Dd = {
	key: 1,
	class: "stgal-saves-detail stgal-saves-placeholder"
}, Od = /* @__PURE__ */ q({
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
		}), r = V(() => t.store.saveSlots.value.length), i = V(() => r.value >= 10), a = V(() => !!t.store.position.value), o = P(""), s = V(() => n.value.find((e) => e.key === o.value) ?? null);
		G(n, (e) => {
			o.value && !e.some((e) => e.key === o.value) && (o.value = "");
		});
		let c = P(""), l = P(!1), u = P(""), d = P(null);
		G(o, () => {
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
			c.value = "", u.value = e.name || f(e), l.value = !0, await H(), d.value?.focus(), d.value?.select();
		}
		function b(e) {
			l.value &&= (t.store.renameSlot(e.key, u.value === da(e) ? "" : u.value), !1);
		}
		function x(e, t) {
			e.key === "Escape" ? (e.stopPropagation(), l.value = !1) : e.key === "Enter" && (e.preventDefault(), b(t));
		}
		function ee(e) {
			if (c.value === "overwrite") {
				let n = e.isQuick ? t.store.quickSave() : t.store.saveToSlot(e.key);
				n && (o.value = n.key);
			} else c.value === "delete" && t.store.removeSlot(e.key);
			c.value = "";
		}
		return (t, p) => (Z(), K("div", rd, [J("aside", id, [J("div", ad, [J("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "quick",
			disabled: !a.value,
			onClick: g
		}, "快速存档", 8, od), J("button", {
			type: "button",
			class: "stgal-saves-chip",
			"data-stgal-save": "new",
			disabled: !a.value || i.value,
			title: i.value ? "档位已满，请覆盖或删除旧档" : "",
			onClick: _
		}, [p[11] ||= W(" 存到新档位", -1), J("small", cd, F(r.value) + "/" + F(M(10)), 1)], 8, sd)]), n.value.length ? (Z(), K("ol", ld, [(Z(!0), K(Y, null, z(n.value, (t) => (Z(), K("li", { key: t.key }, [J("button", {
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
		}, null, 8, dd)) : (Z(), K("span", fd)), J("span", pd, [J("strong", null, [t.isQuick ? (Z(), K("i", md, "快速")) : U("", !0), W(F(f(t)), 1)]), J("small", null, F(M(da)(t)) + " · " + F(m(t.at)), 1)])], 8, ud)]))), 128))])) : (Z(), K("p", hd, "还没有存档"))]), s.value ? (Z(), K("article", {
			key: 0,
			class: "stgal-saves-detail",
			"data-stgal-detail": s.value.key
		}, [
			J("div", _d, [e.store.thumbUrl(s.value.thumb) ? (Z(), K("img", {
				key: 0,
				src: e.store.thumbUrl(s.value.thumb),
				alt: ""
			}, null, 8, vd)) : (Z(), K("span", yd))]),
			J("p", bd, [
				J("span", null, F(M(da)(s.value)), 1),
				s.value.place ? (Z(), K("span", xd, F(s.value.place), 1)) : U("", !0),
				J("span", null, F(m(s.value.at)), 1)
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
			}, null, 544)), [[L, u.value]]) : (Z(), K("h3", Sd, F(f(s.value)), 1)),
			s.value.head ? (Z(), K("p", Cd, F(s.value.head), 1)) : U("", !0),
			c.value === "rewind" ? (Z(), X(hu, {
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
			}, null, 8, ["store", "target"])) : c.value ? (Z(), K("div", wd, [
				J("span", null, F(c.value === "delete" ? "删除这个存档？" : "用当前位置覆盖这个存档？"), 1),
				J("button", {
					type: "button",
					class: N(["stgal-saves-btn", c.value === "delete" ? "stgal-saves-danger" : "stgal-saves-primary"]),
					"data-stgal-act": "confirm",
					onClick: p[4] ||= (e) => ee(s.value)
				}, F(c.value === "delete" ? "删除" : "覆盖"), 3),
				J("button", {
					type: "button",
					class: "stgal-saves-btn",
					"data-stgal-act": "cancel",
					onClick: p[5] ||= (e) => c.value = ""
				}, "取消")
			])) : (Z(), K("div", Td, [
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
				}, "覆盖", 8, Ed),
				J("button", {
					type: "button",
					class: "stgal-saves-btn stgal-saves-danger",
					"data-stgal-act": "delete",
					onClick: p[10] ||= (e) => c.value = "delete"
				}, "删除")
			]))
		], 8, gd)) : (Z(), K("div", Dd, [p[12] ||= J("span", {
			class: "stgal-saves-blank",
			"aria-hidden": "true"
		}, null, -1), J("p", null, F(n.value.length ? "选择一个存档查看" : "读到想留的地方，点「快速存档」或「存到新档位」"), 1)]))]));
	}
}), kd = ["data-tab"], Ad = { class: "stgal-ix-bar" }, jd = {
	class: "stgal-ix-tabs",
	role: "tablist",
	"aria-label": "目录分页"
}, Md = [
	"data-stgal-tab",
	"aria-selected",
	"onClick"
], Nd = 640, Pd = /* @__PURE__ */ q({
	__name: "IndexPanel",
	props: { store: {} },
	setup(e) {
		let t = P(null), n = P(typeof window < "u" && window.innerWidth <= Nd), r = null;
		Xt(() => {
			if (H(() => t.value?.focus()), t.value && typeof ResizeObserver < "u") {
				let e = () => {
					let e = t.value?.clientWidth ?? 0;
					e > 0 && (n.value = e <= Nd);
				};
				e(), r = new ResizeObserver(e), r.observe(t.value);
			}
		}), tn(() => r?.disconnect());
		let i = [["floors", "楼层"], ["saves", "存档"]];
		return (r, a) => (Z(), K("div", {
			class: "stgal-ix-overlay",
			"data-stgal-index": "",
			"data-tab": e.store.indexTab.value,
			onClick: [a[1] ||= R((t) => e.store.closeIndex(), ["self"]), a[2] ||= R(() => {}, ["stop"])]
		}, [J("section", {
			ref_key: "el",
			ref: t,
			class: N(["stgal-ix-panel", { "is-narrow": n.value }]),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "目录",
			tabindex: "-1"
		}, [J("header", Ad, [
			a[3] ||= J("b", { class: "stgal-ix-title" }, "目录", -1),
			J("div", jd, [(Z(), K(Y, null, z(i, ([t, n]) => J("button", {
				key: t,
				type: "button",
				role: "tab",
				class: "stgal-ix-tab",
				"data-stgal-tab": t,
				"aria-selected": e.store.indexTab.value === t,
				onClick: (n) => e.store.openIndex(t)
			}, F(n), 9, Md)), 64))]),
			J("button", {
				type: "button",
				class: "stgal-ix-close",
				"aria-label": "关闭目录",
				"data-stgal-index-close": "",
				onClick: a[0] ||= (t) => e.store.closeIndex()
			}, "×")
		]), e.store.indexTab.value === "floors" ? (Z(), X(nd, {
			key: 0,
			store: e.store,
			narrow: n.value
		}, null, 8, ["store", "narrow"])) : (Z(), X(Od, {
			key: 1,
			store: e.store
		}, null, 8, ["store"]))], 2)], 8, kd));
	}
}), Fd = [
	"data-igs-tone",
	"data-stgal-ancient",
	"data-igs-seal"
], Id = {
	key: 0,
	class: "stgal-title-main"
}, Ld = {
	key: 1,
	class: "stgal-title-sub"
}, Rd = /* @__PURE__ */ q({
	__name: "TitleCard",
	props: { title: {} },
	setup(e) {
		let t = e, n = V(() => t.title.card.value), r = V(() => qe(o.value).tone);
		return (t, i) => n.value ? (Z(), K("div", {
			key: n.value.id,
			class: "stgal-title-card",
			role: "status",
			"aria-live": "polite",
			"data-igs-tone": n.value.ancient ? void 0 : r.value,
			"data-stgal-ancient": n.value.ancient || void 0,
			"data-igs-seal": n.value.seal,
			style: I({ "--stgal-title-ms": `${n.value.ms}ms` }),
			onClick: i[0] ||= R((t) => e.title.dismiss(), ["stop"])
		}, [n.value.main ? (Z(), K("div", Id, F(n.value.main), 1)) : U("", !0), n.value.sub ? (Z(), K("div", Ld, F(n.value.sub), 1)) : U("", !0)], 12, Fd)) : U("", !0);
	}
}), zd = [
	"data-stgal-choice-source",
	"data-igs-pos",
	"data-igs-width",
	"data-igs-panel"
], Bd = [
	"data-stgal-choice",
	"data-stgal-choice-dice",
	"onClick"
], Vd = {
	key: 0,
	class: "igs-option-row",
	"data-stgal-choice-quick": ""
}, Hd = ["data-stgal-choice", "onClick"], Ud = ["data-stgal-choice"], Wd = {
	key: 1,
	class: "igs-option-panel igs-option-items",
	"data-stgal-item-pick": ""
}, Gd = { class: "igs-option-grid" }, Kd = ["data-stgal-item", "onClick"], qd = ["src"], Jd = { class: "igs-option-item-name" }, Yd = {
	key: 1,
	class: "igs-option-item-desc"
}, Xd = { class: "igs-option-row" }, Zd = {
	key: 2,
	class: "igs-option-panel igs-option-actions",
	"data-stgal-item-actions": ""
}, Qd = { class: "igs-option-panel-title" }, $d = {
	key: 0,
	class: "igs-option-panel-desc"
}, ef = { class: "igs-option-row" }, tf = ["data-stgal-give", "onClick"], nf = /* @__PURE__ */ q({
	__name: "ChoiceBubbles",
	props: {
		store: {},
		settings: {}
	},
	setup(e) {
		let t = e, n = V(() => t.store.choices.value), r = V(() => t.store.itemPanel.value), i = V(() => (ia.value, { "--igs-option-font-size": `${t.settings.choices.fontSize}px` })), a = V(() => (ia.value, t.settings.choices.position)), o = V(() => (ia.value, t.settings.choices.widthFollowsText ? "text" : "dialog")), s = V(() => n.value?.options.length ?? 0), c = V(() => s.value + (n.value?.quick.length ?? 0)), l = V(() => r.value?.item ? n.value?.items.find((e) => e.name === r.value.item) ?? null : null), u = (e) => (Dn.value, On.value?.url(e) ?? null), d = P(null);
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
		return (t, p) => n.value ? (Z(), K("div", {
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
			onClick: p[6] ||= R(() => {}, ["stop"])
		}, [r.value ? l.value ? (Z(), K("div", Zd, [
			J("div", Qd, "【" + F(l.value.name) + "】", 1),
			l.value.note ? (Z(), K("div", $d, F(l.value.note), 1)) : U("", !0),
			J("div", ef, [
				J("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "use",
					onClick: p[2] ||= (t) => e.store.itemAction("use")
				}, "使用"),
				(Z(!0), K(Y, null, z(e.store.giveTo.value, (t) => (Z(), K("button", {
					key: t,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					"data-stgal-give": t,
					onClick: (n) => e.store.itemAction("give", t)
				}, "交给" + F(t), 9, tf))), 128)),
				e.store.giveTo.value.length ? U("", !0) : (Z(), K("button", {
					key: 0,
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "give",
					title: "只填入输入框，补上要交给的人再发送",
					onClick: p[3] ||= (t) => e.store.itemAction("give")
				}, "交给…")),
				J("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-action": "inspect",
					onClick: p[4] ||= (t) => e.store.itemAction("inspect")
				}, "查看"),
				J("button", {
					type: "button",
					class: "igs-option-bubble igs-bubble igs-option-mini",
					"data-stgal-item-back": "",
					onClick: p[5] ||= (t) => e.store.openItem(null)
				}, "返回")
			])
		])) : (Z(), K("div", Wd, [J("div", Gd, [(Z(!0), K(Y, null, z(n.value.items, (t) => (Z(), K("button", {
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
			}, null, 8, qd)) : U("", !0),
			J("span", Jd, [W(F(t.name), 1), t.held > 1 ? (Z(), K(Y, { key: 0 }, [W(" ×" + F(t.held), 1)], 64)) : U("", !0)]),
			t.note ? (Z(), K("span", Yd, F(t.note), 1)) : U("", !0)
		], 8, Kd))), 128))]), J("div", Xd, [J("button", {
			type: "button",
			class: "igs-option-bubble igs-bubble igs-option-mini",
			"data-stgal-item-back": "",
			onClick: p[1] ||= (t) => e.store.openItem(null)
		}, "返回")])])) : (Z(), K(Y, { key: 0 }, [
			(Z(!0), K(Y, null, z(n.value.options, (t, r) => (Z(), K("button", nn({
				key: `o:${n.value.floor}:${r}:${t}`,
				type: "button",
				class: ["igs-option-bubble igs-bubble", { "is-focus": e.store.choiceFocus.value === r }],
				"data-stgal-choice": r,
				"data-stgal-choice-dice": n.value.dice[r] || void 0
			}, { ref_for: !0 }, f(r), { onClick: (t) => e.store.choose(r) }), F(t), 17, Bd))), 128)),
			n.value.quick.length ? (Z(), K("div", Vd, [(Z(!0), K(Y, null, z(n.value.quick, (t, n) => (Z(), K("button", nn({
				key: `q:${n}:${t}`,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-option-mini",
				"data-stgal-choice": s.value + n
			}, { ref_for: !0 }, f(s.value + n), { onClick: (t) => e.store.choose(s.value + n) }), F(t), 17, Hd))), 128))])) : U("", !0),
			n.value.items.length ? (Z(), K("button", nn({
				key: 1,
				type: "button",
				class: "igs-option-bubble igs-bubble igs-item-entry-bubble",
				"data-stgal-choice": c.value,
				"data-stgal-choice-items": ""
			}, f(c.value), { onClick: p[0] ||= (t) => e.store.choose(c.value) }), "使用物品", 16, Ud)) : U("", !0)
		], 64))], 12, zd)) : U("", !0);
	}
});
// src/ui/title-card.ts
function rf(e) {
	let { store: t, settings: n } = e, r = e.timers ?? {
		set: (e, t) => setTimeout(e, t),
		clear: (e) => clearTimeout(e)
	}, i = P(null), a = 0, s = null;
	function c() {
		return s != null && r.clear(s), s = null, i.value ? (i.value = null, !0) : !1;
	}
	function l(e, t) {
		c();
		let l = dt(n.scene.transition.speed, qe(o.value).titleCard?.minMs);
		i.value = {
			...e,
			id: ++a,
			ms: l,
			ancient: t,
			seal: Array.from(e.main)[0] ?? ""
		}, s = r.set(() => {
			s = null, i.value = null;
		}, l);
	}
	let u = G(() => t.arrival.value, (r) => {
		c(), ra.value;
		let i = n.scene.titleCard;
		if (!r?.fresh || !i.enabled || e.layout.value === "log" || e.still()) return;
		let a = t.steps.value, o = t.worldview.value === "ancient", s = et(mt(a, r.from), mt(a, r.index), {
			onLocation: i.onLocation,
			onTime: i.onTime,
			ancient: o
		});
		s && l(s, o);
	}), d = G(() => e.skipping(), (e) => {
		e && c();
	}), f = G(() => e.layout.value, (e) => {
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
function af() {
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
var of = () => !!globalThis.matchMedia?.("(pointer: coarse)").matches, sf = "button, select, input, textarea, label, a, [role=\"button\"]";
function cf(e) {
	let t = P(null), n = P("");
	function r() {
		let n = e.value;
		t.value = a(n) ? k(n, af(), _t(n), of()) : null;
	}
	G(e, r, { immediate: !0 });
	function i() {
		t.value &&= bt(t.value, af());
	}
	let o = globalThis.visualViewport;
	globalThis.addEventListener?.("resize", i), globalThis.addEventListener?.("orientationchange", i), o?.addEventListener("resize", i), o?.addEventListener("scroll", i);
	let s = null;
	function l(r, i, o) {
		let l = t.value, u = e.value;
		if (!l || !a(u) || r.button !== 0) return;
		let d = r.clientX, f = r.clientY, p = o === "resize";
		p && (r.preventDefault(), n.value = o);
		let m = (e) => {
			let r = e.clientX - d, a = e.clientY - f;
			!p && Math.hypot(r, a) < 6 || (p = !0, n.value = o, e.preventDefault(), t.value = i(l, r, a, af()));
		}, h = () => {
			s?.(), p && t.value && c(u, t.value), n.value = "";
		};
		s?.(), document.addEventListener("pointermove", m), document.addEventListener("pointerup", h), document.addEventListener("pointercancel", h), s = () => {
			document.removeEventListener("pointermove", m), document.removeEventListener("pointerup", h), document.removeEventListener("pointercancel", h), s = null;
		};
	}
	function u(e) {
		e.target?.closest?.(sf) || l(e, ue, "move");
	}
	function f(e, t) {
		t.stopPropagation(), l(t, (t, n, r, i) => d(t, e, n, r, i), "resize");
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
// src/ui/ReaderShell.vue?vue&type=script&setup=true&lang.ts
var lf = [
	"data-stgal-window",
	"data-stgal-fullscreen",
	"data-stgal-dragging"
], uf = [
	"data-igs-dialog-skin",
	"data-igs-dread",
	"data-stgal-worldview",
	"data-igs-bar-plate",
	"data-stgal-auto",
	"data-stgal-skip",
	"data-stgal-pause"
], df = {
	key: 0,
	class: "stgal-play-badge",
	role: "status",
	"aria-live": "polite"
}, ff = {
	id: "igs-ctrl-bar",
	class: "igs-ctrl-bar igs-toolbar",
	role: "toolbar",
	"aria-label": "阅读器工具栏"
}, pf = { id: "igs-bar-btns" }, mf = { id: "igs-bar-pinned" }, hf = [
	"title",
	"aria-label",
	"aria-expanded",
	"innerHTML"
], gf = ["innerHTML"], _f = { class: "stgal-stage-body" }, vf = {
	key: 4,
	class: "stgal-empty"
}, yf = {
	class: "stgal-bar-probe",
	"aria-hidden": "true"
}, bf = ["data-igs-dialog-skin"], xf = ["data-stgal-corner", "onPointerdown"], Sf = /* @__PURE__ */ q({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = ha(n.host, n.settings), s = $t(() => import("./modules/HudBar.js")), c = n.settings.modules.hud === !0, l = V(() => i.cast.value);
		G([
			i.steps,
			i.cursor,
			En
		], () => En.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let u = V(() => qe(o.value)), d = P(null);
		G([d, () => u.value.id], ([e], t, n) => {
			e && n(te(e, document.getElementById("stgal-skin")?.textContent ?? ""));
		}, { flush: "post" });
		let f = V(() => u.value.dread === void 0 ? void 0 : String(u.value.dread));
		G(() => i.worldview.value, (e) => de(e), { immediate: !0 });
		let p = V(() => (aa.value, n.settings.reader.window)), g = V(() => a(p.value)), _ = cf(p), v = Ut(() => document.getElementById("stgal-root")), y = V(() => {
			aa.value;
			let e = n.settings.reader;
			return {
				"--stgal-log-veil-h": `${e.veil}%`,
				"--stgal-log-veil-a": String(e.density / 100)
			};
		});
		G(d, (e, t, n) => {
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
		let b = P(h());
		G(b, (e) => se(e));
		let x = P(!1), ee = V(() => i.layout.value === "adv"), C = V(() => !x.value && !!i.choices.value);
		G(() => i.layout.value, () => {
			x.value = !1;
		});
		let T = () => !!document.querySelector(".stgal-gallery-overlay"), D = Fa({
			hold: {
				active: () => ne.isOpen(),
				release: () => ne.dismiss()
			},
			host: n.host,
			store: i,
			dialogHidden: x,
			overlayOpen: () => i.indexTab.value !== "" || Q.value.open || T(),
			pageActive: () => document.visibilityState !== "hidden"
		}), ne = rf({
			store: i,
			settings: n.settings,
			still: () => !!D.skip.value || es(),
			skipping: () => !!D.skip.value,
			layout: i.layout
		}), O = {
			host: n.host,
			settings: n.settings,
			store: i,
			dialogHidden: x,
			hasDialog: ee,
			playback: D,
			fullscreen: v
		}, re = V(() => D.skip.value ? D.skip.value === "all" ? "跳过中（含未读）" : "跳过已读中" : D.auto.value ? D.pause.value ? `自动播放 · ${Na[D.pause.value]}` : "自动播放" : ""), ie = V(() => (na.value, S({
			settings: n.settings.toolbar,
			available: (e) => Ya(e, O),
			dialogShown: ee.value && !x.value && la(i.current.value?.event)
		})));
		Zt(Xa, {
			ctx: O,
			placement: ie,
			align: V(() => (na.value, n.settings.toolbar.dialogBarAlign))
		});
		let ae = V(() => (na.value, n.settings.toolbar.plate)), oe = V(() => {
			na.value;
			let e = w(n.settings.toolbar);
			return {
				"--igs-bar-color": e.top || void 0,
				"--igs-dialog-bar-color": e.dialog || void 0
			};
		});
		function k() {
			sa() ? r("close") : fe.value?.focus({ preventScroll: !0 });
		}
		let ce = P(null);
		function le() {
			let e = d.value, t = ce.value, n = t?.querySelector(".igs-text");
			if (!e || !t || !n) return;
			let r = getComputedStyle(t), i = E(getComputedStyle(n).color, r.backgroundColor, r.backdropFilter || r.getPropertyValue("-webkit-backdrop-filter"));
			e.style.setProperty("--igs-bar-ink", i.ink), e.style.setProperty("--igs-bar-plate", i.plate), e.style.setProperty("--igs-bar-blur", i.blur);
		}
		G([d, () => u.value.id], () => void H(le), { flush: "post" });
		let ue = V(() => {
			switch (i.layout.value) {
				case "nvl": return As;
				case "log": return Us;
				default: return Ss;
			}
		}), fe = P(null), pe = i.chosenLayout.value === "log" ? "adv" : i.chosenLayout.value;
		function me(e) {
			switch (e) {
				case "close": return r("close"), !0;
				case "next": return x.value ? x.value = !1 : D.advance(), !0;
				case "force-skip": return D.toggleSkip("all"), !0;
				case "log": return !i.autoLog.value && (i.chosenLayout.value === "log" ? i.setLayout(pe) : (pe = i.chosenLayout.value, i.setLayout("log")), !0);
				case "turn-first": return i.indexJump("first");
				case "turn-latest": return i.jumpToEnd(), !0;
			}
			let t = Ja.get(e);
			return !t?.run || !Ya(e, O) || t.disabled?.(O) ? !1 : (t.run(O), !0);
		}
		function he(e) {
			if (T()) return;
			let t = Ua(e, fe.value);
			if (t) {
				if (Q.value.open) t === "close" && (e.preventDefault(), k());
				else if (i.indexTab.value) t === "close" && (e.preventDefault(), i.closeIndex());
				else if (La.has(t)) {
					if (!C.value) return;
					e.preventDefault(), t === "choice" ? i.choose(m(e.code)) : i.moveChoiceFocus(t === "choice-prev" ? -1 : 1);
				} else t === "close" && v.active.value ? (e.preventDefault(), v.exit()) : t === "close" && C.value && i.collapseChoices() ? (e.preventDefault(), fe.value?.focus({ preventScroll: !0 })) : (e.preventDefault(), me(t));
			}
		}
		let ge = null, _e = null;
		function ve() {
			document.visibilityState === "hidden" && i.flushProgress();
		}
		return Xt(() => {
			i.refresh(), ge = Tn(n.host, () => void i.refresh()), _e = Ji(() => void i.refresh()), document.addEventListener("keydown", he), document.addEventListener("visibilitychange", ve), fe.value?.focus({ preventScroll: !0 }), window.addEventListener("pagehide", i.flushProgress);
		}), tn(() => {
			v.exit(), Q.value.open && sa(), D.dispose(), ne.dispose(), i.flushProgress(), En.value?.stop(), ge?.(), _e?.(), document.removeEventListener("keydown", he), document.removeEventListener("visibilitychange", ve), window.removeEventListener("pagehide", i.flushProgress);
		}), (t, n) => (Z(), K("div", {
			ref_key: "overlayEl",
			ref: fe,
			class: "stgal-overlay",
			"data-stgal-window": p.value,
			"data-stgal-fullscreen": M(v).active.value || void 0,
			"data-stgal-dragging": M(_).dragging.value || void 0,
			role: "dialog",
			"aria-label": "ST-GaL",
			tabindex: "-1"
		}, [J("div", {
			ref_key: "stageEl",
			ref: d,
			class: N(["stgal-stage igs-toolbar-top", {
				"igs-toolbar-expanded": !b.value,
				"igs-dialog-hidden": x.value
			}]),
			"data-igs-dialog-skin": u.value.id,
			"data-igs-dread": f.value,
			"data-stgal-worldview": M(i).worldview.value,
			"data-igs-bar-plate": ae.value,
			style: I([
				oe.value,
				y.value,
				M(v).active.value ? void 0 : M(_).style.value
			]),
			"data-stgal-auto": M(D).auto.value ? "1" : void 0,
			"data-stgal-skip": M(D).skip.value || void 0,
			"data-stgal-pause": M(D).pause.value || void 0
		}, [
			J("header", {
				class: "stgal-stage-bar",
				onPointerdown: n[2] ||= (e) => M(v).active.value || M(_).onBarPointerDown(e)
			}, [
				n[4] ||= J("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
				re.value ? (Z(), K("span", df, F(re.value), 1)) : U("", !0),
				J("div", ff, [
					B(J("div", pf, [(Z(!0), K(Y, null, z(ie.value.top, (e) => (Z(), X(lo, {
						id: e.id,
						key: e.id,
						ctx: O,
						"group-start": e.groupStart
					}, null, 8, ["id", "group-start"]))), 128))], 512), [[Ht, !b.value]]),
					J("div", mf, [(Z(!0), K(Y, null, z(ie.value.pinned, (e) => (Z(), X(lo, {
						id: e.id,
						key: e.id,
						ctx: O,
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
						innerHTML: M($).toggleBar
					}, null, 8, hf),
					J("button", {
						type: "button",
						class: "igs-icon-btn",
						"data-act": "close",
						title: "退出",
						"aria-label": "退出",
						onClick: n[1] ||= (e) => r("close"),
						innerHTML: M($).close
					}, null, 8, gf)
				])
			], 32),
			J("main", _f, [
				n[6] ||= J("div", {
					class: "igs-click-layer",
					"aria-hidden": "true"
				}, null, -1),
				c ? (Z(), X(M(s), {
					key: 0,
					scene: M(i).scene.value,
					cast: l.value,
					suppressed: C.value
				}, null, 8, [
					"scene",
					"cast",
					"suppressed"
				])) : U("", !0),
				(Z(), X(Jt(ue.value), { store: M(i) }, null, 8, ["store"])),
				C.value ? (Z(), X(nf, {
					key: 1,
					store: M(i),
					settings: e.settings,
					"data-stgal-choice-layout": M(i).layout.value
				}, null, 8, [
					"store",
					"settings",
					"data-stgal-choice-layout"
				])) : U("", !0),
				Qt(Rd, { title: M(ne) }, null, 8, ["title"]),
				Qt(su, { store: M(i) }, null, 8, ["store"]),
				Qt(lu, { store: M(i) }, null, 8, ["store"]),
				M(i).indexTab.value ? (Z(), X(Pd, {
					key: 2,
					store: M(i)
				}, null, 8, ["store"])) : U("", !0),
				M(Q).open ? (Z(), X(iu, {
					key: 3,
					host: e.host,
					settings: e.settings,
					store: M(i),
					onClose: k
				}, null, 8, [
					"host",
					"settings",
					"store"
				])) : U("", !0),
				M(i).steps.value.length ? U("", !0) : (Z(), K("div", vf, "当前聊天没有可演出的内容。")),
				J("div", yf, [J("div", {
					ref_key: "probeEl",
					ref: ce,
					class: "igs-dialog",
					"data-igs-dialog-skin": u.value.id
				}, [...n[5] ||= [J("div", { class: "igs-text" }, "　", -1)]], 8, bf)])
			]),
			g.value && !M(v).active.value ? (Z(!0), K(Y, { key: 0 }, z(M(Ct), (e) => (Z(), K("div", {
				key: e,
				class: "stgal-resize-handle",
				"data-stgal-corner": e,
				"aria-hidden": "true",
				onPointerdown: (t) => M(_).onCornerPointerDown(e, t),
				onClick: n[3] ||= R(() => {}, ["stop"])
			}, null, 40, xf))), 128)) : U("", !0)
		], 14, uf)], 8, lf));
	}
}), Cf = "stgal-root", wf = null, Tf = null;
function Ef() {
	return !!document.getElementById(Cf);
}
function Df(e, t) {
	if (document.getElementById(Cf)) return;
	let n = document.createElement("div");
	n.id = Cf, document.body.appendChild(n), wf = Bt(Sf, {
		host: e,
		settings: t,
		onClose: () => Of()
	}), wf.mount(n), Tf = vl(n);
}
function Of() {
	Tf?.(), Tf = null, wf &&= (wf.unmount(), null), document.getElementById(Cf)?.remove();
}
// src/host/power.ts
var kf = /* @__PURE__ */ new Set();
function Af(e) {
	return kf.add(e), () => kf.delete(e);
}
async function jf(e, t, n) {
	if (t.enabled !== n) {
		t.enabled = n, j(e), n || Of();
		for (let e of kf) e(n);
		await br(e, t), await Dt({
			host: e,
			settings: t
		});
	}
}
// src/ui/qr-entry.ts
var Mf = "stgal-qr", Nf = "ST-Gal", Pf = null, Ff = null;
function If() {
	Ff?.remove(), Ff = null;
}
function Lf(e, t) {
	If();
	let n = document.createElement("div");
	n.className = "ctx-blocker", n.dataset.stgal = "qr-menu", n.addEventListener("click", If);
	let r = document.createElement("ul");
	r.className = "list-group ctx-menu", r.style.bottom = `${window.innerHeight - e.clientY}px`, r.style.left = `${e.clientX}px`;
	for (let e of t) {
		let t = document.createElement("li");
		t.className = "list-group-item ctx-item", t.dataset.stgalQrItem = e.key, t.innerHTML = `<div class="qr--button-icon fa-solid ${e.icon}"></div><div class="qr--button-label"></div>`, t.querySelector(".qr--button-label").textContent = e.label, t.addEventListener("click", (t) => {
			t.stopPropagation(), If(), e.run();
		}), r.append(t);
	}
	n.append(r), document.body.append(n), Ff = n;
}
function Rf() {
	let e = document.getElementById("qr--bar") ?? document.querySelector("#qr--popout .qr--body");
	return e ? e.querySelector(":scope > .qr--buttons") ?? e : null;
}
function zf(e, t, n) {
	let r = document.createElement("div");
	r.id = Mf, r.className = "qr--buttons";
	let i = document.createElement("div");
	i.className = "qr--button menu_button qr--hasCtx interactable", i.tabIndex = 0, i.setAttribute("role", "button"), i.dataset.stgal = "qr-button", i.innerHTML = `<div class="qr--button-icon fa-solid qr--hidden"></div><div class="qr--button-label">${Nf}</div><div class="qr--button-expander" title="ST-Gal 菜单" data-stgal="qr-expander">⋮</div>`;
	let a = () => {
		i.classList.toggle("stgal-qr-off", !t.enabled), i.title = t.enabled ? "ST-Gal：打开演出（⋮ 更多）" : "ST-Gal 已关闭（点击打开菜单）";
	};
	a();
	let o = () => [
		t.enabled ? {
			key: "off",
			icon: "fa-power-off",
			label: "关闭 GAL",
			run: () => void jf(e, t, !1)
		} : {
			key: "on",
			icon: "fa-power-off",
			label: "启用 GAL",
			run: () => void jf(e, t, !0)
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
		t.enabled ? n.openReader() : Lf(e, o());
	}), i.addEventListener("contextmenu", (e) => {
		e.preventDefault(), e.stopPropagation(), Lf(e, o());
	}), i.querySelector(".qr--button-expander").addEventListener("click", (e) => {
		e.preventDefault(), e.stopPropagation(), Lf(e, o());
	}), r.stgalSync = a, r.append(i), r;
}
function Bf(e, t, n) {
	let r = document.getElementById(Mf);
	if (!t.entry.qr) {
		r?.remove();
		return;
	}
	let i = Rf();
	i && (r && r.parentElement === i || (r?.remove(), i.append(zf(e, t, n))));
}
function Vf(e, t, n) {
	if (Pf) return;
	let r = () => Bf(e, t, n);
	Pf = new MutationObserver(r);
	let i = document.getElementById("send_form");
	i && Pf.observe(i, {
		childList: !0,
		subtree: !0
	}), Pf.observe(document.body, { childList: !0 }), Af(() => document.getElementById(Mf)?.stgalSync?.()), r();
}
function Hf(e, t, n) {
	Bf(e, t, n);
}
// src/ui/settings-panel.ts
var Uf = "stgal-settings-panel", Wf = [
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
function Gf(e, t, n) {
	return `
        <label class="checkbox_label">
            <input type="checkbox" data-stgal="${e}" ${t ? "checked" : ""}>
            <span>${n}</span>
        </label>`;
}
function Kf(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Uf)) return;
	let i = document.createElement("div");
	i.id = Uf, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                ${Gf("enabled", t.enabled, "<b>启用 ST-GaL</b>（关闭后不注入任何提示词、停用全部模块、不自动出图；也可在 QR 栏 ST-Gal 的 ⋮ 菜单里切换）")}
                ${Gf("qr", t.entry.qr, "在快速回复（QR）栏显示 ST-Gal 按钮")}
                ${Gf("wand", t.entry.wand, "在魔法棒菜单显示入口")}
                ${Gf("prompt", t.prompt.enabled, "向模型注入演出标签说明与图包素材清单")}
                <hr>
                <b>可选模块</b>
                ${Wf.map(([e, n]) => Gf(`mod-${e}`, t.modules[e] === !0, n)).join("")}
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
		jf(e, t, n.target.checked);
	}), Af((e) => {
		a("enabled").checked = e;
	}), a("qr").addEventListener("change", (r) => {
		t.entry.qr = r.target.checked, j(e), Hf(e, t, n);
	}), a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Rn(t), j(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, j(e), br(e, t);
	});
	for (let [n, , r] of Wf) a(`mod-${n}`).addEventListener("change", (i) => {
		t.modules[n] = i.target.checked, j(e), r === "sync" ? Dt({
			host: e,
			settings: t
		}) : r === "shop" && wn.value?.refresh();
	});
	a("open-settings").addEventListener("click", () => n.openSettings()), window.addEventListener("stgal:settings-replaced", () => {
		a("enabled").checked = t.enabled, a("qr").checked = t.entry.qr, a("wand").checked = t.entry.wand, a("prompt").checked = t.prompt.enabled;
		for (let [e] of Wf) a(`mod-${e}`).checked = t.modules[e] === !0;
		Hf(e, t, n), Dt({
			host: e,
			settings: t
		});
	}), r.appendChild(i);
}
// src/cg/auto.ts
var qf = !1;
async function Jf(e, t) {
	if (qf) return 0;
	qf = !0;
	let n = 0;
	try {
		let r = (await rn(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = rt(r.map((e) => sn(e.index, e.name, e.isUser, e.text)));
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
		qf = !1;
	}
	return n;
}
function Yf(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.enabled && t.cg.auto && Jf(e, t);
	});
}
// src/main.ts
async function Xf() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Pn();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = ut(e);
	We(new URL(
		/* @vite-ignore */
		"../",
		import.meta.url
	).href), vt(t.theme), un(e, t);
	let n = {
		openReader: () => {
			t.enabled && Df(e, t);
		},
		closeReader: () => Of(),
		openSettings: () => {
			let n = Ef();
			n || Df(e, t), oa({ closeReader: !n });
		}
	};
	Ln(e, t, n), Vf(e, t, n), Kf(e, t, n), xr(e, t), Yf(e, t), Fn(), await Dt({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Zf() {
	Xf();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Zf) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Zf, { once: !0 }) : Zf();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
