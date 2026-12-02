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
function _(e, t) {
	let n = t.negativePrompt ?? "", r = {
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
		negative_prompt: n
	};
	if (g(e.model)) {
		let e = t.characterPrompts ?? [], i = e.some((e) => e.center);
		r.v4_prompt = {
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
			use_coords: i,
			use_order: !0
		}, r.v4_negative_prompt = {
			caption: {
				base_caption: n,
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
	return {
		input: t.prompt,
		model: e.model,
		action: "generate",
		parameters: r
	};
}
function v(e) {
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
async function y(e) {
	let t = "";
	try {
		let n = await e.text();
		try {
			t = String(JSON.parse(n)?.message ?? n);
		} catch {
			t = n;
		}
	} catch {}
	return t = t.replace(/\s+/g, " ").slice(0, 200), new f(e.status === 401 || e.status === 403 ? "auth" : e.status === 402 || e.status === 429 ? "quota" : "provider", `NAI 出图失败（HTTP ${e.status}）${t ? `：${t}` : ""}`);
}
function ee(e, t = h) {
	return {
		id: "nai",
		label: "NovelAI 兼容端点",
		async status() {
			let t = e();
			return t.endpoint ? t.key ? { ok: !0 } : {
				ok: !1,
				reason: "未填写密钥"
			} : {
				ok: !1,
				reason: "未填写端点地址"
			};
		},
		async generate(n) {
			let r = e(), i = `${r.endpoint.replace(/\/+$/, "")}/ai/generate-image`, a;
			try {
				a = await t(i, {
					headers: {
						Authorization: `Bearer ${r.key}`,
						"Content-Type": "application/json"
					},
					body: JSON.stringify(_(r, n)),
					signal: n.signal
				});
			} catch (e) {
				throw e?.name === "AbortError" ? new f("aborted", "已取消") : new f("network", `无法连接 ${new URL(i).host}：浏览器直连需要该端点开放跨域（CORS）。酒馆里可改用「小白X」通道。`);
			}
			if (!a.ok) throw await y(a);
			let o = v(new Uint8Array(await a.arrayBuffer()));
			return new Blob([o.bytes], { type: o.mime });
		}
	};
}
// src/assets/mood-groups.ts
var te = [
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
], ne = new Map(te.map((e) => [e.label, e])), re = te.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function ie(e) {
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
function ae(e, t) {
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
function oe(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : re;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function se(e) {
	if (!e) return [];
	let t = ne.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/studio/dna.ts
var ce = {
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
}, le = re.map((e) => e.label).filter((e) => e in ce), ue = [
	"平和",
	"喜悦",
	"害羞",
	"愤怒",
	"悲伤",
	"惊讶",
	"思考",
	"默认"
], b = "solo, standing, cowboy shot, looking at viewer, simple background, white background", de = (e) => e.split(/[,，\n]/).map((e) => e.trim()).filter(Boolean);
function fe(e, t) {
	let n = [
		...de(e.appearance),
		...de(ce[t] ?? t),
		...de(b)
	];
	return [...new Set(n)].join(", ");
}
function pe(e, t) {
	return t <= 0 ? e : (e + t * 7919) % 0xffffffff;
}
function me(e = "") {
	return {
		name: e,
		appearance: "1girl, ",
		negativePrompt: "lowres, bad anatomy, bad hands, text, watermark, multiple views, cropped",
		seed: Math.floor(Math.random() * 0xffffffff),
		width: 832,
		height: 1216
	};
}
function he(e) {
	let t = e && typeof e == "object" ? e : null, n = typeof t?.name == "string" ? t.name.trim() : "";
	if (!t || !n) return null;
	let r = me(n), i = (e, t, n, r) => {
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
var ge = "stgal";
function _e() {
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
			negativePrompt: xe
		},
		studio: {
			dna: [],
			moods: [...ue],
			cutout: !0,
			tolerance: 40
		}
	};
}
function ve(e) {
	let t = e.ctx().extensionSettings, n = ye(t.stgal ?? {});
	return t[ge] = n, n;
}
function ye(e) {
	let t = _e();
	return !e || typeof e != "object" ? t : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: Ee(e.prompt),
		theme: i(e.theme),
		draw: Te(e.draw),
		cg: Se(e.cg),
		studio: be(e.studio)
	};
}
function be(e) {
	let t = e && typeof e == "object" ? e : {}, n = [];
	for (let e of Array.isArray(t.dna) ? t.dna : []) {
		let t = he(e);
		t && !n.some((e) => e.name === t.name) && n.push(t);
	}
	let r = Array.isArray(t.moods) ? t.moods.filter((e) => typeof e == "string" && le.includes(e)) : [...ue], i = Math.round(Number(t.tolerance));
	return {
		dna: n,
		moods: r.length ? [...new Set(r)] : [...ue],
		cutout: t.cutout !== !1,
		tolerance: Number.isFinite(i) && i >= 0 && i <= 160 ? i : 40
	};
}
var xe = "lowres, bad anatomy, bad hands, text, watermark, signature";
function Se(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		auto: t.auto === !0,
		width: we(t.width, 1216),
		height: we(t.height, 832),
		negativePrompt: typeof t.negativePrompt == "string" ? t.negativePrompt.slice(0, 2e3) : xe
	};
}
var Ce = [
	"auto",
	"xiaobaix",
	"nai"
];
function we(e, t) {
	let n = Math.round(Number(e) / 64) * 64;
	return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : t;
}
function Te(e) {
	let t = e && typeof e == "object" ? e : {}, n = t.nai && typeof t.nai == "object" ? t.nai : {}, r = m(), i = (e, t) => typeof e == "string" && e.trim() ? e.trim() : t, a = (e, t, n, r) => {
		let i = Number(e);
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	};
	return {
		channel: Ce.includes(t.channel) ? t.channel : "auto",
		width: we(t.width, 832),
		height: we(t.height, 1216),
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
function Ee(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.depth);
	return {
		enabled: t.enabled !== !1,
		depth: Number.isInteger(n) && n >= 0 && n <= 100 ? n : 1
	};
}
function x(e) {
	e.ctx().saveSettingsDebounced();
}
// src/modules/registry.ts
var De = /* @__PURE__ */ new Map();
function Oe(e, t) {
	De.has(e) || De.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function ke(e) {
	for (let t of De.values()) {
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
function Ae() {
	Oe("hello", () => import("./modules/hello.js"));
}
// src/ui/wand-entry.ts
var je = "stgal-wand-entry";
function Me(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(je)) return;
	let i = document.createElement("div");
	i.id = je, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), Ne(t);
}
function Ne(e) {
	let t = document.getElementById(je);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/card-pack.ts
var Pe = "igs-character-card", S = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Fe(e) {
	let t = S(e), n = {};
	for (let [e, r] of Object.entries(S(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(S(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(S(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(S(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(S(n))) {
			let n = {};
			for (let [e, t] of Object.entries(S(S(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(S(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function Ie(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Le = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function Re(e, t) {
	let n = [];
	for (let r of Object.values(S(e))) {
		let e = S(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = S(e.files), o = null;
		for (let n of Le) {
			let r = S(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Ie(e[n]);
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
function ze(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Pe} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: Fe(n.library),
		images: Re(n.images, i),
		moodGroups: ie(n.moodGroups),
		timeGroups: ie(n.timeGroups),
		weatherGroups: ie(n.weatherGroups),
		spriteLayouts: S(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function Be(e) {
	return ze(d(e));
}
function Ve(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/store.ts
var He = "stgal-assets", Ue = 2, We = null;
function Ge() {
	return We || (We = new Promise((e, t) => {
		let n = indexedDB.open(He, Ue);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images"), e.objectStoreNames.contains("generated") || e.createObjectStore("generated", { keyPath: "id" }).createIndex("chatId", "chatId");
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
			We = null, t(n.error);
		};
	}), We);
}
function Ke(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function qe(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var Je = (e, t) => `${e}\u0000${t}`;
async function Ye(e) {
	let t = await Ge(), n = await Xe(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
	for (let t of n?.imageIds ?? []) i.delete(Je(e.characterName, t));
	let a = 0;
	for (let t of e.images) a += t.bytes.byteLength, i.put(new Blob([t.bytes], { type: t.mime }), Je(e.characterName, t.id));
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
	return r.objectStore("packs").put(o), await Ke(r), o;
}
async function Xe(e) {
	return await qe((await Ge()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function Ze() {
	return await qe((await Ge()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function Qe(e) {
	let t = await Xe(e);
	if (!t) return;
	let n = (await Ge()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(Je(e, n));
	n.objectStore("packs").delete(e), await Ke(n);
}
async function $e(e, t) {
	return await qe((await Ge()).transaction("images", "readonly").objectStore("images").get(Je(e, t))) ?? null;
}
var et = "studio-";
async function tt(e, t, n) {
	let r = (await Ge()).transaction(["packs", "images"], "readwrite"), i = r.objectStore("packs"), a = r.objectStore("images"), o = await qe(i.get(e)) ?? null ?? {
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
		i?.startsWith("studio-") && (a.delete(Je(e, i)), c.delete(i));
		let u = `${et}${l}-${t}`;
		a.put(r.blob, Je(e, u)), c.add(u), s[r.mood] = `igs-gen:${u}`, o.bytes += r.blob.size;
	}
	return o.library = {
		...o.library,
		characters: {
			...o.library.characters,
			[t]: s
		}
	}, o.imageIds = [...c], o.importedAt = Date.now(), i.put(o), await Ke(r), o;
}
async function nt(e) {
	let t = (await Ge()).transaction("generated", "readwrite");
	t.objectStore("generated").put(e), await Ke(t);
}
async function rt(e) {
	return await qe((await Ge()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function it(e) {
	let t = (await Ge()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await Ke(t);
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function at(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var C = {}, ot = [], st = () => {}, ct = () => !1, lt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ut = (e) => e.startsWith("onUpdate:"), w = Object.assign, dt = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, ft = Object.prototype.hasOwnProperty, T = (e, t) => ft.call(e, t), E = Array.isArray, pt = (e) => yt(e) === "[object Map]", mt = (e) => yt(e) === "[object Set]", ht = (e) => yt(e) === "[object Date]", D = (e) => typeof e == "function", O = (e) => typeof e == "string", gt = (e) => typeof e == "symbol", k = (e) => typeof e == "object" && !!e, _t = (e) => (k(e) || D(e)) && D(e.then) && D(e.catch), vt = Object.prototype.toString, yt = (e) => vt.call(e), bt = (e) => yt(e).slice(8, -1), xt = (e) => yt(e) === "[object Object]", St = (e) => O(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Ct = /* @__PURE__ */ at(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), wt = 1e4, Tt = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > wt && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, Et = /-\w/g, A = /* @__PURE__ */ Tt((e) => e.replace(Et, (e) => e.slice(1).toUpperCase())), Dt = /\B([A-Z])/g, Ot = /* @__PURE__ */ Tt((e) => e.replace(Dt, "-$1").toLowerCase()), kt = /* @__PURE__ */ Tt((e) => e.charAt(0).toUpperCase() + e.slice(1)), At = /* @__PURE__ */ Tt((e) => e ? `on${kt(e)}` : ""), jt = (e, t) => !Object.is(e, t), Mt = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, Nt = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Pt = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, Ft, It = () => Ft ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function Lt(e) {
	if (E(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = O(r) ? Vt(r) : Lt(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (O(e) || k(e)) return e;
}
var Rt = /;(?![^(]*\))/g, zt = /:([^]+)/, Bt = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Vt(e) {
	let t = {};
	return e.replace(Bt, (e) => e.startsWith("/*") ? "" : e).split(Rt).forEach((e) => {
		if (e) {
			let n = e.split(zt);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Ht(e) {
	let t = "";
	if (O(e)) t = e;
	else if (E(e)) for (let n = 0; n < e.length; n++) {
		let r = Ht(e[n]);
		r && (t += r + " ");
	}
	else if (k(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Ut = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Wt = /* @__PURE__ */ at(Ut);
Ut + "";
function Gt(e) {
	return !!e || e === "";
}
function Kt(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Xt(e[i], t[i], n);
	return r;
}
function qt(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Xt(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Jt(e, t, n) {
	let r = pt(e), i = pt(t);
	if (r || i || (r = mt(e), i = mt(t), r || i)) return r && i ? qt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = T(e, r), a = T(t, r);
		if (i && !a || !i && a || !Xt(e[r], t[r], n)) return !1;
	}
	return Qt(e) === Qt(t);
}
function Yt(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Xt(e, t, n) {
	if (e === t) return !0;
	let r = ht(e), i = ht(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = gt(e), i = gt(t), r || i ? e === t : (r = E(e), i = E(t), r || i ? r && i ? Yt(e, t, n, Kt) : !1 : (r = k(e), i = k(t), r || i ? !r || !i ? !1 : Yt(e, t, n, Jt) : String(e) === String(t))));
}
function Zt(e, t) {
	return e.findIndex((e) => Xt(e, t));
}
function Qt(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? yt(e) : String(e);
}
var $t = (e) => !!(e && e.__v_isRef === !0), j = (e) => O(e) ? e : e == null ? "" : E(e) || k(e) && (e.toString === vt || !D(e.toString)) ? $t(e) ? j(e.value) : JSON.stringify(e, en, 2) : String(e), en = (e, t) => $t(t) ? en(e, t.value) : pt(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[tn(t, r) + " =>"] = n, e), {}) } : mt(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => tn(e)) } : gt(t) ? tn(t) : k(t) && !E(t) && !xt(t) ? String(t) : t, tn = (e, t = "") => gt(e) ? `Symbol(${e.description ?? t})` : e, M, nn = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && M && (M.active ? (this.parent = M, this.index = (M.scopes || (M.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = M;
			try {
				return M = this, e();
			} finally {
				M = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = M, M = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (M === this) M = this.prevScope;
			else {
				let e = M;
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
function rn() {
	return M;
}
var N, an = /* @__PURE__ */ new WeakSet(), on = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, M && (M.active ? M.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, an.has(this) && (an.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || un(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Cn(this), pn(this);
		let e = N, t = yn;
		N = this, yn = !0;
		try {
			return this.fn();
		} finally {
			mn(this), N = e, yn = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) _n(e);
			this.deps = this.depsTail = void 0, Cn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? an.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		hn(this) && this.run();
	}
	get dirty() {
		return hn(this);
	}
}, sn = 0, cn, ln;
function un(e, t = !1) {
	e.flags |= 8, t ? (e.next = ln, ln = e) : (e.next = cn, cn = e);
}
function dn() {
	sn++;
}
function fn() {
	if (--sn > 0) return;
	if (ln) {
		let e = ln;
		for (ln = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; cn;) {
		let t = cn;
		for (cn = void 0; t;) {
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
function pn(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function mn(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), _n(r), vn(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function hn(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (gn(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function gn(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === wn) || (e.globalVersion = wn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !hn(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = N, r = yn;
	N = e, yn = !0;
	try {
		pn(e);
		let n = e.fn(e._value);
		(t.version === 0 || jt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		N = n, yn = r, mn(e), e.flags &= -3;
	}
}
function _n(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) _n(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function vn(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var yn = !0, bn = [];
function xn() {
	bn.push(yn), yn = !1;
}
function Sn() {
	let e = bn.pop();
	yn = e === void 0 || e;
}
function Cn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = N;
		N = void 0;
		try {
			t();
		} finally {
			N = e;
		}
	}
}
var wn = 0, Tn = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, En = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!N || !yn || N === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== N) t = this.activeLink = new Tn(N, this), N.deps ? (t.prevDep = N.depsTail, N.depsTail.nextDep = t, N.depsTail = t) : N.deps = N.depsTail = t, Dn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = N.depsTail, t.nextDep = void 0, N.depsTail.nextDep = t, N.depsTail = t, N.deps === t && (N.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, wn++, this.notify(e);
	}
	notify(e) {
		dn();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			fn();
		}
	}
};
function Dn(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Dn(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var On = /* @__PURE__ */ new WeakMap(), kn = /* @__PURE__ */ Symbol(""), An = /* @__PURE__ */ Symbol(""), jn = /* @__PURE__ */ Symbol("");
function P(e, t, n) {
	if (yn && N) {
		let t = On.get(e);
		t || On.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new En()), r.map = t, r.key = n), r.track();
	}
}
function Mn(e, t, n, r, i, a) {
	let o = On.get(e);
	if (!o) {
		wn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (dn(), t === "clear") o.forEach(s);
	else {
		let i = E(e), a = i && St(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === jn || !gt(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(jn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(kn)), pt(e) && s(o.get(An)));
				break;
			case "delete":
				i || (s(o.get(kn)), pt(e) && s(o.get(An)));
				break;
			case "set": pt(e) && s(o.get(kn));
		}
	}
	fn();
}
function Nn(e) {
	let t = /* @__PURE__ */ I(e);
	return t === e || (P(t, "iterate", jn), /* @__PURE__ */ F(e)) ? t : /* @__PURE__ */ vr(e) ? /* @__PURE__ */ _r(e) ? t.map((e) => xr(L(e))) : t.map(xr) : t.map(L);
}
function Pn(e) {
	return P(e = /* @__PURE__ */ I(e), "iterate", jn), e;
}
function Fn(e, t) {
	return /* @__PURE__ */ vr(e) ? xr(/* @__PURE__ */ _r(e) ? L(t) : t) : L(t);
}
var In = {
	__proto__: null,
	[Symbol.iterator]() {
		return Ln(this, Symbol.iterator, (e) => Fn(this, e));
	},
	concat(...e) {
		return Nn(this).concat(...e.map((e) => E(e) ? Nn(e) : e));
	},
	entries() {
		return Ln(this, "entries", (e) => (e[1] = Fn(this, e[1]), e));
	},
	every(e, t) {
		return Bn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return Bn(this, "filter", e, t, (e) => e.map((e) => Fn(this, e)), arguments);
	},
	find(e, t) {
		return Bn(this, "find", e, t, (e) => Fn(this, e), arguments);
	},
	findIndex(e, t) {
		return Bn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return Bn(this, "findLast", e, t, (e) => Fn(this, e), arguments);
	},
	findLastIndex(e, t) {
		return Bn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return Bn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Hn(this, "includes", e);
	},
	indexOf(...e) {
		return Hn(this, "indexOf", e);
	},
	join(e) {
		return Nn(this).join(e);
	},
	lastIndexOf(...e) {
		return Hn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return Bn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Un(this, "pop");
	},
	push(...e) {
		return Un(this, "push", e);
	},
	reduce(e, ...t) {
		return Vn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Vn(this, "reduceRight", e, t);
	},
	shift() {
		return Un(this, "shift");
	},
	some(e, t) {
		return Bn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Un(this, "splice", e);
	},
	toReversed() {
		return Nn(this).toReversed();
	},
	toSorted(e) {
		return Nn(this).toSorted(e);
	},
	toSpliced(...e) {
		return Nn(this).toSpliced(...e);
	},
	unshift(...e) {
		return Un(this, "unshift", e);
	},
	values() {
		return Ln(this, "values", (e) => Fn(this, e));
	}
};
function Ln(e, t, n) {
	let r = Pn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ F(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Rn(a.next(), n), i !== zn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => Rn(a._next(), n);
	}
	return a;
}
function Rn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var zn = Array.prototype;
function Bn(e, t, n, r, i, a) {
	let o = Pn(e), s = o !== e && !/* @__PURE__ */ F(e), c = o[t];
	if (c !== zn[t]) {
		let t = c.apply(e, a);
		return s ? L(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Fn(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Vn(e, t, n, r) {
	let i = Pn(e), a = i !== e && !/* @__PURE__ */ F(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Fn(e, t)), n.call(this, t, Fn(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Fn(e, c) : c;
}
function Hn(e, t, n) {
	let r = /* @__PURE__ */ I(e);
	P(r, "iterate", jn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ yr(n[0]) ? (n[0] = /* @__PURE__ */ I(n[0]), r[t](...n)) : i;
}
function Un(e, t, n = []) {
	xn(), dn();
	let r = (/* @__PURE__ */ I(e))[t].apply(e, n);
	return fn(), Sn(), r;
}
var Wn = /* @__PURE__ */ at("__proto__,__v_isRef,__isVue"), Gn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(gt));
function Kn(e) {
	gt(e) || (e = String(e));
	let t = /* @__PURE__ */ I(this);
	return P(t, "has", e), t.hasOwnProperty(e);
}
var qn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? dr : ur : i ? lr : cr).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = E(e);
		if (!r) {
			let e;
			if (a && (e = In[t])) return e;
			if (t === "hasOwnProperty") return Kn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ R(e) ? e : n);
		if ((gt(t) ? Gn.has(t) : Wn(t)) || (r || P(e, "get", t), i)) return o;
		if (/* @__PURE__ */ R(o)) {
			let e = a && St(t) ? o : o.value;
			return r && k(e) ? /* @__PURE__ */ hr(e) : e;
		}
		return k(o) ? r ? /* @__PURE__ */ hr(o) : /* @__PURE__ */ pr(o) : o;
	}
}, Jn = class extends qn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = E(e) && St(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ vr(i);
			if (!/* @__PURE__ */ F(n) && !/* @__PURE__ */ vr(n) && (i = /* @__PURE__ */ I(i), n = /* @__PURE__ */ I(n)), !a && /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : T(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ R(e) ? e : r);
		return e === /* @__PURE__ */ I(r) && s && (o ? jt(n, i) && Mn(e, "set", t, n, i) : Mn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = T(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Mn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return gt(t) && Gn.has(t) || P(e, "has", t), n;
	}
	ownKeys(e) {
		return P(e, "iterate", E(e) ? "length" : kn), Reflect.ownKeys(e);
	}
}, Yn = class extends qn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Xn = /* @__PURE__ */ new Jn(), Zn = /* @__PURE__ */ new Yn(), Qn = /* @__PURE__ */ new Jn(!0), $n = (e) => e, er = (e) => Reflect.getPrototypeOf(e);
function tr(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ I(i), o = pt(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? $n : t ? xr : L;
		return !t && P(a, "iterate", c ? An : kn), w(Object.create(l), { next() {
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
function nr(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function rr(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ I(r), a = /* @__PURE__ */ I(n);
			e || (jt(n, a) && P(i, "get", n), P(i, "get", a));
			let { has: o } = er(i), s = t ? $n : e ? xr : L;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && P(/* @__PURE__ */ I(t), "iterate", kn), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ I(n), i = /* @__PURE__ */ I(t);
			return e || (jt(t, i) && P(r, "has", t), P(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ I(a), s = t ? $n : e ? xr : L;
			return !e && P(o, "iterate", kn), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return w(n, e ? {
		add: nr("add"),
		set: nr("set"),
		delete: nr("delete"),
		clear: nr("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ I(this), r = er(n), i = /* @__PURE__ */ I(e), a = !t && !/* @__PURE__ */ F(e) && !/* @__PURE__ */ vr(e) ? i : e;
			return r.has.call(n, a) || jt(e, a) && r.has.call(n, e) || jt(i, a) && r.has.call(n, i) || (n.add(a), Mn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ F(n) || /* @__PURE__ */ vr(n) || (n = /* @__PURE__ */ I(n));
			let r = /* @__PURE__ */ I(this), { has: i, get: a } = er(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ I(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? jt(n, s) && Mn(r, "set", e, n, s) : Mn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ I(this), { has: n, get: r } = er(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ I(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Mn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ I(this), t = e.size !== 0, n = e.clear();
			return t && Mn(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = tr(r, e, t);
	}), n;
}
function ir(e, t) {
	let n = rr(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(T(n, i) && i in r ? n : r, i, a);
}
var ar = { get: /* @__PURE__ */ ir(!1, !1) }, or = { get: /* @__PURE__ */ ir(!1, !0) }, sr = { get: /* @__PURE__ */ ir(!0, !1) }, cr = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ new WeakMap(), ur = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakMap();
function fr(e) {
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
function pr(e) {
	return /* @__PURE__ */ vr(e) ? e : gr(e, !1, Xn, ar, cr);
}
// @__NO_SIDE_EFFECTS__
function mr(e) {
	return gr(e, !1, Qn, or, lr);
}
// @__NO_SIDE_EFFECTS__
function hr(e) {
	return gr(e, !0, Zn, sr, ur);
}
function gr(e, t, n, r, i) {
	if (!k(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = fr(bt(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function _r(e) {
	return /* @__PURE__ */ vr(e) ? /* @__PURE__ */ _r(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function vr(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function yr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ I(t) : e;
}
function br(e) {
	return !T(e, "__v_skip") && Object.isExtensible(e) && Nt(e, "__v_skip", !0), e;
}
var L = (e) => k(e) ? /* @__PURE__ */ pr(e) : e, xr = (e) => k(e) ? /* @__PURE__ */ hr(e) : e;
// @__NO_SIDE_EFFECTS__
function R(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function z(e) {
	return Cr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Sr(e) {
	return Cr(e, !0);
}
function Cr(e, t) {
	return /* @__PURE__ */ R(e) ? e : new wr(e, t);
}
var wr = class {
	constructor(e, t) {
		this.dep = new En(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ I(e), this._value = t ? e : L(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ F(e) || /* @__PURE__ */ vr(e);
		e = n ? e : /* @__PURE__ */ I(e), jt(e, t) && (this._rawValue = e, this._value = n ? e : L(e), this.dep.trigger());
	}
};
function B(e) {
	return /* @__PURE__ */ R(e) ? e.value : e;
}
var Tr = {
	get: (e, t, n) => t === "__v_raw" ? e : B(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Er(e) {
	return /* @__PURE__ */ _r(e) ? e : new Proxy(e, Tr);
}
var Dr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new En(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = wn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && N !== this) return un(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return gn(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Or(e, t, n = !1) {
	let r, i;
	return D(e) ? r = e : (r = e.get, i = e.set), new Dr(r, i, n);
}
var kr = {}, Ar = /* @__PURE__ */ new WeakMap(), jr = void 0;
function Mr(e, t = !1, n = jr) {
	if (n) {
		let t = Ar.get(n);
		t || Ar.set(n, t = []), t.push(e);
	}
}
function Nr(e, t, n = C) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ F(e) || i === !1 || i === 0 ? Pr(e, 1) : Pr(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ R(e) ? (d = () => e.value, m = /* @__PURE__ */ F(e)) : /* @__PURE__ */ _r(e) ? (d = () => l(e), m = !0) : E(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ _r(e) || /* @__PURE__ */ F(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ R(e)) return e.value;
		if (/* @__PURE__ */ _r(e)) return l(e);
		if (D(e)) return c ? c(e, 2) : e();
	})) : d = D(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			xn();
			try {
				f();
			} finally {
				Sn();
			}
		}
		let t = jr;
		jr = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			jr = t;
		}
	} : st, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => Pr(e(), t);
	}
	let g = rn(), _ = () => {
		u.stop(), g && g.active && dt(g.effects, u);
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
	let v = h ? Array(e.length).fill(kr) : kr, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => jt(e, v[t])) : jt(n, v))) {
					let e = jr;
					xn();
					try {
						f && f(), jr = u;
						let e = [
							n,
							v === kr ? void 0 : h && v[0] === kr ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						jr = e, Sn();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new on(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => Mr(e, !1, u), f = u.onStop = () => {
		let e = Ar.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			Ar.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function Pr(e, t = 1e400, n) {
	if (t <= 0 || !k(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ R(e)) Pr(e.value, t, n);
	else if (E(e)) for (let r = 0; r < e.length; r++) Pr(e[r], t, n);
	else if (mt(e) || pt(e)) e.forEach((e) => {
		Pr(e, t, n);
	});
	else if (xt(e)) {
		for (let r in e) Pr(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Pr(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Fr(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Lr(e, t, n);
	}
}
function Ir(e, t, n, r) {
	if (D(e)) {
		let i = Fr(e, t, n, r);
		return i && _t(i) && i.catch((e) => {
			Lr(e, t, n, void 0, !0);
		}), i;
	}
	if (E(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Ir(e[a], t, n, r));
		return i;
	}
}
function Lr(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || C;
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
			xn(), Fr(o, null, 10, [
				e,
				a,
				s
			]), Sn();
			return;
		}
	}
	Rr(e, n, a, r, s);
}
function Rr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var V = [], zr = -1, Br = [], Vr = null, Hr = 0, Ur = /* @__PURE__ */ Promise.resolve(), Wr = null;
function Gr(e) {
	let t = Wr || Ur;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Kr(e) {
	let t = zr + 1, n = V.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = V[r], a = ei(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function qr(e) {
	if (!(e.flags & 1)) {
		let t = ei(e), n = V[V.length - 1];
		!n || !(e.flags & 2) && t >= ei(n) ? V.push(e) : V.splice(Kr(t), 0, e), e.flags |= 1, Jr();
	}
}
function Jr() {
	Wr ||= Ur.then(ti);
}
function Yr(e) {
	if (!E(e)) Vr && e.id === -1 ? Vr.splice(Hr + 1, 0, e) : e.flags & 1 || (Br.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Br.push(e[t]);
	Jr();
}
function Xr(e, t, n, r = zr + 1) {
	for (; r < V.length; r++) {
		let n = V[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			V.splice(r, 1), r = e ? r - 1 : zr, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Zr(e, t, n = 0) {
	if (Br.length) {
		let e = Br, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Br.length; i++) {
				let a = Br[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Br[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => ei(e) - ei(t));
		if (Br.length = r, Vr) {
			for (let e = 0; e < i.length; e++) Vr.push(i[e]);
			return;
		}
		for (Vr = i, Hr = 0; Hr < Vr.length; Hr++) {
			let e = Vr[Hr];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Vr = null, Hr = 0;
	}
}
var Qr = !1;
function $r(e, t) {
	if (Qr) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Br);
	e(), Qr = !0;
	try {
		Xr(void 0, t), Zr(void 0, n, t);
	} finally {
		Qr = !1;
	}
}
var ei = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function ti(e) {
	try {
		for (zr = 0; zr < V.length; zr++) {
			let e = V[zr];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Fr(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; zr < V.length; zr++) {
			let e = V[zr];
			e && (e.flags &= -2);
		}
		zr = -1, V.length = 0, Zr(e), Wr = null, (V.length || Br.length) && ti(e);
	}
}
var H = null, ni = null;
function ri(e) {
	let t = H;
	return H = e, ni = e && e.type.__scopeId || null, t;
}
function ii(e, t = H, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && _o(-1);
		let i = ri(t), a = mo.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = mo.length; e > a; e--) ho();
			ri(i), r._d && _o(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function ai(e, t) {
	if (H === null) return e;
	let n = Qo(H), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [i, a, o, s = C] = t[e];
		i && (D(i) && (i = {
			mounted: i,
			updated: i
		}), i.deep && Pr(a), r.push({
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
function oi(e, t, n, r) {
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
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = w({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (xn(), Ir(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), Sn());
	}
}
function si(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function ci(e, t, n = !1) {
	let r = Ro();
	if (r || ba) {
		let i = ba ? ba._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && D(t) ? t.call(r && r.proxy) : t;
	}
}
var li = /* @__PURE__ */ Symbol.for("v-scx"), ui = () => ci(li);
function di(e, t, n) {
	return fi(e, t, n);
}
function fi(e, t, n = C) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = w({}, n), c = t && r || !t && a !== "post", l;
	if (Wo) {
		if (a === "sync") {
			let e = ui();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = st, e.resume = st, e.pause = st, e;
		}
	}
	let u = Q;
	s.call = (e, t, n) => Ir(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, W(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : qr(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = Nr(e, t, s);
	return Wo && (l ? l.push(f) : c && f()), f;
}
function pi(e, t, n) {
	let r = this.proxy, i = O(e) ? e.includes(".") ? mi(r, e) : () => r[e] : e.bind(r, r), a;
	D(t) ? a = t : (a = t.handler, n = t);
	let o = Vo(this), s = fi(i, a.bind(r), n);
	return o(), s;
}
function mi(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var hi = /* @__PURE__ */ Symbol("_vte"), gi = (e) => e.__isTeleport, _i = /* @__PURE__ */ Symbol("_leaveCb");
function vi(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== K) {
			t = n;
			break;
		}
	}
	return t;
}
function yi(e) {
	if (!ki(e)) return gi(e.type) && e.children ? vi(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && D(n.default)) return n.default();
	}
}
function bi(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		bi(gi(n.type) && yi(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && bi(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === G && E(e.children)) {
		let n = Da(e.children, !1);
		n && bi(n, t);
	}
}
function xi(e) {
	if (e.component) return xi(e.component.subTree);
	if (e.type === G) {
		let t = E(e.children) && Da(e.children, !1);
		return t ? xi(t) : void 0;
	}
	if (e.type !== K) return e;
}
// @__NO_SIDE_EFFECTS__
function Si(e, t) {
	return D(e) ? /* @__PURE__ */ w({ name: e.name }, t, { setup: e }) : e;
}
function Ci(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function wi(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Ti = /* @__PURE__ */ new WeakMap();
function Ei(e, t, n, r, i = !1) {
	if (E(e)) {
		e.forEach((e, a) => Ei(e, t && (E(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Oi(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Ei(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Qo(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === C ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ I(d), p = d === C ? ct : (e) => !wi(u, e) && T(f, e), m = (e, t) => !(t && wi(u, t));
	if (l != null && l !== c) {
		if (Di(t), O(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ R(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (D(c)) Fr(c, s, 12, [o, u]);
	else {
		let t = O(c), r = /* @__PURE__ */ R(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) E(n) && dt(n, a);
					else if (E(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), Ti.delete(e);
				};
				t.id = -1, Ti.set(e, t), W(t, n);
			} else Di(e), s();
		}
	}
}
function Di(e) {
	let t = Ti.get(e);
	t && (t.flags |= 8, Ti.delete(e));
}
It().requestIdleCallback, It().cancelIdleCallback;
var Oi = (e) => !!e.type.__asyncLoader, ki = (e) => e.type.__isKeepAlive;
function Ai(e, t) {
	Mi(e, "a", t);
}
function ji(e, t) {
	Mi(e, "da", t);
}
function Mi(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Pi(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) ki(e.parent.vnode) && Ni(r, t, n, e), e = e.parent;
	}
}
function Ni(e, t, n, r) {
	let i = Pi(t, e, r, !0), a = Pi("um", () => dt(r[t], i), n);
	a.flags = 16;
}
function Pi(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			xn();
			let i = Vo(n), a = Ir(t, n, e, r);
			return i(), Sn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Fi = (e) => (t, n = Q) => {
	Wo && e !== "sp" || Pi(e, (...e) => t(...e), n);
}, Ii = Fi("bm"), Li = Fi("m"), Ri = Fi("bu"), zi = Fi("u"), Bi = Fi("bum"), Vi = Fi("um"), Hi = Fi("sp"), Ui = Fi("rtg"), Wi = Fi("rtc");
function Gi(e, t = Q) {
	Pi("ec", e, t);
}
var Ki = "components", qi = /* @__PURE__ */ Symbol.for("v-ndc");
function Ji(e) {
	return O(e) ? Yi(Ki, e, !1) || e : e || qi;
}
function Yi(e, t, n = !0, r = !1) {
	let i = H || Q;
	if (i) {
		let n = i.type;
		if (e === Ki) {
			let e = $o(n, !1);
			if (e && (e === t || e === A(t) || e === kt(A(t)))) return n;
		}
		let a = Xi(i[e] || n[e], t) || Xi(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Xi(e, t) {
	return e && (e[t] || e[A(t)] || e[kt(A(t))]);
}
function Zi(e, t, n, r) {
	let i, a = n && n[r], o = E(e);
	if (o || O(e)) {
		let n = o && /* @__PURE__ */ _r(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ F(e), s = /* @__PURE__ */ vr(e), e = Pn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? xr(L(e[n])) : L(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (k(e)) {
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
var Qi = (e) => e ? Uo(e) ? Qo(e) : Qi(e.parent) : null, $i = /* @__PURE__ */ w(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Qi(e.parent),
	$root: (e) => Qi(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ca(e),
	$forceUpdate: (e) => e.f ||= () => {
		qr(e.update);
	},
	$nextTick: (e) => e.n ||= Gr.bind(e.proxy),
	$watch: (e) => pi.bind(e)
}), ea = (e, t) => e !== C && !e.__isScriptSetup && T(e, t), ta = {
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
			else if (ea(r, t)) return o[t] = 1, r[t];
			else if (i !== C && T(i, t)) return o[t] = 2, i[t];
			else if (T(a, t)) return o[t] = 3, a[t];
			else if (n !== C && T(n, t)) return o[t] = 4, n[t];
			else ra && (o[t] = 0);
		}
		let l = $i[t], u, d;
		if (l) return t === "$attrs" && P(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== C && T(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, T(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return ea(i, t) ? (i[t] = n, !0) : r !== C && T(r, t) ? (r[t] = n, !0) : T(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== C && s[0] !== "$" && T(e, s) || ea(t, s) || T(a, s) || T(r, s) || T($i, s) || T(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? T(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function na(e) {
	return E(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var ra = !0;
function ia(e) {
	let t = ca(e), n = e.proxy, r = e.ctx;
	ra = !1, t.beforeCreate && oa(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: ee, render: te, renderTracked: ne, renderTriggered: re, errorCaptured: ie, serverPrefetch: ae, expose: oe, inheritAttrs: se, components: ce, directives: le, filters: ue } = t;
	if (l && aa(l, r, null), o) for (let e in o) {
		let t = o[e];
		D(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		k(t) && (e.data = /* @__PURE__ */ pr(t));
	}
	if (ra = !0, a) for (let e in a) {
		let t = a[e], i = $({
			get: D(t) ? t.bind(n, n) : D(t.get) ? t.get.bind(n, n) : st,
			set: !D(t) && D(t.set) ? t.set.bind(n) : st
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) sa(s[e], r, n, e);
	if (c) {
		let e = D(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			si(t, e[t]);
		});
	}
	u && oa(u, e, "c");
	function b(e, t) {
		E(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (b(Ii, d), b(Li, f), b(Ri, p), b(zi, m), b(Ai, h), b(ji, g), b(Gi, ie), b(Wi, ne), b(Ui, re), b(Bi, v), b(Vi, ee), b(Hi, ae), E(oe)) {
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
	te && e.render === st && (e.render = te), se != null && (e.inheritAttrs = se), ce && (e.components = ce), le && (e.directives = le), ae && Ci(e);
}
function aa(e, t, n = st) {
	E(e) && (e = pa(e));
	for (let n in e) {
		let r = e[n], i;
		i = k(r) ? "default" in r ? ci(r.from || n, r.default, !0) : ci(r.from || n) : ci(r), /* @__PURE__ */ R(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function oa(e, t, n) {
	Ir(E(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function sa(e, t, n, r) {
	let i = r.includes(".") ? mi(n, r) : () => n[r];
	if (O(e)) {
		let n = t[e];
		D(n) && di(i, n);
	} else if (D(e)) di(i, e.bind(n));
	else if (k(e)) {
		if (E(e)) e.forEach((e) => sa(e, t, n, r));
		else {
			let r = D(e.handler) ? e.handler.bind(n) : t[e.handler];
			D(r) && di(i, r, e);
		}
	}
}
function ca(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => la(c, e, o, !0)), la(c, t, o)), k(t) && a.set(t, c), c;
}
function la(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && la(e, a, n, !0), i && i.forEach((t) => la(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ua[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ua = {
	data: da,
	props: ha,
	emits: ha,
	methods: ma,
	computed: ma,
	beforeCreate: U,
	created: U,
	beforeMount: U,
	mounted: U,
	beforeUpdate: U,
	updated: U,
	beforeDestroy: U,
	beforeUnmount: U,
	destroyed: U,
	unmounted: U,
	activated: U,
	deactivated: U,
	errorCaptured: U,
	serverPrefetch: U,
	components: ma,
	directives: ma,
	watch: ga,
	provide: da,
	inject: fa
};
function da(e, t) {
	return t ? e ? function() {
		return w(D(e) ? e.call(this, this) : e, D(t) ? t.call(this, this) : t);
	} : t : e;
}
function fa(e, t) {
	return ma(pa(e), pa(t));
}
function pa(e) {
	if (E(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function U(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ma(e, t) {
	return e ? w(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ha(e, t) {
	return e ? E(e) && E(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : w(/* @__PURE__ */ Object.create(null), na(e), na(t ?? {})) : t;
}
function ga(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = w(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = U(e[r], t[r]);
	return n;
}
function _a() {
	return {
		app: null,
		config: {
			isNativeTag: ct,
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
var va = 0;
function ya(e, t) {
	return function(n, r = null) {
		D(n) || (n = w({}, n)), r != null && !k(r) && (r = null);
		let i = _a(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: va++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ts,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && D(e.install) ? (a.add(e), e.install(c, ...t)) : D(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || wo(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Qo(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Ir(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = ba;
				ba = c;
				try {
					return e();
				} finally {
					ba = t;
				}
			}
		};
		return c;
	};
}
var ba = null, xa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${A(t)}Modifiers`] || e[`${Ot(t)}Modifiers`];
function Sa(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || C, i = n, a = t.startsWith("update:"), o = a && xa(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => O(e) ? e.trim() : e)), o.number && (i = i.map(Pt)));
	let s, c = r[s = At(t)] || r[s = At(A(t))];
	!c && a && (c = r[s = At(Ot(t))]), c && Ir(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, Ir(l, e, 6, i);
	}
}
var Ca = /* @__PURE__ */ new WeakMap();
function wa(e, t, n = !1) {
	let r = n ? Ca : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!D(e)) {
		let r = (e) => {
			let n = wa(e, t, !0);
			n && (s = !0, w(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (k(e) && r.set(e, null), null) : (E(a) ? a.forEach((e) => o[e] = null) : w(o, a), k(e) && r.set(e, o), o);
}
function Ta(e, t) {
	return !e || !lt(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), T(e, t[0].toLowerCase() + t.slice(1)) || T(e, Ot(t)) || T(e, t));
}
function Ea(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = ri(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = ko(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = ko(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Oa(s);
		}
	} catch (t) {
		mo.length = 0, Lr(t, e, 1), _ = wo(K);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(ut) && (v = ka(v, a)), y = Do(y, v, !1, !0));
	}
	return n.dirs && (y = Do(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && bi(gi(y.type) && yi(y) || y, n.transition), _ = y, ri(g), _;
}
function Da(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (bo(r)) {
			if (r.type !== K || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Oa = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || lt(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ka = (e, t) => {
	let n = {};
	for (let r in e) ut(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Aa(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ja(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Ma(o, r, n) && !Ta(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ja(r, o, l) : !!o;
	return !1;
}
function ja(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!T(e, a) || Ma(t, e, a) && !Ta(n, a)) return !0;
	}
	return !1;
}
function Ma(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && k(r) && k(i) ? !Xt(r, i) : r !== i;
}
function Na({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Pa = {}, Fa = () => Object.create(Pa), Ia = (e) => Object.getPrototypeOf(e) === Pa;
function La(e, t, n, r = !1) {
	let i = {}, a = Fa();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), za(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ mr(i) : e.type.props ? i : a, e.attrs = a;
}
function Ra(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ I(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Ta(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (T(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = A(o);
						i[t] = Ba(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		za(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (T(t, a) || (r = Ot(a)) !== a && T(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Ba(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && T(t, e) || (delete a[e], l = !0);
	}
	l && Mn(e.attrs, "set", "");
}
function za(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (Ct(c)) continue;
		let l = t[c], u;
		i && T(i, u = A(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Ta(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ I(n), r = s || C;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Ba(i, t, s, r[s], e, !T(r, s));
		}
	}
	return o;
}
function Ba(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = T(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && D(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Vo(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === Ot(n)) && (r = !0));
	}
	return r;
}
var Va = /* @__PURE__ */ new WeakMap();
function Ha(e, t, n = !1) {
	let r = n ? Va : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!D(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Ha(e, t, !0);
			w(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return k(e) && r.set(e, ot), ot;
	if (E(a)) for (let e = 0; e < a.length; e++) {
		let t = A(a[e]);
		Ua(t) && (o[t] = C);
	}
	else if (a) for (let e in a) {
		let t = A(e);
		if (Ua(t)) {
			let n = a[e], r = o[t] = E(n) || D(n) ? { type: n } : w({}, n), i = r.type, c = !1, l = !0;
			if (E(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = D(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = D(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || T(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return k(e) && r.set(e, l), l;
}
function Ua(e) {
	return e[0] !== "$" && !Ct(e);
}
var Wa = (e) => e === "_" || e === "_ctx" || e === "$stable", Ga = (e) => E(e) ? e.map(ko) : [ko(e)], Ka = (e, t, n) => {
	if (t._n) return t;
	let r = ii((...e) => Ga(t(...e)), n);
	return r._c = !1, r;
}, qa = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Wa(n)) continue;
		let i = e[n];
		if (D(i)) t[n] = Ka(n, i, r);
		else if (i != null) {
			let e = Ga(i);
			t[n] = () => e;
		}
	}
}, Ja = (e, t) => {
	let n = Ga(t);
	e.slots.default = () => n;
}, Ya = (e, t, n) => {
	for (let r in t) (n || !Wa(r)) && (e[r] = t[r]);
}, Xa = (e, t, n) => {
	let r = e.slots = Fa();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ya(r, t, n), n && Nt(r, "_", e, !0)) : qa(t, r);
	} else t && Ja(e, t);
}, Za = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = C;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : Ya(i, t, n) : (a = !t.$stable, qa(t, i)), o = t;
	} else t && (Ja(e, t), o = { default: 1 });
	if (a) for (let e in i) !Wa(e) && o[e] == null && delete i[e];
}, W = uo;
function Qa(e) {
	return $a(e);
}
function $a(e, t) {
	let n = It();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = st, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !xo(e, t) && (r = Se(e), _e(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === ot && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case fo:
				g(e, t, n, r);
				break;
			case K:
				_(e, t, n, r);
				break;
			case po:
				e ?? v(t, n, r, o);
				break;
			case G:
				ce(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? te(e, t, n, r, i, a, o, s, c) : d & 6 ? le(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, we);
		}
		u != null && i ? Ei(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Ei(e.ref, null, a, e, !0);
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
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ie(e.children, f, null, i, s, eo(e, c), l, d), _ && oi(e, null, i, "created"), re(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !Ct(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && No(p, i, e);
		}
		_ && oi(e, null, i, "beforeMount");
		let v = no(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[lo] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && W(() => {
			try {
				p && No(p, i, e), v && g.enter(f), _ && oi(e, null, i, "mounted");
			} finally {}
		}, s);
	}, re = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || co(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Ao(e[l]) : ko(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ae = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || C, m = t.props || C, h;
		if (n && to(n, !1), (h = m.onVnodeBeforeUpdate) && No(h, n, t, e), f && oi(t, e, n, "beforeUpdate"), n && to(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? oe(e.dynamicChildren, d, c, n, r, eo(t, i), o) : s || pe(e, t, c, null, n, r, eo(t, i), o, !1), l > 0) {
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
		((h = m.onVnodeUpdated) || f) && W(() => {
			h && No(h, n, t, e), f && oi(t, e, n, "updated");
		}, r);
	}, oe = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || so(c), f = u && (c.type === G || !xo(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, se = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== C) for (let o in t) !Ct(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (Ct(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ce = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ie(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (oe(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && ro(e, t, !0)) : pe(e, t, n, f, a, o, c, l, u);
	}, le = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ue(t, n, r, i, a, o, c) : b(e, t, c);
	}, ue = (e, t, n, r, i, a, o) => {
		let s = e.component = Lo(e, r, i);
		if (ki(e) && (s.ctx.renderer = we), Go(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, de, o, a), !e.el) {
				let r = s.subTree = wo(K);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else de(s, e, t, n, i, a, o);
	}, b = (e, t, n) => {
		let r = t.component = e.component;
		if (Aa(e, t, n)) {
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
					let n = ao(e);
					if (n) {
						t && (t.el = c.el, fe(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? W(t, i) : l());
							};
							t.flags = 48, W(t, i);
						});
						return;
					}
				}
				let u = t, f;
				to(e, !1), t ? (t.el = c.el, fe(e, t, o)) : t = c, n && Mt(n), (f = t.props && t.props.onVnodeBeforeUpdate) && No(f, s, t, c), to(e, !0);
				let p = Ea(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || so(m)), Se(m), e, i, a), t.el = p.el, u === null && Na(e, p.el), r && W(r, i), (f = t.props && t.props.onVnodeUpdated) && W(() => No(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Oi(t);
				if (to(e, !1), l && Mt(l), !m && (o = c && c.onVnodeBeforeMount) && No(o, d, t), to(e, !0), s && Ee) {
					let t = () => {
						e.subTree = Ea(e), Ee(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Ea(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && W(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					W(() => No(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Oi(d.vnode) && d.vnode.shapeFlag & 256) && e.a && W(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new on(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => qr(u), to(e, !0), l();
	}, fe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ra(e, t.props, r, n), Za(e, t.children, n), xn(), Xr(e), Sn();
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
		m & 8 ? (d & 16 && xe(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? he(l, f, n, r, i, a, o, s, c) : xe(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ie(f, n, r, i, a, o, s, c));
	}, me = (e, t, n, r, i, a, o, s, c) => {
		e ||= ot, t ||= ot;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Ao(t[f]) : ko(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? xe(e, i, a, !0, !1, d) : ie(t, n, r, i, a, o, s, c, d);
	}, he = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Ao(t[l]) : ko(t[l]);
			if (xo(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Ao(t[f]) : ko(t[f]);
			if (xo(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Ao(t[l]) : ko(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) _e(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Ao(t[l]) : ko(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, ee = !1, te = 0, ne = Array(y);
			for (l = 0; l < y; l++) ne[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					_e(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (ne[_ - m] === 0 && xo(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? _e(r, i, a, !0) : (ne[u - m] = l + 1, u >= te ? te = u : ee = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let re = ee ? io(ne) : ot;
			for (_ = re.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || so(f) : r;
				ne[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : ee && (_ < 0 || l !== re[_] ? ge(d, n, p, 2) : _--);
			}
		}
	}, ge = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ge(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, we);
		else if (c === G) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ge(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === po) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[_i] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), W(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[_i];
					s._isLeaving && s[_i](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, _e = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (xn(), Ei(s, null, n, e, !0), Sn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !Oi(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && No(_, t, e), u & 6) be(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && oi(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, we, r) : l && !l.hasOnce && (a !== G || d > 0 && d & 64) ? xe(l, t, n, !1, !0) : (a === G && d & 384 || !i && u & 16) && xe(c, t, n), r && ve(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && W(() => {
			_ && No(_, t, e), h && oi(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ve = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === G;
		if (o && !a) {
			ye(n, r);
			return;
		}
		if (t === po) {
			ee(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? xi(e) : e, c = () => {
			o ? d(n) && ye(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ye = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, be = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		oo(c), oo(l), r && Mt(r), i.stop(), a ? (a.flags |= 8, _e(o, e, t, n)) : o && (o.transition = e.vnode.transition, _e(o, e, t, n)), s && W(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, W(u, t);
	}, xe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) _e(e[o], t, n, r, i);
	}, Se = (e) => {
		if (e.shapeFlag & 6) return Se(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[hi];
		return n ? f(n) : t;
	}, Ce = (e, t, n) => {
		$r(() => {
			e == null ? t._vnode && _e(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Io());
	}, we = {
		p: h,
		um: _e,
		m: ge,
		r: ve,
		mt: ue,
		mc: ie,
		pc: pe,
		pbc: oe,
		n: Se,
		o: e
	}, Te, Ee;
	return t && ([Te, Ee] = t(we)), {
		render: Ce,
		hydrate: Te,
		createApp: ya(Ce, Te)
	};
}
function eo({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function to({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function no(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ro(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (E(r) && E(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Ao(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && ro(t, a)), a.type === fo && (a.patchFlag === -1 && (a = i[e] = Ao(a)), a.el = t.el), a.type === K && !a.el && (a.el = t.el);
	}
}
function io(e) {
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
function ao(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ao(t);
}
function oo(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function so(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return so(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? so(n.activeBranch) : null;
}
var co = (e) => e.__isSuspense, lo = /* @__PURE__ */ Symbol("_deferredEnter");
function uo(e, t) {
	t && t.pendingBranch ? E(e) ? t.effects.push(...e) : t.effects.push(e) : Yr(e);
}
var G = /* @__PURE__ */ Symbol.for("v-fgt"), fo = /* @__PURE__ */ Symbol.for("v-txt"), K = /* @__PURE__ */ Symbol.for("v-cmt"), po = /* @__PURE__ */ Symbol.for("v-stc"), mo = [], q = null;
function J(e = !1) {
	mo.push(q = e ? null : []);
}
function ho() {
	mo.pop(), q = mo[mo.length - 1] || null;
}
var go = 1;
function _o(e, t = !1) {
	go += e, e < 0 && q && t && (q.hasOnce = !0);
}
function vo(e) {
	return e.dynamicChildren = go > 0 ? q || ot : null, ho(), go > 0 && q && q.push(e), e;
}
function Y(e, t, n, r, i, a) {
	return vo(X(e, t, n, r, i, a, !0));
}
function yo(e, t, n, r, i) {
	return vo(wo(e, t, n, r, i, !0));
}
function bo(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function xo(e, t) {
	return e.type === t.type && e.key === t.key;
}
var So = ({ key: e }) => e ?? null, Co = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : O(e) || /* @__PURE__ */ R(e) || D(e) ? {
	i: H,
	r: e,
	k: t,
	f: !!n
} : e);
function X(e, t = null, n = null, r = 0, i = null, a = e === G ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && So(t),
		ref: t && Co(t),
		scopeId: ni,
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
		ctx: H
	};
	return s ? (jo(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= O(n) ? 8 : 16), go > 0 && !o && q && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && q.push(c), c;
}
var wo = To;
function To(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== qi || (e = K), bo(e)) {
		let r = Do(e, t, !0);
		return n && jo(r, n), go > 0 && !a && q && (r.shapeFlag & 6 ? q[q.indexOf(e)] = r : q.push(r)), r.patchFlag = -2, r;
	}
	if (es(e) && (e = e.__vccOpts), t) {
		t = Eo(t);
		let { class: e, style: n } = t;
		e && !O(e) && (t.class = Ht(e)), k(n) && (/* @__PURE__ */ yr(n) && !E(n) && (n = w({}, n)), t.style = Lt(n));
	}
	let o = O(e) ? 1 : co(e) ? 128 : gi(e) ? 64 : k(e) ? 4 : D(e) ? 2 : 0;
	return X(e, t, n, r, i, o, a, !0);
}
function Eo(e) {
	return e ? /* @__PURE__ */ yr(e) ? w({}, e) : Ia(e) ? w({}, e[Yo] || e) : e : null;
}
function Do(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Mo(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && So(l),
		ref: t && t.ref ? n && a ? E(a) ? a.concat(Co(t)) : [a, Co(t)] : Co(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== G ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Do(e.ssContent),
		ssFallback: e.ssFallback && Do(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && bi(u, c.clone(u)), u;
}
function Oo(e = " ", t = 0) {
	return wo(fo, null, e, t);
}
function Z(e = "", t = !1) {
	return t ? (J(), yo(K, null, e)) : wo(K, null, e);
}
function ko(e) {
	return e == null || typeof e == "boolean" ? wo(K) : E(e) ? wo(G, null, e.slice()) : bo(e) ? Ao(e) : wo(fo, null, String(e));
}
function Ao(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Do(e);
}
function jo(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (E(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), jo(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Ia(t) ? t._ctx = H : r === 3 && H && (H.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (D(t)) {
		if (r & 65) {
			jo(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: H
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Oo(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Mo(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Ht([t.class, r.class]));
		else if (e === "style") t.style = Lt([t.style, r.style]);
		else if (lt(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(E(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !ut(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function No(e, t, n, r = null) {
	Ir(e, t, 7, [n, r]);
}
var Po = /* @__PURE__ */ _a(), Fo = 0;
function Io() {
	return Fo;
}
function Lo(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Po, a = {
		uid: Fo++,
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
		scope: new nn(!0),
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
		propsOptions: Ha(r, i),
		emitsOptions: wa(r, i),
		emit: null,
		emitted: null,
		propsDefaults: C,
		inheritAttrs: r.inheritAttrs,
		ctx: C,
		data: C,
		props: C,
		attrs: C,
		slots: C,
		refs: C,
		setupState: C,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Sa.bind(null, a), e.ce && e.ce(a), a;
}
var Q = null, Ro = () => Q || H, zo, Bo;
{
	let e = It(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	zo = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), Bo = t("__VUE_SSR_SETTERS__", (e) => Wo = e);
}
var Vo = (e) => {
	let t = Q;
	return zo(e), e.scope.on(), () => {
		e.scope.off(), zo(t);
	};
}, Ho = () => {
	Q && Q.scope.off(), zo(null);
};
function Uo(e) {
	return e.vnode.shapeFlag & 4;
}
var Wo = !1;
function Go(e, t = !1, n = !1) {
	t && Bo(t);
	let { props: r, children: i } = e.vnode, a = Uo(e);
	La(e, r, a, t), Xa(e, i, n || t);
	let o = a ? Ko(e, t) : void 0;
	return t && Bo(!1), o;
}
function Ko(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ta);
	let { setup: r } = n;
	if (r) {
		xn();
		let n = e.setupContext = r.length > 1 ? Zo(e) : null, i = Vo(e), a = Fr(r, e, 0, [e.props, n]), o = _t(a);
		if (Sn(), i(), (o || e.sp) && !Oi(e) && Ci(e), o) {
			if (a.then(Ho, Ho), t) return a.then((n) => {
				Bo(!0);
				try {
					qo(e, n, t);
				} finally {
					Bo(!1);
				}
			}).catch((t) => {
				Lr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else qo(e, a, t);
	} else Jo(e, t);
}
function qo(e, t, n) {
	D(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : k(t) && (e.setupState = Er(t)), Jo(e, n);
}
function Jo(e, t, n) {
	let r = e.type;
	e.render ||= r.render || st;
	{
		let t = Vo(e);
		xn();
		try {
			ia(e);
		} finally {
			Sn(), t();
		}
	}
}
var Yo = /* @__PURE__ */ Symbol(), Xo = { get(e, t) {
	return P(e, "get", ""), t === Yo ? e : e[t];
} };
function Zo(e) {
	return {
		attrs: new Proxy(e.attrs, Xo),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Qo(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Er(br(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in $i) return $i[n](e);
		},
		has(e, t) {
			return t in e || t in $i;
		}
	}) : e.proxy;
}
function $o(e, t = !0) {
	return D(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function es(e) {
	return D(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ Or(e, t, Wo), ts = "3.5.46", ns = void 0, rs = typeof window < "u" && window.trustedTypes;
if (rs) try {
	ns = /* @__PURE__ */ rs.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var is = ns ? (e) => ns.createHTML(e) : (e) => e, as = "http://www.w3.org/2000/svg", os = "http://www.w3.org/1998/Math/MathML", ss = typeof document < "u" ? document : null, cs = ss && /* @__PURE__ */ ss.createElement("template"), ls = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ss.createElementNS(as, e) : t === "mathml" ? ss.createElementNS(os, e) : n ? ss.createElement(e, { is: n }) : ss.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ss.createTextNode(e),
	createComment: (e) => ss.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ss.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			cs.innerHTML = is(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = cs.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, us = /* @__PURE__ */ Symbol("_vtc");
function ds(e, t, n) {
	let r = e[us];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var fs = /* @__PURE__ */ Symbol("_vod"), ps = /* @__PURE__ */ Symbol("_vsh"), ms = /* @__PURE__ */ Symbol(""), hs = /(?:^|;)\s*display\s*:/;
function gs(e, t, n) {
	let r = e.style, i = O(n), a = !1;
	if (n && !i) {
		if (t) {
			if (O(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? vs(r, t, "");
			}
			else for (let e in t) n[e] ?? vs(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? vs(r, i, "") : Ss(e, i, !O(t) && t ? t[i] : void 0, o) || vs(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ms];
			e && (n += ";" + e), r.cssText = n, a = hs.test(n);
		}
	} else t && e.removeAttribute("style");
	fs in e && (i && t === n || (e[fs] = a ? r.display : ""), e[ps] && (r.display = "none"));
}
var _s = /\s*!important$/;
function vs(e, t, n) {
	if (E(n)) n.forEach((n) => vs(e, t, n));
	else if (n ??= "", t.startsWith("--")) _s.test(n) ? e.setProperty(t, n.replace(_s, ""), "important") : e.setProperty(t, n);
	else {
		let r = xs(e, t);
		_s.test(n) ? e.setProperty(Ot(r), n.replace(_s, ""), "important") : e[r] = n;
	}
}
var ys = [
	"Webkit",
	"Moz",
	"ms"
], bs = {};
function xs(e, t) {
	let n = bs[t];
	if (n) return n;
	let r = A(t);
	if (r !== "filter" && r in e) return bs[t] = r;
	r = kt(r);
	for (let n = 0; n < ys.length; n++) {
		let i = ys[n] + r;
		if (i in e) return bs[t] = i;
	}
	return t;
}
function Ss(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && O(r) && n === r;
}
var Cs = "http://www.w3.org/1999/xlink";
function ws(e, t, n, r, i, a = Wt(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Cs, t.slice(6, t.length)) : e.setAttributeNS(Cs, t, n) : n == null || a && !Gt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : gt(n) ? String(n) : n);
}
function Ts(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? is(n) : n);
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
		r === "boolean" ? n = Gt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Es(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ds(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Os = /* @__PURE__ */ Symbol("_vei");
function ks(e, t, n, r, i = null) {
	let a = e[Os] || (e[Os] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Ms(t);
		r ? Es(e, n, a[t] = Is(r, i), s) : o && (Ds(e, n, o, s), a[t] = void 0);
	}
}
var As = /(Once|Passive|Capture)$/, js = /^on:?(?:Once|Passive|Capture)$/;
function Ms(e) {
	let t, n;
	for (; (n = e.match(As)) && !js.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : Ot(e.slice(2)), t];
}
var Ns = 0, Ps = /* @__PURE__ */ Promise.resolve(), Fs = () => Ns ||= (Ps.then(() => Ns = 0), Date.now());
function Is(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (E(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Ir(e, t, 5, a);
			}
		} else Ir(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Fs(), n;
}
var Ls = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Rs = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? ds(e, r, o) : t === "style" ? gs(e, n, r) : lt(t) ? ut(t) || ks(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : zs(e, t, r, o)) ? (Ts(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || ws(e, t, r, o, a, t !== "value")) : e._isVueCE && (Bs(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !O(r))) ? Ts(e, A(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), ws(e, t, r, o));
};
function zs(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ls(t) && D(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ls(t) && O(n) ? !1 : t in e;
}
function Bs(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = A(t);
	return Array.isArray(n) ? n.some((e) => A(e) === r) : Object.keys(n).some((e) => A(e) === r);
}
var Vs = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return E(t) ? (e) => Mt(t, e) : t;
};
function Hs(e) {
	e.target.composing = !0;
}
function Us(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Ws = /* @__PURE__ */ Symbol("_assign"), Gs = /* @__PURE__ */ Symbol("_initialValue");
function Ks(e, t, n) {
	return t && (e = e.trim()), n && (e = Pt(e)), e;
}
var qs = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Gs] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Gs] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Ws] = Vs(i);
		let a = r || i.props && i.props.type === "number";
		Es(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Ws](Ks(e.value, n, a));
		}), (n || a) && Es(e, "change", () => {
			e.value = Ks(e.value, n, a);
		}), t || (Es(e, "compositionstart", Hs), Es(e, "compositionend", Us), Es(e, "change", Us));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Gs];
		delete e[Gs], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Ws](Ks(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Ws] = Vs(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? Pt(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Js = {
	deep: !0,
	created(e, t, n) {
		e[Ws] = Vs(n), Es(e, "change", () => {
			let t = e._modelValue, n = Xs(e), r = e.checked, i = e[Ws];
			if (E(t)) {
				let e = Zt(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (mt(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Zs(e, r));
		});
	},
	mounted: Ys,
	beforeUpdate(e, t, n) {
		e[Ws] = Vs(n), Ys(e, t, n);
	}
};
function Ys(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (E(t)) i = Zt(t, r.props.value) > -1;
	else if (mt(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Xt(t, Zs(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
function Xs(e) {
	return "_value" in e ? e._value : e.value;
}
function Zs(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Qs = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], $s = {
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
	exact: (e, t) => Qs.some((n) => e[`${n}Key`] && !t.includes(n))
}, ec = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = $s[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, tc = /* @__PURE__ */ w({ patchProp: Rs }, ls), nc;
function rc() {
	return nc ||= Qa(tc);
}
var ic = ((...e) => {
	let t = rc().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = oc(e);
		if (!r) return;
		let i = t._component;
		D(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, ac(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function ac(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function oc(e) {
	return O(e) ? document.querySelector(e) : e;
}
// src/assets/match.ts
function sc(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function cc(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = oe(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of se(a)) if (e[t]) return {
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
function lc(e, t, n, r, i = "") {
	let a = sc(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = cc(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = cc(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function uc(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = oe(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function dc(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function fc(e, t, n) {
	let r = dc(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = uc(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = uc(r.weathers, n.weather, t.weatherGroups);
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
function pc(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function mc() {
	let e = /* @__PURE__ */ z([]), t = /* @__PURE__ */ z(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = ae(t, i.moodGroups), n = ae(n, i.timeGroups), r = ae(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await Xe(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = Ve(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), $e(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = lc(i.library, a, t, n, r);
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
			let e = fc(r.library, n, t);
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
var hc = "ST-GaL", gc = 1, _c = 0, vc = 40, yc = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function bc(e) {
	return e.length > vc ? `${e.slice(0, vc).join("、")}等` : e.join("、");
}
function xc(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${bc(o)}）`), i.length && (s += `：表情 ${bc(i)}`), a.length && (s += `；服装 ${bc(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${bc(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${bc(n)}`), r.join("\n");
}
function Sc(e) {
	let t = xc(e);
	return t ? `${yc}\n${t}` : yc;
}
function Cc(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? Sc(n) : "";
	r.setExtensionPrompt(hc, i, gc, t.prompt.depth, !1, _c);
}
// src/prompt/sync.ts
async function wc(e, t) {
	let n = [];
	for (let t of pc(e)) try {
		let e = await Xe(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Cc(e, t, n);
}
function Tc(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void wc(e, t)), wc(e, t);
}
// src/ui/theme-panel.ts
function Ec(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Dc(e) {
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${Ec(n.customCss)}</textarea>
        </details>
    `;
}
function Oc(e, n, r) {
	let a = (e) => {
		r.theme = i({
			...r.theme,
			...e
		}), l(r.theme), x(n);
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
async function kc(e, t) {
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
function Ac(e, t) {
	let n = Promise.resolve(), r = 0;
	function i(i) {
		r++;
		let a = async () => {
			if (i.signal?.aborted) throw new f("aborted", "已取消");
			let n = await kc(e, t()), r = i.seed ?? p();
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
function jc() {
	let e = globalThis.xiaobaixDraw;
	return e && typeof e.generate == "function" ? e : null;
}
var Mc = {
	disabled: "unavailable",
	not_configured: "unavailable",
	aborted: "aborted",
	invalid_result: "invalid_result",
	provider_error: "provider"
};
function Nc() {
	return {
		id: "xiaobaix",
		label: "小白X",
		async status() {
			let e = jc();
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
			let t = jc();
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
				throw new f(Mc[t.code ?? ""] ?? "provider", `小白X：${t.message ?? String(e)}`);
			}
		}
	};
}
// src/draw/runtime.ts
var Pc = [], Fc = null;
function Ic(e) {
	return Pc = [Nc(), ee(() => e.draw.nai)], Fc = Ac(Pc, () => e.draw.channel), Fc;
}
function Lc() {
	return Pc;
}
function Rc() {
	if (!Fc) throw Error("出图服务未初始化");
	return Fc;
}
function zc(e, t) {
	return Rc().generate({
		...t,
		width: t.width ?? e.draw.width,
		height: t.height ?? e.draw.height
	});
}
async function Bc(e, t, n, r = {}) {
	let i = await zc(t, n), a = {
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
	return await nt(c), c;
}
// src/ui/draw-panel.ts
function Vc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Hc(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${Vc(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${Vc(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${Vc(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${Vc(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function Uc(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of Lc()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : Vc(n.reason ?? "不可用")}`);
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>`;
	}
	let s = () => {
		n.draw = ye({
			...n,
			draw: n.draw
		}).draw, x(t), o();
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
			let r = await Bc(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && it(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${Vc(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), o();
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = ye({
			...n,
			cg: n.cg
		}).cg, x(t);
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
var Wc = {
	tolerance: 40,
	feather: !0
};
function Gc(e, t, n) {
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
function Kc(e, t, n, r = Wc) {
	let [i, a, o] = Gc(e, t, n), s = r.tolerance * r.tolerance, c = (t) => {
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
async function qc(e, t = Wc) {
	let n = await createImageBitmap(e), r = document.createElement("canvas");
	r.width = n.width, r.height = n.height;
	let i = r.getContext("2d", { willReadFrequently: !0 });
	if (!i) throw Error("无法创建画布");
	i.drawImage(n, 0, 0), n.close?.();
	let a = i.getImageData(0, 0, r.width, r.height);
	return Kc(a.data, r.width, r.height, t), i.putImageData(a, 0, 0), new Promise((e, t) => r.toBlob((n) => n ? e(n) : t(/* @__PURE__ */ Error("导出 PNG 失败")), "image/png"));
}
// src/studio/runner.ts
async function Jc(e, t, n, r, i, a) {
	let o = fe(t, n), s = await zc(e, {
		prompt: o,
		negativePrompt: t.negativePrompt,
		width: t.width,
		height: t.height,
		seed: pe(t.seed, r),
		signal: a
	});
	return {
		blob: i ? await qc(s.blob, i) : s.blob,
		seed: s.seed,
		prompt: o,
		channel: s.channel
	};
}
// src/ui/studio/StudioPanel.vue?vue&type=script&setup=true&lang.ts
var Yc = {
	class: "stgal-studio",
	"data-stgal-studio": ""
}, Xc = { class: "stgal-studio-head" }, Zc = { class: "stgal-studio-card" }, Qc = { class: "stgal-studio-form" }, $c = { class: "stgal-studio-row" }, el = ["value"], tl = ["value"], nl = { class: "stgal-studio-row" }, rl = { class: "stgal-studio-row stgal-studio-row-top" }, il = { class: "stgal-studio-row" }, al = { class: "stgal-studio-row" }, ol = ["disabled"], sl = { class: "stgal-studio-row" }, cl = { class: "stgal-studio-moods" }, ll = ["value"], ul = { class: "stgal-studio-actions" }, dl = ["disabled"], fl = ["disabled"], pl = ["disabled"], ml = {
	key: 0,
	class: "stgal-studio-message",
	"data-stgal-studio-message": ""
}, hl = { class: "stgal-studio-grid" }, gl = ["data-stgal-studio-cell", "data-stgal-studio-state"], _l = { class: "stgal-studio-thumb" }, vl = ["src", "alt"], yl = { key: 1 }, bl = {
	key: 2,
	class: "stgal-studio-error"
}, xl = { key: 3 }, Sl = { class: "stgal-studio-cell-bar" }, Cl = { key: 0 }, wl = ["onUpdate:modelValue"], Tl = ["disabled", "onClick"], El = /* @__PURE__ */ Si({
	__name: "StudioPanel",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = pc(n.host)[0] ?? "", a = n.settings.studio, o = /* @__PURE__ */ z(a.dna[0]?.name ?? ""), s = /* @__PURE__ */ pr(structuredClone(a.dna[0] ?? me(""))), c = /* @__PURE__ */ z([...a.moods]), l = /* @__PURE__ */ pr(/* @__PURE__ */ new Map()), u = /* @__PURE__ */ z(!1), d = /* @__PURE__ */ z(""), f = null, p = (e) => {
			let t = l.get(e);
			return t || (t = {
				state: "idle",
				url: "",
				blob: null,
				seed: 0,
				attempt: 0,
				keep: !0,
				error: ""
			}, l.set(e, t)), t;
		}, m = $(() => [...l].filter(([, e]) => e.state === "done" && e.keep && e.blob)), h = $(() => !u.value && !!s.name.trim() && !!s.appearance.trim());
		function g() {
			let e = he(s);
			if (!e) return;
			let t = a.dna.findIndex((t) => t.name === (o.value || e.name));
			t >= 0 ? a.dna.splice(t, 1, e) : a.dna.push(e), o.value = e.name, a.moods = [...c.value], x(n.host);
		}
		function _() {
			for (let e of l.values()) e.url && URL.revokeObjectURL(e.url);
			l.clear();
		}
		function v(e) {
			let t = a.dna.find((t) => t.name === e);
			Object.assign(s, structuredClone(t ?? me(""))), o.value = t?.name ?? "", _();
		}
		function y() {
			s.seed = Math.floor(Math.random() * 0xffffffff);
		}
		async function ee(e, t) {
			let r = p(e);
			r.state = "running", r.error = "";
			try {
				let i = he(s);
				if (!i) throw Error("请先填写角色名");
				let o = a.cutout ? {
					tolerance: a.tolerance,
					feather: !0
				} : null, c = await Jc(n.settings, i, e, t, o, f?.signal);
				r.url && URL.revokeObjectURL(r.url), Object.assign(r, {
					state: "done",
					url: URL.createObjectURL(c.blob),
					blob: c.blob,
					seed: c.seed,
					attempt: t
				});
			} catch (e) {
				r.state = "error", r.error = e?.message ?? String(e);
			}
		}
		async function te(e, t) {
			if (h.value) {
				g(), u.value = !0, d.value = "", f = new AbortController();
				try {
					for (let n of e) {
						if (f.signal.aborted) break;
						await ee(n, t(n));
					}
				} finally {
					u.value = !1, f = null;
				}
			}
		}
		let ne = () => te(["平和"], () => 0), re = () => te(c.value.filter((e) => p(e).state !== "done"), () => 0), ie = (e) => te([e], () => p(e).attempt + 1), ae = () => f?.abort();
		async function oe() {
			if (!u.value && i && m.value.length) {
				g(), u.value = !0;
				try {
					let e = m.value.map(([e, t]) => ({
						mood: e,
						blob: t.blob
					}));
					await tt(i, s.name.trim(), e), window.dispatchEvent(new CustomEvent("stgal:packs-changed", { detail: { cardName: i } })), d.value = `已写入「${i}」图包：${s.name} 的 ${e.length} 张表情（${e.map((e) => e.mood).join("、")}）`;
				} catch (e) {
					d.value = `写入失败：${e?.message ?? e}`;
				} finally {
					u.value = !1;
				}
			}
		}
		return di(c, () => {
			a.moods = [...c.value], x(n.host);
		}), Bi(() => {
			f?.abort(), _();
		}), (t, n) => (J(), Y("div", Yc, [
			X("header", Xc, [
				n[13] ||= X("b", null, "立绘工坊", -1),
				X("span", Zc, "写入角色卡：" + j(B(i) || "（未打开角色聊天）"), 1),
				X("button", {
					type: "button",
					class: "stgal-studio-close",
					title: "关闭",
					onClick: n[0] ||= (e) => r("close")
				}, "✕")
			]),
			X("section", Qc, [
				X("div", $c, [n[15] ||= X("label", null, "已存角色", -1), X("select", {
					value: o.value,
					"data-stgal-studio-field": "pick",
					onChange: n[1] ||= (e) => v(e.target.value)
				}, [n[14] ||= X("option", { value: "" }, "（新角色）", -1), (J(!0), Y(G, null, Zi(B(a).dna, (e) => (J(), Y("option", {
					key: e.name,
					value: e.name
				}, j(e.name), 9, tl))), 128))], 40, el)]),
				X("div", nl, [n[16] ||= X("label", null, "角色名", -1), ai(X("input", {
					"onUpdate:modelValue": n[2] ||= (e) => s.name = e,
					type: "text",
					placeholder: "与 [igs-char:名|…] 中一致",
					"data-stgal-studio-field": "name"
				}, null, 512), [[qs, s.name]])]),
				X("div", rl, [n[17] ||= X("label", null, "外观标签", -1), ai(X("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => s.appearance = e,
					rows: "3",
					placeholder: "1girl, silver hair, long hair, blue eyes, school uniform, …",
					"data-stgal-studio-field": "appearance"
				}, null, 512), [[qs, s.appearance]])]),
				X("div", il, [n[18] ||= X("label", null, "负面词", -1), ai(X("input", {
					"onUpdate:modelValue": n[4] ||= (e) => s.negativePrompt = e,
					type: "text",
					"data-stgal-studio-field": "negative"
				}, null, 512), [[qs, s.negativePrompt]])]),
				X("div", al, [
					n[19] ||= X("label", null, "尺寸", -1),
					ai(X("input", {
						"onUpdate:modelValue": n[5] ||= (e) => s.width = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "width"
					}, null, 512), [[
						qs,
						s.width,
						void 0,
						{ number: !0 }
					]]),
					n[20] ||= X("span", null, "×", -1),
					ai(X("input", {
						"onUpdate:modelValue": n[6] ||= (e) => s.height = e,
						type: "number",
						step: "64",
						min: "256",
						max: "2048",
						"data-stgal-studio-field": "height"
					}, null, 512), [[
						qs,
						s.height,
						void 0,
						{ number: !0 }
					]]),
					n[21] ||= X("label", null, "种子", -1),
					ai(X("input", {
						"onUpdate:modelValue": n[7] ||= (e) => s.seed = e,
						type: "number",
						class: "stgal-studio-seed",
						"data-stgal-studio-field": "seed"
					}, null, 512), [[
						qs,
						s.seed,
						void 0,
						{ number: !0 }
					]]),
					X("button", {
						type: "button",
						title: "换一个种子",
						disabled: u.value,
						onClick: y
					}, "🎲", 8, ol)
				]),
				X("div", sl, [
					X("label", null, [ai(X("input", {
						"onUpdate:modelValue": n[8] ||= (e) => B(a).cutout = e,
						type: "checkbox",
						onChange: n[9] ||= (t) => B(x)(e.host)
					}, null, 544), [[Js, B(a).cutout]]), n[22] ||= Oo(" 抠除纯色背景", -1)]),
					n[23] ||= X("label", null, "容差", -1),
					ai(X("input", {
						"onUpdate:modelValue": n[10] ||= (e) => B(a).tolerance = e,
						type: "number",
						min: "0",
						max: "160",
						onChange: n[11] ||= (t) => B(x)(e.host)
					}, null, 544), [[
						qs,
						B(a).tolerance,
						void 0,
						{ number: !0 }
					]])
				]),
				X("div", cl, [(J(!0), Y(G, null, Zi(B(le), (e) => (J(), Y("label", { key: e }, [ai(X("input", {
					"onUpdate:modelValue": n[12] ||= (e) => c.value = e,
					type: "checkbox",
					value: e
				}, null, 8, ll), [[Js, c.value]]), Oo(" " + j(e), 1)]))), 128))]),
				X("div", ul, [
					X("button", {
						type: "button",
						disabled: !h.value,
						"data-stgal-studio-action": "base",
						onClick: ne
					}, "试画底图（平和）", 8, dl),
					X("button", {
						type: "button",
						disabled: !h.value,
						"data-stgal-studio-action": "all",
						onClick: re
					}, "批量生成所选表情", 8, fl),
					u.value ? (J(), Y("button", {
						key: 0,
						type: "button",
						"data-stgal-studio-action": "stop",
						onClick: ae
					}, "停止")) : Z("", !0),
					X("button", {
						type: "button",
						disabled: u.value || !B(i) || !m.value.length,
						"data-stgal-studio-action": "commit",
						onClick: oe
					}, " 写入图包（" + j(m.value.length) + "） ", 9, pl)
				]),
				n[24] ||= X("small", null, "同一角色全部表情共用外观标签、构图与种子，只换表情词，保证是\"同一个人\"。底图不满意就换种子重画。", -1),
				d.value ? (J(), Y("div", ml, j(d.value), 1)) : Z("", !0)
			]),
			X("section", hl, [(J(!0), Y(G, null, Zi(c.value, (e) => (J(), Y("div", {
				key: e,
				class: "stgal-studio-cell",
				"data-stgal-studio-cell": e,
				"data-stgal-studio-state": p(e).state
			}, [X("div", _l, [p(e).url ? (J(), Y("img", {
				key: 0,
				src: p(e).url,
				alt: e
			}, null, 8, vl)) : p(e).state === "running" ? (J(), Y("span", yl, "出图中…")) : p(e).state === "error" ? (J(), Y("span", bl, j(p(e).error), 1)) : (J(), Y("span", xl, "未生成"))]), X("div", Sl, [
				X("b", null, j(e), 1),
				p(e).state === "done" ? (J(), Y("label", Cl, [ai(X("input", {
					"onUpdate:modelValue": (t) => p(e).keep = t,
					type: "checkbox"
				}, null, 8, wl), [[Js, p(e).keep]]), n[25] ||= Oo(" 保留", -1)])) : Z("", !0),
				X("button", {
					type: "button",
					disabled: !h.value,
					title: "换种子重画这一张",
					onClick: (t) => ie(e)
				}, "↻", 8, Tl)
			])], 8, gl))), 128))])
		]));
	}
}), Dl = "stgal-studio-root", Ol = null;
function kl(e, t) {
	if (Ol) return;
	let n = document.createElement("div");
	n.id = Dl, n.className = "stgal-studio-overlay", document.body.appendChild(n), Ol = ic(El, {
		host: e,
		settings: t,
		onClose: Al
	}), Ol.mount(n);
}
function Al() {
	Ol?.unmount(), Ol = null, document.getElementById(Dl)?.remove();
}
// src/ui/settings-panel.ts
var jl = "stgal-settings-panel";
function Ml(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Nl(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Pl(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Fl(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(jl)) return;
	let i = document.createElement("div");
	i.id = jl, i.innerHTML = `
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
                <div data-stgal="theme">${Dc(t)}</div>
                <hr>
                <div data-stgal="draw">${Hc(t)}</div>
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
		t.entry.wand = n.target.checked, Ne(t), x(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, x(e), wc(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), x(e), wc(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), a("studio").addEventListener("click", () => kl(e, t)), Oc(a("theme"), e, t), Uc(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			Ll(e, t, a.settings), Pl("success", "设置已导入。"), i.remove(), Fl(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			Pl("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				Pl("success", `已导入角色卡「${await Rl(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Pl("error", `导入失败：${e.message}`);
			}
			await l(), wc(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await Qe(i), await l(), wc(e, t));
	});
	async function l() {
		try {
			let e = await Ze();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Ml(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Nl(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Ml(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${Ml(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l(), Il && window.removeEventListener("stgal:packs-changed", Il), Il = () => {
		l(), wc(e, t);
	}, window.addEventListener("stgal:packs-changed", Il);
}
var Il = null;
function Ll(e, t, n) {
	Object.assign(t, ye(n)), x(e), l(t.theme), Ne(t), wc(e, t);
}
async function Rl(e) {
	let t = Be(new Uint8Array(await e.arrayBuffer()));
	return await Ye(t), t.characterName;
}
// src/host/chat.ts
function zl(e, t) {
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
async function Bl(e) {
	let t = e.ctx().chat;
	return e.kind === "tauritavern" && t.some((e) => e == null) ? Vl(e, t.length) : t.map((e, t) => zl(e, t));
}
async function Vl(e, t) {
	let n = e.tt?.api?.chat;
	if (!n) return e.ctx().chat.map((e, t) => zl(e, t));
	let r = n.current.handle(), i = Array(t), a = await r.history.tail({ limit: 200 });
	for (; a.messages.forEach((e, t) => {
		let n = a.startIndex + t;
		i[n] = zl(e, n);
	}), a.hasMoreBefore;) a = await r.history.before(a, { limit: 200 });
	for (let e = 0; e < i.length; e++) i[e] || (i[e] = zl(null, e));
	return i;
}
// src/parse/directive-tags.ts
var Hl = [
	"scene",
	"char",
	"thought",
	"img"
], Ul = /* @__PURE__ */ new Set(), Wl = "[\\[［【]", Gl = "[:：]", Kl = `${Wl}\\s*igs\\s*-?\\s*`;
function ql(e) {
	return RegExp(`${Kl}(${e})\\s*${Gl}([^\\]］】\\n]*)[\\]］】]?`, "gi");
}
function Jl(e) {
	let t = String(e ?? ""), n = [], r = ql([...Hl, ...Ul].join("|")), i = 0, a;
	for (; a = r.exec(t);) {
		Ql(n, t.slice(i, a.index)), i = r.lastIndex;
		let e = (a[1] ?? "").toLowerCase(), o = (a[2] ?? "").trim();
		if (!Ul.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", r = ""] = Xl(o);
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
				let t = Zl(o);
				t ? n.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : Ql(n, o);
				break;
			}
			case "img": o && n.push({
				kind: "image",
				ref: o
			});
		}
	}
	return Ql(n, t.slice(i)), n;
}
function Yl(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		events: Jl(r)
	};
}
function Xl(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function Zl(e) {
	let t = Xl(e);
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
function Ql(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
// src/stage/script.ts
var $l = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function eu(e) {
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
function tu(e) {
	return e.event.kind !== "scene";
}
function nu(e, t) {
	let n = { ...$l }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = ru(n, r));
	}
	return n;
}
function ru(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function iu(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && tu(t)) return n;
	}
	return -1;
}
function au(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && tu(t)) return n;
	}
	return -1;
}
function ou(e) {
	return au(e, e.length);
}
// src/stage/slots.ts
function su(e, t) {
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
function cu(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function lu(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(cu(n)) : n.index > t && a.push(cu(n)) : n.floor === r - 1 && n.index < t && i.push(cu(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: nu(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/cg/prompt-writer.ts
var uu = "You write image-generation prompts for anime-style illustrations (NovelAI / Danbooru tags). Output ONE line of comma-separated English tags only: subject count (e.g. 1girl, 2girls), characters' appearance and expressions, action and pose, camera framing, location, time of day, lighting, weather. No sentences, no explanations, no quotes, no markdown. Do not invent characters not present. At most 60 tags.";
function du(e) {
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
function fu(e) {
	let t = String(e ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/```[a-z]*\n?|```/gi, "").trim();
	t = (t.split(/\r?\n/).map((e) => e.trim()).find((e) => e.includes(",")) ?? t.split(/\r?\n/)[0] ?? "").replace(/^(prompt|tags)\s*[:：]\s*/i, "").replace(/^["'“”]+|["'“”]+$/g, "");
	let n = t.split(/[,，]/).map((e) => e.trim()).filter(Boolean);
	return [...new Set(n)].slice(0, 60).join(", ");
}
async function pu(e, t) {
	let n = e.ctx();
	if (typeof n.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let r = await n.generateRaw({
		systemPrompt: uu,
		prompt: du(t),
		responseLength: 300
	}), i = fu(String(r ?? ""));
	if (!i) throw Error("模型没有写出可用的插图标签");
	return i;
}
var mu = (e, t) => `${e}:${t}`;
function hu() {
	return {
		version: 1,
		cg: {}
	};
}
function gu(e) {
	let t = hu(), n = e && typeof e == "object" ? e : {}, r = n.cg && typeof n.cg == "object" ? n.cg : {};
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
function _u(e, t, n, r, i = 400) {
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
function vu(e) {
	let t = e.ctx().chatMetadata;
	return t.extensions && typeof t.extensions == "object" || (t.extensions = {}), t.extensions;
}
function yu(e) {
	return gu(vu(e).stgal);
}
async function bu(e, t, n) {
	let r = e.ctx();
	if (String(r.getCurrentChatId?.() ?? "") !== t) throw Error("聊天已切换，放弃写入");
	let i = yu(e);
	n(i), vu(e).stgal = i, await r.saveMetadata();
	let a = yu(e);
	if (JSON.stringify(a) !== JSON.stringify(i)) throw Error("聊天状态保存后读回不一致");
	return a;
}
// src/cg/service.ts
var xu = /* @__PURE__ */ pr(/* @__PURE__ */ new Map()), Su = /* @__PURE__ */ z(0), Cu = /* @__PURE__ */ new Map(), wu = /* @__PURE__ */ new Set(), Tu = (e) => `${mu(e.floor, e.swipeId)}#${e.slot}`;
function Eu(e) {
	return Su.value, Cu.get(e) || (wu.has(e) || (wu.add(e), rt(e).then((t) => {
		t && Cu.set(e, URL.createObjectURL(t.blob)), wu.delete(e), Su.value++;
	})), null);
}
async function Du(e, t, n, r) {
	let i = Tu(n), a = xu.get(i);
	if (a && a.state !== "error") return;
	let o = e.ctx(), s = String(o.getCurrentChatId?.() ?? "");
	try {
		xu.set(i, { state: "writing" });
		let a = await pu(e, r);
		xu.set(i, { state: "drawing" });
		let o = await Bc(e, t, {
			prompt: a,
			negativePrompt: t.cg.negativePrompt,
			width: t.cg.width,
			height: t.cg.height
		}), c = [];
		await bu(e, s, (e) => {
			c = _u(e, mu(n.floor, n.swipeId), n.slot, {
				imageId: o.id,
				prompt: a,
				seed: o.seed,
				width: o.width,
				height: o.height,
				createdAt: o.createdAt
			});
		}).catch(async (e) => {
			throw await it(o.id), e;
		});
		for (let e of c) it(e);
		xu.delete(i);
	} catch (e) {
		throw xu.set(i, {
			state: "error",
			message: e?.message ?? String(e)
		}), e;
	}
}
function Ou(e, t) {
	return yu(e).cg[mu(t.floor, t.swipeId)]?.[t.slot] ?? null;
}
// src/ui/reader-store.ts
function ku(e, t) {
	let n = /* @__PURE__ */ Sr([]), r = /* @__PURE__ */ z(-1), i = /* @__PURE__ */ z(t.layout), a = /* @__PURE__ */ z(!0), o = mc(), s = /* @__PURE__ */ Sr(/* @__PURE__ */ new Map()), c = /* @__PURE__ */ z(0), l = $(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = $(() => nu(n.value, r.value)), d = $(() => iu(n.value, r.value) < 0), f = $(() => au(n.value, r.value) < 0), p = $(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), m = $(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return su(e).slots;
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
		let r = Ou(e, n);
		return {
			target: n,
			url: r ? Eu(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: xu.get(Tu(n)) ?? null
		};
	}
	async function ee(r) {
		let i = v(r);
		if (i) try {
			await Du(e, t, i, lu(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function te() {
		let e = iu(n.value, r.value);
		e >= 0 && (r.value = e), a.value = iu(n.value, r.value) < 0;
	}
	function ne() {
		let e = au(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function re() {
		r.value = ou(n.value), a.value = !0;
	}
	function ie(n) {
		i.value = n, t.layout = n, x(e);
	}
	async function ae() {
		await o.load(pc(e));
		let t = await Bl(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => Yl(e.index, e.name, e.isUser, e.text));
		n.value = eu(i), (a.value || r.value >= n.value.length) && (r.value = ou(n.value));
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
var Au = [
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
function ju(e, t, n = 250) {
	let { eventSource: r, eventTypes: i } = e.ctx(), a = null, o = !1, s = () => {
		a ? o = !0 : (t(), a = setTimeout(() => {
			a = null, o && (o = !1, s());
		}, n));
	}, c = [];
	for (let e of Au) {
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
var Mu = ["data-stgal-cg-slot", "data-stgal-cg-state"], Nu = ["src", "title"], Pu = {
	key: 1,
	class: "stgal-cg-status"
}, Fu = /* @__PURE__ */ Si({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ z(""), r = $(() => t.store.cgView(t.step)), i = $(() => {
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
			class: Ht(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (J(), Y("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, Nu)) : Z("", !0), i.value === "done" ? e.variant === "stage" ? (J(), Y("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: ec(o, ["stop"])
		}, "↻")) : Z("", !0) : (J(), Y("div", Pu, [X("span", null, j(a.value), 1), i.value === "empty" || i.value === "error" ? (J(), Y("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: ec(o, ["stop"])
		}, j(i.value === "error" ? "重试" : "生成插图"), 1)) : Z("", !0)]))], 10, Mu));
	}
}), Iu = {
	key: 1,
	class: "stgal-adv-scene"
}, Lu = { class: "stgal-adv-cast" }, Ru = ["data-stgal-actor"], zu = ["src", "alt"], Bu = { key: 1 }, Vu = {
	key: 0,
	class: "stgal-adv-name"
}, Hu = { class: "stgal-adv-text" }, Uu = {
	key: 1,
	class: "stgal-adv-hint"
}, Wu = /* @__PURE__ */ Si({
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
				style: Lt({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Z("", !0),
			l() ? (J(), Y("div", Iu, j(l()), 1)) : Z("", !0),
			X("div", Lu, [(J(), Y(G, null, Zi(["left", "right"], (t) => (J(), Y(G, { key: t }, [r.value[t] ? (J(), Y("div", {
				key: 0,
				class: Ht(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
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
			}, null, 8, zu)) : (J(), Y("span", Bu, j(r.value[t]), 1))], 10, Ru)) : Z("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (J(), yo(Fu, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : Z("", !0),
			n.value?.event.kind === "image" ? Z("", !0) : (J(), Y("div", {
				key: 3,
				class: Ht(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }])
			}, [
				a.value ? (J(), Y("div", Vu, j(a.value), 1)) : Z("", !0),
				X("div", Hu, j(o.value), 1),
				e.store.atEnd.value ? Z("", !0) : (J(), Y("div", Uu, "▼"))
			], 2))
		]));
	}
}), Gu = { class: "stgal-nvl-side stgal-nvl-side-left" }, Ku = ["data-stgal-actor"], qu = ["src", "alt"], Ju = { key: 1 }, Yu = {
	key: 0,
	class: "stgal-nvl-name"
}, Xu = {
	key: 2,
	class: "stgal-nvl-text"
}, Zu = { class: "stgal-nvl-side stgal-nvl-side-right" }, Qu = ["data-stgal-actor"], $u = ["src", "alt"], ed = { key: 1 }, td = /* @__PURE__ */ Si({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.slots.value), r = $(() => t.store.visibleHistory.value), i = $(() => t.store.current.value), a = $(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = /* @__PURE__ */ z(null);
		di(() => t.store.cursor.value, async () => {
			await Gr(), o.value?.scrollTo({ top: o.value.scrollHeight });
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
				style: Lt({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Z("", !0),
			X("div", Gu, [n.value.left ? (J(), Y("div", {
				key: 0,
				class: Ht(["stgal-nvl-sprite", {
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
			}, null, 8, qu)) : (J(), Y("span", Ju, j(n.value.left), 1))], 10, Ku)) : Z("", !0)]),
			X("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(J(!0), Y(G, null, Zi(r.value, (t) => (J(), Y("div", {
				key: t.index,
				class: Ht(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (J(), Y("span", Yu, j(s(t)), 1)) : Z("", !0), t.event.kind === "image" ? (J(), yo(Fu, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : (J(), Y("span", Xu, j(c(t)), 1))], 2))), 128))], 512),
			X("div", Zu, [n.value.right ? (J(), Y("div", {
				key: 0,
				class: Ht(["stgal-nvl-sprite", {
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
			}, null, 8, $u)) : (J(), Y("span", ed, j(n.value.right), 1))], 10, Qu)) : Z("", !0)])
		]));
	}
}), nd = { class: "stgal-log" }, rd = ["onClick"], id = {
	key: 0,
	class: "stgal-log-name"
}, ad = {
	key: 2,
	class: "stgal-log-text"
}, od = /* @__PURE__ */ Si({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.steps.value.filter(tu));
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
		return (t, o) => (J(), Y("div", nd, [(J(!0), Y(G, null, Zi(n.value, (t) => (J(), Y("div", {
			key: t.index,
			class: Ht(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (J(), Y("span", id, j(r(t)), 1)) : Z("", !0), t.event.kind === "image" ? (J(), yo(Fu, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : (J(), Y("span", ad, j(i(t)), 1))], 10, rd))), 128))]));
	}
}), sd = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, cd = { class: "stgal-stage" }, ld = { class: "stgal-stage-bar" }, ud = { class: "stgal-layout-switch" }, dd = ["data-stgal-layout", "onClick"], fd = { class: "stgal-stage-controls" }, pd = ["disabled"], md = ["disabled"], hd = ["disabled"], gd = { class: "stgal-stage-body" }, _d = {
	key: 0,
	class: "stgal-empty"
}, vd = /* @__PURE__ */ Si({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = ku(n.host, n.settings), a = [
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
				case "nvl": return td;
				case "log": return od;
				default: return Wu;
			}
		});
		function s(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let c = null;
		return Li(() => {
			i.refresh(), c = ju(n.host, () => void i.refresh()), document.addEventListener("keydown", s);
		}), Bi(() => {
			c?.(), document.removeEventListener("keydown", s);
		}), (e, t) => (J(), Y("div", sd, [X("div", cd, [X("header", ld, [
			t[4] ||= X("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			X("nav", ud, [(J(), Y(G, null, Zi(a, (e) => X("button", {
				key: e.kind,
				type: "button",
				class: Ht(["stgal-layout-btn", { "stgal-layout-btn-active": B(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => B(i).setLayout(e.kind)
			}, j(e.label), 11, dd)), 64))]),
			X("div", fd, [
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: B(i).atStart.value,
					onClick: t[0] ||= (e) => B(i).prev()
				}, "⟨", 8, pd),
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: B(i).atEnd.value,
					onClick: t[1] ||= (e) => B(i).next()
				}, "⟩", 8, md),
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: B(i).atEnd.value,
					onClick: t[2] ||= (e) => B(i).jumpToEnd()
				}, "⇥", 8, hd),
				X("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), X("main", gd, [(J(), yo(Ji(o.value), { store: B(i) }, null, 8, ["store"])), B(i).steps.value.length ? Z("", !0) : (J(), Y("div", _d, "当前聊天没有可演出的内容。"))])])]));
	}
}), yd = "stgal-root", bd = null;
function xd(e, t) {
	if (document.getElementById(yd)) return;
	let n = document.createElement("div");
	n.id = yd, document.body.appendChild(n), bd = ic(vd, {
		host: e,
		settings: t,
		onClose: () => Sd()
	}), bd.mount(n);
}
function Sd() {
	bd &&= (bd.unmount(), null), document.getElementById(yd)?.remove();
}
// src/cg/auto.ts
var Cd = !1;
async function wd(e, t) {
	if (Cd) return 0;
	Cd = !0;
	let n = 0;
	try {
		let r = (await Bl(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = eu(r.map((e) => Yl(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!Ou(e, o)) try {
				await Du(e, t, o, lu(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		Cd = !1;
	}
	return n;
}
function Td(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.cg.auto && wd(e, t);
	});
}
// src/main.ts
async function Ed() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = e();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = ve(t);
	l(n.theme), Ic(n);
	let r = {
		openReader: () => xd(t, n),
		closeReader: () => Sd()
	};
	Me(t, n, r), Fl(t, n, r), Tc(t, n), Td(t, n), Ae(), await ke({
		host: t,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function Dd() {
	Ed();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Dd) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Dd, { once: !0 }) : Dd();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
