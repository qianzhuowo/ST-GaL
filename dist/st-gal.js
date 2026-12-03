import { B as e, F as t, H as n, L as r, M as i, N as a, P as o, R as s, U as c, V as l, j as u, n as d, r as f, t as p, z as m } from "./modules/settings.js";
import { o as h } from "./modules/nai.js";
import { _ as g, c as _, d as v, h as y, o as b, r as x, t as S } from "./modules/store.js";
import { T as C, et as w, m as T, p as ee, rt as E, tt as D, v as te } from "./modules/reactivity.esm-bundler.js";
import { a as ne, c as re, d as ie, f as O, h as ae, i as k, l as oe, m as se, n as ce, p as le, r as ue, s as de, t as fe, u as pe } from "./modules/service.js";
import { a as me, n as he, r as A, t as ge } from "./modules/runtime-dom.esm-bundler.js";
import { _ as _e, a as j, d as M, f as ve, g as N, h as P, i as F, l as I, m as ye, o as L, p as be, r as R, s as z, t as B, u as xe, v as V, y as H } from "./modules/runtime-core.esm-bundler.js";
import { t as Se } from "./modules/stats-hook.js";
import { t as Ce } from "./modules/chat.js";
import { r as we } from "./modules/directive-tags.js";
import { r as Te } from "./modules/character-hook.js";
import { t as Ee } from "./modules/events.js";
import { t as De } from "./modules/bgm-hook.js";
import { n as Oe, t as U } from "./modules/item-hook.js";
import { t as ke } from "./modules/live2d-hook.js";
// src/host/context.ts
function Ae() {
	let e = globalThis.SillyTavern;
	if (typeof e?.getContext != "function") return { ok: !1 };
	let t = globalThis.__TAURITAVERN__;
	return t && typeof t == "object" ? {
		ok: !0,
		kind: "tauritavern",
		ctx: () => e.getContext(),
		tt: t
	} : {
		ok: !0,
		kind: "sillytavern",
		ctx: () => e.getContext()
	};
}
// src/modules/registry.ts
var je = /* @__PURE__ */ new Map();
function W(e, t) {
	je.has(e) || je.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function G(e) {
	for (let t of je.values()) {
		let n = e.settings.modules[t.id] === !0;
		if (n && !t.active) try {
			t.instance ??= (await t.load()).default, await t.instance.activate(e), t.active = !0;
		} catch (e) {
			console.error(`[ST-GaL] 模块 ${t.id} 加载失败`, e);
		}
		else if (!n && t.active) try {
			await t.instance?.deactivate?.();
		} finally {
			t.active = !1;
		}
	}
}
// src/modules/manifest.ts
function Me() {
	W("hello", () => import("./modules/hello.js")), W("state", () => import("./modules/state.js")), W("gallery", () => import("./modules/gallery.js")), W("items", () => import("./modules/items.js")), W("bgm", () => import("./modules/bgm.js")), W("profile", () => import("./modules/profile.js")), W("stats", () => import("./modules/stats.js")), W("live2d", () => import("./modules/live2d.js"));
}
// src/ui/wand-entry.ts
var Ne = "stgal-wand-entry";
function Pe(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Ne)) return;
	let i = document.createElement("div");
	i.id = Ne, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Fe(t);
}
function Fe(e) {
	let t = document.getElementById(Ne);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Ie = "igs-character-card", K = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Le(e) {
	let t = K(e), n = {};
	for (let [e, r] of Object.entries(K(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(K(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(K(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(K(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(K(n))) {
			let n = {};
			for (let [e, t] of Object.entries(K(K(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(K(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function Re(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var ze = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function Be(e, t) {
	let n = [];
	for (let r of Object.values(K(e))) {
		let e = K(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = K(e.files), o = null;
		for (let n of ze) {
			let r = K(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Re(e[n]);
				if (t) {
					o = {
						id: i,
						...t
					};
					break;
				}
			}
		}
		o && n.push(o);
	}
	return n;
}
function Ve(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Ie} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: Le(n.library),
		images: Be(n.images, i),
		moodGroups: m(n.moodGroups),
		timeGroups: m(n.timeGroups),
		weatherGroups: m(n.weatherGroups),
		spriteLayouts: K(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function He(e) {
	return Ve(h(e));
}
function Ue(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function We(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Ge(t, n, r, i) {
	if (!t) return null;
	let a = String(n ?? "").trim();
	if (a && t[a]) return {
		ref: t[a],
		slot: a,
		quality: "exact"
	};
	let o = e(a, r);
	if (o && t[o]) return {
		ref: t[o],
		slot: o,
		quality: "group"
	};
	for (let e of s(o)) if (t[e]) return {
		ref: t[e],
		slot: e,
		quality: "tier-fallback"
	};
	if (i && t.默认) return {
		ref: t.默认,
		slot: "默认",
		quality: "default"
	};
	if (t.平和) return {
		ref: t.平和,
		slot: "平和",
		quality: "calm"
	};
	let c = Object.keys(t).find((e) => t[e]);
	return c ? {
		ref: t[c],
		slot: c,
		quality: "any"
	} : null;
}
function Ke(e, t, n, r, i = "") {
	let a = We(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Ge(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Ge(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function qe(t, n, r) {
	let i = String(n ?? "").trim();
	if (!i || !t) return null;
	if (t[i] != null) return i;
	let a = e(i, r.length ? r : [{
		label: i,
		words: []
	}]);
	return a && t[a] != null ? a : null;
}
function Je(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Ye(e, t, n) {
	let r = Je(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = qe(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = qe(r.weathers, n.weather, t.weatherGroups);
		if (a && r.weathers) {
			let e = r.weathers[a], t = typeof e == "string" ? e : e?.url;
			if (t) return {
				ref: t,
				scene: i,
				quality: s
			};
		}
		if (r.url) return {
			ref: r.url,
			scene: i,
			quality: s
		};
	}
	return {
		ref: o.url || null,
		scene: i,
		quality: s
	};
}
// src/assets/library.ts
function Xe(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Ze() {
	let e = T([]), t = T(0), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	function a() {
		let t = [], n = [], i = [];
		for (let a of e.value) t = r(t, a.moodGroups), n = r(n, a.timeGroups), i = r(i, a.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: i
		};
	}
	async function o(t) {
		let n = [];
		for (let e of t) {
			let t = await _(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, r) {
		t.value;
		let a = Ue(r);
		if (!a) return {
			url: r,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), b(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), i.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t) {
		for (let n of e.value) {
			let e = We(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function l(t, n, r = "") {
		let i = a();
		for (let a of e.value) {
			let e = Ke(a.library, i, t, n, r);
			if (e.ref) return s(a, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function u(t) {
		if (!t.location && !t.time) return {
			url: null,
			pending: !1
		};
		let n = a();
		for (let r of e.value) {
			let e = Ye(r.library, n, t);
			if (e.ref) return s(r, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function d() {
		for (let e of n.values()) URL.revokeObjectURL(e);
		n.clear();
	}
	return {
		packs: e,
		version: t,
		load: o,
		canonicalName: c,
		sprite: l,
		background: u,
		dispose: d
	};
}
// src/prompt/inject.ts
var Qe = "ST-GaL", $e = 1, et = 0, tt = 40, nt = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function q(e) {
	return e.length > tt ? `${e.slice(0, tt).join("、")}等` : e.join("、");
}
function rt(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${q(o)}）`), i.length && (s += `：表情 ${q(i)}`), a.length && (s += `；服装 ${q(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${q(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${q(n)}`), r.join("\n");
}
function it(e) {
	let t = rt(e);
	return t ? `${nt}\n${t}` : nt;
}
function at(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? it(n) : "";
	r.setExtensionPrompt(Qe, i, $e, t.prompt.depth, !1, et);
}
// src/prompt/sync.ts
async function J(e, t) {
	let n = [];
	for (let t of Xe(e)) try {
		let e = await _(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	at(e, t, n);
}
function ot(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void J(e, t)), J(e, t);
}
// src/ui/theme-panel.ts
function st(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ct(e) {
	let t = e.theme, n = t.accent || l[t.preset].accent;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>主题</span>
            <select class="text_pole" data-stgal-theme="preset">${Object.keys(l).map((e) => `<option value="${e}" ${e === t.preset ? "selected" : ""}>${l[e].label}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row">
            <span>强调色</span>
            <input type="color" data-stgal-theme="accent" value="${n}">
            <button type="button" class="menu_button" data-stgal-theme="accent-reset" title="恢复预设强调色">重置</button>
        </div>
        <div class="stgal-settings-row">
            <span>文字大小</span>
            <input type="range" min="0.8" max="1.6" step="0.05" data-stgal-theme="fontScale" value="${t.fontScale}">
            <span data-stgal-theme-out="fontScale">${Math.round(t.fontScale * 100)}%</span>
        </div>
        <div class="stgal-settings-row">
            <span>对话框不透明度</span>
            <input type="range" min="0.3" max="1" step="0.02" data-stgal-theme="dialogOpacity" value="${t.dialogOpacity}">
            <span data-stgal-theme-out="dialogOpacity">${Math.round(t.dialogOpacity * 100)}%</span>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${t.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${t.spriteHeight}%</span>
        </div>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${st(t.customCss)}</textarea>
        </details>
    `;
}
function lt(e, t, r) {
	let i = (e) => {
		r.theme = c({
			...r.theme,
			...e
		}), n(r.theme), f(t);
	}, a = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), o = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, s = a("accent");
	a("preset").addEventListener("change", (e) => {
		i({ preset: e.target.value }), r.theme.accent || (s.value = l[r.theme.preset].accent);
	}), s.addEventListener("input", () => i({ accent: s.value })), a("accent-reset").addEventListener("click", () => {
		i({ accent: "" }), s.value = l[r.theme.preset].accent;
	}), a("fontScale").addEventListener("input", (e) => {
		i({ fontScale: Number(e.target.value) }), o("fontScale", `${Math.round(r.theme.fontScale * 100)}%`);
	}), a("dialogOpacity").addEventListener("input", (e) => {
		i({ dialogOpacity: Number(e.target.value) }), o("dialogOpacity", `${Math.round(r.theme.dialogOpacity * 100)}%`);
	}), a("spriteHeight").addEventListener("input", (e) => {
		i({ spriteHeight: Number(e.target.value) }), o("spriteHeight", `${r.theme.spriteHeight}%`);
	});
	let u = null;
	a("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		u && clearTimeout(u), u = setTimeout(() => i({ customCss: t }), 300);
	});
}
// src/ui/draw-panel.ts
function Y(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ut(e) {
	let t = e.draw, n = (e, n) => `<option value="${e}" ${t.channel === e ? "selected" : ""}>${n}</option>`;
	return `
        <b>出图</b>
        <div class="stgal-settings-row">
            <span>通道</span>
            <select class="text_pole" data-stgal-draw="channel">
                ${n("auto", "自动（小白X 优先）")}${n("xiaobaix", "小白X")}${n("nai", "NovelAI 兼容端点")}
            </select>
        </div>
        <div class="stgal-settings-row" data-stgal-draw-out="status"><small>通道状态读取中…</small></div>
        <div class="stgal-settings-row">
            <span>默认尺寸</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-draw="width" value="${t.width}">
            <span>×</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-draw="height" value="${t.height}">
        </div>
        <details>
            <summary>NovelAI 兼容端点</summary>
            <div class="stgal-settings-row"><span>端点</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Y(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Y(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Y(t.nai.model)}"></div>
            <small>密钥保存在本机酒馆设置中。浏览器直连要求端点开放跨域（CORS）。</small>
        </details>
        <div class="stgal-settings-row">
            <input type="text" class="text_pole" data-stgal-draw="test-prompt" value="1girl, solo, school uniform, smile, upper body, simple background">
            <button type="button" class="menu_button" data-stgal-draw="test">测试出图</button>
        </div>
        <div data-stgal-draw-out="result"></div>
        <b>实时 CG</b>
        <label class="checkbox_label"><input type="checkbox" data-stgal-cg="auto" ${e.cg.auto ? "checked" : ""}>
            <span>新消息自动为 [igs-img:N] 出图（消耗 LLM 与绘图调用）</span></label>
        <div class="stgal-settings-row">
            <span>CG 尺寸</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-cg="width" value="${e.cg.width}">
            <span>×</span>
            <input type="number" class="text_pole" step="64" min="256" max="2048" data-stgal-cg="height" value="${e.cg.height}">
        </div>
        <div class="stgal-settings-row"><span>负面词</span>
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Y(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function dt(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of re()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Y(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = le();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = ae(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Y(e.version)} 可用 · 白名单 ${Y(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = le();
		if (!r || !i) return;
		let s = "";
		try {
			s = new URL(n.draw.nai.endpoint).host.toLowerCase();
		} catch {
			return;
		}
		r.disabled = !0;
		try {
			let e = i.sites.filter((e) => e.host !== s);
			await se(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await O(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Y(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = d({
			...n,
			draw: n.draw
		}).draw, f(t), o();
	};
	r("channel").addEventListener("change", (e) => {
		n.draw.channel = e.target.value, s();
	});
	for (let e of ["width", "height"]) r(e).addEventListener("change", (t) => {
		n.draw[e] = Number(t.target.value), s(), t.target.value = String(n.draw[e]);
	});
	for (let e of [
		"endpoint",
		"key",
		"model"
	]) r(`nai.${e}`).addEventListener("change", (t) => {
		n.draw.nai[e] = t.target.value, s();
	});
	let c = "", l = "", u = r("test");
	u.addEventListener("click", async () => {
		let e = r("test-prompt").value.trim();
		if (!e) return;
		u.disabled = !0, a.innerHTML = "<small data-stgal-draw-state=\"running\">出图中…</small>";
		let i = Date.now();
		try {
			let r = await pe(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && S(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Y(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), O(t).then(o);
	let p = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), m = () => {
		n.cg = d({
			...n,
			cg: n.cg
		}).cg, f(t);
	};
	p("auto").addEventListener("change", (e) => {
		n.cg.auto = e.target.checked, m();
	});
	for (let e of ["width", "height"]) p(e).addEventListener("change", (t) => {
		n.cg[e] = Number(t.target.value), m(), t.target.value = String(n.cg[e]);
	});
	p("negativePrompt").addEventListener("change", (e) => {
		n.cg.negativePrompt = e.target.value, m();
	});
}
// src/studio/cutout.ts
var ft = {
	tolerance: 40,
	feather: !0
};
function pt(e, t, n) {
	let r = [], i = [], a = [], o = [
		[0, 0],
		[t - 4, 0],
		[0, n - 4],
		[t - 4, n - 4]
	];
	for (let [s, c] of o) for (let o = Math.max(0, c); o < Math.min(n, c + 4); o++) for (let n = Math.max(0, s); n < Math.min(t, s + 4); n++) {
		let s = (o * t + n) * 4;
		r.push(e[s]), i.push(e[s + 1]), a.push(e[s + 2]);
	}
	let s = (e) => e.sort((e, t) => e - t)[e.length >> 1] ?? 255;
	return [
		s(r),
		s(i),
		s(a)
	];
}
function mt(e, t, n, r = ft) {
	let [i, a, o] = pt(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
		let n = t * 4, r = e[n] - i, s = e[n + 1] - a, c = e[n + 2] - o;
		return r * r + s * s + c * c;
	}, l = new Uint8Array(t * n), u = new Int32Array(t * n), d = 0, f = 0, p = (e) => {
		l[e] || (l[e] = 1, c(e) <= s && (u[f++] = e));
	};
	for (let e = 0; e < t; e++) p(e), p((n - 1) * t + e);
	for (let e = 0; e < n; e++) p(e * t), p(e * t + t - 1);
	let m = new Uint8Array(t * n);
	for (; d < f;) {
		let e = u[d++];
		m[e] = 1;
		let r = e % t, i = e / t | 0;
		r > 0 && p(e - 1), r < t - 1 && p(e + 1), i > 0 && p(e - t), i < n - 1 && p(e + t);
	}
	let h = 0;
	for (let r = 0; r < t * n; r++) m[r] && (e[r * 4 + 3] = 0, h++);
	if (r.feather) {
		let r = s * 4;
		for (let i = 0; i < t * n; i++) {
			if (m[i]) continue;
			let a = i % t, o = i / t | 0;
			if (!(a > 0 && m[i - 1] || a < t - 1 && m[i + 1] || o > 0 && m[i - t] || o < n - 1 && m[i + t])) continue;
			let s = c(i);
			s < r && (e[i * 4 + 3] = Math.round(e[i * 4 + 3] * Math.sqrt(s) / Math.sqrt(r)));
		}
	}
	return h;
}
async function ht(e, t = ft) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return mt(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function gt(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function _t(e, n, r, a, o, s, c) {
	let l = i(n, r), u = await oe(e, {
		prompt: l,
		negativePrompt: n.negativePrompt,
		width: n.width,
		height: n.height,
		seed: t(n.seed, a),
		baseImage: c ? {
			blob: c.blob,
			strength: c.strength,
			noise: 0
		} : void 0,
		signal: s
	});
	return {
		blob: o ? await ht(u.blob, o) : u.blob,
		raw: u.blob,
		seed: u.seed,
		prompt: l,
		channel: u.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var vt = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, yt = { class: "stgal-studio-head" }, bt = { class: "stgal-studio-card" }, xt = { class: "stgal-studio-form" }, St = { class: "stgal-studio-row" }, Ct = ["value"], wt = ["value"], Tt = { class: "stgal-studio-row" }, Et = { class: "stgal-studio-row stgal-studio-row-top" }, Dt = { class: "stgal-studio-row" }, Ot = { class: "stgal-studio-row" }, kt = ["disabled"], At = { class: "stgal-studio-row" }, jt = ["disabled"], Mt = { class: "stgal-studio-moods" }, Nt = ["value"], Pt = { class: "stgal-studio-actions" }, Ft = ["disabled"], It = ["disabled"], Lt = ["disabled"], Rt = { "data-stgal-studio-mode": "" }, zt = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Bt = { class: "stgal-studio-grid" }, Vt = ["data-stgal-studio-cell", "data-stgal-studio-state"], Ht = { class: "stgal-studio-thumb" }, Ut = ["src", "alt"], Wt = { key: 1 }, Gt = {
	key: 2,
	class: "stgal-studio-error"
}, Kt = { key: 3 }, qt = { class: "stgal-studio-cell-bar" }, Jt = { key: 0 }, Yt = ["onUpdate:modelValue"], Xt = ["disabled", "onClick"], X = "平和", Zt = /* @__PURE__ */ M({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Xe(n.host)[0] ?? "", s = n.settings.studio, c = T(s.dna[0]?.name ?? ""), l = ee(structuredClone(s.dna[0] ?? a(""))), d = T([...s.moods]), p = ee(/* @__PURE__ */ new Map()), m = T(!1), h = T(""), _ = T(null), v = T(""), y = null, b = (e) => {
			let t = p.get(e);
			return t || (t = {
				state: "idle",
				url: "",
				blob: null,
				raw: null,
				key: "",
				seed: 0,
				attempt: 0,
				keep: !0,
				error: ""
			}, p.set(e, t)), t;
		}, x = R(() => [...p].filter(([, e]) => e.state === "done" && e.keep && e.blob)), S = R(() => !m.value && !!l.name.trim() && !!l.appearance.trim());
		function w() {
			let e = o(l);
			if (!e) return;
			let t = s.dna.findIndex((t) => t.name === (c.value || e.name));
			t >= 0 ? s.dna.splice(t, 1, e) : s.dna.push(e), c.value = e.name, s.moods = [...d.value], f(n.host);
		}
		function D() {
			for (let e of p.values()) e.url && URL.revokeObjectURL(e.url);
			p.clear();
		}
		function te(e) {
			let t = s.dna.find((t) => t.name === e);
			Object.assign(l, structuredClone(t ?? a(""))), c.value = t?.name ?? "", D();
		}
		function ne() {
			l.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function re() {
			let e = await de(n.settings);
			_.value = e ? e.img2img : null, v.value = e?.label ?? "";
		}
		let ie = R(() => _.value === null ? "没有可用的出图通道" : _.value ? `图生图差分（${v.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${v.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function O(e) {
			let t = p.get(X);
			return t?.state === "done" && t.raw && t.key === gt(e) ? t.raw : null;
		}
		async function ae(e, t) {
			let r = b(e);
			r.state = "running", r.error = "";
			try {
				let i = o(l);
				if (!i) throw Error("请先填写角色名");
				let a = s.cutout ? {
					tolerance: s.tolerance,
					feather: !0
				} : null, c = e !== X && _.value ? O(i) : null;
				if (e !== X && _.value && !c) throw Error("请先画底图（平和）");
				let u = c ? {
					blob: c,
					strength: s.strength
				} : void 0, d = await _t(n.settings, i, e, t, a, y?.signal, u);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(d.blob),
					blob: d.blob,
					raw: d.raw,
					key: gt(i),
					seed: d.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function k(e, t) {
			if (S.value) {
				w(), m.value = !0, h.value = "", y = new AbortController();
				try {
					await re();
					for (let n of e) if (y.signal.aborted || (await ae(n, t(n)), n === X && _.value && b(n).state !== "done")) break;
				} finally {
					m.value = !1, y = null;
				}
			}
		}
		let oe = () => k([X], () => 0);
		function se() {
			let e = o(l), t = d.value.filter((e) => e !== X && b(e).state !== "done");
			return k(!e || !O(e) || d.value.includes(X) && b(X).state !== "done" ? [X, ...t] : t, () => 0);
		}
		async function ce(e) {
			await k([e], () => b(e).attempt + 1), e === X && _.value && [...p].some(([e, t]) => e !== X && t.state === "done") && (h.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let le = () => y?.abort();
		async function ue() {
			if (!m.value && i && x.value.length) {
				w(), m.value = !0;
				try {
					let e = x.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await g(i, l.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), h.value = `已写入「${i}」图包：${l.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					h.value = `写入失败：${e?.message ?? e}`;
				} finally {
					m.value = !1;
				}
			}
		}
		return V(d, () => {
			s.moods = [...d.value], f(n.host);
		}), ye(() => void re()), be(() => {
			y?.abort(), D();
		}), (t, n) => (P(), z("div", vt, [
			F("header", yt, [
				n[15] ||= F("b", null, "立绘工坊", -1),
				F("span", bt, "写入角色卡：" + E(C(i) || "（未打开角色聊天）"), 1),
				F("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			F("section", xt, [
				F("div", St, [n[17] ||= F("label", null, "已存角色", -1), F("select", {
					value: c.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => te(e.target.value)
				}, [n[16] ||= F("option", { value: "" }, "（新角色）", -1), (P(!0), z(B, null, N(C(s).dna, (e) => (P(), z("option", {
					key: e.name,
					value: e.name
				}, E(e.name), 9, wt))), 128))], 40, Ct)]),
				F("div", Tt, [n[18] ||= F("label", null, "角色名", -1), H(F("input", {
					"onUpdate:modelValue": n[2] ||= (e) => l.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[A, l.name]])]),
				F("div", Et, [n[19] ||= F("label", null, "外观标签", -1), H(F("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => l.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[A, l.appearance]])]),
				F("div", Dt, [n[20] ||= F("label", null, "负面词", -1), H(F("input", {
					"onUpdate:modelValue": n[4] ||= (e) => l.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[A, l.negativePrompt]])]),
				F("div", Ot, [
					n[21] ||= F("label", null, "尺寸", -1),
					H(F("input", {
						"onUpdate:modelValue": n[5] ||= (e) => l.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						A,
						l.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= F("span", null, "×", -1),
					H(F("input", {
						"onUpdate:modelValue": n[6] ||= (e) => l.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						A,
						l.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= F("label", null, "种子", -1),
					H(F("input", {
						"onUpdate:modelValue": n[7] ||= (e) => l.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						A,
						l.seed,
						void 0,
						{ number: !0 }
					]]),
					F("button", {
						type: "button",
						title: "换一个种子",
						disabled: m.value,
						onClick: ne
					}, "🎲", 8, kt)
				]),
				F("div", At, [
					F("label", null, [H(F("input", {
						"onUpdate:modelValue": n[8] ||= (e) => C(s).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => C(f)(e.host)
					}, null, 544), [[he, C(s).cutout]]), n[24] ||= I(" 抠除纯色背景", -1)]),
					n[25] ||= F("label", null, "容差", -1),
					H(F("input", {
						"onUpdate:modelValue": n[10] ||= (e) => C(s).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => C(f)(e.host)
					}, null, 544), [[
						A,
						C(s).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= F("label", null, "差分强度", -1),
					H(F("input", {
						"onUpdate:modelValue": n[12] ||= (e) => C(s).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: _.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => C(f)(e.host)
					}, null, 40, jt), [[
						A,
						C(s).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				F("div", Mt, [(P(!0), z(B, null, N(C(u), (e) => (P(), z("label", { key: e }, [H(F("input", {
					"onUpdate:modelValue": n[14] ||= (e) => d.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Nt), [[he, d.value]]), I(" " + E(e), 1)]))), 128))]),
				F("div", Pt, [
					F("button", {
						type: "button",
						disabled: !S.value,
						"data-stgal-studio-action": "base",
						onClick: oe
					}, "试画底图（平和）", 8, Ft),
					F("button", {
						type: "button",
						disabled: !S.value,
						"data-stgal-studio-action": "all",
						onClick: se
					}, "批量生成所选表情", 8, It),
					m.value ? (P(), z("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: le
					}, "停止")) : L("", !0),
					F("button", {
						type: "button",
						disabled: m.value || !C(i) || !x.value.length,
						"data-stgal-studio-action": "commit",
						onClick: ue
					}, " 写入图包（" + E(x.value.length) + "） ", 9, Lt)
				]),
				F("small", Rt, E(ie.value), 1),
				h.value ? (P(), z("div", zt, E(h.value), 1)) : L("", !0)
			]),
			F("section", Bt, [(P(!0), z(B, null, N(d.value, (e) => (P(), z("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": b(e).state
			}, [F("div", Ht, [b(e).url ? (P(), z("img", {
				key: 0,
				src: b(e).url,
				alt: e
			}, null, 8, Ut)) : b(e).state === "running" ? (P(), z("span", Wt, "出图中…")) : b(e).state === "error" ? (P(), z("span", Gt, E(b(e).error), 1)) : (P(), z("span", Kt, "未生成"))]), F("div", qt, [
				F("b", null, E(e), 1),
				b(e).state === "done" ? (P(), z("label", Jt, [H(F("input", {
					"onUpdate:modelValue": (t) => b(e).keep = t,
					type: "checkbox"
				}, null, 8, Yt), [[he, b(e).keep]]), n[27] ||= I(" 保留", -1)])) : L("", !0),
				F("button", {
					type: "button",
					disabled: !S.value,
					title: "换种子重画这一张",
					onClick: (t) => ce(e)
				}, "↻", 8, Xt)
			])], 8, Vt))), 128))])
		]));
	}
}), Qt = "stgal-studio-root", Z = null;
function $t(e, t) {
	if (Z) return;
	let n = document.createElement("div");
	n.id = Qt, n.className = "stgal-studio-overlay", document.body.appendChild(n), Z = ge(Zt, {
		host: e,
		settings: t,
		onClose: en
	}), Z.mount(n);
}
function en() {
	Z?.unmount(), Z = null, document.getElementById(Qt)?.remove();
}
// src/ui/settings-panel.ts
var tn = "stgal-settings-panel";
function nn(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function rn(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Q(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function an(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(tn)) return;
	let i = document.createElement("div");
	i.id = tn, i.innerHTML = `
        <div class="inline-drawer">
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>ST-GaL</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="wand" ${t.entry.wand ? "checked" : ""}>
                    <span>在魔法棒菜单显示入口</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="prompt" ${t.prompt.enabled ? "checked" : ""}>
                    <span>向模型注入演出标签说明与图包素材清单</span>
                </label>
                <div class="stgal-settings-row">
                    <span>注入深度</span>
                    <input type="number" class="text_pole" min="0" max="100" data-stgal="depth" value="${t.prompt.depth}">
                </div>
                <hr>
                <div data-stgal="theme">${ct(t)}</div>
                <hr>
                <div data-stgal="draw">${ut(t)}</div>
                <hr>
                <b>角色图包（igs-character-card）</b>
                <div class="stgal-pack-list" data-stgal="packs"><small>读取中…</small></div>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="import">导入图包 .zip</button>
                    <button type="button" class="menu_button" data-stgal="studio">立绘工坊</button>
                    <button type="button" class="menu_button" data-stgal="open">打开演出</button>
                </div>
                <input type="file" accept=".zip,application/zip" data-stgal="file" hidden>
                <hr>
                <b>可选模块</b>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-state" ${t.modules.state === !0 ? "checked" : ""}>
                    <span>角色状态：好感、服装、心情按聊天记录并注入给模型</span>
                </label>
                <div data-stgal="state-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-hud" ${t.modules.hud === !0 ? "checked" : ""}>
                    <span>状态栏：演出上方显示地点、时间、天气；开启角色状态后再显示在场角色的好感与心情（重新打开演出后生效）</span>
                </label>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-gallery" ${t.modules.gallery === !0 ? "checked" : ""}>
                    <span>CG 图库：按楼层浏览本聊天的 CG，切换历史版本、删除、导出 ZIP、清理过期图片</span>
                </label>
                <div data-stgal="gallery-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-items" ${t.modules.items === !0 ? "checked" : ""}>
                    <span>物品：[igs-item:名称|数量|说明] 在演出里显示获得卡片，记录本聊天获得的物品；卡片上可画物品图（重新打开演出后生效）</span>
                </label>
                <div data-stgal="items-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-bgm" ${t.modules.bgm === !0 ? "checked" : ""}>
                    <span>场景 BGM：导入自己的曲目，演出时按场景自动选曲，正文 [igs-bgm:曲名] 可指定（重新打开演出后生效）</span>
                </label>
                <div data-stgal="bgm-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-profile" ${t.modules.profile === !0 ? "checked" : ""}>
                    <span>资料页：日记（按场景时间汇总）、人物关系、去过的地点，只读</span>
                </label>
                <div data-stgal="profile-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-live2d" ${t.modules.live2d === !0 ? "checked" : ""}>
                    <span>Live2D 立绘：导入本地 Cubism 3+ 模型 zip，绑定到角色，ADV 演出里最近说话的角色按表情播放表情/动作；运行库从 CDN 加载，失败时退回静态立绘（重新打开演出后生效）</span>
                </label>
                <div data-stgal="live2d-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-stats" ${t.modules.stats === !0 ? "checked" : ""}>
                    <span>数值与背包：体力、压力等数值条和金钱由 [igs-stat] / [igs-money] 按档位结算，余额不够不扣；开启「物品」后可在背包里使用或丢弃物品</span>
                </label>
                <div data-stgal="stats-panel"></div>
                <label class="checkbox_label">
                    <input type="checkbox" data-stgal="mod-shop" ${t.modules.shop === !0 ? "checked" : ""}>
                    <span>随身系统：[igs-points] 获得积分，在「数值与背包」面板里用积分购买商品、抽奖（可保底）、兑换金钱（需先开启数值与背包）</span>
                </label>
                <hr>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="export-settings">导出设置</button>
                    <button type="button" class="menu_button" data-stgal="import-settings">导入设置</button>
                </div>
                <input type="file" accept=".json,application/json" data-stgal="settings-file" hidden>
                <small class="stgal-settings-version">v0.1.0 · ${e.kind === "tauritavern" ? "TauriTavern" : "SillyTavern"}</small>
            </div>
        </div>
    `;
	let a = (e) => i.querySelector(`[data-stgal="${e}"]`);
	a("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, Fe(t), f(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, f(e), J(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), f(e), J(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, f(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, f(e), G({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, f(e), Se.value?.refresh();
	}), a("mod-live2d").addEventListener("change", (n) => {
		t.modules.live2d = n.target.checked, f(e), G({
			host: e,
			settings: t
		});
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, f(e), G({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, f(e), G({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, f(e), G({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, f(e), G({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, f(e), G({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => $t(e, t)), lt(a("theme"), e, t), dt(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
		let e = new Blob([JSON.stringify({
			format: "st-gal-settings",
			settings: t
		}, null, 2)], { type: "application/json" }), n = document.createElement("a");
		n.href = URL.createObjectURL(e), n.download = "st-gal-settings.json", n.click(), setTimeout(() => URL.revokeObjectURL(n.href), 1e3);
	});
	let o = a("settings-file");
	a("import-settings").addEventListener("click", () => o.click()), o.addEventListener("change", async () => {
		let r = o.files?.[0];
		if (o.value = "", r) try {
			let a = JSON.parse(await r.text());
			if (a?.format !== "st-gal-settings") throw Error("不是 ST-GaL 设置文件");
			sn(e, t, a.settings), Q("success", "设置已导入。"), i.remove(), an(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			Q("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				Q("success", `已导入角色卡「${await cn(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Q("error", `导入失败：${e.message}`);
			}
			await l(), J(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await x(i), await l(), J(e, t));
	});
	async function l() {
		try {
			let e = await v();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${nn(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${rn(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${nn(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${nn(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), on && window.removeEventListener("stgal:packs-changed", on), on = () => {
		l(), J(e, t);
	}, window.addEventListener("stgal:packs-changed", on);
}
var on = null;
function sn(e, t, r) {
	Object.assign(t, d(r)), f(e), n(t.theme), Fe(t), J(e, t);
}
async function cn(e) {
	let t = He(new Uint8Array(await e.arrayBuffer()));
	return await y(t), t.characterName;
}
// src/stage/script.ts
var ln = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function un(e) {
	let t = [];
	for (let n of e) for (let e of n.events) t.push({
		index: t.length,
		floor: n.floor,
		speaker: n.speaker,
		isUser: n.isUser,
		event: e
	});
	return t;
}
function dn(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function fn(e, t) {
	let n = { ...ln }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = pn(n, r));
	}
	return n;
}
function pn(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function mn(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && dn(t)) return n;
	}
	return -1;
}
function hn(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && dn(t)) return n;
	}
	return -1;
}
function gn(e) {
	return hn(e, e.length);
}
// src/stage/slots.ts
function _n(e, t) {
	let n = {
		left: t?.left ?? null,
		right: t?.right ?? null
	}, r = {
		left: -1,
		right: -1
	}, i = /* @__PURE__ */ new Map(), a = 0;
	return e.forEach((e, t) => {
		if (e.kind !== "say" && e.kind !== "thought") return;
		let o = e.character;
		if (!o) return;
		let s = n.left === o ? "left" : n.right === o ? "right" : n.left === null ? "left" : n.right === null ? "right" : r.left <= r.right ? "left" : "right";
		n[s] = o, r[s] = a++, i.set(t, s);
	}), {
		slots: n,
		seatByEvent: i
	};
}
// src/cg/context.ts
function vn(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function yn(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(vn(n)) : n.index > t && a.push(vn(n)) : n.floor === r - 1 && n.index < t && i.push(vn(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: fn(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/ui/reader-store.ts
function bn(e, t) {
	let n = te([]), r = T(-1), i = T(t.layout), a = T(!0), o = Ze(), s = te(/* @__PURE__ */ new Map()), c = T(0), l = R(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = R(() => fn(n.value, r.value)), d = R(() => mn(n.value, r.value) < 0), p = R(() => hn(n.value, r.value) < 0), m = R(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), h = R(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return _n(e).slots;
	}), g = R(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || Te(r.character)
			});
		}
		return e;
	});
	function _(e) {
		if (!e) return null;
		let t = g.value.get(e);
		return o.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let v = R(() => o.background(u.value).url);
	function y(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: s.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function b(t) {
		let n = y(t);
		if (!n) return null;
		c.value;
		let r = fe(e, n);
		return {
			target: n,
			url: r ? ce(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: ue.get(ne(n)) ?? null
		};
	}
	async function x(r) {
		let i = y(r);
		if (i) try {
			await k(e, t, i, yn(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function S() {
		let e = mn(n.value, r.value);
		e >= 0 && (r.value = e), a.value = mn(n.value, r.value) < 0;
	}
	function C() {
		let e = hn(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function w() {
		r.value = gn(n.value), a.value = !0;
	}
	function ee(n) {
		i.value = n, t.layout = n, f(e);
	}
	async function E() {
		await o.load(Xe(e));
		let t = await Ce(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => {
			let t = we(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = o.canonicalName(e.character));
			return t;
		});
		n.value = un(i), (a.value || r.value >= n.value.length) && (r.value = gn(n.value));
	}
	return {
		steps: n,
		cursor: r,
		layout: i,
		follow: a,
		current: l,
		scene: u,
		slots: h,
		visibleHistory: m,
		atEnd: d,
		atStart: p,
		assets: o,
		looks: g,
		spriteUrl: _,
		backgroundUrl: v,
		cgView: b,
		generateCgAt: x,
		next: S,
		prev: C,
		jumpToEnd: w,
		setLayout: ee,
		refresh: E
	};
}
// src/ui/CgSlot.vue?vue&type=script&setup=true&lang.ts
var xn = ["data-stgal-cg-slot", "data-stgal-cg-state"], Sn = ["src", "title"], Cn = {
	key: 1,
	class: "stgal-cg-status"
}, wn = /* @__PURE__ */ M({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = T(""), r = R(() => t.store.cgView(t.step)), i = R(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = R(() => {
			switch (i.value) {
				case "writing": return "正在写插图提示词…";
				case "drawing": return "正在出图…";
				case "error": return `出图失败：${r.value?.job?.state === "error" ? r.value.job.message : n.value}`;
				default: return `插图 ${r.value?.target.slot ?? ""}`;
			}
		});
		async function o() {
			n.value = "";
			try {
				await t.store.generateCgAt(t.step);
			} catch (e) {
				n.value = e?.message ?? String(e);
			}
		}
		return (t, n) => (P(), z("div", {
			class: w(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (P(), z("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Sn)) : L("", !0), i.value === "done" ? e.variant === "stage" ? (P(), z("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: me(o, ["stop"])
		}, "↻")) : L("", !0) : (P(), z("div", Cn, [F("span", null, E(a.value), 1), i.value === "empty" || i.value === "error" ? (P(), z("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: me(o, ["stop"])
		}, E(i.value === "error" ? "重试" : "生成插图"), 1)) : L("", !0)]))], 10, xn));
	}
}), Tn = ["data-stgal-item"], En = { class: "stgal-item-icon" }, Dn = ["src"], On = { key: 1 }, kn = { class: "stgal-item-info" }, An = { class: "stgal-item-title" }, jn = { key: 0 }, Mn = {
	key: 0,
	class: "stgal-item-note"
}, Nn = ["disabled"], Pn = {
	key: 2,
	class: "stgal-item-error"
}, Fn = /* @__PURE__ */ M({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = T(!1), r = T(""), i = R(() => (Oe.value, U.value?.url(t.item.name) ?? null)), a = R(() => !!U.value && !Oe.value[t.item.name]);
		async function o() {
			if (U.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await U.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (P(), z("div", {
			class: w(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [F("div", En, [i.value ? (P(), z("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Dn)) : (P(), z("span", On, "🎁"))]), F("div", kn, [
			F("div", An, [
				s[0] ||= I("获得 ", -1),
				F("b", null, E(e.item.name), 1),
				s[1] ||= I(),
				e.item.count > 1 ? (P(), z("span", jn, "×" + E(e.item.count), 1)) : L("", !0)
			]),
			e.item.note ? (P(), z("div", Mn, E(e.item.note), 1)) : L("", !0),
			a.value ? (P(), z("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: me(o, ["stop"])
			}, E(n.value ? "正在画…" : "画物品图"), 9, Nn)) : L("", !0),
			r.value ? (P(), z("div", Pn, "出图失败：" + E(r.value), 1)) : L("", !0)
		])], 10, Tn));
	}
});
// src/modules/live2d/frame.ts
function In(e) {
	return "<!doctype html><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style><script>(" + Ln.toString() + ")(" + JSON.stringify(e) + ")<\/script>";
}
function Ln(e) {
	let t = window, n = null, r = null, i = null, a = !1, o = !1, s = "", c = 0, l = !1, u = [], d = (t, n = {}) => parent.postMessage({
		channel: e,
		type: t,
		...n
	}, "*"), f = (e) => new Promise((t, n) => {
		let r = document.createElement("script");
		r.src = e, r.onload = () => t(), r.onerror = () => n(/* @__PURE__ */ Error("运行库加载失败：" + e)), document.head.append(r);
	});
	function p() {
		if (!r || !i) return;
		let e = i.layout || {}, t = innerHeight * Number(e.scale || 100) / 100, n = t / r.internalModel.height;
		r.scale.set(n), r.position.set((innerWidth - r.internalModel.width * n) * Number(e.posX ?? 50) / 100, (innerHeight - t) * Number(e.posY ?? 100) / 100);
	}
	async function m() {
		if (!r || o) return;
		let e = JSON.stringify(i.action || {});
		if (e !== s && (s = e, c++, !l)) {
			l = !0;
			try {
				for (; !o;) {
					let e = c, t = i.action || {}, n = r.internalModel.motionManager;
					n.stopAllMotions();
					let a = n.expressionManager;
					if (a && (a.reserveExpressionIndex = -1, a.currentExpression = a.defaultExpression, a.resetExpression()), t.expression) {
						let n = await r.expression(t.expression);
						if (o) return;
						if (e !== c) continue;
						n || d("warning", { message: "表情不存在：" + t.expression });
					}
					if (t.motion) {
						let n = await r.motion(t.motion, t.index || 0, 3);
						if (o) return;
						if (e !== c) continue;
						n || d("warning", { message: "动作不存在：" + t.motion + "[" + (t.index || 0) + "]" });
					}
					d("action", { action: t });
					break;
				}
			} finally {
				l = !1;
			}
		}
	}
	function h() {
		if (!n || !r) return;
		p();
		let e = !!i.paused;
		r.autoUpdate !== !e && (r.autoUpdate = !e), e ? n.stop() : n.start(), m().catch((e) => d("warning", { message: String(e?.message || e) })), e && n.render();
	}
	async function g() {
		let e = i.package, a = JSON.parse(new TextDecoder().decode(e.files[e.entry])), s = "https://stgal-local.invalid/" + e.entry.split("/").map(encodeURIComponent).join("/");
		a.url = s;
		let c = /* @__PURE__ */ new Map(), l = {
			png: "image/png",
			jpg: "image/jpeg",
			jpeg: "image/jpeg",
			webp: "image/webp",
			json: "application/json",
			wav: "audio/wav",
			mp3: "audio/mpeg"
		}, m = (t) => {
			let n = decodeURIComponent(new URL(String(t).replace(/\\/g, "/"), s).pathname.slice(1));
			if (!Object.prototype.hasOwnProperty.call(e.files, n)) throw Error("缺少模型文件：" + t);
			if (!c.has(n)) {
				let t = URL.createObjectURL(new Blob([e.files[n]], { type: l[n.split(".").pop().toLowerCase()] || "application/octet-stream" }));
				c.set(n, t), u.push(t);
			}
			return c.get(n);
		}, g = (e, t) => {
			e?.[t] && (e[t] = m(e[t]));
		}, _ = a.FileReferences;
		for (let e of [
			"Moc",
			"Physics",
			"Pose",
			"UserData",
			"DisplayInfo"
		]) g(_, e);
		for (let e = 0; e < (_.Textures || []).length; e++) g(_.Textures, e);
		for (let e of _.Expressions || []) g(e, "File");
		for (let e of Object.values(_.Motions || {})) for (let t of e) g(t, "File"), g(t, "Sound");
		let v = i.runtime;
		await f(v.pixi), o || (await f(v.core), o || (await f(v.display), o || (n = new t.PIXI.Application({
			resizeTo: window,
			backgroundAlpha: 0,
			antialias: !0,
			resolution: Math.min(devicePixelRatio || 1, 2),
			autoDensity: !0,
			autoStart: !1
		}), n.view.addEventListener("webglcontextlost", (e) => {
			e.preventDefault(), d("error", { message: "WebGL 上下文丢失" });
		}), document.body.append(n.view), r = await t.PIXI.live2d.Live2DModel.from(a, {
			autoInteract: !1,
			autoUpdate: !1
		}), o || (n.stage.addChild(r), addEventListener("resize", p), d("ready", {
			expressions: (_.Expressions || []).map((e) => e.Name).filter(Boolean),
			motions: Object.keys(_.Motions || {})
		}), h()))));
	}
	addEventListener("message", (t) => {
		let n = t.data;
		if (t.source === parent && n?.channel === e && n.type === "update") {
			if (i = {
				...i || {},
				...n.state
			}, r) return h();
			!a && i.package && (a = !0, g().catch((e) => d("error", { message: String(e?.message || e) })));
		}
	}), addEventListener("pagehide", () => {
		o = !0;
		try {
			r?.destroy(), n?.destroy(!0, {
				children: !0,
				texture: !0,
				baseTexture: !0
			});
		} catch {}
		for (let e of u) URL.revokeObjectURL(e);
	}), d("boot");
}
// src/ui/Live2dStage.vue?vue&type=script&setup=true&lang.ts
var Rn = ["srcdoc", "data-stgal-live2d-ready"], zn = 45e3, Bn = /* @__PURE__ */ M({
	__name: "Live2dStage",
	props: {
		binding: {},
		action: {},
		runtime: {},
		load: { type: Function },
		paused: { type: Boolean }
	},
	emits: ["fail", "ready"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = T(null), a = T(!1), o = "stgal-live2d-" + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)), s = In(o), c = !1, l = null, u = !1, d = !1, f = 0;
		function p(e) {
			d || (d = !0, window.clearTimeout(f), r("fail", e));
		}
		function m() {
			let e = i.value?.contentWindow;
			if (!c || !l || !e || d && !a.value) return;
			let t = {
				runtime: { ...n.runtime },
				action: { ...n.action },
				layout: {
					scale: n.binding.scale,
					posX: n.binding.posX,
					posY: n.binding.posY
				},
				paused: !!n.paused || document.hidden
			};
			u || (t.package = {
				entry: l.entry,
				files: l.files
			}), u = !0, e.postMessage({
				channel: o,
				type: "update",
				state: t
			}, "*");
		}
		function h(e) {
			if (e.source !== i.value?.contentWindow || e.data?.channel !== o) return;
			let t = e.data;
			t.type === "boot" ? (c = !0, m()) : t.type === "ready" ? (window.clearTimeout(f), a.value = !0, r("ready")) : t.type === "error" && p(t.message ?? "Live2D 加载失败");
		}
		return ye(() => {
			window.addEventListener("message", h), document.addEventListener("visibilitychange", m), f = window.setTimeout(() => p("加载超过 45 秒，请检查网络与运行库地址"), zn), n.load(n.binding.modelId).then((e) => {
				l = e, m();
			}).catch((e) => p(String(e?.message ?? e)));
		}), V(() => [
			n.action,
			n.paused,
			n.binding.scale,
			n.binding.posX,
			n.binding.posY
		], m, { deep: !0 }), be(() => {
			d = !0, window.clearTimeout(f), window.removeEventListener("message", h), document.removeEventListener("visibilitychange", m);
		}), (e, t) => (P(), z("iframe", {
			ref_key: "frame",
			ref: i,
			class: w(["stgal-live2d-frame", { "stgal-live2d-ready": a.value }]),
			title: "Live2D 角色立绘",
			sandbox: "allow-scripts",
			"aria-hidden": "true",
			tabindex: "-1",
			srcdoc: C(s),
			"data-stgal-live2d": "",
			"data-stgal-live2d-ready": a.value ? "1" : "0"
		}, null, 10, Rn));
	}
}), Vn = {
	key: 1,
	class: "stgal-adv-scene"
}, Hn = { class: "stgal-adv-cast" }, Un = ["data-stgal-actor"], Wn = ["src", "alt"], Gn = { key: 2 }, Kn = {
	key: 0,
	class: "stgal-adv-name"
}, qn = { class: "stgal-adv-text" }, Jn = {
	key: 1,
	class: "stgal-adv-hint"
}, Yn = /* @__PURE__ */ M({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => t.store.current.value), r = R(() => t.store.slots.value), i = R(() => t.store.scene.value), a = R(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), o = R(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}), s = R(() => n.value?.event.kind === "thought"), c = R(() => {
			let e = n.value;
			if (!e) return null;
			let t = e.event;
			return t.kind !== "say" && t.kind !== "thought" ? null : r.value.left === t.character ? "left" : r.value.right === t.character ? "right" : null;
		});
		function l() {
			let e = i.value;
			return [
				e.location,
				e.time,
				e.weather
			].filter(Boolean).join(" · ");
		}
		let u = T(/* @__PURE__ */ new Set()), d = T(null), f = R(() => {
			let e = n.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") && (d.value = e.character), d.value;
		});
		function p(e) {
			let n = ke.value;
			if (!n || !e || e !== f.value || u.value.has(e)) return null;
			let r = n.binding(e);
			return r ? {
				provider: n,
				binding: r,
				action: n.action(e, t.store.looks.value.get(e)?.mood ?? "")
			} : null;
		}
		function m(e, t) {
			u.value = /* @__PURE__ */ new Set([...u.value, e]), ke.value?.markFailed(e, t);
		}
		return (t, i) => (P(), z("div", {
			class: "stgal-adv",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (P(), z("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: D({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : L("", !0),
			l() ? (P(), z("div", Vn, E(l()), 1)) : L("", !0),
			F("div", Hn, [(P(), z(B, null, N(["left", "right"], (t) => (P(), z(B, { key: t }, [r.value[t] ? (P(), z("div", {
				key: 0,
				class: w(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": c.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(r.value[t])
				}]]),
				"data-stgal-actor": r.value[t]
			}, [p(r.value[t]) ? (P(), j(Bn, {
				key: p(r.value[t]).binding.modelId,
				binding: p(r.value[t]).binding,
				action: p(r.value[t]).action,
				runtime: p(r.value[t]).provider.runtime(),
				load: p(r.value[t]).provider.load,
				onFail: (e) => m(r.value[t], e)
			}, null, 8, [
				"binding",
				"action",
				"runtime",
				"load",
				"onFail"
			])) : e.store.spriteUrl(r.value[t]) ? (P(), z("img", {
				key: 1,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value[t]),
				alt: r.value[t],
				draggable: "false"
			}, null, 8, Wn)) : (P(), z("span", Gn, E(r.value[t]), 1))], 10, Un)) : L("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (P(), j(wn, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : n.value?.event.kind === "item" ? (P(), j(Fn, {
				key: n.value.index,
				item: n.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : L("", !0),
			n.value?.event.kind !== "image" && n.value?.event.kind !== "item" ? (P(), z("div", {
				key: 4,
				class: w(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }])
			}, [
				a.value ? (P(), z("div", Kn, E(a.value), 1)) : L("", !0),
				F("div", qn, E(o.value), 1),
				e.store.atEnd.value ? L("", !0) : (P(), z("div", Jn, "▼"))
			], 2)) : L("", !0)
		]));
	}
}), Xn = { class: "stgal-nvl-side stgal-nvl-side-left" }, Zn = ["data-stgal-actor"], Qn = ["src", "alt"], $n = { key: 1 }, er = {
	key: 0,
	class: "stgal-nvl-name"
}, tr = {
	key: 3,
	class: "stgal-nvl-text"
}, nr = { class: "stgal-nvl-side stgal-nvl-side-right" }, rr = ["data-stgal-actor"], ir = ["src", "alt"], ar = { key: 1 }, or = /* @__PURE__ */ M({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => t.store.slots.value), r = R(() => t.store.visibleHistory.value), i = R(() => t.store.current.value), a = R(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = T(null);
		V(() => t.store.cursor.value, async () => {
			await ve(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (P(), z("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (P(), z("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: D({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : L("", !0),
			F("div", Xn, [n.value.left ? (P(), z("div", {
				key: 0,
				class: w(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (P(), z("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, Qn)) : (P(), z("span", $n, E(n.value.left), 1))], 10, Zn)) : L("", !0)]),
			F("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(P(!0), z(B, null, N(r.value, (t) => (P(), z("div", {
				key: t.index,
				class: w(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (P(), z("span", er, E(s(t)), 1)) : L("", !0), t.event.kind === "image" ? (P(), j(wn, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (P(), j(Fn, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : (P(), z("span", tr, E(c(t)), 1))], 2))), 128))], 512),
			F("div", nr, [n.value.right ? (P(), z("div", {
				key: 0,
				class: w(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (P(), z("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, ir)) : (P(), z("span", ar, E(n.value.right), 1))], 10, rr)) : L("", !0)])
		]));
	}
}), sr = { class: "stgal-log" }, cr = ["onClick"], lr = {
	key: 0,
	class: "stgal-log-name"
}, ur = {
	key: 3,
	class: "stgal-log-text"
}, dr = /* @__PURE__ */ M({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = R(() => t.store.steps.value.filter(dn));
		function r(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function i(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		function a(e) {
			t.store.cursor.value = e, t.store.follow.value = !1;
		}
		return (t, o) => (P(), z("div", sr, [(P(!0), z(B, null, N(n.value, (t) => (P(), z("div", {
			key: t.index,
			class: w(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (P(), z("span", lr, E(r(t)), 1)) : L("", !0), t.event.kind === "image" ? (P(), j(wn, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (P(), j(Fn, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : (P(), z("span", ur, E(i(t)), 1))], 10, cr))), 128))]));
	}
}), fr = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, pr = { class: "stgal-stage" }, mr = { class: "stgal-stage-bar" }, hr = { class: "stgal-layout-switch" }, gr = ["data-stgal-layout", "onClick"], _r = { class: "stgal-stage-controls" }, vr = ["disabled"], yr = ["disabled"], br = ["disabled"], xr = { class: "stgal-stage-body" }, Sr = {
	key: 1,
	class: "stgal-empty"
}, Cr = /* @__PURE__ */ M({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = bn(n.host, n.settings), a = xe(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = R(() => [i.slots.value.left, i.slots.value.right]);
		V([
			i.steps,
			i.cursor,
			De
		], () => De.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
		let c = [
			{
				kind: "adv",
				label: "ADV"
			},
			{
				kind: "nvl",
				label: "舞台"
			},
			{
				kind: "log",
				label: "日志"
			}
		], l = R(() => {
			switch (i.layout.value) {
				case "nvl": return or;
				case "log": return dr;
				default: return Yn;
			}
		});
		function u(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let d = null;
		return ye(() => {
			i.refresh(), d = Ee(n.host, () => void i.refresh()), document.addEventListener("keydown", u);
		}), be(() => {
			De.value?.stop(), d?.(), document.removeEventListener("keydown", u);
		}), (e, t) => (P(), z("div", fr, [F("div", pr, [F("header", mr, [
			t[4] ||= F("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			F("nav", hr, [(P(), z(B, null, N(c, (e) => F("button", {
				key: e.kind,
				type: "button",
				class: w(["stgal-layout-btn", { "stgal-layout-btn-active": C(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => C(i).setLayout(e.kind)
			}, E(e.label), 11, gr)), 64))]),
			F("div", _r, [
				F("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: C(i).atStart.value,
					onClick: t[0] ||= (e) => C(i).prev()
				}, "⟨", 8, vr),
				F("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: C(i).atEnd.value,
					onClick: t[1] ||= (e) => C(i).next()
				}, "⟩", 8, yr),
				F("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: C(i).atEnd.value,
					onClick: t[2] ||= (e) => C(i).jumpToEnd()
				}, "⇥", 8, br),
				F("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), F("main", xr, [
			o ? (P(), j(C(a), {
				key: 0,
				scene: C(i).scene.value,
				cast: s.value
			}, null, 8, ["scene", "cast"])) : L("", !0),
			(P(), j(_e(l.value), { store: C(i) }, null, 8, ["store"])),
			C(i).steps.value.length ? L("", !0) : (P(), z("div", Sr, "当前聊天没有可演出的内容。"))
		])])]));
	}
}), wr = "stgal-root", $ = null;
function Tr(e, t) {
	if (document.getElementById(wr)) return;
	let n = document.createElement("div");
	n.id = wr, document.body.appendChild(n), $ = ge(Cr, {
		host: e,
		settings: t,
		onClose: () => Er()
	}), $.mount(n);
}
function Er() {
	$ &&= ($.unmount(), null), document.getElementById(wr)?.remove();
}
// src/cg/auto.ts
var Dr = !1;
async function Or(e, t) {
	if (Dr) return 0;
	Dr = !0;
	let n = 0;
	try {
		let r = (await Ce(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = un(r.map((e) => we(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!fe(e, o)) try {
				await k(e, t, o, yn(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Dr = !1;
	}
	return n;
}
function kr(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.cg.auto && Or(e, t);
	});
}
// src/main.ts
async function Ar() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Ae();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = p(e);
	n(t.theme), ie(e, t);
	let r = {
		openReader: () => Tr(e, t),
		closeReader: () => Er()
	};
	Pe(e, t, r), an(e, t, r), ot(e, t), kr(e, t), Me(), await G({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function jr() {
	Ar();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, jr) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", jr, { once: !0 }) : jr();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
