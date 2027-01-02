import { A as e, D as t, O as n, c as ee, d as r, f as i, g as a, h as o, m as s, r as c, u as l, y as u } from "./runtime-dom.esm-bundler.js";
import { t as d } from "./fullscreen.js";
import { n as f } from "./registry.js";
import { E as p, h as m, nt as te, ot as h, y as ne } from "./reactivity.esm-bundler.js";
import { r as g } from "./chat-state.js";
import { n as _ } from "./service.js";
import { a as re, i as ie, n as ae, o as oe, r as se, s as ce, t as v } from "./actions.js";
// src/modules/gallery/GalleryOverlay.vue?vue&type=script&setup=true&lang.ts
var le = { class: "stgal-gallery" }, ue = { class: "stgal-gallery-bar" }, de = {
	class: "stgal-gallery-count",
	"data-stgal-gallery-count": ""
}, fe = ["disabled"], pe = ["disabled"], me = ["disabled"], he = ["disabled", "title"], ge = ["disabled"], y = {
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
}, L = ["disabled", "onClick"], R = /* @__PURE__ */ u({
	__name: "GalleryOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(c, { emit: u }) {
		let d = c, f = u, R = ne(g(d.host)), z = r(() => ce(R.value)), B = r(() => z.value.reduce((e, t) => e + t.items.length, 0)), V = m(/* @__PURE__ */ new Set()), H = m(null), U = m(!1), W = m(""), G = (e) => `${e.key}#${e.slot}`, K = r(() => z.value.flatMap((e) => e.items)), q = r(() => K.value.find((e) => G(e) === H.value) ?? null), J = r(() => K.value.filter((e) => V.value.has(G(e))));
		function Y() {
			R.value = g(d.host);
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
		let Z = (e, t) => X(async () => (await oe(d.host, e, t.imageId), "已切换显示的版本")), Q = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && X(async () => `已删除 ${await re(d.host, e)} 个插图位`);
		}, ye = () => X(async () => {
			let { blob: e, files: t } = await ie(J.value);
			return se(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), be = () => X(async () => `已清理 ${await v(d.host)} 张过期图片`), xe = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && X(async () => `已清空 ${await ae(d.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return t(() => {
			v(d.host).then((e) => {
				e && (W.value = `已自动清理 ${e} 张过期图片`), Y();
			}).catch(() => {});
		}), (t, r) => (n(), o("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: r[4] ||= ee((e) => f("close"), ["esc"])
		}, [i("div", le, [
			i("header", ue, [
				r[5] ||= i("b", null, "CG 图库", -1),
				i("span", de, h(B.value) + " 个插图位", 1),
				r[6] ||= i("span", { class: "stgal-gallery-spacer" }, null, -1),
				i("button", {
					type: "button",
					class: "menu_button",
					disabled: !B.value,
					"data-stgal-gallery-act": "select-all",
					onClick: ve
				}, h(V.value.size === B.value && B.value ? "取消全选" : "全选"), 9, fe),
				i("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value || !V.value.size,
					"data-stgal-gallery-act": "export",
					onClick: ye
				}, "导出所选 ZIP", 8, pe),
				i("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value || !V.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: r[0] ||= (e) => Q(J.value)
				}, "删除所选", 8, me),
				i("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					title: `清理已删楼层上、且超过 ${p(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: be
				}, "清理过期", 8, he),
				i("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					"data-stgal-gallery-act": "clear",
					onClick: xe
				}, "清空全部", 8, ge),
				i("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: r[1] ||= (e) => f("close")
				}, "×")
			]),
			W.value ? (n(), o("div", y, h(W.value), 1)) : s("", !0),
			q.value ? (n(), o("main", O, [
				i("div", k, [
					i("button", {
						type: "button",
						class: "menu_button",
						onClick: r[2] ||= (e) => H.value = null
					}, "← 返回"),
					i("span", null, "第 " + h(q.value.floor + 1) + " 楼 · 回复 " + h(q.value.swipeId + 1) + " · 插图 " + h(q.value.slot), 1),
					i("button", {
						type: "button",
						class: "menu_button",
						disabled: U.value,
						onClick: r[3] ||= (e) => Q([q.value])
					}, "删除此插图位", 8, A)
				]),
				p(_)(q.value.entry.imageId) ? (n(), o("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: p(_)(q.value.entry.imageId),
					alt: ""
				}, null, 8, j)) : s("", !0),
				i("p", M, [
					r[7] ||= i("b", null, "提示词", -1),
					a(" " + h(q.value.entry.prompt), 1),
					r[8] ||= i("br", null, null, -1),
					i("small", null, "种子 " + h(q.value.entry.seed) + " · " + h(q.value.entry.width) + "×" + h(q.value.entry.height) + " · " + h($(q.value.entry.createdAt)), 1)
				]),
				q.value.entry.history.length ? (n(), o(l, { key: 1 }, [r[9] ||= i("h4", null, "历史版本", -1), i("div", N, [(n(!0), o(l, null, e(q.value.entry.history, (e) => (n(), o("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [p(_)(e.imageId) ? (n(), o("img", {
					key: 0,
					src: p(_)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, F)) : (n(), o("div", I, "图片不在本地")), i("figcaption", null, [i("small", null, h($(e.createdAt)), 1), i("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => Z(q.value, e)
				}, "使用此图", 8, L)])], 8, P))), 128))])], 64)) : s("", !0)
			])) : (n(), o("main", b, [B.value ? s("", !0) : (n(), o("div", x, "本聊天还没有 CG。")), (n(!0), o(l, null, e(z.value, (t) => (n(), o("section", {
				key: t.floor,
				class: "stgal-gallery-group"
			}, [i("h4", null, "第 " + h(t.floor + 1) + " 楼", 1), i("div", S, [(n(!0), o(l, null, e(t.items, (e) => (n(), o("figure", {
				key: G(e),
				class: te(["stgal-gallery-card", { "stgal-gallery-card-selected": V.value.has(G(e)) }]),
				"data-stgal-gallery-item": G(e)
			}, [p(_)(e.entry.imageId) ? (n(), o("img", {
				key: 0,
				src: p(_)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => H.value = G(e)
			}, null, 8, w)) : (n(), o("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => H.value = G(e)
			}, "图片不在本地", 8, T)), i("figcaption", null, [i("label", null, [i("input", {
				type: "checkbox",
				checked: V.value.has(G(e)),
				onChange: (t) => _e(e)
			}, null, 40, E), a(" 回复 " + h(e.swipeId + 1) + " · 插图 " + h(e.slot), 1)]), e.entry.history.length ? (n(), o("small", D, h(e.entry.history.length + 1) + " 个版本", 1)) : s("", !0)])], 10, C))), 128))])]))), 128))]))
		])], 32));
	}
}), z = "stgal-gallery-root", B = null, V = null;
function H() {
	return f("gallery");
}
function U(e) {
	if (document.getElementById(z)) return;
	let t = document.createElement("div");
	t.id = z, d().appendChild(t), B = c(R, {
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
