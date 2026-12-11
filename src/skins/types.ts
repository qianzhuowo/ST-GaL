// 皮肤的统一形状。每套皮肤一个模块（themes/*.ts）导出一个 SkinDef，catalog.ts 汇总并生成 CSS。
// 皮肤 CSS 片段里的演出根节点写成 ROOT 占位符（frame.ts），注入时替换成作用域选择器。

/** 点击等待符号的动画：tap 匀速上下，soft 带呼吸明暗，hop 轻跳落地略压扁，steps 漫画逐帧跳，breath 只明暗 */
export type WaitMarkAnimation = 'tap' | 'tap-soft' | 'tap-hop' | 'tap-steps' | 'tap-breath';

export interface WaitMark {
    /** wait-mark.ts 里 SHAPES 的形状 id */
    shape: string;
    color: string;
    animation: WaitMarkAnimation;
}

/** 皮肤默认排版：字体族先写首选字体，再按系统字体回退（P2 接入字体文件后首选字体才会生效） */
export interface SkinTypography {
    nameAlign: 'left' | 'center';
    nameFont: string;
    textFont: string;
    thoughtFont: string;
    narrationFont: string;
    nameColor: string;
    textColor: string;
    thoughtColor: string;
    narrationColor: string;
}

/** 状态栏零件外观（移植自 dialog-theme-hud.js 的 HUD_THEMES 条目） */
export interface HudTheme {
    /** 数值条默认填充色 */
    neutral: string;
    panel: string;
    /** 面板内文字墨色；不写则沿用浅色字 */
    ink?: string;
    emotion: string;
    emotionBefore?: string;
    emotionAfter?: string;
    avatar?: string;
    badge?: string;
    placeholder?: string;
    placeholderSvg?: string;
    track: string;
    fill: string;
    value?: string;
    toast?: string;
    /** 额外变量声明 */
    vars?: string;
}

/** 物品卡框（移植自 dialog-theme-item-frames.js 的 FRAMES 条目） */
export interface ItemFrame {
    /** 正文里提到物品时的强调色（P3+ 使用） */
    mention: string;
    ink: string;
    card: string;
    /** ::before 动作标记的几何 */
    before: string;
    /** ::after 角饰 */
    after?: string;
    icon: string;
    name?: string;
    desc?: string;
}

/** 恐怖皮肤的恐惧档位（0–3）。新项目暂无恐惧值来源，用皮肤默认档 */
export type DreadLevel = 0 | 1 | 2 | 3;

export interface SkinDef {
    id: string;
    name: string;
    /** 一句话观感描述（设置面板与工具栏列表显示） */
    desc: string;
    /** 整体明暗：决定 NVL/日志/工具栏等非对话框界面的配色 */
    tone: 'dark' | 'light';
    /** 非对话框界面的配色（--stgal-* 变量） */
    palette: SkinPalette;
    typography: SkinTypography;
    waitMark: WaitMark;
    /** 对话框本体（含名牌、正文、伪元素装饰） */
    dialogCss: string;
    /** 选项样式（P6 接入选项组件） */
    choiceCss: string;
    hud: HudTheme;
    item: ItemFrame;
    /** 皮肤专属的额外规则（点击等待符号特例、恐怖档位等） */
    extraCss?: string;
    /** 过场标题卡的专属样式（P10）；不写就只用 palette 取色的通用卡 */
    titleCard?: SkinTitleCard;
    /** 纵向阅读的头像与情绪胶囊（P11）：外形几何在 styles/main.css，这里只给描边、圆角与颜色（parts/log-reader.ts 写成变量） */
    logReader: SkinLogReader;
    /** 物品卡始终用皮肤自己的框，不跟世界观换皮（P12，skins/worldviews.ts） */
    ownsItemCard?: boolean;
    /** 恐怖皮肤：默认恐惧档位 */
    dread?: DreadLevel;
}

/**
 * 过场标题卡跟皮肤（移植自 fx-title-themes.js 的 TITLE_EXTRAS）。选择器用 parts/title-card.ts 的 titleCardScope(id)：
 * modern = 普通卡，ancient = 古代宣纸竖幅，any = 两种都算。
 */
export interface SkinTitleCard {
    css?: string;
    /** 最短停留时长（ms）：入场动画比快档长的皮肤用（水墨武侠展卷 3600） */
    minMs?: number;
}

/**
 * 纵向阅读跟皮肤（移植自 qzGaLSystem log-reader-parts.js SPECS 的 ring / r / chip 与 log-reader-theme.js 的 plate）。
 * 头像样式（圆角方 / 圆 / 破框）是设置，不归皮肤；皮肤只决定描边、圆角方的圆角和底色。
 */
export interface SkinLogReader {
    /** 头像描边（box-shadow 值）；破框时描在底框上 */
    ring: string;
    /** 圆角方头像的圆角（px），不写为 14 */
    radius?: number;
    /** 头像底、破框底框、胶囊默认底 */
    plate: string;
    chip: {
        radius: number;
        /** 不写用 plate */
        bg?: string;
        /** 不写用次要字色 */
        ink?: string;
        /** 切角（clip-path） */
        clip?: string;
        /** 左右内边距（px，中号前的基准），不写为 10 */
        padX?: number;
    };
}

/** 皮肤给演出壳（工具栏、NVL、日志、空舞台）的配色 */
export interface SkinPalette {
    /** 舞台底色 */
    bg: string;
    fg: string;
    /** 工具栏底 */
    bar: string;
    /** 无背景图时的舞台渐变 [上, 下] */
    stage: [string, string];
    /** 日志页底色 */
    logBg: string;
    /** 强调色（按钮选中、NVL/日志名牌底） */
    accent: string;
    accentFg: string;
    /** 名牌底（NVL/日志） */
    nameBg: string;
    nameFg: string;
}
