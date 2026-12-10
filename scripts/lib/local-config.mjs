// 本机配置（验证与部署脚本共用）：先读环境变量，再读 scripts/local.config.json（已在 .gitignore 中忽略，不入库）。
// 字段说明见 scripts/local.config.example.json。账号、路径等本机信息只放这里，不要写进脚本。
import { existsSync, readFileSync } from 'node:fs';

const file = new URL('../local.config.json', import.meta.url);
// 用 Windows 记事本或 PowerShell 保存时可能带 UTF-8 BOM，JSON.parse 不认
const json = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, '')) : {};
const env = process.env;
const pick = (envKey, jsonKey, fallback = '') => env[envKey] ?? json[jsonKey] ?? fallback;

const stUser = pick('STGAL_ST_USER', 'stUser');

export const local = {
    /** SillyTavern 地址 */
    stUrl: pick('STGAL_ST_URL', 'stUrl', 'http://127.0.0.1:8000'),
    /** SillyTavern 开了 basicAuth 时的账号；没填就不带凭据 */
    stAuth: stUser ? { username: stUser, password: pick('STGAL_ST_PASS', 'stPass') } : undefined,
    /** SillyTavern 根目录（verify-m8-plugin 加载 ST 依赖用） */
    stRoot: pick('STGAL_ST_ROOT', 'stRoot'),
    /** TauriTavern 可执行文件路径 */
    ttExe: pick('STGAL_TT_EXE', 'ttExe'),
    /** tt 的 WebView2 远程调试端口 */
    cdpPort: Number(pick('STGAL_CDP_PORT', 'cdpPort', 9222)),
    /** npm run deploy 的目标扩展目录（环境变量用 ; 分隔） */
    deployTargets: env.STGAL_DEPLOY_TARGETS ? env.STGAL_DEPLOY_TARGETS.split(';').filter(Boolean) : json.deployTargets ?? [],
    /** NAI 兼容端点（实测脚本用） */
    naiEndpoint: pick('STGAL_NAI_ENDPOINT', 'naiEndpoint', 'https://image.novelai.net'),
    /** NAI 兼容端点的密钥（verify-m5 / m8 用；只从这里读，不要写进脚本或打印到日志） */
    naiKey: pick('STGAL_NAI_KEY', 'naiKey'),
    /** Live2D 实测用的本地模型目录（含 *.model3.json，verify-live2d 打包成 zip 导入） */
    live2dModelDir: pick('STGAL_LIVE2D_DIR', 'live2dModelDir'),
};

/** 取必填配置；缺失时说明怎么补并退出 */
export function need(name, value) {
    const empty = Array.isArray(value) ? value.length === 0 : !value;
    if (empty) {
        console.error(`缺少本机配置「${name}」：复制 scripts/local.config.example.json 为 scripts/local.config.json 填写，或设置对应环境变量。`);
        process.exit(2);
    }
    return value;
}
