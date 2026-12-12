# 设计：ADV 立绘位置与缩放手调（待审阅）

基于提交 432adcf。只是设计，没有改代码。

## 0. 结论速览
- **数据模型**：手调叠加在席位之上，不覆盖席位。
  - 单位是立绘自身：x 以图宽、y 以图高计，z 是绕脚底的缩放。
  - 作用在 img 的独立 `translate`（与贴脚同一条）和 `scale` 属性上。席位、走位、入退场、呼吸、动作、亮度、调色都不动。
  - 窗口大小、390px、人数、ADV / NVL 切换都不用重算，也不用分开存。
- **存储**：键与 P15 完全相同（身份 / `身份::情绪组`，组键 → 身份）。
  - 表分两张：纵向用 `reader.adjust`，存头像取景；舞台用新增的 `sprite.place`，存整张图在席位里怎么摆。
  - 键、查找、夹紧、编辑器、手势、工具栏按钮各只有一份。
- **「统一」开关**：不要。改成编辑条上的动作「用于全部情绪」，纵向一并获得。
- **编辑器**：点谁选谁，也可以用名字按钮选。空白处拖动和第二指双指都作用于选中的人。编辑中隐藏对话框，自动播放暂停。
- **头位与符号**：头位是相对原图的，用一个纯函数换到舞台坐标。
  - ADV / 舞台头顶符号顺带接上，就是「设计-舞台模式」§7 说的「等 ADV 接入时一起接」。
  - 落点移植旧版的 `resolveSymbolPlacement` 与 `SYMBOL_OFFSETS`。
  - 头部手动标定不做。
- **分期**：共 4 步。① 上移共用部分，行为不变；② 舞台手调生效；③ 舞台编辑器；④ 头顶符号。

## 1. 新版现状

### 1.1 席位与同屏（P7）
- 站位是纯函数：`src/stage/slots.ts`。`deriveStageCast`（:33-62）算出台上的人，从左到右排；`castCapacity`（:15-20）规定舞台宽 < 768 或竖向时坐 2 人，否则 3 人；`seatCenters`（:71-79）给出席位中心占舞台宽的百分比：ADV 1 人 50，2 人 22 / 78，3 人 18 / 50 / 82。
- 界面接入只有一处：`src/ui/sprite-stage.ts` 的 `useSpriteStage`，ADV 与 NVL 共用。
  - `seats`（:76-80）= 演员 + 中心 + 左中右。
  - `spriteStyle`（:101-120）在**席位元素**上写这些变量：`--stgal-seat-x`、z-index（说话人 3 / 被点名 2 / 陪衬 1）、`--igs-sprite-dim`（亮度档 + P9 调色，一整条 filter 链）、`--igs-sprite-lean`、呼吸错相、`--igs-sprite-feet`。
- ADV 席位的几何在 `src/styles/main.css:524-540` `.stgal-adv-sprite`：
  - 横向 `left: calc(var(--stgal-seat-x) * 1% - 16%)`，宽 32%；
  - 纵向 `bottom: 0`，高 `var(--stgal-sprite-height)`（主题项 `spriteHeight`，默认 78%，范围 50–95，见 `src/theme/theme.ts:60、98、137`）。
  - 注释写明「用 left 定位、不占 transform（入退场、走位、动作要用）」。
- 图片 `.stgal-sprite-img`（main.css:1313-1320）用 `max-width / max-height: 100%`、`object-fit: contain`、`object-position: bottom center`，按席位框等比放进去。
- 容器：`.stgal-adv-cast` 在 flex 列中占满对话框之外的高度（main.css:518-521）。对话框层 `.igs-dialog-layer` 是 `absolute; inset: 0; z-index: 4` 的覆盖层（`src/skins/parts/base.ts:13`），盖在立绘上，不挤占立绘层高度。
- 舞台 `.stgal-stage` 是 `container: stgal-stage / size`（main.css:102-104），窄屏规则用的是 `@container stgal-stage (max-width: 640px)`。

### 1.2 立绘动画占用的属性（P3、P7、P9）
每种动画各占一个 CSS 属性，互不覆盖。这是本方案必须保住的不变式：

| 动画 | 作用在 | 用的属性 | 出处 |
|---|---|---|---|
| 入场 / 退场 | 席位元素 | WAAPI `transform` 叠加（`composite: 'add'`）+ `opacity` | sprite-stage.ts:136-153 |
| 走位（FLIP） | 席位元素 | WAAPI `translateX(dx)` → 0，`composite: 'add'`；起点量的是 `getBoundingClientRect().left` | sprite-stage.ts:243-280 |
| 说话人上抬 | 无图席位 | CSS `transform: translateY(-4px)` | main.css:542-546 |
| 亮度 / 调色 | 有图席位 | `filter: var(--igs-sprite-dim)`；恐怖皮肤的 filter 链也读这个变量（horror-gore.ts:113、horror-monitor.ts:85） | main.css:1324-1329 |
| 贴脚 | img | 独立的 `translate` 属性 + `transform-origin` | main.css:1336-1339 |
| 呼吸 | img | CSS animation（`transform: scale`） | main.css:1341-1351 |
| 前倾 | img | 独立的 `rotate` 属性 | main.css:1354-1357 |
| 轻弹 / 情绪动作 | img | WAAPI transform，`composite: 'add'` | sprite-stage.ts:174-205 |
| 换表情淡化 | ghost img | `opacity`，ghost 自带贴脚 `translate` | sprite-stage.ts:212-238，main.css:1360-1372 |

席位元素上的 `transform` 归入退场和走位，img 上的 `transform`、`translate`、`rotate` 归呼吸、动作、贴脚、前倾。**`scale` 这个独立属性和 `left / bottom / width / height` 目前没人用。**

