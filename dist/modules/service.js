import { h as e, m as t } from "./reactivity.esm-bundler.js";
import { _ as n, h as r, v as i, y as a } from "./framing.js";
import { g as o, o as s, t as c } from "./store.js";
import { n as l, r as u, s as d, t as f } from "./chat-state.js";
// src/draw/service.ts
async function p(e, t) {
	if (t !== "auto") {
		let n = e.find((e) => e.id === t);
		if (!n) throw new i("unavailable", `未知的出图通道：${t}`);
		let r = await n.status();
		if (!r.ok) throw new i("unavailable", `${n.label}不可用：${r.reason ?? "未知原因"}`);
		return n;
	}
	let n = [];
	for (let t of e) {
		let e = await t.status();
		if (e.ok) return t;
		n.push(`${t.label}：${e.reason ?? "不可用"}`);
	}
	throw new i("unavailable", `没有可用的出图通道（${n.join("；")}）`);
}
function m(e, t) {
	let n = Promise.resolve(), r = 0;
	function o(o) {
		r++;
		let s = async () => {
			if (o.signal?.aborted) throw new i("aborted", "已取消");
			let n = await p(e, t());
			if (o.baseImage && !n.img2img) throw new i("unavailable", `${n.label}不支持图生图`);
			let r = o.seed ?? a();
			return {
				blob: await n.generate({
					...o,
					seed: r
				}),
				seed: r,
				channel: n.id
			};
		}, c = n.then(s, s);
		return n = c.catch(() => void 0).finally(() => {
			r--;
		}), c;
	}
	return {
		generate: o,
		pending: () => r
	};
}
// src/draw/xiaobaix.ts
function h() {
	let e = globalThis.xiaobaixDraw;
	return e && typeof e.generate == "function" ? e : null;
}
var g = {
	disabled: "unavailable",
	not_configured: "unavailable",
	aborted: "aborted",
	invalid_result: "invalid_result",
	provider_error: "provider"
};
function _() {
	return {
		id: "xiaobaix",
		label: "小白X",
		img2img: !1,
		async status() {
			let e = h();
			if (!e) return {
				ok: !1,
				reason: "未安装或未启用小白X"
			};
			let t = await e.getStatus?.();
			return t?.enabled === !1 ? {
				ok: !1,
				reason: "小白X 画图功能未开启"
			} : t?.ready === !1 ? {
				ok: !1,
				reason: "小白X 画图尚未就绪"
			} : { ok: !0 };
		},
		async generate(e) {
			let t = h();
			if (!t) throw new i("unavailable", "未安装或未启用小白X");
			let n = {
				prompt: e.prompt,
				params: {
					width: e.width,
					height: e.height,
					seed: e.seed
				}
			};
			e.negativePrompt !== void 0 && (n.negativePrompt = e.negativePrompt), e.characterPrompts?.length && (n.characterPrompts = e.characterPrompts), e.signal && (n.signal = e.signal);
			try {
				let { images: e } = await t.generate(n), r = e?.[0];
				if (!(r instanceof Blob)) throw new i("invalid_result", "小白X 没有返回图片");
				return r;
			} catch (e) {
				if (e instanceof i) throw e;
				let t = e;
				throw new i(g[t.code ?? ""] ?? "provider", `小白X：${t.message ?? String(e)}`);
			}
		}
	};
}
// src/draw/server.ts
var v = "/api/plugins/stgal";
function y(e) {
	let t = e.ctx();
	return {
		...typeof t.getRequestHeaders == "function" ? t.getRequestHeaders() : {},
		"Content-Type": "application/json"
	};
}
function b(e) {
	return (Array.isArray(e) ? e : []).filter((e) => typeof e?.host == "string").map((e) => ({
		host: String(e.host).toLowerCase(),
		insecure: e.insecure === !0,
		allowHttp: e.allowHttp === !0
	}));
}
async function x(e) {
	if (e.kind !== "sillytavern") return null;
	try {
		let t = await fetch(`${v}/status`, { headers: y(e) });
		if (!t.ok || !(t.headers.get("content-type") ?? "").includes("json")) return null;
		let n = await t.json();
		return n?.ok ? {
			version: String(n.version ?? ""),
			sites: b(n.sites)
		} : null;
	} catch {
		return null;
	}
}
function S(e, t) {
	let n;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	let r = e.sites.find((e) => e.host === n.host.toLowerCase());
	return !!(r && (n.protocol === "https:" || n.protocol === "http:" && r.allowHttp));
}
function C(e) {
	return async (t, n) => {
		let r = await fetch(`${v}/forward`, {
			method: "POST",
			headers: y(e),
			body: JSON.stringify({
				url: t,
				method: "POST",
				headers: n.headers,
				bodyText: n.body
			}),
			signal: n.signal
		}), a = r.headers.get("x-stgal-error");
		if (a) throw new i("network", `stgal-server：${decodeURIComponent(a)}`);
		return r;
	};
}
async function w(e, t) {
	let n = await fetch(`${v}/sites`, {
		method: "PUT",
		headers: y(e),
		body: JSON.stringify({ sites: t })
	}), r = n.headers.get("x-stgal-error");
	if (!n.ok) throw Error(r ? decodeURIComponent(r) : `HTTP ${n.status}`);
	return b((await n.json()).sites);
}
// src/draw/runtime.ts
var T = [], E = null, D = null;
function O(e, t) {
	let i = C(e), a = r(() => t.draw.nai, (e, t) => (D ? i : n)(e, t), (e) => D && !S(D, e.endpoint) ? `${k(e.endpoint)} 未加入 stgal-server 转发白名单` : null, () => e.kind === "sillytavern" ? "可改用「小白X」通道，或安装 stgal-server 插件转发。" : "酒馆里可改用「小白X」通道。");
	return T = [_(), a], E = m(T, () => t.draw.channel), A(e), E;
}
function k(e) {
	try {
		return new URL(e).host;
	} catch {
		return e;
	}
}
async function A(e) {
	return D = await x(e), D;
}
function j() {
	return D;
}
function M() {
	return T;
}
async function N(e) {
	try {
		return await p(T, e.draw.channel);
	} catch {
		return null;
	}
}
function P() {
	if (!E) throw Error("出图服务未初始化");
	return E;
}
function F(e, t) {
	return P().generate({
		...t,
		width: t.width ?? e.draw.width,
		height: t.height ?? e.draw.height
	});
}
async function I(e, t, n, r = {}) {
	let i = await F(t, n), a = {
		width: n.width ?? t.draw.width,
		height: n.height ?? t.draw.height
	}, s = e.ctx(), c = r.chatScoped === !1 ? "" : String(s.getCurrentChatId?.() ?? s.chatId ?? ""), l = {
		id: `gen-${Date.now().toString(36)}-${i.seed.toString(36)}`,
		blob: i.blob,
		prompt: n.prompt,
		negativePrompt: n.negativePrompt ?? "",
		width: a.width,
		height: a.height,
		seed: i.seed,
		channel: i.channel,
		chatId: c,
		createdAt: Date.now()
	};
	return await o(l), l;
}
// src/cg/prompt-writer.ts
var L = "You write image-generation prompts for anime-style illustrations (NovelAI / Danbooru tags). Output ONE line of comma-separated English tags only: subject count (e.g. 1girl, 2girls), characters' appearance and expressions, action and pose, camera framing, location, time of day, lighting, weather. No sentences, no explanations, no quotes, no markdown. Do not invent characters not present. At most 60 tags.";
function R(e) {
	let t = e.before.slice(-1200), n = e.after.slice(0, 400), r = [
		e.scene.location,
		e.scene.time,
		e.scene.weather
	].filter(Boolean).join(" / "), i = e.cast.map((e) => e.mood ? `${e.name}（${e.mood}）` : e.name).join("、");
	return [
		r && `场景：${r}`,
		i && `在场角色：${i}`,
		`插图位置之前的剧情：\n${t || "（无）"}`,
		n && `插图位置之后的剧情：\n${n}`,
		"请为【插图位置】这一刻的画面写出标签。"
	].filter(Boolean).join("\n\n");
}
function z(e) {
	let t = String(e ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/```[a-z]*\n?|```/gi, "").trim();
	t = (t.split(/\r?\n/).map((e) => e.trim()).find((e) => e.includes(",")) ?? t.split(/\r?\n/)[0] ?? "").replace(/^(prompt|tags)\s*[:：]\s*/i, "").replace(/^["'“”]+|["'“”]+$/g, "");
	let n = t.split(/[,，]/).map((e) => e.trim()).filter(Boolean);
	return [...new Set(n)].slice(0, 60).join(", ");
}
async function B(e, t) {
	let n = e.ctx();
	if (typeof n.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let r = await n.generateRaw({
		systemPrompt: L,
		prompt: R(t),
		responseLength: 300
	}), i = z(String(r ?? ""));
	if (!i) throw Error("模型没有写出可用的插图标签");
	return i;
}
// src/cg/service.ts
var V = t(/* @__PURE__ */ new Map()), H = e(0), U = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Set(), G = (e) => `${f(e.floor, e.swipeId)}#${e.slot}`;
function K(e) {
	return H.value, U.get(e) || (W.has(e) || (W.add(e), s(e).then((t) => {
		t && U.set(e, URL.createObjectURL(t.blob)), W.delete(e), H.value++;
	})), null);
}
async function q(e, t, n, r) {
	let i = G(n), a = V.get(i);
	if (a && a.state !== "error") return;
	let o = e.ctx(), s = String(o.getCurrentChatId?.() ?? "");
	try {
		V.set(i, { state: "writing" });
		let a = await B(e, r);
		V.set(i, { state: "drawing" });
		let o = await I(e, t, {
			prompt: a,
			negativePrompt: t.cg.negativePrompt,
			width: t.cg.width,
			height: t.cg.height
		}), u = [];
		await d(e, s, (e) => {
			u = l(e, f(n.floor, n.swipeId), n.slot, {
				imageId: o.id,
				prompt: a,
				seed: o.seed,
				width: o.width,
				height: o.height,
				createdAt: o.createdAt
			});
		}).catch(async (e) => {
			throw await c(o.id), e;
		});
		for (let e of u) c(e);
		V.delete(i);
	} catch (e) {
		throw V.set(i, {
			state: "error",
			message: e?.message ?? String(e)
		}), e;
	}
}
function J(e, t) {
	return u(e).cg[f(t.floor, t.swipeId)]?.[t.slot] ?? null;
}
export { G as a, M as c, O as d, A as f, S as h, q as i, F as l, w as m, K as n, z as o, j as p, V as r, N as s, J as t, I as u };
