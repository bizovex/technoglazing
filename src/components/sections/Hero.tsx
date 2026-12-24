import { motion } from 'framer-motion';
import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { EASE, LineReveal } from '@/components/animations';
import { ButtonLink } from '@/components/common';
import { introSeen } from '@/components/layout/Loader';
import type { WalkState } from '@/components/three/HouseScene';
import { canRun3D } from '@/components/three/support';
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { cx, smooth } from '@/utils';

const HouseScene = lazy(() => import('@/components/three/HouseScene'));

/** If the 3D scene fails for any reason, the still-image walkthrough simply carries on. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const desktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)');
  const [use3D, setUse3D] = useState(false);
  const [ready, setReady] = useState(false);
  const section = useRef<HTMLElement>(null);
  const outside = useRef<HTMLDivElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const arrival = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const walk = useRef<WalkState>({ progress: 0 });

  // Load the 3D scene once the page has painted and the intro has finished, and only where it will run well.
  const [introPlaying] = useState(() => !introSeen());
  useEffect(() => {
    if (reduced || !desktop) { setUse3D(false); setReady(false); return; }
    const t = setTimeout(() => setUse3D(canRun3D()), introPlaying ? 2300 : 600);
    return () => clearTimeout(t);
  }, [reduced, desktop, introPlaying]);

  useScrollProgress(section, (p) => {
    walk.current.progress = p;
    walk.current.invalidate?.();
    if (outside.current) outside.current.style.transform = `scale(${1 + 2.1 * p * p})`;
    if (inside.current) { inside.current.style.opacity = String(smooth(p, 0.42, 0.68)); inside.current.style.transform = `scale(${1.22 - 0.22 * smooth(p, 0.4, 1)})`; }
    if (intro.current) { const o = 1 - smooth(p, 0.06, 0.26); intro.current.style.opacity = String(o); intro.current.style.transform = `translateY(${-p * 160}px)`; intro.current.style.visibility = o < 0.02 ? 'hidden' : 'visible'; }
    if (shade.current) shade.current.style.opacity = String(Math.max(1 - smooth(p, 0.1, 0.4), smooth(p, 0.78, 0.95)));
    if (arrival.current) { const o = smooth(p, 0.8, 0.95); arrival.current.style.opacity = String(o); arrival.current.style.transform = `translateY(${(1 - o) * 36}px)`; }
    if (skip.current) { const o = 1 - smooth(p, 0.7, 0.85); skip.current.style.opacity = String(o); skip.current.style.visibility = o < 0.02 ? 'hidden' : 'visible'; }
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  }, !reduced);

  const onReady = useCallback(() => setReady(true), []);
  const toContent = () => document.getElementById('introduction')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });

  return (
    <section ref={section} data-walkthrough aria-label="Welcome" className={cx('relative bg-charcoal text-ivory', reduced ? 'h-svh min-h-[38rem]' : 'h-[210svh] lg:h-[280vh]')}>
      <div className={cx('sticky top-0 isolate h-svh overflow-hidden', reduced && 'min-h-[38rem]')}>
        {/* Still walkthrough: first paint, small screens and fallback */}
        <div className={cx('absolute inset-0 -z-30 transition-opacity duration-700', ready && 'opacity-0')}>
          <div ref={outside} className="absolute inset-0 origin-[50%_64%] will-change-transform lg:origin-[61%_66%]">
            <picture>
              <source media="(max-width: 1023px) and (orientation: portrait)" srcSet="/media/hero-exterior-portrait.webp" />
              <img src="/media/hero-exterior.webp" alt="Modern British house with a full-height glazed gable, lit from within at dusk" fetchPriority="high" className="h-full w-full object-cover" />
            </picture>
          </div>
          {!reduced && (
            <div ref={inside} className="absolute inset-0 opacity-0 will-change-transform">
              <picture>
                <source media="(max-width: 1023px) and (orientation: portrait)" srcSet="/media/hero-interior-portrait.webp" />
                <img src="/media/hero-interior.webp" alt="" className="h-full w-full object-cover" />
              </picture>
            </div>
          )}
        </div>
        {use3D && (
          <div className={cx('absolute inset-0 -z-20 transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}>
            <SceneBoundary><Suspense fallback={null}><HouseScene state={walk} onReady={onReady} /></Suspense></SceneBoundary>
          </div>
        )}
        <div ref={shade} aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(34_37_34/.94),rgb(34_37_34/.62)_48%,rgb(34_37_34/.06)_82%)] lg:bg-[linear-gradient(75deg,rgb(34_37_34/.88),rgb(34_37_34/.3)_48%,transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-44 bg-[linear-gradient(to_bottom,rgb(34_37_34/.78),rgb(34_37_34/.42)_50%,transparent)]" />

        <div ref={intro} className="shell flex h-full flex-col justify-end pb-24 lg:justify-center lg:pb-0 lg:pt-24">
          <h1 className="text-hero max-w-[11ch] lg:max-w-none">
            <LineReveal delay={0.35} lines={['Transforming', 'Spaces. Creating', 'Excellence.']} />
          </h1>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.85, ease: EASE }}>
            <p className="mt-6 max-w-[36ch] text-lead text-ivory/90 lg:mt-8">Discover quality craftsmanship and thoughtful solutions for modern living.</p>
            <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row lg:mt-10">
              <ButtonLink to="/services" tone="light">Explore Our Services</ButtonLink>
              <ButtonLink to="/quote" tone="outline-light" arrow={false}>Request a Free Quote</ButtonLink>
            </div>
          </motion.div>
        </div>

        {!reduced && (
          <>
            <div ref={arrival} className="shell pointer-events-none absolute inset-x-0 bottom-0 pb-20 opacity-0 lg:pb-24">
              <p className="max-w-[15ch] font-display text-h2">Light, timber and glass, considered together.</p>
            </div>
            <div className="absolute inset-x-0 bottom-0">
              <div ref={skip} className="shell flex items-center justify-between gap-6 pb-5 text-[0.9rem] text-ivory/90 lg:pb-7">
                <span className="flex items-center gap-3" aria-hidden="true">
                  <span className="relative block h-9 w-px overflow-hidden bg-ivory/35"><motion.span className="absolute inset-x-0 h-4 bg-ivory" animate={{ y: ['-100%', '260%'] }} transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }} /></span>
                  Scroll to step inside
                </span>
                <button type="button" onClick={toContent} className="flex min-h-11 items-center"><span className="link-line">Skip walkthrough</span></button>
              </div>
              <span ref={bar} aria-hidden="true" className="block h-0.5 origin-left scale-x-0 bg-bronze" />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
