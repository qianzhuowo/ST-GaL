// 「调整立绘」编辑态（P15，旧版 log-reader-layer.js:664-712 toggleLogEdit / finishEdit）：纵向阅读时调头像取景。
// 工具栏 sprite-edit 开关它，纵向布局（ui/layouts/LogLayout.vue）按它画编辑条、接拖动缩放。
// 编辑中改的是草稿；保存才写 settings.reader.adjust（扩展设置），取消回到进入前。取景规则在 stage/avatar-frame.ts。
import { ref } from 'vue';
import type { Host } from '@/host/context';
import { saveSettings, type StGalSettings } from '@/host/settings';
import { clampAdjust, findAdjust, type AvatarAdjust, type AvatarAdjustMap, type AvatarKeys } from '@/stage/avatar-frame';
import { readerVersion } from '@/ui/settings/state';

export interface AvatarEditState {
    draft: AvatarAdjustMap;
    /** 选中的头像（拖过、点过的那个）；没选为 null，缩放与重置不可用 */
    pick: AvatarKeys | null;
}

export const avatarEdit = ref<AvatarEditState | null>(null);

/** 当前生效的手调表：编辑中是草稿，否则是设置 */
export function adjustMapOf(reader: StGalSettings['reader']): AvatarAdjustMap {
    return avatarEdit.value?.draft ?? reader.adjust;
}

export function startAvatarEdit(settings: StGalSettings): void {
    avatarEdit.value = { draft: JSON.parse(JSON.stringify(settings.reader.adjust)) as AvatarAdjustMap, pick: null };
}

export function finishAvatarEdit(host: Host, settings: StGalSettings, save: boolean): void {
    const edit = avatarEdit.value;
    if (!edit) return;
    avatarEdit.value = null;
    if (!save) return;
    settings.reader = { ...settings.reader, adjust: edit.draft };
    saveSettings(host);
    readerVersion.value++;
}

/** 工具栏按钮：没在编辑就进入，编辑中再点 = 保存（同旧版） */
export function toggleAvatarEdit(host: Host, settings: StGalSettings): void {
    if (avatarEdit.value) finishAvatarEdit(host, settings, true);
    else startAvatarEdit(settings);
}

/** 改选中头像的取景：拿它现在命中的手调（组键 → 身份），改完写到它自己的键上 */
export function changeAdjust(keys: AvatarKeys, change: (a: AvatarAdjust) => Partial<AvatarAdjust>): void {
    const edit = avatarEdit.value;
    if (!edit) return;
    const cur = findAdjust(edit.draft, keys)?.adjust ?? { x: 0, y: 0, z: 1 };
    edit.draft = { ...edit.draft, [keys.own]: clampAdjust({ ...cur, ...change(cur) }) };
    edit.pick = keys;
}

/** 重置选中的头像：只去掉它命中的那一层（先组键，没有时才是整个角色），回到下一层或自动取景 */
export function resetPicked(): void {
    const edit = avatarEdit.value;
    if (!edit?.pick) return;
    const hit = findAdjust(edit.draft, edit.pick);
    if (!hit) return;
    const { [hit.key]: _gone, ...rest } = edit.draft;
    edit.draft = rest;
}
