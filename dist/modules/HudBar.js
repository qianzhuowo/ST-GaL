import { S as e, a as t, b as n, c as r, d as i, l as a, m as o, o as s, r as c } from "./runtime-core.esm-bundler.js";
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
}, w = /* @__PURE__ */ o({
	__name: "HudBar",
	props: {
		scene: {},
		cast: {}
	},
	setup(o) {
		let w = o, T = u(typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches), E = t(() => [
			w.scene.location,
			w.scene.time,
			w.scene.weather
		].filter(Boolean)), D = t(() => {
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
		}), O = t(() => {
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
		}), k = t(() => !E.value.length && !D.value.length && !O.value);
		return (t, o) => k.value ? r("", !0) : (n(), a("div", {
			key: 0,
			class: l(["stgal-hud", { "stgal-hud-collapsed": T.value }]),
			"data-stgal-hud": ""
		}, [s("button", {
			type: "button",
			class: "stgal-hud-toggle",
			title: T.value ? "展开状态栏" : "收起状态栏",
			"data-stgal-hud-toggle": "",
			onClick: o[0] ||= (e) => T.value = !T.value
		}, d(T.value ? "ⓘ" : "−"), 9, g), T.value ? r("", !0) : (n(), a(c, { key: 0 }, [
			E.value.length ? (n(), a("span", _, d(E.value.join(" · ")), 1)) : r("", !0),
			(n(!0), a(c, null, e(D.value, (e) => (n(), a("span", {
				key: e.name,
				class: "stgal-hud-person",
				"data-stgal-hud-person": e.name
			}, [
				s("b", null, d(e.name), 1),
				s("span", {
					class: "stgal-hud-favor",
					title: `好感 ${e.favor}（${e.label}）`
				}, [s("span", {
					class: "stgal-hud-favor-fill",
					style: f({ width: e.width })
				}, null, 4)], 8, y),
				s("small", null, [i(d(e.favor) + " " + d(e.label), 1), e.mood ? (n(), a(c, { key: 0 }, [i(" · " + d(e.mood), 1)], 64)) : r("", !0)])
			], 8, v))), 128)),
			O.value ? (n(), a(c, { key: 1 }, [
				(n(!0), a(c, null, e(O.value.bars, (e) => (n(), a("span", {
					key: e.name,
					class: "stgal-hud-person",
					"data-stgal-hud-stat": e.name
				}, [
					s("b", null, d(e.name), 1),
					s("span", {
						class: "stgal-hud-favor",
						title: `${e.name} ${e.value}/${e.max}`
					}, [s("span", {
						class: "stgal-hud-favor-fill",
						style: f({ width: e.width })
					}, null, 4)], 8, x),
					s("small", null, d(e.value) + "/" + d(e.max), 1)
				], 8, b))), 128)),
				s("span", S, [o[1] ||= s("b", null, "金钱", -1), s("small", null, d(O.value.money), 1)]),
				O.value.points ? (n(), a("span", C, [s("b", null, d(O.value.pointsName), 1), s("small", null, d(O.value.points), 1)])) : r("", !0)
			], 64)) : r("", !0)
		], 64))], 2));
	}
});
export { w as default };
