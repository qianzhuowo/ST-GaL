// 世界观换皮（P12，移植自 qzGaLSystem fx-style.js:279-307 的 .igs-fx-title-card.is-<id> 与 fx-item.js:529-596 的 data-igs-era 物品卡）。
// 舞台节点挂 data-stgal-worldview（ReaderShell，值来自 stage/worldview.ts 的 resolveWorldview），这里按它给标题卡与物品卡叠一层；
// 组件不按世界观分支。规则由 theme.ts 写进受管的 #stgal-worldview（排在 #stgal-skin 之前）：
// - 标题卡：只作用于深色纱底卡（data-igs-tone="dark"，浅色实底卡沿用皮肤墨色，同旧版卡片主题总是写墨色）；
//   tone 用 :where() 不加特异度，与皮肤 titleCard 点缀同级，皮肤写了的属性仍以皮肤为准（旧版皮肤主题也盖过世界观）。
// - 物品卡：带 :not(#stgal-wv-x) 抬到高于皮肤物品卡框（同旧版 :not(#igs-era-x)）。
// 现代不叠任何东西；古代的标题卡是 P10 的宣纸竖幅（main.css，data-stgal-ancient），这里只补古代物品卡。
import { ROOT } from './frame';
import type { WorldviewId } from '@/stage/worldview';

export const WORLDVIEW_ATTR = 'data-stgal-worldview';

interface WorldSkin {
    /** 标题卡本体（字色、字体、字距、投影） */
    title?: string;
    /** 上下细线（::before / ::after 的底） */
    rule?: string;
    /** 物品卡：强调色、卡体、名字、说明 */
    item: { accent: string; card: string; name?: string; desc?: string; icon?: string };
}

const KAITI = '"STKaiti","KaiTi","Kaiti SC","楷体",serif';
const FANTASY_FONT = 'Georgia,"Times New Roman",serif';
const TAISHO_FONT = '"Yu Mincho","YuMincho","Hiragino Mincho ProN","MS PMincho",serif';
const HORROR_FONT = '"Source Han Serif CN","Noto Serif CJK SC","Songti SC",serif';
const MAGIC_FONT = '"IM Fell English",Georgia,"Times New Roman",serif';
const line = (color: string) => `linear-gradient(90deg,transparent,${color},transparent)`;

