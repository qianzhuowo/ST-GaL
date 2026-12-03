import { c as e, n as t } from "./runtime-core.esm-bundler.js";
import { $ as n, B as r, H as i, J as a, L as o, M as s, P as c, Q as l, R as u, V as d, W as f, X as ee, Y as p, Z as te, j as m, q as h, z as ne } from "./reactivity.esm-bundler.js";
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var g = void 0, _ = typeof window < "u" && window.trustedTypes;
if (_) try {
	g = /* @__PURE__ */ _.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var v = g ? (e) => g.createHTML(e) : (e) => e, re = "http://www.w3.org/2000/svg", ie = "http://www.w3.org/1998/Math/MathML", y = typeof document < "u" ? document : null, b = y && /* @__PURE__ */ y.createElement("template"), ae = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? y.createElementNS(re, e) : t === "mathml" ? y.createElementNS(ie, e) : n ? y.createElement(e, { is: n }) : y.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => y.createTextNode(e),
	createComment: (e) => y.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => y.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			b.innerHTML = v(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = b.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, x = /* @__PURE__ */ Symbol("_vtc");
function oe(e, t, n) {
	let r = e[x];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var S = /* @__PURE__ */ Symbol("_vod"), C = /* @__PURE__ */ Symbol("_vsh"), se = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[S] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : w(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), w(e, !0), r.enter(e)) : r.leave(e, () => {
			w(e, !1);
		}) : w(e, t));
	},
	beforeUnmount(e, { value: t }) {
		w(e, t);
	}
};
function w(e, t) {
	e.style.display = t ? e[S] : "none", e[C] = !t;
}
var T = /* @__PURE__ */ Symbol(""), E = /(?:^|;)\s*display\s*:/;
function D(e, t, n) {
	let r = e.style, i = p(n), a = !1;
	if (n && !i) {
		if (t) {
			if (p(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? k(r, t, "");
			}
			else for (let e in t) n[e] ?? k(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? k(r, i, "") : le(e, i, !p(t) && t ? t[i] : void 0, o) || k(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[T];
			e && (n += ";" + e), r.cssText = n, a = E.test(n);
		}
	} else t && e.removeAttribute("style");
	S in e && (i && t === n || (e[S] = a ? r.display : ""), e[C] && (r.display = "none"));
}
var O = /\s*!important$/;
function k(e, t, n) {
	if (r(n)) n.forEach((n) => k(e, t, n));
	else if (n ??= "", t.startsWith("--")) O.test(n) ? e.setProperty(t, n.replace(O, ""), "important") : e.setProperty(t, n);
	else {
		let r = ce(e, t);
		O.test(n) ? e.setProperty(o(r), n.replace(O, ""), "important") : e[r] = n;
	}
}
var A = [
	"Webkit",
	"Moz",
	"ms"
], j = {};
function ce(e, t) {
	let n = j[t];
	if (n) return n;
	let r = m(t);
	if (r !== "filter" && r in e) return j[t] = r;
	r = s(r);
	for (let n = 0; n < A.length; n++) {
		let i = A[n] + r;
		if (i in e) return j[t] = i;
	}
	return t;
}
function le(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && p(r) && n === r;
}
var M = "http://www.w3.org/1999/xlink";
function N(e, t, n, r, i, o = a(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(M, t.slice(6, t.length)) : e.setAttributeNS(M, t, n) : n == null || o && !u(n) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : ee(n) ? String(n) : n);
}
function P(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? v(n) : n);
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
		r === "boolean" ? n = u(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function F(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function I(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var L = /* @__PURE__ */ Symbol("_vei");
function R(e, t, n, r, i = null) {
	let a = e[L] || (e[L] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = V(t);
		r ? F(e, n, a[t] = ue(r, i), s) : o && (I(e, n, o, s), a[t] = void 0);
	}
}
var z = /(Once|Passive|Capture)$/, B = /^on:?(?:Once|Passive|Capture)$/;
function V(e) {
	let t, n;
	for (; (n = e.match(z)) && !B.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : o(e.slice(2)), t];
}
var H = 0, U = /* @__PURE__ */ Promise.resolve(), W = () => H ||= (U.then(() => H = 0), Date.now());
function ue(e, n) {
	let i = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= i.attached) return;
		let a = i.value;
		if (r(a)) {
			let r = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				r.call(e), e._stopped = !0;
			};
			let i = a.slice(), o = [e];
			for (let r = 0; r < i.length && !e._stopped; r++) {
				let e = i[r];
				e && t(e, n, 5, o);
			}
		} else t(a, n, 5, [e]);
	};
	return i.value = e, i.attached = W(), i;
}
var G = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, de = (e, t, n, r, a, o) => {
	let s = a === "svg";
	t === "class" ? oe(e, r, s) : t === "style" ? D(e, n, r) : f(t) ? i(t) || R(e, t, n, r, o) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : fe(e, t, r, s)) ? (P(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || N(e, t, r, s, o, t !== "value")) : e._isVueCE && (pe(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !p(r))) ? P(e, m(t), r, o, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), N(e, t, r, s));
};
function fe(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && G(t) && d(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return G(t) && p(n) ? !1 : t in e;
}
function pe(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = m(t);
	return Array.isArray(n) ? n.some((e) => m(e) === r) : Object.keys(n).some((e) => m(e) === r);
}
var K = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return r(t) ? (e) => ne(t, e) : t;
};
function me(e) {
	e.target.composing = !0;
}
function q(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var J = /* @__PURE__ */ Symbol("_assign"), Y = /* @__PURE__ */ Symbol("_initialValue");
function X(e, t, r) {
	return t && (e = e.trim()), r && (e = n(e)), e;
}
var he = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Y] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Y] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[J] = K(i);
		let a = r || i.props && i.props.type === "number";
		F(e, t ? "change" : "input", (t) => {
			t.target.composing || e[J](X(e.value, n, a));
		}), (n || a) && F(e, "change", () => {
			e.value = X(e.value, n, a);
		}), t || (F(e, "compositionstart", me), F(e, "compositionend", q), F(e, "change", q));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Y];
		delete e[Y], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[J](X(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: r, modifiers: { lazy: i, trim: a, number: o } }, s) {
		if (e[J] = K(s), e.composing) return;
		let c = (o || e.type === "number") && !/^0\d/.test(e.value) ? n(e.value) : e.value, l = t ?? "";
		if (c === l) return;
		let u = e.getRootNode();
		(u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (i && t === r || a && e.value.trim() === l) || (e.value = l);
	}
}, ge = {
	deep: !0,
	created(e, t, n) {
		e[J] = K(n), F(e, "change", () => {
			let t = e._modelValue, n = _e(e), i = e.checked, a = e[J];
			if (r(t)) {
				let e = l(t, n), r = e !== -1;
				if (i && !r) a(t.concat(n));
				else if (!i && r) {
					let n = [...t];
					n.splice(e, 1), a(n);
				}
			} else if (h(t)) {
				let e = new Set(t);
				i ? e.add(n) : e.delete(n), a(e);
			} else a(Q(e, i));
		});
	},
	mounted: Z,
	beforeUpdate(e, t, n) {
		e[J] = K(n), Z(e, t, n);
	}
};
function Z(e, { value: t, oldValue: n }, i) {
	e._modelValue = t;
	let a;
	if (r(t)) a = l(t, i.props.value) > -1;
	else if (h(t)) a = t.has(i.props.value);
	else {
		if (t === n) return;
		a = te(t, Q(e, !0));
	}
	e.checked !== a && (e.checked = a);
}
function _e(e) {
	return "_value" in e ? e._value : e.value;
}
function Q(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var ve = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], ye = {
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
	exact: (e, t) => ve.some((n) => e[`${n}Key`] && !t.includes(n))
}, be = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = ye[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, $ = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, xe = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = o(n.key);
		if (t.some((e) => e === r || $[e] === r)) return e(n);
	}));
}, Se = /* @__PURE__ */ c({ patchProp: de }, ae), Ce;
function we() {
	return Ce ||= e(Se);
}
var Te = ((...e) => {
	let t = we().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = De(e);
		if (!r) return;
		let i = t._component;
		d(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Ee(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Ee(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function De(e) {
	return p(e) ? document.querySelector(e) : e;
}
export { xe as a, se as i, ge as n, be as o, he as r, Te as t };
