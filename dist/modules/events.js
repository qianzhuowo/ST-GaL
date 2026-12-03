// src/parse/directive-tags.ts
var e = [
	"scene",
	"char",
	"thought",
	"img"
], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
function r(e, t) {
	t ? n.add(e) : n.delete(e);
}
function i(e) {
	t.add(e.toLowerCase());
}
function a(e) {
	t.delete(e.toLowerCase());
}
var o = "[\\[［【]", s = "[:：]", c = `${o}\\s*igs\\s*-?\\s*`;
function l(e) {
	return RegExp(`${c}(${e})\\s*${s}([^\\]］】\\n]*)[\\]］】]?`, "gi");
}
function u(r) {
	let i = String(r ?? ""), a = [], o = l([
		...e,
		...n,
		...t
	].join("|")), s = 0, c;
	for (; c = o.exec(i);) {
		m(a, i.slice(s, c.index)), s = o.lastIndex;
		let e = (c[1] ?? "").toLowerCase(), n = (c[2] ?? "").trim();
		if (!t.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", r = ""] = f(n);
				a.push({
					kind: "scene",
					location: e,
					time: t,
					weather: r
				});
				break;
			}
			case "char":
			case "thought": {
				let t = p(n);
				t ? a.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : m(a, n);
				break;
			}
			case "img":
				n && a.push({
					kind: "image",
					ref: n
				});
				break;
			case "item": {
				let [e = "", t = "", ...r] = f(n), i = Number.parseInt(t.replace(/[^\d-]/g, ""), 10);
				e && a.push({
					kind: "item",
					name: e,
					count: Number.isFinite(i) && i > 0 ? i : 1,
					note: r.join("｜")
				});
				break;
			}
		}
	}
	return m(a, i.slice(s)), a;
}
function d(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		events: u(r)
	};
}
function f(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function p(e) {
	let t = f(e);
	if (t.length < 3) return null;
	let n = t[0] ?? "", r = t[1] ?? "";
	return n ? t.length === 3 ? {
		character: n,
		mood: r,
		outfit: "",
		text: t[2] ?? ""
	} : {
		character: n,
		mood: r,
		outfit: t[2] ?? "",
		text: t.slice(3).join("｜")
	} : null;
}
function m(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
// src/host/events.ts
var h = [
	"MESSAGE_RECEIVED",
	"MESSAGE_SENT",
	"MESSAGE_EDITED",
	"MESSAGE_UPDATED",
	"MESSAGE_DELETED",
	"MESSAGE_SWIPED",
	"CHAT_CHANGED",
	"GENERATION_ENDED",
	"STREAM_TOKEN_RECEIVED"
];
function g(e, t, n = 250) {
	let { eventSource: r, eventTypes: i } = e.ctx(), a = null, o = !1, s = () => {
		a ? o = !0 : (t(), a = setTimeout(() => {
			a = null, o && (o = !1, s());
		}, n));
	}, c = [];
	for (let e of h) {
		let t = i[e];
		if (!t) continue;
		let n = () => s();
		r.on(t, n), c.push([t, n]);
	}
	return () => {
		a && clearTimeout(a);
		for (let [e, t] of c) r.removeListener?.(e, t);
	};
}
export { i as a, d as i, r as n, a as o, u as r, g as t };
