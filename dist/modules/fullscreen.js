import { $ as e, B as t, F as n, G as r, H as i, K as a, M as o, N as s, Q as c, U as l, V as u, W as d, X as f, Y as p, Z as m, b as h, ct as ee, et as g, h as _, tt as v, z as y } from "./reactivity.esm-bundler.js";
import { A as b, C as te, N as ne, S as re, T as ie, f as x, g as S, h as C, i as ae, j as oe, n as se, r as ce, t as le, u as ue, v as de } from "./runtime-core.esm-bundler.js";
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var w = void 0, fe = typeof window < "u" && window.trustedTypes;
if (fe) try {
	w = /* @__PURE__ */ fe.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var pe = w ? (e) => w.createHTML(e) : (e) => e, me = "http://www.w3.org/2000/svg", he = "http://www.w3.org/1998/Math/MathML", T = typeof document < "u" ? document : null, ge = T && /* @__PURE__ */ T.createElement("template"), _e = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? T.createElementNS(me, e) : t === "mathml" ? T.createElementNS(he, e) : n ? T.createElement(e, { is: n }) : T.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => T.createTextNode(e),
	createComment: (e) => T.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => T.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ge.innerHTML = pe(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ge.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, E = "transition", D = "animation", O = /* @__PURE__ */ Symbol("_vtc"), ve = {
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
}, ye = /* @__PURE__ */ n({}, se, ve), be = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = ye, e))((e, { slots: t }) => de(le, Se(e), t)), k = (e, t = []) => {
	i(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, xe = (e) => e ? i(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function Se(e) {
	let t = {};
	for (let n in e) n in ve || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: r = "v", type: i, duration: a, enterFromClass: o = `${r}-enter-from`, enterActiveClass: s = `${r}-enter-active`, enterToClass: c = `${r}-enter-to`, appearFromClass: l = o, appearActiveClass: u = s, appearToClass: d = c, leaveFromClass: f = `${r}-leave-from`, leaveActiveClass: p = `${r}-leave-active`, leaveToClass: m = `${r}-leave-to` } = e, h = Ce(a), ee = h && h[0], g = h && h[1], { onBeforeEnter: _, onEnter: v, onEnterCancelled: y, onLeave: b, onLeaveCancelled: te, onBeforeAppear: ne = _, onAppear: re = v, onAppearCancelled: ie = y } = t, x = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, M(e, t ? d : c), M(e, t ? u : s), n && n();
	}, S = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, M(e, f), M(e, m), M(e, p), t && t();
	}, C = (e) => (t, n) => {
		let r = e ? re : v, a = () => {
			t._enterResolve === a && x(t, e, n);
		};
		t._enterResolve = a, k(r, [t, a]), N(() => {
			M(t, e ? l : o), t._enterResolve === a && (j(t, e ? d : c), xe(r) || Te(t, i, ee, a));
		});
	};
	return n(t, {
		onBeforeEnter(e) {
			k(_, [e]), j(e, o), j(e, s);
		},
		onBeforeAppear(e) {
			k(ne, [e]), j(e, l), j(e, u);
		},
		onEnter: C(!1),
		onAppear: C(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && S(e, t);
			};
			e._leaveResolve = n, j(e, f), e._enterCancelled ? (j(e, p), P(e)) : (P(e), j(e, p)), N(() => {
				e._leaveResolve === n && (M(e, f), j(e, m), xe(b) || Te(e, i, g, n));
			}), k(b, [e, n]);
		},
		onEnterCancelled(e) {
			x(e, !1, void 0, !0), k(y, [e]);
		},
		onAppearCancelled(e) {
			x(e, !0, void 0, !0), k(ie, [e]);
		},
		onLeaveCancelled(e) {
			S(e), k(te, [e]);
		}
	});
}
function Ce(e) {
	if (e == null) return null;
	if (r(e)) return [A(e.enter), A(e.leave)];
	{
		let t = A(e);
		return [t, t];
	}
}
function A(e) {
	return ee(e);
}
function j(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[O] || (e[O] = /* @__PURE__ */ new Set())).add(t);
}
function M(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[O];
	n && (n.delete(t), n.size || (e[O] = void 0));
}
function N(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var we = 0;
function Te(e, t, n, r) {
	let i = e._endId = ++we, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = Ee(e, t);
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
function Ee(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${E}Delay`), a = r(`${E}Duration`), o = De(i, a), s = r(`${D}Delay`), c = r(`${D}Duration`), l = De(s, c), u = null, d = 0, f = 0;
	t === E ? o > 0 && (u = E, d = o, f = a.length) : t === D ? l > 0 && (u = D, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? E : D : null, f = u ? u === E ? a.length : c.length : 0);
	let p = u === E && /\b(?:transform|all)(?:,|$)/.test(r(`${E}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function De(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => Oe(t) + Oe(e[n])));
}
function Oe(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function P(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function ke(e, t, n) {
	let r = e[O];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var F = /* @__PURE__ */ Symbol("_vod"), I = /* @__PURE__ */ Symbol("_vsh"), Ae = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[F] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : L(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), L(e, !0), r.enter(e)) : r.leave(e, () => {
			L(e, !1);
		}) : L(e, t));
	},
	beforeUnmount(e, { value: t }) {
		L(e, t);
	}
};
function L(e, t) {
	e.style.display = t ? e[F] : "none", e[I] = !t;
}
var je = /* @__PURE__ */ Symbol(""), Me = /(?:^|;)\s*display\s*:/;
function Ne(e, t, n) {
	let r = e.style, i = m(n), a = !1;
	if (n && !i) {
		if (t) {
			if (m(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? z(r, t, "");
			}
			else for (let e in t) n[e] ?? z(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? z(r, i, "") : Ie(e, i, !m(t) && t ? t[i] : void 0, o) || z(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[je];
			e && (n += ";" + e), r.cssText = n, a = Me.test(n);
		}
	} else t && e.removeAttribute("style");
	F in e && (i && t === n || (e[F] = a ? r.display : ""), e[I] && (r.display = "none"));
}
var R = /\s*!important$/;
function z(e, t, n) {
	if (i(n)) n.forEach((n) => z(e, t, n));
	else if (n ??= "", t.startsWith("--")) R.test(n) ? e.setProperty(t, n.replace(R, ""), "important") : e.setProperty(t, n);
	else {
		let r = Fe(e, t);
		R.test(n) ? e.setProperty(y(r), n.replace(R, ""), "important") : e[r] = n;
	}
}
var Pe = [
	"Webkit",
	"Moz",
	"ms"
], B = {};
function Fe(e, t) {
	let n = B[t];
	if (n) return n;
	let r = o(t);
	if (r !== "filter" && r in e) return B[t] = r;
	r = s(r);
	for (let n = 0; n < Pe.length; n++) {
		let i = Pe[n] + r;
		if (i in e) return B[t] = i;
	}
	return t;
}
function Ie(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && m(r) && n === r;
}
var Le = "http://www.w3.org/1999/xlink";
function Re(e, n, r, i, a, o = f(n)) {
	i && n.startsWith("xlink:") ? r == null ? e.removeAttributeNS(Le, n.slice(6, n.length)) : e.setAttributeNS(Le, n, r) : r == null || o && !t(r) ? e.removeAttribute(n) : e.setAttribute(n, o ? "" : c(r) ? String(r) : r);
}
function V(e, n, r, i, a) {
	if (n === "innerHTML" || n === "textContent") {
		r != null && (e[n] = n === "innerHTML" ? pe(r) : r);
		return;
	}
	let o = e.tagName;
	if (n === "value" && o !== "PROGRESS" && !o.includes("-")) {
		let t = o === "OPTION" ? e.getAttribute("value") || "" : e.value, i = r == null ? e.type === "checkbox" ? "on" : "" : String(r);
		t === i && "_value" in e || (e.value = i), r ?? e.removeAttribute(n), e._value = r;
		return;
	}
	let s = !1;
	if (r === "" || r == null) {
		let i = typeof e[n];
		i === "boolean" ? r = t(r) : r == null && i === "string" ? (r = "", s = !0) : i === "number" && (r = 0, s = !0);
	}
	try {
		e[n] = r;
	} catch {}
	s && e.removeAttribute(a || n);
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
	return [e[2] === ":" ? e.slice(3) : y(e.slice(2)), t];
}
var Ge = 0, Ke = /* @__PURE__ */ Promise.resolve(), qe = () => Ge ||= (Ke.then(() => Ge = 0), Date.now());
function Je(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (i(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && ae(e, t, 5, a);
			}
		} else ae(r, t, 5, [e]);
	};
	return n.value = e, n.attached = qe(), n;
}
var Ye = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Xe = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? ke(e, r, c) : t === "style" ? Ne(e, n, r) : a(t) ? d(t) || Ve(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ze(e, t, r, c)) ? (V(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Re(e, t, r, c, s, t !== "value")) : e._isVueCE && (Qe(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !m(r))) ? V(e, o(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Re(e, t, r, c));
};
function Ze(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ye(t) && l(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ye(t) && m(n) ? !1 : t in e;
}
function Qe(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = o(t);
	return Array.isArray(n) ? n.some((e) => o(e) === r) : Object.keys(n).some((e) => o(e) === r);
}
var $e = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap(), U = /* @__PURE__ */ Symbol("_moveCb"), tt = /* @__PURE__ */ Symbol("_enterCb"), W = /* @__PURE__ */ new WeakMap(), nt = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ n({}, ye, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = C(), r = ne(), i, a, o, s, c = () => (s === void 0 && (s = i.length > 0 && ut(i[0].el, n.vnode.el, it(e))), s);
		return ie(() => {
			if (W.delete(n), !c()) {
				i = [], o = void 0;
				return;
			}
			let t = it(e);
			i.forEach(rt);
			let r = o && lt(o, n.vnode.el);
			o = void 0, i.forEach((e) => at(e, r));
			let a = i.filter(ot);
			P(n.vnode.el), a.forEach((e) => {
				let n = e.el, r = n.style;
				j(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[U] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[U] = null, M(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let l = h(e), u = Se(l), d = l.tag || ce;
			if (i = [], s = void 0, a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[I] && (i.push(t), oe(t, b(t, u, r, n)), $e.set(t, G(t.el)));
			}
			a = t.default ? S(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && oe(t, b(t, u, r, n));
			}
			return i.length && (o = st(n), W.set(n, c)), x(d, null, a);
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
	for (let r = e.parent; r; r = r.parent) {
		let i = W.get(r);
		if (i) {
			let a = ct(r.vnode.el, e.vnode.el);
			a && (t ||= []).push(n(G(a), {
				item: a,
				willMove: i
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
	let r = e.cloneNode(), i = e[O];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = Ee(r);
	return a.removeChild(r), o;
}
var K = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return i(t) ? (e) => u(t, e) : t;
};
function dt(e) {
	e.target.composing = !0;
}
function ft(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var q = /* @__PURE__ */ Symbol("_assign"), J = /* @__PURE__ */ Symbol("_initialValue");
function Y(e, t, n) {
	return t && (e = e.trim()), n && (e = v(e)), e;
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
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[q] = K(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? v(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, mt = {
	deep: !0,
	created(e, t, n) {
		e[q] = K(n), H(e, "change", () => {
			let t = e._modelValue, n = X(e), r = e.checked, a = e[q];
			if (i(t)) {
				let e = g(t, n), i = e !== -1;
				if (r && !i) a(t.concat(n));
				else if (!r && i) {
					let n = [...t];
					n.splice(e, 1), a(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), a(e);
			} else a(yt(e, r));
		});
	},
	mounted: ht,
	beforeUpdate(e, t, n) {
		e[q] = K(n), ht(e, t, n);
	}
};
function ht(t, { value: n, oldValue: r }, a) {
	t._modelValue = n;
	let o;
	if (i(n)) o = g(n, a.props.value) > -1;
	else if (p(n)) o = n.has(a.props.value);
	else {
		if (n === r) return;
		o = e(n, yt(t, !0));
	}
	t.checked !== o && (t.checked = o);
}
var gt = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, H(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? v(X(e)) : X(e)), r = e.multiple, a = r ? p(e._modelValue) ? new Set(t) : t : t[0], o = e._pendingValue = [r, r ? i(a) ? t.slice() : t : a];
			try {
				e[q](a);
			} finally {
				re(() => {
					e._pendingValue === o && (e._pendingValue = void 0);
				});
			}
		}), e[q] = K(r);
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
function _t(t, n, r) {
	if (!r || i(t)) return e(t, n);
	if (p(t)) {
		if (t.size !== n.length) return !1;
		for (let e of n) if (!t.has(e)) return !1;
		return !0;
	}
	return !1;
}
function vt(t, n, r = !1) {
	let a = t.multiple, o = i(n);
	if (!a || o || p(n)) {
		for (let i = 0, s = t.options.length; i < s; i++) {
			let s = t.options[i], c = X(s);
			if (a) {
				if (o) {
					let e = typeof c;
					s.selected = e === "string" || e === "number" ? n.some((e) => String(e) === String(c)) : g(n, c) > -1;
				} else s.selected = n.has(c) || r && typeof c == "string" && n.has(v(c));
			} else if (e(X(s), n)) {
				t.selectedIndex !== i && (t.selectedIndex = i);
				return;
			}
		}
		!a && t.selectedIndex !== -1 && (t.selectedIndex = -1);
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
		let r = y(n.key);
		if (t.some((e) => e === r || Ct[e] === r)) return e(n);
	}));
}, Tt = /* @__PURE__ */ n({ patchProp: Xe }, _e), Et;
function Dt() {
	return Et ||= ue(Tt);
}
var Ot = ((...e) => {
	let t = Dt().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = At(e);
		if (!r) return;
		let i = t._component;
		l(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, kt(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function kt(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function At(e) {
	return m(e) ? document.querySelector(e) : e;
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
	document.addEventListener("fullscreenchange", u), document.addEventListener("webkitfullscreenchange", u), u(), te(() => {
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
export { nt as a, gt as c, wt as d, St as f, be as i, pt as l, Ft as n, Ot as o, Z as r, mt as s, It as t, Ae as u };
