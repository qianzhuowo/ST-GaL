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
function u(e) {
	return d(e).events;
}
function d(r) {
	let i, a = String(r ?? "").replace(/<status\s*>((?:(?!<status\s*>)[\s\S])*?)<\/status\s*>/gi, (e, t) => {
		let n = t.trim().replace(/^```(?:[\w+-]*[ \t]*\r?\n)?([\s\S]*?)```$/, "$1").trim();
		return n && (i = n), "";
	}), o = [], s = l([
		...e,
		...n,
		...t
	].join("|")), c = 0, u;
	for (; u = s.exec(a);) {
		g(o, a.slice(c, u.index)), c = s.lastIndex;
		let e = (u[1] ?? "").toLowerCase(), n = (u[2] ?? "").trim();
		if (!t.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", r = ""] = p(n);
				o.push({
					kind: "scene",
					location: e,
					time: t,
					weather: r
				});
				break;
			}
			case "char":
			case "thought": {
				let t = h(n);
				t ? o.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : g(o, n);
				break;
			}
			case "img":
				n && o.push({
					kind: "image",
					ref: n
				});
				break;
			case "choice": {
				let e = m(p(n));
				e.length && o.push({
					kind: "choice",
					options: e
				});
				break;
			}
			case "item": {
				let [e = "", t = "", ...r] = p(n), i = Number.parseInt(t.replace(/[^\d-]/g, ""), 10);
				e && o.push({
					kind: "item",
					name: e,
					count: Number.isFinite(i) && i > 0 ? i : 1,
					note: r.join("｜")
				});
				break;
			}
			case "bgm":
				n && o.push({
					kind: "bgm",
					track: n
				});
				break;
			case "challenge": {
				let [e = "", t = "", r = ""] = p(n);
				e && o.push({
					kind: "challenge",
					event: e.slice(0, 40),
					domain: t.slice(0, 20),
					difficulty: r.slice(0, 12)
				});
				break;
			}
			case "mahjong": o.push({
				kind: "mahjong",
				opponents: p(n).filter(Boolean).slice(0, 3).map((e) => e.slice(0, 20))
			});
		}
	}
	return g(o, a.slice(c)), {
		events: o,
		cardStatus: i
	};
}
function f(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		...d(r)
	};
}
function p(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function m(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e = r.replace(/^\s*(?:[（(]\d{1,2}[）)]|\d{1,2}[.、)．]|(?:选项|选择)\s*\d{0,2}\s*[:：]|[-*•])\s*/, "").replace(/\s+/g, " ").trim();
		if (!e || [...e].length > 80) continue;
		let i = e.toLowerCase();
		if (!n.has(i) && (n.add(i), t.push(e), t.length >= 8)) break;
	}
	return t;
}
function h(e) {
	let t = p(e);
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
function g(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
export { i as a, f as i, r as n, a as o, u as r, m as t };
