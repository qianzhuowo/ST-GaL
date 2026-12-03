import { a as e, t } from "./runtime-dom.esm-bundler.js";
import { _ as n, d as r, g as i, i as a, l as o, o as s, r as c, s as l, t as u, y as d } from "./runtime-core.esm-bundler.js";
import { T as f, et as ee, m as p, rt as m, v as te } from "./reactivity.esm-bundler.js";
import { a as h, i as g, o as _, r as v, s as y } from "./chat-state.js";
import { n as b } from "./service.js";
import { t as x } from "./chat.js";
import { a as S, l as C, t as w } from "./store.js";
import { s as T } from "./nai.js";
var E = 864e5;
function D(e) {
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
function O(e, t, n, r, i, a = 7) {
	let o = i - a * E, s = [];
	for (let n of D(e)) if (!(n.floor < t)) for (let e of n.items) e.entry.createdAt < o && s.push({
		key: e.key,
		slot: e.slot
	});
	return {
		stale: s,
		orphans: n.filter((e) => !r.has(e.id) && e.createdAt < o).map((e) => e.id)
	};
}
function k(e, t = 0) {
	return `${`第${e.floor + 1}楼-回复${e.swipeId + 1}-插图${e.slot}`.replace(/[\\/:*?"<>|]/g, "_")}${t ? `-v${t}` : ""}.png`;
}
// src/modules/gallery/actions.ts
function A(e) {
	let t = e.ctx();
	return String(t.getCurrentChatId?.() ?? "");
}
async function j(e) {
	for (let t of new Set(e)) await w(t);
}
async function ne(e, t, n) {
	await y(e, A(e), (e) => {
		if (!_(e, t.key, t.slot, n)) throw Error("这个版本已不存在");
	});
}
async function re(e, t) {
	let n = [];
	return await y(e, A(e), (e) => {
		n = t.flatMap((t) => h(e, t.key, t.slot));
	}), await j(n), t.length;
}
async function ie(e) {
	let t = [], n = [];
	for (let r of e) {
		let e = [r.entry, ...r.entry.history];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = await S(a.imageId);
			if (!o) continue;
			let s = k(r, i);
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
	let r = T(t);
	return {
		blob: new Blob([r], { type: "application/zip" }),
		files: t.length - 1
	};
}
async function M(e, t = Date.now()) {
	let n = A(e);
	if (!n) return 0;
	let r = await x(e), i = await C(n), a = v(e), o = O(a, r.length, i, g(a), t), s = [];
	return o.stale.length && await y(e, n, (e) => {
		s = o.stale.flatMap((t) => h(e, t.key, t.slot));
	}), await j([...s, ...o.orphans]), (/* @__PURE__ */ new Set([...s, ...o.orphans])).size;
}
async function ae(e) {
	let t = A(e);
	if (!t) return 0;
	let n = await C(t), r = [];
	await y(e, t, (e) => {
		r = [...g(e)], e.cg = {};
	});
	let i = /* @__PURE__ */ new Set([...r, ...n.map((e) => e.id)]);
	return await j(i), i.size;
}
function oe(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e4);
}
// src/modules/gallery/GalleryOverlay.vue?vue&type=script&setup=true&lang.ts
var se = { class: "stgal-gallery" }, ce = { class: "stgal-gallery-bar" }, le = {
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
}, V = { class: "stgal-gallery-grid" }, H = ["data-stgal-gallery-item"], U = ["src", "onClick"], W = ["onClick"], ue = ["checked", "onChange"], de = { key: 0 }, fe = {
	key: 2,
	class: "stgal-gallery-body stgal-gallery-detail",
	"data-stgal-gallery-detail": ""
}, pe = { class: "stgal-gallery-detail-head" }, me = ["disabled"], he = ["src"], ge = { class: "stgal-gallery-prompt" }, _e = { class: "stgal-gallery-grid" }, ve = ["data-stgal-gallery-version"], ye = ["src"], G = {
	key: 1,
	class: "stgal-gallery-missing"
}, be = ["disabled", "onClick"], K = /* @__PURE__ */ r({
	__name: "GalleryOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(t, { emit: r }) {
		let h = t, g = r, _ = te(v(h.host)), y = c(() => D(_.value)), x = c(() => y.value.reduce((e, t) => e + t.items.length, 0)), S = p(/* @__PURE__ */ new Set()), C = p(null), w = p(!1), T = p(""), E = (e) => `${e.key}#${e.slot}`, O = c(() => y.value.flatMap((e) => e.items)), k = c(() => O.value.find((e) => E(e) === C.value) ?? null), A = c(() => O.value.filter((e) => S.value.has(E(e))));
		function j() {
			_.value = v(h.host);
			let e = new Set(O.value.map(E));
			S.value = new Set([...S.value].filter((t) => e.has(t))), C.value && !e.has(C.value) && (C.value = null);
		}
		function K(e) {
			let t = new Set(S.value);
			t.has(E(e)) ? t.delete(E(e)) : t.add(E(e)), S.value = t;
		}
		function q() {
			S.value = S.value.size === x.value ? /* @__PURE__ */ new Set() : new Set(O.value.map(E));
		}
		async function J(e) {
			if (!w.value) {
				w.value = !0, T.value = "";
				try {
					T.value = await e();
				} catch (e) {
					T.value = `失败：${e?.message ?? e}`;
				} finally {
					w.value = !1, j();
				}
			}
		}
		let Y = (e, t) => J(async () => (await ne(h.host, e, t.imageId), "已切换显示的版本")), X = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && J(async () => `已删除 ${await re(h.host, e)} 个插图位`);
		}, Z = () => J(async () => {
			let { blob: e, files: t } = await ie(A.value);
			return oe(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), Q = () => J(async () => `已清理 ${await M(h.host)} 张过期图片`), xe = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && J(async () => `已清空 ${await ae(h.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return i(() => {
			M(h.host).then((e) => {
				e && (T.value = `已自动清理 ${e} 张过期图片`), j();
			}).catch(() => {});
		}), (t, r) => (n(), l("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: r[4] ||= e((e) => g("close"), ["esc"])
		}, [a("div", se, [
			a("header", ce, [
				r[5] ||= a("b", null, "CG 图库", -1),
				a("span", le, m(x.value) + " 个插图位", 1),
				r[6] ||= a("span", { class: "stgal-gallery-spacer" }, null, -1),
				a("button", {
					type: "button",
					class: "menu_button",
					disabled: !x.value,
					"data-stgal-gallery-act": "select-all",
					onClick: q
				}, m(S.value.size === x.value && x.value ? "取消全选" : "全选"), 9, N),
				a("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value || !S.value.size,
					"data-stgal-gallery-act": "export",
					onClick: Z
				}, "导出所选 ZIP", 8, P),
				a("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value || !S.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: r[0] ||= (e) => X(A.value)
				}, "删除所选", 8, F),
				a("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value,
					title: `清理已删楼层上、且超过 ${f(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: Q
				}, "清理过期", 8, I),
				a("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value,
					"data-stgal-gallery-act": "clear",
					onClick: xe
				}, "清空全部", 8, L),
				a("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: r[1] ||= (e) => g("close")
				}, "×")
			]),
			T.value ? (n(), l("div", R, m(T.value), 1)) : s("", !0),
			k.value ? (n(), l("main", fe, [
				a("div", pe, [
					a("button", {
						type: "button",
						class: "menu_button",
						onClick: r[2] ||= (e) => C.value = null
					}, "← 返回"),
					a("span", null, "第 " + m(k.value.floor + 1) + " 楼 · 回复 " + m(k.value.swipeId + 1) + " · 插图 " + m(k.value.slot), 1),
					a("button", {
						type: "button",
						class: "menu_button",
						disabled: w.value,
						onClick: r[3] ||= (e) => X([k.value])
					}, "删除此插图位", 8, me)
				]),
				f(b)(k.value.entry.imageId) ? (n(), l("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: f(b)(k.value.entry.imageId),
					alt: ""
				}, null, 8, he)) : s("", !0),
				a("p", ge, [
					r[7] ||= a("b", null, "提示词", -1),
					o(" " + m(k.value.entry.prompt), 1),
					r[8] ||= a("br", null, null, -1),
					a("small", null, "种子 " + m(k.value.entry.seed) + " · " + m(k.value.entry.width) + "×" + m(k.value.entry.height) + " · " + m($(k.value.entry.createdAt)), 1)
				]),
				k.value.entry.history.length ? (n(), l(u, { key: 1 }, [r[9] ||= a("h4", null, "历史版本", -1), a("div", _e, [(n(!0), l(u, null, d(k.value.entry.history, (e) => (n(), l("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [f(b)(e.imageId) ? (n(), l("img", {
					key: 0,
					src: f(b)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, ye)) : (n(), l("div", G, "图片不在本地")), a("figcaption", null, [a("small", null, m($(e.createdAt)), 1), a("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => Y(k.value, e)
				}, "使用此图", 8, be)])], 8, ve))), 128))])], 64)) : s("", !0)
			])) : (n(), l("main", z, [x.value ? s("", !0) : (n(), l("div", B, "本聊天还没有 CG。")), (n(!0), l(u, null, d(y.value, (e) => (n(), l("section", {
				key: e.floor,
				class: "stgal-gallery-group"
			}, [a("h4", null, "第 " + m(e.floor + 1) + " 楼", 1), a("div", V, [(n(!0), l(u, null, d(e.items, (e) => (n(), l("figure", {
				key: E(e),
				class: ee(["stgal-gallery-card", { "stgal-gallery-card-selected": S.value.has(E(e)) }]),
				"data-stgal-gallery-item": E(e)
			}, [f(b)(e.entry.imageId) ? (n(), l("img", {
				key: 0,
				src: f(b)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => C.value = E(e)
			}, null, 8, U)) : (n(), l("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => C.value = E(e)
			}, "图片不在本地", 8, W)), a("figcaption", null, [a("label", null, [a("input", {
				type: "checkbox",
				checked: S.value.has(E(e)),
				onChange: (t) => K(e)
			}, null, 40, ue), o(" 回复 " + m(e.swipeId + 1) + " · 插图 " + m(e.slot), 1)]), e.entry.history.length ? (n(), l("small", de, m(e.entry.history.length + 1) + " 个版本", 1)) : s("", !0)])], 10, H))), 128))])]))), 128))]))
		])], 32));
	}
}), q = "stgal-gallery-root", J = null;
function Y() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"gallery-panel\"]");
}
function X(e) {
	if (document.getElementById(q)) return;
	let n = document.createElement("div");
	n.id = q, document.body.appendChild(n), J = t(K, {
		host: e,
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
