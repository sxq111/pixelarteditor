import { useEffect, useRef, useState } from 'react';
import { Input, InputNumber, Segmented, Space, Tooltip } from 'antd';
import {
  clamp,
  formatHsv,
  hsvToRgb,
  isSameRgb,
  normalizeRgb,
  parseRgbInput,
  rgbToCss,
  rgbToHex,
  rgbToHsv,
  rgbToKey,
  type HsvColor,
  type RgbColor,
} from '../../utils/color';

type PickerMode = 'hsv' | 'rgb';

interface DualColorPickerProps {
  value: RgbColor;
  onChange: (next: RgbColor) => void;
  originalValue?: RgbColor;
  quickPalette?: RgbColor[];
  quickPaletteTitle?: string;
}

export function DualColorPicker({
  value,
  onChange,
  originalValue,
  quickPalette,
  quickPaletteTitle = '快速选取已有色板颜色',
}: DualColorPickerProps) {
  const [mode, setMode] = useState<PickerMode>('hsv');
  const [hsv, setHsv] = useState<HsvColor>(() => rgbToHsv(value));
  const [rgbText, setRgbText] = useState<string>(() => rgbToCss(value));
  const [rgbTextInvalid, setRgbTextInvalid] = useState(false);

  const svBoxRef = useRef<HTMLDivElement | null>(null);
  const hueBarRef = useRef<HTMLDivElement | null>(null);

  // Sync external `value` changes into local HSV & text input while keeping hue stable when S or V is 0
  useEffect(() => {
    setRgbText(rgbToCss(value));
    setRgbTextInvalid(false);
    setHsv((prev) => {
      const converted = rgbToHsv(value);
      const keepHue = converted.s === 0 || converted.v === 0;
      return {
        h: keepHue ? prev.h : converted.h,
        s: converted.s,
        v: converted.v,
      };
    });
  }, [value.r, value.g, value.b]);

  const emitRgb = (next: RgbColor) => {
    const normalized = normalizeRgb(next);
    if (!isSameRgb(normalized, value)) {
      onChange(normalized);
    }
  };

  const updateFromHsv = (nextHsv: HsvColor) => {
    const clampedHsv: HsvColor = {
      h: Math.round(clamp(nextHsv.h, 0, 360)) % 360,
      s: Math.round(clamp(nextHsv.s, 0, 100)),
      v: Math.round(clamp(nextHsv.v, 0, 100)),
    };
    setHsv(clampedHsv);
    const rgb = hsvToRgb(clampedHsv);
    setRgbText(rgbToCss(rgb));
    setRgbTextInvalid(false);
    onChange(rgb);
  };

  const handleSvPointer = (clientX: number, clientY: number) => {
    const box = svBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const s = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
    const v = clamp((1 - (clientY - rect.top) / rect.height) * 100, 0, 100);
    updateFromHsv({ h: hsv.h, s, v });
  };

  const handleHuePointer = (clientX: number) => {
    const bar = hueBarRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const h = Math.round(ratio * 359);
    updateFromHsv({ h, s: hsv.s, v: hsv.v });
  };

  const handleRgbChannelBar = (
    channel: 'r' | 'g' | 'b',
    el: HTMLDivElement,
    clientX: number,
  ) => {
    const rect = el.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const channelVal = Math.round(ratio * 255);
    emitRgb({ ...value, [channel]: channelVal });
  };

  const handleRgbTextChange = (raw: string) => {
    setRgbText(raw);
    const parsed = parseRgbInput(raw);
    if (parsed) {
      setRgbTextInvalid(false);
      emitRgb(parsed);
    } else {
      setRgbTextInvalid(true);
    }
  };

  const handleRgbTextBlur = () => {
    const parsed = parseRgbInput(rgbText);
    if (parsed) {
      setRgbText(rgbToCss(parsed));
      setRgbTextInvalid(false);
      emitRgb(parsed);
    } else {
      setRgbText(rgbToCss(value));
      setRgbTextInvalid(false);
    }
  };

  const pureHueCss = `hsl(${hsv.h}, 100%, 50%)`;

  return (
    <div className="dual-picker">
      <div className="dual-picker-top">
        <div className="dual-picker-preview-wrap">
          {originalValue ? (
            <div className="dual-picker-split" title="左侧为修改前，右侧为当前色">
              <span style={{ backgroundColor: rgbToCss(originalValue) }} />
              <span style={{ backgroundColor: rgbToCss(value) }} />
            </div>
          ) : (
            <div
              className="dual-picker-single"
              style={{ backgroundColor: rgbToCss(value) }}
            />
          )}
          <div className="dual-picker-readout">
            <div className="dual-picker-hex">{rgbToHex(value).toUpperCase()}</div>
            <div className="dual-picker-hsv-text">{formatHsv(hsv)}</div>
          </div>
        </div>

        <Segmented
          size="small"
          value={mode}
          onChange={(val) => setMode(val as PickerMode)}
          options={[
            { label: 'HSV 色板', value: 'hsv' },
            { label: 'RGB 色板', value: 'rgb' },
          ]}
        />
      </div>

      {mode === 'hsv' ? (
        <div className="dual-picker-hsv-panel">
          <div
            ref={svBoxRef}
            className="hsv-sv-box"
            style={{ backgroundColor: pureHueCss }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              handleSvPointer(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (e.buttons !== 1) return;
              handleSvPointer(e.clientX, e.clientY);
            }}
          >
            <div className="hsv-sv-white" />
            <div className="hsv-sv-black" />
            <div
              className="hsv-sv-cursor"
              style={{
                left: `${hsv.s}%`,
                top: `${100 - hsv.v}%`,
                backgroundColor: rgbToCss(value),
              }}
            />
          </div>

          <div
            ref={hueBarRef}
            className="hsv-hue-bar"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              handleHuePointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (e.buttons !== 1) return;
              handleHuePointer(e.clientX);
            }}
          >
            <div
              className="hsv-hue-thumb"
              style={{ left: `${(hsv.h / 359) * 100}%` }}
            />
          </div>

          <div className="dual-picker-triple-inputs">
            <label>
              <span>H</span>
              <InputNumber
                size="small"
                min={0}
                max={359}
                value={hsv.h}
                onChange={(v) => {
                  if (typeof v === 'number') updateFromHsv({ ...hsv, h: v });
                }}
              />
            </label>
            <label>
              <span>S%</span>
              <InputNumber
                size="small"
                min={0}
                max={100}
                value={hsv.s}
                onChange={(v) => {
                  if (typeof v === 'number') updateFromHsv({ ...hsv, s: v });
                }}
              />
            </label>
            <label>
              <span>V%</span>
              <InputNumber
                size="small"
                min={0}
                max={100}
                value={hsv.v}
                onChange={(v) => {
                  if (typeof v === 'number') updateFromHsv({ ...hsv, v: v });
                }}
              />
            </label>
          </div>
        </div>
      ) : (
        <div className="dual-picker-rgb-panel">
          {(
            [
              {
                ch: 'r',
                label: 'R',
                gradient: `linear-gradient(to right, rgb(0, ${value.g}, ${value.b}), rgb(255, ${value.g}, ${value.b}))`,
              },
              {
                ch: 'g',
                label: 'G',
                gradient: `linear-gradient(to right, rgb(${value.r}, 0, ${value.b}), rgb(${value.r}, 255, ${value.b}))`,
              },
              {
                ch: 'b',
                label: 'B',
                gradient: `linear-gradient(to right, rgb(${value.r}, ${value.g}, 0), rgb(${value.r}, ${value.g}, 255))`,
              },
            ] as const
          ).map(({ ch, label, gradient }) => (
            <div key={ch} className="rgb-channel-row">
              <span className="rgb-channel-label">{label}</span>
              <div
                className="rgb-channel-bar"
                style={{ background: gradient }}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  handleRgbChannelBar(ch, e.currentTarget, e.clientX);
                }}
                onPointerMove={(e) => {
                  if (e.buttons !== 1) return;
                  handleRgbChannelBar(ch, e.currentTarget, e.clientX);
                }}
              >
                <div
                  className="rgb-channel-thumb"
                  style={{ left: `${(value[ch] / 255) * 100}%` }}
                />
              </div>
              <InputNumber
                size="small"
                min={0}
                max={255}
                value={value[ch]}
                style={{ width: 64 }}
                onChange={(v) => {
                  if (typeof v === 'number') {
                    emitRgb({ ...value, [ch]: v });
                  }
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="dual-picker-rgb-input-row">
        <span className="dual-picker-field-label">RGB 输入</span>
        <Space.Compact style={{ flex: 1 }}>
          <Input
            size="small"
            value={rgbText}
            status={rgbTextInvalid ? 'error' : undefined}
            placeholder="rgb(255, 128, 0) 或 255, 128, 0"
            onChange={(e) => handleRgbTextChange(e.target.value)}
            onBlur={handleRgbTextBlur}
            onPressEnter={handleRgbTextBlur}
          />
        </Space.Compact>
      </div>

      {quickPalette && quickPalette.length > 0 && (
        <div className="dual-picker-quick-section">
          <div className="dual-picker-quick-title">{quickPaletteTitle}</div>
          <div className="dual-picker-quick-swatches">
            {quickPalette.map((swatch) => {
              const active = isSameRgb(swatch, value);
              const css = rgbToCss(swatch);
              return (
                <Tooltip key={rgbToKey(swatch)} title={`${css} (${rgbToHex(swatch)})`}>
                  <button
                    type="button"
                    className={`picker-quick-sw${active ? ' active' : ''}`}
                    style={{ backgroundColor: css }}
                    onClick={() => emitRgb(swatch)}
                    aria-label={`选择颜色 ${css}`}
                  />
                </Tooltip>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
