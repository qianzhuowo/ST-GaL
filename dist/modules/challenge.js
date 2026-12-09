import { l as e, r as t } from "./runtime-dom.esm-bundler.js";
import { E as n, _ as r, a as i, c as a, l as o, m as s, o as c, r as l, w as u } from "./runtime-core.esm-bundler.js";
import { T as d, et as ee, rt as f, tt as te, v as p } from "./reactivity.esm-bundler.js";
import { n as m } from "./chat.js";
import { t as h } from "./events.js";
import { a as ne, n as g, o as re } from "./directive-tags.js";
import { r as _, s as v } from "./chat-state.js";
import { n as y, t as b } from "./challenge-hook.js";
// src/modules/challenge/engine/cards.ts
var x = (e, t = 1) => ({
	op: "damage",
	amount: e,
	hits: t,
	target: "enemy"
}), S = (e) => ({
	op: "block",
	amount: e,
	target: "self"
}), C = (e) => ({
	op: "draw",
	amount: e
}), ie = (e) => ({
	op: "energy",
	amount: e
}), w = (e) => ({
	op: "status",
	status: "weak",
	stacks: e,
	target: "enemy"
}), T = (e) => ({
	op: "status",
	status: "vulnerable",
	stacks: e,
	target: "enemy"
}), ae = (e) => ({
	op: "status",
	status: "poison",
	stacks: e,
	target: "enemy"
}), E = (e, t, n, r, i, a, o) => Object.freeze({
	id: e,
	name: t,
	type: n,
	cost: r,
	rarity: i,
	template: a,
	effects: Object.freeze(o)
}), D = "basic-strike", O = "basic-defend", oe = Object.freeze({
	[D]: E(D, "进攻", "attack", 1, "basic", "basic-strike", [x(6)]),
	[O]: E(O, "防守", "skill", 1, "basic", "basic-defend", [S(5)])
}), se = Object.freeze([
	"common",
	"uncommon",
	"rare",
	"epic"
]), ce = Object.freeze({
	push: 3,
	hold: 3,
	combo: 2,
	tempo: 1,
	ace: 1
}), le = Object.freeze([
	"push",
	"hold",
	"combo",
	"tempo",
	"ace"
]), ue = Object.freeze({
	push: "全力应对",
	hold: "沉着应对",
	combo: "连番应对",
	tempo: "抓紧时机",
	ace: "孤注一掷"
}), de = Object.freeze([
	{
		push: [
			"attack",
			1,
			"common",
			"strike",
			[x(11)]
		],
		hold: [
			"skill",
			1,
			"common",
			"guard",
			[S(9)]
		],
		combo: [
			"attack",
			2,
			"common",
			"twin",
			[x(9, 2)]
		],
		tempo: [
			"skill",
			1,
			"common",
			"prepare",
			[C(2), S(4)]
		],
		ace: [
			"attack",
			2,
			"common",
			"bash",
			[x(12), S(6)]
		]
	},
	{
		push: [
			"attack",
			1,
			"common",
			"quick",
			[x(8), C(1)]
		],
		hold: [
			"skill",
			1,
			"common",
			"brace",
			[S(6), C(1)]
		],
		combo: [
			"attack",
			2,
			"common",
			"cripple",
			[x(15), w(3)]
		],
		tempo: [
			"skill",
			1,
			"common",
			"brace",
			[S(6), C(1)]
		],
		ace: [
			"attack",
			2,
			"uncommon",
			"rend",
			[x(17), T(3)]
		]
	},
	{
		push: [
			"attack",
			1,
			"common",
			"bash",
			[x(6), S(4)]
		],
		hold: [
			"skill",
			1,
			"common",
			"brace",
			[S(6), C(1)]
		],
		combo: [
			"attack",
			2,
			"uncommon",
			"venom",
			[x(15), ae(6)]
		],
		tempo: [
			"skill",
			1,
			"common",
			"surge",
			[ie(1), S(5)]
		],
		ace: [
			"attack",
			2,
			"uncommon",
			"shatter",
			[
				x(13),
				T(3),
				w(3)
			]
		]
	},
	{
		push: [
			"attack",
			1,
			"uncommon",
			"bash",
			[x(7), S(4)]
		],
		hold: [
			"skill",
			1,
			"uncommon",
			"brace",
			[S(7), C(1)]
		],
		combo: [
			"attack",
			2,
			"uncommon",
			"venom",
			[x(15), ae(6)]
		],
		tempo: [
			"skill",
			1,
			"uncommon",
			"surge",
			[ie(1), S(6)]
		],
		ace: [
			"attack",
			2,
			"rare",
			"shatter",
			[
				x(15),
				T(3),
				w(3)
			]
		]
	}
]), fe = Object.freeze([
	E("ch-life-1", "深呼吸", "skill", 1, "common", "guard", [S(9)]),
	E("ch-life-2", "暂作休息", "skill", 1, "common", "brace", [S(6), C(1)]),
	E("ch-life-3", "温习要点", "skill", 1, "common", "prepare", [C(2), S(4)]),
	E("ch-life-4", "整理思路", "attack", 1, "common", "quick", [x(8), C(1)])
]), pe = .7, me = 1.5;
function he(e) {
	let t = Number(e);
	return Number.isFinite(t) ? Math.min(100, Math.max(0, Math.round(t))) : 50;
}
function ge(e) {
	let t = he(e), n = t >= 50 ? 1 + (t - 50) * .01 : 1 - (50 - t) * .006;
	return Math.round(Math.min(me, Math.max(pe, n)) * 100) / 100;
}
function _e(e) {
	let t = Number(e);
	return t >= 30 ? t < 60 ? 1 : t < 80 ? 2 : 3 : 0;
}
var ve = (e, t) => e > 0 ? Math.max(1, Math.round(e * t)) : e;
function ye(e = 50) {
	let t = _e(e), n = de[t] ?? de[1], r = { ...oe }, i = [...[
		,
		,
		,
	].fill(D), ...[
		,
		,
		,
	].fill(O)];
	for (let e of le) {
		let t = n?.[e];
		if (!t) continue;
		let [a, o, s, c, l] = t, u = `ch-${e}`;
		r[u] = E(u, ue[e], a, o, s, c, l), i.push(...Array(ce[e]).fill(u));
	}
	for (let e of fe) r[e.id] = e, i.push(e.id);
	return {
		rarity: se[t] ?? "common",
		deck: i,
		catalog: r
	};
}
// src/modules/challenge/engine/random.ts
function be(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e += 1) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return n >>> 0;
}
function xe(e) {
	let t = e + 0x6d2b79f5 >>> 0, n = Math.imul(t ^ t >>> 15, t | 1);
	return n ^= n + Math.imul(n ^ n >>> 7, n | 61), {
		value: ((n ^ n >>> 14) >>> 0) / 4294967296,
		state: t
	};
}
function Se(e, t) {
	let { value: n, state: r } = xe(e);
	return {
		value: Math.floor(n * Math.max(1, t)),
		state: r
	};
}
var Ce = (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 0xffffffff, we = (e) => ({
	state: e,
	events: []
});
function k(e, t) {
	e.events.push({
		turn: e.state.turn,
		...t
	});
}
function Te(e, t) {
	let n = Se(e.rng, t);
	return e.rng = n.state, n.value;
}
function Ee(e) {
	let t = xe(e.rng);
	return e.rng = t.state, t.value;
}
function De(e, t) {
	for (let n = t.length - 1; n > 0; --n) {
		let r = Te(e, n + 1), i = t[n];
		t[n] = t[r], t[r] = i;
	}
	return t;
}
function A(e, t) {
	e.state.result || (e.state.result = t, e.state.phase = "ended", k(e, {
		type: "battle-end",
		result: t
	}));
}
function Oe(e) {
	let { state: t } = e;
	t.result || (t.units.hero.alive ? t.units.foe.alive || A(e, "victory") : A(e, "defeat"));
}
// src/modules/challenge/engine/rules.ts
var j = Object.freeze({
	energyPerTurn: 3,
	drawPerTurn: 5,
	handLimit: 10,
	defaultSpeed: 100,
	speedJitter: 5,
	enemySpeedGain: .75,
	avScale: 1e6,
	autoStepLimit: 64,
	maxSkillRepeat: 2,
	historyLength: 4
}), ke = Object.freeze({
	normal: Object.freeze({
		hp: 40,
		damageCap: 12,
		speed: 100,
		hpScale: 1.2,
		damageScale: 2.38
	}),
	elite: Object.freeze({
		hp: 80,
		damageCap: 18,
		speed: 104,
		hpScale: 1.01,
		damageScale: 1.49
	}),
	boss: Object.freeze({
		hp: 160,
		damageCap: 26,
		speed: 92,
		hpScale: 1.05,
		damageScale: 1.05
	})
}), Ae = Object.freeze({
	轻松: Object.freeze({
		engineTier: "normal",
		hp: 1.25,
		damage: .95,
		minHp: 50
	}),
	普通: Object.freeze({
		engineTier: "elite",
		hp: 1.15,
		damage: 1.05,
		minHp: 85
	}),
	艰难: Object.freeze({
		engineTier: "boss",
		hp: .72,
		damage: 1.1,
		minHp: 130
	})
}), je = Object.freeze([
	"轻松",
	"普通",
	"艰难"
]), Me = {
	轻松: [
		"轻松",
		"简单",
		"容易",
		"较易",
		"偏易",
		"低",
		"低难度",
		"新手",
		"入门",
		"easy",
		"simple",
		"low"
	],
	普通: [
		"普通",
		"中等",
		"一般",
		"适中",
		"常规",
		"正常",
		"标准",
		"中",
		"中难度",
		"normal",
		"medium",
		"mid",
		"moderate",
		"standard"
	],
	艰难: [
		"艰难",
		"困难",
		"很难",
		"较难",
		"偏难",
		"难",
		"高",
		"高难度",
		"极难",
		"极其困难",
		"艰巨",
		"凶险",
		"危险",
		"地狱",
		"噩梦",
		"hard",
		"difficult",
		"high",
		"extreme",
		"very hard",
		"nightmare"
	]
}, Ne = new Map(je.flatMap((e) => Me[e].map((t) => [t, e])));
function Pe(e) {
	let t = String(e ?? "").trim();
	return Ne.get(t) ?? Ne.get(t.toLowerCase()) ?? "普通";
}
var Fe = Object.freeze({
	base: 60,
	step: 12,
	staminaLow: 30,
	stressHigh: 70
}), Ie = Object.freeze([
	"圆满",
	"勉强",
	"失败",
	"放弃"
]);
function Le(e, t) {
	return e === "escape" ? "放弃" : e === "victory" ? t >= .6 ? "圆满" : "勉强" : "失败";
}
function Re(e, t, n) {
	let r = j.speedJitter, i = ke[e].speed + (t ? n % (2 * r + 1) - r : 0), a = j.defaultSpeed;
	return Math.round(i > a ? a + (i - a) * j.enemySpeedGain : i);
}
// src/modules/challenge/engine/foes.ts
var M = (e, t) => Math.max(1, Math.floor(e * t)), ze = Object.freeze({
	slash: {
		intent: "attack",
		label: "施压",
		build: (e) => [{
			op: "damage",
			amount: M(e, .6),
			hits: 1,
			target: "enemy"
		}],
		weight: 3,
		cooldown: 0
	},
	heavy: {
		intent: "attack",
		label: "重压",
		build: (e) => [{
			op: "damage",
			amount: M(e, 1),
			hits: 1,
			target: "enemy"
		}],
		weight: 2,
		cooldown: 2
	},
	combo: {
		intent: "attack",
		label: "连番追问",
		build: (e) => [{
			op: "damage",
			amount: M(e, .3),
			hits: 2,
			target: "enemy"
		}],
		weight: 2,
		cooldown: 0
	},
	curse: {
		intent: "debuff",
		label: "刁难",
		build: () => [{
			op: "status",
			status: "weak",
			stacks: 2,
			target: "enemy"
		}],
		weight: 1,
		cooldown: 2
	},
	guard: {
		intent: "defend",
		label: "拖延",
		build: (e) => [{
			op: "block",
			amount: M(e, .6),
			target: "self"
		}],
		weight: 1,
		cooldown: 0
	},
	crush: {
		intent: "attack",
		label: "挑刺",
		build: (e) => [{
			op: "damage",
			amount: M(e, .5),
			hits: 1,
			target: "enemy"
		}, {
			op: "status",
			status: "weak",
			stacks: 1,
			target: "enemy"
		}],
		weight: 2,
		cooldown: 1
	}
}), N = Object.freeze({
	interviewer: {
		name: "面试官",
		words: [
			"面试",
			"面谈",
			"应聘",
			"答辩",
			"终面"
		],
		domains: ["话术"],
		skills: [
			["追问细节", "slash"],
			["沉默施压", "curse"],
			["抛出陷阱题", "heavy"],
			["不置可否", "guard"]
		]
	},
	judge: {
		name: "评委",
		words: [
			"评委",
			"比赛",
			"评审",
			"展览",
			"演出",
			"竞赛",
			"厨艺"
		],
		domains: [
			"烹饪",
			"艺术",
			"运动"
		],
		skills: [
			["挑剔点评", "slash"],
			["严苛打分", "heavy"],
			["冷眼旁观", "curse"],
			["不动声色", "guard"]
		]
	},
	counterpart: {
		name: "对方",
		words: [
			"和解",
			"和好",
			"道歉",
			"吵架",
			"冷战",
			"告白",
			"挽回",
			"表白"
		],
		domains: ["魅力", "照顾"],
		skills: [
			["冷处理", "guard"],
			["重提旧事", "crush"],
			["沉默以对", "curse"],
			["怒意未消", "heavy"]
		]
	},
	deadline: {
		name: "截稿",
		words: [
			"截稿",
			"赶稿",
			"交稿",
			"赶工",
			"工期",
			"死线",
			"来不及"
		],
		domains: ["应变", "家务"],
		skills: [
			["时间逼近", "slash"],
			["临时变卦", "heavy"],
			["越拖越紧", "combo"],
			["应接不暇", "curse"]
		]
	},
	elder: {
		name: "长辈",
		words: [
			"父母",
			"长辈",
			"家长",
			"说服",
			"爸",
			"妈",
			"亲戚"
		],
		domains: [],
		skills: [
			["不停唠叨", "combo"],
			["担忧顾虑", "curse"],
			["坚决反对", "heavy"],
			["拿定主意", "guard"]
		]
	},
	examiner: {
		name: "考官",
		words: [
			"考试",
			"考核",
			"测验",
			"考官",
			"笔试",
			"期末",
			"测试"
		],
		domains: ["学习"],
		skills: [
			["出难题", "heavy"],
			["连续发问", "slash"],
			["限定时间", "curse"],
			["不予提示", "guard"]
		]
	}
}), P = Object.freeze([
	"interviewer",
	"judge",
	"counterpart",
	"deadline",
	"elder",
	"examiner"
]), Be = "elder", Ve = (e) => typeof e == "string" && P.includes(e);
function He(e, t) {
	let n = String(e ?? "");
	for (let e of P) if (N[e].words.some((e) => n.includes(e))) return e;
	for (let e of P) if (N[e].domains.includes(t)) return e;
	return Be;
}
function Ue(e, t) {
	let n = Ae[t], r = ke[n.engineTier], i = Math.max(1, Math.round(r.hp * r.hpScale)), a = Math.min(5, Math.round(r.damageScale * 100) / 100), o = N[e].skills.map(([t, n], i) => {
		let a = ze[n];
		return {
			id: `${e}-s${i + 1}`,
			name: t,
			template: n,
			intent: a.intent,
			effects: a.build(r.damageCap),
			weight: a.weight,
			cooldown: a.cooldown
		};
	});
	return {
		maxHp: Math.max(n.minHp, Math.round(i * n.hp)),
		damageScale: Math.round(a * n.damage * 100) / 100,
		damageCap: r.damageCap,
		speed: Re(n.engineTier, e, be(`speed:${e}`)),
		skills: o
	};
}
// src/modules/challenge/engine/mechanics/block.ts
var We = (e) => Math.max(0, e);
function Ge(e, t, n) {
	t.alive && (t.block += n, k(e, {
		type: "block",
		target: t.id,
		amount: n
	}));
}
function Ke(e) {
	e.block = 0;
}
var qe = Object.freeze({
	id: "weak",
	name: "慌乱",
	description: "进攻只剩75%，回合结束减 1 层",
	debuff: !0,
	decaysAtTurnEnd: !0,
	outgoing: (e) => Math.floor(e * 75 / 100)
}), Je = Object.freeze({
	id: "vulnerable",
	name: "破绽",
	description: "受到的进攻变为150%，回合结束减 1 层",
	debuff: !0,
	decaysAtTurnEnd: !0,
	incoming: (e) => Math.floor(e * 150 / 100)
});
// src/modules/challenge/engine/mechanics/types.ts
function F(e, t, n) {
	n > 0 ? e.statuses[t] = n : delete e.statuses[t];
}
// src/modules/challenge/engine/mechanics/poison.ts
var Ye = Object.freeze({
	id: "poison",
	name: "煎熬",
	description: "回合开始失去等同层数的意志（无视防守），然后减 1 层",
	debuff: !0,
	decaysAtTurnEnd: !1,
	turnStart: (e) => {
		let t = e.statuses.poison ?? 0;
		return t <= 0 ? 0 : (F(e, "poison", t - 1), t);
	}
}), I = Object.freeze({
	weak: qe,
	vulnerable: Je,
	poison: Ye
}), L = Object.freeze([
	"weak",
	"vulnerable",
	"poison"
]);
// src/modules/challenge/engine/mechanics/damage.ts
function Xe(e, t, n) {
	let r = n;
	if (e) {
		r = Math.round(r * (e.damageScale ?? 1));
		for (let t of L) {
			let n = I[t].outgoing;
			n && (e.statuses[t] ?? 0) > 0 && (r = n(r));
		}
	}
	if (t) for (let e of L) {
		let n = I[e].incoming;
		n && (t.statuses[e] ?? 0) > 0 && (r = n(r));
	}
	return Math.max(0, r);
}
function Ze(e, t) {
	t.hp = 0, t.alive = !1, t.block = 0, t.id === "foe" && (e.state.intent = null), k(e, {
		type: "defeated",
		unitId: t.id
	});
}
function Qe(e, t, n, r, i, a) {
	if (e.state.result || !t.alive || n <= 0) return 0;
	let o = a ? Math.min(t.block, n) : 0;
	t.block -= o;
	let s = Math.min(t.hp, n - o);
	return t.hp -= s, k(e, {
		type: "damage",
		kind: i,
		source: r,
		target: t.id,
		amount: n,
		blocked: o,
		hpLoss: s
	}), t.hp <= 0 && Ze(e, t), Oe(e), s;
}
function $e(e, t, n, r, i) {
	for (let a = 0; a < Math.max(1, i); a += 1) {
		if (e.state.result || !t.alive || !n.alive) return;
		Qe(e, n, Xe(t, n, r), t.id, "attack", !0);
	}
}
// src/modules/challenge/engine/mechanics/status.ts
function et(e, t, n, r) {
	if (!t.alive || r <= 0) return;
	F(t, n, (t.statuses[n] ?? 0) + r);
	let i = I[n];
	if (e.state.activeUnitId === t.id && i.debuff && i.decaysAtTurnEnd) {
		let e = t.freshDebuffs ??= [];
		e.includes(n) || e.push(n);
	}
	k(e, {
		type: "status",
		target: t.id,
		status: n,
		stacks: r
	});
}
function tt(e) {
	let t = e.freshDebuffs ?? [];
	for (let n of L) {
		let r = e.statuses[n] ?? 0;
		I[n].decaysAtTurnEnd && r > 0 && !t.includes(n) && F(e, n, r - 1);
	}
	delete e.freshDebuffs;
}
function nt(e) {
	let t = [];
	for (let n of L) {
		let r = I[n].turnStart?.(e) ?? 0;
		r > 0 && t.push({
			status: n,
			amount: r
		});
	}
	return t;
}
// src/modules/challenge/engine/labels.ts
var R = Object.freeze({
	enemy: "难关",
	hp: "意志",
	foeHp: "阻力",
	damage: "进攻",
	block: "防守",
	battle: "挑战",
	energy: "精力",
	turn: "回合",
	escape: "放弃",
	victory: "成功",
	defeat: "失败",
	draw: "抽牌"
}), rt = Object.freeze({
	attack: "施压",
	defend: "拖延",
	debuff: "刁难"
});
function it(e) {
	switch (e.op) {
		case "damage": return e.hits > 1 ? `进攻 ${e.amount}×${e.hits}` : `进攻 ${e.amount}`;
		case "block": return `防守 ${e.amount}`;
		case "draw": return `抽 ${e.amount} 张牌`;
		case "energy": return `精力 +${e.amount}`;
		case "status": {
			let t = I[e.status].name;
			return e.target === "self" ? `自己${t} ${e.stacks} 层` : `让对方${t} ${e.stacks} 层`;
		}
	}
}
var at = (e) => e.map(it).join("，");
// src/modules/challenge/engine/view.ts
function z(e, t) {
	let n = e.cards[t], r = n ? e.catalog[n] : void 0;
	if (!r) return null;
	let i = e.units.hero.multiplier, a = r.effects.map((e) => e.op === "damage" || e.op === "block" ? {
		...e,
		amount: ve(e.amount, i)
	} : e);
	return {
		...r,
		effects: a,
		inst: t,
		text: at(a)
	};
}
var ot = (e) => e.piles.hand.map((t) => z(e, t)).filter((e) => e !== null), st = (e, t) => t.cost <= e.units.hero.energy, ct = (e) => L.filter((t) => (e.statuses[t] ?? 0) > 0).map((t) => ({
	status: t,
	name: I[t].name,
	stacks: e.statuses[t] ?? 0,
	description: I[t].description
})), lt = (e) => ({
	id: e.id,
	name: e.name,
	hp: e.hp,
	maxHp: e.maxHp,
	block: e.block,
	alive: e.alive,
	statuses: ct(e)
});
function ut(e, t) {
	return e.units.foe.skills.find((e) => e.id === t) ?? null;
}
function dt(e) {
	let t = e.units.foe, n = e.intent && t.alive ? ut(e, e.intent.skillId) : null;
	if (!e.intent || !n) return null;
	let r = e.units.hero, i = 0, a = 0, o = 0, s = [], c = [];
	for (let e of n.effects) if (e.op === "damage") i = Xe(t, r, e.amount), a += e.hits, c.push(e.hits > 1 ? `进攻 ${i}×${e.hits}` : `进攻 ${i}`);
	else if (e.op === "block") o += We(e.amount), c.push(`防守 ${o}`);
	else if (e.op === "status") {
		let t = I[e.status].name;
		s.push({
			status: e.status,
			name: t,
			stacks: e.stacks,
			target: e.target
		}), c.push(e.target === "self" ? `自己${t} ${e.stacks} 层` : `让你${t} ${e.stacks} 层`);
	}
	return {
		skillId: n.id,
		name: n.name,
		kind: n.intent,
		label: rt[n.intent],
		targetId: e.intent.targetId,
		damagePerHit: i,
		hits: a,
		damage: i * a,
		block: o,
		statuses: s,
		text: `${n.name}：${c.join("，")}`
	};
}
// src/modules/challenge/engine/policy.ts
function ft(e) {
	let t = e[e.length - 1];
	if (t === void 0) return null;
	let n = 0;
	for (let r = e.length - 1; r >= 0 && e[r] === t; --r) n += 1;
	return n >= j.maxSkillRepeat ? t : null;
}
function pt(e, t) {
	if (!e.length) return null;
	let n = e.reduce((e, t) => e + (t.weight || 1), 0), r = Math.min(.999999, Math.max(0, Number(t) || 0)) * n;
	for (let t of e) if (r -= t.weight || 1, r < 0) return t;
	return e[e.length - 1] ?? null;
}
var mt = (e) => e.some((e) => e.op === "damage" || e.op === "status" && e.target === "enemy");
function ht(e, t) {
	let n = e.units.foe;
	if (!n.alive || !n.skills.length) return null;
	let r = ft(e.history), i = n.skills.filter((t) => !((e.cooldowns[t.id] ?? 0) > 0)), a = i.filter((e) => e.id !== r), o = pt(a.length ? a : i.length ? i : n.skills, t);
	return o ? {
		skillId: o.id,
		targetId: mt(o.effects) && e.units.hero.alive ? "hero" : null
	} : null;
}
Object.freeze({
	weak: 1.75,
	vulnerable: 1.75,
	poison: 1.2
});
var gt = 20, _t = class extends Error {
	reason;
	index;
	constructor(e, t = null) {
		super(t === null ? `challenge: ${e}` : `challenge: ${e} at action ${t}`), this.name = "ChallengeError", this.reason = e, this.index = t;
	}
}, vt = (e, t) => {
	let n = typeof e == "string" ? e.trim() : "";
	return n ? [...n].slice(0, gt).join("") : t;
};
function yt(e) {
	let t = String(e?.event ?? "").trim(), n = String(e?.domain ?? "").trim(), r = Ve(e?.foe) ? e.foe : He(t, n), i = Number.isInteger(e?.will) && e.will > 0 ? Math.min(999, e.will) : Fe.base;
	return {
		event: t,
		domain: n,
		difficulty: Pe(e?.difficulty ?? ""),
		foe: r,
		skillValue: he(e?.skillValue),
		will: i,
		heroName: vt(e?.heroName, "我"),
		foeName: vt(e?.foeName, N[r].name)
	};
}
var bt = (e) => Math.max(1, Math.round(j.avScale / (e.speed || j.defaultSpeed)));
function B(e, t) {
	e.avSeq += 1, t.av = bt(t), t.avSeq = e.avSeq;
}
function xt(e) {
	let t = null;
	for (let n of e.order) {
		let r = e.units[n];
		r.alive && (!t || r.av < t.av || r.av === t.av && r.avSeq < t.avSeq) && (t = r);
	}
	return t;
}
function V(e) {
	let t = Ee(e.state), n = ht(e.state, t);
	e.state.intent = n, n && k(e, {
		type: "intent",
		unitId: "foe",
		skillId: n.skillId
	});
}
function St(e, t, n) {
	let r = e.state, i = t.id === "hero" ? r.units.foe : r.units.hero;
	switch (n.op) {
		case "damage":
			$e(e, t, i, n.amount, n.hits);
			return;
		case "block":
			Ge(e, t, We(n.amount));
			return;
		case "status":
			et(e, n.target === "self" ? t : i, n.status, n.stacks);
			return;
		case "draw":
			t.id === "hero" && wt(e, r.units.hero, n.amount);
			return;
		case "energy":
			if (t.id !== "hero") return;
			r.units.hero.energy += n.amount, k(e, {
				type: "energy",
				unitId: "hero",
				amount: n.amount
			});
			return;
	}
}
function Ct(e, t, n) {
	for (let r of n) {
		if (e.state.result || !t.alive) return;
		St(e, t, r);
	}
}
function wt(e, t, n) {
	let r = e.state.piles, i = 0;
	for (let a = 0; a < n && !(r.hand.length >= j.handLimit); a += 1) {
		if (!r.draw.length) {
			if (!r.discard.length) break;
			r.draw = De(e.state, r.discard), r.discard = [], k(e, {
				type: "reshuffle",
				unitId: t.id,
				count: r.draw.length
			});
		}
		let n = r.draw.pop();
		if (n === void 0) break;
		r.hand.push(n), i += 1;
	}
	return i && k(e, {
		type: "draw",
		unitId: t.id,
		count: i
	}), i;
}
function Tt(e, t) {
	let n = e.state;
	if (!n.result && t.alive) {
		n.activeUnitId = t.id, delete t.freshDebuffs, Ke(t);
		for (let r of nt(t)) if (Qe(e, t, r.amount, t.id, "poison", !1), n.result || !t.alive) return;
		if (t.id === "hero") {
			let t = n.units.hero;
			t.energy = t.energyPerTurn, wt(e, t, t.drawPerTurn);
		}
	}
}
function Et(e, t) {
	let n = e.state;
	!n.result && t.alive && (t.id === "hero" && (n.piles.discard.push(...n.piles.hand), n.piles.hand = []), tt(t), n.activeUnitId = null);
}
function Dt(e, t) {
	let n = e.state, r = n.intent, i = r ? ut(n, r.skillId) : null;
	if (!i) V(e);
	else {
		n.intent = null, k(e, {
			type: "skill",
			unitId: t.id,
			skillId: i.id,
			name: i.name
		}), Ct(e, t, i.effects);
		for (let e of Object.keys(n.cooldowns)) {
			let t = n.cooldowns[e] ?? 0;
			t > 1 ? n.cooldowns[e] = t - 1 : delete n.cooldowns[e];
		}
		i.cooldown > 0 && (n.cooldowns[i.id] = i.cooldown), n.history.push(i.id), n.history.length > j.historyLength && n.history.shift(), t.alive && !n.result && V(e);
	}
}
function Ot(e, t) {
	k(e, {
		type: "turn-start",
		unitId: t.id
	}), Tt(e, t), t.alive && !e.state.result && (Dt(e, t), Et(e, t));
}
function H(e, t = !1) {
	let n = e.state;
	t || (n.turn += 1), n.phase = "player", k(e, {
		type: "turn-start",
		unitId: "hero"
	}), Tt(e, n.units.hero);
}
function kt(e) {
	let t = e.state;
	for (let n = 0; !t.result && n < j.autoStepLimit; n += 1) {
		let n = xt(t);
		if (!n) return;
		let r = n.av;
		for (let e of t.order) t.units[e].alive && (t.units[e].av -= r);
		if (n.id === "hero") {
			H(e);
			return;
		}
		Ot(e, t.units.foe), n.alive && B(t, n);
	}
	t.result || H(e);
}
function At(e) {
	let t = e.state, n = t.units.hero;
	k(e, {
		type: "turn-end",
		unitId: n.id
	}), Et(e, n), t.result || (B(t, n), kt(e));
}
function jt(e, t) {
	let n = e.state, r = n.units.hero, i = n.piles, a = i.hand.indexOf(t.inst);
	a >= 0 && i.hand.splice(a, 1), r.energy -= t.cost, k(e, {
		type: "card",
		unitId: r.id,
		inst: t.inst,
		cardId: t.id,
		name: t.name,
		cost: t.cost
	}), Ct(e, r, t.effects), i.discard.push(t.inst), Oe(e);
}
function Mt(e, t) {
	if (!Ce(e)) throw new _t("invalid-seed");
	let n = yt(t), r = ye(n.skillValue), i = Ue(n.foe, n.difficulty), a = {
		id: "hero",
		name: n.heroName,
		side: "ally",
		maxHp: n.will,
		hp: n.will,
		block: 0,
		alive: !0,
		statuses: {},
		speed: j.defaultSpeed,
		av: 0,
		avSeq: 0,
		energy: 0,
		energyPerTurn: j.energyPerTurn,
		drawPerTurn: j.drawPerTurn,
		multiplier: ge(n.skillValue)
	}, o = {
		id: "foe",
		name: n.foeName,
		side: "enemy",
		maxHp: i.maxHp,
		hp: i.maxHp,
		block: 0,
		alive: !0,
		statuses: {},
		speed: i.speed,
		av: 0,
		avSeq: 0,
		damageScale: i.damageScale,
		skills: i.skills
	}, s = {}, c = r.deck.map((e, t) => {
		let n = `hero#${t}`;
		return s[n] = e, n;
	}), l = {
		version: 1,
		seed: e,
		rng: e,
		setup: n,
		turn: 1,
		phase: "player",
		result: null,
		canEscape: !0,
		activeUnitId: null,
		units: {
			hero: a,
			foe: o
		},
		order: ["hero", "foe"],
		cards: s,
		catalog: r.catalog,
		piles: {
			draw: [],
			hand: [],
			discard: [],
			exhaust: []
		},
		intent: null,
		cooldowns: {},
		history: [],
		avSeq: 0
	}, u = we(l);
	return l.piles.draw = De(l, c), k(u, { type: "battle-start" }), V(u), B(l, o), H(u, !0), l;
}
function Nt(e, t) {
	if (e.result || e.phase !== "player") return "battle-ended";
	if (!t || typeof t != "object") return "invalid-action";
	switch (t.type) {
		case "end-turn": return null;
		case "escape": return e.canEscape && e.units.foe.alive ? null : "escape-unavailable";
		case "play": {
			if (typeof t.inst != "string" || !e.piles.hand.includes(t.inst)) return "card-not-in-hand";
			let n = z(e, t.inst);
			return n ? n.cost > e.units.hero.energy ? "insufficient-energy" : t.targetId !== void 0 && t.targetId !== "foe" ? "invalid-target" : null : "card-not-in-hand";
		}
		default: return "invalid-action";
	}
}
function Pt(e, t) {
	if (!e || e.version !== 1) throw new _t("invalid-state");
	let n = Nt(e, t);
	if (n) return {
		ok: !1,
		state: e,
		reason: n
	};
	let r = structuredClone(e), i = we(r);
	switch (t.type) {
		case "play": {
			let e = z(r, t.inst);
			e && jt(i, e);
			break;
		}
		case "end-turn":
			At(i);
			break;
		case "escape": k(i, { type: "escape" }), A(i, "escape");
	}
	return {
		ok: !0,
		state: r,
		events: i.events
	};
}
function Ft(e) {
	if (!e || e.result || e.phase !== "player") return [];
	let t = [];
	for (let n of e.piles.hand) {
		let r = z(e, n);
		if (!r || r.cost > e.units.hero.energy) continue;
		let i = r.effects.some((e) => e.op === "damage" || e.op === "status" && e.target === "enemy");
		t.push(i ? {
			type: "play",
			inst: n,
			targetId: "foe"
		} : {
			type: "play",
			inst: n
		});
	}
	return t.push({ type: "end-turn" }), e.canEscape && e.units.foe.alive && t.push({ type: "escape" }), t;
}
function It(e, t, n) {
	return Lt(e, t, n).state;
}
function Lt(e, t, n) {
	let r = Mt(e, t), i = [];
	return n.forEach((e, t) => {
		let n = Pt(r, e);
		if (!n.ok) throw new _t(n.reason, t);
		r = n.state, i.push(...n.events);
	}), {
		state: r,
		events: i
	};
}
function Rt(e) {
	let { hero: t, foe: n } = e.units;
	return {
		progress: 1 - n.hp / n.maxHp,
		willRatio: t.hp / t.maxHp
	};
}
function zt(e, t = {}) {
	return t.gaveUp === !0 && e.result !== "victory" && e.result !== "defeat" ? "放弃" : e.result ? Le(e.result, Rt(e).willRatio) : null;
}
// src/modules/challenge/model.ts
var Bt = "ST-GaL-challenge", Vt = (e) => {
	let t = {}, n = e?.sessions;
	if (n && typeof n == "object") for (let [e, r] of Object.entries(n)) r && Number.isInteger(r.seed) && r.setup && Array.isArray(r.actions) && (t[e] = {
		version: Number(r.version) || 0,
		seed: r.seed,
		setup: r.setup,
		actions: r.actions,
		gaveUp: r.gaveUp === !0 || void 0
	});
	return { sessions: t };
}, Ht = (e, t, n) => `${e}:${t}:${n}`, Ut = (e) => e.version === 1;
function Wt(e, t) {
	let n = !1;
	for (let r of Object.keys(e.sessions)) Number(r.split(":")[0]) >= t && (delete e.sessions[r], n = !0);
	return n;
}
var Gt = /\[\s*igs\s*-?\s*challenge-result\s*[:：]\s*([^\]|｜]+?)\s*[|｜]\s*([^\]]+?)\s*\]/gi, Kt = (e, t) => `[igs-challenge-result:${e}|${t}]`;
function qt(e, t, n) {
	for (let r of e) if (!(r.floor <= t || !r.isUser)) {
		for (let e of r.text.matchAll(Gt)) if (e[1].trim() === n && Ie.includes(e[2].trim())) return e[2].trim();
	}
	return null;
}
var Jt = {
	圆满: [["压力", "-中"]],
	勉强: [["压力", "-轻"], ["体力", "-轻"]],
	失败: [["压力", "+中"], ["体力", "-中"]],
	放弃: [["压力", "+轻"]]
};
function Yt(e, t) {
	let n = Jt[e].filter(([e]) => t.includes(e)).map(([e, t]) => `${e}${t}`);
	return n.length ? `[igs-stat:${n.join("|")}]` : "";
}
function Xt(e, t, n) {
	return [Kt(e, t), Yt(t, n)].filter(Boolean).join("");
}
function Zt() {
	return [
		"[ST-GaL 日常挑战]",
		`剧情中角色面对一件需要努力才能完成的事（考试、谈判、比赛、打工高峰……）时，可在正文写 [igs-challenge:事件|领域|难度]，难度用 ${je.join(" / ")}；写完就停在挑战开始前，不要替用户决定结果。`,
		"用户打完后会在消息里附 [igs-challenge-result:事件|圆满/勉强/失败/放弃]，请据此续写结果。一次回复最多一个挑战，日常对话不要滥用。"
	].join("\n");
}
// src/modules/challenge/ChallengePanel.vue?vue&type=script&setup=true&lang.ts
var Qt = { class: "stgal-challenge-panel" }, $t = { class: "stgal-challenge-head" }, en = {
	class: "stgal-challenge-unit stgal-challenge-foe",
	"data-stgal-challenge-foe": ""
}, tn = { class: "stgal-challenge-name" }, nn = { class: "stgal-challenge-bar" }, rn = { class: "stgal-challenge-tags" }, an = { key: 0 }, on = ["title"], sn = {
	key: 0,
	class: "stgal-challenge-intent",
	"data-stgal-challenge-intent": ""
}, cn = {
	class: "stgal-challenge-unit stgal-challenge-hero",
	"data-stgal-challenge-hero": ""
}, ln = { class: "stgal-challenge-name" }, un = { class: "stgal-challenge-bar stgal-challenge-bar-hero" }, dn = { class: "stgal-challenge-tags" }, fn = { "data-stgal-challenge-energy": "" }, pn = { key: 0 }, mn = ["title"], hn = {
	key: 0,
	class: "stgal-challenge-result",
	"data-stgal-challenge-result": ""
}, gn = { class: "stgal-challenge-result-title" }, _n = { key: 0 }, vn = { class: "stgal-challenge-actions" }, yn = {
	class: "stgal-challenge-hand",
	"data-stgal-challenge-hand": ""
}, bn = [
	"disabled",
	"data-stgal-challenge-play",
	"onClick"
], xn = { class: "stgal-challenge-cost" }, Sn = { class: "stgal-challenge-actions" }, Cn = {
	class: "stgal-challenge-log",
	"data-stgal-challenge-log": ""
}, wn = /* @__PURE__ */ s({
	__name: "ChallengePanel",
	props: {
		state: {},
		outcome: {},
		log: {},
		sent: { type: Boolean }
	},
	emits: [
		"act",
		"close",
		"retry",
		"send"
	],
	setup(t, { emit: r }) {
		let s = t, p = r, m = i(() => lt(s.state.units.hero)), h = i(() => lt(s.state.units.foe)), ne = i(() => s.state.units.hero.energy), g = i(() => dt(s.state)), re = i(() => ot(s.state)), _ = i(() => new Set(Ft(s.state).flatMap((e) => e.type === "play" ? [e.inst] : []))), v = (e) => `${Math.max(0, Math.round(e.hp / Math.max(1, e.maxHp) * 100))}%`, y = i(() => s.state.setup);
		function b(e) {
			!s.outcome && _.value.has(e) && p("act", {
				type: "play",
				inst: e
			});
		}
		return (r, i) => (u(), o("div", {
			class: "stgal-challenge-mask",
			"data-stgal": "challenge-panel",
			onClick: i[5] ||= e((e) => p("close"), ["self"])
		}, [c("div", Qt, [
			c("header", $t, [
				c("b", null, f(y.value.event), 1),
				c("span", null, f(y.value.domain) + " · " + f(y.value.difficulty) + " · 第 " + f(t.state.turn) + " " + f(d(R).turn), 1),
				c("button", {
					type: "button",
					class: "stgal-challenge-x",
					title: "关闭（进度会保留）",
					"data-stgal-challenge-close": "",
					onClick: i[0] ||= (e) => p("close")
				}, "×")
			]),
			c("section", en, [
				c("div", tn, f(d(R).enemy) + "：" + f(h.value.name), 1),
				c("div", nn, [c("i", { style: te({ width: v(h.value) }) }, null, 4), c("span", null, f(d(R).foeHp) + " " + f(h.value.hp) + "/" + f(h.value.maxHp), 1)]),
				c("div", rn, [h.value.block ? (u(), o("span", an, "🛡 " + f(h.value.block), 1)) : a("", !0), (u(!0), o(l, null, n(h.value.statuses, (e) => (u(), o("span", {
					key: e.status,
					title: e.description
				}, f(e.name) + " " + f(e.stacks), 9, on))), 128))]),
				g.value && !t.outcome ? (u(), o("div", sn, "下一步（" + f(g.value.label) + "）：" + f(g.value.text), 1)) : a("", !0)
			]),
			c("section", cn, [
				c("div", ln, f(m.value.name), 1),
				c("div", un, [c("i", { style: te({ width: v(m.value) }) }, null, 4), c("span", null, f(d(R).hp) + " " + f(m.value.hp) + "/" + f(m.value.maxHp), 1)]),
				c("div", dn, [
					c("span", fn, f(d(R).energy) + " " + f(ne.value), 1),
					m.value.block ? (u(), o("span", pn, "🛡 " + f(m.value.block), 1)) : a("", !0),
					(u(!0), o(l, null, n(m.value.statuses, (e) => (u(), o("span", {
						key: e.status,
						title: e.description
					}, f(e.name) + " " + f(e.stacks), 9, mn))), 128))
				])
			]),
			t.outcome ? (u(), o("div", hn, [
				c("div", gn, "结果：" + f(t.outcome), 1),
				t.sent ? (u(), o("small", _n, "结果已填进输入框，发送下一条消息后生效。")) : a("", !0),
				c("div", vn, [c("button", {
					type: "button",
					class: "menu_button",
					"data-stgal-challenge-send": "",
					onClick: i[1] ||= (e) => p("send")
				}, f(t.sent ? "再填一次" : "填进输入框"), 1), c("button", {
					type: "button",
					class: "menu_button",
					"data-stgal-challenge-retry": "",
					onClick: i[2] ||= (e) => p("retry")
				}, "重新挑战")])
			])) : (u(), o(l, { key: 1 }, [c("div", yn, [(u(!0), o(l, null, n(re.value, (e) => (u(), o("button", {
				key: e.inst,
				type: "button",
				class: ee(["stgal-challenge-cardbtn", { "is-off": !d(st)(t.state, e) }]),
				disabled: !_.value.has(e.inst),
				"data-stgal-challenge-play": e.inst,
				onClick: (t) => b(e.inst)
			}, [
				c("span", xn, f(e.cost), 1),
				c("b", null, f(e.name), 1),
				c("small", null, f(e.text), 1)
			], 10, bn))), 128))]), c("div", Sn, [c("button", {
				type: "button",
				class: "menu_button",
				"data-stgal-challenge-end": "",
				onClick: i[3] ||= (e) => p("act", { type: "end-turn" })
			}, "结束" + f(d(R).turn), 1), c("button", {
				type: "button",
				class: "menu_button",
				"data-stgal-challenge-escape": "",
				onClick: i[4] ||= (e) => p("act", { type: "escape" })
			}, f(d(R).escape), 1)])], 64)),
			c("ol", Cn, [(u(!0), o(l, null, n(t.log, (e, t) => (u(), o("li", { key: t }, f(e), 1))), 128))])
		])]));
	}
}), Tn = 1, En = 0, U = null, W = null, G = [], K = { sessions: {} }, q = /* @__PURE__ */ new Map(), J = (e) => String(e.ctx().getCurrentChatId?.() ?? ""), Dn = () => {
	y.value++;
};
function On(e, t) {
	let n = e.ctx();
	typeof n.setExtensionPrompt == "function" && n.setExtensionPrompt(Bt, t, Tn, U?.settings.prompt.depth ?? 1, !1, En);
}
var kn = (e, t) => Ht(e, G[e]?.swipeId ?? 0, t.event), An = () => G.map((e) => ({
	floor: e.index,
	isUser: e.isUser,
	text: e.text
}));
function jn(e, t) {
	let n = q.get(e);
	if (n && n.length === t.actions.length && n.gaveUp === !!t.gaveUp) return n.state;
	try {
		let n = It(t.seed, t.setup, t.actions);
		return q.set(e, {
			length: t.actions.length,
			gaveUp: !!t.gaveUp,
			state: n
		}), n;
	} catch {
		return null;
	}
}
var Mn = (e, t) => zt(e, { gaveUp: t.gaveUp });
function Nn(e, t) {
	let n = qt(An(), e, t.event);
	if (n) return {
		phase: "settled",
		outcome: n
	};
	let r = kn(e, t), i = K.sessions[r];
	if (!i) return {
		phase: "new",
		outcome: ""
	};
	if (!Ut(i)) return {
		phase: "stale",
		outcome: ""
	};
	let a = jn(r, i);
	if (!a) return {
		phase: "stale",
		outcome: ""
	};
	let o = Mn(a, i);
	return o ? {
		phase: "pending",
		outcome: o
	} : {
		phase: "playing",
		outcome: ""
	};
}
async function Y(e, t) {
	let n = J(e);
	if (!n) throw Error("没有打开的聊天");
	await v(e, n, (e) => {
		let n = Vt(e.modules.challenge);
		t(n), e.modules.challenge = n, K = n;
	}), Dn();
}
function Pn() {
	return !U || U.settings.modules.stats !== !0 ? [] : U.settings.stats.bars.map((e) => e.name);
}
function Fn(e) {
	let t = document.querySelector("#send_textarea");
	return t ? (t.value = t.value.trim() ? `${t.value.replace(/\s+$/, "")}\n${e}` : e, t.dispatchEvent(new Event("input", { bubbles: !0 })), !0) : !1;
}
function In(e, t) {
	let n = (e) => e === "hero" ? t.units.hero.name : t.units.foe.name;
	switch (e.type) {
		case "card":
		case "skill": return `${n(e.unitId)}：${e.name}`;
		case "damage": return `${n(e.target)} 受到 ${e.hpLoss}${e.blocked ? `（挡下 ${e.blocked}）` : ""}`;
		case "block": return `${n(e.target)} 防守 +${e.amount}`;
		case "status": return `${n(e.target)} ${e.stacks > 0 ? "+" : ""}${e.stacks} 层状态`;
		case "turn-start": return e.unitId === "hero" ? `—— 第 ${e.turn} 回合 ——` : "";
		default: return "";
	}
}
var X = p(null), Z = null, Q = null;
function Ln() {
	Z?.unmount(), Q?.remove(), Z = null, Q = null, X.value = null;
}
function Rn() {
	Z || (Q = document.createElement("div"), Q.className = "stgal-challenge-root", document.body.appendChild(Q), Z = t({ render: () => {
		let e = X.value;
		return e ? r(wn, {
			state: e.state,
			outcome: e.outcome,
			log: e.log,
			sent: e.sent,
			onAct: (e) => void Bn(e).catch((e) => {
				$ = Promise.resolve(), console.warn("[ST-GaL] 挑战保存失败", e);
			}),
			onClose: Ln,
			onRetry: () => void Wn(),
			onSend: () => zn()
		}) : null;
	} }), Z.mount(Q));
}
function zn() {
	let e = X.value;
	if (!e?.outcome) return;
	let t = Fn(Xt(e.event, e.outcome, Pn()));
	X.value = {
		...e,
		sent: t
	};
}
async function Bn(e) {
	let t = X.value, n = U?.host;
	if (!t || !n || t.outcome) return;
	let r = Pt(t.state, e);
	if (!r.ok) return;
	let i = e.type === "escape", a = {
		...t.session,
		actions: [...t.session.actions, e],
		gaveUp: i || void 0
	};
	K.sessions[t.key] = a, q.set(t.key, {
		length: a.actions.length,
		gaveUp: i,
		state: r.state
	});
	let o = zt(r.state, { gaveUp: i }), s = r.events.map((e) => In(e, r.state)).filter(Boolean);
	X.value = {
		...t,
		session: a,
		state: r.state,
		outcome: o,
		log: [...t.log, ...s].slice(-8),
		sent: !1
	}, o && zn(), await Vn(n, t.key, a);
}
var $ = Promise.resolve();
function Vn(e, t, n) {
	return $ = $.then(() => {
		let r = X.value;
		if (r?.key !== t || r.session === n) return Y(e, (e) => {
			e.sessions[t] = n;
		});
	}), $;
}
function Hn(e) {
	let t = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0], n = U?.host.ctx();
	return {
		version: 1,
		seed: t,
		setup: Mt(t, {
			event: e.event,
			domain: e.domain,
			difficulty: e.difficulty,
			heroName: String(n?.name1 ?? "") || void 0
		}).setup,
		actions: []
	};
}
async function Un(e, t, n) {
	let r = U?.host;
	if (!r) return;
	let i = K.sessions[e];
	if (n || !i || !Ut(i)) {
		i = Hn(t);
		let n = i;
		q.delete(e), await Y(r, (t) => {
			t.sessions[e] = n;
		});
	}
	let a = jn(e, i);
	a && (X.value = {
		key: e,
		event: t.event,
		session: i,
		state: a,
		outcome: Mn(a, i),
		log: [],
		sent: !1
	}, Rn());
}
async function Wn() {
	let e = X.value;
	e && await Un(e.key, {
		kind: "challenge",
		event: e.event,
		domain: e.state.setup.domain,
		difficulty: e.state.setup.difficulty
	}, !0);
}
async function Gn(e) {
	if (!U) return;
	let t = J(e);
	if (!t) G = [], K = { sessions: {} };
	else {
		let n = await m(e);
		if (!U || J(e) !== t) return;
		if (G = n, K = Vt(_(e).modules.challenge), Wt(K, G.length)) {
			let t = Object.keys(K.sessions);
			Y(e, (e) => {
				for (let n of Object.keys(e.sessions)) t.includes(n) || delete e.sessions[n];
			}).catch(() => {});
		}
	}
	Dn();
}
var Kn = {
	id: "challenge",
	async activate(e) {
		U = e;
		let t = e.host;
		g("challenge", !0), ne("challenge-result"), b.value = {
			status: Nn,
			open(e, t) {
				Un(kn(e, t), t, !1).catch((e) => console.warn("[ST-GaL] 打开挑战失败", e));
			}
		}, On(t, Zt()), W = h(t, () => void Gn(t), 400), await Gn(t);
	},
	deactivate() {
		W?.(), W = null, Ln(), g("challenge", !1), re("challenge-result"), b.value = null, U && On(U.host, ""), U = null, G = [], K = { sessions: {} }, q.clear(), Dn();
	}
};
export { Kn as default };
