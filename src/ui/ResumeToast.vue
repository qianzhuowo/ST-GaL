<script setup lang="ts">
// 续读提示：打开演出时上次读到的楼不是最新楼，在顶栏下方浮一条「上次读到第 N 楼 · 继续 / 从最新开始」。
// 不挡操作：只有这条本身接收点击；翻页、点画面、按键都照常，并顺带把它收起；几秒后或点它外面也会收起（收起不跳转）。
// 样式参照旧版主界面的续读入口（title-screen.js 的「继续 · 18 楼 · 第 74 页」），颜色取工具栏同一套跟随皮肤的变量。
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import type { ReaderStore } from '@/ui/reader-store';

const props = defineProps<{ store: ReaderStore }>();

/** 自动收起（ms） */
const AUTO_DISMISS = 8000;

const offer = computed(() => props.store.resumeOffer.value);
const el = ref<HTMLElement | null>(null);
let timer: ReturnType<typeof setTimeout> | null = null;

function clear(): void {
    if (timer) clearTimeout(timer);
    timer = null;
    document.removeEventListener('pointerdown', onOutside, true);
}

function onOutside(event: PointerEvent): void {
    if (el.value && event.target instanceof Node && el.value.contains(event.target)) return;
    // 点目录按钮不算收起：提示留着，目录里的「续读」跳到它说的那个位置
    if (event.target instanceof Element && event.target.closest('[data-act="first-turn"]')) return;
    props.store.dismissResume();
}

// 目录开着时提示先藏起、不计时；目录关了（没跳转）再重新计时
const shown = computed(() => (props.store.indexTab.value ? null : offer.value));
watch(shown, (value) => {
    clear();
    if (!value) return;
    timer = setTimeout(() => props.store.dismissResume(), AUTO_DISMISS);
    document.addEventListener('pointerdown', onOutside, true);
}, { immediate: true });

onBeforeUnmount(clear);
</script>

<template>
    <Transition name="stgal-resume">
        <div v-if="shown" ref="el" class="stgal-resume" role="status" aria-live="polite" @click.stop>
            <span class="stgal-resume-label">上次读到<b>第 {{ shown.floor }} 楼</b><template v-if="shown.page > 0"> · 第 {{ shown.page + 1 }} 页</template></span>
            <button type="button" class="stgal-resume-btn stgal-resume-go" data-stgal-resume="continue" @click="store.acceptResume()">继续</button>
            <button type="button" class="stgal-resume-btn" data-stgal-resume="latest" @click="store.jumpToEnd()">从最新开始</button>
        </div>
    </Transition>
</template>
