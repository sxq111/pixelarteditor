#!/usr/bin/env node
/**
 * 将 raw-sheets/sheet_01.{png,jpg,jpeg,webp} ~ sheet_12.* 切分为 300 张 160x160、<=16 色透明底像素画，
 * 输出至 pixel-art/ (ID 1101-1400) 并自动更新 manifest.json。
 *
 * 用法：
 *   node scripts/process_sheets.mjs                 # 处理 raw-sheets/ 中已存在的全部 sheet_01 ~ sheet_12
 *   node scripts/process_sheets.mjs 1               # 仅处理 sheet_01
 *   node scripts/process_sheets.mjs --max-colors 16 --size 160
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const RAW_DIR = path.join(ROOT, 'raw-sheets');
const OUT_DIR = path.join(ROOT, 'pixel-art');
const MANIFEST_PATH = path.join(ROOT, 'manifest.json');
const PROMPT_PATH = path.join(ROOT, 'Prompt.md');

// ---------- CLI Args ----------
const args = process.argv.slice(2);
let MAX_COLORS = 16;
let TARGET_SIZE = 160;
const onlySheets = new Set();

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--max-colors' && args[i + 1]) {
    MAX_COLORS = Math.max(2, Math.min(256, parseInt(args[++i], 10)));
  } else if (args[i] === '--size' && args[i + 1]) {
    TARGET_SIZE = Math.max(32, Math.min(512, parseInt(args[++i], 10)));
  } else if (/^\d+$/.test(args[i])) {
    onlySheets.add(parseInt(args[i], 10));
  }
}

// ---------- Sheet Metadata ----------
const SHEET_CATEGORY = {
  1: 'World Dishes',
  2: 'Street Snacks',
  3: 'World Dishes',
  4: 'World Dishes',
  5: 'World Dishes',
  6: 'World Dishes',
  7: 'World Dishes',
  8: 'World Dishes',
  9: 'World Dishes',
  10: 'World Dishes',
  11: 'Pastries & Desserts',
  12: 'Pastries & Desserts',
  13: 'World Dishes',
  14: 'World Dishes',
  15: 'Pastries & Desserts',
  16: 'Street Snacks',
  17: 'World Dishes',
  18: 'Street Snacks',
  19: 'World Dishes',
  20: 'World Dishes',
  21: 'Street Snacks',
  22: 'World Dishes',
  23: 'Pastries & Desserts',
  24: 'World Dishes',
  25: 'World Dishes',
  26: 'Pastries & Desserts',
  27: 'World Dishes',
  28: 'Street Snacks',
  29: 'World Dishes',
  30: 'Pastries & Desserts',
  31: 'World Dishes',
  32: 'Street Snacks',
  33: 'World Dishes',
  34: 'World Dishes',
  35: 'Pastries & Desserts',
  36: 'Street Snacks',
};

const ANIME_SHEET_TITLES = {
  13: ['日漫经典料理', 'anime_jp_classic'],
  14: ['中华古风大餐', 'anime_cn_banquet'],
  15: ['动漫甜品洋菓子', 'anime_patisserie'],
  16: ['深夜食堂居酒屋', 'anime_izakaya'],
  17: ['奇幻酒馆美食', 'anime_fantasy_tavern'],
  18: ['韩式街头锅物', 'anime_korean_street'],
  19: ['东南亚热带夜市', 'anime_sea_market'],
  20: ['意式地中海轻食', 'anime_mediterranean'],
  21: ['美式汉堡早午餐', 'anime_american_diner'],
  22: ['欧洲炖菜与烘焙', 'anime_euro_classics'],
  23: ['咖啡馆特调冰品', 'anime_cafe_drinks'],
  24: ['节庆派对与便当', 'anime_festive_feast'],
  25: ['梦幻海鲜渔市', 'anime_seafood_harbor'],
  26: ['早餐面包房轻食', 'anime_artisan_bakery'],
  27: ['全球面食与饺子', 'anime_global_noodles'],
  28: ['炭火烧烤肉宴', 'anime_charcoal_bbq'],
  29: ['全球米饭与烩饭', 'anime_rice_bowls'],
  30: ['巧克力与曲奇', 'anime_confectionery'],
  31: ['田园蔬果能量碗', 'anime_garden_bowls'],
  32: ['拉美加勒比街头', 'anime_latin_street'],
  33: ['咖喱世界炖锅', 'anime_world_curries'],
  34: ['暖心浓汤砂锅', 'anime_cozy_soups'],
  35: ['童话蛋糕茶歇', 'anime_fairytale_sweets'],
  36: ['夜市炸物宵夜', 'anime_night_snacks'],
};

const LICENSE_TEXT = 'Original Semi-Realistic Art (CC0 / Free Commercial)';

// ---------- Parse Prompt.md for 300 dish names ----------
function parsePromptMetadata() {
  const md = fs.readFileSync(PROMPT_PATH, 'utf8');
  const sections = md.split(/^## Sheet (\d+)：/m);
  const result = {};

  for (let i = 1; i < sections.length; i += 2) {
    const sheetNum = parseInt(sections[i], 10);
    const body = sections[i + 1];

    // Extract English descriptions: Row 1..5: (1) ...; (2) ...
    const enItems = [];
    const rowMatches = body.matchAll(/^Row \d+:\s*(.+)$/gm);
    for (const rm of rowMatches) {
      const parts = rm[1].split(/;\s*/).filter(Boolean);
      for (const p of parts) {
        const cleaned = p.replace(/^\(\d+\)\s*/, '').replace(/\.$/, '').trim();
        // Shorten to concise English title (first 4-6 capitalized/lead words)
        const words = cleaned.split(/\s+/);
        let titleWords = [];
        for (const w of words) {
          if (titleWords.length >= 2 && /^(in|on|with|over|topped|filled|stuffed|served|coated|drizzled|simmering|nestled|blanketed|glistening|showing|revealing|surrounded|accompanied|garnished|resting|cradling|packed|loaded|studded|brimming|crowned|drenched|swimming|draped|piled|buried|smothered|layered|dusted|rolled|wrapped|folded|dipped|tossed|coated)\b/i.test(w)) {
            break;
          }
          titleWords.push(w);
          if (titleWords.length >= 6) break;
        }
        const title = titleWords.join(' ').replace(/[,;:.]+$/, '');
        enItems.push(title || cleaned.slice(0, 32));
      }
    }

    // Extract Chinese names from details block
    const zhItems = [];
    const zhRowMatches = body.matchAll(/^- \*\*第 \d+ 行\*\*：(.+)$/gm);
    for (const zm of zhRowMatches) {
      const items = zm[1].split('、');
      for (const it of items) {
        const name = it.replace(/^\d+\.\s*/, '').trim();
        if (name) zhItems.push(name);
      }
    }

    const dishes = [];
    for (let idx = 0; idx < 25; idx++) {
      const id = 1100 + (sheetNum - 1) * 25 + idx + 1;
      const en = enItems[idx] || `World Dish ${id}`;
      const zh = zhItems[idx] || `世界美食 ${id}`;
      const slug = en
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 40) || `dish_${id}`;
      dishes.push({
        id,
        zh,
        en,
        stem: `${id}_${slug}`,
        file: `${id}_${slug}.png`,
        category: SHEET_CATEGORY[sheetNum] || 'World Dishes',
      });
    }
    result[sheetNum] = dishes;
  }
  return result;
}

