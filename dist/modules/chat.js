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
		missing: !e,
		sendDate: e?.send_date == null ? "" : String(e.send_date)
	};
}
async function t(t) {
	let n = t.ctx().chat;
	return t.kind === "tauritavern" && n.some((e) => e == null) ? i(t, n.length) : n.map((t, n) => e(t, n));
}
function n(e) {
	let t = e.ctx();
	return String(t.getCurrentChatId?.() ?? "");
}
function r(e) {
	let t = e.ctx().streamingProcessor;
	if (!t || t.isFinished) return -1;
	let n = Number(t.messageId);
	return Number.isInteger(n) && n >= 0 ? n : -1;
}
async function i(t, n) {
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
export { t as n, r, n as t };
