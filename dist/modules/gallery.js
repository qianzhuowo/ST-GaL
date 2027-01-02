import { A as e, M as t, O as n, _ as r, b as i, c as ee, d as a, f as o, h as s, m as c, r as l, u } from "./runtime-dom.esm-bundler.js";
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
}, L = ["disabled", "onClick"], R = /* @__PURE__ */ i({
	__name: "GalleryOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(i, { emit: l }) {
		let d = i, f = l, R = ne(g(d.host)), z = a(() => ce(R.value)), B = a(() => z.value.reduce((e, t) => e + t.items.length, 0)), V = m(/* @__PURE__ */ new Set()), H = m(null), U = m(!1), W = m(""), G = (e) => `${e.key}#${e.slot}`, K = a(() => z.value.flatMap((e) => e.items)), q = a(() => K.value.find((e) => G(e) === H.value) ?? null), J = a(() => K.value.filter((e) => V.value.has(G(e))));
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
		return n(() => {
			v(d.host).then((e) => {
				e && (W.value = `已自动清理 ${e} 张过期图片`), Y();
			}).catch(() => {});
		}), (n, i) => (e(), s("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: i[4] ||= ee((e) => f("close"), ["esc"])
		}, [o("div", le, [
			o("header", ue, [
				i[5] ||= o("b", null, "CG 图库", -1),
				o("span", de, h(B.value) + " 个插图位", 1),
				i[6] ||= o("span", { class: "stgal-gallery-spacer" }, null, -1),
				o("button", {
					type: "button",
					class: "menu_button",
					disabled: !B.value,
					"data-stgal-gallery-act": "select-all",
					onClick: ve
				}, h(V.value.size === B.value && B.value ? "取消全选" : "全选"), 9, fe),
				o("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value || !V.value.size,
					"data-stgal-gallery-act": "export",
					onClick: ye
				}, "导出所选 ZIP", 8, pe),
				o("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value || !V.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: i[0] ||= (e) => Q(J.value)
				}, "删除所选", 8, me),
				o("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					title: `清理已删楼层上、且超过 ${p(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: be
				}, "清理过期", 8, he),
				o("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					"data-stgal-gallery-act": "clear",
					onClick: xe
				}, "清空全部", 8, ge),
				o("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: i[1] ||= (e) => f("close")
				}, "×")
			]),
			W.value ? (e(), s("div", y, h(W.value), 1)) : c("", !0),
			q.value ? (e(), s("main", O, [
				o("div", k, [
					o("button", {
						type: "button",
						class: "menu_button",
						onClick: i[2] ||= (e) => H.value = null
					}, "← 返回"),
					o("span", null, "第 " + h(q.value.floor + 1) + " 楼 · 回复 " + h(q.value.swipeId + 1) + " · 插图 " + h(q.value.slot), 1),
					o("button", {
						type: "button",
						class: "menu_button",
						disabled: U.value,
						onClick: i[3] ||= (e) => Q([q.value])
					}, "删除此插图位", 8, A)
				]),
				p(_)(q.value.entry.imageId) ? (e(), s("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: p(_)(q.value.entry.imageId),
					alt: ""
				}, null, 8, j)) : c("", !0),
				o("p", M, [
					i[7] ||= o("b", null, "提示词", -1),
					r(" " + h(q.value.entry.prompt), 1),
					i[8] ||= o("br", null, null, -1),
					o("small", null, "种子 " + h(q.value.entry.seed) + " · " + h(q.value.entry.width) + "×" + h(q.value.entry.height) + " · " + h($(q.value.entry.createdAt)), 1)
				]),
				q.value.entry.history.length ? (e(), s(u, { key: 1 }, [i[9] ||= o("h4", null, "历史版本", -1), o("div", N, [(e(!0), s(u, null, t(q.value.entry.history, (t) => (e(), s("figure", {
					key: t.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": t.imageId
				}, [p(_)(t.imageId) ? (e(), s("img", {
					key: 0,
					src: p(_)(t.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, F)) : (e(), s("div", I, "图片不在本地")), o("figcaption", null, [o("small", null, h($(t.createdAt)), 1), o("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					"data-stgal-gallery-act": "use",
					onClick: (e) => Z(q.value, t)
				}, "使用此图", 8, L)])], 8, P))), 128))])], 64)) : c("", !0)
			])) : (e(), s("main", b, [B.value ? c("", !0) : (e(), s("div", x, "本聊天还没有 CG。")), (e(!0), s(u, null, t(z.value, (n) => (e(), s("section", {
				key: n.floor,
				class: "stgal-gallery-group"
			}, [o("h4", null, "第 " + h(n.floor + 1) + " 楼", 1), o("div", S, [(e(!0), s(u, null, t(n.items, (t) => (e(), s("figure", {
				key: G(t),
				class: te(["stgal-gallery-card", { "stgal-gallery-card-selected": V.value.has(G(t)) }]),
				"data-stgal-gallery-item": G(t)
			}, [p(_)(t.entry.imageId) ? (e(), s("img", {
				key: 0,
				src: p(_)(t.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (e) => H.value = G(t)
			}, null, 8, w)) : (e(), s("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (e) => H.value = G(t)
			}, "图片不在本地", 8, T)), o("figcaption", null, [o("label", null, [o("input", {
				type: "checkbox",
				checked: V.value.has(G(t)),
				onChange: (e) => _e(t)
			}, null, 40, E), r(" 回复 " + h(t.swipeId + 1) + " · 插图 " + h(t.slot), 1)]), t.entry.history.length ? (e(), s("small", D, h(t.entry.history.length + 1) + " 个版本", 1)) : c("", !0)])], 10, C))), 128))])]))), 128))]))
		])], 32));
	}
}), z = "stgal-gallery-root", B = null, V = null;
function H() {
	return f("gallery");
}
function U(e) {
	if (document.getElementById(z)) return;
	let t = document.createElement("div");
	t.id = z, d().appendChild(t), B = l(R, {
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
