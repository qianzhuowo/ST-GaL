// src/parse/directive-tags.ts
var e = [
	"scene",
	"char",
	"thought",
	"img"
], t = /* @__PURE__ */ new Set();
function n(e) {
	t.add(e.toLowerCase());
}
function r(e) {
	t.delete(e.toLowerCase());
}
var i = "[\\[［【]", a = "[:：]", o = `${i}\\s*igs\\s*-?\\s*`;
function s(e) {
	return RegExp(`${o}(${e})\\s*${a}([^\\]］】\\n]*)[\\]］】]?`, "gi");
}
function c(n) {
	let r = String(n ?? ""), i = [], a = s([...e, ...t].join("|")), o = 0, c;
	for (; c = a.exec(r);) {
		f(i, r.slice(o, c.index)), o = a.lastIndex;
		let e = (c[1] ?? "").toLowerCase(), n = (c[2] ?? "").trim();
		if (!t.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", r = ""] = u(n);
				i.push({
					kind: "scene",
					location: e,
					time: t,
					weather: r
				});
				break;
			}
			case "char":
			case "thought": {
				let t = d(n);
				t ? i.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : f(i, n);
				break;
			}
			case "img": n && i.push({
				kind: "image",
				ref: n
			});
		}
	}
	return f(i, r.slice(o)), i;
}
function l(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		events: c(r)
	};
}
function u(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function d(e) {
	let t = u(e);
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
function f(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
// src/host/events.ts
var p = [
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
function m(e, t, n = 250) {
	let { eventSource: r, eventTypes: i } = e.ctx(), a = null, o = !1, s = () => {
		a ? o = !0 : (t(), a = setTimeout(() => {
			a = null, o && (o = !1, s());
		}, n));
	}, c = [];
	for (let e of p) {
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
export { r as i, l as n, n as r, m as t };
