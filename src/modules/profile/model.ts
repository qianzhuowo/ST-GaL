// 可选模块「资料页」的纯函数：日记、地图、人物关系。全部从楼层正文与角色状态投影，不另存数据。
import type { StageEvent } from '@/stage/events';
import type { CharStateView } from '@/state/character-hook';

export interface FloorEvents {
    floor: number;
    events: readonly StageEvent[];
}

export interface DiaryEntry {
    /** 时段文字（来自 [igs-scene] 的时间栏；开头没写时为空） */
    time: string;
    firstFloor: number;
    lastFloor: number;
    locations: string[];
    people: string[];
    items: string[];
}

export interface MapPlace {
    name: string;
    /** 第几个去过的地点（从 1 数） */
    order: number;
    visits: number;
    firstFloor: number;
    lastFloor: number;
}

export interface Relation {
    name: string;
    lines: number;
    firstFloor: number;
    state: CharStateView | null;
}

const push = (list: string[], v: string) => {
    if (v && !list.includes(v)) list.push(v);
};

/** 日记：按 [igs-scene] 的时间栏分段；时间变化就开新的一段，同一段汇总地点、出场人物、获得物品 */
export function buildDiary(floors: readonly FloorEvents[]): DiaryEntry[] {
    const out: DiaryEntry[] = [];
    let cur: DiaryEntry | null = null;
    const open = (time: string, floor: number): DiaryEntry => {
        const e: DiaryEntry = { time, firstFloor: floor, lastFloor: floor, locations: [], people: [], items: [] };
        out.push(e);
        return e;
    };
    for (const { floor, events } of floors) {
        for (const e of events) {
            if (e.kind === 'scene') {
                if (e.time && e.time !== cur?.time) cur = open(e.time, floor);
                cur ??= open('', floor);
                push(cur.locations, e.location);
            } else if (e.kind === 'say' || e.kind === 'thought' || e.kind === 'item') {
                cur ??= open('', floor);
                if (e.kind === 'item') push(cur.items, e.count > 1 ? `${e.name}×${e.count}` : e.name);
                else push(cur.people, e.character);
            } else {
                continue;
            }
            cur.lastFloor = floor;
        }
    }
    return out.filter((e) => e.locations.length || e.people.length || e.items.length);
}

/** 地图：[igs-scene] 出现过的地点，按第一次到访排序；连续停留在同一地点只算一次到访 */
export function buildMap(floors: readonly FloorEvents[]): MapPlace[] {
    const map = new Map<string, MapPlace>();
    let here = '';
    for (const { floor, events } of floors) {
        for (const e of events) {
            if (e.kind !== 'scene' || !e.location) continue;
            const place = map.get(e.location) ?? { name: e.location, order: map.size + 1, visits: 0, firstFloor: floor, lastFloor: floor };
            if (e.location !== here) place.visits++;
            place.lastFloor = floor;
            map.set(e.location, place);
            here = e.location;
        }
    }
    return [...map.values()];
}

/** 人物关系：出场过（台词/独白）或有状态记录的角色；有状态的按好感从高到低，其余按出场先后 */
export function buildRelations(floors: readonly FloorEvents[], states: Readonly<Record<string, CharStateView>> | null): Relation[] {
    const map = new Map<string, Relation>();
    for (const { floor, events } of floors) {
        for (const e of events) {
            if (e.kind !== 'say' && e.kind !== 'thought') continue;
            const r = map.get(e.character) ?? { name: e.character, lines: 0, firstFloor: floor, state: null };
            r.lines++;
            map.set(e.character, r);
        }
    }
    for (const [name, s] of Object.entries(states ?? {})) {
        const r = map.get(name) ?? { name, lines: 0, firstFloor: Number.MAX_SAFE_INTEGER, state: null };
        r.state = s;
        map.set(name, r);
    }
    return [...map.values()].sort((a, b) => {
        if (a.state && b.state) return b.state.favor - a.state.favor;
        if (a.state || b.state) return a.state ? -1 : 1;
        return a.firstFloor - b.firstFloor;
    });
}
