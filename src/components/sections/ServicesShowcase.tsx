import { AnimatePresence, m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EASE, Reveal } from '@/components/animations';
import { ButtonLink, Picture, SectionHeading } from '@/components/common';
import { services } from '@/data/services';
import { cx } from '@/utils';

/**
 * Desktop: large service titles beside a pinned photograph that follows whichever title is in
 * view, hovered or focused. Smaller screens: full-width image panels.
 * Adding a service to data/services.ts adds it here automatically.
 */
export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const s = services[active];
  return (
    <section className="on-dark bg-ink section-y">
      <div className="shell">
        <SectionHeading eyebrow="What we do" lines={['Inside, outside and', 'everything between.']} text="Choose a single service, or combine several into one project." />

        <div className="mt-14 hidden grid-cols-12 gap-10 lg:mt-20 lg:grid">
          <ul className="col-span-6 border-b border-white/20">
            {services.map((item, i) => (
              <m.li key={item.slug} className="border-t border-white/20" onViewportEnter={() => setActive(i)} viewport={{ margin: '-48% 0px -48% 0px' }}>
                <Link to={`/services/${item.slug}`} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} className="group flex items-center justify-between gap-6 py-9 xl:py-11">
                  <span className={cx('font-display text-[clamp(2rem,3.3vw,3.6rem)] font-bold leading-none tracking-[-0.03em] transition-[color,translate] duration-500 ease-pane', active === i ? 'translate-x-3 text-yellow' : 'text-white/55')}>{item.title}</span>
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.6} className={cx('size-9 shrink-0 transition-[opacity,rotate] duration-500 ease-pane', active === i ? 'rotate-45 text-yellow' : 'opacity-0')} />
                </Link>
              </m.li>
            ))}
          </ul>
          <div className="col-span-6">
            <Link to={`/services/${s.slug}`} tabIndex={-1} data-cursor="View" className="sticky top-28 block h-[calc(100svh-9rem)] max-h-[46rem] overflow-hidden bg-charcoal">
              <AnimatePresence initial={false}>
                <m.div key={s.slug} className="absolute inset-0" initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} exit={{ opacity: 0.99, transition: { duration: 0.8 } }} transition={{ duration: 0.8, ease: EASE }}>
                  <m.div className="h-full w-full" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: EASE }}><Picture image={s.image} sizes="50vw" /></m.div>
                </m.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgb(8_9_11/.9),transparent)] p-8 pt-24"><p className="max-w-[34ch] text-lead">{s.short}</p></div>
            </Link>
          </div>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:hidden">
          {services.map((item) => (
            <li key={item.slug}>
              <Reveal>
                <Link to={`/services/${item.slug}`} className="group relative block aspect-[4/3] overflow-hidden bg-charcoal">
                  <Picture image={item.image} sizes="(min-width:640px) 50vw, 100vw" alt="" className="transition-transform duration-[1200ms] ease-pane group-hover:scale-105" />
                  <div className="absolute inset-0 flex items-end justify-between gap-4 bg-[linear-gradient(to_top,rgb(8_9_11/.92),transparent_70%)] p-5">
                    <div><h3 className="text-h3">{item.title}</h3><p className="mt-1.5 max-w-[34ch] text-[0.95rem] text-white/85">{item.short}</p></div>
                    <ArrowUpRight aria-hidden="true" className="size-7 shrink-0 text-yellow" />
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-14"><ButtonLink to="/services" tone="ghost">View All Services</ButtonLink></Reveal>
      </div>
    </section>
  );
}
