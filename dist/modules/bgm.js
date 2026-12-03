import { r as e } from "./settings.js";
import { t } from "./directive-tags.js";
import { t as n } from "./bgm-hook.js";
import { f as r, l as i, r as a } from "./store.js";
// src/modules/bgm/player.ts
var o = 800, s = class {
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
			let a = Math.min(1, (performance.now() - i) / o);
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
}, c = "ST-GaL-bgm", l = /* @__PURE__ */ new Set([
	"停",
	"停止",
	"stop",
	"none",
	"无",
	"静音"
]), u = (e) => e.trim().toLowerCase();
function d(e) {
	return [...new Set(String(e ?? "").split(/[,，、;；\s]+/).map((e) => e.trim()).filter(Boolean))].slice(0, 30);
}
function f(e) {
	return String(e ?? "").replace(/\.[a-z0-9]{2,5}$/i, "").trim() || "未命名曲目";
}
function p(e, t) {
	let n = u(t);
	return e.find((e) => u(e.name) === n) ?? e.find((e) => e.keywords.some((e) => u(e) === n)) ?? null;
}
function m(e, t) {
	let n = [e.name, ...e.keywords].map(u).filter(Boolean), r = (e) => {
		let t = u(e);
		return !!t && n.some((e) => t.includes(e) || e.includes(t));
	};
	return (r(t.location) ? 3 : 0) + +!!r(t.time) + +!!r(t.weather);
}
function h(e, t, n) {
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
		if (l.has(u(r))) return null;
		let e = p(n, r);
		if (e) return e.id;
	}
	let o = null, s = 0;
	for (let e of n) {
		let t = m(e, i);
		t > s && (o = e, s = t);
	}
	return o?.id ?? null;
}
function g(e) {
	return e.length ? ["【BGM】需要换背景音乐时，在正文中写 [igs-bgm:曲名]；写 [igs-bgm:停] 停止。不写时按场景自动选曲。", "可用曲目：" + e.slice(0, 40).map((e) => e.name).join("、")].join("\n") : "";
}
// src/modules/bgm/index.ts
var _ = 1, v = 0, y = 33554432, b = null, x = null, S = [], C = "";
function w() {
	return document.querySelector("#stgal-settings-panel [data-stgal=\"bgm-panel\"]");
}
var T = (e) => e.replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function E(e) {
	let t = e.ctx();
	typeof t.setExtensionPrompt == "function" && t.setExtensionPrompt(c, b ? g(S) : "", _, b?.settings.prompt.depth ?? 1, !1, v);
}
function D() {
	if (!x?.playingId) return "未播放";
	let e = S.find((e) => e.id === x.playingId)?.name ?? "";
	return x.blocked ? `等待点击后播放：${e}` : `正在播放：${e}`;
}
function O() {
	let e = w()?.querySelector("[data-stgal-bgm-now]");
	e && (e.textContent = D(), e.dataset.stgalBgmNow = x?.playingId ?? "", e.dataset.stgalBgmBlocked = String(!!x?.blocked));
}
function k() {
	let e = w();
	if (!e || !b) return;
	let t = b.settings.bgm;
	e.innerHTML = `
        <div class="stgal-bgm-controls">
            <button type="button" class="menu_button" data-stgal-bgm="import">导入曲目</button>
            <input type="file" accept="audio/*,.mp3,.ogg,.m4a,.wav" multiple hidden data-stgal-bgm="file">
            <label>音量 <input type="range" min="0" max="1" step="0.05" value="${t.volume}" data-stgal-bgm="volume"></label>
            <label class="checkbox_label"><input type="checkbox" data-stgal-bgm="muted" ${t.muted ? "checked" : ""}><span>静音</span></label>
            <label class="checkbox_label"><input type="checkbox" data-stgal-bgm="foreground" ${t.foregroundOnly ? "checked" : ""}><span>仅前台播放</span></label>
        </div>
        <small data-stgal-bgm-now></small>
        ${C ? `<div><small data-stgal-bgm-notice>${T(C)}</small></div>` : ""}
        ${S.length ? `<table class="stgal-bgm-table"><tbody>${S.map((e) => `
            <tr data-stgal-bgm-row="${e.id}">
                <td>${T(e.name)}</td>
                <td><input type="text" class="text_pole" placeholder="匹配关键词：地点、时段、天气，逗号分隔" value="${T(e.keywords.join(", "))}" data-stgal-bgm-keywords="${e.id}"></td>
                <td><small>${(e.size / 1024 / 1024).toFixed(1)}MB</small></td>
                <td><button type="button" class="menu_button" data-stgal-bgm-delete="${e.id}">删除</button></td>
            </tr>`).join("")}</tbody></table>` : "<small>还没有曲目。导入后按关键词匹配场景，或在正文用 [igs-bgm:曲名] 指定。</small>"}`, O();
	let n = e.querySelector("[data-stgal-bgm=\"file\"]");
	e.querySelector("[data-stgal-bgm=\"import\"]")?.addEventListener("click", () => n.click()), n.addEventListener("change", () => void M([...n.files ?? []])), e.querySelector("[data-stgal-bgm=\"volume\"]")?.addEventListener("input", (e) => A({ volume: Number(e.target.value) })), e.querySelector("[data-stgal-bgm=\"muted\"]")?.addEventListener("change", (e) => A({ muted: e.target.checked })), e.querySelector("[data-stgal-bgm=\"foreground\"]")?.addEventListener("change", (e) => A({ foregroundOnly: e.target.checked })), e.querySelectorAll("[data-stgal-bgm-keywords]").forEach((e) => {
		e.addEventListener("change", () => void N(e.dataset.stgalBgmKeywords, e.value));
	}), e.querySelectorAll("[data-stgal-bgm-delete]").forEach((e) => {
		e.addEventListener("click", () => void P(e.dataset.stgalBgmDelete));
	});
}
function A(t) {
	b && (Object.assign(b.settings.bgm, t), e(b.host), x?.setOptions(b.settings.bgm));
}
async function j() {
	S = await i(), b && E(b.host), k();
}
async function M(e) {
	let t = [], n = 0;
	for (let i of e) {
		if (i.size > y) {
			t.push(`${i.name}（超过 32MB）`);
			continue;
		}
		let e = f(i.name);
		await r({
			id: `bgm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
			name: e,
			keywords: [],
			blob: i,
			size: i.size,
			createdAt: Date.now() + n
		}), n++;
	}
	C = `已导入 ${n} 首${t.length ? `；跳过：${t.join("、")}` : ""}`, await j();
}
async function N(e, t) {
	let n = S.find((t) => t.id === e);
	n && (await r({
		...n,
		keywords: d(t)
	}), C = "", await j());
}
async function P(e) {
	x?.playingId === e && x.play(null, null), await a(e), C = "", await j();
}
var F = {
	id: "bgm",
	async activate(e) {
		b = e, t("bgm", !0), x = new s(e.settings.bgm, O), n.value = {
			update(e, t) {
				if (!x) return;
				let n = h(e, t, S);
				x.play(n, S.find((e) => e.id === n)?.blob ?? null);
			},
			stop() {
				x?.play(null, null);
			}
		}, await j();
	},
	deactivate() {
		t("bgm", !1), n.value = null, x?.destroy(), x = null;
		let e = b?.host;
		b = null, e && E(e);
		let r = w();
		r && (r.innerHTML = ""), S = [], C = "";
	}
};
export { F as default };
