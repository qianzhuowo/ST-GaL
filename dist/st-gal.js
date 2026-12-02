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
// src/host/settings.ts
var u = "stgal";
function d() {
	return {
		version: 1,
		entry: { wand: !0 },
		layout: "adv",
		modules: {},
		prompt: {
			enabled: !0,
			depth: 1
		},
		theme: n()
	};
}
function f(e) {
	let t = e.ctx().extensionSettings, n = p(t.stgal ?? {});
	return t[u] = n, n;
}
function p(e) {
	let t = d();
	return !e || typeof e != "object" ? t : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: m(e.prompt),
		theme: i(e.theme)
	};
}
function m(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.depth);
	return {
		enabled: t.enabled !== !1,
		depth: Number.isInteger(n) && n >= 0 && n <= 100 ? n : 1
	};
}
function h(e) {
	e.ctx().saveSettingsDebounced();
}
// src/modules/registry.ts
var g = /* @__PURE__ */ new Map();
function _(e, t) {
	g.has(e) || g.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function v(e) {
	for (let t of g.values()) {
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
function y() {
	_("hello", () => import("./modules/hello.js"));
}
// src/ui/wand-entry.ts
var ee = "stgal-wand-entry";
function te(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(ee)) return;
	let i = document.createElement("div");
	i.id = ee, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), ne(t);
}
function ne(e) {
	let t = document.getElementById(ee);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/zip.ts
function re(e) {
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
// src/assets/mood-groups.ts
var ie = [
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
], ae = new Map(ie.map((e) => [e.label, e])), oe = ie.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function se(e) {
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
function ce(e, t) {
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
function le(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : oe;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function ue(e) {
	if (!e) return [];
	let t = ae.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/assets/card-pack.ts
var b = "igs-character-card", x = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function de(e) {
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
function fe(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var pe = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function me(e, t) {
	let n = [];
	for (let r of Object.values(x(e))) {
		let e = x(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = x(e.files), o = null;
		for (let n of pe) {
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
				let t = fe(e[n]);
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
function he(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${b} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: de(n.library),
		images: me(n.images, i),
		moodGroups: se(n.moodGroups),
		timeGroups: se(n.timeGroups),
		weatherGroups: se(n.weatherGroups),
		spriteLayouts: x(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function ge(e) {
	return he(re(e));
}
function _e(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/store.ts
var ve = "stgal-assets", ye = 1, be = null;
function xe() {
	return be || (be = new Promise((e, t) => {
		let n = indexedDB.open(ve, ye);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images");
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
			be = null, t(n.error);
		};
	}), be);
}
function Se(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function Ce(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var we = (e, t) => `${e}\u0000${t}`;
async function Te(e) {
	let t = await xe(), n = await Ee(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
	for (let t of n?.imageIds ?? []) i.delete(we(e.characterName, t));
	let a = 0;
	for (let t of e.images) a += t.bytes.byteLength, i.put(new Blob([t.bytes], { type: t.mime }), we(e.characterName, t.id));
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
	return r.objectStore("packs").put(o), await Se(r), o;
}
async function Ee(e) {
	return await Ce((await xe()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function De() {
	return await Ce((await xe()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function Oe(e) {
	let t = await Ee(e);
	if (!t) return;
	let n = (await xe()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(we(e, n));
	n.objectStore("packs").delete(e), await Se(n);
}
async function ke(e, t) {
	return await Ce((await xe()).transaction("images", "readonly").objectStore("images").get(we(e, t))) ?? null;
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function Ae(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var S = {}, je = [], Me = () => {}, Ne = () => !1, Pe = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Fe = (e) => e.startsWith("onUpdate:"), C = Object.assign, Ie = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, Le = Object.prototype.hasOwnProperty, w = (e, t) => Le.call(e, t), T = Array.isArray, Re = (e) => We(e) === "[object Map]", ze = (e) => We(e) === "[object Set]", Be = (e) => We(e) === "[object Date]", E = (e) => typeof e == "function", D = (e) => typeof e == "string", Ve = (e) => typeof e == "symbol", O = (e) => typeof e == "object" && !!e, He = (e) => (O(e) || E(e)) && E(e.then) && E(e.catch), Ue = Object.prototype.toString, We = (e) => Ue.call(e), Ge = (e) => We(e).slice(8, -1), Ke = (e) => We(e) === "[object Object]", qe = (e) => D(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Je = /* @__PURE__ */ Ae(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), Ye = 1e4, Xe = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > Ye && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, Ze = /-\w/g, k = /* @__PURE__ */ Xe((e) => e.replace(Ze, (e) => e.slice(1).toUpperCase())), Qe = /\B([A-Z])/g, $e = /* @__PURE__ */ Xe((e) => e.replace(Qe, "-$1").toLowerCase()), et = /* @__PURE__ */ Xe((e) => e.charAt(0).toUpperCase() + e.slice(1)), tt = /* @__PURE__ */ Xe((e) => e ? `on${et(e)}` : ""), nt = (e, t) => !Object.is(e, t), rt = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, it = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, at = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ot, st = () => ot ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ct(e) {
	if (T(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = D(r) ? ft(r) : ct(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (D(e) || O(e)) return e;
}
var lt = /;(?![^(]*\))/g, ut = /:([^]+)/, dt = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ft(e) {
	let t = {};
	return e.replace(dt, (e) => e.startsWith("/*") ? "" : e).split(lt).forEach((e) => {
		if (e) {
			let n = e.split(ut);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function pt(e) {
	let t = "";
	if (D(e)) t = e;
	else if (T(e)) for (let n = 0; n < e.length; n++) {
		let r = pt(e[n]);
		r && (t += r + " ");
	}
	else if (O(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var mt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ht = /* @__PURE__ */ Ae(mt);
mt + "";
function gt(e) {
	return !!e || e === "";
}
function _t(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = xt(e[i], t[i], n);
	return r;
}
function vt(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && xt(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function yt(e, t, n) {
	let r = Re(e), i = Re(t);
	if (r || i || (r = ze(e), i = ze(t), r || i)) return r && i ? vt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = w(e, r), a = w(t, r);
		if (i && !a || !i && a || !xt(e[r], t[r], n)) return !1;
	}
	return St(e) === St(t);
}
function bt(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function xt(e, t, n) {
	if (e === t) return !0;
	let r = Be(e), i = Be(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = Ve(e), i = Ve(t), r || i ? e === t : (r = T(e), i = T(t), r || i ? r && i ? bt(e, t, n, _t) : !1 : (r = O(e), i = O(t), r || i ? !r || !i ? !1 : bt(e, t, n, yt) : String(e) === String(t))));
}
function St(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? We(e) : String(e);
}
var Ct = (e) => !!(e && e.__v_isRef === !0), A = (e) => D(e) ? e : e == null ? "" : T(e) || O(e) && (e.toString === Ue || !E(e.toString)) ? Ct(e) ? A(e.value) : JSON.stringify(e, wt, 2) : String(e), wt = (e, t) => Ct(t) ? wt(e, t.value) : Re(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Tt(t, r) + " =>"] = n, e), {}) } : ze(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Tt(e)) } : Ve(t) ? Tt(t) : O(t) && !T(t) && !Ke(t) ? String(t) : t, Tt = (e, t = "") => Ve(e) ? `Symbol(${e.description ?? t})` : e, j, Et = class {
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
function Dt() {
	return j;
}
var M, Ot = /* @__PURE__ */ new WeakSet(), kt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, j && (j.active ? j.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ot.has(this) && (Ot.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Nt(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Gt(this), It(this);
		let e = M, t = N;
		M = this, N = !0;
		try {
			return this.fn();
		} finally {
			Lt(this), M = e, N = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Bt(e);
			this.deps = this.depsTail = void 0, Gt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ot.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Rt(this) && this.run();
	}
	get dirty() {
		return Rt(this);
	}
}, At = 0, jt, Mt;
function Nt(e, t = !1) {
	e.flags |= 8, t ? (e.next = Mt, Mt = e) : (e.next = jt, jt = e);
}
function Pt() {
	At++;
}
function Ft() {
	if (--At > 0) return;
	if (Mt) {
		let e = Mt;
		for (Mt = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; jt;) {
		let t = jt;
		for (jt = void 0; t;) {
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
function It(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Lt(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Bt(r), Vt(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Rt(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (zt(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function zt(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Kt) || (e.globalVersion = Kt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Rt(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = M, r = N;
	M = e, N = !0;
	try {
		It(e);
		let n = e.fn(e._value);
		(t.version === 0 || nt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		M = n, N = r, Lt(e), e.flags &= -3;
	}
}
function Bt(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Bt(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Vt(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var N = !0, Ht = [];
function Ut() {
	Ht.push(N), N = !1;
}
function Wt() {
	let e = Ht.pop();
	N = e === void 0 || e;
}
function Gt(e) {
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
var Kt = 0, qt = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Jt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!M || !N || M === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== M) t = this.activeLink = new qt(M, this), M.deps ? (t.prevDep = M.depsTail, M.depsTail.nextDep = t, M.depsTail = t) : M.deps = M.depsTail = t, Yt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = M.depsTail, t.nextDep = void 0, M.depsTail.nextDep = t, M.depsTail = t, M.deps === t && (M.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Kt++, this.notify(e);
	}
	notify(e) {
		Pt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ft();
		}
	}
};
function Yt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Yt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Xt = /* @__PURE__ */ new WeakMap(), Zt = /* @__PURE__ */ Symbol(""), Qt = /* @__PURE__ */ Symbol(""), $t = /* @__PURE__ */ Symbol("");
function P(e, t, n) {
	if (N && M) {
		let t = Xt.get(e);
		t || Xt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Jt()), r.map = t, r.key = n), r.track();
	}
}
function en(e, t, n, r, i, a) {
	let o = Xt.get(e);
	if (!o) {
		Kt++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Pt(), t === "clear") o.forEach(s);
	else {
		let i = T(e), a = i && qe(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === $t || !Ve(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get($t)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Zt)), Re(e) && s(o.get(Qt)));
				break;
			case "delete":
				i || (s(o.get(Zt)), Re(e) && s(o.get(Qt)));
				break;
			case "set": Re(e) && s(o.get(Zt));
		}
	}
	Ft();
}
function tn(e) {
	let t = /* @__PURE__ */ I(e);
	return t === e || (P(t, "iterate", $t), /* @__PURE__ */ F(e)) ? t : /* @__PURE__ */ Vn(e) ? /* @__PURE__ */ Bn(e) ? t.map((e) => Wn(L(e))) : t.map(Wn) : t.map(L);
}
function nn(e) {
	return P(e = /* @__PURE__ */ I(e), "iterate", $t), e;
}
function rn(e, t) {
	return /* @__PURE__ */ Vn(e) ? Wn(/* @__PURE__ */ Bn(e) ? L(t) : t) : L(t);
}
var an = {
	__proto__: null,
	[Symbol.iterator]() {
		return on(this, Symbol.iterator, (e) => rn(this, e));
	},
	concat(...e) {
		return tn(this).concat(...e.map((e) => T(e) ? tn(e) : e));
	},
	entries() {
		return on(this, "entries", (e) => (e[1] = rn(this, e[1]), e));
	},
	every(e, t) {
		return ln(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ln(this, "filter", e, t, (e) => e.map((e) => rn(this, e)), arguments);
	},
	find(e, t) {
		return ln(this, "find", e, t, (e) => rn(this, e), arguments);
	},
	findIndex(e, t) {
		return ln(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ln(this, "findLast", e, t, (e) => rn(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ln(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ln(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return dn(this, "includes", e);
	},
	indexOf(...e) {
		return dn(this, "indexOf", e);
	},
	join(e) {
		return tn(this).join(e);
	},
	lastIndexOf(...e) {
		return dn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ln(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return fn(this, "pop");
	},
	push(...e) {
		return fn(this, "push", e);
	},
	reduce(e, ...t) {
		return un(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return un(this, "reduceRight", e, t);
	},
	shift() {
		return fn(this, "shift");
	},
	some(e, t) {
		return ln(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return fn(this, "splice", e);
	},
	toReversed() {
		return tn(this).toReversed();
	},
	toSorted(e) {
		return tn(this).toSorted(e);
	},
	toSpliced(...e) {
		return tn(this).toSpliced(...e);
	},
	unshift(...e) {
		return fn(this, "unshift", e);
	},
	values() {
		return on(this, "values", (e) => rn(this, e));
	}
};
function on(e, t, n) {
	let r = nn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ F(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => sn(a.next(), n), i !== cn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => sn(a._next(), n);
	}
	return a;
}
function sn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var cn = Array.prototype;
function ln(e, t, n, r, i, a) {
	let o = nn(e), s = o !== e && !/* @__PURE__ */ F(e), c = o[t];
	if (c !== cn[t]) {
		let t = c.apply(e, a);
		return s ? L(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, rn(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function un(e, t, n, r) {
	let i = nn(e), a = i !== e && !/* @__PURE__ */ F(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = rn(e, t)), n.call(this, t, rn(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? rn(e, c) : c;
}
function dn(e, t, n) {
	let r = /* @__PURE__ */ I(e);
	P(r, "iterate", $t);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Hn(n[0]) ? (n[0] = /* @__PURE__ */ I(n[0]), r[t](...n)) : i;
}
function fn(e, t, n = []) {
	Ut(), Pt();
	let r = (/* @__PURE__ */ I(e))[t].apply(e, n);
	return Ft(), Wt(), r;
}
var pn = /* @__PURE__ */ Ae("__proto__,__v_isRef,__isVue"), mn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ve));
function hn(e) {
	Ve(e) || (e = String(e));
	let t = /* @__PURE__ */ I(this);
	return P(t, "has", e), t.hasOwnProperty(e);
}
var gn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Pn : Nn : i ? Mn : jn).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = T(e);
		if (!r) {
			let e;
			if (a && (e = an[t])) return e;
			if (t === "hasOwnProperty") return hn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ R(e) ? e : n);
		if ((Ve(t) ? mn.has(t) : pn(t)) || (r || P(e, "get", t), i)) return o;
		if (/* @__PURE__ */ R(o)) {
			let e = a && qe(t) ? o : o.value;
			return r && O(e) ? /* @__PURE__ */ Rn(e) : e;
		}
		return O(o) ? r ? /* @__PURE__ */ Rn(o) : /* @__PURE__ */ In(o) : o;
	}
}, _n = class extends gn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = T(e) && qe(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Vn(i);
			if (!/* @__PURE__ */ F(n) && !/* @__PURE__ */ Vn(n) && (i = /* @__PURE__ */ I(i), n = /* @__PURE__ */ I(n)), !a && /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : w(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ R(e) ? e : r);
		return e === /* @__PURE__ */ I(r) && s && (o ? nt(n, i) && en(e, "set", t, n, i) : en(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = w(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && en(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return Ve(t) && mn.has(t) || P(e, "has", t), n;
	}
	ownKeys(e) {
		return P(e, "iterate", T(e) ? "length" : Zt), Reflect.ownKeys(e);
	}
}, vn = class extends gn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, yn = /* @__PURE__ */ new _n(), bn = /* @__PURE__ */ new vn(), xn = /* @__PURE__ */ new _n(!0), Sn = (e) => e, Cn = (e) => Reflect.getPrototypeOf(e);
function wn(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ I(i), o = Re(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? Sn : t ? Wn : L;
		return !t && P(a, "iterate", c ? Qt : Zt), C(Object.create(l), { next() {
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
function Tn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function En(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ I(r), a = /* @__PURE__ */ I(n);
			e || (nt(n, a) && P(i, "get", n), P(i, "get", a));
			let { has: o } = Cn(i), s = t ? Sn : e ? Wn : L;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && P(/* @__PURE__ */ I(t), "iterate", Zt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ I(n), i = /* @__PURE__ */ I(t);
			return e || (nt(t, i) && P(r, "has", t), P(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ I(a), s = t ? Sn : e ? Wn : L;
			return !e && P(o, "iterate", Zt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return C(n, e ? {
		add: Tn("add"),
		set: Tn("set"),
		delete: Tn("delete"),
		clear: Tn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ I(this), r = Cn(n), i = /* @__PURE__ */ I(e), a = !t && !/* @__PURE__ */ F(e) && !/* @__PURE__ */ Vn(e) ? i : e;
			return r.has.call(n, a) || nt(e, a) && r.has.call(n, e) || nt(i, a) && r.has.call(n, i) || (n.add(a), en(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ F(n) || /* @__PURE__ */ Vn(n) || (n = /* @__PURE__ */ I(n));
			let r = /* @__PURE__ */ I(this), { has: i, get: a } = Cn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ I(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? nt(n, s) && en(r, "set", e, n, s) : en(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ I(this), { has: n, get: r } = Cn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ I(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && en(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ I(this), t = e.size !== 0, n = e.clear();
			return t && en(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = wn(r, e, t);
	}), n;
}
function Dn(e, t) {
	let n = En(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(w(n, i) && i in r ? n : r, i, a);
}
var On = { get: /* @__PURE__ */ Dn(!1, !1) }, kn = { get: /* @__PURE__ */ Dn(!1, !0) }, An = { get: /* @__PURE__ */ Dn(!0, !1) }, jn = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new WeakMap(), Nn = /* @__PURE__ */ new WeakMap(), Pn = /* @__PURE__ */ new WeakMap();
function Fn(e) {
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
function In(e) {
	return /* @__PURE__ */ Vn(e) ? e : zn(e, !1, yn, On, jn);
}
// @__NO_SIDE_EFFECTS__
function Ln(e) {
	return zn(e, !1, xn, kn, Mn);
}
// @__NO_SIDE_EFFECTS__
function Rn(e) {
	return zn(e, !0, bn, An, Nn);
}
function zn(e, t, n, r, i) {
	if (!O(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Fn(Ge(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Bn(e) {
	return /* @__PURE__ */ Vn(e) ? /* @__PURE__ */ Bn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Vn(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Hn(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ I(t) : e;
}
function Un(e) {
	return !w(e, "__v_skip") && Object.isExtensible(e) && it(e, "__v_skip", !0), e;
}
var L = (e) => O(e) ? /* @__PURE__ */ In(e) : e, Wn = (e) => O(e) ? /* @__PURE__ */ Rn(e) : e;
// @__NO_SIDE_EFFECTS__
function R(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Gn(e) {
	return qn(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Kn(e) {
	return qn(e, !0);
}
function qn(e, t) {
	return /* @__PURE__ */ R(e) ? e : new Jn(e, t);
}
var Jn = class {
	constructor(e, t) {
		this.dep = new Jt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ I(e), this._value = t ? e : L(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ F(e) || /* @__PURE__ */ Vn(e);
		e = n ? e : /* @__PURE__ */ I(e), nt(e, t) && (this._rawValue = e, this._value = n ? e : L(e), this.dep.trigger());
	}
};
function z(e) {
	return /* @__PURE__ */ R(e) ? e.value : e;
}
var Yn = {
	get: (e, t, n) => t === "__v_raw" ? e : z(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Xn(e) {
	return /* @__PURE__ */ Bn(e) ? e : new Proxy(e, Yn);
}
var Zn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Jt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Kt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && M !== this) return Nt(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return zt(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Qn(e, t, n = !1) {
	let r, i;
	return E(e) ? r = e : (r = e.get, i = e.set), new Zn(r, i, n);
}
var $n = {}, er = /* @__PURE__ */ new WeakMap(), tr = void 0;
function nr(e, t = !1, n = tr) {
	if (n) {
		let t = er.get(n);
		t || er.set(n, t = []), t.push(e);
	}
}
function rr(e, t, n = S) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ F(e) || i === !1 || i === 0 ? ir(e, 1) : ir(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ R(e) ? (d = () => e.value, m = /* @__PURE__ */ F(e)) : /* @__PURE__ */ Bn(e) ? (d = () => l(e), m = !0) : T(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ Bn(e) || /* @__PURE__ */ F(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ R(e)) return e.value;
		if (/* @__PURE__ */ Bn(e)) return l(e);
		if (E(e)) return c ? c(e, 2) : e();
	})) : d = E(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			Ut();
			try {
				f();
			} finally {
				Wt();
			}
		}
		let t = tr;
		tr = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			tr = t;
		}
	} : Me, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => ir(e(), t);
	}
	let g = Dt(), _ = () => {
		u.stop(), g && g.active && Ie(g.effects, u);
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
	let v = h ? Array(e.length).fill($n) : $n, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => nt(e, v[t])) : nt(n, v))) {
					let e = tr;
					Ut();
					try {
						f && f(), tr = u;
						let e = [
							n,
							v === $n ? void 0 : h && v[0] === $n ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						tr = e, Wt();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new kt(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => nr(e, !1, u), f = u.onStop = () => {
		let e = er.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			er.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function ir(e, t = 1e400, n) {
	if (t <= 0 || !O(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ R(e)) ir(e.value, t, n);
	else if (T(e)) for (let r = 0; r < e.length; r++) ir(e[r], t, n);
	else if (ze(e) || Re(e)) e.forEach((e) => {
		ir(e, t, n);
	});
	else if (Ke(e)) {
		for (let r in e) ir(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && ir(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function ar(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		or(e, t, n);
	}
}
function B(e, t, n, r) {
	if (E(e)) {
		let i = ar(e, t, n, r);
		return i && He(i) && i.catch((e) => {
			or(e, t, n, void 0, !0);
		}), i;
	}
	if (T(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(B(e[a], t, n, r));
		return i;
	}
}
function or(e, t, n, r = !0, i = !1) {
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
			Ut(), ar(o, null, 10, [
				e,
				a,
				s
			]), Wt();
			return;
		}
	}
	sr(e, n, a, r, s);
}
function sr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var V = [], H = -1, cr = [], lr = null, ur = 0, dr = /* @__PURE__ */ Promise.resolve(), fr = null;
function pr(e) {
	let t = fr || dr;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function mr(e) {
	let t = H + 1, n = V.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = V[r], a = Sr(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function hr(e) {
	if (!(e.flags & 1)) {
		let t = Sr(e), n = V[V.length - 1];
		!n || !(e.flags & 2) && t >= Sr(n) ? V.push(e) : V.splice(mr(t), 0, e), e.flags |= 1, gr();
	}
}
function gr() {
	fr ||= dr.then(Cr);
}
function _r(e) {
	if (!T(e)) lr && e.id === -1 ? lr.splice(ur + 1, 0, e) : e.flags & 1 || (cr.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) cr.push(e[t]);
	gr();
}
function vr(e, t, n, r = H + 1) {
	for (; r < V.length; r++) {
		let n = V[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			V.splice(r, 1), r = e ? r - 1 : H, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function yr(e, t, n = 0) {
	if (cr.length) {
		let e = cr, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < cr.length; i++) {
				let a = cr[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? cr[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Sr(e) - Sr(t));
		if (cr.length = r, lr) {
			for (let e = 0; e < i.length; e++) lr.push(i[e]);
			return;
		}
		for (lr = i, ur = 0; ur < lr.length; ur++) {
			let e = lr[ur];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		lr = null, ur = 0;
	}
}
var br = !1;
function xr(e, t) {
	if (br) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(cr);
	e(), br = !0;
	try {
		vr(void 0, t), yr(void 0, n, t);
	} finally {
		br = !1;
	}
}
var Sr = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Cr(e) {
	try {
		for (H = 0; H < V.length; H++) {
			let e = V[H];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), ar(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; H < V.length; H++) {
			let e = V[H];
			e && (e.flags &= -2);
		}
		H = -1, V.length = 0, yr(e), fr = null, (V.length || cr.length) && Cr(e);
	}
}
var U = null, wr = null;
function Tr(e) {
	let t = U;
	return U = e, wr = e && e.type.__scopeId || null, t;
}
function Er(e, t = U, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && La(-1);
		let i = Tr(t), a = Pa.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Pa.length; e > a; e--) Fa();
			Tr(i), r._d && La(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Dr(e, t, n, r) {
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
		l && (Ut(), B(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), Wt());
	}
}
function Or(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function kr(e, t, n = !1) {
	let r = ao();
	if (r || Vi) {
		let i = Vi ? Vi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && E(t) ? t.call(r && r.proxy) : t;
	}
}
var Ar = /* @__PURE__ */ Symbol.for("v-scx"), jr = () => kr(Ar);
function Mr(e, t, n) {
	return Nr(e, t, n);
}
function Nr(e, t, n = S) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = C({}, n), c = t && r || !t && a !== "post", l;
	if (fo) {
		if (a === "sync") {
			let e = jr();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = Me, e.resume = Me, e.pause = Me, e;
		}
	}
	let u = Q;
	s.call = (e, t, n) => B(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, G(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : hr(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = rr(e, t, s);
	return fo && (l ? l.push(f) : c && f()), f;
}
function Pr(e, t, n) {
	let r = this.proxy, i = D(e) ? e.includes(".") ? Fr(r, e) : () => r[e] : e.bind(r, r), a;
	E(t) ? a = t : (a = t.handler, n = t);
	let o = co(this), s = Nr(i, a.bind(r), n);
	return o(), s;
}
function Fr(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Ir = /* @__PURE__ */ Symbol("_vte"), Lr = (e) => e.__isTeleport, Rr = /* @__PURE__ */ Symbol("_leaveCb");
function zr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== q) {
			t = n;
			break;
		}
	}
	return t;
}
function Br(e) {
	if (!Xr(e)) return Lr(e.type) && e.children ? zr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && E(n.default)) return n.default();
	}
}
function Vr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Vr(Lr(n.type) && Br(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Vr(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === K && T(e.children)) {
		let n = Ji(e.children, !1);
		n && Vr(n, t);
	}
}
function Hr(e) {
	if (e.component) return Hr(e.component.subTree);
	if (e.type === K) {
		let t = T(e.children) && Ji(e.children, !1);
		return t ? Hr(t) : void 0;
	}
	if (e.type !== q) return e;
}
// @__NO_SIDE_EFFECTS__
function Ur(e, t) {
	return E(e) ? /* @__PURE__ */ C({ name: e.name }, t, { setup: e }) : e;
}
function Wr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Gr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Kr = /* @__PURE__ */ new WeakMap();
function qr(e, t, n, r, i = !1) {
	if (T(e)) {
		e.forEach((e, a) => qr(e, t && (T(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Yr(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && qr(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? bo(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === S ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ I(d), p = d === S ? Ne : (e) => !Gr(u, e) && w(f, e), m = (e, t) => !(t && Gr(u, t));
	if (l != null && l !== c) {
		if (Jr(t), D(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ R(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (E(c)) ar(c, s, 12, [o, u]);
	else {
		let t = D(c), r = /* @__PURE__ */ R(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) T(n) && Ie(n, a);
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
					s(), Kr.delete(e);
				};
				t.id = -1, Kr.set(e, t), G(t, n);
			} else Jr(e), s();
		}
	}
}
function Jr(e) {
	let t = Kr.get(e);
	t && (t.flags |= 8, Kr.delete(e));
}
st().requestIdleCallback, st().cancelIdleCallback;
var Yr = (e) => !!e.type.__asyncLoader, Xr = (e) => e.type.__isKeepAlive;
function Zr(e, t) {
	$r(e, "a", t);
}
function Qr(e, t) {
	$r(e, "da", t);
}
function $r(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (ti(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Xr(e.parent.vnode) && ei(r, t, n, e), e = e.parent;
	}
}
function ei(e, t, n, r) {
	let i = ti(t, e, r, !0), a = ti("um", () => Ie(r[t], i), n);
	a.flags = 16;
}
function ti(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ut();
			let i = co(n), a = B(t, n, e, r);
			return i(), Wt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var ni = (e) => (t, n = Q) => {
	fo && e !== "sp" || ti(e, (...e) => t(...e), n);
}, ri = ni("bm"), ii = ni("m"), ai = ni("bu"), oi = ni("u"), si = ni("bum"), ci = ni("um"), li = ni("sp"), ui = ni("rtg"), di = ni("rtc");
function fi(e, t = Q) {
	ti("ec", e, t);
}
var pi = "components", mi = /* @__PURE__ */ Symbol.for("v-ndc");
function hi(e) {
	return D(e) ? gi(pi, e, !1) || e : e || mi;
}
function gi(e, t, n = !0, r = !1) {
	let i = U || Q;
	if (i) {
		let n = i.type;
		if (e === pi) {
			let e = xo(n, !1);
			if (e && (e === t || e === k(t) || e === et(k(t)))) return n;
		}
		let a = _i(i[e] || n[e], t) || _i(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function _i(e, t) {
	return e && (e[t] || e[k(t)] || e[et(k(t))]);
}
function vi(e, t, n, r) {
	let i, a = n && n[r], o = T(e);
	if (o || D(e)) {
		let n = o && /* @__PURE__ */ Bn(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ F(e), s = /* @__PURE__ */ Vn(e), e = nn(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Wn(L(e[n])) : L(e[n]) : e[n], n, void 0, a && a[n]);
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
var yi = (e) => e ? uo(e) ? bo(e) : yi(e.parent) : null, bi = /* @__PURE__ */ C(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => yi(e.parent),
	$root: (e) => yi(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => ki(e),
	$forceUpdate: (e) => e.f ||= () => {
		hr(e.update);
	},
	$nextTick: (e) => e.n ||= pr.bind(e.proxy),
	$watch: (e) => Pr.bind(e)
}), xi = (e, t) => e !== S && !e.__isScriptSetup && w(e, t), Si = {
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
			else if (xi(r, t)) return o[t] = 1, r[t];
			else if (i !== S && w(i, t)) return o[t] = 2, i[t];
			else if (w(a, t)) return o[t] = 3, a[t];
			else if (n !== S && w(n, t)) return o[t] = 4, n[t];
			else wi && (o[t] = 0);
		}
		let l = bi[t], u, d;
		if (l) return t === "$attrs" && P(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== S && w(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, w(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return xi(i, t) ? (i[t] = n, !0) : r !== S && w(r, t) ? (r[t] = n, !0) : w(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== S && s[0] !== "$" && w(e, s) || xi(t, s) || w(a, s) || w(r, s) || w(bi, s) || w(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? w(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Ci(e) {
	return T(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var wi = !0;
function Ti(e) {
	let t = ki(e), n = e.proxy, r = e.ctx;
	wi = !1, t.beforeCreate && Di(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: ee, render: te, renderTracked: ne, renderTriggered: re, errorCaptured: ie, serverPrefetch: ae, expose: oe, inheritAttrs: se, components: ce, directives: le, filters: ue } = t;
	if (l && Ei(l, r, null), o) for (let e in o) {
		let t = o[e];
		E(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		O(t) && (e.data = /* @__PURE__ */ In(t));
	}
	if (wi = !0, a) for (let e in a) {
		let t = a[e], i = $({
			get: E(t) ? t.bind(n, n) : E(t.get) ? t.get.bind(n, n) : Me,
			set: !E(t) && E(t.set) ? t.set.bind(n) : Me
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) Oi(s[e], r, n, e);
	if (c) {
		let e = E(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Or(t, e[t]);
		});
	}
	u && Di(u, e, "c");
	function b(e, t) {
		T(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (b(ri, d), b(ii, f), b(ai, p), b(oi, m), b(Zr, h), b(Qr, g), b(fi, ie), b(di, ne), b(ui, re), b(si, v), b(ci, ee), b(li, ae), T(oe)) {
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
	te && e.render === Me && (e.render = te), se != null && (e.inheritAttrs = se), ce && (e.components = ce), le && (e.directives = le), ae && Wr(e);
}
function Ei(e, t, n = Me) {
	T(e) && (e = Pi(e));
	for (let n in e) {
		let r = e[n], i;
		i = O(r) ? "default" in r ? kr(r.from || n, r.default, !0) : kr(r.from || n) : kr(r), /* @__PURE__ */ R(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Di(e, t, n) {
	B(T(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Oi(e, t, n, r) {
	let i = r.includes(".") ? Fr(n, r) : () => n[r];
	if (D(e)) {
		let n = t[e];
		E(n) && Mr(i, n);
	} else if (E(e)) Mr(i, e.bind(n));
	else if (O(e)) {
		if (T(e)) e.forEach((e) => Oi(e, t, n, r));
		else {
			let r = E(e.handler) ? e.handler.bind(n) : t[e.handler];
			E(r) && Mr(i, r, e);
		}
	}
}
function ki(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Ai(c, e, o, !0)), Ai(c, t, o)), O(t) && a.set(t, c), c;
}
function Ai(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Ai(e, a, n, !0), i && i.forEach((t) => Ai(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = ji[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var ji = {
	data: Mi,
	props: Ii,
	emits: Ii,
	methods: Fi,
	computed: Fi,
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
	components: Fi,
	directives: Fi,
	watch: Li,
	provide: Mi,
	inject: Ni
};
function Mi(e, t) {
	return t ? e ? function() {
		return C(E(e) ? e.call(this, this) : e, E(t) ? t.call(this, this) : t);
	} : t : e;
}
function Ni(e, t) {
	return Fi(Pi(e), Pi(t));
}
function Pi(e) {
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
function Fi(e, t) {
	return e ? C(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ii(e, t) {
	return e ? T(e) && T(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : C(/* @__PURE__ */ Object.create(null), Ci(e), Ci(t ?? {})) : t;
}
function Li(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = C(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = W(e[r], t[r]);
	return n;
}
function Ri() {
	return {
		app: null,
		config: {
			isNativeTag: Ne,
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
var zi = 0;
function Bi(e, t) {
	return function(n, r = null) {
		E(n) || (n = C({}, n)), r != null && !O(r) && (r = null);
		let i = Ri(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: zi++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Co,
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
					let u = c._ceVNode || Wa(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, bo(u.component);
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
				let t = Vi;
				Vi = c;
				try {
					return e();
				} finally {
					Vi = t;
				}
			}
		};
		return c;
	};
}
var Vi = null, Hi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${k(t)}Modifiers`] || e[`${$e(t)}Modifiers`];
function Ui(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || S, i = n, a = t.startsWith("update:"), o = a && Hi(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => D(e) ? e.trim() : e)), o.number && (i = i.map(at)));
	let s, c = r[s = tt(t)] || r[s = tt(k(t))];
	!c && a && (c = r[s = tt($e(t))]), c && B(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, B(l, e, 6, i);
	}
}
var Wi = /* @__PURE__ */ new WeakMap();
function Gi(e, t, n = !1) {
	let r = n ? Wi : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!E(e)) {
		let r = (e) => {
			let n = Gi(e, t, !0);
			n && (s = !0, C(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (O(e) && r.set(e, null), null) : (T(a) ? a.forEach((e) => o[e] = null) : C(o, a), O(e) && r.set(e, o), o);
}
function Ki(e, t) {
	return !e || !Pe(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), w(e, t[0].toLowerCase() + t.slice(1)) || w(e, $e(t)) || w(e, t));
}
function qi(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Tr(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = Xa(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = Xa(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Yi(s);
		}
	} catch (t) {
		Pa.length = 0, or(t, e, 1), _ = Wa(q);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(Fe) && (v = Xi(v, a)), y = qa(y, v, !1, !0));
	}
	return n.dirs && (y = qa(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Vr(Lr(y.type) && Br(y) || y, n.transition), _ = y, Tr(g), _;
}
function Ji(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Ba(r)) {
			if (r.type !== q || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Yi = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Pe(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Xi = (e, t) => {
	let n = {};
	for (let r in e) Fe(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Zi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Qi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if ($i(o, r, n) && !Ki(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Qi(r, o, l) : !!o;
	return !1;
}
function Qi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!w(e, a) || $i(t, e, a) && !Ki(n, a)) return !0;
	}
	return !1;
}
function $i(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && O(r) && O(i) ? !xt(r, i) : r !== i;
}
function ea({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ta = {}, na = () => Object.create(ta), ra = (e) => Object.getPrototypeOf(e) === ta;
function ia(e, t, n, r = !1) {
	let i = {}, a = na();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), oa(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Ln(i) : e.type.props ? i : a, e.attrs = a;
}
function aa(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ I(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Ki(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (w(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = k(o);
						i[t] = sa(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		oa(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (w(t, a) || (r = $e(a)) !== a && w(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = sa(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && w(t, e) || (delete a[e], l = !0);
	}
	l && en(e.attrs, "set", "");
}
function oa(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (Je(c)) continue;
		let l = t[c], u;
		i && w(i, u = k(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Ki(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ I(n), r = s || S;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = sa(i, t, s, r[s], e, !w(r, s));
		}
	}
	return o;
}
function sa(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = w(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && E(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = co(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === $e(n)) && (r = !0));
	}
	return r;
}
var ca = /* @__PURE__ */ new WeakMap();
function la(e, t, n = !1) {
	let r = n ? ca : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!E(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = la(e, t, !0);
			C(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return O(e) && r.set(e, je), je;
	if (T(a)) for (let e = 0; e < a.length; e++) {
		let t = k(a[e]);
		ua(t) && (o[t] = S);
	}
	else if (a) for (let e in a) {
		let t = k(e);
		if (ua(t)) {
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
function ua(e) {
	return e[0] !== "$" && !Je(e);
}
var da = (e) => e === "_" || e === "_ctx" || e === "$stable", fa = (e) => T(e) ? e.map(Xa) : [Xa(e)], pa = (e, t, n) => {
	if (t._n) return t;
	let r = Er((...e) => fa(t(...e)), n);
	return r._c = !1, r;
}, ma = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (da(n)) continue;
		let i = e[n];
		if (E(i)) t[n] = pa(n, i, r);
		else if (i != null) {
			let e = fa(i);
			t[n] = () => e;
		}
	}
}, ha = (e, t) => {
	let n = fa(t);
	e.slots.default = () => n;
}, ga = (e, t, n) => {
	for (let r in t) (n || !da(r)) && (e[r] = t[r]);
}, _a = (e, t, n) => {
	let r = e.slots = na();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (ga(r, t, n), n && it(r, "_", e, !0)) : ma(t, r);
	} else t && ha(e, t);
}, va = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = S;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : ga(i, t, n) : (a = !t.$stable, ma(t, i)), o = t;
	} else t && (ha(e, t), o = { default: 1 });
	if (a) for (let e in i) !da(e) && o[e] == null && delete i[e];
}, G = ja;
function ya(e) {
	return ba(e);
}
function ba(e, t) {
	let n = st();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = Me, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Va(e, t) && (r = xe(e), ge(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === je && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Ma:
				g(e, t, n, r);
				break;
			case q:
				_(e, t, n, r);
				break;
			case Na:
				e ?? v(t, n, r, o);
				break;
			case K:
				ce(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? te(e, t, n, r, i, a, o, s, c) : d & 6 ? le(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, Ce);
		}
		u != null && i ? qr(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && qr(e.ref, null, a, e, !0);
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
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ie(e.children, f, null, i, s, xa(e, c), l, d), _ && Dr(e, null, i, "created"), re(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !Je(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && eo(p, i, e);
		}
		_ && Dr(e, null, i, "beforeMount");
		let v = Ca(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[Aa] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && G(() => {
			try {
				p && eo(p, i, e), v && g.enter(f), _ && Dr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, re = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ka(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Za(e[l]) : Xa(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ae = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || S, m = t.props || S, h;
		if (n && Sa(n, !1), (h = m.onVnodeBeforeUpdate) && eo(h, n, t, e), f && Dr(t, e, n, "beforeUpdate"), n && Sa(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? oe(e.dynamicChildren, d, c, n, r, xa(t, i), o) : s || fe(e, t, c, null, n, r, xa(t, i), o, !1), l > 0) {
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
			h && eo(h, n, t, e), f && Dr(t, e, n, "updated");
		}, r);
	}, oe = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Oa(c), f = u && (c.type === K || !Va(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, se = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== S) for (let o in t) !Je(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (Je(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ce = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ie(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (oe(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && wa(e, t, !0)) : fe(e, t, n, f, a, o, c, l, u);
	}, le = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ue(t, n, r, i, a, o, c) : b(e, t, c);
	}, ue = (e, t, n, r, i, a, o) => {
		let s = e.component = io(e, r, i);
		if (Xr(e) && (s.ctx.renderer = Ce), po(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, x, o, a), !e.el) {
				let r = s.subTree = Wa(q);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else x(s, e, t, n, i, a, o);
	}, b = (e, t, n) => {
		let r = t.component = e.component;
		if (Zi(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, de(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, x = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Ea(e);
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
				Sa(e, !1), t ? (t.el = c.el, de(e, t, o)) : t = c, n && rt(n), (f = t.props && t.props.onVnodeBeforeUpdate) && eo(f, s, t, c), Sa(e, !0);
				let p = qi(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || Oa(m)), xe(m), e, i, a), t.el = p.el, u === null && ea(e, p.el), r && G(r, i), (f = t.props && t.props.onVnodeUpdated) && G(() => eo(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Yr(t);
				if (Sa(e, !1), l && rt(l), !m && (o = c && c.onVnodeBeforeMount) && eo(o, d, t), Sa(e, !0), s && Te) {
					let t = () => {
						e.subTree = qi(e), Te(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = qi(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && G(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					G(() => eo(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Yr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && G(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new kt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => hr(u), Sa(e, !0), l();
	}, de = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, aa(e, t.props, r, n), va(e, t.children, n), Ut(), vr(e), Wt();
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
		m & 8 ? (d & 16 && be(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? me(l, f, n, r, i, a, o, s, c) : be(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ie(f, n, r, i, a, o, s, c));
	}, pe = (e, t, n, r, i, a, o, s, c) => {
		e ||= je, t ||= je;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Za(t[f]) : Xa(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? be(e, i, a, !0, !1, d) : ie(t, n, r, i, a, o, s, c, d);
	}, me = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Za(t[l]) : Xa(t[l]);
			if (Va(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Za(t[f]) : Xa(t[f]);
			if (Va(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Za(t[l]) : Xa(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) ge(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Za(t[l]) : Xa(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, ee = !1, te = 0, ne = Array(y);
			for (l = 0; l < y; l++) ne[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					ge(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (ne[_ - m] === 0 && Va(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? ge(r, i, a, !0) : (ne[u - m] = l + 1, u >= te ? te = u : ee = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let re = ee ? Ta(ne) : je;
			for (_ = re.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || Oa(f) : r;
				ne[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : ee && (_ < 0 || l !== re[_] ? he(d, n, p, 2) : _--);
			}
		}
	}, he = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) he(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, Ce);
		else if (c === K) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) he(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Na) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[Rr] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), G(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[Rr];
					s._isLeaving && s[Rr](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, ge = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ut(), qr(s, null, n, e, !0), Wt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !Yr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && eo(_, t, e), u & 6) ye(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Dr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Ce, r) : l && !l.hasOnce && (a !== K || d > 0 && d & 64) ? be(l, t, n, !1, !0) : (a === K && d & 384 || !i && u & 16) && be(c, t, n), r && _e(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && G(() => {
			_ && eo(_, t, e), h && Dr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, _e = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === K;
		if (o && !a) {
			ve(n, r);
			return;
		}
		if (t === Na) {
			ee(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? Hr(e) : e, c = () => {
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
		Da(c), Da(l), r && rt(r), i.stop(), a ? (a.flags |= 8, ge(o, e, t, n)) : o && (o.transition = e.vnode.transition, ge(o, e, t, n)), s && G(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, G(u, t);
	}, be = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ge(e[o], t, n, r, i);
	}, xe = (e) => {
		if (e.shapeFlag & 6) return xe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[Ir];
		return n ? f(n) : t;
	}, Se = (e, t, n) => {
		xr(() => {
			e == null ? t._vnode && ge(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : ro());
	}, Ce = {
		p: h,
		um: ge,
		m: he,
		r: _e,
		mt: ue,
		mc: ie,
		pc: fe,
		pbc: oe,
		n: xe,
		o: e
	}, we, Te;
	return t && ([we, Te] = t(Ce)), {
		render: Se,
		hydrate: we,
		createApp: Bi(Se, we)
	};
}
function xa({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Sa({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ca(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function wa(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (T(r) && T(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Za(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && wa(t, a)), a.type === Ma && (a.patchFlag === -1 && (a = i[e] = Za(a)), a.el = t.el), a.type === q && !a.el && (a.el = t.el);
	}
}
function Ta(e) {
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
function Ea(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Ea(t);
}
function Da(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Oa(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Oa(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Oa(n.activeBranch) : null;
}
var ka = (e) => e.__isSuspense, Aa = /* @__PURE__ */ Symbol("_deferredEnter");
function ja(e, t) {
	t && t.pendingBranch ? T(e) ? t.effects.push(...e) : t.effects.push(e) : _r(e);
}
var K = /* @__PURE__ */ Symbol.for("v-fgt"), Ma = /* @__PURE__ */ Symbol.for("v-txt"), q = /* @__PURE__ */ Symbol.for("v-cmt"), Na = /* @__PURE__ */ Symbol.for("v-stc"), Pa = [], J = null;
function Y(e = !1) {
	Pa.push(J = e ? null : []);
}
function Fa() {
	Pa.pop(), J = Pa[Pa.length - 1] || null;
}
var Ia = 1;
function La(e, t = !1) {
	Ia += e, e < 0 && J && t && (J.hasOnce = !0);
}
function Ra(e) {
	return e.dynamicChildren = Ia > 0 ? J || je : null, Fa(), Ia > 0 && J && J.push(e), e;
}
function X(e, t, n, r, i, a) {
	return Ra(Z(e, t, n, r, i, a, !0));
}
function za(e, t, n, r, i) {
	return Ra(Wa(e, t, n, r, i, !0));
}
function Ba(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Va(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ha = ({ key: e }) => e ?? null, Ua = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : D(e) || /* @__PURE__ */ R(e) || E(e) ? {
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
		key: t && Ha(t),
		ref: t && Ua(t),
		scopeId: wr,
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
	return s ? (Qa(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= D(n) ? 8 : 16), Ia > 0 && !o && J && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && J.push(c), c;
}
var Wa = Ga;
function Ga(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== mi || (e = q), Ba(e)) {
		let r = qa(e, t, !0);
		return n && Qa(r, n), Ia > 0 && !a && J && (r.shapeFlag & 6 ? J[J.indexOf(e)] = r : J.push(r)), r.patchFlag = -2, r;
	}
	if (So(e) && (e = e.__vccOpts), t) {
		t = Ka(t);
		let { class: e, style: n } = t;
		e && !D(e) && (t.class = pt(e)), O(n) && (/* @__PURE__ */ Hn(n) && !T(n) && (n = C({}, n)), t.style = ct(n));
	}
	let o = D(e) ? 1 : ka(e) ? 128 : Lr(e) ? 64 : O(e) ? 4 : E(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function Ka(e) {
	return e ? /* @__PURE__ */ Hn(e) ? C({}, e) : ra(e) ? C({}, e[_o] || e) : e : null;
}
function qa(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? $a(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ha(l),
		ref: t && t.ref ? n && a ? T(a) ? a.concat(Ua(t)) : [a, Ua(t)] : Ua(t) : a,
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
		ssContent: e.ssContent && qa(e.ssContent),
		ssFallback: e.ssFallback && qa(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Vr(u, c.clone(u)), u;
}
function Ja(e = " ", t = 0) {
	return Wa(Ma, null, e, t);
}
function Ya(e = "", t = !1) {
	return t ? (Y(), za(q, null, e)) : Wa(q, null, e);
}
function Xa(e) {
	return e == null || typeof e == "boolean" ? Wa(q) : T(e) ? Wa(K, null, e.slice()) : Ba(e) ? Za(e) : Wa(Ma, null, String(e));
}
function Za(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : qa(e);
}
function Qa(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (T(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Qa(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ra(t) ? t._ctx = U : r === 3 && U && (U.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (E(t)) {
		if (r & 65) {
			Qa(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: U
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Ja(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function $a(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = pt([t.class, r.class]));
		else if (e === "style") t.style = ct([t.style, r.style]);
		else if (Pe(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(T(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !Fe(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function eo(e, t, n, r = null) {
	B(e, t, 7, [n, r]);
}
var to = /* @__PURE__ */ Ri(), no = 0;
function ro() {
	return no;
}
function io(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || to, a = {
		uid: no++,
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
		scope: new Et(!0),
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
		propsOptions: la(r, i),
		emitsOptions: Gi(r, i),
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Ui.bind(null, a), e.ce && e.ce(a), a;
}
var Q = null, ao = () => Q || U, oo, so;
{
	let e = st(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	oo = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), so = t("__VUE_SSR_SETTERS__", (e) => fo = e);
}
var co = (e) => {
	let t = Q;
	return oo(e), e.scope.on(), () => {
		e.scope.off(), oo(t);
	};
}, lo = () => {
	Q && Q.scope.off(), oo(null);
};
function uo(e) {
	return e.vnode.shapeFlag & 4;
}
var fo = !1;
function po(e, t = !1, n = !1) {
	t && so(t);
	let { props: r, children: i } = e.vnode, a = uo(e);
	ia(e, r, a, t), _a(e, i, n || t);
	let o = a ? mo(e, t) : void 0;
	return t && so(!1), o;
}
function mo(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Si);
	let { setup: r } = n;
	if (r) {
		Ut();
		let n = e.setupContext = r.length > 1 ? yo(e) : null, i = co(e), a = ar(r, e, 0, [e.props, n]), o = He(a);
		if (Wt(), i(), (o || e.sp) && !Yr(e) && Wr(e), o) {
			if (a.then(lo, lo), t) return a.then((n) => {
				so(!0);
				try {
					ho(e, n, t);
				} finally {
					so(!1);
				}
			}).catch((t) => {
				or(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else ho(e, a, t);
	} else go(e, t);
}
function ho(e, t, n) {
	E(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : O(t) && (e.setupState = Xn(t)), go(e, n);
}
function go(e, t, n) {
	let r = e.type;
	e.render ||= r.render || Me;
	{
		let t = co(e);
		Ut();
		try {
			Ti(e);
		} finally {
			Wt(), t();
		}
	}
}
var _o = /* @__PURE__ */ Symbol(), vo = { get(e, t) {
	return P(e, "get", ""), t === _o ? e : e[t];
} };
function yo(e) {
	return {
		attrs: new Proxy(e.attrs, vo),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function bo(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Xn(Un(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in bi) return bi[n](e);
		},
		has(e, t) {
			return t in e || t in bi;
		}
	}) : e.proxy;
}
function xo(e, t = !0) {
	return E(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function So(e) {
	return E(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ Qn(e, t, fo), Co = "3.5.46", wo = void 0, To = typeof window < "u" && window.trustedTypes;
if (To) try {
	wo = /* @__PURE__ */ To.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Eo = wo ? (e) => wo.createHTML(e) : (e) => e, Do = "http://www.w3.org/2000/svg", Oo = "http://www.w3.org/1998/Math/MathML", ko = typeof document < "u" ? document : null, Ao = ko && /* @__PURE__ */ ko.createElement("template"), jo = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ko.createElementNS(Do, e) : t === "mathml" ? ko.createElementNS(Oo, e) : n ? ko.createElement(e, { is: n }) : ko.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ko.createTextNode(e),
	createComment: (e) => ko.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ko.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Ao.innerHTML = Eo(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ao.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Mo = /* @__PURE__ */ Symbol("_vtc");
function No(e, t, n) {
	let r = e[Mo];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Po = /* @__PURE__ */ Symbol("_vod"), Fo = /* @__PURE__ */ Symbol("_vsh"), Io = /* @__PURE__ */ Symbol(""), Lo = /(?:^|;)\s*display\s*:/;
function Ro(e, t, n) {
	let r = e.style, i = D(n), a = !1;
	if (n && !i) {
		if (t) {
			if (D(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Bo(r, t, "");
			}
			else for (let e in t) n[e] ?? Bo(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Bo(r, i, "") : Wo(e, i, !D(t) && t ? t[i] : void 0, o) || Bo(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Io];
			e && (n += ";" + e), r.cssText = n, a = Lo.test(n);
		}
	} else t && e.removeAttribute("style");
	Po in e && (i && t === n || (e[Po] = a ? r.display : ""), e[Fo] && (r.display = "none"));
}
var zo = /\s*!important$/;
function Bo(e, t, n) {
	if (T(n)) n.forEach((n) => Bo(e, t, n));
	else if (n ??= "", t.startsWith("--")) zo.test(n) ? e.setProperty(t, n.replace(zo, ""), "important") : e.setProperty(t, n);
	else {
		let r = Uo(e, t);
		zo.test(n) ? e.setProperty($e(r), n.replace(zo, ""), "important") : e[r] = n;
	}
}
var Vo = [
	"Webkit",
	"Moz",
	"ms"
], Ho = {};
function Uo(e, t) {
	let n = Ho[t];
	if (n) return n;
	let r = k(t);
	if (r !== "filter" && r in e) return Ho[t] = r;
	r = et(r);
	for (let n = 0; n < Vo.length; n++) {
		let i = Vo[n] + r;
		if (i in e) return Ho[t] = i;
	}
	return t;
}
function Wo(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && D(r) && n === r;
}
var Go = "http://www.w3.org/1999/xlink";
function Ko(e, t, n, r, i, a = ht(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Go, t.slice(6, t.length)) : e.setAttributeNS(Go, t, n) : n == null || a && !gt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : Ve(n) ? String(n) : n);
}
function qo(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Eo(n) : n);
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
		r === "boolean" ? n = gt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Jo(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Yo(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Xo = /* @__PURE__ */ Symbol("_vei");
function Zo(e, t, n, r, i = null) {
	let a = e[Xo] || (e[Xo] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = es(t);
		r ? Jo(e, n, a[t] = is(r, i), s) : o && (Yo(e, n, o, s), a[t] = void 0);
	}
}
var Qo = /(Once|Passive|Capture)$/, $o = /^on:?(?:Once|Passive|Capture)$/;
function es(e) {
	let t, n;
	for (; (n = e.match(Qo)) && !$o.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : $e(e.slice(2)), t];
}
var ts = 0, ns = /* @__PURE__ */ Promise.resolve(), rs = () => ts ||= (ns.then(() => ts = 0), Date.now());
function is(e, t) {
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
	return n.value = e, n.attached = rs(), n;
}
var as = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, os = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? No(e, r, o) : t === "style" ? Ro(e, n, r) : Pe(t) ? Fe(t) || Zo(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : ss(e, t, r, o)) ? (qo(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ko(e, t, r, o, a, t !== "value")) : e._isVueCE && (cs(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !D(r))) ? qo(e, k(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ko(e, t, r, o));
};
function ss(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && as(t) && E(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return as(t) && D(n) ? !1 : t in e;
}
function cs(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = k(t);
	return Array.isArray(n) ? n.some((e) => k(e) === r) : Object.keys(n).some((e) => k(e) === r);
}
var ls = /* @__PURE__ */ C({ patchProp: os }, jo), us;
function ds() {
	return us ||= ya(ls);
}
var fs = ((...e) => {
	let t = ds().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = ms(e);
		if (!r) return;
		let i = t._component;
		E(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, ps(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function ps(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function ms(e) {
	return D(e) ? document.querySelector(e) : e;
}
// src/assets/match.ts
function hs(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function gs(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = le(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of ue(a)) if (e[t]) return {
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
function _s(e, t, n, r, i = "") {
	let a = hs(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = gs(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = gs(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function vs(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = le(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function ys(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function bs(e, t, n) {
	let r = ys(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = vs(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = vs(r.weathers, n.weather, t.weatherGroups);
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
function xs(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function Ss() {
	let e = /* @__PURE__ */ Gn([]), t = /* @__PURE__ */ Gn(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = ce(t, i.moodGroups), n = ce(n, i.timeGroups), r = ce(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await Ee(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = _e(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), ke(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = _s(i.library, a, t, n, r);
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
			let e = bs(r.library, n, t);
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
var Cs = "ST-GaL", ws = 1, Ts = 0, Es = 40, Ds = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function Os(e) {
	return e.length > Es ? `${e.slice(0, Es).join("、")}等` : e.join("、");
}
function ks(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${Os(o)}）`), i.length && (s += `：表情 ${Os(i)}`), a.length && (s += `；服装 ${Os(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${Os(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${Os(n)}`), r.join("\n");
}
function As(e) {
	let t = ks(e);
	return t ? `${Ds}\n${t}` : Ds;
}
function js(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? As(n) : "";
	r.setExtensionPrompt(Cs, i, ws, t.prompt.depth, !1, Ts);
}
// src/prompt/sync.ts
async function Ms(e, t) {
	let n = [];
	for (let t of xs(e)) try {
		let e = await Ee(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	js(e, t, n);
}
function Ns(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Ms(e, t)), Ms(e, t);
}
// src/ui/theme-panel.ts
function Ps(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Fs(e) {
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
            <textarea class="text_pole textarea_compact" rows="6" data-stgal-theme="customCss" placeholder="#stgal-root .stgal-adv-name { border-radius: 0; }">${Ps(n.customCss)}</textarea>
        </details>
    `;
}
function Is(e, n, r) {
	let a = (e) => {
		r.theme = i({
			...r.theme,
			...e
		}), l(r.theme), h(n);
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
// src/ui/settings-panel.ts
var Ls = "stgal-settings-panel";
function Rs(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function zs(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Bs(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Vs(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(Ls)) return;
	let i = document.createElement("div");
	i.id = Ls, i.innerHTML = `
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
                <div data-stgal="theme">${Fs(t)}</div>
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
		t.entry.wand = n.target.checked, ne(t), h(e);
	}), a("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, h(e), Ms(e, t);
	}), a("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), h(e), Ms(e, t);
	}), a("open").addEventListener("click", () => n.openReader()), Is(a("theme"), e, t), a("export-settings").addEventListener("click", () => {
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
			Hs(e, t, a.settings), Bs("success", "设置已导入。"), i.remove(), Vs(e, t, n), document.querySelector("#stgal-settings-panel .inline-drawer-toggle")?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }));
		} catch (e) {
			Bs("error", `导入失败：${e.message}`);
		}
	});
	let s = a("file");
	a("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				Bs("success", `已导入角色卡「${await Us(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Bs("error", `导入失败：${e.message}`);
			}
			await l(), Ms(e, t);
		}
	});
	let c = a("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await Oe(i), await l(), Ms(e, t));
	});
	async function l() {
		try {
			let e = await De();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Rs(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${zs(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Rs(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${Rs(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l();
}
function Hs(e, t, n) {
	Object.assign(t, p(n)), h(e), l(t.theme), ne(t), Ms(e, t);
}
async function Us(e) {
	let t = ge(new Uint8Array(await e.arrayBuffer()));
	return await Te(t), t.characterName;
}
// src/host/chat.ts
function Ws(e, t) {
	return {
		index: t,
		name: String(e?.name ?? ""),
		isUser: !!e?.is_user,
		isSystem: !!e?.is_system,
		text: String(e?.mes ?? "")
	};
}
async function Gs(e) {
	let t = e.ctx().chat;
	return e.kind === "tauritavern" && t.some((e) => e == null) ? Ks(e, t.length) : t.map((e, t) => Ws(e, t));
}
async function Ks(e, t) {
	let n = e.tt?.api?.chat;
	if (!n) return e.ctx().chat.map((e, t) => Ws(e, t));
	let r = n.current.handle(), i = Array(t), a = await r.history.tail({ limit: 200 });
	for (; a.messages.forEach((e, t) => {
		let n = a.startIndex + t;
		i[n] = Ws(e, n);
	}), a.hasMoreBefore;) a = await r.history.before(a, { limit: 200 });
	for (let e = 0; e < i.length; e++) i[e] || (i[e] = Ws(null, e));
	return i;
}
// src/parse/directive-tags.ts
var qs = [
	"scene",
	"char",
	"thought",
	"img"
], Js = /* @__PURE__ */ new Set(), Ys = "[\\[［【]", Xs = "[:：]", Zs = `${Ys}\\s*igs\\s*-?\\s*`;
function Qs(e) {
	return RegExp(`${Zs}(${e})\\s*${Xs}([^\\]］】\\n]*)[\\]］】]?`, "gi");
}
function $s(e) {
	let t = String(e ?? ""), n = [], r = Qs([...qs, ...Js].join("|")), i = 0, a;
	for (; a = r.exec(t);) {
		rc(n, t.slice(i, a.index)), i = r.lastIndex;
		let e = (a[1] ?? "").toLowerCase(), o = (a[2] ?? "").trim();
		if (!Js.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", r = ""] = tc(o);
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
				let t = nc(o);
				t ? n.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : rc(n, o);
				break;
			}
			case "img": o && n.push({
				kind: "image",
				ref: o
			});
		}
	}
	return rc(n, t.slice(i)), n;
}
function ec(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		events: $s(r)
	};
}
function tc(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function nc(e) {
	let t = tc(e);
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
function rc(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
// src/stage/script.ts
var ic = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function ac(e) {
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
function oc(e) {
	return e.event.kind !== "scene";
}
function sc(e, t) {
	let n = { ...ic }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = cc(n, r));
	}
	return n;
}
function cc(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function lc(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && oc(t)) return n;
	}
	return -1;
}
function uc(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && oc(t)) return n;
	}
	return -1;
}
function dc(e) {
	return uc(e, e.length);
}
// src/stage/slots.ts
function fc(e, t) {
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
function pc(e, t) {
	let n = /* @__PURE__ */ Kn([]), r = /* @__PURE__ */ Gn(-1), i = /* @__PURE__ */ Gn(t.layout), a = /* @__PURE__ */ Gn(!0), o = Ss(), s = $(() => r.value >= 0 ? n.value[r.value] ?? null : null), c = $(() => sc(n.value, r.value)), l = $(() => lc(n.value, r.value) < 0), u = $(() => uc(n.value, r.value) < 0), d = $(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), f = $(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return fc(e).slots;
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
	let g = $(() => o.background(c.value).url);
	function _() {
		let e = lc(n.value, r.value);
		e >= 0 && (r.value = e), a.value = lc(n.value, r.value) < 0;
	}
	function v() {
		let e = uc(n.value, r.value);
		e >= 0 && (r.value = e), a.value = !1;
	}
	function y() {
		r.value = dc(n.value), a.value = !0;
	}
	function ee(n) {
		i.value = n, t.layout = n, h(e);
	}
	async function te() {
		await o.load(xs(e));
		let t = (await Gs(e)).filter((e) => !e.isSystem).map((e) => ec(e.index, e.name, e.isUser, e.text));
		n.value = ac(t), (a.value || r.value >= n.value.length) && (r.value = dc(n.value));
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
		backgroundUrl: g,
		next: _,
		prev: v,
		jumpToEnd: y,
		setLayout: ee,
		refresh: te
	};
}
// src/host/events.ts
var mc = [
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
function hc(e, t, n = 250) {
	let { eventSource: r, eventTypes: i } = e.ctx(), a = null, o = !1, s = () => {
		a ? o = !0 : (t(), a = setTimeout(() => {
			a = null, o && (o = !1, s());
		}, n));
	}, c = [];
	for (let e of mc) {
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
var gc = {
	key: 1,
	class: "stgal-adv-scene"
}, _c = { class: "stgal-adv-cast" }, vc = ["data-stgal-actor"], yc = ["src", "alt"], bc = { key: 1 }, xc = {
	key: 0,
	class: "stgal-adv-name"
}, Sc = { class: "stgal-adv-text" }, Cc = {
	key: 1,
	class: "stgal-adv-hint"
}, wc = /* @__PURE__ */ Ur({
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
				style: ct({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Ya("", !0),
			l() ? (Y(), X("div", gc, A(l()), 1)) : Ya("", !0),
			Z("div", _c, [(Y(), X(K, null, vi(["left", "right"], (t) => (Y(), X(K, { key: t }, [r.value[t] ? (Y(), X("div", {
				key: 0,
				class: pt(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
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
			}, null, 8, yc)) : (Y(), X("span", bc, A(r.value[t]), 1))], 10, vc)) : Ya("", !0)], 64))), 64))]),
			Z("div", { class: pt(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }]) }, [
				a.value ? (Y(), X("div", xc, A(a.value), 1)) : Ya("", !0),
				Z("div", Sc, A(o.value), 1),
				e.store.atEnd.value ? Ya("", !0) : (Y(), X("div", Cc, "▼"))
			], 2)
		]));
	}
}), Tc = { class: "stgal-nvl-side stgal-nvl-side-left" }, Ec = ["data-stgal-actor"], Dc = ["src", "alt"], Oc = { key: 1 }, kc = {
	key: 0,
	class: "stgal-nvl-name"
}, Ac = { class: "stgal-nvl-text" }, jc = { class: "stgal-nvl-side stgal-nvl-side-right" }, Mc = ["data-stgal-actor"], Nc = ["src", "alt"], Pc = { key: 1 }, Fc = /* @__PURE__ */ Ur({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.slots.value), r = $(() => t.store.visibleHistory.value), i = $(() => t.store.current.value), a = $(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = /* @__PURE__ */ Gn(null);
		Mr(() => t.store.cursor.value, async () => {
			await pr(), o.value?.scrollTo({ top: o.value.scrollHeight });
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
				style: ct({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : Ya("", !0),
			Z("div", Tc, [n.value.left ? (Y(), X("div", {
				key: 0,
				class: pt(["stgal-nvl-sprite", {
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
			}, null, 8, Dc)) : (Y(), X("span", Oc, A(n.value.left), 1))], 10, Ec)) : Ya("", !0)]),
			Z("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(Y(!0), X(K, null, vi(r.value, (t) => (Y(), X("div", {
				key: t.index,
				class: pt(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (Y(), X("span", kc, A(s(t)), 1)) : Ya("", !0), Z("span", Ac, A(c(t)), 1)], 2))), 128))], 512),
			Z("div", jc, [n.value.right ? (Y(), X("div", {
				key: 0,
				class: pt(["stgal-nvl-sprite", {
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
			}, null, 8, Nc)) : (Y(), X("span", Pc, A(n.value.right), 1))], 10, Mc)) : Ya("", !0)])
		]));
	}
}), Ic = { class: "stgal-log" }, Lc = ["onClick"], Rc = {
	key: 0,
	class: "stgal-log-name"
}, zc = { class: "stgal-log-text" }, Bc = /* @__PURE__ */ Ur({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.steps.value.filter(oc));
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
		return (t, o) => (Y(), X("div", Ic, [(Y(!0), X(K, null, vi(n.value, (t) => (Y(), X("div", {
			key: t.index,
			class: pt(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (Y(), X("span", Rc, A(r(t)), 1)) : Ya("", !0), Z("span", zc, A(i(t)), 1)], 10, Lc))), 128))]));
	}
}), Vc = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, Hc = { class: "stgal-stage" }, Uc = { class: "stgal-stage-bar" }, Wc = { class: "stgal-layout-switch" }, Gc = ["data-stgal-layout", "onClick"], Kc = { class: "stgal-stage-controls" }, qc = ["disabled"], Jc = ["disabled"], Yc = ["disabled"], Xc = { class: "stgal-stage-body" }, Zc = {
	key: 0,
	class: "stgal-empty"
}, Qc = /* @__PURE__ */ Ur({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = pc(n.host, n.settings), a = [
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
				case "nvl": return Fc;
				case "log": return Bc;
				default: return wc;
			}
		});
		function s(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let c = null;
		return ii(() => {
			i.refresh(), c = hc(n.host, () => void i.refresh()), document.addEventListener("keydown", s);
		}), si(() => {
			c?.(), document.removeEventListener("keydown", s);
		}), (e, t) => (Y(), X("div", Vc, [Z("div", Hc, [Z("header", Uc, [
			t[4] ||= Z("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			Z("nav", Wc, [(Y(), X(K, null, vi(a, (e) => Z("button", {
				key: e.kind,
				type: "button",
				class: pt(["stgal-layout-btn", { "stgal-layout-btn-active": z(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => z(i).setLayout(e.kind)
			}, A(e.label), 11, Gc)), 64))]),
			Z("div", Kc, [
				Z("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: z(i).atStart.value,
					onClick: t[0] ||= (e) => z(i).prev()
				}, "⟨", 8, qc),
				Z("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: z(i).atEnd.value,
					onClick: t[1] ||= (e) => z(i).next()
				}, "⟩", 8, Jc),
				Z("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: z(i).atEnd.value,
					onClick: t[2] ||= (e) => z(i).jumpToEnd()
				}, "⇥", 8, Yc),
				Z("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), Z("main", Xc, [(Y(), za(hi(o.value), { store: z(i) }, null, 8, ["store"])), z(i).steps.value.length ? Ya("", !0) : (Y(), X("div", Zc, "当前聊天没有可演出的内容。"))])])]));
	}
}), $c = "stgal-root", el = null;
function tl(e, t) {
	if (document.getElementById($c)) return;
	let n = document.createElement("div");
	n.id = $c, document.body.appendChild(n), el = fs(Qc, {
		host: e,
		settings: t,
		onClose: () => nl()
	}), el.mount(n);
}
function nl() {
	el &&= (el.unmount(), null), document.getElementById($c)?.remove();
}
// src/main.ts
async function rl() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = e();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let n = f(t);
	l(n.theme);
	let r = {
		openReader: () => tl(t, n),
		closeReader: () => nl()
	};
	te(t, n, r), Vs(t, n, r), Ns(t, n), y(), await v({
		host: t,
		settings: n
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function il() {
	rl();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, il) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", il, { once: !0 }) : il();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