// ---------- Pure-Node PNG Decoder & Encoder ----------
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function decodePng(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error(`Not a valid PNG: ${filePath}`);
  let pos = 8;
  let width = 0, height = 0, bitDepth = 0, colorType = 0;
  const idatChunks = [];

  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    pos += 12 + len;

    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === 'IDAT') {
      idatChunks.push(data);
    } else if (type === 'IEND') {
      break;
    }
  }

  if (bitDepth !== 8 || (colorType !== 2 && colorType !== 6)) {
    throw new Error(`Unsupported PNG format (bitDepth=${bitDepth}, colorType=${colorType})`);
  }

  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const raw = zlib.inflateSync(Buffer.concat(idatChunks));
  const recon = new Uint8Array(height * stride);

  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const rowIn = y * (stride + 1) + 1;
    const rowOut = y * stride;
    for (let x = 0; x < stride; x++) {
      const cur = raw[rowIn + x];
      const a = x >= bpp ? recon[rowOut + x - bpp] : 0;
      const b = y > 0 ? recon[rowOut - stride + x] : 0;
      const c = (x >= bpp && y > 0) ? recon[rowOut - stride + x - bpp] : 0;
      let val = cur;
      if (filter === 1) val = (cur + a) & 0xff;
      else if (filter === 2) val = (cur + b) & 0xff;
      else if (filter === 3) val = (cur + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) val = (cur + paeth(a, b, c)) & 0xff;
      recon[rowOut + x] = val;
    }
  }

  const rgba = new Uint8Array(width * height * 4);
  if (bpp === 4) {
    rgba.set(recon);
  } else {
    for (let i = 0, j = 0; i < recon.length; i += 3, j += 4) {
      rgba[j] = recon[i];
      rgba[j + 1] = recon[i + 1];
      rgba[j + 2] = recon[i + 2];
      rgba[j + 3] = 255;
    }
  }
  return { width, height, data: rgba };
}

