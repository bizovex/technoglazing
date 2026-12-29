import { Reveal } from '@/components/animations';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ButtonLink, SectionHeading } from '@/components/common';
import { featuredProjects } from '@/data/projects';

export function FeaturedProjects() {
  const [a, b, c, d, e] = featuredProjects;
  return (
    <section className="on-dark bg-navy section-y">
      <div className="shell">
        <SectionHeading eyebrow="Demonstration projects" lines={['Rooms with a', 'point of view.']} text="Demonstration concepts that show the kind of work we take on. They are not completed company projects." />
        <div className="mt-14 grid gap-x-8 gap-y-16 lg:mt-20 lg:grid-cols-12 lg:gap-y-24">
          <Reveal className="lg:col-span-12"><ProjectCard project={a} ratio="aspect-[4/3] md:aspect-[21/10]" sizes="100vw" /></Reveal>
          <Reveal className="lg:col-span-5"><ProjectCard project={b} ratio="aspect-[4/5]" /></Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7 lg:mt-40"><ProjectCard project={c} ratio="aspect-[5/4]" /></Reveal>
          <Reveal className="lg:col-span-7"><ProjectCard project={d} ratio="aspect-[4/3] lg:aspect-[3/2]" /></Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:mt-28"><ProjectCard project={e} ratio="aspect-[4/5]" /></Reveal>
        </div>
        <Reveal className="mt-16"><ButtonLink to="/projects" tone="ghost">View All Projects</ButtonLink></Reveal>
      </div>
    </section>
  );
}
