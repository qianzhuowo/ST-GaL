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
function t() {
	return {
		version: 1,
		entry: { wand: !0 },
		layout: "adv",
		modules: {},
		prompt: {
			enabled: !0,
			depth: 1
		}
	};
}
function n(e) {
	let t = e.ctx().extensionSettings, n = r(t.stgal ?? {});
	return t.stgal = n, n;
}
function r(e) {
	let n = t();
	return !e || typeof e != "object" ? n : {
		version: 1,
		entry: { wand: (e.entry && typeof e.entry == "object" ? e.entry : {}).wand !== !1 },
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: i(e.prompt)
	};
}
function i(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.depth);
	return {
		enabled: t.enabled !== !1,
		depth: Number.isInteger(n) && n >= 0 && n <= 100 ? n : 1
	};
}
function a(e) {
	e.ctx().saveSettingsDebounced();
}
// src/modules/registry.ts
var o = /* @__PURE__ */ new Map();
function s(e, t) {
	o.has(e) || o.set(e, {
		id: e,
		load: t,
		instance: null,
		active: !1
	});
}
async function c(e) {
	for (let t of o.values()) {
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
function l() {
	s("hello", () => import("./modules/hello.js"));
}
// src/ui/wand-entry.ts
var u = "stgal-wand-entry";
function d(e, t, n) {
	let r = document.getElementById("extensionsMenu");
	if (!r) {
		console.warn("[ST-GaL] 未找到 #extensionsMenu，跳过魔法棒入口。");
		return;
	}
	if (document.getElementById(u)) return;
	let i = document.createElement("div");
	i.id = u, i.className = "list-group-item flex-container flexGap5 interactable", i.tabIndex = 0, i.innerHTML = "<div class=\"fa-solid fa-gamepad extensionsMenuExtensionButton\"></div><span>Gal 演出</span>", i.addEventListener("click", () => {
		n.openReader();
		let e = document.getElementById("extensionsMenu");
		e && (e.style.display = "none");
	}), r.appendChild(i), f(t);
}
function f(e) {
	let t = document.getElementById(u);
	t && (t.style.display = e.entry.wand ? "" : "none");
}
// src/assets/zip.ts
function p(e) {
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
var m = [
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
], h = new Map(m.map((e) => [e.label, e])), g = m.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function _(e) {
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
function v(e, t) {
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
function y(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : g;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function ee(e) {
	if (!e) return [];
	let t = h.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/assets/card-pack.ts
var te = "igs-character-card", b = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function ne(e) {
	let t = b(e), n = {};
	for (let [e, r] of Object.entries(b(t.characters))) {
		let t = {};
		for (let [e, n] of Object.entries(b(r))) typeof n == "string" && n.trim() && (t[e.trim()] = n.trim());
		n[e.trim()] = t;
	}
	let r = {};
	for (let [e, n] of Object.entries(b(t.characterAliases))) Array.isArray(n) && (r[e] = n.map((e) => String(e ?? "").trim()).filter(Boolean));
	let i = {};
	for (let [e, n] of Object.entries(b(t.characterOutfits))) {
		let t = {};
		for (let [e, r] of Object.entries(b(n))) {
			let n = {};
			for (let [e, t] of Object.entries(b(b(r).moods))) typeof t == "string" && t.trim() && (n[e.trim()] = t.trim());
			t[e.trim()] = { moods: n };
		}
		i[e.trim()] = t;
	}
	let a = {};
	for (let [e, n] of Object.entries(b(t.scenes))) typeof n == "string" ? a[e.trim()] = n.trim() : n && typeof n == "object" && (a[e.trim()] = n);
	return {
		characters: n,
		characterAliases: r,
		characterOutfits: i,
		scenes: a
	};
}
function re(e) {
	let t = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(e);
	if (!t) return null;
	let n = atob(t[2].replace(/\s+/g, "")), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return {
		mime: t[1],
		bytes: r
	};
}
var ie = [
	"workingDataUrl",
	"dataUrl",
	"originalDataUrl"
];
function ae(e, t) {
	let n = [];
	for (let r of Object.values(b(e))) {
		let e = b(r), i = String(e.id ?? "").trim();
		if (!i) continue;
		let a = b(e.files), o = null;
		for (let n of ie) {
			let r = b(a[n]), s = typeof r.name == "string" ? t.get(r.name) : void 0;
			if (s) {
				o = {
					id: i,
					mime: String(r.mime || "image/png"),
					bytes: s
				};
				break;
			}
			if (typeof e[n] == "string") {
				let t = re(e[n]);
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
function oe(e) {
	let t = e.find((e) => e.name === "pack.json");
	if (!t) throw Error("图包缺少根目录 pack.json");
	let n;
	try {
		n = JSON.parse(new TextDecoder().decode(t.bytes));
	} catch {
		throw Error("pack.json 不是有效 JSON");
	}
	if (n?.format !== "igs-character-card") throw Error(`只支持 ${te} 图包`);
	let r = String(n.characterName ?? "").trim();
	if (!r) throw Error("图包未填写目标角色卡名（characterName）");
	let i = new Map(e.map((e) => [e.name, e.bytes]));
	return {
		characterName: r,
		library: ne(n.library),
		images: ae(n.images, i),
		moodGroups: _(n.moodGroups),
		timeGroups: _(n.timeGroups),
		weatherGroups: _(n.weatherGroups),
		spriteLayouts: b(n.spriteLayouts),
		worldview: typeof n.worldview == "string" ? n.worldview : ""
	};
}
function se(e) {
	return oe(p(e));
}
function ce(e) {
	return e.startsWith("igs-gen:") ? e.slice(8) : null;
}
// src/assets/store.ts
var le = "stgal-assets", x = 1, ue = null;
function de() {
	return ue || (ue = new Promise((e, t) => {
		let n = indexedDB.open(le, x);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains("packs") || e.createObjectStore("packs", { keyPath: "characterName" }), e.objectStoreNames.contains("images") || e.createObjectStore("images");
		}, n.onsuccess = () => e(n.result), n.onerror = () => {
			ue = null, t(n.error);
		};
	}), ue);
}
function fe(e) {
	return new Promise((t, n) => {
		e.oncomplete = () => t(), e.onerror = () => n(e.error), e.onabort = () => n(e.error ?? /* @__PURE__ */ Error("IndexedDB 事务中止"));
	});
}
function pe(e) {
	return new Promise((t, n) => {
		e.onsuccess = () => t(e.result), e.onerror = () => n(e.error);
	});
}
var me = (e, t) => `${e}\u0000${t}`;
async function he(e) {
	let t = await de(), n = await S(e.characterName), r = t.transaction(["packs", "images"], "readwrite"), i = r.objectStore("images");
	for (let t of n?.imageIds ?? []) i.delete(me(e.characterName, t));
	let a = 0;
	for (let t of e.images) a += t.bytes.byteLength, i.put(new Blob([t.bytes], { type: t.mime }), me(e.characterName, t.id));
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
	return r.objectStore("packs").put(o), await fe(r), o;
}
async function S(e) {
	return await pe((await de()).transaction("packs", "readonly").objectStore("packs").get(e)) ?? null;
}
async function ge() {
	return await pe((await de()).transaction("packs", "readonly").objectStore("packs").getAll());
}
async function _e(e) {
	let t = await S(e);
	if (!t) return;
	let n = (await de()).transaction(["packs", "images"], "readwrite"), r = n.objectStore("images");
	for (let n of t.imageIds) r.delete(me(e, n));
	n.objectStore("packs").delete(e), await fe(n);
}
async function ve(e, t) {
	return await pe((await de()).transaction("images", "readonly").objectStore("images").get(me(e, t))) ?? null;
}
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function ye(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var C = {}, be = [], xe = () => {}, Se = () => !1, Ce = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), we = (e) => e.startsWith("onUpdate:"), w = Object.assign, Te = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, Ee = Object.prototype.hasOwnProperty, T = (e, t) => Ee.call(e, t), E = Array.isArray, De = (e) => Ne(e) === "[object Map]", Oe = (e) => Ne(e) === "[object Set]", ke = (e) => Ne(e) === "[object Date]", D = (e) => typeof e == "function", O = (e) => typeof e == "string", Ae = (e) => typeof e == "symbol", k = (e) => typeof e == "object" && !!e, je = (e) => (k(e) || D(e)) && D(e.then) && D(e.catch), Me = Object.prototype.toString, Ne = (e) => Me.call(e), Pe = (e) => Ne(e).slice(8, -1), Fe = (e) => Ne(e) === "[object Object]", Ie = (e) => O(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Le = /* @__PURE__ */ ye(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), Re = 1e4, ze = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > Re && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, Be = /-\w/g, A = /* @__PURE__ */ ze((e) => e.replace(Be, (e) => e.slice(1).toUpperCase())), Ve = /\B([A-Z])/g, He = /* @__PURE__ */ ze((e) => e.replace(Ve, "-$1").toLowerCase()), Ue = /* @__PURE__ */ ze((e) => e.charAt(0).toUpperCase() + e.slice(1)), We = /* @__PURE__ */ ze((e) => e ? `on${Ue(e)}` : ""), Ge = (e, t) => !Object.is(e, t), Ke = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, qe = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Je = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, Ye, Xe = () => Ye ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function Ze(e) {
	if (E(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = O(r) ? tt(r) : Ze(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (O(e) || k(e)) return e;
}
var Qe = /;(?![^(]*\))/g, $e = /:([^]+)/, et = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function tt(e) {
	let t = {};
	return e.replace(et, (e) => e.startsWith("/*") ? "" : e).split(Qe).forEach((e) => {
		if (e) {
			let n = e.split($e);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function nt(e) {
	let t = "";
	if (O(e)) t = e;
	else if (E(e)) for (let n = 0; n < e.length; n++) {
		let r = nt(e[n]);
		r && (t += r + " ");
	}
	else if (k(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var rt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", it = /* @__PURE__ */ ye(rt);
rt + "";
function at(e) {
	return !!e || e === "";
}
function ot(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = ut(e[i], t[i], n);
	return r;
}
function st(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && ut(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function ct(e, t, n) {
	let r = De(e), i = De(t);
	if (r || i || (r = Oe(e), i = Oe(t), r || i)) return r && i ? st(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = T(e, r), a = T(t, r);
		if (i && !a || !i && a || !ut(e[r], t[r], n)) return !1;
	}
	return dt(e) === dt(t);
}
function lt(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function ut(e, t, n) {
	if (e === t) return !0;
	let r = ke(e), i = ke(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = Ae(e), i = Ae(t), r || i ? e === t : (r = E(e), i = E(t), r || i ? r && i ? lt(e, t, n, ot) : !1 : (r = k(e), i = k(t), r || i ? !r || !i ? !1 : lt(e, t, n, ct) : String(e) === String(t))));
}
function dt(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Ne(e) : String(e);
}
var ft = (e) => !!(e && e.__v_isRef === !0), j = (e) => O(e) ? e : e == null ? "" : E(e) || k(e) && (e.toString === Me || !D(e.toString)) ? ft(e) ? j(e.value) : JSON.stringify(e, pt, 2) : String(e), pt = (e, t) => ft(t) ? pt(e, t.value) : De(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[mt(t, r) + " =>"] = n, e), {}) } : Oe(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => mt(e)) } : Ae(t) ? mt(t) : k(t) && !E(t) && !Fe(t) ? String(t) : t, mt = (e, t = "") => Ae(e) ? `Symbol(${e.description ?? t})` : e, M, ht = class {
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
function gt() {
	return M;
}
var N, _t = /* @__PURE__ */ new WeakSet(), vt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, M && (M.active ? M.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, _t.has(this) && (_t.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || St(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Pt(this), Tt(this);
		let e = N, t = P;
		N = this, P = !0;
		try {
			return this.fn();
		} finally {
			Et(this), N = e, P = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) kt(e);
			this.deps = this.depsTail = void 0, Pt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? _t.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Dt(this) && this.run();
	}
	get dirty() {
		return Dt(this);
	}
}, yt = 0, bt, xt;
function St(e, t = !1) {
	e.flags |= 8, t ? (e.next = xt, xt = e) : (e.next = bt, bt = e);
}
function Ct() {
	yt++;
}
function wt() {
	if (--yt > 0) return;
	if (xt) {
		let e = xt;
		for (xt = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; bt;) {
		let t = bt;
		for (bt = void 0; t;) {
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
function Tt(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Et(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), kt(r), At(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Dt(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ot(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ot(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ft) || (e.globalVersion = Ft, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Dt(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = N, r = P;
	N = e, P = !0;
	try {
		Tt(e);
		let n = e.fn(e._value);
		(t.version === 0 || Ge(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		N = n, P = r, Et(e), e.flags &= -3;
	}
}
function kt(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) kt(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function At(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var P = !0, jt = [];
function Mt() {
	jt.push(P), P = !1;
}
function Nt() {
	let e = jt.pop();
	P = e === void 0 || e;
}
function Pt(e) {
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
var Ft = 0, It = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Lt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!N || !P || N === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== N) t = this.activeLink = new It(N, this), N.deps ? (t.prevDep = N.depsTail, N.depsTail.nextDep = t, N.depsTail = t) : N.deps = N.depsTail = t, Rt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = N.depsTail, t.nextDep = void 0, N.depsTail.nextDep = t, N.depsTail = t, N.deps === t && (N.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Ft++, this.notify(e);
	}
	notify(e) {
		Ct();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			wt();
		}
	}
};
function Rt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Rt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var zt = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ Symbol(""), Vt = /* @__PURE__ */ Symbol(""), Ht = /* @__PURE__ */ Symbol("");
function F(e, t, n) {
	if (P && N) {
		let t = zt.get(e);
		t || zt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Lt()), r.map = t, r.key = n), r.track();
	}
}
function Ut(e, t, n, r, i, a) {
	let o = zt.get(e);
	if (!o) {
		Ft++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ct(), t === "clear") o.forEach(s);
	else {
		let i = E(e), a = i && Ie(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Ht || !Ae(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Ht)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Bt)), De(e) && s(o.get(Vt)));
				break;
			case "delete":
				i || (s(o.get(Bt)), De(e) && s(o.get(Vt)));
				break;
			case "set": De(e) && s(o.get(Bt));
		}
	}
	wt();
}
function Wt(e) {
	let t = /* @__PURE__ */ L(e);
	return t === e || (F(t, "iterate", Ht), /* @__PURE__ */ I(e)) ? t : /* @__PURE__ */ An(e) ? /* @__PURE__ */ kn(e) ? t.map((e) => Nn(R(e))) : t.map(Nn) : t.map(R);
}
function Gt(e) {
	return F(e = /* @__PURE__ */ L(e), "iterate", Ht), e;
}
function Kt(e, t) {
	return /* @__PURE__ */ An(e) ? Nn(/* @__PURE__ */ kn(e) ? R(t) : t) : R(t);
}
var qt = {
	__proto__: null,
	[Symbol.iterator]() {
		return Jt(this, Symbol.iterator, (e) => Kt(this, e));
	},
	concat(...e) {
		return Wt(this).concat(...e.map((e) => E(e) ? Wt(e) : e));
	},
	entries() {
		return Jt(this, "entries", (e) => (e[1] = Kt(this, e[1]), e));
	},
	every(e, t) {
		return Zt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return Zt(this, "filter", e, t, (e) => e.map((e) => Kt(this, e)), arguments);
	},
	find(e, t) {
		return Zt(this, "find", e, t, (e) => Kt(this, e), arguments);
	},
	findIndex(e, t) {
		return Zt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return Zt(this, "findLast", e, t, (e) => Kt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return Zt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return Zt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return $t(this, "includes", e);
	},
	indexOf(...e) {
		return $t(this, "indexOf", e);
	},
	join(e) {
		return Wt(this).join(e);
	},
	lastIndexOf(...e) {
		return $t(this, "lastIndexOf", e);
	},
	map(e, t) {
		return Zt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return en(this, "pop");
	},
	push(...e) {
		return en(this, "push", e);
	},
	reduce(e, ...t) {
		return Qt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Qt(this, "reduceRight", e, t);
	},
	shift() {
		return en(this, "shift");
	},
	some(e, t) {
		return Zt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return en(this, "splice", e);
	},
	toReversed() {
		return Wt(this).toReversed();
	},
	toSorted(e) {
		return Wt(this).toSorted(e);
	},
	toSpliced(...e) {
		return Wt(this).toSpliced(...e);
	},
	unshift(...e) {
		return en(this, "unshift", e);
	},
	values() {
		return Jt(this, "values", (e) => Kt(this, e));
	}
};
function Jt(e, t, n) {
	let r = Gt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ I(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Yt(a.next(), n), i !== Xt[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => Yt(a._next(), n);
	}
	return a;
}
function Yt(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var Xt = Array.prototype;
function Zt(e, t, n, r, i, a) {
	let o = Gt(e), s = o !== e && !/* @__PURE__ */ I(e), c = o[t];
	if (c !== Xt[t]) {
		let t = c.apply(e, a);
		return s ? R(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, Kt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Qt(e, t, n, r) {
	let i = Gt(e), a = i !== e && !/* @__PURE__ */ I(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = Kt(e, t)), n.call(this, t, Kt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? Kt(e, c) : c;
}
function $t(e, t, n) {
	let r = /* @__PURE__ */ L(e);
	F(r, "iterate", Ht);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ jn(n[0]) ? (n[0] = /* @__PURE__ */ L(n[0]), r[t](...n)) : i;
}
function en(e, t, n = []) {
	Mt(), Ct();
	let r = (/* @__PURE__ */ L(e))[t].apply(e, n);
	return wt(), Nt(), r;
}
var tn = /* @__PURE__ */ ye("__proto__,__v_isRef,__isVue"), nn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ae));
function rn(e) {
	Ae(e) || (e = String(e));
	let t = /* @__PURE__ */ L(this);
	return F(t, "has", e), t.hasOwnProperty(e);
}
var an = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Cn : Sn : i ? xn : bn).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = E(e);
		if (!r) {
			let e;
			if (a && (e = qt[t])) return e;
			if (t === "hasOwnProperty") return rn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ z(e) ? e : n);
		if ((Ae(t) ? nn.has(t) : tn(t)) || (r || F(e, "get", t), i)) return o;
		if (/* @__PURE__ */ z(o)) {
			let e = a && Ie(t) ? o : o.value;
			return r && k(e) ? /* @__PURE__ */ Dn(e) : e;
		}
		return k(o) ? r ? /* @__PURE__ */ Dn(o) : /* @__PURE__ */ Tn(o) : o;
	}
}, on = class extends an {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = E(e) && Ie(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ An(i);
			if (!/* @__PURE__ */ I(n) && !/* @__PURE__ */ An(n) && (i = /* @__PURE__ */ L(i), n = /* @__PURE__ */ L(n)), !a && /* @__PURE__ */ z(i) && !/* @__PURE__ */ z(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : T(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ z(e) ? e : r);
		return e === /* @__PURE__ */ L(r) && s && (o ? Ge(n, i) && Ut(e, "set", t, n, i) : Ut(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = T(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Ut(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return Ae(t) && nn.has(t) || F(e, "has", t), n;
	}
	ownKeys(e) {
		return F(e, "iterate", E(e) ? "length" : Bt), Reflect.ownKeys(e);
	}
}, sn = class extends an {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, cn = /* @__PURE__ */ new on(), ln = /* @__PURE__ */ new sn(), un = /* @__PURE__ */ new on(!0), dn = (e) => e, fn = (e) => Reflect.getPrototypeOf(e);
function pn(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ L(i), o = De(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? dn : t ? Nn : R;
		return !t && F(a, "iterate", c ? Vt : Bt), w(Object.create(l), { next() {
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
function mn(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function hn(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ L(r), a = /* @__PURE__ */ L(n);
			e || (Ge(n, a) && F(i, "get", n), F(i, "get", a));
			let { has: o } = fn(i), s = t ? dn : e ? Nn : R;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && F(/* @__PURE__ */ L(t), "iterate", Bt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ L(n), i = /* @__PURE__ */ L(t);
			return e || (Ge(t, i) && F(r, "has", t), F(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ L(a), s = t ? dn : e ? Nn : R;
			return !e && F(o, "iterate", Bt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return w(n, e ? {
		add: mn("add"),
		set: mn("set"),
		delete: mn("delete"),
		clear: mn("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ L(this), r = fn(n), i = /* @__PURE__ */ L(e), a = !t && !/* @__PURE__ */ I(e) && !/* @__PURE__ */ An(e) ? i : e;
			return r.has.call(n, a) || Ge(e, a) && r.has.call(n, e) || Ge(i, a) && r.has.call(n, i) || (n.add(a), Ut(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ I(n) || /* @__PURE__ */ An(n) || (n = /* @__PURE__ */ L(n));
			let r = /* @__PURE__ */ L(this), { has: i, get: a } = fn(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ L(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? Ge(n, s) && Ut(r, "set", e, n, s) : Ut(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ L(this), { has: n, get: r } = fn(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ L(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Ut(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ L(this), t = e.size !== 0, n = e.clear();
			return t && Ut(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = pn(r, e, t);
	}), n;
}
function gn(e, t) {
	let n = hn(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(T(n, i) && i in r ? n : r, i, a);
}
var _n = { get: /* @__PURE__ */ gn(!1, !1) }, vn = { get: /* @__PURE__ */ gn(!1, !0) }, yn = { get: /* @__PURE__ */ gn(!0, !1) }, bn = /* @__PURE__ */ new WeakMap(), xn = /* @__PURE__ */ new WeakMap(), Sn = /* @__PURE__ */ new WeakMap(), Cn = /* @__PURE__ */ new WeakMap();
function wn(e) {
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
function Tn(e) {
	return /* @__PURE__ */ An(e) ? e : On(e, !1, cn, _n, bn);
}
// @__NO_SIDE_EFFECTS__
function En(e) {
	return On(e, !1, un, vn, xn);
}
// @__NO_SIDE_EFFECTS__
function Dn(e) {
	return On(e, !0, ln, yn, Sn);
}
function On(e, t, n, r, i) {
	if (!k(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = wn(Pe(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function kn(e) {
	return /* @__PURE__ */ An(e) ? /* @__PURE__ */ kn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function An(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function jn(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ L(t) : e;
}
function Mn(e) {
	return !T(e, "__v_skip") && Object.isExtensible(e) && qe(e, "__v_skip", !0), e;
}
var R = (e) => k(e) ? /* @__PURE__ */ Tn(e) : e, Nn = (e) => k(e) ? /* @__PURE__ */ Dn(e) : e;
// @__NO_SIDE_EFFECTS__
function z(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Pn(e) {
	return In(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Fn(e) {
	return In(e, !0);
}
function In(e, t) {
	return /* @__PURE__ */ z(e) ? e : new Ln(e, t);
}
var Ln = class {
	constructor(e, t) {
		this.dep = new Lt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ L(e), this._value = t ? e : R(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ I(e) || /* @__PURE__ */ An(e);
		e = n ? e : /* @__PURE__ */ L(e), Ge(e, t) && (this._rawValue = e, this._value = n ? e : R(e), this.dep.trigger());
	}
};
function B(e) {
	return /* @__PURE__ */ z(e) ? e.value : e;
}
var Rn = {
	get: (e, t, n) => t === "__v_raw" ? e : B(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ z(i) && !/* @__PURE__ */ z(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function zn(e) {
	return /* @__PURE__ */ kn(e) ? e : new Proxy(e, Rn);
}
var Bn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Lt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ft - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && N !== this) return St(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Ot(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Vn(e, t, n = !1) {
	let r, i;
	return D(e) ? r = e : (r = e.get, i = e.set), new Bn(r, i, n);
}
var Hn = {}, Un = /* @__PURE__ */ new WeakMap(), Wn = void 0;
function Gn(e, t = !1, n = Wn) {
	if (n) {
		let t = Un.get(n);
		t || Un.set(n, t = []), t.push(e);
	}
}
function Kn(e, t, n = C) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ I(e) || i === !1 || i === 0 ? qn(e, 1) : qn(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ z(e) ? (d = () => e.value, m = /* @__PURE__ */ I(e)) : /* @__PURE__ */ kn(e) ? (d = () => l(e), m = !0) : E(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ kn(e) || /* @__PURE__ */ I(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ z(e)) return e.value;
		if (/* @__PURE__ */ kn(e)) return l(e);
		if (D(e)) return c ? c(e, 2) : e();
	})) : d = D(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			Mt();
			try {
				f();
			} finally {
				Nt();
			}
		}
		let t = Wn;
		Wn = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			Wn = t;
		}
	} : xe, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => qn(e(), t);
	}
	let g = gt(), _ = () => {
		u.stop(), g && g.active && Te(g.effects, u);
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
	let v = h ? Array(e.length).fill(Hn) : Hn, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => Ge(e, v[t])) : Ge(n, v))) {
					let e = Wn;
					Mt();
					try {
						f && f(), Wn = u;
						let e = [
							n,
							v === Hn ? void 0 : h && v[0] === Hn ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						Wn = e, Nt();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new vt(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => Gn(e, !1, u), f = u.onStop = () => {
		let e = Un.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			Un.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function qn(e, t = 1e400, n) {
	if (t <= 0 || !k(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ z(e)) qn(e.value, t, n);
	else if (E(e)) for (let r = 0; r < e.length; r++) qn(e[r], t, n);
	else if (Oe(e) || De(e)) e.forEach((e) => {
		qn(e, t, n);
	});
	else if (Fe(e)) {
		for (let r in e) qn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && qn(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Jn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Yn(e, t, n);
	}
}
function V(e, t, n, r) {
	if (D(e)) {
		let i = Jn(e, t, n, r);
		return i && je(i) && i.catch((e) => {
			Yn(e, t, n, void 0, !0);
		}), i;
	}
	if (E(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(V(e[a], t, n, r));
		return i;
	}
}
function Yn(e, t, n, r = !0, i = !1) {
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
			Mt(), Jn(o, null, 10, [
				e,
				a,
				s
			]), Nt();
			return;
		}
	}
	Xn(e, n, a, r, s);
}
function Xn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var H = [], U = -1, Zn = [], Qn = null, $n = 0, er = /* @__PURE__ */ Promise.resolve(), tr = null;
function nr(e) {
	let t = tr || er;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function rr(e) {
	let t = U + 1, n = H.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = H[r], a = dr(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function ir(e) {
	if (!(e.flags & 1)) {
		let t = dr(e), n = H[H.length - 1];
		!n || !(e.flags & 2) && t >= dr(n) ? H.push(e) : H.splice(rr(t), 0, e), e.flags |= 1, ar();
	}
}
function ar() {
	tr ||= er.then(fr);
}
function or(e) {
	if (!E(e)) Qn && e.id === -1 ? Qn.splice($n + 1, 0, e) : e.flags & 1 || (Zn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Zn.push(e[t]);
	ar();
}
function sr(e, t, n, r = U + 1) {
	for (; r < H.length; r++) {
		let n = H[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			H.splice(r, 1), r = e ? r - 1 : U, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function cr(e, t, n = 0) {
	if (Zn.length) {
		let e = Zn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Zn.length; i++) {
				let a = Zn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Zn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => dr(e) - dr(t));
		if (Zn.length = r, Qn) {
			for (let e = 0; e < i.length; e++) Qn.push(i[e]);
			return;
		}
		for (Qn = i, $n = 0; $n < Qn.length; $n++) {
			let e = Qn[$n];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Qn = null, $n = 0;
	}
}
var lr = !1;
function ur(e, t) {
	if (lr) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Zn);
	e(), lr = !0;
	try {
		sr(void 0, t), cr(void 0, n, t);
	} finally {
		lr = !1;
	}
}
var dr = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function fr(e) {
	try {
		for (U = 0; U < H.length; U++) {
			let e = H[U];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Jn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; U < H.length; U++) {
			let e = H[U];
			e && (e.flags &= -2);
		}
		U = -1, H.length = 0, cr(e), tr = null, (H.length || Zn.length) && fr(e);
	}
}
var W = null, pr = null;
function mr(e) {
	let t = W;
	return W = e, pr = e && e.type.__scopeId || null, t;
}
function hr(e, t = W, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Da(-1);
		let i = mr(t), a = wa.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = wa.length; e > a; e--) Ta();
			mr(i), r._d && Da(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function gr(e, t, n, r) {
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
		l && (Mt(), V(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), Nt());
	}
}
function _r(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function vr(e, t, n = !1) {
	let r = Ya();
	if (r || Ai) {
		let i = Ai ? Ai._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && D(t) ? t.call(r && r.proxy) : t;
	}
}
var yr = /* @__PURE__ */ Symbol.for("v-scx"), br = () => vr(yr);
function xr(e, t, n) {
	return Sr(e, t, n);
}
function Sr(e, t, n = C) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = w({}, n), c = t && r || !t && a !== "post", l;
	if (to) {
		if (a === "sync") {
			let e = br();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = xe, e.resume = xe, e.pause = xe, e;
		}
	}
	let u = Q;
	s.call = (e, t, n) => V(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, K(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : ir(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = Kn(e, t, s);
	return to && (l ? l.push(f) : c && f()), f;
}
function Cr(e, t, n) {
	let r = this.proxy, i = O(e) ? e.includes(".") ? wr(r, e) : () => r[e] : e.bind(r, r), a;
	D(t) ? a = t : (a = t.handler, n = t);
	let o = Qa(this), s = Sr(i, a.bind(r), n);
	return o(), s;
}
function wr(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Tr = /* @__PURE__ */ Symbol("_vte"), Er = (e) => e.__isTeleport, Dr = /* @__PURE__ */ Symbol("_leaveCb");
function Or(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Sa) {
			t = n;
			break;
		}
	}
	return t;
}
function kr(e) {
	if (!zr(e)) return Er(e.type) && e.children ? Or(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && D(n.default)) return n.default();
	}
}
function Ar(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Ar(Er(n.type) && kr(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Ar(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === q && E(e.children)) {
		let n = Li(e.children, !1);
		n && Ar(n, t);
	}
}
function jr(e) {
	if (e.component) return jr(e.component.subTree);
	if (e.type === q) {
		let t = E(e.children) && Li(e.children, !1);
		return t ? jr(t) : void 0;
	}
	if (e.type !== Sa) return e;
}
// @__NO_SIDE_EFFECTS__
function Mr(e, t) {
	return D(e) ? /* @__PURE__ */ w({ name: e.name }, t, { setup: e }) : e;
}
function Nr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Pr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Fr = /* @__PURE__ */ new WeakMap();
function Ir(e, t, n, r, i = !1) {
	if (E(e)) {
		e.forEach((e, a) => Ir(e, t && (E(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Rr(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Ir(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? lo(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === C ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ L(d), p = d === C ? Se : (e) => !Pr(u, e) && T(f, e), m = (e, t) => !(t && Pr(u, t));
	if (l != null && l !== c) {
		if (Lr(t), O(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ z(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (D(c)) Jn(c, s, 12, [o, u]);
	else {
		let t = O(c), r = /* @__PURE__ */ z(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) E(n) && Te(n, a);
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
					s(), Fr.delete(e);
				};
				t.id = -1, Fr.set(e, t), K(t, n);
			} else Lr(e), s();
		}
	}
}
function Lr(e) {
	let t = Fr.get(e);
	t && (t.flags |= 8, Fr.delete(e));
}
Xe().requestIdleCallback, Xe().cancelIdleCallback;
var Rr = (e) => !!e.type.__asyncLoader, zr = (e) => e.type.__isKeepAlive;
function Br(e, t) {
	Hr(e, "a", t);
}
function Vr(e, t) {
	Hr(e, "da", t);
}
function Hr(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Wr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) zr(e.parent.vnode) && Ur(r, t, n, e), e = e.parent;
	}
}
function Ur(e, t, n, r) {
	let i = Wr(t, e, r, !0), a = Wr("um", () => Te(r[t], i), n);
	a.flags = 16;
}
function Wr(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Mt();
			let i = Qa(n), a = V(t, n, e, r);
			return i(), Nt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Gr = (e) => (t, n = Q) => {
	to && e !== "sp" || Wr(e, (...e) => t(...e), n);
}, Kr = Gr("bm"), qr = Gr("m"), Jr = Gr("bu"), Yr = Gr("u"), Xr = Gr("bum"), Zr = Gr("um"), Qr = Gr("sp"), $r = Gr("rtg"), ei = Gr("rtc");
function ti(e, t = Q) {
	Wr("ec", e, t);
}
var ni = "components", ri = /* @__PURE__ */ Symbol.for("v-ndc");
function ii(e) {
	return O(e) ? ai(ni, e, !1) || e : e || ri;
}
function ai(e, t, n = !0, r = !1) {
	let i = W || Q;
	if (i) {
		let n = i.type;
		if (e === ni) {
			let e = uo(n, !1);
			if (e && (e === t || e === A(t) || e === Ue(A(t)))) return n;
		}
		let a = oi(i[e] || n[e], t) || oi(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function oi(e, t) {
	return e && (e[t] || e[A(t)] || e[Ue(A(t))]);
}
function si(e, t, n, r) {
	let i, a = n && n[r], o = E(e);
	if (o || O(e)) {
		let n = o && /* @__PURE__ */ kn(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ I(e), s = /* @__PURE__ */ An(e), e = Gt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Nn(R(e[n])) : R(e[n]) : e[n], n, void 0, a && a[n]);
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
var ci = (e) => e ? eo(e) ? lo(e) : ci(e.parent) : null, li = /* @__PURE__ */ w(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => ci(e.parent),
	$root: (e) => ci(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => vi(e),
	$forceUpdate: (e) => e.f ||= () => {
		ir(e.update);
	},
	$nextTick: (e) => e.n ||= nr.bind(e.proxy),
	$watch: (e) => Cr.bind(e)
}), ui = (e, t) => e !== C && !e.__isScriptSetup && T(e, t), di = {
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
			else if (ui(r, t)) return o[t] = 1, r[t];
			else if (i !== C && T(i, t)) return o[t] = 2, i[t];
			else if (T(a, t)) return o[t] = 3, a[t];
			else if (n !== C && T(n, t)) return o[t] = 4, n[t];
			else pi && (o[t] = 0);
		}
		let l = li[t], u, d;
		if (l) return t === "$attrs" && F(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== C && T(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, T(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return ui(i, t) ? (i[t] = n, !0) : r !== C && T(r, t) ? (r[t] = n, !0) : T(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== C && s[0] !== "$" && T(e, s) || ui(t, s) || T(a, s) || T(r, s) || T(li, s) || T(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? T(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function fi(e) {
	return E(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var pi = !0;
function mi(e) {
	let t = vi(e), n = e.proxy, r = e.ctx;
	pi = !1, t.beforeCreate && gi(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: ee, render: te, renderTracked: b, renderTriggered: ne, errorCaptured: re, serverPrefetch: ie, expose: ae, inheritAttrs: oe, components: se, directives: ce, filters: le } = t;
	if (l && hi(l, r, null), o) for (let e in o) {
		let t = o[e];
		D(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		k(t) && (e.data = /* @__PURE__ */ Tn(t));
	}
	if (pi = !0, a) for (let e in a) {
		let t = a[e], i = $({
			get: D(t) ? t.bind(n, n) : D(t.get) ? t.get.bind(n, n) : xe,
			set: !D(t) && D(t.set) ? t.set.bind(n) : xe
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) _i(s[e], r, n, e);
	if (c) {
		let e = D(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			_r(t, e[t]);
		});
	}
	u && gi(u, e, "c");
	function x(e, t) {
		E(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (x(Kr, d), x(qr, f), x(Jr, p), x(Yr, m), x(Br, h), x(Vr, g), x(ti, re), x(ei, b), x($r, ne), x(Xr, v), x(Zr, ee), x(Qr, ie), E(ae)) {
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
	te && e.render === xe && (e.render = te), oe != null && (e.inheritAttrs = oe), se && (e.components = se), ce && (e.directives = ce), ie && Nr(e);
}
function hi(e, t, n = xe) {
	E(e) && (e = Ci(e));
	for (let n in e) {
		let r = e[n], i;
		i = k(r) ? "default" in r ? vr(r.from || n, r.default, !0) : vr(r.from || n) : vr(r), /* @__PURE__ */ z(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function gi(e, t, n) {
	V(E(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function _i(e, t, n, r) {
	let i = r.includes(".") ? wr(n, r) : () => n[r];
	if (O(e)) {
		let n = t[e];
		D(n) && xr(i, n);
	} else if (D(e)) xr(i, e.bind(n));
	else if (k(e)) {
		if (E(e)) e.forEach((e) => _i(e, t, n, r));
		else {
			let r = D(e.handler) ? e.handler.bind(n) : t[e.handler];
			D(r) && xr(i, r, e);
		}
	}
}
function vi(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => yi(c, e, o, !0)), yi(c, t, o)), k(t) && a.set(t, c), c;
}
function yi(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && yi(e, a, n, !0), i && i.forEach((t) => yi(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = bi[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var bi = {
	data: xi,
	props: Ti,
	emits: Ti,
	methods: wi,
	computed: wi,
	beforeCreate: G,
	created: G,
	beforeMount: G,
	mounted: G,
	beforeUpdate: G,
	updated: G,
	beforeDestroy: G,
	beforeUnmount: G,
	destroyed: G,
	unmounted: G,
	activated: G,
	deactivated: G,
	errorCaptured: G,
	serverPrefetch: G,
	components: wi,
	directives: wi,
	watch: Ei,
	provide: xi,
	inject: Si
};
function xi(e, t) {
	return t ? e ? function() {
		return w(D(e) ? e.call(this, this) : e, D(t) ? t.call(this, this) : t);
	} : t : e;
}
function Si(e, t) {
	return wi(Ci(e), Ci(t));
}
function Ci(e) {
	if (E(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function G(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function wi(e, t) {
	return e ? w(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ti(e, t) {
	return e ? E(e) && E(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : w(/* @__PURE__ */ Object.create(null), fi(e), fi(t ?? {})) : t;
}
function Ei(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = w(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = G(e[r], t[r]);
	return n;
}
function Di() {
	return {
		app: null,
		config: {
			isNativeTag: Se,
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
var Oi = 0;
function ki(e, t) {
	return function(n, r = null) {
		D(n) || (n = w({}, n)), r != null && !k(r) && (r = null);
		let i = Di(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Oi++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: po,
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
					let u = c._ceVNode || Pa(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, lo(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (V(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = Ai;
				Ai = c;
				try {
					return e();
				} finally {
					Ai = t;
				}
			}
		};
		return c;
	};
}
var Ai = null, ji = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${A(t)}Modifiers`] || e[`${He(t)}Modifiers`];
function Mi(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || C, i = n, a = t.startsWith("update:"), o = a && ji(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => O(e) ? e.trim() : e)), o.number && (i = i.map(Je)));
	let s, c = r[s = We(t)] || r[s = We(A(t))];
	!c && a && (c = r[s = We(He(t))]), c && V(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, V(l, e, 6, i);
	}
}
var Ni = /* @__PURE__ */ new WeakMap();
function Pi(e, t, n = !1) {
	let r = n ? Ni : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!D(e)) {
		let r = (e) => {
			let n = Pi(e, t, !0);
			n && (s = !0, w(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (k(e) && r.set(e, null), null) : (E(a) ? a.forEach((e) => o[e] = null) : w(o, a), k(e) && r.set(e, o), o);
}
function Fi(e, t) {
	return !e || !Ce(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), T(e, t[0].toLowerCase() + t.slice(1)) || T(e, He(t)) || T(e, t));
}
function Ii(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = mr(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = Ba(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = Ba(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Ri(s);
		}
	} catch (t) {
		wa.length = 0, Yn(t, e, 1), _ = Pa(Sa);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(we) && (v = zi(v, a)), y = La(y, v, !1, !0));
	}
	return n.dirs && (y = La(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Ar(Er(y.type) && kr(y) || y, n.transition), _ = y, mr(g), _;
}
function Li(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Aa(r)) {
			if (r.type !== Sa || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Ri = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || Ce(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, zi = (e, t) => {
	let n = {};
	for (let r in e) we(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Bi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Vi(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Hi(o, r, n) && !Fi(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Vi(r, o, l) : !!o;
	return !1;
}
function Vi(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!T(e, a) || Hi(t, e, a) && !Fi(n, a)) return !0;
	}
	return !1;
}
function Hi(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && k(r) && k(i) ? !ut(r, i) : r !== i;
}
function Ui({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Wi = {}, Gi = () => Object.create(Wi), Ki = (e) => Object.getPrototypeOf(e) === Wi;
function qi(e, t, n, r = !1) {
	let i = {}, a = Gi();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Yi(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ En(i) : e.type.props ? i : a, e.attrs = a;
}
function Ji(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ L(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Fi(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (T(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = A(o);
						i[t] = Xi(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		Yi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (T(t, a) || (r = He(a)) !== a && T(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Xi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && T(t, e) || (delete a[e], l = !0);
	}
	l && Ut(e.attrs, "set", "");
}
function Yi(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (Le(c)) continue;
		let l = t[c], u;
		i && T(i, u = A(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Fi(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ L(n), r = s || C;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = Xi(i, t, s, r[s], e, !T(r, s));
		}
	}
	return o;
}
function Xi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = T(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && D(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Qa(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === He(n)) && (r = !0));
	}
	return r;
}
var Zi = /* @__PURE__ */ new WeakMap();
function Qi(e, t, n = !1) {
	let r = n ? Zi : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (!D(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = Qi(e, t, !0);
			w(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return k(e) && r.set(e, be), be;
	if (E(a)) for (let e = 0; e < a.length; e++) {
		let t = A(a[e]);
		$i(t) && (o[t] = C);
	}
	else if (a) for (let e in a) {
		let t = A(e);
		if ($i(t)) {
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
function $i(e) {
	return e[0] !== "$" && !Le(e);
}
var ea = (e) => e === "_" || e === "_ctx" || e === "$stable", ta = (e) => E(e) ? e.map(Ba) : [Ba(e)], na = (e, t, n) => {
	if (t._n) return t;
	let r = hr((...e) => ta(t(...e)), n);
	return r._c = !1, r;
}, ra = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (ea(n)) continue;
		let i = e[n];
		if (D(i)) t[n] = na(n, i, r);
		else if (i != null) {
			let e = ta(i);
			t[n] = () => e;
		}
	}
}, ia = (e, t) => {
	let n = ta(t);
	e.slots.default = () => n;
}, aa = (e, t, n) => {
	for (let r in t) (n || !ea(r)) && (e[r] = t[r]);
}, oa = (e, t, n) => {
	let r = e.slots = Gi();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (aa(r, t, n), n && qe(r, "_", e, !0)) : ra(t, r);
	} else t && ia(e, t);
}, sa = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = C;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : aa(i, t, n) : (a = !t.$stable, ra(t, i)), o = t;
	} else t && (ia(e, t), o = { default: 1 });
	if (a) for (let e in i) !ea(e) && o[e] == null && delete i[e];
}, K = ba;
function ca(e) {
	return la(e);
}
function la(e, t) {
	let n = Xe();
	n.__VUE__ = !0;
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = xe, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !ja(e, t) && (r = Se(e), S(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === be && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case xa:
				g(e, t, n, r);
				break;
			case Sa:
				_(e, t, n, r);
				break;
			case Ca:
				e ?? v(t, n, r, o);
				break;
			case q:
				se(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? te(e, t, n, r, i, a, o, s, c) : d & 6 ? ce(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, we);
		}
		u != null && i ? Ir(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Ir(e.ref, null, a, e, !0);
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
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) b(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ie(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, b = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && re(e.children, f, null, i, s, ua(e, c), l, d), _ && gr(e, null, i, "created"), ne(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !Le(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Wa(p, i, e);
		}
		_ && gr(e, null, i, "beforeMount");
		let v = fa(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[ya] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && K(() => {
			try {
				p && Wa(p, i, e), v && g.enter(f), _ && gr(e, null, i, "mounted");
			} finally {}
		}, s);
	}, ne = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || va(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ne(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, re = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Va(e[l]) : Ba(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ie = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el, { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || C, m = t.props || C, h;
		if (n && da(n, !1), (h = m.onVnodeBeforeUpdate) && Wa(h, n, t, e), f && gr(t, e, n, "beforeUpdate"), n && da(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? ae(e.dynamicChildren, d, c, n, r, ua(t, i), o) : s || fe(e, t, c, null, n, r, ua(t, i), o, !1), l > 0) {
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
		((h = m.onVnodeUpdated) || f) && K(() => {
			h && Wa(h, n, t, e), f && gr(t, e, n, "updated");
		}, r);
	}, ae = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || _a(c), f = u && (c.type === q || !ja(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, oe = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== C) for (let o in t) !Le(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (Le(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, se = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), re(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ae(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && pa(e, t, !0)) : fe(e, t, n, f, a, o, c, l, u);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : x(e, t, c);
	}, le = (e, t, n, r, i, a, o) => {
		let s = e.component = Ja(e, r, i);
		if (zr(e) && (s.ctx.renderer = we), no(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ue, o, a), !e.el) {
				let r = s.subTree = Pa(Sa);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ue(s, e, t, n, i, a, o);
	}, x = (e, t, n) => {
		let r = t.component = e.component;
		if (Bi(e, t, n)) {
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
					let n = ha(e);
					if (n) {
						t && (t.el = c.el, de(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? K(t, i) : l());
							};
							t.flags = 48, K(t, i);
						});
						return;
					}
				}
				let u = t, f;
				da(e, !1), t ? (t.el = c.el, de(e, t, o)) : t = c, n && Ke(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Wa(f, s, t, c), da(e, !0);
				let p = Ii(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || _a(m)), Se(m), e, i, a), t.el = p.el, u === null && Ui(e, p.el), r && K(r, i), (f = t.props && t.props.onVnodeUpdated) && K(() => Wa(f, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Rr(t);
				if (da(e, !1), l && Ke(l), !m && (o = c && c.onVnodeBeforeMount) && Wa(o, d, t), da(e, !0), s && Te) {
					let t = () => {
						e.subTree = Ii(e), Te(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Ii(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && K(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					K(() => Wa(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Rr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && K(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new vt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => ir(u), da(e, !0), l();
	}, de = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Ji(e, t.props, r, n), sa(e, t.children, n), Mt(), sr(e), Nt();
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
		m & 8 ? (d & 16 && ye(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? me(l, f, n, r, i, a, o, s, c) : ye(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && re(f, n, r, i, a, o, s, c));
	}, pe = (e, t, n, r, i, a, o, s, c) => {
		e ||= be, t ||= be;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Va(t[f]) : Ba(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? ye(e, i, a, !0, !1, d) : re(t, n, r, i, a, o, s, c, d);
	}, me = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Va(t[l]) : Ba(t[l]);
			if (ja(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Va(t[f]) : Ba(t[f]);
			if (ja(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Va(t[l]) : Ba(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) S(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Va(t[l]) : Ba(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, ee = !1, te = 0, b = Array(y);
			for (l = 0; l < y; l++) b[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					S(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (b[_ - m] === 0 && ja(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? S(r, i, a, !0) : (b[u - m] = l + 1, u >= te ? te = u : ee = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let ne = ee ? ma(b) : be;
			for (_ = ne.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || _a(f) : r;
				b[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : ee && (_ < 0 || l !== ne[_] ? he(d, n, p, 2) : _--);
			}
		}
	}, he = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) he(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, we);
		else if (c === q) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) he(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === Ca) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[Dr] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), K(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[Dr];
					s._isLeaving && s[Dr](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, S = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Mt(), Ir(s, null, n, e, !0), Nt()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !Rr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Wa(_, t, e), u & 6) ve(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && gr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, we, r) : l && !l.hasOnce && (a !== q || d > 0 && d & 64) ? ye(l, t, n, !1, !0) : (a === q && d & 384 || !i && u & 16) && ye(c, t, n), r && ge(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && K(() => {
			_ && Wa(_, t, e), h && gr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ge = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === q;
		if (o && !a) {
			_e(n, r);
			return;
		}
		if (t === Ca) {
			ee(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? jr(e) : e, c = () => {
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
		ga(c), ga(l), r && Ke(r), i.stop(), a ? (a.flags |= 8, S(o, e, t, n)) : o && (o.transition = e.vnode.transition, S(o, e, t, n)), s && K(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, K(u, t);
	}, ye = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) S(e[o], t, n, r, i);
	}, Se = (e) => {
		if (e.shapeFlag & 6) return Se(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[Tr];
		return n ? f(n) : t;
	}, Ce = (e, t, n) => {
		ur(() => {
			e == null ? t._vnode && S(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : qa());
	}, we = {
		p: h,
		um: S,
		m: he,
		r: ge,
		mt: le,
		mc: re,
		pc: fe,
		pbc: ae,
		n: Se,
		o: e
	}, w, Te;
	return t && ([w, Te] = t(we)), {
		render: Ce,
		hydrate: w,
		createApp: ki(Ce, w)
	};
}
function ua({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function da({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function fa(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function pa(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (E(r) && E(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Va(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && pa(t, a)), a.type === xa && (a.patchFlag === -1 && (a = i[e] = Va(a)), a.el = t.el), a.type === Sa && !a.el && (a.el = t.el);
	}
}
function ma(e) {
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
function ha(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ha(t);
}
function ga(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function _a(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return _a(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? _a(n.activeBranch) : null;
}
var va = (e) => e.__isSuspense, ya = /* @__PURE__ */ Symbol("_deferredEnter");
function ba(e, t) {
	t && t.pendingBranch ? E(e) ? t.effects.push(...e) : t.effects.push(e) : or(e);
}
var q = /* @__PURE__ */ Symbol.for("v-fgt"), xa = /* @__PURE__ */ Symbol.for("v-txt"), Sa = /* @__PURE__ */ Symbol.for("v-cmt"), Ca = /* @__PURE__ */ Symbol.for("v-stc"), wa = [], J = null;
function Y(e = !1) {
	wa.push(J = e ? null : []);
}
function Ta() {
	wa.pop(), J = wa[wa.length - 1] || null;
}
var Ea = 1;
function Da(e, t = !1) {
	Ea += e, e < 0 && J && t && (J.hasOnce = !0);
}
function Oa(e) {
	return e.dynamicChildren = Ea > 0 ? J || be : null, Ta(), Ea > 0 && J && J.push(e), e;
}
function X(e, t, n, r, i, a) {
	return Oa(Z(e, t, n, r, i, a, !0));
}
function ka(e, t, n, r, i) {
	return Oa(Pa(e, t, n, r, i, !0));
}
function Aa(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function ja(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ma = ({ key: e }) => e ?? null, Na = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : O(e) || /* @__PURE__ */ z(e) || D(e) ? {
	i: W,
	r: e,
	k: t,
	f: !!n
} : e);
function Z(e, t = null, n = null, r = 0, i = null, a = e === q ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Ma(t),
		ref: t && Na(t),
		scopeId: pr,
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
		ctx: W
	};
	return s ? (Ha(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= O(n) ? 8 : 16), Ea > 0 && !o && J && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && J.push(c), c;
}
var Pa = Fa;
function Fa(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== ri || (e = Sa), Aa(e)) {
		let r = La(e, t, !0);
		return n && Ha(r, n), Ea > 0 && !a && J && (r.shapeFlag & 6 ? J[J.indexOf(e)] = r : J.push(r)), r.patchFlag = -2, r;
	}
	if (fo(e) && (e = e.__vccOpts), t) {
		t = Ia(t);
		let { class: e, style: n } = t;
		e && !O(e) && (t.class = nt(e)), k(n) && (/* @__PURE__ */ jn(n) && !E(n) && (n = w({}, n)), t.style = Ze(n));
	}
	let o = O(e) ? 1 : va(e) ? 128 : Er(e) ? 64 : k(e) ? 4 : D(e) ? 2 : 0;
	return Z(e, t, n, r, i, o, a, !0);
}
function Ia(e) {
	return e ? /* @__PURE__ */ jn(e) ? w({}, e) : Ki(e) ? w({}, e[oo] || e) : e : null;
}
function La(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Ua(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ma(l),
		ref: t && t.ref ? n && a ? E(a) ? a.concat(Na(t)) : [a, Na(t)] : Na(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== q ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && La(e.ssContent),
		ssFallback: e.ssFallback && La(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Ar(u, c.clone(u)), u;
}
function Ra(e = " ", t = 0) {
	return Pa(xa, null, e, t);
}
function za(e = "", t = !1) {
	return t ? (Y(), ka(Sa, null, e)) : Pa(Sa, null, e);
}
function Ba(e) {
	return e == null || typeof e == "boolean" ? Pa(Sa) : E(e) ? Pa(q, null, e.slice()) : Aa(e) ? Va(e) : Pa(xa, null, String(e));
}
function Va(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : La(e);
}
function Ha(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (E(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Ha(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Ki(t) ? t._ctx = W : r === 3 && W && (W.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (D(t)) {
		if (r & 65) {
			Ha(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: W
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Ra(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Ua(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = nt([t.class, r.class]));
		else if (e === "style") t.style = Ze([t.style, r.style]);
		else if (Ce(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(E(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !we(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Wa(e, t, n, r = null) {
	V(e, t, 7, [n, r]);
}
var Ga = /* @__PURE__ */ Di(), Ka = 0;
function qa() {
	return Ka;
}
function Ja(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Ga, a = {
		uid: Ka++,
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
		scope: new ht(!0),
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
		propsOptions: Qi(r, i),
		emitsOptions: Pi(r, i),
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Mi.bind(null, a), e.ce && e.ce(a), a;
}
var Q = null, Ya = () => Q || W, Xa, Za;
{
	let e = Xe(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Xa = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), Za = t("__VUE_SSR_SETTERS__", (e) => to = e);
}
var Qa = (e) => {
	let t = Q;
	return Xa(e), e.scope.on(), () => {
		e.scope.off(), Xa(t);
	};
}, $a = () => {
	Q && Q.scope.off(), Xa(null);
};
function eo(e) {
	return e.vnode.shapeFlag & 4;
}
var to = !1;
function no(e, t = !1, n = !1) {
	t && Za(t);
	let { props: r, children: i } = e.vnode, a = eo(e);
	qi(e, r, a, t), oa(e, i, n || t);
	let o = a ? ro(e, t) : void 0;
	return t && Za(!1), o;
}
function ro(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, di);
	let { setup: r } = n;
	if (r) {
		Mt();
		let n = e.setupContext = r.length > 1 ? co(e) : null, i = Qa(e), a = Jn(r, e, 0, [e.props, n]), o = je(a);
		if (Nt(), i(), (o || e.sp) && !Rr(e) && Nr(e), o) {
			if (a.then($a, $a), t) return a.then((n) => {
				Za(!0);
				try {
					io(e, n, t);
				} finally {
					Za(!1);
				}
			}).catch((t) => {
				Yn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else io(e, a, t);
	} else ao(e, t);
}
function io(e, t, n) {
	D(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : k(t) && (e.setupState = zn(t)), ao(e, n);
}
function ao(e, t, n) {
	let r = e.type;
	e.render ||= r.render || xe;
	{
		let t = Qa(e);
		Mt();
		try {
			mi(e);
		} finally {
			Nt(), t();
		}
	}
}
var oo = /* @__PURE__ */ Symbol(), so = { get(e, t) {
	return F(e, "get", ""), t === oo ? e : e[t];
} };
function co(e) {
	return {
		attrs: new Proxy(e.attrs, so),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function lo(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(zn(Mn(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in li) return li[n](e);
		},
		has(e, t) {
			return t in e || t in li;
		}
	}) : e.proxy;
}
function uo(e, t = !0) {
	return D(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function fo(e) {
	return D(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ Vn(e, t, to), po = "3.5.46", mo = void 0, ho = typeof window < "u" && window.trustedTypes;
if (ho) try {
	mo = /* @__PURE__ */ ho.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var go = mo ? (e) => mo.createHTML(e) : (e) => e, _o = "http://www.w3.org/2000/svg", vo = "http://www.w3.org/1998/Math/MathML", yo = typeof document < "u" ? document : null, bo = yo && /* @__PURE__ */ yo.createElement("template"), xo = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? yo.createElementNS(_o, e) : t === "mathml" ? yo.createElementNS(vo, e) : n ? yo.createElement(e, { is: n }) : yo.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => yo.createTextNode(e),
	createComment: (e) => yo.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => yo.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			bo.innerHTML = go(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = bo.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, So = /* @__PURE__ */ Symbol("_vtc");
function Co(e, t, n) {
	let r = e[So];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var wo = /* @__PURE__ */ Symbol("_vod"), To = /* @__PURE__ */ Symbol("_vsh"), Eo = /* @__PURE__ */ Symbol(""), Do = /(?:^|;)\s*display\s*:/;
function Oo(e, t, n) {
	let r = e.style, i = O(n), a = !1;
	if (n && !i) {
		if (t) {
			if (O(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ao(r, t, "");
			}
			else for (let e in t) n[e] ?? Ao(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ao(r, i, "") : Po(e, i, !O(t) && t ? t[i] : void 0, o) || Ao(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Eo];
			e && (n += ";" + e), r.cssText = n, a = Do.test(n);
		}
	} else t && e.removeAttribute("style");
	wo in e && (i && t === n || (e[wo] = a ? r.display : ""), e[To] && (r.display = "none"));
}
var ko = /\s*!important$/;
function Ao(e, t, n) {
	if (E(n)) n.forEach((n) => Ao(e, t, n));
	else if (n ??= "", t.startsWith("--")) ko.test(n) ? e.setProperty(t, n.replace(ko, ""), "important") : e.setProperty(t, n);
	else {
		let r = No(e, t);
		ko.test(n) ? e.setProperty(He(r), n.replace(ko, ""), "important") : e[r] = n;
	}
}
var jo = [
	"Webkit",
	"Moz",
	"ms"
], Mo = {};
function No(e, t) {
	let n = Mo[t];
	if (n) return n;
	let r = A(t);
	if (r !== "filter" && r in e) return Mo[t] = r;
	r = Ue(r);
	for (let n = 0; n < jo.length; n++) {
		let i = jo[n] + r;
		if (i in e) return Mo[t] = i;
	}
	return t;
}
function Po(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && O(r) && n === r;
}
var Fo = "http://www.w3.org/1999/xlink";
function Io(e, t, n, r, i, a = it(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Fo, t.slice(6, t.length)) : e.setAttributeNS(Fo, t, n) : n == null || a && !at(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : Ae(n) ? String(n) : n);
}
function Lo(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? go(n) : n);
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
		r === "boolean" ? n = at(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Ro(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function zo(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Bo = /* @__PURE__ */ Symbol("_vei");
function Vo(e, t, n, r, i = null) {
	let a = e[Bo] || (e[Bo] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Wo(t);
		r ? Ro(e, n, a[t] = Jo(r, i), s) : o && (zo(e, n, o, s), a[t] = void 0);
	}
}
var Ho = /(Once|Passive|Capture)$/, Uo = /^on:?(?:Once|Passive|Capture)$/;
function Wo(e) {
	let t, n;
	for (; (n = e.match(Ho)) && !Uo.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : He(e.slice(2)), t];
}
var Go = 0, Ko = /* @__PURE__ */ Promise.resolve(), qo = () => Go ||= (Ko.then(() => Go = 0), Date.now());
function Jo(e, t) {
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
				e && V(e, t, 5, a);
			}
		} else V(r, t, 5, [e]);
	};
	return n.value = e, n.attached = qo(), n;
}
var Yo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Xo = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Co(e, r, o) : t === "style" ? Oo(e, n, r) : Ce(t) ? we(t) || Vo(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Zo(e, t, r, o)) ? (Lo(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Io(e, t, r, o, a, t !== "value")) : e._isVueCE && (Qo(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !O(r))) ? Lo(e, A(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Io(e, t, r, o));
};
function Zo(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Yo(t) && D(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Yo(t) && O(n) ? !1 : t in e;
}
function Qo(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = A(t);
	return Array.isArray(n) ? n.some((e) => A(e) === r) : Object.keys(n).some((e) => A(e) === r);
}
var $o = /* @__PURE__ */ w({ patchProp: Xo }, xo), es;
function ts() {
	return es ||= ca($o);
}
var ns = ((...e) => {
	let t = ts().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = is(e);
		if (!r) return;
		let i = t._component;
		D(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, rs(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function rs(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function is(e) {
	return O(e) ? document.querySelector(e) : e;
}
// src/assets/match.ts
function as(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	let r = /* @__PURE__ */ new Set([...Object.keys(e.characters), ...Object.keys(e.characterOutfits)]);
	if (r.has(n)) return n;
	for (let t of r) if ((e.characterAliases[t] ?? []).includes(n)) return t;
	return null;
}
function os(e, t, n, r) {
	if (!e) return null;
	let i = String(t ?? "").trim();
	if (i && e[i]) return {
		ref: e[i],
		slot: i,
		quality: "exact"
	};
	let a = y(i, n);
	if (a && e[a]) return {
		ref: e[a],
		slot: a,
		quality: "group"
	};
	for (let t of ee(a)) if (e[t]) return {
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
function ss(e, t, n, r, i = "") {
	let a = as(e, n), o = {
		ref: null,
		character: a ?? n,
		slot: "",
		outfit: "",
		quality: "none"
	};
	if (!a) return o;
	let s = String(i ?? "").trim();
	if (s) {
		let n = os(e.characterOutfits[a]?.[s]?.moods, r, t.moodGroups, !1);
		if (n) return {
			...n,
			character: a,
			outfit: s
		};
	}
	let c = os(e.characters[a], r, t.moodGroups, !0);
	return c ? {
		...c,
		character: a,
		outfit: ""
	} : o;
}
function cs(e, t, n) {
	let r = String(t ?? "").trim();
	if (!r || !e) return null;
	if (e[r] != null) return r;
	let i = y(r, n.length ? n : [{
		label: r,
		words: []
	}]);
	return i && e[i] != null ? i : null;
}
function ls(e, t) {
	let n = String(t ?? "").trim();
	if (!n) return null;
	if (e.scenes[n] != null) return n;
	for (let [t, r] of Object.entries(e.scenes)) if (typeof r == "object" && Array.isArray(r.words) && r.words.includes(n)) return t;
	return null;
}
function us(e, t, n) {
	let r = ls(e, n.location), i = r ?? (e.scenes.默认 == null ? null : "默认");
	if (!i) return {
		ref: null,
		scene: "",
		quality: "none"
	};
	let a = e.scenes[i], o = typeof a == "string" ? { url: a } : a, s = r ? "exact" : "default", c = cs(o.times, n.time, t.timeGroups);
	if (c && o.times) {
		let e = o.times[c], r = typeof e == "string" ? { url: e } : e, a = cs(r.weathers, n.weather, t.weatherGroups);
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
function ds(e) {
	let t = e.ctx(), n = Array.isArray(t.characters) ? t.characters : [];
	if (t.groupId != null && Array.isArray(t.groups)) {
		let e = t.groups.find((e) => e?.id === t.groupId);
		return (Array.isArray(e?.members) ? e.members : []).map((e) => n.find((t) => t.avatar === e)?.name ?? "").filter(Boolean);
	}
	let r = (t.characterId == null ? void 0 : n[Number(t.characterId)])?.name ?? (typeof t.name2 == "string" ? t.name2 : "");
	return r ? [r] : [];
}
function fs() {
	let e = /* @__PURE__ */ Pn([]), t = /* @__PURE__ */ Pn(0), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	function i() {
		let t = [], n = [], r = [];
		for (let i of e.value) t = v(t, i.moodGroups), n = v(n, i.timeGroups), r = v(r, i.weatherGroups);
		return {
			moodGroups: t,
			timeGroups: n,
			weatherGroups: r
		};
	}
	async function a(t) {
		let n = [];
		for (let e of t) {
			let t = await S(e);
			t && n.push(t);
		}
		e.value = n;
	}
	function o(e, i) {
		t.value;
		let a = ce(i);
		if (!a) return {
			url: i,
			pending: !1
		};
		let o = `${e.characterName}\u0000${a}`, s = n.get(o);
		return s ? {
			url: s,
			pending: !1
		} : (r.has(o) || (r.add(o), ve(e.characterName, a).then((e) => {
			e && n.set(o, URL.createObjectURL(e)), r.delete(o), t.value++;
		})), {
			url: null,
			pending: !0
		});
	}
	function s(t, n, r = "") {
		let a = i();
		for (let i of e.value) {
			let e = ss(i.library, a, t, n, r);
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
			let e = us(r.library, n, t);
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
var ps = "ST-GaL", ms = 1, hs = 0, gs = 40, _s = "【演出标签】正文中用以下标签标注演出，标签外的文字视为旁白：\n- 场景切换：[igs-scene:地点|时间|天气]（地点变化或时间推移时写，放在该段开头）\n- 角色台词：[igs-char:角色名|表情|台词]，换装时写 [igs-char:角色名|表情|服装|台词]\n- 内心独白：[igs-thought:角色名|表情|内容]\n每句台词单独一个标签；角色名保持一致；表情用一个简短情绪词。";
function vs(e) {
	return e.length > gs ? `${e.slice(0, gs).join("、")}等` : e.join("、");
}
function ys(e) {
	let t = [];
	for (let n of e) {
		let e = n.library;
		for (let [n, r] of Object.entries(e.characters)) {
			let i = Object.keys(r), a = Object.keys(e.characterOutfits[n] ?? {}), o = e.characterAliases[n] ?? [], s = `- ${n}`;
			o.length && (s += `（又称${vs(o)}）`), i.length && (s += `：表情 ${vs(i)}`), a.length && (s += `；服装 ${vs(a)}`), t.push(s);
		}
		for (let [n, r] of Object.entries(e.characterOutfits)) e.characters[n] || t.push(`- ${n}：服装 ${vs(Object.keys(r))}`);
	}
	let n = [...new Set(e.flatMap((e) => Object.keys(e.library.scenes)).filter((e) => e !== "默认"))], r = [];
	return t.length && r.push("可用角色立绘（优先使用列出的名字与表情）：", ...t), n.length && r.push(`可用场景：${vs(n)}`), r.join("\n");
}
function bs(e) {
	let t = ys(e);
	return t ? `${_s}\n${t}` : _s;
}
function xs(e, t, n) {
	let r = e.ctx();
	if (typeof r.setExtensionPrompt != "function") {
		console.warn("[ST-GaL] 宿主不支持 setExtensionPrompt，跳过提示词注入。");
		return;
	}
	let i = t.prompt.enabled ? bs(n) : "";
	r.setExtensionPrompt(ps, i, ms, t.prompt.depth, !1, hs);
}
// src/prompt/sync.ts
async function Ss(e, t) {
	let n = [];
	for (let t of ds(e)) try {
		let e = await S(t);
		e && n.push(e);
	} catch (e) {
		console.warn("[ST-GaL] 读取图包失败", t, e);
	}
	xs(e, t, n);
}
function Cs(e, t) {
	let n = e.ctx(), r = n.eventTypes.CHAT_CHANGED;
	r && n.eventSource.on(r, () => void Ss(e, t)), Ss(e, t);
}
// src/ui/settings-panel.ts
var ws = "stgal-settings-panel";
function Ts(e) {
	return e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
function Es(e) {
	return e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
function Ds(e, t) {
	let n = globalThis.toastr;
	n?.[e] ? n[e](t, "ST-GaL") : console.info(`[ST-GaL] ${t}`);
}
function Os(e, t, n) {
	let r = document.getElementById("extensions_settings2") ?? document.getElementById("extensions_settings");
	if (!r) {
		console.warn("[ST-GaL] 未找到扩展设置容器，跳过设置面板。");
		return;
	}
	if (document.getElementById(ws)) return;
	let i = document.createElement("div");
	i.id = ws, i.innerHTML = `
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
                <b>角色图包（igs-character-card）</b>
                <div class="stgal-pack-list" data-stgal="packs"><small>读取中…</small></div>
                <div class="stgal-settings-actions">
                    <button type="button" class="menu_button" data-stgal="import">导入图包 .zip</button>
                    <button type="button" class="menu_button" data-stgal="open">打开演出</button>
                </div>
                <input type="file" accept=".zip,application/zip" data-stgal="file" hidden>
                <small class="stgal-settings-version">v0.1.0 · ${e.kind === "tauritavern" ? "TauriTavern" : "SillyTavern"}</small>
            </div>
        </div>
    `;
	let o = (e) => i.querySelector(`[data-stgal="${e}"]`);
	o("wand").addEventListener("change", (n) => {
		t.entry.wand = n.target.checked, f(t), a(e);
	}), o("prompt").addEventListener("change", (n) => {
		t.prompt.enabled = n.target.checked, a(e), Ss(e, t);
	}), o("depth").addEventListener("change", (n) => {
		let r = Number(n.target.value);
		t.prompt.depth = Number.isInteger(r) && r >= 0 && r <= 100 ? r : 1, n.target.value = String(t.prompt.depth), a(e), Ss(e, t);
	}), o("open").addEventListener("click", () => n.openReader());
	let s = o("file");
	o("import").addEventListener("click", () => s.click()), s.addEventListener("change", async () => {
		let n = s.files?.[0];
		if (s.value = "", n) {
			try {
				Ds("success", `已导入角色卡「${await ks(n)}」的图包，打开同名角色卡即可使用。`);
			} catch (e) {
				Ds("error", `导入失败：${e.message}`);
			}
			await l(), Ss(e, t);
		}
	});
	let c = o("packs");
	c.addEventListener("click", async (n) => {
		let r = n.target.closest("[data-stgal-delete]");
		if (!r) return;
		let i = r.dataset.stgalDelete ?? "";
		confirm(`删除角色卡「${i}」的图包？`) && (await _e(i), await l(), Ss(e, t));
	});
	async function l() {
		try {
			let e = await ge();
			c.innerHTML = e.length ? e.map((e) => `
                    <div class="stgal-pack-item">
                        <span>${Ts(e.characterName)}
                            <span class="stgal-pack-meta">${Object.keys(e.library.characters).length} 角色 · ${Object.keys(e.library.scenes).length} 场景 · ${e.imageIds.length} 图 · ${Es(e.bytes)}</span>
                        </span>
                        <button type="button" class="menu_button" data-stgal-delete="${Ts(e.characterName)}">删除</button>
                    </div>`).join("") : "<small>尚未导入图包。</small>";
		} catch (e) {
			c.innerHTML = `<small>素材库不可用：${Ts(String(e?.message ?? e))}</small>`;
		}
	}
	r.appendChild(i), l();
}
async function ks(e) {
	let t = se(new Uint8Array(await e.arrayBuffer()));
	return await he(t), t.characterName;
}
// src/host/chat.ts
function As(e, t) {
	return {
		index: t,
		name: String(e?.name ?? ""),
		isUser: !!e?.is_user,
		isSystem: !!e?.is_system,
		text: String(e?.mes ?? "")
	};
}
async function js(e) {
	let t = e.ctx().chat;
	return e.kind === "tauritavern" && t.some((e) => e == null) ? Ms(e, t.length) : t.map((e, t) => As(e, t));
}
async function Ms(e, t) {
	let n = e.tt?.api?.chat;
	if (!n) return e.ctx().chat.map((e, t) => As(e, t));
	let r = n.current.handle(), i = Array(t), a = await r.history.tail({ limit: 200 });
	for (; a.messages.forEach((e, t) => {
		let n = a.startIndex + t;
		i[n] = As(e, n);
	}), a.hasMoreBefore;) a = await r.history.before(a, { limit: 200 });
	for (let e = 0; e < i.length; e++) i[e] || (i[e] = As(null, e));
	return i;
}
// src/parse/directive-tags.ts
var Ns = [
	"scene",
	"char",
	"thought",
	"img"
], Ps = /* @__PURE__ */ new Set(), Fs = "[\\[［【]", Is = "[:：]", Ls = `${Fs}\\s*igs\\s*-?\\s*`;
function Rs(e) {
	return RegExp(`${Ls}(${e})\\s*${Is}([^\\]］】\\n]*)[\\]］】]?`, "gi");
}
function zs(e) {
	let t = String(e ?? ""), n = [], r = Rs([...Ns, ...Ps].join("|")), i = 0, a;
	for (; a = r.exec(t);) {
		Us(n, t.slice(i, a.index)), i = r.lastIndex;
		let e = (a[1] ?? "").toLowerCase(), o = (a[2] ?? "").trim();
		if (!Ps.has(e)) switch (e) {
			case "scene": {
				let [e = "", t = "", r = ""] = Vs(o);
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
				let t = Hs(o);
				t ? n.push({
					kind: e === "char" ? "say" : "thought",
					...t
				}) : Us(n, o);
				break;
			}
			case "img": o && n.push({
				kind: "image",
				ref: o
			});
		}
	}
	return Us(n, t.slice(i)), n;
}
function Bs(e, t, n, r) {
	return {
		floor: e,
		speaker: String(t ?? ""),
		isUser: !!n,
		events: zs(r)
	};
}
function Vs(e) {
	return e.split(/[|｜]/).map((e) => e.trim());
}
function Hs(e) {
	let t = Vs(e);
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
function Us(e, t) {
	let n = t.replace(/\s+/g, " ").trim();
	n && e.push({
		kind: "narration",
		text: n
	});
}
// src/stage/script.ts
var Ws = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function Gs(e) {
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
function Ks(e) {
	return e.event.kind !== "scene";
}
function qs(e, t) {
	let n = { ...Ws }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = Js(n, r));
	}
	return n;
}
function Js(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function Ys(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && Ks(t)) return n;
	}
	return -1;
}
function Xs(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && Ks(t)) return n;
	}
	return -1;
}
function Zs(e) {
	return Xs(e, e.length);
}
// src/stage/slots.ts
function Qs(e, t) {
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
function $s(e, t) {
	let n = /* @__PURE__ */ Fn([]), r = /* @__PURE__ */ Pn(-1), i = /* @__PURE__ */ Pn(t.layout), o = /* @__PURE__ */ Pn(!0), s = fs(), c = $(() => r.value >= 0 ? n.value[r.value] ?? null : null), l = $(() => qs(n.value, r.value)), u = $(() => Ys(n.value, r.value) < 0), d = $(() => Xs(n.value, r.value) < 0), f = $(() => n.value.slice(0, r.value + 1).filter((e) => e.event.kind !== "scene")), p = $(() => {
		let e = [];
		for (let t = 0; t <= r.value && t < n.value.length; t++) {
			let r = n.value[t]?.event;
			r && e.push(r);
		}
		return Qs(e).slots;
	}), m = $(() => {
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
	function h(e) {
		if (!e) return null;
		let t = m.value.get(e);
		return s.sprite(e, t?.mood ?? "", t?.outfit ?? "").url;
	}
	let g = $(() => s.background(l.value).url);
	function _() {
		let e = Ys(n.value, r.value);
		e >= 0 && (r.value = e), o.value = Ys(n.value, r.value) < 0;
	}
	function v() {
		let e = Xs(n.value, r.value);
		e >= 0 && (r.value = e), o.value = !1;
	}
	function y() {
		r.value = Zs(n.value), o.value = !0;
	}
	function ee(n) {
		i.value = n, t.layout = n, a(e);
	}
	async function te() {
		await s.load(ds(e));
		let t = (await js(e)).filter((e) => !e.isSystem).map((e) => Bs(e.index, e.name, e.isUser, e.text));
		n.value = Gs(t), (o.value || r.value >= n.value.length) && (r.value = Zs(n.value));
	}
	return {
		steps: n,
		cursor: r,
		layout: i,
		follow: o,
		current: c,
		scene: l,
		slots: p,
		visibleHistory: f,
		atEnd: u,
		atStart: d,
		assets: s,
		looks: m,
		spriteUrl: h,
		backgroundUrl: g,
		next: _,
		prev: v,
		jumpToEnd: y,
		setLayout: ee,
		refresh: te
	};
}
// src/host/events.ts
var ec = [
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
function tc(e, t, n = 250) {
	let { eventSource: r, eventTypes: i } = e.ctx(), a = null, o = !1, s = () => {
		a ? o = !0 : (t(), a = setTimeout(() => {
			a = null, o && (o = !1, s());
		}, n));
	}, c = [];
	for (let e of ec) {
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
var nc = {
	key: 1,
	class: "stgal-adv-scene"
}, rc = { class: "stgal-adv-cast" }, ic = ["data-stgal-actor"], ac = ["src", "alt"], oc = { key: 1 }, sc = {
	key: 0,
	class: "stgal-adv-name"
}, cc = { class: "stgal-adv-text" }, lc = {
	key: 1,
	class: "stgal-adv-hint"
}, uc = /* @__PURE__ */ Mr({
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
				style: Ze({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : za("", !0),
			l() ? (Y(), X("div", nc, j(l()), 1)) : za("", !0),
			Z("div", rc, [(Y(), X(q, null, si(["left", "right"], (t) => (Y(), X(q, { key: t }, [r.value[t] ? (Y(), X("div", {
				key: 0,
				class: nt(["stgal-adv-sprite", [`stgal-adv-sprite-${t}`, {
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
			}, null, 8, ac)) : (Y(), X("span", oc, j(r.value[t]), 1))], 10, ic)) : za("", !0)], 64))), 64))]),
			Z("div", { class: nt(["stgal-adv-dialog", { "stgal-adv-dialog-thought": s.value }]) }, [
				a.value ? (Y(), X("div", sc, j(a.value), 1)) : za("", !0),
				Z("div", cc, j(o.value), 1),
				e.store.atEnd.value ? za("", !0) : (Y(), X("div", lc, "▼"))
			], 2)
		]));
	}
}), dc = { class: "stgal-nvl-side stgal-nvl-side-left" }, fc = ["data-stgal-actor"], pc = ["src", "alt"], mc = { key: 1 }, hc = {
	key: 0,
	class: "stgal-nvl-name"
}, gc = { class: "stgal-nvl-text" }, _c = { class: "stgal-nvl-side stgal-nvl-side-right" }, vc = ["data-stgal-actor"], yc = ["src", "alt"], bc = { key: 1 }, xc = /* @__PURE__ */ Mr({
	__name: "NvlLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.slots.value), r = $(() => t.store.visibleHistory.value), i = $(() => t.store.current.value), a = $(() => {
			let e = i.value?.event;
			return e && (e.kind === "say" || e.kind === "thought") ? e.character : null;
		}), o = /* @__PURE__ */ Pn(null);
		xr(() => t.store.cursor.value, async () => {
			await nr(), o.value?.scrollTo({ top: o.value.scrollHeight });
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
				style: Ze({ backgroundImage: `url("${e.store.backgroundUrl.value}")` })
			}, null, 4)) : za("", !0),
			Z("div", dc, [n.value.left ? (Y(), X("div", {
				key: 0,
				class: nt(["stgal-nvl-sprite", {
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
			}, null, 8, pc)) : (Y(), X("span", mc, j(n.value.left), 1))], 10, fc)) : za("", !0)]),
			Z("div", {
				ref_key: "streamRef",
				ref: o,
				class: "stgal-nvl-stream"
			}, [(Y(!0), X(q, null, si(r.value, (t) => (Y(), X("div", {
				key: t.index,
				class: nt(["stgal-nvl-entry", {
					"stgal-nvl-entry-current": t.index === e.store.cursor.value,
					"stgal-nvl-entry-narration": t.event.kind === "narration",
					"stgal-nvl-entry-thought": t.event.kind === "thought"
				}])
			}, [s(t) ? (Y(), X("span", hc, j(s(t)), 1)) : za("", !0), Z("span", gc, j(c(t)), 1)], 2))), 128))], 512),
			Z("div", _c, [n.value.right ? (Y(), X("div", {
				key: 0,
				class: nt(["stgal-nvl-sprite", {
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
			}, null, 8, yc)) : (Y(), X("span", bc, j(n.value.right), 1))], 10, vc)) : za("", !0)])
		]));
	}
}), Sc = { class: "stgal-log" }, Cc = ["onClick"], wc = {
	key: 0,
	class: "stgal-log-name"
}, Tc = { class: "stgal-log-text" }, Ec = /* @__PURE__ */ Mr({
	__name: "LogLayout",
	props: { store: {} },
	setup(e) {
		let t = e, n = $(() => t.store.steps.value.filter(Ks));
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
		return (t, o) => (Y(), X("div", Sc, [(Y(!0), X(q, null, si(n.value, (t) => (Y(), X("div", {
			key: t.index,
			class: nt(["stgal-log-entry", {
				"stgal-log-entry-current": t.index === e.store.cursor.value,
				"stgal-log-entry-narration": t.event.kind === "narration"
			}]),
			onClick: (e) => a(t.index)
		}, [r(t) ? (Y(), X("span", wc, j(r(t)), 1)) : za("", !0), Z("span", Tc, j(i(t)), 1)], 10, Cc))), 128))]));
	}
}), Dc = {
	class: "stgal-overlay",
	role: "dialog",
	"aria-label": "ST-GaL"
}, Oc = { class: "stgal-stage" }, kc = { class: "stgal-stage-bar" }, Ac = { class: "stgal-layout-switch" }, jc = ["data-stgal-layout", "onClick"], Mc = { class: "stgal-stage-controls" }, Nc = ["disabled"], Pc = ["disabled"], Fc = ["disabled"], Ic = { class: "stgal-stage-body" }, Lc = {
	key: 0,
	class: "stgal-empty"
}, Rc = /* @__PURE__ */ Mr({
	__name: "ReaderShell",
	props: {
		host: {},
		settings: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = $s(n.host, n.settings), a = [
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
				case "nvl": return xc;
				case "log": return Ec;
				default: return uc;
			}
		});
		function s(e) {
			e.key === "Escape" ? r("close") : e.key === "ArrowRight" || e.key === " " || e.key === "Enter" ? (e.preventDefault(), i.next()) : e.key === "ArrowLeft" ? (e.preventDefault(), i.prev()) : e.key === "End" && (e.preventDefault(), i.jumpToEnd());
		}
		let c = null;
		return qr(() => {
			i.refresh(), c = tc(n.host, () => void i.refresh()), document.addEventListener("keydown", s);
		}), Xr(() => {
			c?.(), document.removeEventListener("keydown", s);
		}), (e, t) => (Y(), X("div", Dc, [Z("div", Oc, [Z("header", kc, [
			t[4] ||= Z("span", { class: "stgal-stage-title" }, "ST-GaL", -1),
			Z("nav", Ac, [(Y(), X(q, null, si(a, (e) => Z("button", {
				key: e.kind,
				type: "button",
				class: nt(["stgal-layout-btn", { "stgal-layout-btn-active": B(i).layout.value === e.kind }]),
				"data-stgal-layout": e.kind,
				onClick: (t) => B(i).setLayout(e.kind)
			}, j(e.label), 11, jc)), 64))]),
			Z("div", Mc, [
				Z("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "上一步",
					disabled: B(i).atStart.value,
					onClick: t[0] ||= (e) => B(i).prev()
				}, "⟨", 8, Nc),
				Z("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "下一步",
					disabled: B(i).atEnd.value,
					onClick: t[1] ||= (e) => B(i).next()
				}, "⟩", 8, Pc),
				Z("button", {
					type: "button",
					class: "stgal-ctrl",
					title: "跳到最新",
					disabled: B(i).atEnd.value,
					onClick: t[2] ||= (e) => B(i).jumpToEnd()
				}, "⇥", 8, Fc),
				Z("button", {
					type: "button",
					class: "stgal-stage-close",
					"aria-label": "关闭",
					onClick: t[3] ||= (e) => r("close")
				}, "×")
			])
		]), Z("main", Ic, [(Y(), ka(ii(o.value), { store: B(i) }, null, 8, ["store"])), B(i).steps.value.length ? za("", !0) : (Y(), X("div", Lc, "当前聊天没有可演出的内容。"))])])]));
	}
}), zc = "stgal-root", Bc = null;
function Vc(e, t) {
	if (document.getElementById(zc)) return;
	let n = document.createElement("div");
	n.id = zc, document.body.appendChild(n), Bc = ns(Rc, {
		host: e,
		settings: t,
		onClose: () => Hc()
	}), Bc.mount(n);
}
function Hc() {
	Bc &&= (Bc.unmount(), null), document.getElementById(zc)?.remove();
}
// src/main.ts
async function Uc() {
	if (globalThis.__ST_GAL_LOADED__) return;
	globalThis.__ST_GAL_LOADED__ = !0;
	let t = e();
	if (!t.ok) {
		console.error("[ST-GaL] 未找到宿主 SillyTavern.getContext，插件停用。");
		return;
	}
	let r = n(t), i = {
		openReader: () => Vc(t, r),
		closeReader: () => Hc()
	};
	d(t, r, i), Os(t, r, i), Cs(t, r), l(), await c({
		host: t,
		settings: r
	}), console.info(`[ST-GaL] v0.1.0 已加载（宿主：${t.kind}）`);
}
function Wc() {
	Uc();
}
try {
	let e = globalThis.SillyTavern?.getContext?.();
	e?.eventSource && e?.eventTypes?.APP_READY ? e.eventSource.on(e.eventTypes.APP_READY, Wc) : document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Wc, { once: !0 }) : Wc();
} catch (e) {
	console.error("[ST-GaL] 启动失败", e);
}
