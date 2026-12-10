import { memo } from 'react';
import type { MapItem } from '../types/map';

interface MapCardProps {
  item: MapItem;
  onSelect: (item: MapItem) => void;
}

export const MapCard = memo(function MapCard({ item, onSelect }: MapCardProps) {
  return (
    <article className="card">
      <button
        type="button"
        className="thumb"
        onClick={() => onSelect(item)}
        aria-label={`查看 ${item.zh} (${item.en}) 有效像素数量`}
      >
        {item.isNew && <span className="badge-new">NEW</span>}
        <img src={item.imageUrl} alt={item.en} loading="lazy" />
      </button>

      <div className="title">
        {item.zh} <span className="en">{item.en}</span>
      </div>
      <div className="meta">
        {item.file} · {item.width}×{item.height} · <strong>{item.colorCount} 色</strong>
      </div>
      <div className="lic">
        {item.categoryZh} · {item.license}
      </div>
      <div className="swatches">
        {item.colors.map((hex) => (
          <span
            key={hex}
            className="sw"
            style={{ backgroundColor: hex }}
            title={hex}
          />
        ))}
      </div>
    </article>
  );
});
