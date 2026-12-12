// 设置浮层「演出」分区：世界观（P12）、档位（立绘 + 转场 + 调色一起）、立绘活动、情绪动作（开关 + 9 张词表）、情绪符号（P15，开关 + 34 张词表）、贴脚、背景转场与过场速度、
// 过场标题卡（总开关 + 换地点 / 时间变化两个触发）、按时段调色。
// 唯一写入口 commitStage：改 settings.sprite / settings.scene → saveSettings → stageVersion 自增（布局据此重算）。
// 档位只是一次性把各项开关设成那一档；之后单独改某项，档位显示为「自定义」。档位不单独存，由两组开关反推（stagePresetOf）。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import {
    applySpritePreset, normalizeSpriteSettings, parseWordList, SPRITE_ACTION_KINDS, SPRITE_ACTION_LABELS,
    SPRITE_PRESET_LABELS, SPRITE_PRESETS, defaultActionWords, type SpriteMotionSettings, type SpritePreset, type SpriteSettings,
} from '@/stage/sprite-direction';
import {
    applyScenePreset, normalizeSceneSettings, stagePresetOf, TRANSITION_EFFECT_LABELS, TRANSITION_EFFECTS, TRANSITION_SPEED_LABELS,
    TRANSITION_SPEEDS, type SceneSettings, type TransitionEffect, type TransitionSpeed,
} from '@/stage/scene-direction';
import { GRADE_STRENGTH_LABELS, GRADE_STRENGTHS, type GradeStrength } from '@/stage/scene-grade';
import { stageVersion } from '@/ui/settings/state';
import { normalizeWorldview, WORLDVIEW_IDS, WORLDVIEW_LABELS } from '@/stage/worldview';
import { syncPrompt } from '@/prompt/sync';
import { defaultSymbolWords, MANGA_SYMBOL_KINDS, MANGA_SYMBOL_LABELS, type MangaSymbolKind } from '@/stage/manga-symbols';
import { applySoundPreset, normalizeSoundSettings, type SoundSettings } from '@/sound/settings';
import { TYPING_VOICE_LABELS, TYPING_VOICES, type TypingVoice } from '@/sound/cues';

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

function presetOptions(settings: StGalSettings, selected = true): string {
    const preset = stagePresetOf(settings.sprite, settings.scene);
    return [...SPRITE_PRESETS, ...(preset === 'custom' ? ['custom'] as const : [])]
        .map((id) => `<option value="${id}" ${selected && id === preset ? 'selected' : ''}>${SPRITE_PRESET_LABELS[id]}</option>`).join('');
}

