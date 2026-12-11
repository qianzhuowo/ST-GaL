import { m as e } from "./reactivity.esm-bundler.js";
import { n as t } from "./nai.js";
import { t as n } from "./directive-tags.js";
// src/skins/frame.ts
var r = "__ROOT__";
function i(e, t) {
	return e.split(r).join(t);
}
function a(e) {
	return `${r} .igs-dialog[data-igs-dialog-skin="${e}"]`;
}
function o(e) {
	return `${r}[data-igs-dialog-skin="${e}"]`;
}
function s(e) {
	return `calc(${e}px * var(--igs-skin-scale,1))`;
}
function c(e) {
	return e.replace(/(^|[^\w.#-])(-?\d+(?:\.\d+)?)px/g, (e, t, n, r, i) => i.slice(Math.max(0, r - 9), r + t.length) === "font-size:" ? e : `${t}${s(n)}`);
}
function l(e) {
	return `text-shadow:${u(e)};`;
}
function u(e) {
	return `1px 0 0 ${e},-1px 0 0 ${e},0 1px 0 ${e},0 -1px 0 ${e},1px 1px 0 ${e},-1px -1px 0 ${e},1px -1px 0 ${e},-1px 1px 0 ${e}`;
}
var d = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, f = "border:0;border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;", p = "width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;", m = (e, t) => `color-mix(in srgb,var(--igs-hud-fill-color) ${e}%,${t})`, h = (e) => `-webkit-mask:${e} center/contain no-repeat;mask:${e} center/contain no-repeat;`, g = (e) => `calc(${e}px * var(--igs-hud-scale,1))`;
function _(e, t) {
	let n = `${t}px`;
	return `drop-shadow(${n} 0 0 ${e}) drop-shadow(-${n} 0 0 ${e}) drop-shadow(0 ${n} 0 ${e}) drop-shadow(0 -${n} 0 ${e})`;
}
function v(e, t) {
	let { height: n, text: r, rise: i, frameCss: l, speakerCss: u, textCss: d = "", flush: f = !1, autoHeight: p = !0, mobilePlate: m = .82 } = t, h = a(e), g = f ? "100%" : "calc(100% - 28px)", _ = (e) => `padding:${s(e)} ${s(r.right)} ${s(r.bottom)} ${s(r.left)};`;
	return [
		`${h}{box-sizing:border-box;height:min(${s(n)},${g});min-height:min(${s(n)},${g});max-height:${g};display:flex;flex-direction:column;overflow:visible;${_(r.top)}${c(l)}}`,
		`${h}[data-igs-has-speaker="1"]{${_(r.speakerTop)}}`,
		`${h} .igs-speaker,${h} .igs-controls{flex-shrink:0;}`,
		`${h} .igs-text{min-height:0;margin:0;overflow-y:auto;flex:1 1 auto;text-shadow:none;${d}}`,
		`${h} .igs-speaker{position:absolute;z-index:2;box-sizing:border-box;font-synthesis:none;${c(u)}}`,
		`${o(e)}{--igs-skin-plate-rise:${s(i)};}`,
		...p ? [`${h}[data-igs-auto-h]{height:auto;min-height:min(${s(Math.round(n * .6))},${g});max-height:min(${s(n)},${g});}`] : [],
		...m === 1 ? [] : [`@container stgal-stage (max-width:640px){${h} .igs-speaker{zoom:${m};}}`],
		...f ? [`${h}{left:0;right:0;bottom:0;width:auto;margin:0;transform:none;}`] : []
	].join("\n");
}
function ee(e, [t, n], r, i, a = "") {
	let o = (e) => a ? `calc(${e}px * ${a})` : `${e}px`;
	return `background:none;border:0 solid transparent;border-image:url("${e}") 0 ${n} 0 ${t} fill / 0 ${o(i)} 0 ${o(r)} / 0 stretch;`;
}
function te(e, { slice: t, width: n, outset: r }) {
	let i = (e) => e.map((e) => `${e}px`).join(" ");
	return `background:none;border:0 solid transparent;border-image:url("${e}") ${t.join(" ")} fill / ${i(n)} / ${i(r)} stretch;`;
}
function ne(e, t) {
	if (e.nine) return `--igs-slice-h:0;--igs-slice-w:0;${te(t[e.nine.asset], e.nine)}`;
	let n = e.left ?? 0, r = e.right ?? 0;
	return `--igs-slice-h:${e.height};--igs-slice-w:${n + r};${ee(t.dialog, e.slice ?? [n, r], n, r, "var(--igs-slice-k,1)")}`;
}
function re(e, t, n, { mobilePlate: r } = {}) {
	let { dialog: i, text: a, plate: o } = t, s = (e) => `${e}px`;
	return v(e, {
		height: i.height,
		text: a,
		rise: Math.max(o.rise, i.nine ? i.nine.outset[0] : 0),
		frameCss: `${ne(i, n)}border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;`,
		speakerCss: `left:${s(o.x)};top:${s(-o.rise)};width:max-content;min-width:${s(o.minWidth)};max-width:calc(100% - ${s(o.x * 2)});height:${s(o.height)};line-height:${s(o.lineHeight)};margin:0;padding:${o.padding};${ee(n.name, o.slice, o.left, o.right)}white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${t.nameCss ?? ""}`,
		textCss: t.textCss ?? "",
		autoHeight: !0,
		...r === void 0 ? {} : { mobilePlate: r }
	});
}
// src/skins/assets.ts
var ie = /__IGS_ASSET__([a-z0-9-]+)\/([a-z0-9-]+\.(?:png|webp))__/g, ae = "assets/skins/", oe = "data-igs-skin-fallback", se = 4e3, ce = "";
function le(e) {
	ce = e.endsWith("/") ? e : `${e}/`;
}
function ue() {
	return ce;
}
function de(e, t) {
	return `__IGS_ASSET__${e}/${t}__`;
}
function fe(e, t) {
	return `${ce}${ae}${e}/${t}`;
}
function pe(e) {
	return e.replace(ie, (e, t, n) => fe(t, n));
}
function me(e) {
	let t = /* @__PURE__ */ new Set();
	for (let [, n] of e.matchAll(/url\("([^"]+)"\)/g)) n && !n.startsWith("data:") && t.add(n);
	return [...t];
}
function he(e, t) {
	let n = `${r}[${oe}]`, i = `${n} .igs-dialog[data-igs-dialog-skin="${e}"]`;
	if (t.veil) return `${i}{border-image:none!important;background:${t.veil}!important;}`;
	let a = `${n}[data-igs-dialog-skin="${e}"] .igs-option-bubble`, s = "border-image:none!important;", c = [
		`${i}{${s}background:linear-gradient(180deg,color-mix(in srgb,${t.paper} 86%,#fff),${t.paper})!important;border:2px solid ${t.edge}!important;border-radius:10px!important;}`,
		`${i} .igs-speaker{${s}background:${t.plate}!important;border:2px solid ${t.edge}!important;border-radius:999px!important;}`,
		`${a}{${s}background:${t.choice}!important;border:2px solid ${t.edge}!important;border-radius:8px!important;}`,
		`${a}:hover{${s}background:${t.hover}!important;}`
	];
	return t.active && c.push(`${a}:active{${s}background:${t.active}!important;}`), t.tag && c.push(`${o(e)}[${oe}] .stgal-hud-mood{${s}background:${t.tag}!important;border-radius:3px!important;}`), c.join("\n");
}
function ge(e, t) {
	e.removeAttribute(oe);
	let n = me(t);
	if (!n.length) return () => {};
	let r = n.length, i = !1, a = !1, o = setTimeout(() => {
		!a && r > 0 && e.setAttribute(oe, "1");
	}, se);
	for (let t of n) {
		let n = new Image();
		n.onload = () => {
			a || (--r, r === 0 && !i && (clearTimeout(o), e.removeAttribute(oe)));
		}, n.onerror = () => {
			a || (i = !0, e.setAttribute(oe, "1"));
		}, n.src = t;
	}
	return () => {
		a = !0, clearTimeout(o);
	};
}
// src/skins/parts/base.ts
var _e = [
	`${r} .igs-click-layer{position:absolute;inset:0;pointer-events:none;z-index:3;}`,
	`${r} .igs-dialog-layer{position:absolute;inset:0;pointer-events:none;z-index:4;}`,
	`${r} .igs-dialog{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:min(980px,calc(100% - 28px));box-sizing:border-box;pointer-events:auto;cursor:pointer;color:#f4f4f6;font-size:calc(17px * var(--stgal-font-scale,1));line-height:1.75;text-align:left;--igs-skin-scale:var(--stgal-skin-scale,1);}`,
	`${r} .igs-dialog .igs-speaker{display:none;}`,
	`${r} .igs-dialog[data-igs-has-speaker="1"] .igs-speaker{display:block;}`,
	`${r} .igs-dialog .igs-text{white-space:pre-wrap;word-break:break-word;}`,
	`${r} .igs-dialog .igs-controls{position:absolute;right:14px;bottom:6px;z-index:3;display:flex;gap:6px;}`,
	`@container stgal-stage (max-width:640px){${r} .igs-dialog{font-size:calc(15px * var(--stgal-font-scale,1));line-height:1.68;bottom:8px;width:calc(100% - 16px);}}`
].join("\n");
// src/skins/parts/choices.ts
function ve(e, t) {
	let n = o(e);
	return Object.entries(t).map(([e, t]) => `${n} .igs-option-bubble${e}{${t}}`).join("\n");
}
var ye = [
	`${r}[data-igs-dialog-skin] .igs-option-bubbles{margin-bottom:var(--igs-skin-plate-rise,0px);}`,
	`${r}[data-igs-dialog-skin] .igs-option-bubble{position:relative;-webkit-backdrop-filter:none;backdrop-filter:none;transition:background-color .18s,border-color .18s,color .18s,box-shadow .18s,transform .12s;}`,
	`${r}[data-igs-dialog-skin] .igs-option-bubble:focus-visible{outline:2px solid currentColor;outline-offset:3px;}`
].join("\n");
function be(e, t) {
	let n = t.height / t.source, r = t.slice.map((e) => `${Math.round(e * n)}px`).join(" ");
	return `border-image:url("${e}") ${t.slice.join(" ")} fill / ${r} stretch;`;
}
function xe(e, t, [n, r, i]) {
	let a = {
		"": `box-sizing:border-box;min-height:${t.height}px;padding:${t.padding};border:0 solid transparent;border-radius:0;background:transparent;box-shadow:none;${be(n, t)}${t.css}`,
		":hover": `border-color:transparent;background:transparent;${be(r, t)}${t.hover ?? ""}`
	};
	return i && (a[":active"] = `transform:none;${be(i, t)}${t.active ?? ""}`), ve(e, a);
}
// src/skins/parts/hud.ts
function Se(e, t) {
	let n = `${o(e)} .stgal-hud`, r = [
		`${n}{--igs-hud-fill-neutral:${t.neutral};${t.vars ?? ""}${t.panel}}`,
		`${n} .stgal-hud-mood{line-height:1.6;${t.emotion}}`,
		`${n} .stgal-hud-favor{${t.track}}`,
		`${n} .stgal-hud-favor-fill{${t.fill}}`
	];
	return t.emotionBefore && r.push(`${n} .stgal-hud-mood::before{${t.emotionBefore}}`), t.emotionAfter && r.push(`${n} .stgal-hud-mood::after{${t.emotionAfter}}`), t.value && r.push(`${n} .stgal-hud-value{${t.value}}`), t.toast && r.push(`${o(e)} .stgal-notice{${t.toast}}`), t.ink && r.push(`${n},${n} .stgal-hud-toggle,${n} .stgal-hud-value{color:${t.ink};text-shadow:none;}`), r.join("\n");
}
// src/skins/parts/item-frame.ts
function Ce(e, t) {
	let n = `${o(e)} .stgal-item-card`, r = [
		`${o(e)}{--igs-item-mention-color:${t.mention};}`,
		`${n}{--igs-item-mark:var(--igs-item-accent-c);${t.card}color:${t.ink};}`,
		`${n}::before{content:"";position:absolute;background:var(--igs-item-mark);pointer-events:none;${t.before}}`,
		`${n} .stgal-item-icon{${t.icon}}`,
		`${n} .stgal-item-title,${n} .stgal-item-title b{color:${t.ink};}`,
		`${n} .stgal-item-draw{color:${t.ink};}`
	];
	return t.after && r.push(`${n}::after{content:"";position:absolute;pointer-events:none;${t.after}}`), t.name && r.push(`${n} .stgal-item-title b{${t.name}}`), t.desc && r.push(`${n} .stgal-item-note{${t.desc}}`), r.join("\n");
}
// src/skins/parts/log-reader.ts
function we(e, t) {
	let n = t.chip, r = [
		`--stgal-log-ring:${t.ring}`,
		`--stgal-log-radius:${t.radius ?? 14}px`,
		`--stgal-log-plate:${t.plate}`,
		`--stgal-log-chip-r:${n.radius}px`,
		`--stgal-log-chip-bg:${n.bg ?? t.plate}`,
		n.ink ? `--stgal-log-chip-ink:${n.ink}` : "",
		n.clip ? `--stgal-log-chip-clip:${n.clip}` : "",
		n.padX === void 0 ? "" : `--stgal-log-chip-px:${n.padX}px`
	].filter(Boolean).join(";");
	return `${o(e)} .stgal-log{${r};}`;
}
// src/skins/parts/typography.ts
var y = "\"Source Han Serif CN\",\"Noto Serif CJK SC\",\"Songti SC\",\"SimSun\",serif", b = "\"PingFang SC\",\"Microsoft YaHei\",\"Noto Sans CJK SC\",sans-serif", Te = "\"IGS Rounded\",\"Microsoft YaHei\",sans-serif", Ee = "\"ChillRoundF\",\"IGS Rounded\",\"Microsoft YaHei\",sans-serif", x = "\"LXGW WenKai\",\"KaiTi\",\"STKaiti\"," + y, De = "\"LXGW WenKai Lite\"," + x, Oe = "\"LXGW Neo ZhiSong\"," + y, ke = "\"LXGW Neo XiHei\",\"Source Han Sans CN\"," + b, Ae = "\"Source Han Sans CN\",\"LXGW Neo XiHei\"," + b, S = "\"Huiwen Mincho\"," + y, je = "\"Smiley Sans\",\"Source Han Sans CN\"," + b, Me = "\"ZCOOL KuaiLe\"," + Te, Ne = "\"MaokenZhuyuanTi\",\"ChillRoundF\"," + Te, Pe = "\"Yozai\"," + x, Fe = "\"Cormorant Garamond\",\"LXGW Neo ZhiSong\"," + y, Ie = "\"Great Vibes\",\"Pinyon Script\"," + y, Le = "\"Cinzel\",\"LXGW Neo ZhiSong\"," + y, Re = "\"Quicksand\",\"Caveat\",\"Tsanger YuYang\"," + b, ze = "\"IGS-MaShanZheng\",\"LXGW WenKai\",\"KaiTi\",\"STKaiti\",serif";
function Be(e, t) {
	let n = o(e), r = `${n} .igs-dialog`;
	return [
		`${n}{--igs-name-font:${t.nameFont};--igs-name-color:${t.nameColor};--igs-text-font:${t.textFont};--igs-text-color:${t.textColor};}`,
		`${r} .igs-speaker{font-family:${t.nameFont};color:${t.nameColor};text-align:${t.nameAlign};}`,
		`${r} .igs-text{font-family:${t.textFont};color:${t.textColor};}`,
		`${r}[data-igs-kind="thought"] .igs-text{font-family:${t.thoughtFont};color:${t.thoughtColor};}`,
		`${r}[data-igs-kind="narration"] .igs-text{font-family:${t.narrationFont};color:${t.narrationColor};}`
	].join("\n");
}
var Ve = `${r} .igs-text{line-break:strict;overflow-wrap:break-word;text-autospace:normal;font-kerning:normal;text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;}`, He = Object.freeze({
	diamond: "<path d='M12 4.2L18.4 12L12 19.8L5.6 12Z' stroke='#000' stroke-width='2.2' stroke-linejoin='round'/>",
	sparkle: "<path d='M12 1.5C12.7 8.1 15.9 11.3 22.5 12C15.9 12.7 12.7 15.9 12 22.5C11.3 15.9 8.1 12.7 1.5 12C8.1 11.3 11.3 8.1 12 1.5Z'/>",
	triangle: "<path d='M4.5 7H19.5L12 19Z' stroke='#000' stroke-width='2.4' stroke-linejoin='round'/>",
	"triangle-hollow": "<path d='M5 7.5H19L12 18.5Z' fill='none' stroke='#000' stroke-width='1.6' stroke-linejoin='round'/>",
	star: "<path d='M12 4.2L14.29 9.64L20.18 10.14L15.71 14.01L17.05 19.76L12 16.7L6.95 19.76L8.29 14.01L3.82 10.14L9.71 9.64Z' stroke='#000' stroke-width='2.4' stroke-linejoin='round'/>",
	caret: "<path d='M6 9.2L12 15.2L18 9.2' fill='none' stroke='#000' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/>",
	fleuron: "<path fill-rule='evenodd' d='M12 22.2L6.6 12.6C6.4 8.4 8.4 5 12 1.8C15.6 5 17.6 8.4 17.4 12.6ZM13.5 10.6A1.5 1.5 0 1 0 10.5 10.6A1.5 1.5 0 1 0 13.5 10.6ZM11.55 12.3H12.45V19.4H11.55Z'/>",
	"triangle-brush": "<path d='M3.4 6.1C8.3 5.2 15 5 20.6 6.3C18.1 10.4 15 15 12.4 19.7C12.1 20.2 11.6 20.1 11.4 19.6C9.3 15.1 6.6 10.5 3.4 6.1Z'/><circle cx='21.6' cy='5.2' r='1'/>",
	leaf: "<path fill-rule='evenodd' d='M4.5 19.5C4.5 10.6 10.6 4.2 20.2 3.8C20.2 13.6 13.6 19.5 4.5 19.5ZM6.2 18.4Q11.6 12.4 17.6 6.4Q12.4 13.2 6.8 19Z'/><path d='M2.8 21.2L6.4 17.6' stroke='#000' stroke-width='1.6' stroke-linecap='round'/>",
	compass: "<path d='M12 22.2L6.6 9.4L12 12.2L17.4 9.4Z'/><circle cx='12' cy='4.6' r='2'/>",
	pendant: "<path fill-rule='evenodd' d='M12 2.2A2.3 2.3 0 1 0 12 6.8A2.3 2.3 0 1 0 12 2.2ZM12 3.4A1.1 1.1 0 1 1 12 5.6A1.1 1.1 0 1 1 12 3.4Z'/><path d='M12 8C14.6 11.4 17 13.9 17 16.8A5 5 0 0 1 7 16.8C7 13.9 9.4 11.4 12 8Z'/>",
	crescent: "<path d='M14.6 3.6A8.6 8.6 0 1 0 20.6 16.4A6.8 6.8 0 0 1 14.6 3.6Z'/><path d='M19.4 3.2Q19.8 6.2 22.6 6.6Q19.8 7 19.4 10Q19 7 16.2 6.6Q19 6.2 19.4 3.2Z'/>",
	bubbles: "<path fill-rule='evenodd' d='M9.5 11.5A5.5 5.5 0 1 0 9.5 22.5A5.5 5.5 0 1 0 9.5 11.5ZM7.6 14.2A1.3 1.3 0 1 0 7.6 16.8A1.3 1.3 0 1 0 7.6 14.2Z'/><circle cx='16.8' cy='8.6' r='3.1'/><circle cx='20.4' cy='3.2' r='1.8'/>",
	sword: "<path d='M12 22.6L9.6 13.6V4.6H14.4V13.6Z'/><rect x='7' y='2.4' width='10' height='2' rx='.6'/>",
	dian: "<path transform='translate(3 2)' d='M3 2 C7 2 13 6 15.5 12 C17 16 14 19.5 10.5 18 C7 16.5 5 10 2.4 4.6 C1.8 3.2 2 2 3 2Z'/>",
	"brush-tick": "<defs><linearGradient id='t' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#000'/><stop offset='.5' stop-color='#000'/><stop offset='.8' stop-color='#000' stop-opacity='.4'/><stop offset='1' stop-color='#000' stop-opacity='0'/></linearGradient></defs><rect x='9.5' y='4.2' width='5' height='19' rx='2' fill='url(#t)' transform='skewY(-8)'/>",
	seal: "<rect x='6.5' y='6.5' width='11' height='11' rx='1.4'/>",
	strawberry: "<path fill-rule='evenodd' d='M12 6.5C17.5 6.5 20 10 18.6 14.8C17.4 18.8 14 21.6 12 22.5C10 21.6 6.6 18.8 5.4 14.8C4 10 6.5 6.5 12 6.5ZM8.6 11.5a.75 1.05 0 1 0 1.5 0a.75 1.05 0 1 0-1.5 0ZM14 11.5a.75 1.05 0 1 0 1.5 0a.75 1.05 0 1 0-1.5 0ZM11.25 14.4a.75 1.05 0 1 0 1.5 0a.75 1.05 0 1 0-1.5 0ZM9.1 17.2a.7 1 0 1 0 1.4 0a.7 1 0 1 0-1.4 0ZM13.5 17.2a.7 1 0 1 0 1.4 0a.7 1 0 1 0-1.4 0Z'/><path d='M6.6 6.6L10.2 6.4L12 2.2L13.8 6.4L17.4 6.6L14.4 8.6H9.6Z'/>",
	ribbon: "<path d='M12 10.5C9.5 7 5.5 5 3.5 6.5C2 7.6 2.4 12.4 4 13.6C6 15 9.6 13.4 12 11.5ZM12 10.5C14.5 7 18.5 5 20.5 6.5C22 7.6 21.6 12.4 20 13.6C18 15 14.4 13.4 12 11.5Z'/><circle cx='12' cy='11' r='2.3'/><path d='M10.8 12.5L8 19.5L10.2 18.6L11.2 20.6L12.4 13ZM13.2 12.5L16 19.5L13.8 18.6L12.8 20.6L11.6 13Z'/>",
	"blood-drop": "<path d='M12 2.5C15.5 8 18.5 11.6 18.5 15.4A6.5 6.5 0 0 1 5.5 15.4C5.5 11.6 8.5 8 12 2.5Z'/>",
	eye: "<path fill-rule='evenodd' d='M1.8 12C5 6.8 8.4 5 12 5S19 6.8 22.2 12C19 17.2 15.6 19 12 19S5 17.2 1.8 12ZM12 8.4A3.6 3.6 0 1 0 12 15.6A3.6 3.6 0 1 0 12 8.4Z'/><circle cx='12' cy='12' r='1.8'/>",
	reticle: "<path fill='none' stroke='#000' stroke-width='2' d='M3.5 8V3.5H8M16 3.5H20.5V8M20.5 16V20.5H16M8 20.5H3.5V16'/><path d='M12 7.5L16.5 12L12 16.5L7.5 12Z'/>",
	hazard: "<path fill-rule='evenodd' d='M12 2.6L22.6 20.8H1.4ZM11 8.6H13L12.7 14.8H11.3ZM12 16.2A1.3 1.3 0 1 0 12 18.8A1.3 1.3 0 1 0 12 16.2Z'/>",
	heart: "<path d='M12 20.5C5.5 16 2.5 12.4 2.5 8.6C2.5 5.8 4.7 3.8 7.3 3.8C9.3 3.8 10.9 4.9 12 6.6C13.1 4.9 14.7 3.8 16.7 3.8C19.3 3.8 21.5 5.8 21.5 8.6C21.5 12.4 18.5 16 12 20.5Z'/>",
	"angel-wing": "<path transform='translate(2.8 15.2) rotate(-14) scale(.17)' d='M24 -26 C46 -42 70 -58 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 22 58 14 47 C-2 42 -12 24 -11 8 C-10 -6 4 -18 24 -26 Z'/>"
}), Ue = Object.freeze({
	tap: {
		keyframes: "0%,100%{transform:translateY(-1.5px);}50%{transform:translateY(2.5px);}",
		timing: "1.5s cubic-bezier(.45,0,.55,1) infinite",
		origin: "50% 50%"
	},
	"tap-soft": {
		keyframes: "0%,100%{transform:translateY(-1px);opacity:.45;}50%{transform:translateY(2px);opacity:1;}",
		timing: "1.8s ease-in-out infinite",
		origin: "50% 50%"
	},
	"tap-hop": {
		keyframes: "0%,100%{transform:translateY(0) scale(1.08,.92);}15%{transform:translateY(0) scale(1);}45%{transform:translateY(-4px);}75%{transform:translateY(0) scale(1);}",
		timing: "1.4s ease-in-out infinite",
		origin: "50% 100%"
	},
	"tap-steps": {
		keyframes: "0%{transform:translateY(0);}25%{transform:translateY(-4px);}50%{transform:translateY(0);}75%{transform:translateY(1.5px) scale(1.12,.86);}",
		timing: ".9s steps(1,end) infinite",
		origin: "50% 100%"
	},
	"tap-breath": {
		keyframes: "0%,100%{opacity:.35;}50%{opacity:1;}",
		timing: "2.4s ease-in-out infinite",
		origin: "50% 50%"
	}
});
function We(e) {
	return `url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>${He[e] ?? He.diamond}</svg>`.replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E")}")`;
}
var C = (e, t, n = "tap") => ({
	shape: e,
	color: t,
	animation: n
});
function Ge(e) {
	let t = Ue[e.animation];
	return `--igs-cw-mask:${We(e.shape)};--igs-cw-anim:igs-cw-${e.animation} ${t.timing};--igs-cw-origin:${t.origin};--igs-cw-color:${e.color};`;
}
function Ke(e, t) {
	return `${o(e)}{${Ge(t)}}`;
}
var qe = [
	...Object.entries(Ue).map(([e, t]) => `@keyframes igs-cw-${e}{${t.keyframes}}`),
	"@keyframes igs-cw-in{0%{opacity:0;}100%{opacity:1;}}",
	`${r} .igs-text[data-igs-wait]::after{content:"";display:inline-block;width:.9em;height:.9em;margin-left:.25em;vertical-align:middle;pointer-events:none;background-color:var(--igs-cw-color,currentColor);-webkit-mask:var(--igs-cw-mask) center/contain no-repeat;mask:var(--igs-cw-mask) center/contain no-repeat;transform-origin:var(--igs-cw-origin,50% 50%);animation:var(--igs-cw-anim),igs-cw-in .35s ease-out backwards;}`,
	`${r} .igs-text[data-igs-wait][data-igs-typewriter="running"]::after{opacity:0;animation:none;}`,
	`@media (prefers-reduced-motion: reduce){${r} .igs-text[data-igs-wait]::after{animation:none!important;}}`
].join("\n");
// src/skins/parts/title-card.ts
function w(e, t = "modern") {
	let n = `${r}[data-igs-dialog-skin="${e}"] .stgal-title-card`;
	return t === "modern" ? `${n}:not([data-stgal-ancient])` : t === "ancient" ? `${n}[data-stgal-ancient]` : n;
}
var Je = (e) => `-webkit-mask:${e} center/contain no-repeat;mask:${e} center/contain no-repeat;`, Ye = (e, t, n) => `content:"";display:inline-block;width:${e}px;height:${e}px;margin:0 .55em;vertical-align:.08em;background:${t};${Je(n)}`, Xe = "left:50%;right:auto;transform:translateX(-50%);min-width:min(300px,72%);max-width:86%;box-sizing:border-box;padding:16px 44px 14px;gap:4px;", Ze = (e, t) => `margin-top:4px;padding:1px 12px;border-radius:999px;background:${e};color:${t};text-shadow:none;letter-spacing:.12em;opacity:1;`;
function Qe(e, t) {
	let n = w(e);
	return [`${n}{${Xe}${t}}`, `${n}::before,${n}::after{display:none;}`];
}
// src/skins/themes/gradient-veil.ts
var $e = "gradient-veil", et = [
	v($e, {
		height: 176,
		text: {
			top: 30,
			speakerTop: 52,
			right: 64,
			bottom: 26,
			left: 64
		},
		rise: 0,
		flush: !0,
		frameCss: `background:transparent;${f}`,
		speakerCss: `left:64px;top:14px;${p}max-width:calc(100% - 128px);height:30px;line-height:30px;padding:0 2px;background:none;border:0;border-bottom:1px solid rgba(255,238,184,.55);font-size:19px;font-weight:600;letter-spacing:.08em;text-shadow:0 1px 3px rgba(0,0,0,.9);`,
		textCss: `letter-spacing:.04em;text-shadow:${u("rgba(0,0,0,.35)")},0 1px 3px rgba(0,0,0,.9);`
	}),
	`${r} .igs-dialog-gradient-veil{display:none;}`,
	`${o($e)} .igs-dialog-gradient-veil{display:block;position:absolute;inset-inline:0;bottom:0;z-index:0;width:100%;height:var(--igs-gradient-veil-height,60%);pointer-events:none;background:linear-gradient(to top,var(--igs-gradient-veil-color,rgba(0,0,0,.85)) 0%,transparent 100%);}`,
	`@container stgal-stage (max-width:640px){${o($e)} .igs-dialog{padding-left:22px;padding-right:22px;}${o($e)} .igs-dialog .igs-speaker{left:22px;max-width:calc(100% - 44px);}}`
].join("\n"), tt = w($e), nt = {
	id: $e,
	titleCard: { css: [`${tt}{padding:28px 0 24px;background:radial-gradient(ellipse 46% 50% at 50% 50%,var(--igs-gradient-veil-color,rgba(0,0,0,.85)),transparent 74%);}`, `${tt}::before,${tt}::after{display:none;}`].join("\n") },
	name: "渐变黑幕",
	desc: "没有边框，舞台底部一层由下往上渐隐的黑幕托住文字，最不挡画面。",
	tone: "dark",
	palette: {
		bg: "#111114",
		fg: "#f4f4f6",
		bar: "#18181c",
		stage: ["#2a2a34", "#0c0c10"],
		logBg: "#0f0f12",
		accent: "#ffeeb8",
		accentFg: "#1a1408",
		nameBg: "rgba(255,238,184,.22)",
		nameFg: "#ffeeb8"
	},
	logReader: {
		ring: "inset 0 0 0 1px #4a4752",
		plate: "#26242b",
		chip: { radius: 99 }
	},
	typography: {
		nameAlign: "left",
		nameFont: b,
		textFont: b,
		thoughtFont: b,
		narrationFont: b,
		nameColor: "#ffeeb8",
		textColor: "#f4f4f6",
		thoughtColor: "#c8c8dc",
		narrationColor: "#f4f4f6"
	},
	waitMark: C("triangle-hollow", "rgba(255,255,255,.92)", "tap-soft"),
	dialogCss: et,
	choiceCss: ve($e, {
		"": "box-sizing:border-box;min-height:42px;padding:9px 36px;border:0;border-radius:0;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.62) 18%,rgba(0,0,0,.62) 82%,rgba(0,0,0,0));color:#fff;letter-spacing:.1em;text-shadow:0 1px 3px rgba(0,0,0,.9);",
		":hover": "background:linear-gradient(90deg,rgba(0,0,0,0),rgba(40,32,10,.78) 18%,rgba(40,32,10,.78) 82%,rgba(0,0,0,0));color:#ffeeb8;"
	}),
	hud: {
		neutral: "rgba(255,255,255,.8)",
		toast: "background:rgba(0,0,0,.62);border:0;border-radius:0;box-shadow:none;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.9);",
		panel: "background:linear-gradient(90deg,rgba(0,0,0,.5),rgba(0,0,0,.3) 75%,transparent);border-radius:0;-webkit-backdrop-filter:none;backdrop-filter:none;",
		emotion: `padding:0 ${g(2)};border:0;border-bottom:1px solid rgba(255,238,184,.7);border-radius:0;background:transparent;color:#fff;letter-spacing:.12em;text-shadow:0 1px 3px rgba(0,0,0,.9);`,
		avatar: "filter:drop-shadow(0 2px 6px rgba(0,0,0,.6));",
		placeholder: "background:rgba(0,0,0,.5);color:rgba(255,255,255,.7);",
		track: `height:${g(3)};border-radius:0;background:rgba(255,255,255,.2);`,
		fill: "border-radius:0;"
	},
	item: {
		mention: "#ffe08a",
		ink: "#ffffff",
		card: "background:linear-gradient(90deg,rgba(0,0,0,.66),rgba(0,0,0,.5) 80%,rgba(0,0,0,.3));border:0;border-radius:0;box-shadow:inset 0 -1px 0 rgba(255,238,184,.7);text-shadow:0 1px 3px rgba(0,0,0,.9);-webkit-backdrop-filter:none;backdrop-filter:none;",
		before: "left:0;top:0;bottom:0;width:2px;",
		icon: "background:rgba(255,255,255,.1);border-radius:2px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);color:#fff;"
	}
}, rt = "frosted-glass", it = "background:rgba(31,34,37,.62);border:1px solid rgba(255,255,255,.14);border-radius:14px;box-shadow:0 8px 32px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.08);-webkit-backdrop-filter:blur(14px) saturate(1.15);backdrop-filter:blur(14px) saturate(1.15);", at = v(rt, {
	height: 168,
	text: {
		top: 22,
		speakerTop: 30,
		right: 32,
		bottom: 20,
		left: 32
	},
	rise: 18,
	frameCss: it,
	speakerCss: `left:22px;top:-18px;${p}max-width:calc(100% - 44px);height:34px;line-height:32px;padding:0 18px;background:rgba(31,34,37,.82);border:1px solid rgba(255,255,255,.18);border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.3);font-size:15px;font-weight:600;letter-spacing:.1em;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);`,
	textCss: "letter-spacing:.04em;"
}), ot = {
	id: rt,
	name: "磨砂玻璃",
	desc: "半透明深灰磨砂卡片，圆角胶囊名牌，干净中性、不抢画面。",
	tone: "dark",
	palette: {
		bg: "#15171a",
		fg: "#ecebe6",
		bar: "#1d2024",
		stage: ["#2b3036", "#101215"],
		logBg: "#121417",
		accent: "#ece6da",
		accentFg: "#15171a",
		nameBg: "rgba(255,255,255,.16)",
		nameFg: "#ffffff"
	},
	logReader: {
		ring: "inset 0 0 0 1px #4a4a50, inset 0 1px 0 #5c5c63",
		plate: "#2c2c2f",
		chip: { radius: 6 }
	},
	typography: {
		nameAlign: "left",
		nameFont: b,
		textFont: b,
		thoughtFont: b,
		narrationFont: b,
		nameColor: "#ffffff",
		textColor: "#f4f4f6",
		thoughtColor: "#b8bcc6",
		narrationColor: "#e6e6ea"
	},
	waitMark: C("diamond", "rgba(236,230,218,.95)"),
	dialogCss: at,
	choiceCss: ve(rt, {
		"": `box-sizing:border-box;min-height:42px;padding:9px 32px;${it}border-radius:999px;color:#f4f4f6;letter-spacing:.08em;`,
		":hover": "background:rgba(60,66,74,.78);border-color:rgba(255,255,255,.3);"
	}),
	hud: {
		neutral: "#c9ccd4",
		panel: `background:rgba(31,34,37,.62);border:1px solid rgba(255,255,255,.14);border-radius:${g(12)};-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);`,
		emotion: `padding:${g(1)} ${g(10)};border:1px solid rgba(255,255,255,.2);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;`,
		track: `height:${g(5)};border-radius:999px;background:rgba(255,255,255,.14);`,
		fill: "border-radius:999px;"
	},
	item: {
		mention: "#ffd98a",
		ink: "#f2f3f7",
		card: "background:#1e2028;border:1px solid #4a4e5c;border-radius:12px;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 4px 16px rgba(0,0,0,.35);",
		before: "left:7px;top:9px;bottom:9px;width:3px;border-radius:2px;",
		icon: "background:#2c2f3a;border-radius:8px;box-shadow:inset 0 0 0 1px #4a4e5c;"
	}
}, st = "elegant-european", ct = 76, lt = 168, ut = {
	width: 220,
	height: 18,
	topLine: 12,
	bottomLine: 6
}, dt = "rgba(255,255,255,.5)", ft = de("elegant-european", "dialog.png"), pt = "M113.4 12H119C123 12 123.4 5 128 5C132 5 133.6 9.6 130.2 10.1C128.2 10.4 127.5 8.1 129.2 7.7M128 12H146M134 12Q137.5 7.4 142.4 8.6Q138.6 10.4 134 12ZM146 12C149.4 12 150 7.2 154 7.2C157 7.2 157.6 10.6 155.1 10.8C153.7 10.9 153.4 9.3 154.5 9.1M146 12H158C162 12 163 9.4 167 9.4S171 12 175 12C178 12 179 10.6 182 10.6S185 12 188 12";
function mt(e) {
	let { width: t, height: n } = ut, r = (e) => `<path d="M110 2L116 9L110 16L104 9Z"/><path d="M110 6.4L112.2 9L110 11.6L107.8 9Z" ${e}/><circle cx="110" cy=".9" r=".9" ${e}/><path d="${pt}"/><path d="${pt}" transform="matrix(-1 0 0 1 220 0)"/>`;
	return d(`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}"><g transform="${e ? `matrix(1 0 0 -1 0 ${n + .5})` : "translate(0 .5)"}" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#000" stroke-opacity=".45" stroke-width="1.6" transform="translate(0 .8)">${r("fill=\"#000\" fill-opacity=\".45\" stroke=\"none\"")}</g><g stroke="#fff" stroke-opacity=".82">${r("fill=\"#fff\" fill-opacity=\".82\" stroke=\"none\"")}</g><path d="M0 12H32M188 12H220" stroke="#fff" stroke-opacity=".5" stroke-linecap="butt"/></g></svg>`);
}
function ht(e) {
	let t = `calc(50% - ${ut.width / 2}px) 1px`;
	return {
		image: `linear-gradient(90deg,rgba(255,255,255,0) 15px,${dt} 100px),linear-gradient(270deg,rgba(255,255,255,0) 15px,${dt} 100px)`,
		position: `left ${e}px,right ${e}px`,
		size: `${t},${t}`
	};
}
var gt = ht(ct), _t = ht(lt), vt = `${ut.width}px ${ut.height}px`, yt = v(st, {
	height: 192,
	text: {
		top: 88,
		speakerTop: 88,
		right: 72,
		bottom: 30,
		left: 72
	},
	rise: 0,
	flush: !0,
	frameCss: `background-color:transparent;background-image:${mt(!1)},${mt(!0)},${gt.image},${_t.image},url("${ft}");background-position:center ${ct - ut.topLine}px,center ${lt - ut.bottomLine}px,${gt.position},${_t.position},0 0;background-size:${vt},${vt},${gt.size},${_t.size},100% 100%;background-repeat:no-repeat;${f}`,
	speakerCss: `left:56px;top:40px;${p}max-width:calc(100% - 112px);height:32px;line-height:32px;padding:0;background:none;border:0;font-size:22px;font-weight:400;letter-spacing:.06em;text-shadow:${u("rgba(0,0,0,.55)")},0 1px 0 rgba(0,0,0,.9);`,
	textCss: `letter-spacing:.06em;text-shadow:${u("rgba(0,0,0,.55)")},0 1px 0 rgba(0,0,0,.85);`
}), bt = "linear-gradient(90deg,rgba(236,232,244,0),rgba(236,232,244,.5) 18%,rgba(236,232,244,.5) 82%,rgba(236,232,244,0))", xt = {
	id: st,
	name: "优雅欧式",
	desc: "通栏黑纱上下两道银线，正中卷草饰纹，花体名字，像宫廷剧的字幕。",
	tone: "dark",
	palette: {
		bg: "#101018",
		fg: "#eeeaf3",
		bar: "#191824",
		stage: ["#25223a", "#0c0c14"],
		logBg: "#0e0e16",
		accent: "#8f7fd0",
		accentFg: "#ffffff",
		nameBg: "rgba(120,100,200,.55)",
		nameFg: "#ffffff"
	},
	logReader: {
		ring: "inset 0 0 0 1px #8a7db8",
		radius: 16,
		plate: "#2c2a3e",
		chip: {
			radius: 99,
			bg: "#363350",
			ink: "#c3b4e6"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: Ie,
		textFont: y,
		thoughtFont: y,
		narrationFont: y,
		nameColor: "#ffffff",
		textColor: "#eeeaf3",
		thoughtColor: "#c3b4e6",
		narrationColor: "#d4cfdc"
	},
	waitMark: C("pendant", "#dccff7", "tap-soft"),
	dialogCss: yt,
	choiceCss: ve(st, {
		"": `box-sizing:border-box;min-height:44px;padding:10px 40px;border:0;border-radius:0;background:${bt} left top/100% 1px no-repeat,${bt} left bottom/100% 1px no-repeat,linear-gradient(90deg,rgba(8,8,16,0),rgba(8,8,16,.55) 20%,rgba(8,8,16,.55) 80%,rgba(8,8,16,0));box-shadow:none;color:#eeeaf3;letter-spacing:.12em;text-shadow:0 1px 3px rgba(0,0,0,.8);`,
		":hover": `background:${bt} left top/100% 1px no-repeat,${bt} left bottom/100% 1px no-repeat,linear-gradient(90deg,rgba(96,78,168,0),rgba(96,78,168,.72) 22%,rgba(112,92,186,.78) 50%,rgba(96,78,168,.72) 78%,rgba(96,78,168,0));color:#fff;text-shadow:0 0 8px rgba(196,176,255,.6);`
	}),
	hud: {
		neutral: "#d4cfdc",
		toast: "background:rgba(6,6,12,.82);border:0;border-bottom:1px solid rgba(196,176,255,.65);border-radius:0;box-shadow:0 0 12px rgba(150,120,255,.35);color:#eeeaf3;",
		panel: "background:linear-gradient(90deg,rgba(236,232,244,.5),rgba(236,232,244,0)) left top/100% 1px no-repeat,linear-gradient(90deg,rgba(236,232,244,.5),rgba(236,232,244,0)) left bottom/100% 1px no-repeat,linear-gradient(90deg,rgba(6,6,12,.72),rgba(6,6,12,.5) 70%,rgba(6,6,12,0));border:0;border-radius:0;box-shadow:none;",
		ink: "#e4dfeb",
		emotion: `padding:${g(1)} ${g(4)} ${g(1)} ${g(14)};border:0;border-bottom:1px solid rgba(196,176,255,.65);border-radius:0;background:transparent;color:#eeeaf3;letter-spacing:.14em;text-shadow:0 0 8px rgba(160,136,255,.7),0 1px 3px rgba(0,0,0,.9);position:relative;`,
		emotionBefore: `content:"\\2727";position:absolute;left:0;top:50%;transform:translateY(-50%);font-size:${g(9)};color:#c4b0ff;`,
		avatar: `filter:${_("rgba(236,232,244,.85)", 1)} drop-shadow(0 0 5px rgba(150,120,255,.6));`,
		placeholder: "background:radial-gradient(circle at 50% 30%,rgba(112,92,186,.55),rgba(12,12,22,.8));color:#e4dfeb;",
		placeholderSvg: "stroke:#e4dfeb;stroke-width:1;",
		track: `height:${g(2)};border:0;border-radius:0;background:rgba(236,232,244,.2);overflow:visible;`,
		fill: `background:${m(88, "#c4b0ff")} !important;border-radius:0;box-shadow:0 0 6px ${m(92, "#c4b0ff")};`,
		value: "font-weight:400;"
	},
	item: {
		mention: "#c9b8ff",
		ink: "#e4dfeb",
		card: "background:linear-gradient(90deg,rgba(6,6,12,.9),rgba(6,6,12,.74));border:0;border-radius:0;box-shadow:inset 0 1px 0 rgba(236,232,244,.5),inset 0 -1px 0 rgba(236,232,244,.3),0 4px 16px rgba(0,0,0,.4);-webkit-backdrop-filter:none;backdrop-filter:none;",
		before: "left:0;bottom:0;width:62%;height:1px;background:linear-gradient(90deg,var(--igs-item-mark),transparent);",
		after: "right:7px;top:3px;content:\"\\2727\";font-size:11px;line-height:1;color:#c4b0ff;",
		icon: "background:radial-gradient(circle at 50% 30%,#3d3470,#0c0c16 80%);border-radius:2px;box-shadow:inset 0 0 0 1px rgba(236,232,244,.4);color:#e4dfeb;"
	},
	extraCss: he("elegant-european", { veil: "linear-gradient(180deg,rgba(6,6,12,0),rgba(6,6,12,.72) 28%,rgba(6,6,12,.78))" })
}, St = "magic-academy", Ct = a(St), T = "var(--igs-ma-metal,#cfd5f2)", E = "var(--igs-ma-hi,#f3f1ff)", wt = "var(--igs-ma-veil,#1b1a44)", D = (e, t) => `color-mix(in srgb,${e} ${t}%,transparent)`, O = (e) => D(wt, e), Tt = "M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0Z", Et = d(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${Tt}"/></svg>`), Dt = (e, t, n, r) => `<path d="${Tt}" transform="translate(${e - n / 2} ${t - n / 2}) scale(${n / 24})" fill="#fff" fill-opacity="${r}"/>`, Ot = 46, kt = {
	width: 64,
	height: 26
}, At = d(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="26" viewBox="0 0 64 26"><mask id="m"><rect width="64" height="26" fill="#fff"/><circle cx="21.4" cy="11.6" r="6.4" fill="#000"/></mask><circle cx="18" cy="13" r="7.2" fill="#fff" mask="url(#m)"/>${Dt(32, 13, 16, 1)}<circle cx="43.5" cy="8.5" r="1.1" fill="#fff"/><circle cx="46.5" cy="16" r=".75" fill="#fff" fill-opacity=".8"/></svg>`), jt = d(`<svg xmlns="http://www.w3.org/2000/svg" width="132" height="36" viewBox="0 0 132 36"><path d="M4 26L30 14L58 20L86 6L124 16M58 20L66 32" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width=".7"/>${[
	[
		4,
		26,
		1.2
	],
	[
		30,
		14,
		1.6
	],
	[
		58,
		20,
		1.3
	],
	[
		86,
		6,
		1.8
	],
	[
		124,
		16,
		1.2
	],
	[
		66,
		32,
		1
	]
].map(([e, t, n]) => `<circle cx="${e}" cy="${t}" r="${n}" fill="#fff" fill-opacity=".75"/>`).join("")}</svg>`), Mt = d(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="184" viewBox="0 0 1000 184" preserveAspectRatio="none">${Dt(150, 22, 11, .9)}${Dt(352, 30, 7, .7)}${Dt(612, 18, 8, .75)}${Dt(28, 122, 8, .6)}${Dt(974, 98, 9, .65)}${Dt(950, 166, 6, .5)}</svg>`), Nt = d(`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">${[
	[
		6,
		12,
		1
	],
	[
		17,
		34,
		1.3
	],
	[
		24,
		8,
		.8
	],
	[
		33,
		40,
		1
	],
	[
		46,
		14,
		1.1
	],
	[
		55,
		32,
		.8
	],
	[
		68,
		10,
		1
	],
	[
		77,
		38,
		1.2
	],
	[
		93,
		22,
		.9
	],
	[
		3,
		72,
		.9
	],
	[
		97,
		60,
		1
	],
	[
		12,
		92,
		.8
	],
	[
		88,
		86,
		.9
	],
	[
		40,
		94,
		.7
	],
	[
		64,
		90,
		.8
	]
].map(([e, t, n], r) => `<circle cx="${e}%" cy="${t}%" r="${n}" fill="#f0f0ff" fill-opacity="${r % 3 ? .5 : .85}"/>`).join("")}</svg>`), Pt = (e, t) => D(`color-mix(in srgb,${wt} ${t}%,#04040a)`, e), Ft = (e) => `linear-gradient(${e},transparent 3%,${D(T, 70)} 34%)`, It = `calc(50% - ${kt.width / 2 + 6}px) 1px`, Lt = [
	v(St, {
		height: 184,
		text: {
			top: 58,
			speakerTop: 60,
			right: 72,
			bottom: 20,
			left: 72
		},
		rise: 0,
		flush: !0,
		frameCss: `background-color:transparent;background-image:${Ft("90deg")},${Ft("270deg")},${jt},${Nt},radial-gradient(ellipse 28% 70px at 50% ${Ot}px,${D(T, 16)},transparent),linear-gradient(180deg,transparent 0,${O(28)} ${Ot}px,${Pt(72, 45)} 43%,${Pt(84, 30)});background-position:left ${Ot}px,right ${Ot}px,right 56px top 4px,0 0,0 0,0 0;background-size:${It},${It},132px 36px,100% 100%,100% 100%,100% 100%;background-repeat:no-repeat;${f}`,
		speakerCss: `left:56px;top:8px;${p}max-width:calc(100% - 112px);height:34px;line-height:34px;padding:0 0 0 24px;background:none;border:0;font-size:21px;font-weight:400;letter-spacing:.1em;text-shadow:${u("rgba(8,8,30,.45)")},0 0 12px ${D(E, 55)};`,
		textCss: `letter-spacing:.06em;text-shadow:${u("rgba(8,8,30,.4)")},0 1px 2px rgba(6,6,24,.85);`
	}),
	c(`${Ct} .igs-speaker::before{content:"";position:absolute;left:2px;top:50%;width:13px;height:13px;margin-top:-7px;background:${E};-webkit-mask:${Et} center/contain no-repeat;mask:${Et} center/contain no-repeat;filter:drop-shadow(0 0 3px ${D(E, 80)});}`),
	c(`${Ct}::after{content:"";position:absolute;left:50%;top:${Ot - kt.height / 2}px;width:${kt.width}px;height:${kt.height}px;transform:translateX(-50%);background:${E};-webkit-mask:${At} center/100% 100% no-repeat;mask:${At} center/100% 100% no-repeat;filter:drop-shadow(0 0 4px ${D(E, 75)});pointer-events:none;}`),
	`${Ct}::before{content:"";position:absolute;inset:0;background:${Mt} 0 0/100% 100% no-repeat;pointer-events:none;opacity:.5;animation:igs-ma-twinkle 4.8s ease-in-out infinite alternate;will-change:opacity;}`,
	"@keyframes igs-ma-twinkle{0%{opacity:.25}55%{opacity:.9}100%{opacity:.5}}",
	`${r}[data-igs-paused] .igs-dialog[data-igs-dialog-skin="${St}"]::before{animation-play-state:paused;}`,
	`@media (prefers-reduced-motion: reduce){${Ct}::before{animation:none;opacity:.6;}}`,
	`@container stgal-stage (max-width:640px){${c(`${Ct},${Ct}[data-igs-has-speaker="1"]{padding-left:36px;padding-right:36px;}${Ct} .igs-speaker{left:24px;max-width:calc(100% - 48px);}`)}}`
].join("\n"), Rt = w(St), zt = {
	id: St,
	titleCard: { css: [`${Rt} .stgal-title-main::before,${Rt} .stgal-title-main::after{${Ye(13, E, Et)}filter:drop-shadow(0 0 4px ${D(E, 80)});}`].join("\n") },
	name: "魔法星夜",
	desc: "暮色薄纱上一道银线，正中月牙星徽，淡星座与四芒星缓缓闪烁。",
	tone: "dark",
	palette: {
		bg: "#121230",
		fg: "#ecebf7",
		bar: "#1b1a40",
		stage: ["#2a2860", "#0c0b22"],
		logBg: "#0f0f28",
		accent: "#8d95e0",
		accentFg: "#0c0b22",
		nameBg: "rgba(120,128,210,.5)",
		nameFg: "#f3f1ff"
	},
	logReader: {
		ring: "inset 0 0 0 1px var(--igs-ma-metal,#cfd5f2)",
		radius: 6,
		plate: "#20212c",
		chip: {
			radius: 99,
			ink: "var(--igs-ma-metal,#cfd5f2)"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: Fe,
		textFont: S,
		thoughtFont: S,
		narrationFont: S,
		nameColor: "#f1effb",
		textColor: "#ecebf7",
		thoughtColor: "#b8c3ff",
		narrationColor: "#c9c7dd"
	},
	waitMark: C("crescent", "#f0cf78"),
	dialogCss: Lt,
	choiceCss: ve(St, {
		"": `box-sizing:border-box;min-height:44px;padding:10px 44px;border:0;border-radius:0;background:linear-gradient(90deg,transparent,${D(T, 60)},transparent) left top/100% 1px no-repeat,linear-gradient(90deg,transparent,${D(T, 35)},transparent) left bottom/100% 1px no-repeat,linear-gradient(90deg,transparent,${O(74)} 20%,${O(74)} 80%,transparent);box-shadow:none;color:#ecebf7;letter-spacing:.12em;text-shadow:0 1px 3px rgba(6,6,24,.85);`,
		"::before": `content:"";position:absolute;left:50%;top:-5px;width:10px;height:10px;margin-left:-5px;background:${E};-webkit-mask:${Et} center/contain no-repeat;mask:${Et} center/contain no-repeat;opacity:.55;transition:opacity .2s,filter .2s;`,
		":hover": `background:linear-gradient(90deg,transparent,${D(E, 90)},transparent) left top/100% 1px no-repeat,linear-gradient(90deg,transparent,${D(E, 55)},transparent) left bottom/100% 1px no-repeat,radial-gradient(ellipse 45% 120% at 50% 50%,${D(T, 22)},transparent),linear-gradient(90deg,transparent,${O(84)} 16%,${O(84)} 84%,transparent);color:#fff;text-shadow:0 0 10px ${D(E, 60)},0 1px 3px rgba(6,6,24,.85);`,
		":hover::before": `opacity:1;filter:drop-shadow(0 0 4px ${E});`,
		":active": "transform:translateY(1px);"
	}),
	hud: {
		neutral: "#c8c6dc",
		toast: `background:linear-gradient(180deg,${O(82)},${O(90)});border:0;border-bottom:1px solid ${D(T, 65)};border-radius:0;box-shadow:0 0 14px ${D(E, 22)};color:#ecebf7;`,
		panel: `background:linear-gradient(90deg,${D(T, 60)},transparent) left top/100% 1px no-repeat,linear-gradient(90deg,${D(T, 40)},transparent) left bottom/100% 1px no-repeat,linear-gradient(90deg,${O(80)},${O(56)} 70%,transparent);border:0;border-radius:0;box-shadow:none;`,
		ink: "#e6e4f2",
		emotion: `padding:${g(1)} ${g(4)} ${g(1)} ${g(16)};border:0;border-bottom:1px solid ${D(T, 65)};border-radius:0;background:transparent;color:#f1effa;letter-spacing:.14em;text-shadow:0 0 8px ${D(E, 60)},0 1px 3px rgba(0,0,0,.9);position:relative;`,
		emotionBefore: `content:"";position:absolute;left:0;top:50%;width:${g(9)};height:${g(9)};margin-top:${g(-4.5)};background:${E};-webkit-mask:${Et} center/contain no-repeat;mask:${Et} center/contain no-repeat;`,
		avatar: `filter:${_(D(T, 85), 1)} drop-shadow(0 0 5px ${D(E, 55)});`,
		placeholder: `background:radial-gradient(circle at 50% 30%,${D(T, 30)},${O(90)});color:${E};`,
		placeholderSvg: `stroke:${E};stroke-width:1.1;`,
		track: `height:${g(2)};border:0;border-radius:0;background:${D(T, 22)};overflow:visible;`,
		fill: `background:${m(88, E)} !important;border-radius:0;box-shadow:0 0 6px ${m(92, E)};`,
		value: "font-weight:400;"
	},
	item: {
		mention: "#ffd98f",
		ink: "#e6e4f2",
		card: `background:${O(90)};border:0;border-radius:0;box-shadow:inset 0 1px 0 ${D(T, 60)},inset 0 -1px 0 ${D(T, 40)},0 4px 16px rgba(0,0,0,.4);padding-left:20px;padding-right:22px;-webkit-backdrop-filter:none;backdrop-filter:none;`,
		before: `left:7px;top:6px;width:11px;height:11px;background:var(--igs-item-mark);-webkit-mask:${Et} center/contain no-repeat;mask:${Et} center/contain no-repeat;`,
		after: `right:8px;bottom:6px;width:9px;height:9px;background:${T};-webkit-mask:${Et} center/contain no-repeat;mask:${Et} center/contain no-repeat;`,
		icon: `background:radial-gradient(circle at 50% 30%,${D(T, 30)},${O(95)});border-radius:3px;box-shadow:inset 0 0 0 1px ${D(T, 55)};color:#f3f1ff;`
	}
}, Bt = "mermaid-deep", Vt = "var(--igs-mm-veil,#0a2148)", Ht = "var(--igs-mm-line,#c8dcf6)", Ut = "var(--igs-mm-hi,#f3f8ff)", Wt = "var(--igs-mm-glow,#e4c8f0)", Gt = (e, t) => `color-mix(in srgb,${e} ${Math.round(t * 100)}%,transparent)`, k = (e) => Gt(Vt, e), Kt = (e) => Gt(`color-mix(in srgb,${Vt} 42%,#02050a)`, e), A = (e) => Gt(Ht, e), qt = (e) => Gt(Ut, e), Jt = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, Yt = `radial-gradient(circle at 36% 32%,#fff 0,${Ut} 22%,${Ht} 52%,color-mix(in srgb,${Ht} 60%,#2a3a50) 80%,transparent 82%)`, Xt = 46, Zt = {
	width: 88,
	height: 36
}, Qt = Jt("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"88\" height=\"36\" viewBox=\"0 0 64 26\"><path d=\"M30.7 1.5C30.1 6 30.4 10 31 13.2C27.2 12.6 21.8 14.8 17 21.6C20.6 19.6 24.6 19 27.4 19.4C29.4 19.7 30.9 19.2 32 17.9C33.1 19.2 34.6 19.7 36.6 19.4C39.4 19 43.4 19.6 47 21.6C42.2 14.8 36.8 12.6 33 13.2C33.6 10 33.9 6 33.3 1.5Z\" fill=\"#fff\"/><circle cx=\"41.5\" cy=\"6.6\" r=\"1.5\" fill=\"#fff\"/><circle cx=\"45.4\" cy=\"2.6\" r=\".9\" fill=\"#fff\" fill-opacity=\".85\"/></svg>"), $t = (e) => {
	let [t, n] = e === "left" ? ["0", "1"] : ["1", "0"];
	return Jt(`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="8"><defs><linearGradient id="g" x1="${t}" x2="${n}" y1="0" y2="0"><stop offset=".03" stop-color="#fff" stop-opacity="0"/><stop offset=".34" stop-color="#fff"/></linearGradient><mask id="m"><rect width="100%" height="8" fill="url(#g)"/></mask><pattern id="p" width="72" height="8" patternUnits="userSpaceOnUse"><path d="M0 4Q18 1.8 36 4T72 4" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1"/></pattern></defs><rect width="100%" height="8" fill="url(#p)" mask="url(#m)"/></svg>`);
}, en = Jt("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"132\" height=\"36\" viewBox=\"0 0 132 36\"><g fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-width=\".8\"><path d=\"M4 12Q20 6 36 12T68 12T100 12T128 12\" stroke-opacity=\".22\"/><path d=\"M18 22Q32 17 46 22T74 22T102 22\" stroke-opacity=\".16\"/><path d=\"M40 31Q52 27 64 31T88 31\" stroke-opacity=\".1\"/></g></svg>"), tn = (e, t, n, r) => `<ellipse cx="${e}" cy="${t}" rx="${n}" ry="${(n / 5).toFixed(2)}" fill="#fff" fill-opacity="${r}"/>`, nn = Jt(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="184" viewBox="0 0 1000 184" preserveAspectRatio="none">${tn(140, 18, 22, .8)}${tn(176, 26, 10, .55)}${tn(370, 30, 16, .6)}${tn(600, 14, 20, .7)}${tn(632, 22, 9, .5)}${tn(30, 120, 12, .45)}${tn(968, 96, 14, .5)}</svg>`), rn = Jt(`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">${[
	[
		5,
		14,
		2.4
	],
	[
		16,
		36,
		1.4
	],
	[
		26,
		8,
		1.8
	],
	[
		44,
		12,
		1.2
	],
	[
		57,
		34,
		1.6
	],
	[
		70,
		9,
		2.2
	],
	[
		79,
		38,
		1.3
	],
	[
		94,
		20,
		1.8
	],
	[
		3,
		70,
		1.6
	],
	[
		97,
		62,
		2
	],
	[
		11,
		90,
		1.3
	],
	[
		89,
		86,
		1.6
	]
].map(([e, t, n], r) => r % 3 ? `<circle cx="${e}%" cy="${t}%" r="${n}" fill="none" stroke="#e8fbff" stroke-opacity=".5" stroke-width=".7"/>` : `<circle cx="${e}%" cy="${t}%" r="${n * .5}" fill="#e8fbff" fill-opacity=".8"/>`).join("")}</svg>`), an = `calc(50% - ${Zt.width / 2 + 6}px) 8px`, on = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${Bt}"]`, sn = `__ROOT__[data-igs-dialog-skin="${Bt}"]`, cn = [
	v(Bt, {
		height: 184,
		text: {
			top: 58,
			speakerTop: 60,
			right: 72,
			bottom: 20,
			left: 72
		},
		rise: 0,
		flush: !0,
		frameCss: `background-color:transparent;background-image:${$t("left")},${$t("right")},${en},${rn},radial-gradient(ellipse 18% 54px at 50% ${Xt}px,${Gt(Wt, .42)},${Gt(Wt, .14)} 50%,transparent),linear-gradient(180deg,transparent 0,${k(.3)} ${Xt}px,${Kt(.74)} 43%,${Kt(.86)});background-position:left 42px,right 42px,right 56px top 4px,0 0,0 0,0 0;background-size:${an},${an},132px 36px,100% 100%,100% 100%,100% 100%;background-repeat:no-repeat;border:0;border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;`,
		speakerCss: `left:56px;top:8px;width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 112px);height:34px;line-height:34px;padding:0 0 0 24px;background:none;border:0;font-size:21px;font-weight:400;letter-spacing:.1em;text-shadow:${u("rgba(2,20,30,.45)")},0 0 12px ${qt(.5)};`,
		textCss: `letter-spacing:.06em;text-shadow:${u("rgba(2,20,30,.4)")},0 1px 2px rgba(2,12,20,.85);`
	}),
	c(`${on} .igs-speaker::before{content:"";position:absolute;left:2px;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:${Yt};box-shadow:0 0 6px ${qt(.7)};}`),
	c(`${on}::after{content:"";position:absolute;left:50%;top:${Xt - Zt.height / 2}px;width:${Zt.width}px;height:${Zt.height}px;transform:translateX(-50%);background:${Ut};-webkit-mask:${Qt} center/100% 100% no-repeat;mask:${Qt} center/100% 100% no-repeat;filter:drop-shadow(0 0 4px ${qt(.7)}) drop-shadow(0 0 9px ${Gt(Wt, .85)});pointer-events:none;}`),
	`${on}::before{content:"";position:absolute;inset:0;background:${nn} 0 0/100% 100% no-repeat;pointer-events:none;opacity:.45;animation:igs-mm-glint 6.4s ease-in-out infinite alternate;will-change:opacity;}`,
	"@keyframes igs-mm-glint{0%{opacity:.2}50%{opacity:.85}100%{opacity:.4}}",
	`__ROOT__[data-igs-paused] .igs-dialog[data-igs-dialog-skin="${Bt}"]::before{animation-play-state:paused;}`,
	`@media (prefers-reduced-motion: reduce){${on}::before{animation:none;opacity:.55;}}`,
	`@container stgal-stage (max-width:640px){${c(`${on},${on}[data-igs-has-speaker="1"]{padding-left:36px;padding-right:36px;}${on} .igs-speaker{left:24px;max-width:calc(100% - 48px);}`)}}`
].join("\n"), ln = `${sn} .igs-option-bubble`, un = [
	`${ln}{box-sizing:border-box;min-height:44px;padding:10px 44px;border:0;border-radius:0;background:linear-gradient(90deg,transparent,${A(.6)},transparent) left top/100% 1px no-repeat,linear-gradient(90deg,transparent,${A(.35)},transparent) left bottom/100% 1px no-repeat,linear-gradient(90deg,transparent,${k(.78)} 20%,${k(.78)} 80%,transparent);box-shadow:none;color:#e9f8fb;letter-spacing:.12em;text-shadow:0 1px 3px rgba(2,12,20,.85);}`,
	`${ln}::before{content:"";position:absolute;left:50%;top:-4px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:${Yt};opacity:.6;transition:opacity .2s,box-shadow .2s;}`,
	`${ln}:hover{background:linear-gradient(90deg,transparent,${qt(.9)},transparent) left top/100% 1px no-repeat,linear-gradient(90deg,transparent,${qt(.55)},transparent) left bottom/100% 1px no-repeat,radial-gradient(ellipse 45% 120% at 50% 50%,${A(.2)},transparent),linear-gradient(90deg,transparent,${k(.88)} 16%,${k(.88)} 84%,transparent);color:#fff;text-shadow:0 0 10px ${qt(.6)},0 1px 3px rgba(2,12,20,.85);}`,
	`${ln}:hover::before{opacity:1;box-shadow:0 0 6px ${qt(.9)};}`,
	`${ln}:active{transform:translateY(1px);}`
].join("\n"), dn = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, fn = (e, t) => `drop-shadow(${t}px 0 0 ${e}) drop-shadow(-${t}px 0 0 ${e}) drop-shadow(0 ${t}px 0 ${e}) drop-shadow(0 -${t}px 0 ${e})`, pn = (e) => `color-mix(in srgb,var(--igs-hud-fill-color) ${e}%,${Ut})`, mn = Object.freeze({
	neutral: "#bcd6dc",
	toast: `background:linear-gradient(180deg,${k(.84)},${k(.92)});border:0;border-bottom:1px solid ${A(.65)};border-radius:0;box-shadow:0 0 14px ${qt(.2)};color:#e9f8fb;`,
	panel: `background:linear-gradient(90deg,${A(.6)},transparent) left top/100% 1px no-repeat,linear-gradient(90deg,${A(.4)},transparent) left bottom/100% 1px no-repeat,linear-gradient(90deg,${k(.82)},${k(.58)} 70%,transparent);border:0;border-radius:0;box-shadow:none;`,
	ink: "#e2f4f7",
	emotion: `padding:${dn(1)} ${dn(4)} ${dn(1)} ${dn(16)};border:0;border-bottom:1px solid ${A(.65)};border-radius:0;background:transparent;color:#effbfd;letter-spacing:.14em;text-shadow:0 0 8px ${qt(.6)},0 1px 3px rgba(0,0,0,.9);position:relative;`,
	emotionBefore: `content:"";position:absolute;left:0;top:50%;width:${dn(9)};height:${dn(9)};margin-top:${dn(-4.5)};border-radius:50%;background:${Yt};`,
	avatar: `filter:${fn(A(.85), 1)} drop-shadow(0 0 5px ${qt(.55)});`,
	placeholder: `background:radial-gradient(circle at 50% 30%,${A(.3)},${k(.92)});color:${Ut};`,
	placeholderSvg: `stroke:${Ut};stroke-width:1.1;`,
	track: `height:${dn(2)};border:0;border-radius:0;background:${A(.22)};overflow:visible;`,
	fill: `background:${pn(88)} !important;border-radius:0;box-shadow:0 0 6px ${pn(92)};`,
	value: "font-weight:400;"
}), hn = w(Bt), gn = {
	id: Bt,
	titleCard: { css: [`${hn} .stgal-title-main::before,${hn} .stgal-title-main::after{content:"";display:inline-block;width:10px;height:10px;margin:0 .6em;vertical-align:.1em;border-radius:50%;background:${Yt};box-shadow:0 0 6px ${A(.8)};}`].join("\n") },
	name: "深海人鱼",
	desc: "薄纱沉入深海蓝，一道水波细线托着人鱼尾鳍，气泡与水面波光缓缓明灭。",
	tone: "dark",
	palette: {
		bg: "#0b1a33",
		fg: "#eaf1fb",
		bar: "#0e2140",
		stage: ["#16315c", "#050d1c"],
		logBg: "#0a172c",
		accent: "#8fb0e0",
		accentFg: "#06101f",
		nameBg: "rgba(140,176,230,.45)",
		nameFg: "#f4f8ff"
	},
	logReader: {
		ring: "inset 0 0 0 1px #5b86c0",
		radius: 12,
		plate: "#142844",
		chip: {
			radius: 99,
			bg: "#1b3558",
			ink: "#b6cdf4"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: Fe,
		textFont: S,
		thoughtFont: S,
		narrationFont: S,
		nameColor: "#f4f8ff",
		textColor: "#eaf1fb",
		thoughtColor: "#b6cdf4",
		narrationColor: "#c2cde0"
	},
	waitMark: C("bubbles", "#c8dcf6", "tap-hop"),
	dialogCss: cn,
	choiceCss: un,
	hud: mn,
	item: {
		mention: "#b6d4ff",
		ink: "#e6eef9",
		card: `background:${k(.9)};border:0;border-radius:0;box-shadow:inset 0 1px 0 ${A(.6)},inset 0 -1px 0 ${A(.4)},0 4px 16px rgba(0,0,0,.4);padding-left:20px;padding-right:22px;-webkit-backdrop-filter:none;backdrop-filter:none;`,
		before: "left:7px;top:6px;width:10px;height:10px;border-radius:50%;background:var(--igs-item-mark);",
		after: `right:8px;bottom:6px;width:8px;height:8px;border-radius:50%;background:${Yt};`,
		icon: `background:radial-gradient(circle at 50% 30%,${A(.3)},${k(.95)});border-radius:3px;box-shadow:inset 0 0 0 1px ${A(.55)};color:${Ht};`
	}
}, _n = "qinglv-shanshui", vn = "47,93,124", yn = "79,143,127", bn = "#26332f", xn = 80, Sn = 56, Cn = Object.freeze({
	dawn: "243,236,232",
	dusk: "241,229,210",
	night: "178,186,192",
	midnight: "150,160,168"
}), wn = "244,240,229", j = (e) => `rgba(var(--qlv-silk,${wn}),${e})`, Tn = j, En = `__ROOT__[data-igs-dialog-skin="${_n}"]`, Dn = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 100' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='f' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%234c7d9b'/%3E%3Cstop offset='1' stop-color='%237fb3a0' stop-opacity='0'/%3E%3C/linearGradient%3E%3ClinearGradient id='n' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%232f5d7c'/%3E%3Cstop offset='.5' stop-color='%234f8f7f'/%3E%3Cstop offset='1' stop-color='%234f8f7f' stop-opacity='0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg opacity='.16'%3E%3Cpath fill='url(%23f)' opacity='.55' d='M0 100C40 96 70 84 98 78C120 73 132 60 150 56C166 52 178 62 194 66C214 70 228 58 246 52C262 47 276 56 290 62C320 74 360 70 400 76C430 80 456 86 480 88V100Z'/%3E%3Cpath fill='url(%23n)' d='M150 100C180 94 204 82 224 74C238 68 244 50 256 36C264 27 272 30 278 40C286 54 294 60 306 58C318 56 324 42 334 38C344 34 352 46 360 56C372 70 392 74 414 80C440 86 462 92 480 94V100Z'/%3E%3C/g%3E%3C/svg%3E", On = [
	[
		18,
		30,
		22,
		38,
		".28"
	],
	[
		63,
		26,
		30,
		30,
		".22"
	],
	[
		88,
		34,
		16,
		34,
		".2"
	]
].map(([e, t, n, r, i]) => `radial-gradient(ellipse ${n}% ${r}% at ${e}% ${t}%,${j(i)},${j(0)} 70%)`).join(","), kn = `linear-gradient(180deg,${j(0)} 0,${j(".5")} 22%,${j(".82")} 40%,${j(".9")} 58%,${j(".93")})`, An = `linear-gradient(90deg,rgba(${vn},0),rgba(${vn},.6) 9%,rgba(${yn},.42) 34%,rgba(${yn},0) 64%)`, jn = `linear-gradient(90deg,rgba(${vn},0),rgba(${vn},.34) 8%,rgba(${yn},.2) 20%,rgba(${yn},0) 36%)`, Mn = (e) => `${e},100% 1px,100% 100%,100% 100%,100% 100%,100% 100%`, Nn = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${_n}"]`, Pn = [
	...Object.entries(Cn).map(([e, t]) => `${En}[data-igs-scene-time="${e}"]{--qlv-silk:${t};}`),
	v(_n, {
		height: 196,
		text: {
			top: 70,
			speakerTop: 94,
			right: 72,
			bottom: 24,
			left: 72
		},
		rise: 0,
		flush: !0,
		frameCss: `background-color:transparent;background-image:url("${Dn}"),var(--qlv-horizon),${On},${kn};background-position:right bottom,0 var(--qlv-line-y),0 0,0 0,0 0,0 0;background-size:${Mn("460px 96px")};background-repeat:no-repeat;border:0;border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;`,
		speakerCss: `left:72px;top:40px;width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 144px);height:32px;line-height:32px;padding:0;background:none;border:0;font-size:20px;font-weight:400;letter-spacing:.2em;text-shadow:${u(j(".55"))};`,
		textCss: `letter-spacing:.06em;text-shadow:0 1px 0 ${j(".5")};`
	}),
	c(`${Nn}{--qlv-horizon:${An};--qlv-line-y:${xn}px;}`),
	c(`${Nn}:not([data-igs-has-speaker="1"]){--qlv-horizon:${jn};--qlv-line-y:${Sn}px;}`),
	`@container stgal-stage (max-width:640px){${c(`${Nn},${Nn}[data-igs-has-speaker="1"]{padding-left:36px;padding-right:36px;background-size:${Mn("300px 63px")};}${Nn} .igs-speaker{left:36px;max-width:calc(100% - 72px);}`)}}`
].join("\n"), Fn = (e, t, n) => `linear-gradient(90deg,rgba(${e},0),rgba(${e},${t}) 24%,rgba(${e},${t}) 76%,rgba(${e},0)) left ${n}/100% 1px no-repeat`, In = (e, t) => `${Fn(e, t, "top")},${Fn(e, t, "bottom")}`, Ln = (e) => `linear-gradient(90deg,${j(0)},${j(e)} 18%,${j(e)} 82%,${j(0)})`, Rn = `${En} .igs-option-bubble`, zn = [
	`${Rn}{box-sizing:border-box;min-height:44px;padding:10px 44px;border:0;border-radius:0;background:${In(vn, ".6")},${Ln(".86")};box-shadow:none;color:${bn};letter-spacing:.14em;text-shadow:none;transition:background .2s,color .2s;}`,
	`${Rn}:hover{background:${In(yn, ".8")},radial-gradient(ellipse 50% 90% at 50% 50%,rgba(${yn},.16),transparent),${Ln(".93")};color:#1f4c66;}`,
	`${Rn}:active{transform:translateY(1px);}`
].join("\n"), Bn = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, Vn = (e, t) => `drop-shadow(${t}px 0 0 ${e}) drop-shadow(-${t}px 0 0 ${e}) drop-shadow(0 ${t}px 0 ${e}) drop-shadow(0 -${t}px 0 ${e})`, Hn = (e) => `background:${j(e)};border:0;border-radius:${Bn(2)};box-shadow:inset 0 1px 0 rgba(${vn},.32),inset 0 -1px 0 rgba(${vn},.32),0 2px 10px rgba(30,40,38,.12);`, Un = Object.freeze({
	neutral: "#9aa59f",
	panel: Hn(".88"),
	toast: `${Hn(".96")}color:${bn};text-shadow:none;`,
	ink: bn,
	emotion: `padding:0 ${Bn(12)};border:0;border-radius:0;background:${j(".86")};box-shadow:inset 0 -1px 0 rgba(${yn},.6);color:#2f5d7c;letter-spacing:.2em;text-shadow:none;`,
	avatar: `filter:${Vn(j(1), 1.5)} ${Vn(`rgba(${vn},.5)`, 1)};`,
	badge: `content:"";position:absolute;right:${Bn(-3)};bottom:${Bn(-3)};width:${Bn(9)};height:${Bn(9)};border-radius:${Bn(1.5)};background:#b23a2a;box-shadow:0 0 0 1.5px ${j(1)};`,
	placeholder: "background:linear-gradient(180deg,#ebe6d8,#d6ded6);color:#2f5d7c;",
	placeholderSvg: "fill:none;stroke:#2f5d7c;stroke-width:1.3;",
	track: `height:${Bn(4)};border:0;border-radius:0;background:rgba(${vn},.16);`,
	fill: "background:color-mix(in srgb,var(--igs-hud-fill-color) 88%,#4f8f7f) !important;border-radius:0;",
	value: "font-weight:400;"
}), Wn = w(_n), Gn = {
	id: _n,
	titleCard: { css: [
		`${Wn}{${Xe}padding:18px 52px 16px;border:0;border-radius:0;background:${Tn(".95")};box-shadow:0 6px 20px rgba(20,30,28,.16);}`,
		`${Wn}::before{display:block;content:"";position:absolute;inset:0;width:auto;height:auto;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(47,93,124,.55) 18%,rgba(47,93,124,.55) 82%,transparent) top/100% 1px no-repeat,linear-gradient(90deg,transparent,rgba(47,93,124,.55) 18%,rgba(47,93,124,.55) 82%,transparent) bottom/100% 1px no-repeat;}`,
		`${Wn}::after{display:block;content:"";position:absolute;right:12px;bottom:10px;width:14px;height:14px;border-radius:2px;background:#b23a2a;}`,
		`${Wn} .stgal-title-main{font-weight:400;letter-spacing:.4em;padding-left:.4em;}`,
		`${Wn} .stgal-title-sub{color:#2f5d7c;}`
	].join("\n") },
	name: "青绿山水",
	desc: "素绢底上一抹石青石绿远山，细线框与朱红小印，清雅的国风卷轴。",
	tone: "light",
	palette: {
		bg: "#f2efe4",
		fg: "#26332f",
		bar: "#e6e2d3",
		stage: ["#eeeadc", "#d4d6c4"],
		logBg: "#f5f2e8",
		accent: "#2f5d7c",
		accentFg: "#f5f2e8",
		nameBg: "#2f5d7c",
		nameFg: "#f5f2e8"
	},
	logReader: {
		ring: "inset 0 0 0 1px #5f8f86",
		radius: 0,
		plate: "#dfe6dc",
		chip: {
			radius: 2,
			bg: "#d3ddd0",
			ink: "#3f6b6a"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: S,
		textFont: S,
		thoughtFont: S,
		narrationFont: S,
		nameColor: "#1f2b28",
		textColor: "#26332f",
		thoughtColor: "#2f5d7c",
		narrationColor: "#56625d"
	},
	waitMark: C("seal", "#b23a2a", "tap-soft"),
	dialogCss: Pn,
	choiceCss: zn,
	hud: Un,
	item: {
		mention: "#2f5d7c",
		ink: "#26332f",
		card: `background:${Tn(".95")};border:0;border-radius:2px;box-shadow:inset 0 1px 0 rgba(47,93,124,.45),inset 0 -1px 0 rgba(47,93,124,.45),0 2px 10px rgba(30,40,38,.14);padding-left:16px;`,
		before: "left:5px;top:8px;bottom:8px;width:2px;background:linear-gradient(180deg,transparent,var(--igs-item-mark) 25%,var(--igs-item-mark) 75%,transparent);",
		after: "right:6px;bottom:5px;width:7px;height:7px;background:#b8452f;border-radius:1px;",
		icon: "background:rgba(79,143,127,.12);border-radius:0;box-shadow:inset 0 0 0 1px rgba(47,93,124,.35);color:#2f5d7c;",
		desc: "color:#4f605a;opacity:1;"
	}
}, Kn = "xianxia-ink", qn = "26,29,32", Jn = "243,236,221", Yn = "#f3ecdd", Xn = "150,182,190", Zn = "178,58,42", Qn = `rgb(${Zn})`, $n = 34, er = 84, tr = 46, nr = Object.freeze({
	dawn: "44,45,44",
	dusk: "40,35,31",
	night: "16,20,26",
	midnight: "9,12,17"
}), M = (e) => `rgba(var(--xia-ink,${qn}),${e})`, rr = `__ROOT__[data-igs-dialog-skin="${Kn}"]`, ir = 90, ar = 200, or = 40, sr = (e) => Math.round(e + ir), cr = ({ base: e, grade: t, heads: n, phase: r = 0, hold: i = !1 }) => {
	let a = sr(e), o = -r, s = `M${o} ${a}`, c = a;
	for (let [e = 0, t = 0, r = 0, i = 0] of n) s += `q ${Math.round(e / 2)} ${-t * 2} ${e} 0`, s += `l ${r} ${i}`, o += e + r, c = Math.min(c, a - t);
	let l = Math.max(o, 600);
	s += `l ${l - o} 0L${l} ${ir}L-200 ${ir}Z`;
	let u = sr(or), d = i ? `<stop offset='0' stop-color='#fff' stop-opacity='${t}'/>` : `<stop offset='0' stop-color='#fff' stop-opacity='${t}'/><stop offset='.2' stop-color='#fff' stop-opacity='${(t * .94).toFixed(3)}'/><stop offset='.56' stop-color='#fff' stop-opacity='${(t * .6).toFixed(3)}'/><stop offset='.82' stop-color='#fff' stop-opacity='${(t * .22).toFixed(3)}'/><stop offset='1' stop-color='#fff' stop-opacity='0'/>`;
	return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 ${ar}' preserveAspectRatio='none'><defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='0' y1='${Math.round(c)}' x2='0' y2='${u}'>` + d + `</linearGradient></defs><path fill='url(#g)' d='${s}'/></svg>`)}`;
}, lr = [
	{
		base: 3,
		grade: 1,
		hold: !0,
		phase: 24,
		heads: [
			[
				238,
				14,
				34,
				4
			],
			[
				196,
				12,
				30,
				4
			],
			[
				224,
				16,
				36,
				5
			],
			[
				180,
				11,
				30,
				3
			]
		]
	},
	{
		base: -8,
		grade: .95,
		hold: !0,
		phase: 110,
		heads: [
			[
				210,
				13,
				32,
				4
			],
			[
				244,
				15,
				36,
				5
			],
			[
				188,
				11,
				30,
				4
			],
			[
				220,
				14,
				34,
				4
			]
		]
	},
	{
		base: -16,
		grade: .9,
		hold: !0,
		phase: 190,
		heads: [
			[
				228,
				12,
				34,
				4
			],
			[
				184,
				14,
				30,
				4
			],
			[
				240,
				13,
				36,
				4
			],
			[
				196,
				11,
				32,
				3
			]
		]
	},
	{
		base: -24,
		grade: .85,
		hold: !0,
		phase: 64,
		heads: [
			[
				192,
				12,
				30,
				4
			],
			[
				232,
				13,
				34,
				4
			],
			[
				178,
				11,
				30,
				3
			],
			[
				216,
				12,
				34,
				4
			]
		]
	},
	{
		base: -32,
		grade: .8,
		hold: !0,
		phase: 150,
		heads: [
			[
				218,
				11,
				32,
				3
			],
			[
				186,
				12,
				30,
				4
			],
			[
				236,
				11,
				34,
				4
			],
			[
				190,
				10,
				30,
				3
			]
		]
	}
], ur = ar, dr = `linear-gradient(180deg,${M("1")} 0,${M("1")} 28%,${M(".96")} 52%,${M(".9")} 76%,${M(".84")} 100%)`, fr = `linear-gradient(${M("1")},${M("1")})`, pr = `radial-gradient(ellipse 40% 30% at 18% 16%,${M(".3")},${M(0)} 76%)`, mr = "100% 100%,100% 100%", hr = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${Kn}"]`, gr = [
	...Object.entries(nr).map(([e, t]) => `${rr}[data-igs-scene-time="${e}"]{--xia-ink:${t};}`),
	v(Kn, {
		height: 196,
		text: {
			top: tr,
			speakerTop: er,
			right: 72,
			bottom: 24,
			left: 72
		},
		rise: 0,
		flush: !0,
		frameCss: `background-color:transparent;background-image:${pr},${dr};background-position:0 0,0 0;background-size:${mr};background-repeat:no-repeat;border:0;border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;`,
		speakerCss: `left:72px;top:${$n}px;width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 144px);height:32px;line-height:32px;padding:0 6px 10px;background:linear-gradient(90deg,rgba(${Zn},0),${Qn} 14%,${Qn} 86%,rgba(${Zn},0)) bottom/100% 3px no-repeat;border:0;font-size:20px;font-weight:400;letter-spacing:.2em;color:${Yn};text-shadow:${u(M(".6"))};`,
		textCss: "position:relative;z-index:1;letter-spacing:.06em;text-shadow:0 1px 0 rgba(6,8,11,.5);"
	}),
	c(`${hr}[data-igs-speaker-align="center"] .igs-speaker{left:50%;transform:translateX(-50%);text-align:center;padding:0 14px 10px;}`),
	`@container stgal-stage (max-width:640px){${c(`${hr}[data-igs-speaker-align="center"] .igs-speaker{left:50%;max-width:calc(100% - 72px);}`)}}`,
	c(`${hr}::after{content:"";position:absolute;z-index:0;pointer-events:none;left:-2%;right:-2%;top:-${ir}px;height:${ur}px;background:${fr};-webkit-mask-image:${lr.slice(3).map((e) => `url("${cr(e)}")`).join(",")};mask-image:${lr.slice(3).map((e) => `url("${cr(e)}")`).join(",")};-webkit-mask-size:100% 100%,100% 100%;mask-size:100% 100%,100% 100%;-webkit-mask-position:${lr.slice(3).map(() => "0 0").join(",")};mask-position:${lr.slice(3).map(() => "0 0").join(",")};-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;filter:blur(10px);}`),
	c(`${hr}::before{content:"";position:absolute;z-index:0;pointer-events:none;left:-2%;right:-2%;top:-${ir}px;height:${ur}px;background:${fr};-webkit-mask-image:${lr.slice(0, 3).map((e) => `url("${cr(e)}")`).join(",")};mask-image:${lr.slice(0, 3).map((e) => `url("${cr(e)}")`).join(",")};-webkit-mask-size:100% 100%,100% 100%,100% 100%;mask-size:100% 100%,100% 100%,100% 100%;-webkit-mask-position:${lr.slice(0, 3).map(() => "0 0").join(",")};mask-position:${lr.slice(0, 3).map(() => "0 0").join(",")};-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;filter:blur(4px);}`),
	`@container stgal-stage (max-width:640px){${c(`${hr},${hr}[data-igs-has-speaker="1"]{padding-left:36px;padding-right:36px;}${hr} .igs-speaker{left:36px;max-width:calc(100% - 72px);}`)}}`
].join("\n"), _r = (e, t, n) => `radial-gradient(130% ${n} at 50% 100%,rgba(${e},${t}) 34%,rgba(${e},${t * .5}) 58%,rgba(${e},0) 78%) bottom/100% ${n} no-repeat`, vr = (e) => `linear-gradient(90deg,${M(0)},${M(e)} 16%,${M(e)} 84%,${M(0)})`, yr = `${rr} .igs-option-bubble`, br = [
	`${yr}{box-sizing:border-box;min-height:44px;padding:10px 44px 14px;border:0;border-radius:0;background:${_r(Jn, .22, "4px")},${vr(".86")};box-shadow:none;color:${Yn};letter-spacing:.14em;text-shadow:0 1px 0 rgba(6,8,11,.5);transition:background .2s,color .2s;}`,
	`${yr}:hover{background:${_r(Zn, .95, "8px")},${vr(".94")};color:#fffaf0;}`,
	`${yr}:active{transform:translateY(1px);}`
].join("\n"), xr = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, Sr = (e, t) => `drop-shadow(${t}px 0 0 ${e}) drop-shadow(-${t}px 0 0 ${e}) drop-shadow(0 ${t}px 0 ${e}) drop-shadow(0 -${t}px 0 ${e})`, Cr = (e) => `background:${M(e)};border:0;border-radius:${xr(2)};box-shadow:inset 0 1px 0 rgba(243,236,221,.14),inset 0 -1px 0 rgba(6,8,11,.5);`, wr = Object.freeze({
	neutral: "rgba(243,236,221,.5)",
	panel: Cr(".9"),
	toast: `${Cr(".96")}color:${Yn};text-shadow:0 1px 0 rgba(6,8,11,.6);`,
	ink: Yn,
	emotion: `padding:0 ${xr(12)};border:0;border-radius:0;background:${M(".84")};box-shadow:inset 0 -1px 0 rgba(${Zn},.62);color:#e6dcc6;letter-spacing:.2em;text-shadow:none;`,
	avatar: `filter:${Sr("rgba(243,236,221,.62)", 1.5)} drop-shadow(0 2px 6px rgba(6,8,11,.6));`,
	badge: `content:"";position:absolute;right:${xr(-3)};bottom:${xr(-3)};width:${xr(9)};height:${xr(9)};border-radius:${xr(1.5)};background:${Qn};box-shadow:0 0 0 1.5px rgba(14,17,21,.92);`,
	placeholder: "background:linear-gradient(180deg,#2b2f32,#13171b);color:rgba(243,236,221,.72);",
	placeholderSvg: `fill:none;stroke:rgba(${Xn},.65);stroke-width:1.3;`,
	track: `height:${xr(4)};border:0;border-radius:0;background:rgba(243,236,221,.16);`,
	fill: "background:color-mix(in srgb,var(--igs-hud-fill-color) 88%,#f3ecdd) !important;border-radius:0;",
	value: "font-weight:400;"
}), Tr = w(Kn, "ancient"), Er = {
	id: Kn,
	titleCard: { css: [
		`${Tr}{border:0;border-radius:0;background:rgba(18,22,27,.94);box-shadow:0 6px 22px rgba(6,8,11,.34);color:#f3ecdd;}`,
		`${Tr}::before{content:"";display:block;position:absolute;z-index:-1;left:-18%;right:-18%;top:-12%;bottom:-12%;width:auto;height:auto;background:radial-gradient(ellipse 56% 62% at 42% 44%,rgba(9,12,17,.5),rgba(9,12,17,.24) 50%,transparent 74%);}`,
		`${Tr}::after{background:#b23a2a;box-shadow:none;}`,
		`${Tr} .stgal-title-sub{color:#a8c6cd;}`
	].join("\n") },
	name: "仙侠水墨",
	desc: "焦墨框体上方压着层层云头，名字下一道剑气，朱红剑形等待符号。",
	tone: "dark",
	palette: {
		bg: "#16191a",
		fg: "#eae2d1",
		bar: "#111414",
		stage: ["#262b2b", "#0a0c0c"],
		logBg: "#131616",
		accent: "#9fc0c8",
		accentFg: "#111414",
		nameBg: "rgba(95,127,134,.55)",
		nameFg: "#f7f1e4"
	},
	logReader: {
		ring: "inset 0 0 0 1px #5a5a56",
		radius: 0,
		plate: "#242423",
		chip: {
			radius: 2,
			bg: "#2a2a29",
			ink: "#9fc0c8"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: S,
		textFont: S,
		thoughtFont: S,
		narrationFont: S,
		nameColor: "#f7f1e4",
		textColor: "#eae2d1",
		thoughtColor: "#9fc0c8",
		narrationColor: "#c4bcae"
	},
	waitMark: C("sword", "#b23a2a"),
	dialogCss: gr,
	choiceCss: br,
	hud: wr,
	item: {
		mention: "#5f7f86",
		ink: "#1f2523",
		card: "background:rgba(244,241,234,.95);border:0;border-radius:2px;box-shadow:inset 0 1px 0 rgba(95,127,134,.45),inset 0 -1px 0 rgba(95,127,134,.45),0 2px 10px rgba(31,37,35,.14);padding-left:16px;",
		before: "left:5px;top:8px;bottom:8px;width:2px;background:linear-gradient(180deg,transparent,var(--igs-item-mark) 25%,var(--igs-item-mark) 75%,transparent);",
		after: "right:6px;bottom:5px;width:7px;height:7px;background:#b23a2a;border-radius:1px;",
		icon: "background:rgba(31,37,35,.08);border-radius:0;box-shadow:inset 0 0 0 1px rgba(95,127,134,.35);color:#5f7f86;",
		desc: "color:#4a524f;opacity:1;"
	}
}, N = "xmlns='http://www.w3.org/2000/svg'", P = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, Dr = "<filter id='rough' x='-5%' y='-30%' width='110%' height='160%'><feTurbulence type='fractalNoise' baseFrequency='.03 .4' numOctaves='3' seed='5' result='n'/><feDisplacementMap in='SourceGraphic' in2='n' scale='7' xChannelSelector='R' yChannelSelector='G'/></filter>", Or = "<filter id='dryh' x='-5%' y='-30%' width='110%' height='160%'><feTurbulence type='fractalNoise' baseFrequency='.03 .4' numOctaves='3' seed='5' result='n'/><feDisplacementMap in='SourceGraphic' in2='n' scale='7' xChannelSelector='R' yChannelSelector='G' result='rough'/><feTurbulence type='fractalNoise' baseFrequency='.004 .3' numOctaves='2' seed='21' result='s'/><feColorMatrix in='s' type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.3' result='streak'/><feComposite in='rough' in2='streak' operator='in'/></filter>", kr = "<filter id='dryv' x='-40%' y='-5%' width='180%' height='110%'><feTurbulence type='fractalNoise' baseFrequency='.5 .012' numOctaves='2' seed='8' result='n'/><feDisplacementMap in='SourceGraphic' in2='n' scale='3' xChannelSelector='R' yChannelSelector='G' result='rough'/><feTurbulence type='fractalNoise' baseFrequency='.6 .01' numOctaves='2' seed='2' result='s'/><feColorMatrix in='s' type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.9' result='streak'/><feComposite in='rough' in2='streak' operator='in'/></filter>", Ar = "<filter id='bleed' x='-20%' y='-20%' width='140%' height='140%'><feTurbulence type='fractalNoise' baseFrequency='.05' numOctaves='3' seed='4'/><feDisplacementMap in='SourceGraphic' scale='8'/><feGaussianBlur stdDeviation='.5'/></filter>", jr = "<linearGradient id='solidL' x1='0' x2='1'><stop offset='0' stop-color='#fff'/><stop offset='.42' stop-color='#fff'/><stop offset='.96' stop-color='#fff' stop-opacity='0'/></linearGradient><mask id='mSolidH' maskContentUnits='objectBoundingBox'><rect width='1' height='1' fill='url(#solidL)'/></mask>", Mr = "<linearGradient id='fadeV' x1='0' x2='0' y1='0' y2='1'><stop offset='0' stop-color='#fff'/><stop offset='.42' stop-color='#fff'/><stop offset='.72' stop-color='#fff' stop-opacity='0'/></linearGradient><mask id='mTop' maskContentUnits='objectBoundingBox'><rect width='1' height='1' fill='url(#fadeV)'/></mask>", Nr = (e, t) => P(`<svg ${N} viewBox='${e}' preserveAspectRatio='none'><defs>${Dr}${Or}${jr}<path id='p' d='${t}' fill='#fff'/></defs><use href='#p' filter='url(#dryh)'/><g mask='url(#mSolidH)'><use href='#p' filter='url(#rough)'/></g></svg>`), Pr = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1024' height='512'%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.008' numOctaves='4' seed='14' stitchTiles='stitch' result='a'/%3E%3CfeColorMatrix in='a' values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .34 -.14' result='m'/%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='1' seed='2' stitchTiles='stitch' result='g'/%3E%3CfeColorMatrix in='g' values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .22 -.08' result='k'/%3E%3CfeMerge%3E%3CfeMergeNode in='m'/%3E%3CfeMergeNode in='k'/%3E%3C/feMerge%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E\")", Fr = Nr("0 0 420 12", "M2 5 C2 2.2 4.6 1 11 1.2 C120 2.4 260 3.6 418 4.8 C260 6 120 7.4 11 8.8 C4.6 9 2 7.8 2 5Z");
Nr("0 0 1040 150", "M30 74 C26 40 64 18 126 20 C320 24 600 32 820 42 C900 46 980 56 1032 72 C962 80 882 96 802 104 C602 118 330 128 122 130 C58 130 33 104 30 74Z"), Nr("0 0 420 60", "M4 32 C24 20 70 16 120 18 C220 20 330 25 416 30 C330 37 220 43 120 45 C70 47 24 44 4 32Z");
var Ir = P(`<svg ${N} viewBox='0 0 200 9' preserveAspectRatio='none'><defs>${Dr}${Or}${jr}<path id='p' d='M1 4.5 C1 1.5 4 .8 10 1 L196 2.6 C198.6 3 199.4 4.6 197.4 6 L10 8.2 C4 8.4 1 7.4 1 4.5Z' fill='#fff'/></defs><use href='#p' filter='url(#dryh)'/><g mask='url(#mSolidH)'><use href='#p'/></g></svg>`), Lr = (e) => P(`<svg ${N} viewBox='0 0 6 152' preserveAspectRatio='none'><defs>${kr}${Mr}<path id='p' d='M1 3 C3.4 1.4 4.6 .8 5 1.8 C5.6 2.6 5.4 5 5 7.6 L4.6 70 C4.4 104 4 130 3.4 151 L2.8 151 C2.4 128 2 100 1.8 70 L1.4 22 C1.4 16 1.2 10 .8 6.6 C.6 5.2 .5 3.8 1 3Z' fill='${e}'/></defs><use href='#p' filter='url(#dryv)'/><g mask='url(#mTop)'><use href='#p'/></g></svg>`);
P(`<svg ${N} viewBox='0 0 200 200'><defs>${Ar}</defs><g fill='#fff' filter='url(#bleed)'><ellipse cx='100' cy='100' rx='9' ry='7'/><ellipse cx='136' cy='78' rx='9' ry='3.2' transform='rotate(-32 136 78)'/><ellipse cx='160' cy='62' rx='5' ry='2' transform='rotate(-32 160 62)'/><ellipse cx='178' cy='50' rx='2.6' ry='1.5'/><ellipse cx='64' cy='122' rx='10' ry='3.4' transform='rotate(-32 64 122)'/><ellipse cx='38' cy='138' rx='4.6' ry='1.9' transform='rotate(-32 38 138)'/><ellipse cx='122' cy='132' rx='6' ry='2.4' transform='rotate(28 122 132)'/><ellipse cx='80' cy='70' rx='5' ry='2.2' transform='rotate(28 80 70)'/><circle cx='116' cy='112' r='1.8'/><circle cx='88' cy='90' r='1.5'/><circle cx='150' cy='96' r='1.3'/><circle cx='58' cy='54' r='1.4'/></g></svg>`), P(`<svg ${N} viewBox='0 0 260 320'><defs>${Ar}</defs><g fill='none' stroke='#fff' stroke-linecap='round' filter='url(#bleed)'><path d='M60 20 C170 80 170 240 60 300' stroke-width='16'/><path d='M120 46 C200 100 200 220 120 274' stroke-width='10' opacity='.75'/><path d='M176 80 C226 120 226 200 176 240' stroke-width='6' opacity='.5'/></g></svg>`);
var Rr = "M76 16 V11 C76 5 82 1 90 1 C98 1 104 5 104 11 V16 H160 A14 14 0 0 0 174 30 V314 A14 14 0 0 0 160 328 H20 A14 14 0 0 0 6 314 V30 A14 14 0 0 0 20 16 Z";
P(`<svg ${N} viewBox='0 0 180 330' preserveAspectRatio='none'><path d='${Rr}' fill='#fff'/></svg>`), P(`<svg ${N} viewBox='0 0 180 330' preserveAspectRatio='none'><path d='${Rr}' fill='none' stroke='rgba(236,231,221,.1)' stroke-width='2'/><path d='M28 25 H152 A13 13 0 0 0 165 38 V306 A13 13 0 0 0 152 319 H28 A13 13 0 0 0 15 306 V38 A13 13 0 0 0 28 25 Z' fill='none' stroke='rgba(236,231,221,.2)' stroke-width='1'/><g fill='none' stroke='rgba(236,231,221,.3)' stroke-width='1.1' stroke-linecap='round'><path d='M80 14 C80 8 84 5 90 5 C96 5 100 8 100 14'/><path d='M90 36 C82 30 70 33 70 41 C70 47 77 49 79 44'/><path d='M90 36 C98 30 110 33 110 41 C110 47 103 49 101 44'/><path d='M68 44 C60 38 50 40 46 48'/><path d='M112 44 C120 38 130 40 134 48'/><path d='M90 40 L94 45 L90 50 L86 45 Z'/><path d='M34 300 C40 292 52 294 52 302 C52 307 46 308 45 304'/><path d='M146 300 C140 292 128 294 128 302 C128 307 134 308 135 304'/><path d='M56 172 H124' stroke='rgba(236,231,221,.2)' stroke-width='1'/></g></svg>`), P(`<svg ${N} viewBox='0 0 240 240'><defs>${Ar}<radialGradient id='g'><stop offset='.44' stop-color='#1c1b19' stop-opacity='0'/><stop offset='.56' stop-color='#1c1b19' stop-opacity='.6'/><stop offset='.66' stop-color='#1c1b19' stop-opacity='.18'/><stop offset='.72' stop-color='#1c1b19' stop-opacity='0'/></radialGradient></defs><circle cx='120' cy='120' r='120' fill='url(#g)' filter='url(#bleed)'/></svg>`), P(`<svg ${N} viewBox='0 0 300 400' preserveAspectRatio='none'><defs>${Ar}<radialGradient id='g'><stop offset='0' stop-color='#1c1b19' stop-opacity='.42'/><stop offset='.42' stop-color='#1c1b19' stop-opacity='.16'/><stop offset='.68' stop-color='#1c1b19' stop-opacity='0'/></radialGradient></defs><rect width='300' height='400' fill='url(#g)' filter='url(#bleed)'/></svg>`);
var zr = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Cfilter id='e' x='-10%25' y='-10%25' width='120%25' height='120%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.09' numOctaves='2' seed='9' result='n'/%3E%3CfeDisplacementMap in='SourceGraphic' in2='n' scale='2.4' result='r'/%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='1' seed='3' result='g'/%3E%3CfeColorMatrix in='g' values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -5 3.9' result='k'/%3E%3CfeComposite in='r' in2='k' operator='in'/%3E%3C/filter%3E%3Crect x='2' y='2' width='56' height='56' rx='1.5' fill='%23fff' filter='url(%23e)'/%3E%3C/svg%3E\")", Br = zr.replace("viewBox='0 0 60 60'", "viewBox='0 0 60 60' preserveAspectRatio='none'");
zr.replace("baseFrequency='.09'", "baseFrequency='.04'").replace("scale='2.4'", "scale='5.6'").replace("baseFrequency='.7'", "baseFrequency='.3'");
var Vr = "M12 12 A18 18 0 0 1 44 12 A18 18 0 0 1 44 44 A18 18 0 0 1 12 44 A18 18 0 0 1 12 12Z", Hr = P(`<svg ${N} viewBox='0 0 56 56' preserveAspectRatio='none'><path d='${Vr}' fill='#fff'/></svg>`), Ur = P(`<svg ${N} viewBox='0 0 56 56' preserveAspectRatio='none'><path d='${Vr}' fill='none' stroke='#ece7dd' stroke-opacity='.75' stroke-width='2'/></svg>`), Wr = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 960 150' preserveAspectRatio='none'%3E%3Cfilter id='d' x='-.02' y='-.1' width='1.04' height='1.2'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.03 .6' numOctaves='3' seed='3'/%3E%3CfeDisplacementMap in='SourceGraphic' scale='10' yChannelSelector='R'/%3E%3C/filter%3E%3ClinearGradient id='h'%3E%3Cstop offset='0' stop-color='%23fff' stop-opacity='0'/%3E%3Cstop offset='.16' stop-color='%23fff'/%3E%3Cstop offset='.84' stop-color='%23fff'/%3E%3Cstop offset='1' stop-color='%23fff' stop-opacity='0'/%3E%3C/linearGradient%3E%3Crect x='0' y='10' width='960' height='130' fill='url(%23h)' filter='url(%23d)'/%3E%3C/svg%3E\")", F = (e, t = "100% 100%") => `-webkit-mask:${e} center/${t} no-repeat;mask:${e} center/${t} no-repeat;`, Gr = "wuxia-ink", Kr = "12,11,10", qr = "236,231,221", Jr = "#ece7dd", Yr = "#1c1b19", Xr = "\"LXGW Neo ZhiSong\",\"Source Han Serif CN\",serif", Zr = Object.freeze({
	dawn: "12,12,14",
	dusk: "15,12,9",
	night: "8,8,9",
	midnight: "4,4,5"
}), Qr = (e) => `rgba(var(--wx-ink,${Kr}),${e})`, $r = (e) => `rgba(${qr},${e})`, ei = `${Pr} 0 0/1024px 512px repeat`, ti = `__ROOT__[data-igs-dialog-skin="${Gr}"]`, ni = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${Gr}"]`, ri = `linear-gradient(180deg,${Qr(0)} 0,${Qr(".38")} 90px,${Qr(".74")} 150px,${Qr(".88")} 210px,${Qr(".93")})`, ii = [
	...Object.entries(Zr).map(([e, t]) => `${ti}[data-igs-scene-time="${e}"]{--wx-ink:${t};}`),
	v(Gr, {
		height: 196,
		text: {
			top: 58,
			speakerTop: 84,
			right: 72,
			bottom: 24,
			left: 72
		},
		rise: 0,
		flush: !0,
		mobilePlate: 1,
		frameCss: "background:transparent;border:0;border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;",
		speakerCss: "left:72px;top:30px;width:max-content;max-width:calc(100% - 144px);height:34px;line-height:34px;margin:0;padding:0;white-space:nowrap;overflow:visible;background:none;border:0;font-size:26px;font-weight:400;letter-spacing:.14em;color:#f3eee4;text-shadow:0 1px 2px rgba(0,0,0,.6);",
		textCss: "position:relative;z-index:1;line-height:1.85;letter-spacing:.06em;text-shadow:0 1px 2px rgba(0,0,0,.55);"
	}),
	`${ni}::before{content:"";position:absolute;z-index:0;pointer-events:none;left:0;right:0;top:-120px;bottom:0;background:${ri};}`,
	`${ni}::after{content:"";position:absolute;z-index:0;pointer-events:none;left:0;right:0;top:-40px;bottom:0;opacity:.8;background:${Pr} 0 0/1024px 512px repeat;-webkit-mask:linear-gradient(180deg,transparent,#000 120px);mask:linear-gradient(180deg,transparent,#000 120px);}`,
	`${ni} .igs-speaker::after{content:"";position:absolute;left:calc(100% + 14px);top:calc(50% - .075em);width:min(15.4em,44vw);height:.35em;pointer-events:none;background:${$r(".5")};${F(Fr)}}`,
	`@container stgal-stage (max-width:640px){${ni},${ni}[data-igs-has-speaker="1"]{padding-left:28px;padding-right:28px;}${ni} .igs-speaker{left:28px;max-width:calc(100% - 56px);font-size:23px;}${ni} .igs-speaker::after{width:min(6.5em,40vw);}}`
].join("\n"), ai = `${ti} .igs-option-bubble`, oi = (e, t) => `linear-gradient(180deg,${e} 0,${e} 50%,${t} 80%,transparent)`, si = `${ti}:not(.igs-toolbar-top):not(.igs-mode-embedded)`, ci = "max(16px, env(safe-area-inset-top, 0px) + 8px)", li = [
	`${ai}{position:relative;box-sizing:border-box;min-width:min(420px,86%);padding:12px 56px 13px 66px;border:0;border-radius:0;background:${ei},${Qr(".9")};box-shadow:none;color:${Jr};font-family:${Xr};font-weight:400;letter-spacing:.14em;text-shadow:none;transition:background .18s,color .18s;}`,
	`${ai}::before{content:"";position:absolute;left:34px;top:50%;width:5px;height:22px;transform:translateY(-50%) skewY(-8deg);border-radius:3px 2px 1px 1px;pointer-events:none;background:${oi(`rgb(${qr})`, $r(".4"))};}`,
	`${ai}:hover{background:rgb(${qr});color:${Yr};}`,
	`${ai}:hover::before{background:${oi(Yr, "rgba(28,27,25,.4)")};}`,
	`${ai}:active{transform:translateY(1px);}`,
	`${si} .igs-option-bubbles[data-igs-pos]{max-height:min(60%,calc(100% - ${ci} - (24px + var(--igs-dialog-h,220px) + var(--igs-toolbar-h,50px) + 12px)));overscroll-behavior:contain;}`,
	`${si}.igs-floating .igs-option-bubbles[data-igs-pos]{max-height:min(60%,calc(100% - ${ci} - (14px + var(--igs-dialog-h,220px) + var(--igs-toolbar-h,50px) + 10px)));}`,
	`@container stgal-stage (max-width:640px){${ai}{min-width:0;width:calc(100% - 40px);padding:8px 24px 9px 44px;letter-spacing:.06em;}${ai}::before{left:22px;}}`
].join("\n"), I = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, ui = `${Lr("rgba(236,231,221,.8)")} ${I(8)} ${I(8)}/${I(6)} calc(100% - ${I(16)}) no-repeat`, di = Object.freeze({
	neutral: $r(".5"),
	panel: `padding:${I(12)} ${I(16)} ${I(14)} ${I(28)};background:${ui},${ei},${Qr(".8")};border:0;border-radius:0;box-shadow:none;`,
	toast: `padding-left:${I(28)};background:radial-gradient(circle,rgb(${qr}) 0 2.5px,transparent 3px) ${I(9)} 50%/6px 6px no-repeat,${ei},${Qr(".86")};border:0;border-radius:0;box-shadow:none;color:${Jr};font-family:${Xr};letter-spacing:.12em;text-shadow:none;`,
	ink: "#c7c1b6",
	emotion: `padding:${I(2)} ${I(8)} ${I(1)};border:0;border-radius:0;background:#a8382a;color:#f5ece0;font-family:"IGS-MaShanZheng","LXGW WenKai",serif;font-weight:400;letter-spacing:.16em;text-shadow:none;transform:rotate(-2deg);${F(Br)}`,
	avatar: `outline:1px solid ${$r(".5")};outline-offset:2px;filter:none;`,
	placeholder: "background:linear-gradient(160deg,#5b5852,#2e2c29);color:rgba(236,231,221,.72);",
	placeholderSvg: `fill:none;stroke:${$r(".6")};stroke-width:1.2;`,
	track: `height:${I(9)};border:0;border-radius:0;background:${$r(".16")};${F(Ir)}`,
	fill: `background:var(--igs-hud-fill-color) !important;border-radius:0;${F(Ir)}`,
	value: "font-weight:400;",
	vars: "--igs-hud-bar-like:#9a4f5c;--igs-hud-bar-trust:#4a6f8f;--igs-hud-bar-know:#8fa9a3;--igs-hud-bar-grudge:#3a5553;--igs-hud-bar-desire:#a8382a;--igs-hud-bar-cold:#6f7a9a;--igs-hud-bar-1:#4f8a80;--igs-hud-bar-2:#6a8a5c;--igs-hud-bar-3:#7d9298;--igs-hud-bar-4:#7a6a8f;--igs-hud-bar-5:#a84a3e;--igs-hud-bar-6:#8a4a52;"
}), L = `${ti}:not(#igs-wx-x)`, fi = `display:flex;align-items:center;justify-content:center;border-radius:0;box-shadow:none;transform:none;opacity:1;background:#a8382a;color:#f5ece0;font-family:"IGS-MaShanZheng","LXGW WenKai",serif;font-weight:400;line-height:1;writing-mode:horizontal-tb;${F(zr)}`, pi = `${ei},rgba(12,11,10,.92)`;
[
	`${L} .igs-fx-item-showcase{--igs-item-accent-c:#a8382a;box-sizing:border-box;align-items:flex-start;justify-content:flex-end;padding:clamp(56px,12%,96px) clamp(12px,4%,36px) 0 0;background:radial-gradient(ellipse closest-side at 50% 46%,rgba(28,27,25,0) 62%,rgba(28,27,25,.42) 86%,rgba(28,27,25,.72) 100%);}`,
	`${L} .igs-fx-item-showcase .igs-fx-item-showcase-plate{animation:igs-wx-item-in .5s cubic-bezier(.3,.7,.3,1) .06s both;}`,
	"@keyframes igs-wx-item-in{from{opacity:0;transform:translate(28px,-20px)}to{opacity:1;transform:none}}",
	`${L} .igs-fx-item-showcase :is(.igs-fx-item-showcase-rays,.igs-fx-item-showcase-burst,.igs-fx-item-showcase-icon){display:none;}`,
	`${L} .igs-fx-item-showcase .igs-fx-item-showcase-plate{display:block;writing-mode:vertical-rl;box-sizing:border-box;height:300px;max-height:72%;width:auto;min-width:0;max-width:none;margin:0;padding:30px 24px;border:1px solid rgba(${qr},.1);border-radius:0;outline:none;background:${pi};box-shadow:none;color:#f3eee4;text-shadow:none;text-align:center;font-family:${Xr};}`,
	`${L} .igs-fx-item-showcase .igs-fx-item-showcase-plate::before{content:"";position:absolute;inset:6px;left:6px;right:6px;top:6px;bottom:6px;width:auto;height:auto;border:1px solid rgba(${qr},.2);border-radius:0;background:none;box-shadow:none;pointer-events:none;}`,
	`${L} .igs-fx-item-showcase .igs-fx-item-showcase-plate::after{display:none;}`,
	`${L} .igs-fx-item-showcase .igs-fx-item-showcase-label{display:block;font-size:0;letter-spacing:0;color:#a39e95;}`,
	`${L} .igs-fx-item-showcase .igs-fx-item-showcase-label::before{content:attr(data-igs-item-act);font:400 13px ${Xr};letter-spacing:.5em;}`,
	`${L} .igs-fx-item-showcase .igs-fx-item-showcase-name{display:block;margin:0 12px 0 14px;font:400 34px "IGS-MaShanZheng","LXGW WenKai",serif;letter-spacing:.24em;color:#f3eee4;}`,
	`${L} .igs-fx-item-showcase .igs-fx-item-showcase-desc{display:block;font:400 14px/2 ${Xr};letter-spacing:.08em;color:#c7c1b6;text-align:start;opacity:1;}`,
	`${L} .igs-fx-item-showcase .igs-fx-item-showcase-seal{position:absolute;right:20px;bottom:18px;width:30px;height:30px;margin:0;font-size:17px;${fi}}`,
	`@container stgal-stage (max-width:640px){${L} .igs-fx-item-showcase{padding:56px 16px 0 0;}${L} .igs-fx-item-showcase .igs-fx-item-showcase-plate{height:320px;}}`,
	`${L} .igs-fx-item-stack .igs-fx-item-card{gap:10px;padding:8px 12px 8px 14px;border:0;border-radius:0;outline:none;filter:none;background:${pi};color:#ece7dd;text-shadow:none;font-family:${Xr};box-shadow:inset 0 0 0 1px rgba(${qr},.1),inset 0 0 0 6px rgba(12,11,10,.92),inset 0 0 0 7px rgba(${qr},.2),0 4px 14px rgba(0,0,0,.45);}`,
	`${L} .igs-fx-item-stack .igs-fx-item-card::before{display:none;}`,
	`${L} .igs-fx-item-stack .igs-fx-item-icon,${L} .igs-fx-item-stack .igs-fx-item-icon[data-igs-item-placeholder]{border-radius:0;background:rgba(${qr},.06);box-shadow:inset 0 0 0 1px rgba(${qr},.3);color:${Jr};opacity:1;}`,
	`${L} .igs-fx-item-stack .igs-fx-item-name{color:#f3eee4;font:400 17px "IGS-MaShanZheng","LXGW WenKai",serif;letter-spacing:.08em;}`,
	`${L} .igs-fx-item-stack .igs-fx-item-desc{color:#c7c1b6;opacity:1;}`,
	`${L} .igs-fx-item-stack .igs-fx-item-seal{align-self:flex-end;width:22px;height:22px;font-size:14px;${fi}}`,
	`${L} .igs-fx-item-stack .igs-fx-item-more{border:0;border-radius:0;background:rgba(12,11,10,.9);color:#c7c1b6;font-family:${Xr};}`
].join("\n");
var R = "__ROOT__[data-igs-log-skin=\"wuxia-ink\"] #igs-log", mi = "\"IGS-MaShanZheng\",\"LXGW WenKai\",serif", hi = (e) => `calc(${e}px * var(--igs-log-mk))`, gi = `${R}:is(:not([data-shape]),[data-shape="card"]) .igs-log-row:not(.is-cont) .igs-log-av`, _i = [
	`${gi}{z-index:0;border-radius:0;}`,
	`${R}:is(:not([data-shape]),[data-shape="card"]) .igs-log-av.is-letter,${R}:not([data-editing]):is(:not([data-shape]),[data-shape="card"]) .igs-log-av{box-shadow:none;}`,
	`${gi}:not(.is-letter){box-sizing:border-box;padding:0 28px;background-clip:content-box;}`,
	`${gi}.is-letter{background-color:transparent;}`,
	`${gi}::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:inherit;background-clip:border-box;${F(Hr)}}`,
	`${gi}.is-letter::before{background-color:var(--igs-log-hue);}`,
	`${gi}::after{content:"";position:absolute;inset:0;pointer-events:none;background:${Ur} center/100% 100% no-repeat;}`
];
[
	`${R} .igs-log-chip{height:auto;min-height:0;padding:${hi(2)} ${hi(7)} ${hi(1)} ${hi(8)};border-radius:0;background:#a8382a;color:#f5ece0;font-family:${mi};font-weight:400;font-size:calc(9px + ${hi(6)});line-height:1.2;letter-spacing:.16em;text-shadow:none;transform:rotate(-2deg);${F(Br)}}`,
	`${R} .igs-log-name{font-family:${mi};font-weight:400;font-size:18px;letter-spacing:.1em;color:#f3eee4;}`,
	`${R} .igs-log-name>b{font-weight:400;}`,
	..._i,
	`${R} .igs-log-row+.igs-log-row::before{left:70px;right:18%;top:-3px;height:6px;border-top:0;clip-path:none;background:${$r(".22")};${F(Fr)}}`,
	`${R} .igs-log-scene{gap:14px;font-family:${mi};font-size:14px;letter-spacing:.4em;color:#c7c1b6;}`,
	`${R} .igs-log-scene::before,${R} .igs-log-scene::after{width:72px;height:6px;border-top:0;background:${$r(".4")};${F(Fr)}}`,
	`${R} .igs-log-scene::before{transform:scaleX(-1);}`,
	`${R} .igs-log-card{border-radius:0;background:${pi};box-shadow:inset 0 0 0 1px ${$r(".1")},inset 0 0 0 4px rgba(12,11,10,.92),inset 0 0 0 5px ${$r(".2")};font-family:${Xr};}`,
	`${R} .igs-log-card b{color:#f3eee4;font-family:${mi};font-weight:400;}`
].join("\n");
var vi = w(Gr, "any"), yi = {
	id: Gr,
	titleCard: {
		css: [
			`${vi}{left:0;right:0;top:36.3%;bottom:auto;height:150px;transform:none;min-width:0;max-width:none;writing-mode:horizontal-tb;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:0;border:0;border-radius:0;background:none;box-shadow:none;isolation:isolate;color:#f3eee4;text-shadow:none;}`,
			`${vi}::before{display:block;content:"";position:absolute;left:0;right:0;top:0;bottom:0;width:auto;height:auto;margin:0;z-index:-1;border:0;background:rgba(22,21,19,.93);${F(Wr)}animation:stgal-wx-title-unroll .88s cubic-bezier(.3,.7,.2,1) .08s both;}`,
			`${vi}::after{display:grid;place-items:center;content:attr(data-igs-seal);color:#f5ece0;font:400 17px/1 ${ze};letter-spacing:0;text-shadow:none;writing-mode:horizontal-tb;position:absolute;left:calc(50% + 184px);right:auto;top:92px;bottom:auto;width:30px;height:30px;margin:0;align-self:auto;transform:none;border:0;border-radius:0;box-shadow:none;background:#a8382a;${F(zr)}animation:stgal-wx-title-stamp .32s ease-out 1.76s both;}`,
			`${vi} .stgal-title-main{writing-mode:horizontal-tb;font:400 54px/1.1 ${ze};letter-spacing:.42em;padding:0 0 0 .42em;color:#f3eee4;text-shadow:none;animation:stgal-wx-title-name .8s ease-out .72s both;}`,
			`${vi} .stgal-title-sub{writing-mode:horizontal-tb;font:400 15px ${Xr};letter-spacing:.6em;padding:0 0 0 .6em;color:rgba(243,238,228,.62);text-shadow:none;opacity:1;animation:stgal-wx-title-fade .64s 1.28s both;}`,
			`@container stgal-stage (max-width:640px){${vi}{top:40.3%;height:140px;gap:12px;}${vi}::after{left:auto;right:36px;top:86px;width:26px;height:26px;font-size:15px;}${vi} .stgal-title-main{font-size:34px;letter-spacing:.3em;padding-left:.3em;}${vi} .stgal-title-sub{font-size:13px;letter-spacing:.4em;padding-left:.4em;}}`,
			"@keyframes stgal-wx-title-unroll{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes stgal-wx-title-name{from{opacity:0;letter-spacing:.7em}to{opacity:1;letter-spacing:.42em}}@keyframes stgal-wx-title-fade{from{opacity:0}to{opacity:1}}@keyframes stgal-wx-title-stamp{0%{opacity:0;transform:scale(1.7)}55%{opacity:1;transform:scale(.94)}100%{opacity:1;transform:scale(1)}}"
		].join("\n"),
		minMs: 3600
	},
	name: "水墨武侠",
	desc: "拓片质感的浓墨横幅，毛笔题名与一枝海棠，月白字迹，江湖气十足。",
	tone: "dark",
	palette: {
		bg: "#0f0e0d",
		fg: "#ece7dd",
		bar: "#0b0a09",
		stage: ["#1f1d1a", "#060505"],
		logBg: "#0d0c0b",
		accent: "#a8382a",
		accentFg: "#f3eee4",
		nameBg: "#a8382a",
		nameFg: "#f3eee4"
	},
	logReader: {
		ring: "inset 0 0 0 1px #6a6862",
		radius: 2,
		plate: "#242423",
		chip: {
			radius: 99,
			bg: "#2c2c2b",
			ink: "#ece7dd"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: ze,
		textFont: Oe,
		thoughtFont: Oe,
		narrationFont: Oe,
		nameColor: "#f3eee4",
		textColor: "#ece7dd",
		thoughtColor: "#a39e95",
		narrationColor: "#c7c1b6"
	},
	waitMark: C("brush-tick", "#a8382a", "tap-breath"),
	dialogCss: ii,
	choiceCss: li,
	hud: di,
	item: {
		mention: "#ece7dd",
		ink: "#ece7dd",
		card: "background:rgba(12,11,10,.94);border:0;border-radius:0;box-shadow:inset 0 0 0 1px rgba(236,231,221,.1),inset 0 0 0 6px rgba(12,11,10,.94),inset 0 0 0 7px rgba(236,231,221,.2),0 4px 14px rgba(0,0,0,.45);padding-left:18px;",
		before: "left:10px;top:12px;bottom:12px;width:2px;background:linear-gradient(180deg,var(--igs-item-mark),transparent);",
		icon: "background:rgba(236,231,221,.06);border-radius:0;box-shadow:inset 0 0 0 1px rgba(236,231,221,.3);color:#ece7dd;",
		name: `font-family:${ze};font-weight:400;letter-spacing:.06em;`,
		desc: "color:#c7c1b6;opacity:1;"
	}
}, bi = "warm-picturebook", xi = a(bi), Si = "#4f4a45", Ci = "#f1ede9", wi = [
	v(bi, {
		height: 176,
		text: {
			top: 28,
			speakerTop: 36,
			right: 44,
			bottom: 26,
			left: 44
		},
		rise: 22,
		frameCss: `background:${Ci};border:2px solid ${Si};border-radius:14px;box-shadow:inset 0 -12px 0 #55514b,0 2px 0 rgba(79,74,69,.18);-webkit-backdrop-filter:none;backdrop-filter:none;`,
		speakerCss: `left:34px;top:-22px;${p}overflow:clip;overflow-clip-margin:8px;min-width:210px;max-width:calc(100% - 68px);height:44px;line-height:44px;padding:0 42px 0 58px;background:repeating-linear-gradient(135deg,#5b5650 0 5px,${Si} 5px 10px);border:0;border-radius:22px;box-shadow:0 0 0 3px ${Ci};font-size:17px;font-weight:500;letter-spacing:.16em;text-shadow:0 1px 0 #2f2b27,0 0 3px rgba(47,43,39,.6);`,
		textCss: "letter-spacing:.05em;text-shadow:0 1px 0 rgba(255,255,255,.6);"
	}),
	c(`${xi} .igs-speaker::before{content:"";position:absolute;left:26px;top:50%;width:12px;height:12px;margin-top:-6px;background:linear-gradient(#a6dcd4 0 0) 0 0/5px 5px,linear-gradient(#a6dcd4 0 0) 7px 0/5px 5px,linear-gradient(#a6dcd4 0 0) 0 7px/5px 5px,linear-gradient(#a6dcd4 0 0) 7px 7px/5px 5px;background-repeat:no-repeat;}`),
	c(`${xi} .igs-speaker::after{content:"";position:absolute;inset:-6px;border:2px solid ${Si};border-radius:999px;pointer-events:none;-webkit-mask:linear-gradient(#000 0 0) left top/36% 50% no-repeat,linear-gradient(#000 0 0) right bottom/40% 50% no-repeat,linear-gradient(#000 0 0) right top/30px 100% no-repeat;mask:linear-gradient(#000 0 0) left top/36% 50% no-repeat,linear-gradient(#000 0 0) right bottom/40% 50% no-repeat,linear-gradient(#000 0 0) right top/30px 100% no-repeat;}`)
].join("\n"), Ti = "linear-gradient(#a6dcd4 0 0) 0 0/5px 5px,linear-gradient(#a6dcd4 0 0) 7px 0/5px 5px,linear-gradient(#a6dcd4 0 0) 0 7px/5px 5px,linear-gradient(#a6dcd4 0 0) 7px 7px/5px 5px", Ei = w(bi), Di = {
	id: bi,
	titleCard: { css: [...Qe(bi, "background:#f1ede9;border:2px solid #4f4a45;border-radius:14px;box-shadow:inset 0 -5px 0 #55514b,0 2px 0 rgba(79,74,69,.18);padding-bottom:10px;"), `${Ei} .stgal-title-sub{${Ze("#4f9a92", "#f4efe9")}}`].join("\n") },
	name: "温暖绘本",
	desc: "米白纸面粗墨描边，斜纹胶囊名牌配薄荷小方块，像翻开一本童书。",
	tone: "light",
	palette: {
		bg: "#f1ede9",
		fg: "#4f4a45",
		bar: "#e5dfd8",
		stage: ["#efe9e2", "#dcd3c8"],
		logBg: "#f4f0eb",
		accent: "#4f4a45",
		accentFg: "#f4efe9",
		nameBg: "#4f4a45",
		nameFg: "#f4efe9"
	},
	logReader: {
		ring: "inset 0 0 0 1.5px #4f4a45",
		radius: 12,
		plate: "#f2e4ca",
		chip: {
			radius: 8,
			bg: "#f4dfb8",
			ink: "#4f4a45"
		}
	},
	typography: {
		nameAlign: "center",
		nameFont: Pe,
		textFont: x,
		thoughtFont: x,
		narrationFont: x,
		nameColor: "#f4efe9",
		textColor: "#4f4a45",
		thoughtColor: "#4f9a92",
		narrationColor: "#706861"
	},
	waitMark: C("star", "#4f9a92", "tap-hop"),
	dialogCss: wi,
	choiceCss: ve(bi, {
		"": "box-sizing:border-box;min-height:44px;padding:9px 44px 9px 50px;border:2px solid #4f4a45;border-radius:999px;background:#f1ede9;box-shadow:0 3px 0 rgba(79,74,69,.28);color:#4f4a45;font-weight:500;letter-spacing:.1em;",
		"::before": `content:"";position:absolute;left:22px;top:50%;width:12px;height:12px;margin-top:-6px;background:${Ti};background-repeat:no-repeat;`,
		":hover": "border-color:#4f4a45;background:repeating-linear-gradient(135deg,#5b5650 0 5px,#4f4a45 5px 10px);box-shadow:0 0 0 3px #f1ede9,0 0 0 5px #4f4a45;color:#f4efe9;",
		":active": "transform:translateY(2px);box-shadow:0 0 0 3px #f1ede9,0 0 0 5px #4f4a45;"
	}),
	hud: {
		neutral: "#8c847c",
		panel: `background:#f1ede9;border:2px solid #4f4a45;border-radius:${g(14)};box-shadow:inset 0 ${g(-6)} 0 #55514b,0 2px 0 rgba(79,74,69,.18);padding-bottom:${g(12)};`,
		ink: "#4f4a45",
		emotion: `padding:${g(2)} ${g(12)} ${g(2)} ${g(24)};border:0;border-radius:999px;background:linear-gradient(#a6dcd4 0 0) ${g(9)} calc(50% - ${g(2.5)})/${g(4)} ${g(4)} no-repeat,linear-gradient(#a6dcd4 0 0) ${g(14)} calc(50% - ${g(2.5)})/${g(4)} ${g(4)} no-repeat,linear-gradient(#a6dcd4 0 0) ${g(9)} calc(50% + ${g(2.5)})/${g(4)} ${g(4)} no-repeat,linear-gradient(#a6dcd4 0 0) ${g(14)} calc(50% + ${g(2.5)})/${g(4)} ${g(4)} no-repeat,repeating-linear-gradient(135deg,#5b5650 0 4px,#4f4a45 4px 8px);box-shadow:0 0 0 2px #f1ede9,0 0 0 3.5px #4f4a45;color:#f4efe9;letter-spacing:.12em;margin:0 ${g(4)};`,
		avatar: `filter:${_("#f1ede9", 2.5)} ${_("#4f4a45", 1.5)};`,
		placeholder: "background:repeating-linear-gradient(135deg,#e7e1da 0 4px,#ded7cf 4px 8px);color:#4f4a45;",
		placeholderSvg: "fill:#f4efe9;stroke:#4f4a45;stroke-width:1.8;",
		track: `height:${g(9)};border:1.5px solid #4f4a45;border-radius:999px;background:#e3ddd6;`,
		fill: `background:repeating-linear-gradient(135deg,rgba(255,255,255,.22) 0 3px,transparent 3px 6px),${m(90, "#f1ede9")} !important;border-radius:999px;`
	},
	item: {
		mention: "#2c7a70",
		ink: "#4f4a45",
		card: "background:#f1ede9;border:2px solid #4f4a45;border-radius:14px;box-shadow:inset 0 -6px 0 #55514b,0 2px 0 rgba(79,74,69,.18);padding-bottom:14px;",
		before: "left:14px;bottom:0;width:26px;height:6px;border-radius:3px 3px 0 0;",
		icon: "background:repeating-linear-gradient(135deg,#e7e1da 0 4px,#ded7cf 4px 8px);border-radius:10px;box-shadow:inset 0 0 0 1.5px #4f4a45;color:#4f4a45;",
		desc: "color:#6c655e;opacity:1;"
	}
}, Oi = "fairy-tale", z = "122,138,82", ki = "#5e6b3c", Ai = "#4a4034", ji = "#d9a441", Mi = "#dc6a5c", Ni = "#e9a597", Pi = 11, Fi = 11, Ii = Object.freeze({
	dawn: "250,240,234",
	dusk: "249,234,212",
	night: "192,190,176",
	midnight: "160,160,150"
}), Li = "250,246,234", B = (e) => `rgba(var(--ft-paper,${Li}),${e})`, Ri = B, zi = `__ROOT__[data-igs-dialog-skin="${Oi}"]`, Bi = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${Oi}"]`, Vi = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, Hi = "#7a8a52", Ui = Vi("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"120\" height=\"120\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".85\" numOctaves=\"2\" stitchTiles=\"stitch\"/><feColorMatrix values=\"0 0 0 0 .38 0 0 0 0 .3 0 0 0 0 .2 .2 0 0 0 -.05\"/></filter><rect width=\"120\" height=\"120\" filter=\"url(#n)\"/></svg>"), Wi = Vi("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M12 1.5C12.7 8.1 15.9 11.3 22.5 12C15.9 12.7 12.7 15.9 12 22.5C11.3 15.9 8.1 12.7 1.5 12C8.1 11.3 11.3 8.1 12 1.5Z\"/></svg>"), Gi = Vi("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 28\"><path fill=\"#e2e8c8\" d=\"M0 14Q40 4 80 14T160 14V28H0Z\"/><path fill=\"#cbd6a8\" d=\"M0 22Q40 14 80 22T160 22V28H0Z\"/></svg>"), Ki = ([e, t, n, r]) => `<g transform="translate(${e} ${t}) rotate(${n}) scale(${r})"><path fill="${Mi}" d="M0-10C7-10 10-5 8 2C6 8 2 11 0 12C-2 11-6 8-8 2C-10-5-7-10 0-10Z"/><g fill="#fbe3a8">${[
	[-4, -4],
	[1, -5],
	[5, -2],
	[-3, 2],
	[2, 2],
	[0, 7]
].map(([e, t]) => `<ellipse cx="${e}" cy="${t}" rx=".8" ry="1.2"/>`).join("")}</g><path fill="#6f8a4a" d="M-7-10L-2-9L0-14L2-9L7-10L3-6.5L-3-6.5Z"/></g>`, qi = ([e, t, n, r]) => `<g transform="translate(${e} ${t})">${[
	0,
	72,
	144,
	216,
	288
].map((e) => `<circle transform="rotate(${e})" cy="${-n}" r="${n}" fill="${r}"/>`).join("")}<circle r="${n * .7}" fill="${ji}"/></g>`, Ji = ([e, t, n, r]) => `<path d="M${e} 84V${t}" stroke="${Hi}" stroke-width="1.4" stroke-linecap="round"/><path transform="translate(${e} ${84 - (84 - t) * r}) scale(${n} 1) rotate(28) scale(.68)" fill="#8fa06a" d="M0 0C-8-4-11-13-9-18C-2-13 0-7 0 0Z"/>`, Yi = ([e, t, n, r, i]) => `${Ji([
	e,
	t,
	r,
	i
])}<g transform="translate(${e} ${t})">${[
	0,
	45,
	90,
	135,
	180,
	225,
	270,
	315
].map((e) => `<ellipse transform="rotate(${e})" cy="${-n * .85}" rx="${n * .42}" ry="${n * .8}" fill="#fffaf0" stroke="#d6ccb2" stroke-width=".6"/>`).join("")}<circle r="${n * .42}" fill="${ji}"/></g>`, Xi = ([e, t, n, r]) => `${Ji([
	e,
	t,
	n,
	r
])}<path transform="translate(${e} ${t})" fill="${Ni}" d="M-5 0Q-6.5-9-3.5-11L0-6.5L3.5-11Q6.5-9 5 0Q0 4-5 0Z"/>`, Zi = `<g transform="translate(84 22) rotate(-18)"><ellipse cx="-4" cy="-2" rx="4" ry="3.2" fill="${Ni}"/><ellipse cx="4" cy="-2" rx="4" ry="3.2" fill="${Ni}"/><ellipse cx="-3" cy="3" rx="2.6" ry="2.2" fill="#fffaf0"/><ellipse cx="3" cy="3" rx="2.6" ry="2.2" fill="#fffaf0"/><path d="M0-4V5" stroke="#6b5a44" stroke-width="1.2" stroke-linecap="round"/></g>`, Qi = `<ellipse transform="translate(30 24) rotate(30)" rx="2.4" ry="1.4" fill="${Ni}"/><ellipse transform="translate(192 30) rotate(-25)" rx="2.2" ry="1.3" fill="#fffaf0" stroke="#d6ccb2" stroke-width=".5"/>`, $i = ([e, t]) => `<path transform="translate(${e} 84) scale(${t} 1)" fill="#8fa06a" d="M0 0C-8-4-11-13-9-18C-2-13 0-7 0 0Z"/>`, ea = Vi(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 40"><path fill="#8fa06a" d="M30 38C24 30 26 20 34 16C38 24 36 32 30 38Z"/>${Ki([
	16,
	26,
	-14,
	1
])}${Ki([
	44,
	28,
	12,
	.85
])}${qi([
	64,
	30,
	3.4,
	"#fffaf0"
])}</svg>`), ta = Vi(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 84"><defs><pattern id="c" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fbf6ea"/><rect width="3" height="6" fill="#b4c095"/><rect width="6" height="3" fill="#b4c095"/><rect width="3" height="3" fill="#8fa06a"/></pattern></defs>${[
	[30, .9],
	[62, -1],
	[178, 1]
].map($i).join("")}${Xi([
	18,
	54,
	-1,
	.35
])}${Yi([
	36,
	36,
	6,
	1,
	.55
])}${Yi([
	50,
	62,
	4.6,
	-1,
	.3
])}${Yi([
	166,
	46,
	5.5,
	-1,
	.42
])}${Xi([
	186,
	62,
	1,
	.3
])}${Zi}${Qi}<path d="M98 52Q125 12 152 52" fill="none" stroke="#9b7448" stroke-width="3.2" stroke-linecap="round"/><path fill="url(#c)" stroke="#8fa06a" stroke-width=".6" d="M100 52C104 40 118 37 128 45C135 38 147 41 150 52Z"/><rect x="88" y="50" width="74" height="7" rx="3.5" fill="#a97e4f"/><path fill="#c39a68" d="M92 57H158L151 82H99Z"/><path fill="none" stroke="#9b7448" stroke-width="1.1" d="M95 65H155M97 73H153M108 57L106 82M125 57V82M142 57L144 82"/></svg>`), na = Vi(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -15 24 28">${Ki([
	0,
	0,
	0,
	1
])}</svg>`), ra = (e) => `repeating-linear-gradient(${e}deg,rgba(${z},.3) 0 ${Pi / 2}px,transparent ${Pi / 2}px ${Pi}px)`, ia = (e, t, n) => `background-image:${ta},${ea},${Gi},${Ui},linear-gradient(${B(1)},${B(1)}),${ra(90)},${ra(180)};background-origin:padding-box,padding-box,padding-box,padding-box,padding-box,border-box,border-box;background-clip:padding-box,padding-box,padding-box,padding-box,padding-box,border-box,border-box;background-repeat:no-repeat,no-repeat,repeat-x,repeat,no-repeat,repeat,repeat;background-position:right 14px bottom 4px,left 16px bottom 4px,0 100%,0 0,0 0,0 0,0 0;background-size:${e},${t},${n},120px 120px,100% 100%,${Pi}px ${Pi}px,${Pi}px ${Pi}px;`, aa = [
	...Object.entries(Ii).map(([e, t]) => `${zi}[data-igs-scene-time="${e}"]{--ft-paper:${t};}`),
	v(Oi, {
		height: 200,
		text: {
			top: 26,
			speakerTop: 46,
			right: 44,
			bottom: 36,
			left: 44
		},
		rise: 14,
		frameCss: `background-color:${B(1)};${ia("260px 109px", "124px 62px", "220px 40px")}border:${Fi}px solid transparent;border-radius:28px;box-shadow:0 0 0 1px rgba(${z},.35),0 6px 18px rgba(60,50,30,.24);-webkit-backdrop-filter:none;backdrop-filter:none;`,
		speakerCss: `left:52px;top:-21px;width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 76px);height:44px;line-height:44px;padding:0 28px 0 50px;background:${B(1)};border:0;border-radius:999px;box-shadow:inset 0 0 0 2.5px ${Ni},0 0 0 3px ${B(1)},0 3px 8px rgba(60,50,30,.22);font-size:24px;font-weight:400;letter-spacing:.1em;text-shadow:none;`,
		textCss: "letter-spacing:.05em;"
	}),
	c(`${Bi}::before{content:"";position:absolute;inset:6px;border:3px dotted ${Ni};border-radius:17px;pointer-events:none;}`),
	c(`${Bi} .igs-speaker::before{content:"";position:absolute;left:17px;top:50%;width:22px;height:26px;margin-top:-14px;background:${na} center/contain no-repeat;}`),
	`@container stgal-stage (max-width:640px){${c(`${Bi},${Bi}[data-igs-has-speaker="1"]{padding-left:26px;padding-right:22px;${ia("160px 67px", "80px 40px", "150px 27px")}}${Bi} .igs-speaker{left:12px;max-width:calc(100% - 24px);}`)}}`
].join("\n"), oa = `${zi} .igs-option-bubble`, sa = [
	`${oa}{box-sizing:border-box;min-height:44px;padding:10px 44px;border:0;border-radius:999px;background:${B(1)};box-shadow:inset 0 0 0 1px rgba(${z},.38),0 2px 8px rgba(60,50,30,.12);color:${Ai};letter-spacing:.1em;text-shadow:none;}`,
	`${oa}::before{content:"";position:absolute;left:20px;top:50%;width:11px;height:11px;margin-top:-5.5px;background:${ji};-webkit-mask:${Wi} center/contain no-repeat;mask:${Wi} center/contain no-repeat;opacity:0;transform:scale(.6);transition:opacity .2s,transform .2s;}`,
	`${oa}:hover{background:linear-gradient(rgba(${z},.16),rgba(${z},.16)),${B(".95")};box-shadow:inset 0 0 0 1px rgba(${z},.7),0 3px 10px rgba(60,50,30,.16);color:${ki};}`,
	`${oa}:hover::before{opacity:1;transform:scale(1);}`,
	`${oa}:active{transform:translateY(1px);}`
].join("\n"), ca = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, la = (e, t) => `drop-shadow(${t}px 0 0 ${e}) drop-shadow(-${t}px 0 0 ${e}) drop-shadow(0 ${t}px 0 ${e}) drop-shadow(0 -${t}px 0 ${e})`, ua = (e) => `background:${B(e)};border:0;border-radius:${ca(12)};box-shadow:inset 0 0 0 1px rgba(${z},.3),0 2px 10px rgba(60,50,30,.12);`, da = Object.freeze({
	neutral: "#a8a48f",
	panel: ua(".97"),
	toast: `${ua(".96")}color:${Ai};text-shadow:none;`,
	ink: Ai,
	emotion: `padding:0 ${ca(12)};border:0;border-radius:999px;background:rgb(${z});box-shadow:0 0 0 1.5px ${B(1)};color:#fffaf0;letter-spacing:.12em;text-shadow:none;`,
	avatar: `filter:${la(B(1), 2)} ${la(`rgba(${z},.55)`, 1)};`,
	badge: `content:"";position:absolute;right:${ca(-2)};bottom:${ca(-2)};width:${ca(9)};height:${ca(9)};border-radius:50%;background:${ji};box-shadow:0 0 0 1.5px ${B(1)};`,
	placeholder: "background:linear-gradient(180deg,#f3eedd,#dfe5cc);color:#5e6b3c;",
	placeholderSvg: "fill:none;stroke:#5e6b3c;stroke-width:1.3;",
	track: `height:${ca(6)};border:0;border-radius:999px;background:rgba(${z},.18);`,
	fill: `background:color-mix(in srgb,var(--igs-hud-fill-color) 88%,rgb(${z})) !important;border-radius:999px;`,
	value: "font-weight:400;"
}), fa = w(Oi), pa = {
	id: Oi,
	titleCard: { css: [
		`${fa}{${Xe}border:7px solid transparent;border-radius:14px;background:linear-gradient(${Ri(1)},${Ri(1)}) padding-box,repeating-conic-gradient(#e9a3a0 0 25%,#fbf3e6 0 50%) 0 0/14px 14px border-box;box-shadow:0 6px 0 rgba(74,64,52,.18),0 10px 24px rgba(40,30,20,.22);}`,
		`${fa}::before,${fa}::after{display:none;}`,
		`${fa} .stgal-title-main::before,${fa} .stgal-title-main::after{${Ye(12, "#e0b45a", Wi)}}`,
		`${fa} .stgal-title-sub{color:#6f8250;}`
	].join("\n") },
	name: "童话小镇",
	desc: "奶油纸面镶鼠尾草格子布边，角落野餐篮、雏菊与草莓，像一页童话插画。",
	tone: "light",
	palette: {
		bg: "#f6f0e0",
		fg: "#4a4034",
		bar: "#ece4cf",
		stage: ["#f3ecd8", "#dcd3b8"],
		logBg: "#f8f3e6",
		accent: "#7a8a52",
		accentFg: "#fbf6ea",
		nameBg: "#b65a4d",
		nameFg: "#fbf6ea"
	},
	logReader: {
		ring: "inset 0 0 0 1.5px #e9a597, 0 0 0 3px #f6f1e2, 0 0 0 4px #e0d8c0",
		radius: 14,
		plate: "#e9e6cf",
		chip: {
			radius: 99,
			bg: "#f2dfd3",
			ink: "#a8503f"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: Me,
		textFont: x,
		thoughtFont: x,
		narrationFont: x,
		nameColor: "#b65a4d",
		textColor: "#4a4034",
		thoughtColor: "#6f8250",
		narrationColor: "#776c5c"
	},
	waitMark: C("strawberry", "#dc6a5c", "tap-hop"),
	dialogCss: aa,
	choiceCss: sa,
	hud: da,
	item: {
		mention: "#b04a3e",
		ink: "#4a4034",
		card: `border:6px solid transparent;border-radius:16px;padding:3px 10px 3px 8px;background:linear-gradient(${Ri(1)},${Ri(1)}) padding-box,repeating-linear-gradient(90deg,rgba(122,138,82,.3) 0 4px,transparent 4px 8px) border-box,repeating-linear-gradient(180deg,rgba(122,138,82,.3) 0 4px,transparent 4px 8px) border-box,#fbf6ea;box-shadow:0 0 0 1px rgba(122,138,82,.35),0 4px 12px rgba(60,50,30,.22);`,
		before: "right:6px;top:5px;width:10px;height:10px;border-radius:50%;box-shadow:0 0 0 2px #fbf6ea;z-index:1;",
		after: "inset:0;border:2px dotted #e9a597;border-radius:10px;",
		icon: "background:#efe8d4;border-radius:12px;box-shadow:inset 0 0 0 1.5px #e9a597;color:#7a8a52;",
		desc: "color:#6b5d4b;opacity:1;"
	}
}, ma = "day-minimal", ha = a(ma), ga = 32, _a = [
	v(ma, {
		height: 172,
		text: {
			top: 46,
			speakerTop: 46,
			right: 56,
			bottom: 22,
			left: 64
		},
		rise: 0,
		flush: !0,
		frameCss: `background-color:transparent;background-image:linear-gradient(90deg,#333 0,#383835 22%,#5f5e53 34%,rgba(150,149,130,.82) 46%,rgba(205,203,188,.45) 58%,rgba(255,255,255,0) 68%),linear-gradient(180deg,rgba(255,255,255,.8),rgba(250,249,244,.86));background-position:left top,left ${ga}px;background-size:100% ${ga}px,100% calc(100% - ${ga}px);background-repeat:no-repeat;${f}-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);`,
		speakerCss: `left:64px;top:0;${p}max-width:calc(60% - 64px);height:${ga}px;line-height:${ga}px;padding:0;background:none;border:0;font-size:16px;letter-spacing:.14em;text-shadow:0 1px 2px rgba(0,0,0,.45);`,
		textCss: "letter-spacing:.06em;text-shadow:0 1px 0 rgba(255,255,255,.8);"
	}),
	c(`${ha}::before{content:"\\00d7\\00d7\\00d7";position:absolute;left:18px;top:0;height:${ga}px;line-height:${ga}px;font:15px/${ga}px "Microsoft YaHei",sans-serif;letter-spacing:1px;background:linear-gradient(90deg,#e0826c 0 33.3%,#ebe5d0 33.3% 66.6%,#b9c4a2 66.6%);-webkit-background-clip:text;background-clip:text;color:transparent;pointer-events:none;}`),
	c(`${ha}::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,rgba(120,118,104,.5),rgba(120,118,104,.15));pointer-events:none;}`)
].join("\n"), va = "linear-gradient(90deg,#e0826c 0 3px,transparent 3px 5px,#d8d3bf 5px 8px,transparent 8px 10px,#b9c4a2 10px 13px)", ya = w(ma), ba = {
	id: ma,
	titleCard: { css: [
		`${ya}{left:0;right:auto;transform:none;min-width:0;max-width:86%;align-items:flex-start;padding:10px 96px 11px 24px;gap:2px;border:0;border-radius:0;box-shadow:none;color:#f7f5ee;text-shadow:0 1px 2px rgba(0,0,0,.45);background:linear-gradient(180deg,#e0826c 0 33.3%,#ebe5d0 33.3% 66.6%,#b9c4a2 66.6%) left top/4px 100% no-repeat,linear-gradient(90deg,#333,#3a3935 55%,rgba(95,94,83,.75) 78%,transparent);}`,
		`${ya}::before,${ya}::after{display:none;}`,
		`${ya} .stgal-title-main{padding-left:0;}`,
		`${ya} .stgal-title-sub{color:#ebe5d0;}`
	].join("\n") },
	name: "日间简约",
	desc: "白纱通栏配深色渐隐名条，三色小叉点缀，清爽的日常感。",
	tone: "light",
	palette: {
		bg: "#f4f2ec",
		fg: "#3a3935",
		bar: "#e7e4da",
		stage: ["#efece4", "#d9d5c8"],
		logBg: "#f7f5ee",
		accent: "#3a3935",
		accentFg: "#f7f5ee",
		nameBg: "#3a3935",
		nameFg: "#f7f5ee"
	},
	logReader: {
		ring: "inset 0 0 0 1px #cfd5df",
		radius: 12,
		plate: "#e8ebf0",
		chip: {
			radius: 99,
			bg: "#e3e8ef",
			ink: "#5a6a80"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: Fe,
		textFont: ke,
		thoughtFont: ke,
		narrationFont: ke,
		nameColor: "#f7f5ee",
		textColor: "#3a3935",
		thoughtColor: "#b0503f",
		narrationColor: "#5f5d55"
	},
	waitMark: C("caret", "#b0503f", "tap-soft"),
	dialogCss: _a,
	choiceCss: ve(ma, {
		"": "box-sizing:border-box;min-height:42px;padding:9px 40px 9px 44px;border:0;border-radius:0;background:linear-gradient(90deg,rgba(51,51,51,.9),rgba(62,62,58,.84) 70%,rgba(90,89,78,.78));box-shadow:0 1px 0 rgba(255,255,255,.35) inset;color:#f3f1ea;letter-spacing:.12em;",
		"::before": `content:"";position:absolute;left:14px;top:50%;width:13px;height:14px;margin-top:-7px;background:${va};`,
		":hover": "background:linear-gradient(90deg,#c9604c,#d27560 70%,#d98b74);color:#fff;",
		":active": "transform:translateX(2px);"
	}),
	hud: {
		neutral: "#8a8778",
		panel: `background:linear-gradient(180deg,#e0826c 0 33.3%,#d8d3bf 33.3% 66.6%,#b9c4a2 66.6%) left top/3px 100% no-repeat,rgba(255,255,255,.86);border:0;border-radius:0;box-shadow:0 1px 0 rgba(120,118,104,.35);padding-left:${g(12)};`,
		ink: "#3a3935",
		emotion: `padding:${g(2)} ${g(10)} ${g(2)} ${g(12)};border:0;border-radius:0;background:linear-gradient(#e0826c 0 0) left top/3px 100% no-repeat,#3a3935;color:#f7f5ee;letter-spacing:.14em;`,
		avatar: `filter:${_("#f7f5ee", 1)} ${_("#3a3935", 1)};`,
		placeholder: "background:#e7e5dc;color:#8a8778;",
		placeholderSvg: "stroke:#6f6d62;stroke-width:1.1;",
		track: `height:${g(3)};border:0;border-radius:0;background:rgba(58,57,53,.18);`,
		fill: `background:${m(90, "#8a8778")} !important;border-radius:0;`,
		value: "font-weight:400;letter-spacing:.04em;"
	},
	item: {
		mention: "#b84a35",
		ink: "#3a3935",
		card: "background:#f7f5ee;border:0;border-radius:0;box-shadow:0 1px 0 #b9b6a6;padding-left:16px;",
		before: "left:0;top:0;bottom:0;width:3px;background:linear-gradient(var(--igs-item-mark) 0 33.3%,#d8d3bf 33.3% 66.6%,#b9c4a2 66.6%);",
		icon: "background:#e7e5dc;border-radius:0;color:#6f6d62;",
		desc: "color:#6a675c;opacity:1;"
	}
}, V = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, xa = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='-20 -30 280 210'><defs><pattern id='cht' width='3.4' height='3.4' patternUnits='userSpaceOnUse'><rect width='3.4' height='3.4' fill='#dfe8f3'/><circle cx='1.7' cy='1.7' r='.8' fill='#9fb3cf'/></pattern><pattern id='ccd' width='7' height='7' patternUnits='userSpaceOnUse'><rect width='7' height='7' fill='#d3e2f3'/><circle cx='2' cy='2' r='1.2' fill='#6c7c96'/><circle cx='5.5' cy='5.5' r='.8' fill='#6c7c96' opacity='.6'/></pattern></defs><g opacity='.5' transform='rotate(-12 120 75)'><g transform='translate(132 84) scale(.85)'><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='url(#cht)' stroke-width='14' stroke-linejoin='round'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='#fff'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='#b7c7dc' stroke-width='1.3' stroke-linejoin='round' opacity='.75'/><path d='M17 24 c-3 -10 11 -15 16 -7 c3 6 -3 11 -8 8' fill='none' stroke='#b7c7dc' stroke-width='2.6' stroke-linecap='round'/><path d='M62.00 -17.00 L64.38 -11.28 L70.56 -10.78 L65.85 -6.75 L67.29 -0.72 L62.00 -3.95 L56.71 -0.72 L58.15 -6.75 L53.44 -10.78 L59.62 -11.28Z' fill='#c3cedc' stroke='#c3cedc' stroke-width='1.5' stroke-linejoin='round'/></g><g transform='translate(108 84) scale(-.85 .85)'><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='url(#cht)' stroke-width='14' stroke-linejoin='round'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='#fff'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='#b7c7dc' stroke-width='1.3' stroke-linejoin='round' opacity='.75'/><path d='M17 24 c-3 -10 11 -15 16 -7 c3 6 -3 11 -8 8' fill='none' stroke='#b7c7dc' stroke-width='2.6' stroke-linecap='round'/><path d='M62.00 -17.00 L64.38 -11.28 L70.56 -10.78 L65.85 -6.75 L67.29 -0.72 L62.00 -3.95 L56.71 -0.72 L58.15 -6.75 L53.44 -10.78 L59.62 -11.28Z' fill='#c3cedc' stroke='#c3cedc' stroke-width='1.5' stroke-linejoin='round'/></g><g transform='translate(98 6) scale(.98)'><path d='M22 128 C34 134 42 124 38 112 L31 30 C29 10 46 2 47 18 C48 34 14 48 11 76 C8 100 40 112 47 92 C52 76 30 66 24 82 C21 92 32 98 36 90' fill='none' stroke='#8ea3c1' stroke-width='9.5' stroke-linecap='round' stroke-linejoin='round'/><circle cx='21' cy='127' r='7.2' fill='#8ea3c1'/><path d='M22 128 C34 134 42 124 38 112 L31 30 C29 10 46 2 47 18 C48 34 14 48 11 76 C8 100 40 112 47 92 C52 76 30 66 24 82 C21 92 32 98 36 90' fill='none' stroke='url(#ccd)' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/><circle cx='21' cy='127' r='4.9' fill='url(#ccd)'/></g></g></svg>"), Sa = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'><path d='M11.00 7.30 L12.22 10.23 L15.37 10.48 L12.97 12.54 L13.70 15.62 L11.00 13.97 L8.30 15.62 L9.03 12.54 L6.63 10.48 L9.78 10.23Z' fill='#a9b9cf' opacity='.45' stroke='#a9b9cf' stroke-width='1' stroke-linejoin='round'/><path d='M11.00 6.40 L12.22 9.33 L15.37 9.58 L12.97 11.64 L13.70 14.72 L11.00 13.07 L8.30 14.72 L9.03 11.64 L6.63 9.58 L9.78 9.33Z' fill='#fff' stroke='#fff' stroke-width='1' stroke-linejoin='round'/><path d='M33.00 29.30 L34.22 32.23 L37.37 32.48 L34.97 34.54 L35.70 37.62 L33.00 35.97 L30.30 37.62 L31.03 34.54 L28.63 32.48 L31.78 32.23Z' fill='#a9b9cf' opacity='.45' stroke='#a9b9cf' stroke-width='1' stroke-linejoin='round'/><path d='M33.00 28.40 L34.22 31.33 L37.37 31.58 L34.97 33.64 L35.70 36.72 L33.00 35.07 L30.30 36.72 L31.03 33.64 L28.63 31.58 L31.78 31.33Z' fill='#fff' stroke='#fff' stroke-width='1' stroke-linejoin='round'/></svg>"), Ca = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 172'><defs><pattern id='ght' width='3.4' height='3.4' patternUnits='userSpaceOnUse'><rect width='3.4' height='3.4' fill='#dfe8f3'/><circle cx='1.7' cy='1.7' r='.8' fill='#9fb3cf'/></pattern><pattern id='gcd' width='7' height='7' patternUnits='userSpaceOnUse'><rect width='7' height='7' fill='#d3e2f3'/><circle cx='2' cy='2' r='1.2' fill='#6c7c96'/><circle cx='5.5' cy='5.5' r='.8' fill='#6c7c96' opacity='.6'/></pattern><pattern id='hht' width='3.4' height='3.4' patternUnits='userSpaceOnUse'><rect width='3.4' height='3.4' fill='#dfe8f3'/><circle cx='1.7' cy='1.7' r='.8' fill='#9fb3cf'/></pattern><pattern id='hcd' width='7' height='7' patternUnits='userSpaceOnUse'><rect width='7' height='7' fill='#f9dbe6'/><circle cx='2' cy='2' r='1.2' fill='#c9789a'/><circle cx='5.5' cy='5.5' r='.8' fill='#c9789a' opacity='.6'/></pattern><filter id='glow' x='-25%' y='-25%' width='150%' height='150%'><feDropShadow dx='0' dy='0' stdDeviation='3.2' flood-color='#fff' flood-opacity='.95'/><feDropShadow dx='0' dy='3' stdDeviation='3' flood-color='#46536d' flood-opacity='.3'/></filter><linearGradient id='pg' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#8e949e'/><stop offset='.7' stop-color='#c4c3cc'/><stop offset='1' stop-color='#e2d3dc'/></linearGradient><linearGradient id='pp' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#fbe6ee'/><stop offset='1' stop-color='#f3cbdb'/></linearGradient><clipPath id='ph'><rect x='-39' y='-49' width='78' height='80' rx='1.5'/></clipPath><pattern id='pindot' width='4.2' height='4.2' patternUnits='userSpaceOnUse'><rect width='4.2' height='4.2' fill='#b4c7e2'/><circle cx='1.1' cy='1.1' r='.85' fill='#fff' opacity='.9'/><circle cx='3.2' cy='3.2' r='.85' fill='#fff' opacity='.9'/></pattern></defs><g transform='translate(66 80) rotate(-9)'><rect x='-46' y='-56' width='92' height='110' rx='3' fill='#fff' filter='url(#glow)'/><g clip-path='url(#ph)'><rect x='-39' y='-49' width='78' height='80' fill='url(#pg)'/><path d='M-36.00 -49.20 L-35.15 -47.16 L-32.96 -46.99 L-34.63 -45.56 L-34.12 -43.41 L-36.00 -44.56 L-37.88 -43.41 L-37.37 -45.56 L-39.04 -46.99 L-36.85 -47.16Z' fill='#fff' opacity='.85'/><path d='M-23.00 -49.20 L-22.15 -47.16 L-19.96 -46.99 L-21.63 -45.56 L-21.12 -43.41 L-23.00 -44.56 L-24.88 -43.41 L-24.37 -45.56 L-26.04 -46.99 L-23.85 -47.16Z' fill='#fff' opacity='.85'/><path d='M-10.00 -49.20 L-9.15 -47.16 L-6.96 -46.99 L-8.63 -45.56 L-8.12 -43.41 L-10.00 -44.56 L-11.88 -43.41 L-11.37 -45.56 L-13.04 -46.99 L-10.85 -47.16Z' fill='#fff' opacity='.85'/><path d='M3.00 -49.20 L3.85 -47.16 L6.04 -46.99 L4.37 -45.56 L4.88 -43.41 L3.00 -44.56 L1.12 -43.41 L1.63 -45.56 L-0.04 -46.99 L2.15 -47.16Z' fill='#fff' opacity='.85'/><path d='M16.00 -49.20 L16.85 -47.16 L19.04 -46.99 L17.37 -45.56 L17.88 -43.41 L16.00 -44.56 L14.12 -43.41 L14.63 -45.56 L12.96 -46.99 L15.15 -47.16Z' fill='#fff' opacity='.85'/><path d='M29.00 -49.20 L29.85 -47.16 L32.04 -46.99 L30.37 -45.56 L30.88 -43.41 L29.00 -44.56 L27.12 -43.41 L27.63 -45.56 L25.96 -46.99 L28.15 -47.16Z' fill='#fff' opacity='.85'/><path d='M-30.00 -36.20 L-29.15 -34.16 L-26.96 -33.99 L-28.63 -32.56 L-28.12 -30.41 L-30.00 -31.56 L-31.88 -30.41 L-31.37 -32.56 L-33.04 -33.99 L-30.85 -34.16Z' fill='#fff' opacity='.85'/><path d='M-17.00 -36.20 L-16.15 -34.16 L-13.96 -33.99 L-15.63 -32.56 L-15.12 -30.41 L-17.00 -31.56 L-18.88 -30.41 L-18.37 -32.56 L-20.04 -33.99 L-17.85 -34.16Z' fill='#fff' opacity='.85'/><path d='M-4.00 -36.20 L-3.15 -34.16 L-0.96 -33.99 L-2.63 -32.56 L-2.12 -30.41 L-4.00 -31.56 L-5.88 -30.41 L-5.37 -32.56 L-7.04 -33.99 L-4.85 -34.16Z' fill='#fff' opacity='.85'/><path d='M9.00 -36.20 L9.85 -34.16 L12.04 -33.99 L10.37 -32.56 L10.88 -30.41 L9.00 -31.56 L7.12 -30.41 L7.63 -32.56 L5.96 -33.99 L8.15 -34.16Z' fill='#fff' opacity='.85'/><path d='M22.00 -36.20 L22.85 -34.16 L25.04 -33.99 L23.37 -32.56 L23.88 -30.41 L22.00 -31.56 L20.12 -30.41 L20.63 -32.56 L18.96 -33.99 L21.15 -34.16Z' fill='#fff' opacity='.85'/><path d='M35.00 -36.20 L35.85 -34.16 L38.04 -33.99 L36.37 -32.56 L36.88 -30.41 L35.00 -31.56 L33.12 -30.41 L33.63 -32.56 L31.96 -33.99 L34.15 -34.16Z' fill='#fff' opacity='.85'/><path d='M-36.00 -23.20 L-35.15 -21.16 L-32.96 -20.99 L-34.63 -19.56 L-34.12 -17.41 L-36.00 -18.56 L-37.88 -17.41 L-37.37 -19.56 L-39.04 -20.99 L-36.85 -21.16Z' fill='#fff' opacity='.85'/><path d='M-23.00 -23.20 L-22.15 -21.16 L-19.96 -20.99 L-21.63 -19.56 L-21.12 -17.41 L-23.00 -18.56 L-24.88 -17.41 L-24.37 -19.56 L-26.04 -20.99 L-23.85 -21.16Z' fill='#fff' opacity='.85'/><path d='M-10.00 -23.20 L-9.15 -21.16 L-6.96 -20.99 L-8.63 -19.56 L-8.12 -17.41 L-10.00 -18.56 L-11.88 -17.41 L-11.37 -19.56 L-13.04 -20.99 L-10.85 -21.16Z' fill='#fff' opacity='.85'/><path d='M3.00 -23.20 L3.85 -21.16 L6.04 -20.99 L4.37 -19.56 L4.88 -17.41 L3.00 -18.56 L1.12 -17.41 L1.63 -19.56 L-0.04 -20.99 L2.15 -21.16Z' fill='#fff' opacity='.85'/><path d='M16.00 -23.20 L16.85 -21.16 L19.04 -20.99 L17.37 -19.56 L17.88 -17.41 L16.00 -18.56 L14.12 -17.41 L14.63 -19.56 L12.96 -20.99 L15.15 -21.16Z' fill='#fff' opacity='.85'/><path d='M29.00 -23.20 L29.85 -21.16 L32.04 -20.99 L30.37 -19.56 L30.88 -17.41 L29.00 -18.56 L27.12 -17.41 L27.63 -19.56 L25.96 -20.99 L28.15 -21.16Z' fill='#fff' opacity='.85'/><path d='M-30.00 -10.20 L-29.15 -8.16 L-26.96 -7.99 L-28.63 -6.56 L-28.12 -4.41 L-30.00 -5.56 L-31.88 -4.41 L-31.37 -6.56 L-33.04 -7.99 L-30.85 -8.16Z' fill='#fff' opacity='.85'/><path d='M-17.00 -10.20 L-16.15 -8.16 L-13.96 -7.99 L-15.63 -6.56 L-15.12 -4.41 L-17.00 -5.56 L-18.88 -4.41 L-18.37 -6.56 L-20.04 -7.99 L-17.85 -8.16Z' fill='#fff' opacity='.85'/><path d='M-4.00 -10.20 L-3.15 -8.16 L-0.96 -7.99 L-2.63 -6.56 L-2.12 -4.41 L-4.00 -5.56 L-5.88 -4.41 L-5.37 -6.56 L-7.04 -7.99 L-4.85 -8.16Z' fill='#fff' opacity='.85'/><path d='M9.00 -10.20 L9.85 -8.16 L12.04 -7.99 L10.37 -6.56 L10.88 -4.41 L9.00 -5.56 L7.12 -4.41 L7.63 -6.56 L5.96 -7.99 L8.15 -8.16Z' fill='#fff' opacity='.85'/><path d='M22.00 -10.20 L22.85 -8.16 L25.04 -7.99 L23.37 -6.56 L23.88 -4.41 L22.00 -5.56 L20.12 -4.41 L20.63 -6.56 L18.96 -7.99 L21.15 -8.16Z' fill='#fff' opacity='.85'/><path d='M35.00 -10.20 L35.85 -8.16 L38.04 -7.99 L36.37 -6.56 L36.88 -4.41 L35.00 -5.56 L33.12 -4.41 L33.63 -6.56 L31.96 -7.99 L34.15 -8.16Z' fill='#fff' opacity='.85'/><path d='M-36.00 2.80 L-35.15 4.84 L-32.96 5.01 L-34.63 6.44 L-34.12 8.59 L-36.00 7.44 L-37.88 8.59 L-37.37 6.44 L-39.04 5.01 L-36.85 4.84Z' fill='#fff' opacity='.85'/><path d='M-23.00 2.80 L-22.15 4.84 L-19.96 5.01 L-21.63 6.44 L-21.12 8.59 L-23.00 7.44 L-24.88 8.59 L-24.37 6.44 L-26.04 5.01 L-23.85 4.84Z' fill='#fff' opacity='.85'/><path d='M-10.00 2.80 L-9.15 4.84 L-6.96 5.01 L-8.63 6.44 L-8.12 8.59 L-10.00 7.44 L-11.88 8.59 L-11.37 6.44 L-13.04 5.01 L-10.85 4.84Z' fill='#fff' opacity='.85'/><path d='M3.00 2.80 L3.85 4.84 L6.04 5.01 L4.37 6.44 L4.88 8.59 L3.00 7.44 L1.12 8.59 L1.63 6.44 L-0.04 5.01 L2.15 4.84Z' fill='#fff' opacity='.85'/><path d='M16.00 2.80 L16.85 4.84 L19.04 5.01 L17.37 6.44 L17.88 8.59 L16.00 7.44 L14.12 8.59 L14.63 6.44 L12.96 5.01 L15.15 4.84Z' fill='#fff' opacity='.85'/><path d='M29.00 2.80 L29.85 4.84 L32.04 5.01 L30.37 6.44 L30.88 8.59 L29.00 7.44 L27.12 8.59 L27.63 6.44 L25.96 5.01 L28.15 4.84Z' fill='#fff' opacity='.85'/><path d='M-30.00 15.80 L-29.15 17.84 L-26.96 18.01 L-28.63 19.44 L-28.12 21.59 L-30.00 20.44 L-31.88 21.59 L-31.37 19.44 L-33.04 18.01 L-30.85 17.84Z' fill='#fff' opacity='.85'/><path d='M-17.00 15.80 L-16.15 17.84 L-13.96 18.01 L-15.63 19.44 L-15.12 21.59 L-17.00 20.44 L-18.88 21.59 L-18.37 19.44 L-20.04 18.01 L-17.85 17.84Z' fill='#fff' opacity='.85'/><path d='M-4.00 15.80 L-3.15 17.84 L-0.96 18.01 L-2.63 19.44 L-2.12 21.59 L-4.00 20.44 L-5.88 21.59 L-5.37 19.44 L-7.04 18.01 L-4.85 17.84Z' fill='#fff' opacity='.85'/><path d='M9.00 15.80 L9.85 17.84 L12.04 18.01 L10.37 19.44 L10.88 21.59 L9.00 20.44 L7.12 21.59 L7.63 19.44 L5.96 18.01 L8.15 17.84Z' fill='#fff' opacity='.85'/><path d='M22.00 15.80 L22.85 17.84 L25.04 18.01 L23.37 19.44 L23.88 21.59 L22.00 20.44 L20.12 21.59 L20.63 19.44 L18.96 18.01 L21.15 17.84Z' fill='#fff' opacity='.85'/><path d='M35.00 15.80 L35.85 17.84 L38.04 18.01 L36.37 19.44 L36.88 21.59 L35.00 20.44 L33.12 21.59 L33.63 19.44 L31.96 18.01 L34.15 17.84Z' fill='#fff' opacity='.85'/><g transform='translate(-38 -40) scale(.32)'><g transform='translate(132 84) scale(.85)'><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='url(#ght)' stroke-width='14' stroke-linejoin='round'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='#fff'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='#b7c7dc' stroke-width='1.3' stroke-linejoin='round' opacity='.75'/><path d='M17 24 c-3 -10 11 -15 16 -7 c3 6 -3 11 -8 8' fill='none' stroke='#b7c7dc' stroke-width='2.6' stroke-linecap='round'/><path d='M62.00 -17.00 L64.38 -11.28 L70.56 -10.78 L65.85 -6.75 L67.29 -0.72 L62.00 -3.95 L56.71 -0.72 L58.15 -6.75 L53.44 -10.78 L59.62 -11.28Z' fill='#c3cedc' stroke='#c3cedc' stroke-width='1.5' stroke-linejoin='round'/></g><g transform='translate(108 84) scale(-.85 .85)'><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='url(#ght)' stroke-width='14' stroke-linejoin='round'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='#fff'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='#b7c7dc' stroke-width='1.3' stroke-linejoin='round' opacity='.75'/><path d='M17 24 c-3 -10 11 -15 16 -7 c3 6 -3 11 -8 8' fill='none' stroke='#b7c7dc' stroke-width='2.6' stroke-linecap='round'/><path d='M62.00 -17.00 L64.38 -11.28 L70.56 -10.78 L65.85 -6.75 L67.29 -0.72 L62.00 -3.95 L56.71 -0.72 L58.15 -6.75 L53.44 -10.78 L59.62 -11.28Z' fill='#c3cedc' stroke='#c3cedc' stroke-width='1.5' stroke-linejoin='round'/></g><g transform='translate(98 6) scale(.98)'><path d='M22 128 C34 134 42 124 38 112 L31 30 C29 10 46 2 47 18 C48 34 14 48 11 76 C8 100 40 112 47 92 C52 76 30 66 24 82 C21 92 32 98 36 90' fill='none' stroke='#e3a1bb' stroke-width='9.5' stroke-linecap='round' stroke-linejoin='round'/><circle cx='21' cy='127' r='7.2' fill='#e3a1bb'/><path d='M22 128 C34 134 42 124 38 112 L31 30 C29 10 46 2 47 18 C48 34 14 48 11 76 C8 100 40 112 47 92 C52 76 30 66 24 82 C21 92 32 98 36 90' fill='none' stroke='url(#gcd)' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/><circle cx='21' cy='127' r='4.9' fill='url(#gcd)'/></g></g></g><rect x='-39' y='-49' width='78' height='80' rx='1.5' fill='none' stroke='#000' stroke-opacity='.08'/></g><g transform='translate(132 102) rotate(7)'><rect x='-46' y='-56' width='92' height='110' rx='3' fill='#fff' filter='url(#glow)'/><g clip-path='url(#ph)'><rect x='-39' y='-49' width='78' height='80' fill='url(#pp)'/><path d='M-36.00 -49.20 L-35.15 -47.16 L-32.96 -46.99 L-34.63 -45.56 L-34.12 -43.41 L-36.00 -44.56 L-37.88 -43.41 L-37.37 -45.56 L-39.04 -46.99 L-36.85 -47.16Z' fill='#fff' opacity='.85'/><path d='M-23.00 -49.20 L-22.15 -47.16 L-19.96 -46.99 L-21.63 -45.56 L-21.12 -43.41 L-23.00 -44.56 L-24.88 -43.41 L-24.37 -45.56 L-26.04 -46.99 L-23.85 -47.16Z' fill='#fff' opacity='.85'/><path d='M-10.00 -49.20 L-9.15 -47.16 L-6.96 -46.99 L-8.63 -45.56 L-8.12 -43.41 L-10.00 -44.56 L-11.88 -43.41 L-11.37 -45.56 L-13.04 -46.99 L-10.85 -47.16Z' fill='#fff' opacity='.85'/><path d='M3.00 -49.20 L3.85 -47.16 L6.04 -46.99 L4.37 -45.56 L4.88 -43.41 L3.00 -44.56 L1.12 -43.41 L1.63 -45.56 L-0.04 -46.99 L2.15 -47.16Z' fill='#fff' opacity='.85'/><path d='M16.00 -49.20 L16.85 -47.16 L19.04 -46.99 L17.37 -45.56 L17.88 -43.41 L16.00 -44.56 L14.12 -43.41 L14.63 -45.56 L12.96 -46.99 L15.15 -47.16Z' fill='#fff' opacity='.85'/><path d='M29.00 -49.20 L29.85 -47.16 L32.04 -46.99 L30.37 -45.56 L30.88 -43.41 L29.00 -44.56 L27.12 -43.41 L27.63 -45.56 L25.96 -46.99 L28.15 -47.16Z' fill='#fff' opacity='.85'/><path d='M-30.00 -36.20 L-29.15 -34.16 L-26.96 -33.99 L-28.63 -32.56 L-28.12 -30.41 L-30.00 -31.56 L-31.88 -30.41 L-31.37 -32.56 L-33.04 -33.99 L-30.85 -34.16Z' fill='#fff' opacity='.85'/><path d='M-17.00 -36.20 L-16.15 -34.16 L-13.96 -33.99 L-15.63 -32.56 L-15.12 -30.41 L-17.00 -31.56 L-18.88 -30.41 L-18.37 -32.56 L-20.04 -33.99 L-17.85 -34.16Z' fill='#fff' opacity='.85'/><path d='M-4.00 -36.20 L-3.15 -34.16 L-0.96 -33.99 L-2.63 -32.56 L-2.12 -30.41 L-4.00 -31.56 L-5.88 -30.41 L-5.37 -32.56 L-7.04 -33.99 L-4.85 -34.16Z' fill='#fff' opacity='.85'/><path d='M9.00 -36.20 L9.85 -34.16 L12.04 -33.99 L10.37 -32.56 L10.88 -30.41 L9.00 -31.56 L7.12 -30.41 L7.63 -32.56 L5.96 -33.99 L8.15 -34.16Z' fill='#fff' opacity='.85'/><path d='M22.00 -36.20 L22.85 -34.16 L25.04 -33.99 L23.37 -32.56 L23.88 -30.41 L22.00 -31.56 L20.12 -30.41 L20.63 -32.56 L18.96 -33.99 L21.15 -34.16Z' fill='#fff' opacity='.85'/><path d='M35.00 -36.20 L35.85 -34.16 L38.04 -33.99 L36.37 -32.56 L36.88 -30.41 L35.00 -31.56 L33.12 -30.41 L33.63 -32.56 L31.96 -33.99 L34.15 -34.16Z' fill='#fff' opacity='.85'/><path d='M-36.00 -23.20 L-35.15 -21.16 L-32.96 -20.99 L-34.63 -19.56 L-34.12 -17.41 L-36.00 -18.56 L-37.88 -17.41 L-37.37 -19.56 L-39.04 -20.99 L-36.85 -21.16Z' fill='#fff' opacity='.85'/><path d='M-23.00 -23.20 L-22.15 -21.16 L-19.96 -20.99 L-21.63 -19.56 L-21.12 -17.41 L-23.00 -18.56 L-24.88 -17.41 L-24.37 -19.56 L-26.04 -20.99 L-23.85 -21.16Z' fill='#fff' opacity='.85'/><path d='M-10.00 -23.20 L-9.15 -21.16 L-6.96 -20.99 L-8.63 -19.56 L-8.12 -17.41 L-10.00 -18.56 L-11.88 -17.41 L-11.37 -19.56 L-13.04 -20.99 L-10.85 -21.16Z' fill='#fff' opacity='.85'/><path d='M3.00 -23.20 L3.85 -21.16 L6.04 -20.99 L4.37 -19.56 L4.88 -17.41 L3.00 -18.56 L1.12 -17.41 L1.63 -19.56 L-0.04 -20.99 L2.15 -21.16Z' fill='#fff' opacity='.85'/><path d='M16.00 -23.20 L16.85 -21.16 L19.04 -20.99 L17.37 -19.56 L17.88 -17.41 L16.00 -18.56 L14.12 -17.41 L14.63 -19.56 L12.96 -20.99 L15.15 -21.16Z' fill='#fff' opacity='.85'/><path d='M29.00 -23.20 L29.85 -21.16 L32.04 -20.99 L30.37 -19.56 L30.88 -17.41 L29.00 -18.56 L27.12 -17.41 L27.63 -19.56 L25.96 -20.99 L28.15 -21.16Z' fill='#fff' opacity='.85'/><path d='M-30.00 -10.20 L-29.15 -8.16 L-26.96 -7.99 L-28.63 -6.56 L-28.12 -4.41 L-30.00 -5.56 L-31.88 -4.41 L-31.37 -6.56 L-33.04 -7.99 L-30.85 -8.16Z' fill='#fff' opacity='.85'/><path d='M-17.00 -10.20 L-16.15 -8.16 L-13.96 -7.99 L-15.63 -6.56 L-15.12 -4.41 L-17.00 -5.56 L-18.88 -4.41 L-18.37 -6.56 L-20.04 -7.99 L-17.85 -8.16Z' fill='#fff' opacity='.85'/><path d='M-4.00 -10.20 L-3.15 -8.16 L-0.96 -7.99 L-2.63 -6.56 L-2.12 -4.41 L-4.00 -5.56 L-5.88 -4.41 L-5.37 -6.56 L-7.04 -7.99 L-4.85 -8.16Z' fill='#fff' opacity='.85'/><path d='M9.00 -10.20 L9.85 -8.16 L12.04 -7.99 L10.37 -6.56 L10.88 -4.41 L9.00 -5.56 L7.12 -4.41 L7.63 -6.56 L5.96 -7.99 L8.15 -8.16Z' fill='#fff' opacity='.85'/><path d='M22.00 -10.20 L22.85 -8.16 L25.04 -7.99 L23.37 -6.56 L23.88 -4.41 L22.00 -5.56 L20.12 -4.41 L20.63 -6.56 L18.96 -7.99 L21.15 -8.16Z' fill='#fff' opacity='.85'/><path d='M35.00 -10.20 L35.85 -8.16 L38.04 -7.99 L36.37 -6.56 L36.88 -4.41 L35.00 -5.56 L33.12 -4.41 L33.63 -6.56 L31.96 -7.99 L34.15 -8.16Z' fill='#fff' opacity='.85'/><path d='M-36.00 2.80 L-35.15 4.84 L-32.96 5.01 L-34.63 6.44 L-34.12 8.59 L-36.00 7.44 L-37.88 8.59 L-37.37 6.44 L-39.04 5.01 L-36.85 4.84Z' fill='#fff' opacity='.85'/><path d='M-23.00 2.80 L-22.15 4.84 L-19.96 5.01 L-21.63 6.44 L-21.12 8.59 L-23.00 7.44 L-24.88 8.59 L-24.37 6.44 L-26.04 5.01 L-23.85 4.84Z' fill='#fff' opacity='.85'/><path d='M-10.00 2.80 L-9.15 4.84 L-6.96 5.01 L-8.63 6.44 L-8.12 8.59 L-10.00 7.44 L-11.88 8.59 L-11.37 6.44 L-13.04 5.01 L-10.85 4.84Z' fill='#fff' opacity='.85'/><path d='M3.00 2.80 L3.85 4.84 L6.04 5.01 L4.37 6.44 L4.88 8.59 L3.00 7.44 L1.12 8.59 L1.63 6.44 L-0.04 5.01 L2.15 4.84Z' fill='#fff' opacity='.85'/><path d='M16.00 2.80 L16.85 4.84 L19.04 5.01 L17.37 6.44 L17.88 8.59 L16.00 7.44 L14.12 8.59 L14.63 6.44 L12.96 5.01 L15.15 4.84Z' fill='#fff' opacity='.85'/><path d='M29.00 2.80 L29.85 4.84 L32.04 5.01 L30.37 6.44 L30.88 8.59 L29.00 7.44 L27.12 8.59 L27.63 6.44 L25.96 5.01 L28.15 4.84Z' fill='#fff' opacity='.85'/><path d='M-30.00 15.80 L-29.15 17.84 L-26.96 18.01 L-28.63 19.44 L-28.12 21.59 L-30.00 20.44 L-31.88 21.59 L-31.37 19.44 L-33.04 18.01 L-30.85 17.84Z' fill='#fff' opacity='.85'/><path d='M-17.00 15.80 L-16.15 17.84 L-13.96 18.01 L-15.63 19.44 L-15.12 21.59 L-17.00 20.44 L-18.88 21.59 L-18.37 19.44 L-20.04 18.01 L-17.85 17.84Z' fill='#fff' opacity='.85'/><path d='M-4.00 15.80 L-3.15 17.84 L-0.96 18.01 L-2.63 19.44 L-2.12 21.59 L-4.00 20.44 L-5.88 21.59 L-5.37 19.44 L-7.04 18.01 L-4.85 17.84Z' fill='#fff' opacity='.85'/><path d='M9.00 15.80 L9.85 17.84 L12.04 18.01 L10.37 19.44 L10.88 21.59 L9.00 20.44 L7.12 21.59 L7.63 19.44 L5.96 18.01 L8.15 17.84Z' fill='#fff' opacity='.85'/><path d='M22.00 15.80 L22.85 17.84 L25.04 18.01 L23.37 19.44 L23.88 21.59 L22.00 20.44 L20.12 21.59 L20.63 19.44 L18.96 18.01 L21.15 17.84Z' fill='#fff' opacity='.85'/><path d='M35.00 15.80 L35.85 17.84 L38.04 18.01 L36.37 19.44 L36.88 21.59 L35.00 20.44 L33.12 21.59 L33.63 19.44 L31.96 18.01 L34.15 17.84Z' fill='#fff' opacity='.85'/><g transform='translate(-38 -40) scale(.32)'><g transform='translate(132 84) scale(.85)'><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='url(#hht)' stroke-width='14' stroke-linejoin='round'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='#fff'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='#b7c7dc' stroke-width='1.3' stroke-linejoin='round' opacity='.75'/><path d='M17 24 c-3 -10 11 -15 16 -7 c3 6 -3 11 -8 8' fill='none' stroke='#b7c7dc' stroke-width='2.6' stroke-linecap='round'/><path d='M62.00 -17.00 L64.38 -11.28 L70.56 -10.78 L65.85 -6.75 L67.29 -0.72 L62.00 -3.95 L56.71 -0.72 L58.15 -6.75 L53.44 -10.78 L59.62 -11.28Z' fill='#c3cedc' stroke='#c3cedc' stroke-width='1.5' stroke-linejoin='round'/></g><g transform='translate(108 84) scale(-.85 .85)'><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='url(#hht)' stroke-width='14' stroke-linejoin='round'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='#fff'/><path d='M0 -4 C26 -22 58 -50 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 20 54 15 43 C5 45 -3 36 0 26 Z' fill='none' stroke='#b7c7dc' stroke-width='1.3' stroke-linejoin='round' opacity='.75'/><path d='M17 24 c-3 -10 11 -15 16 -7 c3 6 -3 11 -8 8' fill='none' stroke='#b7c7dc' stroke-width='2.6' stroke-linecap='round'/><path d='M62.00 -17.00 L64.38 -11.28 L70.56 -10.78 L65.85 -6.75 L67.29 -0.72 L62.00 -3.95 L56.71 -0.72 L58.15 -6.75 L53.44 -10.78 L59.62 -11.28Z' fill='#c3cedc' stroke='#c3cedc' stroke-width='1.5' stroke-linejoin='round'/></g><g transform='translate(98 6) scale(.98)'><path d='M22 128 C34 134 42 124 38 112 L31 30 C29 10 46 2 47 18 C48 34 14 48 11 76 C8 100 40 112 47 92 C52 76 30 66 24 82 C21 92 32 98 36 90' fill='none' stroke='#e3a1bb' stroke-width='9.5' stroke-linecap='round' stroke-linejoin='round'/><circle cx='21' cy='127' r='7.2' fill='#e3a1bb'/><path d='M22 128 C34 134 42 124 38 112 L31 30 C29 10 46 2 47 18 C48 34 14 48 11 76 C8 100 40 112 47 92 C52 76 30 66 24 82 C21 92 32 98 36 90' fill='none' stroke='url(#hcd)' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/><circle cx='21' cy='127' r='4.9' fill='url(#hcd)'/></g></g></g><rect x='-39' y='-49' width='78' height='80' rx='1.5' fill='none' stroke='#000' stroke-opacity='.08'/></g><g transform='translate(66 80) rotate(-9) translate(-31 -51) rotate(-14) scale(1.1)'><path d='M-2.6 4 L2.6 4 L0.5 40 L-0.5 40 Z' fill='#8ea4c4'/><path d='M0.00 -15.00 L3.70 -5.10 L14.27 -4.64 L5.99 1.95 L8.82 12.14 L0.00 6.30 L-8.82 12.14 L-5.99 1.95 L-14.27 -4.64 L-3.70 -5.10Z' fill='url(#pindot)' stroke='#7f97bb' stroke-width='1.2' stroke-linejoin='miter' stroke-miterlimit='10'/></g></svg>"), wa = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 52 82'><defs><pattern id='pindot' width='4.2' height='4.2' patternUnits='userSpaceOnUse'><rect width='4.2' height='4.2' fill='#b4c7e2'/><circle cx='1.1' cy='1.1' r='.85' fill='#fff' opacity='.9'/><circle cx='3.2' cy='3.2' r='.85' fill='#fff' opacity='.9'/></pattern></defs><g transform='translate(19 18) rotate(-22)'><path d='M-2.6 4 L2.6 4 L0.5 40 L-0.5 40 Z' fill='#8ea4c4'/><path d='M0.00 -15.00 L3.70 -5.10 L14.27 -4.64 L5.99 1.95 L8.82 12.14 L0.00 6.30 L-8.82 12.14 L-5.99 1.95 L-14.27 -4.64 L-3.70 -5.10Z' fill='url(#pindot)' stroke='#7f97bb' stroke-width='1.2' stroke-linejoin='miter' stroke-miterlimit='10'/></g></svg>"), Ta = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 92'><defs><linearGradient id='f5' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='340' y2='0'><stop offset='0' stop-color='#fff' stop-opacity='0'/><stop offset='.16' stop-color='#fff' stop-opacity='.95'/><stop offset='.8' stop-color='#fff' stop-opacity='.95'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></linearGradient><linearGradient id='f5n' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='340' y2='0'><stop offset='0' stop-color='#fff' stop-opacity='.5'/><stop offset='.3' stop-color='#fff'/><stop offset='1' stop-color='#fff' stop-opacity='.9'/></linearGradient><filter id='s' x='-5%' y='-20%' width='110%' height='140%'><feDropShadow dx='0' dy='1' stdDeviation='1.4' flood-color='#4c5a75' flood-opacity='.45'/></filter></defs><g filter='url(#s)'><g fill='none' stroke='url(#f5)' stroke-width='1.15' stroke-linecap='round'><path d='M0 80.0 C110 74.0 220 46.0 340 22.0'/><path d='M0 74.5 C110 68.5 220 40.5 340 16.5'/><path d='M0 69.0 C110 63.0 220 35.0 340 11.0'/><path d='M0 63.5 C110 57.5 220 29.5 340 5.5'/></g><g fill='url(#f5n)'><ellipse cx='70' cy='66' rx='5.4' ry='3.9' transform='rotate(-22 70 66)'/><rect x='73.9' y='42' width='1.7' height='24'/><path d='M75.6 42 c1 6 9 7 8 15 c3 -7 -3 -11 -8 -12z'/><ellipse cx='178' cy='46' rx='5.2' ry='3.8' transform='rotate(-22 178 46)'/><ellipse cx='195' cy='40' rx='5.2' ry='3.8' transform='rotate(-22 195 40)'/><rect x='181.8' y='21' width='1.7' height='25'/><rect x='198.8' y='15' width='1.7' height='25'/><path d='M181.8 21 L200.5 15 L200.5 19.5 L181.8 25.5Z'/><ellipse cx='282' cy='26' rx='5.4' ry='3.9' transform='rotate(-22 282 26)'/><rect x='285.9' y='2' width='1.7' height='24'/><path d='M287.6 2 c1 6 9 7 8 15 c3 -7 -3 -11 -8 -12z'/></g><g fill='#fff'><path d='M132 22 C133.28 28.72 133.28 28.72 140 30 C133.28 31.28 133.28 31.28 132 38 C130.72 31.28 130.72 31.28 124 30 C130.72 28.72 130.72 28.72 132 22Z'/><path d='M242 56 C242.96 61.04 242.96 61.04 248 62 C242.96 62.96 242.96 62.96 242 68 C241.04 62.96 241.04 62.96 236 62 C241.04 61.04 241.04 61.04 242 56Z'/><path d='M318 47.5 C318.72 51.28 318.72 51.28 322.5 52 C318.72 52.72 318.72 52.72 318 56.5 C317.28 52.72 317.28 52.72 313.5 52 C317.28 51.28 317.28 51.28 318 47.5Z' opacity='.6'/><circle cx='108' cy='48' r='1.6'/><circle cx='222' cy='18' r='1.4'/></g></g></svg>"), Ea = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='-26 -98 162 160'><g transform='rotate(-14 50 0)'><path d='M24 -26 C46 -42 70 -58 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 22 58 14 47 C-2 42 -12 24 -11 8 C-10 -6 4 -18 24 -26 Z' fill='#fff' stroke='#7f97bb' stroke-width='8' stroke-linejoin='round'/><path d='M14 30 c-3 -10 11 -15 16 -7 c3 6 -3 11 -8 8' fill='none' stroke='#a9bdd8' stroke-width='6' stroke-linecap='round'/><path d='M62.00 -21.00 L64.91 -14.00 L72.46 -13.40 L66.71 -8.47 L68.47 -1.10 L62.00 -5.05 L55.53 -1.10 L57.29 -8.47 L51.54 -13.40 L59.09 -14.00Z' fill='#e9a6c0' stroke='#e9a6c0' stroke-width='2' stroke-linejoin='round'/></g></svg>"), Da = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='-24 -82 158 146'><defs><pattern id='rht' width='3.4' height='3.4' patternUnits='userSpaceOnUse'><rect width='3.4' height='3.4' fill='#dfe8f3'/><circle cx='1.7' cy='1.7' r='.8' fill='#9fb3cf'/></pattern><pattern id='rcd' width='7' height='7' patternUnits='userSpaceOnUse'><rect width='7' height='7' fill='#d3e2f3'/><circle cx='2' cy='2' r='1.2' fill='#6c7c96'/><circle cx='5.5' cy='5.5' r='.8' fill='#6c7c96' opacity='.6'/></pattern></defs><g transform='translate(0 0)'><path d='M24 -26 C46 -42 70 -58 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 22 58 14 47 C-2 42 -12 24 -11 8 C-10 -6 4 -18 24 -26 Z' fill='none' stroke='#8aa2c6' stroke-width='22' stroke-linejoin='round'/><path d='M24 -26 C46 -42 70 -58 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 22 58 14 47 C-2 42 -12 24 -11 8 C-10 -6 4 -18 24 -26 Z' fill='none' stroke='url(#rht)' stroke-width='14' stroke-linejoin='round'/><path d='M24 -26 C46 -42 70 -58 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 22 58 14 47 C-2 42 -12 24 -11 8 C-10 -6 4 -18 24 -26 Z' fill='#fff'/><path d='M14 30 c-3 -10 11 -15 16 -7 c3 6 -3 11 -8 8' fill='none' stroke='#a9bdd8' stroke-width='3.4' stroke-linecap='round'/><path d='M62.00 -19.00 L64.38 -13.28 L70.56 -12.78 L65.85 -8.75 L67.29 -2.72 L62.00 -5.95 L56.71 -2.72 L58.15 -8.75 L53.44 -12.78 L59.62 -13.28Z' fill='#c3d0e2' stroke='#c3d0e2' stroke-width='1.5' stroke-linejoin='round'/></g></svg>"), Oa = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='-134 -82 158 146'><defs><pattern id='rht' width='3.4' height='3.4' patternUnits='userSpaceOnUse'><rect width='3.4' height='3.4' fill='#dfe8f3'/><circle cx='1.7' cy='1.7' r='.8' fill='#9fb3cf'/></pattern><pattern id='rcd' width='7' height='7' patternUnits='userSpaceOnUse'><rect width='7' height='7' fill='#d3e2f3'/><circle cx='2' cy='2' r='1.2' fill='#6c7c96'/><circle cx='5.5' cy='5.5' r='.8' fill='#6c7c96' opacity='.6'/></pattern></defs><g transform='scale(-1 1)'><path d='M24 -26 C46 -42 70 -58 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 22 58 14 47 C-2 42 -12 24 -11 8 C-10 -6 4 -18 24 -26 Z' fill='none' stroke='#8aa2c6' stroke-width='22' stroke-linejoin='round'/><path d='M24 -26 C46 -42 70 -58 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 22 58 14 47 C-2 42 -12 24 -11 8 C-10 -6 4 -18 24 -26 Z' fill='none' stroke='url(#rht)' stroke-width='14' stroke-linejoin='round'/><path d='M24 -26 C46 -42 70 -58 100 -64 C114 -69 122 -56 114 -44 C126 -30 116 -6 98 -8 C108 8 96 24 79 19 C83 36 62 46 50 37 C47 52 22 58 14 47 C-2 42 -12 24 -11 8 C-10 -6 4 -18 24 -26 Z' fill='#fff'/><path d='M14 30 c-3 -10 11 -15 16 -7 c3 6 -3 11 -8 8' fill='none' stroke='#a9bdd8' stroke-width='3.4' stroke-linecap='round'/><path d='M62.00 -19.00 L64.38 -13.28 L70.56 -12.78 L65.85 -8.75 L67.29 -2.72 L62.00 -5.95 L56.71 -2.72 L58.15 -8.75 L53.44 -12.78 L59.62 -13.28Z' fill='#c3d0e2' stroke='#c3d0e2' stroke-width='1.5' stroke-linejoin='round'/></g></svg>"), ka = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 24'><path d='M16 11C11 4 3 3 3 9C3 14 10 14 16 11ZM16 11C21 4 29 3 29 9C29 14 22 14 16 11ZM15 12L10 21.5M17 12L22 21.5' fill='none' stroke='#7f97bb' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/><circle cx='16' cy='11' r='2.2' fill='none' stroke='#7f97bb' stroke-width='1.5'/></svg>"), Aa = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 24'><path d='M16 11C11 4 3 3 3 9C3 14 10 14 16 11ZM16 11C21 4 29 3 29 9C29 14 22 14 16 11ZM15 12L10 21.5M17 12L22 21.5' fill='none' stroke='#5f7ba6' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/><circle cx='16' cy='11' r='2.2' fill='none' stroke='#5f7ba6' stroke-width='1.5'/></svg>"), ja = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'><circle cx='2' cy='2' r='1.1' fill='#fff' opacity='.75'/><circle cx='6' cy='6' r='1.1' fill='#fff' opacity='.75'/></svg>"), Ma = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12.00 1.50 L15.09 7.75 L21.99 8.76 L16.99 13.62 L18.17 20.49 L12.00 17.25 L5.83 20.49 L7.01 13.62 L2.01 8.76 L8.91 7.75Z' fill='#fff' stroke='#8aa2c6' stroke-width='1.6' stroke-linejoin='round'/></svg>");
V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12 0.5 C13.84 10.16 13.84 10.16 23.5 12 C13.84 13.84 13.84 13.84 12 23.5 C10.16 13.84 10.16 13.84 0.5 12 C10.16 10.16 10.16 10.16 12 0.5Z' fill='#9db4d4'/><path d='M12 7 C12.8 11.2 12.8 11.2 17 12 C12.8 12.8 12.8 12.8 12 17 C11.2 12.8 11.2 12.8 7 12 C11.2 11.2 11.2 11.2 12 7Z' fill='#fff' opacity='.9'/></svg>"), V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12 0.5 C13.84 10.16 13.84 10.16 23.5 12 C13.84 13.84 13.84 13.84 12 23.5 C10.16 13.84 10.16 13.84 0.5 12 C10.16 10.16 10.16 10.16 12 0.5Z' fill='#eea3c0'/><path d='M12 7 C12.8 11.2 12.8 11.2 17 12 C12.8 12.8 12.8 12.8 12 17 C11.2 12.8 11.2 12.8 7 12 C11.2 11.2 11.2 11.2 12 7Z' fill='#fff' opacity='.9'/></svg>");
var Na = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12.00 2.30 L14.84 8.89 L21.99 9.56 L16.59 14.29 L18.17 21.29 L12.00 17.63 L5.83 21.29 L7.41 14.29 L2.01 9.56 L9.16 8.89Z' fill='#9db4d4' stroke='#9db4d4' stroke-width='1.6' stroke-linejoin='round'/></svg>"), Pa = V("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12.00 2.30 L14.84 8.89 L21.99 9.56 L16.59 14.29 L18.17 21.29 L12.00 17.63 L5.83 21.29 L7.41 14.29 L2.01 9.56 L9.16 8.89Z' fill='#eea3c0' stroke='#eea3c0' stroke-width='1.6' stroke-linejoin='round'/></svg>"), Fa = Ne, Ia = Ee, La = "yume-kawaii", Ra = "#4e6489", za = "#7f93b2", Ba = "#a9bdd8", Va = "#6f88ad", Ha = "rgba(238,243,250,.92)", Ua = "linear-gradient(135deg,rgba(214,225,241,.78),rgba(236,242,250,.74))", Wa = "linear-gradient(135deg,rgba(222,232,246,.9),rgba(250,252,255,.9))", Ga = "border:1.5px solid rgba(255,255,255,.95);", Ka = `${Sa} 0 0/28px 28px,${Ua}`, qa = "-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);", Ja = ((e, t, n, r) => Array.from({ length: 10 }, (i, a) => {
	let o = a % 2 ? n * r : n, s = (-90 + a * 36) * Math.PI / 180;
	return `${a ? "L" : "M"}${(e + o * Math.cos(s)).toFixed(2)} ${(t + o * Math.sin(s)).toFixed(2)}`;
}).join(" ") + "Z")(12, 12.8, 11, .46), Ya = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='${Ja}' stroke='#000' stroke-width='1.6' stroke-linejoin='round'/></svg>`)}")`, H = `__ROOT__[data-igs-dialog-skin="${La}"]`, U = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${La}"]`, Xa = [
	v(La, {
		height: 196,
		text: {
			top: 30,
			speakerTop: 38,
			right: 44,
			bottom: 10,
			left: 44
		},
		rise: 19,
		frameCss: `background:${Ua};${Ga}border-radius:22px;box-shadow:inset 0 0 0 5px rgba(255,255,255,.18),0 0 18px rgba(255,255,255,.35),0 10px 28px rgba(44,56,82,.28);${qa}isolation:isolate;`,
		speakerCss: `left:30px;top:-19px;width:max-content;max-width:calc(100% - 200px);height:auto;margin:0;padding:6px 22px 6px 40px;white-space:nowrap;overflow:visible;border:1.5px solid rgba(255,255,255,.95);border-radius:999px;background:${Wa};box-shadow:0 0 12px rgba(255,255,255,.7),0 4px 10px rgba(44,56,82,.2);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-size:17px;font-weight:400;line-height:1.4;letter-spacing:.14em;text-shadow:0 1px 0 #fff;`,
		textCss: `letter-spacing:.05em;line-height:1.85;text-shadow:${u(Ha)};`,
		mobilePlate: 1
	}),
	c(`${U}::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;background:radial-gradient(ellipse 55% 45% at 18% 0%,rgba(255,255,255,.5),transparent 70%),${xa} right 6px bottom 6px/170px 128px no-repeat,linear-gradient(rgba(234,240,249,.6),rgba(234,240,249,.6)),${Sa} 0 0/38px 38px;}`),
	c(`${U}::after{content:"";position:absolute;right:-22px;top:-82px;width:158px;height:136px;pointer-events:none;z-index:3;background:${Ca} center/contain no-repeat;filter:drop-shadow(0 4px 6px rgba(44,56,82,.16));}`),
	`${U} > *{position:relative;z-index:1;}`,
	`${U} .igs-speaker{position:absolute;z-index:auto;}`,
	c(`${U} .igs-speaker::before{content:"";position:absolute;left:2px;top:-14px;width:38px;height:60px;pointer-events:none;background:${wa} center/contain no-repeat;filter:drop-shadow(0 1px 1.5px rgba(60,80,110,.3));}`),
	c(`${U} .igs-speaker::after{content:"";position:absolute;z-index:-1;left:calc(100% + 2px);top:-44px;width:320px;height:87px;pointer-events:none;background:${Ta} center/contain no-repeat;transform:rotate(2deg);}`),
	`${U} #igs-dialog-bar .igs-icon-btn{color:${Va};opacity:.85;}`,
	`${U} #igs-dialog-bar .igs-icon-btn:hover{color:${Va};background:rgba(255,255,255,.55);}`,
	`${U} .igs-input,${U} .igs-send-btn{font-family:${Ia};background:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.8);box-shadow:none;text-shadow:none;}`,
	`${U} .igs-input{color:${Ra};}`,
	`${U} .igs-input::placeholder{color:${za};}`,
	`${U} .igs-send-btn{color:${Va};font-weight:700;}`,
	`${U} .igs-send-btn:hover{background:rgba(255,255,255,.72);}`,
	`@container stgal-stage (max-width:640px){${c([
		`${U}{border-radius:18px;height:176px;min-height:176px;max-height:176px;}`,
		`${U},${U}[data-igs-has-speaker="1"]{padding-left:22px;padding-right:22px;}`,
		`${U}{padding-top:28px;}${U}[data-igs-has-speaker="1"]{padding-top:32px;}`,
		`${U}::before{background-size:auto,120px 90px,auto,32px 32px;background-position:0 0,right 4px bottom 34px,0 0,0 0;}`,
		`${U}::after{right:-8px;top:-62px;width:108px;height:93px;}`,
		`${U} .igs-speaker{left:14px;top:-17px;max-width:calc(100% - 110px);padding:5px 16px 5px 32px;font-size:15px;}`,
		`${U} .igs-speaker::before{left:1px;top:-12px;width:31px;height:49px;}`,
		`${U} .igs-speaker::after{top:-28px;width:160px;height:44px;}`
	].join(""))}}`
].join("\n"), Za = `${H}:has(.igs-text[data-igs-wait]):is(:not([data-igs-click-wait-glyph]),[data-igs-click-wait-glyph="angel-wing"])`, Qa = [
	`${Za} .igs-text::after{width:1.15em;height:1.15em;margin-left:.15em;vertical-align:-.18em;background:${Ea} center/contain no-repeat;-webkit-mask:none;mask:none;filter:drop-shadow(0 0 2px rgba(255,255,255,.9));transform-origin:15% 70%;animation:igs-yk-flap 1.6s ease-in-out infinite,igs-cw-in .35s ease-out backwards;}`,
	`${Za} .igs-text[data-igs-typewriter="running"]::after{opacity:0;animation:none;}`,
	"@keyframes igs-yk-flap{0%,100%{transform:translateY(0) rotate(0);}35%{transform:translateY(-3px) rotate(-14deg);}60%{transform:translateY(-1px) rotate(4deg);}}",
	`@media (prefers-reduced-motion: reduce){${H}:has(.igs-text[data-igs-wait]) .igs-text::after{animation:none !important;}}`
].join("\n"), W = `${H} .igs-option-bubble`, $a = 14, eo = `${H} .igs-option-bubbles`, to = `${H}:not(.igs-toolbar-top):not(.igs-mode-embedded)`, no = "max(16px, env(safe-area-inset-top, 0px) + 8px)", ro = [
	`${eo}{box-sizing:border-box;padding-left:${$a}px;padding-right:${$a}px;}`,
	`${to} .igs-option-bubbles[data-igs-pos]{max-height:min(60%,calc(100% - ${no} - var(--igs-skin-plate-rise,0px) - (24px + var(--igs-dialog-h,220px) + var(--igs-toolbar-h,50px) + 12px)));overscroll-behavior:contain;}`,
	`${to}.igs-floating .igs-option-bubbles[data-igs-pos]{max-height:min(60%,calc(100% - ${no} - var(--igs-skin-plate-rise,0px) - (14px + var(--igs-dialog-h,220px) + var(--igs-toolbar-h,50px) + 10px)));}`,
	`${eo}[data-igs-width="dialog"]{width:calc(var(--igs-dialog-w,min(70%,420px)) + 28px);max-width:calc(100vw - 24px + 28px);}`,
	`${eo}[data-igs-width="text"]{max-width:calc(min(70%,420px) + 28px);}`,
	`${eo}[data-igs-width="text"][data-igs-pos="top-left"]{left:2px;}`,
	`${eo}[data-igs-width="text"][data-igs-pos="top-right"]{right:2px;}`,
	`${W}{flex-shrink:0;box-sizing:border-box;min-height:44px;padding:10px 50px 10px 46px;${Ga}border-radius:999px;background:${ka} right 16px center/24px 18px no-repeat,${Na} left 18px center/13px 13px no-repeat,${Ua};-webkit-backdrop-filter:blur(10px) saturate(1.15);backdrop-filter:blur(10px) saturate(1.15);box-shadow:0 0 10px rgba(255,255,255,.4),0 5px 14px rgba(44,56,82,.22);font-family:${Ia};color:${Ra};letter-spacing:.07em;text-shadow:0 1px 0 rgba(255,255,255,.8);overflow:visible;}`,
	`${W}::before,${W}::after{content:"";position:absolute;top:50%;width:30px;height:29px;margin-top:-22px;opacity:0;pointer-events:none;z-index:-1;transition:opacity .18s,transform .3s cubic-bezier(.3,1.6,.5,1);}`,
	`${W}::before{left:-${$a}px;background:${Oa} center/contain no-repeat;transform:translateX(12px) rotate(10deg) scale(.6);transform-origin:90% 75%;}`,
	`${W}::after{right:-${$a}px;background:${Da} center/contain no-repeat;transform:translateX(-12px) rotate(-10deg) scale(.6);transform-origin:10% 75%;}`,
	`${W}:hover{z-index:2;transform:translateY(-2px);color:${Va};background:${Aa} right 16px center/24px 18px no-repeat,${Pa} left 17px center/15px 15px no-repeat,${Wa};border-color:#fff;box-shadow:0 0 0 3px rgba(169,189,216,.35),0 0 16px rgba(255,255,255,.75),0 8px 18px rgba(44,56,82,.26);}`,
	`${W}:hover::before,${W}:hover::after{opacity:1;transform:none;}`,
	`${W}:active{transform:translateY(1px);}`,
	`@container stgal-stage (max-width:640px){${W}{min-height:40px;padding:9px 32px 9px 30px;background-size:18px 13px,11px 11px,auto;background-position:right 10px center,left 12px center,0 0;}${W}::before,${W}::after{width:24px;height:23px;margin-top:-18px;}${W}::before{left:-10px;}${W}::after{right:-10px;}}`,
	`@media (prefers-reduced-motion: reduce){${W}::before,${W}::after{transition:none;}}`
].join("\n"), G = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, io = (e, t) => `drop-shadow(${t}px 0 0 ${e}) drop-shadow(-${t}px 0 0 ${e}) drop-shadow(0 ${t}px 0 ${e}) drop-shadow(0 -${t}px 0 ${e})`, ao = `background:${Sa} 0 0/${G(28)} ${G(28)},${Ua};${Ga}border-radius:${G(14)};-webkit-backdrop-filter:blur(12px) saturate(1.15);backdrop-filter:blur(12px) saturate(1.15);box-shadow:0 ${G(6)} ${G(16)} rgba(44,56,82,.22);`, oo = Object.freeze({
	neutral: "#a9b8cc",
	vars: "--igs-hud-bar-trust:#86a9d6;--igs-hud-bar-like:#e3a3bd;--igs-hud-bar-cold:#8b98d8;--igs-hud-bar-know:#c9c38e;--igs-hud-bar-grudge:#7d9a9a;--igs-hud-bar-desire:#d6929f;--igs-hud-bar-1:#8fb1dd;--igs-hud-bar-2:#9ec6c4;--igs-hud-bar-3:#b6a9dc;--igs-hud-bar-4:#e3a3bd;--igs-hud-bar-5:#a7b8cf;--igs-hud-bar-6:#c4b39a;",
	panel: ao,
	toast: `background:${Sa} 0 0/${G(28)} ${G(28)},${Wa};${Ga}border-radius:${G(14)};box-shadow:0 ${G(6)} ${G(16)} rgba(44,56,82,.22);font-family:${Ia};color:${Ra};text-shadow:none;`,
	ink: za,
	emotion: `position:relative;padding:${G(1)} ${G(10)} ${G(1)} ${G(19)};border:1px solid rgba(255,255,255,.95);border-radius:999px;background:${Wa};box-shadow:0 ${G(2)} ${G(5)} rgba(44,56,82,.16);font-family:${Ia};color:${Va};font-weight:400;letter-spacing:.08em;text-shadow:none;`,
	emotionBefore: `content:"";position:absolute;left:${G(6)};top:50%;width:${G(9)};height:${G(9)};margin-top:${G(-4.5)};background:${Pa} center/contain no-repeat;`,
	avatar: `filter:${io("#fff", 1.5)} drop-shadow(0 0 1px ${Ba});`,
	placeholder: `background:linear-gradient(135deg,#d9e3f0,#f2f6fb);color:${za};`,
	placeholderSvg: `fill:${za};stroke:${za};`,
	track: `height:${G(7)};border:0;border-radius:999px;overflow:visible;background:rgba(255,255,255,.6);box-shadow:inset 0 0 0 1px rgba(143,165,198,.55);`,
	fill: `border-radius:999px;background:${ja} 0 0/${G(6)} ${G(6)},linear-gradient(90deg,var(--igs-hud-fill-color),color-mix(in srgb,var(--igs-hud-fill-color) 55%,#fff)) !important;`,
	value: `font-family:${Ia};color:${Va};font-weight:400;`
}), so = [
	`${H} .stgal-hud .igs-hud-fill::after{content:"";position:absolute;right:${G(-6)};top:auto;bottom:${G(-1.35)};width:${G(12)};height:${G(12)};margin:0;pointer-events:none;background:${Ma} center/contain no-repeat;}`,
	`${H} .stgal-hud .igs-hud-entry-arrow,${H} .stgal-hud .igs-hud-entry-item{color:${za};}`,
	`${H} .stgal-hud{font-family:${Ia};}`
].join("\n"), co = [
	".igs-fx-item-card",
	".igs-fx-item-showcase-plate",
	".igs-bt-panel-wrap .igs-panel",
	".igs-bt-count .igs-bt-count-card",
	".igs-pl-q .igs-pl-q-paper",
	".igs-fx-result",
	".igs-fx-keyevent",
	"#igs-toast",
	".igs-or-win"
].map((e) => `${H} ${e}`).join(","), lo = [
	".igs-fx-item-name",
	".igs-fx-item-showcase-plate .igs-fx-item-name",
	".igs-bt-panel .igs-panel-title",
	".igs-pl-q .igs-pl-q-head",
	".igs-fx-result .igs-fx-result-verdict",
	".igs-fx-keyevent .igs-fx-keyevent-title"
].map((e) => `${H} ${e}`).join(","), uo = `__ROOT__[data-igs-log-skin="${La}"] #igs-log`;
[`__ROOT__[data-igs-log-skin="${La}"]:not([data-igs-click-wait-glyph]) #igs-log .igs-log-row.is-narr .igs-log-text::before{width:.82em;height:.82em;margin-right:.5em;vertical-align:-.03em;-webkit-mask:${Ya} center/contain no-repeat;mask:${Ya} center/contain no-repeat;}`, `${uo}[data-user-side="right"] .igs-log-row.is-user .igs-log-body{padding-left:24px;}`].join("\n"), [`${co}{font-family:${Ia};}`, `${lo}{font-family:${Fa};font-weight:400;}`].join("\n");
var fo = w(La), po = {
	id: La,
	titleCard: { css: [...Qe(La, `background:${Ka};${Ga}border-radius:16px;box-shadow:0 0 12px rgba(255,255,255,.45),0 6px 14px rgba(44,56,82,.22);-webkit-backdrop-filter:blur(10px) saturate(1.15);backdrop-filter:blur(10px) saturate(1.15);color:${Ra};`), `${fo} .stgal-title-sub{${Ze(Wa, Va)}box-shadow:0 0 0 1px rgba(255,255,255,.95);}`].join("\n") },
	name: "可盐可甜",
	desc: "冰蓝玻璃铺满白色星纹，粗白描边配蝴蝶结与小翅膀，甜而不腻。",
	tone: "light",
	palette: {
		bg: "#eef3fa",
		fg: "#4e6489",
		bar: "#e1e9f4",
		stage: ["#e8eef8", "#c9d6ea"],
		logBg: "#f3f6fb",
		accent: "#6f88ad",
		accentFg: "#ffffff",
		nameBg: "#a9bdd8",
		nameFg: "#ffffff"
	},
	logReader: {
		ring: "inset 0 0 0 1.5px #c3d1e4, 0 0 0 2px #ffffff, 0 0 0 3.5px #d4dfec",
		radius: 14,
		plate: "#dfe8f4",
		chip: {
			radius: 99,
			bg: "#dfe8f4",
			ink: "#6f88ad"
		}
	},
	typography: {
		nameAlign: "center",
		nameFont: Fa,
		textFont: Ia,
		thoughtFont: Ia,
		narrationFont: Ia,
		nameColor: "#6f88ad",
		textColor: "#4e6489",
		thoughtColor: "#6f88ad",
		narrationColor: "#647a9c"
	},
	waitMark: C("angel-wing", "#8aa2c6", "tap-hop"),
	dialogCss: Xa,
	choiceCss: ro,
	hud: oo,
	item: {
		mention: Va,
		ink: Ra,
		card: `--igs-item-mark:#8fa8cc;background:${Ka};${Ga}border-radius:14px;box-shadow:0 0 10px rgba(255,255,255,.45),0 5px 12px rgba(44,56,82,.22);-webkit-backdrop-filter:blur(10px) saturate(1.15);backdrop-filter:blur(10px) saturate(1.15);padding-right:28px;`,
		before: `left:auto;bottom:auto;right:10px;top:9px;width:12px;height:12px;${h(Ya)}`,
		icon: "background:linear-gradient(135deg,#d9e3f0,#f2f6fb);border-radius:10px;box-shadow:0 0 0 1.5px #fff,0 0 0 2.5px #c3d1e4;color:#6f88ad;",
		desc: `color:${za};opacity:1;`
	},
	extraCss: [Qa, so].join("\n")
}, mo = "scifi-holo", ho = "120,232,255", go = "4,12,24", _o = "#e8fbff", vo = `rgb(${ho})`, yo = (e) => `rgba(${ho},${e})`, bo = (e) => `rgba(${go},${e})`, K = yo, xo = bo, So = `__ROOT__[data-igs-dialog-skin="${mo}"]`, Co = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${mo}"]`, wo = `__ROOT__[data-igs-quality="low"] .igs-dialog[data-igs-dialog-skin="${mo}"]`, To = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, Eo = To("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"#000\" stroke-width=\"2\" d=\"M3.5 8V3.5H8M16 3.5H20.5V8M20.5 16V20.5H16M8 20.5H3.5V16\"/><path d=\"M12 7.5L16.5 12L12 16.5L7.5 12Z\"/></svg>"), Do = (e, t) => `linear-gradient(${K(".95")},${K(".95")}) ${e}/${t} no-repeat`, Oo = (e, t) => [
	"left top",
	"right top",
	"left bottom",
	"right bottom"
].map((n) => `${Do(n, `${e}px ${t}px`)},${Do(n, `${t}px ${e}px`)}`).join(","), ko = `linear-gradient(180deg,${xo(".42")},${xo(".62")})`, Ao = (e = 1) => `linear-gradient(90deg,${K(0)},${K(.85 * e)} 22%,${K(e)} 50%,${K(.85 * e)} 78%,${K(0)})`, jo = `radial-gradient(ellipse 58% 115% at 50% 100%,${K(".2")},${K(".07")} 48%,${K(0)} 74%)`, Mo = `repeating-linear-gradient(0deg,${K(".05")} 0 1px,transparent 1px 5px)`, No = `${To(`<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'><path d='M22 18.5v7M18.5 22h7' stroke='rgb(${ho})' stroke-width='1' opacity='.2'/></svg>`)} center bottom/44px 44px repeat-x`, Po = `radial-gradient(ellipse 72% 78% at 50% 56%,${xo(".42")},${xo(".18")} 55%,${xo(0)} 78%)`, Fo = `-.6px 0 0 rgba(255,96,170,.32),.6px 0 0 ${K(".5")}`, Io = `${Fo},0 0 8px ${K(".45")},0 1px 2px rgba(0,0,0,.9)`, Lo = [
	v(mo, {
		height: 180,
		text: {
			top: 30,
			speakerTop: 54,
			right: 56,
			bottom: 28,
			left: 56
		},
		rise: 0,
		frameCss: `background:${Po},${jo};border:0;border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;isolation:isolate;`,
		speakerCss: `left:56px;top:14px;width:max-content;max-width:calc(100% - 112px);height:28px;line-height:26px;margin:0;padding:0 22px 0 22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:linear-gradient(90deg,${K(1)},${K(".9")} 72%,${K(0)}) left bottom/100% 1.5px no-repeat;border:0;border-radius:0;box-shadow:none;font-size:17px;font-weight:600;letter-spacing:.24em;text-shadow:0 0 8px ${K(".75")},0 1px 2px rgba(0,0,0,.8);`,
		textCss: `letter-spacing:.06em;text-shadow:${Io};`
	}),
	c(`${Co}::before{content:"";position:absolute;left:6%;right:6%;bottom:0;height:2px;border-radius:1px;background:${Ao()};box-shadow:0 0 12px ${K(".55")};pointer-events:none;}`),
	c(`${Co}::after{content:"";position:absolute;left:10%;right:10%;top:0;bottom:2px;z-index:-1;background:linear-gradient(0deg,${K(0)},${K(".16")} 48%,${K(0)} 52%) 0 120%/100% 260% no-repeat,${No},${No.replace("center bottom", "center calc(100% - 44px)")},${Mo};-webkit-mask:radial-gradient(ellipse 62% 125% at 50% 100%,#000 25%,transparent 78%);mask:radial-gradient(ellipse 62% 125% at 50% 100%,#000 25%,transparent 78%);pointer-events:none;animation:igs-holo-sweep 6.5s steps(130,end) infinite;}`),
	`${Co} .igs-text{animation:igs-holo-flicker 9s steps(1,end) infinite;}`,
	`${Co} .igs-speaker::after{content:"";position:absolute;left:2px;top:50%;width:12px;height:12px;margin-top:-7px;background:${K(1)};-webkit-mask:${Eo} center/contain no-repeat;mask:${Eo} center/contain no-repeat;filter:drop-shadow(0 0 3px ${K(".8")});}`,
	"@keyframes igs-holo-sweep{0%{background-position:0 120%,center bottom,center calc(100% - 44px),0 0;}100%{background-position:0 -160%,center bottom,center calc(100% - 44px),0 0;}}",
	`@keyframes igs-holo-flicker{0%,93%,100%{opacity:1;transform:none;}94%{opacity:.72;transform:translateX(1.5px);text-shadow:-1.6px 0 0 rgba(255,96,170,.45),1.6px 0 0 ${K(".6")},0 0 8px ${K(".45")};}95%{opacity:1;transform:translateX(-1px);}}`,
	`@media (prefers-reduced-motion: reduce){${Co}::after,${Co} .igs-text{animation:none !important;}}`,
	`${wo}::after,${wo} .igs-text{animation:none !important;}`,
	`@container stgal-stage (max-width:640px){${c(`${Co},${Co}[data-igs-has-speaker="1"]{padding-left:26px;padding-right:24px;}${Co} .igs-speaker{left:26px;max-width:calc(100% - 52px);}${Co}::before{left:3%;right:3%;}`)}}`
].join("\n"), Ro = `${So} .igs-option-bubble`, zo = [
	`${Ro}{box-sizing:border-box;min-height:44px;padding:10px 44px;border:0;border-radius:0;background:${Ao(.5)} center bottom/80% 1px no-repeat,radial-gradient(ellipse 50% 90% at 50% 100%,${K(".12")},${K(0)} 75%);box-shadow:none;color:${_o};letter-spacing:.14em;text-shadow:${Fo},0 0 8px ${K(".4")},0 1px 2px rgba(0,0,0,.9);transition:background .2s,text-shadow .2s;}`,
	`${Ro}::before{content:"";position:absolute;left:14px;top:50%;width:12px;height:12px;margin-top:-6px;background:${K(1)};-webkit-mask:${Eo} center/contain no-repeat;mask:${Eo} center/contain no-repeat;opacity:0;transform:scale(.6);transition:opacity .2s,transform .2s;filter:drop-shadow(0 0 3px ${K(".9")});}`,
	`${Ro}:hover{background:${Ao(1)} center bottom/92% 1.5px no-repeat,radial-gradient(ellipse 55% 100% at 50% 100%,${K(".24")},${K(0)} 78%);text-shadow:${Fo},0 0 12px ${K(".7")},0 1px 2px rgba(0,0,0,.9);}`,
	`${Ro}:hover::before{opacity:1;transform:none;}`,
	`${Ro}:active{transform:translateY(1px);}`
].join("\n"), Bo = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, Vo = (e) => `background:${Ao(.8)} left bottom/100% 1px no-repeat,linear-gradient(180deg,${xo(e)},${xo(Number((e * .6).toFixed(2)))});border:0;border-radius:${Bo(2)};box-shadow:0 ${Bo(6)} ${Bo(14)} ${K(".1")};`, Ho = Object.freeze({
	neutral: "#7d93aa",
	panel: Vo(.5),
	toast: `${Vo(.7)}color:${_o};text-shadow:0 0 6px ${K(".4")};`,
	ink: _o,
	emotion: `padding:0 ${Bo(8)};border:0;border-bottom:1px solid ${K(".8")};border-radius:0;background:linear-gradient(0deg,${K(".16")},${K(0)});color:#c9f6ff;letter-spacing:.18em;text-shadow:0 0 6px ${K(".6")};`,
	avatar: `filter:drop-shadow(0 0 1.5px ${K(1)}) drop-shadow(0 0 5px ${K(".5")});`,
	badge: `content:"";position:absolute;right:${Bo(-3)};bottom:${Bo(-3)};width:${Bo(7)};height:${Bo(7)};background:${K(1)};transform:rotate(45deg);box-shadow:0 0 6px ${K(".9")};`,
	placeholder: `background:linear-gradient(180deg,${xo(".5")},${xo(".75")});color:#9eeeff;`,
	placeholderSvg: "fill:none;stroke:#9eeeff;stroke-width:1.3;",
	track: `height:${Bo(3)};border:0;border-radius:0;background:${K(".14")};`,
	fill: `background:color-mix(in srgb,var(--igs-hud-fill-color) 85%,rgb(${ho})) !important;border-radius:0;box-shadow:0 0 6px ${K(".6")};`,
	value: "font-weight:600;letter-spacing:.06em;"
}), Uo = w(mo), Wo = {
	id: mo,
	titleCard: { css: [`${Uo} .stgal-title-main::before,${Uo} .stgal-title-main::after{${Ye(11, vo, Eo)}filter:drop-shadow(0 0 3px ${yo(".8")});}`, `${Uo} .stgal-title-sub{color:${yo(".9")};letter-spacing:.3em;}`].join("\n") },
	name: "全息投影",
	desc: "深色玻璃上的青蓝全息框，四角定位标与扫描光，准星等待符号。",
	tone: "dark",
	palette: {
		bg: "#08121c",
		fg: "#e2f6ff",
		bar: "#0a1622",
		stage: ["#112436", "#03080e"],
		logBg: "#07101a",
		accent: "#5fe3ff",
		accentFg: "#03121a",
		nameBg: "rgba(95,227,255,.28)",
		nameFg: "#aef5ff"
	},
	logReader: {
		ring: "inset 0 0 0 1px #1f4a66",
		radius: 2,
		plate: "#132238",
		chip: {
			radius: 0,
			bg: "#143049",
			ink: "#8fdcf0",
			clip: "polygon(5px 0,100% 0,100% calc(100% - 5px),calc(100% - 5px) 100%,0 100%,0 5px)"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: Ae,
		textFont: ke,
		thoughtFont: ke,
		narrationFont: ke,
		nameColor: "#aef5ff",
		textColor: "#e2f6ff",
		thoughtColor: "#8fdcf0",
		narrationColor: "#a3b8cc"
	},
	waitMark: C("reticle", "#5fe3ff", "tap-soft"),
	dialogCss: Lo,
	choiceCss: zo,
	hud: Ho,
	item: {
		mention: "#7ff0ff",
		ink: "#e2f6ff",
		card: `background:${ko};border:1px solid ${yo(".3")};border-radius:2px;box-shadow:0 0 14px ${yo(".14")},0 4px 14px rgba(0,0,0,.4);padding-right:24px;-webkit-backdrop-filter:none;backdrop-filter:none;`,
		before: `right:7px;top:7px;width:11px;height:11px;${h(Eo)}`,
		after: `inset:-1px;background:${Oo(9, 2)};`,
		icon: `background:linear-gradient(180deg,${yo(".16")},${yo(".04")});border-radius:2px;box-shadow:inset 0 0 0 1px ${yo(".45")};color:#bff4ff;`,
		desc: "color:#a3b8cc;opacity:1;"
	}
}, Go = "wasteland-rust", Ko = "150,72,30", qo = "#1b1915", Jo = "#d6c6a0", Yo = "#ece3cf", Xo = "#e3ae2f", Zo = (e) => `rgba(${Ko},${e})`, Qo = Zo, $o = "linear-gradient(180deg,#3b372f,#2a2722 60%,#211e1a)", es = (e) => `repeating-linear-gradient(-45deg,${Xo} 0 ${e}px,${qo} ${e}px ${e * 2}px)`, ts = `__ROOT__[data-igs-dialog-skin="${Go}"]`, ns = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${Go}"]`, rs = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, is = rs("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"140\" height=\"140\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"2\" stitchTiles=\"stitch\"/><feColorMatrix values=\"0 0 0 0 .55 0 0 0 0 .4 0 0 0 0 .25 0 0 0 .55 -.18\"/></filter><rect width=\"140\" height=\"140\" filter=\"url(#n)\"/></svg>"), as = rs("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path fill-rule=\"evenodd\" d=\"M12 2.6L22.6 20.8H1.4ZM11 8.6H13L12.7 14.8H11.3ZM12 16.2A1.3 1.3 0 1 0 12 18.8A1.3 1.3 0 1 0 12 16.2Z\"/></svg>"), os = (e, t) => `radial-gradient(circle at ${e} ${t},#b3a891 0 1.6px,#5a5245 2.4px,rgba(0,0,0,.55) 3.2px,transparent 3.8px)`, ss = [
	v(Go, {
		height: 188,
		text: {
			top: 28,
			speakerTop: 50,
			right: 46,
			bottom: 26,
			left: 46
		},
		rise: 0,
		frameCss: `background:${[
			["12px", "12px"],
			["calc(100% - 12px)", "12px"],
			["12px", "calc(100% - 12px)"],
			["calc(100% - 12px)", "calc(100% - 12px)"]
		].map(([e, t]) => os(e, t)).join(",")},${[
			`radial-gradient(ellipse 34% 70% at 100% 100%,${Qo(".5")},${Qo(".18")} 45%,transparent 72%)`,
			`radial-gradient(ellipse 20% 55% at 0% 0%,${Qo(".42")},transparent 70%)`,
			`radial-gradient(ellipse 12% 30% at 38% 100%,${Qo(".28")},transparent 70%)`
		].join(",")},${is},${$o};background-size:auto,auto,auto,auto,auto,auto,auto,140px 140px,auto;border:2px solid ${qo};border-radius:3px;box-shadow:inset 0 1px 0 rgba(255,236,200,.1),inset 0 -2px 0 rgba(0,0,0,.35),0 4px 14px rgba(0,0,0,.5);-webkit-backdrop-filter:none;backdrop-filter:none;`,
		speakerCss: `left:36px;top:14px;width:max-content;max-width:calc(100% - 72px);height:28px;line-height:28px;margin:0;padding:0 0 0 34px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:${es(5)} left center/22px 10px no-repeat;border:0;border-radius:0;box-shadow:none;font-size:20px;font-weight:700;letter-spacing:.28em;text-shadow:0 0 1px rgba(233,220,191,.9),0 0 5px rgba(233,220,191,.32),0 0 12px rgba(233,220,191,.12),0 2px 0 rgba(0,0,0,.55);`,
		textCss: "letter-spacing:.05em;text-shadow:0 1px 0 rgba(0,0,0,.9),0 0 2px rgba(0,0,0,.7);"
	}),
	c(`${ns}::before{content:"";position:absolute;inset:5px;border:1px dashed rgba(214,190,150,.18);border-radius:2px;pointer-events:none;}`),
	c(`${ns}::after{content:"";position:absolute;right:20px;bottom:8px;width:34%;height:6px;background:${es(7)};-webkit-mask:linear-gradient(90deg,transparent,#000 30%);mask:linear-gradient(90deg,transparent,#000 30%);opacity:.8;pointer-events:none;}`),
	`@container stgal-stage (max-width:640px){${c(`${ns},${ns}[data-igs-has-speaker="1"]{padding-left:26px;padding-right:24px;}${ns} .igs-speaker{left:18px;max-width:calc(100% - 36px);}`)}}`
].join("\n"), cs = `${ts} .igs-option-bubble`, ls = `${os("11px", "50%")},${os("calc(100% - 11px)", "50%")}`, us = [
	`${cs}{box-sizing:border-box;min-height:44px;padding:10px 44px;border:2px solid ${qo};border-radius:3px;background:${ls},${$o};box-shadow:inset 0 1px 0 rgba(255,236,200,.1),0 2px 6px rgba(0,0,0,.4);color:${Yo};letter-spacing:.12em;text-shadow:0 1px 0 rgba(0,0,0,.9);transition:background .18s,color .18s;}`,
	`${cs}::before{content:"";position:absolute;left:22px;top:50%;width:13px;height:13px;margin-top:-6.5px;background:${Xo};-webkit-mask:${as} center/contain no-repeat;mask:${as} center/contain no-repeat;opacity:0;transition:opacity .18s;}`,
	`${cs}:hover{background:${ls},radial-gradient(ellipse 60% 140% at 50% 120%,${Qo(".45")},transparent 70%),${$o};color:#ffe2a6;}`,
	`${cs}:hover::before{opacity:1;}`,
	`${cs}:active{transform:translateY(1px);}`
].join("\n"), ds = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, fs = (e, t) => `drop-shadow(${t}px 0 0 ${e}) drop-shadow(-${t}px 0 0 ${e}) drop-shadow(0 ${t}px 0 ${e}) drop-shadow(0 -${t}px 0 ${e})`, ps = (e) => `background:radial-gradient(ellipse 40% 80% at 100% 100%,${Qo(".35")},transparent 70%),linear-gradient(180deg,rgba(59,55,47,${e}),rgba(33,30,26,${e}));border:1.5px solid ${qo};border-radius:${ds(3)};box-shadow:inset 0 1px 0 rgba(255,236,200,.1),0 2px 8px rgba(0,0,0,.4);`, ms = Object.freeze({
	neutral: "#8f826b",
	panel: ps(.9),
	toast: `${ps(.95)}color:${Yo};text-shadow:0 1px 0 rgba(0,0,0,.9);`,
	ink: Yo,
	emotion: `padding:0 ${ds(10)};border:1px solid ${Xo};border-radius:0;background:rgba(0,0,0,.35);color:${Xo};letter-spacing:.16em;text-shadow:0 0 4px rgba(227,174,47,.35);`,
	avatar: `filter:${fs(qo, 1.5)};`,
	badge: `content:"";position:absolute;right:${ds(-3)};bottom:${ds(-3)};width:${ds(10)};height:${ds(10)};background:${Xo};-webkit-mask:${as} center/contain no-repeat;mask:${as} center/contain no-repeat;`,
	placeholder: `background:linear-gradient(180deg,#3b372f,#211e1a);color:${Jo};`,
	placeholderSvg: `fill:none;stroke:${Jo};stroke-width:1.3;`,
	track: `height:${ds(5)};border:1px solid ${qo};border-radius:0;background:rgba(0,0,0,.35);`,
	fill: `background:color-mix(in srgb,var(--igs-hud-fill-color) 88%,${Xo}) !important;border-radius:0;`,
	value: "font-weight:700;"
}), hs = w(Go), gs = {
	id: Go,
	titleCard: { css: [
		...Qe(Go, `background:radial-gradient(ellipse 40% 90% at 100% 100%,${Zo(".45")},transparent 72%),${$o};border:2px solid #1b1915;border-radius:3px;box-shadow:inset 0 1px 0 rgba(255,236,200,.1),0 3px 8px rgba(0,0,0,.45);color:#ece3cf;text-shadow:0 2px 0 rgba(0,0,0,.85);`),
		`${hs}::after{display:block;content:"";position:absolute;left:0;right:0;top:auto;bottom:0;width:auto;height:5px;margin:0;transform:none;opacity:.9;background:${es(6)};}`,
		`${hs} .stgal-title-sub{margin-top:6px;color:${Xo};letter-spacing:.3em;text-indent:.3em;text-shadow:0 0 5px rgba(227,174,47,.3),0 2px 0 rgba(0,0,0,.6);opacity:1;}`
	].join("\n") },
	name: "废土锈铁",
	desc: "暗钢铁板配铆钉与锈斑，黄黑警示条名牌，末日废土的粗粝感。",
	tone: "dark",
	palette: {
		bg: "#1d1b17",
		fg: "#ece3cf",
		bar: "#171511",
		stage: ["#2e2a23", "#0e0d0a"],
		logBg: "#1a1814",
		accent: "#e3ae2f",
		accentFg: "#1b1915",
		nameBg: "#5a4a2c",
		nameFg: "#e9dcbf"
	},
	logReader: {
		ring: "inset 0 0 0 1px #6a6a6c, 0 0 0 3px #1c1c1e, 0 0 0 4px #4a4a4c",
		radius: 2,
		plate: "#2c2c2e",
		chip: {
			radius: 2,
			bg: "#38383a",
			ink: "#e3ae2f"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: je,
		textFont: Ae,
		thoughtFont: Ae,
		narrationFont: Ae,
		nameColor: "#e9dcbf",
		textColor: "#ece3cf",
		thoughtColor: "#e3ae2f",
		narrationColor: "#b9ad94"
	},
	waitMark: C("hazard", "#e3ae2f"),
	dialogCss: ss,
	choiceCss: us,
	hud: ms,
	item: {
		mention: Xo,
		ink: "#ece3cf",
		card: `background:${os("7px", "7px")},${os("calc(100% - 7px)", "calc(100% - 7px)")},radial-gradient(ellipse 40% 90% at 100% 100%,${Zo(".45")},transparent 72%),${$o};border:2px solid #1b1915;border-radius:3px;box-shadow:inset 0 1px 0 rgba(255,236,200,.1),0 3px 10px rgba(0,0,0,.45);padding-right:26px;`,
		before: `right:9px;top:8px;width:12px;height:12px;${h(as)}`,
		icon: "background:#211e1a;border-radius:2px;box-shadow:inset 0 0 0 1.5px #5a5245;color:#d6c6a0;",
		desc: "color:#b9ad94;opacity:1;"
	}
}, _s = "horror-gore", vs = "#121214", ys = "#1c1c1e", bs = "#26272a", q = "#e4e1d9", xs = "#8d8f93", Ss = "#a3a5a9", Cs = "#9c1b24", ws = "#6b1720", Ts = "#c4747c", Es = "\"Source Han Serif CN\",\"Source Han Serif SC\",\"Noto Serif SC\",serif", Ds = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, Os = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, ks = (e, t) => `drop-shadow(${t}px 0 0 ${e}) drop-shadow(-${t}px 0 0 ${e}) drop-shadow(0 ${t}px 0 ${e}) drop-shadow(0 -${t}px 0 ${e})`, As = `__ROOT__[data-igs-dialog-skin="${_s}"]`, js = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${_s}"]`, Ms = (e) => `__ROOT__[data-igs-dread="${e}"] .igs-dialog[data-igs-dialog-skin="${_s}"]`, Ns = (e) => `${As}[data-igs-dread="${e}"]`, Ps = Ds("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 12 24\"><path d=\"M6 1C6.5 7.5 10 12.5 10 17A4 4 0 0 1 2 17C2 12.5 5.5 7.5 6 1Z\"/></svg>"), Fs = (e) => () => ((e = e * 16807 % 0x7fffffff) - 1) / 0x7ffffffe, Is = (e) => e.toFixed(2), Ls = (e, t, n) => `<path d="M${e.map(([e, t]) => `${Is(e)} ${Is(t)}`).join("L")}L${[...t].reverse().map(([e, t]) => `${Is(e)} ${Is(t)}`).join("L")}Z" fill="${n}"/>`, Rs = [
	0,
	28,
	60,
	104
], zs = (e) => {
	let t = Rs[e] ?? 0, n = Fs(11 + e), r = (e) => {
		let t = 5.2 * (1 - e) ** 1.2 + .7;
		return e < .08 && (t += 2.2 * (1 - e / .08)), e > .78 && e < .97 && (t += 1.6 * Math.sin(Math.PI * (e - .78) / .19)), e >= .97 && (t *= (1 - e) / .03), t;
	}, i = (e) => 6 + .7 * Math.sin(e * .09 + 1.3) - Math.max(0, e / t - .5) * 1.1, a = [], o = [];
	for (let e = 0; e <= t; e += 3) {
		let s = e / t, c = r(s), l = .9 * (1 - s * .6);
		a.push([i(e) - c / 2 + (n() - .5) * l, e]), o.push([i(e) + c / 2 + (n() - .5) * l, e]);
	}
	a[0][1] += 1.8, o[0][1] += .4, a[1][1] += .5, a.push([i(t), t + .5]);
	let s = `url(#igs-bl-${e})`, c = Ls(a, o, s);
	if (e >= 2) {
		let a = t * (e === 2 ? .4 : .55), o = t * .22, l = [], u = [];
		for (let e = 0; e <= 1.001; e += .08) {
			let t = o + e * a, r = 1.7 * (1 - e) ** 1.1 + (e < .97 ? .3 : 0), s = i(o) + 1.4 + 2.2 * e + (n() - .5) * .4;
			l.push([s - r / 2, t]), u.push([s + r / 2, t]);
		}
		c += Ls(l, u, s);
		let d = [], f = [];
		for (let e = t * .4; e <= t * .8; e += 3) {
			let n = r(e / t);
			d.push([i(e) - n / 2 + .5, e]), f.push([i(e) - n / 2 + 1.15, e]);
		}
		c += Ls(d, f, "#a3252d");
	}
	return Ds(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 ${t + 4}" width="14" height="${t + 4}"><defs><linearGradient id="igs-bl-${e}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${t}"><stop offset="0" stop-color="#4f0f15"/><stop offset=".55" stop-color="#741820"/><stop offset="1" stop-color="#92212a"/></linearGradient></defs>${c}</svg>`);
}, Bs = [
	0,
	1,
	2,
	3
].map((e) => e ? zs(e) : ""), Vs = (e) => c(`${Ms(e)}[data-igs-has-speaker="1"]::before{display:block;width:14px;height:${(Rs[e] ?? 0) + 4}px;background:${Bs[e]} 0 0/14px ${(Rs[e] ?? 0) + 4}px no-repeat;}`), Hs = Ds("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"160\" height=\"160\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"1\" stitchTiles=\"stitch\"/><feColorMatrix values=\"0 0 0 0 .86 0 0 0 0 .9 0 0 0 0 .95 2.4 0 0 0 -.9\"/></filter><rect width=\"160\" height=\"160\" filter=\"url(#n)\"/></svg>"), Us = Object.freeze([
	{
		vig: .6,
		tint: .06,
		grain: 0,
		scan: 0,
		bg: "grayscale(.2) brightness(.9) contrast(1.05)",
		spr: "saturate(.95) brightness(.95)",
		chroma: 0
	},
	{
		vig: .7,
		tint: .1,
		grain: .08,
		scan: 0,
		bg: "grayscale(.35) brightness(.72) contrast(1.1)",
		spr: "hue-rotate(-6deg) saturate(.85) grayscale(.3) brightness(.82)",
		chroma: 0
	},
	{
		vig: .86,
		tint: .16,
		grain: .14,
		scan: .4,
		bg: "grayscale(.5) brightness(.6) contrast(1.15)",
		spr: "hue-rotate(-8deg) saturate(.8) grayscale(.45) brightness(.76) contrast(1.1)",
		chroma: 3
	},
	{
		vig: .94,
		tint: .18,
		grain: .2,
		scan: .55,
		bg: "grayscale(.5) brightness(.52) contrast(1.2)",
		spr: "hue-rotate(-8deg) saturate(.8) grayscale(.5) brightness(.72) contrast(1.15)",
		chroma: 5
	}
]), Ws = ".stgal-adv-sprite", Gs = (e) => `filter:${e};-webkit-filter:${e};`, Ks = (e) => e ? ` drop-shadow(-${e}px 0 0 rgba(156,27,36,${e > 3 ? .6 : .5}))` : "", qs = [
	...Us.flatMap((e, t) => [
		`${Ns(t)}{--igs-bl-vig:${e.vig};--igs-bl-tint:${e.tint};--igs-bl-grain:${e.grain};--igs-bl-scan:${e.scan};}`,
		`${Ns(t)} .stgal-adv-bg{${Gs(`brightness(var(--igs-bg-brightness,1)) var(--igs-grade-bg,) ${e.bg}`)}}`,
		`${Ns(t)} #igs-bg-blur{${Gs(`blur(40px) brightness(.5) var(--igs-grade-bg,) ${e.bg}`)}}`,
		`${Ns(t)} ${Ws}{${Gs(`var(--igs-sprite-dim,) var(--igs-sprite-enhance,) ${e.spr}${Ks(e.chroma)}`)}}`
	]),
	`${As} .igs-click-layer::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(0,0,0,calc(.34 * var(--igs-bl-scan))) 0 1px,rgba(0,0,0,0) 1px 3px),radial-gradient(ellipse 75% 70% at 50% 42%,rgba(9,9,11,0) 38%,rgba(9,9,11,var(--igs-bl-vig)) 100%),linear-gradient(rgba(27,36,48,var(--igs-bl-tint)),rgba(27,36,48,var(--igs-bl-tint)));}`,
	`${As} .igs-click-layer::after{content:"";position:absolute;inset:0;pointer-events:none;background:${Hs} 0 0/160px 160px;opacity:var(--igs-bl-grain);}`,
	`${Ns(0)} .igs-click-layer::after{display:none;}`,
	`${Ns(2)} .igs-click-layer::after,${Ns(3)} .igs-click-layer::after{animation:igs-bl-grain 1.2s steps(1,end) infinite;}`,
	"@keyframes igs-bl-grain{0%{background-position:0 0;}25%{background-position:-47px 31px;}50%{background-position:63px -22px;}75%{background-position:-18px -57px;}}",
	`${As}[data-igs-paused] .igs-click-layer::after,${As}[data-igs-quality="low"] .igs-click-layer::after{animation:none;}`,
	`@media (prefers-reduced-motion: reduce){${As} .igs-click-layer::after{animation:none !important;}}`
], Js = [
	v(_s, {
		height: 200,
		text: {
			top: 52,
			speakerTop: 58,
			right: 90,
			bottom: 28,
			left: 74
		},
		rise: 18,
		flush: !0,
		frameCss: "isolation:isolate;background:none;border:0;border-radius:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;",
		speakerCss: `left:74px;top:12px;width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 140px);height:30px;line-height:30px;padding:0;background:none;border:0;border-radius:0;box-shadow:none;color:${q};font-family:${Es};font-size:21px;font-weight:400;letter-spacing:.4em;text-shadow:none;`,
		textCss: "letter-spacing:.08em;",
		mobilePlate: 1
	}),
	c(`${js}::before{content:"";display:none;position:absolute;left:52px;top:0;z-index:-1;pointer-events:none;transform-origin:50% 0;}`),
	...[
		1,
		2,
		3
	].map(Vs),
	`${js}[data-igs-has-speaker="1"]::before{animation:igs-bl-flow .9s cubic-bezier(.3,.7,.4,1) backwards;}`,
	"@keyframes igs-bl-flow{from{transform:scaleY(.15);}}",
	`${Ms(2)} .igs-text,${Ms(3)} .igs-text{text-shadow:-1px 0 rgba(156,27,36,.5);}`,
	`${js}[data-igs-paused]::before{animation-play-state:paused;}`,
	`@media (prefers-reduced-motion: reduce){${js}::before{animation:none !important;}}`,
	`@container stgal-stage (max-width:640px){${c(`${js},${js}[data-igs-has-speaker="1"]{padding-left:30px;padding-right:22px;}${js} .igs-speaker{left:30px;max-width:calc(100% - 60px);font-size:17px;letter-spacing:.3em;}${js}::before{left:12px;}`)}}`,
	`${As} .igs-dialog-layer::before{content:"";position:absolute;left:0;right:0;bottom:0;height:56%;pointer-events:none;background:linear-gradient(to top,#0c0c0e 0,rgba(12,12,14,.95) 40%,rgba(12,12,14,0) 100%);}`,
	`@container stgal-stage (max-width:640px){${As} .igs-dialog-layer::before{height:46%;}}`,
	...qs
].join("\n"), Ys = `${As} .igs-option-bubble`, Xs = [
	`${Ys}{box-sizing:border-box;min-height:44px;padding:10px 46px;border:0;border-top:1px solid ${bs};border-radius:0;background:${vs};box-shadow:none;color:${Ss};font-family:${Es};letter-spacing:.08em;text-shadow:none;transition:color .18s;}`,
	`${Ys}::before{content:"";position:absolute;left:20px;top:50%;width:5px;height:5px;margin-top:-2px;background:${q};opacity:0;transition:opacity .18s;}`,
	`${Ys}:hover{color:${q};}`,
	`${Ys}:hover::before{opacity:1;}`,
	`${Ys}:active{transform:translateY(1px);}`,
	`@container stgal-stage (max-width:640px){${Ys}{padding:10px 16px 10px 34px;}${Ys}::before{left:14px;}}`
].join("\n"), Zs = (e) => `background:rgba(18,18,20,${e});border:0;border-radius:0;box-shadow:inset 0 0 0 1px ${bs};`, Qs = Object.freeze({
	neutral: xs,
	panel: Zs(".9"),
	toast: `${Zs(".94")}color:${q};text-shadow:none;`,
	ink: q,
	emotion: `padding:0 ${Os(12)};border:0;border-radius:0;background:${ws};color:${q};font-weight:400;letter-spacing:.12em;text-shadow:none;`,
	avatar: `filter:${ks(vs, 2)};`,
	badge: `content:"";position:absolute;right:${Os(-2)};bottom:${Os(-4)};width:${Os(6)};height:${Os(12)};background:${Cs};-webkit-mask:${Ps} center/contain no-repeat;mask:${Ps} center/contain no-repeat;`,
	placeholder: `background:${vs};color:${Ts};`,
	placeholderSvg: `fill:none;stroke:${Ts};stroke-width:1.4;`,
	track: `height:${Os(4)};border:0;border-radius:0;background:${bs};`,
	fill: `background:${Cs} !important;border-radius:0;`,
	value: "font-weight:400;"
}), $s = Object.freeze({
	label: "血色",
	clickWaitMark: Object.freeze({
		shape: "triangle",
		color: "#8d8f93"
	}),
	chatPalette: Object.freeze({
		shell: vs,
		head: "#0e0e10",
		headInk: q,
		frame: "#0e0e10",
		sub: xs,
		left: q,
		right: Ts,
		border: "rgba(156,27,36,.45)"
	}),
	textFxVars: Object.freeze({
		accent: Ts,
		glow: "rgba(0,0,0,.9)"
	}),
	typography: Object.freeze({
		nameAlign: "left",
		nameFont: Es,
		textFont: Es,
		thoughtFont: Es,
		narrationFont: Es,
		nameColor: q,
		textColor: q,
		thoughtColor: Ts,
		narrationColor: "#a3a5a9"
	}),
	itemFrame: Object.freeze({
		red: Cs,
		mention: Ts,
		ink: q,
		card: `background:${vs};border:0;border-radius:0;box-shadow:0 4px 14px rgba(0,0,0,.5);padding-left:17px;`,
		icon: `background:${ys};border-radius:0;box-shadow:inset 0 0 0 1px ${ws};color:${q};`,
		desc: "color:#b9b9bd;opacity:1;"
	}),
	battle: Object.freeze({
		accent: Ts,
		markColor: Cs,
		vars: Object.freeze({
			veil: "rgba(14,14,16,.92)",
			rule: ws,
			ink: q,
			halo: "0 1px 2px rgba(0,0,0,.95)",
			"title-halo": `0 2px 0 ${ws}`,
			wipe: "rgba(14,14,16,.95)",
			lose: Ts,
			escape: xs
		}),
		markSize: "width:6px;height:12px;",
		veil: "background:rgba(14,14,16,.35);"
	}),
	titleColor: Cs,
	titleShadow: `2px 3px 0 ${ws},0 2px 8px rgba(0,0,0,.95)`,
	logReader: Object.freeze({
		ring: `inset 0 0 0 1px ${ws}`,
		dropColor: Cs,
		line: "#3a2a2c",
		chip: Object.freeze({
			bg: ws,
			ink: q
		}),
		plate: "#0e0e10"
	}),
	logReaderTheme: Object.freeze({
		tone: "dark",
		veil: "#121214",
		ink: q,
		narr: "#a3a5a9",
		thought: Ts,
		sub: xs,
		line: bs,
		plate: ys
	})
}), ec = $s.itemFrame, tc = w(_s), nc = {
	id: _s,
	titleCard: { css: [`${tc} .stgal-title-main{text-shadow:${$s.titleShadow};}`, `${tc}::after{width:7px;height:15px;background:${$s.titleColor};${h(Ps)}}`].join("\n") },
	name: $s.label,
	desc: "近黑底与骨白字，名牌下渗出一道暗红细流，恐惧越深流得越长、画面越冷。",
	tone: "dark",
	palette: {
		bg: "#121214",
		fg: "#e4e1d9",
		bar: "#0e0e10",
		stage: ["#1c1c1e", "#08080a"],
		logBg: "#101012",
		accent: "#9c1b24",
		accentFg: "#f2efe8",
		nameBg: "#6b1720",
		nameFg: "#e4e1d9"
	},
	logReader: {
		ring: "inset 0 0 0 1px #6b1720",
		radius: 0,
		plate: "#1c1c1e",
		chip: {
			radius: 0,
			bg: "#6b1720",
			ink: "#e4e1d9"
		}
	},
	typography: { ...$s.typography },
	waitMark: C($s.clickWaitMark.shape, $s.clickWaitMark.color),
	dialogCss: Js,
	choiceCss: Xs,
	hud: Qs,
	item: {
		mention: ec.mention,
		ink: ec.ink,
		card: ec.card,
		before: `left:0;top:0;bottom:0;width:4px;background:var(--igs-item-mark-gore,${ec.red});`,
		after: `inset:0;background:linear-gradient(${ec.red},${ec.red}) 0 0/100% 1px no-repeat;`,
		icon: ec.icon,
		desc: ec.desc
	},
	dread: 1
}, rc = "horror-monitor", ic = "断帧监控", ac = "#121212", oc = "#1c1c1e", J = "#ece8de", sc = "#8d8f93", cc = "#a9abaf", lc = "#3a3c40", uc = "#7a7c80", dc = "#d3303a", fc = "#b3202a", pc = "47,90,69", mc = "150,210,255", hc = "\"Source Han Serif CN\",\"Source Han Serif SC\",\"Noto Serif SC\",serif", gc = "\"Cinzel\",\"Source Han Serif CN\",\"Source Han Serif SC\",\"Noto Serif SC\",serif", Y = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, _c = (e) => +e.toFixed(2), vc = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, X = `__ROOT__[data-igs-dialog-skin="${rc}"]`, yc = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${rc}"]`, bc = (e) => `${X}[data-igs-dread="${e}"]`, xc = (e) => `__ROOT__[data-igs-dread="${e}"] .igs-dialog[data-igs-dialog-skin="${rc}"]`, Sc = `${X} .igs-click-layer::before`, Cc = `${X} .igs-dialog-layer::before`, wc = `${X} .igs-dialog-layer::after`, Tc = `${X} .igs-dialog .igs-speaker::after`, Ec = vc("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"180\" height=\"180\"><filter id=\"n\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"2\" stitchTiles=\"stitch\"/><feColorMatrix values=\"0 0 0 0 .85 0 0 0 0 .85 0 0 0 0 .85 1.4 0 0 0 -.35\"/></filter><rect width=\"180\" height=\"180\" filter=\"url(#n)\"/></svg>"), Dc = Object.freeze([
	{
		tint: 0,
		vig: 0,
		grain: 0,
		scan: 0,
		bg: "grayscale(.3) brightness(.8) contrast(1.05)",
		spr: "hue-rotate(-6deg) saturate(.9) grayscale(.3) brightness(.88) contrast(1.04)",
		chroma: 0
	},
	{
		tint: .16,
		vig: .7,
		grain: .2,
		scan: 0,
		bg: "grayscale(.5) brightness(.56) contrast(1.2)",
		spr: "hue-rotate(-8deg) saturate(.8) grayscale(.5) brightness(.74) contrast(1.1)",
		chroma: 0
	},
	{
		tint: .2,
		vig: .8,
		grain: .27,
		scan: .6,
		bg: "grayscale(.5) brightness(.56) contrast(1.25)",
		spr: "hue-rotate(-8deg) saturate(.8) grayscale(.5) brightness(.74) contrast(1.12)",
		chroma: 3
	},
	{
		tint: .22,
		vig: .9,
		grain: .36,
		scan: .75,
		bg: "grayscale(.5) brightness(.56) contrast(1.25)",
		spr: "hue-rotate(-8deg) saturate(.8) grayscale(.5) brightness(.74) contrast(1.12)",
		chroma: 5
	}
]), Oc = Object.freeze([
	["left", "top"],
	["right", "top"],
	["left", "bottom"],
	["right", "bottom"]
]), kc = (e, t, n, r) => r.flatMap(([r, i]) => {
	let a = `linear-gradient(${t},${t}) ${r} ${n}px ${i} ${n}px`;
	return [`${a}/${e}px 1px no-repeat`, `${a}/1px ${e}px no-repeat`];
}), Ac = ({ tint: e, vig: t, scan: n }, r) => [
	...r ? kc(12, uc, 12, Oc.slice(0, 2)) : kc(18, uc, 28, Oc),
	...n ? [`repeating-linear-gradient(180deg,rgba(0,0,0,${_c(.34 * n)}) 0 1px,rgba(0,0,0,0) 1px 3px)`] : [],
	`radial-gradient(ellipse 75% 70% at 50% 42%,rgba(18,18,18,0) 38%,rgba(18,18,18,${_c(.92 * t)}) 100%)`,
	`linear-gradient(rgba(${pc},${e}),rgba(${pc},${e}))`
].join(","), jc = (e) => e ? ` drop-shadow(-${e}px 0 0 rgba(179,32,42,${e > 3 ? .7 : .6})) drop-shadow(${e}px 0 0 rgba(205,230,255,${e > 3 ? .4 : .34}))` : "", Mc = ".stgal-adv-sprite", Nc = (e) => `filter:${e};-webkit-filter:${e};`, Pc = (e) => `content:"REC\\A ${e}";`, Fc = Object.freeze([
	"00:14:31:07",
	"00:14:32:11",
	"00:14:33:02",
	"00:14:34:20",
	"00:14:35:09",
	"00:14:36:15"
]), Ic = Object.freeze([
	"00:14:31:07",
	"00:14:32:11",
	"00:14:31:19",
	"00:14:34:20",
	"00:14:35:09",
	"00:14:36:15"
]), Lc = (e, t) => `@keyframes ${e}{${t.map((e, n) => `${_c(n * 100 / t.length)}%{${Pc(e)}}`).join("")}}`, Rc = (e, t) => [`@media (prefers-reduced-motion: reduce){${e.join(",")}{${t}}}`, `${e.map((e) => e.replace(X, `${X}[data-igs-quality="low"]`)).join(",")}{${t}}`], zc = [
	`${X} #igs-bg-blur{filter:blur(40px) brightness(.4) grayscale(.5) var(--igs-grade-bg,);-webkit-filter:blur(40px) brightness(.4) grayscale(.5) var(--igs-grade-bg,);}`,
	`${Sc},${X} .igs-click-layer::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;}`,
	`${Sc}{background:${Ec} 0 0/180px;}`,
	`${Cc}{content:"";display:none;position:absolute;top:${Y(26)};right:${Y(30)};padding-right:${Y(14)};box-sizing:content-box;pointer-events:none;white-space:pre;text-align:right;font:600 ${Y(12)}/1.5 ${gc};letter-spacing:.14em;color:${cc};background:radial-gradient(circle,${dc} 0 3.5px,transparent 4px) right 0 top ${Y(3)}/${Y(8)} ${Y(8)} no-repeat;}`,
	`${wc}{content:"";display:none;position:absolute;left:0;right:0;top:41%;height:5%;pointer-events:none;opacity:0;background:${Ec} 0 0/180px,linear-gradient(${ac},${ac});}`,
	...Dc.flatMap((e, t) => [
		`${bc(t)} .stgal-adv-bg{filter:brightness(var(--igs-bg-brightness,1)) var(--igs-grade-bg,) ${e.bg};-webkit-filter:brightness(var(--igs-bg-brightness,1)) var(--igs-grade-bg,) ${e.bg};}`,
		`${bc(t)} ${Mc}{${Nc(`var(--igs-sprite-dim,) var(--igs-sprite-enhance,) ${e.spr}${jc(e.chroma)}`)}}`,
		...t ? [
			`${bc(t)} .igs-click-layer::before{opacity:${e.grain};animation:igs-hm-grain 4s steps(1) infinite;}`,
			`${bc(t)} .igs-click-layer::after{opacity:1;background:${Ac(e, !1)};}`,
			`@container stgal-stage (max-width:640px){${bc(t)} .igs-click-layer::after{background:${Ac(e, !0)};}}`,
			`${bc(t)} .igs-dialog-layer::before{display:block;${Pc(Fc[0])}animation:${t === 3 ? "igs-hm-tc-glitch" : "igs-hm-tc"} 6s steps(1) infinite;}`
		] : []
	]),
	`@container stgal-stage (max-width:640px){${Cc}{top:${Y(14)};right:${Y(16)};}}`,
	`${bc(3)} .igs-dialog-layer::before{text-shadow:-1px 0 rgba(211,48,58,.75),1px 0 rgba(${mc},.4);}`,
	`${bc(3)} .igs-dialog-layer::after{display:block;animation:igs-hm-band 7s steps(1) infinite;}`,
	"@keyframes igs-hm-grain{0%{background-position:0 0;}25%{background-position:-47px 31px;}50%{background-position:63px -22px;}75%{background-position:-18px -57px;}}",
	Lc("igs-hm-tc", Fc),
	Lc("igs-hm-tc-glitch", Ic),
	"@keyframes igs-hm-band{0%,89%,95%,100%{opacity:0;}90%{opacity:.8;top:41%;transform:translateX(26px);}92%{opacity:.8;top:58%;transform:translateX(-18px);}}",
	`${[
		Sc,
		Cc,
		wc,
		Tc
	].map((e) => e.replace("__ROOT__", "__ROOT__[data-igs-paused]")).join(",")}{animation-play-state:paused;}`,
	...Rc([
		Sc,
		Cc,
		wc,
		Tc
	], "animation:none !important;"),
	...Rc([wc, Tc], "display:none !important;"),
	`${X}[data-igs-quality="low"] .igs-click-layer::before{display:none;}`
].join("\n"), Bc = [
	v(rc, {
		height: 190,
		text: {
			top: 54,
			speakerTop: 62,
			right: 110,
			bottom: 28,
			left: 100
		},
		rise: 18,
		flush: !0,
		frameCss: "isolation:isolate;background:rgba(18,18,18,.92);border:0;border-radius:0;box-shadow:0 -18px 36px -12px rgba(0,0,0,.5);-webkit-backdrop-filter:none;backdrop-filter:none;",
		speakerCss: `left:100px;top:-18px;width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 140px);height:36px;line-height:36px;padding:0 20px;background:${oc};border:0;border-radius:0;font-size:18px;font-weight:400;letter-spacing:.2em;text-shadow:none;`,
		textCss: "letter-spacing:.06em;"
	}),
	c(`${yc}::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:${lc};pointer-events:none;}`),
	c(`${yc}::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;background:${kc(12, sc, 0, Oc).join(",")};}`),
	...[
		1,
		2,
		3
	].map((e) => `${xc(e)}::after{opacity:1;}`),
	`${yc} .igs-speaker::before{content:"CAM-03";margin-right:.9em;font:600 12px ${gc};letter-spacing:.14em;color:${sc};}`,
	`${xc(2)} .igs-text,${xc(3)} .igs-text{text-shadow:-1px 0 rgba(179,32,42,.55),1px 0 rgba(${mc},.3);}`,
	`${xc(3)} .igs-speaker{text-shadow:-2px 0 rgba(211,48,58,.85),2px 0 rgba(${mc},.5);}`,
	`${xc(3)} .igs-speaker::after{content:"你自己";position:absolute;inset:0;text-align:left;padding-left:89px;background:${oc};color:${J};clip-path:inset(50% 0 0 0);opacity:0;animation:igs-hm-flip 5s steps(1) infinite;}`,
	"@keyframes igs-hm-flip{0%,93%,100%{opacity:0;}94%{opacity:1;}96%{opacity:0;}97%{opacity:1;}99%{opacity:0;}}",
	`@container stgal-stage (max-width:640px){${c(`${yc},${yc}[data-igs-has-speaker="1"]{padding-left:28px;padding-right:24px;}${yc} .igs-speaker{left:16px;max-width:calc(100% - 32px);}`)}}`,
	zc
].join("\n"), Vc = `${X} .igs-option-bubble`, Hc = [
	`${X} .igs-option-bubbles{counter-reset:igs-hm-c;}`,
	`${Vc}{position:relative;box-sizing:border-box;min-height:44px;padding:10px 20px 10px 56px;border:0;border-radius:0;background:${oc};box-shadow:none;color:#b9b9bd;font-weight:400;letter-spacing:.08em;text-shadow:none;counter-increment:igs-hm-c;transition:background-color .18s,color .18s;}`,
	`${Vc}::before{content:"0" counter(igs-hm-c);position:absolute;left:18px;top:50%;transform:translateY(-50%);font:600 12px ${gc};letter-spacing:.1em;color:${sc};}`,
	`${Vc}:hover,${Vc}:focus-visible{background:${J};color:${ac};padding-left:74px;}`,
	`${Vc}:hover::before,${Vc}:focus-visible::before{content:"▶ 0" counter(igs-hm-c);color:${ac};}`,
	`${Vc}:active{transform:translateY(1px);}`
].join("\n"), Uc = (e) => `background:rgba(18,18,18,${e});border:0;border-radius:0;box-shadow:inset ${Y(2)} 0 0 ${uc};`, Wc = Object.freeze({
	neutral: sc,
	panel: Uc(".9"),
	toast: `${Uc(".92")}color:${J};text-shadow:none;`,
	ink: J,
	emotion: `padding:0 ${Y(12)};border:0;border-radius:0;background:${oc};color:${J};font-weight:400;letter-spacing:.14em;text-shadow:none;box-shadow:inset 0 -${Y(2)} 0 ${fc};`,
	avatar: "filter:grayscale(.4) contrast(1.05);",
	badge: `content:"";position:absolute;right:${Y(-2)};bottom:${Y(-2)};width:${Y(7)};height:${Y(7)};background:${dc};`,
	placeholder: `background:${ac};color:${sc};`,
	placeholderSvg: `fill:none;stroke:${sc};stroke-width:1.4;`,
	track: `height:${Y(3)};border:0;border-radius:0;background:rgba(141,143,147,.28);`,
	fill: `background:${J} !important;border-radius:0;`,
	value: "font-weight:400;letter-spacing:.06em;"
}), Gc = Object.freeze({
	shape: "triangle",
	color: J,
	animation: "tap-steps"
}), Kc = `${bc(3)}{--igs-cw-color:${dc};}`;
Object.freeze([
	ac,
	oc,
	J,
	ac,
	sc,
	"#d9d6cc",
	"#a9b8ae",
	"rgba(141,143,147,.5)"
]);
var qc = Object.freeze({
	mention: "#d3303a",
	ink: J,
	card: `background:${ac};border:0;border-radius:0;box-shadow:0 4px 14px rgba(0,0,0,.55);padding-left:17px;`,
	before: `left:0;top:0;bottom:0;width:3px;background:var(--igs-item-mark,${fc});`,
	after: `inset:0;background:${kc(9, uc, 3, Oc).join(",")};`,
	icon: `background:${oc};border-radius:0;box-shadow:inset 0 0 0 1px ${lc};color:${J};`,
	desc: "color:#b9b9bd;opacity:1;"
}), Jc = Object.freeze({
	nameAlign: "left",
	nameFont: hc,
	textFont: hc,
	thoughtFont: hc,
	narrationFont: hc,
	nameColor: J,
	textColor: J,
	thoughtColor: "#a9c8dc",
	narrationColor: "#b9b9bd"
});
Object.freeze({
	accent: fc,
	font: hc,
	vars: Object.freeze({
		veil: "rgba(18,18,18,.9)",
		rule: uc,
		ink: J,
		halo: "0 1px 2px rgba(0,0,0,.95)",
		"title-halo": `0 2px 0 ${fc}`,
		wipe: "rgba(18,18,18,.95)",
		lose: dc,
		escape: sc
	}),
	mark: `width:8px;height:8px;align-self:center;font-size:0;background:${dc};`,
	title: "font-style:normal;font-weight:400;letter-spacing:.24em;text-indent:.24em;",
	veil: "background:rgba(18,18,18,.4);"
});
var Yc = (e) => [`${e} .igs-fx-title-main{text-shadow:-2px 0 rgba(211,48,58,.8),2px 0 rgba(${mc},.4),0 2px 8px rgba(0,0,0,.95);}`, `${e}::after{width:8px;height:8px;background:${dc};}`];
Object.freeze({
	tone: "dark",
	veil: ac,
	ink: J,
	narr: "#b9b9bd",
	thought: "#a9c8dc",
	sub: sc,
	line: "#2c2c2e",
	plate: oc
});
var Xc = `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'><rect x='8' y='8' width='8' height='8' fill='${dc}'/></svg>`;
Object.freeze({
	ring: `inset 0 0 0 1px ${lc}`,
	r: 0,
	orn: {
		svg: Xc,
		w: 9,
		h: 9,
		at: "left:3px;bottom:-4px"
	},
	name: { plate: {
		r: 0,
		bg: ac,
		px: 6
	} },
	row: {
		line: "fade",
		c: lc,
		m: {
			svg: Xc,
			w: 8,
			h: 8
		},
		gap: 8
	},
	scene: {
		line: "fade",
		c: lc,
		m: {
			svg: Xc,
			w: 8,
			h: 8
		}
	},
	chip: {
		r: 0,
		bg: oc,
		ink: J
	}
});
var Zc = {
	id: rc,
	titleCard: { css: [...Yc(w(rc))].join("\n") },
	name: ic,
	desc: "监控录像的取景框与时间码，扫描线和噪点随恐惧加深，偶尔丢帧错位。",
	tone: "dark",
	palette: {
		bg: "#121212",
		fg: "#e2e0da",
		bar: "#0c0c0c",
		stage: ["#1a1a1a", "#060606"],
		logBg: "#0f0f0f",
		accent: "#9c1b24",
		accentFg: "#f2efe8",
		nameBg: "#2a2a2a",
		nameFg: "#e2e0da"
	},
	logReader: {
		ring: "inset 0 0 0 1px #3a3c40",
		radius: 0,
		plate: "#1c1c1e",
		chip: {
			radius: 0,
			bg: "#1c1c1e",
			ink: "#ece8de"
		}
	},
	typography: { ...Jc },
	waitMark: C(Gc.shape, Gc.color, "tap-steps"),
	dialogCss: [zc, Bc].join("\n"),
	choiceCss: Hc,
	hud: Wc,
	item: qc,
	extraCss: Kc,
	dread: 1
}, Qc = "horror-ward", $c = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, el = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, tl = (e, t) => `drop-shadow(${t}px 0 0 ${e}) drop-shadow(-${t}px 0 0 ${e}) drop-shadow(0 ${t}px 0 ${e}) drop-shadow(0 -${t}px 0 ${e})`, nl = `__ROOT__[data-igs-dialog-skin="${Qc}"]`, rl = `__ROOT__ .igs-dialog[data-igs-dialog-skin="${Qc}"]`, il = (e) => `__ROOT__[data-igs-dread="${e}"] .igs-dialog[data-igs-dialog-skin="${Qc}"]`, al = (e) => `${nl}[data-igs-dread="${e}"]`, ol = "#101214", sl = "#0f1214", Z = "#dce8ee", cl = "#4b5a62", ll = "#3d454b", ul = "#26323a", dl = "#aebbc2", fl = "#a8222c", pl = "rgba(168,34,44,.5)", ml = "rgba(160,220,240,.3)", hl = "\"Source Han Serif CN\",\"Source Han Serif SC\",\"Noto Serif SC\",serif", gl = "病床 03", _l = "无名氏", vl = (e, t) => $c(`<svg xmlns="http://www.w3.org/2000/svg" width="74" height="14" viewBox="0 0 74 14"><path d="${t ? "M0 7H74" : "M0 7H14L17 7L20 1.5L24 12.5L27 7H46L49 7L52 1.5L56 12.5L59 7H74"}" fill="none" stroke="${e}" stroke-width="1.3"/></svg>`), yl = vl(cl, !1), bl = vl(fl, !1), xl = vl(cl, !0), Sl = (e) => $c(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 14"><path d="${e ? "M0 7H26" : "M0 7H4L6.5 2L9.5 12L12 7H21"}" fill="none" stroke="#000" stroke-width="1.3"/>${e ? "" : "<path d=\"M21 7L23 0L26 7L23 14Z\"/>"}</svg>`), Cl = Sl(!1), wl = Sl(!0), Tl = $c("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 22 10\"><path d=\"M0 5H6L8 1L11 9L13 5H22\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.4\"/></svg>"), El = (e) => `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'><rect x='6' y='6' width='12' height='12' fill='${e}'/></svg>`, Dl = Object.freeze([
	{
		tint: .08,
		vig: .5,
		dim: .2,
		scan: 0,
		grain: 0
	},
	{
		tint: .14,
		vig: .62,
		dim: .22,
		scan: 0,
		grain: .06
	},
	{
		tint: .16,
		vig: .7,
		dim: .24,
		scan: .08,
		grain: .08
	},
	{
		tint: .18,
		vig: .78,
		dim: .36,
		scan: .1,
		grain: .1
	}
]), Ol = (e) => `linear-gradient(${e},${e})`, kl = ({ tint: e, vig: t, dim: n, scan: r }) => [
	...r ? [`repeating-linear-gradient(to bottom,rgba(0,0,0,${r}) 0 1px,transparent 1px 3px)`] : [],
	`radial-gradient(ellipse 75% 70% at 50% 42%,rgba(9,10,12,0) 38%,rgba(9,10,12,${t}) 100%)`,
	Ol(`rgba(14,18,22,${n})`),
	Ol(`rgba(29,79,99,${e})`)
].join(","), Al = 180, jl = $c(`<svg xmlns="http://www.w3.org/2000/svg" width="${Al}" height="${Al}"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 3 0 0 0 -1.35"/></filter><rect width="${Al}" height="${Al}" filter="url(#n)"/></svg>`), Ml = "content:\"\";position:absolute;inset:0;pointer-events:none;", Nl = [
	`${nl} .igs-click-layer::before{${Ml}background:${kl(Dl[0])};}`,
	`${nl} .igs-click-layer::after{${Ml}background:${jl} 0 0/${Al}px ${Al}px;opacity:0;}`,
	...Dl.slice(1).map((e, t) => `${al(t + 1)} .igs-click-layer::before{background:${kl(e)};}`),
	...Dl.slice(1).map((e, t) => `${al(t + 1)} .igs-click-layer::after{opacity:${e.grain};animation:igs-hw-grain 1.1s steps(1,end) infinite;}`),
	"@keyframes igs-hw-grain{0%{background-position:0 0;}25%{background-position:-47px 31px;}50%{background-position:63px -22px;}75%{background-position:-18px -57px;}}",
	`__ROOT__[data-igs-paused][data-igs-dialog-skin="${Qc}"] .igs-click-layer::after,${nl}[data-igs-quality="low"] .igs-click-layer::after{animation:none;}`,
	`@media (prefers-reduced-motion: reduce){${nl} .igs-click-layer::after{animation:none !important;}}`
].join("\n"), Pl = rl, Fl = il, Il = [
	v(Qc, {
		height: 190,
		text: {
			top: 40,
			speakerTop: 60,
			right: 58,
			bottom: 32,
			left: 58
		},
		rise: 20,
		frameCss: `isolation:isolate;background:${sl};border:0;border-radius:0;box-shadow:0 -14px 30px -12px rgba(0,0,0,.5);-webkit-backdrop-filter:none;backdrop-filter:none;`,
		speakerCss: `left:24px;top:-20px;width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 48px);height:40px;line-height:40px;padding:0 100px 0 16px;background:${yl} right 14px center/74px 14px no-repeat,${Z};border:0;border-radius:0;color:${ol} !important;font-family:${hl};font-size:19px;font-weight:400;letter-spacing:.22em;text-shadow:none;`,
		textCss: "letter-spacing:.06em;"
	}),
	`${Pl}::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;z-index:-1;pointer-events:none;background:${ll};}`,
	c(`${Pl} .igs-speaker::before{content:"${gl}";margin-right:14px;font-size:11px;font-weight:600;letter-spacing:.14em;color:${cl};vertical-align:middle;}`),
	c(`${Fl(2)} .igs-speaker{background-image:${bl},linear-gradient(${Z},${Z});}`),
	`${Fl(2)} .igs-text{text-shadow:-1px 0 ${pl},1px 0 ${ml};}`,
	c(`${Fl(3)} .igs-speaker{background-image:${xl},linear-gradient(${Z},${Z});font-size:0 !important;}`),
	`${Fl(3)} .igs-speaker::after{content:"${_l}";font-size:19px;letter-spacing:.22em;color:${ol};}`,
	`@container stgal-stage (max-width:640px){${c(`${Pl},${Pl}[data-igs-has-speaker="1"]{padding-left:20px;padding-right:20px;}${Pl} .igs-speaker{left:12px;max-width:calc(100% - 24px);}`)}}`
].join("\n"), Ll = `${nl} .igs-option-bubble`, Rl = [
	`${Ll}{box-sizing:border-box;min-height:44px;padding:10px 18px 10px 40px;border:0;border-radius:0;background:${ol};box-shadow:none;color:${dl};font-family:${hl};letter-spacing:.08em;text-shadow:none;transition:background-color .15s,color .15s;}`,
	`${Ll}::before{content:"";position:absolute;left:18px;top:50%;width:8px;height:8px;margin-top:-4px;background:${ll};transition:background-color .15s;}`,
	`${Ll}:hover{background:${ul};color:#fff;}`,
	`${Ll}:hover::before{background:${Z};}`,
	`${Ll}:active{transform:translateY(1px);}`
].join("\n"), zl = (e) => `background:rgba(16,18,20,${e});border:0;border-radius:0;box-shadow:inset 0 ${el(1)} 0 ${ll};`, Bl = Object.freeze({
	neutral: "#7f8c93",
	panel: zl(".92"),
	toast: `${zl(".95")}color:${dl};text-shadow:none;`,
	ink: Z,
	emotion: `padding:0 ${el(12)};border:0;border-radius:0;background:${Z};color:${ol};font-weight:600;letter-spacing:.12em;text-shadow:none;`,
	avatar: `filter:${tl(ol, 2)} ${tl(cl, 1.5)};`,
	badge: `content:"";position:absolute;right:${el(-2)};bottom:${el(-3)};width:${el(8)};height:${el(8)};background:${Z};box-shadow:0 0 0 ${el(1.5)} ${ol};`,
	placeholder: `background:${ol};color:${cl};`,
	placeholderSvg: `fill:none;stroke:${cl};stroke-width:1.4;`,
	track: `height:${el(4)};border:0;border-radius:0;background:rgba(75,90,98,.35);`,
	fill: `background:${Z} !important;border-radius:0;`,
	value: "font-weight:600;"
});
Object.freeze([
	"#14181b",
	ol,
	Z,
	ol,
	"#7f8c93",
	"#e6eef2",
	"#9fb3be",
	"rgba(61,69,75,.9)"
]);
var Vl = Object.freeze({
	mention: "#8fb4c6",
	ink: Z,
	card: `background:${ol};border:0;border-radius:0;box-shadow:inset 0 1px 0 ${ll},0 4px 14px rgba(0,0,0,.5);padding-left:17px;`,
	before: `left:0;top:0;bottom:0;width:4px;background:${Z};`,
	after: `inset:0;background:linear-gradient(${fl},${fl}) 0 0/100% 1px no-repeat;`,
	icon: `background:#1a2024;border-radius:0;box-shadow:inset 0 0 0 1px ${ll};color:${Z};`,
	desc: `color:${dl};opacity:1;`
}), Hl = Object.freeze({
	nameAlign: "left",
	nameFont: hl,
	textFont: hl,
	thoughtFont: hl,
	narrationFont: hl,
	nameColor: ol,
	textColor: Z,
	thoughtColor: "#8fb4c6",
	narrationColor: "#9aa8b0"
});
Object.freeze({
	accent: Z,
	font: hl,
	vars: Object.freeze({
		veil: "rgba(16,18,20,.9)",
		rule: Z,
		ink: Z,
		halo: "0 1px 2px rgba(0,0,0,.95)",
		"title-halo": `0 2px 0 ${fl}`,
		wipe: "rgba(16,18,20,.95)",
		lose: "#d24a54",
		escape: "#7f8c93"
	}),
	mark: `width:22px;height:10px;align-self:center;font-size:0;background:${Z};-webkit-mask:${Tl} center/contain no-repeat;mask:${Tl} center/contain no-repeat;`,
	title: "font-style:normal;font-weight:600;letter-spacing:.2em;text-indent:.2em;",
	veil: "background:rgba(14,22,28,.35);"
});
var Ul = (e) => [`${e} .igs-fx-title-main{text-shadow:2px 3px 0 ${fl},0 2px 8px rgba(0,0,0,.95);}`, `${e}::after{width:22px;height:10px;background:${Z};-webkit-mask:${Tl} center/contain no-repeat;mask:${Tl} center/contain no-repeat;}`];
Object.freeze({
	tone: "dark",
	veil: "#121416",
	ink: Z,
	narr: "#9aa8b0",
	thought: "#8fb4c6",
	sub: "#7f8c93",
	line: "#2f383e",
	plate: "#1c2226"
}), Object.freeze({
	ring: `inset 0 0 0 1px ${ll}`,
	r: 0,
	name: { plate: {
		r: 0,
		bg: Z,
		px: 6
	} },
	row: {
		line: "fade",
		c: "#2f383e",
		m: {
			svg: El(ll),
			w: 8,
			h: 8
		},
		gap: 8
	},
	scene: {
		line: "fade",
		c: "#2f383e",
		m: {
			svg: El(Z),
			w: 8,
			h: 8
		}
	},
	chip: {
		r: 0,
		bg: ul,
		ink: Z
	}
});
var Wl = (e, t) => `--igs-cw-mask:${e};--igs-cw-anim:${t};--igs-cw-origin:50% 50%;`, Gl = "igs-cw-tap-breath 2.4s ease-in-out infinite", Kl = `${nl}:has(.igs-text[data-igs-wait])`, ql = [
	`${nl}{--igs-cw-color:${Z};}`,
	`${al(2)}{--igs-cw-color:${fl};}`,
	`${al(3)}{--igs-cw-color:${cl};}`,
	`${Kl}{${Wl(Cl, Gl)}}`,
	`${al(3)}:has(.igs-text[data-igs-wait]){${Wl(wl, "igs-hw-still 1s linear infinite")}}`,
	`${Kl} .igs-text::after{width:1.7em;}`,
	"@keyframes igs-hw-still{from,to{opacity:1;}}"
].join("\n"), Jl = {
	id: Qc,
	titleCard: { css: [...Ul(w(Qc))].join("\n") },
	name: "无影灯",
	desc: "冷白无影灯下的病房监护屏，等待符号是一段心电波，恐惧越深越冷越暗。",
	tone: "dark",
	palette: {
		bg: "#14181b",
		fg: "#dfe8ea",
		bar: "#0f1214",
		stage: ["#1d2428", "#090c0e"],
		logBg: "#111518",
		accent: "#5f8fa3",
		accentFg: "#f2f7f8",
		nameBg: "#24323a",
		nameFg: "#dfe8ea"
	},
	logReader: {
		ring: "inset 0 0 0 1px #3d454b",
		radius: 0,
		plate: "#1c2226",
		chip: {
			radius: 0,
			bg: "#26323a",
			ink: "#dce8ee"
		}
	},
	typography: { ...Hl },
	waitMark: C("diamond", "#cfe0e6"),
	dialogCss: [Nl, Il].join("\n"),
	choiceCss: Rl,
	hud: Bl,
	item: Vl,
	extraCss: ql,
	dread: 1
}, Yl = "horror-psych", Xl = [
	0,
	1,
	2,
	3
], Zl = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`, Ql = (e) => `calc(${e}px * var(--igs-hud-scale,1))`, $l = (e, t) => `drop-shadow(${t}px 0 0 ${e}) drop-shadow(-${t}px 0 0 ${e}) drop-shadow(0 ${t}px 0 ${e}) drop-shadow(0 -${t}px 0 ${e})`, eu = (e) => `__ROOT__[data-igs-dialog-skin="${e}"]`, tu = (e) => `__ROOT__ .igs-dialog[data-igs-dialog-skin="${e}"]`, nu = (e, t) => `__ROOT__[data-igs-dread="${t}"] .igs-dialog[data-igs-dialog-skin="${e}"]`, ru = (e, t) => `__ROOT__[data-igs-dialog-skin="${e}"][data-igs-dread="${t}"]`, iu = (e) => Zl(`<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 ${e} 0 0 0 -.1"/></filter><rect width="140" height="140" filter="url(#n)"/></svg>`), au = (e, t) => [`${t.map((t) => `${e.replace("__ROOT__", "__ROOT__[data-igs-paused]")}${t}`).join(",")}{animation-play-state:paused;}`, `@media (prefers-reduced-motion: reduce){${t.map((t) => `${e}${t}`).join(",")}{animation:none !important;}}`], ou = (e) => () => (e = e * 16807 % 0x7fffffff) / 0x7fffffff, Q = (e) => +e.toFixed(1), su = Zl("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M12 2.5C15.5 8 18.5 11.6 18.5 15.4A6.5 6.5 0 0 1 5.5 15.4C5.5 11.6 8.5 8 12 2.5Z\"/></svg>"), cu = "#f4a3c0", lu = "#e0779d", uu = "#c7b4f0", du = "#9fdcc8", fu = "#fffafc", pu = "#6b4a5c", mu = "#b3161b", hu = "M0 7C-7 2-10-2-10-5.5A5 5 0 0 1 0-8A5 5 0 0 1 10-5.5C10-2 7 2 0 7Z", gu = "M0-9C.6-3.2 3.2-.6 9 0C3.2.6.6 3.2 0 9C-.6 3.2-3.2.6-9 0C-3.2-.6-.6-3.2 0-9Z", _u = "M-11 0Q0-14 11 0Q0 14-11 0Z", vu = ({ style: e, sclera: t, iris: n, width: r = 1.3 }) => e === "line" ? `<g fill="none" stroke-width="${r}" stroke-linecap="round" vector-effect="non-scaling-stroke"><path d="${_u}" stroke="${t}" vector-effect="non-scaling-stroke"/><circle r="5" stroke="${n}" vector-effect="non-scaling-stroke"/><path d="M-6-6.4L-8.2-10.2M0-7.4V-11.8M6-6.4L8.2-10.2" stroke="${t}" vector-effect="non-scaling-stroke"/></g><circle r="1.9" fill="${n}"/>` : `<path d="${_u}" fill="${t}"/><circle r="5" fill="${n}"/><circle r="2" fill="#000"/>`, yu = 0, bu = (e, t) => {
	let n = `k${yu++}`, r = (e) => +e.toFixed(3);
	return `<animateTransform id="${n}" attributeName="transform" type="scale" values="1 1;1 .06;1 1;1 1" keyTimes="0;.378;.733;1" dur="${r(e * .045)}s" begin="${r(t + e * .955)}s;${n}.end+${r(e * .955)}s"/>`;
}, xu = (e, t, n) => `<g transform="translate(${Q(e.x)} ${Q(e.y)}) scale(${Q(e.k)})" opacity="${Q(e.opacity)}"><g>${n ? bu(Q(5 + t() * 8), Q(t() * 7)) : ""}${vu(e)}</g></g>`, Su = [320, 420], Cu = (e, [t, n]) => {
	let r = ou(e), i = [], a = (e) => Math.min(Math.abs(e), n - Math.abs(e));
	for (let [e, o, s, c] of [
		[
			88,
			66,
			80,
			.18
		],
		[
			46,
			30,
			160,
			.3
		],
		[
			24,
			16,
			70,
			.34
		]
	]) for (let l = 0; l < s; l++) {
		let s = r() * t, l = r() * n, u = Math.min(e, s - 4, t - 24 - s);
		for (let e of i) {
			let t = Math.hypot(e.x - s, a(e.y - l));
			if (u = Math.min(u, t - e.r * (1 - c)), u < o) break;
		}
		u >= o && i.push({
			x: s,
			y: l,
			r: u
		});
	}
	return i;
}, wu = [
	"#7e2a2e",
	"#5a1d21",
	"#9a3438",
	"#4a2a2c"
], Tu = ({ x: e, y: t, r: n }, r, i) => {
	let a = r() * Math.PI * 2, o = n * (.08 + r() * .2), s = Q(Math.cos(a) * o), c = Q(Math.sin(a) * o), l = Q(.18 + r() * .3), u = wu[Math.floor(r() * wu.length)];
	return `<g transform="translate(${Q(e)} ${Q(t)})" opacity="${l}"><g>${i ? bu(Q(9 + r() * 9), Q(r() * 16)) : ""}<circle r="${Q(n)}" fill="#efe9e8"/><circle cx="${s}" cy="${c}" r="${Q(n * .5)}" fill="${u}"/><circle cx="${s}" cy="${c}" r="${Q(n * .22)}" fill="#0b0b0d"/></g></g>`;
}, Eu = (e) => {
	let t = ou(77), [n, r] = Su;
	return [Zl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${r}">${Cu(61, Su).map((n) => {
		let i = [
			n,
			...n.y - n.r < 0 ? [{
				...n,
				y: n.y + r
			}] : [],
			...n.y + n.r > r ? [{
				...n,
				y: n.y - r
			}] : []
		], a = t();
		return i.map((t) => Tu(t, ou(Math.floor(a * 1e9)), e)).join("");
	}).join("")}</svg>`)];
}, Du = Object.freeze({
	corner: [
		[
			"heart",
			104,
			50,
			1.4,
			cu
		],
		[
			"heart",
			128,
			26,
			.85,
			uu
		],
		[
			"star",
			78,
			72,
			.9,
			du
		],
		[
			"star",
			126,
			70,
			.6,
			cu
		],
		[
			"heart",
			58,
			80,
			.6,
			du
		],
		[
			"star",
			132,
			6,
			.5,
			uu
		]
	],
	top: [
		[
			"star",
			14,
			16,
			.7,
			uu
		],
		[
			"heart",
			40,
			12,
			.7,
			cu
		],
		[
			"star",
			64,
			20,
			.5,
			du
		]
	]
}), Ou = {
	[cu]: "#c9bcc1",
	[uu]: "#b7b2bf",
	[du]: "#b4bfbb"
}, ku = (e, t, n, r) => {
	let i = ou(31 + n * 7 + e.length);
	return Zl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${t}">${Du[e].map(([t, a, o, s, c], l) => {
		let u = n >= 2 ? Ou[c] ?? c : c;
		return n === 1 && e === "corner" && l === 1 || n === 2 && l % 3 == 1 ? xu({
			x: a,
			y: o,
			k: s * 1.05,
			opacity: 1,
			style: "solid",
			sclera: u,
			iris: pu
		}, i, r) : `<g transform="translate(${a} ${o}) scale(${s})${n === 2 && t === "heart" ? " rotate(180)" : ""}"><path d="${t === "heart" ? hu : gu}" fill="${u}"/></g>`;
	}).join("")}</svg>`);
}, Au = Xl.map((e) => [!0, !1].map((t) => e === 3 ? Eu(t) : [ku("corner", "0 0 150 92", e, t), ku("top", "0 0 80 32", e, t)])), ju = (e, t = !0) => `background-image:${Au[e][+!t].join(",")};`, Mu = (e) => `${ju(e)}background-repeat:no-repeat;${e === 3 ? `background-repeat:repeat-y;inset:0 0 0 auto;width:${Su[0]}px;background-position:0 0;background-size:${Su[0]}px ${Su[1]}px;-webkit-mask:radial-gradient(ellipse 100% 120% at 100% 100%,#000 40%,transparent 95%);mask:radial-gradient(ellipse 100% 120% at 100% 100%,#000 40%,transparent 95%);animation:igs-hp-rise 30s steps(${Su[1]},end) infinite;` : "background-position:right 14px bottom 8px,right 26px top 10px;background-size:150px 92px,80px 32px;"}`, Nu = (e) => `radial-gradient(circle,${e} 0 1.6px,transparent 2.1px) 0 0/18px 18px`, Pu = Zl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -10 22 19"><path d="${hu}" fill="#fff"/></svg>`), Fu = Zl("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-12 -8 24 16\"><path d=\"M-11 0Q0-11 11 0Q0 11-11 0Z\" fill=\"#fff\"/><circle r=\"4\" fill=\"#3a2e30\"/></svg>"), Iu = (e, t = 17, n = 15) => `background:${e} left 18px center/${t}px ${n}px no-repeat,${lu};`, Lu = Zl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${"<path fill-rule='evenodd' d='M1.8 12C5 6.8 8.4 5 12 5S19 6.8 22.2 12C19 17.2 15.6 19 12 19S5 17.2 1.8 12ZM12 8.4A3.6 3.6 0 1 0 12 15.6A3.6 3.6 0 1 0 12 8.4Z'/><circle cx='12' cy='12' r='1.8'/>".replace(/'/g, "\"")}</svg>`), Ru = Zl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -10 22 19"><path d="${hu}"/></svg>`), zu = eu(Yl), Bu = tu(Yl), $ = (e) => nu(Yl, e), Vu = [
	v(Yl, {
		height: 200,
		text: {
			top: 30,
			speakerTop: 44,
			right: 150,
			bottom: 28,
			left: 40
		},
		rise: 18,
		frameCss: `isolation:isolate;background:${Nu("rgba(244,163,192,.22)")},linear-gradient(${fu},#fbf1fa);border:3px solid ${cu};border-radius:24px;box-shadow:0 6px 0 rgba(224,119,157,.28),0 12px 26px rgba(80,40,60,.2);-webkit-backdrop-filter:none;backdrop-filter:none;transition:border-radius .6s,border-color .6s,filter .8s;`,
		speakerCss: `left:30px;top:-20px;width:max-content;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 60px);height:38px;line-height:38px;padding:0 20px 0 44px;${Iu(Pu)}border:0;border-radius:999px;box-shadow:0 0 0 3px ${fu},0 3px 0 3px rgba(224,119,157,.3);font-size:21px;font-weight:400;letter-spacing:.1em;text-shadow:none;transition:transform .6s;`,
		textCss: "letter-spacing:.04em;"
	}),
	c(`${Bu}::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;border-radius:inherit;will-change:transform;${Mu(0)}}`),
	`${Bu}::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;opacity:0;}`,
	`${$(1)}{filter:saturate(.82);border-radius:24px 24px 24px 19px;}`,
	c(`${$(1)}::before{${Mu(1)}}`),
	`${$(1)} .igs-speaker{transform:translate(2px,1px) rotate(-.6deg);}`,
	`${$(2)}{filter:saturate(.28) contrast(1.04);border-radius:24px 3px 24px 6px;border-color:#c9bcc1;}`,
	c(`${$(2)}::before{${Mu(2)}}`),
	`${$(2)} .igs-speaker{transform:translate(5px,3px) rotate(-2.5deg);}`,
	`${$(2)} .igs-text{animation:igs-hp-slip 11s steps(1,end) infinite;}`,
	`${$(2)}::after{background:#111;animation:igs-hp-flicker 9s steps(1,end) infinite;}`,
	`${$(3)}{filter:none;background:${iu(.2)},rgba(11,11,13,.84);border-color:transparent;border-radius:4px 24px 0 18px;box-shadow:0 12px 30px rgba(0,0,0,.45);}`,
	c(`${$(3)}::before{${Mu(3)}}`),
	c(`${$(3)} .igs-speaker{padding:0 22px 0 46px;background:${Fu} left 18px center/20px 14px no-repeat,${mu};box-shadow:-7px 5px 0 rgba(179,22,27,.38),9px -4px 0 rgba(236,232,232,.12);text-shadow:2px 0 rgba(0,220,255,.45),-2px 0 rgba(255,30,60,.7);}`),
	`${$(3)} .igs-speaker{color:#f2f2f2 !important;transform:translate(-8px,6px) skewX(-10deg);animation:igs-hp-tag-tear 3.8s steps(1,end) infinite;}`,
	"@keyframes igs-hp-tag-tear{0%,84%{transform:translate(-8px,6px) skewX(-10deg);clip-path:none;}85%{transform:translate(-1px,6px) skewX(-10deg);clip-path:inset(0 0 52% 0);}87%{transform:translate(-16px,6px) skewX(-14deg);clip-path:inset(48% 0 0 0);}89%{transform:translate(-5px,4px) skewX(-6deg);clip-path:inset(20% 0 30% 0);}91%,100%{transform:translate(-8px,6px) skewX(-10deg);clip-path:none;}}",
	`${$(3)} .igs-text{animation:igs-hp-slip-hard 4.5s steps(1,end) infinite;}`,
	`${$(3)} .igs-text,${$(3)} .igs-text *{color:#ece8e8 !important;text-shadow:0 0 6px #0b0b0d,0 1px 2px #000;}`,
	c(`${$(3)}::after{inset:-3px;opacity:1;border:2px solid ${mu};border-bottom:0;-webkit-mask:linear-gradient(#000 20%,transparent 85%);mask:linear-gradient(#000 20%,transparent 85%);}`),
	c(`${$(3)}{padding-right:240px;}`),
	`@keyframes igs-hp-rise{to{background-position:0 -${Su[1]}px;}}`,
	"@keyframes igs-hp-slip{0%,93%{transform:none;text-shadow:none;}93.4%{transform:translateX(3px);text-shadow:-2px 0 rgba(200,30,40,.55),2px 0 rgba(30,140,170,.45);}94.4%{transform:translateX(-2px) skewX(-4deg);}95.2%,100%{transform:none;text-shadow:none;}}",
	"@keyframes igs-hp-slip-hard{0%{transform:translateX(-6px);text-shadow:none;}70%{transform:translate(4px,1px) skewX(-6deg);text-shadow:-3px 0 rgba(220,20,30,.8),3px 0 rgba(20,160,190,.6);}76%{transform:translateX(-10px);}82%,100%{transform:translateX(-6px);text-shadow:none;}}",
	"@keyframes igs-hp-flicker{0%,88%{opacity:0;}88.6%{opacity:.18;}89.2%{opacity:0;}90%{opacity:.1;}90.6%,100%{opacity:0;}}",
	...au(Bu, [
		" .igs-text",
		" .igs-speaker",
		"::before",
		"::after"
	]),
	...[
		1,
		2,
		3
	].map((e) => `${$(e).replace("__ROOT__", "__ROOT__[data-igs-paused]")}::before{${ju(e, !1)}}`),
	`@media (prefers-reduced-motion: reduce){${[
		1,
		2,
		3
	].map((e) => `${$(e)}::before{${ju(e, !1)}}`).join("")}}`,
	`@container stgal-stage (max-width:640px){${c(`${Bu},${Bu}[data-igs-has-speaker="1"]{padding-left:24px;padding-right:22px;}${Bu} .igs-speaker{left:16px;max-width:calc(100% - 32px);}${Xl.map((e) => `${$(e)}::before{background-size:${e === 3 ? `${Su[0]}px ${Su[1]}px` : "96px 59px,52px 21px"};}`).join("")}${$(3)}{padding-right:22px;}${$(3)}::before{width:240px;background-size:240px 265px;}`)}}`
].join("\n"), Hu = `${zu} .igs-option-bubble`, Uu = (e) => `${ru(Yl, e)} .igs-option-bubble`, Wu = [
	`${Hu}{box-sizing:border-box;min-height:44px;padding:10px 46px;border:0;border-radius:999px;background:${fu};box-shadow:inset 0 0 0 2.5px ${cu},0 4px 0 rgba(224,119,157,.25);color:${pu};letter-spacing:.08em;text-shadow:none;transition:background .15s,color .15s;}`,
	`${Hu}::before{content:"";position:absolute;left:20px;top:50%;width:14px;height:12px;margin-top:-6px;background:#fff;-webkit-mask:${Ru} center/contain no-repeat;mask:${Ru} center/contain no-repeat;opacity:0;transform:scale(.5);transition:opacity .15s,transform .2s;}`,
	`${Hu}:hover{background:${cu};color:#fff;}`,
	`${Hu}:hover::before{opacity:1;transform:scale(1);}`,
	`${Hu}:active{transform:translateY(1px);}`,
	`${Uu(2)}{filter:saturate(.3);border-radius:999px 4px 999px 999px;}`,
	`${Uu(3)}{background:rgba(11,11,13,.86);box-shadow:inset 0 0 0 1.5px #000,0 0 0 1px rgba(0,0,0,.6);border-radius:2px;color:#ece8e8;}`,
	`${Uu(3)}::before{-webkit-mask-image:${Lu};mask-image:${Lu};width:16px;height:16px;margin-top:-8px;background:${mu};}`,
	`${Uu(3)}:hover{background:${mu};color:#fff;}`,
	`${Uu(3)}:hover::before{background:#fff;}`
].join("\n"), Gu = (e) => `background:rgba(255,250,252,${e});border:0;border-radius:${Ql(14)};box-shadow:inset 0 0 0 ${Ql(2)} ${cu},0 ${Ql(3)} 0 rgba(224,119,157,.22);`, Ku = Object.freeze({
	neutral: "#c9b3bf",
	panel: Gu(".95"),
	toast: `${Gu(".96")}color:${pu};text-shadow:none;`,
	ink: pu,
	emotion: `padding:0 ${Ql(12)};border:0;border-radius:999px;background:${lu};box-shadow:0 0 0 ${Ql(2)} ${fu};color:#fff;letter-spacing:.1em;text-shadow:none;`,
	avatar: `filter:${$l(fu, 2)} ${$l(cu, 1.5)};`,
	badge: `content:"";position:absolute;right:${Ql(-3)};bottom:${Ql(-3)};width:${Ql(11)};height:${Ql(10)};background:${lu};-webkit-mask:${Ru} center/contain no-repeat;mask:${Ru} center/contain no-repeat;`,
	placeholder: `background:linear-gradient(180deg,${fu},#f3e3f6);color:${lu};`,
	placeholderSvg: `fill:none;stroke:${lu};stroke-width:1.3;`,
	track: `height:${Ql(6)};border:0;border-radius:999px;background:rgba(199,180,240,.3);`,
	fill: `background:color-mix(in srgb,var(--igs-hud-fill-color) 85%,${cu}) !important;border-radius:999px;`,
	value: "font-weight:400;"
}), qu = w(Yl), Ju = {
	id: Yl,
	titleCard: { css: [
		`${qu}{${Xe}border:2px solid rgba(224,119,157,.55);border-radius:16px;background:rgba(255,250,252,.95);box-shadow:0 4px 0 rgba(224,119,157,.35);}`,
		`${qu}::before{display:none;}`,
		`${qu}::after{display:block;content:"";width:15px;height:13px;background:#e0779d;${h(Ru)}}`
	].join("\n") },
	name: "褪色病历",
	desc: "粉嫩可爱的波点病历卡，恐惧加深后颜色褪去、爱心倒转，角落冒出一团眼睛。",
	tone: "light",
	palette: {
		bg: "#fff4f8",
		fg: "#6b4a5c",
		bar: "#fbe3ec",
		stage: ["#fdeef4", "#f1d3df"],
		logBg: "#fff8fb",
		accent: "#e0779d",
		accentFg: "#ffffff",
		nameBg: "#e0779d",
		nameFg: "#ffffff"
	},
	logReader: {
		ring: "inset 0 0 0 1px #b9a3bd",
		radius: 0,
		plate: "#f4e4ec",
		chip: {
			radius: 0,
			bg: "#eadbe6",
			ink: "#7a5fb0"
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: Me,
		textFont: Te,
		thoughtFont: Te,
		narrationFont: Te,
		nameColor: "#ffffff",
		textColor: "#6b4a5c",
		thoughtColor: "#8c72c4",
		narrationColor: "#8f7a86"
	},
	waitMark: C("ribbon", "#e0779d", "tap-hop"),
	dialogCss: Vu,
	choiceCss: Wu,
	hud: Ku,
	item: {
		mention: "#c0306a",
		ink: "#6b4a5c",
		card: "background:radial-gradient(circle,#f9dbe6 0 1.6px,transparent 2.1px) 0 0/18px 18px,#fffafc;border:2px solid #f4a3c0;border-radius:14px;box-shadow:0 3px 0 rgba(224,119,157,.4);",
		before: `right:9px;top:6px;width:13px;height:12px;background:var(--igs-item-mark);${h(Ru)}`,
		after: `left:7px;bottom:5px;width:6px;height:7px;background:#b3161b;${h(su)}`,
		icon: "background:repeating-linear-gradient(135deg,#fbe1ea 0 4px,#f7cddb 4px 8px);border-radius:10px;box-shadow:inset 0 0 0 1.5px #f4a3c0;color:#e0779d;",
		desc: "color:#80606f;opacity:1;"
	},
	dread: 1
}, Yu = "western-classic", Xu = (e) => de(Yu, e), Zu = re(Yu, {
	dialog: {
		height: 184,
		left: 110,
		right: 110,
		slice: [110, 110]
	},
	text: {
		top: 24,
		speakerTop: 34,
		right: 44,
		bottom: 20,
		left: 44
	},
	plate: {
		height: 52,
		left: 50,
		right: 50,
		slice: [65, 65],
		x: 60,
		rise: 22,
		lineHeight: 44,
		padding: "0 42px",
		minWidth: 150
	},
	nameCss: "font-size:15px;font-weight:600;letter-spacing:.22em;text-indent:.22em;text-shadow:0 1px 0 rgba(255,236,190,.42);",
	textCss: "letter-spacing:.06em;text-shadow:0 1px 2px rgba(0,0,0,.75),0 0 4px rgba(20,22,14,.6);"
}, {
	dialog: Xu("dialog.png"),
	name: Xu("name.png")
}), Qu = {
	id: Yu,
	name: "西欧古典",
	desc: "墨绿油画框镶金色卷草，羊皮纸名牌，像一页古典小说插画。",
	tone: "dark",
	palette: {
		bg: "#2a2d21",
		fg: "#f2e5c4",
		bar: "#2e2218",
		stage: ["#3b3b2a", "#1f2018"],
		logBg: "#23241b",
		accent: "#b8903f",
		accentFg: "#2e2218",
		nameBg: "#cdb88a",
		nameFg: "#2e2218"
	},
	logReader: {
		ring: "inset 0 0 0 1px #b8903f, 0 0 0 3px #121212, 0 0 0 4px #46433a",
		plate: "#24221e",
		chip: {
			radius: 2,
			ink: "#d9b061"
		}
	},
	typography: {
		nameAlign: "center",
		nameFont: Le,
		textFont: y,
		thoughtFont: y,
		narrationFont: y,
		nameColor: "#2e2218",
		textColor: "#f2e5c4",
		thoughtColor: "#c9b98f",
		narrationColor: "#ddd3b8"
	},
	waitMark: C("fleuron", "#e2bd6b"),
	dialogCss: Zu,
	choiceCss: xe(Yu, {
		source: 62,
		slice: [
			20,
			40,
			22,
			40
		],
		height: 48,
		padding: "0 40px",
		css: "color:#eadfbf;letter-spacing:.1em;text-shadow:0 1px 2px rgba(0,0,0,.55);",
		hover: "color:#fff0c4;",
		active: "color:#fff0c4;"
	}, [
		Xu("choice.png"),
		Xu("choice-hover.png"),
		Xu("choice-active.png")
	]),
	hud: {
		neutral: "#cdbd92",
		panel: `background:linear-gradient(180deg,rgba(63,67,50,.95),rgba(42,45,33,.95));border:1px solid #b8903f;border-radius:${g(5)};box-shadow:inset 0 0 0 2px rgba(38,31,23,.92),inset 0 0 0 3px rgba(255,214,128,.26),0 3px 10px rgba(0,0,0,.35);`,
		ink: "#eadfbf",
		emotion: `padding:${g(1)} ${g(16)};border:1px solid #8a6a32;border-radius:${g(3)};background:linear-gradient(180deg,#e6d7b3,#c9b386);color:#2e2218;font-weight:600;letter-spacing:.12em;position:relative;`,
		emotionBefore: `content:"";position:absolute;left:${g(5)};top:50%;width:${g(4)};height:${g(4)};margin-top:${g(-2)};background:#8a6a32;transform:rotate(45deg);`,
		emotionAfter: `content:"";position:absolute;right:${g(5)};top:50%;width:${g(4)};height:${g(4)};margin-top:${g(-2)};background:#8a6a32;transform:rotate(45deg);`,
		avatar: `filter:${_("#d9b061", 1.5)} ${_("#2a241a", 1)} ${_("#b8903f", 1)};`,
		placeholder: "background:radial-gradient(circle at 50% 35%,#4e5340,#2c2f22);color:#d9b061;",
		placeholderSvg: "stroke:#d9b061;stroke-width:1.4;",
		track: `height:${g(6)};border:1px solid #b8903f;border-radius:${g(3)};background:rgba(0,0,0,.42);`,
		fill: `background:linear-gradient(180deg,rgba(255,240,200,.4),transparent 60%),${m(90, "#d9b061")} !important;border-radius:${g(3)};`
	},
	item: {
		mention: "#f0cd78",
		ink: "#eadfbf",
		card: "background:#333726;border:1px solid #b8903f;border-radius:5px;box-shadow:inset 0 0 0 2px #262017,inset 0 0 0 3px #7a6232,0 3px 10px rgba(0,0,0,.35);padding:9px 15px 9px 14px;",
		before: "left:4px;top:7px;bottom:7px;width:2px;",
		after: "inset:0;background:linear-gradient(#d9b061,#d9b061) 5px 5px/5px 5px no-repeat,linear-gradient(#d9b061,#d9b061) calc(100% - 5px) 5px/5px 5px no-repeat,linear-gradient(#d9b061,#d9b061) 5px calc(100% - 5px)/5px 5px no-repeat,linear-gradient(#d9b061,#d9b061) calc(100% - 5px) calc(100% - 5px)/5px 5px no-repeat;",
		icon: "background:radial-gradient(circle at 50% 35%,#4e5340,#2c2f22);border-radius:4px;box-shadow:inset 0 0 0 1px #b8903f;color:#d9b061;"
	},
	extraCss: he(Yu, {
		paper: "#3b3b2a",
		edge: "#b8903f",
		plate: "#cdb88a",
		choice: "#3c3929",
		hover: "#484827",
		active: "#3d3a28"
	})
}, $u = "retro-japanese", ed = (e) => de($u, e), td = {
	dialog: ed("dialog.png"),
	dialogCompact: ed("dialog-compact.png"),
	name: ed("name.png")
}, nd = re($u, {
	dialog: {
		height: 212,
		left: 180,
		right: 171,
		slice: [200, 190]
	},
	text: {
		top: 44,
		speakerTop: 48,
		right: 150,
		bottom: 30,
		left: 176
	},
	plate: {
		height: 42,
		left: 21,
		right: 21,
		slice: [20, 20],
		x: 168,
		rise: 14,
		lineHeight: 42,
		padding: "0 36px",
		minWidth: 150
	},
	nameCss: "font-size:16px;font-weight:600;letter-spacing:.24em;text-indent:.24em;text-shadow:0 1px 0 rgba(30,18,12,.7);",
	textCss: `letter-spacing:.06em;${l("#f5ead3")}`
}, td, { mobilePlate: 1 }), rd = re($u, {
	dialog: {
		height: 188,
		nine: {
			asset: "dialogCompact",
			slice: [
				138,
				209,
				71,
				120
			],
			width: [
				69,
				104.5,
				35.5,
				60
			],
			outset: [
				40,
				0,
				10.5,
				0
			]
		}
	},
	text: {
		top: 26,
		speakerTop: 32,
		right: 26,
		bottom: 24,
		left: 24
	},
	plate: {
		height: 34,
		left: 17,
		right: 17,
		slice: [20, 20],
		x: 16,
		rise: 15,
		lineHeight: 34,
		padding: "0 26px",
		minWidth: 112
	},
	nameCss: "font-size:14px;font-weight:600;letter-spacing:.2em;text-indent:.2em;text-shadow:0 1px 0 rgba(30,18,12,.7);",
	textCss: `letter-spacing:.04em;${l("#f5ead3")}`
}, td, { mobilePlate: 1 }), id = w($u), ad = {
	id: $u,
	titleCard: { css: [...Qe($u, "background:#f3e7cf;border:2px solid #6b4a36;border-radius:3px;box-shadow:inset 0 0 0 3px #f3e7cf,inset 0 0 0 4px #b98c5d,0 2px 6px rgba(0,0,0,.28);color:#4a3527;"), `${id} .stgal-title-sub{color:#8e2c2c;}`].join("\n") },
	name: "复古日式",
	desc: "和纸色信笺两侧开着花簇，木色名牌与朱红笔触三角，大正浪漫的旧书信。",
	tone: "light",
	palette: {
		bg: "#f1e6d2",
		fg: "#2f2119",
		bar: "#e6d6ba",
		stage: ["#f1e6d2", "#dcc7a5"],
		logBg: "#f5ecdc",
		accent: "#8e2c2c",
		accentFg: "#f8eedc",
		nameBg: "#69493e",
		nameFg: "#f6e6c4"
	},
	logReader: {
		ring: "inset 0 0 0 1px #8a6a50, 0 0 0 3px #f1e6d2, 0 0 0 4px #c9b595",
		radius: 3,
		plate: "#e6d9c0",
		chip: {
			radius: 2,
			bg: "#efe2c8",
			ink: "#b8432f"
		}
	},
	typography: {
		nameAlign: "center",
		nameFont: S,
		textFont: x,
		thoughtFont: x,
		narrationFont: x,
		nameColor: "#f6e6c4",
		textColor: "#2f2119",
		thoughtColor: "#2f6e58",
		narrationColor: "#6b5645"
	},
	waitMark: C("triangle-brush", "#c23a24"),
	dialogCss: `${nd}\n@container stgal-stage (max-width:640px){\n${rd}\n}`,
	choiceCss: xe($u, {
		source: 64,
		slice: [
			20,
			96,
			24,
			40
		],
		height: 52,
		padding: "0 64px 6px 48px",
		css: "color:#4a3527;letter-spacing:.14em;",
		hover: "color:#f6e7c8;",
		active: "color:#f6e7c8;"
	}, [
		ed("choice.png"),
		ed("choice-hover.png"),
		ed("choice-active.png")
	]),
	hud: {
		neutral: "#8c7a66",
		panel: `background:#f3e7cf;border:2px solid #6b4a36;border-radius:${g(3)};box-shadow:inset 0 0 0 ${g(3)} #f3e7cf,inset 0 0 0 ${g(4)} #b98c5d,0 2px 6px rgba(0,0,0,.28);`,
		ink: "#4a3527",
		emotion: `min-height:${g(22)};padding:0 ${g(16)};border:0;border-radius:0;border-image:url("${ed("tag.png")}") 0 20 fill / 0 ${g(11)} stretch;background:transparent;color:#f6e6c4;line-height:${g(22)};letter-spacing:.16em;`,
		avatar: `filter:${_("#c9a063", 2)} ${_("#4a3527", 1.5)};`,
		badge: `content:"";position:absolute;right:${g(-4)};bottom:${g(-4)};width:${g(12)};height:${g(12)};border-radius:50%;background:radial-gradient(circle,#f0c64a 0 28%,#2f6e58 30% 100%);box-shadow:0 0 0 1.5px #4a3527;`,
		placeholder: "background:radial-gradient(circle at 50% 38%,#f6ecd6,#e2cfa9);box-shadow:inset 0 0 0 2px #b98c5d;color:#6b4a36;",
		placeholderSvg: "fill:#6b4a36;stroke:#6b4a36;",
		track: `height:${g(7)};border:1px solid #6b4a36;border-radius:0;background:#e2d3b5;`,
		fill: `background:linear-gradient(180deg,rgba(255,255,255,.22) 0 40%,transparent 40%),${m(90, "#7a4e33")} !important;border-radius:0;`
	},
	item: {
		mention: "#a63a2a",
		ink: "#4a3527",
		card: "background:#f3e7cf;border:2px solid #6b4a36;border-radius:3px;box-shadow:inset 0 0 0 3px #f3e7cf,inset 0 0 0 4px #b98c5d,0 2px 6px rgba(0,0,0,.28);padding:10px 16px 10px 14px;",
		before: "right:8px;top:7px;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle,var(--igs-item-mark) 0 28%,#2f6e58 30% 100%);box-shadow:0 0 0 1.5px #4a3527;",
		icon: "background:radial-gradient(circle at 50% 38%,#f6ecd6,#e2cfa9);border-radius:3px;box-shadow:inset 0 0 0 2px #b98c5d;color:#6b4a36;",
		desc: "color:#6f5846;opacity:1;"
	},
	extraCss: he($u, {
		paper: "#f2e4d0",
		edge: "#6b4a36",
		plate: "#69493e",
		choice: "#dbc2a6",
		hover: "#735241",
		active: "#635b3b",
		tag: "#69493e"
	})
}, od = "adventure-journey", sd = (e) => de(od, e), cd = re(od, {
	dialog: {
		height: 170,
		left: 48,
		right: 48,
		slice: [48, 48]
	},
	text: {
		top: 26,
		speakerTop: 34,
		right: 44,
		bottom: 20,
		left: 44
	},
	plate: {
		height: 50,
		left: 41,
		right: 41,
		slice: [56, 56],
		x: 34,
		rise: 26,
		lineHeight: 50,
		padding: "0 50px",
		minWidth: 176
	},
	nameCss: "font-size:16px;font-weight:600;letter-spacing:.2em;text-indent:.2em;text-shadow:0 1px 0 rgba(20,12,6,.75);",
	textCss: `letter-spacing:.05em;${l("#e6dccb")}`
}, {
	dialog: sd("dialog.png"),
	name: sd("name.png")
}), ld = w(od), ud = {
	id: od,
	titleCard: { css: [...Qe(od, "background:linear-gradient(180deg,#4d3c32,#3a2d26);border:2px solid #2a201b;border-radius:6px;box-shadow:inset 0 0 0 1px #b98a5a,inset 0 0 0 4px #3a2d26,inset 0 0 0 5px rgba(217,170,110,.45),0 3px 8px rgba(0,0,0,.35);color:#ecdcbc;text-shadow:0 2px 4px rgba(0,0,0,.5);"), `${ld} .stgal-title-sub{color:#e0b06e;}`].join("\n") },
	name: "冒险旅途",
	desc: "旧地图色的纸面压着深棕皮革边，铜扣名牌和罗盘指针，像一本冒险手账。",
	tone: "light",
	palette: {
		bg: "#e9dfc7",
		fg: "#45372d",
		bar: "#ddd1b8",
		stage: ["#e9dfc7", "#cbbd9f"],
		logBg: "#f1e9d6",
		accent: "#4b5b3a",
		accentFg: "#f3ead2",
		nameBg: "#433831",
		nameFg: "#f0dcb8"
	},
	logReader: {
		ring: "inset 0 0 0 1px #a08a62, 0 0 0 3px #e9dfc7, 0 0 0 4px #c9b890",
		radius: 5,
		plate: "#ded2b6",
		chip: {
			radius: 4,
			bg: "#d6c9a8",
			ink: "#6c4a22"
		}
	},
	typography: {
		nameAlign: "center",
		nameFont: Le,
		textFont: Oe,
		thoughtFont: Oe,
		narrationFont: Oe,
		nameColor: "#f0dcb8",
		textColor: "#45372d",
		thoughtColor: "#9a6a2c",
		narrationColor: "#6c5b4d"
	},
	waitMark: C("compass", "#9a6a2c"),
	dialogCss: cd,
	choiceCss: xe(od, {
		source: 78,
		slice: [
			24,
			80,
			24,
			80
		],
		height: 54,
		padding: "0 60px",
		css: "color:#efdfc3;letter-spacing:.12em;text-shadow:0 1px 2px rgba(0,0,0,.5);",
		hover: "color:#3f3027;text-shadow:none;",
		active: "color:#fff4dc;"
	}, [
		sd("choice.png"),
		sd("choice-hover.png"),
		sd("choice-active.png")
	]),
	hud: {
		neutral: "#d9c3a0",
		panel: `background:linear-gradient(180deg,#4d3c32,#3a2d26);border:2px solid #2a201b;border-radius:${g(6)};box-shadow:inset 0 0 0 1px #b98a5a,inset 0 0 0 ${g(4)} #3a2d26,inset 0 0 0 ${g(5)} rgba(217,170,110,.45),0 3px 8px rgba(0,0,0,.35);`,
		ink: "#ecdcbc",
		emotion: `min-height:${g(24)};padding:0 ${g(24)};border:0;border-radius:0;border-image:url("${sd("tag.png")}") 0 56 fill / 0 ${g(20)} stretch;background:transparent;color:#f0dcb8;line-height:${g(24)};letter-spacing:.14em;`,
		avatar: `filter:${_("#b98a5a", 2)} ${_("#2a201b", 1.5)};`,
		badge: `content:"";position:absolute;left:50%;bottom:${g(-6)};width:${g(10)};height:${g(10)};margin-left:${g(-5)};background:#c8893a;border:1.5px solid #2a201b;transform:rotate(45deg);`,
		placeholder: "background:radial-gradient(circle at 50% 35%,#6a5242,#3a2d26);box-shadow:inset 0 0 0 1.5px #b98a5a;color:#d9aa6e;",
		placeholderSvg: "stroke:#d9aa6e;stroke-width:1.9;",
		track: `height:${g(7)};border:1px solid #b98a5a;border-radius:1px;background:#241a15;`,
		fill: `background:linear-gradient(180deg,rgba(255,236,200,.35) 0 1px,transparent 1px),${m(90, "#c8893a")} !important;border-radius:0;`
	},
	item: {
		mention: "#ffc56e",
		ink: "#ecdcbc",
		card: "background:linear-gradient(180deg,#4d3c32,#3a2d26);border:2px solid #2a201b;border-radius:6px;box-shadow:inset 0 0 0 1px #b98a5a,0 3px 8px rgba(0,0,0,.35);padding:9px 14px 9px 20px;",
		before: "left:7px;top:50%;width:8px;height:8px;margin-top:-4px;border:1.5px solid #2a201b;transform:rotate(45deg);z-index:1;",
		after: "inset:4px;border:1px dashed #8f6c45;border-radius:3px;",
		icon: "background:radial-gradient(circle at 50% 35%,#6a5242,#3a2d26);border-radius:4px;box-shadow:inset 0 0 0 1.5px #b98a5a;color:#d9aa6e;",
		desc: "color:#d3c19c;opacity:1;"
	},
	extraCss: he(od, {
		paper: "#d9cfbe",
		edge: "#3a2d26",
		plate: "#433831",
		choice: "#473d37",
		hover: "#d2c9ba",
		active: "#9b692f",
		tag: "#433831"
	})
}, dd = "plant-coffee", fd = (e) => de(dd, e), pd = re(dd, {
	dialog: {
		height: 177,
		left: 130,
		right: 130,
		slice: [130, 130]
	},
	text: {
		top: 24,
		speakerTop: 34,
		right: 44,
		bottom: 20,
		left: 42
	},
	plate: {
		height: 42,
		left: 31,
		right: 31,
		slice: [35, 35],
		x: 62,
		rise: 12,
		lineHeight: 42,
		padding: "0 30px",
		minWidth: 124
	},
	nameCss: "font-size:15px;font-weight:600;letter-spacing:.2em;text-indent:.2em;text-shadow:0 1px 0 rgba(58,40,34,.55);",
	textCss: `letter-spacing:.06em;${l("#f6f1eb")}`
}, {
	dialog: fd("dialog.png"),
	name: fd("name.png")
}), md = w(dd), hd = {
	id: dd,
	titleCard: { css: [...Qe(dd, "background:#f6f1eb;border:1.5px solid #5c4949;border-radius:18px;box-shadow:0 3px 0 rgba(92,73,73,.2);"), `${md} .stgal-title-sub{${Ze("#a5bf6b", "#fff")}}`].join("\n") },
	name: "植物咖啡",
	desc: "奶咖色纸面缀着绿植与咖啡杯，深棕名牌配嫩芽绿，午后小店的松弛感。",
	tone: "light",
	palette: {
		bg: "#f3ecdf",
		fg: "#5b4643",
		bar: "#ece2d6",
		stage: ["#f3ecdf", "#e2d6c4"],
		logBg: "#f6f1eb",
		accent: "#7f8a55",
		accentFg: "#f6ecd9",
		nameBg: "#5c4a4a",
		nameFg: "#f6ecd9"
	},
	logReader: {
		ring: "inset 0 0 0 1px #9aa87a",
		radius: 16,
		plate: "#e8dfcf",
		chip: {
			radius: 99,
			bg: "#e1e4cf",
			ink: "#6a7543"
		}
	},
	typography: {
		nameAlign: "center",
		nameFont: Re,
		textFont: De,
		thoughtFont: De,
		narrationFont: De,
		nameColor: "#f6ecd9",
		textColor: "#5b4643",
		thoughtColor: "#7f8a55",
		narrationColor: "#7a6660"
	},
	waitMark: C("leaf", "#6f8446"),
	dialogCss: pd,
	choiceCss: xe(dd, {
		source: 57,
		slice: [
			18,
			30,
			20,
			30
		],
		height: 46,
		padding: "0 34px",
		css: "color:#5b4643;letter-spacing:.08em;",
		hover: "color:#fff;text-shadow:0 1px 0 rgba(70,96,36,.45);",
		active: "color:#fff;"
	}, [
		fd("choice.png"),
		fd("choice-hover.png"),
		fd("choice-active.png")
	]),
	hud: {
		neutral: "#a49186",
		panel: `background:#f6f1eb;border:1.5px solid #5c4949;border-radius:${g(18)};box-shadow:0 ${g(3)} 0 rgba(92,73,73,.2);`,
		ink: "#5b4643",
		emotion: `padding:${g(2)} ${g(12)} ${g(2)} ${g(22)};border:1.5px solid #5c4949;border-radius:999px;background:radial-gradient(rgba(255,255,255,.3) 1px,transparent 1.4px) 0 0/5px 5px,#a5bf6b;color:#fff;letter-spacing:.1em;text-shadow:0 1px 0 rgba(70,96,36,.45);position:relative;`,
		emotionBefore: `content:"";position:absolute;left:${g(8)};top:50%;width:${g(8)};height:${g(8)};margin-top:${g(-4)};border-radius:0 100% 0 100%;background:#f6f1eb;transform:rotate(-12deg);`,
		avatar: `filter:${_("#f6f1eb", 2)} ${_("#5c4949", 1.5)};`,
		badge: `content:"";position:absolute;right:${g(-3)};bottom:${g(-2)};width:${g(12)};height:${g(12)};border-radius:0 100% 0 100%;background:#a5bf6b;box-shadow:0 0 0 1.5px #5c4949;transform:rotate(-12deg);`,
		placeholder: "background:#ece2d6;color:#5c4949;",
		placeholderSvg: "fill:#a5bf6b;stroke:#5c4949;stroke-width:1.5;",
		track: `height:${g(8)};border:1.5px solid #5c4949;border-radius:999px;background:#ece2d6;`,
		fill: `background:radial-gradient(rgba(255,255,255,.28) 1px,transparent 1.4px) 0 0/4px 4px,${m(90, "#a5bf6b")} !important;border-radius:999px;`
	},
	item: {
		mention: "#566f25",
		ink: "#5b4643",
		card: "background:#f6f1eb;border:1.5px solid #5c4949;border-radius:18px;box-shadow:0 3px 0 rgba(92,73,73,.22);padding:8px 18px 8px 14px;",
		before: "right:11px;top:7px;width:11px;height:11px;border-radius:0 100% 0 100%;transform:rotate(-12deg);box-shadow:0 0 0 1.5px #5c4949;",
		after: "left:10px;right:10px;bottom:3px;height:0;border-bottom:1.5px dotted #c9b8a8;",
		icon: "background:#ece2d6;border-radius:12px;color:#5c4949;",
		desc: "color:#76625e;opacity:1;"
	},
	extraCss: he(dd, {
		paper: "#f4efe9",
		edge: "#5c4949",
		plate: "#5c4a4a",
		choice: "#ede7e1",
		hover: "#a0c568",
		active: "#6b5b5b"
	})
}, gd = "black-white-manga", _d = (e) => de(gd, e), vd = re(gd, {
	dialog: {
		height: 191,
		left: 90,
		right: 89,
		slice: [90, 89]
	},
	text: {
		top: 26,
		speakerTop: 36,
		right: 58,
		bottom: 24,
		left: 58
	},
	plate: {
		height: 66,
		left: 66,
		right: 66,
		slice: [68, 68],
		x: 20,
		rise: 38,
		lineHeight: 64,
		padding: "0 66px 0 40px",
		minWidth: 190
	},
	nameCss: `font-size:27px;font-weight:700;letter-spacing:.04em;text-shadow:${u("#fbf8f1")},3px 3px 0 #171412,4px 4px 0 #fbf8f1;transform:rotate(-2.5deg);transform-origin:0 100%;`,
	textCss: `letter-spacing:.04em;${l("#efe9dd")}`
}, {
	dialog: _d("dialog.png"),
	name: _d("name.png")
}), yd = w(gd), bd = {
	id: gd,
	titleCard: { css: [
		...Qe(gd, "background:radial-gradient(rgba(23,20,18,.1) 1px,transparent 1.3px) 0 0/5px 5px,#f3eee4;border:2.5px solid #171412;border-radius:2px;box-shadow:4px 4px 0 #171412;color:#171412;"),
		`${yd} .stgal-title-main{font-style:italic;font-weight:800;text-shadow:${u("#fff")},3px 3px 0 rgba(23,20,18,.2);}`,
		`${yd} .stgal-title-sub{margin-top:4px;padding:1px 10px;background:#171412;color:#fff;text-shadow:none;opacity:1;}`
	].join("\n") },
	name: "黑白漫画",
	desc: "网点纸上的粗墨分镜框，撕边纸条名牌歪着贴，像翻到一格黑白漫画。",
	tone: "light",
	palette: {
		bg: "#f3eee4",
		fg: "#171412",
		bar: "#ffffff",
		stage: ["#f7f4ee", "#e3ddd2"],
		logBg: "#faf8f3",
		accent: "#171412",
		accentFg: "#ffffff",
		nameBg: "#171412",
		nameFg: "#fbf8f1"
	},
	logReader: {
		ring: "inset 0 0 0 2px #231f1c",
		radius: 0,
		plate: "#eeebe8",
		chip: {
			radius: 0,
			bg: "#231f1c",
			ink: "#ffffff",
			clip: "polygon(7% 0,100% 0,93% 100%,0 100%)",
			padX: 12
		}
	},
	typography: {
		nameAlign: "left",
		nameFont: je,
		textFont: Ae,
		thoughtFont: Ae,
		narrationFont: Ae,
		nameColor: "#171412",
		textColor: "#231f1c",
		thoughtColor: "#5e5750",
		narrationColor: "#2f2925"
	},
	waitMark: C("triangle", "#161616", "tap-steps"),
	dialogCss: vd,
	choiceCss: [xe(gd, {
		source: 66,
		slice: [
			22,
			48,
			22,
			48
		],
		height: 50,
		padding: "0 44px",
		css: "color:#1f1b19;font-weight:700;letter-spacing:.1em;",
		hover: "color:#171412;"
	}, [
		_d("choice.png"),
		_d("choice-hover.png"),
		null
	]), ve(gd, { ":hover::before": "content:\"\\2726\";position:absolute;left:34px;top:50%;transform:translateY(-50%);font-size:1.05em;color:#171412;" })].join("\n"),
	hud: {
		neutral: "#171412",
		panel: `background:radial-gradient(rgba(23,20,18,.1) 1px,transparent 1.3px) 0 0/5px 5px,#f3eee4;border:2.5px solid #171412;border-radius:2px;box-shadow:${g(4)} ${g(4)} 0 #171412;`,
		ink: "#171412",
		emotion: `padding:${g(1)} ${g(10)};border:2px solid #171412;border-radius:${g(10)};background:#fff;color:#171412;font-weight:800;letter-spacing:.06em;position:relative;overflow:visible;margin-left:${g(6)};`,
		emotionBefore: `content:"";position:absolute;left:${g(-8)};top:50%;width:${g(8)};height:${g(8)};margin-top:${g(-4)};background:#171412;clip-path:polygon(100% 0,0 50%,100% 100%);`,
		emotionAfter: `content:"";position:absolute;left:${g(-4)};top:50%;width:${g(5)};height:${g(5)};margin-top:${g(-2.5)};background:#fff;clip-path:polygon(100% 0,0 50%,100% 100%);`,
		avatar: `filter:${_("#171412", 2)} drop-shadow(3px 3px 0 #171412);`,
		placeholder: "background:radial-gradient(rgba(23,20,18,.28) .9px,transparent 1.2px) 0 0/4px 4px,#fff;color:#171412;",
		placeholderSvg: "fill:#171412;stroke:#171412;",
		track: `height:${g(9)};border:2px solid #171412;border-radius:0;background:#fff;`,
		fill: "background:repeating-linear-gradient(-45deg,#171412 0 2px,#fff 2px 4px) !important;border-radius:0;border-right:2px solid #171412;box-sizing:border-box;",
		value: "font-weight:800;"
	},
	item: {
		mention: "#b3261e",
		ink: "#171412",
		card: "background:radial-gradient(rgba(23,20,18,.1) 1px,transparent 1.3px) 0 0/5px 5px,#f3eee4;border:2.5px solid #171412;border-radius:2px;box-shadow:4px 4px 0 #171412;padding-left:18px;",
		before: "left:0;top:0;bottom:0;width:8px;background:repeating-linear-gradient(-45deg,#171412 0 2px,var(--igs-item-mark) 2px 4px);border-right:2px solid #171412;",
		icon: "background:radial-gradient(rgba(23,20,18,.28) .9px,transparent 1.2px) 0 0/4px 4px,#fff;border-radius:0;box-shadow:inset 0 0 0 2px #171412;color:#171412;",
		name: "font-weight:800;",
		desc: "color:#3a342f;opacity:1;"
	},
	extraCss: he(gd, {
		paper: "#f3eee4",
		edge: "#171412",
		plate: "#f3eee4",
		choice: "#f3eee4",
		hover: "#d8d2c6"
	})
}, xd = "cute-pink", Sd = (e) => de(xd, e), Cd = re(xd, {
	dialog: {
		height: 215,
		left: 120,
		right: 145,
		slice: [120, 145]
	},
	text: {
		top: 34,
		speakerTop: 38,
		right: 54,
		bottom: 34,
		left: 50
	},
	plate: {
		height: 58,
		left: 34,
		right: 85,
		slice: [40, 100],
		x: 30,
		rise: 32,
		lineHeight: 52,
		padding: "0 46px 0 40px",
		minWidth: 156
	},
	nameCss: `font-size:17px;font-weight:700;letter-spacing:.14em;text-shadow:${u("#d4557c")},0 2px 0 #b03e64,0 3px 4px rgba(120,30,60,.35);`,
	textCss: `letter-spacing:.05em;${l("rgba(255,255,255,.95)")}`
}, {
	dialog: Sd("dialog.png"),
	name: Sd("name.png")
}), wd = w(xd), Td = {
	id: xd,
	titleCard: { css: [...Qe(xd, "background:#fff;border:2px solid #5e5356;border-radius:16px;box-shadow:0 4px 0 #d9416f;"), `${wd} .stgal-title-sub{${Ze("linear-gradient(180deg,#f29ab5,#e5779a)", "#fff")}}`].join("\n") },
	name: "超可爱粉",
	desc: "奶白软框描深色线，粉色胶囊名牌带小爱心，甜度拉满的少女风。",
	tone: "light",
	palette: {
		bg: "#fff0f5",
		fg: "#5d3a4a",
		bar: "#ffe1ec",
		stage: ["#fff0f5", "#f9d3e1"],
		logBg: "#fff6f9",
		accent: "#e5779a",
		accentFg: "#ffffff",
		nameBg: "#dc86a0",
		nameFg: "#ffffff"
	},
	logReader: {
		ring: "inset 0 0 0 1.5px #f4a3c0, 0 0 0 2px #fff0f5, 0 0 0 3.5px #f7c2d5",
		radius: 14,
		plate: "#ffd9e6",
		chip: {
			radius: 99,
			bg: "#ffd9e6",
			ink: "#c65f86"
		}
	},
	typography: {
		nameAlign: "center",
		nameFont: Me,
		textFont: Pe,
		thoughtFont: Pe,
		narrationFont: Pe,
		nameColor: "#ffffff",
		textColor: "#5d3a4a",
		thoughtColor: "#c65f86",
		narrationColor: "#7d6070"
	},
	waitMark: C("heart", "#e5608c", "tap-hop"),
	dialogCss: Cd,
	choiceCss: xe(xd, {
		source: 56,
		slice: [
			18,
			64,
			22,
			48
		],
		height: 46,
		padding: "0 40px 0 46px",
		css: "color:#6b4454;font-weight:500;letter-spacing:.08em;",
		hover: "color:#fff;text-shadow:0 1px 0 rgba(184,52,92,.45);",
		active: "color:#fff;"
	}, [
		Sd("choice.png"),
		Sd("choice-hover.png"),
		Sd("choice-active.png")
	]),
	hud: {
		neutral: "#b9a7ae",
		panel: `background:#fff;border:2px solid #5e5356;border-radius:${g(16)};box-shadow:0 ${g(4)} 0 #d9416f;`,
		ink: "#6b4454",
		emotion: `padding:${g(2)} ${g(12)} ${g(2)} ${g(20)};border:2px solid #5e5356;border-radius:999px;background:linear-gradient(180deg,#f29ab5,#e5779a);color:#fff;font-weight:700;letter-spacing:.08em;text-shadow:0 1px 0 #c24a6f;position:relative;`,
		emotionBefore: `content:"";position:absolute;left:${g(7)};top:50%;width:${g(6)};height:${g(6)};margin-top:${g(-3)};border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #5e5356;`,
		avatar: `filter:${_("#fff", 2)} ${_("#5e5356", 1.5)};`,
		badge: `content:"\\2665";position:absolute;right:${g(-5)};bottom:${g(-5)};width:${g(16)};height:${g(16)};border-radius:50%;background:#e97c9d;border:1.5px solid #5e5356;color:#fff;font-size:${g(9)};line-height:${g(16)};text-align:center;`,
		placeholder: "background:repeating-linear-gradient(135deg,#f6b6c9 0 4px,#f29ab5 4px 8px);color:#fff;",
		placeholderSvg: "fill:#fff;stroke:#fff;",
		track: `height:${g(8)};border:1.5px solid #5e5356;border-radius:999px;background:#fff;`,
		fill: `background:repeating-linear-gradient(135deg,rgba(255,255,255,.34) 0 3px,transparent 3px 6px),${m(90, "#fff")} !important;border-radius:999px;`,
		value: "font-weight:700;"
	},
	item: {
		mention: "#d0356a",
		ink: "#6b4454",
		card: "background:#fff;border:2px solid #5e5356;border-radius:16px;box-shadow:0 4px 0 #d9416f;",
		before: `right:10px;top:6px;width:14px;height:13px;background:var(--igs-item-mark);${h(Ru)}`,
		after: "left:14px;right:14px;bottom:3px;height:3px;border-radius:2px;background:repeating-linear-gradient(135deg,#f6b6c9 0 4px,#f29ab5 4px 8px);",
		icon: "background:repeating-linear-gradient(135deg,#f6b6c9 0 4px,#f29ab5 4px 8px);border-radius:12px;box-shadow:0 0 0 2px #fff,0 0 0 3.5px #5e5356;color:#fff;",
		desc: "color:#85606f;opacity:1;"
	},
	extraCss: he(xd, {
		paper: "#f5eff1",
		edge: "#5e5356",
		plate: "#dc86a0",
		choice: "#ebd9df",
		hover: "#db8ba2",
		active: "#71bfc3"
	})
}, Ed = Object.freeze([
	nt,
	ot,
	Qu,
	xt,
	zt,
	gn,
	ad,
	Gn,
	Er,
	yi,
	ud,
	hd,
	Di,
	pa,
	ba,
	bd,
	Td,
	po,
	Wo,
	gs,
	nc,
	Zc,
	Jl,
	Ju
]), Dd = "gradient-veil", Od = new Map(Ed.map((e) => [e.id, e]));
function kd(e) {
	return typeof e == "string" && Od.has(e);
}
function Ad(e) {
	return (kd(e) ? Od.get(e) : void 0) ?? Od.get("gradient-veil");
}
function jd(e) {
	return i([
		_e,
		qe,
		Ve,
		ye
	].join("\n"), e);
}
function Md(e, t) {
	return pe(i([
		e.dialogCss,
		Be(e.id, e.typography),
		Ke(e.id, e.waitMark),
		e.choiceCss,
		Se(e.id, e.hud),
		Ce(e.id, e.item),
		e.extraCss ?? "",
		e.titleCard?.css ?? "",
		we(e.id, e.logReader)
	].join("\n"), t));
}
// src/fonts/catalog.ts
var Nd = Object.freeze([
	{
		key: "igs-rounded",
		family: "IGS Rounded",
		label: "有爱圆体",
		stack: Te
	},
	{
		key: "lxgw-wenkai",
		family: "LXGW WenKai",
		label: "霞鹜文楷",
		stack: x
	},
	{
		key: "source-han-serif-cn",
		family: "Source Han Serif CN",
		label: "思源宋体",
		stack: y
	},
	{
		key: "chill-round-f",
		family: "ChillRoundF",
		label: "寒蝉全圆体",
		stack: Ee
	},
	{
		key: "smiley-sans",
		family: "Smiley Sans",
		label: "得意黑",
		stack: je
	}
]), Pd = "assets/fonts/", Fd = new Map(Nd.map((e) => [e.key, e]));
function Id(e) {
	return typeof e == "string" ? Fd.get(e) : void 0;
}
function Ld(e) {
	return Nd.filter((t) => e.includes(`"${t.family}"`) || e.includes(`'${t.family}'`));
}
// src/fonts/loader.ts
var Rd = "stgal-font-";
function zd(e, t = ue()) {
	return `${t}${Pd}${e.key}/font.css`;
}
function Bd(e, t = document) {
	let n = [];
	for (let r of e) {
		let e = Rd + r.key;
		if (t.getElementById(e)) continue;
		let i = t.createElement("link");
		i.id = e, i.rel = "stylesheet", i.href = zd(r), i.dataset.stgalFont = r.family, t.head.appendChild(i), n.push(r.key);
	}
	return n;
}
// src/theme/theme.ts
var Vd = "skin", Hd = "#stgal-root .stgal-stage", Ud = Object.freeze({
	night: "gradient-veil",
	paper: "warm-picturebook",
	sakura: "magic-academy",
	ink: "frosted-glass"
});
function Wd() {
	return {
		skin: Dd,
		skinScale: 1,
		veil: {
			color: "#000000",
			height: 60,
			opacity: .85
		},
		fontScale: 1,
		spriteHeight: 78,
		nameFont: Vd,
		textFont: Vd,
		customCss: ""
	};
}
var Gd = (e, t, n, r) => {
	let i = Number(e);
	return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
};
function Kd(e) {
	let t = Wd().veil;
	if (!e || typeof e != "object") return t;
	let n = e;
	return {
		color: typeof n.color == "string" && /^#[0-9a-f]{6}$/i.test(n.color) ? n.color.toLowerCase() : t.color,
		height: Math.round(Gd(n.height, 20, 90, t.height)),
		opacity: Gd(n.opacity, 0, 1, t.opacity)
	};
}
function qd(e) {
	return kd(e.skin) ? e.skin : typeof e.preset == "string" && e.preset in Ud ? Ud[e.preset] : Dd;
}
function Jd(e) {
	let t = Wd();
	if (!e || typeof e != "object") return t;
	let n = e;
	return {
		skin: qd(n),
		skinScale: Gd(n.skinScale, .7, 1.3, t.skinScale),
		veil: Kd(n.veil),
		fontScale: Gd(n.fontScale, .8, 1.6, t.fontScale),
		spriteHeight: Math.round(Gd(n.spriteHeight, 50, 95, t.spriteHeight)),
		nameFont: Id(n.nameFont)?.key ?? "skin",
		textFont: Id(n.textFont)?.key ?? "skin",
		customCss: typeof n.customCss == "string" ? n.customCss.slice(0, 5e4) : ""
	};
}
function Yd(e) {
	let t = parseInt(e.slice(1), 16);
	return [
		t >> 16 & 255,
		t >> 8 & 255,
		t & 255
	];
}
function Xd(e) {
	let t = Ad(e.skin), n = t.palette, r = t.tone === "light" ? "0, 0, 0" : "255, 255, 255", [i, a, o] = Yd(e.veil.color);
	return {
		"--stgal-bg": n.bg,
		"--stgal-fg": n.fg,
		"--stgal-bar": n.bar,
		"--stgal-stage-bg": `linear-gradient(180deg, ${n.stage[0]} 0%, ${n.stage[1]} 100%)`,
		"--stgal-log-bg": n.logBg,
		"--stgal-overlay": "rgba(0, 0, 0, 0.72)",
		"--stgal-shadow": "rgba(0, 0, 0, 0.5)",
		"--stgal-line": `rgba(${r}, 0.18)`,
		"--stgal-hover": `rgba(${r}, 0.12)`,
		"--stgal-hover-soft": `rgba(${r}, 0.06)`,
		"--stgal-placeholder": `rgba(${r}, 0.07)`,
		"--stgal-chip": t.tone === "light" ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 0, 0, 0.45)",
		"--stgal-accent": n.accent,
		"--stgal-accent-fg": n.accentFg,
		"--stgal-name-bg": n.nameBg,
		"--stgal-name-fg": n.nameFg,
		"--stgal-name-font": Id(e.nameFont)?.stack ?? t.typography.nameFont,
		"--stgal-text-font": Id(e.textFont)?.stack ?? t.typography.textFont,
		"--stgal-current": `color-mix(in srgb, ${n.accent} 18%, transparent)`,
		"--stgal-font-scale": String(e.fontScale),
		"--stgal-sprite-height": `${e.spriteHeight}%`,
		"--stgal-skin-scale": String(e.skinScale),
		"--igs-gradient-veil-color": `rgba(${i}, ${a}, ${o}, ${e.veil.opacity})`,
		"--igs-gradient-veil-height": `${e.veil.height}%`
	};
}
function Zd(e, t = Hd) {
	let n = [], r = Id(e.nameFont), i = Id(e.textFont);
	return r && n.push(`${t}{--igs-name-font:${r.stack}!important;}`, `${t} .igs-dialog .igs-speaker{font-family:${r.stack}!important;}`), i && n.push(`${t}{--igs-text-font:${i.stack}!important;}`, `${t} .igs-dialog .igs-text{font-family:${i.stack}!important;}`), n.join("\n");
}
function Qd(e) {
	let t = Object.entries(Xd(e)).map(([e, t]) => `    ${e}: ${t};`).join("\n"), n = Zd(e);
	return `#stgal-root {\n${t}\n}${n ? `\n${n}` : ""}`;
}
function $d(e, t = Hd) {
	return `${jd(t)}\n${Md(Ad(e), t)}`;
}
var ef = e(Dd);
function tf(e, t) {
	let n = document.getElementById(e);
	return n || (n = document.createElement("style"), n.id = e, document.head.appendChild(n)), n.textContent !== t && (n.textContent = t), n;
}
var nf = "";
function rf(e) {
	let t = Ad(e.skin), n = tf("stgal-theme", Qd(e)), r = nf === t.id && document.getElementById("stgal-skin") ? document.getElementById("stgal-skin") : tf("stgal-skin", $d(t.id));
	nf = t.id;
	let i = tf("stgal-user-css", e.customCss);
	r.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_PRECEDING && document.head.appendChild(i), Bd(Ld(`${n.textContent}\n${r.textContent}`)), ef.value = t.id;
}
// src/assets/mood-groups.ts
var af = [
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
], of = new Map(af.map((e) => [e.label, e])), sf = af.map((e) => ({
	label: e.label,
	words: [...e.words]
}));
function cf(e) {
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
function lf(e, t) {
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
function uf(e, t) {
	let n = String(e ?? "").trim();
	if (!n) return null;
	let r = t.length ? t : sf;
	for (let e of r) if (e.label === n || e.words.includes(n)) return e.label;
	return null;
}
function df(e, t) {
	let n = String(e ?? "").trim().toLowerCase();
	if (!n) return null;
	for (let e of t) if (e.words.some((e) => n.includes(e))) return e.label;
	return null;
}
function ff(e) {
	if (!e) return [];
	let t = of.get(e);
	return t ? t.parents.filter((t) => t !== e) : [];
}
// src/studio/dna.ts
var pf = {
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
}, mf = sf.map((e) => e.label).filter((e) => e in pf), hf = [
	"平和",
	"喜悦",
	"害羞",
	"愤怒",
	"悲伤",
	"惊讶",
	"思考",
	"默认"
], gf = "solo, standing, cowboy shot, looking at viewer, simple background, white background", _f = (e) => e.split(/[,，\n]/).map((e) => e.trim()).filter(Boolean);
function vf(e, t) {
	let n = [
		..._f(e.appearance),
		..._f(pf[t] ?? t),
		..._f(gf)
	];
	return [...new Set(n)].join(", ");
}
function yf(e, t) {
	return t <= 0 ? e : (e + t * 7919) % 0xffffffff;
}
function bf(e = "") {
	return {
		name: e,
		appearance: "1girl, ",
		negativePrompt: "lowres, bad anatomy, bad hands, text, watermark, multiple views, cropped",
		seed: Math.floor(Math.random() * 0xffffffff),
		width: 832,
		height: 1216
	};
}
function xf(e) {
	let t = e && typeof e == "object" ? e : null, n = typeof t?.name == "string" ? t.name.trim() : "";
	if (!t || !n) return null;
	let r = bf(n), i = (e, t, n, r) => {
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
function Sf() {
	return {
		pointsName: "积分",
		items: [{
			name: "回复药",
			price: 20,
			note: "恢复体力"
		}, {
			name: "护身符",
			price: 60,
			note: "据说能带来好运"
		}],
		drawCost: 10,
		pool: [
			{
				name: "普通",
				weight: 50,
				prize: "纪念贴纸"
			},
			{
				name: "稀有",
				weight: 28,
				prize: "回复药"
			},
			{
				name: "罕见",
				weight: 15,
				prize: "护身符"
			},
			{
				name: "史诗",
				weight: 6,
				prize: "神秘钥匙"
			},
			{
				name: "传说",
				weight: 1,
				prize: "许愿星"
			}
		],
		pity: 0,
		rate: 10
	};
}
var Cf = (e, t, n, r) => {
	let i = Math.round(Number(e));
	return Number.isFinite(i) ? Math.max(n, Math.min(r, i)) : t;
}, wf = (e, t) => String(e ?? "").trim().slice(0, t);
function Tf(e) {
	let t = Sf(), n = e && typeof e == "object" ? e : {}, r = [];
	for (let e of Array.isArray(n.items) ? n.items : t.items) {
		let t = wf(e?.name, 30);
		t && !r.some((e) => e.name === t) && r.length < 20 && r.push({
			name: t,
			price: Cf(e?.price, 10, 1, 99999),
			note: wf(e?.note, 40)
		});
	}
	let i = [];
	for (let e of Array.isArray(n.pool) ? n.pool : t.pool) {
		let t = wf(e?.name, 12), n = wf(e?.prize, 30);
		t && n && i.length < 8 && i.push({
			name: t,
			weight: Cf(e?.weight, 1, 1, 1e4),
			prize: n
		});
	}
	return {
		pointsName: wf(n.pointsName, 8) || t.pointsName,
		items: r,
		drawCost: Cf(n.drawCost, t.drawCost, 1, 99999),
		pool: i.length ? i : t.pool,
		pity: Cf(n.pity, 0, 0, 999),
		rate: Cf(n.rate, t.rate, 1, 1e4)
	};
}
function Ef(e) {
	return Tf({ items: Of(e).map(([e, t, ...n]) => ({
		name: e,
		price: t,
		note: n.join(":")
	})) }).items;
}
function Df(e, t) {
	let n = Tf({ pool: Of(e).map(([e, t, n]) => ({
		name: e,
		weight: t,
		prize: n
	})) }).pool;
	return Of(e).length ? n : t;
}
var Of = (e) => String(e ?? "").split(/\n/).map((e) => e.split(/[:：]/).map((e) => e.trim())).filter((e) => e[0]), kf = (e) => e.map((e) => [
	e.name,
	e.price,
	e.note
].filter((e) => e !== "").join(":")).join("\n"), Af = (e) => e.map((e) => `${e.name}:${e.weight}:${e.prize}`).join("\n");
function jf(e) {
	let t = Number.parseInt(String(e ?? "").replace(/[+＋\s]/g, ""), 10);
	return Number.isFinite(t) && t > 0 ? Math.min(t, 20) : null;
}
function Mf() {
	let e = /* @__PURE__ */ new Uint32Array(1);
	return crypto.getRandomValues(e), e[0];
}
function Nf(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function Pf(e, t, n, r) {
	let i = t[t.length - 1];
	if (r > 0 && n >= r - 1) return {
		tier: i.name,
		prize: i.prize,
		top: !0
	};
	let a = t.reduce((e, t) => e + t.weight, 0), o = Nf(e)() * a;
	for (let e of t) if (o -= e.weight, o < 0) return {
		tier: e.name,
		prize: e.prize,
		top: e === i
	};
	return {
		tier: i.name,
		prize: i.prize,
		top: !0
	};
}
// src/modules/stats/model.ts
var Ff = "ST-GaL-stats", If = "money", Lf = "points", Rf = {
	轻: 5,
	小: 5,
	少: 5,
	中: 15,
	重: 30,
	大: 30
}, zf = {
	少量: 20,
	少: 20,
	普通: 100,
	一般: 100,
	昂贵: 500,
	贵: 500,
	巨额: 3e3
}, Bf = /^(收入|获得|赚|入账|得到|\+|＋)/, Vf = /^(花费|支出|消费|付|买|扣|-|－)/, Hf = 30, Uf = 999;
function Wf() {
	return {
		bars: [{
			id: "stamina",
			name: "体力",
			max: 100,
			initial: 100
		}, {
			id: "stress",
			name: "压力",
			max: 100,
			initial: 0
		}],
		currency: "元",
		initialMoney: 0
	};
}
var Gf = (e, t, n, r) => {
	let i = Math.round(Number(e));
	return Number.isFinite(i) ? Math.max(n, Math.min(r, i)) : t;
};
function Kf(e) {
	let t = Wf(), n = e && typeof e == "object" ? e : {}, r = [];
	if (Array.isArray(n.bars)) for (let e of n.bars) {
		let t = String(e?.name ?? "").trim().slice(0, 12);
		if (!t || r.some((e) => e.name === t) || r.length >= 6) continue;
		let n = Gf(e?.max, 100, 1, 9999);
		r.push({
			id: String(e?.id || t).slice(0, 24),
			name: t,
			max: n,
			initial: Gf(e?.initial, 0, 0, n)
		});
	}
	return {
		bars: Array.isArray(n.bars) ? r : t.bars,
		currency: String(n.currency ?? t.currency).trim().slice(0, 8) || t.currency,
		initialMoney: Gf(n.initialMoney, 0, 0, 99999999)
	};
}
function qf(e) {
	return Kf({ bars: String(e ?? "").split(/[,，;；\n]/).map((e) => {
		let [t = "", n = "100", r = "0"] = e.split(/[:：]/).map((e) => e.trim());
		return {
			name: t,
			max: n,
			initial: r
		};
	}) }).bars;
}
var Jf = (e) => e.map((e) => `${e.name}:${e.max}:${e.initial}`).join(", "), Yf = /[[［【]\s*igs\s*-?\s*(stat|money|use|points)\s*[:：]([^\]］】\n]*)[\]］】]?/gi, Xf = /^(.+?)\s*([+＋\-－])\s*(.+)$/;
function Zf(e) {
	let t = Number.parseInt(e, 10);
	if (Number.isFinite(t)) return Math.abs(t);
	let n = Object.keys(Rf).find((t) => e.startsWith(t));
	return n ? Rf[n] : null;
}
function Qf(e) {
	let t = e.replace(/[,，\s]/g, "");
	if (/^\d+$/.test(t)) return Number(t) > 0 ? Math.min(Number(t), 99999999) : null;
	let n = Object.keys(zf).find((t) => e.startsWith(t));
	return n ? zf[n] : null;
}
function $f(e, t) {
	let n = [];
	for (let r of String(e ?? "").matchAll(Yf)) {
		let e = r[1].toLowerCase(), i = (r[2] ?? "").split(/[|｜]/).map((e) => e.trim());
		if (e === "stat") for (let e of i) {
			let r = Xf.exec(e), i = r && t.find((e) => e.name === r[1].trim() || e.id === r[1].trim()), a = r ? Zf(r[3].trim()) : null;
			i && a !== null && n.push({
				kind: "stat",
				bar: i.id,
				delta: /[\-－]/.test(r[2]) ? -a : a
			});
		}
		else if (e === "money") {
			let [e = "", t = "", ...r] = i, a = Qf(t), o = Bf.test(e) ? 1 : Vf.test(e) ? -1 : 0;
			o && a !== null && n.push({
				kind: "money",
				delta: o * a,
				reason: r.join("｜").slice(0, 40)
			});
		} else if (e === "points") {
			let [e = "", ...t] = i, r = jf(e);
			r !== null && n.push({
				kind: "points",
				amount: r,
				reason: t.join("｜").slice(0, 40)
			});
		} else {
			let [e = "", t = "1"] = i, r = Number.parseInt(t, 10);
			e && n.push({
				kind: "use",
				item: e.slice(0, Hf),
				count: Number.isFinite(r) && r > 0 ? Math.min(r, Uf) : 1
			});
		}
	}
	return n;
}
function ep() {
	return { manual: {} };
}
function tp(e) {
	let t = ep(), n = e?.manual;
	if (!n || typeof n != "object") return t;
	for (let [e, r] of Object.entries(n)) {
		if (!/^\d+$/.test(e) || !Array.isArray(r)) continue;
		let n = [];
		for (let e of r) {
			let t = Gf(e?.swipe, 0, 0, 9999), r = e?.op;
			(r?.kind === "use" || r?.kind === "discard") && typeof r.item == "string" && r.item ? n.push({
				swipe: t,
				op: {
					kind: r.kind,
					item: r.item.slice(0, Hf),
					count: Gf(r.count, 1, 1, Uf)
				}
			}) : r?.kind === "set" && typeof r.target == "string" && r.target ? n.push({
				swipe: t,
				op: {
					kind: "set",
					target: r.target,
					value: Gf(r.value, 0, 0, 99999999)
				}
			}) : r?.kind === "buy" && typeof r.item == "string" && r.item ? n.push({
				swipe: t,
				op: {
					kind: "buy",
					item: r.item.slice(0, Hf),
					price: Gf(r.price, 1, 1, 99999)
				}
			}) : r?.kind === "draw" && typeof r.prize == "string" && r.prize ? n.push({
				swipe: t,
				op: {
					kind: "draw",
					seed: Gf(r.seed, 0, 0, 0xffffffff),
					cost: Gf(r.cost, 1, 1, 99999),
					tier: String(r.tier ?? "").slice(0, 12),
					prize: r.prize.slice(0, Hf),
					top: r.top === !0
				}
			}) : r?.kind === "exchange" && n.push({
				swipe: t,
				op: {
					kind: "exchange",
					points: Gf(r.points, 1, 1, 99999999),
					rate: Gf(r.rate, 1, 1, 1e4)
				}
			});
		}
		n.length && (t.manual[e] = n);
	}
	return t;
}
function np(e, t) {
	let n = !1;
	for (let r of Object.keys(e.manual)) Number(r) >= t && (delete e.manual[r], n = !0);
	return n;
}
function rp(e, t, n, r) {
	let i = String(Math.max(0, t));
	e.manual[i] = [...e.manual[i] ?? [], {
		swipe: Math.max(0, n),
		op: r
	}];
}
function ip(e, t, n, r = null) {
	let i = new Map(n.bars.map((e) => [e.id, e.initial])), a = new Map(n.bars.map((e) => [e.id, e])), o = n.initialMoney, s = 0, c = 0, l = [], u = /* @__PURE__ */ new Map(), d = [], f = [], p = 0, m = (e, t, n = "") => {
		let r = u.get(e) ?? {
			name: e,
			held: 0,
			gained: 0,
			note: ""
		};
		r.held += t, r.gained += t, n && (r.note = n), u.set(e, r);
	}, h = (e, t) => {
		let n = u.get(e);
		return !n || n.held < t ? !1 : (n.held -= t, !0);
	}, g = (e, t) => {
		e === "money" ? o = Math.max(0, t) : e === "points" ? s = Math.max(0, t) : a.has(e) && i.set(e, Math.max(0, Math.min(a.get(e).max, t)));
	}, _ = (e) => {
		switch (e.kind) {
			case "set": return e.target === "points" && !r ? !1 : (g(e.target, e.value), !0);
			case "use":
			case "discard": return h(e.item, e.count);
			case "buy": return !r || s < e.price ? !1 : (s -= e.price, m(e.item, 1), !0);
			case "draw": return !r || s < e.cost ? !1 : (s -= e.cost, m(e.prize, 1), !0);
			case "exchange": return !r || s < e.points ? !1 : (s -= e.points, o += e.points * e.rate, !0);
		}
	}, v = /* @__PURE__ */ new Set([...e.map((e) => e.index), ...Object.keys(t.manual).map(Number)]), ee = new Map(e.map((e) => [e.index, e]));
	for (let e of [...v].sort((e, t) => e - t)) {
		let a = ee.get(e);
		if (a && !a.missing) {
			for (let e of a.gains) m(e.name, e.count, e.note);
			let t = /* @__PURE__ */ new Map();
			for (; l.length && l[0].floor <= e - 10;) l.shift();
			for (let u of $f(a.text, n.bars)) if (u.kind === "stat") {
				let e = t.get(u.bar) ?? 0, n = Math.max(-30 - e, Math.min(30 - e, u.delta));
				t.set(u.bar, e + n), g(u.bar, (i.get(u.bar) ?? 0) + n);
			} else if (u.kind === "money") u.delta >= 0 ? o += u.delta : o + u.delta < 0 ? d.push({
				floor: e,
				amount: -u.delta,
				reason: u.reason
			}) : o += u.delta;
			else if (u.kind === "points") {
				if (!r) continue;
				let t = l.reduce((e, t) => e + t.amount, 0), n = Math.max(0, Math.min(u.amount, 100 - t));
				c += u.amount - n, n && (s += n, l.push({
					floor: e,
					amount: n
				}));
			} else h(u.item, u.count) || p++;
		}
		for (let n of t.manual[String(e)] ?? []) {
			if (a && !a.missing && n.swipe !== a.swipeId) {
				f.push({
					floor: e,
					op: n.op,
					status: "off"
				});
				continue;
			}
			let t = _(n.op);
			t || p++, f.push({
				floor: e,
				op: n.op,
				status: t ? "ok" : "skipped"
			});
		}
	}
	return {
		bars: n.bars.map((e) => ({
			...e,
			value: i.get(e.id) ?? e.initial
		})),
		money: o,
		inventory: [...u.values()].filter((e) => e.held > 0),
		shortfalls: d,
		skipped: p,
		points: s,
		pointsCapped: c,
		log: f
	};
}
function ap(e) {
	let t = 0;
	for (let n of e.log) n.op.kind === "draw" && n.status === "ok" && (t = n.op.top ? 0 : t + 1);
	return t;
}
function op(e, t) {
	let n = new Map(e.map((e) => [e.index, e])), r = 0;
	for (let [e, i] of Object.entries(t.manual)) {
		let t = n.get(Number(e));
		r += i.filter((e) => !t || t.missing || e.swipe === t.swipeId).length;
	}
	return r;
}
function sp(e, t, n) {
	let r = n?.pointsName ?? "积分";
	switch (e.kind) {
		case "use": return `使用 ${e.item}×${e.count}`;
		case "discard": return `丢弃 ${e.item}×${e.count}`;
		case "set": return `把${e.target === "money" ? "金钱" : e.target === "points" ? r : t.bars.find((t) => t.id === e.target)?.name ?? e.target}修正为 ${e.value}`;
		case "buy": return `花 ${e.price} ${r}购买了 ${e.item}`;
		case "draw": return `花 ${e.cost} ${r}抽奖，抽中「${e.tier}」${e.prize}${e.top ? "（最高档）" : ""}`;
		case "exchange": return `用 ${e.points} ${r}兑换了 ${e.points * e.rate}${t.currency}`;
	}
}
function cp(e, t, n, r, i = null) {
	let a = t.bars.map((e) => e.name), o = [
		`【数值】主角的${a.length ? a.join("、") + "或" : ""}金钱变化时在正文中写标签，只写意图或档位，具体数值由系统结算：`,
		a.length ? `- [igs-stat:${a[0]}-中|${a[a.length - 1]}+5]：档位 轻/中/重，或写整数；每楼每项最多 ±30。` : "",
		`- [igs-money:花费|普通|原因] 或 [igs-money:收入|100|原因]：档位 少量/普通/昂贵/巨额，或写正整数（单位 ${t.currency}）。余额不够时这笔花费不会成立。`,
		r ? "- [igs-use:物品名|数量]：使用背包里的物品。" : "",
		i ? `- [igs-points:+5|原因]：主角做了值得奖励的事时获得${i.pointsName}，单笔最多 20；抽奖和购买由玩家在界面上操作，不要替玩家写结果。` : "",
		"当前：" + [
			...e.bars.map((e) => `${e.name} ${e.value}/${e.max}`),
			`金钱 ${e.money}${t.currency}`,
			...i ? [`${i.pointsName} ${e.points}`] : []
		].join("；")
	];
	r && o.push(e.inventory.length ? "背包：" + e.inventory.slice(0, 30).map((e) => e.held > 1 ? `${e.name}×${e.held}` : e.name).join("、") : "背包：空");
	let s = e.shortfalls.filter((e) => e.floor === n);
	if (s.length && o.push(`注意：上一段里「${s.map((e) => e.reason || `${e.amount}${t.currency}`).join("、")}」的花费超过余额，没有成立，请在剧情中体现钱不够。`), i) {
		let r = e.log.filter((e) => e.floor === n && e.status === "ok" && (e.op.kind === "buy" || e.op.kind === "draw" || e.op.kind === "exchange"));
		r.length && o.push(`主角刚刚在随身系统里：${r.map((e) => sp(e.op, t, i)).join("；")}。请在接下来的剧情里自然地接上。`);
	}
	return o.filter(Boolean).join("\n");
}
// src/modules/live2d/model.ts
var lp = {
	pixi: "https://cdn.jsdelivr.net/npm/pixi.js@6.5.10/dist/browser/pixi.min.js",
	core: "https://cubism.live2d.com/sdk-web/cubismcore/live2dcubismcore.min.js",
	display: "https://cdn.jsdelivr.net/npm/pixi-live2d-display@0.4.0/dist/cubism4.min.js"
}, up = 67108864, dp = 268435456, fp = (e, t, n, r) => {
	let i = Number(e);
	return Number.isFinite(i) ? Math.max(n, Math.min(r, Math.round(i))) : t;
}, pp = (e, t) => {
	let n = String(e ?? "").trim();
	return /^https?:\/\//i.test(n) ? n : t;
};
function mp(e) {
	if (!e || typeof e != "object") return null;
	let t = e, n = {};
	return typeof t.expression == "string" && t.expression.trim() && (n.expression = t.expression.trim().slice(0, 64)), typeof t.motion == "string" && t.motion.trim() && (n.motion = t.motion.trim().slice(0, 64), n.index = fp(t.index, 0, 0, 999)), n.expression || n.motion ? n : null;
}
function hp(e) {
	let t = e && typeof e == "object" ? e : {}, n = t.runtime && typeof t.runtime == "object" ? t.runtime : {}, r = {};
	if (t.bindings && typeof t.bindings == "object") for (let [e, n] of Object.entries(t.bindings)) {
		if (!e || typeof n?.modelId != "string" || !n.modelId) continue;
		let t = {};
		if (n.moods && typeof n.moods == "object") for (let [e, r] of Object.entries(n.moods)) {
			let n = mp(r);
			e && n && (t[e.slice(0, 24)] = n);
		}
		r[e] = {
			modelId: n.modelId,
			moods: t,
			scale: fp(n.scale, 100, 20, 300),
			posX: fp(n.posX, 50, 0, 100),
			posY: fp(n.posY, 100, 0, 100)
		};
	}
	return {
		runtime: {
			pixi: pp(n.pixi, lp.pixi),
			core: pp(n.core, lp.core),
			display: pp(n.display, lp.display)
		},
		bindings: r
	};
}
function gp(e) {
	let t = {};
	for (let n of String(e ?? "").split(/\n/)) {
		let e = n.search(/[=＝]/);
		if (e <= 0) continue;
		let r = n.slice(0, e).trim(), i = {};
		for (let t of n.slice(e + 1).split(/[,，]/)) {
			let [e = "", n = "", r = ""] = t.split(/[:：]/).map((e) => e.trim());
			/^(expression|exp|表情)$/i.test(e) ? i.expression = n : /^(motion|动作)$/i.test(e) && Object.assign(i, {
				motion: n,
				index: r
			});
		}
		let a = mp(i);
		r && a && (t[r] = a);
	}
	return t;
}
function _p(e) {
	return Object.entries(e).map(([e, t]) => `${e}=${[t.expression ? `expression:${t.expression}` : "", t.motion ? `motion:${t.motion}:${t.index ?? 0}` : ""].filter(Boolean).join(",")}`).join("\n");
}
function vp(e, t, n) {
	let r = e.moods;
	if (t && r[t]) return r[t];
	let i = t ? uf(t, n) : null;
	if (i && r[i]) return r[i];
	for (let e of ff(i)) if (r[e]) return r[e];
	return r["*"] ?? r.默认 ?? {};
}
function yp(e) {
	let t = String(e ?? "").replace(/\\/g, "/").replace(/^\.\//, "");
	if (!t || t.startsWith("/") || /^[a-z]:/i.test(t)) return null;
	let n = [];
	for (let e of t.split("/")) if (e && e !== ".") {
		if (e === "..") return null;
		n.push(e);
	}
	return n.join("/");
}
var bp = (e) => e.includes("/") ? e.slice(0, e.lastIndexOf("/") + 1) : "";
function xp(e, t) {
	let n = t?.FileReferences;
	if (!n || typeof n.Moc != "string") return [];
	let r = bp(e), i = [n.Moc];
	for (let e of [
		"Physics",
		"Pose",
		"UserData",
		"DisplayInfo"
	]) typeof n[e] == "string" && i.push(n[e]);
	for (let e of Array.isArray(n.Textures) ? n.Textures : []) typeof e == "string" && i.push(e);
	for (let e of Array.isArray(n.Expressions) ? n.Expressions : []) typeof e?.File == "string" && i.push(e.File);
	for (let e of Object.values(n.Motions ?? {})) for (let t of Array.isArray(e) ? e : []) typeof t?.File == "string" && i.push(t.File), typeof t?.Sound == "string" && i.push(t.Sound);
	return [...new Set(i.map((e) => yp(r + String(e).replace(/\\/g, "/"))).filter((e) => !!e))];
}
function Sp(e) {
	let t = /* @__PURE__ */ new Map(), n = 0;
	for (let r of e) {
		if (r.name.endsWith("/")) continue;
		let e = yp(r.name);
		if (!e) throw Error(`包内路径不安全：${r.name}`);
		if (r.bytes.byteLength > 67108864) throw Error(`文件超过 ${up / 1024 / 1024}MB：${e}`);
		if (n += r.bytes.byteLength, n > 268435456) throw Error(`模型包超过 ${dp / 1024 / 1024}MB`);
		t.set(e, r.bytes);
	}
	let r = [...t.keys()].filter((e) => /\.model3\.json$/i.test(e)).sort((e, t) => e.length - t.length)[0];
	if (!r) throw [...t.keys()].some((e) => /(^|\/)model\.json$/i.test(e) || /\.moc$/i.test(e)) ? Error("这是 Cubism 2 模型，暂不支持；请使用 Cubism 3 及以上（model3.json + moc3）") : Error("包里没有 model3.json");
	let i;
	try {
		i = JSON.parse(new TextDecoder().decode(t.get(r)));
	} catch {
		throw Error(`model3.json 不是合法 JSON：${r}`);
	}
	let a = xp(r, i);
	if (!a.length) throw Error("model3.json 里没有 FileReferences.Moc");
	let o = a.filter((e) => !t.has(e));
	if (o.length) throw Error(`缺少模型文件：${o.slice(0, 5).join("、")}${o.length > 5 ? " 等" : ""}`);
	let s = { [r]: t.get(r) }, c = s[r].byteLength;
	for (let e of a) s[e] = t.get(e), c += s[e].byteLength;
	let l = i.FileReferences;
	return {
		entry: r,
		files: s,
		bytes: c,
		expressions: (Array.isArray(l.Expressions) ? l.Expressions : []).map((e) => String(e?.Name ?? "")).filter(Boolean),
		motions: Object.keys(l.Motions ?? {})
	};
}
// src/ui/toolbar/model.ts
var Cp = Object.freeze([
	[
		"first-turn",
		"nav",
		"目录"
	],
	[
		"prev-turn",
		"nav",
		"上一轮"
	],
	[
		"first-page",
		"nav",
		"第一页"
	],
	[
		"prev",
		"nav",
		"上一页"
	],
	[
		"next",
		"nav",
		"下一页"
	],
	[
		"last-page",
		"nav",
		"最后一页"
	],
	[
		"next-turn",
		"nav",
		"下一轮"
	],
	[
		"auto-play",
		"nav",
		"自动播放"
	],
	[
		"skip-read",
		"nav",
		"跳过"
	],
	[
		"tts-replay",
		"nav",
		"重听这句"
	],
	[
		"log-chain",
		"nav",
		"连续播放（窄屏）"
	],
	[
		"tts-reroll",
		"nav",
		"重新生成这句"
	],
	[
		"quick-save",
		"nav",
		"快速存档"
	],
	[
		"quick-load",
		"nav",
		"快速读档"
	],
	[
		"regen",
		"create",
		"绘制 CG"
	],
	[
		"reroll-cg",
		"create",
		"重画这张"
	],
	[
		"consistency-cg",
		"create",
		"角色一致性重绘"
	],
	[
		"clear-cg",
		"create",
		"清扫当前 CG"
	],
	[
		"clear-floor-cg",
		"create",
		"清扫本楼"
	],
	[
		"generate-assets",
		"create",
		"补全立绘与背景"
	],
	[
		"cg-gallery",
		"create",
		"CG 图库"
	],
	[
		"fill-item-images",
		"create",
		"补全物品图"
	],
	[
		"save",
		"view",
		"保存图片"
	],
	[
		"hide",
		"view",
		"隐藏对话框"
	],
	[
		"fullscreen",
		"view",
		"全屏"
	],
	[
		"layout",
		"view",
		"演出布局（ADV / 舞台 / 纵向）"
	],
	[
		"log-mode",
		"view",
		"纵向阅读模式开关"
	],
	[
		"chat-mode",
		"view",
		"线上聊天模式开关"
	],
	[
		"forum-mode",
		"view",
		"论坛体模式开关"
	],
	[
		"skin",
		"view",
		"对话框皮肤"
	],
	[
		"profile",
		"view",
		"人物资料"
	],
	[
		"sprite-edit",
		"view",
		"调整立绘"
	],
	[
		"live2d-settings",
		"view",
		"Live2D 角色绑定"
	],
	[
		"combat-status",
		"view",
		"人物状态"
	],
	[
		"mini-games",
		"view",
		"小游戏"
	],
	[
		"rescan",
		"system",
		"重新加载"
	],
	[
		"settings",
		"system",
		"设置"
	]
]), wp = Object.freeze(Cp.map(([e]) => e)), Tp = new Map(Cp.map(([e, t]) => [e, t]));
function Ep(e) {
	return Tp.get(e);
}
var Dp = Object.freeze([
	"split",
	"top",
	"dialog"
]), Op = Object.freeze([
	"auto",
	"left",
	"center",
	"right"
]), kp = Object.freeze([
	"first-turn",
	"prev-turn",
	"prev",
	"auto-play",
	"next",
	"next-turn",
	"quick-save",
	"quick-load"
]), Ap = Object.freeze(["quick-save", "quick-load"]), jp = Object.freeze(["live2d-settings"]), Mp = Object.freeze([
	"solid",
	"blur",
	"off"
]);
function Np() {
	return {
		split: "split",
		dialogBarBtns: [...kp],
		dialogBarAlign: "auto",
		pinnedBtns: [],
		hiddenBtns: [...jp],
		btnOrder: [...wp],
		plate: "solid",
		toolbarColor: "",
		dialogBarColor: ""
	};
}
function Pp(e) {
	let t = String(e ?? "").trim().toLowerCase();
	return /^#[0-9a-f]{6}$/.test(t) ? t : "";
}
var Fp = new Set(wp);
function Ip(e, t = []) {
	let n = [];
	if (!Array.isArray(e)) return n;
	for (let r of e) {
		let e = String(r ?? "").trim();
		e && Fp.has(e) && !t.includes(e) && !n.includes(e) && n.push(e);
	}
	return n;
}
function Lp(e) {
	let t = Np();
	if (!e || typeof e != "object") return t;
	let n = e, r = Ip(n.btnOrder);
	return {
		split: Dp.includes(n.split) ? n.split : t.split,
		dialogBarBtns: Array.isArray(n.dialogBarBtns) ? Ip(n.dialogBarBtns, ["settings"]) : t.dialogBarBtns,
		dialogBarAlign: Op.includes(n.dialogBarAlign) ? n.dialogBarAlign : t.dialogBarAlign,
		pinnedBtns: Ip(n.pinnedBtns),
		hiddenBtns: Array.isArray(n.hiddenBtns) ? Ip(n.hiddenBtns, ["settings"]) : t.hiddenBtns,
		btnOrder: r.concat(wp.filter((e) => !r.includes(e))),
		plate: Mp.includes(n.plate) ? n.plate : t.plate,
		toolbarColor: Pp(n.toolbarColor),
		dialogBarColor: Pp(n.dialogBarColor)
	};
}
function Rp(e) {
	let t = Pp(e.toolbarColor);
	return {
		top: t,
		dialog: Pp(e.dialogBarColor) || t
	};
}
var zp = "stgal.toolbar.collapsed";
function Bp(e = globalThis.localStorage) {
	try {
		return e?.getItem(zp) !== "0";
	} catch {
		return !0;
	}
}
function Vp(e, t = globalThis.localStorage) {
	try {
		t?.setItem(zp, e ? "1" : "0");
	} catch {}
}
function Hp(e) {
	let t;
	return e.map((e) => {
		let n = Ep(e), r = t !== void 0 && n !== t;
		return t = n, {
			id: e,
			groupStart: r
		};
	});
}
function Up({ settings: e, available: t, dialogShown: n }) {
	let r = new Set(e.pinnedBtns), i = new Set(e.hiddenBtns), a = new Set(e.dialogBarBtns), o = e.split, s = (e) => n && e !== "settings" && !r.has(e) && (o === "dialog" || o === "split" && a.has(e)), c = [], l = [], u = [];
	for (let n of e.btnOrder) {
		if (!t(n) || i.has(n)) continue;
		let e = Ap.includes(n);
		if (s(n)) u.push(n);
		else if (e) continue;
		else r.has(n) || n === "settings" ? l.push(n) : c.push(n);
	}
	return {
		top: Hp(c),
		pinned: Hp(l),
		dialog: Hp(u)
	};
}
function Wp(e) {
	return (String(e).match(/[\d.]+/g) ?? []).map(Number);
}
function Gp([e = 255, t = 255, n = 255]) {
	return (e * 299 + t * 587 + n * 114) / 1e3;
}
function Kp(e, t, n) {
	let r = Wp(t), i = r[3] ?? +!!r.length, a = Gp(Wp(e)) > 140, o = r.length >= 3 && Gp(r) > 140, s = i >= .15 && o !== a ? `rgb(${r.slice(0, 3).join(",")})` : a ? "rgb(18,18,20)" : "rgb(246,244,240)", c = Number((/blur\(([\d.]+)px\)/.exec(n) ?? [])[1]) || 0;
	return {
		ink: e || "rgb(255,255,255)",
		plate: s,
		blur: `blur(${c > 0 ? Math.min(c, 10) : 6}px)`
	};
}
// src/stage/sprite-direction.ts
var qp = [
	"hop",
	"recoil",
	"sink",
	"sway",
	"lunge",
	"nod",
	"shake",
	"tremble",
	"retreat"
], Jp = Object.freeze({
	hop: "轻跳（开心）",
	recoil: "后仰（惊讶）",
	sink: "下沉（沮丧）",
	sway: "摇摆（害羞）",
	lunge: "前冲（生气）",
	nod: "点头（认同）",
	shake: "摇头（否认）",
	tremble: "发抖（害怕）",
	retreat: "后退（戒备）"
}), Yp = Object.freeze({
	hop: [
		"开心",
		"高兴",
		"欢喜",
		"兴奋",
		"雀跃",
		"喜悦",
		"欢快",
		"快乐",
		"激动"
	],
	recoil: [
		"惊讶",
		"吃惊",
		"震惊",
		"惊恐",
		"惊吓",
		"惊慌",
		"慌张"
	],
	sink: [
		"沮丧",
		"失落",
		"难过",
		"伤心",
		"悲伤",
		"低落",
		"失望",
		"委屈",
		"疲惫"
	],
	sway: [
		"害羞",
		"羞涩",
		"脸红",
		"腼腆",
		"扭捏",
		"不好意思"
	],
	lunge: [
		"生气",
		"愤怒",
		"恼火",
		"气愤",
		"暴怒",
		"不满",
		"激昂"
	],
	nod: [
		"认同",
		"同意",
		"赞同",
		"肯定",
		"点头",
		"理解",
		"安心"
	],
	shake: [
		"否认",
		"拒绝",
		"不行",
		"摇头",
		"不信"
	],
	tremble: [
		"害怕",
		"恐惧",
		"颤抖",
		"发抖",
		"寒冷"
	],
	retreat: [
		"退缩",
		"畏惧",
		"戒备",
		"警惕"
	]
}), Xp = [
	"off",
	"light",
	"recommended",
	"full"
], Zp = Object.freeze({
	off: "全部关闭",
	light: "轻量（呼吸、入退场、转场、标题卡）",
	recommended: "推荐（加情绪动作、按时段调色）",
	full: "全开（加换表情淡化）",
	custom: "自定义"
});
function Qp(e) {
	let t = e !== "off";
	return {
		motion: {
			breathing: t,
			castBreathing: t,
			castLean: t,
			speakBounce: t,
			enterExit: t,
			emotionFade: e === "full"
		},
		actions: e === "recommended" || e === "full"
	};
}
function $p() {
	return Object.fromEntries(qp.map((e) => [e, [...Yp[e]]]));
}
function em() {
	return tm({
		motion: Qp("off").motion,
		actions: {
			enabled: !1,
			words: $p()
		},
		plantFeet: !0
	}, "light");
}
function tm(e, t) {
	let n = Qp(t);
	return {
		...e,
		motion: { ...n.motion },
		actions: {
			...e.actions,
			enabled: n.actions
		}
	};
}
function nm(e) {
	for (let t of Xp) {
		let n = Qp(t);
		if (Object.keys(n.motion).every((t) => n.motion[t] === e.motion[t]) && n.actions === e.actions.enabled) return t;
	}
	return "custom";
}
function rm(e) {
	return [...new Set(String(e ?? "").split(/[\s,，、;；]+/).map((e) => e.trim()).filter(Boolean))].slice(0, 64);
}
function im(e) {
	let t = em();
	if (!e || typeof e != "object") return t;
	let n = e, r = n.motion && typeof n.motion == "object" ? n.motion : {}, i = { ...t.motion };
	for (let e of Object.keys(i)) typeof r[e] == "boolean" && (i[e] = r[e]);
	let a = n.actions && typeof n.actions == "object" ? n.actions : {}, o = a.words && typeof a.words == "object" ? a.words : {}, s = $p();
	for (let e of qp) Array.isArray(o[e]) && (s[e] = rm(o[e].map((e) => String(e ?? "")).join(",")));
	return {
		motion: i,
		actions: {
			enabled: typeof a.enabled == "boolean" ? a.enabled : t.actions.enabled,
			words: s
		},
		plantFeet: n.plantFeet !== !1
	};
}
var am = Object.freeze({
	speaker: "brightness(1) saturate(1)",
	called: "brightness(0.86) saturate(0.9)",
	cast: "brightness(0.72) saturate(0.8)"
});
function om(e, t) {
	let n = String(e ?? "");
	return n ? t.some((e) => {
		let t = String(e ?? "").trim();
		return t.length >= 2 && n.includes(t);
	}) : !1;
}
function sm(e, t, n, r = []) {
	return t && e === t ? "speaker" : om(n, [e, ...r]) ? "called" : "cast";
}
var cm = Object.freeze({
	hop: {
		duration: 720,
		easing: "ease-out",
		frames: [
			"translate(0,0)",
			"translate(0,-2.4%)",
			"translate(0,0)",
			"translate(0,-1.4%)",
			"translate(0,0)"
		]
	},
	recoil: {
		duration: 560,
		easing: "cubic-bezier(.2,.8,.3,1)",
		frames: [
			"translate(0,0) rotate(0deg)",
			"translate(0,-0.8%) rotate(-1.6deg) scale(.985)",
			"translate(0,0) rotate(0deg)"
		]
	},
	sink: {
		duration: 760,
		easing: "cubic-bezier(.3,.6,.3,1)",
		frames: ["translate(0,0)", "translate(0,1.8%)"],
		fill: "forwards"
	},
	sway: {
		duration: 1300,
		easing: "ease-in-out",
		frames: [
			"rotate(0deg)",
			"rotate(-1.6deg)",
			"rotate(1.5deg)",
			"rotate(-0.8deg)",
			"rotate(0deg)"
		]
	},
	lunge: {
		duration: 460,
		easing: "cubic-bezier(.3,.9,.3,1)",
		frames: [
			"translate(0,0) scale(1)",
			"translate(0,1%) scale(1.045)",
			"translate(0,0) scale(1)"
		]
	},
	nod: {
		duration: 700,
		easing: "ease-in-out",
		frames: [
			"translate(0,0)",
			"translate(0,0.9%)",
			"translate(0,0)",
			"translate(0,0.55%)",
			"translate(0,0)"
		]
	},
	shake: {
		duration: 700,
		easing: "ease-in-out",
		frames: [
			"rotate(0deg)",
			"rotate(-1.2deg)",
			"rotate(1.2deg)",
			"rotate(-0.6deg)",
			"rotate(0deg)"
		]
	},
	tremble: {
		duration: 520,
		easing: "linear",
		frames: [
			"translate(0,0)",
			"translate(0.3%,0)",
			"translate(-0.3%,0)",
			"translate(0.3%,0)",
			"translate(-0.3%,0)",
			"translate(0.3%,0)",
			"translate(-0.3%,0)",
			"translate(0,0)"
		]
	},
	retreat: {
		duration: 620,
		easing: "ease-out",
		frames: [
			"translate(0,0) scale(1)",
			"translate(0,0.6%) scale(.97)",
			"translate(0,0) scale(1)"
		]
	}
}), lm = Object.freeze({
	duration: 280,
	easing: "ease-out",
	frames: [
		"translate(0,0)",
		"translate(0,-1.1%)",
		"translate(0,0)"
	]
});
function um(e, t, n = sf) {
	let r = String(e ?? "").trim();
	if (!r) return null;
	for (let e of qp) if (t[e]?.includes(r)) return e;
	let i = uf(r, n);
	if (!i || i === r) return null;
	for (let e of qp) if (t[e]?.includes(i)) return e;
	return null;
}
function dm(e, t) {
	if (!e.speaker || e.kind === "other") return null;
	if (t.actions.enabled) {
		let n = um(e.mood, t.actions.words);
		if (n) return {
			type: "action",
			kind: n
		};
	}
	return t.motion.speakBounce && e.kind === "say" && !e.entered ? { type: "bounce" } : null;
}
function fm(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619) >>> 0;
	return t >>> 0;
}
function pm(e) {
	let t = fm(String(e ?? ""));
	return {
		period: Math.round((4.8 + (t & 65535) / 65535) * 100) / 100,
		delay: Math.round((t >>> 16 & 65535) / 65535 * 2 * 100) / 100
	};
}
function mm(e) {
	return e > 55 ? 1 : e < 45 ? -1 : 0;
}
function hm(e, t) {
	let n = e ? `translate(${e * (t ? 3 : 2.5)}%,0)` : `translate(0,${t ? 1.6 : 1.2}%)`;
	return t ? [n, "translate(0,0)"] : ["translate(0,0)", n];
}
var gm = .8;
function _m(e, t) {
	return t == null || t === e ? 0 : t > e ? gm : -.8;
}
function vm(e, t, n) {
	if (!(t > 0) || !(n > 0) || e.length < t * n * 4) return null;
	for (let r = n - 1; r >= 0; r--) {
		let i = 0;
		for (let a = 0; a < t; a++) if (e[(r * t + a) * 4 + 3] > 40 && ++i >= 2) return (r + 1) / n;
	}
	return null;
}
function ym(e) {
	if (e == null || !Number.isFinite(e)) return 0;
	let t = 1 - e;
	return t > 0 && t <= .35 ? Math.round(t * 1e4) / 1e4 : 0;
}
// src/stage/scene-grade.ts
var bm = [
	"light",
	"medium",
	"strong"
], xm = Object.freeze({
	light: "弱",
	medium: "中",
	strong: "强"
});
function Sm() {
	return {
		enabled: !1,
		strength: "medium",
		night: !0
	};
}
function Cm(e) {
	let t = Sm();
	if (!e || typeof e != "object") return t;
	let n = e;
	return {
		enabled: typeof n.enabled == "boolean" ? n.enabled : t.enabled,
		strength: bm.includes(n.strength) ? n.strength : t.strength,
		night: n.night !== !1
	};
}
var wm = Object.freeze([
	{
		label: "midnight",
		words: [
			"深夜",
			"午夜",
			"凌晨",
			"半夜",
			"midnight"
		]
	},
	{
		label: "dusk",
		words: [
			"黄昏",
			"傍晚",
			"日落",
			"夕",
			"放学",
			"dusk",
			"evening",
			"sunset"
		]
	},
	{
		label: "dawn",
		words: [
			"清晨",
			"黎明",
			"拂晓",
			"早晨",
			"早上",
			"日出",
			"晨",
			"dawn",
			"morning",
			"sunrise"
		]
	},
	{
		label: "night",
		words: [
			"夜",
			"晚",
			"night"
		]
	},
	{
		label: "day",
		words: [
			"白天",
			"白日",
			"日间",
			"上午",
			"中午",
			"正午",
			"下午",
			"午后",
			"午",
			"day",
			"noon",
			"afternoon"
		]
	}
]), Tm = Object.freeze([
	{
		label: "snow",
		words: [
			"雪",
			"霰",
			"snow",
			"blizzard",
			"sleet"
		]
	},
	{
		label: "rain",
		words: [
			"雨",
			"雷",
			"rain",
			"drizzle",
			"shower",
			"thunder"
		]
	},
	{
		label: "fog",
		words: [
			"雾",
			"fog",
			"mist"
		]
	},
	{
		label: "sand",
		words: [
			"沙",
			"尘",
			"霾",
			"sand",
			"dust",
			"haze",
			"smog"
		]
	},
	{
		label: "wind",
		words: [
			"风",
			"wind",
			"gale",
			"breez"
		]
	},
	{
		label: "cloud",
		words: [
			"阴",
			"云",
			"cloud",
			"overcast"
		]
	},
	{
		label: "sun",
		words: [
			"晴",
			"阳",
			"sun",
			"clear"
		]
	}
]), Em = Object.freeze([
	{
		label: "storm",
		words: [
			"暴",
			"倾盆",
			"瓢泼",
			"狂",
			"torrential",
			"storm",
			"blizzard"
		]
	},
	{
		label: "heavy",
		words: [
			"大",
			"猛",
			"强",
			"浓",
			"密",
			"heavy",
			"dense",
			"thick"
		]
	},
	{
		label: "drizzle",
		words: [
			"毛毛",
			"零星",
			"微",
			"drizzle",
			"mist"
		]
	},
	{
		label: "light",
		words: [
			"小",
			"细",
			"薄",
			"轻",
			"淡",
			"疏",
			"light",
			"slight"
		]
	}
]), Dm = Object.freeze(/* @__PURE__ */ "室内.房间.卧室.客厅.教室.办公室.图书馆.厨房.浴室.车内.商店.餐厅.咖啡馆.大厅.屋.家.店.馆.室.厅.宿舍.走廊.楼道.电梯.车厢.病房.医院.酒吧.影院".split(".")), Om = Object.freeze(/* @__PURE__ */ "室外.屋外.户外.野外.露天.屋顶.天台.阳台.露台.门口.门前.门外.庭院.院子.街.巷.路.广场.公园.操场.花园.河边.湖边.海边.山.森林.树林.田.桥.站台".split("."));
function km(e) {
	let t = df(e, wm);
	if (t) return t;
	let n = String(e ?? "").match(/(\d{1,2})\s*[:：点时]/);
	if (!n) return null;
	let r = Number(n[1]);
	return r > 24 ? null : r < 5 || r === 24 ? "midnight" : r < 8 ? "dawn" : r < 17 ? "day" : r < 19 ? "dusk" : "night";
}
function Am(e) {
	let t = df(e, Tm);
	return t ? {
		kind: t,
		level: df(e, Em) ?? "medium"
	} : null;
}
function jm(e) {
	let t = String(e ?? "").trim();
	if (!t) return !1;
	let n = null, r = (e, r) => {
		for (let i of e) {
			let e = t.lastIndexOf(i);
			if (e < 0) continue;
			let a = e + i.length;
			(!n || a > n.end || a === n.end && (i.length > n.len || i.length === n.len && r)) && (n = {
				end: a,
				len: i.length,
				indoor: r
			});
		}
	};
	return r(Om, !1), r(Dm, !0), n?.indoor ?? !1;
}
var Mm = Object.freeze({
	dawn: {
		top: [
			250,
			196,
			196
		],
		bottom: [
			255,
			226,
			200
		],
		amount: .7,
		c: .96,
		s: .94,
		b: 1.03
	},
	dusk: {
		top: [
			255,
			150,
			92
		],
		bottom: [
			214,
			116,
			132
		],
		amount: .72,
		c: 1.05,
		s: 1.12,
		b: .95
	},
	night: {
		top: [
			58,
			72,
			150
		],
		bottom: [
			84,
			100,
			178
		],
		amount: .74,
		c: .96,
		s: .72,
		b: .86
	},
	midnight: {
		top: [
			30,
			38,
			96
		],
		bottom: [
			50,
			60,
			128
		],
		amount: .78,
		c: .94,
		s: .6,
		b: .76
	}
}), Nm = [
	255,
	255,
	255
], Pm = Object.freeze({
	rain: {
		color: [
			190,
			205,
			230
		],
		amount: .35,
		c: .92,
		s: .78,
		b: .94
	},
	snow: {
		color: [
			220,
			230,
			248
		],
		amount: .3,
		c: .9,
		s: .8,
		b: 1.06
	},
	fog: {
		color: [
			228,
			230,
			234
		],
		amount: .3,
		c: .8,
		s: .82,
		b: 1.04
	},
	sand: {
		color: [
			240,
			205,
			150
		],
		amount: .4,
		c: .9,
		s: .85,
		b: .98
	},
	cloud: {
		color: [
			215,
			220,
			230
		],
		amount: .25,
		c: .95,
		s: .86,
		b: .97
	},
	wind: {
		color: Nm,
		amount: 0,
		c: 1,
		s: .97,
		b: 1
	},
	sun: {
		color: [
			255,
			240,
			215
		],
		amount: .18,
		c: 1.05,
		s: 1.08,
		b: 1.02
	}
}), Fm = Object.freeze({
	light: .62,
	medium: 1,
	strong: 1.4
}), Im = Object.freeze({
	drizzle: .42,
	light: .6,
	medium: 1,
	heavy: 1.35,
	storm: 1.6
}), Lm = .5, Rm = .35, zm = .95, Bm = Object.freeze({
	c: [.7, 1.15],
	s: [.5, 1.25],
	b: [.6, 1.12]
}), Vm = .55, Hm = Object.freeze({
	c: .5,
	s: .8,
	b: 1.3
}), Um = ["night", "midnight"], Wm = [
	null,
	"day",
	"dawn"
], Gm = (e) => Math.round(e * 1e3) / 1e3, Km = (e, [t, n]) => Math.min(n, Math.max(t, e)), qm = (e, t, n) => [
	e[0] + (t[0] - e[0]) * n,
	e[1] + (t[1] - e[1]) * n,
	e[2] + (t[2] - e[2]) * n
], Jm = (e, t) => [
	e[0] * t[0] / 255,
	e[1] * t[1] / 255,
	e[2] * t[2] / 255
], Ym = (e) => `rgb(${e.map((e) => Math.round(e)).join(",")})`;
function Xm(e) {
	let t = e.settings;
	if (!t.enabled) return null;
	let n = km(e.time), r = jm(e.location), i = Fm[t.strength], a = !t.night && n !== null && Um.includes(n), o = n && !e.timedBackground && !a ? Mm[n] ?? null : null, s = Am(e.weather);
	s && (s.kind === "wind" && r || s.kind === "sun" && !Wm.includes(n)) && (s = null);
	let c = s ? Pm[s.kind] : null;
	if (!o && !c) return null;
	let l = o ? i * (r && Um.includes(n) ? Lm : 1) : 0, u = c ? i * Im[s.level] * (r ? Rm : 1) : 0, d = {}, f = {};
	for (let e of [
		"c",
		"s",
		"b"
	]) d[e] = Gm(Km(1 + ((o ? (o[e] - 1) * l : 0) + (c ? (c[e] - 1) * u : 0)), Bm[e])), f[e] = Gm(1 + (d[e] - 1) * Vm * Hm[e]);
	let p = o ? Math.min(zm, o.amount * l) : 0, m = c ? Math.min(zm, c.amount * u) : 0, h = c ? qm(Nm, c.color, m) : Nm, g = (e) => Jm(o ? qm(Nm, o[e], p) : Nm, h), _ = g("top"), v = g("bottom");
	return {
		key: [
			n ?? "-",
			s?.kind ?? "-",
			s?.level ?? "-",
			r ? "in" : "out",
			t.strength,
			e.timedBackground ? "timed" : ""
		].join("|"),
		time: o ? n : null,
		weather: s?.kind ?? null,
		indoor: r,
		layer: {
			top: Ym(_),
			bottom: Ym(v),
			flatTop: Zm(_),
			flatBottom: Zm(v)
		},
		bg: d,
		sprite: f
	};
}
function Zm(e) {
	let t = e.map((e) => e / 255), n = null;
	for (let e = 0; e <= 100; e++) {
		let r = e / 100, i = 0, a = t.map((e) => {
			let t = 1 - r - e, n = Math.min(r, Math.max(0, -t / 2));
			return i += t * t / 3 + t * n + n * n, n;
		});
		(!n || i < n.error - 1e-9) && (n = {
			alpha: r,
			offsets: a,
			error: i
		});
	}
	if (!n || n.alpha === 0) return "rgba(0,0,0,0)";
	let { alpha: r, offsets: i } = n;
	return `rgba(${i.map((e) => Math.round(e / r * 255)).join(",")},${r})`;
}
var Qm = (e) => `contrast(${e.c}) saturate(${e.s}) brightness(${e.b})`;
function $m(e) {
	return e ? {
		"--igs-grade-bg": Qm(e.bg),
		"--stgal-grade-top": e.layer.top,
		"--stgal-grade-bottom": e.layer.bottom,
		"--stgal-grade-flat-top": e.layer.flatTop,
		"--stgal-grade-flat-bottom": e.layer.flatBottom
	} : {};
}
function eh(e, t) {
	return t ? `${am[e]} ${Qm(t.sprite)}` : am[e];
}
// src/stage/scene-direction.ts
var th = [
	"fade",
	"black",
	"wipe",
	"iris",
	"blinds"
], nh = Object.freeze({
	fade: "淡入淡出",
	black: "黑场",
	wipe: "横擦",
	iris: "圈入",
	blinds: "百叶窗"
}), rh = [
	"fast",
	"medium",
	"slow"
], ih = Object.freeze({
	fast: "快",
	medium: "中",
	slow: "慢"
}), ah = Object.freeze({
	fast: 350,
	medium: 650,
	slow: 1100
}), oh = Object.freeze({
	fast: 700,
	medium: 1e3,
	slow: 1500
}), sh = .45;
function ch() {
	return {
		transition: {
			enabled: !0,
			effect: "fade",
			speed: "medium"
		},
		titleCard: {
			enabled: !0,
			onLocation: !0,
			onTime: !0
		},
		grade: Sm()
	};
}
var lh = (e, t, n) => e.includes(t) ? t : n;
function uh(e) {
	let t = e !== "off";
	return {
		transition: t,
		titleCard: t,
		grade: e === "recommended" || e === "full"
	};
}
function dh(e, t) {
	let n = uh(t);
	return {
		transition: {
			...e.transition,
			enabled: n.transition
		},
		titleCard: {
			...e.titleCard,
			enabled: n.titleCard
		},
		grade: {
			...e.grade,
			enabled: n.grade
		}
	};
}
function fh(e, t) {
	let n = nm(e);
	if (n === "custom") return n;
	let r = uh(n);
	return r.transition === t.transition.enabled && r.titleCard === t.titleCard.enabled && r.grade === t.grade.enabled ? n : "custom";
}
function ph(e, t) {
	if (typeof e == "boolean") return {
		...t,
		enabled: e
	};
	let n = e && typeof e == "object" ? e : {}, r = (e) => typeof n[e] == "boolean" ? n[e] : t[e];
	return {
		enabled: r("enabled"),
		onLocation: r("onLocation"),
		onTime: r("onTime")
	};
}
function mh(e) {
	let t = ch();
	if (!e || typeof e != "object") return t;
	let n = e, r = n.transition && typeof n.transition == "object" ? n.transition : {};
	return {
		transition: {
			enabled: typeof r.enabled == "boolean" ? r.enabled : t.transition.enabled,
			effect: lh(th, r.effect, t.transition.effect),
			speed: lh(rh, r.speed, t.transition.speed)
		},
		titleCard: ph(n.titleCard, t.titleCard),
		grade: Cm(n.grade)
	};
}
function hh(e) {
	let t = e.settings.transition;
	if (!t.enabled || e.still || !e.from || !e.to || e.from === e.to) return null;
	let n = e.sameLocation ? "fade" : t.effect;
	return {
		effect: n,
		duration: (n === "black" ? oh : ah)[t.speed]
	};
}
function gh(e) {
	return {
		top: e * 100 / 8,
		bottom: 100 - (e + 1) * 100 / 8
	};
}
function _h(e) {
	let { top: t, bottom: n } = gh(e);
	return `inset(${t}% 0 ${n}% 0)`;
}
function vh(e) {
	let { effect: t, duration: n } = e, r = "forwards";
	switch (t) {
		case "wipe": return [{
			part: "ghost",
			keyframes: [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }],
			options: {
				duration: n,
				easing: "cubic-bezier(.65,0,.35,1)",
				fill: r
			}
		}];
		case "iris": return [{
			part: "ghost",
			keyframes: [{ clipPath: "circle(75% at 50% 50%)" }, { clipPath: "circle(0% at 50% 50%)" }],
			options: {
				duration: n,
				easing: "cubic-bezier(.55,0,.45,1)",
				fill: r
			}
		}];
		case "blinds": {
			let e = Math.round(n * .6), t = (n - e) / 7;
			return Array.from({ length: 8 }, (n, i) => {
				let { top: a, bottom: o } = gh(i);
				return {
					part: i,
					keyframes: [{ clipPath: `inset(${a}% 0 ${o}% 0)` }, { clipPath: `inset(${100 - o}% 0 ${o}% 0)` }],
					options: {
						duration: e,
						delay: Math.round(i * t),
						easing: "ease-in",
						fill: r
					}
				};
			});
		}
		case "black": return [{
			part: "ghost",
			keyframes: [
				{
					opacity: 1,
					offset: 0
				},
				{
					opacity: 1,
					offset: sh
				},
				{
					opacity: 0,
					offset: sh
				},
				{
					opacity: 0,
					offset: 1
				}
			],
			options: {
				duration: n,
				fill: r
			}
		}, {
			part: "curtain",
			keyframes: [
				{
					opacity: 0,
					offset: 0,
					easing: "ease-in"
				},
				{
					opacity: 1,
					offset: sh,
					easing: "ease-out"
				},
				{
					opacity: 0,
					offset: 1
				}
			],
			options: {
				duration: n,
				fill: r
			}
		}];
		default: return [{
			part: "ghost",
			keyframes: [{ opacity: 1 }, { opacity: 0 }],
			options: {
				duration: n,
				easing: "ease-in-out",
				fill: r
			}
		}];
	}
}
Object.freeze({
	url: null,
	ghost: null,
	token: 0
});
function yh(e, t, n, r) {
	if (t === e.url) return e;
	let i = e.token + 1;
	return !n || !e.url ? {
		url: t,
		ghost: null,
		token: i
	} : {
		url: t,
		ghost: {
			token: i,
			url: e.url,
			choice: n,
			grade: r
		},
		token: i
	};
}
function bh(e, t) {
	return e.ghost && e.ghost.token === t ? {
		...e,
		ghost: null
	} : e;
}
var xh = Object.freeze({
	fast: 1800,
	medium: 2700,
	slow: 4200
});
function Sh(e, t = 0) {
	return Math.max(xh[e], t);
}
function Ch(e, t, n) {
	let r = t.location.trim(), i = t.time.trim();
	return n.onLocation && r && r !== e.location.trim() ? {
		main: r,
		sub: i
	} : n.onTime && i && i !== e.time.trim() ? {
		main: "",
		sub: n.ancient ? i : `—— ${i}`
	} : null;
}
function wh(e) {
	return e.some((e) => e.trim() === "ancient");
}
// src/stage/choices.ts
var Th = 14, Eh = /(选项|选择|你可以|你想|你要|接下来|怎么做|如何行动|行动|可选)/, Dh = /(状态|面板|属性|数值|数据|日志|背包|任务栏)/, Oh = /^\s*(?:[（(]\d{1,2}[）)]|\d{1,2}[.、)]|(?:选项|选择)\s*\d{0,2}\s*[:：])\s*\S/, kh = /^\s*[-*•]\s*\S/, Ah = /^\s*[-*•]\s*[^\s：:]{1,10}[：:]\s*[-+]?\d/, jh = 80;
function Mh(e) {
	return Oh.test(e) || kh.test(e);
}
function Nh(e, t, n) {
	for (let r = t; r >= 0 && t - r <= jh; r--) if (n(e[r] ?? "")) return r;
	return -1;
}
function Ph(e) {
	for (let t = 0; t < 12; t++) {
		for (; e.length && !e[e.length - 1].trim();) e.pop();
		if (!e.length) return;
		let t = e[e.length - 1], n = t.trim();
		if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(n)) {
			e.pop();
			continue;
		}
		if (Mh(t)) return;
		let r = -1;
		if (/-->$/.test(n)) r = Nh(e, e.length - 1, (e) => e.includes("<!--"));
		else if (/^```/.test(n)) r = Nh(e, e.length - 2, (e) => /^\s*```/.test(e));
		else if (/^<[A-Za-z_][^>]*\/>$/.test(n) || /^<([A-Za-z_][\w:.一-龥-]*)(?=[\s>])[^>]*>.*<\/\1>$/.test(n)) r = e.length - 1;
		else {
			let t = /^<\/([A-Za-z_][\w:.一-龥-]*)\s*>$/.exec(n);
			if (t) {
				let n = t[1].replace(/[.$]/g, "\\$&");
				r = Nh(e, e.length - 1, (e) => RegExp(`<${n}(?:\\s[^>]*)?>`).test(e));
			} else /^【.*】$/.test(n) ? r = e.length - 1 : /】$/.test(n) && (r = Nh(e, e.length - 1, (e) => /^\s*【/.test(e)));
		}
		if (r < 0) return;
		e.length = r;
	}
}
function Fh(e) {
	let t = String(e ?? "").split(/\r?\n/);
	Ph(t);
	let r = [], i = t.length - 1;
	for (; i >= 0 && t.length - i <= Th; i--) {
		let e = t[i];
		if (Mh(e)) r.unshift(e);
		else break;
	}
	if (r.length < 2) return [];
	let a = r.every((e) => Oh.test(e));
	if (!a && r.every((e) => Ah.test(e))) return [];
	let o = t[i] ?? "";
	!o.trim() && i > 0 && (o = t[i - 1] ?? "");
	let s = Eh.test(o) && !Dh.test(o) && o.trim().length <= 40 || /^\s*(?:选项|选择)/.test(r[0]);
	if (!a && !s || a && !s && !/^\s*(?:[（(]?1[）).、]|选项)/.test(r[0])) return [];
	let c = n(r);
	return c.length >= 2 ? c : [];
}
var Ih = Object.freeze([
	10,
	11,
	12,
	13,
	14,
	15,
	16,
	18,
	20,
	22,
	24,
	26,
	28,
	30
]);
function Lh() {
	return {
		bodyFallback: !0,
		clickAction: "send",
		fontSize: 14
	};
}
function Rh(e) {
	let t = e && typeof e == "object" ? e : {}, n = Math.round(Number(t.fontSize));
	return {
		bodyFallback: t.bodyFallback !== !1,
		clickAction: t.clickAction === "fill" ? "fill" : "send",
		fontSize: Number.isFinite(n) && n >= 10 && n <= 30 ? n : 14
	};
}
function zh(e) {
	let t = /^(?:Digit|Numpad)([1-9])$/.exec(e);
	return t ? Number(t[1]) - 1 : -1;
}
function Bh(e, t, n, r) {
	let i = null;
	for (let n of e) n.floor === t && n.event.kind === "choice" && (i = n.event.options);
	if (i?.length) return {
		floor: t,
		source: "tag",
		options: i
	};
	if (!r || n == null) return null;
	let a = Fh(n);
	return a.length ? {
		floor: t,
		source: "body",
		options: a
	} : null;
}
function Vh(e) {
	return !e.generating && !e.latestIsUser && e.floor >= 0 && e.floor === e.latestFloor && e.atFloorEnd;
}
// src/ui/window/model.ts
var Hh = Object.freeze([
	["pc", "电脑浮窗"],
	["mobile", "窄屏浮窗"],
	["overlay", "全屏遮罩"]
]);
function Uh(e) {
	return Hh.some(([t]) => t === e) ? e : "pc";
}
function Wh(e) {
	return e !== "overlay";
}
var Gh = Object.freeze({
	pc: {
		width: 900,
		height: 540
	},
	mobile: {
		width: 480,
		height: 680
	}
}), Kh = 1.5, qh = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function Jh(e, t, n) {
	if (!t || Math.min(e.width, e.height) < 600) return 1;
	let r = Gh[n], i = Math.min((e.width - 32) / r.width, (e.height - 16 - 24) / r.height);
	return Math.min(Kh, Math.max(1, i));
}
function Yh(e, t) {
	let n = Math.max(240, t.width - 32), r = Math.max(180, t.height - 32), i = Math.round(qh(e.width, Math.min(240, n), n)), a = Math.round(qh(e.height, Math.min(180, r), r));
	return {
		width: i,
		height: a,
		left: Math.round(qh(e.left, t.left + 8, t.left + t.width - i - 8)),
		top: Math.round(qh(e.top, t.top + 8, t.top + t.height - a - 8))
	};
}
function Xh(e, t, n = !1) {
	let r = Gh[e], i = Jh(t, n, e), a = Math.min(Math.round(r.width * i), t.width - 32), o = Math.min(Math.round(r.height * i), t.height - 16 - 24);
	return Yh({
		width: a,
		height: o,
		left: t.left + (t.width - a) / 2,
		top: t.top + t.height - 24 - o
	}, t);
}
function Zh(e, t, n, r) {
	return Yh({
		...e,
		left: e.left + t,
		top: e.top + n
	}, r);
}
var Qh = Object.freeze([
	"nw",
	"ne",
	"sw",
	"se"
]);
function $h(e, t, n, r, i) {
	let a = e.left + e.width, o = e.top + e.height, { left: s, top: c, width: l, height: u } = e;
	return t.includes("w") ? (s = qh(e.left + n, i.left + 8, a - 240), l = a - s) : l = qh(e.width + n, 240, i.left + i.width - 8 - e.left), t.includes("n") ? (c = qh(e.top + r, i.top + 8, o - 180), u = o - c) : u = qh(e.height + r, 180, i.top + i.height - 8 - e.top), {
		left: Math.round(s),
		top: Math.round(c),
		width: Math.round(l),
		height: Math.round(u)
	};
}
var eg = "stgal.window:";
function tg(e) {
	let t = e && typeof e == "object" ? e : null;
	if (!t) return null;
	let n = [
		t.left,
		t.top,
		t.width,
		t.height
	].map(Number);
	if (!n.every(Number.isFinite) || n[2] <= 0 || n[3] <= 0) return null;
	let [r, i, a, o] = n;
	return {
		left: r,
		top: i,
		width: a,
		height: o
	};
}
function ng(e, t = globalThis.localStorage) {
	try {
		let n = t?.getItem(eg + e);
		return n ? tg(JSON.parse(n)) : null;
	} catch {
		return null;
	}
}
function rg(e, t, n = globalThis.localStorage) {
	try {
		n?.setItem(eg + e, JSON.stringify(t));
	} catch {}
}
function ig(e, t, n, r = !1) {
	return n ? Yh(n, t) : Xh(e, t, r);
}
// src/stage/script.ts
var ag = Object.freeze({
	location: "",
	time: "",
	weather: ""
});
function og(e) {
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
function sg(e) {
	return e.event.kind !== "scene" && e.event.kind !== "bgm" && e.event.kind !== "choice";
}
function cg(e, t) {
	let n = { ...ag }, r = Math.min(t, e.length - 1);
	for (let t = 0; t <= r; t++) {
		let r = e[t]?.event;
		r?.kind === "scene" && (n = lg(n, r));
	}
	return n;
}
function lg(e, t) {
	return {
		location: t.location || e.location,
		time: t.time || e.time,
		weather: t.weather || e.weather
	};
}
function ug(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e[n];
		if (t && sg(t)) return n;
	}
	return -1;
}
function dg(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t && sg(t)) return n;
	}
	return -1;
}
function fg(e) {
	return dg(e, e.length);
}
function pg(e) {
	let t = Math.round(Number(e));
	return Number.isFinite(t) && t >= 1 && t <= 5 ? t : 4;
}
var mg = Object.freeze([
	50,
	55,
	60,
	65,
	70,
	75,
	80,
	85,
	90,
	95,
	100
]);
function hg(e, t) {
	let n = Number(e);
	return mg.includes(n) ? n : t;
}
var gg = Object.freeze({
	avatarStyle: [
		"card",
		"circle",
		"break-square",
		"break-circle",
		"break-diamond"
	],
	userSide: ["same", "right"],
	moodSize: [
		"m",
		"l",
		"s"
	],
	edge: [
		"normal",
		"flush",
		"wide"
	]
});
function _g(e, t) {
	let n = gg[e];
	return n.includes(t) ? t : n[0];
}
function vg(e, t) {
	return e && t > 0 && t <= 640;
}
var yg = /* @__PURE__ */ new Set([
	"image",
	"item",
	"challenge",
	"mahjong"
]);
function bg(e) {
	return yg.has(e.event.kind);
}
function xg(e, t) {
	return t.kind === "scene" && !!(t.location && t.location !== e.location || t.time && t.time !== e.time);
}
function Sg(e, t, n) {
	let r = e[t];
	if (!r) return -1;
	if (bg(r)) return t;
	let i = cg(e, t), a = t, o = 1;
	for (let s = t + 1; s < e.length && o < n; s++) {
		let t = e[s];
		if (t.floor !== r.floor) break;
		let n = t.event;
		if (n.kind === "scene") {
			if (xg(i, n)) break;
			i = cg(e, s);
		} else if (sg(t)) {
			if (bg(t)) break;
			a = s, o++;
		}
	}
	return a;
}
function Cg(e, t, n) {
	let r = e[t];
	if (!r) return -1;
	let i = t;
	for (let n = dg(e, t); n >= 0 && e[n].floor === r.floor; n = dg(e, n)) i = n;
	for (;;) {
		let r = Sg(e, i, n);
		if (r >= t) return i;
		let a = ug(e, r);
		if (a < 0) return i;
		i = a;
	}
}
function wg(e, t, n) {
	let r = e[t];
	if (r && sg(r)) {
		let r = Sg(e, Cg(e, t, n), n);
		if (r > t) return r;
	}
	let i = ug(e, t);
	return i < 0 ? -1 : Sg(e, i, n);
}
function Tg(e, t, n) {
	let r = Cg(e, t, n);
	return r < 0 ? -1 : dg(e, r);
}
function Eg(e) {
	let t = e.event;
	return t.kind === "say" || t.kind === "thought" ? t.character : t.kind === "narration" && e.isUser ? e.speaker : "";
}
function Dg(e, t, n, r = (e) => e) {
	let i = [], a = {
		location: "",
		time: "",
		weather: ""
	}, o = "", s = "";
	for (let c of e) {
		let e = c.event;
		if (e.kind === "scene") {
			xg(a, e) && (o = [e.time && e.time !== a.time ? e.time : "", e.location || a.location].filter(Boolean).join(" · ")), a = {
				location: e.location || a.location,
				time: e.time || a.time,
				weather: e.weather || a.weather
			};
			continue;
		}
		if (!sg(c) || c.index > t && !n(c)) continue;
		let l = i[i.length - 1], u = i.length ? o : "", d = Eg(c), f = e.kind === "say" || e.kind === "thought" ? e.mood : "", p = f ? r(f) || f : "", m = !(!l || u || !d || l.step.floor !== c.floor || l.speaker !== d || p && p !== s);
		m || (s = p), i.push({
			step: c,
			scene: u,
			speaker: d,
			mood: f,
			cont: m
		}), o = "";
	}
	return i;
}
var Og = Object.freeze([
	"#ff8a7a",
	"#8fb4ff",
	"#f2b85b",
	"#7fd1b0",
	"#d59cff",
	"#ff9ec7"
]);
function kg(e) {
	let t = 0;
	for (let n of e) t = t * 31 + n.codePointAt(0) >>> 0;
	return Og[t % Og.length];
}
// src/host/settings.ts
var Ag = "stgal";
function jg() {
	return {
		version: 1,
		enabled: !0,
		entry: {
			wand: !0,
			qr: !0
		},
		layout: "adv",
		reader: Pg({ window: "pc" }),
		modules: {},
		prompt: {
			enabled: !0,
			depth: 1
		},
		theme: Wd(),
		toolbar: Np(),
		sprite: em(),
		scene: ch(),
		choices: Lh(),
		draw: {
			channel: "auto",
			width: 832,
			height: 1216,
			nai: t()
		},
		cg: {
			auto: !1,
			width: 1216,
			height: 832,
			negativePrompt: Lg
		},
		studio: {
			dna: [],
			moods: [...hf],
			cutout: !0,
			tolerance: 40,
			strength: .5
		},
		bgm: {
			volume: .6,
			muted: !1,
			foregroundOnly: !0
		},
		stats: Wf(),
		shop: Sf(),
		live2d: hp(null)
	};
}
function Mg(e) {
	let t = e.ctx().extensionSettings, n = Ng(t.stgal ?? {});
	return t[Ag] = n, n;
}
function Ng(e) {
	let t = jg();
	if (!e || typeof e != "object") return t;
	let n = e.entry && typeof e.entry == "object" ? e.entry : {};
	return {
		version: 1,
		enabled: e.enabled !== !1,
		entry: {
			wand: n.wand !== !1,
			qr: n.qr !== !1
		},
		layout: e.layout === "nvl" || e.layout === "log" ? e.layout : "adv",
		reader: Pg(e.reader),
		modules: e.modules && typeof e.modules == "object" ? { ...e.modules } : {},
		prompt: Hg(e.prompt),
		theme: Jd(e.theme),
		toolbar: Lp(e.toolbar),
		sprite: im(e.sprite),
		scene: mh(e.scene),
		choices: Rh(e.choices),
		draw: Vg(e.draw),
		cg: Rg(e.cg),
		studio: Ig(e.studio),
		bgm: Fg(e.bgm),
		stats: Kf(e.stats),
		shop: Tf(e.shop),
		live2d: hp(e.live2d)
	};
}
function Pg(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		window: Uh(t.window),
		perTap: pg(t.perTap),
		autoLog: t.autoLog === !0,
		veil: hg(t.veil, 85),
		density: hg(t.density, 100),
		userAvatar: t.userAvatar !== !1,
		userSide: _g("userSide", t.userSide),
		avatarStyle: _g("avatarStyle", t.avatarStyle),
		chip: t.chip !== !1,
		moodSize: _g("moodSize", t.moodSize),
		scrubber: t.scrubber === !0,
		edge: _g("edge", t.edge)
	};
}
function Fg(e) {
	let t = e && typeof e == "object" ? e : {}, n = Math.round(Number(t.volume) * 100) / 100;
	return {
		volume: Number.isFinite(n) && n >= 0 && n <= 1 ? n : .6,
		muted: t.muted === !0,
		foregroundOnly: t.foregroundOnly !== !1
	};
}
function Ig(e) {
	let t = e && typeof e == "object" ? e : {}, n = [];
	for (let e of Array.isArray(t.dna) ? t.dna : []) {
		let t = xf(e);
		t && !n.some((e) => e.name === t.name) && n.push(t);
	}
	let r = Array.isArray(t.moods) ? t.moods.filter((e) => typeof e == "string" && mf.includes(e)) : [...hf], i = Math.round(Number(t.tolerance)), a = Math.round(Number(t.strength) * 100) / 100;
	return {
		dna: n,
		moods: r.length ? [...new Set(r)] : [...hf],
		cutout: t.cutout !== !1,
		tolerance: Number.isFinite(i) && i >= 0 && i <= 160 ? i : 40,
		strength: Number.isFinite(a) && a >= .1 && a <= .9 ? a : .5
	};
}
var Lg = "lowres, bad anatomy, bad hands, text, watermark, signature";
function Rg(e) {
	let t = e && typeof e == "object" ? e : {};
	return {
		auto: t.auto === !0,
		width: Bg(t.width, 1216),
		height: Bg(t.height, 832),
		negativePrompt: typeof t.negativePrompt == "string" ? t.negativePrompt.slice(0, 2e3) : Lg
	};
}
var zg = [
	"auto",
	"xiaobaix",
	"nai"
];
function Bg(e, t) {
	let n = Math.round(Number(e) / 64) * 64;
	return Number.isFinite(n) && n >= 256 && n <= 2048 ? n : t;
}
function Vg(e) {
	let n = e && typeof e == "object" ? e : {}, r = n.nai && typeof n.nai == "object" ? n.nai : {}, i = t(), a = (e, t) => typeof e == "string" && e.trim() ? e.trim() : t, o = (e, t, n, r) => {
		let i = Number(e);
		return Number.isFinite(i) && i >= n && i <= r ? i : t;
	};
	return {
		channel: zg.includes(n.channel) ? n.channel : "auto",
		width: Bg(n.width, 832),
		height: Bg(n.height, 1216),
		nai: {
			endpoint: a(r.endpoint, i.endpoint).replace(/\/+$/, ""),
			key: typeof r.key == "string" ? r.key.trim() : "",
			model: a(r.model, i.model),
			steps: Math.round(o(r.steps, i.steps, 1, 50)),
			scale: o(r.scale, i.scale, 0, 10),
			sampler: a(r.sampler, i.sampler),
			noiseSchedule: a(r.noiseSchedule, i.noiseSchedule)
		}
	};
}
function Hg(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.depth);
	return {
		enabled: t.enabled !== !1,
		depth: Number.isInteger(n) && n >= 0 && n <= 100 ? n : 1
	};
}
function Ug(e) {
	e.ctx().saveSettingsDebounced();
}
export { lm as $, Pf as $t, Vh as A, _p as At, wh as B, ep as Bt, Wh as C, Np as Ct, rg as D, Vp as Dt, $h as E, Up as Et, rh as F, Lf as Ft, Sh as G, tp as Gt, hh as H, sp as Ht, ih as I, Ff as It, bm as J, Mf as Jt, Ch as K, qf as Kt, dh as L, op as Lt, Rh as M, gp as Mt, th as N, vp as Nt, Ih as O, lp as Ot, nh as P, If as Pt, eh as Q, Af as Qt, yh as R, rp as Rt, ig as S, Kp as St, Zh as T, Lp as Tt, fh as U, ap as Ut, mh as V, cp as Vt, _h as W, ip as Wt, $m as X, Df as Xt, xm as Y, Tf as Yt, Xm as Z, Ef as Zt, dg as _, Ad as _n, Op as _t, mg as a, yf as an, tm as at, Hh as b, Dp as bt, Dg as c, ff as cn, hm as ct, Tg as d, Vd as dn, ym as dt, kf as en, cm as et, ag as f, ef as fn, _m as ft, ug as g, Ed as gn, sm as gt, fg as h, Nd as hn, rm as ht, gg as i, xf as in, Zp as it, Bh as j, hp as jt, zh as k, Sp as kt, kg as l, cf as ln, mm as lt, sg as m, Jd as mn, dm as mt, Ng as n, vf as nn, Jp as nt, vg as o, sf as on, pm as ot, og as p, rf as pn, im as pt, vh as q, np as qt, Ug as r, bf as rn, Xp as rt, Cg as s, lf as sn, $p as st, Mg as t, mf as tn, qp as tt, wg as u, uf as un, vm as ut, cg as v, le as vn, wp as vt, ng as w, Bp as wt, Yh as x, Rp as xt, Qh as y, ge as yn, Mp as yt, bh as z, Jf as zt };
