// src/host/events.ts
var e = [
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
function t(t, n, r = 250) {
	let { eventSource: i, eventTypes: a } = t.ctx(), o = null, s = !1, c = () => {
		o ? s = !0 : (n(), o = setTimeout(() => {
			o = null, s && (s = !1, c());
		}, r));
	}, l = [];
	for (let t of e) {
		let e = a[t];
		if (!e) continue;
		let n = () => c();
		i.on(e, n), l.push([e, n]);
	}
	return () => {
		o && clearTimeout(o);
		for (let [e, t] of l) i.removeListener?.(e, t);
	};
}
export { t };
