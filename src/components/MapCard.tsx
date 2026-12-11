import { memo } from 'react';
import { EditOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import type { MapItem } from '../types/map';

interface MapCardProps {
  item: MapItem;
  onSelect: (item: MapItem) => void;
  onEdit: (item: MapItem) => void;
}

export const MapCard = memo(function MapCard({ item, onSelect, onEdit }: MapCardProps) {
  return (
    <article className="card">
      <button
        type="button"
        className="thumb"
        onClick={() => onSelect(item)}
        aria-label={
          item.en ? `查看 ${item.zh} (${item.en}) 有效像素数量` : `查看 ${item.zh} 有效像素数量`
        }
      >
        {item.isNew && <span className="badge-new">NEW</span>}
        <img src={item.imageUrl} alt={item.en || item.zh} loading="lazy" />
      </button>

      <div className="card-title-row">
        <div className="title">
          {item.zh}
          {item.en && (
            <>
              {' '}
              <span className="en">{item.en}</span>
            </>
          )}
        </div>
        <Button
          size="small"
          type="link"
          icon={<EditOutlined />}
          className="card-edit-btn"
          onClick={() => onEdit(item)}
        >
          去编辑
        </Button>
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