Live2D 席位（`data-stgal-live2d`）只吃亮度档与入退场（main.css:1799-1805）。它有自己的 `binding.scale / posX / posY`，在模块的绑定里，交给 iframe 去排版（`src/ui/Live2dStage.vue:42`，`src/modules/live2d/model.ts:79`）。

### 1.3 P15 纵向头像取景（可复用的部分）
- `src/stage/avatar-frame.ts` 是唯一的取景计算，包含：
  - 手调类型 `AvatarAdjust { x, y, z }`（:8）；
  - 夹紧 `clampAdjust`（:76-83，x / y ±1.5，z 0.5–3）；
  - 表的规范化 `normalizeAdjustMap`（:85-93）；
  - 键 `avatarKeys(角色, 服装, 情绪组, ownImage)` → `{ identity, group, own }`（:100-105）；
  - 查找 `findAdjust`：先组键，再身份（:108-111）。
- `src/ui/avatar-edit.ts` 是编辑态，含：
  - 全局 `avatarEdit` ref，内容为 `{ draft, pick }`；
  - `adjustMapOf`：编辑中用草稿，否则用设置；
  - `start / finish / toggle`；
  - `changeAdjust`：在当前命中值上改，写到 own 键；
  - `resetPicked`：只去掉命中的那一层。
  - 保存时写 `settings.reader.adjust`，再 `readerVersion++`（:27-35）。
- 手势在 `src/ui/layouts/LogLayout.vue:109-182`：
  - 按住头像拖动，位移按头像边长换算成单位；
  - 滚轮和 ＋－ 每步 ×1.06；
  - 第一指按住头像后，第二指落在任意处就是双指缩放；松开一指后从剩下那根继续拖；
  - 编辑中点行、点空白都不推进；离开纵向时放弃草稿。
  - 编辑条在 :296-303。
- 身份与组键的来源是 `src/ui/reader-store.ts`：`looks`（每人当前的 mood / outfit）与 `avatarImage`（:236-249，own 表示这一情绪的图和默认图不是同一张）。
- 头位探测在 `src/ui/sprite-probe.ts`：每张图只读一次像素，一次得到 `{ feet, head, aspect }`，按 URL 缓存成响应式结果。贴脚与头像取景共用这份缓存。算法 `headFromAlpha / feetFromAlpha` 在 `src/stage/sprite-direction.ts:295-347`，探测不到时用 `FALLBACK_HEAD`。
- 设置：`settings.reader.adjust`（`src/host/settings.ts:42、202`）。
- 34 种漫画符号的 SVG 与词表在 `src/stage/manga-symbols.ts`，开关在 `settings.sprite.symbols`（sprite-direction.ts:49）。

### 1.4 工具栏 sprite-edit
- `src/ui/toolbar/buttons.ts:174-182`：`available` 只在 `store.layout.value === 'log'` 时成立，`run` 调 `toggleAvatarEdit`，`pressed` 看 `avatarEdit`。
- `docs/演出-工具栏.md:55` 写明 ADV / NVL 不做手调。
- P15 跳过的项和理由见 `docs/演出-阅读与窗口.md:113、117、121、122`。

### 1.5 现状里与本需求相关的事实
1. ADV 立绘的大小由「席位框 32% 宽 × 主题高度」加 contain 决定。竖图实际受高度约束，所以**立绘高 ≈ 舞台立绘层高 × spriteHeight**。
2. 走位只认 `left` 的变化（FLIP 量 bounding rect）。如果手调也写进 `left`，换席位时会顺带平滑过去。
3. 没有「每人的位置 / 缩放」数据。图包清单里的 `spriteLayouts` 会被读进 `CharacterCardPack`（`src/assets/card-pack.ts:52、153`），但没有任何消费者；`spriteHeads` 根本没解析。

## 2. 旧版做法（qzGaLSystem）

路径前缀 `qzGaLSystem/app/src/visual/igs-ui/`，2026-12-12 核对。

### 2.1 单人立绘编辑（`sprite-edit.js`）
- **几何**：旧版立绘是整层 `#igs-sprite` 的 background。
  - `background-size: auto <scale>%`，scale 单位是**舞台高度百分比**，100 = 图高等于舞台高（`fx-anchor.js:75-78 spriteBackgroundSize`）；
  - `background-position: posX% posY%`，含义是「图上该比例点对齐容器该比例点」，默认 50 / 100；
  - 绘制矩形的换算见 `fx-anchor.js:80-87 spriteDrawRect`。
- **进入**（`sprite-edit.js:47-92`）：
  - 编辑的是当前说话人（`spriteCharacter / spriteMood / spriteOutfit`）；
  - 先取 `resolveSpriteLayout` 的结果作初值；
  - 关掉点击层，去掉立绘增强滤镜；
  - 把立绘层临时铺满（`inset: 0`、`transform: none`）；
  - 底部出编辑条「拖动调整，滚轮/双指缩放 · 标定头部 · 还原 · 取消 · 保存」（:10-14）。
- **手势**（:170-225）：
  - 单指拖动用 `spriteDragPosition`（:30-45）换算。它按「舞台宽 − 图宽」的**可移动量**把像素变成 pos%。图比舞台大时可移动量为负，可移动量不到 1px 时这一轴拖不动，只好退回按舞台宽换算。这是 background-position 语义造成的特判，新版不需要。
  - 双指按距离比例缩放；滚轮 ×1.1 / ×0.91。
  - 没有边界夹紧（「不设上下限」，`settings-normalize.js:355`）。
