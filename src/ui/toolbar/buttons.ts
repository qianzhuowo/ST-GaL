// 工具栏按钮注册表：只登记 ST-GaL 已有的功能。按钮全集、分组与规范顺序在 model.ts 的 TOOLBAR_ACTIONS；
// 以后某段做了自动播放、目录等，只需在这里注册同 id 的按钮，分配、固定、隐藏、排序自动生效。
// 标题即悬停提示与读屏名称（沿用旧版 original-reader-source.js 的措辞）；状态键换图标并设 aria-pressed。
import type { ComputedRef, InjectionKey, Ref } from 'vue';
import type { Host } from '@/host/context';
import type { StGalSettings } from '@/host/settings';
import type { ReaderStore } from '@/ui/reader-store';
import { EXTRA_ICONS, READER_ICONS } from '@/ui/toolbar/icons';
import { TOOLBAR_IDS, type DialogBarAlign, type Placement } from '@/ui/toolbar/model';

export interface ToolbarContext {
    host: Host;
    settings: StGalSettings;
    store: ReaderStore;
    /** 对话框已被「隐藏对话框」藏起 */
    dialogHidden: Ref<boolean>;
    /** 当前布局下有对话框可藏（ADV） */
    hasDialog: ComputedRef<boolean>;
}

export interface ToolbarButtonDef {
    id: string;
    /** 普通按钮 / 布局分段按钮 / 皮肤下拉 */
    kind?: 'button' | 'layout' | 'skin';
    title: (ctx: ToolbarContext) => string;
    icon: (ctx: ToolbarContext) => string;
    /** 此刻是否显示（模块未启用、布局不适用时不显示）；缺省总显示 */
    available?: (ctx: ToolbarContext) => boolean;
    disabled?: (ctx: ToolbarContext) => boolean;
    /** 开关类按钮的按下状态（写 aria-pressed） */
    pressed?: (ctx: ToolbarContext) => boolean;
    run?: (ctx: ToolbarContext) => void;
}

const fixed = (text: string) => () => text;
const icon = (svg: string) => () => svg;

const DEFS: ToolbarButtonDef[] = [
    {
        // 旧版 id：功能是打开目录（楼层 / 存档页签）；用户的排序、固定、快捷栏设置记的是 id
        id: 'first-turn',
        title: fixed('目录（续读、跳到某楼、回想、存档）'),
        icon: icon(READER_ICONS.firstTurn),
        pressed: ({ store }) => store.indexTab.value !== '',
        run: ({ store }) => { if (store.indexTab.value) store.closeIndex(); else store.openIndex('floors'); },
    },
    {
        id: 'prev-turn',
        title: fixed('上一轮'),
        icon: icon(READER_ICONS.prevTurn),
        disabled: ({ store }) => !store.hasPrevTurn.value,
        run: ({ store }) => store.prevTurn(),
    },
    {
        id: 'first-page',
        title: fixed('第一页'),
        icon: icon(READER_ICONS.firstPage),
        disabled: ({ store }) => store.atFloorStart.value,
        run: ({ store }) => store.firstPage(),
    },
    {
        id: 'prev',
        title: fixed('上一页'),
        icon: icon(READER_ICONS.prev),
        disabled: ({ store }) => store.atStart.value,
        run: ({ store }) => store.prev(),
    },
    {
        id: 'next',
        title: fixed('下一页'),
        icon: icon(READER_ICONS.next),
        disabled: ({ store }) => store.atEnd.value,
        run: ({ store }) => store.next(),
    },
    {
        id: 'last-page',
        title: fixed('最后一页'),
        icon: icon(READER_ICONS.lastPage),
        disabled: ({ store }) => store.atFloorEnd.value,
        run: ({ store }) => store.lastPage(),
    },
    {
        id: 'next-turn',
        title: fixed('下一轮'),
        icon: icon(READER_ICONS.nextTurn),
        disabled: ({ store }) => !store.hasNextTurn.value,
        run: ({ store }) => store.nextTurn(),
    },
    {
        id: 'quick-save',
        title: fixed('快速存档'),
        icon: icon(READER_ICONS.quickSave),
        disabled: ({ store }) => !store.position.value,
        run: ({ store }) => void store.quickSave(),
    },
    {
        id: 'quick-load',
        title: ({ store }) => (store.quickSlot.value ? '快速读档' : '快速读档（还没有快速存档）'),
        icon: icon(READER_ICONS.quickLoad),
        run: ({ store }) => void store.quickLoad(),
    },
    {
        id: 'cg-gallery',
        title: fixed('CG 图库'),
        icon: icon(EXTRA_ICONS.cgGallery),
        available: ({ settings }) => settings.modules.gallery === true,
        // 动态引入：模块界面在独立 chunk，点开时才加载
        run: ({ host }) => void import('@/modules/gallery').then((m) => m.openGallery(host)),
    },
    {
        id: 'hide',
        title: ({ dialogHidden }) => (dialogHidden.value ? '显示对话框（点画面也可恢复）' : '隐藏对话框'),
        icon: ({ dialogHidden }) => (dialogHidden.value ? EXTRA_ICONS.hideOn : READER_ICONS.hide),
        available: ({ hasDialog }) => hasDialog.value,
        pressed: ({ dialogHidden }) => dialogHidden.value,
        run: ({ dialogHidden }) => { dialogHidden.value = !dialogHidden.value; },
    },
    {
        id: 'layout',
        kind: 'layout',
        title: fixed('演出布局'),
        icon: fixed(''),
    },
    {
        id: 'skin',
        kind: 'skin',
        title: fixed('对话框皮肤'),
        icon: icon(EXTRA_ICONS.skin),
    },
    {
        id: 'profile',
        title: fixed('人物资料'),
        icon: icon(EXTRA_ICONS.profile),
        available: ({ settings }) => settings.modules.profile === true,
        run: ({ host }) => void import('@/modules/profile').then((m) => m.openProfile(host)),
    },
];

for (const def of DEFS) {
    if (!TOOLBAR_IDS.includes(def.id)) throw new Error(`工具栏按钮 ${def.id} 不在 TOOLBAR_ACTIONS 里`);
}

export const TOOLBAR_BUTTONS: ReadonlyMap<string, ToolbarButtonDef> = new Map(DEFS.map((def) => [def.id, def]));

export function isButtonAvailable(id: string, ctx: ToolbarContext): boolean {
    const def = TOOLBAR_BUTTONS.get(id);
    return Boolean(def && (def.available?.(ctx) ?? true));
}

/** 阅读器壳提供给布局（ADV 对话框下快捷栏）的工具栏状态 */
export interface ToolbarProvide {
    ctx: ToolbarContext;
    placement: ComputedRef<Placement>;
    align: ComputedRef<DialogBarAlign>;
}

export const TOOLBAR_KEY: InjectionKey<ToolbarProvide> = Symbol('stgal-toolbar');
