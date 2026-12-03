var e = (e, t) => `${e}:${t}`;
function t() {
	return {
		version: 1,
		cg: {},
		modules: {}
	};
}
function n(e) {
	return typeof e?.imageId != "string" || !e.imageId ? null : {
		imageId: e.imageId,
		prompt: String(e.prompt ?? ""),
		seed: Number(e.seed) || 0,
		width: Number(e.width) || 0,
		height: Number(e.height) || 0,
		createdAt: Number(e.createdAt) || 0
	};
}
function r(e) {
	let r = t(), i = e && typeof e == "object" ? e : {};
	i.modules && typeof i.modules == "object" && !Array.isArray(i.modules) && (r.modules = JSON.parse(JSON.stringify(i.modules)));
	let a = i.cg && typeof i.cg == "object" ? i.cg : {};
	for (let [e, t] of Object.entries(a)) {
		if (!/^\d+:\d+$/.test(e) || !t || typeof t != "object") continue;
		let i = {};
		for (let [e, r] of Object.entries(t)) {
			let t = n(r);
			if (!t) continue;
			let a = (Array.isArray(r.history) ? r.history : []).map(n).filter((e) => e !== null && e.imageId !== t.imageId).slice(0, 5);
			i[e] = {
				...t,
				history: a
			};
		}
		Object.keys(i).length && (r.cg[e] = i);
	}
	return r;
}
var i = ({ history: e, ...t }) => t;
function a(e, t, n, r, a = 400) {
	let o = e.cg[t]?.[n], c = [], l = [];
	if (o) {
		l = o.imageId === r.imageId ? o.history : [i(o), ...o.history], l = l.filter((e) => e.imageId !== r.imageId);
		for (let e of l.splice(5)) c.push(e.imageId);
	}
	e.cg[t] = {
		...e.cg[t] ?? {},
		[n]: {
			...r,
			history: l
		}
	};
	let u = [];
	for (let [t, n] of Object.entries(e.cg)) for (let [e, r] of Object.entries(n)) u.push({
		key: t,
		slot: e,
		at: r.createdAt,
		entry: r
	});
	if (u.length > a) {
		u.sort((e, t) => e.at - t.at);
		for (let t of u.slice(0, u.length - a)) s(e, t.key, t.slot).forEach((e) => c.push(e));
	}
	return c;
}
function o(e, t, n, r) {
	let a = e.cg[t]?.[n], o = a?.history.find((e) => e.imageId === r);
	if (!a || !o) return !1;
	let s = [i(a), ...a.history.filter((e) => e.imageId !== r)];
	return e.cg[t][n] = {
		...o,
		history: s
	}, !0;
}
function s(e, t, n) {
	let r = e.cg[t]?.[n];
	return r ? (delete e.cg[t][n], Object.keys(e.cg[t]).length || delete e.cg[t], [r.imageId, ...r.history.map((e) => e.imageId)]) : [];
}
function c(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of Object.values(e.cg)) for (let e of Object.values(n)) t.add(e.imageId), e.history.forEach((e) => t.add(e.imageId));
	return t;
}
function l(e) {
	let t = e.ctx().chatMetadata;
	return t.extensions && typeof t.extensions == "object" || (t.extensions = {}), t.extensions;
}
function u(e) {
	return r(l(e).stgal);
}
async function d(e, t, n) {
	let r = e.ctx();
	if (String(r.getCurrentChatId?.() ?? "") !== t) throw Error("聊天已切换，放弃写入");
	let i = u(e);
	n(i), l(e).stgal = i, await r.saveMetadata();
	let a = u(e);
	if (JSON.stringify(a) !== JSON.stringify(i)) throw Error("聊天状态保存后读回不一致");
	return a;
}
export { s as a, c as i, a as n, o, u as r, d as s, e as t };
