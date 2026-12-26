import { $ as e, B as t, H as n, J as r, L as i, M as a, P as o, Q as s, R as c, U as l, V as u, W as d, X as f, Y as p, Z as m, at as h, j as g, m as _, q as v, y, z as b } from "./reactivity.esm-bundler.js";
import { A as x, C as ee, O as S, _ as te, b as ne, f as C, g as w, h as T, i as re, k as ie, n as ae, r as oe, t as se, u as ce, x as le } from "./runtime-core.esm-bundler.js";
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var E = void 0, ue = typeof window < "u" && window.trustedTypes;
if (ue) try {
	E = /* @__PURE__ */ ue.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var de = E ? (e) => E.createHTML(e) : (e) => e, fe = "http://www.w3.org/2000/svg", pe = "http://www.w3.org/1998/Math/MathML", D = typeof document < "u" ? document : null, me = D && /* @__PURE__ */ D.createElement("template"), he = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? D.createElementNS(fe, e) : t === "mathml" ? D.createElementNS(pe, e) : n ? D.createElement(e, { is: n }) : D.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => D.createTextNode(e),
	createComment: (e) => D.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => D.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			me.innerHTML = de(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = me.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, O = "transition", k = "animation", A = /* @__PURE__ */ Symbol("_vtc"), ge = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, _e = /* @__PURE__ */ o({}, ae, ge), ve = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = _e, e))((e, { slots: t }) => te(se, be(e), t)), j = (e, n = []) => {
	t(e) ? e.forEach((e) => e(...n)) : e && e(...n);
}, ye = (e) => e ? t(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function be(e) {
	let t = {};
	for (let n in e) n in ge || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: s = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = s, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = xe(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: ee, onBeforeAppear: S = v, onAppear: te = y, onAppearCancelled: ne = b } = t, C = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, P(e, t ? d : c), P(e, t ? u : s), n && n();
	}, w = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, P(e, f), P(e, m), P(e, p), t && t();
	}, T = (e) => (t, n) => {
		let i = e ? te : y, o = () => {
			t._enterResolve === o && C(t, e, n);
		};
		t._enterResolve = o, j(i, [t, o]), Se(() => {
			P(t, e ? l : a), t._enterResolve === o && (N(t, e ? d : c), ye(i) || we(t, r, g, o));
		});
	};
	return o(t, {
		onBeforeEnter(e) {
			j(v, [e]), N(e, a), N(e, s);
		},
		onBeforeAppear(e) {
			j(S, [e]), N(e, l), N(e, u);
		},
		onEnter: T(!1),
		onAppear: T(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && w(e, t);
			};
			e._leaveResolve = n, N(e, f), e._enterCancelled ? (N(e, p), F(e)) : (F(e), N(e, p)), Se(() => {
				e._leaveResolve === n && (P(e, f), N(e, m), ye(x) || we(e, r, _, n));
			}), j(x, [e, n]);
		},
		onEnterCancelled(e) {
			C(e, !1, void 0, !0), j(b, [e]);
		},
		onAppearCancelled(e) {
			C(e, !0, void 0, !0), j(ne, [e]);
		},
		onLeaveCancelled(e) {
			w(e), j(ee, [e]);
		}
	});
}
function xe(e) {
	if (e == null) return null;
	if (l(e)) return [M(e.enter), M(e.leave)];
	{
		let t = M(e);
		return [t, t];
	}
}
function M(e) {
	return h(e);
}
function N(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[A] || (e[A] = /* @__PURE__ */ new Set())).add(t);
}
function P(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[A];
	n && (n.delete(t), n.size || (e[A] = void 0));
}
function Se(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var Ce = 0;
function we(e, t, n, r) {
	let i = e._endId = ++Ce, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = Te(e, t);
	if (!o) return r();
	let l = o + "end", u = 0, d = () => {
		e.removeEventListener(l, f), a();
	}, f = (t) => {
		t.target === e && ++u >= c && d();
	};
	setTimeout(() => {
		u < c && d();
	}, s + 1), e.addEventListener(l, f);
}
function Te(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${O}Delay`), a = r(`${O}Duration`), o = Ee(i, a), s = r(`${k}Delay`), c = r(`${k}Duration`), l = Ee(s, c), u = null, d = 0, f = 0;
	t === O ? o > 0 && (u = O, d = o, f = a.length) : t === k ? l > 0 && (u = k, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? O : k : null, f = u ? u === O ? a.length : c.length : 0);
	let p = u === O && /\b(?:transform|all)(?:,|$)/.test(r(`${O}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function Ee(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => De(t) + De(e[n])));
}
function De(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function F(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Oe(e, t, n) {
	let r = e[A];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var I = /* @__PURE__ */ Symbol("_vod"), L = /* @__PURE__ */ Symbol("_vsh"), ke = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[I] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : R(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), R(e, !0), r.enter(e)) : r.leave(e, () => {
			R(e, !1);
		}) : R(e, t));
	},
	beforeUnmount(e, { value: t }) {
		R(e, t);
	}
};
function R(e, t) {
	e.style.display = t ? e[I] : "none", e[L] = !t;
}
var Ae = /* @__PURE__ */ Symbol(""), je = /(?:^|;)\s*display\s*:/;
function Me(e, t, n) {
	let r = e.style, i = p(n), a = !1;
	if (n && !i) {
		if (t) {
			if (p(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? B(r, t, "");
			}
			else for (let e in t) n[e] ?? B(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? B(r, i, "") : Fe(e, i, !p(t) && t ? t[i] : void 0, o) || B(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Ae];
			e && (n += ";" + e), r.cssText = n, a = je.test(n);
		}
	} else t && e.removeAttribute("style");
	I in e && (i && t === n || (e[I] = a ? r.display : ""), e[L] && (r.display = "none"));
}
var z = /\s*!important$/;
function B(e, n, r) {
	if (t(r)) r.forEach((t) => B(e, n, t));
	else if (r ??= "", n.startsWith("--")) z.test(r) ? e.setProperty(n, r.replace(z, ""), "important") : e.setProperty(n, r);
	else {
		let t = Pe(e, n);
		z.test(r) ? e.setProperty(i(t), r.replace(z, ""), "important") : e[t] = r;
	}
}
var Ne = [
	"Webkit",
	"Moz",
	"ms"
], V = {};
function Pe(e, t) {
	let n = V[t];
	if (n) return n;
	let r = g(t);
	if (r !== "filter" && r in e) return V[t] = r;
	r = a(r);
	for (let n = 0; n < Ne.length; n++) {
		let i = Ne[n] + r;
		if (i in e) return V[t] = i;
	}
	return t;
}
function Fe(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && p(r) && n === r;
}
var Ie = "http://www.w3.org/1999/xlink";
function Le(e, t, n, i, a, o = r(t)) {
	i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ie, t.slice(6, t.length)) : e.setAttributeNS(Ie, t, n) : n == null || o && !c(n) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : f(n) ? String(n) : n);
}
function Re(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? de(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = c(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function H(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ze(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Be = /* @__PURE__ */ Symbol("_vei");
function Ve(e, t, n, r, i = null) {
	let a = e[Be] || (e[Be] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = We(t);
		r ? H(e, n, a[t] = Je(r, i), s) : o && (ze(e, n, o, s), a[t] = void 0);
	}
}
var He = /(Once|Passive|Capture)$/, Ue = /^on:?(?:Once|Passive|Capture)$/;
function We(e) {
	let t, n;
	for (; (n = e.match(He)) && !Ue.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : i(e.slice(2)), t];
}
var Ge = 0, Ke = /* @__PURE__ */ Promise.resolve(), qe = () => Ge ||= (Ke.then(() => Ge = 0), Date.now());
function Je(e, n) {
	let r = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= r.attached) return;
		let i = r.value;
		if (t(i)) {
			let t = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				t.call(e), e._stopped = !0;
			};
			let r = i.slice(), a = [e];
			for (let t = 0; t < r.length && !e._stopped; t++) {
				let e = r[t];
				e && re(e, n, 5, a);
			}
		} else re(i, n, 5, [e]);
	};
	return r.value = e, r.attached = qe(), r;
}
var Ye = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Xe = (e, t, r, i, a, o) => {
	let s = a === "svg";
	t === "class" ? Oe(e, i, s) : t === "style" ? Me(e, r, i) : d(t) ? n(t) || Ve(e, t, r, i, o) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ze(e, t, i, s)) ? (Re(e, t, i), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Le(e, t, i, s, o, t !== "value")) : e._isVueCE && (Qe(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !p(i))) ? Re(e, g(t), i, o, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), Le(e, t, i, s));
};
function Ze(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ye(t) && u(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ye(t) && p(n) ? !1 : t in e;
}
function Qe(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = g(t);
	return Array.isArray(n) ? n.some((e) => g(e) === r) : Object.keys(n).some((e) => g(e) === r);
}
var $e = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap(), U = /* @__PURE__ */ Symbol("_moveCb"), tt = /* @__PURE__ */ Symbol("_enterCb"), W = /* @__PURE__ */ new WeakMap(), nt = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ o({}, _e, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = T(), r = x(), i, a, o, s, c = () => (s === void 0 && (s = i.length > 0 && ut(i[0].el, n.vnode.el, it(e))), s);
		return ee(() => {
			if (W.delete(n), !c()) {
				i = [], o = void 0;
				return;
			}
			let t = it(e);
			i.forEach(rt);
			let r = o && lt(o, n.vnode.el);
			o = void 0, i.forEach((e) => at(e, r));
			let a = i.filter(ot);
			F(n.vnode.el), a.forEach((e) => {
				let n = e.el, r = n.style;
				N(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[U] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[U] = null, P(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let l = y(e), u = be(l), d = l.tag || oe;
			if (i = [], s = void 0, a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[L] && (i.push(t), ie(t, S(t, u, r, n)), $e.set(t, G(t.el)));
			}
			a = t.default ? w(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && ie(t, S(t, u, r, n));
			}
			return i.length && (o = st(n), W.set(n, c)), C(d, null, a);
		};
	}
});
function rt(e) {
	let t = e.el;
	t[U] && t[U](), t[tt] && t[tt]();
}
function it(e) {
	return e.moveClass || `${e.name || "v"}-move`;
}
function at(e, t) {
	et.set(e, G(e.el, t));
}
function ot(e) {
	let t = $e.get(e), n = et.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), Number.isFinite(o) && o !== 0 || (o = 1), Number.isFinite(s) && s !== 0 || (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function G(e, t) {
	let n = e.getBoundingClientRect();
	return {
		left: n.left - (t ? t.left : 0),
		top: n.top - (t ? t.top : 0)
	};
}
function st(e) {
	let t;
	for (let n = e.parent; n; n = n.parent) {
		let r = W.get(n);
		if (r) {
			let i = ct(n.vnode.el, e.vnode.el);
			i && (t ||= []).push(o(G(i), {
				item: i,
				willMove: r
			}));
		}
	}
	return t;
}
function ct(e, t) {
	let n = e.nodeType === 1 ? e : e.parentNode;
	for (; t && t.parentNode !== n;) t = t.parentNode;
	if (t && t.nodeType === 1) return t;
}
function lt(e, t) {
	let n = e.find((e) => e.willMove() && e.item.contains(t));
	return n && G(n.item, n);
}
function ut(e, t, n) {
	let r = e.cloneNode(), i = e[A];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = Te(r);
	return a.removeChild(r), o;
}
var K = (e) => {
	let n = e.props["onUpdate:modelValue"] || !1;
	return t(n) ? (e) => b(n, e) : n;
};
function dt(e) {
	e.target.composing = !0;
}
function ft(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var q = /* @__PURE__ */ Symbol("_assign"), J = /* @__PURE__ */ Symbol("_initialValue");
function Y(t, n, r) {
	return n && (t = t.trim()), r && (t = e(t)), t;
}
var pt = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[J] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[J] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[q] = K(i);
		let a = r || i.props && i.props.type === "number";
		H(e, t ? "change" : "input", (t) => {
			t.target.composing || e[q](Y(e.value, n, a));
		}), (n || a) && H(e, "change", () => {
			e.value = Y(e.value, n, a);
		}), t || (H(e, "compositionstart", dt), H(e, "compositionend", ft), H(e, "change", ft));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[J];
		delete e[J], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[q](Y(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(t, { value: n, oldValue: r, modifiers: { lazy: i, trim: a, number: o } }, s) {
		if (t[q] = K(s), t.composing) return;
		let c = (o || t.type === "number") && !/^0\d/.test(t.value) ? e(t.value) : t.value, l = n ?? "";
		if (c === l) return;
		let u = t.getRootNode();
		(u instanceof Document || u instanceof ShadowRoot) && u.activeElement === t && t.type !== "range" && (i && n === r || a && t.value.trim() === l) || (t.value = l);
	}
}, mt = {
	deep: !0,
	created(e, n, r) {
		e[q] = K(r), H(e, "change", () => {
			let n = e._modelValue, r = X(e), i = e.checked, a = e[q];
			if (t(n)) {
				let e = s(n, r), t = e !== -1;
				if (i && !t) a(n.concat(r));
				else if (!i && t) {
					let t = [...n];
					t.splice(e, 1), a(t);
				}
			} else if (v(n)) {
				let e = new Set(n);
				i ? e.add(r) : e.delete(r), a(e);
			} else a(yt(e, i));
		});
	},
	mounted: ht,
	beforeUpdate(e, t, n) {
		e[q] = K(n), ht(e, t, n);
	}
};
function ht(e, { value: n, oldValue: r }, i) {
	e._modelValue = n;
	let a;
	if (t(n)) a = s(n, i.props.value) > -1;
	else if (v(n)) a = n.has(i.props.value);
	else {
		if (n === r) return;
		a = m(n, yt(e, !0));
	}
	e.checked !== a && (e.checked = a);
}
var gt = {
	deep: !0,
	created(n, { value: r, modifiers: { number: i } }, a) {
		n._modelValue = r, H(n, "change", () => {
			let r = Array.prototype.filter.call(n.options, (e) => e.selected).map((t) => i ? e(X(t)) : X(t)), a = n.multiple, o = a ? v(n._modelValue) ? new Set(r) : r : r[0], s = n._pendingValue = [a, a ? t(o) ? r.slice() : r : o];
			try {
				n[q](o);
			} finally {
				ne(() => {
					n._pendingValue === s && (n._pendingValue = void 0);
				});
			}
		}), n[q] = K(a);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		vt(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[q] = K(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && _t(t, r[1], r[0]) || vt(e, t, n);
	}
};
function _t(e, n, r) {
	if (!r || t(e)) return m(e, n);
	if (v(e)) {
		if (e.size !== n.length) return !1;
		for (let t of n) if (!e.has(t)) return !1;
		return !0;
	}
	return !1;
}
function vt(n, r, i = !1) {
	let a = n.multiple, o = t(r);
	if (!a || o || v(r)) {
		for (let t = 0, c = n.options.length; t < c; t++) {
			let c = n.options[t], l = X(c);
			if (a) {
				if (o) {
					let e = typeof l;
					c.selected = e === "string" || e === "number" ? r.some((e) => String(e) === String(l)) : s(r, l) > -1;
				} else c.selected = r.has(l) || i && typeof l == "string" && r.has(e(l));
			} else if (m(X(c), r)) {
				n.selectedIndex !== t && (n.selectedIndex = t);
				return;
			}
		}
		!a && n.selectedIndex !== -1 && (n.selectedIndex = -1);
	}
}
function X(e) {
	return "_value" in e ? e._value : e.value;
}
function yt(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var bt = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], xt = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => bt.some((n) => e[`${n}Key`] && !t.includes(n))
}, St = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = xt[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Ct = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, wt = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = i(n.key);
		if (t.some((e) => e === r || Ct[e] === r)) return e(n);
	}));
}, Tt = /* @__PURE__ */ o({ patchProp: Xe }, he), Et;
function Dt() {
	return Et ||= ce(Tt);
}
var Ot = ((...e) => {
	let t = Dt().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = At(e);
		if (!r) return;
		let i = t._component;
		u(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, kt(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function kt(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function At(e) {
	return p(e) ? document.querySelector(e) : e;
}
// src/ui/window/orientation.ts
var Z = {
	auto: "跟随设备",
	landscape: "横屏",
	portrait: "竖屏"
}, Q;
function jt(e, t, n) {
	let r = _("auto"), i;
	function a(e) {
		try {
			e.unlock();
		} catch {
			n("无法解除屏幕方向锁，请检查设备方向设置");
		}
	}
	function o() {
		let e = i;
		i = void 0, e && Q === e && (Q = void 0, a(e.api));
	}
	async function s() {
		o();
		let s = r.value;
		if (s === "auto" || !e()) return;
		let c = window.screen?.orientation;
		if (typeof c?.lock != "function" || typeof c.unlock != "function") {
			r.value = "auto", n("当前环境不支持锁定屏幕方向，继续跟随设备");
			return;
		}
		let l = { api: c };
		Q = i = l;
		try {
			await c.lock(s), Q === l && !e() ? o() : Q || t() && !e() || a(c);
		} catch {
			if (Q !== l || (Q = i = void 0, !e())) return;
			r.value = "auto", n(`无法锁定${Z[s]}，继续跟随设备`);
		}
	}
	function c(t) {
		Object.hasOwn(Z, t) && e() && (r.value = t, n(""), s());
	}
	return {
		direction: r,
		choose: c,
		apply: s,
		release: o
	};
}
// src/ui/window/fullscreen.ts
function $(e = document) {
	let t = e;
	return t.fullscreenElement ?? t.webkitFullscreenElement ?? null;
}
function Mt(e = document) {
	let t = e, n = e.documentElement;
	return !!((t.fullscreenEnabled ?? t.webkitFullscreenEnabled ?? !1) && n && (typeof n.requestFullscreen == "function" || typeof n.webkitRequestFullscreen == "function"));
}
async function Nt(e) {
	let t = e, n = t.requestFullscreen ?? t.webkitRequestFullscreen;
	if (!n) throw Error("不支持原生全屏");
	await n.call(t);
}
async function Pt(e = document) {
	let t = e;
	if (!$(e)) return Promise.resolve();
	let n = t.exitFullscreen ?? t.webkitExitFullscreen;
	if (!n) throw Error("不支持退出全屏");
	await n.call(t);
}
function Ft(e) {
	let t = Mt(), n = _(!1), r = _(""), i, a = !1, o = 0;
	function s(e) {
		a || (window.clearTimeout(i), r.value = e, e && (i = window.setTimeout(() => {
			r.value = "";
		}, 4e3)));
	}
	let c = () => !!$() && $() === e(), l = jt(c, $, s), u = () => {
		let e = c();
		n.value !== e && (o++, n.value = e, s(""), e ? l.apply() : l.release());
	};
	document.addEventListener("fullscreenchange", u), document.addEventListener("webkitfullscreenchange", u), u(), le(() => {
		a = !0, window.clearTimeout(i), document.removeEventListener("fullscreenchange", u), document.removeEventListener("webkitfullscreenchange", u), l.release(), d();
	});
	function d() {
		if (!c()) return;
		let e = ++o;
		Pt().catch(() => {
			e === o && c() && s("退出全屏失败，请使用系统返回或 Esc");
		});
	}
	function f() {
		let n = e();
		if (!n || !t) return;
		if (c()) return d();
		let r = ++o;
		Nt(n).catch(() => {
			r === o && !c() && s("无法进入全屏，请检查浏览器或宿主权限");
		});
	}
	return {
		supported: t,
		active: n,
		notice: r,
		orientation: l,
		toggle: f,
		exit: d
	};
}
function It(e = document) {
	return $(e) ?? e.body;
}
export { nt as a, gt as c, wt as d, St as f, ve as i, pt as l, Ft as n, Ot as o, Z as r, mt as s, It as t, ke as u };
