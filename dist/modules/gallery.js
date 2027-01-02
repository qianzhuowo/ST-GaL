import { D as e, c as t, d as n, f as r, g as i, h as a, j as o, k as s, m as c, r as l, u, y as d } from "./runtime-dom.esm-bundler.js";
import { t as f } from "./fullscreen.js";
import { n as p } from "./registry.js";
import { E as m, h, nt as ee, ot as g, y as te } from "./reactivity.esm-bundler.js";
import { r as _ } from "./chat-state.js";
import { n as v } from "./service.js";
import { a as ne, i as re, n as ie, o as ae, r as oe, s as se, t as y } from "./actions.js";
// src/modules/gallery/GalleryOverlay.vue?vue&type=script&setup=true&lang.ts
var ce = { class: "stgal-gallery" }, le = { class: "stgal-gallery-bar" }, ue = {
	class: "stgal-gallery-count",
	"data-stgal-gallery-count": ""
}, de = ["disabled"], fe = ["disabled"], pe = ["disabled"], me = ["disabled", "title"], he = ["disabled"], ge = {
	key: 0,
	class: "stgal-gallery-msg",
	"data-stgal-gallery-msg": ""
}, b = {
	key: 1,
	class: "stgal-gallery-body"
}, x = {
	key: 0,
	class: "stgal-gallery-empty"
}, S = { class: "stgal-gallery-grid" }, C = ["data-stgal-gallery-item"], w = ["src", "onClick"], T = ["onClick"], E = ["checked", "onChange"], D = { key: 0 }, O = {
	key: 2,
	class: "stgal-gallery-body stgal-gallery-detail",
	"data-stgal-gallery-detail": ""
}, k = { class: "stgal-gallery-detail-head" }, A = ["disabled"], j = ["src"], M = { class: "stgal-gallery-prompt" }, N = { class: "stgal-gallery-grid" }, P = ["data-stgal-gallery-version"], F = ["src"], I = {
	key: 1,
	class: "stgal-gallery-missing"
}, L = ["disabled", "onClick"], R = /* @__PURE__ */ d({
	__name: "GalleryOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(l, { emit: d }) {
		let f = l, p = d, R = te(_(f.host)), z = n(() => se(R.value)), B = n(() => z.value.reduce((e, t) => e + t.items.length, 0)), V = h(/* @__PURE__ */ new Set()), H = h(null), U = h(!1), W = h(""), G = (e) => `${e.key}#${e.slot}`, K = n(() => z.value.flatMap((e) => e.items)), q = n(() => K.value.find((e) => G(e) === H.value) ?? null), J = n(() => K.value.filter((e) => V.value.has(G(e))));
		function Y() {
			R.value = _(f.host);
			let e = new Set(K.value.map(G));
			V.value = new Set([...V.value].filter((t) => e.has(t))), H.value && !e.has(H.value) && (H.value = null);
		}
		function _e(e) {
			let t = new Set(V.value);
			t.has(G(e)) ? t.delete(G(e)) : t.add(G(e)), V.value = t;
		}
		function ve() {
			V.value = V.value.size === B.value ? /* @__PURE__ */ new Set() : new Set(K.value.map(G));
		}
		async function X(e) {
			if (!U.value) {
				U.value = !0, W.value = "";
				try {
					W.value = await e();
				} catch (e) {
					W.value = `失败：${e?.message ?? e}`;
				} finally {
					U.value = !1, Y();
				}
			}
		}
		let Z = (e, t) => X(async () => (await ae(f.host, e, t.imageId), "已切换显示的版本")), Q = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && X(async () => `已删除 ${await ne(f.host, e)} 个插图位`);
		}, ye = () => X(async () => {
			let { blob: e, files: t } = await re(J.value);
			return oe(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), be = () => X(async () => `已清理 ${await y(f.host)} 张过期图片`), xe = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && X(async () => `已清空 ${await ie(f.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return e(() => {
			y(f.host).then((e) => {
				e && (W.value = `已自动清理 ${e} 张过期图片`), Y();
			}).catch(() => {});
		}), (e, n) => (s(), a("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: n[4] ||= t((e) => p("close"), ["esc"])
		}, [r("div", ce, [
			r("header", le, [
				n[5] ||= r("b", null, "CG 图库", -1),
				r("span", ue, g(B.value) + " 个插图位", 1),
				n[6] ||= r("span", { class: "stgal-gallery-spacer" }, null, -1),
				r("button", {
					type: "button",
					class: "menu_button",
					disabled: !B.value,
					"data-stgal-gallery-act": "select-all",
					onClick: ve
				}, g(V.value.size === B.value && B.value ? "取消全选" : "全选"), 9, de),
				r("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value || !V.value.size,
					"data-stgal-gallery-act": "export",
					onClick: ye
				}, "导出所选 ZIP", 8, fe),
				r("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value || !V.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: n[0] ||= (e) => Q(J.value)
				}, "删除所选", 8, pe),
				r("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					title: `清理已删楼层上、且超过 ${m(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: be
				}, "清理过期", 8, me),
				r("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					"data-stgal-gallery-act": "clear",
					onClick: xe
				}, "清空全部", 8, he),
				r("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: n[1] ||= (e) => p("close")
				}, "×")
			]),
			W.value ? (s(), a("div", ge, g(W.value), 1)) : c("", !0),
			q.value ? (s(), a("main", O, [
				r("div", k, [
					r("button", {
						type: "button",
						class: "menu_button",
						onClick: n[2] ||= (e) => H.value = null
					}, "← 返回"),
					r("span", null, "第 " + g(q.value.floor + 1) + " 楼 · 回复 " + g(q.value.swipeId + 1) + " · 插图 " + g(q.value.slot), 1),
					r("button", {
						type: "button",
						class: "menu_button",
						disabled: U.value,
						onClick: n[3] ||= (e) => Q([q.value])
					}, "删除此插图位", 8, A)
				]),
				m(v)(q.value.entry.imageId) ? (s(), a("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: m(v)(q.value.entry.imageId),
					alt: ""
				}, null, 8, j)) : c("", !0),
				r("p", M, [
					n[7] ||= r("b", null, "提示词", -1),
					i(" " + g(q.value.entry.prompt), 1),
					n[8] ||= r("br", null, null, -1),
					r("small", null, "种子 " + g(q.value.entry.seed) + " · " + g(q.value.entry.width) + "×" + g(q.value.entry.height) + " · " + g($(q.value.entry.createdAt)), 1)
				]),
				q.value.entry.history.length ? (s(), a(u, { key: 1 }, [n[9] ||= r("h4", null, "历史版本", -1), r("div", N, [(s(!0), a(u, null, o(q.value.entry.history, (e) => (s(), a("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [m(v)(e.imageId) ? (s(), a("img", {
					key: 0,
					src: m(v)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, F)) : (s(), a("div", I, "图片不在本地")), r("figcaption", null, [r("small", null, g($(e.createdAt)), 1), r("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => Z(q.value, e)
				}, "使用此图", 8, L)])], 8, P))), 128))])], 64)) : c("", !0)
			])) : (s(), a("main", b, [B.value ? c("", !0) : (s(), a("div", x, "本聊天还没有 CG。")), (s(!0), a(u, null, o(z.value, (e) => (s(), a("section", {
				key: e.floor,
				class: "stgal-gallery-group"
			}, [r("h4", null, "第 " + g(e.floor + 1) + " 楼", 1), r("div", S, [(s(!0), a(u, null, o(e.items, (e) => (s(), a("figure", {
				key: G(e),
				class: ee(["stgal-gallery-card", { "stgal-gallery-card-selected": V.value.has(G(e)) }]),
				"data-stgal-gallery-item": G(e)
			}, [m(v)(e.entry.imageId) ? (s(), a("img", {
				key: 0,
				src: m(v)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => H.value = G(e)
			}, null, 8, w)) : (s(), a("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => H.value = G(e)
			}, "图片不在本地", 8, T)), r("figcaption", null, [r("label", null, [r("input", {
				type: "checkbox",
				checked: V.value.has(G(e)),
				onChange: (t) => _e(e)
			}, null, 40, E), i(" 回复 " + g(e.swipeId + 1) + " · 插图 " + g(e.slot), 1)]), e.entry.history.length ? (s(), a("small", D, g(e.entry.history.length + 1) + " 个版本", 1)) : c("", !0)])], 10, C))), 128))])]))), 128))]))
		])], 32));
	}
}), z = "stgal-gallery-root", B = null, V = null;
function H() {
	return p("gallery");
}
function U(e) {
	if (document.getElementById(z)) return;
	let t = document.createElement("div");
	t.id = z, f().appendChild(t), B = l(R, {
		host: e,
		onClose: W
	}), B.mount(t);
}
function W() {
	B?.unmount(), B = null, document.getElementById(z)?.remove();
}
var G = {
	id: "gallery",
	activate({ host: e }) {
		V = e, this.renderPanel?.();
	},
	renderPanel() {
		let e = H(), t = V;
		e && t && (e.innerHTML = "<button type=\"button\" class=\"menu_button\" data-stgal-gallery-open>打开 CG 图库</button>", e.querySelector("[data-stgal-gallery-open]")?.addEventListener("click", () => U(t)));
	},
	deactivate() {
		V = null, W();
		let e = H();
		e && (e.innerHTML = "");
	}
};
export { W as closeGallery, G as default, U as openGallery };
