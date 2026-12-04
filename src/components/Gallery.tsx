import { useCallback, useState, type CSSProperties } from 'react';
import { Expand } from 'lucide-react';
import type { TileShape } from '@/data/gallery';
import { altFor, type ImageName } from '@/data/images';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/format';
import { Lightbox } from './Lightbox';
import { Photo } from './Photo';

const shapes: Record<TileShape, { tile: string; sizes: string }> = {
  square: { tile: '', sizes: '(min-width: 1024px) 300px, 50vw' },
  wide: { tile: 'col-span-2', sizes: '(min-width: 1024px) 620px, 100vw' },
  tall: { tile: 'row-span-2', sizes: '(min-width: 1024px) 300px, 50vw' },
  large: { tile: 'col-span-2 row-span-2', sizes: '(min-width: 1024px) 620px, 100vw' },
};

interface GalleryProps {
  items: ReadonlyArray<{ name: ImageName; shape: TileShape }>;
}

/** Masonry-style photo grid; every tile is a real <button> that opens the lightbox. */
export function Gallery({ items }: GalleryProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <ul className="grid auto-rows-[9.5rem] grid-flow-dense grid-cols-2 gap-2.5 sm:auto-rows-[12rem] sm:gap-3 md:grid-cols-4 lg:auto-rows-[13.5rem] lg:gap-4">
        {items.map(({ name, shape }, i) => (
          <li
            key={name}
            data-reveal="clip"
            style={{ '--i': i % 4 } as CSSProperties}
            className={shapes[shape].tile}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${t.gallery.open}: ${altFor(t, name)}`}
              className="group relative block size-full overflow-clip rounded-media bg-navy-800 focus-visible:outline-offset-4"
            >
              <Photo
                name={name}
                sizes={shapes[shape].sizes}
                className="size-full transition-[scale] duration-700 ease-soft group-hover:scale-[1.05]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'absolute right-3 bottom-3 inline-grid size-10 place-items-center rounded-full bg-white/90 text-navy-900 shadow-soft',
                  'translate-y-2 opacity-0 transition-[opacity,transform] duration-500 ease-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100',
                )}
              >
                <Expand className="size-[1.125rem]" strokeWidth={2} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <Lightbox items={items.map((i) => i.name)} index={open} onIndexChange={setOpen} onClose={close} />
      )}
    </>
  );
}
