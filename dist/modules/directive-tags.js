// src/parse/directive-tags.ts
var e = [
	"scene",
	"char",
	"thought",
	"img",
	"choice"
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
		h(a, i.slice(s, c.index)), s = o.lastIndex;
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
				let t = m(n);
				t ? a.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : h(a, n);
				break;
			}
			case "img":
				n && a.push({
					kind: "image",
					ref: n
				});
				break;
			case "choice": {
				let e = p(f(n));
				e.length && a.push({
					kind: "choice",
					options: e
				});
				break;
			}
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
			case "bgm":
				n && a.push({
					kind: "bgm",
					track: n
				});
				break;
			case "challenge": {
				let [e = "", t = "", r = ""] = f(n);
				e && a.push({
					kind: "challenge",
					event: e.slice(0, 40),
					domain: t.slice(0, 20),
					difficulty: r.slice(0, 12)
				});
				break;
			}
			case "mahjong": a.push({
				kind: "mahjong",
				opponents: f(n).filter(Boolean).slice(0, 3).map((e) => e.slice(0, 20))
			});
		}
	}
	return h(a, i.slice(s)), a;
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
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e = r.replace(/^\s*(?:[（(]\d{1,2}[）)]|\d{1,2}[.、)．]|(?:选项|选择)\s*\d{0,2}\s*[:：]|[-*•])\s*/, "").replace(/\s+/g, " ").trim();
		if (!e || [...e].length > 80) continue;
		let i = e.toLowerCase();
		if (!n.has(i) && (n.add(i), t.push(e), t.length >= 8)) break;
	}
	return t;
}
function m(e) {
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
function h(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
export { i as a, d as i, r as n, a as o, u as r, p as t };
