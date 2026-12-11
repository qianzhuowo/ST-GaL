// 默认背景包（P12，清单移植自 qzGaLSystem backgrounds/default-background-pack.js，原作者授权随 AGPL 分发）：
// 72 个场景（现代 54、古风 18）、76 张 webp，放在扩展根目录 assets/backgrounds/（随仓库分发，deploy 一并拷贝）。
// 默认不启用：素材设置里「加入默认背景」打开 settings.defaultBackgrounds 后，素材库把它当成排在用户图包之后的一份场景素材
// （assets/library.ts），匹配与用户图包同一条路（assets/match.ts resolveBackground），用到哪张才由 <img> 加载哪张。
// 名称与别名全局唯一；古风组标 ancient。合并规则同旧版 merge-default-backgrounds.js（只新增不覆盖）。
import type { PackLibrary, SceneEntry } from '@/assets/card-pack';
import type { WorldviewId } from '@/stage/worldview';

export interface DefaultBackground {
    name: string;
    /** 旧版「古风」文件夹 */
    ancient: boolean;
    /** 地点别名 */
    words: string[];
    file: string;
    /** 时段底图：时段名 → 文件 */
    times?: Record<string, string>;
}

export const DEFAULT_BACKGROUND_DIR = 'assets/backgrounds/';

