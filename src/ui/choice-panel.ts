// 设置浮层「播放」分区里的「选项」一组：正文选项兜底、点击后发送或只填入、选项字号、位置、宽度跟随文字、「使用物品」按钮、常用行动。
// 唯一写入口 commitChoices：规范化 settings.choices → saveSettings → choiceVersion 自增（选项来源、位置与字号据此重算）。
// 放在「播放」：选项是读到最新楼时的交互（自动播放 / 跳过在这里停、数字键选择也在本分区的快捷键表里）；
// 「演出」分区的档位只管立绘与转场，放进去会让档位下拉误以为多了一组开关。
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { CHOICE_FONT_SIZES, QUICK_ACTION_LIMIT, normalizeChoiceSettings, normalizeQuickActions, type ChoicePosition, type ChoiceSettings } from '@/stage/choices';
import { choiceVersion } from '@/ui/settings/state';

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function choiceControlsHtml(settings: StGalSettings): string {
    const c = settings.choices;
    const sizes = CHOICE_FONT_SIZES.map((n) => `<option value="${n}" ${n === c.fontSize ? 'selected' : ''}>${n}px</option>`).join('');
    const action = (id: ChoiceSettings['clickAction'], label: string) => `<option value="${id}" ${c.clickAction === id ? 'selected' : ''}>${label}</option>`;
    const pos = (id: ChoicePosition, label: string) => `<option value="${id}" ${c.position === id ? 'selected' : ''}>${label}</option>`;
    const box = (key: 'bodyFallback' | 'widthFollowsText' | 'itemButton', label: string) =>
        `<label class="checkbox_label"><input type="checkbox" data-stgal-choice="${key}" ${c[key] ? 'checked' : ''}><span>${label}</span></label>`;
    return `
        <b>选项</b>
        ${box('bodyFallback', '没有选项标签和选项表时，识别正文末尾的选项列表')}
        <div class="stgal-settings-row">
            <span>点击选项后</span>
            <select class="text_pole" data-stgal-choice="clickAction">${action('send', '填入输入框并发送')}${action('fill', '只填入输入框（自己改了再发）')}</select>
        </div>
        <div class="stgal-settings-row">
            <span>选项字号</span>
            <select class="text_pole" data-stgal-choice="fontSize">${sizes}</select>
        </div>
        <div class="stgal-settings-row">
            <span>选项位置</span>
            <select class="text_pole" data-stgal-choice="position">${pos('top-left', '左上角')}${pos('top-center', '正上方居中')}${pos('top-right', '右上角')}</select>
        </div>
        ${box('widthFollowsText', '按钮宽度跟随文字（关：跟随对话框）')}
        ${box('itemButton', '显示「使用物品」按钮（需开启「物品」和「数值、货币与背包」模块，背包空时不出现）')}
        <label class="stgal-settings-row stgal-settings-col">
            <span>常用行动（每行一条，最多 ${QUICK_ACTION_LIMIT} 条，附在选项后面）</span>
            <textarea class="text_pole" rows="3" data-stgal-choice="quickActions" placeholder="观察四周&#10;离开这里">${escapeHtml(c.quickActions.join('\n'))}</textarea>
        </label>
        <small class="stgal-settings-hint">选项只在最新一楼的最后一页出现，AI 回复中不显示；自动播放与跳过会停在这里。数字键 1–9 直接选，↑↓ 加回车也能选，Esc 收起。选项经酒馆输入框和发送按钮发出，和手打一样。装了数据库插件且有「选项 / 选项表 / 行动选项 / 检定建议表」时以表为准；检定建议表的骰子命令经骰子系统判定。</small>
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
        const el = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
        const key = el.dataset.stgalChoice as keyof ChoiceSettings | undefined;
        if (key === 'bodyFallback' || key === 'widthFollowsText' || key === 'itemButton') commitChoices(host, settings, { [key]: (el as HTMLInputElement).checked });
        else if (key === 'clickAction') commitChoices(host, settings, { clickAction: el.value as ChoiceSettings['clickAction'] });
        else if (key === 'fontSize') commitChoices(host, settings, { fontSize: Number(el.value) });
        else if (key === 'position') commitChoices(host, settings, { position: el.value as ChoicePosition });
        else if (key === 'quickActions') {
            commitChoices(host, settings, { quickActions: normalizeQuickActions(el.value) });
            el.value = settings.choices.quickActions.join('\n'); // 截断、去重后的结果回写，用户看得到实际生效的
        }
    });
}
