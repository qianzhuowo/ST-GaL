import { d as e, l as t, n, o as r, s as i, t as a, u as o } from "./events.js";
// src/modules/state/model.ts
var s = -100, c = 40, l = 40, u = {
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
}, d = /[[［【]\s*igs\s*-?\s*state\s*[:：]([^\]］】\n]*)[\]］】]?/gi, f = /^(.+?)\s*([+＋\-－=＝:：])\s*(.*)$/;
function p() {
	return {
		version: 1,
		floors: {},
		manual: {}
	};
}
var m = (e) => Math.max(s, Math.min(100, Math.round(e)));
function h(e, t) {
	let n = f.exec(t.trim());
	if (!n) return null;
	let r = u[n[1].trim().toLowerCase()];
	if (!r) return null;
	let i = n[2].replace("＋", "+").replace("－", "-").replace(/[＝:：]/, "="), a = n[3].trim();
	if (r === "favor") {
		let t = Number.parseInt(a.replace("－", "-"), 10);
		return Number.isFinite(t) ? i === "=" ? {
			name: e,
			field: r,
			op: "set",
			value: m(t)
		} : {
			name: e,
			field: r,
			op: "add",
			value: i === "-" ? -Math.abs(t) : t
		} : null;
	}
	return i !== "=" || !a ? null : {
		name: e,
		field: r,
		op: "set",
		value: a.slice(0, c)
	};
}
function g(e) {
	let t = [];
	for (let n of String(e ?? "").matchAll(d)) {
		let [e = "", ...r] = (n[1] ?? "").split(/[|｜]/).map((e) => e.trim());
		if (e) for (let n of r) {
			let r = h(e.slice(0, l), n);
			r && t.push(r);
		}
	}
	return t;
}
function _(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) {
		let e = typeof n?.name == "string" ? n.name.slice(0, l) : "", r = n?.field;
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
				value: n.value.slice(0, c)
			});
		}
	}
	return t;
}
function v(e) {
	let t = p(), n = e && typeof e == "object" ? e : {};
	for (let [e, r] of Object.entries(n.floors ?? {})) {
		let n = _(r?.changes), i = Number(r?.swipe);
		/^\d+$/.test(e) && n.length && (t.floors[e] = {
			swipe: Number.isInteger(i) && i >= 0 ? i : 0,
			changes: n
		});
	}
	for (let [e, r] of Object.entries(n.manual ?? {})) {
		let n = _(r);
		/^\d+$/.test(e) && n.length && (t.manual[e] = n);
	}
	return t;
}
var y = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function b(e, t, n) {
	let r = !1;
	for (let n of t) {
		if (n.missing) continue;
		let t = String(n.index), i = g(n.text), a = e.floors[t];
		i.length ? a && a.swipe === n.swipeId && y(a.changes, i) || (e.floors[t] = {
			swipe: n.swipeId,
			changes: i
		}, r = !0) : a && (delete e.floors[t], r = !0);
	}
	for (let t of [e.floors, e.manual]) for (let e of Object.keys(t)) Number(e) >= n && (delete t[e], r = !0);
	return r;
}
function x(e, t) {
	let n = e[t.name] ??= {
		favor: 0,
		outfit: "",
		mood: ""
	};
	t.field === "favor" ? n.favor = m(t.op === "add" ? n.favor + Number(t.value) : Number(t.value)) : n[t.field] = String(t.value);
}
function S(e) {
	let t = {}, n = [.../* @__PURE__ */ new Set([...Object.keys(e.floors), ...Object.keys(e.manual)])].map(Number).sort((e, t) => e - t);
	for (let r of n) {
		for (let n of e.floors[r]?.changes ?? []) x(t, n);
		for (let n of e.manual[r] ?? []) x(t, n);
	}
	return t;
}
function C(e, t, n, r) {
	let i = S(e)[n] ?? {
		favor: 0,
		outfit: "",
		mood: ""
	}, a = [];
	r.favor !== void 0 && Number.isFinite(r.favor) && m(r.favor) !== i.favor && a.push({
		name: n,
		field: "favor",
		op: "set",
		value: m(r.favor)
	});
	for (let e of ["outfit", "mood"]) {
		let t = r[e]?.trim().slice(0, c);
		t !== void 0 && t && t !== i[e] && a.push({
			name: n,
			field: e,
			op: "set",
			value: t
		});
	}
	if (!a.length) return !1;
	let o = String(Math.max(0, t));
	return e.manual[o] = [...e.manual[o] ?? [], ...a], !0;
}
function w(e) {
	return e <= -60 ? "敌视" : e <= -20 ? "冷淡" : e < 20 ? "普通" : e < 50 ? "友好" : e < 80 ? "亲密" : "深爱";
}
var T = "【角色状态】角色的好感、服装或心情发生变化时，在正文中写 [igs-state:角色名|好感+3|服装=校服|心情=害羞]：好感为 -100 到 100 的整数，可写 +n、-n 或 =n；只写有变化的项。";
function E(e) {
	let t = Object.entries(e).map(([e, t]) => {
		let n = [`好感 ${t.favor}（${w(t.favor)}）`];
		return t.outfit && n.push(`服装 ${t.outfit}`), t.mood && n.push(`心情 ${t.mood}`), `- ${e}：${n.join("；")}`;
	});
	return t.length ? `${T}\n当前状态：\n${t.join("\n")}` : T;
}
// src/modules/state/index.ts
var D = "ST-GaL-state", O = 1, k = 0, A = 1500, j = null, M = null, N = p(), P = {}, F = "", I = 0, L = null, R = Promise.resolve(), z = (e) => String(e.ctx().getCurrentChatId?.() ?? "");
function B(e, t) {
	let n = e.ctx();
	if (typeof n.setExtensionPrompt != "function") return;
	let r = j?.settings.prompt.depth ?? 1;
	n.setExtensionPrompt(D, t, O, r, !1, k);
}
function V(e) {
	L && clearTimeout(L);
	let t = F;
	L = setTimeout(() => {
		L = null, H(e, t);
	}, A);
}
async function H(e, t) {
	if (!t || t !== F) return;
	let n = JSON.parse(JSON.stringify(N));
	try {
		await i(e, t, (e) => {
			e.modules.state = n;
		});
	} catch (e) {
		console.warn("[ST-GaL] 角色状态保存失败", e), U("error", `角色状态保存失败：${e?.message ?? e}`);
	}
}
function U(e, t) {
	let n = globalThis.toastr;
	n?.[e] && n[e](t, "ST-GaL");
}
function W() {
	return R = R.then(G, G), R;
}
async function G() {
	if (!j) return;
	let { host: t } = j, n = z(t);
	if (n !== F && (L &&= (clearTimeout(L), null), F = n, N = v(r(t).modules.state)), !n) {
		P = {}, I = 0, B(t, ""), J();
		return;
	}
	let i = await e(t);
	j && z(t) === n && (I = i.length, b(N, i, i.length) && V(t), P = S(N), B(t, E(P)), J());
}
var K = (e) => e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
function q() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"state-panel\"]");
}
function J() {
	let e = q();
	if (!e) return;
	if (!j) {
		e.innerHTML = "";
		return;
	}
	let t = Object.keys(P), n = t.map((e) => {
		let t = P[e], n = K(e);
		return `<tr data-stgal-state-row="${n}">
                <td>${n}</td>
                <td><input type="number" class="text_pole" min="-100" max="100" data-field="favor" value="${t.favor}"> <small>${w(t.favor)}</small></td>
                <td><input type="text" class="text_pole" data-field="outfit" value="${K(t.outfit)}" placeholder="未指定"></td>
                <td><input type="text" class="text_pole" data-field="mood" value="${K(t.mood)}" placeholder="未指定"></td>
            </tr>`;
	}).join(""), r = Object.values(N.manual).reduce((e, t) => e + t.length, 0);
	e.innerHTML = `
        <b>角色状态（本聊天）</b>
        ${t.length ? `<table class="stgal-state-table"><thead><tr><th>角色</th><th>好感</th><th>服装</th><th>心情</th></tr></thead><tbody>${n}</tbody></table>` : "<small data-stgal-state-empty>还没有角色状态。AI 在正文里写 [igs-state:角色名|好感+3|服装=校服|心情=害羞] 后会出现在这里。</small>"}
        <div class="stgal-settings-actions">
            <button type="button" class="menu_button" data-stgal-state="undo-manual" ${r ? "" : "disabled"}>撤销手动修改（${r}）</button>
        </div>`, e.querySelectorAll("tr[data-stgal-state-row] input").forEach((e) => {
		e.addEventListener("change", () => {
			let t = e.closest("tr").getAttribute("data-stgal-state-row") ?? "", n = e.dataset.field, r = n === "favor" ? { favor: Number(e.value) } : { [n]: e.value };
			X(Y(t), r);
		});
	}), e.querySelector("[data-stgal-state=\"undo-manual\"]")?.addEventListener("click", () => void Z());
}
function Y(e) {
	let t = document.createElement("textarea");
	return t.innerHTML = e, t.value;
}
async function X(e, t) {
	j && F && (C(N, I - 1, e, t) && await H(j.host, F), await W());
}
async function Z() {
	j && F && (N.manual = {}, await H(j.host, F), await W());
}
var Q = {
	id: "state",
	async activate(e) {
		j = e, F = "", N = p(), t("state"), n((e) => P[e]?.outfit ?? ""), M = a(e.host, () => void W(), 400), await W();
	},
	async deactivate() {
		M?.(), M = null, L && j && (clearTimeout(L), L = null, await H(j.host, F)), j && B(j.host, ""), o("state"), n(null), j = null, P = {}, J();
	}
};
export { D as STATE_PROMPT_KEY, Q as default };
