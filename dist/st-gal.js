import { $ as e, B as t, F as n, G as r, H as i, L as a, O as o, P as s, Q as c, U as l, V as u, W as d, X as f, Z as p, _ as m, et as h, g, it as _, nt as v, ot as y, q as b, r as x, rt as S, tt as C, x as ee } from "./modules/character-hook.js";
import { _ as te, a as w, c as ne, d as T, f as re, g as E, h as D, i as O, l as ie, m as ae, n as k, o as A, p as oe, r as j, s as M, t as N, u as se, v as ce, y as P } from "./modules/runtime-core.esm-bundler.js";
import { a as le, i as ue, l as de, n as fe, o as pe, r as me, t as he } from "./modules/events.js";
// src/host/context.ts
function ge() {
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
var F = {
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
function _e() {
	return {
		preset: "night",
		accent: "",
		fontScale: 1,
		dialogOpacity: .88,
		spriteHeight: 78,
		customCss: ""
	};
}
var ve = (e, t, n, r) => {
	let i = Number(e);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
};
function ye(e) {
	let t = _e();
	if (!e || typeof e != "object") return t;
	let n = e;
	return {
		preset: typeof n.preset == "string" && n.preset in F ? n.preset : t.preset,
		accent: typeof n.accent == "string" && /^#[0-9a-f]{6}$/i.test(n.accent) ? n.accent.toLowerCase() : "",
		fontScale: ve(n.fontScale, .8, 1.6, t.fontScale),
		dialogOpacity: ve(n.dialogOpacity, .3, 1, t.dialogOpacity),
		spriteHeight: Math.round(ve(n.spriteHeight, 50, 95, t.spriteHeight)),
		customCss: typeof n.customCss == "string" ? n.customCss.slice(0, 5e4) : ""
	};
}
function be(e) {
	let t = parseInt(e.slice(1), 16);
	return [
		t >> 16 & 255,
		t >> 8 & 255,
		t & 255
	];
}
function xe(e) {
	let t = F[e.preset], n = e.accent || t.accent, [r, i, a] = be(n), o = t.light ? "0, 0, 0" : "255, 255, 255", [s, c, l] = t.dialog;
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
function Se(e) {
	return `#stgal-root {\n${Object.entries(xe(e)).map(([e, t]) => `    ${e}: ${t};`).join("\n")}\n}`;
}
function Ce(e, t) {
	let n = document.getElementById(e);
	n || (n = document.createElement("style"), n.id = e, document.head.appendChild(n)), n.textContent !== t && (n.textContent = t);
}
function we(e) {
	Ce("stgal-theme", Se(e)), Ce("stgal-user-css", e.customCss);
}
// src/assets/zip.ts
function Te(e) {
	return e.length >= 4 && e[0] === 80 && e[1] === 75 && e[2] === 3 && e[3] === 4;
}
function Ee(e) {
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
var I = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e, this.name = "DrawError";
	}
};
function De() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
// src/draw/nai.ts
function Oe() {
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
var ke = (e, t) => fetch(e, {
	method: "POST",
	headers: t.headers,
	body: t.body,
	signal: t.signal
}), Ae = (e) => /nai-diffusion-4/.test(e);
function je(e, t, n) {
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
	if (Ae(e.model)) {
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
	return n && t.baseImage ? (i.image = n, i.strength = Me(t.baseImage.strength, .01, 1), i.noise = Me(t.baseImage.noise, 0, 1), i.extra_noise_seed = t.seed, {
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
var Me = (e, t, n) => Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : t;
async function Ne(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "";
	for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
	return btoa(n);
}
function Pe(e) {
	if (Te(e)) {
		let t = Ee(e).find((e) => /\.(png|jpe?g|webp)$/i.test(e.name));
		if (!t) throw new I("invalid_result", "出图响应的压缩包里没有图片");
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
	throw new I("invalid_result", "出图响应不是图片");
}
async function Fe(e) {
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
	return new I(n, `NAI 出图失败（HTTP ${e.status}）${t ? `：${t}` : ""}${r}`);
}
function Ie(e, t = ke, n = () => null, r = () => "酒馆里可改用「小白X」通道。") {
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
			let i = e(), a = `${i.endpoint.replace(/\/+$/, "")}/ai/generate-image`, o, s = n.baseImage ? await Ne(n.baseImage.blob) : void 0;
			try {
				o = await t(a, {
					headers: {
						Authorization: `Bearer ${i.key}`,
						"Content-Type": "application/json"
					},
					body: JSON.stringify(je(i, n, s)),
					signal: n.signal
				});
			} catch (e) {
				throw e?.name === "AbortError" ? new I("aborted", "已取消") : e instanceof I ? e : new I("network", `无法连接 ${new URL(a).host}：浏览器直连需要该端点开放跨域（CORS）。${r()}`);
			}
			if (!o.ok) throw await Fe(o);
			let c = Pe(new Uint8Array(await o.arrayBuffer()));
			return new Blob([c.bytes], { type: c.mime });
		}
	};
}
// src/assets/mood-groups.ts
var Le = [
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
], Re = new Map(Le.map((e) => [e.label, e])), ze = Le.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function Be(e) {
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
function Ve(e, t) {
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
function He(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : ze;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function Ue(e) {
	if (!e) return [];
	let t = Re.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/studio/dna.ts
var We = {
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
}, Ge = ze.map((e) => e.label).filter((e) => e in We), Ke = [
	"平和",
	"喜悦",
	"害羞",
	"愤怒",
	"悲伤",
	"惊讶",
	"思考",
	"默认"
], qe = "solo, standing, cowboy shot, looking at viewer, simple background, white background", Je = (e) => e.split(/[,，\n]/).map((e) => e.trim()).filter(Boolean);
function Ye(e, t) {
	let n = [
		...Je(e.appearance),
		...Je(We[t] ?? t),
		...Je(qe)
	];
	return [...new Set(n)].join(", ");
}
function Xe(e, t) {
	return t <= 0 ? e : (e + t * 7919) % 0xffffffff;
}
function Ze(e = "") {
	return {
		name: e,
		appearance: "1girl, ",
		negativePrompt: "lowres, bad anatomy, bad hands, text, watermark, multiple views, cropped",
		seed: Math.floor(Math.random() * 0xffffffff),
		width: 832,
		height: 1216
	};
}
function Qe(e) {
	let t = e && typeof e == "object" ? e : null, n = typeof t?.name == "string" ? t.name.trim() : "";
	if (!t || !n) return null;
	let r = Ze(n), i = (e, t, n, r) => {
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
var $e = "stgal";
function et() {
	return {
		version: 1,
		entry: { wand: !0 },
		layout: "adv",
		modules: {},
		prompt: {
			enabled: !0,
			depth: 1
		},
		theme: _e(),
		draw: {
			channel: "auto",
			width: 832,
			height: 1216,
			nai: Oe()
		},
		cg: {
			auto: !1,
			width: 1216,
			height: 832,
			negativePrompt: it
		},
		studio: {
			dna: [],
			moods: [...Ke],
			cutout: !0,
			tolerance: 40,
			strength: .5
		}
	};
}
function tt(e) {
	let t = e.ctx().extensionSettings, n = nt(t.stgal ?? {});
	return t[$e] = n, n;
}
function nt(e) {
	let t = et();
	return !e || typeof e != "object" ? t : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: lt(e.prompt),
		theme: ye(e.theme),
		draw: ct(e.draw),
		cg: at(e.cg),
		studio: rt(e.studio)
	};
}
function rt(e) {
	let t = e && typeof e == "object" ? e : {}, n = [];
	for (let e of Array.isArray(t.dna) ? t.dna : []) {
		let t = Qe(e);
		t && !n.some((e) => e.name === t.name) && n.push(t);
	}
	let r = Array.isArray(t.moods) ? t.moods.filter((e) => typeof e == "string" && Ge.includes(e)) : [...Ke], i = Math.round(Number(t.tolerance)), a = Math.round(Number(t.strength) * 100) / 100;
	return {
		dna: n,
		moods: r.length ? [...new Set(r)] : [...Ke],
		cutout: t.cutout !== !1,
		tolerance: Number.isFinite(i) && i >= 0 && i <= 160 ? i : 40,
		strength: Number.isFinite(a) && a >= .1 && a <= .9 ? a : .5
	};
}
var it = "lowres, bad anatomy, bad hands, text, watermark, signature";
function at(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		auto: t.auto === !0,
		width: st(t.width, 1216),
		height: st(t.height, 832),
		negativePrompt: typeof t.negativePrompt == "string" ? t.negativePrompt.slice(0, 2e3) : it
	};
}
var ot = [
	"auto",
	"xiaobaix",
	"nai"
];
function st(e, t) {
	let n = Math.round(Number(e) / 64) * 64;
	return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : t;
}
function ct(e) {
	let t = e && typeof e == "object" ? e : {}, n = t.nai && typeof t.nai == "object" ? t.nai : {}, r = Oe(), i = (e, t) => typeof e == "string" && e.trim() ? e.trim() : t, a = (e, t, n, r) => {
		let i = Number(e);
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	};
	return {
		channel: ot.includes(t.channel) ? t.channel : "auto",
		width: st(t.width, 832),
		height: st(t.height, 1216),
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
function lt(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.depth);
	return {
		enabled: t.enabled !== !1,
		depth: Number.isInteger(n) && n >= 0 && n <= 100 ? n : 1
	};
}
function L(e) {
	e.ctx().saveSettingsDebounced();
}
// src/modules/registry.ts
var ut = /* @__PURE__ */ new Map();
function dt(e, t) {
	ut.has(e) || ut.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function ft(e) {
	for (let t of ut.values()) {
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
function pt() {
	dt("hello", () => import("./modules/hello.js")), dt("state", () => import("./modules/state.js"));
}
// src/ui/wand-entry.ts
var mt = "stgal-wand-entry";
function ht(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(mt)) return;
	let i = document.createElement("div");
	i.id = mt, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), gt(t);
}
function gt(e) {
	let t = document.getElementById(mt);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var _t = "igs-character-card", R = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function vt(e) {
	let t = R(e), n = {};
	for (let [e, r] of Object.entries(R(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(R(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(R(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(R(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(R(n))) {
			let n = {};
			for (let [e, t] of Object.entries(R(R(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(R(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function yt(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var bt = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function xt(e, t) {
	let n = [];
	for (let r of Object.values(R(e))) {
		let e = R(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = R(e.files), o = null;
		for (let n of bt) {
			let r = R(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = yt(e[n]);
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
function St(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${_t} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: vt(n.library),
		images: xt(n.images, i),
		moodGroups: Be(n.moodGroups),
		timeGroups: Be(n.timeGroups),
		weatherGroups: Be(n.weatherGroups),
		spriteLayouts: R(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Ct(e) {
	return St(Ee(e));
}
function wt(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/store.ts
var Tt = "stgal-assets", Et = 2, Dt = null;
function z() {
	return Dt || (Dt = new Promise((e, t) => {
		let n = indexedDB.open(Tt, Et);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images"), e.objectStoreNames.contains("generated") || e.createObjectStore("generated", { keyPath: "id" }).createIndex("chatId", "chatId");
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
			Dt = null, t(n.error);
		};
	}), Dt);
}
function B(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function V(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var H = (e, t) => `${e}\u0000${t}`;
async function Ot(e) {
	let t = await z(), n = await kt(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
	for (let t of n?.imageIds ?? []) i.delete(H(e.characterName, t));
	let a = 0;
	for (let t of e.images) a += t.bytes.byteLength, i.put(new Blob([t.bytes], { type: t.mime }), H(e.characterName, t.id));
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
	return r.objectStore("packs").put(o), await B(r), o;
}
async function kt(e) {
	return await V((await z()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function At() {
	return await V((await z()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function jt(e) {
	let t = await kt(e);
	if (!t) return;
	let n = (await z()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(H(e, n));
	n.objectStore("packs").delete(e), await B(n);
}
async function Mt(e, t) {
	return await V((await z()).transaction("images", "readonly").objectStore("images").get(H(e, t))) ?? null;
}
var Nt = "studio-";
async function Pt(e, t, n) {
	let r = (await z()).transaction(["packs", "images"], "readwrite"), i = r.objectStore("packs"), a = r.objectStore("images"), o = await V(i.get(e)) ?? null ?? {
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
		i?.startsWith("studio-") && (a.delete(H(e, i)), c.delete(i));
		let u = `${Nt}${l}-${t}`;
		a.put(r.blob, H(e, u)), c.add(u), s[r.mood] = `igs-gen:${u}`, o.bytes += r.blob.size;
	}
	return o.library = {
		...o.library,
		characters: {
			...o.library.characters,
			[t]: s
		}
	}, o.imageIds = [...c], o.importedAt = Date.now(), i.put(o), await B(r), o;
}
async function Ft(e) {
	let t = (await z()).transaction("generated", "readwrite");
	t.objectStore("generated").put(e), await B(t);
}
async function It(e) {
	return await V((await z()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function Lt(e) {
	let t = (await z()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await B(t);
}
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var Rt = void 0, zt = typeof window < "u" && window.trustedTypes;
if (zt) try {
	Rt = /* @__PURE__ */ zt.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Bt = Rt ? (e) => Rt.createHTML(e) : (e) => e, Vt = "http://www.w3.org/2000/svg", Ht = "http://www.w3.org/1998/Math/MathML", U = typeof document < "u" ? document : null, Ut = U && /* @__PURE__ */ U.createElement("template"), Wt = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? U.createElementNS(Vt, e) : t === "mathml" ? U.createElementNS(Ht, e) : n ? U.createElement(e, { is: n }) : U.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => U.createTextNode(e),
	createComment: (e) => U.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => U.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Ut.innerHTML = Bt(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ut.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Gt = /* @__PURE__ */ Symbol("_vtc");
function Kt(e, t, n) {
	let r = e[Gt];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var qt = /* @__PURE__ */ Symbol("_vod"), Jt = /* @__PURE__ */ Symbol("_vsh"), Yt = /* @__PURE__ */ Symbol(""), Xt = /(?:^|;)\s*display\s*:/;
function Zt(e, t, n) {
	let r = e.style, i = c(n), a = !1;
	if (n && !i) {
		if (t) {
			if (c(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? W(r, t, "");
			}
			else for (let e in t) n[e] ?? W(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? W(r, i, "") : nn(e, i, !c(t) && t ? t[i] : void 0, o) || W(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Yt];
			e && (n += ";" + e), r.cssText = n, a = Xt.test(n);
		}
	} else t && e.removeAttribute("style");
	qt in e && (i && t === n || (e[qt] = a ? r.display : ""), e[Jt] && (r.display = "none"));
}
var Qt = /\s*!important$/;
function W(e, n, r) {
	if (l(r)) r.forEach((t) => W(e, n, t));
	else if (r ??= "", n.startsWith("--")) Qt.test(r) ? e.setProperty(n, r.replace(Qt, ""), "important") : e.setProperty(n, r);
	else {
		let i = tn(e, n);
		Qt.test(r) ? e.setProperty(t(i), r.replace(Qt, ""), "important") : e[i] = r;
	}
}
var $t = [
	"Webkit",
	"Moz",
	"ms"
], en = {};
function tn(e, t) {
	let r = en[t];
	if (r) return r;
	let i = s(t);
	if (i !== "filter" && i in e) return en[t] = i;
	i = n(i);
	for (let n = 0; n < $t.length; n++) {
		let r = $t[n] + i;
		if (r in e) return en[t] = r;
	}
	return t;
}
function nn(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && c(r) && n === r;
}
var rn = "http://www.w3.org/1999/xlink";
function an(t, n, r, i, a, o = p(n)) {
	i && n.startsWith("xlink:") ? r == null ? t.removeAttributeNS(rn, n.slice(6, n.length)) : t.setAttributeNS(rn, n, r) : r == null || o && !u(r) ? t.removeAttribute(n) : t.setAttribute(n, o ? "" : e(r) ? String(r) : r);
}
function on(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Bt(n) : n);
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
		r === "boolean" ? n = u(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function G(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function sn(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var cn = /* @__PURE__ */ Symbol("_vei");
function ln(e, t, n, r, i = null) {
	let a = e[cn] || (e[cn] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = fn(t);
		r ? G(e, n, a[t] = gn(r, i), s) : o && (sn(e, n, o, s), a[t] = void 0);
	}
}
var un = /(Once|Passive|Capture)$/, dn = /^on:?(?:Once|Passive|Capture)$/;
function fn(e) {
	let n, r;
	for (; (r = e.match(un)) && !dn.test(e);) n ||= {}, e = e.slice(0, e.length - r[1].length), n[r[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : t(e.slice(2)), n];
}
var pn = 0, mn = /* @__PURE__ */ Promise.resolve(), hn = () => pn ||= (mn.then(() => pn = 0), Date.now());
function gn(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (l(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && k(e, t, 5, a);
			}
		} else k(r, t, 5, [e]);
	};
	return n.value = e, n.attached = hn(), n;
}
var _n = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, vn = (e, t, n, i, a, o) => {
	let l = a === "svg";
	t === "class" ? Kt(e, i, l) : t === "style" ? Zt(e, n, i) : b(t) ? r(t) || ln(e, t, n, i, o) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : yn(e, t, i, l)) ? (on(e, t, i), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || an(e, t, i, l, o, t !== "value")) : e._isVueCE && (bn(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !c(i))) ? on(e, s(t), i, o, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), an(e, t, i, l));
};
function yn(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && _n(t) && d(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return _n(t) && c(n) ? !1 : t in e;
}
function bn(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = s(t);
	return Array.isArray(n) ? n.some((e) => s(e) === r) : Object.keys(n).some((e) => s(e) === r);
}
var xn = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return l(t) ? (e) => i(t, e) : t;
};
function Sn(e) {
	e.target.composing = !0;
}
function Cn(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var K = /* @__PURE__ */ Symbol("_assign"), wn = /* @__PURE__ */ Symbol("_initialValue");
function Tn(e, t, n) {
	return t && (e = e.trim()), n && (e = v(e)), e;
}
var q = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[wn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[wn] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[K] = xn(i);
		let a = r || i.props && i.props.type === "number";
		G(e, t ? "change" : "input", (t) => {
			t.target.composing || e[K](Tn(e.value, n, a));
		}), (n || a) && G(e, "change", () => {
			e.value = Tn(e.value, n, a);
		}), t || (G(e, "compositionstart", Sn), G(e, "compositionend", Cn), G(e, "change", Cn));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[wn];
		delete e[wn], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[K](Tn(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[K] = xn(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? v(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, En = {
	deep: !0,
	created(e, t, n) {
		e[K] = xn(n), G(e, "change", () => {
			let t = e._modelValue, n = On(e), r = e.checked, i = e[K];
			if (l(t)) {
				let e = C(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (f(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(kn(e, r));
		});
	},
	mounted: Dn,
	beforeUpdate(e, t, n) {
		e[K] = xn(n), Dn(e, t, n);
	}
};
function Dn(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (l(t)) i = C(t, r.props.value) > -1;
	else if (f(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = h(t, kn(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
function On(e) {
	return "_value" in e ? e._value : e.value;
}
function kn(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var An = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], jn = {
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
	exact: (e, t) => An.some((n) => e[`${n}Key`] && !t.includes(n))
}, Mn = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = jn[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Nn = /* @__PURE__ */ a({ patchProp: vn }, Wt), Pn;
function Fn() {
	return Pn ||= ne(Nn);
}
var In = ((...e) => {
	let t = Fn().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Rn(e);
		if (!r) return;
		let i = t._component;
		d(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Ln(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Ln(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Rn(e) {
	return c(e) ? document.querySelector(e) : e;
}
// src/assets/match.ts
function zn(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Bn(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = He(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of Ue(a)) if (e[t]) return {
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
function Vn(e, t, n, r, i = "") {
	let a = zn(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Bn(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Bn(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function Hn(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = He(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function Un(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Wn(e, t, n) {
	let r = Un(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = Hn(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = Hn(r.weathers, n.weather, t.weatherGroups);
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
function Gn(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Kn() {
	let e = m([]), t = m(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = Ve(t, i.moodGroups), n = Ve(n, i.timeGroups), r = Ve(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await kt(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = wt(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), Mt(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = Vn(i.library, a, t, n, r);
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
			let e = Wn(r.library, n, t);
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
var qn = "ST-GaL", Jn = 1, Yn = 0, Xn = 40, Zn = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function J(e) {
	return e.length > Xn ? `${e.slice(0, Xn).join("、")}等` : e.join("、");
}
function Qn(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${J(o)}）`), i.length && (s += `：表情 ${J(i)}`), a.length && (s += `；服装 ${J(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${J(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${J(n)}`), r.join("\n");
}
function $n(e) {
	let t = Qn(e);
	return t ? `${Zn}\n${t}` : Zn;
}
function er(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? $n(n) : "";
	r.setExtensionPrompt(qn, i, Jn, t.prompt.depth, !1, Yn);
}
// src/prompt/sync.ts
async function Y(e, t) {
	let n = [];
	for (let t of Gn(e)) try {
		let e = await kt(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	er(e, t, n);
}
function tr(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Y(e, t)), Y(e, t);
}
// src/ui/theme-panel.ts
function nr(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function rr(e) {
	let t = e.theme, n = t.accent || F[t.preset].accent;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>主题</span>
            <select class="text_pole" data-stgal-theme="preset">${Object.keys(F).map((e) => `<option value="${e}" ${e === t.preset ? "selected" : ""}>${F[e].label}</option>`).join("")}</select>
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${nr(t.customCss)}</textarea>
        </details>
    `;
}
function ir(e, t, n) {
	let r = (e) => {
		n.theme = ye({
			...n.theme,
			...e
		}), we(n.theme), L(t);
	}, i = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), a = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, o = i("accent");
	i("preset").addEventListener("change", (e) => {
		r({ preset: e.target.value }), n.theme.accent || (o.value = F[n.theme.preset].accent);
	}), o.addEventListener("input", () => r({ accent: o.value })), i("accent-reset").addEventListener("click", () => {
		r({ accent: "" }), o.value = F[n.theme.preset].accent;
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
async function ar(e, t) {
	if (t !== "auto") {
		let n = e.find((e) => e.id === t);
		if (!n) throw new I("unavailable", `未知的出图通道：${t}`);
		let r = await n.status();
		if (!r.ok) throw new I("unavailable", `${n.label}不可用：${r.reason ?? "未知原因"}`);
		return n;
	}
	let n = [];
	for (let t of e) {
		let e = await t.status();
		if (e.ok) return t;
		n.push(`${t.label}：${e.reason ?? "不可用"}`);
	}
	throw new I("unavailable", `没有可用的出图通道（${n.join("；")}）`);
}
function or(e, t) {
	let n = Promise.resolve(), r = 0;
	function i(i) {
		r++;
		let a = async () => {
			if (i.signal?.aborted) throw new I("aborted", "已取消");
			let n = await ar(e, t());
			if (i.baseImage && !n.img2img) throw new I("unavailable", `${n.label}不支持图生图`);
			let r = i.seed ?? De();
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
function sr() {
	let e = globalThis.xiaobaixDraw;
	return e && typeof e.generate == "function" ? e : null;
}
var cr = {
	disabled: "unavailable",
	not_configured: "unavailable",
	aborted: "aborted",
	invalid_result: "invalid_result",
	provider_error: "provider"
};
function lr() {
	return {
		id: "xiaobaix",
		label: "小白X",
		img2img: !1,
		async status() {
			let e = sr();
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
			let t = sr();
			if (!t) throw new I("unavailable", "未安装或未启用小白X");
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
				if (!(r instanceof Blob)) throw new I("invalid_result", "小白X 没有返回图片");
				return r;
			} catch (e) {
				if (e instanceof I) throw e;
				let t = e;
				throw new I(cr[t.code ?? ""] ?? "provider", `小白X：${t.message ?? String(e)}`);
			}
		}
	};
}
// src/draw/server.ts
var ur = "/api/plugins/stgal";
function dr(e) {
	let t = e.ctx();
	return {
		...typeof t.getRequestHeaders == "function" ? t.getRequestHeaders() : {},
		"Content-Type": "application/json"
	};
}
function fr(e) {
	return (Array.isArray(e) ? e : []).filter((e) => typeof e?.host == "string").map((e) => ({
		host: String(e.host).toLowerCase(),
		insecure: e.insecure === !0,
		allowHttp: e.allowHttp === !0
	}));
}
async function pr(e) {
	if (e.kind !== "sillytavern") return null;
	try {
		let t = await fetch(`${ur}/status`, { headers: dr(e) });
		if (!t.ok || !(t.headers.get("content-type") ?? "").includes("json")) return null;
		let n = await t.json();
		return n?.ok ? {
			version: String(n.version ?? ""),
			sites: fr(n.sites)
		} : null;
	} catch {
		return null;
	}
}
function mr(e, t) {
	let n;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	let r = e.sites.find((e) => e.host === n.host.toLowerCase());
	return !!(r && (n.protocol === "https:" || n.protocol === "http:" && r.allowHttp));
}
function hr(e) {
	return async (t, n) => {
		let r = await fetch(`${ur}/forward`, {
			method: "POST",
			headers: dr(e),
			body: JSON.stringify({
				url: t,
				method: "POST",
				headers: n.headers,
				bodyText: n.body
			}),
			signal: n.signal
		}), i = r.headers.get("x-stgal-error");
		if (i) throw new I("network", `stgal-server：${decodeURIComponent(i)}`);
		return r;
	};
}
async function gr(e, t) {
	let n = await fetch(`${ur}/sites`, {
		method: "PUT",
		headers: dr(e),
		body: JSON.stringify({ sites: t })
	}), r = n.headers.get("x-stgal-error");
	if (!n.ok) throw Error(r ? decodeURIComponent(r) : `HTTP ${n.status}`);
	return fr((await n.json()).sites);
}
// src/draw/runtime.ts
var _r = [], vr = null, X = null;
function yr(e, t) {
	let n = hr(e), r = Ie(() => t.draw.nai, (e, t) => (X ? n : ke)(e, t), (e) => X && !mr(X, e.endpoint) ? `${br(e.endpoint)} 未加入 stgal-server 转发白名单` : null, () => e.kind === "sillytavern" ? "可改用「小白X」通道，或安装 stgal-server 插件转发。" : "酒馆里可改用「小白X」通道。");
	return _r = [lr(), r], vr = or(_r, () => t.draw.channel), xr(e), vr;
}
function br(e) {
	try {
		return new URL(e).host;
	} catch {
		return e;
	}
}
async function xr(e) {
	return X = await pr(e), X;
}
function Sr() {
	return X;
}
function Cr() {
	return _r;
}
async function wr(e) {
	try {
		return await ar(_r, e.draw.channel);
	} catch {
		return null;
	}
}
function Tr() {
	if (!vr) throw Error("出图服务未初始化");
	return vr;
}
function Er(e, t) {
	return Tr().generate({
		...t,
		width: t.width ?? e.draw.width,
		height: t.height ?? e.draw.height
	});
}
async function Dr(e, t, n, r = {}) {
	let i = await Er(t, n), a = {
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
	return await Ft(c), c;
}
// src/ui/draw-panel.ts
function Z(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Or(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Z(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Z(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Z(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Z(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function kr(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Cr()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Z(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Sr();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = mr(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${Z(e.version)} 可用 · 白名单 ${Z(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Sr();
		if (!r || !i) return;
		let s = "";
		try {
			s = new URL(n.draw.nai.endpoint).host.toLowerCase();
		} catch {
			return;
		}
		r.disabled = !0;
		try {
			await gr(t, [...i.sites.filter((e) => e.host !== s), {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await xr(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${Z(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = nt({
			...n,
			draw: n.draw
		}).draw, L(t), o();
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
			let r = await Dr(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Lt(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Z(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), xr(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = nt({
			...n,
			cg: n.cg
		}).cg, L(t);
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
var Ar = {
	tolerance: 40,
	feather: !0
};
function jr(e, t, n) {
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
function Mr(e, t, n, r = Ar) {
	let [i, a, o] = jr(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function Nr(e, t = Ar) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Mr(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function Pr(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function Fr(e, t, n, r, i, a, o) {
	let s = Ye(t, n), c = await Er(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: Xe(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await Nr(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var Ir = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Lr = { class: "stgal-studio-head" }, Rr = { class: "stgal-studio-card" }, zr = { class: "stgal-studio-form" }, Br = { class: "stgal-studio-row" }, Vr = ["value"], Hr = ["value"], Ur = { class: "stgal-studio-row" }, Wr = { class: "stgal-studio-row stgal-studio-row-top" }, Gr = { class: "stgal-studio-row" }, Kr = { class: "stgal-studio-row" }, qr = ["disabled"], Jr = { class: "stgal-studio-row" }, Yr = ["disabled"], Xr = { class: "stgal-studio-moods" }, Zr = ["value"], Qr = { class: "stgal-studio-actions" }, $r = ["disabled"], ei = ["disabled"], ti = ["disabled"], ni = { "data-stgal-studio-mode": "" }, ri = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, ii = { class: "stgal-studio-grid" }, ai = ["data-stgal-studio-cell", "data-stgal-studio-state"], oi = { class: "stgal-studio-thumb" }, si = ["src", "alt"], ci = { key: 1 }, li = {
	key: 2,
	class: "stgal-studio-error"
}, ui = { key: 3 }, di = { class: "stgal-studio-cell-bar" }, fi = { key: 0 }, pi = ["onUpdate:modelValue"], mi = ["disabled", "onClick"], Q = "平和", hi = /* @__PURE__ */ T({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Gn(n.host)[0] ?? "", a = n.settings.studio, s = m(a.dna[0]?.name ?? ""), c = g(structuredClone(a.dna[0] ?? Ze(""))), l = m([...a.moods]), u = g(/* @__PURE__ */ new Map()), d = m(!1), f = m(""), p = m(null), h = m(""), _ = null, v = (e) => {
			let t = u.get(e);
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
			}, u.set(e, t)), t;
		}, b = j(() => [...u].filter(([, e]) => e.state === "done" && e.keep && e.blob)), x = j(() => !d.value && !!c.name.trim() && !!c.appearance.trim());
		function S() {
			let e = Qe(c);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (s.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), s.value = e.name, a.moods = [...l.value], L(n.host);
		}
		function C() {
			for (let e of u.values()) e.url && URL.revokeObjectURL(e.url);
			u.clear();
		}
		function ee(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(c, structuredClone(t ?? Ze(""))), s.value = t?.name ?? "", C();
		}
		function te() {
			c.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function w() {
			let e = await wr(n.settings);
			p.value = e ? e.img2img : null, h.value = e?.label ?? "";
		}
		let ne = j(() => p.value === null ? "没有可用的出图通道" : p.value ? `图生图差分（${h.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${h.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function T(e) {
			let t = u.get(Q);
			return t?.state === "done" && t.raw && t.key === Pr(e) ? t.raw : null;
		}
		async function re(e, t) {
			let r = v(e);
			r.state = "running", r.error = "";
			try {
				let i = Qe(c);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, s = e !== Q && p.value ? T(i) : null;
				if (e !== Q && p.value && !s) throw Error("请先画底图（平和）");
				let l = s ? {
					blob: s,
					strength: a.strength
				} : void 0, u = await Fr(n.settings, i, e, t, o, _?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: Pr(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function k(e, t) {
			if (x.value) {
				S(), d.value = !0, f.value = "", _ = new AbortController();
				try {
					await w();
					for (let n of e) if (_.signal.aborted || (await re(n, t(n)), n === Q && p.value && v(n).state !== "done")) break;
				} finally {
					d.value = !1, _ = null;
				}
			}
		}
		let se = () => k([Q], () => 0);
		function le() {
			let e = Qe(c), t = l.value.filter((e) => e !== Q && v(e).state !== "done");
			return k(!e || !T(e) || l.value.includes(Q) && v(Q).state !== "done" ? [Q, ...t] : t, () => 0);
		}
		async function ue(e) {
			await k([e], () => v(e).attempt + 1), e === Q && p.value && [...u].some(([e, t]) => e !== Q && t.state === "done") && (f.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let de = () => _?.abort();
		async function fe() {
			if (!d.value && i && b.value.length) {
				S(), d.value = !0;
				try {
					let e = b.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await Pt(i, c.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), f.value = `已写入「${i}」图包：${c.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					f.value = `写入失败：${e?.message ?? e}`;
				} finally {
					d.value = !1;
				}
			}
		}
		return ce(l, () => {
			a.moods = [...l.value], L(n.host);
		}), ae(() => void w()), oe(() => {
			_?.abort(), C();
		}), (t, n) => (D(), M("div", Ir, [
			O("header", Lr, [
				n[15] ||= O("b", null, "立绘工坊", -1),
				O("span", Rr, "写入角色卡：" + y(o(i) || "（未打开角色聊天）"), 1),
				O("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			O("section", zr, [
				O("div", Br, [n[17] ||= O("label", null, "已存角色", -1), O("select", {
					value: s.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => ee(e.target.value)
				}, [n[16] ||= O("option", { value: "" }, "（新角色）", -1), (D(!0), M(N, null, E(o(a).dna, (e) => (D(), M("option", {
					key: e.name,
					value: e.name
				}, y(e.name), 9, Hr))), 128))], 40, Vr)]),
				O("div", Ur, [n[18] ||= O("label", null, "角色名", -1), P(O("input", {
					"onUpdate:modelValue": n[2] ||= (e) => c.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[q, c.name]])]),
				O("div", Wr, [n[19] ||= O("label", null, "外观标签", -1), P(O("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => c.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[q, c.appearance]])]),
				O("div", Gr, [n[20] ||= O("label", null, "负面词", -1), P(O("input", {
					"onUpdate:modelValue": n[4] ||= (e) => c.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[q, c.negativePrompt]])]),
				O("div", Kr, [
					n[21] ||= O("label", null, "尺寸", -1),
					P(O("input", {
						"onUpdate:modelValue": n[5] ||= (e) => c.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						q,
						c.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= O("span", null, "×", -1),
					P(O("input", {
						"onUpdate:modelValue": n[6] ||= (e) => c.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						q,
						c.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= O("label", null, "种子", -1),
					P(O("input", {
						"onUpdate:modelValue": n[7] ||= (e) => c.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						q,
						c.seed,
						void 0,
						{ number: !0 }
					]]),
					O("button", {
						type: "button",
						title: "换一个种子",
						disabled: d.value,
						onClick: te
					}, "🎲", 8, qr)
				]),
				O("div", Jr, [
					O("label", null, [P(O("input", {
						"onUpdate:modelValue": n[8] ||= (e) => o(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => o(L)(e.host)
					}, null, 544), [[En, o(a).cutout]]), n[24] ||= ie(" 抠除纯色背景", -1)]),
					n[25] ||= O("label", null, "容差", -1),
					P(O("input", {
						"onUpdate:modelValue": n[10] ||= (e) => o(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => o(L)(e.host)
					}, null, 544), [[
						q,
						o(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= O("label", null, "差分强度", -1),
					P(O("input", {
						"onUpdate:modelValue": n[12] ||= (e) => o(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: p.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => o(L)(e.host)
					}, null, 40, Yr), [[
						q,
						o(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				O("div", Xr, [(D(!0), M(N, null, E(o(Ge), (e) => (D(), M("label", { key: e }, [P(O("input", {
					"onUpdate:modelValue": n[14] ||= (e) => l.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Zr), [[En, l.value]]), ie(" " + y(e), 1)]))), 128))]),
				O("div", Qr, [
					O("button", {
						type: "button",
						disabled: !x.value,
						"data-stgal-studio-action": "base",
						onClick: se
					}, "试画底图（平和）", 8, $r),
					O("button", {
						type: "button",
						disabled: !x.value,
						"data-stgal-studio-action": "all",
						onClick: le
					}, "批量生成所选表情", 8, ei),
					d.value ? (D(), M("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: de
					}, "停止")) : A("", !0),
					O("button", {
						type: "button",
						disabled: d.value || !o(i) || !b.value.length,
						"data-stgal-studio-action": "commit",
						onClick: fe
					}, " 写入图包（" + y(b.value.length) + "） ", 9, ti)
				]),
				O("small", ni, y(ne.value), 1),
				f.value ? (D(), M("div", ri, y(f.value), 1)) : A("", !0)
			]),
			O("section", ii, [(D(!0), M(N, null, E(l.value, (e) => (D(), M("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": v(e).state
			}, [O("div", oi, [v(e).url ? (D(), M("img", {
				key: 0,
				src: v(e).url,
				alt: e
			}, null, 8, si)) : v(e).state === "running" ? (D(), M("span", ci, "出图中…")) : v(e).state === "error" ? (D(), M("span", li, y(v(e).error), 1)) : (D(), M("span", ui, "未生成"))]), O("div", di, [
				O("b", null, y(e), 1),
				v(e).state === "done" ? (D(), M("label", fi, [P(O("input", {
					"onUpdate:modelValue": (t) => v(e).keep = t,
					type: "checkbox"
				}, null, 8, pi), [[En, v(e).keep]]), n[27] ||= ie(" 保留", -1)])) : A("", !0),
				O("button", {
					type: "button",
					disabled: !x.value,
					title: "换种子重画这一张",
					onClick: (t) => ue(e)
				}, "↻", 8, mi)
			])], 8, ai))), 128))])
		]));
	}
}), gi = "stgal-studio-root", _i = null;
function vi(e, t) {
	if (_i) return;
	let n = document.createElement("div");
	n.id = gi, n.className = "stgal-studio-overlay", document.body.appendChild(n), _i = In(hi, {
		host: e,
		settings: t,
		onClose: yi
	}), _i.mount(n);
}
function yi() {
	_i?.unmount(), _i = null, document.getElementById(gi)?.remove();
}
// src/ui/settings-panel.ts
var bi = "stgal-settings-panel";
function xi(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Si(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Ci(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function wi(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(bi)) return;
	let i = document.createElement("div");
	i.id = bi, i.innerHTML = `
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
                <div data-stgal="theme">${rr(t)}</div>
                <hr>
                <div data-stgal="draw">${Or(t)}</div>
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
		t.entry.wand = n.target.checked, gt(t), L(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, L(e), Y(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), L(e), Y(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("mod-hud").addEventListener("change", (n) => {
		t.modules.hud = n.target.checked, L(e);
	}), a("mod-state").addEventListener("change", (n) => {
		t.modules.state = n.target.checked, L(e), ft({
			host: e,
			settings: t
		});
	}), a("studio").addEventListener("click", () => vi(e, t)), ir(a("theme"), e, t), kr(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			Ei(e, t, a.settings), Ci("success", "设置已导入。"), i.remove(), wi(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			Ci("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				Ci("success", `已导入角色卡「${await Di(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Ci("error", `导入失败：${e.message}`);
			}
			await l(), Y(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await jt(i), await l(), Y(e, t));
	});
	async function l() {
		try {
			let e = await At();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${xi(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Si(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${xi(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${xi(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), Ti && window.removeEventListener("stgal:packs-changed", Ti), Ti = () => {
		l(), Y(e, t);
	}, window.addEventListener("stgal:packs-changed", Ti);
}
var Ti = null;
function Ei(e, t, n) {
	Object.assign(t, nt(n)), L(e), we(t.theme), gt(t), Y(e, t);
}
async function Di(e) {
	let t = Ct(new Uint8Array(await e.arrayBuffer()));
	return await Ot(t), t.characterName;
}
// src/stage/script.ts
var Oi = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function ki(e) {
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
function Ai(e) {
	return e.event.kind !== "scene";
}
function ji(e, t) {
	let n = { ...Oi }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Mi(n, r));
	}
	return n;
}
function Mi(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Ni(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && Ai(t)) return n;
	}
	return -1;
}
function Pi(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && Ai(t)) return n;
	}
	return -1;
}
function Fi(e) {
	return Pi(e, e.length);
}
// src/stage/slots.ts
function Ii(e, t) {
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
function Li(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Ri(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Li(n)) : n.index > t && a.push(Li(n)) : n.floor === r - 1 && n.index < t && i.push(Li(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: ji(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/cg/prompt-writer.ts
var zi = "You write image-generation prompts for anime-style illustrations (NovelAI / Danbooru tags). Output ONE line of comma-separated English tags only: subject count (e.g. 1girl, 2girls), characters' appearance and expressions, action and pose, camera framing, location, time of day, lighting, weather. No sentences, no explanations, no quotes, no markdown. Do not invent characters not present. At most 60 tags.";
function Bi(e) {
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
function Vi(e) {
	let t = String(e ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/```[a-z]*\n?|```/gi, "").trim();
	t = (t.split(/\r?\n/).map((e) => e.trim()).find((e) => e.includes(",")) ?? t.split(/\r?\n/)[0] ?? "").replace(/^(prompt|tags)\s*[:：]\s*/i, "").replace(/^["'“”]+|["'“”]+$/g, "");
	let n = t.split(/[,，]/).map((e) => e.trim()).filter(Boolean);
	return [...new Set(n)].slice(0, 60).join(", ");
}
async function Hi(e, t) {
	let n = e.ctx();
	if (typeof n.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let r = await n.generateRaw({
		systemPrompt: zi,
		prompt: Bi(t),
		responseLength: 300
	}), i = Vi(String(r ?? ""));
	if (!i) throw Error("模型没有写出可用的插图标签");
	return i;
}
// src/cg/service.ts
var $ = g(/* @__PURE__ */ new Map()), Ui = m(0), Wi = /* @__PURE__ */ new Map(), Gi = /* @__PURE__ */ new Set(), Ki = (e) => `${fe(e.floor, e.swipeId)}#${e.slot}`;
function qi(e) {
	return Ui.value, Wi.get(e) || (Gi.has(e) || (Gi.add(e), It(e).then((t) => {
		t && Wi.set(e, URL.createObjectURL(t.blob)), Gi.delete(e), Ui.value++;
	})), null);
}
async function Ji(e, t, n, r) {
	let i = Ki(n), a = $.get(i);
	if (a && a.state !== "error") return;
	let o = e.ctx(), s = String(o.getCurrentChatId?.() ?? "");
	try {
		$.set(i, { state: "writing" });
		let a = await Hi(e, r);
		$.set(i, { state: "drawing" });
		let o = await Dr(e, t, {
			prompt: a,
			negativePrompt: t.cg.negativePrompt,
			width: t.cg.width,
			height: t.cg.height
		}), c = [];
		await le(e, s, (e) => {
			c = me(e, fe(n.floor, n.swipeId), n.slot, {
				imageId: o.id,
				prompt: a,
				seed: o.seed,
				width: o.width,
				height: o.height,
				createdAt: o.createdAt
			});
		}).catch(async (e) => {
			throw await Lt(o.id), e;
		});
		for (let e of c) Lt(e);
		$.delete(i);
	} catch (e) {
		throw $.set(i, {
			state: "error",
			message: e?.message ?? String(e)
		}), e;
	}
}
function Yi(e, t) {
	return ue(e).cg[fe(t.floor, t.swipeId)]?.[t.slot] ?? null;
}
// src/ui/reader-store.ts
function Xi(e, t) {
	let n = ee([]), r = m(-1), i = m(t.layout), a = m(!0), o = Kn(), s = ee(/* @__PURE__ */ new Map()), c = m(0), l = j(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = j(() => ji(n.value, r.value)), d = j(() => Ni(n.value, r.value) < 0), f = j(() => Pi(n.value, r.value) < 0), p = j(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), h = j(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return Ii(e).slots;
	}), g = j(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || x(r.character)
			});
		}
		return e;
	});
	function _(e) {
		if (!e) return null;
		let t = g.value.get(e);
		return o.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let v = j(() => o.background(u.value).url);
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
		let r = Yi(e, n);
		return {
			target: n,
			url: r ? qi(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: $.get(Ki(n)) ?? null
		};
	}
	async function S(r) {
		let i = y(r);
		if (i) try {
			await Ji(e, t, i, Ri(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function C() {
		let e = Ni(n.value, r.value);
		e >= 0 && (r.value = e), a.value = Ni(n.value, r.value) < 0;
	}
	function te() {
		let e = Pi(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function w() {
		r.value = Fi(n.value), a.value = !0;
	}
	function ne(n) {
		i.value = n, t.layout = n, L(e);
	}
	async function T() {
		await o.load(Gn(e));
		let t = await de(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => pe(e.index, e.name, e.isUser, e.text));
		n.value = ki(i), (a.value || r.value >= n.value.length) && (r.value = Fi(n.value));
	}
	return {
		steps: n,
		cursor: r,
		layout: i,
		follow: a,
		current: l,
		scene: u,
		slots: h,
		visibleHistory: p,
		atEnd: d,
		atStart: f,
		assets: o,
		looks: g,
		spriteUrl: _,
		backgroundUrl: v,
		cgView: b,
		generateCgAt: S,
		next: C,
		prev: te,
		jumpToEnd: w,
		setLayout: ne,
		refresh: T
	};
}
// src/ui/CgSlot.vue?vue&type=script&setup=true&lang.ts
var Zi = ["data-stgal-cg-slot", "data-stgal-cg-state"], Qi = ["src", "title"], $i = {
	key: 1,
	class: "stgal-cg-status"
}, ea = /* @__PURE__ */ T({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = m(""), r = j(() => t.store.cgView(t.step)), i = j(() => {
			let e = r.value;
			return e ? e.job && e.job.state !== "error" ? e.job.state : e.url ? "done" : e.job?.state === "error" ? "error" : "empty" : "empty";
		}), a = j(() => {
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
		return (t, n) => (D(), M("div", {
			class: S(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (D(), M("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Qi)) : A("", !0), i.value === "done" ? e.variant === "stage" ? (D(), M("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: Mn(o, ["stop"])
		}, "↻")) : A("", !0) : (D(), M("div", $i, [O("span", null, y(a.value), 1), i.value === "empty" || i.value === "error" ? (D(), M("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: Mn(o, ["stop"])
		}, y(i.value === "error" ? "重试" : "生成插图"), 1)) : A("", !0)]))], 10, Zi));
	}
}), ta = {
	key: 1,
	class: "stgal-adv-scene"
}, na = { class: "stgal-adv-cast" }, ra = ["data-stgal-actor"], ia = ["src", "alt"], aa = { key: 1 }, oa = {
	key: 0,
	class: "stgal-adv-name"
}, sa = { class: "stgal-adv-text" }, ca = {
	key: 1,
	class: "stgal-adv-hint"
}, la = /* @__PURE__ */ T({
	__name: "AdvLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = j(() => t.store.current.value), r = j(() => t.store.slots.value), i = j(() => t.store.scene.value), a = j(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}), o = j(() => {
			let e = n.value;
			if (!e) return "";
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}), s = j(() => n.value?.event.kind === "thought"), c = j(() => {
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
		return (t, i) => (D(), M("div", {
			class: "stgal-adv",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (D(), M("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: _({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : A("", !0),
			l() ? (D(), M("div", ta, y(l()), 1)) : A("", !0),
			O("div", na, [(D(), M(N, null, E(["left", "right"], (t) => (D(), M(N, { key: t }, [r.value[t] ? (D(), M("div", {
				key: 0,
				class: S(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": c.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(r.value[t])
				}]]),
				"data-stgal-actor": r.value[t]
			}, [e.store.spriteUrl(r.value[t]) ? (D(), M("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value[t]),
				alt: r.value[t],
				draggable: "false"
			}, null, 8, ia)) : (D(), M("span", aa, y(r.value[t]), 1))], 10, ra)) : A("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (D(), w(ea, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : A("", !0),
			n.value?.event.kind === "image" ? A("", !0) : (D(), M("div", {
				key: 3,
				class: S(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }])
			}, [
				a.value ? (D(), M("div", oa, y(a.value), 1)) : A("", !0),
				O("div", sa, y(o.value), 1),
				e.store.atEnd.value ? A("", !0) : (D(), M("div", ca, "▼"))
			], 2))
		]));
	}
}), ua = { class: "stgal-nvl-side stgal-nvl-side-left" }, da = ["data-stgal-actor"], fa = ["src", "alt"], pa = { key: 1 }, ma = {
	key: 0,
	class: "stgal-nvl-name"
}, ha = {
	key: 2,
	class: "stgal-nvl-text"
}, ga = { class: "stgal-nvl-side stgal-nvl-side-right" }, _a = ["data-stgal-actor"], va = ["src", "alt"], ya = { key: 1 }, ba = /* @__PURE__ */ T({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = j(() => t.store.slots.value), r = j(() => t.store.visibleHistory.value), i = j(() => t.store.current.value), a = j(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = m(null);
		ce(() => t.store.cursor.value, async () => {
			await re(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : (t.kind, "");
		}
		return (t, i) => (D(), M("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (D(), M("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: _({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : A("", !0),
			O("div", ua, [n.value.left ? (D(), M("div", {
				key: 0,
				class: S(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (D(), M("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, fa)) : (D(), M("span", pa, y(n.value.left), 1))], 10, da)) : A("", !0)]),
			O("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(D(!0), M(N, null, E(r.value, (t) => (D(), M("div", {
				key: t.index,
				class: S(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (D(), M("span", ma, y(s(t)), 1)) : A("", !0), t.event.kind === "image" ? (D(), w(ea, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : (D(), M("span", ha, y(c(t)), 1))], 2))), 128))], 512),
			O("div", ga, [n.value.right ? (D(), M("div", {
				key: 0,
				class: S(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (D(), M("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, va)) : (D(), M("span", ya, y(n.value.right), 1))], 10, _a)) : A("", !0)])
		]));
	}
}), xa = { class: "stgal-log" }, Sa = ["onClick"], Ca = {
	key: 0,
	class: "stgal-log-name"
}, wa = {
	key: 2,
	class: "stgal-log-text"
}, Ta = /* @__PURE__ */ T({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = j(() => t.store.steps.value.filter(Ai));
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
		return (t, o) => (D(), M("div", xa, [(D(!0), M(N, null, E(n.value, (t) => (D(), M("div", {
			key: t.index,
			class: S(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (D(), M("span", Ca, y(r(t)), 1)) : A("", !0), t.event.kind === "image" ? (D(), w(ea, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : (D(), M("span", wa, y(i(t)), 1))], 10, Sa))), 128))]));
	}
}), Ea = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, Da = { class: "stgal-stage" }, Oa = { class: "stgal-stage-bar" }, ka = { class: "stgal-layout-switch" }, Aa = ["data-stgal-layout", "onClick"], ja = { class: "stgal-stage-controls" }, Ma = ["disabled"], Na = ["disabled"], Pa = ["disabled"], Fa = { class: "stgal-stage-body" }, Ia = {
	key: 1,
	class: "stgal-empty"
}, La = /* @__PURE__ */ T({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Xi(n.host, n.settings), a = se(() => import("./modules/HudBar.js")), s = n.settings.modules.hud === !0, c = j(() => [i.slots.value.left, i.slots.value.right]), l = [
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
		], u = j(() => {
			switch (i.layout.value) {
				case "nvl": return ba;
				case "log": return Ta;
				default: return la;
			}
		});
		function d(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let f = null;
		return ae(() => {
			i.refresh(), f = he(n.host, () => void i.refresh()), document.addEventListener("keydown", d);
		}), oe(() => {
			f?.(), document.removeEventListener("keydown", d);
		}), (e, t) => (D(), M("div", Ea, [O("div", Da, [O("header", Oa, [
			t[4] ||= O("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			O("nav", ka, [(D(), M(N, null, E(l, (e) => O("button", {
				key: e.kind,
				type: "button",
				class: S(["stgal-layout-btn", { "stgal-layout-btn-active": o(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => o(i).setLayout(e.kind)
			}, y(e.label), 11, Aa)), 64))]),
			O("div", ja, [
				O("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: o(i).atStart.value,
					onClick: t[0] ||= (e) => o(i).prev()
				}, "⟨", 8, Ma),
				O("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: o(i).atEnd.value,
					onClick: t[1] ||= (e) => o(i).next()
				}, "⟩", 8, Na),
				O("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: o(i).atEnd.value,
					onClick: t[2] ||= (e) => o(i).jumpToEnd()
				}, "⇥", 8, Pa),
				O("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), O("main", Fa, [
			s ? (D(), w(o(a), {
				key: 0,
				scene: o(i).scene.value,
				cast: c.value
			}, null, 8, ["scene", "cast"])) : A("", !0),
			(D(), w(te(u.value), { store: o(i) }, null, 8, ["store"])),
			o(i).steps.value.length ? A("", !0) : (D(), M("div", Ia, "当前聊天没有可演出的内容。"))
		])])]));
	}
}), Ra = "stgal-root", za = null;
function Ba(e, t) {
	if (document.getElementById(Ra)) return;
	let n = document.createElement("div");
	n.id = Ra, document.body.appendChild(n), za = In(La, {
		host: e,
		settings: t,
		onClose: () => Va()
	}), za.mount(n);
}
function Va() {
	za &&= (za.unmount(), null), document.getElementById(Ra)?.remove();
}
// src/cg/auto.ts
var Ha = !1;
async function Ua(e, t) {
	if (Ha) return 0;
	Ha = !0;
	let n = 0;
	try {
		let r = (await de(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = ki(r.map((e) => pe(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Yi(e, o)) try {
				await Ji(e, t, o, Ri(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Ha = !1;
	}
	return n;
}
function Wa(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.cg.auto && Ua(e, t);
	});
}
// src/main.ts
async function Ga() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let e = ge();
	if (!e.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let t = tt(e);
	we(t.theme), yr(e, t);
	let n = {
		openReader: () => Ba(e, t),
		closeReader: () => Va()
	};
	ht(e, t, n), wi(e, t, n), tr(e, t), Wa(e, t), pt(), await ft({
		host: e,
		settings: t
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${e.kind}）`);
}
function Ka() {
	Ga();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Ka) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Ka, { once: !0 }) : Ka();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
