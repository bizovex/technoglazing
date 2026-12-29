import { ClipboardCheck, Compass, FileText, Hammer, KeyRound, MessageCircle, type LucideIcon } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { gsap, PaneReveal, Parallax, Reveal } from '@/components/animations';
import { PageHero, Picture } from '@/components/common';
import { FinalCta } from '@/components/sections/FinalCta';
import { processSteps } from '@/data/content';
import { usePageTitle, usePrefersReducedMotion } from '@/hooks';
import { cx } from '@/utils';

const icons: LucideIcon[] = [MessageCircle, Compass, ClipboardCheck, FileText, Hammer, KeyRound];

export default function Process() {
  usePageTitle('Our Process');
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-progress]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 55%', end: 'bottom 55%', scrub: 0.5 } });
      gsap.utils.toArray<HTMLElement>('[data-dot]').forEach((dot) => {
        gsap.fromTo(dot, { backgroundColor: '#1a2441', color: '#ffffff', scale: 0.8 }, { backgroundColor: '#f5cb0c', color: '#08090b', scale: 1, scrollTrigger: { trigger: dot, start: 'top 55%', toggleActions: 'play none none reverse' }, duration: 0.4 });
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <>
      <PageHero eyebrow="Our process" title={['How a project', 'comes together.']} image="plans" text="Six stages, each with a clear purpose. You decide when to move from one to the next." />
      <section className="on-dark bg-navy section-y">
        <div ref={root} className="shell relative">
          {/* The connecting line sits in its own gutter on small screens and down the middle on large ones. */}
          <span aria-hidden="true" className="absolute bottom-0 top-0 w-[3px] bg-white/15 max-lg:left-[calc(clamp(1.25rem,4.5vw,5rem)+1.35rem)] lg:left-1/2 lg:-translate-x-1/2"><span data-progress className="block h-full w-full origin-top bg-yellow" /></span>
          <ol className="space-y-24 lg:space-y-40">
            {processSteps.map((s, i) => {
              const Icon = icons[i % icons.length];
              const flip = i % 2 === 1;
              return (
                <li key={s.title} className="relative grid items-center gap-8 max-lg:pl-18 lg:grid-cols-2 lg:gap-28">
                  <span data-dot aria-hidden="true" className="absolute left-0 top-0 z-10 grid size-12 place-items-center rounded-full bg-yellow font-display text-xl font-extrabold text-ink lg:left-1/2 lg:top-1/2 lg:-ml-6 lg:-mt-6">{i + 1}</span>
                  <PaneReveal className={cx('aspect-[4/3]', flip && 'lg:order-2')}><Parallax className="h-full w-full"><Picture image={s.image} sizes="(min-width:1024px) 46vw, 90vw" /></Parallax></PaneReveal>
                  <Reveal>
                    <Icon aria-hidden="true" strokeWidth={1.3} className="size-10 text-yellow" />
                    <h2 className="mt-5 text-h2"><span className="sr-only">Step {i + 1}: </span>{s.title}</h2>
                    <p className="mt-5 max-w-[48ch] text-lead text-white/80">{s.detail}</p>
                    <p className="mt-7 max-w-[48ch] border-l-[3px] border-yellow pl-5"><span className="font-semibold">What you get: </span>{s.youGet}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
