import { useEffect, useState, useSyncExternalStore } from 'react';
import { site } from '@/data/site';

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches,
  );
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name} | Glazing, interiors and construction`;
  }, [title]);
}

/** Locks page scroll while a dialog or menu is open, and closes it on Escape. */
export function useDialog(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);
}

/** True once the page has scrolled past `threshold` pixels, or past the element matching `past`. */
export function useScrolled(threshold = 40, past?: string) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => {
      const el = past ? document.querySelector(past) : null;
      setScrolled(el ? el.getBoundingClientRect().bottom < 90 : window.scrollY > threshold);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [threshold, past]);
  return scrolled;
}
