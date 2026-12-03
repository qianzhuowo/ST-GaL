import { d as e, g as t, h as n, i as r, l as i, o as a, r as o, s, t as c } from "./runtime-core.esm-bundler.js";
import { et as l, m as u, rt as d, tt as f } from "./reactivity.esm-bundler.js";
import { n as p } from "./character-hook.js";
import { i as m } from "./model.js";
// src/modules/hud/HudBar.vue?vue&type=script&setup=true&lang.ts
var h = ["title"], g = {
	key: 0,
	class: "stgal-hud-scene",
	"data-stgal-hud-scene": ""
}, _ = ["data-stgal-hud-person"], v = ["title"], y = /* @__PURE__ */ e({
	__name: "HudBar",
	props: {
		scene: {},
		cast: {}
	},
	setup(e) {
		let y = e, b = u(typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches), x = o(() => [
			y.scene.location,
			y.scene.time,
			y.scene.weather
		].filter(Boolean)), S = o(() => {
			let e = p.value;
			return e ? [...new Set(y.cast.filter((e) => !!e))].filter((t) => e[t]).map((t) => {
				let n = e[t];
				return {
					name: t,
					favor: n.favor,
					label: m(n.favor),
					mood: n.mood,
					width: `${(n.favor + 100) / 2}%`
				};
			}) : [];
		}), C = o(() => !x.value.length && !S.value.length);
		return (e, o) => C.value ? a("", !0) : (n(), s("div", {
			key: 0,
			class: l(["stgal-hud", { "stgal-hud-collapsed": b.value }]),
			"data-stgal-hud": ""
		}, [r("button", {
			type: "button",
			class: "stgal-hud-toggle",
			title: b.value ? "展开状态栏" : "收起状态栏",
			"data-stgal-hud-toggle": "",
			onClick: o[0] ||= (e) => b.value = !b.value
		}, d(b.value ? "ⓘ" : "−"), 9, h), b.value ? a("", !0) : (n(), s(c, { key: 0 }, [x.value.length ? (n(), s("span", g, d(x.value.join(" · ")), 1)) : a("", !0), (n(!0), s(c, null, t(S.value, (e) => (n(), s("span", {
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
			}, null, 4)], 8, v),
			r("small", null, [i(d(e.favor) + " " + d(e.label), 1), e.mood ? (n(), s(c, { key: 0 }, [i(" · " + d(e.mood), 1)], 64)) : a("", !0)])
		], 8, _))), 128))], 64))], 2));
	}
});
export { y as default };
