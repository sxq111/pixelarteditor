import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AimOutlined,
  ArrowLeftOutlined,
  BgColorsOutlined,
  BorderOutlined,
  ColumnWidthOutlined,
  DownloadOutlined,
  HighlightOutlined,
  RollbackOutlined,
  UndoOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { App as AntdApp, Button, InputNumber, Popover, Radio, Space, Tag, Tooltip } from 'antd';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArtworkInfoPanel } from '../components/editor/ArtworkInfoPanel';
import { ColorInfoModal } from '../components/editor/ColorInfoModal';
import { DualColorPicker } from '../components/editor/DualColorPicker';
import { FillBackgroundModal } from '../components/editor/FillBackgroundModal';
import {
  PixelCanvasStage,
  type CanvasToolMode,
} from '../components/editor/PixelCanvasStage';
import { ResizeModal } from '../components/editor/ResizeModal';
import { StrokeModal } from '../components/editor/StrokeModal';
import { isSameRgb, rgbToCss, rgbToHex, rgbToKey, type RgbColor } from '../utils/color';
import {
  applyOutline,
  cloneBuffer,
  computeArtworkInfo,
  countTransparentPixels,
  downloadBufferAsPng,
  fillBackground,
  loadBufferFromFile,
  loadBufferFromImageUrl,
  replaceColor,
  resizeBuffer,
  syncPalette,
  type ArtworkInfo,
  type PixelBuffer,
  type ResizeMethod,
  type StrokeOptions,
} from '../utils/pixelEngine';
import './EditorPage.css';

interface PendingColorEdit {
  source: RgbColor;
  draft: RgbColor;
}

const MAX_HISTORY = 30;

