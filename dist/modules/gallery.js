import { c as e, r as t } from "./runtime-dom.esm-bundler.js";
import { n } from "./registry.js";
import { E as r, S as i, a, c as o, d as s, l as c, m as l, o as u, r as d, w as f } from "./runtime-core.esm-bundler.js";
import { T as p, et as ee, m, rt as h, v as te } from "./reactivity.esm-bundler.js";
import { a as g, i as _, o as v, r as y, s as b } from "./chat-state.js";
import { n as x } from "./service.js";
import { n as S } from "./chat.js";
import { a as C, l as w, t as T } from "./store.js";
import { s as E } from "./nai.js";
var D = 864e5;
function O(e) {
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
function k(e, t, n, r, i, a = 7) {
	let o = i - a * D, s = [];
	for (let n of O(e)) if (!(n.floor < t)) for (let e of n.items) e.entry.createdAt < o && s.push({
		key: e.key,
		slot: e.slot
	});
	return {
		stale: s,
		orphans: n.filter((e) => !r.has(e.id) && e.createdAt < o).map((e) => e.id)
	};
}
function A(e, t = 0) {
	return `${`第${e.floor + 1}楼-回复${e.swipeId + 1}-插图${e.slot}`.replace(/[\\/:*?"<>|]/g, "_")}${t ? `-v${t}` : ""}.png`;
}
// src/modules/gallery/actions.ts
function j(e) {
	let t = e.ctx();
	return String(t.getCurrentChatId?.() ?? "");
}
async function M(e) {
	for (let t of new Set(e)) await T(t);
}
async function ne(e, t, n) {
	await b(e, j(e), (e) => {
		if (!v(e, t.key, t.slot, n)) throw Error("这个版本已不存在");
	});
}
async function re(e, t) {
	let n = [];
	return await b(e, j(e), (e) => {
		n = t.flatMap((t) => g(e, t.key, t.slot));
	}), await M(n), t.length;
}
async function ie(e) {
	let t = [], n = [];
	for (let r of e) {
		let e = [r.entry, ...r.entry.history];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = await C(a.imageId);
			if (!o) continue;
			let s = A(r, i);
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
	let r = E(t);
	return {
		blob: new Blob([r], { type: "application/zip" }),
		files: t.length - 1
	};
}
async function N(e, t = Date.now()) {
	let n = j(e);
	if (!n) return 0;
	let r = await S(e), i = await w(n), a = y(e), o = k(a, r.length, i, _(a), t), s = [];
	return o.stale.length && await b(e, n, (e) => {
		s = o.stale.flatMap((t) => g(e, t.key, t.slot));
	}), await M([...s, ...o.orphans]), (/* @__PURE__ */ new Set([...s, ...o.orphans])).size;
}
async function ae(e) {
	let t = j(e);
	if (!t) return 0;
	let n = await w(t), r = [];
	await b(e, t, (e) => {
		r = [..._(e)], e.cg = {};
	});
	let i = /* @__PURE__ */ new Set([...r, ...n.map((e) => e.id)]);
	return await M(i), i.size;
}
function oe(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e4);
}
// src/modules/gallery/GalleryOverlay.vue?vue&type=script&setup=true&lang.ts
var se = { class: "stgal-gallery" }, ce = { class: "stgal-gallery-bar" }, le = {
	class: "stgal-gallery-count",
	"data-stgal-gallery-count": ""
}, P = ["disabled"], F = ["disabled"], I = ["disabled"], L = ["disabled", "title"], R = ["disabled"], z = {
	key: 0,
	class: "stgal-gallery-msg",
	"data-stgal-gallery-msg": ""
}, B = {
	key: 1,
	class: "stgal-gallery-body"
}, V = {
	key: 0,
	class: "stgal-gallery-empty"
}, H = { class: "stgal-gallery-grid" }, U = ["data-stgal-gallery-item"], W = ["src", "onClick"], ue = ["onClick"], de = ["checked", "onChange"], fe = { key: 0 }, pe = {
	key: 2,
	class: "stgal-gallery-body stgal-gallery-detail",
	"data-stgal-gallery-detail": ""
}, me = { class: "stgal-gallery-detail-head" }, he = ["disabled"], ge = ["src"], _e = { class: "stgal-gallery-prompt" }, ve = { class: "stgal-gallery-grid" }, ye = ["data-stgal-gallery-version"], be = ["src"], xe = {
	key: 1,
	class: "stgal-gallery-missing"
}, G = ["disabled", "onClick"], K = /* @__PURE__ */ l({
	__name: "GalleryOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(t, { emit: n }) {
		let l = t, g = n, _ = te(y(l.host)), v = a(() => O(_.value)), b = a(() => v.value.reduce((e, t) => e + t.items.length, 0)), S = m(/* @__PURE__ */ new Set()), C = m(null), w = m(!1), T = m(""), E = (e) => `${e.key}#${e.slot}`, D = a(() => v.value.flatMap((e) => e.items)), k = a(() => D.value.find((e) => E(e) === C.value) ?? null), A = a(() => D.value.filter((e) => S.value.has(E(e))));
		function j() {
			_.value = y(l.host);
			let e = new Set(D.value.map(E));
			S.value = new Set([...S.value].filter((t) => e.has(t))), C.value && !e.has(C.value) && (C.value = null);
		}
		function M(e) {
			let t = new Set(S.value);
			t.has(E(e)) ? t.delete(E(e)) : t.add(E(e)), S.value = t;
		}
		function K() {
			S.value = S.value.size === b.value ? /* @__PURE__ */ new Set() : new Set(D.value.map(E));
		}
		async function q(e) {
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
		let J = (e, t) => q(async () => (await ne(l.host, e, t.imageId), "已切换显示的版本")), Y = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && q(async () => `已删除 ${await re(l.host, e)} 个插图位`);
		}, X = () => q(async () => {
			let { blob: e, files: t } = await ie(A.value);
			return oe(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), Z = () => q(async () => `已清理 ${await N(l.host)} 张过期图片`), Q = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && q(async () => `已清空 ${await ae(l.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return i(() => {
			N(l.host).then((e) => {
				e && (T.value = `已自动清理 ${e} 张过期图片`), j();
			}).catch(() => {});
		}), (t, n) => (f(), c("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: n[4] ||= e((e) => g("close"), ["esc"])
		}, [u("div", se, [
			u("header", ce, [
				n[5] ||= u("b", null, "CG 图库", -1),
				u("span", le, h(b.value) + " 个插图位", 1),
				n[6] ||= u("span", { class: "stgal-gallery-spacer" }, null, -1),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: !b.value,
					"data-stgal-gallery-act": "select-all",
					onClick: K
				}, h(S.value.size === b.value && b.value ? "取消全选" : "全选"), 9, P),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value || !S.value.size,
					"data-stgal-gallery-act": "export",
					onClick: X
				}, "导出所选 ZIP", 8, F),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value || !S.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: n[0] ||= (e) => Y(A.value)
				}, "删除所选", 8, I),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value,
					title: `清理已删楼层上、且超过 ${p(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: Z
				}, "清理过期", 8, L),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value,
					"data-stgal-gallery-act": "clear",
					onClick: Q
				}, "清空全部", 8, R),
				u("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: n[1] ||= (e) => g("close")
				}, "×")
			]),
			T.value ? (f(), c("div", z, h(T.value), 1)) : o("", !0),
			k.value ? (f(), c("main", pe, [
				u("div", me, [
					u("button", {
						type: "button",
						class: "menu_button",
						onClick: n[2] ||= (e) => C.value = null
					}, "← 返回"),
					u("span", null, "第 " + h(k.value.floor + 1) + " 楼 · 回复 " + h(k.value.swipeId + 1) + " · 插图 " + h(k.value.slot), 1),
					u("button", {
						type: "button",
						class: "menu_button",
						disabled: w.value,
						onClick: n[3] ||= (e) => Y([k.value])
					}, "删除此插图位", 8, he)
				]),
				p(x)(k.value.entry.imageId) ? (f(), c("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: p(x)(k.value.entry.imageId),
					alt: ""
				}, null, 8, ge)) : o("", !0),
				u("p", _e, [
					n[7] ||= u("b", null, "提示词", -1),
					s(" " + h(k.value.entry.prompt), 1),
					n[8] ||= u("br", null, null, -1),
					u("small", null, "种子 " + h(k.value.entry.seed) + " · " + h(k.value.entry.width) + "×" + h(k.value.entry.height) + " · " + h($(k.value.entry.createdAt)), 1)
				]),
				k.value.entry.history.length ? (f(), c(d, { key: 1 }, [n[9] ||= u("h4", null, "历史版本", -1), u("div", ve, [(f(!0), c(d, null, r(k.value.entry.history, (e) => (f(), c("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [p(x)(e.imageId) ? (f(), c("img", {
					key: 0,
					src: p(x)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, be)) : (f(), c("div", xe, "图片不在本地")), u("figcaption", null, [u("small", null, h($(e.createdAt)), 1), u("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => J(k.value, e)
				}, "使用此图", 8, G)])], 8, ye))), 128))])], 64)) : o("", !0)
			])) : (f(), c("main", B, [b.value ? o("", !0) : (f(), c("div", V, "本聊天还没有 CG。")), (f(!0), c(d, null, r(v.value, (e) => (f(), c("section", {
				key: e.floor,
				class: "stgal-gallery-group"
			}, [u("h4", null, "第 " + h(e.floor + 1) + " 楼", 1), u("div", H, [(f(!0), c(d, null, r(e.items, (e) => (f(), c("figure", {
				key: E(e),
				class: ee(["stgal-gallery-card", { "stgal-gallery-card-selected": S.value.has(E(e)) }]),
				"data-stgal-gallery-item": E(e)
			}, [p(x)(e.entry.imageId) ? (f(), c("img", {
				key: 0,
				src: p(x)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => C.value = E(e)
			}, null, 8, W)) : (f(), c("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => C.value = E(e)
			}, "图片不在本地", 8, ue)), u("figcaption", null, [u("label", null, [u("input", {
				type: "checkbox",
				checked: S.value.has(E(e)),
				onChange: (t) => M(e)
			}, null, 40, de), s(" 回复 " + h(e.swipeId + 1) + " · 插图 " + h(e.slot), 1)]), e.entry.history.length ? (f(), c("small", fe, h(e.entry.history.length + 1) + " 个版本", 1)) : o("", !0)])], 10, U))), 128))])]))), 128))]))
		])], 32));
	}
}), q = "stgal-gallery-root", J = null, Y = null;
function X() {
	return n("gallery");
}
function Z(e) {
	if (document.getElementById(q)) return;
	let n = document.createElement("div");
	n.id = q, document.body.appendChild(n), J = t(K, {
		host: e,
		onClose: Q
	}), J.mount(n);
}
function Q() {
	J?.unmount(), J = null, document.getElementById(q)?.remove();
}
var $ = {
	id: "gallery",
	activate({ host: e }) {
		Y = e, this.renderPanel?.();
	},
	renderPanel() {
		let e = X(), t = Y;
		e && t && (e.innerHTML = "<button type=\"button\" class=\"menu_button\" data-stgal-gallery-open>打开 CG 图库</button>", e.querySelector("[data-stgal-gallery-open]")?.addEventListener("click", () => Z(t)));
	},
	deactivate() {
		Y = null, Q();
		let e = X();
		e && (e.innerHTML = "");
	}
};
export { Q as closeGallery, $ as default, Z as openGallery };
