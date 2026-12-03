<script setup lang="ts">
// Live2D 立绘位：每个模型一个 sandbox="allow-scripts" 的 srcdoc iframe，postMessage 通信。
// 45 秒没加载完、运行库或模型出错、WebGL 上下文丢失时报 fail，由父组件退回静态立绘。
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { live2dFrameDocument } from '@/modules/live2d/frame';
import type { Live2dAction, Live2dBinding, Live2dRuntime } from '@/modules/live2d/model';
import type { Live2dPackage } from '@/assets/store';

const props = defineProps<{
    binding: Live2dBinding;
    action: Live2dAction;
    runtime: Live2dRuntime;
    load: (modelId: string) => Promise<Live2dPackage>;
    paused?: boolean;
}>();
const emit = defineEmits<{ fail: [message: string]; ready: [] }>();

const TIMEOUT = 45_000;
const frame = ref<HTMLIFrameElement | null>(null);
const ready = ref(false);
const channel = 'stgal-live2d-' + (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2));
const srcdoc = live2dFrameDocument(channel);
let booted = false;
let pkg: Live2dPackage | null = null;
let sentPackage = false;
let done = false;
let timer = 0;

function fail(message: string): void {
    if (done) return;
    done = true;
    window.clearTimeout(timer);
    emit('fail', message);
}

function post(): void {
    const win = frame.value?.contentWindow;
    if (!booted || !pkg || !win || done && !ready.value) return;
    const state: Record<string, unknown> = {
        runtime: { ...props.runtime },
        action: { ...props.action },
        layout: { scale: props.binding.scale, posX: props.binding.posX, posY: props.binding.posY },
        paused: Boolean(props.paused) || document.hidden,
    };
    if (!sentPackage) state.package = { entry: pkg.entry, files: pkg.files };
    sentPackage = true;
    win.postMessage({ channel, type: 'update', state }, '*');
}

function receive(event: MessageEvent): void {
    if (event.source !== frame.value?.contentWindow || event.data?.channel !== channel) return;
    const data = event.data as { type: string; message?: string };
    if (data.type === 'boot') {
        booted = true;
        post();
    } else if (data.type === 'ready') {
        window.clearTimeout(timer);
        ready.value = true;
        emit('ready');
    } else if (data.type === 'error') {
        fail(data.message ?? 'Live2D 加载失败');
    }
}

onMounted(() => {
    window.addEventListener('message', receive);
    document.addEventListener('visibilitychange', post);
    timer = window.setTimeout(() => fail('加载超过 45 秒，请检查网络与运行库地址'), TIMEOUT);
    props.load(props.binding.modelId).then((p) => {
        pkg = p;
        post();
    }).catch((e) => fail(String(e?.message ?? e)));
});

watch(() => [props.action, props.paused, props.binding.scale, props.binding.posX, props.binding.posY], post, { deep: true });

onBeforeUnmount(() => {
    done = true;
    window.clearTimeout(timer);
    window.removeEventListener('message', receive);
    document.removeEventListener('visibilitychange', post);
});
</script>

<template>
    <iframe
        ref="frame"
        class="stgal-live2d-frame"
        :class="{ 'stgal-live2d-ready': ready }"
        title="Live2D 角色立绘"
        sandbox="allow-scripts"
        aria-hidden="true"
        tabindex="-1"
        :srcdoc="srcdoc"
        data-stgal-live2d
        :data-stgal-live2d-ready="ready ? '1' : '0'"
    ></iframe>
</template>
