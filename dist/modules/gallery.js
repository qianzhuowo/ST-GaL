import { d as e, o as t, t as n } from "./fullscreen.js";
import { n as r } from "./registry.js";
import { E as i, S as a, a as o, c as s, d as c, l, m as u, o as d, r as f, w as p } from "./runtime-core.esm-bundler.js";
import { T as m, et as ee, m as h, rt as g, v as te } from "./reactivity.esm-bundler.js";
import { a as _, i as v, o as y, r as b, s as x } from "./chat-state.js";
import { n as S } from "./service.js";
import { n as C } from "./chat.js";
import { a as w, l as T, t as E } from "./store.js";
import { s as D } from "./nai.js";
var O = 864e5;
function k(e) {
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
function A(e, t, n, r, i, a = 7) {
	let o = i - a * O, s = [];
	for (let n of k(e)) if (!(n.floor < t)) for (let e of n.items) e.entry.createdAt < o && s.push({
		key: e.key,
		slot: e.slot
	});
	return {
		stale: s,
		orphans: n.filter((e) => !r.has(e.id) && e.createdAt < o).map((e) => e.id)
	};
}
function j(e, t = 0) {
	return `${`第${e.floor + 1}楼-回复${e.swipeId + 1}-插图${e.slot}`.replace(/[\\/:*?"<>|]/g, "_")}${t ? `-v${t}` : ""}.png`;
}
// src/modules/gallery/actions.ts
function M(e) {
	let t = e.ctx();
	return String(t.getCurrentChatId?.() ?? "");
}
async function N(e) {
	for (let t of new Set(e)) await E(t);
}
async function ne(e, t, n) {
	await x(e, M(e), (e) => {
		if (!y(e, t.key, t.slot, n)) throw Error("这个版本已不存在");
	});
}
async function re(e, t) {
	let n = [];
	return await x(e, M(e), (e) => {
		n = t.flatMap((t) => _(e, t.key, t.slot));
	}), await N(n), t.length;
}
async function ie(e) {
	let t = [], n = [];
	for (let r of e) {
		let e = [r.entry, ...r.entry.history];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = await w(a.imageId);
			if (!o) continue;
			let s = j(r, i);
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
	let r = D(t);
	return {
		blob: new Blob([r], { type: "application/zip" }),
		files: t.length - 1
	};
}
async function P(e, t = Date.now()) {
	let n = M(e);
	if (!n) return 0;
	let r = await C(e), i = await T(n), a = b(e), o = A(a, r.length, i, v(a), t), s = [];
	return o.stale.length && await x(e, n, (e) => {
		s = o.stale.flatMap((t) => _(e, t.key, t.slot));
	}), await N([...s, ...o.orphans]), (/* @__PURE__ */ new Set([...s, ...o.orphans])).size;
}
async function ae(e) {
	let t = M(e);
	if (!t) return 0;
	let n = await T(t), r = [];
	await x(e, t, (e) => {
		r = [...v(e)], e.cg = {};
	});
	let i = /* @__PURE__ */ new Set([...r, ...n.map((e) => e.id)]);
	return await N(i), i.size;
}
function oe(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e4);
}
// src/modules/gallery/GalleryOverlay.vue?vue&type=script&setup=true&lang.ts
var se = { class: "stgal-gallery" }, ce = { class: "stgal-gallery-bar" }, F = {
	class: "stgal-gallery-count",
	"data-stgal-gallery-count": ""
}, I = ["disabled"], L = ["disabled"], R = ["disabled"], z = ["disabled", "title"], B = ["disabled"], V = {
	key: 0,
	class: "stgal-gallery-msg",
	"data-stgal-gallery-msg": ""
}, H = {
	key: 1,
	class: "stgal-gallery-body"
}, U = {
	key: 0,
	class: "stgal-gallery-empty"
}, W = { class: "stgal-gallery-grid" }, G = ["data-stgal-gallery-item"], le = ["src", "onClick"], ue = ["onClick"], de = ["checked", "onChange"], fe = { key: 0 }, pe = {
	key: 2,
	class: "stgal-gallery-body stgal-gallery-detail",
	"data-stgal-gallery-detail": ""
}, me = { class: "stgal-gallery-detail-head" }, he = ["disabled"], ge = ["src"], _e = { class: "stgal-gallery-prompt" }, ve = { class: "stgal-gallery-grid" }, ye = ["data-stgal-gallery-version"], be = ["src"], K = {
	key: 1,
	class: "stgal-gallery-missing"
}, xe = ["disabled", "onClick"], q = /* @__PURE__ */ u({
	__name: "GalleryOverlay",
	props: { host: {} },
	emits: ["close"],
	setup(t, { emit: n }) {
		let r = t, u = n, _ = te(b(r.host)), v = o(() => k(_.value)), y = o(() => v.value.reduce((e, t) => e + t.items.length, 0)), x = h(/* @__PURE__ */ new Set()), C = h(null), w = h(!1), T = h(""), E = (e) => `${e.key}#${e.slot}`, D = o(() => v.value.flatMap((e) => e.items)), O = o(() => D.value.find((e) => E(e) === C.value) ?? null), A = o(() => D.value.filter((e) => x.value.has(E(e))));
		function j() {
			_.value = b(r.host);
			let e = new Set(D.value.map(E));
			x.value = new Set([...x.value].filter((t) => e.has(t))), C.value && !e.has(C.value) && (C.value = null);
		}
		function M(e) {
			let t = new Set(x.value);
			t.has(E(e)) ? t.delete(E(e)) : t.add(E(e)), x.value = t;
		}
		function N() {
			x.value = x.value.size === y.value ? /* @__PURE__ */ new Set() : new Set(D.value.map(E));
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
		let J = (e, t) => q(async () => (await ne(r.host, e, t.imageId), "已切换显示的版本")), Y = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && q(async () => `已删除 ${await re(r.host, e)} 个插图位`);
		}, X = () => q(async () => {
			let { blob: e, files: t } = await ie(A.value);
			return oe(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), Z = () => q(async () => `已清理 ${await P(r.host)} 张过期图片`), Q = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && q(async () => `已清空 ${await ae(r.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return a(() => {
			P(r.host).then((e) => {
				e && (T.value = `已自动清理 ${e} 张过期图片`), j();
			}).catch(() => {});
		}), (t, n) => (p(), l("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: n[4] ||= e((e) => u("close"), ["esc"])
		}, [d("div", se, [
			d("header", ce, [
				n[5] ||= d("b", null, "CG 图库", -1),
				d("span", F, g(y.value) + " 个插图位", 1),
				n[6] ||= d("span", { class: "stgal-gallery-spacer" }, null, -1),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: !y.value,
					"data-stgal-gallery-act": "select-all",
					onClick: N
				}, g(x.value.size === y.value && y.value ? "取消全选" : "全选"), 9, I),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value || !x.value.size,
					"data-stgal-gallery-act": "export",
					onClick: X
				}, "导出所选 ZIP", 8, L),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value || !x.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: n[0] ||= (e) => Y(A.value)
				}, "删除所选", 8, R),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value,
					title: `清理已删楼层上、且超过 ${m(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: Z
				}, "清理过期", 8, z),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value,
					"data-stgal-gallery-act": "clear",
					onClick: Q
				}, "清空全部", 8, B),
				d("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: n[1] ||= (e) => u("close")
				}, "×")
			]),
			T.value ? (p(), l("div", V, g(T.value), 1)) : s("", !0),
			O.value ? (p(), l("main", pe, [
				d("div", me, [
					d("button", {
						type: "button",
						class: "menu_button",
						onClick: n[2] ||= (e) => C.value = null
					}, "← 返回"),
					d("span", null, "第 " + g(O.value.floor + 1) + " 楼 · 回复 " + g(O.value.swipeId + 1) + " · 插图 " + g(O.value.slot), 1),
					d("button", {
						type: "button",
						class: "menu_button",
						disabled: w.value,
						onClick: n[3] ||= (e) => Y([O.value])
					}, "删除此插图位", 8, he)
				]),
				m(S)(O.value.entry.imageId) ? (p(), l("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: m(S)(O.value.entry.imageId),
					alt: ""
				}, null, 8, ge)) : s("", !0),
				d("p", _e, [
					n[7] ||= d("b", null, "提示词", -1),
					c(" " + g(O.value.entry.prompt), 1),
					n[8] ||= d("br", null, null, -1),
					d("small", null, "种子 " + g(O.value.entry.seed) + " · " + g(O.value.entry.width) + "×" + g(O.value.entry.height) + " · " + g($(O.value.entry.createdAt)), 1)
				]),
				O.value.entry.history.length ? (p(), l(f, { key: 1 }, [n[9] ||= d("h4", null, "历史版本", -1), d("div", ve, [(p(!0), l(f, null, i(O.value.entry.history, (e) => (p(), l("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [m(S)(e.imageId) ? (p(), l("img", {
					key: 0,
					src: m(S)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, be)) : (p(), l("div", K, "图片不在本地")), d("figcaption", null, [d("small", null, g($(e.createdAt)), 1), d("button", {
					type: "button",
					class: "menu_button",
					disabled: w.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => J(O.value, e)
				}, "使用此图", 8, xe)])], 8, ye))), 128))])], 64)) : s("", !0)
			])) : (p(), l("main", H, [y.value ? s("", !0) : (p(), l("div", U, "本聊天还没有 CG。")), (p(!0), l(f, null, i(v.value, (e) => (p(), l("section", {
				key: e.floor,
				class: "stgal-gallery-group"
			}, [d("h4", null, "第 " + g(e.floor + 1) + " 楼", 1), d("div", W, [(p(!0), l(f, null, i(e.items, (e) => (p(), l("figure", {
				key: E(e),
				class: ee(["stgal-gallery-card", { "stgal-gallery-card-selected": x.value.has(E(e)) }]),
				"data-stgal-gallery-item": E(e)
			}, [m(S)(e.entry.imageId) ? (p(), l("img", {
				key: 0,
				src: m(S)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => C.value = E(e)
			}, null, 8, le)) : (p(), l("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => C.value = E(e)
			}, "图片不在本地", 8, ue)), d("figcaption", null, [d("label", null, [d("input", {
				type: "checkbox",
				checked: x.value.has(E(e)),
				onChange: (t) => M(e)
			}, null, 40, de), c(" 回复 " + g(e.swipeId + 1) + " · 插图 " + g(e.slot), 1)]), e.entry.history.length ? (p(), l("small", fe, g(e.entry.history.length + 1) + " 个版本", 1)) : s("", !0)])], 10, G))), 128))])]))), 128))]))
		])], 32));
	}
}), J = "stgal-gallery-root", Y = null, X = null;
function Z() {
	return r("gallery");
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
var Se = {
	id: "gallery",
	activate({ host: e }) {
		X = e, this.renderPanel?.();
	},
	renderPanel() {
		let e = Z(), t = X;
		e && t && (e.innerHTML = "<button type=\"button\" class=\"menu_button\" data-stgal-gallery-open>打开 CG 图库</button>", e.querySelector("[data-stgal-gallery-open]")?.addEventListener("click", () => Q(t)));
	},
	deactivate() {
		X = null, $();
		let e = Z();
		e && (e.innerHTML = "");
	}
};
export { $ as closeGallery, Se as default, Q as openGallery };
