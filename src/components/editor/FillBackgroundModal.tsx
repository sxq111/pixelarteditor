import { useMemo, useState } from 'react';
import { Alert, Modal, Space, Tag, Typography } from 'antd';
import { isSameRgb, rgbToCss, type RgbColor } from '../../utils/color';
import { countTransparentPixels, type PixelBuffer } from '../../utils/pixelEngine';
import { DualColorPicker } from './DualColorPicker';

interface FillBackgroundModalProps {
  open: boolean;
  buffer: PixelBuffer | null;
  editablePalette: RgbColor[];
  onCancel: () => void;
  onConfirm: (color: RgbColor) => void;
}

const DEFAULT_BG_COLOR: RgbColor = { r: 255, g: 255, b: 255 };

export function FillBackgroundModal({
  open,
  buffer,
  editablePalette,
  onCancel,
  onConfirm,
}: FillBackgroundModalProps) {
  const [color, setColor] = useState<RgbColor>(DEFAULT_BG_COLOR);

  const transparentCount = useMemo(() => {
    if (!open || !buffer) return 0;
    return countTransparentPixels(buffer);
  }, [open, buffer]);

  const isNewColor = useMemo(
    () => !editablePalette.some((c) => isSameRgb(c, color)),
    [editablePalette, color],
  );

  return (
    <Modal
      open={open}
      title="填充背景"
      width={460}
      okText="填充背景"
      cancelText="取消"
      okButtonProps={{ disabled: transparentCount === 0 }}
      onCancel={onCancel}
      onOk={() => onConfirm(color)}
    >
      <Space orientation="vertical" size={14} style={{ width: '100%' }}>
        {transparentCount === 0 ? (
          <Alert
            type="warning"
            showIcon
            title="当前画布已没有纯透明（alpha = 0）像素，无需填充背景。"
          />
        ) : (
          <Alert
            type="info"
            showIcon
            title={`将把画布中全部 ${transparentCount.toLocaleString()} 个纯透明背景像素替换为选中颜色。`}
          />
        )}

        <div className="modal-field">
          <div className="modal-field-label-row">
            <span className="modal-field-label">背景填充颜色</span>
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

        <Typography.Text type="secondary" style={{ fontSize: 12 }}>
          当前选中背景色：{rgbToCss(color)}。填充后若需更换背景色，可直接在「可编辑色板」中修改该颜色或点击「撤销」。
        </Typography.Text>
      </Space>
    </Modal>
  );
}
