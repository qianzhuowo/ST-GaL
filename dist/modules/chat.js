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
export { t };