function makeChunk(type, data) {
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc(height * (stride + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter None
    Buffer.from(rgba.buffer, rgba.byteOffset + y * stride, stride).copy(raw, y * (stride + 1) + 1);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

// ---------- Image Processing Helpers ----------
function loadSheetAsRgba(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.png') {
    try {
      return decodePng(filePath);
    } catch {
      // Fallback to sips conversion for unusual PNG bit depths / indexed PNGs
    }
  }
  const tmpPng = path.join(os.tmpdir(), `ttcolor_${Date.now()}_${Math.random().toString(36).slice(2)}.png`);
  try {
    execFileSync('/usr/bin/sips', ['-s', 'format', 'png', filePath, '--out', tmpPng], { stdio: 'ignore' });
    return decodePng(tmpPng);
  } finally {
    if (fs.existsSync(tmpPng)) fs.unlinkSync(tmpPng);
  }
}

function colorDistSq(r1, g1, b1, r2, g2, b2) {
  // Perceptually weighted Euclidean distance squared
  const rMean = (r1 + r2) * 0.5;
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return (2 + rMean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rMean) / 256) * db * db;
}

function isSlateBlueBg(r, g, b, bgR, bgG, bgB, tol = 42) {
  // Primary check: close to sampled background color (#4A6B8A)
  const dr = r - bgR, dg = g - bgG, db = b - bgB;
  const dist = Math.sqrt(dr * dr + dg * dg + db * db);
  if (dist <= tol) return true;
  // Secondary check: soft drop-shadow directly on #4A6B8A (slightly darker slate blue with same hue ratio)
  if (b > r + 14 && b >= g + 8 && r < bgR + 18 && g < bgG + 18 && b < bgB + 22) {
    const ratioRG = (g - r);
    const ratioBG = (b - g);
    if (ratioRG >= 10 && ratioBG >= 10 && dist <= tol * 1.65) return true;
  }
  return false;
}

function removeBackgroundCell(srcData, srcW, x0, y0, cellW, cellH, bgR, bgG, bgB) {
  const cell = new Uint8Array(cellW * cellH * 4);
  for (let y = 0; y < cellH; y++) {
    const srcOff = ((y0 + y) * srcW + x0) * 4;
    const dstOff = y * cellW * 4;
    cell.set(srcData.subarray(srcOff, srcOff + cellW * 4), dstOff);
  }

  // BFS flood-fill from all 4 borders of the cell
  const visited = new Uint8Array(cellW * cellH);
  const bgMask = new Uint8Array(cellW * cellH);
  const queue = new Int32Array(cellW * cellH);
  let head = 0, tail = 0;

  const tryPush = (x, y) => {
    const idx = y * cellW + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    const off = idx * 4;
    if (isSlateBlueBg(cell[off], cell[off + 1], cell[off + 2], bgR, bgG, bgB, 46)) {
      bgMask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < cellW; x++) { tryPush(x, 0); tryPush(x, cellH - 1); }
  for (let y = 0; y < cellH; y++) { tryPush(0, y); tryPush(cellW - 1, y); }

  const dirs = [-1, 1, -cellW, cellW];
  while (head < tail) {
    const cur = queue[head++];
    const cx = cur % cellW;
    const cy = (cur - cx) / cellW;
    for (let d = 0; d < 4; d++) {
      const nx = cx + (d === 0 ? -1 : d === 1 ? 1 : 0);
      const ny = cy + (d === 2 ? -1 : d === 3 ? 1 : 0);
      if (nx < 0 || nx >= cellW || ny < 0 || ny >= cellH) continue;
      const nidx = cur + dirs[d];
      if (visited[nidx]) continue;
      visited[nidx] = 1;
      const off = nidx * 4;
      if (isSlateBlueBg(cell[off], cell[off + 1], cell[off + 2], bgR, bgG, bgB, 46)) {
        bgMask[nidx] = 1;
        queue[tail++] = nidx;
      }
    }
  }

  // Erode 1px halo of blueish anti-aliased fringe touching background
  const fringe = new Uint8Array(cellW * cellH);
  for (let y = 1; y < cellH - 1; y++) {
    for (let x = 1; x < cellW - 1; x++) {
      const idx = y * cellW + x;
      if (bgMask[idx]) continue;
      if (bgMask[idx - 1] || bgMask[idx + 1] || bgMask[idx - cellW] || bgMask[idx + cellW]) {
        const off = idx * 4;
        const r = cell[off], g = cell[off + 1], b = cell[off + 2];
        if (b > r + 10 && isSlateBlueBg(r, g, b, bgR, bgG, bgB, 85)) {
          fringe[idx] = 1;
        }
      }
    }
  }

  for (let i = 0; i < cellW * cellH; i++) {
    if (bgMask[i] || fringe[i]) {
      cell[i * 4 + 3] = 0;
    }
  }

  return { width: cellW, height: cellH, data: cell };
}

function cropAndResizeToSquare(img, targetSize, pad = 6) {
  const { width, height, data } = img;
  let minX = width, minY = height, maxX = -1, maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 0) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const out = new Uint8Array(targetSize * targetSize * 4);
  if (maxX < minX || maxY < minY) return out;

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const innerSize = targetSize - pad * 2;
  const scale = Math.min(innerSize / cropW, innerSize / cropH);
  const dstW = Math.max(1, Math.round(cropW * scale));
  const dstH = Math.max(1, Math.round(cropH * scale));
  const offX = Math.floor((targetSize - dstW) / 2);
  const offY = Math.floor((targetSize - dstH) / 2);

  // Box-filter downsampling with alpha-weighted RGB and crisp alpha threshold
  for (let dy = 0; dy < dstH; dy++) {
    const sy0 = minY + (dy * cropH) / dstH;
    const sy1 = minY + ((dy + 1) * cropH) / dstH;
    const iy0 = Math.floor(sy0);
    const iy1 = Math.min(height - 1, Math.ceil(sy1) - 1);

    for (let dx = 0; dx < dstW; dx++) {
      const sx0 = minX + (dx * cropW) / dstW;
      const sx1 = minX + ((dx + 1) * cropW) / dstW;
      const ix0 = Math.floor(sx0);
      const ix1 = Math.min(width - 1, Math.ceil(sx1) - 1);

      let sumR = 0, sumG = 0, sumB = 0, opaqueCount = 0, totalCount = 0;
      for (let sy = iy0; sy <= iy1; sy++) {
        for (let sx = ix0; sx <= ix1; sx++) {
          const p = (sy * width + sx) * 4;
          totalCount++;
          if (data[p + 3] > 0) {
            sumR += data[p];
            sumG += data[p + 1];
            sumB += data[p + 2];
            opaqueCount++;
          }
        }
      }

      if (totalCount > 0 && opaqueCount / totalCount >= 0.45) {
        const dp = ((offY + dy) * targetSize + (offX + dx)) * 4;
        out[dp] = Math.round(sumR / opaqueCount);
        out[dp + 1] = Math.round(sumG / opaqueCount);
        out[dp + 2] = Math.round(sumB / opaqueCount);
        out[dp + 3] = 255;
      }
    }
  }
  return out;
}

// ---------- Median-Cut + K-Means Quantizer (<= MAX_COLORS) ----------
function quantizeRgba(rgba, maxColors) {
  // Collect unique opaque colors with pixel counts
  const freq = new Map();
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] === 0) continue;
    const key = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
    freq.set(key, (freq.get(key) || 0) + 1);
  }

  if (freq.size === 0) return { colors: [] };

  const entries = [];
  for (const [key, count] of freq) {
    entries.push({
      r: (key >> 16) & 255,
      g: (key >> 8) & 255,
      b: key & 255,
      count,
    });
  }

  let palette;
  if (entries.length <= maxColors) {
    palette = entries.map((e) => [e.r, e.g, e.b]);
  } else {
    // 1. Median-Cut initialization
    const boxes = [entries];
    while (boxes.length < maxColors) {
      // Pick box with largest weighted color range
      let bestIdx = -1;
      let bestScore = -1;
      let bestChannel = 'r';

      for (let i = 0; i < boxes.length; i++) {
        const box = boxes[i];
        if (box.length <= 1) continue;
        let minR = 255, maxR = 0, minG = 255, maxG = 0, minB = 255, maxB = 0;
        let total = 0;
        for (const e of box) {
          if (e.r < minR) minR = e.r;
          if (e.r > maxR) maxR = e.r;
          if (e.g < minG) minG = e.g;
          if (e.g > maxG) maxG = e.g;
          if (e.b < minB) minB = e.b;
          if (e.b > maxB) maxB = e.b;
          total += e.count;
        }
        const rRange = (maxR - minR) * 1.1;
        const gRange = (maxG - minG) * 1.3;
        const bRange = (maxB - minB) * 0.9;
        const maxRange = Math.max(rRange, gRange, bRange);
        const score = maxRange * Math.sqrt(total);
        if (score > bestScore) {
          bestScore = score;
          bestIdx = i;
          bestChannel = rRange >= gRange && rRange >= bRange ? 'r' : gRange >= bRange ? 'g' : 'b';
        }
      }

      if (bestIdx === -1) break;
      const box = boxes.splice(bestIdx, 1)[0];
      box.sort((a, b) => a[bestChannel] - b[bestChannel]);
      const total = box.reduce((s, e) => s + e.count, 0);
      let acc = 0;
      let split = 1;
      for (let i = 0; i < box.length - 1; i++) {
        acc += box[i].count;
        if (acc >= total / 2) {
          split = i + 1;
          break;
        }
      }
      boxes.push(box.slice(0, split), box.slice(split));
    }

    palette = boxes.map((box) => {
      let sr = 0, sg = 0, sb = 0, sc = 0;
      for (const e of box) {
        sr += e.r * e.count;
        sg += e.g * e.count;
        sb += e.b * e.count;
        sc += e.count;
      }
      return [Math.round(sr / sc), Math.round(sg / sc), Math.round(sb / sc)];
    });

    // 2. K-Means refinement (10 iterations)
    for (let iter = 0; iter < 10; iter++) {
      const k = palette.length;
      const sumR = new Float64Array(k);
      const sumG = new Float64Array(k);
      const sumB = new Float64Array(k);
      const sumC = new Float64Array(k);

      for (const e of entries) {
        let best = 0;
        let bestD = Infinity;
        for (let c = 0; c < k; c++) {
          const d = colorDistSq(e.r, e.g, e.b, palette[c][0], palette[c][1], palette[c][2]);
          if (d < bestD) { bestD = d; best = c; }
        }
        sumR[best] += e.r * e.count;
        sumG[best] += e.g * e.count;
        sumB[best] += e.b * e.count;
        sumC[best] += e.count;
      }

      let moved = false;
      for (let c = 0; c < k; c++) {
        if (sumC[c] > 0) {
          const nr = Math.round(sumR[c] / sumC[c]);
          const ng = Math.round(sumG[c] / sumC[c]);
          const nb = Math.round(sumB[c] / sumC[c]);
          if (nr !== palette[c][0] || ng !== palette[c][1] || nb !== palette[c][2]) {
            palette[c] = [nr, ng, nb];
            moved = true;
          }
        }
      }
      if (!moved) break;
    }
  }

  // Deduplicate palette
  const uniqueMap = new Map();
  for (const [r, g, b] of palette) {
    const key = (r << 16) | (g << 8) | b;
    if (!uniqueMap.has(key)) uniqueMap.set(key, [r, g, b]);
  }
  const finalPal = [...uniqueMap.values()];

  // Remap all opaque pixels to nearest palette color
  const counts = new Int32Array(finalPal.length);
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] === 0) continue;
    const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
    let best = 0, bestD = Infinity;
    for (let c = 0; c < finalPal.length; c++) {
      const d = colorDistSq(r, g, b, finalPal[c][0], finalPal[c][1], finalPal[c][2]);
      if (d < bestD) { bestD = d; best = c; }
    }
    rgba[i] = finalPal[best][0];
    rgba[i + 1] = finalPal[best][1];
    rgba[i + 2] = finalPal[best][2];
    counts[best]++;
  }

  // Sort used colors by pixel frequency descending
  const usedHex = finalPal
    .map((rgb, idx) => ({ rgb, count: counts[idx] }))
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count)
    .map((x) => '#' + x.rgb.map((v) => v.toString(16).padStart(2, '0')).join(''));

  return { colors: usedHex };
}

