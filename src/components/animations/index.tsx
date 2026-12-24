import { motion, type Variants } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '@/hooks';
import { cx } from '@/utils';

gsap.registerPlugin(ScrollTrigger);

export const EASE = [0.22, 0.8, 0.2, 1] as const;

export const riseItem: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE } },
};

/** Fades content up once as it enters the viewport. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.95, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/** Staggers any descendants that use the `riseItem` variants. */
export function Stagger({ children, className, gap = 0.09 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -8% 0px' }} variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}>
      {children}
    </motion.div>
  );
}

/** Heading whose lines slide up from behind a mask, one line at a time. */
export function LineReveal({ lines, className, delay = 0 }: { lines: ReactNode[]; className?: string; delay?: number }) {
  return (
    <motion.span className={cx('block', className)} initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: delay } } }}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <motion.span className="block" variants={{ hidden: { y: '112%' }, show: { y: 0, transition: { duration: 1.1, ease: EASE } } }}>{line}{' '}</motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Photograph uncovered like a blind being raised, while the image settles. */
export function PaneReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={cx('overflow-hidden', className)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -12% 0px' }}>
      <motion.div className="h-full w-full" variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.25, ease: EASE, delay } } }}>
        <motion.div className="h-full w-full" variants={{ hidden: { scale: 1.18 }, show: { scale: 1, transition: { duration: 1.6, ease: EASE, delay } } }}>{children}</motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Subtle vertical parallax. The child is oversized so edges never show. */
export function Parallax({ children, className, amount = 7 }: { children: ReactNode; className?: string; amount?: number }) {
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

/** Light perspective tilt that follows a mouse pointer. Inactive for touch and reduced motion. */
export function Tilt({ children, className, max = 4 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const move = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1100px) rotateX(${-y * max}deg) rotateY(${x * max}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ''; };
  return <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={cx('transition-transform duration-500 ease-out will-change-transform', className)}>{children}</div>;
}

export { gsap, ScrollTrigger };
