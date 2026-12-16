# 小白X绘图与演出定位：只读调研

2026-12-13 · ST-GaL `25bbbb1`，LittleWhiteBox `65767423`。三组源码调研及 ST-GaL 对照，未运行宿主、未发绘图或模型请求。本文是[开发讨论](开发讨论-即插即拔与演出路线.md)第 5 节的证据，不是实现记录。下文 S = 小白X `modules/draw/shared/`，N = `modules/draw/providers/novelai/`。末节可直接转发。

## 1. 先分清三条绘图路线

| 路线 | 决定与已有基础 | 还缺什么 |
|---|---|---|
| B 默认 | ST-GaL 规划，交小白X `generate`；画面、图位由 ST-GaL 管 | 更细的选段、人物和不同渠道参数；两边图库的所有权约定 |
| C 未安装小白X | 沿用 ST-GaL 内置 NAI 通道 | 要求用户自行配置；不能把一次失败当成另付一次费的许可 |
| A 可选 | 小白X规划、插图、管版本；ST-GaL 可挂已有图卡 | 整楼主动委派、选段稳定契约、无标记舞台显示和任务去重 |

ST-GaL `src/draw/runtime.ts`、`src/draw/service.ts:8–23` 已有 auto 顺序（小白X→NAI），显式选通道则不自动切换。auto 当前按可用性，不等于准确区分未安装、禁用和加载中。先检测能力再选择，已提交、状态不明或用户取消不自动补单。选 B/C 不代表每楼出图，也不自动关闭用户在小白X独立设置的自动配图，接入前要处理双方重复触发。

### ST-GaL 已有「画此处」吗？

**有指定插图位生成，没有找到任意普通句子建立新图位的等价入口。** `src/ui/reader-store.ts:268–294` 非 image 事件直接返回；`src/ui/CgSlot.vue:31` 及模板支持生成、失败重试和舞台重绘。`src/cg/auto.ts:1–39` 默认关，开启后只处理最新 AI 楼空的 `[igs-img:N]`。工具栏 `regen` 名称不是任意选段的证据。

`src/cg/context.ts:16` 取附近剧情，`prompt-writer.ts:24–47` 用宿主模型写 Tag，`service.ts:43–74` 每次生成都会写词，再出图、按楼层/Swipe/slot 记入版本。故现有重绘不等于「沿用原 Tag 换种子」。`src/draw/service.ts` 已有串行队列；[现有图库](模块-CG图库.md)支持至多 5 个历史版本、使用此图、导出及清理。后续新增的是普通句→图位、直接编辑/复用 Tag 和画面上的操作入口，不另造图库。

## 2. 哪些现在就能用

**有文档和类型**：`docs/user/media-api.md:15–39`、S `public-api.d.ts`。`getStatus` 看当前服务，不代表所有能力都可用。`getPresets` 给 API、参数、工作流摘要，不是配置全文。`generate` 接受预设 ID、`positivePrefix`、`overrideSize`、`characterPrompts`、`signal`、`onProgress` 等（按服务核对），回 `images: Blob[]` 及可选本地图库保存状态。进度回调不是全局队列控制。ST-GaL `src/draw/xiaobaix.ts:24–54` 目前主要传提示词、尺寸、种子等，只取第一张。要实测多图、服务尺寸差异和本地图库重复写入，不能把 NAI 参数无差别套给其他渠道。

`mountMessageImages({element,messageId})` 把已有 `[image:…]` 挂到同源已连接容器，messageId 为消息数组下标。纵向优先试，Vue 不接管卡内节点，重建后 refresh，复用/换聊天先 destroy。不能直接用它给任意 Blob 显示原生操作。已有小白X卡由小白X处理；无标记 ADV/NVL 生成图用点图显隐工具，避免点击冒泡翻页。编辑 Tag、放大、切版本、删除、重 roll 分开，删除前明确是解绑、删一版还是删整组。

**当前全局对象存在，未列入上述稳定类型**（`plugin-entry.js:491–567`）：

- `generateSelectionImage`：S `selection-image.js:136–155` 传 messageId、selectionText、expectedSourceText、contextBefore、contextAfter。选段扩写单图、插入段后，后端可能不支持。`accepted`/`uncertain` 不是已完成。使用前须把演出拆句映回原文，不能拿去掉标签的显示文本冒充原文。此路径涉及正文回写，不是纯正文模式默认入口。
- `getProviderSettingsFacade()` 提供 `openSettings/getQuickSettings/updateQuickSettings`；N `novel-draw.js:1433–1467` 涉及 auto、selectedPresetId、selectedSize，修改会持久化。一次临时切尺寸不能偷改全局；预设 ID 不等于完整画师串列表。`mountMessagePanel` 是楼层按钮，返回卸载函数，不是图片卡或完整浮钮。
- `generateImagesFromText` 存在，但 N `floating-panel.js:1130,1813` 原生整楼入口使用 `generateAndInsertImages`，不推断二者等价。`docs/user/draw.md:151–164,182–195` 区分自动配图与 NovelAI 自动排队。三种体验：全手动（不点不分析）、分析后等确认、分析即排队。只关排队可能仍产生分析费用。

## 3. 提示词和共用人物资料

**已静态核对工作区 `QZ nai5提示词 v8.json`，作者即用户，明确允许复用。** `_type=novel-draw-prompt-template`，作者版本 v8，导出格式 `_version=3`，目标模型 V5。按 N `novel-prompt-import.js:7–17,39–44`，v3 不携带自定义 layout。role 排布、工具回执、渠道转换来自运行时，不在 JSON 里。未实际导入或出图。

