import { A as e, O as t, d as n, f as r, h as i, l as a, m as o, r as s, u as c, x as l, y as u } from "./runtime-dom.esm-bundler.js";
import { E as d, it as ee, nt as te, ot as f, y as p } from "./reactivity.esm-bundler.js";
import { t as m } from "./fullscreen.js";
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
}), D = "basic-strike", O = "basic-defend", se = Object.freeze({
	[D]: E(D, "进攻", "attack", 1, "basic", "basic-strike", [x(6)]),
	[O]: E(O, "防守", "skill", 1, "basic", "basic-defend", [S(5)])
}), ce = Object.freeze([
	"common",
	"uncommon",
	"rare",
	"epic"
]), le = Object.freeze({
	push: 3,
	hold: 3,
	combo: 2,
	tempo: 1,
	ace: 1
}), ue = Object.freeze([
	"push",
	"hold",
	"combo",
	"tempo",
	"ace"
]), de = Object.freeze({
	push: "全力应对",
	hold: "沉着应对",
	combo: "连番应对",
	tempo: "抓紧时机",
	ace: "孤注一掷"
}), fe = Object.freeze([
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
]), pe = Object.freeze([
	E("ch-life-1", "深呼吸", "skill", 1, "common", "guard", [S(9)]),
	E("ch-life-2", "暂作休息", "skill", 1, "common", "brace", [S(6), C(1)]),
	E("ch-life-3", "温习要点", "skill", 1, "common", "prepare", [C(2), S(4)]),
	E("ch-life-4", "整理思路", "attack", 1, "common", "quick", [x(8), C(1)])
]), me = .7, he = 1.5;
function ge(e) {
	let t = Number(e);
	return Number.isFinite(t) ? Math.min(100, Math.max(0, Math.round(t))) : 50;
}
function _e(e) {
	let t = ge(e), n = t >= 50 ? 1 + (t - 50) * .01 : 1 - (50 - t) * .006;
	return Math.round(Math.min(he, Math.max(me, n)) * 100) / 100;
}
function ve(e) {
	let t = Number(e);
	return t >= 30 ? t < 60 ? 1 : t < 80 ? 2 : 3 : 0;
}
var ye = (e, t) => e > 0 ? Math.max(1, Math.round(e * t)) : e;
function be(e = 50) {
	let t = ve(e), n = fe[t] ?? fe[1], r = { ...se }, i = [...[
		,
		,
		,
	].fill(D), ...[
		,
		,
		,
	].fill(O)];
	for (let e of ue) {
		let t = n?.[e];
		if (!t) continue;
		let [a, o, s, c, l] = t, u = `ch-${e}`;
		r[u] = E(u, de[e], a, o, s, c, l), i.push(...Array(le[e]).fill(u));
	}
	for (let e of pe) r[e.id] = e, i.push(e.id);
	return {
		rarity: ce[t] ?? "common",
		deck: i,
		catalog: r
	};
}
// src/modules/challenge/engine/random.ts
function xe(e) {
	let t = String(e ?? ""), n = 0x811c9dc5;
	for (let e = 0; e < t.length; e += 1) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return n >>> 0;
}
function Se(e) {
	let t = e + 0x6d2b79f5 >>> 0, n = Math.imul(t ^ t >>> 15, t | 1);
	return n ^= n + Math.imul(n ^ n >>> 7, n | 61), {
		value: ((n ^ n >>> 14) >>> 0) / 4294967296,
		state: t
	};
}
function Ce(e, t) {
	let { value: n, state: r } = Se(e);
	return {
		value: Math.floor(n * Math.max(1, t)),
		state: r
	};
}
var we = (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 0xffffffff, Te = (e) => ({
	state: e,
	events: []
});
function k(e, t) {
	e.events.push({
		turn: e.state.turn,
		...t
	});
}
function Ee(e, t) {
	let n = Ce(e.rng, t);
	return e.rng = n.state, n.value;
}
function De(e) {
	let t = Se(e.rng);
	return e.rng = t.state, t.value;
}
function Oe(e, t) {
	for (let n = t.length - 1; n > 0; --n) {
		let r = Ee(e, n + 1), i = t[n];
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
function ke(e) {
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
}), Ae = Object.freeze({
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
}), je = Object.freeze({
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
}), Me = Object.freeze([
	"轻松",
	"普通",
	"艰难"
]), Ne = {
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
}, Pe = new Map(Me.flatMap((e) => Ne[e].map((t) => [t, e])));
function Fe(e) {
	let t = String(e ?? "").trim();
	return Pe.get(t) ?? Pe.get(t.toLowerCase()) ?? "普通";
}
var Ie = Object.freeze({
	base: 60,
	step: 12,
	staminaLow: 30,
	stressHigh: 70
}), Le = Object.freeze([
	"圆满",
	"勉强",
	"失败",
	"放弃"
]);
function Re(e, t) {
	return e === "escape" ? "放弃" : e === "victory" ? t >= .6 ? "圆满" : "勉强" : "失败";
}
function ze(e, t, n) {
	let r = j.speedJitter, i = Ae[e].speed + (t ? n % (2 * r + 1) - r : 0), a = j.defaultSpeed;
	return Math.round(i > a ? a + (i - a) * j.enemySpeedGain : i);
}
// src/modules/challenge/engine/foes.ts
var M = (e, t) => Math.max(1, Math.floor(e * t)), Be = Object.freeze({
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
}), Ve = Object.freeze([
	"interviewer",
	"judge",
	"counterpart",
	"deadline",
	"elder",
	"examiner"
]), He = "elder", Ue = (e) => typeof e == "string" && Ve.includes(e);
function We(e, t) {
	let n = String(e ?? "");
	for (let e of Ve) if (N[e].words.some((e) => n.includes(e))) return e;
	for (let e of Ve) if (N[e].domains.includes(t)) return e;
	return He;
}
function Ge(e, t) {
	let n = je[t], r = Ae[n.engineTier], i = Math.max(1, Math.round(r.hp * r.hpScale)), a = Math.min(5, Math.round(r.damageScale * 100) / 100), o = N[e].skills.map(([t, n], i) => {
		let a = Be[n];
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
		speed: ze(n.engineTier, e, xe(`speed:${e}`)),
		skills: o
	};
}
// src/modules/challenge/engine/mechanics/block.ts
var Ke = (e) => Math.max(0, e);
function qe(e, t, n) {
	t.alive && (t.block += n, k(e, {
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
function Ze(e, t, n) {
	n > 0 ? e.statuses[t] = n : delete e.statuses[t];
}
// src/modules/challenge/engine/mechanics/poison.ts
var Qe = Object.freeze({
	id: "poison",
	name: "煎熬",
	description: "回合开始失去等同层数的意志（无视防守），然后减 1 层",
	debuff: !0,
	decaysAtTurnEnd: !1,
	turnStart: (e) => {
		let t = e.statuses.poison ?? 0;
		return t <= 0 ? 0 : (Ze(e, "poison", t - 1), t);
	}
}), P = Object.freeze({
	weak: Ye,
	vulnerable: Xe,
	poison: Qe
}), F = Object.freeze([
	"weak",
	"vulnerable",
	"poison"
]);
// src/modules/challenge/engine/mechanics/damage.ts
function $e(e, t, n) {
	let r = n;
	if (e) {
		r = Math.round(r * (e.damageScale ?? 1));
		for (let t of F) {
			let n = P[t].outgoing;
			n && (e.statuses[t] ?? 0) > 0 && (r = n(r));
		}
	}
	if (t) for (let e of F) {
		let n = P[e].incoming;
		n && (t.statuses[e] ?? 0) > 0 && (r = n(r));
	}
	return Math.max(0, r);
}
function et(e, t) {
	t.hp = 0, t.alive = !1, t.block = 0, t.id === "foe" && (e.state.intent = null), k(e, {
		type: "defeated",
		unitId: t.id
	});
}
function tt(e, t, n, r, i, a) {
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
	}), t.hp <= 0 && et(e, t), ke(e), s;
}
function nt(e, t, n, r, i) {
	for (let a = 0; a < Math.max(1, i); a += 1) {
		if (e.state.result || !t.alive || !n.alive) return;
		tt(e, n, $e(t, n, r), t.id, "attack", !0);
	}
}
// src/modules/challenge/engine/mechanics/status.ts
function rt(e, t, n, r) {
	if (!t.alive || r <= 0) return;
	Ze(t, n, (t.statuses[n] ?? 0) + r);
	let i = P[n];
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
function it(e) {
	let t = e.freshDebuffs ?? [];
	for (let n of F) {
		let r = e.statuses[n] ?? 0;
		P[n].decaysAtTurnEnd && r > 0 && !t.includes(n) && Ze(e, n, r - 1);
	}
	delete e.freshDebuffs;
}
function at(e) {
	let t = [];
	for (let n of F) {
		let r = P[n].turnStart?.(e) ?? 0;
		r > 0 && t.push({
			status: n,
			amount: r
		});
	}
	return t;
}
// src/modules/challenge/engine/labels.ts
var I = Object.freeze({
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
}), ot = Object.freeze({
	attack: "施压",
	defend: "拖延",
	debuff: "刁难"
});
function st(e) {
	switch (e.op) {
		case "damage": return e.hits > 1 ? `进攻 ${e.amount}×${e.hits}` : `进攻 ${e.amount}`;
		case "block": return `防守 ${e.amount}`;
		case "draw": return `抽 ${e.amount} 张牌`;
		case "energy": return `精力 +${e.amount}`;
		case "status": {
			let t = P[e.status].name;
			return e.target === "self" ? `自己${t} ${e.stacks} 层` : `让对方${t} ${e.stacks} 层`;
		}
	}
}
var ct = (e) => e.map(st).join("，");
// src/modules/challenge/engine/view.ts
function L(e, t) {
	let n = e.cards[t], r = n ? e.catalog[n] : void 0;
	if (!r) return null;
	let i = e.units.hero.multiplier, a = r.effects.map((e) => e.op === "damage" || e.op === "block" ? {
		...e,
		amount: ye(e.amount, i)
	} : e);
	return {
		...r,
		effects: a,
		inst: t,
		text: ct(a)
	};
}
var lt = (e) => e.piles.hand.map((t) => L(e, t)).filter((e) => e !== null), ut = (e, t) => t.cost <= e.units.hero.energy, dt = (e) => F.filter((t) => (e.statuses[t] ?? 0) > 0).map((t) => ({
	status: t,
	name: P[t].name,
	stacks: e.statuses[t] ?? 0,
	description: P[t].description
})), ft = (e) => ({
	id: e.id,
	name: e.name,
	hp: e.hp,
	maxHp: e.maxHp,
	block: e.block,
	alive: e.alive,
	statuses: dt(e)
});
function pt(e, t) {
	return e.units.foe.skills.find((e) => e.id === t) ?? null;
}
function mt(e) {
	let t = e.units.foe, n = e.intent && t.alive ? pt(e, e.intent.skillId) : null;
	if (!e.intent || !n) return null;
	let r = e.units.hero, i = 0, a = 0, o = 0, s = [], c = [];
	for (let e of n.effects) if (e.op === "damage") i = $e(t, r, e.amount), a += e.hits, c.push(e.hits > 1 ? `进攻 ${i}×${e.hits}` : `进攻 ${i}`);
	else if (e.op === "block") o += Ke(e.amount), c.push(`防守 ${o}`);
	else if (e.op === "status") {
		let t = P[e.status].name;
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
		label: ot[n.intent],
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
function ht(e) {
	let t = e[e.length - 1];
	if (t === void 0) return null;
	let n = 0;
	for (let r = e.length - 1; r >= 0 && e[r] === t; --r) n += 1;
	return n >= j.maxSkillRepeat ? t : null;
}
function gt(e, t) {
	if (!e.length) return null;
	let n = e.reduce((e, t) => e + (t.weight || 1), 0), r = Math.min(.999999, Math.max(0, Number(t) || 0)) * n;
	for (let t of e) if (r -= t.weight || 1, r < 0) return t;
	return e[e.length - 1] ?? null;
}
var _t = (e) => e.some((e) => e.op === "damage" || e.op === "status" && e.target === "enemy");
function vt(e, t) {
	let n = e.units.foe;
	if (!n.alive || !n.skills.length) return null;
	let r = ht(e.history), i = n.skills.filter((t) => !((e.cooldowns[t.id] ?? 0) > 0)), a = i.filter((e) => e.id !== r), o = gt(a.length ? a : i.length ? i : n.skills, t);
	return o ? {
		skillId: o.id,
		targetId: _t(o.effects) && e.units.hero.alive ? "hero" : null
	} : null;
}
Object.freeze({
	weak: 1.75,
	vulnerable: 1.75,
	poison: 1.2
});
var yt = 20, R = class extends Error {
	reason;
	index;
	constructor(e, t = null) {
		super(t === null ? `challenge: ${e}` : `challenge: ${e} at action ${t}`), this.name = "ChallengeError", this.reason = e, this.index = t;
	}
}, bt = (e, t) => {
	let n = typeof e == "string" ? e.trim() : "";
	return n ? [...n].slice(0, yt).join("") : t;
};
function xt(e) {
	let t = String(e?.event ?? "").trim(), n = String(e?.domain ?? "").trim(), r = Ue(e?.foe) ? e.foe : We(t, n), i = Number.isInteger(e?.will) && e.will > 0 ? Math.min(999, e.will) : Ie.base;
	return {
		event: t,
		domain: n,
		difficulty: Fe(e?.difficulty ?? ""),
		foe: r,
		skillValue: ge(e?.skillValue),
		will: i,
		heroName: bt(e?.heroName, "我"),
		foeName: bt(e?.foeName, N[r].name)
	};
}
var St = (e) => Math.max(1, Math.round(j.avScale / (e.speed || j.defaultSpeed)));
function z(e, t) {
	e.avSeq += 1, t.av = St(t), t.avSeq = e.avSeq;
}
function Ct(e) {
	let t = null;
	for (let n of e.order) {
		let r = e.units[n];
		r.alive && (!t || r.av < t.av || r.av === t.av && r.avSeq < t.avSeq) && (t = r);
	}
	return t;
}
function B(e) {
	let t = De(e.state), n = vt(e.state, t);
	e.state.intent = n, n && k(e, {
		type: "intent",
		unitId: "foe",
		skillId: n.skillId
	});
}
function wt(e, t, n) {
	let r = e.state, i = t.id === "hero" ? r.units.foe : r.units.hero;
	switch (n.op) {
		case "damage":
			nt(e, t, i, n.amount, n.hits);
			return;
		case "block":
			qe(e, t, Ke(n.amount));
			return;
		case "status":
			rt(e, n.target === "self" ? t : i, n.status, n.stacks);
			return;
		case "draw":
			t.id === "hero" && Et(e, r.units.hero, n.amount);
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
function Tt(e, t, n) {
	for (let r of n) {
		if (e.state.result || !t.alive) return;
		wt(e, t, r);
	}
}
function Et(e, t, n) {
	let r = e.state.piles, i = 0;
	for (let a = 0; a < n && !(r.hand.length >= j.handLimit); a += 1) {
		if (!r.draw.length) {
			if (!r.discard.length) break;
			r.draw = Oe(e.state, r.discard), r.discard = [], k(e, {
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
function Dt(e, t) {
	let n = e.state;
	if (!n.result && t.alive) {
		n.activeUnitId = t.id, delete t.freshDebuffs, Je(t);
		for (let r of at(t)) if (tt(e, t, r.amount, t.id, "poison", !1), n.result || !t.alive) return;
		if (t.id === "hero") {
			let t = n.units.hero;
			t.energy = t.energyPerTurn, Et(e, t, t.drawPerTurn);
		}
	}
}
function Ot(e, t) {
	let n = e.state;
	!n.result && t.alive && (t.id === "hero" && (n.piles.discard.push(...n.piles.hand), n.piles.hand = []), it(t), n.activeUnitId = null);
}
function kt(e, t) {
	let n = e.state, r = n.intent, i = r ? pt(n, r.skillId) : null;
	if (!i) B(e);
	else {
		n.intent = null, k(e, {
			type: "skill",
			unitId: t.id,
			skillId: i.id,
			name: i.name
		}), Tt(e, t, i.effects);
		for (let e of Object.keys(n.cooldowns)) {
			let t = n.cooldowns[e] ?? 0;
			t > 1 ? n.cooldowns[e] = t - 1 : delete n.cooldowns[e];
		}
		i.cooldown > 0 && (n.cooldowns[i.id] = i.cooldown), n.history.push(i.id), n.history.length > j.historyLength && n.history.shift(), t.alive && !n.result && B(e);
	}
}
function At(e, t) {
	k(e, {
		type: "turn-start",
		unitId: t.id
	}), Dt(e, t), t.alive && !e.state.result && (kt(e, t), Ot(e, t));
}
function V(e, t = !1) {
	let n = e.state;
	t || (n.turn += 1), n.phase = "player", k(e, {
		type: "turn-start",
		unitId: "hero"
	}), Dt(e, n.units.hero);
}
function jt(e) {
	let t = e.state;
	for (let n = 0; !t.result && n < j.autoStepLimit; n += 1) {
		let n = Ct(t);
		if (!n) return;
		let r = n.av;
		for (let e of t.order) t.units[e].alive && (t.units[e].av -= r);
		if (n.id === "hero") {
			V(e);
			return;
		}
		At(e, t.units.foe), n.alive && z(t, n);
	}
	t.result || V(e);
}
function Mt(e) {
	let t = e.state, n = t.units.hero;
	k(e, {
		type: "turn-end",
		unitId: n.id
	}), Ot(e, n), t.result || (z(t, n), jt(e));
}
function Nt(e, t) {
	let n = e.state, r = n.units.hero, i = n.piles, a = i.hand.indexOf(t.inst);
	a >= 0 && i.hand.splice(a, 1), r.energy -= t.cost, k(e, {
		type: "card",
		unitId: r.id,
		inst: t.inst,
		cardId: t.id,
		name: t.name,
		cost: t.cost
	}), Tt(e, r, t.effects), i.discard.push(t.inst), ke(e);
}
function Pt(e, t) {
	if (!we(e)) throw new R("invalid-seed");
	let n = xt(t), r = be(n.skillValue), i = Ge(n.foe, n.difficulty), a = {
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
		multiplier: _e(n.skillValue)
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
	}, u = Te(l);
	return l.piles.draw = Oe(l, c), k(u, { type: "battle-start" }), B(u), z(l, o), V(u, !0), l;
}
function Ft(e, t) {
	if (e.result || e.phase !== "player") return "battle-ended";
	if (!t || typeof t != "object") return "invalid-action";
	switch (t.type) {
		case "end-turn": return null;
		case "escape": return e.canEscape && e.units.foe.alive ? null : "escape-unavailable";
		case "play": {
			if (typeof t.inst != "string" || !e.piles.hand.includes(t.inst)) return "card-not-in-hand";
			let n = L(e, t.inst);
			return n ? n.cost > e.units.hero.energy ? "insufficient-energy" : t.targetId !== void 0 && t.targetId !== "foe" ? "invalid-target" : null : "card-not-in-hand";
		}
		default: return "invalid-action";
	}
}
function It(e, t) {
	if (!e || e.version !== 1) throw new R("invalid-state");
	let n = Ft(e, t);
	if (n) return {
		ok: !1,
		state: e,
		reason: n
	};
	let r = structuredClone(e), i = Te(r);
	switch (t.type) {
		case "play": {
			let e = L(r, t.inst);
			e && Nt(i, e);
			break;
		}
		case "end-turn":
			Mt(i);
			break;
		case "escape": k(i, { type: "escape" }), A(i, "escape");
	}
	return {
		ok: !0,
		state: r,
		events: i.events
	};
}
function Lt(e) {
	if (!e || e.result || e.phase !== "player") return [];
	let t = [];
	for (let n of e.piles.hand) {
		let r = L(e, n);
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
function Rt(e, t, n) {
	return zt(e, t, n).state;
}
function zt(e, t, n) {
	let r = Pt(e, t), i = [];
	return n.forEach((e, t) => {
		let n = It(r, e);
		if (!n.ok) throw new R(n.reason, t);
		r = n.state, i.push(...n.events);
	}), {
		state: r,
		events: i
	};
}
function Bt(e) {
	let { hero: t, foe: n } = e.units;
	return {
		progress: 1 - n.hp / n.maxHp,
		willRatio: t.hp / t.maxHp
	};
}
function Vt(e, t = {}) {
	return t.gaveUp === !0 && e.result !== "victory" && e.result !== "defeat" ? "放弃" : e.result ? Re(e.result, Bt(e).willRatio) : null;
}
// src/modules/challenge/model.ts
var Ht = "ST-GaL-challenge", Ut = (e) => {
	let t = {}, n = e?.sessions;
	if (n && typeof n == "object") for (let [e, r] of Object.entries(n)) r && Number.isInteger(r.seed) && r.setup && Array.isArray(r.actions) && (t[e] = {
		version: Number(r.version) || 0,
		seed: r.seed,
		setup: r.setup,
		actions: r.actions,
		gaveUp: r.gaveUp === !0 || void 0
	});
	return { sessions: t };
}, Wt = (e, t, n) => `${e}:${t}:${n}`, Gt = (e) => e.version === 1;
function Kt(e, t) {
	let n = !1;
	for (let r of Object.keys(e.sessions)) Number(r.split(":")[0]) >= t && (delete e.sessions[r], n = !0);
	return n;
}
var qt = /\[\s*igs\s*-?\s*challenge-result\s*[:：]\s*([^\]|｜]+?)\s*[|｜]\s*([^\]]+?)\s*\]/gi, Jt = (e, t) => `[igs-challenge-result:${e}|${t}]`;
function Yt(e, t, n) {
	for (let r of e) if (!(r.floor <= t || !r.isUser)) {
		for (let e of r.text.matchAll(qt)) if (e[1].trim() === n && Le.includes(e[2].trim())) return e[2].trim();
	}
	return null;
}
var Xt = {
	圆满: [["压力", "-中"]],
	勉强: [["压力", "-轻"], ["体力", "-轻"]],
	失败: [["压力", "+中"], ["体力", "-中"]],
	放弃: [["压力", "+轻"]]
};
function Zt(e, t) {
	let n = Xt[e].filter(([e]) => t.includes(e)).map(([e, t]) => `${e}${t}`);
	return n.length ? `[igs-stat:${n.join("|")}]` : "";
}
function Qt(e, t, n) {
	return [Jt(e, t), Zt(t, n)].filter(Boolean).join("");
}
function $t() {
	return [
		"[ST-GaL 日常挑战]",
		`剧情中角色面对一件需要努力才能完成的事（考试、谈判、比赛、打工高峰……）时，可在正文写 [igs-challenge:事件|领域|难度]，难度用 ${Me.join(" / ")}；写完就停在挑战开始前，不要替用户决定结果。`,
		"用户打完后会在消息里附 [igs-challenge-result:事件|圆满/勉强/失败/放弃]，请据此续写结果。一次回复最多一个挑战，日常对话不要滥用。"
	].join("\n");
}
// src/modules/challenge/ChallengePanel.vue?vue&type=script&setup=true&lang.ts
var en = { class: "stgal-challenge-panel" }, tn = { class: "stgal-challenge-head" }, nn = {
	class: "stgal-challenge-unit stgal-challenge-foe",
	"data-stgal-challenge-foe": ""
}, rn = { class: "stgal-challenge-name" }, an = { class: "stgal-challenge-bar" }, on = { class: "stgal-challenge-tags" }, sn = { key: 0 }, cn = ["title"], ln = {
	key: 0,
	class: "stgal-challenge-intent",
	"data-stgal-challenge-intent": ""
}, un = {
	class: "stgal-challenge-unit stgal-challenge-hero",
	"data-stgal-challenge-hero": ""
}, dn = { class: "stgal-challenge-name" }, fn = { class: "stgal-challenge-bar stgal-challenge-bar-hero" }, pn = { class: "stgal-challenge-tags" }, mn = { "data-stgal-challenge-energy": "" }, hn = { key: 0 }, gn = ["title"], _n = {
	key: 0,
	class: "stgal-challenge-result",
	"data-stgal-challenge-result": ""
}, vn = { class: "stgal-challenge-result-title" }, yn = { key: 0 }, bn = { class: "stgal-challenge-actions" }, xn = {
	class: "stgal-challenge-hand",
	"data-stgal-challenge-hand": ""
}, Sn = [
	"disabled",
	"data-stgal-challenge-play",
	"onClick"
], Cn = { class: "stgal-challenge-cost" }, wn = { class: "stgal-challenge-actions" }, Tn = {
	class: "stgal-challenge-log",
	"data-stgal-challenge-log": ""
}, En = /* @__PURE__ */ u({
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
	setup(s, { emit: l }) {
		let u = s, p = l, m = n(() => ft(u.state.units.hero)), h = n(() => ft(u.state.units.foe)), ne = n(() => u.state.units.hero.energy), g = n(() => mt(u.state)), _ = n(() => lt(u.state)), v = n(() => new Set(Lt(u.state).flatMap((e) => e.type === "play" ? [e.inst] : []))), y = (e) => `${Math.max(0, Math.round(e.hp / Math.max(1, e.maxHp) * 100))}%`, b = n(() => u.state.setup);
		function re(e) {
			!u.outcome && v.value.has(e) && p("act", {
				type: "play",
				inst: e
			});
		}
		return (n, l) => (t(), i("div", {
			class: "stgal-challenge-mask",
			"data-stgal": "challenge-panel",
			onClick: l[5] ||= a((e) => p("close"), ["self"])
		}, [r("div", en, [
			r("header", tn, [
				r("b", null, f(b.value.event), 1),
				r("span", null, f(b.value.domain) + " · " + f(b.value.difficulty) + " · 第 " + f(s.state.turn) + " " + f(d(I).turn), 1),
				r("button", {
					type: "button",
					class: "stgal-challenge-x",
					title: "关闭（进度会保留）",
					"data-stgal-challenge-close": "",
					onClick: l[0] ||= (e) => p("close")
				}, "×")
			]),
			r("section", nn, [
				r("div", rn, f(d(I).enemy) + "：" + f(h.value.name), 1),
				r("div", an, [r("i", { style: ee({ width: y(h.value) }) }, null, 4), r("span", null, f(d(I).foeHp) + " " + f(h.value.hp) + "/" + f(h.value.maxHp), 1)]),
				r("div", on, [h.value.block ? (t(), i("span", sn, "🛡 " + f(h.value.block), 1)) : o("", !0), (t(!0), i(c, null, e(h.value.statuses, (e) => (t(), i("span", {
					key: e.status,
					title: e.description
				}, f(e.name) + " " + f(e.stacks), 9, cn))), 128))]),
				g.value && !s.outcome ? (t(), i("div", ln, "下一步（" + f(g.value.label) + "）：" + f(g.value.text), 1)) : o("", !0)
			]),
			r("section", un, [
				r("div", dn, f(m.value.name), 1),
				r("div", fn, [r("i", { style: ee({ width: y(m.value) }) }, null, 4), r("span", null, f(d(I).hp) + " " + f(m.value.hp) + "/" + f(m.value.maxHp), 1)]),
				r("div", pn, [
					r("span", mn, f(d(I).energy) + " " + f(ne.value), 1),
					m.value.block ? (t(), i("span", hn, "🛡 " + f(m.value.block), 1)) : o("", !0),
					(t(!0), i(c, null, e(m.value.statuses, (e) => (t(), i("span", {
						key: e.status,
						title: e.description
					}, f(e.name) + " " + f(e.stacks), 9, gn))), 128))
				])
			]),
			s.outcome ? (t(), i("div", _n, [
				r("div", vn, "结果：" + f(s.outcome), 1),
				s.sent ? (t(), i("small", yn, "结果已填进输入框，发送下一条消息后生效。")) : o("", !0),
				r("div", bn, [r("button", {
					type: "button",
					class: "menu_button",
					"data-stgal-challenge-send": "",
					onClick: l[1] ||= (e) => p("send")
				}, f(s.sent ? "再填一次" : "填进输入框"), 1), r("button", {
					type: "button",
					class: "menu_button",
					"data-stgal-challenge-retry": "",
					onClick: l[2] ||= (e) => p("retry")
				}, "重新挑战")])
			])) : (t(), i(c, { key: 1 }, [r("div", xn, [(t(!0), i(c, null, e(_.value, (e) => (t(), i("button", {
				key: e.inst,
				type: "button",
				class: te(["stgal-challenge-cardbtn", { "is-off": !d(ut)(s.state, e) }]),
				disabled: !v.value.has(e.inst),
				"data-stgal-challenge-play": e.inst,
				onClick: (t) => re(e.inst)
			}, [
				r("span", Cn, f(e.cost), 1),
				r("b", null, f(e.name), 1),
				r("small", null, f(e.text), 1)
			], 10, Sn))), 128))]), r("div", wn, [r("button", {
				type: "button",
				class: "menu_button",
				"data-stgal-challenge-end": "",
				onClick: l[3] ||= (e) => p("act", { type: "end-turn" })
			}, "结束" + f(d(I).turn), 1), r("button", {
				type: "button",
				class: "menu_button",
				"data-stgal-challenge-escape": "",
				onClick: l[4] ||= (e) => p("act", { type: "escape" })
			}, f(d(I).escape), 1)])], 64)),
			r("ol", Tn, [(t(!0), i(c, null, e(s.log, (e, n) => (t(), i("li", { key: n }, f(e), 1))), 128))])
		])]));
	}
}), Dn = 1, On = 0, H = null, U = null, W = [], G = { sessions: {} }, K = /* @__PURE__ */ new Map(), q = (e) => String(e.ctx().getCurrentChatId?.() ?? ""), J = () => {
	re.value++;
};
function kn(e, t) {
	let n = e.ctx();
	typeof n.setExtensionPrompt == "function" && n.setExtensionPrompt(Ht, t, Dn, H?.settings.prompt.depth ?? 1, !1, On);
}
var An = (e, t) => Wt(e, W[e]?.swipeId ?? 0, t.event), jn = () => W.map((e) => ({
	floor: e.index,
	isUser: e.isUser,
	text: e.text
}));
function Mn(e, t) {
	let n = K.get(e);
	if (n && n.length === t.actions.length && n.gaveUp === !!t.gaveUp) return n.state;
	try {
		let n = Rt(t.seed, t.setup, t.actions);
		return K.set(e, {
			length: t.actions.length,
			gaveUp: !!t.gaveUp,
			state: n
		}), n;
	} catch {
		return null;
	}
}
var Nn = (e, t) => Vt(e, { gaveUp: t.gaveUp });
function Pn(e, t) {
	let n = Yt(jn(), e, t.event);
	if (n) return {
		phase: "settled",
		outcome: n
	};
	let r = An(e, t), i = G.sessions[r];
	if (!i) return {
		phase: "new",
		outcome: ""
	};
	if (!Gt(i)) return {
		phase: "stale",
		outcome: ""
	};
	let a = Mn(r, i);
	if (!a) return {
		phase: "stale",
		outcome: ""
	};
	let o = Nn(a, i);
	return o ? {
		phase: "pending",
		outcome: o
	} : {
		phase: "playing",
		outcome: ""
	};
}
async function Y(e, t) {
	let n = q(e);
	if (!n) throw Error("没有打开的聊天");
	await b(e, n, (e) => {
		let n = Ut(e.modules.challenge);
		t(n), e.modules.challenge = n, G = n;
	}), J();
}
function Fn() {
	return !H || H.settings.modules.stats !== !0 ? [] : H.settings.stats.bars.map((e) => e.name);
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
var X = p(null), Z = null, Q = null;
function Rn() {
	Z?.unmount(), Q?.remove(), Z = null, Q = null, X.value = null;
}
function zn() {
	Z || (Q = document.createElement("div"), Q.className = "stgal-challenge-root", m().appendChild(Q), Z = s({ render: () => {
		let e = X.value;
		return e ? l(En, {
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
	let t = In(Qt(e.event, e.outcome, Fn()));
	X.value = {
		...e,
		sent: t
	};
}
async function Vn(e) {
	let t = X.value, n = H?.host;
	if (!t || !n || t.outcome) return;
	let r = It(t.state, e);
	if (!r.ok) return;
	let i = e.type === "escape", a = {
		...t.session,
		actions: [...t.session.actions, e],
		gaveUp: i || void 0
	};
	G.sessions[t.key] = a, K.set(t.key, {
		length: a.actions.length,
		gaveUp: i,
		state: r.state
	});
	let o = Vt(r.state, { gaveUp: i }), s = r.events.map((e) => Ln(e, r.state)).filter(Boolean);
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
		if (r?.key !== t || r.session === n) return Y(e, (e) => {
			e.sessions[t] = n;
		});
	}), $;
}
function Un(e) {
	let t = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0], n = H?.host.ctx();
	return {
		version: 1,
		seed: t,
		setup: Pt(t, {
			event: e.event,
			domain: e.domain,
			difficulty: e.difficulty,
			heroName: String(n?.name1 ?? "") || void 0
		}).setup,
		actions: []
	};
}
async function Wn(e, t, n) {
	let r = H?.host;
	if (!r) return;
	let i = G.sessions[e];
	if (n || !i || !Gt(i)) {
		i = Un(t);
		let n = i;
		K.delete(e), await Y(r, (t) => {
			t.sessions[e] = n;
		});
	}
	let a = Mn(e, i);
	a && (X.value = {
		key: e,
		event: t.event,
		session: i,
		state: a,
		outcome: Nn(a, i),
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
	if (!H) return;
	let t = q(e);
	if (!t) W = [], G = { sessions: {} };
	else {
		let n = await h(e);
		if (!H || q(e) !== t) return;
		if (W = n, G = Ut(y(e).modules.challenge), Kt(G, W.length)) {
			let t = Object.keys(G.sessions);
			Y(e, (e) => {
				for (let n of Object.keys(e.sessions)) t.includes(n) || delete e.sessions[n];
			}).catch(() => {});
		}
	}
	J();
}
var qn = {
	id: "challenge",
	async activate(e) {
		H = e;
		let t = e.host;
		_("challenge", !0), g("challenge-result"), ie.value = {
			status: Pn,
			open(e, t) {
				Wn(An(e, t), t, !1).catch((e) => console.warn("[ST-GaL] 打开挑战失败", e));
			}
		}, kn(t, $t()), U = ne(t, () => void Kn(t), 400), await Kn(t);
	},
	deactivate() {
		U?.(), U = null, Rn(), _("challenge", !1), v("challenge-result"), ie.value = null, H && kn(H.host, ""), H = null, W = [], G = { sessions: {} }, K.clear(), J();
	}
};
export { qn as default };
