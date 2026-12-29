import { useLayoutEffect, useRef } from 'react';
import { gsap, Reveal } from '@/components/animations';
import { ButtonLink, SectionHeading } from '@/components/common';
import { processSteps } from '@/data/content';
import { usePrefersReducedMotion } from '@/hooks';

/** Numbered columns whose yellow rules draw in one after another as you scroll. */
export function ProcessTimeline() {
  const root = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();
  useLayoutEffect(() => {
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'bottom 60%', scrub: 0.6 } });
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el, i) => {
        tl.fromTo(el.querySelector('[data-line]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 1 }, i);
        tl.fromTo(el.querySelector('[data-body]'), { opacity: 0.35, y: 24 }, { opacity: 1, y: 0, duration: 0.8 }, i);
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="on-dark bg-navy section-y">
      <div className="shell">
        <SectionHeading eyebrow="Our process" lines={['How it goes, from first', 'message to handover.']} text="You always know which stage you are at, what happens next and what we need from you." />
        <ol ref={root} className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {processSteps.map((s, i) => (
            <li key={s.title} data-step>
              <span aria-hidden="true" className="block h-[3px] bg-white/15"><span data-line className="block h-full origin-left bg-yellow" /></span>
              <div data-body>
                <span className="mt-5 block font-display text-5xl font-extrabold text-yellow">{i + 1}</span>
                <h3 className="mt-4 text-h3">{s.title}</h3>
                <p className="mt-2.5 max-w-[38ch] text-white/75">{s.short}</p>
              </div>
            </li>
          ))}
        </ol>
        <Reveal className="mt-14"><ButtonLink to="/process" tone="ghost">See Our Process</ButtonLink></Reveal>
      </div>
    </section>
  );
}
