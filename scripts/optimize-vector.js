/**
 * Оптимизация SVG из raw/ → source/
 * Сохраняет структуру папок
 *
 * Запуск: npm run optimize:vector
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, relative, dirname, extname } from 'node:path';
import { optimize } from 'svgo';

const RAW_DIR = './raw';
const OUT_BASE = './source';

function processDir(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      processDir(fullPath);
    } else if (extname(entry.name) === '.svg') {
      const rel = relative(RAW_DIR, fullPath);
      const outPath = join(OUT_BASE, rel);

      mkdirSync(dirname(outPath), { recursive: true });

      const svg = readFileSync(fullPath, 'utf-8');
      const result = optimize(svg, { path: fullPath });

      writeFileSync(outPath, result.data);
      console.log(`✓ ${rel}`);
    }
  }
}

processDir(RAW_DIR);
