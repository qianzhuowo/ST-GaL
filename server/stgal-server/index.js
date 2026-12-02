'use strict';
// ST-GaL 服务端插件：把扩展的出图请求转发到白名单里的站点（解决浏览器 CORS）。
// 路由（挂在 /api/plugins/stgal 下，沿用 ST 的登录与 CSRF 校验）：
//   GET  /status  → { ok, version, sites }
//   PUT  /sites   → 管理员修改白名单 { sites: [{ host, insecure?, allowHttp? }] }
//   POST /forward → { url, method?, headers?, bodyText? | bodyBase64? }，原样返回上游状态码/类型/字节
// 安全边界：只转发到白名单 host；只透传 Authorization / Content-Type / Accept；
//   自签证书（insecure）与明文 HTTP（allowHttp）都按站点单独开启，绝不全局关闭校验。
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const https = require('node:https');

const VERSION = '0.1.0';
const SITES_FILE = path.join(__dirname, 'sites.json');
const DEFAULT_SITES = [{ host: 'image.novelai.net', insecure: false, allowHttp: false }];
const PASS_HEADERS = ['authorization', 'content-type', 'accept'];
const MAX_REQUEST = 32 * 1024 * 1024;
const MAX_RESPONSE = 64 * 1024 * 1024;
const TIMEOUT_MS = 180000;
const HOST_RE = /^[a-z0-9.-]+(:\d{1,5})?$/;

const info = {
    id: 'stgal',
    name: 'ST-GaL Server',
    description: 'ST-GaL 出图转发：把请求转发到白名单站点（NovelAI 兼容端点等），解决浏览器跨域限制。',
};

function normalizeSite(raw) {
    const host = String(raw?.host ?? '').trim().toLowerCase();
    if (!HOST_RE.test(host)) return null;
    return { host, insecure: raw?.insecure === true, allowHttp: raw?.allowHttp === true };
}

function normalizeSites(list) {
    const out = [];
    for (const item of Array.isArray(list) ? list : []) {
        const site = normalizeSite(item);
        if (site && !out.some((s) => s.host === site.host)) out.push(site);
    }
    return out;
}

function loadSites() {
    try {
        return normalizeSites(JSON.parse(fs.readFileSync(SITES_FILE, 'utf8')).sites);
    } catch {
        return DEFAULT_SITES.map((s) => ({ ...s }));
    }
}

function saveSites(sites) {
    const tmp = `${SITES_FILE}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify({ sites }, null, 2), 'utf8');
    fs.renameSync(tmp, SITES_FILE);
}

/** url → 命中的站点（协议也要符合站点设置），否则 null */
function matchSite(sites, rawUrl) {
    let url;
    try {
        url = new URL(rawUrl);
    } catch {
        return null;
    }
    const site = sites.find((s) => s.host === url.host.toLowerCase());
    if (!site) return null;
    if (url.protocol === 'https:') return { site, url };
    if (url.protocol === 'http:' && site.allowHttp) return { site, url };
    return null;
}

/** 读 JSON 请求体：ST 若已解析就直接用，否则自己读流 */
function readJson(req) {
    if (req.body && typeof req.body === 'object' && Object.keys(req.body).length) return Promise.resolve(req.body);
    return new Promise((resolve, reject) => {
        const chunks = [];
        let size = 0;
        req.on('data', (c) => {
            size += c.length;
            if (size > MAX_REQUEST) {
                reject(Object.assign(new Error('请求体过大'), { status: 413 }));
                req.destroy();
                return;
            }
            chunks.push(c);
        });
        req.on('end', () => {
            try {
                resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
            } catch {
                reject(Object.assign(new Error('请求体不是有效 JSON'), { status: 400 }));
            }
        });
        req.on('error', reject);
    });
}

function fail(res, status, message) {
    res.status(status).set('x-stgal-error', encodeURIComponent(message)).json({ error: message });
}

function forward({ site, url }, method, headers, body, onAbort) {
    const lib = url.protocol === 'https:' ? https : http;
    return new Promise((resolve, reject) => {
        const upstream = lib.request({
            method,
            protocol: url.protocol,
            hostname: url.hostname,
            port: url.port || undefined,
            path: `${url.pathname}${url.search}`,
            headers: { ...headers, ...(body ? { 'content-length': body.length } : {}) },
            rejectUnauthorized: !site.insecure,
            timeout: TIMEOUT_MS,
        }, (response) => {
            const chunks = [];
            let size = 0;
            response.on('data', (c) => {
                size += c.length;
                if (size > MAX_RESPONSE) {
                    upstream.destroy(new Error('上游响应过大'));
                    return;
                }
                chunks.push(c);
            });
            response.on('end', () => resolve({ status: response.statusCode ?? 502, type: response.headers['content-type'] ?? 'application/octet-stream', body: Buffer.concat(chunks) }));
            response.on('error', reject);
        });
        upstream.on('timeout', () => upstream.destroy(new Error('上游超时')));
        upstream.on('error', reject);
        onAbort(() => upstream.destroy(new Error('客户端已取消')));
        if (body) upstream.write(body);
        upstream.end();
    });
}

async function init(router) {
    let sites = loadSites();

    router.get('/status', (_req, res) => {
        res.json({ ok: true, version: VERSION, sites });
    });

    router.put('/sites', async (req, res) => {
        if (req.user && req.user.profile && req.user.profile.admin === false) return fail(res, 403, '只有管理员可以修改转发白名单');
        try {
            const data = await readJson(req);
            const next = normalizeSites(data.sites);
            saveSites(next);
            sites = next;
            res.json({ ok: true, sites });
        } catch (error) {
            fail(res, error.status ?? 500, error.message);
        }
    });

    router.post('/forward', async (req, res) => {
        let data;
        try {
            data = await readJson(req);
        } catch (error) {
            return fail(res, error.status ?? 400, error.message);
        }
        const target = matchSite(sites, data.url);
        if (!target) {
            let host = '';
            try { host = new URL(data.url).host; } catch { /* 无效地址 */ }
            return fail(res, 403, host ? `${host} 不在 stgal-server 转发白名单内（或协议不被允许）` : '无效的目标地址');
        }
        const method = String(data.method ?? 'POST').toUpperCase();
        if (!['GET', 'POST'].includes(method)) return fail(res, 400, `不支持的方法 ${method}`);
        const headers = {};
        for (const [k, v] of Object.entries(data.headers ?? {})) {
            if (PASS_HEADERS.includes(k.toLowerCase()) && typeof v === 'string') headers[k.toLowerCase()] = v;
        }
        const body = typeof data.bodyBase64 === 'string' ? Buffer.from(data.bodyBase64, 'base64')
            : typeof data.bodyText === 'string' ? Buffer.from(data.bodyText, 'utf8') : null;
        let aborted = false;
        let abortUpstream = null;
        res.on('close', () => {
            if (!res.writableFinished) {
                aborted = true;
                abortUpstream?.();
            }
        });
        try {
            const result = await forward(target, method, headers, body, (fn) => { abortUpstream = fn; });
            if (aborted) return;
            res.status(result.status).set('content-type', result.type).set('x-stgal-upstream', '1').send(result.body);
        } catch (error) {
            if (aborted) return;
            fail(res, 502, `转发到 ${target.url.host} 失败：${error.message}`);
        }
    });

    console.log(`[stgal-server] v${VERSION} 已加载，白名单：${sites.map((s) => s.host).join(', ') || '（空）'}`);
}

async function exit() {}

module.exports = { info, init, exit, _internal: { normalizeSites, matchSite } };
