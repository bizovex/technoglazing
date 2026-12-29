import { ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { LineReveal, PaneReveal, Reveal } from '@/components/animations';
import { ButtonLink, PageHero, SampleTag } from '@/components/common';
import { FinalCta } from '@/components/sections/FinalCta';
import { ImageGallery } from '@/components/sections/ImageGallery';
import { imageSrc } from '@/data/images';
import { getProject, projects } from '@/data/projects';
import { getService } from '@/data/services';
import { usePageTitle } from '@/hooks';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  usePageTitle(project?.title ?? 'Page not found');
  if (!project) return <NotFound />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const service = getService(project.service);

  return (
    <>
      <PageHero eyebrow={project.category} title={[project.title]} text={project.summary} image={project.image} tall>
        {project.isSample && <SampleTag className="mt-7">Demonstration concept, not a completed company project</SampleTag>}
      </PageHero>
      <section className="on-dark bg-navy section-y">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <Reveal><h2 className="text-h3 text-yellow">The brief</h2><p className="mt-4 font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] font-bold leading-[1.2]">{project.brief}</p></Reveal>
            <Reveal><h2 className="text-h3 text-yellow">The approach</h2><p className="mt-4 max-w-[54ch] text-lead text-white/80">{project.approach}</p></Reveal>
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <dl>
              <div className="flex justify-between gap-6 border-t border-white/20 py-4"><dt className="text-white/70">Category</dt><dd className="text-right font-medium">{project.category}</dd></div>
              {service && <div className="flex justify-between gap-6 border-y border-white/20 py-4"><dt className="text-white/70">Service</dt><dd className="text-right font-medium"><Link className="link-line" to={`/services/${service.slug}`}>{service.title}</Link></dd></div>}
            </dl>
            <h2 className="mt-9 text-h3">Key features</h2>
            <ul className="mt-4 space-y-2.5 text-white/80">{project.features.map((f) => <li key={f} className="flex gap-3"><span aria-hidden="true" className="mt-[0.75em] h-px w-5 shrink-0 bg-yellow" />{f}</li>)}</ul>
            <div className="mt-9"><ButtonLink to={`/quote?service=${project.service}`}>Ask About Something Similar</ButtonLink></div>
          </Reveal>
        </div>
      </section>
      {project.video && (
        <section className="on-dark bg-navy pb-[clamp(5rem,10vw,10rem)]">
          <div className="shell">
            <h2 className="mb-10 text-h2"><LineReveal lines={['Walk through it']} /></h2>
            <PaneReveal className="aspect-video bg-ink"><video src={project.video.src} poster={imageSrc(project.video.poster)} controls muted loop playsInline preload="none" className="h-full w-full object-cover" aria-label={`${project.title} video`} /></PaneReveal>
          </div>
        </section>
      )}
      <section className="on-dark bg-navy pb-[clamp(5rem,10vw,10rem)]" aria-label="Project images">
        <div className="shell">
          <ImageGallery keys={project.gallery} />
          <Link to={`/projects/${next.slug}`} className="group mt-20 flex items-center justify-between gap-6 border-y border-white/20 py-9 lg:mt-28">
            <span><span className="block text-white/70">Next project</span><span className="mt-1 block font-display text-h2 font-bold transition-[translate,color] group-hover:text-yellow duration-700 ease-pane group-hover:translate-x-3">{next.title}</span></span>
            <ArrowUpRight aria-hidden="true" strokeWidth={1} className="size-10 shrink-0 text-yellow transition-transform duration-700 ease-pane group-hover:rotate-45 lg:size-14" />
          </Link>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
