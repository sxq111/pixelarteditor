import { useCallback, useEffect, useRef, useState } from 'react';
import { UploadOutlined } from '@ant-design/icons';
import { Button, Empty } from 'antd';
import { rgbToCss, rgbToHex, type RgbColor } from '../../utils/color';
import {
  cloneBuffer,
  paintBrushLine,
  stampSquareBrush,
  type PixelBuffer,
} from '../../utils/pixelEngine';

export type CanvasToolMode = 'inspect' | 'brush';

interface PixelCanvasStageProps {
  buffer: PixelBuffer | null;
  toolMode: CanvasToolMode;
  brushColor: RgbColor;
  brushSize: number;
  onRequestUpload: () => void;
  onPickPixel?: (pixel: { x: number; y: number; color: RgbColor | null }) => void;
  onCommitBrushStroke?: (nextBuffer: PixelBuffer) => void;
}

interface HoverPixelState {
  px: number;
  py: number;
  /** Cursor position relative to `.editor-canvas-stage` */
  stageX: number;
  stageY: number;
  color: RgbColor | null;
  alpha: number;
}

const LOUPE_GRID_CELLS = 11; // odd number so hovered pixel sits dead-center at (5, 5)
const LOUPE_CELL_PX = 12;
const LOUPE_CANVAS_SIZE = LOUPE_GRID_CELLS * LOUPE_CELL_PX; // 132px
const LOUPE_HALF = Math.floor(LOUPE_GRID_CELLS / 2); // 5
const LOUPE_CARD_W = 190;
const LOUPE_CARD_H = 186;

function readPixelAt(
  buffer: PixelBuffer,
  px: number,
  py: number,
): { color: RgbColor | null; alpha: number } {
  const idx = (py * buffer.width + px) * 4;
  const alpha = buffer.data[idx + 3];
  if (alpha === 0) {
    return { color: null, alpha: 0 };
  }
  return {
    color: {
      r: buffer.data[idx],
      g: buffer.data[idx + 1],
      b: buffer.data[idx + 2],
    },
    alpha,
  };
}

