import { useEffect, useRef } from 'react';
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks';

/** A yellow disc that follows the mouse over anything marked `data-cursor="Label"`. */
export function Cursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const target = (e.target as Element).closest?.<HTMLElement>('[data-cursor]');
      el.style.translate = `${e.clientX}px ${e.clientY}px`;
      el.dataset.on = String(Boolean(target));
      if (target) el.firstElementChild!.textContent = target.dataset.cursor!;
    };
    const hide = () => { el.dataset.on = 'false'; };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('click', hide);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('scroll', hide); window.removeEventListener('click', hide); };
  }, [fine, reduced]);
  if (!fine || reduced) return null;
  return (
    <div ref={ref} aria-hidden="true" data-on="false" className="group/c pointer-events-none fixed left-0 top-0 z-[85] transition-[translate] duration-150 ease-out">
      <span className="grid size-24 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-yellow text-sm font-semibold text-ink transition-transform duration-300 ease-pane group-data-[on=true]/c:scale-100" />
    </div>
  );
}
