import { d as e, o as t, t as n } from "./fullscreen.js";
import { n as r } from "./registry.js";
import { E as i, O as a, a as o, c as s, d as c, l, m as u, o as d, r as f, w as ee } from "./runtime-core.esm-bundler.js";
import { E as p, h as m, nt as te, ot as h, y as ne } from "./reactivity.esm-bundler.js";
import { a as g, i as _, o as v, r as y, s as b } from "./chat-state.js";
import { n as x } from "./service.js";
import { n as S } from "./chat.js";
import { o as C, t as w, u as T } from "./store.js";
import { x as E } from "./framing.js";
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
	for (let t of new Set(e)) await w(t);
}
async function re(e, t, n) {
	await b(e, j(e), (e) => {
		if (!v(e, t.key, t.slot, n)) throw Error("这个版本已不存在");
	});
}
async function ie(e, t) {
	let n = [];
	return await b(e, j(e), (e) => {
		n = t.flatMap((t) => g(e, t.key, t.slot));
	}), await M(n), t.length;
}
async function ae(e) {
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
	let r = await S(e), i = await T(n), a = y(e), o = k(a, r.length, i, _(a), t), s = [];
	return o.stale.length && await b(e, n, (e) => {
		s = o.stale.flatMap((t) => g(e, t.key, t.slot));
	}), await M([...s, ...o.orphans]), (/* @__PURE__ */ new Set([...s, ...o.orphans])).size;
}
async function oe(e) {
	let t = j(e);
	if (!t) return 0;
	let n = await T(t), r = [];
	await b(e, t, (e) => {
		r = [..._(e)], e.cg = {};
	});
	let i = /* @__PURE__ */ new Set([...r, ...n.map((e) => e.id)]);
	return await M(i), i.size;
}
function se(e, t) {
	let n = URL.createObjectURL(e), r = document.createElement("a");
	r.href = n, r.download = t, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e4);
}
// src/modules/gallery/GalleryOverlay.vue?vue&type=script&setup=true&lang.ts
var ce = { class: "stgal-gallery" }, P = { class: "stgal-gallery-bar" }, F = {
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
		let r = t, u = n, g = ne(y(r.host)), _ = o(() => O(g.value)), v = o(() => _.value.reduce((e, t) => e + t.items.length, 0)), b = m(/* @__PURE__ */ new Set()), S = m(null), C = m(!1), w = m(""), T = (e) => `${e.key}#${e.slot}`, E = o(() => _.value.flatMap((e) => e.items)), D = o(() => E.value.find((e) => T(e) === S.value) ?? null), k = o(() => E.value.filter((e) => b.value.has(T(e))));
		function A() {
			g.value = y(r.host);
			let e = new Set(E.value.map(T));
			b.value = new Set([...b.value].filter((t) => e.has(t))), S.value && !e.has(S.value) && (S.value = null);
		}
		function j(e) {
			let t = new Set(b.value);
			t.has(T(e)) ? t.delete(T(e)) : t.add(T(e)), b.value = t;
		}
		function M() {
			b.value = b.value.size === v.value ? /* @__PURE__ */ new Set() : new Set(E.value.map(T));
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
		let J = (e, t) => q(async () => (await re(r.host, e, t.imageId), "已切换显示的版本")), Y = (e) => {
			e.length && confirm(`删除 ${e.length} 个插图位（含历史版本）？此操作不可撤销。`) && q(async () => `已删除 ${await ie(r.host, e)} 个插图位`);
		}, X = () => q(async () => {
			let { blob: e, files: t } = await ae(k.value);
			return se(e, `st-gal-cg-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.zip`), `已导出 ${t} 张图片`;
		}), Z = () => q(async () => `已清理 ${await N(r.host)} 张过期图片`), Q = () => {
			confirm("清空本聊天的全部 CG（含历史版本与本地图片）？此操作不可撤销。") && q(async () => `已清空 ${await oe(r.host)} 张图片`);
		}, $ = (e) => e ? new Date(e).toLocaleString() : "";
		return ee(() => {
			N(r.host).then((e) => {
				e && (w.value = `已自动清理 ${e} 张过期图片`), A();
			}).catch(() => {});
		}), (t, n) => (i(), l("div", {
			class: "stgal-gallery-overlay",
			role: "dialog",
			"aria-label": "CG 图库",
			"data-stgal-gallery": "",
			onKeydown: n[4] ||= e((e) => u("close"), ["esc"])
		}, [d("div", ce, [
			d("header", P, [
				n[5] ||= d("b", null, "CG 图库", -1),
				d("span", F, h(v.value) + " 个插图位", 1),
				n[6] ||= d("span", { class: "stgal-gallery-spacer" }, null, -1),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: !v.value,
					"data-stgal-gallery-act": "select-all",
					onClick: M
				}, h(b.value.size === v.value && v.value ? "取消全选" : "全选"), 9, I),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value || !b.value.size,
					"data-stgal-gallery-act": "export",
					onClick: X
				}, "导出所选 ZIP", 8, L),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value || !b.value.size,
					"data-stgal-gallery-act": "remove",
					onClick: n[0] ||= (e) => Y(k.value)
				}, "删除所选", 8, R),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value,
					title: `清理已删楼层上、且超过 ${p(7)} 天的 CG，以及没被使用的旧图`,
					"data-stgal-gallery-act": "cleanup",
					onClick: Z
				}, "清理过期", 8, z),
				d("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value,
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
			w.value ? (i(), l("div", V, h(w.value), 1)) : s("", !0),
			D.value ? (i(), l("main", pe, [
				d("div", me, [
					d("button", {
						type: "button",
						class: "menu_button",
						onClick: n[2] ||= (e) => S.value = null
					}, "← 返回"),
					d("span", null, "第 " + h(D.value.floor + 1) + " 楼 · 回复 " + h(D.value.swipeId + 1) + " · 插图 " + h(D.value.slot), 1),
					d("button", {
						type: "button",
						class: "menu_button",
						disabled: C.value,
						onClick: n[3] ||= (e) => Y([D.value])
					}, "删除此插图位", 8, he)
				]),
				p(x)(D.value.entry.imageId) ? (i(), l("img", {
					key: 0,
					class: "stgal-gallery-large",
					src: p(x)(D.value.entry.imageId),
					alt: ""
				}, null, 8, ge)) : s("", !0),
				d("p", _e, [
					n[7] ||= d("b", null, "提示词", -1),
					c(" " + h(D.value.entry.prompt), 1),
					n[8] ||= d("br", null, null, -1),
					d("small", null, "种子 " + h(D.value.entry.seed) + " · " + h(D.value.entry.width) + "×" + h(D.value.entry.height) + " · " + h($(D.value.entry.createdAt)), 1)
				]),
				D.value.entry.history.length ? (i(), l(f, { key: 1 }, [n[9] ||= d("h4", null, "历史版本", -1), d("div", ve, [(i(!0), l(f, null, a(D.value.entry.history, (e) => (i(), l("figure", {
					key: e.imageId,
					class: "stgal-gallery-card",
					"data-stgal-gallery-version": e.imageId
				}, [p(x)(e.imageId) ? (i(), l("img", {
					key: 0,
					src: p(x)(e.imageId),
					alt: "",
					loading: "lazy"
				}, null, 8, be)) : (i(), l("div", K, "图片不在本地")), d("figcaption", null, [d("small", null, h($(e.createdAt)), 1), d("button", {
					type: "button",
					class: "menu_button",
					disabled: C.value,
					"data-stgal-gallery-act": "use",
					onClick: (t) => J(D.value, e)
				}, "使用此图", 8, xe)])], 8, ye))), 128))])], 64)) : s("", !0)
			])) : (i(), l("main", H, [v.value ? s("", !0) : (i(), l("div", U, "本聊天还没有 CG。")), (i(!0), l(f, null, a(_.value, (e) => (i(), l("section", {
				key: e.floor,
				class: "stgal-gallery-group"
			}, [d("h4", null, "第 " + h(e.floor + 1) + " 楼", 1), d("div", W, [(i(!0), l(f, null, a(e.items, (e) => (i(), l("figure", {
				key: T(e),
				class: te(["stgal-gallery-card", { "stgal-gallery-card-selected": b.value.has(T(e)) }]),
				"data-stgal-gallery-item": T(e)
			}, [p(x)(e.entry.imageId) ? (i(), l("img", {
				key: 0,
				src: p(x)(e.entry.imageId),
				alt: "",
				loading: "lazy",
				onClick: (t) => S.value = T(e)
			}, null, 8, le)) : (i(), l("div", {
				key: 1,
				class: "stgal-gallery-missing",
				onClick: (t) => S.value = T(e)
			}, "图片不在本地", 8, ue)), d("figcaption", null, [d("label", null, [d("input", {
				type: "checkbox",
				checked: b.value.has(T(e)),
				onChange: (t) => j(e)
			}, null, 40, de), c(" 回复 " + h(e.swipeId + 1) + " · 插图 " + h(e.slot), 1)]), e.entry.history.length ? (i(), l("small", fe, h(e.entry.history.length + 1) + " 个版本", 1)) : s("", !0)])], 10, G))), 128))])]))), 128))]))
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
