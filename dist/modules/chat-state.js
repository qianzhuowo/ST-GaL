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
var r = (e, t) => `${e}:${t}`;
function i() {
	return {
		version: 1,
		cg: {},
		modules: {}
	};
}
function a(e) {
	return typeof e?.imageId != "string" || !e.imageId ? null : {
		imageId: e.imageId,
		prompt: String(e.prompt ?? ""),
		seed: Number(e.seed) || 0,
		width: Number(e.width) || 0,
		height: Number(e.height) || 0,
		createdAt: Number(e.createdAt) || 0
	};
}
function o(e) {
	let t = i(), n = e && typeof e == "object" ? e : {};
	n.modules && typeof n.modules == "object" && !Array.isArray(n.modules) && (t.modules = JSON.parse(JSON.stringify(n.modules)));
	let r = n.cg && typeof n.cg == "object" ? n.cg : {};
	for (let [e, n] of Object.entries(r)) {
		if (!/^\d+:\d+$/.test(e) || !n || typeof n != "object") continue;
		let r = {};
		for (let [e, t] of Object.entries(n)) {
			let n = a(t);
			if (!n) continue;
			let i = (Array.isArray(t.history) ? t.history : []).map(a).filter((e) => e !== null && e.imageId !== n.imageId).slice(0, 5);
			r[e] = {
				...n,
				history: i
			};
		}
		Object.keys(r).length && (t.cg[e] = r);
	}
	return t;
}
var s = ({ history: e, ...t }) => t;
function c(e, t, n, r, i = 400) {
	let a = e.cg[t]?.[n], o = [], c = [];
	if (a) {
		c = a.imageId === r.imageId ? a.history : [s(a), ...a.history], c = c.filter((e) => e.imageId !== r.imageId);
		for (let e of c.splice(5)) o.push(e.imageId);
	}
	e.cg[t] = {
		...e.cg[t] ?? {},
		[n]: {
			...r,
			history: c
		}
	};
	let l = [];
	for (let [t, n] of Object.entries(e.cg)) for (let [e, r] of Object.entries(n)) l.push({
		key: t,
		slot: e,
		at: r.createdAt,
		entry: r
	});
	if (l.length > i) {
		l.sort((e, t) => e.at - t.at);
		for (let t of l.slice(0, l.length - i)) u(e, t.key, t.slot).forEach((e) => o.push(e));
	}
	return o;
}
function l(e, t, n, r) {
	let i = e.cg[t]?.[n], a = i?.history.find((e) => e.imageId === r);
	if (!i || !a) return !1;
	let o = [s(i), ...i.history.filter((e) => e.imageId !== r)];
	return e.cg[t][n] = {
		...a,
		history: o
	}, !0;
}
function u(e, t, n) {
	let r = e.cg[t]?.[n];
	return r ? (delete e.cg[t][n], Object.keys(e.cg[t]).length || delete e.cg[t], [r.imageId, ...r.history.map((e) => e.imageId)]) : [];
}
function d(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of Object.values(e.cg)) for (let e of Object.values(n)) t.add(e.imageId), e.history.forEach((e) => t.add(e.imageId));
	return t;
}
function f(e) {
	let t = e.ctx().chatMetadata;
	return t.extensions && typeof t.extensions == "object" || (t.extensions = {}), t.extensions;
}
function p(e) {
	return o(f(e).stgal);
}
async function m(e, t, n) {
	let r = e.ctx();
	if (String(r.getCurrentChatId?.() ?? "") !== t) throw Error("聊天已切换，放弃写入");
	let i = p(e);
	n(i), f(e).stgal = i, await r.saveMetadata();
	let a = p(e);
	if (JSON.stringify(a) !== JSON.stringify(i)) throw Error("聊天状态保存后读回不一致");
	return a;
}
export { u as a, t as c, d as i, c as n, l as o, p as r, m as s, r as t };
