import { Reveal } from '@/components/animations';
import { ButtonLink, SectionHeading } from '@/components/common';
import { FeaturedProjects } from './FeaturedProjects';
import { FinalCta } from './FinalCta';
import { GalleryStrip } from './GalleryStrip';
import { ProcessTimeline } from './ProcessTimeline';
import { ServicesGrid } from './ServicesGrid';
import { Testimonials } from './Testimonials';
import { WhyChooseUs } from './WhyChooseUs';

/** Everything after the introduction, loaded as a separate chunk. */
export default function HomeBelowFold() {
  return (
    <>
      <section className="bg-ivory pb-[clamp(5rem,10vw,10rem)]">
        <div className="shell">
          <SectionHeading lines={['Inside, outside and', 'everything between.']} text="Choose a single service, or combine several into one project." className="border-t border-charcoal/20 pt-16 lg:pt-24" />
          <div className="mt-14 lg:mt-20"><ServicesGrid /></div>
          <Reveal className="mt-16"><ButtonLink to="/services" tone="outline">View All Services</ButtonLink></Reveal>
        </div>
      </section>
      <FeaturedProjects />
      <WhyChooseUs />
      <ProcessTimeline />
      <GalleryStrip />
      <Testimonials />
      <FinalCta />
    </>
  );
}
