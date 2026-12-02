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
		},
		cg: {
			auto: !1,
			width: 1216,
			height: 832,
			negativePrompt: ie
		}
	};
}
function re(e) {
	let t = e.ctx().extensionSettings, n = b(t.stgal ?? {});
	return t[te] = n, n;
}
function b(e) {
	let t = ne();
	return !e || typeof e != "object" ? t : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: le(e.prompt),
		theme: i(e.theme),
		draw: ce(e.draw),
		cg: ae(e.cg)
	};
}
var ie = "lowres, bad anatomy, bad hands, text, watermark, signature";
function ae(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		auto: t.auto === !0,
		width: se(t.width, 1216),
		height: se(t.height, 832),
		negativePrompt: typeof t.negativePrompt == "string" ? t.negativePrompt.slice(0, 2e3) : ie
	};
}
var oe = [
	"auto",
	"xiaobaix",
	"nai"
];
function se(e, t) {
	let n = Math.round(Number(e) / 64) * 64;
	return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : t;
}
function ce(e) {
	let t = e && typeof e == "object" ? e : {}, n = t.nai && typeof t.nai == "object" ? t.nai : {}, r = m(), i = (e, t) => typeof e == "string" && e.trim() ? e.trim() : t, a = (e, t, n, r) => {
		let i = Number(e);
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	};
	return {
		channel: oe.includes(t.channel) ? t.channel : "auto",
		width: se(t.width, 832),
		height: se(t.height, 1216),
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
function le(e) {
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
var ue = /* @__PURE__ */ new Map();
function de(e, t) {
	ue.has(e) || ue.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function fe(e) {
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
function pe() {
	de("hello", () => import("./modules/hello.js"));
}
// src/ui/wand-entry.ts
var me = "stgal-wand-entry";
function he(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(me)) return;
	let i = document.createElement("div");
	i.id = me, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), S(t);
}
function S(e) {
	let t = document.getElementById(me);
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
var Ce = "igs-character-card", C = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function we(e) {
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
	for (let r of Object.values(C(e))) {
		let e = C(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = C(e.files), o = null;
		for (let n of Ee) {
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
		spriteLayouts: C(n.spriteLayouts),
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
	return await Ie((await Pe()).transaction("generated", "readonly").objectStore("generated").get(e)) ?? null;
}
async function Ge(e) {
	let t = (await Pe()).transaction("generated", "readwrite");
	t.objectStore("generated").delete(e), await Fe(t);
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Ke(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var w = {}, qe = [], Je = () => {}, Ye = () => !1, Xe = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ze = (e) => e.startsWith("onUpdate:"), T = Object.assign, Qe = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, $e = Object.prototype.hasOwnProperty, E = (e, t) => $e.call(e, t), D = Array.isArray, et = (e) => ot(e) === "[object Map]", tt = (e) => ot(e) === "[object Set]", nt = (e) => ot(e) === "[object Date]", O = (e) => typeof e == "function", k = (e) => typeof e == "string", rt = (e) => typeof e == "symbol", A = (e) => typeof e == "object" && !!e, it = (e) => (A(e) || O(e)) && O(e.then) && O(e.catch), at = Object.prototype.toString, ot = (e) => at.call(e), st = (e) => ot(e).slice(8, -1), ct = (e) => ot(e) === "[object Object]", lt = (e) => k(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ut = /* @__PURE__ */ Ke(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), dt = 1e4, ft = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > dt && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, pt = /-\w/g, j = /* @__PURE__ */ ft((e) => e.replace(pt, (e) => e.slice(1).toUpperCase())), mt = /\B([A-Z])/g, ht = /* @__PURE__ */ ft((e) => e.replace(mt, "-$1").toLowerCase()), gt = /* @__PURE__ */ ft((e) => e.charAt(0).toUpperCase() + e.slice(1)), _t = /* @__PURE__ */ ft((e) => e ? `on${gt(e)}` : ""), vt = (e, t) => !Object.is(e, t), yt = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, bt = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, xt = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, St, Ct = () => St ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function wt(e) {
	if (D(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = k(r) ? Ot(r) : wt(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (k(e) || A(e)) return e;
}
var Tt = /;(?![^(]*\))/g, Et = /:([^]+)/, Dt = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Ot(e) {
	let t = {};
	return e.replace(Dt, (e) => e.startsWith("/*") ? "" : e).split(Tt).forEach((e) => {
		if (e) {
			let n = e.split(Et);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function M(e) {
	let t = "";
	if (k(e)) t = e;
	else if (D(e)) for (let n = 0; n < e.length; n++) {
		let r = M(e[n]);
		r && (t += r + " ");
	}
	else if (A(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var kt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", At = /* @__PURE__ */ Ke(kt);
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
	let r = et(e), i = et(t);
	if (r || i || (r = tt(e), i = tt(t), r || i)) return r && i ? Nt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = E(e, r), a = E(t, r);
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
	let r = nt(e), i = nt(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = rt(e), i = rt(t), r || i ? e === t : (r = D(e), i = D(t), r || i ? r && i ? Ft(e, t, n, Mt) : !1 : (r = A(e), i = A(t), r || i ? !r || !i ? !1 : Ft(e, t, n, Pt) : String(e) === String(t))));
}
function Lt(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? ot(e) : String(e);
}
var Rt = (e) => !!(e && e.__v_isRef === !0), N = (e) => k(e) ? e : e == null ? "" : D(e) || A(e) && (e.toString === at || !O(e.toString)) ? Rt(e) ? N(e.value) : JSON.stringify(e, zt, 2) : String(e), zt = (e, t) => Rt(t) ? zt(e, t.value) : et(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Bt(t, r) + " =>"] = n, e), {}) } : tt(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Bt(e)) } : rt(t) ? Bt(t) : A(t) && !D(t) && !ct(t) ? String(t) : t, Bt = (e, t = "") => rt(e) ? `Symbol(${e.description ?? t})` : e, P, Vt = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && P && (P.active ? (this.parent = P, this.index = (P.scopes || (P.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = P;
			try {
				return P = this, e();
			} finally {
				P = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = P, P = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (P === this) P = this.prevScope;
			else {
				let e = P;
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
	return P;
}
var F, Ut = /* @__PURE__ */ new WeakSet(), Wt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, P && (P.active ? P.effects.push(this) : this.flags &= -2);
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
		let e = F, t = I;
		F = this, I = !0;
		try {
			return this.fn();
		} finally {
			Qt(this), F = e, I = t, this.flags &= -3;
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
	let t = e.dep, n = F, r = I;
	F = e, I = !0;
	try {
		Zt(e);
		let n = e.fn(e._value);
		(t.version === 0 || vt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		F = n, I = r, Qt(e), e.flags &= -3;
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
var I = !0, rn = [];
function an() {
	rn.push(I), I = !1;
}
function on() {
	let e = rn.pop();
	I = e === void 0 || e;
}
function sn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = F;
		F = void 0;
		try {
			t();
		} finally {
			F = e;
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
		if (!F || !I || F === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== F) t = this.activeLink = new ln(F, this), F.deps ? (t.prevDep = F.depsTail, F.depsTail.nextDep = t, F.depsTail = t) : F.deps = F.depsTail = t, dn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = F.depsTail, t.nextDep = void 0, F.depsTail.nextDep = t, F.depsTail = t, F.deps === t && (F.deps = e);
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
function L(e, t, n) {
	if (I && F) {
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
		let i = D(e), a = i && lt(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === hn || !rt(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(hn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(pn)), et(e) && s(o.get(mn)));
				break;
			case "delete":
				i || (s(o.get(pn)), et(e) && s(o.get(mn)));
				break;
			case "set": et(e) && s(o.get(pn));
		}
	}
	Xt();
}
function _n(e) {
	let t = /* @__PURE__ */ z(e);
	return t === e || (L(t, "iterate", hn), /* @__PURE__ */ R(e)) ? t : /* @__PURE__ */ nr(e) ? /* @__PURE__ */ tr(e) ? t.map((e) => ar(B(e))) : t.map(ar) : t.map(B);
}
function vn(e) {
	return L(e = /* @__PURE__ */ z(e), "iterate", hn), e;
}
function yn(e, t) {
	return /* @__PURE__ */ nr(e) ? ar(/* @__PURE__ */ tr(e) ? B(t) : t) : B(t);
}
var bn = {
	__proto__: null,
	[Symbol.iterator]() {
		return xn(this, Symbol.iterator, (e) => yn(this, e));
	},
	concat(...e) {
		return _n(this).concat(...e.map((e) => D(e) ? _n(e) : e));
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
	if (r !== e && !/* @__PURE__ */ R(e)) {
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
	let o = vn(e), s = o !== e && !/* @__PURE__ */ R(e), c = o[t];
	if (c !== Cn[t]) {
		let t = c.apply(e, a);
		return s ? B(t) : t;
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
	let i = vn(e), a = i !== e && !/* @__PURE__ */ R(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = yn(e, t)), n.call(this, t, yn(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? yn(e, c) : c;
}
function En(e, t, n) {
	let r = /* @__PURE__ */ z(e);
	L(r, "iterate", hn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ rr(n[0]) ? (n[0] = /* @__PURE__ */ z(n[0]), r[t](...n)) : i;
}
function Dn(e, t, n = []) {
	an(), Yt();
	let r = (/* @__PURE__ */ z(e))[t].apply(e, n);
	return Xt(), on(), r;
}
var On = /* @__PURE__ */ Ke("__proto__,__v_isRef,__isVue"), kn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(rt));
function An(e) {
	rt(e) || (e = String(e));
	let t = /* @__PURE__ */ z(this);
	return L(t, "has", e), t.hasOwnProperty(e);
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
		let a = D(e);
		if (!r) {
			let e;
			if (a && (e = bn[t])) return e;
			if (t === "hasOwnProperty") return An;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ V(e) ? e : n);
		if ((rt(t) ? kn.has(t) : On(t)) || (r || L(e, "get", t), i)) return o;
		if (/* @__PURE__ */ V(o)) {
			let e = a && lt(t) ? o : o.value;
			return r && A(e) ? /* @__PURE__ */ $n(e) : e;
		}
		return A(o) ? r ? /* @__PURE__ */ $n(o) : /* @__PURE__ */ Zn(o) : o;
	}
}, Mn = class extends jn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = D(e) && lt(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ nr(i);
			if (!/* @__PURE__ */ R(n) && !/* @__PURE__ */ nr(n) && (i = /* @__PURE__ */ z(i), n = /* @__PURE__ */ z(n)), !a && /* @__PURE__ */ V(i) && !/* @__PURE__ */ V(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : E(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ V(e) ? e : r);
		return e === /* @__PURE__ */ z(r) && s && (o ? vt(n, i) && gn(e, "set", t, n, i) : gn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = E(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && gn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return rt(t) && kn.has(t) || L(e, "has", t), n;
	}
	ownKeys(e) {
		return L(e, "iterate", D(e) ? "length" : pn), Reflect.ownKeys(e);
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
		let i = this.__v_raw, a = /* @__PURE__ */ z(i), o = et(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Ln : t ? ar : B;
		return !t && L(a, "iterate", c ? mn : pn), T(Object.create(l), { next() {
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
			let r = this.__v_raw, i = /* @__PURE__ */ z(r), a = /* @__PURE__ */ z(n);
			e || (vt(n, a) && L(i, "get", n), L(i, "get", a));
			let { has: o } = Rn(i), s = t ? Ln : e ? ar : B;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && L(/* @__PURE__ */ z(t), "iterate", pn), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ z(n), i = /* @__PURE__ */ z(t);
			return e || (vt(t, i) && L(r, "has", t), L(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ z(a), s = t ? Ln : e ? ar : B;
			return !e && L(o, "iterate", pn), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return T(n, e ? {
		add: Bn("add"),
		set: Bn("set"),
		delete: Bn("delete"),
		clear: Bn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ z(this), r = Rn(n), i = /* @__PURE__ */ z(e), a = !t && !/* @__PURE__ */ R(e) && !/* @__PURE__ */ nr(e) ? i : e;
			return r.has.call(n, a) || vt(e, a) && r.has.call(n, e) || vt(i, a) && r.has.call(n, i) || (n.add(a), gn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ R(n) || /* @__PURE__ */ nr(n) || (n = /* @__PURE__ */ z(n));
			let r = /* @__PURE__ */ z(this), { has: i, get: a } = Rn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ z(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? vt(n, s) && gn(r, "set", e, n, s) : gn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ z(this), { has: n, get: r } = Rn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ z(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && gn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ z(this), t = e.size !== 0, n = e.clear();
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
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(E(n, i) && i in r ? n : r, i, a);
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
	if (!A(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Xn(st(e));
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
function R(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function rr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function z(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ z(t) : e;
}
function ir(e) {
	return !E(e, "__v_skip") && Object.isExtensible(e) && bt(e, "__v_skip", !0), e;
}
var B = (e) => A(e) ? /* @__PURE__ */ Zn(e) : e, ar = (e) => A(e) ? /* @__PURE__ */ $n(e) : e;
// @__NO_SIDE_EFFECTS__
function V(e) {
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
	return /* @__PURE__ */ V(e) ? e : new lr(e, t);
}
var lr = class {
	constructor(e, t) {
		this.dep = new un(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ z(e), this._value = t ? e : B(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ R(e) || /* @__PURE__ */ nr(e);
		e = n ? e : /* @__PURE__ */ z(e), vt(e, t) && (this._rawValue = e, this._value = n ? e : B(e), this.dep.trigger());
	}
};
function H(e) {
	return /* @__PURE__ */ V(e) ? e.value : e;
}
var ur = {
	get: (e, t, n) => t === "__v_raw" ? e : H(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ V(i) && !/* @__PURE__ */ V(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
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
		if (this.flags |= 16, !(this.flags & 8) && F !== this) return Jt(this, !0), !0;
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
	return O(e) ? r = e : (r = e.get, i = e.set), new fr(r, i, n);
}
var mr = {}, hr = /* @__PURE__ */ new WeakMap(), gr = void 0;
function _r(e, t = !1, n = gr) {
	if (n) {
		let t = hr.get(n);
		t || hr.set(n, t = []), t.push(e);
	}
}
function vr(e, t, n = w) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ R(e) || i === !1 || i === 0 ? yr(e, 1) : yr(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ V(e) ? (d = () => e.value, m = /* @__PURE__ */ R(e)) : /* @__PURE__ */ tr(e) ? (d = () => l(e), m = !0) : D(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ tr(e) || /* @__PURE__ */ R(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ V(e)) return e.value;
		if (/* @__PURE__ */ tr(e)) return l(e);
		if (O(e)) return c ? c(e, 2) : e();
	})) : d = O(e) ? t ? c ? () => c(e, 2) : e : () => {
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
	} : Je, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => yr(e(), t);
	}
	let g = Ht(), _ = () => {
		u.stop(), g && g.active && Qe(g.effects, u);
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
				if (e || i || m || (h ? n.some((e, t) => vt(e, v[t])) : vt(n, v))) {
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
	if (t <= 0 || !A(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ V(e)) yr(e.value, t, n);
	else if (D(e)) for (let r = 0; r < e.length; r++) yr(e[r], t, n);
	else if (tt(e) || et(e)) e.forEach((e) => {
		yr(e, t, n);
	});
	else if (ct(e)) {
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
		Sr(e, t, n);
	}
}
function xr(e, t, n, r) {
	if (O(e)) {
		let i = br(e, t, n, r);
		return i && it(i) && i.catch((e) => {
			Sr(e, t, n, void 0, !0);
		}), i;
	}
	if (D(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(xr(e[a], t, n, r));
		return i;
	}
}
function Sr(e, t, n, r = !0, i = !1) {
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
			an(), br(o, null, 10, [
				e,
				a,
				s
			]), on();
			return;
		}
	}
	Cr(e, n, a, r, s);
}
function Cr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var U = [], wr = -1, Tr = [], Er = null, Dr = 0, Or = /* @__PURE__ */ Promise.resolve(), kr = null;
function Ar(e) {
	let t = kr || Or;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function jr(e) {
	let t = wr + 1, n = U.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = U[r], a = zr(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Mr(e) {
	if (!(e.flags & 1)) {
		let t = zr(e), n = U[U.length - 1];
		!n || !(e.flags & 2) && t >= zr(n) ? U.push(e) : U.splice(jr(t), 0, e), e.flags |= 1, Nr();
	}
}
function Nr() {
	kr ||= Or.then(Br);
}
function Pr(e) {
	if (!D(e)) Er && e.id === -1 ? Er.splice(Dr + 1, 0, e) : e.flags & 1 || (Tr.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Tr.push(e[t]);
	Nr();
}
function Fr(e, t, n, r = wr + 1) {
	for (; r < U.length; r++) {
		let n = U[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			U.splice(r, 1), r = e ? r - 1 : wr, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function Ir(e, t, n = 0) {
	if (Tr.length) {
		let e = Tr, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Tr.length; i++) {
				let a = Tr[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Tr[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => zr(e) - zr(t));
		if (Tr.length = r, Er) {
			for (let e = 0; e < i.length; e++) Er.push(i[e]);
			return;
		}
		for (Er = i, Dr = 0; Dr < Er.length; Dr++) {
			let e = Er[Dr];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Er = null, Dr = 0;
	}
}
var Lr = !1;
function Rr(e, t) {
	if (Lr) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Tr);
	e(), Lr = !0;
	try {
		Fr(void 0, t), Ir(void 0, n, t);
	} finally {
		Lr = !1;
	}
}
var zr = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Br(e) {
	try {
		for (wr = 0; wr < U.length; wr++) {
			let e = U[wr];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), br(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; wr < U.length; wr++) {
			let e = U[wr];
			e && (e.flags &= -2);
		}
		wr = -1, U.length = 0, Ir(e), kr = null, (U.length || Tr.length) && Br(e);
	}
}
var Vr = null, Hr = null;
function Ur(e) {
	let t = Vr;
	return Vr = e, Hr = e && e.type.__scopeId || null, t;
}
function Wr(e, t = Vr, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && no(-1);
		let i = Ur(t), a = $a.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = $a.length; e > a; e--) eo();
			Ur(i), r._d && no(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Gr(e, t, n, r) {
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
		l && (an(), xr(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), on());
	}
}
function Kr(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function qr(e, t, n = !1) {
	let r = wo();
	if (r || aa) {
		let i = aa ? aa._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && O(t) ? t.call(r && r.proxy) : t;
	}
}
var Jr = /* @__PURE__ */ Symbol.for("v-scx"), Yr = () => qr(Jr);
function Xr(e, t, n) {
	return Zr(e, t, n);
}
function Zr(e, t, n = w) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = T({}, n), c = t && r || !t && a !== "post", l;
	if (Ao) {
		if (a === "sync") {
			let e = Yr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = Je, e.resume = Je, e.pause = Je, e;
		}
	}
	let u = Q;
	s.call = (e, t, n) => xr(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, G(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : Mr(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = vr(e, t, s);
	return Ao && (l ? l.push(f) : c && f()), f;
}
function Qr(e, t, n) {
	let r = this.proxy, i = k(e) ? e.includes(".") ? $r(r, e) : () => r[e] : e.bind(r, r), a;
	O(t) ? a = t : (a = t.handler, n = t);
	let o = Do(this), s = Zr(i, a.bind(r), n);
	return o(), s;
}
function $r(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var ei = /* @__PURE__ */ Symbol("_vte"), ti = (e) => e.__isTeleport, ni = /* @__PURE__ */ Symbol("_leaveCb");
function ri(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Za) {
			t = n;
			break;
		}
	}
	return t;
}
function ii(e) {
	if (!mi(e)) return ti(e.type) && e.children ? ri(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && O(n.default)) return n.default();
	}
}
function ai(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		ai(ti(n.type) && ii(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && ai(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === K && D(e.children)) {
		let n = fa(e.children, !1);
		n && ai(n, t);
	}
}
function oi(e) {
	if (e.component) return oi(e.component.subTree);
	if (e.type === K) {
		let t = D(e.children) && fa(e.children, !1);
		return t ? oi(t) : void 0;
	}
	if (e.type !== Za) return e;
}
// @__NO_SIDE_EFFECTS__
function si(e, t) {
	return O(e) ? /* @__PURE__ */ T({ name: e.name }, t, { setup: e }) : e;
}
function ci(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function li(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ui = /* @__PURE__ */ new WeakMap();
function di(e, t, n, r, i = !1) {
	if (D(e)) {
		e.forEach((e, a) => di(e, t && (D(t) ? t[a] : t), n, r, i));
		return;
	}
	if (pi(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && di(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? Ro(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === w ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ z(d), p = d === w ? Ye : (e) => !li(u, e) && E(f, e), m = (e, t) => !(t && li(u, t));
	if (l != null && l !== c) {
		if (fi(t), k(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ V(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (O(c)) br(c, s, 12, [o, u]);
	else {
		let t = k(c), r = /* @__PURE__ */ V(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) D(n) && Qe(n, a);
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
					s(), ui.delete(e);
				};
				t.id = -1, ui.set(e, t), G(t, n);
			} else fi(e), s();
		}
	}
}
function fi(e) {
	let t = ui.get(e);
	t && (t.flags |= 8, ui.delete(e));
}
Ct().requestIdleCallback, Ct().cancelIdleCallback;
var pi = (e) => !!e.type.__asyncLoader, mi = (e) => e.type.__isKeepAlive;
function hi(e, t) {
	_i(e, "a", t);
}
function gi(e, t) {
	_i(e, "da", t);
}
function _i(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (yi(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) mi(e.parent.vnode) && vi(r, t, n, e), e = e.parent;
	}
}
function vi(e, t, n, r) {
	let i = yi(t, e, r, !0), a = yi("um", () => Qe(r[t], i), n);
	a.flags = 16;
}
function yi(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			an();
			let i = Do(n), a = xr(t, n, e, r);
			return i(), on(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var bi = (e) => (t, n = Q) => {
	Ao && e !== "sp" || yi(e, (...e) => t(...e), n);
}, xi = bi("bm"), Si = bi("m"), Ci = bi("bu"), wi = bi("u"), Ti = bi("bum"), Ei = bi("um"), Di = bi("sp"), Oi = bi("rtg"), ki = bi("rtc");
function Ai(e, t = Q) {
	yi("ec", e, t);
}
var ji = "components", Mi = /* @__PURE__ */ Symbol.for("v-ndc");
function Ni(e) {
	return k(e) ? Pi(ji, e, !1) || e : e || Mi;
}
function Pi(e, t, n = !0, r = !1) {
	let i = Vr || Q;
	if (i) {
		let n = i.type;
		if (e === ji) {
			let e = zo(n, !1);
			if (e && (e === t || e === j(t) || e === gt(j(t)))) return n;
		}
		let a = Fi(i[e] || n[e], t) || Fi(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Fi(e, t) {
	return e && (e[t] || e[j(t)] || e[gt(j(t))]);
}
function Ii(e, t, n, r) {
	let i, a = n && n[r], o = D(e);
	if (o || k(e)) {
		let n = o && /* @__PURE__ */ tr(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ R(e), s = /* @__PURE__ */ nr(e), e = vn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? ar(B(e[n])) : B(e[n]) : e[n], n, void 0, a && a[n]);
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
var Li = (e) => e ? ko(e) ? Ro(e) : Li(e.parent) : null, Ri = /* @__PURE__ */ T(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Li(e.parent),
	$root: (e) => Li(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => qi(e),
	$forceUpdate: (e) => e.f ||= () => {
		Mr(e.update);
	},
	$nextTick: (e) => e.n ||= Ar.bind(e.proxy),
	$watch: (e) => Qr.bind(e)
}), zi = (e, t) => e !== w && !e.__isScriptSetup && E(e, t), Bi = {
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
			else if (zi(r, t)) return o[t] = 1, r[t];
			else if (i !== w && E(i, t)) return o[t] = 2, i[t];
			else if (E(a, t)) return o[t] = 3, a[t];
			else if (n !== w && E(n, t)) return o[t] = 4, n[t];
			else Hi && (o[t] = 0);
		}
		let l = Ri[t], u, d;
		if (l) return t === "$attrs" && L(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== w && E(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, E(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return zi(i, t) ? (i[t] = n, !0) : r !== w && E(r, t) ? (r[t] = n, !0) : E(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== w && s[0] !== "$" && E(e, s) || zi(t, s) || E(a, s) || E(r, s) || E(Ri, s) || E(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? E(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Vi(e) {
	return D(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Hi = !0;
function Ui(e) {
	let t = qi(e), n = e.proxy, r = e.ctx;
	Hi = !1, t.beforeCreate && Gi(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: ee, render: te, renderTracked: ne, renderTriggered: re, errorCaptured: b, serverPrefetch: ie, expose: ae, inheritAttrs: oe, components: se, directives: ce, filters: le } = t;
	if (l && Wi(l, r, null), o) for (let e in o) {
		let t = o[e];
		O(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		A(t) && (e.data = /* @__PURE__ */ Zn(t));
	}
	if (Hi = !0, a) for (let e in a) {
		let t = a[e], i = $({
			get: O(t) ? t.bind(n, n) : O(t.get) ? t.get.bind(n, n) : Je,
			set: !O(t) && O(t.set) ? t.set.bind(n) : Je
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) Ki(s[e], r, n, e);
	if (c) {
		let e = O(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Kr(t, e[t]);
		});
	}
	u && Gi(u, e, "c");
	function x(e, t) {
		D(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (x(xi, d), x(Si, f), x(Ci, p), x(wi, m), x(hi, h), x(gi, g), x(Ai, b), x(ki, ne), x(Oi, re), x(Ti, v), x(Ei, ee), x(Di, ie), D(ae)) {
		if (ae.length) {
			let t = e.exposed ||= {};
			ae.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	te && e.render === Je && (e.render = te), oe != null && (e.inheritAttrs = oe), se && (e.components = se), ce && (e.directives = ce), ie && ci(e);
}
function Wi(e, t, n = Je) {
	D(e) && (e = Qi(e));
	for (let n in e) {
		let r = e[n], i;
		i = A(r) ? "default" in r ? qr(r.from || n, r.default, !0) : qr(r.from || n) : qr(r), /* @__PURE__ */ V(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Gi(e, t, n) {
	xr(D(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ki(e, t, n, r) {
	let i = r.includes(".") ? $r(n, r) : () => n[r];
	if (k(e)) {
		let n = t[e];
		O(n) && Xr(i, n);
	} else if (O(e)) Xr(i, e.bind(n));
	else if (A(e)) {
		if (D(e)) e.forEach((e) => Ki(e, t, n, r));
		else {
			let r = O(e.handler) ? e.handler.bind(n) : t[e.handler];
			O(r) && Xr(i, r, e);
		}
	}
}
function qi(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Ji(c, e, o, !0)), Ji(c, t, o)), A(t) && a.set(t, c), c;
}
function Ji(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Ji(e, a, n, !0), i && i.forEach((t) => Ji(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Yi[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Yi = {
	data: Xi,
	props: ea,
	emits: ea,
	methods: $i,
	computed: $i,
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
	components: $i,
	directives: $i,
	watch: ta,
	provide: Xi,
	inject: Zi
};
function Xi(e, t) {
	return t ? e ? function() {
		return T(O(e) ? e.call(this, this) : e, O(t) ? t.call(this, this) : t);
	} : t : e;
}
function Zi(e, t) {
	return $i(Qi(e), Qi(t));
}
function Qi(e) {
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
function $i(e, t) {
	return e ? T(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ea(e, t) {
	return e ? D(e) && D(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : T(/* @__PURE__ */ Object.create(null), Vi(e), Vi(t ?? {})) : t;
}
function ta(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = T(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = W(e[r], t[r]);
	return n;
}
function na() {
	return {
		app: null,
		config: {
			isNativeTag: Ye,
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
var ra = 0;
function ia(e, t) {
	return function(n, r = null) {
		O(n) || (n = T({}, n)), r != null && !A(r) && (r = null);
		let i = na(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: ra++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Vo,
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
					let u = c._ceVNode || lo(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Ro(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (xr(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = aa;
				aa = c;
				try {
					return e();
				} finally {
					aa = t;
				}
			}
		};
		return c;
	};
}
var aa = null, oa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${j(t)}Modifiers`] || e[`${ht(t)}Modifiers`];
function sa(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || w, i = n, a = t.startsWith("update:"), o = a && oa(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => k(e) ? e.trim() : e)), o.number && (i = i.map(xt)));
	let s, c = r[s = _t(t)] || r[s = _t(j(t))];
	!c && a && (c = r[s = _t(ht(t))]), c && xr(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, xr(l, e, 6, i);
	}
}
var ca = /* @__PURE__ */ new WeakMap();
function la(e, t, n = !1) {
	let r = n ? ca : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!O(e)) {
		let r = (e) => {
			let n = la(e, t, !0);
			n && (s = !0, T(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (A(e) && r.set(e, null), null) : (D(a) ? a.forEach((e) => o[e] = null) : T(o, a), A(e) && r.set(e, o), o);
}
function ua(e, t) {
	return !e || !Xe(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), E(e, t[0].toLowerCase() + t.slice(1)) || E(e, ht(t)) || E(e, t));
}
function da(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Ur(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = ho(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = ho(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : pa(s);
		}
	} catch (t) {
		$a.length = 0, Sr(t, e, 1), _ = lo(Za);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(Ze) && (v = ma(v, a)), y = po(y, v, !1, !0));
	}
	return n.dirs && (y = po(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && ai(ti(y.type) && ii(y) || y, n.transition), _ = y, Ur(g), _;
}
function fa(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (ao(r)) {
			if (r.type !== Za || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var pa = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Xe(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ma = (e, t) => {
	let n = {};
	for (let r in e) Ze(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function ha(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ga(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (_a(o, r, n) && !ua(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ga(r, o, l) : !!o;
	return !1;
}
function ga(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!E(e, a) || _a(t, e, a) && !ua(n, a)) return !0;
	}
	return !1;
}
function _a(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && A(r) && A(i) ? !It(r, i) : r !== i;
}
function va({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ya = {}, ba = () => Object.create(ya), xa = (e) => Object.getPrototypeOf(e) === ya;
function Sa(e, t, n, r = !1) {
	let i = {}, a = ba();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), wa(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Qn(i) : e.type.props ? i : a, e.attrs = a;
}
function Ca(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ z(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ua(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (E(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = j(o);
						i[t] = Ta(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		wa(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (E(t, a) || (r = ht(a)) !== a && E(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Ta(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && E(t, e) || (delete a[e], l = !0);
	}
	l && gn(e.attrs, "set", "");
}
function wa(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (ut(c)) continue;
		let l = t[c], u;
		i && E(i, u = j(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : ua(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ z(n), r = s || w;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Ta(i, t, s, r[s], e, !E(r, s));
		}
	}
	return o;
}
function Ta(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = E(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && O(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Do(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === ht(n)) && (r = !0));
	}
	return r;
}
var Ea = /* @__PURE__ */ new WeakMap();
function Da(e, t, n = !1) {
	let r = n ? Ea : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!O(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Da(e, t, !0);
			T(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return A(e) && r.set(e, qe), qe;
	if (D(a)) for (let e = 0; e < a.length; e++) {
		let t = j(a[e]);
		Oa(t) && (o[t] = w);
	}
	else if (a) for (let e in a) {
		let t = j(e);
		if (Oa(t)) {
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
function Oa(e) {
	return e[0] !== "$" && !ut(e);
}
var ka = (e) => e === "_" || e === "_ctx" || e === "$stable", Aa = (e) => D(e) ? e.map(ho) : [ho(e)], ja = (e, t, n) => {
	if (t._n) return t;
	let r = Wr((...e) => Aa(t(...e)), n);
	return r._c = !1, r;
}, Ma = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (ka(n)) continue;
		let i = e[n];
		if (O(i)) t[n] = ja(n, i, r);
		else if (i != null) {
			let e = Aa(i);
			t[n] = () => e;
		}
	}
}, Na = (e, t) => {
	let n = Aa(t);
	e.slots.default = () => n;
}, Pa = (e, t, n) => {
	for (let r in t) (n || !ka(r)) && (e[r] = t[r]);
}, Fa = (e, t, n) => {
	let r = e.slots = ba();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Pa(r, t, n), n && bt(r, "_", e, !0)) : Ma(t, r);
	} else t && Na(e, t);
}, Ia = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = w;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : Pa(i, t, n) : (a = !t.$stable, Ma(t, i)), o = t;
	} else t && (Na(e, t), o = { default: 1 });
	if (a) for (let e in i) !ka(e) && o[e] == null && delete i[e];
}, G = Ya;
function La(e) {
	return Ra(e);
}
function Ra(e, t) {
	let n = Ct();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = Je, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !oo(e, t) && (r = be(e), S(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === qe && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Xa:
				g(e, t, n, r);
				break;
			case Za:
				_(e, t, n, r);
				break;
			case Qa:
				e ?? v(t, n, r, o);
				break;
			case K:
				se(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? te(e, t, n, r, i, a, o, s, c) : d & 6 ? ce(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, Se);
		}
		u != null && i ? di(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && di(e.ref, null, a, e, !0);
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
				n && n._beginPatch(), ie(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ne = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && b(e.children, f, null, i, s, za(e, c), l, d), _ && Gr(e, null, i, "created"), re(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !ut(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && yo(p, i, e);
		}
		_ && Gr(e, null, i, "beforeMount");
		let v = Va(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[Ja] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && G(() => {
			try {
				p && yo(p, i, e), v && g.enter(f), _ && Gr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, re = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || qa(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, b = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? go(e[l]) : ho(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ie = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || w, m = t.props || w, h;
		if (n && Ba(n, !1), (h = m.onVnodeBeforeUpdate) && yo(h, n, t, e), f && Gr(t, e, n, "beforeUpdate"), n && Ba(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? ae(e.dynamicChildren, d, c, n, r, za(t, i), o) : s || fe(e, t, c, null, n, r, za(t, i), o, !1), l > 0) {
			if (l & 16) oe(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && oe(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && G(() => {
			h && yo(h, n, t, e), f && Gr(t, e, n, "updated");
		}, r);
	}, ae = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Ka(c), f = u && (c.type === K || !oo(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, oe = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== w) for (let o in t) !ut(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (ut(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, se = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), b(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ae(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && Ha(e, t, !0)) : fe(e, t, n, f, a, o, c, l, u);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : x(e, t, c);
	}, le = (e, t, n, r, i, a, o) => {
		let s = e.component = Co(e, r, i);
		if (mi(e) && (s.ctx.renderer = Se), jo(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ue, o, a), !e.el) {
				let r = s.subTree = lo(Za);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ue(s, e, t, n, i, a, o);
	}, x = (e, t, n) => {
		let r = t.component = e.component;
		if (ha(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, de(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ue = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Wa(e);
					if (n) {
						t && (t.el = c.el, de(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? G(t, i) : l());
							};
							t.flags = 48, G(t, i);
						});
						return;
					}
				}
				let u = t, f;
				Ba(e, !1), t ? (t.el = c.el, de(e, t, o)) : t = c, n && yt(n), (f = t.props && t.props.onVnodeBeforeUpdate) && yo(f, s, t, c), Ba(e, !0);
				let p = da(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || Ka(m)), be(m), e, i, a), t.el = p.el, u === null && va(e, p.el), r && G(r, i), (f = t.props && t.props.onVnodeUpdated) && G(() => yo(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = pi(t);
				if (Ba(e, !1), l && yt(l), !m && (o = c && c.onVnodeBeforeMount) && yo(o, d, t), Ba(e, !0), s && C) {
					let t = () => {
						e.subTree = da(e), C(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = da(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && G(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					G(() => yo(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && pi(d.vnode) && d.vnode.shapeFlag & 256) && e.a && G(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Wt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Mr(u), Ba(e, !0), l();
	}, de = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ca(e, t.props, r, n), Ia(e, t.children, n), an(), Fr(e), on();
	}, fe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				me(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				pe(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && ye(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? me(l, f, n, r, i, a, o, s, c) : ye(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && b(f, n, r, i, a, o, s, c));
	}, pe = (e, t, n, r, i, a, o, s, c) => {
		e ||= qe, t ||= qe;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? go(t[f]) : ho(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? ye(e, i, a, !0, !1, d) : b(t, n, r, i, a, o, s, c, d);
	}, me = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? go(t[l]) : ho(t[l]);
			if (oo(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? go(t[f]) : ho(t[f]);
			if (oo(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? go(t[l]) : ho(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) S(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? go(t[l]) : ho(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, ee = !1, te = 0, ne = Array(y);
			for (l = 0; l < y; l++) ne[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					S(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (ne[_ - m] === 0 && oo(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? S(r, i, a, !0) : (ne[u - m] = l + 1, u >= te ? te = u : ee = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let re = ee ? Ua(ne) : qe;
			for (_ = re.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Ka(f) : r;
				ne[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : ee && (_ < 0 || l !== re[_] ? he(d, n, p, 2) : _--);
			}
		}
	}, he = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) he(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, Se);
		else if (c === K) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) he(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Qa) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[ni] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), G(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[ni];
					s._isLeaving && s[ni](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, S = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (an(), di(s, null, n, e, !0), on()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !pi(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && yo(_, t, e), u & 6) ve(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Gr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Se, r) : l && !l.hasOnce && (a !== K || d > 0 && d & 64) ? ye(l, t, n, !1, !0) : (a === K && d & 384 || !i && u & 16) && ye(c, t, n), r && ge(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && G(() => {
			_ && yo(_, t, e), h && Gr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ge = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === K;
		if (o && !a) {
			_e(n, r);
			return;
		}
		if (t === Qa) {
			ee(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? oi(e) : e, c = () => {
			o ? d(n) && _e(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, _e = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, ve = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ga(c), Ga(l), r && yt(r), i.stop(), a ? (a.flags |= 8, S(o, e, t, n)) : o && (o.transition = e.vnode.transition, S(o, e, t, n)), s && G(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, G(u, t);
	}, ye = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) S(e[o], t, n, r, i);
	}, be = (e) => {
		if (e.shapeFlag & 6) return be(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[ei];
		return n ? f(n) : t;
	}, xe = (e, t, n) => {
		Rr(() => {
			e == null ? t._vnode && S(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : So());
	}, Se = {
		p: h,
		um: S,
		m: he,
		r: ge,
		mt: le,
		mc: b,
		pc: fe,
		pbc: ae,
		n: be,
		o: e
	}, Ce, C;
	return t && ([Ce, C] = t(Se)), {
		render: xe,
		hydrate: Ce,
		createApp: ia(xe, Ce)
	};
}
function za({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ba({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Va(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ha(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (D(r) && D(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = go(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Ha(t, a)), a.type === Xa && (a.patchFlag === -1 && (a = i[e] = go(a)), a.el = t.el), a.type === Za && !a.el && (a.el = t.el);
	}
}
function Ua(e) {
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
function Wa(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Wa(t);
}
function Ga(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ka(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Ka(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Ka(n.activeBranch) : null;
}
var qa = (e) => e.__isSuspense, Ja = /* @__PURE__ */ Symbol("_deferredEnter");
function Ya(e, t) {
	t && t.pendingBranch ? D(e) ? t.effects.push(...e) : t.effects.push(e) : Pr(e);
}
var K = /* @__PURE__ */ Symbol.for("v-fgt"), Xa = /* @__PURE__ */ Symbol.for("v-txt"), Za = /* @__PURE__ */ Symbol.for("v-cmt"), Qa = /* @__PURE__ */ Symbol.for("v-stc"), $a = [], q = null;
function J(e = !1) {
	$a.push(q = e ? null : []);
}
function eo() {
	$a.pop(), q = $a[$a.length - 1] || null;
}
var to = 1;
function no(e, t = !1) {
	to += e, e < 0 && q && t && (q.hasOnce = !0);
}
function ro(e) {
	return e.dynamicChildren = to > 0 ? q || qe : null, eo(), to > 0 && q && q.push(e), e;
}
function Y(e, t, n, r, i, a) {
	return ro(X(e, t, n, r, i, a, !0));
}
function io(e, t, n, r, i) {
	return ro(lo(e, t, n, r, i, !0));
}
function ao(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function oo(e, t) {
	return e.type === t.type && e.key === t.key;
}
var so = ({ key: e }) => e ?? null, co = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : k(e) || /* @__PURE__ */ V(e) || O(e) ? {
	i: Vr,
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
		key: t && so(t),
		ref: t && co(t),
		scopeId: Hr,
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
		ctx: Vr
	};
	return s ? (_o(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= k(n) ? 8 : 16), to > 0 && !o && q && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && q.push(c), c;
}
var lo = uo;
function uo(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Mi || (e = Za), ao(e)) {
		let r = po(e, t, !0);
		return n && _o(r, n), to > 0 && !a && q && (r.shapeFlag & 6 ? q[q.indexOf(e)] = r : q.push(r)), r.patchFlag = -2, r;
	}
	if (Bo(e) && (e = e.__vccOpts), t) {
		t = fo(t);
		let { class: e, style: n } = t;
		e && !k(e) && (t.class = M(e)), A(n) && (/* @__PURE__ */ rr(n) && !D(n) && (n = T({}, n)), t.style = wt(n));
	}
	let o = k(e) ? 1 : qa(e) ? 128 : ti(e) ? 64 : A(e) ? 4 : O(e) ? 2 : 0;
	return X(e, t, n, r, i, o, a, !0);
}
function fo(e) {
	return e ? /* @__PURE__ */ rr(e) ? T({}, e) : xa(e) ? T({}, e[Fo] || e) : e : null;
}
function po(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? vo(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && so(l),
		ref: t && t.ref ? n && a ? D(a) ? a.concat(co(t)) : [a, co(t)] : co(t) : a,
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
		ssContent: e.ssContent && po(e.ssContent),
		ssFallback: e.ssFallback && po(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && ai(u, c.clone(u)), u;
}
function mo(e = " ", t = 0) {
	return lo(Xa, null, e, t);
}
function Z(e = "", t = !1) {
	return t ? (J(), io(Za, null, e)) : lo(Za, null, e);
}
function ho(e) {
	return e == null || typeof e == "boolean" ? lo(Za) : D(e) ? lo(K, null, e.slice()) : ao(e) ? go(e) : lo(Xa, null, String(e));
}
function go(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : po(e);
}
function _o(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (D(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), _o(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !xa(t) ? t._ctx = Vr : r === 3 && Vr && (Vr.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (O(t)) {
		if (r & 65) {
			_o(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Vr
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [mo(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function vo(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = M([t.class, r.class]));
		else if (e === "style") t.style = wt([t.style, r.style]);
		else if (Xe(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(D(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !Ze(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function yo(e, t, n, r = null) {
	xr(e, t, 7, [n, r]);
}
var bo = /* @__PURE__ */ na(), xo = 0;
function So() {
	return xo;
}
function Co(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || bo, a = {
		uid: xo++,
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
		propsOptions: Da(r, i),
		emitsOptions: la(r, i),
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = sa.bind(null, a), e.ce && e.ce(a), a;
}
var Q = null, wo = () => Q || Vr, To, Eo;
{
	let e = Ct(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	To = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), Eo = t("__VUE_SSR_SETTERS__", (e) => Ao = e);
}
var Do = (e) => {
	let t = Q;
	return To(e), e.scope.on(), () => {
		e.scope.off(), To(t);
	};
}, Oo = () => {
	Q && Q.scope.off(), To(null);
};
function ko(e) {
	return e.vnode.shapeFlag & 4;
}
var Ao = !1;
function jo(e, t = !1, n = !1) {
	t && Eo(t);
	let { props: r, children: i } = e.vnode, a = ko(e);
	Sa(e, r, a, t), Fa(e, i, n || t);
	let o = a ? Mo(e, t) : void 0;
	return t && Eo(!1), o;
}
function Mo(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Bi);
	let { setup: r } = n;
	if (r) {
		an();
		let n = e.setupContext = r.length > 1 ? Lo(e) : null, i = Do(e), a = br(r, e, 0, [e.props, n]), o = it(a);
		if (on(), i(), (o || e.sp) && !pi(e) && ci(e), o) {
			if (a.then(Oo, Oo), t) return a.then((n) => {
				Eo(!0);
				try {
					No(e, n, t);
				} finally {
					Eo(!1);
				}
			}).catch((t) => {
				Sr(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else No(e, a, t);
	} else Po(e, t);
}
function No(e, t, n) {
	O(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : A(t) && (e.setupState = dr(t)), Po(e, n);
}
function Po(e, t, n) {
	let r = e.type;
	e.render ||= r.render || Je;
	{
		let t = Do(e);
		an();
		try {
			Ui(e);
		} finally {
			on(), t();
		}
	}
}
var Fo = /* @__PURE__ */ Symbol(), Io = { get(e, t) {
	return L(e, "get", ""), t === Fo ? e : e[t];
} };
function Lo(e) {
	return {
		attrs: new Proxy(e.attrs, Io),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ro(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(dr(ir(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Ri) return Ri[n](e);
		},
		has(e, t) {
			return t in e || t in Ri;
		}
	}) : e.proxy;
}
function zo(e, t = !0) {
	return O(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Bo(e) {
	return O(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ pr(e, t, Ao), Vo = "3.5.46", Ho = void 0, Uo = typeof window < "u" && window.trustedTypes;
if (Uo) try {
	Ho = /* @__PURE__ */ Uo.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Wo = Ho ? (e) => Ho.createHTML(e) : (e) => e, Go = "http://www.w3.org/2000/svg", Ko = "http://www.w3.org/1998/Math/MathML", qo = typeof document < "u" ? document : null, Jo = qo && /* @__PURE__ */ qo.createElement("template"), Yo = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? qo.createElementNS(Go, e) : t === "mathml" ? qo.createElementNS(Ko, e) : n ? qo.createElement(e, { is: n }) : qo.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => qo.createTextNode(e),
	createComment: (e) => qo.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => qo.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Jo.innerHTML = Wo(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Jo.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Xo = /* @__PURE__ */ Symbol("_vtc");
function Zo(e, t, n) {
	let r = e[Xo];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Qo = /* @__PURE__ */ Symbol("_vod"), $o = /* @__PURE__ */ Symbol("_vsh"), es = /* @__PURE__ */ Symbol(""), ts = /(?:^|;)\s*display\s*:/;
function ns(e, t, n) {
	let r = e.style, i = k(n), a = !1;
	if (n && !i) {
		if (t) {
			if (k(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? is(r, t, "");
			}
			else for (let e in t) n[e] ?? is(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? is(r, i, "") : cs(e, i, !k(t) && t ? t[i] : void 0, o) || is(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[es];
			e && (n += ";" + e), r.cssText = n, a = ts.test(n);
		}
	} else t && e.removeAttribute("style");
	Qo in e && (i && t === n || (e[Qo] = a ? r.display : ""), e[$o] && (r.display = "none"));
}
var rs = /\s*!important$/;
function is(e, t, n) {
	if (D(n)) n.forEach((n) => is(e, t, n));
	else if (n ??= "", t.startsWith("--")) rs.test(n) ? e.setProperty(t, n.replace(rs, ""), "important") : e.setProperty(t, n);
	else {
		let r = ss(e, t);
		rs.test(n) ? e.setProperty(ht(r), n.replace(rs, ""), "important") : e[r] = n;
	}
}
var as = [
	"Webkit",
	"Moz",
	"ms"
], os = {};
function ss(e, t) {
	let n = os[t];
	if (n) return n;
	let r = j(t);
	if (r !== "filter" && r in e) return os[t] = r;
	r = gt(r);
	for (let n = 0; n < as.length; n++) {
		let i = as[n] + r;
		if (i in e) return os[t] = i;
	}
	return t;
}
function cs(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && k(r) && n === r;
}
var ls = "http://www.w3.org/1999/xlink";
function us(e, t, n, r, i, a = At(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ls, t.slice(6, t.length)) : e.setAttributeNS(ls, t, n) : n == null || a && !jt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : rt(n) ? String(n) : n);
}
function ds(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Wo(n) : n);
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
function fs(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ps(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var ms = /* @__PURE__ */ Symbol("_vei");
function hs(e, t, n, r, i = null) {
	let a = e[ms] || (e[ms] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = vs(t);
		r ? fs(e, n, a[t] = Ss(r, i), s) : o && (ps(e, n, o, s), a[t] = void 0);
	}
}
var gs = /(Once|Passive|Capture)$/, _s = /^on:?(?:Once|Passive|Capture)$/;
function vs(e) {
	let t, n;
	for (; (n = e.match(gs)) && !_s.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : ht(e.slice(2)), t];
}
var ys = 0, bs = /* @__PURE__ */ Promise.resolve(), xs = () => ys ||= (bs.then(() => ys = 0), Date.now());
function Ss(e, t) {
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
				e && xr(e, t, 5, a);
			}
		} else xr(r, t, 5, [e]);
	};
	return n.value = e, n.attached = xs(), n;
}
var Cs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ws = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Zo(e, r, o) : t === "style" ? ns(e, n, r) : Xe(t) ? Ze(t) || hs(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ts(e, t, r, o)) ? (ds(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || us(e, t, r, o, a, t !== "value")) : e._isVueCE && (Es(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !k(r))) ? ds(e, j(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), us(e, t, r, o));
};
function Ts(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Cs(t) && O(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Cs(t) && k(n) ? !1 : t in e;
}
function Es(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = j(t);
	return Array.isArray(n) ? n.some((e) => j(e) === r) : Object.keys(n).some((e) => j(e) === r);
}
var Ds = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Os = {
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
	exact: (e, t) => Ds.some((n) => e[`${n}Key`] && !t.includes(n))
}, ks = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Os[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, As = /* @__PURE__ */ T({ patchProp: ws }, Yo), js;
function Ms() {
	return js ||= La(As);
}
var Ns = ((...e) => {
	let t = Ms().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Fs(e);
		if (!r) return;
		let i = t._component;
		O(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Ps(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Ps(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Fs(e) {
	return k(e) ? document.querySelector(e) : e;
}
// src/assets/match.ts
function Is(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function Ls(e, t, n, r) {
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
function Rs(e, t, n, r, i = "") {
	let a = Is(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = Ls(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = Ls(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function zs(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = xe(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function Bs(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function Vs(e, t, n) {
	let r = Bs(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = zs(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = zs(r.weathers, n.weather, t.weatherGroups);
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
function Hs(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Us() {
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
			let e = Rs(i.library, a, t, n, r);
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
			let e = Vs(r.library, n, t);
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
var Ws = "ST-GaL", Gs = 1, Ks = 0, qs = 40, Js = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Ys(e) {
	return e.length > qs ? `${e.slice(0, qs).join("、")}等` : e.join("、");
}
function Xs(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Ys(o)}）`), i.length && (s += `：表情 ${Ys(i)}`), a.length && (s += `；服装 ${Ys(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Ys(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Ys(n)}`), r.join("\n");
}
function Zs(e) {
	let t = Xs(e);
	return t ? `${Js}\n${t}` : Js;
}
function Qs(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? Zs(n) : "";
	r.setExtensionPrompt(Ws, i, Gs, t.prompt.depth, !1, Ks);
}
// src/prompt/sync.ts
async function $s(e, t) {
	let n = [];
	for (let t of Hs(e)) try {
		let e = await ze(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	Qs(e, t, n);
}
function ec(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void $s(e, t)), $s(e, t);
}
// src/ui/theme-panel.ts
function tc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function nc(e) {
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${tc(n.customCss)}</textarea>
        </details>
    `;
}
function rc(e, n, r) {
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
async function ic(e, t) {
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
function ac(e, t) {
	let n = Promise.resolve(), r = 0;
	function i(i) {
		r++;
		let a = async () => {
			if (i.signal?.aborted) throw new f("aborted", "已取消");
			let n = await ic(e, t()), r = i.seed ?? p();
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
function oc() {
	let e = globalThis.xiaobaixDraw;
	return e && typeof e.generate == "function" ? e : null;
}
var sc = {
	disabled: "unavailable",
	not_configured: "unavailable",
	aborted: "aborted",
	invalid_result: "invalid_result",
	provider_error: "provider"
};
function cc() {
	return {
		id: "xiaobaix",
		label: "小白X",
		async status() {
			let e = oc();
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
			let t = oc();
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
				throw new f(sc[t.code ?? ""] ?? "provider", `小白X：${t.message ?? String(e)}`);
			}
		}
	};
}
// src/draw/runtime.ts
var lc = [], uc = null;
function dc(e) {
	return lc = [cc(), ee(() => e.draw.nai)], uc = ac(lc, () => e.draw.channel), uc;
}
function fc() {
	return lc;
}
function pc() {
	if (!uc) throw Error("出图服务未初始化");
	return uc;
}
async function mc(e, t, n, r = {}) {
	let i = {
		...n,
		width: n.width ?? t.draw.width,
		height: n.height ?? t.draw.height
	}, a = await pc().generate(i), o = e.ctx(), s = r.chatScoped === !1 ? "" : String(o.getCurrentChatId?.() ?? o.chatId ?? ""), c = {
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
function hc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function gc(e) {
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
                <input type="text" class="text_pole" data-stgal-draw="nai.endpoint" value="${hc(t.nai.endpoint)}" placeholder="https://image.novelai.net"></div>
            <div class="stgal-settings-row"><span>密钥</span>
                <input type="password" class="text_pole" autocomplete="off" data-stgal-draw="nai.key" value="${hc(t.nai.key)}" placeholder="pst-… / nai_…"></div>
            <div class="stgal-settings-row"><span>模型</span>
                <input type="text" class="text_pole" data-stgal-draw="nai.model" value="${hc(t.nai.model)}"></div>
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
            <input type="text" class="text_pole" data-stgal-cg="negativePrompt" value="${hc(e.cg.negativePrompt)}"></div>
        <small>插图提示词由当前连接的模型根据前后剧情写出；也可在阅读器插图位点「生成插图」。</small>
    `;
}
function _c(e, t, n) {
	let r = (t) => e.querySelector(`[data-stgal-draw="${t}"]`), i = e.querySelector("[data-stgal-draw-out=\"status\"]"), a = e.querySelector("[data-stgal-draw-out=\"result\"]");
	async function o() {
		let e = [];
		for (let t of fc()) {
			let n = await t.status();
			e.push(`${t.label}：${n.ok ? "可用" : hc(n.reason ?? "不可用")}`);
		}
		i.innerHTML = `<small data-stgal-draw-status>${e.join(" · ")}</small>`;
	}
	let s = () => {
		n.draw = b({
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
			let r = await mc(t, n, {
				prompt: e,
				negativePrompt: "lowres, bad anatomy, bad hands"
			}, { chatScoped: !1 });
			c && URL.revokeObjectURL(c), l && Ge(l), c = URL.createObjectURL(r.blob), l = r.id, a.innerHTML = `
                <small data-stgal-draw-state="done">完成：${r.channel} · 种子 ${r.seed} · ${r.width}×${r.height} · ${((Date.now() - i) / 1e3).toFixed(1)}s</small>
                <img class="stgal-draw-preview" src="${c}" alt="测试出图" data-stgal-draw-id="${r.id}">`;
		} catch (e) {
			a.innerHTML = `<small data-stgal-draw-state="error">失败：${hc(e.message)}</small>`;
		} finally {
			u.disabled = !1;
		}
	}), o();
	let d = (t) => e.querySelector(`[data-stgal-cg="${t}"]`), f = () => {
		n.cg = b({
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
// src/ui/settings-panel.ts
var vc = "stgal-settings-panel";
function yc(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function bc(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function xc(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Sc(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(vc)) return;
	let i = document.createElement("div");
	i.id = vc, i.innerHTML = `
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
                <div data-stgal="theme">${nc(t)}</div>
                <hr>
                <div data-stgal="draw">${gc(t)}</div>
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
		t.entry.wand = n.target.checked, S(t), x(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, x(e), $s(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), x(e), $s(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), rc(a("theme"), e, t), _c(a("draw"), e, t), a("export-settings").addEventListener("click", () => {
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
			Cc(e, t, a.settings), xc("success", "设置已导入。"), i.remove(), Sc(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			xc("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				xc("success", `已导入角色卡「${await wc(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				xc("error", `导入失败：${e.message}`);
			}
			await l(), $s(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await Ve(i), await l(), $s(e, t));
	});
	async function l() {
		try {
			let e = await Be();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${yc(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${bc(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${yc(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${yc(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l();
}
function Cc(e, t, n) {
	Object.assign(t, b(n)), x(e), l(t.theme), S(t), $s(e, t);
}
async function wc(e) {
	let t = ke(new Uint8Array(await e.arrayBuffer()));
	return await Re(t), t.characterName;
}
// src/host/chat.ts
function Tc(e, t) {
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
async function Ec(e) {
	let t = e.ctx().chat;
	return e.kind === "tauritavern" && t.some((e) => e == null) ? Dc(e, t.length) : t.map((e, t) => Tc(e, t));
}
async function Dc(e, t) {
	let n = e.tt?.api?.chat;
	if (!n) return e.ctx().chat.map((e, t) => Tc(e, t));
	let r = n.current.handle(), i = Array(t), a = await r.history.tail({ limit: 200 });
	for (; a.messages.forEach((e, t) => {
		let n = a.startIndex + t;
		i[n] = Tc(e, n);
	}), a.hasMoreBefore;) a = await r.history.before(a, { limit: 200 });
	for (let e = 0; e < i.length; e++) i[e] || (i[e] = Tc(null, e));
	return i;
}
// src/parse/directive-tags.ts
var Oc = [
	"scene",
	"char",
	"thought",
	"img"
], kc = /* @__PURE__ */ new Set(), Ac = "[\\[［【]", jc = "[:：]", Mc = `${Ac}\\s*igs\\s*-?\\s*`;
function Nc(e) {
	return RegExp(`${Mc}(${e})\\s*${jc}([^\\]］】\\n]*)[\\]］】]?`, "gi");
}
function Pc(e) {
	let t = String(e ?? ""), n = [], r = Nc([...Oc, ...kc].join("|")), i = 0, a;
	for (; a = r.exec(t);) {
		Rc(n, t.slice(i, a.index)), i = r.lastIndex;
		let e = (a[1] ?? "").toLowerCase(), o = (a[2] ?? "").trim();
		if (!kc.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", r = ""] = Ic(o);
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
				let t = Lc(o);
				t ? n.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : Rc(n, o);
				break;
			}
			case "img": o && n.push({
				kind: "image",
				ref: o
			});
		}
	}
	return Rc(n, t.slice(i)), n;
}
function Fc(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		events: Pc(r)
	};
}
function Ic(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function Lc(e) {
	let t = Ic(e);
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
function Rc(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
// src/stage/script.ts
var zc = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function Bc(e) {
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
function Vc(e) {
	return e.event.kind !== "scene";
}
function Hc(e, t) {
	let n = { ...zc }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Uc(n, r));
	}
	return n;
}
function Uc(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Wc(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && Vc(t)) return n;
	}
	return -1;
}
function Gc(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && Vc(t)) return n;
	}
	return -1;
}
function Kc(e) {
	return Gc(e, e.length);
}
// src/stage/slots.ts
function qc(e, t) {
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
function Jc(e) {
	let t = e.event;
	return t.kind === "say" ? `${t.character}：「${t.text}」` : t.kind === "thought" ? `${t.character}（心想）：${t.text}` : t.kind === "narration" ? t.text : "";
}
function Yc(e, t) {
	let n = e[t];
	if (!n || n.event.kind !== "image") throw Error("不是插图位");
	let r = n.floor, i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.index > t && n.floor !== r) break;
		let e = n.event;
		n.index <= t && n.floor >= r - 1 && (e.kind === "say" || e.kind === "thought") && o.set(e.character, e.mood || o.get(e.character) || ""), n.floor === r ? n.index < t ? i.push(Jc(n)) : n.index > t && a.push(Jc(n)) : n.floor === r - 1 && n.index < t && i.push(Jc(n));
	}
	return {
		before: i.filter(Boolean).join("\n"),
		after: a.filter(Boolean).join("\n"),
		scene: Hc(e, t),
		cast: [...o].map(([e, t]) => ({
			name: e,
			mood: t
		}))
	};
}
// src/cg/prompt-writer.ts
var Xc = "You write image-generation prompts for anime-style illustrations (NovelAI / Danbooru tags). Output ONE line of comma-separated English tags only: subject count (e.g. 1girl, 2girls), characters' appearance and expressions, action and pose, camera framing, location, time of day, lighting, weather. No sentences, no explanations, no quotes, no markdown. Do not invent characters not present. At most 60 tags.";
function Zc(e) {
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
function Qc(e) {
	let t = String(e ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/```[a-z]*\n?|```/gi, "").trim();
	t = (t.split(/\r?\n/).map((e) => e.trim()).find((e) => e.includes(",")) ?? t.split(/\r?\n/)[0] ?? "").replace(/^(prompt|tags)\s*[:：]\s*/i, "").replace(/^["'“”]+|["'“”]+$/g, "");
	let n = t.split(/[,，]/).map((e) => e.trim()).filter(Boolean);
	return [...new Set(n)].slice(0, 60).join(", ");
}
async function $c(e, t) {
	let n = e.ctx();
	if (typeof n.generateRaw != "function") throw Error("宿主不支持 generateRaw");
	let r = await n.generateRaw({
		systemPrompt: Xc,
		prompt: Zc(t),
		responseLength: 300
	}), i = Qc(String(r ?? ""));
	if (!i) throw Error("模型没有写出可用的插图标签");
	return i;
}
var el = (e, t) => `${e}:${t}`;
function tl() {
	return {
		version: 1,
		cg: {}
	};
}
function nl(e) {
	let t = tl(), n = e && typeof e == "object" ? e : {}, r = n.cg && typeof n.cg == "object" ? n.cg : {};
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
function rl(e, t, n, r, i = 400) {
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
function il(e) {
	let t = e.ctx().chatMetadata;
	return t.extensions && typeof t.extensions == "object" || (t.extensions = {}), t.extensions;
}
function al(e) {
	return nl(il(e).stgal);
}
async function ol(e, t, n) {
	let r = e.ctx();
	if (String(r.getCurrentChatId?.() ?? "") !== t) throw Error("聊天已切换，放弃写入");
	let i = al(e);
	n(i), il(e).stgal = i, await r.saveMetadata();
	let a = al(e);
	if (JSON.stringify(a) !== JSON.stringify(i)) throw Error("聊天状态保存后读回不一致");
	return a;
}
// src/cg/service.ts
var sl = /* @__PURE__ */ Zn(/* @__PURE__ */ new Map()), cl = /* @__PURE__ */ or(0), ll = /* @__PURE__ */ new Map(), ul = /* @__PURE__ */ new Set(), dl = (e) => `${el(e.floor, e.swipeId)}#${e.slot}`;
function fl(e) {
	return cl.value, ll.get(e) || (ul.has(e) || (ul.add(e), We(e).then((t) => {
		t && ll.set(e, URL.createObjectURL(t.blob)), ul.delete(e), cl.value++;
	})), null);
}
async function pl(e, t, n, r) {
	let i = dl(n), a = sl.get(i);
	if (a && a.state !== "error") return;
	let o = e.ctx(), s = String(o.getCurrentChatId?.() ?? "");
	try {
		sl.set(i, { state: "writing" });
		let a = await $c(e, r);
		sl.set(i, { state: "drawing" });
		let o = await mc(e, t, {
			prompt: a,
			negativePrompt: t.cg.negativePrompt,
			width: t.cg.width,
			height: t.cg.height
		}), c = [];
		await ol(e, s, (e) => {
			c = rl(e, el(n.floor, n.swipeId), n.slot, {
				imageId: o.id,
				prompt: a,
				seed: o.seed,
				width: o.width,
				height: o.height,
				createdAt: o.createdAt
			});
		}).catch(async (e) => {
			throw await Ge(o.id), e;
		});
		for (let e of c) Ge(e);
		sl.delete(i);
	} catch (e) {
		throw sl.set(i, {
			state: "error",
			message: e?.message ?? String(e)
		}), e;
	}
}
function ml(e, t) {
	return al(e).cg[el(t.floor, t.swipeId)]?.[t.slot] ?? null;
}
// src/ui/reader-store.ts
function hl(e, t) {
	let n = /* @__PURE__ */ sr([]), r = /* @__PURE__ */ or(-1), i = /* @__PURE__ */ or(t.layout), a = /* @__PURE__ */ or(!0), o = Us(), s = /* @__PURE__ */ sr(/* @__PURE__ */ new Map()), c = /* @__PURE__ */ or(0), l = $(() => r.value >= 0 ? n.value[r.value] ?? null : null), u = $(() => Hc(n.value, r.value)), d = $(() => Wc(n.value, r.value) < 0), f = $(() => Gc(n.value, r.value) < 0), p = $(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), m = $(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return qc(e).slots;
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
		let r = ml(e, n);
		return {
			target: n,
			url: r ? fl(r.imageId) : null,
			prompt: r?.prompt ?? "",
			job: sl.get(dl(n)) ?? null
		};
	}
	async function ee(r) {
		let i = v(r);
		if (i) try {
			await pl(e, t, i, Yc(n.value, r.index));
		} finally {
			c.value++;
		}
	}
	function te() {
		let e = Wc(n.value, r.value);
		e >= 0 && (r.value = e), a.value = Wc(n.value, r.value) < 0;
	}
	function ne() {
		let e = Gc(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function re() {
		r.value = Kc(n.value), a.value = !0;
	}
	function b(n) {
		i.value = n, t.layout = n, x(e);
	}
	async function ie() {
		await o.load(Hs(e));
		let t = await Ec(e);
		s.value = new Map(t.map((e) => [e.index, e.swipeId])), c.value++;
		let i = t.filter((e) => !e.isSystem).map((e) => Fc(e.index, e.name, e.isUser, e.text));
		n.value = Bc(i), (a.value || r.value >= n.value.length) && (r.value = Kc(n.value));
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
		setLayout: b,
		refresh: ie
	};
}
// src/host/events.ts
var gl = [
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
function _l(e, t, n = 250) {
	let { eventSource: r, eventTypes: i } = e.ctx(), a = null, o = !1, s = () => {
		a ? o = !0 : (t(), a = setTimeout(() => {
			a = null, o && (o = !1, s());
		}, n));
	}, c = [];
	for (let e of gl) {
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
var vl = ["data-stgal-cg-slot", "data-stgal-cg-state"], yl = ["src", "title"], bl = {
	key: 1,
	class: "stgal-cg-status"
}, xl = /* @__PURE__ */ si({
	__name: "CgSlot",
	props: {
		store: {},
		step: {},
		variant: {}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ or(""), r = $(() => t.store.cgView(t.step)), i = $(() => {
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
			class: M(["stgal-cg", `stgal-cg-${e.variant}`]),
			"data-stgal-cg-slot": r.value?.target.slot,
			"data-stgal-cg-state": i.value
		}, [r.value?.url ? (J(), Y("img", {
			key: 0,
			class: "stgal-cg-img",
			src: r.value.url,
			title: r.value.prompt,
			alt: "",
			draggable: "false"
		}, null, 8, yl)) : Z("", !0), i.value === "done" ? e.variant === "stage" ? (J(), Y("button", {
			key: 2,
			type: "button",
			class: "stgal-cg-regenerate",
			title: "重新生成",
			"data-stgal-cg-regenerate": "",
			onClick: ks(o, ["stop"])
		}, "↻")) : Z("", !0) : (J(), Y("div", bl, [X("span", null, N(a.value), 1), i.value === "empty" || i.value === "error" ? (J(), Y("button", {
			key: 0,
			type: "button",
			class: "stgal-cg-generate",
			"data-stgal-cg-generate": "",
			onClick: ks(o, ["stop"])
		}, N(i.value === "error" ? "重试" : "生成插图"), 1)) : Z("", !0)]))], 10, vl));
	}
}), Sl = {
	key: 1,
	class: "stgal-adv-scene"
}, Cl = { class: "stgal-adv-cast" }, wl = ["data-stgal-actor"], Tl = ["src", "alt"], El = { key: 1 }, Dl = {
	key: 0,
	class: "stgal-adv-name"
}, Ol = { class: "stgal-adv-text" }, kl = {
	key: 1,
	class: "stgal-adv-hint"
}, Al = /* @__PURE__ */ si({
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
				style: wt({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Z("", !0),
			l() ? (J(), Y("div", Sl, N(l()), 1)) : Z("", !0),
			X("div", Cl, [(J(), Y(K, null, Ii(["left", "right"], (t) => (J(), Y(K, { key: t }, [r.value[t] ? (J(), Y("div", {
				key: 0,
				class: M(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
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
			}, null, 8, Tl)) : (J(), Y("span", El, N(r.value[t]), 1))], 10, wl)) : Z("", !0)], 64))), 64))]),
			n.value?.event.kind === "image" ? (J(), io(xl, {
				key: 2,
				store: e.store,
				step: n.value,
				variant: "stage"
			}, null, 8, ["store", "step"])) : Z("", !0),
			n.value?.event.kind === "image" ? Z("", !0) : (J(), Y("div", {
				key: 3,
				class: M(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }])
			}, [
				a.value ? (J(), Y("div", Dl, N(a.value), 1)) : Z("", !0),
				X("div", Ol, N(o.value), 1),
				e.store.atEnd.value ? Z("", !0) : (J(), Y("div", kl, "▼"))
			], 2))
		]));
	}
}), jl = { class: "stgal-nvl-side stgal-nvl-side-left" }, Ml = ["data-stgal-actor"], Nl = ["src", "alt"], Pl = { key: 1 }, Fl = {
	key: 0,
	class: "stgal-nvl-name"
}, Il = {
	key: 2,
	class: "stgal-nvl-text"
}, Ll = { class: "stgal-nvl-side stgal-nvl-side-right" }, Rl = ["data-stgal-actor"], zl = ["src", "alt"], Bl = { key: 1 }, Vl = /* @__PURE__ */ si({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.slots.value), r = $(() => t.store.visibleHistory.value), i = $(() => t.store.current.value), a = $(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = /* @__PURE__ */ or(null);
		Xr(() => t.store.cursor.value, async () => {
			await Ar(), o.value?.scrollTo({ top: o.value.scrollHeight });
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
				style: wt({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Z("", !0),
			X("div", jl, [n.value.left ? (J(), Y("div", {
				key: 0,
				class: M(["stgal-nvl-sprite", {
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
			}, null, 8, Nl)) : (J(), Y("span", Pl, N(n.value.left), 1))], 10, Ml)) : Z("", !0)]),
			X("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(J(!0), Y(K, null, Ii(r.value, (t) => (J(), Y("div", {
				key: t.index,
				class: M(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (J(), Y("span", Fl, N(s(t)), 1)) : Z("", !0), t.event.kind === "image" ? (J(), io(xl, {
				key: 1,
				store: e.store,
				step: t,
				variant: "inline"
			}, null, 8, ["store", "step"])) : (J(), Y("span", Il, N(c(t)), 1))], 2))), 128))], 512),
			X("div", Ll, [n.value.right ? (J(), Y("div", {
				key: 0,
				class: M(["stgal-nvl-sprite", {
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
			}, null, 8, zl)) : (J(), Y("span", Bl, N(n.value.right), 1))], 10, Rl)) : Z("", !0)])
		]));
	}
}), Hl = { class: "stgal-log" }, Ul = ["onClick"], Wl = {
	key: 0,
	class: "stgal-log-name"
}, Gl = {
	key: 2,
	class: "stgal-log-text"
}, Kl = /* @__PURE__ */ si({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.steps.value.filter(Vc));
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
		return (t, o) => (J(), Y("div", Hl, [(J(!0), Y(K, null, Ii(n.value, (t) => (J(), Y("div", {
			key: t.index,
			class: M(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (J(), Y("span", Wl, N(r(t)), 1)) : Z("", !0), t.event.kind === "image" ? (J(), io(xl, {
			key: 1,
			store: e.store,
			step: t,
			variant: "inline"
		}, null, 8, ["store", "step"])) : (J(), Y("span", Gl, N(i(t)), 1))], 10, Ul))), 128))]));
	}
}), ql = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, Jl = { class: "stgal-stage" }, Yl = { class: "stgal-stage-bar" }, Xl = { class: "stgal-layout-switch" }, Zl = ["data-stgal-layout", "onClick"], Ql = { class: "stgal-stage-controls" }, $l = ["disabled"], eu = ["disabled"], tu = ["disabled"], nu = { class: "stgal-stage-body" }, ru = {
	key: 0,
	class: "stgal-empty"
}, iu = /* @__PURE__ */ si({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = hl(n.host, n.settings), a = [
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
				case "nvl": return Vl;
				case "log": return Kl;
				default: return Al;
			}
		});
		function s(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let c = null;
		return Si(() => {
			i.refresh(), c = _l(n.host, () => void i.refresh()), document.addEventListener("keydown", s);
		}), Ti(() => {
			c?.(), document.removeEventListener("keydown", s);
		}), (e, t) => (J(), Y("div", ql, [X("div", Jl, [X("header", Yl, [
			t[4] ||= X("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			X("nav", Xl, [(J(), Y(K, null, Ii(a, (e) => X("button", {
				key: e.kind,
				type: "button",
				class: M(["stgal-layout-btn", { "stgal-layout-btn-active": H(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => H(i).setLayout(e.kind)
			}, N(e.label), 11, Zl)), 64))]),
			X("div", Ql, [
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: H(i).atStart.value,
					onClick: t[0] ||= (e) => H(i).prev()
				}, "⟨", 8, $l),
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: H(i).atEnd.value,
					onClick: t[1] ||= (e) => H(i).next()
				}, "⟩", 8, eu),
				X("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: H(i).atEnd.value,
					onClick: t[2] ||= (e) => H(i).jumpToEnd()
				}, "⇥", 8, tu),
				X("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), X("main", nu, [(J(), io(Ni(o.value), { store: H(i) }, null, 8, ["store"])), H(i).steps.value.length ? Z("", !0) : (J(), Y("div", ru, "当前聊天没有可演出的内容。"))])])]));
	}
}), au = "stgal-root", ou = null;
function su(e, t) {
	if (document.getElementById(au)) return;
	let n = document.createElement("div");
	n.id = au, document.body.appendChild(n), ou = Ns(iu, {
		host: e,
		settings: t,
		onClose: () => cu()
	}), ou.mount(n);
}
function cu() {
	ou &&= (ou.unmount(), null), document.getElementById(au)?.remove();
}
// src/cg/auto.ts
var lu = !1;
async function uu(e, t) {
	if (lu) return 0;
	lu = !0;
	let n = 0;
	try {
		let r = (await Ec(e)).filter((e) => !e.isSystem), i = r[r.length - 1];
		if (!i || i.isUser) return 0;
		let a = Bc(r.map((e) => Fc(e.index, e.name, e.isUser, e.text)));
		for (let r of a) {
			if (r.floor !== i.index || r.event.kind !== "image") continue;
			let o = {
				floor: i.index,
				swipeId: i.swipeId,
				slot: r.event.ref
			};
			if (!ml(e, o)) try {
				await pl(e, t, o, Yc(a, r.index)), n++;
			} catch (e) {
				console.warn("[ST-GaL] 自动插图失败", e);
			}
		}
	} finally {
		lu = !1;
	}
	return n;
}
function du(e, t) {
	let { eventSource: n, eventTypes: r } = e.ctx(), i = r.MESSAGE_RECEIVED;
	i && n.on(i, () => {
		t.cg.auto && uu(e, t);
	});
}
// src/main.ts
async function fu() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = e();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = re(t);
	l(n.theme), dc(n);
	let r = {
		openReader: () => su(t, n),
		closeReader: () => cu()
	};
	he(t, n, r), Sc(t, n, r), ec(t, n), du(t, n), pe(), await fe({
		host: t,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function pu() {
	fu();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, pu) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", pu, { once: !0 }) : pu();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
