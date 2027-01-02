import { F as e, M as t, d as n, f as r, g as i, h as a, j as o, k as s, l as c, m as l, p as u, u as d, y as f } from "./runtime-dom.esm-bundler.js";
import { h as p, it as m, nt as h, ot as g } from "./reactivity.esm-bundler.js";
import { n as _ } from "./character-hook.js";
import { a as v } from "./model.js";
import { n as y } from "./stats-hook.js";
// src/modules/hud/HudBar.vue?vue&type=script&setup=true&lang.ts
var b = ["data-stgal-hud-suppressed", "aria-hidden"], x = {
	key: 0,
	class: "stgal-hud-scene",
	"data-stgal-hud-scene": ""
}, S = { key: 1 }, C = {
	key: 0,
	class: "stgal-hud-card"
}, w = { key: 0 }, T = ["data-stgal-hud-person"], E = ["title"], D = {
	key: 1,
	class: "stgal-hud-stats"
}, O = ["data-stgal-hud-stat"], k = ["title"], A = {
	class: "stgal-hud-person",
	"data-stgal-hud-money": ""
}, j = {
	key: 0,
	class: "stgal-hud-person",
	"data-stgal-hud-points": ""
}, M = /* @__PURE__ */ f({
	__name: "HudBar",
	props: {
		scene: {},
		showPeople: { type: Boolean },
		card: {},
		cast: {},
		suppressed: { type: Boolean }
	},
	setup(f, { expose: M }) {
		let N = f, P = p(!1);
		function F() {
			return P.value ? (P.value = !1, !0) : !1;
		}
		M({ dismiss: F });
		let I = n(() => N.card?.text.split(/\r?\n/).map((e) => {
			let t = /^([^:：]{1,24})[:：]\s*(.+)$/.exec(e.trim());
			return t ? {
				label: t[1],
				value: t[2]
			} : {
				label: "",
				value: e
			};
		})), L = n(() => [
			N.scene.location,
			N.scene.time,
			N.scene.weather
		].filter(Boolean)), R = n(() => {
			let e = _.value;
			return !N.showPeople || !e ? [] : [...new Set(N.cast)].filter((t) => e[t]).map((t) => {
				let n = e[t];
				return {
					name: t,
					favor: n.favor,
					label: v(n.favor),
					mood: n.mood,
					width: `${(n.favor + 100) / 2}%`
				};
			});
		}), z = n(() => {
			let e = y.value;
			return e ? {
				bars: e.bars.map((e) => ({
					...e,
					width: `${Math.round(e.value / e.max * 100)}%`
				})),
				money: `${e.money}${e.currency}`,
				points: e.points ? `${e.points.value}` : "",
				pointsName: e.points?.name ?? ""
			} : null;
		}), B = n(() => !!(N.card || R.value.length || z.value));
		return (n, p) => L.value.length || B.value ? (s(), a("div", {
			key: 0,
			class: h(["stgal-hud", { "stgal-hud-suppressed": f.suppressed }]),
			"data-stgal-hud": "",
			"data-stgal-hud-suppressed": f.suppressed || void 0,
			"aria-hidden": f.suppressed || void 0,
			onWheel: p[1] ||= c(() => {}, ["stop"]),
			onClick: p[2] ||= c(() => {}, ["stop"])
		}, [(s(), u(t(B.value ? "button" : "div"), {
			class: "stgal-hud-toggle",
			type: B.value ? "button" : void 0,
			"data-stgal-hud-toggle": B.value || void 0,
			"aria-expanded": B.value ? P.value : void 0,
			onClick: p[0] ||= (e) => P.value = B.value && !P.value
		}, {
			default: e(() => [L.value.length ? (s(), a("span", x, g(L.value.join(" · ")), 1)) : l("", !0), B.value ? (s(), a("b", S, [p[3] ||= i("状态 ", -1), r("span", null, g(P.value ? "−" : "＋"), 1)])) : l("", !0)]),
			_: 1
		}, 8, [
			"type",
			"data-stgal-hud-toggle",
			"aria-expanded"
		])), B.value && P.value ? (s(), a("div", {
			key: f.card?.floor,
			class: "stgal-hud-body",
			tabindex: "0"
		}, [
			f.card ? (s(), a("section", C, [r("small", null, "角色卡 · #" + g(f.card.floor), 1), (s(!0), a(d, null, o(I.value, (e, t) => (s(), a("div", {
				key: t,
				class: "stgal-hud-row"
			}, [e.label ? (s(), a("b", w, g(e.label), 1)) : l("", !0), r("span", null, g(e.value), 1)]))), 128))])) : l("", !0),
			(s(!0), a(d, null, o(R.value, (e) => (s(), a("span", {
				key: e.name,
				class: "stgal-hud-person",
				"data-stgal-hud-person": e.name
			}, [
				r("b", null, g(e.name), 1),
				r("span", {
					class: "stgal-hud-favor",
					title: `好感 ${e.favor}（${e.label}）`
				}, [r("span", {
					class: "stgal-hud-favor-fill",
					style: m({ width: e.width })
				}, null, 4)], 8, E),
				r("small", null, [i(g(e.favor) + " " + g(e.label), 1), e.mood ? (s(), a(d, { key: 0 }, [i(" · " + g(e.mood), 1)], 64)) : l("", !0)])
			], 8, T))), 128)),
			z.value ? (s(), a("section", D, [
				(s(!0), a(d, null, o(z.value.bars, (e) => (s(), a("span", {
					key: e.name,
					class: "stgal-hud-person",
					"data-stgal-hud-stat": e.name
				}, [
					r("b", null, g(e.name), 1),
					r("span", {
						class: "stgal-hud-favor",
						title: `${e.name} ${e.value}/${e.max}`
					}, [r("span", {
						class: "stgal-hud-favor-fill",
						style: m({ width: e.width })
					}, null, 4)], 8, k),
					r("small", null, g(e.value) + "/" + g(e.max), 1)
				], 8, O))), 128)),
				r("span", A, [p[4] ||= r("b", null, "金钱", -1), r("small", null, g(z.value.money), 1)]),
				z.value.points ? (s(), a("span", j, [r("b", null, g(z.value.pointsName), 1), r("small", null, g(z.value.points), 1)])) : l("", !0)
			])) : l("", !0)
		])) : l("", !0)], 42, b)) : l("", !0);
	}
});
export { M as default };
