/**
 * Оптимизация растровых изображений из raw/images/ → source/images/
 * Создаёт @1x, @2x в .jpg/.png и .webp для каждого файла
 *
 * Запуск: npm run optimize:raster
 */
import { readdirSync, mkdirSync } from 'node:fs';
import { join, basename, extname } from 'node:path';
import sharp from 'sharp';

const RAW_DIR = './raw/images';
const OUT_DIR = './source/images';
const RAW_DENSITY = 2;

mkdirSync(OUT_DIR, { recursive: true });

const files = readdirSync(RAW_DIR).filter((f) =>
  ['.jpg', '.jpeg', '.png'].includes(extname(f).toLowerCase())
);

for (const file of files) {
  const name = basename(file, extname(file));
  const input = join(RAW_DIR, file);

  for (let density = RAW_DENSITY; density >= 1; density--) {
    const scale = density / RAW_DENSITY;
    const suffix = `@${density}x`;
    const image = sharp(input);
    const meta = await image.metadata();
    const width = Math.ceil(meta.width * scale);

    // Оригинальный формат
    await sharp(input).resize(width).toFile(join(OUT_DIR, `${name}${suffix}${extname(file)}`));

    // WebP
    await sharp(input).resize(width).webp().toFile(join(OUT_DIR, `${name}${suffix}.webp`));

    console.log(`✓ ${name}${suffix} (${extname(file)} + .webp)`);
  }
}
