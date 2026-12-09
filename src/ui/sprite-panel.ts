// 设置浮层「立绘」分区：档位、立绘活动各项、情绪动作（开关 + 9 张词表）、贴脚。
// 唯一写入口 commitSprite：改 settings.sprite → saveSettings → spriteVersion 自增（布局据此重算）。
// 档位只是一次性把各项开关设成那一档；之后单独改某项，档位显示为「自定义」。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import {
    applySpritePreset, normalizeSpriteSettings, parseWordList, spritePresetOf, SPRITE_ACTION_KINDS, SPRITE_ACTION_LABELS,
    SPRITE_PRESET_LABELS, SPRITE_PRESETS, defaultActionWords, type SpriteMotionSettings, type SpritePreset, type SpriteSettings,
} from '@/stage/sprite-direction';
import { spriteVersion } from '@/ui/settings/state';

const MOTION_LABELS: ReadonlyArray<readonly [keyof SpriteMotionSettings, string]> = [
    ['breathing', '说话人呼吸'],
    ['castBreathing', '陪衬呼吸（按角色错开节奏）'],
    ['castLean', '陪衬朝说话人微倾'],
    ['speakBounce', '说话轻弹'],
    ['enterExit', '入场 / 退场'],
    ['emotionFade', '换表情时交叉淡化'],
];

function esc(text: string): string {
    return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function check(attr: string, label: string, on: boolean): string {
    return `<label class="checkbox_label stgal-sprite-check"><input type="checkbox" ${attr} ${on ? 'checked' : ''}><span>${label}</span></label>`;
}

export function spriteControlsHtml(settings: StGalSettings): string {
    const s = settings.sprite;
    const preset = spritePresetOf(s);
    const options = [...SPRITE_PRESETS, ...(preset === 'custom' ? ['custom'] as const : [])]
        .map((id) => `<option value="${id}" ${id === preset ? 'selected' : ''}>${SPRITE_PRESET_LABELS[id]}</option>`).join('');
    const words = SPRITE_ACTION_KINDS.map((kind) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${SPRITE_ACTION_LABELS[kind]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${kind}" value="${esc(s.actions.words[kind].join('，'))}">
        </div>`).join('');
    return `
        <b>立绘</b>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-sprite="preset">${options}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播。</small>
        <div class="stgal-sprite-group" data-stgal-sprite-group="motion">
            <b>立绘活动</b>
            ${MOTION_LABELS.map(([key, label]) => check(`data-stgal-sprite-motion="${key}"`, label, s.motion[key])).join('')}
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="actions">
            ${check('data-stgal-sprite="actions"', '<b>情绪动作</b>（说话人的表情词命中词表就做一次小动作）', s.actions.enabled)}
            <details>
                <summary>词表</summary>
                ${words}
                <small class="stgal-settings-hint">先按表情词本身找；找不到再按情绪组（同立绘表情匹配）的组名找，例如「欣喜」归到「喜悦」，命中轻跳。用逗号或空格分隔。</small>
                <button type="button" class="menu_button" data-stgal-sprite-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${check('data-stgal-sprite="plantFeet"', '贴脚（立绘底部有透明边时，让脚落到画面底边）', s.plantFeet)}
    `;
}

export function commitSprite(host: Host, settings: StGalSettings, next: SpriteSettings): void {
    settings.sprite = normalizeSpriteSettings(next);
    saveSettings(host);
    spriteVersion.value++;
}

export function bindSpriteControls(root: HTMLElement, host: Host, settings: StGalSettings): void {
    const rerender = () => { root.innerHTML = spriteControlsHtml(settings); };
    const commit = (next: SpriteSettings, redraw = false) => {
        commitSprite(host, settings, next);
        if (redraw) rerender();
        else syncPreset();
    };
    // 单改某项后档位下拉框跟着变（可能变成「自定义」）：重画这一个下拉框的选项
    const syncPreset = () => {
        const sel = root.querySelector<HTMLSelectElement>('[data-stgal-sprite="preset"]');
        if (!sel) return;
        const preset = spritePresetOf(settings.sprite);
        const ids = [...SPRITE_PRESETS, ...(preset === 'custom' ? ['custom'] as const : [])];
        sel.innerHTML = ids.map((id) => `<option value="${id}">${SPRITE_PRESET_LABELS[id]}</option>`).join('');
        sel.value = preset;
    };
    root.addEventListener('change', (event) => {
        const el = event.target as HTMLInputElement | HTMLSelectElement;
        const s = settings.sprite;
        if (el.dataset.stgalSprite === 'preset') {
            if (el.value !== 'custom') commit(applySpritePreset(s, el.value as SpritePreset), true);
            return;
        }
        const motion = el.dataset.stgalSpriteMotion as keyof SpriteMotionSettings | undefined;
        if (motion) return commit({ ...s, motion: { ...s.motion, [motion]: (el as HTMLInputElement).checked } });
        if (el.dataset.stgalSprite === 'actions') return commit({ ...s, actions: { ...s.actions, enabled: (el as HTMLInputElement).checked } });
        if (el.dataset.stgalSprite === 'plantFeet') return commit({ ...s, plantFeet: (el as HTMLInputElement).checked });
        const kind = el.dataset.stgalSpriteWords as (typeof SPRITE_ACTION_KINDS)[number] | undefined;
        if (kind) {
            const words = { ...s.actions.words, [kind]: parseWordList(el.value) };
            commit({ ...s, actions: { ...s.actions, words } });
            el.value = settings.sprite.actions.words[kind].join('，');
        }
    });
    root.addEventListener('click', (event) => {
        if (!(event.target as HTMLElement).closest('[data-stgal-sprite-words-reset]')) return;
        const s = settings.sprite;
        commit({ ...s, actions: { ...s.actions, words: defaultActionWords() } }, true);
        root.querySelector('details')?.setAttribute('open', '');
    });
}
