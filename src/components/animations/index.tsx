import { m, useMotionValue, useSpring, type Variants } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '@/hooks';
import { cx } from '@/utils';
import { EASE, STAGGER } from './settings';

gsap.registerPlugin(ScrollTrigger);

export { EASE };

export const riseItem: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/** Fades content up once as it enters the viewport. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </m.div>
  );
}

/** Staggers any descendants that use the `riseItem` variants. */
export function Stagger({ children, className, gap = STAGGER }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <m.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -8% 0px' }} variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}>
      {children}
    </m.div>
  );
}

/** Heading that rises word by word from behind a mask. Each entry in `lines` starts a new line. */
export function LineReveal({ lines, className, delay = 0 }: { lines: string[]; className?: string; delay?: number }) {
  return (
    <m.span className={cx('block', className)} initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: delay } } }}>
      {lines.map((line) => (
        <span key={line} className="block">
          {line.split(' ').map((word, i) => (
            <span key={i}>
              <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
                <m.span className="inline-block" variants={{ hidden: { y: '115%', rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 0.95, ease: EASE } } }}>{word}</m.span>
              </span>{' '}
            </span>
          ))}
        </span>
      ))}
    </m.span>
  );
}

/** Photograph uncovered by a yellow pane sliding away, while the image settles. */
export function PaneReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div className={cx('relative overflow-hidden', className)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }}>
      <m.div className="h-full w-full" variants={{ hidden: { scale: 1.25, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { scale: { duration: 1.7, ease: EASE, delay: delay + 0.35 }, opacity: { duration: 0.01, delay: delay + 0.45 } } } }}>{children}</m.div>
      <m.span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-yellow" variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)'], transition: { duration: 1.1, times: [0, 0.45, 1], ease: 'easeInOut', delay } } }} />
    </m.div>
  );
}

/** Vertical parallax. The child is oversized so edges never show. */
export function Parallax({ children, className, amount = 8 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  useLayoutEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current!.firstElementChild, { yPercent: -amount }, { yPercent: amount, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, [reduced, amount]);
  return (
    <div ref={ref} className={cx('overflow-hidden', className)}>
      <div className="h-full w-full will-change-transform" style={{ scale: 1 + (amount * 2.2) / 100 }}>{children}</div>
    </div>
  );
}

/** Pulls its child gently towards a mouse pointer. */
export function Magnetic({ children, className, strength = 0.28 }: { children: ReactNode; className?: string; strength?: number }) {
  const reduced = usePrefersReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  return (
    <m.div
      className={cx('inline-flex', className)} style={{ x, y }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </m.div>
  );
}

export { gsap, ScrollTrigger };
