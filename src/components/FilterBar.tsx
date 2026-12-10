import type { FilterKey, FilterOption } from '../types/map';

interface FilterBarProps {
  options: FilterOption[];
  activeFilter: FilterKey;
  searchQuery: string;
  matchedCount: number;
  onFilterChange: (filter: FilterKey) => void;
  onSearchChange: (query: string) => void;
}

export function FilterBar({
  options,
  activeFilter,
  searchQuery,
  matchedCount,
  onFilterChange,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="toolbar">
      <div className="search-row">
        <div className="search-box">
          <input
            type="search"
            className="search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索中文名 / 英文名 / 文件名（如 狐狸、pager、01）..."
            aria-label="搜索像素画"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="清空搜索"
            >
              ×
            </button>
          )}
        </div>
        <span className="result-count">当前展示 {matchedCount} 张</span>
      </div>

      <div className="filters" role="tablist" aria-label="地图分类筛选">
        {options.map((opt) => (
          <button
            key={opt.key}
            type="button"
            role="tab"
            aria-selected={activeFilter === opt.key}
            className={`fbtn${activeFilter === opt.key ? ' active' : ''}`}
            onClick={() => onFilterChange(opt.key)}
          >
            {opt.label} ({opt.count})
          </button>
        ))}
      </div>
    </div>
  );
}
