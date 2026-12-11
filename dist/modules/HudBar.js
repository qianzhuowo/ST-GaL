import { E as e, a as t, c as n, d as r, l as i, m as a, o, r as s, w as c } from "./runtime-core.esm-bundler.js";
import { et as l, m as u, rt as d, tt as f } from "./reactivity.esm-bundler.js";
import { n as p } from "./character-hook.js";
import { a as m } from "./model.js";
import { n as h } from "./stats-hook.js";
// src/modules/hud/HudBar.vue?vue&type=script&setup=true&lang.ts
var g = ["data-stgal-hud-suppressed", "aria-hidden"], _ = ["title"], v = {
	key: 0,
	class: "stgal-hud-scene",
	"data-stgal-hud-scene": ""
}, y = ["data-stgal-hud-person"], b = ["title"], x = ["data-stgal-hud-stat"], S = ["title"], C = {
	class: "stgal-hud-person",
	"data-stgal-hud-money": ""
}, w = {
	key: 0,
	class: "stgal-hud-person",
	"data-stgal-hud-points": ""
}, T = /* @__PURE__ */ a({
	__name: "HudBar",
	props: {
		scene: {},
		cast: {},
		suppressed: { type: Boolean }
	},
	setup(a) {
		let T = a, E = u(typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches), D = t(() => [
			T.scene.location,
			T.scene.time,
			T.scene.weather
		].filter(Boolean)), O = t(() => {
			let e = p.value;
			return e ? [...new Set(T.cast)].filter((t) => e[t]).map((t) => {
				let n = e[t];
				return {
					name: t,
					favor: n.favor,
					label: m(n.favor),
					mood: n.mood,
					width: `${(n.favor + 100) / 2}%`
				};
			}) : [];
		}), k = t(() => {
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
		}), A = t(() => !D.value.length && !O.value.length && !k.value);
		return (t, u) => A.value ? n("", !0) : (c(), i("div", {
			key: 0,
			class: l(["stgal-hud", {
				"stgal-hud-collapsed": E.value,
				"stgal-hud-suppressed": a.suppressed
			}]),
			"data-stgal-hud": "",
			"data-stgal-hud-suppressed": a.suppressed || void 0,
			"aria-hidden": a.suppressed || void 0
		}, [o("button", {
			type: "button",
			class: "stgal-hud-toggle",
			title: E.value ? "展开状态栏" : "收起状态栏",
			"data-stgal-hud-toggle": "",
			onClick: u[0] ||= (e) => E.value = !E.value
		}, d(E.value ? "ⓘ" : "−"), 9, _), E.value ? n("", !0) : (c(), i(s, { key: 0 }, [
			D.value.length ? (c(), i("span", v, d(D.value.join(" · ")), 1)) : n("", !0),
			(c(!0), i(s, null, e(O.value, (e) => (c(), i("span", {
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
				}, null, 4)], 8, b),
				o("small", null, [r(d(e.favor) + " " + d(e.label), 1), e.mood ? (c(), i(s, { key: 0 }, [r(" · " + d(e.mood), 1)], 64)) : n("", !0)])
			], 8, y))), 128)),
			k.value ? (c(), i(s, { key: 1 }, [
				(c(!0), i(s, null, e(k.value.bars, (e) => (c(), i("span", {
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
					}, null, 4)], 8, S),
					o("small", null, d(e.value) + "/" + d(e.max), 1)
				], 8, x))), 128)),
				o("span", C, [u[1] ||= o("b", null, "金钱", -1), o("small", null, d(k.value.money), 1)]),
				k.value.points ? (c(), i("span", w, [o("b", null, d(k.value.pointsName), 1), o("small", null, d(k.value.points), 1)])) : n("", !0)
			], 64)) : n("", !0)
		], 64))], 10, g));
	}
});
export { T as default };
