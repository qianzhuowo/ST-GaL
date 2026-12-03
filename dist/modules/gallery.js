import { S as e, T as t, b as n, h as r, j as i, n as a, v as o } from "./service.js";
import { d as s, g as c, h as l, i as u, l as d, m as ee, o as f, r as p, s as m, t as h } from "./runtime-core.esm-bundler.js";
import { T as g, et as te, m as _, rt as v, v as ne } from "./reactivity.esm-bundler.js";
import { a as y, c as b, i as x, o as S, r as C, s as w } from "./chat-state.js";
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
	for (let t of new Set(e)) await n(t);
}
async function re(e, t, n) {
	await w(e, k(e), (e) => {
		if (!S(e, t.key, t.slot, n)) throw Error("这个版本已不存在");
	});
}
async function ie(e, t) {
	let n = [];
	return await w(e, k(e), (e) => {
		n = t.flatMap((t) => y(e, t.key, t.slot));
	}), await A(n), t.length;
}
async function ae(t) {
	let n = [], r = [];
	for (let i of t) {
		let t = [i.entry, ...i.entry.history];
		for (let a = 0; a < t.length; a++) {
			let o = t[a], s = await e(o.imageId);
			if (!s) continue;
			let c = O(i, a);
			n.push({
				name: c,
				bytes: new Uint8Array(await s.blob.arrayBuffer())
			}), r.push({
				file: c,
				floor: i.floor + 1,
				swipe: i.swipeId + 1,
				slot: i.slot,
				current: a === 0,
				prompt: o.prompt,
				seed: o.seed,
				width: o.width,
				height: o.height,
				createdAt: o.createdAt
			});
		}
	}
	if (!n.length) throw Error("所选 CG 的图片已不在本地图库中");
	n.push({
		name: "index.json",
		bytes: new TextEncoder().encode(JSON.stringify(r, null, 2))
	});
	let a = i(n);
	return {
		blob: new Blob([a], { type: "application/zip" }),
		files: n.length - 1
	};
}
async function j(e, n = Date.now()) {
	let r = k(e);
	if (!r) return 0;
	let i = await b(e), a = await t(r), o = C(e), s = D(o, i.length, a, x(o), n), c = [];
	return s.stale.length && await w(e, r, (e) => {
		c = s.stale.flatMap((t) => y(e, t.key, t.slot));
	}), await A([...c, ...s.orphans]), (/* @__PURE__ */ new Set([...c, ...s.orphans])).size;
}
async function oe(e) {
	let n = k(e);
	if (!n) return 0;
	let r = await t(n), i = [];
	await w(e, n, (e) => {
		i = [...x(e)], e.cg = {};
	});
	let a = /* @__PURE__ */ new Set([...i, ...r.map((e) => e.id)]);
	return await A(a), a.size;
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
}, be = ["disabled", "onClick"], K = /* @__PURE__ */ s({
	__name: "GalleryOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = ne(C(n.host)), s = p(() => E(i.value)), y = p(() => s.value.reduce((e, t) => e + t.items.length, 0)), b = _(/* @__PURE__ */ new Set()), x = _(null), S = _(!1), w = _(""), T = (e) => `${e.key}#${e.slot}`, D = p(() => s.value.flatMap((e) => e.items)), O = p(() => D.value.find((e) => T(e) === x.value) ?? null), k = p(() => D.value.filter((e) => b.value.has(T(e))));
		function A() {
			i.value = C(n.host);
			let e = new Set(D.value.map(T));
			b.value = new Set([...b.value].filter((t) => e.has(t))), x.value && !e.has(x.value) && (x.value = null);
		}
		function K(e) {
			let t = new Set(b.value);
			t.has(T(e)) ? t.delete(T(e)) : t.add(T(e)), b.value = t;
		}
		function q() {
			b.value = b.value.size === y.value ? /* @__PURE__ */ new Set() : new Set(D.value.map(T));
		}
		async function J(e) {
			if (!S.value) {
				S.value = !0, w.value = "";
				try {
					w.value = await e();
				} catch (e) {
					w.value = `失败：${e?.message ?? e}`;
				} finally {
					S.value = !1, A();
				}
			}
		}
		let Y = (e, t) => J(async () => (await re(n.host, e, t.imageId), "已切换显示的版本")), X = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && J(async () => `已删除 ${await ie(n.host, e)} 个插图位`);
		}, Z = () => J(async () => {
			let { blob: e, files: t } = await ae(k.value);
			return se(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), Q = () => J(async () => `已清理 ${await j(n.host)} 张过期图片`), xe = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && J(async () => `已清空 ${await oe(n.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return ee(() => {
			j(n.host).then((e) => {
				e && (w.value = `已自动清理 ${e} 张过期图片`), A();
			}).catch(() => {});
		}), (e, t) => (l(), m("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: t[4] ||= o((e) => r("close"), ["esc"])
		}, [u("div", ce, [
			u("header", le, [
				t[5] ||= u("b", null, "CG 图库", -1),
				u("span", M, v(y.value) + " 个插图位", 1),
				t[6] ||= u("span", { class: "stgal-gallery-spacer" }, null, -1),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: !y.value,
					"data-stgal-gallery-act": "select-all",
					onClick: q
				}, v(b.value.size === y.value && y.value ? "取消全选" : "全选"), 9, N),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: S.value || !b.value.size,
					"data-stgal-gallery-act": "export",
					onClick: Z
				}, "导出所选 ZIP", 8, P),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: S.value || !b.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: t[0] ||= (e) => X(k.value)
				}, "删除所选", 8, F),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: S.value,
					title: `清理已删楼层上、且超过 ${g(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: Q
				}, "清理过期", 8, I),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: S.value,
					"data-stgal-gallery-act": "clear",
					onClick: xe
				}, "清空全部", 8, L),
				u("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: t[1] ||= (e) => r("close")
				}, "×")
			]),
			w.value ? (l(), m("div", R, v(w.value), 1)) : f("", !0),
			O.value ? (l(), m("main", de, [
				u("div", fe, [
					u("button", {
						type: "button",
						class: "menu_button",
						onClick: t[2] ||= (e) => x.value = null
					}, "← 返回"),
					u("span", null, "第 " + v(O.value.floor + 1) + " 楼 · 回复 " + v(O.value.swipeId + 1) + " · 插图 " + v(O.value.slot), 1),
					u("button", {
						type: "button",
						class: "menu_button",
						disabled: S.value,
						onClick: t[3] ||= (e) => X([O.value])
					}, "删除此插图位", 8, pe)
				]),
				g(a)(O.value.entry.imageId) ? (l(), m("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: g(a)(O.value.entry.imageId),
					alt: ""
				}, null, 8, me)) : f("", !0),
				u("p", he, [
					t[7] ||= u("b", null, "提示词", -1),
					d(" " + v(O.value.entry.prompt), 1),
					t[8] ||= u("br", null, null, -1),
					u("small", null, "种子 " + v(O.value.entry.seed) + " · " + v(O.value.entry.width) + "×" + v(O.value.entry.height) + " · " + v($(O.value.entry.createdAt)), 1)
				]),
				O.value.entry.history.length ? (l(), m(h, { key: 1 }, [t[9] ||= u("h4", null, "历史版本", -1), u("div", ge, [(l(!0), m(h, null, c(O.value.entry.history, (e) => (l(), m("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [g(a)(e.imageId) ? (l(), m("img", {
					key: 0,
					src: g(a)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, ve)) : (l(), m("div", ye, "图片不在本地")), u("figcaption", null, [u("small", null, v($(e.createdAt)), 1), u("button", {
					type: "button",
					class: "menu_button",
					disabled: S.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => Y(O.value, e)
				}, "使用此图", 8, be)])], 8, _e))), 128))])], 64)) : f("", !0)
			])) : (l(), m("main", z, [y.value ? f("", !0) : (l(), m("div", B, "本聊天还没有 CG。")), (l(!0), m(h, null, c(s.value, (e) => (l(), m("section", {
				key: e.floor,
				class: "stgal-gallery-group"
			}, [u("h4", null, "第 " + v(e.floor + 1) + " 楼", 1), u("div", V, [(l(!0), m(h, null, c(e.items, (e) => (l(), m("figure", {
				key: T(e),
				class: te(["stgal-gallery-card", { "stgal-gallery-card-selected": b.value.has(T(e)) }]),
				"data-stgal-gallery-item": T(e)
			}, [g(a)(e.entry.imageId) ? (l(), m("img", {
				key: 0,
				src: g(a)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => x.value = T(e)
			}, null, 8, U)) : (l(), m("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => x.value = T(e)
			}, "图片不在本地", 8, W)), u("figcaption", null, [u("label", null, [u("input", {
				type: "checkbox",
				checked: b.value.has(T(e)),
				onChange: (t) => K(e)
			}, null, 40, G), d(" 回复 " + v(e.swipeId + 1) + " · 插图 " + v(e.slot), 1)]), e.entry.history.length ? (l(), m("small", ue, v(e.entry.history.length + 1) + " 个版本", 1)) : f("", !0)])], 10, H))), 128))])]))), 128))]))
		])], 32));
	}
}), q = "stgal-gallery-root", J = null;
function Y() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"gallery-panel\"]");
}
function X(e) {
	if (document.getElementById(q)) return;
	let t = document.createElement("div");
	t.id = q, document.body.appendChild(t), J = r(K, {
		host: e,
		onClose: Z
	}), J.mount(t);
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
