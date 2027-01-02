import { A as e, I as t, M as n, N as r, _ as i, b as a, d as o, f as s, h as c, l, m as u, p as d, u as f } from "./runtime-dom.esm-bundler.js";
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
}, M = /* @__PURE__ */ a({
	__name: "HudBar",
	props: {
		scene: {},
		showPeople: { type: Boolean },
		card: {},
		cast: {},
		suppressed: { type: Boolean }
	},
	setup(a, { expose: M }) {
		let N = a, P = p(!1);
		function F() {
			return P.value ? (P.value = !1, !0) : !1;
		}
		M({ dismiss: F });
		let I = o(() => N.card?.text.split(/\r?\n/).map((e) => {
			let t = /^([^:：]{1,24})[:：]\s*(.+)$/.exec(e.trim());
			return t ? {
				label: t[1],
				value: t[2]
			} : {
				label: "",
				value: e
			};
		})), L = o(() => [
			N.scene.location,
			N.scene.time,
			N.scene.weather
		].filter(Boolean)), R = o(() => {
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
		}), z = o(() => {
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
		}), B = o(() => !!(N.card || R.value.length || z.value));
		return (o, p) => L.value.length || B.value ? (e(), c("div", {
			key: 0,
			class: h(["stgal-hud", { "stgal-hud-suppressed": a.suppressed }]),
			"data-stgal-hud": "",
			"data-stgal-hud-suppressed": a.suppressed || void 0,
			"aria-hidden": a.suppressed || void 0,
			onWheel: p[1] ||= l(() => {}, ["stop"]),
			onClick: p[2] ||= l(() => {}, ["stop"])
		}, [(e(), d(r(B.value ? "button" : "div"), {
			class: "stgal-hud-toggle",
			type: B.value ? "button" : void 0,
			"data-stgal-hud-toggle": B.value || void 0,
			"aria-expanded": B.value ? P.value : void 0,
			onClick: p[0] ||= (e) => P.value = B.value && !P.value
		}, {
			default: t(() => [L.value.length ? (e(), c("span", x, g(L.value.join(" · ")), 1)) : u("", !0), B.value ? (e(), c("b", S, [p[3] ||= i("状态 ", -1), s("span", null, g(P.value ? "−" : "＋"), 1)])) : u("", !0)]),
			_: 1
		}, 8, [
			"type",
			"data-stgal-hud-toggle",
			"aria-expanded"
		])), B.value && P.value ? (e(), c("div", {
			key: a.card?.floor,
			class: "stgal-hud-body",
			tabindex: "0"
		}, [
			a.card ? (e(), c("section", C, [s("small", null, "角色卡 · #" + g(a.card.floor), 1), (e(!0), c(f, null, n(I.value, (t, n) => (e(), c("div", {
				key: n,
				class: "stgal-hud-row"
			}, [t.label ? (e(), c("b", w, g(t.label), 1)) : u("", !0), s("span", null, g(t.value), 1)]))), 128))])) : u("", !0),
			(e(!0), c(f, null, n(R.value, (t) => (e(), c("span", {
				key: t.name,
				class: "stgal-hud-person",
				"data-stgal-hud-person": t.name
			}, [
				s("b", null, g(t.name), 1),
				s("span", {
					class: "stgal-hud-favor",
					title: `好感 ${t.favor}（${t.label}）`
				}, [s("span", {
					class: "stgal-hud-favor-fill",
					style: m({ width: t.width })
				}, null, 4)], 8, E),
				s("small", null, [i(g(t.favor) + " " + g(t.label), 1), t.mood ? (e(), c(f, { key: 0 }, [i(" · " + g(t.mood), 1)], 64)) : u("", !0)])
			], 8, T))), 128)),
			z.value ? (e(), c("section", D, [
				(e(!0), c(f, null, n(z.value.bars, (t) => (e(), c("span", {
					key: t.name,
					class: "stgal-hud-person",
					"data-stgal-hud-stat": t.name
				}, [
					s("b", null, g(t.name), 1),
					s("span", {
						class: "stgal-hud-favor",
						title: `${t.name} ${t.value}/${t.max}`
					}, [s("span", {
						class: "stgal-hud-favor-fill",
						style: m({ width: t.width })
					}, null, 4)], 8, k),
					s("small", null, g(t.value) + "/" + g(t.max), 1)
				], 8, O))), 128)),
				s("span", A, [p[4] ||= s("b", null, "金钱", -1), s("small", null, g(z.value.money), 1)]),
				z.value.points ? (e(), c("span", j, [s("b", null, g(z.value.pointsName), 1), s("small", null, g(z.value.points), 1)])) : u("", !0)
			])) : u("", !0)
		])) : u("", !0)], 42, b)) : u("", !0);
	}
});
export { M as default };
