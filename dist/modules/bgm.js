import { n as e } from "./registry.js";
import { r as t } from "./settings.js";
import { t as n } from "./directive-tags.js";
import { t as r } from "./bgm-hook.js";
import { f as i, g as a, i as o } from "./store.js";
// src/modules/bgm/player.ts
var s = 800, c = class {
	options;
	onState;
	decks;
	active = 0;
	currentId = null;
	urls = /* @__PURE__ */ new Map();
	fadeTimer = null;
	waitingGesture = !1;
	hiddenPaused = !1;
	blocked = !1;
	constructor(e, t = () => {}) {
		this.options = e, this.onState = t, this.decks = [this.makeDeck(), this.makeDeck()], document.addEventListener("visibilitychange", this.onVisibility);
	}
	makeDeck() {
		let e = new Audio();
		return e.loop = !0, e.preload = "auto", e.volume = 0, e;
	}
	get playingId() {
		return this.currentId;
	}
	target() {
		return this.options.muted ? 0 : this.options.volume;
	}
	setOptions(e) {
		this.options = { ...e };
		let t = this.decks[this.active];
		this.fadeTimer || (t.volume = this.target());
	}
	play(e, t) {
		if (e === this.currentId) return;
		this.currentId = e;
		let n = this.decks[this.active], r = null;
		if (e && t) {
			this.active = +(this.active === 0), r = this.decks[this.active];
			let n = this.urls.get(e);
			n || (n = URL.createObjectURL(t), this.urls.set(e, n)), r.src = n, r.currentTime = 0, r.volume = 0, this.start(r);
		}
		this.fade(n, r), this.onState();
	}
	start(e) {
		this.options.foregroundOnly && document.hidden ? this.hiddenPaused = !0 : e.play().then(() => {
			this.blocked = !1, this.onState();
		}).catch(() => {
			if (this.blocked = !0, this.onState(), this.waitingGesture) return;
			this.waitingGesture = !0;
			let e = () => {
				this.waitingGesture = !1, this.currentId && this.start(this.decks[this.active]);
			};
			document.addEventListener("pointerdown", e, {
				once: !0,
				capture: !0
			}), document.addEventListener("keydown", e, {
				once: !0,
				capture: !0
			});
		});
	}
	fade(e, t) {
		this.fadeTimer && clearInterval(this.fadeTimer);
		let n = e.volume, r = this.target(), i = performance.now();
		this.fadeTimer = setInterval(() => {
			let a = Math.min(1, (performance.now() - i) / s);
			e !== t && (e.volume = Math.max(0, n * (1 - a))), t && (t.volume = Math.min(1, r * a)), a >= 1 && (clearInterval(this.fadeTimer), this.fadeTimer = null, e !== t && (e.pause(), e.removeAttribute("src"), e.load()));
		}, 50);
	}
	onVisibility = () => {
		if (!this.options.foregroundOnly) return;
		let e = this.decks[this.active];
		document.hidden ? e.paused || (e.pause(), this.hiddenPaused = !0) : this.hiddenPaused && this.currentId && (this.hiddenPaused = !1, e.volume = this.target(), this.start(e));
	};
	get element() {
		return this.decks[this.active];
	}
	destroy() {
		this.fadeTimer && clearInterval(this.fadeTimer), document.removeEventListener("visibilitychange", this.onVisibility);
		for (let e of this.decks) e.pause(), e.removeAttribute("src"), e.load();
		for (let e of this.urls.values()) URL.revokeObjectURL(e);
		this.urls.clear(), this.currentId = null;
	}
}, l = "ST-GaL-bgm", u = /* @__PURE__ */ new Set([
	"停",
	"停止",
	"stop",
	"none",
	"无",
	"静音"
]), d = (e) => e.trim().toLowerCase();
function f(e) {
	return [...new Set(String(e ?? "").split(/[,，、;；\s]+/).map((e) => e.trim()).filter(Boolean))].slice(0, 30);
}
function p(e) {
	return String(e ?? "").replace(/\.[a-z0-9]{2,5}$/i, "").trim() || "未命名曲目";
}
function m(e, t) {
	let n = d(t);
	return e.find((e) => d(e.name) === n) ?? e.find((e) => e.keywords.some((e) => d(e) === n)) ?? null;
}
function h(e, t) {
	let n = [e.name, ...e.keywords].map(d).filter(Boolean), r = (e) => {
		let t = d(e);
		return !!t && n.some((e) => t.includes(e) || e.includes(t));
	};
	return (r(t.location) ? 3 : 0) + +!!r(t.time) + +!!r(t.weather);
}
function g(e, t, n) {
	let r = null, i = {
		location: "",
		time: "",
		weather: ""
	}, a = Math.min(t, e.length - 1);
	for (let t = 0; t <= a; t++) {
		let n = e[t]?.event;
		n && (n.kind === "scene" ? (n.location && n.location !== i.location && (r = null), i.location = n.location || i.location, i.time = n.time || i.time, i.weather = n.weather || i.weather) : n.kind === "bgm" && (r = n.track));
	}
	if (r !== null) {
		if (u.has(d(r))) return null;
		let e = m(n, r);
		if (e) return e.id;
	}
	let o = null, s = 0;
	for (let e of n) {
		let t = h(e, i);
		t > s && (o = e, s = t);
	}
	return o?.id ?? null;
}
function _(e) {
	return e.length ? ["【BGM】需要换背景音乐时，在正文中写 [igs-bgm:曲名]；写 [igs-bgm:停] 停止。不写时按场景自动选曲。", "可用曲目：" + e.slice(0, 40).map((e) => e.name).join("、")].join("\n") : "";
}
// src/modules/bgm/index.ts
var v = 1, y = 0, b = 33554432, x = null, S = null, C = [], w = "";
function T() {
	return e("bgm");
}
var E = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function D(e) {
	let t = e.ctx();
	typeof t.setExtensionPrompt == "function" && t.setExtensionPrompt(l, x ? _(C) : "", v, x?.settings.prompt.depth ?? 1, !1, y);
}
function O() {
	if (!S?.playingId) return "未播放";
	let e = C.find((e) => e.id === S.playingId)?.name ?? "";
	return S.blocked ? `等待点击后播放：${e}` : `正在播放：${e}`;
}
function k() {
	let e = T()?.querySelector("[data-stgal-bgm-now]");
	e && (e.textContent = O(), e.dataset.stgalBgmNow = S?.playingId ?? "", e.dataset.stgalBgmBlocked = String(!!S?.blocked));
}
function A() {
	let e = T();
	if (!e || !x) return;
	let t = x.settings.bgm;
	e.innerHTML = `
        <div class="stgal-bgm-controls">
            <button type="button" class="menu_button" data-stgal-bgm="import">导入曲目</button>
            <input type="file" accept="audio/*,.mp3,.ogg,.m4a,.wav" multiple hidden data-stgal-bgm="file">
            <label>音量 <input type="range" min="0" max="1" step="0.05" value="${t.volume}" data-stgal-bgm="volume"></label>
            <label class="checkbox_label"><input type="checkbox" data-stgal-bgm="muted" ${t.muted ? "checked" : ""}><span>静音</span></label>
            <label class="checkbox_label"><input type="checkbox" data-stgal-bgm="foreground" ${t.foregroundOnly ? "checked" : ""}><span>仅前台播放</span></label>
        </div>
        <small data-stgal-bgm-now></small>
        ${w ? `<div><small data-stgal-bgm-notice>${E(w)}</small></div>` : ""}
        ${C.length ? `<table class="stgal-bgm-table"><tbody>${C.map((e) => `
            <tr data-stgal-bgm-row="${e.id}">
                <td>${E(e.name)}</td>
                <td><input type="text" class="text_pole" placeholder="匹配关键词：地点、时段、天气，逗号分隔" value="${E(e.keywords.join(", "))}" data-stgal-bgm-keywords="${e.id}"></td>
                <td><small>${(e.size / 1024 / 1024).toFixed(1)}MB</small></td>
                <td><button type="button" class="menu_button" data-stgal-bgm-delete="${e.id}">删除</button></td>
            </tr>`).join("")}</tbody></table>` : "<small>还没有曲目。导入后按关键词匹配场景，或在正文用 [igs-bgm:曲名] 指定。</small>"}`, k();
	let n = e.querySelector("[data-stgal-bgm=\"file\"]");
	e.querySelector("[data-stgal-bgm=\"import\"]")?.addEventListener("click", () => n.click()), n.addEventListener("change", () => void N([...n.files ?? []])), e.querySelector("[data-stgal-bgm=\"volume\"]")?.addEventListener("input", (e) => j({ volume: Number(e.target.value) })), e.querySelector("[data-stgal-bgm=\"muted\"]")?.addEventListener("change", (e) => j({ muted: e.target.checked })), e.querySelector("[data-stgal-bgm=\"foreground\"]")?.addEventListener("change", (e) => j({ foregroundOnly: e.target.checked })), e.querySelectorAll("[data-stgal-bgm-keywords]").forEach((e) => {
		e.addEventListener("change", () => void P(e.dataset.stgalBgmKeywords, e.value));
	}), e.querySelectorAll("[data-stgal-bgm-delete]").forEach((e) => {
		e.addEventListener("click", () => void F(e.dataset.stgalBgmDelete));
	});
}
function j(e) {
	x && (Object.assign(x.settings.bgm, e), t(x.host), S?.setOptions(x.settings.bgm));
}
async function M() {
	C = await i(), x && D(x.host), A();
}
async function N(e) {
	let t = [], n = 0;
	for (let r of e) {
		if (r.size > b) {
			t.push(`${r.name}（超过 32MB）`);
			continue;
		}
		let e = p(r.name);
		await a({
			id: `bgm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
			name: e,
			keywords: [],
			blob: r,
			size: r.size,
			createdAt: Date.now() + n
		}), n++;
	}
	w = `已导入 ${n} 首${t.length ? `；跳过：${t.join("、")}` : ""}`, await M();
}
async function P(e, t) {
	let n = C.find((t) => t.id === e);
	n && (await a({
		...n,
		keywords: f(t)
	}), w = "", await M());
}
async function F(e) {
	S?.playingId === e && S.play(null, null), await o(e), w = "", await M();
}
var I = {
	id: "bgm",
	renderPanel() {
		A();
	},
	async activate(e) {
		x = e, n("bgm", !0), S = new c(e.settings.bgm, k), r.value = {
			update(e, t) {
				if (!S) return;
				let n = g(e, t, C);
				S.play(n, C.find((e) => e.id === n)?.blob ?? null);
			},
			stop() {
				S?.play(null, null);
			}
		}, await M();
	},
	deactivate() {
		n("bgm", !1), r.value = null, S?.destroy(), S = null;
		let e = x?.host;
		x = null, e && D(e);
		let t = T();
		t && (t.innerHTML = ""), C = [], w = "";
	}
};
export { I as default };
