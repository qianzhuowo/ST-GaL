import { a as e, c as t, d as n, f as r, g as i, h as a, i as o, l as s, m as c, n as l, o as u, p as d, r as f, s as p, t as m, u as h } from "./modules/bgm-hook.js";
import { a as g, c as _, d as v, n as y, o as b, p as ee, t as x, y as S } from "./modules/store.js";
import { T as C, et as w, m as T, p as te, rt as E, tt as ne, v as re } from "./modules/reactivity.esm-bundler.js";
import { a as ie, c as ae, d as oe, f as se, h as D, i as O, l as ce, m as le, n as ue, p as de, r as fe, s as pe, t as me, u as he } from "./modules/service.js";
import { a as ge, n as _e, r as k, t as ve } from "./modules/runtime-dom.esm-bundler.js";
import { _ as ye, a as A, d as j, f as be, g as M, h as N, i as P, l as F, m as xe, o as I, p as Se, r as L, s as R, t as z, u as Ce, v as we, y as B } from "./modules/runtime-core.esm-bundler.js";
import { t as Te } from "./modules/chat.js";
import { r as Ee } from "./modules/directive-tags.js";
import { r as De } from "./modules/character-hook.js";
import { t as Oe } from "./modules/events.js";
import { n as ke, t as V } from "./modules/item-hook.js";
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
function H(e, t) {
	je.has(e) || je.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function U(e) {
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
	H("hello", () => import("./modules/hello.js")), H("state", () => import("./modules/state.js")), H("gallery", () => import("./modules/gallery.js")), H("items", () => import("./modules/items.js")), H("bgm", () => import("./modules/bgm.js")), H("profile", () => import("./modules/profile.js"));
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
var Ie = "igs-character-card", W = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Le(e) {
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
	for (let r of Object.values(W(e))) {
		let e = W(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = W(e.files), o = null;
		for (let n of ze) {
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
	let i = String(n.characterName ?? "").trim();
	if (!i) throw Error("图包未填写目标角色卡名（characterName）");
	let a = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: i,
		library: Le(n.library),
		images: Be(n.images, a),
		moodGroups: r(n.moodGroups),
		timeGroups: r(n.timeGroups),
		weatherGroups: r(n.weatherGroups),
		spriteLayouts: W(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function He(e) {
	return Ve(S(e));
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
function Ge(e, t, r, i) {
	if (!e) return null;
	let a = String(t ?? "").trim();
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "exact"
	};
	let o = d(a, r);
	if (o && e[o]) return {
		ref: e[o],
		slot: o,
		quality: "group"
	};
	for (let t of n(o)) if (e[t]) return {
		ref: e[t],
		slot: t,
		quality: "tier-fallback"
	};
	if (i && e.默认) return {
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
function qe(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = d(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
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
function G(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Xe() {
	let e = T([]), t = T(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = h(t, i.moodGroups), n = h(n, i.timeGroups), r = h(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await b(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = Ue(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), g(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t) {
		for (let n of e.value) {
			let e = We(n.library, t);
			if (e) return e;
		}
		return t;
	}
	function c(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = Ke(i.library, a, t, n, r);
			if (e.ref) return o(i, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function l(t) {
		if (!t.location && !t.time) return {
			url: null,
			pending: !1
		};
		let n = i();
		for (let r of e.value) {
			let e = Ye(r.library, n, t);
			if (e.ref) return o(r, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function u() {
		for (let e of n.values()) URL.revokeObjectURL(e);
		n.clear();
	}
	return {
		packs: e,
		version: t,
		load: a,
		canonicalName: s,
		sprite: c,
		background: l,
		dispose: u
	};
}
// src/prompt/inject.ts
var Ze = "ST-GaL", Qe = 1, $e = 0, et = 40, tt = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function K(e) {
	return e.length > et ? `${e.slice(0, et).join("、")}等` : e.join("、");
}
function nt(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${K(o)}）`), i.length && (s += `：表情 ${K(i)}`), a.length && (s += `；服装 ${K(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${K(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${K(n)}`), r.join("\n");
}
function rt(e) {
	let t = nt(e);
	return t ? `${tt}\n${t}` : tt;
}
function it(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? rt(n) : "";
	r.setExtensionPrompt(Ze, i, Qe, t.prompt.depth, !1, $e);
}
// src/prompt/sync.ts
async function q(e, t) {
	let n = [];
	for (let t of G(e)) try {
		let e = await b(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	it(e, t, n);
}
function at(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void q(e, t)), q(e, t);
}
// src/ui/theme-panel.ts
function ot(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function st(e) {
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${ot(t.customCss)}</textarea>
        </details>
    `;
}
function ct(e, t, n) {
	let r = (e) => {
		n.theme = i({
			...n.theme,
			...e
		}), a(n.theme), o(t);
	}, s = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), l = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, u = s("accent");
	s("preset").addEventListener("change", (e) => {
		r({ preset: e.target.value }), n.theme.accent || (u.value = c[n.theme.preset].accent);
	}), u.addEventListener("input", () => r({ accent: u.value })), s("accent-reset").addEventListener("click", () => {
		r({ accent: "" }), u.value = c[n.theme.preset].accent;
	}), s("fontScale").addEventListener("input", (e) => {
		r({ fontScale: Number(e.target.value) }), l("fontScale", `${Math.round(n.theme.fontScale * 100)}%`);
	}), s("dialogOpacity").addEventListener("input", (e) => {
		r({ dialogOpacity: Number(e.target.value) }), l("dialogOpacity", `${Math.round(n.theme.dialogOpacity * 100)}%`);
	}), s("spriteHeight").addEventListener("input", (e) => {
		r({ spriteHeight: Number(e.target.value) }), l("spriteHeight", `${n.theme.spriteHeight}%`);
	});
	let d = null;
	s("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		d && clearTimeout(d), d = setTimeout(() => r({ customCss: t }), 300);
	});
}
// src/ui/draw-panel.ts
function J(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function lt(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${J(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${J(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${J(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${J(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function ut(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function s() {
		let e = [];
		for (let t of ae()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : J(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = de();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = D(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${J(e.version)} 可用 · 白名单 ${J(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = de();
		if (!r || !i) return;
		let o = "";
		try {
			o = new URL(n.draw.nai.endpoint).host.toLowerCase();
		} catch {
			return;
		}
		r.disabled = !0;
		try {
			let e = i.sites.filter((e) => e.host !== o);
			await le(t, [...e, {
				host: o,
				insecure: !1,
				allowHttp: !1
			}]), await se(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${J(e.message)}</small>`;
		}
		await s();
	});
	let c = () => {
		n.draw = f({
			...n,
			draw: n.draw
		}).draw, o(t), s();
	};
	r("channel").addEventListener("change", (e) => {
		n.draw.channel = e.target.value, c();
	});
	for (let e of ["width", "height"]) r(e).addEventListener("change", (t) => {
		n.draw[e] = Number(t.target.value), c(), t.target.value = String(n.draw[e]);
	});
	for (let e of [
		"endpoint",
		"key",
		"model"
	]) r(`nai.${e}`).addEventListener("change", (t) => {
		n.draw.nai[e] = t.target.value, c();
	});
	let l = "", u = "", d = r("test");
	d.addEventListener("click", async () => {
		let e = r("test-prompt").value.trim();
		if (!e) return;
		d.disabled = !0, a.innerHTML = "<small data-stgal-draw-state=\"running\">出图中…</small>";
		let i = Date.now();
		try {
			let r = await he(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			l && URL.revokeObjectURL(l), u && x(u), l = URL.createObjectURL(r.blob), u = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${l}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${J(e.message)}</small>`;
		} finally {
			d.disabled = !1;
		}
	}), se(t).then(s);
	let p = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), m = () => {
		n.cg = f({
			...n,
			cg: n.cg
		}).cg, o(t);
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
var dt = {
	tolerance: 40,
	feather: !0
};
function ft(e, t, n) {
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
function pt(e, t, n, r = dt) {
	let [i, a, o] = ft(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function mt(e, t = dt) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return pt(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function ht(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function gt(e, t, n, r, i, a, o) {
	let c = u(t, n), l = await ce(e, {
		prompt: c,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: s(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await mt(l.blob, i) : l.blob,
		raw: l.blob,
		seed: l.seed,
		prompt: c,
		channel: l.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var _t = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, vt = { class: "stgal-studio-head" }, yt = { class: "stgal-studio-card" }, bt = { class: "stgal-studio-form" }, xt = { class: "stgal-studio-row" }, St = ["value"], Ct = ["value"], wt = { class: "stgal-studio-row" }, Tt = { class: "stgal-studio-row stgal-studio-row-top" }, Et = { class: "stgal-studio-row" }, Dt = { class: "stgal-studio-row" }, Ot = ["disabled"], kt = { class: "stgal-studio-row" }, At = ["disabled"], jt = { class: "stgal-studio-moods" }, Mt = ["value"], Nt = { class: "stgal-studio-actions" }, Pt = ["disabled"], Ft = ["disabled"], It = ["disabled"], Lt = { "data-stgal-studio-mode": "" }, Rt = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, zt = { class: "stgal-studio-grid" }, Bt = ["data-stgal-studio-cell", "data-stgal-studio-state"], Vt = { class: "stgal-studio-thumb" }, Ht = ["src", "alt"], Ut = { key: 1 }, Wt = {
	key: 2,
	class: "stgal-studio-error"
}, Gt = { key: 3 }, Kt = { class: "stgal-studio-cell-bar" }, qt = { key: 0 }, Jt = ["onUpdate:modelValue"], Yt = ["disabled", "onClick"], Y = "平和", Xt = /* @__PURE__ */ j({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(n, { emit: r }) {
		let i = n, a = r, s = G(i.host)[0] ?? "", c = i.settings.studio, l = T(c.dna[0]?.name ?? ""), u = te(structuredClone(c.dna[0] ?? p(""))), d = T([...c.moods]), f = te(/* @__PURE__ */ new Map()), m = T(!1), h = T(""), g = T(null), _ = T(""), v = null, y = (e) => {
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
		function S() {
			let e = t(u);
			if (!e) return;
			let n = c.dna.findIndex((t) => t.name === (l.value || e.name));
			n >= 0 ? c.dna.splice(n, 1, e) : c.dna.push(e), l.value = e.name, c.moods = [...d.value], o(i.host);
		}
		function w() {
			for (let e of f.values()) e.url && URL.revokeObjectURL(e.url);
			f.clear();
		}
		function ne(e) {
			let t = c.dna.find((t) => t.name === e);
			Object.assign(u, structuredClone(t ?? p(""))), l.value = t?.name ?? "", w();
		}
		function re() {
			u.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function ie() {
			let e = await pe(i.settings);
			g.value = e ? e.img2img : null, _.value = e?.label ?? "";
		}
		let ae = L(() => g.value === null ? "没有可用的出图通道" : g.value ? `图生图差分（${_.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${_.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function oe(e) {
			let t = f.get(Y);
			return t?.state === "done" && t.raw && t.key === ht(e) ? t.raw : null;
		}
		async function se(e, n) {
			let r = y(e);
			r.state = "running", r.error = "";
			try {
				let a = t(u);
				if (!a) throw Error("请先填写角色名");
				let o = c.cutout ? {
					tolerance: c.tolerance,
					feather: !0
				} : null, s = e !== Y && g.value ? oe(a) : null;
				if (e !== Y && g.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: c.strength
				} : void 0, d = await gt(i.settings, a, e, n, o, v?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(d.blob),
					blob: d.blob,
					raw: d.raw,
					key: ht(a),
					seed: d.seed,
					attempt: n
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function D(e, t) {
			if (x.value) {
				S(), m.value = !0, h.value = "", v = new AbortController();
				try {
					await ie();
					for (let n of e) if (v.signal.aborted || (await se(n, t(n)), n === Y && g.value && y(n).state !== "done")) break;
				} finally {
					m.value = !1, v = null;
				}
			}
		}
		let O = () => D([Y], () => 0);
		function ce() {
			let e = t(u), n = d.value.filter((e) => e !== Y && y(e).state !== "done");
			return D(!e || !oe(e) || d.value.includes(Y) && y(Y).state !== "done" ? [Y, ...n] : n, () => 0);
		}
		async function le(e) {
			await D([e], () => y(e).attempt + 1), e === Y && g.value && [...f].some(([e, t]) => e !== Y && t.state === "done") && (h.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ue = () => v?.abort();
		async function de() {
			if (!m.value && s && b.value.length) {
				S(), m.value = !0;
				try {
					let e = b.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ee(s, u.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: s } })), h.value = `已写入「${s}」图包：${u.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					h.value = `写入失败：${e?.message ?? e}`;
				} finally {
					m.value = !1;
				}
			}
		}
		return we(d, () => {
			c.moods = [...d.value], o(i.host);
		}), xe(() => void ie()), Se(() => {
			v?.abort(), w();
		}), (t, r) => (N(), R("div", _t, [
			P("header", vt, [
				r[15] ||= P("b", null, "立绘工坊", -1),
				P("span", yt, "写入角色卡：" + E(C(s) || "（未打开角色聊天）"), 1),
				P("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: r[0] ||= (e) => a("close")
				}, "✕")
			]),
			P("section", bt, [
				P("div", xt, [r[17] ||= P("label", null, "已存角色", -1), P("select", {
					value: l.value,
					"data-stgal-studio-field": "pick",
					onChange: r[1] ||= (e) => ne(e.target.value)
				}, [r[16] ||= P("option", { value: "" }, "（新角色）", -1), (N(!0), R(z, null, M(C(c).dna, (e) => (N(), R("option", {
					key: e.name,
					value: e.name
				}, E(e.name), 9, Ct))), 128))], 40, St)]),
				P("div", wt, [r[18] ||= P("label", null, "角色名", -1), B(P("input", {
					"onUpdate:modelValue": r[2] ||= (e) => u.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[k, u.name]])]),
				P("div", Tt, [r[19] ||= P("label", null, "外观标签", -1), B(P("textarea", {
					"onUpdate:modelValue": r[3] ||= (e) => u.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[k, u.appearance]])]),
				P("div", Et, [r[20] ||= P("label", null, "负面词", -1), B(P("input", {
					"onUpdate:modelValue": r[4] ||= (e) => u.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[k, u.negativePrompt]])]),
				P("div", Dt, [
					r[21] ||= P("label", null, "尺寸", -1),
					B(P("input", {
						"onUpdate:modelValue": r[5] ||= (e) => u.width = e,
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
					r[22] ||= P("span", null, "×", -1),
					B(P("input", {
						"onUpdate:modelValue": r[6] ||= (e) => u.height = e,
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
					r[23] ||= P("label", null, "种子", -1),
					B(P("input", {
						"onUpdate:modelValue": r[7] ||= (e) => u.seed = e,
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
					}, "🎲", 8, Ot)
				]),
				P("div", kt, [
					P("label", null, [B(P("input", {
						"onUpdate:modelValue": r[8] ||= (e) => C(c).cutout = e,
						type: "checkbox",
						onChange: r[9] ||= (e) => C(o)(n.host)
					}, null, 544), [[_e, C(c).cutout]]), r[24] ||= F(" 抠除纯色背景", -1)]),
					r[25] ||= P("label", null, "容差", -1),
					B(P("input", {
						"onUpdate:modelValue": r[10] ||= (e) => C(c).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: r[11] ||= (e) => C(o)(n.host)
					}, null, 544), [[
						k,
						C(c).tolerance,
						void 0,
						{ number: !0 }
					]]),
					r[26] ||= P("label", null, "差分强度", -1),
					B(P("input", {
						"onUpdate:modelValue": r[12] ||= (e) => C(c).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: g.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: r[13] ||= (e) => C(o)(n.host)
					}, null, 40, At), [[
						k,
						C(c).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				P("div", jt, [(N(!0), R(z, null, M(C(e), (e) => (N(), R("label", { key: e }, [B(P("input", {
					"onUpdate:modelValue": r[14] ||= (e) => d.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Mt), [[_e, d.value]]), F(" " + E(e), 1)]))), 128))]),
				P("div", Nt, [
					P("button", {
						type: "button",
						disabled: !x.value,
						"data-stgal-studio-action": "base",
						onClick: O
					}, "试画底图（平和）", 8, Pt),
					P("button", {
						type: "button",
						disabled: !x.value,
						"data-stgal-studio-action": "all",
						onClick: ce
					}, "批量生成所选表情", 8, Ft),
					m.value ? (N(), R("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ue
					}, "停止")) : I("", !0),
					P("button", {
						type: "button",
						disabled: m.value || !C(s) || !b.value.length,
						"data-stgal-studio-action": "commit",
						onClick: de
					}, " 写入图包（" + E(b.value.length) + "） ", 9, It)
				]),
				P("small", Lt, E(ae.value), 1),
				h.value ? (N(), R("div", Rt, E(h.value), 1)) : I("", !0)
			]),
			P("section", zt, [(N(!0), R(z, null, M(d.value, (e) => (N(), R("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": y(e).state
			}, [P("div", Vt, [y(e).url ? (N(), R("img", {
				key: 0,
				src: y(e).url,
				alt: e
			}, null, 8, Ht)) : y(e).state === "running" ? (N(), R("span", Ut, "出图中…")) : y(e).state === "error" ? (N(), R("span", Wt, E(y(e).error), 1)) : (N(), R("span", Gt, "未生成"))]), P("div", Kt, [
				P("b", null, E(e), 1),
				y(e).state === "done" ? (N(), R("label", qt, [B(P("input", {
					"onUpdate:modelValue": (t) => y(e).keep = t,
					type: "checkbox"
				}, null, 8, Jt), [[_e, y(e).keep]]), r[27] ||= F(" 保留", -1)])) : I("", !0),
				P("button", {
					type: "button",
					disabled: !x.value,
					title: "换种子重画这一张",
					onClick: (t) => le(e)
				}, "↻", 8, Yt)
			])], 8, Bt))), 128))])
		]));
	}
}), Zt = "stgal-studio-root", X = null;
function Qt(e, t) {
	if (X) return;
	let n = document.createElement("div");
	n.id = Zt, n.className = "stgal-studio-overlay", document.body.appendChild(n), X = ve(Xt, {
		host: e,
		settings: t,
		onClose: $t
	}), X.mount(n);
}
function $t() {
	X?.unmount(), X = null, document.getElementById(Zt)?.remove();
}
// src/ui/settings-panel.ts
var en = "stgal-settings-panel";
function tn(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function nn(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Z(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function rn(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(en)) return;
	let i = document.createElement("div");
	i.id = en, i.innerHTML = `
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
                <div data-stgal="theme">${st(t)}</div>
                <hr>
                <div data-stgal="draw">${lt(t)}</div>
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
		t.entry.wand = n.target.checked, Fe(t), o(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, o(e), q(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), o(e), q(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, o(e);
	}), a("mod-profile").addEventListener("change", (n) => {
		t.modules.profile = n.target.checked, o(e), U({
			host: e,
			settings: t
		});
	}), a("mod-bgm").addEventListener("change", (n) => {
		t.modules.bgm = n.target.checked, o(e), U({
			host: e,
			settings: t
		});
	}), a("mod-items").addEventListener("change", (n) => {
		t.modules.items = n.target.checked, o(e), U({
			host: e,
			settings: t
		});
	}), a("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, o(e), U({
			host: e,
			settings: t
		});
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, o(e), U({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => Qt(e, t)), ct(a("theme"), e, t), ut(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
		let e = new Blob([JSON.stringify({
			format: "st-gal-settings",
			settings: t
		}, null, 2)], { type: "application/json" }), n = document.createElement("a");
		n.href = URL.createObjectURL(e), n.download = "st-gal-settings.json", n.click(), setTimeout(() => URL.revokeObjectURL(n.href), 1e3);
	});
	let s = a("settings-file");
	a("import-settings").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let r = s.files?.[0];
		if (s.value = "", r) try {
			let a = JSON.parse(await r.text());
			if (a?.format !== "st-gal-settings") throw Error("不是 ST-GaL 设置文件");
			an(e, t, a.settings), Z("success", "设置已导入。"), i.remove(), rn(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			Z("error", `导入失败：${e.message}`);
		}
	});
	let c = a("file");
	a("import").addEventListener("click", () => c.click()), c.addEventListener("change", async () => {
		let n = c.files?.[0];
		if (c.value = "", n) {
			try {
				Z("success", `已导入角色卡「${await on(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Z("error", `导入失败：${e.message}`);
			}
			await u(), q(e, t);
		}
	});
	let l = a("packs");
	l.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await y(i), await u(), q(e, t));
	});
	async function u() {
		try {
			let e = await _();
			l.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${tn(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${nn(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${tn(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			l.innerHTML = `<small>素材库不可用：${tn(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), u(), Q && window.removeEventListener("stgal:packs-changed", Q), Q = () => {
		u(), q(e, t);
	}, window.addEventListener("stgal:packs-changed", Q);
}
var Q = null;
function an(e, t, n) {
	Object.assign(t, f(n)), o(e), a(t.theme), Fe(t), q(e, t);
}
async function on(e) {
	let t = He(new Uint8Array(await e.arrayBuffer()));
	return await v(t), t.characterName;
}
// src/stage/script.ts
var sn = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function cn(e) {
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
function ln(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm";
}
function un(e, t) {
	let n = { ...sn }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = dn(n, r));
	}
	return n;
}
function dn(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function fn(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && ln(t)) return n;
	}
	return -1;
}
function pn(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && ln(t)) return n;
	}
	return -1;
}
function mn(e) {
	return pn(e, e.length);
}
// src/stage/slots.ts
function hn(e, t) {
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
function gn(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function _n(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(gn(n)) : n.index > t && a.push(gn(n)) : n.floor === r - 1 && n.index < t && i.push(gn(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: un(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/ui/reader-store.ts
function vn(e, t) {
	let n = re([]), r = T(-1), i = T(t.layout), a = T(!0), s = Xe(), c = re(/* @__PURE__ */ new Map()), l = T(0), u = L(() => r.value >= 0 ? n.value[r.value] ?? null : null), d = L(() => un(n.value, r.value)), f = L(() => fn(n.value, r.value) < 0), p = L(() => pn(n.value, r.value) < 0), m = L(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), h = L(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return hn(e).slots;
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
		return s.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let v = L(() => s.background(d.value).url);
	function y(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: c.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function b(t) {
		let n = y(t);
		if (!n) return null;
		l.value;
		let r = me(e, n);
		return {
			target: n,
			url: r ? ue(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: fe.get(ie(n)) ?? null
		};
	}
	async function ee(r) {
		let i = y(r);
		if (i) try {
			await O(e, t, i, _n(n.value, r.index));
		} finally {
			l.value++;
		}
	}
	function x() {
		let e = fn(n.value, r.value);
		e >= 0 && (r.value = e), a.value = fn(n.value, r.value) < 0;
	}
	function S() {
		let e = pn(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function C() {
		r.value = mn(n.value), a.value = !0;
	}
	function w(n) {
		i.value = n, t.layout = n, o(e);
	}
	async function te() {
		await s.load(G(e));
		let t = await Te(e);
		c.value = new Map(t.map((e) => [e.index, e.swipeId])), l.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => {
			let t = Ee(e.index, e.name, e.isUser, e.text);
			for (let e of t.events) (e.kind === "say" || e.kind === "thought") && (e.character = s.canonicalName(e.character));
			return t;
		});
		n.value = cn(i), (a.value || r.value >= n.value.length) && (r.value = mn(n.value));
	}
	return {
		steps: n,
		cursor: r,
		layout: i,
		follow: a,
		current: u,
		scene: d,
		slots: h,
		visibleHistory: m,
		atEnd: f,
		atStart: p,
		assets: s,
		looks: g,
		spriteUrl: _,
		backgroundUrl: v,
		cgView: b,
		generateCgAt: ee,
		next: x,
		prev: S,
		jumpToEnd: C,
		setLayout: w,
		refresh: te
	};
}
// src/ui/CgSlot.vue?vue&type=script&setup=true&lang.ts
var yn = ["data-stgal-cg-slot", "data-stgal-cg-state"], bn = ["src", "title"], xn = {
	key: 1,
	class: "stgal-cg-status"
}, Sn = /* @__PURE__ */ j({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = T(""), r = L(() => t.store.cgView(t.step)), i = L(() => {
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
			class: w(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (N(), R("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, bn)) : I("", !0), i.value === "done" ? e.variant === "stage" ? (N(), R("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: ge(o, ["stop"])
		}, "↻")) : I("", !0) : (N(), R("div", xn, [P("span", null, E(a.value), 1), i.value === "empty" || i.value === "error" ? (N(), R("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: ge(o, ["stop"])
		}, E(i.value === "error" ? "重试" : "生成插图"), 1)) : I("", !0)]))], 10, yn));
	}
}), Cn = ["data-stgal-item"], wn = { class: "stgal-item-icon" }, Tn = ["src"], En = { key: 1 }, Dn = { class: "stgal-item-info" }, On = { class: "stgal-item-title" }, kn = { key: 0 }, An = {
	key: 0,
	class: "stgal-item-note"
}, jn = ["disabled"], Mn = {
	key: 2,
	class: "stgal-item-error"
}, Nn = /* @__PURE__ */ j({
	__name: "ItemCard",
	props: {
		item: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = T(!1), r = T(""), i = L(() => (ke.value, V.value?.url(t.item.name) ?? null)), a = L(() => !!V.value && !ke.value[t.item.name]);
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
			class: w(["stgal-item-card", `stgal-item-card-${e.variant}`]),
			"data-stgal-item": e.item.name
		}, [P("div", wn, [i.value ? (N(), R("img", {
			key: 0,
			src: i.value,
			alt: "",
			draggable: "false"
		}, null, 8, Tn)) : (N(), R("span", En, "🎁"))]), P("div", Dn, [
			P("div", On, [
				s[0] ||= F("获得 ", -1),
				P("b", null, E(e.item.name), 1),
				s[1] ||= F(),
				e.item.count > 1 ? (N(), R("span", kn, "×" + E(e.item.count), 1)) : I("", !0)
			]),
			e.item.note ? (N(), R("div", An, E(e.item.note), 1)) : I("", !0),
			a.value ? (N(), R("button", {
				key: 1,
				type: "button",
				class: "stgal-item-draw",
				disabled: n.value,
				"data-stgal-item-draw": "",
				onClick: ge(o, ["stop"])
			}, E(n.value ? "正在画…" : "画物品图"), 9, jn)) : I("", !0),
			r.value ? (N(), R("div", Mn, "出图失败：" + E(r.value), 1)) : I("", !0)
		])], 10, Cn));
	}
}), Pn = {
	key: 1,
	class: "stgal-adv-scene"
}, Fn = { class: "stgal-adv-cast" }, In = ["data-stgal-actor"], Ln = ["src", "alt"], Rn = { key: 1 }, zn = {
	key: 0,
	class: "stgal-adv-name"
}, Bn = { class: "stgal-adv-text" }, Vn = {
	key: 1,
	class: "stgal-adv-hint"
}, Hn = /* @__PURE__ */ j({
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
				style: ne({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : I("", !0),
			l() ? (N(), R("div", Pn, E(l()), 1)) : I("", !0),
			P("div", Fn, [(N(), R(z, null, M(["left", "right"], (t) => (N(), R(z, { key: t }, [r.value[t] ? (N(), R("div", {
				key: 0,
				class: w(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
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
			}, null, 8, Ln)) : (N(), R("span", Rn, E(r.value[t]), 1))], 10, In)) : I("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (N(), A(Sn, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : n.value?.event.kind === "item" ? (N(), A(Nn, {
				key: n.value.index,
				item: n.value.event,
				variant: "stage"
			}, null, 8, ["item"])) : I("", !0),
			n.value?.event.kind !== "image" && n.value?.event.kind !== "item" ? (N(), R("div", {
				key: 4,
				class: w(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }])
			}, [
				a.value ? (N(), R("div", zn, E(a.value), 1)) : I("", !0),
				P("div", Bn, E(o.value), 1),
				e.store.atEnd.value ? I("", !0) : (N(), R("div", Vn, "▼"))
			], 2)) : I("", !0)
		]));
	}
}), Un = { class: "stgal-nvl-side stgal-nvl-side-left" }, Wn = ["data-stgal-actor"], Gn = ["src", "alt"], Kn = { key: 1 }, qn = {
	key: 0,
	class: "stgal-nvl-name"
}, Jn = {
	key: 3,
	class: "stgal-nvl-text"
}, Yn = { class: "stgal-nvl-side stgal-nvl-side-right" }, Xn = ["data-stgal-actor"], Zn = ["src", "alt"], Qn = { key: 1 }, $n = /* @__PURE__ */ j({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.slots.value), r = L(() => t.store.visibleHistory.value), i = L(() => t.store.current.value), a = L(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = T(null);
		we(() => t.store.cursor.value, async () => {
			await be(), o.value?.scrollTo({ top: o.value.scrollHeight });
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
				style: ne({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : I("", !0),
			P("div", Un, [n.value.left ? (N(), R("div", {
				key: 0,
				class: w(["stgal-nvl-sprite", {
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
			}, null, 8, Gn)) : (N(), R("span", Kn, E(n.value.left), 1))], 10, Wn)) : I("", !0)]),
			P("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(N(!0), R(z, null, M(r.value, (t) => (N(), R("div", {
				key: t.index,
				class: w(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (N(), R("span", qn, E(s(t)), 1)) : I("", !0), t.event.kind === "image" ? (N(), A(Sn, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (N(), A(Nn, {
				key: 2,
				item: t.event,
				variant: "inline"
			}, null, 8, ["item"])) : (N(), R("span", Jn, E(c(t)), 1))], 2))), 128))], 512),
			P("div", Yn, [n.value.right ? (N(), R("div", {
				key: 0,
				class: w(["stgal-nvl-sprite", {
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
			}, null, 8, Zn)) : (N(), R("span", Qn, E(n.value.right), 1))], 10, Xn)) : I("", !0)])
		]));
	}
}), er = { class: "stgal-log" }, tr = ["onClick"], nr = {
	key: 0,
	class: "stgal-log-name"
}, rr = {
	key: 3,
	class: "stgal-log-text"
}, ir = /* @__PURE__ */ j({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.steps.value.filter(ln));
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
		return (t, o) => (N(), R("div", er, [(N(!0), R(z, null, M(n.value, (t) => (N(), R("div", {
			key: t.index,
			class: w(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (N(), R("span", nr, E(r(t)), 1)) : I("", !0), t.event.kind === "image" ? (N(), A(Sn, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : t.event.kind === "item" ? (N(), A(Nn, {
			key: 2,
			item: t.event,
			variant: "inline"
		}, null, 8, ["item"])) : (N(), R("span", rr, E(i(t)), 1))], 10, tr))), 128))]));
	}
}), ar = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, or = { class: "stgal-stage" }, sr = { class: "stgal-stage-bar" }, cr = { class: "stgal-layout-switch" }, lr = ["data-stgal-layout", "onClick"], ur = { class: "stgal-stage-controls" }, dr = ["disabled"], fr = ["disabled"], pr = ["disabled"], mr = { class: "stgal-stage-body" }, hr = {
	key: 1,
	class: "stgal-empty"
}, gr = /* @__PURE__ */ j({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = vn(n.host, n.settings), a = Ce(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = L(() => [i.slots.value.left, i.slots.value.right]);
		we([
			i.steps,
			i.cursor,
			m
		], () => m.value?.update(i.steps.value, i.cursor.value), { immediate: !0 });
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
				case "nvl": return $n;
				case "log": return ir;
				default: return Hn;
			}
		});
		function u(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let d = null;
		return xe(() => {
			i.refresh(), d = Oe(n.host, () => void i.refresh()), document.addEventListener("keydown", u);
		}), Se(() => {
			m.value?.stop(), d?.(), document.removeEventListener("keydown", u);
		}), (e, t) => (N(), R("div", ar, [P("div", or, [P("header", sr, [
			t[4] ||= P("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			P("nav", cr, [(N(), R(z, null, M(c, (e) => P("button", {
				key: e.kind,
				type: "button",
				class: w(["stgal-layout-btn", { "stgal-layout-btn-active": C(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => C(i).setLayout(e.kind)
			}, E(e.label), 11, lr)), 64))]),
			P("div", ur, [
				P("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: C(i).atStart.value,
					onClick: t[0] ||= (e) => C(i).prev()
				}, "⟨", 8, dr),
				P("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: C(i).atEnd.value,
					onClick: t[1] ||= (e) => C(i).next()
				}, "⟩", 8, fr),
				P("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: C(i).atEnd.value,
					onClick: t[2] ||= (e) => C(i).jumpToEnd()
				}, "⇥", 8, pr),
				P("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), P("main", mr, [
			o ? (N(), A(C(a), {
				key: 0,
				scene: C(i).scene.value,
				cast: s.value
			}, null, 8, ["scene", "cast"])) : I("", !0),
			(N(), A(ye(l.value), { store: C(i) }, null, 8, ["store"])),
			C(i).steps.value.length ? I("", !0) : (N(), R("div", hr, "当前聊天没有可演出的内容。"))
		])])]));
	}
}), _r = "stgal-root", $ = null;
function vr(e, t) {
	if (document.getElementById(_r)) return;
	let n = document.createElement("div");
	n.id = _r, document.body.appendChild(n), $ = ve(gr, {
		host: e,
		settings: t,
		onClose: () => yr()
	}), $.mount(n);
}
function yr() {
	$ &&= ($.unmount(), null), document.getElementById(_r)?.remove();
}
// src/cg/auto.ts
var br = !1;
async function xr(e, t) {
	if (br) return 0;
	br = !0;
	let n = 0;
	try {
		let r = (await Te(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = cn(r.map((e) => Ee(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!me(e, o)) try {
				await O(e, t, o, _n(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		br = !1;
	}
	return n;
}
function Sr(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.cg.auto && xr(e, t);
	});
}
// src/main.ts
async function Cr() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = Ae();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = l(e);
	a(t.theme), oe(e, t);
	let n = {
		openReader: () => vr(e, t),
		closeReader: () => yr()
	};
	Pe(e, t, n), rn(e, t, n), at(e, t), Sr(e, t), Me(), await U({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function wr() {
	Cr();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, wr) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", wr, { once: !0 }) : wr();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
