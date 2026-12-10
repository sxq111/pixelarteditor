import { ReloadOutlined } from '@ant-design/icons';
import { Button, Divider, Empty, Space, Tag, Tooltip } from 'antd';
import { rgbToCss } from '../../utils/color';
import type { ArtworkInfo } from '../../utils/pixelEngine';

interface ArtworkInfoPanelProps {
  info: ArtworkInfo | null;
  hasImage: boolean;
  isStale: boolean;
  fileName: string;
  onRefresh: () => void;
}

export function ArtworkInfoPanel({
  info,
  hasImage,
  isStale,
  fileName,
  onRefresh,
}: ArtworkInfoPanelProps) {
  return (
    <aside className="editor-info-panel">
      <div className="info-panel-header">
        <Space size={8}>
          <span className="info-panel-title">画作信息区域</span>
          {hasImage && isStale && <Tag color="orange">已变更</Tag>}
        </Space>
        <Button
          size="small"
          icon={<ReloadOutlined />}
          disabled={!hasImage}
          type={isStale ? 'primary' : 'default'}
          onClick={onRefresh}
        >
          刷新
        </Button>
      </div>

      {!hasImage || !info ? (
        <div className="info-panel-empty">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="上传图片后展示画布与像素统计"
          />
        </div>
      ) : (
        <div className="info-panel-body">
          {fileName && (
            <div className="info-filename" title={fileName}>
              文件：{fileName}
            </div>
          )}

          <div className="info-stats-grid">
            <div className="info-stat-card">
              <div className="info-stat-label">画布宽高</div>
              <div className="info-stat-value">
                {info.width} × {info.height}
              </div>
              <div className="info-stat-sub">总像素 {info.totalPixels.toLocaleString()}</div>
            </div>

            <div className="info-stat-card accent">
              <div className="info-stat-label">非纯透明像素</div>
              <div className="info-stat-value">
                {info.nonTransparentPixels.toLocaleString()}
              </div>
              <div className="info-stat-sub">
                占比 {info.nonTransparentPercent.toFixed(1)}%
              </div>
            </div>

            <div className="info-stat-card">
              <div className="info-stat-label">纯透明像素</div>
              <div className="info-stat-value">
                {info.transparentPixels.toLocaleString()}
              </div>
              <div className="info-stat-sub">alpha = 0</div>
            </div>

            <div className="info-stat-card">
              <div className="info-stat-label">当前颜色数</div>
              <div className="info-stat-value">{info.uniqueColorCount} 色</div>
              <div className="info-stat-sub">按像素数降序</div>
            </div>
          </div>

          <Divider style={{ margin: '14px 0 10px' }} />

          <div className="info-colors-title">
            各个颜色数量（共 {info.colorCounts.length} 种）
          </div>

          <div className="info-color-list">
            {info.colorCounts.map((entry) => {
              const css = rgbToCss(entry.color);
              return (
                <div key={entry.key} className="info-color-row">
                  <Tooltip title={`${css} · ${entry.hex.toUpperCase()}`}>
                    <span
                      className="info-color-dot"
                      style={{ backgroundColor: css }}
                    />
                  </Tooltip>
                  <div className="info-color-text">
                    <div className="info-color-top">
                      <span className="info-color-rgb">{css}</span>
                      <span className="info-color-count">
                        <strong>{entry.count.toLocaleString()}</strong> px (
                        {entry.ratioPercent.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="info-color-bar-track">
                      <div
                        className="info-color-bar-fill"
                        style={{
                          width: `${Math.max(2, entry.ratioPercent)}%`,
                          backgroundColor: css,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
