import { n as e, o as t } from "./runtime-dom.esm-bundler.js";
import { S as n, a as r, b as i, c as a, d as o, l as s, m as c, o as l, r as u, y as ee } from "./runtime-core.esm-bundler.js";
import { T as d, et as te, m as f, rt as p, v as ne } from "./reactivity.esm-bundler.js";
import { a as m, i as h, o as g, r as _, s as v } from "./chat-state.js";
import { n as y } from "./service.js";
import { n as b } from "./chat.js";
import { a as x, l as S, t as C } from "./store.js";
import { s as w } from "./nai.js";
var T = 864e5;
function E(e) {
	let t = [];
	for (let [n, r] of Object.entries(e.cg)) {
		let [e, i] = n.split(":").map(Number);
		for (let [a, o] of Object.entries(r)) t.push({
			key: n,
			floor: e,
			swipeId: i,
			slot: a,
			entry: o
		});
	}
	t.sort((e, t) => e.floor - t.floor || e.swipeId - t.swipeId || e.slot.localeCompare(t.slot, void 0, { numeric: !0 }));
	let n = [];
	for (let e of t) {
		let t = n[n.length - 1];
		t?.floor === e.floor ? t.items.push(e) : n.push({
			floor: e.floor,
			items: [e]
		});
	}
	return n;
}
function D(e, t, n, r, i, a = 7) {
	let o = i - a * T, s = [];
	for (let n of E(e)) if (!(n.floor < t)) for (let e of n.items) e.entry.createdAt < o && s.push({
		key: e.key,
		slot: e.slot
	});
	return {
		stale: s,
		orphans: n.filter((e) => !r.has(e.id) && e.createdAt < o).map((e) => e.id)
	};
}
function O(e, t = 0) {
	return `${`第${e.floor + 1}楼-回复${e.swipeId + 1}-插图${e.slot}`.replace(/[\\/:*?"<>|]/g, "_")}${t ? `-v${t}` : ""}.png`;
}
// src/modules/gallery/actions.ts
function k(e) {
	let t = e.ctx();
	return String(t.getCurrentChatId?.() ?? "");
}
async function A(e) {
	for (let t of new Set(e)) await C(t);
}
async function re(e, t, n) {
	await v(e, k(e), (e) => {
		if (!g(e, t.key, t.slot, n)) throw Error("这个版本已不存在");
	});
}
async function ie(e, t) {
	let n = [];
	return await v(e, k(e), (e) => {
		n = t.flatMap((t) => m(e, t.key, t.slot));
	}), await A(n), t.length;
}
async function ae(e) {
	let t = [], n = [];
	for (let r of e) {
		let e = [r.entry, ...r.entry.history];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = await x(a.imageId);
			if (!o) continue;
			let s = O(r, i);
			t.push({
				name: s,
				bytes: new Uint8Array(await o.blob.arrayBuffer())
			}), n.push({
				file: s,
				floor: r.floor + 1,
				swipe: r.swipeId + 1,
				slot: r.slot,
				current: i === 0,
				prompt: a.prompt,
				seed: a.seed,
				width: a.width,
				height: a.height,
				createdAt: a.createdAt
			});
		}
	}
	if (!t.length) throw Error("所选 CG 的图片已不在本地图库中");
	t.push({
		name: "index.json",
		bytes: new TextEncoder().encode(JSON.stringify(n, null, 2))
	});
	let r = w(t);
	return {
		blob: new Blob([r], { type: "application/zip" }),
		files: t.length - 1
	};
}
async function j(e, t = Date.now()) {
	let n = k(e);
	if (!n) return 0;
	let r = await b(e), i = await S(n), a = _(e), o = D(a, r.length, i, h(a), t), s = [];
	return o.stale.length && await v(e, n, (e) => {
		s = o.stale.flatMap((t) => m(e, t.key, t.slot));
	}), await A([...s, ...o.orphans]), (/* @__PURE__ */ new Set([...s, ...o.orphans])).size;
}
async function oe(e) {
	let t = k(e);
	if (!t) return 0;
	let n = await S(t), r = [];
	await v(e, t, (e) => {
		r = [...h(e)], e.cg = {};
	});
	let i = /* @__PURE__ */ new Set([...r, ...n.map((e) => e.id)]);
	return await A(i), i.size;
}
function se(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e4);
}
// src/modules/gallery/GalleryOverlay.vue?vue&type=script&setup=true&lang.ts
var ce = { class: "stgal-gallery" }, le = { class: "stgal-gallery-bar" }, M = {
	class: "stgal-gallery-count",
	"data-stgal-gallery-count": ""
}, N = ["disabled"], P = ["disabled"], F = ["disabled"], I = ["disabled", "title"], L = ["disabled"], R = {
	key: 0,
	class: "stgal-gallery-msg",
	"data-stgal-gallery-msg": ""
}, z = {
	key: 1,
	class: "stgal-gallery-body"
}, B = {
	key: 0,
	class: "stgal-gallery-empty"
}, V = { class: "stgal-gallery-grid" }, H = ["data-stgal-gallery-item"], U = ["src", "onClick"], W = ["onClick"], G = ["checked", "onChange"], ue = { key: 0 }, de = {
	key: 2,
	class: "stgal-gallery-body stgal-gallery-detail",
	"data-stgal-gallery-detail": ""
}, fe = { class: "stgal-gallery-detail-head" }, pe = ["disabled"], me = ["src"], he = { class: "stgal-gallery-prompt" }, ge = { class: "stgal-gallery-grid" }, _e = ["data-stgal-gallery-version"], ve = ["src"], ye = {
	key: 1,
	class: "stgal-gallery-missing"
}, be = ["disabled", "onClick"], K = /* @__PURE__ */ c({
	__name: "GalleryOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(e, { emit: c }) {
		let m = e, h = c, g = ne(_(m.host)), v = r(() => E(g.value)), b = r(() => v.value.reduce((e, t) => e + t.items.length, 0)), x = f(/* @__PURE__ */ new Set()), S = f(null), C = f(!1), w = f(""), T = (e) => `${e.key}#${e.slot}`, D = r(() => v.value.flatMap((e) => e.items)), O = r(() => D.value.find((e) => T(e) === S.value) ?? null), k = r(() => D.value.filter((e) => x.value.has(T(e))));
		function A() {
			g.value = _(m.host);
			let e = new Set(D.value.map(T));
			x.value = new Set([...x.value].filter((t) => e.has(t))), S.value && !e.has(S.value) && (S.value = null);
		}
		function K(e) {
			let t = new Set(x.value);
			t.has(T(e)) ? t.delete(T(e)) : t.add(T(e)), x.value = t;
		}
		function q() {
			x.value = x.value.size === b.value ? /* @__PURE__ */ new Set() : new Set(D.value.map(T));
		}
		async function J(e) {
			if (!C.value) {
				C.value = !0, w.value = "";
				try {
					w.value = await e();
				} catch (e) {
					w.value = `失败：${e?.message ?? e}`;
				} finally {
					C.value = !1, A();
				}
			}
		}
		let Y = (e, t) => J(async () => (await re(m.host, e, t.imageId), "已切换显示的版本")), X = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && J(async () => `已删除 ${await ie(m.host, e)} 个插图位`);
		}, Z = () => J(async () => {
			let { blob: e, files: t } = await ae(k.value);
			return se(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), Q = () => J(async () => `已清理 ${await j(m.host)} 张过期图片`), xe = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && J(async () => `已清空 ${await oe(m.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return ee(() => {
			j(m.host).then((e) => {
				e && (w.value = `已自动清理 ${e} 张过期图片`), A();
			}).catch(() => {});
		}), (e, r) => (i(), s("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: r[4] ||= t((e) => h("close"), ["esc"])
		}, [l("div", ce, [
			l("header", le, [
				r[5] ||= l("b", null, "CG 图库", -1),
				l("span", M, p(b.value) + " 个插图位", 1),
				r[6] ||= l("span", { class: "stgal-gallery-spacer" }, null, -1),
				l("button", {
					type: "button",
					class: "menu_button",
					disabled: !b.value,
					"data-stgal-gallery-act": "select-all",
					onClick: q
				}, p(x.value.size === b.value && b.value ? "取消全选" : "全选"), 9, N),
				l("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value || !x.value.size,
					"data-stgal-gallery-act": "export",
					onClick: Z
				}, "导出所选 ZIP", 8, P),
				l("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value || !x.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: r[0] ||= (e) => X(k.value)
				}, "删除所选", 8, F),
				l("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value,
					title: `清理已删楼层上、且超过 ${d(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: Q
				}, "清理过期", 8, I),
				l("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value,
					"data-stgal-gallery-act": "clear",
					onClick: xe
				}, "清空全部", 8, L),
				l("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: r[1] ||= (e) => h("close")
				}, "×")
			]),
			w.value ? (i(), s("div", R, p(w.value), 1)) : a("", !0),
			O.value ? (i(), s("main", de, [
				l("div", fe, [
					l("button", {
						type: "button",
						class: "menu_button",
						onClick: r[2] ||= (e) => S.value = null
					}, "← 返回"),
					l("span", null, "第 " + p(O.value.floor + 1) + " 楼 · 回复 " + p(O.value.swipeId + 1) + " · 插图 " + p(O.value.slot), 1),
					l("button", {
						type: "button",
						class: "menu_button",
						disabled: C.value,
						onClick: r[3] ||= (e) => X([O.value])
					}, "删除此插图位", 8, pe)
				]),
				d(y)(O.value.entry.imageId) ? (i(), s("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: d(y)(O.value.entry.imageId),
					alt: ""
				}, null, 8, me)) : a("", !0),
				l("p", he, [
					r[7] ||= l("b", null, "提示词", -1),
					o(" " + p(O.value.entry.prompt), 1),
					r[8] ||= l("br", null, null, -1),
					l("small", null, "种子 " + p(O.value.entry.seed) + " · " + p(O.value.entry.width) + "×" + p(O.value.entry.height) + " · " + p($(O.value.entry.createdAt)), 1)
				]),
				O.value.entry.history.length ? (i(), s(u, { key: 1 }, [r[9] ||= l("h4", null, "历史版本", -1), l("div", ge, [(i(!0), s(u, null, n(O.value.entry.history, (e) => (i(), s("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [d(y)(e.imageId) ? (i(), s("img", {
					key: 0,
					src: d(y)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, ve)) : (i(), s("div", ye, "图片不在本地")), l("figcaption", null, [l("small", null, p($(e.createdAt)), 1), l("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => Y(O.value, e)
				}, "使用此图", 8, be)])], 8, _e))), 128))])], 64)) : a("", !0)
			])) : (i(), s("main", z, [b.value ? a("", !0) : (i(), s("div", B, "本聊天还没有 CG。")), (i(!0), s(u, null, n(v.value, (e) => (i(), s("section", {
				key: e.floor,
				class: "stgal-gallery-group"
			}, [l("h4", null, "第 " + p(e.floor + 1) + " 楼", 1), l("div", V, [(i(!0), s(u, null, n(e.items, (e) => (i(), s("figure", {
				key: T(e),
				class: te(["stgal-gallery-card", { "stgal-gallery-card-selected": x.value.has(T(e)) }]),
				"data-stgal-gallery-item": T(e)
			}, [d(y)(e.entry.imageId) ? (i(), s("img", {
				key: 0,
				src: d(y)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => S.value = T(e)
			}, null, 8, U)) : (i(), s("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => S.value = T(e)
			}, "图片不在本地", 8, W)), l("figcaption", null, [l("label", null, [l("input", {
				type: "checkbox",
				checked: x.value.has(T(e)),
				onChange: (t) => K(e)
			}, null, 40, G), o(" 回复 " + p(e.swipeId + 1) + " · 插图 " + p(e.slot), 1)]), e.entry.history.length ? (i(), s("small", ue, p(e.entry.history.length + 1) + " 个版本", 1)) : a("", !0)])], 10, H))), 128))])]))), 128))]))
		])], 32));
	}
}), q = "stgal-gallery-root", J = null;
function Y() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"gallery-panel\"]");
}
function X(t) {
	if (document.getElementById(q)) return;
	let n = document.createElement("div");
	n.id = q, document.body.appendChild(n), J = e(K, {
		host: t,
		onClose: Z
	}), J.mount(n);
}
function Z() {
	J?.unmount(), J = null, document.getElementById(q)?.remove();
}
var Q = {
	id: "gallery",
	activate({ host: e }) {
		let t = Y();
		t && (t.innerHTML = "<button type=\"button\" class=\"menu_button\" data-stgal-gallery-open>打开 CG 图库</button>", t.querySelector("[data-stgal-gallery-open]")?.addEventListener("click", () => X(e)));
	},
	deactivate() {
		Z();
		let e = Y();
		e && (e.innerHTML = "");
	}
};
export { Z as closeGallery, Q as default, X as openGallery };
