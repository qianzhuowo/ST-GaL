import { D as e } from "./runtime-dom.esm-bundler.js";
import { h as t } from "./reactivity.esm-bundler.js";
// src/ui/window/orientation.ts
var n = {
	auto: "跟随设备",
	landscape: "横屏",
	portrait: "竖屏"
}, r;
function i(e, i, a) {
	let o = t("auto"), s;
	function c(e) {
		try {
			e.unlock();
		} catch {
			a("无法解除屏幕方向锁，请检查设备方向设置");
		}
	}
	function l() {
		let e = s;
		s = void 0, e && r === e && (r = void 0, c(e.api));
	}
	async function u() {
		l();
		let t = o.value;
		if (t === "auto" || !e()) return;
		let u = window.screen?.orientation;
		if (typeof u?.lock != "function" || typeof u.unlock != "function") {
			o.value = "auto", a("当前环境不支持锁定屏幕方向，继续跟随设备");
			return;
		}
		let d = { api: u };
		r = s = d;
		try {
			await u.lock(t), r === d && !e() ? l() : r || i() && !e() || c(u);
		} catch {
			if (r !== d || (r = s = void 0, !e())) return;
			o.value = "auto", a(`无法锁定${n[t]}，继续跟随设备`);
		}
	}
	function d(t) {
		Object.hasOwn(n, t) && e() && (o.value = t, a(""), u());
	}
	return {
		direction: o,
		choose: d,
		apply: u,
		release: l
	};
}
// src/ui/window/fullscreen.ts
function a(e = document) {
	let t = e;
	return t.fullscreenElement ?? t.webkitFullscreenElement ?? null;
}
function o(e = document) {
	let t = e, n = e.documentElement;
	return !!((t.fullscreenEnabled ?? t.webkitFullscreenEnabled ?? !1) && n && (typeof n.requestFullscreen == "function" || typeof n.webkitRequestFullscreen == "function"));
}
async function s(e) {
	let t = e, n = t.requestFullscreen ?? t.webkitRequestFullscreen;
	if (!n) throw Error("不支持原生全屏");
	await n.call(t);
}
async function c(e = document) {
	let t = e;
	if (!a(e)) return Promise.resolve();
	let n = t.exitFullscreen ?? t.webkitExitFullscreen;
	if (!n) throw Error("不支持退出全屏");
	await n.call(t);
}
function l(n) {
	let r = o(), l = t(!1), u = t(""), d, f = !1, p = 0;
	function m(e) {
		f || (window.clearTimeout(d), u.value = e, e && (d = window.setTimeout(() => {
			u.value = "";
		}, 4e3)));
	}
	let h = () => !!a() && a() === n(), g = i(h, a, m), _ = () => {
		let e = h();
		l.value !== e && (p++, l.value = e, m(""), e ? g.apply() : g.release());
	};
	document.addEventListener("fullscreenchange", _), document.addEventListener("webkitfullscreenchange", _), _(), e(() => {
		f = !0, window.clearTimeout(d), document.removeEventListener("fullscreenchange", _), document.removeEventListener("webkitfullscreenchange", _), g.release(), v();
	});
	function v() {
		if (!h()) return;
		let e = ++p;
		c().catch(() => {
			e === p && h() && m("退出全屏失败，请使用系统返回或 Esc");
		});
	}
	function y() {
		let e = n();
		if (!e || !r) return;
		if (h()) return v();
		let t = ++p;
		s(e).catch(() => {
			t === p && !h() && m("无法进入全屏，请检查浏览器或宿主权限");
		});
	}
	return {
		supported: r,
		active: l,
		notice: u,
		orientation: g,
		toggle: y,
		exit: v
	};
}
function u(e = document) {
	return a(e) ?? e.body;
}
export { l as n, n as r, u as t };
