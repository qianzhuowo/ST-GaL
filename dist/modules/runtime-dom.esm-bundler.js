import { _ as e, h as t, i as n, n as r, t as i, u as a } from "./runtime-core.esm-bundler.js";
import { $ as o, B as s, H as c, J as l, L as u, M as d, P as f, Q as p, R as m, U as h, V as g, W as _, X as v, Y as y, Z as b, at as x, j as S, q as C, z as w } from "./reactivity.esm-bundler.js";
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var T = void 0, E = typeof window < "u" && window.trustedTypes;
if (E) try {
	T = /* @__PURE__ */ E.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var D = T ? (e) => T.createHTML(e) : (e) => e, O = "http://www.w3.org/2000/svg", ee = "http://www.w3.org/1998/Math/MathML", k = typeof document < "u" ? document : null, te = k && /* @__PURE__ */ k.createElement("template"), ne = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? k.createElementNS(O, e) : t === "mathml" ? k.createElementNS(ee, e) : n ? k.createElement(e, { is: n }) : k.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => k.createTextNode(e),
	createComment: (e) => k.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => k.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			te.innerHTML = D(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = te.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, A = "transition", j = "animation", M = /* @__PURE__ */ Symbol("_vtc"), N = {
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
}, re = /* @__PURE__ */ f({}, r, N), ie = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = re, e))((e, { slots: n }) => t(i, oe(e), n)), P = (e, t = []) => {
	s(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, ae = (e) => e ? s(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function oe(e) {
	let t = {};
	for (let n in e) n in N || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: c = a, appearActiveClass: l = o, appearToClass: u = s, leaveFromClass: d = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = se(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: T = b } = t, E = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, L(e, t ? u : s), L(e, t ? l : o), n && n();
	}, D = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, L(e, d), L(e, m), L(e, p), t && t();
	}, O = (e) => (t, n) => {
		let i = e ? w : y, o = () => {
			t._enterResolve === o && E(t, e, n);
		};
		t._enterResolve = o, P(i, [t, o]), ce(() => {
			L(t, e ? c : a), t._enterResolve === o && (I(t, e ? u : s), ae(i) || R(t, r, g, o));
		});
	};
	return f(t, {
		onBeforeEnter(e) {
			P(v, [e]), I(e, a), I(e, o);
		},
		onBeforeAppear(e) {
			P(C, [e]), I(e, c), I(e, l);
		},
		onEnter: O(!1),
		onAppear: O(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && D(e, t);
			};
			e._leaveResolve = n, I(e, d), e._enterCancelled ? (I(e, p), V(e)) : (V(e), I(e, p)), ce(() => {
				e._leaveResolve === n && (L(e, d), I(e, m), ae(x) || R(e, r, _, n));
			}), P(x, [e, n]);
		},
		onEnterCancelled(e) {
			E(e, !1, void 0, !0), P(b, [e]);
		},
		onAppearCancelled(e) {
			E(e, !0, void 0, !0), P(T, [e]);
		},
		onLeaveCancelled(e) {
			D(e), P(S, [e]);
		}
	});
}
function se(e) {
	if (e == null) return null;
	if (h(e)) return [F(e.enter), F(e.leave)];
	{
		let t = F(e);
		return [t, t];
	}
}
function F(e) {
	return x(e);
}
function I(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[M] || (e[M] = /* @__PURE__ */ new Set())).add(t);
}
function L(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[M];
	n && (n.delete(t), n.size || (e[M] = void 0));
}
function ce(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var le = 0;
function R(e, t, n, r) {
	let i = e._endId = ++le, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = ue(e, t);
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
function ue(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${A}Delay`), a = r(`${A}Duration`), o = z(i, a), s = r(`${j}Delay`), c = r(`${j}Duration`), l = z(s, c), u = null, d = 0, f = 0;
	t === A ? o > 0 && (u = A, d = o, f = a.length) : t === j ? l > 0 && (u = j, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? A : j : null, f = u ? u === A ? a.length : c.length : 0);
	let p = u === A && /\b(?:transform|all)(?:,|$)/.test(r(`${A}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function z(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => B(t) + B(e[n])));
}
function B(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function V(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function de(e, t, n) {
	let r = e[M];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var H = /* @__PURE__ */ Symbol("_vod"), U = /* @__PURE__ */ Symbol("_vsh"), fe = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[H] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : W(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), W(e, !0), r.enter(e)) : r.leave(e, () => {
			W(e, !1);
		}) : W(e, t));
	},
	beforeUnmount(e, { value: t }) {
		W(e, t);
	}
};
function W(e, t) {
	e.style.display = t ? e[H] : "none", e[U] = !t;
}
var pe = /* @__PURE__ */ Symbol(""), me = /(?:^|;)\s*display\s*:/;
function he(e, t, n) {
	let r = e.style, i = y(n), a = !1;
	if (n && !i) {
		if (t) {
			if (y(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? K(r, t, "");
			}
			else for (let e in t) n[e] ?? K(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? K(r, i, "") : ve(e, i, !y(t) && t ? t[i] : void 0, o) || K(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[pe];
			e && (n += ";" + e), r.cssText = n, a = me.test(n);
		}
	} else t && e.removeAttribute("style");
	H in e && (i && t === n || (e[H] = a ? r.display : ""), e[U] && (r.display = "none"));
}
var G = /\s*!important$/;
function K(e, t, n) {
	if (s(n)) n.forEach((n) => K(e, t, n));
	else if (n ??= "", t.startsWith("--")) G.test(n) ? e.setProperty(t, n.replace(G, ""), "important") : e.setProperty(t, n);
	else {
		let r = _e(e, t);
		G.test(n) ? e.setProperty(u(r), n.replace(G, ""), "important") : e[r] = n;
	}
}
var ge = [
	"Webkit",
	"Moz",
	"ms"
], q = {};
function _e(e, t) {
	let n = q[t];
	if (n) return n;
	let r = S(t);
	if (r !== "filter" && r in e) return q[t] = r;
	r = d(r);
	for (let n = 0; n < ge.length; n++) {
		let i = ge[n] + r;
		if (i in e) return q[t] = i;
	}
	return t;
}
function ve(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && y(r) && n === r;
}
var ye = "http://www.w3.org/1999/xlink";
function be(e, t, n, r, i, a = l(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ye, t.slice(6, t.length)) : e.setAttributeNS(ye, t, n) : n == null || a && !m(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : v(n) ? String(n) : n);
}
function xe(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? D(n) : n);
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
		r === "boolean" ? n = m(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function J(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Se(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Ce = /* @__PURE__ */ Symbol("_vei");
function we(e, t, n, r, i = null) {
	let a = e[Ce] || (e[Ce] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = De(t);
		r ? J(e, n, a[t] = je(r, i), s) : o && (Se(e, n, o, s), a[t] = void 0);
	}
}
var Te = /(Once|Passive|Capture)$/, Ee = /^on:?(?:Once|Passive|Capture)$/;
function De(e) {
	let t, n;
	for (; (n = e.match(Te)) && !Ee.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : u(e.slice(2)), t];
}
var Oe = 0, ke = /* @__PURE__ */ Promise.resolve(), Ae = () => Oe ||= (ke.then(() => Oe = 0), Date.now());
function je(e, t) {
	let r = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= r.attached) return;
		let i = r.value;
		if (s(i)) {
			let r = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				r.call(e), e._stopped = !0;
			};
			let a = i.slice(), o = [e];
			for (let r = 0; r < a.length && !e._stopped; r++) {
				let e = a[r];
				e && n(e, t, 5, o);
			}
		} else n(i, t, 5, [e]);
	};
	return r.value = e, r.attached = Ae(), r;
}
var Me = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ne = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? de(e, r, o) : t === "style" ? he(e, n, r) : _(t) ? c(t) || we(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Pe(e, t, r, o)) ? (xe(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || be(e, t, r, o, a, t !== "value")) : e._isVueCE && (Fe(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !y(r))) ? xe(e, S(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), be(e, t, r, o));
};
function Pe(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Me(t) && g(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Me(t) && y(n) ? !1 : t in e;
}
function Fe(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = S(t);
	return Array.isArray(n) ? n.some((e) => S(e) === r) : Object.keys(n).some((e) => S(e) === r);
}
var Y = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return s(t) ? (e) => w(t, e) : t;
};
function Ie(e) {
	e.target.composing = !0;
}
function Le(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var X = /* @__PURE__ */ Symbol("_assign"), Z = /* @__PURE__ */ Symbol("_initialValue");
function Q(e, t, n) {
	return t && (e = e.trim()), n && (e = o(e)), e;
}
var Re = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Z] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Z] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[X] = Y(i);
		let a = r || i.props && i.props.type === "number";
		J(e, t ? "change" : "input", (t) => {
			t.target.composing || e[X](Q(e.value, n, a));
		}), (n || a) && J(e, "change", () => {
			e.value = Q(e.value, n, a);
		}), t || (J(e, "compositionstart", Ie), J(e, "compositionend", Le), J(e, "change", Le));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Z];
		delete e[Z], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[X](Q(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, s) {
		if (e[X] = Y(s), e.composing) return;
		let c = (a || e.type === "number") && !/^0\d/.test(e.value) ? o(e.value) : e.value, l = t ?? "";
		if (c === l) return;
		let u = e.getRootNode();
		(u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === l) || (e.value = l);
	}
}, ze = {
	deep: !0,
	created(e, t, n) {
		e[X] = Y(n), J(e, "change", () => {
			let t = e._modelValue, n = $(e), r = e.checked, i = e[X];
			if (s(t)) {
				let e = p(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (C(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(We(e, r));
		});
	},
	mounted: Be,
	beforeUpdate(e, t, n) {
		e[X] = Y(n), Be(e, t, n);
	}
};
function Be(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (s(t)) i = p(t, r.props.value) > -1;
	else if (C(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = b(t, We(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Ve = {
	deep: !0,
	created(t, { value: n, modifiers: { number: r } }, i) {
		t._modelValue = n, J(t, "change", () => {
			let n = Array.prototype.filter.call(t.options, (e) => e.selected).map((e) => r ? o($(e)) : $(e)), i = t.multiple, a = i ? C(t._modelValue) ? new Set(n) : n : n[0], c = t._pendingValue = [i, i ? s(a) ? n.slice() : n : a];
			try {
				t[X](a);
			} finally {
				e(() => {
					t._pendingValue === c && (t._pendingValue = void 0);
				});
			}
		}), t[X] = Y(i);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		Ue(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[X] = Y(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && He(t, r[1], r[0]) || Ue(e, t, n);
	}
};
function He(e, t, n) {
	if (!n || s(e)) return b(e, t);
	if (C(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Ue(e, t, n = !1) {
	let r = e.multiple, i = s(t);
	if (!r || i || C(t)) {
		for (let a = 0, s = e.options.length; a < s; a++) {
			let s = e.options[a], c = $(s);
			if (r) {
				if (i) {
					let e = typeof c;
					s.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(c)) : p(t, c) > -1;
				} else s.selected = t.has(c) || n && typeof c == "string" && t.has(o(c));
			} else if (b($(s), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function $(e) {
	return "_value" in e ? e._value : e.value;
}
function We(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Ge = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Ke = {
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
	exact: (e, t) => Ge.some((n) => e[`${n}Key`] && !t.includes(n))
}, qe = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Ke[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Je = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, Ye = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = u(n.key);
		if (t.some((e) => e === r || Je[e] === r)) return e(n);
	}));
}, Xe = /* @__PURE__ */ f({ patchProp: Ne }, ne), Ze;
function Qe() {
	return Ze ||= a(Xe);
}
var $e = ((...e) => {
	let t = Qe().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = tt(e);
		if (!r) return;
		let i = t._component;
		g(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, et(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function et(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function tt(e) {
	return y(e) ? document.querySelector(e) : e;
}
export { Re as a, qe as c, Ve as i, $e as n, fe as o, ze as r, Ye as s, ie as t };