/** 旧版逐值（行号见 docs/演出-世界观.md） */
export const WORLD_SKINS: Readonly<Partial<Record<WorldviewId, WorldSkin>>> = Object.freeze({
    ancient: {
        item: {
            accent: '#b8452f',
            card: `gap:10px;border:1px solid #b8452f;border-radius:2px;outline:none;background:radial-gradient(ellipse at 18% 0%,rgba(255,255,255,.55),transparent 62%),repeating-linear-gradient(90deg,rgba(120,70,30,.035) 0 1px,transparent 1px 5px),#f6ecd4;color:#2b1d12;text-shadow:none;font-family:${KAITI};box-shadow:inset 0 0 0 2px #f6ecd4,inset 0 0 0 3px rgba(184,69,47,.55),0 3px 10px rgba(40,20,5,.35);-webkit-backdrop-filter:none;backdrop-filter:none;`,
            name: 'color:#2b1d12;letter-spacing:.04em;',
            desc: 'color:#6b5139;opacity:1;',
            icon: 'border-radius:2px;background:rgba(120,70,30,.07);box-shadow:inset 0 0 0 1px rgba(120,70,30,.35);color:#7a2a1a;',
        },
    },
    fantasy: {
        title: `color:#f6e7c1;font-family:${FANTASY_FONT};letter-spacing:.12em;text-shadow:0 2px 12px rgba(60,30,0,.85);`,
        rule: line('rgba(230,190,110,.9)'),
        item: { accent: '#b8862f', card: `border:1px solid #9c7a46;border-radius:4px;background:#efe2c2;color:#3a2614;box-shadow:inset 0 0 14px rgba(120,80,30,.2),0 3px 10px rgba(40,20,5,.35);font-family:${FANTASY_FONT};`, name: 'color:#3a2614;', desc: 'color:#6b5139;opacity:1;' },
    },
    scifi: {
        title: 'color:#bff6ff;letter-spacing:.2em;text-shadow:0 0 10px rgba(60,200,255,.85);',
        rule: line('rgba(80,220,255,.95)'),
        item: { accent: '#4fdcff', card: 'border:1px solid rgba(80,220,255,.7);border-radius:4px;background:rgba(8,24,36,.9);color:#d8fbff;box-shadow:0 0 12px rgba(60,200,255,.4),inset 0 0 10px rgba(60,200,255,.15);', name: 'color:#d8fbff;letter-spacing:.04em;', desc: 'color:#8fd8e8;opacity:1;' },
    },
    apocalypse: {
        title: 'color:#efe4cc;font-family:"Courier New",monospace;letter-spacing:.08em;text-shadow:0 2px 6px rgba(0,0,0,.9);',
        rule: line('rgba(200,150,80,.75)'),
        item: { accent: '#c8964f', card: 'border:1px dashed rgba(200,150,80,.6);border-radius:2px;background:rgba(48,40,32,.94);color:#e8dfcf;box-shadow:0 3px 12px rgba(0,0,0,.5);font-family:"Courier New",monospace;', name: 'color:#e8dfcf;', desc: 'color:#b8a888;opacity:1;' },
    },
    taisho: {
        title: `color:#f4ead6;font-family:${TAISHO_FONT};letter-spacing:.16em;text-shadow:0 2px 10px rgba(60,16,12,.85);`,
        rule: line('rgba(201,162,92,.95)'),
        item: { accent: '#7b2e2a', card: `border:1px solid #7b2e2a;border-radius:3px;background:#f4ead6;color:#2a1c18;box-shadow:inset 0 0 0 2px #f4ead6,inset 0 0 0 3px rgba(123,46,42,.4),0 3px 10px rgba(40,12,8,.35);font-family:${TAISHO_FONT};`, name: 'color:#2a1c18;', desc: 'color:#6b4a40;opacity:1;' },
    },
    magic: {
        title: `color:#f6e7c1;font-family:${MAGIC_FONT};letter-spacing:.14em;text-shadow:0 0 14px rgba(255,214,120,.65),0 2px 10px rgba(10,12,40,.9);`,
        rule: `${line('rgba(255,214,120,.95)')};box-shadow:0 0 8px rgba(255,214,120,.6)`,
        item: { accent: '#ffd36a', card: `border:1px solid rgba(201,162,74,.8);border-radius:4px;background:linear-gradient(180deg,rgba(28,34,72,.94),rgba(14,18,42,.95));color:#f3e2b6;box-shadow:0 0 14px rgba(255,214,120,.25),0 3px 10px rgba(0,0,0,.4);font-family:${MAGIC_FONT};`, name: 'color:#f6e7c1;', desc: 'color:#c9b98e;opacity:1;' },
    },
    horror: {
        title: `color:#e4dad4;font-family:${HORROR_FONT};letter-spacing:.3em;text-shadow:0 2px 12px rgba(0,0,0,.95);`,
        rule: `${line('rgba(160,14,22,.9)')};box-shadow:none`,
        item: { accent: '#d1121b', card: `border:1px solid rgba(150,16,24,.75);border-radius:2px;background:linear-gradient(180deg,rgba(18,12,12,.94),rgba(8,6,6,.96));color:#e4dad4;box-shadow:0 3px 12px rgba(0,0,0,.5);font-family:${HORROR_FONT};`, desc: 'color:#a99d97;opacity:1;' },
    },
});

function worldSkinRules(id: WorldviewId, skin: WorldSkin, exempt: string): string[] {
    const at = `${ROOT}[${WORLDVIEW_ATTR}="${id}"]`;
    const title = `${at} .stgal-title-card:where([data-igs-tone="dark"]):not([data-stgal-ancient])`;
    const card = `${at}${exempt} .stgal-item-card:not(#stgal-wv-x)`;
    const rules: string[] = [];
    if (skin.title) rules.push(`${title}{${skin.title}}`);
    if (skin.rule) rules.push(`${title}::before,${title}::after{background:${skin.rule};}`);
    const i = skin.item;
    rules.push(`${card}{--igs-item-accent-c:${i.accent};${i.card}}`);
    rules.push(`${card} .stgal-item-title,${card} .stgal-item-title b,${card} .stgal-item-draw{color:inherit;}`);
    if (i.name) rules.push(`${card} .stgal-item-title b{${i.name}}`);
    if (i.desc) rules.push(`${card} .stgal-item-note{${i.desc}}`);
    if (i.icon) rules.push(`${card} .stgal-item-icon{${i.icon}}`);
    return rules;
}

/**
 * 某个世界观的换皮规则（ROOT 占位）；现代为空。只注入当前世界观这一份（theme.ts applyWorldviewSkin），字体加载因此也只看用到的。
 * ownItemSkins：物品卡不跟世界观换皮的皮肤（SkinDef.ownsItemCard；旧版水墨武侠任何世界观都用自己的拓片卡，fx-item-render.js:61-62）
 */
export function worldviewSkinCss(id: WorldviewId, ownItemSkins: readonly string[]): string {
    const skin = WORLD_SKINS[id];
    if (!skin) return '';
    const exempt = ownItemSkins.map((s) => `:not([data-igs-dialog-skin="${s}"])`).join('');
    return worldSkinRules(id, skin, exempt).join('\n');
}
