import { isSameRgb, rgbToHex, rgbToKey, type RgbColor } from './color';

export interface PixelBuffer {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

export type ResizeMethod = 'rotsprite' | 'nearest';

export interface ColorCountEntry {
  color: RgbColor;
  hex: string;
  key: string;
  count: number;
  ratioPercent: number;
}

export interface ArtworkInfo {
  width: number;
  height: number;
  totalPixels: number;
  nonTransparentPixels: number;
  transparentPixels: number;
  nonTransparentPercent: number;
  uniqueColorCount: number;
  colorCounts: ColorCountEntry[];
}

export interface StrokeBoundsPreview {
  newWidth: number;
  newHeight: number;
  expanded: boolean;
  padLeft: number;
  padTop: number;
  padRight: number;
  padBottom: number;
}

export interface StrokeOptions {
  thickness: number;
  color: RgbColor;
  autoExpand: boolean;
}

export function cloneBuffer(buf: PixelBuffer): PixelBuffer {
  return {
    width: buf.width,
    height: buf.height,
    data: new Uint8ClampedArray(buf.data),
  };
}

export function loadBufferFromImageUrl(url: string): Promise<PixelBuffer> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      if (width <= 0 || height <= 0) {
        reject(new Error('图片尺寸无效'));
        return;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        reject(new Error('浏览器不支持 Canvas 2D'));
        return;
      }
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, width, height);
      resolve({
        width,
        height,
        data: new Uint8ClampedArray(imageData.data),
      });
    };
    img.onerror = () => reject(new Error(`图片加载失败: ${url}`));
    img.src = url;
  });
}