export function PixelCanvasStage({
  buffer,
  toolMode,
  brushColor,
  brushSize,
  onRequestUpload,
  onPickPixel,
  onCommitBrushStroke,
}: PixelCanvasStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loupeCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Active in-flight brush stroke refs (mutated at 60fps, committed atomically on pointerup)
  const isDrawingRef = useRef(false);
  const strokeBufferRef = useRef<PixelBuffer | null>(null);
  const strokeDirtyRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [hoverState, setHoverState] = useState<HoverPixelState | null>(null);

  const drawMainCanvas = useCallback((buf: PixelBuffer) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (canvas.width !== buf.width) canvas.width = buf.width;
    if (canvas.height !== buf.height) canvas.height = buf.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;
    const imgData = new ImageData(new Uint8ClampedArray(buf.data), buf.width, buf.height);
    ctx.putImageData(imgData, 0, 0);
  }, []);

  const drawLoupeCanvas = useCallback(
    (buf: PixelBuffer, centerX: number, centerY: number) => {
      const loupeCanvas = loupeCanvasRef.current;
      if (!loupeCanvas) return;

      const ctx = loupeCanvas.getContext('2d');
      if (!ctx) return;

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, LOUPE_CANVAS_SIZE, LOUPE_CANVAS_SIZE);

      const halfCell = LOUPE_CELL_PX / 2;

      for (let gy = 0; gy < LOUPE_GRID_CELLS; gy++) {
        const sy = centerY + (gy - LOUPE_HALF);
        const dy = gy * LOUPE_CELL_PX;

        for (let gx = 0; gx < LOUPE_GRID_CELLS; gx++) {
          const sx = centerX + (gx - LOUPE_HALF);
          const dx = gx * LOUPE_CELL_PX;

          if (sx < 0 || sy < 0 || sx >= buf.width || sy >= buf.height) {
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(dx, dy, LOUPE_CELL_PX, LOUPE_CELL_PX);
            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(dx, dy, halfCell, halfCell);
            ctx.fillRect(dx + halfCell, dy + halfCell, halfCell, halfCell);
            continue;
          }

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(dx, dy, LOUPE_CELL_PX, LOUPE_CELL_PX);
          ctx.fillStyle = '#e5e7eb';
          ctx.fillRect(dx, dy, halfCell, halfCell);
          ctx.fillRect(dx + halfCell, dy + halfCell, halfCell, halfCell);

          const idx = (sy * buf.width + sx) * 4;
          const a = buf.data[idx + 3];
          if (a > 0) {
            const r = buf.data[idx];
            const g = buf.data[idx + 1];
            const b = buf.data[idx + 2];
            ctx.fillStyle =
              a === 255 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${a / 255})`;
            ctx.fillRect(dx, dy, LOUPE_CELL_PX, LOUPE_CELL_PX);
          }
        }
      }

      // Subtle 1px grid lines between source pixels
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 1; i < LOUPE_GRID_CELLS; i++) {
        const pos = i * LOUPE_CELL_PX + 0.5;
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, LOUPE_CANVAS_SIZE);
        ctx.moveTo(0, pos);
        ctx.lineTo(LOUPE_CANVAS_SIZE, pos);
      }
      ctx.stroke();

      // Target reticle: 1×1 pixel in inspect mode, exact square brush footprint in brush mode
      const reticleCells = toolMode === 'brush' ? Math.max(1, Math.round(brushSize)) : 1;
      const halfBrush = Math.floor((reticleCells - 1) / 2);
      const startGrid = LOUPE_HALF - halfBrush;
      const rx = startGrid * LOUPE_CELL_PX;
      const ry = startGrid * LOUPE_CELL_PX;
      const rSize = reticleCells * LOUPE_CELL_PX;

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.strokeRect(rx + 0.5, ry + 0.5, rSize - 1, rSize - 1);
      ctx.strokeStyle = toolMode === 'brush' ? '#ea580c' : '#2563eb';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rx + 0.5, ry + 0.5, rSize - 1, rSize - 1);
    },
    [toolMode, brushSize],
  );

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      setStageSize({ width: rect.width, height: rect.height });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!buffer) {
      setHoverState(null);
      isDrawingRef.current = false;
      strokeBufferRef.current = null;
      strokeDirtyRef.current = false;
      lastPointRef.current = null;
    }
  }, [buffer]);

  // Draw committed pixel-art buffer onto main canvas
  useEffect(() => {
    if (!buffer || isDrawingRef.current) return;
    drawMainCanvas(buffer);
  }, [buffer, drawMainCanvas]);

  // Keep loupe synchronized with active buffer, hover position, and brush size/mode
  useEffect(() => {
    const activeBuf = strokeBufferRef.current ?? buffer;
    if (!activeBuf || !hoverState) return;
    drawLoupeCanvas(activeBuf, hoverState.px, hoverState.py);
  }, [buffer, hoverState, drawLoupeCanvas]);

  const computePixelFromPointer = (
    clientX: number,
    clientY: number,
    clampInside: boolean,
  ): HoverPixelState | null => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const activeBuf = strokeBufferRef.current ?? buffer;
    if (!canvas || !stage || !activeBuf) return null;

    const canvasRect = canvas.getBoundingClientRect();
    if (canvasRect.width <= 0 || canvasRect.height <= 0) return null;

    const relX = (clientX - canvasRect.left) / canvasRect.width;
    const relY = (clientY - canvasRect.top) / canvasRect.height;

    if (!clampInside && (relX < 0 || relX >= 1 || relY < 0 || relY >= 1)) {
      return null;
    }

    const px = Math.min(activeBuf.width - 1, Math.max(0, Math.floor(relX * activeBuf.width)));
    const py = Math.min(
      activeBuf.height - 1,
      Math.max(0, Math.floor(relY * activeBuf.height)),
    );

    const stageRect = stage.getBoundingClientRect();
    const { color, alpha } = readPixelAt(activeBuf, px, py);

    return {
      px,
      py,
      stageX: clientX - stageRect.left,
      stageY: clientY - stageRect.top,
      color,
      alpha,
    };
  };

  const finishBrushStroke = (pointerClientX?: number, pointerClientY?: number) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;

    const finalBuf = strokeBufferRef.current;
    const wasDirty = strokeDirtyRef.current;
    strokeBufferRef.current = null;
    strokeDirtyRef.current = false;
    lastPointRef.current = null;

    if (finalBuf && wasDirty && onCommitBrushStroke) {
      onCommitBrushStroke(finalBuf);
    }

    // If pointer ended outside the canvas, hide loupe cleanly
    if (pointerClientX !== undefined && pointerClientY !== undefined) {
      const nextHover = computePixelFromPointer(pointerClientX, pointerClientY, false);
      setHoverState(nextHover);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 || !buffer) return;

    if (toolMode === 'inspect') {
      const picked = computePixelFromPointer(e.clientX, e.clientY, false);
      if (picked && onPickPixel) {
        onPickPixel({ x: picked.px, y: picked.py, color: picked.color });
      }
      return;
    }

    // Brush mode: begin smooth single-stroke edit
    const start = computePixelFromPointer(e.clientX, e.clientY, false);
    if (!start) return;

    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    const working = cloneBuffer(buffer);
    const changed = stampSquareBrush(working, start.px, start.py, brushSize, brushColor);

    isDrawingRef.current = true;
    strokeBufferRef.current = working;
    strokeDirtyRef.current = changed;
    lastPointRef.current = { x: start.px, y: start.py };

    drawMainCanvas(working);
    const updatedPixel = readPixelAt(working, start.px, start.py);
    setHoverState({ ...start, color: updatedPixel.color, alpha: updatedPixel.alpha });
    drawLoupeCanvas(working, start.px, start.py);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isDrawingRef.current && strokeBufferRef.current && lastPointRef.current) {
      const pt = computePixelFromPointer(e.clientX, e.clientY, true);
      if (!pt) return;

      const working = strokeBufferRef.current;
      const changed = paintBrushLine(
        working,
        lastPointRef.current.x,
        lastPointRef.current.y,
        pt.px,
        pt.py,
        brushSize,
        brushColor,
      );
      if (changed) {
        strokeDirtyRef.current = true;
      }
      lastPointRef.current = { x: pt.px, y: pt.py };

      drawMainCanvas(working);
      const updatedPixel = readPixelAt(working, pt.px, pt.py);
      setHoverState({ ...pt, color: updatedPixel.color, alpha: updatedPixel.alpha });
      drawLoupeCanvas(working, pt.px, pt.py);
      return;
    }

    const next = computePixelFromPointer(e.clientX, e.clientY, false);
    setHoverState(next);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    finishBrushStroke(e.clientX, e.clientY);
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    finishBrushStroke();
    setHoverState(null);
  };

  const handlePointerLeave = () => {
    if (!isDrawingRef.current) {
      setHoverState(null);
    }
  };

  const padding = 24;
  let displayWidth = 0;
  let displayHeight = 0;

  if (buffer && stageSize.width > 0 && stageSize.height > 0) {
    const availW = Math.max(1, stageSize.width - padding * 2);
    const availH = Math.max(1, stageSize.height - padding * 2);
    const scale = Math.min(availW / buffer.width, availH / buffer.height);
    displayWidth = Math.max(1, Math.floor(buffer.width * scale));
    displayHeight = Math.max(1, Math.floor(buffer.height * scale));
  }

  let loupeLeft = 0;
  let loupeTop = 0;
  if (hoverState && stageSize.width > 0 && stageSize.height > 0) {
    const offset = 20;
    const fitsRight = hoverState.stageX + offset + LOUPE_CARD_W <= stageSize.width - 8;
    const fitsAbove = hoverState.stageY - offset - LOUPE_CARD_H >= 8;

    loupeLeft = fitsRight
      ? hoverState.stageX + offset
      : Math.max(8, hoverState.stageX - offset - LOUPE_CARD_W);
    loupeTop = fitsAbove
      ? hoverState.stageY - offset - LOUPE_CARD_H
      : Math.min(stageSize.height - LOUPE_CARD_H - 8, hoverState.stageY + offset);
  }

  return (
    <div ref={stageRef} className="editor-canvas-stage">
      {!buffer ? (
        <Empty
          description="请点击右上角「上传图片」选择本地像素画文件开始二次编辑"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button type="primary" icon={<UploadOutlined />} onClick={onRequestUpload}>
            上传本地图片
          </Button>
        </Empty>
      ) : (
        <>
          <div
            className="editor-canvas-frame"
            style={
              displayWidth > 0 && displayHeight > 0
                ? { width: displayWidth, height: displayHeight }
                : undefined
            }
          >
            <canvas
              ref={canvasRef}
              className={`editor-pixel-canvas${toolMode === 'brush' ? ' mode-brush' : ' mode-inspect'}`}
              style={
                displayWidth > 0 && displayHeight > 0
                  ? { width: displayWidth, height: displayHeight }
                  : undefined
              }
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              onPointerLeave={handlePointerLeave}
            />
          </div>

          <div className="canvas-loupe-hint">
            {toolMode === 'brush'
              ? `笔刷模式（${brushSize}×${brushSize}px 正方形）· 按住拖拽涂抹 · 放大镜常驻`
              : '显色模式 · 悬停放大镜精确定位 · 点击定位可编辑色板'}
          </div>

          {hoverState && (
            <div
              className={`pixel-loupe${toolMode === 'brush' ? ' brush-mode' : ''}`}
              role="status"
              aria-live="off"
              style={{
                left: loupeLeft,
                top: loupeTop,
              }}
            >
              <div className="pixel-loupe-lens">
                <canvas
                  ref={loupeCanvasRef}
                  width={LOUPE_CANVAS_SIZE}
                  height={LOUPE_CANVAS_SIZE}
                  className="pixel-loupe-canvas"
                />
              </div>
              <div className="pixel-loupe-meta">
                <span
                  className={`pixel-loupe-dot${hoverState.color ? '' : ' transparent'}`}
                  style={
                    hoverState.color
                      ? { backgroundColor: rgbToCss(hoverState.color) }
                      : undefined
                  }
                />
                <div className="pixel-loupe-text">
                  <div className="pixel-loupe-rgb">
                    {hoverState.color ? rgbToHex(hoverState.color).toUpperCase() : '透明像素'}
                  </div>
                  <div className="pixel-loupe-coord">
                    ({hoverState.px}, {hoverState.py})
                    {hoverState.color
                      ? ` · ${hoverState.color.r},${hoverState.color.g},${hoverState.color.b}`
                      : ''}
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
