import { E as e, O as t, a as n, c as r, d as i, l as a, m as o, o as s, r as c } from "./runtime-core.esm-bundler.js";
import { h as l, it as u, nt as d, ot as f } from "./reactivity.esm-bundler.js";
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
}, T = /* @__PURE__ */ o({
	__name: "HudBar",
	props: {
		scene: {},
		cast: {},
		suppressed: { type: Boolean }
	},
	setup(o) {
		let T = o, E = l(typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches), D = n(() => [
			T.scene.location,
			T.scene.time,
			T.scene.weather
		].filter(Boolean)), O = n(() => {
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
		}), k = n(() => {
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
		}), A = n(() => !D.value.length && !O.value.length && !k.value);
		return (n, l) => A.value ? r("", !0) : (e(), a("div", {
			key: 0,
			class: d(["stgal-hud", {
				"stgal-hud-collapsed": E.value,
				"stgal-hud-suppressed": o.suppressed
			}]),
			"data-stgal-hud": "",
			"data-stgal-hud-suppressed": o.suppressed || void 0,
			"aria-hidden": o.suppressed || void 0
		}, [s("button", {
			type: "button",
			class: "stgal-hud-toggle",
			title: E.value ? "展开状态栏" : "收起状态栏",
			"data-stgal-hud-toggle": "",
			onClick: l[0] ||= (e) => E.value = !E.value
		}, f(E.value ? "ⓘ" : "−"), 9, _), E.value ? r("", !0) : (e(), a(c, { key: 0 }, [
			D.value.length ? (e(), a("span", v, f(D.value.join(" · ")), 1)) : r("", !0),
			(e(!0), a(c, null, t(O.value, (t) => (e(), a("span", {
				key: t.name,
				class: "stgal-hud-person",
				"data-stgal-hud-person": t.name
			}, [
				s("b", null, f(t.name), 1),
				s("span", {
					class: "stgal-hud-favor",
					title: `好感 ${t.favor}（${t.label}）`
				}, [s("span", {
					class: "stgal-hud-favor-fill",
					style: u({ width: t.width })
				}, null, 4)], 8, b),
				s("small", null, [i(f(t.favor) + " " + f(t.label), 1), t.mood ? (e(), a(c, { key: 0 }, [i(" · " + f(t.mood), 1)], 64)) : r("", !0)])
			], 8, y))), 128)),
			k.value ? (e(), a(c, { key: 1 }, [
				(e(!0), a(c, null, t(k.value.bars, (t) => (e(), a("span", {
					key: t.name,
					class: "stgal-hud-person",
					"data-stgal-hud-stat": t.name
				}, [
					s("b", null, f(t.name), 1),
					s("span", {
						class: "stgal-hud-favor",
						title: `${t.name} ${t.value}/${t.max}`
					}, [s("span", {
						class: "stgal-hud-favor-fill",
						style: u({ width: t.width })
					}, null, 4)], 8, S),
					s("small", null, f(t.value) + "/" + f(t.max), 1)
				], 8, x))), 128)),
				s("span", C, [l[1] ||= s("b", null, "金钱", -1), s("small", null, f(k.value.money), 1)]),
				k.value.points ? (e(), a("span", w, [s("b", null, f(k.value.pointsName), 1), s("small", null, f(k.value.points), 1)])) : r("", !0)
			], 64)) : r("", !0)
		], 64))], 10, g));
	}
});
export { T as default };
