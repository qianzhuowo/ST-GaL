// src/host/context.ts
function e() {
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
// src/assets/zip.ts
function u(e) {
	return e.length >= 4 && e[0] === 80 && e[1] === 75 && e[2] === 3 && e[3] === 4;
}
function d(e) {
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
var f = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e, this.name = "DrawError";
	}
};
function p() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
// src/draw/nai.ts
function m() {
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
var h = (e, t) => fetch(e, {
	method: "POST",
	headers: t.headers,
	body: t.body,
	signal: t.signal
}), g = (e) => /nai-diffusion-4/.test(e);
function _(e, t, n) {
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
	if (g(e.model)) {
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
	return n && t.baseImage ? (i.image = n, i.strength = v(t.baseImage.strength, .01, 1), i.noise = v(t.baseImage.noise, 0, 1), i.extra_noise_seed = t.seed, {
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
var v = (e, t, n) => Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : t;
async function y(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "";
	for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
	return btoa(n);
}
function ee(e) {
	if (u(e)) {
		let t = d(e).find((e) => /\.(png|jpe?g|webp)$/i.test(e.name));
		if (!t) throw new f("invalid_result", "出图响应的压缩包里没有图片");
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
	throw new f("invalid_result", "出图响应不是图片");
}
async function te(e) {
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
	return new f(n, `NAI 出图失败（HTTP ${e.status}）${t ? `：${t}` : ""}${r}`);
}
function ne(e, t = h, n = () => null, r = () => "酒馆里可改用「小白X」通道。") {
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
			let i = e(), a = `${i.endpoint.replace(/\/+$/, "")}/ai/generate-image`, o, s = n.baseImage ? await y(n.baseImage.blob) : void 0;
			try {
				o = await t(a, {
					headers: {
						Authorization: `Bearer ${i.key}`,
						"Content-Type": "application/json"
					},
					body: JSON.stringify(_(i, n, s)),
					signal: n.signal
				});
			} catch (e) {
				throw e?.name === "AbortError" ? new f("aborted", "已取消") : e instanceof f ? e : new f("network", `无法连接 ${new URL(a).host}：浏览器直连需要该端点开放跨域（CORS）。${r()}`);
			}
			if (!o.ok) throw await te(o);
			let c = ee(new Uint8Array(await o.arrayBuffer()));
			return new Blob([c.bytes], { type: c.mime });
		}
	};
}
// src/assets/mood-groups.ts
var re = [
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
], ie = new Map(re.map((e) => [e.label, e])), ae = re.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function oe(e) {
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
function se(e, t) {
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
function ce(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : ae;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function le(e) {
	if (!e) return [];
	let t = ie.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/studio/dna.ts
var ue = {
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
}, b = ae.map((e) => e.label).filter((e) => e in ue), de = [
	"平和",
	"喜悦",
	"害羞",
	"愤怒",
	"悲伤",
	"惊讶",
	"思考",
	"默认"
], fe = "solo, standing, cowboy shot, looking at viewer, simple background, white background", pe = (e) => e.split(/[,，\n]/).map((e) => e.trim()).filter(Boolean);
function me(e, t) {
	let n = [
		...pe(e.appearance),
		...pe(ue[t] ?? t),
		...pe(fe)
	];
	return [...new Set(n)].join(", ");
}
function he(e, t) {
	return t <= 0 ? e : (e + t * 7919) % 0xffffffff;
}
function ge(e = "") {
	return {
		name: e,
		appearance: "1girl, ",
		negativePrompt: "lowres, bad anatomy, bad hands, text, watermark, multiple views, cropped",
		seed: Math.floor(Math.random() * 0xffffffff),
		width: 832,
		height: 1216
	};
}
function x(e) {
	let t = e && typeof e == "object" ? e : null, n = typeof t?.name == "string" ? t.name.trim() : "";
	if (!t || !n) return null;
	let r = ge(n), i = (e, t, n, r) => {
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
var _e = "stgal";
function ve() {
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
			nai: m()
		},
		cg: {
			auto: !1,
			width: 1216,
			height: 832,
			negativePrompt: Se
		},
		studio: {
			dna: [],
			moods: [...de],
			cutout: !0,
			tolerance: 40,
			strength: .5
		}
	};
}
function ye(e) {
	let t = e.ctx().extensionSettings, n = be(t.stgal ?? {});
	return t[_e] = n, n;
}
function be(e) {
	let t = ve();
	return !e || typeof e != "object" ? t : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: De(e.prompt),
		theme: i(e.theme),
		draw: Ee(e.draw),
		cg: Ce(e.cg),
		studio: xe(e.studio)
	};
}
function xe(e) {
	let t = e && typeof e == "object" ? e : {}, n = [];
	for (let e of Array.isArray(t.dna) ? t.dna : []) {
		let t = x(e);
		t && !n.some((e) => e.name === t.name) && n.push(t);
	}
	let r = Array.isArray(t.moods) ? t.moods.filter((e) => typeof e == "string" && b.includes(e)) : [...de], i = Math.round(Number(t.tolerance)), a = Math.round(Number(t.strength) * 100) / 100;
	return {
		dna: n,
		moods: r.length ? [...new Set(r)] : [...de],
		cutout: t.cutout !== !1,
		tolerance: Number.isFinite(i) && i >= 0 && i <= 160 ? i : 40,
		strength: Number.isFinite(a) && a >= .1 && a <= .9 ? a : .5
	};
}
var Se = "lowres, bad anatomy, bad hands, text, watermark, signature";
function Ce(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		auto: t.auto === !0,
		width: Te(t.width, 1216),
		height: Te(t.height, 832),
		negativePrompt: typeof t.negativePrompt == "string" ? t.negativePrompt.slice(0, 2e3) : Se
	};
}
var we = [
	"auto",
	"xiaobaix",
	"nai"
];
function Te(e, t) {
	let n = Math.round(Number(e) / 64) * 64;
	return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : t;
}
function Ee(e) {
	let t = e && typeof e == "object" ? e : {}, n = t.nai && typeof t.nai == "object" ? t.nai : {}, r = m(), i = (e, t) => typeof e == "string" && e.trim() ? e.trim() : t, a = (e, t, n, r) => {
		let i = Number(e);
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	};
	return {
		channel: we.includes(t.channel) ? t.channel : "auto",
		width: Te(t.width, 832),
		height: Te(t.height, 1216),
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
function De(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.depth);
	return {
		enabled: t.enabled !== !1,
		depth: Number.isInteger(n) && n >= 0 && n <= 100 ? n : 1
	};
}
function S(e) {
	e.ctx().saveSettingsDebounced();
}
// src/modules/registry.ts
var Oe = /* @__PURE__ */ new Map();
function ke(e, t) {
	Oe.has(e) || Oe.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function Ae(e) {
	for (let t of Oe.values()) {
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
function je() {
	ke("hello", () => import("./modules/hello.js"));
}
// src/ui/wand-entry.ts
var Me = "stgal-wand-entry";
function Ne(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(Me)) return;
	let i = document.createElement("div");
	i.id = Me, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Pe(t);
}
function Pe(e) {
	let t = document.getElementById(Me);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Fe = "igs-character-card", C = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Ie(e) {
	let t = C(e), n = {};
	for (let [e, r] of Object.entries(C(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(C(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(C(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(C(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(C(n))) {
			let n = {};
			for (let [e, t] of Object.entries(C(C(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(C(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function Le(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Re = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function ze(e, t) {
	let n = [];
	for (let r of Object.values(C(e))) {
		let e = C(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = C(e.files), o = null;
		for (let n of Re) {
			let r = C(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Le(e[n]);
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
function Be(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Fe} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: Ie(n.library),
		images: ze(n.images, i),
		moodGroups: oe(n.moodGroups),
		timeGroups: oe(n.timeGroups),
		weatherGroups: oe(n.weatherGroups),
		spriteLayouts: C(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Ve(e) {
	return Be(d(e));
}
function He(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/store.ts
var Ue = "stgal-assets", We = 2, Ge = null;
function Ke() {
	return Ge || (Ge = new Promise((e, t) => {
		let n = indexedDB.open(Ue, We);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images"), e.objectStoreNames.contains("generated") || e.createObjectStore("generated", { keyPath: "id" }).createIndex("chatId", "chatId");
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
			Ge = null, t(n.error);
		};
	}), Ge);
}
function qe(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function Je(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var Ye = (e, t) => `${e}\u0000${t}`;
async function Xe(e) {
	let t = await Ke(), n = await Ze(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
	for (let t of n?.imageIds ?? []) i.delete(Ye(e.characterName, t));
	let a = 0;
	for (let t of e.images) a += t.bytes.byteLength, i.put(new Blob([t.bytes], { type: t.mime }), Ye(e.characterName, t.id));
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
	return r.objectStore("packs").put(o), await qe(r), o;
}
async function Ze(e) {
	return await Je((await Ke()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function Qe() {
	return await Je((await Ke()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function $e(e) {
	let t = await Ze(e);
	if (!t) return;
	let n = (await Ke()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(Ye(e, n));
	n.objectStore("packs").delete(e), await qe(n);
}
async function et(e, t) {
	return await Je((await Ke()).transaction("images", "readonly").objectStore("images").get(Ye(e, t))) ?? null;
}
var tt = "studio-";
async function nt(e, t, n) {
	let r = (await Ke()).transaction(["packs", "images"], "readwrite"), i = r.objectStore("packs"), a = r.objectStore("images"), o = await Je(i.get(e)) ?? null ?? {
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
		i?.startsWith("studio-") && (a.delete(Ye(e, i)), c.delete(i));
		let u = `${tt}${l}-${t}`;
		a.put(r.blob, Ye(e, u)), c.add(u), s[r.mood] = `igs-gen:${u}`, o.bytes += r.blob.size;
	}
	return o.library = {
		...o.library,
		characters: {
			...o.library.characters,
			[t]: s
		}
	}, o.imageIds = [...c], o.importedAt = Date.now(), i.put(o), await qe(r), o;
}
async function rt(e) {
	let t = (await Ke()).transaction("generated", "readwrite");
	t.objectStore("generated").put(e), await qe(t);
}
async function it(e) {
	return await Je((await Ke()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function at(e) {
	let t = (await Ke()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await qe(t);
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function ot(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var w = {}, st = [], ct = () => {}, lt = () => !1, ut = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), dt = (e) => e.startsWith("onUpdate:"), T = Object.assign, ft = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, pt = Object.prototype.hasOwnProperty, E = (e, t) => pt.call(e, t), D = Array.isArray, mt = (e) => bt(e) === "[object Map]", ht = (e) => bt(e) === "[object Set]", gt = (e) => bt(e) === "[object Date]", O = (e) => typeof e == "function", k = (e) => typeof e == "string", _t = (e) => typeof e == "symbol", A = (e) => typeof e == "object" && !!e, vt = (e) => (A(e) || O(e)) && O(e.then) && O(e.catch), yt = Object.prototype.toString, bt = (e) => yt.call(e), xt = (e) => bt(e).slice(8, -1), St = (e) => bt(e) === "[object Object]", Ct = (e) => k(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, wt = /* @__PURE__ */ ot(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), Tt = 1e4, Et = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > Tt && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, Dt = /-\w/g, j = /* @__PURE__ */ Et((e) => e.replace(Dt, (e) => e.slice(1).toUpperCase())), Ot = /\B([A-Z])/g, kt = /* @__PURE__ */ Et((e) => e.replace(Ot, "-$1").toLowerCase()), At = /* @__PURE__ */ Et((e) => e.charAt(0).toUpperCase() + e.slice(1)), jt = /* @__PURE__ */ Et((e) => e ? `on${At(e)}` : ""), Mt = (e, t) => !Object.is(e, t), Nt = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, Pt = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Ft = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, It, Lt = () => It ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function Rt(e) {
	if (D(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = k(r) ? Ht(r) : Rt(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (k(e) || A(e)) return e;
}
var zt = /;(?![^(]*\))/g, Bt = /:([^]+)/, Vt = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Ht(e) {
	let t = {};
	return e.replace(Vt, (e) => e.startsWith("/*") ? "" : e).split(zt).forEach((e) => {
		if (e) {
			let n = e.split(Bt);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Ut(e) {
	let t = "";
	if (k(e)) t = e;
	else if (D(e)) for (let n = 0; n < e.length; n++) {
		let r = Ut(e[n]);
		r && (t += r + " ");
	}
	else if (A(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Wt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Gt = /* @__PURE__ */ ot(Wt);
Wt + "";
function Kt(e) {
	return !!e || e === "";
}
function qt(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Zt(e[i], t[i], n);
	return r;
}
function Jt(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Zt(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Yt(e, t, n) {
	let r = mt(e), i = mt(t);
	if (r || i || (r = ht(e), i = ht(t), r || i)) return r && i ? Jt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = E(e, r), a = E(t, r);
		if (i && !a || !i && a || !Zt(e[r], t[r], n)) return !1;
	}
	return $t(e) === $t(t);
}
function Xt(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Zt(e, t, n) {
	if (e === t) return !0;
	let r = gt(e), i = gt(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _t(e), i = _t(t), r || i ? e === t : (r = D(e), i = D(t), r || i ? r && i ? Xt(e, t, n, qt) : !1 : (r = A(e), i = A(t), r || i ? !r || !i ? !1 : Xt(e, t, n, Yt) : String(e) === String(t))));
}
function Qt(e, t) {
	return e.findIndex((e) => Zt(e, t));
}
function $t(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? bt(e) : String(e);
}
var en = (e) => !!(e && e.__v_isRef === !0), M = (e) => k(e) ? e : e == null ? "" : D(e) || A(e) && (e.toString === yt || !O(e.toString)) ? en(e) ? M(e.value) : JSON.stringify(e, tn, 2) : String(e), tn = (e, t) => en(t) ? tn(e, t.value) : mt(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[nn(t, r) + " =>"] = n, e), {}) } : ht(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => nn(e)) } : _t(t) ? nn(t) : A(t) && !D(t) && !St(t) ? String(t) : t, nn = (e, t = "") => _t(e) ? `Symbol(${e.description ?? t})` : e, N, rn = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && N && (N.active ? (this.parent = N, this.index = (N.scopes || (N.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = N;
			try {
				return N = this, e();
			} finally {
				N = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = N, N = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (N === this) N = this.prevScope;
			else {
				let e = N;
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
function an() {
	return N;
}
var P, on = /* @__PURE__ */ new WeakSet(), sn = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, N && (N.active ? N.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, on.has(this) && (on.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || dn(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, wn(this), mn(this);
		let e = P, t = bn;
		P = this, bn = !0;
		try {
			return this.fn();
		} finally {
			hn(this), P = e, bn = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) vn(e);
			this.deps = this.depsTail = void 0, wn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? on.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		gn(this) && this.run();
	}
	get dirty() {
		return gn(this);
	}
}, cn = 0, ln, un;
function dn(e, t = !1) {
	e.flags |= 8, t ? (e.next = un, un = e) : (e.next = ln, ln = e);
}
function fn() {
	cn++;
}
function pn() {
	if (--cn > 0) return;
	if (un) {
		let e = un;
		for (un = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; ln;) {
		let t = ln;
		for (ln = void 0; t;) {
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
function mn(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function hn(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), vn(r), yn(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function gn(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (_n(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function _n(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Tn) || (e.globalVersion = Tn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !gn(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = P, r = bn;
	P = e, bn = !0;
	try {
		mn(e);
		let n = e.fn(e._value);
		(t.version === 0 || Mt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		P = n, bn = r, hn(e), e.flags &= -3;
	}
}
function vn(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) vn(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function yn(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var bn = !0, xn = [];
function Sn() {
	xn.push(bn), bn = !1;
}
function Cn() {
	let e = xn.pop();
	bn = e === void 0 || e;
}
function wn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = P;
		P = void 0;
		try {
			t();
		} finally {
			P = e;
		}
	}
}
var Tn = 0, En = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Dn = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!P || !bn || P === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== P) t = this.activeLink = new En(P, this), P.deps ? (t.prevDep = P.depsTail, P.depsTail.nextDep = t, P.depsTail = t) : P.deps = P.depsTail = t, On(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = P.depsTail, t.nextDep = void 0, P.depsTail.nextDep = t, P.depsTail = t, P.deps === t && (P.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Tn++, this.notify(e);
	}
	notify(e) {
		fn();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			pn();
		}
	}
};
function On(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) On(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var kn = /* @__PURE__ */ new WeakMap(), An = /* @__PURE__ */ Symbol(""), jn = /* @__PURE__ */ Symbol(""), Mn = /* @__PURE__ */ Symbol("");
function F(e, t, n) {
	if (bn && P) {
		let t = kn.get(e);
		t || kn.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Dn()), r.map = t, r.key = n), r.track();
	}
}
function Nn(e, t, n, r, i, a) {
	let o = kn.get(e);
	if (!o) {
		Tn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (fn(), t === "clear") o.forEach(s);
	else {
		let i = D(e), a = i && Ct(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Mn || !_t(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Mn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(An)), mt(e) && s(o.get(jn)));
				break;
			case "delete":
				i || (s(o.get(An)), mt(e) && s(o.get(jn)));
				break;
			case "set": mt(e) && s(o.get(An));
		}
	}
	pn();
}
function Pn(e) {
	let t = /* @__PURE__ */ L(e);
	return t === e || (F(t, "iterate", Mn), /* @__PURE__ */ I(e)) ? t : /* @__PURE__ */ yr(e) ? /* @__PURE__ */ vr(e) ? t.map((e) => Sr(R(e))) : t.map(Sr) : t.map(R);
}
function Fn(e) {
	return F(e = /* @__PURE__ */ L(e), "iterate", Mn), e;
}
function In(e, t) {
	return /* @__PURE__ */ yr(e) ? Sr(/* @__PURE__ */ vr(e) ? R(t) : t) : R(t);
}
var Ln = {
	__proto__: null,
	[Symbol.iterator]() {
		return Rn(this, Symbol.iterator, (e) => In(this, e));
	},
	concat(...e) {
		return Pn(this).concat(...e.map((e) => D(e) ? Pn(e) : e));
	},
	entries() {
		return Rn(this, "entries", (e) => (e[1] = In(this, e[1]), e));
	},
	every(e, t) {
		return Vn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return Vn(this, "filter", e, t, (e) => e.map((e) => In(this, e)), arguments);
	},
	find(e, t) {
		return Vn(this, "find", e, t, (e) => In(this, e), arguments);
	},
	findIndex(e, t) {
		return Vn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return Vn(this, "findLast", e, t, (e) => In(this, e), arguments);
	},
	findLastIndex(e, t) {
		return Vn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return Vn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Un(this, "includes", e);
	},
	indexOf(...e) {
		return Un(this, "indexOf", e);
	},
	join(e) {
		return Pn(this).join(e);
	},
	lastIndexOf(...e) {
		return Un(this, "lastIndexOf", e);
	},
	map(e, t) {
		return Vn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Wn(this, "pop");
	},
	push(...e) {
		return Wn(this, "push", e);
	},
	reduce(e, ...t) {
		return Hn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Hn(this, "reduceRight", e, t);
	},
	shift() {
		return Wn(this, "shift");
	},
	some(e, t) {
		return Vn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Wn(this, "splice", e);
	},
	toReversed() {
		return Pn(this).toReversed();
	},
	toSorted(e) {
		return Pn(this).toSorted(e);
	},
	toSpliced(...e) {
		return Pn(this).toSpliced(...e);
	},
	unshift(...e) {
		return Wn(this, "unshift", e);
	},
	values() {
		return Rn(this, "values", (e) => In(this, e));
	}
};
function Rn(e, t, n) {
	let r = Fn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ I(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => zn(a.next(), n), i !== Bn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => zn(a._next(), n);
	}
	return a;
}
function zn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var Bn = Array.prototype;
function Vn(e, t, n, r, i, a) {
	let o = Fn(e), s = o !== e && !/* @__PURE__ */ I(e), c = o[t];
	if (c !== Bn[t]) {
		let t = c.apply(e, a);
		return s ? R(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, In(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Hn(e, t, n, r) {
	let i = Fn(e), a = i !== e && !/* @__PURE__ */ I(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = In(e, t)), n.call(this, t, In(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? In(e, c) : c;
}
function Un(e, t, n) {
	let r = /* @__PURE__ */ L(e);
	F(r, "iterate", Mn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ br(n[0]) ? (n[0] = /* @__PURE__ */ L(n[0]), r[t](...n)) : i;
}
function Wn(e, t, n = []) {
	Sn(), fn();
	let r = (/* @__PURE__ */ L(e))[t].apply(e, n);
	return pn(), Cn(), r;
}
var Gn = /* @__PURE__ */ ot("__proto__,__v_isRef,__isVue"), Kn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_t));
function qn(e) {
	_t(e) || (e = String(e));
	let t = /* @__PURE__ */ L(this);
	return F(t, "has", e), t.hasOwnProperty(e);
}
var Jn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? fr : dr : i ? ur : lr).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = D(e);
		if (!r) {
			let e;
			if (a && (e = Ln[t])) return e;
			if (t === "hasOwnProperty") return qn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ z(e) ? e : n);
		if ((_t(t) ? Kn.has(t) : Gn(t)) || (r || F(e, "get", t), i)) return o;
		if (/* @__PURE__ */ z(o)) {
			let e = a && Ct(t) ? o : o.value;
			return r && A(e) ? /* @__PURE__ */ gr(e) : e;
		}
		return A(o) ? r ? /* @__PURE__ */ gr(o) : /* @__PURE__ */ mr(o) : o;
	}
}, Yn = class extends Jn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = D(e) && Ct(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ yr(i);
			if (!/* @__PURE__ */ I(n) && !/* @__PURE__ */ yr(n) && (i = /* @__PURE__ */ L(i), n = /* @__PURE__ */ L(n)), !a && /* @__PURE__ */ z(i) && !/* @__PURE__ */ z(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : E(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ z(e) ? e : r);
		return e === /* @__PURE__ */ L(r) && s && (o ? Mt(n, i) && Nn(e, "set", t, n, i) : Nn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = E(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Nn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _t(t) && Kn.has(t) || F(e, "has", t), n;
	}
	ownKeys(e) {
		return F(e, "iterate", D(e) ? "length" : An), Reflect.ownKeys(e);
	}
}, Xn = class extends Jn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Zn = /* @__PURE__ */ new Yn(), Qn = /* @__PURE__ */ new Xn(), $n = /* @__PURE__ */ new Yn(!0), er = (e) => e, tr = (e) => Reflect.getPrototypeOf(e);
function nr(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ L(i), o = mt(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? er : t ? Sr : R;
		return !t && F(a, "iterate", c ? jn : An), T(Object.create(l), { next() {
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
function rr(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function ir(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ L(r), a = /* @__PURE__ */ L(n);
			e || (Mt(n, a) && F(i, "get", n), F(i, "get", a));
			let { has: o } = tr(i), s = t ? er : e ? Sr : R;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && F(/* @__PURE__ */ L(t), "iterate", An), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ L(n), i = /* @__PURE__ */ L(t);
			return e || (Mt(t, i) && F(r, "has", t), F(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ L(a), s = t ? er : e ? Sr : R;
			return !e && F(o, "iterate", An), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return T(n, e ? {
		add: rr("add"),
		set: rr("set"),
		delete: rr("delete"),
		clear: rr("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ L(this), r = tr(n), i = /* @__PURE__ */ L(e), a = !t && !/* @__PURE__ */ I(e) && !/* @__PURE__ */ yr(e) ? i : e;
			return r.has.call(n, a) || Mt(e, a) && r.has.call(n, e) || Mt(i, a) && r.has.call(n, i) || (n.add(a), Nn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ I(n) || /* @__PURE__ */ yr(n) || (n = /* @__PURE__ */ L(n));
			let r = /* @__PURE__ */ L(this), { has: i, get: a } = tr(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ L(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Mt(n, s) && Nn(r, "set", e, n, s) : Nn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ L(this), { has: n, get: r } = tr(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ L(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Nn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ L(this), t = e.size !== 0, n = e.clear();
			return t && Nn(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = nr(r, e, t);
	}), n;
}
function ar(e, t) {
	let n = ir(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(E(n, i) && i in r ? n : r, i, a);
}
var or = { get: /* @__PURE__ */ ar(!1, !1) }, sr = { get: /* @__PURE__ */ ar(!1, !0) }, cr = { get: /* @__PURE__ */ ar(!0, !1) }, lr = /* @__PURE__ */ new WeakMap(), ur = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap();
function pr(e) {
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
function mr(e) {
	return /* @__PURE__ */ yr(e) ? e : _r(e, !1, Zn, or, lr);
}
// @__NO_SIDE_EFFECTS__
function hr(e) {
	return _r(e, !1, $n, sr, ur);
}
// @__NO_SIDE_EFFECTS__
function gr(e) {
	return _r(e, !0, Qn, cr, dr);
}
function _r(e, t, n, r, i) {
	if (!A(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = pr(xt(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function vr(e) {
	return /* @__PURE__ */ yr(e) ? /* @__PURE__ */ vr(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function yr(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function br(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ L(t) : e;
}
function xr(e) {
	return !E(e, "__v_skip") && Object.isExtensible(e) && Pt(e, "__v_skip", !0), e;
}
var R = (e) => A(e) ? /* @__PURE__ */ mr(e) : e, Sr = (e) => A(e) ? /* @__PURE__ */ gr(e) : e;
// @__NO_SIDE_EFFECTS__
function z(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function B(e) {
	return wr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Cr(e) {
	return wr(e, !0);
}
function wr(e, t) {
	return /* @__PURE__ */ z(e) ? e : new Tr(e, t);
}
var Tr = class {
	constructor(e, t) {
		this.dep = new Dn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ L(e), this._value = t ? e : R(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ I(e) || /* @__PURE__ */ yr(e);
		e = n ? e : /* @__PURE__ */ L(e), Mt(e, t) && (this._rawValue = e, this._value = n ? e : R(e), this.dep.trigger());
	}
};
function V(e) {
	return /* @__PURE__ */ z(e) ? e.value : e;
}
var Er = {
	get: (e, t, n) => t === "__v_raw" ? e : V(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ z(i) && !/* @__PURE__ */ z(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Dr(e) {
	return /* @__PURE__ */ vr(e) ? e : new Proxy(e, Er);
}
var Or = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Dn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Tn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && P !== this) return dn(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return _n(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function kr(e, t, n = !1) {
	let r, i;
	return O(e) ? r = e : (r = e.get, i = e.set), new Or(r, i, n);
}
var Ar = {}, jr = /* @__PURE__ */ new WeakMap(), Mr = void 0;
function Nr(e, t = !1, n = Mr) {
	if (n) {
		let t = jr.get(n);
		t || jr.set(n, t = []), t.push(e);
	}
}
function Pr(e, t, n = w) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ I(e) || i === !1 || i === 0 ? Fr(e, 1) : Fr(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ z(e) ? (d = () => e.value, m = /* @__PURE__ */ I(e)) : /* @__PURE__ */ vr(e) ? (d = () => l(e), m = !0) : D(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ vr(e) || /* @__PURE__ */ I(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ z(e)) return e.value;
		if (/* @__PURE__ */ vr(e)) return l(e);
		if (O(e)) return c ? c(e, 2) : e();
	})) : d = O(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			Sn();
			try {
				f();
			} finally {
				Cn();
			}
		}
		let t = Mr;
		Mr = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			Mr = t;
		}
	} : ct, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => Fr(e(), t);
	}
	let g = an(), _ = () => {
		u.stop(), g && g.active && ft(g.effects, u);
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
	let v = h ? Array(e.length).fill(Ar) : Ar, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => Mt(e, v[t])) : Mt(n, v))) {
					let e = Mr;
					Sn();
					try {
						f && f(), Mr = u;
						let e = [
							n,
							v === Ar ? void 0 : h && v[0] === Ar ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						Mr = e, Cn();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new sn(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => Nr(e, !1, u), f = u.onStop = () => {
		let e = jr.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			jr.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function Fr(e, t = 1e400, n) {
	if (t <= 0 || !A(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ z(e)) Fr(e.value, t, n);
	else if (D(e)) for (let r = 0; r < e.length; r++) Fr(e[r], t, n);
	else if (ht(e) || mt(e)) e.forEach((e) => {
		Fr(e, t, n);
	});
	else if (St(e)) {
		for (let r in e) Fr(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Fr(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Ir(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Rr(e, t, n);
	}
}
function Lr(e, t, n, r) {
	if (O(e)) {
		let i = Ir(e, t, n, r);
		return i && vt(i) && i.catch((e) => {
			Rr(e, t, n, void 0, !0);
		}), i;
	}
	if (D(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Lr(e[a], t, n, r));
		return i;
	}
}
function Rr(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || w;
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
			Sn(), Ir(o, null, 10, [
				e,
				a,
				s
			]), Cn();
			return;
		}
	}
	zr(e, n, a, r, s);
}
function zr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var H = [], Br = -1, Vr = [], Hr = null, Ur = 0, Wr = /* @__PURE__ */ Promise.resolve(), Gr = null;
function Kr(e) {
	let t = Gr || Wr;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function qr(e) {
	let t = Br + 1, n = H.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = H[r], a = ti(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Jr(e) {
	if (!(e.flags & 1)) {
		let t = ti(e), n = H[H.length - 1];
		!n || !(e.flags & 2) && t >= ti(n) ? H.push(e) : H.splice(qr(t), 0, e), e.flags |= 1, Yr();
	}
}
function Yr() {
	Gr ||= Wr.then(ni);
}
function Xr(e) {
	if (!D(e)) Hr && e.id === -1 ? Hr.splice(Ur + 1, 0, e) : e.flags & 1 || (Vr.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Vr.push(e[t]);
	Yr();
}
function Zr(e, t, n, r = Br + 1) {
	for (; r < H.length; r++) {
		let n = H[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			H.splice(r, 1), r = e ? r - 1 : Br, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Qr(e, t, n = 0) {
	if (Vr.length) {
		let e = Vr, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Vr.length; i++) {
				let a = Vr[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Vr[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => ti(e) - ti(t));
		if (Vr.length = r, Hr) {
			for (let e = 0; e < i.length; e++) Hr.push(i[e]);
			return;
		}
		for (Hr = i, Ur = 0; Ur < Hr.length; Ur++) {
			let e = Hr[Ur];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Hr = null, Ur = 0;
	}
}
var $r = !1;
function ei(e, t) {
	if ($r) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Vr);
	e(), $r = !0;
	try {
		Zr(void 0, t), Qr(void 0, n, t);
	} finally {
		$r = !1;
	}
}
var ti = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function ni(e) {
	try {
		for (Br = 0; Br < H.length; Br++) {
			let e = H[Br];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Ir(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Br < H.length; Br++) {
			let e = H[Br];
			e && (e.flags &= -2);
		}
		Br = -1, H.length = 0, Qr(e), Gr = null, (H.length || Vr.length) && ni(e);
	}
}
var U = null, ri = null;
function ii(e) {
	let t = U;
	return U = e, ri = e && e.type.__scopeId || null, t;
}
function ai(e, t = U, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && yo(-1);
		let i = ii(t), a = go.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = go.length; e > a; e--) _o();
			ii(i), r._d && yo(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function oi(e, t) {
	if (U === null) return e;
	let n = es(U), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = w] = t[e];
		i && (O(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && Fr(a), r.push({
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
function si(e, t, n, r) {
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
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = T({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (Sn(), Lr(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), Cn());
	}
}
function ci(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function li(e, t, n = !1) {
	let r = Bo();
	if (r || xa) {
		let i = xa ? xa._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && O(t) ? t.call(r && r.proxy) : t;
	}
}
var ui = /* @__PURE__ */ Symbol.for("v-scx"), di = () => li(ui);
function fi(e, t, n) {
	return pi(e, t, n);
}
function pi(e, t, n = w) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = T({}, n), c = t && r || !t && a !== "post", l;
	if (Ko) {
		if (a === "sync") {
			let e = di();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = ct, e.resume = ct, e.pause = ct, e;
		}
	}
	let u = Q;
	s.call = (e, t, n) => Lr(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, G(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Jr(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = Pr(e, t, s);
	return Ko && (l ? l.push(f) : c && f()), f;
}
function mi(e, t, n) {
	let r = this.proxy, i = k(e) ? e.includes(".") ? hi(r, e) : () => r[e] : e.bind(r, r), a;
	O(t) ? a = t : (a = t.handler, n = t);
	let o = Uo(this), s = pi(i, a.bind(r), n);
	return o(), s;
}
function hi(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var gi = /* @__PURE__ */ Symbol("_vte"), _i = (e) => e.__isTeleport, vi = /* @__PURE__ */ Symbol("_leaveCb");
function yi(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== mo) {
			t = n;
			break;
		}
	}
	return t;
}
function bi(e) {
	if (!Ai(e)) return _i(e.type) && e.children ? yi(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && O(n.default)) return n.default();
	}
}
function xi(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		xi(_i(n.type) && bi(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && xi(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === K && D(e.children)) {
		let n = Oa(e.children, !1);
		n && xi(n, t);
	}
}
function Si(e) {
	if (e.component) return Si(e.component.subTree);
	if (e.type === K) {
		let t = D(e.children) && Oa(e.children, !1);
		return t ? Si(t) : void 0;
	}
	if (e.type !== mo) return e;
}
// @__NO_SIDE_EFFECTS__
function Ci(e, t) {
	return O(e) ? /* @__PURE__ */ T({ name: e.name }, t, { setup: e }) : e;
}
function wi(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Ti(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Ei = /* @__PURE__ */ new WeakMap();
function Di(e, t, n, r, i = !1) {
	if (D(e)) {
		e.forEach((e, a) => Di(e, t && (D(t) ? t[a] : t), n, r, i));
		return;
	}
	if (ki(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Di(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? es(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === w ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ L(d), p = d === w ? lt : (e) => !Ti(u, e) && E(f, e), m = (e, t) => !(t && Ti(u, t));
	if (l != null && l !== c) {
		if (Oi(t), k(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ z(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (O(c)) Ir(c, s, 12, [o, u]);
	else {
		let t = k(c), r = /* @__PURE__ */ z(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) D(n) && ft(n, a);
					else if (D(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), Ei.delete(e);
				};
				t.id = -1, Ei.set(e, t), G(t, n);
			} else Oi(e), s();
		}
	}
}
function Oi(e) {
	let t = Ei.get(e);
	t && (t.flags |= 8, Ei.delete(e));
}
Lt().requestIdleCallback, Lt().cancelIdleCallback;
var ki = (e) => !!e.type.__asyncLoader, Ai = (e) => e.type.__isKeepAlive;
function ji(e, t) {
	Ni(e, "a", t);
}
function Mi(e, t) {
	Ni(e, "da", t);
}
function Ni(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Fi(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Ai(e.parent.vnode) && Pi(r, t, n, e), e = e.parent;
	}
}
function Pi(e, t, n, r) {
	let i = Fi(t, e, r, !0), a = Fi("um", () => ft(r[t], i), n);
	a.flags = 16;
}
function Fi(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Sn();
			let i = Uo(n), a = Lr(t, n, e, r);
			return i(), Cn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Ii = (e) => (t, n = Q) => {
	Ko && e !== "sp" || Fi(e, (...e) => t(...e), n);
}, Li = Ii("bm"), Ri = Ii("m"), zi = Ii("bu"), Bi = Ii("u"), Vi = Ii("bum"), Hi = Ii("um"), Ui = Ii("sp"), Wi = Ii("rtg"), Gi = Ii("rtc");
function Ki(e, t = Q) {
	Fi("ec", e, t);
}
var qi = "components", Ji = /* @__PURE__ */ Symbol.for("v-ndc");
function Yi(e) {
	return k(e) ? Xi(qi, e, !1) || e : e || Ji;
}
function Xi(e, t, n = !0, r = !1) {
	let i = U || Q;
	if (i) {
		let n = i.type;
		if (e === qi) {
			let e = ts(n, !1);
			if (e && (e === t || e === j(t) || e === At(j(t)))) return n;
		}
		let a = Zi(i[e] || n[e], t) || Zi(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Zi(e, t) {
	return e && (e[t] || e[j(t)] || e[At(j(t))]);
}
function Qi(e, t, n, r) {
	let i, a = n && n[r], o = D(e);
	if (o || k(e)) {
		let n = o && /* @__PURE__ */ vr(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ I(e), s = /* @__PURE__ */ yr(e), e = Fn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Sr(R(e[n])) : R(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (A(e)) {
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
var $i = (e) => e ? Go(e) ? es(e) : $i(e.parent) : null, ea = /* @__PURE__ */ T(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => $i(e.parent),
	$root: (e) => $i(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => la(e),
	$forceUpdate: (e) => e.f ||= () => {
		Jr(e.update);
	},
	$nextTick: (e) => e.n ||= Kr.bind(e.proxy),
	$watch: (e) => mi.bind(e)
}), ta = (e, t) => e !== w && !e.__isScriptSetup && E(e, t), na = {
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
			else if (ta(r, t)) return o[t] = 1, r[t];
			else if (i !== w && E(i, t)) return o[t] = 2, i[t];
			else if (E(a, t)) return o[t] = 3, a[t];
			else if (n !== w && E(n, t)) return o[t] = 4, n[t];
			else ia && (o[t] = 0);
		}
		let l = ea[t], u, d;
		if (l) return t === "$attrs" && F(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== w && E(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, E(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return ta(i, t) ? (i[t] = n, !0) : r !== w && E(r, t) ? (r[t] = n, !0) : E(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== w && s[0] !== "$" && E(e, s) || ta(t, s) || E(a, s) || E(r, s) || E(ea, s) || E(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? E(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function ra(e) {
	return D(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var ia = !0;
function aa(e) {
	let t = la(e), n = e.proxy, r = e.ctx;
	ia = !1, t.beforeCreate && sa(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: ee, render: te, renderTracked: ne, renderTriggered: re, errorCaptured: ie, serverPrefetch: ae, expose: oe, inheritAttrs: se, components: ce, directives: le, filters: ue } = t;
	if (l && oa(l, r, null), o) for (let e in o) {
		let t = o[e];
		O(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		A(t) && (e.data = /* @__PURE__ */ mr(t));
	}
	if (ia = !0, a) for (let e in a) {
		let t = a[e], i = $({
			get: O(t) ? t.bind(n, n) : O(t.get) ? t.get.bind(n, n) : ct,
			set: !O(t) && O(t.set) ? t.set.bind(n) : ct
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) ca(s[e], r, n, e);
	if (c) {
		let e = O(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			ci(t, e[t]);
		});
	}
	u && sa(u, e, "c");
	function b(e, t) {
		D(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (b(Li, d), b(Ri, f), b(zi, p), b(Bi, m), b(ji, h), b(Mi, g), b(Ki, ie), b(Gi, ne), b(Wi, re), b(Vi, v), b(Hi, ee), b(Ui, ae), D(oe)) {
		if (oe.length) {
			let t = e.exposed ||= {};
			oe.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	te && e.render === ct && (e.render = te), se != null && (e.inheritAttrs = se), ce && (e.components = ce), le && (e.directives = le), ae && wi(e);
}
function oa(e, t, n = ct) {
	D(e) && (e = ma(e));
	for (let n in e) {
		let r = e[n], i;
		i = A(r) ? "default" in r ? li(r.from || n, r.default, !0) : li(r.from || n) : li(r), /* @__PURE__ */ z(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function sa(e, t, n) {
	Lr(D(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ca(e, t, n, r) {
	let i = r.includes(".") ? hi(n, r) : () => n[r];
	if (k(e)) {
		let n = t[e];
		O(n) && fi(i, n);
	} else if (O(e)) fi(i, e.bind(n));
	else if (A(e)) {
		if (D(e)) e.forEach((e) => ca(e, t, n, r));
		else {
			let r = O(e.handler) ? e.handler.bind(n) : t[e.handler];
			O(r) && fi(i, r, e);
		}
	}
}
function la(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => ua(c, e, o, !0)), ua(c, t, o)), A(t) && a.set(t, c), c;
}
function ua(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && ua(e, a, n, !0), i && i.forEach((t) => ua(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = da[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var da = {
	data: fa,
	props: ga,
	emits: ga,
	methods: ha,
	computed: ha,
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
	components: ha,
	directives: ha,
	watch: _a,
	provide: fa,
	inject: pa
};
function fa(e, t) {
	return t ? e ? function() {
		return T(O(e) ? e.call(this, this) : e, O(t) ? t.call(this, this) : t);
	} : t : e;
}
function pa(e, t) {
	return ha(ma(e), ma(t));
}
function ma(e) {
	if (D(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function W(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ha(e, t) {
	return e ? T(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ga(e, t) {
	return e ? D(e) && D(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : T(/* @__PURE__ */ Object.create(null), ra(e), ra(t ?? {})) : t;
}
function _a(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = T(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = W(e[r], t[r]);
	return n;
}
function va() {
	return {
		app: null,
		config: {
			isNativeTag: lt,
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
var ya = 0;
function ba(e, t) {
	return function(n, r = null) {
		O(n) || (n = T({}, n)), r != null && !A(r) && (r = null);
		let i = va(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: ya++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: rs,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && O(e.install) ? (a.add(e), e.install(c, ...t)) : O(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || Eo(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, es(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Lr(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = xa;
				xa = c;
				try {
					return e();
				} finally {
					xa = t;
				}
			}
		};
		return c;
	};
}
var xa = null, Sa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${j(t)}Modifiers`] || e[`${kt(t)}Modifiers`];
function Ca(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || w, i = n, a = t.startsWith("update:"), o = a && Sa(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => k(e) ? e.trim() : e)), o.number && (i = i.map(Ft)));
	let s, c = r[s = jt(t)] || r[s = jt(j(t))];
	!c && a && (c = r[s = jt(kt(t))]), c && Lr(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, Lr(l, e, 6, i);
	}
}
var wa = /* @__PURE__ */ new WeakMap();
function Ta(e, t, n = !1) {
	let r = n ? wa : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!O(e)) {
		let r = (e) => {
			let n = Ta(e, t, !0);
			n && (s = !0, T(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (A(e) && r.set(e, null), null) : (D(a) ? a.forEach((e) => o[e] = null) : T(o, a), A(e) && r.set(e, o), o);
}
function Ea(e, t) {
	return !e || !ut(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), E(e, t[0].toLowerCase() + t.slice(1)) || E(e, kt(t)) || E(e, t));
}
function Da(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = ii(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = jo(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = jo(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : ka(s);
		}
	} catch (t) {
		go.length = 0, Rr(t, e, 1), _ = Eo(mo);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(dt) && (v = Aa(v, a)), y = ko(y, v, !1, !0));
	}
	return n.dirs && (y = ko(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && xi(_i(y.type) && bi(y) || y, n.transition), _ = y, ii(g), _;
}
function Oa(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (So(r)) {
			if (r.type !== mo || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ka = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || ut(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Aa = (e, t) => {
	let n = {};
	for (let r in e) dt(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function ja(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Ma(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Na(o, r, n) && !Ea(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Ma(r, o, l) : !!o;
	return !1;
}
function Ma(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!E(e, a) || Na(t, e, a) && !Ea(n, a)) return !0;
	}
	return !1;
}
function Na(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && A(r) && A(i) ? !Zt(r, i) : r !== i;
}
function Pa({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Fa = {}, Ia = () => Object.create(Fa), La = (e) => Object.getPrototypeOf(e) === Fa;
function Ra(e, t, n, r = !1) {
	let i = {}, a = Ia();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Ba(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ hr(i) : e.type.props ? i : a, e.attrs = a;
}
function za(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ L(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Ea(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (E(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = j(o);
						i[t] = Va(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Ba(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (E(t, a) || (r = kt(a)) !== a && E(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Va(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && E(t, e) || (delete a[e], l = !0);
	}
	l && Nn(e.attrs, "set", "");
}
function Ba(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (wt(c)) continue;
		let l = t[c], u;
		i && E(i, u = j(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Ea(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ L(n), r = s || w;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Va(i, t, s, r[s], e, !E(r, s));
		}
	}
	return o;
}
function Va(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = E(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && O(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Uo(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === kt(n)) && (r = !0));
	}
	return r;
}
var Ha = /* @__PURE__ */ new WeakMap();
function Ua(e, t, n = !1) {
	let r = n ? Ha : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!O(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Ua(e, t, !0);
			T(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return A(e) && r.set(e, st), st;
	if (D(a)) for (let e = 0; e < a.length; e++) {
		let t = j(a[e]);
		Wa(t) && (o[t] = w);
	}
	else if (a) for (let e in a) {
		let t = j(e);
		if (Wa(t)) {
			let n = a[e], r = o[t] = D(n) || O(n) ? { type: n } : T({}, n), i = r.type, c = !1, l = !0;
			if (D(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = O(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = O(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || E(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return A(e) && r.set(e, l), l;
}
function Wa(e) {
	return e[0] !== "$" && !wt(e);
}
var Ga = (e) => e === "_" || e === "_ctx" || e === "$stable", Ka = (e) => D(e) ? e.map(jo) : [jo(e)], qa = (e, t, n) => {
	if (t._n) return t;
	let r = ai((...e) => Ka(t(...e)), n);
	return r._c = !1, r;
}, Ja = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ga(n)) continue;
		let i = e[n];
		if (O(i)) t[n] = qa(n, i, r);
		else if (i != null) {
			let e = Ka(i);
			t[n] = () => e;
		}
	}
}, Ya = (e, t) => {
	let n = Ka(t);
	e.slots.default = () => n;
}, Xa = (e, t, n) => {
	for (let r in t) (n || !Ga(r)) && (e[r] = t[r]);
}, Za = (e, t, n) => {
	let r = e.slots = Ia();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Xa(r, t, n), n && Pt(r, "_", e, !0)) : Ja(t, r);
	} else t && Ya(e, t);
}, Qa = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = w;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : Xa(i, t, n) : (a = !t.$stable, Ja(t, i)), o = t;
	} else t && (Ya(e, t), o = { default: 1 });
	if (a) for (let e in i) !Ga(e) && o[e] == null && delete i[e];
}, G = fo;
function $a(e) {
	return eo(e);
}
function eo(e, t) {
	let n = Lt();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = ct, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Co(e, t) && (r = xe(e), x(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === st && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case po:
				g(e, t, n, r);
				break;
			case mo:
				_(e, t, n, r);
				break;
			case ho:
				e ?? v(t, n, r, o);
				break;
			case K:
				ce(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? te(e, t, n, r, i, a, o, s, c) : d & 6 ? le(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, Ce);
		}
		u != null && i ? Di(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Di(e.ref, null, a, e, !0);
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
	}, ee = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, te = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ne(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ae(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ne = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ie(e.children, f, null, i, s, to(e, c), l, d), _ && si(e, null, i, "created"), re(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !wt(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Fo(p, i, e);
		}
		_ && si(e, null, i, "beforeMount");
		let v = ro(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[uo] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && G(() => {
			try {
				p && Fo(p, i, e), v && g.enter(f), _ && si(e, null, i, "mounted");
			} finally {}
		}, s);
	}, re = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || lo(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Mo(e[l]) : jo(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ae = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || w, m = t.props || w, h;
		if (n && no(n, !1), (h = m.onVnodeBeforeUpdate) && Fo(h, n, t, e), f && si(t, e, n, "beforeUpdate"), n && no(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? oe(e.dynamicChildren, d, c, n, r, to(t, i), o) : s || pe(e, t, c, null, n, r, to(t, i), o, !1), l > 0) {
			if (l & 16) se(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && se(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && G(() => {
			h && Fo(h, n, t, e), f && si(t, e, n, "updated");
		}, r);
	}, oe = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || co(c), f = u && (c.type === K || !Co(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, se = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== w) for (let o in t) !wt(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (wt(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ce = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ie(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (oe(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && io(e, t, !0)) : pe(e, t, n, f, a, o, c, l, u);
	}, le = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ue(t, n, r, i, a, o, c) : b(e, t, c);
	}, ue = (e, t, n, r, i, a, o) => {
		let s = e.component = zo(e, r, i);
		if (Ai(e) && (s.ctx.renderer = Ce), qo(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, de, o, a), !e.el) {
				let r = s.subTree = Eo(mo);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else de(s, e, t, n, i, a, o);
	}, b = (e, t, n) => {
		let r = t.component = e.component;
		if (ja(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, fe(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, de = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = oo(e);
					if (n) {
						t && (t.el = c.el, fe(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? G(t, i) : l());
							};
							t.flags = 48, G(t, i);
						});
						return;
					}
				}
				let u = t, f;
				no(e, !1), t ? (t.el = c.el, fe(e, t, o)) : t = c, n && Nt(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Fo(f, s, t, c), no(e, !0);
				let p = Da(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || co(m)), xe(m), e, i, a), t.el = p.el, u === null && Pa(e, p.el), r && G(r, i), (f = t.props && t.props.onVnodeUpdated) && G(() => Fo(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = ki(t);
				if (no(e, !1), l && Nt(l), !m && (o = c && c.onVnodeBeforeMount) && Fo(o, d, t), no(e, !0), s && Te) {
					let t = () => {
						e.subTree = Da(e), Te(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Da(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && G(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					G(() => Fo(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && ki(d.vnode) && d.vnode.shapeFlag & 256) && e.a && G(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new sn(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Jr(u), no(e, !0), l();
	}, fe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, za(e, t.props, r, n), Qa(e, t.children, n), Sn(), Zr(e), Cn();
	}, pe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				he(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				me(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && be(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? he(l, f, n, r, i, a, o, s, c) : be(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ie(f, n, r, i, a, o, s, c));
	}, me = (e, t, n, r, i, a, o, s, c) => {
		e ||= st, t ||= st;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Mo(t[f]) : jo(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? be(e, i, a, !0, !1, d) : ie(t, n, r, i, a, o, s, c, d);
	}, he = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Mo(t[l]) : jo(t[l]);
			if (Co(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Mo(t[f]) : jo(t[f]);
			if (Co(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Mo(t[l]) : jo(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) x(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Mo(t[l]) : jo(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, ee = !1, te = 0, ne = Array(y);
			for (l = 0; l < y; l++) ne[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					x(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (ne[_ - m] === 0 && Co(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? x(r, i, a, !0) : (ne[u - m] = l + 1, u >= te ? te = u : ee = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let re = ee ? ao(ne) : st;
			for (_ = re.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || co(f) : r;
				ne[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : ee && (_ < 0 || l !== re[_] ? ge(d, n, p, 2) : _--);
			}
		}
	}, ge = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ge(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, Ce);
		else if (c === K) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ge(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === ho) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[vi] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), G(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[vi];
					s._isLeaving && s[vi](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, x = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Sn(), Di(s, null, n, e, !0), Cn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !ki(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Fo(_, t, e), u & 6) ye(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && si(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Ce, r) : l && !l.hasOnce && (a !== K || d > 0 && d & 64) ? be(l, t, n, !1, !0) : (a === K && d & 384 || !i && u & 16) && be(c, t, n), r && _e(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && G(() => {
			_ && Fo(_, t, e), h && si(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, _e = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === K;
		if (o && !a) {
			ve(n, r);
			return;
		}
		if (t === ho) {
			ee(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? Si(e) : e, c = () => {
			o ? d(n) && ve(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ve = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, ye = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		so(c), so(l), r && Nt(r), i.stop(), a ? (a.flags |= 8, x(o, e, t, n)) : o && (o.transition = e.vnode.transition, x(o, e, t, n)), s && G(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, G(u, t);
	}, be = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) x(e[o], t, n, r, i);
	}, xe = (e) => {
		if (e.shapeFlag & 6) return xe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[gi];
		return n ? f(n) : t;
	}, Se = (e, t, n) => {
		ei(() => {
			e == null ? t._vnode && x(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Ro());
	}, Ce = {
		p: h,
		um: x,
		m: ge,
		r: _e,
		mt: ue,
		mc: ie,
		pc: pe,
		pbc: oe,
		n: xe,
		o: e
	}, we, Te;
	return t && ([we, Te] = t(Ce)), {
		render: Se,
		hydrate: we,
		createApp: ba(Se, we)
	};
}
function to({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function no({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ro(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function io(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (D(r) && D(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Mo(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && io(t, a)), a.type === po && (a.patchFlag === -1 && (a = i[e] = Mo(a)), a.el = t.el), a.type === mo && !a.el && (a.el = t.el);
	}
}
function ao(e) {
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
function oo(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : oo(t);
}
function so(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function co(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return co(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? co(n.activeBranch) : null;
}
var lo = (e) => e.__isSuspense, uo = /* @__PURE__ */ Symbol("_deferredEnter");
function fo(e, t) {
	t && t.pendingBranch ? D(e) ? t.effects.push(...e) : t.effects.push(e) : Xr(e);
}
var K = /* @__PURE__ */ Symbol.for("v-fgt"), po = /* @__PURE__ */ Symbol.for("v-txt"), mo = /* @__PURE__ */ Symbol.for("v-cmt"), ho = /* @__PURE__ */ Symbol.for("v-stc"), go = [], q = null;
function J(e = !1) {
	go.push(q = e ? null : []);
}
function _o() {
	go.pop(), q = go[go.length - 1] || null;
}
var vo = 1;
function yo(e, t = !1) {
	vo += e, e < 0 && q && t && (q.hasOnce = !0);
}
function bo(e) {
	return e.dynamicChildren = vo > 0 ? q || st : null, _o(), vo > 0 && q && q.push(e), e;
}
function Y(e, t, n, r, i, a) {
	return bo(X(e, t, n, r, i, a, !0));
}
function xo(e, t, n, r, i) {
	return bo(Eo(e, t, n, r, i, !0));
}
function So(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Co(e, t) {
	return e.type === t.type && e.key === t.key;
}
var wo = ({ key: e }) => e ?? null, To = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : k(e) || /* @__PURE__ */ z(e) || O(e) ? {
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
		key: t && wo(t),
		ref: t && To(t),
		scopeId: ri,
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
	return s ? (No(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= k(n) ? 8 : 16), vo > 0 && !o && q && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && q.push(c), c;
}
var Eo = Do;
function Do(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Ji || (e = mo), So(e)) {
		let r = ko(e, t, !0);
		return n && No(r, n), vo > 0 && !a && q && (r.shapeFlag & 6 ? q[q.indexOf(e)] = r : q.push(r)), r.patchFlag = -2, r;
	}
	if (ns(e) && (e = e.__vccOpts), t) {
		t = Oo(t);
		let { class: e, style: n } = t;
		e && !k(e) && (t.class = Ut(e)), A(n) && (/* @__PURE__ */ br(n) && !D(n) && (n = T({}, n)), t.style = Rt(n));
	}
	let o = k(e) ? 1 : lo(e) ? 128 : _i(e) ? 64 : A(e) ? 4 : O(e) ? 2 : 0;
	return X(e, t, n, r, i, o, a, !0);
}
function Oo(e) {
	return e ? /* @__PURE__ */ br(e) ? T({}, e) : La(e) ? T({}, e[Zo] || e) : e : null;
}
function ko(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Po(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && wo(l),
		ref: t && t.ref ? n && a ? D(a) ? a.concat(To(t)) : [a, To(t)] : To(t) : a,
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
		ssContent: e.ssContent && ko(e.ssContent),
		ssFallback: e.ssFallback && ko(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && xi(u, c.clone(u)), u;
}
function Ao(e = " ", t = 0) {
	return Eo(po, null, e, t);
}
function Z(e = "", t = !1) {
	return t ? (J(), xo(mo, null, e)) : Eo(mo, null, e);
}
function jo(e) {
	return e == null || typeof e == "boolean" ? Eo(mo) : D(e) ? Eo(K, null, e.slice()) : So(e) ? Mo(e) : Eo(po, null, String(e));
}
function Mo(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ko(e);
}
function No(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (D(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), No(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !La(t) ? t._ctx = U : r === 3 && U && (U.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (O(t)) {
		if (r & 65) {
			No(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: U
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Ao(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Po(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Ut([t.class, r.class]));
		else if (e === "style") t.style = Rt([t.style, r.style]);
		else if (ut(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(D(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !dt(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Fo(e, t, n, r = null) {
	Lr(e, t, 7, [n, r]);
}
var Io = /* @__PURE__ */ va(), Lo = 0;
function Ro() {
	return Lo;
}
function zo(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Io, a = {
		uid: Lo++,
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
		scope: new rn(!0),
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
		propsOptions: Ua(r, i),
		emitsOptions: Ta(r, i),
		emit: null,
		emitted: null,
		propsDefaults: w,
		inheritAttrs: r.inheritAttrs,
		ctx: w,
		data: w,
		props: w,
		attrs: w,
		slots: w,
		refs: w,
		setupState: w,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Ca.bind(null, a), e.ce && e.ce(a), a;
}
var Q = null, Bo = () => Q || U, Vo, Ho;
{
	let e = Lt(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Vo = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), Ho = t("__VUE_SSR_SETTERS__", (e) => Ko = e);
}
var Uo = (e) => {
	let t = Q;
	return Vo(e), e.scope.on(), () => {
		e.scope.off(), Vo(t);
	};
}, Wo = () => {
	Q && Q.scope.off(), Vo(null);
};
function Go(e) {
	return e.vnode.shapeFlag & 4;
}
var Ko = !1;
function qo(e, t = !1, n = !1) {
	t && Ho(t);
	let { props: r, children: i } = e.vnode, a = Go(e);
	Ra(e, r, a, t), Za(e, i, n || t);
	let o = a ? Jo(e, t) : void 0;
	return t && Ho(!1), o;
}
function Jo(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, na);
	let { setup: r } = n;
	if (r) {
		Sn();
		let n = e.setupContext = r.length > 1 ? $o(e) : null, i = Uo(e), a = Ir(r, e, 0, [e.props, n]), o = vt(a);
		if (Cn(), i(), (o || e.sp) && !ki(e) && wi(e), o) {
			if (a.then(Wo, Wo), t) return a.then((n) => {
				Ho(!0);
				try {
					Yo(e, n, t);
				} finally {
					Ho(!1);
				}
			}).catch((t) => {
				Rr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Yo(e, a, t);
	} else Xo(e, t);
}
function Yo(e, t, n) {
	O(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : A(t) && (e.setupState = Dr(t)), Xo(e, n);
}
function Xo(e, t, n) {
	let r = e.type;
	e.render ||= r.render || ct;
	{
		let t = Uo(e);
		Sn();
		try {
			aa(e);
		} finally {
			Cn(), t();
		}
	}
}
var Zo = /* @__PURE__ */ Symbol(), Qo = { get(e, t) {
	return F(e, "get", ""), t === Zo ? e : e[t];
} };
function $o(e) {
	return {
		attrs: new Proxy(e.attrs, Qo),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function es(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Dr(xr(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in ea) return ea[n](e);
		},
		has(e, t) {
			return t in e || t in ea;
		}
	}) : e.proxy;
}
function ts(e, t = !0) {
	return O(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ns(e) {
	return O(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ kr(e, t, Ko), rs = "3.5.46", is = void 0, as = typeof window < "u" && window.trustedTypes;
if (as) try {
	is = /* @__PURE__ */ as.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var os = is ? (e) => is.createHTML(e) : (e) => e, ss = "http://www.w3.org/2000/svg", cs = "http://www.w3.org/1998/Math/MathML", ls = typeof document < "u" ? document : null, us = ls && /* @__PURE__ */ ls.createElement("template"), ds = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ls.createElementNS(ss, e) : t === "mathml" ? ls.createElementNS(cs, e) : n ? ls.createElement(e, { is: n }) : ls.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ls.createTextNode(e),
	createComment: (e) => ls.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ls.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			us.innerHTML = os(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = us.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, fs = /* @__PURE__ */ Symbol("_vtc");
function ps(e, t, n) {
	let r = e[fs];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var ms = /* @__PURE__ */ Symbol("_vod"), hs = /* @__PURE__ */ Symbol("_vsh"), gs = /* @__PURE__ */ Symbol(""), _s = /(?:^|;)\s*display\s*:/;
function vs(e, t, n) {
	let r = e.style, i = k(n), a = !1;
	if (n && !i) {
		if (t) {
			if (k(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? bs(r, t, "");
			}
			else for (let e in t) n[e] ?? bs(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? bs(r, i, "") : ws(e, i, !k(t) && t ? t[i] : void 0, o) || bs(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[gs];
			e && (n += ";" + e), r.cssText = n, a = _s.test(n);
		}
	} else t && e.removeAttribute("style");
	ms in e && (i && t === n || (e[ms] = a ? r.display : ""), e[hs] && (r.display = "none"));
}
var ys = /\s*!important$/;
function bs(e, t, n) {
	if (D(n)) n.forEach((n) => bs(e, t, n));
	else if (n ??= "", t.startsWith("--")) ys.test(n) ? e.setProperty(t, n.replace(ys, ""), "important") : e.setProperty(t, n);
	else {
		let r = Cs(e, t);
		ys.test(n) ? e.setProperty(kt(r), n.replace(ys, ""), "important") : e[r] = n;
	}
}
var xs = [
	"Webkit",
	"Moz",
	"ms"
], Ss = {};
function Cs(e, t) {
	let n = Ss[t];
	if (n) return n;
	let r = j(t);
	if (r !== "filter" && r in e) return Ss[t] = r;
	r = At(r);
	for (let n = 0; n < xs.length; n++) {
		let i = xs[n] + r;
		if (i in e) return Ss[t] = i;
	}
	return t;
}
function ws(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && k(r) && n === r;
}
var Ts = "http://www.w3.org/1999/xlink";
function Es(e, t, n, r, i, a = Gt(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ts, t.slice(6, t.length)) : e.setAttributeNS(Ts, t, n) : n == null || a && !Kt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _t(n) ? String(n) : n);
}
function Ds(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? os(n) : n);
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
		r === "boolean" ? n = Kt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Os(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ks(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var As = /* @__PURE__ */ Symbol("_vei");
function js(e, t, n, r, i = null) {
	let a = e[As] || (e[As] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Ps(t);
		r ? Os(e, n, a[t] = Rs(r, i), s) : o && (ks(e, n, o, s), a[t] = void 0);
	}
}
var Ms = /(Once|Passive|Capture)$/, Ns = /^on:?(?:Once|Passive|Capture)$/;
function Ps(e) {
	let t, n;
	for (; (n = e.match(Ms)) && !Ns.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : kt(e.slice(2)), t];
}
var Fs = 0, Is = /* @__PURE__ */ Promise.resolve(), Ls = () => Fs ||= (Is.then(() => Fs = 0), Date.now());
function Rs(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (D(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Lr(e, t, 5, a);
			}
		} else Lr(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Ls(), n;
}
var zs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Bs = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? ps(e, r, o) : t === "style" ? vs(e, n, r) : ut(t) ? dt(t) || js(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Vs(e, t, r, o)) ? (Ds(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Es(e, t, r, o, a, t !== "value")) : e._isVueCE && (Hs(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !k(r))) ? Ds(e, j(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Es(e, t, r, o));
};
function Vs(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && zs(t) && O(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return zs(t) && k(n) ? !1 : t in e;
}
function Hs(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = j(t);
	return Array.isArray(n) ? n.some((e) => j(e) === r) : Object.keys(n).some((e) => j(e) === r);
}
var Us = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return D(t) ? (e) => Nt(t, e) : t;
};
function Ws(e) {
	e.target.composing = !0;
}
function Gs(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Ks = /* @__PURE__ */ Symbol("_assign"), qs = /* @__PURE__ */ Symbol("_initialValue");
function Js(e, t, n) {
	return t && (e = e.trim()), n && (e = Ft(e)), e;
}
var Ys = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[qs] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[qs] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Ks] = Us(i);
		let a = r || i.props && i.props.type === "number";
		Os(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Ks](Js(e.value, n, a));
		}), (n || a) && Os(e, "change", () => {
			e.value = Js(e.value, n, a);
		}), t || (Os(e, "compositionstart", Ws), Os(e, "compositionend", Gs), Os(e, "change", Gs));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[qs];
		delete e[qs], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Ks](Js(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Ks] = Us(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Ft(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Xs = {
	deep: !0,
	created(e, t, n) {
		e[Ks] = Us(n), Os(e, "change", () => {
			let t = e._modelValue, n = Qs(e), r = e.checked, i = e[Ks];
			if (D(t)) {
				let e = Qt(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (ht(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i($s(e, r));
		});
	},
	mounted: Zs,
	beforeUpdate(e, t, n) {
		e[Ks] = Us(n), Zs(e, t, n);
	}
};
function Zs(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (D(t)) i = Qt(t, r.props.value) > -1;
	else if (ht(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Zt(t, $s(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
function Qs(e) {
	return "_value" in e ? e._value : e.value;
}
function $s(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var ec = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], tc = {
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
	exact: (e, t) => ec.some((n) => e[`${n}Key`] && !t.includes(n))
}, nc = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = tc[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, rc = /* @__PURE__ */ T({ patchProp: Bs }, ds), ic;
function ac() {
	return ic ||= $a(rc);
}
var oc = ((...e) => {
	let t = ac().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = cc(e);
		if (!r) return;
		let i = t._component;
		O(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, sc(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function sc(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function cc(e) {
	return k(e) ? document.querySelector(e) : e;
}
// src/assets/match.ts
function lc(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function uc(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = ce(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of le(a)) if (e[t]) return {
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
function dc(e, t, n, r, i = "") {
	let a = lc(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = uc(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = uc(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function fc(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = ce(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function pc(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function mc(e, t, n) {
	let r = pc(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = fc(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = fc(r.weathers, n.weather, t.weatherGroups);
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
function hc(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function gc() {
	let e = /* @__PURE__ */ B([]), t = /* @__PURE__ */ B(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = se(t, i.moodGroups), n = se(n, i.timeGroups), r = se(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await Ze(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = He(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), et(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = dc(i.library, a, t, n, r);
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
			let e = mc(r.library, n, t);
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
var _c = "ST-GaL", vc = 1, yc = 0, bc = 40, xc = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Sc(e) {
	return e.length > bc ? `${e.slice(0, bc).join("、")}等` : e.join("、");
}
function Cc(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Sc(o)}）`), i.length && (s += `：表情 ${Sc(i)}`), a.length && (s += `；服装 ${Sc(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Sc(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Sc(n)}`), r.join("\n");
}
function wc(e) {
	let t = Cc(e);
	return t ? `${xc}\n${t}` : xc;
}
function Tc(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? wc(n) : "";
	r.setExtensionPrompt(_c, i, vc, t.prompt.depth, !1, yc);
}
// src/prompt/sync.ts
async function Ec(e, t) {
	let n = [];
	for (let t of hc(e)) try {
		let e = await Ze(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Tc(e, t, n);
}
function Dc(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Ec(e, t)), Ec(e, t);
}
// src/ui/theme-panel.ts
function Oc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function kc(e) {
	let n = e.theme, r = n.accent || t[n.preset].accent;
	return `
        <b>外观</b>
        <div class="stgal-settings-row">
            <span>主题</span>
            <select class="text_pole" data-stgal-theme="preset">${Object.keys(t).map((e) => `<option value="${e}" ${e === n.preset ? "selected" : ""}>${t[e].label}</option>`).join("")}</select>
        </div>
        <div class="stgal-settings-row">
            <span>强调色</span>
            <input type="color" data-stgal-theme="accent" value="${r}">
            <button type="button" class="menu_button" data-stgal-theme="accent-reset" title="恢复预设强调色">重置</button>
        </div>
        <div class="stgal-settings-row">
            <span>文字大小</span>
            <input type="range" min="0.8" max="1.6" step="0.05" data-stgal-theme="fontScale" value="${n.fontScale}">
            <span data-stgal-theme-out="fontScale">${Math.round(n.fontScale * 100)}%</span>
        </div>
        <div class="stgal-settings-row">
            <span>对话框不透明度</span>
            <input type="range" min="0.3" max="1" step="0.02" data-stgal-theme="dialogOpacity" value="${n.dialogOpacity}">
            <span data-stgal-theme-out="dialogOpacity">${Math.round(n.dialogOpacity * 100)}%</span>
        </div>
        <div class="stgal-settings-row">
            <span>立绘高度</span>
            <input type="range" min="50" max="95" step="1" data-stgal-theme="spriteHeight" value="${n.spriteHeight}">
            <span data-stgal-theme-out="spriteHeight">${n.spriteHeight}%</span>
        </div>
        <details>
            <summary>自定义 CSS（作用于 #stgal-root 内）</summary>
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${Oc(n.customCss)}</textarea>
        </details>
    `;
}
function Ac(e, n, r) {
	let a = (e) => {
		r.theme = i({
			...r.theme,
			...e
		}), l(r.theme), S(n);
	}, o = (t) => e.querySelector(`[data-stgal-theme="${t}"]`), s = (t, n) => {
		let r = e.querySelector(`[data-stgal-theme-out="${t}"]`);
		r && (r.textContent = n);
	}, c = o("accent");
	o("preset").addEventListener("change", (e) => {
		a({ preset: e.target.value }), r.theme.accent || (c.value = t[r.theme.preset].accent);
	}), c.addEventListener("input", () => a({ accent: c.value })), o("accent-reset").addEventListener("click", () => {
		a({ accent: "" }), c.value = t[r.theme.preset].accent;
	}), o("fontScale").addEventListener("input", (e) => {
		a({ fontScale: Number(e.target.value) }), s("fontScale", `${Math.round(r.theme.fontScale * 100)}%`);
	}), o("dialogOpacity").addEventListener("input", (e) => {
		a({ dialogOpacity: Number(e.target.value) }), s("dialogOpacity", `${Math.round(r.theme.dialogOpacity * 100)}%`);
	}), o("spriteHeight").addEventListener("input", (e) => {
		a({ spriteHeight: Number(e.target.value) }), s("spriteHeight", `${r.theme.spriteHeight}%`);
	});
	let u = null;
	o("customCss").addEventListener("input", (e) => {
		let t = e.target.value;
		u && clearTimeout(u), u = setTimeout(() => a({ customCss: t }), 300);
	});
}
// src/draw/service.ts
async function jc(e, t) {
	if (t !== "auto") {
		let n = e.find((e) => e.id === t);
		if (!n) throw new f("unavailable", `未知的出图通道：${t}`);
		let r = await n.status();
		if (!r.ok) throw new f("unavailable", `${n.label}不可用：${r.reason ?? "未知原因"}`);
		return n;
	}
	let n = [];
	for (let t of e) {
		let e = await t.status();
		if (e.ok) return t;
		n.push(`${t.label}：${e.reason ?? "不可用"}`);
	}
	throw new f("unavailable", `没有可用的出图通道（${n.join("；")}）`);
}
function Mc(e, t) {
	let n = Promise.resolve(), r = 0;
	function i(i) {
		r++;
		let a = async () => {
			if (i.signal?.aborted) throw new f("aborted", "已取消");
			let n = await jc(e, t());
			if (i.baseImage && !n.img2img) throw new f("unavailable", `${n.label}不支持图生图`);
			let r = i.seed ?? p();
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
function Nc() {
	let e = globalThis.xiaobaixDraw;
	return e && typeof e.generate == "function" ? e : null;
}
var Pc = {
	disabled: "unavailable",
	not_configured: "unavailable",
	aborted: "aborted",
	invalid_result: "invalid_result",
	provider_error: "provider"
};
function Fc() {
	return {
		id: "xiaobaix",
		label: "小白X",
		img2img: !1,
		async status() {
			let e = Nc();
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
			let t = Nc();
			if (!t) throw new f("unavailable", "未安装或未启用小白X");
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
				if (!(r instanceof Blob)) throw new f("invalid_result", "小白X 没有返回图片");
				return r;
			} catch (e) {
				if (e instanceof f) throw e;
				let t = e;
				throw new f(Pc[t.code ?? ""] ?? "provider", `小白X：${t.message ?? String(e)}`);
			}
		}
	};
}
// src/draw/server.ts
var Ic = "/api/plugins/stgal";
function Lc(e) {
	let t = e.ctx();
	return {
		...typeof t.getRequestHeaders == "function" ? t.getRequestHeaders() : {},
		"Content-Type": "application/json"
	};
}
function Rc(e) {
	return (Array.isArray(e) ? e : []).filter((e) => typeof e?.host == "string").map((e) => ({
		host: String(e.host).toLowerCase(),
		insecure: e.insecure === !0,
		allowHttp: e.allowHttp === !0
	}));
}
async function zc(e) {
	if (e.kind !== "sillytavern") return null;
	try {
		let t = await fetch(`${Ic}/status`, { headers: Lc(e) });
		if (!t.ok || !(t.headers.get("content-type") ?? "").includes("json")) return null;
		let n = await t.json();
		return n?.ok ? {
			version: String(n.version ?? ""),
			sites: Rc(n.sites)
		} : null;
	} catch {
		return null;
	}
}
function Bc(e, t) {
	let n;
	try {
		n = new URL(t);
	} catch {
		return !1;
	}
	let r = e.sites.find((e) => e.host === n.host.toLowerCase());
	return !!(r && (n.protocol === "https:" || n.protocol === "http:" && r.allowHttp));
}
function Vc(e) {
	return async (t, n) => {
		let r = await fetch(`${Ic}/forward`, {
			method: "POST",
			headers: Lc(e),
			body: JSON.stringify({
				url: t,
				method: "POST",
				headers: n.headers,
				bodyText: n.body
			}),
			signal: n.signal
		}), i = r.headers.get("x-stgal-error");
		if (i) throw new f("network", `stgal-server：${decodeURIComponent(i)}`);
		return r;
	};
}
async function Hc(e, t) {
	let n = await fetch(`${Ic}/sites`, {
		method: "PUT",
		headers: Lc(e),
		body: JSON.stringify({ sites: t })
	}), r = n.headers.get("x-stgal-error");
	if (!n.ok) throw Error(r ? decodeURIComponent(r) : `HTTP ${n.status}`);
	return Rc((await n.json()).sites);
}
// src/draw/runtime.ts
var Uc = [], Wc = null, Gc = null;
function Kc(e, t) {
	let n = Vc(e), r = ne(() => t.draw.nai, (e, t) => (Gc ? n : h)(e, t), (e) => Gc && !Bc(Gc, e.endpoint) ? `${qc(e.endpoint)} 未加入 stgal-server 转发白名单` : null, () => e.kind === "sillytavern" ? "可改用「小白X」通道，或安装 stgal-server 插件转发。" : "酒馆里可改用「小白X」通道。");
	return Uc = [Fc(), r], Wc = Mc(Uc, () => t.draw.channel), Jc(e), Wc;
}
function qc(e) {
	try {
		return new URL(e).host;
	} catch {
		return e;
	}
}
async function Jc(e) {
	return Gc = await zc(e), Gc;
}
function Yc() {
	return Gc;
}
function Xc() {
	return Uc;
}
async function Zc(e) {
	try {
		return await jc(Uc, e.draw.channel);
	} catch {
		return null;
	}
}
function Qc() {
	if (!Wc) throw Error("出图服务未初始化");
	return Wc;
}
function $c(e, t) {
	return Qc().generate({
		...t,
		width: t.width ?? e.draw.width,
		height: t.height ?? e.draw.height
	});
}
async function el(e, t, n, r = {}) {
	let i = await $c(t, n), a = {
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
	return await rt(c), c;
}
// src/ui/draw-panel.ts
function tl(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function nl(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${tl(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${tl(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${tl(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${tl(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function rl(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Xc()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : tl(n.reason ?? "不可用")}`);
		}
		let r = "";
		if (t.kind === "sillytavern") {
			let e = Yc();
			if (!e) r = "<small data-stgal-draw-forward=\"absent\">转发：未安装 stgal-server（NAI 兼容端点将直连，需端点开放 CORS）</small>";
			else {
				let t = Bc(e, n.draw.nai.endpoint);
				r = `<small data-stgal-draw-forward="${t ? "ready" : "blocked"}">转发：stgal-server v${tl(e.version)} 可用 · 白名单 ${tl(e.sites.map((e) => e.host).join("、") || "（空）")}</small>` + (t ? "" : " <button type=\"button\" class=\"menu_button\" data-stgal-draw=\"allow\">加入转发白名单</button>");
			}
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>${r ? `<br>${r}` : ""}`;
	}
	i.addEventListener("click", async (e) => {
		let r = e.target.closest("[data-stgal-draw=\"allow\"]"), i = Yc();
		if (!r || !i) return;
		let s = "";
		try {
			s = new URL(n.draw.nai.endpoint).host.toLowerCase();
		} catch {
			return;
		}
		r.disabled = !0;
		try {
			await Hc(t, [...i.sites.filter((e) => e.host !== s), {
				host: s,
				insecure: !1,
				allowHttp: !1
			}]), await Jc(t);
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">加入白名单失败：${tl(e.message)}</small>`;
		}
		await o();
	});
	let s = () => {
		n.draw = be({
			...n,
			draw: n.draw
		}).draw, S(t), o();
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
			let r = await el(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && at(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${tl(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), Jc(t).then(o);
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = be({
			...n,
			cg: n.cg
		}).cg, S(t);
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
var il = {
	tolerance: 40,
	feather: !0
};
function al(e, t, n) {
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
function ol(e, t, n, r = il) {
	let [i, a, o] = al(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function sl(e, t = il) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return ol(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
function cl(e) {
	return `${e.width}x${e.height}|${e.seed}|${e.appearance.trim()}|${e.negativePrompt.trim()}`;
}
async function ll(e, t, n, r, i, a, o) {
	let s = me(t, n), c = await $c(e, {
		prompt: s,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: he(t.seed, r),
		baseImage: o ? {
			blob: o.blob,
			strength: o.strength,
			noise: 0
		} : void 0,
		signal: a
	});
	return {
		blob: i ? await sl(c.blob, i) : c.blob,
		raw: c.blob,
		seed: c.seed,
		prompt: s,
		channel: c.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var ul = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, dl = { class: "stgal-studio-head" }, fl = { class: "stgal-studio-card" }, pl = { class: "stgal-studio-form" }, ml = { class: "stgal-studio-row" }, hl = ["value"], gl = ["value"], _l = { class: "stgal-studio-row" }, vl = { class: "stgal-studio-row stgal-studio-row-top" }, yl = { class: "stgal-studio-row" }, bl = { class: "stgal-studio-row" }, xl = ["disabled"], Sl = { class: "stgal-studio-row" }, Cl = ["disabled"], wl = { class: "stgal-studio-moods" }, Tl = ["value"], El = { class: "stgal-studio-actions" }, Dl = ["disabled"], Ol = ["disabled"], kl = ["disabled"], Al = { "data-stgal-studio-mode": "" }, jl = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, Ml = { class: "stgal-studio-grid" }, Nl = ["data-stgal-studio-cell", "data-stgal-studio-state"], Pl = { class: "stgal-studio-thumb" }, Fl = ["src", "alt"], Il = { key: 1 }, Ll = {
	key: 2,
	class: "stgal-studio-error"
}, Rl = { key: 3 }, zl = { class: "stgal-studio-cell-bar" }, Bl = { key: 0 }, Vl = ["onUpdate:modelValue"], Hl = ["disabled", "onClick"], Ul = "平和", Wl = /* @__PURE__ */ Ci({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = hc(n.host)[0] ?? "", a = n.settings.studio, o = /* @__PURE__ */ B(a.dna[0]?.name ?? ""), s = /* @__PURE__ */ mr(structuredClone(a.dna[0] ?? ge(""))), c = /* @__PURE__ */ B([...a.moods]), l = /* @__PURE__ */ mr(/* @__PURE__ */ new Map()), u = /* @__PURE__ */ B(!1), d = /* @__PURE__ */ B(""), f = /* @__PURE__ */ B(null), p = /* @__PURE__ */ B(""), m = null, h = (e) => {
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
			let e = x(s);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...c.value], S(n.host);
		}
		function y() {
			for (let e of l.values()) e.url && URL.revokeObjectURL(e.url);
			l.clear();
		}
		function ee(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(s, structuredClone(t ?? ge(""))), o.value = t?.name ?? "", y();
		}
		function te() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function ne() {
			let e = await Zc(n.settings);
			f.value = e ? e.img2img : null, p.value = e?.label ?? "";
		}
		let re = $(() => f.value === null ? "没有可用的出图通道" : f.value ? `图生图差分（${p.value}）：先画底图，其余表情在底图上只改表情，脸、发型、服装、构图保持不变。` : `同种子换词（${p.value} 不支持图生图）：服装和构图可能漂移，建议改用 NovelAI 兼容端点。`);
		function ie(e) {
			let t = l.get(Ul);
			return t?.state === "done" && t.raw && t.key === cl(e) ? t.raw : null;
		}
		async function ae(e, t) {
			let r = h(e);
			r.state = "running", r.error = "";
			try {
				let i = x(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = e !== Ul && f.value ? ie(i) : null;
				if (e !== Ul && f.value && !c) throw Error("请先画底图（平和）");
				let l = c ? {
					blob: c,
					strength: a.strength
				} : void 0, u = await ll(n.settings, i, e, t, o, m?.signal, l);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(u.blob),
					blob: u.blob,
					raw: u.raw,
					key: cl(i),
					seed: u.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function oe(e, t) {
			if (_.value) {
				v(), u.value = !0, d.value = "", m = new AbortController();
				try {
					await ne();
					for (let n of e) if (m.signal.aborted || (await ae(n, t(n)), n === Ul && f.value && h(n).state !== "done")) break;
				} finally {
					u.value = !1, m = null;
				}
			}
		}
		let se = () => oe([Ul], () => 0);
		function ce() {
			let e = x(s), t = c.value.filter((e) => e !== Ul && h(e).state !== "done");
			return oe(!e || !ie(e) || c.value.includes(Ul) && h(Ul).state !== "done" ? [Ul, ...t] : t, () => 0);
		}
		async function le(e) {
			await oe([e], () => h(e).attempt + 1), e === Ul && f.value && [...l].some(([e, t]) => e !== Ul && t.state === "done") && (d.value = "底图已换，其他表情仍基于旧底图，建议逐张重画。");
		}
		let ue = () => m?.abort();
		async function de() {
			if (!u.value && i && g.value.length) {
				v(), u.value = !0;
				try {
					let e = g.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await nt(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return fi(c, () => {
			a.moods = [...c.value], S(n.host);
		}), Ri(() => void ne()), Vi(() => {
			m?.abort(), y();
		}), (t, n) => (J(), Y("div", ul, [
			X("header", dl, [
				n[15] ||= X("b", null, "立绘工坊", -1),
				X("span", fl, "写入角色卡：" + M(V(i) || "（未打开角色聊天）"), 1),
				X("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			X("section", pl, [
				X("div", ml, [n[17] ||= X("label", null, "已存角色", -1), X("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => ee(e.target.value)
				}, [n[16] ||= X("option", { value: "" }, "（新角色）", -1), (J(!0), Y(K, null, Qi(V(a).dna, (e) => (J(), Y("option", {
					key: e.name,
					value: e.name
				}, M(e.name), 9, gl))), 128))], 40, hl)]),
				X("div", _l, [n[18] ||= X("label", null, "角色名", -1), oi(X("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[Ys, s.name]])]),
				X("div", vl, [n[19] ||= X("label", null, "外观标签", -1), oi(X("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[Ys, s.appearance]])]),
				X("div", yl, [n[20] ||= X("label", null, "负面词", -1), oi(X("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[Ys, s.negativePrompt]])]),
				X("div", bl, [
					n[21] ||= X("label", null, "尺寸", -1),
					oi(X("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						Ys,
						s.width,
						void 0,
						{ number: !0 }
					]]),
					n[22] ||= X("span", null, "×", -1),
					oi(X("input", {
						"onUpdate:modelValue": n[6] ||= (e) => s.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						Ys,
						s.height,
						void 0,
						{ number: !0 }
					]]),
					n[23] ||= X("label", null, "种子", -1),
					oi(X("input", {
						"onUpdate:modelValue": n[7] ||= (e) => s.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						Ys,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					X("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: te
					}, "🎲", 8, xl)
				]),
				X("div", Sl, [
					X("label", null, [oi(X("input", {
						"onUpdate:modelValue": n[8] ||= (e) => V(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => V(S)(e.host)
					}, null, 544), [[Xs, V(a).cutout]]), n[24] ||= Ao(" 抠除纯色背景", -1)]),
					n[25] ||= X("label", null, "容差", -1),
					oi(X("input", {
						"onUpdate:modelValue": n[10] ||= (e) => V(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => V(S)(e.host)
					}, null, 544), [[
						Ys,
						V(a).tolerance,
						void 0,
						{ number: !0 }
					]]),
					n[26] ||= X("label", null, "差分强度", -1),
					oi(X("input", {
						"onUpdate:modelValue": n[12] ||= (e) => V(a).strength = e,
						type: "number",
						min: "0.1",
						max: "0.9",
						step: "0.05",
						title: "越大表情变化越明显，但越容易偏离底图；0.5 左右合适",
						disabled: f.value === !1,
						"data-stgal-studio-field": "strength",
						onChange: n[13] ||= (t) => V(S)(e.host)
					}, null, 40, Cl), [[
						Ys,
						V(a).strength,
						void 0,
						{ number: !0 }
					]])
				]),
				X("div", wl, [(J(!0), Y(K, null, Qi(V(b), (e) => (J(), Y("label", { key: e }, [oi(X("input", {
					"onUpdate:modelValue": n[14] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, Tl), [[Xs, c.value]]), Ao(" " + M(e), 1)]))), 128))]),
				X("div", El, [
					X("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "base",
						onClick: se
					}, "试画底图（平和）", 8, Dl),
					X("button", {
						type: "button",
						disabled: !_.value,
						"data-stgal-studio-action": "all",
						onClick: ce
					}, "批量生成所选表情", 8, Ol),
					u.value ? (J(), Y("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ue
					}, "停止")) : Z("", !0),
					X("button", {
						type: "button",
						disabled: u.value || !V(i) || !g.value.length,
						"data-stgal-studio-action": "commit",
						onClick: de
					}, " 写入图包（" + M(g.value.length) + "） ", 9, kl)
				]),
				X("small", Al, M(re.value), 1),
				d.value ? (J(), Y("div", jl, M(d.value), 1)) : Z("", !0)
			]),
			X("section", Ml, [(J(!0), Y(K, null, Qi(c.value, (e) => (J(), Y("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": h(e).state
			}, [X("div", Pl, [h(e).url ? (J(), Y("img", {
				key: 0,
				src: h(e).url,
				alt: e
			}, null, 8, Fl)) : h(e).state === "running" ? (J(), Y("span", Il, "出图中…")) : h(e).state === "error" ? (J(), Y("span", Ll, M(h(e).error), 1)) : (J(), Y("span", Rl, "未生成"))]), X("div", zl, [
				X("b", null, M(e), 1),
				h(e).state === "done" ? (J(), Y("label", Bl, [oi(X("input", {
					"onUpdate:modelValue": (t) => h(e).keep = t,
					type: "checkbox"
				}, null, 8, Vl), [[Xs, h(e).keep]]), n[27] ||= Ao(" 保留", -1)])) : Z("", !0),
				X("button", {
					type: "button",
					disabled: !_.value,
					title: "换种子重画这一张",
					onClick: (t) => le(e)
				}, "↻", 8, Hl)
			])], 8, Nl))), 128))])
		]));
	}
}), Gl = "stgal-studio-root", Kl = null;
function ql(e, t) {
	if (Kl) return;
	let n = document.createElement("div");
	n.id = Gl, n.className = "stgal-studio-overlay", document.body.appendChild(n), Kl = oc(Wl, {
		host: e,
		settings: t,
		onClose: Jl
	}), Kl.mount(n);
}
function Jl() {
	Kl?.unmount(), Kl = null, document.getElementById(Gl)?.remove();
}
// src/ui/settings-panel.ts
var Yl = "stgal-settings-panel";
function Xl(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Zl(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Ql(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function $l(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Yl)) return;
	let i = document.createElement("div");
	i.id = Yl, i.innerHTML = `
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
                <div data-stgal="theme">${kc(t)}</div>
                <hr>
                <div data-stgal="draw">${nl(t)}</div>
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
		t.entry.wand = n.target.checked, Pe(t), S(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, S(e), Ec(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), S(e), Ec(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("studio").addEventListener("click", () => ql(e, t)), Ac(a("theme"), e, t), rl(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			tu(e, t, a.settings), Ql("success", "设置已导入。"), i.remove(), $l(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			Ql("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				Ql("success", `已导入角色卡「${await nu(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Ql("error", `导入失败：${e.message}`);
			}
			await l(), Ec(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await $e(i), await l(), Ec(e, t));
	});
	async function l() {
		try {
			let e = await Qe();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Xl(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Zl(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Xl(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${Xl(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), eu && window.removeEventListener("stgal:packs-changed", eu), eu = () => {
		l(), Ec(e, t);
	}, window.addEventListener("stgal:packs-changed", eu);
}
var eu = null;
function tu(e, t, n) {
	Object.assign(t, be(n)), S(e), l(t.theme), Pe(t), Ec(e, t);
}
async function nu(e) {
	let t = Ve(new Uint8Array(await e.arrayBuffer()));
	return await Xe(t), t.characterName;
}
// src/host/chat.ts
function ru(e, t) {
	let n = Number(e?.swipe_id);
	return {
		index: t,
		name: String(e?.name ?? ""),
		isUser: !!e?.is_user,
		isSystem: !!e?.is_system,
		text: String(e?.mes ?? ""),
		swipeId: Number.isInteger(n) && n >= 0 ? n : 0
	};
}
async function iu(e) {
	let t = e.ctx().chat;
	return e.kind === "tauritavern" && t.some((e) => e == null) ? au(e, t.length) : t.map((e, t) => ru(e, t));
}
async function au(e, t) {
	let n = e.tt?.api?.chat;
	if (!n) return e.ctx().chat.map((e, t) => ru(e, t));
	let r = n.current.handle(), i = Array(t), a = await r.history.tail({ limit: 200 });
	for (; a.messages.forEach((e, t) => {
		let n = a.startIndex + t;
		i[n] = ru(e, n);
	}), a.hasMoreBefore;) a = await r.history.before(a, { limit: 200 });
	for (let e = 0; e < i.length; e++) i[e] || (i[e] = ru(null, e));
	return i;
}
// src/parse/directive-tags.ts
var ou = [
	"scene",
	"char",
	"thought",
	"img"
], su = /* @__PURE__ */ new Set(), cu = "[\\[［【]", lu = "[:：]", uu = `${cu}\\s*igs\\s*-?\\s*`;
function du(e) {
	return RegExp(`${uu}(${e})\\s*${lu}([^\\]］】\\n]*)[\\]］】]?`, "gi");
}
function fu(e) {
	let t = String(e ?? ""), n = [], r = du([...ou, ...su].join("|")), i = 0, a;
	for (; a = r.exec(t);) {
		gu(n, t.slice(i, a.index)), i = r.lastIndex;
		let e = (a[1] ?? "").toLowerCase(), o = (a[2] ?? "").trim();
		if (!su.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", r = ""] = mu(o);
				n.push({
					kind: "scene",
					location: e,
					time: t,
					weather: r
				});
				break;
			}
			case "char":
			case "thought": {
				let t = hu(o);
				t ? n.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : gu(n, o);
				break;
			}
			case "img": o && n.push({
				kind: "image",
				ref: o
			});
		}
	}
	return gu(n, t.slice(i)), n;
}
function pu(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		events: fu(r)
	};
}
function mu(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function hu(e) {
	let t = mu(e);
	if (t.length < 3) return null;
	let n = t[0] ?? "", r = t[1] ?? "";
	return n ? t.length === 3 ? {
		character: n,
		mood: r,
		outfit: "",
		text: t[2] ?? ""
	} : {
		character: n,
		mood: r,
		outfit: t[2] ?? "",
		text: t.slice(3).join("｜")
	} : null;
}
function gu(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
// src/stage/script.ts
var _u = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function vu(e) {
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
function yu(e) {
	return e.event.kind !== "scene";
}
function bu(e, t) {
	let n = { ..._u }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = xu(n, r));
	}
	return n;
}
function xu(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Su(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && yu(t)) return n;
	}
	return -1;
}
function Cu(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && yu(t)) return n;
	}
	return -1;
}
function wu(e) {
	return Cu(e, e.length);
}
// src/stage/slots.ts
function Tu(e, t) {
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
function Eu(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Du(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Eu(n)) : n.index > t && a.push(Eu(n)) : n.floor === r - 1 && n.index < t && i.push(Eu(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: bu(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/cg/prompt-writer.ts
var Ou = "You write image-generation prompts for anime-style illustrations (NovelAI / Danbooru tags). Output ONE line of comma-separated English tags only: subject count (e.g. 1girl, 2girls), characters' appearance and expressions, action and pose, camera framing, location, time of day, lighting, weather. No sentences, no explanations, no quotes, no markdown. Do not invent characters not present. At most 60 tags.";
function ku(e) {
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
function Au(e) {
	let t = String(e ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/```[a-z]*\n?|```/gi, "").trim();
	t = (t.split(/\r?\n/).map((e) => e.trim()).find((e) => e.includes(",")) ?? t.split(/\r?\n/)[0] ?? "").replace(/^(prompt|tags)\s*[:：]\s*/i, "").replace(/^["'“”]+|["'“”]+$/g, "");
	let n = t.split(/[,，]/).map((e) => e.trim()).filter(Boolean);
	return [...new Set(n)].slice(0, 60).join(", ");
}
async function ju(e, t) {
	let n = e.ctx();
	if (typeof n.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let r = await n.generateRaw({
		systemPrompt: Ou,
		prompt: ku(t),
		responseLength: 300
	}), i = Au(String(r ?? ""));
	if (!i) throw Error("模型没有写出可用的插图标签");
	return i;
}
var Mu = (e, t) => `${e}:${t}`;
function Nu() {
	return {
		version: 1,
		cg: {}
	};
}
function Pu(e) {
	let t = Nu(), n = e && typeof e == "object" ? e : {}, r = n.cg && typeof n.cg == "object" ? n.cg : {};
	for (let [e, n] of Object.entries(r)) {
		if (!/^\d+:\d+$/.test(e) || !n || typeof n != "object") continue;
		let r = {};
		for (let [e, t] of Object.entries(n)) typeof t?.imageId == "string" && t.imageId && (r[e] = {
			imageId: t.imageId,
			prompt: String(t.prompt ?? ""),
			seed: Number(t.seed) || 0,
			width: Number(t.width) || 0,
			height: Number(t.height) || 0,
			createdAt: Number(t.createdAt) || 0
		});
		Object.keys(r).length && (t.cg[e] = r);
	}
	return t;
}
function Fu(e, t, n, r, i = 400) {
	let a = e.cg[t]?.[n]?.imageId;
	e.cg[t] = {
		...e.cg[t] ?? {},
		[n]: r
	};
	let o = [];
	for (let [t, n] of Object.entries(e.cg)) for (let [e, r] of Object.entries(n)) o.push({
		key: t,
		slot: e,
		at: r.createdAt,
		id: r.imageId
	});
	let s = a && a !== r.imageId ? [a] : [];
	if (o.length > i) {
		o.sort((e, t) => e.at - t.at);
		for (let t of o.slice(0, o.length - i)) delete e.cg[t.key][t.slot], Object.keys(e.cg[t.key]).length || delete e.cg[t.key], s.push(t.id);
	}
	return s;
}
function Iu(e) {
	let t = e.ctx().chatMetadata;
	return t.extensions && typeof t.extensions == "object" || (t.extensions = {}), t.extensions;
}
function Lu(e) {
	return Pu(Iu(e).stgal);
}
async function Ru(e, t, n) {
	let r = e.ctx();
	if (String(r.getCurrentChatId?.() ?? "") !== t) throw Error("聊天已切换，放弃写入");
	let i = Lu(e);
	n(i), Iu(e).stgal = i, await r.saveMetadata();
	let a = Lu(e);
	if (JSON.stringify(a) !== JSON.stringify(i)) throw Error("聊天状态保存后读回不一致");
	return a;
}
// src/cg/service.ts
var zu = /* @__PURE__ */ mr(/* @__PURE__ */ new Map()), Bu = /* @__PURE__ */ B(0), Vu = /* @__PURE__ */ new Map(), Hu = /* @__PURE__ */ new Set(), Uu = (e) => `${Mu(e.floor, e.swipeId)}#${e.slot}`;
function Wu(e) {
	return Bu.value, Vu.get(e) || (Hu.has(e) || (Hu.add(e), it(e).then((t) => {
		t && Vu.set(e, URL.createObjectURL(t.blob)), Hu.delete(e), Bu.value++;
	})), null);
}
async function Gu(e, t, n, r) {
	let i = Uu(n), a = zu.get(i);
	if (a && a.state !== "error") return;
	let o = e.ctx(), s = String(o.getCurrentChatId?.() ?? "");
	try {
		zu.set(i, { state: "writing" });
		let a = await ju(e, r);
		zu.set(i, { state: "drawing" });
		let o = await el(e, t, {
			prompt: a,
			negativePrompt: t.cg.negativePrompt,
			width: t.cg.width,
			height: t.cg.height
		}), c = [];
		await Ru(e, s, (e) => {
			c = Fu(e, Mu(n.floor, n.swipeId), n.slot, {
				imageId: o.id,
				prompt: a,
				seed: o.seed,
				width: o.width,
				height: o.height,
				createdAt: o.createdAt
			});
		}).catch(async (e) => {
			throw await at(o.id), e;
		});
		for (let e of c) at(e);
		zu.delete(i);
	} catch (e) {
		throw zu.set(i, {
			state: "error",
			message: e?.message ?? String(e)
		}), e;
	}
}
function Ku(e, t) {
	return Lu(e).cg[Mu(t.floor, t.swipeId)]?.[t.slot] ?? null;
}
// src/ui/reader-store.ts
function qu(e, t) {
	let n = /* @__PURE__ */ Cr([]), r = /* @__PURE__ */ B(-1), i = /* @__PURE__ */ B(t.layout), a = /* @__PURE__ */ B(!0), o = gc(), s = /* @__PURE__ */ Cr(/* @__PURE__ */ new Map()), c = /* @__PURE__ */ B(0), l = $(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = $(() => bu(n.value, r.value)), d = $(() => Su(n.value, r.value) < 0), f = $(() => Cu(n.value, r.value) < 0), p = $(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), m = $(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return Tu(e).slots;
	}), h = $(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			if (r?.kind !== "say" && r?.kind !== "thought") continue;
			let i = e.get(r.character);
			e.set(r.character, {
				mood: r.mood || i?.mood || "",
				outfit: r.outfit || i?.outfit || ""
			});
		}
		return e;
	});
	function g(e) {
		if (!e) return null;
		let t = h.value.get(e);
		return o.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let _ = $(() => o.background(u.value).url);
	function v(e) {
		return e.event.kind === "image" ? {
			floor: e.floor,
			swipeId: s.value.get(e.floor) ?? 0,
			slot: e.event.ref
		} : null;
	}
	function y(t) {
		let n = v(t);
		if (!n) return null;
		c.value;
		let r = Ku(e, n);
		return {
			target: n,
			url: r ? Wu(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: zu.get(Uu(n)) ?? null
		};
	}
	async function ee(r) {
		let i = v(r);
		if (i) try {
			await Gu(e, t, i, Du(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function te() {
		let e = Su(n.value, r.value);
		e >= 0 && (r.value = e), a.value = Su(n.value, r.value) < 0;
	}
	function ne() {
		let e = Cu(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function re() {
		r.value = wu(n.value), a.value = !0;
	}
	function ie(n) {
		i.value = n, t.layout = n, S(e);
	}
	async function ae() {
		await o.load(hc(e));
		let t = await iu(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => pu(e.index, e.name, e.isUser, e.text));
		n.value = vu(i), (a.value || r.value >= n.value.length) && (r.value = wu(n.value));
	}
	return {
		steps: n,
		cursor: r,
		layout: i,
		follow: a,
		current: l,
		scene: u,
		slots: m,
		visibleHistory: p,
		atEnd: d,
		atStart: f,
		assets: o,
		looks: h,
		spriteUrl: g,
		backgroundUrl: _,
		cgView: y,
		generateCgAt: ee,
		next: te,
		prev: ne,
		jumpToEnd: re,
		setLayout: ie,
		refresh: ae
	};
}
// src/host/events.ts
var Ju = [
	"MESSAGE_RECEIVED",
	"MESSAGE_SENT",
	"MESSAGE_EDITED",
	"MESSAGE_UPDATED",
	"MESSAGE_DELETED",
	"MESSAGE_SWIPED",
	"CHAT_CHANGED",
	"GENERATION_ENDED",
	"STREAM_TOKEN_RECEIVED"
];
function Yu(e, t, n = 250) {
	let { eventSource: r, eventTypes: i } = e.ctx(), a = null, o = !1, s = () => {
		a ? o = !0 : (t(), a = setTimeout(() => {
			a = null, o && (o = !1, s());
		}, n));
	}, c = [];
	for (let e of Ju) {
		let t = i[e];
		if (!t) continue;
		let n = () => s();
		r.on(t, n), c.push([t, n]);
	}
	return () => {
		a && clearTimeout(a);
		for (let [e, t] of c) r.removeListener?.(e, t);
	};
}
// src/ui/CgSlot.vue?vue&type=script&setup=true&lang.ts
var Xu = ["data-stgal-cg-slot", "data-stgal-cg-state"], Zu = ["src", "title"], Qu = {
	key: 1,
	class: "stgal-cg-status"
}, $u = /* @__PURE__ */ Ci({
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
			class: Ut(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (J(), Y("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Zu)) : Z("", !0), i.value === "done" ? e.variant === "stage" ? (J(), Y("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: nc(o, ["stop"])
		}, "↻")) : Z("", !0) : (J(), Y("div", Qu, [X("span", null, M(a.value), 1), i.value === "empty" || i.value === "error" ? (J(), Y("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: nc(o, ["stop"])
		}, M(i.value === "error" ? "重试" : "生成插图"), 1)) : Z("", !0)]))], 10, Xu));
	}
}), ed = {
	key: 1,
	class: "stgal-adv-scene"
}, td = { class: "stgal-adv-cast" }, nd = ["data-stgal-actor"], rd = ["src", "alt"], id = { key: 1 }, ad = {
	key: 0,
	class: "stgal-adv-name"
}, od = { class: "stgal-adv-text" }, sd = {
	key: 1,
	class: "stgal-adv-hint"
}, cd = /* @__PURE__ */ Ci({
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
				style: Rt({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Z("", !0),
			l() ? (J(), Y("div", ed, M(l()), 1)) : Z("", !0),
			X("div", td, [(J(), Y(K, null, Qi(["left", "right"], (t) => (J(), Y(K, { key: t }, [r.value[t] ? (J(), Y("div", {
				key: 0,
				class: Ut(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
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
			}, null, 8, rd)) : (J(), Y("span", id, M(r.value[t]), 1))], 10, nd)) : Z("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (J(), xo($u, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : Z("", !0),
			n.value?.event.kind === "image" ? Z("", !0) : (J(), Y("div", {
				key: 3,
				class: Ut(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }])
			}, [
				a.value ? (J(), Y("div", ad, M(a.value), 1)) : Z("", !0),
				X("div", od, M(o.value), 1),
				e.store.atEnd.value ? Z("", !0) : (J(), Y("div", sd, "▼"))
			], 2))
		]));
	}
}), ld = { class: "stgal-nvl-side stgal-nvl-side-left" }, ud = ["data-stgal-actor"], dd = ["src", "alt"], fd = { key: 1 }, pd = {
	key: 0,
	class: "stgal-nvl-name"
}, md = {
	key: 2,
	class: "stgal-nvl-text"
}, hd = { class: "stgal-nvl-side stgal-nvl-side-right" }, gd = ["data-stgal-actor"], _d = ["src", "alt"], vd = { key: 1 }, yd = /* @__PURE__ */ Ci({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.slots.value), r = $(() => t.store.visibleHistory.value), i = $(() => t.store.current.value), a = $(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = /* @__PURE__ */ B(null);
		fi(() => t.store.cursor.value, async () => {
			await Kr(), o.value?.scrollTo({ top: o.value.scrollHeight });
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
				style: Rt({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Z("", !0),
			X("div", ld, [n.value.left ? (J(), Y("div", {
				key: 0,
				class: Ut(["stgal-nvl-sprite", {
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
			}, null, 8, dd)) : (J(), Y("span", fd, M(n.value.left), 1))], 10, ud)) : Z("", !0)]),
			X("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(J(!0), Y(K, null, Qi(r.value, (t) => (J(), Y("div", {
				key: t.index,
				class: Ut(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (J(), Y("span", pd, M(s(t)), 1)) : Z("", !0), t.event.kind === "image" ? (J(), xo($u, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : (J(), Y("span", md, M(c(t)), 1))], 2))), 128))], 512),
			X("div", hd, [n.value.right ? (J(), Y("div", {
				key: 0,
				class: Ut(["stgal-nvl-sprite", {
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
			}, null, 8, _d)) : (J(), Y("span", vd, M(n.value.right), 1))], 10, gd)) : Z("", !0)])
		]));
	}
}), bd = { class: "stgal-log" }, xd = ["onClick"], Sd = {
	key: 0,
	class: "stgal-log-name"
}, Cd = {
	key: 2,
	class: "stgal-log-text"
}, wd = /* @__PURE__ */ Ci({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.steps.value.filter(yu));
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
		return (t, o) => (J(), Y("div", bd, [(J(!0), Y(K, null, Qi(n.value, (t) => (J(), Y("div", {
			key: t.index,
			class: Ut(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (J(), Y("span", Sd, M(r(t)), 1)) : Z("", !0), t.event.kind === "image" ? (J(), xo($u, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : (J(), Y("span", Cd, M(i(t)), 1))], 10, xd))), 128))]));
	}
}), Td = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, Ed = { class: "stgal-stage" }, Dd = { class: "stgal-stage-bar" }, Od = { class: "stgal-layout-switch" }, kd = ["data-stgal-layout", "onClick"], Ad = { class: "stgal-stage-controls" }, jd = ["disabled"], Md = ["disabled"], Nd = ["disabled"], Pd = { class: "stgal-stage-body" }, Fd = {
	key: 0,
	class: "stgal-empty"
}, Id = /* @__PURE__ */ Ci({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = qu(n.host, n.settings), a = [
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
				case "nvl": return yd;
				case "log": return wd;
				default: return cd;
			}
		});
		function s(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let c = null;
		return Ri(() => {
			i.refresh(), c = Yu(n.host, () => void i.refresh()), document.addEventListener("keydown", s);
		}), Vi(() => {
			c?.(), document.removeEventListener("keydown", s);
		}), (e, t) => (J(), Y("div", Td, [X("div", Ed, [X("header", Dd, [
			t[4] ||= X("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			X("nav", Od, [(J(), Y(K, null, Qi(a, (e) => X("button", {
				key: e.kind,
				type: "button",
				class: Ut(["stgal-layout-btn", { "stgal-layout-btn-active": V(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => V(i).setLayout(e.kind)
			}, M(e.label), 11, kd)), 64))]),
			X("div", Ad, [
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: V(i).atStart.value,
					onClick: t[0] ||= (e) => V(i).prev()
				}, "⟨", 8, jd),
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: V(i).atEnd.value,
					onClick: t[1] ||= (e) => V(i).next()
				}, "⟩", 8, Md),
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: V(i).atEnd.value,
					onClick: t[2] ||= (e) => V(i).jumpToEnd()
				}, "⇥", 8, Nd),
				X("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), X("main", Pd, [(J(), xo(Yi(o.value), { store: V(i) }, null, 8, ["store"])), V(i).steps.value.length ? Z("", !0) : (J(), Y("div", Fd, "当前聊天没有可演出的内容。"))])])]));
	}
}), Ld = "stgal-root", Rd = null;
function zd(e, t) {
	if (document.getElementById(Ld)) return;
	let n = document.createElement("div");
	n.id = Ld, document.body.appendChild(n), Rd = oc(Id, {
		host: e,
		settings: t,
		onClose: () => Bd()
	}), Rd.mount(n);
}
function Bd() {
	Rd &&= (Rd.unmount(), null), document.getElementById(Ld)?.remove();
}
// src/cg/auto.ts
var Vd = !1;
async function Hd(e, t) {
	if (Vd) return 0;
	Vd = !0;
	let n = 0;
	try {
		let r = (await iu(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = vu(r.map((e) => pu(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Ku(e, o)) try {
				await Gu(e, t, o, Du(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Vd = !1;
	}
	return n;
}
function Ud(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.cg.auto && Hd(e, t);
	});
}
// src/main.ts
async function Wd() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = e();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = ye(t);
	l(n.theme), Kc(t, n);
	let r = {
		openReader: () => zd(t, n),
		closeReader: () => Bd()
	};
	Ne(t, n, r), $l(t, n, r), Dc(t, n), Ud(t, n), je(), await Ae({
		host: t,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function Gd() {
	Wd();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Gd) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Gd, { once: !0 }) : Gd();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
