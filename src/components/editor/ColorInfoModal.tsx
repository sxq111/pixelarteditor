import { CopyOutlined } from '@ant-design/icons';
import { App as AntdApp, Button, Descriptions, Modal, Space, Tag } from 'antd';
import {
  formatHsv,
  rgbToCss,
  rgbToHex,
  rgbToHsv,
  type RgbColor,
} from '../../utils/color';

interface ColorInfoModalProps {
  color: RgbColor | null;
  onClose: () => void;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

export function ColorInfoModal({ color, onClose }: ColorInfoModalProps) {
  const { message } = AntdApp.useApp();

  if (!color) {
    return (
      <Modal open={false} onCancel={onClose} footer={null} title="原色板颜色信息" width={380} />
    );
  }

  const rgbStr = rgbToCss(color);
  const hexStr = rgbToHex(color);
  const hsv = rgbToHsv(color);
  const hsvStr = formatHsv(hsv);

  const handleCopyRgb = async () => {
    const ok = await copyText(rgbStr);
    if (ok) {
      message.success(`已复制 RGB：${rgbStr}`);
    } else {
      message.error('复制失败，请手动复制');
    }
  };

  return (
    <Modal
      open={Boolean(color)}
      onCancel={onClose}
      title="原色板颜色信息"
      width={400}
      footer={
        <Space>
          <Button type="primary" icon={<CopyOutlined />} onClick={handleCopyRgb}>
            一键复制 RGB
          </Button>
          <Button onClick={onClose}>关闭</Button>
        </Space>
      }
    >
      <div className="color-info-header">
        <div
          className="color-info-swatch"
          style={{ backgroundColor: rgbStr }}
          aria-label={rgbStr}
        />
        <div className="color-info-meta">
          <div className="color-info-primary">{rgbStr}</div>
          <Space size={6}>
            <Tag>{hexStr.toUpperCase()}</Tag>
            <Tag color="blue">不可编辑</Tag>
          </Space>
        </div>
      </div>

      <Descriptions column={1} bordered size="small" style={{ marginTop: 14 }}>
        <Descriptions.Item label="RGB">{rgbStr}</Descriptions.Item>
        <Descriptions.Item label="R / G / B">
          R: {color.r} &nbsp;·&nbsp; G: {color.g} &nbsp;·&nbsp; B: {color.b}
        </Descriptions.Item>
        <Descriptions.Item label="HSV">{hsvStr}</Descriptions.Item>
        <Descriptions.Item label="H / S / V">
          H: {hsv.h}° &nbsp;·&nbsp; S: {hsv.s}% &nbsp;·&nbsp; V: {hsv.v}%
        </Descriptions.Item>
        <Descriptions.Item label="HEX">{hexStr.toUpperCase()}</Descriptions.Item>
      </Descriptions>
    </Modal>
  );
}