const LIST: DefaultBackground[] = [
    { name: "双人卧室", ancient: false, words: ["卧室","主卧","卧房","寝室","家中主卧"], file: "r-2228bfbe0d4a.webp", times: {"白天":"r-4260310d62cb.webp"} },
    { name: "卧室门口", ancient: false, words: ["卧室门前","房间门口","房门口","家中主卧门前"], file: "r-6ecb6b95f1d5.webp" },
    { name: "别墅车库", ancient: false, words: ["车库","私家车库","室内车库"], file: "r-301b589435ff.webp" },
    { name: "地下停车场", ancient: false, words: ["地下车库","停车场","地库","学校地下车库"], file: "r-19fe85ceaa37.webp" },
    { name: "别墅电梯", ancient: false, words: ["电梯","电梯内部","家用电梯","电梯轿厢"], file: "r-913bf230743c.webp" },
    { name: "办公室门口", ancient: false, words: ["教研室门口","教研室门前","办公室门前","楼道走廊"], file: "r-ca963fe91e5c.webp" },
    { name: "教研室", ancient: false, words: ["教师办公室","老师办公室","美术教研室","学校办公室"], file: "r-aa512adff2d7.webp" },
    { name: "城市街道", ancient: false, words: ["街道","街头","马路","大街","市中心","商业街"], file: "r-e910e991ef3e.webp" },
    { name: "拉面馆", ancient: false, words: ["面馆","拉面店","小饭馆","老街面馆"], file: "r-20d32d9d142f.webp" },
    { name: "拉面馆门口", ancient: false, words: ["拉面馆门前","面馆门口","小店门口"], file: "r-1c0049aff40b.webp" },
    { name: "老街巷口", ancient: false, words: ["巷口","胡同口","小巷口","老城区巷口"], file: "r-dc80b391f050.webp" },
    { name: "琴房", ancient: false, words: ["钢琴房","音乐室","练琴房"], file: "r-351c640da841.webp" },
    { name: "开放式厨房", ancient: false, words: ["厨房吧台","吧台","一楼开放式厨房"], file: "r-89f053883549.webp" },
    { name: "客厅", ancient: false, words: ["起居室","家中客厅","一楼客厅","家里客厅"], file: "r-69a13b8da2c7.webp" },
    { name: "餐厅", ancient: false, words: ["饭厅","家中餐厅","餐桌"], file: "r-340ca8006997.webp" },
    { name: "车内", ancient: false, words: ["汽车内","车里","驾驶座","副驾驶","街道与车内"], file: "r-9ccbd1f052fa.webp" },
    { name: "新中式庭院", ancient: false, words: ["中式庭院","会所庭院","庭院前","外庭院"], file: "r-7957a9003f9d.webp" },
    { name: "水榭回廊", ancient: false, words: ["回廊","临水回廊","会所回廊"], file: "r-d76abbf0e2f3.webp" },
    { name: "水榭正厅", ancient: false, words: ["水榭","会所正厅","会所大厅"], file: "r-579449f08e65.webp" },
    { name: "玄关", ancient: false, words: ["门厅","入户","家中玄关","进门处"], file: "r-b4d1fe06586b.webp" },
    { name: "浴室", ancient: false, words: ["浴缸","淋浴间","家中浴室"], file: "r-d65f753ef4fc.webp" },
    { name: "别墅主卧", ancient: false, words: ["主卧室","宅邸卧室","豪宅卧室","大卧室"], file: "r-c5d265ece8a7.webp", times: {"夜晚":"r-4934d70995f9.webp"} },
    { name: "老式女生卧室", ancient: false, words: ["大院卧室","家属院卧室","女儿房","旧公寓卧室"], file: "r-d4c82bcb4338.webp" },
    { name: "老式客厅", ancient: false, words: ["大院客厅","家属院客厅","老式会客室","旧式客厅"], file: "r-33d29aed7722.webp" },
    { name: "茶室", ancient: false, words: ["中式茶室","品茶室","茶房"], file: "r-08720bcc90e8.webp" },
    { name: "游戏厅", ancient: false, words: ["电玩城","街机厅","游戏中心"], file: "r-0e93f26d84ea.webp" },
    { name: "游戏厅门口", ancient: false, words: ["电玩城门口","街机厅门口"], file: "r-b3f4db342871.webp" },
    { name: "武馆门厅", ancient: false, words: ["武道馆门厅","武馆","武术馆","道馆大厅"], file: "r-52c726e58664.webp" },
    { name: "公寓客厅", ancient: false, words: ["小客厅","小户型客厅","宅邸客厅"], file: "r-6a44a4a25a86.webp", times: {"夜晚":"r-d52340b66d4b.webp","深夜":"r-026c82baea12.webp"} },
    { name: "形体室", ancient: false, words: ["多功能形体室","舞蹈室","练功房","健身房","瑜伽室"], file: "r-e1ebbc27aa97.webp" },
    { name: "家庭厨房", ancient: false, words: ["厨房","家里厨房","宅邸厨房"], file: "r-1eb4c1e595d3.webp" },
    { name: "洗手间", ancient: false, words: ["卫生间","厕所","洗手台"], file: "r-376603ed3498.webp" },
    { name: "贵宾室", ancient: false, words: ["VIP室","贵宾休息室","接待室"], file: "r-b5db973cd550.webp" },
    { name: "汽车旅馆房间", ancient: false, words: ["汽车旅馆","汽车旅店","路边旅馆","廉价旅馆"], file: "r-35f0da8a53ff.webp" },
    { name: "洋馆书房", ancient: false, words: ["洋馆的书房","西式书房","古董书房","藏书室"], file: "r-44b60b1c4cd4.webp" },
    { name: "高层公寓客厅", ancient: false, words: ["私人公寓","高级公寓","公寓夜景"], file: "r-f5cdebe91b88.webp" },
    { name: "刑警办公室", ancient: false, words: ["刑侦办公室","警局办公室","刑警队","警察局","执务室"], file: "r-a73a36846c45.webp" },
    { name: "公寓书房", ancient: false, words: ["书房","家庭办公室","工作间"], file: "r-0aef3a21a13c.webp" },
    { name: "少女卧室", ancient: false, words: ["女生卧室","女孩房间","粉色卧室","公寓卧室"], file: "r-dcb20a2ebaa5.webp" },
    { name: "废弃小巷", ancient: false, words: ["暗巷","后巷","小巷","陈旧暗巷"], file: "r-886415bfe4ac.webp" },
    { name: "西式沙龙", ancient: false, words: ["沙龙","法式沙龙","欧式会客厅","壁炉客厅"], file: "r-056b6801cdc8.webp" },
    { name: "街角咖啡馆", ancient: false, words: ["咖啡馆","咖啡厅","咖啡店","露天咖啡座"], file: "l-1781016691949.webp" },
    { name: "城中村巷道", ancient: false, words: ["城中村","握手楼","城中村小巷"], file: "l-1782874355558.webp" },
    { name: "城中村楼下", ancient: false, words: ["城中村楼底","老居民楼楼下","居民楼下"], file: "l-20260701_105536.webp" },
    { name: "出租屋", ancient: false, words: ["城中村出租屋","出租房","小单间"], file: "l-20260628_035824.webp" },
    { name: "凌乱出租屋", ancient: false, words: ["杂乱出租屋","脏乱房间"], file: "l-20260628_0426.webp" },
    { name: "公共电梯", ancient: false, words: ["写字楼电梯","公寓电梯","电梯里"], file: "l-20260701_131156.webp" },
    { name: "公寓玄关", ancient: false, words: ["公寓门厅","入户玄关"], file: "l-20260702_00511.webp" },
    { name: "面包车内", ancient: false, words: ["面包车","车后座","旧车内"], file: "l-20260702_022548.webp" },
    { name: "化妆间", ancient: false, words: ["后台化妆间","化妆室","会所化妆间"], file: "l-20260702_02493.webp" },
    { name: "KTV包厢", ancient: false, words: ["包厢","夜总会包厢","卡拉OK"], file: "l-20260703_032340.webp" },
    { name: "酒店套房卧室", ancient: false, words: ["酒店房间","酒店卧室","豪华套房","酒店大床房"], file: "l-20260703_111556.webp" },
    { name: "酒店套房客厅", ancient: false, words: ["套房客厅","酒店客厅"], file: "l-20260703_112849.webp" },
    { name: "中式茶馆", ancient: false, words: ["茶馆","茶楼","茶舍"], file: "l-20260626_114618.webp" },
    { name: "府邸前院", ancient: true, words: ["古代府邸前院","府衙前院","宅院前院"], file: "l-1782151847239.webp" },
    { name: "古风小院", ancient: true, words: ["中式小院","古代庭院","四合院","天井","院子"], file: "l-20260620_032544.webp" },
    { name: "闺阁廊下", ancient: true, words: ["廊下","闺房外廊","檐廊"], file: "l-20260620_03397.webp" },
    { name: "后花园", ancient: true, words: ["古风花园","园子","花园","庭院花园"], file: "l-20260620_03444.webp" },
    { name: "府邸侧院", ancient: true, words: ["侧院","偏院","月洞门小径"], file: "l-20260620_035422.webp" },
    { name: "正堂", ancient: true, words: ["厅堂","堂屋","大堂","会客堂"], file: "l-20260621_205658.webp" },
    { name: "马车内", ancient: true, words: ["马车","车厢","马车车厢"], file: "l-20260623_003613.webp" },
    { name: "假山", ancient: true, words: ["后院假山","太湖石","府邸后院"], file: "l-20260623_091749.webp" },
    { name: "府邸长廊", ancient: true, words: ["长廊","府中长廊","曲廊","游廊"], file: "l-20260623_10937.webp" },
    { name: "花厅", ancient: true, words: ["府邸花厅","偏厅"], file: "l-20260623_14141.webp" },
    { name: "竹林小径", ancient: true, words: ["竹林","竹径","后园竹林"], file: "l-20260623_204611.webp" },
    { name: "床帐内", ancient: true, words: ["床榻","床帐","拔步床","躺在床上"], file: "l-20260624_02341.webp" },
    { name: "闺房", ancient: true, words: ["古代闺房","小姐闺房","绣房","女子闺阁"], file: "l-20260617_063614.webp" },
    { name: "闺房2", ancient: true, words: [], file: "l-20260617_063733.webp" },
    { name: "闺房3", ancient: true, words: [], file: "l-20260617_063822.webp" },
    { name: "闺房4", ancient: true, words: [], file: "l-20260617_063853.webp" },
    { name: "古宅前庭", ancient: true, words: ["古代前庭","前庭","宅子前庭"], file: "l-20260622_155715.webp" },
    { name: "古宅前庭2", ancient: true, words: [], file: "l-20260622_155839.webp" },
];

