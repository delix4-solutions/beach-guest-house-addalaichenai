import { useCallback, useEffect, useRef, type TouchEvent } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { altFor, getImage, type ImageName } from '@/data/images';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollLock } from '@/hooks/useScrollLock';
import { fill } from '@/utils/format';
import { Photo } from './Photo';

interface LightboxProps {
  items: readonly ImageName[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const SWIPE_THRESHOLD = 50;

/**
 * Full-screen photo viewer. Modal dialog: focus trapped, background scroll
 * locked, Esc closes, ←/→ navigate, horizontal swipe on touch screens.
 * Wraps around at both ends.
 */
export function Lightbox({ items, index, onIndexChange, onClose }: LightboxProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const total = items.length;
  const name = items[index];
  const alt = altFor(t, name);

  const go = useCallback(
    (delta: number) => onIndexChange((index + delta + total) % total),
    [index, total, onIndexChange],
  );

  useScrollLock(true);
  useFocusTrap(dialogRef, true, onClose, closeRef);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [go]);

  // Warm the cache for neighbouring photos so next/previous feel instant.
  useEffect(() => {
    for (const d of [1, -1]) {
      const img = getImage(items[(index + d + total) % total]);
      if (!img.available) continue;
      const pre = new Image();
      pre.sizes = '100vw';
      pre.srcset = img.srcSet;
      pre.src = img.src;
    }
  }, [index, items, total]);

  const onTouchStart = (e: TouchEvent) => {
    const p = e.touches[0];
    touchStart.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  // Phones: controls sit in a thumb-reachable bar under the photo. sm+: floating side arrows.
  const navButton =
    'z-10 inline-grid size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur-md transition-colors hover:bg-white/20 sm:absolute sm:top-1/2 sm:size-14 sm:-translate-y-1/2';

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.viewer}
      className="fixed inset-0 z-[70] flex animate-fade-in flex-col bg-navy-950/96 text-white backdrop-blur-sm"
    >
      <div className="flex h-16 shrink-0 items-center justify-between gap-4 px-4 sm:h-20 sm:px-6">
        <p aria-live="polite" className="text-sm font-medium tabular-nums text-white/80">
          {fill(t.gallery.counter, { current: index + 1, total })}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="inline-grid size-12 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition-colors hover:bg-white/20"
        >
          <X className="size-6" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 touch-pan-y flex-col items-center justify-center px-3 pb-6 sm:flex-row sm:px-24"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <figure key={name} className="flex max-h-full max-w-full animate-fade-in flex-col items-center">
          <Photo
            name={name}
            fit="contain"
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="h-auto max-h-[calc(100svh-16rem)] w-auto max-w-full rounded-xl shadow-lift select-none sm:max-h-[calc(100svh-12rem)]"
          />
          <figcaption className="mt-4 max-w-2xl px-2 text-center text-sm text-white/80 sm:text-base">{alt}</figcaption>
        </figure>

        {total > 1 && (
          <div className="mt-6 flex justify-center gap-4 sm:contents">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.gallery.previous}
              className={`${navButton} sm:left-6`}
            >
              <ChevronLeft className="size-6 sm:size-7" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.gallery.next}
              className={`${navButton} sm:right-6`}
            >
              <ChevronRight className="size-6 sm:size-7" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
