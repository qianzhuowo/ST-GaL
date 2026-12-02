<script setup lang="ts">
// M0 占位壳：验证 Vue 挂载、全屏遮罩、关闭交互与双端样式隔离。
// M2 将替换为 ADV/NVL/日志三布局的真正演出界面。
defineProps<{
    hostKind: 'sillytavern' | 'tauritavern';
    layout: 'adv' | 'nvl' | 'log';
}>();

const emit = defineEmits<{ close: [] }>();
</script>

<template>
    <div class="stgal-overlay" role="dialog" aria-label="ST-GaL">
        <div class="stgal-stage">
            <header class="stgal-stage-bar">
                <span class="stgal-stage-title">ST-GaL</span>
                <button type="button" class="stgal-stage-close" aria-label="关闭" @click="emit('close')">×</button>
            </header>
            <main class="stgal-stage-body">
                <p>演出界面施工中（M2）。</p>
                <p class="stgal-stage-meta">宿主：{{ hostKind }} · 布局：{{ layout }}</p>
            </main>
        </div>
    </div>
</template>
