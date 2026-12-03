import { describe, expect, it } from 'vitest';
import { defaultSettings, normalizeSettings } from '@/host/settings';

describe('normalizeSettings', () => {
    it('空输入返回默认值', () => {
        expect(normalizeSettings(undefined)).toEqual(defaultSettings());
        expect(normalizeSettings(null)).toEqual(defaultSettings());
        expect(normalizeSettings({})).toEqual(defaultSettings());
    });

    it('保留合法的布局并丢弃非法值', () => {
        expect(normalizeSettings({ layout: 'nvl' } as never).layout).toBe('nvl');
        expect(normalizeSettings({ layout: 'bogus' } as never).layout).toBe('adv');
    });

    it('entry.wand / entry.qr 仅显式 false 才关闭', () => {
        expect(normalizeSettings({ entry: { wand: false, qr: true } }).entry.wand).toBe(false);
        expect(normalizeSettings({ entry: {} as never }).entry.wand).toBe(true);
        expect(normalizeSettings({ entry: { wand: true, qr: false } }).entry.qr).toBe(false);
        expect(normalizeSettings({ entry: { wand: true } as never }).entry.qr).toBe(true);
    });

    it('总开关：旧设置没有 enabled 时视为启用，只有显式 false 才关闭', () => {
        expect(normalizeSettings({ layout: 'adv' } as never).enabled).toBe(true);
        expect(normalizeSettings({ enabled: false }).enabled).toBe(false);
        expect(normalizeSettings({ enabled: 'no' } as never).enabled).toBe(true);
    });

    it('modules 为浅拷贝，不共享引用', () => {
        const raw = { modules: { combat: true } } as Partial<ReturnType<typeof defaultSettings>>;
        const normalized = normalizeSettings(raw);
        expect(normalized.modules).toEqual({ combat: true });
        expect(normalized.modules).not.toBe(raw.modules);
    });
});
