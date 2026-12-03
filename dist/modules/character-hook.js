import { v as e } from "./reactivity.esm-bundler.js";
// src/state/character-hook.ts
var t = e(null);
function n(e) {
	t.value = e ? Object.freeze({ ...e }) : null;
}
function r(e) {
	return t.value?.[e]?.outfit ?? "";
}
export { t as n, r, n as t };