export function EditorPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { message } = AntdApp.useApp();

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [fileName, setFileName] = useState<string>('');
  const [originalBuffer, setOriginalBuffer] = useState<PixelBuffer | null>(null);
  const [originalPalette, setOriginalPalette] = useState<RgbColor[]>([]);
  const [currentBuffer, setCurrentBuffer] = useState<PixelBuffer | null>(null);
  const [editablePalette, setEditablePalette] = useState<RgbColor[]>([]);
  const [history, setHistory] = useState<PixelBuffer[]>([]);

  const [inspectOriginalColor, setInspectOriginalColor] = useState<RgbColor | null>(null);
  const [pendingEdit, setPendingEdit] = useState<PendingColorEdit | null>(null);
  const [bouncingColorKey, setBouncingColorKey] = useState<string | null>(null);

  const editableSwatchRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const bounceTimerRef = useRef<number | null>(null);
  const bounceRafRef = useRef<number | null>(null);

  const [resizeModalOpen, setResizeModalOpen] = useState(false);
  const [strokeModalOpen, setStrokeModalOpen] = useState(false);
  const [fillBgModalOpen, setFillBgModalOpen] = useState(false);

  const [toolMode, setToolMode] = useState<CanvasToolMode>('inspect');
  const [brushColor, setBrushColor] = useState<RgbColor>({ r: 24, g: 24, b: 27 });
  const [brushSize, setBrushSize] = useState<number>(1);
  const [brushColorOpen, setBrushColorOpen] = useState(false);

  const [artworkInfo, setArtworkInfo] = useState<ArtworkInfo | null>(null);
  const [infoStale, setInfoStale] = useState(false);

  useEffect(() => {
    return () => {
      if (bounceTimerRef.current !== null) window.clearTimeout(bounceTimerRef.current);
      if (bounceRafRef.current !== null) cancelAnimationFrame(bounceRafRef.current);
    };
  }, []);

  const loadNewImageBuffer = useCallback((buf: PixelBuffer, name: string) => {
    const palette = syncPalette(buf);
    setFileName(name);
    setOriginalBuffer(cloneBuffer(buf));
    setOriginalPalette(palette);
    setCurrentBuffer(cloneBuffer(buf));
    setEditablePalette(palette);
    setHistory([]);
    setPendingEdit(null);
    setInspectOriginalColor(null);
    setBouncingColorKey(null);
    if (palette.length > 0) {
      setBrushColor(palette[0]);
    }
    setArtworkInfo(computeArtworkInfo(buf));
    setInfoStale(false);
  }, []);

  // Support deep link from gallery page: #/editor?map=01_fox.png
  const mapParam = searchParams.get('map');
  useEffect(() => {
    if (!mapParam) return;
    let cancelled = false;
    loadBufferFromImageUrl(`pixel-art/${mapParam}`)
      .then((buf) => {
        if (!cancelled) {
          loadNewImageBuffer(buf, mapParam);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          message.error(err instanceof Error ? err.message : '加载图库图片失败');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [mapParam, loadNewImageBuffer, message]);

  // Live preview buffer while adjusting an editable color swatch
  const displayBuffer = useMemo(() => {
    if (!currentBuffer) return null;
    if (!pendingEdit || isSameRgb(pendingEdit.source, pendingEdit.draft)) {
      return currentBuffer;
    }
    return replaceColor(currentBuffer, pendingEdit.source, pendingEdit.draft);
  }, [currentBuffer, pendingEdit]);

  const pushHistory = useCallback((prev: PixelBuffer) => {
    setHistory((stack) => {
      const next = [...stack, cloneBuffer(prev)];
      return next.length > MAX_HISTORY ? next.slice(next.length - MAX_HISTORY) : next;
    });
  }, []);

  const commitPendingEdit = useCallback(
    (editToCommit: PendingColorEdit | null): { buffer: PixelBuffer | null; palette: RgbColor[] } => {
      if (!editToCommit || !currentBuffer) {
        setPendingEdit(null);
        return { buffer: currentBuffer, palette: editablePalette };
      }

      const { source, draft } = editToCommit;
      setPendingEdit(null);

      if (isSameRgb(source, draft)) {
        return { buffer: currentBuffer, palette: editablePalette };
      }

      pushHistory(currentBuffer);
      const nextBuffer = replaceColor(currentBuffer, source, draft);
      const substituted = editablePalette.map((c) => (isSameRgb(c, source) ? draft : c));
      const nextPalette = syncPalette(nextBuffer, substituted);

      setCurrentBuffer(nextBuffer);
      setEditablePalette(nextPalette);
      setInfoStale(true);

      if (nextPalette.length < editablePalette.length) {
        message.info('已与画布中相同颜色自动合并');
      }

      return { buffer: nextBuffer, palette: nextPalette };
    },
    [currentBuffer, editablePalette, message, pushHistory],
  );

  const handleTriggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const buf = await loadBufferFromFile(file);
      loadNewImageBuffer(buf, file.name);
      message.success(`已加载 ${file.name}（${buf.width} × ${buf.height}）`);
    } catch (err) {
      message.error(err instanceof Error ? err.message : '读取图片失败');
    }
  };

  const handleOpenEditableSwatch = (swatch: RgbColor) => {
    if (pendingEdit) {
      if (isSameRgb(pendingEdit.source, swatch)) {
        commitPendingEdit(pendingEdit);
        return;
      }
      commitPendingEdit(pendingEdit);
    }
    setPendingEdit({ source: swatch, draft: swatch });
  };

  const handleCancelPendingEdit = () => {
    setPendingEdit(null);
  };

  const handleConfirmResize = (newWidth: number, method: ResizeMethod) => {
    const base = pendingEdit ? commitPendingEdit(pendingEdit).buffer : currentBuffer;
    if (!base) return;
    pushHistory(base);
    const resized = resizeBuffer(base, newWidth, method);
    const nextPalette = syncPalette(resized, editablePalette);
    setCurrentBuffer(resized);
    setEditablePalette(nextPalette);
    setInfoStale(true);
    setResizeModalOpen(false);
    message.success(
      `已使用 ${method === 'rotsprite' ? 'RotSprite' : '最近邻'} 缩放为 ${resized.width} × ${resized.height}`,
    );
  };

  const handleConfirmStroke = (options: StrokeOptions) => {
    const base = pendingEdit ? commitPendingEdit(pendingEdit).buffer : currentBuffer;
    if (!base) return;
    pushHistory(base);
    const stroked = applyOutline(base, options);
    const nextPalette = syncPalette(stroked, editablePalette);
    setCurrentBuffer(stroked);
    setEditablePalette(nextPalette);
    setInfoStale(true);
    setStrokeModalOpen(false);
    message.success(`已添加 ${options.thickness}px 全包裹描边`);
  };

  const handleConfirmFillBg = (color: RgbColor) => {
    const base = pendingEdit ? commitPendingEdit(pendingEdit).buffer : currentBuffer;
    if (!base) return;
    const transparentCount = countTransparentPixels(base);
    if (transparentCount === 0) {
      setFillBgModalOpen(false);
      message.info('当前画布没有可填充的纯透明像素');
      return;
    }
    pushHistory(base);
    const filled = fillBackground(base, color);
    const nextPalette = syncPalette(filled, editablePalette);
    setCurrentBuffer(filled);
    setEditablePalette(nextPalette);
    setInfoStale(true);
    setFillBgModalOpen(false);
    message.success(
      `已填充 ${transparentCount.toLocaleString()} 个背景像素（${rgbToCss(color)}）`,
    );
  };

  const handleUndo = () => {
    if (pendingEdit) {
      setPendingEdit(null);
      return;
    }
    if (history.length === 0) return;
    const prevBuffer = history[history.length - 1];
    setHistory((stack) => stack.slice(0, -1));
    setCurrentBuffer(prevBuffer);
    setEditablePalette((prevPal) => syncPalette(prevBuffer, prevPal));
    setInfoStale(true);
    message.info('已撤销上一步操作');
  };

  const handleResetToOriginal = () => {
    if (!originalBuffer || !currentBuffer) return;
    setPendingEdit(null);
    pushHistory(currentBuffer);
    const restored = cloneBuffer(originalBuffer);
    setCurrentBuffer(restored);
    setEditablePalette(originalPalette);
    setInfoStale(true);
    message.info('已重置为原图');
  };

  const handleRefreshInfo = () => {
    if (!displayBuffer) return;
    setArtworkInfo(computeArtworkInfo(displayBuffer));
    setInfoStale(false);
  };

  const handleDownloadPng = () => {
    const target = pendingEdit ? commitPendingEdit(pendingEdit).buffer : currentBuffer;
    if (!target) return;
    const baseName = fileName ? fileName.replace(/\.[^.]+$/, '') : 'pixel-art';
    downloadBufferAsPng(target, `${baseName}_edited.png`);
    message.success(`正在下载 ${baseName}_edited.png`);
  };

  const handlePickCanvasPixel = useCallback(
    ({ x, y, color }: { x: number; y: number; color: RgbColor | null }) => {
      if (!color) {
        message.info(`坐标 (${x}, ${y}) 为纯透明像素`);
        return;
      }

      // Match against the currently displayed color in editablePalette
      const targetKey =
        pendingEdit && isSameRgb(pendingEdit.draft, color)
          ? rgbToKey(pendingEdit.source)
          : rgbToKey(color);

      if (bounceTimerRef.current !== null) {
        window.clearTimeout(bounceTimerRef.current);
      }
      if (bounceRafRef.current !== null) {
        cancelAnimationFrame(bounceRafRef.current);
      }

      // Reset first so repeated clicks on the same color cleanly restart the CSS animation
      setBouncingColorKey(null);
      bounceRafRef.current = requestAnimationFrame(() => {
        setBouncingColorKey(targetKey);
        const btnEl = editableSwatchRefs.current.get(targetKey);
        btnEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });

        bounceTimerRef.current = window.setTimeout(() => {
          setBouncingColorKey((prev) => (prev === targetKey ? null : prev));
        }, 1250);
      });
    },
    [message, pendingEdit],
  );

  const handleCommitBrushStroke = useCallback(
    (nextBuffer: PixelBuffer) => {
      const base = pendingEdit ? commitPendingEdit(pendingEdit).buffer : currentBuffer;
      if (!base) return;
      pushHistory(base);
      const nextPalette = syncPalette(nextBuffer, editablePalette);
      setCurrentBuffer(nextBuffer);
      setEditablePalette(nextPalette);
      setInfoStale(true);
    },
    [commitPendingEdit, currentBuffer, editablePalette, pendingEdit, pushHistory],
  );

  const hasImage = Boolean(displayBuffer);

  return (
    <div className="editor-page">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      <header className="editor-topbar">
        <div className="editor-topbar-row">
          <div className="palette-strip">
            <Button
              size="small"
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate('/')}
            >
              返回图库
            </Button>
            <span className="palette-label">
              原色板
              {originalPalette.length > 0 && (
                <Tag className="palette-count-tag">{originalPalette.length}</Tag>
              )}
            </span>
            <div className="palette-swatches" aria-label="原色板">
              {originalPalette.length === 0 ? (
                <span className="palette-placeholder">上传图片后展示原图全部颜色</span>
              ) : (
                originalPalette.map((color) => {
                  const css = rgbToCss(color);
                  return (
                    <Tooltip
                      key={rgbToKey(color)}
                      title={`点击查看详情 · ${css} (${rgbToHex(color).toUpperCase()})`}
                    >
                      <button
                        type="button"
                        className="palette-circle readonly"
                        style={{ backgroundColor: css }}
                        onClick={() => setInspectOriginalColor(color)}
                        aria-label={`原色板颜色 ${css}`}
                      />
                    </Tooltip>
                  );
                })
              )}
            </div>
          </div>

          <Space size={10} className="editor-top-actions">
            <Button
              type="primary"
              icon={<UploadOutlined />}
              onClick={handleTriggerUpload}
            >
              上传图片
            </Button>
            <Button
              icon={<DownloadOutlined />}
              disabled={!hasImage}
              onClick={handleDownloadPng}
            >
              下载PNG图片
            </Button>
          </Space>
        </div>

        <div className="editor-topbar-row editable-row">
          <div className="palette-strip">
            <span className="palette-label">
              可编辑色板
              {editablePalette.length > 0 && (
                <Tag color="blue" className="palette-count-tag">
                  {editablePalette.length}
                </Tag>
              )}
            </span>
            <div className="palette-swatches" aria-label="可编辑色板">
              {editablePalette.length === 0 ? (
                <span className="palette-placeholder">点击色块可实时替换或合并相近颜色</span>
              ) : (
                editablePalette.map((color) => {
                  const key = rgbToKey(color);
                  const isEditingThis =
                    pendingEdit !== null && isSameRgb(pendingEdit.source, color);
                  const shownColor = isEditingThis ? pendingEdit.draft : color;
                  const css = rgbToCss(shownColor);
                  const otherPalette = editablePalette.filter((c) => !isSameRgb(c, color));

                  return (
                    <Popover
                      key={key}
                      trigger="click"
                      placement="bottomLeft"
                      destroyOnHidden
                      open={isEditingThis}
                      onOpenChange={(nextOpen) => {
                        if (nextOpen) {
                          handleOpenEditableSwatch(color);
                        } else if (isEditingThis) {
                          commitPendingEdit(pendingEdit);
                        }
                      }}
                      content={
                        <div className="editable-popover-body">
                          <DualColorPicker
                            value={isEditingThis ? pendingEdit.draft : color}
                            originalValue={isEditingThis ? pendingEdit.source : color}
                            onChange={(nextDraft) =>
                              setPendingEdit((prev) =>
                                prev
                                  ? { ...prev, draft: nextDraft }
                                  : { source: color, draft: nextDraft },
                              )
                            }
                            quickPalette={otherPalette}
                            quickPaletteTitle="点选当前其他颜色快速合并（确认后自动合为同一色块）"
                          />
                          <div className="editable-popover-footer">
                            <Button size="small" onClick={handleCancelPendingEdit}>
                              取消
                            </Button>
                            <Button
                              size="small"
                              type="primary"
                              onClick={() => commitPendingEdit(pendingEdit)}
                            >
                              确认更改
                            </Button>
                          </div>
                        </div>
                      }
                    >
                      <span className="palette-popover-anchor">
                        <Tooltip
                          title={
                            isEditingThis
                              ? undefined
                              : `点击编辑颜色 · ${css} (${rgbToHex(shownColor).toUpperCase()})`
                          }
                        >
                          <button
                            ref={(el) => {
                              if (el) {
                                editableSwatchRefs.current.set(key, el);
                              } else {
                                editableSwatchRefs.current.delete(key);
                              }
                            }}
                            type="button"
                            className={`palette-circle editable${isEditingThis ? ' editing' : ''}${bouncingColorKey === key ? ' bouncing' : ''}`}
                            style={{ backgroundColor: css }}
                            aria-label={`编辑颜色 ${css}`}
                          />
                        </Tooltip>
                      </span>
                    </Popover>
                  );
                })
              )}
            </div>
          </div>

          <Space size={8} wrap className="editor-tool-actions">
            <Button
              icon={<ColumnWidthOutlined />}
              disabled={!hasImage}
              onClick={() => {
                if (pendingEdit) commitPendingEdit(pendingEdit);
                setResizeModalOpen(true);
              }}
            >
              更改尺寸
            </Button>
            <Button
              icon={<BorderOutlined />}
              disabled={!hasImage}
              onClick={() => {
                if (pendingEdit) commitPendingEdit(pendingEdit);
                setStrokeModalOpen(true);
              }}
            >
              增加描边
            </Button>
            <Button
              icon={<BgColorsOutlined />}
              disabled={!hasImage}
              onClick={() => {
                if (pendingEdit) commitPendingEdit(pendingEdit);
                setFillBgModalOpen(true);
              }}
            >
              填充背景
            </Button>
            <Button
              icon={<UndoOutlined />}
              disabled={history.length === 0 && !pendingEdit}
              onClick={handleUndo}
            >
              撤销{history.length > 0 ? ` (${history.length})` : ''}
            </Button>
            <Button
              icon={<RollbackOutlined />}
              disabled={!hasImage || history.length === 0}
              onClick={handleResetToOriginal}
            >
              重置原图
            </Button>
          </Space>
        </div>
      </header>

      <main className="editor-workspace">
        <section className="editor-canvas-panel">
          <div className="canvas-panel-header">
            <Space size={12} wrap align="center">
              <Radio.Group
                value={toolMode}
                optionType="button"
                buttonStyle="solid"
                size="small"
                onChange={(e) => {
                  if (pendingEdit) commitPendingEdit(pendingEdit);
                  setToolMode(e.target.value as CanvasToolMode);
                }}
              >
                <Radio.Button value="inspect">
                  <AimOutlined /> 显色
                </Radio.Button>
                <Radio.Button value="brush">
                  <HighlightOutlined /> 笔刷
                </Radio.Button>
              </Radio.Group>

              {toolMode === 'brush' ? (
                <Space size={10} wrap align="center" className="brush-controls">
                  <Popover
                    trigger="click"
                    placement="bottomLeft"
                    destroyOnHidden
                    open={brushColorOpen}
                    onOpenChange={setBrushColorOpen}
                    content={
                      <div className="editable-popover-body">
                        <DualColorPicker
                          value={brushColor}
                          onChange={setBrushColor}
                          quickPalette={editablePalette}
                          quickPaletteTitle="从当前可编辑色板快速取色"
                        />
                        <div className="editable-popover-footer">
                          <Button
                            size="small"
                            type="primary"
                            onClick={() => setBrushColorOpen(false)}
                          >
                            完成
                          </Button>
                        </div>
                      </div>
                    }
                  >
                    <Button size="small" className="brush-color-btn">
                      <span
                        className="brush-color-dot"
                        style={{ backgroundColor: rgbToCss(brushColor) }}
                      />
                      <span>笔刷颜色</span>
                      <span className="brush-color-hex">
                        {rgbToHex(brushColor).toUpperCase()}
                      </span>
                    </Button>
                  </Popover>

                  <Space size={6} align="center">
                    <span className="brush-size-label">粗细</span>
                    <Space.Compact size="small">
                      <InputNumber
                        size="small"
                        min={1}
                        max={32}
                        precision={0}
                        value={brushSize}
                        onChange={(v) => {
                          if (typeof v === 'number') setBrushSize(Math.max(1, Math.min(32, v)));
                        }}
                        style={{ width: 64 }}
                        aria-label="笔刷粗细"
                      />
                      <Space.Addon>px</Space.Addon>
                    </Space.Compact>
                    {[1, 2, 3, 5].map((preset) => (
                      <Button
                        key={preset}
                        size="small"
                        type={brushSize === preset ? 'primary' : 'default'}
                        onClick={() => setBrushSize(preset)}
                      >
                        {preset}
                      </Button>
                    ))}
                  </Space>
                </Space>
              ) : (
                <span className="canvas-tool-tip">
                  悬停显示像素放大镜，点击画面定位并高亮跳动对应可编辑色块
                </span>
              )}
            </Space>
          </div>

          <PixelCanvasStage
            buffer={displayBuffer}
            toolMode={toolMode}
            brushColor={brushColor}
            brushSize={brushSize}
            onRequestUpload={handleTriggerUpload}
            onPickPixel={handlePickCanvasPixel}
            onCommitBrushStroke={handleCommitBrushStroke}
          />
        </section>

        <ArtworkInfoPanel
          info={artworkInfo}
          hasImage={hasImage}
          isStale={infoStale}
          fileName={fileName}
          onRefresh={handleRefreshInfo}
        />
      </main>

      <ColorInfoModal
        color={inspectOriginalColor}
        onClose={() => setInspectOriginalColor(null)}
      />

      <ResizeModal
        open={resizeModalOpen}
        currentWidth={displayBuffer?.width ?? 1}
        currentHeight={displayBuffer?.height ?? 1}
        onCancel={() => setResizeModalOpen(false)}
        onConfirm={handleConfirmResize}
      />

      <StrokeModal
        open={strokeModalOpen}
        buffer={displayBuffer}
        editablePalette={editablePalette}
        onCancel={() => setStrokeModalOpen(false)}
        onConfirm={handleConfirmStroke}
      />

      <FillBackgroundModal
        open={fillBgModalOpen}
        buffer={displayBuffer}
        editablePalette={editablePalette}
        onCancel={() => setFillBgModalOpen(false)}
        onConfirm={handleConfirmFillBg}
      />
    </div>
  );
}
