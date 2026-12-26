import { ref } from 'vue';

export const directions = { auto: '跟随设备', landscape: '横屏', portrait: '竖屏' } as const;
type Direction = keyof typeof directions;

// 屏幕锁属于文档；上一次演出卸载后的延迟回调也不能解除新演出的锁。
let owner: object | undefined;

export function useOrientation(ownsFullscreen: () => boolean, fullscreenElement: () => Element | null, notify: (message: string) => void) {
    const direction = ref<Direction>('auto');
    let request: { api: ScreenOrientation } | undefined;

    function unlock(api: ScreenOrientation): void {
        try { api.unlock(); }
        catch { notify('无法解除屏幕方向锁，请检查设备方向设置'); }
    }

    function release(): void {
        const previous = request;
        request = undefined;
        if (!previous || owner !== previous) return;
        owner = undefined;
        unlock(previous.api);
    }

    async function apply(): Promise<void> {
        release();
        const value = direction.value;
        if (value === 'auto' || !ownsFullscreen()) return;
        const api = window.screen?.orientation;
        if (typeof api?.lock !== 'function' || typeof api.unlock !== 'function') {
            direction.value = 'auto';
            notify('当前环境不支持锁定屏幕方向，继续跟随设备');
            return;
        }
        const pending = { api };
        owner = request = pending;
        try {
            await api.lock(value);
            // 有些 WebView 在 unlock 后仍完成原请求。不能碰后来接管的全屏或锁。
            if (owner === pending && !ownsFullscreen()) release();
            else if (!owner && (!fullscreenElement() || ownsFullscreen())) unlock(api);
        } catch {
            if (owner !== pending) return;
            owner = request = undefined;
            if (!ownsFullscreen()) return;
            direction.value = 'auto';
            notify(`无法锁定${directions[value]}，继续跟随设备`);
        }
    }

    function choose(value: string): void {
        if (!Object.hasOwn(directions, value) || !ownsFullscreen()) return;
        direction.value = value as Direction;
        notify('');
        void apply();
    }
    return { direction, choose, apply, release };
}
