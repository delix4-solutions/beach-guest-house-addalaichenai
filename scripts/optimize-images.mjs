/**
 * Image pipeline – run `npm run images` after adding/replacing photos.
 *
 * Input : images-src/<name>.jpg|jpeg|png   (use the fixed site filenames, e.g. hero.jpg)
 * Output: public/images/<name>.jpg          (≤1920px, mozjpeg – universal fallback)
 *         public/images/<name>-<w>.webp     (640 / 1280 / 1920 – responsive srcset)
 *         src/data/image-manifest.json      (dimensions + widths, used for srcset & CLS-free sizing)
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { extname, basename, join } from 'node:path';
import sharp from 'sharp';

const SRC = 'images-src';
const OUT = 'public/images';
const MANIFEST = 'src/data/image-manifest.json';
const TARGET_WIDTHS = [640, 1280, 1920];
const MAX = 1920;

/**
 * Edge trims applied before resizing (fractions of width/height). Originals in
 * images-src/ stay untouched. Used to remove the AI-editor sparkle mark (✦) that
 * sits in the bottom-right corner of some supplied photos – it lies within the
 * rightmost ~6.5%, so an 8% right trim clears it without touching the subject.
 * Remove an entry once the owner supplies an unedited original.
 */
const TRIM = {
  'gallery-2': { right: 0.08 },
  hall: { right: 0.08 },
  'room-ac': { right: 0.08 },
  'room-nonac': { right: 0.08 },
};

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const name = basename(file, extname(file)).toLowerCase();
  const oriented = sharp(join(SRC, file)).rotate(); // respect EXIF orientation
  const meta = await oriented.metadata();
  const fullW = meta.autoOrient?.width ?? meta.width;
  const fullH = meta.autoOrient?.height ?? meta.height;

  const trim = TRIM[name];
  let input = oriented;
  let srcW = fullW;
  let srcH = fullH;
  if (trim) {
    const left = Math.round(fullW * (trim.left ?? 0));
    const top = Math.round(fullH * (trim.top ?? 0));
    srcW = Math.round(fullW * (1 - (trim.left ?? 0) - (trim.right ?? 0)));
    srcH = Math.round(fullH * (1 - (trim.top ?? 0) - (trim.bottom ?? 0)));
    // Materialise the crop so later resizes operate on the trimmed image.
    const cropped = await oriented.extract({ left, top, width: srcW, height: srcH }).toBuffer();
    input = sharp(cropped);
  }

  const fallbackW = Math.min(srcW, MAX);
  const fallback = await input
    .clone()
    .resize({ width: fallbackW, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(join(OUT, `${name}.jpg`));

  const widths = TARGET_WIDTHS.filter((w) => w < srcW);
  if (srcW <= MAX && !widths.includes(srcW)) widths.push(srcW);
  for (const w of widths) {
    await input
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 76, effort: 5 })
      .toFile(join(OUT, `${name}-${w}.webp`));
  }

  manifest[name] = { width: fallback.width, height: fallback.height, widths };
  console.log(`${name.padEnd(12)} ${srcW}×${srcH}${trim ? ' (trimmed)' : ''} → jpg ${Math.round(fallback.size / 1024)}KB, webp ${widths.join('/')}`);
}

// Social-sharing image (1200×630) cropped from the real hero photo.
const heroFile = files.find((f) => basename(f, extname(f)).toLowerCase() === 'hero');
if (heroFile) {
  await sharp(join(SRC, heroFile))
    .rotate()
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(OUT, 'og-image.jpg'));
  console.log('og-image     1200×630 (from hero)');
}

// PNG icons rendered from the SVG favicon (older browsers, iOS home screen).
await sharp('public/favicon.svg', { density: 384 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp('public/favicon.svg', { density: 96 }).resize(32, 32).png().toFile('public/favicon-32.png');
console.log('icons        apple-touch-icon 180×180, favicon 32×32');

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`\n${files.length} images → ${OUT}, manifest → ${MANIFEST}`);
