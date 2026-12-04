import { useEffect } from 'react';

/**
 * Small runtime half of the motion system (see styles/motion.css):
 * · marks `[data-ambient]` regions with `data-inview` so their looping
 *   animations pause while off-screen (and one-shot pulses start on arrival);
 * · feeds pointer coordinates to `[data-spotlight]` cards (fine pointers only).
 * Everything else is pure CSS. Does nothing when the user prefers reduced motion.
 */
export function useAmbientMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cleanups: Array<() => void> = [];

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            (entry.target as HTMLElement).dataset.inview = String(entry.isIntersecting);
          }
        },
        { rootMargin: '120px 0px' },
      );
      document.querySelectorAll<HTMLElement>('[data-ambient]').forEach((el) => observer.observe(el));
      cleanups.push(() => observer.disconnect());
    }

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let frame = 0;
      let last: PointerEvent | null = null;

      const apply = () => {
        frame = 0;
        const target = last?.target;
        if (!last || !(target instanceof Element)) return;
        const card = target.closest<HTMLElement>('[data-spotlight]');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${last.clientX - rect.left}px`);
        card.style.setProperty('--spot-y', `${last.clientY - rect.top}px`);
      };
      const onMove = (event: PointerEvent) => {
        last = event;
        if (!frame) frame = requestAnimationFrame(apply);
      };

      document.addEventListener('pointermove', onMove, { passive: true });
      cleanups.push(() => {
        document.removeEventListener('pointermove', onMove);
        cancelAnimationFrame(frame);
      });
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);
}