- **还原**（:152）：回到 50 / 100 / 角色默认高度，保存后才生效。
- **保存**（:241-288）写 `readerSettings.spriteLayouts`：
  - 键是 `模式::身份::情绪`，没情绪时是 `模式::身份`；身份 = `角色` 或 `角色|服装`；
  - 没有角色时只存 `模式`。
  - 「模式」是阅读窗口模式 pc / mobile / web / dock / fullscreen / embedded（`schemas/reader-mode.js:5`），所以**每种窗口模式各存一份**。`reader-host.js:2914` 的注释提到过「spriteLayouts 取错 key」的问题。
- **取值**（`settings-normalize.js:394-426 resolveSpriteLayout`）按以下顺序查找：
  1. `模式::角色|服装::情绪`
  2. `模式::角色|服装`
  3. `模式::角色::情绪`
  4. `模式::角色::默认`（特判，:417-420）
  5. `模式::角色`
  6. `模式`
  7. 默认值
  - 最后再乘「立绘全局缩放」`spriteDisplayScale`（:355-368）。
  - 保存时先除掉全局缩放（`spriteStoredScale`，:370-375），免得下次再乘一次。
  - 默认高度另有一套：基准高度 / 性别默认 / 角色自定义高度（`sprite-height.js:40 resolveSpriteBaseScale`，CONTRACT.md:229）。

### 2.2 多人同屏时的编辑（`cast-slot-edit.js`）
- 工具栏入口 `reader-host.js:2822-2830`。按以下顺序尝试，第一个成立的生效：
  1. 纵向头像编辑
  2. Live2D 编辑
  3. CG 编辑
  4. 多人槽位编辑（`enterCastSlotEdit`，台上不到 2 人时返回 false，:79-85）
  5. 单人编辑
- **选人**：编辑条上每人一个名字按钮，说话人标「（说话）」，默认选说话人（:15-25、:97）。
  - 舞台上盖一层透明的 `#igs-cast-edit-surface`，拖动作用于**选中的人**，不看手指落在谁身上（:123-125、185-214）。
  - 没选中的人半透明 0.45（`stage-cast-render.js:38`）。
- **存储分两处**（:33-77，CONTRACT.md:233）：
  - 拖动（站位）只存 posX / posY，键 `模式::人数::槽位::身份`（`stage-cast-render.js:41-43 castSlotKey`），存在 `readerSettings.castSlotLayouts`；
  - 缩放（高度）写回这个人自己的 `spriteLayouts` 当前生效的那条（`spriteHeightLayoutKey`，`settings-normalize.js:377-392`），不按槽位拆。
  - 合成时，存了槽位就用它**覆盖**槽位的自动位置（`applySavedCastSlot`，:35-39）。手摆过的槽位不再被贴底改掉（`locked`）。
  - 调用处 `reader-dom-render.js:1784-1838`。
- 编辑条「单人位置」（:175-177）会退出槽位编辑，转进单人编辑。于是一个人在「单人」和「每种人数的每个槽位」上各有一套位置。
- **编辑中的演出**：
  - 编辑期间渲染层不重排陪衬与说话人（CONTRACT.md:233）；
  - 单人编辑时同屏收成单人（`stage-cast-render.js:103-110 isCastCollapsed`）；
  - 立绘编辑时不播呼吸（CONTRACT.md:231），镜头冲击不触发（CONTRACT.md:230）。
- **和动画怎么叠**（CONTRACT.md:230-232）：
  - 站位是 background-position，走位直接动画 background-position；
  - 入场、挤位、交接动画用 `fill: 'backwards'`，禁止用 forwards，免得覆盖内联样式；
  - 镜头、特写只用独立的 `scale / translate` 属性，由 CSS 变量合成，「任何模块不得直接写死立绘 scale / translate」。

### 2.3 「统一角色立绘位置」开关
- 设置项是 `bridge.sceneAssets.unifiedSpriteLayout`，默认关（`settings-host-normalize.js:237`）。界面在素材设置里（`settings-host-render.js:814`）。
- **ADV 侧的含义**（`sprite-edit.js:250-269`）：开着时，保存会把同一个值**复制**到这个身份已知的每个情绪槽（`模式::身份::情绪`）。查找规则不变。它是一个「写入时广播」的开关，不是查找规则。
- **纵向侧的含义**（`log-reader-layer.js:47-63`、`:675`、`:685`；`reader-host.js:3681-3688`）：
  - 开着时只用身份键，即「同一角色的所有情绪共用一个取景」，这是一条查找规则；
  - 在编辑条里切换它，保存时会同步改写 sceneAssets 里的同一个开关。
- 也就是说，旧版的同一个开关在两处是两种语义：ADV 是写入时复制，纵向是查找时跳过组键。

### 2.4 头部手动标定（spriteHeads）
- 入口在编辑条「标定头部」（`sprite-edit.js:119-140`），标定层在 `sprite-head-edit.js`。
  - 拖动 / 轻点定位圆圈，滚轮 / 双指调大小；
  - 实时预览青筋与 !? 的落点（`sprite-head-edit.js:3、12-14`）。
- 值 `{ x, top, w, aspect }`，都相对立绘**原图**（头部中心、头顶、头宽、原图高宽比），与阅读模式无关。调了位置或缩放不用重标（CONTRACT.md:347，`fx-anchor.js:96-130`）。
- 键是 `身份` 或 `身份::表情`（勾「仅当前表情」时）。
  - 查找顺序：表情标定 → 角色标定 → 透明通道自动识别（`fx-anchor.js:132-145`，CONTRACT.md:348）；
  - 按角色保存时顺手删掉当前表情的单独标定；「自动识别」删掉当前键（`sprite-edit.js:96-100、161-167、279-285`）。
- 它只给舞台上的符号落点用：手动标定优先于探测值（`fx-runtime.js:580-591 spriteGeometry`）。图包也能带 `spriteHeads`（`scene/card-pack.js:253、275`）。
- 一次标定的成本是一套单独的标定层：圆圈、预览、「仅当前表情」、「自动识别」、另一张存储表，外加改名和删除时的键迁移（`scene/sprite-key-migration.js:54-62`，CONTRACT.md:349）。

