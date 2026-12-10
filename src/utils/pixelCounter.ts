import type { PixelStats } from '../types/map';

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`图片加载失败: ${url}`));
    img.src = url;
  });
}

export function computeValidPixels(img: HTMLImageElement): PixelStats {
  const start = performance.now();
  const width = img.naturalWidth;
  const height = img.naturalHeight;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('浏览器不支持 Canvas 2D 上下文');
  }

  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0);

  const { data } = ctx.getImageData(0, 0, width, height);
  let valid = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 0) {
      valid++;
    }
  }

  const total = width * height;
  const elapsedMs = performance.now() - start;

  return {
    valid,
    total,
    transparent: total - valid,
    width,
    height,
    ratioPercent: total > 0 ? (valid / total) * 100 : 0,
    elapsedMs,
  };
}

export async function computeValidPixelsFromUrl(url: string): Promise<PixelStats> {
  const img = await loadImage(url);
  return computeValidPixels(img);
}
