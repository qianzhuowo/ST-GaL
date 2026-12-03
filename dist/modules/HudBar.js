import { d as e, g as t, h as n, i as r, l as i, o as a, r as o, s, t as c } from "./runtime-core.esm-bundler.js";
import { et as l, m as u, rt as d, tt as f } from "./reactivity.esm-bundler.js";
import { n as p } from "./character-hook.js";
import { a as m } from "./model.js";
import { n as h } from "./stats-hook.js";
// src/modules/hud/HudBar.vue?vue&type=script&setup=true&lang.ts
var g = ["title"], _ = {
	key: 0,
	class: "stgal-hud-scene",
	"data-stgal-hud-scene": ""
}, v = ["data-stgal-hud-person"], y = ["title"], b = ["data-stgal-hud-stat"], x = ["title"], S = {
	class: "stgal-hud-person",
	"data-stgal-hud-money": ""
}, C = {
	key: 0,
	class: "stgal-hud-person",
	"data-stgal-hud-points": ""
}, w = /* @__PURE__ */ e({
	__name: "HudBar",
	props: {
		scene: {},
		cast: {}
	},
	setup(e) {
		let w = e, T = u(typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches), E = o(() => [
			w.scene.location,
			w.scene.time,
			w.scene.weather
		].filter(Boolean)), D = o(() => {
			let e = p.value;
			return e ? [...new Set(w.cast.filter((e) => !!e))].filter((t) => e[t]).map((t) => {
				let n = e[t];
				return {
					name: t,
					favor: n.favor,
					label: m(n.favor),
					mood: n.mood,
					width: `${(n.favor + 100) / 2}%`
				};
			}) : [];
		}), O = o(() => {
			let e = h.value;
			return e ? {
				bars: e.bars.map((e) => ({
					...e,
					width: `${Math.round(e.value / e.max * 100)}%`
				})),
				money: `${e.money}${e.currency}`,
				points: e.points ? `${e.points.value}` : "",
				pointsName: e.points?.name ?? ""
			} : null;
		}), k = o(() => !E.value.length && !D.value.length && !O.value);
		return (e, o) => k.value ? a("", !0) : (n(), s("div", {
			key: 0,
			class: l(["stgal-hud", { "stgal-hud-collapsed": T.value }]),
			"data-stgal-hud": ""
		}, [r("button", {
			type: "button",
			class: "stgal-hud-toggle",
			title: T.value ? "展开状态栏" : "收起状态栏",
			"data-stgal-hud-toggle": "",
			onClick: o[0] ||= (e) => T.value = !T.value
		}, d(T.value ? "ⓘ" : "−"), 9, g), T.value ? a("", !0) : (n(), s(c, { key: 0 }, [
			E.value.length ? (n(), s("span", _, d(E.value.join(" · ")), 1)) : a("", !0),
			(n(!0), s(c, null, t(D.value, (e) => (n(), s("span", {
				key: e.name,
				class: "stgal-hud-person",
				"data-stgal-hud-person": e.name
			}, [
				r("b", null, d(e.name), 1),
				r("span", {
					class: "stgal-hud-favor",
					title: `好感 ${e.favor}（${e.label}）`
				}, [r("span", {
					class: "stgal-hud-favor-fill",
					style: f({ width: e.width })
				}, null, 4)], 8, y),
				r("small", null, [i(d(e.favor) + " " + d(e.label), 1), e.mood ? (n(), s(c, { key: 0 }, [i(" · " + d(e.mood), 1)], 64)) : a("", !0)])
			], 8, v))), 128)),
			O.value ? (n(), s(c, { key: 1 }, [
				(n(!0), s(c, null, t(O.value.bars, (e) => (n(), s("span", {
					key: e.name,
					class: "stgal-hud-person",
					"data-stgal-hud-stat": e.name
				}, [
					r("b", null, d(e.name), 1),
					r("span", {
						class: "stgal-hud-favor",
						title: `${e.name} ${e.value}/${e.max}`
					}, [r("span", {
						class: "stgal-hud-favor-fill",
						style: f({ width: e.width })
					}, null, 4)], 8, x),
					r("small", null, d(e.value) + "/" + d(e.max), 1)
				], 8, b))), 128)),
				r("span", S, [o[1] ||= r("b", null, "金钱", -1), r("small", null, d(O.value.money), 1)]),
				O.value.points ? (n(), s("span", C, [r("b", null, d(O.value.pointsName), 1), r("small", null, d(O.value.points), 1)])) : a("", !0)
			], 64)) : a("", !0)
		], 64))], 2));
	}
});
export { w as default };
