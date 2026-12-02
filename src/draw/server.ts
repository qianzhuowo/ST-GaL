// stgal-server 客户端：探测插件、经插件转发 NAI 请求、管理白名单。仅 ST 有服务端插件。
import type { Host } from '@/host/context';
import { DrawError } from '@/draw/types';
import type { NaiTransport } from '@/draw/nai';

export interface ServerSite {
    host: string;
    insecure: boolean;
    allowHttp: boolean;
}

export interface ServerStatus {
    version: string;
    sites: ServerSite[];
}

const BASE = '/api/plugins/stgal';

function headers(host: Host): Record<string, string> {
    const ctx = host.ctx() as Record<string, any>;
    const base = typeof ctx.getRequestHeaders === 'function' ? ctx.getRequestHeaders() : {};
    return { ...base, 'Content-Type': 'application/json' };
}

function normalizeSites(raw: unknown): ServerSite[] {
    return (Array.isArray(raw) ? raw : [])
        .filter((s) => typeof s?.host === 'string')
        .map((s) => ({ host: String(s.host).toLowerCase(), insecure: s.insecure === true, allowHttp: s.allowHttp === true }));
}

export async function probeServer(host: Host): Promise<ServerStatus | null> {
    if (host.kind !== 'sillytavern') return null;
    try {
        const response = await fetch(`${BASE}/status`, { headers: headers(host) });
        if (!response.ok || !(response.headers.get('content-type') ?? '').includes('json')) return null;
        const data = await response.json();
        return data?.ok ? { version: String(data.version ?? ''), sites: normalizeSites(data.sites) } : null;
    } catch {
        return null;
    }
}

/** 端点是否在白名单内（协议也要符合） */
export function siteAllowed(status: ServerStatus, endpoint: string): boolean {
    let url: URL;
    try {
        url = new URL(endpoint);
    } catch {
        return false;
    }
    const site = status.sites.find((s) => s.host === url.host.toLowerCase());
    return Boolean(site && (url.protocol === 'https:' || (url.protocol === 'http:' && site.allowHttp)));
}

export function createServerTransport(host: Host): NaiTransport {
    return async (url, init) => {
        const response = await fetch(`${BASE}/forward`, {
            method: 'POST',
            headers: headers(host),
            body: JSON.stringify({ url, method: 'POST', headers: init.headers, bodyText: init.body }),
            signal: init.signal,
        });
        const error = response.headers.get('x-stgal-error');
        if (error) throw new DrawError('network', `stgal-server：${decodeURIComponent(error)}`);
        return response;
    };
}

export async function putServerSites(host: Host, sites: ServerSite[]): Promise<ServerSite[]> {
    const response = await fetch(`${BASE}/sites`, { method: 'PUT', headers: headers(host), body: JSON.stringify({ sites }) });
    const error = response.headers.get('x-stgal-error');
    if (!response.ok) throw new Error(error ? decodeURIComponent(error) : `HTTP ${response.status}`);
    return normalizeSites((await response.json()).sites);
}
