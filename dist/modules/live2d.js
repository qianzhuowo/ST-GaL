import { n as e } from "./registry.js";
import { cn as t, dn as n, fn as r, ln as i, r as a, sn as o, un as s } from "./settings.js";
import { l as c } from "./framing.js";
import { _ as l, c as u, d, n as f } from "./store.js";
import { t as p } from "./live2d-hook.js";
// node_modules/fflate/esm/browser.js
var m = Uint8Array, h = Uint16Array, g = Int32Array, _ = new m([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), ee = new m([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), te = new m([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), v = function(e, t) {
	for (var n = new h(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new g(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, y = v(_, 2), ne = y.b, b = y.r;
ne[28] = 258, b[258] = 28;
var x = v(ee, 0), re = x.b;
x.r;
for (var S = new h(32768), C = 0; C < 32768; ++C) {
	var w = (C & 43690) >> 1 | (C & 21845) << 1;
	w = (w & 52428) >> 2 | (w & 13107) << 2, w = (w & 61680) >> 4 | (w & 3855) << 4, S[C] = ((w & 65280) >> 8 | (w & 255) << 8) >> 1;
}
for (var T = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new h(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new h(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new h(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[S[d] >> c] = l;
	} else for (s = new h(r), i = 0; i < r; ++i) e[i] && (s[i] = S[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), E = new m(288), C = 0; C < 144; ++C) E[C] = 8;
for (var C = 144; C < 256; ++C) E[C] = 9;
for (var C = 256; C < 280; ++C) E[C] = 7;
for (var C = 280; C < 288; ++C) E[C] = 8;
for (var D = new m(32), C = 0; C < 32; ++C) D[C] = 5;
var ie = /*#__PURE__*/ T(E, 9, 1), ae = /*#__PURE__*/ T(D, 5, 1), O = function(e) {
	for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
	return t;
}, k = function(e, t, n) {
	var r = t / 8 | 0;
	return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, A = function(e, t) {
	var n = t / 8 | 0;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, oe = function(e) {
	return (e + 7) / 8 | 0;
}, se = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new m(e.subarray(t, n));
}, j = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"extra field too long",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data"
], M = function(e, t, n) {
	var r = Error(t || j[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, M), !n) throw r;
	return r;
}, N = function(e, t, n, r) {
	var i = e.length, a = r ? r.length : 0;
	if (!i || t.f && !t.l) return n || new m(0);
	var o = !n, s = o || t.i != 2, c = t.i;
	o && (n = new m(i * 3));
	var l = function(e) {
		var t = n.length;
		if (e > t) {
			var r = new m(Math.max(t * 2, e));
			r.set(n), n = r;
		}
	}, u = t.f || 0, d = t.p || 0, f = t.b || 0, p = t.l, h = t.d, g = t.m, v = t.n, y = i * 8;
	do {
		if (!p) {
			u = k(e, d, 1);
			var b = k(e, d + 1, 3);
			if (d += 3, !b) {
				var x = oe(d) + 4, S = e[x - 4] | e[x - 3] << 8, C = x + S;
				if (C > i) {
					c && M(0);
					break;
				}
				s && l(f + S), n.set(e.subarray(x, C), f), t.b = f += S, t.p = d = C * 8, t.f = u;
				continue;
			}
			if (b == 1) p = ie, h = ae, g = 9, v = 5;
			else if (b == 2) {
				var w = k(e, d, 31) + 257, E = k(e, d + 10, 15) + 4, D = w + k(e, d + 5, 31) + 1;
				d += 14;
				for (var j = new m(D), N = new m(19), P = 0; P < E; ++P) N[te[P]] = k(e, d + P * 3, 7);
				d += E * 3;
				for (var F = O(N), I = (1 << F) - 1, L = T(N, F, 1), P = 0; P < D;) {
					var R = L[k(e, d, I)];
					d += R & 15;
					var x = R >> 4;
					if (x < 16) j[P++] = x;
					else {
						var z = 0, B = 0;
						for (x == 16 ? (B = 3 + k(e, d, 3), d += 2, z = j[P - 1]) : x == 17 ? (B = 3 + k(e, d, 7), d += 3) : x == 18 && (B = 11 + k(e, d, 127), d += 7); B--;) j[P++] = z;
					}
				}
				var V = j.subarray(0, w), H = j.subarray(w);
				g = O(V), v = O(H), p = T(V, g, 1), h = T(H, v, 1);
			} else M(1);
			if (d > y) {
				c && M(0);
				break;
			}
		}
		s && l(f + 131072);
		for (var ce = (1 << g) - 1, le = (1 << v) - 1, U = d;; U = d) {
			var z = p[A(e, d) & ce], W = z >> 4;
			if (d += z & 15, d > y) {
				c && M(0);
				break;
			}
			if (z || M(2), W < 256) n[f++] = W;
			else if (W == 256) {
				U = d, p = null;
				break;
			} else {
				var G = W - 254;
				if (W > 264) {
					var P = W - 257, K = _[P];
					G = k(e, d, (1 << K) - 1) + ne[P], d += K;
				}
				var q = h[A(e, d) & le], J = q >> 4;
				q || M(3), d += q & 15;
				var H = re[J];
				if (J > 3) {
					var K = ee[J];
					H += A(e, d) & (1 << K) - 1, d += K;
				}
				if (d > y) {
					c && M(0);
					break;
				}
				s && l(f + 131072);
				var Y = f + G;
				if (f < H) {
					var X = a - H, Z = Math.min(H, Y);
					for (X + f < 0 && M(3); f < Z; ++f) n[f] = r[X + f];
				}
				for (; f < Y; ++f) n[f] = n[f - H];
			}
		}
		t.l = p, t.p = U, t.b = f, t.f = u, p && (u = 1, t.m = g, t.d = h, t.n = v);
	} while (!u);
	return f != n.length && o ? se(n, 0, f) : n.subarray(0, f);
}, P = /*#__PURE__*/ new m(0), F = function(e, t) {
	return e[t] | e[t + 1] << 8;
}, I = function(e, t) {
	return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, L = function(e, t) {
	return I(e, t) + I(e, t + 4) * 4294967296;
};
function R(e, t) {
	return N(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var z = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	z.decode(P, { stream: !0 });
} catch {}
var B = function(e) {
	for (var t = "", n = 0;;) {
		var r = e[n++], i = (r > 127) + (r > 223) + (r > 239);
		if (n + i > e.length) return {
			s: t,
			r: se(e, n - 1)
		};
		i ? i == 3 ? (r = ((r & 15) << 18 | (e[n++] & 63) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) - 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023)) : i & 1 ? t += String.fromCharCode((r & 31) << 6 | e[n++] & 63) : t += String.fromCharCode((r & 15) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) : t += String.fromCharCode(r);
	}
};
function V(e, t) {
	if (t) {
		for (var n = "", r = 0; r < e.length; r += 16384) n += String.fromCharCode.apply(null, e.subarray(r, r + 16384));
		return n;
	}
	if (z) return z.decode(e);
	var i = B(e), a = i.s, n = i.r;
	return n.length && M(8), a;
}
var H = function(e, t) {
	return t + 30 + F(e, t + 26) + F(e, t + 28);
}, ce = function(e, t, n) {
	var r = F(e, t + 28), i = V(e.subarray(t + 46, t + 46 + r), !(F(e, t + 8) & 2048)), a = t + 46 + r, o = I(e, t + 20), s = n && o == 0xffffffff ? le(e, a) : [
		o,
		I(e, t + 24),
		I(e, t + 42)
	], c = s[0], l = s[1], u = s[2];
	return [
		F(e, t + 10),
		c,
		l,
		i,
		a + F(e, t + 30) + F(e, t + 32),
		u
	];
}, le = function(e, t) {
	for (; F(e, t) != 1; t += 4 + F(e, t + 2));
	return [
		L(e, t + 12),
		L(e, t + 4),
		L(e, t + 20)
	];
};
function U(e, t) {
	for (var n = {}, r = e.length - 22; I(e, r) != 0x6054b50; --r) (!r || e.length - r > 65558) && M(13);
	var i = F(e, r + 8);
	if (!i) return {};
	var a = I(e, r + 16), o = a == 0xffffffff || i == 65535;
	if (o) {
		var s = I(e, r - 12);
		o = I(e, s) == 0x6064b50, o && (i = I(e, s + 32), a = I(e, s + 48));
	}
	for (var c = t && t.filter, l = 0; l < i; ++l) {
		var u = ce(e, a, o), d = u[0], f = u[1], p = u[2], h = u[3], g = u[4], _ = H(e, u[5]);
		a = g, (!c || c({
			name: h,
			size: f,
			originalSize: p,
			compression: d
		})) && (d ? d == 8 ? n[h] = R(e.subarray(_, _ + f), { out: new m(p) }) : M(14, "unknown compression type " + d) : n[h] = se(e, _, _ + f));
	}
	return n;
}
// src/modules/live2d/index.ts
var W = null, G = /* @__PURE__ */ new Map(), K = /* @__PURE__ */ new Map(), q = [], J = "", Y = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]), X = () => e("live2d");
async function Z(e, n) {
	let r;
	try {
		r = Object.entries(U(n)).map(([e, t]) => ({
			name: e,
			bytes: t
		}));
	} catch (e) {
		throw Error(`不是可读的 zip：${e?.message ?? e}`);
	}
	let i = t(r), a = `l2d-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
	return await l({
		id: a,
		name: e.replace(/\.zip$/i, "").slice(0, 60) || i.entry,
		entry: i.entry,
		files: i.files,
		bytes: i.bytes,
		importedAt: Date.now()
	}), a;
}
async function Q(e) {
	q = await d(), $(e);
}
function $(e) {
	let t = X();
	if (!t || !W) return;
	let n = W.settings.live2d, r = q.map((e) => `<option value="${Y(e.id)}">${Y(e.name)}</option>`).join(""), i = Object.entries(n.bindings).map(([e, t]) => `
        <tr data-stgal-live2d-binding="${Y(e)}">
            <td>${Y(e)}</td>
            <td><small>${Y(q.find((e) => e.id === t.modelId)?.name ?? "（模型已删除）")}</small></td>
            <td><small>${Object.keys(t.moods).length} 条表情${K.has(e) ? ` · <span title="${Y(K.get(e))}">上次加载失败</span>` : ""}</small></td>
            <td><button type="button" class="menu_button" data-stgal-live2d-edit="${Y(e)}">编辑</button>
                <button type="button" class="menu_button" data-stgal-live2d-unbind="${Y(e)}">解绑</button></td>
        </tr>`).join("");
	t.innerHTML = `
        <div class="stgal-live2d-panel">
            <div class="stgal-settings-actions">
                <button type="button" class="menu_button" data-stgal-live2d="import">导入模型 zip</button>
                <input type="file" accept=".zip,application/zip" data-stgal-live2d="file" hidden>
                <small data-stgal-live2d-status>${Y(J)}</small>
            </div>
            <table class="stgal-items-table"><tbody>${q.map((e) => `
                <tr data-stgal-live2d-model="${Y(e.id)}">
                    <td>${Y(e.name)}</td><td><small>${(e.bytes / 1024 / 1024).toFixed(1)}MB</small></td>
                    <td><button type="button" class="menu_button" data-stgal-live2d-delete="${Y(e.id)}">删除</button></td>
                </tr>`).join("") || "<tr><td><small>还没有导入模型。只支持 Cubism 3 及以上（model3.json + moc3）。</small></td></tr>"}</tbody></table>
            <b>角色绑定</b>
            <table class="stgal-items-table"><tbody>${i}</tbody></table>
            <div class="stgal-live2d-form">
                <label>角色名 <input type="text" class="text_pole" data-stgal-live2d-form="name"></label>
                <label>模型 <select class="text_pole" data-stgal-live2d-form="model">${r}</select></label>
                <label>表情映射（一行一条：表情=expression:名 或 表情=motion:组:序号；可写情绪组名、* 或 默认）
                    <textarea class="text_pole" rows="4" data-stgal-live2d-form="moods" placeholder="开心=expression:smile&#10;生气=motion:Angry:0&#10;默认=motion:Idle:0"></textarea></label>
                <div class="stgal-settings-actions">
                    <label>大小% <input type="number" class="text_pole" min="20" max="300" value="100" data-stgal-live2d-form="scale"></label>
                    <label>水平 <input type="number" class="text_pole" min="0" max="100" value="50" data-stgal-live2d-form="posX"></label>
                    <label>垂直 <input type="number" class="text_pole" min="0" max="100" value="100" data-stgal-live2d-form="posY"></label>
                    <button type="button" class="menu_button" data-stgal-live2d="bind" ${q.length ? "" : "disabled"}>保存绑定</button>
                </div>
            </div>
            <details>
                <summary>运行库地址（Cubism Core 不允许再分发，只能从官方或你自己放的地址加载）</summary>
                ${[
		"pixi",
		"core",
		"display"
	].map((e) => `
                    <label>${e} <input type="text" class="text_pole" data-stgal-live2d-runtime="${e}" value="${Y(n.runtime[e])}" placeholder="${Y(o[e])}"></label>`).join("")}
            </details>
        </div>`, ue(t, e);
}
function ue(e, t) {
	let r = W.settings, o = () => {
		r.live2d = s(r.live2d), a(t), $(t);
	}, c = e.querySelector("[data-stgal-live2d=\"file\"]");
	e.querySelector("[data-stgal-live2d=\"import\"]")?.addEventListener("click", () => c.click()), c.addEventListener("change", async () => {
		let e = c.files?.[0];
		if (e) {
			J = "正在导入…", $(t);
			try {
				await Z(e.name, new Uint8Array(await e.arrayBuffer())), J = `已导入 ${e.name}`;
			} catch (e) {
				J = `导入失败：${e?.message ?? e}`;
			}
			await Q(t);
		}
	}), e.querySelectorAll("[data-stgal-live2d-delete]").forEach((e) => e.addEventListener("click", async () => {
		let n = e.dataset.stgalLive2dDelete;
		await f(n), G.delete(n);
		for (let [e, t] of Object.entries(r.live2d.bindings)) t.modelId === n && delete r.live2d.bindings[e];
		a(t), await Q(t);
	}));
	let l = (t) => e.querySelector(`[data-stgal-live2d-form="${t}"]`);
	e.querySelectorAll("[data-stgal-live2d-edit]").forEach((e) => e.addEventListener("click", () => {
		let t = e.dataset.stgalLive2dEdit, n = r.live2d.bindings[t];
		n && (l("name").value = t, l("model").value = n.modelId, l("moods").value = i(n.moods), l("scale").value = String(n.scale), l("posX").value = String(n.posX), l("posY").value = String(n.posY));
	})), e.querySelectorAll("[data-stgal-live2d-unbind]").forEach((e) => e.addEventListener("click", () => {
		delete r.live2d.bindings[e.dataset.stgalLive2dUnbind], o();
	})), e.querySelector("[data-stgal-live2d=\"bind\"]")?.addEventListener("click", () => {
		let e = l("name").value.trim(), t = l("model").value;
		e && t && (r.live2d.bindings[e] = {
			modelId: t,
			moods: n(l("moods").value),
			scale: Number(l("scale").value),
			posX: Number(l("posX").value),
			posY: Number(l("posY").value)
		}, K.delete(e), o());
	}), e.querySelectorAll("[data-stgal-live2d-runtime]").forEach((e) => e.addEventListener("change", () => {
		r.live2d.runtime[e.dataset.stgalLive2dRuntime] = e.value.trim(), o();
	}));
}
var de = {
	id: "live2d",
	renderPanel() {
		W && $(W.host);
	},
	async activate(e) {
		W = e;
		let t = e.host;
		p.value = {
			binding: (e) => W?.settings.live2d.bindings[e] ?? null,
			action: (e, t) => {
				let n = W?.settings.live2d.bindings[e];
				return n ? r(n, t, c) : {};
			},
			load(e) {
				let t = G.get(e);
				return t || (t = u(e).then((e) => {
					if (!e) throw Error("模型已被删除");
					return e;
				}), t.catch(() => G.delete(e)), G.set(e, t)), t;
			},
			runtime: () => ({ ...W?.settings.live2d.runtime ?? o }),
			markFailed(e, n) {
				K.set(e, n), $(t);
			},
			failed: (e) => K.get(e) ?? null
		}, await Q(t);
	},
	deactivate() {
		p.value = null, G.clear(), K.clear();
		let e = X();
		e && (e.innerHTML = ""), W = null, q = [], J = "";
	}
};
export { de as default, Z as importLive2dZip };
