import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp, h, nextTick } from 'vue';
import { useFullscreen, type Fullscreen } from '@/ui/window/fullscreen';
import ToolbarItem from '@/ui/toolbar/ToolbarItem.vue';
import type { ToolbarContext } from '@/ui/toolbar/buttons';

const restore: Array<() => void> = [];
function mockProperty(target: object, name: string, value: unknown): void {
    const old = Object.getOwnPropertyDescriptor(target, name);
    Object.defineProperty(target, name, { configurable: true, value });
    restore.push(() => old ? Object.defineProperty(target, name, old) : Reflect.deleteProperty(target, name));
}
afterEach(() => { while (restore.length) restore.pop()!(); });

function setup(supported = true) {
    const root = document.createElement('div');
    const lock = vi.fn(async (_direction: string) => {});
    const unlock = vi.fn();
    const exit = vi.fn();
    const enter = vi.fn();
    mockProperty(window.screen, 'orientation', supported ? { lock, unlock } : {});
    mockProperty(document, 'fullscreenEnabled', true);
    mockProperty(document.documentElement, 'requestFullscreen', enter);
    mockProperty(root, 'requestFullscreen', enter);
    mockProperty(document, 'exitFullscreen', exit);
    function change(el: Element | null) {
        mockProperty(document, 'fullscreenElement', el);
        document.dispatchEvent(new Event('fullscreenchange'));
    }
    change(null);
    let fs!: Fullscreen;
    const app = createApp({ setup() {
        fs = useFullscreen(() => root);
        const ctx = { fullscreen: fs } as ToolbarContext;
        return () => h(ToolbarItem, { id: 'fullscreen', ctx, groupStart: false });
    } });
    app.mount(root);
    let mounted = true;
    function unmount() { if (mounted) app.unmount(); mounted = false; }
    restore.push(unmount);
    return { fs, root, lock, unlock, enter, exit, change, unmount };
}

describe('阅读器原生全屏方向', () => {
    it('全屏事件后才提供选择；退出解锁，下次全屏恢复会话偏好', async () => {
        const { root, lock, unlock, enter, change } = setup();
        root.querySelector('button')!.click();
        expect(enter).toHaveBeenCalledOnce();
        expect(root.querySelector('select')).toBeNull();
        change(root);
        await nextTick();
        const select = root.querySelector('select')!;
        expect(select.value).toBe('auto');
        expect(lock).not.toHaveBeenCalled();
        select.value = 'landscape';
        select.dispatchEvent(new Event('change'));
        expect(lock).toHaveBeenCalledWith('landscape');
        document.dispatchEvent(new Event('webkitfullscreenchange'));
        expect(lock).toHaveBeenCalledOnce();
        change(null);
        expect(unlock).toHaveBeenCalledOnce();
        change(root);
        expect(lock).toHaveBeenCalledTimes(2);
    });

    it('缺少 API 时提示并恢复跟随设备', async () => {
        const { root, fs, change } = setup(false);
        change(root);
        await nextTick();
        const select = root.querySelector('select')!;
        select.value = 'portrait';
        select.dispatchEvent(new Event('change'));
        await nextTick();
        expect(select.value).toBe('auto');
        expect(fs.notice.value).toContain('不支持');
    });

    it('拒绝和同步异常都有提示，不退出全屏', async () => {
        const { fs, root, lock, change } = setup();
        change(root);
        lock.mockRejectedValueOnce(new Error());
        fs.orientation.choose('portrait');
        await Promise.resolve();
        expect(fs.notice.value).toContain('无法锁定竖屏');
        lock.mockImplementationOnce(() => { throw new Error(); });
        fs.orientation.choose('landscape');
        expect(fs.notice.value).toContain('无法锁定横屏');
        expect(fs.orientation.direction.value).toBe('auto');
        expect(fs.active.value).toBe(true);
    });

    it('过期拒绝不覆盖新选择，跟随设备不再锁定', async () => {
        const { fs, root, lock, unlock, change } = setup();
        change(root);
        let reject!: () => void;
        lock.mockImplementationOnce(() => new Promise<void>((_, fail) => { reject = fail; }));
        fs.orientation.choose('portrait');
        fs.orientation.choose('landscape');
        reject();
        await Promise.resolve();
        expect(fs.notice.value).toBe('');
        expect(fs.orientation.direction.value).toBe('landscape');
        fs.orientation.choose('auto');
        expect(unlock).toHaveBeenCalledTimes(2);
        expect(lock).toHaveBeenCalledTimes(2);
    });

    it('卸载时退出并解锁，迟到的成功仍释放', async () => {
        const { fs, root, lock, unlock, exit, change, unmount } = setup();
        change(root);
        let finish!: () => void;
        lock.mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve; }));
        fs.orientation.choose('portrait');
        unmount();
        expect(exit).toHaveBeenCalledOnce();
        expect(unlock).toHaveBeenCalledOnce();
        change(null);
        finish();
        await Promise.resolve();
        expect(unlock).toHaveBeenCalledTimes(2);
    });

    it('上一次锁定迟到成功不能解除当前的锁', async () => {
        const { fs, root, lock, unlock, change } = setup();
        change(root);
        let finish!: () => void;
        lock.mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve; }));
        fs.orientation.choose('portrait');
        fs.orientation.choose('landscape');
        finish();
        await Promise.resolve();
        expect(unlock).toHaveBeenCalledOnce();
        expect(fs.orientation.direction.value).toBe('landscape');
    });

    it('全屏申请被拒时给出提示，不锁方向', async () => {
        const { fs, enter, lock } = setup();
        enter.mockImplementationOnce(() => { throw new Error(); });
        fs.toggle();
        await Promise.resolve();
        expect(fs.notice.value).toContain('无法进入全屏');
        expect(lock).not.toHaveBeenCalled();
    });

    it('不对宿主的全屏加锁或退出', () => {
        const { fs, change, lock, exit, unlock, unmount } = setup();
        change(document.body);
        fs.orientation.choose('portrait');
        unmount();
        expect(lock).not.toHaveBeenCalled();
        expect(unlock).not.toHaveBeenCalled();
        expect(exit).not.toHaveBeenCalled();
    });
});
