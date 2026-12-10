import { useEffect, useState } from 'react';
import { Alert, InputNumber, Modal, Radio, Space, Typography } from 'antd';
import {
  computeProportionalHeight,
  type ResizeMethod,
} from '../../utils/pixelEngine';

interface ResizeModalProps {
  open: boolean;
  currentWidth: number;
  currentHeight: number;
  onCancel: () => void;
  onConfirm: (newWidth: number, method: ResizeMethod) => void;
}

export function ResizeModal({
  open,
  currentWidth,
  currentHeight,
  onCancel,
  onConfirm,
}: ResizeModalProps) {
  const [newWidth, setNewWidth] = useState<number>(currentWidth);
  const [method, setMethod] = useState<ResizeMethod>('rotsprite');

  useEffect(() => {
    if (open) {
      setNewWidth(currentWidth);
    }
  }, [open, currentWidth]);

  const safeWidth =
    typeof newWidth === 'number' && Number.isFinite(newWidth)
      ? Math.max(1, Math.min(2048, Math.round(newWidth)))
      : currentWidth;
  const proportionalHeight = computeProportionalHeight(
    currentWidth || 1,
    currentHeight || 1,
    safeWidth,
  );
  const isUnchanged = safeWidth === currentWidth && proportionalHeight === currentHeight;

  return (
    <Modal
      open={open}
      title="更改画布尺寸"
      width={480}
      okText="确认缩放"
      cancelText="取消"
      okButtonProps={{ disabled: isUnchanged || !newWidth || newWidth < 1 }}
      onCancel={onCancel}
      onOk={() => onConfirm(safeWidth, method)}
    >
      <Space orientation="vertical" size={16} style={{ width: '100%' }}>
        <div className="resize-dim-grid">
          <div className="resize-dim-box">
            <div className="resize-dim-label">当前尺寸</div>
            <div className="resize-dim-value">
              {currentWidth} × {currentHeight} px
            </div>
          </div>
          <div className="resize-dim-arrow">→</div>
          <div className="resize-dim-box highlight">
            <div className="resize-dim-label">缩放后尺寸（等比锁定）</div>
            <div className="resize-dim-value">
              {safeWidth} × {proportionalHeight} px
            </div>
          </div>
        </div>

        <div className="modal-field">
          <div className="modal-field-label">新宽度（px，仅输入宽度，高度按原比例自动计算）</div>
          <Space align="center" wrap>
            <Space.Compact>
              <InputNumber
                min={1}
                max={2048}
                precision={0}
                value={newWidth}
                onChange={(val) => {
                  if (typeof val === 'number') setNewWidth(val);
                }}
                style={{ width: 120 }}
              />
              <Space.Addon>px</Space.Addon>
            </Space.Compact>
            <Typography.Text type="secondary">
              对应高度：<strong>{proportionalHeight} px</strong>
            </Typography.Text>
          </Space>
        </div>

        <div className="modal-field">
          <div className="modal-field-label">Aseprite 像素缩放算法（均严格保留色板，不产生新杂色）</div>
          <Radio.Group
            value={method}
            onChange={(e) => setMethod(e.target.value as ResizeMethod)}
            style={{ width: '100%' }}
          >
            <Space orientation="vertical" size={10} style={{ width: '100%' }}>
              <Radio value="rotsprite" className="algo-radio-card">
                <div className="algo-radio-title">RotSprite（推荐，Aseprite 1.3+）</div>
                <div className="algo-radio-desc">
                  先通过 8× Scale2x（EPX）像素画平滑放大再重采样，非整数倍缩放时斜线与轮廓更均匀、保细节。
                </div>
              </Radio>
              <Radio value="nearest" className="algo-radio-card">
                <div className="algo-radio-title">最近邻 Nearest-neighbor（Aseprite 默认）</div>
                <div className="algo-radio-desc">
                  直接取最近像素颜色，整数倍缩放或需要严格保持横平竖直硬边时最忠实原图。
                </div>
              </Radio>
            </Space>
          </Radio.Group>
        </div>

        <Alert
          type="info"
          showIcon
          title="缩放后若不满意可随时点击顶部「撤销」还原，再切换另一种算法对比。"
        />
      </Space>
    </Modal>
  );
}
