// src/modules/hello/index.ts
var e = {
	id: "hello",
	activate({ host: e }) {
		console.info(`[ST-GaL] hello 模块已激活（宿主：${e.kind}，chunk 懒加载链路正常）`), globalThis.__ST_GAL_HELLO__ = !0;
	},
	deactivate() {
		delete globalThis.__ST_GAL_HELLO__;
	}
};
export { e as default };