### 2.5 ADV 头顶符号与 SYMBOL_OFFSETS
- **触发**（`fx-runtime.js:255-264`）：说话人有立绘，并且本页情绪词命中词表，每页只出一枚（`once`）。
- **播放**（`playSymbol`，`fx-runtime.js:630-645`）：
  - 符号落在说话人身上；如果是陪衬反应，则落在那个陪衬身上；
  - 头位还没探好时先等探测；
  - 定位在 `placeSymbol`（:606-615），量舞台尺寸用 `fx-anchor.js:147-175 measureStage`，得到 舞台宽高 + 对话框顶 + 顶栏下沿；
  - 要求重新定位时调 `repositionFxSymbols`（:593-604，调用处 `reader-dom-render.js:2063`）。
- **落点公式**（`fx-anchor.js:177-204 resolveSymbolPlacement`）。先算头部几何：
  - `headX = rect.left + rect.w × head.x`
  - `headTop = rect.top + rect.h × head.top`
  - `headW = rect.w × head.w`，夹在短边的 8%–60%
  - `headH = headW × 1.1`（`HEAD_ASPECT`，:13）
  - 没有立绘时落在舞台右上方：头部取 (0.62W, 0.1H)，头宽 0.22 × 短边。
  - 再算符号：
    - 边长 `size = headW × offset.size`，夹在 22px 到 `max(22, 0.16 × 短边)`；
    - 头在舞台右侧 28% 内且 `dx > 0` 时镜像到左侧（`flip`）；
    - 中心 `x = headX ± dx × headW`，`y = headTop + dy × headH`；
    - 夹在舞台内，并且不压到对话框上沿（`floor = dialogTop`，至少 0.3H）。
- **`SYMBOL_OFFSETS`**（`fx-anchor.js:15-54`）为 34 种符号各给一组 `{ dx, dy, size }`：dx 以头宽为单位，dy 以头高为单位，原点是头顶中心。例如：
  - anger `{.45, .15, .4}`
  - surprise `{.25, −.28, .42}`
  - gloom `{0, .4, .8}`
  - 进食类（drool、chomp……）落在嘴边
  - 罩脸类（blush、darkface、tears）`dx = 0`，不翻转
  - 古风版另有 `ANCIENT_SYMBOL_PLACEMENT`（fx-runtime.js:622-623）。
- **符号的寿命**：按 `fxStyle.hold` 缩放（CONTRACT.md:346）；翻回已读页默认不重播（`replay` 默认关）。

## 3. 方案

### 3.1 数据模型：在席位之上叠加，单位是立绘自身大小

**概念**：手调要修正的是**这张图自己的构图**，比如人物在画布里偏小、偏左，或者想半身出镜。它不是「这个人站在舞台哪里」。站在哪里仍然只由席位决定（`seatCenters`）。

- **叠加，不覆盖席位**。席位是每页推导出来的：人数、顺序、谁说话都会变。如果覆盖席位，就要像旧版那样按「人数 × 槽位 × 身份」存一套坐标（§2.2），还要和 FLIP 走位、入退场方向、前倾方向各自对账。叠加就没有这些问题：席位怎么变，手调跟着席位走。
- **单位是立绘自身的绘制尺寸**：
  - `x` 以图宽为单位，`y` 以图高为单位（向下为正）；
  - `z` 是缩放倍率，原点在脚底。
  - 不用舞台比例。旧版用舞台百分比，结果是每种窗口模式各存一份（§2.1），这正是要避免的「一件事六条路」。
  - 自身单位在这些变化下都不变：窗口大小、浮窗、全屏、内嵌、390px 窄屏、席位人数、主题的 `spriteHeight`，甚至 ADV 与 NVL 之间的切换。一份数据全都适用。
- **作用在图上，不作用在席位上**。席位元素的 `left` 与 `transform` 归席位、入退场和走位（§1.2）。图上还有两个属性可用：
  - `translate`：现在只有贴脚在用，而且百分比本来就是相对图自身宽高；
  - `scale`：没人用。
  - 按旧版的规矩（CONTRACT.md:230），这两个属性只由一条 CSS 规则负责：

```css
#stgal-root :is(.stgal-sprite-img, .stgal-sprite-ghost) {
    translate: calc(var(--stgal-place-x, 0) * 100%) calc((var(--igs-sprite-feet, 0) + var(--stgal-place-y, 0)) * 100%);
    scale: var(--stgal-place-z, 1);
    transform-origin: 50% calc(100% - var(--igs-sprite-feet, 0) * 100%);
}
```

  - 三个变量由 `spriteStyle` 写在席位上（与 `--igs-sprite-feet` 同一处，sprite-stage.ts:101-120），img 与 ghost 从席位继承。
  - 现在分开写的两条贴脚规则（main.css:1336-1339 和 ghost 的 :1371）并成这一条，少一处重复。

**和已有演出怎么叠**：

