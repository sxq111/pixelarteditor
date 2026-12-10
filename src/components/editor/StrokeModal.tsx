import { useMemo, useState } from 'react';
import { Button, Checkbox, InputNumber, Modal, Space, Tag, Typography } from 'antd';
import { isSameRgb, rgbToCss, type RgbColor } from '../../utils/color';
import {
  computeStrokeBounds,
  type PixelBuffer,
  type StrokeOptions,
} from '../../utils/pixelEngine';
import { DualColorPicker } from './DualColorPicker';

interface StrokeModalProps {
  open: boolean;
  buffer: PixelBuffer | null;
  editablePalette: RgbColor[];
  onCancel: () => void;
  onConfirm: (options: StrokeOptions) => void;
}

const DEFAULT_STROKE_COLOR: RgbColor = { r: 24, g: 24, b: 27 };

export function StrokeModal({
  open,
  buffer,
  editablePalette,
  onCancel,
  onConfirm,
}: StrokeModalProps) {
  const [thickness, setThickness] = useState<number>(1);
  const [color, setColor] = useState<RgbColor>(DEFAULT_STROKE_COLOR);
  const [autoExpand, setAutoExpand] = useState<boolean>(true);

  const safeThickness = Math.max(1, Math.min(32, Math.round(thickness || 1)));

  const isNewColor = useMemo(
    () => !editablePalette.some((c) => isSameRgb(c, color)),
    [editablePalette, color],
  );

  const boundsPreview = useMemo(() => {
    if (!buffer) return null;
    return computeStrokeBounds(buffer, safeThickness, autoExpand);
  }, [buffer, safeThickness, autoExpand]);

  return (
    <Modal
      open={open}
      title="增加全包裹描边"
      width={460}
      okText="添加描边"
      cancelText="取消"
      onCancel={onCancel}
      onOk={() =>
        onConfirm({
          thickness: safeThickness,
          color,
          autoExpand,
        })
      }
    >
      <Space orientation="vertical" size={14} style={{ width: '100%' }}>
        <div className="modal-field">
          <div className="modal-field-label">描边厚度（8 邻域全包裹，含对角线像素）</div>
          <Space align="center" wrap>
            <Space.Compact>
              <InputNumber
                min={1}
                max={32}
                precision={0}
                value={thickness}
                onChange={(v) => {
                  if (typeof v === 'number') setThickness(v);
                }}
                style={{ width: 96 }}
              />
              <Space.Addon>px</Space.Addon>
            </Space.Compact>
            {[1, 2, 3, 4].map((preset) => (
              <Button
                key={preset}
                size="small"
                type={safeThickness === preset ? 'primary' : 'default'}
                onClick={() => setThickness(preset)}
              >
                {preset}px
              </Button>
            ))}
          </Space>
        </div>

        <div className="modal-field">
          <div className="modal-field-label-row">
            <span className="modal-field-label">描边颜色</span>
            {isNewColor ? (
              <Tag color="blue">新颜色 · 将实时加入可编辑色板</Tag>
            ) : (
              <Tag color="default">已存在于可编辑色板</Tag>
            )}
          </div>
          <DualColorPicker
            value={color}
            onChange={setColor}
            quickPalette={editablePalette}
            quickPaletteTitle="或直接从当前可编辑色板取色"
          />
        </div>

        <div className="stroke-expand-box">
          <Checkbox
            checked={autoExpand}
            onChange={(e) => setAutoExpand(e.target.checked)}
          >
            边缘空间不足时自动向外扩边（避免描边被裁切）
          </Checkbox>
          {boundsPreview && buffer && (
            <div className="stroke-expand-hint">
              {boundsPreview.expanded ? (
                <Typography.Text type="warning">
                  画布将自动扩展：{buffer.width} × {buffer.height} →{' '}
                  <strong>
                    {boundsPreview.newWidth} × {boundsPreview.newHeight} px
                  </strong>
                </Typography.Text>
              ) : (
                <Typography.Text type="secondary">
                  {autoExpand
                    ? `当前透明边距充足，画布保持 ${buffer.width} × ${buffer.height} px`
                    : `已关闭自动扩边，画布固定 ${buffer.width} × ${buffer.height} px（超出边缘部分将裁切）`}
                </Typography.Text>
              )}
            </div>
          )}
        </div>

        <Typography.Text type="secondary" style={{ fontSize: 12 }}>
          当前选中描边色：{rgbToCss(color)}。再次点击「增加描边」会在已有描边外层继续包裹新一圈描边。
        </Typography.Text>
      </Space>
    </Modal>
  );
}
