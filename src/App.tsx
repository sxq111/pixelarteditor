import { useCallback, useMemo, useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { MapCard } from './components/MapCard';
import { PixelModal } from './components/PixelModal';
import { FILTER_OPTIONS, MAP_ITEMS, MAP_SUMMARY } from './data/maps';
import type { FilterKey, MapItem } from './types/map';
import './App.css';

export function App() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('NEW100');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MapItem | null>(null);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MAP_ITEMS.filter((item) => {
      const matchesFilter =
        activeFilter === 'ALL'
          ? true
          : activeFilter === 'NEW100'
            ? item.isNew
            : item.category === activeFilter;

      if (!matchesFilter) return false;
      if (!q) return true;

      return (
        item.zh.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        item.file.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.categoryZh.toLowerCase().includes(q)
      );
    });
  }, [activeFilter, searchQuery]);

  const selectedIndex = useMemo(() => {
    if (!selectedItem) return -1;
    return visibleItems.findIndex((m) => m.file === selectedItem.file);
  }, [selectedItem, visibleItems]);

  const handleCloseModal = useCallback(() => {
    setSelectedItem(null);
  }, []);

  const handleNavigateModal = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedItem || visibleItems.length === 0) return;
      const idx = visibleItems.findIndex((m) => m.file === selectedItem.file);
      if (idx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % visibleItems.length
          : (idx - 1 + visibleItems.length) % visibleItems.length;
      setSelectedItem(visibleItems[nextIdx]);
    },
    [selectedItem, visibleItems],
  );

  return (
    <div className="page">
      <header className="header">
        <h1>
          TTColor {MAP_SUMMARY.total} 张免费像素画地图库（完整保留细节 · 全部 ≤{' '}
          {MAP_SUMMARY.maxColorCount} 色）
        </h1>
        <div className="sub">
          共 <strong>{MAP_SUMMARY.total} 张</strong>（平均{' '}
          {MAP_SUMMARY.avgColorCount.toFixed(1)} 色/张，最高 {MAP_SUMMARY.maxColorCount}{' '}
          色），默认展示本次新增的{' '}
          <strong>{MAP_SUMMARY.newCount} 张复古物件（301–400）</strong>
          ，点击上方标签可切全部 {MAP_SUMMARY.total}{' '}
          张或按分类查看，点击任意图片可弹窗实时计算有效（非透明）像素数。
          <br />
          来源：Google Noto Emoji（Apache 2.0）与 Twemoji（CC-BY
          4.0），均可免费用于商业游戏，已避开纯黑 #000000 冲突。
          <br />
          资源目录：<code>pixel-art/</code> · 元数据：<code>manifest.json</code>
        </div>
      </header>

      <FilterBar
        options={FILTER_OPTIONS}
        activeFilter={activeFilter}
        searchQuery={searchQuery}
        matchedCount={visibleItems.length}
        onFilterChange={setActiveFilter}
        onSearchChange={setSearchQuery}
      />

      {visibleItems.length > 0 ? (
        <main className="grid">
          {visibleItems.map((item) => (
            <MapCard key={item.file} item={item} onSelect={setSelectedItem} />
          ))}
        </main>
      ) : (
        <div className="empty-state">未找到匹配“{searchQuery}”的像素画，请尝试更换关键字或切换分类。</div>
      )}

      <PixelModal
        item={selectedItem}
        currentIndex={selectedIndex}
        totalVisible={visibleItems.length}
        onClose={handleCloseModal}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}

export default App;