| 演出 | 叠法 | 为什么不打架 |
|---|---|---|
| 入场 / 退场、走位 | 在席位上，手调在图上 | 属性不同；FLIP 量的是席位 rect，手调不改 `left` |
| 呼吸、轻弹、情绪动作 | img 的 `transform`（CSS 动画 / WAAPI add） | CSS 独立变换的顺序是 translate → rotate → scale → transform；呼吸的 scale 与手调的 `scale` 相乘，原点都在脚底 |
| 前倾 | img 的 `rotate`，原点在脚底 | 同上；放大后仍绕脚底倾斜 |
| 贴脚 | 同一条 `translate` | 贴脚与手调是同一件事：「图在自己席位里怎么摆」。`z` 绕脚底缩放，脚不离地 |
| 亮度 / P9 调色 / 恐怖皮肤 filter | 席位的 `filter` | filter 作用于席位及其内容（含放大后超出席位框的部分），不需要改 |
| 换表情淡化 | ghost 也读同一组变量 | 两个情绪组各有手调时，ghost 的 180ms 会用新取景。只是瞬间的小错位，不单独处理 |
| 窗口变化 / 390px | 单位相对图自身 | 图随席位缩放，手调等比例跟着变，不重算、不分模式 |
| 层级 | z-index 仍在席位上 | 放大重叠时，说话人仍在最上 |
| 说话人上抬 `translateY(-4px)` | 只对无图占位牌 | 占位牌不接手调 |
| Live2D 席位 | 不接手调 | 它的位置与缩放在模块绑定里（`binding.scale / posX / posY`），是另一个事实来源，不再叠一层 |

- **NVL 竖屏**的立绘层是顶部 150px 的小舞台（main.css:640-666）。`z > 1` 时图会压到下面的正文。统一用一条规则：立绘层不越出自己的区域。具体做法是竖屏的 `.stgal-nvl-cast` 加 `overflow: clip`。ADV 和 NVL 横屏不用加，舞台本来就是 `overflow: hidden`。
- **范围**（夹紧）：`x` ±1（一个图宽），`y` −0.5…+0.8（可以下沉到只露头肩），`z` 0.5–2.5，编辑步长仍是 ×1.06。和 P15 一样用 `clampAdjust`，只是范围不同。

### 3.2 存储键与粒度：同一套键，两张表

**键：直接用 P15 的 `avatarKeys`**
- 身份是 `角色` 或 `角色|服装`；当这一情绪的图和默认图不同时，另有组键 `身份::情绪组`。
- 查找顺序是组键 → 身份；编辑时写到 `own`。
- 理由和 P15 一样：手调修正的是一张图的构图，而换情绪组可能换了一张构图不同的图（生成图尤其常见）。
- 不按席位存，理由见 §3.1。不按窗口模式存，因为单位与窗口无关。
- ADV 与 NVL 共用一份：两者的图、席位机制、单位完全相同；「这张图偏小」在两种布局里是同一个事实。这一点列进待拍板 ②。

**表：和 `settings.reader.adjust` 分开，新增 `settings.sprite.place`**
- 两张表的值含义不同：
  - `reader.adjust` 的 x / y 以**头像边长**为单位，z 是在**自动头颈肩取景**上再放大（avatar-frame.ts:52-73），描述「从这张图里裁哪一块当头像」；
  - `sprite.place` 描述「整张图在席位里怎么摆」。
- 合成一张表会出问题：用户在 ADV 里把人放大 1.3，纵向头像也会跟着裁得更近；反过来，在纵向调头像会把 ADV 的人挪走。同一个手势会改动两个互不相干的画面。旧版也是两张表（`spriteLayouts` 与 `logReader.adjust`）。
- 所以：**键、查找、夹紧、草稿与编辑器只有一份，表是两张。**
- `sprite.place` 放在 `settings.sprite` 下，理由：
  - 它属于舞台立绘，和贴脚 `plantFeet`、动作、符号并列；
  - 写入只走已有的唯一入口 `commitStage`（stage-panel.ts:132-141），布局由 `stageVersion` 重算；
  - 档位只切开关，不动 `place`（和词表、贴脚同一规则，sprite-direction.ts:60）。

**代码上的归属**（把 P15 里通用的部分上移，不平行复制）：
- `src/stage/adjust.ts`（新）：
  - 放 `Adjust { x, y, z }`、`AdjustMap`、`adjustKeys`（即现 `avatarKeys`）、`findAdjust`、`clampAdjust(raw, limit)`、`normalizeAdjustMap(raw, limit)`；
  - 这些从 avatar-frame.ts:7-11、75-111 搬过来，只把范围改成参数。
- `src/stage/avatar-frame.ts`：只留头像取景（`avatarFrame`、`BOXES`）和自己的范围 `AVATAR_LIMIT`。
- `src/stage/sprite-place.ts`（新）：
  - `PLACE_LIMIT`；
  - `placeVars(adjust)`，输出三个 CSS 变量；
  - 头位换算与符号落点（§3.4）。
- `src/ui/reader-store.ts`：`avatarImage(角色, 情绪)`（:243-249）本来就是「这个人在这个情绪下的图、服装、是不是自己的图」，改名 `spriteImage`。
  - 纵向传行情绪，舞台传 `looks` 里的当前情绪。
  - 只留一个函数给出「图 + 键」；现在的 `spriteUrl`（:236-240）由它派生，避免两处各查一次图。
- `settings.sprite.place` 的规范化在 `normalizeSpriteSettings` 里，用 `normalizeAdjustMap(raw, PLACE_LIMIT)`。

**「统一」开关：新版不要开关，改成编辑条上的一个动作「用于全部情绪」**
- 旧版同一个开关有两种语义（§2.3）：
  - ADV 里是「保存时复制到所有情绪槽」；
  - 纵向里是「查找时跳过组键」。
  - 它是一个全局模式，打开后已存的组键全部失效但不删除，用户看不见这个状态。
- 新版的查找规则只有一条：组键 → 身份。没有单独调过的情绪组，本来就沿用身份的手调。「统一」真正缺的只是一种写法：在一张有自己图的情绪上调好后，把结果当作整个身份的值。
- 做法：编辑条加按钮「用于全部情绪」，只在选中的人有组键时可用。点一下，把选中的值写到身份键，并删掉这个组键。
- 其他组已单独调过的不动，和「重置只去掉命中的那一层」是同一条分层规则。
- 这个动作属于共用的编辑器，纵向头像也一起获得。P15 跳过的「统一」就此一起解决，不加设置项。

