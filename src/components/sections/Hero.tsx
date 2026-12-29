import { useEffect, useRef } from 'react';
import { WALK_LENGTH } from '@/components/animations/settings';
import { createTourPlayer } from '@/components/sections/tourPlayer';
import { POSTER } from '@/data/tour';
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks';
import { useScrollProgress } from '@/hooks/useScrollProgress';

/** Full-screen walkthrough of the house, played forwards and back by ordinary page scrolling. */
export function Hero() {
  const reduced = usePrefersReducedMotion();
  const wide = useMediaQuery('(min-width: 1024px)');
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const player = useRef<ReturnType<typeof createTourPlayer>>(null);
  const progress = useRef(0);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const created = createTourPlayer(el, wide ? 1 : 2, () => { el.style.opacity = '1'; });
    created.draw(progress.current);
    player.current = created;
    return () => { created.destroy(); player.current = null; };
  }, [wide, reduced]);

  useScrollProgress(section, (p) => {
    progress.current = p;
    player.current?.draw(p);
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  }, !reduced);

  const toContent = () => document.getElementById('introduction')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });

  return (
    <section
      ref={section} data-walkthrough aria-label="Walkthrough of a house" className="on-dark relative bg-ink"
      style={{ height: reduced ? '100svh' : `${(wide ? WALK_LENGTH.desktop : WALK_LENGTH.mobile) * 100}svh`, minHeight: '38rem' }}
    >
      <div className="sticky top-0 isolate h-svh overflow-hidden">
        {/* First paint, reduced motion, and the stand-in if the walkthrough pictures cannot load. */}
        <img src={POSTER} alt="A brick house with a full-height glazed gable, lit from inside at dusk" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        {!reduced && <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full opacity-0 transition-opacity duration-500" />}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(8_9_11/.6),transparent_18%),linear-gradient(to_top,rgb(8_9_11/.55),transparent_16%)]" />

        <h1 className="sr-only">Techno Glazing Ltd: glazing, bespoke interiors and construction for homes across the United Kingdom</h1>
        {!reduced && <p className="sr-only">Scrolling moves through the house: the exterior and glazed entrance, the living room, the kitchen, a bedroom and a home office.</p>}

        <div className="absolute inset-x-0 bottom-0">
          <div className="shell flex items-center justify-between gap-6 pb-4 text-[0.85rem] text-white/85 [text-shadow:0_1px_8px_rgb(0_0_0/.9)]">
            <span>Illustrative visualisation</span>
            {!reduced && <button type="button" onClick={toContent} className="flex min-h-11 items-center font-semibold"><span className="link-line">Skip walkthrough</span></button>}
          </div>
          {!reduced && <span ref={bar} aria-hidden="true" className="block h-1 origin-left scale-x-0 bg-yellow" />}
        </div>
      </div>
    </section>
  );
}
