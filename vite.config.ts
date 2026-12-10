import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Keep `pixel-art/` at project root (so external tools referencing this source
 * repo keep working), while copying it into `dist/pixel-art/` during production build.
 */
function copyPixelArtPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'copy-pixel-art-assets',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    writeBundle() {
      const srcDir = path.resolve(__dirname, 'pixel-art');
      const destDir = path.resolve(__dirname, outDir, 'pixel-art');
      if (fs.existsSync(srcDir)) {
        fs.cpSync(srcDir, destDir, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), copyPixelArtPlugin()],
});
