import { Reveal } from '@/components/animations';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ButtonLink, SectionHeading } from '@/components/common';
import { featuredProjects } from '@/data/projects';

export function FeaturedProjects() {
  const [a, b, c, d, e] = featuredProjects;
  return (
    <section className="bg-forest text-ivory section-y">
      <div className="shell">
        <SectionHeading light lines={['Spaces with', 'a point of view.']} text="Sample concepts that show the kind of work we take on. Photographs of completed company projects will be added here." />
        <div className="mt-16 grid gap-x-8 gap-y-16 lg:mt-24 lg:grid-cols-12 lg:gap-y-28">
          <Reveal className="lg:col-span-12"><ProjectCard light project={a} ratio="aspect-[4/3] md:aspect-[21/10]" shape="pane-r" sizes="100vw" /></Reveal>
          <Reveal className="lg:col-span-5"><ProjectCard light project={b} ratio="aspect-[4/5]" /></Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7 lg:mt-40"><ProjectCard light project={c} ratio="aspect-[5/4]" /></Reveal>
          <Reveal className="lg:col-span-7"><ProjectCard light project={d} ratio="aspect-[4/3] lg:aspect-[3/2]" shape="pane-l" /></Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:mt-28"><ProjectCard light project={e} ratio="aspect-[4/5]" /></Reveal>
        </div>
        <Reveal className="mt-16 lg:mt-24"><ButtonLink to="/projects" tone="outline-light">View All Projects</ButtonLink></Reveal>
      </div>
    </section>
  );
}
