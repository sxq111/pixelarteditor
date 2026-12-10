import rawManifest from '../../manifest.json';
import type { FilterOption, MapItem, RawManifest } from '../types/map';

const CATEGORY_ORDER = [
  'Retro Tech',
  'Vintage Clocks',
  'Vintage Desk',
  'Classic Music',
  'Retro Hardware',
  'Retro Living',
  'Quirky & Meme',
  'Fantasy & Myth',
  'Exotic Creatures',
  'RPG & Relics',
  'Sci-Fi & Retro',
  'Scenes',
  'Animals',
  'Food',
  'Fun & Objects',
] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  'Retro Tech': '复古数码/影音',
  'Vintage Clocks': '钟表与仪器',
  'Vintage Desk': '书桌/邮筒/纸媒',
  'Classic Music': '古典与怀旧乐器',
  'Retro Hardware': '机械与五金工具',
  'Retro Living': '复古生活与出行',
  'Quirky & Meme': '奇趣与魔性',
  'Fantasy & Myth': '奇幻与神话',
  'Exotic Creatures': '稀有与奇异生物',
  'RPG & Relics': '地牢/宝物/复古玩法',
  'Sci-Fi & Retro': '异象/科幻/老电器',
  Scenes: '带背景风景与地标',
  Animals: '可爱动物',
  Food: '水果与美食',
  'Fun & Objects': '载具/运动/节庆',
};

const manifest = rawManifest as RawManifest;

function parseMapId(stem: string, fallbackIndex: number): number {
  const match = /^(\d+)_/.exec(stem);
  return match ? Number.parseInt(match[1], 10) : fallbackIndex + 1;
}

export const MAP_ITEMS: MapItem[] = manifest.maps.map((item, index) => {
  const id = parseMapId(item.stem, index);
  return {
    ...item,
    id,
    isNew: id >= 301,
    categoryZh: CATEGORY_LABELS[item.category] ?? item.category,
    imageUrl: `pixel-art/${item.file}`,
  };
});

export const MAP_SUMMARY = (() => {
  const total = MAP_ITEMS.length;
  const newCount = MAP_ITEMS.filter((m) => m.isNew).length;
  const totalColors = MAP_ITEMS.reduce((sum, m) => sum + m.colorCount, 0);
  const maxColorCount = MAP_ITEMS.reduce((max, m) => Math.max(max, m.colorCount), 0);
  return {
    total,
    newCount,
    avgColorCount: total > 0 ? totalColors / total : 0,
    maxColorCount,
  };
})();

export const FILTER_OPTIONS: FilterOption[] = (() => {
  const categoryCounts = new Map<string, number>();
  for (const item of MAP_ITEMS) {
    categoryCounts.set(item.category, (categoryCounts.get(item.category) ?? 0) + 1);
  }

  const orderedCategories: string[] = [];
  for (const cat of CATEGORY_ORDER) {
    if (categoryCounts.has(cat)) {
      orderedCategories.push(cat);
    }
  }
  for (const cat of categoryCounts.keys()) {
    if (!orderedCategories.includes(cat)) {
      orderedCategories.push(cat);
    }
  }

  return [
    { key: 'NEW100', label: '本次复古新增 301–400', count: MAP_SUMMARY.newCount },
    { key: 'ALL', label: '全部', count: MAP_SUMMARY.total },
    ...orderedCategories.map((cat) => ({
      key: cat,
      label: CATEGORY_LABELS[cat] ?? cat,
      count: categoryCounts.get(cat) ?? 0,
    })),
  ];
})();
