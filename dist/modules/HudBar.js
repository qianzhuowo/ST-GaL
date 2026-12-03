import { d as e, g as t, h as n, i as r, l as i, o as a, r as o, s, t as c } from "./runtime-core.esm-bundler.js";
import { et as l, m as u, rt as d, tt as f } from "./reactivity.esm-bundler.js";
import { n as p } from "./character-hook.js";
import { a as m } from "./model.js";
import { t as h } from "./stats-hook.js";
// src/modules/hud/HudBar.vue?vue&type=script&setup=true&lang.ts
var g = ["title"], _ = {
	key: 0,
	class: "stgal-hud-scene",
	"data-stgal-hud-scene": ""
}, v = ["data-stgal-hud-person"], y = ["title"], b = ["data-stgal-hud-stat"], x = ["title"], S = {
	class: "stgal-hud-person",
	"data-stgal-hud-money": ""
}, C = /* @__PURE__ */ e({
	__name: "HudBar",
	props: {
		scene: {},
		cast: {}
	},
	setup(e) {
		let C = e, w = u(typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches), T = o(() => [
			C.scene.location,
			C.scene.time,
			C.scene.weather
		].filter(Boolean)), E = o(() => {
			let e = p.value;
			return e ? [...new Set(C.cast.filter((e) => !!e))].filter((t) => e[t]).map((t) => {
				let n = e[t];
				return {
					name: t,
					favor: n.favor,
					label: m(n.favor),
					mood: n.mood,
					width: `${(n.favor + 100) / 2}%`
				};
			}) : [];
		}), D = o(() => {
			let e = h.value;
			return e ? {
				bars: e.bars.map((e) => ({
					...e,
					width: `${Math.round(e.value / e.max * 100)}%`
				})),
				money: `${e.money}${e.currency}`
			} : null;
		}), O = o(() => !T.value.length && !E.value.length && !D.value);
		return (e, o) => O.value ? a("", !0) : (n(), s("div", {
			key: 0,
			class: l(["stgal-hud", { "stgal-hud-collapsed": w.value }]),
			"data-stgal-hud": ""
		}, [r("button", {
			type: "button",
			class: "stgal-hud-toggle",
			title: w.value ? "展开状态栏" : "收起状态栏",
			"data-stgal-hud-toggle": "",
			onClick: o[0] ||= (e) => w.value = !w.value
		}, d(w.value ? "ⓘ" : "−"), 9, g), w.value ? a("", !0) : (n(), s(c, { key: 0 }, [
			T.value.length ? (n(), s("span", _, d(T.value.join(" · ")), 1)) : a("", !0),
			(n(!0), s(c, null, t(E.value, (e) => (n(), s("span", {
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
			D.value ? (n(), s(c, { key: 1 }, [(n(!0), s(c, null, t(D.value.bars, (e) => (n(), s("span", {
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
			], 8, b))), 128)), r("span", S, [o[1] ||= r("b", null, "金钱", -1), r("small", null, d(D.value.money), 1)])], 64)) : a("", !0)
		], 64))], 2));
	}
});
export { C as default };
