import { afterEach, describe, expect, it, vi } from 'vitest';
import { createServerTransport, probeServer, siteAllowed } from '@/draw/server';
import { createNaiChannel, defaultNaiSettings } from '@/draw/nai';
import { DrawError } from '@/draw/types';
import type { Host } from '@/host/context';

const host = (kind: 'sillytavern' | 'tauritavern' = 'sillytavern') =>
    ({ kind, ok: true, ctx: () => ({ getRequestHeaders: () => ({ 'X-CSRF-Token': 't' }) }) }) as unknown as Host;

afterEach(() => vi.unstubAllGlobals());

describe('stgal-server 客户端', () => {
    it('白名单：host 匹配且协议允许', () => {
        const status = { version: '0.1.0', sites: [{ host: 'a.com', insecure: false, allowHttp: false }, { host: 'b.com:8080', insecure: false, allowHttp: true }] };
        expect(siteAllowed(status, 'https://a.com')).toBe(true);
        expect(siteAllowed(status, 'http://a.com')).toBe(false);
        expect(siteAllowed(status, 'http://b.com:8080')).toBe(true);
        expect(siteAllowed(status, 'https://c.com')).toBe(false);
        expect(siteAllowed(status, 'not a url')).toBe(false);
    });

    it('探测：tt 不探测；ST 上非 JSON（如回落到 index.html）视为未安装', async () => {
        const fetchMock = vi.fn(async () => new Response('<html>', { status: 200, headers: { 'content-type': 'text/html' } }));
        vi.stubGlobal('fetch', fetchMock);
        expect(await probeServer(host('tauritavern'))).toBeNull();
        expect(fetchMock).not.toHaveBeenCalled();
        expect(await probeServer(host())).toBeNull();
        fetchMock.mockImplementationOnce(async () => Response.json({ ok: true, version: '0.1.0', sites: [{ host: 'A.com' }] }));
        expect(await probeServer(host())).toEqual({ version: '0.1.0', sites: [{ host: 'a.com', insecure: false, allowHttp: false }] });
    });

    it('转发：带 ST 请求头与原始请求；插件错误变成明确的 DrawError，上游响应原样返回', async () => {
        const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => new Response('zip', { status: 201 }));
        vi.stubGlobal('fetch', fetchMock);
        const transport = createServerTransport(host());
        const ok = await transport('https://a.com/ai/generate-image', { headers: { Authorization: 'Bearer k' }, body: '{"x":1}' });
        expect(ok.status).toBe(201);
        const [url, init] = fetchMock.mock.calls[0]!;
        expect(url).toBe('/api/plugins/stgal/forward');
        expect((init!.headers as Record<string, string>)['X-CSRF-Token']).toBe('t');
        expect(JSON.parse(String(init!.body))).toEqual({ url: 'https://a.com/ai/generate-image', method: 'POST', headers: { Authorization: 'Bearer k' }, bodyText: '{"x":1}' });

        fetchMock.mockImplementationOnce(async () => new Response('{}', { status: 403, headers: { 'x-stgal-error': encodeURIComponent('a.com 不在白名单') } }));
        await expect(transport('https://a.com/x', { headers: {}, body: '' })).rejects.toMatchObject({ code: 'network', message: 'stgal-server：a.com 不在白名单' });
    });

    it('NAI 通道：转发错误原样上抛，不再被说成 CORS；前置检查给出不可用原因', async () => {
        const settings = { ...defaultNaiSettings(), key: 'k', endpoint: 'https://a.com' };
        const channel = createNaiChannel(() => settings, async () => { throw new DrawError('network', 'stgal-server：上游超时'); }, () => 'a.com 未加入白名单');
        expect(await channel.status()).toEqual({ ok: false, reason: 'a.com 未加入白名单' });
        await expect(channel.generate({ prompt: 'a', width: 64, height: 64, seed: 1 })).rejects.toMatchObject({ message: 'stgal-server：上游超时' });
    });
});
