import { FeaturedProjects } from './FeaturedProjects';
import { FinalCta } from './FinalCta';
import { GalleryStrip } from './GalleryStrip';
import { Materials } from './Materials';
import { ProcessTimeline } from './ProcessTimeline';
import { ServicesShowcase } from './ServicesShowcase';
import { StatementBand } from './StatementBand';
import { Testimonials } from './Testimonials';
import { WhyChooseUs } from './WhyChooseUs';

/** Everything after the introduction, loaded as a separate chunk. */
export default function HomeBelowFold() {
  return (
    <>
      <StatementBand lines={['You see the price', 'before we start.']} text="Every quotation is written down, so you know what is included and can adjust the scope before you commit." />
      <ServicesShowcase />
      <Materials />
      <WhyChooseUs />
      <ProcessTimeline />
      <FeaturedProjects />
      <GalleryStrip />
      <Testimonials />
      <FinalCta />
    </>
  );
}
