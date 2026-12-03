// Live2D 渲染脚本：只在 sandbox="allow-scripts" 的 srcdoc iframe 内运行，PIXI 与 Cubism 不进宿主页面。
// 移植自 qzGaLSystem visual/igs-ui/live2d-frame.js（已获授权），只保留 Cubism 3+ 与本地模型包：
//   父页面 postMessage 发来 { package: { entry, files }, runtime, action, layout, paused }；
//   沙箱是 opaque origin，读不到父页面的 blob URL，所以模型文件在 iframe 里自己生成 blob URL。
// 回报：boot → ready / error（含 WebGL 上下文丢失）/ warning / action。

export function live2dFrameDocument(channel: string): string {
    return '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}canvas{display:block}</style>'
        + '<script>(' + live2dFrameMain.toString() + ')(' + JSON.stringify(channel) + ')<\/script>';
}

/* 以下函数被 toString() 注入 iframe：不能引用模块作用域里的任何东西 */
function live2dFrameMain(channel: string): void {
    const w = window as any;
    let app: any = null;
    let model: any = null;
    let state: any = null;
    let loading = false;
    let destroyed = false;
    let lastAction = '';
    let actionVersion = 0;
    let actionBusy = false;
    const objectUrls: string[] = [];
    const report = (type: string, extra: Record<string, unknown> = {}) => parent.postMessage({ channel, type, ...extra }, '*');
    const script = (src: string) => new Promise<void>((resolve, reject) => {
        const el = document.createElement('script');
        el.src = src;
        el.onload = () => resolve();
        el.onerror = () => reject(new Error('运行库加载失败：' + src));
        document.head.append(el);
    });

    function layout(): void {
        if (!model || !state) return;
        const box = state.layout || {};
        const h = innerHeight * Number(box.scale || 100) / 100;
        const ratio = h / model.internalModel.height;
        model.scale.set(ratio);
        model.position.set((innerWidth - model.internalModel.width * ratio) * Number(box.posX ?? 50) / 100, (innerHeight - h) * Number(box.posY ?? 100) / 100);
    }

    async function applyAction(): Promise<void> {
        if (!model || destroyed) return;
        const key = JSON.stringify(state.action || {});
        if (key === lastAction) return;
        lastAction = key;
        actionVersion++;
        if (actionBusy) return;
        actionBusy = true;
        try {
            // 串行应用，只追最新一页：慢的旧表情/动作不能最后覆盖新的
            while (!destroyed) {
                const version = actionVersion;
                const action = state.action || {};
                const mm = model.internalModel.motionManager;
                mm.stopAllMotions();
                const em = mm.expressionManager;
                if (em) {
                    // 0.4.0 的 resetExpression 不清 currentExpression，需要同时复位，否则「微笑→默认→微笑」会被当成重复表情忽略
                    em.reserveExpressionIndex = -1;
                    em.currentExpression = em.defaultExpression;
                    em.resetExpression();
                }
                if (action.expression) {
                    const ok = await model.expression(action.expression);
                    if (destroyed) return;
                    if (version !== actionVersion) continue;
                    if (!ok) report('warning', { message: '表情不存在：' + action.expression });
                }
                if (action.motion) {
                    const ok = await model.motion(action.motion, action.index || 0, 3);
                    if (destroyed) return;
                    if (version !== actionVersion) continue;
                    if (!ok) report('warning', { message: '动作不存在：' + action.motion + '[' + (action.index || 0) + ']' });
                }
                report('action', { action });
                break;
            }
        } finally {
            actionBusy = false;
        }
    }

    function update(): void {
        if (!app || !model) return;
        layout();
        const paused = Boolean(state.paused);
        if (model.autoUpdate !== !paused) model.autoUpdate = !paused;
        if (paused) app.stop();
        else app.start();
        applyAction().catch((e) => report('warning', { message: String(e?.message || e) }));
        if (paused) app.render();
    }

    async function load(): Promise<void> {
        const pkg = state.package;
        const definition = JSON.parse(new TextDecoder().decode(pkg.files[pkg.entry]));
        const base = 'https://stgal-local.invalid/' + pkg.entry.split('/').map(encodeURIComponent).join('/');
        definition.url = base;
        const urls = new Map<string, string>();
        const types: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', json: 'application/json', wav: 'audio/wav', mp3: 'audio/mpeg' };
        const localUrl = (path: string) => {
            const key = decodeURIComponent(new URL(String(path).replace(/\\/g, '/'), base).pathname.slice(1));
            if (!Object.prototype.hasOwnProperty.call(pkg.files, key)) throw new Error('缺少模型文件：' + path);
            if (!urls.has(key)) {
                const url = URL.createObjectURL(new Blob([pkg.files[key]], { type: types[key.split('.').pop()!.toLowerCase()] || 'application/octet-stream' }));
                urls.set(key, url);
                objectUrls.push(url);
            }
            return urls.get(key)!;
        };
        const rewrite = (obj: any, key: string | number) => {
            if (obj?.[key]) obj[key] = localUrl(obj[key]);
        };
        const r = definition.FileReferences;
        for (const key of ['Moc', 'Physics', 'Pose', 'UserData', 'DisplayInfo']) rewrite(r, key);
        for (let i = 0; i < (r.Textures || []).length; i++) rewrite(r.Textures, i);
        for (const e of r.Expressions || []) rewrite(e, 'File');
        for (const list of Object.values(r.Motions || {}) as any[]) for (const m of list) { rewrite(m, 'File'); rewrite(m, 'Sound'); }

        const rt = state.runtime;
        await script(rt.pixi);
        if (destroyed) return;
        await script(rt.core);
        if (destroyed) return;
        await script(rt.display);
        if (destroyed) return;
        app = new w.PIXI.Application({ resizeTo: window, backgroundAlpha: 0, antialias: true, resolution: Math.min(devicePixelRatio || 1, 2), autoDensity: true, autoStart: false });
        app.view.addEventListener('webglcontextlost', (e: Event) => {
            e.preventDefault();
            report('error', { message: 'WebGL 上下文丢失' });
        });
        document.body.append(app.view);
        model = await w.PIXI.live2d.Live2DModel.from(definition, { autoInteract: false, autoUpdate: false });
        if (destroyed) return;
        app.stage.addChild(model);
        addEventListener('resize', layout);
        report('ready', {
            expressions: (r.Expressions || []).map((e: any) => e.Name).filter(Boolean),
            motions: Object.keys(r.Motions || {}),
        });
        update();
    }

    addEventListener('message', (event) => {
        const data = event.data;
        if (event.source !== parent || data?.channel !== channel || data.type !== 'update') return;
        state = { ...(state || {}), ...data.state };
        if (model) return update();
        if (loading || !state.package) return;
        loading = true;
        load().catch((e) => report('error', { message: String(e?.message || e) }));
    });
    addEventListener('pagehide', () => {
        destroyed = true;
        try { model?.destroy(); app?.destroy(true, { children: true, texture: true, baseTexture: true }); } catch { /* 已销毁 */ }
        for (const url of objectUrls) URL.revokeObjectURL(url);
    });
    report('boot');
}
