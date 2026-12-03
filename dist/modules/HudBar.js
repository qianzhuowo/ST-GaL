import { _ as e, d as t, i as n, l as r, o as i, r as a, s as o, t as s, y as c } from "./runtime-core.esm-bundler.js";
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
}, w = /* @__PURE__ */ t({
	__name: "HudBar",
	props: {
		scene: {},
		cast: {}
	},
	setup(t) {
		let w = t, T = u(typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches), E = a(() => [
			w.scene.location,
			w.scene.time,
			w.scene.weather
		].filter(Boolean)), D = a(() => {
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
		}), O = a(() => {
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
		}), k = a(() => !E.value.length && !D.value.length && !O.value);
		return (t, a) => k.value ? i("", !0) : (e(), o("div", {
			key: 0,
			class: l(["stgal-hud", { "stgal-hud-collapsed": T.value }]),
			"data-stgal-hud": ""
		}, [n("button", {
			type: "button",
			class: "stgal-hud-toggle",
			title: T.value ? "展开状态栏" : "收起状态栏",
			"data-stgal-hud-toggle": "",
			onClick: a[0] ||= (e) => T.value = !T.value
		}, d(T.value ? "ⓘ" : "−"), 9, g), T.value ? i("", !0) : (e(), o(s, { key: 0 }, [
			E.value.length ? (e(), o("span", _, d(E.value.join(" · ")), 1)) : i("", !0),
			(e(!0), o(s, null, c(D.value, (t) => (e(), o("span", {
				key: t.name,
				class: "stgal-hud-person",
				"data-stgal-hud-person": t.name
			}, [
				n("b", null, d(t.name), 1),
				n("span", {
					class: "stgal-hud-favor",
					title: `好感 ${t.favor}（${t.label}）`
				}, [n("span", {
					class: "stgal-hud-favor-fill",
					style: f({ width: t.width })
				}, null, 4)], 8, y),
				n("small", null, [r(d(t.favor) + " " + d(t.label), 1), t.mood ? (e(), o(s, { key: 0 }, [r(" · " + d(t.mood), 1)], 64)) : i("", !0)])
			], 8, v))), 128)),
			O.value ? (e(), o(s, { key: 1 }, [
				(e(!0), o(s, null, c(O.value.bars, (t) => (e(), o("span", {
					key: t.name,
					class: "stgal-hud-person",
					"data-stgal-hud-stat": t.name
				}, [
					n("b", null, d(t.name), 1),
					n("span", {
						class: "stgal-hud-favor",
						title: `${t.name} ${t.value}/${t.max}`
					}, [n("span", {
						class: "stgal-hud-favor-fill",
						style: f({ width: t.width })
					}, null, 4)], 8, x),
					n("small", null, d(t.value) + "/" + d(t.max), 1)
				], 8, b))), 128)),
				n("span", S, [a[1] ||= n("b", null, "金钱", -1), n("small", null, d(O.value.money), 1)]),
				O.value.points ? (e(), o("span", C, [n("b", null, d(O.value.pointsName), 1), n("small", null, d(O.value.points), 1)])) : i("", !0)
			], 64)) : i("", !0)
		], 64))], 2));
	}
});
export { w as default };