export const DEFAULT_BACKGROUNDS: readonly DefaultBackground[] = Object.freeze(LIST);

/**
 * 默认背景作为一份场景素材：
 * - 同旧版合并：名称已被用户素材占用（同名场景或别名）整条跳过；单个别名被占用只丢这个别名。
 * - 古代世界观下现代组不参与（古代故事里不出现电梯、车库），古风组照常；其余世界观两组都参与（同旧版，旧版没有按世界观筛）。
 * taken：用户图包里已有的场景名与别名；root：扩展根目录 URL（以 / 结尾）。
 */
export function defaultBackgroundLibrary(taken: ReadonlySet<string>, worldview: WorldviewId, root: string): PackLibrary {
    const used = new Set(taken);
    const scenes: Record<string, SceneEntry> = {};
    const url = (file: string) => `${root}${DEFAULT_BACKGROUND_DIR}${file}`;
    for (const bg of DEFAULT_BACKGROUNDS) {
        if (worldview === 'ancient' && !bg.ancient) continue;
        if (used.has(bg.name)) continue;
        const words = bg.words.filter((w) => !used.has(w));
        const times = Object.fromEntries(Object.entries(bg.times ?? {}).map(([time, file]) => [time, { url: url(file) }]));
        scenes[bg.name] = { url: url(bg.file), times, ...(words.length ? { words } : {}) };
        used.add(bg.name);
        for (const w of words) used.add(w);
    }
    return { characters: {}, characterAliases: {}, characterOutfits: {}, scenes };
}

/** 素材库里已有的场景名与别名（合并时让路） */
export function sceneNamesOf(libraries: readonly PackLibrary[]): Set<string> {
    const out = new Set<string>();
    for (const lib of libraries) {
        for (const [name, entry] of Object.entries(lib.scenes)) {
            out.add(name.trim());
            if (typeof entry === 'object') for (const w of entry.words ?? []) if (w.trim()) out.add(w.trim());
        }
    }
    return out;
}