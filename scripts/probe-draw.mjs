// M5 探测：在宿主页面里直连 NAI 兼容端点（看 CORS）、/proxy、小白x 状态。
// 用法：$env:STGAL_NAI_KEY='...'; node scripts/probe-draw.mjs [--tt]
import { openSession, isTT } from './lib/session.mjs';
import { local } from './lib/local-config.mjs';

const KEY = process.env.STGAL_NAI_KEY ?? '';
const session = await openSession();
try {
    const result = await session.page.evaluate(async ([key, base]) => {
        const out = {};
        try {
            const r = await fetch(`${base}/user/subscription`, { headers: { Authorization: `Bearer ${key}` } });
            out.direct = `${r.status} ${(await r.text()).slice(0, 60)}`;
        } catch (e) {
            out.direct = `ERR ${e.message}`;
        }
        try {
            const r = await fetch(`/proxy/${base}/user/subscription`, { headers: { Authorization: `Bearer ${key}` } });
            out.proxy = `${r.status} ${r.headers.get('content-type')} ${(await r.text()).slice(0, 60)}`;
        } catch (e) {
            out.proxy = `ERR ${e.message}`;
        }
        const draw = window.xiaobaixDraw;
        out.xiaobaix = draw ? JSON.stringify(await draw.getStatus?.()).slice(0, 300) : 'absent';
        out.xiaobaixKeys = draw ? Object.keys(draw).join(',') : '';
        out.xiaobaixProvider = draw?.getProvider?.() ?? null;
        out.tauriRunning = Boolean(window.__TAURI_RUNNING__ || window.__TAURI_INTERNALS__);
        out.ttApi = window.__TAURITAVERN__ ? Object.keys(window.__TAURITAVERN__.api ?? window.__TAURITAVERN__).join(',') : '';
        return out;
    }, [KEY, local.naiEndpoint]);
    console.log(isTT ? '[tt]' : '[ST]', JSON.stringify(result, null, 2));
} finally {
    await session.close();
}
