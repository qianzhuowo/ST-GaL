import { E as e, a as t, c as n, d as r, l as i, m as a, o, r as s, w as c } from "./runtime-core.esm-bundler.js";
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
}, w = /* @__PURE__ */ a({
	__name: "HudBar",
	props: {
		scene: {},
		cast: {}
	},
	setup(a) {
		let w = a, T = u(typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches), E = t(() => [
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
		return (t, a) => k.value ? n("", !0) : (c(), i("div", {
			key: 0,
			class: l(["stgal-hud", { "stgal-hud-collapsed": T.value }]),
			"data-stgal-hud": ""
		}, [o("button", {
			type: "button",
			class: "stgal-hud-toggle",
			title: T.value ? "展开状态栏" : "收起状态栏",
			"data-stgal-hud-toggle": "",
			onClick: a[0] ||= (e) => T.value = !T.value
		}, d(T.value ? "ⓘ" : "−"), 9, g), T.value ? n("", !0) : (c(), i(s, { key: 0 }, [
			E.value.length ? (c(), i("span", _, d(E.value.join(" · ")), 1)) : n("", !0),
			(c(!0), i(s, null, e(D.value, (e) => (c(), i("span", {
				key: e.name,
				class: "stgal-hud-person",
				"data-stgal-hud-person": e.name
			}, [
				o("b", null, d(e.name), 1),
				o("span", {
					class: "stgal-hud-favor",
					title: `好感 ${e.favor}（${e.label}）`
				}, [o("span", {
					class: "stgal-hud-favor-fill",
					style: f({ width: e.width })
				}, null, 4)], 8, y),
				o("small", null, [r(d(e.favor) + " " + d(e.label), 1), e.mood ? (c(), i(s, { key: 0 }, [r(" · " + d(e.mood), 1)], 64)) : n("", !0)])
			], 8, v))), 128)),
			O.value ? (c(), i(s, { key: 1 }, [
				(c(!0), i(s, null, e(O.value.bars, (e) => (c(), i("span", {
					key: e.name,
					class: "stgal-hud-person",
					"data-stgal-hud-stat": e.name
				}, [
					o("b", null, d(e.name), 1),
					o("span", {
						class: "stgal-hud-favor",
						title: `${e.name} ${e.value}/${e.max}`
					}, [o("span", {
						class: "stgal-hud-favor-fill",
						style: f({ width: e.width })
					}, null, 4)], 8, x),
					o("small", null, d(e.value) + "/" + d(e.max), 1)
				], 8, b))), 128)),
				o("span", S, [a[1] ||= o("b", null, "金钱", -1), o("small", null, d(O.value.money), 1)]),
				O.value.points ? (c(), i("span", C, [o("b", null, d(O.value.pointsName), 1), o("small", null, d(O.value.points), 1)])) : n("", !0)
			], 64)) : n("", !0)
		], 64))], 2));
	}
});
export { w as default };
