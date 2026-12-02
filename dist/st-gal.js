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
// src/host/settings.ts
var te = "stgal";
function ne() {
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
		}
	};
}
function re(e) {
	let t = e.ctx().extensionSettings, n = ie(t.stgal ?? {});
	return t[te] = n, n;
}
function ie(e) {
	let t = ne();
	return !e || typeof e != "object" ? t : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: ce(e.prompt),
		theme: i(e.theme),
		draw: se(e.draw)
	};
}
var ae = [
	"auto",
	"xiaobaix",
	"nai"
];
function oe(e, t) {
	let n = Math.round(Number(e) / 64) * 64;
	return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : t;
}
function se(e) {
	let t = e && typeof e == "object" ? e : {}, n = t.nai && typeof t.nai == "object" ? t.nai : {}, r = m(), i = (e, t) => typeof e == "string" && e.trim() ? e.trim() : t, a = (e, t, n, r) => {
		let i = Number(e);
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	};
	return {
		channel: ae.includes(t.channel) ? t.channel : "auto",
		width: oe(t.width, 832),
		height: oe(t.height, 1216),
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
// src/modules/registry.ts
var ue = /* @__PURE__ */ new Map();
function b(e, t) {
	ue.has(e) || ue.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function de(e) {
	for (let t of ue.values()) {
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
function fe() {
	b("hello", () => import("./modules/hello.js"));
}
// src/ui/wand-entry.ts
var pe = "stgal-wand-entry";
function me(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(pe)) return;
	let i = document.createElement("div");
	i.id = pe, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), he(t);
}
function he(e) {
	let t = document.getElementById(pe);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/mood-groups.ts
var ge = [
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
], _e = new Map(ge.map((e) => [e.label, e])), ve = ge.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function ye(e) {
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
function be(e, t) {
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
function xe(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : ve;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function Se(e) {
	if (!e) return [];
	let t = _e.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/assets/card-pack.ts
var Ce = "igs-character-card", x = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function we(e) {
	let t = x(e), n = {};
	for (let [e, r] of Object.entries(x(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(x(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(x(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(x(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(x(n))) {
			let n = {};
			for (let [e, t] of Object.entries(x(x(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(x(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function Te(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var Ee = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function De(e, t) {
	let n = [];
	for (let r of Object.values(x(e))) {
		let e = x(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = x(e.files), o = null;
		for (let n of Ee) {
			let r = x(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = Te(e[n]);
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
function Oe(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${Ce} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: we(n.library),
		images: De(n.images, i),
		moodGroups: ye(n.moodGroups),
		timeGroups: ye(n.timeGroups),
		weatherGroups: ye(n.weatherGroups),
		spriteLayouts: x(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function ke(e) {
	return Oe(d(e));
}
function Ae(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/store.ts
var je = "stgal-assets", Me = 2, Ne = null;
function Pe() {
	return Ne || (Ne = new Promise((e, t) => {
		let n = indexedDB.open(je, Me);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images"), e.objectStoreNames.contains("generated") || e.createObjectStore("generated", { keyPath: "id" }).createIndex("chatId", "chatId");
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
			Ne = null, t(n.error);
		};
	}), Ne);
}
function Fe(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function Ie(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var Le = (e, t) => `${e}\u0000${t}`;
async function Re(e) {
	let t = await Pe(), n = await ze(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
	for (let t of n?.imageIds ?? []) i.delete(Le(e.characterName, t));
	let a = 0;
	for (let t of e.images) a += t.bytes.byteLength, i.put(new Blob([t.bytes], { type: t.mime }), Le(e.characterName, t.id));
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
	return r.objectStore("packs").put(o), await Fe(r), o;
}
async function ze(e) {
	return await Ie((await Pe()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function Be() {
	return await Ie((await Pe()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function Ve(e) {
	let t = await ze(e);
	if (!t) return;
	let n = (await Pe()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(Le(e, n));
	n.objectStore("packs").delete(e), await Fe(n);
}
async function He(e, t) {
	return await Ie((await Pe()).transaction("images", "readonly").objectStore("images").get(Le(e, t))) ?? null;
}
async function Ue(e) {
	let t = (await Pe()).transaction("generated", "readwrite");
	t.objectStore("generated").put(e), await Fe(t);
}
async function We(e) {
	let t = (await Pe()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await Fe(t);
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Ge(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var S = {}, Ke = [], qe = () => {}, Je = () => !1, Ye = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Xe = (e) => e.startsWith("onUpdate:"), C = Object.assign, Ze = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, Qe = Object.prototype.hasOwnProperty, w = (e, t) => Qe.call(e, t), T = Array.isArray, $e = (e) => at(e) === "[object Map]", et = (e) => at(e) === "[object Set]", tt = (e) => at(e) === "[object Date]", E = (e) => typeof e == "function", D = (e) => typeof e == "string", nt = (e) => typeof e == "symbol", O = (e) => typeof e == "object" && !!e, rt = (e) => (O(e) || E(e)) && E(e.then) && E(e.catch), it = Object.prototype.toString, at = (e) => it.call(e), ot = (e) => at(e).slice(8, -1), st = (e) => at(e) === "[object Object]", ct = (e) => D(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, lt = /* @__PURE__ */ Ge(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ut = 1e4, dt = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > ut && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ft = /-\w/g, k = /* @__PURE__ */ dt((e) => e.replace(ft, (e) => e.slice(1).toUpperCase())), pt = /\B([A-Z])/g, mt = /* @__PURE__ */ dt((e) => e.replace(pt, "-$1").toLowerCase()), ht = /* @__PURE__ */ dt((e) => e.charAt(0).toUpperCase() + e.slice(1)), gt = /* @__PURE__ */ dt((e) => e ? `on${ht(e)}` : ""), _t = (e, t) => !Object.is(e, t), vt = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, yt = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, bt = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, xt, St = () => xt ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function Ct(e) {
	if (T(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = D(r) ? Dt(r) : Ct(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (D(e) || O(e)) return e;
}
var wt = /;(?![^(]*\))/g, Tt = /:([^]+)/, Et = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Dt(e) {
	let t = {};
	return e.replace(Et, (e) => e.startsWith("/*") ? "" : e).split(wt).forEach((e) => {
		if (e) {
			let n = e.split(Tt);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Ot(e) {
	let t = "";
	if (D(e)) t = e;
	else if (T(e)) for (let n = 0; n < e.length; n++) {
		let r = Ot(e[n]);
		r && (t += r + " ");
	}
	else if (O(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var kt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", At = /* @__PURE__ */ Ge(kt);
kt + "";
function jt(e) {
	return !!e || e === "";
}
function Mt(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = It(e[i], t[i], n);
	return r;
}
function Nt(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && It(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Pt(e, t, n) {
	let r = $e(e), i = $e(t);
	if (r || i || (r = et(e), i = et(t), r || i)) return r && i ? Nt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = w(e, r), a = w(t, r);
		if (i && !a || !i && a || !It(e[r], t[r], n)) return !1;
	}
	return Lt(e) === Lt(t);
}
function Ft(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function It(e, t, n) {
	if (e === t) return !0;
	let r = tt(e), i = tt(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = nt(e), i = nt(t), r || i ? e === t : (r = T(e), i = T(t), r || i ? r && i ? Ft(e, t, n, Mt) : !1 : (r = O(e), i = O(t), r || i ? !r || !i ? !1 : Ft(e, t, n, Pt) : String(e) === String(t))));
}
function Lt(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? at(e) : String(e);
}
var Rt = (e) => !!(e && e.__v_isRef === !0), A = (e) => D(e) ? e : e == null ? "" : T(e) || O(e) && (e.toString === it || !E(e.toString)) ? Rt(e) ? A(e.value) : JSON.stringify(e, zt, 2) : String(e), zt = (e, t) => Rt(t) ? zt(e, t.value) : $e(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Bt(t, r) + " =>"] = n, e), {}) } : et(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Bt(e)) } : nt(t) ? Bt(t) : O(t) && !T(t) && !st(t) ? String(t) : t, Bt = (e, t = "") => nt(e) ? `Symbol(${e.description ?? t})` : e, j, Vt = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && j && (j.active ? (this.parent = j, this.index = (j.scopes || (j.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = j;
			try {
				return j = this, e();
			} finally {
				j = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = j, j = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (j === this) j = this.prevScope;
			else {
				let e = j;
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
function Ht() {
	return j;
}
var M, Ut = /* @__PURE__ */ new WeakSet(), Wt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, j && (j.active ? j.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ut.has(this) && (Ut.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Jt(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, sn(this), Zt(this);
		let e = M, t = N;
		M = this, N = !0;
		try {
			return this.fn();
		} finally {
			Qt(this), M = e, N = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) tn(e);
			this.deps = this.depsTail = void 0, sn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ut.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		$t(this) && this.run();
	}
	get dirty() {
		return $t(this);
	}
}, Gt = 0, Kt, qt;
function Jt(e, t = !1) {
	e.flags |= 8, t ? (e.next = qt, qt = e) : (e.next = Kt, Kt = e);
}
function Yt() {
	Gt++;
}
function Xt() {
	if (--Gt > 0) return;
	if (qt) {
		let e = qt;
		for (qt = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Kt;) {
		let t = Kt;
		for (Kt = void 0; t;) {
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
function Zt(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Qt(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), tn(r), nn(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function $t(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (en(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function en(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === cn) || (e.globalVersion = cn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !$t(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = M, r = N;
	M = e, N = !0;
	try {
		Zt(e);
		let n = e.fn(e._value);
		(t.version === 0 || _t(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		M = n, N = r, Qt(e), e.flags &= -3;
	}
}
function tn(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) tn(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function nn(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var N = !0, rn = [];
function an() {
	rn.push(N), N = !1;
}
function on() {
	let e = rn.pop();
	N = e === void 0 || e;
}
function sn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = M;
		M = void 0;
		try {
			t();
		} finally {
			M = e;
		}
	}
}
var cn = 0, ln = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, un = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!M || !N || M === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== M) t = this.activeLink = new ln(M, this), M.deps ? (t.prevDep = M.depsTail, M.depsTail.nextDep = t, M.depsTail = t) : M.deps = M.depsTail = t, dn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = M.depsTail, t.nextDep = void 0, M.depsTail.nextDep = t, M.depsTail = t, M.deps === t && (M.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, cn++, this.notify(e);
	}
	notify(e) {
		Yt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Xt();
		}
	}
};
function dn(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) dn(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var fn = /* @__PURE__ */ new WeakMap(), pn = /* @__PURE__ */ Symbol(""), mn = /* @__PURE__ */ Symbol(""), hn = /* @__PURE__ */ Symbol("");
function P(e, t, n) {
	if (N && M) {
		let t = fn.get(e);
		t || fn.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new un()), r.map = t, r.key = n), r.track();
	}
}
function gn(e, t, n, r, i, a) {
	let o = fn.get(e);
	if (!o) {
		cn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Yt(), t === "clear") o.forEach(s);
	else {
		let i = T(e), a = i && ct(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === hn || !nt(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(hn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(pn)), $e(e) && s(o.get(mn)));
				break;
			case "delete":
				i || (s(o.get(pn)), $e(e) && s(o.get(mn)));
				break;
			case "set": $e(e) && s(o.get(pn));
		}
	}
	Xt();
}
function _n(e) {
	let t = /* @__PURE__ */ I(e);
	return t === e || (P(t, "iterate", hn), /* @__PURE__ */ F(e)) ? t : /* @__PURE__ */ nr(e) ? /* @__PURE__ */ tr(e) ? t.map((e) => ar(L(e))) : t.map(ar) : t.map(L);
}
function vn(e) {
	return P(e = /* @__PURE__ */ I(e), "iterate", hn), e;
}
function yn(e, t) {
	return /* @__PURE__ */ nr(e) ? ar(/* @__PURE__ */ tr(e) ? L(t) : t) : L(t);
}
var bn = {
	__proto__: null,
	[Symbol.iterator]() {
		return xn(this, Symbol.iterator, (e) => yn(this, e));
	},
	concat(...e) {
		return _n(this).concat(...e.map((e) => T(e) ? _n(e) : e));
	},
	entries() {
		return xn(this, "entries", (e) => (e[1] = yn(this, e[1]), e));
	},
	every(e, t) {
		return wn(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return wn(this, "filter", e, t, (e) => e.map((e) => yn(this, e)), arguments);
	},
	find(e, t) {
		return wn(this, "find", e, t, (e) => yn(this, e), arguments);
	},
	findIndex(e, t) {
		return wn(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return wn(this, "findLast", e, t, (e) => yn(this, e), arguments);
	},
	findLastIndex(e, t) {
		return wn(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return wn(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return En(this, "includes", e);
	},
	indexOf(...e) {
		return En(this, "indexOf", e);
	},
	join(e) {
		return _n(this).join(e);
	},
	lastIndexOf(...e) {
		return En(this, "lastIndexOf", e);
	},
	map(e, t) {
		return wn(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Dn(this, "pop");
	},
	push(...e) {
		return Dn(this, "push", e);
	},
	reduce(e, ...t) {
		return Tn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Tn(this, "reduceRight", e, t);
	},
	shift() {
		return Dn(this, "shift");
	},
	some(e, t) {
		return wn(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Dn(this, "splice", e);
	},
	toReversed() {
		return _n(this).toReversed();
	},
	toSorted(e) {
		return _n(this).toSorted(e);
	},
	toSpliced(...e) {
		return _n(this).toSpliced(...e);
	},
	unshift(...e) {
		return Dn(this, "unshift", e);
	},
	values() {
		return xn(this, "values", (e) => yn(this, e));
	}
};
function xn(e, t, n) {
	let r = vn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ F(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Sn(a.next(), n), i !== Cn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => Sn(a._next(), n);
	}
	return a;
}
function Sn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var Cn = Array.prototype;
function wn(e, t, n, r, i, a) {
	let o = vn(e), s = o !== e && !/* @__PURE__ */ F(e), c = o[t];
	if (c !== Cn[t]) {
		let t = c.apply(e, a);
		return s ? L(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, yn(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Tn(e, t, n, r) {
	let i = vn(e), a = i !== e && !/* @__PURE__ */ F(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = yn(e, t)), n.call(this, t, yn(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? yn(e, c) : c;
}
function En(e, t, n) {
	let r = /* @__PURE__ */ I(e);
	P(r, "iterate", hn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ rr(n[0]) ? (n[0] = /* @__PURE__ */ I(n[0]), r[t](...n)) : i;
}
function Dn(e, t, n = []) {
	an(), Yt();
	let r = (/* @__PURE__ */ I(e))[t].apply(e, n);
	return Xt(), on(), r;
}
var On = /* @__PURE__ */ Ge("__proto__,__v_isRef,__isVue"), kn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(nt));
function An(e) {
	nt(e) || (e = String(e));
	let t = /* @__PURE__ */ I(this);
	return P(t, "has", e), t.hasOwnProperty(e);
}
var jn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Yn : Jn : i ? qn : Kn).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = T(e);
		if (!r) {
			let e;
			if (a && (e = bn[t])) return e;
			if (t === "hasOwnProperty") return An;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ R(e) ? e : n);
		if ((nt(t) ? kn.has(t) : On(t)) || (r || P(e, "get", t), i)) return o;
		if (/* @__PURE__ */ R(o)) {
			let e = a && ct(t) ? o : o.value;
			return r && O(e) ? /* @__PURE__ */ $n(e) : e;
		}
		return O(o) ? r ? /* @__PURE__ */ $n(o) : /* @__PURE__ */ Zn(o) : o;
	}
}, Mn = class extends jn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = T(e) && ct(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ nr(i);
			if (!/* @__PURE__ */ F(n) && !/* @__PURE__ */ nr(n) && (i = /* @__PURE__ */ I(i), n = /* @__PURE__ */ I(n)), !a && /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : w(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ R(e) ? e : r);
		return e === /* @__PURE__ */ I(r) && s && (o ? _t(n, i) && gn(e, "set", t, n, i) : gn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = w(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && gn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return nt(t) && kn.has(t) || P(e, "has", t), n;
	}
	ownKeys(e) {
		return P(e, "iterate", T(e) ? "length" : pn), Reflect.ownKeys(e);
	}
}, Nn = class extends jn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Pn = /* @__PURE__ */ new Mn(), Fn = /* @__PURE__ */ new Nn(), In = /* @__PURE__ */ new Mn(!0), Ln = (e) => e, Rn = (e) => Reflect.getPrototypeOf(e);
function zn(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ I(i), o = $e(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Ln : t ? ar : L;
		return !t && P(a, "iterate", c ? mn : pn), C(Object.create(l), { next() {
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
function Bn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Vn(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ I(r), a = /* @__PURE__ */ I(n);
			e || (_t(n, a) && P(i, "get", n), P(i, "get", a));
			let { has: o } = Rn(i), s = t ? Ln : e ? ar : L;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && P(/* @__PURE__ */ I(t), "iterate", pn), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ I(n), i = /* @__PURE__ */ I(t);
			return e || (_t(t, i) && P(r, "has", t), P(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ I(a), s = t ? Ln : e ? ar : L;
			return !e && P(o, "iterate", pn), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return C(n, e ? {
		add: Bn("add"),
		set: Bn("set"),
		delete: Bn("delete"),
		clear: Bn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ I(this), r = Rn(n), i = /* @__PURE__ */ I(e), a = !t && !/* @__PURE__ */ F(e) && !/* @__PURE__ */ nr(e) ? i : e;
			return r.has.call(n, a) || _t(e, a) && r.has.call(n, e) || _t(i, a) && r.has.call(n, i) || (n.add(a), gn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ F(n) || /* @__PURE__ */ nr(n) || (n = /* @__PURE__ */ I(n));
			let r = /* @__PURE__ */ I(this), { has: i, get: a } = Rn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ I(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? _t(n, s) && gn(r, "set", e, n, s) : gn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ I(this), { has: n, get: r } = Rn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ I(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && gn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ I(this), t = e.size !== 0, n = e.clear();
			return t && gn(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = zn(r, e, t);
	}), n;
}
function Hn(e, t) {
	let n = Vn(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(w(n, i) && i in r ? n : r, i, a);
}
var Un = { get: /* @__PURE__ */ Hn(!1, !1) }, Wn = { get: /* @__PURE__ */ Hn(!1, !0) }, Gn = { get: /* @__PURE__ */ Hn(!0, !1) }, Kn = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), Jn = /* @__PURE__ */ new WeakMap(), Yn = /* @__PURE__ */ new WeakMap();
function Xn(e) {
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
function Zn(e) {
	return /* @__PURE__ */ nr(e) ? e : er(e, !1, Pn, Un, Kn);
}
// @__NO_SIDE_EFFECTS__
function Qn(e) {
	return er(e, !1, In, Wn, qn);
}
// @__NO_SIDE_EFFECTS__
function $n(e) {
	return er(e, !0, Fn, Gn, Jn);
}
function er(e, t, n, r, i) {
	if (!O(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Xn(ot(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function tr(e) {
	return /* @__PURE__ */ nr(e) ? /* @__PURE__ */ tr(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function nr(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function rr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ I(t) : e;
}
function ir(e) {
	return !w(e, "__v_skip") && Object.isExtensible(e) && yt(e, "__v_skip", !0), e;
}
var L = (e) => O(e) ? /* @__PURE__ */ Zn(e) : e, ar = (e) => O(e) ? /* @__PURE__ */ $n(e) : e;
// @__NO_SIDE_EFFECTS__
function R(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function or(e) {
	return cr(e, !1);
}
// @__NO_SIDE_EFFECTS__
function sr(e) {
	return cr(e, !0);
}
function cr(e, t) {
	return /* @__PURE__ */ R(e) ? e : new lr(e, t);
}
var lr = class {
	constructor(e, t) {
		this.dep = new un(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ I(e), this._value = t ? e : L(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ F(e) || /* @__PURE__ */ nr(e);
		e = n ? e : /* @__PURE__ */ I(e), _t(e, t) && (this._rawValue = e, this._value = n ? e : L(e), this.dep.trigger());
	}
};
function z(e) {
	return /* @__PURE__ */ R(e) ? e.value : e;
}
var ur = {
	get: (e, t, n) => t === "__v_raw" ? e : z(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function dr(e) {
	return /* @__PURE__ */ tr(e) ? e : new Proxy(e, ur);
}
var fr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new un(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = cn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && M !== this) return Jt(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return en(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function pr(e, t, n = !1) {
	let r, i;
	return E(e) ? r = e : (r = e.get, i = e.set), new fr(r, i, n);
}
var mr = {}, hr = /* @__PURE__ */ new WeakMap(), gr = void 0;
function _r(e, t = !1, n = gr) {
	if (n) {
		let t = hr.get(n);
		t || hr.set(n, t = []), t.push(e);
	}
}
function vr(e, t, n = S) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ F(e) || i === !1 || i === 0 ? yr(e, 1) : yr(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ R(e) ? (d = () => e.value, m = /* @__PURE__ */ F(e)) : /* @__PURE__ */ tr(e) ? (d = () => l(e), m = !0) : T(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ tr(e) || /* @__PURE__ */ F(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ R(e)) return e.value;
		if (/* @__PURE__ */ tr(e)) return l(e);
		if (E(e)) return c ? c(e, 2) : e();
	})) : d = E(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			an();
			try {
				f();
			} finally {
				on();
			}
		}
		let t = gr;
		gr = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			gr = t;
		}
	} : qe, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => yr(e(), t);
	}
	let g = Ht(), _ = () => {
		u.stop(), g && g.active && Ze(g.effects, u);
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
	let v = h ? Array(e.length).fill(mr) : mr, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => _t(e, v[t])) : _t(n, v))) {
					let e = gr;
					an();
					try {
						f && f(), gr = u;
						let e = [
							n,
							v === mr ? void 0 : h && v[0] === mr ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						gr = e, on();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new Wt(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => _r(e, !1, u), f = u.onStop = () => {
		let e = hr.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			hr.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function yr(e, t = 1e400, n) {
	if (t <= 0 || !O(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ R(e)) yr(e.value, t, n);
	else if (T(e)) for (let r = 0; r < e.length; r++) yr(e[r], t, n);
	else if (et(e) || $e(e)) e.forEach((e) => {
		yr(e, t, n);
	});
	else if (st(e)) {
		for (let r in e) yr(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && yr(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function br(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		xr(e, t, n);
	}
}
function B(e, t, n, r) {
	if (E(e)) {
		let i = br(e, t, n, r);
		return i && rt(i) && i.catch((e) => {
			xr(e, t, n, void 0, !0);
		}), i;
	}
	if (T(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(B(e[a], t, n, r));
		return i;
	}
}
function xr(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || S;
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
			an(), br(o, null, 10, [
				e,
				a,
				s
			]), on();
			return;
		}
	}
	Sr(e, n, a, r, s);
}
function Sr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var V = [], H = -1, Cr = [], wr = null, Tr = 0, Er = /* @__PURE__ */ Promise.resolve(), Dr = null;
function Or(e) {
	let t = Dr || Er;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function kr(e) {
	let t = H + 1, n = V.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = V[r], a = Lr(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Ar(e) {
	if (!(e.flags & 1)) {
		let t = Lr(e), n = V[V.length - 1];
		!n || !(e.flags & 2) && t >= Lr(n) ? V.push(e) : V.splice(kr(t), 0, e), e.flags |= 1, jr();
	}
}
function jr() {
	Dr ||= Er.then(Rr);
}
function Mr(e) {
	if (!T(e)) wr && e.id === -1 ? wr.splice(Tr + 1, 0, e) : e.flags & 1 || (Cr.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Cr.push(e[t]);
	jr();
}
function Nr(e, t, n, r = H + 1) {
	for (; r < V.length; r++) {
		let n = V[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			V.splice(r, 1), r = e ? r - 1 : H, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Pr(e, t, n = 0) {
	if (Cr.length) {
		let e = Cr, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Cr.length; i++) {
				let a = Cr[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Cr[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Lr(e) - Lr(t));
		if (Cr.length = r, wr) {
			for (let e = 0; e < i.length; e++) wr.push(i[e]);
			return;
		}
		for (wr = i, Tr = 0; Tr < wr.length; Tr++) {
			let e = wr[Tr];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		wr = null, Tr = 0;
	}
}
var Fr = !1;
function Ir(e, t) {
	if (Fr) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Cr);
	e(), Fr = !0;
	try {
		Nr(void 0, t), Pr(void 0, n, t);
	} finally {
		Fr = !1;
	}
}
var Lr = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Rr(e) {
	try {
		for (H = 0; H < V.length; H++) {
			let e = V[H];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), br(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; H < V.length; H++) {
			let e = V[H];
			e && (e.flags &= -2);
		}
		H = -1, V.length = 0, Pr(e), Dr = null, (V.length || Cr.length) && Rr(e);
	}
}
var U = null, zr = null;
function Br(e) {
	let t = U;
	return U = e, zr = e && e.type.__scopeId || null, t;
}
function Vr(e, t = U, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Qa(-1);
		let i = Br(t), a = Ya.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Ya.length; e > a; e--) Xa();
			Br(i), r._d && Qa(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Hr(e, t, n, r) {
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
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = C({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (an(), B(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), on());
	}
}
function Ur(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function Wr(e, t, n = !1) {
	let r = xo();
	if (r || na) {
		let i = na ? na._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && E(t) ? t.call(r && r.proxy) : t;
	}
}
var Gr = /* @__PURE__ */ Symbol.for("v-scx"), Kr = () => Wr(Gr);
function qr(e, t, n) {
	return Jr(e, t, n);
}
function Jr(e, t, n = S) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = C({}, n), c = t && r || !t && a !== "post", l;
	if (Do) {
		if (a === "sync") {
			let e = Kr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = qe, e.resume = qe, e.pause = qe, e;
		}
	}
	let u = Q;
	s.call = (e, t, n) => B(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, G(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Ar(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = vr(e, t, s);
	return Do && (l ? l.push(f) : c && f()), f;
}
function Yr(e, t, n) {
	let r = this.proxy, i = D(e) ? e.includes(".") ? Xr(r, e) : () => r[e] : e.bind(r, r), a;
	E(t) ? a = t : (a = t.handler, n = t);
	let o = wo(this), s = Jr(i, a.bind(r), n);
	return o(), s;
}
function Xr(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Zr = /* @__PURE__ */ Symbol("_vte"), Qr = (e) => e.__isTeleport, $r = /* @__PURE__ */ Symbol("_leaveCb");
function ei(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== q) {
			t = n;
			break;
		}
	}
	return t;
}
function ti(e) {
	if (!di(e)) return Qr(e.type) && e.children ? ei(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && E(n.default)) return n.default();
	}
}
function ni(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		ni(Qr(n.type) && ti(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && ni(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === K && T(e.children)) {
		let n = la(e.children, !1);
		n && ni(n, t);
	}
}
function ri(e) {
	if (e.component) return ri(e.component.subTree);
	if (e.type === K) {
		let t = T(e.children) && la(e.children, !1);
		return t ? ri(t) : void 0;
	}
	if (e.type !== q) return e;
}
// @__NO_SIDE_EFFECTS__
function ii(e, t) {
	return E(e) ? /* @__PURE__ */ C({ name: e.name }, t, { setup: e }) : e;
}
function ai(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function oi(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var si = /* @__PURE__ */ new WeakMap();
function ci(e, t, n, r, i = !1) {
	if (T(e)) {
		e.forEach((e, a) => ci(e, t && (T(t) ? t[a] : t), n, r, i));
		return;
	}
	if (ui(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && ci(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Fo(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === S ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ I(d), p = d === S ? Je : (e) => !oi(u, e) && w(f, e), m = (e, t) => !(t && oi(u, t));
	if (l != null && l !== c) {
		if (li(t), D(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ R(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (E(c)) br(c, s, 12, [o, u]);
	else {
		let t = D(c), r = /* @__PURE__ */ R(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) T(n) && Ze(n, a);
					else if (T(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), si.delete(e);
				};
				t.id = -1, si.set(e, t), G(t, n);
			} else li(e), s();
		}
	}
}
function li(e) {
	let t = si.get(e);
	t && (t.flags |= 8, si.delete(e));
}
St().requestIdleCallback, St().cancelIdleCallback;
var ui = (e) => !!e.type.__asyncLoader, di = (e) => e.type.__isKeepAlive;
function fi(e, t) {
	mi(e, "a", t);
}
function pi(e, t) {
	mi(e, "da", t);
}
function mi(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (gi(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) di(e.parent.vnode) && hi(r, t, n, e), e = e.parent;
	}
}
function hi(e, t, n, r) {
	let i = gi(t, e, r, !0), a = gi("um", () => Ze(r[t], i), n);
	a.flags = 16;
}
function gi(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			an();
			let i = wo(n), a = B(t, n, e, r);
			return i(), on(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var _i = (e) => (t, n = Q) => {
	Do && e !== "sp" || gi(e, (...e) => t(...e), n);
}, vi = _i("bm"), yi = _i("m"), bi = _i("bu"), xi = _i("u"), Si = _i("bum"), Ci = _i("um"), wi = _i("sp"), Ti = _i("rtg"), Ei = _i("rtc");
function Di(e, t = Q) {
	gi("ec", e, t);
}
var Oi = "components", ki = /* @__PURE__ */ Symbol.for("v-ndc");
function Ai(e) {
	return D(e) ? ji(Oi, e, !1) || e : e || ki;
}
function ji(e, t, n = !0, r = !1) {
	let i = U || Q;
	if (i) {
		let n = i.type;
		if (e === Oi) {
			let e = Io(n, !1);
			if (e && (e === t || e === k(t) || e === ht(k(t)))) return n;
		}
		let a = Mi(i[e] || n[e], t) || Mi(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Mi(e, t) {
	return e && (e[t] || e[k(t)] || e[ht(k(t))]);
}
function Ni(e, t, n, r) {
	let i, a = n && n[r], o = T(e);
	if (o || D(e)) {
		let n = o && /* @__PURE__ */ tr(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ F(e), s = /* @__PURE__ */ nr(e), e = vn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? ar(L(e[n])) : L(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (O(e)) {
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
var Pi = (e) => e ? Eo(e) ? Fo(e) : Pi(e.parent) : null, Fi = /* @__PURE__ */ C(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Pi(e.parent),
	$root: (e) => Pi(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Wi(e),
	$forceUpdate: (e) => e.f ||= () => {
		Ar(e.update);
	},
	$nextTick: (e) => e.n ||= Or.bind(e.proxy),
	$watch: (e) => Yr.bind(e)
}), Ii = (e, t) => e !== S && !e.__isScriptSetup && w(e, t), Li = {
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
			else if (Ii(r, t)) return o[t] = 1, r[t];
			else if (i !== S && w(i, t)) return o[t] = 2, i[t];
			else if (w(a, t)) return o[t] = 3, a[t];
			else if (n !== S && w(n, t)) return o[t] = 4, n[t];
			else zi && (o[t] = 0);
		}
		let l = Fi[t], u, d;
		if (l) return t === "$attrs" && P(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== S && w(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, w(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Ii(i, t) ? (i[t] = n, !0) : r !== S && w(r, t) ? (r[t] = n, !0) : w(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== S && s[0] !== "$" && w(e, s) || Ii(t, s) || w(a, s) || w(r, s) || w(Fi, s) || w(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? w(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Ri(e) {
	return T(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var zi = !0;
function Bi(e) {
	let t = Wi(e), n = e.proxy, r = e.ctx;
	zi = !1, t.beforeCreate && Hi(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: ee, render: te, renderTracked: ne, renderTriggered: re, errorCaptured: ie, serverPrefetch: ae, expose: oe, inheritAttrs: se, components: ce, directives: le, filters: ue } = t;
	if (l && Vi(l, r, null), o) for (let e in o) {
		let t = o[e];
		E(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		O(t) && (e.data = /* @__PURE__ */ Zn(t));
	}
	if (zi = !0, a) for (let e in a) {
		let t = a[e], i = $({
			get: E(t) ? t.bind(n, n) : E(t.get) ? t.get.bind(n, n) : qe,
			set: !E(t) && E(t.set) ? t.set.bind(n) : qe
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) Ui(s[e], r, n, e);
	if (c) {
		let e = E(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Ur(t, e[t]);
		});
	}
	u && Hi(u, e, "c");
	function b(e, t) {
		T(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (b(vi, d), b(yi, f), b(bi, p), b(xi, m), b(fi, h), b(pi, g), b(Di, ie), b(Ei, ne), b(Ti, re), b(Si, v), b(Ci, ee), b(wi, ae), T(oe)) {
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
	te && e.render === qe && (e.render = te), se != null && (e.inheritAttrs = se), ce && (e.components = ce), le && (e.directives = le), ae && ai(e);
}
function Vi(e, t, n = qe) {
	T(e) && (e = Yi(e));
	for (let n in e) {
		let r = e[n], i;
		i = O(r) ? "default" in r ? Wr(r.from || n, r.default, !0) : Wr(r.from || n) : Wr(r), /* @__PURE__ */ R(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Hi(e, t, n) {
	B(T(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ui(e, t, n, r) {
	let i = r.includes(".") ? Xr(n, r) : () => n[r];
	if (D(e)) {
		let n = t[e];
		E(n) && qr(i, n);
	} else if (E(e)) qr(i, e.bind(n));
	else if (O(e)) {
		if (T(e)) e.forEach((e) => Ui(e, t, n, r));
		else {
			let r = E(e.handler) ? e.handler.bind(n) : t[e.handler];
			E(r) && qr(i, r, e);
		}
	}
}
function Wi(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Gi(c, e, o, !0)), Gi(c, t, o)), O(t) && a.set(t, c), c;
}
function Gi(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Gi(e, a, n, !0), i && i.forEach((t) => Gi(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Ki[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Ki = {
	data: qi,
	props: Zi,
	emits: Zi,
	methods: Xi,
	computed: Xi,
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
	components: Xi,
	directives: Xi,
	watch: Qi,
	provide: qi,
	inject: Ji
};
function qi(e, t) {
	return t ? e ? function() {
		return C(E(e) ? e.call(this, this) : e, E(t) ? t.call(this, this) : t);
	} : t : e;
}
function Ji(e, t) {
	return Xi(Yi(e), Yi(t));
}
function Yi(e) {
	if (T(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function W(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Xi(e, t) {
	return e ? C(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Zi(e, t) {
	return e ? T(e) && T(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : C(/* @__PURE__ */ Object.create(null), Ri(e), Ri(t ?? {})) : t;
}
function Qi(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = C(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = W(e[r], t[r]);
	return n;
}
function $i() {
	return {
		app: null,
		config: {
			isNativeTag: Je,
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
var ea = 0;
function ta(e, t) {
	return function(n, r = null) {
		E(n) || (n = C({}, n)), r != null && !O(r) && (r = null);
		let i = $i(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: ea++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ro,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && E(e.install) ? (a.add(e), e.install(c, ...t)) : E(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || ao(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Fo(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (B(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = na;
				na = c;
				try {
					return e();
				} finally {
					na = t;
				}
			}
		};
		return c;
	};
}
var na = null, ra = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${k(t)}Modifiers`] || e[`${mt(t)}Modifiers`];
function ia(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || S, i = n, a = t.startsWith("update:"), o = a && ra(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => D(e) ? e.trim() : e)), o.number && (i = i.map(bt)));
	let s, c = r[s = gt(t)] || r[s = gt(k(t))];
	!c && a && (c = r[s = gt(mt(t))]), c && B(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, B(l, e, 6, i);
	}
}
var aa = /* @__PURE__ */ new WeakMap();
function oa(e, t, n = !1) {
	let r = n ? aa : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!E(e)) {
		let r = (e) => {
			let n = oa(e, t, !0);
			n && (s = !0, C(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (O(e) && r.set(e, null), null) : (T(a) ? a.forEach((e) => o[e] = null) : C(o, a), O(e) && r.set(e, o), o);
}
function sa(e, t) {
	return !e || !Ye(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), w(e, t[0].toLowerCase() + t.slice(1)) || w(e, mt(t)) || w(e, t));
}
function ca(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Br(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = fo(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = fo(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : ua(s);
		}
	} catch (t) {
		Ya.length = 0, xr(t, e, 1), _ = ao(q);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(Xe) && (v = da(v, a)), y = co(y, v, !1, !0));
	}
	return n.dirs && (y = co(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && ni(Qr(y.type) && ti(y) || y, n.transition), _ = y, Br(g), _;
}
function la(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (to(r)) {
			if (r.type !== q || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ua = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Ye(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, da = (e, t) => {
	let n = {};
	for (let r in e) Xe(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function fa(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? pa(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ma(o, r, n) && !sa(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || pa(r, o, l) : !!o;
	return !1;
}
function pa(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!w(e, a) || ma(t, e, a) && !sa(n, a)) return !0;
	}
	return !1;
}
function ma(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && O(r) && O(i) ? !It(r, i) : r !== i;
}
function ha({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ga = {}, _a = () => Object.create(ga), va = (e) => Object.getPrototypeOf(e) === ga;
function ya(e, t, n, r = !1) {
	let i = {}, a = _a();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), xa(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Qn(i) : e.type.props ? i : a, e.attrs = a;
}
function ba(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ I(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (sa(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (w(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = k(o);
						i[t] = Sa(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		xa(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (w(t, a) || (r = mt(a)) !== a && w(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Sa(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && w(t, e) || (delete a[e], l = !0);
	}
	l && gn(e.attrs, "set", "");
}
function xa(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (lt(c)) continue;
		let l = t[c], u;
		i && w(i, u = k(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : sa(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ I(n), r = s || S;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Sa(i, t, s, r[s], e, !w(r, s));
		}
	}
	return o;
}
function Sa(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = w(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && E(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = wo(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === mt(n)) && (r = !0));
	}
	return r;
}
var Ca = /* @__PURE__ */ new WeakMap();
function wa(e, t, n = !1) {
	let r = n ? Ca : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!E(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = wa(e, t, !0);
			C(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return O(e) && r.set(e, Ke), Ke;
	if (T(a)) for (let e = 0; e < a.length; e++) {
		let t = k(a[e]);
		Ta(t) && (o[t] = S);
	}
	else if (a) for (let e in a) {
		let t = k(e);
		if (Ta(t)) {
			let n = a[e], r = o[t] = T(n) || E(n) ? { type: n } : C({}, n), i = r.type, c = !1, l = !0;
			if (T(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = E(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = E(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || w(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return O(e) && r.set(e, l), l;
}
function Ta(e) {
	return e[0] !== "$" && !lt(e);
}
var Ea = (e) => e === "_" || e === "_ctx" || e === "$stable", Da = (e) => T(e) ? e.map(fo) : [fo(e)], Oa = (e, t, n) => {
	if (t._n) return t;
	let r = Vr((...e) => Da(t(...e)), n);
	return r._c = !1, r;
}, ka = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ea(n)) continue;
		let i = e[n];
		if (E(i)) t[n] = Oa(n, i, r);
		else if (i != null) {
			let e = Da(i);
			t[n] = () => e;
		}
	}
}, Aa = (e, t) => {
	let n = Da(t);
	e.slots.default = () => n;
}, ja = (e, t, n) => {
	for (let r in t) (n || !Ea(r)) && (e[r] = t[r]);
}, Ma = (e, t, n) => {
	let r = e.slots = _a();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (ja(r, t, n), n && yt(r, "_", e, !0)) : ka(t, r);
	} else t && Aa(e, t);
}, Na = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = S;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : ja(i, t, n) : (a = !t.$stable, ka(t, i)), o = t;
	} else t && (Aa(e, t), o = { default: 1 });
	if (a) for (let e in i) !Ea(e) && o[e] == null && delete i[e];
}, G = Ka;
function Pa(e) {
	return Fa(e);
}
function Fa(e, t) {
	let n = St();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = qe, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !no(e, t) && (r = Se(e), _e(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === Ke && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case qa:
				g(e, t, n, r);
				break;
			case q:
				_(e, t, n, r);
				break;
			case Ja:
				e ?? v(t, n, r, o);
				break;
			case K:
				ce(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? te(e, t, n, r, i, a, o, s, c) : d & 6 ? le(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, x);
		}
		u != null && i ? ci(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && ci(e.ref, null, a, e, !0);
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
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ie(e.children, f, null, i, s, Ia(e, c), l, d), _ && Hr(e, null, i, "created"), re(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !lt(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && go(p, i, e);
		}
		_ && Hr(e, null, i, "beforeMount");
		let v = Ra(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[Ga] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && G(() => {
			try {
				p && go(p, i, e), v && g.enter(f), _ && Hr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, re = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Wa(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? po(e[l]) : fo(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ae = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || S, m = t.props || S, h;
		if (n && La(n, !1), (h = m.onVnodeBeforeUpdate) && go(h, n, t, e), f && Hr(t, e, n, "beforeUpdate"), n && La(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? oe(e.dynamicChildren, d, c, n, r, Ia(t, i), o) : s || pe(e, t, c, null, n, r, Ia(t, i), o, !1), l > 0) {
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
			h && go(h, n, t, e), f && Hr(t, e, n, "updated");
		}, r);
	}, oe = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ua(c), f = u && (c.type === K || !no(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, se = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== S) for (let o in t) !lt(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (lt(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ce = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ie(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (oe(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && za(e, t, !0)) : pe(e, t, n, f, a, o, c, l, u);
	}, le = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ue(t, n, r, i, a, o, c) : b(e, t, c);
	}, ue = (e, t, n, r, i, a, o) => {
		let s = e.component = bo(e, r, i);
		if (di(e) && (s.ctx.renderer = x), Oo(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, de, o, a), !e.el) {
				let r = s.subTree = ao(q);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else de(s, e, t, n, i, a, o);
	}, b = (e, t, n) => {
		let r = t.component = e.component;
		if (fa(e, t, n)) {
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
					let n = Va(e);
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
				La(e, !1), t ? (t.el = c.el, fe(e, t, o)) : t = c, n && vt(n), (f = t.props && t.props.onVnodeBeforeUpdate) && go(f, s, t, c), La(e, !0);
				let p = ca(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || Ua(m)), Se(m), e, i, a), t.el = p.el, u === null && ha(e, p.el), r && G(r, i), (f = t.props && t.props.onVnodeUpdated) && G(() => go(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = ui(t);
				if (La(e, !1), l && vt(l), !m && (o = c && c.onVnodeBeforeMount) && go(o, d, t), La(e, !0), s && Te) {
					let t = () => {
						e.subTree = ca(e), Te(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ca(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && G(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					G(() => go(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && ui(d.vnode) && d.vnode.shapeFlag & 256) && e.a && G(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Wt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Ar(u), La(e, !0), l();
	}, fe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ba(e, t.props, r, n), Na(e, t.children, n), an(), Nr(e), on();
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
		e ||= Ke, t ||= Ke;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? po(t[f]) : fo(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? xe(e, i, a, !0, !1, d) : ie(t, n, r, i, a, o, s, c, d);
	}, he = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? po(t[l]) : fo(t[l]);
			if (no(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? po(t[f]) : fo(t[f]);
			if (no(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? po(t[l]) : fo(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) _e(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? po(t[l]) : fo(t[l]);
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
				else for (_ = m; _ <= f; _++) if (ne[_ - m] === 0 && no(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? _e(r, i, a, !0) : (ne[u - m] = l + 1, u >= te ? te = u : ee = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let re = ee ? Ba(ne) : Ke;
			for (_ = re.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Ua(f) : r;
				ne[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : ee && (_ < 0 || l !== re[_] ? ge(d, n, p, 2) : _--);
			}
		}
	}, ge = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ge(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, x);
		else if (c === K) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) ge(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Ja) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[$r] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), G(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[$r];
					s._isLeaving && s[$r](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, _e = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (an(), ci(s, null, n, e, !0), on()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !ui(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && go(_, t, e), u & 6) be(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Hr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, x, r) : l && !l.hasOnce && (a !== K || d > 0 && d & 64) ? xe(l, t, n, !1, !0) : (a === K && d & 384 || !i && u & 16) && xe(c, t, n), r && ve(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && G(() => {
			_ && go(_, t, e), h && Hr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ve = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === K;
		if (o && !a) {
			ye(n, r);
			return;
		}
		if (t === Ja) {
			ee(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? ri(e) : e, c = () => {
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
		Ha(c), Ha(l), r && vt(r), i.stop(), a ? (a.flags |= 8, _e(o, e, t, n)) : o && (o.transition = e.vnode.transition, _e(o, e, t, n)), s && G(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, G(u, t);
	}, xe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) _e(e[o], t, n, r, i);
	}, Se = (e) => {
		if (e.shapeFlag & 6) return Se(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[Zr];
		return n ? f(n) : t;
	}, Ce = (e, t, n) => {
		Ir(() => {
			e == null ? t._vnode && _e(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : yo());
	}, x = {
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
	}, we, Te;
	return t && ([we, Te] = t(x)), {
		render: Ce,
		hydrate: we,
		createApp: ta(Ce, we)
	};
}
function Ia({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function La({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ra(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function za(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (T(r) && T(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = po(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && za(t, a)), a.type === qa && (a.patchFlag === -1 && (a = i[e] = po(a)), a.el = t.el), a.type === q && !a.el && (a.el = t.el);
	}
}
function Ba(e) {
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
function Va(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Va(t);
}
function Ha(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ua(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Ua(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Ua(n.activeBranch) : null;
}
var Wa = (e) => e.__isSuspense, Ga = /* @__PURE__ */ Symbol("_deferredEnter");
function Ka(e, t) {
	t && t.pendingBranch ? T(e) ? t.effects.push(...e) : t.effects.push(e) : Mr(e);
}
var K = /* @__PURE__ */ Symbol.for("v-fgt"), qa = /* @__PURE__ */ Symbol.for("v-txt"), q = /* @__PURE__ */ Symbol.for("v-cmt"), Ja = /* @__PURE__ */ Symbol.for("v-stc"), Ya = [], J = null;
function Y(e = !1) {
	Ya.push(J = e ? null : []);
}
function Xa() {
	Ya.pop(), J = Ya[Ya.length - 1] || null;
}
var Za = 1;
function Qa(e, t = !1) {
	Za += e, e < 0 && J && t && (J.hasOnce = !0);
}
function $a(e) {
	return e.dynamicChildren = Za > 0 ? J || Ke : null, Xa(), Za > 0 && J && J.push(e), e;
}
function X(e, t, n, r, i, a) {
	return $a(Z(e, t, n, r, i, a, !0));
}
function eo(e, t, n, r, i) {
	return $a(ao(e, t, n, r, i, !0));
}
function to(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function no(e, t) {
	return e.type === t.type && e.key === t.key;
}
var ro = ({ key: e }) => e ?? null, io = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : D(e) || /* @__PURE__ */ R(e) || E(e) ? {
	i: U,
	r: e,
	k: t,
	f: !!n
} : e);
function Z(e, t = null, n = null, r = 0, i = null, a = e === K ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && ro(t),
		ref: t && io(t),
		scopeId: zr,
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
	return s ? (mo(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= D(n) ? 8 : 16), Za > 0 && !o && J && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && J.push(c), c;
}
var ao = oo;
function oo(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== ki || (e = q), to(e)) {
		let r = co(e, t, !0);
		return n && mo(r, n), Za > 0 && !a && J && (r.shapeFlag & 6 ? J[J.indexOf(e)] = r : J.push(r)), r.patchFlag = -2, r;
	}
	if (Lo(e) && (e = e.__vccOpts), t) {
		t = so(t);
		let { class: e, style: n } = t;
		e && !D(e) && (t.class = Ot(e)), O(n) && (/* @__PURE__ */ rr(n) && !T(n) && (n = C({}, n)), t.style = Ct(n));
	}
	let o = D(e) ? 1 : Wa(e) ? 128 : Qr(e) ? 64 : O(e) ? 4 : E(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function so(e) {
	return e ? /* @__PURE__ */ rr(e) ? C({}, e) : va(e) ? C({}, e[Mo] || e) : e : null;
}
function co(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ho(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && ro(l),
		ref: t && t.ref ? n && a ? T(a) ? a.concat(io(t)) : [a, io(t)] : io(t) : a,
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
		ssContent: e.ssContent && co(e.ssContent),
		ssFallback: e.ssFallback && co(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && ni(u, c.clone(u)), u;
}
function lo(e = " ", t = 0) {
	return ao(qa, null, e, t);
}
function uo(e = "", t = !1) {
	return t ? (Y(), eo(q, null, e)) : ao(q, null, e);
}
function fo(e) {
	return e == null || typeof e == "boolean" ? ao(q) : T(e) ? ao(K, null, e.slice()) : to(e) ? po(e) : ao(qa, null, String(e));
}
function po(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : co(e);
}
function mo(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (T(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), mo(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !va(t) ? t._ctx = U : r === 3 && U && (U.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (E(t)) {
		if (r & 65) {
			mo(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: U
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [lo(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function ho(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Ot([t.class, r.class]));
		else if (e === "style") t.style = Ct([t.style, r.style]);
		else if (Ye(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(T(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !Xe(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function go(e, t, n, r = null) {
	B(e, t, 7, [n, r]);
}
var _o = /* @__PURE__ */ $i(), vo = 0;
function yo() {
	return vo;
}
function bo(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || _o, a = {
		uid: vo++,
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
		scope: new Vt(!0),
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
		propsOptions: wa(r, i),
		emitsOptions: oa(r, i),
		emit: null,
		emitted: null,
		propsDefaults: S,
		inheritAttrs: r.inheritAttrs,
		ctx: S,
		data: S,
		props: S,
		attrs: S,
		slots: S,
		refs: S,
		setupState: S,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = ia.bind(null, a), e.ce && e.ce(a), a;
}
var Q = null, xo = () => Q || U, So, Co;
{
	let e = St(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	So = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), Co = t("__VUE_SSR_SETTERS__", (e) => Do = e);
}
var wo = (e) => {
	let t = Q;
	return So(e), e.scope.on(), () => {
		e.scope.off(), So(t);
	};
}, To = () => {
	Q && Q.scope.off(), So(null);
};
function Eo(e) {
	return e.vnode.shapeFlag & 4;
}
var Do = !1;
function Oo(e, t = !1, n = !1) {
	t && Co(t);
	let { props: r, children: i } = e.vnode, a = Eo(e);
	ya(e, r, a, t), Ma(e, i, n || t);
	let o = a ? ko(e, t) : void 0;
	return t && Co(!1), o;
}
function ko(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Li);
	let { setup: r } = n;
	if (r) {
		an();
		let n = e.setupContext = r.length > 1 ? Po(e) : null, i = wo(e), a = br(r, e, 0, [e.props, n]), o = rt(a);
		if (on(), i(), (o || e.sp) && !ui(e) && ai(e), o) {
			if (a.then(To, To), t) return a.then((n) => {
				Co(!0);
				try {
					Ao(e, n, t);
				} finally {
					Co(!1);
				}
			}).catch((t) => {
				xr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else Ao(e, a, t);
	} else jo(e, t);
}
function Ao(e, t, n) {
	E(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : O(t) && (e.setupState = dr(t)), jo(e, n);
}
function jo(e, t, n) {
	let r = e.type;
	e.render ||= r.render || qe;
	{
		let t = wo(e);
		an();
		try {
			Bi(e);
		} finally {
			on(), t();
		}
	}
}
var Mo = /* @__PURE__ */ Symbol(), No = { get(e, t) {
	return P(e, "get", ""), t === Mo ? e : e[t];
} };
function Po(e) {
	return {
		attrs: new Proxy(e.attrs, No),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Fo(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(dr(ir(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Fi) return Fi[n](e);
		},
		has(e, t) {
			return t in e || t in Fi;
		}
	}) : e.proxy;
}
function Io(e, t = !0) {
	return E(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Lo(e) {
	return E(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ pr(e, t, Do), Ro = "3.5.46", zo = void 0, Bo = typeof window < "u" && window.trustedTypes;
if (Bo) try {
	zo = /* @__PURE__ */ Bo.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Vo = zo ? (e) => zo.createHTML(e) : (e) => e, Ho = "http://www.w3.org/2000/svg", Uo = "http://www.w3.org/1998/Math/MathML", Wo = typeof document < "u" ? document : null, Go = Wo && /* @__PURE__ */ Wo.createElement("template"), Ko = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Wo.createElementNS(Ho, e) : t === "mathml" ? Wo.createElementNS(Uo, e) : n ? Wo.createElement(e, { is: n }) : Wo.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Wo.createTextNode(e),
	createComment: (e) => Wo.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Wo.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Go.innerHTML = Vo(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Go.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, qo = /* @__PURE__ */ Symbol("_vtc");
function Jo(e, t, n) {
	let r = e[qo];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Yo = /* @__PURE__ */ Symbol("_vod"), Xo = /* @__PURE__ */ Symbol("_vsh"), Zo = /* @__PURE__ */ Symbol(""), Qo = /(?:^|;)\s*display\s*:/;
function $o(e, t, n) {
	let r = e.style, i = D(n), a = !1;
	if (n && !i) {
		if (t) {
			if (D(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? ts(r, t, "");
			}
			else for (let e in t) n[e] ?? ts(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? ts(r, i, "") : as(e, i, !D(t) && t ? t[i] : void 0, o) || ts(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Zo];
			e && (n += ";" + e), r.cssText = n, a = Qo.test(n);
		}
	} else t && e.removeAttribute("style");
	Yo in e && (i && t === n || (e[Yo] = a ? r.display : ""), e[Xo] && (r.display = "none"));
}
var es = /\s*!important$/;
function ts(e, t, n) {
	if (T(n)) n.forEach((n) => ts(e, t, n));
	else if (n ??= "", t.startsWith("--")) es.test(n) ? e.setProperty(t, n.replace(es, ""), "important") : e.setProperty(t, n);
	else {
		let r = is(e, t);
		es.test(n) ? e.setProperty(mt(r), n.replace(es, ""), "important") : e[r] = n;
	}
}
var ns = [
	"Webkit",
	"Moz",
	"ms"
], rs = {};
function is(e, t) {
	let n = rs[t];
	if (n) return n;
	let r = k(t);
	if (r !== "filter" && r in e) return rs[t] = r;
	r = ht(r);
	for (let n = 0; n < ns.length; n++) {
		let i = ns[n] + r;
		if (i in e) return rs[t] = i;
	}
	return t;
}
function as(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && D(r) && n === r;
}
var os = "http://www.w3.org/1999/xlink";
function ss(e, t, n, r, i, a = At(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(os, t.slice(6, t.length)) : e.setAttributeNS(os, t, n) : n == null || a && !jt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : nt(n) ? String(n) : n);
}
function cs(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Vo(n) : n);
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
		r === "boolean" ? n = jt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function ls(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function us(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var ds = /* @__PURE__ */ Symbol("_vei");
function fs(e, t, n, r, i = null) {
	let a = e[ds] || (e[ds] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = hs(t);
		r ? ls(e, n, a[t] = ys(r, i), s) : o && (us(e, n, o, s), a[t] = void 0);
	}
}
var ps = /(Once|Passive|Capture)$/, ms = /^on:?(?:Once|Passive|Capture)$/;
function hs(e) {
	let t, n;
	for (; (n = e.match(ps)) && !ms.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : mt(e.slice(2)), t];
}
var gs = 0, _s = /* @__PURE__ */ Promise.resolve(), vs = () => gs ||= (_s.then(() => gs = 0), Date.now());
function ys(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (T(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && B(e, t, 5, a);
			}
		} else B(r, t, 5, [e]);
	};
	return n.value = e, n.attached = vs(), n;
}
var bs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, xs = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Jo(e, r, o) : t === "style" ? $o(e, n, r) : Ye(t) ? Xe(t) || fs(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ss(e, t, r, o)) ? (cs(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || ss(e, t, r, o, a, t !== "value")) : e._isVueCE && (Cs(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !D(r))) ? cs(e, k(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), ss(e, t, r, o));
};
function Ss(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && bs(t) && E(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return bs(t) && D(n) ? !1 : t in e;
}
function Cs(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = k(t);
	return Array.isArray(n) ? n.some((e) => k(e) === r) : Object.keys(n).some((e) => k(e) === r);
}
var ws = /* @__PURE__ */ C({ patchProp: xs }, Ko), Ts;
function Es() {
	return Ts ||= Pa(ws);
}
var Ds = ((...e) => {
	let t = Es().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = ks(e);
		if (!r) return;
		let i = t._component;
		E(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Os(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Os(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function ks(e) {
	return D(e) ? document.querySelector(e) : e;
}
// src/assets/match.ts
function As(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function js(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = xe(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of Se(a)) if (e[t]) return {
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
function Ms(e, t, n, r, i = "") {
	let a = As(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = js(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = js(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function Ns(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = xe(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function Ps(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Fs(e, t, n) {
	let r = Ps(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = Ns(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = Ns(r.weathers, n.weather, t.weatherGroups);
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
function Is(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Ls() {
	let e = /* @__PURE__ */ or([]), t = /* @__PURE__ */ or(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = be(t, i.moodGroups), n = be(n, i.timeGroups), r = be(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await ze(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = Ae(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), He(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = Ms(i.library, a, t, n, r);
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
			let e = Fs(r.library, n, t);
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
var Rs = "ST-GaL", zs = 1, Bs = 0, Vs = 40, Hs = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Us(e) {
	return e.length > Vs ? `${e.slice(0, Vs).join("、")}等` : e.join("、");
}
function Ws(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Us(o)}）`), i.length && (s += `：表情 ${Us(i)}`), a.length && (s += `；服装 ${Us(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Us(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Us(n)}`), r.join("\n");
}
function Gs(e) {
	let t = Ws(e);
	return t ? `${Hs}\n${t}` : Hs;
}
function Ks(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? Gs(n) : "";
	r.setExtensionPrompt(Rs, i, zs, t.prompt.depth, !1, Bs);
}
// src/prompt/sync.ts
async function qs(e, t) {
	let n = [];
	for (let t of Is(e)) try {
		let e = await ze(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Ks(e, t, n);
}
function Js(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void qs(e, t)), qs(e, t);
}
// src/ui/theme-panel.ts
function Ys(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Xs(e) {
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${Ys(n.customCss)}</textarea>
        </details>
    `;
}
function Zs(e, n, r) {
	let a = (e) => {
		r.theme = i({
			...r.theme,
			...e
		}), l(r.theme), le(n);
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
async function Qs(e, t) {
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
function $s(e, t) {
	let n = Promise.resolve(), r = 0;
	function i(i) {
		r++;
		let a = async () => {
			if (i.signal?.aborted) throw new f("aborted", "已取消");
			let n = await Qs(e, t()), r = i.seed ?? p();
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
function ec() {
	let e = globalThis.xiaobaixDraw;
	return e && typeof e.generate == "function" ? e : null;
}
var tc = {
	disabled: "unavailable",
	not_configured: "unavailable",
	aborted: "aborted",
	invalid_result: "invalid_result",
	provider_error: "provider"
};
function nc() {
	return {
		id: "xiaobaix",
		label: "小白X",
		async status() {
			let e = ec();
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
			let t = ec();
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
				throw new f(tc[t.code ?? ""] ?? "provider", `小白X：${t.message ?? String(e)}`);
			}
		}
	};
}
// src/draw/runtime.ts
var rc = [], ic = null;
function ac(e) {
	return rc = [nc(), ee(() => e.draw.nai)], ic = $s(rc, () => e.draw.channel), ic;
}
function oc() {
	return rc;
}
function sc() {
	if (!ic) throw Error("出图服务未初始化");
	return ic;
}
async function cc(e, t, n, r = {}) {
	let i = {
		...n,
		width: n.width ?? t.draw.width,
		height: n.height ?? t.draw.height
	}, a = await sc().generate(i), o = e.ctx(), s = r.chatScoped === !1 ? "" : String(o.getCurrentChatId?.() ?? o.chatId ?? ""), c = {
		id: `gen-${Date.now().toString(36)}-${a.seed.toString(36)}`,
		blob: a.blob,
		prompt: i.prompt,
		negativePrompt: i.negativePrompt ?? "",
		width: i.width,
		height: i.height,
		seed: a.seed,
		channel: a.channel,
		chatId: s,
		createdAt: Date.now()
	};
	return await Ue(c), c;
}
// src/ui/draw-panel.ts
function lc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function uc(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${lc(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${lc(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${lc(t.nai.model)}"></div>
            <small>密钥保存在本机酒馆设置中。浏览器直连要求端点开放跨域（CORS）。</small>
        </details>
        <div class="stgal-settings-row">
            <input type="text" class="text_pole" data-stgal-draw="test-prompt" value="1girl, solo, school uniform, smile, upper body, simple background">
            <button type="button" class="menu_button" data-stgal-draw="test">测试出图</button>
        </div>
        <div data-stgal-draw-out="result"></div>
    `;
}
function dc(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of oc()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : lc(n.reason ?? "不可用")}`);
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>`;
	}
	let s = () => {
		n.draw = ie({
			...n,
			draw: n.draw
		}).draw, le(t), o();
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
			let r = await cc(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && We(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${lc(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), o();
}
// src/ui/settings-panel.ts
var fc = "stgal-settings-panel";
function pc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function mc(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function hc(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function gc(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(fc)) return;
	let i = document.createElement("div");
	i.id = fc, i.innerHTML = `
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
                <div data-stgal="theme">${Xs(t)}</div>
                <hr>
                <div data-stgal="draw">${uc(t)}</div>
                <hr>
                <b>角色图包（igs-character-card）</b>
                <div class="stgal-pack-list" data-stgal="packs"><small>读取中…</small></div>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="import">导入图包 .zip</button>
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
		t.entry.wand = n.target.checked, he(t), le(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, le(e), qs(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), le(e), qs(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), Zs(a("theme"), e, t), dc(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			_c(e, t, a.settings), hc("success", "设置已导入。"), i.remove(), gc(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			hc("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				hc("success", `已导入角色卡「${await vc(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				hc("error", `导入失败：${e.message}`);
			}
			await l(), qs(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await Ve(i), await l(), qs(e, t));
	});
	async function l() {
		try {
			let e = await Be();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${pc(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${mc(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${pc(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${pc(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l();
}
function _c(e, t, n) {
	Object.assign(t, ie(n)), le(e), l(t.theme), he(t), qs(e, t);
}
async function vc(e) {
	let t = ke(new Uint8Array(await e.arrayBuffer()));
	return await Re(t), t.characterName;
}
// src/host/chat.ts
function yc(e, t) {
	return {
		index: t,
		name: String(e?.name ?? ""),
		isUser: !!e?.is_user,
		isSystem: !!e?.is_system,
		text: String(e?.mes ?? "")
	};
}
async function bc(e) {
	let t = e.ctx().chat;
	return e.kind === "tauritavern" && t.some((e) => e == null) ? xc(e, t.length) : t.map((e, t) => yc(e, t));
}
async function xc(e, t) {
	let n = e.tt?.api?.chat;
	if (!n) return e.ctx().chat.map((e, t) => yc(e, t));
	let r = n.current.handle(), i = Array(t), a = await r.history.tail({ limit: 200 });
	for (; a.messages.forEach((e, t) => {
		let n = a.startIndex + t;
		i[n] = yc(e, n);
	}), a.hasMoreBefore;) a = await r.history.before(a, { limit: 200 });
	for (let e = 0; e < i.length; e++) i[e] || (i[e] = yc(null, e));
	return i;
}
// src/parse/directive-tags.ts
var Sc = [
	"scene",
	"char",
	"thought",
	"img"
], Cc = /* @__PURE__ */ new Set(), wc = "[\\[［【]", Tc = "[:：]", Ec = `${wc}\\s*igs\\s*-?\\s*`;
function Dc(e) {
	return RegExp(`${Ec}(${e})\\s*${Tc}([^\\]］】\\n]*)[\\]］】]?`, "gi");
}
function Oc(e) {
	let t = String(e ?? ""), n = [], r = Dc([...Sc, ...Cc].join("|")), i = 0, a;
	for (; a = r.exec(t);) {
		Mc(n, t.slice(i, a.index)), i = r.lastIndex;
		let e = (a[1] ?? "").toLowerCase(), o = (a[2] ?? "").trim();
		if (!Cc.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", r = ""] = Ac(o);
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
				let t = jc(o);
				t ? n.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : Mc(n, o);
				break;
			}
			case "img": o && n.push({
				kind: "image",
				ref: o
			});
		}
	}
	return Mc(n, t.slice(i)), n;
}
function kc(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		events: Oc(r)
	};
}
function Ac(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function jc(e) {
	let t = Ac(e);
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
function Mc(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
// src/stage/script.ts
var Nc = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function Pc(e) {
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
function Fc(e) {
	return e.event.kind !== "scene";
}
function Ic(e, t) {
	let n = { ...Nc }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Lc(n, r));
	}
	return n;
}
function Lc(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Rc(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && Fc(t)) return n;
	}
	return -1;
}
function zc(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && Fc(t)) return n;
	}
	return -1;
}
function Bc(e) {
	return zc(e, e.length);
}
// src/stage/slots.ts
function Vc(e, t) {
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
// src/ui/reader-store.ts
function Hc(e, t) {
	let n = /* @__PURE__ */ sr([]), r = /* @__PURE__ */ or(-1), i = /* @__PURE__ */ or(t.layout), a = /* @__PURE__ */ or(!0), o = Ls(), s = $(() => r.value >= 0 ? n.value[r.value] ?? null : null), c = $(() => Ic(n.value, r.value)), l = $(() => Rc(n.value, r.value) < 0), u = $(() => zc(n.value, r.value) < 0), d = $(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), f = $(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return Vc(e).slots;
	}), p = $(() => {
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
	function m(e) {
		if (!e) return null;
		let t = p.value.get(e);
		return o.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let h = $(() => o.background(c.value).url);
	function g() {
		let e = Rc(n.value, r.value);
		e >= 0 && (r.value = e), a.value = Rc(n.value, r.value) < 0;
	}
	function _() {
		let e = zc(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function v() {
		r.value = Bc(n.value), a.value = !0;
	}
	function y(n) {
		i.value = n, t.layout = n, le(e);
	}
	async function ee() {
		await o.load(Is(e));
		let t = (await bc(e)).filter((e) => !e.isSystem).map((e) => kc(e.index, e.name, e.isUser, e.text));
		n.value = Pc(t), (a.value || r.value >= n.value.length) && (r.value = Bc(n.value));
	}
	return {
		steps: n,
		cursor: r,
		layout: i,
		follow: a,
		current: s,
		scene: c,
		slots: f,
		visibleHistory: d,
		atEnd: l,
		atStart: u,
		assets: o,
		looks: p,
		spriteUrl: m,
		backgroundUrl: h,
		next: g,
		prev: _,
		jumpToEnd: v,
		setLayout: y,
		refresh: ee
	};
}
// src/host/events.ts
var Uc = [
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
function Wc(e, t, n = 250) {
	let { eventSource: r, eventTypes: i } = e.ctx(), a = null, o = !1, s = () => {
		a ? o = !0 : (t(), a = setTimeout(() => {
			a = null, o && (o = !1, s());
		}, n));
	}, c = [];
	for (let e of Uc) {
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
// src/ui/layouts/AdvLayout.vue?vue&type=script&setup=true&lang.ts
var Gc = {
	key: 1,
	class: "stgal-adv-scene"
}, Kc = { class: "stgal-adv-cast" }, qc = ["data-stgal-actor"], Jc = ["src", "alt"], Yc = { key: 1 }, Xc = {
	key: 0,
	class: "stgal-adv-name"
}, Zc = { class: "stgal-adv-text" }, Qc = {
	key: 1,
	class: "stgal-adv-hint"
}, $c = /* @__PURE__ */ ii({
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
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : t.kind === "image" ? `【插图 ${t.ref}】` : "";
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
		return (t, n) => (Y(), X("div", {
			class: "stgal-adv",
			onClick: n[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (Y(), X("div", {
				key: 0,
				class: "stgal-adv-bg",
				style: Ct({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : uo("", !0),
			l() ? (Y(), X("div", Gc, A(l()), 1)) : uo("", !0),
			Z("div", Kc, [(Y(), X(K, null, Ni(["left", "right"], (t) => (Y(), X(K, { key: t }, [r.value[t] ? (Y(), X("div", {
				key: 0,
				class: Ot(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
					"stgal-adv-sprite-active": c.value === t,
					"stgal-adv-sprite-has-img": !!e.store.spriteUrl(r.value[t])
				}]]),
				"data-stgal-actor": r.value[t]
			}, [e.store.spriteUrl(r.value[t]) ? (Y(), X("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(r.value[t]),
				alt: r.value[t],
				draggable: "false"
			}, null, 8, Jc)) : (Y(), X("span", Yc, A(r.value[t]), 1))], 10, qc)) : uo("", !0)], 64))), 64))]),
			Z("div", { class: Ot(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }]) }, [
				a.value ? (Y(), X("div", Xc, A(a.value), 1)) : uo("", !0),
				Z("div", Zc, A(o.value), 1),
				e.store.atEnd.value ? uo("", !0) : (Y(), X("div", Qc, "▼"))
			], 2)
		]));
	}
}), el = { class: "stgal-nvl-side stgal-nvl-side-left" }, tl = ["data-stgal-actor"], nl = ["src", "alt"], rl = { key: 1 }, il = {
	key: 0,
	class: "stgal-nvl-name"
}, al = { class: "stgal-nvl-text" }, ol = { class: "stgal-nvl-side stgal-nvl-side-right" }, sl = ["data-stgal-actor"], cl = ["src", "alt"], ll = { key: 1 }, ul = /* @__PURE__ */ ii({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.slots.value), r = $(() => t.store.visibleHistory.value), i = $(() => t.store.current.value), a = $(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = /* @__PURE__ */ or(null);
		qr(() => t.store.cursor.value, async () => {
			await Or(), o.value?.scrollTo({ top: o.value.scrollHeight });
		});
		function s(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function c(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : t.kind === "image" ? `【插图 ${t.ref}】` : "";
		}
		return (t, i) => (Y(), X("div", {
			class: "stgal-nvl",
			onClick: i[0] ||= (t) => e.store.next()
		}, [
			e.store.backgroundUrl.value ? (Y(), X("div", {
				key: 0,
				class: "stgal-nvl-bg",
				style: Ct({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : uo("", !0),
			Z("div", el, [n.value.left ? (Y(), X("div", {
				key: 0,
				class: Ot(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.left,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.left)
				}]),
				"data-stgal-actor": n.value.left
			}, [e.store.spriteUrl(n.value.left) ? (Y(), X("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.left),
				alt: n.value.left,
				draggable: "false"
			}, null, 8, nl)) : (Y(), X("span", rl, A(n.value.left), 1))], 10, tl)) : uo("", !0)]),
			Z("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(Y(!0), X(K, null, Ni(r.value, (t) => (Y(), X("div", {
				key: t.index,
				class: Ot(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (Y(), X("span", il, A(s(t)), 1)) : uo("", !0), Z("span", al, A(c(t)), 1)], 2))), 128))], 512),
			Z("div", ol, [n.value.right ? (Y(), X("div", {
				key: 0,
				class: Ot(["stgal-nvl-sprite", {
					"stgal-nvl-sprite-active": a.value === n.value.right,
					"stgal-nvl-sprite-has-img": !!e.store.spriteUrl(n.value.right)
				}]),
				"data-stgal-actor": n.value.right
			}, [e.store.spriteUrl(n.value.right) ? (Y(), X("img", {
				key: 0,
				class: "stgal-sprite-img",
				src: e.store.spriteUrl(n.value.right),
				alt: n.value.right,
				draggable: "false"
			}, null, 8, cl)) : (Y(), X("span", ll, A(n.value.right), 1))], 10, sl)) : uo("", !0)])
		]));
	}
}), dl = { class: "stgal-log" }, fl = ["onClick"], pl = {
	key: 0,
	class: "stgal-log-name"
}, ml = { class: "stgal-log-text" }, hl = /* @__PURE__ */ ii({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.steps.value.filter(Fc));
		function r(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" ? t.character : "";
		}
		function i(e) {
			let t = e.event;
			return t.kind === "say" || t.kind === "thought" || t.kind === "narration" ? t.text : t.kind === "image" ? `【插图 ${t.ref}】` : "";
		}
		function a(e) {
			t.store.cursor.value = e, t.store.follow.value = !1;
		}
		return (t, o) => (Y(), X("div", dl, [(Y(!0), X(K, null, Ni(n.value, (t) => (Y(), X("div", {
			key: t.index,
			class: Ot(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (Y(), X("span", pl, A(r(t)), 1)) : uo("", !0), Z("span", ml, A(i(t)), 1)], 10, fl))), 128))]));
	}
}), gl = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, _l = { class: "stgal-stage" }, vl = { class: "stgal-stage-bar" }, yl = { class: "stgal-layout-switch" }, bl = ["data-stgal-layout", "onClick"], xl = { class: "stgal-stage-controls" }, Sl = ["disabled"], Cl = ["disabled"], wl = ["disabled"], Tl = { class: "stgal-stage-body" }, El = {
	key: 0,
	class: "stgal-empty"
}, Dl = /* @__PURE__ */ ii({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Hc(n.host, n.settings), a = [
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
				case "nvl": return ul;
				case "log": return hl;
				default: return $c;
			}
		});
		function s(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let c = null;
		return yi(() => {
			i.refresh(), c = Wc(n.host, () => void i.refresh()), document.addEventListener("keydown", s);
		}), Si(() => {
			c?.(), document.removeEventListener("keydown", s);
		}), (e, t) => (Y(), X("div", gl, [Z("div", _l, [Z("header", vl, [
			t[4] ||= Z("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			Z("nav", yl, [(Y(), X(K, null, Ni(a, (e) => Z("button", {
				key: e.kind,
				type: "button",
				class: Ot(["stgal-layout-btn", { "stgal-layout-btn-active": z(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => z(i).setLayout(e.kind)
			}, A(e.label), 11, bl)), 64))]),
			Z("div", xl, [
				Z("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: z(i).atStart.value,
					onClick: t[0] ||= (e) => z(i).prev()
				}, "⟨", 8, Sl),
				Z("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: z(i).atEnd.value,
					onClick: t[1] ||= (e) => z(i).next()
				}, "⟩", 8, Cl),
				Z("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: z(i).atEnd.value,
					onClick: t[2] ||= (e) => z(i).jumpToEnd()
				}, "⇥", 8, wl),
				Z("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), Z("main", Tl, [(Y(), eo(Ai(o.value), { store: z(i) }, null, 8, ["store"])), z(i).steps.value.length ? uo("", !0) : (Y(), X("div", El, "当前聊天没有可演出的内容。"))])])]));
	}
}), Ol = "stgal-root", kl = null;
function Al(e, t) {
	if (document.getElementById(Ol)) return;
	let n = document.createElement("div");
	n.id = Ol, document.body.appendChild(n), kl = Ds(Dl, {
		host: e,
		settings: t,
		onClose: () => jl()
	}), kl.mount(n);
}
function jl() {
	kl &&= (kl.unmount(), null), document.getElementById(Ol)?.remove();
}
// src/main.ts
async function Ml() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = e();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = re(t);
	l(n.theme), ac(n);
	let r = {
		openReader: () => Al(t, n),
		closeReader: () => jl()
	};
	me(t, n, r), gc(t, n, r), Js(t, n), fe(), await de({
		host: t,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function Nl() {
	Ml();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Nl) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Nl, { once: !0 }) : Nl();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
