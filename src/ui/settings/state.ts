// 游戏内设置浮层的开关状态（L6）。浮层画在演出舞台里（跟随当前皮肤的 --igs-bar-* 变量），所以设置总是在演出里打开：
// - 演出工具栏的「设置」键：演出已开，关设置只关浮层；
// - 扩展面板的「打开设置」：演出没开就先打开演出，关设置时一并关演出（closeReader）。
import { ref } from 'vue';

export const SETTINGS_GROUPS = [
    { label: '阅读与外观', tabs: [['look', '阅读与主题'], ['play', '播放与选项']] },
    { label: '演出与控制', tabs: [['stage', '舞台与音效'], ['toolbar', '工具栏']] },
    { label: '素材与创作', tabs: [['assets', '图包与背景'], ['framing', '立绘取景'], ['draw', '绘图与 CG']] },
    { label: '扩展与数据', tabs: [['modules', '可选模块'], ['data', '提示词与备份']] },
] as const;
export const SETTINGS_TABS = SETTINGS_GROUPS.flatMap(group => [...group.tabs]);
export type SettingsTab = (typeof SETTINGS_TABS)[number][0];

export interface SettingsOverlayState {
    open: boolean;
    tab: SettingsTab;
    /** 演出是为设置才打开的：关设置时一并关演出 */
    closeReader: boolean;
}

export const settingsOverlay = ref<SettingsOverlayState>({ open: false, tab: 'look', closeReader: false });

/** 工具栏设置（按钮分布、底板、颜色……）被改动时自增：演出的分配与样式 computed 依赖它（设置对象本身不是响应式的） */
export const toolbarVersion = ref(0);

/** 演出设置（settings.sprite / settings.scene）被改动时自增：ADV / NVL 的立绘活动、转场与标题卡依赖它 */
export const stageVersion = ref(0);

/** 选项设置（settings.choices）被改动时自增：选项来源（正文兜底）与字号依赖它 */
export const choiceVersion = ref(0);

/** 阅读与窗口设置（settings.reader：窗口种类、纵向每次出几页）被改动时自增：演出的浮窗与纵向翻批依赖它 */
export const readerVersion = ref(0);

export function openSettingsOverlay(options: { closeReader?: boolean; tab?: SettingsTab } = {}): void {
    const cur = settingsOverlay.value;
    settingsOverlay.value = {
        open: true,
        tab: options.tab ?? cur.tab,
        // 已经开着：保持原来的「关设置时关演出」
        closeReader: cur.open ? cur.closeReader : options.closeReader === true,
    };
}

/** 关浮层；返回是否需要一并关演出 */
export function closeSettingsOverlay(): boolean {
    const { closeReader } = settingsOverlay.value;
    settingsOverlay.value = { ...settingsOverlay.value, open: false, closeReader: false };
    return closeReader;
}
