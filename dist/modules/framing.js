// src/assets/zip.ts
function e(e) {
	let t = -1;
	for (let n = 0; n < e.length; n++) {
		t ^= e[n];
		for (let e = 0; e < 8; e++) t = t >>> 1 ^ 0xedb88320 & -(t & 1);
	}
	return ~t >>> 0;
}
function t(e) {
	return e.length >= 4 && e[0] === 80 && e[1] === 75 && e[2] === 3 && e[3] === 4;
}
function n(e) {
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
function r(t) {
	let n = new TextEncoder(), r = [], i = [], a = 0;
	for (let o of t) {
		let t = n.encode(o.name), s = o.bytes, c = e(s), l = new Uint8Array(30 + t.length), u = new DataView(l.buffer);
		u.setUint32(0, 67324752, !0), u.setUint16(4, 20, !0), u.setUint16(6, 2048, !0), u.setUint32(14, c, !0), u.setUint32(18, s.length, !0), u.setUint32(22, s.length, !0), u.setUint16(26, t.length, !0), l.set(t, 30), r.push(l, s);
		let d = new Uint8Array(46 + t.length), f = new DataView(d.buffer);
		f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), f.setUint16(6, 20, !0), f.setUint16(8, 2048, !0), f.setUint32(16, c, !0), f.setUint32(20, s.length, !0), f.setUint32(24, s.length, !0), f.setUint16(28, t.length, !0), f.setUint32(42, a, !0), d.set(t, 46), i.push(d), a += l.length + s.length;
	}
	let o = i.reduce((e, t) => e + t.length, 0), s = /* @__PURE__ */ new Uint8Array(22), c = new DataView(s.buffer);
	c.setUint32(0, 0x6054b50, !0), c.setUint16(8, t.length, !0), c.setUint16(10, t.length, !0), c.setUint32(12, o, !0), c.setUint32(16, a, !0);
	let l = new Uint8Array(a + o + s.length), u = 0;
	for (let e of [
		...r,
		...i,
		s
	]) l.set(e, u), u += e.length;
	return l;
}
// src/draw/types.ts
var i = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e, this.name = "DrawError";
	}
};
function a() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
// src/draw/nai.ts
function o() {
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
var s = (e, t) => fetch(e, {
	method: "POST",
	headers: t.headers,
	body: t.body,
	signal: t.signal
}), c = (e) => /nai-diffusion-4/.test(e);
function l(e, t, n) {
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
	if (c(e.model)) {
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
	return n && t.baseImage ? (i.image = n, i.strength = u(t.baseImage.strength, .01, 1), i.noise = u(t.baseImage.noise, 0, 1), i.extra_noise_seed = t.seed, {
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
var u = (e, t, n) => Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : t;
async function d(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "";
	for (let e = 0; e < t.length; e += 32768) n += String.fromCharCode(...t.subarray(e, e + 32768));
	return btoa(n);
}
function f(e) {
	if (t(e)) {
		let t = n(e).find((e) => /\.(png|jpe?g|webp)$/i.test(e.name));
		if (!t) throw new i("invalid_result", "出图响应的压缩包里没有图片");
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
	throw new i("invalid_result", "出图响应不是图片");
}
async function p(e) {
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
	return new i(n, `NAI 出图失败（HTTP ${e.status}）${t ? `：${t}` : ""}${r}`);
}
function m(e, t = s, n = () => null, r = () => "酒馆里可改用「小白X」通道。") {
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
			let a = e(), o = `${a.endpoint.replace(/\/+$/, "")}/ai/generate-image`, s, c = n.baseImage ? await d(n.baseImage.blob) : void 0;
			try {
				s = await t(o, {
					headers: {
						Authorization: `Bearer ${a.key}`,
						"Content-Type": "application/json"
					},
					body: JSON.stringify(l(a, n, c)),
					signal: n.signal
				});
			} catch (e) {
				throw e?.name === "AbortError" ? new i("aborted", "已取消") : e instanceof i ? e : new i("network", `无法连接 ${new URL(o).host}：浏览器直连需要该端点开放跨域（CORS）。${r()}`);
			}
			if (!s.ok) throw await p(s);
			let u = f(new Uint8Array(await s.arrayBuffer()));
			return new Blob([u.bytes], { type: u.mime });
		}
	};
}
// src/assets/mood-groups.ts
var h = [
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
			"伤心流泪",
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
], g = new Map(h.map((e) => [e.label, e])), _ = h.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function v(e) {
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
function y(e, t) {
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
function b(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : _;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function x(e, t, n) {
	let r = String(t ?? "").trim(), i = (t) => Object.hasOwn(e, t) && !!e[t];
	if (r && i(r)) return {
		slot: r,
		quality: "exact"
	};
	let a = n.length ? n : _, o = b(r, a);
	if (!o) return null;
	for (let e of [o, ...C(o)]) {
		let t = a.find((t) => t.label === e)?.words, n = i(e) ? e : t?.find((t) => i(t) && b(t, a) === e);
		if (n) return {
			slot: n,
			quality: e === o ? "group" : "tier-fallback"
		};
	}
	return null;
}
function S(e, t) {
	let n = String(e ?? "").trim().toLowerCase();
	if (!n) return null;
	for (let e of t) if (e.words.some((e) => n.includes(e))) return e.label;
	return null;
}
function C(e) {
	if (!e) return [];
	let t = g.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/stage/framing.ts
var w = [
	"auto",
	"full",
	"cowboy",
	"upper",
	"bust",
	"close",
	"custom"
], T = (e, t, n) => JSON.stringify(n === void 0 ? [e, t] : [
	e,
	t,
	n
]), E = (e, t) => JSON.stringify([e, t]);
function D(e) {
	return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function O(e, t, n, r) {
	return typeof e == "number" && Number.isFinite(e) ? Math.max(t, Math.min(n, e)) : r;
}
function k(e) {
	let t = D(e), n = { shot: w.find((e) => e === t.shot) ?? "auto" };
	for (let e of [
		"head",
		"upper",
		"start"
	]) {
		let r = D(t[e]), i = O(r.x, 0, 1, 1), a = O(r.y, 0, 1, 1), o = O(r.w, 0, 1 - i, 0), s = O(r.h, 0, 1 - a, 0);
		o >= .01 && s >= .01 && (n[e] = {
			x: i,
			y: a,
			w: o,
			h: s
		});
	}
	return n;
}
function A(e, t) {
	return Object.fromEntries(Object.entries(D(e)).filter(([e]) => e.startsWith("[")).map(([e, n]) => [e, t(n)]));
}
function j(e) {
	let t = (e) => {
		let t = D(e);
		return {
			x: O(t.x, -50, 50, 0),
			y: O(t.y, -50, 50, 0),
			zoom: O(t.zoom, 50, 200, 100),
			fixed: t.fixed === !0
		};
	}, n = D(e);
	return {
		adv: t(n.adv),
		nvl: t(n.nvl)
	};
}
function M(e) {
	let t = D(e);
	return {
		mode: t.mode === "blur" || t.mode === "raw" ? t.mode : "fade",
		bottom: O(t.bottom, 0, 35, 9),
		side: O(t.side, 0, 20, 4)
	};
}
function N(e, t) {
	let n = e?.head;
	return n ? {
		x: n.x + n.w / 2,
		top: n.y,
		w: n.w
	} : t?.head ?? null;
}
function P(e, t, n, r, i, a = !0) {
	let o = i === "head" || i === "start", s = o ? void 0 : n?.[i === "adv" ? "adv" : "nvl"], c = (s?.zoom ?? 100) / 100, l = {
		"--frame-left": `${50 + (s?.x ?? 0)}%`,
		"--frame-shift": `${s?.y ?? 0}%`,
		"--frame-height": `${100 * c}%`,
		"--frame-max-width": `${100 * c}%`,
		"--frame-y": `${a && !s?.fixed ? (e?.feet ?? 0) * 100 : 0}%`,
		"--frame-side": `${r.mode === "raw" || o ? 0 : r.side}%`,
		"--frame-bottom": `${r.mode === "raw" || o ? 0 : r.bottom}%`,
		"--frame-blur": r.mode === "blur" && !o ? "blur(5px)" : "none"
	};
	if (s?.fixed || !e?.aspect) return l;
	let u = N(t, e), d = i === "compact" ? t?.upper : i === "start" ? t?.start : i === "head" ? t?.head : void 0;
	if (!d && !u) return l;
	let f = u?.top ?? 0, p = 1 - f - (a ? e.feet : 0);
	if (p <= 0) return l;
	let m = p, h = t?.shot ?? "auto";
	i === "compact" && [
		"auto",
		"cowboy",
		"full"
	].includes(h) ? m = Math.min(p, Math.max(p * (h === "full" ? .46 : .64), 1.8 * (u?.w ?? 0) / e.aspect)) : i === "nvl" && h === "full" && (m *= .76), o && !d && u && (m = Math.min(p, u.w * 1.35 / e.aspect));
	let g = d ? d.x + d.w / 2 : u.x, _ = d?.y ?? (i === "start" ? f + (p - m) / 2 : f), v = d?.w ?? u.w, y = i === "adv" ? 0 : 6;
	return Object.assign(l, {
		"--frame-top": `${y + (s?.y ?? 0)}%`,
		"--frame-anchor": `${-100 * g}%`,
		"--frame-y": `${-100 * _}%`,
		"--frame-height": `${(100 - y) * c / (d?.h ?? m)}%`,
		"--frame-max-width": "none",
		"--frame-limit": `${88 * c * e.aspect / v}cqw`
	});
}
export { s as _, M as a, n as b, E as c, x as d, y as f, o as g, m as h, k as i, _ as l, b as m, A as n, j as o, v as p, P as r, T as s, N as t, S as u, i as v, r as x, a as y };