- `topSystem` 定义观察与情绪表达，`sceneRules` 规定角色关系、画面方向、视线遮挡和可见范围。近景、直立主体倾向竖构图，多人横向互动倾向横图，不代替用户锁定的尺寸。
- `modelGuideOverrides.v5` 指定静态特征用英文标签，动态关系用短句；Scene 与全部 Character 合计 60–120 个元素，不计角色 uc，非 token 数。区分 appear、costume、action、interact，人物身份与库内匹配，去掉画外细节。
- 作为可选 V5 绘图模板，不把全文注入普通对话或演出分析。适配验证先选单人近景、三人遮挡、只提及未出镜、指定比例四种，比较角色库拼接前后与最终请求。

- S `scene-planner-layout.js:20–27,84` 划分系统说明、材料、工具和可编排块。`scene-planner-assembly.js:41–55` 插入用户指令及预构造轮次；`scene-planner-handoff.js:51–75,181–202` 中材料放进工具参数说明，assistant 以空对象调用，tool 用同 ID 回执 LOADED/APPROVED，不是每个片段都额外请求一次模型。`scene-plan-contract.js:94,122–126` 最终工具 `submit_scene_plan` 要求 images 数组。
- S `scene-planner-messages.js:1–14`、`draw-agent-runtime.js:124–145,586–593`：通用工具消息再投影到 Google、酒馆 Claude 等格式。借鉴分层，不把适配不同渠道的字段写进每份用户提示词；后续验证空计划、错误工具名、缺失结果和不支持工具的模型。
- S `present-characters.js:14–55` 结合分组、角色开关、名称/别名包含匹配，展开形态和启用标签。裸数组不保留分组过滤语义。命中是候选，不能证明在画面内。`scene-planner.js:110–146` 生成参考，`character-prompts.js:74–112` 按角色组装常驻特征、服装、动作、互动和负面词。ST-GaL `src/studio/dna.ts` 负责立绘外观与情绪，CG 另走 `prompt-writer.ts`，尚非同一资料入口。
- 决定：共用人物身份、别名、常驻外观、服装和动态特征；立绘的画布、底图、裁切与 CG 的镜头不互相覆盖。优先让小白X按人物解析或打开编辑页，只引用稳定 ID；若只能导出，则讨论一次性导入后由哪边维护。无小白X只保留一份本地档案。**暂不定资料归属，不做双向同步，不复制 API 凭据。**

## 4. 为什么删前句后图还能留在原处

1. S `scene-source.js:190–238,255–263,309` 过滤后生成临时编号，从 1 开始，并保留原文字符偏移。`scene-plan-contract.js:342–358,386` 查验 insert_after，映回原文。
2. S `scene-placement.js:27–74,97–149` 校验来源，按偏移倒序插入，更新当前 Swipe；`image-marker-syntax.js:1–10` 的 `[image:slotId]` 才是持久图位。删前句但保留标记，图跟着标记走；删目标句却留下标记也不会自动判断语义已经改变。
3. S `chat-message-images.js:274–281`、`chat-image-tag-migration.js:24–48` 编辑后重扫、处理消失的图位。`draw-run-markers.js:304–328` 的恢复逻辑可按 slotId 跨楼和非活动 Swipe 搜索。删除图位不等于立即删图。`docs/user/draw.md:321–328` 默认三天只清理未关联且未保存的旧图。
4. `modules/story-summary/data/store.js:259–280` 主总结随聊天元数据走，`db.js:5–19` 分块/向量另存 Dexie。可借鉴轻重分离，不需要为人物标注引入向量库。

**给纯正文演出的设计建议**：复用临时句序、原文范围和提交前校验，不照搬写标记。标注关联聊天、可用的稳定消息/分支身份、句指纹与相邻片段。整楼哈希判断是否需要重对齐，不作为唯一永久键。删前楼先找回消息，删前句对齐未改片段，重复句无法唯一确认则挂起，删目标移除其自动标注，手动修正待确认。情绪、地点等跨句状态从受影响变化点重算到下个明确覆盖点；即便原句未改，也不能把旧场景强套给它。异步旧结果先拒绝过期写入，再决定是否重析，不能静默付费。

## 5. 对接核查备忘（原反馈稿）

用户已转述小白X作者授权并建议直接查源码。以下不再作为待反馈或阻塞项；未文档化能力仍需按版本核查和双端实测。

你好！ST-GaL 希望复用小白X的绘图和图片卡，不重复配置、不重复下单。已看到 `generate/getStatus/getPresets/mountMessageImages`，单次进度和取消也有参数。以下想请你优先确认已有入口是否可长期依赖，有等价入口的话指一下文档即可，不一定要新增接口。

1. **优先确认选段和设置**：`generateSelectionImage`、`mountMessagePanel`、`getProviderSettingsFacade` 是否建议第三方使用？能否补类型、支持的服务、输入原文与 Swipe 要求、回执含义和释放方式？能否直接打开角色库、画师预设或绘图设置，避免复制资料？
2. **优先确认任务与图片归属**：能否取得稳定任务/图片 ID、查终态和订阅选版/删除变化？对第三方 `generate` 返回的图，有无只交付不另存图库、或标为外部在用并可解除引用的办法？想避免重复存图以及清理误删。不需要访问私有数据库。
3. **整楼及纯正文委派**：`generateImagesFromText` 与原生整楼配图有何区别？是否支持指定楼/Swipe/选段、只返回规划不改正文、确认后再排队，或交给小白X完整插图？如何识别本楼已自动处理、避免两边重复提交？
4. **快捷 UI 与角色**：能否挂载原生浮钮/按图 ID 调出操作菜单，或只读列出画师、尺寸、张数并单次覆盖？希望按人物 ID 或片段获取启用的角色参考，复用分组、服装和动态特征，不导出整个库或 API 密钥。
5. **模板已解决**：见第 3 节。
