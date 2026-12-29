import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { LineReveal, Reveal, riseItem, Stagger } from '@/components/animations';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ButtonLink, PageHero } from '@/components/common';
import { Faqs } from '@/components/common/Faqs';
import { FinalCta } from '@/components/sections/FinalCta';
import { ImageGallery } from '@/components/sections/ImageGallery';
import { projects } from '@/data/projects';
import { getService, services } from '@/data/services';
import { usePageTitle } from '@/hooks';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  usePageTitle(service?.title ?? 'Page not found');
  if (!service) return <NotFound />;

  const related = [...projects.filter((p) => p.service === service.slug), ...projects.filter((p) => p.service !== service.slug && p.category === service.category), ...projects.filter((p) => p.service !== service.slug && p.category !== service.category)].slice(0, 2);
  const next = services[(services.indexOf(service) + 1) % services.length];

  return (
    <>
      <PageHero eyebrow="Service" title={[service.title]} text={service.short} image={service.image} tall>
        <div className="mt-8"><ButtonLink to={`/quote?service=${service.slug}`}>Request a Quote</ButtonLink></div>
      </PageHero>

      <section className="on-dark bg-navy section-y">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <h2 className="text-h2 lg:col-span-6"><LineReveal lines={[service.intro]} /></h2>
          <Reveal className="space-y-6 text-lead text-white/80 lg:col-span-5 lg:col-start-8">{service.description.map((d) => <p key={d}>{d}</p>)}</Reveal>
        </div>
        <Stagger className="shell mt-16 grid gap-x-8 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {service.benefits.map((b) => (
            <m.div key={b.title} variants={riseItem} className="border-t-[3px] border-yellow py-8">
              <h3 className="text-h3">{b.title}</h3>
              <p className="mt-3 text-white/75">{b.text}</p>
            </m.div>
          ))}
        </Stagger>
      </section>

      <section className="on-dark bg-navy pb-[clamp(5rem,10vw,10rem)]" aria-label="Image gallery"><div className="shell"><ImageGallery keys={service.gallery} /></div></section>

      <section className="on-dark bg-ink section-y">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <h2 className="text-h2 lg:col-span-4"><LineReveal lines={['Common', 'questions']} /></h2>
          <Reveal className="lg:col-span-7 lg:col-start-6"><Faqs key={service.slug} items={service.faqs} /></Reveal>
        </div>
      </section>

      <section className="on-dark bg-navy section-y">
        <div className="shell">
          <h2 className="text-h2"><LineReveal lines={['Related demonstrations']} /></h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">{related.map((p) => <Reveal key={p.slug}><ProjectCard project={p} /></Reveal>)}</div>
          <Link to={`/services/${next.slug}`} className="group mt-20 flex items-center justify-between gap-6 border-y border-white/20 py-9 lg:mt-28">
            <span><span className="block text-white/70">Next service</span><span className="mt-1 block font-display text-h2 font-bold transition-[translate,color] group-hover:text-yellow duration-700 ease-pane group-hover:translate-x-3">{next.title}</span></span>
            <ArrowUpRight aria-hidden="true" strokeWidth={1} className="size-10 shrink-0 text-yellow transition-transform duration-700 ease-pane group-hover:rotate-45 lg:size-14" />
          </Link>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