**图包里的 `spriteLayouts`**
- 单位是舞台百分比，还按旧版窗口模式分开存，换不到新版的单位。不读。
- `CharacterCardPack.spriteLayouts`（card-pack.ts:52、153）现在没有消费者，建议在第 1 步顺手删掉。

### 3.3 编辑器交互

**共用编辑器**：`src/ui/avatar-edit.ts` 改名 `src/ui/frame-edit.ts`，状态从 `{ draft, pick }` 变成 `{ table: 'avatar' | 'place', draft, pick }`。
- `start(table)`：从对应的表拷贝草稿。
- `change`（即现 `changeAdjust`）、`resetPicked`、新增的 `applyToAll` 都与表无关，夹紧范围按 `table` 取。
- `finish(save)` 按 `table` 写回：
  - `avatar`：`settings.reader.adjust` + `readerVersion++`（现状）；
  - `place`：`commitStage(host, settings, { sprite: { ...settings.sprite, place: draft } })`。
- `adjustMapOf(table)`：编辑中返回草稿，否则返回设置。纵向的 `avatarOf` 和舞台的 `spriteStyle` 都通过它取值，编辑中拖动会实时反映到画面上。

**共用手势**：LogLayout.vue:109-170 的指针逻辑抽成 `src/ui/adjust-gestures.ts`（composable）。布局只提供三样东西：
- `targetOf(event)`：事件落在哪个可调对象上，返回它的键和元素；
- `unitOf(el)`：一个单位对应多少像素，分 w / h。纵向两轴都用头像边长；舞台用 img 的 `offsetWidth / offsetHeight × z`，即未变换的绘制尺寸乘缩放，保证图跟手；
- `fallbackPick`：没按在任何对象上时拖动谁。纵向为 null；舞台为当前选中的人。
- 拖动、滚轮 ×1.06、第二指任意处双指、松开一指接着拖，这些都只写一份。
- 编辑条也共用：`.stgal-log-edit-bar` 改名 `.stgal-edit-bar`（main.css:1086-1108），按钮是「－ · ＋ · 重置 · 用于全部情绪 · 取消 · 保存」。

**多人同屏怎么选人**
- **点谁选谁**：在某人的图上按下，就选中他并开始拖。命中判定看 `.stgal-sprite-img` 的元素框。两人重叠时，z-index 高的优先，也就是说话人。
- **名字按钮**：编辑条最前面列出台上可调的人，同旧版 cast-slot-edit.js:15-25。用来选中被挡住的人，或者在手机上图太小、不好点中的人。进入编辑时默认选中说话人；台上只有一个可调的人时不出名字。
- **空白处拖**：在舞台空白处拖动，移动的是当前选中的人（同旧版的 edit-surface）。第二指任意处是双指缩放，滚轮任意处缩放选中的人。
- **手机**：先点名字或点图选人，再在舞台任意处单指拖动、双指缩放。编辑中舞台整体 `touch-action: none`。390px 下编辑条换行或横向滚动，沿用 P15 的样式（verify-avatar 已验过 390px）。
- **可调的对象**：有图、不是 Live2D 的席位。无图占位牌和 Live2D 都不加描边，也不进名字按钮。
- **画面提示**：
  - 可调的图描一圈强调色的 outline，选中的加粗（同纵向 main.css:1084-1085）；
  - 没选中的席位 `opacity: .45`（同旧版 stage-cast-render.js:38）。
  - 不用 filter 做提示，因为 filter 已经是亮度与调色的链。

**编辑中的舞台**：根节点挂 `data-stgal-frame-edit`，只做下面这些事：
- 和跳过中一样去掉呼吸与前倾（同 main.css:1382 的写法），免得拖的时候图在晃。
- 对话框层和选项气泡不显示，整个舞台都能拖。用 `AdvLayout` 的 `v-if` 加一个条件，不动用户的「隐藏对话框」状态。
- 点画面不推进（`onStageClick` 在编辑中直接返回）。
- 自动播放和跳过暂停：ReaderShell.vue:113 的 `overlayOpen` 加上「编辑中」，走已有的 `'overlay'` 暂停原因（playback.ts:130），不另加原因。纵向编辑顺带获得同一条规则。
- 键盘和工具栏翻页照常。草稿按键存，翻到别的页可以接着调另一个人或另一张情绪图；台上换人时，选中项不在台上就清空。
- 离开布局（换布局、关演出）时放弃草稿，同 LogLayout.vue:174-178。

**工具栏**：`sprite-edit` 的 `available` 改成「纵向有头像，或者 ADV / NVL 台上有可调的图」。
- `run` 按布局进入 `avatar` 或 `place`；编辑中再点 = 保存（现状）。
- 标题按表区分：「调整立绘（拖动、缩放立绘）」和「调整立绘（纵向头像取景）」。
- 一个按钮、一个编辑器、一套手势，只有写哪张表由布局决定。

### 3.4 头位与 ADV 头顶情绪符号

**手调后头位怎么跟**
- 头位 `SpriteHead { x, top, w }` 是相对**原图**的（sprite-direction.ts:295），和手调、席位、窗口都无关，不用重新探测。旧版的标定也是这个坐标系（§2.4）。
- 换到舞台坐标用一个纯函数：`spriteHeadBox(box, feet, adjust, head) → { x, top, w }`。
  - 输入 `box` 是 img 的布局框 `offsetLeft / offsetTop / offsetWidth / offsetHeight`，相对席位，不含任何变换。所以入场、走位、呼吸、动作进行到一半时去量，也不会量偏。
  - 按 CSS 同一顺序换算：先绕脚底点缩放 z，再平移 `(x·w, (feet + y)·h)`。前倾 ±0.8° 忽略。
  - 这是「显示用的 CSS」与「算落点的公式」必须一致的地方。两者的对应关系写在 sprite-place.ts 的同一段注释里，由单测守住。
