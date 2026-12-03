import { n as e } from "./nai.js";
// src/theme/theme.ts
var t = {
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
function n() {
	return {
		preset: "night",
		accent: "",
		fontScale: 1,
		dialogOpacity: .88,
		spriteHeight: 78,
		customCss: ""
	};
}
var r = (e, t, n, r) => {
	let i = Number(e);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
};
function i(e) {
	let i = n();
	if (!e || typeof e != "object") return i;
	let a = e;
	return {
		preset: typeof a.preset == "string" && a.preset in t ? a.preset : i.preset,
		accent: typeof a.accent == "string" && /^#[0-9a-f]{6}$/i.test(a.accent) ? a.accent.toLowerCase() : "",
		fontScale: r(a.fontScale, .8, 1.6, i.fontScale),
		dialogOpacity: r(a.dialogOpacity, .3, 1, i.dialogOpacity),
		spriteHeight: Math.round(r(a.spriteHeight, 50, 95, i.spriteHeight)),
		customCss: typeof a.customCss == "string" ? a.customCss.slice(0, 5e4) : ""
	};
}
function a(e) {
	let t = parseInt(e.slice(1), 16);
	return [
		t >> 16 & 255,
		t >> 8 & 255,
		t & 255
	];
}
function o(e) {
	let n = t[e.preset], r = e.accent || n.accent, [i, o, s] = a(r), c = n.light ? "0, 0, 0" : "255, 255, 255", [l, u, d] = n.dialog;
	return {
		"--stgal-bg": n.bg,
		"--stgal-fg": n.fg,
		"--stgal-bar": n.bar,
		"--stgal-stage-bg": `linear-gradient(180deg, ${n.stage[0]} 0%, ${n.stage[1]} 100%)`,
		"--stgal-log-bg": n.logBg,
		"--stgal-overlay": "rgba(0, 0, 0, 0.72)",
		"--stgal-shadow": "rgba(0, 0, 0, 0.5)",
		"--stgal-line": `rgba(${c}, 0.18)`,
		"--stgal-hover": `rgba(${c}, 0.12)`,
		"--stgal-hover-soft": `rgba(${c}, 0.06)`,
		"--stgal-placeholder": `rgba(${c}, 0.07)`,
		"--stgal-chip": n.light ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 0, 0, 0.45)",
		"--stgal-dialog-bg": `rgba(${l}, ${u}, ${d}, ${e.dialogOpacity})`,
		"--stgal-dialog-border": `rgba(${c}, 0.1)`,
		"--stgal-accent": r,
		"--stgal-accent-fg": n.accentFg,
		"--stgal-name-bg": `rgba(${i}, ${o}, ${s}, 0.65)`,
		"--stgal-current": `rgba(${i}, ${o}, ${s}, 0.18)`,
		"--stgal-font-scale": String(e.fontScale),
		"--stgal-sprite-height": `${e.spriteHeight}%`
	};
}
function s(e) {
	return `#stgal-root {\n${Object.entries(o(e)).map(([e, t]) => `    ${e}: ${t};`).join("\n")}\n}`;
}
function c(e, t) {
	let n = document.getElementById(e);
	n || (n = document.createElement("style"), n.id = e, document.head.appendChild(n)), n.textContent !== t && (n.textContent = t);
}
function l(e) {
	c("stgal-theme", s(e)), c("stgal-user-css", e.customCss);
}
// src/assets/mood-groups.ts
var u = [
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
], d = new Map(u.map((e) => [e.label, e])), f = u.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function p(e) {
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
function m(e, t) {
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
function h(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : f;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function g(e) {
	if (!e) return [];
	let t = d.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/studio/dna.ts
var _ = {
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
}, v = f.map((e) => e.label).filter((e) => e in _), y = [
	"平和",
	"喜悦",
	"害羞",
	"愤怒",
	"悲伤",
	"惊讶",
	"思考",
	"默认"
], b = "solo, standing, cowboy shot, looking at viewer, simple background, white background", x = (e) => e.split(/[,，\n]/).map((e) => e.trim()).filter(Boolean);
function S(e, t) {
	let n = [
		...x(e.appearance),
		...x(_[t] ?? t),
		...x(b)
	];
	return [...new Set(n)].join(", ");
}
function C(e, t) {
	return t <= 0 ? e : (e + t * 7919) % 0xffffffff;
}
function w(e = "") {
	return {
		name: e,
		appearance: "1girl, ",
		negativePrompt: "lowres, bad anatomy, bad hands, text, watermark, multiple views, cropped",
		seed: Math.floor(Math.random() * 0xffffffff),
		width: 832,
		height: 1216
	};
}
function T(e) {
	let t = e && typeof e == "object" ? e : null, n = typeof t?.name == "string" ? t.name.trim() : "";
	if (!t || !n) return null;
	let r = w(n), i = (e, t, n, r) => {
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
// src/modules/stats/model.ts
var E = "ST-GaL-stats", D = "money", O = {
	轻: 5,
	小: 5,
	少: 5,
	中: 15,
	重: 30,
	大: 30
}, k = {
	少量: 20,
	少: 20,
	普通: 100,
	一般: 100,
	昂贵: 500,
	贵: 500,
	巨额: 3e3
}, ee = /^(收入|获得|赚|入账|得到|\+|＋)/, te = /^(花费|支出|消费|付|买|扣|-|－)/, A = 30, j = 999;
function M() {
	return {
		bars: [{
			id: "stamina",
			name: "体力",
			max: 100,
			initial: 100
		}, {
			id: "stress",
			name: "压力",
			max: 100,
			initial: 0
		}],
		currency: "元",
		initialMoney: 0
	};
}
var N = (e, t, n, r) => {
	let i = Math.round(Number(e));
	return Number.isFinite(i) ? Math.max(n, Math.min(r, i)) : t;
};
function P(e) {
	let t = M(), n = e && typeof e == "object" ? e : {}, r = [];
	if (Array.isArray(n.bars)) for (let e of n.bars) {
		let t = String(e?.name ?? "").trim().slice(0, 12);
		if (!t || r.some((e) => e.name === t) || r.length >= 6) continue;
		let n = N(e?.max, 100, 1, 9999);
		r.push({
			id: String(e?.id || t).slice(0, 24),
			name: t,
			max: n,
			initial: N(e?.initial, 0, 0, n)
		});
	}
	return {
		bars: Array.isArray(n.bars) ? r : t.bars,
		currency: String(n.currency ?? t.currency).trim().slice(0, 8) || t.currency,
		initialMoney: N(n.initialMoney, 0, 0, 99999999)
	};
}
function F(e) {
	return P({ bars: String(e ?? "").split(/[,，;；\n]/).map((e) => {
		let [t = "", n = "100", r = "0"] = e.split(/[:：]/).map((e) => e.trim());
		return {
			name: t,
			max: n,
			initial: r
		};
	}) }).bars;
}
var I = (e) => e.map((e) => `${e.name}:${e.max}:${e.initial}`).join(", "), L = /[[［【]\s*igs\s*-?\s*(stat|money|use)\s*[:：]([^\]］】\n]*)[\]］】]?/gi, R = /^(.+?)\s*([+＋\-－])\s*(.+)$/;
function z(e) {
	let t = Number.parseInt(e, 10);
	if (Number.isFinite(t)) return Math.abs(t);
	let n = Object.keys(O).find((t) => e.startsWith(t));
	return n ? O[n] : null;
}
function B(e) {
	let t = e.replace(/[,，\s]/g, "");
	if (/^\d+$/.test(t)) return Number(t) > 0 ? Math.min(Number(t), 99999999) : null;
	let n = Object.keys(k).find((t) => e.startsWith(t));
	return n ? k[n] : null;
}
function V(e, t) {
	let n = [];
	for (let r of String(e ?? "").matchAll(L)) {
		let e = r[1].toLowerCase(), i = (r[2] ?? "").split(/[|｜]/).map((e) => e.trim());
		if (e === "stat") for (let e of i) {
			let r = R.exec(e), i = r && t.find((e) => e.name === r[1].trim() || e.id === r[1].trim()), a = r ? z(r[3].trim()) : null;
			i && a !== null && n.push({
				kind: "stat",
				bar: i.id,
				delta: /[\-－]/.test(r[2]) ? -a : a
			});
		}
		else if (e === "money") {
			let [e = "", t = "", ...r] = i, a = B(t), o = ee.test(e) ? 1 : te.test(e) ? -1 : 0;
			o && a !== null && n.push({
				kind: "money",
				delta: o * a,
				reason: r.join("｜").slice(0, 40)
			});
		} else {
			let [e = "", t = "1"] = i, r = Number.parseInt(t, 10);
			e && n.push({
				kind: "use",
				item: e.slice(0, A),
				count: Number.isFinite(r) && r > 0 ? Math.min(r, j) : 1
			});
		}
	}
	return n;
}
function H() {
	return { manual: {} };
}
function U(e) {
	let t = H(), n = e?.manual;
	if (!n || typeof n != "object") return t;
	for (let [e, r] of Object.entries(n)) {
		if (!/^\d+$/.test(e) || !Array.isArray(r)) continue;
		let n = [];
		for (let e of r) {
			let t = N(e?.swipe, 0, 0, 9999), r = e?.op;
			(r?.kind === "use" || r?.kind === "discard") && typeof r.item == "string" && r.item ? n.push({
				swipe: t,
				op: {
					kind: r.kind,
					item: r.item.slice(0, A),
					count: N(r.count, 1, 1, j)
				}
			}) : r?.kind === "set" && typeof r.target == "string" && r.target && n.push({
				swipe: t,
				op: {
					kind: "set",
					target: r.target,
					value: N(r.value, 0, 0, 99999999)
				}
			});
		}
		n.length && (t.manual[e] = n);
	}
	return t;
}
function W(e, t) {
	let n = !1;
	for (let r of Object.keys(e.manual)) Number(r) >= t && (delete e.manual[r], n = !0);
	return n;
}
function ne(e, t, n, r) {
	let i = String(Math.max(0, t));
	e.manual[i] = [...e.manual[i] ?? [], {
		swipe: Math.max(0, n),
		op: r
	}];
}
function G(e, t, n) {
	let r = new Map(n.bars.map((e) => [e.id, e.initial])), i = new Map(n.bars.map((e) => [e.id, e])), a = n.initialMoney, o = /* @__PURE__ */ new Map(), s = [], c = 0, l = (e, t) => {
		let n = o.get(e);
		return !n || n.held < t ? !1 : (n.held -= t, !0);
	}, u = (e, t) => {
		e === "money" ? a = Math.max(0, t) : i.has(e) && r.set(e, Math.max(0, Math.min(i.get(e).max, t)));
	}, d = /* @__PURE__ */ new Set([...e.map((e) => e.index), ...Object.keys(t.manual).map(Number)]), f = new Map(e.map((e) => [e.index, e]));
	for (let e of [...d].sort((e, t) => e - t)) {
		let i = f.get(e);
		if (i && !i.missing) {
			for (let e of i.gains) {
				let t = o.get(e.name) ?? {
					name: e.name,
					held: 0,
					gained: 0,
					note: ""
				};
				t.held += e.count, t.gained += e.count, e.note && (t.note = e.note), o.set(e.name, t);
			}
			let t = /* @__PURE__ */ new Map();
			for (let o of V(i.text, n.bars)) if (o.kind === "stat") {
				let e = t.get(o.bar) ?? 0, n = Math.max(-30 - e, Math.min(30 - e, o.delta));
				t.set(o.bar, e + n), u(o.bar, (r.get(o.bar) ?? 0) + n);
			} else o.kind === "money" ? o.delta >= 0 ? a += o.delta : a + o.delta < 0 ? s.push({
				floor: e,
				amount: -o.delta,
				reason: o.reason
			}) : a += o.delta : l(o.item, o.count) || c++;
		}
		for (let n of t.manual[String(e)] ?? []) (!i || i.missing || n.swipe === i.swipeId) && (n.op.kind === "set" ? u(n.op.target, n.op.value) : l(n.op.item, n.op.count) || c++);
	}
	return {
		bars: n.bars.map((e) => ({
			...e,
			value: r.get(e.id) ?? e.initial
		})),
		money: a,
		inventory: [...o.values()].filter((e) => e.held > 0),
		shortfalls: s,
		skipped: c
	};
}
function K(e, t) {
	let n = new Map(e.map((e) => [e.index, e])), r = 0;
	for (let [e, i] of Object.entries(t.manual)) {
		let t = n.get(Number(e));
		r += i.filter((e) => !t || t.missing || e.swipe === t.swipeId).length;
	}
	return r;
}
function q(e, t, n, r) {
	let i = t.bars.map((e) => e.name), a = [
		`【数值】主角的${i.length ? i.join("、") + "或" : ""}金钱变化时在正文中写标签，只写意图或档位，具体数值由系统结算：`,
		i.length ? `- [igs-stat:${i[0]}-中|${i[i.length - 1]}+5]：档位 轻/中/重，或写整数；每楼每项最多 ±30。` : "",
		`- [igs-money:花费|普通|原因] 或 [igs-money:收入|100|原因]：档位 少量/普通/昂贵/巨额，或写正整数（单位 ${t.currency}）。余额不够时这笔花费不会成立。`,
		r ? "- [igs-use:物品名|数量]：使用背包里的物品。" : "",
		"当前：" + [...e.bars.map((e) => `${e.name} ${e.value}/${e.max}`), `金钱 ${e.money}${t.currency}`].join("；")
	];
	r && a.push(e.inventory.length ? "背包：" + e.inventory.slice(0, 30).map((e) => e.held > 1 ? `${e.name}×${e.held}` : e.name).join("、") : "背包：空");
	let o = e.shortfalls.filter((e) => e.floor === n);
	return o.length && a.push(`注意：上一段里「${o.map((e) => e.reason || `${e.amount}${t.currency}`).join("、")}」的花费超过余额，没有成立，请在剧情中体现钱不够。`), a.filter(Boolean).join("\n");
}
// src/host/settings.ts
var J = "stgal";
function Y() {
	return {
		version: 1,
		entry: { wand: !0 },
		layout: "adv",
		modules: {},
		prompt: {
			enabled: !0,
			depth: 1
		},
		theme: n(),
		draw: {
			channel: "auto",
			width: 832,
			height: 1216,
			nai: e()
		},
		cg: {
			auto: !1,
			width: 1216,
			height: 832,
			negativePrompt: Q
		},
		studio: {
			dna: [],
			moods: [...y],
			cutout: !0,
			tolerance: 40,
			strength: .5
		},
		bgm: {
			volume: .6,
			muted: !1,
			foregroundOnly: !0
		},
		stats: M()
	};
}
function X(e) {
	let t = e.ctx().extensionSettings, n = Z(t.stgal ?? {});
	return t[J] = n, n;
}
function Z(e) {
	let t = Y();
	return !e || typeof e != "object" ? t : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: ce(e.prompt),
		theme: i(e.theme),
		draw: se(e.draw),
		cg: ae(e.cg),
		studio: ie(e.studio),
		bgm: re(e.bgm),
		stats: P(e.stats)
	};
}
function re(e) {
	let t = e && typeof e == "object" ? e : {}, n = Math.round(Number(t.volume) * 100) / 100;
	return {
		volume: Number.isFinite(n) && n >= 0 && n <= 1 ? n : .6,
		muted: t.muted === !0,
		foregroundOnly: t.foregroundOnly !== !1
	};
}
function ie(e) {
	let t = e && typeof e == "object" ? e : {}, n = [];
	for (let e of Array.isArray(t.dna) ? t.dna : []) {
		let t = T(e);
		t && !n.some((e) => e.name === t.name) && n.push(t);
	}
	let r = Array.isArray(t.moods) ? t.moods.filter((e) => typeof e == "string" && v.includes(e)) : [...y], i = Math.round(Number(t.tolerance)), a = Math.round(Number(t.strength) * 100) / 100;
	return {
		dna: n,
		moods: r.length ? [...new Set(r)] : [...y],
		cutout: t.cutout !== !1,
		tolerance: Number.isFinite(i) && i >= 0 && i <= 160 ? i : 40,
		strength: Number.isFinite(a) && a >= .1 && a <= .9 ? a : .5
	};
}
var Q = "lowres, bad anatomy, bad hands, text, watermark, signature";
function ae(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		auto: t.auto === !0,
		width: $(t.width, 1216),
		height: $(t.height, 832),
		negativePrompt: typeof t.negativePrompt == "string" ? t.negativePrompt.slice(0, 2e3) : Q
	};
}
var oe = [
	"auto",
	"xiaobaix",
	"nai"
];
function $(e, t) {
	let n = Math.round(Number(e) / 64) * 64;
	return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : t;
}
function se(t) {
	let n = t && typeof t == "object" ? t : {}, r = n.nai && typeof n.nai == "object" ? n.nai : {}, i = e(), a = (e, t) => typeof e == "string" && e.trim() ? e.trim() : t, o = (e, t, n, r) => {
		let i = Number(e);
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	};
	return {
		channel: oe.includes(n.channel) ? n.channel : "auto",
		width: $(n.width, 832),
		height: $(n.height, 1216),
		nai: {
			endpoint: a(r.endpoint, i.endpoint).replace(/\/+$/, ""),
			key: typeof r.key == "string" ? r.key.trim() : "",
			model: a(r.model, i.model),
			steps: Math.round(o(r.steps, i.steps, 1, 50)),
			scale: o(r.scale, i.scale, 0, 10),
			sampler: a(r.sampler, i.sampler),
			noiseSchedule: a(r.noiseSchedule, i.noiseSchedule)
		}
	};
}
function ce(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.depth);
	return {
		enabled: t.enabled !== !1,
		depth: Number.isInteger(n) && n >= 0 && n <= 100 ? n : 1
	};
}
function le(e) {
	e.ctx().saveSettingsDebounced();
}
export { h as C, i as E, p as S, l as T, w as _, E as a, m as b, I as c, G as d, U as f, S as g, v as h, D as i, H as l, W as m, Z as n, K as o, F as p, le as r, ne as s, X as t, q as u, T as v, t as w, g as x, C as y };
