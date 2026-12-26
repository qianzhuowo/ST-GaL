<script setup lang="ts">
// 工具栏里的一格：普通图标按钮 / 布局分段按钮 / 皮肤下拉。DOM 与类名沿用旧版（.igs-icon-btn、data-act、#igs-btn-<id>），
// 皮肤 CSS 里针对工具栏的规则（如可盐可甜的 #igs-dialog-bar .igs-icon-btn）直接生效。
import { computed } from 'vue';
import { directions } from '@/ui/window/orientation';
import type { LayoutKind } from '@/ui/reader-store';
import { SKINS } from '@/skins/catalog';
import { activeSkinId } from '@/theme/theme';
import { commitTheme } from '@/ui/theme-panel';
import { TOOLBAR_BUTTONS, type ToolbarContext } from '@/ui/toolbar/buttons';

const props = defineProps<{ id: string; ctx: ToolbarContext; groupStart: boolean }>();

const def = computed(() => TOOLBAR_BUTTONS.get(props.id)!);
const title = computed(() => def.value.title(props.ctx));
const pressed = computed(() => def.value.pressed?.(props.ctx));
const disabled = computed(() => def.value.disabled?.(props.ctx) ?? false);

const layouts: Array<{ kind: LayoutKind; label: string; title: string }> = [
    { kind: 'adv', label: 'ADV', title: 'ADV：立绘 + 对话框' },
    { kind: 'nvl', label: '舞台', title: '舞台：整屏文字' },
    { kind: 'log', label: '纵向', title: '纵向阅读：一列读下来，点旧行跳回' },
];

function onSkinChange(event: Event): void {
    const { host, settings } = props.ctx;
    commitTheme(host, settings, { skin: (event.target as HTMLSelectElement).value });
}
</script>

<template>
    <div
        v-if="def.kind === 'layout'"
        :id="`igs-btn-${id}`"
        class="igs-bar-seg"
        :class="{ 'igs-group-start': groupStart }"
        role="group"
        :aria-label="title"
        :data-act="id"
    >
        <button
            v-for="item in layouts"
            :key="item.kind"
            type="button"
            class="igs-bar-seg-btn"
            :title="item.title"
            :aria-pressed="ctx.store.layout.value === item.kind"
            :disabled="disabled"
            :data-stgal-layout="item.kind"
            @click="ctx.store.setLayout(item.kind)"
        >{{ item.label }}</button>
    </div>
    <label
        v-else-if="def.kind === 'skin'"
        :id="`igs-btn-${id}`"
        class="igs-icon-btn igs-bar-skin"
        :class="{ 'igs-group-start': groupStart }"
        :title="title"
        :data-act="id"
    >
        <span class="igs-bar-icon" aria-hidden="true" v-html="def.icon(ctx)"></span>
        <select class="stgal-skin-switch" :aria-label="title" :value="activeSkinId" @change="onSkinChange" @keydown.stop>
            <option v-for="s in SKINS" :key="s.id" :value="s.id" :title="s.desc">{{ s.name }}</option>
        </select>
    </label>
    <button
        v-else
        :id="`igs-btn-${id}`"
        type="button"
        class="igs-icon-btn"
        :class="{ 'igs-group-start': groupStart }"
        :data-act="id"
        :title="title"
        :aria-label="title"
        :aria-pressed="pressed"
        :disabled="disabled"
        @click="def.run?.(ctx)"
        v-html="def.icon(ctx)"
    ></button>
    <!-- 与全屏按钮一起移动、收起；使用和皮肤快切相同的下拉控件。 -->
    <label
        v-if="id === 'fullscreen' && ctx.fullscreen.active.value"
        class="igs-icon-btn igs-bar-skin stgal-direction"
        :title="`全屏方向：${directions[ctx.fullscreen.orientation.direction.value]}`"
    >
        <span aria-hidden="true">{{ ctx.fullscreen.orientation.direction.value === 'auto' ? '方向' : directions[ctx.fullscreen.orientation.direction.value] }}</span>
        <select
            aria-label="全屏方向"
            :value="ctx.fullscreen.orientation.direction.value"
            @change="ctx.fullscreen.orientation.choose(($event.target as HTMLSelectElement).value)"
            @keydown.stop
        >
            <option v-for="(label, value) in directions" :key="value" :value="value">{{ label }}</option>
        </select>
    </label>
</template>
