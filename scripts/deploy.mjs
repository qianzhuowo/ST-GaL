// 部署到本机 ST 与 tt：目标目录 = 根目录 manifest.json + dist/（manifest 里写的是 dist/st-gal.js）+ assets/（切图皮肤素材）。
// 不要把 dist 直接镜像到目标根目录，那样会删掉 manifest.json 和 dist/，扩展就不加载了。
// 用法：npm run build && node scripts/deploy.mjs
import { cpSync, rmSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { local, need } from './lib/local-config.mjs';

const TARGETS = need('deployTargets', local.deployTargets);

if (!existsSync('dist/st-gal.js')) throw new Error('缺少 dist/st-gal.js，请先 npm run build');
for (const target of TARGETS) {
    mkdirSync(target, { recursive: true });
    rmSync(join(target, 'dist'), { recursive: true, force: true });
    cpSync('dist', join(target, 'dist'), { recursive: true });
    rmSync(join(target, 'assets'), { recursive: true, force: true });
    cpSync('assets', join(target, 'assets'), { recursive: true });
    cpSync('manifest.json', join(target, 'manifest.json'));
    console.log('已部署', target);
}
