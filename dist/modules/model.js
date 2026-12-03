// src/modules/state/model.ts
var e = {
	好感: "favor",
	好感度: "favor",
	favor: "favor",
	affection: "favor",
	服装: "outfit",
	衣服: "outfit",
	outfit: "outfit",
	心情: "mood",
	情绪: "mood",
	mood: "mood"
}, t = /[[［【]\s*igs\s*-?\s*state\s*[:：]([^\]］】\n]*)[\]］】]?/gi, n = /^(.+?)\s*([+＋\-－=＝:：])\s*(.*)$/;
function r() {
	return {
		version: 1,
		floors: {},
		manual: {},
		swipes: {}
	};
}
var i = (e) => Math.max(-100, Math.min(100, Math.round(e)));
function a(t, r) {
	let a = n.exec(r.trim());
	if (!a) return null;
	let o = e[a[1].trim().toLowerCase()];
	if (!o) return null;
	let s = a[2].replace("＋", "+").replace("－", "-").replace(/[＝:：]/, "="), c = a[3].trim();
	if (o === "favor") {
		let e = Number.parseInt(c.replace("－", "-"), 10);
		return Number.isFinite(e) ? s === "=" ? {
			name: t,
			field: o,
			op: "set",
			value: i(e)
		} : {
			name: t,
			field: o,
			op: "add",
			value: s === "-" ? -Math.abs(e) : e
		} : null;
	}
	return s !== "=" || !c ? null : {
		name: t,
		field: o,
		op: "set",
		value: c.slice(0, 40)
	};
}
function o(e) {
	let n = [];
	for (let r of String(e ?? "").matchAll(t)) {
		let [e = "", ...t] = (r[1] ?? "").split(/[|｜]/).map((e) => e.trim());
		if (e) for (let r of t) {
			let t = a(e.slice(0, 40), r);
			t && n.push(t);
		}
	}
	return n;
}
function s(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) {
		let e = typeof n?.name == "string" ? n.name.slice(0, 40) : "", r = n?.field;
		if (e && [
			"favor",
			"outfit",
			"mood"
		].includes(r)) {
			if (r === "favor") {
				let i = Number(n.value);
				if (!Number.isFinite(i)) continue;
				t.push({
					name: e,
					field: r,
					op: n.op === "add" ? "add" : "set",
					value: Math.round(i)
				});
			} else typeof n.value == "string" && n.value && t.push({
				name: e,
				field: r,
				op: "set",
				value: n.value.slice(0, 40)
			});
		}
	}
	return t;
}
var c = (e, t = 0) => {
	let n = Number(e);
	return Number.isInteger(n) && n >= 0 ? n : t;
};
function l(e) {
	let t = r(), n = e && typeof e == "object" ? e : {};
	for (let [e, r] of Object.entries(n.floors ?? {})) {
		let n = s(r?.changes);
		/^\d+$/.test(e) && n.length && (t.floors[e] = {
			swipe: c(r?.swipe),
			changes: n
		});
	}
	for (let [e, r] of Object.entries(n.manual ?? {})) {
		if (!/^\d+$/.test(e) || !Array.isArray(r)) continue;
		let i = s(r), a = i.length ? [{
			swipe: t.floors[e]?.swipe ?? c(n.swipes?.[e]),
			changes: i
		}] : r.map((e) => ({
			swipe: c(e?.swipe),
			changes: s(e?.changes)
		})).filter((e) => e.changes.length);
		a.length && (t.manual[e] = a, t.swipes[e] = c(n.swipes?.[e], a[a.length - 1].swipe));
	}
	return t;
}
var u = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function d(e, t, n) {
	let r = !1;
	for (let n of t) {
		if (n.missing) continue;
		let t = String(n.index), i = o(n.text), a = e.floors[t];
		i.length ? a && a.swipe === n.swipeId && u(a.changes, i) || (e.floors[t] = {
			swipe: n.swipeId,
			changes: i
		}, r = !0) : a && (delete e.floors[t], r = !0), e.manual[t] && e.swipes[t] !== n.swipeId && (e.swipes[t] = n.swipeId, r = !0);
	}
	for (let t of [
		e.floors,
		e.manual,
		e.swipes
	]) for (let e of Object.keys(t)) Number(e) >= n && (delete t[e], r = !0);
	return r;
}
function f(e, t) {
	let n = e[t.name] ??= {
		favor: 0,
		outfit: "",
		mood: ""
	};
	t.field === "favor" ? n.favor = i(t.op === "add" ? n.favor + Number(t.value) : Number(t.value)) : n[t.field] = String(t.value);
}
function p(e, t) {
	let n = e.manual[t] ?? [], r = e.swipes[t];
	return r === void 0 ? n : n.filter((e) => e.swipe === r);
}
function m(e) {
	let t = {}, n = [.../* @__PURE__ */ new Set([...Object.keys(e.floors), ...Object.keys(e.manual)])].map(Number).sort((e, t) => e - t);
	for (let r of n) {
		for (let n of e.floors[r]?.changes ?? []) f(t, n);
		for (let n of p(e, String(r))) for (let e of n.changes) f(t, e);
	}
	return t;
}
function h(e, t, n, r, a) {
	let o = m(e)[r] ?? {
		favor: 0,
		outfit: "",
		mood: ""
	}, s = [];
	a.favor !== void 0 && Number.isFinite(a.favor) && i(a.favor) !== o.favor && s.push({
		name: r,
		field: "favor",
		op: "set",
		value: i(a.favor)
	});
	for (let e of ["outfit", "mood"]) {
		let t = a[e]?.trim().slice(0, 40);
		t !== void 0 && t && t !== o[e] && s.push({
			name: r,
			field: e,
			op: "set",
			value: t
		});
	}
	if (!s.length) return !1;
	let l = String(Math.max(0, t)), u = c(n);
	return e.swipes[l] = u, e.manual[l] = [...e.manual[l] ?? [], {
		swipe: u,
		changes: s
	}], !0;
}
function g(e) {
	return e <= -60 ? "敌视" : e <= -20 ? "冷淡" : e < 20 ? "普通" : e < 50 ? "友好" : e < 80 ? "亲密" : "深爱";
}
var _ = "【角色状态】角色的好感、服装或心情发生变化时，在正文中写 [igs-state:角色名|好感+3|服装=校服|心情=害羞]：好感为 -100 到 100 的整数，可写 +n、-n 或 =n；只写有变化的项。";
function v(e) {
	let t = Object.entries(e).map(([e, t]) => {
		let n = [`好感 ${t.favor}（${g(t.favor)}）`];
		return t.outfit && n.push(`服装 ${t.outfit}`), t.mood && n.push(`心情 ${t.mood}`), `- ${e}：${n.join("；")}`;
	});
	return t.length ? `${_}\n当前状态：\n${t.join("\n")}` : _;
}
export { g as a, d as c, v as i, h as n, m as o, r, l as s, p as t };
