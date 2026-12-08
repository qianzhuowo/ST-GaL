import { n as e, s as t } from "./runtime-dom.esm-bundler.js";
import { n } from "./registry.js";
import { S as r, a as i, b as a, c as o, d as s, l as c, m as l, o as u, r as d, y as f } from "./runtime-core.esm-bundler.js";
import { T as p, et as m, m as h, rt as g, tt as _, v } from "./reactivity.esm-bundler.js";
import { n as y } from "./chat.js";
import { n as b } from "./directive-tags.js";
import { n as x } from "./character-hook.js";
import { a as S } from "./model.js";
// src/modules/profile/model.ts
var C = (e, t) => {
	t && !e.includes(t) && e.push(t);
};
function w(e) {
	let t = [], n = null, r = (e, n) => {
		let r = {
			time: e,
			firstFloor: n,
			lastFloor: n,
			locations: [],
			people: [],
			items: []
		};
		return t.push(r), r;
	};
	for (let { floor: t, events: i } of e) for (let e of i) {
		if (e.kind === "scene") e.time && e.time !== n?.time && (n = r(e.time, t)), n ??= r("", t), C(n.locations, e.location);
		else if (e.kind === "say" || e.kind === "thought" || e.kind === "item") n ??= r("", t), e.kind === "item" ? C(n.items, e.count > 1 ? `${e.name}×${e.count}` : e.name) : C(n.people, e.character);
		else continue;
		n.lastFloor = t;
	}
	return t.filter((e) => e.locations.length || e.people.length || e.items.length);
}
function T(e) {
	let t = /* @__PURE__ */ new Map(), n = "";
	for (let { floor: r, events: i } of e) for (let e of i) {
		if (e.kind !== "scene" || !e.location) continue;
		let i = t.get(e.location) ?? {
			name: e.location,
			order: t.size + 1,
			visits: 0,
			firstFloor: r,
			lastFloor: r
		};
		e.location !== n && i.visits++, i.lastFloor = r, t.set(e.location, i), n = e.location;
	}
	return [...t.values()];
}
function E(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let { floor: t, events: r } of e) for (let e of r) {
		if (e.kind !== "say" && e.kind !== "thought") continue;
		let r = n.get(e.character) ?? {
			name: e.character,
			lines: 0,
			firstFloor: t,
			state: null
		};
		r.lines++, n.set(e.character, r);
	}
	for (let [e, r] of Object.entries(t ?? {})) {
		let t = n.get(e) ?? {
			name: e,
			lines: 0,
			firstFloor: 2 ** 53 - 1,
			state: null
		};
		t.state = r, n.set(e, t);
	}
	return [...n.values()].sort((e, t) => e.state && t.state ? t.state.favor - e.state.favor : e.state || t.state ? e.state ? -1 : 1 : e.firstFloor - t.firstFloor);
}
// src/modules/profile/ProfileOverlay.vue?vue&type=script&setup=true&lang.ts
var D = { class: "stgal-gallery" }, O = { class: "stgal-gallery-bar" }, k = ["data-stgal-profile-tab", "onClick"], A = { class: "stgal-gallery-body" }, j = {
	key: 0,
	class: "stgal-gallery-empty"
}, M = {
	key: 0,
	class: "stgal-gallery-empty"
}, N = { key: 0 }, P = { key: 1 }, F = { key: 2 }, I = {
	key: 0,
	class: "stgal-gallery-empty"
}, L = {
	key: 1,
	class: "stgal-profile-hint"
}, R = { class: "stgal-profile-cards" }, z = ["data-stgal-profile-person"], B = ["title"], V = { key: 0 }, H = { key: 1 }, U = {
	key: 0,
	class: "stgal-gallery-empty"
}, W = { class: "stgal-profile-map" }, G = ["data-stgal-profile-place"], K = /* @__PURE__ */ l({
	__name: "ProfileOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(e, { emit: n }) {
		let l = e, C = n, K = [
			{
				id: "diary",
				label: "日记"
			},
			{
				id: "relations",
				label: "人物关系"
			},
			{
				id: "map",
				label: "地图"
			}
		], q = h("diary"), J = v([]), Y = h(!0), X = i(() => w(J.value)), Z = i(() => T(J.value)), Q = i(() => E(J.value, x.value)), $ = (e, t) => e === t ? `第 ${e + 1} 楼` : `第 ${e + 1}–${t + 1} 楼`;
		return f(async () => {
			let e = await y(l.host);
			J.value = e.filter((e) => !e.isSystem).map((e) => ({
				floor: e.index,
				events: b(e.text)
			})), Y.value = !1;
		}), (e, n) => (a(), c("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "资料页",
			"data-stgal-profile": "",
			onKeydown: n[1] ||= t((e) => C("close"), ["esc"])
		}, [u("div", D, [u("header", O, [
			n[2] ||= u("b", null, "资料页", -1),
			(a(), c(d, null, r(K, (e) => u("button", {
				key: e.id,
				type: "button",
				class: m(["menu_button", { "stgal-profile-tab-active": q.value === e.id }]),
				"data-stgal-profile-tab": e.id,
				onClick: (t) => q.value = e.id
			}, g(e.label), 11, k)), 64)),
			n[3] ||= u("span", { class: "stgal-gallery-spacer" }, null, -1),
			u("button", {
				type: "button",
				class: "stgal-gallery-close",
				"aria-label": "关闭",
				onClick: n[0] ||= (e) => C("close")
			}, "×")
		]), u("main", A, [Y.value ? (a(), c("div", j, "读取中…")) : q.value === "diary" ? (a(), c(d, { key: 1 }, [X.value.length ? o("", !0) : (a(), c("div", M, "还没有可记录的内容。AI 用 [igs-scene:地点|时间|天气] 标出场景后，这里按时间汇总。")), (a(!0), c(d, null, r(X.value, (e, t) => (a(), c("section", {
			key: t,
			class: "stgal-profile-entry",
			"data-stgal-profile-diary": ""
		}, [
			u("h4", null, [s(g(e.time || "开头") + " ", 1), u("small", null, g($(e.firstFloor, e.lastFloor)), 1)]),
			e.locations.length ? (a(), c("p", N, [n[4] ||= u("b", null, "地点", -1), s(" " + g(e.locations.join("、")), 1)])) : o("", !0),
			e.people.length ? (a(), c("p", P, [n[5] ||= u("b", null, "人物", -1), s(" " + g(e.people.join("、")), 1)])) : o("", !0),
			e.items.length ? (a(), c("p", F, [n[6] ||= u("b", null, "获得", -1), s(" " + g(e.items.join("、")), 1)])) : o("", !0)
		]))), 128))], 64)) : q.value === "relations" ? (a(), c(d, { key: 2 }, [Q.value.length ? p(x) ? o("", !0) : (a(), c("p", L, "开启「角色状态」模块后，这里会显示好感、服装和心情。")) : (a(), c("div", I, "还没有出场角色。")), u("div", R, [(a(!0), c(d, null, r(Q.value, (e) => (a(), c("article", {
			key: e.name,
			class: "stgal-profile-card",
			"data-stgal-profile-person": e.name
		}, [
			u("h4", null, g(e.name), 1),
			e.state ? (a(), c(d, { key: 0 }, [
				u("div", {
					class: "stgal-hud-favor",
					title: `好感 ${e.state.favor}`
				}, [u("span", {
					class: "stgal-hud-favor-fill",
					style: _({ width: `${(e.state.favor + 100) / 2}%` })
				}, null, 4)], 8, B),
				u("p", null, "好感 " + g(e.state.favor) + "（" + g(p(S)(e.state.favor)) + "）", 1),
				e.state.outfit ? (a(), c("p", V, "服装 " + g(e.state.outfit), 1)) : o("", !0),
				e.state.mood ? (a(), c("p", H, "心情 " + g(e.state.mood), 1)) : o("", !0)
			], 64)) : o("", !0),
			u("p", null, [u("small", null, g(e.lines ? `台词 ${e.lines} 句，第 ${e.firstFloor + 1} 楼首次出场` : "只有状态记录"), 1)])
		], 8, z))), 128))])], 64)) : (a(), c(d, { key: 3 }, [Z.value.length ? o("", !0) : (a(), c("div", U, "还没有去过的地点。")), u("ol", W, [(a(!0), c(d, null, r(Z.value, (e) => (a(), c("li", {
			key: e.name,
			"data-stgal-profile-place": e.name
		}, [u("b", null, g(e.name), 1), u("small", null, "到访 " + g(e.visits) + " 次 · " + g($(e.firstFloor, e.lastFloor)), 1)], 8, G))), 128))])], 64))])])], 32));
	}
}), q = "stgal-profile-root", J = null, Y = null;
function X() {
	return n("profile");
}
function Z(t) {
	if (document.getElementById(q)) return;
	let n = document.createElement("div");
	n.id = q, document.body.appendChild(n), J = e(K, {
		host: t,
		onClose: Q
	}), J.mount(n);
}
function Q() {
	J?.unmount(), J = null, document.getElementById(q)?.remove();
}
var $ = {
	id: "profile",
	activate({ host: e }) {
		Y = e, this.renderPanel?.();
	},
	renderPanel() {
		let e = X(), t = Y;
		e && t && (e.innerHTML = "<button type=\"button\" class=\"menu_button\" data-stgal-profile-open>打开资料页</button>", e.querySelector("[data-stgal-profile-open]")?.addEventListener("click", () => Z(t)));
	},
	deactivate() {
		Y = null, Q();
		let e = X();
		e && (e.innerHTML = "");
	}
};
export { Q as closeProfile, $ as default, Z as openProfile };
