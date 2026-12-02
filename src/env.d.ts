/// <reference types="vite/client" />

/** 构建时由 vite define 注入（取 package.json version） */
declare const __ST_GAL_VERSION__: string;

declare module '*.vue' {
    import type { DefineComponent } from 'vue';
    const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>;
    export default component;
}
