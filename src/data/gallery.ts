import { getImage, type ImageName } from './images';

/**
 * Gallery order + tile shape. Shapes create the masonry-style rhythm on a
 * 4-column (desktop) / 2-column (mobile) grid; `grid-flow-dense` fills gaps.
 */
export type TileShape = 'square' | 'wide' | 'tall' | 'large';

export const galleryLayout: ReadonlyArray<{ name: ImageName; shape: TileShape }> = [
  { name: 'hero', shape: 'large' },
  { name: 'beach-1', shape: 'tall' },
  { name: 'room-ac', shape: 'square' },
  { name: 'gallery-2', shape: 'square' },
  { name: 'parking', shape: 'wide' },
  { name: 'hall', shape: 'square' },
  { name: 'gallery-6', shape: 'tall' },
  { name: 'kitchen', shape: 'wide' },
  { name: 'room-nonac', shape: 'square' },
  { name: 'gallery-1', shape: 'large' },
  { name: 'gallery-3', shape: 'square' },
  { name: 'gallery-4', shape: 'square' },
  { name: 'gallery-5', shape: 'wide' },
  { name: 'gallery-7', shape: 'square' },
  { name: 'gallery-8', shape: 'square' },
  { name: 'gallery-9', shape: 'wide' },
  { name: 'gallery-10', shape: 'square' },
  { name: 'gallery-11', shape: 'square' },
  { name: 'gallery-12', shape: 'wide' },
];

/**
 * false → only photographs that have been supplied are shown (demo default).
 * true  → missing photos appear as labelled "Photo coming soon" tiles.
 */
export const SHOW_GALLERY_PLACEHOLDERS = false;

/**
 * Supplied photos held back from the gallery (remove a name to show it again).
 * - gallery-1: frontage at dusk shows a "SULOCH…" sign – confirm it is this property.
 * - gallery-3, gallery-4: dim, fisheye night shots dominated by the ceiling.
 * - gallery-6: shot mostly of the roof structure.
 * With these hidden the remaining tiles fill the grid exactly (4×4 desktop, 2×8 mobile).
 */
export const HIDDEN_PHOTOS: readonly ImageName[] = ['gallery-1', 'gallery-3', 'gallery-4', 'gallery-6'];

export const galleryItems = galleryLayout.filter(
  (item) =>
    !HIDDEN_PHOTOS.includes(item.name) && (SHOW_GALLERY_PLACEHOLDERS || getImage(item.name).available),
);
