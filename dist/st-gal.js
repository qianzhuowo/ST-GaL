import { a as e, c as t, d as n, i as r, o as i, r as a, s as o, t as s } from "./modules/events.js";
// src/host/context.ts
function c() {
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
var l = {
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
function u() {
	return {
		preset: "night",
		accent: "",
		fontScale: 1,
		dialogOpacity: .88,
		spriteHeight: 78,
		customCss: ""
	};
}
var d = (e, t, n, r) => {
	let i = Number(e);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
};
function f(e) {
	let t = u();
	if (!e || typeof e != "object") return t;
	let n = e;
	return {
		preset: typeof n.preset == "string" && n.preset in l ? n.preset : t.preset,
		accent: typeof n.accent == "string" && /^#[0-9a-f]{6}$/i.test(n.accent) ? n.accent.toLowerCase() : "",
		fontScale: d(n.fontScale, .8, 1.6, t.fontScale),
		dialogOpacity: d(n.dialogOpacity, .3, 1, t.dialogOpacity),
		spriteHeight: Math.round(d(n.spriteHeight, 50, 95, t.spriteHeight)),
		customCss: typeof n.customCss == "string" ? n.customCss.slice(0, 5e4) : ""
	};
}
function p(e) {
	let t = parseInt(e.slice(1), 16);
	return [
		t >> 16 & 255,
		t >> 8 & 255,
		t & 255
	];
}
function m(e) {
	let t = l[e.preset], n = e.accent || t.accent, [r, i, a] = p(n), o = t.light ? "0, 0, 0" : "255, 255, 255", [s, c, u] = t.dialog;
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
		"--stgal-dialog-bg": `rgba(${s}, ${c}, ${u}, ${e.dialogOpacity})`,
		"--stgal-dialog-border": `rgba(${o}, 0.1)`,
		"--stgal-accent": n,
		"--stgal-accent-fg": t.accentFg,
		"--stgal-name-bg": `rgba(${r}, ${i}, ${a}, 0.65)`,
		"--stgal-current": `rgba(${r}, ${i}, ${a}, 0.18)`,
		"--stgal-font-scale": String(e.fontScale),
		"--stgal-sprite-height": `${e.spriteHeight}%`
	};
}
function h(e) {
	return `#stgal-root {\n${Object.entries(m(e)).map(([e, t]) => `    ${e}: ${t};`).join("\n")}\n}`;
}
function g(e, t) {
	let n = document.getElementById(e);
	n || (n = document.createElement("style"), n.id = e, document.head.appendChild(n)), n.textContent !== t && (n.textContent = t);
}
function _(e) {
	g("stgal-theme", h(e)), g("stgal-user-css", e.customCss);
}
// src/assets/zip.ts
function v(e) {
	return e.length >= 4 && e[0] === 80 && e[1] === 75 && e[2] === 3 && e[3] === 4;
}
function y(e) {
	let t = e, n = new DataView(t.buffer, t.byteOffset, t.byteLength), r = -1, i = Math.max(0, t.length - 22 - 65535);
	for (let e = t.length - 22; e >= i; e--) if (n.getUint32(e, !0) === 0x6054b50) {
		r = e;
		break;
	}
	if (r < 0) throw Error("不是有效的 ZIP 文件");
	let a = n.getUint16(r + 8, !0), o = n.getUint32(r + 16, !0), s = new TextDecoder(), c = [];
	for (let e = 0; e < a; e++) {
		if (o + 46 > t.length || n.getUint32(o, !0) !== 33639248) throw Error("ZIP 目录损坏");
		let e = n.getUint16(o + 10, !0), r = n.getUint32(o + 20, !0), i = n.getUint16(o + 28, !0), a = n.getUint16(o + 30, !0), l = n.getUint16(o + 32, !0), u = n.getUint32(o + 42, !0), d = s.decode(t.subarray(o + 46, o + 46 + i));
		if (e !== 0) throw Error(`图包须为不压缩(STORE)的 ZIP：${d}`);
		let f = n.getUint16(u + 26, !0), p = n.getUint16(u + 28, !0), m = u + 30 + f + p;
		c.push({
			name: d,
			bytes: t.slice(m, m + r)
		}), o += 46 + i + a + l;
	}
	return c;
}
// src/draw/types.ts
var b = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e, this.name = "DrawError";
	}
};
function ee() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
// src/draw/nai.ts
function x() {
	return {
		endpoint: "https://image.novelai.net",
		key: "",
		model: "nai-diffusion-4-5-full",
		steps: 23,
		scale: 5,
		sampler: "k_euler_ancestral",
		noiseSchedule: "karras"
	};
}
var te = (e, t) => fetch(e, {
	method: "POST",
	headers: t.headers,
	body: t.body,
	signal: t.signal
}), ne = (e) => /nai-diffusion-4/.test(e);
function re(e, t, n) {
	let r = t.negativePrompt ?? "", i = {
		params_version: 3,
		width: t.width,
		height: t.height,
		scale: e.scale,
		sampler: e.sampler,
		steps: e.steps,
		n_samples: 1,
		seed: t.seed,
		ucPreset: 0,
		qualityToggle: !0,
		noise_schedule: e.noiseSchedule,
		negative_prompt: r
	};
	if (ne(e.model)) {
		let e = t.characterPrompts ?? [], n = e.some((e) => e.center);
		i.v4_prompt = {
			caption: {
				base_caption: t.prompt,
				char_captions: e.map((e) => ({
					char_caption: e.prompt,
					centers: [e.center ?? {
						x: .5,
						y: .5
					}]
				}))
			},
			use_coords: n,
			use_order: !0
		}, i.v4_negative_prompt = {
			caption: {
				base_caption: r,
				char_captions: e.map((e) => ({
					char_caption: e.uc ?? "",
					centers: [e.center ?? {
						x: .5,
						y: .5
					}]
				}))
			},
			legacy_uc: !1
		};
	}
	return n && t.baseImage ? (i.image = n, i.strength = S(t.baseImage.strength, .01, 1), i.noise = S(t.baseImage.noise, 0, 1), i.extra_noise_seed = t.seed, {
		input: t.prompt,
		model: e.model,
		action: "img2img",
		parameters: i
	}) : {
		input: t.prompt,
		model: e.model,
		action: "generate",
		parameters: i
	};
}
var S = (e, t, n) => Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : t;
async function ie(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "";
	for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
	return btoa(n);
}
function ae(e) {
	if (v(e)) {
		let t = y(e).find((e) => /\.(png|jpe?g|webp)$/i.test(e.name));
		if (!t) throw new b("invalid_result", "出图响应的压缩包里没有图片");
		return {
			mime: /\.png$/i.test(t.name) ? "image/png" : /\.webp$/i.test(t.name) ? "image/webp" : "image/jpeg",
			bytes: t.bytes
		};
	}
	if (e[0] === 137 && e[1] === 80) return {
		mime: "image/png",
		bytes: e
	};
	if (e[0] === 255 && e[1] === 216) return {
		mime: "image/jpeg",
		bytes: e
	};
	throw new b("invalid_result", "出图响应不是图片");
}
async function oe(e) {
	let t = "";
	try {
		let n = await e.text();
		try {
			t = String(JSON.parse(n)?.message ?? n);
		} catch {
			t = n;
		}
	} catch {}
	t = t.replace(/\s+/g, " ").slice(0, 200);
	let n = e.status === 401 || e.status === 403 ? "auth" : e.status === 402 || e.status === 429 ? "quota" : "provider", r = e.status === 410 ? "（端点临时没能返回结果，重画一次即可）" : "";
	return new b(n, `NAI 出图失败（HTTP ${e.status}）${t ? `：${t}` : ""}${r}`);
}
function se(e, t = te, n = () => null, r = () => "酒馆里可改用「小白X」通道。") {
	return {
		id: "nai",
		label: "NovelAI 兼容端点",
		img2img: !0,
		async status() {
			let t = e();
			if (!t.endpoint) return {
				ok: !1,
				reason: "未填写端点地址"
			};
			if (!t.key) return {
				ok: !1,
				reason: "未填写密钥"
			};
			let r = n(t);
			return r ? {
				ok: !1,
				reason: r
			} : { ok: !0 };
		},
		async generate(n) {
			let i = e(), a = `${i.endpoint.replace(/\/+$/, "")}/ai/generate-image`, o, s = n.baseImage ? await ie(n.baseImage.blob) : void 0;
			try {
				o = await t(a, {
					headers: {
						Authorization: `Bearer ${i.key}`,
						"Content-Type": "application/json"
					},
					body: JSON.stringify(re(i, n, s)),
					signal: n.signal
				});
			} catch (e) {
				throw e?.name === "AbortError" ? new b("aborted", "已取消") : e instanceof b ? e : new b("network", `无法连接 ${new URL(a).host}：浏览器直连需要该端点开放跨域（CORS）。${r()}`);
			}
			if (!o.ok) throw await oe(o);
			let c = ae(new Uint8Array(await o.arrayBuffer()));
			return new Blob([c.bytes], { type: c.mime });
		}
	};
}
// src/assets/mood-groups.ts
var C = [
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
], ce = new Map(C.map((e) => [e.label, e])), le = C.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function ue(e) {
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
function de(e, t) {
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
function fe(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : le;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function pe(e) {
	if (!e) return [];
	let t = ce.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/studio/dna.ts
var me = {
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
}, he = le.map((e) => e.label).filter((e) => e in me), ge = [
	"平和",
	"喜悦",
	"害羞",
	"愤怒",
	"悲伤",
	"惊讶",
	"思考",
	"默认"
], _e = "solo, standing, cowboy shot, looking at viewer, simple background, white background", ve = (e) => e.split(/[,，\n]/).map((e) => e.trim()).filter(Boolean);
function ye(e, t) {
	let n = [
		...ve(e.appearance),
		...ve(me[t] ?? t),
		...ve(_e)
	];
	return [...new Set(n)].join(", ");
}
function be(e, t) {
	return t <= 0 ? e : (e + t * 7919) % 0xffffffff;
}
function xe(e = "") {
	return {
		name: e,
		appearance: "1girl, ",
		negativePrompt: "lowres, bad anatomy, bad hands, text, watermark, multiple views, cropped",
		seed: Math.floor(Math.random() * 0xffffffff),
		width: 832,
		height: 1216
	};
}
function Se(e) {
	let t = e && typeof e == "object" ? e : null, n = typeof t?.name == "string" ? t.name.trim() : "";
	if (!t || !n) return null;
	let r = xe(n), i = (e, t, n, r) => {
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
var Ce = "stgal";
function we() {
	return {
		version: 1,
		entry: { wand: !0 },
		layout: "adv",
		modules: {},
		prompt: {
			enabled: !0,
			depth: 1
		},
		theme: u(),
		draw: {
			channel: "auto",
			width: 832,
			height: 1216,
			nai: x()
		},
		cg: {
			auto: !1,
			width: 1216,
			height: 832,
			negativePrompt: Oe
		},
		studio: {
			dna: [],
			moods: [...ge],
			cutout: !0,
			tolerance: 40,
			strength: .5
		}
	};
}
function Te(e) {
	let t = e.ctx().extensionSettings, n = Ee(t.stgal ?? {});
	return t[Ce] = n, n;
}
function Ee(e) {
	let t = we();
	return !e || typeof e != "object" ? t : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: Ne(e.prompt),
		theme: f(e.theme),
		draw: Me(e.draw),
		cg: ke(e.cg),
		studio: De(e.studio)
	};
}
function De(e) {
	let t = e && typeof e == "object" ? e : {}, n = [];
	for (let e of Array.isArray(t.dna) ? t.dna : []) {
		let t = Se(e);
		t && !n.some((e) => e.name === t.name) && n.push(t);
	}
	let r = Array.isArray(t.moods) ? t.moods.filter((e) => typeof e == "string" && he.includes(e)) : [...ge], i = Math.round(Number(t.tolerance)), a = Math.round(Number(t.strength) * 100) / 100;
	return {
		dna: n,
		moods: r.length ? [...new Set(r)] : [...ge],
		cutout: t.cutout !== !1,
		tolerance: Number.isFinite(i) && i >= 0 && i <= 160 ? i : 40,
		strength: Number.isFinite(a) && a >= .1 && a <= .9 ? a : .5
	};
}
var Oe = "lowres, bad anatomy, bad hands, text, watermark, signature";
function ke(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		auto: t.auto === !0,
		width: je(t.width, 1216),
		height: je(t.height, 832),
		negativePrompt: typeof t.negativePrompt == "string" ? t.negativePrompt.slice(0, 2e3) : Oe
	};
}
var Ae = [
	"auto",
	"xiaobaix",
	"nai"
];
function je(e, t) {
	let n = Math.round(Number(e) / 64) * 64;
	return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : t;
}
function Me(e) {
	let t = e && typeof e == "object" ? e : {}, n = t.nai && typeof t.nai == "object" ? t.nai : {}, r = x(), i = (e, t) => typeof e == "string" && e.trim() ? e.trim() : t, a = (e, t, n, r) => {
		let i = Number(e);
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	};
	return {
		channel: Ae.includes(t.channel) ? t.channel : "auto",
		width: je(t.width, 832),
		height: je(t.height, 1216),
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
function Ne(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.depth);
	return {
		enabled: t.enabled !== !1,
		depth: Number.isInteger(n) && n >= 0 && n <= 100 ? n : 1
	};
}
function w(e) {
	e.ctx().saveSettingsDebounced();
}
// src/modules/registry.ts
var Pe = /* @__PURE__ */ new Map();
function Fe(e, t) {
	Pe.has(e) || Pe.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function Ie(e) {
	for (let t of Pe.values()) {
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
function Le() {
	Fe("hello", () => import("./modules/hello.js")), Fe("state", () => import("./modules/state.js"));
}
// src/ui/wand-entry.ts
var Re = "stgal-wand-entry";
function ze(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Re)) return;
	let i = document.createElement("div");
	i.id = Re, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Be(t);
}
function Be(e) {
	let t = document.getElementById(Re);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Ve = "igs-character-card", T = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function He(e) {
	let t = T(e), n = {};
	for (let [e, r] of Object.entries(T(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(T(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(T(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(T(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(T(n))) {
			let n = {};
			for (let [e, t] of Object.entries(T(T(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(T(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function Ue(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var We = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function Ge(e, t) {
	let n = [];
	for (let r of Object.values(T(e))) {
		let e = T(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = T(e.files), o = null;
		for (let n of We) {
			let r = T(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Ue(e[n]);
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
function Ke(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Ve} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: He(n.library),
		images: Ge(n.images, i),
		moodGroups: ue(n.moodGroups),
		timeGroups: ue(n.timeGroups),
		weatherGroups: ue(n.weatherGroups),
		spriteLayouts: T(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function qe(e) {
	return Ke(y(e));
}
function Je(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/store.ts
var Ye = "stgal-assets", Xe = 2, Ze = null;
function Qe() {
	return Ze || (Ze = new Promise((e, t) => {
		let n = indexedDB.open(Ye, Xe);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images"), e.objectStoreNames.contains("generated") || e.createObjectStore("generated", { keyPath: "id" }).createIndex("chatId", "chatId");
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
			Ze = null, t(n.error);
		};
	}), Ze);
}
function $e(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function et(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var tt = (e, t) => `${e}\u0000${t}`;
async function nt(e) {
	let t = await Qe(), n = await rt(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
	for (let t of n?.imageIds ?? []) i.delete(tt(e.characterName, t));
	let a = 0;
	for (let t of e.images) a += t.bytes.byteLength, i.put(new Blob([t.bytes], { type: t.mime }), tt(e.characterName, t.id));
	let o = {
		characterName: e.characterName,
		library: e.library,
		moodGroups: e.moodGroups,
		timeGroups: e.timeGroups,
		weatherGroups: e.weatherGroups,
		worldview: e.worldview,
		imageIds: e.images.map((e) => e.id),
		bytes: a,
		importedAt: Date.now()
	};
	return r.objectStore("packs").put(o), await $e(r), o;
}
async function rt(e) {
	return await et((await Qe()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function it() {
	return await et((await Qe()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function at(e) {
	let t = await rt(e);
	if (!t) return;
	let n = (await Qe()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(tt(e, n));
	n.objectStore("packs").delete(e), await $e(n);
}
async function ot(e, t) {
	return await et((await Qe()).transaction("images", "readonly").objectStore("images").get(tt(e, t))) ?? null;
}
var st = "studio-";
async function ct(e, t, n) {
	let r = (await Qe()).transaction(["packs", "images"], "readwrite"), i = r.objectStore("packs"), a = r.objectStore("images"), o = await et(i.get(e)) ?? null ?? {
		characterName: e,
		library: {
			characters: {},
			characterAliases: {},
			characterOutfits: {},
			scenes: {}
		},
		moodGroups: [],
		timeGroups: [],
		weatherGroups: [],
		worldview: "",
		imageIds: [],
		bytes: 0,
		importedAt: Date.now()
	}, s = { ...o.library.characters[t] ?? {} }, c = new Set(o.imageIds), l = Date.now().toString(36);
	for (let [t, r] of n.entries()) {
		let n = s[r.mood], i = n?.startsWith("igs-gen:") ? n.slice(8) : null;
		i?.startsWith("studio-") && (a.delete(tt(e, i)), c.delete(i));
		let u = `${st}${l}-${t}`;
		a.put(r.blob, tt(e, u)), c.add(u), s[r.mood] = `igs-gen:${u}`, o.bytes += r.blob.size;
	}
	return o.library = {
		...o.library,
		characters: {
			...o.library.characters,
			[t]: s
		}
	}, o.imageIds = [...c], o.importedAt = Date.now(), i.put(o), await $e(r), o;
}
async function lt(e) {
	let t = (await Qe()).transaction("generated", "readwrite");
	t.objectStore("generated").put(e), await $e(t);
}
async function ut(e) {
	return await et((await Qe()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function dt(e) {
	let t = (await Qe()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await $e(t);
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function ft(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var E = {}, pt = [], mt = () => {}, ht = () => !1, gt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), _t = (e) => e.startsWith("onUpdate:"), D = Object.assign, vt = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, yt = Object.prototype.hasOwnProperty, O = (e, t) => yt.call(e, t), k = Array.isArray, bt = (e) => Et(e) === "[object Map]", xt = (e) => Et(e) === "[object Set]", St = (e) => Et(e) === "[object Date]", A = (e) => typeof e == "function", j = (e) => typeof e == "string", Ct = (e) => typeof e == "symbol", M = (e) => typeof e == "object" && !!e, wt = (e) => (M(e) || A(e)) && A(e.then) && A(e.catch), Tt = Object.prototype.toString, Et = (e) => Tt.call(e), Dt = (e) => Et(e).slice(8, -1), Ot = (e) => Et(e) === "[object Object]", kt = (e) => j(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, At = /* @__PURE__ */ ft(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), jt = 1e4, Mt = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > jt && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, Nt = /-\w/g, N = /* @__PURE__ */ Mt((e) => e.replace(Nt, (e) => e.slice(1).toUpperCase())), Pt = /\B([A-Z])/g, Ft = /* @__PURE__ */ Mt((e) => e.replace(Pt, "-$1").toLowerCase()), It = /* @__PURE__ */ Mt((e) => e.charAt(0).toUpperCase() + e.slice(1)), Lt = /* @__PURE__ */ Mt((e) => e ? `on${It(e)}` : ""), Rt = (e, t) => !Object.is(e, t), zt = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, Bt = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Vt = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, Ht, Ut = () => Ht ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function Wt(e) {
	if (k(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = j(r) ? Jt(r) : Wt(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (j(e) || M(e)) return e;
}
var Gt = /;(?![^(]*\))/g, Kt = /:([^]+)/, qt = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Jt(e) {
	let t = {};
	return e.replace(qt, (e) => e.startsWith("/*") ? "" : e).split(Gt).forEach((e) => {
		if (e) {
			let n = e.split(Kt);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Yt(e) {
	let t = "";
	if (j(e)) t = e;
	else if (k(e)) for (let n = 0; n < e.length; n++) {
		let r = Yt(e[n]);
		r && (t += r + " ");
	}
	else if (M(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Xt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Zt = /* @__PURE__ */ ft(Xt);
Xt + "";
function Qt(e) {
	return !!e || e === "";
}
function $t(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = rn(e[i], t[i], n);
	return r;
}
function en(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && rn(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function tn(e, t, n) {
	let r = bt(e), i = bt(t);
	if (r || i || (r = xt(e), i = xt(t), r || i)) return r && i ? en(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = O(e, r), a = O(t, r);
		if (i && !a || !i && a || !rn(e[r], t[r], n)) return !1;
	}
	return on(e) === on(t);
}
function nn(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function rn(e, t, n) {
	if (e === t) return !0;
	let r = St(e), i = St(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = Ct(e), i = Ct(t), r || i ? e === t : (r = k(e), i = k(t), r || i ? r && i ? nn(e, t, n, $t) : !1 : (r = M(e), i = M(t), r || i ? !r || !i ? !1 : nn(e, t, n, tn) : String(e) === String(t))));
}
function an(e, t) {
	return e.findIndex((e) => rn(e, t));
}
function on(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Et(e) : String(e);
}
var sn = (e) => !!(e && e.__v_isRef === !0), P = (e) => j(e) ? e : e == null ? "" : k(e) || M(e) && (e.toString === Tt || !A(e.toString)) ? sn(e) ? P(e.value) : JSON.stringify(e, cn, 2) : String(e), cn = (e, t) => sn(t) ? cn(e, t.value) : bt(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ln(t, r) + " =>"] = n, e), {}) } : xt(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ln(e)) } : Ct(t) ? ln(t) : M(t) && !k(t) && !Ot(t) ? String(t) : t, ln = (e, t = "") => Ct(e) ? `Symbol(${e.description ?? t})` : e, F, un = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && F && (F.active ? (this.parent = F, this.index = (F.scopes || (F.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = F;
			try {
				return F = this, e();
			} finally {
				F = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = F, F = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (F === this) F = this.prevScope;
			else {
				let e = F;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function dn() {
	return F;
}
var I, fn = /* @__PURE__ */ new WeakSet(), pn = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, F && (F.active ? F.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, fn.has(this) && (fn.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || _n(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, An(this), bn(this);
		let e = I, t = En;
		I = this, En = !0;
		try {
			return this.fn();
		} finally {
			xn(this), I = e, En = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) wn(e);
			this.deps = this.depsTail = void 0, An(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? fn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Sn(this) && this.run();
	}
	get dirty() {
		return Sn(this);
	}
}, mn = 0, hn, gn;
function _n(e, t = !1) {
	e.flags |= 8, t ? (e.next = gn, gn = e) : (e.next = hn, hn = e);
}
function vn() {
	mn++;
}
function yn() {
	if (--mn > 0) return;
	if (gn) {
		let e = gn;
		for (gn = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; hn;) {
		let t = hn;
		for (hn = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function bn(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function xn(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), wn(r), Tn(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Sn(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Cn(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Cn(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === jn) || (e.globalVersion = jn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Sn(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = I, r = En;
	I = e, En = !0;
	try {
		bn(e);
		let n = e.fn(e._value);
		(t.version === 0 || Rt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		I = n, En = r, xn(e), e.flags &= -3;
	}
}
function wn(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) wn(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Tn(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var En = !0, Dn = [];
function On() {
	Dn.push(En), En = !1;
}
function kn() {
	let e = Dn.pop();
	En = e === void 0 || e;
}
function An(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = I;
		I = void 0;
		try {
			t();
		} finally {
			I = e;
		}
	}
}
var jn = 0, Mn = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Nn = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!I || !En || I === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== I) t = this.activeLink = new Mn(I, this), I.deps ? (t.prevDep = I.depsTail, I.depsTail.nextDep = t, I.depsTail = t) : I.deps = I.depsTail = t, Pn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = I.depsTail, t.nextDep = void 0, I.depsTail.nextDep = t, I.depsTail = t, I.deps === t && (I.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, jn++, this.notify(e);
	}
	notify(e) {
		vn();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			yn();
		}
	}
};
function Pn(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Pn(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Fn = /* @__PURE__ */ new WeakMap(), In = /* @__PURE__ */ Symbol(""), Ln = /* @__PURE__ */ Symbol(""), Rn = /* @__PURE__ */ Symbol("");
function L(e, t, n) {
	if (En && I) {
		let t = Fn.get(e);
		t || Fn.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Nn()), r.map = t, r.key = n), r.track();
	}
}
function zn(e, t, n, r, i, a) {
	let o = Fn.get(e);
	if (!o) {
		jn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (vn(), t === "clear") o.forEach(s);
	else {
		let i = k(e), a = i && kt(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Rn || !Ct(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Rn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(In)), bt(e) && s(o.get(Ln)));
				break;
			case "delete":
				i || (s(o.get(In)), bt(e) && s(o.get(Ln)));
				break;
			case "set": bt(e) && s(o.get(In));
		}
	}
	yn();
}
function Bn(e) {
	let t = /* @__PURE__ */ R(e);
	return t === e || (L(t, "iterate", Rn), /* @__PURE__ */ Er(e)) ? t : /* @__PURE__ */ Tr(e) ? /* @__PURE__ */ wr(e) ? t.map((e) => Ar(kr(e))) : t.map(Ar) : t.map(kr);
}
function Vn(e) {
	return L(e = /* @__PURE__ */ R(e), "iterate", Rn), e;
}
function Hn(e, t) {
	return /* @__PURE__ */ Tr(e) ? Ar(/* @__PURE__ */ wr(e) ? kr(t) : t) : kr(t);
}
var Un = {
	__proto__: null,
	[Symbol.iterator]() {
		return Wn(this, Symbol.iterator, (e) => Hn(this, e));
	},
	concat(...e) {
		return Bn(this).concat(...e.map((e) => k(e) ? Bn(e) : e));
	},
	entries() {
		return Wn(this, "entries", (e) => (e[1] = Hn(this, e[1]), e));
	},
	every(e, t) {
		return qn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return qn(this, "filter", e, t, (e) => e.map((e) => Hn(this, e)), arguments);
	},
	find(e, t) {
		return qn(this, "find", e, t, (e) => Hn(this, e), arguments);
	},
	findIndex(e, t) {
		return qn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return qn(this, "findLast", e, t, (e) => Hn(this, e), arguments);
	},
	findLastIndex(e, t) {
		return qn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return qn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Yn(this, "includes", e);
	},
	indexOf(...e) {
		return Yn(this, "indexOf", e);
	},
	join(e) {
		return Bn(this).join(e);
	},
	lastIndexOf(...e) {
		return Yn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return qn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Xn(this, "pop");
	},
	push(...e) {
		return Xn(this, "push", e);
	},
	reduce(e, ...t) {
		return Jn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Jn(this, "reduceRight", e, t);
	},
	shift() {
		return Xn(this, "shift");
	},
	some(e, t) {
		return qn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Xn(this, "splice", e);
	},
	toReversed() {
		return Bn(this).toReversed();
	},
	toSorted(e) {
		return Bn(this).toSorted(e);
	},
	toSpliced(...e) {
		return Bn(this).toSpliced(...e);
	},
	unshift(...e) {
		return Xn(this, "unshift", e);
	},
	values() {
		return Wn(this, "values", (e) => Hn(this, e));
	}
};
function Wn(e, t, n) {
	let r = Vn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ Er(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Gn(a.next(), n), i !== Kn[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => Gn(a._next(), n);
	}
	return a;
}
function Gn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var Kn = Array.prototype;
function qn(e, t, n, r, i, a) {
	let o = Vn(e), s = o !== e && !/* @__PURE__ */ Er(e), c = o[t];
	if (c !== Kn[t]) {
		let t = c.apply(e, a);
		return s ? kr(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Hn(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Jn(e, t, n, r) {
	let i = Vn(e), a = i !== e && !/* @__PURE__ */ Er(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Hn(e, t)), n.call(this, t, Hn(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Hn(e, c) : c;
}
function Yn(e, t, n) {
	let r = /* @__PURE__ */ R(e);
	L(r, "iterate", Rn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Dr(n[0]) ? (n[0] = /* @__PURE__ */ R(n[0]), r[t](...n)) : i;
}
function Xn(e, t, n = []) {
	On(), vn();
	let r = (/* @__PURE__ */ R(e))[t].apply(e, n);
	return yn(), kn(), r;
}
var Zn = /* @__PURE__ */ ft("__proto__,__v_isRef,__isVue"), Qn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ct));
function $n(e) {
	Ct(e) || (e = String(e));
	let t = /* @__PURE__ */ R(this);
	return L(t, "has", e), t.hasOwnProperty(e);
}
var er = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? vr : _r : i ? gr : hr).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = k(e);
		if (!r) {
			let e;
			if (a && (e = Un[t])) return e;
			if (t === "hasOwnProperty") return $n;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ z(e) ? e : n);
		if ((Ct(t) ? Qn.has(t) : Zn(t)) || (r || L(e, "get", t), i)) return o;
		if (/* @__PURE__ */ z(o)) {
			let e = a && kt(t) ? o : o.value;
			return r && M(e) ? /* @__PURE__ */ Sr(e) : e;
		}
		return M(o) ? r ? /* @__PURE__ */ Sr(o) : /* @__PURE__ */ br(o) : o;
	}
}, tr = class extends er {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = k(e) && kt(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Tr(i);
			if (!/* @__PURE__ */ Er(n) && !/* @__PURE__ */ Tr(n) && (i = /* @__PURE__ */ R(i), n = /* @__PURE__ */ R(n)), !a && /* @__PURE__ */ z(i) && !/* @__PURE__ */ z(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : O(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ z(e) ? e : r);
		return e === /* @__PURE__ */ R(r) && s && (o ? Rt(n, i) && zn(e, "set", t, n, i) : zn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = O(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && zn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return Ct(t) && Qn.has(t) || L(e, "has", t), n;
	}
	ownKeys(e) {
		return L(e, "iterate", k(e) ? "length" : In), Reflect.ownKeys(e);
	}
}, nr = class extends er {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, rr = /* @__PURE__ */ new tr(), ir = /* @__PURE__ */ new nr(), ar = /* @__PURE__ */ new tr(!0), or = (e) => e, sr = (e) => Reflect.getPrototypeOf(e);
function cr(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ R(i), o = bt(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? or : t ? Ar : kr;
		return !t && L(a, "iterate", c ? Ln : In), D(Object.create(l), { next() {
			let { value: e, done: t } = l.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [u(e[0]), u(e[1])] : u(e),
				done: t
			};
		} });
	};
}
function lr(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function ur(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ R(r), a = /* @__PURE__ */ R(n);
			e || (Rt(n, a) && L(i, "get", n), L(i, "get", a));
			let { has: o } = sr(i), s = t ? or : e ? Ar : kr;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && L(/* @__PURE__ */ R(t), "iterate", In), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ R(n), i = /* @__PURE__ */ R(t);
			return e || (Rt(t, i) && L(r, "has", t), L(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ R(a), s = t ? or : e ? Ar : kr;
			return !e && L(o, "iterate", In), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return D(n, e ? {
		add: lr("add"),
		set: lr("set"),
		delete: lr("delete"),
		clear: lr("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ R(this), r = sr(n), i = /* @__PURE__ */ R(e), a = !t && !/* @__PURE__ */ Er(e) && !/* @__PURE__ */ Tr(e) ? i : e;
			return r.has.call(n, a) || Rt(e, a) && r.has.call(n, e) || Rt(i, a) && r.has.call(n, i) || (n.add(a), zn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ Er(n) || /* @__PURE__ */ Tr(n) || (n = /* @__PURE__ */ R(n));
			let r = /* @__PURE__ */ R(this), { has: i, get: a } = sr(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ R(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Rt(n, s) && zn(r, "set", e, n, s) : zn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ R(this), { has: n, get: r } = sr(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ R(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && zn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ R(this), t = e.size !== 0, n = e.clear();
			return t && zn(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = cr(r, e, t);
	}), n;
}
function dr(e, t) {
	let n = ur(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(O(n, i) && i in r ? n : r, i, a);
}
var fr = { get: /* @__PURE__ */ dr(!1, !1) }, pr = { get: /* @__PURE__ */ dr(!1, !0) }, mr = { get: /* @__PURE__ */ dr(!0, !1) }, hr = /* @__PURE__ */ new WeakMap(), gr = /* @__PURE__ */ new WeakMap(), _r = /* @__PURE__ */ new WeakMap(), vr = /* @__PURE__ */ new WeakMap();
function yr(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function br(e) {
	return /* @__PURE__ */ Tr(e) ? e : Cr(e, !1, rr, fr, hr);
}
// @__NO_SIDE_EFFECTS__
function xr(e) {
	return Cr(e, !1, ar, pr, gr);
}
// @__NO_SIDE_EFFECTS__
function Sr(e) {
	return Cr(e, !0, ir, mr, _r);
}
function Cr(e, t, n, r, i) {
	if (!M(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = yr(Dt(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function wr(e) {
	return /* @__PURE__ */ Tr(e) ? /* @__PURE__ */ wr(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Tr(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Er(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Dr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function R(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ R(t) : e;
}
function Or(e) {
	return !O(e, "__v_skip") && Object.isExtensible(e) && Bt(e, "__v_skip", !0), e;
}
var kr = (e) => M(e) ? /* @__PURE__ */ br(e) : e, Ar = (e) => M(e) ? /* @__PURE__ */ Sr(e) : e;
// @__NO_SIDE_EFFECTS__
function z(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function B(e) {
	return Mr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function jr(e) {
	return Mr(e, !0);
}
function Mr(e, t) {
	return /* @__PURE__ */ z(e) ? e : new Nr(e, t);
}
var Nr = class {
	constructor(e, t) {
		this.dep = new Nn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ R(e), this._value = t ? e : kr(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Er(e) || /* @__PURE__ */ Tr(e);
		e = n ? e : /* @__PURE__ */ R(e), Rt(e, t) && (this._rawValue = e, this._value = n ? e : kr(e), this.dep.trigger());
	}
};
function V(e) {
	return /* @__PURE__ */ z(e) ? e.value : e;
}
var Pr = {
	get: (e, t, n) => t === "__v_raw" ? e : V(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ z(i) && !/* @__PURE__ */ z(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Fr(e) {
	return /* @__PURE__ */ wr(e) ? e : new Proxy(e, Pr);
}
var Ir = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Nn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = jn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && I !== this) return _n(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Cn(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Lr(e, t, n = !1) {
	let r, i;
	return A(e) ? r = e : (r = e.get, i = e.set), new Ir(r, i, n);
}
var Rr = {}, zr = /* @__PURE__ */ new WeakMap(), Br = void 0;
function Vr(e, t = !1, n = Br) {
	if (n) {
		let t = zr.get(n);
		t || zr.set(n, t = []), t.push(e);
	}
}
function Hr(e, t, n = E) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ Er(e) || i === !1 || i === 0 ? Ur(e, 1) : Ur(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ z(e) ? (d = () => e.value, m = /* @__PURE__ */ Er(e)) : /* @__PURE__ */ wr(e) ? (d = () => l(e), m = !0) : k(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ wr(e) || /* @__PURE__ */ Er(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ z(e)) return e.value;
		if (/* @__PURE__ */ wr(e)) return l(e);
		if (A(e)) return c ? c(e, 2) : e();
	})) : d = A(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			On();
			try {
				f();
			} finally {
				kn();
			}
		}
		let t = Br;
		Br = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			Br = t;
		}
	} : mt, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => Ur(e(), t);
	}
	let g = dn(), _ = () => {
		u.stop(), g && g.active && vt(g.effects, u);
	};
	if (a && t) {
		let e = t;
		t = (...t) => {
			try {
				return e(...t);
			} finally {
				_();
			}
		};
	}
	let v = h ? Array(e.length).fill(Rr) : Rr, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => Rt(e, v[t])) : Rt(n, v))) {
					let e = Br;
					On();
					try {
						f && f(), Br = u;
						let e = [
							n,
							v === Rr ? void 0 : h && v[0] === Rr ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						Br = e, kn();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new pn(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => Vr(e, !1, u), f = u.onStop = () => {
		let e = zr.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			zr.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function Ur(e, t = 1e400, n) {
	if (t <= 0 || !M(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ z(e)) Ur(e.value, t, n);
	else if (k(e)) for (let r = 0; r < e.length; r++) Ur(e[r], t, n);
	else if (xt(e) || bt(e)) e.forEach((e) => {
		Ur(e, t, n);
	});
	else if (Ot(e)) {
		for (let r in e) Ur(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Ur(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Wr(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Kr(e, t, n);
	}
}
function Gr(e, t, n, r) {
	if (A(e)) {
		let i = Wr(e, t, n, r);
		return i && wt(i) && i.catch((e) => {
			Kr(e, t, n, void 0, !0);
		}), i;
	}
	if (k(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Gr(e[a], t, n, r));
		return i;
	}
}
function Kr(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || E;
	if (t) {
		let r = t.parent, a = t.proxy, s = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!i || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (t[n](e, a, s) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			On(), Wr(o, null, 10, [
				e,
				a,
				s
			]), kn();
			return;
		}
	}
	qr(e, n, a, r, s);
}
function qr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var H = [], Jr = -1, Yr = [], Xr = null, Zr = 0, Qr = /* @__PURE__ */ Promise.resolve(), $r = null;
function ei(e) {
	let t = $r || Qr;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function ti(e) {
	let t = Jr + 1, n = H.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = H[r], a = li(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function ni(e) {
	if (!(e.flags & 1)) {
		let t = li(e), n = H[H.length - 1];
		!n || !(e.flags & 2) && t >= li(n) ? H.push(e) : H.splice(ti(t), 0, e), e.flags |= 1, ri();
	}
}
function ri() {
	$r ||= Qr.then(ui);
}
function ii(e) {
	if (!k(e)) Xr && e.id === -1 ? Xr.splice(Zr + 1, 0, e) : e.flags & 1 || (Yr.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Yr.push(e[t]);
	ri();
}
function ai(e, t, n, r = Jr + 1) {
	for (; r < H.length; r++) {
		let n = H[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			H.splice(r, 1), r = e ? r - 1 : Jr, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function oi(e, t, n = 0) {
	if (Yr.length) {
		let e = Yr, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Yr.length; i++) {
				let a = Yr[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Yr[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => li(e) - li(t));
		if (Yr.length = r, Xr) {
			for (let e = 0; e < i.length; e++) Xr.push(i[e]);
			return;
		}
		for (Xr = i, Zr = 0; Zr < Xr.length; Zr++) {
			let e = Xr[Zr];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Xr = null, Zr = 0;
	}
}
var si = !1;
function ci(e, t) {
	if (si) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Yr);
	e(), si = !0;
	try {
		ai(void 0, t), oi(void 0, n, t);
	} finally {
		si = !1;
	}
}
var li = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function ui(e) {
	try {
		for (Jr = 0; Jr < H.length; Jr++) {
			let e = H[Jr];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Wr(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Jr < H.length; Jr++) {
			let e = H[Jr];
			e && (e.flags &= -2);
		}
		Jr = -1, H.length = 0, oi(e), $r = null, (H.length || Yr.length) && ui(e);
	}
}
var U = null, di = null;
function fi(e) {
	let t = U;
	return U = e, di = e && e.type.__scopeId || null, t;
}
function pi(e, t = U, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Do(-1);
		let i = fi(t), a = wo.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = wo.length; e > a; e--) To();
			fi(i), r._d && Do(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function mi(e, t) {
	if (U === null) return e;
	let n = cs(U), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = E] = t[e];
		i && (A(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && Ur(a), r.push({
			dir: i,
			instance: n,
			value: a,
			oldValue: void 0,
			arg: o,
			modifiers: s
		}));
	}
	return e;
}
function hi(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let s = 0; s < a.length; s++) {
		let c = a[s];
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = D({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (On(), Gr(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), kn());
	}
}
function gi(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function _i(e, t, n = !1) {
	let r = Jo();
	if (r || ka) {
		let i = ka ? ka._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && A(t) ? t.call(r && r.proxy) : t;
	}
}
var vi = /* @__PURE__ */ Symbol.for("v-scx"), yi = () => _i(vi);
function bi(e, t, n) {
	return xi(e, t, n);
}
function xi(e, t, n = E) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = D({}, n), c = t && r || !t && a !== "post", l;
	if (es) {
		if (a === "sync") {
			let e = yi();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = mt, e.resume = mt, e.pause = mt, e;
		}
	}
	let u = Q;
	s.call = (e, t, n) => Gr(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, G(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : ni(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = Hr(e, t, s);
	return es && (l ? l.push(f) : c && f()), f;
}
function Si(e, t, n) {
	let r = this.proxy, i = j(e) ? e.includes(".") ? Ci(r, e) : () => r[e] : e.bind(r, r), a;
	A(t) ? a = t : (a = t.handler, n = t);
	let o = Zo(this), s = xi(i, a.bind(r), n);
	return o(), s;
}
function Ci(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var wi = /* @__PURE__ */ Symbol("_vte"), Ti = (e) => e.__isTeleport, Ei = /* @__PURE__ */ Symbol("_leaveCb");
function Di(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== So) {
			t = n;
			break;
		}
	}
	return t;
}
function Oi(e) {
	if (!Ri(e)) return Ti(e.type) && e.children ? Di(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && A(n.default)) return n.default();
	}
}
function ki(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		ki(Ti(n.type) && Oi(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && ki(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === K && k(e.children)) {
		let n = Ia(e.children, !1);
		n && ki(n, t);
	}
}
function Ai(e) {
	if (e.component) return Ai(e.component.subTree);
	if (e.type === K) {
		let t = k(e.children) && Ia(e.children, !1);
		return t ? Ai(t) : void 0;
	}
	if (e.type !== So) return e;
}
// @__NO_SIDE_EFFECTS__
function ji(e, t) {
	return A(e) ? /* @__PURE__ */ D({ name: e.name }, t, { setup: e }) : e;
}
function Mi(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Ni(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Pi = /* @__PURE__ */ new WeakMap();
function Fi(e, t, n, r, i = !1) {
	if (k(e)) {
		e.forEach((e, a) => Fi(e, t && (k(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Li(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Fi(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? cs(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === E ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ R(d), p = d === E ? ht : (e) => !Ni(u, e) && O(f, e), m = (e, t) => !(t && Ni(u, t));
	if (l != null && l !== c) {
		if (Ii(t), j(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ z(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (A(c)) Wr(c, s, 12, [o, u]);
	else {
		let t = j(c), r = /* @__PURE__ */ z(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) k(n) && vt(n, a);
					else if (k(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), Pi.delete(e);
				};
				t.id = -1, Pi.set(e, t), G(t, n);
			} else Ii(e), s();
		}
	}
}
function Ii(e) {
	let t = Pi.get(e);
	t && (t.flags |= 8, Pi.delete(e));
}
Ut().requestIdleCallback, Ut().cancelIdleCallback;
var Li = (e) => !!e.type.__asyncLoader, Ri = (e) => e.type.__isKeepAlive;
function zi(e, t) {
	Vi(e, "a", t);
}
function Bi(e, t) {
	Vi(e, "da", t);
}
function Vi(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Ui(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Ri(e.parent.vnode) && Hi(r, t, n, e), e = e.parent;
	}
}
function Hi(e, t, n, r) {
	let i = Ui(t, e, r, !0), a = Ui("um", () => vt(r[t], i), n);
	a.flags = 16;
}
function Ui(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			On();
			let i = Zo(n), a = Gr(t, n, e, r);
			return i(), kn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Wi = (e) => (t, n = Q) => {
	es && e !== "sp" || Ui(e, (...e) => t(...e), n);
}, Gi = Wi("bm"), Ki = Wi("m"), qi = Wi("bu"), Ji = Wi("u"), Yi = Wi("bum"), Xi = Wi("um"), Zi = Wi("sp"), Qi = Wi("rtg"), $i = Wi("rtc");
function ea(e, t = Q) {
	Ui("ec", e, t);
}
var ta = "components", na = /* @__PURE__ */ Symbol.for("v-ndc");
function ra(e) {
	return j(e) ? ia(ta, e, !1) || e : e || na;
}
function ia(e, t, n = !0, r = !1) {
	let i = U || Q;
	if (i) {
		let n = i.type;
		if (e === ta) {
			let e = ls(n, !1);
			if (e && (e === t || e === N(t) || e === It(N(t)))) return n;
		}
		let a = aa(i[e] || n[e], t) || aa(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function aa(e, t) {
	return e && (e[t] || e[N(t)] || e[It(N(t))]);
}
function oa(e, t, n, r) {
	let i, a = n && n[r], o = k(e);
	if (o || j(e)) {
		let n = o && /* @__PURE__ */ wr(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Er(e), s = /* @__PURE__ */ Tr(e), e = Vn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Ar(kr(e[n])) : kr(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (M(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
var sa = (e) => e ? $o(e) ? cs(e) : sa(e.parent) : null, ca = /* @__PURE__ */ D(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => sa(e.parent),
	$root: (e) => sa(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => _a(e),
	$forceUpdate: (e) => e.f ||= () => {
		ni(e.update);
	},
	$nextTick: (e) => e.n ||= ei.bind(e.proxy),
	$watch: (e) => Si.bind(e)
}), la = (e, t) => e !== E && !e.__isScriptSetup && O(e, t), ua = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: r, data: i, props: a, accessCache: o, type: s, appContext: c } = e;
		if (t[0] !== "$") {
			let e = o[t];
			if (e !== void 0) switch (e) {
				case 1: return r[t];
				case 2: return i[t];
				case 4: return n[t];
				case 3: return a[t];
			}
			else if (la(r, t)) return o[t] = 1, r[t];
			else if (i !== E && O(i, t)) return o[t] = 2, i[t];
			else if (O(a, t)) return o[t] = 3, a[t];
			else if (n !== E && O(n, t)) return o[t] = 4, n[t];
			else fa && (o[t] = 0);
		}
		let l = ca[t], u, d;
		if (l) return t === "$attrs" && L(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== E && O(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, O(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return la(i, t) ? (i[t] = n, !0) : r !== E && O(r, t) ? (r[t] = n, !0) : O(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== E && s[0] !== "$" && O(e, s) || la(t, s) || O(a, s) || O(r, s) || O(ca, s) || O(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? O(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function da(e) {
	return k(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var fa = !0;
function pa(e) {
	let t = _a(e), n = e.proxy, r = e.ctx;
	fa = !1, t.beforeCreate && ha(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: ee, renderTracked: x, renderTriggered: te, errorCaptured: ne, serverPrefetch: re, expose: S, inheritAttrs: ie, components: ae, directives: oe, filters: se } = t;
	if (l && ma(l, r, null), o) for (let e in o) {
		let t = o[e];
		A(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		M(t) && (e.data = /* @__PURE__ */ br(t));
	}
	if (fa = !0, a) for (let e in a) {
		let t = a[e], i = $({
			get: A(t) ? t.bind(n, n) : A(t.get) ? t.get.bind(n, n) : mt,
			set: !A(t) && A(t.set) ? t.set.bind(n) : mt
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) ga(s[e], r, n, e);
	if (c) {
		let e = A(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			gi(t, e[t]);
		});
	}
	u && ha(u, e, "c");
	function C(e, t) {
		k(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (C(Gi, d), C(Ki, f), C(qi, p), C(Ji, m), C(zi, h), C(Bi, g), C(ea, ne), C($i, x), C(Qi, te), C(Yi, v), C(Xi, b), C(Zi, re), k(S)) {
		if (S.length) {
			let t = e.exposed ||= {};
			S.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	ee && e.render === mt && (e.render = ee), ie != null && (e.inheritAttrs = ie), ae && (e.components = ae), oe && (e.directives = oe), re && Mi(e);
}
function ma(e, t, n = mt) {
	k(e) && (e = Sa(e));
	for (let n in e) {
		let r = e[n], i;
		i = M(r) ? "default" in r ? _i(r.from || n, r.default, !0) : _i(r.from || n) : _i(r), /* @__PURE__ */ z(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ha(e, t, n) {
	Gr(k(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ga(e, t, n, r) {
	let i = r.includes(".") ? Ci(n, r) : () => n[r];
	if (j(e)) {
		let n = t[e];
		A(n) && bi(i, n);
	} else if (A(e)) bi(i, e.bind(n));
	else if (M(e)) {
		if (k(e)) e.forEach((e) => ga(e, t, n, r));
		else {
			let r = A(e.handler) ? e.handler.bind(n) : t[e.handler];
			A(r) && bi(i, r, e);
		}
	}
}
function _a(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => va(c, e, o, !0)), va(c, t, o)), M(t) && a.set(t, c), c;
}
function va(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && va(e, a, n, !0), i && i.forEach((t) => va(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ya[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ya = {
	data: ba,
	props: wa,
	emits: wa,
	methods: Ca,
	computed: Ca,
	beforeCreate: W,
	created: W,
	beforeMount: W,
	mounted: W,
	beforeUpdate: W,
	updated: W,
	beforeDestroy: W,
	beforeUnmount: W,
	destroyed: W,
	unmounted: W,
	activated: W,
	deactivated: W,
	errorCaptured: W,
	serverPrefetch: W,
	components: Ca,
	directives: Ca,
	watch: Ta,
	provide: ba,
	inject: xa
};
function ba(e, t) {
	return t ? e ? function() {
		return D(A(e) ? e.call(this, this) : e, A(t) ? t.call(this, this) : t);
	} : t : e;
}
function xa(e, t) {
	return Ca(Sa(e), Sa(t));
}
function Sa(e) {
	if (k(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function W(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Ca(e, t) {
	return e ? D(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function wa(e, t) {
	return e ? k(e) && k(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : D(/* @__PURE__ */ Object.create(null), da(e), da(t ?? {})) : t;
}
function Ta(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = D(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = W(e[r], t[r]);
	return n;
}
function Ea() {
	return {
		app: null,
		config: {
			isNativeTag: ht,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Da = 0;
function Oa(e, t) {
	return function(n, r = null) {
		A(n) || (n = D({}, n)), r != null && !M(r) && (r = null);
		let i = Ea(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Da++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ds,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && A(e.install) ? (a.add(e), e.install(c, ...t)) : A(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || Po(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, cs(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Gr(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = ka;
				ka = c;
				try {
					return e();
				} finally {
					ka = t;
				}
			}
		};
		return c;
	};
}
var ka = null, Aa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${N(t)}Modifiers`] || e[`${Ft(t)}Modifiers`];
function ja(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || E, i = n, a = t.startsWith("update:"), o = a && Aa(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => j(e) ? e.trim() : e)), o.number && (i = i.map(Vt)));
	let s, c = r[s = Lt(t)] || r[s = Lt(N(t))];
	!c && a && (c = r[s = Lt(Ft(t))]), c && Gr(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, Gr(l, e, 6, i);
	}
}
var Ma = /* @__PURE__ */ new WeakMap();
function Na(e, t, n = !1) {
	let r = n ? Ma : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!A(e)) {
		let r = (e) => {
			let n = Na(e, t, !0);
			n && (s = !0, D(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (M(e) && r.set(e, null), null) : (k(a) ? a.forEach((e) => o[e] = null) : D(o, a), M(e) && r.set(e, o), o);
}
function Pa(e, t) {
	return !e || !gt(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), O(e, t[0].toLowerCase() + t.slice(1)) || O(e, Ft(t)) || O(e, t));
}
function Fa(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = fi(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = zo(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = zo(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : La(s);
		}
	} catch (t) {
		wo.length = 0, Kr(t, e, 1), _ = Po(So);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(_t) && (v = Ra(v, a)), y = Lo(y, v, !1, !0));
	}
	return n.dirs && (y = Lo(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && ki(Ti(y.type) && Oi(y) || y, n.transition), _ = y, fi(g), _;
}
function Ia(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Ao(r)) {
			if (r.type !== So || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var La = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || gt(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Ra = (e, t) => {
	let n = {};
	for (let r in e) _t(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function za(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Ba(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Va(o, r, n) && !Pa(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Ba(r, o, l) : !!o;
	return !1;
}
function Ba(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!O(e, a) || Va(t, e, a) && !Pa(n, a)) return !0;
	}
	return !1;
}
function Va(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && M(r) && M(i) ? !rn(r, i) : r !== i;
}
function Ha({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Ua = {}, Wa = () => Object.create(Ua), Ga = (e) => Object.getPrototypeOf(e) === Ua;
function Ka(e, t, n, r = !1) {
	let i = {}, a = Wa();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Ja(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ xr(i) : e.type.props ? i : a, e.attrs = a;
}
function qa(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ R(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Pa(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (O(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = N(o);
						i[t] = Ya(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Ja(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (O(t, a) || (r = Ft(a)) !== a && O(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Ya(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && O(t, e) || (delete a[e], l = !0);
	}
	l && zn(e.attrs, "set", "");
}
function Ja(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (At(c)) continue;
		let l = t[c], u;
		i && O(i, u = N(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Pa(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ R(n), r = s || E;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Ya(i, t, s, r[s], e, !O(r, s));
		}
	}
	return o;
}
function Ya(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = O(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && A(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Zo(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === Ft(n)) && (r = !0));
	}
	return r;
}
var Xa = /* @__PURE__ */ new WeakMap();
function Za(e, t, n = !1) {
	let r = n ? Xa : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!A(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Za(e, t, !0);
			D(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return M(e) && r.set(e, pt), pt;
	if (k(a)) for (let e = 0; e < a.length; e++) {
		let t = N(a[e]);
		Qa(t) && (o[t] = E);
	}
	else if (a) for (let e in a) {
		let t = N(e);
		if (Qa(t)) {
			let n = a[e], r = o[t] = k(n) || A(n) ? { type: n } : D({}, n), i = r.type, c = !1, l = !0;
			if (k(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = A(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = A(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || O(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return M(e) && r.set(e, l), l;
}
function Qa(e) {
	return e[0] !== "$" && !At(e);
}
var $a = (e) => e === "_" || e === "_ctx" || e === "$stable", eo = (e) => k(e) ? e.map(zo) : [zo(e)], to = (e, t, n) => {
	if (t._n) return t;
	let r = pi((...e) => eo(t(...e)), n);
	return r._c = !1, r;
}, no = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if ($a(n)) continue;
		let i = e[n];
		if (A(i)) t[n] = to(n, i, r);
		else if (i != null) {
			let e = eo(i);
			t[n] = () => e;
		}
	}
}, ro = (e, t) => {
	let n = eo(t);
	e.slots.default = () => n;
}, io = (e, t, n) => {
	for (let r in t) (n || !$a(r)) && (e[r] = t[r]);
}, ao = (e, t, n) => {
	let r = e.slots = Wa();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (io(r, t, n), n && Bt(r, "_", e, !0)) : no(t, r);
	} else t && ro(e, t);
}, oo = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = E;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : io(i, t, n) : (a = !t.$stable, no(t, i)), o = t;
	} else t && (ro(e, t), o = { default: 1 });
	if (a) for (let e in i) !$a(e) && o[e] == null && delete i[e];
}, G = bo;
function so(e) {
	return co(e);
}
function co(e, t) {
	let n = Ut();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = mt, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !jo(e, t) && (r = ye(e), me(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === pt && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case xo:
				g(e, t, n, r);
				break;
			case So:
				_(e, t, n, r);
				break;
			case Co:
				e ?? v(t, n, r, o);
				break;
			case K:
				ae(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? ee(e, t, n, r, i, a, o, s, c) : d & 6 ? oe(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, xe);
		}
		u != null && i ? Fi(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Fi(e.ref, null, a, e, !0);
	}, g = (e, t, n, i) => {
		if (e == null) r(t.el = s(t.children), n, i);
		else {
			let n = t.el = e.el;
			t.children !== e.children && l(n, t.children);
		}
	}, _ = (e, t, n, i) => {
		e == null ? r(t.el = c(t.children || ""), n, i) : t.el = e.el;
	}, v = (e, t, n, r) => {
		[e.el, e.anchor] = m(e.children, t, n, r, e.el, e.anchor);
	}, y = ({ el: e, anchor: t }, n, i) => {
		let a;
		for (; e && e !== t;) a = f(e), r(e, n, i), e = a;
		r(t, n, i);
	}, b = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) x(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), re(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, x = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ne(e.children, f, null, i, s, lo(e, c), l, d), _ && hi(e, null, i, "created"), te(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !At(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Uo(p, i, e);
		}
		_ && hi(e, null, i, "beforeMount");
		let v = fo(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[yo] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && G(() => {
			try {
				p && Uo(p, i, e), v && g.enter(f), _ && hi(e, null, i, "mounted");
			} finally {}
		}, s);
	}, te = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || vo(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ne = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Bo(e[l]) : zo(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, re = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || E, m = t.props || E, h;
		if (n && uo(n, !1), (h = m.onVnodeBeforeUpdate) && Uo(h, n, t, e), f && hi(t, e, n, "beforeUpdate"), n && uo(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? S(e.dynamicChildren, d, c, n, r, lo(t, i), o) : s || ue(e, t, c, null, n, r, lo(t, i), o, !1), l > 0) {
			if (l & 16) ie(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && ie(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && G(() => {
			h && Uo(h, n, t, e), f && hi(t, e, n, "updated");
		}, r);
	}, S = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || _o(c), f = u && (c.type === K || !jo(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, ie = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== E) for (let o in t) !At(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (At(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ae = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ne(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (S(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && po(e, t, !0)) : ue(e, t, n, f, a, o, c, l, u);
	}, oe = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : se(t, n, r, i, a, o, c) : C(e, t, c);
	}, se = (e, t, n, r, i, a, o) => {
		let s = e.component = qo(e, r, i);
		if (Ri(e) && (s.ctx.renderer = xe), ts(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ce, o, a), !e.el) {
				let r = s.subTree = Po(So);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ce(s, e, t, n, i, a, o);
	}, C = (e, t, n) => {
		let r = t.component = e.component;
		if (za(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, le(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ce = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = ho(e);
					if (n) {
						t && (t.el = c.el, le(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? G(t, i) : l());
							};
							t.flags = 48, G(t, i);
						});
						return;
					}
				}
				let u = t, f;
				uo(e, !1), t ? (t.el = c.el, le(e, t, o)) : t = c, n && zt(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Uo(f, s, t, c), uo(e, !0);
				let p = Fa(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || _o(m)), ye(m), e, i, a), t.el = p.el, u === null && Ha(e, p.el), r && G(r, i), (f = t.props && t.props.onVnodeUpdated) && G(() => Uo(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Li(t);
				if (uo(e, !1), l && zt(l), !m && (o = c && c.onVnodeBeforeMount) && Uo(o, d, t), uo(e, !0), s && Ce) {
					let t = () => {
						e.subTree = Fa(e), Ce(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Fa(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && G(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					G(() => Uo(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Li(d.vnode) && d.vnode.shapeFlag & 256) && e.a && G(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new pn(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => ni(u), uo(e, !0), l();
	}, le = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, qa(e, t.props, r, n), oo(e, t.children, n), On(), ai(e), kn();
	}, ue = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				fe(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				de(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && ve(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? fe(l, f, n, r, i, a, o, s, c) : ve(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ne(f, n, r, i, a, o, s, c));
	}, de = (e, t, n, r, i, a, o, s, c) => {
		e ||= pt, t ||= pt;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Bo(t[f]) : zo(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? ve(e, i, a, !0, !1, d) : ne(t, n, r, i, a, o, s, c, d);
	}, fe = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Bo(t[l]) : zo(t[l]);
			if (jo(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Bo(t[f]) : zo(t[f]);
			if (jo(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Bo(t[l]) : zo(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) me(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Bo(t[l]) : zo(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, ee = 0, x = Array(y);
			for (l = 0; l < y; l++) x[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					me(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (x[_ - m] === 0 && jo(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? me(r, i, a, !0) : (x[u - m] = l + 1, u >= ee ? ee = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let te = b ? mo(x) : pt;
			for (_ = te.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || _o(f) : r;
				x[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== te[_] ? pe(d, n, p, 2) : _--);
			}
		}
	}, pe = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) pe(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, xe);
		else if (c === K) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) pe(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Co) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[Ei] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), G(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[Ei];
					s._isLeaving && s[Ei](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, me = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (On(), Fi(s, null, n, e, !0), kn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !Li(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Uo(_, t, e), u & 6) _e(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && hi(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, xe, r) : l && !l.hasOnce && (a !== K || d > 0 && d & 64) ? ve(l, t, n, !1, !0) : (a === K && d & 384 || !i && u & 16) && ve(c, t, n), r && he(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && G(() => {
			_ && Uo(_, t, e), h && hi(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, he = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === K;
		if (o && !a) {
			ge(n, r);
			return;
		}
		if (t === Co) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? Ai(e) : e, c = () => {
			o ? d(n) && ge(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ge = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, _e = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		go(c), go(l), r && zt(r), i.stop(), a ? (a.flags |= 8, me(o, e, t, n)) : o && (o.transition = e.vnode.transition, me(o, e, t, n)), s && G(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, G(u, t);
	}, ve = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) me(e[o], t, n, r, i);
	}, ye = (e) => {
		if (e.shapeFlag & 6) return ye(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[wi];
		return n ? f(n) : t;
	}, be = (e, t, n) => {
		ci(() => {
			e == null ? t._vnode && me(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Ko());
	}, xe = {
		p: h,
		um: me,
		m: pe,
		r: he,
		mt: se,
		mc: ne,
		pc: ue,
		pbc: S,
		n: ye,
		o: e
	}, Se, Ce;
	return t && ([Se, Ce] = t(xe)), {
		render: be,
		hydrate: Se,
		createApp: Oa(be, Se)
	};
}
function lo({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function uo({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function fo(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function po(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (k(r) && k(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Bo(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && po(t, a)), a.type === xo && (a.patchFlag === -1 && (a = i[e] = Bo(a)), a.el = t.el), a.type === So && !a.el && (a.el = t.el);
	}
}
function mo(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function ho(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ho(t);
}
function go(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function _o(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return _o(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? _o(n.activeBranch) : null;
}
var vo = (e) => e.__isSuspense, yo = /* @__PURE__ */ Symbol("_deferredEnter");
function bo(e, t) {
	t && t.pendingBranch ? k(e) ? t.effects.push(...e) : t.effects.push(e) : ii(e);
}
var K = /* @__PURE__ */ Symbol.for("v-fgt"), xo = /* @__PURE__ */ Symbol.for("v-txt"), So = /* @__PURE__ */ Symbol.for("v-cmt"), Co = /* @__PURE__ */ Symbol.for("v-stc"), wo = [], q = null;
function J(e = !1) {
	wo.push(q = e ? null : []);
}
function To() {
	wo.pop(), q = wo[wo.length - 1] || null;
}
var Eo = 1;
function Do(e, t = !1) {
	Eo += e, e < 0 && q && t && (q.hasOnce = !0);
}
function Oo(e) {
	return e.dynamicChildren = Eo > 0 ? q || pt : null, To(), Eo > 0 && q && q.push(e), e;
}
function Y(e, t, n, r, i, a) {
	return Oo(X(e, t, n, r, i, a, !0));
}
function ko(e, t, n, r, i) {
	return Oo(Po(e, t, n, r, i, !0));
}
function Ao(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function jo(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Mo = ({ key: e }) => e ?? null, No = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : j(e) || /* @__PURE__ */ z(e) || A(e) ? {
	i: U,
	r: e,
	k: t,
	f: !!n
} : e);
function X(e, t = null, n = null, r = 0, i = null, a = e === K ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Mo(t),
		ref: t && No(t),
		scopeId: di,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: U
	};
	return s ? (Vo(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= j(n) ? 8 : 16), Eo > 0 && !o && q && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && q.push(c), c;
}
var Po = Fo;
function Fo(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== na || (e = So), Ao(e)) {
		let r = Lo(e, t, !0);
		return n && Vo(r, n), Eo > 0 && !a && q && (r.shapeFlag & 6 ? q[q.indexOf(e)] = r : q.push(r)), r.patchFlag = -2, r;
	}
	if (us(e) && (e = e.__vccOpts), t) {
		t = Io(t);
		let { class: e, style: n } = t;
		e && !j(e) && (t.class = Yt(e)), M(n) && (/* @__PURE__ */ Dr(n) && !k(n) && (n = D({}, n)), t.style = Wt(n));
	}
	let o = j(e) ? 1 : vo(e) ? 128 : Ti(e) ? 64 : M(e) ? 4 : A(e) ? 2 : 0;
	return X(e, t, n, r, i, o, a, !0);
}
function Io(e) {
	return e ? /* @__PURE__ */ Dr(e) ? D({}, e) : Ga(e) ? D({}, e[as] || e) : e : null;
}
function Lo(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Ho(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Mo(l),
		ref: t && t.ref ? n && a ? k(a) ? a.concat(No(t)) : [a, No(t)] : No(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== K ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Lo(e.ssContent),
		ssFallback: e.ssFallback && Lo(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && ki(u, c.clone(u)), u;
}
function Ro(e = " ", t = 0) {
	return Po(xo, null, e, t);
}
function Z(e = "", t = !1) {
	return t ? (J(), ko(So, null, e)) : Po(So, null, e);
}
function zo(e) {
	return e == null || typeof e == "boolean" ? Po(So) : k(e) ? Po(K, null, e.slice()) : Ao(e) ? Bo(e) : Po(xo, null, String(e));
}
function Bo(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Lo(e);
}
function Vo(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (k(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Vo(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Ga(t) ? t._ctx = U : r === 3 && U && (U.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (A(t)) {
		if (r & 65) {
			Vo(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: U
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Ro(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Ho(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Yt([t.class, r.class]));
		else if (e === "style") t.style = Wt([t.style, r.style]);
		else if (gt(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(k(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !_t(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Uo(e, t, n, r = null) {
	Gr(e, t, 7, [n, r]);
}
var Wo = /* @__PURE__ */ Ea(), Go = 0;
function Ko() {
	return Go;
}
function qo(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Wo, a = {
		uid: Go++,
		vnode: e,
		type: r,
		parent: t,
		appContext: i,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new un(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(i.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Za(r, i),
		emitsOptions: Na(r, i),
		emit: null,
		emitted: null,
		propsDefaults: E,
		inheritAttrs: r.inheritAttrs,
		ctx: E,
		data: E,
		props: E,
		attrs: E,
		slots: E,
		refs: E,
		setupState: E,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = ja.bind(null, a), e.ce && e.ce(a), a;
}
var Q = null, Jo = () => Q || U, Yo, Xo;
{
	let e = Ut(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Yo = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), Xo = t("__VUE_SSR_SETTERS__", (e) => es = e);
}
var Zo = (e) => {
	let t = Q;
	return Yo(e), e.scope.on(), () => {
		e.scope.off(), Yo(t);
	};
}, Qo = () => {
	Q && Q.scope.off(), Yo(null);
};
function $o(e) {
	return e.vnode.shapeFlag & 4;
}
var es = !1;
function ts(e, t = !1, n = !1) {
	t && Xo(t);
	let { props: r, children: i } = e.vnode, a = $o(e);
	Ka(e, r, a, t), ao(e, i, n || t);
	let o = a ? ns(e, t) : void 0;
	return t && Xo(!1), o;
}
function ns(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ua);
	let { setup: r } = n;
	if (r) {
		On();
		let n = e.setupContext = r.length > 1 ? ss(e) : null, i = Zo(e), a = Wr(r, e, 0, [e.props, n]), o = wt(a);
		if (kn(), i(), (o || e.sp) && !Li(e) && Mi(e), o) {
			if (a.then(Qo, Qo), t) return a.then((n) => {
				Xo(!0);
				try {
					rs(e, n, t);
				} finally {
					Xo(!1);
				}
			}).catch((t) => {
				Kr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else rs(e, a, t);
	} else is(e, t);
}
function rs(e, t, n) {
	A(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : M(t) && (e.setupState = Fr(t)), is(e, n);
}
function is(e, t, n) {
	let r = e.type;
	e.render ||= r.render || mt;
	{
		let t = Zo(e);
		On();
		try {
			pa(e);
		} finally {
			kn(), t();
		}
	}
}
var as = /* @__PURE__ */ Symbol(), os = { get(e, t) {
	return L(e, "get", ""), t === as ? e : e[t];
} };
function ss(e) {
	return {
		attrs: new Proxy(e.attrs, os),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function cs(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Fr(Or(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in ca) return ca[n](e);
		},
		has(e, t) {
			return t in e || t in ca;
		}
	}) : e.proxy;
}
function ls(e, t = !0) {
	return A(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function us(e) {
	return A(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ Lr(e, t, es), ds = "3.5.46", fs = void 0, ps = typeof window < "u" && window.trustedTypes;
if (ps) try {
	fs = /* @__PURE__ */ ps.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ms = fs ? (e) => fs.createHTML(e) : (e) => e, hs = "http://www.w3.org/2000/svg", gs = "http://www.w3.org/1998/Math/MathML", _s = typeof document < "u" ? document : null, vs = _s && /* @__PURE__ */ _s.createElement("template"), ys = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? _s.createElementNS(hs, e) : t === "mathml" ? _s.createElementNS(gs, e) : n ? _s.createElement(e, { is: n }) : _s.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => _s.createTextNode(e),
	createComment: (e) => _s.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => _s.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			vs.innerHTML = ms(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = vs.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, bs = /* @__PURE__ */ Symbol("_vtc");
function xs(e, t, n) {
	let r = e[bs];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Ss = /* @__PURE__ */ Symbol("_vod"), Cs = /* @__PURE__ */ Symbol("_vsh"), ws = /* @__PURE__ */ Symbol(""), Ts = /(?:^|;)\s*display\s*:/;
function Es(e, t, n) {
	let r = e.style, i = j(n), a = !1;
	if (n && !i) {
		if (t) {
			if (j(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Os(r, t, "");
			}
			else for (let e in t) n[e] ?? Os(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Os(r, i, "") : Ms(e, i, !j(t) && t ? t[i] : void 0, o) || Os(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ws];
			e && (n += ";" + e), r.cssText = n, a = Ts.test(n);
		}
	} else t && e.removeAttribute("style");
	Ss in e && (i && t === n || (e[Ss] = a ? r.display : ""), e[Cs] && (r.display = "none"));
}
var Ds = /\s*!important$/;
function Os(e, t, n) {
	if (k(n)) n.forEach((n) => Os(e, t, n));
	else if (n ??= "", t.startsWith("--")) Ds.test(n) ? e.setProperty(t, n.replace(Ds, ""), "important") : e.setProperty(t, n);
	else {
		let r = js(e, t);
		Ds.test(n) ? e.setProperty(Ft(r), n.replace(Ds, ""), "important") : e[r] = n;
	}
}
var ks = [
	"Webkit",
	"Moz",
	"ms"
], As = {};
function js(e, t) {
	let n = As[t];
	if (n) return n;
	let r = N(t);
	if (r !== "filter" && r in e) return As[t] = r;
	r = It(r);
	for (let n = 0; n < ks.length; n++) {
		let i = ks[n] + r;
		if (i in e) return As[t] = i;
	}
	return t;
}
function Ms(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && j(r) && n === r;
}
var Ns = "http://www.w3.org/1999/xlink";
function Ps(e, t, n, r, i, a = Zt(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ns, t.slice(6, t.length)) : e.setAttributeNS(Ns, t, n) : n == null || a && !Qt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : Ct(n) ? String(n) : n);
}
function Fs(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ms(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = Qt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Is(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ls(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Rs = /* @__PURE__ */ Symbol("_vei");
function zs(e, t, n, r, i = null) {
	let a = e[Rs] || (e[Rs] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Hs(t);
		r ? Is(e, n, a[t] = Ks(r, i), s) : o && (Ls(e, n, o, s), a[t] = void 0);
	}
}
var Bs = /(Once|Passive|Capture)$/, Vs = /^on:?(?:Once|Passive|Capture)$/;
function Hs(e) {
	let t, n;
	for (; (n = e.match(Bs)) && !Vs.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : Ft(e.slice(2)), t];
}
var Us = 0, Ws = /* @__PURE__ */ Promise.resolve(), Gs = () => Us ||= (Ws.then(() => Us = 0), Date.now());
function Ks(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (k(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Gr(e, t, 5, a);
			}
		} else Gr(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Gs(), n;
}
var qs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Js = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? xs(e, r, o) : t === "style" ? Es(e, n, r) : gt(t) ? _t(t) || zs(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ys(e, t, r, o)) ? (Fs(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ps(e, t, r, o, a, t !== "value")) : e._isVueCE && (Xs(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !j(r))) ? Fs(e, N(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ps(e, t, r, o));
};
function Ys(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && qs(t) && A(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return qs(t) && j(n) ? !1 : t in e;
}
function Xs(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = N(t);
	return Array.isArray(n) ? n.some((e) => N(e) === r) : Object.keys(n).some((e) => N(e) === r);
}
var Zs = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return k(t) ? (e) => zt(t, e) : t;
};
function Qs(e) {
	e.target.composing = !0;
}
function $s(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var ec = /* @__PURE__ */ Symbol("_assign"), tc = /* @__PURE__ */ Symbol("_initialValue");
function nc(e, t, n) {
	return t && (e = e.trim()), n && (e = Vt(e)), e;
}
var rc = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[tc] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[tc] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[ec] = Zs(i);
		let a = r || i.props && i.props.type === "number";
		Is(e, t ? "change" : "input", (t) => {
			t.target.composing || e[ec](nc(e.value, n, a));
		}), (n || a) && Is(e, "change", () => {
			e.value = nc(e.value, n, a);
		}), t || (Is(e, "compositionstart", Qs), Is(e, "compositionend", $s), Is(e, "change", $s));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[tc];
		delete e[tc], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[ec](nc(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[ec] = Zs(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Vt(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, ic = {
	deep: !0,
	created(e, t, n) {
		e[ec] = Zs(n), Is(e, "change", () => {
			let t = e._modelValue, n = oc(e), r = e.checked, i = e[ec];
			if (k(t)) {
				let e = an(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (xt(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(sc(e, r));
		});
	},
	mounted: ac,
	beforeUpdate(e, t, n) {
		e[ec] = Zs(n), ac(e, t, n);
	}
};
function ac(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (k(t)) i = an(t, r.props.value) > -1;
	else if (xt(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = rn(t, sc(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
function oc(e) {
	return "_value" in e ? e._value : e.value;
}
function sc(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var cc = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], lc = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => cc.some((n) => e[`${n}Key`] && !t.includes(n))
}, uc = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = lc[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, dc = /* @__PURE__ */ D({ patchProp: Js }, ys), fc;
function pc() {
	return fc ||= so(dc);
}
var mc = ((...e) => {
	let t = pc().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = gc(e);
		if (!r) return;
		let i = t._component;
		A(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, hc(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function hc(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function gc(e) {
	return j(e) ? document.querySelector(e) : e;
}
// src/assets/match.ts
function _c(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function vc(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = fe(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of pe(a)) if (e[t]) return {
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
function yc(e, t, n, r, i = "") {
	let a = _c(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = vc(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = vc(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function bc(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = fe(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function xc(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Sc(e, t, n) {
	let r = xc(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = bc(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = bc(r.weathers, n.weather, t.weatherGroups);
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
function Cc(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function wc() {
	let e = /* @__PURE__ */ B([]), t = /* @__PURE__ */ B(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = de(t, i.moodGroups), n = de(n, i.timeGroups), r = de(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await rt(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = Je(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), ot(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = yc(i.library, a, t, n, r);
			if (e.ref) return o(i, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function c(t) {
		if (!t.location && !t.time) return {
			url: null,
			pending: !1
		};
		let n = i();
		for (let r of e.value) {
			let e = Sc(r.library, n, t);
			if (e.ref) return o(r, e.ref);
		}
		return {
			url: null,
			pending: !1
		};
	}
	function l() {
		for (let e of n.values()) URL.revokeObjectURL(e);
		n.clear();
	}
	return {
		packs: e,
		version: t,
		load: a,
		sprite: s,
		background: c,
		dispose: l
	};
}
// src/prompt/inject.ts
var Tc = "ST-GaL", Ec = 1, Dc = 0, Oc = 40, kc = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Ac(e) {
	return e.length > Oc ? `${e.slice(0, Oc).join("、")}等` : e.join("、");
}
function jc(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Ac(o)}）`), i.length && (s += `：表情 ${Ac(i)}`), a.length && (s += `；服装 ${Ac(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Ac(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Ac(n)}`), r.join("\n");
}
function Mc(e) {
	let t = jc(e);
	return t ? `${kc}\n${t}` : kc;
}
function Nc(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? Mc(n) : "";
	r.setExtensionPrompt(Tc, i, Ec, t.prompt.depth, !1, Dc);
}
// src/prompt/sync.ts
async function Pc(e, t) {
	let n = [];
	for (let t of Cc(e)) try {
		let e = await rt(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Nc(e, t, n);
}
function Fc(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Pc(e, t)), Pc(e, t);
}
// src/ui/theme-panel.ts
function Ic(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Lc(e) {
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${Ic(t.customCss)}</textarea>
        </details>
    `;
}
function Rc(e, t, n) {
	let r = (e) => {
		n.theme = f({
			...n.theme,
			...e
		}), _(n.theme), w(t);
	}, i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = i("accent");
	i("preset").addEventListener("change", (e) => {
		r({ preset: e.target.value }), n.theme.accent || (o.value = l[n.theme.preset].accent);
	}), o.addEventListener("input", () => r({ accent: o.value })), i("accent-reset").addEventListener("click", () => {
		r({ accent: "" }), o.value = l[n.theme.preset].accent;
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
// src/draw/service.ts
async function zc(e, t) {
	if (t !== "auto") {
		let n = e.find((e) => e.id === t);
		if (!n) throw new b("unavailable", `未知的出图通道：${t}`);
		let r = await n.status();
		if (!r.ok) throw new b("unavailable", `${n.label}不可用：${r.reason ?? "未知原因"}`);
		return n;
	}
	let n = [];
	for (let t of e) {
		let e = await t.status();
		if (e.ok) return t;
		n.push(`${t.label}：${e.reason ?? "不可用"}`);
	}
	throw new b("unavailable", `没有可用的出图通道（${n.join("；")}）`);
}
function Bc(e, t) {
	let n = Promise.resolve(), r = 0;
	function i(i) {
		r++;
		let a = async () => {
			if (i.signal?.aborted) throw new b("aborted", "已取消");
			let n = await zc(e, t());
			if (i.baseImage && !n.img2img) throw new b("unavailable", `${n.label}不支持图生图`);
			let r = i.seed ?? ee();
			return {
				blob: await n.generate({
					...i,
					seed: r
				}),
				seed: r,
				channel: n.id
			};
		}, o = n.then(a, a);
		return n = o.catch(() => void 0).finally(() => {
			r--;
		}), o;
	}
	return {
		generate: i,
		pending: () => r
	};
}
// src/draw/xiaobaix.ts
function Vc() {
	let e = globalThis.xiaobaixDraw;
	return e && typeof e.generate == "function" ? e : null;
}
var Hc = {
	disabled: "unavailable",
	not_configured: "unavailable",
	aborted: "aborted",
	invalid_result: "invalid_result",
	provider_error: "provider"
};
function Uc() {
	return {
		id: "xiaobaix",
		label: "小白X",
		img2img: !1,
		async status() {
			let e = Vc();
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
			let t = Vc();
			if (!t) throw new b("unavailable", "未安装或未启用小白X");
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
				if (!(r instanceof Blob)) throw new b("invalid_result", "小白X 没有返回图片");
				return r;
			} catch (e) {
				if (e instanceof b) throw e;
				let t = e;
				throw new b(Hc[t.code ?? ""] ?? "provider", `小白X：${t.message ?? String(e)}`);
			}
		}
	};
}
// src/draw/server.ts
var Wc = "/api/plugins/stgal";
function Gc(e) {
	let t = e.ctx();
	return {
		...typeof t.getRequestHeaders == "function" ? t.getRequestHeaders() : {},
		"Content-Type": "application/json"
	};
}
function Kc(e) {
	return (Array.isArray(e) ? e : []).filter((e) => typeof e?.host == "string").map((e) => ({
		host: String(e.host).toLowerCase(),
		insecure: e.insecure === !0,
		allowHttp: e.allowHttp === !0
	}));
}
async function qc(e) {
	if (e.kind !== "sillytavern") return null;
	try {
		let t = await fetch(`${Wc}/status`, { headers: Gc(e) });
		if (!t.ok || !(t.headers.get("content-type") ?? "").includes("json")) return null;
		let n = await t.json();
		return n?.ok ? {
			version: String(n.version ?? ""),
			sites: Kc(n.sites)
		} : null;
	} catch {
		return null;
	}
}
function Jc(e, t) {
	let n;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	let r = e.sites.find((e) => e.host === n.host.toLowerCase());
	return !!(r && (n.protocol === "https:" || n.protocol === "http:" && r.allowHttp));
}
function Yc(e) {
	return async (t, n) => {
		let r = await fetch(`${Wc}/forward`, {
			method: "POST",
			headers: Gc(e),
			body: JSON.stringify({
				url: t,
				method: "POST",
				headers: n.headers,
				bodyText: n.body
			}),
			signal: n.signal
		}), i = r.headers.get("x-stgal-error");
		if (i) throw new b("network", `stgal-server：${decodeURIComponent(i)}`);
		return r;
	};
}
async function Xc(e, t) {
	let n = await fetch(`${Wc}/sites`, {
		method: "PUT",
		headers: Gc(e),
		body: JSON.stringify({ sites: t })
	}), r = n.headers.get("x-stgal-error");
	if (!n.ok) throw Error(r ? decodeURIComponent(r) : `HTTP ${n.status}`);
	return Kc((await n.json()).sites);
}
// src/draw/runtime.ts
var Zc = [], Qc = null, $c = null;
function el(e, t) {
	let n = Yc(e), r = se(() => t.draw.nai, (e, t) => ($c ? n : te)(e, t), (e) => $c && !Jc($c, e.endpoint) ? `${tl(e.endpoint)} 未加入 stgal-server 转发白名单` : null, () => e.kind === "sillytavern" ? "可改用「小白X」通道，或安装 stgal-server 插件转发。" : "酒馆里可改用「小白X」通道。");
	return Zc = [Uc(), r], Qc = Bc(Zc, () => t.draw.channel), nl(e), Qc;
}
function tl(e) {
	try {
		return new URL(e).host;
	} catch {
		return e;
	}
}
async function nl(e) {
	return $c = await qc(e), $c;
}
function rl() {
	return $c;
}
function il() {
	return Zc;
}
async function al(e) {
	try {
		return await zc(Zc, e.draw.channel);
	} catch {
		return null;
	}
}
function ol() {
	if (!Qc) throw Error("出图服务未初始化");
	return Qc;
}
function sl(e, t) {
	return ol().generate({
		...t,
		width: t.width ?? e.draw.width,
		height: t.height ?? e.draw.height
	});
}
async function cl(e, t, n, r = {}) {
	let i = await sl(t, n), a = {
		width: n.width ?? t.draw.width,
		height: n.height ?? t.draw.height
	}, o = e.ctx(), s = r.chatScoped === !1 ? "" : String(o.getCurrentChatId?.() ?? o.chatId ?? ""), c = {
		id: `gen-${Date.now().toString(36)}-${i.seed.toString(36)}`,
		blob: i.blob,
		prompt: n.prompt,
		negativePrompt: n.negativePrompt ?? "",
		width: a.width,
		height: a.height,
		seed: i.seed,
		channel: i.channel,
		chatId: s,
		createdAt: Date.now()
	};
	return await lt(c), c;
}
// src/ui/draw-panel.ts
function ll(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function ul(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${ll(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${ll(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${ll(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${ll(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function dl(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of il()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : ll(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = rl();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Jc(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${ll(e.version)} 可用 · 白名单 ${ll(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = rl();
		if (!r || !i) return;
		let s = "";
		try {
			s = new URL(n.draw.nai.endpoint).host.toLowerCase();
		} catch {
			return;
		}
		r.disabled = !0;
		try {
			await Xc(t, [...i.sites.filter((e) => e.host !== s), {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await nl(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${ll(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = Ee({
			...n,
			draw: n.draw
		}).draw, w(t), o();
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
			let r = await cl(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && dt(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${ll(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), nl(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = Ee({
			...n,
			cg: n.cg
		}).cg, w(t);
	};
	d("auto").addEventListener("change", (e) => {
		n.cg.auto = e.target.checked, f();
	});
	for (let e of ["width", "height"]) d(e).addEventListener("change", (t) => {
		n.cg[e] = Number(t.target.value), f(), t.target.value = String(n.cg[e]);
	});
	d("negativePrompt").addEventListener("change", (e) => {
		n.cg.negativePrompt = e.target.value, f();
	});
}
// src/studio/cutout.ts
var fl = {
	tolerance: 40,
	feather: !0
};
function pl(e, t, n) {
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
function ml(e, t, n, r = fl) {
	let [i, a, o] = pl(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function hl(e, t = fl) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return ml(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function gl(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function _l(e, t, n, r, i, a, o) {
	let s = ye(t, n), c = await sl(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: be(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await hl(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var vl = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, yl = { class: "stgal-studio-head" }, bl = { class: "stgal-studio-card" }, xl = { class: "stgal-studio-form" }, Sl = { class: "stgal-studio-row" }, Cl = ["value"], wl = ["value"], Tl = { class: "stgal-studio-row" }, El = { class: "stgal-studio-row stgal-studio-row-top" }, Dl = { class: "stgal-studio-row" }, Ol = { class: "stgal-studio-row" }, kl = ["disabled"], Al = { class: "stgal-studio-row" }, jl = ["disabled"], Ml = { class: "stgal-studio-moods" }, Nl = ["value"], Pl = { class: "stgal-studio-actions" }, Fl = ["disabled"], Il = ["disabled"], Ll = ["disabled"], Rl = { "data-stgal-studio-mode": "" }, zl = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Bl = { class: "stgal-studio-grid" }, Vl = ["data-stgal-studio-cell", "data-stgal-studio-state"], Hl = { class: "stgal-studio-thumb" }, Ul = ["src", "alt"], Wl = { key: 1 }, Gl = {
	key: 2,
	class: "stgal-studio-error"
}, Kl = { key: 3 }, ql = { class: "stgal-studio-cell-bar" }, Jl = { key: 0 }, Yl = ["onUpdate:modelValue"], Xl = ["disabled", "onClick"], Zl = "平和", Ql = /* @__PURE__ */ ji({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Cc(n.host)[0] ?? "", a = n.settings.studio, o = /* @__PURE__ */ B(a.dna[0]?.name ?? ""), s = /* @__PURE__ */ br(structuredClone(a.dna[0] ?? xe(""))), c = /* @__PURE__ */ B([...a.moods]), l = /* @__PURE__ */ br(/* @__PURE__ */ new Map()), u = /* @__PURE__ */ B(!1), d = /* @__PURE__ */ B(""), f = /* @__PURE__ */ B(null), p = /* @__PURE__ */ B(""), m = null, h = (e) => {
			let t = l.get(e);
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
			}, l.set(e, t)), t;
		}, g = $(() => [...l].filter(([, e]) => e.state === "done" && e.keep && e.blob)), _ = $(() => !u.value && !!s.name.trim() && !!s.appearance.trim());
		function v() {
			let e = Se(s);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...c.value], w(n.host);
		}
		function y() {
			for (let e of l.values()) e.url && URL.revokeObjectURL(e.url);
			l.clear();
		}
		function b(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(s, structuredClone(t ?? xe(""))), o.value = t?.name ?? "", y();
		}
		function ee() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function x() {
			let e = await al(n.settings);
			f.value = e ? e.img2img : null, p.value = e?.label ?? "";
		}
		let te = $(() => f.value === null ? "没有可用的出图通道" : f.value ? `图生图差分（${p.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${p.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function ne(e) {
			let t = l.get(Zl);
			return t?.state === "done" && t.raw && t.key === gl(e) ? t.raw : null;
		}
		async function re(e, t) {
			let r = h(e);
			r.state = "running", r.error = "";
			try {
				let i = Se(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== Zl && f.value ? ne(i) : null;
				if (e !== Zl && f.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await _l(n.settings, i, e, t, o, m?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: gl(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function S(e, t) {
			if (_.value) {
				v(), u.value = !0, d.value = "", m = new AbortController();
				try {
					await x();
					for (let n of e) if (m.signal.aborted || (await re(n, t(n)), n === Zl && f.value && h(n).state !== "done")) break;
				} finally {
					u.value = !1, m = null;
				}
			}
		}
		let ie = () => S([Zl], () => 0);
		function ae() {
			let e = Se(s), t = c.value.filter((e) => e !== Zl && h(e).state !== "done");
			return S(!e || !ne(e) || c.value.includes(Zl) && h(Zl).state !== "done" ? [Zl, ...t] : t, () => 0);
		}
		async function oe(e) {
			await S([e], () => h(e).attempt + 1), e === Zl && f.value && [...l].some(([e, t]) => e !== Zl && t.state === "done") && (d.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let se = () => m?.abort();
		async function C() {
			if (!u.value && i && g.value.length) {
				v(), u.value = !0;
				try {
					let e = g.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await ct(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return bi(c, () => {
			a.moods = [...c.value], w(n.host);
		}), Ki(() => void x()), Yi(() => {
			m?.abort(), y();
		}), (t, n) => (J(), Y("div", vl, [
			X("header", yl, [
				n[15] ||= X("b", null, "立绘工坊", -1),
				X("span", bl, "写入角色卡：" + P(V(i) || "（未打开角色聊天）"), 1),
				X("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			X("section", xl, [
				X("div", Sl, [n[17] ||= X("label", null, "已存角色", -1), X("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => b(e.target.value)
				}, [n[16] ||= X("option", { value: "" }, "（新角色）", -1), (J(!0), Y(K, null, oa(V(a).dna, (e) => (J(), Y("option", {
					key: e.name,
					value: e.name
				}, P(e.name), 9, wl))), 128))], 40, Cl)]),
				X("div", Tl, [n[18] ||= X("label", null, "角色名", -1), mi(X("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[rc, s.name]])]),
				X("div", El, [n[19] ||= X("label", null, "外观标签", -1), mi(X("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[rc, s.appearance]])]),
				X("div", Dl, [n[20] ||= X("label", null, "负面词", -1), mi(X("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[rc, s.negativePrompt]])]),
				X("div", Ol, [
					n[21] ||= X("label", null, "尺寸", -1),
					mi(X("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						rc,
						s.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= X("span", null, "×", -1),
					mi(X("input", {
						"onUpdate:modelValue": n[6] ||= (e) => s.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						rc,
						s.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= X("label", null, "种子", -1),
					mi(X("input", {
						"onUpdate:modelValue": n[7] ||= (e) => s.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						rc,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					X("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: ee
					}, "🎲", 8, kl)
				]),
				X("div", Al, [
					X("label", null, [mi(X("input", {
						"onUpdate:modelValue": n[8] ||= (e) => V(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => V(w)(e.host)
					}, null, 544), [[ic, V(a).cutout]]), n[24] ||= Ro(" 抠除纯色背景", -1)]),
					n[25] ||= X("label", null, "容差", -1),
					mi(X("input", {
						"onUpdate:modelValue": n[10] ||= (e) => V(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => V(w)(e.host)
					}, null, 544), [[
						rc,
						V(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= X("label", null, "差分强度", -1),
					mi(X("input", {
						"onUpdate:modelValue": n[12] ||= (e) => V(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: f.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => V(w)(e.host)
					}, null, 40, jl), [[
						rc,
						V(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				X("div", Ml, [(J(!0), Y(K, null, oa(V(he), (e) => (J(), Y("label", { key: e }, [mi(X("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Nl), [[ic, c.value]]), Ro(" " + P(e), 1)]))), 128))]),
				X("div", Pl, [
					X("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "base",
						onClick: ie
					}, "试画底图（平和）", 8, Fl),
					X("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "all",
						onClick: ae
					}, "批量生成所选表情", 8, Il),
					u.value ? (J(), Y("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: se
					}, "停止")) : Z("", !0),
					X("button", {
						type: "button",
						disabled: u.value || !V(i) || !g.value.length,
						"data-stgal-studio-action": "commit",
						onClick: C
					}, " 写入图包（" + P(g.value.length) + "） ", 9, Ll)
				]),
				X("small", Rl, P(te.value), 1),
				d.value ? (J(), Y("div", zl, P(d.value), 1)) : Z("", !0)
			]),
			X("section", Bl, [(J(!0), Y(K, null, oa(c.value, (e) => (J(), Y("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": h(e).state
			}, [X("div", Hl, [h(e).url ? (J(), Y("img", {
				key: 0,
				src: h(e).url,
				alt: e
			}, null, 8, Ul)) : h(e).state === "running" ? (J(), Y("span", Wl, "出图中…")) : h(e).state === "error" ? (J(), Y("span", Gl, P(h(e).error), 1)) : (J(), Y("span", Kl, "未生成"))]), X("div", ql, [
				X("b", null, P(e), 1),
				h(e).state === "done" ? (J(), Y("label", Jl, [mi(X("input", {
					"onUpdate:modelValue": (t) => h(e).keep = t,
					type: "checkbox"
				}, null, 8, Yl), [[ic, h(e).keep]]), n[27] ||= Ro(" 保留", -1)])) : Z("", !0),
				X("button", {
					type: "button",
					disabled: !_.value,
					title: "换种子重画这一张",
					onClick: (t) => oe(e)
				}, "↻", 8, Xl)
			])], 8, Vl))), 128))])
		]));
	}
}), $l = "stgal-studio-root", eu = null;
function tu(e, t) {
	if (eu) return;
	let n = document.createElement("div");
	n.id = $l, n.className = "stgal-studio-overlay", document.body.appendChild(n), eu = mc(Ql, {
		host: e,
		settings: t,
		onClose: nu
	}), eu.mount(n);
}
function nu() {
	eu?.unmount(), eu = null, document.getElementById($l)?.remove();
}
// src/ui/settings-panel.ts
var ru = "stgal-settings-panel";
function iu(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function au(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function ou(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function su(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(ru)) return;
	let i = document.createElement("div");
	i.id = ru, i.innerHTML = `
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
                <div data-stgal="theme">${Lc(t)}</div>
                <hr>
                <div data-stgal="draw">${ul(t)}</div>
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
		t.entry.wand = n.target.checked, Be(t), w(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, w(e), Pc(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), w(e), Pc(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, w(e), Ie({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => tu(e, t)), Rc(a("theme"), e, t), dl(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			lu(e, t, a.settings), ou("success", "设置已导入。"), i.remove(), su(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			ou("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				ou("success", `已导入角色卡「${await uu(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				ou("error", `导入失败：${e.message}`);
			}
			await l(), Pc(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await at(i), await l(), Pc(e, t));
	});
	async function l() {
		try {
			let e = await it();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${iu(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${au(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${iu(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${iu(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), cu && window.removeEventListener("stgal:packs-changed", cu), cu = () => {
		l(), Pc(e, t);
	}, window.addEventListener("stgal:packs-changed", cu);
}
var cu = null;
function lu(e, t, n) {
	Object.assign(t, Ee(n)), w(e), _(t.theme), Be(t), Pc(e, t);
}
async function uu(e) {
	let t = qe(new Uint8Array(await e.arrayBuffer()));
	return await nt(t), t.characterName;
}
// src/stage/script.ts
var du = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function fu(e) {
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
function pu(e) {
	return e.event.kind !== "scene";
}
function mu(e, t) {
	let n = { ...du }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = hu(n, r));
	}
	return n;
}
function hu(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function gu(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && pu(t)) return n;
	}
	return -1;
}
function _u(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && pu(t)) return n;
	}
	return -1;
}
function vu(e) {
	return _u(e, e.length);
}
// src/stage/slots.ts
function yu(e, t) {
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
function bu(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function xu(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(bu(n)) : n.index > t && a.push(bu(n)) : n.floor === r - 1 && n.index < t && i.push(bu(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: mu(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/cg/prompt-writer.ts
var Su = "You write image-generation prompts for anime-style illustrations (NovelAI / Danbooru tags). Output ONE line of comma-separated English tags only: subject count (e.g. 1girl, 2girls), characters' appearance and expressions, action and pose, camera framing, location, time of day, lighting, weather. No sentences, no explanations, no quotes, no markdown. Do not invent characters not present. At most 60 tags.";
function Cu(e) {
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
function wu(e) {
	let t = String(e ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/```[a-z]*\n?|```/gi, "").trim();
	t = (t.split(/\r?\n/).map((e) => e.trim()).find((e) => e.includes(",")) ?? t.split(/\r?\n/)[0] ?? "").replace(/^(prompt|tags)\s*[:：]\s*/i, "").replace(/^["'“”]+|["'“”]+$/g, "");
	let n = t.split(/[,，]/).map((e) => e.trim()).filter(Boolean);
	return [...new Set(n)].slice(0, 60).join(", ");
}
async function Tu(e, t) {
	let n = e.ctx();
	if (typeof n.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let r = await n.generateRaw({
		systemPrompt: Su,
		prompt: Cu(t),
		responseLength: 300
	}), i = wu(String(r ?? ""));
	if (!i) throw Error("模型没有写出可用的插图标签");
	return i;
}
// src/cg/service.ts
var Eu = /* @__PURE__ */ br(/* @__PURE__ */ new Map()), Du = /* @__PURE__ */ B(0), Ou = /* @__PURE__ */ new Map(), ku = /* @__PURE__ */ new Set(), Au = (e) => `${r(e.floor, e.swipeId)}#${e.slot}`;
function ju(e) {
	return Du.value, Ou.get(e) || (ku.has(e) || (ku.add(e), ut(e).then((t) => {
		t && Ou.set(e, URL.createObjectURL(t.blob)), ku.delete(e), Du.value++;
	})), null);
}
async function Mu(t, n, i, a) {
	let s = Au(i), c = Eu.get(s);
	if (c && c.state !== "error") return;
	let l = t.ctx(), u = String(l.getCurrentChatId?.() ?? "");
	try {
		Eu.set(s, { state: "writing" });
		let c = await Tu(t, a);
		Eu.set(s, { state: "drawing" });
		let l = await cl(t, n, {
			prompt: c,
			negativePrompt: n.cg.negativePrompt,
			width: n.cg.width,
			height: n.cg.height
		}), d = [];
		await o(t, u, (t) => {
			d = e(t, r(i.floor, i.swipeId), i.slot, {
				imageId: l.id,
				prompt: c,
				seed: l.seed,
				width: l.width,
				height: l.height,
				createdAt: l.createdAt
			});
		}).catch(async (e) => {
			throw await dt(l.id), e;
		});
		for (let e of d) dt(e);
		Eu.delete(s);
	} catch (e) {
		throw Eu.set(s, {
			state: "error",
			message: e?.message ?? String(e)
		}), e;
	}
}
function Nu(e, t) {
	return i(e).cg[r(t.floor, t.swipeId)]?.[t.slot] ?? null;
}
// src/ui/reader-store.ts
function Pu(e, r) {
	let i = /* @__PURE__ */ jr([]), o = /* @__PURE__ */ B(-1), s = /* @__PURE__ */ B(r.layout), c = /* @__PURE__ */ B(!0), l = wc(), u = /* @__PURE__ */ jr(/* @__PURE__ */ new Map()), d = /* @__PURE__ */ B(0), f = $(() => o.value >= 0 ? i.value[o.value] ?? null : null), p = $(() => mu(i.value, o.value)), m = $(() => gu(i.value, o.value) < 0), h = $(() => _u(i.value, o.value) < 0), g = $(() => i.value.slice(0, o.value + 1).filter((e) => e.event.kind !== "scene")), _ = $(() => {
		let e = [];
		for (let t = 0; t <= o.value && t < i.value.length; t++) {
			let n = i.value[t]?.event;
			n && e.push(n);
		}
		return yu(e).slots;
	}), v = $(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= o.value && t < i.value.length; t++) {
			let n = i.value[t]?.event;
			if (n?.kind !== "say" && n?.kind !== "thought") continue;
			let r = e.get(n.character);
			e.set(n.character, {
				mood: n.mood || r?.mood || "",
				outfit: n.outfit || r?.outfit || a(n.character)
			});
		}
		return e;
	});
	function y(e) {
		if (!e) return null;
		let t = v.value.get(e);
		return l.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let b = $(() => l.background(p.value).url);
	function ee(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: u.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function x(t) {
		let n = ee(t);
		if (!n) return null;
		d.value;
		let r = Nu(e, n);
		return {
			target: n,
			url: r ? ju(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: Eu.get(Au(n)) ?? null
		};
	}
	async function te(t) {
		let n = ee(t);
		if (n) try {
			await Mu(e, r, n, xu(i.value, t.index));
		} finally {
			d.value++;
		}
	}
	function ne() {
		let e = gu(i.value, o.value);
		e >= 0 && (o.value = e), c.value = gu(i.value, o.value) < 0;
	}
	function re() {
		let e = _u(i.value, o.value);
		e >= 0 && (o.value = e), c.value = !1;
	}
	function S() {
		o.value = vu(i.value), c.value = !0;
	}
	function ie(t) {
		s.value = t, r.layout = t, w(e);
	}
	async function ae() {
		await l.load(Cc(e));
		let r = await n(e);
		u.value = new Map(r.map((e) => [e.index, e.swipeId])), d.value++;
		let a = r.filter((e) => !e.isSystem).map((e) => t(e.index, e.name, e.isUser, e.text));
		i.value = fu(a), (c.value || o.value >= i.value.length) && (o.value = vu(i.value));
	}
	return {
		steps: i,
		cursor: o,
		layout: s,
		follow: c,
		current: f,
		scene: p,
		slots: _,
		visibleHistory: g,
		atEnd: m,
		atStart: h,
		assets: l,
		looks: v,
		spriteUrl: y,
		backgroundUrl: b,
		cgView: x,
		generateCgAt: te,
		next: ne,
		prev: re,
		jumpToEnd: S,
		setLayout: ie,
		refresh: ae
	};
}
// src/ui/CgSlot.vue?vue&type=script&setup=true&lang.ts
var Fu = ["data-stgal-cg-slot", "data-stgal-cg-state"], Iu = ["src", "title"], Lu = {
	key: 1,
	class: "stgal-cg-status"
}, Ru = /* @__PURE__ */ ji({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ B(""), r = $(() => t.store.cgView(t.step)), i = $(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = $(() => {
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
		return (t, n) => (J(), Y("div", {
			class: Yt(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (J(), Y("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Iu)) : Z("", !0), i.value === "done" ? e.variant === "stage" ? (J(), Y("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: uc(o, ["stop"])
		}, "↻")) : Z("", !0) : (J(), Y("div", Lu, [X("span", null, P(a.value), 1), i.value === "empty" || i.value === "error" ? (J(), Y("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: uc(o, ["stop"])
		}, P(i.value === "error" ? "重试" : "生成插图"), 1)) : Z("", !0)]))], 10, Fu));
	}
}), zu = {
	key: 1,
	class: "stgal-adv-scene"
}, Bu = { class: "stgal-adv-cast" }, Vu = ["data-stgal-actor"], Hu = ["src", "alt"], Uu = { key: 1 }, Wu = {
	key: 0,
	class: "stgal-adv-name"
}, Gu = { class: "stgal-adv-text" }, Ku = {
	key: 1,
	class: "stgal-adv-hint"
}, qu = /* @__PURE__ */ ji({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.current.value), r = $(() => t.store.slots.value), i = $(() => t.store.scene.value), a = $(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), o = $(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}), s = $(() => n.value?.event.kind === "thought"), c = $(() => {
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
		return (t, i) => (J(), Y("div", {
			class: "stgal-adv",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (J(), Y("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: Wt({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Z("", !0),
			l() ? (J(), Y("div", zu, P(l()), 1)) : Z("", !0),
			X("div", Bu, [(J(), Y(K, null, oa(["left", "right"], (t) => (J(), Y(K, { key: t }, [r.value[t] ? (J(), Y("div", {
				key: 0,
				class: Yt(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": c.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(r.value[t])
				}]]),
				"data-stgal-actor": r.value[t]
			}, [e.store.spriteUrl(r.value[t]) ? (J(), Y("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value[t]),
				alt: r.value[t],
				draggable: "false"
			}, null, 8, Hu)) : (J(), Y("span", Uu, P(r.value[t]), 1))], 10, Vu)) : Z("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (J(), ko(Ru, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : Z("", !0),
			n.value?.event.kind === "image" ? Z("", !0) : (J(), Y("div", {
				key: 3,
				class: Yt(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }])
			}, [
				a.value ? (J(), Y("div", Wu, P(a.value), 1)) : Z("", !0),
				X("div", Gu, P(o.value), 1),
				e.store.atEnd.value ? Z("", !0) : (J(), Y("div", Ku, "▼"))
			], 2))
		]));
	}
}), Ju = { class: "stgal-nvl-side stgal-nvl-side-left" }, Yu = ["data-stgal-actor"], Xu = ["src", "alt"], Zu = { key: 1 }, Qu = {
	key: 0,
	class: "stgal-nvl-name"
}, $u = {
	key: 2,
	class: "stgal-nvl-text"
}, ed = { class: "stgal-nvl-side stgal-nvl-side-right" }, td = ["data-stgal-actor"], nd = ["src", "alt"], rd = { key: 1 }, id = /* @__PURE__ */ ji({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.slots.value), r = $(() => t.store.visibleHistory.value), i = $(() => t.store.current.value), a = $(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = /* @__PURE__ */ B(null);
		bi(() => t.store.cursor.value, async () => {
			await ei(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (J(), Y("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (J(), Y("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: Wt({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Z("", !0),
			X("div", Ju, [n.value.left ? (J(), Y("div", {
				key: 0,
				class: Yt(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (J(), Y("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, Xu)) : (J(), Y("span", Zu, P(n.value.left), 1))], 10, Yu)) : Z("", !0)]),
			X("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(J(!0), Y(K, null, oa(r.value, (t) => (J(), Y("div", {
				key: t.index,
				class: Yt(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (J(), Y("span", Qu, P(s(t)), 1)) : Z("", !0), t.event.kind === "image" ? (J(), ko(Ru, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : (J(), Y("span", $u, P(c(t)), 1))], 2))), 128))], 512),
			X("div", ed, [n.value.right ? (J(), Y("div", {
				key: 0,
				class: Yt(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (J(), Y("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, nd)) : (J(), Y("span", rd, P(n.value.right), 1))], 10, td)) : Z("", !0)])
		]));
	}
}), ad = { class: "stgal-log" }, od = ["onClick"], sd = {
	key: 0,
	class: "stgal-log-name"
}, cd = {
	key: 2,
	class: "stgal-log-text"
}, ld = /* @__PURE__ */ ji({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.steps.value.filter(pu));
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
		return (t, o) => (J(), Y("div", ad, [(J(!0), Y(K, null, oa(n.value, (t) => (J(), Y("div", {
			key: t.index,
			class: Yt(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (J(), Y("span", sd, P(r(t)), 1)) : Z("", !0), t.event.kind === "image" ? (J(), ko(Ru, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : (J(), Y("span", cd, P(i(t)), 1))], 10, od))), 128))]));
	}
}), ud = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, dd = { class: "stgal-stage" }, fd = { class: "stgal-stage-bar" }, pd = { class: "stgal-layout-switch" }, md = ["data-stgal-layout", "onClick"], hd = { class: "stgal-stage-controls" }, gd = ["disabled"], _d = ["disabled"], vd = ["disabled"], yd = { class: "stgal-stage-body" }, bd = {
	key: 0,
	class: "stgal-empty"
}, xd = /* @__PURE__ */ ji({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Pu(n.host, n.settings), a = [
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
		], o = $(() => {
			switch (i.layout.value) {
				case "nvl": return id;
				case "log": return ld;
				default: return qu;
			}
		});
		function c(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let l = null;
		return Ki(() => {
			i.refresh(), l = s(n.host, () => void i.refresh()), document.addEventListener("keydown", c);
		}), Yi(() => {
			l?.(), document.removeEventListener("keydown", c);
		}), (e, t) => (J(), Y("div", ud, [X("div", dd, [X("header", fd, [
			t[4] ||= X("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			X("nav", pd, [(J(), Y(K, null, oa(a, (e) => X("button", {
				key: e.kind,
				type: "button",
				class: Yt(["stgal-layout-btn", { "stgal-layout-btn-active": V(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => V(i).setLayout(e.kind)
			}, P(e.label), 11, md)), 64))]),
			X("div", hd, [
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: V(i).atStart.value,
					onClick: t[0] ||= (e) => V(i).prev()
				}, "⟨", 8, gd),
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: V(i).atEnd.value,
					onClick: t[1] ||= (e) => V(i).next()
				}, "⟩", 8, _d),
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: V(i).atEnd.value,
					onClick: t[2] ||= (e) => V(i).jumpToEnd()
				}, "⇥", 8, vd),
				X("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), X("main", yd, [(J(), ko(ra(o.value), { store: V(i) }, null, 8, ["store"])), V(i).steps.value.length ? Z("", !0) : (J(), Y("div", bd, "当前聊天没有可演出的内容。"))])])]));
	}
}), Sd = "stgal-root", Cd = null;
function wd(e, t) {
	if (document.getElementById(Sd)) return;
	let n = document.createElement("div");
	n.id = Sd, document.body.appendChild(n), Cd = mc(xd, {
		host: e,
		settings: t,
		onClose: () => Td()
	}), Cd.mount(n);
}
function Td() {
	Cd &&= (Cd.unmount(), null), document.getElementById(Sd)?.remove();
}
// src/cg/auto.ts
var Ed = !1;
async function Dd(e, r) {
	if (Ed) return 0;
	Ed = !0;
	let i = 0;
	try {
		let a = (await n(e)).filter((e) => !e.isSystem), o = a[a.length - 1];
		if (!o || o.isUser) return 0;
		let s = fu(a.map((e) => t(e.index, e.name, e.isUser, e.text)));
		for (let t of s) {
			if (t.floor !== o.index || t.event.kind !== "image") continue;
			let n = {
				floor: o.index,
				swipeId: o.swipeId,
				slot: t.event.ref
			};
			if (!Nu(e, n)) try {
				await Mu(e, r, n, xu(s, t.index)), i++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Ed = !1;
	}
	return i;
}
function Od(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.cg.auto && Dd(e, t);
	});
}
// src/main.ts
async function kd() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = c();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = Te(e);
	_(t.theme), el(e, t);
	let n = {
		openReader: () => wd(e, t),
		closeReader: () => Td()
	};
	ze(e, t, n), su(e, t, n), Fc(e, t), Od(e, t), Le(), await Ie({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Ad() {
	kd();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Ad) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Ad, { once: !0 }) : Ad();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