- 探测不到（没抠图、跨域）时用 `FALLBACK_HEAD`，和纵向一样。

**ADV 头顶符号：顺带接上**
按「设计-舞台模式」§7 的约定，ADV 与舞台（NVL）都在 `useSpriteStage` 里接，用同一个落点计算。
- **触发**：
  - 本页说话人有图（不是 Live2D）；
  - `settings.sprite.symbols.enabled` 开着；
  - `pickMangaSymbol(情绪, words)` 命中；
  - 并且 `store.arrival.fresh`。和轻弹、动作同一个判断（sprite-stage.ts:174-205），翻回、跳楼、读档、重画都不播。
  - 跳过中、减少动态效果、编辑中都不出。
  - 只给说话人；新版没有陪衬反应。
- **挂在哪**：符号作为说话人席位的子元素，放在 img 旁边，不放进 img 里面。
  - 好处：席位的入场和走位会带着符号一起走，不用像旧版那样另写 `repositionFxSymbols`。
  - 坐标一律用席位内的 px，写在内联样式上，在绑定 `store.stageSize`、`cast`、手调、探测结果的 computed 里重算。窗口变化时自然跟着变，不加 ResizeObserver。
  - 代价：符号在席位的 filter 里，会吃到 P9 环境调色和恐怖皮肤的滤镜。说话人的亮度档是 1，不会变暗。见待拍板 ④。
- **落点**：移植旧版 `resolveSymbolPlacement`（fx-anchor.js:177-204）和 `SYMBOL_OFFSETS` 的 34 种偏移（:16-54），放进 sprite-place.ts，输入换成上面的 `spriteHeadBox`：
  - `headW` 夹在舞台短边的 8%–60%，`headH = headW × 1.1`；
  - `size = clamp(headW × offset.size, 22px, max(22px, 0.16 × 短边))`；
  - 中心 `(headX ± dx · headW, headTop + dy · headH)`；
  - 镜像：头在舞台右侧 28% 内且 `dx > 0`，同旧版；判断前把席位内坐标加上席位的 `offsetLeft`；
  - 夹紧：符号在舞台内，并且不低于对话框上沿。对话框上沿直接读 AdvLayout 已经写在舞台上的 `--stgal-dialog-clear`（AdvLayout.vue 的 measure），不再另量；NVL 没有对话框，取 0。
  - 古风版落点 `ANCIENT_SYMBOL_PLACEMENT` 不移，新版没有古风 SVG。
- **播放**：复用纵向的 `.stgal-fx-symbol` 和各符号部件的动画。弹出、晃一次，停留后淡出。
  - 时长沿用纵向的 `ONCE_MS` 1600，再加 300ms 淡出。这个常量从 LogLayout.vue:62 上移到 manga-symbols.ts，两处共用。
  - 翻页时取消，同 `cancelCues`。
- 「纵向符号 once / loop / off」是纵向自己的设置，不管舞台。舞台只看「演出」分区的情绪符号总开关。

**头部手动标定（spriteHeads）：不做**
- 标定只给符号落点用。可以用手调代替的只有纵向取景，这一点 P15 已经说过。
- 移植标定要搬一整套东西：标定层、「仅当前表情」「自动识别」、第三张表，还有改名和删除时的键迁移（§2.4）。
- 而探测对正常抠好的立绘已经够用：符号偏一点，不影响阅读。
- 等出现「某类图头位总是探错」的实际报告再做。一个只加数据、不加界面的中间选项见待拍板 ⑤。

## 4. 分期与验收

每一步都把同一套结构往前推，都能单独验收。单测只守可以观察的规则和非平凡的换算，不写铉住实现的测试。

### 第 1 步：把共用部分上移，行为不变
- 改动：
  - 新建 `stage/adjust.ts`；
  - `avatar-frame.ts` 只留取景；
  - `avatar-edit.ts` 改成 `frame-edit.ts`，状态里加 `table`，暂时只有 `'avatar'`；
  - 手势抽成 `ui/adjust-gestures.ts`，LogLayout 改用它；
  - 编辑条类名改成 `.stgal-edit-bar`；
  - store `avatarImage` 改名 `spriteImage`，`spriteUrl` 从它派生；
  - 删掉 `CharacterCardPack.spriteLayouts`。
- 验收：
  - vue-tsc 和 vitest 全过。`tests/avatar.test.ts` 里键与夹紧的用例跟着搬到新模块，断言不变。
  - `verify-avatar.mjs` 在三个环境里不改任何断言全过。选择器如果引用了旧类名，只改选择器。

### 第 2 步：舞台手调生效（先不做编辑器）
- 改动：
  - `settings.sprite.place` 及其规范化；
  - `stage/sprite-place.ts`（`PLACE_LIMIT`、`placeVars`）；
  - `spriteStyle` 写三个变量；
  - main.css 里的贴脚规则并成 §3.1 的那一条；
  - NVL 竖屏的立绘层加 `overflow: clip`。
- 单测（`tests/sprite-place.test.ts`）：
  - 键的查找是组键 → 身份；
  - 夹紧与坏值的处理；
  - `place` 进出设置规范化后不变，切档位不动它。这一条放进 settings.test 已有的用例里。