function sceneHtml(scene: SceneSettings): string {
    const t = scene.transition;
    const effects = [['off', '关'] as const, ...TRANSITION_EFFECTS.map((e) => [e, TRANSITION_EFFECT_LABELS[e]] as const)]
        .map(([id, label]) => `<option value="${id}" ${(t.enabled ? t.effect : 'off') === id ? 'selected' : ''}>${label}</option>`).join('');
    const speeds = TRANSITION_SPEEDS.map((s) => `<option value="${s}" ${t.speed === s ? 'selected' : ''}>${TRANSITION_SPEED_LABELS[s]}</option>`).join('');
    const g = scene.grade;
    const strengths = GRADE_STRENGTHS.map((s) => `<option value="${s}" ${g.strength === s ? 'selected' : ''}>${GRADE_STRENGTH_LABELS[s]}</option>`).join('');
    return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="scene">
            <b>转场与标题卡</b>
            <div class="stgal-settings-row">
                <span>背景转场</span>
                <select class="text_pole" data-stgal-scene="effect">${effects}</select>
            </div>
            <div class="stgal-settings-row">
                <span>过场速度</span>
                <select class="text_pole" data-stgal-scene="speed">${speeds}</select>
            </div>
            ${check('data-stgal-scene="titleCard"', '过场标题卡（换场时报幕，点击或推进可提前收起）', scene.titleCard.enabled)}
            <div class="stgal-settings-sub">
                ${check('data-stgal-scene="titleOnLocation"', '换地点时显示', scene.titleCard.onLocation)}
                ${check('data-stgal-scene="titleOnTime"', '时间变化时显示', scene.titleCard.onTime)}
            </div>
            <small class="stgal-settings-hint">过场速度同时管转场与标题卡停留多久（标题卡快 / 中 / 慢 = 1.8 / 2.7 / 4.2 秒；水墨武侠展卷至少 3.6 秒）。同一地点只换时段的底图时总用淡入淡出。转场、标题卡都只在第一次读到那一页时播；跳过中不播。图包的世界观是古代时，标题卡换成宣纸竖幅。</small>
        </div>
        <div class="stgal-sprite-group" data-stgal-sprite-group="grade">
            ${check('data-stgal-grade="enabled"', '<b>按时段调色</b>（清晨 / 黄昏 / 夜晚 / 深夜与天气给背景和立绘调色）', g.enabled)}
            <div class="stgal-settings-row">
                <span>调色强度</span>
                <select class="text_pole" data-stgal-grade="strength">${strengths}</select>
            </div>
            ${check('data-stgal-grade="night"', '夜间压暗（关掉后夜晚、深夜不调，清晨、黄昏照常）', g.night)}
            <small class="stgal-settings-hint">按场景里的时间、天气、地点归类；认不出的不调。室内夜色减半；背景本身就是图包里该时段的底图时只调天气。减少动态效果只去掉换色过渡，调色照常。</small>
        </div>`;
}

function range(attr: string, value: number): string {
    return `<input type="range" min="0" max="1" step="0.05" value="${value}" ${attr}>`;
}

function voiceOptions(selected: TypingVoice): string {
    return TYPING_VOICES.map((v) => `<option value="${v}" ${v === selected ? 'selected' : ''}>${TYPING_VOICE_LABELS[v]}</option>`).join('');
}

/** 音效组（P16）：总开关 + 总音量，演出 / 界面 / 打字三类各自开关与音量，打字音台词与旁白各选一种音色 */
function soundHtml(sound: SoundSettings): string {
    return `
        <div class="stgal-sprite-group" data-stgal-sprite-group="sound">
            ${check('data-stgal-sound="enabled"', '<b>音效</b>（总开关）', sound.enabled)}
            <div class="stgal-settings-row"><span>总音量</span>${range('data-stgal-sound="volume"', sound.volume)}</div>
            ${check('data-stgal-sound="fx"', '演出音效（获得物品、过场标题卡）', sound.fx.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${range('data-stgal-sound="fxVolume"', sound.fx.volume)}</div>
            ${check('data-stgal-sound="ui"', '界面音效（翻页、选项、设置开合，音色跟皮肤）', sound.ui.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${range('data-stgal-sound="uiVolume"', sound.ui.volume)}</div>
            ${check('data-stgal-sound="typing"', '打字音（打字机不是「瞬间」时逐字响）', sound.typing.enabled)}
            <div class="stgal-settings-row stgal-settings-sub"><span>音量</span>${range('data-stgal-sound="typingVolume"', sound.typing.volume)}</div>
            <div class="stgal-settings-row stgal-settings-sub"><span>台词音色</span><select class="text_pole" data-stgal-sound="dialogue">${voiceOptions(sound.typing.dialogue)}</select></div>
            <div class="stgal-settings-row stgal-settings-sub"><span>旁白音色</span><select class="text_pole" data-stgal-sound="narration">${voiceOptions(sound.typing.narration)}</select></div>
            <small class="stgal-settings-hint">只在演出打开、页面在前台时出声；系统开了「减少动态效果」时不出声。档位「推荐」「全开」打开演出与界面音效，「轻量」「全部关闭」关掉；打字音不跟档位。场景 BGM 的音量在模块里单独设。</small>
        </div>`;
}

export function stageControlsHtml(settings: StGalSettings): string {
    const s = settings.sprite;
    const words = SPRITE_ACTION_KINDS.map((kind) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${SPRITE_ACTION_LABELS[kind]}</span>
            <input type="text" class="text_pole" data-stgal-sprite-words="${kind}" value="${esc(s.actions.words[kind].join('，'))}">
        </div>`).join('');
    const symbolWords = MANGA_SYMBOL_KINDS.map((kind) => `
        <div class="stgal-settings-row stgal-sprite-words">
            <span>${MANGA_SYMBOL_LABELS[kind]}</span>
            <input type="text" class="text_pole" data-stgal-symbol-words="${kind}" value="${esc(s.symbols.words[kind].join('，'))}">
        </div>`).join('');
    return `
        <b>演出</b>
        <div class="stgal-settings-row">
            <span>世界观</span>
            <select class="text_pole" data-stgal-stage="worldview">${WORLDVIEW_IDS.map((id) => `<option value="${id}" ${settings.worldview === id ? 'selected' : ''}>${WORLDVIEW_LABELS[id]}</option>`).join('')}</select>
        </div>
        <small class="stgal-settings-hint">故事发生的时代 / 题材：换过场标题卡与物品卡的样子（古代出宣纸竖幅），并告诉模型用这个时代的说法。角色卡或图包清单写了世界观时以它们为准，这里是都没写时用的。</small>
        <div class="stgal-settings-row">
            <span>档位</span>
            <select class="text_pole" data-stgal-stage="preset">${presetOptions(settings)}</select>
        </div>
        <small class="stgal-settings-hint">档位一次性设好下面各项（立绘、转场与调色一起）；之后单改某项就显示为「自定义」。系统开了「减少动态效果」时，下面的动画一律不播，转场改为直接切换、不出标题卡。</small>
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
        <div class="stgal-sprite-group" data-stgal-sprite-group="symbols">
            ${check('data-stgal-sprite="symbols"', '<b>情绪符号</b>（说话人的表情词命中词表就出一枚漫画符号，目前在纵向头像旁）', s.symbols.enabled)}
            <details>
                <summary>词表</summary>
                ${symbolWords}
                <small class="stgal-settings-hint">只认表情词本身（精确匹配）；同一个词写在几张表里时排在前面的符号优先。清空一张表就不再出那种符号。</small>
                <button type="button" class="menu_button" data-stgal-symbol-words-reset>恢复默认词表</button>
            </details>
        </div>
        ${check('data-stgal-sprite="plantFeet"', '贴脚（立绘底部有透明边时，让脚落到画面底边）', s.plantFeet)}
        ${sceneHtml(settings.scene)}
        ${soundHtml(settings.sound)}
    `;
}

/** 演出设置的唯一写入口（世界观也在这里：它同时影响提示词，改了重算注入） */
export function commitStage(host: Host, settings: StGalSettings, next: { sprite?: SpriteSettings; scene?: SceneSettings; sound?: SoundSettings; worldview?: string }): void {
    if (next.sprite) settings.sprite = normalizeSpriteSettings(next.sprite);
    if (next.scene) settings.scene = normalizeSceneSettings(next.scene);
    if (next.sound) settings.sound = normalizeSoundSettings(next.sound);
    if (next.worldview !== undefined) {
        settings.worldview = normalizeWorldview(next.worldview);
        void syncPrompt(host, settings);
    }
    saveSettings(host);
    stageVersion.value++;
}

export function bindStageControls(root: HTMLElement, host: Host, settings: StGalSettings): void {
    const rerender = () => { root.innerHTML = stageControlsHtml(settings); };
    const commit = (next: { sprite?: SpriteSettings; scene?: SceneSettings; sound?: SoundSettings; worldview?: string }, redraw = false) => {
        commitStage(host, settings, next);
        if (redraw) rerender();
        else syncPreset();
    };
    // 单改某项后档位下拉框跟着变（可能变成「自定义」）：重画这一个下拉框的选项
    const syncPreset = () => {
        const sel = root.querySelector<HTMLSelectElement>('[data-stgal-stage="preset"]');
        if (!sel) return;
        sel.innerHTML = presetOptions(settings, false);
        sel.value = stagePresetOf(settings.sprite, settings.scene);
    };
    root.addEventListener('change', (event) => {
        const el = event.target as HTMLInputElement | HTMLSelectElement;
        const s = settings.sprite;
        const sc = settings.scene;
        if (el.dataset.stgalStage === 'worldview') {
            commit({ worldview: el.value });
            return;
        }
        if (el.dataset.stgalStage === 'preset') {
            if (el.value !== 'custom') {
                const preset = el.value as SpritePreset;
                commit({ sprite: applySpritePreset(s, preset), scene: applyScenePreset(sc, preset), sound: applySoundPreset(settings.sound, preset) }, true);
            }
            return;
        }
        const scene = el.dataset.stgalScene;
        if (scene === 'effect') {
            const v = el.value;
            return commit({ scene: { ...sc, transition: v === 'off' ? { ...sc.transition, enabled: false } : { ...sc.transition, enabled: true, effect: v as TransitionEffect } } });
        }
        if (scene === 'speed') return commit({ scene: { ...sc, transition: { ...sc.transition, speed: el.value as TransitionSpeed } } });
        if (scene === 'titleCard' || scene === 'titleOnLocation' || scene === 'titleOnTime') {
            const key = ({ titleCard: 'enabled', titleOnLocation: 'onLocation', titleOnTime: 'onTime' } as const)[scene];
            return commit({ scene: { ...sc, titleCard: { ...sc.titleCard, [key]: (el as HTMLInputElement).checked } } });
        }
        const grade = el.dataset.stgalGrade;
        if (grade === 'enabled' || grade === 'night') return commit({ scene: { ...sc, grade: { ...sc.grade, [grade]: (el as HTMLInputElement).checked } } });
        if (grade === 'strength') return commit({ scene: { ...sc, grade: { ...sc.grade, strength: el.value as GradeStrength } } });
        const sound = el.dataset.stgalSound;
        if (sound) {
            const so = settings.sound;
            const on = (el as HTMLInputElement).checked;
            const v = Number(el.value);
            switch (sound) {
                case 'enabled': return commit({ sound: { ...so, enabled: on } });
                case 'volume': return commit({ sound: { ...so, volume: v } });
                case 'fx': case 'ui': case 'typing': return commit({ sound: { ...so, [sound]: { ...so[sound], enabled: on } } });
                case 'fxVolume': return commit({ sound: { ...so, fx: { ...so.fx, volume: v } } });
                case 'uiVolume': return commit({ sound: { ...so, ui: { ...so.ui, volume: v } } });
                case 'typingVolume': return commit({ sound: { ...so, typing: { ...so.typing, volume: v } } });
                case 'dialogue': case 'narration': return commit({ sound: { ...so, typing: { ...so.typing, [sound]: el.value as TypingVoice } } });
            }
            return;
        }
        const motion = el.dataset.stgalSpriteMotion as keyof SpriteMotionSettings | undefined;
        if (motion) return commit({ sprite: { ...s, motion: { ...s.motion, [motion]: (el as HTMLInputElement).checked } } });
        if (el.dataset.stgalSprite === 'actions') return commit({ sprite: { ...s, actions: { ...s.actions, enabled: (el as HTMLInputElement).checked } } });
        if (el.dataset.stgalSprite === 'symbols') return commit({ sprite: { ...s, symbols: { ...s.symbols, enabled: (el as HTMLInputElement).checked } } });
        const symbol = el.dataset.stgalSymbolWords as MangaSymbolKind | undefined;
        if (symbol) {
            commit({ sprite: { ...s, symbols: { ...s.symbols, words: { ...s.symbols.words, [symbol]: parseWordList(el.value) } } } });
            el.value = settings.sprite.symbols.words[symbol].join('，');
            return;
        }
        if (el.dataset.stgalSprite === 'plantFeet') return commit({ sprite: { ...s, plantFeet: (el as HTMLInputElement).checked } });
        const kind = el.dataset.stgalSpriteWords as (typeof SPRITE_ACTION_KINDS)[number] | undefined;
        if (kind) {
            const words = { ...s.actions.words, [kind]: parseWordList(el.value) };
            commit({ sprite: { ...s, actions: { ...s.actions, words } } });
            el.value = settings.sprite.actions.words[kind].join('，');
        }
    });
    root.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;
        const s = settings.sprite;
        if (target.closest('[data-stgal-symbol-words-reset]')) {
            commit({ sprite: { ...s, symbols: { ...s.symbols, words: defaultSymbolWords() } } }, true);
            root.querySelector('[data-stgal-sprite-group="symbols"] details')?.setAttribute('open', '');
            return;
        }
        if (!target.closest('[data-stgal-sprite-words-reset]')) return;
        commit({ sprite: { ...s, actions: { ...s.actions, words: defaultActionWords() } } }, true);
        root.querySelector('[data-stgal-sprite-group="actions"] details')?.setAttribute('open', '');
    });
}
