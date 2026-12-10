import { $ as e, B as t, H as n, J as r, L as i, M as a, P as o, Q as s, R as c, U as l, V as u, W as d, X as f, Y as p, Z as m, at as h, j as g, m as ee, q as _, y as v, z as y } from "./reactivity.esm-bundler.js";
import { A as b, C as te, O as x, _ as ne, b as re, f as S, g as C, h as w, i as T, k as E, n as ie, r as ae, t as oe, u as se, x as ce } from "./runtime-core.esm-bundler.js";
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var D = void 0, le = typeof window < "u" && window.trustedTypes;
if (le) try {
	D = /* @__PURE__ */ le.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ue = D ? (e) => D.createHTML(e) : (e) => e, de = "http://www.w3.org/2000/svg", fe = "http://www.w3.org/1998/Math/MathML", O = typeof document < "u" ? document : null, pe = O && /* @__PURE__ */ O.createElement("template"), me = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? O.createElementNS(de, e) : t === "mathml" ? O.createElementNS(fe, e) : n ? O.createElement(e, { is: n }) : O.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => O.createTextNode(e),
	createComment: (e) => O.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => O.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			pe.innerHTML = ue(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = pe.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, k = "transition", A = "animation", j = /* @__PURE__ */ Symbol("_vtc"), he = {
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
}, ge = /* @__PURE__ */ o({}, ie, he), _e = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = ge, e))((e, { slots: t }) => ne(oe, ye(e), t)), M = (e, n = []) => {
	t(e) ? e.forEach((e) => e(...n)) : e && e(...n);
}, ve = (e) => e ? t(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function ye(e) {
	let t = {};
	for (let n in e) n in he || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: s = `${n}-enter-active`, enterToClass: c = `${n}-enter-to`, appearFromClass: l = a, appearActiveClass: u = s, appearToClass: d = c, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = be(i), g = h && h[0], ee = h && h[1], { onBeforeEnter: _, onEnter: v, onEnterCancelled: y, onLeave: b, onLeaveCancelled: te, onBeforeAppear: x = _, onAppear: ne = v, onAppearCancelled: re = y } = t, S = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, F(e, t ? d : c), F(e, t ? u : s), n && n();
	}, C = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, F(e, f), F(e, m), F(e, p), t && t();
	}, w = (e) => (t, n) => {
		let i = e ? ne : v, o = () => {
			t._enterResolve === o && S(t, e, n);
		};
		t._enterResolve = o, M(i, [t, o]), xe(() => {
			F(t, e ? l : a), t._enterResolve === o && (P(t, e ? d : c), ve(i) || Ce(t, r, g, o));
		});
	};
	return o(t, {
		onBeforeEnter(e) {
			M(_, [e]), P(e, a), P(e, s);
		},
		onBeforeAppear(e) {
			M(x, [e]), P(e, l), P(e, u);
		},
		onEnter: w(!1),
		onAppear: w(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && C(e, t);
			};
			e._leaveResolve = n, P(e, f), e._enterCancelled ? (P(e, p), L(e)) : (L(e), P(e, p)), xe(() => {
				e._leaveResolve === n && (F(e, f), P(e, m), ve(b) || Ce(e, r, ee, n));
			}), M(b, [e, n]);
		},
		onEnterCancelled(e) {
			S(e, !1, void 0, !0), M(y, [e]);
		},
		onAppearCancelled(e) {
			S(e, !0, void 0, !0), M(re, [e]);
		},
		onLeaveCancelled(e) {
			C(e), M(te, [e]);
		}
	});
}
function be(e) {
	if (e == null) return null;
	if (l(e)) return [N(e.enter), N(e.leave)];
	{
		let t = N(e);
		return [t, t];
	}
}
function N(e) {
	return h(e);
}
function P(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[j] || (e[j] = /* @__PURE__ */ new Set())).add(t);
}
function F(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[j];
	n && (n.delete(t), n.size || (e[j] = void 0));
}
function xe(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var Se = 0;
function Ce(e, t, n, r) {
	let i = e._endId = ++Se, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = we(e, t);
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
function we(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${k}Delay`), a = r(`${k}Duration`), o = I(i, a), s = r(`${A}Delay`), c = r(`${A}Duration`), l = I(s, c), u = null, d = 0, f = 0;
	t === k ? o > 0 && (u = k, d = o, f = a.length) : t === A ? l > 0 && (u = A, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? k : A : null, f = u ? u === k ? a.length : c.length : 0);
	let p = u === k && /\b(?:transform|all)(?:,|$)/.test(r(`${k}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function I(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => Te(t) + Te(e[n])));
}
function Te(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function L(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Ee(e, t, n) {
	let r = e[j];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var R = /* @__PURE__ */ Symbol("_vod"), z = /* @__PURE__ */ Symbol("_vsh"), De = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[R] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : B(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), B(e, !0), r.enter(e)) : r.leave(e, () => {
			B(e, !1);
		}) : B(e, t));
	},
	beforeUnmount(e, { value: t }) {
		B(e, t);
	}
};
function B(e, t) {
	e.style.display = t ? e[R] : "none", e[z] = !t;
}
var Oe = /* @__PURE__ */ Symbol(""), ke = /(?:^|;)\s*display\s*:/;
function Ae(e, t, n) {
	let r = e.style, i = p(n), a = !1;
	if (n && !i) {
		if (t) {
			if (p(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? H(r, t, "");
			}
			else for (let e in t) n[e] ?? H(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? H(r, i, "") : Ne(e, i, !p(t) && t ? t[i] : void 0, o) || H(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Oe];
			e && (n += ";" + e), r.cssText = n, a = ke.test(n);
		}
	} else t && e.removeAttribute("style");
	R in e && (i && t === n || (e[R] = a ? r.display : ""), e[z] && (r.display = "none"));
}
var V = /\s*!important$/;
function H(e, n, r) {
	if (t(r)) r.forEach((t) => H(e, n, t));
	else if (r ??= "", n.startsWith("--")) V.test(r) ? e.setProperty(n, r.replace(V, ""), "important") : e.setProperty(n, r);
	else {
		let t = Me(e, n);
		V.test(r) ? e.setProperty(i(t), r.replace(V, ""), "important") : e[t] = r;
	}
}
var je = [
	"Webkit",
	"Moz",
	"ms"
], U = {};
function Me(e, t) {
	let n = U[t];
	if (n) return n;
	let r = g(t);
	if (r !== "filter" && r in e) return U[t] = r;
	r = a(r);
	for (let n = 0; n < je.length; n++) {
		let i = je[n] + r;
		if (i in e) return U[t] = i;
	}
	return t;
}
function Ne(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && p(r) && n === r;
}
var Pe = "http://www.w3.org/1999/xlink";
function Fe(e, t, n, i, a, o = r(t)) {
	i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Pe, t.slice(6, t.length)) : e.setAttributeNS(Pe, t, n) : n == null || o && !c(n) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : f(n) ? String(n) : n);
}
function Ie(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ue(n) : n);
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
function W(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Le(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Re = /* @__PURE__ */ Symbol("_vei");
function ze(e, t, n, r, i = null) {
	let a = e[Re] || (e[Re] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = He(t);
		r ? W(e, n, a[t] = Ke(r, i), s) : o && (Le(e, n, o, s), a[t] = void 0);
	}
}
var Be = /(Once|Passive|Capture)$/, Ve = /^on:?(?:Once|Passive|Capture)$/;
function He(e) {
	let t, n;
	for (; (n = e.match(Be)) && !Ve.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : i(e.slice(2)), t];
}
var Ue = 0, We = /* @__PURE__ */ Promise.resolve(), Ge = () => Ue ||= (We.then(() => Ue = 0), Date.now());
function Ke(e, n) {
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
				e && T(e, n, 5, a);
			}
		} else T(i, n, 5, [e]);
	};
	return r.value = e, r.attached = Ge(), r;
}
var qe = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Je = (e, t, r, i, a, o) => {
	let s = a === "svg";
	t === "class" ? Ee(e, i, s) : t === "style" ? Ae(e, r, i) : d(t) ? n(t) || ze(e, t, r, i, o) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ye(e, t, i, s)) ? (Ie(e, t, i), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Fe(e, t, i, s, o, t !== "value")) : e._isVueCE && (Xe(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !p(i))) ? Ie(e, g(t), i, o, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), Fe(e, t, i, s));
};
function Ye(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && qe(t) && u(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return qe(t) && p(n) ? !1 : t in e;
}
function Xe(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = g(t);
	return Array.isArray(n) ? n.some((e) => g(e) === r) : Object.keys(n).some((e) => g(e) === r);
}
var Ze = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ Symbol("_moveCb"), $e = /* @__PURE__ */ Symbol("_enterCb"), K = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ o({}, ge, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = w(), r = b(), i, a, o, s, c = () => (s === void 0 && (s = i.length > 0 && ct(i[0].el, n.vnode.el, nt(e))), s);
		return te(() => {
			if (K.delete(n), !c()) {
				i = [], o = void 0;
				return;
			}
			let t = nt(e);
			i.forEach(tt);
			let r = o && st(o, n.vnode.el);
			o = void 0, i.forEach((e) => rt(e, r));
			let a = i.filter(it);
			L(n.vnode.el), a.forEach((e) => {
				let n = e.el, r = n.style;
				P(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[G] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[G] = null, F(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let l = v(e), u = ye(l), d = l.tag || ae;
			if (i = [], s = void 0, a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[z] && (i.push(t), E(t, x(t, u, r, n)), Ze.set(t, q(t.el)));
			}
			a = t.default ? C(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && E(t, x(t, u, r, n));
			}
			return i.length && (o = at(n), K.set(n, c)), S(d, null, a);
		};
	}
});
function tt(e) {
	let t = e.el;
	t[G] && t[G](), t[$e] && t[$e]();
}
function nt(e) {
	return e.moveClass || `${e.name || "v"}-move`;
}
function rt(e, t) {
	Qe.set(e, q(e.el, t));
}
function it(e) {
	let t = Ze.get(e), n = Qe.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), Number.isFinite(o) && o !== 0 || (o = 1), Number.isFinite(s) && s !== 0 || (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function q(e, t) {
	let n = e.getBoundingClientRect();
	return {
		left: n.left - (t ? t.left : 0),
		top: n.top - (t ? t.top : 0)
	};
}
function at(e) {
	let t;
	for (let n = e.parent; n; n = n.parent) {
		let r = K.get(n);
		if (r) {
			let i = ot(n.vnode.el, e.vnode.el);
			i && (t ||= []).push(o(q(i), {
				item: i,
				willMove: r
			}));
		}
	}
	return t;
}
function ot(e, t) {
	let n = e.nodeType === 1 ? e : e.parentNode;
	for (; t && t.parentNode !== n;) t = t.parentNode;
	if (t && t.nodeType === 1) return t;
}
function st(e, t) {
	let n = e.find((e) => e.willMove() && e.item.contains(t));
	return n && q(n.item, n);
}
function ct(e, t, n) {
	let r = e.cloneNode(), i = e[j];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = we(r);
	return a.removeChild(r), o;
}
var J = (e) => {
	let n = e.props["onUpdate:modelValue"] || !1;
	return t(n) ? (e) => y(n, e) : n;
};
function lt(e) {
	e.target.composing = !0;
}
function ut(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Y = /* @__PURE__ */ Symbol("_assign"), X = /* @__PURE__ */ Symbol("_initialValue");
function Z(t, n, r) {
	return n && (t = t.trim()), r && (t = e(t)), t;
}
var dt = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[X] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[X] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Y] = J(i);
		let a = r || i.props && i.props.type === "number";
		W(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Y](Z(e.value, n, a));
		}), (n || a) && W(e, "change", () => {
			e.value = Z(e.value, n, a);
		}), t || (W(e, "compositionstart", lt), W(e, "compositionend", ut), W(e, "change", ut));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[X];
		delete e[X], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Y](Z(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(t, { value: n, oldValue: r, modifiers: { lazy: i, trim: a, number: o } }, s) {
		if (t[Y] = J(s), t.composing) return;
		let c = (o || t.type === "number") && !/^0\d/.test(t.value) ? e(t.value) : t.value, l = n ?? "";
		if (c === l) return;
		let u = t.getRootNode();
		(u instanceof Document || u instanceof ShadowRoot) && u.activeElement === t && t.type !== "range" && (i && n === r || a && t.value.trim() === l) || (t.value = l);
	}
}, ft = {
	deep: !0,
	created(e, n, r) {
		e[Y] = J(r), W(e, "change", () => {
			let n = e._modelValue, r = Q(e), i = e.checked, a = e[Y];
			if (t(n)) {
				let e = s(n, r), t = e !== -1;
				if (i && !t) a(n.concat(r));
				else if (!i && t) {
					let t = [...n];
					t.splice(e, 1), a(t);
				}
			} else if (_(n)) {
				let e = new Set(n);
				i ? e.add(r) : e.delete(r), a(e);
			} else a(_t(e, i));
		});
	},
	mounted: pt,
	beforeUpdate(e, t, n) {
		e[Y] = J(n), pt(e, t, n);
	}
};
function pt(e, { value: n, oldValue: r }, i) {
	e._modelValue = n;
	let a;
	if (t(n)) a = s(n, i.props.value) > -1;
	else if (_(n)) a = n.has(i.props.value);
	else {
		if (n === r) return;
		a = m(n, _t(e, !0));
	}
	e.checked !== a && (e.checked = a);
}
var mt = {
	deep: !0,
	created(n, { value: r, modifiers: { number: i } }, a) {
		n._modelValue = r, W(n, "change", () => {
			let r = Array.prototype.filter.call(n.options, (e) => e.selected).map((t) => i ? e(Q(t)) : Q(t)), a = n.multiple, o = a ? _(n._modelValue) ? new Set(r) : r : r[0], s = n._pendingValue = [a, a ? t(o) ? r.slice() : r : o];
			try {
				n[Y](o);
			} finally {
				re(() => {
					n._pendingValue === s && (n._pendingValue = void 0);
				});
			}
		}), n[Y] = J(a);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		gt(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[Y] = J(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && ht(t, r[1], r[0]) || gt(e, t, n);
	}
};
function ht(e, n, r) {
	if (!r || t(e)) return m(e, n);
	if (_(e)) {
		if (e.size !== n.length) return !1;
		for (let t of n) if (!e.has(t)) return !1;
		return !0;
	}
	return !1;
}
function gt(n, r, i = !1) {
	let a = n.multiple, o = t(r);
	if (!a || o || _(r)) {
		for (let t = 0, c = n.options.length; t < c; t++) {
			let c = n.options[t], l = Q(c);
			if (a) {
				if (o) {
					let e = typeof l;
					c.selected = e === "string" || e === "number" ? r.some((e) => String(e) === String(l)) : s(r, l) > -1;
				} else c.selected = r.has(l) || i && typeof l == "string" && r.has(e(l));
			} else if (m(Q(c), r)) {
				n.selectedIndex !== t && (n.selectedIndex = t);
				return;
			}
		}
		!a && n.selectedIndex !== -1 && (n.selectedIndex = -1);
	}
}
function Q(e) {
	return "_value" in e ? e._value : e.value;
}
function _t(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var vt = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], yt = {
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
	exact: (e, t) => vt.some((n) => e[`${n}Key`] && !t.includes(n))
}, bt = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = yt[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, xt = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, St = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = i(n.key);
		if (t.some((e) => e === r || xt[e] === r)) return e(n);
	}));
}, Ct = /* @__PURE__ */ o({ patchProp: Je }, me), wt;
function Tt() {
	return wt ||= se(Ct);
}
var Et = ((...e) => {
	let t = Tt().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Ot(e);
		if (!r) return;
		let i = t._component;
		u(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Dt(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Dt(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Ot(e) {
	return p(e) ? document.querySelector(e) : e;
}
// src/ui/window/fullscreen.ts
function $(e = document) {
	let t = e;
	return t.fullscreenElement ?? t.webkitFullscreenElement ?? null;
}
function kt(e = document) {
	let t = e, n = e.documentElement;
	return !!((t.fullscreenEnabled ?? t.webkitFullscreenEnabled ?? !1) && n && (typeof n.requestFullscreen == "function" || typeof n.webkitRequestFullscreen == "function"));
}
function At(e) {
	let t = e, n = t.requestFullscreen ?? t.webkitRequestFullscreen;
	return Promise.resolve(n?.call(t)).then(() => void 0);
}
function jt(e = document) {
	let t = e;
	if (!$(e)) return Promise.resolve();
	let n = t.exitFullscreen ?? t.webkitExitFullscreen;
	return Promise.resolve(n?.call(t)).then(() => void 0);
}
function Mt(e) {
	let t = kt(), n = ee(!1), r = () => {
		n.value = !!($() && $() === e());
	};
	document.addEventListener("fullscreenchange", r), document.addEventListener("webkitfullscreenchange", r), ce(() => {
		document.removeEventListener("fullscreenchange", r), document.removeEventListener("webkitfullscreenchange", r);
	});
	let i = (e) => console.warn("[ST-GaL] 全屏切换失败", e);
	function a() {
		n.value && jt().catch(i);
	}
	function o() {
		let r = e();
		r && t && (n.value ? a() : At(r).catch(i));
	}
	return {
		supported: t,
		active: n,
		toggle: o,
		exit: a
	};
}
function Nt(e = document) {
	return $(e) ?? e.body;
}
export { Et as a, dt as c, bt as d, et as i, De as l, Mt as n, ft as o, _e as r, mt as s, Nt as t, St as u };
