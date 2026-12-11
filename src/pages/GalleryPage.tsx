import { useCallback, useMemo, useState } from 'react';
import { EditOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { FilterBar } from '../components/FilterBar';
import { MapCard } from '../components/MapCard';
import { PixelModal } from '../components/PixelModal';
import { FILTER_OPTIONS, MAP_ITEMS, MAP_SUMMARY } from '../data/maps';
import type { FilterKey, MapItem } from '../types/map';

export function GalleryPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('NEW875_14C');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MapItem | null>(null);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MAP_ITEMS.filter((item) => {
      const matchesFilter =
        activeFilter === 'ALL'
          ? true
          : activeFilter === 'NEW875_14C'
            ? item.id >= 1101
            : activeFilter === 'NEW200_REAL'
              ? item.id >= 901 && item.id <= 1100
              : activeFilter === 'NEW300'
                ? item.id >= 601 && item.id <= 900
                : activeFilter === 'NEW200'
                  ? item.id >= 401 && item.id <= 600
                  : activeFilter === 'NEW100'
                    ? item.id >= 301 && item.id <= 400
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

  const handleEditItem = useCallback(
    (item: MapItem) => {
      setSelectedItem(null);
      navigate(`/editor?map=${encodeURIComponent(item.file)}`);
    },
    [navigate],
  );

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
        <div className="header-top">
          <h1>
            TTColor {MAP_SUMMARY.total} 张免费像素画地图库（完整保留细节 · 全部 ≤{' '}
            {MAP_SUMMARY.maxColorCount} 色）
          </h1>
          <Button
            type="primary"
            size="large"
            icon={<EditOutlined />}
            onClick={() => navigate('/editor')}
          >
            图片编辑
          </Button>
        </div>
        <div className="sub">
          共 <strong>{MAP_SUMMARY.total} 张</strong>（平均{' '}
          {MAP_SUMMARY.avgColorCount.toFixed(1)} 色/张，最高 {MAP_SUMMARY.maxColorCount}{' '}
          色），默认展示本次新增的{' '}
          <strong>
            {MAP_SUMMARY.new14cCount} 张 14 色以内各国美食（1101–1975：美食图片1～美食图片{MAP_SUMMARY.new14cCount}，160×160，≤ 14 色）
          </strong>
          ，点击上方标签可按分类查看或切换全部 {MAP_SUMMARY.total}{' '}
          张，点击任意图片可实时计算有效像素或直接「去编辑」。
          <br />
          来源：原创半写实像素画（CC0 免费商用）、Microsoft Fluent UI Emoji（MIT）、Google Noto Emoji（Apache 2.0）、Iconito Food（MIT）、SVG Repo（CC0 / PD / MIT / CC-BY 4.0）、Mozilla FxEmoji（Apache 2.0）、Twemoji（CC-BY 4.0）与 Streamline Emojis（CC-BY 4.0），均可免费商用，已避开纯黑 #000000 冲突。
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
            <MapCard
              key={item.file}
              item={item}
              onSelect={setSelectedItem}
              onEdit={handleEditItem}
            />
          ))}
        </main>
      ) : (
        <div className="empty-state">
          未找到匹配“{searchQuery}”的像素画，请尝试更换关键字或切换分类。
        </div>
      )}

      <PixelModal
        item={selectedItem}
        currentIndex={selectedIndex}
        totalVisible={visibleItems.length}
        onClose={handleCloseModal}
        onNavigate={handleNavigateModal}
        onEdit={handleEditItem}
      />
    </div>
  );
}
