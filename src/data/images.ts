/**
 * Central image registry. Filenames are fixed by the brief; `npm run images`
 * regenerates the optimised files + manifest from `images-src/`.
 * Any name without a supplied photo renders a neutral, clearly labelled placeholder.
 */
import manifest from './image-manifest.json';
import type { Translation } from './translations';

export const imageNames = [
  'hero',
  'room-ac',
  'room-nonac',
  'beach-1',
  'hall',
  'kitchen',
  'parking',
  'gallery-1',
  'gallery-2',
  'gallery-3',
  'gallery-4',
  'gallery-5',
  'gallery-6',
  'gallery-7',
  'gallery-8',
  'gallery-9',
  'gallery-10',
  'gallery-11',
  'gallery-12',
] as const;

export type ImageName = (typeof imageNames)[number];

export interface SiteImage {
  name: ImageName;
  /** Path of the JPEG fallback, e.g. /images/hero.jpg */
  src: string;
  /** False until the owner's photo has been supplied. */
  available: boolean;
  width: number;
  height: number;
  /** WebP srcset ("…-640.webp 640w, …"), empty when unavailable. */
  srcSet: string;
}

type ManifestEntry = { width: number; height: number; widths: number[] };
const entries = manifest as Record<string, ManifestEntry | undefined>;

export function getImage(name: ImageName): SiteImage {
  const entry = entries[name];
  return {
    name,
    src: `/images/${name}.jpg`,
    available: Boolean(entry),
    width: entry?.width ?? 1600,
    height: entry?.height ?? 1200,
    srcSet: entry ? entry.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', ') : '',
  };
}

/** Translated alt text for an image; falls back to the "Photo coming soon" label. */
export function altFor(t: Translation, name: ImageName): string {
  return (t.alt as Record<string, string | undefined>)[name] ?? t.alt.placeholder;
}
