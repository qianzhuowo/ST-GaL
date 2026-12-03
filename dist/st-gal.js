import { A as e, C as t, D as n, E as r, O as i, _ as a, a as o, b as s, c, d as l, f as u, g as d, h as f, i as p, k as m, l as h, m as g, n as _, o as ee, p as v, r as y, s as b, t as x, u as S, w as C, x as te, y as w } from "./modules/service.js";
import { T, et as E, m as D, p as ne, rt as O, tt as k, v as re } from "./modules/reactivity.esm-bundler.js";
import { _ as A, a as j, d as M, f as ie, g as N, h as P, i as F, l as ae, m as oe, o as I, p as se, r as L, s as R, t as z, u as ce, v as le, y as B } from "./modules/runtime-core.esm-bundler.js";
import { c as ue } from "./modules/chat-state.js";
import { n as de, t as fe } from "./modules/events.js";
import { r as pe } from "./modules/character-hook.js";
// src/host/context.ts
function me() {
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
// src/theme/theme.ts
var V = {
	night: {
		label: "夜蓝",
		bg: "#1c1c22",
		fg: "#e8e8ef",
		bar: "#26262e",
		stage: ["#2a2a35", "#1a1a21"],
		logBg: "#17171d",
		dialog: [
			12,
			12,
			18
		],
		accent: "#4a6cf7",
		accentFg: "#ffffff",
		light: !1
	},
	paper: {
		label: "纸白",
		bg: "#f6f3ee",
		fg: "#2b2723",
		bar: "#e9e4dc",
		stage: ["#efe9df", "#ddd5c8"],
		logBg: "#f2eee7",
		dialog: [
			255,
			252,
			246
		],
		accent: "#a0673b",
		accentFg: "#ffffff",
		light: !0
	},
	sakura: {
		label: "樱粉",
		bg: "#2a1e26",
		fg: "#fbeaf1",
		bar: "#3a2833",
		stage: ["#4a3040", "#24181f"],
		logBg: "#22171d",
		dialog: [
			40,
			22,
			32
		],
		accent: "#ec7fa9",
		accentFg: "#2a0f1b",
		light: !1
	},
	ink: {
		label: "墨黑",
		bg: "#101010",
		fg: "#e6e6e6",
		bar: "#1a1a1a",
		stage: ["#1c1c1c", "#0a0a0a"],
		logBg: "#0d0d0d",
		dialog: [
			0,
			0,
			0
		],
		accent: "#d9d9d9",
		accentFg: "#111111",
		light: !1
	}
};
function he() {
	return {
		preset: "night",
		accent: "",
		fontScale: 1,
		dialogOpacity: .88,
		spriteHeight: 78,
		customCss: ""
	};
}
var ge = (e, t, n, r) => {
	let i = Number(e);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
};
function _e(e) {
	let t = he();
	if (!e || typeof e != "object") return t;
	let n = e;
	return {
		preset: typeof n.preset == "string" && n.preset in V ? n.preset : t.preset,
		accent: typeof n.accent == "string" && /^#[0-9a-f]{6}$/i.test(n.accent) ? n.accent.toLowerCase() : "",
		fontScale: ge(n.fontScale, .8, 1.6, t.fontScale),
		dialogOpacity: ge(n.dialogOpacity, .3, 1, t.dialogOpacity),
		spriteHeight: Math.round(ge(n.spriteHeight, 50, 95, t.spriteHeight)),
		customCss: typeof n.customCss == "string" ? n.customCss.slice(0, 5e4) : ""
	};
}
function ve(e) {
	let t = parseInt(e.slice(1), 16);
	return [
		t >> 16 & 255,
		t >> 8 & 255,
		t & 255
	];
}
function ye(e) {
	let t = V[e.preset], n = e.accent || t.accent, [r, i, a] = ve(n), o = t.light ? "0, 0, 0" : "255, 255, 255", [s, c, l] = t.dialog;
	return {
		"--stgal-bg": t.bg,
		"--stgal-fg": t.fg,
		"--stgal-bar": t.bar,
		"--stgal-stage-bg": `linear-gradient(180deg, ${t.stage[0]} 0%, ${t.stage[1]} 100%)`,
		"--stgal-log-bg": t.logBg,
		"--stgal-overlay": "rgba(0, 0, 0, 0.72)",
		"--stgal-shadow": "rgba(0, 0, 0, 0.5)",
		"--stgal-line": `rgba(${o}, 0.18)`,
		"--stgal-hover": `rgba(${o}, 0.12)`,
		"--stgal-hover-soft": `rgba(${o}, 0.06)`,
		"--stgal-placeholder": `rgba(${o}, 0.07)`,
		"--stgal-chip": t.light ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 0, 0, 0.45)",
		"--stgal-dialog-bg": `rgba(${s}, ${c}, ${l}, ${e.dialogOpacity})`,
		"--stgal-dialog-border": `rgba(${o}, 0.1)`,
		"--stgal-accent": n,
		"--stgal-accent-fg": t.accentFg,
		"--stgal-name-bg": `rgba(${r}, ${i}, ${a}, 0.65)`,
		"--stgal-current": `rgba(${r}, ${i}, ${a}, 0.18)`,
		"--stgal-font-scale": String(e.fontScale),
		"--stgal-sprite-height": `${e.spriteHeight}%`
	};
}
function be(e) {
	return `#stgal-root {\n${Object.entries(ye(e)).map(([e, t]) => `    ${e}: ${t};`).join("\n")}\n}`;
}
function xe(e, t) {
	let n = document.getElementById(e);
	n || (n = document.createElement("style"), n.id = e, document.head.appendChild(n)), n.textContent !== t && (n.textContent = t);
}
function Se(e) {
	xe("stgal-theme", be(e)), xe("stgal-user-css", e.customCss);
}
// src/assets/mood-groups.ts
var Ce = [
	{
		label: "平和",
		parents: [],
		words: [
			"平静",
			"淡然",
			"冷静",
			"沉稳",
			"从容",
			"坦然",
			"淡定",
			"放松",
			"安心",
			"惬意",
			"温和",
			"温馨",
			"温暖",
			"欣慰",
			"释然"
		]
	},
	{
		label: "喜悦",
		parents: ["平和"],
		words: [
			"开心",
			"高兴",
			"愉快",
			"欢喜",
			"欣喜",
			"愉悦",
			"微笑",
			"轻松",
			"甜蜜",
			"期待",
			"满足",
			"幸福",
			"享受",
			"感动",
			"陶醉",
			"沉醉"
		]
	},
	{
		label: "愤怒",
		parents: ["不满"],
		words: [
			"愤怒",
			"暴怒",
			"气愤",
			"愤慨",
			"暴躁",
			"怒吼",
			"震怒",
			"火大",
			"发火",
			"生气",
			"怒喝",
			"怒斥",
			"呵斥",
			"喝斥",
			"厉声",
			"咆哮",
			"吼叫"
		]
	},
	{
		label: "悲伤",
		parents: ["哭泣"],
		words: [
			"难过",
			"伤心",
			"失落",
			"低落",
			"沮丧",
			"惆怅",
			"忧伤",
			"心酸",
			"孤独",
			"寂寞",
			"失望"
		]
	},
	{
		label: "惊讶",
		parents: ["紧张"],
		words: [
			"惊讶",
			"吃惊",
			"震惊",
			"错愕",
			"愣住",
			"意外",
			"诧异",
			"惊愕",
			"目瞪口呆"
		]
	},
	{
		label: "害羞",
		parents: ["爱恋"],
		words: [
			"害羞",
			"羞涩",
			"脸红",
			"羞耻",
			"扭捏",
			"不好意思"
		]
	},
	{
		label: "紧张",
		parents: ["怀疑"],
		words: [
			"紧张",
			"焦虑",
			"不安",
			"忐忑",
			"慌张"
		]
	},
	{
		label: "思考",
		parents: ["平和"],
		words: [
			"思考",
			"沉思",
			"琢磨",
			"回忆",
			"疑惑",
			"困惑",
			"迷茫",
			"纠结",
			"犹豫",
			"若有所思"
		]
	},
	{
		label: "爱恋",
		parents: ["害羞"],
		words: [
			"喜欢",
			"爱慕",
			"心动",
			"倾慕",
			"迷恋",
			"宠溺",
			"温柔",
			"深情",
			"怜爱",
			"撒娇",
			"依恋",
			"黏人",
			"讨好",
			"央求",
			"卖萌",
			"求抱抱"
		]
	},
	{
		label: "嫌弃",
		parents: ["愤怒", "冷淡"],
		words: [
			"嫌弃",
			"厌恶",
			"反感",
			"排斥",
			"鄙视",
			"鄙夷",
			"不屑",
			"白眼",
			"冷哼"
		]
	},
	{
		label: "得意",
		parents: ["喜悦"],
		words: [
			"得意",
			"骄傲",
			"自豪",
			"自信",
			"傲慢",
			"炫耀",
			"嚣张",
			"挑衅",
			"嘲讽",
			"讥讽",
			"讽刺",
			"嗤笑",
			"讥笑",
			"冷笑",
			"揶揄",
			"戏谑",
			"阴阳怪气"
		]
	},
	{
		label: "冷淡",
		parents: ["平和", "嫌弃"],
		words: [
			"冷淡",
			"冷漠",
			"疏离",
			"无视",
			"敷衍",
			"爱答不理",
			"懒得理"
		]
	},
	{
		label: "大笑",
		parents: ["喜悦"],
		words: [
			"大笑",
			"狂喜",
			"欢呼",
			"畅快",
			"捧腹"
		]
	},
	{
		label: "哭泣",
		parents: ["悲伤"],
		words: [
			"哭泣",
			"落泪",
			"流泪",
			"哽咽",
			"大哭",
			"痛哭",
			"心痛",
			"悲痛",
			"痛苦",
			"崩溃"
		]
	},
	{
		label: "不满",
		parents: ["愤怒"],
		words: [
			"不满",
			"恼火",
			"窝火",
			"烦躁",
			"烦闷",
			"抱怨",
			"不服",
			"赌气",
			"闹别扭",
			"不悦",
			"吃醋",
			"嫉妒",
			"醋意",
			"眼红",
			"争宠"
		]
	},
	{
		label: "无奈",
		parents: ["平和"],
		words: [
			"无奈",
			"苦笑",
			"叹气",
			"扶额",
			"头疼",
			"认命",
			"哭笑不得",
			"无可奈何",
			"尴尬",
			"窘迫",
			"难堪",
			"冷场",
			"局促",
			"拘谨",
			"不自在",
			"假笑"
		]
	},
	{
		label: "心虚",
		parents: ["紧张"],
		words: [
			"心虚",
			"理亏",
			"愧疚",
			"内疚",
			"装傻",
			"搪塞",
			"支吾",
			"含糊其辞"
		]
	},
	{
		label: "委屈",
		parents: ["悲伤"],
		words: [
			"委屈",
			"憋屈",
			"冤枉",
			"受气",
			"不甘",
			"欲哭无泪"
		]
	},
	{
		label: "怀疑",
		parents: ["紧张"],
		words: [
			"怀疑",
			"猜疑",
			"狐疑",
			"戒备",
			"警惕",
			"提防",
			"防备",
			"审视",
			"试探",
			"敌意"
		]
	},
	{
		label: "动情",
		parents: ["爱恋"],
		words: [
			"动情",
			"情动",
			"迷离",
			"意乱情迷",
			"渴求",
			"燥热"
		]
	},
	{
		label: "害怕",
		parents: ["紧张"],
		words: [
			"害怕",
			"恐惧",
			"惊恐",
			"畏惧",
			"胆怯",
			"惧怕",
			"发抖",
			"吓坏"
		]
	},
	{
		label: "兴奋",
		parents: ["喜悦"],
		words: [
			"兴奋",
			"雀跃",
			"激动",
			"跃跃欲试",
			"迫不及待",
			"亢奋"
		]
	},
	{
		label: "担忧",
		parents: ["紧张"],
		words: [
			"担忧",
			"担心",
			"牵挂",
			"挂念",
			"忧虑",
			"放心不下"
		]
	},
	{
		label: "坚定",
		parents: ["平和"],
		words: [
			"坚定",
			"决心",
			"决然",
			"毅然",
			"果断",
			"斗志",
			"不屈"
		]
	},
	{
		label: "调皮",
		parents: ["得意"],
		words: [
			"调皮",
			"俏皮",
			"淘气",
			"顽皮",
			"坏笑",
			"捉弄",
			"狡黠",
			"恶作剧"
		]
	},
	{
		label: "默认",
		parents: [],
		words: [
			"无表情",
			"面无表情",
			"无语",
			"木然",
			"沉默",
			"默然",
			"麻木",
			"认真",
			"严肃",
			"发呆",
			"愣神",
			"呆滞"
		]
	}
], we = new Map(Ce.map((e) => [e.label, e])), Te = Ce.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function Ee(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e) {
		let e = String(n?.label ?? "").trim();
		if (!e) continue;
		let r = Array.isArray(n.words) ? n.words.map((e) => String(e ?? "").trim()).filter(Boolean) : [];
		t.push({
			label: e,
			words: r
		});
	}
	return t;
}
function De(e, t) {
	let n = e.map((e) => ({
		label: e.label,
		words: [...e.words]
	}));
	for (let e of t) {
		let t = n.find((t) => t.label === e.label);
		if (!t) n.push({
			label: e.label,
			words: [...e.words]
		});
		else for (let n of e.words) t.words.includes(n) || t.words.push(n);
	}
	return n;
}
function Oe(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : Te;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function ke(e) {
	if (!e) return [];
	let t = we.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/studio/dna.ts
var Ae = {
	平和: "calm, light smile, closed mouth",
	喜悦: "smile, happy, open mouth",
	愤怒: "angry, frown, clenched teeth, v-shaped eyebrows",
	悲伤: "sad, frown, downcast eyes, teary eyes",
	惊讶: "surprised, wide-eyed, open mouth",
	害羞: "blush, embarrassed, shy smile, looking away",
	紧张: "nervous, sweat, worried smile",
	思考: "thinking, hand on own chin, looking up",
	爱恋: "blush, gentle smile, half-closed eyes, loving gaze",
	嫌弃: "disgust, frown, looking down on viewer",
	得意: "smug, grin, hand on own hip",
	冷淡: "expressionless, half-closed eyes, cold stare",
	大笑: "laughing, closed eyes, open mouth, teeth",
	哭泣: "crying, tears, streaming tears, open mouth",
	不满: "pout, annoyed, puffed cheeks",
	无奈: "wry smile, sweatdrop, raised eyebrows",
	心虚: "nervous smile, looking away, sweat",
	委屈: "pout, teary eyes, sad",
	怀疑: "suspicious, narrowed eyes, raised eyebrow",
	动情: "blush, half-closed eyes, parted lips",
	害怕: "scared, trembling, teary eyes, open mouth",
	兴奋: "excited, sparkling eyes, open mouth smile",
	担忧: "worried, furrowed brow, closed mouth",
	坚定: "determined, serious, closed mouth",
	调皮: "mischievous smile, one eye closed, tongue out",
	默认: "expressionless, closed mouth"
}, je = Te.map((e) => e.label).filter((e) => e in Ae), Me = [
	"平和",
	"喜悦",
	"害羞",
	"愤怒",
	"悲伤",
	"惊讶",
	"思考",
	"默认"
], Ne = "solo, standing, cowboy shot, looking at viewer, simple background, white background", Pe = (e) => e.split(/[,，\n]/).map((e) => e.trim()).filter(Boolean);
function Fe(e, t) {
	let n = [
		...Pe(e.appearance),
		...Pe(Ae[t] ?? t),
		...Pe(Ne)
	];
	return [...new Set(n)].join(", ");
}
function Ie(e, t) {
	return t <= 0 ? e : (e + t * 7919) % 0xffffffff;
}
function Le(e = "") {
	return {
		name: e,
		appearance: "1girl, ",
		negativePrompt: "lowres, bad anatomy, bad hands, text, watermark, multiple views, cropped",
		seed: Math.floor(Math.random() * 0xffffffff),
		width: 832,
		height: 1216
	};
}
function H(e) {
	let t = e && typeof e == "object" ? e : null, n = typeof t?.name == "string" ? t.name.trim() : "";
	if (!t || !n) return null;
	let r = Le(n), i = (e, t, n, r) => {
		let i = Math.round(Number(e));
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	}, a = (e, t) => {
		let n = Math.round(Number(e) / 64) * 64;
		return n >= 256 && n <= 2048 ? n : t;
	};
	return {
		name: n,
		appearance: typeof t.appearance == "string" ? t.appearance.slice(0, 4e3) : r.appearance,
		negativePrompt: typeof t.negativePrompt == "string" ? t.negativePrompt.slice(0, 2e3) : r.negativePrompt,
		seed: i(t.seed, r.seed, 0, 0xffffffff),
		width: a(t.width, 832),
		height: a(t.height, 1216)
	};
}
// src/host/settings.ts
var Re = "stgal";
function ze() {
	return {
		version: 1,
		entry: { wand: !0 },
		layout: "adv",
		modules: {},
		prompt: {
			enabled: !0,
			depth: 1
		},
		theme: he(),
		draw: {
			channel: "auto",
			width: 832,
			height: 1216,
			nai: m()
		},
		cg: {
			auto: !1,
			width: 1216,
			height: 832,
			negativePrompt: He
		},
		studio: {
			dna: [],
			moods: [...Me],
			cutout: !0,
			tolerance: 40,
			strength: .5
		}
	};
}
function Be(e) {
	let t = e.ctx().extensionSettings, n = U(t.stgal ?? {});
	return t[Re] = n, n;
}
function U(e) {
	let t = ze();
	return !e || typeof e != "object" ? t : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: Ke(e.prompt),
		theme: _e(e.theme),
		draw: Ge(e.draw),
		cg: Ue(e.cg),
		studio: Ve(e.studio)
	};
}
function Ve(e) {
	let t = e && typeof e == "object" ? e : {}, n = [];
	for (let e of Array.isArray(t.dna) ? t.dna : []) {
		let t = H(e);
		t && !n.some((e) => e.name === t.name) && n.push(t);
	}
	let r = Array.isArray(t.moods) ? t.moods.filter((e) => typeof e == "string" && je.includes(e)) : [...Me], i = Math.round(Number(t.tolerance)), a = Math.round(Number(t.strength) * 100) / 100;
	return {
		dna: n,
		moods: r.length ? [...new Set(r)] : [...Me],
		cutout: t.cutout !== !1,
		tolerance: Number.isFinite(i) && i >= 0 && i <= 160 ? i : 40,
		strength: Number.isFinite(a) && a >= .1 && a <= .9 ? a : .5
	};
}
var He = "lowres, bad anatomy, bad hands, text, watermark, signature";
function Ue(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		auto: t.auto === !0,
		width: W(t.width, 1216),
		height: W(t.height, 832),
		negativePrompt: typeof t.negativePrompt == "string" ? t.negativePrompt.slice(0, 2e3) : He
	};
}
var We = [
	"auto",
	"xiaobaix",
	"nai"
];
function W(e, t) {
	let n = Math.round(Number(e) / 64) * 64;
	return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : t;
}
function Ge(e) {
	let t = e && typeof e == "object" ? e : {}, n = t.nai && typeof t.nai == "object" ? t.nai : {}, r = m(), i = (e, t) => typeof e == "string" && e.trim() ? e.trim() : t, a = (e, t, n, r) => {
		let i = Number(e);
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	};
	return {
		channel: We.includes(t.channel) ? t.channel : "auto",
		width: W(t.width, 832),
		height: W(t.height, 1216),
		nai: {
			endpoint: i(n.endpoint, r.endpoint).replace(/\/+$/, ""),
			key: typeof n.key == "string" ? n.key.trim() : "",
			model: i(n.model, r.model),
			steps: Math.round(a(n.steps, r.steps, 1, 50)),
			scale: a(n.scale, r.scale, 0, 10),
			sampler: i(n.sampler, r.sampler),
			noiseSchedule: i(n.noiseSchedule, r.noiseSchedule)
		}
	};
}
function Ke(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.depth);
	return {
		enabled: t.enabled !== !1,
		depth: Number.isInteger(n) && n >= 0 && n <= 100 ? n : 1
	};
}
function G(e) {
	e.ctx().saveSettingsDebounced();
}
// src/modules/registry.ts
var qe = /* @__PURE__ */ new Map();
function Je(e, t) {
	qe.has(e) || qe.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function Ye(e) {
	for (let t of qe.values()) {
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
function Xe() {
	Je("hello", () => import("./modules/hello.js")), Je("state", () => import("./modules/state.js")), Je("gallery", () => import("./modules/gallery.js"));
}
// src/ui/wand-entry.ts
var Ze = "stgal-wand-entry";
function Qe(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Ze)) return;
	let i = document.createElement("div");
	i.id = Ze, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), $e(t);
}
function $e(e) {
	let t = document.getElementById(Ze);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var et = "igs-character-card", K = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function tt(e) {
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
function nt(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var rt = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function it(e, t) {
	let n = [];
	for (let r of Object.values(K(e))) {
		let e = K(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = K(e.files), o = null;
		for (let n of rt) {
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
				let t = nt(e[n]);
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
function at(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${et} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: tt(n.library),
		images: it(n.images, i),
		moodGroups: Ee(n.moodGroups),
		timeGroups: Ee(n.timeGroups),
		weatherGroups: Ee(n.weatherGroups),
		spriteLayouts: K(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function ot(t) {
	return at(e(t));
}
function st(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/match.ts
function ct(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function lt(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = Oe(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of ke(a)) if (e[t]) return {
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
	let o = Object.keys(e).find((t) => e[t]);
	return o ? {
		ref: e[o],
		slot: o,
		quality: "any"
	} : null;
}
function ut(e, t, n, r, i = "") {
	let a = ct(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = lt(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = lt(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function dt(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = Oe(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function ft(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function pt(e, t, n) {
	let r = ft(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = dt(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = dt(r.weathers, n.weather, t.weatherGroups);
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
function mt(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function ht() {
	let e = D([]), n = D(0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	function a() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = De(t, i.moodGroups), n = De(n, i.timeGroups), r = De(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function o(t) {
		let n = [];
		for (let e of t) {
			let t = await C(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function s(e, a) {
		n.value;
		let o = st(a);
		if (!o) return {
			url: a,
			pending: !1
		};
		let s = `${e.characterName}\u0000${o}`, c = r.get(s);
		return c ? {
			url: c,
			pending: !1
		} : (i.has(s) || (i.add(s), t(e.characterName, o).then((e) => {
			e && r.set(s, URL.createObjectURL(e)), i.delete(s), n.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function c(t, n, r = "") {
		let i = a();
		for (let a of e.value) {
			let e = ut(a.library, i, t, n, r);
			if (e.ref) return s(a, e.ref);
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
		let n = a();
		for (let r of e.value) {
			let e = pt(r.library, n, t);
			if (e.ref) return s(r, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function u() {
		for (let e of r.values()) URL.revokeObjectURL(e);
		r.clear();
	}
	return {
		packs: e,
		version: n,
		load: o,
		sprite: c,
		background: l,
		dispose: u
	};
}
// src/prompt/inject.ts
var gt = "ST-GaL", _t = 1, vt = 0, yt = 40, bt = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function q(e) {
	return e.length > yt ? `${e.slice(0, yt).join("、")}等` : e.join("、");
}
function xt(e) {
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
function St(e) {
	let t = xt(e);
	return t ? `${bt}\n${t}` : bt;
}
function Ct(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? St(n) : "";
	r.setExtensionPrompt(gt, i, _t, t.prompt.depth, !1, vt);
}
// src/prompt/sync.ts
async function J(e, t) {
	let n = [];
	for (let t of mt(e)) try {
		let e = await C(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Ct(e, t, n);
}
function wt(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void J(e, t)), J(e, t);
}
// src/ui/theme-panel.ts
function Tt(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Et(e) {
	let t = e.theme, n = t.accent || V[t.preset].accent;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>主题</span>
            <select class="text_pole" data-stgal-theme="preset">${Object.keys(V).map((e) => `<option value="${e}" ${e === t.preset ? "selected" : ""}>${V[e].label}</option>`).join("")}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${Tt(t.customCss)}</textarea>
        </details>
    `;
}
function Dt(e, t, n) {
	let r = (e) => {
		n.theme = _e({
			...n.theme,
			...e
		}), Se(n.theme), G(t);
	}, i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = i("accent");
	i("preset").addEventListener("change", (e) => {
		r({ preset: e.target.value }), n.theme.accent || (o.value = V[n.theme.preset].accent);
	}), o.addEventListener("input", () => r({ accent: o.value })), i("accent-reset").addEventListener("click", () => {
		r({ accent: "" }), o.value = V[n.theme.preset].accent;
	}), i("fontScale").addEventListener("input", (e) => {
		r({ fontScale: Number(e.target.value) }), a("fontScale", `${Math.round(n.theme.fontScale * 100)}%`);
	}), i("dialogOpacity").addEventListener("input", (e) => {
		r({ dialogOpacity: Number(e.target.value) }), a("dialogOpacity", `${Math.round(n.theme.dialogOpacity * 100)}%`);
	}), i("spriteHeight").addEventListener("input", (e) => {
		r({ spriteHeight: Number(e.target.value) }), a("spriteHeight", `${n.theme.spriteHeight}%`);
	});
	let s = null;
	i("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		s && clearTimeout(s), s = setTimeout(() => r({ customCss: t }), 300);
	});
}
// src/ui/draw-panel.ts
function Y(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Ot(e) {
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
function kt(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of b()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Y(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = u();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = g(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Y(e.version)} 可用 · 白名单 ${Y(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = u();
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
			await v(t, [...e, {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await l(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Y(e.message)}</small>`;
		}
		await o();
	});
	let c = () => {
		n.draw = U({
			...n,
			draw: n.draw
		}).draw, G(t), o();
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
	let d = "", f = "", p = r("test");
	p.addEventListener("click", async () => {
		let e = r("test-prompt").value.trim();
		if (!e) return;
		p.disabled = !0, a.innerHTML = "<small data-stgal-draw-state=\"running\">出图中…</small>";
		let i = Date.now();
		try {
			let r = await h(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			d && URL.revokeObjectURL(d), f && s(f), d = URL.createObjectURL(r.blob), f = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${d}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Y(e.message)}</small>`;
		} finally {
			p.disabled = !1;
		}
	}), l(t).then(o);
	let m = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), _ = () => {
		n.cg = U({
			...n,
			cg: n.cg
		}).cg, G(t);
	};
	m("auto").addEventListener("change", (e) => {
		n.cg.auto = e.target.checked, _();
	});
	for (let e of ["width", "height"]) m(e).addEventListener("change", (t) => {
		n.cg[e] = Number(t.target.value), _(), t.target.value = String(n.cg[e]);
	});
	m("negativePrompt").addEventListener("change", (e) => {
		n.cg.negativePrompt = e.target.value, _();
	});
}
// src/studio/cutout.ts
var At = {
	tolerance: 40,
	feather: !0
};
function jt(e, t, n) {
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
function Mt(e, t, n, r = At) {
	let [i, a, o] = jt(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Nt(e, t = At) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Mt(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function Pt(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Ft(e, t, n, r, i, a, o) {
	let s = Fe(t, n), l = await c(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: Ie(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await Nt(l.blob, i) : l.blob,
		raw: l.blob,
		seed: l.seed,
		prompt: s,
		channel: l.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var It = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Lt = { class: "stgal-studio-head" }, Rt = { class: "stgal-studio-card" }, zt = { class: "stgal-studio-form" }, Bt = { class: "stgal-studio-row" }, Vt = ["value"], Ht = ["value"], Ut = { class: "stgal-studio-row" }, Wt = { class: "stgal-studio-row stgal-studio-row-top" }, Gt = { class: "stgal-studio-row" }, Kt = { class: "stgal-studio-row" }, qt = ["disabled"], Jt = { class: "stgal-studio-row" }, Yt = ["disabled"], Xt = { class: "stgal-studio-moods" }, Zt = ["value"], Qt = { class: "stgal-studio-actions" }, $t = ["disabled"], en = ["disabled"], tn = ["disabled"], nn = { "data-stgal-studio-mode": "" }, rn = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, an = { class: "stgal-studio-grid" }, on = ["data-stgal-studio-cell", "data-stgal-studio-state"], sn = { class: "stgal-studio-thumb" }, cn = ["src", "alt"], ln = { key: 1 }, un = {
	key: 2,
	class: "stgal-studio-error"
}, dn = { key: 3 }, fn = { class: "stgal-studio-cell-bar" }, pn = { key: 0 }, mn = ["onUpdate:modelValue"], hn = ["disabled", "onClick"], X = "平和", gn = /* @__PURE__ */ M({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, o = mt(n.host)[0] ?? "", s = n.settings.studio, c = D(s.dna[0]?.name ?? ""), l = ne(structuredClone(s.dna[0] ?? Le(""))), u = D([...s.moods]), f = ne(/* @__PURE__ */ new Map()), p = D(!1), m = D(""), h = D(null), g = D(""), _ = null, v = (e) => {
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
		}, y = L(() => [...f].filter(([, e]) => e.state === "done" && e.keep && e.blob)), b = L(() => !p.value && !!l.name.trim() && !!l.appearance.trim());
		function x() {
			let e = H(l);
			if (!e) return;
			let t = s.dna.findIndex((t) => t.name === (c.value || e.name));
			t >= 0 ? s.dna.splice(t, 1, e) : s.dna.push(e), c.value = e.name, s.moods = [...u.value], G(n.host);
		}
		function S() {
			for (let e of f.values()) e.url && URL.revokeObjectURL(e.url);
			f.clear();
		}
		function C(e) {
			let t = s.dna.find((t) => t.name === e);
			Object.assign(l, structuredClone(t ?? Le(""))), c.value = t?.name ?? "", S();
		}
		function te() {
			l.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function w() {
			let e = await ee(n.settings);
			h.value = e ? e.img2img : null, g.value = e?.label ?? "";
		}
		let E = L(() => h.value === null ? "没有可用的出图通道" : h.value ? `图生图差分（${g.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${g.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function k(e) {
			let t = f.get(X);
			return t?.state === "done" && t.raw && t.key === Pt(e) ? t.raw : null;
		}
		async function re(e, t) {
			let r = v(e);
			r.state = "running", r.error = "";
			try {
				let i = H(l);
				if (!i) throw Error("请先填写角色名");
				let a = s.cutout ? {
					tolerance: s.tolerance,
					feather: !0
				} : null, o = e !== X && h.value ? k(i) : null;
				if (e !== X && h.value && !o) throw Error("请先画底图（平和）");
				let c = o ? {
					blob: o,
					strength: s.strength
				} : void 0, u = await Ft(n.settings, i, e, t, a, _?.signal, c);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: Pt(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function A(e, t) {
			if (b.value) {
				x(), p.value = !0, m.value = "", _ = new AbortController();
				try {
					await w();
					for (let n of e) if (_.signal.aborted || (await re(n, t(n)), n === X && h.value && v(n).state !== "done")) break;
				} finally {
					p.value = !1, _ = null;
				}
			}
		}
		let j = () => A([X], () => 0);
		function M() {
			let e = H(l), t = u.value.filter((e) => e !== X && v(e).state !== "done");
			return A(!e || !k(e) || u.value.includes(X) && v(X).state !== "done" ? [X, ...t] : t, () => 0);
		}
		async function ie(e) {
			await A([e], () => v(e).attempt + 1), e === X && h.value && [...f].some(([e, t]) => e !== X && t.state === "done") && (m.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ce = () => _?.abort();
		async function ue() {
			if (!p.value && o && y.value.length) {
				x(), p.value = !0;
				try {
					let e = y.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await i(o, l.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: o } })), m.value = `已写入「${o}」图包：${l.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					m.value = `写入失败：${e?.message ?? e}`;
				} finally {
					p.value = !1;
				}
			}
		}
		return le(u, () => {
			s.moods = [...u.value], G(n.host);
		}), oe(() => void w()), se(() => {
			_?.abort(), S();
		}), (t, n) => (P(), R("div", It, [
			F("header", Lt, [
				n[15] ||= F("b", null, "立绘工坊", -1),
				F("span", Rt, "写入角色卡：" + O(T(o) || "（未打开角色聊天）"), 1),
				F("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			F("section", zt, [
				F("div", Bt, [n[17] ||= F("label", null, "已存角色", -1), F("select", {
					value: c.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => C(e.target.value)
				}, [n[16] ||= F("option", { value: "" }, "（新角色）", -1), (P(!0), R(z, null, N(T(s).dna, (e) => (P(), R("option", {
					key: e.name,
					value: e.name
				}, O(e.name), 9, Ht))), 128))], 40, Vt)]),
				F("div", Ut, [n[18] ||= F("label", null, "角色名", -1), B(F("input", {
					"onUpdate:modelValue": n[2] ||= (e) => l.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[a, l.name]])]),
				F("div", Wt, [n[19] ||= F("label", null, "外观标签", -1), B(F("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => l.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[a, l.appearance]])]),
				F("div", Gt, [n[20] ||= F("label", null, "负面词", -1), B(F("input", {
					"onUpdate:modelValue": n[4] ||= (e) => l.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[a, l.negativePrompt]])]),
				F("div", Kt, [
					n[21] ||= F("label", null, "尺寸", -1),
					B(F("input", {
						"onUpdate:modelValue": n[5] ||= (e) => l.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						a,
						l.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= F("span", null, "×", -1),
					B(F("input", {
						"onUpdate:modelValue": n[6] ||= (e) => l.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						a,
						l.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= F("label", null, "种子", -1),
					B(F("input", {
						"onUpdate:modelValue": n[7] ||= (e) => l.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						a,
						l.seed,
						void 0,
						{ number: !0 }
					]]),
					F("button", {
						type: "button",
						title: "换一个种子",
						disabled: p.value,
						onClick: te
					}, "🎲", 8, qt)
				]),
				F("div", Jt, [
					F("label", null, [B(F("input", {
						"onUpdate:modelValue": n[8] ||= (e) => T(s).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => T(G)(e.host)
					}, null, 544), [[d, T(s).cutout]]), n[24] ||= ae(" 抠除纯色背景", -1)]),
					n[25] ||= F("label", null, "容差", -1),
					B(F("input", {
						"onUpdate:modelValue": n[10] ||= (e) => T(s).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => T(G)(e.host)
					}, null, 544), [[
						a,
						T(s).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= F("label", null, "差分强度", -1),
					B(F("input", {
						"onUpdate:modelValue": n[12] ||= (e) => T(s).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: h.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => T(G)(e.host)
					}, null, 40, Yt), [[
						a,
						T(s).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				F("div", Xt, [(P(!0), R(z, null, N(T(je), (e) => (P(), R("label", { key: e }, [B(F("input", {
					"onUpdate:modelValue": n[14] ||= (e) => u.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Zt), [[d, u.value]]), ae(" " + O(e), 1)]))), 128))]),
				F("div", Qt, [
					F("button", {
						type: "button",
						disabled: !b.value,
						"data-stgal-studio-action": "base",
						onClick: j
					}, "试画底图（平和）", 8, $t),
					F("button", {
						type: "button",
						disabled: !b.value,
						"data-stgal-studio-action": "all",
						onClick: M
					}, "批量生成所选表情", 8, en),
					p.value ? (P(), R("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ce
					}, "停止")) : I("", !0),
					F("button", {
						type: "button",
						disabled: p.value || !T(o) || !y.value.length,
						"data-stgal-studio-action": "commit",
						onClick: ue
					}, " 写入图包（" + O(y.value.length) + "） ", 9, tn)
				]),
				F("small", nn, O(E.value), 1),
				m.value ? (P(), R("div", rn, O(m.value), 1)) : I("", !0)
			]),
			F("section", an, [(P(!0), R(z, null, N(u.value, (e) => (P(), R("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": v(e).state
			}, [F("div", sn, [v(e).url ? (P(), R("img", {
				key: 0,
				src: v(e).url,
				alt: e
			}, null, 8, cn)) : v(e).state === "running" ? (P(), R("span", ln, "出图中…")) : v(e).state === "error" ? (P(), R("span", un, O(v(e).error), 1)) : (P(), R("span", dn, "未生成"))]), F("div", fn, [
				F("b", null, O(e), 1),
				v(e).state === "done" ? (P(), R("label", pn, [B(F("input", {
					"onUpdate:modelValue": (t) => v(e).keep = t,
					type: "checkbox"
				}, null, 8, mn), [[d, v(e).keep]]), n[27] ||= ae(" 保留", -1)])) : I("", !0),
				F("button", {
					type: "button",
					disabled: !b.value,
					title: "换种子重画这一张",
					onClick: (t) => ie(e)
				}, "↻", 8, hn)
			])], 8, on))), 128))])
		]));
	}
}), _n = "stgal-studio-root", Z = null;
function vn(e, t) {
	if (Z) return;
	let n = document.createElement("div");
	n.id = _n, n.className = "stgal-studio-overlay", document.body.appendChild(n), Z = f(gn, {
		host: e,
		settings: t,
		onClose: yn
	}), Z.mount(n);
}
function yn() {
	Z?.unmount(), Z = null, document.getElementById(_n)?.remove();
}
// src/ui/settings-panel.ts
var bn = "stgal-settings-panel";
function xn(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Sn(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Q(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Cn(e, t, n) {
	let i = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!i) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(bn)) return;
	let a = document.createElement("div");
	a.id = bn, a.innerHTML = `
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
                <div data-stgal="theme">${Et(t)}</div>
                <hr>
                <div data-stgal="draw">${Ot(t)}</div>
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
	let o = (e) => a.querySelector(`[data-stgal="${e}"]`);
	o("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, $e(t), G(e);
	}), o("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, G(e), J(e, t);
	}), o("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), G(e), J(e, t);
	}), o("open").addEventListener("click", () => n.openReader()), o("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, G(e);
	}), o("mod-gallery").addEventListener("change", (n) => {
		t.modules.gallery = n.target.checked, G(e), Ye({
			host: e,
			settings: t
		});
	}), o("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, G(e), Ye({
			host: e,
			settings: t
		});
	}), o("studio").addEventListener("click", () => vn(e, t)), Dt(o("theme"), e, t), kt(o("draw"), e, t), o("export-settings").addEventListener("click", () => {
		let e = new Blob([JSON.stringify({
			format: "st-gal-settings",
			settings: t
		}, null, 2)], { type: "application/json" }), n = document.createElement("a");
		n.href = URL.createObjectURL(e), n.download = "st-gal-settings.json", n.click(), setTimeout(() => URL.revokeObjectURL(n.href), 1e3);
	});
	let s = o("settings-file");
	o("import-settings").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let r = s.files?.[0];
		if (s.value = "", r) try {
			let i = JSON.parse(await r.text());
			if (i?.format !== "st-gal-settings") throw Error("不是 ST-GaL 设置文件");
			wn(e, t, i.settings), Q("success", "设置已导入。"), a.remove(), Cn(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			Q("error", `导入失败：${e.message}`);
		}
	});
	let c = o("file");
	o("import").addEventListener("click", () => c.click()), c.addEventListener("change", async () => {
		let n = c.files?.[0];
		if (c.value = "", n) {
			try {
				Q("success", `已导入角色卡「${await Tn(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Q("error", `导入失败：${e.message}`);
			}
			await u(), J(e, t);
		}
	});
	let l = o("packs");
	l.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await te(i), await u(), J(e, t));
	});
	async function u() {
		try {
			let e = await r();
			l.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${xn(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Sn(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${xn(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			l.innerHTML = `<small>素材库不可用：${xn(String(e?.message ?? e))}</small>`;
		}
	}
	i.appendChild(a), u(), $ && window.removeEventListener("stgal:packs-changed", $), $ = () => {
		u(), J(e, t);
	}, window.addEventListener("stgal:packs-changed", $);
}
var $ = null;
function wn(e, t, n) {
	Object.assign(t, U(n)), G(e), Se(t.theme), $e(t), J(e, t);
}
async function Tn(e) {
	let t = ot(new Uint8Array(await e.arrayBuffer()));
	return await n(t), t.characterName;
}
// src/stage/script.ts
var En = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function Dn(e) {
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
function On(e) {
	return e.event.kind !== "scene";
}
function kn(e, t) {
	let n = { ...En }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = An(n, r));
	}
	return n;
}
function An(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function jn(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && On(t)) return n;
	}
	return -1;
}
function Mn(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && On(t)) return n;
	}
	return -1;
}
function Nn(e) {
	return Mn(e, e.length);
}
// src/stage/slots.ts
function Pn(e, t) {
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
function Fn(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function In(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Fn(n)) : n.index > t && a.push(Fn(n)) : n.floor === r - 1 && n.index < t && i.push(Fn(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: kn(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/ui/reader-store.ts
function Ln(e, t) {
	let n = re([]), r = D(-1), i = D(t.layout), a = D(!0), s = ht(), c = re(/* @__PURE__ */ new Map()), l = D(0), u = L(() => r.value >= 0 ? n.value[r.value] ?? null : null), d = L(() => kn(n.value, r.value)), f = L(() => jn(n.value, r.value) < 0), m = L(() => Mn(n.value, r.value) < 0), h = L(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), g = L(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return Pn(e).slots;
	}), ee = L(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || pe(r.character)
			});
		}
		return e;
	});
	function v(e) {
		if (!e) return null;
		let t = ee.value.get(e);
		return s.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let b = L(() => s.background(d.value).url);
	function S(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: c.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function C(t) {
		let n = S(t);
		if (!n) return null;
		l.value;
		let r = x(e, n);
		return {
			target: n,
			url: r ? _(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: y.get(o(n)) ?? null
		};
	}
	async function te(r) {
		let i = S(r);
		if (i) try {
			await p(e, t, i, In(n.value, r.index));
		} finally {
			l.value++;
		}
	}
	function w() {
		let e = jn(n.value, r.value);
		e >= 0 && (r.value = e), a.value = jn(n.value, r.value) < 0;
	}
	function T() {
		let e = Mn(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function E() {
		r.value = Nn(n.value), a.value = !0;
	}
	function ne(n) {
		i.value = n, t.layout = n, G(e);
	}
	async function O() {
		await s.load(mt(e));
		let t = await ue(e);
		c.value = new Map(t.map((e) => [e.index, e.swipeId])), l.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => de(e.index, e.name, e.isUser, e.text));
		n.value = Dn(i), (a.value || r.value >= n.value.length) && (r.value = Nn(n.value));
	}
	return {
		steps: n,
		cursor: r,
		layout: i,
		follow: a,
		current: u,
		scene: d,
		slots: g,
		visibleHistory: h,
		atEnd: f,
		atStart: m,
		assets: s,
		looks: ee,
		spriteUrl: v,
		backgroundUrl: b,
		cgView: C,
		generateCgAt: te,
		next: w,
		prev: T,
		jumpToEnd: E,
		setLayout: ne,
		refresh: O
	};
}
// src/ui/CgSlot.vue?vue&type=script&setup=true&lang.ts
var Rn = ["data-stgal-cg-slot", "data-stgal-cg-state"], zn = ["src", "title"], Bn = {
	key: 1,
	class: "stgal-cg-status"
}, Vn = /* @__PURE__ */ M({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = D(""), r = L(() => t.store.cgView(t.step)), i = L(() => {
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
		return (t, n) => (P(), R("div", {
			class: E(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (P(), R("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, zn)) : I("", !0), i.value === "done" ? e.variant === "stage" ? (P(), R("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: w(o, ["stop"])
		}, "↻")) : I("", !0) : (P(), R("div", Bn, [F("span", null, O(a.value), 1), i.value === "empty" || i.value === "error" ? (P(), R("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: w(o, ["stop"])
		}, O(i.value === "error" ? "重试" : "生成插图"), 1)) : I("", !0)]))], 10, Rn));
	}
}), Hn = {
	key: 1,
	class: "stgal-adv-scene"
}, Un = { class: "stgal-adv-cast" }, Wn = ["data-stgal-actor"], Gn = ["src", "alt"], Kn = { key: 1 }, qn = {
	key: 0,
	class: "stgal-adv-name"
}, Jn = { class: "stgal-adv-text" }, Yn = {
	key: 1,
	class: "stgal-adv-hint"
}, Xn = /* @__PURE__ */ M({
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
		return (t, i) => (P(), R("div", {
			class: "stgal-adv",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (P(), R("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: k({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : I("", !0),
			l() ? (P(), R("div", Hn, O(l()), 1)) : I("", !0),
			F("div", Un, [(P(), R(z, null, N(["left", "right"], (t) => (P(), R(z, { key: t }, [r.value[t] ? (P(), R("div", {
				key: 0,
				class: E(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": c.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(r.value[t])
				}]]),
				"data-stgal-actor": r.value[t]
			}, [e.store.spriteUrl(r.value[t]) ? (P(), R("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value[t]),
				alt: r.value[t],
				draggable: "false"
			}, null, 8, Gn)) : (P(), R("span", Kn, O(r.value[t]), 1))], 10, Wn)) : I("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (P(), j(Vn, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : I("", !0),
			n.value?.event.kind === "image" ? I("", !0) : (P(), R("div", {
				key: 3,
				class: E(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }])
			}, [
				a.value ? (P(), R("div", qn, O(a.value), 1)) : I("", !0),
				F("div", Jn, O(o.value), 1),
				e.store.atEnd.value ? I("", !0) : (P(), R("div", Yn, "▼"))
			], 2))
		]));
	}
}), Zn = { class: "stgal-nvl-side stgal-nvl-side-left" }, Qn = ["data-stgal-actor"], $n = ["src", "alt"], er = { key: 1 }, tr = {
	key: 0,
	class: "stgal-nvl-name"
}, nr = {
	key: 2,
	class: "stgal-nvl-text"
}, rr = { class: "stgal-nvl-side stgal-nvl-side-right" }, ir = ["data-stgal-actor"], ar = ["src", "alt"], or = { key: 1 }, sr = /* @__PURE__ */ M({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.slots.value), r = L(() => t.store.visibleHistory.value), i = L(() => t.store.current.value), a = L(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = D(null);
		le(() => t.store.cursor.value, async () => {
			await ie(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (P(), R("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (P(), R("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: k({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : I("", !0),
			F("div", Zn, [n.value.left ? (P(), R("div", {
				key: 0,
				class: E(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (P(), R("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, $n)) : (P(), R("span", er, O(n.value.left), 1))], 10, Qn)) : I("", !0)]),
			F("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(P(!0), R(z, null, N(r.value, (t) => (P(), R("div", {
				key: t.index,
				class: E(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (P(), R("span", tr, O(s(t)), 1)) : I("", !0), t.event.kind === "image" ? (P(), j(Vn, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : (P(), R("span", nr, O(c(t)), 1))], 2))), 128))], 512),
			F("div", rr, [n.value.right ? (P(), R("div", {
				key: 0,
				class: E(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (P(), R("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, ar)) : (P(), R("span", or, O(n.value.right), 1))], 10, ir)) : I("", !0)])
		]));
	}
}), cr = { class: "stgal-log" }, lr = ["onClick"], ur = {
	key: 0,
	class: "stgal-log-name"
}, dr = {
	key: 2,
	class: "stgal-log-text"
}, fr = /* @__PURE__ */ M({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = L(() => t.store.steps.value.filter(On));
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
		return (t, o) => (P(), R("div", cr, [(P(!0), R(z, null, N(n.value, (t) => (P(), R("div", {
			key: t.index,
			class: E(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (P(), R("span", ur, O(r(t)), 1)) : I("", !0), t.event.kind === "image" ? (P(), j(Vn, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : (P(), R("span", dr, O(i(t)), 1))], 10, lr))), 128))]));
	}
}), pr = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, mr = { class: "stgal-stage" }, hr = { class: "stgal-stage-bar" }, gr = { class: "stgal-layout-switch" }, _r = ["data-stgal-layout", "onClick"], vr = { class: "stgal-stage-controls" }, yr = ["disabled"], br = ["disabled"], xr = ["disabled"], Sr = { class: "stgal-stage-body" }, Cr = {
	key: 1,
	class: "stgal-empty"
}, wr = /* @__PURE__ */ M({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Ln(n.host, n.settings), a = ce(() => import("./modules/HudBar.js")), o = n.settings.modules.hud === !0, s = L(() => [i.slots.value.left, i.slots.value.right]), c = [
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
				case "nvl": return sr;
				case "log": return fr;
				default: return Xn;
			}
		});
		function u(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let d = null;
		return oe(() => {
			i.refresh(), d = fe(n.host, () => void i.refresh()), document.addEventListener("keydown", u);
		}), se(() => {
			d?.(), document.removeEventListener("keydown", u);
		}), (e, t) => (P(), R("div", pr, [F("div", mr, [F("header", hr, [
			t[4] ||= F("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			F("nav", gr, [(P(), R(z, null, N(c, (e) => F("button", {
				key: e.kind,
				type: "button",
				class: E(["stgal-layout-btn", { "stgal-layout-btn-active": T(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => T(i).setLayout(e.kind)
			}, O(e.label), 11, _r)), 64))]),
			F("div", vr, [
				F("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: T(i).atStart.value,
					onClick: t[0] ||= (e) => T(i).prev()
				}, "⟨", 8, yr),
				F("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: T(i).atEnd.value,
					onClick: t[1] ||= (e) => T(i).next()
				}, "⟩", 8, br),
				F("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: T(i).atEnd.value,
					onClick: t[2] ||= (e) => T(i).jumpToEnd()
				}, "⇥", 8, xr),
				F("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), F("main", Sr, [
			o ? (P(), j(T(a), {
				key: 0,
				scene: T(i).scene.value,
				cast: s.value
			}, null, 8, ["scene", "cast"])) : I("", !0),
			(P(), j(A(l.value), { store: T(i) }, null, 8, ["store"])),
			T(i).steps.value.length ? I("", !0) : (P(), R("div", Cr, "当前聊天没有可演出的内容。"))
		])])]));
	}
}), Tr = "stgal-root", Er = null;
function Dr(e, t) {
	if (document.getElementById(Tr)) return;
	let n = document.createElement("div");
	n.id = Tr, document.body.appendChild(n), Er = f(wr, {
		host: e,
		settings: t,
		onClose: () => Or()
	}), Er.mount(n);
}
function Or() {
	Er &&= (Er.unmount(), null), document.getElementById(Tr)?.remove();
}
// src/cg/auto.ts
var kr = !1;
async function Ar(e, t) {
	if (kr) return 0;
	kr = !0;
	let n = 0;
	try {
		let r = (await ue(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = Dn(r.map((e) => de(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!x(e, o)) try {
				await p(e, t, o, In(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		kr = !1;
	}
	return n;
}
function jr(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.cg.auto && Ar(e, t);
	});
}
// src/main.ts
async function Mr() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = me();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = Be(e);
	Se(t.theme), S(e, t);
	let n = {
		openReader: () => Dr(e, t),
		closeReader: () => Or()
	};
	Qe(e, t, n), Cn(e, t, n), wt(e, t), jr(e, t), Xe(), await Ye({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Nr() {
	Mr();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Nr) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Nr, { once: !0 }) : Nr();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
