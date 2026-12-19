// One-off image optimizer: re-encodes the JPGs in src/assets/images in place.
// Originals are preserved in _image_originals/ (outside the build tree).
// Run: node scripts/optimize-images.mjs
import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC_DIR = path.resolve('_image_originals');
const OUT_DIR = path.resolve('src/assets/images');
const MAX_EDGE = 1600; // longest side; hero images rarely display wider
const QUALITY = 72;

const files = (await readdir(SRC_DIR)).filter((f) => /\.jpe?g$/i.test(f));
let before = 0;
let after = 0;

for (const file of files) {
  const srcPath = path.join(SRC_DIR, file);
  const outPath = path.join(OUT_DIR, file);
  const input = sharp(srcPath).rotate();
  const meta = await input.metadata();

  const resized =
    Math.max(meta.width ?? 0, meta.height ?? 0) > MAX_EDGE
      ? input.resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
      : input;

  await resized
    .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
    .toFile(outPath);

  const [b, a] = await Promise.all([stat(srcPath), stat(outPath)]);
  before += b.size;
  after += a.size;
  const kb = (n) => `${Math.round(n / 1024)}KB`;
  console.log(
    `${file.padEnd(48)} ${String(meta.width)}x${meta.height} ${kb(b.size)} -> ${kb(a.size)}`,
  );
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)}MB`;
console.log(`\nTotal: ${mb(before)} -> ${mb(after)} (${Math.round((1 - after / before) * 100)}% smaller)`);
