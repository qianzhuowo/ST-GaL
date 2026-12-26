import { d as e, o as t, t as n } from "./fullscreen.js";
import { n as r } from "./registry.js";
import { E as i, O as a, a as o, c as s, d as c, l, m as u, o as d, r as f, w as p } from "./runtime-core.esm-bundler.js";
import { E as m, h, it as g, nt as _, ot as v, y } from "./reactivity.esm-bundler.js";
import { n as b } from "./chat.js";
import { r as x } from "./directive-tags.js";
import { n as S } from "./character-hook.js";
import { a as C } from "./model.js";
// src/modules/profile/model.ts
var w = (e, t) => {
	t && !e.includes(t) && e.push(t);
};
function T(e) {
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
		if (e.kind === "scene") e.time && e.time !== n?.time && (n = r(e.time, t)), n ??= r("", t), w(n.locations, e.location);
		else if (e.kind === "say" || e.kind === "thought" || e.kind === "item") n ??= r("", t), e.kind === "item" ? w(n.items, e.count > 1 ? `${e.name}×${e.count}` : e.name) : w(n.people, e.character);
		else continue;
		n.lastFloor = t;
	}
	return t.filter((e) => e.locations.length || e.people.length || e.items.length);
}
function E(e) {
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
function D(e, t) {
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
var O = { class: "stgal-gallery" }, k = { class: "stgal-gallery-bar" }, A = ["data-stgal-profile-tab", "onClick"], j = { class: "stgal-gallery-body" }, M = {
	key: 0,
	class: "stgal-gallery-empty"
}, N = {
	key: 0,
	class: "stgal-gallery-empty"
}, P = { key: 0 }, F = { key: 1 }, I = { key: 2 }, L = {
	key: 0,
	class: "stgal-gallery-empty"
}, R = {
	key: 1,
	class: "stgal-profile-hint"
}, z = { class: "stgal-profile-cards" }, B = ["data-stgal-profile-person"], V = ["title"], H = { key: 0 }, U = { key: 1 }, W = {
	key: 0,
	class: "stgal-gallery-empty"
}, G = { class: "stgal-profile-map" }, K = ["data-stgal-profile-place"], q = /* @__PURE__ */ u({
	__name: "ProfileOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(t, { emit: n }) {
		let r = t, u = n, w = [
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
		], q = h("diary"), J = y([]), Y = h(!0), X = o(() => T(J.value)), Z = o(() => E(J.value)), Q = o(() => D(J.value, S.value)), $ = (e, t) => e === t ? `第 ${e + 1} 楼` : `第 ${e + 1}–${t + 1} 楼`;
		return p(async () => {
			let e = await b(r.host);
			J.value = e.filter((e) => !e.isSystem).map((e) => ({
				floor: e.index,
				events: x(e.text)
			})), Y.value = !1;
		}), (t, n) => (i(), l("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "资料页",
			"data-stgal-profile": "",
			onKeydown: n[1] ||= e((e) => u("close"), ["esc"])
		}, [d("div", O, [d("header", k, [
			n[2] ||= d("b", null, "资料页", -1),
			(i(), l(f, null, a(w, (e) => d("button", {
				key: e.id,
				type: "button",
				class: _(["menu_button", { "stgal-profile-tab-active": q.value === e.id }]),
				"data-stgal-profile-tab": e.id,
				onClick: (t) => q.value = e.id
			}, v(e.label), 11, A)), 64)),
			n[3] ||= d("span", { class: "stgal-gallery-spacer" }, null, -1),
			d("button", {
				type: "button",
				class: "stgal-gallery-close",
				"aria-label": "关闭",
				onClick: n[0] ||= (e) => u("close")
			}, "×")
		]), d("main", j, [Y.value ? (i(), l("div", M, "读取中…")) : q.value === "diary" ? (i(), l(f, { key: 1 }, [X.value.length ? s("", !0) : (i(), l("div", N, "还没有可记录的内容。AI 用 [igs-scene:地点|时间|天气] 标出场景后，这里按时间汇总。")), (i(!0), l(f, null, a(X.value, (e, t) => (i(), l("section", {
			key: t,
			class: "stgal-profile-entry",
			"data-stgal-profile-diary": ""
		}, [
			d("h4", null, [c(v(e.time || "开头") + " ", 1), d("small", null, v($(e.firstFloor, e.lastFloor)), 1)]),
			e.locations.length ? (i(), l("p", P, [n[4] ||= d("b", null, "地点", -1), c(" " + v(e.locations.join("、")), 1)])) : s("", !0),
			e.people.length ? (i(), l("p", F, [n[5] ||= d("b", null, "人物", -1), c(" " + v(e.people.join("、")), 1)])) : s("", !0),
			e.items.length ? (i(), l("p", I, [n[6] ||= d("b", null, "获得", -1), c(" " + v(e.items.join("、")), 1)])) : s("", !0)
		]))), 128))], 64)) : q.value === "relations" ? (i(), l(f, { key: 2 }, [Q.value.length ? m(S) ? s("", !0) : (i(), l("p", R, "开启「角色状态」模块后，这里会显示好感、服装和心情。")) : (i(), l("div", L, "还没有出场角色。")), d("div", z, [(i(!0), l(f, null, a(Q.value, (e) => (i(), l("article", {
			key: e.name,
			class: "stgal-profile-card",
			"data-stgal-profile-person": e.name
		}, [
			d("h4", null, v(e.name), 1),
			e.state ? (i(), l(f, { key: 0 }, [
				d("div", {
					class: "stgal-hud-favor",
					title: `好感 ${e.state.favor}`
				}, [d("span", {
					class: "stgal-hud-favor-fill",
					style: g({ width: `${(e.state.favor + 100) / 2}%` })
				}, null, 4)], 8, V),
				d("p", null, "好感 " + v(e.state.favor) + "（" + v(m(C)(e.state.favor)) + "）", 1),
				e.state.outfit ? (i(), l("p", H, "服装 " + v(e.state.outfit), 1)) : s("", !0),
				e.state.mood ? (i(), l("p", U, "心情 " + v(e.state.mood), 1)) : s("", !0)
			], 64)) : s("", !0),
			d("p", null, [d("small", null, v(e.lines ? `台词 ${e.lines} 句，第 ${e.firstFloor + 1} 楼首次出场` : "只有状态记录"), 1)])
		], 8, B))), 128))])], 64)) : (i(), l(f, { key: 3 }, [Z.value.length ? s("", !0) : (i(), l("div", W, "还没有去过的地点。")), d("ol", G, [(i(!0), l(f, null, a(Z.value, (e) => (i(), l("li", {
			key: e.name,
			"data-stgal-profile-place": e.name
		}, [d("b", null, v(e.name), 1), d("small", null, "到访 " + v(e.visits) + " 次 · " + v($(e.firstFloor, e.lastFloor)), 1)], 8, K))), 128))])], 64))])])], 32));
	}
}), J = "stgal-profile-root", Y = null, X = null;
function Z() {
	return r("profile");
}
function Q(e) {
	if (document.getElementById(J)) return;
	let r = document.createElement("div");
	r.id = J, n().appendChild(r), Y = t(q, {
		host: e,
		onClose: $
	}), Y.mount(r);
}
function $() {
	Y?.unmount(), Y = null, document.getElementById(J)?.remove();
}
var ee = {
	id: "profile",
	activate({ host: e }) {
		X = e, this.renderPanel?.();
	},
	renderPanel() {
		let e = Z(), t = X;
		e && t && (e.innerHTML = "<button type=\"button\" class=\"menu_button\" data-stgal-profile-open>打开资料页</button>", e.querySelector("[data-stgal-profile-open]")?.addEventListener("click", () => Q(t)));
	},
	deactivate() {
		X = null, $();
		let e = Z();
		e && (e.innerHTML = "");
	}
};
export { $ as closeProfile, ee as default, Q as openProfile };
