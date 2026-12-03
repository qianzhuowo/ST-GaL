import { i as e, t } from "./runtime-dom.esm-bundler.js";
import { _ as n, d as r, g as i, h as a, i as o, l as s, o as c, r as l, s as u, t as d } from "./runtime-core.esm-bundler.js";
import { T as f, et as p, m, rt as h, tt as g, v as _ } from "./reactivity.esm-bundler.js";
import { t as v } from "./chat.js";
import { n as y } from "./directive-tags.js";
import { n as b } from "./character-hook.js";
import { a as x } from "./model.js";
// src/modules/profile/model.ts
var S = (e, t) => {
	t && !e.includes(t) && e.push(t);
};
function C(e) {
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
		if (e.kind === "scene") e.time && e.time !== n?.time && (n = r(e.time, t)), n ??= r("", t), S(n.locations, e.location);
		else if (e.kind === "say" || e.kind === "thought" || e.kind === "item") n ??= r("", t), e.kind === "item" ? S(n.items, e.count > 1 ? `${e.name}×${e.count}` : e.name) : S(n.people, e.character);
		else continue;
		n.lastFloor = t;
	}
	return t.filter((e) => e.locations.length || e.people.length || e.items.length);
}
function w(e) {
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
function T(e, t) {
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
var E = { class: "stgal-gallery" }, D = { class: "stgal-gallery-bar" }, O = ["data-stgal-profile-tab", "onClick"], k = { class: "stgal-gallery-body" }, A = {
	key: 0,
	class: "stgal-gallery-empty"
}, j = {
	key: 0,
	class: "stgal-gallery-empty"
}, M = { key: 0 }, N = { key: 1 }, P = { key: 2 }, F = {
	key: 0,
	class: "stgal-gallery-empty"
}, I = {
	key: 1,
	class: "stgal-profile-hint"
}, L = { class: "stgal-profile-cards" }, R = ["data-stgal-profile-person"], z = ["title"], B = { key: 0 }, V = { key: 1 }, H = {
	key: 0,
	class: "stgal-gallery-empty"
}, U = { class: "stgal-profile-map" }, W = ["data-stgal-profile-place"], G = /* @__PURE__ */ r({
	__name: "ProfileOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(t, { emit: r }) {
		let S = t, G = r, K = [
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
		], q = m("diary"), J = _([]), Y = m(!0), X = l(() => C(J.value)), Z = l(() => w(J.value)), Q = l(() => T(J.value, b.value)), $ = (e, t) => e === t ? `第 ${e + 1} 楼` : `第 ${e + 1}–${t + 1} 楼`;
		return a(async () => {
			let e = await v(S.host);
			J.value = e.filter((e) => !e.isSystem).map((e) => ({
				floor: e.index,
				events: y(e.text)
			})), Y.value = !1;
		}), (t, r) => (i(), u("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "资料页",
			"data-stgal-profile": "",
			onKeydown: r[1] ||= e((e) => G("close"), ["esc"])
		}, [o("div", E, [o("header", D, [
			r[2] ||= o("b", null, "资料页", -1),
			(i(), u(d, null, n(K, (e) => o("button", {
				key: e.id,
				type: "button",
				class: p(["menu_button", { "stgal-profile-tab-active": q.value === e.id }]),
				"data-stgal-profile-tab": e.id,
				onClick: (t) => q.value = e.id
			}, h(e.label), 11, O)), 64)),
			r[3] ||= o("span", { class: "stgal-gallery-spacer" }, null, -1),
			o("button", {
				type: "button",
				class: "stgal-gallery-close",
				"aria-label": "关闭",
				onClick: r[0] ||= (e) => G("close")
			}, "×")
		]), o("main", k, [Y.value ? (i(), u("div", A, "读取中…")) : q.value === "diary" ? (i(), u(d, { key: 1 }, [X.value.length ? c("", !0) : (i(), u("div", j, "还没有可记录的内容。AI 用 [igs-scene:地点|时间|天气] 标出场景后，这里按时间汇总。")), (i(!0), u(d, null, n(X.value, (e, t) => (i(), u("section", {
			key: t,
			class: "stgal-profile-entry",
			"data-stgal-profile-diary": ""
		}, [
			o("h4", null, [s(h(e.time || "开头") + " ", 1), o("small", null, h($(e.firstFloor, e.lastFloor)), 1)]),
			e.locations.length ? (i(), u("p", M, [r[4] ||= o("b", null, "地点", -1), s(" " + h(e.locations.join("、")), 1)])) : c("", !0),
			e.people.length ? (i(), u("p", N, [r[5] ||= o("b", null, "人物", -1), s(" " + h(e.people.join("、")), 1)])) : c("", !0),
			e.items.length ? (i(), u("p", P, [r[6] ||= o("b", null, "获得", -1), s(" " + h(e.items.join("、")), 1)])) : c("", !0)
		]))), 128))], 64)) : q.value === "relations" ? (i(), u(d, { key: 2 }, [Q.value.length ? f(b) ? c("", !0) : (i(), u("p", I, "开启「角色状态」模块后，这里会显示好感、服装和心情。")) : (i(), u("div", F, "还没有出场角色。")), o("div", L, [(i(!0), u(d, null, n(Q.value, (e) => (i(), u("article", {
			key: e.name,
			class: "stgal-profile-card",
			"data-stgal-profile-person": e.name
		}, [
			o("h4", null, h(e.name), 1),
			e.state ? (i(), u(d, { key: 0 }, [
				o("div", {
					class: "stgal-hud-favor",
					title: `好感 ${e.state.favor}`
				}, [o("span", {
					class: "stgal-hud-favor-fill",
					style: g({ width: `${(e.state.favor + 100) / 2}%` })
				}, null, 4)], 8, z),
				o("p", null, "好感 " + h(e.state.favor) + "（" + h(f(x)(e.state.favor)) + "）", 1),
				e.state.outfit ? (i(), u("p", B, "服装 " + h(e.state.outfit), 1)) : c("", !0),
				e.state.mood ? (i(), u("p", V, "心情 " + h(e.state.mood), 1)) : c("", !0)
			], 64)) : c("", !0),
			o("p", null, [o("small", null, h(e.lines ? `台词 ${e.lines} 句，第 ${e.firstFloor + 1} 楼首次出场` : "只有状态记录"), 1)])
		], 8, R))), 128))])], 64)) : (i(), u(d, { key: 3 }, [Z.value.length ? c("", !0) : (i(), u("div", H, "还没有去过的地点。")), o("ol", U, [(i(!0), u(d, null, n(Z.value, (e) => (i(), u("li", {
			key: e.name,
			"data-stgal-profile-place": e.name
		}, [o("b", null, h(e.name), 1), o("small", null, "到访 " + h(e.visits) + " 次 · " + h($(e.firstFloor, e.lastFloor)), 1)], 8, W))), 128))])], 64))])])], 32));
	}
}), K = "stgal-profile-root", q = null;
function J() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"profile-panel\"]");
}
function Y(e) {
	if (document.getElementById(K)) return;
	let n = document.createElement("div");
	n.id = K, document.body.appendChild(n), q = t(G, {
		host: e,
		onClose: X
	}), q.mount(n);
}
function X() {
	q?.unmount(), q = null, document.getElementById(K)?.remove();
}
var Z = {
	id: "profile",
	activate({ host: e }) {
		let t = J();
		t && (t.innerHTML = "<button type=\"button\" class=\"menu_button\" data-stgal-profile-open>打开资料页</button>", t.querySelector("[data-stgal-profile-open]")?.addEventListener("click", () => Y(e)));
	},
	deactivate() {
		X();
		let e = J();
		e && (e.innerHTML = "");
	}
};
export { X as closeProfile, Z as default, Y as openProfile };
