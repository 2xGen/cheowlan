import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const media = path.join(root, 'media');
const out = path.join(root, 'public', 'images');

const photos = [
  ['Cheow lan lake main hero.jpg', 'cheow-lan-lake-hero', 1920],
  ['Cheow lan lake mountains and lake.jpg', 'cheow-lan-lake-mountains', 1600],
  ['Cheow lan lake cano.jpg', 'cheow-lan-lake-canoe', 1600],
  ['Cheow lan lake floating bugalo.jpg', 'cheow-lan-floating-bungalows', 1600],
  ['Cheow Lan lake floating bugaloe.jpg', 'cheow-lan-raft-houses', 1600],
  ['Cheow lan lake bigger boat.jpg', 'cheow-lan-tour-boat', 1600],
  ['cheow lan lake baot 2.jpg', 'cheow-lan-longtail-boat', 1600],
  ['Cheow lan lake boat.jpg', 'cheow-lan-limestone-boat', 1600],
];

await mkdir(out, { recursive: true });

for (const [file, slug, width] of photos) {
  await sharp(path.join(media, file))
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(path.join(out, `${slug}.webp`));
}

await sharp(path.join(media, 'Cheow lan lake main hero.jpg'))
  .rotate()
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 82 })
  .toFile(path.join(out, 'social.jpg'));

console.log(`Wrote ${photos.length} WebP photos and social.jpg`);
