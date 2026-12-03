# 模块 7：Live2D 立绘

可选模块，默认关闭。设计取舍见[设计-模块7至11.md](设计-模块7至11.md)。

## 模型

- 只支持用户导入的本地 zip，格式为 Cubism 3/4/5：`*.model3.json` + `moc3` + 贴图。不支持 Cubism 2，也不支持远程模型地址。
- 导入时用 fflate 解压，然后校验以下几项，任何一项不通过都给出中文错误：
  - **路径安全：** 拒绝绝对路径和 `..`。
  - **大小：** 单个文件不超过 64MB，整包不超过 256MB。
  - **入口：** 能找到 model3.json，有多个时取路径最短的；JSON 合法。
  - **引用齐全：** `FileReferences` 引用的 Moc、贴图、物理、姿势、表情、动作、音效都在包里。
- 只保留被引用的文件，存进 IndexedDB `stgal-assets` 的 `live2d` 库（DB_VERSION 4）。
- 删除模型时，绑定到这个模型的角色一并解绑。

## 绑定与联动

在面板里给角色绑定模型，并配置「表情 → 动作」，一行一条：

```
开心=expression:smile
生气=motion:Angry:0,expression:angry
默认=motion:Idle:0
```

- **查找顺序：** 精确表情 → 情绪组（和图包立绘共用同一套情绪分组）→ 组的上级 → `*` → `默认`。都没有时，模型保持默认姿态。
- **不新增标签：** 表情直接取自 `[igs-char:名|表情|台词]`。
- **大小和位置：** 大小是模型高度占立绘位的百分比，水平、垂直位置取值 0–100。

## 渲染

- **只给一个角色用 Live2D：** 在 ADV 演出里，只有最近一个说话的角色用 Live2D，另一侧照旧显示静态立绘。用「最近说话的角色」而不是「当前这句的说话人」，是为了避免每遇到一句旁白，iframe 就销毁重建一次。
- **沙箱 iframe：** 每个模型放在一个 `sandbox="allow-scripts"` 的 srcdoc iframe 里，PIXI 和 Cubism 不进宿主页面。
  - 渲染脚本是 `src/modules/live2d/frame.ts`，移植自旧代码 `live2d-frame.js`。
  - 沙箱是 opaque origin，读不到父页面的 blob URL，所以模型文件由父页面通过 postMessage 发进去，在 iframe 里生成 blob URL。
- **退回静态立绘：** 出现以下任一情况，这个角色在本次阅读中退回静态立绘，面板上标「上次加载失败」：
  - 运行库或模型加载失败；
  - 45 秒内没加载完；
  - WebGL 上下文丢失。
- **暂停：** 页面隐藏时暂停渲染。

## 运行库

运行时按面板里配置的地址懒加载，不打进 dist：

| 库 | 默认地址 | 许可 |
|---|---|---|
| pixi.js 6.5.10 | jsdelivr | MIT |
| Cubism Core | `cubism.live2d.com` 官方地址 | Live2D 专有许可，不允许再分发 |
| pixi-live2d-display 0.4.0（cubism4） | jsdelivr | MIT |

国内访问 jsdelivr 不稳定时，可以把这三个文件放到自己的地址，再在面板里改。

## 验证

- **单测：** `tests/live2d.test.ts`，7 项。
- **真实验证：** `node scripts/verify-live2d.mjs [--tt]`，ST 和 tt 各 13 项，覆盖：
  - 开关与坏 zip 报错；
  - 导入本机模型；
  - 绑定后在 ADV 里加载完成（从 CDN 拉运行库）；
  - 运行库地址不可用时退回静态立绘；
  - 删除模型时同时解绑、关闭模块后收起。

  测试模型的目录在 `scripts/local.config.json` 的 `live2dModelDir` 或环境变量 `STGAL_LIVE2D_DIR` 里配置，模型本身不入库。

## 不做

Cubism 2（默认运行库来自第三方镜像，许可存疑）、远程模型地址、口型同步、NVL 布局里的 Live2D。
