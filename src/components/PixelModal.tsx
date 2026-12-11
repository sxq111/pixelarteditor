import { useEffect, useState } from 'react';
import { EditOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import type { MapItem, PixelStats } from '../types/map';
import { computeValidPixelsFromUrl } from '../utils/pixelCounter';

interface PixelModalProps {
  item: MapItem | null;
  currentIndex: number;
  totalVisible: number;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onEdit: (item: MapItem) => void;
}

type ComputeState =
  | { status: 'loading' }
  | { status: 'done'; stats: PixelStats }
  | { status: 'error'; message: string };

export function PixelModal({
  item,
  currentIndex,
  totalVisible,
  onClose,
  onNavigate,
  onEdit,
}: PixelModalProps) {
  const [computeState, setComputeState] = useState<ComputeState>({ status: 'loading' });

  useEffect(() => {
    if (!item) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (e.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onNavigate]);

  useEffect(() => {
    if (!item) return;

    let cancelled = false;
    setComputeState({ status: 'loading' });

    const rafId = requestAnimationFrame(() => {
      const timerId = window.setTimeout(async () => {
        if (cancelled) return;
        try {
          const stats = await computeValidPixelsFromUrl(item.imageUrl);
          if (!cancelled) {
            setComputeState({ status: 'done', stats });
          }
        } catch (err) {
          if (!cancelled) {
            const message = err instanceof Error ? err.message : '未知错误';
            setComputeState({ status: 'error', message });
          }
        }
      }, 0);

      if (cancelled) {
        window.clearTimeout(timerId);
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [item]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="关闭"
        >
          ×
        </button>

        <div className="modal-preview">
          <img src={item.imageUrl} alt={item.en || item.zh} />
        </div>

        <div className="modal-header-row">
          <div className="modal-title" id="modalTitle">
            {item.zh}
            {item.en && (
              <>
                {' '}
                <span className="en">{item.en}</span>
              </>
            )}
          </div>
          {totalVisible > 1 && (
            <div className="modal-nav">
              <button
                type="button"
                className="modal-nav-btn"
                onClick={() => onNavigate('prev')}
                aria-label="上一张"
                title="上一张 (←)"
              >
                ←
              </button>
              <span className="modal-nav-index">
                {currentIndex + 1} / {totalVisible}
              </span>
              <button
                type="button"
                className="modal-nav-btn"
                onClick={() => onNavigate('next')}
                aria-label="下一张"
                title="下一张 (→)"
              >
                →
              </button>
            </div>
          )}
        </div>

        <div className="modal-meta">
          {item.file} · {item.width}×{item.height} · <strong>{item.colorCount} 色</strong>
        </div>
        <div className="modal-lic">
          {item.categoryZh} · {item.license}
        </div>

        <div className="pixel-box">
          <div className="pixel-box-label">
            <span>有效像素数量（非透明）</span>
            {computeState.status === 'done' && (
              <span>耗时 {computeState.stats.elapsedMs.toFixed(1)} ms</span>
            )}
          </div>

          {computeState.status === 'loading' && (
            <div className="pixel-main loading">计算中...</div>
          )}

          {computeState.status === 'done' && (
            <>
              <div className="pixel-main">
                {computeState.stats.valid.toLocaleString()} px
              </div>
              <div className="pixel-sub">
                有效像素 {computeState.stats.valid.toLocaleString()} / 总像素{' '}
                {computeState.stats.total.toLocaleString()}（{computeState.stats.width}×
                {computeState.stats.height}），占比{' '}
                {computeState.stats.ratioPercent.toFixed(1)}% · 透明像素{' '}
                {computeState.stats.transparent.toLocaleString()}
              </div>
            </>
          )}

          {computeState.status === 'error' && (
            <>
              <div className="pixel-main loading">无法读取像素</div>
              <div className="pixel-error">计算失败：{computeState.message}</div>
            </>
          )}
        </div>

        <div className="modal-bottom-row">
          <div className="modal-swatches">
            {item.colors.map((hex) => (
              <span
                key={hex}
                className="sw"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(item)}
          >
            去编辑
          </Button>
        </div>
      </div>
    </div>
  );
}
