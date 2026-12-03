// src/host/chat.ts
function e(e, t) {
	let n = Number(e?.swipe_id);
	return {
		index: t,
		name: String(e?.name ?? ""),
		isUser: !!e?.is_user,
		isSystem: !!e?.is_system,
		text: String(e?.mes ?? ""),
		swipeId: Number.isInteger(n) && n >= 0 ? n : 0,
		missing: !e
	};
}
async function t(t) {
	let r = t.ctx().chat;
	return t.kind === "tauritavern" && r.some((e) => e == null) ? n(t, r.length) : r.map((t, n) => e(t, n));
}
async function n(t, n) {
	let r = t.tt?.api?.chat;
	if (!r) return t.ctx().chat.map((t, n) => e(t, n));
	let i = r.current.handle(), a = Array(n), o = await i.history.tail({ limit: 200 });
	for (; o.messages.forEach((t, n) => {
		let r = o.startIndex + n;
		a[r] = e(t, r);
	}), o.hasMoreBefore;) o = await i.history.before(o, { limit: 200 });
	for (let t = 0; t < a.length; t++) a[t] || (a[t] = e(null, t));
	return a;
}
// src/parse/directive-tags.ts
var r = [
	"scene",
	"char",
	"thought",
	"img"
], i = /* @__PURE__ */ new Set();
function a(e) {
	i.add(e.toLowerCase());
}
function o(e) {
	i.delete(e.toLowerCase());
}
var s = "[\\[［【]", c = "[:：]", l = `${s}\\s*igs\\s*-?\\s*`;
function u(e) {
	return RegExp(`${l}(${e})\\s*${c}([^\\]］】\\n]*)[\\]］】]?`, "gi");
}
function d(e) {
	let t = String(e ?? ""), n = [], a = u([...r, ...i].join("|")), o = 0, s;
	for (; s = a.exec(t);) {
		h(n, t.slice(o, s.index)), o = a.lastIndex;
		let e = (s[1] ?? "").toLowerCase(), r = (s[2] ?? "").trim();
		if (!i.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", i = ""] = p(r);
				n.push({
					kind: "scene",
					location: e,
					time: t,
					weather: i
				});
				break;
			}
			case "char":
			case "thought": {
				let t = m(r);
				t ? n.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : h(n, r);
				break;
			}
			case "img": r && n.push({
				kind: "image",
				ref: r
			});
		}
	}
	return h(n, t.slice(o)), n;
}
function f(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		events: d(r)
	};
}
function p(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function m(e) {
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
function h(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
var g = (e, t) => `${e}:${t}`;
function _() {
	return {
		version: 1,
		cg: {},
		modules: {}
	};
}
function v(e) {
	let t = _(), n = e && typeof e == "object" ? e : {};
	n.modules && typeof n.modules == "object" && !Array.isArray(n.modules) && (t.modules = JSON.parse(JSON.stringify(n.modules)));
	let r = n.cg && typeof n.cg == "object" ? n.cg : {};
	for (let [e, n] of Object.entries(r)) {
		if (!/^\d+:\d+$/.test(e) || !n || typeof n != "object") continue;
		let r = {};
		for (let [e, t] of Object.entries(n)) typeof t?.imageId == "string" && t.imageId && (r[e] = {
			imageId: t.imageId,
			prompt: String(t.prompt ?? ""),
			seed: Number(t.seed) || 0,
			width: Number(t.width) || 0,
			height: Number(t.height) || 0,
			createdAt: Number(t.createdAt) || 0
		});
		Object.keys(r).length && (t.cg[e] = r);
	}
	return t;
}
function y(e, t, n, r, i = 400) {
	let a = e.cg[t]?.[n]?.imageId;
	e.cg[t] = {
		...e.cg[t] ?? {},
		[n]: r
	};
	let o = [];
	for (let [t, n] of Object.entries(e.cg)) for (let [e, r] of Object.entries(n)) o.push({
		key: t,
		slot: e,
		at: r.createdAt,
		id: r.imageId
	});
	let s = a && a !== r.imageId ? [a] : [];
	if (o.length > i) {
		o.sort((e, t) => e.at - t.at);
		for (let t of o.slice(0, o.length - i)) delete e.cg[t.key][t.slot], Object.keys(e.cg[t.key]).length || delete e.cg[t.key], s.push(t.id);
	}
	return s;
}
function b(e) {
	let t = e.ctx().chatMetadata;
	return t.extensions && typeof t.extensions == "object" || (t.extensions = {}), t.extensions;
}
function x(e) {
	return v(b(e).stgal);
}
async function S(e, t, n) {
	let r = e.ctx();
	if (String(r.getCurrentChatId?.() ?? "") !== t) throw Error("聊天已切换，放弃写入");
	let i = x(e);
	n(i), b(e).stgal = i, await r.saveMetadata();
	let a = x(e);
	if (JSON.stringify(a) !== JSON.stringify(i)) throw Error("聊天状态保存后读回不一致");
	return a;
}
// src/state/character-hook.ts
var C = null;
function w(e) {
	C = e;
}
function T(e) {
	return C?.(e) ?? "";
}
// src/host/events.ts
var E = [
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
function D(e, t, n = 250) {
	let { eventSource: r, eventTypes: i } = e.ctx(), a = null, o = !1, s = () => {
		a ? o = !0 : (t(), a = setTimeout(() => {
			a = null, o && (o = !1, s());
		}, n));
	}, c = [];
	for (let e of E) {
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
export { y as a, f as c, t as d, g as i, a as l, w as n, x as o, T as r, S as s, D as t, o as u };
