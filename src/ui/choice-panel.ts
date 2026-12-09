// 设置浮层「播放」分区里的「选项」一组：正文选项兜底、点击后发送或只填入、选项字号。
// 唯一写入口 commitChoices：规范化 settings.choices → saveSettings → choiceVersion 自增（选项来源与字号据此重算）。
// 放在「播放」：选项是读到最新楼时的交互（自动播放 / 跳过在这里停、数字键选择也在本分区的快捷键表里）；
// 「演出」分区的档位只管立绘与转场，放进去会让档位下拉误以为多了一组开关。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { CHOICE_FONT_SIZES, normalizeChoiceSettings, type ChoiceSettings } from '@/stage/choices';
import { choiceVersion } from '@/ui/settings/state';

export function choiceControlsHtml(settings: StGalSettings): string {
    const c = settings.choices;
    const sizes = CHOICE_FONT_SIZES.map((n) => `<option value="${n}" ${n === c.fontSize ? 'selected' : ''}>${n}px</option>`).join('');
    const action = (id: ChoiceSettings['clickAction'], label: string) => `<option value="${id}" ${c.clickAction === id ? 'selected' : ''}>${label}</option>`;
    return `
        <b>选项</b>
        <label class="checkbox_label"><input type="checkbox" data-stgal-choice="bodyFallback" ${c.bodyFallback ? 'checked' : ''}><span>没有选项标签时，识别正文末尾的选项列表</span></label>
        <div class="stgal-settings-row">
            <span>点击选项后</span>
            <select class="text_pole" data-stgal-choice="clickAction">${action('send', '填入输入框并发送')}${action('fill', '只填入输入框（自己改了再发）')}</select>
        </div>
        <div class="stgal-settings-row">
            <span>选项字号</span>
            <select class="text_pole" data-stgal-choice="fontSize">${sizes}</select>
        </div>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。</small>
    `;
}

/** 选项设置的唯一写入口 */
export function commitChoices(host: Host, settings: StGalSettings, patch: Partial<ChoiceSettings>): void {
    settings.choices = normalizeChoiceSettings({ ...settings.choices, ...patch });
    saveSettings(host);
    choiceVersion.value++;
}

export function bindChoiceControls(root: HTMLElement, host: Host, settings: StGalSettings): void {
    root.addEventListener('change', (event) => {
        const el = event.target as HTMLInputElement | HTMLSelectElement;
        const key = el.dataset.stgalChoice as keyof ChoiceSettings | undefined;
        if (key === 'bodyFallback') commitChoices(host, settings, { bodyFallback: (el as HTMLInputElement).checked });
        else if (key === 'clickAction') commitChoices(host, settings, { clickAction: el.value as ChoiceSettings['clickAction'] });
        else if (key === 'fontSize') commitChoices(host, settings, { fontSize: Number(el.value) });
    });
}
