import { h as e, i as t, n, t as r, u as i } from "./runtime-core.esm-bundler.js";
import { $ as a, B as o, H as s, J as c, L as l, M as u, P as d, Q as f, R as p, U as m, V as h, W as ee, X as g, Y as _, Z as v, at as y, j as b, q as x, z as te } from "./reactivity.esm-bundler.js";
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var S = void 0, C = typeof window < "u" && window.trustedTypes;
if (C) try {
	S = /* @__PURE__ */ C.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var w = S ? (e) => S.createHTML(e) : (e) => e, T = "http://www.w3.org/2000/svg", E = "http://www.w3.org/1998/Math/MathML", D = typeof document < "u" ? document : null, O = D && /* @__PURE__ */ D.createElement("template"), ne = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? D.createElementNS(T, e) : t === "mathml" ? D.createElementNS(E, e) : n ? D.createElement(e, { is: n }) : D.createElement(e);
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
			O.innerHTML = w(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = O.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, k = "transition", A = "animation", j = /* @__PURE__ */ Symbol("_vtc"), re = {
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
}, ie = /* @__PURE__ */ d({}, n, re), ae = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = ie, e))((t, { slots: n }) => e(r, oe(t), n)), M = (e, t = []) => {
	o(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, N = (e) => e ? o(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function oe(e) {
	let t = {};
	for (let n in e) n in re || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: c = a, appearActiveClass: l = o, appearToClass: u = s, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = se(i), ee = h && h[0], g = h && h[1], { onBeforeEnter: _, onEnter: v, onEnterCancelled: y, onLeave: b, onLeaveCancelled: x, onBeforeAppear: te = _, onAppear: S = v, onAppearCancelled: C = y } = t, w = (e, t, n, r) => {
		e._enterResolve = void 0, e._enterCancelled = r, I(e, t ? u : s), I(e, t ? l : o), n && n();
	}, T = (e, t) => {
		e._leaveResolve = void 0, e._isLeaving = !1, I(e, f), I(e, m), I(e, p), t && t();
	}, E = (e) => (t, n) => {
		let i = e ? S : v, o = () => {
			t._enterResolve === o && w(t, e, n);
		};
		t._enterResolve = o, M(i, [t, o]), L(() => {
			I(t, e ? c : a), t._enterResolve === o && (F(t, e ? u : s), N(i) || R(t, r, ee, o));
		});
	};
	return d(t, {
		onBeforeEnter(e) {
			M(_, [e]), F(e, a), F(e, o);
		},
		onBeforeAppear(e) {
			M(te, [e]), F(e, c), F(e, l);
		},
		onEnter: E(!1),
		onAppear: E(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => {
				e._leaveResolve === n && T(e, t);
			};
			e._leaveResolve = n, F(e, f), e._enterCancelled ? (F(e, p), V(e)) : (V(e), F(e, p)), L(() => {
				e._leaveResolve === n && (I(e, f), F(e, m), N(b) || R(e, r, g, n));
			}), M(b, [e, n]);
		},
		onEnterCancelled(e) {
			w(e, !1, void 0, !0), M(y, [e]);
		},
		onAppearCancelled(e) {
			w(e, !0, void 0, !0), M(C, [e]);
		},
		onLeaveCancelled(e) {
			T(e), M(x, [e]);
		}
	});
}
function se(e) {
	if (e == null) return null;
	if (m(e)) return [P(e.enter), P(e.leave)];
	{
		let t = P(e);
		return [t, t];
	}
}
function P(e) {
	return y(e);
}
function F(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[j] || (e[j] = /* @__PURE__ */ new Set())).add(t);
}
function I(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[j];
	n && (n.delete(t), n.size || (e[j] = void 0));
}
function L(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var ce = 0;
function R(e, t, n, r) {
	let i = e._endId = ++ce, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = le(e, t);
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
function le(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${k}Delay`), a = r(`${k}Duration`), o = z(i, a), s = r(`${A}Delay`), c = r(`${A}Duration`), l = z(s, c), u = null, d = 0, f = 0;
	t === k ? o > 0 && (u = k, d = o, f = a.length) : t === A ? l > 0 && (u = A, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? k : A : null, f = u ? u === k ? a.length : c.length : 0);
	let p = u === k && /\b(?:transform|all)(?:,|$)/.test(r(`${k}Property`).toString());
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
function ue(e, t, n) {
	let r = e[j];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var H = /* @__PURE__ */ Symbol("_vod"), U = /* @__PURE__ */ Symbol("_vsh"), de = {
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
var fe = /* @__PURE__ */ Symbol(""), pe = /(?:^|;)\s*display\s*:/;
function me(e, t, n) {
	let r = e.style, i = _(n), a = !1;
	if (n && !i) {
		if (t) {
			if (_(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? K(r, t, "");
			}
			else for (let e in t) n[e] ?? K(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? K(r, i, "") : ge(e, i, !_(t) && t ? t[i] : void 0, o) || K(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[fe];
			e && (n += ";" + e), r.cssText = n, a = pe.test(n);
		}
	} else t && e.removeAttribute("style");
	H in e && (i && t === n || (e[H] = a ? r.display : ""), e[U] && (r.display = "none"));
}
var G = /\s*!important$/;
function K(e, t, n) {
	if (o(n)) n.forEach((n) => K(e, t, n));
	else if (n ??= "", t.startsWith("--")) G.test(n) ? e.setProperty(t, n.replace(G, ""), "important") : e.setProperty(t, n);
	else {
		let r = he(e, t);
		G.test(n) ? e.setProperty(l(r), n.replace(G, ""), "important") : e[r] = n;
	}
}
var q = [
	"Webkit",
	"Moz",
	"ms"
], J = {};
function he(e, t) {
	let n = J[t];
	if (n) return n;
	let r = b(t);
	if (r !== "filter" && r in e) return J[t] = r;
	r = u(r);
	for (let n = 0; n < q.length; n++) {
		let i = q[n] + r;
		if (i in e) return J[t] = i;
	}
	return t;
}
function ge(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && _(r) && n === r;
}
var _e = "http://www.w3.org/1999/xlink";
function ve(e, t, n, r, i, a = c(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(_e, t.slice(6, t.length)) : e.setAttributeNS(_e, t, n) : n == null || a && !p(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : g(n) ? String(n) : n);
}
function ye(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? w(n) : n);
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
		r === "boolean" ? n = p(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Y(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function be(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var xe = /* @__PURE__ */ Symbol("_vei");
function Se(e, t, n, r, i = null) {
	let a = e[xe] || (e[xe] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Te(t);
		r ? Y(e, n, a[t] = ke(r, i), s) : o && (be(e, n, o, s), a[t] = void 0);
	}
}
var Ce = /(Once|Passive|Capture)$/, we = /^on:?(?:Once|Passive|Capture)$/;
function Te(e) {
	let t, n;
	for (; (n = e.match(Ce)) && !we.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : l(e.slice(2)), t];
}
var Ee = 0, De = /* @__PURE__ */ Promise.resolve(), Oe = () => Ee ||= (De.then(() => Ee = 0), Date.now());
function ke(e, n) {
	let r = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= r.attached) return;
		let i = r.value;
		if (o(i)) {
			let r = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				r.call(e), e._stopped = !0;
			};
			let a = i.slice(), o = [e];
			for (let r = 0; r < a.length && !e._stopped; r++) {
				let e = a[r];
				e && t(e, n, 5, o);
			}
		} else t(i, n, 5, [e]);
	};
	return r.value = e, r.attached = Oe(), r;
}
var Ae = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, je = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? ue(e, r, o) : t === "style" ? me(e, n, r) : ee(t) ? s(t) || Se(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Me(e, t, r, o)) ? (ye(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || ve(e, t, r, o, a, t !== "value")) : e._isVueCE && (Ne(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !_(r))) ? ye(e, b(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), ve(e, t, r, o));
};
function Me(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ae(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ae(t) && _(n) ? !1 : t in e;
}
function Ne(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = b(t);
	return Array.isArray(n) ? n.some((e) => b(e) === r) : Object.keys(n).some((e) => b(e) === r);
}
var X = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return o(t) ? (e) => te(t, e) : t;
};
function Pe(e) {
	e.target.composing = !0;
}
function Fe(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Z = /* @__PURE__ */ Symbol("_assign"), Q = /* @__PURE__ */ Symbol("_initialValue");
function $(e, t, n) {
	return t && (e = e.trim()), n && (e = a(e)), e;
}
var Ie = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Q] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Q] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Z] = X(i);
		let a = r || i.props && i.props.type === "number";
		Y(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Z]($(e.value, n, a));
		}), (n || a) && Y(e, "change", () => {
			e.value = $(e.value, n, a);
		}), t || (Y(e, "compositionstart", Pe), Y(e, "compositionend", Fe), Y(e, "change", Fe));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Q];
		delete e[Q], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Z]($(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: o } }, s) {
		if (e[Z] = X(s), e.composing) return;
		let c = (o || e.type === "number") && !/^0\d/.test(e.value) ? a(e.value) : e.value, l = t ?? "";
		if (c === l) return;
		let u = e.getRootNode();
		(u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === l) || (e.value = l);
	}
}, Le = {
	deep: !0,
	created(e, t, n) {
		e[Z] = X(n), Y(e, "change", () => {
			let t = e._modelValue, n = ze(e), r = e.checked, i = e[Z];
			if (o(t)) {
				let e = f(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (x(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Be(e, r));
		});
	},
	mounted: Re,
	beforeUpdate(e, t, n) {
		e[Z] = X(n), Re(e, t, n);
	}
};
function Re(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (o(t)) i = f(t, r.props.value) > -1;
	else if (x(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = v(t, Be(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
function ze(e) {
	return "_value" in e ? e._value : e.value;
}
function Be(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Ve = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], He = {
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
	exact: (e, t) => Ve.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ue = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = He[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, We = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, Ge = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = l(n.key);
		if (t.some((e) => e === r || We[e] === r)) return e(n);
	}));
}, Ke = /* @__PURE__ */ d({ patchProp: je }, ne), qe;
function Je() {
	return qe ||= i(Ke);
}
var Ye = ((...e) => {
	let t = Je().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Ze(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Xe(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Xe(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Ze(e) {
	return _(e) ? document.querySelector(e) : e;
}
export { de as a, Ie as i, Ye as n, Ge as o, Le as r, Ue as s, ae as t };
