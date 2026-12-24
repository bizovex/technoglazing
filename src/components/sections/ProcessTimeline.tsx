import { useLayoutEffect, useRef } from 'react';
import { gsap, Reveal } from '@/components/animations';
import { ButtonLink, SectionHeading } from '@/components/common';
import { processSteps } from '@/data/content';
import { usePrefersReducedMotion } from '@/hooks';

/** Six stages: a horizontal line on desktop, a vertical one on smaller screens. The line draws as you scroll. */
export function ProcessTimeline() {
  const root = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();
  useLayoutEffect(() => {
    if (reduced || !root.current) return;
    const mm = gsap.matchMedia(root);
    const build = (from: gsap.TweenVars, end: string) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 78%', end, scrub: 0.6 } });
      tl.fromTo('[data-line]', from, { scaleX: 1, scaleY: 1, ease: 'none', duration: 6 }, 0);
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el, i) => {
        tl.fromTo(el.querySelector('[data-num]'), { backgroundColor: '#F6F3ED', color: '#222522' }, { backgroundColor: '#263B32', color: '#F6F3ED', duration: 0.5 }, i * 1.0 + 0.1);
        tl.fromTo(el.querySelector('[data-body]'), { opacity: 0.55, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, i * 1.0 + 0.05);
      });
    };
    mm.add('(min-width: 1024px)', () => build({ scaleX: 0 }, 'top 28%'));
    mm.add('(max-width: 1023px)', () => build({ scaleY: 0 }, 'bottom 62%'));
    return () => mm.revert();
  }, [reduced]);

  return (
    <section className="bg-ivory section-y">
      <div className="shell">
        <SectionHeading lines={['Six clear steps', 'from idea to handover.']} text="You always know which stage you are at, what happens next and what we need from you." />
        <ol ref={root} className="relative mt-16 grid gap-12 lg:mt-24 lg:grid-cols-6 lg:gap-6">
          <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-px bg-charcoal/20 lg:bottom-auto lg:left-0 lg:right-0 lg:h-px lg:w-auto" />
          <span aria-hidden="true" data-line className="absolute bottom-6 left-6 top-6 w-px origin-top bg-walnut lg:bottom-auto lg:left-0 lg:right-0 lg:h-px lg:w-auto lg:origin-left" />
          {processSteps.map((s, i) => (
            <li key={s.title} data-step className="relative grid grid-cols-[3rem_1fr] gap-6 lg:block">
              <span data-num className="relative z-10 grid size-12 place-items-center bg-forest font-display text-xl text-ivory ring-1 ring-forest">{i + 1}</span>
              <div data-body className="pt-1.5 lg:pr-3 lg:pt-8">
                <h3 className="text-h3 lg:min-h-[2.4em] xl:min-h-0">{s.title}</h3>
                <p className="mt-2.5 text-charcoal/75">{s.short}</p>
              </div>
            </li>
          ))}
        </ol>
        <Reveal className="mt-16"><ButtonLink to="/process" tone="outline">See Our Process</ButtonLink></Reveal>
      </div>
    </section>
  );
}
