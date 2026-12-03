import { c as e, n as t } from "./runtime-core.esm-bundler.js";
import { $ as n, B as r, H as i, J as a, L as o, M as s, P as c, Q as l, R as u, V as d, W as ee, X as f, Y as p, Z as te, j as m, q as h, z as ne } from "./reactivity.esm-bundler.js";
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var g = void 0, _ = typeof window < "u" && window.trustedTypes;
if (_) try {
	g = /* @__PURE__ */ _.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var v = g ? (e) => g.createHTML(e) : (e) => e, re = "http://www.w3.org/2000/svg", ie = "http://www.w3.org/1998/Math/MathML", y = typeof document < "u" ? document : null, b = y && /* @__PURE__ */ y.createElement("template"), x = {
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
}, S = /* @__PURE__ */ Symbol("_vtc");
function C(e, t, n) {
	let r = e[S];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var w = /* @__PURE__ */ Symbol("_vod"), T = /* @__PURE__ */ Symbol("_vsh"), E = /* @__PURE__ */ Symbol(""), ae = /(?:^|;)\s*display\s*:/;
function oe(e, t, n) {
	let r = e.style, i = p(n), a = !1;
	if (n && !i) {
		if (t) {
			if (p(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? O(r, t, "");
			}
			else for (let e in t) n[e] ?? O(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? O(r, i, "") : ce(e, i, !p(t) && t ? t[i] : void 0, o) || O(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[E];
			e && (n += ";" + e), r.cssText = n, a = ae.test(n);
		}
	} else t && e.removeAttribute("style");
	w in e && (i && t === n || (e[w] = a ? r.display : ""), e[T] && (r.display = "none"));
}
var D = /\s*!important$/;
function O(e, t, n) {
	if (r(n)) n.forEach((n) => O(e, t, n));
	else if (n ??= "", t.startsWith("--")) D.test(n) ? e.setProperty(t, n.replace(D, ""), "important") : e.setProperty(t, n);
	else {
		let r = se(e, t);
		D.test(n) ? e.setProperty(o(r), n.replace(D, ""), "important") : e[r] = n;
	}
}
var k = [
	"Webkit",
	"Moz",
	"ms"
], A = {};
function se(e, t) {
	let n = A[t];
	if (n) return n;
	let r = m(t);
	if (r !== "filter" && r in e) return A[t] = r;
	r = s(r);
	for (let n = 0; n < k.length; n++) {
		let i = k[n] + r;
		if (i in e) return A[t] = i;
	}
	return t;
}
function ce(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && p(r) && n === r;
}
var j = "http://www.w3.org/1999/xlink";
function M(e, t, n, r, i, o = a(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(j, t.slice(6, t.length)) : e.setAttributeNS(j, t, n) : n == null || o && !u(n) ? e.removeAttribute(t) : e.setAttribute(t, o ? "" : f(n) ? String(n) : n);
}
function N(e, t, n, r, i) {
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
function P(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function F(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var I = /* @__PURE__ */ Symbol("_vei");
function L(e, t, n, r, i = null) {
	let a = e[I] || (e[I] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = B(t);
		r ? P(e, n, a[t] = W(r, i), s) : o && (F(e, n, o, s), a[t] = void 0);
	}
}
var R = /(Once|Passive|Capture)$/, z = /^on:?(?:Once|Passive|Capture)$/;
function B(e) {
	let t, n;
	for (; (n = e.match(R)) && !z.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : o(e.slice(2)), t];
}
var V = 0, H = /* @__PURE__ */ Promise.resolve(), U = () => V ||= (H.then(() => V = 0), Date.now());
function W(e, n) {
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
	return i.value = e, i.attached = U(), i;
}
var G = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, le = (e, t, n, r, a, o) => {
	let s = a === "svg";
	t === "class" ? C(e, r, s) : t === "style" ? oe(e, n, r) : ee(t) ? i(t) || L(e, t, n, r, o) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : ue(e, t, r, s)) ? (N(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || M(e, t, r, s, o, t !== "value")) : e._isVueCE && (de(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !p(r))) ? N(e, m(t), r, o, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), M(e, t, r, s));
};
function ue(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && G(t) && d(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return G(t) && p(n) ? !1 : t in e;
}
function de(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = m(t);
	return Array.isArray(n) ? n.some((e) => m(e) === r) : Object.keys(n).some((e) => m(e) === r);
}
var K = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return r(t) ? (e) => ne(t, e) : t;
};
function fe(e) {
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
var pe = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Y] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Y] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[J] = K(i);
		let a = r || i.props && i.props.type === "number";
		P(e, t ? "change" : "input", (t) => {
			t.target.composing || e[J](X(e.value, n, a));
		}), (n || a) && P(e, "change", () => {
			e.value = X(e.value, n, a);
		}), t || (P(e, "compositionstart", fe), P(e, "compositionend", q), P(e, "change", q));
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
}, me = {
	deep: !0,
	created(e, t, n) {
		e[J] = K(n), P(e, "change", () => {
			let t = e._modelValue, n = he(e), i = e.checked, a = e[J];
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
function he(e) {
	return "_value" in e ? e._value : e.value;
}
function Q(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var ge = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], _e = {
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
	exact: (e, t) => ge.some((n) => e[`${n}Key`] && !t.includes(n))
}, ve = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = _e[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, ye = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, be = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = o(n.key);
		if (t.some((e) => e === r || ye[e] === r)) return e(n);
	}));
}, $ = /* @__PURE__ */ c({ patchProp: le }, x), xe;
function Se() {
	return xe ||= e($);
}
var Ce = ((...e) => {
	let t = Se().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Te(e);
		if (!r) return;
		let i = t._component;
		d(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, we(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function we(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Te(e) {
	return p(e) ? document.querySelector(e) : e;
}
export { ve as a, be as i, me as n, pe as r, Ce as t };
