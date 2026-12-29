import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PaneReveal, Parallax, Reveal } from '@/components/animations';
import { PageHero, Picture } from '@/components/common';
import { FinalCta } from '@/components/sections/FinalCta';
import { services } from '@/data/services';
import { usePageTitle } from '@/hooks';
import { cx } from '@/utils';

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageHero eyebrow="Services" title={['One team.', 'One standard.']} image="glazed-wall" text="From structural openings to the drawer beside your bed. Take one service on its own, or let us plan several as one project." />
      <section className="on-dark bg-navy" aria-label="All services">
        <ul>
          {services.map((s, i) => (
            <li key={s.slug} className={cx('border-b border-white/15', i % 2 === 1 && 'bg-ink')}>
              <Link to={`/services/${s.slug}`} data-cursor="View" className="group grid lg:min-h-[34rem] lg:grid-cols-2">
                <PaneReveal className={cx('aspect-[4/3] lg:aspect-auto', i % 2 === 1 && 'lg:order-2')}>
                  <Parallax className="h-full w-full lg:absolute lg:inset-0"><Picture image={s.image} sizes="(min-width:1024px) 50vw, 100vw" alt="" className="transition-transform duration-[1300ms] ease-pane group-hover:scale-110" /></Parallax>
                </PaneReveal>
                <Reveal className="flex flex-col justify-center px-[clamp(1.25rem,4.5vw,5rem)] py-12">
                  <h2 className="text-h2 transition-colors duration-500 group-hover:text-yellow">{s.title}</h2>
                  <p className="mt-5 max-w-[42ch] text-lead text-white/80">{s.short}</p>
                  <span className="mt-8 flex items-center gap-3 font-semibold"><span className="link-line-group">View details</span><ArrowUpRight aria-hidden="true" className="size-5 text-yellow transition-transform duration-500 group-hover:rotate-45" /></span>
                </Reveal>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  );
}
