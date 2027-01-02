import { A as e, O as t, P as n, d as r, f as i, g as a, h as o, j as s, l as c, m as l, p as u, u as d, y as f } from "./runtime-dom.esm-bundler.js";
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
		let I = r(() => N.card?.text.split(/\r?\n/).map((e) => {
			let t = /^([^:：]{1,24})[:：]\s*(.+)$/.exec(e.trim());
			return t ? {
				label: t[1],
				value: t[2]
			} : {
				label: "",
				value: e
			};
		})), L = r(() => [
			N.scene.location,
			N.scene.time,
			N.scene.weather
		].filter(Boolean)), R = r(() => {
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
		}), z = r(() => {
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
		}), B = r(() => !!(N.card || R.value.length || z.value));
		return (r, p) => L.value.length || B.value ? (t(), o("div", {
			key: 0,
			class: h(["stgal-hud", { "stgal-hud-suppressed": f.suppressed }]),
			"data-stgal-hud": "",
			"data-stgal-hud-suppressed": f.suppressed || void 0,
			"aria-hidden": f.suppressed || void 0,
			onWheel: p[1] ||= c(() => {}, ["stop"]),
			onClick: p[2] ||= c(() => {}, ["stop"])
		}, [(t(), u(s(B.value ? "button" : "div"), {
			class: "stgal-hud-toggle",
			type: B.value ? "button" : void 0,
			"data-stgal-hud-toggle": B.value || void 0,
			"aria-expanded": B.value ? P.value : void 0,
			onClick: p[0] ||= (e) => P.value = B.value && !P.value
		}, {
			default: n(() => [L.value.length ? (t(), o("span", x, g(L.value.join(" · ")), 1)) : l("", !0), B.value ? (t(), o("b", S, [p[3] ||= a("状态 ", -1), i("span", null, g(P.value ? "−" : "＋"), 1)])) : l("", !0)]),
			_: 1
		}, 8, [
			"type",
			"data-stgal-hud-toggle",
			"aria-expanded"
		])), B.value && P.value ? (t(), o("div", {
			key: f.card?.floor,
			class: "stgal-hud-body",
			tabindex: "0"
		}, [
			f.card ? (t(), o("section", C, [i("small", null, "角色卡 · #" + g(f.card.floor), 1), (t(!0), o(d, null, e(I.value, (e, n) => (t(), o("div", {
				key: n,
				class: "stgal-hud-row"
			}, [e.label ? (t(), o("b", w, g(e.label), 1)) : l("", !0), i("span", null, g(e.value), 1)]))), 128))])) : l("", !0),
			(t(!0), o(d, null, e(R.value, (e) => (t(), o("span", {
				key: e.name,
				class: "stgal-hud-person",
				"data-stgal-hud-person": e.name
			}, [
				i("b", null, g(e.name), 1),
				i("span", {
					class: "stgal-hud-favor",
					title: `好感 ${e.favor}（${e.label}）`
				}, [i("span", {
					class: "stgal-hud-favor-fill",
					style: m({ width: e.width })
				}, null, 4)], 8, E),
				i("small", null, [a(g(e.favor) + " " + g(e.label), 1), e.mood ? (t(), o(d, { key: 0 }, [a(" · " + g(e.mood), 1)], 64)) : l("", !0)])
			], 8, T))), 128)),
			z.value ? (t(), o("section", D, [
				(t(!0), o(d, null, e(z.value.bars, (e) => (t(), o("span", {
					key: e.name,
					class: "stgal-hud-person",
					"data-stgal-hud-stat": e.name
				}, [
					i("b", null, g(e.name), 1),
					i("span", {
						class: "stgal-hud-favor",
						title: `${e.name} ${e.value}/${e.max}`
					}, [i("span", {
						class: "stgal-hud-favor-fill",
						style: m({ width: e.width })
					}, null, 4)], 8, k),
					i("small", null, g(e.value) + "/" + g(e.max), 1)
				], 8, O))), 128)),
				i("span", A, [p[4] ||= i("b", null, "金钱", -1), i("small", null, g(z.value.money), 1)]),
				z.value.points ? (t(), o("span", j, [i("b", null, g(z.value.pointsName), 1), i("small", null, g(z.value.points), 1)])) : l("", !0)
			])) : l("", !0)
		])) : l("", !0)], 42, b)) : l("", !0);
	}
});
export { M as default };
