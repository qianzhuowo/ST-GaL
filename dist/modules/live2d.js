import { c as e, d as t, f as n, l as r, r as i, s as a, u as o, z as s } from "./settings.js";
import { m as c, n as l, s as u, u as d } from "./store.js";
import { t as f } from "./live2d-hook.js";
// node_modules/fflate/esm/browser.js
var p = Uint8Array, m = Uint16Array, h = Int32Array, g = new p([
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
]), _ = new p([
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
]), ee = new p([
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
	for (var n = new m(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new h(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, y = v(g, 2), te = y.b, b = y.r;
te[28] = 258, b[258] = 28;
var x = v(_, 0), ne = x.b;
x.r;
for (var S = new m(32768), C = 0; C < 32768; ++C) {
	var w = (C & 43690) >> 1 | (C & 21845) << 1;
	w = (w & 52428) >> 2 | (w & 13107) << 2, w = (w & 61680) >> 4 | (w & 3855) << 4, S[C] = ((w & 65280) >> 8 | (w & 255) << 8) >> 1;
}
for (var T = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new m(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new m(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new m(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[S[d] >> c] = l;
	} else for (s = new m(r), i = 0; i < r; ++i) e[i] && (s[i] = S[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), E = new p(288), C = 0; C < 144; ++C) E[C] = 8;
for (var C = 144; C < 256; ++C) E[C] = 9;
for (var C = 256; C < 280; ++C) E[C] = 7;
for (var C = 280; C < 288; ++C) E[C] = 8;
for (var D = new p(32), C = 0; C < 32; ++C) D[C] = 5;
var re = /*#__PURE__*/ T(E, 9, 1), ie = /*#__PURE__*/ T(D, 5, 1), O = function(e) {
	for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
	return t;
}, k = function(e, t, n) {
	var r = t / 8 | 0;
	return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, A = function(e, t) {
	var n = t / 8 | 0;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, ae = function(e) {
	return (e + 7) / 8 | 0;
}, j = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new p(e.subarray(t, n));
}, M = [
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
], N = function(e, t, n) {
	var r = Error(t || M[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, N), !n) throw r;
	return r;
}, P = function(e, t, n, r) {
	var i = e.length, a = r ? r.length : 0;
	if (!i || t.f && !t.l) return n || new p(0);
	var o = !n, s = o || t.i != 2, c = t.i;
	o && (n = new p(i * 3));
	var l = function(e) {
		var t = n.length;
		if (e > t) {
			var r = new p(Math.max(t * 2, e));
			r.set(n), n = r;
		}
	}, u = t.f || 0, d = t.p || 0, f = t.b || 0, m = t.l, h = t.d, v = t.m, y = t.n, b = i * 8;
	do {
		if (!m) {
			u = k(e, d, 1);
			var x = k(e, d + 1, 3);
			if (d += 3, !x) {
				var S = ae(d) + 4, C = e[S - 4] | e[S - 3] << 8, w = S + C;
				if (w > i) {
					c && N(0);
					break;
				}
				s && l(f + C), n.set(e.subarray(S, w), f), t.b = f += C, t.p = d = w * 8, t.f = u;
				continue;
			}
			if (x == 1) m = re, h = ie, v = 9, y = 5;
			else if (x == 2) {
				var E = k(e, d, 31) + 257, D = k(e, d + 10, 15) + 4, M = E + k(e, d + 5, 31) + 1;
				d += 14;
				for (var P = new p(M), F = new p(19), I = 0; I < D; ++I) F[ee[I]] = k(e, d + I * 3, 7);
				d += D * 3;
				for (var L = O(F), R = (1 << L) - 1, oe = T(F, L, 1), I = 0; I < M;) {
					var z = oe[k(e, d, R)];
					d += z & 15;
					var S = z >> 4;
					if (S < 16) P[I++] = S;
					else {
						var B = 0, V = 0;
						for (S == 16 ? (V = 3 + k(e, d, 3), d += 2, B = P[I - 1]) : S == 17 ? (V = 3 + k(e, d, 7), d += 3) : S == 18 && (V = 11 + k(e, d, 127), d += 7); V--;) P[I++] = B;
					}
				}
				var H = P.subarray(0, E), U = P.subarray(E);
				v = O(H), y = O(U), m = T(H, v, 1), h = T(U, y, 1);
			} else N(1);
			if (d > b) {
				c && N(0);
				break;
			}
		}
		s && l(f + 131072);
		for (var se = (1 << v) - 1, ce = (1 << y) - 1, W = d;; W = d) {
			var B = m[A(e, d) & se], G = B >> 4;
			if (d += B & 15, d > b) {
				c && N(0);
				break;
			}
			if (B || N(2), G < 256) n[f++] = G;
			else if (G == 256) {
				W = d, m = null;
				break;
			} else {
				var K = G - 254;
				if (G > 264) {
					var I = G - 257, q = g[I];
					K = k(e, d, (1 << q) - 1) + te[I], d += q;
				}
				var J = h[A(e, d) & ce], Y = J >> 4;
				J || N(3), d += J & 15;
				var U = ne[Y];
				if (Y > 3) {
					var q = _[Y];
					U += A(e, d) & (1 << q) - 1, d += q;
				}
				if (d > b) {
					c && N(0);
					break;
				}
				s && l(f + 131072);
				var X = f + K;
				if (f < U) {
					var Z = a - U, Q = Math.min(U, X);
					for (Z + f < 0 && N(3); f < Q; ++f) n[f] = r[Z + f];
				}
				for (; f < X; ++f) n[f] = n[f - U];
			}
		}
		t.l = m, t.p = W, t.b = f, t.f = u, m && (u = 1, t.m = v, t.d = h, t.n = y);
	} while (!u);
	return f != n.length && o ? j(n, 0, f) : n.subarray(0, f);
}, F = /*#__PURE__*/ new p(0), I = function(e, t) {
	return e[t] | e[t + 1] << 8;
}, L = function(e, t) {
	return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, R = function(e, t) {
	return L(e, t) + L(e, t + 4) * 4294967296;
};
function oe(e, t) {
	return P(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var z = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	z.decode(F, { stream: !0 });
} catch {}
var B = function(e) {
	for (var t = "", n = 0;;) {
		var r = e[n++], i = (r > 127) + (r > 223) + (r > 239);
		if (n + i > e.length) return {
			s: t,
			r: j(e, n - 1)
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
	return n.length && N(8), a;
}
var H = function(e, t) {
	return t + 30 + I(e, t + 26) + I(e, t + 28);
}, U = function(e, t, n) {
	var r = I(e, t + 28), i = V(e.subarray(t + 46, t + 46 + r), !(I(e, t + 8) & 2048)), a = t + 46 + r, o = L(e, t + 20), s = n && o == 0xffffffff ? se(e, a) : [
		o,
		L(e, t + 24),
		L(e, t + 42)
	], c = s[0], l = s[1], u = s[2];
	return [
		I(e, t + 10),
		c,
		l,
		i,
		a + I(e, t + 30) + I(e, t + 32),
		u
	];
}, se = function(e, t) {
	for (; I(e, t) != 1; t += 4 + I(e, t + 2));
	return [
		R(e, t + 12),
		R(e, t + 4),
		R(e, t + 20)
	];
};
function ce(e, t) {
	for (var n = {}, r = e.length - 22; L(e, r) != 0x6054b50; --r) (!r || e.length - r > 65558) && N(13);
	var i = I(e, r + 8);
	if (!i) return {};
	var a = L(e, r + 16), o = a == 0xffffffff || i == 65535;
	if (o) {
		var s = L(e, r - 12);
		o = L(e, s) == 0x6064b50, o && (i = L(e, s + 32), a = L(e, s + 48));
	}
	for (var c = t && t.filter, l = 0; l < i; ++l) {
		var u = U(e, a, o), d = u[0], f = u[1], m = u[2], h = u[3], g = u[4], _ = H(e, u[5]);
		a = g, (!c || c({
			name: h,
			size: f,
			originalSize: m,
			compression: d
		})) && (d ? d == 8 ? n[h] = oe(e.subarray(_, _ + f), { out: new p(m) }) : N(14, "unknown compression type " + d) : n[h] = j(e, _, _ + f));
	}
	return n;
}
// src/modules/live2d/index.ts
var W = null, G = /* @__PURE__ */ new Map(), K = /* @__PURE__ */ new Map(), q = [], J = "", Y = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]), X = () => document.querySelector("#stgal-settings-panel [data-stgal=\"live2d-panel\"]");
async function Z(t, n) {
	let r;
	try {
		r = Object.entries(ce(n)).map(([e, t]) => ({
			name: e,
			bytes: t
		}));
	} catch (e) {
		throw Error(`不是可读的 zip：${e?.message ?? e}`);
	}
	let i = e(r), a = `l2d-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
	return await c({
		id: a,
		name: t.replace(/\.zip$/i, "").slice(0, 60) || i.entry,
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
                    <label>${e} <input type="text" class="text_pole" data-stgal-live2d-runtime="${e}" value="${Y(n.runtime[e])}" placeholder="${Y(a[e])}"></label>`).join("")}
            </details>
        </div>`, le(t, e);
}
function le(e, n) {
	let a = W.settings, s = () => {
		a.live2d = o(a.live2d), i(n), $(n);
	}, c = e.querySelector("[data-stgal-live2d=\"file\"]");
	e.querySelector("[data-stgal-live2d=\"import\"]")?.addEventListener("click", () => c.click()), c.addEventListener("change", async () => {
		let e = c.files?.[0];
		if (e) {
			J = "正在导入…", $(n);
			try {
				await Z(e.name, new Uint8Array(await e.arrayBuffer())), J = `已导入 ${e.name}`;
			} catch (e) {
				J = `导入失败：${e?.message ?? e}`;
			}
			await Q(n);
		}
	}), e.querySelectorAll("[data-stgal-live2d-delete]").forEach((e) => e.addEventListener("click", async () => {
		let t = e.dataset.stgalLive2dDelete;
		await l(t), G.delete(t);
		for (let [e, n] of Object.entries(a.live2d.bindings)) n.modelId === t && delete a.live2d.bindings[e];
		i(n), await Q(n);
	}));
	let u = (t) => e.querySelector(`[data-stgal-live2d-form="${t}"]`);
	e.querySelectorAll("[data-stgal-live2d-edit]").forEach((e) => e.addEventListener("click", () => {
		let t = e.dataset.stgalLive2dEdit, n = a.live2d.bindings[t];
		n && (u("name").value = t, u("model").value = n.modelId, u("moods").value = r(n.moods), u("scale").value = String(n.scale), u("posX").value = String(n.posX), u("posY").value = String(n.posY));
	})), e.querySelectorAll("[data-stgal-live2d-unbind]").forEach((e) => e.addEventListener("click", () => {
		delete a.live2d.bindings[e.dataset.stgalLive2dUnbind], s();
	})), e.querySelector("[data-stgal-live2d=\"bind\"]")?.addEventListener("click", () => {
		let e = u("name").value.trim(), n = u("model").value;
		e && n && (a.live2d.bindings[e] = {
			modelId: n,
			moods: t(u("moods").value),
			scale: Number(u("scale").value),
			posX: Number(u("posX").value),
			posY: Number(u("posY").value)
		}, K.delete(e), s());
	}), e.querySelectorAll("[data-stgal-live2d-runtime]").forEach((e) => e.addEventListener("change", () => {
		a.live2d.runtime[e.dataset.stgalLive2dRuntime] = e.value.trim(), s();
	}));
}
var ue = {
	id: "live2d",
	async activate(e) {
		W = e;
		let t = e.host;
		f.value = {
			binding: (e) => W?.settings.live2d.bindings[e] ?? null,
			action: (e, t) => {
				let r = W?.settings.live2d.bindings[e];
				return r ? n(r, t, s) : {};
			},
			load(e) {
				let t = G.get(e);
				return t || (t = u(e).then((e) => {
					if (!e) throw Error("模型已被删除");
					return e;
				}), t.catch(() => G.delete(e)), G.set(e, t)), t;
			},
			runtime: () => ({ ...W?.settings.live2d.runtime ?? a }),
			markFailed(e, n) {
				K.set(e, n), $(t);
			},
			failed: (e) => K.get(e) ?? null
		}, await Q(t);
	},
	deactivate() {
		f.value = null, G.clear(), K.clear();
		let e = X();
		e && (e.innerHTML = ""), W = null, q = [], J = "";
	}
};
export { ue as default, Z as importLive2dZip };
