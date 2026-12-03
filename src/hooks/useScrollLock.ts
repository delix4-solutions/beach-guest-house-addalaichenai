import { useEffect } from 'react';

let locks = 0;

/** Locks page scroll while `locked` is true (menu drawer, lightbox). Nest-safe. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    if (locks++ === 0) {
      const scrollbar = window.innerWidth - root.clientWidth;
      root.style.overflow = 'hidden';
      if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;
    }
    return () => {
      if (--locks === 0) {
        root.style.overflow = '';
        root.style.paddingRight = '';
      }
    };
  }, [locked]);
}