- 验证脚本（新建 `scripts/verify-place.mjs`，测试楼 tag 为 `place`，复用 `scripts/lib/test-pack.mjs` 生成图包）：
  - 直接写设置，给小雪设 `{ x: .1, y: .2, z: 1.3 }`；
  - ADV 一人、二人、三人三种席位下，量 img 的 rect 相对席位的偏移与倍率，三次都一致；
  - 脚底点（rect 底边减去贴脚）只差 y 的位移；
  - 切到 NVL 同样生效；
  - 390px 下偏移按比例缩小；
  - 走位时 `data-stgal-moving` 照常出现，走完后偏移仍在；
  - 说话人的 `--igs-sprite-dim` 不变；
  - 小雪平和（无组键）与小雪生气（有组键）分别命中各自的值。
  - 回归：verify-sprites、verify-cast、verify-grade、verify-transitions。

### 第 3 步：舞台编辑器
- 改动：
  - `frame-edit.ts` 加 `'place'` 表和 `applyToAll`；
  - AdvLayout 与 NvlLayout 接 `adjust-gestures`、编辑条、名字按钮、`data-stgal-frame-edit`；
  - 编辑中隐藏对话框和选项，点画面不推进；
  - `overlayOpen` 加上「编辑中」；
  - 工具栏 `sprite-edit` 的 `available` 和标题；
  - 文档：更新演出-工具栏、演出-立绘、演出-阅读与窗口里 P15 的跳过项。
- 单测：
  - `applyToAll` 把值写到身份键并去掉组键，其他组不动；
  - `resetPicked` 的分层规则已有单测，扩展到 place 表即可，不重复断言。
  - toolbar.test 更新 `sprite-edit` 在 ADV 下的可用性。
- 验证脚本（verify-place 的第二部分）：
  - ADV 三人同屏：点「调整立绘」后，默认选中说话人，其余两人半透明，对话框隐藏，自动播放暂停；
  - 在左边那人的图上拖动，只有她动，位移跟手（误差 < 2px）；
  - 点名字按钮换人后，在空白处拖动，动的是新选中的人；
  - 滚轮和 ＋－ 缩放时脚底不动；
  - 取消后回到原样；保存后 `sprite.place` 里是组键，刷新后还在；
  - 「用于全部情绪」后，平和页也生效；
  - 重置只去掉一层；
  - 纵向编辑不受影响，`reader.adjust` 不变；
  - 390px：编辑条在舞台里，单指拖动和双指缩放都能用（CDP 触摸）。
  - verify-avatar 回归：纵向也多了「用于全部情绪」和自动播放暂停，各加一条断言。

### 第 4 步：ADV / 舞台头顶情绪符号
- 改动：
  - sprite-place.ts 加 `spriteHeadBox`、`SYMBOL_OFFSETS`、`symbolPlacement`；
  - sprite-stage.ts 的翻页提示增加 `symbol`；
  - 布局在席位里画符号；
  - `ONCE_MS` 上移到 manga-symbols.ts；
  - 设置里「情绪符号」的说明加上「立绘头顶」。
- 单测：
  - `spriteHeadBox`：缩放绕脚底、平移按图自身尺寸，和 CSS 同一顺序。用数值例子守，这是显示与落点一致的不变式；
  - `symbolPlacement`：夹在舞台内、不低于对话框上沿；头靠右时镜像，`dx = 0` 的不镜像；符号边长的上下限；
  - 触发条件并进 `pageCue` 已有的用例（只在 fresh 时、只给说话人、Live2D 不出）。
- 验证脚本（verify-place 的第三部分）：
  - 生气 → 青筋出在小雪头顶右侧；小雪在右席时镜像到左侧；
  - 手调放大后，符号跟着头走（与 `spriteHeadBox` 的期望位置误差 < 3px）；
  - 翻回这一页不重播；跳过中不出；关掉情绪符号后不出；
  - 390px 下符号在舞台内；舞台（NVL）下同样出。
  - 回归：verify-avatar（纵向符号不受影响）。

第 2–4 步每步完成后都在 tt、1.19.0、1.15.0 三个环境跑一遍。

## 5. 待拍板

1. **手调叠加在席位上，还是像旧版那样覆盖席位（按人数 × 槽位存坐标）？**
   推荐**叠加**。席位是每页推导出来的，叠加以后走位、入退场、前倾都不用改，数据也只有一份。代价是不能把某人「固定站到左边」，但这类需求属于排位规则，不属于手调。
2. **ADV 与 NVL（包括新的舞台模式）共用一份手调吗？**
   推荐**共用**。单位相对图自身，而「这张图构图偏小」在两种布局里是同一个事实。NVL 竖屏的小舞台如果放大后显得太挤，只会被裁掉，不会乱。如果选「分开」，键上要加布局前缀。
3. **「统一」开关的形式**。
   推荐不要开关，改成编辑条动作「用于全部情绪」，纵向与舞台共用。查找规则保持一条，没有看不见的全局模式。如果坚持要开关，它只能是「查找时跳过组键」这一种语义，并且要进设置。
4. **头顶符号放在席位里，还是放在席位外的独立层？**
   推荐**放在席位里**。入场和走位会自动带着它，不用重新定位。代价是符号会吃到环境调色和恐怖皮肤的滤镜，夜景里会偏暗偏蓝。如果不接受，就放进立绘层外的独立层，但要自己跟入场和走位的位移（就是旧版的 reposition）。
5. **头部手动标定做不做？**
   推荐**不做**，等有探错的实例再说。中间选项：只读图包清单里的 `spriteHeads`，作为探测结果的覆盖值，不做标定界面。代价是多一个头位来源，影响纵向和舞台两处。
6. **手调的范围**。
   推荐 x ±1 图宽，y −0.5…+0.8 图高，z 0.5–2.5。放大到 2.5 已经是半身特写，再大就只剩脸了。旧版不设限。
7. **编辑时隐藏对话框吗？**
   推荐**隐藏**。对话框盖在立绘下半身上，编辑时需要看到脚底。代价是编辑中看不出「对话框挡住了多少」；可以在舞台上按 `--stgal-dialog-clear` 画一条虚线作参考。
