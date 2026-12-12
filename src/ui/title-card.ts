// 过场标题卡（P5 / P10）的界面状态：一份演出一个实例（ReaderShell 创建），ADV / NVL 共用，纵向阅读不出。
// 触发：游标第一次读到某一页（store.arrival.fresh，与 P3 轻弹 / 情绪动作同一个判断）且这一页的地点或时间与上一页不同
// （地点 / 时间各有开关，titleCardOf）。翻回、跳过、读档、目录跳楼、重来落到的位置都不是 fresh，所以不重播。
// 时长 = 过场速度档（scene.transition.speed），不短于当前皮肤声明的下限（skin.titleCard.minMs）；古代背景按统一的世界观（store.worldview，stage/worldview.ts）。
// 显示期间自动播放暂停计时（playback 的 pause 原因 'title'）；点击或推进键提前收起；跳过开始、换页、切到纵向阅读时收起。
import { ref, watch, type Ref } from 'vue';
import type { StGalSettings } from '@/host/settings';
import type { LayoutKind, ReaderStore } from '@/ui/reader-store';
import { sceneAt } from '@/stage/script';
import { titleCardMs, titleCardOf, type TitleCardContent } from '@/stage/scene-direction';
import { getSkin } from '@/skins/catalog';
import { activeSkinId } from '@/theme/theme';
import { stageVersion } from '@/ui/settings/state';
import { playFx } from '@/sound/sfx';

export interface TitleCardView extends TitleCardContent {
    /** 自增：同样的文字连续出现也重建节点、重新计时 */
    id: number;
    ms: number;
    /** 古代背景：宣纸竖幅 */
    ancient: boolean;
    /** 印文：地点首字（带字小印的皮肤用 attr() 读，旧版 fx-runtime.js:809） */
    seal: string;
}

export interface TitleCardOptions {
    store: ReaderStore;
    settings: StGalSettings;
    /** 跳过中 / 系统「减少动态效果」：不出卡 */
    still: () => boolean;
    /** 跳过正在进行（开始跳过时收起） */
    skipping: () => boolean;
    layout: Readonly<Ref<LayoutKind>>;
    timers?: { set(fn: () => void, ms: number): unknown; clear(handle: unknown): void };
}

export function createTitleCard(options: TitleCardOptions) {
    const { store, settings } = options;
    const timers = options.timers ?? { set: (fn, ms) => setTimeout(fn, ms), clear: (h) => clearTimeout(h as ReturnType<typeof setTimeout>) };
    const card = ref<TitleCardView | null>(null);
    let seq = 0;
    let timer: unknown = null;

    function dismiss(): boolean {
        if (timer != null) timers.clear(timer);
        timer = null;
        if (!card.value) return false;
        card.value = null;
        return true;
    }

    function show(content: TitleCardContent, ancient: boolean): void {
        dismiss();
        const ms = titleCardMs(settings.scene.transition.speed, getSkin(activeSkinId.value).titleCard?.minMs);
        card.value = { ...content, id: ++seq, ms, ancient, seal: Array.from(content.main)[0] ?? '' };
        playFx('title');
        timer = timers.set(() => { timer = null; card.value = null; }, ms);
    }

    const stopArrival = watch(() => store.arrival.value, (arrival) => {
        dismiss();
        void stageVersion.value;
        const t = settings.scene.titleCard;
        if (!arrival?.fresh || !t.enabled || options.layout.value === 'log' || options.still()) return;
        const steps = store.steps.value;
        const ancient = store.worldview.value === 'ancient';
        const content = titleCardOf(sceneAt(steps, arrival.from), sceneAt(steps, arrival.index), { onLocation: t.onLocation, onTime: t.onTime, ancient });
        if (content) show(content, ancient);
    });
    const stopSkip = watch(() => options.skipping(), (on) => { if (on) dismiss(); });
    const stopLayout = watch(() => options.layout.value, (kind) => { if (kind === 'log') dismiss(); });

    function dispose(): void {
        stopArrival();
        stopSkip();
        stopLayout();
        dismiss();
    }

    return { card, dismiss, dispose, isOpen: () => card.value !== null };
}

export type TitleCard = ReturnType<typeof createTitleCard>;
