import { A as e, D as t, E as n, F as r, I as i, M as a, N as o, O as s, P as c, T as l, j as u, k as d, n as f, r as p, t as m } from "./modules/settings.js";
import { o as h } from "./modules/nai.js";
import { a as g, c as _, d as v, n as y, o as b, p as ee, t as x } from "./modules/store.js";
import { T as S, et as C, m as w, p as te, rt as T, tt as E, v as ne } from "./modules/reactivity.esm-bundler.js";
import { a as re, c as ie, d as ae, f as D, h as oe, i as O, l as se, m as ce, n as le, p as ue, r as de, s as fe, t as pe, u as me } from "./modules/service.js";
import { a as he, n as ge, r as k, t as _e } from "./modules/runtime-dom.esm-bundler.js";
import { _ as ve, a as A, d as j, f as ye, g as M, h as N, i as P, l as F, m as be, o as I, p as xe, r as L, s as R, t as z, u as Se, v as Ce, y as B } from "./modules/runtime-core.esm-bundler.js";
import { t as we } from "./modules/stats-hook.js";
import { t as Te } from "./modules/chat.js";
import { r as Ee } from "./modules/directive-tags.js";
import { r as De } from "./modules/character-hook.js";
import { t as Oe } from "./modules/events.js";
import { t as ke } from "./modules/bgm-hook.js";
import { n as Ae, t as V } from "./modules/item-hook.js";
// src/host/context.ts
function je() {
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
var Me = /* @__PURE__ */ new Map();
function H(e, t) {
	Me.has(e) || Me.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function U(e) {
	for (let t of Me.values()) {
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
function Ne() {
	H("hello", () => import("./modules/hello.js")), H("state", () => import("./modules/state.js")), H("gallery", () => import("./modules/gallery.js")), H("items", () => import("./modules/items.js")), H("bgm", () => import("./modules/bgm.js")), H("profile", () => import("./modules/profile.js")), H("stats", () => import("./modules/stats.js"));
}
// src/ui/wand-entry.ts
var Pe = "stgal-wand-entry";
function Fe(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Pe)) return;
	let i = document.createElement("div");
	i.id = Pe, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Ie(t);
}
function Ie(e) {
	let t = document.getElementById(Pe);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Le = "igs-character-card", W = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Re(e) {
	let t = W(e), n = {};
	for (let [e, r] of Object.entries(W(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(W(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(W(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(W(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(W(n))) {
			let n = {};
			for (let [e, t] of Object.entries(W(W(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(W(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function ze(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Be = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function Ve(e, t) {
	let n = [];
	for (let r of Object.values(W(e))) {
		let e = W(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = W(e.files), o = null;
		for (let n of Be) {
			let r = W(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = ze(e[n]);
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
function He(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Le} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: Re(n.library),
		images: Ve(n.images, i),
		moodGroups: a(n.moodGroups),
		timeGroups: a(n.timeGroups),
		weatherGroups: a(n.weatherGroups),
		spriteLayouts: W(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Ue(e) {
	return He(h(e));
}
function We(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function Ge(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Ke(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = o(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of u(a)) if (e[t]) return {
		ref: e[t],
		slot: t,
		quality: "tier-fallback"
	};
	if (r && e.默认) return {
		ref: e.默认,
		slot: "默认",
		quality: "default"
	};
	if (e.平和) return {
		ref: e.平和,
		slot: "平和",
		quality: "calm"
	};
	let s = Object.keys(e).find((t) => e[t]);
	return s ? {
		ref: e[s],
		slot: s,
		quality: "any"
	} : null;
}
function qe(e, t, n, r, i = "") {
	let a = Ge(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Ke(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Ke(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function Je(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = o(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function Ye(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Xe(e, t, n) {
	let r = Ye(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = Je(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = Je(r.weathers, n.weather, t.weatherGroups);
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
function Ze(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Qe() {
	let t = w([]), n = w(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	function a() {
		let n = [], r = [], i = [];
		for (let a of t.value) n = e(n, a.moodGroups), r = e(r, a.timeGroups), i = e(i, a.weatherGroups);
		return {
			moodGroups: n,
			timeGroups: r,
			weatherGroups: i
		};
	}
	async function o(e) {
		let n = [];
		for (let t of e) {
			let e = await b(t);
			e && n.push(e);
		}
		t.value = n;
	}
	function s(e, t) {
		n.value;
		let a = We(t);
		if (!a) return {
			url: t,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = r.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (i.has(o) || (i.add(o), g(e.characterName, a).then((e) => {
			e && r.set(o, URL.createObjectURL(e)), i.delete(o), n.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(e) {
		for (let n of t.value) {
			let t = Ge(n.library, e);
			if (t) return t;
		}
		return e;
	}
	function l(e, n, r = "") {
		let i = a();
		for (let a of t.value) {
			let t = qe(a.library, i, e, n, r);
			if (t.ref) return s(a, t.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function u(e) {
		if (!e.location && !e.time) return {
			url: null,
			pending: !1
		};
		let n = a();
		for (let r of t.value) {
			let t = Xe(r.library, n, e);
			if (t.ref) return s(r, t.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function d() {
		for (let e of r.values()) URL.revokeObjectURL(e);
		r.clear();
	}
	return {
		packs: t,
		version: n,
		load: o,
		canonicalName: c,
		sprite: l,
		background: u,
		dispose: d
	};
}
// src/prompt/inject.ts
var $e = "ST-GaL", et = 1, tt = 0, nt = 40, rt = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function G(e) {
	return e.length > nt ? `${e.slice(0, nt).join("、")}等` : e.join("、");
}
function it(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${G(o)}）`), i.length && (s += `：表情 ${G(i)}`), a.length && (s += `；服装 ${G(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${G(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${G(n)}`), r.join("\n");
}
function at(e) {
	let t = it(e);
	return t ? `${rt}\n${t}` : rt;
}
function ot(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? at(n) : "";
	r.setExtensionPrompt($e, i, et, t.prompt.depth, !1, tt);
}
// src/prompt/sync.ts
async function K(e, t) {
	let n = [];
	for (let t of Ze(e)) try {
		let e = await b(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	ot(e, t, n);
}
function st(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void K(e, t)), K(e, t);
}
// src/ui/theme-panel.ts
function ct(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function lt(e) {
	let t = e.theme, n = t.accent || c[t.preset].accent;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>主题</span>
            <select class="text_pole" data-stgal-theme="preset">${Object.keys(c).map((e) => `<option value="${e}" ${e === t.preset ? "selected" : ""}>${c[e].label}</option>`).join("")}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${ct(t.customCss)}</textarea>
        </details>
    `;
}
function ut(e, t, n) {
	let a = (e) => {
		n.theme = i({
			...n.theme,
			...e
		}), r(n.theme), p(t);
	}, o = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), s = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, l = o("accent");
	o("preset").addEventListener("change", (e) => {
		a({ preset: e.target.value }), n.theme.accent || (l.value = c[n.theme.preset].accent);
	}), l.addEventListener("input", () => a({ accent: l.value })), o("accent-reset").addEventListener("click", () => {
		a({ accent: "" }), l.value = c[n.theme.preset].accent;
	}), o("fontScale").addEventListener("input", (e) => {
		a({ fontScale: Number(e.target.value) }), s("fontScale", `${Math.round(n.theme.fontScale * 100)}%`);
	}), o("dialogOpacity").addEventListener("input", (e) => {
		a({ dialogOpacity: Number(e.target.value) }), s("dialogOpacity", `${Math.round(n.theme.dialogOpacity * 100)}%`);
	}), o("spriteHeight").addEventListener("input", (e) => {
		a({ spriteHeight: Number(e.target.value) }), s("spriteHeight", `${n.theme.spriteHeight}%`);
	});
	let u = null;
	o("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		u && clearTimeout(u), u = setTimeout(() => a({ customCss: t }), 300);
	});
}
// src/ui/draw-panel.ts
function q(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function dt(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${q(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${q(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${q(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${q(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function ft(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of ie()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : q(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = ue();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = oe(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${q(e.version)} 可用 · 白名单 ${q(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = ue();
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
			await ce(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await D(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${q(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = f({
			...n,
			draw: n.draw
		}).draw, p(t), o();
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
			let r = await me(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && x(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${q(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), D(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), m = () => {
		n.cg = f({
			...n,
			cg: n.cg
		}).cg, p(t);
	};
	d("auto").addEventListener("change", (e) => {
		n.cg.auto = e.target.checked, m();
	});
	for (let e of ["width", "height"]) d(e).addEventListener("change", (t) => {
		n.cg[e] = Number(t.target.value), m(), t.target.value = String(n.cg[e]);
	});
	d("negativePrompt").addEventListener("change", (e) => {
		n.cg.negativePrompt = e.target.value, m();
	});
}
// src/studio/cutout.ts
var pt = {
	tolerance: 40,
	feather: !0
};
function mt(e, t, n) {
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
function ht(e, t, n, r = pt) {
	let [i, a, o] = mt(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function gt(e, t = pt) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return ht(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function _t(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function vt(e, t, r, i, a, o, s) {
	let c = n(t, r), l = await se(e, {
		prompt: c,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: d(t.seed, i),
		baseImage: s ? {
			blob: s.blob,
			strength: s.strength,
			noise: 0
		} : void 0,
		signal: o
	});
	return {
		blob: a ? await gt(l.blob, a) : l.blob,
		raw: l.blob,
		seed: l.seed,
		prompt: c,
		channel: l.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var yt = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, bt = { class: "stgal-studio-head" }, xt = { class: "stgal-studio-card" }, St = { class: "stgal-studio-form" }, Ct = { class: "stgal-studio-row" }, wt = ["value"], Tt = ["value"], Et = { class: "stgal-studio-row" }, Dt = { class: "stgal-studio-row stgal-studio-row-top" }, Ot = { class: "stgal-studio-row" }, kt = { class: "stgal-studio-row" }, At = ["disabled"], jt = { class: "stgal-studio-row" }, Mt = ["disabled"], Nt = { class: "stgal-studio-moods" }, Pt = ["value"], Ft = { class: "stgal-studio-actions" }, It = ["disabled"], Lt = ["disabled"], Rt = ["disabled"], zt = { "data-stgal-studio-mode": "" }, Bt = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Vt = { class: "stgal-studio-grid" }, Ht = ["data-stgal-studio-cell", "data-stgal-studio-state"], Ut = { class: "stgal-studio-thumb" }, Wt = ["src", "alt"], Gt = { key: 1 }, Kt = {
	key: 2,
	class: "stgal-studio-error"
}, qt = { key: 3 }, Jt = { class: "stgal-studio-cell-bar" }, Yt = { key: 0 }, Xt = ["onUpdate:modelValue"], Zt = ["disabled", "onClick"], J = "平和", Qt = /* @__PURE__ */ j({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: n }) {
		let r = e, i = n, a = Ze(r.host)[0] ?? "", o = r.settings.studio, c = w(o.dna[0]?.name ?? ""), u = te(structuredClone(o.dna[0] ?? t(""))), d = w([...o.moods]), f = te(/* @__PURE__ */ new Map()), m = w(!1), h = w(""), g = w(null), _ = w(""), v = null, y = (e) => {
			let t = f.get(e);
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
			}, f.set(e, t)), t;
		}, b = L(() => [...f].filter(([, e]) => e.state === "done" && e.keep && e.blob)), x = L(() => !m.value && !!u.name.trim() && !!u.appearance.trim());
		function C() {
			let e = s(u);
			if (!e) return;
			let t = o.dna.findIndex((t) => t.name === (c.value || e.name));
			t >= 0 ? o.dna.splice(t, 1, e) : o.dna.push(e), c.value = e.name, o.moods = [...d.value], p(r.host);
		}
		function E() {
			for (let e of f.values()) e.url && URL.revokeObjectURL(e.url);
			f.clear();
		}
		function ne(e) {
			let n = o.dna.find((t) => t.name === e);
			Object.assign(u, structuredClone(n ?? t(""))), c.value = n?.name ?? "", E();
		}
		function re() {
			u.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function ie() {
			let e = await fe(r.settings);
			g.value = e ? e.img2img : null, _.value = e?.label ?? "";
		}
		let ae = L(() => g.value === null ? "没有可用的出图通道" : g.value ? `图生图差分（${_.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${_.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function D(e) {
			let t = f.get(J);
			return t?.state === "done" && t.raw && t.key === _t(e) ? t.raw : null;
		}
		async function oe(e, t) {
			let n = y(e);
			n.state = "running", n.error = "";
			try {
				let i = s(u);
				if (!i) throw Error("请先填写角色名");
				let a = o.cutout ? {
					tolerance: o.tolerance,
					feather: !0
				} : null, c = e !== J && g.value ? D(i) : null;
				if (e !== J && g.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: o.strength
				} : void 0, d = await vt(r.settings, i, e, t, a, v?.signal, l);
				n.url && URL.revokeObjectURL(n.url), Object.assign(n, {
					state: "done",
					url: URL.createObjectURL(d.blob),
					blob: d.blob,
					raw: d.raw,
					key: _t(i),
					seed: d.seed,
					attempt: t
				});
			} catch (e) {
				n.state = "error", n.error = e?.message ?? String(e);
			}
		}
		async function O(e, t) {
			if (x.value) {
				C(), m.value = !0, h.value = "", v = new AbortController();
				try {
					await ie();
					for (let n of e) if (v.signal.aborted || (await oe(n, t(n)), n === J && g.value && y(n).state !== "done")) break;
				} finally {
					m.value = !1, v = null;
				}
			}
		}
		let se = () => O([J], () => 0);
		function ce() {
			let e = s(u), t = d.value.filter((e) => e !== J && y(e).state !== "done");
			return O(!e || !D(e) || d.value.includes(J) && y(J).state !== "done" ? [J, ...t] : t, () => 0);
		}
		async function le(e) {
			await O([e], () => y(e).attempt + 1), e === J && g.value && [...f].some(([e, t]) => e !== J && t.state === "done") && (h.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ue = () => v?.abort();
		async function de() {
			if (!m.value && a && b.value.length) {
				C(), m.value = !0;
				try {
					let e = b.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ee(a, u.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: a } })), h.value = `已写入「${a}」图包：${u.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					h.value = `写入失败：${e?.message ?? e}`;
				} finally {
					m.value = !1;
				}
			}
		}
		return Ce(d, () => {
			o.moods = [...d.value], p(r.host);
		}), be(() => void ie()), xe(() => {
			v?.abort(), E();
		}), (t, n) => (N(), R("div", yt, [
			P("header", bt, [
				n[15] ||= P("b", null, "立绘工坊", -1),
				P("span", xt, "写入角色卡：" + T(S(a) || "（未打开角色聊天）"), 1),
				P("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => i("close")
				}, "✕")
			]),
			P("section", St, [
				P("div", Ct, [n[17] ||= P("label", null, "已存角色", -1), P("select", {
					value: c.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => ne(e.target.value)
				}, [n[16] ||= P("option", { value: "" }, "（新角色）", -1), (N(!0), R(z, null, M(S(o).dna, (e) => (N(), R("option", {
					key: e.name,
					value: e.name
				}, T(e.name), 9, Tt))), 128))], 40, wt)]),
				P("div", Et, [n[18] ||= P("label", null, "角色名", -1), B(P("input", {
					"onUpdate:modelValue": n[2] ||= (e) => u.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[k, u.name]])]),
				P("div", Dt, [n[19] ||= P("label", null, "外观标签", -1), B(P("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => u.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[k, u.appearance]])]),
				P("div", Ot, [n[20] ||= P("label", null, "负面词", -1), B(P("input", {
					"onUpdate:modelValue": n[4] ||= (e) => u.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[k, u.negativePrompt]])]),
				P("div", kt, [
					n[21] ||= P("label", null, "尺寸", -1),
					B(P("input", {
						"onUpdate:modelValue": n[5] ||= (e) => u.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						k,
						u.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= P("span", null, "×", -1),
					B(P("input", {
						"onUpdate:modelValue": n[6] ||= (e) => u.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						k,
						u.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= P("label", null, "种子", -1),
					B(P("input", {
						"onUpdate:modelValue": n[7] ||= (e) => u.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						k,
						u.seed,
						void 0,
						{ number: !0 }
					]]),
					P("button", {
						type: "button",
						title: "换一个种子",
						disabled: m.value,
						onClick: re
					}, "🎲", 8, At)
				]),
				P("div", jt, [
					P("label", null, [B(P("input", {
						"onUpdate:modelValue": n[8] ||= (e) => S(o).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => S(p)(e.host)
					}, null, 544), [[ge, S(o).cutout]]), n[24] ||= F(" 抠除纯色背景", -1)]),
					n[25] ||= P("label", null, "容差", -1),
					B(P("input", {
						"onUpdate:modelValue": n[10] ||= (e) => S(o).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => S(p)(e.host)
					}, null, 544), [[
						k,
						S(o).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= P("label", null, "差分强度", -1),
					B(P("input", {
						"onUpdate:modelValue": n[12] ||= (e) => S(o).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: g.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => S(p)(e.host)
					}, null, 40, Mt), [[
						k,
						S(o).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				P("div", Nt, [(N(!0), R(z, null, M(S(l), (e) => (N(), R("label", { key: e }, [B(P("input", {
					"onUpdate:modelValue": n[14] ||= (e) => d.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Pt), [[ge, d.value]]), F(" " + T(e), 1)]))), 128))]),
				P("div", Ft, [
					P("button", {
						type: "button",
						disabled: !x.value,
						"data-stgal-studio-action": "base",
						onClick: se
					}, "试画底图（平和）", 8, It),
					P("button", {
						type: "button",
						disabled: !x.value,
						"data-stgal-studio-action": "all",
						onClick: ce
					}, "批量生成所选表情", 8, Lt),
					m.value ? (N(), R("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ue
					}, "停止")) : I("", !0),
					P("button", {
						type: "button",
						disabled: m.value || !S(a) || !b.value.length,
						"data-stgal-studio-action": "commit",
						onClick: de
					}, " 写入图包（" + T(b.value.length) + "） ", 9, Rt)
				]),
				P("small", zt, T(ae.value), 1),
				h.value ? (N(), R("div", Bt, T(h.value), 1)) : I("", !0)
			]),
			P("section", Vt, [(N(!0), R(z, null, M(d.value, (e) => (N(), R("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": y(e).state
			}, [P("div", Ut, [y(e).url ? (N(), R("img", {
				key: 0,
				src: y(e).url,
				alt: e
			}, null, 8, Wt)) : y(e).state === "running" ? (N(), R("span", Gt, "出图中…")) : y(e).state === "error" ? (N(), R("span", Kt, T(y(e).error), 1)) : (N(), R("span", qt, "未生成"))]), P("div", Jt, [
				P("b", null, T(e), 1),
				y(e).state === "done" ? (N(), R("label", Yt, [B(P("input", {
					"onUpdate:modelValue": (t) => y(e).keep = t,
					type: "checkbox"
				}, null, 8, Xt), [[ge, y(e).keep]]), n[27] ||= F(" 保留", -1)])) : I("", !0),
				P("button", {
					type: "button",
					disabled: !x.value,
					title: "换种子重画这一张",
					onClick: (t) => le(e)
				}, "↻", 8, Zt)
			])], 8, Ht))), 128))])
		]));
	}
}), $t = "stgal-studio-root", Y = null;
function en(e, t) {
	if (Y) return;
	let n = document.createElement("div");
	n.id = $t, n.className = "stgal-studio-overlay", document.body.appendChild(n), Y = _e(Qt, {
		host: e,
		settings: t,
		onClose: tn
	}), Y.mount(n);
}
function tn() {
	Y?.unmount(), Y = null, document.getElementById($t)?.remove();
}
// src/ui/settings-panel.ts
var nn = "stgal-settings-panel";
function rn(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function an(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function X(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function on(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(nn)) return;
	let i = document.createElement("div");
	i.id = nn, i.innerHTML = `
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
                <div data-stgal="theme">${lt(t)}</div>
                <hr>
                <div data-stgal="draw">${dt(t)}</div>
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
		t.entry.wand = n.target.checked, Ie(t), p(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, p(e), K(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), p(e), K(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, p(e);
	}), a("mod-stats").addEventListener("change", (n) => {
		t.modules.stats = n.target.checked, p(e), U({
			host: e,
			settings: t
		});
	}), a("mod-shop").addEventListener("change", (n) => {
		t.modules.shop = n.target.checked, p(e), we.value?.refresh();
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, p(e), U({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, p(e), U({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, p(e), U({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, p(e), U({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, p(e), U({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => en(e, t)), ut(a("theme"), e, t), ft(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			sn(e, t, a.settings), X("success", "设置已导入。"), i.remove(), on(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			X("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				X("success", `已导入角色卡「${await cn(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				X("error", `导入失败：${e.message}`);
			}
			await l(), K(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await y(i), await l(), K(e, t));
	});
	async function l() {
		try {
			let e = await _();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${rn(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${an(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${rn(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${rn(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), Z && window.removeEventListener("stgal:packs-changed", Z), Z = () => {
		l(), K(e, t);
	}, window.addEventListener("stgal:packs-changed", Z);
}
var Z = null;
function sn(e, t, n) {
	Object.assign(t, f(n)), p(e), r(t.theme), Ie(t), K(e, t);
}
async function cn(e) {
	let t = Ue(new Uint8Array(await e.arrayBuffer()));
	return await v(t), t.characterName;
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
function Q(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && dn(t)) return n;
	}
	return -1;
}
function mn(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && dn(t)) return n;
	}
	return -1;
}
function hn(e) {
	return mn(e, e.length);
}
// src/stage/slots.ts
function gn(e, t) {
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
function _n(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function vn(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(_n(n)) : n.index > t && a.push(_n(n)) : n.floor === r - 1 && n.index < t && i.push(_n(n));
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
function yn(e, t) {
	let n = ne([]), r = w(-1), i = w(t.layout), a = w(!0), o = Qe(), s = ne(/* @__PURE__ */ new Map()), c = w(0), l = L(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = L(() => fn(n.value, r.value)), d = L(() => Q(n.value, r.value) < 0), f = L(() => mn(n.value, r.value) < 0), m = L(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), h = L(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return gn(e).slots;
	}), g = L(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || De(r.character)
			});
		}
		return e;
	});
	function _(e) {
		if (!e) return null;
		let t = g.value.get(e);
		return o.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let v = L(() => o.background(u.value).url);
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
		let r = pe(e, n);
		return {
			target: n,
			url: r ? le(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: de.get(re(n)) ?? null
		};
	}
	async function ee(r) {
		let i = y(r);
		if (i) try {
			await O(e, t, i, vn(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function x() {
		let e = Q(n.value, r.value);
		e >= 0 && (r.value = e), a.value = Q(n.value, r.value) < 0;
	}
	function S() {
		let e = mn(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function C() {
		r.value = hn(n.value), a.value = !0;
	}
	function te(n) {
		i.value = n, t.layout = n, p(e);
	}
	async function T() {
		await o.load(Ze(e));
		let t = await Te(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => {
			let t = Ee(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = o.canonicalName(e.character));
			return t;
		});
		n.value = un(i), (a.value || r.value >= n.value.length) && (r.value = hn(n.value));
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
		atStart: f,
		assets: o,
		looks: g,
		spriteUrl: _,
		backgroundUrl: v,
		cgView: b,
		generateCgAt: ee,
		next: x,
		prev: S,
		jumpToEnd: C,
		setLayout: te,
		refresh: T
	};
}
// src/ui/CgSlot.vue?vue&type=script&setup=true&lang.ts
var bn = ["data-stgal-cg-slot", "data-stgal-cg-state"], xn = ["src", "title"], Sn = {
	key: 1,
	class: "stgal-cg-status"
}, Cn = /* @__PURE__ */ j({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = w(""), r = L(() => t.store.cgView(t.step)), i = L(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = L(() => {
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
		return (t, n) => (N(), R("div", {
			class: C(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (N(), R("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, xn)) : I("", !0), i.value === "done" ? e.variant === "stage" ? (N(), R("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: he(o, ["stop"])
		}, "↻")) : I("", !0) : (N(), R("div", Sn, [P("span", null, T(a.value), 1), i.value === "empty" || i.value === "error" ? (N(), R("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: he(o, ["stop"])
		}, T(i.value === "error" ? "重试" : "生成插图"), 1)) : I("", !0)]))], 10, bn));
	}
}), wn = ["data-stgal-item"], Tn = { class: "stgal-item-icon" }, En = ["src"], Dn = { key: 1 }, On = { class: "stgal-item-info" }, kn = { class: "stgal-item-title" }, An = { key: 0 }, jn = {
	key: 0,
	class: "stgal-item-note"
}, Mn = ["disabled"], Nn = {
	key: 2,
	class: "stgal-item-error"
}, Pn = /* @__PURE__ */ j({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = w(!1), r = w(""), i = L(() => (Ae.value, V.value?.url(t.item.name) ?? null)), a = L(() => !!V.value && !Ae.value[t.item.name]);
		async function o() {
			if (V.value && !n.value) {
				n.value = !0, r.value = "";
				try {
					await V.value.draw(t.item.name, t.item.note);
				} catch (e) {
					r.value = e?.message ?? String(e);
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, s) => (N(), R("div", {
			class: C(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [P("div", Tn, [i.value ? (N(), R("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, En)) : (N(), R("span", Dn, "🎁"))]), P("div", On, [
			P("div", kn, [
				s[0] ||= F("获得 ", -1),
				P("b", null, T(e.item.name), 1),
				s[1] ||= F(),
				e.item.count > 1 ? (N(), R("span", An, "×" + T(e.item.count), 1)) : I("", !0)
			]),
			e.item.note ? (N(), R("div", jn, T(e.item.note), 1)) : I("", !0),
			a.value ? (N(), R("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: he(o, ["stop"])
			}, T(n.value ? "正在画…" : "画物品图"), 9, Mn)) : I("", !0),
			r.value ? (N(), R("div", Nn, "出图失败：" + T(r.value), 1)) : I("", !0)
		])], 10, wn));
	}
}), Fn = {
	key: 1,
	class: "stgal-adv-scene"
}, In = { class: "stgal-adv-cast" }, Ln = ["data-stgal-actor"], Rn = ["src", "alt"], zn = { key: 1 }, Bn = {
	key: 0,
	class: "stgal-adv-name"
}, Vn = { class: "stgal-adv-text" }, Hn = {
	key: 1,
	class: "stgal-adv-hint"
}, Un = /* @__PURE__ */ j({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.current.value), r = L(() => t.store.slots.value), i = L(() => t.store.scene.value), a = L(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), o = L(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}), s = L(() => n.value?.event.kind === "thought"), c = L(() => {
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
		return (t, i) => (N(), R("div", {
			class: "stgal-adv",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (N(), R("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: E({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : I("", !0),
			l() ? (N(), R("div", Fn, T(l()), 1)) : I("", !0),
			P("div", In, [(N(), R(z, null, M(["left", "right"], (t) => (N(), R(z, { key: t }, [r.value[t] ? (N(), R("div", {
				key: 0,
				class: C(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": c.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(r.value[t])
				}]]),
				"data-stgal-actor": r.value[t]
			}, [e.store.spriteUrl(r.value[t]) ? (N(), R("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value[t]),
				alt: r.value[t],
				draggable: "false"
			}, null, 8, Rn)) : (N(), R("span", zn, T(r.value[t]), 1))], 10, Ln)) : I("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (N(), A(Cn, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : n.value?.event.kind === "item" ? (N(), A(Pn, {
				key: n.value.index,
				item: n.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : I("", !0),
			n.value?.event.kind !== "image" && n.value?.event.kind !== "item" ? (N(), R("div", {
				key: 4,
				class: C(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }])
			}, [
				a.value ? (N(), R("div", Bn, T(a.value), 1)) : I("", !0),
				P("div", Vn, T(o.value), 1),
				e.store.atEnd.value ? I("", !0) : (N(), R("div", Hn, "▼"))
			], 2)) : I("", !0)
		]));
	}
}), Wn = { class: "stgal-nvl-side stgal-nvl-side-left" }, Gn = ["data-stgal-actor"], Kn = ["src", "alt"], qn = { key: 1 }, Jn = {
	key: 0,
	class: "stgal-nvl-name"
}, Yn = {
	key: 3,
	class: "stgal-nvl-text"
}, Xn = { class: "stgal-nvl-side stgal-nvl-side-right" }, Zn = ["data-stgal-actor"], Qn = ["src", "alt"], $n = { key: 1 }, er = /* @__PURE__ */ j({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.slots.value), r = L(() => t.store.visibleHistory.value), i = L(() => t.store.current.value), a = L(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = w(null);
		Ce(() => t.store.cursor.value, async () => {
			await ye(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (N(), R("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (N(), R("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: E({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : I("", !0),
			P("div", Wn, [n.value.left ? (N(), R("div", {
				key: 0,
				class: C(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (N(), R("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, Kn)) : (N(), R("span", qn, T(n.value.left), 1))], 10, Gn)) : I("", !0)]),
			P("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(N(!0), R(z, null, M(r.value, (t) => (N(), R("div", {
				key: t.index,
				class: C(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (N(), R("span", Jn, T(s(t)), 1)) : I("", !0), t.event.kind === "image" ? (N(), A(Cn, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (N(), A(Pn, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : (N(), R("span", Yn, T(c(t)), 1))], 2))), 128))], 512),
			P("div", Xn, [n.value.right ? (N(), R("div", {
				key: 0,
				class: C(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (N(), R("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, Qn)) : (N(), R("span", $n, T(n.value.right), 1))], 10, Zn)) : I("", !0)])
		]));
	}
}), tr = { class: "stgal-log" }, nr = ["onClick"], rr = {
	key: 0,
	class: "stgal-log-name"
}, ir = {
	key: 3,
	class: "stgal-log-text"
}, ar = /* @__PURE__ */ j({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.steps.value.filter(dn));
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
		return (t, o) => (N(), R("div", tr, [(N(!0), R(z, null, M(n.value, (t) => (N(), R("div", {
			key: t.index,
			class: C(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (N(), R("span", rr, T(r(t)), 1)) : I("", !0), t.event.kind === "image" ? (N(), A(Cn, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (N(), A(Pn, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : (N(), R("span", ir, T(i(t)), 1))], 10, nr))), 128))]));
	}
}), or = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, sr = { class: "stgal-stage" }, cr = { class: "stgal-stage-bar" }, lr = { class: "stgal-layout-switch" }, ur = ["data-stgal-layout", "onClick"], dr = { class: "stgal-stage-controls" }, fr = ["disabled"], pr = ["disabled"], mr = ["disabled"], hr = { class: "stgal-stage-body" }, gr = {
	key: 1,
	class: "stgal-empty"
}, _r = /* @__PURE__ */ j({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = yn(n.host, n.settings), a = Se(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = L(() => [i.slots.value.left, i.slots.value.right]);
		Ce([
			i.steps,
			i.cursor,
			ke
		], () => ke.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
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
		], l = L(() => {
			switch (i.layout.value) {
				case "nvl": return er;
				case "log": return ar;
				default: return Un;
			}
		});
		function u(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let d = null;
		return be(() => {
			i.refresh(), d = Oe(n.host, () => void i.refresh()), document.addEventListener("keydown", u);
		}), xe(() => {
			ke.value?.stop(), d?.(), document.removeEventListener("keydown", u);
		}), (e, t) => (N(), R("div", or, [P("div", sr, [P("header", cr, [
			t[4] ||= P("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			P("nav", lr, [(N(), R(z, null, M(c, (e) => P("button", {
				key: e.kind,
				type: "button",
				class: C(["stgal-layout-btn", { "stgal-layout-btn-active": S(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => S(i).setLayout(e.kind)
			}, T(e.label), 11, ur)), 64))]),
			P("div", dr, [
				P("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: S(i).atStart.value,
					onClick: t[0] ||= (e) => S(i).prev()
				}, "⟨", 8, fr),
				P("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: S(i).atEnd.value,
					onClick: t[1] ||= (e) => S(i).next()
				}, "⟩", 8, pr),
				P("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: S(i).atEnd.value,
					onClick: t[2] ||= (e) => S(i).jumpToEnd()
				}, "⇥", 8, mr),
				P("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), P("main", hr, [
			o ? (N(), A(S(a), {
				key: 0,
				scene: S(i).scene.value,
				cast: s.value
			}, null, 8, ["scene", "cast"])) : I("", !0),
			(N(), A(ve(l.value), { store: S(i) }, null, 8, ["store"])),
			S(i).steps.value.length ? I("", !0) : (N(), R("div", gr, "当前聊天没有可演出的内容。"))
		])])]));
	}
}), vr = "stgal-root", $ = null;
function yr(e, t) {
	if (document.getElementById(vr)) return;
	let n = document.createElement("div");
	n.id = vr, document.body.appendChild(n), $ = _e(_r, {
		host: e,
		settings: t,
		onClose: () => br()
	}), $.mount(n);
}
function br() {
	$ &&= ($.unmount(), null), document.getElementById(vr)?.remove();
}
// src/cg/auto.ts
var xr = !1;
async function Sr(e, t) {
	if (xr) return 0;
	xr = !0;
	let n = 0;
	try {
		let r = (await Te(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = un(r.map((e) => Ee(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!pe(e, o)) try {
				await O(e, t, o, vn(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		xr = !1;
	}
	return n;
}
function Cr(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.cg.auto && Sr(e, t);
	});
}
// src/main.ts
async function wr() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = je();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = m(e);
	r(t.theme), ae(e, t);
	let n = {
		openReader: () => yr(e, t),
		closeReader: () => br()
	};
	Fe(e, t, n), on(e, t, n), st(e, t), Cr(e, t), Ne(), await U({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Tr() {
	wr();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Tr) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Tr, { once: !0 }) : Tr();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
