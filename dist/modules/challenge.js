import { a as e, d as t, t as n } from "./fullscreen.js";
import { E as r, _ as i, a, c as o, l as s, m as c, o as l, r as u, w as d } from "./runtime-core.esm-bundler.js";
import { T as f, et as ee, rt as p, tt as te, v as m } from "./reactivity.esm-bundler.js";
import { n as h } from "./chat.js";
import { t as ne } from "./events.js";
import { a as g, n as _, o as v } from "./directive-tags.js";
import { r as y, s as b } from "./chat-state.js";
import { n as re, t as ie } from "./challenge-hook.js";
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
}), ae = (e) => ({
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
}), oe = (e) => ({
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
}), D = "basic-strike", se = "basic-defend", ce = Object.freeze({
	[D]: E(D, "进攻", "attack", 1, "basic", "basic-strike", [x(6)]),
	[se]: E(se, "防守", "skill", 1, "basic", "basic-defend", [S(5)])
}), le = Object.freeze([
	"common",
	"uncommon",
	"rare",
	"epic"
]), ue = Object.freeze({
	push: 3,
	hold: 3,
	combo: 2,
	tempo: 1,
	ace: 1
}), de = Object.freeze([
	"push",
	"hold",
	"combo",
	"tempo",
	"ace"
]), fe = Object.freeze({
	push: "全力应对",
	hold: "沉着应对",
	combo: "连番应对",
	tempo: "抓紧时机",
	ace: "孤注一掷"
}), pe = Object.freeze([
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
			[x(15), oe(6)]
		],
		tempo: [
			"skill",
			1,
			"common",
			"surge",
			[ae(1), S(5)]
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
			[x(15), oe(6)]
		],
		tempo: [
			"skill",
			1,
			"uncommon",
			"surge",
			[ae(1), S(6)]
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
]), me = Object.freeze([
	E("ch-life-1", "深呼吸", "skill", 1, "common", "guard", [S(9)]),
	E("ch-life-2", "暂作休息", "skill", 1, "common", "brace", [S(6), C(1)]),
	E("ch-life-3", "温习要点", "skill", 1, "common", "prepare", [C(2), S(4)]),
	E("ch-life-4", "整理思路", "attack", 1, "common", "quick", [x(8), C(1)])
]), he = .7, ge = 1.5;
function _e(e) {
	let t = Number(e);
	return Number.isFinite(t) ? Math.min(100, Math.max(0, Math.round(t))) : 50;
}
function ve(e) {
	let t = _e(e), n = t >= 50 ? 1 + (t - 50) * .01 : 1 - (50 - t) * .006;
	return Math.round(Math.min(ge, Math.max(he, n)) * 100) / 100;
}
function ye(e) {
	let t = Number(e);
	return t >= 30 ? t < 60 ? 1 : t < 80 ? 2 : 3 : 0;
}
var be = (e, t) => e > 0 ? Math.max(1, Math.round(e * t)) : e;
function xe(e = 50) {
	let t = ye(e), n = pe[t] ?? pe[1], r = { ...ce }, i = [...[
		,
		,
		,
	].fill(D), ...[
		,
		,
		,
	].fill(se)];
	for (let e of de) {
		let t = n?.[e];
		if (!t) continue;
		let [a, o, s, c, l] = t, u = `ch-${e}`;
		r[u] = E(u, fe[e], a, o, s, c, l), i.push(...Array(ue[e]).fill(u));
	}
	for (let e of me) r[e.id] = e, i.push(e.id);
	return {
		rarity: le[t] ?? "common",
		deck: i,
		catalog: r
	};
}
// src/modules/challenge/engine/random.ts
function Se(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e += 1) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return n >>> 0;
}
function Ce(e) {
	let t = e + 0x6d2b79f5 >>> 0, n = Math.imul(t ^ t >>> 15, t | 1);
	return n ^= n + Math.imul(n ^ n >>> 7, n | 61), {
		value: ((n ^ n >>> 14) >>> 0) / 4294967296,
		state: t
	};
}
function we(e, t) {
	let { value: n, state: r } = Ce(e);
	return {
		value: Math.floor(n * Math.max(1, t)),
		state: r
	};
}
var Te = (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 0xffffffff, Ee = (e) => ({
	state: e,
	events: []
});
function O(e, t) {
	e.events.push({
		turn: e.state.turn,
		...t
	});
}
function De(e, t) {
	let n = we(e.rng, t);
	return e.rng = n.state, n.value;
}
function Oe(e) {
	let t = Ce(e.rng);
	return e.rng = t.state, t.value;
}
function ke(e, t) {
	for (let n = t.length - 1; n > 0; --n) {
		let r = De(e, n + 1), i = t[n];
		t[n] = t[r], t[r] = i;
	}
	return t;
}
function k(e, t) {
	e.state.result || (e.state.result = t, e.state.phase = "ended", O(e, {
		type: "battle-end",
		result: t
	}));
}
function Ae(e) {
	let { state: t } = e;
	t.result || (t.units.hero.alive ? t.units.foe.alive || k(e, "victory") : k(e, "defeat"));
}
// src/modules/challenge/engine/rules.ts
var A = Object.freeze({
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
}), je = Object.freeze({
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
}), Me = Object.freeze({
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
}), Ne = Object.freeze([
	"轻松",
	"普通",
	"艰难"
]), Pe = {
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
}, Fe = new Map(Ne.flatMap((e) => Pe[e].map((t) => [t, e])));
function Ie(e) {
	let t = String(e ?? "").trim();
	return Fe.get(t) ?? Fe.get(t.toLowerCase()) ?? "普通";
}
var Le = Object.freeze({
	base: 60,
	step: 12,
	staminaLow: 30,
	stressHigh: 70
}), Re = Object.freeze([
	"圆满",
	"勉强",
	"失败",
	"放弃"
]);
function ze(e, t) {
	return e === "escape" ? "放弃" : e === "victory" ? t >= .6 ? "圆满" : "勉强" : "失败";
}
function Be(e, t, n) {
	let r = A.speedJitter, i = je[e].speed + (t ? n % (2 * r + 1) - r : 0), a = A.defaultSpeed;
	return Math.round(i > a ? a + (i - a) * A.enemySpeedGain : i);
}
// src/modules/challenge/engine/foes.ts
var j = (e, t) => Math.max(1, Math.floor(e * t)), Ve = Object.freeze({
	slash: {
		intent: "attack",
		label: "施压",
		build: (e) => [{
			op: "damage",
			amount: j(e, .6),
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
			amount: j(e, 1),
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
			amount: j(e, .3),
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
			amount: j(e, .6),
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
			amount: j(e, .5),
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
}), M = Object.freeze({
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
}), N = Object.freeze([
	"interviewer",
	"judge",
	"counterpart",
	"deadline",
	"elder",
	"examiner"
]), He = "elder", Ue = (e) => typeof e == "string" && N.includes(e);
function We(e, t) {
	let n = String(e ?? "");
	for (let e of N) if (M[e].words.some((e) => n.includes(e))) return e;
	for (let e of N) if (M[e].domains.includes(t)) return e;
	return He;
}
function Ge(e, t) {
	let n = Me[t], r = je[n.engineTier], i = Math.max(1, Math.round(r.hp * r.hpScale)), a = Math.min(5, Math.round(r.damageScale * 100) / 100), o = M[e].skills.map(([t, n], i) => {
		let a = Ve[n];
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
		speed: Be(n.engineTier, e, Se(`speed:${e}`)),
		skills: o
	};
}
// src/modules/challenge/engine/mechanics/block.ts
var Ke = (e) => Math.max(0, e);
function qe(e, t, n) {
	t.alive && (t.block += n, O(e, {
		type: "block",
		target: t.id,
		amount: n
	}));
}
function Je(e) {
	e.block = 0;
}
var Ye = Object.freeze({
	id: "weak",
	name: "慌乱",
	description: "进攻只剩75%，回合结束减 1 层",
	debuff: !0,
	decaysAtTurnEnd: !0,
	outgoing: (e) => Math.floor(e * 75 / 100)
}), Xe = Object.freeze({
	id: "vulnerable",
	name: "破绽",
	description: "受到的进攻变为150%，回合结束减 1 层",
	debuff: !0,
	decaysAtTurnEnd: !0,
	incoming: (e) => Math.floor(e * 150 / 100)
});
// src/modules/challenge/engine/mechanics/types.ts
function P(e, t, n) {
	n > 0 ? e.statuses[t] = n : delete e.statuses[t];
}
// src/modules/challenge/engine/mechanics/poison.ts
var Ze = Object.freeze({
	id: "poison",
	name: "煎熬",
	description: "回合开始失去等同层数的意志（无视防守），然后减 1 层",
	debuff: !0,
	decaysAtTurnEnd: !1,
	turnStart: (e) => {
		let t = e.statuses.poison ?? 0;
		return t <= 0 ? 0 : (P(e, "poison", t - 1), t);
	}
}), F = Object.freeze({
	weak: Ye,
	vulnerable: Xe,
	poison: Ze
}), I = Object.freeze([
	"weak",
	"vulnerable",
	"poison"
]);
// src/modules/challenge/engine/mechanics/damage.ts
function Qe(e, t, n) {
	let r = n;
	if (e) {
		r = Math.round(r * (e.damageScale ?? 1));
		for (let t of I) {
			let n = F[t].outgoing;
			n && (e.statuses[t] ?? 0) > 0 && (r = n(r));
		}
	}
	if (t) for (let e of I) {
		let n = F[e].incoming;
		n && (t.statuses[e] ?? 0) > 0 && (r = n(r));
	}
	return Math.max(0, r);
}
function $e(e, t) {
	t.hp = 0, t.alive = !1, t.block = 0, t.id === "foe" && (e.state.intent = null), O(e, {
		type: "defeated",
		unitId: t.id
	});
}
function et(e, t, n, r, i, a) {
	if (e.state.result || !t.alive || n <= 0) return 0;
	let o = a ? Math.min(t.block, n) : 0;
	t.block -= o;
	let s = Math.min(t.hp, n - o);
	return t.hp -= s, O(e, {
		type: "damage",
		kind: i,
		source: r,
		target: t.id,
		amount: n,
		blocked: o,
		hpLoss: s
	}), t.hp <= 0 && $e(e, t), Ae(e), s;
}
function tt(e, t, n, r, i) {
	for (let a = 0; a < Math.max(1, i); a += 1) {
		if (e.state.result || !t.alive || !n.alive) return;
		et(e, n, Qe(t, n, r), t.id, "attack", !0);
	}
}
// src/modules/challenge/engine/mechanics/status.ts
function nt(e, t, n, r) {
	if (!t.alive || r <= 0) return;
	P(t, n, (t.statuses[n] ?? 0) + r);
	let i = F[n];
	if (e.state.activeUnitId === t.id && i.debuff && i.decaysAtTurnEnd) {
		let e = t.freshDebuffs ??= [];
		e.includes(n) || e.push(n);
	}
	O(e, {
		type: "status",
		target: t.id,
		status: n,
		stacks: r
	});
}
function rt(e) {
	let t = e.freshDebuffs ?? [];
	for (let n of I) {
		let r = e.statuses[n] ?? 0;
		F[n].decaysAtTurnEnd && r > 0 && !t.includes(n) && P(e, n, r - 1);
	}
	delete e.freshDebuffs;
}
function it(e) {
	let t = [];
	for (let n of I) {
		let r = F[n].turnStart?.(e) ?? 0;
		r > 0 && t.push({
			status: n,
			amount: r
		});
	}
	return t;
}
// src/modules/challenge/engine/labels.ts
var L = Object.freeze({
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
}), at = Object.freeze({
	attack: "施压",
	defend: "拖延",
	debuff: "刁难"
});
function ot(e) {
	switch (e.op) {
		case "damage": return e.hits > 1 ? `进攻 ${e.amount}×${e.hits}` : `进攻 ${e.amount}`;
		case "block": return `防守 ${e.amount}`;
		case "draw": return `抽 ${e.amount} 张牌`;
		case "energy": return `精力 +${e.amount}`;
		case "status": {
			let t = F[e.status].name;
			return e.target === "self" ? `自己${t} ${e.stacks} 层` : `让对方${t} ${e.stacks} 层`;
		}
	}
}
var st = (e) => e.map(ot).join("，");
// src/modules/challenge/engine/view.ts
function R(e, t) {
	let n = e.cards[t], r = n ? e.catalog[n] : void 0;
	if (!r) return null;
	let i = e.units.hero.multiplier, a = r.effects.map((e) => e.op === "damage" || e.op === "block" ? {
		...e,
		amount: be(e.amount, i)
	} : e);
	return {
		...r,
		effects: a,
		inst: t,
		text: st(a)
	};
}
var ct = (e) => e.piles.hand.map((t) => R(e, t)).filter((e) => e !== null), lt = (e, t) => t.cost <= e.units.hero.energy, ut = (e) => I.filter((t) => (e.statuses[t] ?? 0) > 0).map((t) => ({
	status: t,
	name: F[t].name,
	stacks: e.statuses[t] ?? 0,
	description: F[t].description
})), dt = (e) => ({
	id: e.id,
	name: e.name,
	hp: e.hp,
	maxHp: e.maxHp,
	block: e.block,
	alive: e.alive,
	statuses: ut(e)
});
function ft(e, t) {
	return e.units.foe.skills.find((e) => e.id === t) ?? null;
}
function pt(e) {
	let t = e.units.foe, n = e.intent && t.alive ? ft(e, e.intent.skillId) : null;
	if (!e.intent || !n) return null;
	let r = e.units.hero, i = 0, a = 0, o = 0, s = [], c = [];
	for (let e of n.effects) if (e.op === "damage") i = Qe(t, r, e.amount), a += e.hits, c.push(e.hits > 1 ? `进攻 ${i}×${e.hits}` : `进攻 ${i}`);
	else if (e.op === "block") o += Ke(e.amount), c.push(`防守 ${o}`);
	else if (e.op === "status") {
		let t = F[e.status].name;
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
		label: at[n.intent],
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
function mt(e) {
	let t = e[e.length - 1];
	if (t === void 0) return null;
	let n = 0;
	for (let r = e.length - 1; r >= 0 && e[r] === t; --r) n += 1;
	return n >= A.maxSkillRepeat ? t : null;
}
function ht(e, t) {
	if (!e.length) return null;
	let n = e.reduce((e, t) => e + (t.weight || 1), 0), r = Math.min(.999999, Math.max(0, Number(t) || 0)) * n;
	for (let t of e) if (r -= t.weight || 1, r < 0) return t;
	return e[e.length - 1] ?? null;
}
var gt = (e) => e.some((e) => e.op === "damage" || e.op === "status" && e.target === "enemy");
function _t(e, t) {
	let n = e.units.foe;
	if (!n.alive || !n.skills.length) return null;
	let r = mt(e.history), i = n.skills.filter((t) => !((e.cooldowns[t.id] ?? 0) > 0)), a = i.filter((e) => e.id !== r), o = ht(a.length ? a : i.length ? i : n.skills, t);
	return o ? {
		skillId: o.id,
		targetId: gt(o.effects) && e.units.hero.alive ? "hero" : null
	} : null;
}
Object.freeze({
	weak: 1.75,
	vulnerable: 1.75,
	poison: 1.2
});
var vt = 20, z = class extends Error {
	reason;
	index;
	constructor(e, t = null) {
		super(t === null ? `challenge: ${e}` : `challenge: ${e} at action ${t}`), this.name = "ChallengeError", this.reason = e, this.index = t;
	}
}, yt = (e, t) => {
	let n = typeof e == "string" ? e.trim() : "";
	return n ? [...n].slice(0, vt).join("") : t;
};
function bt(e) {
	let t = String(e?.event ?? "").trim(), n = String(e?.domain ?? "").trim(), r = Ue(e?.foe) ? e.foe : We(t, n), i = Number.isInteger(e?.will) && e.will > 0 ? Math.min(999, e.will) : Le.base;
	return {
		event: t,
		domain: n,
		difficulty: Ie(e?.difficulty ?? ""),
		foe: r,
		skillValue: _e(e?.skillValue),
		will: i,
		heroName: yt(e?.heroName, "我"),
		foeName: yt(e?.foeName, M[r].name)
	};
}
var xt = (e) => Math.max(1, Math.round(A.avScale / (e.speed || A.defaultSpeed)));
function B(e, t) {
	e.avSeq += 1, t.av = xt(t), t.avSeq = e.avSeq;
}
function St(e) {
	let t = null;
	for (let n of e.order) {
		let r = e.units[n];
		r.alive && (!t || r.av < t.av || r.av === t.av && r.avSeq < t.avSeq) && (t = r);
	}
	return t;
}
function V(e) {
	let t = Oe(e.state), n = _t(e.state, t);
	e.state.intent = n, n && O(e, {
		type: "intent",
		unitId: "foe",
		skillId: n.skillId
	});
}
function Ct(e, t, n) {
	let r = e.state, i = t.id === "hero" ? r.units.foe : r.units.hero;
	switch (n.op) {
		case "damage":
			tt(e, t, i, n.amount, n.hits);
			return;
		case "block":
			qe(e, t, Ke(n.amount));
			return;
		case "status":
			nt(e, n.target === "self" ? t : i, n.status, n.stacks);
			return;
		case "draw":
			t.id === "hero" && Tt(e, r.units.hero, n.amount);
			return;
		case "energy":
			if (t.id !== "hero") return;
			r.units.hero.energy += n.amount, O(e, {
				type: "energy",
				unitId: "hero",
				amount: n.amount
			});
			return;
	}
}
function wt(e, t, n) {
	for (let r of n) {
		if (e.state.result || !t.alive) return;
		Ct(e, t, r);
	}
}
function Tt(e, t, n) {
	let r = e.state.piles, i = 0;
	for (let a = 0; a < n && !(r.hand.length >= A.handLimit); a += 1) {
		if (!r.draw.length) {
			if (!r.discard.length) break;
			r.draw = ke(e.state, r.discard), r.discard = [], O(e, {
				type: "reshuffle",
				unitId: t.id,
				count: r.draw.length
			});
		}
		let n = r.draw.pop();
		if (n === void 0) break;
		r.hand.push(n), i += 1;
	}
	return i && O(e, {
		type: "draw",
		unitId: t.id,
		count: i
	}), i;
}
function Et(e, t) {
	let n = e.state;
	if (!n.result && t.alive) {
		n.activeUnitId = t.id, delete t.freshDebuffs, Je(t);
		for (let r of it(t)) if (et(e, t, r.amount, t.id, "poison", !1), n.result || !t.alive) return;
		if (t.id === "hero") {
			let t = n.units.hero;
			t.energy = t.energyPerTurn, Tt(e, t, t.drawPerTurn);
		}
	}
}
function Dt(e, t) {
	let n = e.state;
	!n.result && t.alive && (t.id === "hero" && (n.piles.discard.push(...n.piles.hand), n.piles.hand = []), rt(t), n.activeUnitId = null);
}
function Ot(e, t) {
	let n = e.state, r = n.intent, i = r ? ft(n, r.skillId) : null;
	if (!i) V(e);
	else {
		n.intent = null, O(e, {
			type: "skill",
			unitId: t.id,
			skillId: i.id,
			name: i.name
		}), wt(e, t, i.effects);
		for (let e of Object.keys(n.cooldowns)) {
			let t = n.cooldowns[e] ?? 0;
			t > 1 ? n.cooldowns[e] = t - 1 : delete n.cooldowns[e];
		}
		i.cooldown > 0 && (n.cooldowns[i.id] = i.cooldown), n.history.push(i.id), n.history.length > A.historyLength && n.history.shift(), t.alive && !n.result && V(e);
	}
}
function kt(e, t) {
	O(e, {
		type: "turn-start",
		unitId: t.id
	}), Et(e, t), t.alive && !e.state.result && (Ot(e, t), Dt(e, t));
}
function H(e, t = !1) {
	let n = e.state;
	t || (n.turn += 1), n.phase = "player", O(e, {
		type: "turn-start",
		unitId: "hero"
	}), Et(e, n.units.hero);
}
function At(e) {
	let t = e.state;
	for (let n = 0; !t.result && n < A.autoStepLimit; n += 1) {
		let n = St(t);
		if (!n) return;
		let r = n.av;
		for (let e of t.order) t.units[e].alive && (t.units[e].av -= r);
		if (n.id === "hero") {
			H(e);
			return;
		}
		kt(e, t.units.foe), n.alive && B(t, n);
	}
	t.result || H(e);
}
function jt(e) {
	let t = e.state, n = t.units.hero;
	O(e, {
		type: "turn-end",
		unitId: n.id
	}), Dt(e, n), t.result || (B(t, n), At(e));
}
function Mt(e, t) {
	let n = e.state, r = n.units.hero, i = n.piles, a = i.hand.indexOf(t.inst);
	a >= 0 && i.hand.splice(a, 1), r.energy -= t.cost, O(e, {
		type: "card",
		unitId: r.id,
		inst: t.inst,
		cardId: t.id,
		name: t.name,
		cost: t.cost
	}), wt(e, r, t.effects), i.discard.push(t.inst), Ae(e);
}
function Nt(e, t) {
	if (!Te(e)) throw new z("invalid-seed");
	let n = bt(t), r = xe(n.skillValue), i = Ge(n.foe, n.difficulty), a = {
		id: "hero",
		name: n.heroName,
		side: "ally",
		maxHp: n.will,
		hp: n.will,
		block: 0,
		alive: !0,
		statuses: {},
		speed: A.defaultSpeed,
		av: 0,
		avSeq: 0,
		energy: 0,
		energyPerTurn: A.energyPerTurn,
		drawPerTurn: A.drawPerTurn,
		multiplier: ve(n.skillValue)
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
	}, u = Ee(l);
	return l.piles.draw = ke(l, c), O(u, { type: "battle-start" }), V(u), B(l, o), H(u, !0), l;
}
function Pt(e, t) {
	if (e.result || e.phase !== "player") return "battle-ended";
	if (!t || typeof t != "object") return "invalid-action";
	switch (t.type) {
		case "end-turn": return null;
		case "escape": return e.canEscape && e.units.foe.alive ? null : "escape-unavailable";
		case "play": {
			if (typeof t.inst != "string" || !e.piles.hand.includes(t.inst)) return "card-not-in-hand";
			let n = R(e, t.inst);
			return n ? n.cost > e.units.hero.energy ? "insufficient-energy" : t.targetId !== void 0 && t.targetId !== "foe" ? "invalid-target" : null : "card-not-in-hand";
		}
		default: return "invalid-action";
	}
}
function Ft(e, t) {
	if (!e || e.version !== 1) throw new z("invalid-state");
	let n = Pt(e, t);
	if (n) return {
		ok: !1,
		state: e,
		reason: n
	};
	let r = structuredClone(e), i = Ee(r);
	switch (t.type) {
		case "play": {
			let e = R(r, t.inst);
			e && Mt(i, e);
			break;
		}
		case "end-turn":
			jt(i);
			break;
		case "escape": O(i, { type: "escape" }), k(i, "escape");
	}
	return {
		ok: !0,
		state: r,
		events: i.events
	};
}
function It(e) {
	if (!e || e.result || e.phase !== "player") return [];
	let t = [];
	for (let n of e.piles.hand) {
		let r = R(e, n);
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
function Lt(e, t, n) {
	return Rt(e, t, n).state;
}
function Rt(e, t, n) {
	let r = Nt(e, t), i = [];
	return n.forEach((e, t) => {
		let n = Ft(r, e);
		if (!n.ok) throw new z(n.reason, t);
		r = n.state, i.push(...n.events);
	}), {
		state: r,
		events: i
	};
}
function zt(e) {
	let { hero: t, foe: n } = e.units;
	return {
		progress: 1 - n.hp / n.maxHp,
		willRatio: t.hp / t.maxHp
	};
}
function Bt(e, t = {}) {
	return t.gaveUp === !0 && e.result !== "victory" && e.result !== "defeat" ? "放弃" : e.result ? ze(e.result, zt(e).willRatio) : null;
}
// src/modules/challenge/model.ts
var Vt = "ST-GaL-challenge", Ht = (e) => {
	let t = {}, n = e?.sessions;
	if (n && typeof n == "object") for (let [e, r] of Object.entries(n)) r && Number.isInteger(r.seed) && r.setup && Array.isArray(r.actions) && (t[e] = {
		version: Number(r.version) || 0,
		seed: r.seed,
		setup: r.setup,
		actions: r.actions,
		gaveUp: r.gaveUp === !0 || void 0
	});
	return { sessions: t };
}, Ut = (e, t, n) => `${e}:${t}:${n}`, Wt = (e) => e.version === 1;
function Gt(e, t) {
	let n = !1;
	for (let r of Object.keys(e.sessions)) Number(r.split(":")[0]) >= t && (delete e.sessions[r], n = !0);
	return n;
}
var Kt = /\[\s*igs\s*-?\s*challenge-result\s*[:：]\s*([^\]|｜]+?)\s*[|｜]\s*([^\]]+?)\s*\]/gi, qt = (e, t) => `[igs-challenge-result:${e}|${t}]`;
function Jt(e, t, n) {
	for (let r of e) if (!(r.floor <= t || !r.isUser)) {
		for (let e of r.text.matchAll(Kt)) if (e[1].trim() === n && Re.includes(e[2].trim())) return e[2].trim();
	}
	return null;
}
var Yt = {
	圆满: [["压力", "-中"]],
	勉强: [["压力", "-轻"], ["体力", "-轻"]],
	失败: [["压力", "+中"], ["体力", "-中"]],
	放弃: [["压力", "+轻"]]
};
function Xt(e, t) {
	let n = Yt[e].filter(([e]) => t.includes(e)).map(([e, t]) => `${e}${t}`);
	return n.length ? `[igs-stat:${n.join("|")}]` : "";
}
function Zt(e, t, n) {
	return [qt(e, t), Xt(t, n)].filter(Boolean).join("");
}
function Qt() {
	return [
		"[ST-GaL 日常挑战]",
		`剧情中角色面对一件需要努力才能完成的事（考试、谈判、比赛、打工高峰……）时，可在正文写 [igs-challenge:事件|领域|难度]，难度用 ${Ne.join(" / ")}；写完就停在挑战开始前，不要替用户决定结果。`,
		"用户打完后会在消息里附 [igs-challenge-result:事件|圆满/勉强/失败/放弃]，请据此续写结果。一次回复最多一个挑战，日常对话不要滥用。"
	].join("\n");
}
// src/modules/challenge/ChallengePanel.vue?vue&type=script&setup=true&lang.ts
var $t = { class: "stgal-challenge-panel" }, en = { class: "stgal-challenge-head" }, tn = {
	class: "stgal-challenge-unit stgal-challenge-foe",
	"data-stgal-challenge-foe": ""
}, nn = { class: "stgal-challenge-name" }, rn = { class: "stgal-challenge-bar" }, an = { class: "stgal-challenge-tags" }, on = { key: 0 }, sn = ["title"], cn = {
	key: 0,
	class: "stgal-challenge-intent",
	"data-stgal-challenge-intent": ""
}, ln = {
	class: "stgal-challenge-unit stgal-challenge-hero",
	"data-stgal-challenge-hero": ""
}, un = { class: "stgal-challenge-name" }, dn = { class: "stgal-challenge-bar stgal-challenge-bar-hero" }, fn = { class: "stgal-challenge-tags" }, pn = { "data-stgal-challenge-energy": "" }, mn = { key: 0 }, hn = ["title"], gn = {
	key: 0,
	class: "stgal-challenge-result",
	"data-stgal-challenge-result": ""
}, _n = { class: "stgal-challenge-result-title" }, vn = { key: 0 }, yn = { class: "stgal-challenge-actions" }, bn = {
	class: "stgal-challenge-hand",
	"data-stgal-challenge-hand": ""
}, xn = [
	"disabled",
	"data-stgal-challenge-play",
	"onClick"
], Sn = { class: "stgal-challenge-cost" }, Cn = { class: "stgal-challenge-actions" }, wn = {
	class: "stgal-challenge-log",
	"data-stgal-challenge-log": ""
}, Tn = /* @__PURE__ */ c({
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
	setup(e, { emit: n }) {
		let i = e, c = n, m = a(() => dt(i.state.units.hero)), h = a(() => dt(i.state.units.foe)), ne = a(() => i.state.units.hero.energy), g = a(() => pt(i.state)), _ = a(() => ct(i.state)), v = a(() => new Set(It(i.state).flatMap((e) => e.type === "play" ? [e.inst] : []))), y = (e) => `${Math.max(0, Math.round(e.hp / Math.max(1, e.maxHp) * 100))}%`, b = a(() => i.state.setup);
		function re(e) {
			!i.outcome && v.value.has(e) && c("act", {
				type: "play",
				inst: e
			});
		}
		return (n, i) => (d(), s("div", {
			class: "stgal-challenge-mask",
			"data-stgal": "challenge-panel",
			onClick: i[5] ||= t((e) => c("close"), ["self"])
		}, [l("div", $t, [
			l("header", en, [
				l("b", null, p(b.value.event), 1),
				l("span", null, p(b.value.domain) + " · " + p(b.value.difficulty) + " · 第 " + p(e.state.turn) + " " + p(f(L).turn), 1),
				l("button", {
					type: "button",
					class: "stgal-challenge-x",
					title: "关闭（进度会保留）",
					"data-stgal-challenge-close": "",
					onClick: i[0] ||= (e) => c("close")
				}, "×")
			]),
			l("section", tn, [
				l("div", nn, p(f(L).enemy) + "：" + p(h.value.name), 1),
				l("div", rn, [l("i", { style: te({ width: y(h.value) }) }, null, 4), l("span", null, p(f(L).foeHp) + " " + p(h.value.hp) + "/" + p(h.value.maxHp), 1)]),
				l("div", an, [h.value.block ? (d(), s("span", on, "🛡 " + p(h.value.block), 1)) : o("", !0), (d(!0), s(u, null, r(h.value.statuses, (e) => (d(), s("span", {
					key: e.status,
					title: e.description
				}, p(e.name) + " " + p(e.stacks), 9, sn))), 128))]),
				g.value && !e.outcome ? (d(), s("div", cn, "下一步（" + p(g.value.label) + "）：" + p(g.value.text), 1)) : o("", !0)
			]),
			l("section", ln, [
				l("div", un, p(m.value.name), 1),
				l("div", dn, [l("i", { style: te({ width: y(m.value) }) }, null, 4), l("span", null, p(f(L).hp) + " " + p(m.value.hp) + "/" + p(m.value.maxHp), 1)]),
				l("div", fn, [
					l("span", pn, p(f(L).energy) + " " + p(ne.value), 1),
					m.value.block ? (d(), s("span", mn, "🛡 " + p(m.value.block), 1)) : o("", !0),
					(d(!0), s(u, null, r(m.value.statuses, (e) => (d(), s("span", {
						key: e.status,
						title: e.description
					}, p(e.name) + " " + p(e.stacks), 9, hn))), 128))
				])
			]),
			e.outcome ? (d(), s("div", gn, [
				l("div", _n, "结果：" + p(e.outcome), 1),
				e.sent ? (d(), s("small", vn, "结果已填进输入框，发送下一条消息后生效。")) : o("", !0),
				l("div", yn, [l("button", {
					type: "button",
					class: "menu_button",
					"data-stgal-challenge-send": "",
					onClick: i[1] ||= (e) => c("send")
				}, p(e.sent ? "再填一次" : "填进输入框"), 1), l("button", {
					type: "button",
					class: "menu_button",
					"data-stgal-challenge-retry": "",
					onClick: i[2] ||= (e) => c("retry")
				}, "重新挑战")])
			])) : (d(), s(u, { key: 1 }, [l("div", bn, [(d(!0), s(u, null, r(_.value, (t) => (d(), s("button", {
				key: t.inst,
				type: "button",
				class: ee(["stgal-challenge-cardbtn", { "is-off": !f(lt)(e.state, t) }]),
				disabled: !v.value.has(t.inst),
				"data-stgal-challenge-play": t.inst,
				onClick: (e) => re(t.inst)
			}, [
				l("span", Sn, p(t.cost), 1),
				l("b", null, p(t.name), 1),
				l("small", null, p(t.text), 1)
			], 10, xn))), 128))]), l("div", Cn, [l("button", {
				type: "button",
				class: "menu_button",
				"data-stgal-challenge-end": "",
				onClick: i[3] ||= (e) => c("act", { type: "end-turn" })
			}, "结束" + p(f(L).turn), 1), l("button", {
				type: "button",
				class: "menu_button",
				"data-stgal-challenge-escape": "",
				onClick: i[4] ||= (e) => c("act", { type: "escape" })
			}, p(f(L).escape), 1)])], 64)),
			l("ol", wn, [(d(!0), s(u, null, r(e.log, (e, t) => (d(), s("li", { key: t }, p(e), 1))), 128))])
		])]));
	}
}), En = 1, Dn = 0, U = null, W = null, G = [], K = { sessions: {} }, q = /* @__PURE__ */ new Map(), J = (e) => String(e.ctx().getCurrentChatId?.() ?? ""), Y = () => {
	re.value++;
};
function On(e, t) {
	let n = e.ctx();
	typeof n.setExtensionPrompt == "function" && n.setExtensionPrompt(Vt, t, En, U?.settings.prompt.depth ?? 1, !1, Dn);
}
var kn = (e, t) => Ut(e, G[e]?.swipeId ?? 0, t.event), An = () => G.map((e) => ({
	floor: e.index,
	isUser: e.isUser,
	text: e.text
}));
function jn(e, t) {
	let n = q.get(e);
	if (n && n.length === t.actions.length && n.gaveUp === !!t.gaveUp) return n.state;
	try {
		let n = Lt(t.seed, t.setup, t.actions);
		return q.set(e, {
			length: t.actions.length,
			gaveUp: !!t.gaveUp,
			state: n
		}), n;
	} catch {
		return null;
	}
}
var Mn = (e, t) => Bt(e, { gaveUp: t.gaveUp });
function Nn(e, t) {
	let n = Jt(An(), e, t.event);
	if (n) return {
		phase: "settled",
		outcome: n
	};
	let r = kn(e, t), i = K.sessions[r];
	if (!i) return {
		phase: "new",
		outcome: ""
	};
	if (!Wt(i)) return {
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
async function Pn(e, t) {
	let n = J(e);
	if (!n) throw Error("没有打开的聊天");
	await b(e, n, (e) => {
		let n = Ht(e.modules.challenge);
		t(n), e.modules.challenge = n, K = n;
	}), Y();
}
function Fn() {
	return !U || U.settings.modules.stats !== !0 ? [] : U.settings.stats.bars.map((e) => e.name);
}
function In(e) {
	let t = document.querySelector("#send_textarea");
	return t ? (t.value = t.value.trim() ? `${t.value.replace(/\s+$/, "")}\n${e}` : e, t.dispatchEvent(new Event("input", { bubbles: !0 })), !0) : !1;
}
function Ln(e, t) {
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
var X = m(null), Z = null, Q = null;
function Rn() {
	Z?.unmount(), Q?.remove(), Z = null, Q = null, X.value = null;
}
function zn() {
	Z || (Q = document.createElement("div"), Q.className = "stgal-challenge-root", n().appendChild(Q), Z = e({ render: () => {
		let e = X.value;
		return e ? i(Tn, {
			state: e.state,
			outcome: e.outcome,
			log: e.log,
			sent: e.sent,
			onAct: (e) => void Vn(e).catch((e) => {
				$ = Promise.resolve(), console.warn("[ST-GaL] 挑战保存失败", e);
			}),
			onClose: Rn,
			onRetry: () => void Gn(),
			onSend: () => Bn()
		}) : null;
	} }), Z.mount(Q));
}
function Bn() {
	let e = X.value;
	if (!e?.outcome) return;
	let t = In(Zt(e.event, e.outcome, Fn()));
	X.value = {
		...e,
		sent: t
	};
}
async function Vn(e) {
	let t = X.value, n = U?.host;
	if (!t || !n || t.outcome) return;
	let r = Ft(t.state, e);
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
	let o = Bt(r.state, { gaveUp: i }), s = r.events.map((e) => Ln(e, r.state)).filter(Boolean);
	X.value = {
		...t,
		session: a,
		state: r.state,
		outcome: o,
		log: [...t.log, ...s].slice(-8),
		sent: !1
	}, o && Bn(), await Hn(n, t.key, a);
}
var $ = Promise.resolve();
function Hn(e, t, n) {
	return $ = $.then(() => {
		let r = X.value;
		if (r?.key !== t || r.session === n) return Pn(e, (e) => {
			e.sessions[t] = n;
		});
	}), $;
}
function Un(e) {
	let t = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0], n = U?.host.ctx();
	return {
		version: 1,
		seed: t,
		setup: Nt(t, {
			event: e.event,
			domain: e.domain,
			difficulty: e.difficulty,
			heroName: String(n?.name1 ?? "") || void 0
		}).setup,
		actions: []
	};
}
async function Wn(e, t, n) {
	let r = U?.host;
	if (!r) return;
	let i = K.sessions[e];
	if (n || !i || !Wt(i)) {
		i = Un(t);
		let n = i;
		q.delete(e), await Pn(r, (t) => {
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
	}, zn());
}
async function Gn() {
	let e = X.value;
	e && await Wn(e.key, {
		kind: "challenge",
		event: e.event,
		domain: e.state.setup.domain,
		difficulty: e.state.setup.difficulty
	}, !0);
}
async function Kn(e) {
	if (!U) return;
	let t = J(e);
	if (!t) G = [], K = { sessions: {} };
	else {
		let n = await h(e);
		if (!U || J(e) !== t) return;
		if (G = n, K = Ht(y(e).modules.challenge), Gt(K, G.length)) {
			let t = Object.keys(K.sessions);
			Pn(e, (e) => {
				for (let n of Object.keys(e.sessions)) t.includes(n) || delete e.sessions[n];
			}).catch(() => {});
		}
	}
	Y();
}
var qn = {
	id: "challenge",
	async activate(e) {
		U = e;
		let t = e.host;
		_("challenge", !0), g("challenge-result"), ie.value = {
			status: Nn,
			open(e, t) {
				Wn(kn(e, t), t, !1).catch((e) => console.warn("[ST-GaL] 打开挑战失败", e));
			}
		}, On(t, Qt()), W = ne(t, () => void Kn(t), 400), await Kn(t);
	},
	deactivate() {
		W?.(), W = null, Rn(), _("challenge", !1), v("challenge-result"), ie.value = null, U && On(U.host, ""), U = null, G = [], K = { sessions: {} }, q.clear(), Y();
	}
};
export { qn as default };