// ---------- Main ----------
function findSheetFile(sheetNum) {
  const pad2 = String(sheetNum).padStart(2, '0');
  const exts = ['.png', '.jpg', '.jpeg', '.webp'];
  for (const ext of exts) {
    const p = path.join(RAW_DIR, `sheet_${pad2}${ext}`);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function main() {
  const metaBySheet = parsePromptMetadata();
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const existingById = new Map();
  for (const item of manifest.maps) {
    const m = /^(\d+)_/.exec(item.file);
    if (m) existingById.set(parseInt(m[1], 10), item);
  }

  let processedSheets = 0;
  let processedDishes = 0;

  for (let s = 1; s <= 36; s++) {
    if (onlySheets.size > 0 && !onlySheets.has(s)) continue;
    const sheetPath = findSheetFile(s);
    if (!sheetPath) continue;

    console.log(`\n▶ 处理 Sheet ${String(s).padStart(2, '0')}: ${path.basename(sheetPath)}`);
    const img = loadSheetAsRgba(sheetPath);
    const { width, height, data } = img;

    // Sample background color from 4 outer corners
    const corners = [
      (2 * width + 2) * 4,
      (2 * width + (width - 3)) * 4,
      ((height - 3) * width + 2) * 4,
      ((height - 3) * width + (width - 3)) * 4,
    ];
    let bgR = 0, bgG = 0, bgB = 0;
    for (const c of corners) { bgR += data[c]; bgG += data[c + 1]; bgB += data[c + 2]; }
    bgR = Math.round(bgR / 4);
    bgG = Math.round(bgG / 4);
    bgB = Math.round(bgB / 4);
    console.log(`  原图尺寸: ${width}×${height}，采样底色: rgb(${bgR}, ${bgG}, ${bgB})`);

    const cellW = Math.floor(width / 5);
    const cellH = Math.floor(height / 5);
    let dishes = metaBySheet[s];
    if (!dishes) {
      const [zhTheme, enPrefix] = ANIME_SHEET_TITLES[s] || [`动漫美食组${s}`, `anime_dish_s${s}`];
      dishes = Array.from({ length: 25 }, (_, idx) => {
        const id = 1100 + (s - 1) * 25 + idx + 1;
        const n = String(idx + 1).padStart(2, '0');
        return {
          id,
          zh: `${zhTheme} #${n}`,
          en: `${enPrefix.replace(/_/g, ' ')} #${n}`,
          stem: `${id}_${enPrefix}_${n}`,
          file: `${id}_${enPrefix}_${n}.png`,
          category: SHEET_CATEGORY[s] || 'World Dishes',
        };
      });
    }

    for (let idx = 0; idx < 25; idx++) {
      const row = Math.floor(idx / 5);
      const col = idx % 5;
      const dish = dishes[idx];

      const cleanCell = removeBackgroundCell(data, width, col * cellW, row * cellH, cellW, cellH, bgR, bgG, bgB);
      const resized = cropAndResizeToSquare(cleanCell, TARGET_SIZE, 6);
      const { colors } = quantizeRgba(resized, MAX_COLORS);

      const outPath = path.join(OUT_DIR, dish.file);
      fs.writeFileSync(outPath, encodePng(TARGET_SIZE, TARGET_SIZE, resized));

      existingById.set(dish.id, {
        file: dish.file,
        stem: dish.stem,
        zh: dish.zh,
        en: dish.en,
        category: dish.category,
        width: TARGET_SIZE,
        height: TARGET_SIZE,
        colorCount: colors.length,
        colors,
        license: LICENSE_TEXT,
      });

      processedDishes++;
    }
    processedSheets++;
    console.log(`  ✓ 完成 25 张切片（ID ${dishes[0].id}–${dishes[24].id}，≤ ${MAX_COLORS} 色，${TARGET_SIZE}×${TARGET_SIZE}）`);
  }

  if (processedSheets === 0) {
    console.log('未在 raw-sheets/ 中找到 sheet_01 ~ sheet_12 图片文件，请先将生成的 12 张 5×5 网格图保存到 raw-sheets/ 目录。');
    process.exit(0);
  }

  // Rebuild sorted manifest.json
  const sortedMaps = [...existingById.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([, item]) => item);

  manifest.total = sortedMaps.length;
  manifest.maps = sortedMaps;
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  console.log(`\n🎉 全部完成：共处理 ${processedSheets} 组 / ${processedDishes} 张美食，manifest.json 已更新至 ${manifest.total} 张！`);
}

main();
