# stgal-server（可选）

ST-GaL 的 SillyTavern 服务端插件：把扩展的出图请求转发到**白名单站点**，解决浏览器直连 NovelAI 兼容端点时的跨域（CORS）限制。不装也能用 ST-GaL（出图可走小白X）。

## 安装

1. 把本目录复制为 `SillyTavern/plugins/stgal-server/`。
2. `config.yaml` 中确认 `enableServerPlugins: true`。
3. 重启 SillyTavern。启动日志出现 `[stgal-server] … 已加载` 即成功。

扩展会自动发现插件：设置面板「出图」分区显示「转发：stgal-server 可用」，NovelAI 兼容端点通道随即改走转发。

## 白名单

- 默认只允许 `image.novelai.net`。
- 其它端点（例如自建/第三方兼容服务）在设置面板点「加入转发白名单」添加（需管理员账号），或直接编辑本目录的 `sites.json`：

```json
{ "sites": [
  { "host": "image.novelai.net" },
  { "host": "example.com", "insecure": false, "allowHttp": false }
] }
```

- `insecure: true`：仅对该站点跳过 TLS 证书校验（自签证书时用）。
- `allowHttp: true`：仅对该站点允许明文 HTTP。

## 安全边界

- 只转发到白名单 host，其它一律 403；只透传 `Authorization`、`Content-Type`、`Accept` 三个请求头。
- 路由挂在 `/api/plugins/stgal/` 下，沿用 SillyTavern 的登录与 CSRF 校验；修改白名单需要管理员。
- 密钥只随单次请求经过，插件不保存、不记录。
