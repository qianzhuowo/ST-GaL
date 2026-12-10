// 测试楼（验证脚本公共）：测试楼带 extra.stgalTest = '<脚本名>' 留在聊天里，下次复用。
// 约定：
// - 每个脚本的测试楼是一组固定内容的楼，集中放在聊天最后（脚本都按「最新楼」打开演出、翻到最新等）；
// - 开头 useTestFloors：最后几楼正是这组内容、聊天里也没有本脚本别的楼就直接复用；否则清掉本脚本的楼
//   （同名标记、'<脚本名>-temp' 临时楼、旧版带时间戳的 '<脚本名>-数字'）再追加到最后，保存并重载聊天；
// - 只为测「新楼到来」这类实时行为临时推的楼用 pushTempFloors（标记 '<脚本名>-temp'，不保存）；
// - 收尾 settleTestFloors：删临时楼、把测试中编辑过的测试楼改回原文，保存并重载；测试楼不删。
// 几个脚本共用一个聊天时各自的测试楼都留着；谁最后跑谁的在最后，所以只有同一脚本连着跑才直接复用，
// 换了脚本会把自己那组挪回最后（删旧的再追加，聊天里始终每个脚本一组）。

/** 某脚本的临时楼标记 */
export const tempTag = (tag) => `${tag}-temp`;

/** floors：[{ mes, user?, name?, date? }]。复用时只比内容（mes、是否用户楼）；date 给了就把楼的 send_date 同步成这次的
 *  （按日期分组的断言按「今天 / 昨天」算，日期每天都在变，不拿它判断是不是同一组楼） */
const specOf = (floors) => floors.map((f) => ({ mes: f.mes, user: Boolean(f.user), name: f.name ?? null, date: f.date ?? null }));

/** 准备测试楼：返回 { reused, start }，start 是第一座测试楼的楼号 */
export async function useTestFloors(page, tag, floors) {
    const spec = specOf(floors);
    const result = await page.evaluate(async ({ tag, temp, spec }) => {
        const ctx = globalThis.SillyTavern.getContext();
        const chat = ctx.chat;
        const stamped = new RegExp(`^${tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-\\d+$`);
        const isOurs = (t) => t === tag || t === temp || (typeof t === 'string' && stamped.test(t));
        // 被 swipe 过的楼 extra 会换成新生成的，标记只留在 swipe_info 里：也算本脚本的（要清掉）
        const ours = (m) => isOurs(m?.extra?.stgalTest) || (m?.swipe_info ?? []).some((s) => isOurs(s?.extra?.stgalTest));
        // 只有一个 swipe、内容原样才算同一座楼（多出来的 swipe 说明被误触发过重新生成）
        const same = (m, f) => m?.extra?.stgalTest === tag && m.mes === f.mes && Boolean(m.is_user) === f.user && (m.swipes?.length ?? 1) <= 1;
        const start = chat.length - spec.length;
        const atEnd = start >= 0 && spec.every((f, i) => same(chat[start + i], f));
        const own = chat.filter(ours).length;
        if (atEnd && own === spec.length) {
            spec.forEach((f, i) => { if (f.date !== null) chat[start + i].send_date = f.date; });
            return { reused: true, start };
        }
        for (let i = chat.length - 1; i >= 0; i--) if (ours(chat[i])) chat.splice(i, 1);
        const at = chat.length;
        const now = new Date().toISOString();
        for (const f of spec) {
            chat.push({ name: f.name ?? (f.user ? 'me' : 'test'), is_user: f.user, is_system: false, send_date: f.date ?? now, extra: { stgalTest: tag }, mes: f.mes });
        }
        await ctx.saveChat();
        await ctx.reloadCurrentChat?.();
        return { reused: false, start: at };
    }, { tag, temp: tempTag(tag), spec });
    if (!result.reused) {
        await page.waitForFunction(({ tag, spec }) => {
            const chat = globalThis.SillyTavern.getContext().chat;
            const start = chat.length - spec.length;
            return start >= 0 && spec.every((f, i) => chat[start + i]?.extra?.stgalTest === tag && chat[start + i].mes === f.mes);
        }, { tag, spec }, { timeout: 15000 });
    }
    return result;
}

/** 临时推楼（测新楼到来）：只在内存里追加并发 MESSAGE_RECEIVED；返回 { start, emitMs }。
 *  楼可带 swipes（内容列表，停在 0 号）：测切 swipe 的那楼用临时楼，保留的测试楼不带 swipe */
export function pushTempFloors(page, tag, floors) {
    const spec = specOf(floors).map((f, i) => ({ ...f, swipes: floors[i].swipes ?? null }));
    return page.evaluate(async ({ temp, spec }) => {
        const ctx = globalThis.SillyTavern.getContext();
        const start = ctx.chat.length;
        for (const f of spec) {
            const msg = { name: f.name ?? (f.user ? 'me' : 'test'), is_user: f.user, is_system: false, send_date: f.date ?? new Date().toISOString(), extra: { stgalTest: temp }, mes: f.mes };
            if (f.swipes) Object.assign(msg, { swipes: [...f.swipes], swipe_id: 0 });
            ctx.chat.push(msg);
        }
        const t = performance.now();
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_RECEIVED, ctx.chat.length - 1);
        return { start, emitMs: performance.now() - t };
    }, { temp: tempTag(tag), spec });
}

/** 收尾：删临时楼、编辑过的测试楼改回原文，保存聊天（连同此前在内存里恢复好的元数据）并重载。
 *  放在恢复元数据之后调用。返回 { ok, kept, temp }：ok = 测试楼原样留在最后且没有临时楼 */
export async function settleTestFloors(page, tag, floors) {
    return page.evaluate(async ({ tag, temp, spec }) => {
        const ctx = globalThis.SillyTavern.getContext();
        const chat = ctx.chat;
        let changed = false;
        for (let i = chat.length - 1; i >= 0; i--) if (chat[i]?.extra?.stgalTest === temp) { chat.splice(i, 1); changed = true; }
        const own = chat.filter((m) => m?.extra?.stgalTest === tag);
        if (own.length === spec.length) {
            own.forEach((m, i) => {
                if (m.mes === spec[i].mes) return;
                m.mes = spec[i].mes;
                if (Array.isArray(m.swipes)) m.swipes[m.swipe_id ?? 0] = spec[i].mes;
                changed = true;
            });
        }
        await ctx.saveChat();
        if (changed) await ctx.reloadCurrentChat?.();
        const now = ctx.chat;
        const start = now.length - spec.length;
        const atEnd = start >= 0 && spec.every((f, i) => now[start + i]?.extra?.stgalTest === tag && now[start + i].mes === f.mes);
        const kept = now.filter((m) => m?.extra?.stgalTest === tag).length;
        const left = now.filter((m) => m?.extra?.stgalTest === temp).length;
        return { ok: atEnd && kept === spec.length && left === 0, kept, temp: left };
    }, { tag, temp: tempTag(tag), spec: specOf(floors) });
}
