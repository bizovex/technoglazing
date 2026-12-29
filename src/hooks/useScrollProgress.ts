import { useEffect, useRef, type RefObject } from 'react';
import { gsap, ScrollTrigger } from '@/components/animations';
import { WALK_SMOOTHING } from '@/components/animations/settings';
import { clamp } from '@/utils';

/**
 * Tracks how far a tall section has been scrolled (0..1) and reports a gently smoothed value.
 * Native scrolling is never intercepted; only the visuals ease towards the scroll position.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onFrame: (p: number) => void, enabled = true) {
  const cb = useRef(onFrame);
  cb.current = onFrame;
  useEffect(() => {
    if (!enabled || !ref.current) return;
    let target = 0;
    let value = 0;
    let running = false;
    const tick = (_t: number, delta: number) => {
      value += (target - value) * (1 - Math.exp(-delta / WALK_SMOOTHING));
      if (Math.abs(target - value) < 0.0004) { value = target; gsap.ticker.remove(tick); running = false; }
      cb.current(value);
    };
    const st = ScrollTrigger.create({
      trigger: ref.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (s) => { target = clamp(s.progress); if (!running) { running = true; gsap.ticker.add(tick); } },
    });
    cb.current(0);
    return () => { st.kill(); gsap.ticker.remove(tick); };
  }, [ref, enabled]);
}
