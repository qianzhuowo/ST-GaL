import { A as e, M as t, O as n, _ as r, b as i, c as a, d as o, f as s, h as c, m as l, r as u, u as d } from "./runtime-dom.esm-bundler.js";
import { t as f } from "./fullscreen.js";
import { n as p } from "./registry.js";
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
}, G = { class: "stgal-profile-map" }, K = ["data-stgal-profile-place"], q = /* @__PURE__ */ i({
	__name: "ProfileOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(i, { emit: u }) {
		let f = i, p = u, w = [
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
		return n(async () => {
			let e = await b(f.host);
			J.value = e.filter((e) => !e.isSystem).map((e) => ({
				floor: e.index,
				events: x(e.text)
			})), Y.value = !1;
		}), (n, i) => (e(), c("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "资料页",
			"data-stgal-profile": "",
			onKeydown: i[1] ||= a((e) => p("close"), ["esc"])
		}, [s("div", O, [s("header", k, [
			i[2] ||= s("b", null, "资料页", -1),
			(e(), c(d, null, t(w, (e) => s("button", {
				key: e.id,
				type: "button",
				class: _(["menu_button", { "stgal-profile-tab-active": q.value === e.id }]),
				"data-stgal-profile-tab": e.id,
				onClick: (t) => q.value = e.id
			}, v(e.label), 11, A)), 64)),
			i[3] ||= s("span", { class: "stgal-gallery-spacer" }, null, -1),
			s("button", {
				type: "button",
				class: "stgal-gallery-close",
				"aria-label": "关闭",
				onClick: i[0] ||= (e) => p("close")
			}, "×")
		]), s("main", j, [Y.value ? (e(), c("div", M, "读取中…")) : q.value === "diary" ? (e(), c(d, { key: 1 }, [X.value.length ? l("", !0) : (e(), c("div", N, "还没有可记录的内容。AI 用 [igs-scene:地点|时间|天气] 标出场景后，这里按时间汇总。")), (e(!0), c(d, null, t(X.value, (t, n) => (e(), c("section", {
			key: n,
			class: "stgal-profile-entry",
			"data-stgal-profile-diary": ""
		}, [
			s("h4", null, [r(v(t.time || "开头") + " ", 1), s("small", null, v($(t.firstFloor, t.lastFloor)), 1)]),
			t.locations.length ? (e(), c("p", P, [i[4] ||= s("b", null, "地点", -1), r(" " + v(t.locations.join("、")), 1)])) : l("", !0),
			t.people.length ? (e(), c("p", F, [i[5] ||= s("b", null, "人物", -1), r(" " + v(t.people.join("、")), 1)])) : l("", !0),
			t.items.length ? (e(), c("p", I, [i[6] ||= s("b", null, "获得", -1), r(" " + v(t.items.join("、")), 1)])) : l("", !0)
		]))), 128))], 64)) : q.value === "relations" ? (e(), c(d, { key: 2 }, [Q.value.length ? m(S) ? l("", !0) : (e(), c("p", R, "开启「角色状态」模块后，这里会显示好感、服装和心情。")) : (e(), c("div", L, "还没有出场角色。")), s("div", z, [(e(!0), c(d, null, t(Q.value, (t) => (e(), c("article", {
			key: t.name,
			class: "stgal-profile-card",
			"data-stgal-profile-person": t.name
		}, [
			s("h4", null, v(t.name), 1),
			t.state ? (e(), c(d, { key: 0 }, [
				s("div", {
					class: "stgal-hud-favor",
					title: `好感 ${t.state.favor}`
				}, [s("span", {
					class: "stgal-hud-favor-fill",
					style: g({ width: `${(t.state.favor + 100) / 2}%` })
				}, null, 4)], 8, V),
				s("p", null, "好感 " + v(t.state.favor) + "（" + v(m(C)(t.state.favor)) + "）", 1),
				t.state.outfit ? (e(), c("p", H, "服装 " + v(t.state.outfit), 1)) : l("", !0),
				t.state.mood ? (e(), c("p", U, "心情 " + v(t.state.mood), 1)) : l("", !0)
			], 64)) : l("", !0),
			s("p", null, [s("small", null, v(t.lines ? `台词 ${t.lines} 句，第 ${t.firstFloor + 1} 楼首次出场` : "只有状态记录"), 1)])
		], 8, B))), 128))])], 64)) : (e(), c(d, { key: 3 }, [Z.value.length ? l("", !0) : (e(), c("div", W, "还没有去过的地点。")), s("ol", G, [(e(!0), c(d, null, t(Z.value, (t) => (e(), c("li", {
			key: t.name,
			"data-stgal-profile-place": t.name
		}, [s("b", null, v(t.name), 1), s("small", null, "到访 " + v(t.visits) + " 次 · " + v($(t.firstFloor, t.lastFloor)), 1)], 8, K))), 128))])], 64))])])], 32));
	}
}), J = "stgal-profile-root", Y = null, X = null;
function Z() {
	return p("profile");
}
function Q(e) {
	if (document.getElementById(J)) return;
	let t = document.createElement("div");
	t.id = J, f().appendChild(t), Y = u(q, {
		host: e,
		onClose: $
	}), Y.mount(t);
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
