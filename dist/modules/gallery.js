import { n as e, s as t } from "./runtime-dom.esm-bundler.js";
import { n } from "./registry.js";
import { S as r, a as i, b as a, c as o, d as s, l as c, m as l, o as u, r as d, y as ee } from "./runtime-core.esm-bundler.js";
import { T as f, et as te, m as p, rt as m, v as ne } from "./reactivity.esm-bundler.js";
import { a as h, i as g, o as _, r as v, s as y } from "./chat-state.js";
import { n as b } from "./service.js";
import { n as x } from "./chat.js";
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
async function re(e, t, n) {
	await y(e, A(e), (e) => {
		if (!_(e, t.key, t.slot, n)) throw Error("这个版本已不存在");
	});
}
async function ie(e, t) {
	let n = [];
	return await y(e, A(e), (e) => {
		n = t.flatMap((t) => h(e, t.key, t.slot));
	}), await j(n), t.length;
}
async function ae(e) {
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
async function oe(e) {
	let t = A(e);
	if (!t) return 0;
	let n = await C(t), r = [];
	await y(e, t, (e) => {
		r = [...g(e)], e.cg = {};
	});
	let i = /* @__PURE__ */ new Set([...r, ...n.map((e) => e.id)]);
	return await j(i), i.size;
}
function se(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e4);
}
// src/modules/gallery/GalleryOverlay.vue?vue&type=script&setup=true&lang.ts
var ce = { class: "stgal-gallery" }, le = { class: "stgal-gallery-bar" }, N = {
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
	setup(e, { emit: n }) {
		let l = e, h = n, g = ne(v(l.host)), _ = i(() => D(g.value)), y = i(() => _.value.reduce((e, t) => e + t.items.length, 0)), x = p(/* @__PURE__ */ new Set()), S = p(null), C = p(!1), w = p(""), T = (e) => `${e.key}#${e.slot}`, E = i(() => _.value.flatMap((e) => e.items)), O = i(() => E.value.find((e) => T(e) === S.value) ?? null), k = i(() => E.value.filter((e) => x.value.has(T(e))));
		function A() {
			g.value = v(l.host);
			let e = new Set(E.value.map(T));
			x.value = new Set([...x.value].filter((t) => e.has(t))), S.value && !e.has(S.value) && (S.value = null);
		}
		function j(e) {
			let t = new Set(x.value);
			t.has(T(e)) ? t.delete(T(e)) : t.add(T(e)), x.value = t;
		}
		function K() {
			x.value = x.value.size === y.value ? /* @__PURE__ */ new Set() : new Set(E.value.map(T));
		}
		async function q(e) {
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
		let J = (e, t) => q(async () => (await re(l.host, e, t.imageId), "已切换显示的版本")), Y = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && q(async () => `已删除 ${await ie(l.host, e)} 个插图位`);
		}, X = () => q(async () => {
			let { blob: e, files: t } = await ae(k.value);
			return se(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), Z = () => q(async () => `已清理 ${await M(l.host)} 张过期图片`), Q = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && q(async () => `已清空 ${await oe(l.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return ee(() => {
			M(l.host).then((e) => {
				e && (w.value = `已自动清理 ${e} 张过期图片`), A();
			}).catch(() => {});
		}), (e, n) => (a(), c("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: n[4] ||= t((e) => h("close"), ["esc"])
		}, [u("div", ce, [
			u("header", le, [
				n[5] ||= u("b", null, "CG 图库", -1),
				u("span", N, m(y.value) + " 个插图位", 1),
				n[6] ||= u("span", { class: "stgal-gallery-spacer" }, null, -1),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: !y.value,
					"data-stgal-gallery-act": "select-all",
					onClick: K
				}, m(x.value.size === y.value && y.value ? "取消全选" : "全选"), 9, P),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value || !x.value.size,
					"data-stgal-gallery-act": "export",
					onClick: X
				}, "导出所选 ZIP", 8, F),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value || !x.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: n[0] ||= (e) => Y(k.value)
				}, "删除所选", 8, I),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value,
					title: `清理已删楼层上、且超过 ${f(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: Z
				}, "清理过期", 8, L),
				u("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value,
					"data-stgal-gallery-act": "clear",
					onClick: Q
				}, "清空全部", 8, R),
				u("button", {
					type: "button",
					class: "stgal-gallery-close",
					"aria-label": "关闭",
					onClick: n[1] ||= (e) => h("close")
				}, "×")
			]),
			w.value ? (a(), c("div", z, m(w.value), 1)) : o("", !0),
			O.value ? (a(), c("main", pe, [
				u("div", me, [
					u("button", {
						type: "button",
						class: "menu_button",
						onClick: n[2] ||= (e) => S.value = null
					}, "← 返回"),
					u("span", null, "第 " + m(O.value.floor + 1) + " 楼 · 回复 " + m(O.value.swipeId + 1) + " · 插图 " + m(O.value.slot), 1),
					u("button", {
						type: "button",
						class: "menu_button",
						disabled: C.value,
						onClick: n[3] ||= (e) => Y([O.value])
					}, "删除此插图位", 8, he)
				]),
				f(b)(O.value.entry.imageId) ? (a(), c("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: f(b)(O.value.entry.imageId),
					alt: ""
				}, null, 8, ge)) : o("", !0),
				u("p", _e, [
					n[7] ||= u("b", null, "提示词", -1),
					s(" " + m(O.value.entry.prompt), 1),
					n[8] ||= u("br", null, null, -1),
					u("small", null, "种子 " + m(O.value.entry.seed) + " · " + m(O.value.entry.width) + "×" + m(O.value.entry.height) + " · " + m($(O.value.entry.createdAt)), 1)
				]),
				O.value.entry.history.length ? (a(), c(d, { key: 1 }, [n[9] ||= u("h4", null, "历史版本", -1), u("div", ve, [(a(!0), c(d, null, r(O.value.entry.history, (e) => (a(), c("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [f(b)(e.imageId) ? (a(), c("img", {
					key: 0,
					src: f(b)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, be)) : (a(), c("div", xe, "图片不在本地")), u("figcaption", null, [u("small", null, m($(e.createdAt)), 1), u("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => J(O.value, e)
				}, "使用此图", 8, G)])], 8, ye))), 128))])], 64)) : o("", !0)
			])) : (a(), c("main", B, [y.value ? o("", !0) : (a(), c("div", V, "本聊天还没有 CG。")), (a(!0), c(d, null, r(_.value, (e) => (a(), c("section", {
				key: e.floor,
				class: "stgal-gallery-group"
			}, [u("h4", null, "第 " + m(e.floor + 1) + " 楼", 1), u("div", H, [(a(!0), c(d, null, r(e.items, (e) => (a(), c("figure", {
				key: T(e),
				class: te(["stgal-gallery-card", { "stgal-gallery-card-selected": x.value.has(T(e)) }]),
				"data-stgal-gallery-item": T(e)
			}, [f(b)(e.entry.imageId) ? (a(), c("img", {
				key: 0,
				src: f(b)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => S.value = T(e)
			}, null, 8, W)) : (a(), c("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => S.value = T(e)
			}, "图片不在本地", 8, ue)), u("figcaption", null, [u("label", null, [u("input", {
				type: "checkbox",
				checked: x.value.has(T(e)),
				onChange: (t) => j(e)
			}, null, 40, de), s(" 回复 " + m(e.swipeId + 1) + " · 插图 " + m(e.slot), 1)]), e.entry.history.length ? (a(), c("small", fe, m(e.entry.history.length + 1) + " 个版本", 1)) : o("", !0)])], 10, U))), 128))])]))), 128))]))
		])], 32));
	}
}), q = "stgal-gallery-root", J = null, Y = null;
function X() {
	return n("gallery");
}
function Z(t) {
	if (document.getElementById(q)) return;
	let n = document.createElement("div");
	n.id = q, document.body.appendChild(n), J = e(K, {
		host: t,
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