export async function loadBufferFromFile(file: File): Promise<PixelBuffer> {
  const objectUrl = URL.createObjectURL(file);
  try {
    return await loadBufferFromImageUrl(objectUrl);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Extracts unique RGB colors across all non-transparent pixels (`alpha > 0`).
 * If `prevPalette` is provided, existing colors keep their slot order and any
 * newly added colors (such as a new stroke color) are appended at the end.
 */
export function syncPalette(buf: PixelBuffer, prevPalette?: RgbColor[]): RgbColor[] {
  const counts = new Map<string, { color: RgbColor; count: number }>();
  const { data } = buf;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const key = `${r},${g},${b}`;
    const existing = counts.get(key);
    if (existing) {
      existing.count++;
    } else {
      counts.set(key, { color: { r, g, b }, count: 1 });
    }
  }

  if (!prevPalette || prevPalette.length === 0) {
    return Array.from(counts.values())
      .sort((a, b) => b.count - a.count)
      .map((entry) => entry.color);
  }

  const result: RgbColor[] = [];
  const seen = new Set<string>();

  for (const prev of prevPalette) {
    const key = rgbToKey(prev);
    if (counts.has(key) && !seen.has(key)) {
      seen.add(key);
      result.push(prev);
    }
  }

  const added = Array.from(counts.entries())
    .filter(([key]) => !seen.has(key))
    .sort((a, b) => b[1].count - a[1].count)
    .map(([, entry]) => entry.color);

  return [...result, ...added];
}

/**
 * Replaces every non-transparent pixel matching `from` RGB with `to` RGB,
 * keeping each pixel's original alpha untouched.
 */
export function replaceColor(buf: PixelBuffer, from: RgbColor, to: RgbColor): PixelBuffer {
  if (isSameRgb(from, to)) return cloneBuffer(buf);

  const next = new Uint8ClampedArray(buf.data);
  for (let i = 0; i < next.length; i += 4) {
    if (
      next[i + 3] > 0 &&
      next[i] === from.r &&
      next[i + 1] === from.g &&
      next[i + 2] === from.b
    ) {
      next[i] = to.r;
      next[i + 1] = to.g;
      next[i + 2] = to.b;
    }
  }

  return {
    width: buf.width,
    height: buf.height,
    data: next,
  };
}

export function computeProportionalHeight(
  srcWidth: number,
  srcHeight: number,
  newWidth: number,
): number {
  return Math.max(1, Math.round((srcHeight * newWidth) / srcWidth));
}

/**
 * Aseprite default Nearest-neighbor resize.
 * Strictly preserves existing palette colors without introducing anti-aliasing.
 */
export function resizeNearest(
  buf: PixelBuffer,
  targetWidth: number,
  targetHeight: number,
): PixelBuffer {
  const out = new Uint8ClampedArray(targetWidth * targetHeight * 4);
  const srcW = buf.width;
  const srcH = buf.height;
  const src = buf.data;

  for (let y = 0; y < targetHeight; y++) {
    const sy = Math.min(srcH - 1, Math.floor(((y + 0.5) * srcH) / targetHeight));
    const syOffset = sy * srcW;
    const dyOffset = y * targetWidth;

    for (let x = 0; x < targetWidth; x++) {
      const sx = Math.min(srcW - 1, Math.floor(((x + 0.5) * srcW) / targetWidth));
      const si = (syOffset + sx) * 4;
      const di = (dyOffset + x) * 4;
      out[di] = src[si];
      out[di + 1] = src[si + 1];
      out[di + 2] = src[si + 2];
      out[di + 3] = src[si + 3];
    }
  }

  return { width: targetWidth, height: targetHeight, data: out };
}

/**
 * Single 2x EPX / Scale2x pass (exact RGBA pixel equality, zero color blending).
 */
export function scale2x(buf: PixelBuffer): PixelBuffer {
  const w = buf.width;
  const h = buf.height;
  const dstW = w * 2;
  const dstH = h * 2;
  const src32 = new Uint32Array(
    buf.data.buffer,
    buf.data.byteOffset,
    buf.data.byteLength / 4,
  );
  const out = new Uint8ClampedArray(dstW * dstH * 4);
  const dst32 = new Uint32Array(out.buffer);

  for (let y = 0; y < h; y++) {
    const yUp = y > 0 ? y - 1 : 0;
    const yDown = y < h - 1 ? y + 1 : h - 1;
    const row = y * w;
    const rowUp = yUp * w;
    const rowDown = yDown * w;

    const outRow0 = y * 2 * dstW;
    const outRow1 = (y * 2 + 1) * dstW;

    for (let x = 0; x < w; x++) {
      const xLeft = x > 0 ? x - 1 : 0;
      const xRight = x < w - 1 ? x + 1 : w - 1;

      const p = src32[row + x];
      const a = src32[rowUp + x];
      const b = src32[row + xRight];
      const c = src32[row + xLeft];
      const d = src32[rowDown + x];

      let p1 = p;
      let p2 = p;
      let p3 = p;
      let p4 = p;

      if (c !== b && a !== d) {
        if (c === a) p1 = c;
        if (a === b) p2 = b;
        if (c === d) p3 = c;
        if (d === b) p4 = b;
      }

      const ox = x * 2;
      dst32[outRow0 + ox] = p1;
      dst32[outRow0 + ox + 1] = p2;
      dst32[outRow1 + ox] = p3;
      dst32[outRow1 + ox + 1] = p4;
    }
  }

  return { width: dstW, height: dstH, data: out };
}

/**
 * Aseprite 1.3+ RotSprite resize algorithm:
 * Upscales up to 8x via 3 iterations of Scale2x (EPX), then samples down to
 * the target dimensions using nearest-neighbor. Zero new colors introduced.
 */
export function resizeRotSprite(
  buf: PixelBuffer,
  targetWidth: number,
  targetHeight: number,
): PixelBuffer {
  if (targetWidth === buf.width && targetHeight === buf.height) {
    return cloneBuffer(buf);
  }

  let current = buf;
  const maxUpscaledDim = 2048;
  for (let step = 0; step < 3; step++) {
    if (current.width * 2 > maxUpscaledDim || current.height * 2 > maxUpscaledDim) {
      break;
    }
    current = scale2x(current);
  }

  return resizeNearest(current, targetWidth, targetHeight);
}

export function resizeBuffer(
  buf: PixelBuffer,
  newWidth: number,
  method: ResizeMethod,
): PixelBuffer {
  const safeWidth = Math.max(1, Math.round(newWidth));
  const newHeight = computeProportionalHeight(buf.width, buf.height, safeWidth);
  return method === 'rotsprite'
    ? resizeRotSprite(buf, safeWidth, newHeight)
    : resizeNearest(buf, safeWidth, newHeight);
}

export function computeStrokeBounds(
  buf: PixelBuffer,
  thickness: number,
  autoExpand: boolean,
): StrokeBoundsPreview {
  const t = Math.max(1, Math.round(thickness));
  if (!autoExpand) {
    return {
      newWidth: buf.width,
      newHeight: buf.height,
      expanded: false,
      padLeft: 0,
      padTop: 0,
      padRight: 0,
      padBottom: 0,
    };
  }

  let minX = buf.width;
  let minY = buf.height;
  let maxX = -1;
  let maxY = -1;

  const { width, height, data } = buf;
  for (let y = 0; y < height; y++) {
    const rowOffset = y * width;
    for (let x = 0; x < width; x++) {
      if (data[(rowOffset + x) * 4 + 3] > 0) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX === -1) {
    return {
      newWidth: width,
      newHeight: height,
      expanded: false,
      padLeft: 0,
      padTop: 0,
      padRight: 0,
      padBottom: 0,
    };
  }

  const padLeft = Math.max(0, t - minX);
  const padTop = Math.max(0, t - minY);
  const padRight = Math.max(0, t - (width - 1 - maxX));
  const padBottom = Math.max(0, t - (height - 1 - maxY));

  const newWidth = width + padLeft + padRight;
  const newHeight = height + padTop + padBottom;

  return {
    newWidth,
    newHeight,
    expanded: padLeft > 0 || padTop > 0 || padRight > 0 || padBottom > 0,
    padLeft,
    padTop,
    padRight,
    padBottom,
  };
}

/**
 * Applies an 8-connected (full-wrap, including diagonals) outer outline of
 * thickness `t` around all currently non-transparent (`alpha > 0`) pixels using
 * an exact 2-pass Chebyshev (L-infinity) distance transform in O(W * H).
 * Calling this repeatedly naturally wraps a new outline layer around previous ones.
 */
export function applyOutline(buf: PixelBuffer, options: StrokeOptions): PixelBuffer {
  const thickness = Math.max(1, Math.round(options.thickness));
  const bounds = computeStrokeBounds(buf, thickness, options.autoExpand);
  const { newWidth, newHeight, padLeft, padTop } = bounds;

  const out = new Uint8ClampedArray(newWidth * newHeight * 4);
  const INF = thickness + 1;
  const dist = new Uint16Array(newWidth * newHeight);
  dist.fill(INF);

  // Copy original pixels into padded output buffer and seed distance = 0 for non-transparent pixels
  for (let y = 0; y < buf.height; y++) {
    const srcRow = y * buf.width;
    const dstRow = (y + padTop) * newWidth + padLeft;
    for (let x = 0; x < buf.width; x++) {
      const si = (srcRow + x) * 4;
      const di = (dstRow + x) * 4;
      const a = buf.data[si + 3];
      out[di] = buf.data[si];
      out[di + 1] = buf.data[si + 1];
      out[di + 2] = buf.data[si + 2];
      out[di + 3] = a;
      if (a > 0) {
        dist[dstRow + x] = 0;
      }
    }
  }

  // Forward pass (top-left, top, top-right, left)
  for (let y = 0; y < newHeight; y++) {
    const row = y * newWidth;
    const prevRow = (y - 1) * newWidth;
    for (let x = 0; x < newWidth; x++) {
      const idx = row + x;
      let d = dist[idx];
      if (d === 0) continue;
      if (x > 0 && dist[idx - 1] + 1 < d) d = dist[idx - 1] + 1;
      if (y > 0) {
        if (dist[prevRow + x] + 1 < d) d = dist[prevRow + x] + 1;
        if (x > 0 && dist[prevRow + x - 1] + 1 < d) d = dist[prevRow + x - 1] + 1;
        if (x < newWidth - 1 && dist[prevRow + x + 1] + 1 < d) d = dist[prevRow + x + 1] + 1;
      }
      dist[idx] = d;
    }
  }

  // Backward pass (bottom-right, bottom, bottom-left, right)
  for (let y = newHeight - 1; y >= 0; y--) {
    const row = y * newWidth;
    const nextRow = (y + 1) * newWidth;
    for (let x = newWidth - 1; x >= 0; x--) {
      const idx = row + x;
      let d = dist[idx];
      if (d === 0) continue;
      if (x < newWidth - 1 && dist[idx + 1] + 1 < d) d = dist[idx + 1] + 1;
      if (y < newHeight - 1) {
        if (dist[nextRow + x] + 1 < d) d = dist[nextRow + x] + 1;
        if (x < newWidth - 1 && dist[nextRow + x + 1] + 1 < d) d = dist[nextRow + x + 1] + 1;
        if (x > 0 && dist[nextRow + x - 1] + 1 < d) d = dist[nextRow + x - 1] + 1;
      }
      dist[idx] = d;
    }
  }

  // Paint outline pixels (1 <= dist <= thickness)
  const { r, g, b } = options.color;
  for (let i = 0; i < dist.length; i++) {
    const d = dist[i];
    if (d >= 1 && d <= thickness) {
      const pi = i * 4;
      out[pi] = r;
      out[pi + 1] = g;
      out[pi + 2] = b;
      out[pi + 3] = 255;
    }
  }

  return { width: newWidth, height: newHeight, data: out };
}

export function countTransparentPixels(buf: PixelBuffer): number {
  let count = 0;
  for (let i = 3; i < buf.data.length; i += 4) {
    if (buf.data[i] === 0) count++;
  }
  return count;
}

/**
 * Replaces all purely transparent (`alpha === 0`) background pixels with an opaque color.
 */
export function fillBackground(buf: PixelBuffer, color: RgbColor): PixelBuffer {
  const next = new Uint8ClampedArray(buf.data);
  const { r, g, b } = color;

  for (let i = 0; i < next.length; i += 4) {
    if (next[i + 3] === 0) {
      next[i] = r;
      next[i + 1] = g;
      next[i + 2] = b;
      next[i + 3] = 255;
    }
  }

  return {
    width: buf.width,
    height: buf.height,
    data: next,
  };
}

/**
 * Stamps a square opaque brush of `size × size` pixels centered around `(cx, cy)`
 * directly into `buf.data`. Returns `true` if at least one pixel changed.
 */
export function stampSquareBrush(
  buf: PixelBuffer,
  cx: number,
  cy: number,
  size: number,
  color: RgbColor,
): boolean {
  const s = Math.max(1, Math.round(size));
  const half = Math.floor((s - 1) / 2);
  const xStart = Math.max(0, cx - half);
  const yStart = Math.max(0, cy - half);
  const xEnd = Math.min(buf.width - 1, cx - half + s - 1);
  const yEnd = Math.min(buf.height - 1, cy - half + s - 1);

  const { width, data } = buf;
  const { r, g, b } = color;
  let changed = false;

  for (let y = yStart; y <= yEnd; y++) {
    const row = y * width;
    for (let x = xStart; x <= xEnd; x++) {
      const i = (row + x) * 4;
      if (data[i] !== r || data[i + 1] !== g || data[i + 2] !== b || data[i + 3] !== 255) {
        data[i] = r;
        data[i + 1] = g;
        data[i + 2] = b;
        data[i + 3] = 255;
        changed = true;
      }
    }
  }

  return changed;
}

/**
 * Paints a continuous square-brush stroke between `(x0, y0)` and `(x1, y1)` using
 * Bresenham line interpolation so fast drags never leave gaps.
 */
export function paintBrushLine(
  buf: PixelBuffer,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  size: number,
  color: RgbColor,
): boolean {
  let cx = x0;
  let cy = y0;
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;
  let changed = false;

  while (true) {
    if (stampSquareBrush(buf, cx, cy, size, color)) {
      changed = true;
    }
    if (cx === x1 && cy === y1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      cx += sx;
    }
    if (e2 < dx) {
      err += dx;
      cy += sy;
    }
  }

  return changed;
}

export function computeArtworkInfo(buf: PixelBuffer): ArtworkInfo {
  const { width, height, data } = buf;
  const totalPixels = width * height;
  let nonTransparentPixels = 0;

  const counts = new Map<string, { color: RgbColor; count: number }>();

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;
    nonTransparentPixels++;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const key = `${r},${g},${b}`;
    const existing = counts.get(key);
    if (existing) {
      existing.count++;
    } else {
      counts.set(key, { color: { r, g, b }, count: 1 });
    }
  }

  const colorCounts: ColorCountEntry[] = Array.from(counts.entries())
    .map(([key, entry]) => ({
      color: entry.color,
      hex: rgbToHex(entry.color),
      key,
      count: entry.count,
      ratioPercent: nonTransparentPixels > 0 ? (entry.count / nonTransparentPixels) * 100 : 0,
    }))
    .sort((a, b) => b.count - a.count);

  return {
    width,
    height,
    totalPixels,
    nonTransparentPixels,
    transparentPixels: totalPixels - nonTransparentPixels,
    nonTransparentPercent: totalPixels > 0 ? (nonTransparentPixels / totalPixels) * 100 : 0,
    uniqueColorCount: colorCounts.length,
    colorCounts,
  };
}

export function downloadBufferAsPng(buf: PixelBuffer, filename: string): void {
  const canvas = document.createElement('canvas');
  canvas.width = buf.width;
  canvas.height = buf.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const imgData = new ImageData(new Uint8ClampedArray(buf.data), buf.width, buf.height);
  ctx.putImageData(imgData, 0, 0);

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}
