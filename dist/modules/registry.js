// src/modules/registry.ts
var e = /* @__PURE__ */ new Map();
function t(t, n) {
	e.has(t) || e.set(t, {
		id: t,
		load: n,
		instance: null,
		active: !1
	});
}
function n(e) {
	return document.querySelector(`#stgal-settings [data-stgal="${e}-panel"]`);
}
function r() {
	for (let t of e.values()) if (t.active) try {
		t.instance?.renderPanel?.();
	} catch (e) {
		console.error(`[ST-GaL] 模块 ${t.id} 面板渲染失败`, e);
	}
}
async function i(t) {
	for (let n of e.values()) {
		let e = t.settings.enabled && t.settings.modules[n.id] === !0;
		if (e && !n.active) try {
			n.instance ??= (await n.load()).default, await n.instance.activate(t), n.active = !0;
		} catch (e) {
			console.error(`[ST-GaL] 模块 ${n.id} 加载失败`, e);
		}
		else if (!e && n.active) try {
			await n.instance?.deactivate?.();
		} finally {
			n.active = !1;
		}
	}
}
export { i, n, r, t };
