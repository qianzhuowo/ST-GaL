// M8 插件独立验证：用 SillyTavern 自带的 express 挂载 stgal-server（复制到临时目录，不动仓库与 ST），
// 真实转发到 NAI 兼容端点。不需要重启 ST。
// 用法：$env:STGAL_NAI_KEY='...'; node scripts/verify-m8-plugin.mjs
import { createRequire } from 'node:module';
import { cpSync, mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createChecker } from './lib/session.mjs';
import { local, need } from './lib/local-config.mjs';

const KEY = process.env.STGAL_NAI_KEY ?? '';
const ENDPOINT = local.naiEndpoint;
const ST_ROOT = need('stRoot', local.stRoot);
const checker = createChecker();
const { check } = checker;

const dir = mkdtempSync(join(tmpdir(), 'stgal-server-'));
cpSync(resolve('server/stgal-server'), dir, { recursive: true });
const require = createRequire(join(ST_ROOT, 'package.json'));
const express = require('express');
const plugin = createRequire(join(dir, 'index.js'))(join(dir, 'index.js'));

const app = express();
let asAdmin = false;
app.use((req, _res, next) => { req.user = { profile: { admin: asAdmin } }; next(); });
const router = express.Router();
await plugin.init(router);
app.use('/api/plugins/stgal', router);
const server = app.listen(0);
const base = `http://127.0.0.1:${server.address().port}/api/plugins/stgal`;
const json = (method, path, body) => fetch(`${base}${path}`, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });

try {
    check('插件信息合法', plugin.info.id === 'stgal' && typeof plugin.info.name === 'string' && typeof plugin.info.description === 'string');
    const status = await (await json('GET', '/status')).json();
    check('默认白名单只有 image.novelai.net', status.ok && status.sites.length === 1 && status.sites[0].host === 'image.novelai.net', JSON.stringify(status.sites));

    const host = new URL(ENDPOINT).host;
    const nai = { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', Cookie: 'x=1', 'X-Evil': '1' };
    const denied = await json('POST', '/forward', { url: `${ENDPOINT}/user/subscription`, method: 'GET', headers: nai });
    check('白名单外站点 403 且带错误头', denied.status === 403 && decodeURIComponent(denied.headers.get('x-stgal-error') ?? '').includes(host), `${denied.status}`);

    const ssrf = await json('POST', '/forward', { url: 'http://127.0.0.1:8000/', method: 'GET' });
    check('拒绝转发到本机/内网', ssrf.status === 403);

    const nonAdmin = await json('PUT', '/sites', { sites: [{ host: 'image.novelai.net' }, { host }] });
    check('非管理员不能改白名单', nonAdmin.status === 403);
    asAdmin = true;
    const put = await (await json('PUT', '/sites', { sites: [{ host: 'image.novelai.net' }, { host }, { host: 'bad host!' }] })).json();
    check('管理员加入站点（非法 host 被丢弃）', put.sites.map((s) => s.host).join(',') === `image.novelai.net,${host}`);
    check('白名单写入插件目录 sites.json', JSON.parse(readFileSync(join(dir, 'sites.json'), 'utf8')).sites.length === 2);

    const httpDenied = await json('POST', '/forward', { url: `http://${host}/user/subscription`, method: 'GET' });
    check('未开 allowHttp 时拒绝明文 HTTP', httpDenied.status === 403);

    if (!KEY) {
        check('真实转发（需 STGAL_NAI_KEY）', false, '未设置密钥，跳过');
    } else {
        const sub = await json('POST', '/forward', { url: `${ENDPOINT}/user/subscription`, method: 'GET', headers: nai });
        const subBody = await sub.json().catch(() => null);
        check('转发 GET /user/subscription', sub.status === 200 && sub.headers.get('x-stgal-upstream') === '1' && subBody?.tier !== undefined, `HTTP ${sub.status} tier=${subBody?.tier}`);

        const started = Date.now();
        const payload = {
            input: '1girl, solo, smile, upper body, simple background', model: 'nai-diffusion-4-5-full', action: 'generate',
            parameters: { params_version: 3, width: 832, height: 1216, scale: 5, sampler: 'k_euler_ancestral', steps: 23, n_samples: 1, seed: 20261204,
                ucPreset: 0, qualityToggle: true, noise_schedule: 'karras', negative_prompt: 'lowres',
                v4_prompt: { caption: { base_caption: '1girl, solo, smile, upper body, simple background', char_captions: [] }, use_coords: false, use_order: true },
                v4_negative_prompt: { caption: { base_caption: 'lowres', char_captions: [] }, legacy_uc: false } },
        };
        const gen = await json('POST', '/forward', { url: `${ENDPOINT}/ai/generate-image`, headers: nai, bodyText: JSON.stringify(payload) });
        const bytes = new Uint8Array(await gen.arrayBuffer());
        check('转发 POST /ai/generate-image 返回 zip', gen.status < 300 && bytes[0] === 0x50 && bytes[1] === 0x4b,
            `HTTP ${gen.status} ${gen.headers.get('content-type')} ${bytes.length}B ${((Date.now() - started) / 1000).toFixed(1)}s`);

        const badKey = await json('POST', '/forward', { url: `${ENDPOINT}/user/subscription`, method: 'GET', headers: { Authorization: 'Bearer wrong' } });
        check('上游错误状态码原样返回（非插件错误）', badKey.status >= 400 && !badKey.headers.get('x-stgal-error'), `HTTP ${badKey.status}`);
    }
} catch (error) {
    check('验证执行', false, String(error?.stack ?? error));
} finally {
    server.close();
    rmSync(dir, { recursive: true, force: true });
}

console.log(checker.ok ? '\n=== M8 插件独立验证全部通过 ===' : '\n=== 存在失败项 ===');
process.exit(checker.ok ? 0 : 1);
