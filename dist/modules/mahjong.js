import { l as e, r as t } from "./runtime-dom.esm-bundler.js";
import { E as n, _ as r, a as i, c as a, d as o, j as s, l as c, m as l, o as u, r as d, w as f } from "./runtime-core.esm-bundler.js";
import { T as p, et as m, m as h, rt as g, v as _ } from "./reactivity.esm-bundler.js";
import { n as v } from "./chat.js";
import { t as y } from "./events.js";
import { a as b, i as x, t as S } from "./directive-tags.js";
import { r as ee, s as te } from "./chat-state.js";
import { n as C, t as w } from "./mahjong-hook.js";
// \0rolldown/runtime.js
var ne = Object.create, T = Object.defineProperty, E = Object.getOwnPropertyDescriptor, re = Object.getOwnPropertyNames, ie = Object.getPrototypeOf, ae = Object.prototype.hasOwnProperty, D = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), O = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of re(t)) !ae.call(e, i) && i !== n && (r = E(t, i), T(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, oe = (e, t, n) => (n = e == null ? {} : ne(ie(e)), O(t || !e || !e.__esModule || !ae.call(e, "default") ? T(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), se = /* @__PURE__ */ D(((e, t) => {
	t.exports = function(e = {}) {
		let t = {
			配給原点: 25e3,
			順位点: [
				"20.0",
				"10.0",
				"-10.0",
				"-20.0"
			],
			連風牌は2符: !1,
			赤牌: {
				m: 1,
				p: 1,
				s: 1
			},
			クイタンあり: !0,
			喰い替え許可レベル: 0,
			場数: 2,
			途中流局あり: !0,
			流し満貫あり: !0,
			ノーテン宣言あり: !1,
			ノーテン罰あり: !0,
			最大同時和了数: 2,
			連荘方式: 2,
			トビ終了あり: !0,
			オーラス止めあり: !0,
			延長戦方式: 1,
			一発あり: !0,
			裏ドラあり: !0,
			カンドラあり: !0,
			カン裏あり: !0,
			カンドラ後乗せ: !0,
			ツモ番なしリーチあり: !1,
			リーチ後暗槓許可レベル: 2,
			役満の複合あり: !0,
			ダブル役満あり: !0,
			数え役満あり: !0,
			役満パオあり: !0,
			切り上げ満貫あり: !1
		};
		for (let n of Object.keys(e)) t[n] = e[n];
		return t;
	};
})), k = /* @__PURE__ */ D(((e, t) => {
	t.exports = class e {
		static valid_pai(e) {
			if (e.match(/^(?:[mps]\d|z[1-7])_?\*?[\+\=\-]?$/)) return e;
		}
		static valid_mianzi(e) {
			if (e.match(/^z.*[089]/)) return;
			let t = e.replace(/0/g, "5");
			if (t.match(/^[mpsz](\d)\1\1[\+\=\-]\1?$/)) return e.replace(/([mps])05/, "$150");
			if (t.match(/^[mpsz](\d)\1\1\1[\+\=\-]?$/)) return e[0] + e.match(/\d(?![\+\=\-])/g).sort().reverse().join("") + (e.match(/\d[\+\=\-]$/) || [""])[0];
			if (t.match(/^[mps]\d+\-\d*$/)) {
				let n = e.match(/0/), r = t.match(/\d/g).sort();
				return r.length != 3 || +r[0] + 1 != +r[1] || +r[1] + 1 != +r[2] ? void 0 : (t = t[0] + t.match(/\d[\+\=\-]?/g).sort().join(""), n ? t.replace(/5/, "0") : t);
			}
		}
		constructor(t = []) {
			this._bingpai = {
				_: 0,
				m: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				],
				p: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				],
				s: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				],
				z: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]
			}, this._fulou = [], this._zimo = null, this._lizhi = !1;
			for (let n of t) {
				if (n == "_") {
					this._bingpai._++;
					continue;
				}
				if (!(n = e.valid_pai(n))) throw Error(n);
				let t = n[0], r = +n[1];
				if (this._bingpai[t][r] == 4) throw Error([this, n]);
				this._bingpai[t][r]++, t != "z" && r == 0 && this._bingpai[t][5]++;
			}
		}
		static fromString(t = "") {
			let n = t.split(","), r = n.shift(), i = r.match(/^_*/)[0].match(/_/g) || [];
			for (let e of r.match(/[mpsz]\d+_*/g) || []) {
				let t = e[0];
				for (let n of e.match(/\d/g)) t == "z" && (n < 1 || 7 < n) || i.push(t + n);
				i = i.concat(e.match(/_/g) || []);
			}
			i = i.slice(0, 14 - n.filter((e) => e).length * 3);
			let a = i.length + n.length * 3 == 14 && i.slice(-1)[0], o = new e(i), s;
			for (let t of n) {
				if (!t) {
					o._zimo = s;
					break;
				}
				t = e.valid_mianzi(t), t && (o._fulou.push(t), s = t);
			}
			return o._zimo = o._zimo || a || null, o._lizhi = r.slice(-1) == "*", o;
		}
		toString() {
			let e = "";
			for (let t of [
				"m",
				"p",
				"s",
				"z"
			]) {
				let n = t, r = this._bingpai[t], i = t == "z" ? 0 : r[0];
				for (let e = 1; e < r.length; e++) {
					let a = r[e];
					this._zimo && (t + e == this._zimo && a--, e == 5 && t + 0 == this._zimo && (a--, i--));
					for (let t = 0; t < a; t++) e == 5 && i > 0 ? (n += 0, i--) : n += e;
				}
				n.length > 1 && (e += n);
			}
			e += "_".repeat(this._bingpai._ + (this._zimo == "_" ? -1 : 0)), this._zimo && this._zimo.length <= 2 && (e += this._zimo), this._lizhi && (e += "*");
			for (let t of this._fulou) e += "," + t;
			return this._zimo && this._zimo.length > 2 && (e += ","), e;
		}
		clone() {
			let t = new e();
			return t._bingpai = {
				_: this._bingpai._,
				m: this._bingpai.m.concat(),
				p: this._bingpai.p.concat(),
				s: this._bingpai.s.concat(),
				z: this._bingpai.z.concat()
			}, t._fulou = this._fulou.concat(), t._zimo = this._zimo, t._lizhi = this._lizhi, t;
		}
		fromString(t) {
			let n = e.fromString(t);
			return this._bingpai = {
				_: n._bingpai._,
				m: n._bingpai.m.concat(),
				p: n._bingpai.p.concat(),
				s: n._bingpai.s.concat(),
				z: n._bingpai.z.concat()
			}, this._fulou = n._fulou.concat(), this._zimo = n._zimo, this._lizhi = n._lizhi, this;
		}
		decrease(e, t) {
			let n = this._bingpai[e];
			if (t = +t, n[t] == 0 || t == 5 && n[0] == n[5]) {
				if (this._bingpai._ == 0) throw Error([this, e + t]);
				this._bingpai._--;
			} else n[t]--, t == 0 && n[5]--;
		}
		zimo(t, n = !0) {
			if (n && this._zimo) throw Error([this, t]);
			if (t == "_") this._bingpai._++, this._zimo = t;
			else {
				if (!e.valid_pai(t)) throw Error(t);
				let n = t[0], r = +t[1], i = this._bingpai[n];
				if (i[r] == 4) throw Error([this, t]);
				if (i[r]++, r == 0) {
					if (i[5] == 4) throw Error([this, t]);
					i[5]++;
				}
				this._zimo = n + r;
			}
			return this;
		}
		dapai(t, n = !0) {
			if (n && !this._zimo) throw Error([this, t]);
			if (!e.valid_pai(t)) throw Error(t);
			let r = t[0], i = +t[1];
			return this.decrease(r, i), this._zimo = null, t.slice(-1) == "*" && (this._lizhi = !0), this;
		}
		fulou(t, n = !0) {
			if (n && this._zimo) throw Error([this, t]);
			if (t != e.valid_mianzi(t)) throw Error(t);
			if (t.match(/\d{4}$/) || t.match(/\d{3}[\+\=\-]\d$/)) throw Error([this, t]);
			let r = t[0];
			for (let e of t.match(/\d(?![\+\=\-])/g)) this.decrease(r, e);
			return this._fulou.push(t), t.match(/\d{4}/) || (this._zimo = t), this;
		}
		gang(t, n = !0) {
			if (n && !this._zimo || n && this._zimo.length > 2) throw Error([this, t]);
			if (t != e.valid_mianzi(t)) throw Error(t);
			let r = t[0];
			if (t.match(/\d{4}$/)) {
				for (let e of t.match(/\d/g)) this.decrease(r, e);
				this._fulou.push(t);
			} else if (t.match(/\d{3}[\+\=\-]\d$/)) {
				let e = t.slice(0, 5), n = this._fulou.findIndex((t) => e == t);
				if (n < 0) throw Error([this, t]);
				this._fulou[n] = t, this.decrease(r, t.slice(-1));
			} else throw Error([this, t]);
			return this._zimo = null, this;
		}
		get menqian() {
			return this._fulou.filter((e) => e.match(/[\+\=\-]/)).length == 0;
		}
		get lizhi() {
			return this._lizhi;
		}
		get_dapai(e = !0) {
			if (!this._zimo) return null;
			let t = {};
			if (e && this._zimo.length > 2) {
				let e = this._zimo, n = e[0], r = +e.match(/\d(?=[\+\=\-])/) || 5;
				t[n + r] = !0, e.replace(/0/, "5").match(/^[mpsz](\d)\1\1/) || (r < 7 && e.match(/^[mps]\d\-\d\d$/) && (t[n + (r + 3)] = !0), 3 < r && e.match(/^[mps]\d\d\d\-$/) && (t[n + (r - 3)] = !0));
			}
			let n = [];
			if (!this._lizhi) for (let e of [
				"m",
				"p",
				"s",
				"z"
			]) {
				let r = this._bingpai[e];
				for (let i = 1; i < r.length; i++) r[i] != 0 && (t[e + i] || (e + i != this._zimo || r[i] != 1) && (e == "z" || i != 5 ? n.push(e + i) : ((r[0] > 0 && e + 0 != this._zimo || r[0] > 1) && n.push(e + 0), r[0] < r[5] && n.push(e + i))));
			}
			return this._zimo.length == 2 && n.push(this._zimo + "_"), n;
		}
		get_chi_mianzi(t, n = !0) {
			if (this._zimo) return null;
			if (!e.valid_pai(t)) throw Error(t);
			let r = [], i = t[0], a = +t[1] || 5, o = t.match(/[\+\=\-]$/);
			if (!o) throw Error(t);
			if (i == "z" || o != "-" || this._lizhi) return r;
			let s = this._bingpai[i];
			return 3 <= a && s[a - 2] > 0 && s[a - 1] > 0 && (!n || (3 < a ? s[a - 3] : 0) + s[a] < 14 - (this._fulou.length + 1) * 3) && (a - 2 == 5 && s[0] > 0 && r.push(i + "067-"), a - 1 == 5 && s[0] > 0 && r.push(i + "406-"), (a - 2 != 5 && a - 1 != 5 || s[0] < s[5]) && r.push(i + (a - 2) + (a - 1) + (t[1] + o))), 2 <= a && a <= 8 && s[a - 1] > 0 && s[a + 1] > 0 && (!n || s[a] < 14 - (this._fulou.length + 1) * 3) && (a - 1 == 5 && s[0] > 0 && r.push(i + "06-7"), a + 1 == 5 && s[0] > 0 && r.push(i + "34-0"), (a - 1 != 5 && a + 1 != 5 || s[0] < s[5]) && r.push(i + (a - 1) + (t[1] + o) + (a + 1))), a <= 7 && s[a + 1] > 0 && s[a + 2] > 0 && (!n || s[a] + (a < 7 ? s[a + 3] : 0) < 14 - (this._fulou.length + 1) * 3) && (a + 1 == 5 && s[0] > 0 && r.push(i + "4-06"), a + 2 == 5 && s[0] > 0 && r.push(i + "3-40"), (a + 1 != 5 && a + 2 != 5 || s[0] < s[5]) && r.push(i + (t[1] + o) + (a + 1) + (a + 2))), r;
		}
		get_peng_mianzi(t) {
			if (this._zimo) return null;
			if (!e.valid_pai(t)) throw Error(t);
			let n = [], r = t[0], i = +t[1] || 5, a = t.match(/[\+\=\-]$/);
			if (!a) throw Error(t);
			if (this._lizhi) return n;
			let o = this._bingpai[r];
			return o[i] >= 2 && (i == 5 && o[0] >= 2 && n.push(r + "00" + t[1] + a), i == 5 && o[0] >= 1 && o[5] - o[0] >= 1 && n.push(r + "50" + t[1] + a), (i != 5 || o[5] - o[0] >= 2) && n.push(r + i + i + t[1] + a)), n;
		}
		get_gang_mianzi(t) {
			let n = [];
			if (t) {
				if (this._zimo) return null;
				if (!e.valid_pai(t)) throw Error(t);
				let r = t[0], i = +t[1] || 5, a = t.match(/[\+\=\-]$/);
				if (!a) throw Error(t);
				if (this._lizhi) return n;
				let o = this._bingpai[r];
				o[i] == 3 && (n = i == 5 ? [r + "5".repeat(3 - o[0]) + "0".repeat(o[0]) + t[1] + a] : [r + i + i + i + i + a]);
			} else {
				if (!this._zimo || this._zimo.length > 2) return null;
				let e = this._zimo.replace(/0/, "5");
				for (let t of [
					"m",
					"p",
					"s",
					"z"
				]) {
					let r = this._bingpai[t];
					for (let i = 1; i < r.length; i++) if (r[i] != 0) {
						if (r[i] == 4) {
							if (this._lizhi && t + i != e) continue;
							i == 5 ? n.push(t + "5".repeat(4 - r[0]) + "0".repeat(r[0])) : n.push(t + i + i + i + i);
						} else {
							if (this._lizhi) continue;
							for (let e of this._fulou) e.replace(/0/g, "5").slice(0, 4) == t + i + i + i && (i == 5 && r[0] > 0 ? n.push(e + 0) : n.push(e + i));
						}
					}
				}
			}
			return n;
		}
	};
})), ce = /* @__PURE__ */ D(((e, t) => {
	var n = { Shoupai: k() };
	t.exports = class {
		static zhenbaopai(e) {
			if (!n.Shoupai.valid_pai(e)) throw Error(e);
			let t = e[0], r = +e[1] || 5;
			return t == "z" ? r < 5 ? t + (r % 4 + 1) : t + ((r - 4) % 3 + 5) : t + (r % 9 + 1);
		}
		constructor(e) {
			this._rule = e;
			let t = e.赤牌, n = [];
			for (let e of [
				"m",
				"p",
				"s",
				"z"
			]) for (let r = 1; r <= (e == "z" ? 7 : 9); r++) for (let i = 0; i < 4; i++) r == 5 && i < t[e] ? n.push(e + 0) : n.push(e + r);
			for (this._pai = []; n.length;) this._pai.push(n.splice(Math.random() * n.length, 1)[0]);
			this._baopai = [this._pai[4]], this._fubaopai = e.裏ドラあり ? [this._pai[9]] : null, this._weikaigang = !1, this._closed = !1;
		}
		zimo() {
			if (this._closed || this.paishu == 0 || this._weikaigang) throw Error(this);
			return this._pai.pop();
		}
		gangzimo() {
			if (this._closed || this.paishu == 0 || this._weikaigang || this._baopai.length == 5) throw Error(this);
			return this._weikaigang = this._rule.カンドラあり, this._weikaigang || this._baopai.push(""), this._pai.shift();
		}
		kaigang() {
			if (this._closed || !this._weikaigang) throw Error(this);
			return this._baopai.push(this._pai[4]), this._fubaopai && this._rule.カン裏あり && this._fubaopai.push(this._pai[9]), this._weikaigang = !1, this;
		}
		close() {
			return this._closed = !0, this;
		}
		get paishu() {
			return this._pai.length - 14;
		}
		get baopai() {
			return this._baopai.filter((e) => e);
		}
		get fubaopai() {
			return this._closed && this._fubaopai ? this._fubaopai.concat() : null;
		}
	};
})), A = /* @__PURE__ */ D(((e, t) => {
	var n = { Shoupai: k() };
	t.exports = class {
		constructor() {
			this._pai = [], this._find = {};
		}
		dapai(e) {
			if (!n.Shoupai.valid_pai(e)) throw Error(e);
			return this._pai.push(e.replace(/[\+\=\-]$/, "")), this._find[e[0] + (+e[1] || 5)] = !0, this;
		}
		fulou(e) {
			if (!n.Shoupai.valid_mianzi(e)) throw Error(e);
			let t = e[0] + e.match(/\d(?=[\+\=\-])/), r = e.match(/[\+\=\-]/);
			if (!r || this._pai[this._pai.length - 1].slice(0, 2) != t) throw Error(e);
			return this._pai[this._pai.length - 1] += r, this;
		}
		find(e) {
			return this._find[e[0] + (+e[1] || 5)];
		}
	};
})), le = /* @__PURE__ */ D(((e, t) => {
	var n = {
		Shoupai: k(),
		He: A()
	}, r = class {
		constructor(e) {
			this.paishu = 70, this.baopai = [].concat(e || []), this.fubaopai;
		}
		zimo(e) {
			return this.paishu--, e || "_";
		}
		kaigang(e) {
			this.baopai.push(e);
		}
	};
	t.exports = class {
		constructor(e) {
			e && this.kaiju(e);
		}
		kaiju(e) {
			this.title = e.title, this.player = e.player, this.qijia = e.qijia, this.zhuangfeng = 0, this.jushu = 0, this.changbang = 0, this.lizhibang = 0, this.defen = [], this.shan = null, this.shoupai = [], this.he = [], this.player_id = [
				0,
				1,
				2,
				3
			], this.lunban = -1, this._lizhi, this._fenpei, this._lianzhuang, this._changbang, this._lizhibang;
		}
		menfeng(e) {
			return (e + 4 - this.qijia + 4 - this.jushu) % 4;
		}
		qipai(e) {
			this.zhuangfeng = e.zhuangfeng, this.jushu = e.jushu, this.changbang = e.changbang, this.lizhibang = e.lizhibang, this.shan = new r(e.baopai);
			for (let t = 0; t < 4; t++) {
				let r = e.shoupai[t] || "_".repeat(13);
				this.shoupai[t] = n.Shoupai.fromString(r), this.he[t] = new n.He(), this.player_id[t] = (this.qijia + this.jushu + t) % 4, this.defen[this.player_id[t]] = e.defen[t];
			}
			this.lunban = -1, this._lizhi = !1, this._fenpei = null, this._changbang = e.changbang, this._lizhibang = e.lizhibang;
		}
		lizhi() {
			this._lizhi &&= (this.defen[this.player_id[this.lunban]] -= 1e3, this.lizhibang++, !1);
		}
		zimo(e) {
			this.lizhi(), this.lunban = e.l, this.shoupai[e.l].zimo(this.shan.zimo(e.p), !1);
		}
		dapai(e) {
			this.lunban = e.l, this.shoupai[e.l].dapai(e.p, !1), this.he[e.l].dapai(e.p), this._lizhi = e.p.slice(-1) == "*";
		}
		fulou(e) {
			this.lizhi(), this.he[this.lunban].fulou(e.m), this.lunban = e.l, this.shoupai[e.l].fulou(e.m, !1);
		}
		gang(e) {
			this.lunban = e.l, this.shoupai[e.l].gang(e.m, !1);
		}
		kaigang(e) {
			this.shan.kaigang(e.baopai);
		}
		hule(e) {
			let t = this.shoupai[e.l];
			if (t.fromString(e.shoupai), e.baojia != null && t.dapai(t.get_dapai().pop()), this._fenpei) {
				this.changbang = 0, this.lizhibang = 0;
				for (let e = 0; e < 4; e++) this.defen[this.player_id[e]] += this._fenpei[e];
			}
			this.shan.fubaopai = e.fubaopai, this._fenpei = e.fenpei, this._lizhibang = 0, e.l == 0 && (this._lianzhuang = !0);
		}
		pingju(e) {
			e.name.match(/^三家和/) || this.lizhi();
			for (let t = 0; t < 4; t++) e.shoupai[t] && this.shoupai[t].fromString(e.shoupai[t]);
			this._fenpei = e.fenpei, this._lizhibang = this.lizhibang, this._lianzhuang = !0;
		}
		last() {
			if (this._fenpei) {
				this.changbang = this._lianzhuang ? this._changbang + 1 : 0, this.lizhibang = this._lizhibang;
				for (let e = 0; e < 4; e++) this.defen[this.player_id[e]] += this._fenpei[e];
			}
		}
		jieju(e) {
			for (let t = 0; t < 4; t++) this.defen[t] = e.defen[t];
			this.lunban = -1;
		}
	};
})), ue = /* @__PURE__ */ D(((e, t) => {
	function n(e, t, n, r) {
		let i = r ? 4 : 5;
		return e > 4 && (t += e - 4, e = 4), e + t > 4 && (n += e + t - 4, t = 4 - e), e + t + n > i && (n = i - e - t), r && t++, 13 - e * 3 - t * 2 - n;
	}
	function r(e) {
		let t = 0, n = 0, r = 0;
		for (let i = 1; i <= 9; i++) t += e[i], i <= 7 && e[i + 1] == 0 && e[i + 2] == 0 && (n += t >> 1, r += t % 2, t = 0);
		return n += t >> 1, r += t % 2, {
			a: [
				0,
				n,
				r
			],
			b: [
				0,
				n,
				r
			]
		};
	}
	function i(e, t = 1) {
		if (t > 9) return r(e);
		let n = i(e, t + 1);
		if (t <= 7 && e[t] > 0 && e[t + 1] > 0 && e[t + 2] > 0) {
			e[t]--, e[t + 1]--, e[t + 2]--;
			let r = i(e, t);
			e[t]++, e[t + 1]++, e[t + 2]++, r.a[0]++, r.b[0]++, (r.a[2] < n.a[2] || r.a[2] == n.a[2] && r.a[1] < n.a[1]) && (n.a = r.a), (r.b[0] > n.b[0] || r.b[0] == n.b[0] && r.b[1] > n.b[1]) && (n.b = r.b);
		}
		if (e[t] >= 3) {
			e[t] -= 3;
			let r = i(e, t + 1);
			e[t] += 3, r.a[0]++, r.b[0]++, (r.a[2] < n.a[2] || r.a[2] == n.a[2] && r.a[1] < n.a[1]) && (n.a = r.a), (r.b[0] > n.b[0] || r.b[0] == n.b[0] && r.b[1] > n.b[1]) && (n.b = r.b);
		}
		return n;
	}
	function a(e, t) {
		let r = {
			m: i(e._bingpai.m),
			p: i(e._bingpai.p),
			s: i(e._bingpai.s)
		}, a = [
			0,
			0,
			0
		];
		for (let t = 1; t <= 7; t++) e._bingpai.z[t] >= 3 ? a[0]++ : e._bingpai.z[t] == 2 ? a[1]++ : e._bingpai.z[t] == 1 && a[2]++;
		let o = e._fulou.length, s = 13;
		for (let e of [r.m.a, r.m.b]) for (let i of [r.p.a, r.p.b]) for (let c of [r.s.a, r.s.b]) {
			let r = [
				o,
				0,
				0
			];
			for (let t = 0; t < 3; t++) r[t] += e[t] + i[t] + c[t] + a[t];
			let l = n(r[0], r[1], r[2], t);
			l < s && (s = l);
		}
		return s;
	}
	function o(e) {
		let t = a(e);
		for (let n of [
			"m",
			"p",
			"s",
			"z"
		]) {
			let r = e._bingpai[n];
			for (let n = 1; n < r.length; n++) if (r[n] >= 2) {
				r[n] -= 2;
				let i = a(e, !0);
				r[n] += 2, i < t && (t = i);
			}
		}
		return t == -1 && e._zimo && e._zimo.length > 2 ? 0 : t;
	}
	function s(e) {
		if (e._fulou.length) return 1e400;
		let t = 0, n = 0;
		for (let r of [
			"m",
			"p",
			"s",
			"z"
		]) {
			let i = e._bingpai[r], a = r == "z" ? [
				1,
				2,
				3,
				4,
				5,
				6,
				7
			] : [1, 9];
			for (let e of a) i[e] >= 1 && t++, i[e] >= 2 && n++;
		}
		return n ? 12 - t : 13 - t;
	}
	function c(e) {
		if (e._fulou.length) return 1e400;
		let t = 0, n = 0;
		for (let r of [
			"m",
			"p",
			"s",
			"z"
		]) {
			let i = e._bingpai[r];
			for (let e = 1; e < i.length; e++) i[e] >= 2 ? t++ : i[e] == 1 && n++;
		}
		return t > 7 && (t = 7), t + n > 7 && (n = 7 - t), 13 - t * 2 - n;
	}
	function l(e) {
		return Math.min(o(e), s(e), c(e));
	}
	function u(e, t = l) {
		if (e._zimo) return null;
		let n = [], r = t(e);
		for (let i of [
			"m",
			"p",
			"s",
			"z"
		]) {
			let a = e._bingpai[i];
			for (let o = 1; o < a.length; o++) a[o] >= 4 || (a[o]++, t(e) < r && n.push(i + o), a[o]--);
		}
		return n;
	}
	t.exports = {
		xiangting_guoshi: s,
		xiangting_qidui: c,
		xiangting_yiban: o,
		xiangting: l,
		tingpai: u
	};
})), de = /* @__PURE__ */ D(((e, t) => {
	var n = {
		Shan: ce(),
		rule: se()
	};
	function r(e, t, n = 1) {
		if (n > 9) return [[]];
		if (t[n] == 0) return r(e, t, n + 1);
		let i = [];
		if (n <= 7 && t[n] > 0 && t[n + 1] > 0 && t[n + 2] > 0) {
			t[n]--, t[n + 1]--, t[n + 2]--, i = r(e, t, n), t[n]++, t[n + 1]++, t[n + 2]++;
			for (let t of i) t.unshift(e + n + (n + 1) + (n + 2));
		}
		let a = [];
		if (t[n] == 3) {
			t[n] -= 3, a = r(e, t, n + 1), t[n] += 3;
			for (let t of a) t.unshift(e + n + n + n);
		}
		return i.concat(a);
	}
	function i(e) {
		let t = [[]];
		for (let n of [
			"m",
			"p",
			"s"
		]) {
			let i = [];
			for (let a of t) for (let t of r(n, e._bingpai[n])) i.push(a.concat(t));
			t = i;
		}
		let n = [];
		for (let t = 1; t <= 7; t++) if (e._bingpai.z[t] != 0) {
			if (e._bingpai.z[t] != 3) return [];
			n.push("z" + t + t + t);
		}
		let i = e._fulou.map((e) => e.replace(/0/g, "5"));
		return t.map((e) => e.concat(n).concat(i));
	}
	function a(e, t) {
		let [n, r, i] = t, a = RegExp(`^(${n}.*${r})`), o = `$1${i}!`, s = [];
		for (let t = 0; t < e.length; t++) {
			if (e[t].match(/[\+\=\-]|\d{4}/) || t > 0 && e[t] == e[t - 1]) continue;
			let n = e[t].replace(a, o);
			if (n == e[t]) continue;
			let r = e.concat();
			r[t] = n, s.push(r);
		}
		return s;
	}
	function o(e, t) {
		let n = [];
		for (let r of [
			"m",
			"p",
			"s",
			"z"
		]) {
			let o = e._bingpai[r];
			for (let s = 1; s < o.length; s++) {
				if (o[s] < 2) continue;
				o[s] -= 2;
				let c = r + s + s;
				for (let r of i(e)) r.unshift(c), r.length == 5 && (n = n.concat(a(r, t)));
				o[s] += 2;
			}
		}
		return n;
	}
	function s(e, t) {
		if (e._fulou.length > 0) return [];
		let n = [];
		for (let r of [
			"m",
			"p",
			"s",
			"z"
		]) {
			let i = e._bingpai[r];
			for (let e = 1; e < i.length; e++) if (i[e] != 0) {
				if (i[e] == 2) {
					let i = r + e == t.slice(0, 2) ? r + e + e + t[2] + "!" : r + e + e;
					n.push(i);
				} else return [];
			}
		}
		return n.length == 7 ? [n] : [];
	}
	function c(e, t) {
		if (e._fulou.length > 0) return [];
		let n = [], r = 0;
		for (let i of [
			"m",
			"p",
			"s",
			"z"
		]) {
			let a = e._bingpai[i], o = i == "z" ? [
				1,
				2,
				3,
				4,
				5,
				6,
				7
			] : [1, 9];
			for (let e of o) if (a[e] == 2) {
				let a = i + e == t.slice(0, 2) ? i + e + e + t[2] + "!" : i + e + e;
				n.unshift(a), r++;
			} else if (a[e] == 1) {
				let r = i + e == t.slice(0, 2) ? i + e + t[2] + "!" : i + e;
				n.push(r);
			} else return [];
		}
		return r == 1 ? [n] : [];
	}
	function l(e, t) {
		if (e._fulou.length > 0) return [];
		let n = t[0];
		if (n == "z") return [];
		let r = n, i = e._bingpai[n];
		for (let e = 1; e <= 9; e++) {
			if (i[e] == 0 || (e == 1 || e == 9) && i[e] < 3) return [];
			let n = e == t[1] ? i[e] - 1 : i[e];
			for (let t = 0; t < n; t++) r += e;
		}
		return r.length == 14 ? (r += t.slice(1) + "!", [[r]]) : [];
	}
	function u(e, t) {
		let n = e.clone();
		if (t && n.zimo(t), !n._zimo || n._zimo.length > 2) return [];
		let r = (t || n._zimo + "_").replace(/0/, "5");
		return [].concat(o(n, r)).concat(s(n, r)).concat(c(n, r)).concat(l(n, r));
	}
	function d(e, t, n, r) {
		let i = RegExp(`^z${t + 1}.*$`), a = RegExp(`^z${n + 1}.*$`), o = /^z[567].*$/, s = /^.*[z19].*$/, c = /^z.*$/, l = /^[mpsz](\d)\1\1.*$/, u = /^[mpsz](\d)\1\1(?:\1|_\!)?$/, d = /^[mpsz](\d)\1\1.*\1.*$/, f = /^[mpsz](\d)\1[\+\=\-\_]\!$/, p = /^[mps]\d\d[\+\=\-\_]\!\d$/, m = /^[mps](123[\+\=\-\_]\!|7[\+\=\-\_]\!89)$/, h = {
			fu: 20,
			menqian: !0,
			zimo: !0,
			shunzi: {
				m: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				],
				p: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				],
				s: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]
			},
			kezi: {
				m: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				],
				p: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				],
				s: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				],
				z: [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]
			},
			n_shunzi: 0,
			n_kezi: 0,
			n_ankezi: 0,
			n_gangzi: 0,
			n_yaojiu: 0,
			n_zipai: 0,
			danqi: !1,
			pinghu: !1,
			zhuangfeng: t,
			menfeng: n
		};
		for (let t of e) if (t.match(/[\+\=\-](?!\!)/) && (h.menqian = !1), t.match(/[\+\=\-]\!/) && (h.zimo = !1), e.length != 1 && (t.match(f) && (h.danqi = !0), e.length != 13 && (t.match(s) && h.n_yaojiu++, t.match(c) && h.n_zipai++, e.length == 5))) {
			if (t == e[0]) {
				let e = 0;
				t.match(i) && (e += 2), t.match(a) && (e += 2), t.match(o) && (e += 2), e = r.連風牌は2符 && e > 2 ? 2 : e, h.fu += e, h.danqi && (h.fu += 2);
			} else if (t.match(l)) {
				h.n_kezi++;
				let e = 2;
				t.match(s) && (e *= 2), t.match(u) && (e *= 2, h.n_ankezi++), t.match(d) && (e *= 4, h.n_gangzi++), h.fu += e, h.kezi[t[0]][t[1]]++;
			} else h.n_shunzi++, t.match(p) && (h.fu += 2), t.match(m) && (h.fu += 2), h.shunzi[t[0]][t[1]]++;
		}
		return e.length == 7 ? h.fu = 25 : e.length == 5 && (h.pinghu = h.menqian && h.fu == 20, h.zimo ? h.pinghu || (h.fu += 2) : h.menqian ? h.fu += 10 : h.fu == 20 && (h.fu = 30), h.fu = Math.ceil(h.fu / 10) * 10), h;
	}
	function f(e) {
		let t = [];
		return e.lizhi == 1 && t.push({
			name: "立直",
			fanshu: 1
		}), e.lizhi == 2 && t.push({
			name: "ダブル立直",
			fanshu: 2
		}), e.yifa && t.push({
			name: "一発",
			fanshu: 1
		}), e.haidi == 1 && t.push({
			name: "海底摸月",
			fanshu: 1
		}), e.haidi == 2 && t.push({
			name: "河底撈魚",
			fanshu: 1
		}), e.lingshang && t.push({
			name: "嶺上開花",
			fanshu: 1
		}), e.qianggang && t.push({
			name: "槍槓",
			fanshu: 1
		}), e.tianhu == 1 && (t = [{
			name: "天和",
			fanshu: "*"
		}]), e.tianhu == 2 && (t = [{
			name: "地和",
			fanshu: "*"
		}]), t;
	}
	function p(e, t, n, r, i) {
		function a() {
			return t.menqian && t.zimo ? [{
				name: "門前清自摸和",
				fanshu: 1
			}] : [];
		}
		function o() {
			let e = [
				"東",
				"南",
				"西",
				"北"
			], n = [];
			return t.kezi.z[t.zhuangfeng + 1] && n.push({
				name: "場風 " + e[t.zhuangfeng],
				fanshu: 1
			}), t.kezi.z[t.menfeng + 1] && n.push({
				name: "自風 " + e[t.menfeng],
				fanshu: 1
			}), t.kezi.z[5] && n.push({
				name: "翻牌 白",
				fanshu: 1
			}), t.kezi.z[6] && n.push({
				name: "翻牌 發",
				fanshu: 1
			}), t.kezi.z[7] && n.push({
				name: "翻牌 中",
				fanshu: 1
			}), n;
		}
		function s() {
			return t.pinghu ? [{
				name: "平和",
				fanshu: 1
			}] : [];
		}
		function c() {
			return t.n_yaojiu > 0 ? [] : i.クイタンあり || t.menqian ? [{
				name: "断幺九",
				fanshu: 1
			}] : [];
		}
		function l() {
			if (!t.menqian) return [];
			let e = t.shunzi;
			return e.m.concat(e.p).concat(e.s).map((e) => e >> 1).reduce((e, t) => e + t) == 1 ? [{
				name: "一盃口",
				fanshu: 1
			}] : [];
		}
		function u() {
			let e = t.shunzi;
			for (let n = 1; n <= 7; n++) if (e.m[n] && e.p[n] && e.s[n]) return [{
				name: "三色同順",
				fanshu: t.menqian ? 2 : 1
			}];
			return [];
		}
		function d() {
			let e = t.shunzi;
			for (let n of [
				"m",
				"p",
				"s"
			]) if (e[n][1] && e[n][4] && e[n][7]) return [{
				name: "一気通貫",
				fanshu: t.menqian ? 2 : 1
			}];
			return [];
		}
		function f() {
			return t.n_yaojiu == 5 && t.n_shunzi > 0 && t.n_zipai > 0 ? [{
				name: "混全帯幺九",
				fanshu: t.menqian ? 2 : 1
			}] : [];
		}
		function p() {
			return e.length == 7 ? [{
				name: "七対子",
				fanshu: 2
			}] : [];
		}
		function m() {
			return t.n_kezi == 4 ? [{
				name: "対々和",
				fanshu: 2
			}] : [];
		}
		function h() {
			return t.n_ankezi == 3 ? [{
				name: "三暗刻",
				fanshu: 2
			}] : [];
		}
		function g() {
			return t.n_gangzi == 3 ? [{
				name: "三槓子",
				fanshu: 2
			}] : [];
		}
		function _() {
			let e = t.kezi;
			for (let t = 1; t <= 9; t++) if (e.m[t] && e.p[t] && e.s[t]) return [{
				name: "三色同刻",
				fanshu: 2
			}];
			return [];
		}
		function v() {
			return t.n_yaojiu == e.length && t.n_shunzi == 0 && t.n_zipai > 0 ? [{
				name: "混老頭",
				fanshu: 2
			}] : [];
		}
		function y() {
			let n = t.kezi;
			return n.z[5] + n.z[6] + n.z[7] == 2 && e[0].match(/^z[567]/) ? [{
				name: "小三元",
				fanshu: 2
			}] : [];
		}
		function b() {
			for (let n of [
				"m",
				"p",
				"s"
			]) {
				let r = RegExp(`^[z${n}]`);
				if (e.filter((e) => e.match(r)).length == e.length && t.n_zipai > 0) return [{
					name: "混一色",
					fanshu: t.menqian ? 3 : 2
				}];
			}
			return [];
		}
		function x() {
			return t.n_yaojiu == 5 && t.n_shunzi > 0 && t.n_zipai == 0 ? [{
				name: "純全帯幺九",
				fanshu: t.menqian ? 3 : 2
			}] : [];
		}
		function S() {
			if (!t.menqian) return [];
			let e = t.shunzi;
			return e.m.concat(e.p).concat(e.s).map((e) => e >> 1).reduce((e, t) => e + t) == 2 ? [{
				name: "二盃口",
				fanshu: 3
			}] : [];
		}
		function ee() {
			for (let n of [
				"m",
				"p",
				"s"
			]) {
				let r = RegExp(`^[${n}]`);
				if (e.filter((e) => e.match(r)).length == e.length) return [{
					name: "清一色",
					fanshu: t.menqian ? 6 : 5
				}];
			}
			return [];
		}
		function te() {
			return e.length == 13 ? t.danqi ? [{
				name: "国士無双十三面",
				fanshu: "**"
			}] : [{
				name: "国士無双",
				fanshu: "*"
			}] : [];
		}
		function C() {
			return t.n_ankezi == 4 ? t.danqi ? [{
				name: "四暗刻単騎",
				fanshu: "**"
			}] : [{
				name: "四暗刻",
				fanshu: "*"
			}] : [];
		}
		function w() {
			let n = t.kezi;
			if (n.z[5] + n.z[6] + n.z[7] == 3) {
				let t = e.filter((e) => e.match(/^z([567])\1\1(?:[\+\=\-]|\1)(?!\!)/)), n = t[2] && t[2].match(/[\+\=\-]/);
				return n ? [{
					name: "大三元",
					fanshu: "*",
					baojia: n[0]
				}] : [{
					name: "大三元",
					fanshu: "*"
				}];
			}
			return [];
		}
		function ne() {
			let n = t.kezi;
			if (n.z[1] + n.z[2] + n.z[3] + n.z[4] == 4) {
				let t = e.filter((e) => e.match(/^z([1234])\1\1(?:[\+\=\-]|\1)(?!\!)/)), n = t[3] && t[3].match(/[\+\=\-]/);
				return n ? [{
					name: "大四喜",
					fanshu: "**",
					baojia: n[0]
				}] : [{
					name: "大四喜",
					fanshu: "**"
				}];
			}
			return n.z[1] + n.z[2] + n.z[3] + n.z[4] == 3 && e[0].match(/^z[1234]/) ? [{
				name: "小四喜",
				fanshu: "*"
			}] : [];
		}
		function T() {
			return t.n_zipai == e.length ? [{
				name: "字一色",
				fanshu: "*"
			}] : [];
		}
		function E() {
			return e.filter((e) => e.match(/^[mp]/)).length > 0 || e.filter((e) => e.match(/^z[^6]/)).length > 0 || e.filter((e) => e.match(/^s.*[1579]/)).length > 0 ? [] : [{
				name: "緑一色",
				fanshu: "*"
			}];
		}
		function re() {
			return t.n_yaojiu == 5 && t.n_kezi == 4 && t.n_zipai == 0 ? [{
				name: "清老頭",
				fanshu: "*"
			}] : [];
		}
		function ie() {
			return t.n_gangzi == 4 ? [{
				name: "四槓子",
				fanshu: "*"
			}] : [];
		}
		function ae() {
			return e.length == 1 ? e[0].match(/^[mpsz]1112345678999/) ? [{
				name: "純正九蓮宝燈",
				fanshu: "**"
			}] : [{
				name: "九蓮宝燈",
				fanshu: "*"
			}] : [];
		}
		let D = n.length > 0 && n[0].fanshu[0] == "*" ? n : [];
		D = D.concat(te()).concat(C()).concat(w()).concat(ne()).concat(T()).concat(E()).concat(re()).concat(ie()).concat(ae());
		for (let e of D) i.ダブル役満あり || (e.fanshu = "*"), i.役満パオあり || delete e.baojia;
		if (D.length > 0) return D;
		let O = n.concat(a()).concat(o()).concat(s()).concat(c()).concat(l()).concat(u()).concat(d()).concat(f()).concat(p()).concat(m()).concat(h()).concat(g()).concat(_()).concat(v()).concat(y()).concat(b()).concat(x()).concat(S()).concat(ee());
		return O.length > 0 && (O = O.concat(r)), O;
	}
	function m(e, t, r, i) {
		let a = e.clone();
		t && a.zimo(t);
		let o = a.toString(), s = [], c = o.match(/[mpsz][^mpsz,]*/g), l = 0;
		for (let e of r) {
			e = n.Shan.zhenbaopai(e);
			let t = new RegExp(e[1], "g");
			for (let n of c) {
				if (n[0] != e[0]) continue;
				n = n.replace(/0/, "5");
				let r = n.match(t);
				r && (l += r.length);
			}
		}
		l && s.push({
			name: "ドラ",
			fanshu: l
		});
		let u = 0, d = o.match(/0/g);
		d && (u = d.length), u && s.push({
			name: "赤ドラ",
			fanshu: u
		});
		let f = 0;
		for (let e of i || []) {
			e = n.Shan.zhenbaopai(e);
			let t = new RegExp(e[1], "g");
			for (let n of c) {
				if (n[0] != e[0]) continue;
				n = n.replace(/0/, "5");
				let r = n.match(t);
				r && (f += r.length);
			}
		}
		return f && s.push({
			name: "裏ドラ",
			fanshu: f
		}), s;
	}
	function h(e, t, n, r) {
		if (t.length == 0) return { defen: 0 };
		let i = r.menfeng, a, o, s, c, l, u, d, f;
		if (t[0].fanshu[0] == "*") {
			e = void 0, o = r.rule.役満の複合あり ? t.map((e) => e.fanshu.length).reduce((e, t) => e + t) : 1, c = 8e3 * o;
			let n = t.find((e) => e.baojia);
			n && (f = (i + {
				"+": 1,
				"=": 2,
				"-": 3
			}[n.baojia]) % 4, d = 8e3 * Math.min(n.fanshu.length, o));
		} else a = t.map((e) => e.fanshu).reduce((e, t) => e + t), c = a >= 13 && r.rule.数え役満あり ? 8e3 : a >= 11 ? 6e3 : a >= 8 ? 4e3 : a >= 6 ? 3e3 : r.rule.切り上げ満貫あり && e << 2 + a == 1920 ? 2e3 : Math.min(e << 2 + a, 2e3);
		let p = [
			0,
			0,
			0,
			0
		], m = r.jicun.changbang, h = r.jicun.lizhibang;
		if (f == null ? u = 0 : (n && (d /= 2), c -= d, u = d * (i == 0 ? 6 : 4), p[i] += u, p[f] -= u), n || c == 0) l = c == 0 ? f : (i + {
			"+": 1,
			"=": 2,
			"-": 3
		}[n[2]]) % 4, s = Math.ceil(c * (i == 0 ? 6 : 4) / 100) * 100, p[i] += s + m * 300 + h * 1e3, p[l] -= s + m * 300;
		else {
			let e = Math.ceil(c * 2 / 100) * 100, t = Math.ceil(c / 100) * 100;
			if (i == 0) {
				s = e * 3;
				for (let t = 0; t < 4; t++) t == i ? p[t] += s + m * 300 + h * 1e3 : p[t] -= e + m * 100;
			} else {
				s = e + t * 2;
				for (let n = 0; n < 4; n++) n == i ? p[n] += s + m * 300 + h * 1e3 : n == 0 ? p[n] -= e + m * 100 : p[n] -= t + m * 100;
			}
		}
		return {
			hupai: t,
			fu: e,
			fanshu: a,
			damanguan: o,
			defen: s + u,
			fenpei: p
		};
	}
	function g(e, t, n) {
		if (t) {
			if (!t.match(/[\+\=\-]$/)) throw Error(t);
			t = t.slice(0, 2) + t.slice(-1);
		}
		let r, i = f(n.hupai), a = m(e, t, n.baopai, n.fubaopai);
		for (let o of u(e, t)) {
			let e = d(o, n.zhuangfeng, n.menfeng, n.rule), s = p(o, e, i, a, n.rule), c = h(e.fu, s, t, n);
			(!r || c.defen > r.defen || c.defen == r.defen && (!c.fanshu || c.fanshu > r.fanshu || c.fanshu == r.fanshu && c.fu > r.fu)) && (r = c);
		}
		return r;
	}
	function _(e = {}) {
		return {
			rule: e.rule ?? n.rule(),
			zhuangfeng: e.zhuangfeng ?? 0,
			menfeng: e.menfeng ?? 1,
			hupai: {
				lizhi: e.lizhi ?? 0,
				yifa: e.yifa ?? !1,
				qianggang: e.qianggang ?? !1,
				lingshang: e.lingshang ?? !1,
				haidi: e.haidi ?? 0,
				tianhu: e.tianhu ?? 0
			},
			baopai: e.baopai ? [].concat(e.baopai) : [],
			fubaopai: e.fubaopai ? [].concat(e.fubaopai) : null,
			jicun: {
				changbang: e.changbang ?? 0,
				lizhibang: e.lizhibang ?? 0
			}
		};
	}
	t.exports = {
		hule: g,
		hule_param: _,
		hule_mianzi: u
	};
})), fe = /* @__PURE__ */ D(((e, t) => {
	var n = {
		rule: se(),
		Shoupai: k(),
		Shan: ce(),
		He: A(),
		Util: Object.assign(ue(), de())
	};
	t.exports = class e {
		constructor(e, t, r, i) {
			this._players = e, this._callback = t || (() => {}), this._rule = r || n.rule(), this._model = {
				title: i || "電脳麻将\n" + (/* @__PURE__ */ new Date()).toLocaleString(),
				player: [
					"私",
					"下家",
					"対面",
					"上家"
				],
				qijia: 0,
				zhuangfeng: 0,
				jushu: 0,
				changbang: 0,
				lizhibang: 0,
				defen: [
					0,
					0,
					0,
					0
				].map((e) => this._rule.配給原点),
				shan: null,
				shoupai: [],
				he: [],
				player_id: [
					0,
					1,
					2,
					3
				]
			}, this._view, this._status, this._reply = [], this._sync = !1, this._stop = null, this._dwell = 0, this._wait = 0, this._timeout_id, this._handler, this._speed = 3;
		}
		get model() {
			return this._model;
		}
		set view(e) {
			this._view = e;
		}
		get view() {
			return this._view;
		}
		set dwell(e) {
			this._dwell = e;
		}
		set wait(e) {
			this._wait = e;
		}
		set handler(e) {
			this._handler = e;
		}
		get speed() {
			return this._speed;
		}
		set speed(e) {
			this._speed = e, this.dwell = e * 200;
		}
		add_paipu(e) {
			this._paipu.log[this._paipu.log.length - 1].push(e);
		}
		delay(e, t) {
			if (this._sync) return e();
			t = this._dwell == 0 ? 0 : t ?? Math.max(500, this._dwell), setTimeout(e, t);
		}
		say(e, t) {
			this._view && this._view.say(e, t);
		}
		stop(e = () => {}) {
			this._stop = e;
		}
		start() {
			this._timeout_id ||= (this._stop = null, setTimeout(() => this.next(), 0));
		}
		notify_players(e, t) {
			for (let e = 0; e < 4; e++) {
				let n = this._model.player_id[e];
				this._sync ? this._players[n].action(t[e]) : setTimeout(() => {
					this._players[n].action(t[e]);
				}, 0);
			}
		}
		call_players(e, t, n) {
			n = this._dwell == 0 ? 0 : n ?? this._dwell, this._status = e, this._reply = [];
			for (let e = 0; e < 4; e++) {
				let n = this._model.player_id[e];
				this._sync ? this._players[n].action(t[e], (e) => this.reply(n, e)) : setTimeout(() => {
					this._players[n].action(t[e], (e) => this.reply(n, e));
				}, 0);
			}
			this._sync || (this._timeout_id = setTimeout(() => this.next(), n));
		}
		reply(e, t) {
			this._reply[e] = t || {}, this._sync || this._reply.filter((e) => e).length < 4 || (this._timeout_id ||= setTimeout(() => this.next(), 0));
		}
		next() {
			if (this._timeout_id = clearTimeout(this._timeout_id), !(this._reply.filter((e) => e).length < 4)) {
				if (this._stop) return this._stop();
				this._status == "kaiju" ? this.reply_kaiju() : this._status == "qipai" ? this.reply_qipai() : this._status == "zimo" ? this.reply_zimo() : this._status == "dapai" ? this.reply_dapai() : this._status == "fulou" ? this.reply_fulou() : this._status == "gang" ? this.reply_gang() : this._status == "gangzimo" ? this.reply_zimo() : this._status == "hule" ? this.reply_hule() : this._status == "pingju" ? this.reply_pingju() : this._callback(this._paipu);
			}
		}
		do_sync() {
			for (this._sync = !0, this.kaiju();;) if (this._status == "kaiju") this.reply_kaiju();
			else if (this._status == "qipai") this.reply_qipai();
			else if (this._status == "zimo") this.reply_zimo();
			else if (this._status == "dapai") this.reply_dapai();
			else if (this._status == "fulou") this.reply_fulou();
			else if (this._status == "gang") this.reply_gang();
			else if (this._status == "gangzimo") this.reply_zimo();
			else if (this._status == "hule") this.reply_hule();
			else if (this._status == "pingju") this.reply_pingju();
			else break;
			return this._callback(this._paipu), this;
		}
		kaiju(e) {
			this._model.qijia = e ?? Math.floor(Math.random() * 4), this._max_jushu = this._rule.場数 == 0 ? 0 : this._rule.場数 * 4 - 1, this._paipu = {
				title: this._model.title,
				player: this._model.player,
				qijia: this._model.qijia,
				log: [],
				defen: this._model.defen.concat(),
				point: [],
				rank: []
			};
			let t = [];
			for (let e = 0; e < 4; e++) t[e] = JSON.parse(JSON.stringify({ kaiju: {
				id: e,
				rule: this._rule,
				title: this._paipu.title,
				player: this._paipu.player,
				qijia: this._paipu.qijia
			} }));
			this.call_players("kaiju", t, 0), this._view && this._view.kaiju();
		}
		qipai(e) {
			let t = this._model;
			t.shan = e || new n.Shan(this._rule);
			for (let e = 0; e < 4; e++) {
				let r = [];
				for (let e = 0; e < 13; e++) r.push(t.shan.zimo());
				t.shoupai[e] = new n.Shoupai(r), t.he[e] = new n.He(), t.player_id[e] = (t.qijia + t.jushu + e) % 4;
			}
			t.lunban = -1, this._diyizimo = !0, this._fengpai = this._rule.途中流局あり, this._dapai = null, this._gang = null, this._lizhi = [
				0,
				0,
				0,
				0
			], this._yifa = [
				0,
				0,
				0,
				0
			], this._n_gang = [
				0,
				0,
				0,
				0
			], this._neng_rong = [
				1,
				1,
				1,
				1
			], this._hule = [], this._hule_option = null, this._no_game = !1, this._lianzhuang = !1, this._changbang = t.changbang, this._fenpei = null, this._paipu.defen = t.defen.concat(), this._paipu.log.push([]);
			let r = { qipai: {
				zhuangfeng: t.zhuangfeng,
				jushu: t.jushu,
				changbang: t.changbang,
				lizhibang: t.lizhibang,
				defen: t.player_id.map((e) => t.defen[e]),
				baopai: t.shan.baopai[0],
				shoupai: t.shoupai.map((e) => e.toString())
			} };
			this.add_paipu(r);
			let i = [];
			for (let e = 0; e < 4; e++) {
				i[e] = JSON.parse(JSON.stringify(r));
				for (let t = 0; t < 4; t++) t != e && (i[e].qipai.shoupai[t] = "");
			}
			this.call_players("qipai", i), this._view && this._view.redraw();
		}
		zimo() {
			let e = this._model;
			e.lunban = (e.lunban + 1) % 4;
			let t = e.shan.zimo();
			e.shoupai[e.lunban].zimo(t);
			let n = { zimo: {
				l: e.lunban,
				p: t
			} };
			this.add_paipu(n);
			let r = [];
			for (let t = 0; t < 4; t++) r[t] = JSON.parse(JSON.stringify(n)), t != e.lunban && (r[t].zimo.p = "");
			this.call_players("zimo", r), this._view && this._view.update(n);
		}
		dapai(e) {
			let t = this._model;
			this._yifa[t.lunban] = 0, t.shoupai[t.lunban].lizhi || (this._neng_rong[t.lunban] = !0), t.shoupai[t.lunban].dapai(e), t.he[t.lunban].dapai(e), this._diyizimo ? (e.match(/^z[1234]/) || (this._fengpai = !1), this._dapai && this._dapai.slice(0, 2) != e.slice(0, 2) && (this._fengpai = !1)) : this._fengpai = !1, e.slice(-1) == "*" && (this._lizhi[t.lunban] = this._diyizimo ? 2 : 1, this._yifa[t.lunban] = this._rule.一発あり), n.Util.xiangting(t.shoupai[t.lunban]) == 0 && n.Util.tingpai(t.shoupai[t.lunban]).find((e) => t.he[t.lunban].find(e)) && (this._neng_rong[t.lunban] = !1), this._dapai = e;
			let r = { dapai: {
				l: t.lunban,
				p: e
			} };
			this.add_paipu(r), this._gang && this.kaigang();
			let i = [];
			for (let e = 0; e < 4; e++) i[e] = JSON.parse(JSON.stringify(r));
			this.call_players("dapai", i), this._view && this._view.update(r);
		}
		fulou(e) {
			let t = this._model;
			this._diyizimo = !1, this._yifa = [
				0,
				0,
				0,
				0
			], t.he[t.lunban].fulou(e);
			let n = e.match(/[\+\=\-]/);
			t.lunban = (t.lunban + "_-=+".indexOf(n)) % 4, t.shoupai[t.lunban].fulou(e), e.match(/^[mpsz]\d{4}/) && (this._gang = e, this._n_gang[t.lunban]++);
			let r = { fulou: {
				l: t.lunban,
				m: e
			} };
			this.add_paipu(r);
			let i = [];
			for (let e = 0; e < 4; e++) i[e] = JSON.parse(JSON.stringify(r));
			this.call_players("fulou", i), this._view && this._view.update(r);
		}
		gang(e) {
			let t = this._model;
			t.shoupai[t.lunban].gang(e);
			let n = { gang: {
				l: t.lunban,
				m: e
			} };
			this.add_paipu(n), this._gang && this.kaigang(), this._gang = e, this._n_gang[t.lunban]++;
			let r = [];
			for (let e = 0; e < 4; e++) r[e] = JSON.parse(JSON.stringify(n));
			this.call_players("gang", r), this._view && this._view.update(n);
		}
		gangzimo() {
			let e = this._model;
			this._diyizimo = !1, this._yifa = [
				0,
				0,
				0,
				0
			];
			let t = e.shan.gangzimo();
			e.shoupai[e.lunban].zimo(t);
			let n = { gangzimo: {
				l: e.lunban,
				p: t
			} };
			this.add_paipu(n), (!this._rule.カンドラ後乗せ || this._gang.match(/^[mpsz]\d{4}$/)) && this.kaigang();
			let r = [];
			for (let t = 0; t < 4; t++) r[t] = JSON.parse(JSON.stringify(n)), t != e.lunban && (r[t].gangzimo.p = "");
			this.call_players("gangzimo", r), this._view && this._view.update(n);
		}
		kaigang() {
			if (this._gang = null, !this._rule.カンドラあり) return;
			let e = this._model;
			e.shan.kaigang();
			let t = { kaigang: { baopai: e.shan.baopai.pop() } };
			this.add_paipu(t);
			let n = [];
			for (let e = 0; e < 4; e++) n[e] = JSON.parse(JSON.stringify(t));
			this.notify_players("kaigang", n), this._view && this._view.update(t);
		}
		hule() {
			let e = this._model;
			this._status != "hule" && (e.shan.close(), this._hule_option = this._status == "gang" ? "qianggang" : this._status == "gangzimo" ? "lingshang" : null);
			let t = this._hule.length ? this._hule.shift() : e.lunban, r = t == e.lunban ? null : (this._hule_option == "qianggang" ? this._gang[0] + this._gang.slice(-1) : this._dapai.slice(0, 2)) + "_+=-"[(4 + e.lunban - t) % 4], i = e.shoupai[t].clone(), a = i.lizhi ? e.shan.fubaopai : null, o = {
				rule: this._rule,
				zhuangfeng: e.zhuangfeng,
				menfeng: t,
				hupai: {
					lizhi: this._lizhi[t],
					yifa: this._yifa[t],
					qianggang: this._hule_option == "qianggang",
					lingshang: this._hule_option == "lingshang",
					haidi: e.shan.paishu > 0 || this._hule_option == "lingshang" ? 0 : r ? 2 : 1,
					tianhu: !this._diyizimo || r ? 0 : t == 0 ? 1 : 2
				},
				baopai: e.shan.baopai,
				fubaopai: a,
				jicun: {
					changbang: e.changbang,
					lizhibang: e.lizhibang
				}
			}, s = n.Util.hule(i, r, o);
			this._rule.連荘方式 > 0 && t == 0 && (this._lianzhuang = !0), this._rule.場数 == 0 && (this._lianzhuang = !1), this._fenpei = s.fenpei;
			let c = { hule: {
				l: t,
				shoupai: r ? i.zimo(r).toString() : i.toString(),
				baojia: r ? e.lunban : null,
				fubaopai: a,
				fu: s.fu,
				fanshu: s.fanshu,
				damanguan: s.damanguan,
				defen: s.defen,
				hupai: s.hupai,
				fenpei: s.fenpei
			} };
			for (let e of [
				"fu",
				"fanshu",
				"damanguan"
			]) c.hule[e] || delete c.hule[e];
			this.add_paipu(c);
			let l = [];
			for (let e = 0; e < 4; e++) l[e] = JSON.parse(JSON.stringify(c));
			this.call_players("hule", l, this._wait), this._view && this._view.update(c);
		}
		pingju(e, t = [
			"",
			"",
			"",
			""
		]) {
			let r = this._model, i = [
				0,
				0,
				0,
				0
			];
			if (e) this._no_game = !0, this._lianzhuang = !0;
			else {
				let a = 0;
				for (let e = 0; e < 4; e++) (!this._rule.ノーテン宣言あり || t[e] || r.shoupai[e].lizhi) && (!this._rule.ノーテン罰あり && (this._rule.連荘方式 != 2 || e != 0) && !r.shoupai[e].lizhi ? t[e] = "" : n.Util.xiangting(r.shoupai[e]) == 0 && n.Util.tingpai(r.shoupai[e]).length > 0 ? (a++, t[e] = r.shoupai[e].toString(), this._rule.連荘方式 == 2 && e == 0 && (this._lianzhuang = !0)) : t[e] = "");
				if (this._rule.流し満貫あり) for (let t = 0; t < 4; t++) {
					let n = !0;
					for (let e of r.he[t]._pai) if (e.match(/[\+\=\-]$/) || !e.match(/^z/) && !e.match(/^[mps][19]/)) {
						n = !1;
						break;
					}
					if (n) {
						e = "流し満貫";
						for (let e = 0; e < 4; e++) i[e] += t == 0 && e == t ? 12e3 : t == 0 ? -4e3 : t != 0 && e == t ? 8e3 : t != 0 && e == 0 ? -4e3 : -2e3;
					}
				}
				if (!e && (e = "荒牌平局", this._rule.ノーテン罰あり && 0 < a && a < 4)) for (let e = 0; e < 4; e++) i[e] = t[e] ? 3e3 / a : -3e3 / (4 - a);
				this._rule.連荘方式 == 3 && (this._lianzhuang = !0);
			}
			this._rule.場数 == 0 && (this._lianzhuang = !0), this._fenpei = i;
			let a = { pingju: {
				name: e,
				shoupai: t,
				fenpei: i
			} };
			this.add_paipu(a);
			let o = [];
			for (let e = 0; e < 4; e++) o[e] = JSON.parse(JSON.stringify(a));
			this.call_players("pingju", o, this._wait), this._view && this._view.update(a);
		}
		last() {
			let e = this._model;
			e.lunban = -1, this._view && this._view.update(), this._lianzhuang || (e.jushu++, e.zhuangfeng += e.jushu / 4 | 0, e.jushu %= 4);
			let t = !1, n = -1, r = e.defen;
			for (let i = 0; i < 4; i++) {
				let a = (e.qijia + i) % 4;
				r[a] < 0 && this._rule.トビ終了あり && (t = !0), r[a] >= 3e4 && (n < 0 || r[a] > r[n]) && (n = a);
			}
			let i = e.zhuangfeng * 4 + e.jushu;
			15 < i || (this._rule.場数 + 1) * 4 - 1 < i ? t = !0 : this._max_jushu < i ? this._rule.延長戦方式 == 0 || this._rule.場数 == 0 || n >= 0 ? t = !0 : this._max_jushu += this._rule.延長戦方式 == 3 ? 4 : +(this._rule.延長戦方式 == 2) : this._max_jushu == i && this._rule.オーラス止めあり && n == e.player_id[0] && this._lianzhuang && !this._no_game && (t = !0), t ? this.delay(() => this.jieju(), 0) : this.delay(() => this.qipai(), 0);
		}
		jieju() {
			let e = this._model, t = [], n = e.defen;
			for (let r = 0; r < 4; r++) {
				let i = (e.qijia + r) % 4;
				for (let e = 0; e < 4; e++) if (e == t.length || n[i] > n[t[e]]) {
					t.splice(e, 0, i);
					break;
				}
			}
			n[t[0]] += e.lizhibang * 1e3, this._paipu.defen = n;
			let r = [
				0,
				0,
				0,
				0
			];
			for (let e = 0; e < 4; e++) r[t[e]] = e + 1;
			this._paipu.rank = r;
			let i = !this._rule.順位点.find((e) => e.match(/\.\d$/)), a = [
				0,
				0,
				0,
				0
			];
			for (let e = 1; e < 4; e++) {
				let r = t[e];
				a[r] = (n[r] - 3e4) / 1e3 + +this._rule.順位点[e], i && (a[r] = Math.round(a[r])), a[t[0]] -= a[r];
			}
			this._paipu.point = a.map((e) => e.toFixed(+!i));
			let o = { jieju: this._paipu }, s = [];
			for (let e = 0; e < 4; e++) s[e] = JSON.parse(JSON.stringify(o));
			this.call_players("jieju", s, this._wait), this._view && this._view.summary(this._paipu), this._handler && this._handler();
		}
		get_reply(e) {
			let t = this._model;
			return this._reply[t.player_id[e]];
		}
		reply_kaiju() {
			this.delay(() => this.qipai(), 0);
		}
		reply_qipai() {
			this.delay(() => this.zimo(), 0);
		}
		reply_zimo() {
			let e = this._model, t = this.get_reply(e.lunban);
			if (t.daopai) {
				if (this.allow_pingju()) {
					let t = [
						"",
						"",
						"",
						""
					];
					return t[e.lunban] = e.shoupai[e.lunban].toString(), this.delay(() => this.pingju("九種九牌", t), 0);
				}
			} else if (t.hule) {
				if (this.allow_hule()) return this.say("zimo", e.lunban), this.delay(() => this.hule());
			} else if (t.gang) {
				if (this.get_gang_mianzi().find((e) => e == t.gang)) return this.say("gang", e.lunban), this.delay(() => this.gang(t.gang));
			} else if (t.dapai) {
				let n = t.dapai.replace(/\*$/, "");
				if (this.get_dapai().find((e) => e == n)) return t.dapai.slice(-1) == "*" && this.allow_lizhi(n) ? (this.say("lizhi", e.lunban), this.delay(() => this.dapai(t.dapai))) : this.delay(() => this.dapai(n), 0);
			}
			let n = this.get_dapai().pop();
			this.delay(() => this.dapai(n), 0);
		}
		reply_dapai() {
			let e = this._model;
			for (let t = 1; t < 4; t++) {
				let r = (e.lunban + t) % 4;
				if (this.get_reply(r).hule && this.allow_hule(r)) {
					if (this._rule.最大同時和了数 == 1 && this._hule.length) continue;
					this.say("rong", r), this._hule.push(r);
				} else {
					let t = e.shoupai[r].clone().zimo(this._dapai);
					n.Util.xiangting(t) == -1 && (this._neng_rong[r] = !1);
				}
			}
			if (this._hule.length == 3 && this._rule.最大同時和了数 == 2) {
				let t = [
					"",
					"",
					"",
					""
				];
				for (let n of this._hule) t[n] = e.shoupai[n].toString();
				return this.delay(() => this.pingju("三家和", t));
			}
			if (this._hule.length) return this.delay(() => this.hule());
			if (this._dapai.slice(-1) == "*" && (e.defen[e.player_id[e.lunban]] -= 1e3, e.lizhibang++, this._lizhi.filter((e) => e).length == 4 && this._rule.途中流局あり)) {
				let t = e.shoupai.map((e) => e.toString());
				return this.delay(() => this.pingju("四家立直", t));
			}
			if (this._diyizimo && e.lunban == 3 && (this._diyizimo = !1, this._fengpai)) return this.delay(() => this.pingju("四風連打"), 0);
			if (this._n_gang.reduce((e, t) => e + t) == 4 && Math.max(...this._n_gang) < 4 && this._rule.途中流局あり) return this.delay(() => this.pingju("四開槓"), 0);
			if (!e.shan.paishu) {
				let e = [
					"",
					"",
					"",
					""
				];
				for (let t = 0; t < 4; t++) {
					let n = this.get_reply(t);
					n.daopai && (e[t] = n.daopai);
				}
				return this.delay(() => this.pingju("", e), 0);
			}
			for (let t = 1; t < 4; t++) {
				let n = (e.lunban + t) % 4, r = this.get_reply(n);
				if (r.fulou) {
					let e = r.fulou.replace(/0/g, "5");
					if (e.match(/^[mpsz](\d)\1\1\1/)) {
						if (this.get_gang_mianzi(n).find((e) => e == r.fulou)) return this.say("gang", n), this.delay(() => this.fulou(r.fulou));
					} else if (e.match(/^[mpsz](\d)\1\1/) && this.get_peng_mianzi(n).find((e) => e == r.fulou)) return this.say("peng", n), this.delay(() => this.fulou(r.fulou));
				}
			}
			let t = (e.lunban + 1) % 4, r = this.get_reply(t);
			if (r.fulou && this.get_chi_mianzi(t).find((e) => e == r.fulou)) return this.say("chi", t), this.delay(() => this.fulou(r.fulou));
			this.delay(() => this.zimo(), 0);
		}
		reply_fulou() {
			let e = this._model;
			if (this._gang) return this.delay(() => this.gangzimo(), 0);
			let t = this.get_reply(e.lunban);
			if (t.dapai && this.get_dapai().find((e) => e == t.dapai)) return this.delay(() => this.dapai(t.dapai), 0);
			let n = this.get_dapai().pop();
			this.delay(() => this.dapai(n), 0);
		}
		reply_gang() {
			let e = this._model;
			if (this._gang.match(/^[mpsz]\d{4}$/)) return this.delay(() => this.gangzimo(), 0);
			for (let t = 1; t < 4; t++) {
				let r = (e.lunban + t) % 4;
				if (this.get_reply(r).hule && this.allow_hule(r)) {
					if (this._rule.最大同時和了数 == 1 && this._hule.length) continue;
					this.say("rong", r), this._hule.push(r);
				} else {
					let t = this._gang[0] + this._gang.slice(-1), i = e.shoupai[r].clone().zimo(t);
					n.Util.xiangting(i) == -1 && (this._neng_rong[r] = !1);
				}
			}
			if (this._hule.length) return this.delay(() => this.hule());
			this.delay(() => this.gangzimo(), 0);
		}
		reply_hule() {
			let e = this._model;
			for (let t = 0; t < 4; t++) e.defen[e.player_id[t]] += this._fenpei[t];
			return e.changbang = 0, e.lizhibang = 0, this._hule.length ? this.delay(() => this.hule()) : (this._lianzhuang && (e.changbang = this._changbang + 1), this.delay(() => this.last(), 0));
		}
		reply_pingju() {
			let e = this._model;
			for (let t = 0; t < 4; t++) e.defen[e.player_id[t]] += this._fenpei[t];
			e.changbang++, this.delay(() => this.last(), 0);
		}
		get_dapai() {
			let t = this._model;
			return e.get_dapai(this._rule, t.shoupai[t.lunban]);
		}
		get_chi_mianzi(t) {
			let n = this._model, r = "_+=-"[(4 + n.lunban - t) % 4];
			return e.get_chi_mianzi(this._rule, n.shoupai[t], this._dapai + r, n.shan.paishu);
		}
		get_peng_mianzi(t) {
			let n = this._model, r = "_+=-"[(4 + n.lunban - t) % 4];
			return e.get_peng_mianzi(this._rule, n.shoupai[t], this._dapai + r, n.shan.paishu);
		}
		get_gang_mianzi(t) {
			let n = this._model;
			if (t == null) return e.get_gang_mianzi(this._rule, n.shoupai[n.lunban], null, n.shan.paishu, this._n_gang.reduce((e, t) => e + t));
			{
				let r = "_+=-"[(4 + n.lunban - t) % 4];
				return e.get_gang_mianzi(this._rule, n.shoupai[t], this._dapai + r, n.shan.paishu, this._n_gang.reduce((e, t) => e + t));
			}
		}
		allow_lizhi(t) {
			let n = this._model;
			return e.allow_lizhi(this._rule, n.shoupai[n.lunban], t, n.shan.paishu, n.defen[n.player_id[n.lunban]]);
		}
		allow_hule(t) {
			let n = this._model;
			if (t == null) {
				let t = n.shoupai[n.lunban].lizhi || this._status == "gangzimo" || n.shan.paishu == 0;
				return e.allow_hule(this._rule, n.shoupai[n.lunban], null, n.zhuangfeng, n.lunban, t);
			}
			{
				let r = (this._status == "gang" ? this._gang[0] + this._gang.slice(-1) : this._dapai) + "_+=-"[(4 + n.lunban - t) % 4], i = n.shoupai[t].lizhi || this._status == "gang" || n.shan.paishu == 0;
				return e.allow_hule(this._rule, n.shoupai[t], r, n.zhuangfeng, t, i, this._neng_rong[t]);
			}
		}
		allow_pingju() {
			let t = this._model;
			return e.allow_pingju(this._rule, t.shoupai[t.lunban], this._diyizimo);
		}
		static get_dapai(e, t) {
			if (e.喰い替え許可レベル == 0) return t.get_dapai(!0);
			if (e.喰い替え許可レベル == 1 && t._zimo && t._zimo.length > 2) {
				let e = t._zimo[0] + (+t._zimo.match(/\d(?=[\+\=\-])/) || 5);
				return t.get_dapai(!1).filter((t) => t.replace(/0/, "5") != e);
			}
			return t.get_dapai(!1);
		}
		static get_chi_mianzi(e, t, n, r) {
			let i = t.get_chi_mianzi(n, e.喰い替え許可レベル == 0);
			return i && (e.喰い替え許可レベル == 1 && t._fulou.length == 3 && t._bingpai[n[0]][n[1]] == 2 && (i = []), r == 0 ? [] : i);
		}
		static get_peng_mianzi(e, t, n, r) {
			let i = t.get_peng_mianzi(n);
			return i && (r == 0 ? [] : i);
		}
		static get_gang_mianzi(e, t, r, i, a) {
			let o = t.get_gang_mianzi(r);
			if (!o || o.length == 0) return o;
			if (t.lizhi) {
				if (e.リーチ後暗槓許可レベル == 0) return [];
				if (e.リーチ後暗槓許可レベル == 1) {
					let e, r = 0, i = 0;
					e = t.clone().dapai(t._zimo);
					for (let t of n.Util.tingpai(e)) r += n.Util.hule_mianzi(e, t).length;
					e = t.clone().gang(o[0]);
					for (let t of n.Util.tingpai(e)) i += n.Util.hule_mianzi(e, t).length;
					if (r > i) return [];
				} else {
					let e;
					e = t.clone().dapai(t._zimo);
					let r = n.Util.tingpai(e).length;
					if (e = t.clone().gang(o[0]), n.Util.xiangting(e) > 0 || r > n.Util.tingpai(e).length) return [];
				}
			}
			return i == 0 || a == 4 ? [] : o;
		}
		static allow_lizhi(t, r, i, a, o) {
			if (!r._zimo || r.lizhi || !r.menqian || !t.ツモ番なしリーチあり && a < 4 || t.トビ終了あり && o < 1e3 || n.Util.xiangting(r) > 0) return !1;
			if (i) {
				let e = r.clone().dapai(i);
				return n.Util.xiangting(e) == 0 && n.Util.tingpai(e).length > 0;
			}
			{
				let i = [];
				for (let a of e.get_dapai(t, r)) {
					let e = r.clone().dapai(a);
					n.Util.xiangting(e) == 0 && n.Util.tingpai(e).length > 0 && i.push(a);
				}
				return i.length ? i : !1;
			}
		}
		static allow_hule(e, t, r, i, a, o, s) {
			if (r && !s) return !1;
			let c = t.clone();
			if (r && c.zimo(r), n.Util.xiangting(c) != -1) return !1;
			if (o) return !0;
			let l = {
				rule: e,
				zhuangfeng: i,
				menfeng: a,
				hupai: {},
				baopai: [],
				jicun: {
					changbang: 0,
					lizhibang: 0
				}
			};
			return n.Util.hule(t, r, l).hupai != null;
		}
		static allow_pingju(e, t, n) {
			if (!(n && t._zimo) || !e.途中流局あり) return !1;
			let r = 0;
			for (let e of [
				"m",
				"p",
				"s",
				"z"
			]) {
				let n = t._bingpai[e], i = e == "z" ? [
					1,
					2,
					3,
					4,
					5,
					6,
					7
				] : [1, 9];
				for (let e of i) n[e] > 0 && r++;
			}
			return r >= 9;
		}
		static allow_no_daopai(e, t, r) {
			return r > 0 || t._zimo || !e.ノーテン宣言あり || t.lizhi ? !1 : n.Util.xiangting(t) == 0 && n.Util.tingpai(t).length > 0;
		}
	};
})), pe = /* @__PURE__ */ D(((e, t) => {
	var n = {
		Shoupai: k(),
		He: A(),
		Game: fe(),
		Board: le(),
		Util: Object.assign(ue(), de())
	};
	t.exports = class {
		constructor() {
			this._model = new n.Board();
		}
		action(e, t) {
			this._callback = t, e.kaiju ? this.kaiju(e.kaiju) : e.qipai ? this.qipai(e.qipai) : e.zimo ? this.zimo(e.zimo) : e.dapai ? this.dapai(e.dapai) : e.fulou ? this.fulou(e.fulou) : e.gang ? this.gang(e.gang) : e.gangzimo ? this.zimo(e.gangzimo, !0) : e.kaigang ? this.kaigang(e.kaigang) : e.hule ? this.hule(e.hule) : e.pingju ? this.pingju(e.pingju) : e.jieju && this.jieju(e.jieju);
		}
		get shoupai() {
			return this._model.shoupai[this._menfeng];
		}
		get he() {
			return this._model.he[this._menfeng];
		}
		get shan() {
			return this._model.shan;
		}
		get hulepai() {
			return n.Util.xiangting(this.shoupai) == 0 && n.Util.tingpai(this.shoupai) || [];
		}
		get model() {
			return this._model;
		}
		set view(e) {
			this._view = e;
		}
		get view() {
			return this._view;
		}
		kaiju(e) {
			this._id = e.id, this._rule = e.rule, this._model.kaiju(e), this._view && this._view.kaiju(e.id), this._callback && this.action_kaiju(e);
		}
		qipai(e) {
			this._model.qipai(e), this._menfeng = this._model.menfeng(this._id), this._diyizimo = !0, this._n_gang = 0, this._neng_rong = !0, this._view && this._view.redraw(), this._callback && this.action_qipai(e);
		}
		zimo(e, t) {
			this._model.zimo(e), t && this._n_gang++, this._view && (t ? this._view.update({ gangzimo: e }) : this._view.update({ zimo: e })), this._callback && this.action_zimo(e, t);
		}
		dapai(e) {
			if (e.l == this._menfeng && (this.shoupai.lizhi || (this._neng_rong = !0)), this._model.dapai(e), this._view && this._view.update({ dapai: e }), this._callback && this.action_dapai(e), e.l == this._menfeng) this._diyizimo = !1, this.hulepai.find((e) => this.he.find(e)) && (this._neng_rong = !1);
			else {
				let t = e.p[0], n = +e.p[1] || 5;
				this.hulepai.find((e) => e == t + n) && (this._neng_rong = !1);
			}
		}
		fulou(e) {
			this._model.fulou(e), this._view && this._view.update({ fulou: e }), this._callback && this.action_fulou(e), this._diyizimo = !1;
		}
		gang(e) {
			if (this._model.gang(e), this._view && this._view.update({ gang: e }), this._callback && this.action_gang(e), this._diyizimo = !1, e.l != this._menfeng && !e.m.match(/^[mpsz]\d{4}$/)) {
				let t = e.m[0], n = +e.m.slice(-1) || 5;
				this.hulepai.find((e) => e == t + n) && (this._neng_rong = !1);
			}
		}
		kaigang(e) {
			this._model.kaigang(e), this._view && this._view.update({ kaigang: e });
		}
		hule(e) {
			this._model.hule(e), this._view && this._view.update({ hule: e }), this._callback && this.action_hule(e);
		}
		pingju(e) {
			this._model.pingju(e), this._view && this._view.update({ pingju: e }), this._callback && this.action_pingju(e);
		}
		jieju(e) {
			this._model.jieju(e), this._paipu = e, this._view && this._view.summary(e), this._callback && this.action_jieju(e);
		}
		get_dapai(e) {
			return n.Game.get_dapai(this._rule, e);
		}
		get_chi_mianzi(e, t) {
			return n.Game.get_chi_mianzi(this._rule, e, t, this.shan.paishu);
		}
		get_peng_mianzi(e, t) {
			return n.Game.get_peng_mianzi(this._rule, e, t, this.shan.paishu);
		}
		get_gang_mianzi(e, t) {
			return n.Game.get_gang_mianzi(this._rule, e, t, this.shan.paishu, this._n_gang);
		}
		allow_lizhi(e, t) {
			return n.Game.allow_lizhi(this._rule, e, t, this.shan.paishu, this._model.defen[this._id]);
		}
		allow_hule(e, t, r) {
			return r = r || e.lizhi || this.shan.paishu == 0, n.Game.allow_hule(this._rule, e, t, this._model.zhuangfeng, this._menfeng, r, this._neng_rong);
		}
		allow_pingju(e) {
			return n.Game.allow_pingju(this._rule, e, this._diyizimo);
		}
		allow_no_daopai(e) {
			return n.Game.allow_no_daopai(this._rule, e, this.shan.paishu);
		}
	};
})), j = /* @__PURE__ */ D(((e, t) => {
	t.exports = {
		rule: se(),
		Shoupai: k(),
		Shan: ce(),
		He: A(),
		Board: le(),
		Game: fe(),
		Player: pe(),
		Util: Object.assign(ue(), de())
	};
})), me = /* @__PURE__ */ D(((e, t) => {
	var n = j(), r = class {
		constructor(e, t) {
			this._paishu = {}, this._sum_paishu = 0;
			for (let t of [
				"m",
				"p",
				"s",
				"z"
			]) for (let n = 0; n < e[t].length; n++) (t != "z" || n != 0) && (this._paishu[t + n] = n == 5 ? e[t][n] - e[t][0] : e[t][n], this._sum_paishu += this._paishu[t + n]);
			this._n_zimo = t;
		}
		val(e, t) {
			return t ? this._paishu[e.slice(0, 2)] : this._n_zimo > 0 ? this._paishu[e.slice(0, 2)] * this._n_zimo / this._sum_paishu : 0;
		}
		pop(e) {
			return this._paishu[e.slice(0, 2)]--, this._sum_paishu--, this._n_zimo -= 4, this;
		}
		push(e) {
			return this._paishu[e.slice(0, 2)]++, this._sum_paishu++, this._n_zimo += 4, this;
		}
	};
	t.exports = class {
		constructor(e) {
			this._paishu = {
				m: [
					e.m,
					4,
					4,
					4,
					4,
					4,
					4,
					4,
					4,
					4
				],
				p: [
					e.p,
					4,
					4,
					4,
					4,
					4,
					4,
					4,
					4,
					4
				],
				s: [
					e.s,
					4,
					4,
					4,
					4,
					4,
					4,
					4,
					4,
					4
				],
				z: [
					0,
					4,
					4,
					4,
					4,
					4,
					4,
					4
				]
			}, this._zhuangfeng = 0, this._menfeng = 0, this._baopai = [], this._dapai = [
				{},
				{},
				{},
				{}
			], this._lizhi = [], this._n_zimo = 70;
		}
		decrease(e) {
			this._paishu[e[0]][e[1]]--, e[1] == 0 && this._paishu[e[0]][5]--;
		}
		qipai(e, t) {
			this._zhuangfeng = e.zhuangfeng, this._menfeng = t, this._baopai = [e.baopai], this.decrease(e.baopai);
			let n = e.shoupai[t];
			for (let e of n.match(/[mpsz]\d[\d\+\=\-]*/g) || []) {
				let t = e[0];
				for (let n of e.match(/\d/g)) this.decrease(t + n);
			}
		}
		zimo(e) {
			e.l == this._menfeng && this.decrease(e.p), this._n_zimo--;
		}
		dapai(e) {
			e.l != this._menfeng && (this.decrease(e.p), e.p.slice(-1) == "*" && (this._lizhi[e.l] = !0));
			let t = e.p[0] + (+e.p[1] || 5);
			this._dapai[e.l][t] = !0;
			for (let e = 0; e < 4; e++) this._lizhi[e] && (this._dapai[e][t] = !0);
		}
		fulou(e) {
			if (e.l != this._menfeng) {
				let t = e.m[0];
				for (let n of e.m.match(/\d(?![\+\=\-])/g)) this.decrease(t + n);
			}
		}
		gang(e) {
			if (e.l != this._menfeng) {
				if (e.m.match(/^[mpsz]\d{4}$/)) {
					let t = e.m[0];
					for (let n of e.m.match(/\d/g)) this.decrease(t + n);
				} else {
					let t = e.m[0], n = e.m.slice(-1);
					this.decrease(t + n);
				}
			}
		}
		kaigang(e) {
			this._baopai.push(e.baopai), this.decrease(e.baopai);
		}
		get_paishu() {
			return new r(this._paishu, this._n_zimo);
		}
		paijia(e) {
			let t = (e, t) => {
				if (t < 1 || 9 < t) return 0;
				let r = 1;
				for (let i of this._baopai) e + t == n.Shan.zhenbaopai(i) && (r *= 2);
				return r;
			}, r = 0, i = e[0], a = +e[1] || 5, o = Math.min, s = Math.max, c = this._paishu[i];
			if (i == "z") r = e[1] == "0" ? 0 : c[a] * t(i, a), a == this._zhuangfeng + 1 && (r *= 2), a == this._menfeng + 1 && (r *= 2), 5 <= a && a <= 7 && (r *= 2);
			else {
				let n = 1 <= a - 2 ? o(c[a - 2], c[a - 1]) : 0, l = 1 <= a - 1 && a + 1 <= 9 ? o(c[a - 1], c[a + 1]) : 0, u = a + 2 <= 9 ? o(c[a + 1], c[a + 2]) : 0, d = [
					n,
					s(n, l),
					c[a],
					s(l, u),
					u
				];
				r = d[0] * t(i, a - 2) + d[1] * t(i, a - 1) + d[2] * t(i, a) + d[3] * t(i, a + 1) + d[4] * t(i, a + 2), r += c[0] ? a == 7 ? o(c[0], d[0]) * t(i, a - 2) : a == 6 ? o(c[0], d[1]) * t(i, a - 1) : a == 5 ? o(c[0], d[2]) * t(i, a) : a == 4 ? o(c[0], d[3]) * t(i, a + 1) : a == 3 ? o(c[0], d[4]) * t(i, a + 2) : 0 : 0, e[1] == "0" && (r *= 2);
			}
			return r *= t(i, a), r;
		}
		make_paijia(e) {
			let t = {};
			for (let n of [
				"m",
				"p",
				"s",
				"z"
			]) t[n] = e._bingpai[n].slice(1).reduce((e, t) => e + t);
			let n = e._bingpai.z.slice(1, 5).reduce((e, t) => e + t), r = e._bingpai.z.slice(5).reduce((e, t) => e + t);
			for (let i of e._fulou) t[i[0]] += 3, i.match(/^z[1234]/) && (n += 3), i.match(/^z[567]/) && (r += 3);
			let i = {};
			return (e) => i[e] ?? (i[e] = this.paijia(e) * (e.match(/^z[1234]/) && n >= 9 || e.match(/^z[567]/) && r >= 6 ? 8 : e[0] == "z" && Math.max(...[
				"m",
				"p",
				"s"
			].map((e) => t[e])) + t.z >= 10 ? 4 : t[e[0]] + t.z >= 10 ? 2 : 1));
		}
		suan_weixian(e, t, n = 1) {
			let r = e[0], i = +e[1] || 5, a = 0;
			if (this._dapai[t][r + i]) return a;
			let o = this._paishu[r];
			return a += o[i] - +!n == 3 ? r == "z" ? 8 : 3 : o[i] - +!n == 2 ? 3 : +(o[i] - +!n == 1), r == "z" || (a += i - 2 < 1 || Math.min(o[i - 2], o[i - 1]) == 0 ? 0 : i - 2 == 1 ? 3 : this._dapai[t][r + (i - 3)] ? 0 : 10, a += i - 1 < 1 || i + 1 > 9 || Math.min(o[i - 1], o[i + 1]) == 0 ? 0 : 3, a += i + 2 > 9 || Math.min(o[i + 1], o[i + 2]) == 0 ? 0 : i + 2 == 9 ? 3 : this._dapai[t][r + (i + 3)] ? 0 : 10), a;
		}
		suan_weixian_all(e) {
			let t;
			for (let n = 0; n < 4; n++) {
				if (!this._lizhi[n]) continue;
				t ||= {};
				let r = {}, i = 0;
				for (let t of [
					"m",
					"p",
					"s",
					"z"
				]) for (let a = 1; a < this._paishu[t].length; a++) r[t + a] = this.suan_weixian(t + a, n, e[t][a]), i += r[t + a];
				for (let e of Object.keys(r)) r[e] = r[e] / (i || 1) * 100 * (n == 0 ? 1.5 : 1), t[e] || (t[e] = 0), t[e] = Math.max(t[e], r[e]);
			}
			if (t) return (e) => t[e[0] + (+e[1] || 5)];
		}
	};
})), he = /* @__PURE__ */ D(((e, t) => {
	var n = j(), r = me(), i = [
		8,
		32,
		64
	];
	function a(e) {
		let t = [];
		for (let n of e) n[0] != "z" && n[1] == "5" && t.push(n.replace(/5/, "0")), t.push(n);
		return t;
	}
	t.exports = class extends n.Player {
		qipai(e) {
			this._defen_cache = {}, this._eval_cache = {}, this._suanpai = new r(this._rule.赤牌), this._suanpai.qipai(e, (this._id + 4 - this._model.qijia + 4 - e.jushu) % 4), super.qipai(e);
		}
		zimo(e, t) {
			e.l == this._menfeng && (this._eval_cache = {}), this._suanpai.zimo(e), super.zimo(e, t);
		}
		dapai(e) {
			e.l != this._menfeng && (this._eval_cache = {}), this._suanpai.dapai(e), super.dapai(e);
		}
		fulou(e) {
			this._suanpai.fulou(e), super.fulou(e);
		}
		gang(e) {
			this._suanpai.gang(e), super.gang(e);
		}
		kaigang(e) {
			this._defen_cache = {}, this._eval_cache = {}, this._suanpai.kaigang(e), super.kaigang(e);
		}
		action_kaiju(e) {
			this._callback();
		}
		action_qipai(e) {
			this._callback();
		}
		action_zimo(e, t) {
			if (e.l != this._menfeng) return this._callback();
			let n;
			this.select_hule(null, t) ? this._callback({ hule: "-" }) : this.select_pingju() ? this._callback({ daopai: "-" }) : (n = this.select_gang()) ? this._callback({ gang: n }) : this._callback({ dapai: this.select_dapai() });
		}
		action_dapai(e) {
			if (e.l == this._menfeng) {
				this.select_daopai() ? this._callback({ daopai: "-" }) : this._callback();
				return;
			}
			let t;
			this.select_hule(e) ? this._callback({ hule: "-" }) : (t = this.select_fulou(e)) ? this._callback({ fulou: t }) : this.select_daopai() ? this._callback({ daopai: "-" }) : this._callback();
		}
		action_fulou(e) {
			if (e.l != this._menfeng || e.m.match(/^[mpsz]\d{4}/)) return this._callback();
			this._callback({ dapai: this.select_dapai() });
		}
		action_gang(e) {
			if (e.l == this._menfeng) return this._callback();
			this.select_hule(e, !0) ? this._callback({ hule: "-" }) : this._callback();
		}
		action_hule(e) {
			this._callback();
		}
		action_pingju(e) {
			this._callback();
		}
		action_jieju(e) {
			this._callback();
		}
		select_hule(e, t, n) {
			let r;
			if (e) {
				if (e.m && e.m.match(/^[mpsz]\d{4}$/)) return !1;
				let t = [
					"",
					"+",
					"=",
					"-"
				][(4 + this._model.lunban - this._menfeng) % 4];
				r = e.m ? e.m[0] + e.m.slice(-1) + t : e.p.slice(0, 2) + t;
			}
			let i = this.allow_hule(this.shoupai, r, t);
			if (n && i) {
				let e = this.shoupai.clone();
				r && e.zimo(r), n.push({
					m: "",
					n_xiangting: -1,
					ev: this.get_defen(this.shoupai, r),
					shoupai: e.toString()
				});
			}
			return i;
		}
		select_pingju() {
			return n.Util.xiangting(this.shoupai) < 4 ? !1 : this.allow_pingju(this.shoupai);
		}
		select_fulou(e, t) {
			let r = n.Util.xiangting(this.shoupai);
			if (this._model.shoupai.find((e) => e.lizhi) && r >= 3) return;
			let i = [
				"",
				"+",
				"=",
				"-"
			][(4 + this._model.lunban - this._menfeng) % 4], a = e.p.slice(0, 2) + i;
			if (r < 3) {
				let e = this.get_gang_mianzi(this.shoupai, a).concat(this.get_peng_mianzi(this.shoupai, a)).concat(this.get_chi_mianzi(this.shoupai, a));
				if (!e.length) return;
				let i, o = this._suanpai.get_paishu(), s = this.eval_shoupai(this.shoupai, o, "");
				t && t.push({
					m: "",
					n_xiangting: r,
					ev: s,
					shoupai: this.shoupai.toString()
				});
				for (let r of e) {
					let e = this.shoupai.clone().fulou(r), a = n.Util.xiangting(e);
					if (a >= 3) continue;
					let c = this.eval_shoupai(e, o);
					t && c > 0 && t.push({
						m: r,
						n_xiangting: a,
						ev: c,
						shoupai: e.toString()
					}), this._model.shoupai.find((e) => e.lizhi) && (a > 0 && c < 750 || a == 0 && c < 250) || c - s > 1e-7 && (s = c, i = r);
				}
				return i;
			}
			{
				let e = this.get_peng_mianzi(this.shoupai, a).concat(this.get_chi_mianzi(this.shoupai, a));
				if (!e.length) return;
				r = this.xiangting(this.shoupai);
				let i;
				if (t) {
					i = this._suanpai.get_paishu();
					let e = this.eval_shoupai(this.shoupai, i), a = n.Util.tingpai(this.shoupai).map((e) => this._suanpai._paishu[e[0]][e[1]]).reduce((e, t) => e + t, 0);
					t.push({
						m: "",
						n_xiangting: r,
						ev: e,
						n_tingpai: a,
						shoupai: this.shoupai.toString()
					});
				}
				for (let n of e) {
					let e = this.shoupai.clone().fulou(n), i = this.xiangting(e);
					if (!(i >= r)) return t && t.push({
						m: n,
						n_xiangting: i,
						shoupai: e.toString()
					}), n;
				}
			}
		}
		select_gang(e) {
			let t = n.Util.xiangting(this.shoupai);
			if (this._model.shoupai.find((e) => e.lizhi) && t > 0) return;
			let r = this._suanpai.get_paishu();
			if (t < 3) {
				let i, a = this.eval_shoupai(this.shoupai, r);
				for (let o of this.get_gang_mianzi(this.shoupai)) {
					let s = this.shoupai.clone().gang(o);
					if (n.Util.xiangting(s) >= 3) continue;
					let c = this.eval_shoupai(s, r);
					if (e) {
						let r = o.match(/\d{4}$/) ? o.slice(0, 2) : o[0] + o.slice(-1), i = n.Util.tingpai(s), a = i.map((e) => this._suanpai._paishu[e[0]][e[1]]).reduce((e, t) => e + t, 0);
						e.push({
							p: r,
							m: o,
							n_xiangting: t,
							ev: c,
							tingpai: i,
							n_tingpai: a
						});
					}
					c - a > -1e-7 && (i = o, a = c);
				}
				return i;
			}
			t = this.xiangting(this.shoupai);
			for (let i of this.get_gang_mianzi(this.shoupai)) {
				let a = this.shoupai.clone().gang(i);
				if (this.xiangting(a) == t) {
					if (e) {
						let o = i.match(/\d{4}$/) ? i.slice(0, 2) : i[0] + i.slice(-1), s = this.eval_shoupai(a, r), c = n.Util.tingpai(a), l = c.map((e) => this._suanpai._paishu[e[0]][e[1]]).reduce((e, t) => e + t, 0);
						e.push({
							p: o,
							m: i,
							n_xiangting: t,
							ev: s,
							tingpai: c,
							n_tingpai: l
						});
					}
					return i;
				}
			}
		}
		select_dapai(e) {
			let t, r = 1e400, i = this._suanpai.suan_weixian_all(this.shoupai._bingpai);
			if (i) for (let e of this.get_dapai(this.shoupai)) i(e) < r && (r = i(e), t = e);
			let a = t, o = -1, s = 0, c = [], l = n.Util.xiangting(this.shoupai), u = this._suanpai.get_paishu(), d = this._suanpai.make_paijia(this.shoupai), f = (e, t) => d(e) - d(t);
			for (let d of this.get_dapai(this.shoupai).reverse().sort(f)) {
				a ||= d;
				let f = this.shoupai.clone().dapai(d);
				if (l > 2 && this.xiangting(f) > l || n.Util.xiangting(f) > l) {
					if (t) continue;
					l < 2 && c.push(d);
					continue;
				}
				let p = this.eval_shoupai(f, u), m = n.Util.tingpai(f), h = m.map((e) => this._suanpai._paishu[e[0]][e[1]]).reduce((e, t) => e + t, 0);
				if (e && (e.map((e) => {
					e.p == d.slice(0, 2) && e.m && (e.weixian = i && i(d));
				}), e.find((e) => e.p == d.slice(0, 2) && !e.m) || e.push({
					p: d.slice(0, 2),
					n_xiangting: l,
					ev: p,
					tingpai: m,
					n_tingpai: h,
					weixian: i && i(d)
				})), i && i(d) > r) {
					if (i(d) >= 13) continue;
					if (l > 2 || l > 0 && p < 80) {
						if (i(d) >= 8 || r < 3.2) continue;
					} else if ((l > 0 && p < 750 || l == 0 && p < 50) && (i(d) >= 8 || r < 3.2 && i(d) >= 3.2)) continue;
				}
				p - o > 1e-7 && (o = p, a = d, s = h * 6);
			}
			let p = o;
			for (let t of c) {
				let r = this.shoupai.clone().dapai(t), i = n.Util.tingpai(r), c = i.map((e) => this._suanpai._paishu[e[0]][e[1]]).reduce((e, t) => e + t, 0);
				if (c < s) continue;
				let d = t[0] + (+t[1] || 5), f = this.eval_backtrack(r, u, d, p * 2);
				e && f > 0 && (e.find((e) => e.p == t.slice(0, 2) && !e.m) || e.push({
					p: t.slice(0, 2),
					n_xiangting: l + 1,
					ev: f,
					tingpai: i,
					n_tingpai: c
				})), f - o > 1e-7 && (o = f, a = t);
			}
			return t && e && a == t && !e.find((e) => e.p == t.slice(0, 2)) && e.push({
				p: t.slice(0, 2),
				n_xiangting: n.Util.xiangting(this.shoupai.clone().dapai(t)),
				weixian: i && i(t)
			}), this.select_lizhi(a) && o >= 350 && (a += "*"), a;
		}
		select_lizhi(e) {
			return this.allow_lizhi(this.shoupai, e);
		}
		select_daopai() {
			return this.allow_no_daopai(this.shoupai);
		}
		xiangting(e) {
			function t(e) {
				return e.menqian ? n.Util.xiangting(e) : 1e400;
			}
			function r(e, t, r, i) {
				let a = 0, o;
				for (let n of [
					t + 1,
					r + 1,
					5,
					6,
					7
				]) {
					e._bingpai.z[n] >= 3 ? a++ : e._bingpai.z[n] == 2 && i._paishu.z[n] && (o = "z" + n + n + n + "+");
					for (let t of e._fulou) t[0] == "z" && t[1] == n && a++;
				}
				if (a) return n.Util.xiangting(e);
				if (o) {
					let t = e.clone();
					return t.fulou(o, !1), t._zimo = null, n.Util.xiangting(t) + 1;
				}
				return 1e400;
			}
			function i(e, t) {
				if (!t.クイタンあり && !e.menqian || e._fulou.find((e) => e.match(/^z|[19]/))) return 1e400;
				let r = e.clone();
				for (let e of [
					"m",
					"p",
					"s"
				]) r._bingpai[e][1] = 0, r._bingpai[e][9] = 0;
				return r._bingpai.z = [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				], n.Util.xiangting(r);
			}
			function a(e) {
				if (e._fulou.map((e) => e.replace(/0/, "5")).find((e) => !e.match(/^[mpsz](\d)\1\1/))) return 1e400;
				let t = e._fulou.length, n = 0;
				for (let r of [
					"m",
					"p",
					"s",
					"z"
				]) {
					let i = e._bingpai[r];
					for (let e = 1; e < i.length; e++) i[e] >= 3 ? t++ : i[e] == 2 && n++;
				}
				return t + n > 5 && (n = 5 - t), 8 - t * 2 - n;
			}
			function o(e, t) {
				let r = RegExp(`^[z${t}]`);
				if (e._fulou.find((e) => !e.match(r))) return 1e400;
				let i = e.clone();
				for (let e of [
					"m",
					"p",
					"s"
				]) e != t && (i._bingpai[e] = [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0
				]);
				return n.Util.xiangting(i);
			}
			return Math.min(t(e), r(e, this._model.zhuangfeng, this._menfeng, this._suanpai), i(e, this._rule), a(e), o(e, "m"), o(e, "p"), o(e, "s"));
		}
		tingpai(e) {
			let t = this.xiangting(e), r = [];
			for (let i of n.Util.tingpai(e, (e) => this.xiangting(e))) {
				if (t > 0) {
					for (let n of this.get_peng_mianzi(e, i + "+")) {
						let a = e.clone().fulou(n);
						if (this.xiangting(a) < t) {
							r.push(i + "+");
							break;
						}
					}
					if (r[r.length - 1] == i + "+") continue;
					for (let n of this.get_chi_mianzi(e, i + "-")) {
						let a = e.clone().fulou(n);
						if (this.xiangting(a) < t) {
							r.push(i + "-");
							break;
						}
					}
					if (r[r.length - 1] == i + "-") continue;
				}
				r.push(i);
			}
			return r;
		}
		get_defen(e, t) {
			let r = e.toString();
			if (t && (r = r.replace(/^([^\*\,]*)(.*)$/, `$1${t}$2`)), this._defen_cache[r] != null) return this._defen_cache[r];
			let i = {
				rule: this._rule,
				zhuangfeng: this._model.zhuangfeng,
				menfeng: this._menfeng,
				hupai: { lizhi: e.menqian },
				baopai: this.shan.baopai,
				jicun: {
					changbang: 0,
					lizhibang: 0
				}
			}, a = n.Util.hule(e, t, i);
			return this._defen_cache[r] = a.defen, a.defen;
		}
		eval_shoupai(e, t, r) {
			let o = e.toString() + (r == null ? "" : `:${r}`);
			if (this._eval_cache[o] != null) return this._eval_cache[o];
			let s = 0, c = n.Util.xiangting(e);
			if (c == -1) s = this.get_defen(e);
			else if (e._zimo) for (let i of this.get_dapai(e)) {
				let a = e.clone().dapai(i);
				if (n.Util.xiangting(a) > c) continue;
				let o = this.eval_shoupai(a, t, r);
				o > s && (s = o);
			}
			else if (c < 3) {
				for (let i of a(n.Util.tingpai(e))) {
					if (i == r) {
						s = 0;
						break;
					}
					if (t.val(i) == 0) continue;
					let n = e.clone().zimo(i);
					t.pop(i);
					let a = this.eval_shoupai(n, t, r);
					r || c > 0 && (a += this.eval_fulou(e, i, t, r)), t.push(i), s += a * t.val(i);
				}
				s /= i[c];
			} else for (let n of a(this.tingpai(e))) t.val(n, 1) != 0 && (s += t.val(n, 1) * (n[2] == "+" ? 4 : n[2] == "-" ? 2 : 1));
			return this._eval_cache[o] = s, s;
		}
		eval_backtrack(e, t, r, o) {
			let s = n.Util.xiangting(e), c = 0;
			for (let i of a(n.Util.tingpai(e))) {
				if (i.replace(/0/, "5") == r || t.val(i) == 0) continue;
				let n = e.clone().zimo(i);
				t.pop(i);
				let a = this.eval_shoupai(n, t, r);
				t.push(i), a - o > 1e-7 && (c += a * t.val(i));
			}
			return c / i[s];
		}
		eval_fulou(e, t, r, i) {
			let a = n.Util.xiangting(e), o = 0;
			for (let s of this.get_peng_mianzi(e, t + "+")) {
				let t = e.clone().fulou(s);
				n.Util.xiangting(t) >= a || (o = Math.max(this.eval_shoupai(t, r, i), o));
			}
			let s = 0;
			for (let o of this.get_chi_mianzi(e, t + "-")) {
				let t = e.clone().fulou(o);
				n.Util.xiangting(t) >= a || (s = Math.max(this.eval_shoupai(t, r, i), s));
			}
			return o > s ? o * 3 : o * 2 + s;
		}
	};
})), ge = /* @__PURE__ */ D(((e, t) => {
	var n = j();
	function r(e, t, r) {
		let i = [], a = [];
		for (let r = 0; r < 4; r++) {
			let o = (t + r) % 4;
			a[o] = (e[r] || "").split(/,/), i[o] = a[o].shift().match(/[mpsz]\d[_\*\+\=\-\^]*/g) || [], a[o] = a[o].map((e) => n.Shoupai.valid_mianzi(e)).filter((e) => e);
		}
		a[t] = r.split(/,/).slice(1);
		for (let e = 0; e < 4; e++) for (let t of a[e].reverse()) {
			if (t.match(/[mpsz]\d{3}[\+\=\-]\d$/)) {
				let n = t[0] + t[5] + "^", r = i[e].lastIndexOf(n);
				r >= 0 && (i[e][r] = `^,${t}`, t = t.slice(0, 5));
			}
			let n = {
				"+": 1,
				"=": 2,
				"-": 3
			}[t.match(/[\+\=\-]/)] || 0;
			if (n) {
				let r = t[0] + t.match(/\d[\+\=\-]/), a = i[(e + n) % 4].map((e) => e.replace(/[_\*]/, "")).lastIndexOf(r);
				a < 0 ? i[(e + n) % 4].unshift(`${r},${t}`) : i[(e + n) % 4][a] += `,${t}`;
			} else {
				let n = t[0] + t[1] + "^", r = i[e].lastIndexOf(n);
				r < 0 ? i[e].unshift(`^,${t}`) : i[e][r] = `^,${t}`;
			}
		}
		return i;
	}
	function i(e, t, i, a, o) {
		let s = r(t, i, a), c = [
			"",
			"",
			"",
			""
		], l = 0, u, d;
		for (; s.find((e) => e && e.length) || d;) {
			if (!s[l].length || u && s[l][0][0] == "^") {
				u ? (e.model.shoupai[l]._bingpai._--, u = null) : e.shan.paishu--, d &&= (s[l].unshift(`^,${d}`), null), l = (l + 1) % 4;
				continue;
			}
			let t = e.model.player_id[l], [n, r] = s[l].shift().split(/,/);
			if (n == "^") l == i ? e.shan.paishu-- : (e.zimo({
				l,
				m: "_"
			}), e.gang({
				l,
				m: r
			})), c[t] += r[0] + (r[5] || r[1]) + "^";
			else if (n = n.replace(/[\+\=\-\^]$/, ""), u ? l == i && (e._suanpai._paishu[n[0]][n[1]]--, n[1] == 0 && e._suanpai._paishu[n[0]][5]--) : e.zimo({
				l,
				p: n
			}), e.dapai({
				l,
				p: n
			}), c[t] += n, d &&= (s[l].unshift(`^,${d}`), null), r) {
				let a = {
					"+": 1,
					"=": 2,
					"-": 3
				}[r.match(/[\+\=\-]/)];
				l = (l + 4 - a) % 4, r.match(/[mpsz]\d{3}[\+\=\-]\d$/) && (d = r, r = r.slice(0, 5)), l == i ? (e.model.he[e.model.lunban].fulou(r), e.shoupai._bingpai._++, e._suanpai._paishu[n[0]][n[1]]++, n[1] == 0 && e._suanpai._paishu[n[0]][5]++) : e.fulou({
					l,
					m: r
				}), c[t] += r.match(/[\+\=\-]/), r.length == 5 && (u = r);
			} else l = (l + 1) % 4, u = null;
		}
		e.shoupai.fromString(a);
		for (let r = 1; r < 4; r++) {
			let a = (i + r) % 4, s = (t[r] || "").split(/,/).slice(1).map((e) => n.Shoupai.valid_mianzi(e)).filter((e) => e);
			c[r] = [c[r], ...s].join(","), o && (e.model.shoupai[a]._fulou = s);
		}
		return c;
	}
	t.exports = function(e, t, r, a) {
		let { paistr: o, zhuangfeng: s, menfeng: c, baopai: l, hongpai: u, xun: d } = t;
		l = l.filter((e) => n.Shoupai.valid_pai(e));
		let f = u ? n.rule({ 赤牌: {
			m: 1,
			p: 1,
			s: 1
		} }) : n.rule({ 赤牌: {
			m: 0,
			p: 0,
			s: 0
		} });
		e.kaiju({
			id: 0,
			rule: f,
			qijia: 0
		});
		let p = {
			zhuangfeng: s,
			jushu: [
				0,
				3,
				2,
				1
			][c],
			changbang: 0,
			lizhibang: 0,
			defen: [
				25e3,
				25e3,
				25e3,
				25e3
			],
			baopai: l.shift(),
			shoupai: [
				"",
				"",
				"",
				""
			]
		};
		p.shoupai[c] = o, e.qipai(p), e.shoupai.get_dapai() && e.model.shan.paishu--;
		let m;
		for (r ? m = i(e, r, c, o, a) : d && (e.shan.paishu -= (d - 1) * 4 + c); l.length;) e.kaigang({ baopai: l.shift() });
		return e._suanpai._n_zimo && (e._suanpai._n_zimo = e.shan.paishu), m;
	};
})), _e = /* @__PURE__ */ D(((e, t) => {
	var n = he();
	n.minipaipu = ge(), t.exports = n;
})), M = /* @__PURE__ */ oe(j(), 1), ve = /* @__PURE__ */ oe(_e(), 1), ye = [
	0,
	1,
	2,
	3
], be = [
	"自家",
	"下家",
	"对家",
	"上家"
], N = [
	"东",
	"南",
	"西",
	"北"
], xe = [
	"",
	"一",
	"二",
	"三",
	"四",
	"五",
	"六",
	"七",
	"八",
	"九"
], Se = {
	東: "东",
	南: "南",
	西: "西",
	北: "北"
}, Ce = {
	立直: "立直",
	ダブル立直: "两立直",
	一発: "一发",
	海底摸月: "海底摸月",
	河底撈魚: "河底捞鱼",
	嶺上開花: "岭上开花",
	槍槓: "抢杠",
	天和: "天和",
	地和: "地和",
	門前清自摸和: "门前清自摸和",
	"翻牌 白": "役牌 白",
	"翻牌 發": "役牌 发",
	"翻牌 中": "役牌 中",
	平和: "平和",
	断幺九: "断幺九",
	一盃口: "一杯口",
	三色同順: "三色同顺",
	一気通貫: "一气通贯",
	混全帯幺九: "混全带幺九",
	七対子: "七对子",
	対々和: "对对和",
	三暗刻: "三暗刻",
	三槓子: "三杠子",
	三色同刻: "三色同刻",
	混老頭: "混老头",
	小三元: "小三元",
	混一色: "混一色",
	純全帯幺九: "纯全带幺九",
	二盃口: "二杯口",
	清一色: "清一色",
	国士無双十三面: "国士无双十三面",
	国士無双: "国士无双",
	四暗刻単騎: "四暗刻单骑",
	四暗刻: "四暗刻",
	大三元: "大三元",
	大四喜: "大四喜",
	小四喜: "小四喜",
	字一色: "字一色",
	緑一色: "绿一色",
	清老頭: "清老头",
	四槓子: "四杠子",
	純正九蓮宝燈: "纯正九莲宝灯",
	九蓮宝燈: "九莲宝灯",
	ドラ: "宝牌",
	赤ドラ: "赤宝牌",
	裏ドラ: "里宝牌"
}, we = {
	荒牌平局: "荒牌流局",
	流し満貫: "流局满贯",
	九種九牌: "九种九牌",
	四家立直: "四家立直",
	四風連打: "四风连打",
	四開槓: "四杠散了",
	三家和: "三家和"
};
function Te(e) {
	let t = Ce[e];
	if (t) return t;
	let n = /^(場風|自風) (.)$/.exec(e);
	return n ? `${n[1] === "場風" ? "场风" : "自风"} ${Se[n[2] ?? ""] ?? n[2]}` : e;
}
function Ee(e) {
	return we[e] ?? e;
}
function De(e, t) {
	return `${N[e % 4]}${xe[t % 4 + 1]}局`;
}
// src/modules/mahjong/engine.ts
function Oe(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function ke(e, t) {
	let n = e.赤牌 ?? {}, r = [];
	for (let e of [
		"m",
		"p",
		"s",
		"z"
	]) for (let t = 1; t <= (e === "z" ? 7 : 9); t++) for (let i = 0; i < 4; i++) r.push(t === 5 && i < (n[e] ?? 0) ? `${e}0` : `${e}${t}`);
	for (let e = r.length - 1; e > 0; e--) {
		let n = Math.floor(t() * (e + 1)), i = r[e];
		r[e] = r[n], r[n] = i;
	}
	return r;
}
var Ae = class extends M.default.Shan {
	constructor(e, t) {
		super(e), this._pai = t, this._baopai = [t[4]], this._fubaopai = e.裏ドラあり ? [t[9]] : null;
	}
}, je = {
	"+": 1,
	"=": 2,
	"-": 3
}, P = (e) => (e % 4 + 4) % 4;
function F(e, t) {
	let n = e[0] ?? "", r = [], i = null;
	for (let t of e.slice(1).matchAll(/(\d)([+=-]?)/g)) {
		let e = !!t[2];
		e && (i = t[2]), r.push({
			tile: n + t[1],
			sideways: e
		});
	}
	let a = e.replace(/0/g, "5").match(/\d/g) ?? [], o = a.every((e) => e === a[0]), s;
	return o ? a.length === 3 ? s = "pon" : i ? /[+=-]\d$/.test(e) ? (s = "kakan", r[r.length - 1].sideways = !0) : s = "minkan" : s = "ankan" : s = "chi", {
		kind: s,
		code: e,
		tiles: r,
		from: i ? P(t + (je[i] ?? 0)) : null
	};
}
function Me(e) {
	return {
		tile: e.slice(0, 2),
		tsumogiri: e.includes("_"),
		riichi: e.includes("*"),
		called: /[+=-]$/.test(e)
	};
}
function Ne(e) {
	let t = e._zimo && e._zimo.length <= 2 ? e._zimo : null, n = [];
	for (let r of [
		"m",
		"p",
		"s",
		"z"
	]) {
		let i = e._bingpai[r], a = r === "z" ? 0 : i[0] ?? 0;
		for (let e = 1; e < i.length; e++) {
			let o = i[e] ?? 0;
			t === `${r}${e}` && o--, e === 5 && t === `${r}0` && (o--, a--);
			for (let t = 0; t < o; t++) e === 5 && a > 0 ? (n.push(`${r}0`), a--) : n.push(`${r}${e}`);
		}
	}
	return [n, t];
}
function Pe(e) {
	let t = e._bingpai, n = t._;
	for (let e of [
		"m",
		"p",
		"s",
		"z"
	]) t[e].forEach((e, t) => {
		t > 0 && (n += e);
	});
	return n;
}
function Fe(e) {
	switch (e.type) {
		case "discard": return `discard:${e.tile}${e.riichi ? "*" : ""}`;
		case "kan":
		case "chi":
		case "pon":
		case "minkan": return `${e.type}:${e.meld}`;
		default: return e.type;
	}
}
function Ie(e) {
	switch (e.type) {
		case "discard": return { dapai: e.tile + (e.riichi ? "*" : "") };
		case "tsumo":
		case "ron": return { hule: "-" };
		case "kyuushu": return { daopai: "-" };
		case "kan": return { gang: e.meld };
		case "chi":
		case "pon":
		case "minkan": return { fulou: e.meld };
		default: return;
	}
}
var Le = class extends M.default.Player {
	game;
	pending = null;
	events = [];
	hands = [];
	final = null;
	hand = null;
	handIndex = 0;
	get seat() {
		return this.game.model.player_id.indexOf(0);
	}
	idOf(e) {
		return P(this.game.model.player_id[e] ?? 0);
	}
	wait(e, t) {
		let n = this._callback;
		this.pending = {
			kind: e,
			choices: t,
			reply: (e) => n?.(e)
		};
	}
	action(e, t) {
		this.record(e), super.action(e, t);
	}
	record(e) {
		if (e.zimo || e.gangzimo) {
			let t = e.zimo ?? e.gangzimo;
			this.events.push({
				type: "draw",
				player: this.idOf(t.l),
				tile: t.p || null,
				rinshan: !!e.gangzimo
			});
		} else if (e.dapai) {
			let t = e.dapai;
			this.events.push({
				type: "discard",
				player: this.idOf(t.l),
				tile: t.p.slice(0, 2),
				tsumogiri: t.p.includes("_"),
				riichi: t.p.includes("*")
			});
		} else if (e.fulou) {
			let t = e.fulou;
			this.events.push({
				type: "call",
				player: this.idOf(t.l),
				meld: F(t.m, this.idOf(t.l))
			});
		} else if (e.gang) {
			let t = e.gang;
			this.events.push({
				type: "kan",
				player: this.idOf(t.l),
				meld: F(t.m, this.idOf(t.l))
			});
		} else e.kaigang && this.events.push({
			type: "dora",
			indicator: e.kaigang.baopai
		});
	}
	action_kaiju() {
		this._callback?.();
	}
	action_qipai(e) {
		let t = this.idOf(0);
		this.hand = {
			index: this.handIndex++,
			zhuangfeng: e.zhuangfeng,
			jushu: e.jushu,
			changbang: e.changbang,
			lizhibang: e.lizhibang,
			dealer: t
		}, this.events.push({
			type: "deal",
			index: this.hand.index,
			round: De(e.zhuangfeng, e.jushu),
			dealer: t,
			changbang: e.changbang,
			lizhibang: e.lizhibang,
			dora: e.baopai
		}), this._callback?.();
	}
	action_zimo(e) {
		if (e.l !== this._menfeng) return this._callback?.();
		let t = this.game, n = [];
		t.allow_hule() && n.push({ type: "tsumo" });
		let r = t.allow_lizhi();
		if (Array.isArray(r)) for (let e of r) n.push({
			type: "discard",
			tile: e,
			riichi: !0
		});
		for (let e of t.get_dapai()) n.push({
			type: "discard",
			tile: e
		});
		for (let e of t.get_gang_mianzi() ?? []) n.push({
			type: "kan",
			meld: e
		});
		t.allow_pingju() && n.push({ type: "kyuushu" }), this.wait("turn", n);
	}
	action_dapai(e) {
		if (e.l === this._menfeng) return this._callback?.();
		let t = this.game, n = this.seat, r = [];
		t.allow_hule(n) && r.push({ type: "ron" });
		for (let e of t.get_peng_mianzi(n) ?? []) r.push({
			type: "pon",
			meld: e
		});
		for (let e of t.get_gang_mianzi(n) ?? []) r.push({
			type: "minkan",
			meld: e
		});
		for (let e of t.get_chi_mianzi(n) ?? []) r.push({
			type: "chi",
			meld: e
		});
		if (!r.length) return this._callback?.();
		r.push({ type: "pass" }), this.wait("react", r);
	}
	action_fulou(e) {
		if (e.l !== this._menfeng || /^[mpsz]\d{4}/.test(e.m)) return this._callback?.();
		this.wait("afterCall", this.game.get_dapai().map((e) => ({
			type: "discard",
			tile: e
		})));
	}
	action_gang(e) {
		if (e.l === this._menfeng || /^[mpsz]\d{4}$/.test(e.m) || !this.game.allow_hule(this.seat)) return this._callback?.();
		this.wait("react", [{ type: "ron" }, { type: "pass" }]);
	}
	action_hule(e) {
		let t = this.game.model, n = this.idOf(e.l), r = t.defen.concat(), i = this.byId(e.fenpei), a = e.hupai.map((e) => {
			let t = typeof e.fanshu == "string" ? e.fanshu.length : 0;
			return {
				name: Te(e.name),
				raw: e.name,
				fan: t ? 0 : Number(e.fanshu),
				yakuman: t
			};
		}), o = {
			...this.handBase(),
			kind: e.baojia == null ? "tsumo" : "ron",
			winner: n,
			loser: e.baojia == null ? null : this.idOf(e.baojia),
			drawName: null,
			tenpai: [],
			yaku: a,
			fan: e.fanshu ?? 0,
			fu: e.fu ?? 0,
			yakuman: e.damanguan ?? 0,
			points: e.defen,
			hand: e.shoupai,
			delta: i,
			scoresBefore: r,
			scoresAfter: r.map((e, t) => e + (i[t] ?? 0))
		};
		this.hands.push(o), this.events.push({
			type: "hule",
			result: o
		}), this.wait("handEnd", [{ type: "next" }]);
	}
	action_pingju(e) {
		let t = this.game.model.defen.concat(), n = this.byId(e.fenpei), r = e.shoupai.flatMap((e, t) => e ? [this.idOf(t)] : []), i = {
			...this.handBase(),
			kind: "draw",
			winner: null,
			loser: null,
			drawName: Ee(e.name),
			tenpai: r,
			yaku: [],
			fan: 0,
			fu: 0,
			yakuman: 0,
			points: 0,
			hand: null,
			delta: n,
			scoresBefore: t,
			scoresAfter: t.map((e, t) => e + (n[t] ?? 0))
		};
		this.hands.push(i), this.events.push({
			type: "pingju",
			result: i
		}), this.wait("handEnd", [{ type: "next" }]);
	}
	action_jieju(e) {
		this.final = {
			scores: e.defen.concat(),
			ranks: e.rank.concat(),
			points: e.point.map(Number),
			hands: this.hands.concat()
		}, this.events.push({
			type: "end",
			final: this.final
		}), this._callback?.();
	}
	handBase() {
		let e = this.hand;
		return {
			index: e.index,
			round: De(e.zhuangfeng, e.jushu),
			zhuangfeng: e.zhuangfeng,
			jushu: e.jushu,
			changbang: e.changbang,
			lizhibang: e.lizhibang,
			dealer: e.dealer
		};
	}
	byId(e) {
		let t = [
			0,
			0,
			0,
			0
		];
		return e.forEach((e, n) => {
			t[this.idOf(n)] = e;
		}), t;
	}
}, Re = 1e5;
function ze(e) {
	return { dealer: e?.dealer === "random" ? "random" : "self" };
}
function Be() {
	return M.default.rule({ 場数: 1 });
}
var Ve = class {
	seed;
	opts;
	choices = [];
	game;
	human;
	constructor(e, t) {
		this.seed = e >>> 0, this.opts = ze(t);
		let n = Oe(this.seed), r = Be();
		this.human = new Le();
		let i = new M.default.Game([
			this.human,
			new ve.default(),
			new ve.default(),
			new ve.default()
		], void 0, r, "ST-GaL");
		this.game = i, this.human.game = i;
		let a = i.qipai.bind(i);
		i.qipai = () => a(new Ae(r, ke(r, n))), i._sync = !0, i.kaiju(this.opts.dealer === "random" ? Math.floor(n() * 4) : 0), this.advance();
	}
	get events() {
		return this.human.events;
	}
	get finished() {
		return this.human.final != null;
	}
	advance() {
		let e = this.game;
		for (let t = 0; t < Re; t++) {
			if (this.human.pending || this.human.final) return;
			switch (e._status) {
				case "kaiju":
					e.reply_kaiju();
					break;
				case "qipai":
					e.reply_qipai();
					break;
				case "zimo":
				case "gangzimo":
					e.reply_zimo();
					break;
				case "dapai":
					e.reply_dapai();
					break;
				case "fulou":
					e.reply_fulou();
					break;
				case "gang":
					e.reply_gang();
					break;
				case "hule":
					e.reply_hule();
					break;
				case "pingju":
					e.reply_pingju();
					break;
				default: throw Error(`麻将引擎停在未知状态：${e._status}`);
			}
		}
		throw Error("麻将引擎推进步数超限");
	}
	pendingChoices() {
		return this.human.pending ? this.human.pending.choices.map((e) => ({ ...e })) : [];
	}
	act(e) {
		let t = this.human.pending;
		if (!t) throw Error(this.finished ? "对局已结束" : "现在不需要玩家决定");
		let n = Fe(e), r = t.choices.find((e) => Fe(e) === n);
		if (!r) throw Error(`不可用的选择：${n}`);
		let i = this.human.events.length;
		return this.human.pending = null, this.choices.push({ ...r }), t.reply(Ie(r)), this.advance(), this.human.events.slice(i);
	}
	view() {
		let e = this.game.model, t = this.human.pending, n = ye.map((t) => {
			let n = e.player_id.indexOf(t), r = e.shoupai[n], i = e.he[n], [a, o] = r && t === 0 ? Ne(r) : [null, null];
			return {
				id: t,
				seatWind: n,
				score: e.defen[t] ?? 0,
				riichi: r?.lizhi ?? !1,
				handCount: r ? Pe(r) : 0,
				hand: a,
				drawn: o,
				melds: (r?._fulou ?? []).map((e) => F(e, t)),
				river: (i?._pai ?? []).map(Me)
			};
		}), r = this.game._dapai, i = e.lunban;
		return {
			phase: this.finished ? "gameEnd" : t?.kind === "handEnd" ? "handEnd" : "playing",
			pending: t?.kind ?? null,
			round: {
				label: De(e.zhuangfeng, e.jushu),
				zhuangfeng: e.zhuangfeng,
				jushu: e.jushu,
				changbang: e.changbang,
				lizhibang: e.lizhibang,
				remaining: e.shan ? e.shan.paishu : 0
			},
			dealer: P(e.player_id[0] ?? 0),
			turn: i >= 0 ? P(e.player_id[i] ?? 0) : null,
			doraIndicators: e.shan ? e.shan.baopai.concat() : [],
			lastDiscard: r && i >= 0 ? {
				player: P(e.player_id[i] ?? 0),
				tile: r.slice(0, 2)
			} : null,
			players: n
		};
	}
	hands() {
		return this.human.hands.concat();
	}
	lastHand() {
		return this.human.hands[this.human.hands.length - 1] ?? null;
	}
	final() {
		return this.human.final;
	}
	save() {
		return {
			seed: this.seed,
			opts: { ...this.opts },
			choices: this.choices.map((e) => ({ ...e }))
		};
	}
};
function He(e, t) {
	return new Ve(e, t);
}
function Ue(e, t, n) {
	let r = new Ve(e, t);
	for (let e of n) r.act(e);
	return r;
}
// src/modules/mahjong/result.ts
var We = (e) => e.replace(/[|[\]【】]/g, " ").trim();
function Ge(e) {
	return e > 0 ? `+${e}` : e < 0 ? `${e}` : "±0";
}
function Ke(e) {
	return e.changbang > 0 ? `${e.round}${e.changbang}本场` : e.round;
}
function qe(e) {
	if (e.kind === "draw") return e.drawName ?? "流局";
	let t = e.winner === 0 ? "" : be[e.winner ?? 0];
	return e.kind === "tsumo" ? `${t}自摸` : `${t}荣和${e.loser == null ? "" : `·${be[e.loser]}放铳`}`;
}
function Je(e) {
	if (e.kind === "draw") return e.drawName === "荒牌流局" ? e.tenpai.includes(0) ? "自家听牌" : "自家未听" : "-";
	let t = e.yaku.map((e) => /宝牌$/.test(e.name) ? `${e.name}${e.fan}` : e.name);
	return t.length ? t.join("·") : "-";
}
function Ye(e) {
	return `[igs-mahjong-result:${[
		Ke(e),
		qe(e),
		Je(e),
		Ge(e.delta[0] ?? 0)
	].map(We).join("|")}]`;
}
function Xe(e) {
	let t = be.map((t, n) => `${t}${e.scores[n] ?? 0}`).join("·");
	return `[igs-mahjong-final:东风战|第${e.ranks[0] ?? 0}位|${t}]`;
}
// src/modules/mahjong/model.ts
var Ze = "ST-GaL-mahjong";
function Qe(e) {
	let t = {}, n = e?.sessions;
	if (n && typeof n == "object") for (let [e, r] of Object.entries(n)) r && Number.isInteger(r.seed) && Array.isArray(r.choices) && (t[e] = {
		version: Number(r.version) || 0,
		seed: r.seed,
		opts: { dealer: r.opts?.dealer === "random" ? "random" : "self" },
		choices: r.choices,
		done: r.done === !0 || void 0,
		note: typeof r.note == "string" ? r.note.slice(0, 40) : void 0
	});
	return { sessions: t };
}
var $e = (e, t) => `${e}:${t}`;
function et(e, t) {
	let n = !1;
	for (let r of Object.keys(e.sessions)) Number(r.split(":")[0]) >= t && (delete e.sessions[r], n = !0);
	return n;
}
var tt = /\[\s*igs\s*-?\s*mahjong-final\s*[:：]([^\]]*)\]/i;
function nt(e, t) {
	for (let n of e) {
		if (n.floor <= t || !n.isUser) continue;
		let e = tt.exec(n.text);
		if (e) return (e[1] ?? "").split(/[|｜]/)[1]?.trim() || "已结束";
	}
	return null;
}
function rt(e, t) {
	let n = t.filter((e) => e.winner === 0 || e.loser === 0 || e.kind === "draw" && e.delta[0] !== 0);
	return [Xe(e), ...n.map(Ye)].join("\n");
}
function it(e, t) {
	return [t || "自家", ...[
		"下家",
		"对家",
		"上家"
	].map((t, n) => e[n]?.trim() || t)];
}
function at() {
	return "[ST-GaL 麻将]\n剧情里角色们坐下来打立直麻将时，可在正文写 [igs-mahjong:对手A|对手B|对手C]（三位对手的名字，按用户的下家、对家、上家顺序），写完停在开局前；牌局由用户亲自打，不要描写牌局过程或结果。\n用户打完会在消息里附 [igs-mahjong-final:东风战|第N位|各家点数] 和自己参与的各局 [igs-mahjong-result:局|和法|役|点数变化]，请据此续写赛后反应。";
}
// src/modules/mahjong/tiles.ts
var ot = "#1c1b22", I = "#cf1f2b", L = "#15804a", R = "#1f4e9e", z = "#fffdf6", B = "#e2a52b", st = {
	[I]: "#8c1119",
	[L]: "#0c5530",
	[R]: "#13336d"
}, ct = "\"Hiragino Mincho ProN\",\"Yu Mincho\",\"Songti SC\",\"STSong\",\"Noto Serif CJK SC\",\"Source Han Serif SC\",\"Noto Serif SC\",serif", lt = [
	"",
	"一",
	"二",
	"三",
	"四",
	"伍",
	"六",
	"七",
	"八",
	"九"
], V = R, H = L, U = I, ut = {
	2: [[
		30,
		22,
		11,
		H
	], [
		30,
		58,
		11,
		V
	]],
	3: [
		[
			15,
			16,
			9,
			V
		],
		[
			30,
			40,
			9,
			U
		],
		[
			45,
			64,
			9,
			H
		]
	],
	4: [
		[
			18,
			22,
			10,
			V
		],
		[
			42,
			22,
			10,
			H
		],
		[
			18,
			58,
			10,
			H
		],
		[
			42,
			58,
			10,
			V
		]
	],
	5: [
		[
			16,
			16,
			9,
			V
		],
		[
			44,
			16,
			9,
			H
		],
		[
			30,
			40,
			9,
			U
		],
		[
			16,
			64,
			9,
			H
		],
		[
			44,
			64,
			9,
			V
		]
	],
	6: [
		[
			18,
			14,
			8,
			H
		],
		[
			42,
			14,
			8,
			H
		],
		[
			18,
			44,
			8,
			U
		],
		[
			42,
			44,
			8,
			U
		],
		[
			18,
			66,
			8,
			U
		],
		[
			42,
			66,
			8,
			U
		]
	],
	7: [
		[
			13,
			10,
			6.6,
			H
		],
		[
			30,
			17,
			6.6,
			H
		],
		[
			47,
			24,
			6.6,
			H
		],
		[
			18,
			46,
			7.6,
			U
		],
		[
			42,
			46,
			7.6,
			U
		],
		[
			18,
			66,
			7.6,
			U
		],
		[
			42,
			66,
			7.6,
			U
		]
	],
	8: [
		[
			18,
			11,
			7.6,
			V
		],
		[
			42,
			11,
			7.6,
			V
		],
		[
			18,
			30.5,
			7.6,
			V
		],
		[
			42,
			30.5,
			7.6,
			V
		],
		[
			18,
			49.5,
			7.6,
			V
		],
		[
			42,
			49.5,
			7.6,
			V
		],
		[
			18,
			69,
			7.6,
			V
		],
		[
			42,
			69,
			7.6,
			V
		]
	],
	9: [
		[
			13,
			15,
			7.6,
			V
		],
		[
			30,
			15,
			7.6,
			V
		],
		[
			47,
			15,
			7.6,
			V
		],
		[
			13,
			40,
			7.6,
			U
		],
		[
			30,
			40,
			7.6,
			U
		],
		[
			47,
			40,
			7.6,
			U
		],
		[
			13,
			65,
			7.6,
			H
		],
		[
			30,
			65,
			7.6,
			H
		],
		[
			47,
			65,
			7.6,
			H
		]
	]
}, dt = {
	2: [[
		30,
		7,
		31,
		H
	], [
		30,
		42,
		31,
		H
	]],
	3: [
		[
			30,
			7,
			31,
			H
		],
		[
			17,
			42,
			31,
			H
		],
		[
			43,
			42,
			31,
			H
		]
	],
	4: [
		[
			18,
			7,
			31,
			H
		],
		[
			42,
			7,
			31,
			H
		],
		[
			18,
			42,
			31,
			H
		],
		[
			42,
			42,
			31,
			H
		]
	],
	5: [
		[
			13,
			7,
			31,
			H
		],
		[
			47,
			7,
			31,
			H
		],
		[
			30,
			24.5,
			31,
			U
		],
		[
			13,
			42,
			31,
			H
		],
		[
			47,
			42,
			31,
			H
		]
	],
	6: [
		[
			14,
			7,
			31,
			H
		],
		[
			30,
			7,
			31,
			H
		],
		[
			46,
			7,
			31,
			H
		],
		[
			14,
			42,
			31,
			H
		],
		[
			30,
			42,
			31,
			H
		],
		[
			46,
			42,
			31,
			H
		]
	],
	7: [
		[
			30,
			4,
			21,
			U
		],
		[
			14,
			30,
			21,
			H
		],
		[
			30,
			30,
			21,
			H
		],
		[
			46,
			30,
			21,
			H
		],
		[
			14,
			55,
			21,
			H
		],
		[
			30,
			55,
			21,
			H
		],
		[
			46,
			55,
			21,
			H
		]
	],
	8: [
		[
			10.5,
			7,
			31,
			H
		],
		[
			23,
			7,
			31,
			H,
			24
		],
		[
			37,
			7,
			31,
			H,
			-24
		],
		[
			49.5,
			7,
			31,
			H
		],
		[
			10.5,
			42,
			31,
			H
		],
		[
			23,
			42,
			31,
			H,
			-24
		],
		[
			37,
			42,
			31,
			H,
			24
		],
		[
			49.5,
			42,
			31,
			H
		]
	],
	9: [
		[
			14,
			4,
			21,
			H
		],
		[
			30,
			4,
			21,
			U
		],
		[
			46,
			4,
			21,
			H
		],
		[
			14,
			29.5,
			21,
			H
		],
		[
			30,
			29.5,
			21,
			U
		],
		[
			46,
			29.5,
			21,
			H
		],
		[
			14,
			55,
			21,
			H
		],
		[
			30,
			55,
			21,
			U
		],
		[
			46,
			55,
			21,
			H
		]
	]
}, ft = (e) => String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function W(e, t, n) {
	let r = t ? Object.entries(t).map(([e, t]) => ` ${e}="${ft(t)}"`).join("") : "";
	return n == null ? `<${e}${r}/>` : `<${e}${r}>${ft(n)}</${e}>`;
}
var G = (e) => e.toFixed(2);
function pt(e, t, n, r, i, a = 700) {
	return W("text", {
		x: e,
		y: t,
		fill: r,
		"text-anchor": "middle",
		"font-size": n,
		"font-weight": a,
		"font-family": ct
	}, i);
}
function mt() {
	return W("rect", {
		x: 5,
		y: 5,
		width: 50,
		height: 70,
		rx: 5,
		fill: "none",
		stroke: "rgba(255,255,255,.4)",
		"stroke-width": 1.2
	}) + "<g fill=\"#fff\" fill-opacity=\".94\">" + W("path", { d: "M30 39C23 29 12 28 12.5 37.5C13 46 23 45.5 30 39Z" }) + W("path", { d: "M30 39C37 29 48 28 47.5 37.5C47 46 37 45.5 30 39Z" }) + W("path", { d: "M28.6 40.5L21.5 55.5L25.6 54L27.2 58L31.2 41.5Z" }) + W("path", { d: "M31.4 40.5L38.5 55.5L34.4 54L32.8 58L28.8 41.5Z" }) + "</g>" + W("path", {
		d: "M28 38C23 33 17 32.5 16.5 37M32 38C37 33 43 32.5 43.5 37",
		fill: "none",
		stroke: "rgba(179,48,75,.55)",
		"stroke-width": 1
	}) + W("ellipse", {
		cx: 30,
		cy: 39.5,
		rx: 3.6,
		ry: 3.3,
		fill: "#fff"
	});
}
function ht(e, t) {
	return pt(30, 35, 29, t ? I : ot, lt[e] ?? "", 800) + pt(30, 71, 30, I, "萬", 800);
}
function gt(e, t, n, r) {
	return W("circle", {
		cx: e,
		cy: t,
		r: n,
		fill: r
	}) + W("circle", {
		cx: e,
		cy: t,
		r: n * .8,
		fill: "none",
		stroke: z,
		"stroke-width": n * .13,
		"stroke-dasharray": `${G(n * .36)} ${G(n * .26)}`
	}) + W("circle", {
		cx: e,
		cy: t,
		r: n * .56,
		fill: z
	}) + W("circle", {
		cx: e,
		cy: t,
		r: n * .4,
		fill: r
	}) + W("circle", {
		cx: e,
		cy: t,
		r: n * .15,
		fill: z
	});
}
function _t(e, t) {
	if (e === 1) {
		let e = W("circle", {
			cx: 30,
			cy: 40,
			r: 22,
			fill: L
		}) + W("circle", {
			cx: 30,
			cy: 40,
			r: 18.6,
			fill: "none",
			stroke: z,
			"stroke-width": 2.2,
			"stroke-dasharray": "4.2 2.6"
		}) + W("circle", {
			cx: 30,
			cy: 40,
			r: 15,
			fill: z
		}) + W("circle", {
			cx: 30,
			cy: 40,
			r: 12.6,
			fill: I
		});
		for (let t = 0; t < 8; t += 1) {
			let n = Math.PI / 4 * t;
			e += W("circle", {
				cx: G(30 + Math.cos(n) * 8.6),
				cy: G(40 + Math.sin(n) * 8.6),
				r: 2.2,
				fill: z
			});
		}
		return e + W("circle", {
			cx: 30,
			cy: 40,
			r: 5,
			fill: R
		}) + W("circle", {
			cx: 30,
			cy: 40,
			r: 1.8,
			fill: z
		});
	}
	return (ut[e] ?? []).map(([e, n, r, i]) => gt(e, n, r, t ? I : i)).join("");
}
function vt(e, t, n, r, i) {
	let a = i ? 7.4 : n > 25 ? 9 : 8, o = st[r] ?? r, s = W("rect", {
		x: e - a / 2,
		y: t,
		width: a,
		height: n,
		rx: a / 2,
		fill: r
	}) + W("rect", {
		x: e - a * .14,
		y: t + 2,
		width: a * .22,
		height: n - 4,
		rx: a * .11,
		fill: "rgba(255,255,255,.38)"
	});
	for (let r of [
		t + 1.4,
		t + n / 2,
		t + n - 1.4
	]) s += W("rect", {
		x: e - a / 2 - .5,
		y: r - 1.1,
		width: a + 1,
		height: 2.2,
		rx: 1.1,
		fill: o
	});
	return i ? `<g transform="rotate(${i} ${e} ${t + n / 2})">${s}</g>` : `<g>${s}</g>`;
}
function yt(e, t) {
	return (dt[e] ?? []).map(([e, n, r, i, a]) => vt(e, n, r, t ? I : i, a)).join("");
}
function bt() {
	let e = "", t = (t, n) => {
		e += W(t, n);
	}, [n, r] = [30, 50], i = (e, t, i) => [n + t * Math.cos(e * Math.PI / 180), r - i * Math.sin(e * Math.PI / 180)], [a, o] = i(-8, 27, 35), [s, c] = i(188, 27, 35);
	t("path", {
		d: `M${n} ${r}L${G(a)} ${G(o)}A27 35 0 1 0 ${G(s)} ${G(c)}Z`,
		fill: st[L]
	}), t("path", {
		d: `M${G(a)} ${G(o)}A27 35 0 1 0 ${G(s)} ${G(c)}`,
		fill: "none",
		stroke: B,
		"stroke-width": .7,
		"stroke-opacity": ".85"
	});
	let l = (e, n, r, a) => {
		let [o, s] = i(e, n, r), c = `rotate(${G(90 - e)} ${G(o)} ${G(s)})`;
		t("ellipse", {
			cx: G(o),
			cy: G(s),
			rx: 2.5 * a,
			ry: 3.2 * a,
			fill: B,
			transform: c
		}), t("ellipse", {
			cx: G(o),
			cy: G(s),
			rx: 1.7 * a,
			ry: 2.2 * a,
			fill: L,
			transform: c
		}), t("ellipse", {
			cx: G(o),
			cy: G(s),
			rx: +a,
			ry: 1.3 * a,
			fill: R,
			transform: c
		});
	}, u = Array.from({ length: 11 }, (e, t) => -4 + t * 18.8);
	for (let e of u) {
		let [a, o] = i(e, 25, 33), [s, c] = [n + (a - n) * .6, r + (o - r) * .6], l = Math.hypot(a - n, o - r), [u, d] = [-(o - r) / l * 2.6, (a - n) / l * 2.6];
		t("path", {
			d: `M${n} ${r}Q${G(s + u)} ${G(c + d)} ${G(a)} ${G(o)}Q${G(s - u)} ${G(c - d)} ${n} ${r}Z`,
			fill: "#1f9d63"
		}), t("path", {
			d: `M${n} ${r}L${G(a)} ${G(o)}`,
			stroke: st[L],
			"stroke-width": .45
		});
	}
	for (let e of u) l(e, 23.5, 31, 1);
	for (let e = 0; e < 10; e += 1) l(5.4 + e * 18.8, 15, 20, .8);
	t("path", {
		d: "M27.6 65.5L26.8 72M26.8 72L24.8 73.2M26.8 72L27.8 73.6M32 65.8L32.4 72M32.4 72L30.6 73.4M32.4 72L34.2 73.2",
		fill: "none",
		stroke: B,
		"stroke-width": 1.1,
		"stroke-linecap": "round"
	}), t("path", {
		d: "M24 49C20.5 55 22 64 29.5 66C36.5 67.5 39.5 60 37.5 53.5C36 48.5 28 45.5 24 49Z",
		fill: R
	}), t("path", {
		d: "M23.6 35.5C22.6 41 23.4 46 25 50L32 49C30 45 29.4 40 30 35Z",
		fill: R
	}), t("path", {
		d: "M29.5 51C35.5 49.5 40 54.5 39 60.5C38.4 64 35.4 66.4 32 65.4C30 61 29.2 56 29.5 51Z",
		fill: L
	}), t("path", {
		d: "M31 54.4Q34 53 36.8 55M31.6 58Q34.8 56.6 38 58.6M32.6 61.6Q35.4 60.4 38.2 62",
		fill: "none",
		stroke: z,
		"stroke-width": .75,
		"stroke-opacity": ".55",
		"stroke-linecap": "round"
	}), t("path", {
		d: "M25.4 52Q23.8 56.4 25.6 61",
		fill: "none",
		stroke: "#5b86d6",
		"stroke-width": .8,
		"stroke-opacity": ".7",
		"stroke-linecap": "round"
	});
	for (let [e, n] of [
		[23.8, 23.6],
		[26.8, 22.4],
		[29.8, 23.6]
	]) t("path", {
		d: `M26.8 29.4L${e} ${n}`,
		stroke: R,
		"stroke-width": .7,
		"stroke-linecap": "round"
	}), t("circle", {
		cx: e,
		cy: n,
		r: 1.15,
		fill: I
	});
	return t("circle", {
		cx: 26.8,
		cy: 33.2,
		r: 4.4,
		fill: R
	}), t("path", {
		d: "M24.2 31.6Q26.2 30.7 28.2 31.4M24.6 35.1Q26.2 35.8 28 34.9",
		fill: "none",
		stroke: z,
		"stroke-width": .75,
		"stroke-linecap": "round"
	}), t("path", {
		d: "M22.7 32.3L18.6 33.8L22.8 35Z",
		fill: B
	}), t("circle", {
		cx: 26,
		cy: 33.2,
		r: 1.1,
		fill: ot
	}), t("circle", {
		cx: 26.35,
		cy: 32.85,
		r: .38,
		fill: z
	}), e;
}
function xt(e) {
	if (e === 5) return W("rect", {
		x: 14,
		y: 16,
		width: 32,
		height: 48,
		rx: 3,
		fill: "none",
		stroke: "#2f6fd0",
		"stroke-width": 2.6
	}) + W("rect", {
		x: 18.5,
		y: 20.5,
		width: 23,
		height: 39,
		rx: 1.6,
		fill: "none",
		stroke: "#2f6fd0",
		"stroke-width": 1.1
	});
	let t = [
		"",
		"東",
		"南",
		"西",
		"北",
		"",
		"發",
		"中"
	][e] ?? "";
	return pt(30, 54, 40, e === 7 ? I : e === 6 ? L : ot, t, 900);
}
[...[
	"m",
	"p",
	"s"
].flatMap((e) => [
	"1",
	"2",
	"3",
	"4",
	"0",
	"5",
	"6",
	"7",
	"8",
	"9"
].map((t) => e + t)), ...[
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7"
].map((e) => `z${e}`)];
function St(e) {
	return e === "back" || /^(?:[mps]\d|z[1-7])$/.test(e.replace(/[_*+=-]/g, ""));
}
function Ct(e, t = {}) {
	let n = t.frame !== !1, r = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80" class="${ft(["igs-mj-svg", t.className].filter(Boolean).join(" "))}" aria-hidden="true">`;
	if (e === "back") return `${r}${n ? W("rect", {
		x: .5,
		y: .5,
		width: 59,
		height: 79,
		rx: 7,
		fill: "#b3304b",
		stroke: "#7a1d33",
		"stroke-width": 1
	}) : ""}${mt()}</svg>`;
	if (!St(e)) throw Error(`未知牌码：${e}`);
	let i = e.replace(/[_*+=-]/g, ""), a = i[0], o = i[1] === "0", s = o ? 5 : Number(i[1]);
	return `${r}${n ? W("rect", {
		x: .5,
		y: .5,
		width: 59,
		height: 79,
		rx: 7,
		fill: z,
		stroke: "#cfc6b0",
		"stroke-width": 1
	}) : ""}${a === "m" ? ht(s, o) : a === "p" ? _t(s, o) : a === "s" ? s === 1 ? bt() : yt(s, o) : xt(s)}</svg>`;
}
// src/modules/mahjong/MahjongTable.vue?vue&type=script&setup=true&lang.ts
var wt = { class: "stgal-challenge-panel stgal-mj" }, Tt = { class: "stgal-challenge-head" }, Et = { "data-stgal-mj-round": "" }, Dt = { class: "stgal-mj-dora" }, Ot = ["innerHTML"], kt = ["data-stgal-mj-seat"], At = {
	key: 0,
	class: "stgal-mj-riichi"
}, jt = { class: "stgal-mj-row" }, Mt = ["innerHTML"], Nt = { class: "stgal-mj-river" }, Pt = ["innerHTML"], Ft = {
	class: "stgal-mj-seat stgal-mj-me",
	"data-stgal-mj-seat": "0"
}, It = { "data-stgal-mj-score": "" }, Lt = {
	key: 0,
	class: "stgal-mj-riichi"
}, Rt = { class: "stgal-mj-river" }, zt = ["innerHTML"], Bt = {
	class: "stgal-mj-hand",
	"data-stgal-mj-hand": ""
}, Vt = [
	"disabled",
	"data-stgal-mj-tile",
	"onClick",
	"innerHTML"
], Ht = [
	"disabled",
	"data-stgal-mj-tile",
	"innerHTML"
], Ut = ["innerHTML"], Wt = {
	key: 0,
	class: "stgal-challenge-result",
	"data-stgal-mj-final": ""
}, Gt = { class: "stgal-challenge-result-title" }, Kt = { key: 0 }, qt = { class: "stgal-challenge-actions" }, Jt = {
	key: 1,
	class: "stgal-challenge-result",
	"data-stgal-mj-handend": ""
}, Yt = { class: "stgal-challenge-result-title" }, Xt = { class: "stgal-challenge-actions" }, Zt = {
	key: 2,
	class: "stgal-challenge-actions",
	"data-stgal-mj-actions": ""
}, Qt = ["data-stgal-mj-act", "onClick"], $t = {
	key: 0,
	class: "stgal-mj-meld"
}, en = ["innerHTML"], tn = { key: 1 }, nn = { key: 2 }, rn = /* @__PURE__ */ l({
	__name: "MahjongTable",
	props: {
		view: {},
		choices: {},
		names: {},
		lastHand: {},
		final: {},
		sent: { type: Boolean }
	},
	emits: [
		"act",
		"close",
		"send",
		"retry"
	],
	setup(t, { emit: r }) {
		let l = t, _ = r, v = h(!1);
		s(() => l.choices, () => {
			v.value = !1;
		});
		let y = /* @__PURE__ */ new Map();
		function b(e) {
			let t = e.replace(/[^mpsz0-9]/g, "").slice(0, 2) || "back", n = y.get(t);
			if (!n) {
				try {
					n = Ct(t);
				} catch {
					n = Ct("back");
				}
				y.set(t, n);
			}
			return n;
		}
		let x = i(() => {
			let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
			for (let n of l.choices) n.type === "discard" && (n.riichi ? t : e).set(n.tile, n);
			return {
				plain: e,
				riichi: t
			};
		}), S = i(() => x.value.riichi.size > 0), ee = {
			tsumo: "自摸",
			ron: "荣和",
			kyuushu: "九种九牌",
			pass: "跳过",
			chi: "吃",
			pon: "碰",
			minkan: "明杠",
			kan: "杠"
		}, te = i(() => l.choices.filter((e) => e.type !== "discard" && e.type !== "next")), C = (e) => "meld" in e ? F(e.meld, 0) : null, w = i(() => l.view.players[0]), ne = i(() => [
			2,
			3,
			1
		].map((e) => l.view.players[e]));
		function T(e) {
			let t = (v.value ? x.value.riichi : x.value.plain).get(e);
			t && _("act", t);
		}
		let E = (e) => (v.value ? x.value.riichi : x.value.plain).has(e), re = i(() => l.final ? [
			0,
			1,
			2,
			3
		].sort((e, t) => l.final.ranks[e] - l.final.ranks[t]) : []);
		return (r, i) => (f(), c("div", {
			class: "stgal-challenge-mask",
			"data-stgal": "mahjong-panel",
			onClick: i[6] ||= e((e) => _("close"), ["self"])
		}, [u("div", wt, [
			u("header", Tt, [
				u("b", Et, [o(g(t.view.round.label), 1), t.view.round.changbang ? (f(), c(d, { key: 0 }, [o(g(t.view.round.changbang) + "本场", 1)], 64)) : a("", !0)]),
				u("span", null, "余 " + g(t.view.round.remaining) + " · 供托 " + g(t.view.round.lizhibang), 1),
				u("span", Dt, [i[7] ||= o("宝牌指示 ", -1), (f(!0), c(d, null, n(t.view.doraIndicators, (e, t) => (f(), c("i", {
					key: t,
					class: "stgal-mj-tile stgal-mj-small",
					innerHTML: b(e)
				}, null, 8, Ot))), 128))]),
				u("button", {
					type: "button",
					class: "stgal-challenge-x",
					title: "关闭（进度会保留）",
					"data-stgal-mj-close": "",
					onClick: i[0] ||= (e) => _("close")
				}, "×")
			]),
			(f(!0), c(d, null, n(ne.value, (e) => (f(), c("section", {
				key: e.id,
				class: "stgal-mj-seat",
				"data-stgal-mj-seat": e.id
			}, [
				u("div", { class: m(["stgal-mj-who", { "is-turn": t.view.turn === e.id }]) }, [
					u("b", null, g(t.names[e.id]), 1),
					i[8] ||= o(),
					u("span", null, g(p(N)[e.seatWind]) + " · " + g(e.score), 1),
					e.riichi ? (f(), c("span", At, "立直")) : a("", !0)
				], 2),
				u("div", jt, [(f(!0), c(d, null, n(e.melds, (e, t) => (f(), c("i", {
					key: "m" + t,
					class: "stgal-mj-meld"
				}, [(f(!0), c(d, null, n(e.tiles, (e, t) => (f(), c("i", {
					key: t,
					class: m(["stgal-mj-tile stgal-mj-small", { "is-side": e.sideways }]),
					innerHTML: b(e.tile)
				}, null, 10, Mt))), 128))]))), 128)), u("small", null, "手牌 " + g(e.handCount), 1)]),
				u("div", Nt, [(f(!0), c(d, null, n(e.river, (e, t) => (f(), c("i", {
					key: t,
					class: m(["stgal-mj-tile stgal-mj-small", {
						"is-side": e.riichi,
						"is-called": e.called
					}]),
					innerHTML: b(e.tile)
				}, null, 10, Pt))), 128))])
			], 8, kt))), 128)),
			u("section", Ft, [
				u("div", { class: m(["stgal-mj-who", { "is-turn": t.view.turn === 0 }]) }, [
					u("b", null, g(t.names[0]), 1),
					i[9] ||= o(),
					u("span", It, g(p(N)[w.value.seatWind]) + " · " + g(w.value.score), 1),
					w.value.riichi ? (f(), c("span", Lt, "立直")) : a("", !0)
				], 2),
				u("div", Rt, [(f(!0), c(d, null, n(w.value.river, (e, t) => (f(), c("i", {
					key: t,
					class: m(["stgal-mj-tile stgal-mj-small", {
						"is-side": e.riichi,
						"is-called": e.called
					}]),
					innerHTML: b(e.tile)
				}, null, 10, zt))), 128))]),
				u("div", Bt, [
					(f(!0), c(d, null, n(w.value.hand ?? [], (e, t) => (f(), c("button", {
						key: t + e,
						type: "button",
						class: "stgal-mj-tile stgal-mj-big",
						disabled: !E(e),
						"data-stgal-mj-tile": e,
						onClick: (t) => T(e),
						innerHTML: b(e)
					}, null, 8, Vt))), 128)),
					w.value.drawn ? (f(), c("button", {
						key: 0,
						type: "button",
						class: "stgal-mj-tile stgal-mj-big stgal-mj-drawn",
						disabled: !E(w.value.drawn + "_"),
						"data-stgal-mj-tile": w.value.drawn + "_",
						onClick: i[1] ||= (e) => T(w.value.drawn + "_"),
						innerHTML: b(w.value.drawn)
					}, null, 8, Ht)) : a("", !0),
					(f(!0), c(d, null, n(w.value.melds, (e, t) => (f(), c("i", {
						key: "m" + t,
						class: "stgal-mj-meld"
					}, [(f(!0), c(d, null, n(e.tiles, (e, t) => (f(), c("i", {
						key: t,
						class: m(["stgal-mj-tile stgal-mj-small", { "is-side": e.sideways }]),
						innerHTML: b(e.tile)
					}, null, 10, Ut))), 128))]))), 128))
				])
			]),
			t.final ? (f(), c("div", Wt, [
				u("div", Gt, "终局：第 " + g(t.final.ranks[0]) + " 位", 1),
				(f(!0), c(d, null, n(re.value, (e) => (f(), c("div", { key: e }, g(t.final.ranks[e]) + ". " + g(t.names[e]) + " " + g(t.final.scores[e]), 1))), 128)),
				t.sent ? (f(), c("small", Kt, "结果已填进输入框，发送下一条消息后生效。")) : a("", !0),
				u("div", qt, [u("button", {
					type: "button",
					class: "menu_button",
					"data-stgal-mj-send": "",
					onClick: i[2] ||= (e) => _("send")
				}, g(t.sent ? "再填一次" : "填进输入框"), 1), u("button", {
					type: "button",
					class: "menu_button",
					"data-stgal-mj-retry": "",
					onClick: i[3] ||= (e) => _("retry")
				}, "重新开局")])
			])) : t.view.pending === "handEnd" && t.lastHand ? (f(), c("div", Jt, [
				u("div", Yt, g(p(Ke)(t.lastHand)) + " · " + g(p(qe)(t.lastHand)), 1),
				u("div", null, [o(g(p(Je)(t.lastHand)), 1), t.lastHand.kind === "draw" ? a("", !0) : (f(), c(d, { key: 0 }, [o(" · " + g(t.lastHand.yakuman ? `役满×${t.lastHand.yakuman}` : `${t.lastHand.fan} 番 ${t.lastHand.fu} 符`), 1)], 64))]),
				u("div", null, "自家 " + g(p(Ge)(t.lastHand.delta[0] ?? 0)), 1),
				u("div", Xt, [u("button", {
					type: "button",
					class: "menu_button",
					"data-stgal-mj-next": "",
					onClick: i[4] ||= (e) => _("act", { type: "next" })
				}, "继续")])
			])) : (f(), c("div", Zt, [
				S.value ? (f(), c("button", {
					key: 0,
					type: "button",
					class: m(["menu_button", { "is-on": v.value }]),
					"data-stgal-mj-riichi": "",
					onClick: i[5] ||= (e) => v.value = !v.value
				}, g(v.value ? "取消立直" : "立直"), 3)) : a("", !0),
				(f(!0), c(d, null, n(te.value, (e, t) => (f(), c("button", {
					key: t,
					type: "button",
					class: "menu_button",
					"data-stgal-mj-act": e.type,
					onClick: (t) => _("act", e)
				}, [o(g(ee[e.type]) + " ", 1), C(e) ? (f(), c("i", $t, [(f(!0), c(d, null, n(C(e).tiles, (e, t) => (f(), c("i", {
					key: t,
					class: "stgal-mj-tile stgal-mj-small",
					innerHTML: b(e.tile)
				}, null, 8, en))), 128))])) : a("", !0)], 8, Qt))), 128)),
				v.value ? (f(), c("small", tn, "选一张打出宣言立直")) : t.view.pending === "turn" || t.view.pending === "afterCall" ? (f(), c("small", nn, "点手牌打出")) : a("", !0)
			]))
		])]));
	}
}), an = 1, on = 0, K = null, sn = null, q = [], J = { sessions: {} }, Y = /* @__PURE__ */ new Map(), X = (e) => String(e.ctx().getCurrentChatId?.() ?? ""), cn = () => {
	C.value++;
}, ln = (e) => $e(e, q[e]?.swipeId ?? 0);
function un(e, t) {
	let n = e.ctx();
	typeof n.setExtensionPrompt == "function" && n.setExtensionPrompt(Ze, t, an, K?.settings.prompt.depth ?? 1, !1, on);
}
function dn(e) {
	let t = nt(q.map((e) => ({
		floor: e.index,
		isUser: e.isUser,
		text: e.text
	})), e);
	if (t) return {
		phase: "settled",
		note: t
	};
	let n = J.sessions[ln(e)];
	return n ? n.version === 1 ? {
		phase: n.done ? "pending" : "playing",
		note: n.note ?? ""
	} : {
		phase: "stale",
		note: ""
	} : {
		phase: "new",
		note: ""
	};
}
async function fn(e, t) {
	let n = X(e);
	if (!n) throw Error("没有打开的聊天");
	await te(e, n, (e) => {
		let n = Qe(e.modules.mahjong);
		t(n), e.modules.mahjong = n, J = n;
	}), cn();
}
function pn(e) {
	let t = document.querySelector("#send_textarea");
	return t ? (t.value = t.value.trim() ? `${t.value.replace(/\s+$/, "")}\n${e}` : e, t.dispatchEvent(new Event("input", { bubbles: !0 })), !0) : !1;
}
function mn(e) {
	let t = e.save(), n = e.final(), r = n ? `第${n.ranks[0]}位` : `${e.view().round.label} · ${e.view().players[0].score}点`;
	return {
		version: 1,
		...t,
		choices: [...t.choices],
		done: e.finished || void 0,
		note: r
	};
}
var Z = _(null), Q = null, $ = null;
function hn() {
	Q?.unmount(), $?.remove(), Q = null, $ = null, Z.value = null;
}
function gn() {
	Q || ($ = document.createElement("div"), $.className = "stgal-challenge-root", document.body.appendChild($), Q = t({ render: () => {
		let e = Z.value;
		return e ? (e.tick, r(rn, {
			view: e.engine.view(),
			choices: e.engine.pendingChoices(),
			names: e.names,
			lastHand: e.engine.lastHand(),
			final: e.engine.final(),
			sent: e.sent,
			onAct: (e) => bn(e),
			onClose: hn,
			onSend: () => _n(),
			onRetry: () => void xn(e.key, e.names, !0).catch((e) => console.warn("[ST-GaL] 重新开局失败", e))
		})) : null;
	} }), Q.mount($));
}
function _n() {
	let e = Z.value, t = e?.engine.final();
	e && t && (Z.value = {
		...e,
		sent: pn(rt(t, e.engine.hands())),
		tick: e.tick + 1
	});
}
var vn = Promise.resolve();
function yn(e, t, n) {
	vn = vn.then(() => {
		let r = Z.value;
		if (r?.key !== t || r.session === n) return fn(e, (e) => {
			e.sessions[t] = n;
		});
	}).catch((e) => console.warn("[ST-GaL] 麻将存档失败", e));
}
function bn(e) {
	let t = Z.value, n = K?.host;
	if (!t || !n || t.engine.finished) return;
	try {
		t.engine.act(e);
	} catch (e) {
		console.warn("[ST-GaL] 麻将操作无效", e);
		return;
	}
	let r = mn(t.engine);
	J.sessions[t.key] = r, Z.value = {
		...t,
		session: r,
		tick: t.tick + 1,
		sent: !1
	}, t.engine.finished && _n(), yn(n, t.key, r);
}
async function xn(e, t, n) {
	let r = K?.host;
	if (!r) return;
	let i = J.sessions[e], a = null;
	if (!n && i && i.version === 1) {
		let t = Y.get(e);
		if (t && t.choices.length === i.choices.length) a = t;
		else try {
			a = Ue(i.seed, i.opts, i.choices);
		} catch (e) {
			console.warn("[ST-GaL] 麻将存档回放失败，重新开局", e);
		}
	}
	if (!a) {
		a = He(crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0], { dealer: "self" }), i = mn(a);
		let t = i;
		await fn(r, (n) => {
			n.sessions[e] = t;
		});
	}
	Y.set(e, a), Z.value = {
		key: e,
		engine: a,
		names: t,
		tick: 0,
		sent: !1,
		session: i
	}, gn();
}
async function Sn(e) {
	if (!K) return;
	let t = X(e);
	if (!t) q = [], J = { sessions: {} }, Y.clear();
	else {
		let n = await v(e);
		if (!K || X(e) !== t) return;
		q = n, J = Qe(ee(e).modules.mahjong);
		let r = Z.value;
		if (r && (J.sessions[r.key] = r.session), et(J, q.length)) {
			let t = new Set(Object.keys(J.sessions));
			for (let e of Y.keys()) t.has(e) || Y.delete(e);
			fn(e, (e) => {
				for (let n of Object.keys(e.sessions)) t.has(n) || delete e.sessions[n];
			}).catch(() => {});
		}
	}
	cn();
}
var Cn = {
	id: "mahjong",
	async activate(e) {
		K = e;
		let t = e.host;
		S("mahjong", !0), x("mahjong-result"), x("mahjong-final"), w.value = {
			status: dn,
			open(e, n) {
				let r = t.ctx(), i = it(n.opponents, String(r.name1 ?? ""));
				xn(ln(e), i, !1).catch((e) => console.warn("[ST-GaL] 打开牌局失败", e));
			}
		}, un(t, at()), sn = y(t, () => void Sn(t), 400), await Sn(t);
	},
	deactivate() {
		sn?.(), sn = null, hn(), S("mahjong", !1), b("mahjong-result"), b("mahjong-final"), w.value = null, K && un(K.host, ""), K = null, q = [], J = { sessions: {} }, Y.clear(), cn();
	}
};
export { Cn as default };
