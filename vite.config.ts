/// <reference types="vitest/config" />
import { configDefaults } from 'vitest/config';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// 产物契约（ST 与 tt 共用）：
// - dist/st-gal.js  ES 模块入口，由宿主以 <script type="module"> 注入
// - dist/st-gal.css 样式，由宿主以 <link rel="stylesheet"> 注入
// - dist/modules/*  可选模块的懒加载 chunk，经 import.meta.url 相对解析
export default defineConfig({
    plugins: [vue()],
    define: {
        __ST_GAL_VERSION__: JSON.stringify(process.env.npm_package_version ?? '0.0.0'),
        // 库模式默认保留 process.env.NODE_ENV，浏览器里没有 process，必须替换掉
        'process.env.NODE_ENV': JSON.stringify('production'),
    },
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    build: {
        target: 'es2022',
        outDir: 'dist',
        emptyOutDir: true,
        sourcemap: false,
        cssCodeSplit: false,
        lib: {
            entry: fileURLToPath(new URL('./src/main.ts', import.meta.url)),
            formats: ['es'],
            fileName: () => 'st-gal.js',
            cssFileName: 'st-gal',
        },
        rollupOptions: {
            output: {
                chunkFileNames: 'modules/[name].js',
                // 样式固定输出到 dist/st-gal.css（manifest.css 指向此路径），其余资源进 assets/
                assetFileNames: (info) =>
                    info.names?.some((n) => n.endsWith('.css')) ? 'st-gal.css' : 'assets/[name][extname]',
            },
        },
    },
    test: {
        environment: 'happy-dom',
        include: ['tests/**/*.test.ts'],
        // *.live.test.ts 连真实服务（NAI 出图等），只在显式 STGAL_LIVE=1 时跑
        exclude: process.env.STGAL_LIVE === '1' ? configDefaults.exclude : [...configDefaults.exclude, 'tests/**/*.live.test.ts'],
    },
});
