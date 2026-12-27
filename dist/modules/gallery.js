import { d as e, o as t, t as n } from "./fullscreen.js";
import { n as r } from "./registry.js";
import { E as i, O as a, a as o, c as s, d as c, l, m as u, o as d, r as f, w as ee } from "./runtime-core.esm-bundler.js";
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
	setup(t, { emit: n }) {
		let r = t, u = n, R = ne(g(r.host)), z = o(() => ce(R.value)), B = o(() => z.value.reduce((e, t) => e + t.items.length, 0)), V = m(/* @__PURE__ */ new Set()), H = m(null), U = m(!1), W = m(""), G = (e) => `${e.key}#${e.slot}`, K = o(() => z.value.flatMap((e) => e.items)), q = o(() => K.value.find((e) => G(e) === H.value) ?? null), J = o(() => K.value.filter((e) => V.value.has(G(e))));
		function Y() {
			R.value = g(r.host);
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
		let Z = (e, t) => X(async () => (await oe(r.host, e, t.imageId), "已切换显示的版本")), Q = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && X(async () => `已删除 ${await re(r.host, e)} 个插图位`);
		}, ye = () => X(async () => {
			let { blob: e, files: t } = await ie(J.value);
			return se(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), be = () => X(async () => `已清理 ${await v(r.host)} 张过期图片`), xe = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && X(async () => `已清空 ${await ae(r.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return ee(() => {
			v(r.host).then((e) => {
				e && (W.value = `已自动清理 ${e} 张过期图片`), Y();
			}).catch(() => {});
		}), (t, n) => (i(), l("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: n[4] ||= e((e) => u("close"), ["esc"])
		}, [d("div", le, [
			d("header", ue, [
				n[5] ||= d("b", null, "CG 图库", -1),
				d("span", de, h(B.value) + " 个插图位", 1),
				n[6] ||= d("span", { class: "stgal-gallery-spacer" }, null, -1),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: !B.value,
					"data-stgal-gallery-act": "select-all",
					onClick: ve
				}, h(V.value.size === B.value && B.value ? "取消全选" : "全选"), 9, fe),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value || !V.value.size,
					"data-stgal-gallery-act": "export",
					onClick: ye
				}, "导出所选 ZIP", 8, pe),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value || !V.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: n[0] ||= (e) => Q(J.value)
				}, "删除所选", 8, me),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					title: `清理已删楼层上、且超过 ${p(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: be
				}, "清理过期", 8, he),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					"data-stgal-gallery-act": "clear",
					onClick: xe
				}, "清空全部", 8, ge),
				d("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: n[1] ||= (e) => u("close")
				}, "×")
			]),
			W.value ? (i(), l("div", y, h(W.value), 1)) : s("", !0),
			q.value ? (i(), l("main", O, [
				d("div", k, [
					d("button", {
						type: "button",
						class: "menu_button",
						onClick: n[2] ||= (e) => H.value = null
					}, "← 返回"),
					d("span", null, "第 " + h(q.value.floor + 1) + " 楼 · 回复 " + h(q.value.swipeId + 1) + " · 插图 " + h(q.value.slot), 1),
					d("button", {
						type: "button",
						class: "menu_button",
						disabled: U.value,
						onClick: n[3] ||= (e) => Q([q.value])
					}, "删除此插图位", 8, A)
				]),
				p(_)(q.value.entry.imageId) ? (i(), l("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: p(_)(q.value.entry.imageId),
					alt: ""
				}, null, 8, j)) : s("", !0),
				d("p", M, [
					n[7] ||= d("b", null, "提示词", -1),
					c(" " + h(q.value.entry.prompt), 1),
					n[8] ||= d("br", null, null, -1),
					d("small", null, "种子 " + h(q.value.entry.seed) + " · " + h(q.value.entry.width) + "×" + h(q.value.entry.height) + " · " + h($(q.value.entry.createdAt)), 1)
				]),
				q.value.entry.history.length ? (i(), l(f, { key: 1 }, [n[9] ||= d("h4", null, "历史版本", -1), d("div", N, [(i(!0), l(f, null, a(q.value.entry.history, (e) => (i(), l("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [p(_)(e.imageId) ? (i(), l("img", {
					key: 0,
					src: p(_)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, F)) : (i(), l("div", I, "图片不在本地")), d("figcaption", null, [d("small", null, h($(e.createdAt)), 1), d("button", {
					type: "button",
					class: "menu_button",
					disabled: U.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => Z(q.value, e)
				}, "使用此图", 8, L)])], 8, P))), 128))])], 64)) : s("", !0)
			])) : (i(), l("main", b, [B.value ? s("", !0) : (i(), l("div", x, "本聊天还没有 CG。")), (i(!0), l(f, null, a(z.value, (e) => (i(), l("section", {
				key: e.floor,
				class: "stgal-gallery-group"
			}, [d("h4", null, "第 " + h(e.floor + 1) + " 楼", 1), d("div", S, [(i(!0), l(f, null, a(e.items, (e) => (i(), l("figure", {
				key: G(e),
				class: te(["stgal-gallery-card", { "stgal-gallery-card-selected": V.value.has(G(e)) }]),
				"data-stgal-gallery-item": G(e)
			}, [p(_)(e.entry.imageId) ? (i(), l("img", {
				key: 0,
				src: p(_)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => H.value = G(e)
			}, null, 8, w)) : (i(), l("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => H.value = G(e)
			}, "图片不在本地", 8, T)), d("figcaption", null, [d("label", null, [d("input", {
				type: "checkbox",
				checked: V.value.has(G(e)),
				onChange: (t) => _e(e)
			}, null, 40, E), c(" 回复 " + h(e.swipeId + 1) + " · 插图 " + h(e.slot), 1)]), e.entry.history.length ? (i(), l("small", D, h(e.entry.history.length + 1) + " 个版本", 1)) : s("", !0)])], 10, C))), 128))])]))), 128))]))
		])], 32));
	}
}), z = "stgal-gallery-root", B = null, V = null;
function H() {
	return r("gallery");
}
function U(e) {
	if (document.getElementById(z)) return;
	let r = document.createElement("div");
	r.id = z, n().appendChild(r), B = t(R, {
		host: e,
		onClose: W
	}), B.mount(r);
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
